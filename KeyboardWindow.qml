pragma ComponentBehavior: Bound
import QtQuick
import QtQuick.Layouts
import Quickshell
import Quickshell.Io
import Quickshell.Wayland
import Quickshell.Services.SystemTray
import qs.Commons
import qs.Commons as Commons
import qs.Ui
import "KeyboardModel.js" as KeyboardModel

// Draggable floating digital keyboard that never steals Wayland focus
// (WlrKeyboardFocus.None) and emits standard US evdev keycodes via zwp_virtual_keyboard_v1.
PanelWindow {
  id: window

  property var targetScreen: Quickshell.screens.length > 0 ? Quickshell.screens[0] : null
  property bool shown: false
  signal closeRequested()

  property bool verticalLayout: false
  property bool fnActive: false
  property bool shiftActive: false
  property bool capsActive: false
  property bool ctrlActive: false
  property bool altActive: false
  property bool superActive: false

  property bool hasCustomPosition: false
  property bool dragging: false
  property real posX: 0
  property real posY: 0
  property real dragStartMouseX: 0
  property real dragStartMouseY: 0
  property real dragStartPosX: 0
  property real dragStartPosY: 0

  // Read Superwhisper's live state from its tray item without polling.
  readonly property var superwhisperTray: {
    var values = SystemTray.items.values
    for (var i = 0; i < values.length; i++) {
      if (String(values[i].id) === "superwhisper") return values[i]
    }
    return null
  }
  readonly property string swFrame: superwhisperTray
    ? String(superwhisperTray.icon || "").split("/").pop().split("-")[0]
    : ""
  readonly property bool swRecording: swFrame === "IconRecording"
  readonly property bool swProcessing: swFrame === "IconWorking"

  readonly property real unitSize: verticalLayout ? Style.space(40) : Style.space(48)
  readonly property real keyHeight: verticalLayout ? Style.space(30) : Style.space(38)
  readonly property real keyGap: Style.space(4)
  readonly property real boardPadding: Style.space(10)
  readonly property real headerHeight: Style.space(26)
  readonly property var rowsModel: verticalLayout
    ? KeyboardModel.verticalRows(fnActive)
    : KeyboardModel.horizontalRows(fnActive)
  readonly property real rowUnits: verticalLayout ? 7.0 : 14.7
  readonly property real contentWidth: Math.ceil(rowUnits * unitSize + (rowUnits - 1) * keyGap)

  // Reactive bounds keep the board fully inside the screen across layout flips and drags.
  readonly property real minPad: Style.space(8)
  readonly property real maxBoardX: Math.max(minPad, window.width - board.width - minPad)
  readonly property real maxBoardY: Math.max(minPad, window.height - board.height - minPad)
  readonly property real defaultX: (window.width - board.width) / 2
  readonly property real defaultY: window.height - board.height - Style.space(14)
  readonly property real effectiveX: window.width > 0
    ? Math.round(Math.max(minPad, Math.min(maxBoardX, hasCustomPosition ? posX : defaultX)))
    : 0
  readonly property real effectiveY: window.height > 0
    ? Math.round(Math.max(minPad, Math.min(maxBoardY, hasCustomPosition ? posY : defaultY)))
    : 0

  function rowUnitsSum(row) {
    var sum = 0
    for (var i = 0; i < row.length; i++) sum += row[i].w
    return sum > 0 ? sum : 1
  }

  // Distribute key widths so every row equals contentWidth down to the last pixel.
  function keyWidthAt(row, idx) {
    if (!row || idx < 0 || idx >= row.length) return window.unitSize
    var usable = window.contentWidth - (row.length - 1) * window.keyGap
    var total = rowUnitsSum(row)
    var used = 0
    for (var i = 0; i < idx; i++) {
      used += Math.floor((row[i].w / total) * usable)
    }
    if (idx === row.length - 1) {
      return Math.max(Style.space(16), usable - used)
    }
    return Math.max(Style.space(16), Math.floor((row[idx].w / total) * usable))
  }

  function toggleModifier(modName) {
    if (modName === "shift") shiftActive = !shiftActive
    else if (modName === "caps") capsActive = !capsActive
    else if (modName === "ctrl") ctrlActive = !ctrlActive
    else if (modName === "alt") altActive = !altActive
    else if (modName === "logo") superActive = !superActive
  }

  function isModifierActive(modName) {
    if (modName === "shift") return shiftActive
    if (modName === "caps") return capsActive
    if (modName === "ctrl") return ctrlActive
    if (modName === "alt") return altActive
    if (modName === "logo") return superActive
    return false
  }

  function triggerSuperwhisper() {
    Util.execArgv(["superwhisper", "record"])
  }

  function stopRepeat() {
    keyHoldTimer.stop()
    keyRepeatTimer.stop()
    activeRepeatItem = null
  }

  function discardPendingInput() {
    keyHoldTimer.stop()
    keyRepeatTimer.stop()
    keyDeadlineTimer.stop()
    activeRepeatItem = null
    keyBusy = false
    inFlightFromRepeat = false
  }

  readonly property string vkbdScript: decodeURIComponent(
    Qt.resolvedUrl("vkbd.py").toString().replace(/^file:\/\//, "")
  )
  property bool vkbdReady: false
  property bool keyBusy: false
  property bool inFlightFromRepeat: false
  property var activeRepeatItem: null

  onShownChanged: {
    if (!shown) {
      dragging = false
      vkbdReady = false
      discardPendingInput()
    }
  }

  Process {
    id: vkbdProc
    command: ["/usr/bin/python3", window.vkbdScript]
    running: window.shown
    stdinEnabled: true
    onRunningChanged: {
      if (!running) {
        window.vkbdReady = false
        window.keyBusy = false
        window.inFlightFromRepeat = false
      }
    }
    stdout: SplitParser {
      onRead: function(line) {
        var msg = (line || "").trim()
        if (msg === "ready") {
          window.vkbdReady = true
          window.keyBusy = false
        } else if (msg === "ok") {
          keyDeadlineTimer.stop()
          window.keyBusy = false
          window.inFlightFromRepeat = false
        }
      }
    }
  }

  // Enforce an execution deadline so a slow input roundtrip cannot block subsequent keys.
  Timer {
    id: keyDeadlineTimer
    interval: 250
    repeat: false
    onTriggered: {
      window.keyBusy = false
      window.inFlightFromRepeat = false
    }
  }

  Timer {
    id: keyHoldTimer
    interval: 360
    repeat: false
    onTriggered: {
      if (window.shown && window.activeRepeatItem && window.activeRepeatItem.repeatable) {
        keyRepeatTimer.start()
      }
    }
  }

  Timer {
    id: keyRepeatTimer
    interval: 60
    repeat: true
    onTriggered: {
      if (window.shown && window.activeRepeatItem && window.activeRepeatItem.repeatable) {
        window.handleKeyPress(window.activeRepeatItem, true)
      } else {
        stop()
      }
    }
  }

  function handleKeyPress(item, isRepeat) {
    if (!item || !window.shown) return
    if (item.kind === "mod") {
      if (!isRepeat) toggleModifier(item.mod)
      return
    }
    if (item.kind === "superwhisper") {
      if (!isRepeat) triggerSuperwhisper()
      return
    }
    // Bound concurrency to one in-flight virtual keyboard event and drop busy input immediately.
    if (!vkbdProc.running || !window.vkbdReady || window.keyBusy) {
      return
    }
    var cmd = KeyboardModel.buildKeyCommand(item, {
      shift: shiftActive,
      caps: capsActive,
      ctrl: ctrlActive,
      alt: altActive,
      logo: superActive
    }, fnActive)
    shiftActive = false
    ctrlActive = false
    altActive = false
    superActive = false
    if (!cmd || !window.shown) return
    keyBusy = true
    inFlightFromRepeat = !!isRepeat
    keyDeadlineTimer.restart()
    vkbdProc.write(cmd)
  }

  visible: shown
  screen: targetScreen
  color: "transparent"
  exclusionMode: ExclusionMode.Ignore
  WlrLayershell.namespace: "omarchy-virtual-keyboard"
  WlrLayershell.layer: WlrLayer.Overlay
  WlrLayershell.keyboardFocus: WlrKeyboardFocus.None

  anchors {
    top: true
    bottom: true
    left: true
    right: true
  }

  mask: Region {
    item: window.dragging ? fullMask : board
  }

  Item {
    id: fullMask
    anchors.fill: parent
  }

  Rectangle {
    id: board
    x: window.effectiveX
    y: window.effectiveY
    width: Math.max(window.contentWidth, keysColumn.implicitWidth) + window.boardPadding * 2
    height: keysColumn.implicitHeight + window.boardPadding * 2

    radius: Style.cornerRadius > 0 ? Style.cornerRadius : Style.space(8)
    color: Commons.Color.popups.background

    BorderOverlay {
      borderSpec: Border.surfaceSpec("popups", "border", Commons.Color.popups.border, Style.normalBorderWidth)
      radius: board.radius
    }

    Column {
      id: keysColumn
      anchors.top: parent.top
      anchors.left: parent.left
      anchors.margins: window.boardPadding
      width: window.contentWidth
      spacing: window.keyGap

      // Top drag handle + utility controls
      Item {
        width: window.contentWidth
        height: window.headerHeight

        RowLayout {
          anchors.fill: parent
          spacing: Style.space(6)

          // Drag grip area
          Rectangle {
            Layout.fillWidth: true
            Layout.fillHeight: true
            radius: Style.space(5)
            color: dragArea.containsMouse || window.dragging
              ? Util.alpha(Commons.Color.popups.text, 0.08)
              : "transparent"

            RowLayout {
              anchors.fill: parent
              anchors.leftMargin: Style.space(6)
              anchors.rightMargin: Style.space(6)
              spacing: Style.space(6)

              Text {
                textFormat: Text.PlainText
                text: "⠿"
                font.family: Style.font.family
                font.pixelSize: Style.font.body
                color: Util.alpha(Commons.Color.popups.text, 0.65)
              }

              Text {
                Layout.fillWidth: true
                elide: Text.ElideRight
                textFormat: Text.PlainText
                text: window.swRecording ? "Superwhisper: Recording..."
                  : (window.swProcessing ? "Superwhisper: Processing..." : "Keyboard (drag to move)")
                font.family: Style.font.family
                font.pixelSize: Style.font.caption
                color: window.swRecording ? Commons.Color.urgent : Util.alpha(Commons.Color.popups.text, 0.8)
              }
            }

            MouseArea {
              id: dragArea
              anchors.fill: parent
              hoverEnabled: true
              cursorShape: window.dragging ? Qt.ClosedHandCursor : Qt.OpenHandCursor
              onPressed: function(mouse) {
                var globalPt = dragArea.mapToItem(fullMask, mouse.x, mouse.y)
                window.dragging = true
                window.hasCustomPosition = true
                window.dragStartMouseX = globalPt.x
                window.dragStartMouseY = globalPt.y
                window.dragStartPosX = board.x
                window.dragStartPosY = board.y
                window.posX = board.x
                window.posY = board.y
              }
              onPositionChanged: function(mouse) {
                if (!window.dragging) return
                var globalPt = dragArea.mapToItem(fullMask, mouse.x, mouse.y)
                var nextX = window.dragStartPosX + (globalPt.x - window.dragStartMouseX)
                var nextY = window.dragStartPosY + (globalPt.y - window.dragStartMouseY)
                window.posX = Math.max(window.minPad, Math.min(window.maxBoardX, nextX))
                window.posY = Math.max(window.minPad, Math.min(window.maxBoardY, nextY))
              }
              onReleased: window.dragging = false
              onCanceled: window.dragging = false
            }
          }

          // Quick Esc key in header bar for 1-tap Escape in both orientations
          Rectangle {
            Layout.preferredWidth: Style.space(34)
            Layout.preferredHeight: window.headerHeight
            radius: Style.space(5)
            color: escMouse.pressed
              ? Util.alpha(Commons.Color.popups.text, 0.24)
              : (escMouse.containsMouse ? Util.alpha(Commons.Color.popups.text, 0.12) : Util.alpha(Commons.Color.popups.text, 0.05))
            border.width: 1
            border.color: escMouse.containsMouse ? Util.alpha(Commons.Color.popups.text, 0.35) : Util.alpha(Commons.Color.popups.text, 0.16)

            Text {
              anchors.centerIn: parent
              textFormat: Text.PlainText
              text: "Esc"
              font.family: Style.font.family
              font.pixelSize: Style.font.caption
              color: Commons.Color.popups.text
            }

            MouseArea {
              id: escMouse
              anchors.fill: parent
              hoverEnabled: true
              cursorShape: Qt.PointingHandCursor
              onPressed: function(mouse) {
                if (mouse.button !== Qt.LeftButton) return
                window.stopRepeat()
                window.handleKeyPress({ id: "Escape", label: "Esc", code: 1, kind: "special" }, false)
              }
            }
          }

          // Fn layer toggle (1-0 vs F1-F12 and nav keys)
          Rectangle {
            Layout.preferredWidth: Style.space(34)
            Layout.preferredHeight: window.headerHeight
            radius: Style.space(5)
            color: window.fnActive
              ? Util.alpha(Commons.Color.accent, 0.25)
              : (fnMouse.containsMouse ? Util.alpha(Commons.Color.popups.text, 0.12) : Util.alpha(Commons.Color.popups.text, 0.05))
            border.width: 1
            border.color: window.fnActive ? Commons.Color.accent : Util.alpha(Commons.Color.popups.text, 0.16)

            Text {
              anchors.centerIn: parent
              textFormat: Text.PlainText
              text: "Fn"
              font.family: Style.font.family
              font.pixelSize: Style.font.caption
              font.bold: window.fnActive
              color: window.fnActive ? Commons.Color.accent : Commons.Color.popups.text
            }

            MouseArea {
              id: fnMouse
              anchors.fill: parent
              hoverEnabled: true
              cursorShape: Qt.PointingHandCursor
              onClicked: window.fnActive = !window.fnActive
            }
          }

          // Horizontal / Vertical toggle
          Rectangle {
            Layout.preferredWidth: Style.space(56)
            Layout.preferredHeight: window.headerHeight
            radius: Style.space(5)
            color: orientMouse.containsMouse
              ? Util.alpha(Commons.Color.popups.text, 0.12)
              : Util.alpha(Commons.Color.popups.text, 0.05)
            border.width: 1
            border.color: Util.alpha(Commons.Color.popups.text, 0.16)

            Text {
              anchors.centerIn: parent
              textFormat: Text.PlainText
              text: window.verticalLayout ? "↔ Horiz" : "↕ Vert"
              font.family: Style.font.family
              font.pixelSize: Style.font.caption
              color: Commons.Color.popups.text
            }

            MouseArea {
              id: orientMouse
              anchors.fill: parent
              hoverEnabled: true
              cursorShape: Qt.PointingHandCursor
              onClicked: window.verticalLayout = !window.verticalLayout
            }
          }

          // Close button
          Rectangle {
            Layout.preferredWidth: window.headerHeight
            Layout.preferredHeight: window.headerHeight
            radius: Style.space(5)
            color: closeMouse.containsMouse
              ? Util.alpha(Commons.Color.urgent, 0.25)
              : Util.alpha(Commons.Color.popups.text, 0.05)
            border.width: 1
            border.color: closeMouse.containsMouse
              ? Commons.Color.urgent
              : Util.alpha(Commons.Color.popups.text, 0.16)

            Text {
              anchors.centerIn: parent
              textFormat: Text.PlainText
              text: "✕"
              font.family: Style.font.family
              font.pixelSize: Style.font.caption
              color: closeMouse.containsMouse ? Commons.Color.urgent : Commons.Color.popups.text
            }

            MouseArea {
              id: closeMouse
              anchors.fill: parent
              hoverEnabled: true
              cursorShape: Qt.PointingHandCursor
              onClicked: window.closeRequested()
            }
          }
        }
      }

      // Keyboard rows
      Repeater {
        model: window.rowsModel

        delegate: Row {
          id: keyRow
          required property var modelData
          width: window.contentWidth
          spacing: window.keyGap

          Repeater {
            model: keyRow.modelData

            delegate: Rectangle {
              id: keyRect
              required property var modelData
              required property int index

              readonly property bool isMod: modelData.kind === "mod"
              readonly property bool isSw: modelData.kind === "superwhisper"
              readonly property bool isRepeatable: modelData.id === "BackSpace"
                || modelData.id === "Delete"
                || modelData.id === "space"
                || modelData.id === "Left"
                || modelData.id === "Right"
                || modelData.id === "Up"
                || modelData.id === "Down"
              readonly property bool isActive: isMod
                ? window.isModifierActive(modelData.mod)
                : (isSw && (window.swRecording || window.swProcessing))

              width: window.keyWidthAt(keyRow.modelData, index)
              height: window.keyHeight
              radius: Style.space(5)

              color: {
                if (isSw && window.swRecording) {
                  return keyMouse.pressed ? Util.alpha(Commons.Color.urgent, 0.45) : Util.alpha(Commons.Color.urgent, 0.28)
                }
                if (isActive) {
                  return keyMouse.pressed ? Util.alpha(Commons.Color.accent, 0.42) : Util.alpha(Commons.Color.accent, 0.26)
                }
                if (keyMouse.pressed) return Util.alpha(Commons.Color.popups.text, 0.24)
                if (keyMouse.containsMouse) return Util.alpha(Commons.Color.popups.text, 0.13)
                if (modelData.kind === "special" || isMod) return Util.alpha(Commons.Color.popups.text, 0.08)
                return Util.alpha(Commons.Color.popups.text, 0.04)
              }

              border.width: 1
              border.color: {
                if (isSw && window.swRecording) return Commons.Color.urgent
                if (isActive) return Commons.Color.accent
                if (keyMouse.containsMouse) return Util.alpha(Commons.Color.popups.text, 0.35)
                return Util.alpha(Commons.Color.popups.text, 0.14)
              }

              Text {
                anchors.centerIn: parent
                width: parent.width - Style.space(4)
                horizontalAlignment: Text.AlignHCenter
                elide: Text.ElideRight
                textFormat: Text.PlainText
                text: {
                  if (keyRect.isSw) {
                    if (window.swRecording) return window.verticalLayout ? "󰑊" : "󰑊 Stop"
                    if (window.swProcessing) return window.verticalLayout ? "󰔟" : "󰔟 Wait"
                    return keyRect.modelData.label
                  }
                  return KeyboardModel.displayLabel(keyRect.modelData, window.shiftActive, window.capsActive, window.fnActive)
                }
                font.family: Style.font.family
                font.pixelSize: KeyboardModel.displayLabel(keyRect.modelData, window.shiftActive, window.capsActive, window.fnActive).length > 2 && !keyRect.isSw ? Style.font.caption : Style.font.body
                font.bold: keyRect.isActive || keyRect.isSw
                color: {
                  if (keyRect.isSw && window.swRecording) return Commons.Color.urgent
                  if (keyRect.isActive) return Commons.Color.accent
                  return Commons.Color.popups.text
                }
              }

              MouseArea {
                id: keyMouse
                anchors.fill: parent
                hoverEnabled: true
                cursorShape: Qt.PointingHandCursor
                onPressed: function(mouse) {
                  if (mouse.button !== Qt.LeftButton) return
                  window.stopRepeat()
                  window.handleKeyPress(keyRect.modelData, false)
                  if (keyRect.isRepeatable) {
                    window.activeRepeatItem = {
                      id: keyRect.modelData.id,
                      label: keyRect.modelData.label,
                      code: keyRect.modelData.code,
                      fnCode: keyRect.modelData.fnCode,
                      kind: keyRect.modelData.kind,
                      repeatable: true
                    }
                    keyHoldTimer.restart()
                  }
                }
                onReleased: window.stopRepeat()
                onCanceled: window.stopRepeat()
                onExited: if (pressed) window.stopRepeat()
              }
            }
          }
        }
      }
    }
  }
}
