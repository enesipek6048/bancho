"use client";

import { useEffect, useRef } from "react";

// Masaüstünde fareyi yumuşakça takip eden küçük bir kahve çekirdeği.
// Sistem imleci yerinde kalır; çekirdek yalnızca süs. Dokunmatik ekranlarda
// ve hareketi azaltan kullanıcıda hiç çalışmaz.
const TIKLANIR = "a, button, [role='tab'], summary, label";

export function Imlec() {
  const cekirdek = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cekirdek.current;
    const uygun = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!el || !uygun.matches) return;

    let hedefX = -100;
    let hedefY = -100;
    let x = hedefX;
    let y = hedefY;
    let aci = 0;
    let olcek = 1;
    let hedefOlcek = 1;
    let kare = 0;
    let gorunur = false;

    const ciz = () => {
      const dx = hedefX - x;
      const dy = hedefY - y;
      x += dx * 0.2;
      y += dy * 0.2;
      // Yatay hızla çekirdek hafifçe yatar, durunca düzelir.
      aci += (Math.max(-40, Math.min(40, dx * 1.2)) - aci) * 0.15;
      olcek += (hedefOlcek - olcek) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${aci + 25}deg) scale(${olcek})`;
      const durgun = Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1 && Math.abs(aci) < 0.1 && Math.abs(hedefOlcek - olcek) < 0.01;
      kare = durgun ? 0 : requestAnimationFrame(ciz);
    };
    const baslat = () => {
      if (!kare) kare = requestAnimationFrame(ciz);
    };

    const hareket = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      // İmlecin sağ altında, tıklanan noktayı kapatmadan durur.
      hedefX = e.clientX + 16;
      hedefY = e.clientY + 18;
      if (!gorunur) {
        x = hedefX;
        y = hedefY;
        gorunur = true;
        el.classList.add("acik");
      }
      const ustunde = e.target instanceof Element && e.target.closest(TIKLANIR);
      hedefOlcek = ustunde ? 1.7 : 1;
      el.classList.toggle("tiklanir", Boolean(ustunde));
      baslat();
    };
    const bas = () => {
      hedefOlcek *= 0.7;
      baslat();
    };
    const birak = () => {
      hedefOlcek = el.classList.contains("tiklanir") ? 1.7 : 1;
      baslat();
    };
    const cik = () => {
      gorunur = false;
      el.classList.remove("acik");
    };

    window.addEventListener("pointermove", hareket, { passive: true });
    window.addEventListener("pointerdown", bas, { passive: true });
    window.addEventListener("pointerup", birak, { passive: true });
    document.documentElement.addEventListener("pointerleave", cik);
    return () => {
      cancelAnimationFrame(kare);
      window.removeEventListener("pointermove", hareket);
      window.removeEventListener("pointerdown", bas);
      window.removeEventListener("pointerup", birak);
      document.documentElement.removeEventListener("pointerleave", cik);
    };
  }, []);

  return <div ref={cekirdek} className="imlec" aria-hidden="true" />;
}
