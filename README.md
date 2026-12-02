# Hash & Crack

Interactive Next.js app for learning cryptographic hashing, salting, rainbow tables, and attack modeling through hands-on labs.

## Features
- **Hashing Playground**: MD5, SHA-1, SHA-256, bcrypt, and Argon2id with cost controls
- **Salt Simulator**: Compare hashed passwords with and without salts
- **Rainbow Table Demo**: Visualize precomputed hash lookups
- **Attack Estimator**: Dictionary vs brute force search space comparisons
- **Learning Path**: Guided tutorials, glossary, and knowledge checks

## Quick Start
```bash
npm install && npm run dev
```
Open [http://localhost:9002](http://localhost:9002)

## Tech Stack
Next.js 15 · React 19 · TypeScript · Tailwind CSS · Radix UI

## Key Files
- [src/app/hashing/page.tsx](src/app/hashing/page.tsx) - Hashing lab
- [src/app/attack/page.tsx](src/app/attack/page.tsx) - Attack lab
- [src/lib/hashing.ts](src/lib/hashing.ts) - Hashing utilities

## Deployment
Works out-of-the-box on Vercel or Firebase App Hosting.
