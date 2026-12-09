export interface ImageAsset {
  src: string;
  width: number;
  height: number;
}

export interface ServiceItem {
  title: string;
  icon: ImageAsset;
}

export interface VisionFigure {
  id: string;
  className: string;
  person: ImageAsset;
}
