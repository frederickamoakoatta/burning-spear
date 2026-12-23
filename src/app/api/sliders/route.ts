import { readdir, stat } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-dynamic";

const imageExtensions = new Set([".avif", ".gif", ".jpeg", ".jpg", ".png", ".webp"]);

export async function GET() {
  const sliderDirectory = path.join(process.cwd(), "public", "slider");

  try {
    const files = await readdir(sliderDirectory, { withFileTypes: true });
    const imageFiles = files
      .filter((file) => file.isFile() && imageExtensions.has(path.extname(file.name).toLowerCase()))
      .sort((first, second) => first.name.localeCompare(second.name));

    const images = await Promise.all(imageFiles.map(async (file) => {
      const filePath = path.join(sliderDirectory, file.name);
      const details = await stat(filePath);
      const version = `${details.mtimeMs}-${details.size}`;

      return `/slider/${encodeURIComponent(file.name)}?v=${version}`;
    }));

    return Response.json(images, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return Response.json([], {
      headers: { "Cache-Control": "no-store" },
    });
  }
}
