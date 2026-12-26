import { expect, it } from "vitest";
import { uniqueLines } from "../index";

it("keeps the first occurrence of each nonempty line after normalizing spaces", () => {
  expect(uniqueLines("  red   pepper\r\n\nsalt\nred pepper ")).toEqual([
    "red pepper",
    "salt",
  ]);
});
