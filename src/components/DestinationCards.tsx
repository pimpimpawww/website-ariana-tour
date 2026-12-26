import { DESTS } from "../data/destinations";
import { useWaModal } from "../lib/WaModalContext";

const grad = (g: string) =>
  `linear-gradient(135deg,${g.split(",")[0]},${g.split(",")[1]})`;

export default function DestinationCards() {
  const { openWaModal } = useWaModal();
  return (
    <section className="dest">
      <div className="wrap">
        <div className="cards">
          {DESTS.map((d) => (
            <button
              key={d.n}
              className="card"
              onClick={() => openWaModal(
                `Halo Ariana Tour, saya tertarik paket wisata ${d.dest}. Boleh minta info & harganya?`
              )}
            >
              <div className="img" style={{ backgroundImage: `url(/assets/${d.img}),${grad(d.g)}` }} />
              <p>{d.n}</p>
            </button>
          ))}
        </div>
      </div>
      <div className="lines"><i></i><i></i></div>
    </section>
  );
}
