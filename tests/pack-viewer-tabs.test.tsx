import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { PackViewer } from "../components/features/PackViewer";

const pack = {
  id: "p1",
  blueprint: { title: "Test Pack", topics: [] },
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
