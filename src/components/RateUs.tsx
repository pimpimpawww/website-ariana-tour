import { CONFIG, waMessages } from "../data/site";
import { useWaModal } from "../lib/WaModalContext";

export default function RateUs() {
  const { openWaModal } = useWaModal();
  const href = CONFIG.reviewUrl;

  return (
    <section className="rate" id="rate">
      <div className="wrap">
        <h2>Sudah Pernah Berwisata Bersama Kami?</h2>
        <p>Saran dan ulasan Anda membuat kami terus belajar dan melayani lebih baik.</p>
        {href ? (
          <a className="btn btn-gold" href={href} target="_blank" rel="noopener noreferrer">
            ⭐ Beri Ulasan
          </a>
        ) : (
          <button
            className="btn btn-gold"
            onClick={() => openWaModal(waMessages.review)}
          >
            ⭐ Beri Ulasan
          </button>
        )}
      </div>
    </section>
  );
}
