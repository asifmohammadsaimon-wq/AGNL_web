import { Linkedin } from "lucide-react";

interface Props {
  href: string;
}

export default function TeamLinkedInButton({ href }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#BDDA74] transition-colors hover:bg-[#A8C45F]"
      aria-label="LinkedIn profile"
    >
      <Linkedin className="h-4 w-4 text-white" />
    </a>
  );
}
