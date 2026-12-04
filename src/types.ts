// Shapes of the data in Details.ts

export interface ProjectLink {
  label: string;
  href: string;
  icon?: "web" | "apple" | "googleplay" | "email";
}

export interface ProjectDetail {
  title: string;
  image: string;
  description: string;
  techstack: string;
  previewLink: string;
  githubLink: string;
  highlights?: string[];
  links?: ProjectLink[];
}

export interface WorkDetail {
  Position: string;
  Company: string;
  Description: string[];
  Location: string;
  Type: string;
  Duration: string;
}
