# Weimo Home

The root application directory for the Weimo frontend workspace.

- Base path: `/`
- Timu: `/timu/`
- Biji: `/biji/`
- Shared UI: `/ui/`
- Footer version: injected at build time from the backend Cargo workspace version

Run `pnpm dev`, `pnpm test`, or `pnpm build` from this directory.

## Local Development

Start each frontend application with `pnpm dev` from its own directory:

| Application | Port | Route through Home |
| --- | --- | --- |
| Home | `5173` | `/` |
| Timu | `5174` | `/timu/` |
| Biji | `5175` | `/biji/` |
| UI | `5176` | `/ui/` |

Home proxies the three application routes to their fixed development ports, so local navigation uses the same paths as production.
Timu and Biji keep API requests inside those routes as `/timu/api` and `/biji/api`, preventing the Home gateway from confusing their different backends.
Home also forwards Timu's shared `/ocr` route through the Timu dev server.
