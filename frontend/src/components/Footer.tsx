import { Anchor } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PLATFORM_LABELS, type Platform } from "@/lib/platform";
import type { PageRoute } from "./Header";

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onSelectPlatform: (platform: Platform) => void;
}

const PLATFORMS: Platform[] = ["youtube", "tiktok", "instagram", "facebook"];

export function Footer({ onNavigate, onSelectPlatform }: FooterProps) {
  const { t } = useTranslation();

  return (
    <footer className="mt-16 border-t border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="brand-gradient flex h-8 w-8 items-center justify-center rounded-lg text-white">
              <Anchor className="h-4 w-4" />
            </span>
            <span className="text-base font-bold tracking-tight">{t("brand")}</span>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
            {t("footer.about")}
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
            {t("footer.platformsHeading")}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-[var(--fg-muted)]">
            {PLATFORMS.map((p) => (
              <li key={p}>
                <button
                  type="button"
                  onClick={() => onSelectPlatform(p)}
                  className="focus-ring rounded hover:text-[var(--fg)] cursor-pointer"
                >
                  {PLATFORM_LABELS[p]}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
            {t("footer.resourcesHeading")}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-[var(--fg-muted)]">
            {(["how-to-use", "faq", "terms", "privacy"] as PageRoute[]).map((route) => {
              const key = route === "how-to-use" ? "nav.howToUse" : `nav.${route}`;
              return (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(route)}
                    className="focus-ring rounded hover:text-[var(--fg)] cursor-pointer"
                  >
                    {t(key)}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--border)] px-4 py-4 text-center text-xs text-[var(--fg-muted)] sm:px-6">
        {t("footer.disclaimer")}
      </div>
    </footer>
  );
}
