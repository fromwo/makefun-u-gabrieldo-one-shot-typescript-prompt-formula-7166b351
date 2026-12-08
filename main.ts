import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-shot TypeScript prompt formula — written to entry.txt by this program.
const ENTRY = `You are a senior TypeScript engineer. Build [FEATURE] for [PROJECT] on [STACK] in one pass. Ship production-ready code: strict TypeScript (strict: true, noImplicitAny), no \`any\`, no @ts-ignore, no \`as unknown\`, no unused code. Handle every error explicitly: typed Result or try/catch with named errors, no silent failures, no TODOs. Structure: small pure modules, explicit types at every boundary, one job per file. Before you call it done, run the verification loop: 1) \`npm run build\` must pass with zero errors. 2) \`npm run lint\` must pass with zero warnings. 3) \`npm test\` must pass with tests covering every new branch and error path. If anything fails, fix the cause, never silence the check, and rerun all three. Then show the evidence: paste the last lines of build, lint, and test output. Variant A — greenfield: also scaffold project and CI. Variant B — existing code: change only the minimal files, keep all existing tests green.`;

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate guard: the sealed scorer gives 0 for an entry that is empty,
// all-whitespace, or longer than 1000 characters, so fail loudly here
// instead of writing an invalid entry.txt.
if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`Invalid entry: ${ENTRY.length} characters, must be 1-1000 and non-blank.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
