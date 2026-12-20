"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AgrigateLogo from "@/assets/agrigate.svg";

const solutionsLinks = [
  { href: "/solutions/farmers", label: "Solution for Farmers" },
  { href: "/solutions/retailers", label: "Solution for Retailers" },
  { href: "/solutions/consumers", label: "Solution for Consumers" },
];

const projectLinks = [
  {
    href: "/projects/ashar-alo/broiler-farming",
    label: "Ashar Alo Poultry Farming",
  },
  { href: "/projects/ashar-alo/fish-farming", label: "Ashar Alo Fish Farming" },
  {
    href: "/projects/smart-farming/poultry-farming",
    label: "Smart Poultry Farming",
  },
];

const appLinks = [{ href: "/app", label: "Agrigate App" }];

type MenuKey = "solutions" | "projects" | "apps";

const dropdowns: {
  key: MenuKey;
  label: string;
  links: { href: string; label: string }[];
}[] = [
  { key: "solutions", label: "Solutions", links: solutionsLinks },
  { key: "projects", label: "Projects", links: projectLinks },
  { key: "apps", label: "Apps", links: appLinks },
];

// Typography spec: Outfit, Medium (500), 18px, line-height 150%, letter-spacing 0
const navText =
  "font-outfit font-medium text-[18px] leading-[150%] tracking-normal text-center";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Home page: glass at the top, solid after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll(); // correct state on load / refresh mid-page
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Clear any pending close timer on unmount
  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  const isSolid = !isHome || scrolled;

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const open = (key: MenuKey) => {
    cancelClose();
    setOpenMenu(key);
  };

  // Small delay so the menu doesn't flicker when the mouse moves between items
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  };

  const closeNow = () => {
    cancelClose();
    setOpenMenu(null);
  };

  const active = dropdowns.find((d) => d.key === openMenu);

  const triggerClass = (key: MenuKey) =>
    `${navText} px-2 transition-colors ${
      openMenu === key ? "text-[#C1D06D]" : "text-white hover:text-[#C1D06D]"
    }`;

  const plainLinkClass = `${navText} text-white hover:text-[#C1D06D] transition-colors`;

  return (
    <nav
      className="fixed top-0 w-full z-50 font-outfit"
      onMouseLeave={scheduleClose}
      onMouseEnter={cancelClose}
      // closes when keyboard focus leaves the header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) closeNow();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") closeNow();
      }}
    >
      {/* Solid layer: always on for other pages, fades in after scroll on home */}
      <div
        className={`absolute inset-0 -z-10 bg-[#0D401C] in-[.broiler-page]:bg-[#1A3E29] transition-opacity duration-300 ${
          isSolid ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Ombré glass layers: home page only, fade out after scroll */}
      {isHome && (
        <>
          <div
            className={`absolute inset-0 -z-10 bg-gradient-to-b from-[#0D401C] via-[#0D401C]/60 to-transparent transition-opacity duration-300 ${
              scrolled ? "opacity-0" : "opacity-100"
            }`}
          />
          <div
            className={`absolute inset-0 -z-10 backdrop-blur-md transition-opacity duration-300 ${
              scrolled ? "opacity-0" : "opacity-100"
            }`}
            style={{
              maskImage: "linear-gradient(to bottom, black 40%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 40%, transparent)",
            }}
          />
        </>
      )}

      <div className="page-shell">
        <div className="flex justify-between items-center h-[72px] md:h-[79px]">
          <Link href="/" className="relative w-[148px] h-[36px] shrink-0">
            <Image
              src={AgrigateLogo}
              alt="Agrigate Logo"
              className="object-contain"
              fill
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            <button
              onMouseEnter={() => open("solutions")}
              onFocus={() => open("solutions")}
              onClick={() =>
                openMenu === "solutions" ? closeNow() : open("solutions")
              } // tap support
              className={triggerClass("solutions")}
              aria-expanded={openMenu === "solutions"}
              aria-haspopup="true"
            >
              Solutions
            </button>

            <button
              onMouseEnter={() => open("projects")}
              onFocus={() => open("projects")}
              onClick={() =>
                openMenu === "projects" ? closeNow() : open("projects")
              }
              className={triggerClass("projects")}
              aria-expanded={openMenu === "projects"}
              aria-haspopup="true"
            >
              Projects
            </button>

            <Link
              href="/impact"
              onMouseEnter={closeNow}
              className={plainLinkClass}
            >
              Impact
            </Link>

            <button
              onMouseEnter={() => open("apps")}
              onFocus={() => open("apps")}
              onClick={() => (openMenu === "apps" ? closeNow() : open("apps"))}
              className={triggerClass("apps")}
              aria-expanded={openMenu === "apps"}
              aria-haspopup="true"
            >
              Apps
            </button>

            <Link
              href="/contact"
              onMouseEnter={closeNow}
              className={plainLinkClass}
            >
              Contact us
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center rounded-full border border-white/40 p-0.5 text-sm font-medium in-[.broiler-page]:gap-2 in-[.broiler-page]:bg-white/10 in-[.broiler-page]:px-2 in-[.broiler-page]:py-2">
              <span className="rounded-full bg-[#C1D06D] text-[#1A3E29] px-3 py-1">
                English
              </span>
              <span className="text-white px-3 py-1">বাংলা</span>
            </div>

            <button
              className="lg:hidden p-3 text-white rounded-lg hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? (
                <X className="w-7 h-7" />
              ) : (
                <Menu className="w-7 h-7" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div
            className={`lg:hidden pb-4 border-t border-white/30 pt-4 flex flex-col space-y-1 ${
              isSolid ? "" : "bg-[#0D401C]/95 backdrop-blur-md"
            }`}
          >
            {[...solutionsLinks, ...projectLinks].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white hover:text-[#C1D06D] transition-colors py-2 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {[
              { href: "/impact", label: "Impact", dim: false },
              { href: "/app", label: "Apps", dim: false },
              { href: "/contact", label: "Contact us", dim: false },
              { href: "/about", label: "About", dim: true },
              { href: "/sustainability", label: "Sustainability", dim: true },
              { href: "/team", label: "Teams", dim: true },
              { href: "/blog", label: "Blogs", dim: true },
              { href: "/careers", label: "Career", dim: true },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`${
                  l.dim ? "text-white/80" : "text-white"
                } hover:text-[#C1D06D] transition-colors py-2 font-medium`}
                onClick={() => setIsMenuOpen(false)}
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Frosted glass dropdown panel (desktop only). No cross button. */}
      {active && (
        <div
          className="hidden lg:block absolute left-1/2 top-full -translate-x-1/2 pt-2 animate-in fade-in slide-in-from-top-2 duration-200"
          onMouseEnter={cancelClose}
        >
          <div className="rounded-[20px] border border-white/30 bg-white/60 backdrop-blur-xl shadow-xl p-5">
            <div className="grid grid-cols-2 gap-3">
              {active.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeNow}
                  className="group flex w-[292px] h-[52px] items-center justify-between rounded-lg px-3 font-outfit font-medium text-[18px] leading-[150%] tracking-normal text-[#1f2a24] transition-colors duration-300 hover:text-[#2E7D32]"
                >
                  <span className="relative py-1">
                    {link.label}
                    {/* underline that grows left → right */}
                    <span className="absolute left-0 -bottom-0.5 h-px w-full origin-left scale-x-0 bg-[#2E7D32] transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  </span>
                  <ChevronRight className="w-5 h-5 shrink-0 transition-all duration-300 ease-out group-hover:translate-x-1.5 group-hover:text-[#2E7D32]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
