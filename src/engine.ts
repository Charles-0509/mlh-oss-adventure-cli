import { SCENES, type Scene } from "./story.ts";

export interface GameState {
  currentSceneId: string;
  score: number;
  badges: string[];
  history: string[];
}

export function createInitialState(): GameState {
  return {
    currentSceneId: "start",
    score: 10,
    badges: [],
    history: ["start"],
  };
}

export function getCurrentScene(state: GameState): Scene {
  const scene = SCENES[state.currentSceneId];
  if (!scene) {
    throw new Error(`Unknown scene id: ${state.currentSceneId}`);
  }
  return scene;
}

export function isGameOver(state: GameState): boolean {
  return Boolean(getCurrentScene(state).ending);
}

export function applyChoice(state: GameState, choiceIndex: number): GameState {
  const scene = getCurrentScene(state);
  if (!scene.choices || scene.choices.length === 0) {
    throw new Error(`Scene "${scene.id}" has no choices to select.`);
  }
  if (choiceIndex < 0 || choiceIndex >= scene.choices.length) {
    throw new RangeError(
      `Choice index ${choiceIndex} is out of bounds for scene "${scene.id}".`
    );
  }

  const chosen = scene.choices[choiceIndex];
  const nextBadges =
    chosen.badge && !state.badges.includes(chosen.badge)
      ? [...state.badges, chosen.badge]
      : [...state.badges];

  return {
    currentSceneId: chosen.nextId,
    score: Math.max(0, state.score + (chosen.pointsDelta ?? 0)),
    badges: nextBadges,
    history: [...state.history, chosen.nextId],
  };
}
