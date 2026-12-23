"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { lenisAyarla } from "@/lib/kaydirma";

// Bilgisayarda sayfa kaydırmasını yumuşatır; menü linkleri de yumuşak kayar.
export function YumusakKaydirma() {
  useEffect(() => {
    // Telefonda tarayıcının kendi kaydırması zaten akıcı; Lenis yalnızca fare/touchpad'li
    // cihazlarda çalışır. Hareketi azaltan kullanıcıda hiç çalışmaz.
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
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
