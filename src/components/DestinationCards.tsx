import { DESTS } from "../data/destinations";
import { waLink } from "../lib/wa";

const grad = (g: string) =>
  `linear-gradient(135deg,${g.split(",")[0]},${g.split(",")[1]})`;

export default function DestinationCards() {
  return (
    <section className="dest">
      <div className="wrap">
        <div className="cards">
          {DESTS.map((d) => (
            <a
              key={d.n}
              className="card"
              href={waLink(
                `Halo Ariana Tour, saya tertarik paket wisata ${d.dest}. Boleh minta info & harganya?`,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div
                className="img"
                style={{
                  backgroundImage: `url(/assets/${d.img}),${grad(d.g)}`,
                }}
              />
              <p>{d.n}</p>
            </a>
          ))}
        </div>
      </div>
      <div className="lines"><i></i><i></i></div>
    </section>
  );
}
