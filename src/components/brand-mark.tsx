import Image from "next/image";
import Link from "next/link";

type BrandMarkProps = {
  href?: string;
  compact?: boolean;
};

export function BrandMark({ href = "/", compact = false }: BrandMarkProps) {
  const content = (
    <span className={`brand-mark${compact ? " brand-mark-compact" : ""}`}>
      <Image
        className="brand-logo"
        src="/nekara-logo.png"
        alt="Nekara"
        width={2912}
        height={1632}
        priority
      />
    </span>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}
