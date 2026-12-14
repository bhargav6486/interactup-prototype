import manifest from "./images.manifest.json";
import { GENERATED_IMAGES } from "./images.generated";

export type ImageId = keyof typeof GENERATED_IMAGES;
export type ImageKind = "gallery" | "landscape" | "hero";
export type ImageMethod = "esrgan" | "lanczos";

interface ManifestEntry {
  id: string;
  alt: string;
  caption: string;
  objectPosition: string;
  illustrative: boolean;
  usedOn: string;
  kind: ImageKind;
  priority: boolean;
}

export interface SiteImage {
  id: ImageId;
  kind: ImageKind;
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  objectPosition: string;
  illustrative: boolean;
  usedOn: string;
  priority: boolean;
  method: ImageMethod;
  nativeWidth: number;
  nativeHeight: number;
  limited: boolean;
}

const editorial = new Map(
  (manifest as unknown as ManifestEntry[]).map((entry) => [entry.id, entry])
);

/**
 * Merged, typed manifest: dimensions and files come from the image pipeline,
 * while alt text, captions and placement are edited by hand in
 * src/data/images.manifest.json. Run `npm run images` after changing either.
 */
export const IMAGES = Object.fromEntries(
  (Object.keys(GENERATED_IMAGES) as ImageId[]).map((id) => {
    const entry = editorial.get(id);
    if (!entry) {
      throw new Error(`images.manifest.json has no editorial entry for "${id}"`);
    }
    const generated = GENERATED_IMAGES[id];
    return [
      id,
      {
        id,
        kind: entry.kind,
        src: generated.src,
        srcSet: generated.srcSet,
        width: generated.width,
        height: generated.height,
        alt: entry.alt,
        caption: entry.caption,
        objectPosition: entry.objectPosition,
        illustrative: entry.illustrative,
        usedOn: entry.usedOn,
        priority: entry.priority,
        method: generated.method as ImageMethod,
        nativeWidth: generated.nativeWidth,
        nativeHeight: generated.nativeHeight,
        limited: generated.limited,
      } satisfies SiteImage,
    ];
  })
) as unknown as Record<ImageId, SiteImage>;

export function getImage(id: ImageId): SiteImage {
  return IMAGES[id];
}

export const IMAGE_IDS = Object.keys(IMAGES) as ImageId[];
