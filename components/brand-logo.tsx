import Image from "next/image";

type BrandLogoProps = {
  /** Tailwind height class; width follows the logo's aspect ratio. */
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ className = "h-10", priority = false }: BrandLogoProps) {
  return (
    <Image
      src="/betasoft-logo.png"
      alt="Betasoft"
      width={1006}
      height={280}
      priority={priority}
      className={`w-auto object-contain ${className}`}
    />
  );
}
