import { useEffect, useState } from "react";

/** Roteador mínimo: "/" é a página inicial e "/imovel/<id>" é a página do imóvel. */
export function usePath(): string {
  const [path, setPath] = useState(() => window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  return path;
}

export function navigate(to: string) {
  if (to === window.location.pathname + window.location.hash) return;
  window.history.pushState({}, "", to);
  window.dispatchEvent(new PopStateEvent("popstate"));
  const hash = to.includes("#") ? to.slice(to.indexOf("#") + 1) : "";
  requestAnimationFrame(() => {
    if (hash) document.getElementById(hash)?.scrollIntoView();
    else window.scrollTo(0, 0);
  });
}

/** Clique em link interno sem recarregar a página (Ctrl/Cmd + clique continua abrindo em nova aba). */
export function onInternalLinkClick(e: React.MouseEvent<HTMLAnchorElement>) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const href = e.currentTarget.getAttribute("href");
  if (!href || !href.startsWith("/")) return;
  e.preventDefault();
  navigate(href);
}

export function propertyPath(id: string) {
  return `/imovel/${id}`;
}
