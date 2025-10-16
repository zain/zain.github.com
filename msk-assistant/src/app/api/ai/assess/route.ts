import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);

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
