# مقامي · Maqami

Identify the maqam of Arabic music from a recording or a live microphone:
tonic, ajnas, confidence and the reasons behind the answer.

This repository is the full-stack rebuild of the
[original browser-only Maqami](https://github.com/sezarhanna/MaqamiSezar).
It is built step by step as a learning project; each step has a lesson.

## Architecture (target)

| Part | Folder | Technology |
| --- | --- | --- |
| Frontend | `web/` | React, TypeScript, Vite, served by nginx / a CDN |
| API | `api/` | Python, FastAPI, uvicorn |
| Model training | `ml/` | PyTorch: pitch-contour CNN + Transformer fused with a maqam theory engine |
| Infrastructure | `infra/` | Docker, managed hosting, Postgres, Redis, object storage |

## Run it

With Docker Desktop (everything at http://localhost:8080):

```sh
docker compose up --build
```

Without Docker, two terminals:

```sh
make dev-api   # http://localhost:8000/docs for the interactive API docs
make dev-web   # http://localhost:5173
```

Tools: [uv](https://docs.astral.sh/uv/) for Python, Node 22 for the frontend.

## Status

- [x] Step 1: repository, tooling, containers, CI
- [ ] Step 2: first real endpoint (theory engine behind `/api/analyze`)
- [ ] Steps 3 to 10: see the roadmap
