# MSK Assistant

A collaborative musculoskeletal assessment assistant built with Next.js 14, Vercel AI SDK, and Liveblocks.

## Features

- **Real-time Collaboration**: Multiple users can join the same session and see each other's presence with custom avatars and cursors
- **Multiplayer Foundation**: Built with Liveblocks for real-time synchronization
- **AI Assessment**: Integrated Vercel AI SDK endpoint for future AI-powered assessments
- **Consent & Disclaimer**: Includes medical disclaimer banner and informed consent modal
- **Shared Storage**: Messages are synchronized across all participants in real-time

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key
- Liveblocks account and secret key

### Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the root of the `msk-assistant` directory:

```bash
cp .env.example .env
```

3. Add your API keys to `.env`:

```
OPENAI_API_KEY=sk-your-openai-key-here
LIVEBLOCKS_SECRET_KEY=sk_your_liveblocks_secret_key_here
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the home page.

### Testing Real-time Collaboration

1. Navigate to a session: [http://localhost:3000/session/demo-room](http://localhost:3000/session/demo-room)
2. Open the same URL in multiple browser tabs or windows
3. You should see:
   - Each participant's avatar in the top right
   - Real-time cursor movements
   - Shared messages synchronized across all tabs

## Project Structure

```
msk-assistant/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── ai/assess/route.ts      # AI assessment endpoint (echo for now)
│   │   │   └── liveblocks-auth/route.ts # Liveblocks authentication
│   │   ├── session/[id]/page.tsx        # Dynamic session pages
│   │   ├── layout.tsx                   # Root layout with disclaimer & consent
│   │   └── page.tsx                     # Home page
│   ├── components/
│   │   ├── ChatPlaceholder.tsx          # Chat UI with shared storage
│   │   ├── ConsentModal.tsx             # Informed consent modal
│   │   ├── Cursors.tsx                  # Real-time cursor presence
│   │   ├── DisclaimerBanner.tsx         # Medical disclaimer banner
│   │   ├── PresenceAvatars.tsx          # Participant avatars
│   │   └── SessionView.tsx              # Main session view with RoomProvider
│   ├── env.ts                           # Environment variable validation
│   └── liveblocks.config.ts             # Liveblocks client configuration
├── .env.example                         # Example environment variables
└── README.md                            # This file
```

## Environment Variables

- `OPENAI_API_KEY`: Your OpenAI API key (required)
- `LIVEBLOCKS_SECRET_KEY`: Your Liveblocks secret key (required)

## Deployment

This app is ready to deploy on Vercel:

1. Push your code to a Git repository
2. Import the project in Vercel
3. Set the root directory to `msk-assistant`
4. Add your environment variables in the Vercel dashboard
5. Deploy!

## Next Steps

- Integrate actual AI assessment logic with OpenAI
- Add more sophisticated chat UI with markdown support
- Implement user authentication
- Add assessment templates and structured data capture
- Enhance presence indicators with typing states
- Add audio/video capabilities

## License

Educational use only. Not for production medical use.
