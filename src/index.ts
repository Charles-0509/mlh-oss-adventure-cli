#!/usr/bin/env node
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import {
  applyChoice,
  createInitialState,
  getCurrentScene,
  isGameOver,
  type GameState,
} from "./engine.ts";

const COLORS = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  magenta: "\x1b[35m",
  dim: "\x1b[2m",
};

function renderHeader(): void {
  console.log(`${COLORS.cyan}${COLORS.bold}`);
  console.log("==================================================");
  console.log("   OPEN SOURCE QUEST — Choose Your Own Adventure  ");
  console.log("      MLH Global Hack Week: Open Source Week      ");
  console.log("==================================================");
  console.log(COLORS.reset);
}

function renderScene(state: GameState): void {
  const scene = getCurrentScene(state);
  console.log(`\n${COLORS.bold}${COLORS.magenta}▶ ${scene.title}${COLORS.reset}`);
  console.log(`${scene.narrative}\n`);

  if (scene.choices) {
    scene.choices.forEach((choice, idx) => {
      console.log(`  ${COLORS.yellow}[${idx + 1}]${COLORS.reset} ${choice.label}`);
    });
  } else {
    console.log(`${COLORS.green}${COLORS.bold}=== Adventure Complete (${scene.ending?.toUpperCase()}) ===${COLORS.reset}`);
    console.log(`Final Score : ${COLORS.bold}${state.score} pts${COLORS.reset}`);
    console.log(
      `Badges      : ${
        state.badges.length > 0 ? state.badges.join(", ") : "None"
      }`
    );
    console.log(`Path Taken  : ${state.history.join(" -> ")}\n`);
  }
}

async function runDemo(): Promise<void> {
  renderHeader();
  console.log(`${COLORS.dim}[Demo Mode: Replaying optimal open-source path]${COLORS.reset}`);
  let state = createInitialState();
  const scriptedChoices = [0, 0, 0];

  for (const choiceIdx of scriptedChoices) {
    renderScene(state);
    const scene = getCurrentScene(state);
    const picked = scene.choices?.[choiceIdx];
    console.log(`\n${COLORS.cyan}> Selected [${choiceIdx + 1}]: ${picked?.label}${COLORS.reset}`);
    state = applyChoice(state, choiceIdx);
  }
  renderScene(state);
}

async function runInteractive(): Promise<void> {
  renderHeader();
  const rl = createInterface({ input, output });
  let state = createInitialState();

  try {
    while (!isGameOver(state)) {
      renderScene(state);
      const scene = getCurrentScene(state);
      const max = scene.choices?.length ?? 0;
      const answer = await rl.question(`\nChoose an option (1-${max}, or q to quit): `);
      const trimmed = answer.trim().toLowerCase();
      if (trimmed === "q" || trimmed === "quit") {
        console.log("\nThanks for playing Open Source Quest!");
        return;
      }
      const parsed = Number.parseInt(trimmed, 10);
      if (Number.isNaN(parsed) || parsed < 1 || parsed > max) {
        console.log(`${COLORS.yellow}Please enter a number between 1 and ${max}.${COLORS.reset}`);
        continue;
      }
      state = applyChoice(state, parsed - 1);
    }
    renderScene(state);
  } finally {
    rl.close();
  }
}

if (process.argv.includes("--demo")) {
  await runDemo();
} else {
  await runInteractive();
}
