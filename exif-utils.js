export function formatOf(file) {
  if (!file || typeof file.name !== "string") return "";
  const name = file.name.toLowerCase(), type = String(file.type || "").toLowerCase();
  if (type === "image/jpeg" || /\.(jpe?g)$/.test(name)) return "JPEG";
  if (type === "image/png" || name.endsWith(".png")) return "PNG";
  if (/heic|heif/.test(type) || /\.(heic|heif)$/.test(name)) return "HEIC";
  return "";
}
export function shutter(value) {
  const input = String(value).trim();
  if (input.includes("/")) {
    const parts = input.split("/");
    if (parts.length === 2) {
      const [n, d] = parts.map(Number);
      if (Number.isFinite(n) && Number.isFinite(d) && n > 0 && d > 0) return [n, d];
    }
  } else {
    const seconds = Number(input);
    if (Number.isFinite(seconds) && seconds > 0) return [Math.round(seconds * 1e5), 1e5];
  }
  throw new Error("Use shutter format 1/250 or 0.004");
}
export function escapeText(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

export function filterSupportedFiles(files) {
  return Array.from(files || []).filter(file => Boolean(formatOf(file)));
}
