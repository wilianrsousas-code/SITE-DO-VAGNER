import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "../config/siteConfig";
import { WhatsAppIcon } from "./SocialIcons";

const navLinks = [
  { label: "Monte sua busca", href: "#busca" },
  { label: "Empreendimentos", href: "#empreendimentos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Dúvidas", href: "#duvidas" },
  { label: "Sobre", href: "#sobre" },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappHref = buildWhatsAppUrl(siteConfig.contact.defaultWhatsappMessage);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[#0B1E3D] text-white transition-shadow ${
        scrolled ? "shadow-lg shadow-black/20" : ""
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3 sm:px-8">
        <a href="#inicio" className="flex items-center gap-3 shrink-0">
          <img
            src={siteConfig.brand.logoEmblemSrc}
            alt=""
            width={40}
            height={35}
            className="h-9 w-auto"
          />
          <span className="leading-tight">
            <span className="block font-editorial text-lg font-semibold tracking-[0.14em]">
              {siteConfig.brand.name}
            </span>
            <span className="block text-[10px] tracking-[0.2em] text-[#D4AF6A] uppercase">
              {siteConfig.brand.creci}
            </span>
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-6 text-sm text-white/80">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#1E9E5A] px-4 py-2 text-sm font-semibold hover:bg-[#19874D] transition-colors"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navegação" className="border-t border-white/10 px-5 pb-6 pt-2 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-base text-white/90 border-b border-white/5"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
