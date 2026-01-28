import ColorThief from 'colorthief';

/**
 * Darken an RGB color string by a given amount
 * @param rgbString - RGB color string (e.g., "rgb(255, 0, 0)")
 * @param amount - Amount to darken (0-1, where 0 is black and 1 is original)
 * @returns Darkened RGB color string
 */
export const darkenColor = (rgbString: string, amount: number = 0.4): string => {
  const match = rgbString.match(/\d+/g);
  if (!match) return 'rgb(0, 0, 0)';
  const [r, g, b] = match.map(Number);
  return `rgb(${Math.floor(r * amount)}, ${Math.floor(g * amount)}, ${Math.floor(b * amount)})`;
};

/**
 * Extract the top 2 dominant colors from an image
 * @param imgElement - HTML Image element
 * @returns Object with primary and secondary RGB color strings, or null if extraction fails
 */
export const extractColorsFromImage = (imgElement: HTMLImageElement): { primary: string; secondary: string } | null => {
  const colorThief = new ColorThief();
  try {
    const palette = colorThief.getPalette(imgElement, 2);
    if (palette && palette.length >= 2) {
      return {
        primary: `rgb(${palette[0].join(', ')})`,
        secondary: `rgb(${palette[1].join(', ')})`,
      };
    }
  } catch (error) {
    console.error('Error extracting colors:', error);
  }
  return null;
};
