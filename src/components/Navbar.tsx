import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "../config/siteConfig";
import { onInternalLinkClick } from "../router";
import { WhatsAppIcon, InstagramIcon } from "./SocialIcons";

const navLinks = [
  { label: "Imóveis", href: "/#imoveis" },
  { label: "Monte sua busca", href: "/#busca" },
  { label: "Como funciona", href: "/#como-funciona" },
  { label: "Dúvidas", href: "/#duvidas" },
  { label: "Sobre o Vagner", href: "/#sobre" },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { brand, contact } = siteConfig;

  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    onInternalLinkClick(e);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B1E3D] text-white shadow-md shadow-black/20">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="/" onClick={go} className="flex items-center gap-3 shrink-0">
          <img src={brand.logoEmblemSrc} alt="" width={44} height={39} className="h-10 w-auto" />
          <span className="leading-tight">
            <span className="font-editorial block text-lg sm:text-xl font-semibold tracking-[0.14em]">{brand.name}</span>
            <span className="block text-[10px] tracking-[0.2em] uppercase text-[#D4AF6A]">
              {brand.roleTitle} · {brand.creci}
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={buildWhatsAppUrl(contact.defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2"
            aria-label={`WhatsApp ${contact.whatsappDisplay}`}
          >
            <WhatsAppIcon className="h-6 w-6 text-[#25D366]" />
            <span className="hidden sm:block leading-tight">
              <span className="block text-sm font-semibold">{contact.whatsappDisplay}</span>
              <span className="block text-[11px] text-white/70">WhatsApp</span>
            </span>
          </a>
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${contact.instagramHandle}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-principal"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-principal" aria-label="Menu" className="border-t border-white/10 bg-[#0B1E3D]">
          <ul className="mx-auto max-w-7xl px-4 py-2 sm:px-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={go} className="block border-b border-white/5 py-3 text-base text-white/90 hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
