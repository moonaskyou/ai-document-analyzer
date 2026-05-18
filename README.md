# 🔬 AI Document Analyzer

> Multi-agent AI pipeline for comprehensive document analysis, powered by Xiaomi MiMo V2.5 API

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/moonaskyou/ai-document-analyzer)

## 🎯 What It Does

Upload any document (PDF, TXT, MD, DOCX) and get a comprehensive AI-powered analysis:

1. **📋 Document Extraction** — Extracts key info: parties, dates, amounts, clauses
2. **⚖️ Legal Analysis** — Identifies legal risks, ambiguous terms, liability exposure
3. **💰 Financial Analysis** — Analyzes monetary terms, payment schedules, cost risks
4. **✅ Compliance Check** — Checks GDPR, CCPA, industry standards compliance
5. **❓ Q&A** — Ask questions about the document, get cited answers
6. **📊 Report Generation** — Comprehensive final report with recommendations

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/moonaskyou/ai-document-analyzer
cd ai-document-analyzer
npm install
```

### 2. Configure

```bash
cp .env.example .env
```

Edit `.env` and add your MiMo API key:

```env
MIMO_API_KEY=your_mimo_api_key_here
MIMO_API_URL=https://api.xiaomimimo.com/v1
MIMO_MODEL=MiMo-V2.5
```

Get your API key from [platform.xiaomimimo.com](https://platform.xiaomimimo.com)

### 3. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (Next.js)                     │
│  ┌─────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐ │
│  │ Upload   │  │ Analyze  │  │ History  │  │Settings │ │
│  └────┬─────┘  └────┬─────┘  └──────────┘  └─────────┘ │
│       │              │                                    │
├───────┼──────────────┼────────────────────────────────────┤
│       │    Backend API Routes                             │
│       │              │                                    │
│  ┌────▼─────┐  ┌─────▼──────┐  ┌──────────┐             │
│  │ /upload  │  │ /analyze   │  │/documents│             │
│  └──────────┘  └─────┬──────┘  └──────────┘             │
│                      │                                    │
├──────────────────────┼────────────────────────────────────┤
│                 Agent Pipeline                            │
│                      │                                    │
│  ┌───────────────────▼──────────────────────┐            │
│  │           Orchestrator                    │            │
│  └───┬────────┬────────┬────────┬────────┬──┘            │
│      │        │        │        │        │                │
│  ┌───▼──┐ ┌──▼───┐ ┌──▼───┐ ┌──▼───┐ ┌──▼───┐ ┌─────┐ │
│  │Extra.│ │Legal │ │Finan.│ │Compl.│ │ Q&A  │ │Rept.│ │
│  │      │ │      │ │      │ │      │ │      │ │     │ │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └─────┘ │
│                                                         │
├─────────────────────────────────────────────────────────┤
│              Xiaomi MiMo V2.5 API                        │
│         (OpenAI-compatible format)                       │
└─────────────────────────────────────────────────────────┘
```

## 📊 Token Consumption

Each document analysis consumes **50,000 - 100,000 tokens** through:

- 6 parallel/sequential API calls per document
- Multi-turn conversations for context retention
- Long-chain reasoning for complex analysis
- Comprehensive report generation

| Usage Pattern | Daily Tokens | Monthly Tokens |
|--------------|-------------|----------------|
| 5 docs/day  | 250K-500K  | 7.5M-15M      |
| 10 docs/day | 500K-1M    | 15M-30M       |
| 20 docs/day | 1M-2M      | 30M-60M       |
| 50 docs/day | 2.5M-5M    | 75M-150M      |

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **Backend**: Next.js API Routes
- **AI**: Xiaomi MiMo V2.5 API (OpenAI-compatible)
- **Document Processing**: PDF-parse, Formidable
- **Deployment**: Vercel

## 📁 Project Structure

```
ai-document-analyzer/
├── components/
│   └── Layout.js          # Main layout with navigation
├── lib/
│   ├── mimo-client.js     # MiMo API client
│   ├── pipeline.js        # Agent orchestrator
│   └── agents/
│       ├── extractor.js      # Agent 1: Document extraction
│       ├── legal-analyzer.js # Agent 2: Legal analysis
│       ├── financial-analyst.js # Agent 3: Financial analysis
│       ├── compliance-checker.js # Agent 4: Compliance
│       ├── qa-agent.js       # Agent 5: Q&A
│       └── report-writer.js  # Agent 6: Report generation
├── pages/
│   ├── index.js           # Main upload & analyze page
│   ├── history.js         # Analysis history
│   ├── settings.js        # Configuration
│   └── api/
│       ├── upload.js      # File upload handler
│       ├── analyze/
│       │   ├── index.js   # Main analysis pipeline
│       │   └── qa.js      # Q&A endpoint
│       └── documents/
│           └── index.js   # History management
├── styles/
│   └── globals.css        # Global styles
├── .env.example           # Environment template
├── package.json
└── README.md
```

## 🌐 Deploy to Vercel

1. Push to GitHub
2. Import in Vercel
3. Add environment variables:
   - `MIMO_API_KEY`
   - `MIMO_API_URL`
   - `MIMO_MODEL`
4. Deploy!

## 📝 License

MIT

---

Built with ❤️ for the [Xiaomi MiMo Orbit 100T](https://100t.xiaomimimo.com/) Token Creator Program
