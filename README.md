**Pipeline Builder — Visual Workflow Editor (Frontend + Backend)**

Purpose
-------
This repository contains a small visual pipeline builder that lets users graphically assemble and validate data-processing pipelines. It pairs a React-based frontend (for node-based graph editing) with a FastAPI backend (for pipeline analysis and DAG validation). The project is suited for demos, portfolio showcase, and as a starting point for production-grade pipeline orchestration tools.

Owner
-----
Sohom Banerjee

- Git: https://github.com/Srap47
- Email: sohommister@gmail.com
- LinkedIn: https://www.linkedin.com/in/sohom-banerjee-863775225/

High-level architecture
-----------------------
- Frontend: React + React Flow — a single-page app for visually building pipelines. Users drag-and-drop nodes, connect edges, and configure node parameters.
- Backend: FastAPI — a lightweight microservice that receives pipeline definitions, validates them (cycles, connectivity, schema checks), and returns analysis results.
- Communication: REST API — frontend sends pipeline JSON to backend's `/pipelines/parse` endpoint for validation.

Microservices / Deployment notes
-------------------------------
- The backend is implemented as a small microservice (FastAPI) and can run independently of the frontend. This separation allows:
  - Deploying the backend as an API service (e.g., Azure App Service, AWS ECS/Fargate, or a container in Kubernetes).
  - Serving the frontend from static hosting (Vercel, Netlify) or a separate static site hosting service, while calling the backend via an environment-configured URL.
- When deploying, protect and configure the API URL via environment variables in the frontend build and enable CORS in the FastAPI app if hosted on a different origin.

Project contents (detailed)
---------------------------
Top-level
- README.md — this file (project overview, setup, architecture, contact).

backend/
- main.py — FastAPI application and the pipeline analysis (DAG validation) endpoints.
- requirements.txt — Python dependencies for the backend (FastAPI, pydantic, uvicorn, etc.).

frontend/
- package.json — frontend dependencies and scripts.
- public/
  - index.html — React app root HTML.
  - manifest.json, robots.txt — static web metadata.
- src/
  - index.js — app entrypoint.
  - App.js — main React component wiring together the UI and React Flow canvas.
  - index.css — global styles.
  - ui.js — UI components and styling helpers (fixed a previous CSS typo).
  - store.js — state management using Zustand; holds nodes, edges, and helpers like `getNodeID`.
  - submit.js — logic that sends the current pipeline to the backend (`/pipelines/parse`).
  - toolbar.js — UI toolbar for actions (save, submit, add node).
  - draggableNode.js — helper for draggable node templates used by React Flow.
  - nodes/ — directory with node component implementations and examples:
    - BaseNode.js — reusable base node component used by others.
    - inputNode.js — example input node component.
    - outputNode.js — example output node component.
    - textNode.js, transformNode.js, filterNode.js, delayNode.js, conditionalNode.js, aggregatorNode.js — example processing nodes showing how to extend the system.

Key behavior and endpoints
--------------------------
- Submit: frontend posts JSON with `nodes` and `edges` to backend path: `POST /pipelines/parse`.
- Backend validates: connectivity, cycle detection (DAG check), and basic node-level sanity checks; it returns a structured validation report suitable for UI display.

Setup & run (local development)
-------------------------------
Prerequisites
- Node.js (v16+) and `npm` for the frontend
- Python 3.10+ for the backend

Frontend (dev)
1. cd into the frontend folder
2. Install and start:

```bash
cd frontend
npm install
npm start
```

The dev server typically runs at http://localhost:3000.

Backend (dev)
1. cd into `backend`
2. Create and activate a venv (Windows example):

```powershell
cd backend
py -3 -m venv .venv
.\.venv\Scripts\Activate
```

3. Install dependencies:

```powershell
python -m pip install -r requirements.txt
```

If you encounter `pydantic` build errors on Windows, either install the Rust toolchain (via rustup) or install pre-built wheels:

```powershell
python -m pip install pydantic==2.4.2 fastapi uvicorn python-multipart
```

4. Start the API (Windows-safe):

```powershell
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The API will be available at http://localhost:8000 and the frontend should post to `http://localhost:8000/pipelines/parse` by default in development.

Testing & validation
--------------------
- Add unit tests for the backend DAG checker (recommended). Place tests in `backend/tests/` and run with `pytest`.
- End-to-end tests can be scripted by starting both services and exercising the `POST /pipelines/parse` endpoint with sample pipeline JSON.

Troubleshooting
---------------
- If `pip` is not recognized on Windows, use `python -m pip` or `py -m pip`.
- If `uvicorn` is not found, run via `python -m uvicorn main:app --reload`.

Contributing
------------
- Fork the repo and create feature branches.
- For backend changes, add unit tests for validation logic.
- For frontend nodes, follow the `BaseNode.js` pattern to keep node UI / props consistent.

License
-------
MIT License — Copyright (c) 2026 Sohom Banerjee

Contact
-------
Sohom Banerjee — sohommister@gmail.com — https://github.com/Srap47 — https://www.linkedin.com/in/sohom-banerjee-863775225/

If you want, I can also:
- Add unit tests for the backend DAG checker and provide CI configuration (GitHub Actions).
- Add an import/export feature for pipeline JSON and example pipeline templates.

Enjoy building pipelines!
