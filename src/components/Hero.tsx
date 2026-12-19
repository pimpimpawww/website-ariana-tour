import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { SLIDES } from "../data/slides";
import { waLink } from "../lib/wa";
import { waMessages } from "../data/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Hero() {
  const [cur, setCur] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setCur((i) => (i + 1) % SLIDES.length),
      6000,
    );
    return () => window.clearInterval(timer);
  }, []);

  const s = SLIDES[cur];

  return (
    <header className="hero" id="home">
      <div
        className="hero-bg"
        style={{ backgroundImage: `url(/assets/${s.img})` }}
      />
      <Navbar />

      <div className="wrap hero-body">
        <h1 dangerouslySetInnerHTML={{ __html: s.t }} />
        <div className="hero-desc">
          <p>{s.l}</p>
          <p>{s.r}</p>
        </div>
        <div className="hero-btns">
          <a className="btn btn-gold" href="#promo">Lihat Paket Promo</a>
          <a
            className="btn btn-wa"
            href={waLink(waMessages.askPackage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={18} /> Chat WhatsApp
          </a>
        </div>
      </div>
      <div className="dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={i === cur ? "on" : undefined}
            onClick={() => setCur(i)}
          >
            0{i + 1}
          </button>
        ))}
      </div>
    </header>
  );
}
