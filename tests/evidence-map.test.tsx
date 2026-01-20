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
  expect(screen.getAllByText("Gradient descent").length).toBeGreaterThan(0);
});
