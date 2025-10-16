"use client";

import { FormEvent, useState } from "react";
import { useMutation, useSelf, useStorage } from "@/liveblocks.config";

export function ChatPlaceholder() {
  const [input, setInput] = useState("");
  const self = useSelf();
  const messages = useStorage((root) => root.messages);
  const messageList = messages ? Array.from(messages) : [];

  const appendMessage = useMutation(
    ({ storage }, text: string, userName: string) => {
      const messageList = storage.get("messages");

      messageList?.push({
        id:
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : Math.random().toString(36).slice(2),
        userId: userName,
        text,
        timestamp: Date.now(),
      });
    },
    [],
  );

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!input.trim()) return;

    appendMessage(input.trim(), self?.presence.name ?? "Unknown user");

    const response = await fetch("/api/ai/assess", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ input: input.trim() }),
    });

    if (response.ok) {
      const data = await response.json();
      console.log("AI Response:", data);
    }

    setInput("");
  };

  return (
    <div className="mx-auto max-w-4xl">
      <div className="rounded-lg border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">
          Chat & Assessment
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          This is a placeholder for the collaborative chat and AI assessment
          interface.
        </p>

        <div className="mt-4 rounded-lg border bg-gray-50 p-4">
          <h3 className="text-sm font-medium text-gray-700">Shared Messages</h3>
          <div className="mt-2 space-y-2 text-sm text-gray-700">
            {messageList.length > 0 ? (
              messageList
                .slice()
                .sort((a, b) => a.timestamp - b.timestamp)
                .map((msg) => (
                  <div key={msg.id} className="rounded bg-white p-2 shadow-sm">
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>{msg.userId}</span>
                      <span>
                        {new Date(msg.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-gray-800">{msg.text}</p>
                  </div>
                ))
            ) : (
              <p className="text-xs text-gray-500">
                No messages yet. Send one below to test the AI endpoint and
                shared storage.
              </p>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message or assessment query..."
            className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Send
          </button>
        </form>

        <p className="mt-3 text-xs text-gray-500">
          Open this page in multiple browser tabs to see presence avatars and
          cursors in real-time.
        </p>
      </div>
    </div>
  );
}
