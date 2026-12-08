export interface Choice {
  label: string;
  nextId: string;
  pointsDelta?: number;
  badge?: string;
}

export interface Scene {
  id: string;
  title: string;
  narrative: string;
  choices?: Choice[];
  ending?: "victory" | "learning" | "chaotic";
}

export const SCENES: Record<string, Scene> = {
  start: {
    id: "start",
    title: "Friday Night — Global Hack Week Kickoff",
    narrative:
      "You open GitHub during MLH Global Hack Week: Open Source Week. A popular TypeScript CLI tool has an issue tagged `good first issue`: 'Fix broken JSON export when filenames contain spaces.'",
    choices: [
      {
        label: "Read CONTRIBUTING.md and set up a local branch first",
        nextId: "branch_clean",
        pointsDelta: 20,
        badge: "Good Citizen",
      },
      {
        label: "Jump straight into editing main without reading docs",
        nextId: "yolo_main",
        pointsDelta: -5,
      },
    ],
  },
  branch_clean: {
    id: "branch_clean",
    title: "Clean Local Setup",
    narrative:
      "You fork the repo, create `fix/spaces-in-filenames`, and run `npm test`. All 14 existing tests pass. You locate the bug in `src/exporter.ts` where unescaped quotes break the output path.",
    choices: [
      {
        label: "Write a failing regression test first, then fix the escaping bug",
        nextId: "tdd_fix",
        pointsDelta: 30,
        badge: "Test Driven",
      },
      {
        label: "Patch the bug quickly without adding a new test",
        nextId: "quick_patch",
        pointsDelta: 10,
      },
    ],
  },
  yolo_main: {
    id: "yolo_main",
    title: "Merge Conflict Mayhem",
    narrative:
      "While you edit `main` directly, two other contributors land PRs upstream. Your push is rejected and git shows a wall of conflict markers.",
    choices: [
      {
        label: "Create a proper feature branch, rebase cleanly, and add a test",
        nextId: "tdd_fix",
        pointsDelta: 20,
        badge: "Conflict Resolver",
      },
      {
        label: "Force push and hope nobody notices",
        nextId: "ending_chaotic",
        pointsDelta: -20,
      },
    ],
  },
  tdd_fix: {
    id: "tdd_fix",
    title: "PR Review from Maintainer",
    narrative:
      "CI turns green! A maintainer reviews your Pull Request within an hour and leaves one constructive suggestion: 'Great test coverage! Could you also document the filename edge case in README.md?'",
    choices: [
      {
        label: "Update README.md, push a clear commit, and thank the reviewer",
        nextId: "ending_victory",
        pointsDelta: 40,
        badge: "Open Source Contributor",
      },
      {
        label: "Ask to keep the PR minimal and open a follow-up docs issue",
        nextId: "ending_learning",
        pointsDelta: 25,
        badge: "Thoughtful Collaborator",
      },
    ],
  },
  quick_patch: {
    id: "quick_patch",
    title: "CI Wants Coverage",
    narrative:
      "Your fix works locally, but the repository's GitHub Actions workflow requests a unit test for every bug fix PR.",
    choices: [
      {
        label: "Add a focused unit test for spaced filenames and push",
        nextId: "tdd_fix",
        pointsDelta: 25,
        badge: "CI Whisperer",
      },
      {
        label: "Close the PR for now and study the test suite",
        nextId: "ending_learning",
        pointsDelta: 10,
      },
    ],
  },
  ending_victory: {
    id: "ending_victory",
    title: "Pull Request Merged!",
    narrative:
      "Purple merge icon unlocked! Your fix ships in v1.4.2, the maintainer invites you to join the triage team, and your first Open Source Week contribution is live for thousands of developers.",
    ending: "victory",
  },
  ending_learning: {
    id: "ending_learning",
    title: "Steady Open Source Growth",
    narrative:
      "You leave the repo cleaner than you found it, gain maintainer feedback, and walk away with sharper Git and TypeScript workflow habits for the next hackathon challenge.",
    ending: "learning",
  },
  ending_chaotic: {
    id: "ending_chaotic",
    title: "Protected Branch Saves the Day",
    narrative:
      "GitHub branch protection blocks the force push! Lesson learned: never skip CONTRIBUTING.md—time to reset, open a clean feature branch, and try again.",
    ending: "chaotic",
  },
};
