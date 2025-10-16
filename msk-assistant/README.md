# MSK Assistant

A collaborative musculoskeletal assessment assistant built with Next.js 14, Vercel AI SDK, and Liveblocks.

## Features

- **Real-time Collaboration** – Multiple users can join the same session and see each other's presence with custom avatars and cursors.
- **Multiplayer Foundation** – Liveblocks backs shared storage and presence updates.
- **AI Assessment Endpoint** – Vercel AI SDK endpoint that currently echoes input, ready to wire in AI logic.
- **Consent & Disclaimer** – Global medical disclaimer banner and an informed consent modal ensure safe usage.
- **Shared Storage** – Messages synchronize across all participants in real time.

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- OpenAI API key
- Liveblocks secret key

### Installation

```bash
npm install
```

Copy the example environment file and fill in your keys:

```bash
cp .env.example .env
```

Update `.env`:

```
OPENAI_API_KEY=sk-your-openai-key-here
LIVEBLOCKS_SECRET_KEY=sk_your_liveblocks_secret_key_here
```

### Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the home page.

### Testing Real-time Collaboration

1. Navigate to a room URL, e.g. [http://localhost:3000/session/demo-room](http://localhost:3000/session/demo-room)
2. Open the same URL in multiple browser tabs or devices
3. You should see:
   - Presence avatars in the header for each participant
   - Live cursors following mouse movements
   - Shared chat messages across all participants

## Project Structure

```
msk-assistant/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── ai/assess/route.ts      # Vercel AI SDK echo endpoint
│   │   │   └── liveblocks-auth/route.ts # Liveblocks server auth
│   │   ├── session/[id]/page.tsx        # Dynamic session pages
│   │   ├── layout.tsx                   # Root layout with disclaimer & consent
│   │   └── page.tsx                     # Landing page
│   ├── components/
│   │   ├── ChatPlaceholder.tsx          # Shared chat UI
│   │   ├── ConsentModal.tsx             # Informed consent modal
│   │   ├── Cursors.tsx                  # Real-time cursor presence
│   │   ├── DisclaimerBanner.tsx         # Not medical advice banner
│   │   ├── PresenceAvatars.tsx          # Participant avatars
│   │   └── SessionView.tsx              # Room wrapper
│   ├── env.ts                           # Environment validation (zod)
│   └── liveblocks.config.ts             # Liveblocks client & context setup
├── .env.example
├── README.md
└── package.json
```

## Environment Variables

Validated with Zod at runtime via `src/env.ts`:

- `OPENAI_API_KEY`
- `LIVEBLOCKS_SECRET_KEY`

## Deployment

This app is ready for Vercel deployment:

1. Set the project root to `msk-assistant`
2. Configure the environment variables above
3. Run the default build command `npm run build`

## Next Steps

- Replace the echo endpoint with real OpenAI assessments
- Add authentication and session management
- Enhance the chat interface with conversation history and AI responses
- Introduce structured assessment templates

---

_Not for clinical use. Educational purposes only._
