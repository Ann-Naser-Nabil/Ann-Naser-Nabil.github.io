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
  role: "Researcher and AI systems builder",
  university: "Jahangirnagar University",
  universityWebsite: "https://juniv.edu/",
  socialMedia: [
    { name: "Email", url: "mailto:ann.n.nabil@gmail.com" },
    { name: "GitHub", url: "https://github.com/Nabil0x" },
    { name: "LinkedIn", url: "https://linkedin.com/in/ann-naser-nabil" },
    { name: "X", url: "https://x.com/ann_naser" },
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
    "Researcher and AI systems builder in Dhaka working on narrative economics, computational social science, Bangla NLP and AI systems.",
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
