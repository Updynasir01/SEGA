import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type SEGALogoProps = {
  href?: string;
  variant?: "light" | "dark";
  className?: string;
  markOnly?: boolean;
};

const assets = {
  light: {
    logo: "/brand/sega-logo-on-light.png",
    mark: "/brand/sega-mark-on-light.png",
    logoWidth: 368,
    logoHeight: 109,
    markWidth: 113,
    markHeight: 109,
  },
  dark: {
    logo: "/brand/sega-logo-on-dark.png",
    mark: "/brand/sega-mark-on-dark.png",
    logoWidth: 372,
    logoHeight: 107,
    markWidth: 112,
    markHeight: 107,
  },
} as const;

export function SEGAMark({
  className,
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  const asset = assets[variant];

  return (
    <Image
      src={asset.mark}
      alt=""
      width={asset.markWidth}
      height={asset.markHeight}
      className={cn("h-11 w-auto", className)}
    />
  );
}

export function SEGALogo({
  href = "/",
  variant = "light",
  className,
  markOnly = false,
}: SEGALogoProps) {
  const asset = assets[variant];
  const content = markOnly ? (
    <SEGAMark variant={variant} className={className} />
  ) : (
    <Image
      src={asset.logo}
      alt="SEGA"
      width={asset.logoWidth}
      height={asset.logoHeight}
      priority
      className={cn("h-10 w-auto sm:h-11", className)}
    />
  );

  if (!href) {
    return content;
  }

  return (
    <Link href={href} className="inline-flex items-center" aria-label="SEGA home">
      {content}
    </Link>
  );
}
