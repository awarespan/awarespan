# AWARESPAN

**Awareness Without Boundaries** — an edge-AI safety prototype built around Raspberry Pi nodes, local incident persistence, a shared backend, Android and web operator surfaces, and a documented model-training pipeline.

> **Current capability boundary (31 December 2026):** the Pi runs visual person/dog-presence and supported weapon-object specialists. Person/dog presence is not a threat verdict. Human aggression and dog-threat behaviour remain research candidates. Audio capture/classification, thermal fusion, peer-to-peer sensing expansion, and autonomous deterrence are not deployed. Incidents remain subject to operator review.

## Repositories

| Repository | Responsibility | Current operational boundary |
|---|---|---|
| [database](https://github.com/awarespan/database) | Spring Boot backend, authentication, incidents and WebSocket API | Retained on Render for the 1 January 2027 demo; do not migrate before it. |
| [node-core-processing](https://github.com/awarespan/node-core-processing) | Pi installer, node registration, local inference, SQLite incident queue and gateway | Runs on the Raspberry Pi; model candidates remain separate from active deployment. |
| [temp_frontend](https://github.com/awarespan/temp_frontend) | Node-hosted device-contribution portal | HTTPS portal; camera contribution only. Microphone ingestion is not deployed. |
| [web-app](https://github.com/awarespan/web-app) | Authenticated browser operator dashboard | Prepared for Cloudflare Pages at dashboard.awarespan.bchbenjamin.in; not deployed from this work. |
| [android-app](https://github.com/awarespan/android-app) | Android operator console | Previously synchronised incidents are read from Room without a network connection; cursor-based sync is implemented against the current backend API. |
| [model-registry](https://github.com/awarespan/model-registry) | Private model-artifact releases and provenance | Store checksummed versioned model assets as pre-releases, with approved binaries tracked on main. |
| [sip-3d-render](https://github.com/awarespan/sip-3d-render) | Original interactive edge-node visualizer source | Integrated into this repository's Hardware page; no separate Vercel deployment is needed. |
| [awarespan](https://github.com/awarespan/awarespan) | This project site, technical overview and interactive hardware visualizer | Prepared for Cloudflare Pages; deployment is intentionally not run here. |

## Live project surfaces

- **Pi edge node:** installs and registers with the AWARESPAN backend once, performs local visual inference, and stores incident records locally before attempting delivery.
- **Backend:** Java / Spring Boot and PostgreSQL, currently on Render for the demo.
- **Android:** previously synchronised incidents are read from Room without requiring a network connection; fresh remote data still requires connectivity.
- **Web console:** shares the same backend and uses authenticated browser access. Cloudflare Access must protect the operator hostname before deployment.
- **Contribution portal:** browser camera contribution is available over HTTPS. Browser microphone audio is explicitly unavailable until authenticated PCM ingestion is implemented end to end.

## Model and evaluation policy

Models are trained and evaluated on the dedicated awarespan-training VM. The Pi keeps only the selected runtime artifacts; research checkpoints are stored separately and must not enter the active manifest without rights review, held-out evaluation, manual QA and an explicit promotion. A detector observing a person, dog or weapon object does not by itself determine aggression or threat. Multi-dog attribution is deferred where identity is uncertain.

The private model registry stores release assets, not weight binaries in Git. Every artifact must carry source lineage, SHA-256, evaluation status, dataset licences and deployment restrictions. Ultralytics YOLOv8 source and trained weights are AGPL-3.0 by default; review those obligations before using the models in any closed-source or commercial deployment. See [Ultralytics' YOLOv8 licence guidance](https://docs.ultralytics.com/models/yolov8).

## Hosting and deployment

The unified backend remains on Render through the 1 January 2027 demo. The public project site and 3D hardware visualizer are have a validated Cloudflare Pages build configuration. The private dashboard is prepared for dashboard.awarespan.bchbenjamin.in in AWARESPAN's Cloudflare account. Neither Cloudflare deployment is performed by this repository change.

Deployment settings and security requirements are documented in [docs/CLOUDFLARE_PAGES.md](docs/CLOUDFLARE_PAGES.md). Training architecture and model acceptance criteria are documented in [training strategy](https://github.com/awarespan/node-core-processing/blob/main/docs/AWARESPAN_TRAINING_STRATEGY_20261228.md). Historical project research and proposed designs remain in docs/CONTEXT.md; they are not a statement that every proposed feature is currently deployed.

## Development

Run npm ci, npm run dev and npm run build from the repository root.

The site uses React 19, TanStack Start, Nitro and React Three Fiber 9 for the interactive hardware visualizer.

## Contact

Project: [awarespan@bchbenjamin.in](mailto:awarespan@bchbenjamin.in)
