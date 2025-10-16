"use client";

import { useMyPresence, useOthers } from "@/liveblocks.config";
import { useCallback, useEffect } from "react";

export function Cursors() {
  const [, updateMyPresence] = useMyPresence();
  const others = useOthers();

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      updateMyPresence({
        cursor: {
          x: e.clientX,
          y: e.clientY,
        },
      });
    },
    [updateMyPresence],
  );

  const handlePointerLeave = useCallback(() => {
    updateMyPresence({ cursor: null });
  }, [updateMyPresence]);

  useEffect(() => {
    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [handlePointerMove, handlePointerLeave]);

  return (
    <>
      {others.map(({ connectionId, presence }) => {
        if (!presence.cursor) return null;

        return (
          <div
            key={connectionId}
            style={{
              position: "fixed",
              left: 0,
              top: 0,
              transform: `translate(${presence.cursor.x}px, ${presence.cursor.y}px)`,
              pointerEvents: "none",
              zIndex: 100,
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 3L20 18L14 18L10 22L5 3Z"
                fill={presence.color}
                stroke="white"
                strokeWidth="2"
              />
            </svg>
            <span
              style={{
                backgroundColor: presence.color,
              }}
              className="ml-1 rounded-md px-2 py-1 text-xs text-white shadow-sm"
            >
              {presence.name}
            </span>
          </div>
        );
      })}
    </>
  );
}
