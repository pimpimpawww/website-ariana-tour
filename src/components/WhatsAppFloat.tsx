import { waLink } from "../lib/wa";
import { waMessages } from "../data/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={waLink(waMessages.askPackage)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon size={22} />
      Chat WhatsApp
    </a>
  );
}
