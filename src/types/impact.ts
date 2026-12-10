export type ImpactStatus = "draft" | "published";

export interface Impact {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  featured_image: string | null;
  gallery_images: string[];
  category: string | null;
  location: string | null;
  impact_date: string | null;
  status: ImpactStatus;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
  published_at: string | null;
}

export type ImpactInput = Omit<
  Impact,
  "id" | "created_at" | "updated_at" | "published_at"
>;
