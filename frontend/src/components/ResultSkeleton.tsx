import { useTranslation } from "react-i18next";

export function ResultSkeleton() {
  const { t } = useTranslation();

  return (
    <div
      role="status"
      aria-label={t("preview.loading")}
      className="surface-elevated animate-fade-up overflow-hidden rounded-2xl p-4 sm:p-6"
    >
      <div className="flex flex-col gap-5 md:flex-row">
        <div className="skeleton aspect-video w-full shrink-0 rounded-xl md:w-72" />
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <div className="skeleton h-5 w-24 rounded-full" />
            <div className="skeleton h-6 w-4/5 rounded-lg" />
            <div className="skeleton h-5 w-3/5 rounded-lg" />
          </div>
          <div className="flex gap-3">
            <div className="skeleton h-4 w-28 rounded-md" />
            <div className="skeleton h-4 w-20 rounded-md" />
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-2.5 border-t border-[var(--border)] pt-5">
        <div className="flex gap-2">
          <div className="skeleton h-9 w-24 rounded-xl" />
          <div className="skeleton h-9 w-24 rounded-xl" />
        </div>
        {[1, 2, 3].map((row) => (
          <div key={row} className="skeleton h-12 w-full rounded-xl" />
        ))}
      </div>
      <span className="sr-only">{t("preview.loading")}</span>
    </div>
  );
}
