# Evidence Map + Diagram Reasoning Design

**Goal:** Ship a lecture-level Evidence Map that links claims to timestamped citations and visual keyframes, then enriches key visuals with diagram reasoning. Add a marathon-style study plan view that highlights checkpoints and remediation triggers.

**Context:** VeriLearn already generates transcript-grounded notes, citations, and visual references (storyboards/frames). Verification exists at the note and question level but is not surfaced as a structured evidence chain in the UI.

## Scope

**In scope**
- Evidence cards per lecture section (claim → timestamps → citations → visuals → verification badge).
- Timeline rail that anchors evidence cards to timestamps and visuals.
- Diagram reasoning for frame-backed visuals (optional, capped per lecture).
- Marathon plan enhancements in the Schedule view (checkpoints + remediation cues).

**Out of scope**
- Full evidence graph across lectures.
- New storage layers beyond the existing Pack schema.
- Automated remediation execution (only surfacing cues + existing remediation endpoint).

## Data model changes

- Extend `NoteDocument` with an `evidence` array and optional `diagramInsights`.
- Evidence items derived from `NoteSection` and `Citation` data.
- Diagram insights stored per evidence item (one per visual, capped).

Proposed types (TS):
- `EvidenceItem`: `id`, `sectionHeading`, `bullets`, `timestamps`, `citations`, `visuals`, `verification`.
- `DiagramInsight`: `visualUrl`, `title`, `explanation`, `whyItMatters`.

## Evidence extraction pipeline

1. **Input:** `NoteDocument`, `NoteSection[]`, `Citation[]`, `VisualReference[]`.
2. **Mapping:**
   - For each `NoteSection`, create one EvidenceItem.
   - Match citations by timestamp; fallback to first 1–2 citations if no exact match.
   - Match visuals by timestamp; fallback to note-level visuals.
3. **Verification:** use `note.verified` to mark evidence items as supported or needs-review.

## Diagram reasoning

- Trigger only when a visual is a captured frame (`kind === "frame"`) or data URL.
- Use Gemini Pro to describe: (a) what the diagram shows, (b) key labels/relationships, (c) why it matters for the claim.
- Cap to 1–2 visuals per lecture to control cost.
- Soft-fail: if diagram reasoning fails, surface the evidence item without insights.

## UI/UX

**Evidence Map tab** (new PackViewer mode)
- Split layout: left rail with timestamps + thumbnails; right column with evidence cards.
- Each card shows section heading, bullets, citation chips, verification badge, and visuals.
- Clicking a timeline item scrolls to the card.
- Diagram insights render beneath visuals (callout styling).

**Schedule tab** enhancements
- Add “Marathon checkpoints” row showing pacing and remediation triggers.
- For each day, show a “checkpoint question set” cue and link to remediation flow after exam attempt.

## Error handling + fallbacks

- If citations/visuals missing, still render evidence cards with placeholder state.
- If diagram reasoning fails, omit insights and log a warning.
- If timeline has no timestamps, hide the rail and show cards only.

## Performance

- Cap visuals per lecture and lazy-load image thumbnails.
- Reuse existing frame capture + storyboard logic.
- Avoid extra Gemini calls unless diagram insights enabled.

## Testing plan

- Unit tests for evidence extraction (timestamp matching, fallback behavior).
- Unit tests for diagram reasoning input sanitization (data URL parsing).
- UI snapshot/logic tests for Evidence Map rendering (minimal smoke coverage).

## Demo narrative alignment

1. Evidence Map tab shows claims tied to timestamps + frames.
2. Diagram reasoning appears for key visual.
3. Schedule tab shows marathon checkpoints and remediation triggers.
