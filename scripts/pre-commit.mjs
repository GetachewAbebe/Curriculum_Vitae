// Pre-commit checks, so CI doesn't fail on things a quick local check catches:
//   1. new source files that aren't staged (the commit would import a missing file)
//   2. formatting: staged files are formatted with Prettier and re-staged
//   3. type check and unit tests
import { execFileSync } from "node:child_process";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).split("\n").filter(Boolean);
const run = (cmd, args) => execFileSync(cmd, args, { stdio: "inherit" });
const fail = (msg) => {
  console.error(`\n✖ ${msg}\n  (Skip once with: git commit --no-verify)\n`);
  process.exit(1);
};

// 1. Untracked source files
const untracked = git("ls-files", "--others", "--exclude-standard", "--", "src", "e2e", "scripts", "public");
if (untracked.length) {
  fail(
    `These new files are not staged, so CI would build without them:\n${untracked
      .map((f) => `    ${f}`)
      .join("\n")}\n  Stage them (git add, or "Stage All Changes" in VS Code) or delete them.`,
  );
}

// 2. Formatting
const FORMATTED = /\.(tsx?|jsx?|mjs|css|html|json|md|ya?ml)$/;
const staged = git("diff", "--cached", "--name-only", "--diff-filter=ACMR").filter((f) => FORMATTED.test(f));
if (staged.length) {
  const partly = new Set(git("diff", "--name-only")); // also has unstaged edits: don't re-stage those
  const whole = staged.filter((f) => !partly.has(f));
  if (whole.length) {
    run("npx", ["prettier", "--write", "--log-level=warn", "--ignore-unknown", ...whole]);
    run("git", ["add", "--", ...whole]);
  }
  const rest = staged.filter((f) => partly.has(f));
  if (rest.length) {
    try {
      run("npx", ["prettier", "--check", "--log-level=warn", "--ignore-unknown", ...rest]);
    } catch {
      fail("Run `npm run format`, stage the result, and commit again.");
    }
  }
}

// 3. Type check and unit tests
try {
  run("npx", ["tsc"]);
  run("npx", ["vitest", "run", "--silent"]);
} catch {
  fail("Fix the type errors or failing tests above, then commit again.");
}
