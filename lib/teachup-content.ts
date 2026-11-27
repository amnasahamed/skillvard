/**
 * TeachUp course page copy.
 * Source: "teachup course listing" (teachup-course-listing.md).
 * Do not add claims that are not in the source: no income figures,
 * no "guaranteed students", no certificate, no ratings or student counts.
 * Fee is not decided yet — the page sends enquiries to WhatsApp instead.
 */

export const teachupMeta = {
  title: "TeachUp: Online Teaching & AI Tools — Malayalam",
  description:
    "Learn to teach online, use AI tools like ChatGPT & Gemini, build your tutor profile and get your first students — fully in Malayalam.",
};

export const teachupHero = {
  eyebrowEn: "TeachUp by Skillvard",
  titleEn: "Online Teaching & AI Tools",
  titleMl: "മലയാളത്തിൽ",
  subtitleEn:
    "Learn to teach online, use AI tools like ChatGPT & Gemini, build your tutor profile and get your first students — fully in Malayalam.",
  badges: ["25 modules", "About 14 hours of video", "Computer + mobile", "Malayalam", "Beginner"],
  ctaWhatsapp: "Ask about TeachUp",
  ctaCurriculum: "See the curriculum",
  imageAlt:
    "TeachUp course cover — Online Teaching & AI Tools in Malayalam",
};

export const teachupAbout = {
  eyebrowEn: "About the course",
  leadMl: "Online-ൽ പഠിപ്പിക്കാൻ ആഗ്രഹമുണ്ടോ?",
  paragraphs: [
    "TeachUp is a practical, step-by-step program that takes you from your first online class to your first students — every lesson explained in Malayalam, on both computer and mobile.",
    "You'll learn to run classes on Google Meet, design materials with Canva, organise everything in Google Drive, Docs and Forms, and save hours with AI tools like ChatGPT, Gemini, NotebookLM and Gamma. Then you'll build a professional identity — an AI-made CV, a LinkedIn profile and your own tutor website — and learn where to find teaching jobs and how to get your first students.",
    "Every module is a real screen demo, so you can watch and do it yourself at the same time.",
  ],
};

export const teachupLearn = {
  eyebrowEn: "What you'll learn",
  titleEn: "From your first online class to your first students",
  items: [
    "Run professional online classes on Google Meet and manage your online classroom",
    "Create attractive teaching material with Canva",
    "Organise work with Google Drive, Docs, Sheets and Forms (online tests)",
    "Use ChatGPT, Gemini, NotebookLM and Gamma to create lesson plans, quizzes, notes and presentations",
    "Use WhatsApp for class communication",
    "Build a strong CV with AI and an optimised LinkedIn profile",
    "Find teaching jobs and institutions, apply smarter with AI and prepare for interviews",
    "Find your teaching niche, build an online tutor profile and personal website, and get your first students",
    "Build your first online course with AI",
  ],
};

export type CurriculumSection = {
  titleEn: string;
  modules: string[];
};

export const teachupCurriculum: {
  eyebrowEn: string;
  titleEn: string;
  subtitleEn: string;
  sections: CurriculumSection[];
} = {
  eyebrowEn: "Curriculum",
  titleEn: "10 sections · 25 modules",
  subtitleEn: "About 14 hours of screen-demo video, with computer and mobile versions of most lessons.",
  sections: [
    {
      titleEn: "Get Ready to Teach Online",
      modules: ["Google Meet", "Canva for Teachers", "PDFs on Mobile", "Google Drive", "Google Docs", "Google Forms"],
    },
    {
      titleEn: "Become an AI-Powered Teacher",
      modules: [
        "Mastering AI Prompting",
        "ChatGPT for Teachers",
        "Gemini + Google Workspace",
        "AI Content Creation (AI Audio, AI Presentations, AI Video)",
        "NotebookLM for Teachers",
      ],
    },
    {
      titleEn: "Create Better Teaching Content",
      modules: ["Projects 1–5 (computer & mobile)"],
    },
    {
      titleEn: "Run Your Online Classroom",
      modules: ["Online Classroom Management", "WhatsApp for Teaching", "Interactive Online Teaching"],
    },
    {
      titleEn: "Teacher Productivity & Digital Skills",
      modules: ["Productivity", "Browser Skills", "File Management on Mobile"],
    },
    {
      titleEn: "Government Educational Resources",
      modules: ["Government Educational Technology Ecosystem"],
    },
    {
      titleEn: "Build Your Professional Identity",
      modules: ["AI-Powered CV / Resume", "LinkedIn Profile Creation & Optimisation"],
    },
    {
      titleEn: "Find Teaching Opportunities",
      modules: ["Where to Search", "Apply Smarter with AI", "AI Interview Preparation"],
    },
    {
      titleEn: "Start Teaching & Get Students",
      modules: [
        "Find Your Teaching Niche",
        "Build Your Online Tutor Profile",
        "Get Your First Students (incl. personal website)",
      ],
    },
    {
      titleEn: "Build Your First Online Course",
      modules: ["Build Your Online Course With AI"],
    },
  ],
};

export const teachupAudience = {
  eyebrowEn: "Who it's for",
  titleEn: "Made for Malayalam-speaking teachers",
  items: [
    "School teachers who want to teach online or upgrade their digital skills",
    "B.Ed / TTC holders and graduates starting a teaching career",
    "Homemakers and career-changers looking for flexible teaching work from home",
    "Tutors who want more students and a professional online presence",
  ],
};

export const teachupRequirements = {
  titleEn: "Requirements",
  items: [
    "A smartphone or a laptop/computer with internet",
    "No prior technical knowledge needed",
  ],
};

export const teachupIncludes = {
  titleEn: "This course includes",
  items: [
    "25 modules · about 14 hours of video",
    "Computer and mobile versions of most lessons",
    "Slides / PDF notes for key modules",
    "Fully in Malayalam",
  ],
};

export const teachupCta = {
  titleEn: "Want to start teaching online?",
  bodyEn: "Message us on WhatsApp for fees, enrolment and any questions about TeachUp.",
  ctaWhatsapp: "Chat about TeachUp",
};
