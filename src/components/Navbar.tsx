import { useState } from "react";
import { WA_AREAS, waMessages } from "../data/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  const handleAreaClick = (number: string) => {
    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(waMessages.consult)}`,
      "_blank",
      "noopener",
    );
    setDropOpen(false);
  };

  return (
    <nav className="nav">
      <a href="#home" className="brand">
        <img src="/assets/logo.jpeg" alt="Logo Ariana Tour & Travel" />
        <span>ARIANA TOUR</span>
      </a>

      <button className="burger" aria-label="Menu" onClick={() => setMenuOpen((v) => !v)}>☰</button>

      <ul className={menuOpen ? "open" : undefined}>
        <li><a href="#home" className="active">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#promo">Promo</a></li>
        <li><a href="#rate">Rate Us</a></li>
        <li style={{ position: "relative" }}>
          <button
            className="cta"
            onClick={() => setDropOpen((v) => !v)}
            onBlur={() => setTimeout(() => setDropOpen(false), 150)}
            aria-haspopup="true"
            aria-expanded={dropOpen}
          >
            <WhatsAppIcon size={15} /> Hubungi Kami ▾
          </button>
          {dropOpen && (
            <div className="wa-dropdown">
              {WA_AREAS.map((area) => (
                <button key={area.label} onClick={() => handleAreaClick(area.number)}>
                  <WhatsAppIcon size={13} />
                  <span>
                    <strong>{area.label}</strong>
                    <small>{area.display}</small>
                  </span>
                </button>
              ))}
            </div>
          )}
        </li>
      </ul>
    </nav>
  );
}
