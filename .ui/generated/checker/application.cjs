"use strict";var T=Object.create;var m=Object.defineProperty;var F=Object.getOwnPropertyDescriptor;var B=Object.getOwnPropertyNames;var P=Object.getPrototypeOf,M=Object.prototype.hasOwnProperty;var h=(e,r)=>()=>{try{return r||e((r={exports:{}}).exports,r),r.exports}catch(n){throw r=0,n}},L=(e,r)=>{for(var n in r)m(e,n,{get:r[n],enumerable:!0})},v=(e,r,n,a)=>{
if(r&&typeof r=="object"||typeof r=="function")for(let o of B(r))!M.call(e,o)&&o!==n&&m(e,o,{get:()=>r[o],enumerable:!(a=F(r,o))||a.enumerable});return e};var g=(e,r,n)=>(n=e!=null?T(P(e)):{},v(r||!e||!e.__esModule?m(n,"default",{value:e,enumerable:!0}):n,e)),$=e=>v(m({},"__esModule",{value:!0}),e);var D=h((X,E)=>{E.exports=require("./vendor/postcss.cjs").postcss});var R=h((Y,N)=>{N.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var j=h((tt,O)=>{O.exports=require("./runtime.cjs").compiler("typescript")});var Q={};L(Q,{exceptableRules:()=>b,fingerprint:()=>A,isExceptableRule:()=>f,readBaseline:()=>G,templateOpeningContext:()=>K,typescriptBaselineContext:()=>V,withBaselineContext:()=>I,
withBaselineSubject:()=>q,workspaceSourceRoots:()=>H});module.exports=$(Q);var d=g(require("node:path"),1);var x=g(require("node:path"),1),W=g(D(),1),z=g(R(),1);function C(e,r){let n=(e?.architect??e?.targets)?.build;if(e?.projectType!=="application"||!["@angular/bui\
ld:application","@angular-devkit/build-angular:application","@angular-devkit/build-angular:browser","@angular-devkit/build-angular:browser-esbuild"].includes(n?.
builder??"")||!Array.isArray(n?.options?.styles)||Object.values(n.configurations??{}).some(o=>o&&typeof o=="object"&&"styles"in o))return;let a=[];for(let o of n.
options.styles){if(o?.inject===!1)continue;let s=typeof o=="string"?o:o?.input;if(typeof s!="string"||x.default.isAbsolute(s)||s.includes("\\")||s.split("/").includes(
".."))return;a.push(x.default.posix.normalize(s))}return a.length?{sourceRoot:r,entries:a}:void 0}var i=g(j(),1);var b=["literal-token","primitive-reference","unknown-token","token-category","unapproved-component","unresolved","generated-internal-import","i18n-raw-text","i\
18n-message-reference","i18n-message-arguments","i18n-fragment","i18n-unconfirmed","i18n-legacy-key"];function f(e){return b.some(r=>r===e)}function I(e,...r){if(e.severity!=="error"||!f(e.rule))return e;let n=[...r,...e.baseline_context??[]];return{...e,baseline_context:n.length?n:null}}function q(e,...r){
return e.severity!=="error"||!f(e.rule)?e:{...e,baseline_subject:JSON.stringify([...r,e.baseline_subject??null])}}function A(e){return JSON.stringify([e.file,e.
rule,e.baseline_subject,e.baseline_context])}function S(e,r){let n=[];function a(o){if(i.default.isJSDoc(o))return;let s=o.getChildren(r);s.length?s.forEach(a):
o.getWidth(r)&&n.push(o.getText(r))}return a(e),JSON.stringify(n)}function K(e){if(!e.startsWith("<"))return e.trim();let r=e.match(/"[^"]*"|'[^']*'|[^\s"'=<>]+|[=<>]/g)??
[];for(let n=2;n+2<r.length;n++)r[n]?.toLowerCase()==="style"&&r[n+1]==="="&&(r[n+2]="<inline style>");return JSON.stringify(r)}function V(e,r,n){let a=e.getLineStarts(),
o=a[r-1]===void 0?-1:a[r-1]+n-1,s=[],l,u=t=>o>=t.getStart(e)&&o<t.getEnd(),c=t=>t?S(t,e):null,w=t=>o<t.getStart(e)?"condition":o<t.getEnd()?"then":"else";function k(t){
if(u(t)){if((i.default.isClassLike(t)||i.default.isFunctionDeclaration(t)||i.default.isFunctionExpression(t)||i.default.isMethodDeclaration(t)||i.default.isAccessor(
t)||i.default.isVariableDeclaration(t)||i.default.isPropertyDeclaration(t)||i.default.isPropertyAssignment(t))&&s.push(JSON.stringify([t.kind,t.name?S(t.name,e):
null])),i.default.isIfStatement(t)&&s.push(JSON.stringify(["if",c(t.expression),w(t.thenStatement)])),i.default.isConditionalExpression(t)&&s.push(JSON.stringify(
["conditional",c(t.condition),w(t.whenTrue)])),(i.default.isForOfStatement(t)||i.default.isForInStatement(t))&&s.push(JSON.stringify([t.kind,c(t.initializer),c(
t.expression),i.default.isForOfStatement(t)&&!!t.awaitModifier])),i.default.isForStatement(t)&&s.push(JSON.stringify(["for",c(t.initializer),c(t.condition),c(t.
incrementor)])),(i.default.isWhileStatement(t)||i.default.isDoStatement(t)||i.default.isSwitchStatement(t)||i.default.isCaseClause(t))&&s.push(JSON.stringify([t.
kind,c(t.expression)])),i.default.isDefaultClause(t)&&s.push("default case"),i.default.isTryStatement(t)&&(u(t.tryBlock)?s.push("try body"):t.catchClause&&u(t.catchClause)?
s.push("catch body"):t.finallyBlock&&u(t.finallyBlock)&&s.push("finally body")),i.default.isArrayLiteralExpression(t)){let p=t.elements.findIndex(u);p>=0&&s.push(
JSON.stringify(["array element",p]))}if(i.default.isCallExpression(t)){let p=t.arguments.findIndex(u);if(p>=0){let J=t.arguments.map((y,_)=>_===p||i.default.isArrowFunction(
y)||i.default.isFunctionExpression(y)?null:c(y));s.push(JSON.stringify(["call argument",c(t.expression),p,J]))}}(i.default.isExpressionStatement(t)||i.default.isReturnStatement(
t))&&(l=S(t,e)),i.default.isBinaryExpression(t)&&t.operatorToken.kind>=i.default.SyntaxKind.FirstAssignment&&t.operatorToken.kind<=i.default.SyntaxKind.LastAssignment&&
(l=JSON.stringify(["assignment",c(t.left),t.operatorToken.kind])),i.default.forEachChild(t,k)}}return k(e),l&&s.push(l),s.length?["TypeScript",...s]:[]}function G(e){
let r=JSON.parse(e),n=r?.source??r;if(!n||!["passed","warnings","failed"].includes(n.status)||!Array.isArray(n.diagnostics)||n.existing_diagnostics!==void 0)throw new Error(
"Expected a full JSON source report from a configured check without --baseline.");let o=new Map;for(let s of n.diagnostics){if(!s||!["warning","error"].includes(
s.severity)||![s.file,s.rule,s.message,s.source].every(l=>typeof l=="string"))throw new Error("The source baseline contains an invalid diagnostic.");if(s.severity===
"error"&&f(s.rule)){if(s.baseline_context===null)continue;if(typeof s.baseline_subject!="string"||!s.baseline_subject||!Array.isArray(s.baseline_context)||!s.baseline_context.
length||s.baseline_context.some(u=>typeof u!="string"))throw new Error("Capture a new full JSON source report with this checker version to record structural bas\
eline context.");let l=A(s);o.set(l,(o.get(l)??0)+1)}}return o}function H(e,r){let n=i.default.parseConfigFileTextToJson(e,r);if(n.error)throw new Error(i.default.
flattenDiagnosticMessageText(n.error.messageText,`
`));let a=n.config?.projects;if(!a||typeof a!="object"||Array.isArray(a))throw new Error("Expected an object of projects in angular.json.");return Object.entries(
a).map(([o,s])=>{let l=s?.sourceRoot??s?.root;if(typeof l!="string"||d.default.isAbsolute(l)||/[\\\u0000-\u001f<>:"|?*]/.test(l)||l.split("/").includes(".."))throw new Error(
`Expected a project-relative sourceRoot or root for Angular project ${o}.`);let u=d.default.posix.normalize(l),c=C(s,u);return{name:o,sourceRoot:u,...c?{styles:c}:
{}}})}0&&(module.exports={exceptableRules,fingerprint,isExceptableRule,readBaseline,templateOpeningContext,typescriptBaselineContext,withBaselineContext,withBaselineSubject,
workspaceSourceRoots});
