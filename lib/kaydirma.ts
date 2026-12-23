import type Lenis from "lenis";

// Yumuşak kaydırma örneği diğer bileşenlerle paylaşılır: menü açıkken durdurmak
// ve fiyat sekmesi değişince listeye kaydırmak için.
let lenis: Lenis | null = null;

export function lenisAyarla(ornek: Lenis | null) {
  lenis = ornek;
}

export function kaydirmayiKilitle(kilitli: boolean) {
  document.documentElement.classList.toggle("kilitli", kilitli);
  if (kilitli) lenis?.stop();
  else lenis?.start();
}

export function konumaKaydir(y: number) {
  if (lenis) lenis.scrollTo(y, { duration: 0.8 });
  else window.scrollTo({ top: y, behavior: "smooth" });
}
