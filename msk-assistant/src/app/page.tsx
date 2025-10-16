import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <main className="max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-gray-900">
          MSK Assistant
        </h1>
        <p className="mt-4 text-gray-600">
          A collaborative educational tool for musculoskeletal assessment.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Create or join a session to collaborate with others in real-time.
        </p>
        <div className="mt-6">
          <Link
            href="/session/demo-room"
            className="block w-full rounded-lg bg-blue-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
          >
            Start a Session
          </Link>
        </div>
      </main>
    </div>
  );
}
