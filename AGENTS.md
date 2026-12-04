# Architecture
- Keep fictional regulatory sources and deterministic review logic in `src/lib/lexforge.ts`, independent of UI, so every finding is traceable and testable.
- Keep prototype reviews in React session state without a backend or persistent storage; the requested prototype uses mock data and never accesses live regulations.
- Render the LexForge workspace at explicit dashboard, review, and source routes with shared safety notices.
- Render printable review reports from the same analysis object as the results tabs so sources, simulated changes, and rights safeguards stay consistent.
