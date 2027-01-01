// All site content lives here. Empty strings are hidden on the site.
export const profile = {
  name: "Tanvi Yedvi",
  role: "AI/ML Intern & Aspiring AI/ML Engineer",
  intro: "Building AI-powered applications using Machine Learning, LLMs and Generative AI.",
  github: "https://github.com/TanviYedvi",
  linkedin: "https://www.linkedin.com/in/tanvi-yedvi/",
  email: "tanviyedvi@gmail.com",
  college: "Dr. D. Y. Patil School of Science & Technology, Tathawade, Pune",
  degree: "B.Tech in Artificial Intelligence & Data Science",
  graduation: "2027",
  cgpa: "9.2/10",
};

// From the resume.
export const skills: { title: string; items: string[] }[] = [
  { title: "Generative AI & NLP", items: ["LLMs", "RAG", "BGE-M3", "Ollama", "Llama 3", "Whisper", "TF-IDF", "Cosine Similarity"] },
  { title: "Machine Learning", items: ["Scikit-learn", "Regression", "Classification", "Clustering", "Recommendation Systems", "Feature Engineering", "Model Evaluation"] },
  { title: "Data Analysis & Visualization", items: ["Pandas", "NumPy", "Data Cleaning", "EDA", "Matplotlib", "Seaborn", "Power BI", "Excel"] },
  { title: "Web Development", items: ["HTML", "CSS", "JavaScript", "React.js"] },
  { title: "Backend & Databases", items: ["FastAPI", "Pydantic", "SQLAlchemy", "REST APIs", "MySQL", "PostgreSQL"] },
  { title: "Programming", items: ["Python", "SQL"] },
  { title: "Tools", items: ["Git", "GitHub", "Jupyter Notebook", "VS Code", "Streamlit"] },
];

// Earlier education, newest first.
export const schooling = [
  { title: "Higher Secondary (HSC, 12th)", school: "Rani Parvati Devi Junior College, Sawantwadi", board: "Maharashtra State Board", year: "2023" },
  { title: "Secondary (SSC, 10th)", school: "New English School, Bhedshi", board: "Maharashtra State Board", year: "2021" },
];

export const experience = [
  {
    company: "Artistic Spacez Productions Pvt. Ltd.",
    title: "AI/ML Intern",
    period: "September 2026 – Present",
    summary: "Developed an AI-powered chatbot for the company's marketplace website.",
    points: [
      "Built with FastAPI, React and Google Gemini.",
      "Built a RAG knowledge base from 99 approved FAQs and 8 company documents using Gemini embeddings and cosine similarity.",
      "Implemented source-based answer verification, safety controls and Hindi/Hinglish support.",
      "Achieved 87.2% retrieval accuracy in evaluation, with automated tests in Pytest and Vitest.",
    ],
    tech: ["FastAPI", "React", "Google Gemini", "RAG", "Embeddings", "Pytest", "Vitest"],
  },
];

export const certifications: { name: string; issuer: string; year?: string; url?: string }[] = [
  { name: "Generative AI Virtual Internship", issuer: "Google Cloud, SmartInternz/SmartBridge", year: "Sep – Oct 2025" },
  { name: "GenAI Powered Data Analytics Job Simulation", issuer: "TATA" },
  { name: "Data Science", issuer: "IBM" },
  { name: "Advanced Course on Green Skills and Artificial Intelligence", issuer: "Edunet Foundation", year: "Nov 2025" },
];
