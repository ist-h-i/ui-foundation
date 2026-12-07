import type { SourceReport } from './types.ts';

export function propertyWarnings(diagnostics: SourceReport['diagnostics'], declarations: Map<string, Set<string>>): Pick<SourceReport, 'unresolved_properties' | 'document_root_properties'> {
  const roots = new Map<string, NonNullable<SourceReport['document_root_properties']>[number]>();
  const groups = new Map<string, number[]>();
  diagnostics.forEach((item, index) => {
    if (item.document_root) {
      const origin = item.document_root;
      const group = roots.get(origin.name) ?? { ...origin, diagnostic_indexes: [] };
      group.diagnostic_indexes.push(index);
      roots.set(origin.name, group);
    }
    if (item.severity !== 'warning' || item.rule !== 'unresolved') return;
    const name = /^(?:Custom property|Local UI custom property) (--\S+) cannot be resolved to a semantic token\.$/.exec(item.message)?.[1];
    if (!name) return;
    const indexes = groups.get(name) ?? [];
    indexes.push(index);
    groups.set(name, indexes);
  });
  const summary = roots.size ? { document_root_properties: [...roots.values()].sort((a,b) =>
    b.diagnostic_indexes.length - a.diagnostic_indexes.length || a.name.localeCompare(b.name)) } : {};
  if (!groups.size) return summary;
  return { ...summary, unresolved_properties: [...groups].map(([name, diagnostic_indexes]) => ({
    name, diagnostic_indexes, declaration_files: [...(declarations.get(name) ?? [])].sort()
  })).sort((a, b) => b.diagnostic_indexes.length - a.diagnostic_indexes.length || a.name.localeCompare(b.name)) };
}

export function formatSourceReport(report: SourceReport): string[] {
  const lines = report.diagnostics.map(item => `${item.file}:${item.line}:${item.column} ${item.severity} [${item.rule}] ${item.message}\n  ${item.suggestion}`);
  for (const group of report.document_root_properties ?? []) {
    lines.push(`${group.file}:${group.line}:${group.column} :root ${group.name} supplied a candidate for ${group.diagnostic_indexes.length} errors.`);
  }
  for (const group of report.unresolved_properties ?? []) {
    lines.push(`Unresolved ${group.name}: ${group.diagnostic_indexes.length} warnings. Same-name CSS declarations (scope unverified): ${group.declaration_files.join(', ') || 'none found'}.`);
  }
  if (report.source_roots) lines.push(`Configured source roots: ${report.source_roots.join(', ')}`);
  for (const item of report.existing_diagnostics ?? []) {
    lines.push(`${item.file}:${item.line}:${item.column} existing violation [${item.rule}] ${item.message}\n  ${item.suggestion}`);
  }
  for (const project of report.excluded_projects ?? []) {
    lines.push(`Angular project ${project.name} intentionally excluded (${project.source_root}): ${project.reason}`);
  }
  if (report.status === 'not_configured') lines.push('Application source checks: NOT_CONFIGURED (add checks to the YAML configuration).' + (report.valid ? '' : ' Source checks are required for this run.'));
  else lines.push(`Application source checks: ${report.status}; ${report.files} files, ${report.checked} checks, ${report.diagnostics.filter(item => item.severity === 'error').length} errors, ${report.diagnostics.filter(item => item.severity === 'warning').length} warnings, ${report.exceptions.length} reasoned exceptions.`);
  if (report.existing_diagnostics) lines.push(`Baseline result: ${report.existing_diagnostics.length} existing violations; active errors are new violations or check failures.`);
  lines.push('Static checks do not certify runtime behavior, visual quality, accessibility as a whole, or user understanding.');
  return lines;
}
