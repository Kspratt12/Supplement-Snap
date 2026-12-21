// @vitest-environment node
import { describe, it, expect, vi } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"
import type { ReactElement } from "react"
import BlogPage, { generateStaticParams } from "../app/blog/[slug]/page"

// The top menu needs a running app, and is not what this test is about.
vi.mock("../lib/nav-links", () => ({ NavLinks: () => null }))

// Links written inside numbered and bulleted lists used to reach visitors as raw "<a href" text.
describe("blog articles", () => {
  it("never show raw link code, and use real list elements", async () => {
    const params = await generateStaticParams()
    expect(params.length).toBeGreaterThan(70)
    const bad: string[] = []
    let lists = 0
    for (const p of params) {
      const html = renderToStaticMarkup((await BlogPage({ params: Promise.resolve(p) })) as ReactElement)
      if (/&lt;\/?a[\s&]/.test(html)) bad.push(p.slug)
      if (/<ol [^>]*><li/.test(html)) lists++
    }
    expect(bad).toEqual([])
    expect(lists).toBeGreaterThan(10)
  }, 60000)
})
