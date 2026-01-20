import { describe, it, expect } from "vitest";
import { buildMarathonPlan } from "../lib/schedule";

const blueprint = {
  title: "X",
  topics: [
    { id: "t1", title: "A", weight: 10, prerequisites: [], revisionOrder: 1 }
  ],
  revisionOrder: ["t1"]
};

describe("buildMarathonPlan", () => {
  it("creates checkpoints with topics", () => {
    const plan = buildMarathonPlan(blueprint as any, "2099-01-01");
    expect(plan.length).toBeGreaterThan(0);
    expect(plan[0].checkpoints.length).toBeGreaterThan(0);
  });
});
