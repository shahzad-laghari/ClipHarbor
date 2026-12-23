import { Anchor, Languages, Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { PLATFORM_LABELS, type Platform } from "@/lib/platform";
import { cn } from "@/lib/utils";
import { PlatformIcon } from "./PlatformIcon";

export type PageRoute = "home" | "how-to-use" | "faq" | "terms" | "privacy";

interface HeaderProps {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onSelectPlatform: (platform: Platform) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onToggleLanguage: () => void;
}

const PLATFORMS: Platform[] = ["youtube", "tiktok", "instagram", "facebook"];

export function Header({
  route,
  onNavigate,
  onSelectPlatform,
  theme,
  onToggleTheme,
  onToggleLanguage,
}: HeaderProps) {
  const { t } = useTranslation();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-lg">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="focus-ring flex min-w-0 shrink-0 items-center gap-2 rounded-xl text-start cursor-pointer"
        >
          <span className="brand-gradient flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-sm">
            <Anchor className="h-4.5 w-4.5" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-bold tracking-tight sm:text-base">
              {t("brand")}
            </span>
            <span className="hidden text-[11px] font-medium text-[var(--fg-muted)] sm:block">
              {t("tagline")}
            </span>
          </span>
        </button>

        <nav aria-label="Platforms" className="hidden items-center gap-0.5 lg:flex">
          {PLATFORMS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onSelectPlatform(p)}
              className="focus-ring inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)] cursor-pointer"
            >
              <PlatformIcon platform={p} className="h-3.5 w-3.5" />
              <span>{PLATFORM_LABELS[p]}</span>
            </button>
          ))}
          <span className="mx-1.5 h-4 w-px bg-[var(--border)]" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onNavigate("how-to-use")}
            className={cn(
              "focus-ring rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              route === "how-to-use"
                ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                : "text-[var(--fg-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]",
            )}
          >
            {t("nav.howToUse")}
          </button>
          <button
            type="button"
            onClick={() => onNavigate("faq")}
            className={cn(
              "focus-ring rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              route === "faq"
                ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                : "text-[var(--fg-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]",
            )}
          >
            {t("nav.faq")}
          </button>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onToggleLanguage}
            aria-label={t("controls.language")}
            className="h-8.5 px-2.5 text-xs"
          >
            <Languages className="h-3.5 w-3.5" />
            <span>{t("controls.language")}</span>
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="icon"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? t("controls.lightMode") : t("controls.darkMode")}
            className="h-8.5 w-8.5"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Compact single-row mobile/tablet nav */}
      <nav
        aria-label="Mobile navigation"
        className="flex w-full items-center gap-1 overflow-x-auto border-t border-[var(--border)] px-3 py-1.5 lg:hidden"
        style={{ scrollbarWidth: "none" }}
      >
        {(["home", "how-to-use", "faq", "terms", "privacy"] as PageRoute[]).map((item) => {
          const labelKey =
            item === "how-to-use" ? "nav.howToUse" : `nav.${item}`;
          return (
            <button
              key={item}
              type="button"
              onClick={() => onNavigate(item)}
              className={cn(
                "focus-ring shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer",
                route === item
                  ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]",
              )}
            >
              {t(labelKey)}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
