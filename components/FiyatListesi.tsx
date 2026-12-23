"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { konumaKaydir } from "@/lib/kaydirma";
import { kategoriler, type Kategori } from "@/data/menu";

const SEKMELER = [
  { id: "tumu", ad: "Tümü" },
  ...kategoriler.map((k) => ({ id: k.id, ad: k.ad })),
];

function Fiyat({ deger }: { deger: number | null }) {
  if (deger === null) {
    return (
      <>
        <span aria-hidden="true">–</span>
        <span className="gizli">Yok</span>
      </>
    );
  }
  return <>{deger} ₺</>;
}

function UrunAdi({ ad, aciklama }: { ad: string; aciklama?: string }) {
  return (
    <>
      <span className="urun-ad">{ad}</span>
      {aciklama && <span className="urun-aciklama">{aciklama}</span>}
    </>
  );
}

function KategoriTablosu({ kategori }: { kategori: Kategori }) {
  const baslikId = `kategori-${kategori.id}`;
  return (
    <div className="kategori">
      <h3 id={baslikId}>{kategori.ad}</h3>
      <table aria-labelledby={baslikId}>
        <thead>
          <tr>
            <th scope="col">Ürün</th>
            {kategori.tip === "sicak-soguk" ? (
              <>
                <th scope="col" className="fiyat">
                  Sıcak
                </th>
                <th scope="col" className="fiyat">
                  Soğuk
                </th>
              </>
            ) : (
              <th scope="col" className="fiyat">
                Fiyat
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {kategori.tip === "sicak-soguk"
            ? kategori.urunler.map((u) => (
                <tr key={u.ad}>
                  <th scope="row">
                    <UrunAdi ad={u.ad} aciklama={u.aciklama} />
                  </th>
                  <td className="fiyat">
                    <Fiyat deger={u.sicak} />
                  </td>
                  <td className="fiyat">
                    <Fiyat deger={u.soguk} />
                  </td>
                </tr>
              ))
            : kategori.urunler.map((u) => (
                <tr key={u.ad}>
                  <th scope="row">
                    <UrunAdi ad={u.ad} aciklama={u.aciklama} />
                  </th>
                  <td className="fiyat">
                    <Fiyat deger={u.fiyat} />
                  </td>
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
}

export function FiyatListesi() {
  const [aktif, setAktif] = useState("tumu");
  const sekmeRefleri = useRef<(HTMLButtonElement | null)[]>([]);
  const sekmeCubugu = useRef<HTMLDivElement>(null);

  // Sekmeler ekranın üstüne yapışınca, seçilen kategorinin başına kaydırılır;
  // yoksa kullanıcı uzun listenin ortasında boş bir yerde kalırdı.
  function sec(id: string) {
    setAktif(id);
    const cubuk = sekmeCubugu.current;
    if (!cubuk) return;
    const ustBosluk = parseFloat(getComputedStyle(cubuk).top) || 0;
    // Yapışkan çubuğun kendi konumu kayar; sabit referans olarak üstündeki başlık kullanılır.
    const baslik = cubuk.previousElementSibling;
    if (!baslik) return;
    const b = baslik.getBoundingClientRect();
    const bosluk = parseFloat(getComputedStyle(baslik).marginBottom) || 0;
    const listeBasi = b.bottom + bosluk + window.scrollY - ustBosluk;
    if (window.scrollY > listeBasi) konumaKaydir(listeBasi);
  }

  const gorunen = aktif === "tumu" ? kategoriler : kategoriler.filter((k) => k.id === aktif);

  function klavye(e: KeyboardEvent, indeks: number) {
    const son = SEKMELER.length - 1;
    const hedefler: Record<string, number> = {
      ArrowRight: indeks === son ? 0 : indeks + 1,
      ArrowLeft: indeks === 0 ? son : indeks - 1,
      Home: 0,
      End: son,
    };
    const hedef = hedefler[e.key];
    if (hedef === undefined) return;
    e.preventDefault();
    sec(SEKMELER[hedef].id);
    sekmeRefleri.current[hedef]?.focus();
  }

  return (
    <section id="fiyatlar" className="bolum fiyatlar">
      <div className="kap">
        <h2 className="gorun">Fiyat listesi</h2>
        <div ref={sekmeCubugu} className="sekmeler" role="tablist" aria-label="Menü kategorileri">
          {SEKMELER.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => {
                sekmeRefleri.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`sekme-${s.id}`}
              aria-selected={aktif === s.id}
              aria-controls="fiyat-paneli"
              tabIndex={aktif === s.id ? 0 : -1}
              className="sekme"
              onClick={() => sec(s.id)}
              onKeyDown={(e) => klavye(e, i)}
            >
              {s.ad}
            </button>
          ))}
        </div>
        <div
          key={aktif}
          id="fiyat-paneli"
          role="tabpanel"
          aria-labelledby={`sekme-${aktif}`}
          className={`fiyat-paneli ${aktif === "tumu" ? "kategori-izgara" : "kategori-tek"}`}
        >
          {gorunen.map((k) => (
            <KategoriTablosu key={k.id} kategori={k} />
          ))}
        </div>
      </div>
    </section>
  );
}
