import type { SocialLink } from "../types";

export const profile = {
  name: "Kareem Mohamed",
  shortName: "Kareem M.",
  role: "Shopify & Front-end Developer",
  // Served from public/, so it follows the site's base path.
  cvUrl: `${import.meta.env.BASE_URL}cv/Kareem_Mohamed_CV_Shopify.pdf`,
  githubProfile: "https://github.com/Kareem-Mohammed-Stack",
  diplomaUrl:
    "https://github.com/Kareem-Mohammed-Stack/certificates/blob/main/Frontend_Development_Diploma_Kareem.pdf",
  email: "karemmohamed254452@gmail.com",
};

export const socialLinks: SocialLink[] = [
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    display: profile.email,
    icon: "email",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/201143176683",
    display: "+20 114 317 6683",
    icon: "whatsapp",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kareem-mohamed-00b921356/",
    display: "kareem-mohamed",
    icon: "linkedin",
  },
  {
    label: "GitHub",
    href: profile.githubProfile,
    display: "Kareem-Mohammed-Stack",
    icon: "github",
  },
];
