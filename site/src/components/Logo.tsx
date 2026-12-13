import Image from "next/image";

/** Logo détouré : écriture blanche sur fond sombre, écriture noire dans une section claire (`.light`). */
export function Logo({ height, alt = "", className = "" }: { height: number; alt?: string; className?: string }) {
  const width = Math.round((height * 640) / 514);
  return (
    <>
      <Image src="/brand/logo-blanc.webp" alt={alt} width={width} height={height} className={`logo-sombre ${className}`} />
      <Image src="/brand/logo-noir.webp" alt={alt} width={width} height={height} className={`logo-clair ${className}`} />
    </>
  );
}
