"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { anchor } from "./Header";

export function Footer() {
  const path = usePathname();
  const a = "py-3 underline decoration-line underline-offset-4 transition-colors hover:decoration-bleu";
  return (
    <footer className="border-t border-line px-(--page) py-9">
      <div className="wrap flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Image src="/brand/logo-carre.jpg" alt="Logo La Team Comm" width={64} height={64} className="rounded-lg" />
          <div><div className="d text-[26px] leading-none!">La Team Comm</div><div className="mt-1 text-sm text-muted">L’agence créative au service du sport</div></div>
        </div>
        <div className="flex flex-wrap gap-x-7 gap-y-1 text-[15px]">
          <Link href="/" className={a}>Accueil</Link><Link href="/communication" className={a}>Communication</Link><Link href="/site-web" className={a}>Site web</Link><Link href="/rejoindre" className={a}>Rejoindre la team</Link><a href={anchor(path, "#contact")} className={a}>Contact</a>
          <span className="py-3 text-muted">[Mentions légales]</span>
        </div>
        <div className="text-sm text-muted">© 2026 La Team Comm</div>
      </div>
    </footer>
  );
}
