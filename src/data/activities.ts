export type Activity = {
  title: string;
  subtitle?: string;
  text: string;
  certificateImage?: string;
};

export const activities: Activity[] = [
  {
    title: "Hacktoberfest 26",
    subtitle: "Participant · Oct 24–25, 2026",
    text: "Participated in Hacktoberfest 26 at Newton School of Technology.",
    certificateImage: "/images/certs/hacktoberfest.jpg",
  },
  {
    title: "Sports",
    text: "I play badminton.",
  },
  {
    title: "Startup",
    text: "I also try to build a startup.",
  },
];
