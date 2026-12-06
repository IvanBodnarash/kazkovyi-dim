
import processImage from "./imageProcessor";

export default function processGalleryImage(image, type = "full") {
  const originalUrl = processImage(image);

  if (!originalUrl) return null;

  const url = new URL(originalUrl);
  const isThumbnail = type === "thumbnail";

  url.searchParams.set("w", isThumbnail ? "360" : "1600");
  url.searchParams.set("h", isThumbnail ? "360" : "1200");
  url.searchParams.set("fit", isThumbnail ? "crop" : "max");
  url.searchParams.set("q", isThumbnail ? "70" : "80");
  url.searchParams.set("auto", "format");

  return url.toString();
}
