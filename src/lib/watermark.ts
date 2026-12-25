/**
 * Client-side photo watermarking.
 *
 * Every photo the breeder uploads is stamped before it leaves the browser, so
 * a stolen image still carries the cattery name. The canvas work is deliberately
 * dependency-free and runs only in the browser — this module must never be
 * imported by a server component.
 */

export const WATERMARK_BRAND = "Velvet Pixie Cattery";
export const WATERMARK_DOMAIN = "velvetpixiecattery.com";
export const WATERMARK_LINE = `${WATERMARK_BRAND} • ${WATERMARK_DOMAIN}`;

export const MAX_OUTPUT_WIDTH = 1600;
export const DEFAULT_QUALITY = 0.86;
export const MAX_INPUT_BYTES = 25 * 1024 * 1024;

export type WatermarkMode = "both" | "diagonal" | "corner";

export type WatermarkOptions = {
  maxWidth?: number;
  quality?: number;
  mode?: WatermarkMode;
};

export type WatermarkedImage = {
  blob: Blob;
  type: string;
  width: number;
  height: number;
  originalWidth: number;
  originalHeight: number;
  bytes: number;
  extension: "webp" | "jpg";
};

export type WatermarkLayout = {
  width: number;
  height: number;
  scale: number;
  angle: number;
  tile: { fontSize: number; step: number; alpha: number };
  corner: { fontSize: number; domainFontSize: number; padding: number; alpha: number };
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * Pure layout maths, split out so it can be tested without a canvas. Sizes are
 * proportional to the output width, which keeps the mark readable on a phone
 * screenshot and discreet on a 1600px hero.
 */
export function computeWatermarkLayout(
  naturalWidth: number,
  naturalHeight: number,
  maxWidth: number = MAX_OUTPUT_WIDTH,
): WatermarkLayout {
  if (!Number.isFinite(naturalWidth) || !Number.isFinite(naturalHeight) || naturalWidth <= 0 || naturalHeight <= 0) {
    throw new Error("That file is not a readable image.");
  }

  const scale = Math.min(1, maxWidth / naturalWidth);
  const width = Math.max(1, Math.round(naturalWidth * scale));
  const height = Math.max(1, Math.round(naturalHeight * scale));

  const tileFontSize = clamp(Math.round(width * 0.018), 11, 28);

  return {
    width,
    height,
    scale,
    angle: -Math.PI / 6,
    tile: {
      fontSize: tileFontSize,
      step: Math.round(tileFontSize * 7),
      alpha: 0.1,
    },
    corner: {
      fontSize: clamp(Math.round(width * 0.021), 13, 34),
      domainFontSize: clamp(Math.round(width * 0.0135), 10, 21),
      padding: Math.round(width * 0.026),
      alpha: 0.82,
    },
  };
}

type Decoded = {
  source: CanvasImageSource;
  width: number;
  height: number;
  release: () => void;
};

async function decode(file: Blob): Promise<Decoded> {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file);
      return { source: bitmap, width: bitmap.width, height: bitmap.height, release: () => bitmap.close() };
    } catch {
      // Safari has historically failed on some HEIC/JPEG variants; fall through.
    }
  }

  const url = URL.createObjectURL(file);
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("That file is not a readable image."));
      element.src = url;
    });
    return {
      source: image,
      width: image.naturalWidth,
      height: image.naturalHeight,
      release: () => URL.revokeObjectURL(url),
    };
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
}

function drawDiagonalTiles(context: CanvasRenderingContext2D, layout: WatermarkLayout) {
  const { width, height, angle, tile } = layout;
  const radius = Math.ceil(Math.hypot(width, height) / 2);

  context.save();
  context.translate(width / 2, height / 2);
  context.rotate(angle);
  context.font = `500 ${tile.fontSize}px Georgia, "Times New Roman", serif`;
  context.textAlign = "center";
  context.textBaseline = "middle";

  // Horizontal spacing follows the measured text so the lattice stays even.
  const xStep = Math.max(120, context.measureText(WATERMARK_LINE).width + tile.fontSize * 3);
  const yStep = Math.max(48, tile.step);

  for (let row = 0, y = -radius; y <= radius; row += 1, y += yStep) {
    const offset = row % 2 === 0 ? 0 : xStep / 2;
    for (let x = -radius - xStep; x <= radius + xStep; x += xStep) {
      context.fillStyle = `rgba(255, 255, 255, ${tile.alpha})`;
      context.fillText(WATERMARK_LINE, x + offset, y);
      context.fillStyle = `rgba(30, 27, 24, ${tile.alpha * 0.5})`;
      context.fillText(WATERMARK_LINE, x + offset + 1, y + 1);
    }
  }

  context.restore();
}

function drawCornerMark(context: CanvasRenderingContext2D, layout: WatermarkLayout) {
  const { width, height, corner } = layout;
  const x = width - corner.padding;
  const y = height - corner.padding;

  context.save();
  context.textAlign = "right";
  context.textBaseline = "alphabetic";
  context.shadowColor = "rgba(20, 18, 16, 0.55)";
  context.shadowBlur = Math.max(4, corner.fontSize * 0.4);
  context.shadowOffsetY = 1;

  context.fillStyle = `rgba(250, 248, 245, ${corner.alpha})`;
  context.font = `600 ${corner.fontSize}px Georgia, "Times New Roman", serif`;
  context.fillText(WATERMARK_BRAND, x, y - Math.round(corner.domainFontSize * 1.35));

  context.fillStyle = `rgba(198, 167, 122, ${corner.alpha})`;
  context.font = `500 ${corner.domainFontSize}px ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`;
  context.fillText(WATERMARK_DOMAIN, x, y);

  context.restore();
}

function encode(canvas: HTMLCanvasElement, quality: number): Promise<{ blob: Blob; type: string }> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (webp) => {
        if (webp && webp.type === "image/webp") {
          resolve({ blob: webp, type: webp.type });
          return;
        }
        // Older Safari returns null or a PNG for "image/webp".
        canvas.toBlob(
          (fallback) => {
            if (fallback) resolve({ blob: fallback, type: "image/jpeg" });
            else reject(new Error("This browser could not encode the photo."));
          },
          "image/jpeg",
          quality,
        );
      },
      "image/webp",
      quality,
    );
  });
}

/**
 * Stamp and re-encode a photo. Returns a WebP (JPEG on browsers without WebP
 * encoding) capped at `maxWidth`, ready to upload as-is.
 */
export async function watermarkImage(
  file: Blob,
  options: WatermarkOptions = {},
): Promise<WatermarkedImage> {
  const { maxWidth = MAX_OUTPUT_WIDTH, quality = DEFAULT_QUALITY, mode = "both" } = options;

  if (!file.type.startsWith("image/")) {
    throw new Error("Only image files can be watermarked.");
  }
  if (file.size > MAX_INPUT_BYTES) {
    throw new Error("That photo is larger than 25 MB. Resize it before uploading.");
  }

  const decoded = await decode(file);
  try {
    const layout = computeWatermarkLayout(decoded.width, decoded.height, maxWidth);
    const canvas = document.createElement("canvas");
    canvas.width = layout.width;
    canvas.height = layout.height;

    const context = canvas.getContext("2d");
    if (!context) throw new Error("This browser could not open a drawing surface.");

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    context.drawImage(decoded.source, 0, 0, layout.width, layout.height);

    if (mode === "both" || mode === "diagonal") drawDiagonalTiles(context, layout);
    if (mode === "both" || mode === "corner") drawCornerMark(context, layout);

    const { blob, type } = await encode(canvas, quality);

    return {
      blob,
      type,
      width: layout.width,
      height: layout.height,
      originalWidth: decoded.width,
      originalHeight: decoded.height,
      bytes: blob.size,
      extension: type === "image/webp" ? "webp" : "jpg",
    };
  } finally {
    decoded.release();
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
