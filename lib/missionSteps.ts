export type PackViewMode = "schedule" | "evidence" | "exam" | "coach";

export type MissionStepId =
  | "signal-intake"
  | "payload-config"
  | "systems-link"
  | "ignition"
  | "mission-review"
  | "training-deck";

interface MissionStepInput {
  job: unknown | null;
  pack: unknown | null;
  dashboardTab: "create" | "library";
  packView: PackViewMode;
}

export const getMissionStep = ({
  job,
  pack,
  packView
}: MissionStepInput): MissionStepId => {
  if (pack) {
    return packView === "exam" || packView === "coach"
      ? "training-deck"
      : "mission-review";
  }

  if (job) {
    return "ignition";
  }

  return "signal-intake";
};
