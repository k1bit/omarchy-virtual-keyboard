import QtQuick
import Quickshell
import qs.Ui
import qs.Commons as Commons

BarWidget {
  id: root
  moduleName: "io.github.k1bit.virtual-keyboard"

  property bool keyboardOpen: false

  implicitWidth: button.implicitWidth
  implicitHeight: button.implicitHeight

  BarIconButton {
    id: button
    anchors.fill: parent
    bar: root.bar
    text: "󰌌"
    active: root.keyboardOpen
    tooltipText: root.keyboardOpen ? "Hide digital keyboard" : "Show digital keyboard"
    onPressed: function(b) {
      if (b === Qt.LeftButton) root.keyboardOpen = !root.keyboardOpen
    }
  }

  KeyboardWindow {
    shown: root.keyboardOpen
    targetScreen: button.QsWindow.window && button.QsWindow.window.screen
      ? button.QsWindow.window.screen
      : (Quickshell.screens.length > 0 ? Quickshell.screens[0] : null)
    onCloseRequested: root.keyboardOpen = false
  }
}
