<div align="center">

# Hash & Crack

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Live Demo](https://img.shields.io/badge/Live_Demo-0F6E79?style=flat-square)](https://hack-n-crack.vercel.app)
[![GitHub stars](https://img.shields.io/github/stars/AliAbdullahpgr/Hack-n-Crack?style=flat-square&logo=github)](https://github.com/AliAbdullahpgr/Hack-n-Crack/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/AliAbdullahpgr/Hack-n-Crack?style=flat-square&logo=github)](https://github.com/AliAbdullahpgr/Hack-n-Crack/network/members)

**Interactive hashing and password-cracking lessons for the browser**

Hands-on labs for hashes, salts, rainbow tables, and attack-cost estimates.

[Live demo](https://hack-n-crack.vercel.app) &nbsp;•&nbsp; [Overview](#overview) &nbsp;•&nbsp; [Screenshots](#screenshots) &nbsp;•&nbsp; [Features](#features) &nbsp;•&nbsp; [Quick Start](#quick-start) &nbsp;•&nbsp; [Contributing](#contributing)

</div>

---

## Overview

Hash & Crack is a teaching lab for password hashing and cracking. Learners generate hashes, compare salted and unsalted output, try a small rainbow-table lookup, and estimate how search space grows. The app is a Next.js site with three labs: hashing, attack modeling, and a guided learning path.

The goal is practical intuition: hashing is one-way, salts break reuse, and fast unsalted hashes collapse under lookup attacks. All hashing runs in the browser. The interactive labs do not require API keys or a backend.

## Screenshots

| ![Home](docs/screenshots/home.png) | ![Hashing lab](docs/screenshots/hashing-lab.png) |
| --- | --- |
| ![Hash result](docs/screenshots/hashing-result.png) | ![Salt simulator](docs/screenshots/salt-simulator.png) |
| ![Attack lab](docs/screenshots/attack-lab.png) | ![Rainbow table crack](docs/screenshots/attack-cracked.png) |
| ![Learning path](docs/screenshots/learning-path.png) | ![Knowledge check](docs/screenshots/knowledge-check.png) |

## Features

### Hashing Lab

- **Hashing Playground**: hash text with MD5, SHA-1, SHA-256, bcrypt, and Argon2id
- **Cost controls**: bcrypt rounds plus Argon2id memory, time, and parallelism
- **Salt option**: optional user salt, with built-in salts for bcrypt and Argon2id
- **Strength meter, history, and benchmarks**: compare timing across algorithms

### Attack Lab

- **Rainbow table demo**: look up common MD5 hashes and recover the matching password
- **Algorithm comparison**: MD5, SHA-1, and SHA-256 length, speed, and security
- **Attack estimator**: dictionary and brute-force search space with rainbow-table size

### Learning Path

- **Walkthrough and primer**: hashing, salts, and work factor in short modules
- **Flashcards, glossary, and scenarios**: review terms and pick algorithms for real cases
- **Knowledge check**: six-question quiz with explanations after submit
- **Progress tracker**: checklist for the hands-on labs

## Requirements

| | Local development |
| --- | --- |
| **Runtime** | Node.js 20 or newer |
| **Package manager** | npm |
| **Browser** | Current Chrome, Firefox, Safari, or Edge |
| **Network** | Needed for `npm install`; labs run locally after that |
| **Environment** | No keys required for the labs. Optional Genkit keys live in [`.env.example`](.env.example) |

### Stack

- Next.js 15 and React 19
- TypeScript
- Tailwind CSS and Radix UI primitives
- Web Crypto for SHA-1 and SHA-256, `crypto-js` for MD5, `bcryptjs` and `argon2-browser` for adaptive hashes
- Genkit with the Google AI plugin, reserved for future AI flows

## Quick Start

```bash
git clone https://github.com/AliAbdullahpgr/Hack-n-Crack.git
cd Hack-n-Crack
npm install
npm run dev
```

Open [http://localhost:9002](http://localhost:9002).

Useful scripts:

```bash
npm run lint        # ESLint
npm run typecheck   # TypeScript
npm run build       # production build
npm run start       # serve the production build
```

The live deployment is at [https://hack-n-crack.vercel.app](https://hack-n-crack.vercel.app).

## Repository Layout

```text
Hack-n-Crack/
├── docs/
│   ├── blueprint.md          # Product notes and design direction
│   └── screenshots/          # Desktop captures of the running app
├── src/
│   ├── ai/                   # Genkit bootstrap (no app flows yet)
│   ├── app/                  # Next.js routes: home, hashing, attack, learning
│   ├── components/           # Lab panels, learning widgets, and UI primitives
│   ├── hooks/                # Toast and viewport helpers
│   ├── lib/                  # Hashing helpers and class-name utilities
│   └── types/                # Ambient types for argon2-browser
├── .env.example              # Optional Genkit API key names
├── .eslintrc.json            # Next.js ESLint config
├── apphosting.yaml           # Firebase App Hosting settings
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Core Components

- `src/app/page.tsx` - landing page and lab entry points
- `src/app/hashing/page.tsx` - hashing playground and salt simulator
- `src/app/attack/page.tsx` - rainbow table demo, comparison, and estimator
- `src/app/learning/page.tsx` - walkthrough, flashcards, quiz, scenarios, and glossary
- `src/lib/hashing.ts` - MD5, SHA-1, SHA-256, bcrypt, Argon2id, and salt helpers
- `src/components/hashing-playground.tsx` - interactive hashing, history, and benchmarks
- `src/components/salt-simulator.tsx` - same input with two salts
- `src/components/rainbow-table-demo.tsx` - MD5 lookup demo
- `src/components/attack-estimator.tsx` - dictionary, brute force, and table-size estimates
- `src/components/knowledge-check.tsx` - scored quiz with explanations

## Contributing

Contributions are welcome.

You can help by:

- reporting bugs with steps, screenshots, and browser details
- tightening lab copy, quiz questions, or estimator defaults
- improving accessibility, keyboard flow, or mobile layout
- sending focused pull requests with a short description of the change

If you are making a larger change, open an issue first so the direction stays aligned with the teaching labs.

## License

This repository does not currently include a license file.
