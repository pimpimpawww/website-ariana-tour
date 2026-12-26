import { useState, type FormEvent } from "react";
import { FINDER_OPTIONS as OPT } from "../data/finder";
import { useWaModal } from "../lib/WaModalContext";

function renderOptions(list: string[], placeholder: string) {
  return list.map((o, i) => {
    if (o.startsWith("──")) {
      return <option key={i} value={o} disabled style={{ fontStyle: "italic", color: "#888" }}>{o}</option>;
    }
    return <option key={i} value={o}>{o || placeholder}</option>;
  });
}

export default function TravelFinder() {
  const [loc, setLoc] = useState("");
  const [type, setType] = useState("");
  const [dest, setDest] = useState("");
  const { openWaModal } = useWaModal();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg =
      `Halo Ariana Tour, saya ingin dibuatkan penawaran perjalanan.\n\n` +
      `Lokasi penjemputan: ${loc || "-"}\n` +
      `Jenis perjalanan: ${type || "-"}\n` +
      `Tujuan: ${dest || "-"}\n\n` +
      `Mohon info paket & harganya. Terima kasih.`;
    openWaModal(msg);
  };

  return (
    <section className="finder">
      <div className="wrap">
        <h2>Rencanakan Perjalanan Anda</h2>
        <p className="sec-sub">
          Pilih lokasi penjemputan, jenis perjalanan, dan tujuan. Kami kirim
          penawaran terbaik langsung ke WhatsApp Anda.
        </p>
        <form className="bar" onSubmit={onSubmit}>
          <label>
            <select value={loc} onChange={(e) => setLoc(e.target.value)} aria-label="Pilih lokasi penjemputan">
              {renderOptions(OPT.locations, "Location")}
            </select>
          </label>
          <label>
            <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Pilih jenis perjalanan">
              {renderOptions(OPT.types, "Type")}
            </select>
          </label>
          <label>
            <select value={dest} onChange={(e) => setDest(e.target.value)} aria-label="Pilih destinasi">
              {renderOptions(OPT.destinations, "Destination")}
            </select>
          </label>
          <button type="submit">Choose<br />Your Travel</button>
        </form>
      </div>
    </section>
  );
}
