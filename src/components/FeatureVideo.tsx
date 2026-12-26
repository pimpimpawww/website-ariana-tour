import { FEATURE } from "../data/feature";
import { useWaModal } from "../lib/WaModalContext";
import { waMessages } from "../data/site";

const grad = (g: string) =>
  `linear-gradient(135deg,${g.split(",")[0]},${g.split(",")[1]})`;

export default function FeatureVideo() {
  const { openWaModal } = useWaModal();
  return (
    <section className="feature">
      <div className="feature-bg img" style={{ backgroundImage: "url(/assets/feature.jpg)" }} />
      <div className="wrap">
        <div>
          <h2>Travel and<br />Enjoy the<br />Beauty of<br />Nature</h2>
          <p>{FEATURE.desc}</p>
          <div className="hero-btns">
            <button
              className="btn btn-gold"
              onClick={() => openWaModal(waMessages.requestItinerary)}
            >
              Request Itinerary Gratis
            </button>
          </div>
        </div>
        <div className="vids">
          {FEATURE.videos.map((v) => (
            <button
              key={v.img}
              className="vid img"
              style={{ backgroundImage: `url(/assets/${v.img}),${grad(v.g)}` }}
              aria-label={v.label}
              onClick={() => { if (v.video) window.open(v.video, "_blank", "noopener"); }}
            >
              <span className="play">▶</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
