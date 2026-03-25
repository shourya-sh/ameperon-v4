import { useState, useRef, useEffect } from "react";
import { generateCircuit } from "../lib/api";
import type { GenerateResponse } from "../lib/api";
import styles from "./ChatPanel.module.css";

interface Message {
  id: string;
  role: "user" | "assistant" | "error";
  content: string;
  result?: GenerateResponse;
}

const EXAMPLE_PROMPTS = [
  "Design a 12V to 5V buck converter with overcurrent protection",
  "Simple LED circuit with 5V supply",
  "Voltage divider from 12V to 3.3V",
  "Buck converter 24V to 12V at 2A",
];

interface Props {
  onResult: (r: GenerateResponse) => void;
  onLoading: (v: boolean) => void;
  loading: boolean;
}

export function ChatPanel({ onResult, onLoading, loading }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const submit = async (prompt: string) => {
    if (!prompt.trim() || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: prompt.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    onLoading(true);

    try {
      const result = await generateCircuit(prompt.trim());
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: buildSummary(result),
        result,
      };
      setMessages((prev) => [...prev, assistantMsg]);
      onResult(result);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: "error", content: err.message ?? "Unknown error" },
      ]);
    } finally {
      onLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit(input);
    }
  };

  return (
    <aside className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.headerTitle}>Prompt</span>
        <span className={styles.headerHint}>Describe your circuit</span>
      </div>

      <div className={styles.messages}>
        {messages.length === 0 && (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>⚡</div>
            <p className={styles.emptyText}>Describe a circuit in plain English</p>
            <div className={styles.examples}>
              {EXAMPLE_PROMPTS.map((p) => (
                <button
                  key={p}
                  className={styles.exampleBtn}
                  onClick={() => submit(p)}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id} className={`${styles.message} ${styles[msg.role]}`}>
            <div className={styles.messageMeta}>
              {msg.role === "user" ? "You" : msg.role === "error" ? "Error" : "Amperon"}
            </div>
            <div className={styles.messageContent}>{msg.content}</div>
            {msg.result && (
              <div className={styles.messageMeta} style={{ marginTop: 6 }}>
                Intent: <code>{msg.result.intent.intent}</code>
                {Object.keys(msg.result.intent.parameters).length > 0 && (
                  <> · {Object.entries(msg.result.intent.parameters)
                    .map(([k, v]) => `${k.replace(/_/g, " ")}: ${v}`)
                    .join(", ")}
                  </>
                )}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className={`${styles.message} ${styles.assistant}`}>
            <div className={styles.messageMeta}>Amperon</div>
            <div className={styles.thinking}>
              <span /><span /><span />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className={styles.inputArea}>
        <textarea
          ref={inputRef}
          className={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe a circuit… (Enter to send)"
          rows={3}
          disabled={loading}
        />
        <button
          className={styles.sendBtn}
          onClick={() => submit(input)}
          disabled={!input.trim() || loading}
        >
          {loading ? <Spinner /> : <SendIcon />}
        </button>
      </div>
    </aside>
  );
}

function buildSummary(r: GenerateResponse): string {
  const { circuit, validation } = r;
  const compCount = circuit?.components?.length ?? 0;
  const netCount = circuit?.nets?.length ?? 0;
  const status = validation?.valid ? "Valid circuit generated" : `Generated with ${validation?.errors?.length} warnings`;
  return `${status}. ${compCount} components, ${netCount} nets. Check the Canvas, HDL, and KiCad tabs.`;
}

function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
    </svg>
  );
}

function Spinner() {
  return <span className={styles.spinner} />;
}
