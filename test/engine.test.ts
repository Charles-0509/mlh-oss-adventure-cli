import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  applyChoice,
  createInitialState,
  getCurrentScene,
  isGameOver,
} from "../src/engine.ts";
import { SCENES } from "../src/story.ts";

describe("Open Source Quest engine", () => {
  it("starts at the kickoff scene with 10 points and no badges", () => {
    const state = createInitialState();
    assert.equal(state.currentSceneId, "start");
    assert.equal(state.score, 10);
    assert.deepEqual(state.badges, []);
    assert.equal(isGameOver(state), false);
  });

  it("reaches the victory ending with full score and badges on the optimal path", () => {
    let state = createInitialState();
    state = applyChoice(state, 0); // Read CONTRIBUTING.md
    state = applyChoice(state, 0); // Write regression test first
    state = applyChoice(state, 0); // Update README and thank reviewer

    assert.equal(isGameOver(state), true);
    assert.equal(getCurrentScene(state).ending, "victory");
    assert.equal(state.score, 100);
    assert.deepEqual(state.badges, [
      "Good Citizen",
      "Test Driven",
      "Open Source Contributor",
    ]);
  });

  it("reaches the chaotic ending when force-pushing to main", () => {
    let state = createInitialState();
    state = applyChoice(state, 1); // Edit main directly
    state = applyChoice(state, 1); // Force push
    assert.equal(isGameOver(state), true);
    assert.equal(getCurrentScene(state).ending, "chaotic");
    assert.equal(state.score, 0);
  });

  it("validates every choice links to an existing scene", () => {
    for (const scene of Object.values(SCENES)) {
      for (const choice of scene.choices ?? []) {
        assert.ok(
          SCENES[choice.nextId],
          `Scene "${scene.id}" links to missing scene "${choice.nextId}"`
        );
      }
    }
  });
});
