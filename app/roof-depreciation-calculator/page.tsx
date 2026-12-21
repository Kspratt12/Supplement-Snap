import type { Metadata } from "next"
import Link from "next/link"
import { TrackedLink } from "../../lib/tracked-link"
import { NavLinks } from "../../lib/nav-links"
import { SiteFooter } from "../../lib/site-footer"
import { calculateRoofDepreciation } from "../../lib/roof-depreciation"
import { DepreciationCalculator } from "./calculator"

const URL = "https://supplementsnap.io/roof-depreciation-calculator"
const TITLE = "Roof Depreciation Calculator: ACV, RCV and Claim Payout"
const DESCRIPTION =
  "Free roof depreciation calculator for insurance claims. Enter the replacement cost, roof age and deductible to see the ACV, first check and later payment."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Supplement Snap" }] },
}

const FAQ = [
  { q: "How do you calculate depreciation on a roof?", a: "The simple way is to divide the roof's age by its expected life and multiply by the replacement cost. A 10-year-old roof expected to last 25 years has used 40% of its life, so a $15,000 roof has $6,000 of depreciation. Carriers may also adjust for condition and material." },
  { q: "What is the difference between ACV and RCV on a roof claim?", a: "Replacement cost value (RCV) is the full cost of the new roof. Actual cash value (ACV) is that cost minus depreciation. With replacement cost coverage, the insurer usually pays the ACV first and the depreciation after the work is done." },
  { q: "Will I get the depreciation back?", a: "Only if the policy covers replacement cost and you meet its conditions, which usually means finishing the work, sending proof and asking before a deadline. On an actual cash value policy, the depreciation is not paid." },
  { q: "Does the deductible come out of the first or second check?", a: "Usually the first. The carrier subtracts it from the actual cash value, so the first check is ACV minus the deductible. The claim paperwork shows how yours was handled." },
  { q: "Can labor be depreciated on a roof claim?", a: "It depends on the state and the policy. Some allow it and some do not. If labor was depreciated on your estimate, ask the carrier which policy language it relied on." },
  { q: "Can the contractor cover my deductible?", a: "Do not count on it. The deductible is the policyholder's share, and some states, including Texas, make it illegal for a contractor to waive or absorb it." },
]

const schemas = [
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  { "@context": "https://schema.org", "@type": "WebApplication", name: "Roof Depreciation Calculator", url: URL, applicationCategory: "FinanceApplication", operatingSystem: "Any", description: DESCRIPTION, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://supplementsnap.io" },
      { "@type": "ListItem", position: 2, name: "Roof Depreciation Calculator", item: URL },
    ],
  },
]

const usd = (n: number) => `$${n.toLocaleString("en-US")}`
const AGES = [5, 10, 15, 20, 25].map((roofAge) => ({
  roofAge,
  ...calculateRoofDepreciation({ replacementCost: 15000, deductible: 1000, method: "age", roofAge, expectedLife: 25, depreciationAmount: 0, recoverable: true }),
}))

const a = "font-medium text-indigo-600 underline hover:text-indigo-800"
const h2 = "text-xl font-bold"
const p = "mt-3 text-base leading-relaxed text-zinc-600"

export default function RoofDepreciationCalculatorPage() {
  return (
    <div className="bg-white text-zinc-900">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <nav className="border-b border-zinc-100">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" aria-label="Supplement Snap home" className="flex min-h-[44px] items-center gap-2.5 sm:min-h-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">S</div>
            <span className="hidden whitespace-nowrap text-lg font-bold tracking-tight min-[480px]:inline">Supplement Snap</span>
          </Link>
          <NavLinks />
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-6 py-14">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">Free tool</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Roof Depreciation Calculator</h1>
        <p className="mt-5 text-base leading-relaxed text-zinc-600">
          See how much an insurer may take off a roof claim for age, what the first check could be, and what may come later. It is free, and the numbers you type stay in your browser.
        </p>

        <DepreciationCalculator />

        <section className="mt-14">
          <h2 className={h2}>How to calculate roof depreciation</h2>
          <p className={p}>Three short steps give you the numbers on a typical claim:</p>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-relaxed text-zinc-600">
            <li><strong className="text-zinc-900">Depreciation</strong> = replacement cost x (roof age / expected life). For the example above, $15,000 x (10 / 25) = $6,000.</li>
            <li><strong className="text-zinc-900">Actual cash value</strong> = replacement cost - depreciation. $15,000 - $6,000 = $9,000.</li>
            <li><strong className="text-zinc-900">First payment</strong> = actual cash value - deductible. $9,000 - $1,000 = $8,000.</li>
          </ol>
          <p className={p}>If the depreciation is recoverable, the other $6,000 can follow once the work is done. The insurer pays $14,000 in total and the owner pays the $1,000 deductible.</p>
        </section>

        <section className="mt-12">
          <h2 className={h2}>Roof depreciation by age: an example</h2>
          <p className={p}>This is the same made-up $15,000 roof with a 25-year expected life and a $1,000 deductible. Only the age changes.</p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200">
            <table className="w-full text-xs sm:text-sm">
              <thead><tr className="border-b border-zinc-200 bg-zinc-50 text-right">
                <th className="px-2 py-3 sm:px-4 text-left font-semibold">Roof age</th>
                <th className="px-2 py-3 sm:px-4 font-semibold">Depreciation</th>
                <th className="px-2 py-3 sm:px-4 font-semibold">Actual cash value</th>
                <th className="px-2 py-3 sm:px-4 font-semibold">First payment</th>
              </tr></thead>
              <tbody className="divide-y divide-zinc-100 text-right tabular-nums">
                {AGES.map((r) => (
                  <tr key={r.roofAge}>
                    <td className="whitespace-nowrap px-2 py-3 sm:px-4 text-left">{r.roofAge} years</td>
                    <td className="whitespace-nowrap px-2 py-3 sm:px-4">{usd(r.depreciation)} ({r.depreciationPercent}%)</td>
                    <td className="px-2 py-3 sm:px-4">{usd(r.actualCashValue)}</td>
                    <td className="px-2 py-3 sm:px-4">{usd(r.firstPayment)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-zinc-500">The last row is the straight-line answer. Carriers often keep some value in an old roof that was still in good shape.</p>
        </section>

        <section className="mt-12">
          <h2 className={h2}>Why the carrier&apos;s number may be different</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-relaxed text-zinc-600">
            <li><strong className="text-zinc-900">Item by item:</strong> shingles, flashing, gutters and vents can each have their own age and expected life.</li>
            <li><strong className="text-zinc-900">Condition:</strong> a well-kept roof may be marked down less than a worn one of the same age.</li>
            <li><strong className="text-zinc-900">Labor:</strong> whether labor is depreciated depends on the policy and the state.</li>
            <li><strong className="text-zinc-900">Roof payment schedules:</strong> some policies pay a set percentage based on the roof&apos;s age and material.</li>
          </ul>
          <p className={p}>
            If the figure looks off, ask the adjuster for the age and expected life they used. Then read <Link href="/blog/recoverable-depreciation-roof-claims" className={a}>how recoverable depreciation gets paid</Link>.
          </p>
        </section>

        <section className="mt-12">
          <h2 className={h2}>What to send to get the recoverable depreciation</h2>
          <p className={p}>
            The carrier usually wants the final invoice, photos of the finished roof and proof that the work is complete. A signed <Link href="/blog/roofing-certificate-of-completion" className={a}>roofing certificate of completion</Link> covers that last part. Check the policy for a deadline too.
          </p>
          <p className={p}>
            If the crew found rotted decking or failed flashing, send a <Link href="/blog/supplemental-roofing-estimate-explained" className={a}>supplemental roofing estimate</Link> as well. Approved items raise the replacement cost, and every other number on this page moves with it.
          </p>
        </section>

        <section className="mt-12 rounded-xl border border-indigo-200 bg-indigo-50 p-6 text-center">
          <h2 className="text-lg font-bold text-zinc-900">Found damage the first estimate missed?</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-600">Supplement Snap turns your crew&apos;s photos and voice notes into a report you can review. Your first project is free. PDF reports and email are on paid plans.</p>
          <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <TrackedLink location="depreciation-calculator-bottom" href="/signup?trial=1" className="w-full rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 sm:w-auto">
              Start a Free Project
            </TrackedLink>
            <TrackedLink location="depreciation-calculator-sample-report" href="/roofing-supplement-report-example" className="w-full rounded-lg border border-zinc-300 bg-white px-6 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 sm:w-auto">
              View a Sample Report
            </TrackedLink>
          </div>
        </section>

        <section className="mt-14">
          <h2 className={h2}>Frequently asked questions</h2>
          <div className="mt-4 divide-y divide-zinc-100 rounded-xl border border-zinc-200">
            {FAQ.map((f) => (
              <div key={f.q} className="p-5">
                <h3 className="text-base font-semibold">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-zinc-500">General information, not insurance, tax or legal advice. This calculator is for insurance claims and does not cover tax depreciation on a rental property.</p>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
