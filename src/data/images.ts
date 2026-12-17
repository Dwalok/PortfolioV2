import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Reads a WebP's dimensions at build time, so pages reserve the space and don't jump. */
export function imageSize(src: string): { width?: number; height?: number } {
  const b = readFileSync(join(process.cwd(), 'public', src));
  switch (b.toString('latin1', 12, 16)) {
    case 'VP8 ':
      return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    case 'VP8L': {
      const n = b.readUInt32LE(21);
      return { width: (n & 0x3fff) + 1, height: ((n >>> 14) & 0x3fff) + 1 };
    }
    case 'VP8X':
      return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
    default:
      return {};
  }
}
