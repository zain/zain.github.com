"use client";

import { useEffect, useState } from "react";
import { LiveList } from "@liveblocks/client";
import { RoomProvider } from "@/liveblocks.config";
import { Cursors } from "./Cursors";
import { PresenceAvatars } from "./PresenceAvatars";
import { ChatPlaceholder } from "./ChatPlaceholder";

interface SessionViewProps {
  roomId: string;
}

function getRandomColor() {
  const colors = [
    "#DC2626",
    "#EA580C",
    "#D97706",
    "#65A30D",
    "#059669",
    "#0891B2",
    "#2563EB",
    "#7C3AED",
    "#C026D3",
    "#DB2777",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

function getRandomName() {
  const adjectives = ["Swift", "Bright", "Calm", "Bold", "Wise", "Quick"];
  const nouns = ["Fox", "Owl", "Bear", "Wolf", "Eagle", "Lion"];
  return `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${
    nouns[Math.floor(Math.random() * nouns.length)]
  }`;
}

export function SessionView({ roomId }: SessionViewProps) {
  const [userName, setUserName] = useState("");
  const [userColor, setUserColor] = useState("");

  useEffect(() => {
    setUserName(getRandomName());
    setUserColor(getRandomColor());
  }, []);

  if (!userName || !userColor) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <RoomProvider
      id={roomId}
      initialPresence={{
        cursor: null,
        name: userName,
        color: userColor,
      }}
      initialStorage={{
        messages: new LiveList([]),
      }}
    >
      <div className="flex min-h-screen flex-col">
        <header className="border-b bg-white px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Session: {roomId}
              </h1>
              <p className="text-sm text-gray-500">You are: {userName}</p>
            </div>
            <PresenceAvatars />
          </div>
        </header>

        <main className="flex-1 p-6">
          <ChatPlaceholder />
        </main>

        <Cursors />
      </div>
    </RoomProvider>
  );
}
