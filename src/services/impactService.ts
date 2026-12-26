import { supabase } from "./supabase";
import type { Impact, ImpactInput } from "../types/impact";

const impacts = () => supabase?.from("impacts");

export const slugify = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const listPublicImpacts = async () => {
  if (!supabase) return [];
  const { data, error } = await impacts()!
    .select("*")
    .eq("status", "published")
    .order("impact_date", { ascending: false })
    .order("published_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Impact[];
};

export const getPublicImpact = async (slug: string) => {
  if (!supabase) return null;
  const { data, error } = await impacts()!
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error) throw error;
  return (data as Impact | null) ?? null;
};

export const listAdminImpacts = async () => {
  if (!supabase) return [];
  const { data, error } = await impacts()!
    .select("*")
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Impact[];
};

export const getAdminImpact = async (id: string) => {
  if (!supabase) return null;
  const { data, error } = await impacts()!
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return (data as Impact | null) ?? null;
};

export const saveImpact = async (input: ImpactInput, id?: string) => {
  if (!supabase) throw new Error("Supabase is not configured.");
  const payload = {
    ...input,
    slug: slugify(input.slug || input.title),
    published_at:
      input.status === "published"
        ? new Date().toISOString()
        : null,
  };

  const query = id
    ? impacts()!.update(payload).eq("id", id).select().single()
    : impacts()!.insert(payload).select().single();
  const { data, error } = await query;
  if (error) throw error;
  return data as Impact;
};

export const deleteImpact = async (impact: Impact) => {
  if (!supabase) throw new Error("Supabase is not configured.");
  const urls = [
    impact.featured_image,
    ...(impact.gallery_images ?? []),
  ].filter((url): url is string => Boolean(url));
  const marker = "/tghf-impacts/";
  const paths = urls
    .map((url) => {
      const index = url.indexOf(marker);
      return index >= 0 ? url.slice(index + marker.length) : null;
    })
    .filter((path): path is string => Boolean(path));

  const { error } = await impacts()!.delete().eq("id", impact.id);
  if (error) throw error;

  if (paths.length) {
    const { error: storageError } = await supabase.storage
      .from("tghf-impacts")
      .remove(paths);
    if (storageError) throw storageError;
  }
};

export const uploadImpactImage = async (
  file: File,
  folder: "featured" | "gallery",
  onProgress?: (progress: number) => void,
) => {
  if (!supabase) throw new Error("Supabase is not configured.");
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  if (!allowedTypes.includes(file.type)) {
    throw new Error("Only JPG, PNG, and WebP images are supported.");
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Each image must be smaller than 5 MB.");
  }

  onProgress?.(10);
  const uploadFile = await optimizeImpactImage(file);
  onProgress?.(20);
  const extension = uploadFile.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${folder}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage
    .from("tghf-impacts")
    .upload(path, uploadFile, {
      cacheControl: "3600",
      upsert: false,
      contentType: uploadFile.type,
    });
  if (error) throw error;
  onProgress?.(100);

  const {
    data: { publicUrl },
  } = supabase.storage.from("tghf-impacts").getPublicUrl(path);
  return { path, url: publicUrl };
};

const optimizeImpactImage = async (file: File) => {
  const image = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 1920 / Math.max(image.width, image.height));
    const width = Math.round(image.width * scale);
    const height = Math.round(image.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not prepare the image for upload.");

    context.drawImage(image, 0, 0, width, height);
    const optimized = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error("Could not optimize the image for upload."));
            return;
          }
          resolve(blob);
        },
        "image/webp",
        0.86,
      );
    });
    if (optimized.type !== "image/webp") {
      throw new Error("This browser cannot encode WebP images.");
    }
    if (optimized.size >= file.size) return file;

    const baseName = file.name.replace(/\.[^.]+$/, "");
    return new File([optimized], `${baseName}.webp`, {
      type: "image/webp",
      lastModified: file.lastModified,
    });
  } finally {
    image.close();
  }
};

export const removeImpactImage = async (path: string) => {
  if (!supabase) throw new Error("Supabase is not configured.");
  const { error } = await supabase.storage
    .from("tghf-impacts")
    .remove([path]);
  if (error) throw error;
};

export const notifyImpactStatus = async (
  action: "published" | "updated" | "unpublished",
  impact: Impact,
) => {
  if (!supabase) return;
  const { error } = await supabase.functions.invoke("send-impact-notification", {
    body: { action, impact },
  });
  if (error) console.error("Impact notification failed:", error.message);
};
