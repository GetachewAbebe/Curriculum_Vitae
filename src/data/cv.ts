/**
 * The CV content. Edit this file to update both the website and the PDF.
 * It is checked against src/data/schema.ts by the unit tests and at build time
 * (validation stays out of the browser bundle).
 */
import type { CV } from "./schema";

export const cv: CV = {
  name: "Getachew Abebe",
  headline: "AI/ML Engineer · Data Scientist",
  summary:
    "I build RAG applications and agentic workflows that hold up in production: document intelligence that cut vision-model costs by ~80%, contract search with 75% better context precision, and browser agents that transcribe meetings in under 30 seconds.",
  siteUrl: "https://getachewabebe.github.io/Curriculum_Vitae/",
  email: "gechachin@gmail.com",
  availability: "Open to AI/ML roles and research collaborations",
  contactLine:
    "Whether it's a role, a research idea or a RAG system that needs building, email is the quickest way to reach me.",
  phone: "+251910214944",
  profiles: [
    { network: "LinkedIn", url: "https://www.linkedin.com/in/getachewabebea/", username: "getachewabebea" },
    { network: "GitHub", url: "https://github.com/GetachewAbebe", username: "GetachewAbebe" },
  ],
  metrics: [
    { value: "~80%", label: "lower vision-model processing cost, Document Intelligence Refinery" },
    { value: "75%", label: "better context precision, Contract Assistant AI" },
    { value: "<30 s", label: "meeting transcription latency, Project Athena" },
    { value: "85%", label: "accuracy predicting crop harvest yields, MiNT" },
  ],
  jobs: [
    {
      id: "relevance-lab",
      role: "AI Engineer / Data Scientist",
      org: "Relevance Lab (client: EthSwitch)",
      start: "2026-04",
      end: null,
      type: "contract",
      highlights: [
        {
          title: "Agentic platform assistant",
          text: "Architected a LangGraph assistant for the Central Billing Platform and the Shared Lending Platform, combining hybrid RAG with deterministic tool calls for secure, read-only transaction status queries, biller lookups and dispute tracking.",
        },
        {
          title: "Billing cutoff automation",
          text: "Automated scheduled cutoff life cycles across distributed services with n8n and REST APIs, using idempotency controls and automated polling to remove manual intervention and speed up fault alerting.",
        },
        {
          title: "Real-time fraud detection",
          text: "Engineered a shadow-mode deployment of an open-source fraud engine with Docker Compose, configuring real-time rules and stress-testing anomaly scoring on simulated payment traffic.",
        },
        {
          title: "Fraud model evaluation",
          text: "Led testing and ML evaluation for a fraud management module: labeled transaction datasets, LightGBM models exported to ONNX, and end-to-end validation of real-time scoring.",
        },
      ],
      tech: ["LangGraph", "RAG", "n8n", "REST APIs", "Docker", "LightGBM", "ONNX", "Fraud Detection"],
    },
    {
      id: "deeplearningintelligence",
      role: "AI Engineer",
      org: "DeepLearningIntelligence",
      start: "2025-04",
      end: "2025-09",
      type: "remote contract",
      highlights: [
        {
          title: "Project Athena, autonomous meeting participant",
          text: "Architected a containerized headless browser engine with Playwright and Docker that captures lossless meeting audio, with VAD-guided chunking and transcript-grounded Pydantic validation.",
        },
        {
          title: "Interactive video customer support",
          text: "Built an end-to-end multimodal agent joining Tavus video personas and ElevenLabs voice synthesis to a sub-second, grounded RAG knowledge base for live video calls.",
        },
      ],
      tech: ["Playwright", "Docker", "Pydantic", "RAG", "Tavus", "ElevenLabs"],
    },
    {
      id: "betin-researcher",
      role: "AI Researcher",
      org: "BETiN",
      start: "2022-04",
      end: "2026-03",
      type: "full time",
      highlights: [
        {
          title: "Customer feedback analytics",
          text: "Engineered an engine using Python, LangChain and LLMs for topic modeling, sentiment classification and root-cause extraction on unstructured reviews.",
        },
        {
          title: "Plant disease classification",
          text: "Trained and evaluated a deep convolutional neural network with data augmentation and transfer learning to identify localized crop damage from raw imagery.",
        },
      ],
      tech: ["Python", "LangChain", "LLMs", "Computer Vision"],
    },
    {
      id: "betin-junior",
      role: "Junior AI Researcher",
      org: "BETiN",
      start: "2017-04",
      end: "2019-09",
      type: "full time",
      highlights: [
        {
          title: "Crop pathology datasets",
          text: "Analyzed and preprocessed images across 30+ disease categories, building OpenCV augmentation pipelines to prepare balanced datasets for deep learning.",
        },
        {
          title: "Bioinformatics pipelines",
          text: "Built Python preprocessing and feature extraction for biological sequence data, covering alignment, genomic data cleaning and baseline benchmarks.",
        },
      ],
      tech: ["Python", "OpenCV", "Computer Vision"],
    },
    {
      id: "mint",
      role: "Software Engineer",
      org: "MiNT",
      start: "2015-04",
      end: "2017-03",
      type: "full time",
      highlights: [
        {
          title: "Harvest yield prediction",
          text: "Built a scikit-learn tool that predicts crop yields from rainfall, soil temperature and past harvest records.",
        },
        {
          title: "Agricultural data integration",
          text: "Wrote SQL to clean and combine records from regional offices into a single database feeding Tableau dashboards.",
        },
      ],
      tech: ["Scikit-learn", "SQL", "Tableau"],
    },
  ],
  projects: [
    {
      id: "document-intelligence-refinery",
      name: "Document Intelligence Refinery",
      summary:
        "Multi-stage agentic extraction and RAG pipeline for complex PDFs, with confidence-gated escalation, hierarchical PageIndex traversal and bounding-box provenance.",
      tech: ["Python", "LangGraph", "ChromaDB", "Vision VLMs", "RAG"],
    },
    {
      id: "contract-assistant-ai",
      name: "Contract Assistant AI",
      summary:
        "Legal document Q&A platform using multi-stage context re-ranking and semantic query transformation for grounded clause retrieval.",
      tech: ["RAG", "Pinecone", "LangChain"],
    },
    {
      id: "athena",
      name: "Athena: Executive Governance Suite",
      summary:
        "Joins Zoom sessions autonomously and turns raw audio into structured decision matrices, delivered through custom WordPress plugins.",
      tech: ["Playwright", "Docker", "GCP"],
    },
  ],
  skills: [
    {
      group: "AI specializations",
      items: [
        "Generative AI",
        "RAG",
        "LLMs",
        "Vision VLMs",
        "Computer Vision",
        "Prompt Engineering",
        "Federated Learning",
        "Credit Scoring",
        "Fraud Detection",
        "AI Governance",
      ],
    },
    {
      group: "ML and AI frameworks",
      items: [
        "LangGraph",
        "LangChain",
        "PyTorch",
        "TensorFlow",
        "Scikit-learn",
        "Keras",
        "LightGBM",
        "ONNX",
        "OpenCV",
        "Pydantic",
      ],
    },
    {
      group: "Cloud and tools",
      items: [
        "AWS",
        "GCP",
        "Docker",
        "Airflow",
        "Git",
        "n8n",
        "REST APIs",
        "Playwright",
        "PostgreSQL",
        "MySQL",
        "Pinecone",
        "FAISS",
        "ChromaDB",
        "Tableau",
        "Tavus",
        "ElevenLabs",
      ],
    },
    { group: "Languages", items: ["Python", "SQL", "Java", "C++", "C#", "R"] },
  ],
  education: [
    {
      title: "Intensive Training in AI, ML and Data Engineering",
      org: "10 Academy",
      start: "2024-02",
      end: "2024-10",
      kind: "training",
    },
    {
      title: "MSc in Information Systems",
      org: "Addis Ababa University",
      start: "2019-10",
      end: "2022-03",
      kind: "degree",
    },
    {
      title: "BSc in Information Technology",
      org: "Hawassa University",
      start: "2010-10",
      end: "2014-07",
      kind: "degree",
    },
  ],
};
