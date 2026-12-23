"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Kar } from "@/components/Kar";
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

// Her içeceğin yazı ve vurgu rengi kendi öğelerine sabit verilir.
const renkler = (x: (typeof ICECEKLER)[number]) => ({ "--yazi": x.yazi, "--vurgu": x.vurgu }) as CSSProperties;

// Yumuşak geçiş: 0..1 arası düz ilerlemeyi uçlarda yavaşlatır
const yumusat = (t: number) => t * t * (3 - 2 * t);

export function KisSahnesi() {
  const kap = useRef<HTMLElement>(null);
  const [aktif, setAktif] = useState(0);

  useEffect(() => {
    const el = kap.current;
    if (!el) return;
    const ogeler = Array.from(el.querySelectorAll<HTMLElement>("[data-sira]"));
    const son = ICECEKLER.length - 1;
    const zeminler = Array.from(el.querySelectorAll<HTMLElement>("[data-zemin]"));
    const kupalar = Array.from(el.querySelectorAll<HTMLElement>(".kis-kupa"));
    const ilerleme = el.querySelector<HTMLElement>(".kis-ilerleme span");
    let kare = 0;
    let onceki = -1;
    let sonP = -1;
    // Telefonda akıcı kalsın diye her karede yalnızca opaklık ve konum değişir:
    // renkler karışmaz (her içeceğin zemini ayrı katman, üst üste solar), stil
    // değişkenleri de bölümün tamamına değil yalnızca hareket eden öğelere yazılır.
    const guncelle = () => {
      kare = 0;
      const r = el.getBoundingClientRect();
      const yol = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, yol)));
      if (p === sonP) return; // bölüm ekran dışındayken hiçbir şey yazılmaz
      sonP = p;
      // t: 0 → Dark Latte, 1 → Salep, 2 → Ube. Her içecekte biraz durur, aralarda akar.
      const ham = p * (son + 0.6) - 0.3;
      const taban = Math.min(son, Math.max(0, Math.floor(ham)));
      const kesir = Math.min(1, Math.max(0, ham - taban));
      const gecis = taban >= son ? 0 : yumusat(Math.min(1, Math.max(0, (kesir - 0.35) / 0.65)));
      const t = taban + gecis;

      zeminler.forEach((z, n) => {
        if (n > 0) z.style.opacity = String(Math.min(1, Math.max(0, t - n + 1)).toFixed(3));
      });
      for (const o of ogeler) {
        const d = t - Number(o.dataset.sira);
        o.style.setProperty("--d", d.toFixed(4));
        o.style.setProperty("--ad", Math.abs(d).toFixed(4));
      }
      const salinim = (Math.sin(p * 18.85) * 8).toFixed(2);
      for (const k of kupalar) k.style.setProperty("--salinim", `${salinim}px`);
      if (ilerleme) ilerleme.style.transform = `scaleX(${p.toFixed(4)})`;
      const yakin = Math.round(t);
      if (yakin !== onceki) {
        onceki = yakin;
        setAktif(yakin);
      }
    };
    const kaydir = () => {
      if (!kare) kare = requestAnimationFrame(guncelle);
    };
    guncelle();
    window.addEventListener("scroll", kaydir, { passive: true });
    const boyut = () => {
      sonP = -1;
      kaydir();
    };
    window.addEventListener("resize", boyut);
    return () => {
      window.removeEventListener("scroll", kaydir);
      window.removeEventListener("resize", boyut);
      cancelAnimationFrame(kare);
    };
  }, []);

  return (
    <section id="kis" ref={kap} className="kis" aria-labelledby="kis-baslik">
      <div
        className="kis-sabit"
        style={{ "--yazi": ICECEKLER[aktif].yazi, "--vurgu": ICECEKLER[aktif].vurgu } as CSSProperties}
      >
        <div className="kis-zeminler" aria-hidden="true">
          {ICECEKLER.map((x, n) => (
            <span key={x.id} data-zemin={n} style={{ background: x.zemin, opacity: n === 0 ? 1 : 0 }} />
          ))}
        </div>
        <h2 id="kis-baslik" className="kis-etiket">
          Kış lezzetleri <span>{String(aktif + 1).padStart(2, "0")} / 03</span>
        </h2>

        <div className="kis-adlar" aria-hidden="true">
          {ICECEKLER.map((x, n) => (
            <p key={x.id} className="kis-ad" data-sira={n} style={renkler(x)}>
              {x.ad}
            </p>
          ))}
        </div>

        <div className="kis-bardak" aria-hidden="true">
          {ICECEKLER.map((x, n) => (
            <div key={x.id} className="kis-kupa" data-sira={n} style={renkler(x)}>
              {TANELER.map(([tx, ty, tb], k) => (
                <span
                  key={k}
                  className={`tane tane-${x.id}`}
                  style={{ "--x": `${tx}%`, "--y": `${ty}%`, "--b": tb, "--n": k } as CSSProperties}
                />
              ))}
              <Image src={x.gorsel} alt="" sizes="(min-width: 900px) 320px, 46vw" priority={n === 0} />
            </div>
          ))}
        </div>

        <Kar adet={40} tohum={21} />

        <ul className="kis-bilgiler">
          {ICECEKLER.map((x, n) => (
            <li key={x.id} className="kis-bilgi" data-sira={n} aria-hidden={n !== aktif} style={renkler(x)}>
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
