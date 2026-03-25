import { Topbar } from "./components/layout/Topbar";
import { ComponentLibrary } from "./components/sidebar/ComponentLibrary";
import { CircuitCanvas } from "./components/canvas/CircuitCanvas";
import { ChatPanel } from "./components/chat/ChatPanel";
import "./styles/global.css";

export function App() {
  return (
    <div className="app">
      <Topbar />
      <div className="workspace">
        <ComponentLibrary />
        <main className="canvas-area">
          <CircuitCanvas />
        </main>
        <ChatPanel />
      </div>
    </div>
  );
}
