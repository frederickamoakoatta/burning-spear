import { getImageProps } from "next/image";

// Used only when the slider directory has no images or the list can't be loaded.
const fallbackSlides = ["/new/burning-logo.png"];

// Shared by the preloader and the slider so both request the same image file.
export const heroImageProps = { fill: true, sizes: "100vw", quality: 88 } as const;

let loadedSlides: string[] | null = null;
let pendingSlides: Promise<string[]> | null = null;
// Keep references so the browser holds on to the decoded images.
const preloadedImages: HTMLImageElement[] = [];

async function fetchSlides(): Promise<string[]> {
  try {
    const response = await fetch("/api/sliders", { cache: "no-store" });
    const images = response.ok ? await response.json() as string[] : [];
    return images.length > 0 ? images : fallbackSlides;
  } catch {
    return fallbackSlides;
  }
}

function preloadImage(src: string, index: number): Promise<void> {
  const { props } = getImageProps({ ...heroImageProps, src, alt: "" });
  const image = new window.Image();
  image.fetchPriority = index === 0 ? "high" : "auto";
  if (props.sizes) image.sizes = props.sizes;
  if (props.srcSet) image.srcset = props.srcSet;
  image.src = props.src;
  preloadedImages.push(image);

  // A broken image should not keep the loader on screen.
  return image.decode().catch(() => undefined);
}

export function getLoadedHeroSlides(): string[] | null {
  return loadedSlides;
}

export function loadHeroSlides(): Promise<string[]> {
  pendingSlides ??= fetchSlides().then(async (slides) => {
    loadedSlides = slides;
    await Promise.all(slides.map(preloadImage));
    return slides;
  });
  return pendingSlides;
}
