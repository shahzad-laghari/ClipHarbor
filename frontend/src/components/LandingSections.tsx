import {
  ChevronDown,
  ClipboardCopy,
  Download,
  Gauge,
  Globe2,
  Layers,
  Lock,
  Sparkles,
  Zap,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { PLATFORM_LABELS, type Platform } from "@/lib/platform";
import { PlatformIcon } from "./PlatformIcon";

interface LandingSectionsProps {
  onSelectPlatform: (platform: Platform) => void;
}

const FEATURE_ICONS = [Layers, Sparkles, Lock, Zap, Gauge, Globe2];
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
    <div className="space-y-16 pt-6 sm:space-y-20 sm:pt-10">
      {/* 3-Step Guide */}
      <section id="how-it-works" className="scroll-mt-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            {t("stepsSection.eyebrow")}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            {t("stepsSection.title")}
          </h2>
          <p className="mt-2 text-sm text-[var(--fg-muted)] sm:text-base">
            {t("stepsSection.subtitle")}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {steps.map((item, idx) => {
            const StepIcon = idx === 0 ? ClipboardCopy : idx === 1 ? Layers : Download;
            return (
              <div
                key={item.step}
                className="surface-card rounded-2xl p-6 transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <StepIcon className="h-5 w-5" />
                  </span>
                  <span className="text-2xl font-extrabold tabular-nums text-[var(--border-strong)]">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[var(--fg)]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Supported Platforms */}
      <section id="platforms" className="scroll-mt-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t("platforms.sectionTitle")}
          </h2>
          <p className="mt-2 text-sm text-[var(--fg-muted)] sm:text-base">
            {t("platforms.sectionSubtitle")}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORMS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onSelectPlatform(p)}
              className="surface-card focus-ring group flex flex-col items-start rounded-2xl p-5 text-start transition-all hover:border-[var(--accent)]/50 hover:shadow-md cursor-pointer"
            >
              <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-subtle)] transition-transform group-hover:scale-105">
                <PlatformIcon platform={p} className="h-6 w-6" />
              </span>
              <h3 className="text-base font-bold text-[var(--fg)]">
                {PLATFORM_LABELS[p]}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
                {t(`platforms.items.${p}.desc`)}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            {t("featuresSection.eyebrow")}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            {t("featuresSection.title")}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feat, idx) => {
            const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            return (
              <div key={feat.title} className="surface-card rounded-2xl p-5">
                <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <h3 className="text-sm font-bold text-[var(--fg)] sm:text-base">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
                  {feat.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="mx-auto max-w-3xl scroll-mt-24">
        <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
          {t("pages.faq.title")}
        </h2>
        <div className="mt-6 space-y-2.5">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="surface-card group rounded-2xl p-4 transition-colors open:border-[var(--accent)]/40 sm:p-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-[var(--fg)] sm:text-base">
                <span>{item.q}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-[var(--fg-muted)] transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
