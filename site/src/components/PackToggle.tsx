"use client";
import { useState } from "react";
import { kitClub, packsCommunication } from "@/content/site";
import { CheckList, PackGrid } from "./PackGrid";
import { PickLink } from "./PackContext";
import { RollingNumber } from "./RollingNumber";
import { Segmented } from "./Segmented";

const modes = [["team", "La Team Comm publie"], ["auto", "Votre club publie"]] as const;

export function PackToggle() {
  const [mode, setMode] = useState<"team" | "auto">("team");
  return (
    <>
      <div className="mt-8 flex justify-center"><Segmented label="Qui publie" options={modes} value={mode} onChange={setMode} /></div>
      {mode === "team" ? (
        <PackGrid engagement packs={packsCommunication} note={"Une équipe suivie, quatre semaines de compétition par mois. Équipe supplémentaire dès 90 € par mois."} />
      ) : (
        <div className="pop mt-10 flex flex-wrap gap-x-14 gap-y-8 border-t border-b border-t-blanc border-b-line py-9">
          <div className="flex-[1_1_280px]">
            <div className="e text-bleu!">Pack autonomie</div>
            <h3 className="d mt-2.5 text-[56px]">Kit Club</h3>
            <div className="d mt-4 text-[112px]"><RollingNumber value={kitClub.price} onView /></div>
            <div className="text-[15px] text-muted">{kitClub.unit}</div>
            <div className="mt-7"><PickLink pack="Kit Club">Choisir le Kit Club</PickLink></div>
          </div>
          <div className="flex-[2_1_min(340px,100%)]">
            <p className="mb-4 text-muted">{kitClub.text}</p>
            <CheckList items={kitClub.items} />
          </div>
        </div>
      )}
      <p className="mt-4 text-center text-[15px]"><a href="#sur-mesure" className="underline decoration-line underline-offset-4 hover:decoration-bleu">Aucun pack ne vous correspond&nbsp;? Créez le vôtre</a></p>
    </>
  );
}
