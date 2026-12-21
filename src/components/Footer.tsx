import React from "react";
import { Mail } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "../config/siteConfig";
import { WhatsAppIcon, InstagramIcon } from "./SocialIcons";

export const Footer: React.FC = () => {
  const { brand, contact, footer } = siteConfig;
  return (
    <footer className="bg-[#08152C] text-white/80">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <img src={brand.logoEmblemSrc} alt="" width={56} height={49} loading="lazy" className="h-12 w-auto" />
            <div>
              <p className="font-editorial text-xl font-semibold tracking-[0.12em] text-white">{brand.name}</p>
              <p className="text-xs tracking-[0.16em] uppercase text-[#D4AF6A]">
                {brand.roleTitle} · {brand.creci}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            <a
              href={buildWhatsAppUrl(contact.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 hover:bg-white/10"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              {contact.whatsappDisplay}
            </a>
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 hover:bg-white/10"
            >
              <InstagramIcon className="h-4 w-4 text-[#D4AF6A]" />
              {contact.instagramHandle}
            </a>
            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-[#D4AF6A]" />
                {contact.email}
              </a>
            )}
          </div>
        </div>
        <div className="mt-10 space-y-2 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/55">
          <p>{footer.disclaimer}</p>
          <p>{footer.privacy}</p>
          <p>
            © {new Date().getFullYear()} {brand.shortName}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};
