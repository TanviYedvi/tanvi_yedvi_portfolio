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

// Newest first. Leave out "image" to show a placeholder.
export const certifications: { name: string; issuer: string; date: string; image?: { src: string; width: number; height: number } }[] = [
  { name: "GenAI Camp", issuer: "AlgoUniversity", date: "July 2026", image: { src: "/certificates/algouniversity-genai-camp.png", width: 2000, height: 1414 } },
  { name: "Advanced Course on Green Skills and Artificial Intelligence", issuer: "Edunet Foundation", date: "November 2025", image: { src: "/certificates/edunet-green-skills-ai.png", width: 1010, height: 711 } },
  { name: "Google Cloud Generative AI Virtual Internship", issuer: "SmartBridge", date: "September – October 2025", image: { src: "/certificates/smartbridge-google-cloud-genai.png", width: 595, height: 837 } },
  { name: "GenAI Powered Data Analytics Job Simulation", issuer: "Forage (Tata Group)", date: "June 2025", image: { src: "/certificates/forage-tata-genai-analytics.jpg", width: 1755, height: 1240 } },
  { name: "IgniteX 1.0 – Entrepreneurship & Innovation Program", issuer: "Wadhwani Foundation", date: "April 2025", image: { src: "/certificates/wadhwani-ignitex.png", width: 1430, height: 1080 } },
  { name: "Microsoft Cloud Security Masterclass", issuer: "EY", date: "February 2025", image: { src: "/certificates/ey-cloud-security.png", width: 937, height: 656 } },
  { name: "Getting Started with Enterprise Data Science", issuer: "IBM", date: "April 2024", image: { src: "/certificates/ibm-enterprise-data-science.png", width: 1043, height: 798 } },
  { name: "Introduction to Data Science", issuer: "Infosys Springboard", date: "March 2024", image: { src: "/certificates/infosys-data-science.png", width: 1107, height: 777 } },
  { name: "Introduction to Programming Using Python", issuer: "Infosys Springboard", date: "March 2024", image: { src: "/certificates/infosys-python.png", width: 1253, height: 846 } },
  { name: "Azure Data & AI Masterclass", issuer: "EY", date: "December 2023", image: { src: "/certificates/ey-azure-data-ai.png", width: 983, height: 693 } },
  { name: "TCS iON Career Edge – Young Professional", issuer: "Tata Consultancy Services", date: "November 2023", image: { src: "/certificates/tcs-ion-career-edge.png", width: 1276, height: 861 } },
];
