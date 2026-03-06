"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, Database, FileText, Settings, KeySquare, BrainCircuit, Activity, BarChart4, Filter, SearchCode, Replace, Network } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const pipelineSteps = [
  {
    icon: Database,
    title: "1. Raw Data Ingestion & Schema Profiling",
    description: "The pipeline originates with binary multipart ingestion of CSV, JSON, or Parquet datasets. Immediately upon upload, the backend utilizes Pandas and NumPy to execute a rigorous structural profile. It maps exact distributions, flags skewed columns via Fisher-Pearson coefficients, and automatically classifies every feature as continuous, categorical (nominal/ordinal), Boolean, or datetime before triggering the cleaning engine.",
  },
  {
    icon: SearchCode,
    title: "2. Intelligent Missing Value Imputation",
    description: "Missing data is the silent killer of ML accuracy. DS-Forge does not blindly drop rows. Instead, it performs localized imputation: continuous variables are substituted using iterative multivariate imputers (like KNN Imputer for spatial correlation), while dominant categories replace nominal NA values. Users can visually override the threshold to enforce strict drop-NA bounds if preferred.",
  },
  {
    icon: Replace,
    title: "3. Outlier Clipping & Variance Control",
    description: "Using the Interquartile Range (IQR) method and Z-Score distributions, the system autonomously identifies anomalies that would otherwise warp gradient descent curves. Instead of deletion, DS-Forge applies Winsorization (clipping values at the 5th and 95th percentiles) to preserve dataset volume while mitigating statistical noise.",
  },
  {
    icon: Filter,
    title: "4. Feature Engineering & Scaling",
    description: "Machine learning algorithms require scaled, numeric data matrices. In Phase 4, DS-Forge automatically applies `StandardScaler` to continuous features (forcing mean=0, std=1) and `OneHotEncoder` to low-cardinality categoricals. This pipeline guarantees that gradient-based models converge optimally and distance-based estimators aren't skewed by arbitrary magnitude differences.",
  },
  {
    icon: Settings,
    title: "5. Hyperparameter Grid-Search Engine",
    description: "Users declare a classification or regression objective. The system then spins up a massive `GridSearchCV` or `RandomizedSearchCV` cross-validation loop. We benchmark Random Forests, Gradient Boosters (XGBoost), Support Vector Machines, and dense Neural Networks across hundreds of mathematically bounded parameter spaces. The system explicitly prevents overfitting by isolating a 20% holdout test set.",
  },
  {
    icon: Network,
    title: "6. Zero-Shot API Generation",
    description: "The winning model is universally serialized into a binary `.pkl` object. DS-Forge writes, compiles, and serves a dedicated FastAPI route in real-time. What used to take a DevOps squad three weeks is completed in 400 milliseconds. The dashboard renders an interactive Swagger UI so users can hit the inference endpoint with raw JSON instantly."
  }
];

const infrastructure = [
  { tech: "Python 3.11", role: "Core Execution Layer", reason: "Leveraging the absolute latest math bindings for Scikit-Learn stability and Pandas performance." },
  { tech: "Scikit-Learn & XGBoost", role: "Algorithmic Compute Engine", reason: "The industry standard for deterministic, tabular machine learning, ensuring unshakeable enterprise reliability." },
  { tech: "FastAPI + Pydantic", role: "Asynchronous Backend", reason: "Handles concurrent model training jobs natively, while Pydantic guarantees that JSON inference payloads conform to strict typing schemas." },
  { tech: "Docker Compose", role: "Containerized Isolation", reason: "Data science environments are notoriously fragile. DS-Forge is universally containerized ensuring \"it works on my machine\" is never said again." },
  { tech: "Groq Llama 3 API", role: "LLM Analytical Engine", reason: "After model training completes, DS-Forge injects the confusion matrices and R-squared metrics into a Groq LLM prompt, generating a qualitative, human-readable data science report." }
];

const automlHyperparameters = [
  { model: "Random Forest Classifier", parameters: "n_estimators=[100, 300, 500], max_depth=[None, 10, 20, 30], min_samples_split=[2, 5, 10]" },
  { model: "XGBoost Classifier", parameters: "learning_rate=[0.01, 0.1, 0.3], n_estimators=[100, 200], max_features=['sqrt', 'log2']" },
  { model: "Support Vector Machines", parameters: "C=[0.1, 1, 10, 100], kernel=['linear', 'rbf', 'poly'], gamma=['scale', 'auto']" },
  { model: "Logistic Regression", parameters: "penalty=['l1', 'l2', 'elasticnet'], solver=['saga', 'lbfgs'], C=np.logspace(-4, 4, 20)" }
];

export default function DSForgePage() {
  return (
    <main className="relative min-h-screen noise-bg flex flex-col justify-between">
      <Navbar />

      {/* Hero Section */}
      <section className="w-full max-w-5xl mx-auto px-6 lg:px-8 pt-48 pb-24 flex flex-col items-center text-center relative z-10 w-full mb-10">
        <div className="mb-12">
          <Link href="/products" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" /> Return to product suite
          </Link>
        </div>
        
        <h1 className="text-6xl md:text-7xl font-semibold text-white tracking-tight mb-6">
          DS-Forge
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 font-light mb-12 tracking-wide uppercase border-b border-white/10 pb-6 w-full max-w-2xl">
          Automated Data Science Platform
        </p>
        
        <p className="text-lg text-gray-400 leading-relaxed font-light mb-16 max-w-3xl">
          DS-Forge was engineered to obliterate the boilerplate script files associated with tabular machine learning. 
          By unifying ingestion, robust scaling, hyperparameter grid-search, and API routing into a single visual pipeline, 
          it allows engineers to train and deploy statistically rigorous models in minutes, rather than weeks.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="https://github.com/OmShah74/DS_Forge"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
          >
            <Github className="w-4 h-4" /> Analyze Source Repository
          </a>
          <Link
            href="/docs#dsforge-setup"
            className="px-8 py-3.5 rounded-full border border-white/10 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
          >
            Docker Quick Start <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 6-Phase Pipeline Map */}
      <div className="w-full border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-40">
          <div className="text-center mb-20 max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl font-semibold text-white mb-6 border-b border-white/10 pb-6 w-full">The Automated 6-Phase Pipeline</h2>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              Every dataset that enters DS-Forge passes through a ruthless gauntlet of statistical normalizations designed to extract maximum predictive variance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {pipelineSteps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center sleek-card p-12">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 self-center">
                  <step.icon className="w-6 h-6 text-gray-300" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-6 tracking-tight border-b border-white/5 pb-4 w-full">{step.title}</h3>
                <p className="text-base text-gray-400 font-light leading-relaxed text-balance">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Extreme Hyperparameter Search Map */}
      <div className="w-full border-t border-transparent relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/[0.02] to-white/[0.01]" />
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-40 relative z-10">
          <div className="text-center mb-20 max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl font-semibold text-white mb-6 border-b border-white/10 pb-6 w-full">Rigorous Hyperparameter Bounds</h2>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              DS-Forge does not guess; it searches. Our integrated engine tests massive Cartesian products of algorithm parameters using 5-Fold Stratified Cross-Validation.
            </p>
          </div>

          <div className="space-y-6 flex flex-col items-center w-full">
            {automlHyperparameters.map((param, i) => (
              <div key={i} className="flex flex-col md:flex-row items-center justify-between w-full max-w-4xl bg-black/40 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.02] transition">
                <div className="w-full md:w-1/3 flex justify-center md:justify-start border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0 mb-4 md:mb-0">
                  <span className="text-lg font-medium text-white tracking-tight">{param.model}</span>
                </div>
                <div className="w-full md:w-2/3 md:pl-8">
                  <code className="text-sm font-mono text-gray-400 block w-full text-center md:text-left text-balance break-all">
                    {param.parameters}
                  </code>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Engineering Infrastructure */}
      <div className="w-full border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-40">
          <div className="text-center mb-20 max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl font-semibold text-white mb-6 border-b border-white/10 pb-6 w-full">Platform Infrastructure Matrix</h2>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              We eliminated dependency hell by universally containerizing the entire Scikit-Learn data science environment via strict Docker volumes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {infrastructure.map((infra, i) => (
              <div key={i} className="sleek-card p-10 flex flex-col items-center text-center">
                <code className="text-xs text-gray-300 font-mono bg-white/[0.04] px-4 py-2 rounded-lg border border-white/10 shadow-sm mb-6 inline-block">
                  {infra.tech}
                </code>
                <h4 className="text-xl font-medium text-white tracking-tight mb-4">{infra.role}</h4>
                <p className="text-sm text-gray-400 font-light leading-relaxed text-balance">
                  {infra.reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
