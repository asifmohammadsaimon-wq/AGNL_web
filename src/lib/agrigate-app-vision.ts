import { images } from "@/lib/agrigate-app-images";
import type { VisionFigure } from "@/types/agrigate-app";

const { people } = images.vision;

export const visionFigures: VisionFigure[] = [
  { id: "one", className: "figure-one", person: people[0] },
  { id: "two", className: "figure-two", person: people[1] },
  { id: "three", className: "figure-three", person: people[2] },
  { id: "four", className: "figure-four", person: people[3] },
];
