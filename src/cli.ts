import { migrateProject } from './migrate.ts';
import { checkProject, initProject, syncProject } from './sync.ts';
import { diffProject, explainRule, inspectProject } from './inspect.ts';
import { formatSourceReport } from './check/report.ts';
import type { SourceCheckMode } from './check/types.ts';

const usage = 'Usage: ui-foundation <init|sync|check|migrate|inspect|diff|explain> [--config ui.config.yaml] [--language en|ja (init only)] [--dry-run (sync or migrate)] [--from-output previous/path (sync only)] [--format text|json (check, inspect, diff, explain)] [--require-source-checks (check only)] [--baseline path (check only)]'
  + '\n  init [--split] | migrate (--split | --flatten) [--dry-run]'
  + '\n  inspect overview | inspect <component|token|primitive|profile> <name>'
  + '\n  diff  (compare resolved settings with the last sync)'
  + '\n  explain generated-internal-import';
async function main(args: string[]): Promise<void> {
  if (args.length === 0 || (args.length === 1 && ['--help', '-h'].includes(args[0]))) { console.log(usage); return; }
  const command = args.shift();
  if (!['init', 'sync', 'check', 'migrate', 'inspect', 'diff', 'explain'].includes(command ?? '')) throw new Error(usage);
  const subject = command === 'inspect' || command === 'explain' ? args.shift() : undefined;
  const name = command === 'inspect' && subject !== 'overview' ? args.shift() : undefined;
  let configPath = 'ui.config.yaml';
  let mode: 'split' | 'flatten' | 'init' | undefined;
  let dryRun = false;
  let language: 'en' | 'ja' = 'en';
  let fromOutput: string | undefined;
  let json = false;
  const sourceMode: SourceCheckMode = {};
  const seen = new Set<string>();
  while (args.length) {
    const flag = args.shift()!;
    if (seen.has(flag)) throw new Error(`Duplicate option: ${flag}`);
    seen.add(flag);
    if ((flag === '--split' && (command === 'init' || command === 'migrate')) || (flag === '--flatten' && command === 'migrate')) {
      if (mode) throw new Error('Choose either --split or --flatten.');
      mode = command === 'init' ? 'init' : flag === '--split' ? 'split' : 'flatten';
    } else if (flag === '--config' && command !== 'explain') {
      const value = args.shift();
      if (!value || value.startsWith('--')) throw new Error('--config requires a project-relative YAML path.');
      configPath = value;
    } else if (flag === '--language' && command === 'init') {
      const value = args.shift();
      if (value !== 'en' && value !== 'ja') throw new Error('--language requires en or ja.');
      language = value;
    } else if (flag === '--from-output' && command === 'sync') {
      const value = args.shift();
      if (!value || value.startsWith('--')) throw new Error('--from-output requires a project-relative previous output path.');
      fromOutput = value;
    } else if (flag === '--require-source-checks' && command === 'check') {
      sourceMode.requireSourceChecks = true;
    } else if (flag === '--baseline' && command === 'check') {
      const value = args.shift();
      if (!value || value.startsWith('--')) throw new Error('--baseline requires a project-relative JSON report path.');
      sourceMode.baselinePath = value;
    } else if (flag === '--format' && command !== 'sync' && command !== 'init' && command !== 'migrate') {
      const value = args.shift();
      if (!value || !['text', 'json'].includes(value)) throw new Error('--format requires text or json.');
      json = value === 'json';
    } else if (flag === '--dry-run' && (command === 'sync' || command === 'migrate')) dryRun = true;
    else throw new Error(`Unknown option: ${flag}\n${usage}`);
  }
  const options = { root: process.cwd(), configPath };
  if (mode || command === 'migrate') {
    if (!mode) throw new Error('migrate requires --split or --flatten.');
    const changes = await migrateProject({ ...options, mode, dryRun, language });
    for (const change of changes) console.log(`${change.kind}: ${change.path}`);
    console.log(!changes.length ? 'Already in the requested format.' : dryRun ? 'Dry run: no files written.' : 'Configuration verified and saved.');
    if (mode === 'flatten' && changes.length) console.log('Former sources are preserved. Review them before removal.');
  } else if (command === 'inspect' || command === 'diff' || command === 'explain') {
    const result = command === 'inspect' ? await inspectProject(options, subject ?? '', name)
      : command === 'explain' ? explainRule(subject ?? '') : await diffProject(options);
    console.log(JSON.stringify(result, null, json ? undefined : 2));
  } else if (command === 'init') console.log(`Created ${await initProject({ ...options, language })}`);
  else if (command === 'sync') {
    const report = await syncProject({ ...options, dryRun, fromOutput });
    for (const change of report.changes) console.log(`${change.kind}: ${change.path}`);
    console.log(report.changes.length ? (dryRun ? 'Dry run: no files written.' : 'Generated UI foundation synchronized.') : 'Generated UI foundation is current.');
  } else {
    const report = await checkProject({ ...options, ...sourceMode });
    if (json) console.log(JSON.stringify(report));
    else {
      for (const difference of report.differences) console.error(difference);
      if (!report.differences.length) console.log('Configuration and generated files match.');
      for (const line of formatSourceReport(report.source)) console.log(line);
    }
    if (!report.valid) process.exitCode = 1;
  }
}

try { await main(process.argv.slice(2)); }
catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  if (process.argv.some((arg, index, args) => arg === '--format' && args[index + 1] === 'json')) console.log(JSON.stringify({ valid: false, error: message }));
  else console.error(message);
  process.exitCode = 1;
}
