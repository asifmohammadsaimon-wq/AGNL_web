import type { TeamMember } from "@/types/team";
import { TeamProfileCard } from "./TeamDirectorCard";

export default function TeamAdvisorCard({ member }: { member: TeamMember }) {
  return <TeamProfileCard member={member} advisor />;
}
