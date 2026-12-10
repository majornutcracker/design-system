// Conventional Commits. Types match the Majornutcracker convention (mn-core),
// plus `revert`, which CONTRIBUTING.md lists. Release branches still commit with
// `chore(<scope>): bump to <version>` (see docs/branching.md).
module.exports = {
  extends: ["@commitlint/config-conventional"],
  // Dependabot release notes have long lines.
  ignores: [(message) => message.includes("Signed-off-by: dependabot[bot]")],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "docs",
        "style",
        "refactor",
        "perf",
        "test",
        "chore",
        "build",
        "ci",
        "bump",
        "revert",
      ],
    ],
    // Lowercase subjects.
    "subject-case": [
      2,
      "never",
      ["sentence-case", "start-case", "pascal-case", "upper-case"],
    ],
  },
};
