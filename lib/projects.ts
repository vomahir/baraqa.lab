export type Project = {
  slug: string;
  title: string;
  category: string;
  did: string;
  images: { src: string; alt: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "version-originale",
    title: "Version Originale",
    category: "Fashion · E-commerce",
    did: "Built the Shopify store for a Bangladeshi urban-wear brand.",
    images: [
      { src: "/work/vo-1-hero.jpg", alt: "Version Originale home page" },
      { src: "/work/vo-2-editorial.jpg", alt: "Version Originale editorial section" },
      { src: "/work/vo-3-product.jpg", alt: "Version Originale product page" },
      { src: "/work/vo-4-collection.jpg", alt: "Version Originale collection page" },
    ],
  },
  {
    slug: "mercer-and-loom",
    title: "Mercer & Loom",
    category: "Manufacturing · Wholesale",
    did: "Designed and built the website for a wholesale garment manufacturer in Dhaka.",
    images: [
      { src: "/work/ml-1-hero.jpg", alt: "Mercer & Loom home page" },
      { src: "/work/ml-2-catalog.jpg", alt: "Mercer & Loom catalogue page" },
      { src: "/work/ml-3-process.jpg", alt: "Mercer & Loom process page" },
    ],
  },
  {
    slug: "plds",
    title: "PLDS",
    category: "NGO · Non-profit",
    did: "Built the website for a rural-development NGO, including a donation appeal.",
    images: [
      { src: "/work/plds-1-hero.jpg", alt: "PLDS home page" },
      { src: "/work/plds-2-feeding.jpg", alt: "PLDS feeding programme page" },
      { src: "/work/plds-3-programs.jpg", alt: "PLDS programmes page" },
    ],
  },
];
