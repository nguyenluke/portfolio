export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export type SocialLink = {
  id: string;
  label: string;
  href: string;
  iconSrc: string;
};

export const SITE_CONFIG = {
  name: "LUKE",
  fullName: "TRAN TIEN QUOC NGUYEN",
  title: "LUKE — Tran Tien Quoc Nguyen",
  description:
    "Videographer, photographer, and mixing engineer based in Ho Chi Minh City. Explore selected visual work, event films, and audio projects.",
  locationLine: "__HCMC - videographer / photographer / mixing engineer",
  availabilityLine: "__available for freelance",
  navItems: [
    { id: "about", label: "About", href: "/" },
    { id: "photos", label: "Photos", href: "/photos" },
    { id: "videos", label: "Videos", href: "/videos" },
    { id: "music", label: "Music", href: "/music" },
  ] satisfies NavItem[],
  socialLinks: [
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/n.luke_creative/",
      iconSrc: "/instagram-icon.png",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/nguyen.luke.270426?locale=vi_VN",
      iconSrc: "/facebook-icon.png",
    },
  ] satisfies SocialLink[],
} as const;
