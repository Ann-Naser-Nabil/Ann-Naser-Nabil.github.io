export interface SocialMediaLink {
  name: string;
  url: string;
}

export interface PersonalInfo {
  name: string;
  profilePicture?: string;
  role: string;
  university: string;
  universityWebsite: string;
  socialMedia: SocialMediaLink[];
}

export interface WebsiteInfo {
  title: string;
  description: string;
}

export interface NavigationItem {
  name: string;
  route: string;
}

export interface HomepageSection {
  AboutSection?: boolean;
  NewsSection?: boolean;
  SelectedPublicationsSection?: boolean;
  ProjectSection?: boolean;
}

export type FontStyle = "sans" | "serif" | "mono";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const personalInfo: PersonalInfo = {
  name: "Ann Naser Nabil",
  profilePicture: `${basePath}/profile.jpg`, //optional
  role: "Independent Researcher & AI/NLP Practitioner",
  university: "Jahangirnagar University",
  universityWebsite: "https://juniv.edu/",
  socialMedia: [
    { name: "Email", url: "mailto:ann.n.nabil@gmail.com" },
    { name: "GitHub", url: "https://github.com/Nabil0x" },
    { name: "LinkedIn", url: "https://linkedin.com/in/ann-naser-nabil" },
    { name: "Twitter", url: "https://x.com/ann_naser" },
    {
      name: "Google Scholar",
      url: "https://scholar.google.com/citations?user=QtwobpUAAAAJ",
    },
    { name: "ORCID", url: "https://orcid.org/0009-0006-3561-045X" },
    { name: "Glyphsmith", url: "https://glyphsmith.dev/" },
  ],
};

export const websiteInfo: WebsiteInfo = {
  title: personalInfo.name,
  description:
    "Independent researcher and AI/NLP practitioner working on low-resource Bangla NLP, multilingual language models, synthetic data, and LLM evaluation.",
};

export const navigations: NavigationItem[] = [
  { name: "Experience", route: "/experience" },
  { name: "Publications", route: "/publications" },
  { name: "Updates", route: "/news" },
  { name: "CV", route: "/cv/cv.pdf" },
];

export const homepageSection: HomepageSection = {
  AboutSection: true,
  NewsSection: true,
  SelectedPublicationsSection: true,
  ProjectSection: true,
};

export const fontStyle: FontStyle = "sans"; // "sans" | "serif" | "mono"
