import { describe, expect, it } from "vitest";
import { TtlCache } from "@/lib/ttlCache";

describe("TtlCache", () => {
  it("renvoie la valeur tant que la durée de vie n'est pas écoulée", () => {
    let now = 0;
    const cache = new TtlCache<string>(1000, () => now);
    cache.set("a", "valeur");

    now = 999;
    expect(cache.get("a")).toBe("valeur");
  });

  it("expire après la durée de vie", () => {
    let now = 0;
    const cache = new TtlCache<string>(1000, () => now);
    cache.set("a", "valeur");

    now = 1000;
    expect(cache.get("a")).toBeUndefined();
  });
});
