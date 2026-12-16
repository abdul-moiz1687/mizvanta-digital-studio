export type WorkProject = {
  index: string;
  slug: string;
  name: string;
  type: string;
  domain: string;
  description: string;
  image: string;
  imagePng: string;
  imageAlt: string;
  stack: string[];
  href: string;
};

/**
 * The five agency showcase projects. Every entry, image and live link is verified
 * against the studio's project work — keep this list and its previews in sync.
 */
export const workProjects: WorkProject[] = [
  {
    index: "01",
    slug: "firebite",
    name: "Firebite",
    type: "Full-stack restaurant ordering",
    domain: "firebite-restaurant-ordering.vercel.app",
    description:
      "A restaurant ordering platform covering menu browsing, cart management, delivery and pickup checkout, order tracking, WhatsApp ordering and an admin dashboard. Gemini AI powers menu recommendations while Upstash Redis rate-limits API requests.",
    image: "/projects/firebite.webp",
    imagePng: "/projects/firebite.png",
    imageAlt: "Firebite restaurant ordering website showing grilled skewers and the Order Now menu",
    stack: ["Next.js", "React", "Tailwind CSS", "Firebase", "Upstash Redis", "Gemini API"],
    href: "https://firebite-restaurant-ordering.vercel.app/",
  },
  {
    index: "02",
    slug: "shop-co",
    name: "Shop.Co",
    type: "Full-stack e-commerce platform",
    domain: "shop-co-ecommerce-nyrk.vercel.app",
    description:
      "A full-stack shopping experience with customer authentication, product browsing and filtering, cart and checkout, order placement and order tracking, plus a separate admin dashboard for users, products and order updates.",
    image: "/projects/shop-co.webp",
    imagePng: "/projects/shop-co.png",
    imageAlt: "Shop.Co clothing storefront with the headline Find clothes that matches your style",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    href: "https://shop-co-ecommerce-nyrk.vercel.app/",
  },
  {
    index: "03",
    slug: "applio",
    name: "Applio",
    type: "Appliance lifecycle platform",
    domain: "applio-lifecycle.vercel.app",
    description:
      "A full-stack platform for appliance records, warranties, service histories and maintenance costs. It pairs JWT authentication and QR-powered digital passports with an admin dashboard for users, appliances and service records.",
    image: "/projects/applio.webp",
    imagePng: "/projects/applio.png",
    imageAlt:
      "Applio appliance passport interface showing warranty and service history for a lounge AC",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "Cloudinary"],
    href: "https://applio-lifecycle.vercel.app/",
  },
  {
    index: "04",
    slug: "timenest",
    name: "TimeNest",
    type: "Wall-clock e-commerce store",
    domain: "timenest-wall-clock-store.vercel.app",
    description:
      "A wall-clock store with product browsing, search and filters, cart and checkout, authentication, cash on delivery, order management and product reviews. Its REST API runs on MongoDB, with Cloudinary handling product imagery.",
    image: "/projects/timenest.webp",
    imagePng: "/projects/timenest.png",
    imageAlt: "TimeNest wall-clock storefront with a large clock and the headline Timeless design",
    stack: ["React", "Three.js", "Node.js", "Express", "MongoDB", "Cloudinary"],
    href: "https://timenest-wall-clock-store.vercel.app/",
  },
  {
    index: "05",
    slug: "voido",
    name: "VOIDØ",
    type: "Luxury streetwear e-commerce",
    domain: "elevated-streetwear.netlify.app",
    description:
      "A luxury streetwear storefront with Firebase authentication, a real-time product catalogue, an admin control panel and a conversion-focused editorial interface built around the collection.",
    image: "/projects/voido.webp",
    imagePng: "/projects/voido.png",
    imageAlt: "VOIDØ streetwear storefront with the headline Define the void",
    stack: ["React", "Tailwind CSS", "Firebase"],
    href: "https://elevated-streetwear.netlify.app/",
  },
];
