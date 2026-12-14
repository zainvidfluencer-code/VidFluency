import { createShareImage, shareImageSize } from "@/lib/share-image";

export const dynamic = "force-static";
export const alt = "Vidfluencer V icon with the UGC campaign offer";
export const size = shareImageSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createShareImage();
}
