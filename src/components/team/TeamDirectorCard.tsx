"use client";

import type { TeamMember } from "@/types/team";
import TeamLinkedInButton from "./TeamLinkedInButton";
import Image from "next/image";

interface Props {
  member: TeamMember;
}

export default function TeamDirectorCard({ member }: Props) {
  return (
    <article className="team-card relative isolate flex min-h-[320px] overflow-hidden rounded-[20px] bg-[#f9fcf3] shadow-[inset_0_2px_24px_rgba(70,90,45,0.05),8px_12px_22px_rgba(31,53,30,0.08)] sm:min-h-[372px]">
      <div className="flex w-[59%] flex-col items-start px-4 pt-6 pb-3 sm:pl-5 sm:pr-2 sm:pt-9">
        <div>
          <h2 className="text-2xl font-medium leading-[1.45] text-black sm:text-[32px]">
            {member.name}
          </h2>
          <p className="mt-3 text-base text-black/70 sm:text-lg">{member.title}</p>
          <p className="mt-5 text-sm font-light leading-[1.5] text-black/70 sm:text-base">
            {member.description}
          </p>
        </div>
        {member.linkedin && (
          <div className="mt-auto flex pt-4">
            <TeamLinkedInButton href={member.linkedin} />
          </div>
        )}
      </div>
      <div className="absolute right-1 bottom-0 h-[95%] w-[41%] max-w-[250px]">
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes="(max-width: 620px) 41vw, 250px"
          className="object-contain object-bottom"
        />
      </div>
    </article>
  );
}
