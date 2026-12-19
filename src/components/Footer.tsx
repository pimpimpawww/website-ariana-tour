import { CONFIG } from "../data/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <b>Contact Person</b>
          <br />
          WA: <span>{CONFIG.phoneDisplay}</span>
          <br />
          Owner: Arie Sufilianawati
        </div>
        <div>
          <b>Alamat</b>
          <br />
          Jl. Pramuka No.15, Petarukan
          <br />
          Kab. Pemalang 52364, Jawa Tengah
        </div>
        <div>
          <b>Ariana Tour &amp; Travel</b>
          <br />
          <em>Every Journey, A Beautiful Story.</em>
          <br />© {new Date().getFullYear()} All rights reserved
        </div>
      </div>
    </footer>
  );
}
