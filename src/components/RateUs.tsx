import { CONFIG, waMessages } from "../data/site";
import { waLink } from "../lib/wa";

export default function RateUs() {
  const href = CONFIG.reviewUrl || waLink(waMessages.review);

  return (
    <section className="rate" id="rate">
      <div className="wrap">
        <h2>Sudah Pernah Berwisata Bersama Kami?</h2>
        <p>
          Saran dan ulasan Anda membuat kami terus belajar dan melayani lebih
          baik.
        </p>
        <a className="btn btn-gold" href={href} target="_blank" rel="noopener noreferrer">
          ⭐ Beri Ulasan
        </a>
      </div>
    </section>
  );
}
