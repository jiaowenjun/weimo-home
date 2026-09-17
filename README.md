# Weimo Home

The root application directory for the Weimo frontend workspace.

- Base path: `/`
- Timu: `/timu/`
- Biji: `/biji/`
- Shared UI docs: `https://jiaowenjun.github.io/weimo-ui/`
- OCR Dashboard: `/ocr-dashboard/`
- Footer version: injected at build time from the backend Cargo workspace version

Run `pnpm dev`, `pnpm test`, or `pnpm build` from this directory.

## Local Development

Start each frontend application with `pnpm dev` from its own directory:

| Application | Port | Route through Home |
| --- | --- | --- |
| Home | `5173` | `/` |
| Timu | `5174` | `/timu/` |
| Biji | `5175` | `/biji/` |
| OCR Dashboard | `5177` | `/ocr-dashboard/` |

Home proxies the three application routes to their fixed development ports, so local navigation uses the same paths as production. The independent UI docs site is developed and published from the standalone `weimo-ui` repository. `/ui` is not a Home route. OCR API requests stay on `/ocr` and are forwarded to the backend service at port `8010`.
Timu and Biji keep API requests inside those routes as `/timu/api` and `/biji/api`, preventing the Home gateway from confusing their different backends.
