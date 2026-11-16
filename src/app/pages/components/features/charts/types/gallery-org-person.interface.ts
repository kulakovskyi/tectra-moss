export interface GalleryOrgPerson {
  id: string;
  name: string | null;
  role: string;
  team: string;
  reports: GalleryOrgPerson[];
}
