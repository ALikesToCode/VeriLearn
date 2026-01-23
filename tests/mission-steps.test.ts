import { expect, test } from "vitest";
import { getMissionStep } from "../lib/missionSteps";

const packViewDefaults = { packView: "schedule" as const };

test("returns ignition when job exists", () => {
  const step = getMissionStep({
    job: { status: "running" } as any,
    pack: null,
    dashboardTab: "create",
    ...packViewDefaults
  });

  expect(step).toBe("ignition");
});

test("returns mission-review when pack exists and view is schedule", () => {
  const step = getMissionStep({
    job: null,
    pack: { id: "p1" } as any,
    dashboardTab: "create",
    packView: "schedule"
  });

  expect(step).toBe("mission-review");
});

test("returns training-deck when pack exists and view is exam", () => {
  const step = getMissionStep({
    job: null,
    pack: { id: "p1" } as any,
    dashboardTab: "create",
    packView: "exam"
  });

  expect(step).toBe("training-deck");
});
