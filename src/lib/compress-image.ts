// Côté navigateur : réduit une photo avant l'envoi (téléphone -> serveur).
// Une photo de 4 Mo prise au téléphone devient ~300-500 Ko en JPEG 1600 px :
// envoi rapide même en 3G/4G, et stockage Supabase économisé.
// JPEG plutôt que WebP : lu partout, y compris par le générateur d'aperçu WhatsApp
// (opengraph-image). Les visiteurs reçoivent quand même du WebP/AVIF via next/image.
// Le serveur revérifie TOUJOURS le fichier (lib/images.ts) : ceci n'est que du confort.

const MAX_SIDE = 1600;
const QUALITY = 0.85;

export async function compressImage(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas indisponible");
  // Fond blanc : un PNG transparent ne devient pas noir en JPEG
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", QUALITY));
  if (!blob) return file; // échec rare : le fichier d'origine sera contrôlé par le serveur

  const name = file.name.replace(/\.[^.]+$/, "") || "photo";
  return new File([blob], `${name}.jpg`, { type: "image/jpeg" });
}
