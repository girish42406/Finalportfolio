export type Certificate = {
  title: string;
  image: string;
  issuer?: string;
  caption?: string;
  link?: string;
};

export const certificates: Certificate[] = [
  {
    title: "WorldQuant Bronze Certificate",
    issuer: "WorldQuant",
    image: "/images/certs/worldquant-achievement.jpg",
  },
  {
    title: "Hacktoberfest 26 Participation",
    issuer: "Hacktoberfest (MLH + DEV)",
    image: "/images/certs/hacktoberfest.jpg",
    caption: "Certificate of Achievement · Participant · Oct 24–25, 2026",
  },
  {
    title: "WorldQuant Conditional Certificate",
    issuer: "WorldQuant",
    image: "/images/certs/worldquant-conditional.jpg",
  },
  {
    title: "WorldQuant Silver Certificate",
    issuer: "WorldQuant",
    image: "/images/certs/worldquant-silver.jpg",
  },
  {
    title: "WorldQuant Gold Certificate",
    issuer: "WorldQuant",
    image: "/images/certs/worldquant-gold.jpg",
  },
];
