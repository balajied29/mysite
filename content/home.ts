import type { Brand } from "@/lib/brands";

export const intro = ["Building products, creative directing,", "and running OnlyBees."];

export const socials: { label: string; icon: Brand; href: string }[] = [
  { label: "X", icon: "x", href: "https://x.com/itsbalajied" },
  { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/balajied/" },
  { label: "GitHub", icon: "github", href: "https://github.com/balajied29" },
  { label: "YouTube portfolio", icon: "youtube", href: "https://youtube.com/playlist?list=PLU57vdzzIkqMkXuXE1iUGoUFqkX5cIqzm" },
];

export const playlist = "https://youtube.com/playlist?list=PLU57vdzzIkqMkXuXE1iUGoUFqkX5cIqzm";

/** View counts read from YouTube on 29 December 2026, rounded down. */
export const media = [
  { id: "0dRB-jp2fS8", by: "Banjop x B.A.D", title: "Mynsiem", views: "1.3M views" },
  { id: "WND8Zt16uAM", by: "Banjop", title: "Bawsing", views: "259K views" },
  { id: "O6FmI2RYKdY", by: "B.A.D x Banjop", title: "Found You", views: "45K views" },
];

export const work: { name: string; copy: string; href: string }[] = [
  {
    name: "OnlyBees",
    copy: "The company I founded in Shillong. Technology, design and growth for events, government, hospitality and travel.",
    href: "https://onlybees.in/",
  },
  {
    name: "PRIME DSPP",
    copy: "Meghalaya's doorstep services marketplace. Find a verified professional nearby, book and pay online.",
    href: "https://primedspp.com/",
  },
  {
    name: "PRIME Meghalaya",
    copy: "The online portal for the Government of Meghalaya's entrepreneurship programme.",
    href: "https://www.primemeghalaya.com/",
  },
  {
    name: "Shillong Literary Festival",
    copy: "Registration, speakers, daily programme and a live stream, with an archive going back to 2021.",
    href: "https://shillonglitfest.com/",
  },
  {
    name: "CLTR",
    copy: "A culture and live entertainment brand based in Shillong.",
    href: "https://www.instagram.com/cltr.events/",
  },
  {
    name: "Cherry Blossom Dome Stage",
    copy: "Curated the DJs for the 2025 dome stage at the Shillong Cherry Blossom Festival.",
    href: "https://www.instagram.com/p/DQePpY5k0Wv/",
  },
  {
    name: "Lum Travels",
    copy: "Travel experiences across Northeast India.",
    href: "https://www.lumtravels.in/",
  },
  {
    name: "Little Token",
    copy: "An online gifting store.",
    href: "https://www.littletoken.in/",
  },
];

export const stack: { name: string; icon: Brand }[] = [
  { name: "Claude Code", icon: "claude" },
  { name: "Figma", icon: "figma" },
  { name: "Photoshop", icon: "adobephotoshop" },
  { name: "Illustrator", icon: "adobeillustrator" },
  { name: "Premiere Pro", icon: "adobepremierepro" },
  { name: "After Effects", icon: "adobeaftereffects" },
  { name: "Next.js", icon: "nextdotjs" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Three.js", icon: "threedotjs" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "AWS", icon: "amazonwebservices" },
  { name: "Notion", icon: "notion" },
];
