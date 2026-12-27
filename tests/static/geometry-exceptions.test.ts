import { compilerWorkspace } from './compiler-workspace.ts';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {access,cp,mkdir,mkdtemp,readFile,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {test} from 'node:test';
import {stringify} from 'yaml';
import {readConfigFile,resolveConfig} from '../../src/config.ts';
import {createSourcePolicy} from '../../src/check/policy.ts';
import {checkSources} from '../../src/check/scanner.ts';
import type {CheckException} from '../../src/check/types.ts';
const root=fileURLToPath(new URL('../../',import.meta.url));
const directory=resolve(root,'tests/fixtures/static-checks/warning-followup');
type Diagnostic={file:string;rule:string;line:number;column:number;source:string;severity:string;exception?:string};
type Exception={file:string;rule:'unresolved';source:string;line:number;column:number;reason:string};
type Approval={id:string;reason_ja:string;exception:Exception;diagnostic:Diagnostic;proof_sha256:Record<string,string>;static_value_status:string;universal_runtime_status:string};
const historicalAudit=await readFile(resolve(directory,'geometry-audit.json'));
const audit=JSON.parse(historicalAudit.toString('utf8'));
const messageReviewBytes = await readFile(resolve(directory,'message-migration-reaudit.json'));
type GeometryReview = {
  prior_audit_sha256: string;
  dependencies: Record<string, {prior_sha256: string; current_sha256: string; judgment: string}>;
};
const messageReview: GeometryReview = JSON.parse(messageReviewBytes.toString('utf8'));
const palettePaddingReviewBytes = await readFile(resolve(directory, 'command-palette-padding-reaudit.json'));
const palettePaddingReview: GeometryReview & {positions: Record<string, Pick<Diagnostic, 'line' | 'column'>>} =
  JSON.parse(palettePaddingReviewBytes.toString('utf8'));
const actionAppearanceReviewBytes = await readFile(resolve(directory, 'action-appearance-reaudit.json'));
const actionAppearanceReview: GeometryReview & {
  positions: Record<string, Pick<Diagnostic, 'line' | 'column'>>;
} = JSON.parse(actionAppearanceReviewBytes.toString('utf8'));
const typographyReviewBytes = await readFile(resolve(root, 'tests/fixtures/static-checks/seven-candidates/purpose/typography-reaudit.json'));
const typographyReview: Pick<GeometryReview, 'dependencies'> & {prior_geometry_audit_sha256:string} =
  JSON.parse(typographyReviewBytes.toString('utf8'));
const integratedDialogReview: {
  action_audit_sha256:string;
  typography_audit_sha256:string;
  dependency: GeometryReview['dependencies'][string] & {typography_sha256:string};
} = JSON.parse(await readFile(resolve(directory, 'integrated-dialog-reaudit.json'), 'utf8'));
const formAppearanceReview: GeometryReview =
  JSON.parse(await readFile(resolve(directory, 'form-appearance-reaudit.json'), 'utf8'));
const anchorReview: Pick<GeometryReview, 'dependencies'> & {
  prior_geometry_audit_sha256: string;
  geometry_positions: Record<string, Pick<Diagnostic, 'line' | 'column'>>;
} = JSON.parse(await readFile(resolve(directory, 'anchor-navigation-reaudit.json'), 'utf8'));
const compositionReviewBytes = await readFile(resolve(directory, 'component-composition-reaudit.json'));
const {geometry: compositionReview, layout_literals: layoutReview}: {
  geometry: GeometryReview & {positions: Record<string, Pick<Diagnostic, 'line' | 'column'>>};
  layout_literals: {
    sites: Record<string, {diagnostic: Diagnostic & {exception: string}; judgment: string}>;
    retired: Pick<CheckException, 'file' | 'rule' | 'source'>;
  };
} = JSON.parse(compositionReviewBytes.toString('utf8'));
const {geometry: contextTargetReview}: {geometry: GeometryReview} =
  JSON.parse(await readFile(resolve(directory, 'observatory-reaudit.json'), 'utf8'));
const {catalog_split: catalogSplit}: {catalog_split: {line: number; judgment: string}} =
  JSON.parse(await readFile(resolve(directory, 'fixture-imports-reaudit.json'), 'utf8'));
const interactionReview: Pick<GeometryReview, 'dependencies'> = JSON.parse(
  await readFile(resolve(directory, 'interaction-reaudit.json'), 'utf8'),
);
const originalApprovals: Approval[] = audit.eligible;
const approvedIds = new Set(originalApprovals.map(item => item.id));
const positions = {...actionAppearanceReview.positions, ...anchorReview.geometry_positions, ...palettePaddingReview.positions, ...compositionReview.positions};
for (const id of Object.keys(positions)) assert.ok(approvedIds.has(id), id);
const approvals = originalApprovals.map(item => {
  const position = positions[item.id];
  return position ? {...item, exception:{...item.exception, ...position}, diagnostic:{...item.diagnostic, ...position}} : item;
});
const example = await readConfigFile(root, resolve(root, 'examples/ui.config.repository.yaml'));
const digest=(data:Uint8Array)=>createHash('sha256').update(data).digest('hex');
const dependencies=new Map<string,string>();
for(const item of approvals)for(const[file,hash]of Object.entries(item.proof_sha256)){assert.ok(!dependencies.has(file)||dependencies.get(file)===hash);dependencies.set(file,hash);}
for (const audit of [messageReview, actionAppearanceReview, formAppearanceReview, anchorReview, palettePaddingReview]) {
  for (const [file, review] of Object.entries(audit.dependencies)) {
    assert.equal(dependencies.get(file), review.prior_sha256, `${file}: re-audit must start at the previous proof`);
    assert.ok(review.judgment.trim(), `${file}: missing geometry purpose review`);
    dependencies.set(file, review.current_sha256);
  }
}
const dialogFile = 'templates/angular/dialog.ts';
for (const [file, priorHash] of dependencies) {
  const review = typographyReview.dependencies[file];
  if (!review || file === dialogFile) continue;
  assert.equal(review.prior_sha256, priorHash, file);
  assert.ok(review.judgment.trim(), file);
  dependencies.set(file, review.current_sha256);
}
const mergedDialog = integratedDialogReview.dependency;
assert.equal(typographyReview.dependencies[dialogFile].prior_sha256, actionAppearanceReview.dependencies[dialogFile].prior_sha256);
assert.equal(typographyReview.dependencies[dialogFile].current_sha256, mergedDialog.typography_sha256);
assert.equal(dependencies.get(dialogFile), mergedDialog.prior_sha256);
assert.ok(mergedDialog.judgment.trim());
dependencies.set(dialogFile, mergedDialog.current_sha256);
for (const audit of [compositionReview, interactionReview, contextTargetReview]) {
  for (const [file, review] of Object.entries(audit.dependencies)) {
    assert.equal(dependencies.get(file), review.prior_sha256, `${file}: geometry review must start at the last reviewed proof`);
    assert.ok(review.judgment.trim(), `${file}: missing geometry purpose review`);
    dependencies.set(file, review.current_sha256);
  }
}
async function validateDependencies(directory:string){for(const[file,hash]of dependencies)assert.equal(digest(await readFile(resolve(directory,file))),hash,`${file}: audited producer/helper changed`);}
const matches=(d:Diagnostic,e:Exception)=>d.file===e.file&&d.rule===e.rule&&d.line===e.line&&d.column===e.column&&d.source.includes(e.source);

test('only the fourteen audited geometry purposes are configured, retaining Unknown and exact sites',async()=>{
 const config=structuredClone(example);assert.equal(approvals.length,14);assert.equal(new Set(approvals.map(x=>x.id)).size,14);
 assert.equal(digest(historicalAudit),messageReview.prior_audit_sha256,'historical geometry audit changed');
 assert.equal(digest(messageReviewBytes),actionAppearanceReview.prior_audit_sha256,'historical message-migration audit changed');
 assert.equal(digest(messageReviewBytes),typographyReview.prior_geometry_audit_sha256,'historical geometry message audit changed');
 assert.equal(digest(actionAppearanceReviewBytes),integratedDialogReview.action_audit_sha256,'historical action audit changed');
 assert.equal(digest(typographyReviewBytes),integratedDialogReview.typography_audit_sha256,'historical Typography audit changed');
 assert.equal(digest(messageReviewBytes),formAppearanceReview.prior_audit_sha256,'prior geometry re-audit changed');
 assert.deepEqual(Object.keys(formAppearanceReview.dependencies),['templates/angular/selection-input.ts']);
 assert.equal(digest(messageReviewBytes),anchorReview.prior_geometry_audit_sha256,'historical message geometry audit changed');
 assert.equal(digest(messageReviewBytes),palettePaddingReview.prior_audit_sha256,'prior palette geometry audit changed');
 assert.equal(digest(palettePaddingReviewBytes),compositionReview.prior_audit_sha256,'prior palette padding review changed');
 assert.equal(digest(compositionReviewBytes),contextTargetReview.prior_audit_sha256,'prior composition geometry review changed');
 assert.deepEqual(Object.keys(contextTargetReview.dependencies),['templates/angular/menu.ts']);
 assert.deepEqual(Object.keys(palettePaddingReview.dependencies),['templates/angular/command-palette.ts']);
 assert.deepEqual(Object.keys(palettePaddingReview.positions).sort(),['D014','D015','D016']);
 assert.deepEqual(Object.keys(anchorReview.dependencies),['templates/angular/anchor-navigation.ts']);
 assert.deepEqual(Object.keys(anchorReview.geometry_positions).sort(),['D007','D008']);
 const baseline=JSON.parse(await readFile(resolve(root,audit.source_report),'utf8'));
 assert.equal(digest(await readFile(resolve(root,audit.source_report))),audit.source_report_sha256);
 for(const item of approvals){
  assert.equal(item.static_value_status,'Unknown');assert.equal(item.universal_runtime_status,'Unknown');assert.equal(item.exception.reason,item.reason_ja);
  assert.equal(config.checks!.exceptions.filter(e=>e.reason.startsWith(`[${item.id}] `)).length,1,item.id);
  assert.equal(config.checks!.exceptions.filter(e=>e.file===item.exception.file&&e.rule===item.exception.rule&&e.source===item.exception.source&&e.line===item.exception.line&&e.column===item.exception.column&&e.reason===item.exception.reason).length,1,item.id);
 }
 for (const item of originalApprovals) {
   assert.equal(baseline.source.diagnostics.filter((d:Diagnostic)=>matches(d,item.exception)&&d.severity==='warning').length,1,item.id);
 }
 for(const item of audit.rejected)assert.ok(!config.checks!.exceptions.some(e=>e.reason.startsWith(`[${item.id}] `)));
 assert.ok(!config.checks!.exceptions.some(e=>e.file==='templates/angular/anchor-navigation.ts'&&e.rule==='unresolved'&&e.source==="nav{max-block-size:calc(100dvh - var(--ui-anchor-offset))}"),'appearance alias remains unapproved');
 await validateDependencies(root);
});

test('the checker scopes notification rail and catalog layout literals and retires the PageFrame breakpoint', async t => {
  const input = structuredClone(example);
  assert.deepEqual(Object.keys(layoutReview.sites).sort(), ['catalog_split', 'rail_center_after_start', 'rail_center_before_end', 'rail_double_edge', 'rail_three_positions']);
  assert.ok(catalogSplit.judgment.trim());
  const sites = Object.entries(layoutReview.sites).map(([id, {diagnostic: original, judgment}]) => {
    const diagnostic = id === 'catalog_split' ? {...original, line: catalogSplit.line} : original;
    assert.ok(judgment.trim(), diagnostic.source);
    assert.equal(diagnostic.rule, 'literal-token');
    assert.equal(diagnostic.severity, 'error');
    const scoped = input.checks!.exceptions.find(item => item.reason === diagnostic.exception);
    assert.deepEqual(scoped, {
      file: diagnostic.file, rule: diagnostic.rule, source: diagnostic.source,
      line: diagnostic.line, column: diagnostic.column, reason: diagnostic.exception,
    });
    return diagnostic;
  });
  const sameRetiredSite = (item: Pick<CheckException, 'file' | 'rule' | 'source'>) =>
    item.file === layoutReview.retired.file && item.rule === layoutReview.retired.rule &&
    item.source.replace(/\s/g, '') === layoutReview.retired.source.replace(/\s/g, '');
  assert.ok(!input.checks!.exceptions.some(sameRetiredSite));
  const files = [...new Set([layoutReview.retired.file, ...sites.map(site => site.file)])];
  const fixture = await mkdtemp(resolve(tmpdir(), 'ui-composition-geometries-'));
  t.after(() => rm(fixture, {recursive:true, force:true}));
  for (const file of files) {
    const target = resolve(fixture, file);
    await mkdir(dirname(target), {recursive:true});
    await cp(resolve(root, file), target);
  }
  const exceptions = input.checks!.exceptions.filter(item => files.includes(item.file));
  const scan = (exceptions: CheckException[]) => {
    input.checks = {source_roots: files, approved_components: [], exceptions};
    const config = resolveConfig(input);
    return checkSources({root: fixture, config, policy: createSourcePolicy(config)});
  };
  const current = await scan(exceptions);
  assert.ok(!current.diagnostics.some(sameRetiredSite));
  assert.ok(!current.exceptions.some(sameRetiredSite));
  for (const site of sites) {
    const matches = current.exceptions.filter(item => item.exception === site.exception);
    assert.equal(matches.length, 1, site.source);
    assert.partialDeepStrictEqual(matches[0], site);
  }

  const reasons = new Set(sites.map(site => site.exception));
  const stale = await scan(exceptions.map(item => reasons.has(item.reason) ? {...item, column: item.column! + 1} : item));
  for (const {exception, ...site} of sites) {
    assert.ok(!stale.exceptions.some(item => item.exception === exception));
    const atOriginal = stale.diagnostics.filter(item =>
      item.file === site.file && item.rule === site.rule && item.line === site.line && item.column === site.column);
    assert.equal(atOriginal.length, 1, site.source);
    assert.partialDeepStrictEqual(atOriginal[0], site);
    assert.ok(stale.diagnostics.some(item =>
      item.rule === 'exception-error' && item.file === site.file && item.source === site.source));
  }
});

test('geometry dependency validator rejects drift in all eleven actual owner/helper files',async t=>{
 const fixture=await mkdtemp(resolve(tmpdir(),'ui-geometry-proof-'));t.after(()=>rm(fixture,{recursive:true,force:true}));assert.equal(dependencies.size,11);
 for(const file of dependencies.keys()){await mkdir(dirname(resolve(fixture,file)),{recursive:true});await cp(resolve(root,file),resolve(fixture,file));}
 await validateDependencies(fixture);
 for(const file of dependencies.keys()){
  const target=resolve(fixture,file),old=await readFile(target),changed=Buffer.from(old);changed[0]=changed[0]===32?33:32;
  await writeFile(target,changed);await assert.rejects(validateDependencies(fixture),/audited producer\/helper changed/);await writeFile(target,old);
 }
});

test('copied CLI scopes every geometry approval by file, rule, source and exact position',async t=>{
 const fixture=await compilerWorkspace(t);
 await mkdir(resolve(fixture,'foundation'));await cp(resolve(root,'.ui/generated/check-ui.cjs'),resolve(fixture,'foundation/check-ui.cjs'));
  await cp(resolve(root, '.ui/generated/checker'), resolve(fixture, 'foundation/checker'), { recursive: true });
 for(const file of dependencies.keys()){await mkdir(dirname(resolve(fixture,file)),{recursive:true});await cp(resolve(root,file),resolve(fixture,file));}
 await writeFile(resolve(fixture,'templates/never-execute.ts'),`throw new Error('Checker must never execute consumer code');`);
 const config=structuredClone(example);config.output='foundation';
 config.checks!.source_roots=['templates'];delete config.checks!.tsconfig;
 // Declaration-only consumer fixture metadata supplies type/selector identity, with no runtime imports or node_modules.
 await writeFile(resolve(fixture,'templates/angular/core.d.ts'),`declare module '@angular/core'{export declare class ElementRef<T=any>{nativeElement:T;}export declare function inject<T>(token:any):T;}`);
 await mkdir(resolve(fixture,'templates/angular/icons'));
 for(const[file,exportName,selector]of[['icons/renderer.ts','Icon','ui-icon'],['display.ts','ShortcutHint','ui-shortcut-hint'],['form-field.ts','FormField','ui-form-field']])await writeFile(resolve(fixture,'templates/angular',file!),`import{Component}from'@angular/core';@Component({selector:'${selector}',template:''})export class ${exportName}{}`);
 const configuredExceptions=config.checks!.exceptions.filter(e=>dependencies.has(e.file));
 config.checks!.exceptions=[];
 const save=async()=>{await writeFile(resolve(fixture,'ui.config.yaml'),stringify(config));await writeFile(resolve(fixture,'foundation/policy.json'),JSON.stringify({source_policy:createSourcePolicy(resolveConfig(config))}));};
 const run=()=>{const result=spawnSync(process.execPath,['foundation/check-ui.cjs','--config','ui.config.yaml','--format','json'],{cwd:fixture,encoding:'utf8',timeout:60_000,env:{...process.env,NODE_PATH:''}});assert.equal(result.error,undefined);return{result,report:JSON.parse(result.stdout)};};
 await assert.rejects(access(resolve(fixture,'node_modules')));
 await save();const uncovered=run();
 for(const item of approvals){
  const warnings=uncovered.report.diagnostics.filter((d:Diagnostic)=>matches(d,item.exception));
  assert.equal(warnings.length,1,item.id);
  assert.equal(warnings[0].severity,'warning',item.id);
  assert.equal(warnings[0].source,item.diagnostic.source,item.id);
 }
 const acceptedExceptions=configuredExceptions.filter(e=>uncovered.report.diagnostics.some((d:Diagnostic)=>d.file===e.file&&d.rule===e.rule&&d.source.includes(e.source)&&(e.line===undefined||d.line===e.line)&&(e.column===undefined||d.column===e.column)));
 config.checks!.exceptions=acceptedExceptions;await save();const accepted=run();assert.equal(accepted.result.status,0,accepted.result.stdout+accepted.result.stderr);
 for(const item of approvals)assert.equal(accepted.report.exceptions.filter((d:Diagnostic)=>matches(d,item.exception)&&d.exception===item.exception.reason).length,1,item.id);
 // Exercise each field for all fourteen sites in five CLI scans; assert every original warning and stale matcher individually.
 for(const field of ['file','rule','source','line','column'] as const){
  const changed=approvals.map(item=>{const e=item.exception;return{...e,...(field==='file'?{file:'templates/wrong-file.ts'}:field==='rule'?{rule:'literal-token'}:field==='source'?{source:e.source+' /* stale */'}:field==='line'?{line:e.line+1}:{column:e.column+1})};});
  config.checks!.exceptions=acceptedExceptions.map(e=>changed.find(x=>x.reason===e.reason)??e);await save();
  const rejected=run();assert.equal(rejected.result.status,1,rejected.result.stdout+rejected.result.stderr);
  for(const item of approvals){
   const matcher=changed.find(x=>x.reason===item.exception.reason)!;
   assert.ok(rejected.report.diagnostics.some((d:Diagnostic)=>d.rule==='exception-error'&&d.file===matcher.file&&d.source===matcher.source),`${item.id}: stale ${field}`);
   assert.ok(rejected.report.diagnostics.some((d:Diagnostic)=>matches(d,item.exception)&&d.severity==='warning'),`${item.id}: original warning remains after ${field} mismatch`);
  }
 }
 config.checks!.exceptions=acceptedExceptions;await save();
 // Identical source in another file is never covered by the original file's approvals.
 await cp(resolve(fixture,'templates/angular/anchor-navigation.ts'),resolve(fixture,'templates/same-source.ts'));
 const sibling=run();assert.equal(sibling.report.exceptions.length,accepted.report.exceptions.length,'sibling may not reuse the original file approvals');
 for(const item of approvals.filter(x=>x.exception.file==='templates/angular/anchor-navigation.ts'))assert.ok(sibling.report.diagnostics.some((d:Diagnostic)=>d.file==='templates/same-source.ts'&&d.source.includes(item.exception.source)&&d.rule==='unresolved'));
 await rm(resolve(fixture,'templates/same-source.ts'));
 const literalTarget=resolve(fixture,approvals[0]!.exception.file),literalOriginal=await readFile(literalTarget,'utf8');
 await writeFile(literalTarget,literalOriginal+`\ndocument.body.style.padding='13px';`);
 const literal=run();assert.equal(literal.result.status,1,literal.result.stdout+literal.result.stderr);assert.ok(literal.report.diagnostics.some((d:Diagnostic)=>d.rule==='literal-token'&&d.file===approvals[0]!.exception.file));
 assert.equal(literal.report.exceptions.length,accepted.report.exceptions.length);
 // Removing actual source makes its exact approval stale, even if a sibling retains identical text.
 const target=resolve(fixture,approvals[0]!.exception.file);await cp(target,resolve(fixture,'templates/same-source.ts'));await rm(target);
 const stale=run();assert.equal(stale.result.status,1);assert.ok(stale.report.diagnostics.some((d:Diagnostic)=>d.rule==='exception-error'));
});
