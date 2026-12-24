import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PLATFORM_LABELS, type Platform } from "@/lib/platform";

interface LandingSectionsProps {
  onSelectPlatform: (platform: Platform) => void;
}

const PLATFORMS: Platform[] = ["youtube", "tiktok", "instagram", "facebook"];

export function LandingSections({ onSelectPlatform }: LandingSectionsProps) {
  const { t } = useTranslation();
  const steps = t("stepsSection.items", { returnObjects: true }) as {
    step: string;
    title: string;
    body: string;
  }[];
  const features = t("featuresSection.items", { returnObjects: true }) as {
    title: string;
    body: string;
  }[];
  const faqs = t("pages.faq.items", { returnObjects: true }) as {
    q: string;
    a: string;
  }[];

  return (
    <div className="space-y-20 pt-12 sm:space-y-24 sm:pt-16">
      {/* Numbered 3-step editorial row */}
      <section id="how-it-works" className="scroll-mt-24 border-t border-[var(--border)] pt-12">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-3xl">
            {t("stepsSection.title")}
          </h2>
          <p className="text-sm text-[var(--fg-muted)]">{t("stepsSection.subtitle")}</p>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {steps.map((item) => (
            <li key={item.step} className="border-t border-[var(--border-strong)] pt-5">
              <span className="font-display text-3xl font-semibold tabular-nums text-[var(--primary)]">
                {item.step}
              </span>
              <h3 className="mt-3 text-base font-semibold text-[var(--fg)]">{item.title}</h3>
              <p className="mt-2 max-w-[36ch] text-sm leading-relaxed text-[var(--fg-muted)]">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Compact platform list */}
      <section id="platforms" className="scroll-mt-24 border-t border-[var(--border)] pt-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-3xl">
              {t("platforms.sectionTitle")}
            </h2>
            <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-[var(--fg-muted)]">
              {t("platforms.sectionSubtitle")}
            </p>
          </div>

          <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-8">
            {PLATFORMS.map((p) => (
              <li key={p}>
                <button
                  type="button"
                  onClick={() => onSelectPlatform(p)}
                  className="focus-ring flex w-full flex-col gap-1 py-4 text-start transition-colors duration-150 hover:bg-[var(--surface-subtle)]/70 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:px-3 cursor-pointer"
                >
                  <span className="font-display text-lg font-semibold text-[var(--fg)] sm:w-36 sm:shrink-0">
                    {PLATFORM_LABELS[p]}
                  </span>
                  <span className="flex-1 text-sm text-[var(--fg-muted)]">
                    {t(`platforms.items.${p}.desc`)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Varied editorial feature grid (asymmetric hierarchy, no identical icon boxes) */}
      <section id="features" className="scroll-mt-24 border-t border-[var(--border)] pt-12">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-3xl">
          {t("featuresSection.title")}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12">
          {features[0] && (
            <div className="editorial-card flex flex-col justify-between p-6 md:col-span-7 md:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                01
              </span>
              <div className="mt-6">
                <h3 className="font-display text-xl font-semibold text-[var(--fg)] sm:text-2xl">
                  {features[0].title}
                </h3>
                <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                  {features[0].body}
                </p>
              </div>
            </div>
          )}

          {features[1] && (
            <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-subtle)] p-6 md:col-span-5 md:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                02
              </span>
              <h3 className="font-display mt-6 text-xl font-semibold text-[var(--fg)]">
                {features[1].title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                {features[1].body}
              </p>
            </div>
          )}

          {features.slice(2, 5).map((feat, idx) => (
            <div
              key={feat.title}
              className="border-t border-[var(--border-strong)] pt-5 md:col-span-4"
            >
              <h3 className="text-base font-semibold text-[var(--fg)]">{feat.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">{feat.body}</p>
              <span className="sr-only">Feature {idx + 3}</span>
            </div>
          ))}

          {features[5] && (
            <div className="flex flex-col justify-between gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-6 py-5 sm:flex-row sm:items-center md:col-span-12">
              <h3 className="font-display text-lg font-semibold text-[var(--fg)]">
                {features[5].title}
              </h3>
              <p className="text-sm text-[var(--fg-muted)]">{features[5].body}</p>
            </div>
          )}
        </div>
      </section>

      {/* Simple editorial FAQ */}
      <section id="faq" className="scroll-mt-24 border-t border-[var(--border)] pt-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-3xl">
              {t("pages.faq.title")}
            </h2>
          </div>

          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-8">
            {faqs.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="focus-ring flex cursor-pointer list-none items-center justify-between gap-4 rounded-[4px] py-1 text-base font-semibold text-[var(--fg)]">
                  <span>{item.q}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[var(--fg-muted)] transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-2.5 max-w-[60ch] pb-1 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
