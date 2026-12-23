import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

interface InfoPageProps {
  onBackHome: () => void;
}

export function HowToUsePage({ onBackHome }: InfoPageProps) {
  const { t } = useTranslation();
  const steps = t("pages.howToUse.steps", { returnObjects: true }) as {
    title: string;
    body: string;
  }[];

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold sm:text-3xl">{t("pages.howToUse.title")}</h1>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {steps.map((step) => (
          <div key={step.title} className="surface-card rounded-2xl p-5">
            <h2 className="text-base font-semibold">{step.title}</h2>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">{step.body}</p>
          </div>
        ))}
      </div>
      <Button type="button" variant="secondary" onClick={onBackHome}>
        {t("controls.backHome")}
      </Button>
    </article>
  );
}
