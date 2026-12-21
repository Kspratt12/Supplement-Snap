// Straight-line roof depreciation for the claim payout calculator. Every input comes from the visitor.
// Carriers use their own schedules, so this is an estimate of the arithmetic, not of any carrier's decision.

export interface DepreciationInputs {
  /** Replacement cost value: what the carrier's estimate says the new roof costs. */
  replacementCost: number
  deductible: number
  /** "age" works out depreciation from age and expected life; "amount" uses the figure on the carrier's estimate. */
  method: "age" | "amount"
  roofAge: number
  expectedLife: number
  depreciationAmount: number
  /** True when the policy pays back the depreciation after the work is done. */
  recoverable: boolean
}

export interface DepreciationResult {
  valid: boolean
  depreciationPercent: number
  depreciation: number
  actualCashValue: number
  /** Actual cash value less the deductible. */
  firstPayment: number
  /** Released after the work is done, when the depreciation is recoverable. */
  laterPayment: number
  totalFromInsurer: number
  /** What is left of the replacement cost after every insurance payment. */
  ownerPays: number
}

const num = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0)
const cents = (n: number) => Math.round(n * 100) / 100

export function calculateRoofDepreciation(i: DepreciationInputs): DepreciationResult {
  const rcv = num(i.replacementCost)
  const deductible = num(i.deductible)
  const life = num(i.expectedLife)
  const valid = rcv > 0 && (i.method === "amount" || life > 0)
  const raw = i.method === "amount" ? num(i.depreciationAmount) : life > 0 ? (rcv * num(i.roofAge)) / life : 0
  const depreciation = cents(Math.min(raw, rcv))
  const actualCashValue = cents(rcv - depreciation)
  const firstPayment = cents(Math.max(actualCashValue - deductible, 0))
  // The insurer never pays more than the replacement cost less the deductible in total.
  const totalFromInsurer = i.recoverable ? cents(Math.max(rcv - deductible, 0)) : firstPayment
  return {
    valid,
    depreciationPercent: rcv > 0 ? (depreciation / rcv) * 100 : 0,
    depreciation,
    actualCashValue,
    firstPayment,
    laterPayment: cents(totalFromInsurer - firstPayment),
    totalFromInsurer,
    ownerPays: cents(rcv - totalFromInsurer),
  }
}
