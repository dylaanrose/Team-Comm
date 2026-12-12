import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "bleu" | "line" | "dark";
const cls = (v: Variant, small?: boolean, extra = "") =>
  `btn ${v === "line" ? "btn-line" : v === "dark" ? "btn-dark" : ""} ${small ? "btn-sm" : ""} ${extra}`;

const Arrow = () => (
  <svg className="arrow" aria-hidden="true" width="22" height="14" viewBox="0 0 22 14">
    <path d="M0 7h19M13 1l7 6-7 6" fill="none" stroke="currentColor" strokeWidth="2.2" />
  </svg>
);

type Props = { children: ReactNode; variant?: Variant; small?: boolean; arrow?: boolean };

export function SkewLink({ children, variant = "bleu", small, arrow, className, href, ...rest }: Props & ComponentProps<"a"> & { href: string }) {
  const inner = <>{children}{arrow && <Arrow />}</>;
  const c = cls(variant, small, className);
  // Les ancres restent de vrais <a> : Lenis les fait défiler, la navigation au clavier est native.
  return href.startsWith("#") ? <a href={href} className={c} {...rest}>{inner}</a> : <Link href={href} className={c}>{inner}</Link>;
}

export function SkewButton({ children, variant = "bleu", small, arrow, className, ...rest }: Props & ComponentProps<"button">) {
  return <button className={cls(variant, small, className)} {...rest}>{children}{arrow && <Arrow />}</button>;
}
