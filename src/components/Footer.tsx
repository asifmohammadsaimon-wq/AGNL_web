import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import AgrigateLogo from "@/assets/agrigate.svg";
import { BackToTopButton } from "./BackToTop";

const navLinks = [
  { href: "/sustainability", label: "Sustainability" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blogs" },
  { href: "/branch", label: "Branch" }, // update to your real route
  { href: "/careers", label: "Career" },
  { href: "/team", label: "Teams" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/agrigate.asia/",
    icon: (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/agrigate-asia/",
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@agrigatenetworklimited3659",
    icon: (
      <>
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </>
    ),
  },
  {
    label: "Instagram",
    href: "#", // add your Instagram URL
    icon: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </>
    ),
  },
];

const linkClass =
  "text-[16px] leading-[1.5] text-white transition-colors hover:text-[#C1D06D]";

function SocialPill({ appMobile = false }: { appMobile?: boolean } = {}) {
  return (
    <div className={"group/pill relative h-10 rounded-full" + (appMobile ? " flow-root" : "")}>
      {/* Border ring (1px visible). Two diagonal gradients that swap on hover. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
      >
        {/* Default: faded at top-right + bottom-left, bright at top-left + bottom-right */}
        <span
          className="absolute inset-0 opacity-100 transition-opacity duration-700 ease-in-out group-hover/pill:opacity-0"
          style={{
            background:
              "linear-gradient(to bottom right, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.85) 100%)",
          }}
        />
        {/* Hover: faded at top-left + bottom-right, bright at top-right + bottom-left */}
        <span
          className="absolute inset-0 opacity-0 transition-opacity duration-700 ease-in-out group-hover/pill:opacity-100"
          style={{
            background:
              "linear-gradient(to bottom left, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.85) 100%)",
          }}
        />
      </span>

      {/* Pill body, 1px inside the ring */}
      <div className={"relative m-px flex h-[38px] items-center rounded-full bg-[#1d4230] bg-gradient-to-b from-white/[0.10] to-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] " + (appMobile ? "w-[193px] justify-between px-3" : "gap-1.5 px-3")}>
        {socialLinks.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            aria-label={s.label}
            className="group relative flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-colors duration-300 hover:text-[#B7D43B] focus-visible:text-[#B7D43B] focus-visible:outline-none"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 scale-50 rounded-full bg-[radial-gradient(circle,rgba(205,235,110,0.55)_0%,rgba(255,255,255,0.22)_45%,rgba(255,255,255,0)_70%)] opacity-0 blur-[6px] transition-[opacity,transform] duration-300 ease-out group-hover:scale-125 group-hover:opacity-100 group-focus-visible:scale-125 group-focus-visible:opacity-100"
            />
            <svg
              viewBox="0 0 24 24"
              className="relative h-5 w-5 transition-[filter] duration-300 group-hover:drop-shadow-[0_0_4px_rgba(183,212,59,0.7)] group-focus-visible:drop-shadow-[0_0_4px_rgba(183,212,59,0.7)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {s.icon}
            </svg>
          </a>
        ))}
      </div>
    </div>
  );
}

const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

const copyright = "Copyright © 2021-2026 Agrigate Network Limited. All Rights Reserved.";
const officeAddress = "House 09, Road 14, Block K, Baridhara Diplomatic Zone, Dhaka-1212";

export function Footer({ appMobile = false, instantBackToTop = false }: { appMobile?: boolean; instantBackToTop?: boolean } = {}) {
  return (
    <footer id="footer" className="bg-[#1A3E29] font-outfit text-white">
      {appMobile && (
        <div className="mx-auto flex w-[min(331px,100%_-_32px)] flex-col gap-10 py-[17.5px] font-normal md:hidden">
          <Link href="/" aria-label="Agrigate home" className="relative mx-auto block h-[53px] w-[211.488px]">
            <Image src={AgrigateLogo} alt="Agrigate" fill sizes="212px" className="object-contain" />
          </Link>

          <div className="flex flex-col gap-5">
            <nav aria-label="Footer" className="flex justify-between gap-2">
              {[navLinks.slice(0, 3), navLinks.slice(3), legalLinks].map((column, index) => (
                <div key={column[0].href} className={"flex flex-col gap-5 " + (index === 1 ? "items-center" : "items-start")}>
                  {column.map((link) => (
                    <Link key={link.href} href={link.href} className="whitespace-nowrap text-[clamp(15px,4.8vw,18px)] leading-[23px] font-normal text-white transition-colors hover:text-[#C1D06D]">{link.label}</Link>
                  ))}
                </div>
              ))}
            </nav>

            <div className="mx-auto py-4"><SocialPill appMobile /></div>

            <div className="grid grid-cols-[minmax(0,157fr)_minmax(0,158fr)] items-start gap-x-2.5 gap-y-5 pr-1.5 text-center text-[16px] leading-5 font-normal tracking-[-0.02em] text-white/[.77]">
              <a href="tel:+8801324741620" className="flex min-h-[53px] flex-col items-center gap-2.5 font-normal hover:text-white">
                <Phone size={20} strokeWidth={1.75} className="text-[#C1D06D]" aria-hidden="true" />
                <span>+880 1324741620</span>
              </a>
              <a href="mailto:info@agrigate.asia" className="flex min-h-[53px] min-w-0 flex-col items-center gap-2.5 font-normal hover:text-white">
                <Mail size={23} strokeWidth={1.75} className="text-[#C1D06D]" aria-hidden="true" />
                <span className="break-all">info@agrigate.asia</span>
              </a>
              <div className="col-span-full -mr-1.5 flex flex-col items-center gap-2.5">
                <MapPin size={20} strokeWidth={1.75} className="text-[#C1D06D]" aria-hidden="true" />
                <address className="not-italic">{officeAddress}</address>
              </div>
            </div>
          </div>

          <div className="relative flex flex-col items-end gap-2.5 pt-2.5">
            <div className="absolute inset-x-0 top-0 h-px bg-white/40" />
            <p className="w-full text-[12px] leading-[1.5] font-light text-white/60">{copyright}</p>
            <div id="agrigate-app-mobile-back-to-top" className="[&>button]:size-[50px] [&>button]:border-white/25 [&>button]:from-[#BDDA74]/5 [&>button]:to-[#BDDA74]/15 [&>button]:shadow-[12px_12px_24px_#0000000f] [&_svg]:size-6 [&_svg]:stroke-[3]">
              <BackToTopButton instant={instantBackToTop} />
            </div>
          </div>
        </div>
      )}
      <div className={"page-shell py-10 lg:py-12 in-[.broiler-page]:xl:px-16" + (appMobile ? " max-md:hidden" : "")}>
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-16 in-[.broiler-page]:xl:gap-20">
          {/* Logo */}
          <Link
            href="/"
            className="relative h-[40px] w-[160px] shrink-0 in-[.broiler-page]:xl:h-[52px] in-[.broiler-page]:xl:w-[212px]"
            aria-label="Agrigate home"
          >
            <Image
              src={AgrigateLogo}
              alt="Agrigate"
              fill
              className="object-contain"
            />
          </Link>

          <div className="flex w-full min-w-0 flex-1 flex-col gap-6">
            {/* Row 1: nav links + social pill */}
            <div className="flex flex-col items-center gap-5 lg:flex-row lg:items-center lg:justify-between">
              <nav
                aria-label="Footer"
                className="flex flex-wrap justify-center gap-x-8 gap-y-2 lg:justify-start lg:gap-x-9"
              >
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                ))}
              </nav>

              <SocialPill />
            </div>

            {/* Divider */}
            <div className="h-px w-full bg-white/50" />

            {/* Row 2: contact info */}
            <div className="flex flex-col items-center gap-4 text-center lg:flex-row lg:items-start lg:gap-8 lg:text-left">
              <a
                href="tel:+8801324741620"
                className="flex items-center gap-2 text-[16px] leading-[1.5] text-white/90 hover:text-white"
              >
                <Phone
                  className="h-5 w-5 shrink-0 text-[#C1D06D]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>+880 1324741620</span>
              </a>

              <a
                href="mailto:info@agrigate.asia"
                className="flex items-center gap-2 text-[16px] leading-[1.5] text-white/90 hover:text-white"
              >
                <Mail
                  className="h-5 w-5 shrink-0 text-[#C1D06D]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>info@agrigate.asia</span>
              </a>

              <div className="flex items-start gap-2 text-[16px] leading-[1.5] text-white/90">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#C1D06D]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <address className="max-w-[320px] not-italic">
                  {officeAddress}
                </address>
              </div>
            </div>

            {/* Row 3: legal links, copyright, back to top */}
            <div className="flex flex-col items-center gap-5 lg:flex-row lg:justify-between">
              <div className="flex items-center gap-8">
                <Link href="/privacy-policy" className={linkClass}>
                  Privacy Policy
                </Link>
                <Link href="/terms" className={linkClass}>
                  Terms of Use
                </Link>
              </div>

              <p className="text-center text-[13px] leading-[1.5] text-white/80">
                {copyright}
              </p>

              <BackToTopButton instant={instantBackToTop} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
