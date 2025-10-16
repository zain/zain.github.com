"use client";

import { useOthers, useSelf } from "@/liveblocks.config";
import clsx from "clsx";

export function PresenceAvatars() {
  const self = useSelf();
  const others = useOthers();

  const participants = [
    ...(self ? [self] : []),
    ...others.map((other) => other),
  ];

  return (
    <div className="flex items-center gap-2">
      {participants.map(({ connectionId, presence }, index) => {
        if (!presence) return null;

        const initials = presence.name
          .split(" ")
          .map((part) => part[0]?.toUpperCase())
          .join("");

        return (
          <div
            key={`${connectionId}-${index}`}
            className={clsx(
              "flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white shadow",
              {
                "ring-2 ring-offset-2 ring-blue-500": self?.connectionId === connectionId,
              }
            )}
            style={{ backgroundColor: presence.color }}
            title={presence.name}
          >
            {initials || "?"}
          </div>
        );
      })}
      {participants.length === 0 && (
        <div className="text-sm text-gray-500">No participants yet</div>
      )}
    </div>
  );
}
