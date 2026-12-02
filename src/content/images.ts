/**
 * PHOTOS — only 2 are needed.
 *
 * 1. Search for a photo using the search phrase on a free stock site:
 *      https://unsplash.com   https://www.pexels.com   https://pixabay.com
 *    (Free for commercial use. Don't use random Google Images — they are usually copyrighted.)
 * 2. Download it, rename it to the file name below (.jpg, .png or .webp all work)
 *    and put it in the  public/images/  folder.
 * 3. Rebuild — the placeholder is replaced automatically.
 */
export const IMAGES = {
  hero: {
    name: "hero",
    where: "Homepage — top banner",
    size: "1500 × 1000 px (landscape)",
    search: "traveler looking at mountain lake",
    alt: "Traveller with a backpack looking at Mount Fuji across a lake",
  },
  about: {
    name: "about",
    where: "Homepage — About us section",
    size: "1500 × 1000 px (landscape)",
    search: "planning a trip with map",
    alt: "Planning a trip with a map, laptop and camera",
  },
};

export type ImageKey = keyof typeof IMAGES;
