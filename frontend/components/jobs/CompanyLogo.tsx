import Image from "next/image";
import { cn } from "@/lib/utils";
import { initials } from "@/lib/format";

/** Logos we ship in /public. Any other company gets its initials. */
const knownLogos: Record<string, string> = {
  revolut: "/images/company-logos/Revolut.svg",
  dropbox: "/images/company-logos/Dropbox.svg",
  pitch: "/images/company-logos/Pitch.svg",
  blinklist: "/images/company-logos/Blinklist.svg",
  classpass: "/images/company-logos/ClassPass.svg",
  canva: "/images/company-logos/Canva.svg",
  godaddy: "/images/company-logos/GoDaddy.svg",
  twitter: "/images/company-logos/Twitter.svg",
};

const sizes = {
  sm: "size-10 rounded-lg text-sm",
  md: "size-12 rounded-xl text-base",
  lg: "size-16 rounded-2xl text-xl",
};

const imageSizes = { sm: 22, md: 26, lg: 36 };

type CompanyLogoProps = {
  company: string;
  size?: keyof typeof sizes;
  className?: string;
};

export function CompanyLogo({ company, size = "md", className }: CompanyLogoProps) {
  const logo = knownLogos[company.trim().toLowerCase()];

  if (logo) {
    return (
      <span className={cn("flex shrink-0 items-center justify-center bg-foreground", sizes[size], className)}>
        <Image src={logo} alt="" width={imageSizes[size]} height={imageSizes[size]} className="object-contain" />
      </span>
    );
  }

  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center bg-forest-700 font-heading font-bold text-primary",
        sizes[size],
        className,
      )}
      aria-hidden
    >
      {initials(company)}
    </span>
  );
}
