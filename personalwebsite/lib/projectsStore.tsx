import projectsData from "./projects.json";

export type Project = {
  id: string;
  cat: string;
  title: string;
  desc: string;
  stack: string[];
  url?: string;
  github?: string;
  featured?: boolean;
  mediaUrl?: string;
  mediaType?: "image" | "none";
};

export const CATEGORIES = [
  "NLP",
  "Computer Vision",
  "Forecasting",
  "Classification",
  "Clustering",
  "Other",
] as const;

export const defaultProjects = projectsData as Project[];
