"use client";

import { useState, type KeyboardEvent } from "react";
import type { TeamContent, TeamTab } from "@/types/team";
import TeamDirectorCard from "./TeamDirectorCard";
import TeamAdvisorCard from "./TeamAdvisorCard";
import TeamGmCard from "./TeamGmCard";
import TeamHodCard from "./TeamHodCard";

type Props = Pick<TeamContent, "tabs" | "directors" | "advisors" | "generalManagers" | "hod">;
const profileGrid = "grid grid-cols-1 gap-5 lg:grid-cols-2";

export default function TeamSection({ tabs, directors, advisors, generalManagers, hod }: Props) {
  const [activeTab, setActiveTab] = useState<TeamTab["id"]>("directors");

  function navigateTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break;
      case "ArrowRight": next = (index + 1) % tabs.length; break;
      case "Home": next = 0; break;
      case "End": next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    const tab = tabs[next];
    setActiveTab(tab.id);
    document.getElementById(`team-tab-${tab.id}`)?.focus();
  }

  return (
    <section className={`pt-[60.717px] ${activeTab === "hod" ? "pb-[43px]" : "pb-[60px]"} md:pt-[59px] lg:pb-[90px]`}>
      <div className="mx-auto w-[min(341px,100%_-_34px)] lg:w-[min(86.528%,1246px)]">
        <div role="tablist" aria-label="Team categories" className="mx-auto mb-10 flex max-w-[342px] flex-wrap justify-center gap-5 lg:max-w-[683px] lg:flex-nowrap lg:gap-10">
          {tabs.map((tab, index) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`team-tab-${tab.id}`}
                aria-controls={`team-panel-${tab.id}`}
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(event) => navigateTab(event, index)}
                className={`h-[46px] w-[calc((100%_-_20px)/2)] rounded-lg px-1 text-[16px] leading-6 font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a3e29] lg:w-[201px] ${active ? "bg-[#0d401c] text-white motion-safe:transition-[filter] motion-safe:duration-[639ms] motion-safe:ease-in-out hover:brightness-110" : "bg-[#0d401c]/8 text-[#0d401c]/65"}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {tabs.map(({ id }) => (
          <div key={id} role="tabpanel" id={`team-panel-${id}`} aria-labelledby={`team-tab-${id}`} hidden={id !== activeTab}>
            {id === activeTab && (id === "directors" ? (
              <div className={profileGrid}>
                {directors.map((member) => <TeamDirectorCard key={member.id} member={member} />)}
              </div>
            ) : id === "advisors" ? (
              <div className={profileGrid}>
                {advisors.map((member) => <TeamAdvisorCard key={member.id} member={member} />)}
              </div>
            ) : (
              <div className="space-y-10">
                <div className={profileGrid}>
                  {generalManagers.map((member) => <TeamGmCard key={member.id} member={member} />)}
                </div>
                <div className="grid grid-cols-2 gap-x-[8.277px] gap-y-5 lg:grid-cols-3 lg:gap-5">
                  {hod.map((member) => <TeamHodCard key={member.id} member={member} />)}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
