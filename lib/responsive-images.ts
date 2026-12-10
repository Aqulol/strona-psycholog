const photoWidths = [320, 480, 640, 800, 960];
const widthsByPhoto = {
  portret: photoWidths,
  portret2: photoWidths,
} as const;

export function responsiveSrcSet(name: keyof typeof widthsByPhoto) {
  const variants = widthsByPhoto[name].map(width => `/images/responsive/${name}-${width}.webp ${width}w`);
  variants.push(`/images/${name}.webp 1280w`);
  return variants.join(', ');
}

// Square exports preserve the full height of the source without downloading
// the landscape margins that would otherwise be clipped by object-fit.
export const heroPortraitSrcSet = [288, 360, 428, 576, 720, 855]
  .map(width => `/images/responsive/portret-hero-${width}.webp ${width}w`).join(', ');
export const heroPortraitSizes = '(min-width: 760px) min(440px, calc((min(100vw - 2 * clamp(16px, 4vw, 60px), 1232px) - clamp(32px, 6vw, 104px)) / 2.25)), min(320px, 92vw)';
