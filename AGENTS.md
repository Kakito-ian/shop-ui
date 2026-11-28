# Agent Rules

## Dev servers

- **Do NOT start dev servers** (`pnpm dev`, `vite`, etc.) unless the user explicitly asks. The user runs them manually — starting extra instances overloads RAM.
- Before verifying UI changes, check whether a server is already listening (`ss -tln | grep LISTEN` or `curl -s -o /dev/null -w '%{http_code}' http://localhost:5000/`). If one is running, rely on HMR; if not, tell the user to start it rather than starting it yourself.
- The afus-coffee-storefront dev server conventionally runs on `PORT=5000` from `artifacts/afus-coffee-storefront` (`PORT=5000 BASE_PATH=/ pnpm dev`).

## Verification

- `PORT=5000 BASE_PATH=/ pnpm build` (from `artifacts/afus-coffee-storefront`) is the safe build/typecheck — it does not hold a port open.
