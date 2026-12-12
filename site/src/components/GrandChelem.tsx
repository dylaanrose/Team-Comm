"use client";
import { useState } from "react";
import { grandChelem } from "@/content/site";
import { discounted, engagements, euro, offOf } from "@/lib/price";
import { LazyVideo } from "./LazyVideo";
import { usePack } from "./PackContext";
import { engagementOptions } from "./PackGrid";
import { RollingNumber } from "./RollingNumber";
import { Segmented } from "./Segmented";
import { SkewLink } from "./SkewButton";

const short = (name: string) => name.replace(/^(Pack|Site) /, "");
const commOptions = grandChelem.comm.map((p) => [p.name, short(p.name)] as const);
const siteOptions = grandChelem.sites.map((p) => [p.name, short(p.name)] as const);

export function GrandChelem() {
  const { engagement, setEngagement, setPack, setMessage } = usePack();
  const [commName, setComm] = useState("Pack Terrain");
  const [siteName, setSite] = useState("Site Club");
  const comm = grandChelem.comm.find((p) => p.name === commName)!;
  const site = grandChelem.sites.find((p) => p.name === siteName)!;
  const monthly = discounted(comm.price, offOf(engagement));
  const once = discounted(site.price, grandChelem.siteOff);
  const pick = () => {
    setPack("Pack Grand Chelem");
    const dur = engagements.find((e) => e.id === engagement)!.label.toLowerCase();
    setMessage(`Bonjour, le Pack Grand Chelem nous intéresse : ${comm.name} (engagement ${dur}, ${euro(monthly)} par mois) et ${site.name} (${euro(once)} une fois).`);
  };
  return (
    <section id="grand-chelem" className="on-violet pad relative isolate overflow-clip bg-violet">
      <div className="absolute inset-0 -z-10 mix-blend-multiply">
        <LazyVideo src="/media/mediaday.mp4" poster="/media/mediaday-poster.jpg" className="size-full object-cover opacity-85 contrast-115 grayscale" />
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-l from-[#1c0a45]/90 via-[#1c0a45]/60 via-50% to-transparent to-75% max-md:bg-[#1c0a45]/60 max-md:bg-none" />
      <div className="wrap flex flex-wrap items-end gap-x-16 gap-y-8">
        <div className="min-w-0 flex-[1_1_min(380px,100%)]">
          <div className="e mb-4 text-blanc!">Communication + site web</div>
          <h2 className="d slide-x text-[clamp(64px,10vw,156px)] leading-[.84]!">Pack Grand Chelem</h2>
        </div>
        <div className="min-w-0 flex-[1_1_min(380px,100%)]">
          <p className="mb-6 text-[19px]">Le pack communication et le site du club, confiés à une seule équipe. La communication reste au tarif du pack, le site est remisé de {grandChelem.siteOff}&nbsp;%.</p>
          <div className="flex flex-col gap-5">
            {([
              ["Pack communication", commOptions, commName, setComm],
              ["Site", siteOptions, siteName, setSite],
            ] as const).map(([label, options, value, onChange]) => (
              <div key={label}>
                <div className="e mb-2.5 text-blanc!">{label}</div>
                <Segmented label={label} options={options} value={value} onChange={onChange} />
              </div>
            ))}
            <div>
              <div className="e mb-2.5 text-blanc!">Durée d’engagement</div>
              <Segmented label="Durée d’engagement du pack communication" options={engagementOptions} value={engagement} onChange={setEngagement} />
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-5 border-t border-blanc/50 pt-6">
            <div>
              <div className="d text-[76px] leading-none!"><RollingNumber value={monthly} /></div>
              <div className="text-[15px]">par mois pour la communication</div>
            </div>
            <div>
              <div className="d text-[44px] leading-none!">+ <RollingNumber value={once} /></div>
              <div className="text-[15px]">une fois pour le site, au lieu de <s>{euro(site.price)}</s></div>
            </div>
          </div>
          <div className="mt-7"><SkewLink href="#contact" variant="dark" arrow onClick={pick}>Choisir cette formule</SkewLink></div>
        </div>
      </div>
    </section>
  );
}
