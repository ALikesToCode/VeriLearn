import React, { act } from "react";
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { Hero } from "../components/features/Hero";

const HERO_TEXT = "Convert lecture signals into verified exam missions.";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
});

test("hero headline reserves layout with full text", () => {
  render(<Hero onStart={() => {}} />);

  const reserved = screen.getByTestId("hero-headline-reserved");
  expect(reserved).toHaveTextContent(HERO_TEXT);
});

test("hero headline renders the animated text layer", async () => {
  render(<Hero onStart={() => {}} />);

  const display = screen.getByTestId("hero-headline-display");

  await act(async () => {
    await vi.advanceTimersByTimeAsync(40);
  });

  const value = display.textContent ?? "";
  expect(value.length).toBeGreaterThan(0);
  expect(HERO_TEXT.startsWith(value)).toBe(true);
});
