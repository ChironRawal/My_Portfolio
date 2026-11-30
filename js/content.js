/* =====================================================================
   CHIRON RAWAL: PORTFOLIO CONTENT
   Everything on the page comes from this file. To change anything, edit the
   words or numbers below and save. Keep the quotes and commas as they are.
   ===================================================================== */
window.PORTFOLIO = {

  templateNotice: false,           // true shows a "template" chip at the bottom of the page

  /* ---------- who you are ---------- */
  name: "Chiron Rawal",            // the big title. First and last name go on two lines.
  initials: "CR",                  // shown in the round logo, top left
  role: "Data Science Student | Analytics & MLOps",
  rotating: ["insights", "dashboards", "predictions", "live APIs"],   // the words that roll after "I turn raw data into"
  location: "Bangalore, India",
  timezone: "Asia/Kolkata",        // used for the live clock
  availability: "Open to internships and entry-level data roles",
  contactHeadline: "Let's talk data.",

  /* ---------- contact ---------- */
  email: "chironrawal10@gmail.com",
  phone: "+91 9468687647",
  resumeUrl: "Chiron_Rawal_Resume.pdf",   // the PDF sits next to index.html. Set to "" to hide the button.
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/chiron-rawal-34b2aa345/" },
    { label: "GitHub",   url: "https://github.com/ChironRawal" },
    { label: "LeetCode", url: "https://leetcode.com/u/Chiron_Rawal/" }
  ],

  /* ---------- about ---------- */
  summary: "I'm an MSc IT (Data Science) student with a strong foundation in data analytics, machine learning and MLOps. I work in Python, SQL, Excel, Power BI, Pandas and NumPy, with hands-on experience in data cleaning, exploratory analysis, statistical analysis and predictive modelling. I'm familiar with machine learning workflows, model deployment and MLOps tools such as MLflow, ZenML, Docker and Flask, and I like turning datasets into insights that support real decisions.",

  stats: [
    { value: 4,    suffix: "",    label: "Projects built" },
    { value: 7,    suffix: "",    label: "Certifications" },
    { value: 97.5, suffix: "%",   decimals: 1, label: "Audio classifier accuracy" },
    { value: 145,  suffix: " ms", label: "Avg API latency" }
  ],

  focus: [
    { title: "Analytics",        text: "Data cleaning, exploratory analysis and statistical analysis in Python, SQL and Excel, with Power BI for dashboards and reporting." },
    { title: "Machine learning", text: "Classification, NLP and transformer fine-tuning using Scikit-learn, TensorFlow and PyTorch, with careful model evaluation." },
    { title: "MLOps",            text: "Pipelines, experiment tracking and deployment with ZenML, MLflow, Docker and FastAPI, monitored with Prometheus and Grafana." }
  ],

  /* ---------- tools (the scrolling strip under the hero) ---------- */
  tools: ["Python", "SQL", "Pandas", "NumPy", "Power BI", "Excel", "Scikit-learn", "TensorFlow", "PyTorch", "MLflow", "ZenML", "Docker", "FastAPI", "Flask", "Git"],

  /* ---------- skills ----------
     The radar counts how many tools and methods are listed in each area (radarMax is the largest area).
     Groups with plain names show as chips. Items written as { name, level } would show as bars instead. */
  skills: {
    radarTitle: "Tools and methods by area",
    radarMax: 11,
    radar: [
      { label: "Programming",  value: 3 },
      { label: "Analysis",     value: 11 },
      { label: "Machine learning", value: 6 },
      { label: "MLOps",        value: 6 },
      { label: "Platforms",    value: 7 }
    ],
    groups: [
      { name: "Programming & databases", items: ["Python", "SQL (MySQL)", "HTML/CSS"] },
      { name: "Machine learning", items: ["Scikit-learn", "TensorFlow", "PyTorch", "NLP", "Classification", "Model evaluation"] },
      { name: "Data analysis & visualisation", wide: true, items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI", "Excel", "Exploratory data analysis", "Data cleaning", "Data preprocessing", "Statistical analysis", "Dashboards & reporting"] },
      { name: "Data pipelines & MLOps", items: ["ETL / data pipelines", "MLflow", "ZenML", "Docker", "Prometheus", "Grafana"] },
      { name: "Tools & platforms", items: ["Flask", "FastAPI", "REST APIs", "Git / GitHub", "GitHub Actions (CI/CD)", "Linux", "Jupyter Notebook"] }
    ]
  },

  /* ---------- projects ----------
     chart is the small decorative chart: "line", "bars", "area" or "scatter".
     start and end ("YYYY-MM") place the project on the timeline.
     To link a project to its code, add:  links: [ { label: "GitHub", url: "https://github.com/ChironRawal/repo-name" } ]  */
  projects: [
    {
      title: "Audio Classification MLOps",
      tag: "MLOps",
      date: "Aug 2026 - Oct 2026",
      start: "2026-08", end: "2026-10",
      description: "An end-to-end MLOps pipeline for 12-class speech keyword classification using a pretrained Wav2Vec2 model.",
      points: [
        "Built a 5-step ZenML workflow with MLflow experiment tracking and Model Registry.",
        "Converted the model to ONNX INT8 (about 117 MB) and served it with ONNX Runtime on CPU, removing PyTorch from the production image to fix startup failures.",
        "Deployed a Dockerized FastAPI service on Render, monitored with Prometheus and Grafana (requests, errors, about 145 ms average latency).",
        "Reached 97.5% accuracy and macro-F1 on a 120-sample balanced test subset, with GitHub Actions CI that builds the container and smoke-tests the API."
      ],
      metrics: [
        { value: 97.5, suffix: "%", decimals: 1, label: "Accuracy and macro-F1" },
        { value: 145, suffix: " ms", label: "Avg API latency" },
        { value: 117, suffix: " MB", label: "ONNX INT8 model" }
      ],
      stack: ["Python", "ONNX", "FastAPI", "Docker", "MLflow"],
      chart: "line"
    },
    {
      title: "Contextual Sentiment Analysis on Amazon Reviews",
      tag: "NLP",
      date: "Mar 2026 - May 2026",
      start: "2026-03", end: "2026-05",
      points: [
        "Preprocessed text with tokenization, stopword removal and sequence padding for model training.",
        "Fine-tuned transformer-based models on the Amazon Fine Food Reviews dataset for sentiment classification.",
        "Used TensorFlow and PyTorch for efficient data handling and training on large-scale text data."
      ],
      metrics: [],
      stack: ["Transformer", "NLP", "Python"],
      chart: "area"
    },
    {
      title: "Cardio Health Risk Assessment",
      tag: "Machine learning",
      date: "Jan 2026 - Mar 2026",
      start: "2026-01", end: "2026-03",
      points: [
        "Built a machine learning system to predict heart disease risk from clinical and demographic data.",
        "Ran exploratory data analysis to find the key patterns and correlations behind heart disease risk.",
        "Compared Logistic Regression and Random Forest classifiers using accuracy, a confusion matrix and classification metrics (about 58% accuracy)."
      ],
      metrics: [],
      stack: ["Python", "Machine Learning", "EDA"],
      chart: "scatter"
    },
    {
      title: "Hospital Management System",
      tag: "Web development",
      date: "Oct 2025 - Dec 2025",
      start: "2025-10", end: "2025-12",
      points: [
        "Developed a web-based system for hospital appointment booking and management.",
        "Designed the frontend in HTML and CSS, with backend functionality in PHP.",
        "Integrated a MySQL database for efficient data storage and retrieval."
      ],
      metrics: [],
      stack: ["HTML", "CSS", "PHP", "MySQL"],
      chart: "bars"
    }
  ],

  /* ---------- experience ----------
     No job roles yet, so this is left empty. The timeline section then shows the projects above over time.
     When you have an internship or job, add it here and the page switches to a normal experience timeline:
     { role: "Data Analyst Intern", org: "Company", start: "2027-06", end: "2027-08", points: ["What you did."] } */
  experience: [],

  education: [
    { degree: "MSc in Information Technology (Data Science)", school: "Alliance University, Bangalore", years: "2025 - 2027 (pursuing)" },
    { degree: "BSc in Information Technology (Software Development)", school: "Gujarat University, Ahmedabad", years: "2022 - 2025" }
  ],

  certifications: [
    { title: "Modeling Data in Power BI", issuer: "Microsoft" },
    { title: "Mathematics for Machine Learning: Multivariate Calculus", issuer: "Imperial" },
    { title: "Prepare Data for Exploration", issuer: "Google" },
    { title: "ML Tasks (Virtual Internship)", issuer: "Prodigy Infotech" },
    { title: "Oracle Analytics Cloud 2025 Certified Professional", issuer: "Oracle" },
    { title: "EDA for Machine Learning", issuer: "IBM" },
    { title: "Data Analytics Job Simulation (Virtual Internship)", issuer: "Deloitte" }
  ]
};
