const TRUST = [
  { b: "Sejak 2013", span: "Berbadan hukum resmi" },
  { b: "Resmi", span: "Diakui Kemenpar & Kemenkumham" },
  { b: "One Stop", span: "Bus, hotel, tiket & tour leader" },
  { b: "Nego", span: "Harga disesuaikan anggaran Anda" },
];

export default function TrustBar() {
  return (
    <section className="trust">
      <div className="wrap">
        {TRUST.map((t) => (
          <div key={t.b}>
            <b>{t.b}</b>
            <span>{t.span}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
