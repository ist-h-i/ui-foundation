"use strict";var u=Object.defineProperty;var d=Object.getOwnPropertyDescriptor;var p=Object.getOwnPropertyNames;var f=Object.prototype.hasOwnProperty;var h=(o,s)=>{for(var e in s)u(o,e,{get:s[e],enumerable:!0})},$=(o,s,e,r)=>{if(s&&typeof s=="object"||typeof s=="function")for(let t of p(s))!f.call(o,t)&&t!==e&&
u(o,t,{get:()=>s[t],enumerable:!(r=d(s,t))||r.enumerable});return o};var _=o=>$(u({},"__esModule",{value:!0}),o);var v={};h(v,{formatSourceReport:()=>x,propertyWarnings:()=>m});module.exports=_(v);function m(o,s){let e=new Map,r=new Map;o.forEach((n,i)=>{if(n.document_root){
let a=n.document_root,g=e.get(a.name)??{...a,diagnostic_indexes:[]};g.diagnostic_indexes.push(i),e.set(a.name,g)}if(n.severity!=="warning"||n.rule!=="unresolved")
return;let c=/^(?:Custom property|Local UI custom property) (--\S+) cannot be resolved to a semantic token\.$/.exec(n.message)?.[1];if(!c)return;let l=r.get(c)??
[];l.push(i),r.set(c,l)});let t=e.size?{document_root_properties:[...e.values()].sort((n,i)=>i.diagnostic_indexes.length-n.diagnostic_indexes.length||n.name.localeCompare(
i.name))}:{};return r.size?{...t,unresolved_properties:[...r].map(([n,i])=>({name:n,diagnostic_indexes:i,declaration_files:[...s.get(n)??[]].sort()})).sort((n,i)=>i.
diagnostic_indexes.length-n.diagnostic_indexes.length||n.name.localeCompare(i.name))}:t}function x(o){let s=o.diagnostics.map(e=>`${e.file}:${e.line}:${e.column}\
 ${e.severity} [${e.rule}] ${e.message}
  ${e.suggestion}`);for(let e of o.document_root_properties??[])s.push(`${e.file}:${e.line}:${e.column} :root ${e.name} supplied a candidate for ${e.diagnostic_indexes.
length} errors.`);for(let e of o.unresolved_properties??[])s.push(`Unresolved ${e.name}: ${e.diagnostic_indexes.length} warnings. Same-name CSS declarations (sc\
ope unverified): ${e.declaration_files.join(", ")||"none found"}.`);o.source_roots&&s.push(`Configured source roots: ${o.source_roots.join(", ")}`);for(let e of o.
existing_diagnostics??[])s.push(`${e.file}:${e.line}:${e.column} existing violation [${e.rule}] ${e.message}
  ${e.suggestion}`);for(let e of o.excluded_projects??[])s.push(`Angular project ${e.name} intentionally excluded (${e.source_root}): ${e.reason}`);return o.status===
"not_configured"?s.push("Application source checks: NOT_CONFIGURED (add checks to the YAML configuration)."+(o.valid?"":" Source checks are required for this ru\
n.")):s.push(`Application source checks: ${o.status}; ${o.files} files, ${o.checked} checks, ${o.diagnostics.filter(e=>e.severity==="error").length} errors, ${o.
diagnostics.filter(e=>e.severity==="warning").length} warnings, ${o.exceptions.length} reasoned exceptions.`),o.existing_diagnostics&&s.push(`Baseline result: ${o.
existing_diagnostics.length} existing violations; active errors are new violations or check failures.`),s.push("Static checks do not certify runtime behavior, v\
isual quality, accessibility as a whole, or user understanding."),s}0&&(module.exports={formatSourceReport,propertyWarnings});
