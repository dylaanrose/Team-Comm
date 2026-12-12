"use client";
import { createContext, use, useMemo, useState, type ComponentProps, type ReactNode } from "react";
import type { PackName } from "@/content/site";
import type { Engagement } from "@/lib/price";
import { SkewLink } from "./SkewButton";

type Value = {
  pack: PackName | "";
  message: string;
  engagement: Engagement;
  setPack: (p: PackName | "") => void;
  setMessage: (m: string) => void;
  setEngagement: (e: Engagement) => void;
};
const Ctx = createContext<Value | null>(null);

export function PackProvider({ children }: { children: ReactNode }) {
  const [pack, setPack] = useState<PackName | "">("");
  const [message, setMessage] = useState("");
  const [engagement, setEngagement] = useState<Engagement>("mois");
  const value = useMemo(() => ({ pack, message, engagement, setPack, setMessage, setEngagement }), [pack, message, engagement]);
  return <Ctx value={value}>{children}</Ctx>;
}

export function usePack() {
  const v = use(Ctx);
  if (!v) throw new Error("usePack doit être utilisé dans PackProvider");
  return v;
}

/** Lien vers le formulaire qui pré-sélectionne une formule. */
export function PickLink({ pack, ...rest }: { pack?: PackName } & Omit<ComponentProps<typeof SkewLink>, "href">) {
  const { setPack } = usePack();
  return <SkewLink href="#contact" onClick={() => pack && setPack(pack)} {...rest} />;
}
