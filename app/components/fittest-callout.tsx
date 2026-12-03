import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  FITTEST_BENEFITS,
  FITTEST_HEADLINE,
  FITTEST_LEARN_MORE_LABEL,
  FITTEST_PATH,
} from "../lib/fittest";

type FittestLearnMoreLinkProps = {
  variant?: "primary" | "secondary";
  className?: string;
};

// The label is a full sentence, so on phones it wraps inside a rounded block
// rather than a pill.
export function FittestLearnMoreLink({
  variant = "secondary",
  className = "",
}: FittestLearnMoreLinkProps) {
  const tone =
    variant === "primary"
      ? "bg-[var(--bj-red)] hover:bg-[var(--bj-red)]/90"
      : "border border-white/35 bg-white/10 hover:bg-white/15";

  return (
    <Link
      href={FITTEST_PATH}
      className={`group inline-flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-3.5 text-left text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99] sm:w-fit sm:rounded-full sm:px-6 ${tone} ${className}`}
    >
      <span>{FITTEST_LEARN_MORE_LABEL}</span>
      <ArrowRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        aria-hidden
      />
    </Link>
  );
}

// The plans and the coach connection lead; /fittest lists everything.
const HOME_BENEFITS = FITTEST_BENEFITS.slice(0, 4);

export function FittestCallout() {
  return (
    <section
      id="fittest"
      aria-labelledby="fittest-callout-heading"
      className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_90%_at_0%_0%,rgba(246,149,35,0.16)_0%,rgba(246,149,35,0)_60%)]"
        />
        {/* Phones: copy, benefits, then the link. Desktop: copy and link on
            the left, benefits on the right. */}
        <div className="relative grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-x-10">
          <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Included With Every Membership
            </p>
            <h2
              id="fittest-callout-heading"
              className="mt-3 text-balance text-3xl font-black uppercase text-white sm:text-4xl"
            >
              {FITTEST_HEADLINE}
            </h2>
            <p className="mt-4 max-w-xl text-sm text-white/80 sm:text-base">
              We&apos;ve partnered with{" "}
              <span className="font-bold text-white">Fittest</span> so you and
              your Bodyjunkies coach can work towards your goals together. Your
              training and nutrition plans, the health data from your watch and
              your progress all sit in one app, so your coach sees the full
              picture and can adjust your plan as you go.
            </p>
          </div>

          <ul className="divide-y divide-white/10 sm:grid sm:grid-cols-2 sm:gap-3 sm:divide-y-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            {HOME_BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <li
                  key={benefit.title}
                  className="flex gap-3 py-3 sm:rounded-xl sm:border sm:border-white/15 sm:bg-black/20 sm:p-4"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15">
                    <Icon className="h-4 w-4 text-white" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-sm font-extrabold uppercase tracking-[0.06em] text-white">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-sm text-white/75">
                      {benefit.summary}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <FittestLearnMoreLink variant="primary" />
          </div>
        </div>
      </div>
    </section>
  );
}
