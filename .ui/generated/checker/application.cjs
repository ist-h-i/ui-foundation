"use strict";var B=Object.create;var m=Object.defineProperty;var P=Object.getOwnPropertyDescriptor;var I=Object.getOwnPropertyNames;var M=Object.getPrototypeOf,$=Object.prototype.hasOwnProperty;var h=(e,s)=>()=>{try{return s||e((s={exports:{}}).exports,s),s.exports}catch(n){throw s=0,n}},L=(e,s)=>{for(var n in s)m(e,n,{get:s[n],enumerable:!0})},v=(e,s,n,a)=>{
if(s&&typeof s=="object"||typeof s=="function")for(let o of I(s))!$.call(e,o)&&o!==n&&m(e,o,{get:()=>s[o],enumerable:!(a=P(s,o))||a.enumerable});return e};var g=(e,s,n)=>(n=e!=null?B(M(e)):{},v(s||!e||!e.__esModule?m(n,"default",{value:e,enumerable:!0}):n,e)),W=e=>v(m({},"__esModule",{value:!0}),e);var N=h((et,E)=>{E.exports=require("./vendor/postcss.cjs").postcss});var C=h((st,D)=>{D.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var O=h((nt,j)=>{j.exports=require("./runtime.cjs").compiler("typescript")});var Z={};L(Z,{exceptableRules:()=>x,fingerprint:()=>_,isExceptableRule:()=>f,publicAngularEntries:()=>V,readBaseline:()=>X,templateOpeningContext:()=>Q,typescriptBaselineContext:()=>U,
withBaselineContext:()=>G,withBaselineSubject:()=>H,workspaceSourceRoots:()=>Y});module.exports=W(Z);var S=g(require("node:path"),1);var d=g(require("node:path"),1),q=g(N(),1),z=g(C(),1);function R(e,s){let n=(e?.architect??e?.targets)?.build;if(e?.projectType!=="application"||!["@angular/bui\
ld:application","@angular-devkit/build-angular:application","@angular-devkit/build-angular:browser","@angular-devkit/build-angular:browser-esbuild"].includes(n?.
builder??"")||!Array.isArray(n?.options?.styles)||Object.values(n.configurations??{}).some(o=>o&&typeof o=="object"&&"styles"in o))return;let a=[];for(let o of n.
options.styles){if(o?.inject===!1)continue;let r=typeof o=="string"?o:o?.input;if(typeof r!="string"||d.default.isAbsolute(r)||r.includes("\\")||r.split("/").includes(
".."))return;a.push(d.default.posix.normalize(r))}return a.length?{sourceRoot:s,entries:a}:void 0}var i=g(O(),1);var K=["circle-check","circle-alert","info","search","x","chevron-right","chevron-down","copy","calendar","menu","plus","loader-circle"],A=[...K,"folder"],J="ic\
ons/lucide.ts";var x=["literal-token","primitive-reference","unknown-token","token-category","unapproved-component","unresolved","generated-internal-import","i18n-raw-text","i\
18n-message-reference","i18n-message-arguments","i18n-fragment","i18n-unconfirmed","i18n-legacy-key"];function f(e){return x.some(s=>s===e)}function V(e){return["icons.ts","icons/defaults.ts",...A.map(s=>`icons/${s}.ts`),"action-control.ts","core.ts","forms.ts","layout.ts","disclosure.ts","step-navi\
gation.ts","page-frame.ts","navigation.ts","feedback.ts","data-table.ts","selection.ts","display.ts","file-upload.ts","sortable-list.ts","motion.ts","map.ts","c\
hart.ts","gantt.ts","pdf-viewer.ts","spreadsheet.ts","diagram.ts","scheduler.ts","agenda.ts","code-editor.ts","rich-text-editor.ts","markdown-editor.ts","diff-v\
iewer.ts","json-viewer.ts","qr-code.ts","barcode.ts","index.ts",...e.icons?.lucide_interop?[J]:[]]}function G(e,...s){if(e.severity!=="error"||!f(e.rule))return e;
let n=[...s,...e.baseline_context??[]];return{...e,baseline_context:n.length?n:null}}function H(e,...s){return e.severity!=="error"||!f(e.rule)?e:{...e,baseline_subject:JSON.
stringify([...s,e.baseline_subject??null])}}function _(e){return JSON.stringify([e.file,e.rule,e.baseline_subject,e.baseline_context])}function b(e,s){let n=[];
function a(o){if(i.default.isJSDoc(o))return;let r=o.getChildren(s);r.length?r.forEach(a):o.getWidth(s)&&n.push(o.getText(s))}return a(e),JSON.stringify(n)}function Q(e){
if(!e.startsWith("<"))return e.trim();let s=e.match(/"[^"]*"|'[^']*'|[^\s"'=<>]+|[=<>]/g)??[];for(let n=2;n+2<s.length;n++)s[n]?.toLowerCase()==="style"&&s[n+1]===
"="&&(s[n+2]="<inline style>");return JSON.stringify(s)}function U(e,s,n){let a=e.getLineStarts(),o=a[s-1]===void 0?-1:a[s-1]+n-1,r=[],c,u=t=>o>=t.getStart(e)&&
o<t.getEnd(),l=t=>t?b(t,e):null,w=t=>o<t.getStart(e)?"condition":o<t.getEnd()?"then":"else";function k(t){if(u(t)){if((i.default.isClassLike(t)||i.default.isFunctionDeclaration(
t)||i.default.isFunctionExpression(t)||i.default.isMethodDeclaration(t)||i.default.isAccessor(t)||i.default.isVariableDeclaration(t)||i.default.isPropertyDeclaration(
t)||i.default.isPropertyAssignment(t))&&r.push(JSON.stringify([t.kind,t.name?b(t.name,e):null])),i.default.isIfStatement(t)&&r.push(JSON.stringify(["if",l(t.expression),
w(t.thenStatement)])),i.default.isConditionalExpression(t)&&r.push(JSON.stringify(["conditional",l(t.condition),w(t.whenTrue)])),(i.default.isForOfStatement(t)||
i.default.isForInStatement(t))&&r.push(JSON.stringify([t.kind,l(t.initializer),l(t.expression),i.default.isForOfStatement(t)&&!!t.awaitModifier])),i.default.isForStatement(
t)&&r.push(JSON.stringify(["for",l(t.initializer),l(t.condition),l(t.incrementor)])),(i.default.isWhileStatement(t)||i.default.isDoStatement(t)||i.default.isSwitchStatement(
t)||i.default.isCaseClause(t))&&r.push(JSON.stringify([t.kind,l(t.expression)])),i.default.isDefaultClause(t)&&r.push("default case"),i.default.isTryStatement(t)&&
(u(t.tryBlock)?r.push("try body"):t.catchClause&&u(t.catchClause)?r.push("catch body"):t.finallyBlock&&u(t.finallyBlock)&&r.push("finally body")),i.default.isArrayLiteralExpression(
t)){let p=t.elements.findIndex(u);p>=0&&r.push(JSON.stringify(["array element",p]))}if(i.default.isCallExpression(t)){let p=t.arguments.findIndex(u);if(p>=0){let F=t.
arguments.map((y,T)=>T===p||i.default.isArrowFunction(y)||i.default.isFunctionExpression(y)?null:l(y));r.push(JSON.stringify(["call argument",l(t.expression),p,
F]))}}(i.default.isExpressionStatement(t)||i.default.isReturnStatement(t))&&(c=b(t,e)),i.default.isBinaryExpression(t)&&t.operatorToken.kind>=i.default.SyntaxKind.
FirstAssignment&&t.operatorToken.kind<=i.default.SyntaxKind.LastAssignment&&(c=JSON.stringify(["assignment",l(t.left),t.operatorToken.kind])),i.default.forEachChild(
t,k)}}return k(e),c&&r.push(c),r.length?["TypeScript",...r]:[]}function X(e){let s=JSON.parse(e),n=s?.source??s;if(!n||!["passed","warnings","failed"].includes(
n.status)||!Array.isArray(n.diagnostics)||n.existing_diagnostics!==void 0)throw new Error("Expected a full JSON source report from a configured check without --\
baseline.");let o=new Map;for(let r of n.diagnostics){if(!r||!["warning","error"].includes(r.severity)||![r.file,r.rule,r.message,r.source].every(c=>typeof c=="\
string"))throw new Error("The source baseline contains an invalid diagnostic.");if(r.severity==="error"&&f(r.rule)){if(r.baseline_context===null)continue;if(typeof r.
baseline_subject!="string"||!r.baseline_subject||!Array.isArray(r.baseline_context)||!r.baseline_context.length||r.baseline_context.some(u=>typeof u!="string"))
throw new Error("Capture a new full JSON source report with this checker version to record structural baseline context.");let c=_(r);o.set(c,(o.get(c)??0)+1)}}return o}
function Y(e,s){let n=i.default.parseConfigFileTextToJson(e,s);if(n.error)throw new Error(i.default.flattenDiagnosticMessageText(n.error.messageText,`
`));let a=n.config?.projects;if(!a||typeof a!="object"||Array.isArray(a))throw new Error("Expected an object of projects in angular.json.");return Object.entries(
a).map(([o,r])=>{let c=r?.sourceRoot??r?.root;if(typeof c!="string"||S.default.isAbsolute(c)||/[\\\u0000-\u001f<>:"|?*]/.test(c)||c.split("/").includes(".."))throw new Error(
`Expected a project-relative sourceRoot or root for Angular project ${o}.`);let u=S.default.posix.normalize(c),l=R(r,u);return{name:o,sourceRoot:u,...l?{styles:l}:
{}}})}0&&(module.exports={exceptableRules,fingerprint,isExceptableRule,publicAngularEntries,readBaseline,templateOpeningContext,typescriptBaselineContext,withBaselineContext,
withBaselineSubject,workspaceSourceRoots});
