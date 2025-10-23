import { Github, Linkedin, Mail } from "lucide-react";


export const PROFILE = {
  name: "Jaisankar Guru Kiran",
  role: "Computer Science Undergraduate • AI & Full-Stack Developer",
  blurb:
    "CS @ NUS (AI), building intelligent, user-centric systems. I like end-to-end work—from data + ML to clean UIs.",
  location: "Singapore",
  email: "e1366806@u.nus.edu",
  phone: "88749592",
  resumeUrl: "/resume.pdf",      // put resume.pdf in /public
  avatarUrl: "/assets/avatar.jpg" // put avatar.jpg in /public/assets
};

export const LINKS = [
  { label: "GitHub", icon: Github, href: "https://github.com/JG-Kiran" },
  { label: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/j-guru-kiran/" },
  { label: "Email", icon: Mail, href: `mailto:${PROFILE.email}` },
];