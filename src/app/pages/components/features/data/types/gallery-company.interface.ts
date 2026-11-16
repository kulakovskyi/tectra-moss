import { GalleryIndustry } from './gallery-industry.enum';

export interface GalleryCompany {
  id: string;
  name: string;
  industry: GalleryIndustry;
  owner: string;
  openDeals: number;
  pipeline: number;
}
