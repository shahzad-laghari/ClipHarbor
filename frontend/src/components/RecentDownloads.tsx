import { ArrowUpRight, Trash2, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatBytes } from "@/lib/format";
import { PLATFORM_LABELS } from "@/lib/platform";
import type { RecentDownloadItem } from "@/lib/storage";

interface RecentDownloadsProps {
  items: RecentDownloadItem[];
  onReuseUrl: (url: string) => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
}

export function RecentDownloads({
  items,
  onReuseUrl,
  onRemove,
  onClearAll,
}: RecentDownloadsProps) {
  const { t } = useTranslation();

  return (
    <section className="surface-card rounded-2xl p-4 shadow-sm sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-base font-semibold">{t("recent.title")}</h3>
        {items.length > 0 && (
          <Button type="button" variant="ghost" size="sm" onClick={onClearAll}>
            <Trash2 className="h-3.5 w-3.5" />
            <span>{t("recent.clearAll")}</span>
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-[var(--fg-muted)]">{t("recent.empty")}</p>
      ) : (
        <ul className="divide-y divide-[var(--border)]">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="neutral">{PLATFORM_LABELS[item.platform]}</Badge>
                  <span className="truncate text-sm font-medium">{item.title}</span>
                </div>
                <p dir="ltr" className="mt-1 text-xs text-[var(--fg-muted)]">
                  {item.formatLabel}
                  {item.fileSizeBytes ? ` • ${formatBytes(item.fileSizeBytes)}` : ""}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => onReuseUrl(item.url)}
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  <span>{t("recent.openSource")}</span>
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={t("recent.remove")}
                  onClick={() => onRemove(item.id)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
