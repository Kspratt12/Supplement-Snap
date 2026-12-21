import { describe, it, expect } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import fs from "node:fs"
import path from "node:path"
import { calculateRoofDepreciation as calc } from "../lib/roof-depreciation"
import { DepreciationCalculator } from "../app/roof-depreciation-calculator/calculator"

const base = { replacementCost: 15000, deductible: 1000, method: "age" as const, roofAge: 10, expectedLife: 25, depreciationAmount: 0, recoverable: true }

describe("calculateRoofDepreciation", () => {
  it("works out the example on the page", () => {
    expect(calc(base)).toEqual({ valid: true, depreciationPercent: 40, depreciation: 6000, actualCashValue: 9000, firstPayment: 8000, laterPayment: 6000, totalFromInsurer: 14000, ownerPays: 1000 })
  })
  it("leaves the depreciation with the owner when it is not recoverable", () => {
    const r = calc({ ...base, recoverable: false })
    expect([r.laterPayment, r.totalFromInsurer, r.ownerPays]).toEqual([0, 8000, 7000])
  })
  it("uses the carrier's own figure when given", () => {
    expect(calc({ ...base, method: "amount", depreciationAmount: 4500, expectedLife: 0 }).actualCashValue).toBe(10500)
  })
  it("caps depreciation at the replacement cost", () => {
    expect(calc({ ...base, roofAge: 40 }).actualCashValue).toBe(0)
    expect(calc({ ...base, method: "amount", depreciationAmount: 99999 }).depreciation).toBe(15000)
  })
  it("never pays out below zero, and still caps the total at cost less deductible", () => {
    const r = calc({ ...base, roofAge: 24, deductible: 2000 }) // ACV is 600, less than the deductible
    expect([r.firstPayment, r.laterPayment, r.totalFromInsurer, r.ownerPays]).toEqual([0, 13000, 13000, 2000])
    expect(calc({ ...base, deductible: 20000 }).totalFromInsurer).toBe(0)
  })
  it("treats blanks and negatives as zero and never returns NaN", () => {
    const r = calc({ replacementCost: NaN, deductible: -1, method: "age", roofAge: NaN, expectedLife: 0, depreciationAmount: NaN, recoverable: true })
    expect(r.valid).toBe(false)
    for (const v of Object.values(r)) if (typeof v === "number") expect(Number.isNaN(v)).toBe(false)
  })
})

describe("the calculator on the page", () => {
  it("updates when inputs change, and has a call to action", () => {
    render(<DepreciationCalculator />)
    const result = screen.getByRole("region", { name: "Your result" })
    expect(result.textContent).toContain("$8,000.00")
    fireEvent.change(screen.getByLabelText("Roof age"), { target: { value: "5" } })
    expect(result.textContent).toContain("$11,000.00")
    fireEvent.click(screen.getByLabelText("No, it pays actual cash value only"))
    expect(result.textContent).toContain("$4,000.00") // left for the owner: 3,000 + 1,000
    fireEvent.click(screen.getByLabelText("Use the amount on the carrier's estimate"))
    fireEvent.change(screen.getByLabelText("Depreciation"), { target: { value: "2500" } })
    expect(result.textContent).toContain("$11,500.00")
    expect(screen.getByRole("link", { name: "Start a Free Project" }).getAttribute("href")).toBe("/signup?trial=1")
  })
  it("is in the sitemap and linked from the depreciation guide", () => {
    const read = (f: string) => fs.readFileSync(path.join(__dirname, "..", f), "utf8")
    expect(read("app/sitemap.ts")).toContain("/roof-depreciation-calculator`")
    expect(read("app/blog/[slug]/page.tsx")).toContain("<a href='/roof-depreciation-calculator'>")
  })
})
