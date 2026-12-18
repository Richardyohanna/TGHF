import { useEffect, useRef, useState, type FormEvent } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Link as LinkIcon,
  Heading2,
  Upload,
  X,
} from "lucide-react";
import type { Impact, ImpactInput } from "../../types/impact";
import { slugify, uploadImpactImage, removeImpactImage } from "../../services/impactService";
import {
  clearImpactDraft,
  getImpactDraftScope,
  loadImpactDraft,
  saveImpactDraft,
  type ImpactDraftStatus,
} from "../../services/impactDraftService";

const categories = [
  "Feed a Child",
  "Education Support",
  "Women's Skills Development",
  "Community Health",
  "Support for Displaced Communities",
  "Community Outreach",
];

interface ImpactFormProps {
  impact?: Impact | null;
  onSubmit: (input: ImpactInput) => Promise<void>;
  submitting?: boolean;
}

const ImpactForm = ({ impact, onSubmit, submitting = false }: ImpactFormProps) => {
  const [title, setTitle] = useState(impact?.title ?? "");
  const [slug, setSlug] = useState(impact?.slug ?? "");
  const [excerpt, setExcerpt] = useState(impact?.excerpt ?? "");
  const [category, setCategory] = useState(impact?.category ?? "");
  const [location, setLocation] = useState(impact?.location ?? "");
  const [impactDate, setImpactDate] = useState(impact?.impact_date ?? "");
  const [status, setStatus] = useState<"draft" | "published">(impact?.status ?? "draft");
  const [isFeatured, setIsFeatured] = useState(impact?.is_featured ?? false);
  const [featuredImage, setFeaturedImage] = useState(impact?.featured_image ?? "");
  const [featuredPath, setFeaturedPath] = useState("");
  const [gallery, setGallery] = useState<string[]>(impact?.gallery_images ?? []);
  const [error, setError] = useState("");
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [draftStatus, setDraftStatus] = useState<ImpactDraftStatus>("idle");
  const [draftReady, setDraftReady] = useState(false);
  const [pendingFeatured, setPendingFeatured] = useState<File | null>(null);
  const [pendingFeaturedPreview, setPendingFeaturedPreview] = useState("");
  const [pendingGallery, setPendingGallery] = useState<File[]>([]);
  const [pendingGalleryPreviews, setPendingGalleryPreviews] = useState<Record<string, string>>({});
  const draftKeyRef = useRef("");
  const draftTimerRef = useRef<number | null>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({ openOnClick: false, HTMLAttributes: { rel: "noopener noreferrer" } }),
    ],
    content: impact?.content ?? "",
  });

  useEffect(() => {
    let active = true;
    void getImpactDraftScope(impact?.id).then((key) => {
      if (!active) return;
      draftKeyRef.current = key;
      const draft = loadImpactDraft(key);
      if (draft) {
        setTitle(draft.title || impact?.title || "");
        setSlug(draft.slug || impact?.slug || "");
        setExcerpt(draft.excerpt || impact?.excerpt || "");
        setCategory(draft.category || impact?.category || "");
        setLocation(draft.location || impact?.location || "");
        setImpactDate(draft.impactDate || impact?.impact_date || "");
        setStatus(draft.status);
        setIsFeatured(draft.isFeatured);
        setFeaturedImage(draft.featuredImage || impact?.featured_image || "");
        setGallery(draft.gallery.length ? draft.gallery : (impact?.gallery_images ?? []));
        editor?.commands.setContent(draft.content || impact?.content || "");
      }
      setDraftReady(true);
    });
    return () => {
      active = false;
    };
  }, [
    editor,
    impact?.category,
    impact?.content,
    impact?.excerpt,
    impact?.featured_image,
    impact?.gallery_images,
    impact?.id,
    impact?.impact_date,
    impact?.location,
    impact?.slug,
    impact?.status,
    impact?.is_featured,
    impact?.title,
  ]);

  useEffect(() => {
    if (!draftReady || !draftKeyRef.current || !editor) return;
    if (draftTimerRef.current) window.clearTimeout(draftTimerRef.current);
    setDraftStatus("saving");
    draftTimerRef.current = window.setTimeout(() => {
      try {
        saveImpactDraft(draftKeyRef.current, {
          title,
          slug,
          excerpt,
          category,
          location,
          impactDate,
          status,
          isFeatured,
          featuredImage,
          gallery,
          content: editor.getHTML(),
          updatedAt: new Date().toISOString(),
        });
        setDraftStatus("saved");
      } catch {
        setDraftStatus("unable");
      }
    }, 600);
    return () => {
      if (draftTimerRef.current) window.clearTimeout(draftTimerRef.current);
    };
  }, [title, slug, excerpt, category, location, impactDate, status, isFeatured, featuredImage, gallery, editor, draftReady]);

  useEffect(() => {
    if (!editor) return;
    const saveContent = () => {
      if (!draftReady || !draftKeyRef.current) return;
      if (draftTimerRef.current) window.clearTimeout(draftTimerRef.current);
      setDraftStatus("saving");
      draftTimerRef.current = window.setTimeout(() => {
        try {
          saveImpactDraft(draftKeyRef.current, {
            title,
            slug,
            excerpt,
            category,
            location,
            impactDate,
            status,
            isFeatured,
            featuredImage,
            gallery,
            content: editor.getHTML(),
            updatedAt: new Date().toISOString(),
          });
          setDraftStatus("saved");
        } catch {
          setDraftStatus("unable");
        }
      }, 600);
    };
    editor.on("update", saveContent);
    return () => {
      editor.off("update", saveContent);
    };
  }, [editor, draftReady, title, slug, excerpt, category, location, impactDate, status, isFeatured, featuredImage, gallery]);

  const handleFeaturedUpload = async (file?: File) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Only JPG, PNG, and WebP images are supported.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Featured image must be smaller than 5 MB.");
      return;
    }
    setError("");
    if (pendingFeaturedPreview) URL.revokeObjectURL(pendingFeaturedPreview);
    setPendingFeatured(file);
    setPendingFeaturedPreview(URL.createObjectURL(file));
  };

  const handleGallerySelection = (files: FileList | null) => {
    if (!files?.length) return;
    setError("");
    const additions: File[] = [];
    for (const file of Array.from(files)) {
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        setError("Only JPG, PNG, and WebP images are supported.");
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError("Each gallery image must be smaller than 5 MB.");
        continue;
      }
      const duplicate = pendingGallery.some((item) =>
        item.name === file.name && item.size === file.size && item.lastModified === file.lastModified
      );
      if (!duplicate) additions.push(file);
    }
    if (!additions.length) return;
    setPendingGallery((current) => [...current, ...additions]);
    setPendingGalleryPreviews((current) => ({
      ...current,
      ...Object.fromEntries(additions.map((file) => [
        `${file.name}-${file.size}-${file.lastModified}`,
        URL.createObjectURL(file),
      ])),
    }));
  };

  const removePendingGalleryImage = (file: File) => {
    const key = `${file.name}-${file.size}-${file.lastModified}`;
    const preview = pendingGalleryPreviews[key];
    if (preview) URL.revokeObjectURL(preview);
    setPendingGallery((current) => current.filter((item) =>
      !(item.name === file.name && item.size === file.size && item.lastModified === file.lastModified)
    ));
    setPendingGalleryPreviews((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const removeGalleryImage = async (url: string) => {
    setGallery((current) => current.filter((item) => item !== url));
    const marker = "/tghf-impacts/";
    const index = url.indexOf(marker);
    if (index >= 0) {
      await removeImpactImage(url.slice(index + marker.length)).catch(() => undefined);
    }
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (!title.trim()) {
      setError("Impact title is required.");
      return;
    }
    if (!slug.trim()) {
      setError("Slug is required.");
      return;
    }
    setUploadProgress(pendingFeatured || pendingGallery.length ? 0 : null);
    let nextFeaturedImage = featuredImage || null;
    let nextGallery = [...gallery];
    try {
      if (pendingFeatured) {
        const uploaded = await uploadImpactImage(pendingFeatured, "featured", setUploadProgress);
        if (featuredPath) await removeImpactImage(featuredPath).catch(() => undefined);
        nextFeaturedImage = uploaded.url;
        setFeaturedImage(uploaded.url);
        setFeaturedPath(uploaded.path);
        setPendingFeatured(null);
        if (pendingFeaturedPreview) URL.revokeObjectURL(pendingFeaturedPreview);
        setPendingFeaturedPreview("");
      }

      if (pendingGallery.length) {
        const uploads = await Promise.allSettled(
          pendingGallery.map((file, index) =>
            uploadImpactImage(file, "gallery", (progress) =>
              setUploadProgress(Math.round(((index + progress / 100) / pendingGallery.length) * 100))
            )
          ),
        );
        const successful = uploads
          .filter((item): item is PromiseFulfilledResult<{ path: string; url: string }> => item.status === "fulfilled")
          .map((item) => item.value.url);
        const failedCount = uploads.filter((item) => item.status === "rejected").length;
        nextGallery = [...new Set([...nextGallery, ...successful])];
        setGallery(nextGallery);
        if (failedCount) {
          setError(`${failedCount} gallery image${failedCount === 1 ? "" : "s"} could not be uploaded. Successfully uploaded images were kept.`);
        }
        for (const preview of Object.values(pendingGalleryPreviews)) URL.revokeObjectURL(preview);
        setPendingGallery([]);
        setPendingGalleryPreviews({});
      }
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Image upload failed.");
      setUploadProgress(null);
      return;
    } finally {
      setUploadProgress(null);
    }

    await onSubmit({
      title: title.trim(),
      slug: slugify(slug),
      excerpt: excerpt.trim() || null,
      content: editor?.getHTML() || null,
      featured_image: nextFeaturedImage,
      gallery_images: nextGallery,
      category: category || null,
      location: location.trim() || null,
      impact_date: impactDate || null,
      status,
      is_featured: isFeatured,
    });
    if (draftKeyRef.current) clearImpactDraft(draftKeyRef.current);
    setDraftStatus("idle");
  };

  return (
    <form onSubmit={submit} className="space-y-6">
      {draftReady && (
        <p aria-live="polite" className={`text-xs font-bold ${draftStatus === "unable" ? "text-red-700" : "text-slate-500"}`}>
          {draftStatus === "saving"
            ? "Saving draft..."
            : draftStatus === "saved"
            ? "Draft saved"
            : draftStatus === "unable"
            ? "Unable to save draft"
            : ""}
        </p>
      )}
      {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <div className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-2">
        <label className="text-sm font-bold text-slate-700">
          Impact title *
          <input
            value={title}
            onChange={(e) => {
              const nextTitle = e.target.value;
              setTitle(nextTitle);
              if (!impact && !slug) setSlug(slugify(nextTitle));
            }}
            required
            className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#07549A]"
          />
        </label>
        <label className="text-sm font-bold text-slate-700">
          Slug *
          <input value={slug} onChange={(e) => setSlug(e.target.value)} required className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#07549A]" />
        </label>
        <label className="text-sm font-bold text-slate-700 lg:col-span-2">
          Short description
          <textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={3} className="mt-2 w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#07549A]" />
        </label>
        <label className="text-sm font-bold text-slate-700">
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#07549A]">
            <option value="">Select category</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label className="text-sm font-bold text-slate-700">
          Location
          <input value={location} onChange={(e) => setLocation(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#07549A]" />
        </label>
        <label className="text-sm font-bold text-slate-700">
          Impact date
          <input type="date" value={impactDate} onChange={(e) => setImpactDate(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#07549A]" />
        </label>
        <label className="text-sm font-bold text-slate-700">
          Publication status
          <select value={status} onChange={(e) => setStatus(e.target.value as "draft" | "published")} className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#07549A]">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </label>
        <label className="flex items-center gap-3 text-sm font-bold text-slate-700 lg:col-span-2">
          <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} className="h-4 w-4" />
          Featured impact
        </label>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="font-extrabold text-[#063B70]">Full impact story</h2>
        {editor && (
          <>
            <div className="mt-4 flex flex-wrap gap-1 border-b border-slate-200 pb-3">
              <EditorButton active={editor.isActive("heading", { level: 2 })} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} label="Heading"><Heading2 size={17} /></EditorButton>
              <EditorButton active={editor.isActive("bold")} onClick={() => editor.chain().focus().toggleBold().run()} label="Bold"><Bold size={17} /></EditorButton>
              <EditorButton active={editor.isActive("italic")} onClick={() => editor.chain().focus().toggleItalic().run()} label="Italic"><Italic size={17} /></EditorButton>
              <EditorButton active={editor.isActive("bulletList")} onClick={() => editor.chain().focus().toggleBulletList().run()} label="Bullet list"><List size={17} /></EditorButton>
              <EditorButton active={editor.isActive("orderedList")} onClick={() => editor.chain().focus().toggleOrderedList().run()} label="Numbered list"><ListOrdered size={17} /></EditorButton>
              <EditorButton active={editor.isActive("link")} onClick={() => {
                const url = window.prompt("Link URL");
                if (url) editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
              }} label="Add link"><LinkIcon size={17} /></EditorButton>
            </div>
            <EditorContent editor={editor} className="min-h-52 [&_.tiptap]:min-h-52 [&_.tiptap]:outline-none [&_.tiptap]:pt-4 [&_.tiptap_p]:mb-3 [&_.tiptap_h2]:mb-3 [&_.tiptap_h2]:mt-5 [&_.tiptap_h2]:text-xl [&_.tiptap_h2]:font-bold [&_.tiptap_ul]:list-disc [&_.tiptap_ul]:pl-6 [&_.tiptap_ol]:list-decimal [&_.tiptap_ol]:pl-6" />
          </>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="font-extrabold text-[#063B70]">Featured image</h2>
          {pendingFeaturedPreview || featuredImage ? (
            <div className="relative mt-4 overflow-hidden rounded-xl bg-slate-100">
              <img src={pendingFeaturedPreview || featuredImage} alt="Featured preview" className="aspect-[16/10] w-full object-cover" />
              <button type="button" onClick={() => {
                if (pendingFeaturedPreview) URL.revokeObjectURL(pendingFeaturedPreview);
                setPendingFeatured(null);
                setPendingFeaturedPreview("");
                setFeaturedImage("");
              }} aria-label="Remove featured image" className="absolute right-2 top-2 rounded-full bg-white p-2 text-slate-700 shadow"><X size={16} /></button>
            </div>
          ) : (
            <label className="mt-4 flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 text-slate-500 hover:border-[#07549A]">
              <Upload size={24} />
              <span className="mt-2 text-sm font-bold">Upload featured image</span>
              <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => handleFeaturedUpload(e.target.files?.[0])} />
            </label>
          )}
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-[#063B70]">Gallery images</h2>
            <label className="cursor-pointer rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-[#07549A]">
              Add images
              <input type="file" multiple accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => handleGallerySelection(e.target.files)} />
            </label>
          </div>
          {gallery.length === 0 && pendingGallery.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No gallery images added.</p>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-3">
              {gallery.map((url) => (
                <div key={url} className="relative overflow-hidden rounded-lg">
                  <img src={url} alt="Gallery preview" className="aspect-square w-full object-cover" />
                  <button type="button" onClick={() => removeGalleryImage(url)} aria-label="Remove gallery image" className="absolute right-1 top-1 rounded-full bg-white p-1.5 text-slate-700 shadow"><X size={14} /></button>
                </div>
              ))}
              {pendingGallery.map((file) => {
                const key = `${file.name}-${file.size}-${file.lastModified}`;
                return (
                  <div key={key} className="relative overflow-hidden rounded-lg">
                    <img src={pendingGalleryPreviews[key]} alt={`Pending gallery preview: ${file.name}`} className="aspect-square w-full object-cover" />
                    <button type="button" onClick={() => removePendingGalleryImage(file)} aria-label={`Remove pending gallery image ${file.name}`} className="absolute right-1 top-1 rounded-full bg-white p-1.5 text-slate-700 shadow"><X size={14} /></button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {uploadProgress !== null && <p className="text-sm font-bold text-[#07549A]">Uploading image... {uploadProgress}%</p>}
      <div className="flex justify-end">
        <button type="submit" disabled={submitting} className="min-h-11 rounded-lg bg-[#063B70] px-6 text-sm font-bold text-white hover:bg-[#07549A] disabled:opacity-60">
          {submitting ? "Saving..." : impact ? "Save Changes" : "Create Impact"}
        </button>
      </div>
    </form>
  );
};

const EditorButton = ({ active, onClick, label, children }: { active: boolean; onClick: () => void; label: string; children: React.ReactNode }) => (
  <button type="button" title={label} aria-label={label} onClick={onClick} className={`flex h-9 w-9 items-center justify-center rounded-md ${active ? "bg-[#063B70] text-white" : "text-slate-600 hover:bg-slate-100"}`}>
    {children}
  </button>
);

export default ImpactForm;
