import Image from "next/image";

interface Props {
  href?: string;
  name: string;
  compact?: boolean;
}

// Recolor the existing 32px brand asset from its dark glyph to the Team palette.
const brandFilter = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg"><filter id="team" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 -.528 0 0 1.172 0 -.296 0 0 1.096 0 -1.112 0 0 1.362 0 0 0 1 0"/></filter></svg>',
)}#team")`;

export default function TeamLinkedInButton({ href, name, compact = false }: Props) {
  const size = compact ? "size-4 lg:size-8" : "size-8";
  const badge = `relative inline-flex shrink-0 rounded-full ${size}`;
  const icon = <Image src="/linkedin.svg" alt="" width={32} height={32} unoptimized className="size-full" style={{ filter: brandFilter }} />;
  if (!href) return <span aria-hidden="true" className={badge}>{icon}</span>;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} on LinkedIn`} className={`${badge} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a3e29]`}>
      {icon}
    </a>
  );
}
