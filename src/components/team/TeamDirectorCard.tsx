"use client";

import type { TeamMember } from "@/types/team";
import TeamLinkedInButton from "./TeamLinkedInButton";

interface Props {
  member: TeamMember;
}

export default function TeamDirectorCard({ member }: Props) {
  return (
    <article className="team-card flex flex-col overflow-hidden rounded-[20px] bg-white p-5 shadow-sm lg:flex-row lg:items-stretch">
      <div className="flex flex-1 flex-col justify-between py-4 lg:pr-6">
        <div className="space-y-4">
          <h2 className="text-2xl font-medium leading-snug text-black md:text-[32px]">
            {member.name}
          </h2>
          <p className="text-lg text-black/65 whitespace-pre-line md:text-lg">{member.title}</p>
          <p className="text-sm font-light leading-relaxed text-black/60 md:text-base">
            {member.description}
          </p>
        </div>
        {member.linkedin && (
          <div className="mt-6">
            <TeamLinkedInButton href={member.linkedin} />
          </div>
        )}
      </div>
      <div className="mx-auto w-full max-w-[250px] flex-shrink-0 self-end lg:mx-0">
        <img
          src={member.image}
          alt={member.name}
          className="h-auto w-full max-h-[361px] object-cover object-top"
        />
      </div>
    </article>
  );
}
