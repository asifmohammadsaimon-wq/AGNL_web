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
    <section ref={sectionRef} className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              className={`team-tab-btn rounded-lg px-4 py-4 text-base font-bold transition-colors min-w-[160px] sm:min-w-[201px] ${
                activeTab === tab.id
                  ? "bg-[#1A3E29] text-white"
                  : "bg-white text-[#1A3E29] hover:bg-white/90"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div ref={contentRef} key={activeTab}>
          {activeTab === "directors" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
              {directors.map((member) => (
                <TeamDirectorCard key={member.id} member={member} />
              ))}
            </div>
          )}

          {activeTab === "advisors" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
              {advisors.map((member) => (
                <TeamAdvisorCard key={member.id} member={member} />
              ))}
            </div>
          )}

          {activeTab === "hod" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
                {generalManagers.map((member) => (
                  <TeamGmCard key={member.id} member={member} />
                ))}
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
