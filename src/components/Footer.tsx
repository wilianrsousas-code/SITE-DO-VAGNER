import React from "react";
import { Mail } from "lucide-react";
import { siteConfig, buildWhatsAppUrl, RegionId } from "../config/siteConfig";
import { onInternalLinkClick, propertyPath } from "../router";
import { WhatsAppIcon, InstagramIcon } from "./SocialIcons";

export const Footer: React.FC = () => {
  const { brand, contact, footer, developments } = siteConfig;
  const regions = Object.keys(developments.regionLabels) as RegionId[];

  return (
    <footer className="bg-[#08152C] text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        {regions.map((region) => (
          <div key={region}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF6A]">{developments.regionLabels[region]}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {developments.items
                .filter((i) => i.region === region)
                .map((i) => (
                  <li key={i.id}>
                    <a href={propertyPath(i.id)} onClick={onInternalLinkClick} className="hover:text-white">
                      {i.name}
                      {i.status === "vendido" ? " (vendido)" : ""}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF6A]">Navegação</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[
              ["Imóveis", "/#imoveis"],
              ["Monte sua busca", "/#busca"],
              ["Como funciona", "/#como-funciona"],
              ["Dúvidas", "/#duvidas"],
              ["Sobre o Vagner", "/#sobre"],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={onInternalLinkClick} className="hover:text-white">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <img src={brand.logoEmblemSrc} alt="" width={56} height={49} loading="lazy" className="h-12 w-auto" />
          <p className="mt-3 font-editorial text-xl font-semibold tracking-[0.12em] text-white">{brand.name}</p>
          <p className="text-xs tracking-[0.16em] uppercase text-[#D4AF6A]">
            {brand.roleTitle} · {brand.creci}
          </p>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            <a
              href={buildWhatsAppUrl(contact.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              {contact.whatsappDisplay}
            </a>
            <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <InstagramIcon className="h-4 w-4 text-[#D4AF6A]" />
              {contact.instagramHandle}
            </a>
            {contact.email && (
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 hover:text-white">
                <Mail className="h-4 w-4 text-[#D4AF6A]" />
                {contact.email}
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl space-y-2 px-4 py-6 text-xs leading-relaxed text-white/55 sm:px-6">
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
