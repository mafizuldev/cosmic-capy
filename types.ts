export interface RoadmapItem {
  phase: string;
  title: string;
  items: string[];
  status: 'completed' | 'current' | 'upcoming';
}

export interface TokenomicData {
  name: string;
  value: number;
  fill: string;
}