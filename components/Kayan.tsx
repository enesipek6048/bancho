const KELIMELER = ["Espresso", "Dark Latte", "Salep", "Ube Latte", "Kruvasan", "Pumpkin Spice", "Cold Brew", "Türk Kahvesi"];

// Sonsuz kayan şerit. Liste iki kez yazılır, yarısı kadar kayınca başa sarar.
export function Kayan() {
  const dizi = [...KELIMELER, ...KELIMELER];
  return (
    <div className="kayan" aria-hidden="true">
      <div className="kayan-ic">
        {dizi.map((k, n) => (
          <span key={n}>
            {k}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}
