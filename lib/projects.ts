export type Category = "AI & ML" | "Data Analytics" | "Web & APIs";
export type Project = {
  repo: string;
  name: string;
  description: string;
  highlights: string[];
  tech: string[];
  category: Category;
  featured?: boolean;
  image?: string;
  demo?: string;
};

export const repoUrl = (repo: string) => `https://github.com/TanviYedvi/${repo}`;

export const projects: Project[] = [
  {
    repo: "AI-Teaching-Assistant-RAG", name: "RAG AI Teaching Assistant", category: "AI & ML", featured: true,
    description: "Answers questions about a YouTube lecture playlist and points to the matching timestamp.",
    highlights: ["Translates Hindi lectures to English with Whisper and embeds the chunks with BGE-M3", "Retrieves the closest segments and answers with a local Llama 3 model", "Streamlit chat with an embedded video player"],
    tech: ["Python", "Streamlit", "Ollama", "Llama 3", "BGE-M3", "Whisper", "Scikit-learn"],
  },
  {
    repo: "TruthLens--Fake-News-Detection-System-", name: "TruthLens: Fake News Detection", category: "AI & ML", featured: true,
    description: "Classifies news text as real or fake and shows the model's confidence.",
    highlights: ["Compared Logistic Regression, Naive Bayes and calibrated LinearSVC", "LinearSVC scored 99.6% test accuracy on the Kaggle Fake and Real News dataset", "TF-IDF features with a Streamlit interface"],
    tech: ["Python", "Scikit-learn", "TF-IDF", "NLTK", "Streamlit"],
    demo: "https://truthlens-fake-news-detection-system.streamlit.app/",
  },
  {
    repo: "EcoFarm-Advisor-Smart-Crop-Fertilizer-Recommendation-System", name: "EcoFarm Advisor", category: "AI & ML", featured: true,
    description: "Recommends a crop and fertilizers from soil nutrients, pH and live local weather.",
    highlights: ["Decision Tree model, compared against Random Forest and KNN", "Live weather from the OpenWeather API", "Soil health report, organic alternatives and a CO₂e estimate"],
    tech: ["Python", "Scikit-learn", "Pandas", "Streamlit", "OpenWeather API"],
    demo: "https://ecofarm-advisor-smart-crop-fertilizer-recommendation-system-gd.streamlit.app/",
  },
  {
    repo: "Movie-Match-Content-Based-Recommendation-System", name: "MovieMatch", category: "AI & ML", featured: true,
    description: "Content-based recommender that suggests five similar movies, with posters.",
    highlights: ["Cosine similarity over text features from movie metadata", "Explored K-Means, Hierarchical and DBSCAN clustering", "Posters from the TMDb API"],
    tech: ["Python", "Pandas", "Scikit-learn", "NLTK", "Streamlit", "TMDb API"],
    demo: "https://movie-match-content-based-recommendation-system-hnvyc6nqxsyta2.streamlit.app/",
  },
  {
    repo: "Movie-Match-recommendation-system-using-R", name: "MovieMatch in R", category: "AI & ML",
    description: "The movie recommender built in R, with an interactive Shiny app.",
    highlights: ["Text features from movie metadata, reduced to 100 components", "Similarity scores shown as a chart"],
    tech: ["R", "Shiny", "text2vec", "ggplot2"],
  },
  {
    repo: "Road-Accident-Analysis-Dashboard", name: "Road Accident Analysis", category: "Data Analytics",
    description: "Dashboard of 2021–2022 road accident data, with metrics checked in SQL.",
    highlights: ["Year-over-year casualty trends", "Breakdowns by vehicle, road type, area and lighting"],
    tech: ["PostgreSQL", "SQL", "Power BI"], image: "/projects/road.png",
  },
  {
    repo: "Blinkit-Sales-And-Customer-Analysis", name: "Blinkit Sales Analysis", category: "Data Analytics",
    description: "Power BI dashboard on Blinkit sales, customer ratings and outlet performance.",
    highlights: ["KPIs for total sales, average sales, items and rating", "Comparisons by item type, outlet size and location"],
    tech: ["Power BI", "DAX", "Data modeling"], image: "/projects/blinkit.png",
  },
  {
    repo: "Hospital-Emergency-Room-Dashboard-Excel-Project", name: "Hospital ER Dashboard", category: "Data Analytics",
    description: "Excel dashboard tracking emergency room patient flow and performance.",
    highlights: ["Waiting time, satisfaction and admission status", "Data model and calendar table in Power Pivot"],
    tech: ["Excel", "Power Query", "Power Pivot", "DAX"], image: "/projects/hospital.png",
  },
  {
    repo: "Wanderlust-Online-Property-Booking-Management-System", name: "Wanderlust Property Booking", category: "Web & APIs",
    description: "Property booking platform with separate customer and owner dashboards.",
    highlights: ["Listings, bookings and reviews", "PDF receipts for bookings"],
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap", "FPDF"],
  },
  {
    repo: "fastapi-patient-management-api", name: "Patient Management API", category: "Web & APIs",
    description: "REST API for patient records, built while learning FastAPI.",
    highlights: ["Create, read, update, delete and sort", "Pydantic validation with computed BMI"],
    tech: ["Python", "FastAPI", "Pydantic", "Uvicorn"],
  },
];
