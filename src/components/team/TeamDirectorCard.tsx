import Image from "next/image";
import type { TeamMember } from "@/types/team";
import TeamLinkedInButton from "./TeamLinkedInButton";

export const teamCardSurface =
  "@container relative isolate min-w-0 overflow-hidden rounded-[20px] bg-linear-to-b from-[#f8fbf1]/12 to-white/12 shadow-[12px_12px_24px_#0000000f,inset_5px_7px_27px_#22351e08,inset_0_-1px_0_#ffffffa6]";

export function TeamProfileCard({ member, advisor = false }: { member: TeamMember; advisor?: boolean }) {
  const first = member.id === (advisor ? 3 : 1);
  const cardSize = advisor ? "min-h-[598px]" : "min-h-[706px]";
  const portrait = advisor
    ? first
      ? "mt-[33px] h-[279px] w-[202px] lg:top-[36px] lg:right-[2.04%] lg:h-[341px] lg:w-[40.37%]"
      : "mt-[21px] h-[279px] w-[227px] lg:top-[27px] lg:right-[3.3%] lg:h-[348px] lg:w-[45%]"
    : "mt-[10px] h-[361px] w-[250px] lg:top-[20px] lg:right-[.65%] lg:h-[361px] lg:w-[40.78%]";
  const textWidth = first ? "max-lg:px-3" : "";
  const badge = advisor
    ? first ? "lg:bottom-3" : "lg:bottom-4"
    : "lg:bottom-[11px]";
  return (
    <article className={`${teamCardSurface} ${cardSize} flex flex-col lg:block lg:min-h-[372px] lg:max-xl:min-h-[390px]`}>
      <div className={`relative mx-auto max-w-full shrink-0 overflow-hidden lg:absolute lg:mt-0 ${portrait}`}>
        <div className={`absolute inset-y-0 ${!advisor && first ? "left-[-16.66%] w-[133.32%]" : "inset-x-0"}`}><Image src={member.image} alt={member.name} fill sizes="(max-width: 1023px) 334px, 335px" className={`object-top ${!advisor && first ? "object-cover" : "object-contain"}`} /></div>
      </div>
      <div className={`relative z-10 flex grow flex-col ${textWidth} lg:w-[51.71%] lg:pt-9 lg:ml-5 lg:max-xl:w-[54%]`}>
        <h2 className="text-[32px] leading-[1.5] font-medium text-black lg:text-[clamp(26px,5.22cqw,32px)]">{member.name}</h2>
        <p className="mt-2.5 text-[18px] leading-[1.5] text-black/65 lg:text-[clamp(14px,2.94cqw,18px)]">{member.title}</p>
        <p className="mt-5 text-[16px] leading-6 font-light text-black/60 lg:text-[clamp(12px,2.61cqw,16px)] lg:leading-[1.5]">
          {member.mobileDescription ? <>
            <span className="lg:hidden">{member.mobileDescription}</span>
            <span className="hidden lg:inline">{member.description}</span>
          </> : member.description}
        </p>
      </div>
      <div className={`relative z-10 mt-auto flex pt-5 pb-2.5 lg:absolute lg:left-5 lg:p-0 ${textWidth} ${badge} ${advisor ? first ? "max-lg:pb-[33px]" : "max-lg:pb-[21px]" : ""}`}>
        <TeamLinkedInButton href={member.linkedin} name={member.name} />
      </div>
    </article>
  );
}

export default function TeamDirectorCard({ member }: { member: TeamMember }) {
  return <TeamProfileCard member={member} />;
}
