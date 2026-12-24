import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { StarterPackEmbed } from "../components/starter-pack-embed";
import { buildPageMetadata } from "../lib/seo";

export const metadata = buildPageMetadata({
  title: "Starter Pack | Bodyjunkies",
  description:
    "Get started with the £49 Starter Pack at Bodyjunkies: 10 days of unlimited training sessions, brand new boxing gloves and wraps to keep, and a personalised Boxing Induction first.",
  path: "/starter-pack",
});

export default function StarterPackPage() {
  return (
    <main className="min-h-screen bg-[#221E3A] pb-nav-offset">
      <div className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.12em] text-white/80 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            Get Started
          </p>
          <h1 className="mt-2 text-3xl font-black uppercase leading-tight text-white sm:text-4xl">
            Starter Pack £49
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/80 sm:text-base">
            For anyone with no boxing experience. Your personalised Boxing
            Induction comes first, then 10 days of unlimited training sessions,
            with brand new boxing gloves and wraps to keep. Complete checkout
            below.
          </p>
          <p className="mt-2 max-w-2xl text-xs uppercase tracking-[0.16em] text-white/65">
            Once complete, your confirmation arrives immediately by email.
          </p>
        </div>
        <section
          aria-labelledby="starter-pack-included"
          className="mb-5 rounded-2xl border border-white/15 bg-white/[0.03] p-5 sm:p-6"
        >
          <h2
            id="starter-pack-included"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70"
          >
            What&apos;s Included
          </h2>
          <ul className="mt-3 grid gap-2 text-sm text-white/85 sm:grid-cols-2 sm:text-base">
            <li>
              10 days of unlimited training sessions (our small group
              sessions). Day 1 is the day after your induction, and access
              stops at the end of day 10
            </li>
            <li>
              Brand new boxing gloves and wraps, yours to keep. You get them at
              your induction
            </li>
            <li>
              A personalised Boxing Induction (45 minutes) with a coach. This
              comes first, before your 10 days start
            </li>
            <li>
              Money-back guarantee: if the studio isn&apos;t for you, tell your
              coach at your induction and get your full £49 back
            </li>
          </ul>
          <p className="mt-4 text-sm text-white/85 sm:text-base">
            <span className="font-bold text-white">Worth £140 in total:</span>{" "}
            gloves and wraps £45, induction £30, 10 days of sessions £65.
          </p>
        </section>
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.02] p-0">
          <StarterPackEmbed />
        </div>
        <p className="mt-3 text-xs text-white/70 sm:text-sm">
          Money-back guarantee: tell your coach during your induction or as it
          ends, hand back the gloves and keep the wraps, and you get your full
          £49 back by the end of the next day. Once the induction is over, the
          guarantee no longer applies. One Starter Pack per person.
        </p>
        <section className="mt-6 grid gap-4 sm:grid-cols-2">
          <article className="rounded-xl border border-white/15 bg-black/20 p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
              Who It&apos;s For
            </h2>
            <p className="mt-2 text-sm text-white/85 sm:text-base">
              Anyone with no boxing experience. You learn the fundamentals
              with a coach at your Boxing Induction first, then step into our
              small group sessions with your own gloves and wraps. One pack
              per person.
            </p>
          </article>
          <article className="rounded-xl border border-white/15 bg-black/20 p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
              After You Book
            </h2>
            <p className="mt-2 text-sm text-white/85 sm:text-base">
              Confirmation arrives by email immediately. Bring water and
              training gear — your gloves and wraps are waiting at the studio
              at 259 Holloway Road, Islington, one minute from Holloway Road
              tube. Coaches will brief you on arrival.
            </p>
          </article>
        </section>
      </div>
    </main>
  );
}
