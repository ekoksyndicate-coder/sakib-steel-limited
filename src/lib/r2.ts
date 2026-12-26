/**
 * Cloudflare R2 media URL builder for Sakib Steel Limited.
 * Resolves static/local assets seamlessly in development and switches to R2 CDN in production.
 */
export function getMediaUrl(path: string): string {
  const baseUrl = process.env.R2_PUBLIC_URL?.replace(/\/$/, "");
  if (!baseUrl || path.startsWith("/images/")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${normalized}`;
}

export const R2_CONFIG = {
  bucket: process.env.R2_BUCKET_NAME ?? "sakib-steel-media",
  endpoint: process.env.R2_ACCOUNT_ID
    ? `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`
    : "",
} as const;
