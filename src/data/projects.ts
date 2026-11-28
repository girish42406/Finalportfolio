export type Project = {
  name: string;
  category: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
  images: string[];
  note?: string;
};

export const projects: Project[] = [
  {
    name: "MedSaathi",
    category: "Health & Technology",
    description:
      "Streamlit app jisme user medicine ki photo upload karta hai aur app batata hai ki wo kya hai, kis kaam aati hai aur expiry date theek hai ya nahi. Optional profile (age, health condition, allergy) aur language selection hai, aur 'Ask MedSaathi' me sawal pooch sakte hain.",
    tech: ["Python", "Streamlit"],
    github: "https://github.com/girish42406/medsaathi",
    demo: "",
    images: [
      "/images/projects/Screenshot_2026-11-28_at_21_22_33.png",
      "/images/projects/Screenshot_2026-11-28_at_21_22_21.png",
      "/images/projects/Screenshot_2026-11-28_at_21_21_53.png",
    ],
  },
  {
    name: "Learning Museum",
    category: "Personal",
    description:
      "3D interactive museum-style portfolio with Entrance Hall, Project Gallery, Achievement Hall, Learning Lab, Community Wing and Future Wing. Isme 2D mode aur Museum Guide (local AI assistant) bhi hai.",
    tech: ["To be added"],
    github: "",
    demo: "https://learning-museum.vercel.app",
    images: [
      "/images/projects/Screenshot_2026-11-28_at_20_34_58.png",
      "/images/projects/Screenshot_2026-11-28_at_20_34_37.png",
      "/images/projects/Screenshot_2026-11-28_at_20_35_27.png",
    ],
  },
  {
    name: "Perplexity Explorer",
    category: "Personal",
    description:
      "Interactive explorer jo AI/LLM me perplexity samjhata hai: kaise tokens bante hain, ek word ke kitne tokens lagte hain, token probabilities aur next-token predictions.",
    tech: ["To be added"],
    github: "",
    demo: "https://perplexityproject-x2yk.vercel.app",
    images: [
      "/images/projects/Screenshot_2026-11-28_at_20_37_27.png",
      "/images/projects/Screenshot_2026-11-28_at_20_37_51.png",
      "/images/projects/Screenshot_2026-11-28_at_20_37_19.png",
    ],
  },
  {
    name: "Vortex Neural Workbench",
    category: "Personal",
    description:
      "Groq-powered AI chat workbench. User apni Groq API key se connect karke questions poochta hai aur roadmap, workflow aur code jaise streaming answers paata hai. Live telemetry bhi dikhti hai: latency, tokens/sec aur token usage.",
    tech: ["Groq API"],
    github: "",
    demo: "https://llmproject-rouge.vercel.app/",
    images: [
      "/images/projects/Screenshot_2026-11-28_at_20_50_18.png",
      "/images/projects/Screenshot_2026-11-28_at_20_56_44.png",
      "/images/projects/Screenshot_2026-11-28_at_20_53_55.png",
    ],
    note: "Needs your own Groq API key",
  },
];
