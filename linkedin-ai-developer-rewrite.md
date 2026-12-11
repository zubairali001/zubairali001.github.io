# LinkedIn rewrite: Unity Developer → AI Developer (any stack)

## What I found (current profile)

| Section | Now | Problem |
|---|---|---|
| Headline | Unity Gameplay & Systems Engineer | 100% Unity — recruiters searching "AI Engineer" never see you |
| Open to work | Unity, Game, Software, Android, iOS Developer | No AI roles listed |
| About | Unity first, then Flutter, then MERN | Zero mention of AI / LLMs |
| Experience | 4 roles, all Unity / Flutter | No AI work shown anywhere |
| Skills (top) | Mobile Advertising, SDK dev, AdMob, Firebase, iOS, Unity 2D | Top 2 skills are ad-tech; no AI skills at all |
| Services | App/Android/Mobile/DB/iOS/Web dev | No AI services |
| Activity | 0 post impressions | 12,274 followers but no posts — wasted reach |

**Big rule:** LinkedIn only believes what it can see. Right now there is no AI evidence on the profile, so the change has two parts:
1. Reposition the text (below — do today).
2. Add real AI proof (2–3 projects — next 2–4 weeks). Only list AI work you've actually done; recruiters will ask about it in interviews.

---

## 1. Headline (copy one)

**Option A (recommended):**
> AI Developer | LLM Apps, AI Agents & RAG | Full-Stack (React, Node, Flutter, Unity) | I build and ship AI products end-to-end

**Option B (shorter):**
> AI Engineer & Full-Stack Developer | LLMs · Agents · RAG | Web · Mobile · Games

**Option C (keeps Unity as an edge):**
> AI Developer | Building AI-powered apps, agents & games | React · Node · Flutter · Unity · Python

---

## 2. Open to work → roles

Replace with: **AI Engineer, AI Developer, Full Stack Engineer, Software Engineer, LLM Engineer**
(Remove Unity Developer / Game Developer unless you still want those offers.)

---

## 3. About (copy-paste, then edit the [brackets])

> I'm an AI Developer and full-stack engineer with 5+ years of shipping real products across web, mobile and games. I build AI-powered applications end-to-end — from the LLM layer to the UI your users touch.
>
> **What I build**
> • AI apps & chatbots powered by LLMs (OpenAI, Claude, Gemini, open-source models)
> • AI agents and automations that call tools, APIs and databases
> • RAG systems — chat with your documents, knowledge bases, support bots
> • Full-stack products around them: React / Next.js front ends, Node.js / Python back ends, Flutter mobile apps
> • AI in games and interactive 3D (Unity, C#) — NPC behaviour, smart gameplay systems
>
> **Why work with me**
> I'm not tied to one stack. In 5 years I've shipped Flutter apps to the App Store and Play Store, MERN dashboards and APIs, and Unity games for mobile and desktop. That means I can take an AI idea and deliver the whole product — backend, frontend, mobile, deployment — not just a prototype notebook.
>
> **Recent work**
> • [AI project 1 — one line: what it does + stack + result]
> • [AI project 2]
> • Shipped Flutter apps: CV & Resume Maker, Blood Sugar Tracker, 4K Wallpapers (iOS & Android)
>
> **Tech**
> AI: LLM APIs, prompt engineering, RAG, vector databases, AI agents, LangChain
> Languages: TypeScript, JavaScript, Python, Dart, C#
> Frameworks: React, Next.js, Node.js, Express, Flutter, Unity
> Data & Cloud: MongoDB, Firebase, PostgreSQL, REST APIs, Stripe, Git
>
> Open to AI Engineer / Full-Stack roles and freelance AI projects. DM me or email [your email].

⚠️ Keep "Python", "LangChain", "vector databases" etc. only if you've actually used them — otherwise learn them first (a weekend each) or delete them.

---

## 4. Experience — rewrite descriptions (keep job titles truthful)

Don't change past titles to "AI Engineer" — background checks catch that. Instead, lead each description with the most AI-relevant or transferable work.

**Skill Knight Studios — Unity Developer (Mar 2025 – Present)**
If you've used any AI here (AI NPCs, ChatGPT/Claude integration, AI tools for content/code), put it first:
> • Built [AI feature, e.g. LLM-driven NPC dialogue / AI-generated content pipeline] for [game], using [API] and C#
> • Designed gameplay AI systems (behaviour trees, NavMesh, state machines) for 3D and AR/VR titles
> • Used AI coding tools (Claude Code, Copilot) to speed up development and testing
> • Optimised performance for mobile and desktop; shipped [N] titles

**Gamivision — Unity Developer (Aug 2024 – Feb 2025)**
> • Built 2D/3D games end-to-end: mechanics, UI, ads/IAP/analytics SDK integration
> • Integrated third-party SDKs and backend services — the same integration work used to wire AI APIs into products

**Cross Code — Unity Game Developer (Jan 2022 – Jul 2024)** and **Mobile App Developer (Feb–Oct 2021)**
> Lead with the full-stack/mobile angle: Flutter apps shipped to both stores, API integration, state management (Bloc/Cubit), Firebase, Stripe.

**Add a new entry if true:** *Freelance AI Developer (Self-employed)* — list any AI client or personal AI projects here. This becomes your most recent "AI" title honestly.

---

## 5. Skills — reorder (pin top 3)

**Pin as top 3:** Artificial Intelligence (AI) · Large Language Models (LLM) · Full-Stack Development

**Add:** Generative AI, AI Agents, Retrieval-Augmented Generation (RAG), Prompt Engineering, OpenAI API, LangChain, Python, Next.js, TypeScript, Vector Databases

**Remove / move down:** Mobile Advertising, SDK development, AdMob, Unity 2D (keep Unity, it's still a strength)

---

## 6. Services

Replace with: **AI Development, Chatbot Development, Web Development, Mobile Application Development, Software Development, Application Development**

---

## 7. Featured section (new — very important)

Pin 3 things that prove AI skill:
1. An AI project demo (video or live link) — e.g. "Chat with PDF" RAG app, or AI assistant inside one of your Flutter apps
2. GitHub repo of an AI agent project
3. A post explaining what you built

---

## 8. Proof projects to build (if you have none yet)

Pick 2–3, each 1 week, reuse your existing stacks:
- **RAG "chat with your docs" app** — Next.js + Node + vector DB + LLM API. Most-requested AI skill in job posts.
- **AI feature in your existing Flutter app** — e.g. AI resume writer in your CV Maker app (real users = strong proof).
- **AI NPC demo in Unity** — LLM-driven NPC dialogue. Rare combo; great for AI + games studios.
- **AI agent** — agent that uses tools (search, DB, email) to finish a task.

---

## 8b. Project plans — build these, then paste the LinkedIn text

> Paste a project's LinkedIn text **only after it is built and on GitHub**. Each one is sized to reuse a stack you already know, so it's 3–7 days of work. I can build any of them with you in a Claude Code session.

### Project 1 — DocuChat: "Chat with your PDFs" (RAG) ⭐ build first
**Why:** RAG is the #1 skill in AI Engineer job posts.
**Stack:** Next.js + TypeScript, Node/Next API routes, MongoDB Atlas Vector Search (you already know MongoDB), Claude or OpenAI API, deployed on Vercel.
**Features:**
- Upload PDFs → split into chunks → create embeddings → store in MongoDB vector index
- Ask questions → retrieve top chunks → LLM answers **with page citations**
- Streaming responses, chat history, multiple documents per workspace
- Simple login (NextAuth) and a usage limit per user
**Build steps:** (1) PDF upload + text extraction (2) chunk + embed + store (3) retrieval + answer with citations (4) streaming chat UI (5) deploy + 60-sec demo video.

**LinkedIn project text:**
> **DocuChat — AI Document Assistant (RAG)**
> Full-stack AI app that lets users upload PDFs and ask questions in plain language, getting answers with page citations. Built a retrieval-augmented generation pipeline (chunking, embeddings, MongoDB Atlas Vector Search) with streaming LLM responses in a Next.js + TypeScript app, deployed on Vercel.
> Skills: RAG · LLMs · Next.js · TypeScript · MongoDB · Vector Databases

---

### Project 2 — AI Resume Writer inside your CV Maker app
**Why:** Turns an app you **already shipped** into an AI product with real users — strongest proof you can have.
**Stack:** Flutter (existing app) + small Node.js/Express backend (keeps your API key off the phone) + LLM API.
**Features:**
- "Improve with AI" button on each resume section — rewrites bullets to be stronger and measurable
- Paste a job description → AI tailors the whole CV to it and shows a match score
- AI cover-letter generator that exports to PDF (reuse your PDF export)
- Rate limiting + free/pro tiers (you already know Stripe/IAP)
**Build steps:** (1) Express proxy endpoint with prompt templates (2) Flutter UI buttons + loading states (3) JD-tailoring screen (4) release update to the stores.

**LinkedIn project text:**
> **AI Resume Writer — Make CV & Resume app (iOS & Android)**
> Added generative-AI features to my published Flutter CV app: one-tap bullet rewriting, job-description-based CV tailoring with a match score, and AI cover letters exported to PDF. Built a secure Node.js backend that proxies LLM calls, handles prompt templates and rate-limits users.
> Skills: Generative AI · Prompt Engineering · Flutter · Node.js · LLM APIs

---

### Project 3 — Living NPCs: LLM-driven characters in Unity
**Why:** AI + games is a rare combo — nobody else applying to AI-games studios will have it. Uses your strongest skill.
**Stack:** Unity + C#, LLM API via a small backend, optional speech-to-text / text-to-speech.
**Features:**
- NPCs with personality, memory of past conversations and knowledge of the game world
- **Tool use:** NPC can trigger real game actions (give item, open door, start quest) via structured JSON output
- Player talks by text or voice; NPC replies with voice
- Guardrails so NPCs stay in character
**Build steps:** (1) chat UI + backend call (2) NPC persona + memory (3) function-calling → game actions (4) voice (5) record a 90-sec gameplay video.

**LinkedIn project text:**
> **Living NPCs — LLM-Powered Game Characters (Unity)**
> Built AI-driven NPCs in Unity that hold natural conversations, remember the player, and take real in-game actions (quests, trades, doors) through LLM function calling. Includes voice input/output and in-character guardrails.
> Skills: LLMs · AI Agents · Function Calling · Unity · C#

---

### Project 4 — AI Agent: Job-Hunt Assistant
**Why:** "AI agents" is the hottest keyword of 2026; this one also helps your own job search.
**Stack:** Python (FastAPI) or Node + TypeScript, LLM with tool use, PostgreSQL, React dashboard.
**Features:**
- Agent uses tools: search job boards, read a job post, compare it with your CV, draft a tailored cover letter
- Stores every job + status in a dashboard (applied / interview / offer)
- Human approves before anything is sent
**Build steps:** (1) tool definitions (2) agent loop (3) DB + dashboard (4) demo video.

**LinkedIn project text:**
> **AI Job-Hunt Agent**
> Autonomous AI agent that finds relevant jobs, compares each post with my CV, and drafts tailored applications for human approval. Built with LLM tool calling, a Python FastAPI backend, PostgreSQL and a React dashboard to track every application.
> Skills: AI Agents · LLM Tool Use · Python · FastAPI · React · PostgreSQL

---

### Order & timeline
| Week | Build | Post on LinkedIn |
|---|---|---|
| 1 | DocuChat (Project 1) | "Moving from game dev into AI" announcement |
| 2 | AI Resume Writer (Project 2) | DocuChat demo video |
| 3 | Living NPCs (Project 3) | AI Resume Writer launch |
| 4 | AI Agent (Project 4) — optional | Living NPCs gameplay clip |

After each one: GitHub repo with a good README + screenshots → add to **Projects** section → pin in **Featured** → fill the `[AI project]` lines in the About section.

---

## 9. Use your 12,274 followers

You have 0 post impressions. Post once a week:
- Week 1: "I'm moving from game dev into AI development — here's why" (announcement post, gets the most reach)
- Then: one post per project you build (demo video + 3 learnings)

---

## Also change
- **Cover photo:** simple banner "AI Developer · LLM Apps · Full-Stack" (make it in Canva/Figma)
- **Custom URL:** `linkedin.com/in/zubair-ali-ai` (Public profile & URL → Edit)
- **"Open to work" visibility:** fine as Everyone, or switch to Recruiters only if your current employer shouldn't see it
