import { describe, it, expect } from "vitest";
import { attachEvidenceToNote, buildEvidenceItems } from "../lib/evidence";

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
      timestamps: ["01:20"]
    }
  ],
  keyTakeaways: [],
  citations: [
    {
      label: "Grad step",
      timestamp: "01:20",
      source: "Intro",
      url: "https://youtu.be/abc&t=80s",
      snippet: "Move opposite"
    }
  ],
  verified: true,
  visuals: []
};

describe("attachEvidenceToNote", () => {
  it("attaches evidence generated from buildEvidenceItems", () => {
    const result = attachEvidenceToNote(note as any);
    expect(result.evidence).toEqual(buildEvidenceItems(note as any));
  });
});
