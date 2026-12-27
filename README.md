# JWT Decoder

[![Deploy](https://github.com/tfevan/jwt-decoder/actions/workflows/deploy.yml/badge.svg)](https://github.com/tfevan/jwt-decoder/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-violet.svg)](LICENSE)

Decode, inspect and verify JSON Web Tokens — entirely in your browser.

**Live demo:** https://jwt.talhaf.com

![JWT Decoder screenshot](docs/screenshot.png)

## Features

- Instant decoding with colour-coded header, payload and signature
- Live expiry countdown with active, expired and not-yet-valid states
- Plain-language descriptions of standard claims
- Signature verification for HS256/384/512 and RS256/384/512
- Dark and light themes, responsive and keyboard friendly
- Private by design: no backend, no tracking, no token storage

## Tech stack

Vue 3 (Composition API) · TypeScript · Tailwind CSS 4 · Vite · Web Crypto API · Vitest · GitHub Actions

## Getting started

Requires Node.js 22.12 or newer.

```bash
git clone https://github.com/tfevan/jwt-decoder.git
cd jwt-decoder
npm install
npm run dev
```

| Command          | Description                      |
| ---------------- | -------------------------------- |
| `npm run dev`    | Start the development server     |
| `npm run build`  | Type-check and build for release |
| `npm test`       | Run unit tests                   |
| `npm run lint`   | Lint the project                 |
| `npm run format` | Format with Prettier             |

## Project structure

```
src/
├── components/   # layout, token and reusable UI components
├── composables/  # reactive state and browser APIs
├── types/        # shared TypeScript types
└── utils/        # framework-free JWT logic and tests
```

## Security note

Decoding a token does not prove that it is genuine. Always verify signatures and claims on your server.

## License

[MIT](LICENSE) © [Talha Faisal](https://talhaf.com)
