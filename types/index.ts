// Central type definitions. Every data/*.ts file conforms to these shapes.
// Keeping this in one place prevents drift between sections that consume
// the same underlying content (e.g. a project appearing in both the AI Lab
// grid and a "Related Projects" list).

export type ProjectCategory =
  | "Generative AI"
  | "LLM"
  | "NLP"
  | "Audio Intelligence"
  | "Computer Vision"
  | "Predictive Analytics"
  | "Business AI"
  | "Automation"
  | "Deep Learning"
  | "Cloud";

export type AnimationTheme =
  | "flow-diagram" // generic pipeline: step -> step -> step
  | "waveform" // audio-reactive visualization
  | "network-graph" // nodes + connections (RAG, knowledge graph, recruiter)
  | "market-map" // clusters / graphs (business analytics)
  | "container-assembly"; // infra/deployment visuals

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  featured: boolean;
  year: number;
  status: "live" | "archived";
  tagline: string;
  problem: string;
  solution: string;
  businessImpact: string;
  challenges: string;
  lessonsLearned: string;
  futureWork: string;
  technologies: string[];
  metrics: ProjectMetric[];
  liveDemo: string | null;
  github: string;
  coverImage: string;
  animationTheme: AnimationTheme;
  /** Only used when animationTheme === "flow-diagram" */
  pipelineSteps?: string[];
  colorPalette: {
    primary: string;
    secondary: string;
  };
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  duration: string;
  startDate: string; // ISO, for sorting
  endDate: string | null; // null = present
  location: string;
  mission: string; // one-line "objective" framing used in the Journey chapters
  highlights: string[];
  technologies: string[];
  impact: string | null;
  color: string; // accent color for this chapter's transition
  featured: boolean;
}

export type CertificationCategory =
  | "Artificial Intelligence"
  | "Business Analytics"
  | "Cloud"
  | "Professional Development"
  | "Infosys Springboard";

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: CertificationCategory;
  featured: boolean;
  verificationUrl: string;
  skills: string[];
  displayOrder: number;
}

export interface Technology {
  id: string;
  name: string;
  category: "language" | "framework" | "ml" | "cloud" | "tool";
  yearsUsed: number;
  relatedProjectSlugs: string[];
}

export interface NavItem {
  label: string;
  href: string;
}
