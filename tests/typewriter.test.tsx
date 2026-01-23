import React, { act } from "react";
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { useTypewriter } from "../lib/hooks";

const TypewriterProbe: React.FC<{ text: string; speed?: number }> = ({ text, speed = 10 }) => {
  const { displayText } = useTypewriter(text, speed);
  return <span data-testid="typewriter-value">{displayText}</span>;
};

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(async () => {
  await act(async () => {
    vi.runOnlyPendingTimers();
  });
  vi.useRealTimers();
});

test("restarts typing when target text changes", async () => {
  const { rerender } = render(<TypewriterProbe text="CONVERT" speed={10} />);

  await act(async () => {
    await vi.advanceTimersByTimeAsync(20);
  });

  const firstValue = screen.getByTestId("typewriter-value").textContent ?? "";
  expect(firstValue.length).toBeGreaterThan(0);
  expect("CONVERT".startsWith(firstValue)).toBe(true);

  rerender(<TypewriterProbe text="VERIFY" speed={10} />);

  await act(async () => {
    await vi.advanceTimersByTimeAsync(10);
  });

  const secondValue = screen.getByTestId("typewriter-value").textContent ?? "";
  expect(secondValue.length).toBeGreaterThan(0);
  expect("VERIFY".startsWith(secondValue)).toBe(true);
});
