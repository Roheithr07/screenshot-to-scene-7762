import { describe, expect, it } from "vitest";

import { shouldPlayIntro } from "@/lib/intro-preferences";

describe("intro preferences", () => {
  it("does not replay the intro after it has played in the current session", () => {
    expect(shouldPlayIntro(true, false)).toBe(false);
  });

  it("skips the intro when reduced motion is preferred", () => {
    expect(shouldPlayIntro(false, true)).toBe(false);
  });
});