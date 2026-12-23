import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

interface InfoPageProps {
  onBackHome: () => void;
}

export function FaqPage({ onBackHome }: InfoPageProps) {
  const { t } = useTranslation();
  const items = t("pages.faq.items", { returnObjects: true }) as {
    q: string;
    a: string;
  }[];

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold sm:text-3xl">{t("pages.faq.title")}</h1>
      <div className="space-y-3">
        {items.map((item) => (
          <details key={item.q} className="surface-card rounded-2xl p-4">
            <summary className="cursor-pointer list-none text-sm font-semibold sm:text-base">
              {item.q}
            </summary>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">{item.a}</p>
          </details>
        ))}
      </div>
      <Button type="button" variant="secondary" onClick={onBackHome}>
        {t("controls.backHome")}
      </Button>
    </article>
  );
}
