import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import WaAreaModal from "../components/WaAreaModal";

interface Ctx { openWaModal: (msg: string) => void }
const WaModalContext = createContext<Ctx>({ openWaModal: () => {} });

export function WaModalProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null);
  const openWaModal = useCallback((m: string) => setMsg(m), []);
  const close = useCallback(() => setMsg(null), []);

  return (
    <WaModalContext.Provider value={{ openWaModal }}>
      {children}
      {msg !== null && <WaAreaModal message={msg} onClose={close} />}
    </WaModalContext.Provider>
  );
}

export const useWaModal = () => useContext(WaModalContext);
