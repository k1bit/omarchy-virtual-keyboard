.pragma library

var HORIZONTAL_NUM_ROW = [
  { id: "grave", label: "`", shift: "~", keysym: "grave", w: 1 },
  { id: "1", label: "1", shift: "!", keysym: "1", w: 1 },
  { id: "2", label: "2", shift: "@", keysym: "2", w: 1 },
  { id: "3", label: "3", shift: "#", keysym: "3", w: 1 },
  { id: "4", label: "4", shift: "$", keysym: "4", w: 1 },
  { id: "5", label: "5", shift: "%", keysym: "5", w: 1 },
  { id: "6", label: "6", shift: "^", keysym: "6", w: 1 },
  { id: "7", label: "7", shift: "&", keysym: "7", w: 1 },
  { id: "8", label: "8", shift: "*", keysym: "8", w: 1 },
  { id: "9", label: "9", shift: "(", keysym: "9", w: 1 },
  { id: "0", label: "0", shift: ")", keysym: "0", w: 1 },
  { id: "minus", label: "-", shift: "_", keysym: "minus", w: 1 },
  { id: "equal", label: "=", shift: "+", keysym: "equal", w: 1 },
  { id: "BackSpace", label: "⌫", keysym: "BackSpace", w: 1.7, kind: "special" }
];

var HORIZONTAL_FN_ROW = [
  { id: "Escape", label: "Esc", keysym: "Escape", w: 1, kind: "special" },
  { id: "F1", label: "F1", keysym: "F1", w: 1, kind: "special" },
  { id: "F2", label: "F2", keysym: "F2", w: 1, kind: "special" },
  { id: "F3", label: "F3", keysym: "F3", w: 1, kind: "special" },
  { id: "F4", label: "F4", keysym: "F4", w: 1, kind: "special" },
  { id: "F5", label: "F5", keysym: "F5", w: 1, kind: "special" },
  { id: "F6", label: "F6", keysym: "F6", w: 1, kind: "special" },
  { id: "F7", label: "F7", keysym: "F7", w: 1, kind: "special" },
  { id: "F8", label: "F8", keysym: "F8", w: 1, kind: "special" },
  { id: "F9", label: "F9", keysym: "F9", w: 1, kind: "special" },
  { id: "F10", label: "F10", keysym: "F10", w: 1, kind: "special" },
  { id: "F11", label: "F11", keysym: "F11", w: 1, kind: "special" },
  { id: "F12", label: "F12", keysym: "F12", w: 1, kind: "special" },
  { id: "BackSpace", label: "⌫", keysym: "BackSpace", w: 1.7, kind: "special" }
];

var HORIZONTAL_BODY = [
  [
    { id: "Tab", label: "Tab", keysym: "Tab", w: 1.4, kind: "special" },
    { id: "q", label: "q", shift: "Q", keysym: "q", letter: true, w: 1 },
    { id: "w", label: "w", shift: "W", keysym: "w", letter: true, w: 1 },
    { id: "e", label: "e", shift: "E", keysym: "e", letter: true, w: 1 },
    { id: "r", label: "r", shift: "R", keysym: "r", letter: true, w: 1 },
    { id: "t", label: "t", shift: "T", keysym: "t", letter: true, w: 1 },
    { id: "y", label: "y", shift: "Y", keysym: "y", letter: true, w: 1 },
    { id: "u", label: "u", shift: "U", keysym: "u", letter: true, w: 1 },
    { id: "i", label: "i", shift: "I", keysym: "i", letter: true, w: 1 },
    { id: "o", label: "o", shift: "O", keysym: "o", letter: true, w: 1 },
    { id: "p", label: "p", shift: "P", keysym: "p", letter: true, w: 1 },
    { id: "bracketleft", label: "[", shift: "{", keysym: "bracketleft", w: 1 },
    { id: "bracketright", label: "]", shift: "}", keysym: "bracketright", w: 1 },
    { id: "backslash", label: "\\", shift: "|", keysym: "backslash", w: 1.3 }
  ],
  [
    { id: "Caps", label: "Caps", mod: "caps", w: 1.65, kind: "mod" },
    { id: "a", label: "a", shift: "A", keysym: "a", letter: true, w: 1 },
    { id: "s", label: "s", shift: "S", keysym: "s", letter: true, w: 1 },
    { id: "d", label: "d", shift: "D", keysym: "d", letter: true, w: 1 },
    { id: "f", label: "f", shift: "F", keysym: "f", letter: true, w: 1 },
    { id: "g", label: "g", shift: "G", keysym: "g", letter: true, w: 1 },
    { id: "h", label: "h", shift: "H", keysym: "h", letter: true, w: 1 },
    { id: "j", label: "j", shift: "J", keysym: "j", letter: true, w: 1 },
    { id: "k", label: "k", shift: "K", keysym: "k", letter: true, w: 1 },
    { id: "l", label: "l", shift: "L", keysym: "l", letter: true, w: 1 },
    { id: "semicolon", label: ";", shift: ":", keysym: "semicolon", w: 1 },
    { id: "apostrophe", label: "'", shift: "\"", keysym: "apostrophe", w: 1 },
    { id: "Return", label: "Enter", keysym: "Return", w: 2.05, kind: "special" }
  ],
  [
    { id: "Shift", label: "Shift", mod: "shift", w: 2.0, kind: "mod" },
    { id: "z", label: "z", shift: "Z", keysym: "z", letter: true, w: 1 },
    { id: "x", label: "x", shift: "X", keysym: "x", letter: true, w: 1 },
    { id: "c", label: "c", shift: "C", keysym: "c", letter: true, w: 1 },
    { id: "v", label: "v", shift: "V", keysym: "v", letter: true, w: 1 },
    { id: "b", label: "b", shift: "B", keysym: "b", letter: true, w: 1 },
    { id: "n", label: "n", shift: "N", keysym: "n", letter: true, w: 1 },
    { id: "m", label: "m", shift: "M", keysym: "m", letter: true, w: 1 },
    { id: "comma", label: ",", shift: "<", keysym: "comma", w: 1 },
    { id: "period", label: ".", shift: ">", keysym: "period", w: 1 },
    { id: "slash", label: "/", shift: "?", keysym: "slash", w: 1 },
    { id: "Up", label: "↑", keysym: "Up", w: 1, kind: "special" },
    { id: "Delete", label: "Del", keysym: "Delete", w: 1.7, kind: "special" }
  ],
  [
    { id: "Ctrl", label: "Ctrl", mod: "ctrl", w: 1.3, kind: "mod" },
    { id: "Super", label: "Super", mod: "logo", w: 1.3, kind: "mod" },
    { id: "Alt", label: "Alt", mod: "alt", w: 1.2, kind: "mod" },
    { id: "Superwhisper", label: "󰍬 Dictate", w: 2.8, kind: "superwhisper" },
    { id: "space", label: "Space", keysym: "space", w: 5.1, kind: "special" },
    { id: "Left", label: "←", keysym: "Left", w: 1, kind: "special" },
    { id: "Down", label: "↓", keysym: "Down", w: 1, kind: "special" },
    { id: "Right", label: "→", keysym: "Right", w: 1, kind: "special" }
  ]
];

var VERTICAL_NUM_ROWS = [
  [
    { id: "1", label: "1", shift: "!", keysym: "1", w: 1 },
    { id: "2", label: "2", shift: "@", keysym: "2", w: 1 },
    { id: "3", label: "3", shift: "#", keysym: "3", w: 1 },
    { id: "4", label: "4", shift: "$", keysym: "4", w: 1 },
    { id: "5", label: "5", shift: "%", keysym: "5", w: 1 },
    { id: "6", label: "6", shift: "^", keysym: "6", w: 1 },
    { id: "7", label: "7", shift: "&", keysym: "7", w: 1 }
  ],
  [
    { id: "8", label: "8", shift: "*", keysym: "8", w: 1 },
    { id: "9", label: "9", shift: "(", keysym: "9", w: 1 },
    { id: "0", label: "0", shift: ")", keysym: "0", w: 1 },
    { id: "minus", label: "-", shift: "_", keysym: "minus", w: 1 },
    { id: "equal", label: "=", shift: "+", keysym: "equal", w: 1 },
    { id: "grave", label: "`", shift: "~", keysym: "grave", w: 1 },
    { id: "BackSpace", label: "⌫", keysym: "BackSpace", w: 1, kind: "special" }
  ]
];

var VERTICAL_FN_ROWS = [
  [
    { id: "Escape", label: "Esc", keysym: "Escape", w: 1, kind: "special" },
    { id: "F1", label: "F1", keysym: "F1", w: 1, kind: "special" },
    { id: "F2", label: "F2", keysym: "F2", w: 1, kind: "special" },
    { id: "F3", label: "F3", keysym: "F3", w: 1, kind: "special" },
    { id: "F4", label: "F4", keysym: "F4", w: 1, kind: "special" },
    { id: "F5", label: "F5", keysym: "F5", w: 1, kind: "special" },
    { id: "F6", label: "F6", keysym: "F6", w: 1, kind: "special" }
  ],
  [
    { id: "F7", label: "F7", keysym: "F7", w: 1, kind: "special" },
    { id: "F8", label: "F8", keysym: "F8", w: 1, kind: "special" },
    { id: "F9", label: "F9", keysym: "F9", w: 1, kind: "special" },
    { id: "F10", label: "F10", keysym: "F10", w: 1, kind: "special" },
    { id: "F11", label: "F11", keysym: "F11", w: 1, kind: "special" },
    { id: "F12", label: "F12", keysym: "F12", w: 1, kind: "special" },
    { id: "BackSpace", label: "⌫", keysym: "BackSpace", w: 1, kind: "special" }
  ]
];

var VERTICAL_BODY = [
  [
    { id: "q", label: "q", shift: "Q", keysym: "q", letter: true, w: 1 },
    { id: "w", label: "w", shift: "W", keysym: "w", letter: true, w: 1 },
    { id: "e", label: "e", shift: "E", keysym: "e", letter: true, w: 1 },
    { id: "r", label: "r", shift: "R", keysym: "r", letter: true, w: 1 },
    { id: "t", label: "t", shift: "T", keysym: "t", letter: true, w: 1 },
    { id: "y", label: "y", shift: "Y", keysym: "y", letter: true, w: 1 },
    { id: "u", label: "u", shift: "U", keysym: "u", letter: true, w: 1 }
  ],
  [
    { id: "i", label: "i", shift: "I", keysym: "i", letter: true, w: 1 },
    { id: "o", label: "o", shift: "O", keysym: "o", letter: true, w: 1 },
    { id: "p", label: "p", shift: "P", keysym: "p", letter: true, w: 1 },
    { id: "bracketleft", label: "[", shift: "{", keysym: "bracketleft", w: 1 },
    { id: "bracketright", label: "]", shift: "}", keysym: "bracketright", w: 1 },
    { id: "backslash", label: "\\", shift: "|", keysym: "backslash", w: 1 },
    { id: "Tab", label: "Tab", keysym: "Tab", w: 1, kind: "special" }
  ],
  [
    { id: "a", label: "a", shift: "A", keysym: "a", letter: true, w: 1 },
    { id: "s", label: "s", shift: "S", keysym: "s", letter: true, w: 1 },
    { id: "d", label: "d", shift: "D", keysym: "d", letter: true, w: 1 },
    { id: "f", label: "f", shift: "F", keysym: "f", letter: true, w: 1 },
    { id: "g", label: "g", shift: "G", keysym: "g", letter: true, w: 1 },
    { id: "h", label: "h", shift: "H", keysym: "h", letter: true, w: 1 },
    { id: "j", label: "j", shift: "J", keysym: "j", letter: true, w: 1 }
  ],
  [
    { id: "k", label: "k", shift: "K", keysym: "k", letter: true, w: 1 },
    { id: "l", label: "l", shift: "L", keysym: "l", letter: true, w: 1 },
    { id: "semicolon", label: ";", shift: ":", keysym: "semicolon", w: 1 },
    { id: "apostrophe", label: "'", shift: "\"", keysym: "apostrophe", w: 1 },
    { id: "z", label: "z", shift: "Z", keysym: "z", letter: true, w: 1 },
    { id: "x", label: "x", shift: "X", keysym: "x", letter: true, w: 1 },
    { id: "c", label: "c", shift: "C", keysym: "c", letter: true, w: 1 }
  ],
  [
    { id: "v", label: "v", shift: "V", keysym: "v", letter: true, w: 1 },
    { id: "b", label: "b", shift: "B", keysym: "b", letter: true, w: 1 },
    { id: "n", label: "n", shift: "N", keysym: "n", letter: true, w: 1 },
    { id: "m", label: "m", shift: "M", keysym: "m", letter: true, w: 1 },
    { id: "comma", label: ",", shift: "<", keysym: "comma", w: 1 },
    { id: "period", label: ".", shift: ">", keysym: "period", w: 1 },
    { id: "slash", label: "/", shift: "?", keysym: "slash", w: 1 }
  ],
  [
    { id: "Shift", label: "Shift", mod: "shift", w: 1.5, kind: "mod" },
    { id: "Caps", label: "Caps", mod: "caps", w: 1.3, kind: "mod" },
    { id: "Left", label: "←", keysym: "Left", w: 0.8, kind: "special" },
    { id: "Down", label: "↓", keysym: "Down", w: 0.8, kind: "special" },
    { id: "Up", label: "↑", keysym: "Up", w: 0.8, kind: "special" },
    { id: "Right", label: "→", keysym: "Right", w: 0.8, kind: "special" },
    { id: "Delete", label: "Del", keysym: "Delete", w: 1.0, kind: "special" }
  ],
  [
    { id: "Ctrl", label: "Ctrl", mod: "ctrl", w: 1.0, kind: "mod" },
    { id: "Alt", label: "Alt", mod: "alt", w: 0.9, kind: "mod" },
    { id: "Super", label: "Sup", mod: "logo", w: 0.9, kind: "mod" },
    { id: "Superwhisper", label: "󰍬", w: 1.1, kind: "superwhisper" },
    { id: "space", label: "Space", keysym: "space", w: 1.7, kind: "special" },
    { id: "Return", label: "Enter", keysym: "Return", w: 1.4, kind: "special" }
  ]
];

function horizontalRows(fnActive) {
  return [fnActive ? HORIZONTAL_FN_ROW : HORIZONTAL_NUM_ROW].concat(HORIZONTAL_BODY);
}

function verticalRows(fnActive) {
  return (fnActive ? VERTICAL_FN_ROWS : VERTICAL_NUM_ROWS).concat(VERTICAL_BODY);
}

function displayLabel(item, shiftActive, capsActive) {
  if (!item) return "";
  if (item.letter) {
    return (shiftActive !== capsActive) ? item.shift : item.label;
  }
  if (shiftActive && item.shift !== undefined) return item.shift;
  return item.label;
}

function buildWtypeArgv(item, mods) {
  if (!item) return null;
  var shiftActive = !!(mods && mods.shift);
  var capsActive = !!(mods && mods.caps);
  var ctrlActive = !!(mods && mods.ctrl);
  var altActive = !!(mods && mods.alt);
  var logoActive = !!(mods && mods.logo);
  var hasCombo = ctrlActive || altActive || logoActive;

  // Normal printable character without Ctrl/Alt/Super: emit exact character.
  if (!hasCombo && item.kind !== "special") {
    return ["wtype", "--", displayLabel(item, shiftActive, capsActive)];
  }

  var argv = ["wtype"];
  var held = [];
  if (ctrlActive) held.push("ctrl");
  if (altActive) held.push("alt");
  if (logoActive) held.push("logo");
  if (shiftActive || (item.letter && capsActive)) held.push("shift");

  for (var i = 0; i < held.length; i++) argv.push("-M", held[i]);
  argv.push("-k", item.keysym || item.id);
  for (var j = held.length - 1; j >= 0; j--) argv.push("-m", held[j]);
  return argv;
}
