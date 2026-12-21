import React from "react";
import { siteConfig, buildWhatsAppUrl } from "../config/siteConfig";
import { WhatsAppIcon } from "./SocialIcons";

export const FinalCtaSection: React.FC = () => {
  const { finalCta, contact } = siteConfig;
  return (
    <section id="contato" className="scroll-mt-20 bg-[#0B1E3D] py-20 text-white">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-balance">{finalCta.headline}</h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-white/80">{finalCta.description}</p>
        <a
          href={buildWhatsAppUrl(contact.defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#1E9E5A] px-8 py-4 text-sm font-semibold hover:bg-[#19874D]"
        >
          <WhatsAppIcon className="h-5 w-5" />
          {finalCta.buttonLabel}
        </a>
        <p className="mt-4 text-sm text-white/60">{contact.whatsappDisplay}</p>
      </div>
    </section>
  );
};
