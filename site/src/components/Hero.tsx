import Image from "next/image";
import type { ReactNode } from "react";
import { SkewLink } from "./SkewButton";

export const Slashes = () => <span aria-hidden="true" className="flex gap-2.5"><i className="slash" /><i className="slash" /></span>;

type Props = {
  eyebrow: string;
  lines: [string, string, string];
  lead: string;
  cta: { label: string; href: string };
  /** Second bouton, « Réserver 20 minutes » par défaut. */
  alt?: { label: string; href: string };
  aside: ReactNode;
  photo: string;
  big?: boolean;
  wideAside?: boolean;
  children?: ReactNode;
};

export function Hero({ eyebrow, lines, lead, cta, alt = { label: "Réserver 20 minutes", href: "#contact" }, aside, photo, big, wideAside, children }: Props) {
  return (
    <section id="top" className="relative isolate overflow-clip px-(--page) pt-[clamp(40px,5vw,72px)] pb-[clamp(40px,5vw,72px)]">
      <div className="absolute inset-0 -z-10">
        <Image src={photo} alt="" fill sizes="100vw" preload fetchPriority="high" className="hero-photo object-cover object-[72%_50%]" />
        <div className="absolute inset-0 bg-linear-to-r from-noir via-noir/80 via-45% to-noir/35 max-md:via-noir/70 max-md:to-noir/60" />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-noir to-transparent" />
      </div>
      <div className="wrap flex min-h-[min(680px,78svh)] flex-wrap items-center gap-[clamp(36px,5vw,72px)]">
        <div className="min-w-0 flex-[999_1_min(620px,100%)]">
          <div className="in mb-7 flex items-center gap-3.5"><Slashes /><span className="e text-bleu!">{eyebrow}</span></div>
          <h1 className={`d leading-[.86]! ${big ? "text-[clamp(52px,8.4vw,132px)]" : "text-[clamp(46px,7.4vw,116px)]"}`}>
            {lines.map((l, i) => (
              <span className="ln" key={l}><span className={i === 2 ? "text-bleu" : ""} style={{ "--i": i } as React.CSSProperties}>{l}</span>{" "}</span>
            ))}
          </h1>
          <p className="in mt-7 max-w-[540px] text-[clamp(17px,1.5vw,20px)] text-[#c9c9d4]" style={{ "--i": 4 } as React.CSSProperties}>{lead}</p>
          <div className="in mt-9 flex flex-wrap gap-x-5 gap-y-4" style={{ "--i": 5 } as React.CSSProperties}>
            <SkewLink href={cta.href} arrow>{cta.label}</SkewLink>
            <SkewLink href={alt.href} variant="line">{alt.label}</SkewLink>
          </div>
        </div>
        <div className={`in mx-auto w-full min-w-0 flex-[1_1_400px] ${wideAside ? "max-w-[560px]" : "max-w-[440px]"}`} style={{ "--i": 3 } as React.CSSProperties}>{aside}</div>
      </div>
      {children}
    </section>
  );
}
