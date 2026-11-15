import { DealOwner } from './deal.dto';

export interface DealComment {
  id: string;
  dealId: string;
  author: DealOwner;
  text: string;
  createdAt: string;
}

export interface DealCommentDraft {
  text: string;
}

export interface DealFile {
  id: string;
  dealId: string;
  name: string;
  type: string;
  size: number;
  url: string;
  uploadedBy: string;
  uploadedAt: string;
}
