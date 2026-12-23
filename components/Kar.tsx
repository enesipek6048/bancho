"use client";

import { useEffect, useRef, type CSSProperties } from "react";

// Kış teması: bölümün içinde yağan kar. Her tane yalnızca CSS ile (transform)
// hareket eder, yani telefonda ana iş parçacığını yormaz. Bölüm ekranda değilken
// animasyon durur; hareketi azaltan kullanıcıda hiç görünmez (globals.css).

// Sunucu ve tarayıcı aynı taneleri üretsin diye sabit tohumlu rastgele sayı.
function tohumlu(tohum: number) {
  return () => {
    tohum = (tohum + 0x6d2b79f5) | 0;
    let t = Math.imul(tohum ^ (tohum >>> 15), 1 | tohum);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function taneler(adet: number, tohum: number) {
  const r = tohumlu(tohum);
  return Array.from({ length: adet }, () => {
    const boyut = 3 + r() * 6;
    const sure = 7 + r() * 9;
    return {
      "--x": `${(r() * 100).toFixed(2)}%`,
      "--s": `${boyut.toFixed(1)}px`,
      "--t": `${sure.toFixed(1)}s`,
      // Negatif gecikme: sayfa açıldığında kar zaten yağıyor olsun
      "--g": `${(-r() * sure).toFixed(1)}s`,
      "--o": (0.45 + r() * 0.5).toFixed(2),
    } as CSSProperties;
  });
}

export function Kar({ adet = 36, tohum = 1, acikZemin = false }: { adet?: number; tohum?: number; acikZemin?: boolean }) {
  const kutu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = kutu.current;
    if (!el) return;
    const gozcu = new IntersectionObserver(([g]) => el.classList.toggle("kar-dur", !g.isIntersecting));
    gozcu.observe(el);
    return () => gozcu.disconnect();
  }, []);

  return (
    <div ref={kutu} className={acikZemin ? "kar kar-acik" : "kar"} aria-hidden="true">
      {taneler(adet, tohum).map((stil, i) => (
        <i key={i} style={stil} />
      ))}
    </div>
  );
}
