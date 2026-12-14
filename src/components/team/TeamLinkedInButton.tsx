import { Linkedin } from "lucide-react";

interface Props {
  href?: string;
  large?: boolean;
}

export default function TeamLinkedInButton({ href, large = false }: Props) {
  const badge = `inline-flex items-center justify-center rounded-full bg-[#BDDA74] ${large ? "h-8 w-8" : "h-5 w-5"}`;
  const icon = <Linkedin aria-hidden="true" className={large ? "h-4 w-4 fill-white text-white" : "h-3 w-3 text-white"} />;
  if (!href) return <span aria-hidden="true" className={badge}>{icon}</span>;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${badge} transition-colors hover:bg-[#A8C45F]`}
      aria-label="LinkedIn profile"
    >
      {icon}
    </a>
  );
}
