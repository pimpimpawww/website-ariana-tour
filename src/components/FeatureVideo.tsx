import { FEATURE } from "../data/feature";import { waLink } from "../lib/wa";
import { waMessages } from "../data/site";

const grad = (g: string) =>
  `linear-gradient(135deg,${g.split(",")[0]},${g.split(",")[1]})`;

export default function FeatureVideo() {
  return (
    <section className="feature">
      <div
        className="feature-bg img"
        style={{ backgroundImage: "url(/assets/feature.jpg)" }}
      />
      <div className="wrap">
        <div>
          <h2>
            Travel and<br />Enjoy the<br />Beauty of<br />Nature
          </h2>
          <p>{FEATURE.desc}</p>
          <div className="hero-btns">
            <a
              className="btn btn-gold"
              href={waLink(waMessages.requestItinerary)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Request Itinerary Gratis
            </a>
          </div>
        </div>
        <div className="vids">
          {FEATURE.videos.map((v) => (
            <button
              key={v.img}
              className="vid img"
              style={{
                backgroundImage: `url(/assets/${v.img}),${grad(v.g)}`,
              }}
              data-video={v.video}
              aria-label={v.label}
              onClick={() => {
                if (v.video) window.open(v.video, "_blank", "noopener");
              }}
            >
              <span className="play">▶</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
