export interface ToteItem {
  id: string;
  name: string;
  quantity: number;
  description: string;
  tags: string[];
  aiDetected?: boolean;
  confidence?: number;
  createdAt: string;
}

export interface Tote {
  id: string;
  code: string; // e.g., TL-001
  name: string;
  location: string;
  containerType: string;
  color: string;
  notes: string;
  imageUrl?: string;
  items: ToteItem[];
  updatedAt: string;
  createdAt: string;
}

export interface DetectedBox {
  id: string;
  name: string;
  description: string;
  tags: string[];
  confidence: number;
  quantity: number;
  // Percentage coords matching the square image
  box: {
    left: number;
    top: number;
    width: number;
    height: number;
  };
}

export interface AiScanPreset {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  defaultLocation: string;
  detections: DetectedBox[];
}

export type LabelFormat = "thermal-4x6" | "thermal-2x1" | "letter-sheet";
