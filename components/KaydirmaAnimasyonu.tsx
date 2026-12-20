"use client";

import { useEffect } from "react";

// Sayfa kaydırıldıkça .gorun sınıflı öğeleri yumuşakça belirtir.
// JS yoksa ya da kullanıcı hareketi azaltmışsa her şey baştan görünür kalır.
export function KaydirmaAnimasyonu() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const ogeler = Array.from(document.querySelectorAll<HTMLElement>(".gorun"));
    const ekranYuksekligi = window.innerHeight;

    // Zaten ekranda olanlar gizlenip yeniden belirmesin
    for (const o of ogeler) {
      if (o.getBoundingClientRect().top < ekranYuksekligi * 0.92) o.classList.add("gorundu");
    }
    document.documentElement.classList.add("kaydirma-anim");

    const gozcu = new IntersectionObserver(
      (girisler) => {
        for (const g of girisler) {
          if (g.isIntersecting) {
            g.target.classList.add("gorundu");
            gozcu.unobserve(g.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    for (const o of ogeler) if (!o.classList.contains("gorundu")) gozcu.observe(o);

    return () => gozcu.disconnect();
  }, []);

  return null;
}
