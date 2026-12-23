import Image from "next/image";
import { equipe } from "@/content/site";

export function Equipe() {
  return (
    <ul className="mx-auto mt-12 grid max-w-[1080px] gap-x-8 gap-y-12 sm:grid-cols-3">
      {equipe.map((m) => (
        <li key={m.nom} className="group text-center">
          <div className="relative aspect-4/5 overflow-hidden rounded-md bg-surface">
            <Image src={m.photo.src} alt={m.photo.alt} fill sizes="(min-width: 640px) 340px, 90vw"
              className="object-cover transition-[filter] duration-700 sm:grayscale sm:group-hover:grayscale-0" />
          </div>
          <div className="e mt-5 text-bleu!">{m.role}</div>
          <h3 className="d mt-2 text-[40px] leading-none!">{m.nom}</h3>
          <p className="mt-3 text-muted">{m.taches.join(" · ")}</p>
        </li>
      ))}
    </ul>
  );
}
