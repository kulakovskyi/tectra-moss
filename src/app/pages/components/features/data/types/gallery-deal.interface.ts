import { GalleryDealStage } from './gallery-deal-stage.enum';
import { GalleryRegion } from './gallery-region.enum';

export interface GalleryDeal {
  id: string;
  company: string;
  contact: string;
  owner: string;
  stage: GalleryDealStage;
  region: GalleryRegion;
  amount: number;
  probability: number;
  closeDate: string;
}
