import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays } from "lucide-react";
import { buildPageMetadata } from "../lib/seo";
import {
  BODYJUNKIES_APP_LINKS,
  FITTEST_APP_LINKS,
  FITTEST_BENEFITS,
  FITTEST_HEADLINE,
  FITTEST_SETUP_ANCHOR,
  FITTEST_WEARABLES,
  type AppStoreLinks,
} from "../lib/fittest";

export const metadata = buildPageMetadata({
  title: "Fittest App | Included With Every Membership | Bodyjunkies",
  description:
    "Every Bodyjunkies membership includes Fittest Pro. Share your training and health data with your coach, follow your workout and nutrition plans, and track your progress between sessions.",
  path: "/fittest",
  keywords: [
    "Fittest app",
    "Fittest Pro",
    "Bodyjunkies membership",
    "gym membership Islington",
    "boxing gym membership London",
  ],
});

const HERO_IMAGE =
  "/assets/Carousel/fitness-coaching-islington-small-group-sessions-bodyjunkies-05%20%281%29.webp";

const MEMBERSHIPS_PATH = "/pricing#memberships";

const howItWorks = [
  {
    title: "Join",
    copy: "Start a B-8, B-12 or B-Unlimited membership. Fittest Pro comes with it, with no separate subscription.",
  },
  {
    title: "Connect",
    copy: "Download Fittest, sign up with the email you use for Bodyjunkies, link to Bodyjunkies and connect the watch you already wear.",
  },
  {
    title: "Plan",
    copy: "Your coach sends your workout plan straight to the app, alongside a nutrition plan built around your goals.",
  },
  {
    title: "Progress",
    copy: "Your coach sees your training, recovery and progress in one place, checks in between sessions and adjusts your plan as you improve.",
  },
];

function StepNumber({ n }: { n: number }) {
  return (
    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bj-red)] text-sm font-black text-white">
      {n}
    </span>
  );
}

function StoreButtons({ links, appName }: { links: AppStoreLinks; appName: string }) {
  const stores = [
    { label: "App Store", href: links.ios },
    { label: "Google Play", href: links.android },
  ];

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {stores.map((store) => (
        <a
          key={store.label}
          href={store.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Get ${appName} on ${store.label}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:scale-[1.02] hover:bg-white/15"
        >
          {store.label}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </a>
      ))}
    </div>
  );
}

export default function FittestPage() {
  return (
    <main className="min-h-screen bg-[#221E3A] pb-nav-offset">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.12em] text-white/80 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>

        <section className="relative overflow-hidden rounded-2xl border border-white/15">
          <Image
            src={HERO_IMAGE}
            alt="Bodyjunkies coach watching members work the heavy bags"
            fill
            priority
            className="object-cover object-[30%_50%]"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.62)_55%,rgba(0,0,0,0.5)_100%)]" />
          <div className="relative z-10 p-6 sm:p-8 lg:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Bodyjunkies × Fittest
            </p>
            <h1 className="mt-3 max-w-4xl text-balance text-4xl font-black uppercase leading-[0.95] text-white sm:text-5xl">
              {FITTEST_HEADLINE}
            </h1>
            <p className="mt-4 max-w-2xl text-sm text-white/90 sm:text-base">
              Every Bodyjunkies membership includes{" "}
              <span className="font-bold text-white">Fittest Pro</span>, the app
              you and your coach share to work towards your goals.
            </p>
            <p className="mt-3 max-w-2xl text-sm text-white/90 sm:text-base">
              Your workout plan, nutrition plan, watch data, check-ins and
              progress all sit in one place, so your coach can see what&apos;s
              working and adjust your plan as you go.
            </p>
            <p className="mt-5 inline-flex rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white/90">
              Included in every membership
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={MEMBERSHIPS_PATH}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--bj-red)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:scale-[1.02]"
              >
                View Memberships
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`#${FITTEST_SETUP_ANCHOR}`}
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm transition hover:scale-[1.02]"
              >
                Members: Get Set Up
              </a>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl font-black uppercase text-white sm:text-4xl">
            You, Your Coach, One App
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((step, index) => (
              <li
                key={step.title}
                className="flex gap-4 rounded-xl border border-white/15 bg-black/20 p-4 sm:block sm:p-5"
              >
                <StepNumber n={index + 1} />
                <div>
                  <h3 className="text-base font-black uppercase text-white sm:mt-3 sm:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/85 sm:mt-2">{step.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-6 rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            What&apos;s Included
          </p>
          <h2 className="mt-3 text-3xl font-black uppercase text-white sm:text-4xl">
            Everything In One Place
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-white/80 sm:text-base">
            Fittest Pro brings your training, nutrition and progress together,
            and puts your coach in the loop on all of it.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FITTEST_BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article
                  key={benefit.title}
                  className="flex gap-4 rounded-xl border border-white/20 bg-white/5 p-4 sm:block sm:p-5"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15">
                    <Icon className="h-4 w-4 text-white" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-base font-black uppercase text-white sm:mt-3 sm:text-lg">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-sm text-white/85 sm:mt-2">
                      {benefit.detail}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id={FITTEST_SETUP_ANCHOR}
          className="mt-6 scroll-mt-24 rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            Already A Member?
          </p>
          <h2 className="mt-3 text-3xl font-black uppercase text-white sm:text-4xl">
            Get Set Up In Two Minutes
          </h2>

          <div className="mt-6 grid gap-4 lg:grid-cols-[1.7fr_1fr] lg:items-start">
            <ol className="space-y-3">
              <li className="flex gap-4 rounded-xl border border-white/15 bg-black/20 p-5">
                <StepNumber n={1} />
                <div>
                  <h3 className="text-base font-black uppercase text-white">
                    Download Fittest
                  </h3>
                  <p className="mt-1 text-sm text-white/85">
                    Search for &ldquo;Fittest&rdquo;, not &ldquo;The
                    Fittest&rdquo;, which is a different app. Or go straight
                    to the right listing:
                  </p>
                  <StoreButtons links={FITTEST_APP_LINKS} appName="Fittest" />
                </div>
              </li>
              <li className="flex gap-4 rounded-xl border border-white/15 bg-black/20 p-5">
                <StepNumber n={2} />
                <div>
                  <h3 className="text-base font-black uppercase text-white">
                    Sign Up And Link To Bodyjunkies
                  </h3>
                  <p className="mt-1 text-sm text-white/85">
                    Use the same email as your Bodyjunkies membership and link
                    your account to Bodyjunkies. Fittest Pro is already covered
                    by your membership, so skip any payment prompts in the app.
                  </p>
                </div>
              </li>
              <li className="flex gap-4 rounded-xl border border-white/15 bg-black/20 p-5">
                <StepNumber n={3} />
                <div>
                  <h3 className="text-base font-black uppercase text-white">
                    Connect Your Watch
                  </h3>
                  <p className="mt-1 text-sm text-white/85">
                    Fittest works with the wearable you already own. No
                    special belt to buy, and it syncs with Strava too.
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2" aria-label="Compatible wearables">
                    {FITTEST_WEARABLES.map((device) => (
                      <li
                        key={device}
                        className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-white/85"
                      >
                        {device}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
              <li className="flex gap-4 rounded-xl border border-white/15 bg-black/20 p-5">
                <StepNumber n={4} />
                <div>
                  <h3 className="text-base font-black uppercase text-white">
                    Get On The Screen
                  </h3>
                  <p className="mt-1 text-sm text-white/85">
                    Arrive 5–10 minutes early to your next class and a coach
                    will help you pair your device to the studio screen.
                  </p>
                </div>
              </li>
            </ol>

            <aside className="rounded-xl border border-white/15 bg-black/20 p-5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                <CalendarDays className="h-4 w-4 text-white" aria-hidden />
              </span>
              <h3 className="mt-3 text-base font-black uppercase text-white">
                Booking Classes?
              </h3>
              <p className="mt-1 text-sm text-white/85">
                Bookings, credits and your account live in the Bodyjunkies
                app. Fittest is where your plans, data and progress live.
              </p>
              <StoreButtons
                links={BODYJUNKIES_APP_LINKS}
                appName="the Bodyjunkies app"
              />
            </aside>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            Not A Member Yet?
          </p>
          <h2 className="mt-3 text-3xl font-black uppercase text-white sm:text-4xl">
            Train With A Coach In Your Corner
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-white/80 sm:text-base">
            Fittest Pro comes with every monthly membership: B-8, B-12 and
            B-Unlimited. New to boxing? Start with the Starter Pack and build
            your base first.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href={MEMBERSHIPS_PATH}
              className="inline-flex items-center justify-center rounded-full bg-[var(--bj-red)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:scale-[1.02]"
            >
              View Memberships
            </Link>
            <Link
              href="/starter-pack"
              className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:scale-[1.02]"
            >
              Starter Pack £49
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
