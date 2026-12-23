import { FiyatListesi } from "@/components/FiyatListesi";
import { Footer } from "@/components/Footer";
import { Giris } from "@/components/Giris";
import { Hakkimizda } from "@/components/Hakkimizda";
import { Header } from "@/components/Header";
import { Imlec } from "@/components/Imlec";
import { IsletmeSemasi } from "@/components/IsletmeSemasi";
import { Kayan } from "@/components/Kayan";
import { KaydirmaAnimasyonu } from "@/components/KaydirmaAnimasyonu";
import { KisSahnesi } from "@/components/KisSahnesi";
import { YumusakKaydirma } from "@/components/YumusakKaydirma";
import { Ziyaret } from "@/components/Ziyaret";

export default function Page() {
  return (
    <>
      <IsletmeSemasi />
      <Header />
      <main>
        <Giris />
        <KisSahnesi />
        <Hakkimizda />
        <Kayan />
        <FiyatListesi />
        <Ziyaret />
      </main>
      <Footer />
      <KaydirmaAnimasyonu />
      <YumusakKaydirma />
      <Imlec />
    </>
  );
}
