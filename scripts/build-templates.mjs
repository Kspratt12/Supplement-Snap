// Builds the free downloadable templates in public/downloads/.
//
//   node scripts/build-templates.mjs
//
// The generated files are committed, so this only needs to run when the
// template wording changes. It uses packages the app already depends on
// (jspdf, docx) plus jszip, which ships with docx.
//
// Content mirrors the published articles:
//   /blog/roofing-estimate-template
//   /blog/roofing-supplement-template
//   /blog/roof-damage-report-template
//   /blog/roof-condition-report
//   /blog/roofing-certificate-of-completion
//   /blog/roof-repair-estimate-template
//   /blog/good-better-best-roofing-proposal-template

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { jsPDF, AcroFormTextField, AcroFormCheckBox } from "jspdf"
import JSZip from "jszip"
import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle,
  ShadingType, AlignmentType, Footer, PageNumber, PageBreak,
} from "docx"

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "downloads")
fs.mkdirSync(OUT, { recursive: true })

const FOOTER = "Free template from Supplement Snap (supplementsnap.io). General guidance, not legal advice."

// ───────────────────────── content ─────────────────────────
// Block types: title, h2, fields, para, note, bullets, checks, table, lines, pagebreak.
// fields rows are arrays of one or two labels.

const estimate = {
  file: "roofing-estimate-template",
  title: "Roofing Estimate",
  subtitle: "Fill in the blanks and replace the example wording with your own. Prices are yours to enter.",
  blocks: [
    { t: "h2", text: "Your company" },
    { t: "fields", rows: [["Company name", "License no. (if required)"], ["Address", "Phone"], ["Email"]] },
    { t: "h2", text: "Estimate details" },
    { t: "fields", rows: [["Estimate no.", "Date"], ["Valid until"]] },
    { t: "h2", text: "Customer" },
    { t: "fields", rows: [["Customer name", "Phone"], ["Job address", "Email"]] },
    { t: "h2", text: "Scope of work" },
    { t: "note", text: "Describe what is included, roof area by roof area. Example: Tear off existing shingles on all slopes. Install underlayment. Install [shingle brand and color]. Replace flashing, vents and drip edge as needed. Clean up and haul away debris." },
    { t: "lines", n: 4 },
    { t: "h2", text: "Line items" },
    { t: "note", text: "List materials, labor and other charges separately so the customer can follow the total." },
    { t: "table", cols: [["Description", 46], ["Quantity", 12], ["Unit", 12], ["Unit price", 15], ["Amount", 15]], rows: 12 },
    { t: "h2", text: "Other charges and total" },
    { t: "fields", rows: [["Disposal", "Permit"], ["Delivery", "Other"], ["Total price"]] },
    { t: "h2", text: "What could change the price" },
    { t: "note", text: "Example: hidden decking damage or extra layers found after tear-off, charged at the agreed unit price." },
    { t: "lines", n: 2 },
    { t: "h2", text: "Terms" },
    { t: "fields", rows: [["Payment schedule"], ["Warranty terms"], ["Start date window"]] },
    { t: "h2", text: "Acceptance" },
    { t: "para", text: "By signing, the customer accepts this estimate and its terms." },
    { t: "fields", rows: [["Customer signature", "Date"]] },
    { t: "note", text: "Check your state's licensing, written-contract and cancellation requirements before using this with customers." },
  ],
}

const supplementFinding = (n) => [
  { t: "fields", rows: [[`Finding ${n}: component`], ["Location (for example front slope eave)"], ["Condition (one or two plain sentences)"], ["When found"], ["Why it matters"], ["Needed (repair and quantity)"], ["Photo numbers"]] },
]

const supplement = {
  file: "roofing-supplement-template",
  title: "Roofing Supplement Request",
  subtitle: "A five-part package: cover page, findings summary, findings with photos, line items, and sign-off. Send it as one PDF.",
  blocks: [
    { t: "h2", text: "1. Cover page" },
    { t: "para", text: "Put these on the first page so the adjuster can match the document to the claim. Without a claim number, the adjuster has a harder time matching the document to the claim." },
    { t: "fields", rows: [
      ["Project name", "Property address"],
      ["Policy holder name", "Claim number"],
      ["Carrier", "Adjuster name"],
      ["Adjuster email", "Adjuster phone"],
      ["Date of loss", "Date of tear-off"],
      ["Date documented"],
      ["Your company name", "Contact person"],
      ["Contact phone", "Contact email"],
    ] },
    { t: "h2", text: "2. Findings summary" },
    { t: "note", text: "A short numbered list of each item and where it is." },
    { t: "table", cols: [["#", 6], ["Component and location", 50], ["Quantity requested", 24], ["Photos", 20]], rows: 8 },
    { t: "h2", text: "3. Findings, one block each" },
    { t: "note", text: "Keep wording neutral and factual. Avoid guessing at causes you cannot prove. Example: Decking, front slope eave. Three sheets of OSB soft and deteriorated from moisture. Found during tear-off. Cannot hold fasteners. Replace three sheets. Photos 4, 5, 6." },
    ...supplementFinding(1),
    ...supplementFinding(2),
    { t: "note", text: "Copy the block above for each additional finding. Put each narrative beside its photos." },
    { t: "h2", text: "4. Line items" },
    { t: "note", text: "Use the format your adjuster uses and the unit prices from the price list on the claim. Show how you got each quantity, for example 12 ft x 8 ft = 96 sq ft. If you build estimates in Xactimate, mirror its item names." },
    { t: "table", cols: [["Item description", 44], ["Quantity", 12], ["Unit", 10], ["Unit price", 17], ["Total", 17]], rows: 10 },
    { t: "h2", text: "5. Sign-off and contact" },
    { t: "para", text: "This supplement documentation was prepared based on concealed conditions discovered during tear-off operations and represents findings not visible during the initial inspection. (Edit this statement so it matches what is true for the job.)" },
    { t: "fields", rows: [["Prepared by", "Date"], ["Phone", "Email"]] },
    { t: "h2", text: "Before you send" },
    { t: "checks", items: [
      "Claim number is on the cover page and in the email subject line",
      "Subject line includes the claim number and the words supplement request",
      "Email body lists the number of findings, the total requested and what is attached",
      "Every finding has a location, a quantity and photo numbers",
      "Sent as a single PDF so nothing gets separated",
      "Follow-up note scheduled in writing a few days later",
    ] },
    { t: "note", text: "This template is a starting point, not legal advice. Your carrier may require its own forms. Adjust it to your carrier's requests and your state's rules." },
  ],
}

const damageFinding = (n) => [
  { t: "fields", rows: [[`Finding no. ${n}`, "Roof area or slope"], ["What was observed"], ["Measurement or count", "Photo numbers"], ["Why it matters (state it factually)"]] },
]

const damageReport = {
  file: "roof-damage-report-template",
  title: "Roof Damage Report",
  subtitle: "Short, specific and easy to verify. Someone who was not on the roof should understand what you found and where.",
  blocks: [
    { t: "h2", text: "Job details" },
    { t: "fields", rows: [["Property address"], ["Date of inspection", "Inspector name"], ["Client name"], ["Carrier", "Claim number"], ["Date of loss"]] },
    { t: "note", text: "Fill in carrier, claim number and date of loss only if applicable." },
    { t: "h2", text: "Roof summary" },
    { t: "fields", rows: [["Roof type and material"], ["Approximate age (if known)", "Number of layers"], ["Number of slopes", "Pitch"], ["General condition (one or two sentences)"]] },
    { t: "h2", text: "Findings" },
    { t: "note", text: "Sample finding (fictional): Finding 3. Rear slope, along the eave. Four sheets of roof decking were soft and deteriorated when walked, found after removing existing shingles and underlayment. Approximately 128 square feet affected. Photos 14 to 19. The condition was not visible from the surface before tear-off. Order: location, observation, quantity, photo reference, then a factual note. Do not guess at cause or argue about coverage." },
    ...damageFinding(1),
    ...damageFinding(2),
    ...damageFinding(3),
    { t: "note", text: "Copy the block for each additional finding." },
    { t: "h2", text: "Recommendations" },
    { t: "note", text: "Tie each recommendation to a numbered finding. Example: Replace damaged decking, rear slope, 128 square feet (Finding 3). Do not recommend work you cannot point to a finding for, and separate what is clearly needed from what is optional." },
    { t: "lines", n: 4 },
    { t: "h2", text: "Photo index" },
    { t: "table", cols: [["Photo #", 14], ["Roof area", 26], ["Short description", 60]], rows: 12 },
    { t: "h2", text: "Photos to take before anything is removed" },
    { t: "checks", items: [
      "The house from four sides",
      "Every slope, from a distance and up close",
      "Pitch, with a gauge or level in the frame",
      "Existing flashing, vents, drip edge and ridge",
      "Visible damage such as impacts, lifted shingles or granule loss",
      "A tape measure or marked area in the frame for scale",
    ] },
    { t: "h2", text: "Attachments" },
    { t: "checks", items: ["Aerial or manual measurement report", "Estimate", "Invoices or other supporting documents"] },
    { t: "note", text: "General guidance, not legal advice. Add whatever your carrier, client or jurisdiction requires." },
  ],
}

const inspectionReport = {
  file: "roof-inspection-report-template",
  title: "Roof Inspection Report",
  subtitle: "For residential, commercial, metal, tile and flat roofs. Record what you saw, where, how much, and which photo shows it.",
  blocks: [
    { t: "h2", text: "Inspection details" },
    { t: "fields", rows: [["Property address"], ["Owner or client", "Phone or email"], ["Inspection date", "Weather"], ["Inspector name", "Company and license no."], ["Reason for inspection"]] },
    { t: "h2", text: "Roof details" },
    { t: "fields", rows: [["Roof type and material", "Approximate age and source"], ["Total area", "Pitch"], ["Number of slopes or sections", "Number of layers"], ["Areas not inspected and why"]] },
    { t: "h2", text: "Condition by component" },
    { t: "note", text: "Condition words: Good, Worn, Damaged, Not present, Not inspected. Use one word, then describe anything other than Good in the findings." },
    { t: "table", cols: [["Component", 34], ["Condition", 20], ["Notes", 30], ["Photo nos.", 16]], rows: 12 },
    { t: "note", text: "Components to cover: covering or membrane, ridge and hips, valleys, flashing, drip edge, vents and pipe boots, skylights, chimney, gutters, fascia and soffit, decking, attic or interior." },
    { t: "h2", text: "Findings" },
    { t: "note", text: "Sample finding (fictional): Rear slope, around the plumbing vent. Rubber pipe boot cracked on the uphill side, gap about 1/4 inch. One boot. Photos 9 and 10. Water stain on the decking below, seen from the attic, photo 14." },
    { t: "table", cols: [["No.", 7], ["Location", 25], ["What was observed", 36], ["Quantity", 16], ["Photo nos.", 16]], rows: 8 },
    { t: "h2", text: "Recommendations" },
    { t: "note", text: "Tie each one to a finding number, and say whether it is needed now, soon or something to watch." },
    { t: "table", cols: [["Finding", 14], ["Recommended work", 56], ["When", 30]], rows: 6 },
    { t: "h2", text: "Before you send it" },
    { t: "checks", items: ["Every finding has a location, a quantity and a photo number", "Overview photos of every slope or section are included", "Areas you could not inspect are listed", "Observations are kept separate from opinions about cause"] },
    { t: "h2", text: "Sign-off" },
    { t: "fields", rows: [["Inspector signature", "Date"]] },
    { t: "note", text: "This report describes visible conditions on the inspection date. It is not a warranty or an engineering report. General guidance, not legal advice." },
  ],
}

const conditionReport = {
  file: "roof-condition-report-template",
  title: "Roof Condition Report",
  subtitle: "A dated snapshot of the roof. Record what you saw, what you could not see, and which photo shows it.",
  blocks: [
    { t: "h2", text: "About this report" },
    { t: "fields", rows: [["Property address"], ["Prepared for", "Reason for the report"], ["Date of visit", "Weather"], ["How the roof was viewed (on the roof, ground, drone, attic)"]] },
    { t: "h2", text: "The roof" },
    { t: "fields", rows: [["Material", "Approximate age and source"], ["Number of slopes", "Number of layers (if known)"], ["Past repairs, if known"]] },
    { t: "h2", text: "Overall summary" },
    { t: "note", text: "Two or three sentences. Example: Normal wear for its age. Two items need repair now, a cracked pipe boot and four creased shingles." },
    { t: "lines", n: 3 },
    { t: "h2", text: "Condition by area" },
    { t: "note", text: "Condition words: Good, Worn, Damaged, Not present, Not inspected. Areas to cover: each slope, ridge and hips, valleys, flashing, vents and pipe boots, skylights, chimney, gutters, fascia and soffit, attic." },
    { t: "table", cols: [["Area", 26], ["Condition", 18], ["What was seen", 40], ["Photo nos.", 16]], rows: 12 },
    { t: "h2", text: "Items that need attention" },
    { t: "note", text: "Keep these apart from the observations above. Say whether each one is needed now, soon or something to watch." },
    { t: "table", cols: [["Item and location", 40], ["Suggested next step", 40], ["When", 20]], rows: 5 },
    { t: "h2", text: "Not inspected" },
    { t: "note", text: "List any area you could not see or reach, and why." },
    { t: "lines", n: 2 },
    { t: "h2", text: "Prepared by" },
    { t: "fields", rows: [["Name", "Company and license no."], ["Signature", "Date"]] },
    { t: "note", text: "This report describes visible conditions on the date of the visit. It is not a warranty, a certification or an engineering report, and it does not decide insurance coverage." },
  ],
}

const maintenanceChecklist = {
  file: "roof-maintenance-checklist",
  title: "Roof Maintenance Checklist",
  subtitle: "Use it in spring, in fall and after a storm. Tick each item that is fine. If it is not, leave it blank and add it to the repair list.",
  blocks: [
    { t: "h2", text: "This visit" },
    { t: "fields", rows: [["Property address"], ["Owner name", "Phone or email"], ["Date", "Weather"], ["Checked by", "Reason: spring, fall or storm"], ["Roof material", "Approximate age"]] },
    { t: "h2", text: "From the ground" },
    { t: "note", text: "Safe for a homeowner. Use binoculars and take one photo of each side of the building." },
    { t: "checks", items: ["Photo taken of every side", "No missing, cracked, curled or lifted shingles", "Ridge line is straight and the caps are in place", "No shingles, branches or metal pieces on the ground", "Tree branches are clear of the roof"] },
    { t: "h2", text: "Gutters and drainage" },
    { t: "checks", items: ["Gutters are clear and firmly attached", "Downspouts drain away from the building", "No heavy build-up of shingle granules in the gutters", "Flat areas: drains are clear and there is no standing water"] },
    { t: "h2", text: "On the roof" },
    { t: "note", text: "For a roofer with fall protection. Do not walk on a wet, icy, steep or damaged roof." },
    { t: "checks", items: ["Valleys are clear of leaves and debris", "Flashing is tight at the chimney, walls and skylights", "Pipe boots have no cracks or gaps", "Vents are secure and not blocked", "No soft spots, exposed nails or failed sealant", "No moss or algae that needs treatment"] },
    { t: "h2", text: "Attic and ceilings" },
    { t: "checks", items: ["No water stains or damp wood under the roof", "No daylight showing where it should not", "No musty smell or signs of mold", "No new stains on the top-floor ceilings"] },
    { t: "h2", text: "Repair list" },
    { t: "note", text: "When: now, soon or watch. Example: Rear slope, cracked pipe boot, replace, now, photo 6." },
    { t: "table", cols: [["What and where", 42], ["Work needed", 26], ["When", 14], ["Photo nos.", 18]], rows: 6 },
    { t: "h2", text: "Maintenance log" },
    { t: "note", text: "Keep one log per property, together with the photos and invoices." },
    { t: "table", cols: [["Date", 14], ["Checked by", 22], ["What was done", 44], ["Next visit", 20]], rows: 8 },
    { t: "note", text: "This checklist records visible conditions on the date of the visit. It is not a warranty, a certification or an engineering report." },
  ],
}

const completionCertificate = {
  file: "roofing-certificate-of-completion",
  title: "Roofing Certificate of Completion",
  subtitle: "Fill this in when the work is finished. The owner should walk the property and see the photos before signing.",
  blocks: [
    { t: "h2", text: "Job details" },
    { t: "fields", rows: [["Property address"], ["Owner name", "Owner phone or email"], ["Contractor", "License no. (if required)"], ["Contract or invoice no.", "Contract date"], ["Start date", "Completion date"]] },
    { t: "h2", text: "Insurance claim, if there is one" },
    { t: "fields", rows: [["Carrier", "Claim number"]] },
    { t: "h2", text: "Work completed" },
    { t: "note", text: "List what was done, including approved supplements. Example: Removed and replaced asphalt shingles on all slopes. Replaced three sheets of decking on the rear slope." },
    { t: "table", cols: [["Work done and location", 60], ["Quantity", 18], ["Photo nos.", 22]], rows: 7 },
    { t: "h2", text: "Before signing" },
    { t: "checks", items: [
      "All work in the contract and approved changes is finished",
      "Site cleaned up and checked for nails",
      "Owner has seen photos of the finished roof",
      "Final inspection passed, or no permit was required",
    ] },
    { t: "fields", rows: [["Permit no.", "Final inspection date"]] },
    { t: "h2", text: "Work still to be done" },
    { t: "note", text: "Write None if everything is finished. Otherwise list each item and the date it will be done." },
    { t: "lines", n: 2 },
    { t: "h2", text: "Warranty" },
    { t: "fields", rows: [["Workmanship warranty and start date"], ["Material warranty and start date"]] },
    { t: "h2", text: "Sign-off" },
    { t: "para", text: "The contractor states that the work listed above was completed at this address. The owner confirms that the work listed has been completed, except for any items under Work still to be done. Signing does not waive any warranty or any claim for defects found later." },
    { t: "fields", rows: [["Contractor signature", "Date"], ["Contractor printed name"], ["Owner signature", "Date"], ["Owner printed name"]] },
    { t: "note", text: "General guidance, not legal advice. A carrier, lender or state may require its own form or wording." },
  ],
}

const repairEstimate = {
  file: "roof-repair-estimate-template",
  title: "Roof Repair Estimate",
  subtitle: "For a limited repair, not a full replacement. Describe the problem, the fix and the price in plain words. Prices are yours to enter.",
  blocks: [
    { t: "h2", text: "Your company" },
    { t: "fields", rows: [["Company name", "License no. (if required)"], ["Address", "Phone"], ["Email"]] },
    { t: "h2", text: "Estimate details" },
    { t: "fields", rows: [["Estimate no.", "Date"], ["Valid until"]] },
    { t: "h2", text: "Customer" },
    { t: "fields", rows: [["Customer name", "Phone"], ["Job address", "Email"]] },
    { t: "h2", text: "The problem" },
    { t: "note", text: "Say where it is and what you found. Example: Leak at the chimney. Flashing along the uphill side has pulled away and the sealant has failed. Water stains on the ceiling below." },
    { t: "fields", rows: [["Roof area or slope"], ["Cause, if known"]] },
    { t: "lines", n: 3 },
    { t: "h2", text: "Repair scope" },
    { t: "note", text: "List exactly what you will do, and what is not included. Example: Remove and replace chimney flashing. Reseal. Replace up to [number] damaged shingles. Does not include interior ceiling repair." },
    { t: "lines", n: 4 },
    { t: "h2", text: "Line items" },
    { t: "table", cols: [["Description", 46], ["Quantity", 12], ["Unit", 12], ["Unit price", 15], ["Amount", 15]], rows: 8 },
    { t: "h2", text: "Total" },
    { t: "fields", rows: [["Trip or service charge", "Disposal"], ["Total price"]] },
    { t: "h2", text: "What could change the price" },
    { t: "note", text: "Example: if rotted decking is found once the damaged area is opened up, it is charged at the agreed unit price after the customer approves." },
    { t: "lines", n: 2 },
    { t: "h2", text: "Terms" },
    { t: "fields", rows: [["Payment terms"], ["Workmanship warranty on this repair"], ["Planned date window"]] },
    { t: "note", text: "A repair does not make the rest of the roof new. Note anything else you saw that the customer should know about, such as other worn areas, so there are no surprises later." },
    { t: "lines", n: 2 },
    { t: "h2", text: "Acceptance" },
    { t: "para", text: "By signing, the customer accepts this repair estimate and its terms." },
    { t: "fields", rows: [["Customer signature", "Date"]] },
    { t: "note", text: "Check your state's licensing, written-contract and cancellation requirements before using this with customers." },
  ],
}

const optionBlock = (n, name) => [
  { t: "h2", text: `Option ${n}: ${name}` },
  { t: "fields", rows: [["Material and color"], ["Underlayment and flashing"], ["What is included"], ["Manufacturer warranty"], ["Workmanship warranty", "Price"]] },
]

const goodBetterBest = {
  file: "good-better-best-roofing-proposal-template",
  title: "Roofing Proposal: Three Options",
  subtitle: "Offer the customer a choice. Fill in each option honestly, with the real differences and the real prices, then let them pick.",
  blocks: [
    { t: "h2", text: "Your company" },
    { t: "fields", rows: [["Company name", "License no. (if required)"], ["Address", "Phone"], ["Email"]] },
    { t: "h2", text: "Proposal details" },
    { t: "fields", rows: [["Proposal no.", "Date"], ["Valid until"]] },
    { t: "h2", text: "Customer" },
    { t: "fields", rows: [["Customer name", "Phone"], ["Job address", "Email"]] },
    { t: "h2", text: "Work common to all options" },
    { t: "note", text: "Write what is the same in every option so it is not repeated. Example: Tear off existing shingles. Inspect decking. Haul away debris. Clean up the property." },
    { t: "lines", n: 3 },
    ...optionBlock(1, "Good"),
    ...optionBlock(2, "Better"),
    ...optionBlock(3, "Best"),
    { t: "h2", text: "Side by side" },
    { t: "note", text: "Fill in the differences that matter to this customer so they can compare at a glance." },
    { t: "table", cols: [["What you get", 34], ["Good", 22], ["Better", 22], ["Best", 22]], rows: 7 },
    { t: "h2", text: "What could change the price" },
    { t: "note", text: "Example: hidden decking damage or extra layers found after tear-off, charged at the agreed unit price in any option." },
    { t: "lines", n: 2 },
    { t: "h2", text: "Terms" },
    { t: "fields", rows: [["Payment schedule"], ["Start date window"]] },
    { t: "h2", text: "Customer choice" },
    { t: "para", text: "Mark the option the customer chooses, then sign. By signing, the customer accepts that option and its terms." },
    { t: "checks", items: ["Option 1: Good", "Option 2: Better", "Option 3: Best"] },
    { t: "fields", rows: [["Customer signature", "Date"]] },
    { t: "note", text: "Check your state's licensing, written-contract and cancellation requirements before using this with customers." },
  ],
}

// ───────────────────────── PDF ─────────────────────────

function buildPdf(model, { fillable = false } = {}) {
  const doc = new jsPDF({ unit: "mm", format: "letter" })
  let fieldCount = 0
  // Fillable version: a typeable text box laid over each blank line or cell, with a unique name.
  const addCheck = (x, fy, size, name) => {
    if (!fillable) return
    const c = new AcroFormCheckBox()
    c.fieldName = `check_${++fieldCount}_${name.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 20)}`
    c.Rect = [x, fy, size, size]
    c.appearanceState = "Off" // jsPDF creates boxes already ticked; start them empty
    c.value = "Off"
    doc.addField(c)
  }
  const addField = (x, fy, w, h, name) => {
    if (!fillable) return
    const f = new AcroFormTextField()
    f.fieldName = `${name}_${++fieldCount}`
    f.Rect = [x, fy, w, h]
    f.fontSize = 10
    doc.addField(f)
  }
  const W = doc.internal.pageSize.getWidth()
  const H = doc.internal.pageSize.getHeight()
  const M = 16
  const CW = W - M * 2
  const FOOT = 14
  let y = M

  const ensure = (h) => { if (y + h > H - FOOT) { doc.addPage(); y = M } }
  const dark = () => doc.setTextColor(30, 30, 40)
  const gray = () => doc.setTextColor(110, 110, 120)

  // Approximate height of a block, used to keep a heading with the content under it.
  const textHeight = (text, size) => { doc.setFontSize(size); return doc.splitTextToSize(text, CW - 1.5).length * 4 + 2.5 }
  const blockHeight = (b) => {
    if (b.t === "fields") return b.rows.length * 8.5 + 1
    if (b.t === "lines") return b.n * 7.5 + 1
    if (b.t === "table") return 7 + 16
    if (b.t === "checks" || b.t === "bullets") return b.items.length <= 8 ? b.items.length * 5.7 + 1 : 3 * 5.7 // same rule the block itself uses to stay on one page
    if (b.t === "para") return textHeight(b.text, 9)
    if (b.t === "note") return textHeight(b.text, 8.5)
    return 0
  }
  // Height a heading must keep with it: following notes/paragraphs plus the first real block, capped.
  const keepWithHeading = (idx) => {
    let h = 0
    for (let i = idx + 1; i < model.blocks.length; i++) {
      const nb = model.blocks[i]
      h += blockHeight(nb)
      if (nb.t !== "note" && nb.t !== "para") break
    }
    return Math.min(h, 75)
  }

  // title
  doc.setFont("helvetica", "bold"); doc.setFontSize(20); dark()
  doc.text(model.title.toUpperCase(), M, y + 6); y += 10
  doc.setFont("helvetica", "normal"); doc.setFontSize(9); gray()
  const sub = doc.splitTextToSize(model.subtitle, CW)
  doc.text(sub, M, y); y += sub.length * 4.2 + 1
  doc.setDrawColor(79, 70, 229); doc.setLineWidth(0.8); doc.line(M, y, W - M, y); y += 6

  for (const [bi, b] of model.blocks.entries()) {
    if (b.t === "h2") {
      ensure(12 + keepWithHeading(bi)); y += 3
      doc.setFont("helvetica", "bold"); doc.setFontSize(11); dark(); doc.text(b.text, M, y)
      y += 2; doc.setDrawColor(210, 210, 220); doc.setLineWidth(0.3); doc.line(M, y, W - M, y); y += 5.5
    } else if (b.t === "para" || b.t === "note") {
      const italic = b.t === "note"
      doc.setFont("helvetica", italic ? "italic" : "normal"); doc.setFontSize(italic ? 8.5 : 9)
      italic ? gray() : dark()
      const lines = doc.splitTextToSize(b.text, CW - 1.5)
      ensure(lines.length * 4 + 2)
      doc.text(lines, M, y); y += lines.length * 4 + 2.5
    } else if (b.t === "fields") {
      const gap = 8
      ensure(b.rows.length * 8.5 + 1) // keep the whole block of fields on one page
      for (const row of b.rows) {
        ensure(9)
        const colW = row.length === 2 ? (CW - gap) / 2 : CW
        row.forEach((label, i) => {
          const x = M + i * (colW + gap)
          doc.setFont("helvetica", "bold"); doc.setFontSize(8.5); gray()
          const lw = Math.min(doc.getTextWidth(label) + 2, colW * 0.62)
          const shown = doc.splitTextToSize(label, colW * 0.62)[0]
          doc.text(shown, x, y)
          doc.setDrawColor(150, 150, 160); doc.setLineWidth(0.25)
          doc.line(x + lw, y + 1, x + colW, y + 1)
          addField(x + lw + 0.5, y - 4.2, colW - lw - 0.5, 5.4, label.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 24))
        })
        y += 8.5
      }
      y += 1
    } else if (b.t === "lines") {
      for (let i = 0; i < b.n; i++) {
        ensure(8); doc.setDrawColor(150, 150, 160); doc.setLineWidth(0.25); doc.line(M, y + 1, W - M, y + 1); addField(M, y - 4.2, CW, 5.4, "notes"); y += 7.5
      }
      y += 1
    } else if (b.t === "bullets" || b.t === "checks") {
      doc.setFont("helvetica", "normal"); doc.setFontSize(9); dark()
      if (b.items.length <= 8) ensure(b.items.length * 5.7 + 1) // keep a short checklist on one page
      for (const item of b.items) {
        const lines = doc.splitTextToSize(item, CW - 7)
        ensure(lines.length * 4.2 + 1.5)
        if (b.t === "checks") { doc.setDrawColor(90, 90, 100); doc.setLineWidth(0.3); doc.rect(M, y - 2.8, 3.2, 3.2); addCheck(M, y - 2.8, 3.2, item) }
        else doc.text("•", M + 0.5, y)
        doc.text(lines, M + 6, y); y += lines.length * 4.2 + 1.5
      }
      y += 1
    } else if (b.t === "table") {
      const total = b.cols.reduce((s, c) => s + c[1], 0)
      const widths = b.cols.map((c) => (c[1] / total) * CW)
      const header = () => {
        doc.setFillColor(238, 240, 246); doc.setDrawColor(190, 190, 200); doc.setLineWidth(0.25)
        let x = M
        b.cols.forEach((c, i) => {
          doc.setFillColor(238, 240, 246) // jsPDF shares one colour between text and fills, so reset it for every cell
          doc.rect(x, y, widths[i], 7, "FD")
          doc.setFont("helvetica", "bold"); doc.setFontSize(8); dark(); doc.text(c[0], x + 1.8, y + 4.7)
          x += widths[i]
        })
        y += 7
      }
      ensure(7 + 8 * 2); header()
      for (let r = 0; r < b.rows; r++) {
        if (y + 8 > H - FOOT) { doc.addPage(); y = M; header() }
        let x = M
        doc.setDrawColor(190, 190, 200); doc.setLineWidth(0.25)
        widths.forEach((w, ci) => { doc.rect(x, y, w, 8); addField(x + 0.4, y + 0.4, w - 0.8, 7.2, `r${r + 1}_${b.cols[ci][0].replace(/[^A-Za-z0-9]+/g, "_").slice(0, 16)}`); x += w })
        y += 8
      }
      y += 3
    } else if (b.t === "pagebreak") {
      doc.addPage(); y = M
    }
  }

  const pages = doc.getNumberOfPages()
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p)
    doc.setFont("helvetica", "normal"); doc.setFontSize(7); doc.setTextColor(150, 150, 160)
    doc.text(FOOTER, M, H - 8)
    doc.text(`Page ${p} of ${pages}`, W - M, H - 8, { align: "right" })
  }
  doc.setProperties({ title: model.title, subject: "Free template from Supplement Snap", creator: "Supplement Snap" })
  return Buffer.from(doc.output("arraybuffer"))
}

// ───────────────────────── DOCX ─────────────────────────

const TW = 10240 // content width in twips (US Letter, 1000 twip margins)
const NONE = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }
const noBorders = { top: NONE, bottom: NONE, left: NONE, right: NONE }
const lineBorder = { style: BorderStyle.SINGLE, size: 4, color: "999999" }
const gridBorder = { style: BorderStyle.SINGLE, size: 4, color: "BBBBBB" }

function run(text, o = {}) { return new TextRun({ text, font: "Calibri", ...o }) }

function buildDocx(model) {
  const kids = []
  kids.push(new Paragraph({ spacing: { after: 60 }, children: [run(model.title.toUpperCase(), { bold: true, size: 40 })] }))
  kids.push(new Paragraph({
    spacing: { after: 160 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: "4F46E5", space: 4 } },
    children: [run(model.subtitle, { size: 18, color: "6E6E78" })],
  }))

  for (const b of model.blocks) {
    if (b.t === "h2") {
      kids.push(new Paragraph({
        spacing: { before: 240, after: 100 }, keepNext: true,
        border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "D2D2DC", space: 2 } },
        children: [run(b.text, { bold: true, size: 22 })],
      }))
    } else if (b.t === "para") {
      kids.push(new Paragraph({ spacing: { after: 100 }, children: [run(b.text, { size: 19 })] }))
    } else if (b.t === "note") {
      kids.push(new Paragraph({ spacing: { after: 100 }, children: [run(b.text, { size: 17, italics: true, color: "6E6E78" })] }))
    } else if (b.t === "fields") {
      const rows = b.rows.map((row) => {
        const cells = []
        if (row.length === 2) {
          row.forEach((label) => {
            cells.push(new TableCell({ width: { size: 1900, type: WidthType.DXA }, borders: noBorders, margins: { top: 90, bottom: 40 },
              children: [new Paragraph({ children: [run(label, { bold: true, size: 17, color: "6E6E78" })] })] }))
            cells.push(new TableCell({ width: { size: 3220, type: WidthType.DXA }, borders: { ...noBorders, bottom: lineBorder }, margins: { top: 90, bottom: 40 },
              children: [new Paragraph({ children: [run(" ", { size: 19 })] })] }))
          })
        } else {
          cells.push(new TableCell({ width: { size: 1900, type: WidthType.DXA }, borders: noBorders, margins: { top: 90, bottom: 40 },
            children: [new Paragraph({ children: [run(row[0], { bold: true, size: 17, color: "6E6E78" })] })] }))
          cells.push(new TableCell({ width: { size: 8340, type: WidthType.DXA }, columnSpan: 3, borders: { ...noBorders, bottom: lineBorder }, margins: { top: 90, bottom: 40 },
            children: [new Paragraph({ children: [run(" ", { size: 19 })] })] }))
        }
        return new TableRow({ cantSplit: true, children: cells })
      })
      kids.push(new Table({ width: { size: TW, type: WidthType.DXA }, columnWidths: [1900, 3220, 1900, 3220], borders: { ...noBorders, insideHorizontal: NONE, insideVertical: NONE }, rows }))
    } else if (b.t === "lines") {
      for (let i = 0; i < b.n; i++) {
        kids.push(new Paragraph({ spacing: { before: 120, after: 20 }, border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "999999", space: 1 } }, children: [run(" ", { size: 19 })] }))
      }
    } else if (b.t === "bullets" || b.t === "checks") {
      for (const item of b.items) {
        kids.push(new Paragraph({ spacing: { after: 40 }, indent: { left: 360, hanging: 360 }, children: [run(b.t === "checks" ? "☐\t" : "•\t", { size: 19 }), run(item, { size: 19 })] }))
      }
    } else if (b.t === "table") {
      const total = b.cols.reduce((s, c) => s + c[1], 0)
      const widths = b.cols.map((c) => Math.round((c[1] / total) * TW))
      const head = new TableRow({ tableHeader: true, cantSplit: true, children: b.cols.map((c, i) => new TableCell({
        width: { size: widths[i], type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, color: "auto", fill: "EEF0F6" },
        borders: { top: gridBorder, bottom: gridBorder, left: gridBorder, right: gridBorder },
        children: [new Paragraph({ children: [run(c[0], { bold: true, size: 17 })] })],
      })) })
      const body = Array.from({ length: b.rows }, () => new TableRow({ cantSplit: true, height: { value: 400, rule: "atLeast" }, children: widths.map((w) => new TableCell({
        width: { size: w, type: WidthType.DXA }, borders: { top: gridBorder, bottom: gridBorder, left: gridBorder, right: gridBorder },
        children: [new Paragraph({ children: [run(" ", { size: 19 })] })],
      })) }))
      kids.push(new Table({ width: { size: TW, type: WidthType.DXA }, columnWidths: widths, rows: [head, ...body] }))
      kids.push(new Paragraph({ spacing: { after: 60 }, children: [] }))
    } else if (b.t === "pagebreak") {
      kids.push(new Paragraph({ children: [new PageBreak()] }))
    }
  }

  const doc = new Document({
    creator: "Supplement Snap",
    title: model.title,
    description: "Free template from Supplement Snap",
    sections: [{
      properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1000, right: 1000, bottom: 1000, left: 1000 } } },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
        run(FOOTER + "   Page ", { size: 14, color: "969696" }),
        new TextRun({ children: [PageNumber.CURRENT], size: 14, color: "969696", font: "Calibri" }),
        run(" of ", { size: 14, color: "969696" }),
        new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 14, color: "969696", font: "Calibri" }),
      ] })] }) },
      children: kids,
    }],
  })
  return Packer.toBuffer(doc)
}

// ───────────────────────── XLSX (estimate only) ─────────────────────────

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

async function buildXlsx() {
  // Style indexes (cellXfs): 0 default, 1 bold label, 2 title, 3 table header, 4 input box,
  // 5 money (hides zero), 6 bold money, 7 note, 8 wrapped input box, 9 plain number input box
  const rows = []
  const cell = (ref, v, s = 0) => (v === "" || v == null ? `<c r="${ref}" s="${s}"/>` : `<c r="${ref}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${esc(v)}</t></is></c>`)
  const formula = (ref, f, s) => `<c r="${ref}" s="${s}"><f>${esc(f)}</f><v>0</v></c>`
  const row = (n, cells, ht) => rows.push(`<row r="${n}"${ht ? ` ht="${ht}" customHeight="1"` : ""}>${cells.join("")}</row>`)

  row(1, [cell("A1", "ROOFING ESTIMATE", 2)], 24)
  row(2, [cell("A2", "Fill in the boxes. Amounts and totals calculate for you. Replace the example wording with your own.", 7)])
  row(4, [cell("A4", "Company name", 1), cell("B4", "", 4), cell("D4", "Estimate no.", 1), cell("E4", "", 4)])
  row(5, [cell("A5", "Address", 1), cell("B5", "", 4), cell("D5", "Date", 1), cell("E5", "", 4)])
  row(6, [cell("A6", "Phone / email", 1), cell("B6", "", 4), cell("D6", "Valid until", 1), cell("E6", "", 4)])
  row(7, [cell("A7", "License no. (if required)", 1), cell("B7", "", 4)])
  row(9, [cell("A9", "Customer name", 1), cell("B9", "", 4), cell("D9", "Phone / email", 1), cell("E9", "", 4)])
  row(10, [cell("A10", "Job address", 1), cell("B10", "", 4)])
  row(12, [cell("A12", "Scope of work", 1), cell("B12", "", 8), cell("C12", "", 8), cell("D12", "", 8), cell("E12", "", 8)], 48)
  row(13, [cell("A13", "Example: Tear off existing shingles on all slopes. Install underlayment. Install [shingle brand and color]. Replace flashing, vents and drip edge as needed. Clean up and haul away debris.", 7)])
  row(15, ["Description", "Quantity", "Unit", "Unit price", "Amount"].map((h, i) => cell(`${"ABCDE"[i]}15`, h, 3)))
  for (let r = 16; r <= 31; r++) {
    row(r, [cell(`A${r}`, "", 4), cell(`B${r}`, "", 9), cell(`C${r}`, "", 4), cell(`D${r}`, "", 9), formula(`E${r}`, `B${r}*D${r}`, 5)])
  }
  row(32, [cell("D32", "Subtotal", 1), formula("E32", "SUM(E16:E31)", 5)])
  row(33, [cell("D33", "Other charges (disposal, permit, delivery)", 1), cell("E33", "", 9)])
  row(34, [cell("D34", "TOTAL PRICE", 1), formula("E34", "E32+E33", 6)])
  row(36, [cell("A36", "What could change the price", 1), cell("B36", "", 8), cell("C36", "", 8), cell("D36", "", 8), cell("E36", "", 8)], 36)
  row(37, [cell("A37", "Example: hidden decking damage or extra layers found after tear-off, charged at the agreed unit price.", 7)])
  row(38, [cell("A38", "Terms (payment, warranty, start window)", 1), cell("B38", "", 8), cell("C38", "", 8), cell("D38", "", 8), cell("E38", "", 8)], 48)
  row(40, [cell("A40", "Customer signature", 1), cell("B40", "", 4), cell("D40", "Date", 1), cell("E40", "", 4)], 24)
  row(42, [cell("A42", "By signing, the customer accepts this estimate and its terms. Check your state's licensing, written-contract and cancellation requirements before using this with customers.", 7)])
  row(43, [cell("A43", FOOTER, 7)])

  const sheet = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="A1:E43"/><sheetViews><sheetView workbookViewId="0" showGridLines="0"/></sheetViews><sheetFormatPr defaultRowHeight="18"/><cols><col min="1" max="1" width="34" customWidth="1"/><col min="2" max="2" width="14" customWidth="1"/><col min="3" max="3" width="12" customWidth="1"/><col min="4" max="4" width="40" customWidth="1"/><col min="5" max="5" width="18" customWidth="1"/></cols><sheetData>${rows.join("")}</sheetData><mergeCells count="6"><mergeCell ref="B12:E12"/><mergeCell ref="B36:E36"/><mergeCell ref="B38:E38"/><mergeCell ref="A13:E13"/><mergeCell ref="A37:E37"/><mergeCell ref="A42:E42"/></mergeCells><pageMargins left="0.6" right="0.6" top="0.6" bottom="0.6" header="0.3" footer="0.3"/><pageSetup orientation="portrait" fitToWidth="1" fitToHeight="0"/></worksheet>`

  const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.00;-#,##0.00;;@"/></numFmts><fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="16"/><name val="Calibri"/></font><font><i/><sz val="9"/><color rgb="FF6E6E78"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEEF0F6"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFBBBBBB"/></left><right style="thin"><color rgb="FFBBBBBB"/></right><top style="thin"><color rgb="FFBBBBBB"/></top><bottom style="thin"><color rgb="FFBBBBBB"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="10"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/><xf numFmtId="164" fontId="1" fillId="2" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`

  const zip = new JSZip()
  zip.file("[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`)
  zip.file("_rels/.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`)
  zip.file("xl/workbook.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView/></bookViews><sheets><sheet name="Estimate" sheetId="1" r:id="rId1"/></sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`)
  zip.file("xl/_rels/workbook.xml.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`)
  zip.file("xl/styles.xml", styles)
  zip.file("xl/worksheets/sheet1.xml", sheet)
  return zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" })
}


const supplementTracker = {
  file: "roofing-supplement-tracker",
  title: "Supplement Tracker",
  subtitle: "One line per supplement so nothing sits unanswered. Print it, or type into the fillable version.",
  blocks: [
    { t: "h2", text: "Your company" },
    { t: "fields", rows: [["Company name", "Tracked by"], ["Month or period"]] },
    { t: "h2", text: "Open supplements" },
    { t: "note", text: "Write the date you sent each one and the date you plan to follow up. Update the status each time you hear back, and note who you spoke to in the last column." },
    { t: "table", cols: [["Claim no. and property", 26], ["Carrier", 14], ["Sent on", 11], ["Follow up on", 12], ["Status", 14], ["Amount asked", 12], ["Notes", 11]], rows: 14 },
    { t: "h2", text: "Status words to use" },
    { t: "bullets", items: ["Sent: the package went to the adjuster", "In review: the carrier has confirmed it has the package", "Questions: the carrier asked for more information", "Paid in full, paid in part, or denied", "Closed: nothing more to do on this one"] },
    { t: "h2", text: "Each week" },
    { t: "checks", items: [
      "Every supplement sent more than a few days ago has a follow-up date",
      "Every carrier question has a reply date written next to it",
      "Paid and denied supplements are marked, with the amount received",
      "Any denial has a next step written down",
    ] },
    { t: "note", text: "A tracking sheet is a memory aid, not legal advice. Keep the carrier's replies in the claim file as well." },
  ],
}

const tearOffLog = {
  file: "roof-tear-off-findings-log",
  title: "Roof Tear-Off Findings Log",
  subtitle: "Fill it in on the roof as you uncover conditions that were not visible before. One line per finding, matched to photo numbers.",
  blocks: [
    { t: "h2", text: "Job details" },
    { t: "fields", rows: [["Property address"], ["Claim number", "Carrier"], ["Date of tear-off", "Crew lead"], ["Weather at tear-off"]] },
    { t: "h2", text: "Findings" },
    { t: "note", text: "Write what you see, where it is, and how much. Keep it factual. Example (fictional): Rear slope along the eave, decking soft and deteriorated, 4 sheets, photos 14 to 17." },
    { t: "table", cols: [["#", 6], ["Where on the roof", 24], ["What was found", 34], ["Quantity", 14], ["Photo nos.", 12], ["Found at", 10]], rows: 12 },
    { t: "h2", text: "Before you leave the roof" },
    { t: "checks", items: [
      "Each finding has at least one close photo and one wider photo showing where it is",
      "A tape measure or a marked object is in the photo where size matters",
      "Photo numbers are written in the table above",
      "Quantities are measured, not guessed",
      "The office has the log or a picture of it today",
    ] },
    { t: "h2", text: "Signed off" },
    { t: "fields", rows: [["Logged by", "Date"]] },
    { t: "note", text: "This log supports your own documentation. It does not decide coverage, and it is not legal advice." },
  ],
}

const crewChecklist = {
  file: "roofing-crew-documentation-checklist",
  title: "Crew Documentation Checklist",
  subtitle: "A one-page routine for every insurance job: before tear-off, during tear-off and before the crew leaves.",
  blocks: [
    { t: "h2", text: "Job" },
    { t: "fields", rows: [["Property address"], ["Claim number", "Crew lead"], ["Date"]] },
    { t: "h2", text: "Before tear-off" },
    { t: "checks", items: [
      "Photos of every slope and of the whole house from each side",
      "Photos of existing damage the carrier already documented",
      "Photos of drip edge, flashing, vents and the ridge before they are removed",
      "Photos of the number of layers at an edge",
      "Notes on anything that already looks wrong, such as sagging or stains",
    ] },
    { t: "h2", text: "During tear-off" },
    { t: "checks", items: [
      "Stop and photograph any soft, rotted or damaged decking before it is replaced",
      "Measure the area and write down the quantity",
      "Take a close photo and a wide photo of each finding",
      "Note what slope and where along the slope each finding is",
      "Send the findings log to the office the same day",
    ] },
    { t: "h2", text: "Quick list of findings today" },
    { t: "note", text: "Write each one down as you find it, with the photo numbers, then send the list to the office." },
    { t: "table", cols: [["What and where", 56], ["Quantity", 20], ["Photo nos.", 24]], rows: 14 },
    { t: "h2", text: "Before the crew leaves" },
    { t: "checks", items: [
      "New materials are photographed where they are installed",
      "Receipts or delivery tickets for added materials are saved",
      "Any change from the original scope is written down and signed by the lead",
      "The log and the photos are in one place for the office",
    ] },
    { t: "fields", rows: [["Crew lead signature", "Date"]] },
    { t: "note", text: "Tape this to the truck dash or keep a photo on your phone. It is a routine, not legal advice, and your carrier or state may have additional requirements." },
  ],
}

// ───────────────────────── write ─────────────────────────

const write = (name, buf) => { fs.writeFileSync(path.join(OUT, name), buf); console.log(name.padEnd(46), (buf.length / 1024).toFixed(1) + " KB") }

for (const model of [estimate, supplement, damageReport, inspectionReport, conditionReport, maintenanceChecklist, completionCertificate, repairEstimate, goodBetterBest, supplementTracker, tearOffLog, crewChecklist]) {
  write(`${model.file}.pdf`, buildPdf(model))
  write(`${model.file}-fillable.pdf`, buildPdf(model, { fillable: true }))
  write(`${model.file}.docx`, await buildDocx(model))
}
write(`${estimate.file}.xlsx`, await buildXlsx())
