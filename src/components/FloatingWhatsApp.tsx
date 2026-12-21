import React from "react";
import { siteConfig, buildWhatsAppUrl } from "../config/siteConfig";
import { WhatsAppIcon } from "./SocialIcons";

/** Botão fixo de WhatsApp no canto da tela (some atrás do modal). */
export const FloatingWhatsApp: React.FC = () => (
  <a
    href={buildWhatsAppUrl(siteConfig.contact.defaultWhatsappMessage)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Falar com o Vagner no WhatsApp"
    className="fixed bottom-5 right-5 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1E9E5A] text-white shadow-lg shadow-black/25 hover:bg-[#19874D]"
  >
    <WhatsAppIcon className="h-7 w-7" />
  </a>
);
