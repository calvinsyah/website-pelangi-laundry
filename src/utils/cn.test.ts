import { describe, it, expect } from "vitest";
import { cn } from "./cn";

describe("cn utility", () => {
  it("merges tailwind classes correctly", () => {
    expect(cn("bg-red-500", "bg-blue-500")).toBe("bg-blue-500");
    expect(cn("px-2 py-1", { "text-white": true })).toBe("px-2 py-1 text-white");
    expect(cn("flex", false && "hidden", "items-center")).toBe("flex items-center");
  });
});
