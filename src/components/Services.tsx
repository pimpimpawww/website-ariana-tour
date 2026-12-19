import { SERVICES } from "../data/services";

export default function Services() {
  return (
    <section className="svc">
      <div className="wrap">
        <h2 className="sec-title">Layanan Kami</h2>
        <p className="sec-sub">
          Semua kebutuhan perjalanan dalam satu pintu, dari armada sampai
          akomodasi.
        </p>
        <div className="sgrid">
          {SERVICES.map((s) => (
            <div className="svc-i" key={s.title}>
              <div className="ic">{s.icon}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
