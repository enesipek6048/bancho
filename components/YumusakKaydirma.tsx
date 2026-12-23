"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { lenisAyarla } from "@/lib/kaydirma";

// Sayfa kaydırmasını yumuşatır; menü linkleri de yumuşak kayar.
// Hareketi azaltan kullanıcıda tarayıcının kendi kaydırması kalır.
export function YumusakKaydirma() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.085, anchors: { offset: -72 }, smoothWheel: true });
    lenisAyarla(lenis);
    document.documentElement.classList.add("yumusak");
    let kare = requestAnimationFrame(function dongu(zaman) {
      lenis.raf(zaman);
      kare = requestAnimationFrame(dongu);
    });
    return () => {
      cancelAnimationFrame(kare);
      lenisAyarla(null);
      lenis.destroy();
      document.documentElement.classList.remove("yumusak");
    };
  }, []);
  return null;
}
