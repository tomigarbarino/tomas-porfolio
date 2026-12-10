"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { languagePaths } from "@/i18n/routes";
import "./language-switch.css";

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  return () => { window.removeEventListener("hashchange", callback); window.removeEventListener("popstate", callback); };
}

export function LanguageSwitch({ linkToHome = false }: { linkToHome?: boolean }) {
  const pathname = usePathname();
  const fragment = useSyncExternalStore(subscribe, () => window.location.hash, () => "");
  const paths = languagePaths(linkToHome ? "/" : pathname);
  const suffix = linkToHome ? "" : fragment;
  const spanish = pathname === "/es" || pathname.startsWith("/es/");
  const currentLocale = spanish ? "es" : "en";
  const labels = linkToHome
    ? { en: "Go to the English homepage", es: "Ir al inicio en español" }
    : { en: "Read this page in English", es: "Leer esta página en español" };

  return (
    <nav className="language-switch" aria-label={spanish ? "Idioma" : "Language"}>
      {(["en", "es"] as const).map(locale => (
        <a
          key={locale}
          href={`${paths[locale]}${suffix}`}
          hrefLang={locale}
          lang={locale}
          aria-current={!linkToHome && currentLocale === locale ? "page" : undefined}
          aria-label={labels[locale]}
        >
          {locale.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
