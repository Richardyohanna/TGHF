import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

function readEnvFile(fileName) {
  if (!fs.existsSync(fileName)) return {};
  return Object.fromEntries(
    fs.readFileSync(fileName, "utf8")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#") && line.includes("="))
      .map((line) => {
        const separator = line.indexOf("=");
        const key = line.slice(0, separator).trim();
        let value = line.slice(separator + 1).trim();
        if ((value.startsWith("\"") && value.endsWith("\"")) ||
            (value.startsWith("'") && value.endsWith("'"))) {
          value = value.slice(1, -1);
        }
        return [key, value];
      }),
  );
}

const env = { ...readEnvFile(".env"), ...process.env };
const supabaseUrl = env.VITE_SUPABASE_URL;
const serviceRoleKey = env.SUPABASE_SERVICE_ROLE_KEY;
const dryRun = process.argv.includes("--dry-run");

if (!supabaseUrl) throw new Error("VITE_SUPABASE_URL is missing.");
if (!serviceRoleKey) throw new Error("SUPABASE_SERVICE_ROLE_KEY is missing.");

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const image = (file) => path.resolve("src/assets", file);

const optimized = (file) => `optimized/images/${file}`;
const asset = (file) => `tghf/images/${file}`;

const html = (paragraphs) => paragraphs
  .map((paragraph) => `<p>${paragraph.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>`)
  .join("");

const stories = [
  {
    title: "From Farm to School: Nourishing Kids. Rescuing Food.",
    slug: "from-farm-to-school",
    category: "Feed a Child",
    location: "RACO Child Orphanage, Ibeju-Lekki, Lagos State",
    excerpt: "In 2026, TGHF partnered with Manjat Group and RACO Child Orphanage to coordinate farm produce and pantry staples for the home's kitchen, alongside contributions from other food businesses.",
    impactDate: "2026-11-12",
    status: "published",
    isFeatured: true,
    featuredFile: optimized("13.webp"),
    galleryFiles: [
      optimized("manjat_partnership.webp"),
      ...Array.from({ length: 14 }, (_, index) => optimized(`manjat/manjat${index + 1}.webp`)),
      optimized("from-farm-to-school.webp"),
      optimized("13.webp"),
      optimized("13a.webp"),
      optimized("5.webp"),
    ],
    content: html([
      "TGHF partnered with Manjat Group and RACO Child Orphanage to connect food contributions with a home caring for children. Photographs document the partnership and a visit to Manjat Group's farm.",
      "A delivery arranged with Manjat Group included yam, rice and beans. A later collection brought tomatoes, garri, sweet potatoes, onions and eggs from Eden Farms, Limlim Foods, Halim Poultry and Profundis Farm.",
      "TGHF coordinates regular collections with its partners and can arrange additional collections when produce is available.",
    ]),
  },
  {
    title: "Project 100 Initiative at LEA Primary School",
    slug: "project-100-lea-primary",
    category: "Education Support",
    location: "LEA Primary School, Zhidu",
    excerpt: "Through the Project 100 Initiative, children at LEA Primary School in Zhidu received educational support during 2025.",
    impactDate: "2025-01-01",
    status: "published",
    isFeatured: true,
    featuredFile: optimized("42.webp"),
    galleryFiles: [optimized("42.webp")],
    content: html([
      "Through the Project 100 Initiative, children at LEA Primary School in Zhidu received support during 2025.",
      "The available project record confirms the school and educational support, but does not include further details about the specific assistance or follow-up learning outcomes.",
    ]),
  },
  {
    title: "RACO Back-to-School Campaign",
    slug: "raco-back-to-school",
    category: "Education Support",
    location: "Ibeju-Lekki, Lagos State",
    excerpt: "TGHF led donor and partnership outreach to support the education of children under the care of RACO Child Orphanage.",
    impactDate: "2026-01-01",
    status: "published",
    isFeatured: false,
    galleryFiles: [],
    content: html([
      "Ahead of the school session that began on 7 September 2026, RACO identified education needs for nursery and primary pupils, secondary students and boarding students.",
      "The sponsorship appeal highlighted school fees, books, stationery, uniforms, boarding expenses and examination costs.",
      "On 16 November 2026, TGHF prepared a bank instruction for education support funding for RACO.",
    ]),
  },
  {
    title: "Vocational Skills and Financial Literacy in Yaba",
    slug: "yaba-skills-and-financial-literacy",
    category: "Women's Skills Development",
    location: "Yaba, Abaji, Federal Capital Territory",
    excerpt: "Rural women in Yaba, Abaji, participated in vocational skills training and financial literacy education.",
    impactDate: null,
    status: "published",
    isFeatured: false,
    galleryFiles: [],
    content: html([
      "Rural women in Yaba, Abaji, took part in vocational skills training alongside financial literacy education.",
      "The available project information does not specify the training subjects or include follow-up outcomes.",
    ]),
  },
  {
    title: "Catering and Skills Acquisition with Project 100 Initiatives",
    slug: "project-100-catering-training",
    category: "Women's Skills Development",
    location: "Makurdi, Benue State",
    excerpt: "In 2025, TGHF partnered with Project 100 Initiatives to facilitate catering and practical skills training for women in Makurdi.",
    impactDate: "2025-01-01",
    status: "published",
    isFeatured: true,
    featuredFile: optimized("cake.webp"),
    galleryFiles: [],
    content: html([
      "TGHF partnered with Project 100 Initiatives to deliver catering and practical-skills training for women in Makurdi during 2025.",
      "The activity recorded 25 participants. The available information does not include follow-up employment or income outcomes.",
    ]),
  },
  {
    title: "Diabetes Awareness for Women",
    slug: "diabetes-awareness-area-1",
    category: "Community Health",
    location: "Area 1 IDP Camp, Abuja",
    excerpt: "TGHF held a diabetes awareness activity for women at Area 1 IDP Camp in Abuja.",
    impactDate: "2025-01-01",
    status: "published",
    isFeatured: false,
    galleryFiles: [],
    content: html([
      "TGHF held a diabetes-awareness activity for women at Area 1 IDP Camp in Abuja during 2025.",
      "The available project information does not describe the session in further detail or include follow-up outcomes.",
    ]),
  },
  {
    title: "Support for People Displaced from Yelewata",
    slug: "yelewata-displaced-support",
    category: "Support for Displaced Communities",
    location: "Yelewata, Benue State",
    excerpt: "TGHF provided support to people displaced from Yelewata, Benue State.",
    impactDate: null,
    status: "published",
    isFeatured: false,
    galleryFiles: [],
    content: html([
      "TGHF provided support to people displaced from Yelewata, Benue State.",
      "The available record does not specify what the support included, when it took place or what follow-up was recorded.",
    ]),
  },
  {
    title: "Girls' Education and Opportunity Outreach",
    slug: "girls-education-outreach",
    category: "Education Support",
    location: null,
    excerpt: "Photographs document a school gathering with messages supporting girls' education and opportunity.",
    impactDate: null,
    status: "published",
    isFeatured: true,
    featuredFile: optimized("25.webp"),
    galleryFiles: [
      optimized("25.webp"),
      optimized("27.webp"),
      optimized("28.webp"),
      optimized("30.webp"),
      optimized("31.webp"),
    ],
    content: html([
      "Project photographs show students gathered with a community representative carrying messages including “Girls Deserve Education Too” and “Girls Deserve Opportunities Too.”",
      "The available materials do not identify the school or date or record follow-up outcomes.",
    ]),
  },
  {
    title: "Community Outreach Visit",
    slug: "community-outreach-visit",
    category: "Community Outreach",
    location: null,
    excerpt: "A project photograph records a TGHF volunteer with a carton among community members.",
    impactDate: null,
    status: "published",
    isFeatured: true,
    featuredFile: asset("22.jpeg"),
    galleryFiles: [asset("22.jpeg")],
    content: html([
      "A photograph shows a TGHF volunteer holding a carton among community members gathered indoors.",
      "The location, date, contents and purpose of the visit are not identified in the available project record.",
    ]),
  },
];

const report = {
  discovered: stories.length,
  alreadyPresent: 0,
  newStories: 0,
  updatedStories: 0,
  featuredImages: 0,
  galleryImages: 0,
  missingFiles: [],
  failures: [],
};

async function uploadFile(relativeFile, storagePath) {
  const filePath = image(relativeFile);
  if (!fs.existsSync(filePath)) {
    report.missingFiles.push(relativeFile);
    return null;
  }
  const bytes = fs.readFileSync(filePath);
  const extension = path.extname(relativeFile).slice(1).toLowerCase();
  const contentType = extension === "jpg" || extension === "jpeg"
    ? "image/jpeg"
    : extension === "png"
    ? "image/png"
    : "image/webp";
  if (!dryRun) {
    const { error } = await supabase.storage
      .from("tghf-impacts")
      .upload(storagePath, bytes, { contentType, cacheControl: "3600", upsert: true });
    if (error && error.message !== "The resource already exists") {
      throw error;
    }
  }
  const { data } = supabase.storage.from("tghf-impacts").getPublicUrl(storagePath);
  return data.publicUrl;
}

for (const story of stories) {
  try {
    const { data: existing } = await supabase
      .from("impacts")
      .select("*")
      .eq("slug", story.slug)
      .maybeSingle();
    if (existing) report.alreadyPresent++;

    let featuredImage = existing?.featured_image ?? null;
    let gallery = Array.isArray(existing?.gallery_images) ? existing.gallery_images : [];
    const uploadedGallery = [];

    for (const [index, relativeFile] of story.galleryFiles.entries()) {
      const safeName = path.basename(relativeFile).replace(/[^a-zA-Z0-9_.-]/g, "-");
      const publicUrl = await uploadFile(
        relativeFile,
        `historical/${story.slug}/gallery-${String(index + 1).padStart(2, "0")}-${safeName}`,
      );
      if (publicUrl) {
        uploadedGallery.push(publicUrl);
        report.galleryImages++;
      }
    }

    if (story.featuredFile) {
      const safeName = path.basename(story.featuredFile).replace(/[^a-zA-Z0-9_.-]/g, "-");
      const publicUrl = await uploadFile(
        story.featuredFile,
        `historical/${story.slug}/featured-${safeName}`,
      );
      if (publicUrl) {
        featuredImage = featuredImage || publicUrl;
        report.featuredImages++;
      }
    }

    if (!gallery.length && uploadedGallery.length) gallery = uploadedGallery;
    if (!featuredImage && uploadedGallery.length) featuredImage = uploadedGallery[0];

    if (dryRun) continue;

    const payload = existing
      ? {
          excerpt: existing.excerpt || story.excerpt,
          content: existing.content || story.content,
          category: existing.category || story.category,
          location: existing.location || story.location,
          impact_date: existing.impact_date || story.impactDate,
          featured_image: existing.featured_image || featuredImage,
          gallery_images: existing.gallery_images?.length ? existing.gallery_images : gallery,
          status: existing.status === "draft" ? "draft" : existing.status || story.status,
          is_featured: existing.is_featured ?? story.isFeatured,
        }
      : {
          title: story.title,
          slug: story.slug,
          excerpt: story.excerpt,
          content: story.content,
          category: story.category,
          location: story.location,
          impact_date: story.impactDate,
          featured_image: featuredImage,
          gallery_images: gallery,
          status: story.status,
          is_featured: story.isFeatured,
          published_at: new Date().toISOString(),
        };

    if (existing) {
      const { error } = await supabase.from("impacts").update(payload).eq("id", existing.id);
      if (error) throw error;
      report.updatedStories++;
    } else {
      const { error } = await supabase.from("impacts").insert(payload);
      if (error) throw error;
      report.newStories++;
    }
  } catch (error) {
    report.failures.push({ slug: story.slug, message: error instanceof Error ? error.message : String(error) });
  }
}

console.log(JSON.stringify(report, null, 2));
