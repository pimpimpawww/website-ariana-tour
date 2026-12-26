import { useWaModal } from "../lib/WaModalContext";
import { waMessages } from "../data/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function WhatsAppFloat() {
  const { openWaModal } = useWaModal();
  return (
    <button
      className="wa-float"
      onClick={() => openWaModal(waMessages.askPackage)}
    >
      <WhatsAppIcon size={22} />
      Chat WhatsApp
    </button>
  );
}
