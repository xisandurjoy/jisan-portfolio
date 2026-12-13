export const profile = {
  name: "Md Jisan Ahmed",
  image: { src: "assets/images/profile.png", alt: "Portrait of Md Jisan Ahmed", width: 1354, height: 1162 },
  location: "Dhaka, Bangladesh",
  availability: "Open to job opportunities",
  intro: "Computer Science & Engineering student building web applications and exploring software engineering.",
  about: "I’m interested in software engineering, web development, and solving problems with technology. My academic and personal projects span web applications and desktop software. I also play for the university’s Central Football Team.",
  contact: {
    email: "mdjisanahmeddorjoy@gmail.com",
    phone: "+8801956560391",
    github: "https://github.com/xisandurjoy",
    linkedin: "https://www.linkedin.com/in/jisandurjoy13/",
    whatsapp: "https://wa.me/8801956560391",
  },
  resume: { path: "assets/cv/Md_Jisan_Ahmed_CV.pdf", available: true },
};

export const education = {
  university: "Southeast University",
  degree: "B.Sc. in Computer Science and Engineering",
  admitted: 2023,
  expectedGraduation: 2027,
  semester: "10th Semester",
};

export const footballPositions = [
  { id: "cb", abbreviation: "CB", title: "Centre-Back", description: "Central position in the defensive line." },
  { id: "rb", abbreviation: "RB", title: "Right-Back", description: "Wide position on the right of the defensive line." },
];

export const leadership = [
  {
    id: "university",
    label: "University football",
    title: "Southeast University Central Football Team",
    role: "Vice-Captain",
    positions: footballPositions.map(({ id }) => id),
  },
  {
    id: "inter-department",
    label: "Inter-department",
    title: "SEU Futsal Premier",
    season: "Season 1",
    role: "Captain, CSE Department Football Team",
    achievement: "Champion",
    captaincy: true,
    detail: "Led CSE to its first-ever SEU Futsal Premier championship.",
  },
  {
    id: "intra-department",
    label: "Intra-department",
    title: "CSE Intra-Department Futsal",
    season: "Season 1",
    role: "Captain, CSE 65th Batch Football Team",
    achievement: "Champion",
    captaincy: true,
  },
  {
    id: "sports-club",
    label: "Sports Club",
    title: "Southeast University Sports Club",
    role: "Subcommittee Member",
    terms: ["2025–2026", "2026–2027"],
  },
];

