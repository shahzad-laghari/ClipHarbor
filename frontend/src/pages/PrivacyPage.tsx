import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

interface InfoPageProps {
  onBackHome: () => void;
}

export function PrivacyPage({ onBackHome }: InfoPageProps) {
  const { t } = useTranslation();
  const paragraphs = t("pages.privacy.paragraphs", { returnObjects: true }) as string[];

  return (
    <article className="surface-card mx-auto max-w-3xl space-y-4 rounded-2xl p-6">
      <h1 className="text-2xl font-bold sm:text-3xl">{t("pages.privacy.title")}</h1>
      {paragraphs.map((p) => (
        <p key={p} className="text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
          {p}
        </p>
      ))}
      <div className="pt-2">
        <Button type="button" variant="secondary" onClick={onBackHome}>
          {t("controls.backHome")}
        </Button>
      </div>
    </article>
  );
}
