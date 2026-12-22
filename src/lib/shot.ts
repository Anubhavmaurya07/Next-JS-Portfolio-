// A screenshot of real work. `width` and `height` are the file's true pixel
// size: they feed next/image and the redline printed beneath the picture, so
// they must be read from the file, never typed from memory.
export type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};
