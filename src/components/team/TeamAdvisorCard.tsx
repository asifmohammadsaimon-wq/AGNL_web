"use client";

import type { TeamMember } from "@/types/team";
import TeamLinkedInButton from "./TeamLinkedInButton";

interface Props {
  member: TeamMember;
}

export default function TeamAdvisorCard({ member }: Props) {
  return (
    <article className="team-card flex flex-col overflow-hidden rounded-[20px] bg-white p-5 shadow-sm sm:flex-row sm:items-stretch">
      <div className="flex flex-1 flex-col justify-between py-2 sm:px-2 sm:py-4">
        <div className="space-y-3">
          <h2 className="text-[32px] font-medium leading-snug text-black">
            {member.name}
          </h2>
          <p className="text-lg text-black/65 whitespace-pre-line">{member.title}</p>
          {member.description && (
            <p className="text-base font-light leading-relaxed text-black/60">
              {member.description}
            </p>
          )}
        </div>
        {member.linkedin && (
          <div className="mt-6">
            <TeamLinkedInButton href={member.linkedin} />
          </div>
        )}
      </div>
      <div className="relative mx-auto h-[300px] w-full max-w-[276px] flex-shrink-0 overflow-hidden sm:mx-0 sm:h-[348px] sm:self-end">
        <img
          src={member.image}
          alt={member.name}
          className="h-full w-full object-cover object-top"
        />
      </div>
    </article>
  );
  
  
}

