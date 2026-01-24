import React from "react";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { Hero } from "../components/features/Hero";

test("hero uses responsive sizing variables for headline and CTAs", () => {
  const { container } = render(<Hero onStart={() => {}} />);

  const section = container.querySelector("section");
  expect(section).toBeTruthy();
  expect(section as HTMLElement).toHaveClass("hero-scale");

  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading).toHaveClass("text-[var(--hero-h1-size)]");

  const copy = screen.getByText(/Feed a playlist/i);
  expect(copy).toHaveClass("text-[var(--hero-body-size)]");

  const primaryCta = screen.getByRole("button", { name: /initiate launch/i });
  expect(primaryCta).toHaveClass("h-[var(--hero-cta-height)]");
  expect(primaryCta).toHaveClass("!px-[var(--hero-cta-x)]");
  expect(primaryCta).toHaveClass("!text-[var(--hero-cta-text)]");
});
