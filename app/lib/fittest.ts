import type { LucideIcon } from "lucide-react";
import {
  ClipboardList,
  HeartPulse,
  MessagesSquare,
  Salad,
  ScanLine,
  Trophy,
} from "lucide-react";

// Fittest (fittestapp.co.uk) is the coaching app Bodyjunkies partners with.
// Every monthly membership (B-8, B-12, B-Unlimited) includes the Pro plan.
// Shared by the homepage, /pricing and /fittest so the copy and links stay
// in one place.

export const FITTEST_PATH = "/fittest";
export const FITTEST_SETUP_ANCHOR = "get-set-up";

export const FITTEST_LEARN_MORE_LABEL =
  "Learn more about Fittest and how it works with your Bodyjunkies coach";

// Headline for the homepage block and the /fittest hero. Fittest is framed as
// a working partnership with your coach towards your goals, not just an app.
export const FITTEST_HEADLINE =
  "Your Goals, Planned And Tracked With Your Coach";

export type AppStoreLinks = { ios: string; android: string };

// Search results also show an unrelated app called "The Fittest", so link
// members straight to the right listing.
export const FITTEST_APP_LINKS: AppStoreLinks = {
  ios: "https://apps.apple.com/gb/app/fittest/id6642683042",
  android:
    "https://play.google.com/store/apps/details?id=com.blucliff.fittest&hl=en_GB",
};

// The Bodyjunkies booking app (built on Momence) handles classes, credits
// and account details. Fittest is for plans, data and progress.
export const BODYJUNKIES_APP_LINKS: AppStoreLinks = {
  ios: "https://apps.apple.com/gb/app/bodyjunkies/id6754847344",
  android:
    "https://play.google.com/store/apps/details?id=com.ribbon.bodyjunkies&hl=en_GB",
};

export const FITTEST_WEARABLES = [
  "Apple Watch",
  "Garmin",
  "WHOOP",
  "Polar",
  "Fitbit",
  "Google Pixel Watch",
  "Android watches",
  "Amazfit",
  "Myzone",
  "Bluetooth heart-rate straps",
] as const;

export type FittestBenefit = {
  title: string;
  // One line, for the homepage and pricing lists.
  summary: string;
  // Fuller copy for the /fittest page.
  detail: string;
  icon: LucideIcon;
};

// Ordered by what Jason leads with: the plans, then the coach connection.
export const FITTEST_BENEFITS: FittestBenefit[] = [
  {
    title: "Workout Plan",
    summary: "Coach-built programmes with sets, reps and demo videos.",
    detail:
      "Your coach builds your programme and sends it straight to the app, with sets, reps, load targets and exercise demo videos, so the days you're not in the studio still count.",
    icon: ClipboardList,
  },
  {
    title: "Nutrition Plan",
    summary: "Personalised meal plans, recipes and shopping lists.",
    detail:
      "Personalised meal plans, recipes and a ready-made shopping list built around your goals, plus food tracking to keep you on course.",
    icon: Salad,
  },
  {
    title: "Health Data, Shared",
    summary: "Heart rate, recovery and activity from your watch, seen by your coach.",
    detail:
      "Connect your watch and your heart rate, recovery and activity land in one place your coach can see: the full picture, not just the hour you spend with us.",
    icon: HeartPulse,
  },
  {
    title: "Coach Check-Ins",
    summary: "Direct messages and regular check-ins between sessions.",
    detail:
      "Message your coach directly, get regular check-ins between sessions, and stay connected to the Bodyjunkies community in the group chat.",
    icon: MessagesSquare,
  },
  {
    title: "Progress Tracking",
    summary: "Photo body scans and monthly measurements that show the work.",
    detail:
      "Body composition and posture scans from a single photo, tracked against your previous check-ins. Pair them with your monthly measurements in Momence to see how far you've come.",
    icon: ScanLine,
  },
  {
    title: "Live Heart Rate",
    summary: "Your effort live on the studio screen, plus monthly challenges.",
    detail:
      "See your heart-rate zone and effort live on the studio screen during class. Points are based on your effort, not your fitness level, and every activity counts. Climb the ranks and chase the monthly challenge.",
    icon: Trophy,
  },
];
