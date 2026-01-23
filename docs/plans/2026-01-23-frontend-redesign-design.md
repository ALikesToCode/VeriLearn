# Frontend Redesign (Retro-Futurist Mission Control)

**Goal:** Rebuild the UI to a retro-futurist mission-control experience while keeping all features and data flow intact.

## Information Architecture
- Landing is a launchpad that funnels into the dashboard.
- Dashboard is a step-based flow:
  1) Signal Intake (playlist input)
  2) Payload Config (exam size, language, date, toggles)
  3) Systems Link (API keys + models)
  4) Ignition (job progress + resume)
  5) Mission Review (schedule + evidence)
  6) Training Deck (exam + coach/assist)
- Pack share page adopts the same visual language in a simplified layout.

## Layout Model
- Persistent left rail stepper (active step highlight).
- Central stage for the active step content.
- Right telemetry panel showing current settings, pack stats, and status.
- Mobile: stepper becomes a horizontal bar, telemetry collapses into a drawer.

## Visual Direction
- Retro-futurist console: neon teal + amber on deep navy.
- Sleek sci-fi display font + technical mono body font.
- Atmosphere via subtle grid/scanline textures, glows, and animated telemetry.
- Clear hierarchy, bold section headers, and deliberate spacing.

## Component Mapping
- `Hero` -> Launchpad with telemetry readouts.
- `ConfigForm` -> three grouped panels for Signal Intake, Payload Config, Systems Link.
- `JobProgress` -> Ignition reactor meter.
- `PackViewer` -> two-mode console (Mission Review and Training Deck).
- `PackList` -> Archive Bay list.
- `Sidebar` -> replaced by Mission Rail.
- UI primitives (`Button`, `Card`, `Input`, `Badge`) restyled to new theme.

## Data Flow
- No API shape changes.
- `DashboardClient` remains the state owner.
- Stepper state is derived from existing state (`pack`, `job`, etc).

## Error Handling
- Maintain existing error banner logic and disabled states.
- Improve visual emphasis with telemetry warning chips.

## Testing
- Update landing CTA test to match new copy.
- Add dashboard stepper test to assert Ignition highlight when job exists and Mission Review when pack exists.

