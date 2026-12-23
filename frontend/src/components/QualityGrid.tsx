import { Download, Film, Loader2, Music, Sparkles } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { FormatOption, MediaKind } from "@/lib/api";
import { formatBytes } from "@/lib/format";
import { cn } from "@/lib/utils";

interface QualityGridProps {
  formats: FormatOption[];
  selectedFormatId: string;
  onSelectFormat: (id: string) => void;
  onDownloadFormat: (id: string) => void;
  isStarting: boolean;
}

function qualityTitle(fmt: FormatOption): string {
  if (fmt.kind === "audio") {
    return `${fmt.container.toUpperCase()}${fmt.abr_kbps ? ` • ${fmt.abr_kbps} kbps` : ""}`;
  }
  const isVertical = Boolean(fmt.width && fmt.height && fmt.height > fmt.width);
  const tier = isVertical && fmt.width ? fmt.width : fmt.height;
  if (!tier) return "Best";
  if (tier >= 2160) return isVertical ? "4K Vertical" : "4K (2160p)";
  if (tier >= 1440) return isVertical ? "2K Vertical" : "2K (1440p)";
  return `${tier}p${isVertical ? " Vertical" : ""}`;
}

export function QualityGrid({
  formats,
  selectedFormatId,
  onSelectFormat,
  onDownloadFormat,
  isStarting,
}: QualityGridProps) {
  const { t } = useTranslation();
  const [tab, setTab] = useState<MediaKind>("video");

  const videoFormats = formats.filter((f) => f.kind === "video");
  const audioFormats = formats.filter((f) => f.kind === "audio");
  const visible = tab === "video" ? videoFormats : audioFormats;

  return (
    <div className="mt-6 border-t border-[var(--border)] pt-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-[var(--fg)] sm:text-base">
          {t("formats.title")}
        </h3>

        <div
          role="tablist"
          aria-label={t("formats.title")}
          className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-1"
        >
          <button
            role="tab"
            type="button"
            aria-selected={tab === "video"}
            onClick={() => setTab("video")}
            className={cn(
              "focus-ring inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
              tab === "video"
                ? "bg-[var(--bg-elevated)] text-[var(--fg)] shadow-xs"
                : "text-[var(--fg-muted)] hover:text-[var(--fg)]",
            )}
          >
            <Film className="h-3.5 w-3.5" />
            <span>
              {t("formats.videoTab")} ({videoFormats.length})
            </span>
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={tab === "audio"}
            onClick={() => setTab("audio")}
            className={cn(
              "focus-ring inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
              tab === "audio"
                ? "bg-[var(--bg-elevated)] text-[var(--fg)] shadow-xs"
                : "text-[var(--fg-muted)] hover:text-[var(--fg)]",
            )}
          >
            <Music className="h-3.5 w-3.5" />
            <span>
              {t("formats.audioTab")} ({audioFormats.length})
            </span>
          </button>
        </div>
      </div>

      {/* Clean Quality Table (responsive stacked on narrow mobile) */}
      <div className="overflow-hidden rounded-xl border border-[var(--border)]">
        <div className="hidden grid-cols-12 items-center gap-3 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)] sm:grid">
          <div className="col-span-4">{t("formats.colQuality")}</div>
          <div className="col-span-3">{t("formats.colFormat")}</div>
          <div className="col-span-2">{t("formats.colSize")}</div>
          <div className="col-span-3 text-end">{t("formats.colAction")}</div>
        </div>

        <ul className="divide-y divide-[var(--border)]">
          {visible.map((fmt) => {
            const sizeText = formatBytes(fmt.filesize_bytes);
            const active = selectedFormatId === fmt.id;
            const startingThis = isStarting && active;
            const codecText =
              fmt.kind === "video"
                ? [fmt.vcodec, fmt.acodec, fmt.fps ? `${Math.round(fmt.fps)}fps` : null]
                    .filter(Boolean)
                    .join(" / ") || fmt.container.toUpperCase()
                : [fmt.acodec, fmt.abr_kbps ? `${fmt.abr_kbps} kbps` : null]
                    .filter(Boolean)
                    .join(" / ");

            return (
              <li
                key={fmt.id}
                onClick={() => onSelectFormat(fmt.id)}
                className={cn(
                  "grid grid-cols-1 items-center gap-3 px-4 py-3 transition-colors sm:grid-cols-12",
                  fmt.recommended
                    ? "bg-[var(--accent-soft)]/55"
                    : active
                      ? "bg-[var(--bg-subtle)]/70"
                      : "bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)]/50",
                )}
              >
                <div className="flex flex-wrap items-center gap-2 sm:col-span-4">
                  <span dir="ltr" className="text-sm font-bold text-[var(--fg)]">
                    {qualityTitle(fmt)}
                  </span>
                  <Badge tone="neutral">{fmt.container.toUpperCase()}</Badge>
                  {fmt.recommended && (
                    <Badge tone="accent">
                      <Sparkles className="h-3 w-3" />
                      <span>{t("formats.recommended")}</span>
                    </Badge>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--fg-secondary)] sm:col-span-3">
                  <span dir="ltr">{codecText}</span>
                  {fmt.needs_merge && (
                    <span className="rounded bg-[var(--bg-muted)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--fg-muted)]">
                      {t("formats.mergeNote")}
                    </span>
                  )}
                  {!fmt.needs_merge && fmt.needs_reencode && (
                    <span className="rounded bg-[var(--bg-muted)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--fg-muted)]">
                      {t("formats.convertNote")}
                    </span>
                  )}
                </div>

                <div dir="ltr" className="text-xs font-semibold tabular-nums text-[var(--fg)] sm:col-span-2 sm:text-sm">
                  {sizeText
                    ? `${fmt.filesize_estimated ? `~${sizeText}` : sizeText}`
                    : t("formats.sizeUnavailable")}
                </div>

                <div className="sm:col-span-3 sm:text-end">
                  <Button
                    type="button"
                    variant={fmt.recommended ? "primary" : "secondary"}
                    size="sm"
                    disabled={isStarting}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectFormat(fmt.id);
                      onDownloadFormat(fmt.id);
                    }}
                    className={cn(
                      "w-full sm:w-auto",
                      fmt.recommended && "brand-gradient border-0 text-white",
                    )}
                  >
                    {startingThis ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Download className="h-3.5 w-3.5" />
                    )}
                    <span>{startingThis ? t("formats.starting") : t("formats.downloadRow")}</span>
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
