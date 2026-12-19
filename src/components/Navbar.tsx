import { useState } from "react";
import { waLink } from "../lib/wa";
import { waMessages } from "../data/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <a href="#home" className="brand">
        <img src="/assets/logo.jpeg" alt="Logo Ariana Tour & Travel" />
        <span>ARIANA TOUR</span>
      </a>
      <button className="burger" aria-label="Menu" onClick={() => setOpen((v) => !v)}>☰</button>
      <ul className={open ? "open" : undefined}>
        <li><a href="#home" className="active">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#promo">Promo</a></li>
        <li><a href="#rate">Rate Us</a></li>
        <li>
          <a
            className="cta"
            href={waLink(waMessages.consult)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={15} /> Hubungi Kami
          </a>
        </li>
      </ul>
    </nav>
  );
}
