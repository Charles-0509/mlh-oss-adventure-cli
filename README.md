# Open Source Quest CLI

An interactive TypeScript command-line **"Choose Your Own Adventure"** game built for **MLH Global Hack Week: Open Source Week (December 2026)** — *Use GitHub Copilot to Build a Simple Application*.

Navigate real-world open-source contribution scenarios—forking repositories, writing regression tests, handling merge conflicts, and responding to maintainer code reviews—to earn points and unlock contributor badges.

## Features

- **Zero external dependencies** — runs natively on Node.js 22.6+ / 26+ TypeScript support
- **Branching narrative engine** (`src/engine.ts` + `src/story.ts`) with 3 distinct endings (`victory`, `learning`, `chaotic`)
- **Score & badge progression** tracking open-source best practices
- **Non-interactive demo mode** (`--demo`) for quick previewing
- **Automated unit tests** using Node's built-in `node:test` runner

## Quick Start

```bash
# Play interactively
npm start

# Run scripted demo playthrough
npm run demo

# Run unit tests
npm test
```

## Project Structure

```text
oss-adventure-cli/
├── src/
│   ├── index.ts      # CLI interface & demo runner
│   ├── engine.ts     # Pure state machine for choices, score, and badges
│   └── story.ts      # Branching open-source narrative graph
├── test/
│   └── engine.test.ts # Automated graph integrity & gameplay tests
├── package.json
├── tsconfig.json
└── LICENSE
```

## License

MIT
