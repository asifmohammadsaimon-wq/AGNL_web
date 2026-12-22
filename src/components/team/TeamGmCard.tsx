import Image from "next/image";
import type { TeamMember } from "@/types/team";
import { teamCardSurface } from "./TeamDirectorCard";
import TeamLinkedInButton from "./TeamLinkedInButton";

export default function TeamGmCard({ member }: { member: TeamMember }) {
  const portrait = member.desktopOnly
    ? "lg:top-[15px] lg:right-[7.34%] lg:h-[422px] lg:w-[44.37%]"
    : "lg:top-0 lg:right-[3.43%] lg:h-[388px] lg:w-[49.43%]";
  return (
    <article className={`${teamCardSurface} min-h-[545px] flex flex-col lg:block lg:min-h-[372px] lg:max-xl:min-h-[390px] ${member.desktopOnly ? "max-lg:hidden" : ""}`}>
      <div className={`relative mx-auto mt-2.5 h-[388px] w-[min(303px,100%_-_20px)] shrink-0 lg:absolute lg:mt-0 ${portrait}`}>
        <Image src={member.image} alt={member.name} fill sizes="303px" className={`object-top ${member.desktopOnly ? "origin-top scale-[1.07] object-contain" : "object-cover"}`} />
      </div>
      <div className="relative z-10 mx-3 lg:ml-5 lg:mr-0 lg:w-[51.71%] lg:pt-9">
        <h2 className="text-[32px] leading-[1.5] font-medium text-black lg:text-[clamp(24px,5.22cqw,32px)]">{member.name}</h2>
        <p className="mt-2.5 text-[18px] leading-[27px] whitespace-pre-line text-black/65 lg:text-[clamp(14px,2.94cqw,18px)]">
          {member.mobileTitle ? <>
            <span className="lg:hidden">{member.mobileTitle}</span>
            <span className="hidden lg:inline">{member.title}</span>
          </> : member.title}
        </p>
        <p className="mt-5 hidden w-[min(269px,88%)] text-[clamp(12px,2.61cqw,16px)] leading-[1.5] font-light text-black/60 lg:block">{member.description}</p>
      </div>
      <div className="relative z-10 mx-3 mt-auto flex pt-5 pb-2.5 lg:absolute lg:bottom-[21px] lg:left-5 lg:m-0 lg:p-0">
        <TeamLinkedInButton href={member.linkedin} name={member.name} />
      </div>
    </article>
  );
}
