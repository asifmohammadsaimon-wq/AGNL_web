import Image from "next/image";
import type { TeamMember } from "@/types/team";
import { teamCardSurface } from "./TeamDirectorCard";
import TeamLinkedInButton from "./TeamLinkedInButton";

const desktopPortrait: Record<number, string> = {
  5: "lg:right-[.37%] lg:h-[267px] lg:w-[53.23%]",
  6: "lg:right-[2.49%] lg:h-[271px] lg:w-[53.98%]",
  7: "lg:right-[2.99%] lg:h-[258px] lg:w-[50.5%]",
};

export default function TeamHodCard({ member }: { member: TeamMember }) {
  return (
    <article className={`${teamCardSurface} min-h-[126px] max-lg:rounded-[8.277px] max-lg:shadow-[4.966px_4.966px_9.932px_#0000000f,inset_3px_3px_12px_#22351e06] lg:min-h-[290px] ${member.mobileOnly ? "lg:hidden" : ""}`}>
      <div className={`absolute right-0 bottom-0 h-[119px] w-[57.47%] ${desktopPortrait[member.id] ?? ""}`}>
        <Image src={member.image} alt={member.name} fill sizes="(max-width: 1023px) 96px, 217px" className="object-contain object-right-bottom" />
      </div>
      <div className="relative z-10 pt-[7px] ml-2 w-[57%] lg:ml-[20.5px] lg:pt-9">
        <h3 className="max-w-[85px] text-[14px] leading-[1.5] font-medium text-black lg:max-w-none lg:text-[clamp(23px,7.96cqw,32px)]">{member.name}</h3>
        <p className="mt-[4.138px] text-[10px] leading-[1.5] font-light whitespace-pre-line text-black/65 lg:mt-2.5 lg:text-[clamp(14px,4.48cqw,18px)] lg:font-normal">{member.title}</p>
      </div>
      <div className="absolute z-10 bottom-[6px] left-2 flex lg:bottom-[17px] lg:left-[20.5px]">
        <TeamLinkedInButton href={member.linkedin} name={member.name} compact />
      </div>
    </article>
  );
}
