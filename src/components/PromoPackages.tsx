import { PACKAGES } from "../data/packages";
import { waLink } from "../lib/wa";
import WhatsAppIcon from "./WhatsAppIcon";

const grad = (g: string) =>
  `linear-gradient(135deg,${g.split(",")[0]},${g.split(",")[1]})`;

export default function PromoPackages() {
  return (
    <section className="promo" id="promo">
      <div className="wrap">
        <h2 className="sec-title">Paket Promo Pilihan</h2>
        <p className="sec-sub">
          Kuota terbatas di setiap keberangkatan. Amankan kursi Anda sekarang —
          cukup chat, kami bantu hitungkan paket paling pas.
        </p>
        <div className="pgrid">
          {PACKAGES.map((p) => (
            <article className="pkg" key={p.name}>
              <span className="badge">{p.badge}</span>
              <div
                className="img"
                style={{
                  backgroundImage: `url(/assets/${p.img}),${grad(p.g)}`,
                }}
              />
              <div className="pkg-body">
                <h3>{p.name}</h3>
                <span className="dur">{p.dur}</span>
                <ul>
                  {p.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <div className="price">
                  {p.old ? <s>{p.old}</s> : null}
                  <b>{p.price}</b>
                </div>
                <a
                  className="btn btn-wa"
                  href={waLink(
                    `Halo Ariana Tour, saya tertarik paket promo: ${p.name} (${p.dur}). Mohon info jadwal, harga & ketersediaan.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={16} /> Pesan via WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="note">
          * Harga & jadwal promo dapat berubah sesuai musim dan jumlah peserta.
          Syarat & ketentuan berlaku.
        </p>
      </div>
    </section>
  );
}
