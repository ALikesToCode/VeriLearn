import { describe, it, expect } from "vitest";
import { extractInlineImage } from "../lib/evidence";

describe("extractInlineImage", () => {
  it("extracts inline image data from data URLs", () => {
    const result = extractInlineImage({
      url: "data:image/jpeg;base64,AAAA",
      timestamp: "01:20",
      description: "test",
      kind: "frame"
    } as any);
    expect(result?.mimeType).toBe("image/jpeg");
    expect(result?.data).toBe("AAAA");
  });

  it("returns null for non-data URLs", () => {
    const result = extractInlineImage({
      url: "https://example.com/img.jpg",
      timestamp: "01:20",
      description: "test"
    } as any);
    expect(result).toBeNull();
  });
});
