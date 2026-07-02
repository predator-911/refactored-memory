import type { Technology } from "@/types";

export const technologies: Technology[] = [
  { id: "python", name: "Python", category: "language", yearsUsed: 3, relatedProjectSlugs: ["steganography-genai", "grammar-scoring-engine", "llmexpert"] },
  { id: "pytorch", name: "PyTorch", category: "ml", yearsUsed: 2, relatedProjectSlugs: ["vision-transformer", "dog-breed-classification"] },
  { id: "transformers", name: "Transformers", category: "ml", yearsUsed: 2, relatedProjectSlugs: ["talentscout-ai", "vision-transformer"] },
  { id: "langchain", name: "LangChain", category: "ml", yearsUsed: 1, relatedProjectSlugs: ["llmexpert"] },
  { id: "chromadb", name: "ChromaDB", category: "ml", yearsUsed: 1, relatedProjectSlugs: ["llmexpert"] },
  { id: "fastapi", name: "FastAPI", category: "framework", yearsUsed: 2, relatedProjectSlugs: ["llmexpert"] },
  { id: "docker", name: "Docker", category: "cloud", yearsUsed: 1, relatedProjectSlugs: ["llmexpert"] },
  { id: "aws", name: "AWS", category: "cloud", yearsUsed: 1, relatedProjectSlugs: [] },
  { id: "github-actions", name: "GitHub Actions", category: "tool", yearsUsed: 1, relatedProjectSlugs: [] },
  { id: "mongodb", name: "MongoDB", category: "cloud", yearsUsed: 1, relatedProjectSlugs: [] },
  { id: "opencv", name: "OpenCV", category: "ml", yearsUsed: 2, relatedProjectSlugs: ["dog-breed-classification", "landmark-detection"] },
  { id: "scikit-learn", name: "scikit-learn", category: "ml", yearsUsed: 3, relatedProjectSlugs: ["titanic-survival", "house-price-prediction"] },
  { id: "xgboost", name: "XGBoost", category: "ml", yearsUsed: 2, relatedProjectSlugs: [] },
  { id: "sql", name: "SQL", category: "language", yearsUsed: 3, relatedProjectSlugs: [] },
  { id: "streamlit", name: "Streamlit", category: "framework", yearsUsed: 2, relatedProjectSlugs: ["grammar-scoring-engine", "digit-recognizer"] },
];
