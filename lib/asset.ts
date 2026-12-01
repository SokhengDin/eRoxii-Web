// Pictures keep their file names from one deploy to the next, and phones cache them for a
// week. ASSET_V changes with every build, so a deploy always serves the new pictures.
export const ASSET_V = process.env.NEXT_PUBLIC_ASSET_V || "dev";

// asset: a path in /public with this build's version.
export const asset = (path: string) => `${path}?v=${ASSET_V}`;

// small: the 960 px copy of a picture (name-sm.webp), keeping the version.
export const small = (src: string) => src.replace(/\.webp(\?|$)/, "-sm.webp$1");
