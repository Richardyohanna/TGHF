import { useState, type FormEvent } from "react";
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

  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({ openOnClick: false, HTMLAttributes: { rel: "noopener noreferrer" } }),
    ],
    content: impact?.content ?? "",
  });

  const handleFeaturedUpload = async (file?: File) => {
    if (!file) return;
    setError("");
    setUploadProgress(0);
    try {
      const uploaded = await uploadImpactImage(file, "featured", setUploadProgress);
      if (featuredPath) await removeImpactImage(featuredPath).catch(() => undefined);
      setFeaturedImage(uploaded.url);
      setFeaturedPath(uploaded.path);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Image upload failed.");
    } finally {
      setUploadProgress(null);
    }
  };

  const handleGalleryUpload = async (files: FileList | null) => {
    if (!files?.length) return;
    setError("");
    setUploadProgress(0);
    try {
      const uploads = await Promise.all(
        Array.from(files).map((file) => uploadImpactImage(file, "gallery")),
      );
      setGallery((current) => [...current, ...uploads.map((item) => item.url)]);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Image upload failed.");
    } finally {
      setUploadProgress(null);
    }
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
    await onSubmit({
      title: title.trim(),
      slug: slugify(slug),
      excerpt: excerpt.trim() || null,
      content: editor?.getHTML() || null,
      featured_image: featuredImage || null,
      gallery_images: gallery,
      category: category || null,
      location: location.trim() || null,
      impact_date: impactDate || null,
      status,
      is_featured: isFeatured,
    });
  };

  return (
    <form onSubmit={submit} className="space-y-6">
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
          {featuredImage ? (
            <div className="relative mt-4 overflow-hidden rounded-xl bg-slate-100">
              <img src={featuredImage} alt="Featured preview" className="aspect-[16/10] w-full object-cover" />
              <button type="button" onClick={() => setFeaturedImage("")} aria-label="Remove featured image" className="absolute right-2 top-2 rounded-full bg-white p-2 text-slate-700 shadow"><X size={16} /></button>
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
              <input type="file" multiple accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => handleGalleryUpload(e.target.files)} />
            </label>
          </div>
          {gallery.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No gallery images added.</p>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-3">
              {gallery.map((url) => (
                <div key={url} className="relative overflow-hidden rounded-lg">
                  <img src={url} alt="Gallery preview" className="aspect-square w-full object-cover" />
                  <button type="button" onClick={() => removeGalleryImage(url)} aria-label="Remove gallery image" className="absolute right-1 top-1 rounded-full bg-white p-1.5 text-slate-700 shadow"><X size={14} /></button>
                </div>
              ))}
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
