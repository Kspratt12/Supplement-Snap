import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"
import { CheckoutButton, CancelBanner, PlanResumeBanner } from "./checkout-button"
import { SiteFooter } from "../../lib/site-footer"

export const metadata: Metadata = {
  alternates: { canonical: "https://supplementsnap.io/pricing" },
  title: "Roofing Supplement Software Pricing | Supplement Snap",
  description: "Simple pricing for roofing teams: start with a free project, then Starter at $99, Team at $199 or Pro at $299 a month, with a 14-day free trial.",
  openGraph: {
    title: "Roofing Supplement Software Pricing | Supplement Snap",
    description: "Simple pricing for roofing teams: start with a free project, then Starter at $99, Team at $199 or Pro at $299 a month, with a 14-day free trial.",
    siteName: "Supplement Snap",
    type: "website",
    locale: "en_US",
    url: "https://supplementsnap.io/pricing",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Supplement Snap" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Roofing Supplement Software Pricing | Supplement Snap",
    description: "Simple pricing for roofing teams: start with a free project, then Starter at $99, Team at $199 or Pro at $299 a month, with a 14-day free trial.",
  },
}

const STARTER_FEATURES = [
  "Unlimited roofing projects",
  "Capture damage photos from the field",
  "Voice-to-note damage documentation",
  "AI-generated supplement report drafts",
  "Professional PDF reports",
  "Email reports to adjusters",
  "Photo annotations (circles, arrows, labels)",
  "Mobile-friendly workflow",
  "1 user",
]

const TEAM_FEATURES = [
  "Everything in Starter, plus:",
  "3 users total, including the owner",
  "Team access to view owner projects and prepare reports",
  "Adjuster email open tracking",
  "Xactimate-style CSV export (starting line items)",
  "PDF reports & email",
]

const PRO_FEATURES = [
  "Everything in Team, plus:",
  "5 users total, including the owner",
  "Priority email replies",
  "Setup walkthrough for your team",
  "Custom branding",
]

const FAQ = [
  {
    q: "Can I try it before paying?",
    a: "Yes! Every paid plan starts with a 14-day free trial. A card is required to start and you can cancel anytime before the trial ends without being charged. You'll get full access to capture damage, generate AI supplement drafts, create PDF reports, and email adjusters. If it doesn't pay for itself on your first job, cancel anytime.",
  },
  {
    q: "What's the difference between the plans?",
    a: "Starter is for solo contractors (1 user). Team is for small crews of 2-3 people who need team logins that can view the owner's projects and send reports, email tracking, and an Xactimate-style CSV export. Pro is for larger operations with up to 5 users, priority email replies, a setup walkthrough for your team, and custom branding.",
  },
  {
    q: "Can I change plans later?",
    a: "Plan changes aren't available through the billing portal yet. Email support@supplementsnap.io from your account email to request a change. We'll confirm the available options and any billing impact before making changes.",
  },
  {
    q: "Do I need special equipment?",
    a: "No. Any smartphone with a camera works. Your crew is already carrying everything they need.",
  },
  {
    q: "What if my crew speaks Spanish?",
    a: "Voice notes can be recorded in English, Spanish, Portuguese, French, Polish, Russian, Ukrainian, Vietnamese or Chinese, depending on what your phone's browser supports, and they are translated to English for the supplement report. Spanish has a built-in roofing vocabulary list. Read the English text before you send it.",
  },
  {
    q: "Is it worth the investment?",
    a: "Results vary by claim, policy and documentation. If a supplement is approved, even one recovered line item can offset the monthly cost, but approval is never guaranteed.",
  },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
}

export default function PricingPage() {
  return (
    <div className="bg-white text-zinc-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Nav */}
      <nav className="border-b border-zinc-100">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" aria-label="Supplement Snap home" className="flex min-h-[44px] items-center gap-2.5 sm:min-h-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">S</div>
            <span className="hidden whitespace-nowrap text-lg font-bold tracking-tight min-[480px]:inline">Supplement Snap</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/" className="hidden text-sm font-medium text-zinc-600 hover:text-zinc-900 sm:block">Home</Link>
            <Link href="/signup?trial=1" className="whitespace-nowrap rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 sm:py-2">Start Free Project</Link>
          </div>
        </div>
      </nav>
      <main>

      {/* Hero */}
      <section className="mx-auto max-w-4xl px-6 pt-20 pb-4 text-center sm:pt-28">
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
          Simple pricing for roofing teams
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-500 sm:text-lg">
          One approved supplement can pay for the entire platform. Results vary by claim. Start with a 14-day free trial (card required), cancel anytime.
        </p>
      </section>

      <Suspense fallback={null}>
        <CancelBanner />
        <PlanResumeBanner />
      </Suspense>

      {/* Pricing Cards */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Free */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-7 sm:p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wider text-green-700">Free</p>
            <p className="mt-1 text-xs text-zinc-500">Try it on your next job</p>
            <div className="mt-5">
              <span className="text-4xl font-extrabold text-zinc-900">$0</span>
            </div>
            <p className="mt-1 text-sm text-zinc-500">No credit card required</p>

            <div className="mt-6 border-t border-zinc-100 pt-6 space-y-2.5">
              {["Demo project plus 1 project of your own (up to 3 findings per project)", "Capture damage photos", "Voice-to-note documentation", "AI supplement draft", "See sample report"].map((f) => (
                <div key={f} className="flex items-start gap-2.5">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-zinc-700">{f}</span>
                </div>
              ))}
            </div>

            <Link
              href="/signup"
              className="mt-8 block w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-center text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
            >
              Start Free Project
            </Link>
          </div>

          {/* Starter */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-7 sm:p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Starter</p>
            <p className="mt-1 text-xs text-zinc-500">For solo crews</p>
            <div className="mt-5">
              <span className="text-4xl font-extrabold text-zinc-900">$99</span>
              <span className="ml-1 text-sm text-zinc-500">/month</span>
            </div>
            <p className="mt-1 text-sm text-zinc-500">14-day free trial, card required, cancel anytime</p>

            <div className="mt-6 border-t border-zinc-100 pt-6 space-y-2.5">
              {STARTER_FEATURES.map((f) => (
                <div key={f} className="flex items-start gap-2.5">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-zinc-700">{f}</span>
                </div>
              ))}
            </div>

            <CheckoutButton plan="starter" label="Start 14-Day Free Trial" />
          </div>

          {/* Team */}
          <div className="rounded-2xl border-2 border-indigo-600 bg-white p-7 sm:p-8 shadow-xl relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white">
              Best for Small Crews
            </div>
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">Team</p>
            <p className="mt-1 text-xs text-zinc-500">For small crews (2-3)</p>
            <div className="mt-5">
              <span className="text-4xl font-extrabold text-zinc-900">$199</span>
              <span className="ml-1 text-sm text-zinc-500">/month</span>
            </div>
            <p className="mt-1 text-sm text-zinc-500">14-day free trial, card required, cancel anytime</p>

            <div className="mt-6 border-t border-zinc-100 pt-6 space-y-2.5">
              {TEAM_FEATURES.map((f) => (
                <div key={f} className="flex items-start gap-2.5">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-zinc-700">{f}</span>
                </div>
              ))}
            </div>

            <CheckoutButton plan="team" label="Start 14-Day Free Trial" />
            <p className="mt-3 text-center text-xs text-zinc-500">
              Best value for small crews.
            </p>
          </div>

          {/* Pro */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-7 sm:p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Pro</p>
            <p className="mt-1 text-xs text-zinc-500">For teams up to 5</p>
            <div className="mt-5">
              <span className="text-4xl font-extrabold text-zinc-900">$299</span>
              <span className="ml-1 text-sm text-zinc-500">/month</span>
            </div>
            <p className="mt-1 text-sm text-zinc-500">14-day free trial, card required, cancel anytime</p>

            <div className="mt-6 border-t border-zinc-100 pt-6 space-y-2.5">
              {PRO_FEATURES.map((f) => (
                <div key={f} className="flex items-start gap-2.5">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-zinc-700">{f}</span>
                </div>
              ))}
            </div>

            <CheckoutButton plan="pro" label="Start 14-Day Free Trial" />
          </div>
        </div>

        {/* Enterprise: planned, not for sale. No checkout button until the product exists. */}
        <div className="mt-8 rounded-2xl border border-dashed border-indigo-300 bg-indigo-50/60 p-6 sm:p-8" data-testid="enterprise-planned">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-700">Enterprise</p>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-indigo-200">Planned, not available yet</span>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-zinc-900">
            $399<span className="ml-1 text-sm font-normal text-zinc-500">/month, intended price</span>
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600">
            We are building an Insurance Estimate Gap Detector. You would upload the insurance estimate and your own estimate and see where line items, quantities and prices differ, with the document page each difference came from.
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600">
            It is still in development, so it cannot be bought today. It is planned as the highest plan, including everything in Pro. The final price, what else it includes and its limits are not decided. When it exists it will point out differences for professional review. It will not say what an insurer owes, and it cannot guarantee approval or payment.
          </p>
          <Link href="mailto:support@supplementsnap.io?subject=Enterprise%20plan%20interest" className="mt-4 inline-flex min-h-[44px] items-center text-sm font-semibold text-indigo-700 hover:text-indigo-600">
            Tell us you are interested &rarr;
          </Link>
        </div>

        <p className="mt-8 text-center text-sm text-zinc-500">
          Need more than 5 users? <Link href="mailto:support@supplementsnap.io" className="font-medium text-indigo-600 hover:text-indigo-500">Contact us</Link> for custom team pricing.
        </p>
      </section>

      {/* ROI */}
      <section className="mx-auto max-w-2xl px-6 pb-16">
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6 text-center sm:p-8">
          <h2 className="text-lg font-bold text-zinc-900">Documenting hidden damage can help the platform pay for itself.</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-zinc-500">
            Better documentation of hidden damage can help support a supplement. At $99/month with no setup fees, a single approved line item may offset the cost. Results vary by claim and are not guaranteed.
          </p>
        </div>
      </section>

      {/* Compare */}
      <section className="border-t border-zinc-100 bg-zinc-50 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">Compare plans</h2>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-200">
                  <th className="py-3 text-left font-medium text-zinc-500">Feature</th>
                  <th className="py-3 text-center font-medium text-green-700">Free</th>
                  <th className="py-3 text-center font-medium text-zinc-500">Starter</th>
                  <th className="py-3 text-center font-medium text-indigo-600">Team</th>
                  <th className="py-3 text-center font-medium text-zinc-500">Pro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {([
                  ["Projects", "1", "Unlimited", "Unlimited", "Unlimited"],
                  ["Captures per project", "3", "Unlimited", "Unlimited", "Unlimited"],
                  ["Damage photo capture", true, true, true, true],
                  ["Voice notes (Spanish and other supported languages)", true, true, true, true],
                  ["AI supplement drafts", true, true, true, true],
                  ["Arrange findings in report order", true, true, true, true],
                  ["Numbered roof-diagram pins linked to findings", true, true, true, true],
                  ["Track requested and approved amounts you enter", true, true, true, true],
                  ["Follow-up date, with an optional email reminder to you", true, true, true, true],
                  ["PDF reports", false, true, true, true],
                  ["Email to adjusters", false, true, true, true],
                  ["Xactimate-style CSV export", false, false, true, true],
                  ["Users", "1", "1", "Up to 3", "Up to 5"],
                  ["Team access", false, false, true, true],
                  ["Team members add findings to projects you share", false, false, true, true],
                  ["Email open tracking", false, false, true, true],
                  ["Photo annotations", false, true, true, true],
                  ["Priority email replies", false, false, false, true],
                  ["Setup walkthrough for your team", false, false, false, true],
                  ["Custom branding", false, false, false, true],
                ] as Array<[string, string | boolean, string | boolean, string | boolean, string | boolean]>).map(([feature, free, starter, team, pro]) => (
                  <tr key={feature}>
                    <td className="py-3 text-zinc-700">{feature}</td>
                    {[free, starter, team, pro].map((val, idx) => (
                      <td key={idx} className="py-3 text-center">
                        {val === true ? (
                          <svg className="mx-auto h-4 w-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                        ) : val === false ? (
                          <span className="text-zinc-300">—</span>
                        ) : (
                          <span className={idx === 2 ? "font-medium text-indigo-600" : "text-zinc-700"}>{val}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-zinc-100 py-20">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">Common questions</h2>
          <div className="mt-10 space-y-0 divide-y divide-zinc-200">
            {FAQ.map((item) => (
              <div key={item.q} className="py-5">
                <h3 className="text-sm font-semibold text-zinc-900">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-zinc-100 bg-zinc-50 py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Ready to stop leaving supplement money behind?
          </h2>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link href="/roofing-supplement-report-example" className="w-full rounded-lg bg-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 sm:w-auto">
              View a Sample Report
            </Link>
            <Link href="/signup" className="w-full rounded-lg border border-zinc-300 bg-white px-7 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 sm:w-auto">
              Get Started
            </Link>
          </div>
        </div>
      </section>

      </main>
      <SiteFooter />
    </div>
  )
}
