import assert from 'node:assert/strict';
import { readFile, lstat, mkdir, mkdtemp, cp, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { readConfigFile, resolveConfig } from '../../src/config.ts';
import { createSourcePolicy } from '../../src/check/policy.ts';
import { checkSources } from '../../src/check/scanner.ts';
import { cropBoundsError, positiveMediaNumber, comparePosition } from '../../templates/angular/media-model.ts';
import { splitterBounds } from '../../templates/angular/layout-model.ts';
import { panelSize } from '../../templates/angular/floating-model.ts';
import { displayInteger } from '../../templates/angular/display-model.ts';
import { parseColor } from '../../templates/angular/choice-model.ts';
import { createTableState, tableConfigurationError } from '../../templates/angular/table-model.ts';

const root = fileURLToPath(new URL('../../', import.meta.url));
const historicalEvidence = resolve(root, 'tests/fixtures/static-checks/warning-disposition');
const evidence = resolve(root, 'tests/fixtures/static-checks/warning-implementation/newphase');
const currentEvidence = resolve(root, 'tests/fixtures/static-checks/seven-candidates/purpose');
const example = await readConfigFile(root, resolve(root, 'examples/ui.config.repository.yaml'));
interface Diagnostic {file:string;line:number;column:number;rule:string;source:string;severity:string}
interface Approval {id:string;origin:'legacy'|'candidate';exception:{file:string;line:number;column:number;rule:string;source:string;reason:string};proof_sha256:Record<string,string>}
interface CurrentAudit {
  sites: Record<string, Diagnostic & {exception: string}>;
  dependencies: Record<string, {prior_sha256:string;current_sha256:string;judgment:string}>;
}
const proof = JSON.parse(await readFile(resolve(currentEvidence, 'purpose-proof-current.json'), 'utf8'));
const approvals: Approval[] = proof.current_purpose_proofs;
const candidates = JSON.parse(await readFile(resolve(evidence, 'candidate-purpose-audit.json'), 'utf8')).records as {id:string; baseline_diagnostic:Diagnostic; match_source:string}[];
const originalCandidates = JSON.parse(await readFile(resolve(evidence,'../baseline-classification.json'),'utf8')).records.filter((x: {bucket:string}) => x.bucket === 'reasoned_exception_candidate') as {id:string; diagnostic:Diagnostic; reason_ja:string}[];
const historicalApprovals: Approval[] = JSON.parse(await readFile(resolve(historicalEvidence, 'approved-exceptions.json'), 'utf8')).records;
const baseline: Diagnostic[] = JSON.parse(await readFile(resolve(historicalEvidence, 'baseline-check.json'), 'utf8')).source.diagnostics;
const historicalSites: Diagnostic[] = JSON.parse(await readFile(resolve(currentEvidence, 'purpose-sites-current.json'), 'utf8')).diagnostics;
const messageAuditBytes = await readFile(resolve(currentEvidence, 'message-migration-reaudit.json'));
const messageAudit: CurrentAudit = JSON.parse(messageAuditBytes.toString('utf8'));
const angularAuditBytes = await readFile(resolve(currentEvidence, 'angular-22-reaudit.json'));
const angularAudit: CurrentAudit & {prior_audit_sha256:string} = JSON.parse(angularAuditBytes.toString('utf8'));
const iconAuditBytes = await readFile(resolve(currentEvidence, 'generated-icon-reaudit.json'));
const iconAudit: CurrentAudit & {prior_audit_sha256:string} = JSON.parse(iconAuditBytes.toString('utf8'));
const layoutAuditBytes = await readFile(resolve(currentEvidence, 'layout-entry-reaudit.json'));
const layoutAudit: Pick<CurrentAudit, 'dependencies'> & {
  prior_audit_sha256: string;
  positions: Record<string, Pick<Diagnostic, 'line' | 'column'>>;
} = JSON.parse(layoutAuditBytes.toString('utf8'));
const formAuditBytes = await readFile(resolve(currentEvidence, 'form-dictionary-reaudit.json'));
const formAudit: {
  prior_audit_sha256: string;
  site: Pick<Diagnostic, 'file' | 'line' | 'column'>;
  dependency: {prior_file: string; prior_sha256: string; current_sha256: string; judgment: string};
} = JSON.parse(formAuditBytes.toString('utf8'));
const actionAppearanceAudit: CurrentAudit & {prior_audit_sha256:string} = JSON.parse(
  await readFile(resolve(currentEvidence, 'action-appearance-reaudit.json'), 'utf8'),
);
const typographyAudit: Pick<CurrentAudit, 'dependencies'> & {
  prior_purpose_audit_sha256: string;
  positions: Record<string, Pick<Diagnostic, 'line' | 'column'>>;
} = JSON.parse(await readFile(resolve(currentEvidence, 'typography-reaudit.json'), 'utf8'));
const formAppearanceAuditBytes = await readFile(resolve(currentEvidence, 'form-appearance-reaudit.json'));
const formAppearanceAudit: CurrentAudit & {prior_audit_sha256: string} =
  JSON.parse(formAppearanceAuditBytes.toString('utf8'));
const anchorAudit: Pick<CurrentAudit, 'dependencies'> & {
  prior_reasoned_audit_sha256: string;
  reasoned_positions: Record<string, Pick<Diagnostic, 'line' | 'column'>>;
} = JSON.parse(await readFile(resolve(root, 'tests/fixtures/static-checks/warning-followup/anchor-navigation-reaudit.json'), 'utf8'));
const entryAuditBytes = await readFile(resolve(currentEvidence, 'public-entries-reaudit.json'));
const entryAudit: Pick<typeof formAudit, 'site' | 'dependency'> & Pick<CurrentAudit, 'dependencies'> =
  JSON.parse(entryAuditBytes.toString('utf8'));
const timeChartAudit: Pick<CurrentAudit, 'dependencies'> & {prior_audit_sha256: string} =
  JSON.parse(await readFile(resolve(currentEvidence, 'chart-time-reaudit.json'), 'utf8'));
const {reasoned: compositionAudit}: {reasoned: Pick<CurrentAudit, 'dependencies'> & {
  prior_audit_sha256: string;
  sites: Record<string, Pick<Diagnostic, 'line' | 'column'> & Partial<Pick<Diagnostic, 'source'>>>;
}} =
  JSON.parse(await readFile(resolve(root, 'tests/fixtures/static-checks/warning-followup/component-composition-reaudit.json'), 'utf8'));
const interactionAudit: Pick<CurrentAudit, 'dependencies'> =
  JSON.parse(await readFile(resolve(currentEvidence, 'interaction-reaudit.json'), 'utf8'));
const drawingAudit: Pick<CurrentAudit, 'dependencies'> =
  JSON.parse(await readFile(resolve(currentEvidence, 'drawing-reaudit.json'), 'utf8'));
const codeCopyAudit: Pick<CurrentAudit, 'dependencies'> = JSON.parse(
  await readFile(resolve(root, 'tests/fixtures/static-checks/warning-followup/code-copy-reaudit.json'), 'utf8'),
);
const fixtureImports: Pick<CurrentAudit, 'dependencies'> & {lines: Record<string, number>} = JSON.parse(
  await readFile(resolve(root, 'tests/fixtures/static-checks/warning-followup/fixture-imports-reaudit.json'), 'utf8'),
);
const catalogSpacingAudit: Pick<CurrentAudit, 'dependencies'> = JSON.parse(
  await readFile(resolve(root, 'tests/fixtures/static-checks/warning-followup/catalog-spacing-reaudit.json'), 'utf8'),
);
const {reasoned: observatoryAudit}: {reasoned: Pick<CurrentAudit, 'dependencies'>} = JSON.parse(
  await readFile(resolve(root, 'tests/fixtures/static-checks/warning-followup/observatory-reaudit.json'), 'utf8'),
);
// 09ee596c removed both the diagram renderer and its three position/zoom exceptions.
// Keep the frozen purpose evidence, but never transfer those permissions to the new surface.
const retiredDiagram = 'templates/angular/diagram.ts';
const retiredIds = ['R043', 'R044', 'R047'];
const relocations = new Map<string, Pick<typeof formAudit, 'site' | 'dependency'>>([
  ['D146', formAudit], ['R048', entryAudit],
]);
const currentSites = {...messageAudit.sites, ...angularAudit.sites, ...iconAudit.sites};
for (const [id, {line, column}] of Object.entries({...layoutAudit.positions, ...typographyAudit.positions, ...anchorAudit.reasoned_positions})) {
  assert.ok(currentSites[id], `${id}: missing previously reviewed site`);
  currentSites[id] = {...currentSites[id], line, column};
}
for (const [id, audit] of relocations) currentSites[id] = {...currentSites[id], ...audit.site};
Object.assign(currentSites, actionAppearanceAudit.sites);
for (const [id, site] of Object.entries(formAppearanceAudit.sites)) {
  const priorSite = currentSites[id];
  assert.ok(priorSite, `${id}: missing reviewed site before the form appearance change`);
  for (const key of ['file', 'rule', 'severity', 'exception'] as const) assert.equal(site[key], priorSite[key], id);
  currentSites[id] = site;
}
for (const [id, {line, column, source}] of Object.entries(compositionAudit.sites)) {
  const priorSite = currentSites[id];
  assert.ok(priorSite, `${id}: missing site in preceding review`);
  currentSites[id] = {...priorSite, line, column, source: source ?? priorSite.source};
}
for (const [id, line] of Object.entries(fixtureImports.lines)) {
  assert.ok(currentSites[id], `${id}: missing site before the fixture import change`);
  currentSites[id] = {...currentSites[id], line};
}
const sha256 = (data: Uint8Array) => createHash('sha256').update(data).digest('hex');
function currentProofFile(item: Pick<Approval, 'id'>, path: string): string {
  const audit = relocations.get(item.id);
  return audit && path === audit.dependency.prior_file ? audit.site.file : path;
}
async function validateProofDependencies(item: Pick<Approval, 'id' | 'proof_sha256'>): Promise<void> {
  for (const [file, hash] of Object.entries(item.proof_sha256)) {
    let reviewedHash = hash;
    for (const audit of [messageAudit, angularAudit, iconAudit, layoutAudit, typographyAudit, actionAppearanceAudit, anchorAudit, entryAudit]) {
      const update = audit.dependencies[file];
      if (!update) continue;
      assert.equal(update.prior_sha256, reviewedHash, `${item.id}: re-audit must match the prior proof dependency`);
      assert.ok(update.judgment.trim(), `${item.id}: changed dependency requires a purpose judgment`);
      reviewedHash = update.current_sha256;
    }
    const currentFile = currentProofFile(item, file);
    if (currentFile !== file) {
      const {dependency} = relocations.get(item.id)!;
      assert.equal(dependency.prior_sha256, reviewedHash, `${item.id}: relocation must start from the previous proof`);
      assert.ok(dependency.judgment.trim(), `${item.id}: relocation requires a purpose judgment`);
      reviewedHash = dependency.current_sha256;
    }
    for (const audit of [formAppearanceAudit, compositionAudit, interactionAudit, drawingAudit, codeCopyAudit, fixtureImports, timeChartAudit, catalogSpacingAudit, observatoryAudit]) {
      const update = audit.dependencies[currentFile];
      if (!update) continue;
      assert.equal(update.prior_sha256, reviewedHash, `${item.id}: re-audit must match the prior proof dependency`);
      assert.ok(update.judgment.trim(), `${item.id}: changed dependency requires a purpose judgment`);
      reviewedHash = update.current_sha256;
    }
    if (currentFile === retiredDiagram) {
      assert.ok(retiredIds.includes(item.id), item.id);
      assert.equal(reviewedHash, 'aea4cc3dc3ec76779c9a082441c37eda0ac60f40072475b5bb5b00e5bd79bde1');
      await assert.rejects(lstat(resolve(root, currentFile)), {code:'ENOENT'});
      continue;
    }
    assert.equal(sha256(await readFile(resolve(root, currentFile))), reviewedHash,
      `${item.id}: producer/helper changed; re-audit its purpose before refreshing this proof`);
  }
}

function validateAdmittedSite(config: typeof example, id: string, original: {
  file: string; rule: string; source: string; reason: string; line?: number; column?: number;
}, severity: 'warning' | 'error') {
  const site = currentSites[id];
  assert.ok(site, `${id}: current checker evidence required`);
  const file = currentProofFile({id}, original.file);
  assert.equal(site.file, file);
  assert.equal(site.rule, original.rule);
  assert.equal(site.severity, severity, `${id}: the re-audit cannot change the admitted severity`);
  assert.ok(site.source.includes(original.source), `${id}: retain the same matching source`);
  assert.equal(site.exception, original.reason, `${id}: retain the original purpose`);
  assert.equal(config.checks!.exceptions.filter(x => x.file === file && x.rule === original.rule
    && x.source === original.source && x.reason === original.reason
    && x.line === (original.line === undefined ? undefined : site.line)
    && x.column === (original.column === undefined ? undefined : site.column)).length, 1, id);
}

test('project exceptions retain one-site scope, legacy purposes and separately reviewed candidate IDs', async () => {
  const config = structuredClone(example);
  assert.equal(sha256(formAuditBytes), typographyAudit.prior_purpose_audit_sha256, 'historical form dictionary audit changed for Typography');
  assert.equal(sha256(formAuditBytes), actionAppearanceAudit.prior_audit_sha256, 'historical form dictionary audit changed');
  assert.equal(sha256(formAuditBytes), formAppearanceAudit.prior_audit_sha256, 'historical form dictionary audit changed');
  assert.equal(sha256(formAppearanceAuditBytes), compositionAudit.prior_audit_sha256, 'prior form appearance audit changed');
  assert.equal(sha256(entryAuditBytes), timeChartAudit.prior_audit_sha256, 'prior chart entry audit changed');
  assert.deepEqual(Object.keys(timeChartAudit.dependencies), ['templates/angular/chart.ts']);
  assert.deepEqual(Object.keys(catalogSpacingAudit.dependencies).sort(), [
    'templates/angular/mega-menu.ts', 'templates/angular/scheduler-view.ts', 'tests/fixture-app/table-catalog.ts',
  ]);
  assert.deepEqual(Object.keys(observatoryAudit.dependencies).sort(), [
    'templates/angular/display.ts', 'templates/angular/selection-input.ts', 'tests/fixture-app/table-catalog.ts',
  ]);
  assert.equal(sha256(layoutAuditBytes), formAudit.prior_audit_sha256, 'historical layout entry audit changed');
  assert.equal(sha256(iconAuditBytes), layoutAudit.prior_audit_sha256, 'historical generated-icon audit changed');
  assert.equal(sha256(angularAuditBytes), iconAudit.prior_audit_sha256, 'historical Angular 22 audit changed');
  assert.equal(sha256(messageAuditBytes), angularAudit.prior_audit_sha256, 'historical message-migration audit changed');
  assert.equal(sha256(messageAuditBytes), anchorAudit.prior_reasoned_audit_sha256, 'historical AnchorNavigation sites changed');
  assert.equal(new Set(approvals.map(item => item.id)).size, approvals.length);
  assert.equal(approvals.filter(item => item.origin === 'legacy').length, 32);
  assert.deepEqual(approvals.filter(item => item.exception.file === retiredDiagram).map(item => item.id).sort(), retiredIds);
  assert.ok(!config.checks!.exceptions.some(e => e.file === retiredDiagram ||
    retiredIds.some(id => e.reason.startsWith(`[${id}]`))), 'removed diagram exceptions must stay absent');
  assert.equal(proof.candidate_decisions.length, 32);
  assert.deepEqual(new Set(candidates.map(x=>x.id)),new Set(originalCandidates.map(x=>x.id)));
  for (const candidate of candidates) {
    const original = originalCandidates.find(x=>x.id===candidate.id)!;
    assert.deepEqual(candidate.baseline_diagnostic,original.diagnostic, `${candidate.id}: immutable baseline site`);
    assert.ok(original.diagnostic.source.includes(candidate.match_source), `${candidate.id}: narrow matcher must name the reviewed source`);
  }
  assert.equal(sha256(await readFile(resolve(root,proof.source_report))),proof.source_report_sha256, 'frozen current diagnostic report changed');
  assert.deepEqual(new Set(proof.candidate_decisions.map((item: {id:string}) => item.id)), new Set(candidates.map(item => item.id)));
  for (const item of approvals) {
    const e = item.exception;
    assert.equal(e.rule, 'unresolved');
    assert.ok(e.reason.startsWith(`[${item.id}] `));
    if (item.origin === 'legacy') {
      const original = historicalApprovals.find(x => x.id === item.id)!.exception;
      const matches = baseline.filter(d => d.file === original.file && d.line === original.line && d.column === original.column && d.rule === original.rule && d.source.includes(original.source));
      assert.equal(matches.length, 1, item.id);
      assert.equal(matches[0].severity, 'warning');
      for (const key of ['file', 'rule', 'source', 'reason'] as const) assert.equal(e[key], original[key], `${item.id}: legacy purpose may not be silently broadened`);
    } else {
      const candidate = candidates.find(x => x.id === item.id)!;
      assert.ok(candidate, `${item.id}: not a reviewed E32 candidate`);
      assert.equal(e.file, candidate.baseline_diagnostic.file);
      assert.equal(e.source, candidate.match_source);
      assert.equal(e.line, candidate.baseline_diagnostic.line);
      assert.equal(e.column, candidate.baseline_diagnostic.column);
      const original = originalCandidates.find(x=>x.id===item.id)!;
      assert.equal(e.reason, `[${item.id}] ${original.reason_ja} 用途限定の例外であり、実寸法・描画・操作全体の合格を示さない。`);
      assert.equal(proof.candidate_decisions.find((x: {id:string}) => x.id === item.id).disposition, 'reasoned_exception');
    }
    const matches = historicalSites.filter(d => d.file === e.file && d.line === e.line && d.column === e.column && d.rule === e.rule && d.source.includes(e.source));
    assert.equal(matches.length, 1, `${item.id}: frozen reviewed source site`);
    assert.equal(matches[0].severity, 'warning', `${item.id}: a purpose may not suppress a literal error`);
    if (e.file !== retiredDiagram) validateAdmittedSite(config, item.id, e, 'warning');
    await validateProofDependencies(item);
  }
  for (const decision of proof.candidate_decisions.filter((x: {disposition:string}) => x.disposition !== 'reasoned_exception')) {
    assert.ok(!config.checks!.exceptions.some(x => x.reason.startsWith(`[${decision.id}] `)), `${decision.id}: no unnecessary exception`);
  }
});

test('the checker admits only the three reviewed AnchorNavigation offset sites', async () => {
  const input = structuredClone(example);
  const files = Object.keys(anchorAudit.dependencies);
  const ids = Object.keys(anchorAudit.reasoned_positions).sort();
  assert.deepEqual(files, ['templates/angular/anchor-navigation.ts']);
  assert.deepEqual(ids, ['D002', 'D003', 'D005']);
  const reasons = new Set(ids.map(id => currentSites[id].exception));
  const exceptions = input.checks!.exceptions.filter(exception => reasons.has(exception.reason));
  input.checks = {source_roots: files, approved_components: [], exceptions};
  const config = resolveConfig(input);
  const report = await checkSources({root, config, policy: createSourcePolicy(config)});
  assert.equal(report.exceptions.length, ids.length);
  for (const id of ids) {
    const matches = report.exceptions.filter(diagnostic => diagnostic.exception === currentSites[id].exception);
    assert.equal(matches.length, 1, id);
    assert.partialDeepStrictEqual(matches[0], currentSites[id], id);
  }
  assert.ok(report.diagnostics.some(diagnostic => diagnostic.rule === 'unresolved'
    && diagnostic.source === 'nav{max-block-size:calc(100dvh - var(--ui-anchor-offset))}'));
});

test('the checker retains all reviewed display, layout and splitter exceptions after relocating the focus helper', async () => {
  const input = structuredClone(example);
  const files = Object.keys(layoutAudit.dependencies);
  const ids = Object.keys(layoutAudit.positions);
  const reasons = new Set(ids.map(id => currentSites[id].exception));
  const exceptions = input.checks!.exceptions.filter(exception => reasons.has(exception.reason));
  input.checks = {source_roots: files, approved_components: [], exceptions};
  const config = resolveConfig(input);
  const report = await checkSources({root, config, policy: createSourcePolicy(config)});
  assert.equal(report.exceptions.length, ids.length);
  for (const id of ids) {
    const expected = currentSites[id];
    const matches = report.exceptions.filter(diagnostic => diagnostic.exception === expected.exception);
    assert.equal(matches.length, 1, id);
    assert.partialDeepStrictEqual(matches[0], expected, id);
  }
});

test('the checker admits the reviewed Angular and form appearance sites and rejects stale textarea positions', async t => {
  const fixture = await mkdtemp(resolve(tmpdir(), 'ui-angular-purpose-'));
  t.after(() => rm(fixture, {recursive:true, force:true}));
  const appearanceFiles = Object.keys(formAppearanceAudit.dependencies).sort();
  assert.deepEqual(appearanceFiles, ['templates/angular/choice-controls.ts', 'templates/angular/selection-input.ts', 'templates/angular/text-controls.ts']);
  const appearanceSites = approvals.filter(item => Object.keys(item.proof_sha256).some(file => appearanceFiles.includes(currentProofFile(item, file))));
  assert.deepEqual(appearanceSites.map(item => item.id).sort(), ['D012', 'D131', 'D146', 'R159']);
  assert.deepEqual(Object.keys(formAppearanceAudit.sites).sort(), appearanceSites.map(item => item.id).sort());
  const reviewed = approvals.filter(item =>
    appearanceSites.includes(item) || Object.keys(item.proof_sha256).some(file => file in angularAudit.dependencies));
  assert.deepEqual(reviewed.map(item => item.id).sort(), ['D012', 'D131', 'D146', 'D153', 'D158', 'R159', 'R184', 'R186']);
  const input = structuredClone(example);
  const exceptions = input.checks!.exceptions.filter(e => reviewed.some(item => item.exception.reason === e.reason));
  const previousTextarea = angularAudit.sites.D146;
  const files = [...new Set([...exceptions.map(e => e.file), previousTextarea.file])];
  for (const file of files) {
    const target = resolve(fixture, file);
    await mkdir(resolve(target,'..'), {recursive:true});
    await cp(resolve(root, file), target);
  }
  input.checks = {source_roots:files, approved_components:[], exceptions};
  const scan = () => {
    const config = resolveConfig(input);
    return checkSources({root:fixture, config, policy:createSourcePolicy(config)});
  };
  const admitted = await scan();
  assert.equal(admitted.exceptions.length, reviewed.length);
  for (const item of reviewed) {
    const matches = admitted.exceptions.filter(d => d.exception === item.exception.reason);
    assert.equal(matches.length, 1, item.id);
    assert.partialDeepStrictEqual(matches[0], currentSites[item.id], item.id);
  }

  const {exception:reason, ...warning} = currentSites.D146;
  const textarea = exceptions.find(e => e.reason === reason)!;
  for (const {file, line, column} of [previousTextarea, formAudit.site]) {
    Object.assign(textarea, {file, line, column});
    const stale = await scan();
    assert.ok(stale.diagnostics.some(d => d.file === file && d.rule === 'exception-error' && d.source === textarea.source));
    const unapproved = stale.diagnostics.filter(d => d.file === warning.file && d.line === warning.line && d.column === warning.column && d.rule === warning.rule);
    assert.equal(unapproved.length, 1);
    assert.partialDeepStrictEqual(unapproved[0], warning);
    assert.equal(stale.exceptions.length, reviewed.length - 1);
  }
});

test('the table actions fixture retains the one reviewed resize width site', async () => {
  const {exception:reason, ...warning} = currentSites.D175;
  const input = structuredClone(example);
  const exceptions = input.checks!.exceptions.filter(exception => exception.reason === reason);
  assert.equal(exceptions.length, 1);
  input.checks = {source_roots:[warning.file], approved_components:[], exceptions};

  const scan = () => {
    const config = resolveConfig(input);
    return checkSources({root, config, policy:createSourcePolicy(config)});
  };
  const admitted = await scan();
  assert.equal(admitted.exceptions.length, 1);
  assert.partialDeepStrictEqual(admitted.exceptions[0], currentSites.D175);

  const exception = exceptions[0];
  exception.column = warning.column + 1;
  const stale = await scan();
  assert.equal(stale.exceptions.length, 0);
  assert.ok(stale.diagnostics.some(d => d.file === exception.file && d.rule === 'exception-error' && d.source === exception.source));
  const unapproved = stale.diagnostics.filter(d =>
    d.file === warning.file && d.rule === warning.rule && d.line === warning.line && d.column === warning.column);
  assert.equal(unapproved.length, 1);
  assert.partialDeepStrictEqual(unapproved[0], warning);
});

test('reviewed purpose helpers reject invalid data at their actual guard boundaries', () => {
  assert.throws(() => panelSize('12px' as unknown as number));
  for (const value of [0,101,'3']) assert.throws(() => displayInteger(value as number,'lines',1,100));
  for (const value of ['url(https://example.test/a)','red; color: blue','rgb(Infinity 0 0)','#ggg']) assert.equal(parseColor(value),null);
  const bounds = {x1:0,y1:0,x2:50,y2:25};
  assert.equal(cropBoundsError(bounds,100,50,2),null);
  for (const [width,height] of [[0,50],[100,0],[Infinity,50],[100,NaN]]) assert.ok(cropBoundsError(bounds,width,height));
  const rows=[{id:1}], columns=[{id:'id',field:'id' as const,header:'ID',minWidth:80,maxWidth:300}];
  for (const width of [0,-1,NaN,Infinity,'80px']) {
    assert.ok(tableConfigurationError(rows,[{...columns[0],width:width as number}],'id',createTableState()));
    assert.ok(tableConfigurationError(rows,columns,'id',{...createTableState(),columnWidths:{id:width as number}}));
  }
});

test('ratio and comparison data guards reject CSS payloads and nonfinite/range failures', () => {
  for (const value of [0, -1, NaN, Infinity, -Infinity, 'var(--ui-p-blue)', '12px', null]) {
    assert.throws(() => positiveMediaNumber(value as number, 'ratio'), String(value));
  }
  for (const value of [0.5, 1, 16 / 9]) assert.equal(positiveMediaNumber(value, 'ratio'), value);
  for (const value of [-1, 101, NaN, Infinity, 'var(--ui-space-page)']) assert.throws(() => comparePosition(value as number));
  for (const value of [0, 0.5, 50, 100]) assert.equal(comparePosition(value), value);
});

test('splitter flex coefficients reject nonfinite values and CSS strings', () => {
  for (const value of [Infinity, '0 0 12px']) assert.throws(() => splitterBounds(0, 100, value as number));
});

test('newly exposed fixed fragment exceptions retain the precise value and audited producer', async () => {
  const ledger=JSON.parse(await readFile(resolve(currentEvidence,'literal-purpose-proof-current.json'),'utf8'));
  const config=structuredClone(example);
  assert.deepEqual(Object.keys(currentSites).sort(), [...approvals, ...ledger.records].map(record=>record.id).sort());
  for(const record of ledger.records){
    const e=record.exception;
    assert.equal(e.rule,'literal-token');assert.ok(/dynamic expression; fixed (?:12ch|100%)\)/.test(e.source));
    validateAdmittedSite(config, record.id, e, 'error');
    await validateProofDependencies(record);
  }
  assert.equal(sha256(await readFile(resolve(root,ledger.source_report))),ledger.source_report_sha256);
  assert.equal(ledger.records.length,2);
});
