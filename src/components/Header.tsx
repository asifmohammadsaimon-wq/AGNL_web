"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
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
    href: "/solutions/smart-farming/poultry-farming",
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

const appMobileRow =
  "flex min-h-[52px] w-full items-center justify-between gap-2 rounded-[10px] bg-white/25 px-[11px] text-left text-[18px] leading-[1.5] text-[#201D1D] backdrop-blur-[10.2px] focus-visible:outline-2 focus-visible:outline-[#1A3E29]";

const mobileSecondaryLinks = [
  { href: "/about", label: "About" },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/team", label: "Teams" },
  { href: "/blog", label: "Blogs" },
  { href: "/careers", label: "Career" },
];

const appMobileGroups: Array<(typeof dropdowns)[number] | { key: string; label: string; href: string }> = [
  ...dropdowns.slice(0, 2),
  { key: "impact", label: "Impact", href: "/impact" },
  { key: "apps", label: "Apps", href: "/app" },
  { key: "contact", label: "Contact us", href: "/contact" },
];

export default function Header({ appMobile = false }: { appMobile?: boolean } = {}) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [panel, setPanel] = useState<"navigation" | "language" | null>(null);
  const [section, setSection] = useState<MenuKey | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const languageButton = useRef<HTMLButtonElement>(null);

  // Keep both fixed WhatsApp and the in-footer back-to-top reachable on this mobile route.
  useEffect(() => {
    if (!appMobile) return;

    const footerButton = document.getElementById("agrigate-app-mobile-back-to-top");
    const chat = document.querySelector('a[aria-label="Chat on WhatsApp"]');
    if (!footerButton || !chat) return;

    const offset = "max-md:bottom-[96px]!";
    const observer = new IntersectionObserver(([entry]) => {
      chat.classList.toggle(offset, entry.isIntersecting);
    });
    observer.observe(footerButton);

    return () => {
      observer.disconnect();
      chat.classList.remove(offset);
    };
  }, [appMobile]);

  const close = () => {
    setPanel(null);
    setSection(null);
  };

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

      {appMobile && (
        <div
          className="relative bg-[#1A3E29] md:hidden"
          onKeyDown={(event) => {
            if (event.key !== "Escape" || !panel) return;
            (panel === "navigation" ? menuButton : languageButton).current?.focus();
            close();
          }}
        >
          <div className="grid h-[66.438px] grid-cols-[30px_1fr_30px] items-center px-4">
            <button
              type="button"
              ref={menuButton}
              aria-label={panel === "navigation" ? "Close menu" : "Open menu"}
              aria-expanded={panel === "navigation"}
              aria-controls="agrigate-app-mobile-nav"
              onClick={() => {
                setPanel(panel === "navigation" ? null : "navigation");
                setSection(null);
              }}
              className="grid size-[30px] place-items-center rounded text-white/65 focus-visible:outline-2 focus-visible:outline-white"
            >
              {panel === "navigation" ? <X size={26} aria-hidden="true" /> : (
                <span className="grid w-[22.5px] gap-[4px]" aria-hidden="true">
                  <span className="h-[2.5px] rounded-full bg-current" />
                  <span className="h-[2.5px] rounded-full bg-current" />
                  <span className="h-[2.5px] rounded-full bg-current" />
                </span>
              )}
            </button>
            <Link href="/" className="relative mx-auto h-[33.283px] w-[147px]" onClick={close}>
              <Image src={AgrigateLogo} alt="Agrigate Logo" fill sizes="147px" className="object-fill scale-x-[1.1042]" />
            </Link>
            <button
              type="button"
              ref={languageButton}
              aria-label="Language options"
              aria-expanded={panel === "language"}
              aria-controls="agrigate-app-mobile-languages"
              onClick={() => {
                setPanel(panel === "language" ? null : "language");
                setSection(null);
              }}
              className="grid size-[30px] place-items-center rounded text-white/65 focus-visible:outline-2 focus-visible:outline-white"
            >
              {panel === "language" ? <X size={26} aria-hidden="true" /> : (
                <Image src="/projects/ashar-alo/fish/language.svg" alt="" width={30} height={30} unoptimized />
              )}
            </button>
          </div>

          {panel && (
            <div className="absolute inset-x-0 top-full h-[calc(100dvh-66.438px)] overflow-y-auto overscroll-contain bg-[#E5E4E4]/70 shadow-[0_0_7px_#0000000f] backdrop-blur-[25px]">
              {panel === "navigation" ? (
                <div id="agrigate-app-mobile-nav" className="flex w-full flex-col gap-[30px] px-5 pt-10 pb-10 [&>*]:w-[min(242px,100%)]">
                  {appMobileGroups.map((item) => {
                    if ("href" in item) return <Link key={item.key} href={item.href} onClick={close} className={appMobileRow}>{item.label}</Link>;
                    const expanded = section === item.key;
                    const id = "agrigate-app-mobile-" + item.key;
                    return (
                      <div key={item.key} className="overflow-hidden rounded-[10px] bg-white/25">
                        <button
                          type="button"
                          aria-expanded={expanded}
                          aria-controls={id}
                          onClick={() => setSection(expanded ? null : item.key)}
                          className={appMobileRow.replace("bg-white/25 ", "")}
                        >
                          {item.label}
                          <ChevronDown size={24} aria-hidden="true" className={expanded ? "rotate-180" : undefined} />
                        </button>
                        {expanded && (
                          <ul id={id} className="px-[11px] pb-2">
                            {item.links.map((link) => (
                              <li key={link.href}><Link href={link.href} onClick={close} className="flex min-h-11 items-center text-[18px] leading-[1.5] text-[#201D1D] hover:underline">{link.label}</Link></li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                  {mobileSecondaryLinks.map((link) => <Link key={link.href} href={link.href} onClick={close} className={appMobileRow}>{link.label}</Link>)}
                </div>
              ) : (
                <ul id="agrigate-app-mobile-languages" aria-label="Language availability" className="ml-auto mr-[21px] mt-5 w-[164px] overflow-hidden rounded-lg text-[14px] leading-[1.5] text-[#201D1D] [&>li]:grid [&>li]:h-10 [&>li]:place-items-center">
                  <li className="bg-white" aria-current="true">English</li>
                  <li className="bg-white/65"><span lang="bn">বাংলা</span><span className="sr-only">Translation is not available</span></li>
                </ul>
              )}
            </div>
          )}
        </div>
      )}
      <div className={appMobile ? "page-shell max-md:hidden" : "page-shell"}>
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
