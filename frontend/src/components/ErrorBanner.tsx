import { AlertTriangle } from "lucide-react";
import { useTranslation } from "react-i18next";

interface ErrorBannerProps {
  code?: string;
  message: string;
}

export function ErrorBanner({ code, message }: ErrorBannerProps) {
  const { t } = useTranslation();
  const localized = code ? t(`errors.${code}`, { defaultValue: message }) : message;

  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-2xl border border-[var(--danger)]/30 bg-[var(--danger-soft)] p-4 text-sm text-[var(--danger)]"
    >
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{localized}</span>
    </div>
  );
}
