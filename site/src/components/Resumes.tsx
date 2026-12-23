import { resumes } from "@/content/site";

/** Les vidéos complètes, avec le son, en fin de section Réalisations : rien ne se charge avant le clic sur lecture. */
export function Resumes() {
  return (
    <div id="videos" className="mt-24 border-t border-line pt-20 text-center">
      <h3 className="d text-[clamp(36px,4.4vw,60px)]">Nos résumés de match</h3>
      <p className="mx-auto mt-5 max-w-[60ch] text-center text-muted">Avant-match, temps forts, réactions au micro : deux résumés réalisés pour l’AS Bischoffsheim. Montez le son.</p>
      <div className="mx-auto mt-12 grid max-w-[760px] gap-x-8 gap-y-12 sm:grid-cols-2">
        {resumes.map((v) => (
          <figure key={v.src} className="text-center">
            <video src={v.src} poster={v.poster} controls playsInline preload="none" className="aspect-9/16 w-full rounded-md bg-noir object-cover"
              aria-label={`${v.titre}, ${v.contexte}`} />
            <figcaption className="mt-4"><span className="d text-[30px]">{v.titre}</span><span className="block text-sm text-muted">{v.contexte} · {v.duree}</span></figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
