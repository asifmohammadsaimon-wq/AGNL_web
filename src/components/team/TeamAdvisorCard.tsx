"use client";

import type { TeamMember } from "@/types/team";
import Image from "next/image";
import TeamLinkedInButton from "./TeamLinkedInButton";

interface Props {
  member: TeamMember;
}

export default function TeamAdvisorCard({ member }: Props) {
  return (
    <article className="team-card relative isolate flex min-h-[330px] overflow-hidden rounded-[18px] bg-[#f9fcf3] shadow-[inset_0_2px_24px_rgba(70,90,45,0.08),8px_12px_22px_rgba(31,53,30,0.08)] sm:min-h-[372px]">
      <div className="relative z-10 flex w-[61%] flex-col items-start px-4 pt-6 pb-4 sm:pl-4 sm:pr-2 sm:pt-6 sm:pb-3">
        <div>
          <h2 className="text-[25px] font-medium leading-[1.45] text-black sm:text-[32px]">
            {member.name}
          </h2>
          <p className="mt-2 text-[12px] text-black/70 sm:text-[12px]">{member.title}</p>
          {member.description && (
            <p className="mt-4 text-[11px] font-light leading-[1.5] text-black/65 sm:text-[11px]">
              {member.description}
            </p>
          )}
        </div>
        {member.linkedin && (
          <div className="mt-auto pt-4">
            <TeamLinkedInButton href={member.linkedin} />
          </div>
        )}
      </div>
      <div className="absolute right-0 bottom-0 h-full w-[44%] max-w-[341px]">
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes="(max-width: 620px) 41vw, 341px"
          className={`object-contain object-bottom ${member.id === 3 ? "origin-bottom scale-93" : ""}`}
        />
      </div>
    </article>
  );
  
  
}

