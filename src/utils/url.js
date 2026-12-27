/**
 * Ensures external URLs include an https:// scheme and rejects dangerous protocols.
 * Returns null if the URL is empty or unsafe.
 */
export function normalizeExternalUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : /^\/\/|^www\.|^[a-z0-9.-]+\.[a-z]{2,}/i.test(trimmed)
      ? `https://${trimmed.replace(/^\/+/, "")}`
      : null;

  if (!withProtocol) return null;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    return parsed.href;
  } catch {
    return null;
  }
}
