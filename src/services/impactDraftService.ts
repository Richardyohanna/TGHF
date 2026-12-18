import { supabase } from "./supabase";

export type ImpactDraftStatus = "idle" | "saving" | "saved" | "unable";

export type ImpactDraft = {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  location: string;
  impactDate: string;
  status: "draft" | "published";
  isFeatured: boolean;
  featuredImage: string;
  gallery: string[];
  content: string;
  updatedAt: string;
};

export const getImpactDraftScope = async (impactId?: string) => {
  let ownerId = "anonymous";
  if (supabase) {
    const { data } = await supabase.auth.getSession();
    ownerId = data.session?.user.id ?? "anonymous";
  }
  return `tghf-impact-draft:${ownerId}:${impactId ?? "new"}`;
};

export const loadImpactDraft = (key: string): ImpactDraft | null => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const draft = JSON.parse(raw) as Partial<ImpactDraft>;
    if (!draft || typeof draft !== "object") return null;
    return {
      title: typeof draft.title === "string" ? draft.title : "",
      slug: typeof draft.slug === "string" ? draft.slug : "",
      excerpt: typeof draft.excerpt === "string" ? draft.excerpt : "",
      category: typeof draft.category === "string" ? draft.category : "",
      location: typeof draft.location === "string" ? draft.location : "",
      impactDate: typeof draft.impactDate === "string" ? draft.impactDate : "",
      status: draft.status === "published" ? "published" : "draft",
      isFeatured: draft.isFeatured === true,
      featuredImage: typeof draft.featuredImage === "string" ? draft.featuredImage : "",
      gallery: Array.isArray(draft.gallery)
        ? draft.gallery.filter((item): item is string => typeof item === "string")
        : [],
      content: typeof draft.content === "string" ? draft.content : "",
      updatedAt: typeof draft.updatedAt === "string" ? draft.updatedAt : "",
    };
  } catch {
    window.localStorage.removeItem(key);
    return null;
  }
};

export const saveImpactDraft = (key: string, draft: ImpactDraft) => {
  window.localStorage.setItem(key, JSON.stringify(draft));
};

export const clearImpactDraft = (key: string) => {
  window.localStorage.removeItem(key);
};
