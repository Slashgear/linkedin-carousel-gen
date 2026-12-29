const PNG_SIGNATURE = "89504e470d0a1a0a";

/** Read the size from a PNG header, or throw if the data is not a PNG. */
export function pngSize(png: Buffer): { width: number; height: number } {
  if (png.toString("hex", 0, 8) !== PNG_SIGNATURE) {
    throw new Error("Not a PNG");
  }
  return { width: png.readUInt32BE(16), height: png.readUInt32BE(20) };
}
