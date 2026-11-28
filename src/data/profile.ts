const location = "Alwar, Rajasthan, India";
const email = "girisstud42406@gmail.com";
const linkedin = "https://www.linkedin.com/in/girish-sharma-6598543b3";
const github = "https://github.com/girish42406";

export const profile = {
  name: "Girish Prasad Sharma",
  role: "Computer Science Engineering student (AI & ML)",
  college: "Newton School of Technology",
  location,
  photo: "/images/me.png",
  email,
  github,
  linkedin,
  codeforces: "",
  socialLinks: [
    { label: "Email", text: email, href: `mailto:${email}`, icon: "mail" },
    { label: "LinkedIn", text: "LinkedIn", href: linkedin, icon: "linkedin" },
    { label: "GitHub", text: "GitHub", href: github, icon: "github" },
  ],
  about:
    `I’m Girish Prasad Sharma, a Computer Science Engineering student specialising in AI and ML at Newton School of Technology. I’m based in ${location}.`,
} as const;
