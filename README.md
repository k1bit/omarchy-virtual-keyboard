# Virtual Keyboard for Omarchy

A mouse-accessible, draggable on-screen keyboard widget for `omarchy-shell` with a one-tap horizontal/vertical layout toggle and a dedicated Superwhisper dictation key.

## Preview

### Horizontal layout
![Horizontal layout](preview.png)

### Vertical layout
![Vertical layout](assets/vertical.png)

## Features

- **Top bar toggle:** Click the `󰌌` icon on the Omarchy bar to show or hide the keyboard.
- **No focus stealing:** Uses a non-focusing Wayland layer surface (`WlrKeyboardFocus.None`) so key clicks type straight into your active window.
- **Horizontal & vertical modes:** Switch between compact horizontal and vertical layouts with one click (`↕ Vert` / `↔ Horiz`).
- **Draggable anywhere:** Drag the keyboard header bar to place it anywhere on screen; bounds stay clamped within your monitor.
- **Modifiers & function keys:** Supports sticky/one-shot `Shift`, `Ctrl`, `Alt`, `Sup`, `Caps`, plus an `Fn` toggle row for `F1`–`F12` and media keys.
- **Superwhisper dictation toggle:** Dedicated `󰍬` / `Dictate` key toggles Superwhisper voice dictation on and off (`superwhisper record`).

## Dependencies

- **Required:** `wtype` on `PATH` (Arch Linux package: `wtype`, used to inject Wayland key events)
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
