import { Typewriter } from "react-simple-typewriter";
import { useEffect } from "react";

export default function App() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in");
          }
        });
      },
      { threshold: 0.2 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <main
      style={{
        fontFamily: "Inter, sans-serif",
        scrollBehavior: "smooth",
        background: "linear-gradient(135deg, #0f172a, #1e293b, #111827)",
        color: "#f8fafc",
      }}
    >
      <style>{`
        .fade-in {
          opacity: 1;
          transform: translateY(0);
          transition: all 1s ease;
        }
        section {
          opacity: 0;
          transform: translateY(20px);
        }
        nav button:hover {
          color: #38bdf8;
          text-shadow: 0 0 10px #38bdf8;
        }
        @keyframes float {
          0% { transform: translateY(0) }
          50% { transform: translateY(-20px) }
          100% { transform: translateY(0) }
        }
      `}</style>

      {/* 🌸 Navbar */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md shadow-lg z-10 flex justify-center gap-8 py-3">
        {["home", "about", "projects", "work experience", "contact"].map(
          (item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="capitalize text-slate-100 font-semibold transition hover:text-sky-400"
            >
              {item}
            </button>
          )
        )}
      </nav>

      {/* 🏠 Hero */}
      <section
        id="home"
        className="relative min-h-[40vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                width: `${Math.random() * 6 + 4}px`,
                height: `${Math.random() * 6 + 4}px`,
                background: "rgba(56, 189, 248, 0.7)",
                borderRadius: "50%",
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `float ${Math.random() * 10 + 5}s ease-in-out infinite`,
              }}
            />
          ))}
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold text-sky-400 mb-2 z-10 font-poppins">
          Harshita Gupta
        </h1>
        <h2 className="text-lg sm:text-2xl max-w-2xl text-indigo-300 font-mono z-10">
          <Typewriter
            words={[
              "Machine Learning Engineer",
              "Building data-driven, ethical AI solutions",
              "Turning ideas into impact",
            ]}
            loop
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={50}
            delaySpeed={1200}
          />
        </h2>
      </section>

      {/* 💫 About Section */}
      <section
        id="about"
        className="min-h-[70vh] flex flex-col justify-center items-center py-16 border-t border-slate-700 px-4"
      >
        <h2 className="text-4xl font-bold text-sky-300 mb-4">About Me</h2>
        <p className="max-w-3xl text-center text-lg leading-relaxed text-slate-200">
            I am a Machine Learning Engineer passionate about transforming data and 
            research into intelligent, real world solutions. I recently completed my M.S. 
            in CS from NJIT. As part of my current research, I am focused on developing 
            explainable deep learning models for healthcare applications.
            I am particularly interested in the applications of machine learning in 
            healthcare and finance. I have a strong interest in natural language 
            processing, having built conversational bots and intelligent systems 
            that can read, analyze, and act on data to perform specific tasks.
        </p>
      </section>

      {/* 🧠 Projects Section (you can expand later) */}
      <section
        id="projects"
        className="min-h-[70vh] flex flex-col justify-center items-center py-16 border-t border-slate-700 px-4"
      >
        <h2 className="text-4xl font-bold text-sky-300 mb-4">Projects</h2>
    {/* <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3"> */}
    <div className="flex flex-col gap-10 w-full max-w-6xl">
    {/* Card 1 */}
    <div className="bg-slate-900 border border-sky-500/50 hover:border-sky-400 rounded-2xl p-6 shadow-lg hover:shadow-sky-500/20 transition-all duration-300 text-left flex flex-col justify-start">
      <h3 className="text-2xl font-semibold text-sky-400 mb-3">
        Distracted Driver Detection
      </h3>
      <ul className="list-disc list-inside text-slate-200 text-sm space-y-2 mb-4">
        <li>
        Developed a computer vision system to detect distracted driving behaviors in real time using dashboard camera footage.        </li>
        <li>
        Implemented and fine-tuned VGG16, ResNet50 and InceptionV3 using transfer learning (98.4% accuracy).
        </li>
        <li>
          Leveraged MediaPipe pose detection for multi angle robustness. Optimized 
          GPU inference to reduce model latency by 40% to enable edge deployment for 
          in-car applications.
        </li>
      </ul>
      <p className="text-sm space-x-2">
        <span className="text-cyan-400">#Python</span>
        <span className="text-cyan-400">#TensorFlow</span>
        <span className="text-cyan-400">#ComputerVision</span>
      </p>
    </div>
    {/*Card 2*/}
      <div className="bg-slate-900 border border-sky-500/50 hover:border-sky-400 rounded-2xl p-6 shadow-lg hover:shadow-sky-500/20 transition-all duration-300 text-left flex flex-col justify-start">
      <h3 className="text-2xl font-semibold text-sky-400 mb-3">
        ML News Aggregator
      </h3>
      <ul className="list-disc list-inside text-slate-200 text-sm space-y-2 mb-4">
        <li>
        Developed a full-stack web app with REST APIs that curated ML blogs based on 
        user preferences and integrated Flan-T5 for 60 word summaries, enabling users
        to discover and access key insights faster.        
        </li>
      </ul>
      <p className="text-sm space-x-2">
        <span className="text-cyan-400">#React</span>
        <span className="text-cyan-400">#Node.js</span>
        <span className="text-cyan-400">#Python</span>
        <span className="text-cyan-400">#SQLite</span>

      </p>
    </div>

    {/*Card 5*/}
      <div className="bg-slate-900 border border-sky-500/50 hover:border-sky-400 rounded-2xl p-6 shadow-lg hover:shadow-sky-500/20 transition-all duration-300 text-left flex flex-col justify-start">
      <h3 className="text-2xl font-semibold text-sky-400 mb-3">
        Fetal Distress Prediction
      </h3>
      <ul className="list-disc list-inside text-slate-200 text-sm space-y-2 mb-4">
        <li>
        Developed a ML based classification system to predict fetal 
        distress, aimed at assisting obstetricians in early detection of abnormal 
        fetal conditions and reducing maternal fetal mortality. 
        </li>
        <li>
        Preprocessed 2,100+ CTG samples through feature selection, 
        normalization, and oversampling to handle class imbalance.
        </li>
        <li>
        Implemented and tuned multiple ML models: Logistic Regression, Random Forest, 
        KNN, SVM, and Bagging/Boosting, used GridSearchCV for hyperparameter optimization.
        </li>
        <li>
        Applied PCA for dimensionality reduction, improving computational efficiency 
        while retaining key physiological features.
        </li>
        <li>
        Trained and evaluated models using accuracy, precision, 
        recall, and F1-score metrics, achieving ~97% accuracy for 3-class 
        and ~88% accuracy for 10-class fetal state classification.    
        </li>
      </ul>
      <p className="text-sm space-x-2">
        <span className="text-cyan-400">#Scikit-learn</span>
        <span className="text-cyan-400">#NumPy</span>
        <span className="text-cyan-400">#Pandas</span>
        <span className="text-cyan-400">#Matplotlib</span>
        <span className="text-cyan-400">#Python</span>

      </p>
    </div>
    {/*Card 6*/}
      <div className="bg-slate-900 border border-sky-500/50 hover:border-sky-400 rounded-2xl p-6 shadow-lg hover:shadow-sky-500/20 transition-all duration-300 text-left flex flex-col justify-start">
      <h3 className="text-2xl font-semibold text-sky-400 mb-3">
        Surveillance pruning for traffic detection
      </h3>
      <ul className="list-disc list-inside text-slate-200 text-sm space-y-2 mb-4">
        <li>
        Addressed the high computational cost (GPU memory and power usage) 
        of YOLOv5 real-time object detection models, which prevents efficient
        deployment on low-power edge devices in large scale surveillance infrastructure.        
        </li>
        <li>
        Implemented a comprehensive model pruning strategy using the SparseML 
        framework to significantly optimize the YOLOv5 architecture for traffic detection.
        </li>
        <li>
          Achieved a drastic reduction in GPU power usage, memory allocation, 
          and utilization, making the model suitable for lower-cost, resource-constrained 
          edge devices (e.g., surveillance cameras). This was accomplished through 
          SparseML model pruning, which removed redundant weights and connections from 
          the YOLOv5 architecture to create a smaller, computationally lighter model for 
          inference.
        </li>
        <li>
        Successfully maintained high Mean Average Precision (mAP) across all vehicle categories (Car, Bus, Van, Other), 
        ensuring high reliability for real-time monitoring.  
        </li>
      </ul>
      <p className="text-sm space-x-2">
        <span className="text-cyan-400">#YOLOv5</span>
        <span className="text-cyan-400">#SparseML</span>
        <span className="text-cyan-400">#Pytorch</span>
        <span className="text-cyan-400">#Python</span>

      </p>
    </div>

  </div>
      </section>

            {/* 🧠 Work Section (you can expand later) */}
      <section
        id="work experience"
        className="min-h-[70vh] flex flex-col justify-center items-center py-16 border-t border-slate-700 px-4"
      >
        <h2 className="text-4xl font-bold text-sky-300 mb-4">Work Experience</h2>
    {/* <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3"> */}
    <div className="flex flex-col gap-10 w-full max-w-6xl">
    {/* Card 1 */}
    <div className="bg-slate-900 border border-sky-500/50 hover:border-sky-400 rounded-2xl p-6 shadow-lg hover:shadow-sky-500/20 transition-all duration-300 text-left flex flex-col justify-start">
      <h3 className="text-2xl font-semibold text-sky-400 mb-3">
        Objectstream Inc.
      </h3>
      <p className="text-sm font-small text-slate-300 mb-2">
      Data Engineer | Jan 2024-Present
      </p>
      <p className="text-base font-small text-slate-300 mb-2">
        <strong>Claim Management System for employees of State of Missouri</strong>
      </p>
      <ul className="list-disc list-inside text-slate-200 text-sm space-y-2 mb-2">
        <li>
        Developed scalable ETL pipelines to process multi-million records to 
        significantly improve data ingestion speed and data reliability ensuring 
        streamlined claim processing and settlement.
        </li>
        <li>
          Improved legacy data analysis for detecting and highlighting data 
          discrepancies resulting in reduction of manual analysis by 80%.
        </li>
        <li>
          Created SQL procedures for exception handling and data integrity validation.
        </li>
        <li>
        Utilized AWS Lambda functions to execute data pipelines efficiently enabling 
        serverless, event-driven data ingestion for upkeep and seamless database 
        maintenance.
        </li>
      </ul>
      {/* <p className="text-sm space-x-2">
        <span className="text-cyan-400">#Python</span>
        <span className="text-cyan-400">#TensorFlow</span>
        <span className="text-cyan-400">#ComputerVision</span>
      </p> */}
    </div>
    {/*Card 2*/}
      <div className="bg-slate-900 border border-sky-500/50 hover:border-sky-400 rounded-2xl p-6 shadow-lg hover:shadow-sky-500/20 transition-all duration-300 text-left flex flex-col justify-start">
      <h3 className="text-2xl font-semibold text-sky-400 mb-3">
        NKR Solutions
      </h3>
      <p className="text-sm font-small text-slate-300 mb-2">
      Software Developer | Nov 2024-Jab 2024
      </p>
      <p className="text-base font-small text-slate-300 mb-2">
        <strong>Trading algorithm integration and validation system</strong>
      </p>
      <ul className="list-disc list-inside text-slate-200 text-sm space-y-2 mb-4">
        <li>
        Developed APIs to integrate broker platforms (Zerodha, Interactive Brokers) 
        for secure authentication and trading operations. Created testing frameworks 
        to evaluate and validate algorithmic trading performance resulting in reduction 
        of validation time by 95%.      
        </li>
        <li>
          Implemented trading algorithms and increased trading signal accuracy by 
          20% by adopting and fine-tuning ML algorithms.  
        </li>
      </ul>
      {/* <p className="text-sm space-x-2">
        <span className="text-cyan-400">#React</span>
        <span className="text-cyan-400">#Node.js</span>
        <span className="text-cyan-400">#Python</span>
        <span className="text-cyan-400">#SQLite</span>

      </p> */}
    </div>

    {/*Card 5*/}
      <div className="bg-slate-900 border border-sky-500/50 hover:border-sky-400 rounded-2xl p-6 shadow-lg hover:shadow-sky-500/20 transition-all duration-300 text-left flex flex-col justify-start">
      <h3 className="text-2xl font-semibold text-sky-400 mb-3">
        Indraprastha Institute of Information Technology, Delhi
      </h3>
      <p className="text-sm font-small text-slate-300 mb-2">
      Research Assistant | Sep 2023-Jan 2024                                                                              | Nov 2024-Jab 2024
      </p>
      <p className="text-base font-small text-slate-300 mb-2">
        <strong>Depression detection ML model</strong>
      </p>
      <ul className="list-disc list-inside text-slate-200 text-sm space-y-2 mb-4">
        <li>
        Research project for early detection of depression signs and mental health 
        issues in youths. Developed multimodal (text, audio, video) deep learning 
        pipeline for detection.
        </li>
        <li>
        Implemented novel solution adopting SHAP based explainability for credible
        depression diagnosis. 
        </li>
      </ul>
      {/* <p className="text-sm space-x-2">
        <span className="text-cyan-400">#Scikit-learn</span>
        <span className="text-cyan-400">#NumPy</span>
        <span className="text-cyan-400">#Pandas</span>
        <span className="text-cyan-400">#Matplotlib</span>
        <span className="text-cyan-400">#Python</span>

      </p> */}
    </div>
    {/*Card 6*/}
      <div className="bg-slate-900 border border-sky-500/50 hover:border-sky-400 rounded-2xl p-6 shadow-lg hover:shadow-sky-500/20 transition-all duration-300 text-left flex flex-col justify-start">
      <h3 className="text-2xl font-semibold text-sky-400 mb-3">
        Bluekaktus 
      </h3>
      <p className="text-sm font-small text-slate-300 mb-2">
      Software Engineer Intern  | May 2022-Aug 2022                                                                              | Nov 2024-Jab 2024
      </p>
      <p className="text-base font-small text-slate-300 mb-2">
        <strong>Inventory Management System for fashion industry</strong>
      </p>
      <ul className="list-disc list-inside text-slate-200 text-sm space-y-2 mb-4">
        <li>
        Reduced SQL query latency by 40% by streamlining backend APIs for inventory 
        management modules.        
        </li>
      </ul>
      {/* <p className="text-sm space-x-2">
        <span className="text-cyan-400">#YOLOv5</span>
        <span className="text-cyan-400">#SparseML</span>
        <span className="text-cyan-400">#Pytorch</span>
        <span className="text-cyan-400">#Python</span>

      </p> */}
    </div>
    {/*Card 6*/}
      <div className="bg-slate-900 border border-sky-500/50 hover:border-sky-400 rounded-2xl p-6 shadow-lg hover:shadow-sky-500/20 transition-all duration-300 text-left flex flex-col justify-start">
      <h3 className="text-2xl font-semibold text-sky-400 mb-3">
        Cadence Design Systems  
      </h3>
      <p className="text-sm font-small text-slate-300 mb-2">
      Summer Trainee | May 2021-Aug 2021                                                                            | Nov 2024-Jab 2024
      </p>
      <p className="text-base font-small text-slate-300 mb-2">
        <strong>Simulation Performance Management System</strong>
      </p>
      <ul className="list-disc list-inside text-slate-200 text-sm space-y-2 mb-4">
        <li>
        Developed internal web tool using PHP, HTML, CSS and JavaScript for performance 
        data comparisons across product releases.       
        </li>
      </ul>
      {/* <p className="text-sm space-x-2">
        <span className="text-cyan-400">#YOLOv5</span>
        <span className="text-cyan-400">#SparseML</span>
        <span className="text-cyan-400">#Pytorch</span>
        <span className="text-cyan-400">#Python</span>

      </p> */}
    </div>

  </div>
      </section>     



      {/* ✉ Contact Section */}
      <section
        id="contact"
        className="min-h-[30vh] flex flex-col justify-center items-center bg-slate-900/80 py-16 border-t border-slate-700"
      >
        <h2 className="text-4xl font-bold text-sky-400 mb-4">Let’s Connect</h2>
        <p className="text-lg text-slate-100 mb-2 font-semibold">
          📧{" "}
          <a
            href="mailto:harshita.gupta@example.com"
            className="text-indigo-300 hover:text-sky-400"
          >
            write2harshita@yahoo.com
          </a>
        </p>
        <p className="text-lg text-slate-100 font-semibold">
          💼 
            <a 
              href="https://linkedin.com/in/yourprofile" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline hover:text-cyan-300 transition-colors duration-300"
            >
              LinkedIn
            </a>             

            <a 
              href="https://github.com/harshita-g" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline hover:text-cyan-300 transition-colors duration-300"
            >
              Github
            </a>              
        </p>
      </section>
    </main>
  );
}
