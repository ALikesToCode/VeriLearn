import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push })
}));

beforeEach(() => {
  push.mockClear();
  globalThis.fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ packs: [] })
  }) as typeof fetch;
});

test("landing CTA routes to /dashboard", async () => {
  const { default: Home } = await import("../app/page");

  render(<Home />);

  fireEvent.click(
    screen.getByRole("button", { name: /initiate launch/i })
  );

  expect(push).toHaveBeenCalledWith("/dashboard");
});
