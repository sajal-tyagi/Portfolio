/**
 * PORTFOLIO DATA - SAJAL TYAGI
 * ==============================================================================
 * Centralized Single Source of Truth for all portfolio content.
 * 
 * TO UPDATE RESUME:
 * Simply replace `public/resume.pdf` with your latest PDF file using the exact same filename.
 * ==============================================================================
 */

export const personalInfo = {
  name: "Sajal Tyagi",
  role: "Business × Data × Product × AI",
  badge: "NSUT ECAM '27 | Open to Analyst, Strategy & Product Roles",
  tagline: "Solving real-world business and operational challenges through data modeling, analytical thinking, and product intuition.",
  shortBio: "Final-year engineering student in ECAM (Electronics & Communication with AI/ML) at Netaji Subhas University of Technology (NSUT). Experienced in turning complex multi-variable datasets into actionable commercial recommendations, predictive risk models, and interactive analytics dashboards.",
  location: "Delhi, India",
  email: "tyagisajal2005@gmail.com",
  phone: "+91-8279393779",
  github: "https://github.com/sajal-tyagi",
  linkedin: "https://www.linkedin.com/in/sajaltyagi2005",
  resumePath: "/resume.pdf",
  profileImage: "/profile.jpg",
  universityLogo: "/nsut-logo.jpeg",
  stats: [
    { label: "Academic Institution", value: "NSUT Delhi" },
    { label: "B.Tech Specialization", value: "ECAM (Electronics & Communication with AI/ML)" },
    { label: "Records Analyzed", value: "25,000+" },
    { label: "Core Tooling", value: "Python · SQL · Power BI" }
  ]
};

export const aboutContent = {
  headline: "Bridging quantitative engineering problem solving with commercial and analytical strategy.",
  paragraphs: [
    "I am a fourth-year engineering student at Netaji Subhas University of Technology (NSUT), pursuing B.Tech in ECAM (Electronics & Communication with AI/ML). My academic foundation combines mathematical problem solving, systems analysis, and machine learning with a strong drive toward business analytics, product thinking, and strategy.",
    "Rather than treating data as an isolated technical exercise, I focus on how analytics drives decision-making: diagnosing customer drop-offs across funnel stages, evaluating credit default risk through multi-metric model trade-offs, and uncovering regional market opportunities to guide commercial decisions.",
    "From managing placement operations for 5,000+ students at NSUT to conducting EV market-entry research at Finlatics and building full-stack analytics dashboards, I bring curiosity, structured problem breakdown, and clear communication to every challenge."
  ],
  pillars: [
    {
      title: "Analytical & Data Thinking",
      desc: "Structured exploratory analysis, SQL business queries, feature engineering, and statistical evaluations to answer concrete business questions."
    },
    {
      title: "Commercial & Business Lens",
      desc: "Translating data findings into practical insights, market opportunity scores, risk mitigation, and clear business recommendations."
    },
    {
      title: "Product & User Thinking",
      desc: "Designing intuitive interfaces, interactive dashboards, and funnel analyses that make data accessible and actionable for stakeholders."
    }
  ]
};

export const educationData = [
  {
    degree: "B.Tech in ECAM (Electronics & Communication with AI/ML)",
    institution: "Netaji Subhas University of Technology (NSUT), Delhi",
    period: "2023 – 2027",
    score: "CGPA: 8.00",
    description: "Focus on AI/ML fundamentals, data structures, algorithms, signal analysis, probability & statistics, and computational modeling."
  },
  {
    degree: "Class XII (CBSE Senior Secondary)",
    institution: "Wood Row School, Bareilly",
    period: "2023",
    score: "91.2%",
    description: "Physics, Chemistry, Mathematics, English & Physical Education."
  },
  {
    degree: "Class X (CBSE Secondary)",
    institution: "SGRM School, Bareilly",
    period: "2021",
    score: "97.6%",
    description: "97.6% — Strong academic performance across Mathematics, Science, Social Science, Hindi & English."
  }
];

export const experienceData = [
  {
    id: "nsut-apc",
    role: "Assistant Placement Coordinator",
    organization: "Netaji Subhas University of Technology (NSUT)",
    period: "Apr 2025 – Present",
    type: "Leadership & Operations",
    location: "New Delhi",
    bullets: [
      "Co-managing placement operations, corporate outreach, and recruitment drives for a university cohort of 5,000+ students across multiple engineering disciplines.",
      "Liaising directly with senior recruiters, HR leaders, and company executives to coordinate on-campus hiring logistics, scheduling, and student candidate shortlisting.",
      "Streamlining placement operational workflows, candidate data management, and communication pipelines to ensure smooth drive execution."
    ],
    tags: ["Operations", "Stakeholder Management", "Recruiter Outreach", "Workflow Coordination"]
  },
  {
    id: "finlatics-intern",
    role: "Market Research Intern",
    organization: "Finlatics",
    period: "Apr 2025 – Jun 2025",
    type: "Market & Financial Analysis",
    location: "Remote / Hybrid",
    bullets: [
      "Researched the electric vehicle (EV) market for a traditional petrol-car company evaluating potential market entry.",
      "Analyzed EV industry trends, consumer adoption factors, and competitive landscape to prepare a comprehensive market-entry presentation and research thesis.",
      "Formulated research-backed strategic considerations and recommendations on market opportunities for mentor evaluation."
    ],
    tags: ["EV Market Research", "Competitive Analysis", "Market-Entry Strategy", "Consumer Trends"]
  },
  {
    id: "edunet-intern",
    role: "AI ML Intern",
    organization: "Edunet Foundation – AICTE (IBM SkillsBuild)",
    period: "Jun 2025 – Jul 2025",
    type: "Data Science Internship",
    location: "Virtual",
    bullets: [
      "Completed the IBM SkillsBuild AI/ML internship with practical exposure to applied machine learning fundamentals.",
      "Worked with Python and Scikit-learn to explore data, train supervised learning models, and understand classification metrics."
    ],
    tags: ["Python", "Scikit-learn", "AI/ML Fundamentals", "IBM SkillsBuild"]
  },
  {
    id: "upptcl-intern",
    role: "Engineering Intern (Substation & Transmission)",
    organization: "UPPTCL (Uttar Pradesh Power Transmission Corp. Ltd.)",
    period: "Jun 2025 – Jul 2025",
    type: "Technical & Operations",
    location: "Uttar Pradesh",
    bullets: [
      "Gained practical exposure to power transmission systems, substation operations, and grid infrastructure.",
      "Observed daily substation maintenance routines, switchyard equipment, and operational monitoring workflows."
    ],
    tags: ["Operations", "Power Transmission", "Substation Operations", "Infrastructure"]
  }
];

export const leadershipData = [
  {
    role: "Public Relations Head",
    organization: "Ashvamedh East",
    period: "Aug 2023 – Present",
    description: "Leading branding, public communication strategies, and external sponsor relationships for university cultural and technical festivals."
  },
  {
    role: "Active Member",
    organization: "DevComm, YUVA Society & Dhirah NSUT",
    period: "2023 – Present",
    description: "Actively contributing to community technical workshops, socio-economic initiatives, and campus-wide student welfare programs."
  }
];

export const projectsData = [
  {
    id: "loan-default-prediction",
    title: "Loan Default Risk Prediction",
    subtitle: "Credit Risk Analytics & Interactive Streamlit Risk App",
    domain: "Credit Risk / Financial Risk / Machine Learning",
    category: "risk-ml",
    featured: true,
    summary: "Credit risk assessment workflow comparing multiple classification algorithms to evaluate borrower default probability, prioritizing recall (0.931) to minimize costly false negatives, deployed via Streamlit.",
    keyMetrics: [
      { label: "Top Model Recall", value: "93.1% (Random Forest)" },
      { label: "Models Compared", value: "Logistic Reg, RF, XGBoost" },
      { label: "Deployment", value: "Streamlit Risk App" }
    ],
    techStack: ["Python", "Scikit-learn", "Random Forest", "XGBoost", "Streamlit", "Matplotlib"],
    links: {
      github: "https://github.com/sajal-tyagi/loan-default-prediction",
      live: null
    },
    deepDive: {
      problem: "In credit lending and financial risk management, treating all misclassifications equally is dangerous: failing to detect an actual defaulter (false negative) causes substantial credit loss, whereas declining a creditworthy borrower (false positive) merely forfeits marginal interest income.",
      datasetAndScope: "Synthetic credit applicant dataset featuring credit scores, annual income, loan amount, debt-to-income (DTI) ratio, employment duration, and historical default indicators.",
      methodology: [
        "Performed exploratory data analysis and feature preprocessing including missing value imputation, categorical encoding, and feature scaling.",
        "Trained three distinct classification algorithms: Logistic Regression (baseline), Random Forest Classifier, and XGBoost.",
        "Evaluated models across multiple performance metrics (Accuracy, Precision, Recall, F1-Score, ROC-AUC) and generated confusion matrices to evaluate operational risk tradeoffs.",
        "Built an interactive Streamlit application allowing loan officers to input applicant profiles and receive real-time risk scores with explainable probability bands."
      ],
      keyFindings: [
        "Random Forest achieved the optimal risk-sensitive performance with 93.1% Recall (0.931), 67.5% Accuracy, and an F1 score of 0.788.",
        "Logistic Regression offered higher precision (77.8%) but missed over 35% of defaulters (64.8% recall), making it unsuitable for conservative underwriting.",
        "Highlighted the critical business takeaway that metric selection in financial risk must align with the asymmetric cost of false negatives."
      ],
      businessRecommendations: [
        "Adopt the recall-optimized Random Forest model as a tier-1 screening mechanism for incoming loan applications.",
        "Implement a two-stage underwriting threshold where borderline risk applicants undergo secondary manual verification rather than outright automated denial."
      ]
    }
  },
  {
    id: "customer-shopping-behavior",
    title: "Customer Shopping Behavior Analysis",
    subtitle: "Retail Analytics, Segment Profiling & Power BI Dashboard",
    domain: "Retail Analytics / Business Analytics / BI",
    category: "analytics",
    featured: true,
    summary: "Comprehensive retail analysis examining customer purchase patterns, subscription impacts, and product category revenues using Python for EDA, SQL for business queries, and an interactive Power BI dashboard.",
    keyMetrics: [
      { label: "Analytics Pipeline", value: "Python + SQL + Power BI" },
      { label: "Key Dimensions", value: "Category, Age, Subscriptions" },
      { label: "Dashboard & Analysis", value: "Interactive Dashboard & Business Insights" }
    ],
    techStack: ["Python", "Pandas", "SQL", "Power BI", "Jupyter Notebook"],
    links: {
      github: "https://github.com/sajal-tyagi/customer_shopping_behavious_analysis",
      live: null
    },
    deepDive: {
      problem: "Retail leadership required data-backed clarity on customer purchasing patterns across age demographics, subscription tiers, product categories, and promotional shipping preferences to optimize merchandising and marketing spend.",
      datasetAndScope: "Multi-variable retail transaction dataset containing customer demographics (age, gender), transaction details (items purchased, category, purchase amount, payment method), ratings, frequency, and subscription status.",
      methodology: [
        "Cleaned and transformed source dataset using Python Pandas; examined distributions of spend, rating trends, and demographic splits.",
        "Wrote structured SQL business queries to calculate category-level revenue contributions, average basket values, and subscription revenue lift.",
        "Designed and published an interactive Power BI dashboard featuring KPI cards, dynamic age-bracket charts, product category breakdowns, and multi-dimensional slicers."
      ],
      keyFindings: [
        "Identified key revenue-driving product categories and analyzed average transaction values across diverse age cohorts.",
        "Quantified the relationship between subscription status and repeat purchase frequency, providing clear rationale for loyalty program expansion.",
        "Evaluated the impact of shipping discounts and promotional codes on customer review ratings and basket sizes."
      ],
      businessRecommendations: [
        "Tailor seasonal merchandising campaigns toward high-spending age demographics for top revenue categories.",
        "Strengthen subscription incentives to increase customer lifetime value and consistent recurring orders."
      ]
    }
  },
  {
    id: "patient-journey-analytics",
    title: "Patient Journey & Treatment Adoption Analytics",
    subtitle: "Healthcare Funnel Drop-off & Market Opportunity Platform",
    domain: "Healthcare Analytics / Business Analytics",
    category: "healthcare-data",
    featured: true,
    summary: "End-to-end healthcare analytics system analyzing 25,000+ synthetic patient records to pinpoint critical stage drop-offs, quantify adoption drivers, and prioritize regional market opportunities with a full-stack React + FastAPI dashboard.",
    keyMetrics: [
      { label: "Cohort Size", value: "25,000+ Records" },
      { label: "Overall Adoption", value: "43.3%" },
      { label: "Largest Drop-off", value: "46.3% (Diagnosis → Doctor)" },
      { label: "Model ROC-AUC", value: "0.686" }
    ],
    techStack: ["Python", "Pandas", "Scikit-learn", "FastAPI", "React", "SQL"],
    links: {
      github: "https://github.com/sajal-tyagi/patient-journey-treatment-adoption-analytics",
      live: "https://patient-journey-analytics.vercel.app"
    },
    deepDive: {
      problem: "Pharmaceutical commercial teams often lack visibility into exactly where and why prospective patients drop off before initiating specialty therapies. Without quantitative attribution, commercial budgets are misallocated between physician education, patient financial assistance, and regional marketing.",
      datasetAndScope: "25,000+ synthetically generated patient records spanning demographic variables, insurance status, clinical severity, physician recommendations, out-of-pocket costs, and journey stage milestones. Synthetic data was used to demonstrate analytics rigor without compromising real patient privacy.",
      methodology: [
        "Constructed a 6-stage patient funnel (Symptom Onset → Diagnosis → Doctor Consultation → Prescription → Initiation → Continuation) to calculate stage-by-stage transition conversion rates.",
        "Executed 20 analytical SQL queries with CTEs and window functions to segment adoption rates by geography, payer status, and out-of-pocket cost brackets.",
        "Trained an interpretable Logistic Regression classification model (ROC-AUC 0.686) to identify the highest-impact positive and negative adoption associations.",
        "Formulated a composite Market Opportunity Score combining untreated patient volume with adoption gaps to rank commercial priority regions.",
        "Built and deployed an interactive 7-page analytics dashboard with a FastAPI REST backend and React frontend."
      ],
      keyFindings: [
        "Overall Therapy X initiation rate stands at 43.3%, with the single largest drop-off occurring between Diagnosis and Doctor Consultation (46.3% lost).",
        "Physician recommendation nearly doubles adoption (64.0% vs 33.9%), representing the single strongest positive predictor.",
        "Uninsured patients adopt at only 29.3% vs 48.5% for insured patients, while very high treatment costs cut adoption by nearly half (26.1% vs 48.3%).",
        "The Southeast region represents the highest market opportunity (Opportunity Score 0.776, 3,118 untreated patients), followed closely by the Northeast."
      ],
      businessRecommendations: [
        "Allocate commercial investment toward physician education & engagement programs to drive upfront diagnosis-to-consultation conversions.",
        "Design targeted patient affordability and co-pay assistance programs for underinsured cohorts facing out-of-pocket cost barriers.",
        "Focus regional field sales and medical science liaisons in Southeast and Northeast territories for maximum untreated patient reach."
      ]
    }
  }
];

export const skillsData = {
  analyticsAndBI: {
    categoryName: "Analytics & Business Intelligence",
    description: "Quantitative querying, data transformation, metric formulation, and executive dashboarding.",
    skills: [
      "SQL (CTEs, Window Functions)",
      "Python (Pandas, NumPy)",
      "Power BI Dashboarding",
      "Microsoft Excel (VLOOKUP, Pivot, What-If)",
      "Data Visualization (Matplotlib, Seaborn)",
      "Exploratory Data Analysis (EDA)",
      "Consumer Behavior Analysis",
      "Business Analysis",
      "Risk Analysis"
    ]
  },
  machineLearningAndData: {
    categoryName: "Machine Learning & Artificial Intelligence",
    description: "Statistical modeling, predictive algorithms, classification trade-offs, and generative AI systems.",
    skills: [
      "Scikit-learn",
      "Logistic Regression",
      "Random Forest",
      "XGBoost",
      "Model Evaluation (ROC-AUC, Confusion Matrix)",
      "Feature Engineering",
      "AI & Prompt Engineering",
      "Generative AI",
      "Agentic AI",
      "Retrieval-Augmented Generation (RAG)",
      "LLM-based Models"
    ]
  },
  businessAndStrategy: {
    categoryName: "Business & Strategy",
    description: "Translating business questions into analytical frameworks and actionable recommendations.",
    skills: [
      "Market Research",
      "Business Problem Structuring",
      "Market-Entry Strategy",
      "Consumer Trends",
      "Risk Analysis",
      "Business Analysis",
      "Stakeholder Management",
      "Project & Operations Coordination",
      "JIRA Workflow Basics"
    ]
  },
  programmingAndTools: {
    categoryName: "Programming & Platforms",
    description: "Modern languages, development environments, and API integrations.",
    skills: [
      "Python",
      "SQL",
      "C++",
      "JavaScript",
      "HTML5 / CSS3",
      "Git & GitHub",
      "FastAPI & Streamlit",
      "VS Code & Jupyter Notebooks"
    ]
  }
};

export const certificationsData = [
  {
    title: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle",
    year: "July 2026",
    credentialId: "100703009AAI26OFA",
    badgeType: "Oracle Certification",
    highlight: "Autonomous agent architectures, LLM orchestration, and enterprise agentic AI workflows.",
    fileUrl: "/certificates/oracle-agentic-ai-certificate.pdf"
  },
  {
    title: "OCI 2024 Generative AI Certified Professional",
    issuer: "Oracle University",
    year: "July 2024",
    badgeType: "Oracle Certified Professional",
    highlight: "Enterprise generative AI deployment, LLM fine-tuning, retrieval techniques, and cloud AI infrastructure.",
    fileUrl: "/certificates/oracle-2024-generative-ai-certificate.pdf"
  },
  {
    title: "McKinsey.org Forward Online Learning Program",
    issuer: "McKinsey & Company",
    year: "June 2026",
    badgeType: "Program Credential & Badge",
    highlight: "Structured problem-solving approach, influential communication, digital toolkit, and adaptability.",
    fileUrl: "/certificates/mckinsey-forward-certificate.pdf",
    badgeUrl: "/certificates/mckinsey-forward-badge.png"
  },
  {
    title: "Prompt Engineering",
    issuer: "Infosys Springboard",
    year: "April 2026",
    badgeType: "Course Credential",
    highlight: "Prompt design patterns, LLM reasoning, and generative AI application workflows.",
    fileUrl: "/certificates/infosys-prompt-engineering-certificate.pdf",
    verificationUrl: "https://validate.onwingspan.com/"
  },
  {
    title: "The Ultimate Job Ready Data Science Course",
    issuer: "CodeWithHarry",
    year: "October 2025",
    credentialId: "CWH-THE-ULTIMATE-JOB-READY-DATA-SCIENCE-COURSE-qHK7KY4V",
    badgeType: "Course Certificate",
    highlight: "End-to-end data science covering Python, statistics, exploratory analysis, and applied machine learning.",
    fileUrl: "/certificates/codewithharry-data-science-certificate.pdf"
  },
  {
    title: "Market Research Analyst (MREP)",
    issuer: "Finlatics",
    year: "May – Jun 2025",
    credentialId: "MREP-9110381736bb0f73",
    badgeType: "Experience Certificate",
    highlight: "Comprehensive market research certification covering sector trends, competitive landscape, and market-entry analysis.",
    fileUrl: "/certificates/finlatics-market-research-certificate.pdf",
    verificationUrl: "https://finlatics.com/credentialscheck"
  },
  {
    title: "Academic & Industry Letters of Recommendation",
    issuer: "NSUT & Finlatics",
    year: "March 2026",
    badgeType: "Verified Endorsements",
    highlight: "Formally endorsed by Head of Department (Prof. Rashmi Gupta), Faculty (Dr. Aarti Jain), and Industry Supervisor (Finlatics).",
    documents: [
      { label: "HOD LOR (Prof. Rashmi Gupta)", url: "/certificates/nsut-hod-recommendation-letter.pdf" },
      { label: "Faculty LOR (Dr. Aarti Jain)", url: "/certificates/nsut-faculty-recommendation-letter.pdf" },
      { label: "Industry LOR (Finlatics)", url: "/certificates/finlatics-recommendation-letter.pdf" }
    ]
  }
];
