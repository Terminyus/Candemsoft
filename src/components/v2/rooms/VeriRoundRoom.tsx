import type { Locale } from "@/i18n/config";
import type { Product } from "@/lib/content";
import type { Dictionary } from "@/lib/dictionary";
import { RoomInfo, type RoomTheme } from "./RoomInfo";

// veriround.com: ink (#14181f) and the green tick of its mark (#12b76a).
const theme: RoomTheme = {
  kicker: "text-[#4ade9b]",
  button: "bg-[#12b76a] text-[#14181f] hover:bg-white",
  ghost: "border-2 border-[#12b76a]/60 text-[#4ade9b] hover:border-[#4ade9b]",
  rule: "border-white/15",
  bullet: "text-[#4ade9b]",
  muted: "text-white/80",
  icon: "bg-[#14181f]!",
};

export function VeriRoundRoom({ product, lang, dict, index, level = 3 }: { product: Product; lang: Locale; dict: Dictionary; index: number; level?: 2 | 3 }) {
  const t = dict.v2;
  return (
    <section id={product.slug} aria-labelledby={`room-${product.slug}`} className="cv-auto-room relative overflow-hidden bg-[#14181f] py-(--section) text-white">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <RoomInfo
          level={level}
          product={product}
          lang={lang}
          dict={dict}
          theme={theme}
          index={index}
          titleClass="text-white"
          taglineClass="v2-heading text-[clamp(1.6rem,1.2rem+1.5vw,2.4rem)] leading-[1.15] text-[#4ade9b]"
        />
        <div className="grid min-w-0 gap-4">
          <div className="rounded-3xl bg-white p-5 text-[#14181f] sm:p-6">
            <div className="flex items-center justify-between gap-3 font-mono text-mono-sm">
              <span>{t.veriPanel}</span>
              <span className="rounded-full border border-black/20 px-2 py-0.5 text-black/70">{t.sample}</span>
            </div>
            <ul className="mt-4 divide-y divide-black/10">
              {t.veriRows.map(([name, grade, score]) => (
                <li key={name} className="flex items-center gap-4 py-3">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl font-archivo text-lg font-bold ${grade === "D" ? "bg-[#fef0c7] text-[#93370d]" : "bg-[#d1fadf] text-[#05603a]"}`}>
                    {grade}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-archivo font-semibold">{name}</span>
                    <span aria-hidden className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-black/10">
                      <span className="block h-full rounded-full bg-[#12b76a]" style={{ width: `${score}%` }} />
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-sm">
                    {score} {t.veriScore}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/15 p-5">
              <p className="font-mono text-mono-sm text-[#4ade9b]">{t.veriAction}</p>
              <p className="mt-2 text-sm text-white/85">{t.veriActionText}</p>
            </div>
            <div className="rounded-2xl border border-white/15 p-5">
              <p className="font-mono text-mono-sm text-[#4ade9b]">{t.veriQr}</p>
              <p role="img" aria-label={t.veriStars} className="mt-2 text-2xl tracking-widest text-[#fdb022]">
                ★★★★<span className="text-white/25">★</span>
              </p>
              <p className="mt-1 text-sm text-white/85">{t.veriQrText}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
