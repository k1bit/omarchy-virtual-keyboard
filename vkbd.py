#!/usr/bin/env python3
import os
import select
import socket
import struct
import subprocess
import sys
import time

MOD_BITS = {
    1: 42,   # Shift_L
    4: 29,   # Control_L
    8: 56,   # Alt_L
    64: 125, # Super_L
}


def wl_str(text):
    raw = text.encode("utf-8") + b"\x00"
    pad = (-len(raw)) % 4
    return struct.pack("I", len(raw)) + raw + (b"\x00" * pad)


class VirtualKeyboard:
    def __init__(self):
        runtime = os.environ["XDG_RUNTIME_DIR"]
        display = os.environ["WAYLAND_DISPLAY"]
        self.sock = socket.socket(socket.AF_UNIX, socket.SOCK_STREAM)
        self.sock.connect(os.path.join(runtime, display))
        self.next_id = 1
        self.globals = {}

        keymap = subprocess.check_output(["xkbcli", "compile-keymap", "--layout", "us"]) + b"\x00"
        mfd = os.memfd_create("xkb", 0)
        os.write(mfd, keymap)
        os.lseek(mfd, 0, os.SEEK_SET)

        reg_id = self._alloc_id()
        self._send(1, 1, struct.pack("I", reg_id))
        self._sync(reg_id)

        seat_global, _ = self.globals["wl_seat"]
        vkm_global, _ = self.globals["zwp_virtual_keyboard_manager_v1"]

        seat_id = self._alloc_id()
        self._send(reg_id, 0, struct.pack("I", seat_global) + wl_str("wl_seat") + struct.pack("II", 7, seat_id))

        vkm_id = self._alloc_id()
        self._send(
            reg_id,
            0,
            struct.pack("I", vkm_global)
            + wl_str("zwp_virtual_keyboard_manager_v1")
            + struct.pack("II", 1, vkm_id),
        )

        self.vk_id = self._alloc_id()
        self._send(vkm_id, 0, struct.pack("II", seat_id, self.vk_id))
        self._send(self.vk_id, 0, struct.pack("II", 1, len(keymap)), fds=(mfd,))
        os.close(mfd)
        self._sync(reg_id)
        self.t0 = time.monotonic()

    def _alloc_id(self):
        self.next_id += 1
        return self.next_id

    def _send(self, oid, op, payload=b"", fds=()):
        hdr = struct.pack("II", oid, ((8 + len(payload)) << 16) | op)
        if fds:
            self.sock.sendmsg(
                [hdr + payload],
                [(socket.SOL_SOCKET, socket.SCM_RIGHTS, struct.pack("i" * len(fds), *fds))],
            )
        else:
            self.sock.sendall(hdr + payload)

    def _sync(self, reg_id):
        cb_id = self._alloc_id()
        self._send(1, 0, struct.pack("I", cb_id))
        buf = b""
        while True:
            chunk = self.sock.recv(65536)
            if not chunk:
                raise EOFError("Wayland display disconnected")
            buf += chunk
            while len(buf) >= 8:
                oid, word = struct.unpack_from("II", buf, 0)
                sz, op = word >> 16, word & 0xFFFF
                if len(buf) < sz:
                    break
                pl = buf[8:sz]
                buf = buf[sz:]
                if oid == reg_id and op == 0 and len(pl) >= 8:
                    name_id, slen = struct.unpack_from("II", pl, 0)
                    iface = pl[8 : 8 + slen - 1].decode("utf-8", errors="replace")
                    ver_off = 8 + ((slen + 3) & ~3)
                    ver = struct.unpack_from("I", pl, ver_off)[0] if len(pl) >= ver_off + 4 else 1
                    self.globals[iface] = (name_id, ver)
                elif oid == cb_id and op == 0:
                    return

    def _ts(self):
        return int((time.monotonic() - self.t0) * 1000) & 0xFFFFFFFF

    def emit(self, keycode, modmask):
        held = [kc for bit, kc in MOD_BITS.items() if modmask & bit]
        for kc in held:
            self._send(self.vk_id, 1, struct.pack("III", self._ts(), kc, 1))
        if modmask:
            self._send(self.vk_id, 2, struct.pack("IIII", modmask, 0, 0, 0))
            self._sync(2)

        self._send(self.vk_id, 1, struct.pack("III", self._ts(), keycode, 1))
        self._sync(2)
        time.sleep(0.008)
        self._send(self.vk_id, 1, struct.pack("III", self._ts(), keycode, 0))

        for kc in reversed(held):
            self._send(self.vk_id, 1, struct.pack("III", self._ts(), kc, 0))
        if modmask:
            self._send(self.vk_id, 2, struct.pack("IIII", 0, 0, 0, 0))
        self._sync(2)

    def close(self):
        try:
            self._send(self.vk_id, 3)
            self._sync(2)
        except Exception:
            pass
        self.sock.close()


def main():
    vk = VirtualKeyboard()
    sys.stdout.write("ready\n")
    sys.stdout.flush()
    try:
        while True:
            line = sys.stdin.readline()
            if not line:
                break
            parts = line.strip().split()
            if len(parts) != 2:
                continue
            try:
                keycode = int(parts[0])
                modmask = int(parts[1])
            except ValueError:
                continue
            vk.emit(keycode, modmask)
            sys.stdout.write("ok\n")
            sys.stdout.flush()
    finally:
        vk.close()


if __name__ == "__main__":
    main()
