# Parakh

A mobile-friendly label-reading demo. It offers manual entry, optional local Tesseract OCR, local scan history and a server-side optional Gemini assist endpoint. It is an informational tool, not medical advice and does not verify products.

## Run locally

Use Node.js 20. Install dependencies, then run `npx netlify-cli dev`. The build command copies local OCR assets and verifies them. If a data package is unavailable in your npm environment, manual mode remains the fallback; check `npm install` output and the exact package availability before deploying.

## Deploy

Connect this Git repository to Netlify with the build command in `netlify.toml` and publish directory `public`, or use the Netlify CLI. Uploading only the static `public` folder by drag-and-drop does not deploy Netlify Functions, so `/api/health` and optional AI assist will be unavailable.

## Optional AI assist

Set `GEMINI_API_KEY` and `GEMINI_MODEL` as Netlify environment variables, plus optional `AI_DAILY_LIMIT` (default 50). Never put secrets in frontend files or git. The server function has best-effort per-instance rate limits; these are not a global quota guarantee. The browser only requests health after local consent. Do not send medicine photos.

## Privacy and limitations

No accounts, analytics or tracking are included. Local data stays in browser storage. Clear browser storage to remove it. OCR can misread curved, shiny or small print; Gujarati and Hindi recognition are limited. Produce item selection is visitor-provided; this demo does not perform reliable colour-stage estimation. Food scoring is a simplified demo and is not an official rating. Several data entries are marked not verified. Medicine information is label-reading only; ask a pharmacist or doctor for advice. This demo does not implement every advanced workflow in the original specification, including comprehensive label completeness, full source-backed data, corrections, onboarding, quiz and advanced analysis. Review this project before public health-related use.

## Test

Open `/tests.html` after serving the site. Unit tests can be run with `npm test`.
