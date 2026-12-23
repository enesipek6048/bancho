"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { AcikDurumu } from "@/components/AcikDurumu";
import { Kar } from "@/components/Kar";
import { isletme } from "@/data/isletme";
import bardak from "@/public/bardak-dark-latte.png";

// Bardağın çevresine yukarıdan düşüp asılı kalan çekirdekler:
// [sol %, üst %, boyut, dönüş, gecikme sn, kaydırmada kayma hızı]
const CEKIRDEKLER = [
  [12, 22, 1.3, -30, 0.15, 0.9],
  [22, 64, 0.9, 40, 0.35, 0.5],
  [80, 18, 1.1, 60, 0.25, 1.1],
  [88, 58, 1.4, -15, 0.45, 0.7],
  [6, 46, 0.7, 75, 0.55, 1.3],
  [70, 78, 0.8, -50, 0.65, 0.6],
  [32, 12, 0.75, 20, 0.5, 1.4],
] as const;

export function Giris() {
  const sahne = useRef<HTMLElement>(null);

  // Kaydırma ilerlemesi (0 = en üst, 1 = giriş ekranı bitti) CSS'e --k olarak verilir.
  useEffect(() => {
    const el = sahne.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let kare = 0;
    let son = "";
    const guncelle = () => {
      kare = 0;
      const k = Math.min(1, Math.max(0, window.scrollY / el.offsetHeight)).toFixed(4);
      // Giriş geçildikten sonra değer sabit kalır; boşuna stil yazılmaz.
      if (k === son) return;
      son = k;
      el.style.setProperty("--k", k);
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
    <section id="giris" ref={sahne} className="giris">
      <Kar adet={34} tohum={7} acikZemin />
      <h1 className="giris-baslik">
        <span className="satir">
          <span>Kahven</span> <span>hazır,</span>
        </span>
        <span className="satir satir-italik">
          <span>kruvasanın</span> <span>sıcak.</span>
        </span>
      </h1>

      <div className="giris-sahne" aria-hidden="true">
        {CEKIRDEKLER.map(([x, y, b, d, g, h], i) => (
          <span
            key={i}
            className="cekirdek"
            style={
              { "--x": `${x}%`, "--y": `${y}%`, "--b": b, "--d": `${d}deg`, "--g": `${g}s`, "--h": h } as CSSProperties
            }
          />
        ))}
        <div className="giris-bardak">
          <Image src={bardak} alt="" sizes="(min-width: 900px) 360px, 58vw" priority />
        </div>
      </div>

      <div className="giris-alt">
        <AcikDurumu />
        <div className="dugmeler">
          <a className="dugme dugme-ana" href={isletme.haritaLinki} target="_blank" rel="noopener noreferrer">
            Yol tarifi
          </a>
          <a className="dugme" href="#fiyatlar">
            Menüye bak
          </a>
        </div>
      </div>

      <p className="kaydir-ipucu" aria-hidden="true">
        Kaydır
      </p>
    </section>
  );
}
