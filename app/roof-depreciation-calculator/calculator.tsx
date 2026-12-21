"use client"

import { useState } from "react"
import { calculateRoofDepreciation } from "../../lib/roof-depreciation"
import { TrackedLink } from "../../lib/tracked-link"

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" })

function Field({ id, label, hint, value, onChange, prefix, suffix }: { id: string; label: string; hint: string; value: string; onChange: (v: string) => void; prefix?: string; suffix?: string }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-zinc-800">{label}</label>
      <p id={`${id}-hint`} className="mt-0.5 text-xs text-zinc-500">{hint}</p>
      <div className="mt-1.5 flex items-center gap-2">
        {prefix && <span aria-hidden="true" className="text-sm text-zinc-500">{prefix}</span>}
        {/* 16px text keeps iPhones from zooming the page when the field is tapped */}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          aria-describedby={`${id}-hint`}
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.]/g, ""))}
          className="min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-base text-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
        />
        {suffix && <span aria-hidden="true" className="text-sm text-zinc-500">{suffix}</span>}
      </div>
    </div>
  )
}

function Choice<T extends string>({ legend, name, value, onChange, options }: { legend: string; name: string; value: T; onChange: (v: T) => void; options: Array<{ value: T; label: string }> }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-zinc-800">{legend}</legend>
      <div className="mt-1.5 grid gap-2">
        {options.map((o) => (
          <label key={o.value} className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm ${value === o.value ? "border-indigo-500 bg-indigo-50 text-zinc-900" : "border-zinc-300 text-zinc-700"}`}>
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="h-4 w-4 accent-indigo-600" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

const Row = ({ label, value, strong }: { label: string; value: string; strong?: boolean }) => (
  <div className={`flex justify-between gap-4 ${strong ? "border-t border-indigo-200 pt-2 text-base" : ""}`}>
    <dt className={strong ? "font-bold" : "text-zinc-600"}>{label}</dt>
    <dd className={strong ? "font-extrabold" : "font-semibold"}>{value}</dd>
  </div>
)

export function DepreciationCalculator() {
  const [rcv, setRcv] = useState("15000")
  const [deductible, setDeductible] = useState("1000")
  const [method, setMethod] = useState<"age" | "amount">("age")
  const [age, setAge] = useState("10")
  const [life, setLife] = useState("25")
  const [amount, setAmount] = useState("")
  const [recoverable, setRecoverable] = useState<"yes" | "no">("yes")

  const r = calculateRoofDepreciation({
    replacementCost: parseFloat(rcv),
    deductible: parseFloat(deductible),
    method,
    roofAge: parseFloat(age),
    expectedLife: parseFloat(life),
    depreciationAmount: parseFloat(amount),
    recoverable: recoverable === "yes",
  })

  return (
    <div className="mt-8 grid gap-8 md:grid-cols-2">
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Roof claim details">
        <p className="rounded-lg bg-zinc-50 p-3 text-sm text-zinc-600">The numbers shown are an example. Replace them with yours.</p>
        <Field id="dep-rcv" label="Replacement cost (RCV)" hint="The full cost of the new roof on the carrier's estimate." value={rcv} onChange={setRcv} prefix="$" />
        <Field id="dep-deductible" label="Deductible" hint="If it is a percentage, look up the dollar amount. It is usually a percentage of the home's insured value, not of the claim." value={deductible} onChange={setDeductible} prefix="$" />
        <Choice legend="How do you want to enter depreciation?" name="dep-method" value={method} onChange={setMethod} options={[{ value: "age", label: "Estimate it from the roof's age" }, { value: "amount", label: "Use the amount on the carrier's estimate" }]} />
        {method === "age" ? (
          <>
            <Field id="dep-age" label="Roof age" hint="How old the roof was when it was damaged." value={age} onChange={setAge} suffix="years" />
            <Field id="dep-life" label="Expected life" hint="How long this roof was expected to last. Ask the adjuster what the carrier used." value={life} onChange={setLife} suffix="years" />
          </>
        ) : (
          <Field id="dep-amount" label="Depreciation" hint="Add up the depreciation column for the roof items." value={amount} onChange={setAmount} prefix="$" />
        )}
        <Choice legend="Is the depreciation recoverable?" name="dep-recoverable" value={recoverable} onChange={setRecoverable} options={[{ value: "yes", label: "Yes, it is a replacement cost policy" }, { value: "no", label: "No, it pays actual cash value only" }]} />
      </form>

      <div className="h-fit rounded-xl border border-indigo-200 bg-indigo-50 p-5 md:sticky md:top-6" role="region" aria-label="Your result" aria-live="polite">
        <h2 className="text-lg font-bold text-zinc-900">Estimated claim payout</h2>
        {!r.valid ? (
          <p className="mt-3 text-sm text-zinc-600">Enter the replacement cost{method === "age" ? ", the roof's age and its expected life" : " and the depreciation"} to see the result.</p>
        ) : (
          <>
            <dl className="mt-4 space-y-2 text-sm">
              <Row label="Replacement cost (RCV)" value={money(parseFloat(rcv))} />
              <Row label={`Depreciation (${r.depreciationPercent.toFixed(1).replace(/\.0$/, "")}%)`} value={`-${money(r.depreciation)}`} />
              <Row label="Actual cash value (ACV)" value={money(r.actualCashValue)} />
              <Row label="First payment, after the deductible" value={money(r.firstPayment)} strong />
              <Row label="Later payment, after the work is done" value={money(r.laterPayment)} />
              <Row label="Total from the insurer" value={money(r.totalFromInsurer)} strong />
              <Row label="Left for the owner to pay" value={money(r.ownerPays)} />
            </dl>
            {method === "age" && r.depreciationPercent >= 100 && <p className="mt-3 text-sm text-zinc-700">This roof is past its expected life, so straight-line math leaves no value. Many carriers stop short of 100%, so ask how they worked it out.</p>}
          </>
        )}
        <p className="mt-4 text-xs text-zinc-700">An estimate from the numbers you enter, not a coverage decision. The policy and the carrier set the real figures.</p>
        <div className="mt-5 border-t border-indigo-200 pt-4">
          <p className="text-sm font-semibold text-zinc-900">Roofer on this job?</p>
          <p className="mt-1 text-sm text-zinc-600">Damage found under the shingles can raise the replacement cost. Document it before it gets covered.</p>
          <TrackedLink location="depreciation-calculator-result" href="/signup?trial=1" className="mt-3 block rounded-lg bg-indigo-600 px-5 py-2.5 text-center text-sm font-semibold text-white hover:bg-indigo-500">
            Start a Free Project
          </TrackedLink>
        </div>
      </div>
    </div>
  )
}
