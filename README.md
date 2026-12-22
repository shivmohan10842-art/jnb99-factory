# jnb99-factory
See ncert/factory/VIDEO_FACTORY_PLAN.md. `python3 tools/factory.py status|next|set`.
legacy/ = Ch2(EPC) era pipeline from Mac backup. NCERT-era code (parts/N*.py, layout engine) must be added to pipeline/ from the live snapshot.

## Render go
Renders start only when `state/GO` exists (user's explicit go). Scheduled task "NCERT factory 2-hourly check" (every 2h) pulls this repo and advances non-render work.
