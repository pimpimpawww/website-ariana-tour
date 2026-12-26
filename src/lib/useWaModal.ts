import { useState, useCallback } from "react";

export function useWaModal() {
  const [msg, setMsg] = useState<string | null>(null);

  const openModal = useCallback((message: string) => setMsg(message), []);
  const closeModal = useCallback(() => setMsg(null), []);

  return { msg, openModal, closeModal };
}
