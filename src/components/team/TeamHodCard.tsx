"use client";

import type { TeamMember } from "@/types/team";
import TeamLinkedInButton from "./TeamLinkedInButton";

interface Props {
  member: TeamMember;
}

export default function TeamHodCard({ member }: Props) {
  return (
    <article className="team-card flex flex-col overflow-hidden rounded-[20px] bg-white p-5 shadow-sm sm:flex-row sm:items-end">
      <div className="flex flex-1 flex-col justify-between py-2 sm:pr-4 sm:py-4">
        <div>
          <h3 className="text-[32px] font-medium leading-snug text-black">
            {member.name}
          </h3>
          <p className="mt-2 text-lg text-black/65 whitespace-pre-line">
            {member.title}
          </p>
          {member.description && (
            <p className="mt-1 text-base font-light leading-relaxed text-black/60">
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
      <div className="mx-auto w-full max-w-[217px] flex-shrink-0 sm:mx-0">
        <img
          src={member.image}
          alt={member.name}
          className="h-auto max-h-[271px] w-full object-contain object-bottom"
        />
      </div>
    </article>
  );
}
