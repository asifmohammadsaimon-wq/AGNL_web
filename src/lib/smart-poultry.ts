import smartPoultryData from "@/content/smart-poultry.json";
import type { SmartFarmingContent } from "@/types/smart-farming";

export const smartPoultryContent: SmartFarmingContent = {
  ...smartPoultryData,
  features: smartPoultryData.features.map((feature) => ({
    ...feature,
    imagePosition: feature.imagePosition === "left" ? "left" : "right",
  })),
};
