#!/usr/bin/env node
// Fails when the quality manual says something about this repository that is not true.
//
//   node scripts/qa/check-quality-manual.mjs [path/to/QUALITY_MANUAL.md]
//   node scripts/qa/check-quality-manual.mjs --self-test
//
// It proves four things about every part under "## The parts":
//   1. the part has every field a person needs to improve it;
//   2. every repository path and npm script it names exists;
//   3. every command in a "Blocks the merge" group is run by a pull request job that can fail it, every command in
//      a "Runs after the merge" group is run when `main` moves, and no "Run by hand" command is run by either.
//      A test file counts through `npm test`, so a group that names one must name that too;
//   4. a part with no check says "None yet", with what the check should be.
// A job or step with an `if:` it does not recognise counts as not run on a pull request, so a claim about it fails.
// It does not judge quality, it cannot tell whether GitHub refuses a red merge, and it does not check that the
// sentence beside a command describes it. A reader still checks those.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const FIELDS = ['Bar', 'Good', 'Bad', 'Check', 'Judge', 'Last result', 'Raise it', 'Stop when'];
const STATES = ['Blocks the merge:', 'Runs after the merge:', 'Run by hand:', 'None yet:'];
const HOMES = ['docs/QUALITY_MANUAL.md', 'docs/current/quality-manual.md', 'project-documentation/08_QUALITY_MANUAL.md', 'project-documentation/QUALITY_MANUAL.md',
  'docs-internal/QUALITY_MANUAL.md', 'QUALITY_MANUAL.md'];

const ticks = (text) => [...text.matchAll(/`([^`\n]+)`/g)].map((m) => m[1].trim());

function scriptsOf(root) {
  const file = join(root, 'package.json');
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).scripts ?? {} : {};
}

// Every command in a string: `npm test`, `npm run name`, `node path`. Each stands alone, so qa:kits is not qa:kits:production.
const commandsIn = (text) => [...text.matchAll(/\bnpm (?:(?:run|run-script) )?(?:-s |--silent )?([a-zA-Z][\w:.-]*)|\bnode ((?:--[\w-]+ )*[\w./-]+\.\w+)/g)]
  .map(([, script, file]) => (file ? `node ${file.replace(/--[\w-]+ /g, '')}` : `npm ${script}`));

// Those commands, and every command inside the npm scripts they call, so a check inside `npm run verify` is found.
function expand(text, scripts) {
  const seen = new Set();
  const queue = commandsIn(text);
  while (queue.length) {
    const command = queue.pop();
    if (seen.has(command)) continue;
    seen.add(command);
    if (command.startsWith('npm ')) queue.push(...commandsIn(scripts[command.slice(4)] ?? ''));
  }
  return seen;
}

const value = (block, name) => block.match(new RegExp(`^\\s*(?:- )?${name}:[ \\t]*(.*)$`, 'm'))?.[1].trim();
const condition = (block) => (value(block, 'if') ?? '').replace(/^\$\{\{\s*|\s*\}\}$/g, '').trim();
const ALWAYS = ['', 'always()', '!cancelled()', 'success()'];
const RUNS = {
  // Only a condition known to hold on a pull request, and only a failure that counts, can block a merge.
  pull: (block) => [...ALWAYS, "github.event_name == 'pull_request'"].includes(condition(block)) && [undefined, 'false'].includes(value(block, 'continue-on-error')),
  main: (block) => condition(block) !== 'false' && !/event_name == '(?!push')|ref != 'refs\/heads\/main'/.test(condition(block)),
};

/** The shell a workflow runs for an event: its live jobs, their live steps, and only what follows `run:`. */
function shell(text, runs) {
  const body = text.split(/^jobs:\s*$/m)[1] ?? '';
  const jobs = new Map(body.split(/^(?= {2}[\w-]+:\s*$)/m).slice(body.startsWith('  ') ? 0 : 1).map((job) => {
    const [head, steps = ''] = job.split(/^ {4}steps:\s*$/m);
    return [job.trim().split(':')[0], { head, steps: steps.split(/^(?= {6}- )/m) }];
  }));
  const needs = ({ head }) => head.match(/^ {4}needs:([\s\S]*?)(?=^ {4}\w|(?![\s\S]))/m)?.[1].match(/[\w-]*\w/g) ?? [];
  const live = new Set([...jobs].filter(([, { head }]) => runs(head)).map(([name]) => name));
  // A job that waits for one that never ran is skipped too.
  for (let size = -1; size !== live.size;) {
    size = live.size;
    for (const name of live) if (needs(jobs.get(name)).some((other) => !live.has(other))) live.delete(name);
  }
  return [...live].flatMap((name) => jobs.get(name).steps).filter(runs)
    .map((step) => step.match(/^( *)(?:- )?run:[ \t]*(.*(?:\n(?:\1 +.*|[ \t]*(?=\n|$)))*)/m)?.[2] ?? '').join('\n');
}

function workflows(root, scripts) {
  const dir = join(root, '.github/workflows');
  const files = !existsSync(dir) ? [] : readdirSync(dir).filter((f) => /\.ya?ml$/.test(f))
    // Comments are not commands: a check named only in a comment does not run.
    .map((f) => readFileSync(join(dir, f), 'utf8').replace(/\r\n/g, '\n').replace(/^\s*#.*\n/gm, ''));
  const starts = (text) => text.match(/^["']?on["']?:([\s\S]*?)(?=^[a-z]|(?![\s\S]))/m)?.[1] ?? '';
  // A path filter would let some pull requests past, so a workflow that has one proves nothing here.
  const onPull = files.filter((t) => /\bpull_request\b/.test(starts(t)) && !/\bpaths(?:-ignore)?:/.test(starts(t)));
  const onMain = files.filter((t) => /\bpush\b/.test(starts(t)) && !/\bbranches:(?![^\n]*\bmain\b)[^\n]*\S/.test(starts(t)));
  const all = (list, runs) => expand(list.map((t) => shell(t, runs)).join('\n'), scripts);
  return { pull: all(onPull, RUNS.pull), main: all(onMain, RUNS.main) };
}

const isPath = (t) => /^[\w.@-]+(?:\/[\w.@\[\]-]+)+\/?$/.test(t) && !/^(?:https?:|krishanraja\/|origin\/)/.test(t);

export function check(root, rel) {
  const problems = [];
  const file = join(root, rel);
  if (!existsSync(file)) return [`${rel}: there is no quality manual here`];
  const body = readFileSync(file, 'utf8');
  const scripts = scriptsOf(root);
  const flows = workflows(root, scripts);

  for (const token of new Set(ticks(body))) {
    const run = token.match(/^npm run ([\w:.-]+)/);
    if (run && !scripts[run[1]]) problems.push(`names \`${token}\`, but package.json has no script "${run[1]}"`);
    if (isPath(token) && !existsSync(join(root, token))) problems.push(`names \`${token}\`, which does not exist`);
  }
  for (const m of body.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)) {
    if (/^[a-z]+:/i.test(m[1])) continue;
    if (!existsSync(resolve(dirname(file), decodeURIComponent(m[1])))) problems.push(`links to ${m[1]}, which does not exist`);
  }

  const start = body.search(/^## The parts\s*$/m);
  if (start < 0) return [...problems, 'has no "## The parts" section'];
  const rest = body.slice(start).replace(/^## The parts\s*$/m, '');
  const end = rest.search(/^## /m);
  const parts = (end < 0 ? rest : rest.slice(0, end)).split(/^### /m).slice(1);
  if (!parts.length) problems.push('lists no parts');
  for (const part of parts) {
    const name = part.split('\n', 1)[0].trim();
    const field = (label) => part.match(new RegExp(`^- \\*\\*${label}\\.\\*\\*\\s*([\\s\\S]*?)(?=^- \\*\\*|(?![\\s\\S]))`, 'm'))?.[1].trim();
    for (const label of FIELDS) if (!field(label)) problems.push(`"${name}" has no ${label}`);
    const text = field('Check');
    if (!text) continue;
    const state = STATES.find((s) => text.startsWith(s));
    if (!state) { problems.push(`"${name}": Check must start with one of: ${STATES.join(' ')}`); continue; }
    if (state === 'None yet:') continue;
    // An entry may hold several groups, each opened by its own label. Every one of them is a claim.
    const groups = text.split(new RegExp(`(${STATES.join('|')})`)).slice(1);
    for (let i = 0; i < groups.length; i += 2) {
      const label = groups[i];
      if (label === 'None yet:') continue;
      const named = ticks(groups[i + 1]);
      const commands = named.filter((t) => /^(?:npm|node) /.test(t));
      const says = `"${name}": says "${label.slice(0, -1).toLowerCase()}"`;
      if (!commands.length) { problems.push(`${says} and names no command`); continue; }
      const ran = (where) => (t) => commandsIn(t).every((command) => where.has(command));
      if (label === 'Run by hand:') {
        for (const t of commands) if (ran(flows.pull)(t) || ran(flows.main)(t)) problems.push(`${says}, but a workflow runs \`${t}\``);
        continue;
      }
      const where = label === 'Blocks the merge:' ? flows.pull : flows.main;
      for (const t of commands) if (!commandsIn(t).length || !ran(where)(t)) problems.push(`${says}, but no such workflow runs \`${t}\``);
      for (const t of named) if (/^[\w./-]+\.test\.\w+$/.test(t) && !commands.includes('npm test')) problems.push(`${says} for \`${t}\` without \`npm test\`, which runs it`);
    }
  }
  return problems.map((p) => (p.startsWith(rel) ? p : `${rel}: ${p}`));
}

function selfTest() {
  const good = ['# Manual', '', '## The parts', '', '### The page', '', '- **Bar.** Readable.', '- **Good.** One.', '- **Bad.** Two.',
    '- **Check.** Blocks the merge: `npm run qa:page`.', '- **Judge.** A reader.', '- **Last result.** Not run.', '- **Raise it.** Fix the worst.',
    '- **Stop when.** It passes twice.', '', '## After', ''].join('\n');
  const flow = 'on:\n  pull_request:\n  push:\n    branches: [main]\njobs:\n  a:\n    steps:\n      - run: npm run verify\n';
  // One file that runs a job on pull requests and another only on main, as this repository's does.
  const split = `${flow}  b:\n    needs: a\n    if: github.ref == 'refs/heads/main'\n    steps:\n      - name: Slow\n        run: |\n          npm run slow\n  c:\n    needs: [a, b]\n    steps:\n      - run: npm run other\n`;
  const claim = (text) => good.replace('Blocks the merge: `npm run qa:page`.', text);
  const cases = [
    ['a true manual', good, flow, null],
    ['a missing field', good.replace('- **Bad.** Two.\n', ''), flow, 'has no Bad'],
    ['a blocking claim nothing runs', good, flow.replace('npm run verify', 'npm run other'), 'no such workflow runs'],
    ['a blocking claim that runs only on main', good, flow.replace('  pull_request:\n', ''), 'no such workflow runs'],
    ['a check named only in a comment', good, flow.replace('- run: npm run verify', '- run: npm run other\n      # npm run verify'), 'no such workflow runs'],
    ['a script that does not exist', good.replace('qa:page', 'qa:gone'), flow, 'has no script "qa:gone"'],
    ['a file that does not exist', good.replace('Readable.', 'See `src/gone.ts`.'), flow, 'does not exist'],
    ['a vague check', good.replace('Blocks the merge: `npm run qa:page`', 'We look at it'), flow, 'Check must start with'],
    ['a true manual with every kind of claim', claim('Blocks the merge: `npm run qa:page`. Runs after the merge: `npm run slow` and `node slow.mjs`. Run by hand: `npm run qa:page:live`.'), split, null],
    ['a blocking claim for a job that runs only on main', claim('Blocks the merge: `npm run slow`.'), split, 'no such workflow runs `npm run slow`'],
    ['a blocking claim for a job that waits on one', claim('Blocks the merge: `npm run other`.'), split, 'no such workflow runs `npm run other`'],
    ['a blocking claim for a step that runs only on main', good, flow.replace('- run:', "- if: github.ref == 'refs/heads/main'\n        run:"), 'no such workflow runs'],
    ['a blocking claim for a step allowed to fail', good, flow.replace('- run:', '- continue-on-error: true\n        run:'), 'no such workflow runs'],
    ['a blocking claim for a workflow only some files start', good, flow.replace('pull_request:', 'pull_request:\n    paths: [docs/**]'), 'no such workflow runs'],
    ['one false command beside a true one', claim('Blocks the merge: `npm run qa:page` and `npm run slow`.'), split, 'no such workflow runs `npm run slow`'],
    ['a second, false blocking claim', claim('Blocks the merge: `npm run qa:page`. Blocks the merge: `npm run qa:page:live`.'), split, 'no such workflow runs `npm run qa:page:live`'],
    ['a longer script name that starts the same', claim('Blocks the merge: `npm run qa:page:live`.'), flow, 'no such workflow runs'],
    ['a false claim after the merge', claim('Runs after the merge: `npm run qa:page:live`.'), split, 'no such workflow runs'],
    ['a by-hand check that a workflow runs', claim('Run by hand: `npm run slow`.'), split, 'but a workflow runs `npm run slow`'],
    ['a test file named without the command that runs it', claim('Blocks the merge: `npm run qa:page` and `docs/a.test.ts`.'), flow, 'without `npm test`'],
    ['no parts', '# Manual\n\n## The parts\n', flow, 'lists no parts'],
  ];
  let failed = 0;
  for (const [name, manual, workflow, want] of cases) {
    const root = mkdtempSync(join(tmpdir(), 'quality-manual-'));
    try {
      mkdirSync(join(root, '.github/workflows'), { recursive: true });
      mkdirSync(join(root, 'docs'));
      writeFileSync(join(root, 'docs/a.test.ts'), '');
      writeFileSync(join(root, 'package.json'), JSON.stringify({ scripts: { verify: 'npm run qa:page', 'qa:page': 'node page.mjs', 'qa:page:live': 'node live.mjs', slow: 'node slow.mjs', other: 'node other.mjs' } }));
      writeFileSync(join(root, '.github/workflows/ci.yml'), workflow);
      writeFileSync(join(root, 'docs/QUALITY_MANUAL.md'), manual);
      const found = check(root, 'docs/QUALITY_MANUAL.md');
      const ok = want === null ? found.length === 0 : found.some((p) => p.includes(want));
      if (!ok) { failed += 1; console.error(`FAIL ${name}: wanted ${want ?? 'no problem'}, got ${JSON.stringify(found)}`); }
    } finally { rmSync(root, { recursive: true, force: true }); }
  }
  console.log(`${cases.length - failed} of ${cases.length} self-test cases passed`);
  return failed;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
  if (process.argv.includes('--self-test')) process.exit(selfTest() ? 1 : 0);
  const rel = process.argv[2] ?? HOMES.find((h) => existsSync(join(root, h))) ?? HOMES[0];
  const problems = check(root, rel);
  for (const p of problems) console.error(p);
  if (problems.length) process.exit(1);
  console.log(`${rel}: every part is complete, every path and script it names exists, and every check runs when it says`);
}
