# 🌌 Visuals AI — Ultimate System Design Visualizer SaaS

[![Live Demo](https://img.shields.io/badge/Demo-Live%20Website-blue?style=for-the-badge&logo=googlechrome&logoColor=white)](https://rishisharma029.github.io/visuals-ai-system-design-visualizer/)
[![Next.js Version](https://img.shields.io/badge/Next.js-16.2.7-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React Flow](https://img.shields.io/badge/React%20Flow-11.11.4-FF4081?style=for-the-badge&logo=react&logoColor=white)](https://reactflow.dev/)
[![Zustand](https://img.shields.io/badge/Zustand-5.0.14-8A2BE2?style=for-the-badge)](https://github.com/pmndrs/zustand)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.0-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Prisma Version](https://img.shields.io/badge/Prisma-7.8.0-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://prisma.io/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

🚀 **[Try the Live Demo!](https://rishisharma029.github.io/visuals-ai-system-design-visualizer/)**

**Visuals AI** is a world-class, production-grade System Design Visualizer SaaS combining the collaborative canvas simplicity of Excalidraw, the utility of draw.io/Lucidchart, and the intelligence of AI-native architecture generators. It empowers architects, developers, and interviewees to design, simulate, analyze, and estimate the cost of distributed systems in real time.


---

## 🛠️ Architecture & System Design Flow

Below is the conceptual architecture of **Visuals AI**, highlighting how the interactive canvas, store layers, offline proxies, and external services interact:

![System Architecture Flowchart](https://mermaid.ink/img/eyJjb2RlIjoiZ3JhcGggVERcbiAgICBjbGFzc0RlZiBjbGllbnQgZmlsbDojMWUyOTNiLHN0cm9rZTojM2I4MmY2LHN0cm9rZS13aWR0aDoycHgsY29sb3I6I2Y4ZmFmYztcbiAgICBjbGFzc0RlZiBzdG9yZSBmaWxsOiMzMTEwNDIsc3Ryb2tlOiNhODU1Zjcsc3Ryb2tlLXdpZHRoOjJweCxjb2xvcjojZjhmYWZjO1xuICAgIGNsYXNzRGVmIGVuZ2luZSBmaWxsOiMxMTE4Mjcsc3Ryb2tlOiMxMGI5ODEsc3Ryb2tlLXdpZHRoOjJweCxjb2xvcjojZjhmYWZjO1xuICAgIGNsYXNzRGVmIGRiIGZpbGw6IzBmMTcyYSxzdHJva2U6I2VhYjMwOCxzdHJva2Utd2lkdGg6MnB4LGNvbG9yOiNmOGZhZmM7XG4gICAgY2xhc3NEZWYgZXh0ZXJuYWwgZmlsbDojMWMxOTE3LHN0cm9rZTojZjQzZjVlLHN0cm9rZS13aWR0aDoycHgsY29sb3I6I2Y4ZmFmYztcblxuICAgIFVzZXJbQnJvd3NlciBDbGllbnQgLyBVSV06OjpjbGllbnRcbiAgICBDYW52YXNbUmVhY3QgRmxvdyBXb3Jrc3BhY2VdOjo6Y2xpZW50XG4gICAgWnVzdGFuZFN0b3JlWyhadXN0YW5kIFN0YXRlIFN0b3JlKV06OjpzdG9yZVxuICAgIEF1dG9MYXlvdXRbRGFncmUgQXV0by1MYXlvdXQgSG9va106OjplbmdpbmVcbiAgICBTaW1FbmdpbmVbVHJhZmZpYyAmIENoYW9zIFNpbXVsYXRpb25dOjo6ZW5naW5lXG4gICAgQ29zdEVzdGltYXRvcltBV1MvR0NQL0F6dXJlIENvc3QgRXZhbHVhdG9yXTo6OmVuZ2luZVxuICAgIEFJRW5naW5lW0FJIENvcGlsb3QgJiBBZ2VudHMgRW5naW5lXTo6OmVuZ2luZVxuICAgIFByaXNtYVByb3h5W1ByaXNtYSB2NyBDb25uZWN0aW9uIFByb3h5XTo6OmRiXG4gICAgUG9zdGdyZVNRTFsoUG9zdGdyZVNRTCBEQildOjo6ZGJcbiAgICBOZXh0QXV0aFtOZXh0QXV0aC5qcyB2NSBTZWN1cml0eV06OjpkYlxuICAgIE9wZW5BSVtPcGVuQUkgR1BULTRvIEFQSV06OjpleHRlcm5hbFxuICAgIEV4cG9ydFN1aXRlW0hUTUwtdG8tSW1hZ2UgLyBqc1BERiAvIE1lcm1haWQgRXhwb3J0ZXJdOjo6ZXh0ZXJuYWxcblxuICAgIFVzZXIgLS0+fEludGVyYWN0c3wgQ2FudmFzXG4gICAgQ2FudmFzIDwtLT58U3luYyBTdGF0ZXwgWnVzdGFuZFN0b3JlXG4gICAgWnVzdGFuZFN0b3JlIC0tPnxQb3NpdGlvbmluZ3wgQXV0b0xheW91dFxuICAgIFp1c3RhbmRTdG9yZSAtLT58Tm9kZS9FZGdlIFN0YXR1c3wgU2ltRW5naW5lXG4gICAgWnVzdGFuZFN0b3JlIC0tPnxSZXNvdXJjZSBDb25maWd8IENvc3RFc3RpbWF0b3JcbiAgICBadXN0YW5kU3RvcmUgLS0+fFN5c3RlbSBDb250ZXh0fCBBSUVuZ2luZVxuICAgIEFJRW5naW5lIDwtLT58R2VuZXJhdGUgLyBDaGF0fCBPcGVuQUlcbiAgICBadXN0YW5kU3RvcmUgLS0+fEF1dGhlbnRpY2F0aW9uIC8gSldUfCBOZXh0QXV0aFxuICAgIFp1c3RhbmRTdG9yZSA8LS0+fExvY2FsL1JlbW90ZSBTeW5jfCBQcmlzbWFQcm94eVxuICAgIFByaXNtYVByb3h5IDwtLT58RmFsbGJhY2sgTW9ja2luZyAvIFRhYmxlc3wgUG9zdGdyZVNRTFxuICAgIENhbnZhcyAtLT58Q2FwdHVyZSB2aWV3cG9ydHwgRXhwb3J0U3VpdGUiLCJtZXJtYWlkIjp7InRoZW1lIjoiZGFyayJ9fQ==)


---

## ✨ Core Features

### 🎨 1. Drag-and-Drop Collaborative Canvas
*   **30+ Built-in Architecture Components:** Fully categorized palette covering Frontend clients (Browsers, PWAs, Mobile apps), Networking layers (Load Balancers, CDN, API Gateways), Compute microservices, Databases (PostgreSQL, MongoDB, Cassandra), Cache layers (Redis), Messaging queues (Kafka, SQS), Storage (S3), and Monitoring utilities (Prometheus, Grafana).
*   **Directional Connector Ports:** 4-port directional handles (Top, Bottom, Left, Right) to ensure perfect flow geometry.
*   **Animated Custom Edges:** Customizable edge styles supporting solid, dashed, thick, and colored protocol labels (HTTP, gRPC, WebSocket, TCP, REST, GraphQL) with active animated state glows.
*   **Auto-Layout Engine:** Built-in hierarchical auto-layout system powered by `dagre` (supporting Left-to-Right and Top-to-Bottom orientations) for complex multi-node systems.
*   **Workspace Essentials:** Mini-map, Zoom constraints, Undo/Redo tracking, Selection boxes, and Canvas cleanup.

### ⚡ 2. Live Traffic & Chaos Simulation Engine
*   **Active Traffic Flows:** Run request-flow animations tracing from clients through gateway routers and microservices down to databases.
*   **Chaos Engineering & Failure Injections:** Toggle nodes between `Active`, `Degraded` (orange glow), and `Failed` (red glow) states to immediately visualize the downstream blast radius and SLA impacts.

### 📊 3. Automated System Design Analyzer
*   **Grading Matrix:** Instant score evaluations measuring:
    *   **Scalability:** Detection of single points of failure (SPOFs), bottlenecks, and load balance missing blocks.
    *   **Reliability:** Redundancy configurations and failover coverage.
    *   **Security:** Missing OAuth authentication, API Gateways, and SSL boundaries.
    *   **Performance:** CDN placements, caching coverage, and latency indicators.
*   **Actionable Feedback:** Contextual diagnostics suggestions generated on the fly.

### 💰 4. Cloud Cost Estimator
*   **AWS, GCP, and Azure Pricing Matrix:** Real-time billing estimations reflecting Node count, Monthly Active Users (MAU) scale, selected pricing region (e.g., us-east-1, eu-west-1), and architecture tiers.
*   **Optimization Advice:** Contextual cost-saving suggestions (e.g., replacing idle VMs with AWS Lambda, adding caching to reduce DB read throughput, CDN offload recommendations).

### 🤖 5. Multi-Agent AI Copilot
*   **Prompt to Architecture:** Provide natural language prompts like *"Design a real-time WhatsApp clone"* or *"Build an elastic video streaming platform like Netflix"* and watch nodes place themselves dynamically on the canvas.
*   **Architecture Chat:** Inline interactive messaging where the copilot assists in adding caching, database replicas, or security walls.
*   **Specialized Agents:** Specialized virtual agents including a **Scalability Architect**, **Security Auditor**, and **FinOps Cost Specialist** to audit your system.

### ⏱️ 6. System Design Interview Prep Cockpit
*   **12 Classic Challenges:** Integrated prep questions (e.g., Design YouTube, Design Uber, Design Instagram Feed).
*   **Interactive Ticking Widget:** Floating challenge timer, hints dashboard, and checklist targets synchronized with the active design canvas.

### 📤 7. Multi-Format Universal Exporter
*   Download and export diagrams instantly to:
    *   **Images:** High-resolution PNG and vector SVG.
    *   **Documents:** Styled PDF reports complete with headers, timestamps, and canvas screenshots.
    *   **Code Formats:** Mermaid graph markup, PlantUML component diagrams, Docker Compose configuration, Terraform resource blocks (`main.tf`), and detailed Markdown reports.

---

## 🗂️ Project Directory Structure

The repository is modular and structured as follows:

```
visuals-ai/
├── app/
│   ├── api/                       # REST endpoints for user authentication & projects CRUD
│   │   ├── auth/                  # NextAuth v5 wildcard auth router
│   │   └── projects/              # Projects list, single detail, version history APIs
│   ├── canvas/                    # Main Workspace Page
│   ├── compare/                   # Architecture Comparison Engine
│   ├── components/                # Reusable UI Components
│   │   ├── canvas/                # Canvas overlay, Sidebar, Toolbar, Interview widget
│   │   ├── edges/                 # Animated custom edge components
│   │   ├── layout/                # Global Header Navbar
│   │   ├── nodes/                 # Component-based Custom Canvas Node
│   │   ├── panels/                # AI Copilot, Cost Estimator, Analysis panels
│   │   └── ui/                    # Custom Command Palette, Notification Bell, Dialogs
│   ├── dashboard/                 # User Workspace Dashboard (stats, analytics chart)
│   ├── data/                      # Templates & Mock Datasets
│   ├── hooks/                     # Custom react hooks (Auto-Layout, Export, Keyboard shortcuts)
│   ├── interview/                 # Interview Preparation hub
│   ├── lib/                       # Prisma db configurations & Auth provider helpers
│   ├── pricing/                   # SaaS tier pricing & plans checkout page
│   ├── stores/                    # Zustand stores (Canvas, Projects, Simulation, Interview)
│   ├── templates/                 # Forkable system design template gallery
│   └── types/                     # Strict TypeScript interface declarations
├── prisma/
│   ├── schema.prisma              # Relational models (Users, Accounts, Diagrams, Comments)
├── next.config.ts                 # Next.js bundler settings (NextAuth images, custom domains)
├── middleware.ts                  # Security Headers (HSTS, Clickjacking prevention)
├── package.json                   # Project scripts and package dependencies
└── tsconfig.json                  # Strict TypeScript configuration
```

---

## ⚡ Quick Start

### 1. Prerequisites
Ensure you have the following installed on your machine:
*   [Node.js](https://nodejs.org/) (v18.x or newer)
*   [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
*   A running [PostgreSQL](https://www.postgresql.org/) database (Optional — app defaults to mock proxy fallbacks automatically)

### 2. Installation
Clone this repository and install the dependencies:
```bash
cd visuals-ai
npm install
```

### 3. Setup Environment Variables
Create a `.env` file in the root directory and define the variables:
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/visuals_ai?schema=public"

# NextAuth Configuration
AUTH_SECRET="your-32-character-secret"
AUTH_URL="http://localhost:3000"

# OAuth Providers
AUTH_GOOGLE_ID="your-google-client-id"
AUTH_GOOGLE_SECRET="your-google-client-secret"
AUTH_GITHUB_ID="your-github-client-id"
AUTH_GITHUB_SECRET="your-github-client-secret"

# OpenAI Configuration (For AI Copilot features)
OPENAI_API_KEY="your-openai-api-key"
```

### 4. Database Setup (Optional)
Generate the Prisma Client and run migrations:
```bash
npx prisma generate
npx prisma db push
```

### 5. Running the App
Start the Next.js development server:
```bash
npm run dev
```
Open your browser and navigate to **[http://localhost:3000](http://localhost:3000)**.

---

## 🔒 Enterprise-Grade Security
*   **Strict CSP & XSS Headers:** Enforced via `middleware.ts` preventing layout tampering, Clickjacking (`X-Frame-Options`), and script injections.
*   **NextAuth v5 Implementation:** JSON Web Tokens (JWT) storage and secured API endpoints validating active user sessions.
*   **Prisma proxying:** Prevents application crashes and logs descriptive server warnings if PostgreSQL credentials are unset.

---

## 🎨 Design Theme & Aesthetics
Visuals AI utilizes a premium dark-themed, glassmorphic layout:
*   **Surfaces:** Translucent background styling (`bg-white/[0.02] backdrop-blur-md border-white/[0.06]`).
*   **Accents:** Vibrantly colored protocol edges, pulsing glows for interactive canvas operations, and custom canvas grid overrides.
*   **Animations:** Powered by Framer Motion and custom CSS `@keyframes` transitions (`fadeInUp`, `pulse-glow`, `flow-dash` animated paths).
