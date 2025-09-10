import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";

const APP_STORE_URL = "https://apps.apple.com/app/id/6749857588";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Features />
        <HowItWorks />
        <CTA />
      </main>
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 bg-white/70 backdrop-blur border-b border-slate-200/60">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/favicon.png"
            alt="höruf"
            className="h-12 w-12 rounded"
            width={48}
            height={48}
          />
          <span className="font-semibold text-slate-900 text-lg">höruf</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-600">
          <a href="#features" className="hover:text-slate-900">
            Features
          </a>
          <a href="#how" className="hover:text-slate-900">
            How it works
          </a>
          <Link href="/privacy" className="hover:text-slate-900">
            Privacy
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10" />
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 shadow-sm">
            <Icon name="zap" className="h-3.5 w-3.5" /> Session-based app limits
            for iPhone
          </p>
          <h1 className="mt-4 text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.05]">
            Stay in flow. Then take a break.
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            höruf gives you session-based limits with smart cooldowns powered by
            Apple&apos;s Screen Time APIs. Start a session when you first open
            an app, get gentle reminders, then enjoy a break.
          </p>
          <div className="mt-8 flex gap-3">
            <a href={APP_STORE_URL} aria-label="Download on the App Store">
              <Image
                src="/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg"
                alt="Download on the App Store"
                className="h-12 w-auto"
                height={24}
                width={200}
              />
            </a>
            <Link
              href="#how"
              className="h-12 inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 font-medium text-slate-700 hover:bg-slate-50"
            >
              See how it works
            </Link>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            No accounts. No tracking. Works on-device.
          </p>
        </div>
        <div className="relative">
          <DevicePreview />
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid md:grid-cols-3 gap-6">
        <FeatureCard
          title="Session-based limits"
          body="Set how long you can use selected apps per session (default 5 minutes). A session only starts when you actually open the app."
          icon={<Icon name="clock" className="h-6 w-6 text-slate-900" />}
        />
        <FeatureCard
          title="Smart cooldowns"
          body="After hitting your limit, apps are shielded for a cooldown (default 15 minutes). Optionally randomize to avoid habits."
          icon={<Icon name="snow" className="h-6 w-6 text-slate-900" />}
        />
        <FeatureCard
          title="On-device & private"
          body="Uses Apple's FamilyControls, DeviceActivity and ManagedSettings. No accounts, no analytics, no ads—your settings stay on your device."
          icon={<Icon name="shield" className="h-6 w-6 text-slate-900" />}
        />
        <FeatureCard
          title="Pick what to manage"
          body="Select individual apps, categories or web domains to include in sessions and cooldowns."
          icon={<Icon name="apps" className="h-6 w-6 text-slate-900" />}
        />
        <FeatureCard
          title="Gentle reminders"
          body="Optional notifications let you know when one minute remains in your session before shielding starts."
          icon={<Icon name="bell" className="h-6 w-6 text-slate-900" />}
        />
        <FeatureCard
          title="Resilient by design"
          body="Session and cooldown state persists across relaunches and device reboots."
          icon={<Icon name="persistence" className="h-6 w-6 text-slate-900" />}
        />
      </div>
    </section>
  );
}

function FeatureCard({
  title,
  body,
  icon,
}: {
  title: string;
  body: string;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-elevated">
      <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-slate-50 border border-slate-200">
        {icon}
      </div>
      <h3 className="mt-3 font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-slate-600 text-sm leading-relaxed">{body}</p>
    </div>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-6 py-16">
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 md:p-10 shadow-elevated">
        <h2 className="text-2xl md:text-3xl font-semibold">How it works</h2>
        <ol className="mt-6 grid md:grid-cols-3 gap-6 text-slate-100">
          <li className="rounded-xl bg-white/5 p-5">
            <p className="text-sm font-semibold">1) Start when you start</p>
            <p className="mt-1 text-sm/6 text-slate-200">
              höruf listens for the first time you open a selected app and
              starts a session window right then.
            </p>
          </li>
          <li className="rounded-xl bg-white/5 p-5">
            <p className="text-sm font-semibold">2) Track session time</p>
            <p className="mt-1 text-sm/6 text-slate-200">
              It counts actual foreground use within that window until your
              limit is reached.
            </p>
          </li>
          <li className="rounded-xl bg-white/5 p-5">
            <p className="text-sm font-semibold">3) Enforce a cooldown</p>
            <p className="mt-1 text-sm/6 text-slate-200">
              When you hit the limit, selected apps are shielded for your
              cooldown. A new session can only begin after it ends.
            </p>
          </li>
        </ol>
        <p className="mt-6 text-sm text-slate-300">
          Built with Apple&apos;s FamilyControls, DeviceActivity, and
          ManagedSettings frameworks. No workarounds or private APIs.
        </p>
      </div>
    </section>
  );
}

function DevicePreview() {
  return (
    <div className="mx-auto w-full max-w-md">
      <div className="relative mx-auto aspect-[9/19] w-80 rounded-[42px] border-[10px] border-slate-900 bg-white shadow-elevated">
        {/* Notch */}
        <div className="absolute left-1/2 top-0 z-10 h-5 w-36 -translate-x-1/2 -translate-y-1/2 rounded-b-2xl bg-slate-900" />
        {/* Screen mock */}
        <div className="absolute inset-0 m-[8px] rounded-[32px] overflow-hidden">
          <div className="h-full w-full bg-gradient-to-br from-sky-50 to-indigo-50 p-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Icon name="clock" className="h-4 w-4" /> Session limit: 5 min
              </div>
              <div className="mt-3 h-2 w-full rounded-full bg-slate-100">
                <div className="h-2 w-2/3 rounded-full bg-blue-500" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-slate-200 p-3">
                  <div className="text-xs text-slate-500">Cooldown</div>
                  <div className="mt-1 text-sm font-medium text-slate-800">
                    15 min
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 p-3">
                  <div className="text-xs text-slate-500">Selection</div>
                  <div className="mt-1 text-sm font-medium text-slate-800">
                    Apps • Domains
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Icon name="bell" className="h-4 w-4" /> 1-minute reminder
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Sends a local notification before shielding starts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm text-center">
        <h3 className="text-xl font-semibold text-slate-900">
          Ready to take better breaks?
        </h3>
        <p className="mt-2 text-slate-600">
          Download höruf and start using session-based limits today.
        </p>
        <div className="mt-6">
          <a href={APP_STORE_URL} aria-label="Download on the App Store">
            <Image
              src="/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg"
              alt="Download on the App Store"
              className="h-12 w-auto mx-auto"
              height={24}
              width={200}
            />
          </a>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Works on iPhone with Screen Time enabled.
        </p>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white/70">
      <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col md:flex-row gap-4 items-center justify-between text-sm text-slate-600">
        <div>© {new Date().getFullYear()} höruf</div>
        <div className="flex gap-6">
          <Link href="/privacy" className="hover:text-slate-900">
            Privacy Policy
          </Link>
          <a
            href={"https://apps.apple.com/"}
            target="_blank"
            className="hover:text-slate-900"
          >
            App Store
          </a>
        </div>
      </div>
    </footer>
  );
}
