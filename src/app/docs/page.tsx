"use client";

import React, { useState } from "react";
import { ChevronDown, Code2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const docs = [
  {
    id: "getting-started",
    title: "Ecosystem Architecture & Getting Started",
    product: "General",
    content: [
      {
        heading: "Platform Overview",
        body: "The Altura AI ecosystem consists of three production-ready platforms (Agflow, DS-Forge, Albot). Each can be deployed independently via isolated Docker containers or run natively within a combined Node.js and Python environment. All tools share a strictly decoupled architecture: a Next.js 14/15 React Server Component frontend, and a high-concurrency asynchronous FastAPI backend.",
      },
      {
        heading: "System Prerequisites",
        body: "• Node.js 18.x+ and npm/pnpm/yarn\n• Python 3.10+ (3.11 recommended) with pip\n• Docker Engine & Docker Compose (required for ArangoDB and PostgreSQL vector extensions)\n• Git for version control\n• Active API Keys for external inference providers (OpenAI, Groq, Anthropic)\n• Minimum 16GB RAM allocated to Docker if running the full triple-stack locally",
      },
      {
        heading: "Unified Authentication Flow",
        body: "Across all three platforms, user identity and tenant isolation are enforced via Supabase Auth (JWT). When a user logs in via the Next.js frontend, a secure HTTP-Only cookie containing an encrypted JWT is mounted. This token is passed via Authorization headers (`Authorization: Bearer <token>`) to the FastAPI backend on every single graphical execution request or model training payload. The Python backend utilizes `fastapi.security.HTTPBearer` to intercept and decode this JWT using the Supabase Public Key, verifying the `sub` claim before proceeding.",
      }
    ],
  },
  {
    id: "agflow-setup",
    title: "Agflow: Core Setup & Graph Execution",
    product: "Agflow",
    content: [
      {
        heading: "Repository Cloning & Environment Initialization",
        body: "Agflow separates its visual React Flow canvas from the DAG execution engine. You must spin up both environments simultaneously. The backend leverages Uvicorn ASGI for lightning-fast concurrent REST polling.",
        code: `git clone https://github.com/OmShah74/Agflow-AgenticAI.git
cd agflow

# Initialize the Execution Engine (Backend)
cd backend
python -m venv venv
source venv/bin/activate  # On Windows use: venv\\Scripts\\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000 --workers 4

# Initialize the Visual Canvas (Frontend)
cd ../frontend
npm install --legacy-peer-deps
npm run dev`,
      },
      {
        heading: "Supabase pgvector Configuration",
        body: "Agflow mandates a Supabase backend to handle JWT authentication and vectorized document storage via the pgvector extension. Navigate to your Supabase SQL editor and execute the following vector schema to initialize your 1536-dimensional float arrays for OpenAI embeddings: \n\n`CREATE EXTENSION IF NOT EXISTS vector;`\n\n```sql\nCREATE TABLE document_embeddings (\n  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),\n  tenant_id uuid REFERENCES auth.users NOT NULL,\n  content text NOT NULL,\n  metadata jsonb DEFAULT '{}'::jsonb,\n  embedding vector(1536)\n);\n\n-- Create HNSW Index for ultra-fast L2 Distance retrieval\nCREATE INDEX ON document_embeddings USING hnsw (embedding vector_l2_ops);\n```",
      },
      {
        heading: "Environment Variable Configuration",
        body: "Ensure critical connectivity between the Next.js frontend, the FastAPI backend, and external LLM providers via `.env` files. Pay specific attention to the `SUPABASE_SERVICE_ROLE_KEY` to bypass RLS natively within the FastAPI backend when necessary.",
        code: `# backend/.env
DB_URL=postgresql+psycopg://postgres:PASSWORD@HOST:5432/postgres
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-service-role-key
GROQ_API_KEY=gsk_...
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...

# frontend/.env.local
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_API_URL=http://localhost:8000`,
      },
      {
        heading: "Topological Node Sorting Algorithms",
        body: "When you drag a line from Node A to Node B, Agflow converts this into an Adjacency List payload. Before execution, the Python backend runs Kahn's Topological Sort. If a cycle is detected (e.g., Node C loops back to Node A), a specific HTTP 422 Unprocessable Entity error is returned immediately: `ValueError: Cyclic Dependency Detected in Graph Topology`.",
      }
    ],
  },
  {
    id: "dsforge-setup",
    title: "DS-Forge: Core Setup & Mathematical Tuning",
    product: "DS-Forge",
    content: [
      {
        heading: "Containerized Deployment (Recommended)",
        body: "Because Pandas and Scikit-Learn environments are notoriously brittle regarding underlying C-compiled dependencies on different operating systems, DS-Forge is shipped entirely within Docker Compose. This ensures identical BLAS/LAPACK math libraries.",
        code: `git clone https://github.com/OmShah74/DS_Forge.git
cd DS_Forge

# Build the entire isolated ecosystem
docker-compose up -d --build

# Interactive Pipeline Dashboard: http://localhost:3000
# Auto-generated Swagger API Docs: http://localhost:8000/docs
# Redis Message Broker (for async Celery model training jobs): localhost:6379`,
      },
      {
        heading: "6-Phase Pipeline Execution",
        body: "1. Navigate to the `Datasets` tab and drop your CSV/Parquet payload.\n2. Proceed to the `Cleaning Engine`. Continuous variables mapped to Euclidean spaces are imputed using Scikit-Learn's `KNNImputer`, while nominal variables utilize `SimpleImputer(strategy='most_frequent')`.\n3. Utilize `Feature Tools` to apply `StandardScaler`. This enforces z-score normalization where µ = 0 and σ = 1, critical for Ridge/Lasso regularization.\n4. Route into `Model Training` and select your target validation metric (e.g., F1-Score, RMSE).\n5. Review the LLM-generated `Analytics Report` (powered by Groq Llama 3).\n6. Hit `Deploy` to mount the localized API slot via `joblib.dump()`.",
      },
      {
        heading: "Interpreting Model Hyperparameters",
        body: "During the GridSearch phase, DS-Forge tests parameter bounds extensively. For Random Forest, `n_estimators` dictates the volume of decision trees (typically ~200), whilst `max_depth` caps tree splits to prevent overfitting the training cohort. For XGBoost, `learning_rate` (alpha) applies weighting penalties to newly added sequential trees to slow gradient descent."
      }
    ],
  },
  {
    id: "albot-setup",
    title: "Albot: Multimodal Graph Integration",
    product: "Albot",
    content: [
      {
        heading: "Graph Database & System Initialization",
        body: "Albot's hybrid retrieval relies heavily on ArangoDB graphs. Standard SQL falls apart when modeling deep conversational trees. ArangoDB natively handles Edges (relationships) between Document nodes (chat messages), allowing the backend to instantly query the graph via AQL (Arango Query Language) to retrieve exactly 'the past 5 interactions this user had regarding topic X'.",
        code: `git clone https://github.com/OmShah74/multimodal-rag-system.git
cd multimodal-rag-system

# Spin up Next.js, FastAPI, pgvector, and ArangoDB
docker-compose up -d --build`,
      },
      {
        heading: "Vector & Graph Configuration",
        body: "Provide explicit credentials to connect the application logic to the internal containerized ArangoDB instance, and supply necessary API endpoints.",
        code: `# backend/.env
ARANGO_HOST=localhost
ARANGO_PORT=8529
ARANGO_USERNAME=root
ARANGO_PASSWORD=rootpassword
ARANGO_DATABASE=multimodal_rag

# Intelligence Routing Keys
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...

# VLM Endpoints (Visual Language Models)
LLAVA_API_URL=http://your-llava-cluster.local:11434/api/generate`,
      },
      {
        heading: "Cosine Similarity + BM25 Fusion (RRF)",
        body: "Albot uses Reciprocal Rank Fusion to blend database queries. First, an embedding is generated from the user's prompt via `text-embedding-ada-002` and compared to the pgvector database using the mathematical dot-product (cosine similarity). Simultaneously, standard keyword search (BM25) is performed. RRF combines rank positions: `RRF_Score = 1 / (k + rank_dense) + 1 / (k + rank_sparse)`. Only the absolute highest-scoring merged payloads are appended to the LLM context.",
      }
    ],
  },
  {
    id: "api-reference",
    title: "General Ecosystem REST API Schemas",
    product: "General",
    content: [
      {
        heading: "POST /v1/execute/agflow",
        body: "Execute an Agflow pipeline headlessly. Pass dynamic inputs corresponding to your Monaco Python handles.",
        code: `curl -X POST "http://api.altura.dev/v1/execute/agflow" \\
  -H "Authorization: Bearer YOUR_JWT" \\
  -H "Content-Type: application/json" \\
  -d '{
    "pipeline_id": "uuid-v4-string",
    "inputs": {
      "user_query": "Calculate Q3 Revenue",
      "database_schema": "sales_records"
    }
  }'`
      },
      {
        heading: "POST /v1/infer/dsforge",
        body: "Execute a trained Pickle model artifact loaded in RAM via the DS-Forge deployment slot.",
        code: `import requests

url = "http://api.altura.dev/v1/infer/dsforge"
headers = {"Authorization": "Bearer YOUR_JWT"}
payload = {
    "model_id": "uuid-v4-string",
    "features": [0.5, 1.2, -0.4, 0.0, 3.14]
}

response = requests.post(url, json=payload, headers=headers)
print(response.json()) # Outputs: {"prediction": 1, "confidence": 0.982}`
      }
    ]
  }
];

function DocAccordion({ section }: { section: typeof docs[0] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="sleek-card border-white/10 overflow-hidden mb-6 group w-full max-w-4xl mx-auto">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex flex-col items-center justify-center p-8 text-center hover:bg-white/[0.02] transition-colors gap-6 relative group"
      >
        <div className="flex flex-col items-center justify-center gap-4 w-full">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 w-full relative">
             <h3 className="text-2xl font-medium text-white tracking-tight">{section.title}</h3>
             <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest px-4 py-1.5 rounded-full border border-white/10 md:absolute md:right-0">
               {section.product}
             </span>
          </div>
        </div>
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden md:block">
          <ChevronDown className={`w-6 h-6 text-gray-500 transition-transform duration-300 group-hover:text-white ${isOpen ? "rotate-180" : ""}`} />
        </div>
        <div className="md:hidden mt-2">
          <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-[5000px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="px-8 pb-10 border-t border-white/[0.05] pt-10 space-y-16 flex flex-col items-center w-full">
          {section.content.map((block, i) => (
            <div key={i} className="flex flex-col items-center text-center w-full">
              <h4 className="text-xl font-medium text-white mb-6 tracking-tight border-b border-white/5 pb-4 inline-block px-8 whitespace-nowrap">{block.heading}</h4>
              <p className="text-base text-gray-400 font-light leading-relaxed whitespace-pre-line mb-4 px-4 max-w-3xl text-balance">{block.body}</p>
              {block.code && (
                <div className="relative w-full max-w-3xl mt-6 text-left self-center flex flex-col items-center">
                  <div className="w-full relative">
                    <div className="absolute top-4 right-4 text-gray-500 opacity-50 z-10"><Code2 className="w-4 h-4" /></div>
                    <div className="code-block p-6 text-sm text-gray-300 overflow-x-auto shadow-inner rounded-xl border border-white/[0.05] bg-black/40 w-full text-left">
                      <pre className="font-mono leading-relaxed">{block.code}</pre>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DocsPage() {
  return (
    <main className="relative min-h-screen noise-bg flex flex-col justify-between">
      <Navbar />

      <section className="w-full max-w-4xl mx-auto px-6 lg:px-8 pt-48 pb-24 text-center">
        <h1 className="text-5xl md:text-6xl font-semibold text-white tracking-tight mb-8">
          System <span className="text-gradient">Documentation</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light text-balance border-b border-white/10 pb-12 mb-12">
          Deep-dive setup guides, underlying architectural graph blueprints, strict environment configurations, API Payload schemas, and execution command sequences 
          required for deploying the Altura ecosystem platforms cleanly into production enterprise environments.
        </p>
      </section>

      <section className="w-full max-w-5xl mx-auto px-6 lg:px-8 pb-40 relative z-10 w-full flex-grow flex flex-col items-center">
        {docs.map((section) => (
          <div key={section.id} id={section.id} className="w-full">
            <DocAccordion section={section} />
          </div>
        ))}
      </section>

      <Footer />
    </main>
  );
}
