// =============================================================================
// ChatPanel — resizable AI chat panel, drives the canvas
// =============================================================================

import { useState, useRef, useEffect } from "react";
import { generateCircuit } from "../../lib/api";
import { buildReactFlowGraph } from "../../lib/graphBuilder";
import { useCircuitStore } from "../../stores/circuit";

interface Message {
  id: string;
  role: "user" | "assistant" | "error";
  content: string;
}

const EXAMPLES = [
  "Design a 12V to 5V buck converter with overcurrent protection",
  "Simple LED circuit with current limiting resistor",
  "H-bridge motor driver with flyback protection",
  "Voltage divider from 12V to 3.3V",
  "Arduino microcontroller with temperature sensor and buzzer alert",
  "Battery-powered relay switch circuit",
];

export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<{ role: string; text: string }[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { isGenerating, setGenerating, setResult, setError, clearCanvas } = useCircuitStore();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const submit = async (prompt: string) => {
    if (!prompt.trim() || isGenerating) return;
    const trimmed = prompt.trim();

    setMessages((p) => [
      ...p,
      { id: Date.now().toString(), role: "user", content: trimmed },
    ]);
    setInput("");
    setGenerating(true);
    setError(null);

    const newHistory = [...history, { role: "user", text: trimmed }];

    try {
      const result = await generateCircuit(trimmed, history);

      // Build React Flow graph
      if (result.type === "build_circuit" || result.type === "modify_circuit") {
        const { nodes, edges } = buildReactFlowGraph(result);
        setResult(nodes, edges, result.message, result.hdl ?? "", result.kicadSchematic ?? "");
      } else {
        setGenerating(false);
      }

      setMessages((p) => [
        ...p,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: result.message,
        },
      ]);

      setHistory([...newHistory, { role: "model", text: result.message }]);
    } catch (err: any) {
      setGenerating(false);
      const isApiKeyError = err.message?.includes("NO_API_KEY") || err.message?.includes("402");
      const displayMsg = isApiKeyError
        ? "⚠️ No Gemini API key configured.\n\nTo generate circuits:\n1. Get a free key at aistudio.google.com/apikey\n2. Add it to apps/api/.env:\n   GEMINI_API_KEY=your_key_here\n3. Restart the API server"
        : err.message;
      setError(displayMsg);
      setMessages((p) => [
        ...p,
        { id: (Date.now() + 1).toString(), role: "error", content: displayMsg },
      ]);
    }

    inputRef.current?.focus();
  };

  const handleKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit(input);
    }
  };

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <div className="chat-header-left">
          <svg className="chat-header-icon" width="16" height="16" viewBox="0 0 24 24" fill="var(--accent)" stroke="none">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" />
          </svg>
          <span className="chat-header-title">Chat</span>
          <span className="chat-msg-count">{messages.length} messages</span>
        </div>
        <button
          className="chat-clear-btn"
          onClick={() => { setMessages([]); setHistory([]); clearCanvas(); }}
          title="Clear canvas and conversation"
        >
          Clear
        </button>
      </div>
      <div className="chat-header-date">
        {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
      </div>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="chat-empty">
            <div className="chat-empty-icon">⚡</div>
            <p>Describe any circuit in plain English</p>
            <div className="chat-examples">
              {EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  className="chat-example-btn"
                  onClick={() => submit(ex)}
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={`chat-message chat-message-${m.role}`}>
            <div className="chat-message-role">
              {m.role === "user" ? "You" : m.role === "error" ? "Error" : "Amperon"}
            </div>
            <div className="chat-message-body">{m.content}</div>
          </div>
        ))}

        {isGenerating && (
          <div className="chat-message chat-message-assistant">
            <div className="chat-message-role">Amperon</div>
            <div className="chat-thinking">
              <span /><span /><span />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className="chat-input-area">
        <textarea
          ref={inputRef}
          className="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Describe a circuit… (Enter to send)"
          rows={3}
          disabled={isGenerating}
        />
        <button
          className="chat-send-btn"
          onClick={() => submit(input)}
          disabled={!input.trim() || isGenerating}
        >
          {isGenerating ? <span className="spinner" /> : <SendIcon />}
        </button>
      </div>
    </div>
  );
}

function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
    </svg>
  );
}
