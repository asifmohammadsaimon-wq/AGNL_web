"use client";

import type { TeamMember } from "@/types/team";
import Image from "next/image";
import TeamLinkedInButton from "./TeamLinkedInButton";

interface Props {
  member: TeamMember;
}

export default function TeamHodCard({ member }: Props) {
  return (
    <article className="team-card relative isolate flex min-h-[372px] overflow-hidden rounded-[18px] bg-[#f9fcf3] shadow-[inset_0_2px_24px_rgba(70,90,45,0.08),8px_12px_22px_rgba(31,53,30,0.08)] md:min-h-[290px]">
      <div className="relative z-10 flex w-[56%] flex-col items-start px-3 pt-5 pb-3 sm:pl-4 sm:pr-1 md:pt-5">
        <div>
          <h3 className="text-[25px] font-medium leading-[1.35] text-black">
            {member.name}
          </h3>
          <p className="mt-2 text-[12px] leading-[1.45] text-black/70 whitespace-pre-line">
            {member.title}
          </p>
          {member.description && (
            <p className="mt-1 text-[12px] font-light leading-[1.45] text-black/65">
              {member.description}
            </p>
          )}
        </div>
        {member.linkedin && (
          <div className="mt-auto pt-3">
            <TeamLinkedInButton href={member.linkedin} />
          </div>
        )}
      </div>
      <div className="absolute right-0 bottom-0 h-full w-[52%] max-w-[472px]">
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes="(max-width: 767px) 48vw, 472px"
          className="object-contain object-bottom"
        />
      </div>
    </article>
  );
}
