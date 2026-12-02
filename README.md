# André Rodrigues — Portfolio

Personal portfolio built with Vue 3, Tailwind CSS and shadcn-vue: project case studies with interactive architecture maps, a light and a dark theme, and a plain-text version for AI agents.

**Live site:** https://andrerodrigues884.github.io/Portfolio/

![Portfolio home page](docs/background.png)

## Features

- **Projects**: three featured projects, then the rest. Each has a detail page with a device-framed preview, technical highlights and, for most, an interactive architecture map with animated request walkthroughs
- **About me**: background, education, grouped tech skills and what I do off duty
- **Light and dark themes**: light by default, with a toggle in the header
- **AI agent ready**: `llms.txt`, `llms-full.txt`, JSON-LD and a `<noscript>` summary, all generated at build time from the same data as the pages
- **Get in touch**: GitHub, LinkedIn and email, plus a downloadable CV
- **Chatbot backend**: a FastAPI service that answers questions about me (the chat UI is not on the site yet)

## Tech Stack

| Layer    | Technologies                                   |
| -------- | ---------------------------------------------- |
| Frontend | Vue 3 (Composition API), Vue Router, Tailwind CSS 4, shadcn-vue (Reka UI), Lucide icons, Vite |
| Backend  | Python, FastAPI, pandas                        |
| Hosting  | GitHub Pages                                   |

## Project Structure

```
├── backend/
│   ├── api/server.py        # FastAPI app exposing POST /chat
│   ├── personal_data.csv    # Data the chatbot answers from
│   └── requirements.txt
├── build/agent-ready.js     # Build step: llms.txt, llms-full.txt, JSON-LD, <noscript>
├── docs/                    # README images
├── public/                  # Static files (CV, social preview image)
├── DESIGN.md                # Design system: tokens, components, patterns
└── src/
    ├── components/
    │   ├── ui/              # shadcn-vue components (Button, Card, Badge, Separator)
    │   └── …                # Header, Footer, ProjectCard, DeviceFrame, ArchitectureMap
    ├── composables/         # useTheme (light/dark)
    ├── data/                # profile, projects (+ FEATURED), skills, architecture maps
    ├── router/              # Hash-based routes
    └── views/               # Home, Projects, Project details, About
```

## Getting Started

### Prerequisites

- Node.js 20+
- Python 3.10+ (only for the chatbot)

### Frontend

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173/Portfolio/`.

### Backend (chatbot)

```bash
python -m venv backend/venv
backend/venv/Scripts/activate        # Windows
# source backend/venv/bin/activate   # macOS / Linux
pip install -r backend/requirements.txt
uvicorn backend.api.server:app --reload --port 8000
```

On Windows, `npm run dev:all` starts the frontend and backend together.

The frontend calls the API at `VITE_API_URL`, falling back to `http://localhost:8000`. To point it elsewhere, create a `.env` file:

```
VITE_API_URL=https://your-api-url
```

## Deployment

```bash
npm run deploy
```

This builds the site (including the AI agent files) and publishes the `dist` folder to the `gh-pages` branch, which GitHub Pages serves.

## Adding a Project

Add an entry to [`src/data/projects.js`](src/data/projects.js). Keep the `slug` lowercase: it is used in the URL (`/#/projects/<slug>`). To feature it on the home page, add its slug to `FEATURED` in the same file. See [DESIGN.md](DESIGN.md) for the fields and conventions.

## Contact

- GitHub: [@AndreRodrigues884](https://github.com/AndreRodrigues884)
