# Evidence Map + Diagram Reasoning Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add a lecture-level Evidence Map (claims → timestamps → visuals → verification) with optional diagram reasoning and a marathon-style schedule view.

**Architecture:** Introduce a pure evidence-extraction helper that enriches NoteDocuments, then surface the data in a new PackViewer tab. Diagram reasoning is an optional Gemini call that only runs on frame visuals. Schedule enhancements are derived from blueprint data without new storage.

**Tech Stack:** Next.js (React), TypeScript, Tailwind, Google Gemini API, Vitest + Testing Library.

---

### Task 1: Add testing scaffolding

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`
- Create: `tests/setup.ts`

**Step 1: Add test script + dev dependencies**

```json
"scripts": {
  "test": "vitest run"
}
```

```json
"devDependencies": {
  "vitest": "^2.0.0",
  "jsdom": "^24.0.0",
  "@testing-library/react": "^16.0.0",
  "@testing-library/jest-dom": "^6.0.0"
}
```

**Step 2: Add Vitest config**

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/**/*.test.ts", "tests/**/*.test.tsx"]
  }
});
```

**Step 3: Add setup file**

```ts
import "@testing-library/jest-dom";
```

**Step 4: Run tests (expected: no tests found)**

Run: `npm test`
Expected: `No test files found` (this is ok; next task adds failing tests).

**Step 5: Commit**

```bash
git add package.json pnpm-lock.yaml vitest.config.ts tests/setup.ts
git commit -m "test: add vitest scaffolding"
```

---

### Task 2: Evidence extraction helper (TDD)

**Files:**
- Create: `tests/evidence.test.ts`
- Create: `lib/evidence.ts`
- Modify: `lib/types.ts`

**Step 1: Write failing tests**

```ts
import { describe, it, expect } from "vitest";
import { buildEvidenceItems } from "../lib/evidence";

const note = {
  lectureId: "L1",
  lectureTitle: "Intro",
  lectureUrl: "https://youtu.be/abc",
  videoId: "abc",
  summary: "Summary",
  sections: [
    {
      heading: "Gradient descent",
      bullets: ["Moves opposite the gradient"],
      timestamps: ["01:20", "02:10"]
    }
  ],
  keyTakeaways: [],
  citations: [
    { label: "Grad step", timestamp: "01:20", source: "Intro", url: "https://youtu.be/abc&t=80s", snippet: "Move opposite" }
  ],
  verified: true,
  visuals: [
    { url: "data:image/jpeg;base64,AAAA", timestamp: "01:20", description: "Contour plot", kind: "frame" }
  ]
};

describe("buildEvidenceItems", () => {
  it("maps section timestamps to matching citations and visuals", () => {
    const items = buildEvidenceItems(note as any);
    expect(items).toHaveLength(1);
    expect(items[0].timestamps).toEqual(["01:20", "02:10"]);
    expect(items[0].citations[0].timestamp).toBe("01:20");
    expect(items[0].visuals[0].timestamp).toBe("01:20");
  });

  it("falls back to first citations when no timestamp match", () => {
    const items = buildEvidenceItems({
      ...note,
      sections: [{ ...note.sections[0], timestamps: ["09:59"] }]
    } as any);
    expect(items[0].citations[0].timestamp).toBe("01:20");
  });
});
```

**Step 2: Run tests (expected: FAIL, module missing)**

Run: `npm test -- tests/evidence.test.ts`
Expected: FAIL with module not found for `../lib/evidence`.

**Step 3: Add minimal implementation (still failing tests)**

```ts
import { NoteDocument, EvidenceItem } from "./types";

export function buildEvidenceItems(note: NoteDocument): EvidenceItem[] {
  return note.sections.map((section, index) => ({
    id: `${note.lectureId}-e${index + 1}`,
    sectionHeading: section.heading,
    bullets: section.bullets,
    timestamps: section.timestamps,
    citations: [],
    visuals: [],
    verification: note.verified ? "supported" : "needs_review"
  }));
}
```

**Step 4: Run tests (expected: FAIL, assertions)**

Run: `npm test -- tests/evidence.test.ts`
Expected: FAIL because citations/visuals are empty.

**Step 5: Implement matching + fallback**

Update `buildEvidenceItems` to:
- Match citations whose `timestamp` is in `section.timestamps`.
- If none, fallback to first 1–2 citations.
- Match visuals by timestamp, fallback to note-level visuals.

**Step 6: Run tests (expected: PASS)**

Run: `npm test -- tests/evidence.test.ts`
Expected: PASS.

**Step 7: Commit**

```bash
git add lib/types.ts lib/evidence.ts tests/evidence.test.ts
git commit -m "feat: add evidence extraction helper"
```

---

### Task 3: Diagram insight helpers (TDD)

**Files:**
- Create: `tests/diagram.test.ts`
- Modify: `lib/evidence.ts`

**Step 1: Write failing tests**

```ts
import { describe, it, expect } from "vitest";
import { extractInlineImage } from "../lib/evidence";

it("extracts inline image data from data URLs", () => {
  const result = extractInlineImage({
    url: "data:image/jpeg;base64,AAAA",
    timestamp: "01:20",
    description: "test",
    kind: "frame"
  } as any);
  expect(result?.mimeType).toBe("image/jpeg");
  expect(result?.data).toBe("AAAA");
});

it("returns null for non-data URLs", () => {
  const result = extractInlineImage({
    url: "https://example.com/img.jpg",
    timestamp: "01:20",
    description: "test"
  } as any);
  expect(result).toBeNull();
});
```

**Step 2: Run tests (expected: FAIL, function missing)**

Run: `npm test -- tests/diagram.test.ts`
Expected: FAIL, `extractInlineImage` not exported.

**Step 3: Implement helper**

Add `extractInlineImage` in `lib/evidence.ts`.

**Step 4: Run tests (expected: PASS)**

Run: `npm test -- tests/diagram.test.ts`
Expected: PASS.

**Step 5: Commit**

```bash
git add lib/evidence.ts tests/diagram.test.ts
git commit -m "feat: add diagram insight helpers"
```

---

### Task 4: Pipeline integration

**Files:**
- Modify: `lib/pipeline.ts`
- Modify: `lib/types.ts`

**Step 1: Write failing test (minimal)**

Create `tests/pipeline-evidence.test.ts` to assert that a constructed `NoteDocument` with `sections` produces `evidence` via `buildEvidenceItems`. (Unit test the helper directly; no pipeline dependency.)

**Step 2: Run tests (expected: FAIL)**

Run: `npm test -- tests/pipeline-evidence.test.ts`
Expected: FAIL until `evidence` is added to NoteDocument type and pipeline maps it.

**Step 3: Update pipeline**

- Import `buildEvidenceItems` and attach `evidence` to each note after visuals are built.
- Keep diagram reasoning optional via `process.env.ENABLE_DIAGRAM_INSIGHTS === "1"` (stub for now).

**Step 4: Run tests (expected: PASS)**

Run: `npm test -- tests/pipeline-evidence.test.ts`
Expected: PASS.

**Step 5: Commit**

```bash
git add lib/pipeline.ts lib/types.ts tests/pipeline-evidence.test.ts
git commit -m "feat: attach evidence map to notes"
```

---

### Task 5: Evidence Map UI (TDD)

**Files:**
- Create: `components/features/pack/EvidenceMap.tsx`
- Modify: `components/features/PackViewer.tsx`
- Create: `tests/evidence-map.test.tsx`

**Step 1: Write failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { EvidenceMap } from "../components/features/pack/EvidenceMap";

test("renders evidence cards for a lecture", () => {
  const note = {
    lectureId: "L1",
    lectureTitle: "Intro",
    evidence: [{
      id: "L1-e1",
      sectionHeading: "Gradient descent",
      bullets: ["Moves opposite the gradient"],
      timestamps: ["01:20"],
      citations: [{ label: "Grad step", timestamp: "01:20", source: "Intro", url: "https://x" }],
      visuals: [],
      verification: "supported"
    }]
  } as any;

  render(<EvidenceMap notes={[note]} />);
  expect(screen.getByText("Gradient descent")).toBeInTheDocument();
});
```

**Step 2: Run tests (expected: FAIL)**

Run: `npm test -- tests/evidence-map.test.tsx`
Expected: FAIL, component missing.

**Step 3: Implement component**

Create `EvidenceMap` with split layout (timeline + cards). Use existing glass styles and Tailwind.

**Step 4: Wire into PackViewer**

- Add new tab `evidence`.
- Render `EvidenceMap` with `pack.notes`.

**Step 5: Run tests (expected: PASS)**

Run: `npm test -- tests/evidence-map.test.tsx`
Expected: PASS.

**Step 6: Commit**

```bash
git add components/features/pack/EvidenceMap.tsx components/features/PackViewer.tsx tests/evidence-map.test.tsx
git commit -m "feat: add evidence map tab"
```

---

### Task 6: Marathon schedule enhancements (TDD)

**Files:**
- Modify: `lib/schedule.ts`
- Modify: `components/features/pack/StudySchedule.tsx`
- Create: `tests/schedule.test.ts`

**Step 1: Write failing test**

```ts
import { buildMarathonPlan } from "../lib/schedule";

test("creates checkpoints with topics", () => {
  const plan = buildMarathonPlan({ title: "X", topics: [{ id: "t1", title: "A", weight: 10, prerequisites: [], revisionOrder: 1 }], revisionOrder: ["t1"] }, "2099-01-01");
  expect(plan.length).toBeGreaterThan(0);
  expect(plan[0].checkpoints.length).toBeGreaterThan(0);
});
```

**Step 2: Run tests (expected: FAIL)**

Run: `npm test -- tests/schedule.test.ts`
Expected: FAIL, function missing.

**Step 3: Implement `buildMarathonPlan`**

- Build on `buildStudySchedule` output.
- Add `checkpoints` array per day (review + quiz + remediation cues).

**Step 4: Update StudySchedule UI**

- Render checkpoints beneath each day row with badges.

**Step 5: Run tests (expected: PASS)**

Run: `npm test -- tests/schedule.test.ts`
Expected: PASS.

**Step 6: Commit**

```bash
git add lib/schedule.ts components/features/pack/StudySchedule.tsx tests/schedule.test.ts
git commit -m "feat: add marathon checkpoints to schedule"
```

---

### Task 7: Demo + documentation updates

**Files:**
- Modify: `docs/DEMO_SCRIPT.md`
- Modify: `README.md`

**Step 1: Update demo script**
- Add steps for Evidence Map → Diagram Insight → Marathon Plan.

**Step 2: Update README feature list**
- Add Evidence Map + diagram reasoning + marathon checkpoints.

**Step 3: Commit**

```bash
git add docs/DEMO_SCRIPT.md README.md
git commit -m "docs: update demo narrative for evidence map"
```

---

## Execution Notes
- Diagram reasoning will only run when `ENABLE_DIAGRAM_INSIGHTS=1` and visuals include data URLs (frame capture enabled).
- Evidence Map UI must tolerate missing visuals/citations.
- Keep UI aligned with existing glass/amber styling.
