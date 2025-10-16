import { Liveblocks } from "@liveblocks/node";
import { NextResponse } from "next/server";
import { env } from "@/env";

const liveblocks = new Liveblocks({
  secret: env.LIVEBLOCKS_SECRET_KEY,
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (typeof body?.roomId !== "string" || body.roomId.length === 0) {
    return NextResponse.json({ error: "roomId is required" }, { status: 400 });
  }

  const session = liveblocks.prepareSession(
    `user-${Math.random().toString(36).slice(2, 9)}`,
  );

  session.allow(body.roomId, session.FULL_ACCESS);

  const { body: sessionBody, status } = await session.authorize();

  return new NextResponse(sessionBody, { status });
}
