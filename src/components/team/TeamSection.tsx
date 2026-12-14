"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { TeamContent, TeamTab } from "@/types/team";
import TeamDirectorCard from "./TeamDirectorCard";
import TeamAdvisorCard from "./TeamAdvisorCard";
import TeamGmCard from "./TeamGmCard";
import TeamHodCard from "./TeamHodCard";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  tabs: TeamContent["tabs"];
  directors: TeamContent["directors"];
  advisors: TeamContent["advisors"];
  generalManagers: TeamContent["generalManagers"];
  hod: TeamContent["hod"];
}

export default function TeamSection({
  tabs,
  directors,
  advisors,
  generalManagers,
  hod,
}: Props) {
  const [activeTab, setActiveTab] = useState<TeamTab["id"]>("directors");
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".team-tab-btn",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: { trigger: sectionRef.current, start: "top 85%", once: true },
        }
      );
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      if (!contentRef.current) return;

      gsap.fromTo(
        contentRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
          immediateRender: false,
        }
      );

      gsap.fromTo(
        ".team-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          immediateRender: false,
        }
      );
    },
    { scope: contentRef, dependencies: [activeTab] }
  );

  const handleTabChange = (tabId: TeamTab["id"]) => {
    setActiveTab(tabId);
  };

  return (
    <section ref={sectionRef} className="pt-8 pb-12 md:pt-[60px] md:pb-[90px]">
      <div className="page-shell">
        <div className="mx-auto mb-7 grid max-w-[682px] grid-cols-3 gap-2 sm:gap-5 md:mb-10 md:gap-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              aria-pressed={activeTab === tab.id}
              className={`team-tab-btn min-h-[46px] rounded-lg px-2 py-2 text-sm font-semibold transition-colors sm:text-base ${
                activeTab === tab.id
                  ? "bg-[#0D401C] text-white"
                  : "bg-[#E6EDE1] text-[#627F6B] hover:bg-[#d9e5d3]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div ref={contentRef} key={activeTab}>
          {activeTab === "directors" && (
            <div className="grid grid-cols-1 gap-[22px] lg:grid-cols-2">
              {directors.map((member) => (
                <TeamDirectorCard key={member.id} member={member} />
              ))}
            </div>
          )}

          {activeTab === "advisors" && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-4 lg:gap-6">
              {advisors.map((member) => (
                <TeamAdvisorCard key={member.id} member={member} />
              ))}
            </div>
          )}

          {activeTab === "hod" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-3 lg:gap-6">
                {generalManagers.map((member) => (
                  <TeamGmCard key={member.id} member={member} />
                ))}
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-3 lg:gap-6">
                {hod.map((member) => (
                  <TeamHodCard key={member.id} member={member} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
