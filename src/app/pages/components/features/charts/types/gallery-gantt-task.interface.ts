export interface GalleryGanttTask {
  id: string;
  kind: string;
  company: string;
  startDay: number;
  days: number;
  progress: number;
  milestone?: boolean;
}
