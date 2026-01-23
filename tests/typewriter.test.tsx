import React from "react";
import { render, screen } from "@testing-library/react";
import { act } from "react-dom/test-utils";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { useTypewriter } from "../lib/hooks";

const TypewriterProbe: React.FC<{ text: string; speed?: number }> = ({ text, speed = 10 }) => {
  const { displayText } = useTypewriter(text, speed);
  return <span data-testid="typewriter-value">{displayText}</span>;
};

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.runOnlyPendingTimers();
  vi.useRealTimers();
});

test("restarts typing when target text changes", () => {
  const { rerender } = render(<TypewriterProbe text="CONVERT" speed={10} />);

  act(() => {
    vi.advanceTimersByTime(20);
  });

  rerender(<TypewriterProbe text="VERIFY" speed={10} />);

  act(() => {
    vi.advanceTimersByTime(10);
  });

  expect(screen.getByTestId("typewriter-value")).toHaveTextContent("V");
});
