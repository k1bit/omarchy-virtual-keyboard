.pragma library

var HORIZONTAL_NUM_ROW = [
  { id: "grave", label: "`", shift: "~", code: 41, w: 1 },
  { id: "1", label: "1", shift: "!", code: 2, w: 1 },
  { id: "2", label: "2", shift: "@", code: 3, w: 1 },
  { id: "3", label: "3", shift: "#", code: 4, w: 1 },
  { id: "4", label: "4", shift: "$", code: 5, w: 1 },
  { id: "5", label: "5", shift: "%", code: 6, w: 1 },
  { id: "6", label: "6", shift: "^", code: 7, w: 1 },
  { id: "7", label: "7", shift: "&", code: 8, w: 1 },
  { id: "8", label: "8", shift: "*", code: 9, w: 1 },
  { id: "9", label: "9", shift: "(", code: 10, w: 1 },
  { id: "0", label: "0", shift: ")", code: 11, w: 1 },
  { id: "minus", label: "-", shift: "_", code: 12, w: 1 },
  { id: "equal", label: "=", shift: "+", code: 13, w: 1 },
  { id: "BackSpace", label: "⌫", code: 14, w: 1.7, kind: "special" }
];

var HORIZONTAL_FN_ROW = [
  { id: "Escape", label: "Esc", code: 1, w: 1, kind: "special" },
  { id: "F1", label: "F1", code: 59, w: 1, kind: "special" },
  { id: "F2", label: "F2", code: 60, w: 1, kind: "special" },
  { id: "F3", label: "F3", code: 61, w: 1, kind: "special" },
  { id: "F4", label: "F4", code: 62, w: 1, kind: "special" },
  { id: "F5", label: "F5", code: 63, w: 1, kind: "special" },
  { id: "F6", label: "F6", code: 64, w: 1, kind: "special" },
  { id: "F7", label: "F7", code: 65, w: 1, kind: "special" },
  { id: "F8", label: "F8", code: 66, w: 1, kind: "special" },
  { id: "F9", label: "F9", code: 67, w: 1, kind: "special" },
  { id: "F10", label: "F10", code: 68, w: 1, kind: "special" },
  { id: "F11", label: "F11", code: 87, w: 1, kind: "special" },
  { id: "F12", label: "F12", code: 88, w: 1, kind: "special" },
  { id: "BackSpace", label: "⌫", code: 14, w: 1.7, kind: "special" }
];

var HORIZONTAL_BODY = [
  [
    { id: "Tab", label: "Tab", code: 15, w: 1.4, kind: "special" },
    { id: "q", label: "q", shift: "Q", code: 16, letter: true, w: 1 },
    { id: "w", label: "w", shift: "W", code: 17, letter: true, w: 1 },
    { id: "e", label: "e", shift: "E", code: 18, letter: true, w: 1 },
    { id: "r", label: "r", shift: "R", code: 19, letter: true, w: 1 },
    { id: "t", label: "t", shift: "T", code: 20, letter: true, w: 1 },
    { id: "y", label: "y", shift: "Y", code: 21, letter: true, w: 1 },
    { id: "u", label: "u", shift: "U", code: 22, letter: true, w: 1 },
    { id: "i", label: "i", shift: "I", code: 23, letter: true, w: 1 },
    { id: "o", label: "o", shift: "O", code: 24, letter: true, w: 1 },
    { id: "p", label: "p", shift: "P", code: 25, letter: true, w: 1 },
    { id: "bracketleft", label: "[", shift: "{", code: 26, w: 1 },
    { id: "bracketright", label: "]", shift: "}", code: 27, w: 1 },
    { id: "backslash", label: "\\", shift: "|", code: 43, w: 1.3 }
  ],
  [
    { id: "Caps", label: "Caps", mod: "caps", w: 1.65, kind: "mod" },
    { id: "a", label: "a", shift: "A", code: 30, letter: true, w: 1 },
    { id: "s", label: "s", shift: "S", code: 31, letter: true, w: 1 },
    { id: "d", label: "d", shift: "D", code: 32, letter: true, w: 1 },
    { id: "f", label: "f", shift: "F", code: 33, letter: true, w: 1 },
    { id: "g", label: "g", shift: "G", code: 34, letter: true, w: 1 },
    { id: "h", label: "h", shift: "H", code: 35, letter: true, w: 1 },
    { id: "j", label: "j", shift: "J", code: 36, letter: true, w: 1 },
    { id: "k", label: "k", shift: "K", code: 37, letter: true, w: 1 },
    { id: "l", label: "l", shift: "L", code: 38, letter: true, w: 1 },
    { id: "semicolon", label: ";", shift: ":", code: 39, w: 1 },
    { id: "apostrophe", label: "'", shift: "\"", code: 40, w: 1 },
    { id: "Return", label: "Enter", code: 28, w: 2.05, kind: "special" }
  ],
  [
    { id: "Shift", label: "Shift", mod: "shift", w: 2.0, kind: "mod" },
    { id: "z", label: "z", shift: "Z", code: 44, letter: true, w: 1 },
    { id: "x", label: "x", shift: "X", code: 45, letter: true, w: 1 },
    { id: "c", label: "c", shift: "C", code: 46, letter: true, w: 1 },
    { id: "v", label: "v", shift: "V", code: 47, letter: true, w: 1 },
    { id: "b", label: "b", shift: "B", code: 48, letter: true, w: 1 },
    { id: "n", label: "n", shift: "N", code: 49, letter: true, w: 1 },
    { id: "m", label: "m", shift: "M", code: 50, letter: true, w: 1 },
    { id: "comma", label: ",", shift: "<", code: 51, w: 1 },
    { id: "period", label: ".", shift: ">", code: 52, w: 1 },
    { id: "slash", label: "/", shift: "?", code: 53, w: 1 },
    { id: "Up", label: "↑", fnLabel: "PgUp", code: 103, fnCode: 104, w: 1, kind: "special" },
    { id: "Delete", label: "Del", fnLabel: "Ins", code: 111, fnCode: 110, w: 1.7, kind: "special" }
  ],
  [
    { id: "Ctrl", label: "Ctrl", mod: "ctrl", w: 1.3, kind: "mod" },
    { id: "Super", label: "Super", mod: "logo", w: 1.3, kind: "mod" },
    { id: "Alt", label: "Alt", mod: "alt", w: 1.2, kind: "mod" },
    { id: "Superwhisper", label: "󰍬 Dictate", w: 2.8, kind: "superwhisper" },
    { id: "space", label: "Space", code: 57, w: 5.1, kind: "special" },
    { id: "Left", label: "←", fnLabel: "Home", code: 105, fnCode: 102, w: 1, kind: "special" },
    { id: "Down", label: "↓", fnLabel: "PgDn", code: 108, fnCode: 109, w: 1, kind: "special" },
    { id: "Right", label: "→", fnLabel: "End", code: 106, fnCode: 107, w: 1, kind: "special" }
  ]
];

var VERTICAL_NUM_ROWS = [
  [
    { id: "1", label: "1", shift: "!", code: 2, w: 1 },
    { id: "2", label: "2", shift: "@", code: 3, w: 1 },
    { id: "3", label: "3", shift: "#", code: 4, w: 1 },
    { id: "4", label: "4", shift: "$", code: 5, w: 1 },
    { id: "5", label: "5", shift: "%", code: 6, w: 1 },
    { id: "6", label: "6", shift: "^", code: 7, w: 1 },
    { id: "7", label: "7", shift: "&", code: 8, w: 1 }
  ],
  [
    { id: "8", label: "8", shift: "*", code: 9, w: 1 },
    { id: "9", label: "9", shift: "(", code: 10, w: 1 },
    { id: "0", label: "0", shift: ")", code: 11, w: 1 },
    { id: "minus", label: "-", shift: "_", code: 12, w: 1 },
    { id: "equal", label: "=", shift: "+", code: 13, w: 1 },
    { id: "grave", label: "`", shift: "~", code: 41, w: 1 },
    { id: "BackSpace", label: "⌫", code: 14, w: 1, kind: "special" }
  ]
];

var VERTICAL_FN_ROWS = [
  [
    { id: "Escape", label: "Esc", code: 1, w: 1, kind: "special" },
    { id: "F1", label: "F1", code: 59, w: 1, kind: "special" },
    { id: "F2", label: "F2", code: 60, w: 1, kind: "special" },
    { id: "F3", label: "F3", code: 61, w: 1, kind: "special" },
    { id: "F4", label: "F4", code: 62, w: 1, kind: "special" },
    { id: "F5", label: "F5", code: 63, w: 1, kind: "special" },
    { id: "F6", label: "F6", code: 64, w: 1, kind: "special" }
  ],
  [
    { id: "F7", label: "F7", code: 65, w: 1, kind: "special" },
    { id: "F8", label: "F8", code: 66, w: 1, kind: "special" },
    { id: "F9", label: "F9", code: 67, w: 1, kind: "special" },
    { id: "F10", label: "F10", code: 68, w: 1, kind: "special" },
    { id: "F11", label: "F11", code: 87, w: 1, kind: "special" },
    { id: "F12", label: "F12", code: 88, w: 1, kind: "special" },
    { id: "BackSpace", label: "⌫", code: 14, w: 1, kind: "special" }
  ]
];

var VERTICAL_BODY = [
  [
    { id: "q", label: "q", shift: "Q", code: 16, letter: true, w: 1 },
    { id: "w", label: "w", shift: "W", code: 17, letter: true, w: 1 },
    { id: "e", label: "e", shift: "E", code: 18, letter: true, w: 1 },
    { id: "r", label: "r", shift: "R", code: 19, letter: true, w: 1 },
    { id: "t", label: "t", shift: "T", code: 20, letter: true, w: 1 },
    { id: "y", label: "y", shift: "Y", code: 21, letter: true, w: 1 },
    { id: "u", label: "u", shift: "U", code: 22, letter: true, w: 1 }
  ],
  [
    { id: "i", label: "i", shift: "I", code: 23, letter: true, w: 1 },
    { id: "o", label: "o", shift: "O", code: 24, letter: true, w: 1 },
    { id: "p", label: "p", shift: "P", code: 25, letter: true, w: 1 },
    { id: "bracketleft", label: "[", shift: "{", code: 26, w: 1 },
    { id: "bracketright", label: "]", shift: "}", code: 27, w: 1 },
    { id: "backslash", label: "\\", shift: "|", code: 43, w: 1 },
    { id: "Tab", label: "Tab", code: 15, w: 1, kind: "special" }
  ],
  [
    { id: "a", label: "a", shift: "A", code: 30, letter: true, w: 1 },
    { id: "s", label: "s", shift: "S", code: 31, letter: true, w: 1 },
    { id: "d", label: "d", shift: "D", code: 32, letter: true, w: 1 },
    { id: "f", label: "f", shift: "F", code: 33, letter: true, w: 1 },
    { id: "g", label: "g", shift: "G", code: 34, letter: true, w: 1 },
    { id: "h", label: "h", shift: "H", code: 35, letter: true, w: 1 },
    { id: "j", label: "j", shift: "J", code: 36, letter: true, w: 1 }
  ],
  [
    { id: "k", label: "k", shift: "K", code: 37, letter: true, w: 1 },
    { id: "l", label: "l", shift: "L", code: 38, letter: true, w: 1 },
    { id: "semicolon", label: ";", shift: ":", code: 39, w: 1 },
    { id: "apostrophe", label: "'", shift: "\"", code: 40, w: 1 },
    { id: "z", label: "z", shift: "Z", code: 44, letter: true, w: 1 },
    { id: "x", label: "x", shift: "X", code: 45, letter: true, w: 1 },
    { id: "c", label: "c", shift: "C", code: 46, letter: true, w: 1 }
  ],
  [
    { id: "v", label: "v", shift: "V", code: 47, letter: true, w: 1 },
    { id: "b", label: "b", shift: "B", code: 48, letter: true, w: 1 },
    { id: "n", label: "n", shift: "N", code: 49, letter: true, w: 1 },
    { id: "m", label: "m", shift: "M", code: 50, letter: true, w: 1 },
    { id: "comma", label: ",", shift: "<", code: 51, w: 1 },
    { id: "period", label: ".", shift: ">", code: 52, w: 1 },
    { id: "slash", label: "/", shift: "?", code: 53, w: 1 }
  ],
  [
    { id: "Shift", label: "Shift", mod: "shift", w: 1.5, kind: "mod" },
    { id: "Caps", label: "Caps", mod: "caps", w: 1.3, kind: "mod" },
    { id: "Left", label: "←", fnLabel: "Home", code: 105, fnCode: 102, w: 0.8, kind: "special" },
    { id: "Down", label: "↓", fnLabel: "PgDn", code: 108, fnCode: 109, w: 0.8, kind: "special" },
    { id: "Up", label: "↑", fnLabel: "PgUp", code: 103, fnCode: 104, w: 0.8, kind: "special" },
    { id: "Right", label: "→", fnLabel: "End", code: 106, fnCode: 107, w: 0.8, kind: "special" },
    { id: "Delete", label: "Del", fnLabel: "Ins", code: 111, fnCode: 110, w: 1.0, kind: "special" }
  ],
  [
    { id: "Ctrl", label: "Ctrl", mod: "ctrl", w: 0.95, kind: "mod" },
    { id: "Alt", label: "Alt", mod: "alt", w: 0.9, kind: "mod" },
    { id: "Super", label: "Super", mod: "logo", w: 1.0, kind: "mod" },
    { id: "Superwhisper", label: "󰍬", w: 0.95, kind: "superwhisper" },
    { id: "space", label: "Space", code: 57, w: 1.9, kind: "special" },
    { id: "Return", label: "Enter", code: 28, w: 1.3, kind: "special" }
  ]
];

function horizontalRows(fnActive) {
  return [fnActive ? HORIZONTAL_FN_ROW : HORIZONTAL_NUM_ROW].concat(HORIZONTAL_BODY);
}

function verticalRows(fnActive) {
  return (fnActive ? VERTICAL_FN_ROWS : VERTICAL_NUM_ROWS).concat(VERTICAL_BODY);
}

function displayLabel(item, shiftActive, capsActive, fnActive) {
  if (!item) return "";
  if (fnActive && item.fnLabel !== undefined) return item.fnLabel;
  if (item.letter) {
    return (shiftActive !== capsActive) ? item.shift : item.label;
  }
  if (shiftActive && item.shift !== undefined) return item.shift;
  return item.label;
}

function buildKeyCommand(item, mods, fnActive) {
  if (!item) return null;
  var keycode = (fnActive && item.fnCode !== undefined) ? item.fnCode : item.code;
  if (!keycode) return null;

  var shiftActive = !!(mods && mods.shift);
  var capsActive = !!(mods && mods.caps);
  var ctrlActive = !!(mods && mods.ctrl);
  var altActive = !!(mods && mods.alt);
  var logoActive = !!(mods && mods.logo);
  var hasCombo = ctrlActive || altActive || logoActive;

  var useShift = shiftActive;
  if (!hasCombo && item.letter) {
    useShift = (shiftActive !== capsActive);
  }

  var modmask = 0;
  if (useShift) modmask |= 1;
  if (ctrlActive) modmask |= 4;
  if (altActive) modmask |= 8;
  if (logoActive) modmask |= 64;

  return keycode + " " + modmask + "\n";
}
