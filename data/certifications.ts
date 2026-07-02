import type { Certification } from "@/types";

// NOTE: A few verification URLs below (LinkedIn "overlay" deep links, Forage
// S3 links with embedded timestamps) look like they could be session- or
// time-limited rather than permanent. The CertCard component should fall
// back to "View on LinkedIn" (socials.linkedin + /details/certifications/)
// if a specific link ever 404s, rather than showing a dead button.

export const certifications: Certification[] = [
  // Artificial Intelligence
  {
    id: "amazon-ml-summer-school",
    title: "Amazon Machine Learning Summer School 2025",
    issuer: "Amazon",
    category: "Artificial Intelligence",
    featured: true,
    verificationUrl: "https://www.linkedin.com/in/lakshya-kumar-7b16252b4/details/certifications/",
    skills: ["Machine Learning", "Deep Learning"],
    displayOrder: 1,
  },
  {
    id: "stanford-advanced-learning-algorithms",
    title: "Advanced Learning Algorithms",
    issuer: "Stanford Online",
    category: "Artificial Intelligence",
    featured: true,
    verificationUrl: "https://www.coursera.org/account/accomplishments/verify/3QT9MNFJJQNH",
    skills: ["Neural Networks", "Decision Trees"],
    displayOrder: 2,
  },
  {
    id: "stanford-supervised-ml",
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "Stanford Online",
    category: "Artificial Intelligence",
    featured: true,
    verificationUrl: "https://www.coursera.org/account/accomplishments/verify/5WTF7SQPRMRR",
    skills: ["Regression", "Classification"],
    displayOrder: 3,
  },
  {
    id: "ibm-data-analysis-python",
    title: "Data Analysis Using Python",
    issuer: "IBM",
    category: "Artificial Intelligence",
    featured: false,
    verificationUrl: "https://www.credly.com/badges/61f0576d-360d-49c9-b5ed-dff1a260145c/linked_in_profile",
    skills: ["Python", "Data Analysis"],
    displayOrder: 4,
  },
  {
    id: "coincent-ai-python",
    title: "Artificial Intelligence with Python",
    issuer: "Coincent",
    category: "Artificial Intelligence",
    featured: false,
    verificationUrl: "https://www.linkedin.com/in/lakshya-kumar-7b16252b4/details/certifications/",
    skills: ["Python", "AI Fundamentals"],
    displayOrder: 5,
  },

  // Business Analytics
  {
    id: "mckinsey-forward",
    title: "McKinsey Forward Program",
    issuer: "McKinsey & Company",
    category: "Business Analytics",
    featured: true,
    verificationUrl:
      "https://www.linkedin.com/in/lakshya-kumar-7b16252b4/overlay/Certifications/1805405551/treasury/?profileId=ACoAAEuOEDUBXsA9QWsSHU81eKk7HYhIP4UEOBg",
    skills: ["Business Strategy", "Problem Solving"],
    displayOrder: 1,
  },
  {
    id: "jpmorgan-quant-research",
    title: "Quantitative Research",
    issuer: "JP Morgan",
    category: "Business Analytics",
    featured: true,
    verificationUrl:
      "https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/bWqaecPDbYAwSDqJy_Sj7temL583QAYpHXD_691aeffa84b3b1bc52c5c576_1763893903122_completion_certificate.pdf",
    skills: ["Quantitative Analysis"],
    displayOrder: 2,
  },
  {
    id: "quantium-data-analytics",
    title: "Data Analytics",
    issuer: "Quantium",
    category: "Business Analytics",
    featured: false,
    verificationUrl:
      "https://www.theforage.com/completion-certificates/32A6DqtsbF7LbKdcq/NkaC7knWtjSbi6aYv_32A6DqtsbF7LbKdcq_691aeffa84b3b1bc52c5c576_1763893585415_completion_certificate.pdf",
    skills: ["Data Analytics"],
    displayOrder: 3,
  },
  {
    id: "tata-genai-analytics",
    title: "GenAI Powered Data Analytics",
    issuer: "Tata",
    category: "Business Analytics",
    featured: true,
    verificationUrl:
      "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_691aeffa84b3b1bc52c5c576_1763893215745_completion_certificate.pdf",
    skills: ["Generative AI", "Data Analytics"],
    displayOrder: 4,
  },
  {
    id: "tata-data-visualisation",
    title: "Data Visualisation",
    issuer: "Tata",
    category: "Business Analytics",
    featured: false,
    verificationUrl:
      "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/MyXvBcppsW2FkNYCX_ifobHAoMjQs9s6bKS_691aeffa84b3b1bc52c5c576_1763886696103_completion_certificate.pdf",
    skills: ["Data Visualization"],
    displayOrder: 5,
  },
  {
    id: "aws-solutions-architecture-forage",
    title: "Solutions Architecture",
    issuer: "AWS",
    category: "Business Analytics",
    featured: false,
    verificationUrl:
      "https://www.theforage.com/completion-certificates/pmnMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRGw_pmnMSL4QiQ9JCgE3W_691aeffa84b3b1bc52c5c576_1763885910167_completion_certificate.pdf",
    skills: ["Cloud Architecture"],
    displayOrder: 6,
  },
  {
    id: "lloyds-data-science",
    title: "Data Science",
    issuer: "Lloyds Banking Group",
    category: "Business Analytics",
    featured: false,
    verificationUrl:
      "https://www.theforage.com/completion-certificates/Zbnc2o4ok6kD2NEXx/EuvC8GPjkZ6xaiP9p_Zbnc2o4ok6kD2NEXx_691aeffa84b3b1bc52c5c576_1763375177377_completion_certificate.pdf",
    skills: ["Data Science"],
    displayOrder: 7,
  },
  {
    id: "commonwealth-bank-data-science",
    title: "Introduction to Data Science",
    issuer: "Commonwealth Bank",
    category: "Business Analytics",
    featured: false,
    verificationUrl:
      "https://www.theforage.com/completion-certificates/2sNmYuurxgpFYawco/smwfytX3mcLboA9bf_2sNmYuurxgpFYawco_691aeffa84b3b1bc52c5c576_1763373902759_completion_certificate.pdf",
    skills: ["Data Science"],
    displayOrder: 8,
  },
  {
    id: "pwc-power-bi",
    title: "Power BI",
    issuer: "PwC",
    category: "Business Analytics",
    featured: true,
    verificationUrl:
      "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/4sLyCPgmsy8DA6Dh3/a87GpgE6tiku7q3gu_4sLyCPgmsy8DA6Dh3_WKX2ZdThK3FDQWzd5_1738405845648_completion_certificate.pdf",
    skills: ["Power BI", "Data Visualization"],
    displayOrder: 9,
  },
  {
    id: "british-airways-data-science",
    title: "Data Science",
    issuer: "British Airways",
    category: "Business Analytics",
    featured: true,
    verificationUrl:
      "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/tMjbs76F526fF5v3G/NjynCWzGSaWXQCxSX_tMjbs76F526fF5v3G_WKX2ZdThK3FDQWzd5_1738325268178_completion_certificate.pdf",
    skills: ["Data Science"],
    displayOrder: 10,
  },
  {
    id: "ey-audit",
    title: "Audit Job Simulation",
    issuer: "EY",
    category: "Business Analytics",
    featured: false,
    verificationUrl: "https://www.linkedin.com/in/lakshya-kumar-7b16252b4/details/certifications/",
    skills: ["Audit"],
    displayOrder: 11,
  },

  // Cloud
  {
    id: "saviynt-identity-security",
    title: "Identity Security for the AI Age",
    issuer: "Saviynt",
    category: "Cloud",
    featured: true,
    verificationUrl: "https://certification.saviynt.com/1ce9a6aa-4906-486a-841f-cdcdba804b0f",
    skills: ["Identity Security", "Cloud Security"],
    displayOrder: 1,
  },

  // Professional Development
  {
    id: "ibm-career-excellence",
    title: "Career Excellence Program",
    issuer: "IBM",
    category: "Professional Development",
    featured: false,
    verificationUrl: "https://www.credly.com/badges/ea131bc7-148b-42df-98d0-9aeaead6208a/linked_in_profile",
    skills: ["Professional Development"],
    displayOrder: 1,
  },
  {
    id: "ibm-mindfulness",
    title: "Explorations into Mindfulness",
    issuer: "IBM",
    category: "Professional Development",
    featured: false,
    verificationUrl: "https://www.credly.com/badges/e6ffa0bf-89ae-4fef-9c13-243466c84509/linked_in_profile",
    skills: ["Wellbeing"],
    displayOrder: 2,
  },
  {
    id: "social-summer-of-code",
    title: "Social Summer of Code",
    issuer: "Social Summer of Code",
    category: "Professional Development",
    featured: false,
    verificationUrl:
      "https://www.linkedin.com/in/lakshya-kumar-7b16252b4/overlay/Certifications/2110319801/treasury/?profileId=ACoAAEuOEDUBXsA9QWsSHU81eKk7HYhIP4UEOBg",
    skills: ["Open Source"],
    displayOrder: 3,
  },

  // Infosys Springboard
  ...[
    "Programming Fundamentals Part 1",
    "Programming Fundamentals Part 2",
    "Object Oriented Programming",
    "Database Management Part 1",
    "Database Management Part 2",
    "Data Structures and Algorithms Part 1",
    "Data Structures and Algorithms Part 2",
    "Introduction to NoSQL Databases",
    "Software Engineering and Agile Development",
  ].map((title, i) => ({
    id: `infosys-${i + 1}`,
    title,
    issuer: "Infosys Springboard",
    category: "Infosys Springboard" as const,
    featured: false,
    verificationUrl: "https://www.linkedin.com/in/lakshya-kumar-7b16252b4/details/certifications/",
    skills: [],
    displayOrder: i + 1,
  })),
];

export const featuredCertifications = certifications.filter((c) => c.featured);
