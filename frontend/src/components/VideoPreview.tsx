import { Clock, User, Zap } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import type { VideoInfoResponse } from "@/lib/api";
import { formatDuration, formatElapsed } from "@/lib/format";
import { PLATFORM_LABELS } from "@/lib/platform";
import { PlatformIcon } from "./PlatformIcon";

interface VideoPreviewProps {
  info: VideoInfoResponse;
}

export function VideoPreview({ info }: VideoPreviewProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
      {info.thumbnail_url ? (
        <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] md:w-72">
          <img
            src={info.thumbnail_url}
            alt={info.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          {info.duration_seconds != null && (
            <span
              dir="ltr"
              className="absolute bottom-2 end-2 rounded-lg bg-slate-950/80 px-2 py-0.5 text-xs font-semibold text-white backdrop-blur-xs"
            >
              {formatDuration(info.duration_seconds)}
            </span>
          )}
        </div>
      ) : (
        <div className="flex aspect-video w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] text-sm font-medium text-[var(--fg-muted)] md:w-72">
          <PlatformIcon platform={info.platform} className="h-5 w-5" />
          <span>{PLATFORM_LABELS[info.platform]}</span>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="accent" className="gap-1.5 px-2.5 py-1">
            <PlatformIcon platform={info.platform} className="h-3.5 w-3.5" />
            <span>{PLATFORM_LABELS[info.platform]}</span>
          </Badge>
          {info.cached ? (
            <Badge tone="success" className="py-1">
              <Zap className="h-3 w-3" />
              <span>{t("preview.cached")}</span>
            </Badge>
          ) : (
            info.extract_ms > 0 && (
              <span className="text-xs font-medium text-[var(--fg-muted)]">
                {t("preview.extractedIn")}: {formatElapsed(info.extract_ms)}
              </span>
            )
          )}
        </div>

        <h2 className="line-clamp-2 text-lg font-bold leading-snug text-[var(--fg)] sm:text-xl">
          {info.title}
        </h2>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-medium text-[var(--fg-muted)] sm:text-sm">
          {info.uploader && (
            <span className="inline-flex min-w-0 items-center gap-1.5">
              <User className="h-4 w-4 shrink-0" />
              <span className="truncate">{info.uploader}</span>
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 shrink-0" />
            <span dir="ltr" className="tabular-nums">
              {formatDuration(info.duration_seconds)}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
