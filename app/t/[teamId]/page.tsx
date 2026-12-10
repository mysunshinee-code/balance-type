import { TeamPlay } from "@/components/team-play";

export default async function TeamPage({ params }: PageProps<"/t/[teamId]">) {
  const { teamId } = await params;
  return <TeamPlay teamId={teamId} />;
}
