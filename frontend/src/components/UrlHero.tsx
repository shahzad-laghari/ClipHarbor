import {
  AlertCircle,
  CheckCircle2,
  ClipboardPaste,
  Download,
  Loader2,
  ShieldCheck,
  X,
} from "lucide-react";
import { useState, type RefObject } from "react";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { detectPlatform, PLATFORM_LABELS, type Platform } from "@/lib/platform";
import { cn } from "@/lib/utils";
import { PlatformIcon } from "./PlatformIcon";

interface UrlHeroProps {
  url: string;
  activePlatformHint: Platform | null;
  inputRef: RefObject<HTMLInputElement | null>;
  onUrlChange: (value: string) => void;
  onSelectPlatformHint: (platform: Platform) => void;
  onSubmit: (url: string) => void;
  isLoading: boolean;
}

const SUPPORTED: Platform[] = ["youtube", "tiktok", "instagram", "facebook"];

export function UrlHero({
  url,
  activePlatformHint,
  inputRef,
  onUrlChange,
  onSelectPlatformHint,
  onSubmit,
  isLoading,
}: UrlHeroProps) {
  const { t } = useTranslation();
  const [pasteError, setPasteError] = useState<string | null>(null);

  const detected = detectPlatform(url);
  const showUnsupported = url.trim().length > 10 && !detected;

  const placeholder = activePlatformHint
    ? t("hero.inputPlaceholderPlatform", { platform: PLATFORM_LABELS[activePlatformHint] })
    : t("hero.inputPlaceholder");

  const handlePaste = async () => {
    setPasteError(null);
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        onUrlChange(text.trim());
        inputRef.current?.focus();
      }
    } catch {
      setPasteError(t("hero.pasteError"));
      inputRef.current?.focus();
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = url.trim();
    if (!cleaned || isLoading) return;
    onSubmit(cleaned);
  };

  return (
    <section id="hero" className="mx-auto w-full max-w-3xl text-center">
      <div className="mb-4 inline-flex max-w-full items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-medium text-[var(--fg-secondary)] shadow-xs sm:text-xs">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
        <span className="truncate">{t("hero.eyebrow")}</span>
      </div>

      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-5xl sm:leading-[1.1]">
        {t("hero.titleLine1")}{" "}
        <span className="brand-text-gradient block sm:inline">
          {t("hero.titleAccent")}
        </span>
      </h1>

      <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-[var(--fg-muted)] sm:mt-4 sm:text-base">
        {t("hero.subtitle")}
      </p>

      <form
        onSubmit={handleFormSubmit}
        className="input-shell mt-6 w-full rounded-2xl p-2 sm:mt-8 sm:p-2.5"
        noValidate
      >
        <label htmlFor="video-url-input" className="sr-only">
          {t("hero.inputLabel")}
        </label>
        <div className="flex w-full min-w-0 flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex min-w-0 flex-1 items-center">
            {detected && (
              <span className="ps-2.5 shrink-0" aria-hidden="true">
                <PlatformIcon platform={detected} className="h-5 w-5" />
              </span>
            )}
            <input
              ref={inputRef}
              id="video-url-input"
              type="url"
              dir="ltr"
              value={url}
              onChange={(e) => {
                setPasteError(null);
                onUrlChange(e.target.value);
              }}
              placeholder={placeholder}
              autoComplete="off"
              spellCheck={false}
              className="focus-ring h-12 w-full min-w-0 rounded-xl bg-transparent px-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)]/75 sm:text-base"
            />
            {url && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={t("hero.clear")}
                onClick={() => {
                  setPasteError(null);
                  onUrlChange("");
                  inputRef.current?.focus();
                }}
                className="me-0.5 h-8 w-8 shrink-0"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0 sm:items-center">
            <Button
              type="button"
              variant="secondary"
              size="lg"
              onClick={handlePaste}
              className="h-11 w-full px-3 text-sm sm:h-12 sm:w-auto sm:px-4"
            >
              <ClipboardPaste className="h-4 w-4 shrink-0" />
              <span className="truncate">{t("hero.paste")}</span>
            </Button>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={!url.trim() || isLoading}
              className="brand-gradient h-11 w-full border-0 px-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 sm:h-12 sm:w-auto sm:px-6"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
              ) : (
                <Download className="h-4 w-4 shrink-0" />
              )}
              <span className="truncate">{isLoading ? t("hero.fetching") : t("hero.fetch")}</span>
            </Button>
          </div>
        </div>
      </form>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
        {detected ? (
          <Badge tone="success" className="px-3 py-1">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>
              {t("hero.detected")}: {PLATFORM_LABELS[detected]}
            </span>
          </Badge>
        ) : showUnsupported ? (
          <Badge tone="warning" className="px-3 py-1">
            <AlertCircle className="h-3.5 w-3.5" />
            <span>{t("hero.unsupportedHint")}</span>
          </Badge>
        ) : (
          SUPPORTED.map((p) => {
            const active = activePlatformHint === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => onSelectPlatformHint(p)}
                className={cn(
                  "focus-ring inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer",
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]",
                )}
              >
                <PlatformIcon platform={p} className="h-3.5 w-3.5" />
                <span>{PLATFORM_LABELS[p]}</span>
              </button>
            );
          })
        )}
      </div>

      {pasteError && (
        <p role="alert" className="mt-2.5 text-xs text-[var(--warning)]">
          {pasteError}
        </p>
      )}
    </section>
  );
}
