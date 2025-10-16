import { SessionView } from "@/components/SessionView";

interface SessionPageProps {
  params: {
    id: string;
  };
}

export default function SessionPage({ params }: SessionPageProps) {
  return <SessionView roomId={params.id} />;
}
