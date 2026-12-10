"use client";
import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Minus } from "lucide-react";
import type { Credential, CredentialStatus } from "@/types";
import { credentialStatus, formatMonth, statusLabel } from "@/lib/credentials";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// "stamp" tones on paper — all ≥ 4.5:1 against #E9E6DE
const stamp: Record<CredentialStatus, string> = {
  active: "border-[#2f4a56] text-[#2f4a56]",
  expiring: "border-[#8a5a24] text-[#8a5a24]",
  expired: "border-[#8a2f22] text-[#8a2f22]",
  "no-expiry": "border-[#444B4C] text-[#444B4C]",
};

export function CredentialCard({ c, now, index }: { c: Credential; now: Date | null; index: number }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const reduce = usePrefersReducedMotion();
  const status = now ? credentialStatus(c, now) : null;

  return (
    <div className="border border-asphalt/80 bg-[#dedad0] text-asphalt">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className="group flex w-full flex-col gap-6 p-5 text-left transition-colors hover:bg-[#d4d0c5]">
        <div className="flex items-start justify-between gap-4">
          <span className="font-mono text-[0.7rem] tracking-[0.16em] text-oxide">No. {String(index + 1).padStart(2, "0")}</span>
          <span role="status" className={`-rotate-3 border-2 px-2 py-0.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em] ${status ? stamp[status] : "border-oxide/40 text-oxide/60"}`}>
            {status ? statusLabel[status] : "Checking"}
          </span>
        </div>
        <div>
          <h3 className="display text-[1.7rem] leading-[0.98]">{c.name}</h3>
          <p className="mt-2 text-[0.92rem] text-oxide">{c.issuer ?? "Issuer not specified"}</p>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-asphalt/30 pt-3">
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-oxide">
            {formatMonth(c.issued)}{c.expires ? ` → ${formatMonth(c.expires)}` : ""}
          </span>
          {open ? <Minus size={16} aria-hidden /> : <Plus size={16} aria-hidden />}
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={reduce ? false : { height: 0 }}
            animate={{ height: "auto" }}
            exit={reduce ? { opacity: 0 } : { height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <dl className="grid grid-cols-2 gap-x-4 gap-y-4 border-t border-asphalt/30 p-5 text-sm">
              {[["Type", c.kind], ["Issued", formatMonth(c.issued)], ["Expires", c.expires ? formatMonth(c.expires) : "No expiry listed"], ["Status", status ? statusLabel[status] : "—"]].map(([k, v]) => (
                <div key={k}><dt className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-oxide">{k}</dt><dd className="mt-1 capitalize">{v}</dd></div>
              ))}
              <div className="col-span-2"><dt className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-oxide">About</dt><dd className="mt-1">{c.detail}</dd></div>
            </dl>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
