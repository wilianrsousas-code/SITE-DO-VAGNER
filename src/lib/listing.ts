import { useEffect, useState } from "react";
import { buildWhatsAppUrl, DevelopmentItem } from "../config/siteConfig";

/** Data atual que se renova a cada minuto e quando a aba volta a ficar visível,
 *  para uma campanha vencida sumir mesmo com a página aberta. */
export function useNow(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const tick = () => setNow(new Date());
    const id = window.setInterval(tick, 60_000);
    const onVisible = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
  return now;
}

export function photosOf(item: DevelopmentItem) {
  if (item.gallery && item.gallery.length > 0) return item.gallery;
  return item.coverSrc ? [{ src: item.coverSrc, label: item.name }] : [];
}

export const listingMessages = {
  info: (item: DevelopmentItem) =>
    item.status === "vendido"
      ? `Olá, Vagner! Vi que o ${item.name} está vendido. Quais opções parecidas você tem hoje?`
      : `Olá, Vagner! Vi no seu site o ${item.name} e quero saber a tabela atual e fazer uma simulação.`,
  visit: (item: DevelopmentItem) => `Olá, Vagner! Quero agendar uma visita para conhecer o ${item.name}.`,
  simulation: (item: DevelopmentItem) => `Olá, Vagner! Quero fazer uma simulação para o ${item.name}.`,
};

export function whatsappFor(kind: keyof typeof listingMessages, item: DevelopmentItem) {
  return buildWhatsAppUrl(listingMessages[kind](item));
}
