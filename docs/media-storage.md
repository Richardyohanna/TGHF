# TGHF media storage

The site uses optimized WebP images from `src/assets/optimized/images/` and compressed
H.264/AAC MP4 files from `src/assets/optimized/videos/`. Image sources are retained
under `src/assets/originals/images/` and `src/assets/tghf/images/`; video sources are
retained under `src/assets/originals/videos/` and `src/assets/videos/`. The incoming
MP4s in `src/assets/videos/` are excluded from Git.

Impact images uploaded through the admin are resized to at most 1920 pixels on the
longest edge and encoded as WebP at quality 86 when that reduces the file size. Smaller
source files are kept as-is. New About-page videos use tracked local MP4s from
`src/assets/optimized/videos/` until they are uploaded to external storage; their
original MP4s remain in the ignored `src/assets/videos/` folder.

About-page videos are sorted newest-first by their `publishedAt` date in
`src/data/videoData.ts`. Add that date for each new entry; the showcase sorts the list
automatically.

## Optional external video hosting

The featured videos use local optimized MP4s by default. To serve them from external
object storage instead:

1. Create a publicly readable bucket named `tghf-media` (Supabase Storage is one
   option).
2. Upload the optimized files from `src/assets/optimized/videos/` to the bucket's
   `videos/` directory, preserving filenames.
3. Configure the bucket to serve `video/mp4` and support HTTP byte-range requests.
4. Set `VITE_TGHF_MEDIA_BASE_URL` to the public bucket URL ending at the bucket root,
   for example
   `https://<project-ref>.supabase.co/storage/v1/object/public/tghf-media`.
5. Rebuild and deploy the site. The code appends `videos/<filename>` to this URL.

The public base URL is not a secret. Do not put storage service-role keys or other
credentials in a `VITE_` variable. The local optimized files remain available when the
variable is empty and are used if a configured remote video fails to load.

The exact local and remote video paths are recorded in
`src/assets/optimized/media-manifest.json`. No files have been uploaded externally;
the project has no storage provider or credentials configured.

Six additional Manjat clips are not referenced by the current site. Their originals
remain in `src/assets/originals/videos/manjat/` and are excluded from Git; they were
not recompressed or included in the production bundle.
