import { describe, expect, it } from "vitest";
import { Group } from "three";

import { setStaticServiceComposition } from "@/components/mizvanta/ServicesPage";

describe("setStaticServiceComposition", () => {
  it("shows the active service composition without animated transforms", () => {
    const compositions = Array.from({ length: 5 }, () => new Group());
    compositions.forEach((composition) => {
      composition.rotation.set(0.2, 0.4, 0.6);
      composition.position.set(1, 1, 1);
    });

    setStaticServiceComposition(compositions, 3);

    compositions.forEach((composition, index) => {
      expect(composition.scale.x).toBe(index === 3 ? 1 : 0.001);
      expect(composition.scale.y).toBe(index === 3 ? 1 : 0.001);
      expect(composition.scale.z).toBe(index === 3 ? 1 : 0.001);
      expect(composition.position.toArray()).toEqual([0, index === 3 ? 0 : -0.2, 0]);
      expect(composition.rotation.toArray()).toEqual([0, 0, 0, "XYZ"]);
    });
  });
});
