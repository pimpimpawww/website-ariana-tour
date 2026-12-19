import { PARTNERS } from "../data/partners";

export default function Partners() {
  return (
    <section className="partner">
      <div className="wrap">
        <h2 className="sec-title">
          Dipercaya Sekolah, Instansi &amp; Jamaah
        </h2>
        <p className="sec-sub">
          Beberapa mitra yang telah menempuh perjalanan bersama Ariana Tour.
        </p>
        <div className="chips">
          {PARTNERS.map((p) => (
            <div className="chip" key={p.name}>
              {p.name} <small>→ {p.trip}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
