import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, X, Images } from "lucide-react";
import {
  siteConfig,
  buildWhatsAppUrl,
  isCampaignActive,
  formatDay,
  DevelopmentItem,
  RegionId,
} from "../config/siteConfig";
import { WhatsAppIcon } from "./SocialIcons";

type Filter = "todos" | RegionId;

/** Data atual que se renova a cada minuto e quando a aba volta a ficar visível,
 *  para uma campanha vencida sumir mesmo com a página aberta. */
function useNow(): Date {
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

function whatsappFor(item: DevelopmentItem) {
  return buildWhatsAppUrl(
    `Olá, Vagner! Vi no seu site o ${item.name} e quero saber a tabela atual e fazer uma simulação.`
  );
}

const CardMedia: React.FC<{ item: DevelopmentItem; active: boolean }> = ({ item, active }) => {
  const src = active && item.campaign?.artSrc ? item.campaign.artSrc : item.coverSrc;
  if (src) {
    const isArt = src === item.campaign?.artSrc;
    return (
      <img
        src={src}
        alt={isArt ? `Arte da campanha ${item.campaign?.name} do ${item.name}` : `Imagem ilustrativa do ${item.name}`}
        loading="lazy"
        decoding="async"
        className={`h-full w-full ${isArt ? "object-contain bg-[#0B1E3D]" : "object-cover"} transition-transform duration-500 group-hover:scale-[1.03]`}
      />
    );
  }
  return (
    <div className="flex h-full w-full flex-col justify-end bg-gradient-to-br from-[#0F2952] to-[#1B3B6F] p-6 text-white">
      <span className="text-xs tracking-[0.2em] uppercase text-[#D4AF6A]">{item.builder}</span>
      <span className="mt-3 flex flex-wrap gap-2">
        {item.programTags.map((tag) => (
          <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/90">
            {tag}
          </span>
        ))}
      </span>
      <span className="mt-3 text-xs text-white/70">Peça fotos e plantas ao Vagner</span>
    </div>
  );
};

const DevelopmentModal: React.FC<{ item: DevelopmentItem; now: Date; onClose: () => void }> = ({ item, now, onClose }) => {
  const [index, setIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const active = isCampaignActive(item.campaign, now);
  const gallery = item.gallery ?? (item.coverSrc ? [{ src: item.coverSrc, label: item.name }] : []);
  const current = gallery[index];

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (gallery.length > 1 && e.key === "ArrowRight") setIndex((i) => (i + 1) % gallery.length);
      if (gallery.length > 1 && e.key === "ArrowLeft") setIndex((i) => (i - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [gallery.length, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08152C]/80 p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white text-[#0F2952]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow hover:bg-white"
        >
          <X className="h-5 w-5" />
        </button>

        {current && (
          <figure className="relative bg-[#0B1E3D]">
            <img src={current.src} alt={current.label} className="h-[42vh] w-full object-contain" />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
              {current.label}
              {gallery.length > 1 && ` · ${index + 1}/${gallery.length}`}
            </figcaption>
            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Imagem anterior"
                  onClick={() => setIndex((i) => (i - 1 + gallery.length) % gallery.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Próxima imagem"
                  onClick={() => setIndex((i) => (i + 1) % gallery.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </figure>
        )}

        <div className="p-6 sm:p-8">
          <p className="flex items-center gap-1.5 text-xs text-[#0F2952]/70">
            <span className="font-semibold uppercase tracking-wider text-[#9A7B3C]">{item.builder}</span>
            <span aria-hidden="true">·</span>
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {item.neighborhood}
          </p>
          <h3 id="modal-titulo" className="mt-2 font-editorial text-3xl font-semibold">
            {item.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#0F2952]/80">{item.summary}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {item.programTags.map((tag) => (
              <span key={tag} className="rounded-full bg-[#EBF5FC] px-3 py-1 text-xs font-medium">
                {tag}
              </span>
            ))}
          </div>

          {item.status === "disponivel" && (
            <div className="mt-6 rounded-2xl border border-[#0F2952]/10 p-5">
              {active && item.campaign ? (
                <>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7B3C]">
                    {item.campaign.name} · válida até {formatDay(item.campaign.validUntil)}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {item.campaign.conditions.map((c, i) => (
                      <li key={i} className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                        <span>{c.label}</span>
                        <span className="tabular-nums">
                          {c.originalPrice && (
                            <span className="mr-2 text-xs text-[#0F2952]/50 line-through">{c.originalPrice}</span>
                          )}
                          <strong>{c.price}</strong>
                        </span>
                        <span className="w-full text-xs text-[#0F2952]/60">{c.detail}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="text-sm">
                  <strong>Peça a tabela atual.</strong> Os valores mudam com as campanhas das construtoras, e o Vagner
                  envia a condição que está valendo hoje.
                </p>
              )}
            </div>
          )}

          <ul className="mt-6 space-y-2 text-sm text-[#0F2952]/85">
            {item.highlights.map((h) => (
              <li key={h} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF6A]" />
                {h}
              </li>
            ))}
          </ul>

          <a
            href={
              item.status === "vendido"
                ? buildWhatsAppUrl(`Olá, Vagner! Vi que o ${item.name} está vendido. Quais opções parecidas você tem hoje?`)
                : whatsappFor(item)
            }
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[#1E9E5A] px-6 py-4 text-sm font-semibold text-white hover:bg-[#19874D]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {item.status === "vendido" ? "Ver opções parecidas" : "Pedir tabela e simulação"}
          </a>
        </div>
      </div>
    </div>
  );
};

export const DevelopmentsSection: React.FC = () => {
  const { developments } = siteConfig;
  const [filter, setFilter] = useState<Filter>("todos");
  const [selected, setSelected] = useState<DevelopmentItem | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);
  const now = useNow();

  const available = developments.items.filter((i) => i.status === "disponivel");
  const sold = developments.items.filter((i) => i.status === "vendido");
  const visible = filter === "todos" ? available : available.filter((i) => i.region === filter);

  const filters: { id: Filter; label: string }[] = [
    { id: "todos", label: `Todos (${available.length})` },
    ...(Object.keys(developments.regionLabels) as RegionId[]).map((id) => ({
      id,
      label: `${developments.regionLabels[id]} (${available.filter((i) => i.region === id).length})`,
    })),
  ];

  return (
    <section id="empreendimentos" className="scroll-mt-20 bg-[#EBF5FC] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9A7B3C]">{developments.kicker}</p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#0F2952]">{developments.title}</h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-[#0F2952]/75">{developments.subtitle}</p>
          </div>
          <div role="group" aria-label="Filtrar por região" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  filter === f.id ? "bg-[#0F2952] text-white" : "bg-white text-[#0F2952] hover:bg-white/70"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => {
            const active = isCampaignActive(item.campaign, now);
            const galleryCount = item.gallery?.length ?? 0;
            return (
              <article key={item.id} className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-[#0F2952]/10">
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="relative aspect-[4/3] w-full overflow-hidden text-left"
                  aria-label={`Ver detalhes do ${item.name}`}
                >
                  <CardMedia item={item} active={active} />
                  {galleryCount > 1 && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#0B1E3D]/85 px-3 py-1 text-[11px] text-white">
                      <Images className="h-3.5 w-3.5" aria-hidden="true" />
                      {galleryCount} imagens e plantas
                    </span>
                  )}
                </button>
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center gap-1.5 text-xs text-[#0F2952]/65">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.neighborhood}
                  </p>
                  <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-[#0F2952]">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0F2952]/75">{item.summary}</p>

                  <div className="mt-4 rounded-2xl bg-[#F8FBFF] px-4 py-3">
                    {active && item.campaign ? (
                      <>
                        <p className="text-base font-semibold text-[#0F2952] tabular-nums">{item.campaign.priceHighlight}</p>
                        <p className="text-xs text-[#0F2952]/60">
                          {item.campaign.name} · válida até {formatDay(item.campaign.validUntil)}
                        </p>
                      </>
                    ) : (
                      <p className="text-sm font-medium text-[#0F2952]">Peça a tabela atual</p>
                    )}
                  </div>

                  <div className="mt-auto flex gap-2 pt-5">
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="flex-1 rounded-full border border-[#0F2952]/20 px-4 py-3 text-sm font-medium text-[#0F2952] hover:border-[#0F2952]"
                    >
                      Ver detalhes
                    </button>
                    <a
                      href={whatsappFor(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Falar com o Vagner sobre o ${item.name}`}
                      className="inline-flex items-center justify-center rounded-full bg-[#1E9E5A] px-4 py-3 text-white hover:bg-[#19874D]"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {sold.length > 0 && (
          <div className="mt-12 rounded-3xl border border-dashed border-[#0F2952]/20 p-6">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#0F2952]/60">Já vendidos</p>
            <ul className="mt-3 flex flex-wrap gap-3">
              {sold.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="rounded-full bg-white px-4 py-2 text-sm text-[#0F2952] hover:ring-1 hover:ring-[#0F2952]/30"
                  >
                    {item.name} · {item.neighborhood} · 100% vendido
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {selected && <DevelopmentModal item={selected} now={now} onClose={closeModal} />}
    </section>
  );
};
