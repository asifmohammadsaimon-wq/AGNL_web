"use client";

import type { TeamMember } from "@/types/team";
import Image from "next/image";
import TeamLinkedInButton from "./TeamLinkedInButton";

interface Props {
  member: TeamMember;
}

export default function TeamGmCard({ member }: Props) {
  return (
    <article className="team-card @container relative isolate flex min-h-[372px] overflow-hidden rounded-[18px] bg-[#f9fcf3] shadow-[inset_0_2px_24px_rgba(70,90,45,0.08),8px_12px_22px_rgba(31,53,30,0.08)] md:min-h-[290px] lg:min-h-[372px]">
      <div className="relative z-10 flex w-[62%] flex-col items-start pb-[clamp(16px,3.3cqw,20px)] pl-[clamp(12px,3.3cqw,20px)] pt-[clamp(24px,6.5cqw,40px)] @min-[380px]:w-[53%]">
        <div>
          <h2 className="text-[clamp(20px,5.2cqw,32px)] font-medium leading-[1.25] text-black">
            {member.name}
          </h2>
          <p className="mt-[clamp(8px,2.6cqw,16px)] whitespace-pre-line text-[clamp(14px,3cqw,18px)] leading-[1.5] text-black/65">
            {member.title}
          </p>
          {member.description && (
            <p className="mt-[clamp(14px,3.3cqw,20px)] text-[clamp(13px,2.6cqw,16px)] font-light leading-[1.5] text-black/65 @min-[380px]:max-w-[43cqw]">
              {member.description}
            </p>
          )}
        </div>
        <div className="mt-auto flex pt-3">
          <TeamLinkedInButton href={member.linkedin} large />
        </div>
      </div>
      <div className="absolute right-0 bottom-0 h-full w-[37%] max-w-[303px] @min-[380px]:right-[3.3%] @min-[380px]:w-[49.5%]">
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes="(max-width: 620px) 49vw, (max-width: 767px) 303px, (max-width: 1439px) 25vw, 290px"
          className={`object-contain object-bottom ${member.id === 8 ? "origin-bottom scale-95" : ""}`}
        />
      </div>
    </article>
  );
}
