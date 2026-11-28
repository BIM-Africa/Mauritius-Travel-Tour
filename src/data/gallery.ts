/**
 * Gallery photos (home page section + /gallery page).
 *
 * To add or replace photos: put the image files in /public/images/gallery/ and list them here.
 * The first 12 are shown on the home page; the gallery page shows all of them.
 *
 * TODO: replace these with Adil's own photos when they arrive.
 */

export type GalleryPhoto = {
  src: string;
  alt: string;
};

export const GALLERY: GalleryPhoto[] = [
  { src: "/images/ileauxcerfs.jpg", alt: "Île aux Cerfs, Mauritius" },
  { src: "/images/chamarel.jpg", alt: "Chamarel, Mauritius" },
  { src: "/images/dolphin.jpg", alt: "Dolphins off the west coast of Mauritius" },
  { src: "/images/waterfall.jpg", alt: "Waterfall in Mauritius" },
  { src: "/images/beach.jpg", alt: "Beach in Mauritius" },
  { src: "/images/valle-de-couleur-mauritius-travel-tour-min.jpg", alt: "La Vallée des Couleurs, Mauritius" },
  { src: "/images/caudan-waterfront-mauritius-travel-tour-min.jpg", alt: "Caudan Waterfront, Port Louis" },
  { src: "/images/horse-riding-mauritius-travel-tour-min.jpg", alt: "Horse riding on the beach in Mauritius" },
  { src: "/images/grandbassin.jpg", alt: "Grand Bassin, Mauritius" },
  { src: "/images/red-church-mauritius-travel-tour.jpg", alt: "Red church at Cap Malheureux" },
  { src: "/images/pamplemousse-garden-mauritius-travel-tour.jpg", alt: "Pamplemousses Botanical Garden" },
  { src: "/images/sea-turtle-signtseeing-mauritius-travel-tour.jpg", alt: "Sea turtle in Mauritius" },
  { src: "/images/casela.jpg", alt: "Casela Nature Park, Mauritius" },
  { src: "/images/takamaka.jpg", alt: "Takamaka viewpoint, Mauritius" },
  { src: "/images/marine.jpg", alt: "Marine life in Mauritius" },
  { src: "/images/view.jpg", alt: "Viewpoint in Mauritius" },
];

/** How many photos the home page section shows. */
export const HOME_GALLERY_COUNT = 12;
