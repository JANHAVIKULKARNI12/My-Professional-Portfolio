"use client";

import { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: input },
      {
        role: "assistant",
        content:
          "This AI assistant will soon answer questions about my resume, skills, and projects.",
      },
    ]);

    setInput("");
  };

  return (
    <div className="bg-gray-900 rounded-2xl shadow-lg p-6 max-w-3xl">
      <div className="h-64 overflow-y-auto mb-4 space-y-3">
        {messages.length === 0 && (
          <p className="text-gray-500">
            Ask me about my experience, skills, or projects 👋
          </p>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-xl max-w-[80%] ${
              msg.role === "user"
                ? "bg-blue-600 ml-auto"
                : "bg-gray-700"
            }`}
          >
            {msg.content}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          className="flex-1 px-4 py-2 rounded-xl bg-gray-800 border border-gray-600 text-white outline-none"
        />
        <button
          onClick={sendMessage}
          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold transition"
        >
          Send
        </button>
      </div>
    </div>
  );
}
