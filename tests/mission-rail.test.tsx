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
  expect(
    screen.getByRole("button", { name: /ignition/i })
  ).toHaveAttribute("aria-current", "step");
});
