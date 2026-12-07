export const APK_DOWNLOAD_URL =
  "https://github.com/JohannMR/Esto-es-futbol/releases/latest/download/esto-es-futbol.apk";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(src: string): string {
  if (!src.startsWith("/")) return src;
  return `${BASE_PATH}${src}`;
}
