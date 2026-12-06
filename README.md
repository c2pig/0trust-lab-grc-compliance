# 0trust-lab-grc-compliance

**Lab 8 — Continuous Compliance & BNM RMiT / ISO 27001 Mapper** for [`c2pig/0trust.dev`](https://0trust.dev) (`/grc-compliance`, Archetype D).

Multi-cloud posture drift injection mapped across BNM RMiT, ISO/IEC 27001:2022, and NIST CSF 2.0 with fail-closed evidence verification.

- **Live Endpoint**: `https://lab.0trust.dev/grc-compliance`
- **Local Dev URL**: `http://localhost:5182/grc-compliance/`
- **API Prefix**: `/api/grc-compliance`
- **Architecture & Diagrams**: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)

## Role-Play Seats

- **Rohan Verma** (`Cloud Engineer · Posture & Drift`) — *Multi-Cloud Posture & Drift Injector*
- **Claire Dubois** (`GRC Auditor · Evidence Reviewer`) — *Regulatory Control & Evidence Workbench*

## Quick Start (Local Development)

The sandbox runs out of the box with in-memory state (`KV_BACKEND=memory`) and no external cloud secrets required:

```bash
npm ci
cp .env.example .env
npm run dev
```

This starts both the Vite frontend (`http://localhost:5182/grc-compliance/`) and the local Hono API server (`http://127.0.0.1:8080`, proxied via `/api`).

## Verification & Build

```bash
npm run typecheck
npm test
npm run build
npm run preview   # Preview built SPA on http://localhost:4182/grc-compliance/
```

## API Surface

- `/api/grc-compliance/posture`
- `/api/grc-compliance/verify`

## Environment Variables

See [`.env.example`](.env.example) for all supported runtime, Firestore/KV, OTLP telemetry, and optional integration variables. Never commit `.env` or real credentials.
