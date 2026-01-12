import Link from "next/link";

export const metadata = {
  title: "höruf — Privacy Policy",
  description: "How höruf handles your data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/" className="text-sm text-slate-600 hover:text-slate-900">
          ← Back to home
        </Link>
        <h1 className="mt-4 text-3xl font-bold text-slate-900">
          Privacy Policy
        </h1>
        <p className="mt-2 text-slate-600 text-sm">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <section className="mt-8 space-y-6 text-slate-700 leading-relaxed">
          <p>
            höruf is designed for digital wellness and privacy. It uses
            Apple&apos;s Screen Time frameworks (FamilyControls, DeviceActivity
            and ManagedSettings) to run session-based limits and cooldowns
            entirely on your device.
          </p>

          <div>
            <h2 className="font-semibold text-slate-900">What we collect</h2>
            <p className="mt-2">
              höruf does not create accounts and does not collect personal data
              for tracking or analytics. The app stores the following on your
              device:
            </p>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              <li>Management settings (session limit, cooldowns)</li>
              <li>
                Your selection of apps, categories and web domains to manage
              </li>
              <li>Runtime state (current session/cooldown timestamps)</li>
            </ul>
            <p className="mt-2 text-sm text-slate-600">
              Storage is implemented via Apple App Group UserDefaults to share
              settings between the app and its extensions.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              On-device processing
            </h2>
            <p className="mt-2">
              App activity monitoring and shielding are provided by Apple&apos;s
              Screen Time APIs. höruf does not transmit your app usage or
              selections to any server.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">Notifications</h2>
            <p className="mt-2">
              höruf may send optional local notifications (e.g., a one-minute
              remaining reminder). You can enable or disable these in the app
              settings or iOS Settings.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              Third-party service: WishKit
            </h2>
            <p className="mt-2">
              höruf includes an in-app feedback board powered by WishKit. If you
              choose to submit feedback or a feature request, the content you
              submit (and only what you submit) is sent to WishKit so we can
              view and manage it. höruf does not send any usage analytics to
              WishKit, and we do not provide personal identifiers. If you
              include contact details in your feedback, that information will be
              visible to us via WishKit.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              Third-party service: PostHog
            </h2>
            <p className="mt-2">
              höruf uses PostHog for product analytics to help us understand how
              the app is used and improve the user experience. PostHog collects
              anonymous usage data such as feature interactions and session
              information. No personal identifiers or app usage details from
              Screen Time are sent to PostHog. You can learn more about
              PostHog&apos;s privacy practices at{" "}
              <a
                href="https://posthog.com/privacy"
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                posthog.com/privacy
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">Advertising</h2>
            <p className="mt-2">höruf contains no ads.</p>
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">Data retention</h2>
            <p className="mt-2">
              Your settings and state remain on your device and are removed when
              you delete the app. Feedback you submit via WishKit is stored by
              WishKit on our behalf until we delete it.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">Contact</h2>
            <p className="mt-2">
              For privacy questions or requests, open höruf and go to Settings →
              Feedback to contact us. You can also reach us via the App Store
              listing&apos;s support link.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">Changes</h2>
            <p className="mt-2">
              We may update this policy as höruf evolves. We will update the
              “Last updated” date above when changes are made.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
