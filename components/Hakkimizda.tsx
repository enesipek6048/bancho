"use client";

import { useEffect, useRef, type CSSProperties } from "react";

const METIN =
  "Sabah ilk kahven, öğlen tatlı bir kruvasan, akşam arkadaşlarla uzun bir sohbet. Bancho'da günün her saati için bir bahane var.";

// Paragraf kaydırdıkça kelime kelime koyulaşır.
export function Hakkimizda() {
  const kutu = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = kutu.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el?.style.setProperty("--dolu", "999");
      return;
    }
    let kare = 0;
    let son = "";
    const kelimeSayisi = el.querySelectorAll(".kelime").length;
    const guncelle = () => {
      kare = 0;
      const r = el.getBoundingClientRect();
      const h = window.innerHeight;
      // Paragraf ekranın altından girince başlar, ortasını geçince biter
      const p = Math.min(1, Math.max(0, (h * 0.9 - r.top) / (h * 0.55 + r.height * 0.5)));
      const dolu = String(Math.round(p * kelimeSayisi));
      if (dolu === son) return;
      son = dolu;
      el.style.setProperty("--dolu", dolu);
    };
    const kaydir = () => {
      if (!kare) kare = requestAnimationFrame(guncelle);
    };
    guncelle();
    window.addEventListener("scroll", kaydir, { passive: true });
    return () => {
      window.removeEventListener("scroll", kaydir);
      cancelAnimationFrame(kare);
    };
  }, []);

  return (
    <section id="hakkimizda" className="hakkimizda" aria-labelledby="hakkimizda-baslik">
      <div className="kap">
        <h2 id="hakkimizda-baslik" className="etiket">
          Niksar&apos;ın kahve molası
        </h2>
        <p ref={kutu} className="hakkimizda-metin">
          {METIN.split(" ").map((k, n) => (
            <span key={n} className="kelime" style={{ "--n": n } as CSSProperties}>
              {k}{" "}
            </span>
          ))}
        </p>
        <p className="hakkimizda-alt">Her gün 10:00 – 00:00 · Atatürk Bulvarı, Niksar</p>
      </div>
    </section>
  );
}
