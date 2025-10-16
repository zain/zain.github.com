import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  const input = typeof body?.input === "string" ? body.input : "";

  return NextResponse.json({
    messages: [
      {
        role: "assistant",
        content: input,
      },
    ],
  });
}
