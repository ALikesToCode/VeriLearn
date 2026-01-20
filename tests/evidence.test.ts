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
    {
      label: "Grad step",
      timestamp: "01:20",
      source: "Intro",
      url: "https://youtu.be/abc&t=80s",
      snippet: "Move opposite"
    }
  ],
  verified: true,
  visuals: [
    {
      url: "data:image/jpeg;base64,AAAA",
      timestamp: "01:20",
      description: "Contour plot",
      kind: "frame"
    }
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
