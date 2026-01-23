# Frontend Redesign Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Implement the retro-futurist mission-control UI across landing, dashboard, pack viewer, and share page without changing backend behavior.

**Architecture:** Introduce a mission shell layout with a left rail stepper, a center stage for active content, and a right telemetry panel. Keep `DashboardClient` as the state owner; derive step state from existing job/pack state and the selected pack view. Update global theme tokens and UI primitives to match the new aesthetic.

**Tech Stack:** Next.js app router, React 19, Tailwind CSS v4, Vitest + Testing Library.

---

### Task 1: Update landing CTA copy (TDD)

**Files:**
- Modify: `tests/landing-navigation.test.tsx`
- Modify: `components/features/Hero.tsx`

**Step 1: Write the failing test**

Update the CTA expectation to the new label.

```ts
fireEvent.click(
  screen.getByRole("button", { name: /initiate launch/i })
);
```

**Step 2: Run test to verify it fails**

Run: `npm test tests/landing-navigation.test.tsx`
Expected: FAIL because the button label is still the old copy.

**Step 3: Write minimal implementation**

Update the primary CTA label in the hero.

```tsx
<Button ...>Initiate Launch</Button>
```

**Step 4: Run test to verify it passes**

Run: `npm test tests/landing-navigation.test.tsx`
Expected: PASS.

**Step 5: Commit**

```bash
git add tests/landing-navigation.test.tsx components/features/Hero.tsx
git commit -m "test: update landing CTA copy"
```

---

### Task 2: Mission step derivation helper (TDD)

**Files:**
- Create: `lib/missionSteps.ts`
- Create: `tests/mission-steps.test.ts`

**Step 1: Write the failing test**

```ts
import { expect, test } from "vitest";
import { getMissionStep } from "../lib/missionSteps";

const packViewDefaults = { packView: "schedule" as const };

test("returns ignition when job exists", () => {
  const step = getMissionStep({ job: { status: "running" } as any, pack: null, dashboardTab: "create", ...packViewDefaults });
  expect(step).toBe("ignition");
});

test("returns mission-review when pack exists and view is schedule", () => {
  const step = getMissionStep({ job: null, pack: { id: "p1" } as any, dashboardTab: "create", packView: "schedule" });
  expect(step).toBe("mission-review");
});

test("returns training-deck when pack exists and view is exam", () => {
  const step = getMissionStep({ job: null, pack: { id: "p1" } as any, dashboardTab: "create", packView: "exam" });
  expect(step).toBe("training-deck");
});
```

**Step 2: Run test to verify it fails**

Run: `npm test tests/mission-steps.test.ts`
Expected: FAIL because helper does not exist.

**Step 3: Write minimal implementation**

```ts
export type PackViewMode = "schedule" | "evidence" | "exam" | "coach";
export type MissionStepId = "signal-intake" | "payload-config" | "systems-link" | "ignition" | "mission-review" | "training-deck";

export const getMissionStep = ({ job, pack, dashboardTab, packView }: { job: any; pack: any; dashboardTab: "create" | "library"; packView: PackViewMode; }): MissionStepId => {
  if (pack) return packView === "exam" || packView === "coach" ? "training-deck" : "mission-review";
  if (job) return "ignition";
  return "signal-intake";
};
```

**Step 4: Run test to verify it passes**

Run: `npm test tests/mission-steps.test.ts`
Expected: PASS.

**Step 5: Commit**

```bash
git add lib/missionSteps.ts tests/mission-steps.test.ts
git commit -m "test: add mission step helper"
```

---

### Task 3: Mission rail + telemetry layout (TDD)

**Files:**
- Create: `components/layout/MissionRail.tsx`
- Create: `components/layout/TelemetryPanel.tsx`
- Modify: `components/features/DashboardClient.tsx`
- Create: `tests/mission-rail.test.tsx`

**Step 1: Write the failing test**

```ts
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { MissionRail } from "../components/layout/MissionRail";

test("renders mission steps and highlights active step", () => {
  render(
    <MissionRail
      activeStep="ignition"
      isArchiveActive={false}
      onArchive={() => {}}
      onReset={() => {}}
    />
  );

  expect(screen.getByText(/signal intake/i)).toBeInTheDocument();
  expect(screen.getByText(/ignition/i)).toHaveAttribute("aria-current", "step");
});
```

**Step 2: Run test to verify it fails**

Run: `npm test tests/mission-rail.test.tsx`
Expected: FAIL because MissionRail does not exist.

**Step 3: Write minimal implementation**

Create MissionRail with a step list and active marker, plus an Archive Bay toggle.

```tsx
const steps = [
  { id: "signal-intake", label: "Signal Intake" },
  { id: "payload-config", label: "Payload Config" },
  { id: "systems-link", label: "Systems Link" },
  { id: "ignition", label: "Ignition" },
  { id: "mission-review", label: "Mission Review" },
  { id: "training-deck", label: "Training Deck" }
];
```

Update `DashboardClient` to use `MissionRail`, `TelemetryPanel`, and `getMissionStep`, and to pass `packView` from `PackViewer` into `getMissionStep`.

**Step 4: Run test to verify it passes**

Run: `npm test tests/mission-rail.test.tsx`
Expected: PASS.

**Step 5: Commit**

```bash
git add components/layout/MissionRail.tsx components/layout/TelemetryPanel.tsx components/features/DashboardClient.tsx tests/mission-rail.test.tsx
git commit -m "feat: add mission rail and telemetry"
```

---

### Task 4: Pack viewer view state (TDD)

**Files:**
- Modify: `components/features/PackViewer.tsx`
- Modify: `components/features/DashboardClient.tsx`
- Create: `tests/pack-viewer-tabs.test.tsx`

**Step 1: Write the failing test**

```ts
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { PackViewer } from "../components/features/PackViewer";

const pack = {
  id: "p1",
  blueprint: { title: "Test", topics: [] },
  exam: { totalTimeMinutes: 10, sections: [] },
  questions: [],
  notes: []
} as any;

test("shows mission review and training deck labels", () => {
  render(
    <PackViewer
      pack={pack}
      examStarted={false}
      setExamStarted={() => {}}
      examTimeLeft={null}
      examAnswers={{}}
      setExamAnswers={() => {}}
      examResults={{}}
      onAnswerCheck={() => {}}
      remediation={null}
      onRemediationRequest={() => {}}
      remediationLoading={false}
      coachMessages={[]}
      onCoachSend={() => {}}
      coachBusy={false}
      coachMode="coach"
      setCoachMode={() => {}}
      useLiveApi={false}
      setUseLiveApi={() => {}}
      liveReady={false}
      useBrowserUse={false}
      setUseBrowserUse={() => {}}
      browserUseReady={false}
      onDownloadPdf={() => {}}
    />
  );

  expect(screen.getByText(/mission review/i)).toBeInTheDocument();
  expect(screen.getByText(/training deck/i)).toBeInTheDocument();
});
```

**Step 2: Run test to verify it fails**

Run: `npm test tests/pack-viewer-tabs.test.tsx`
Expected: FAIL because labels are not present.

**Step 3: Write minimal implementation**

Add grouped headings around the existing tabs; keep the same view logic.

```tsx
<div className="flex flex-col gap-2">
  <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Mission Review</span>
  <div className="flex ...">...schedule/evidence...</div>
</div>
<div className="flex flex-col gap-2">
  <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Training Deck</span>
  <div className="flex ...">...exam/coach...</div>
</div>
```

**Step 4: Run test to verify it passes**

Run: `npm test tests/pack-viewer-tabs.test.tsx`
Expected: PASS.

**Step 5: Commit**

```bash
git add components/features/PackViewer.tsx components/features/DashboardClient.tsx tests/pack-viewer-tabs.test.tsx
git commit -m "feat: group pack viewer tabs"
```

---

### Task 5: Theme and UI primitives (visual refactor)

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Modify: `tailwind.config.mjs`
- Modify: `components/ui/Button.tsx`
- Modify: `components/ui/Card.tsx`
- Modify: `components/ui/Input.tsx`
- Modify: `components/ui/Badge.tsx`

**Step 1: Write the failing test**

Not applicable (visual/theming change). Request TDD exception from user for configuration/style changes.

**Step 2: Write minimal implementation**

- Swap fonts to a sci-fi display + technical mono.
- Update CSS variables to neon teal + amber palette.
- Add scanline/grid background utilities.
- Restyle buttons, cards, inputs, badges to new theme.

**Step 3: Run tests**

Run: `npm test`
Expected: PASS.

**Step 4: Commit**

```bash
git add app/layout.tsx app/globals.css tailwind.config.mjs components/ui/Button.tsx components/ui/Card.tsx components/ui/Input.tsx components/ui/Badge.tsx
git commit -m "style: apply mission-control theme"
```

---

### Task 6: Landing, dashboard, and share page layout polish

**Files:**
- Modify: `components/features/Hero.tsx`
- Modify: `components/features/ConfigForm.tsx`
- Modify: `components/features/JobProgress.tsx`
- Modify: `components/features/PackList.tsx`
- Modify: `app/pack/[packId]/page.tsx`

**Step 1: Write the failing test**

No new behavior planned beyond visual structure; rely on existing tests.

**Step 2: Write minimal implementation**

- Hero: launchpad layout, telemetry stats, new copy.
- ConfigForm: Signal Intake, Payload Config, Systems Link grouping.
- JobProgress: ignition meter styling.
- PackList: Archive Bay styling.
- Pack share: dark mission-style layout with export controls.

**Step 3: Run tests**

Run: `npm test`
Expected: PASS.

**Step 4: Commit**

```bash
git add components/features/Hero.tsx components/features/ConfigForm.tsx components/features/JobProgress.tsx components/features/PackList.tsx app/pack/[packId]/page.tsx
git commit -m "style: refresh mission-control layouts"
```

---

## Execution

Plan complete and saved to `docs/plans/2026-01-23-frontend-redesign-plan.md`.
Two execution options:

1. Subagent-Driven (this session) - I dispatch a fresh subagent per task with spec + quality review.
2. Parallel Session (separate) - open a new session with executing-plans and run the plan task-by-task.

Which approach?
