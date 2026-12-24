import Image from "next/image";
import Link from "next/link";

// Round badge logo (transparent corners, dark inside), so it needs no background box.
// size: sm (mobile menu) | md (navbar, CTA) | lg (footer)
const sizes = { sm: "h-14 w-14", md: "h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem] lg:h-20 lg:w-20", lg: "h-28 w-28 sm:h-32 sm:w-32" };
const fallbackLogo = { src: "/images/logo-v5.webp", alt: "Samraj AC Service" };

export default function Logo({ size = "md", className = "", logo }) {
  const img = logo?.src ? logo : fallbackLogo;
  return (
    <Link href="/" aria-label="Samraj AC Service home" className={`flex shrink-0 items-center ${className}`}>
      <span className={`relative block ${sizes[size]}`}>
        <Image src={img.src} alt={img.alt || fallbackLogo.alt} fill sizes="144px" loading="eager" className="object-contain" />
      </span>
    </Link>
  );
}
