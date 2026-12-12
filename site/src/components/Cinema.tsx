"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useReduced } from "@/lib/useReduced";
import { Corners } from "./Viewfinder";
import { LazyVideo } from "./LazyVideo";

/** Le viseur s'ouvre au scroll jusqu'au plein écran. */
export function Cinema() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end end"] });
  const p = useTransform(scrollYProgress, [0.05, 0.75], [1, 0], { clamp: true });
  const y = useTransform(p, (v) => v * 17);
  const x = useTransform(p, (v) => v * 23);
  const clipPath = useTransform(() => `inset(${y.get()}% ${x.get()}% round ${p.get() * 6}px)`);
  const frame = useTransform(() => `calc(${y.get()}% - ${p.get() * 48 - 24}px) calc(${x.get()}% - ${p.get() * 48 - 24}px)`);
  const scale = useTransform(p, [0, 1], [1, 1.18]);
  const textX = useTransform(scrollYProgress, [0.45, 0.9], ["8%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0.5, 0.75], [0, 1]);

  return (
    <section ref={ref} aria-label="L’agence créative au service du sport" className={reduced ? "" : "h-[220vh]"}>
      <div key={String(reduced)} className="sticky top-0 h-svh overflow-hidden">
        <motion.div className="absolute inset-0" style={reduced ? undefined : { clipPath }}>
          <motion.div className="absolute inset-0" style={reduced ? undefined : { scale }}>
            <LazyVideo src="/media/film.mp4" poster="/media/film-poster.jpg" className="size-full object-cover object-[62%_50%] portrait:object-[70%_50%]" />
          </motion.div>
          <div className="absolute inset-0 bg-linear-to-t from-noir/90 via-transparent to-noir/30" />
          <motion.p className="d absolute inset-x-(--page) bottom-[clamp(88px,11vh,110px)] text-[clamp(44px,8vw,128px)] max-sm:text-[11.4vw] leading-[.88]!" style={reduced ? undefined : { x: textX, opacity }}>
            L’agence créative<br />au service du sport
          </motion.p>
        </motion.div>
        <motion.div aria-hidden="true" className="pointer-events-none absolute" style={{ inset: reduced ? 24 : frame }}>
          <Corners />
          <span className="rec absolute top-6 right-7">REC</span>
        </motion.div>
      </div>
    </section>
  );
}
