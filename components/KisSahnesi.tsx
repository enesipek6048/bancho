"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import bardakDark from "@/public/bardak-dark-latte.png";
import bardakSalep from "@/public/bardak-salep.png";
import bardakUbe from "@/public/bardak-ube-latte.png";

type Icecek = {
  id: string;
  gorsel: StaticImageData;
  ad: string;
  ust: string;
  aciklama: string;
  fiyat: string;
  zemin: string;
  yazi: string;
  vurgu: string;
  egim: number;
};

// Kışın öne çıkan üç içecek. Fiyatlar data/menu.ts ile aynı tutulmalı.
const ICECEKLER: Icecek[] = [
  {
    id: "dark-latte",
    gorsel: bardakDark,
    ad: "Dark Latte",
    ust: "Madagaskar vanilyalı",
    aciklama: "Siyah vanilya sosu, espresso ve kadifemsi süt. Koyu, yumuşak ve hafif tatlı.",
    fiyat: "Sıcak 220 ₺ · Soğuk 230 ₺",
    zemin: "#33201a",
    yazi: "#f6eee2",
    vurgu: "#e8b45a",
    egim: -6,
  },
  {
    id: "salep",
    gorsel: bardakSalep,
    ad: "Salep",
    ust: "Tarçınlı kış klasiği",
    aciklama: "Sıcacık, koyu kıvamlı salep; üstüne bol tarçın. Soğuk akşamların bir numarası.",
    fiyat: "Kışa özel",
    zemin: "#ecdcc0",
    yazi: "#4a2a17",
    vurgu: "#b5632a",
    egim: 5,
  },
  {
    id: "ube-latte",
    gorsel: bardakUbe,
    ad: "Ube Latte",
    ust: "Mor rengiyle kışın sürprizi",
    aciklama: "Mor tatlı patatesten ube, espresso ve süt. Vanilyamsı, yumuşak, göz alıcı.",
    fiyat: "Sıcak 220 ₺ · Soğuk 230 ₺",
    zemin: "#4b2275",
    yazi: "#f6eee2",
    vurgu: "#d9b8ff",
    egim: -4,
  },
];

// Her sahnede bardağın etrafında uçuşan taneler: [sol %, üst %, boyut]
const TANELER = [
  [14, 20, 1],
  [84, 26, 0.8],
  [10, 70, 0.7],
  [88, 74, 1.1],
  [24, 88, 0.6],
  [74, 10, 0.7],
] as const;

export function KisSahnesi() {
  const kap = useRef<HTMLElement>(null);
  const [aktif, setAktif] = useState(0);

  useEffect(() => {
    const el = kap.current;
    if (!el) return;
    let kare = 0;
    const guncelle = () => {
      kare = 0;
      const r = el.getBoundingClientRect();
      const yol = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, yol)));
      el.style.setProperty("--p", p.toFixed(4));
      setAktif(Math.min(ICECEKLER.length - 1, Math.floor(p * ICECEKLER.length)));
    };
    const kaydir = () => {
      if (!kare) kare = requestAnimationFrame(guncelle);
    };
    guncelle();
    window.addEventListener("scroll", kaydir, { passive: true });
    window.addEventListener("resize", kaydir);
    return () => {
      window.removeEventListener("scroll", kaydir);
      window.removeEventListener("resize", kaydir);
      cancelAnimationFrame(kare);
    };
  }, []);

  const i = ICECEKLER[aktif];

  return (
    <section
      id="kis"
      ref={kap}
      className="kis"
      aria-labelledby="kis-baslik"
      style={{ "--zemin": i.zemin, "--yazi": i.yazi, "--vurgu": i.vurgu, "--egim": `${i.egim}deg` } as CSSProperties}
    >
      <div className="kis-sabit">
        <h2 id="kis-baslik" className="kis-etiket">
          Kış lezzetleri <span>{String(aktif + 1).padStart(2, "0")} / 03</span>
        </h2>

        <div className="kis-adlar" aria-hidden="true">
          {ICECEKLER.map((x, n) => (
            <p key={x.id} className={n === aktif ? "kis-ad aktif" : "kis-ad"}>
              {x.ad}
            </p>
          ))}
        </div>

        <div className="kis-bardak" aria-hidden="true">
          {TANELER.map(([x, y, b], n) => (
            <span
              key={n}
              className={`tane tane-${i.id}`}
              style={{ "--x": `${x}%`, "--y": `${y}%`, "--b": b, "--n": n } as CSSProperties}
            />
          ))}
          {ICECEKLER.map((x, n) => (
            <Image
              key={x.id}
              src={x.gorsel}
              alt=""
              className={n === aktif ? "aktif" : undefined}
              sizes="(min-width: 900px) 320px, 46vw"
            />
          ))}
        </div>

        <ul className="kis-bilgiler">
          {ICECEKLER.map((x, n) => (
            <li key={x.id} className={n === aktif ? "kis-bilgi aktif" : "kis-bilgi"} aria-hidden={n !== aktif}>
              <p className="kis-ust">{x.ust}</p>
              <h3>{x.ad}</h3>
              <p>{x.aciklama}</p>
              <p className="kis-fiyat">{x.fiyat}</p>
            </li>
          ))}
        </ul>

        <div className="kis-ilerleme" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
