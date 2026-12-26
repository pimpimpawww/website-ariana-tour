import { useEffect } from "react";
import { WA_AREAS } from "../data/site";
import WhatsAppIcon from "./WhatsAppIcon";

interface Props {
  message: string;
  onClose: () => void;
}

export default function WaAreaModal({ message, onClose }: Props) {
  // Tutup dengan Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const open = (number: string) => {
    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener",
    );
    onClose();
  };

  return (
    <div className="wa-modal-overlay" onClick={onClose}>
      <div className="wa-modal" onClick={(e) => e.stopPropagation()}>
        <p className="wa-modal-title">Pilih area Anda</p>
        {WA_AREAS.map((area) => (
          <button key={area.label} className="wa-modal-btn" onClick={() => open(area.number)}>
            <WhatsAppIcon size={20} />
            <span>
              <strong>{area.label}</strong>
              <small>{area.display}</small>
            </span>
          </button>
        ))}
        <button className="wa-modal-close" onClick={onClose}>Tutup</button>
      </div>
    </div>
  );
}
