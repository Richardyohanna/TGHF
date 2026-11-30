const mediaBaseUrl = import.meta.env.VITE_TGHF_MEDIA_BASE_URL?.trim().replace(/\/+$/, "");

export const getTghfVideoUrl = (storagePath: string, localUrl: string) => {
  if (!mediaBaseUrl) return localUrl;

  const encodedPath = storagePath
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");

  return `${mediaBaseUrl}/videos/${encodedPath}`;
};
