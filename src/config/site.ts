export const siteConfig = {
  name: "SEGA",
  fullName: "Somali Environmental & Geospatial Academy",
  description:
    "Practical online education in GIS, environmental science, climate data, and geospatial technologies for Somalia.",
  mission:
    "To provide accessible, practical, and quality online education that strengthens Somalia's technical capacity in environmental and geospatial fields.",
  vision:
    "To become a leading Somali learning institution in geospatial technology, environmental science, and climate intelligence.",
  locale: "en",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/courses", label: "Courses" },
    { href: "/learning-areas", label: "Learning Areas" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
