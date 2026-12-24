import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buildPageMetadata } from "../lib/seo";
import { siteConfig } from "../lib/site";

export const metadata = buildPageMetadata({
  title: "FAQ | Bodyjunkies",
  description:
    "Answers to common questions about beginner suitability, equipment, session format, bookings, and cancellations at Bodyjunkies.",
  path: "/faq",
});

const faqs = [
  {
    q: "Is Bodyjunkies suitable for complete beginners?",
    a: "Yes. If you are new, start with the Starter Pack. Coaches break down fundamentals and keep standards high without throwing you in at the deep end.",
  },
  {
    q: "Do I need my own gloves?",
    a: "No for your first phase. The Starter Pack includes gloves and the Boxing Induction so you can start properly with your own kit.",
  },
  {
    q: "What if my fitness level is low right now?",
    a: "You can still start. Sessions are coached with options and progression while keeping intensity and accountability in the room.",
  },
  {
    q: "Can I train if I have an injury or limitation?",
    a: "Tell your coach before class and train within safe limits. We can adapt drills where possible, but always follow medical advice first.",
  },
  {
    q: "How do bookings and cancellations work?",
    a: "Bookings and cancellation windows are managed in Momence. Final terms are shown at checkout and in your booking account.",
  },
  {
    q: "What should I bring to class?",
    a: "Bring water, comfortable training clothes, and your wraps/gloves if you already have them. Arrive early for your first session.",
  },
  {
    q: "What are the session times?",
    a: "We run sessions Monday to Sunday. Check the live schedule on Momence for exact times and availability. Early morning, lunchtime, and evening slots are available on weekdays.",
  },
  {
    q: "Where is Bodyjunkies located?",
    a: "We are at 259 Holloway Road, Islington, London N7 8HG. The studio is a 1-minute walk from Holloway Road tube station.",
  },
  {
    q: "What does the Starter Pack include?",
    a: "The Starter Pack is £49 and is for anyone with no boxing experience. You get 10 days of unlimited training sessions, which are our small group sessions, and brand new boxing gloves and wraps to keep. A personalised 45-minute Boxing Induction with a coach comes first, and day 1 of your 10 days is the day after it. Access stops at the end of day 10. If the studio isn't for you, tell your coach during your induction or as it ends, hand back the gloves and keep the wraps, and you get your full £49 back by the end of the next day. Once the induction is over, the guarantee no longer applies. One Starter Pack per person.",
  },
  {
    q: "Do you offer personal training?",
    a: "Yes. We offer 1:1 personal training sessions for boxing, conditioning, and tailored coaching. You can book directly or fill in the lead form so we can match you with the right coach.",
  },
  {
    q: "Is there a membership option?",
    a: "Yes. We offer monthly memberships including B-Unlimited for unlimited classes, B-12 for 12 credits, and B-8 for 8 credits. Every membership includes the Fittest Pro app, with your workout plan, nutrition plan, progress tracking and direct contact with your coach between sessions.",
  },
  {
    q: "What is the Fittest app?",
    a: "Fittest is the coaching app we've partnered with, included with every monthly membership. It connects you with your Bodyjunkies coach between sessions: share your health and training data from your watch, follow your workout and nutrition plans, track your progress, and see your heart rate live on the studio screens during class.",
  },
  {
    q: "Do I need to buy a heart-rate belt for Fittest?",
    a: "No. Fittest works with the watch or tracker you already own, including Apple Watch, Garmin, WHOOP, Polar, Fitbit, Amazfit and Android watches, as well as most Bluetooth heart-rate straps.",
  },
  {
    q: "Can I try a single session before committing?",
    a: "Yes. If you already have your own gloves, you can book a Taster Session for £15 to experience a full class with no commitment.",
  },
];

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: `${siteConfig.url}/faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-[#221E3A] pb-nav-offset">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.12em] text-white/80 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>

        <section className="rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            FAQ
          </p>
          <h1 className="mt-3 text-3xl font-black uppercase text-white sm:text-4xl">
            Quick Answers Before You Book
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-white/80 sm:text-base">
            Everything you need to know before stepping in.
          </p>

          <div className="mt-6 space-y-3">
            {faqs.map((item) => (
              <article
                key={item.q}
                className="rounded-xl border border-white/15 bg-black/20 p-4"
              >
                <h2 className="text-sm font-extrabold uppercase tracking-[0.08em] text-white sm:text-base">
                  {item.q}
                </h2>
                <p className="mt-2 text-sm text-white/85 sm:text-base">{item.a}</p>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/starter-pack"
              className="inline-flex items-center justify-center rounded-full bg-[var(--bj-red)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:scale-[1.02]"
            >
              Starter Pack £49
            </Link>
            <a
              href="/schedule"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:scale-[1.02]"
            >
              View Schedule
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
