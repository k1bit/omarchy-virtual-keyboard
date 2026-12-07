# Virtual Keyboard for Omarchy

A mouse-accessible, draggable on-screen keyboard widget for `omarchy-shell` with a one-tap horizontal/vertical layout toggle and a dedicated Superwhisper dictation key.

## Preview

### Horizontal layout
![Horizontal layout](preview.png)

### Vertical layout
![Vertical layout](assets/vertical.png)

## Features

- **Top bar toggle:** Click the `󰌌` icon on the Omarchy bar to show or hide the keyboard.
- **No focus stealing:** Uses a non-focusing Wayland layer surface (`WlrKeyboardFocus.None`) and emits standard US `evdev` keycodes over `zwp_virtual_keyboard_v1`, so key clicks and compositor shortcuts (`Super + Tab`, `Super + 1–0`, `Alt + Tab`, `Ctrl + ...`) work identically to a physical keyboard.
- **Horizontal & vertical modes:** Switch between compact horizontal and vertical layouts with one click (`↕ Vert` / `↔ Horiz`).
- **Draggable anywhere:** Drag the keyboard header bar to place it anywhere on screen; bounds stay clamped within your monitor.
- **Modifiers, Esc & Fn layer:** Quick header `Esc` button, sticky/one-shot `Shift`, `Ctrl`, `Alt`, `Super`, `Caps`, plus an `Fn` toggle for `F1`–`F12` and `Home`/`End`/`PgUp`/`PgDn`/`Ins`.
- **Superwhisper dictation toggle:** Dedicated `󰍬` / `Dictate` key toggles Superwhisper voice dictation on and off (`superwhisper record`).

## Dependencies

- **Required:** `python3` and `xkbcli` (`libxkbcommon`, standard on Wayland/Omarchy)
- **Optional:** `superwhisper` CLI on `PATH` (only used when clicking the dictation toggle key)

## Installation

Install directly with the Omarchy plugin CLI:

```bash
omarchy plugin add https://github.com/k1bit/omarchy-virtual-keyboard --enable
omarchy bar put io.github.k1bit.virtual-keyboard
```

## Removal

Remove the plugin and bar placement:

```bash
omarchy plugin remove io.github.k1bit.virtual-keyboard
```

## License

MIT — see [LICENSE](LICENSE).
