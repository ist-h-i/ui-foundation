"use strict";var Xo=Object.create;var En=Object.defineProperty;var es=Object.getOwnPropertyDescriptor;var ts=Object.getOwnPropertyNames;var ns=Object.getPrototypeOf,is=Object.prototype.hasOwnProperty;var Tn=(f,i)=>()=>{try{return i||f((i={exports:{}}).exports,i),i.exports}catch(u){throw i=0,u}},os=(f,i)=>{for(var u in i)En(f,u,{get:i[u],enumerable:!0})},fo=(f,i,u,r)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let c of ts(i))!is.call(f,c)&&c!==u&&En(f,c,{get:()=>i[c],enumerable:!(r=es(i,c))||r.enumerable});return f};var je=(f,i,u)=>(u=f!=null?Xo(ns(f)):{},fo(i||!f||!f.__esModule?En(u,"default",{value:f,enumerable:!0}):u,f)),ss=f=>fo(En({},"__esModule",{value:!0}),f);var an=Tn((As,mo)=>{mo.exports=require("./runtime.cjs").compiler("typescript")});var kn=Tn((Ls,go)=>{go.exports=require("./vendor/postcss.cjs").postcss});var ai=Tn((Ps,ho)=>{ho.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var Fo=Tn((Ds,yo)=>{yo.exports=require("./runtime.cjs").compiler("@angular/compiler")});var Ss={};os(Ss,{angularDeclarations:()=>bs,checkSources:()=>vs});module.exports=ss(Ss);var St=je(require("node:fs/promises"),1),Me=je(require("node:fs"),1),W=je(require("node:path"),1),
e=je(an(),1),xt=je(kn(),1),li=je(ai(),1),ee=je(Fo(),1),Se=require("./styles.cjs");var bo=require("./vendor/tailwindcss.cjs"),vo=je(kn(),1),So=je(require("./vendor/postcss-selector-parser.cjs"),1),Cn=je(require("./vendor/postcss-value-parser.cjs"),1),
xo=require("./styles.cjs"),as;function wo(){return as??=(async()=>{let f=await(0,bo.__unstable__loadDesignSystem)(""),i=[...f.utilities.keys("static"),...f.utilities.
keys("functional"),...(0,xo.fallbackUtilityRoots)()],u=new Map;return Object.assign(r=>{if(u.has(r))return u.get(r);let c=f.candidatesToCss([r])[0];if(!c){u.set(
r,void 0);return}let d=vo.default.parse(c),m=[];d.walkDecls(U=>{let K=U.parent;for(;K;){if(K.type==="rule"){let Q=!1;if((0,So.default)(re=>re.walkClasses(J=>{J.
value===r&&(Q=!0)})).processSync(K.selector),Q){m.push(U);break}}K=K.parent}});let s=f.parseCandidate(r)[0],g=s?.kind==="arbitrary"?s.value:s?.kind==="functiona\
l"&&s.value?.kind==="arbitrary"?s.value.value:void 0,C=new Set,b=s?.kind==="functional"||s?.kind==="arbitrary"?s.modifier:void 0,v=[g,b?.kind==="arbitrary"?b.value:
void 0].filter(U=>U!==void 0).join(" ");(0,Cn.default)(v).walk(U=>{if(U.type==="function"&&U.value==="var"){let K=U.nodes.find(Q=>Q.type==="word")?.value;K&&C.add(
K)}});let L=new Map(m.filter(U=>U.prop.startsWith("--tw-")).map(U=>[U.prop,U.value])),O=(U,K=new Set)=>{let Q=(0,Cn.default)(U);return Q.walk(re=>{if(re.type!==
"function"||re.value!=="var")return;let J=re.nodes.find(pe=>pe.type==="word")?.value;if(!J?.startsWith("--tw-")||C.has(J))return;let le=re.nodes.findIndex(pe=>pe.
type==="div"&&pe.value===","),oe=le<0?"":Cn.default.stringify(re.nodes.slice(le+1)),ue=K.has(J)?"":O(L.get(J)??oe,new Set([...K,J]));return Object.assign(re,{type:"\
word",value:ue}),!1}),Q.toString()},Z=[];for(let U of m){if(U.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(U.value)&&m.some(Q=>/^--tw-mask-.*-(size|position|color)$/.
test(Q.prop)))continue;if(!U.prop.startsWith("--tw-")){Z.push([U.prop,O(U.value)]);continue}let K;if(/^--tw-gradient-(from|via|to)$/.test(U.prop))K="color";else if(U.
prop.endsWith("-color"))K="color";else if(/^--tw-mask-.*-position$/.test(U.prop))K="mask-position";else if(/^--tw-mask-.*-size$/.test(U.prop))K="mask-size";else if(/^--tw-gradient-.*-position$/.
test(U.prop))K="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(U.prop)&&g!==void 0){Z.push(["outline-width",g]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(U.prop)?K=U.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(U.prop)?K="transform":U.prop==="--tw-font-weight"?K="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(U.prop)?K="box-shadow":U.prop==="--tw-text-shadow"?K="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(U.prop)&&(K="filter");K&&Z.push([K,O(U.value)])}return u.set(r,Z),Z},{disjointClassPrefix:r=>{if(!/^[a-z]+-$/.test(r))return!1;let c=r.slice(0,-1);return!i.
some(d=>d===c||d.startsWith(`${c}-`))},variantThresholds:r=>{let c=f.parseVariant(r);for(;c?.kind==="compound";)c=c.variant;return c?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(c.root)&&c.value?.kind==="arbitrary"?[c.value.value]:[]}})})()}var te=je(an(),1),Ue=f=>{for(;te.default.isParenthesizedExpression(f)||te.default.isAsExpression(f)||te.default.isTypeAssertionExpression(f)||te.default.isNonNullExpression(
f)||te.default.isSatisfiesExpression(f);)f=f.expression;return f};function ri(f){let i=Ue(f);return te.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&te.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===te.default.SyntaxKind.ThisKeyword&&!i.
expression.questionDotToken?i:void 0}function rs(f,i){let u=ri(f),r=ri(i);return!!u&&!!r&&u.expression.name.text===r.expression.name.text}function us(f){return te.default.
isBlock(f)?f.statements.length===1&&te.default.isReturnStatement(f.statements[0])&&f.statements[0].expression?Ue(f.statements[0].expression):void 0:Ue(f)}function rn(f,i){
let u=Ue(f);return te.default.isIdentifier(u)&&u.text===i}function Ot(f,i){let u=Ue(f);return te.default.isBinaryExpression(u)&&u.operatorToken.kind===i?u:void 0}
function ui(f,i){let u=Ue(f);return te.default.isStringLiteralLike(u)&&u.text===i}function Eo(f){return Ue(f).kind===te.default.SyntaxKind.NullKeyword}function ls(f,i){
if(!te.default.isIfStatement(f)||f.elseStatement)return!1;let u=Ot(f.expression,te.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Ot(u.left,te.default.SyntaxKind.
EqualsEqualsToken),c=Ot(u.right,te.default.SyntaxKind.EqualsEqualsEqualsToken),d=te.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.
statements[0]:f.thenStatement;return!!r&&rn(r.left,i)&&Eo(r.right)&&!!c&&rn(c.left,i)&&ui(c.right,"")&&te.default.isReturnStatement(d)&&!!d.expression&&ui(d.expression,
"")}function cs(f){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(f.text);if(!i)return!1;let u=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
r=i[1];for(let c=0;c<r.length;c++){let d=r[c];if(!u.has(d))return!1;if(r[c+1]==="-"&&c+2<r.length){let m=r[c+2],s=d.charCodeAt(0),g=m.charCodeAt(0);if(s>g)return!1;
for(let C=s;C<=g;C++)if(!u.has(String.fromCharCode(C)))return!1;c+=2}}return!0}function ds(f,i){if(!te.default.isIfStatement(f)||f.elseStatement)return!1;let u=Ot(
f.expression,te.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Ot(u.left,te.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!r||!te.default.isTypeOfExpression(
Ue(r.left))||!rn(Ue(r.left).expression,i)||!ui(r.right,"string"))return!1;let c=Ue(u.right);if(!te.default.isPrefixUnaryExpression(c)||c.operator!==te.default.SyntaxKind.
ExclamationToken)return!1;let d=Ue(c.operand);if(!te.default.isCallExpression(d)||d.arguments.length!==1||!rn(d.arguments[0],i)||d.questionDotToken||!te.default.
isPropertyAccessExpression(d.expression)||d.expression.name.text!=="test")return!1;let m=Ue(d.expression.expression);if(!te.default.isRegularExpressionLiteral(m)||
!cs(m))return!1;let s=te.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.statements[0]:f.thenStatement;return te.default.
isThrowStatement(s)}function ps(f,i){if(!te.default.isBlock(f))return!1;let u=f.statements;if(u.length!==3&&u.length!==4)return!1;let r=u[0];if(!te.default.isVariableStatement(
r)||!(r.declarationList.flags&te.default.NodeFlags.Const)||r.declarationList.declarations.length!==1)return!1;let c=r.declarationList.declarations[0];if(!te.default.
isIdentifier(c.name)||!c.initializer||!i.isTrustedInputRead(Ue(c.initializer)))return!1;let d=c.name.text,m=1;if(u.length===4&&!ls(u[m++],d)||!ds(u[m++],d))return!1;
let s=u[m];return te.default.isReturnStatement(s)&&!!s.expression&&rn(s.expression,d)}function To(f,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)
return!1;let u=us(f);if(!u||!te.default.isConditionalExpression(u)||!Eo(u.whenFalse))return!1;let r=ri(u.condition),c=Ot(u.whenTrue,te.default.SyntaxKind.PlusToken);
if(!r||!c||!rs(r,c.right)||!te.default.isStringLiteralLike(Ue(c.left)))return!1;let d=Ue(c.left).text;if(!i.utilities.disjointClassPrefix(d))return!1;let m=i.resolveComputed(
r);return!!m&&ps(m,i)}var jt=je(require("node:path"),1),ko=je(kn(),1),Co=je(ai(),1);function Ao(f,i,u,r,c,d){let m=new Set(f.entries);if(![...m].some(K=>i.has(K)))return;let s=new Set,g=new Map,C=new Set,b=new Set,v=new Set(c),L=d&&r!=="unknown"&&
f.entries.every(K=>i.has(K));function O(K,Q,re){try{let J=re?Co.default.parse(K):ko.default.parse(K);/\$|#\{|\\/.test(K)&&(L=!1),J.walkAtRules(le=>{if(le.name.toLowerCase()===
"property"&&v.add(le.params.trim()),m.has(Q)&&re&&le.parent===J&&le.name==="use"){let oe=/^(['"])(\.\/[\w/-]+)\1$/.exec(le.params);if(oe){let ue=jt.default.posix.
join(jt.default.posix.dirname(Q),oe[2]),pe=jt.default.posix.join(jt.default.posix.dirname(ue),"_"+jt.default.posix.basename(ue)+".scss");i.has(pe)&&!i.has(ue+".\
scss")&&s.add(pe)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(le.name)&&(L=!1)}),J.walkDecls(le=>{let oe=le.prop;if(!oe.startsWith(
"--"))return;let ue=le.parent;if(!m.has(Q)||ue?.type!=="rule"||ue.parent!==J||ue.selector!==":root"){b.add(oe);return}g.has(oe)&&C.add(oe);let pe=le.source.start;
g.set(oe,{value:le.value.trim(),root:{name:oe,file:Q,line:pe.line,column:pe.column}})})}catch{L=!1}}for(let[K,Q]of i)O(Q,K,K.endsWith(".scss"));for(let K of u)O(
K,"",!0);let Z=K=>{let Q=g.get(K),re=Q?.value;return!Q||!re||C.has(K)||v.has(K)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(re)||/\$|#\{|\\/.test(re)?
{complete:!1,candidates:[]}:{complete:L&&!b.has(K)&&r!=="unknown"&&!r.has(K),candidates:[{value:re,resolve:Z,root:Q.root}]}};return{lookup:K=>b.has(K)||r!=="unk\
nown"&&r.has(K)?{complete:!1,candidates:[]}:Z(K),partials:s}}var Wo=require("./report.cjs");var vt=je(require("node:path"),1),he=je(an(),1);var fs=["circle-check","circle-alert","info","search","x","chevron-right","chevron-down","copy","calendar","menu","plus","loader-circle"],Lo=[...fs,"folder"],Po="\
icons/lucide.ts";var An={basic:["action-control","core","forms","layout","disclosure","step-navigation","page-frame","navigation","feedback","data-table","selection","display","\
file-upload","dialog","dialog-variants","action-tools","navigation-menus","containers","overlays","notices","content","form-controls","date-controls","form-work\
flow","filters","collections","sortable-list","motion","trees","advanced-table","media","boards","file-browser","messaging","feature-models"],specialist:["map",
"chart","gantt","pdf-viewer","spreadsheet","diagram","scheduler","agenda","code-editor","rich-text-editor","markdown-editor","diff-viewer","json-viewer","qr-cod\
e","barcode"],named:{dialog:["Dialog","DialogTemplate","DialogCloseRequest","DialogCloseReason","DialogResult","DialogContext"]}};var Do=An.named;function No(f){return["icons.ts","icons/defaults.ts",...Lo.map(i=>`icons/${i}.ts`),...An.basic.map(i=>i+".ts"),...f.icons?.lucide_interop?[Po]:[],
...An.specialist.map(i=>i+".ts"),"index.ts"]}function Io(f){let{angularOutput:i,config:u,compilerHost:r,compilerOptions:c,resolutionCache:d,checker:m,fileKey:s,within:g,projectPath:C,resolveModule:b,warn:v}=f,
L=No(u).map(oe=>vt.default.join(i,oe)),O=new Set(L.map(s)),Z=s(vt.default.join(i,"index.ts")),U=new Map(Object.entries(Do).map(([oe,ue])=>[s(vt.default.join(i,oe+
".ts")),new Set(ue)]));function K(oe,ue){return Q(oe.text,ue,oe)}function Q(oe,ue,pe){return b(oe,ue,pe)?.resolvedFileName}let re;function J(){if(re)return re;re=
new Map;let oe=new Map;function ue(ce){let G=s(ce),X=oe.get(G);if(X)return X;let ge=[];if(oe.set(G,ge),!r.fileExists(ce))return ge;let ye=r.readFile(ce);if(ye===
void 0)return ge;let fe=he.default.createSourceFile(ce,ye,{languageVersion:he.default.ScriptTarget.Latest,impliedNodeFormat:he.default.getImpliedNodeFormatForFile(
ce,d.getPackageJsonInfoCache(),r,c)},!0);for(let Fe of fe.statements){if(!he.default.isExportDeclaration(Fe)||!Fe.moduleSpecifier||!he.default.isStringLiteralLike(
Fe.moduleSpecifier)||Fe.exportClause&&!he.default.isNamedExports(Fe.exportClause))continue;let Ce=K(Fe.moduleSpecifier,fe);!Ce||!g(i,Ce)||ge.push({target:Ce,names:Fe.
exportClause&&new Map(Fe.exportClause.elements.map(xe=>[xe.name.text,(xe.propertyName??xe.name).text]))})}return ge}for(let ce of L){let ge=function(ye,fe,Fe){let Ce=s(
ye),xe=G.get(Ce);xe||(xe=new Map,G.set(Ce,xe)),(fe===Fe||!xe.has(fe))&&xe.set(fe,Fe)};var pe=ge;let G=new Map,X=U.get(s(ce));for(let{target:ye,names:fe}of ue(ce))
if(fe){for(let[Fe,Ce]of fe)if(!(X&&!X.has(Fe))){ge(ye,Ce,Fe);for(let xe of ue(ye)){let at=xe.names?xe.names.get(Ce):Ce;at&&ge(xe.target,at,Fe)}}}re.set(ce,G)}return re}
function le(oe,ue,pe){let ce=m.getSymbolAtLocation(oe),G=[];if(ce&&ce.flags&he.default.SymbolFlags.Module)for(let X of m.getExportsOfModule(ce)){if(!ue.includes(
X.name))continue;let ge=X.flags&he.default.SymbolFlags.Alias?m.getAliasedSymbol(X):X,ye=ge.declarations?.[0]?.getSourceFile().fileName;ye&&g(i,ye)&&s(ye)!==pe&&
G.push({imported:X.name,original:ge.name,key:s(ye)})}return G}return function(ue){function pe(G,X=[],ge=!1){let ye=b(G.text,ue,G);ge||f.reviewValueImport(ue,G,ye);
let fe=ye?.resolvedFileName;if(!fe||!g(i,fe))return;let Fe=s(fe);if(O.has(Fe)){let xe=U.get(Fe);if(!xe||X.length&&X.every(at=>xe.has(at)))return;v(ue,G,`Only na\
med public exports are supported from ${C(fe)}.`,`Use named imports or re-exports of: ${[...xe].join(", ")}.`);return}let Ce="Use a public API where available, \
or request a public export for this dependency.";if(X.length){let xe=new Map,at=le(G,X,Fe),Tt;for(let[Ae,ze]of J()){let Be=s(Ae),qe=U.get(Be),Le=new Map(ze.get(
Fe));for(let{imported:Ee,original:I,key:j}of at){let gt=j===Be?I:ze.get(j)?.get(I);gt&&(!qe||qe.has(gt))&&!Le.has(Ee)&&Le.set(Ee,gt)}if(!X.some(Ee=>Le.has(Ee)))
continue;let tt=vt.default.relative(vt.default.dirname(ue.fileName),Ae).split(vt.default.sep).join("/").replace(/\.ts$/,""),kt=tt.startsWith("../")?tt:"./"+tt,zt=(G.
text.endsWith(".js")?[kt+".js",kt]:[kt,kt+".js"]).find(Ee=>{let I=Q(Ee,ue,G);return I!==void 0&&s(I)===Be});zt&&(Be!==Z?xe.set(zt,Le):X.every(Ee=>Le.has(Ee))&&(Tt=
zt))}let be=[...xe].find(([,Ae])=>X.every(ze=>Ae.has(ze))),Ie=X.map(Ae=>[...xe].find(([,ze])=>ze.has(Ae)));if(be){let[Ae,ze]=be,Be=X.map(qe=>ze.get(qe)===qe?qe:
`${ze.get(qe)} as ${qe}`);Ce=X.every(qe=>ze.get(qe)===qe)?`Import the same names from '${Ae}' instead.`:`Use the public exports { ${Be.join(", ")} } from '${Ae}\
'. Keep your local aliases.`}else Ie.every(Ae=>Ae!==void 0)?Ce="Split the import by feature: "+Ie.map(([Ae,ze],Be)=>`${ze.get(X[Be])} from '${Ae}'`).join(", ")+
".":Tt&&(Ce=`Use '${Tt}' only if the app resolves all specialist dependencies. Otherwise request a feature entry.`)}v(ue,G,`Import resolves to internal generate\
d file ${C(fe)}.`,Ce)}function ce(G){if(he.default.isImportDeclaration(G)&&he.default.isStringLiteralLike(G.moduleSpecifier)){let X=G.importClause?.namedBindings,
ge=X&&he.default.isNamedImports(X)&&!G.importClause?.name?X.elements:void 0,ye=G.importClause?.isTypeOnly||!!ge?.length&&ge.every(fe=>fe.isTypeOnly);pe(G.moduleSpecifier,
ge?.map(fe=>(fe.propertyName??fe.name).text),ye)}if(he.default.isExportDeclaration(G)&&G.moduleSpecifier&&he.default.isStringLiteralLike(G.moduleSpecifier)){let X=G.
exportClause,ge=X&&he.default.isNamedExports(X)?X.elements:void 0,ye=G.isTypeOnly||!!ge?.length&&ge.every(fe=>fe.isTypeOnly);pe(G.moduleSpecifier,ge?.map(fe=>(fe.
propertyName??fe.name).text),ye)}if(he.default.isImportTypeNode(G)&&he.default.isLiteralTypeNode(G.argument)&&he.default.isStringLiteralLike(G.argument.literal)){
let X=G.qualifier;for(;X&&he.default.isQualifiedName(X);)X=X.left;pe(G.argument.literal,X?[X.text]:[],!0)}he.default.isCallExpression(G)&&G.expression.kind===he.default.
SyntaxKind.ImportKeyword&&G.arguments[0]&&he.default.isStringLiteralLike(G.arguments[0])&&pe(G.arguments[0]),he.default.isImportEqualsDeclaration(G)&&he.default.
isExternalModuleReference(G.moduleReference)&&G.moduleReference.expression&&he.default.isStringLiteralLike(G.moduleReference.expression)&&pe(G.moduleReference.expression,
[],G.isTypeOnly),he.default.forEachChild(G,ce)}ce(ue)}}var ie=je(an(),1);function Vo(f,i,u){if(!u||!ie.default.isForStatement(f)||i.statements.at(-2)!==f||!ie.default.isThrowStatement(i.statements.at(-1)))return;let r=J=>{
for(;ie.default.isParenthesizedExpression(J)||ie.default.isAsExpression(J)||ie.default.isTypeAssertionExpression(J)||ie.default.isNonNullExpression(J)||ie.default.
isSatisfiesExpression(J);)J=J.expression;return J},c=(J,le)=>u.getSymbolAtLocation(J)===u.getSymbolAtLocation(le)&&!!u.getSymbolAtLocation(J),d=f.initializer,m=f.
condition,s=f.incrementor;if(!d||!ie.default.isVariableDeclarationList(d)||!(d.flags&ie.default.NodeFlags.Let)||d.declarations.length!==1)return;let g=d.declarations[0];
if(!ie.default.isIdentifier(g.name)||!g.initializer||!ie.default.isNumericLiteral(g.initializer)||Number(g.initializer.text)!==0||!m||!ie.default.isBinaryExpression(
m)||m.operatorToken.kind!==ie.default.SyntaxKind.LessThanToken||!ie.default.isIdentifier(m.left)||!c(m.left,g.name))return;let C=r(m.right);if(!ie.default.isPropertyAccessExpression(
C)||C.name.text!=="length"||!ie.default.isIdentifier(C.expression)||!s||!(ie.default.isPostfixUnaryExpression(s)||ie.default.isPrefixUnaryExpression(s))||s.operator!==
ie.default.SyntaxKind.PlusPlusToken||!ie.default.isIdentifier(s.operand)||!c(s.operand,g.name)||!ie.default.isBlock(f.statement)||f.statement.statements.length!==
2)return;let[b,v]=f.statement.statements;if(!b||!ie.default.isVariableStatement(b)||!(b.declarationList.flags&ie.default.NodeFlags.Const)||b.declarationList.declarations.
length!==1)return;let L=b.declarationList.declarations[0];if(!ie.default.isIdentifier(L.name)||!L.initializer)return;let O=r(L.initializer);if(!ie.default.isElementAccessExpression(
O)||!ie.default.isIdentifier(O.expression)||!c(O.expression,C.expression)||!ie.default.isIdentifier(O.argumentExpression)||!c(O.argumentExpression,g.name)||!v||
!ie.default.isIfStatement(v)||v.elseStatement)return;let Z=r(v.expression);if(!ie.default.isBinaryExpression(Z)||Z.operatorToken.kind!==ie.default.SyntaxKind.EqualsEqualsEqualsToken||
!ie.default.isIdentifier(Z.left)||!ie.default.isIdentifier(Z.right))return;let U=c(Z.left,L.name)?Z.right:c(Z.right,L.name)?Z.left:void 0;if(!U||c(U,L.name)||c(
U,g.name))return;let K=u.getSymbolAtLocation(U)?.valueDeclaration;if(!K||!(ie.default.isParameter(K)||ie.default.isVariableDeclaration(K)))return;let Q=v.thenStatement;
if(ie.default.isBlock(Q)){if(Q.statements.length!==1)return;Q=Q.statements[0]}if(!ie.default.isReturnStatement(Q)||!Q.expression)return;let re=r(Q.expression);if(!(!ie.default.
isIdentifier(re)||!c(re,L.name)))return{collection:C.expression,input:U}}var De=require("./application.cjs");var Ro={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
Foundation.alert.closeLabel":{},"uiFoundation.alertDialog.acknowledged":{},"uiFoundation.asyncRegion.retryAction":{},"uiFoundation.avatarGroup.showMoreCount":{count:[
"number"]},"uiFoundation.badge.count":{},"uiFoundation.barcode.unableToCreateABarcodeWithThisFormatContentAndSizeCheckTheRequiredNumberOfDigitsAndT":{},"uiFound\
ation.bottomSheet.decreaseHeight":{},"uiFoundation.bottomSheet.heightLabel":{},"uiFoundation.bottomSheet.increaseHeight":{},"uiFoundation.breadcrumb.breadcrumbs":{},
"uiFoundation.breadcrumb.omittedLevelCount":{count:["number"]},"uiFoundation.calendar.datesForLabel":{label:["string"]},"uiFoundation.calendar.monthNumber":{month:[
"number"]},"uiFoundation.calendar.nextMonthForCalendar":{},"uiFoundation.calendar.nextMonthForLabel":{label:["string"]},"uiFoundation.calendar.previousMonthForC\
alendar":{},"uiFoundation.calendar.previousMonthForLabel":{label:["string"]},"uiFoundation.calendar.selectMonthForLabel":{label:["string"]},"uiFoundation.calend\
ar.useTheArrowKeysToMoveByDayHomeAndEndToMoveWithinTheWeekAndPageUpAndPageDownToMov":{},"uiFoundation.card.collapse":{title:["string"]},"uiFoundation.card.expan\
d":{title:["string"]},"uiFoundation.card.loading":{},"uiFoundation.cascader.childItemsForLabel":{label:["string"]},"uiFoundation.cascader.chooseForLabel":{label:[
"string"]},"uiFoundation.cascader.clearForLabel":{label:["string"]},"uiFoundation.cascader.close":{},"uiFoundation.cascader.confirmThisPath":{},"uiFoundation.ca\
scader.loadingChildItemsForLabel":{label:["string"]},"uiFoundation.cascader.noSelection":{},"uiFoundation.cascader.onlyLeafItemsCanBeSelectedSelectAnItemAtTheEn\
dOfThePath":{},"uiFoundation.cascader.optionPathLabel":{path:["string"]},"uiFoundation.cascader.retryForLabel":{label:["string"]},"uiFoundation.cascader.selectA\
LeafItem":{},"uiFoundation.cascader.selectALevelForCascader":{},"uiFoundation.cascader.selectALevelForLabel":{label:["string"]},"uiFoundation.cascader.selection\
IsDisabled":{},"uiFoundation.cascader.selectionIsReadOnly":{},"uiFoundation.cascader.somePathsAreUnavailableOrHaveBeenDeletedReviewYourSelection":{},"uiFoundati\
on.cascader.thePathContainsADisabledItem":{},"uiFoundation.cascader.thisItemCannotBeSelected":{},"uiFoundation.cascader.topLevel":{},"uiFoundation.cascader.unav\
ailableItemLabel":{value:["string"]},"uiFoundation.cascader.useUpAndDownToMoveWithinALevelUseRightToMoveToAChildLevelOrLeftToReturnToTheParen":{},"uiFoundation.\
cascader.working":{},"uiFoundation.cascader.youCanAlsoSelectIntermediateItems":{},"uiFoundation.chart.chart":{},"uiFoundation.chart.checkTheAxisTypeAndRange":{},
"uiFoundation.chart.checkTheChartLocaleNumberFormatAndDate":{},"uiFoundation.chart.coordinates":{},"uiFoundation.chart.dataForLabel":{label:["string"]},"uiFound\
ation.chart.duplicateCategoryLabels":{},"uiFoundation.chart.duplicatePointIds":{},"uiFoundation.chart.invalidData":{},"uiFoundation.chart.invalidPointIds":{},"u\
iFoundation.chart.invalidSeriesIds":{},"uiFoundation.chart.invalidValue":{},"uiFoundation.chart.item":{},"uiFoundation.chart.legend":{},"uiFoundation.chart.miss\
ingCoordinates":{},"uiFoundation.chart.missingSeriesLabel":{},"uiFoundation.chart.negativeValue":{},"uiFoundation.chart.preparingTheChart":{},"uiFoundation.char\
t.selectForLabel":{label:["string"]},"uiFoundation.chart.selection":{},"uiFoundation.chart.series":{},"uiFoundation.chart.showSeriesForLabel":{label:["string"]},
"uiFoundation.chart.specifyTheTimeAxisTimeZone":{},"uiFoundation.chart.specifyTheTimeAxisTimeZoneInIts":{},"uiFoundation.chart.tooManyPoints":{},"uiFoundation.c\
hart.treeCycle":{},"uiFoundation.chart.treeTooDeep":{},"uiFoundation.chart.unableToRenderTheChartCheckTheDataTable":{},"uiFoundation.chart.unavailable":{},"uiFo\
undation.chart.unknownKind":{},"uiFoundation.chart.useCategoryAxesForBothAxesOfThe":{},"uiFoundation.chart.value":{},"uiFoundation.chart.valuesAndSelectionForLa\
bel":{label:["string"]},"uiFoundation.chart.verticalCoordinate":{},"uiFoundation.chat.conversation":{},"uiFoundation.chat.messageInputForLabel":{label:["string"]},
"uiFoundation.codeBlock.code":{},"uiFoundation.codeBlock.copyCode":{},"uiFoundation.codeBlock.formatFailed":{},"uiFoundation.codeBlock.text":{},"uiFoundation.co\
deEditor.preparingTheEditor":{},"uiFoundation.codeEditor.unableToPrepareTheEditorYourInputIsStillAvailable":{},"uiFoundation.collection.couldNotReadTheListKeyAn\
dDescription":{},"uiFoundation.collection.provideAValidUniqueKeyAndDescriptionFor":{},"uiFoundation.collection.selectionLimit":{limit:["number"]},"uiFoundation.\
collectionPresentation.provideADescriptionForTheList":{},"uiFoundation.collectionPresentation.thereAreNoItemsToDisplay":{},"uiFoundation.colorPicker.checkTheCol\
orFormatAndControlDescription":{},"uiFoundation.colorPicker.checkThePaletteSFormatOpacityAndDescriptionsAndCheckForDuplicates":{},"uiFoundation.colorPicker.choo\
seAColor":{},"uiFoundation.colorPicker.chooseAColorWithFullOpacity":{},"uiFoundation.colorPicker.chooseAnyColor":{},"uiFoundation.colorPicker.colorChoices":{},"\
uiFoundation.colorPicker.colorValue":{},"uiFoundation.colorPicker.enterAColorInHexRGBOrHSLFormat":{},"uiFoundation.colorPicker.noSelection":{},"uiFoundation.col\
orPicker.opacity":{},"uiFoundation.colorPicker.required":{},"uiFoundation.columnChooser.columnSettings":{},"uiFoundation.columnChooser.columnWidthLabel":{column:[
"string"],width:["number"]},"uiFoundation.columnChooser.leadingSide":{},"uiFoundation.columnChooser.pinColumnLabel":{column:["string"]},"uiFoundation.columnChoo\
ser.pinSelectLabel":{column:["string"]},"uiFoundation.columnChooser.resetColumnSettings":{},"uiFoundation.columnChooser.trailingSide":{},"uiFoundation.columnCho\
oser.unpinned":{},"uiFoundation.columnFilter.actionColumnConditionNumber":{column:["string","number"],number:["number"],action:["string"]},"uiFoundation.columnF\
ilter.addLabel":{column:["string"]},"uiFoundation.columnFilter.all":{},"uiFoundation.columnFilter.any":{},"uiFoundation.columnFilter.clearCriteria":{},"uiFounda\
tion.columnFilter.combineLabel":{column:["string"]},"uiFoundation.columnFilter.criterionLabel":{column:["string"]},"uiFoundation.columnFilter.criterionLabelNumb\
ered":{column:["string"],number:["number"]},"uiFoundation.columnFilter.dateEntered":{},"uiFoundation.columnFilter.matchAllHelp":{},"uiFoundation.columnFilter.ma\
tchAnyHelp":{},"uiFoundation.columnFilter.no":{},"uiFoundation.columnFilter.noCriteria":{},"uiFoundation.columnFilter.operatorLabel":{column:["string"]},"uiFoun\
dation.columnFilter.operatorLabelNumbered":{column:["string"],number:["number"]},"uiFoundation.columnFilter.regionLabel":{column:["string"]},"uiFoundation.colum\
nFilter.theIncompleteValueHasYetToBeAppliedTheLastValidFilterRemainsActive":{},"uiFoundation.columnFilter.yes":{},"uiFoundation.combobox.chooseASuggestionToConf\
irmYourEntry":{},"uiFoundation.combobox.chooseFromTheSuggestions":{},"uiFoundation.combobox.clearForLabel":{label:["string"]},"uiFoundation.combobox.clearForSel\
ectionInput":{},"uiFoundation.combobox.loadingSuggestions":{},"uiFoundation.combobox.optionsForLabel":{label:["string"]},"uiFoundation.combobox.suggestionsForLa\
bel":{label:["string"]},"uiFoundation.combobox.suggestionsForSelectionInputCount":{count:["number"]},"uiFoundation.combobox.youCanEnterYourOwnValue":{},"uiFound\
ation.commandPalette.availableCommands":{},"uiFoundation.commandPalette.close":{},"uiFoundation.commandPalette.closeDialog":{},"uiFoundation.commandPalette.comm\
andsCount":{count:["number"]},"uiFoundation.commandPalette.commandsForCommandPalette":{},"uiFoundation.commandPalette.noMatchingCommands":{},"uiFoundation.comma\
ndPalette.retry":{},"uiFoundation.commandPalette.retrySelectedCommand":{},"uiFoundation.commandPalette.runningTheCommand":{},"uiFoundation.commandPalette.search\
Commands":{},"uiFoundation.confirmDialog.cancel":{},"uiFoundation.confirmDialog.confirmation":{},"uiFoundation.confirmPopover.cancel":{},"uiFoundation.confirmPo\
pover.confirm":{},"uiFoundation.confirmPopover.working":{},"uiFoundation.copyButton.action":{},"uiFoundation.copyButton.failure":{},"uiFoundation.copyButton.suc\
cess":{},"uiFoundation.dataGrid.cannotPasteIntoADisabledRow":{},"uiFoundation.dataGrid.checkingTheClipboard":{},"uiFoundation.dataGrid.checkingTheSaveResultOfTh\
ePreviousEdit":{},"uiFoundation.dataGrid.checkingWhetherThePastedContentWasSaved":{},"uiFoundation.dataGrid.checkThatHierarchyRowsMatchTheDisplayedRows":{},"uiF\
oundation.dataGrid.checkTheRowsColumnsAndQuotationMarksInThePastedContent":{},"uiFoundation.dataGrid.collapseRowLabel":{row:["string"]},"uiFoundation.dataGrid.c\
opying":{},"uiFoundation.dataGrid.copySelectedCells":{},"uiFoundation.dataGrid.expandRowLabel":{row:["string"]},"uiFoundation.dataGrid.noData":{},"uiFoundation.\
dataGrid.pasteFailedWithRecovery":{message:["string"]},"uiFoundation.dataGrid.pasteIntoCell":{},"uiFoundation.dataGrid.provideADescriptionAndIDForTheGrid":{},"u\
iFoundation.dataGrid.retryPaste":{},"uiFoundation.dataGrid.saveOrCancelTheEditBeforePasting":{},"uiFoundation.dataGrid.selectedCellsCopied":{},"uiFoundation.dat\
aGrid.selectRowLabel":{row:["string"]},"uiFoundation.dataGrid.thePastedContentConfirmedByTheAppWasApplied":{},"uiFoundation.dataGrid.thePasteDestinationHasChang\
edReviewItAndTryAgain":{},"uiFoundation.dataGrid.thePasteDestinationHasNotBeenSavedSelectTheCellsAgain":{},"uiFoundation.dataGrid.theSelectionRowsColumnsOrEdits\
AtThePasteDestinationChangedWhileReadingReviewTheContent":{},"uiFoundation.dataGrid.unableToCopyYouCanTryAgain":{},"uiFoundation.dataGrid.unableToReadTheClipboa\
rdSelectACellAndTryPastingAgain":{},"uiFoundation.dataGrid.unavailable":{},"uiFoundation.dataGrid.useTheArrowKeysToMoveBetweenCellsHoldShiftAndPressAnArrowKeyTo\
SelectARangePressEnte":{},"uiFoundation.dataGrid.useTheLeftAndRightArrowKeysInTheFirstCellToCollapseOrExpandTheRowPressSpaceToSelect":{},"uiFoundation.dataTable\
View.actions":{},"uiFoundation.dataTableView.activeFilterCount":{count:["number"]},"uiFoundation.dataTableView.aggregateValue":{column:["string"],label:["string"],
value:["string"]},"uiFoundation.dataTableView.aggregateValueWithMissing":{column:["string"],label:["string"],value:["string"],known:["number"],missing:["number"],
missingLabel:["string"]},"uiFoundation.dataTableView.aTableIDAndCaptionAreRequired":{},"uiFoundation.dataTableView.average":{},"uiFoundation.dataTableView.check\
TheGroupingColumns":{},"uiFoundation.dataTableView.checkTheSummaryColumnsAndCalculationMethods":{},"uiFoundation.dataTableView.clearSearch":{},"uiFoundation.dat\
aTableView.close":{},"uiFoundation.dataTableView.columnBoundaryLabel":{column:["string"]},"uiFoundation.dataTableView.columnSettings":{},"uiFoundation.dataTable\
View.columnWidthLabel":{column:["string"],width:["number"]},"uiFoundation.dataTableView.configurationErrorDetails":{message:["string"]},"uiFoundation.dataTableV\
iew.couldNotLoadTheList":{},"uiFoundation.dataTableView.details":{},"uiFoundation.dataTableView.editRow":{},"uiFoundation.dataTableView.editRowLabel":{row:["str\
ing"]},"uiFoundation.dataTableView.emptyPage":{},"uiFoundation.dataTableView.expand":{},"uiFoundation.dataTableView.exportAndBulkActionsLabel":{caption:["string"]},
"uiFoundation.dataTableView.filterByColumn":{},"uiFoundation.dataTableView.knownCount":{},"uiFoundation.dataTableView.leadingSide":{},"uiFoundation.dataTableVie\
w.loadingTheList":{},"uiFoundation.dataTableView.loadMoreLabel":{caption:["string"]},"uiFoundation.dataTableView.maximum":{},"uiFoundation.dataTableView.minimum":{},
"uiFoundation.dataTableView.noData":{},"uiFoundation.dataTableView.noMatchingResults":{},"uiFoundation.dataTableView.open":{},"uiFoundation.dataTableView.pagina\
tionLabel":{caption:["string"]},"uiFoundation.dataTableView.pinColumnLabel":{column:["string"]},"uiFoundation.dataTableView.receivedRowSummary":{},"uiFoundation\
.dataTableView.reloadList":{},"uiFoundation.dataTableView.resetColumnSettings":{},"uiFoundation.dataTableView.rowActionsForLabel":{label:["string"]},"uiFoundati\
on.dataTableView.rowDetailsLabel":{row:["string"]},"uiFoundation.dataTableView.rowEditing":{},"uiFoundation.dataTableView.rowEditorLabel":{row:["string"]},"uiFo\
undation.dataTableView.rowGroupCount":{label:["string"],count:["number"]},"uiFoundation.dataTableView.searchAllColumns":{},"uiFoundation.dataTableView.searchRes\
ultSummary":{},"uiFoundation.dataTableView.selectAllOnThisPage":{},"uiFoundation.dataTableView.selectAllSearchResults":{},"uiFoundation.dataTableView.selection":{},
"uiFoundation.dataTableView.selectRowLabel":{row:["string"]},"uiFoundation.dataTableView.someRowsOrColumnsAreBeingEditedOrAreWaitingToSaveSaveOrCancelTheEditsTo\
ChangeTheSear":{},"uiFoundation.dataTableView.sortColumnLabel":{column:["string"]},"uiFoundation.dataTableView.sortColumnWithOrder":{column:["string"],marker:["\
string"]},"uiFoundation.dataTableView.summaryForThisPage":{},"uiFoundation.dataTableView.summaryOfAllReceivedRows":{},"uiFoundation.dataTableView.switchToStanda\
rdTable":{},"uiFoundation.dataTableView.tableRegionLabel":{caption:["string"]},"uiFoundation.dataTableView.theSameRowCannotBePinnedAtBothTheTopAndBottom":{},"ui\
Foundation.dataTableView.total":{},"uiFoundation.dataTableView.trailingSide":{},"uiFoundation.dataTableView.unavailable":{},"uiFoundation.dataTableView.unpinned":{},
"uiFoundation.dataTableView.useTheStandardTableForPinnedRowsOrColumnsSummariesNestedHeadersDetailsEditingOrRowAc":{},"uiFoundation.dataView.ascending":{},"uiFou\
ndation.dataView.checkTheListDisplaySettings":{},"uiFoundation.dataView.checkThePageSizeOptionsAndTheCurrentValue":{},"uiFoundation.dataView.clearSearch":{},"ui\
Foundation.dataView.descending":{},"uiFoundation.dataView.gridView":{},"uiFoundation.dataView.invalidPageSettings":{},"uiFoundation.dataView.itemsCount":{count:[
"number"]},"uiFoundation.dataView.itemsPerPage":{},"uiFoundation.dataView.listPage":{},"uiFoundation.dataView.listView":{},"uiFoundation.dataView.next":{},"uiFo\
undation.dataView.noMatchingItems":{},"uiFoundation.dataView.originalOrder":{},"uiFoundation.dataView.pageProgress":{page:["number"],total:["number"]},"uiFounda\
tion.dataView.pageUnavailable":{},"uiFoundation.dataView.previous":{},"uiFoundation.dataView.search":{},"uiFoundation.dataView.sortOrder":{},"uiFoundation.dateI\
nput.clearForDateInput":{},"uiFoundation.dateInput.clearLabel":{label:["string"]},"uiFoundation.datePicker.calendar":{},"uiFoundation.datePicker.calendarLabel":{
label:["string"]},"uiFoundation.datePicker.cancelDateSelection":{},"uiFoundation.datePicker.clearForDateInput":{},"uiFoundation.datePicker.clearLabel":{label:["\
string"]},"uiFoundation.datePicker.inputFormatHint":{format:["string"]},"uiFoundation.datePicker.openCalendarLabel":{label:["string"]},"uiFoundation.datePicker.\
selectDateLabel":{label:["string"]},"uiFoundation.dateRangePicker.calendarMonthLabel":{label:["string"],month:["number"]},"uiFoundation.dateRangePicker.chooseAn\
EndDate":{},"uiFoundation.dateRangePicker.chooseAStartDate":{},"uiFoundation.dateRangePicker.clearDateRange":{},"uiFoundation.dateRangePicker.endDateLabel":{label:[
"string"]},"uiFoundation.dateRangePicker.endpointsRequired":{},"uiFoundation.dateRangePicker.invalidEndpoint":{},"uiFoundation.dateRangePicker.invalidOrder":{},
"uiFoundation.dateRangePicker.outOfBounds":{},"uiFoundation.dateRangePicker.overDayLimit":{},"uiFoundation.dateRangePicker.requiredLabel":{label:["string"]},"ui\
Foundation.dateRangePicker.startDateLabel":{label:["string"]},"uiFoundation.dateRangePicker.unavailableDay":{},"uiFoundation.dateTimePicker.localTimeWithZone":{
zone:["string"]},"uiFoundation.dateTimePicker.timeZoneNotSet":{},"uiFoundation.dateTimePicker.valueWithZone":{zone:["string"],value:["string"]},"uiFoundation.de\
scriptions.emptyString":{},"uiFoundation.descriptions.unavailable":{},"uiFoundation.dialog.busy":{},"uiFoundation.dialog.closeAction":{},"uiFoundation.dialog.cl\
oseLabel":{},"uiFoundation.dialog.maximize":{},"uiFoundation.dialog.moveAction":{},"uiFoundation.dialog.moveInstructions":{},"uiFoundation.dialog.moveLabel":{},
"uiFoundation.dialog.resizeAction":{},"uiFoundation.dialog.resizeInstructions":{},"uiFoundation.dialog.resizeLabel":{},"uiFoundation.dialog.restoreSize":{},"uiF\
oundation.diffViewer.after":{},"uiFoundation.diffViewer.afterLabel":{label:["string"]},"uiFoundation.diffViewer.before":{},"uiFoundation.diffViewer.beforeLabel":{
label:["string"]},"uiFoundation.diffViewer.copied":{},"uiFoundation.diffViewer.copyChangedVersion":{},"uiFoundation.diffViewer.copying":{},"uiFoundation.diffVie\
wer.copyOriginalVersion":{},"uiFoundation.diffViewer.couldNotStartTheDiffEditorTheFullTextIsStillAvailable":{},"uiFoundation.diffViewer.differenceCount":{count:[
"number"]},"uiFoundation.diffViewer.differencesForDiffJson":{},"uiFoundation.diffViewer.matchesCount":{count:["number"]},"uiFoundation.diffViewer.nextDifference":{},
"uiFoundation.diffViewer.nextMatchInTheChangedVersion":{},"uiFoundation.diffViewer.nextMatchInTheOriginalVersion":{},"uiFoundation.diffViewer.reviewFullText":{},
"uiFoundation.diffViewer.searchDifferences":{},"uiFoundation.diffViewer.unableToCopyTryAgain":{},"uiFoundation.fileExplorer.actionRegionLabel":{label:["string"]},
"uiFoundation.fileExplorer.checkTheFolderStructure":{},"uiFoundation.fileExplorer.collapse":{},"uiFoundation.fileExplorer.download":{},"uiFoundation.fileExplore\
r.expand":{},"uiFoundation.fileExplorer.fileHasChildren":{},"uiFoundation.fileExplorer.files":{},"uiFoundation.fileExplorer.grid":{},"uiFoundation.fileExplorer.\
hierarchy":{},"uiFoundation.fileExplorer.hierarchyTooDeep":{},"uiFoundation.fileExplorer.invalidFileIds":{},"uiFoundation.fileExplorer.invalidHierarchy":{},"uiF\
oundation.fileExplorer.itemAndSize":{label:["string"],count:["number"]},"uiFoundation.fileExplorer.itemsForLabel":{label:["string"]},"uiFoundation.fileExplorer.\
itemWithoutSize":{label:["string"]},"uiFoundation.fileExplorer.list":{},"uiFoundation.fileExplorer.newName":{},"uiFoundation.fileExplorer.open":{},"uiFoundation\
.fileExplorer.requestDeletion":{},"uiFoundation.fileExplorer.requestNewFolder":{},"uiFoundation.fileExplorer.requestRename":{},"uiFoundation.fileExplorer.search\
Files":{},"uiFoundation.fileExplorer.theAppAppliesTheResultTheNameYouEnteredIsKeptIfAnErrorOccurs":{},"uiFoundation.fileExplorer.unknownFileKind":{},"uiFoundati\
on.fileExplorer.view":{},"uiFoundation.fileUpload.acceptedFormats":{formats:["string"]},"uiFoundation.fileUpload.anyFormat":{},"uiFoundation.fileUpload.chooseFi\
les":{},"uiFoundation.fileUpload.chooseFilesForTheForm":{},"uiFoundation.fileUpload.dropFilesHere":{},"uiFoundation.fileUpload.fileLimit":{count:["number"]},"ui\
Foundation.fileUpload.filesAcceptedAcceptedFilesRejectedRejected":{accepted:["number"],rejected:["number"]},"uiFoundation.fileUpload.multipleSelectionsAllowed":{},
"uiFoundation.fileUpload.noSizeLimit":{},"uiFoundation.fileUpload.oneAtATime":{},"uiFoundation.fileUpload.perFileLimit":{size:["string"]},"uiFoundation.fileUplo\
ad.rejectedCount":{},"uiFoundation.fileUpload.rejectedSize":{},"uiFoundation.fileUpload.rejectedType":{},"uiFoundation.fileUpload.theFileExceedsTheSizeLimit":{},
"uiFoundation.fileUpload.theFileFormatIsNotAccepted":{},"uiFoundation.fileUpload.tooManyFiles":{},"uiFoundation.fileUpload.useAnArrayOfFileObjectsAsThe":{},"uiF\
oundation.filterBuilder.addCriteriaGroup":{},"uiFoundation.filterBuilder.addCriterion":{},"uiFoundation.filterBuilder.all":{},"uiFoundation.filterBuilder.any":{},
"uiFoundation.filterBuilder.checkingWhetherTheChangesWereSaved":{},"uiFoundation.filterBuilder.checkTheCriteriaFieldIdsDescriptionsAndTypes":{},"uiFoundation.fi\
lterBuilder.checkTheCriteriaGroupAndItsAndOr":{},"uiFoundation.filterBuilder.checkTheCriteriaStructureForInvalidEntriesOr":{},"uiFoundation.filterBuilder.checkT\
heCriterionFieldAndOperator":{},"uiFoundation.filterBuilder.checkTheOptionValuesAndDescriptionsAndLook":{},"uiFoundation.filterBuilder.chooseAFieldForTheCriteri\
on":{},"uiFoundation.filterBuilder.chooseAnOperatorSupportedByThisField":{},"uiFoundation.filterBuilder.chooseYesOrNo":{},"uiFoundation.filterBuilder.clearCrite\
ria":{},"uiFoundation.filterBuilder.combineCriteria":{},"uiFoundation.filterBuilder.conditionRequired":{},"uiFoundation.filterBuilder.criteriaSaved":{},"uiFound\
ation.filterBuilder.enterAFiniteNumber":{},"uiFoundation.filterBuilder.enterAValidDateInYyyyMmDd":{},"uiFoundation.filterBuilder.item":{},"uiFoundation.filterBu\
ilder.matchAllAND":{},"uiFoundation.filterBuilder.matchAnyOR":{},"uiFoundation.filterBuilder.nestedConditions":{},"uiFoundation.filterBuilder.no":{},"uiFoundati\
on.filterBuilder.operator":{},"uiFoundation.filterBuilder.operatorAfter":{},"uiFoundation.filterBuilder.operatorBefore":{},"uiFoundation.filterBuilder.operatorC\
ontains":{},"uiFoundation.filterBuilder.operatorEq":{},"uiFoundation.filterBuilder.operatorGt":{},"uiFoundation.filterBuilder.operatorGte":{},"uiFoundation.filt\
erBuilder.operatorLt":{},"uiFoundation.filterBuilder.operatorLte":{},"uiFoundation.filterBuilder.operatorMissing":{},"uiFoundation.filterBuilder.operatorNeq":{},
"uiFoundation.filterBuilder.operatorPresent":{},"uiFoundation.filterBuilder.operatorStartsWith":{},"uiFoundation.filterBuilder.provideAValueForTheCriterion":{},
"uiFoundation.filterBuilder.provideTheOptionsAsAnArray":{},"uiFoundation.filterBuilder.remove":{},"uiFoundation.filterBuilder.removeSavedFilters":{},"uiFoundati\
on.filterBuilder.restoreSavedFilters":{},"uiFoundation.filterBuilder.saveCriteria":{},"uiFoundation.filterBuilder.selectAField":{},"uiFoundation.filterBuilder.s\
electAnOperator":{},"uiFoundation.filterBuilder.selectAValue":{},"uiFoundation.filterBuilder.theCriteriaChangedTheResultOfTheEarlierSaveWasKeptSeparateFromThisE\
dit":{},"uiFoundation.filterBuilder.unconfiguredGroupsAreExcludedFromFilters":{},"uiFoundation.filterBuilder.useACriteriaGroupAtTheRoot":{},"uiFoundation.filter\
Builder.useAUniqueNonemptyStringForEachCriterion":{},"uiFoundation.filterBuilder.value":{},"uiFoundation.filterBuilder.yes":{},"uiFoundation.filterChips.applied\
Criteria":{},"uiFoundation.filterChips.clearAllCriteria":{},"uiFoundation.filterChips.criterionWithoutValue":{column:["string"],operator:["string"]},"uiFoundati\
on.filterChips.criterionWithValue":{column:["string"],operator:["string"],value:["string"]},"uiFoundation.filterChips.no":{},"uiFoundation.filterChips.removeCri\
terion":{criterion:["string"]},"uiFoundation.filterChips.removeSearch":{search:["string"]},"uiFoundation.filterChips.thereAreNoActiveFilters":{},"uiFoundation.f\
ilterChips.yes":{},"uiFoundation.floatingActionButton.menuLabel":{},"uiFoundation.flowEditor.actions":{},"uiFoundation.flowEditor.addNode":{},"uiFoundation.flow\
Editor.autoLayout":{},"uiFoundation.flowEditor.connect":{},"uiFoundation.flowEditor.connection":{},"uiFoundation.flowEditor.connectionUnknownNode":{},"uiFoundat\
ion.flowEditor.couldNotCalculateTheLayoutTheCurrentDiagramHasBeenKept":{},"uiFoundation.flowEditor.destination":{},"uiFoundation.flowEditor.diagramForLabel":{label:[
"string"]},"uiFoundation.flowEditor.editorForLabel":{label:["string"]},"uiFoundation.flowEditor.emptyNodeLabel":{},"uiFoundation.flowEditor.flow":{},"uiFoundati\
on.flowEditor.horizontalPosition":{},"uiFoundation.flowEditor.horizontalPositionForDiagramForLabel":{label:["string"]},"uiFoundation.flowEditor.invalidConnectio\
nIds":{},"uiFoundation.flowEditor.invalidDiagram":{},"uiFoundation.flowEditor.invalidNodeCoordinates":{},"uiFoundation.flowEditor.invalidNodeIds":{},"uiFoundati\
on.flowEditor.labelForDiagram":{},"uiFoundation.flowEditor.labelForLabel":{label:["string"]},"uiFoundation.flowEditor.newNode":{},"uiFoundation.flowEditor.node":{},
"uiFoundation.flowEditor.nodeEditError":{node:["string"],field:["string"],problem:["string"]},"uiFoundation.flowEditor.nodeLabelAndPosition":{},"uiFoundation.fl\
owEditor.nodeLabelRequired":{},"uiFoundation.flowEditor.nodePositionRange":{},"uiFoundation.flowEditor.removeConnection":{},"uiFoundation.flowEditor.removeForLa\
bel":{label:["string"]},"uiFoundation.flowEditor.selection":{},"uiFoundation.flowEditor.setTheZoomLevelToAValueBetween025And4":{},"uiFoundation.flowEditor.sourc\
e":{},"uiFoundation.flowEditor.verticalPosition":{},"uiFoundation.flowEditor.verticalPositionForDiagramForLabel":{label:["string"]},"uiFoundation.flowEditor.zoo\
m":{},"uiFoundation.flowEditor.zoomIn":{},"uiFoundation.flowEditor.zoomOut":{},"uiFoundation.formActions.cancel":{},"uiFoundation.formActions.formActions":{},"u\
iFoundation.formActions.resetInput":{},"uiFoundation.formActions.send":{},"uiFoundation.formDialog.cancel":{},"uiFoundation.formDialog.closeWithoutSaving":{},"u\
iFoundation.formDialog.closeWithUnsavedChanges":{},"uiFoundation.formDialog.keepEditing":{},"uiFoundation.formDialog.save":{},"uiFoundation.formDialog.saving":{},
"uiFoundation.formErrorSummary.checkYourInput":{},"uiFoundation.formField.optional":{},"uiFoundation.formField.required":{},"uiFoundation.gallery.carousel":{},"\
uiFoundation.gallery.imageToShow":{},"uiFoundation.gallery.next":{},"uiFoundation.gallery.noImages":{},"uiFoundation.gallery.previous":{},"uiFoundation.gallery.\
slide":{},"uiFoundation.gallery.startSlideshow":{},"uiFoundation.gallery.stopSlideshow":{},"uiFoundation.gantt.checkTheDateRangeAndEnterProgressFrom0To100YourIn\
putIsStillAvailable":{},"uiFoundation.gantt.couldNotDrawTheGanttChartReviewTheTaskTable":{},"uiFoundation.gantt.dateRangeDependenciesAndProgress":{},"uiFoundati\
on.gantt.dayScale":{},"uiFoundation.gantt.dependency":{},"uiFoundation.gantt.dependencyCycle":{},"uiFoundation.gantt.diagramLabel":{label:["string"]},"uiFoundat\
ion.gantt.editTaskProgressLabel":{label:["string"]},"uiFoundation.gantt.end":{},"uiFoundation.gantt.ganttChart":{},"uiFoundation.gantt.invalidCivilDate":{},"uiF\
oundation.gantt.invalidDependencyIds":{},"uiFoundation.gantt.invalidProgress":{},"uiFoundation.gantt.invalidTaskIds":{},"uiFoundation.gantt.invalidTaskOrder":{},
"uiFoundation.gantt.month":{},"uiFoundation.gantt.none":{},"uiFoundation.gantt.progress":{},"uiFoundation.gantt.start":{},"uiFoundation.gantt.task":{},"uiFounda\
tion.gantt.taskEndLabel":{label:["string"]},"uiFoundation.gantt.taskProgressLabel":{label:["string"]},"uiFoundation.gantt.taskRegionLabel":{label:["string"]},"u\
iFoundation.gantt.taskStartLabel":{label:["string"]},"uiFoundation.gantt.timeline":{},"uiFoundation.gantt.unavailable":{},"uiFoundation.gantt.unknownDependency":{},
"uiFoundation.gantt.week":{},"uiFoundation.gridList.checkTheColumnCountAndItemWidth":{},"uiFoundation.gridList.clearListSelection":{},"uiFoundation.gridList.sel\
ectAllItemsInTheList":{},"uiFoundation.gridList.selectForLabel":{label:["string"]},"uiFoundation.gridList.thereAreNoItemsToDisplay":{},"uiFoundation.gridList.us\
eAUniqueStringOrFiniteNumberForEachItemKey":{},"uiFoundation.image.decorativeImage":{},"uiFoundation.image.loadFailed":{label:["string"]},"uiFoundation.image.re\
loadImage":{},"uiFoundation.imageCompare.afterLoadFailed":{},"uiFoundation.imageCompare.beforeLoadFailed":{},"uiFoundation.imageCompare.comparisonBoundary":{},"\
uiFoundation.imageCompare.showAfterPercent":{position:["number"]},"uiFoundation.imageCropper.applyCrop":{},"uiFoundation.imageCropper.aspectRatio":{},"uiFoundat\
ion.imageCropper.aspectRatioChanged":{},"uiFoundation.imageCropper.chooseACropAreaInsideTheImageWith":{},"uiFoundation.imageCropper.couldNotCreateTheCropCheckTh\
eCropAreaAndTryAgain":{},"uiFoundation.imageCropper.couldNotDetermineTheImageDimensions":{},"uiFoundation.imageCropper.couldNotLoadTheImageCheckItsFormatAndData\
ThenSelectItAgain":{},"uiFoundation.imageCropper.creatingTheCrop":{},"uiFoundation.imageCropper.cropCreated":{},"uiFoundation.imageCropper.customRatio":{},"uiFo\
undation.imageCropper.freeform":{},"uiFoundation.imageCropper.height":{},"uiFoundation.imageCropper.imageRotated":{},"uiFoundation.imageCropper.loadingTheImage":{},
"uiFoundation.imageCropper.resetCropArea":{},"uiFoundation.imageCropper.rotateRight90":{},"uiFoundation.imageCropper.rotationDegrees":{angle:["number"]},"uiFoun\
dation.imageCropper.selectAnImage":{},"uiFoundation.imageCropper.setTheCropAreaUsingImageCoordinatesOrDragAcrossTheImageFromStartToEnd":{},"uiFoundation.imageCr\
opper.theCropAreaDoesNotMatchTheSelected":{},"uiFoundation.imageCropper.width":{},"uiFoundation.imageCropper.youCanAdjustTheCropArea":{},"uiFoundation.imageGall\
ery.showImage":{position:["number"],description:["string"]},"uiFoundation.imageViewer.imageDisplayArea":{},"uiFoundation.imageViewer.imageViewer":{},"uiFoundati\
on.imageViewer.nextImage":{},"uiFoundation.imageViewer.noImages":{},"uiFoundation.imageViewer.previousImage":{},"uiFoundation.imageViewer.resetView":{},"uiFound\
ation.imageViewer.rotateRight90":{},"uiFoundation.imageViewer.rotationDegrees":{angle:["number"]},"uiFoundation.imageViewer.zoom":{},"uiFoundation.infiniteScrol\
l.allItemsAreDisplayed":{},"uiFoundation.infiniteScroll.checkTheAreaThatTriggersAutomaticLoadingYouCanStillLoadMoreItemsManually":{},"uiFoundation.infiniteScrol\
l.loading":{},"uiFoundation.infiniteScroll.loadMore":{},"uiFoundation.infiniteScroll.provideADescriptionForLoadingMoreItems":{},"uiFoundation.infiniteScroll.ret\
ry":{},"uiFoundation.inlineEdit.cancel":{},"uiFoundation.inlineEdit.checkingWhetherTheChangesWereSaved":{},"uiFoundation.inlineEdit.checkTheEditorDescriptionRow\
CountAndCharacterLimit":{},"uiFoundation.inlineEdit.couldNotFinishValidatingTheInput":{},"uiFoundation.inlineEdit.edit":{},"uiFoundation.inlineEdit.enterAValue":{},
"uiFoundation.inlineEdit.enterNoMoreThanUi0Characters":{ui0:["string","number"]},"uiFoundation.inlineEdit.noInput":{},"uiFoundation.inlineEdit.required":{},"uiF\
oundation.inlineEdit.save":{},"uiFoundation.jsonViewer.collapseLabel":{label:["string"]},"uiFoundation.jsonViewer.copied":{},"uiFoundation.jsonViewer.copying":{},
"uiFoundation.jsonViewer.copyOriginalText":{},"uiFoundation.jsonViewer.emptySource":{},"uiFoundation.jsonViewer.expandLabel":{label:["string"]},"uiFoundation.js\
onViewer.hierarchy":{},"uiFoundation.jsonViewer.parseErrorAtOffset":{code:["string"],offset:["number"]},"uiFoundation.jsonViewer.rootLabel":{},"uiFoundation.jso\
nViewer.searchJSON":{},"uiFoundation.jsonViewer.sourceTooLarge":{},"uiFoundation.jsonViewer.treeForLabel":{label:["string"]},"uiFoundation.jsonViewer.treeLimit":{},
"uiFoundation.jsonViewer.type":{},"uiFoundation.jsonViewer.unableToCopyTryAgain":{},"uiFoundation.jsonViewer.value":{},"uiFoundation.kanban.cardMoveUnavailable":{},
"uiFoundation.kanban.destination":{},"uiFoundation.kanban.destinationForKanbanForLabel":{label:["string"]},"uiFoundation.kanban.invalidBoard":{},"uiFoundation.k\
anban.invalidCardIds":{},"uiFoundation.kanban.invalidCardPosition":{},"uiFoundation.kanban.invalidColumnIds":{},"uiFoundation.kanban.invalidColumnLimit":{},"uiF\
oundation.kanban.moveEarlierForLabel":{label:["string"]},"uiFoundation.kanban.moveLaterForKanban":{},"uiFoundation.kanban.moveLaterForLabel":{label:["string"]},
"uiFoundation.kanban.previous":{},"uiFoundation.kanban.targetColumnFull":{},"uiFoundation.kanban.taskBoard":{},"uiFoundation.kanban.unableToMove":{},"uiFoundati\
on.kanban.unknownCardColumn":{},"uiFoundation.knob.decreaseLabel":{label:["string"]},"uiFoundation.knob.increaseLabel":{label:["string"]},"uiFoundation.listbox.\
clearVisible":{},"uiFoundation.listbox.invalidControlIdentity":{},"uiFoundation.listbox.invalidOptions":{},"uiFoundation.listbox.invalidSearchLocale":{},"uiFoun\
dation.listbox.invalidSelection":{},"uiFoundation.listbox.invalidSelectionLimit":{},"uiFoundation.listbox.invalidVirtualConfiguration":{},"uiFoundation.listbox.\
multipleValueRequired":{},"uiFoundation.listbox.noOptions":{},"uiFoundation.listbox.noSearchResults":{},"uiFoundation.listbox.searchLabel":{},"uiFoundation.list\
box.selectedCount":{count:["number"]},"uiFoundation.listbox.selectedCountWithInvalidSelection":{count:["number"]},"uiFoundation.listbox.selectionRequired":{},"u\
iFoundation.listbox.selectVisible":{},"uiFoundation.listbox.singleValueRequired":{},"uiFoundation.mapView.couldNotDrawTheMapCheckTheListOfMarkersAndRegions":{},
"uiFoundation.mapView.invalidCamera":{},"uiFoundation.mapView.invalidData":{},"uiFoundation.mapView.invalidMarker":{},"uiFoundation.mapView.invalidObjectIds":{},
"uiFoundation.mapView.invalidRegionPolygon":{},"uiFoundation.mapView.mapForLabel":{label:["string"]},"uiFoundation.mapView.mapForMap":{},"uiFoundation.mapView.m\
arkersAndRegions":{},"uiFoundation.mapView.missingRegionPolygon":{},"uiFoundation.mapView.partOfTheMapCouldNotBeDisplayedCheckTheListOfMarkersAndRegions":{},"ui\
Foundation.mapView.preparingTheMap":{},"uiFoundation.mapView.regionsForLabel":{label:["string"]},"uiFoundation.mapView.zoomIn":{},"uiFoundation.mapView.zoomOut":{},
"uiFoundation.mapView.zoomValue":{zoom:["number"]},"uiFoundation.markdownEditor.edit":{},"uiFoundation.markdownEditor.markdownDisplay":{},"uiFoundation.markdown\
Editor.markdownForLabel":{label:["string"]},"uiFoundation.markdownEditor.preview":{},"uiFoundation.markdownEditor.splitView":{},"uiFoundation.maskedInput.checkF\
orCharactersThatDoNotMatchTheInputFormat":{},"uiFoundation.maskedInput.checkTheInputFormatAndThePlaceholderCharacter":{},"uiFoundation.maskedInput.inputFormat":{},
"uiFoundation.maskedInput.theInputIsIncomplete":{},"uiFoundation.masonry.checkTheColumnCountAndItemWidth":{},"uiFoundation.mediaPlayer.captions":{},"uiFoundatio\
n.mediaPlayer.couldNotPlayTheMediaCheckItsFormatAndAvailabilityThenTryAgain":{},"uiFoundation.mediaPlayer.couldNotSwitchToFullScreen":{},"uiFoundation.mediaPlay\
er.doubleSpeed":{},"uiFoundation.mediaPlayer.fullScreen":{},"uiFoundation.mediaPlayer.halfSpeed":{},"uiFoundation.mediaPlayer.loading":{},"uiFoundation.mediaPla\
yer.noCaptions":{},"uiFoundation.mediaPlayer.normalSpeed":{},"uiFoundation.mediaPlayer.oneAndHalfSpeed":{},"uiFoundation.mediaPlayer.pause":{},"uiFoundation.med\
iaPlayer.pausedOrStopped":{},"uiFoundation.mediaPlayer.play":{},"uiFoundation.mediaPlayer.playbackPosition":{},"uiFoundation.mediaPlayer.playbackSpeed":{},"uiFo\
undation.mediaPlayer.playing":{},"uiFoundation.mediaPlayer.reloadMedia":{},"uiFoundation.mediaPlayer.stop":{},"uiFoundation.mediaPlayer.stopped":{},"uiFoundatio\
n.mediaPlayer.transcript":{},"uiFoundation.mediaPlayer.unableToLoadTheMediaCheckTheSourceAndFormatThenTryAgain":{},"uiFoundation.mediaPlayer.volume":{},"uiFound\
ation.megaMenu.close":{},"uiFoundation.megaMenu.openForLabel":{label:["string"]},"uiFoundation.menu.backToParentMenu":{},"uiFoundation.menu.targetForLabel":{label:[
"string"]},"uiFoundation.messageComposer.attachments":{},"uiFoundation.messageComposer.attachmentsToSend":{},"uiFoundation.messageComposer.couldNotConfirmWhethe\
rTheMessageWasSentYourInputHasBeenKeptCheckTheResultInTheApp":{},"uiFoundation.messageComposer.enterAMessage":{},"uiFoundation.messageComposer.remove":{},"uiFou\
ndation.messageComposer.removeAttachmentForLabel":{label:["string"]},"uiFoundation.messageComposer.send":{},"uiFoundation.messageComposer.sending":{},"uiFoundat\
ion.messageComposer.sizeUnavailable":{},"uiFoundation.messageList.attachmentsForLabel":{label:["string"]},"uiFoundation.messageList.attachmentSize":{count:["num\
ber"]},"uiFoundation.messageList.conversation":{},"uiFoundation.messageList.couldNotConfirmTheLoadResultTheCurrentConversationHasBeenKept":{},"uiFoundation.mess\
ageList.couldNotLoadEarlierMessagesTryAgain":{},"uiFoundation.messageList.invalidAttachmentIds":{},"uiFoundation.messageList.invalidAttachmentSize":{},"uiFounda\
tion.messageList.invalidData":{},"uiFoundation.messageList.invalidMessageIds":{},"uiFoundation.messageList.loadEarlierMessages":{},"uiFoundation.messageList.loa\
ding":{},"uiFoundation.messageList.resendMessageForLabel":{label:["string"]},"uiFoundation.messageList.sendDraft":{},"uiFoundation.messageList.sendFailed":{},"u\
iFoundation.messageList.sendSending":{},"uiFoundation.messageList.sendSent":{},"uiFoundation.messageList.sendUnknown":{},"uiFoundation.messageList.sizeUnavailab\
le":{},"uiFoundation.messageList.unknownSendState":{},"uiFoundation.meter.unavailable":{},"uiFoundation.meterGroup.availableForLabel":{label:["string"]},"uiFoun\
dation.meterGroup.unavailableCount":{count:["number"]},"uiFoundation.multiSelect.clearSelection":{},"uiFoundation.multiSelect.deselectForLabel":{label:["string"]},
"uiFoundation.multiSelect.noMatchingSuggestions":{},"uiFoundation.multiSelect.options":{},"uiFoundation.multiSelect.required":{},"uiFoundation.multiSelect.searc\
hSuggestionsForLabel":{label:["string"]},"uiFoundation.multiSelect.selectAllShown":{},"uiFoundation.multiSelect.selectedCount":{count:["number"]},"uiFoundation.\
multiSelect.selectedCountWithLimit":{count:["number"],limit:["number"]},"uiFoundation.notificationCenter.allCategories":{},"uiFoundation.notificationCenter.allS\
tatuses":{},"uiFoundation.notificationCenter.categoryFilter":{},"uiFoundation.notificationCenter.delete":{},"uiFoundation.notificationCenter.deleteLabel":{title:[
"string"]},"uiFoundation.notificationCenter.empty":{},"uiFoundation.notificationCenter.loading":{},"uiFoundation.notificationCenter.loadMore":{},"uiFoundation.n\
otificationCenter.markRead":{},"uiFoundation.notificationCenter.markReadLabel":{title:["string"]},"uiFoundation.notificationCenter.markUnread":{},"uiFoundation.\
notificationCenter.markUnreadLabel":{title:["string"]},"uiFoundation.notificationCenter.read":{},"uiFoundation.notificationCenter.retry":{},"uiFoundation.notifi\
cationCenter.status":{visible:["number"],unread:["number"],loading:["string","null"]},"uiFoundation.notificationCenter.statusFilter":{},"uiFoundation.notificati\
onCenter.unread":{},"uiFoundation.numberInput.checkTheNumberLocaleSettings":{},"uiFoundation.numberInput.checkTheNumberRangeSettings":{},"uiFoundation.numberInp\
ut.enterAPositiveStepSize":{},"uiFoundation.numberInput.enterAWholeNumberOfDecimalPlacesFrom0To100":{},"uiFoundation.numberInput.formattedNumber":{value:["strin\
g"]},"uiFoundation.numberInput.formattedNumberWithUnit":{value:["string"],unit:["string"]},"uiFoundation.numericField.invalidIncrement":{step:["number"]},"uiFou\
ndation.numericField.invalidRangeOrder":{},"uiFoundation.numericField.numericValueRequired":{},"uiFoundation.numericField.rangeEndpointsRequired":{},"uiFoundati\
on.numericField.valueOutsideRange":{min:["number"],max:["number"]},"uiFoundation.numericFieldControl.checkTheMinimumMaximumAndPositiveStepSize":{},"uiFoundation\
.numericFieldControl.checkTheValue":{},"uiFoundation.numericFieldControl.useUniqueValuesWithinTheRangeForTickMarks":{},"uiFoundation.organizationChart.childOrga\
nizationsHaveNotBeenLoadedPassTheLoadedHierarchyFromTheApp":{},"uiFoundation.organizationChart.collapseChildOrganizations":{},"uiFoundation.organizationChart.co\
llapseLabel":{label:["string"]},"uiFoundation.organizationChart.expandChildOrganizations":{},"uiFoundation.organizationChart.expandLabel":{label:["string"]},"ui\
Foundation.organizationChart.suborganizationsForLabel":{label:["string"]},"uiFoundation.organizationChart.thereAreNoOrganizationItems":{},"uiFoundation.otpInput\
.alphanumericLength":{count:["number"],total:["number"]},"uiFoundation.oTPInput.checkTheRequiredLengthAndCharacterType":{},"uiFoundation.oTPInput.enterALengthFr\
om1To64Characters":{},"uiFoundation.otpInput.numericLength":{count:["number"],total:["number"]},"uiFoundation.pageFrame.sidebarLabel":{},"uiFoundation.paginatio\
n.chooseAPage":{},"uiFoundation.pagination.first":{},"uiFoundation.pagination.firstPage":{},"uiFoundation.pagination.itemsCount":{count:["number"]},"uiFoundatio\
n.pagination.itemsPerPage":{},"uiFoundation.pagination.last":{},"uiFoundation.pagination.lastPage":{},"uiFoundation.pagination.next":{},"uiFoundation.pagination\
.nextPage":{},"uiFoundation.pagination.noPages":{},"uiFoundation.pagination.pageInformationIsUnavailable":{},"uiFoundation.pagination.pageProgress":{page:["numb\
er"],total:["number"]},"uiFoundation.pagination.previous":{},"uiFoundation.pagination.previousPage":{},"uiFoundation.panel.collapse":{},"uiFoundation.panel.expa\
nd":{},"uiFoundation.passwordInput.hide":{},"uiFoundation.passwordInput.hidePassword":{},"uiFoundation.passwordInput.show":{},"uiFoundation.passwordInput.showPa\
ssword":{},"uiFoundation.passwordInput.strengthMedium":{},"uiFoundation.passwordInput.strengthStrong":{},"uiFoundation.passwordInput.strengthWeak":{},"uiFoundat\
ion.passwordInput.unrated":{},"uiFoundation.pDFViewer.downloadPDF":{},"uiFoundation.pDFViewer.loadingPDF":{},"uiFoundation.pDFViewer.nextPage":{},"uiFoundation.\
pDFViewer.page":{},"uiFoundation.pDFViewer.pageDisplayed":{},"uiFoundation.pdfViewer.pageInputRange":{pages:["number"]},"uiFoundation.pdfViewer.pagePreviewLabel":{
label:["string"],page:["number"]},"uiFoundation.pDFViewer.pageText":{},"uiFoundation.pDFViewer.pageViewForLabel":{label:["string"]},"uiFoundation.pDFViewer.pDFL\
oaded":{},"uiFoundation.pDFViewer.previousPage":{},"uiFoundation.pDFViewer.reloadPDF":{},"uiFoundation.pDFViewer.renderingPage":{},"uiFoundation.pDFViewer.selec\
tAPDF":{},"uiFoundation.pDFViewer.thePDFDownloadHasStarted":{},"uiFoundation.pDFViewer.theTextOnThisPageIsUnavailableDownloadTheOriginalPDFToReviewIt":{},"uiFou\
ndation.pDFViewer.unableToDisplayThisPageTryAnotherPageOrZoomLevel":{},"uiFoundation.pDFViewer.unableToDownloadThePDFTryAgain":{},"uiFoundation.pDFViewer.unable\
ToLoadThePDFCheckTheSourceAndHowTheWorkerAndSupportingFilesAreServedThenTryAga":{},"uiFoundation.pDFViewer.zoom":{},"uiFoundation.popover.close":{},"uiFoundatio\
n.popover.working":{},"uiFoundation.progressBar.description":{value:["number"],total:["number"],percent:["number"]},"uiFoundation.progressBar.indeterminate":{},
"uiFoundation.qRCode.unableToCreateAQRCodeWithThisContentAndSizeCheckTheContentOrSize":{},"uiFoundation.radioGroup.optional":{},"uiFoundation.radioGroup.require\
d":{},"uiFoundation.rangeSlider.endValue":{},"uiFoundation.rangeSlider.required":{},"uiFoundation.rangeSlider.startValue":{},"uiFoundation.rangeSlider.tickMarks":{},
"uiFoundation.rating.checkTheRating":{},"uiFoundation.rating.chooseARating":{},"uiFoundation.rating.clearRating":{},"uiFoundation.rating.required":{},"uiFoundat\
ion.rating.setTheRatingCountToAWholeNumberBetween1And20AndProvideALabelForClearingTheRating":{},"uiFoundation.rating.unrated":{},"uiFoundation.rating.valueOutOf\
Total":{value:["number"],total:["number"]},"uiFoundation.readMore.collapse":{},"uiFoundation.readMore.showFullText":{},"uiFoundation.resultState.detailsLabel":{},
"uiFoundation.richTextEditor.checkTheDocumentFormatOrURLTheOriginalContentHasBeenKept":{},"uiFoundation.richTextEditor.couldNotDisplayTheDocumentTheOriginalCont\
entHasBeenKept":{},"uiFoundation.richTextEditor.enterAnHTTPHTTPSOrMailtoURL":{},"uiFoundation.richTextEditor.enterAnHTTPOrHTTPSImageURLAndAlternativeText":{},"u\
iFoundation.richTextEditor.formattingForLabel":{label:["string"]},"uiFoundation.richTextEditor.imageAlternativeText":{},"uiFoundation.richTextEditor.linkOrImage\
URL":{},"uiFoundation.richTextEditor.preparingTheEditor":{},"uiFoundation.richTextEditor.selectTheTextToLink":{},"uiFoundation.richTextEditor.toolbarBold":{},"u\
iFoundation.richTextEditor.toolbarCode":{},"uiFoundation.richTextEditor.toolbarHeading":{},"uiFoundation.richTextEditor.toolbarImage":{},"uiFoundation.richTextE\
ditor.toolbarItalic":{},"uiFoundation.richTextEditor.toolbarLink":{},"uiFoundation.richTextEditor.toolbarParagraph":{},"uiFoundation.richTextEditor.toolbarRedo":{},
"uiFoundation.richTextEditor.toolbarUndo":{},"uiFoundation.scheduler.busy":{},"uiFoundation.scheduler.closeDraft":{},"uiFoundation.scheduler.confirmTime":{},"ui\
Foundation.scheduler.continuingEvent":{title:["string"]},"uiFoundation.scheduler.day":{},"uiFoundation.scheduler.destination":{title:["string"]},"uiFoundation.s\
cheduler.destinationResources":{},"uiFoundation.scheduler.destinationZone":{},"uiFoundation.scheduler.disabled":{},"uiFoundation.scheduler.disabledDestination":{
label:["string"]},"uiFoundation.scheduler.displayDate":{},"uiFoundation.scheduler.displaySummary":{zone:["string"],to:["string"],start:["string"],end:["string"],
count:["number"],from:["string"]},"uiFoundation.scheduler.earlierTime":{},"uiFoundation.scheduler.editDestination":{},"uiFoundation.scheduler.editEvent":{title:[
"string"]},"uiFoundation.scheduler.empty":{},"uiFoundation.scheduler.endPreview":{},"uiFoundation.scheduler.endRepeatedTime":{},"uiFoundation.scheduler.eventCou\
nt":{count:["number"]},"uiFoundation.scheduler.eventLocked":{},"uiFoundation.scheduler.hideUnassigned":{},"uiFoundation.scheduler.incomplete":{},"uiFoundation.s\
cheduler.invalidEventOrder":{},"uiFoundation.scheduler.invalidEventResources":{},"uiFoundation.scheduler.invalidEventTimestamp":{},"uiFoundation.scheduler.inval\
idLocaleOrZone":{},"uiFoundation.scheduler.invalidMoveDisambiguation":{},"uiFoundation.scheduler.invalidMoveResources":{},"uiFoundation.scheduler.invalidMoveTim\
estamps":{},"uiFoundation.scheduler.invalidMoveZone":{},"uiFoundation.scheduler.invalidTimeBand":{},"uiFoundation.scheduler.invalidViewSettings":{},"uiFoundatio\
n.scheduler.jumpToDate":{},"uiFoundation.scheduler.laterTime":{},"uiFoundation.scheduler.list":{},"uiFoundation.scheduler.localeAndZoneRequired":{},"uiFoundatio\
n.scheduler.localEnd":{},"uiFoundation.scheduler.localStart":{},"uiFoundation.scheduler.month":{},"uiFoundation.scheduler.moveForm":{title:["string"]},"uiFounda\
tion.scheduler.moveInstructions":{},"uiFoundation.scheduler.moveValidationHelp":{},"uiFoundation.scheduler.moveZoneRequired":{},"uiFoundation.scheduler.multiDay\
Event":{start:["string"],end:["string"]},"uiFoundation.scheduler.nextPeriod":{},"uiFoundation.scheduler.noEvents":{},"uiFoundation.scheduler.offsetTransition":{},
"uiFoundation.scheduler.previousPeriod":{},"uiFoundation.scheduler.readonly":{},"uiFoundation.scheduler.repeatedTimeHelp":{},"uiFoundation.scheduler.requestMove":{},
"uiFoundation.scheduler.resetDraft":{},"uiFoundation.scheduler.showAllResources":{},"uiFoundation.scheduler.showUnassigned":{},"uiFoundation.scheduler.startPrev\
iew":{},"uiFoundation.scheduler.startRepeatedTime":{},"uiFoundation.scheduler.unassigned":{},"uiFoundation.scheduler.unknownResource":{id:["string"]},"uiFoundat\
ion.scheduler.view":{},"uiFoundation.scheduler.viewLabel":{label:["string"]},"uiFoundation.scheduler.visibleResources":{},"uiFoundation.scheduler.week":{},"uiFo\
undation.schedulerController.checkingTheMoveResult":{},"uiFoundation.schedulerController.checkTheIncompleteLocalDateAndTime":{},"uiFoundation.schedulerControlle\
r.theAppReportedThatTheMoveIsComplete":{},"uiFoundation.schedulerController.theAppReportedThatTheMoveIsCompleteCheckTheLatestSchedule":{},"uiFoundation.schedule\
rController.theEventChangedElsewhereYourInputHasBeenKeptRestoreTheCurrentEventDetailsOrReviewYourC":{},"uiFoundation.schedulerController.theMoveFormWasReset":{},
"uiFoundation.schedulerController.theMoveRequestExpiredYourInputIsStillAvailable":{},"uiFoundation.schedulerController.thisMoveIsUnavailableYourInputIsStillAvai\
lable":{},"uiFoundation.schedulerController.unableToMoveYourInputIsStillAvailable":{},"uiFoundation.schedulerController.unableToVerifyWhetherTheMoveIsAllowedYou\
rInputIsStillAvailable":{},"uiFoundation.searchInput.clear":{},"uiFoundation.searchInput.clearSearchText":{},"uiFoundation.searchInput.loadingSuggestions":{},"u\
iFoundation.searchInput.search":{},"uiFoundation.searchPanel.clearSearch":{},"uiFoundation.searchPanel.nameForSavedFilters":{},"uiFoundation.searchPanel.saveCri\
teria":{},"uiFoundation.searchPanel.savedFilters":{},"uiFoundation.searchPanel.searchAllColumns":{},"uiFoundation.searchPanel.searchCriteria":{},"uiFoundation.s\
earchPanel.selectAnOption":{},"uiFoundation.segmentedControl.requiredLegend":{label:["string"]},"uiFoundation.select.noSelection":{},"uiFoundation.sideNav.colla\
pse":{},"uiFoundation.sideNav.collapseDestination":{},"uiFoundation.sideNav.expand":{},"uiFoundation.sideNav.expandDestination":{},"uiFoundation.sideNav.openFor\
Label":{label:["string"]},"uiFoundation.slider.tickMarks":{},"uiFoundation.snackbar.dismiss":{},"uiFoundation.snackbar.dismissLabel":{message:["string"]},"uiFou\
ndation.sortableList.chooseNewPositionForLabel":{label:["string"]},"uiFoundation.sortableList.choosePositionForItem":{label:["string"]},"uiFoundation.sortableLi\
st.move":{},"uiFoundation.sortableList.moveBack":{},"uiFoundation.sortableList.moveBackwardLabel":{label:["string"]},"uiFoundation.sortableList.moveCanceled":{},
"uiFoundation.sortableList.moveCanceledAfterLeavingTheViewport":{},"uiFoundation.sortableList.moveCanceledLiftYourFingerToFinish":{},"uiFoundation.sortableList.\
moveDownForSortableList":{},"uiFoundation.sortableList.moveDownLabel":{label:["string"]},"uiFoundation.sortableList.movedToPosition":{label:["string"],position:[
"number"]},"uiFoundation.sortableList.moveEarlierLabel":{label:["string"]},"uiFoundation.sortableList.moveUpForSortableList":{},"uiFoundation.sortableList.moveU\
pLabel":{label:["string"]},"uiFoundation.sortableList.movingPressEscapeToCancelOrLiftYourFingerToFinish":{},"uiFoundation.sortableList.previous":{},"uiFoundatio\
n.sortableList.proposedItemPosition":{label:["string"],position:["number"]},"uiFoundation.sortableList.provideAnIDAndDescriptionForTheReorderableList":{},"uiFou\
ndation.sortableList.theListChangedSoTheMoveWasCanceled":{},"uiFoundation.sortableList.theListChangedSoTheMoveWasCanceledForSortableList":{},"uiFoundation.sorta\
bleList.theListChangedSoTheMoveWasCanceledLiftYourFingerToFinish":{},"uiFoundation.sortableList.thePositionStayedTheSame":{},"uiFoundation.sortableList.thereAre\
NoItemsToMove":{},"uiFoundation.sortableList.useTheArrowKeysToAdjustTheProposedPositionEnterToConfirmAndEscapeToCancel":{},"uiFoundation.sortableList.useTheMove\
ButtonsToChangePositionActivateTheHandleToChooseAPreviewPositionWithTheKeyboa":{},"uiFoundation.sparkline.compactTrendChart":{},"uiFoundation.sparkline.comparis\
onUnavailable":{},"uiFoundation.sparkline.delta":{delta:["string"]},"uiFoundation.sparkline.legend":{},"uiFoundation.sparkline.missingCount":{count:["number"]},
"uiFoundation.specialistEditorControl.edit":{},"uiFoundation.splitButton.menuLabel":{},"uiFoundation.splitter.collapse":{},"uiFoundation.splitter.collapsed":{},
"uiFoundation.splitter.expandForLabel":{label:["string"]},"uiFoundation.splitter.expandForSplitter":{},"uiFoundation.splitter.shrinkForLabel":{label:["string"]},
"uiFoundation.spreadsheet.anExternalUpdateConflictsWithYourEditsReviewTheChangesBeforeConfirming":{},"uiFoundation.spreadsheet.blank":{},"uiFoundation.spreadshe\
et.calculated":{},"uiFoundation.spreadsheet.calculatingFormulas":{},"uiFoundation.spreadsheet.calculationFailed":{},"uiFoundation.spreadsheet.calculationPrepara\
tionTimedOut":{},"uiFoundation.spreadsheet.calculationStartFailed":{},"uiFoundation.spreadsheet.calculationTimedOut":{},"uiFoundation.spreadsheet.calculationUnc\
onfirmed":{},"uiFoundation.spreadsheet.cellForLabel":{label:["string"]},"uiFoundation.spreadsheet.cellLimit":{},"uiFoundation.spreadsheet.checkTheNumberOfPinned\
RowsAndColumns":{},"uiFoundation.spreadsheet.csvSizeLimit":{},"uiFoundation.spreadsheet.cSVToImport":{},"uiFoundation.spreadsheet.csvUnclosedQuote":{},"uiFounda\
tion.spreadsheet.csvUnexpectedText":{},"uiFoundation.spreadsheet.exportCSV":{},"uiFoundation.spreadsheet.exportJSONWithFormulas":{},"uiFoundation.spreadsheet.im\
portCSV":{},"uiFoundation.spreadsheet.invalidCalculationTimeout":{},"uiFoundation.spreadsheet.invalidCell":{},"uiFoundation.spreadsheet.retryFormulaCalculation":{},
"uiFoundation.spreadsheet.reviewTheExternalChangesYourInputIsStillAvailable":{},"uiFoundation.spreadsheet.row":{},"uiFoundation.spreadsheet.rowLimit":{},"uiFoun\
dation.spreadsheet.selectionSummary":{address:["string"],value:["string"]},"uiFoundation.spreadsheet.selectionWithDraft":{address:["string"],value:["string"],draft:[
"string"]},"uiFoundation.spreadsheet.spreadsheet":{},"uiFoundation.spreadsheet.unableToImportTheCSVFile":{},"uiFoundation.spreadsheet.unevenRows":{},"uiFoundati\
on.spreadsheet.useTheArrowKeysToSelectCellsPressEnterOrF2ToEditEnterToRequestTheChangeAndEscapeTo":{},"uiFoundation.statistic.change":{},"uiFoundation.statistic\
.comparisonUnavailable":{},"uiFoundation.statistic.unavailable":{},"uiFoundation.table.booleanFalse":{},"uiFoundation.table.booleanTrue":{},"uiFoundation.table.\
columnRequired":{},"uiFoundation.table.invalidColumns":{},"uiFoundation.table.invalidColumnWidthBounds":{},"uiFoundation.table.invalidPageSettings":{},"uiFounda\
tion.table.invalidRowKeys":{},"uiFoundation.table.invalidSavedWidths":{},"uiFoundation.tableContainer.checkTheTableRegionDescriptionViewportSizeAndScrollPositio\
n":{},"uiFoundation.tableControls.moveColumnEarlierLabel":{column:["string"]},"uiFoundation.tableControls.moveColumnLaterLabel":{column:["string"]},"uiFoundatio\
n.tableControls.moveEarlier":{},"uiFoundation.tableControls.moveLater":{},"uiFoundation.tableEdit.booleanRequired":{},"uiFoundation.tableEdit.draftValidationFai\
led":{},"uiFoundation.tableEdit.invalidEditableColumns":{},"uiFoundation.tableEdit.invalidEditBounds":{},"uiFoundation.tableEdit.missingOriginalValue":{},"uiFou\
ndation.tableEdit.numberRequired":{},"uiFoundation.tableEdit.optionRequired":{},"uiFoundation.tableEdit.outOfRange":{},"uiFoundation.tableEdit.rowKeyImmutable":{},
"uiFoundation.tableEdit.unreadableDraft":{},"uiFoundation.tableEdit.validDateRequired":{},"uiFoundation.tableEdit.valueRequired":{},"uiFoundation.tableEditors.c\
ancel":{},"uiFoundation.tableEditors.checkingWhetherTheChangesWereSavedYourInputHasBeenKept":{},"uiFoundation.tableEditors.dateEntered":{},"uiFoundation.tableEd\
itors.no":{},"uiFoundation.tableEditors.noInput":{},"uiFoundation.tableEditors.required":{},"uiFoundation.tableEditors.save":{},"uiFoundation.tableEditors.yes":{},
"uiFoundation.tableEditorSession.checkTheEditorIDDescriptionAndColumnSettings":{},"uiFoundation.tableEditorSession.edit":{},"uiFoundation.tableEditorSession.the\
OriginalValueOrEditedColumnChangedReviewYourInputBeforeSaving":{},"uiFoundation.tableEditorSession.thereAreNoEditableColumns":{},"uiFoundation.tableEditorSessio\
n.unavailable":{},"uiFoundation.tableHeader.invalidGroupHierarchy":{},"uiFoundation.tableHeader.invalidGroups":{},"uiFoundation.tableHeader.unknownOrDuplicateCo\
lumn":{},"uiFoundation.tableOperator.after":{},"uiFoundation.tableOperator.atLeast":{},"uiFoundation.tableOperator.atMost":{},"uiFoundation.tableOperator.before":{},
"uiFoundation.tableOperator.contains":{},"uiFoundation.tableOperator.equal":{},"uiFoundation.tableOperator.missing":{},"uiFoundation.tableOperator.startsWith":{},
"uiFoundation.tableOutput.csvFilenameRequired":{},"uiFoundation.tableOutput.printFrameClosed":{},"uiFoundation.tableOutput.printFrameTitle":{title:["string"]},"\
uiFoundation.tableOutput.printFrameUnavailable":{},"uiFoundation.tableOutput.printTitleRequired":{},"uiFoundation.tablePaste.invalidCell":{row:["number"],column:[
"string"],message:["string"]},"uiFoundation.tablePaste.rangeOutsideTable":{},"uiFoundation.tablePaste.readonlyCell":{row:["number"],column:["string"]},"uiFounda\
tion.tableToolbar.allReceivedRows":{},"uiFoundation.tableToolbar.bulkActionCount":{label:["string"],count:["number"]},"uiFoundation.tableToolbar.clearSearch":{},
"uiFoundation.tableToolbar.copyTable":{},"uiFoundation.tableToolbar.exportCSV":{},"uiFoundation.tableToolbar.exportScope":{},"uiFoundation.tableToolbar.loadedSe\
archResults":{},"uiFoundation.tableToolbar.loadedSelectedRows":{},"uiFoundation.tableToolbar.pageShown":{},"uiFoundation.tableToolbar.printTable":{},"uiFoundati\
on.tableToolbar.searchAllColumns":{},"uiFoundation.tableToolbar.tableActions":{},"uiFoundation.tabs.closeSelectedTab":{},"uiFoundation.tabs.moveSelectedTabEarli\
er":{},"uiFoundation.tabs.moveSelectedTabLater":{},"uiFoundation.tabs.selectedTabActionsLabel":{label:["string"]},"uiFoundation.tag.removeForLabel":{label:["str\
ing"]},"uiFoundation.tag.working":{},"uiFoundation.tagInput.add":{},"uiFoundation.tagInput.addTheCurrentItemOrClearTheField":{},"uiFoundation.tagInput.chooseAnI\
temFromTheSuggestions":{},"uiFoundation.tagInput.enterAWholeNumberOfZeroOrGreaterForTheMaximumCount":{},"uiFoundation.tagInput.enteredCount":{count:["number"]},
"uiFoundation.tagInput.enteredCountWithLimit":{count:["number"],limit:["number"]},"uiFoundation.tagInput.enteredValuesForLabel":{label:["string"]},"uiFoundation\
.tagInput.removeForStructuredInput":{},"uiFoundation.tagInput.removeValue":{value:["string"],position:["number"]},"uiFoundation.tagInput.reviewTheDuplicateItems":{},
"uiFoundation.tagInput.reviewTheItemsThatAreMissingFromTheSuggestions":{},"uiFoundation.tagInput.theMaximumNumberOfItemsHasBeenReached":{},"uiFoundation.tagInpu\
t.thisItemHasAlreadyBeenAdded":{},"uiFoundation.tagInput.tooManyItemsRemoveSomeToContinue":{},"uiFoundation.textarea.characterCount":{count:["number"]},"uiFound\
ation.textarea.characterCountWithLimit":{count:["number"],limit:["number"]},"uiFoundation.textInput.characterCount":{count:["number"]},"uiFoundation.textInput.c\
haracterCountWithLimit":{count:["number"],limit:["number"]},"uiFoundation.textInput.clearForLabel":{label:["string"]},"uiFoundation.textInput.clearForTextInput":{},
"uiFoundation.timeline.allItemsAreDisplayed":{},"uiFoundation.timeline.checkTheCalendarDateTimeAndOffset":{},"uiFoundation.timeline.checkTheDateAndTimeLocaleTim\
eZone":{},"uiFoundation.timeline.checkTheDateAndTimeValue":{},"uiFoundation.timeline.checkTheTypeValue":{},"uiFoundation.timeline.couldNotDisplayTheDateAndTime":{},
"uiFoundation.timeline.detailsForLabel":{label:["string"]},"uiFoundation.timeline.loading":{},"uiFoundation.timeline.loadMoreForLabel":{label:["string"]},"uiFou\
ndation.timeline.provideADescriptiveStringForTheTypeThe":{},"uiFoundation.timeline.provideAUniqueCurrentItemKeyForEachExpandedDetail":{},"uiFoundation.timeline.\
provideAValidDateAndTimeTheOriginal":{},"uiFoundation.timeline.provideOneItemTemplateAndOneDetailTemplateForTheTimeline":{},"uiFoundation.timeline.showDetails":{},
"uiFoundation.timeline.specifyTheDateAndTimeLocaleAndTime":{},"uiFoundation.timeline.theDateAndTimeHaveNotBeenLoaded":{},"uiFoundation.timeline.theTypeHasNotBee\
nLoaded":{},"uiFoundation.timeline.useAnIsoDateTimeStringWithA":{},"uiFoundation.toolbar.moreActions":{},"uiFoundation.tour.back":{},"uiFoundation.tour.closeTou\
r":{},"uiFoundation.tour.finishTour":{},"uiFoundation.tour.next":{},"uiFoundation.transferList.addForLabel":{label:["string"]},"uiFoundation.transferList.addFor\
TransferList":{},"uiFoundation.transferList.addInBulk":{},"uiFoundation.transferList.additionLimit":{limit:["number"]},"uiFoundation.transferList.availableItems":{},
"uiFoundation.transferList.checkTheItemsToMoveAndTheirDestination":{},"uiFoundation.transferList.checkTheItemsToMoveAndTheState":{},"uiFoundation.transferList.c\
heckTheSearchLanguage":{},"uiFoundation.transferList.chooseNewPositionForLabel":{label:["string"]},"uiFoundation.transferList.choosingItemDestination":{label:["\
string"]},"uiFoundation.transferList.couldNotDisplayTheValueAsTextResetTheFormToRecover":{},"uiFoundation.transferList.couldNotReadTheOptionKeysTheValue":{},"ui\
Foundation.transferList.couldNotReadTheStateOfTheAvailable":{},"uiFoundation.transferList.couldNotVerifyWhetherReorderingIsAllowedThe":{},"uiFoundation.transfer\
List.couldNotVerifyWhetherTheMoveIsAllowed":{},"uiFoundation.transferList.currentSelectionLimit":{limit:["number"]},"uiFoundation.transferList.itemsAddedCount":{
count:["number"]},"uiFoundation.transferList.itemsRemovedCount":{count:["number"]},"uiFoundation.transferList.keptValue":{},"uiFoundation.transferList.lockedIte\
m":{label:["string"]},"uiFoundation.transferList.move":{},"uiFoundation.transferList.moveAllCheckedItemsInViewAtOnceTheMoveHandleAndTheAddRemoveUpAndDownButtons\
AlsoWo":{},"uiFoundation.transferList.moveCanceled":{},"uiFoundation.transferList.moveCanceledAfterLeavingTheViewport":{},"uiFoundation.transferList.movedLabelT\
oPositionPosition":{label:["string"],position:["number"]},"uiFoundation.transferList.moveDownForLabel":{label:["string"]},"uiFoundation.transferList.moveDownFor\
TransferList":{},"uiFoundation.transferList.moveUpForLabel":{label:["string"]},"uiFoundation.transferList.moveUpForTransferList":{},"uiFoundation.transferList.m\
ovingPressEscapeToCancelOrLiftYourFingerToFinish":{},"uiFoundation.transferList.noMatchingOptions":{},"uiFoundation.transferList.noMatchingSelectedItems":{},"ui\
Foundation.transferList.proposedDestinationLabelPositionPositionPressEnterToConfirm":{label:["string"],position:["number"]},"uiFoundation.transferList.proposedD\
estinationLabelPressEnterToConfirm":{label:["string"]},"uiFoundation.transferList.provideAnIDAndDescriptionForTheTransferList":{},"uiFoundation.transferList.rem\
oveForLabel":{label:["string"]},"uiFoundation.transferList.removeForTransferList":{},"uiFoundation.transferList.removeInBulk":{},"uiFoundation.transferList.requ\
iredLabel":{label:["string"]},"uiFoundation.transferList.searchOptions":{},"uiFoundation.transferList.searchSelectedItems":{},"uiFoundation.transferList.selectA\
llAvailableOptionsShown":{},"uiFoundation.transferList.selectAllAvailableSelectedItemsShown":{},"uiFoundation.transferList.selectAnItem":{},"uiFoundation.transf\
erList.selectedCount":{count:["number"]},"uiFoundation.transferList.selectedForTransferList":{},"uiFoundation.transferList.shownCount":{count:["number"]},"uiFou\
ndation.transferList.theAvailableItemsChangedSoTheMoveDidNotGoThrough":{},"uiFoundation.transferList.theAvailableItemsChangedSoTheMoveWasCanceled":{},"uiFoundat\
ion.transferList.theAvailableItemsChangedSoTheMoveWasCanceledForTransferList":{},"uiFoundation.transferList.theAvailableItemsChangedSoTheOrderWasKept":{},"uiFou\
ndation.transferList.theCurrentSelectionContainsInvalidDuplicateOrUnavailable":{},"uiFoundation.transferList.theDestinationChangedChooseAPositionAgain":{},"uiFo\
undation.transferList.theItemsChangedSoTheMoveWasCanceled":{},"uiFoundation.transferList.thePositionStayedTheSame":{},"uiFoundation.transferList.thereAreNoOptio\
nsToAdd":{},"uiFoundation.transferList.thereAreNoSelectedItemsToDisplay":{},"uiFoundation.transferList.thisMoveIsNotAllowed":{},"uiFoundation.transferList.thisR\
eorderIsNotAllowed":{},"uiFoundation.transferList.useAnArrayOfKeysOrNullFor":{},"uiFoundation.transferList.useAPositiveIntegerForTheSelectionLimit":{},"uiFounda\
tion.transferList.useBooleanValuesForDisabledAndHiddenOptions":{},"uiFoundation.transferList.useLeftAndRightToChooseADestinationAndUpAndDownToPositionTheItemAmo\
ngTheSelectedItems":{},"uiFoundation.tree.childrenThatHaveYetToLoadAreExcludedFromSearch":{},"uiFoundation.tree.collapseLabel":{label:["string"]},"uiFoundation.\
tree.expandLabel":{label:["string"]},"uiFoundation.tree.itemsToCheck":{},"uiFoundation.tree.itemsToSelect":{},"uiFoundation.tree.loadingChildItemsForLabel":{label:[
"string"]},"uiFoundation.tree.noItems":{},"uiFoundation.tree.noMatchingItems":{},"uiFoundation.tree.retryForLabel":{label:["string"]},"uiFoundation.tree.selectK\
eyboardHint":{label:["string"]},"uiFoundation.tree.someChildrenHaveYetToLoadSoTheirSharedCheckboxStateCannotBeConfirmedExpandTheItemToCh":{},"uiFoundation.tree.\
toggleKeyboardHint":{label:["string"]},"uiFoundation.tree.useUpAndDownToMoveUseRightToExpandOrLeftToReturnToTheParent":{},"uiFoundation.treeGrid.branchError":{label:[
"string"],message:["string"]},"uiFoundation.treeGrid.checkTheIDsParentChildRelationshipsAndLoadedChildRows":{},"uiFoundation.treeGrid.loadingBranch":{label:["st\
ring"]},"uiFoundation.treeGrid.provideDataWithColumnsAndARowKeyForEachRowInTheHierarchy":{},"uiFoundation.treeGrid.retryBranch":{label:["string"]},"uiFoundation\
.treeGrid.someChildRowsHaveYetToLoadExpandTheRowToLoadThem":{},"uiFoundation.treeGrid.someRowsAreBeingEditedOrAreWaitingToSaveSaveOrCancelTheEditsToCollapseTheH\
ierarchy":{},"uiFoundation.treeSelect.aDisabledItemIsSelected":{},"uiFoundation.treeSelect.chooseForLabel":{label:["string"]},"uiFoundation.treeSelect.clearForL\
abel":{label:["string"]},"uiFoundation.treeSelect.clearForTreeSelect":{},"uiFoundation.treeSelect.deselectForLabel":{label:["string"]},"uiFoundation.treeSelect.\
doneSelecting":{},"uiFoundation.treeSelect.searchTheTreeForLabel":{label:["string"]},"uiFoundation.treeSelect.selectAnOption":{},"uiFoundation.treeSelect.select\
edCount":{count:["number"]},"uiFoundation.treeSelect.selectedItem":{},"uiFoundation.treeSelect.selectedItemsForLabel":{label:["string"]},"uiFoundation.treeSelec\
t.selectForLabel":{label:["string"]},"uiFoundation.treeSelect.selectionIsDisabled":{},"uiFoundation.treeSelect.selectionIsReadOnly":{},"uiFoundation.treeSelect.\
selectOnlyOneItemInSingleSelectMode":{},"uiFoundation.treeSelect.someChildrenOfTheSelectedNodesHaveYetToLoad":{},"uiFoundation.treeSelect.someSelectedItemsAreDu\
plicated":{},"uiFoundation.treeSelect.someSelectedItemsAreUnavailableOrHaveBeenDeletedReviewYourSelection":{},"uiFoundation.treeSelect.suggestionsForLabel":{label:[
"string"]},"uiFoundation.treeSelect.theSelectionContainsUnavailableItems":{},"uiFoundation.treeSelect.unavailableItemLabel":{value:["string"]},"uiFoundation.tre\
eSelect.working":{},"uiFoundation.uploadList.attachments":{},"uiFoundation.uploadList.cancel":{},"uiFoundation.uploadList.cancelUploadForLabel":{label:["string"]},
"uiFoundation.uploadList.checkingProgress":{},"uiFoundation.uploadList.itemsCount":{count:["number"]},"uiFoundation.uploadList.noFiles":{},"uiFoundation.uploadL\
ist.removeForFileUpload":{},"uiFoundation.uploadList.removeForLabel":{label:["string"]},"uiFoundation.uploadList.retryForFileUpload":{},"uiFoundation.uploadList\
.retryForLabel":{label:["string"]},"uiFoundation.uploadList.unknownFormat":{},"uiFoundation.uploadList.uploadProgressForLabel":{label:["string"]},"uiFoundation.\
uploadQueue.canceled":{},"uiFoundation.uploadQueue.couldNotVerifyTheResult":{},"uiFoundation.uploadQueue.failed":{},"uiFoundation.uploadQueue.queued":{},"uiFoun\
dation.uploadQueue.sending":{},"uiFoundation.uploadQueue.sent":{},"uiFoundation.virtualDataTable.captionWithCount":{caption:["string"],count:["number"]},"uiFoun\
dation.virtualDataTable.checkTheVirtualTableDescriptionRowHeightViewportHeightAndOverscan":{},"uiFoundation.virtualDataTable.noData":{},"uiFoundation.virtualDat\
aTable.preparingTheTableViewport":{},"uiFoundation.virtualDataTable.selectAllLoadedVisibleRows":{},"uiFoundation.virtualDataTable.selection":{},"uiFoundation.vi\
rtualDataTable.selectRowLabel":{row:["string"]},"uiFoundation.virtualDataTable.sortColumnLabel":{column:["string"]},"uiFoundation.virtualDataTable.unavailable":{},
"uiFoundation.virtualDataTable.viewportLabel":{caption:["string"]},"uiFoundation.virtualList.checkTheViewportRowHeightAndOverscanCount":{},"uiFoundation.virtual\
List.preparingTheViewport":{},"uiFoundation.virtualList.provideADescriptionForTheList":{},"uiFoundation.virtualList.thereAreNoItemsToDisplay":{},"uiFoundation.v\
irtualRadio.checkTheSelectedValueInTheVirtualRadio":{},"uiFoundation.virtualRadio.checkTheVirtualRadioGroupMembers":{},"uiFoundation.virtualRadio.checkTheVirtua\
lRadioGroupMembersAndRow":{},"uiFoundation.virtualRadio.checkTheVirtualRadioGroupNameFormAnd":{},"uiFoundation.virtualRadio.useAUniqueFormAndNameCombinationFor":{},
"uiFoundation.wizard.back":{},"uiFoundation.wizard.checkingWhetherYouCanContinue":{},"uiFoundation.wizard.finish":{},"uiFoundation.wizard.formSteps":{},"uiFound\
ation.wizard.next":{},"uiFoundation.wizard.stepCompleted":{},"uiFoundation.wizard.theConditionsForThisStepHaveChangedReviewItAgain":{},"uiFoundation.wizard.ther\
eAreNoAvailableSteps":{},"uiFoundation.yearPicker.formattedYear":{year:["number"]}};var Nn=require("./i18n.cjs");function hs(f){function i(r,c,d){return r instanceof ee.TmplAstElement&&r.name===c&&!r.inputs.length&&!r.outputs.length&&!r.references.
length&&r.attributes.length===Object.keys(d).length&&Object.entries(d).every(([m,s])=>r.attributes.some(g=>g.name===m&&g.value===s))}if(!i(f,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||f.children.length!==
1)return!1;let u=f.children[0];return i(u,":svg:path",{d:"m6 9 6 6 6-6"})&&!u.children.length}var Bt=new Set(["node_modules",".git",".agents","dist","build","co\
verage","artifacts"]),ys=new Set([".ts",".html",".css",".scss"]),ke=Symbol("unknown"),Y=(f,i)=>i===f||!W.default.relative(f,i).startsWith(".."+W.default.sep)&&W.default.
relative(f,i)!==".."&&!W.default.isAbsolute(W.default.relative(f,i)),Wt=(f,i)=>W.default.relative(f,i).split(W.default.sep).join("/");function Qe(f,i,u,r,c,d){let m=f.
text.slice(0,Math.max(0,f.offset)),s=m.split(`
`).length,g=m.length-m.lastIndexOf(`
`);return{file:f.file,line:s,column:g,rule:i,severity:u,message:r,suggestion:c,source:d??f.text.slice(f.offset).split(`
`)[0]??""}}var Et=new WeakSet,Uo=new WeakMap,ci=new WeakMap;function Ko(f){if(!f.dynamic&&f.values.length===1)return f.values[0];let i=f.dynamic?[...f.values,ke]:
f.values;return i.length?(Et.add(i),Uo.set(i,f),i):ke}function Ut(f){return f===ke?{values:[],dynamic:!0}:Array.isArray(f)&&Et.has(f)?Uo.get(f)??{values:Ne(f).filter(
i=>i!==ke),dynamic:f.includes(ke)}:{values:[f],dynamic:!1}}function ot(f){return f===ke?!0:Array.isArray(f)&&Et.has(f)?f.some(ot):!!f}var _e=f=>({values:f.flatMap(
i=>i.values),dynamic:f.some(i=>i.dynamic),fragments:f.some(i=>i.fragments),completeValues:f.flatMap(et)});function Ne(f){return f.flatMap(i=>Array.isArray(i)&&Et.
has(i)?Ne(i):[i])}function et(f){return Ne(f.fragments?f.completeValues??[]:f.values)}function Ln(f,i,u){let r=Ne(f.values).filter(g=>g!==ke),c=g=>u==="&&"?!!g:
u==="||"?!g:g==null,d=r.filter(g=>!c(g)),m=f.dynamic||r.some(c),s=_e([{...f,values:d,completeValues:et(f).filter(g=>!c(g))},...m?[i()]:[]]);return{...s,dynamic:f.
dynamic||s.dynamic}}function di(f,i,u){let r=Ne(f.values).filter(d=>d!==ke);return _e([...f.dynamic||r.some(d=>!!d)?[i()]:[],...f.dynamic||r.some(d=>!d)?[u()]:[]])}
function st(f){return f==null||["string","number","boolean"].includes(typeof f)}function pi(f,i){let u=[],r=!1;for(let m of Ne(f.values))for(let s of Ne(i.values)){
if(!st(m)||!st(s)){r=!0;continue}let g=typeof m=="string"||typeof s=="string"?String(m)+String(s):Number(m)+Number(s);typeof g=="number"&&!Number.isFinite(g)?r=
!0:u.push(g)}let c=f.dynamic||i.dynamic||r||!u.length||u.length>128,d=[];for(let m of et(f))for(let s of et(i))if(st(m)&&st(s)){let g=typeof m=="string"||typeof s==
"string"?String(m)+String(s):Number(m)+Number(s);(typeof g!="number"||Number.isFinite(g))&&d.push(g)}return c&&u.push(...f.values,...i.values),{values:u.slice(0,
128),dynamic:c,fragments:c,completeValues:d.slice(0,128)}}function Mo(f){return e.default.isBinaryExpression(f)&&f.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&
f.operatorToken.kind<=e.default.SyntaxKind.LastAssignment}function Fs(f){return(e.default.isPrefixUnaryExpression(f)||e.default.isPostfixUnaryExpression(f))&&(f.
operator===e.default.SyntaxKind.PlusPlusToken||f.operator===e.default.SyntaxKind.MinusMinusToken)}function de(f){if(f&&(e.default.isIdentifier(f)||e.default.isStringLiteralLike(
f)||e.default.isNumericLiteral(f)))return f.text}function Ye(f,i,u=new Set){if(u.has(f))return;if(u=new Set(u).add(f),e.default.isStringLiteralLike(f)||e.default.
isNumericLiteral(f))return f.text;if(e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f)||e.default.isNonNullExpression(f)||e.default.isSatisfiesExpression(
f))return Ye(f.expression,i,u);if(e.default.isBinaryExpression(f)&&f.operatorToken.kind===e.default.SyntaxKind.PlusToken){let d=Ye(f.left,i,u),m=Ye(f.right,i,u);
return d!==void 0&&m!==void 0?d+m:void 0}let r=i?.getSymbolAtLocation(f);r&&r.flags&e.default.SymbolFlags.Alias&&(r=i?.getAliasedSymbol(r));let c=r?.valueDeclaration;
return c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer?Ye(c.initializer,
i,u):void 0}function me(f,i){if(e.default.isPropertyAccessExpression(f))return{receiver:f.expression,name:f.name.text};if(e.default.isElementAccessExpression(f))
return{receiver:f.expression,name:f.argumentExpression?Ye(f.argumentExpression,i):void 0}}function wt(f){return e.default.canHaveDecorators(f)?e.default.getDecorators(
f)??[]:[]}function zo(f,i){for(let u of i.statements){if(!e.default.isImportDeclaration(u)||!e.default.isStringLiteral(u.moduleSpecifier))continue;let r=u.importClause?.
namedBindings;if(r&&e.default.isNamedImports(r)&&e.default.isIdentifier(f)){let c=r.elements.find(d=>d.name.text===f.text);if(c)return{module:u.moduleSpecifier.
text,export:c.propertyName?.text??c.name.text}}if(r&&e.default.isNamespaceImport(r)&&e.default.isPropertyAccessExpression(f)&&e.default.isIdentifier(f.expression)&&
r.name.text===f.expression.text)return{module:u.moduleSpecifier.text,export:f.name.text}}}function Ke(f,i,u){let r=zo(f,i),c=r?.module==="@angular/core"?r.export:
void 0;if(c&&u){let d=e.default.isPropertyAccessExpression(f)?f.expression:f;u.getSymbolAtLocation(d)?.declarations?.some(s=>e.default.isImportSpecifier(s)||e.default.
isNamespaceImport(s)||e.default.isImportClause(s))||(c=void 0)}if(!c&&u){let d=u.getSymbolAtLocation(e.default.isPropertyAccessExpression(f)?f.name:f),m=new Set;
for(;d&&!m.has(d)&&m.size<32;){if(m.add(d),d.declarations?.some(s=>s.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){c=
d.name;break}for(let s of d.declarations??[]){let g=e.default.isImportSpecifier(s)?s.parent.parent.parent:e.default.isExportSpecifier(s)?s.parent.parent:void 0;
g&&(e.default.isImportDeclaration(g)||e.default.isExportDeclaration(g))&&g.moduleSpecifier&&e.default.isStringLiteral(g.moduleSpecifier)&&g.moduleSpecifier.text===
"@angular/core"&&(e.default.isImportSpecifier(s)||e.default.isExportSpecifier(s))&&(c=s.propertyName?.text??s.name.text)}if(c||!(d.flags&e.default.SymbolFlags.Alias))
break;d=u.getImmediateAliasedSymbol(d)}}return c}function qo(f,i,u){let r=Ke(f,i,u);if(r==="Component")return"component";if(r==="Directive")return"directive"}var Oo=new WeakMap,
jo=new Map([[ee.ASTWithSource,"ASTWithSource"],[ee.LiteralPrimitive,"LiteralPrimitive"],[ee.LiteralArray,"LiteralArray"],[ee.LiteralMap,"LiteralMap"],[ee.Conditional,
"Conditional"],[ee.Binary,"Binary"],[ee.PropertyRead,"PropertyRead"],[ee.Call,"Call"],[ee.Interpolation,"Interpolation"],[ee.PrefixNot,"PrefixNot"]]);function Kt(f){
let i=Oo.get(f);if(i)return i;i=[];function u(r){e.default.isClassDeclaration(r)&&i.push(r),e.default.forEachChild(r,u)}return u(f),Oo.set(f,i),i}function dt(f,i){
for(let u of wt(f)){if(!e.default.isCallExpression(u.expression))continue;let r=qo(u.expression.expression,f.getSourceFile(),i);if(r&&u.expression.arguments[0])
return{kind:r,expression:u.expression.arguments[0]}}}var Dn=class f{constructor(i,u=[],r=new Map,c=new Map,d=[],m=new Map){this.checker=i;this.libraries=u;this.
bindings=r;this.ranges=c;this.sources=d;this.builtinIntegrity=m}checker;libraries;bindings;ranges;sources;builtinIntegrity;referenceCache=new WeakMap;referenceState={
indexed:new Set,bySymbol:new Map};computedOwnerEscapeCache=new WeakMap;ownerExposure={indexed:!1,owners:new Set};methodReplacementState={indexed:!1,writes:[],byMethod:new WeakMap};symbol(i){
return e.default.isIdentifier(i)&&e.default.isShorthandPropertyAssignment(i.parent)&&i.parent.name===i?this.checker?.getShorthandAssignmentValueSymbol(i.parent):
this.checker?.getSymbolAtLocation(e.default.isPropertyAccessExpression(i)?i.name:i)}computedValue(i,u=new Set){if(!i||!e.default.isCallExpression(i)||Ke(i.expression,
i.getSourceFile(),this.checker)!=="computed")return{values:[],dynamic:!0};let r=i.arguments[0];return!r||!e.default.isArrowFunction(r)||r.parameters.length?{values:[],
dynamic:!0}:e.default.isBlock(r.body)?this.blockValue(r.body,u):this.evaluate(r.body,u)}fork(){let i=new f(this.checker,this.libraries,new Map(this.bindings),new Map(
[...this.ranges].map(([u,r])=>[u,{...r}])),this.sources,this.builtinIntegrity);return i.referenceCache=this.referenceCache,i.referenceState=this.referenceState,
i.computedOwnerEscapeCache=this.computedOwnerEscapeCache,i.ownerExposure=this.ownerExposure,i.methodReplacementState=this.methodReplacementState,i}unwrapped(i){
for(;e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(i)||e.default.isSatisfiesExpression(
i);)i=i.expression;return i}standard(i,u){let r=this.symbol(i);return r?.name===u&&!!r.declarations?.some(c=>this.libraries.some(d=>Y(d,c.getSourceFile().fileName)))}ownInstanceFieldWrite(i){
if(!e.default.isPropertyAccessExpression(i)||i.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;let u=i;for(;u.parent&&!e.default.isClassDeclaration(
u.parent);)if(u=u.parent,e.default.isFunctionExpression(u)||e.default.isFunctionDeclaration(u))return!1;let r=u.parent;return!!r&&e.default.isClassDeclaration(r)&&
!r.heritageClauses?.length&&r.members.some(c=>e.default.isPropertyDeclaration(c)&&de(c.name)===i.name.text)}unknownIntrinsicMember(i,u){if(!e.default.isElementAccessExpression(
i)||Ye(i.argumentExpression,this.checker)!==void 0)return!1;let r=this.unwrapped(i.expression),c=8;for(;e.default.isIdentifier(r)&&c-- >0;){let g=this.symbol(r)?.
valueDeclaration;if(!g||!e.default.isVariableDeclaration(g)||!g.initializer)break;r=this.unwrapped(g.initializer)}let d=this.checker?.getTypeAtLocation(r);if(u===
"Array"?e.default.isArrayLiteralExpression(r)||!!d&&!!this.checker?.isArrayType(d):e.default.isRegularExpressionLiteral(r)||d?.getSymbol()?.name==="RegExp")return!0;
let s=i;for(;(e.default.isParenthesizedExpression(s.parent)||e.default.isAsExpression(s.parent)||e.default.isNonNullExpression(s.parent))&&s.parent.expression===
s;)s=s.parent;return!!d&&!!(d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&e.default.isCallExpression(s.parent)&&s.parent.arguments.includes(s)&&
!!me(s.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(me(s.parent.expression,this.checker).name??"")}builtinIntact(i){
let u=this.builtinIntegrity.get(i);if(u!==void 0)return u;let r=!0,c=d=>{if(!r||e.default.isTypeNode(d))return;e.default.isIdentifier(d)&&["Function","eval"].includes(
d.text)&&this.standard(d,d.text)&&(r=!1);let m=me(d,this.checker);if(m?.name&&["constructor","eval","Function"].includes(m.name)&&(r=!1),e.default.isCallExpression(
d)){let s=me(d.expression,this.checker);if(s?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(s.name)&&d.arguments[0]){let g=d.arguments[0],
C=8;for(;e.default.isIdentifier(g)&&C-- >0;){let b=this.symbol(g)?.valueDeclaration;if(!b||!e.default.isVariableDeclaration(b)||!b.initializer)break;g=this.unwrapped(
b.initializer)}this.unknownIntrinsicMember(g,i==="Array"?"Array":"RegExp")&&(r=!1)}}if(i==="Array"){let s=me(d,this.checker),g=s?.name;if(g&&["includes","map","\
filter","some","every","find"].includes(g)&&this.written(this.accessUse(d))&&!this.ownInstanceFieldWrite(d)&&(r=!1),this.unknownIntrinsicMember(d,"Array")&&(r=!1),
g&&["constructor","__proto__","prototype"].includes(g)&&!(g==="prototype"&&s&&this.standard(s.receiver,"Object"))&&(r=!1),s&&this.standard(s.receiver,"Object")&&
(g===void 0||["getPrototypeOf","setPrototypeOf"].includes(g))&&(r=!1),g&&["getPrototypeOf","setPrototypeOf"].includes(g)&&(r=!1),e.default.isIdentifier(d)&&d.text===
"Object"&&this.standard(d,"Object")&&this.accessUse(d)===d&&(r=!1),e.default.isBindingElement(d)){let C=d.propertyName?e.default.isComputedPropertyName(d.propertyName)?
Ye(d.propertyName.expression,this.checker):de(d.propertyName):de(d.name);(C===void 0?d.propertyName&&e.default.isComputedPropertyName(d.propertyName):["construc\
tor","prototype","__proto__"].includes(C))&&(r=!1)}if(e.default.isIdentifier(d)&&d.text==="Reflect"&&this.standard(d,"Reflect")&&(r=!1),e.default.isCallExpression(
d)){let C=me(d.expression,this.checker);if(C?.name==="defineProperty"&&this.standard(C.receiver,"Object")&&d.arguments[1]){let b=Ye(d.arguments[1],this.checker);
(b===void 0||["includes","map","filter","some","every","find"].includes(b))&&(r=!1)}}}if(e.default.isIdentifier(d)&&d.text===i&&this.standard(d,i)){let s=this.accessUse(
d),g=!!this.checker&&!!(this.checker.getTypeAtLocation(s).flags&(e.default.TypeFlags.NumberLike|e.default.TypeFlags.StringLike|e.default.TypeFlags.BooleanLike)),
C=e.default.isCallExpression(s.parent)&&s.parent.expression===s||e.default.isNewExpression(s.parent)&&s.parent.expression===s,b=e.default.isPropertyAccessExpression(
s)&&s.expression===d&&!!this.checker?.getTypeAtLocation(s).getCallSignatures().length,v=s.parent,L=i==="Number"&&s===d&&e.default.isCallExpression(v)&&v.arguments.
includes(s)&&e.default.isPropertyAccessExpression(v.expression)&&["map","filter","some","every","find"].includes(v.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(v.expression.expression))&&!!this.symbol(v.expression)?.declarations?.some(O=>this.libraries.some(Z=>Y(Z,O.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(s)||!g&&!C&&!b&&!L)&&(r=!1)}e.default.forEachChild(d,c)};for(let d of this.sources)c(d);return this.builtinIntegrity.
set(i,r),r}nativeIntact(i){return this.builtinIntact(i)}hasOwnCall(i){return e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(i.expression)&&
i.expression.name.text==="hasOwn"&&this.standard(i.expression.expression,"Object")&&this.builtinIntact("Object")&&i.arguments.length===2}refine(i,u,r){if(i=this.
unwrapped(i),e.default.isPrefixUnaryExpression(i)&&i.operator===e.default.SyntaxKind.ExclamationToken){this.refine(i.operand,!u,r);return}if(e.default.isBinaryExpression(
i)&&(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken&&!u||i.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken&&u)){this.refine(i.left,u,
r),this.refine(i.right,u,r);return}if(e.default.isBinaryExpression(i)&&e.default.isTypeOfExpression(this.unwrapped(i.left))&&e.default.isStringLiteralLike(i.right)&&
i.right.text==="string"&&([e.default.SyntaxKind.EqualsEqualsEqualsToken,e.default.SyntaxKind.EqualsEqualsToken].includes(i.operatorToken.kind)&&u||[e.default.SyntaxKind.
ExclamationEqualsEqualsToken,e.default.SyntaxKind.ExclamationEqualsToken].includes(i.operatorToken.kind)&&!u)){let b=this.unwrapped(this.unwrapped(i.left).expression),
v=e.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;v&&(e.default.isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(v).some(
L=>this.written(this.accessUse(L)))&&this.ranges.set(v,{...this.ranges.get(v),string:!0})}let c,d,m,s=!1;if(u&&e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.name.text==="isSafeInteger"&&this.standard(i.expression.expression,"Number")&&this.builtinIntact("Number")&&i.arguments.length===1&&
(c=i.arguments[0],s=!0),e.default.isBinaryExpression(i)){let b=i.operatorToken.kind,v=this.evaluate(i.right,r);if(!v.dynamic&&v.values.length===1&&typeof v.values[0]==
"number"){let L=v.values[0];c=i.left,u||(b={[e.default.SyntaxKind.LessThanToken]:e.default.SyntaxKind.GreaterThanEqualsToken,[e.default.SyntaxKind.LessThanEqualsToken]:e.default.
SyntaxKind.GreaterThanToken,[e.default.SyntaxKind.GreaterThanToken]:e.default.SyntaxKind.LessThanEqualsToken,[e.default.SyntaxKind.GreaterThanEqualsToken]:e.default.
SyntaxKind.LessThanToken}[b]??e.default.SyntaxKind.Unknown),b===e.default.SyntaxKind.LessThanToken?m=Math.ceil(L)-1:b===e.default.SyntaxKind.LessThanEqualsToken?
m=Math.floor(L):b===e.default.SyntaxKind.GreaterThanToken?d=Math.floor(L)+1:b===e.default.SyntaxKind.GreaterThanEqualsToken?d=Math.ceil(L):c=void 0}}if(c){let b=this.
unwrapped(c),v=e.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;if(v&&(e.default.isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(
v).some(L=>this.written(this.accessUse(L)))){let L={...this.ranges.get(v)};if(s&&(L.integer=!0),d!==void 0&&(L.min=Math.max(L.min??-1/0,d)),m!==void 0&&(L.max=Math.
min(L.max??1/0,m)),this.ranges.set(v,L),L.integer&&Number.isSafeInteger(L.min)&&Number.isSafeInteger(L.max)&&L.max-L.min<128){let O=Array.from({length:Math.max(
0,L.max-L.min+1)},(U,K)=>L.min+K),Z=this.bindings.get(v);this.bindings.set(v,{values:Z&&!Z.dynamic?Z.values.filter(U=>O.includes(U)):O,dynamic:!1})}}}if(!u||!e.default.
isCallExpression(i))return;let g,C;if(e.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Array")&&i.arguments.
length===1){let b=this.evaluate(i.expression.expression,r);!b.dynamic&&b.values.every(v=>Array.isArray(v)&&!Et.has(v)&&v.every(L=>typeof L=="string"||typeof L==
"number"))&&(g=i.arguments[0],C={values:b.values.flatMap(v=>v),dynamic:!1})}else if(this.hasOwnCall(i)){let b=this.evaluate(i.arguments[0],r),v=this.unwrapped(i.
arguments[1]),L=e.default.isIdentifier(v)?this.symbol(v)?.valueDeclaration:void 0,O=this.evaluate(v,r);(L&&this.ranges.get(L)?.string||!O.dynamic&&O.values.length>
0&&O.values.every(U=>typeof U=="string"))&&!b.dynamic&&b.values.every(U=>!!U&&typeof U=="object"&&!Array.isArray(U))&&(g=i.arguments[1],C={values:b.values.flatMap(
U=>Object.keys(U)),dynamic:!1})}if(g&&C){g=this.unwrapped(g);let b=e.default.isIdentifier(g)?this.symbol(g)?.valueDeclaration:void 0;if(b&&(e.default.isParameter(
b)||e.default.isVariableDeclaration(b))&&!this.references(b).some(v=>this.written(this.accessUse(v)))){let v=this.bindings.get(b);this.bindings.set(b,v&&!v.dynamic?
{values:v.values.filter(L=>C.values.includes(L)),dynamic:!1}:C)}}}blockValue(i,u){let r=[],c=256,d=(s,g)=>{let C=g;for(let b of s){let v=[];for(let L of C){if(--c<
0){r.push({values:[],dynamic:!0});continue}let O=L.evaluator,Z=Vo(b,i,this.checker);if(Z){let U=O.evaluate(Z.collection,u),K=U.values.filter(oe=>Array.isArray(oe)&&
!Et.has(oe)),Q=K.flat().filter(st),re=!U.dynamic&&K.length===U.values.length&&K.length>0&&K.every(oe=>oe.length<=32&&oe.every(st)),J=O.evaluate(Z.input,u),le=J.
dynamic?Q:Q.filter(oe=>Ne(J.values).some(ue=>oe===ue));r.push({values:le,dynamic:!re||L.uncertain}),v.push({...L,uncertain:L.uncertain||!re});continue}if(e.default.
isReturnStatement(b)){let U=b.expression?O.evaluate(b.expression,u):{values:[void 0],dynamic:!1};r.push({...U,dynamic:U.dynamic||L.uncertain})}else if(!e.default.
isThrowStatement(b))if(e.default.isBlock(b))v.push(...d(b.statements,[L]));else if(e.default.isIfStatement(b)){let U=O.evaluate(b.expression,u),K=Ne(U.values).filter(
Q=>Q!==ke);for(let Q of[!0,!1]){if(!U.dynamic&&!K.some(le=>!!le===Q))continue;let re={evaluator:O.fork(),uncertain:L.uncertain};re.evaluator.refine(b.expression,
Q,u);let J=Q?b.thenStatement:b.elseStatement;v.push(...J?d(e.default.isBlock(J)?J.statements:[J],[re]):[re])}}else if(e.default.isVariableStatement(b)&&b.declarationList.
flags&e.default.NodeFlags.Const&&b.declarationList.declarations.every(U=>e.default.isIdentifier(U.name))){for(let U of b.declarationList.declarations)O.bindings.
set(U,O.declarationValue(U,u));v.push(L)}else{let U=K=>{e.default.isFunctionLike(K)||e.default.isClassDeclaration(K)||e.default.isClassExpression(K)||(e.default.
isReturnStatement(K)&&K.expression&&r.push({...O.evaluate(K.expression,u),dynamic:!0}),e.default.forEachChild(K,U))};U(b);for(let[K,Q]of O.bindings)O.bindings.set(
K,{...Q,dynamic:!0});v.push({evaluator:O,uncertain:!0})}}C=v}return C},m=d(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return m.length&&r.push({values:[
void 0],dynamic:m.some(s=>s.uncertain)}),r.length?_e(r):{values:[],dynamic:!1}}argumentValue(i,u){let r=u.dynamic;for(let c of this.references(i)){let d=!1,m=c;
for(;m.parent&&m.parent!==i.parent;){if(m=m.parent,e.default.isTryStatement(m)||e.default.isFunctionLike(m)){d=!1;break}e.default.isThrowStatement(m)&&(d=!0)}if(!d&&
(this.written(this.accessUse(c))&&(r=!0),u.values.some(s=>!!s&&typeof s=="object"))){let s=c.parent;!(e.default.isPropertyAccessExpression(s)&&s.expression===c&&
["includes","join"].includes(s.name.text)&&e.default.isCallExpression(s.parent)&&s.parent.expression===s&&this.builtinIntact("Array")&&u.values.every(C=>Array.isArray(
C)&&C.every(b=>b===null||["string","number","boolean","undefined"].includes(typeof b))))&&this.objectReferenceUnsafe(c,u)&&(r=!0)}}return{...u,dynamic:r}}methodReplacementConstructor(i,u,r=new Set){
if(i=this.unwrapped(i),r.has(i)||r.size>8)return!1;r=new Set(r).add(i);let c=this.symbol(i);c&&c.flags&e.default.SymbolFlags.Alias&&(c=this.checker?.getAliasedSymbol(
c));let d=c?.valueDeclaration;return d===u?!this.references(u).some(m=>this.written(this.accessUse(m))):!!d&&e.default.isVariableDeclaration(d)&&e.default.isVariableDeclarationList(
d.parent)&&!!(d.parent.flags&e.default.NodeFlags.Const)&&!this.references(d).some(m=>this.written(m))&&!!d.initializer&&this.methodReplacementConstructor(d.initializer,
u,r)}methodReplacementReceiver(i,u,r=new Set){if(i=this.unwrapped(i),!this.checker||r.has(i)||r.size>8)return!1;if(r=new Set(r).add(i),e.default.isIdentifier(i)){
let s=this.symbol(i)?.valueDeclaration;if(s&&this.references(s).some(g=>this.written(g)))return!1;if(s&&e.default.isVariableDeclaration(s)&&e.default.isVariableDeclarationList(
s.parent)&&s.parent.flags&e.default.NodeFlags.Const&&s.initializer)return this.methodReplacementReceiver(s.initializer,u,r);if(!s||!e.default.isParameter(s))return!1}else{
if(e.default.isNewExpression(i))return e.default.isClassDeclaration(u.parent)&&this.methodReplacementConstructor(i.expression,u.parent);if(i.kind===e.default.SyntaxKind.
ThisKeyword){let s=i.parent;for(;s&&!e.default.isClassDeclaration(s)&&!e.default.isClassExpression(s);){if(e.default.isFunctionDeclaration(s)||e.default.isFunctionExpression(
s)||e.default.canHaveModifiers(s)&&e.default.getModifiers(s)?.some(g=>g.kind===e.default.SyntaxKind.StaticKeyword))return!1;s=s.parent}if(!s)return!1}else return!1}
let c=de(u.name),d=this.checker.getTypeAtLocation(i);return!c||d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)||d.getConstructSignatures().length?
!1:this.checker.getPropertyOfType(d,c)?.valueDeclaration===u}methodReplacementCallable(i,u=new Set){if(i=this.unwrapped(i),u.has(i)||u.size>8)return;if(u=new Set(
u).add(i),e.default.isArrowFunction(i)||e.default.isFunctionExpression(i))return i;if(!e.default.isIdentifier(i))return;let r=this.symbol(i);r&&r.flags&e.default.
SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let c=r?.valueDeclaration;if(!(!c||c.getSourceFile().isDeclarationFile||this.references(c).some(d=>this.
written(d)))){if(e.default.isFunctionDeclaration(c))return c.body?c:void 0;if(e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&
c.parent.flags&e.default.NodeFlags.Const&&c.initializer){let d=m=>{for(let s=m.parent;s;s=s.parent){if(e.default.isPropertyDeclaration(s)&&!s.modifiers?.some(g=>g.
kind===e.default.SyntaxKind.StaticKeyword))return s;if(e.default.isFunctionLike(s)){if((e.default.isArrowFunction(s)||e.default.isFunctionExpression(s))&&e.default.
isExternalModule(s.getSourceFile())&&!s.asteriskToken&&!s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)){let g=s;for(;(e.default.isParenthesizedExpression(
g.parent)||e.default.isAsExpression(g.parent)||e.default.isTypeAssertionExpression(g.parent)||e.default.isNonNullExpression(g.parent)||e.default.isSatisfiesExpression(
g.parent))&&g.parent.expression===g;)g=g.parent;let C=e.default.isCallExpression(g.parent)&&g.parent.expression===g,b=!1;if(C&&e.default.isFunctionExpression(s)&&
!s.name){let v=L=>{e.default.isIdentifier(L)&&L.text==="arguments"&&(b=!0),b||e.default.forEachChild(L,v)};v(s)}if(C&&(!e.default.isFunctionExpression(s)||!s.name&&
!b))continue}return s}if(e.default.isSourceFile(s))return s}return m.getSourceFile()};return c.getSourceFile()===i.getSourceFile()&&i.getStart()<c.getEnd()&&d(c)===
d(i)?void 0:this.methodReplacementCallable(c.initializer,u)}}}methodReplacements(i){let u=this.methodReplacementState,r=u.byMethod.get(i);if(r)return r;if(!u.indexed){
u.indexed=!0;let m=s=>{if(!e.default.isTypeNode(s)){if(e.default.isBinaryExpression(s)&&s.operatorToken.kind===e.default.SyntaxKind.EqualsToken){let g=me(this.unwrapped(
s.left),this.checker);g&&u.writes.push({...g,value:s.right})}if(e.default.isCallExpression(s)&&s.arguments.length===2){let g=me(this.unwrapped(s.expression),this.
checker),C=this.unwrapped(s.arguments[1]);if(g?.name==="assign"&&this.standard(this.unwrapped(g.receiver),"Object")&&this.builtinIntact("Object")&&e.default.isObjectLiteralExpression(
C)&&C.properties.every(b=>(e.default.isPropertyAssignment(b)||e.default.isShorthandPropertyAssignment(b))&&de(b.name)!==void 0)){let b=new Map;for(let v of C.properties)
e.default.isPropertyAssignment(v)&&de(v.name)!=="__proto__"?b.set(de(v.name),v.initializer):e.default.isShorthandPropertyAssignment(v)&&b.set(v.name.text,v.name);
for(let[v,L]of b)u.writes.push({receiver:s.arguments[0],name:v,value:L})}}e.default.forEachChild(s,m)}};for(let s of this.sources.length?this.sources:[i.getSourceFile()])
m(s)}let c=[],d=de(i.name);for(let m of u.writes){if(!d||m.name!==d||!this.methodReplacementReceiver(m.receiver,i))continue;let s=this.methodReplacementCallable(
m.value);!s?.body||s.asteriskToken||s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||s.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||
g.initializer)||c.push(s)}return u.byMethod.set(i,c),c}methodValue(i,u,r=new Set){if(!i.body||r.has(i)||r.size>40||!e.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(C=>C.kind===e.default.SyntaxKind.ProtectedKeyword||C.kind===e.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(C=>C.kind===e.default.SyntaxKind.AsyncKeyword||
C.kind===e.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(C=>!e.default.isIdentifier(C.name)||C.dotDotDotToken||C.initializer))return{values:[],
dynamic:!0};let c=this.methodReplacements(i),d=c.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(C=>this.written(this.accessUse(C))),m=this.
fork();for(let[C,b]of this.runtimeParameters(i).entries())m.bindings.set(b,this.argumentValue(b,u[C]??{values:[],dynamic:!0}));let s=new Set(r).add(i),g=_e([m.blockValue(
i.body,s),...c.map(C=>{if(!C.body)return{values:[],dynamic:!0};let b=this.fork();for(let[L,O]of this.runtimeParameters(C).entries())b.bindings.set(O,this.argumentValue(
O,u[L]??{values:[],dynamic:!0}));let v=new Set(s).add(C);return e.default.isBlock(C.body)?b.blockValue(C.body,v):b.evaluate(C.body,v)})]);return d?{...g,dynamic:!0,
classDomain:void 0}:g}runtimeParameters(i){return i.parameters.filter(u=>!e.default.isIdentifier(u.name)||u.name.text!=="this")}functionValue(i,u){let r=this.symbol(
i.expression);r&&r.flags&e.default.SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let c=r?.valueDeclaration;if(c&&e.default.isMethodDeclaration(c))return this.
methodValue(c,i.arguments.map(g=>this.evaluate(g,u)),u);let d=c&&e.default.isFunctionDeclaration(c)?c:c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(
c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer&&e.default.isArrowFunction(c.initializer)?c.initializer:void 0;if(!d?.body||d.getSourceFile().
isDeclarationFile||!c||u.has(d)||u.size>40||d.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||e.default.isFunctionDeclaration(d)&&d.asteriskToken||
d.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||g.initializer)||this.references(c).some(g=>this.written(this.accessUse(g))))return;let m=this.
fork();for(let[g,C]of this.runtimeParameters(d).entries()){let b=this.evaluate(i.arguments[g],u);m.bindings.set(C,this.argumentValue(C,b))}let s=new Set(u).add(
d);return e.default.isBlock(d.body)?m.blockValue(d.body,s):m.evaluate(d.body,s)}exported(i){if(!e.default.isVariableDeclaration(i)||!e.default.isVariableDeclarationList(
i.parent)||!e.default.isVariableStatement(i.parent.parent))return!1;let u=i.parent.parent,r=u.parent;if(!e.default.isSourceFile(r))return!1;if(u.modifiers?.some(
m=>m.kind===e.default.SyntaxKind.ExportKeyword))return!0;let c=i.name,d=c&&this.checker?.getSymbolAtLocation(c);return!!d&&r.statements.some(m=>e.default.isExportDeclaration(
m)&&m.exportClause&&e.default.isNamedExports(m.exportClause)&&m.exportClause.elements.some(s=>this.checker?.getExportSpecifierLocalTargetSymbol(s)===d))}inputOwned(i){
if(wt(i).some(s=>Ke(e.default.isCallExpression(s.expression)?s.expression.expression:s.expression,i.getSourceFile(),this.checker)==="Input"))return!0;if(!e.default.
isClassDeclaration(i.parent))return!1;let u=dt(i.parent,this.checker),r=u&&nt(u.expression,this)?.get("inputs");if(!r)return!1;let c=this.evaluate(r),d=de(i.name),
m=c.values.flatMap(s=>Array.isArray(s)?s:[s]);return c.dynamic||m.some(s=>typeof s=="string"?s.split(":")[0].trim()===d:s&&typeof s=="object"&&!Array.isArray(s)?
s.name===d:!0)}accessUse(i){let u=i;for(;(e.default.isPropertyAccessExpression(u.parent)||e.default.isElementAccessExpression(u.parent))&&u.parent.expression===
u||(e.default.isParenthesizedExpression(u.parent)||e.default.isAsExpression(u.parent)||e.default.isTypeAssertionExpression(u.parent)||e.default.isNonNullExpression(
u.parent)||e.default.isSatisfiesExpression(u.parent))&&u.parent.expression===u;)u=u.parent;return u}written(i){let u=i;for(;;){let c=u.parent;if((e.default.isParenthesizedExpression(
c)||e.default.isAsExpression(c)||e.default.isTypeAssertionExpression(c)||e.default.isNonNullExpression(c)||e.default.isSatisfiesExpression(c))&&c.expression===u||
e.default.isPropertyAssignment(c)&&c.initializer===u||e.default.isShorthandPropertyAssignment(c)&&c.name===u||(e.default.isSpreadElement(c)||e.default.isSpreadAssignment(
c))&&c.expression===u||e.default.isArrayLiteralExpression(c)&&c.elements.some(d=>d===u)||e.default.isObjectLiteralExpression(c)&&c.properties.some(d=>d===u))u=c;else
break}let r=u.parent;return e.default.isBinaryExpression(r)&&r.left===u&&r.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&r.operatorToken.kind<=e.default.
SyntaxKind.LastAssignment||(e.default.isForOfStatement(r)||e.default.isForInStatement(r))&&r.initializer===u||(e.default.isPrefixUnaryExpression(r)||e.default.isPostfixUnaryExpression(
r))&&[e.default.SyntaxKind.PlusPlusToken,e.default.SyntaxKind.MinusMinusToken].includes(r.operator)||e.default.isDeleteExpression(r)}objectReferenceUnsafe(i,u){
let r=this.accessUse(i);if(this.written(r)||e.default.isCallExpression(r.parent)&&r.parent.expression===r)return!0;let c=u.values,d=i;for(;d!==r;){let m=d.parent;
if(e.default.isPropertyAccessExpression(m)||e.default.isElementAccessExpression(m)){let s=e.default.isPropertyAccessExpression(m)?m.name.text:m.argumentExpression&&
(e.default.isStringLiteralLike(m.argumentExpression)||e.default.isNumericLiteral(m.argumentExpression))?m.argumentExpression.text:void 0;if(s===void 0){if(c.some(
g=>!g||typeof g!="object"||Object.values(g).some(C=>C!==null&&typeof C=="object")))return!0;c=c.flatMap(g=>Object.values(g)),d=m;continue}c=c.flatMap(g=>g&&typeof g==
"object"?[g[s]??ke]:[ke])}d=m}return c.some(m=>m===ke||!!m&&typeof m=="object")}closedComputedBody(i){if(!i.modifiers?.some(c=>c.kind===e.default.SyntaxKind.ReadonlyKeyword)||
i.modifiers.some(c=>c.kind===e.default.SyntaxKind.StaticKeyword)||this.inputOwned(i)||e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(i.parent)||
this.references(i).some(c=>this.written(this.accessUse(c))))return;let u=i.initializer;if(!u||!e.default.isCallExpression(u)||Ke(u.expression,u.getSourceFile(),
this.checker)!=="computed")return;let r=u.arguments[0];return r&&e.default.isArrowFunction(r)&&!r.parameters.length?r.body:void 0}computedMemberValue(i,u=new Set){
let r=this.closedComputedBody(i);return r?{...e.default.isBlock(r)?this.blockValue(r,u):this.evaluate(r,u),classDomain:r}:{values:[],dynamic:!0}}computedCallBody(i){
let u=this.symbol(i.expression)?.valueDeclaration;return u&&e.default.isPropertyDeclaration(u)?this.closedComputedBody(u):void 0}trustedInputRead(i){if(!e.default.
isCallExpression(i)||i.arguments.length||!e.default.isPropertyAccessExpression(i.expression)||i.expression.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;
let u=this.symbol(i.expression)?.valueDeclaration;if(!u||!e.default.isPropertyDeclaration(u)||!u.modifiers?.some(c=>c.kind===e.default.SyntaxKind.ReadonlyKeyword)||
u.modifiers.some(c=>c.kind===e.default.SyntaxKind.StaticKeyword)||!e.default.isClassDeclaration(u.parent)||this.computedOwnerEscaped(u.parent)||this.references(
u).some(c=>this.written(this.accessUse(c))))return!1;let r=u.initializer;return!!r&&e.default.isCallExpression(r)&&Ke(r.expression,r.getSourceFile(),this.checker)===
"input"}classGuardIntact(){if(!this.builtinIntact("RegExp"))return!1;let i=!0,u=r=>{if(!i||e.default.isTypeNode(r))return;let c=me(r,this.checker);if(e.default.
isIdentifier(r)&&["Function","eval"].includes(r.text)&&this.standard(r,r.text)&&(i=!1),c?.name&&["getPrototypeOf","setPrototypeOf"].includes(c.name)&&(i=!1),this.
unknownIntrinsicMember(r,"RegExp")&&(i=!1),c?.name&&["constructor","__proto__","prototype"].includes(c.name)&&!(c.name==="prototype"&&this.standard(c.receiver,"\
Object"))&&(i=!1),c&&this.standard(c.receiver,"Object")&&(c.name===void 0||["getPrototypeOf","setPrototypeOf"].includes(c.name))&&(i=!1),e.default.isIdentifier(
r)&&r.text==="Object"&&this.standard(r,"Object")&&this.accessUse(r)===r&&(i=!1),e.default.isBindingElement(r)){let d=r.propertyName?e.default.isComputedPropertyName(
r.propertyName)?Ye(r.propertyName.expression,this.checker):de(r.propertyName):de(r.name);(d===void 0?r.propertyName&&e.default.isComputedPropertyName(r.propertyName):
["constructor","prototype","__proto__"].includes(d))&&(i=!1)}if(e.default.isElementAccessExpression(r)&&this.standard(r.expression,"Object")&&(i=!1),e.default.isIdentifier(
r)&&r.text==="Reflect"&&this.standard(r,"Reflect")&&(i=!1),(e.default.isPropertyAccessExpression(r)&&["test","exec"].includes(r.name.text)&&this.written(r)||e.default.
isElementAccessExpression(r)&&r.argumentExpression&&(!e.default.isStringLiteralLike(r.argumentExpression)||["test","exec"].includes(r.argumentExpression.text))&&
this.written(r)&&/RegExp|prototype/.test(r.expression.getText()))&&(i=!1),e.default.isCallExpression(r)&&me(r.expression,this.checker)){let d=me(r.expression,this.
checker).name;if((d==="getPrototypeOf"||d==="setPrototypeOf")&&(i=!1),d==="defineProperty"){let m=this.evaluate(r.arguments[1]);(m.dynamic||m.values.some(s=>s===
"test"||s==="exec"))&&(i=!1)}if(d&&["defineProperties","assign"].includes(d))for(let m of r.arguments.slice(1))e.default.isObjectLiteralExpression(m)&&m.properties.
some(s=>["test","exec"].includes(de(s.name)??""))&&(i=!1)}e.default.forEachChild(r,u)};for(let r of this.sources)u(r);return i}computedOwnerEscaped(i){if(i.heritageClauses?.
some(d=>d.token===e.default.SyntaxKind.ExtendsKeyword))return!0;if(!this.ownerExposure.indexed){this.ownerExposure.indexed=!0;let d=b=>{b&&b.flags&e.default.SymbolFlags.
Alias&&(b=this.checker?.getAliasedSymbol(b));let v=b?.valueDeclaration;v&&e.default.isClassDeclaration(v)&&this.ownerExposure.owners.add(v)},m=new Set,s=b=>{if(!(!b||
m.has(b))){if(m.add(b),b.isUnionOrIntersection()){for(let v of b.types)s(v);return}for(let v of b.aliasTypeArguments??[])s(v);if(b.flags&e.default.TypeFlags.Object&&
b.objectFlags&e.default.ObjectFlags.Reference)for(let v of this.checker?.getTypeArguments(b)??[])s(v);if(!b.getConstructSignatures().length&&(d(b.getSymbol()),b.
isClassOrInterface()))for(let v of b.getBaseTypes()??[])s(v)}},g=b=>{e.default.isTypeReferenceNode(b)&&d(this.checker?.getSymbolAtLocation(b.typeName)),e.default.
forEachChild(b,g)},C=b=>{if(e.default.isTypeNode(b)){g(b);return}if((e.default.isIdentifier(b)&&!(e.default.isPropertyAccessExpression(b.parent)&&b.parent.name===
b)||e.default.isPropertyAccessExpression(b))&&!e.default.isImportSpecifier(b.parent)&&!e.default.isImportClause(b.parent)&&!e.default.isExportSpecifier(b.parent)&&
!e.default.isExportAssignment(b.parent)){let v=this.symbol(b);v&&v.flags&e.default.SymbolFlags.Alias&&(v=this.checker?.getAliasedSymbol(v));let L=v?.valueDeclaration;
L&&e.default.isClassDeclaration(L)&&b!==L.name&&d(v)}e.default.isNewExpression(b)&&(d(this.symbol(this.unwrapped(b.expression))),s(this.checker?.getTypeAtLocation(
b))),(e.default.isAsExpression(b)||e.default.isTypeAssertionExpression(b))&&(s(this.checker?.getTypeAtLocation(b.expression)),s(this.checker?.getTypeAtLocation(
b))),(e.default.isParameter(b)||e.default.isPropertyDeclaration(b)||e.default.isVariableDeclaration(b)||e.default.isPropertyAccessExpression(b)||e.default.isElementAccessExpression(
b)||e.default.isCallExpression(b))&&s(this.checker?.getTypeAtLocation(b)),e.default.isClassDeclaration(b)&&b.heritageClauses?.some(v=>v.token===e.default.SyntaxKind.
ExtendsKeyword)&&s(this.checker?.getTypeAtLocation(b)),e.default.forEachChild(b,C)};for(let b of this.sources)C(b)}if(this.ownerExposure.owners.has(i))return!0;
let u=this.computedOwnerEscapeCache.get(i);if(u!==void 0)return u;let r=!1,c=d=>{if(!(r||e.default.isClassDeclaration(d)||e.default.isClassExpression(d)||e.default.
isFunctionDeclaration(d)||e.default.isFunctionExpression(d)||(e.default.isMethodDeclaration(d)||e.default.isGetAccessorDeclaration(d)||e.default.isSetAccessorDeclaration(
d))&&d.parent!==i)){if(d.kind===e.default.SyntaxKind.ThisKeyword){let m=d,s=!1;for(;(e.default.isParenthesizedExpression(m.parent)||e.default.isAsExpression(m.parent)||
e.default.isTypeAssertionExpression(m.parent)||e.default.isNonNullExpression(m.parent))&&m.parent.expression===m;)s||=e.default.isAsExpression(m.parent)||e.default.
isTypeAssertionExpression(m.parent),m=m.parent;let g=m.parent;(s||!(e.default.isPropertyAccessExpression(g)||e.default.isElementAccessExpression(g))||g.expression!==
m||e.default.isElementAccessExpression(g)&&this.written(this.accessUse(g)))&&(r=!0)}e.default.forEachChild(d,c)}};for(let d of i.members)!e.default.isClassStaticBlockDeclaration(
d)&&!(e.default.canHaveModifiers(d)&&e.default.getModifiers(d)?.some(m=>m.kind===e.default.SyntaxKind.StaticKeyword))&&c(d);return this.computedOwnerEscapeCache.
set(i,r),r}references(i){let u=this.referenceCache.get(i);if(u)return u;let r=i.name,c=r?this.checker?.getSymbolAtLocation(r):void 0;if(!c)return[];c.flags&e.default.
SymbolFlags.Alias&&(c=this.checker?.getAliasedSymbol(c));let d=s=>{if(!e.default.isTypeNode(s)){if(e.default.isPropertyAccessExpression(s)||e.default.isIdentifier(
s)&&!(e.default.isPropertyAccessExpression(s.parent)&&s.parent.name===s)){let g=this.symbol(s);if(g&&g.flags&e.default.SymbolFlags.Alias&&(g=this.checker?.getAliasedSymbol(
g)),g){let C=this.referenceState.bySymbol.get(g)??[];C.push(s),this.referenceState.bySymbol.set(g,C)}}e.default.forEachChild(s,d)}};for(let s of this.sources.length?
this.sources:[i.getSourceFile()])this.referenceState.indexed.has(s)||(this.referenceState.indexed.add(s),d(s));let m=(c?this.referenceState.bySymbol.get(c)??[]:
[]).filter(s=>s!==r);return this.referenceCache.set(i,m),m}declarationValue(i,u=new Set){let r=this.evaluate(i.initializer,u),c=e.default.isVariableDeclaration(
i)?!(e.default.isVariableDeclarationList(i.parent)&&i.parent.flags&e.default.NodeFlags.Const):e.default.isPropertyDeclaration(i)?!i.modifiers?.some(m=>m.kind===
e.default.SyntaxKind.ReadonlyKeyword)||this.inputOwned(i):!1;e.default.isPropertyDeclaration(i)&&e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(
i.parent)&&(c=!0);let d=[];for(let m of this.references(i)){let s=m.parent;if(this.written(this.accessUse(m))&&(c=!0),e.default.isBinaryExpression(s)&&s.left===
m&&s.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&s.operatorToken.kind<=e.default.SyntaxKind.LastAssignment?(c=!0,s.operatorToken.kind===e.default.
SyntaxKind.EqualsToken&&d.push(this.evaluate(s.right,u))):(e.default.isPostfixUnaryExpression(s)||e.default.isPrefixUnaryExpression(s)&&[e.default.SyntaxKind.PlusPlusToken,
e.default.SyntaxKind.MinusMinusToken].includes(s.operator))&&(c=!0),r.values.some(g=>!!g&&typeof g=="object")){(this.exported(i)||e.default.isPropertyDeclaration(
i)&&!i.modifiers?.some(L=>L.kind===e.default.SyntaxKind.PrivateKeyword))&&(c=!0);let g=e.default.isShorthandPropertyAssignment(s)||e.default.isPropertyAssignment(
s)?s.parent:void 0,C=g&&e.default.isObjectLiteralExpression(g)&&e.default.isCallExpression(g.parent)&&qo(g.parent.expression,g.getSourceFile(),this.checker),b=e.default.
isCallExpression(s)&&this.hasOwnCall(s)&&s.arguments[0]===m,v=e.default.isSpreadAssignment(s)&&r.values.every(L=>!!L&&typeof L=="object"&&!Array.isArray(L)&&Object.
values(L).every(O=>O===null||typeof O!="object"));!C&&!v&&!b&&this.objectReferenceUnsafe(m,r)&&(c=!0)}}return{..._e([r,...d]),dynamic:c||r.dynamic||d.some(m=>m.
dynamic)}}parameterValues(i,u){let r=i.parent,c=e.default.isArrowFunction(r)&&e.default.isVariableDeclaration(r.parent)&&e.default.isVariableDeclarationList(r.parent.
parent)&&r.parent.parent.flags&e.default.NodeFlags.Const?r.parent:e.default.isMethodDeclaration(r)&&r.modifiers?.some(b=>b.kind===e.default.SyntaxKind.PrivateKeyword)?
r:void 0;if(!c||this.exported(c)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let d=this.references(c),m=r.parameters.indexOf(i);if(!d.length)return{
values:[],dynamic:!0};let s=d.map(b=>e.default.isCallExpression(b.parent)&&b.parent.expression===b&&b.parent.arguments[m]?this.evaluate(b.parent.arguments[m],u):
{values:[],dynamic:!0}),g=_e(s),C=this.references(i).some(b=>this.written(this.accessUse(b))||g.values.some(v=>!!v&&typeof v=="object")&&this.objectReferenceUnsafe(
b,g));return{...g,dynamic:g.dynamic||C}}mapKeys(i,u){let r=this.symbol(i)?.valueDeclaration;if(!r||!(e.default.isVariableDeclaration(r)||e.default.isPropertyDeclaration(
r))||!r.initializer||!e.default.isNewExpression(r.initializer))return{values:[],dynamic:!0};if(this.exported(r)||(e.default.isVariableDeclaration(r)?!(e.default.
isVariableDeclarationList(r.parent)&&r.parent.flags&e.default.NodeFlags.Const):!r.modifiers?.some(m=>m.kind===e.default.SyntaxKind.PrivateKeyword)))return{values:[],
dynamic:!0};let c=this.symbol(r.initializer.expression);if(c?.name!=="Map"||!c.declarations?.some(m=>this.libraries.some(s=>Y(s,m.getSourceFile().fileName))))return{
values:[],dynamic:!0};if(r.initializer.arguments?.length)return{values:[],dynamic:!0};let d=[];for(let m of this.references(r)){let s=m.parent;if(!(e.default.isForOfStatement(
s)&&s.expression===m)){if(!e.default.isPropertyAccessExpression(s)||s.expression!==m||!e.default.isCallExpression(s.parent)||s.parent.expression!==s){d.push({values:[],
dynamic:!0});continue}s.name.text==="set"?(d.push(this.evaluate(s.parent.arguments[0],u)),e.default.isExpressionStatement(s.parent.parent)||d.push({values:[],dynamic:!0})):
["get","has","delete","clear","entries","keys","values"].includes(s.name.text)||d.push({values:[],dynamic:!0})}}return d.length?_e(d):{values:[],dynamic:!0}}evaluate(i,u=new Set,r){
if(!i||u.has(i)||u.size>40)return{values:[],dynamic:!0};let c=r?.(i);if(c)return c;u=new Set(u).add(i);let d=m=>this.evaluate(m,u,r);if(e.default.isStringLiteralLike(
i)||e.default.isNumericLiteral(i))return{values:[e.default.isNumericLiteral(i)?Number(i.text):i.text],dynamic:!1};if(i.kind===e.default.SyntaxKind.TrueKeyword||
i.kind===e.default.SyntaxKind.FalseKeyword)return{values:[i.kind===e.default.SyntaxKind.TrueKeyword],dynamic:!1};if(i.kind===e.default.SyntaxKind.NullKeyword)return{
values:[null],dynamic:!1};if(e.default.isIdentifier(i)&&i.text==="undefined"&&this.checker&&!this.checker.getSymbolAtLocation(i)?.declarations?.length)return{values:[
void 0],dynamic:!1};if(e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(
i)||e.default.isSatisfiesExpression(i))return d(i.expression);if(e.default.isConditionalExpression(i))return di(d(i.condition),()=>d(i.whenTrue),()=>d(i.whenFalse));
if(e.default.isPrefixUnaryExpression(i)){let m=d(i.operand);return i.operator===e.default.SyntaxKind.ExclamationToken?{values:Ne(m.values).filter(s=>s!==ke).map(
s=>!s),dynamic:m.dynamic}:[e.default.SyntaxKind.PlusToken,e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.TildeToken].includes(i.operator)?{values:m.values.
filter(s=>typeof s=="number").map(s=>i.operator===e.default.SyntaxKind.MinusToken?-s:i.operator===e.default.SyntaxKind.TildeToken?~s:s),dynamic:m.dynamic||!m.values.
every(s=>typeof s=="number")}:{values:[],dynamic:!0}}if(e.default.isBinaryExpression(i)){let m=d(i.left);if(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken)
return Ln(m,()=>d(i.right),"||");if(i.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken)return Ln(m,()=>d(i.right),"??");if(i.operatorToken.kind===
e.default.SyntaxKind.AmpersandAmpersandToken)return Ln(m,()=>d(i.right),"&&");let s=d(i.right);if([e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.AsteriskToken,
e.default.SyntaxKind.SlashToken,e.default.SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let g=[],C=!1;for(let b of Ne(m.values))for(let v of Ne(s.values)){
if(!st(b)||!st(v)){C=!0;continue}let L=Number(b),O=Number(v),Z=i.operatorToken.kind===e.default.SyntaxKind.MinusToken?L-O:i.operatorToken.kind===e.default.SyntaxKind.
AsteriskToken?L*O:i.operatorToken.kind===e.default.SyntaxKind.SlashToken?L/O:L%O;Number.isFinite(Z)?g.push(Z):C=!0}return{values:g.slice(0,128),dynamic:m.dynamic||
s.dynamic||C||!g.length||g.length>128}}if(i.operatorToken.kind===e.default.SyntaxKind.PlusToken)return pi(m,s)}if(e.default.isTemplateExpression(i)){let m={values:[
i.head.text],dynamic:!1};for(let s of i.templateSpans){let g=d(s.expression),C=[],b=!1;for(let L of m.values)for(let O of Ne(g.values))st(O)?C.push(`${String(L)}${String(
O)}${s.literal.text}`):b=!0;g.dynamic&&C.push(...m.values,s.literal.text);let v=[];for(let L of et(m))for(let O of et(g))st(O)&&v.push(`${String(L)}${String(O)}${s.
literal.text}`);m={values:C.slice(0,128),dynamic:m.dynamic||g.dynamic||b||C.length>128,fragments:m.dynamic||g.dynamic||b,completeValues:v.slice(0,128)}}return m}
if(e.default.isArrayLiteralExpression(i)){let m=i.elements.map(g=>e.default.isSpreadElement(g)?d(g.expression):d(g)),s=m.flatMap(g=>g.values);return ci.set(s,_e(
m)),{values:[s],dynamic:m.some(g=>g.dynamic),fragments:m.some(g=>g.fragments)}}if(e.default.isObjectLiteralExpression(i)){let m={},s=!1,g=!1;for(let C of i.properties){
if(e.default.isSpreadAssignment(C)){let L=d(C.expression);s||=L.dynamic,g||=!!L.fragments;for(let O of L.values)O&&typeof O=="object"&&!Array.isArray(O)&&Object.
assign(m,O);continue}let b=de(C.name);if(!b){s=!0;continue}let v=e.default.isPropertyAssignment(C)?d(C.initializer):e.default.isShorthandPropertyAssignment(C)?d(
C.name):{values:[],dynamic:!0};m[b]=Ko(v),s||=v.dynamic,g||=!!v.fragments}return{values:[m],dynamic:s,fragments:g}}if(e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.expression.kind===e.default.SyntaxKind.ThisKeyword&&i.arguments.length===0){let m=this.symbol(i.expression)?.valueDeclaration;if(m&&
e.default.isPropertyDeclaration(m)&&m.modifiers?.some(s=>s.kind===e.default.SyntaxKind.ReadonlyKeyword)){let s=i.parent;for(;s&&!e.default.isClassDeclaration(s);)
s=s.parent;if(s===m.parent)return this.computedMemberValue(m,u)}}if(e.default.isCallExpression(i)){let m=this.functionValue(i,u);if(m)return m}if(e.default.isElementAccessExpression(
i)){let m=d(i.expression),s=d(i.argumentExpression),g=[];for(let C of m.values)for(let b of s.values)C&&typeof C=="object"&&(typeof b=="string"||typeof b=="numb\
er")&&g.push(Object.hasOwn(C,b)?C[String(b)]:ke);return{values:Ne(g).filter(C=>C!==ke),dynamic:m.dynamic||s.dynamic||!g.length||g.includes(ke)}}if(e.default.isPropertyAccessExpression(
i)){let m=d(i.expression),s=[];for(let g of m.values)g&&typeof g=="object"&&!Array.isArray(g)&&g[i.name.text]!==void 0&&s.push(g[i.name.text]);if(s.length)return{
values:s,dynamic:m.dynamic||s.includes(ke)}}if(e.default.isIdentifier(i)||e.default.isPropertyAccessExpression(i)){let m=this.symbol(i);if(m&&m.flags&e.default.
SymbolFlags.Alias)try{m=this.checker.getAliasedSymbol(m)}catch{return{values:[],dynamic:!0}}let s=m?.valueDeclaration??m?.declarations?.[0];if(s&&this.bindings.
has(s)){let g=this.bindings.get(s),C=this.references(s).flatMap(b=>e.default.isBinaryExpression(b.parent)&&b.parent.left===b&&b.parent.operatorToken.kind===e.default.
SyntaxKind.EqualsToken?[d(b.parent.right)]:[]);return C.length?{..._e([g,...C]),dynamic:!0}:g}if(s&&e.default.isParameter(s))return this.parameterValues(s,u);if(s&&
e.default.isBindingElement(s)&&e.default.isArrayBindingPattern(s.parent)&&s.parent.elements[0]===s&&e.default.isVariableDeclaration(s.parent.parent)){let g=s.parent.
parent.parent;if(e.default.isVariableDeclarationList(g)&&e.default.isForOfStatement(g.parent))return this.mapKeys(g.parent.expression,u)}if(s&&e.default.isVariableDeclaration(
s)&&!s.initializer&&e.default.isVariableDeclarationList(s.parent)&&e.default.isForOfStatement(s.parent.parent)){let g=d(s.parent.parent.expression);return{values:g.
values.flatMap(C=>Array.isArray(C)?C:[]),dynamic:!(s.parent.flags&e.default.NodeFlags.Const)||g.dynamic||g.values.some(C=>!Array.isArray(C))}}if(s&&(e.default.isVariableDeclaration(
s)||e.default.isPropertyDeclaration(s)||e.default.isPropertyAssignment(s)))return this.declarationValue(s,u);if(!this.checker&&e.default.isIdentifier(i)){for(let g of i.
getSourceFile().statements)if(e.default.isVariableStatement(g)){for(let C of g.declarationList.declarations)if(e.default.isIdentifier(C.name)&&C.name.text===i.text)
return d(C.initializer)}}}return{values:[],dynamic:!0}}};function Pn(f){for(;e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f);)f=f.expression;
return f}function nt(f,i,u=new Set){if(f=Pn(f),u.has(f)||u.size>40)return;if(u=new Set(u).add(f),!e.default.isObjectLiteralExpression(f)){let c=i.checker?.getSymbolAtLocation(
f);c?.flags&&c.flags&e.default.SymbolFlags.Alias&&(c=i.checker?.getAliasedSymbol(c));let d=c?.valueDeclaration;return d&&e.default.isVariableDeclaration(d)&&d.initializer&&
d.initializer!==f?nt(d.initializer,i,u):void 0}let r=new Map;for(let c of f.properties)if(e.default.isPropertyAssignment(c)){let d=de(c.name);d&&r.set(d,c.initializer)}else
e.default.isShorthandPropertyAssignment(c)&&r.set(c.name.text,c.name);return r}function we(f){return f.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
we({values:i,dynamic:!1}):[])}var Bo=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function bs(f){let i=[],u=new Dn;for(let[r,c]of f){if(!r.endsWith(".ts"))continue;let d=e.default.createSourceFile(r,c,e.default.ScriptTarget.Latest,!0);for(let m of Kt(
d)){let s=dt(m);if(!s)continue;let g=nt(s.expression,u),C=we(u.evaluate(g?.get("selector")))[0];C&&i.push({file:r,name:m.name?.text??"(anonymous)",selector:C,kind:s.
kind})}}return i.sort((r,c)=>r.file.localeCompare(c.file)||r.name.localeCompare(c.name))}async function vs(f){let i=f.policy.checks;if(!i)return{status:"not_con\
figured",valid:!f.requireSourceChecks&&f.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let u=W.default.resolve(f.root),r=W.default.resolve(
u,f.config.output),c=new Map,d=[],m=[],s=0,g=new Set,C=t=>{let n=JSON.stringify([t.file,t.line,t.column,t.rule,t.source,t.message,t.severity]);g.has(n)||(g.add(
n),d.push(t))},b=new Map,v={policy:f.policy,emit:C,recordProperty(t,n){let a=b.get(t)??new Set;a.add(n),b.set(t,a)},checked:()=>{s++},utilities:await wo()},L=(t,n,a=0)=>({
file:Wt(u,t),text:n,offset:a}),O=(t,n,a,o="",p=0,l="error",h)=>C(Qe(L(t,o,p),n,l,a,l==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",h));async function Z(t){if(!Y(u,t)){O(t,"source-error","Source path escapes the project root.");return}let n=W.default.
relative(u,t).split(W.default.sep),a=u;try{for(let o of n)if(a=W.default.join(a,o),(await St.default.lstat(a)).isSymbolicLink()){O(t,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await St.default.stat(t)).isFile()){O(t,"source-error","Expected a source file.");return}return await St.default.
readFile(t,"utf8")}catch(o){O(t,"source-error",`Cannot read source: ${o.message}`);return}}let U=[];for(let t of i.i18n?.dictionaries??[]){let n=W.default.resolve(
u,t.file),a=await Z(n);if(a!==void 0)try{U.push((0,Nn.readMessageDictionary)(a,t.complete))}catch(o){O(n,"source-error",`Cannot use message dictionary: ${o.message}`,
a)}}let K=i.i18n?(0,Nn.createMessageChecks)(i.i18n,U,{messages:new Map(Object.entries(Ro)),complete:!0}):void 0,Q=(t,n,a,o,p)=>(l,h,F,S,k,y,w=[],x={start:k,end:y})=>{
s++;let D=a.slice(x.start,x.end).trim(),A=(0,De.withBaselineSubject)(Qe(L(t,n,o(k)),l,h,F,S,D),"i18n",F,D);C(p?(0,De.withBaselineContext)(A,...p,...w):A)},re=[],
J=W.default.join(u,"angular.json"),le,oe=!1;try{await St.default.lstat(J),oe=!0}catch(t){t.code!=="ENOENT"&&O(J,"source-error",`Cannot inspect Angular workspace\
: ${t.message}`)}if(oe){let t=await Z(J);if(t!==void 0)try{let n=(0,De.workspaceSourceRoots)(J,t);n.length===1&&(le=n[0].styles);for(let{name:a,sourceRoot:o}of n){
let p=W.default.resolve(u,o),l=!Y(r,p)&&!W.default.relative(u,p).split(W.default.sep).some(F=>Bt.has(F));if(l&&i.source_roots.some(F=>Y(W.default.resolve(u,F),p)))
continue;let h=i.excluded_projects?.find(F=>F.name===a);if(h)re.push({name:a,source_root:o,reason:h.reason});else{let F=l&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";C(Qe(L(J,t),"uncovered-project","warning",`Angular proj\
ect ${a} is outside the inspected source roots: ${o}.`,`${F} For an intentional exclusion, record ${JSON.stringify(a)} with a reason in checks.excluded_projects\
.`,a))}}}catch(n){O(J,"parse-error",n.message,t)}}async function ue(t){if(!Y(u,t))return O(t,"source-error","Source root escapes the project root."),0;if(Y(r,t)||
W.default.relative(u,t).split(W.default.sep).some(n=>Bt.has(n)))return 0;try{let n=await St.default.lstat(t);if(n.isSymbolicLink())return O(t,"source-error","Sy\
mlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let p of(await St.default.readdir(t)).sort())o+=await ue(W.default.join(t,p));return o}
if(!n.isFile()||!ys.has(W.default.extname(t)))return 0;let a=await Z(t);return a===void 0?0:(c.set(t,a),1)}catch(n){return O(t,"source-error",`Cannot enumerate \
source: ${n.message}`),0}}for(let t of i.source_roots){let n=W.default.resolve(u,t);await ue(n)||O(n,"source-error","Configured source root contains no inspecta\
ble source files.")}let pe=[],ce=[];function G(t){let n=u;for(let a of W.default.relative(u,t).split(W.default.sep)){n=W.default.join(n,a);try{if(Me.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let X=i.local_component_roots===void 0?[u]:[];for(let t of i.local_component_roots??[]){let n=W.default.resolve(
u,t);if(!Y(u,n)||Y(r,n)||G(n)||W.default.relative(u,n).split(W.default.sep).some(a=>Bt.has(a.toLowerCase()))){O(n,"source-error","Local component root must be a\
 project source directory without symlinks.");continue}try{if(Me.default.statSync(n).isDirectory()){X.push(n);continue}}catch{}O(n,"source-error","Local compone\
nt root is not an accessible source directory.")}function ge(t){return/\.d\.(?:ts|mts|cts)$/.test(t)||W.default.basename(t)==="package.json"}function ye(t,n=!1){
let a=W.default.resolve(t);if(!n&&(ge(a)||/\.(?:js|mjs|cjs)$/.test(a))){let o=[...pe,...ge(a)?ce:[]].find(p=>Y(p,a));if(o)try{return Y(Me.default.realpathSync(o),
Me.default.realpathSync(a))}catch{return!0}}return!(!Y(u,a)||G(a)||!n&&Y(W.default.join(u,"node_modules"),a))}function fe(t,n=!1){let a=W.default.resolve(t);if(!ye(
a,n)){O(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=Me.default.readFileSync(
a,"utf8");return!n&&Y(u,a)&&!Y(W.default.join(u,"node_modules"),a)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(a)&&!ge(a)&&Tt(a,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&O(a,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function Fe(t,n=!1){let a=W.default.resolve(t);if(!ye(a,n))return(n||Me.default.
existsSync(a))&&O(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return Me.default.statSync(
a).isFile()}catch{return!1}}function Ce(t,n=!1){let a=W.default.resolve(t);if(!n&&[...pe,...ce].some(o=>Y(o,a)))try{return[...pe,...ce].some(o=>Y(Me.default.realpathSync(
o),Me.default.realpathSync(a)))&&Me.default.statSync(a).isDirectory()}catch{return!1}if(!Y(u,a)||G(a))return!1;try{return Me.default.statSync(a).isDirectory()}catch{
return!1}}let xe={useCaseSensitiveFileNames:e.default.sys.useCaseSensitiveFileNames,readFile:t=>fe(t,!0),fileExists:t=>Fe(t,!0),readDirectory:t=>(Ce(t,!0)||O(W.default.
resolve(t),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},at=new Set;function Tt(t,n){if(at.has(t))return;at.
add(t);let a=e.default.createSourceFile(t,n,e.default.ScriptTarget.Latest,!0),o=l=>{(l.startsWith(".")||W.default.isAbsolute(l))&&!ye(W.default.resolve(W.default.
dirname(t),l))&&O(t,"source-error",`Imported application source is outside the project or symlinked: ${l}`)};function p(l){(e.default.isImportDeclaration(l)||e.default.
isExportDeclaration(l))&&l.moduleSpecifier&&e.default.isStringLiteralLike(l.moduleSpecifier)&&o(l.moduleSpecifier.text),e.default.isImportTypeNode(l)&&e.default.
isLiteralTypeNode(l.argument)&&e.default.isStringLiteralLike(l.argument.literal)&&o(l.argument.literal.text),e.default.isCallExpression(l)&&l.expression.kind===
e.default.SyntaxKind.ImportKeyword&&l.arguments[0]&&e.default.isStringLiteralLike(l.arguments[0])&&o(l.arguments[0].text),e.default.forEachChild(l,p)}p(a);for(let l of a.
referencedFiles)o(l.fileName.startsWith(".")?l.fileName:"./"+l.fileName)}for(let[t,n]of c)t.endsWith(".ts")&&Tt(t,n);let be={target:e.default.ScriptTarget.Latest,
module:e.default.ModuleKind.ESNext,moduleResolution:e.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let t=W.default.
resolve(u,i.tsconfig),n=await Z(t);if(n!==void 0){let a=e.default.parseConfigFileTextToJson(t,n);if(a.error)O(t,"parse-error",e.default.flattenDiagnosticMessageText(
a.error.messageText,`
`),n);else{let o=e.default.parseJsonConfigFileContent(a.config,xe,W.default.dirname(t));be=o.options;for(let p of o.errors)p.code!==18003&&O(t,"parse-error",e.default.
flattenDiagnosticMessageText(p.messageText,`
`),n)}}}let Ie=e.default.createCompilerHost(be),Ae=t=>Ie.getCanonicalFileName(W.default.normalize(t)),ze=new Set([...c.keys()].map(Ae)),Be=t=>ze.has(Ae(t)),qe=e.default.
getDefaultLibFilePath(be),Le,tt=W.default.join(u,"node_modules");try{Me.default.statSync(tt).isDirectory()&&pe.push(tt,Me.default.realpathSync(tt))}catch{}if(Me.default.
existsSync(qe)&&(Le=W.default.dirname(qe)),Le&&Y(u,Le)&&!Y(tt,Le)&&G(Le)&&(O(Le,"source-error","Packaged TypeScript library roots cannot traverse a source symli\
nk."),Le=void 0),Le){try{ce.push(Le,Me.default.realpathSync(Le))}catch{}Ie.getDefaultLibFileName=t=>W.default.join(Le,W.default.basename(e.default.getDefaultLibFilePath(
t))),Ie.getDefaultLibLocation=()=>Le}else!be.noLib&&[...c.keys()].some(t=>t.endsWith(".ts"))&&O([...c.keys()].find(t=>t.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let kt=t=>{let n=W.default.resolve(t);return Y(u,n)&&!Y(tt,n)&&!G(
n)?!0:[...pe,...ce].some(a=>Y(a,n))&&(Ce(n)||Fe(n))},In=[...be.typeRoots??[],...be.rootDirs??[],...be.baseUrl?[be.baseUrl]:[]],zt=be.baseUrl??(typeof be.pathsBasePath==
"string"?be.pathsBasePath:i.tsconfig?W.default.dirname(W.default.resolve(u,i.tsconfig)):u);for(let t of Object.values(be.paths??{}))for(let n of t)In.push(W.default.
resolve(zt,n.split("*")[0]||"."));for(let t of In)kt(t)||O(W.default.resolve(t),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(Ie.readFile=t=>fe(t),Ie.fileExists=t=>Fe(t),Ie.directoryExists=t=>Ce(t),Ie.realpath=t=>Y(u,t)&&!Y(tt,t)?t:ye(t)?(()=>{
try{return Me.default.realpathSync(t)}catch{return t}})():t,Ie.getDirectories=t=>Ce(t)?Me.default.readdirSync(t,{withFileTypes:!0}).filter(n=>Ce(W.default.join(
t,n.name))).map(n=>n.name):[],Ie.readDirectory=()=>[],Ie.getCurrentDirectory=()=>u,Le)for(let t of be.lib??[])Fe(W.default.join(Le,t))||O(W.default.join(Le,t),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let Ee=e.default.createProgram([...c.keys()].filter(
t=>t.endsWith(".ts")),be,Ie),I=Ee.getTypeChecker(),j=new Dn(I,ce,void 0,void 0,Ee.getSourceFiles().filter(t=>!t.isDeclarationFile&&!Y(tt,t.fileName))),gt=W.default.
join(r,"angular"),fi=t=>t.text.startsWith(".")&&Y(gt,W.default.resolve(W.default.dirname(t.getSourceFile().fileName),t.text))||(I.getSymbolAtLocation(t)?.declarations?.
some(n=>Y(gt,W.default.resolve(n.getSourceFile().fileName)))??!1),mi=e.default.createModuleResolutionCache(u,Ie.getCanonicalFileName,be);function gi(t,n,a){return e.default.
resolveModuleName(t,n.fileName,be,Ie,mi,void 0,e.default.getModeForUsageLocation(n,a,be)).resolvedModule}let $o=Io({angularOutput:gt,config:f.config,compilerHost:Ie,
compilerOptions:be,resolutionCache:mi,checker:I,fileKey:Ae,within:Y,resolveModule:gi,projectPath:t=>Wt(u,t),reviewValueImport(t,n,a){/^(motion|motion-dom|framer-motion|animejs|ola|shifty|tweenjs)(?:\/|$)/.
test(n.text)&&(a&&!a.isExternalLibraryImport||(s++,C(Qe(L(t.fileName,t.text,n.getStart(t)),"unresolved","warning",`Review the direct motion engine reference to \
'${n.text}'. Angular component approvals do not cover this API.`,"Prefer the generated motion entry. Check dependency approval and reduced motion for specialist\
 integrations.",n.getText(t)))))},warn(t,n,a,o){C(Qe(L(t.fileName,t.text,n.getStart(t)),"generated-internal-import","warning",a,o,n.getText(t)))}});for(let t of Ee.
getSourceFiles())Be(t.fileName)&&$o(t);function hi(t){let n=j.evaluate(t.right);return[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.
SyntaxKind.AmpersandAmpersandEqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken].includes(t.operatorToken.kind)?n:t.operatorToken.kind===e.default.SyntaxKind.
PlusEqualsToken?pi({values:[],dynamic:!0},n):{values:[],dynamic:!0}}function yi(t){if(Mo(t)){let n;return{target:t.left,value:()=>n??=hi(t)}}if(Fs(t))return{target:t.
operand,value:()=>({values:[],dynamic:!0})}}function Fi(t,n){let a=de(n.name),o=t.arguments.length?j.evaluate(t.arguments[0]):{values:a===void 0?[]:[a],dynamic:a===
void 0},p=Ne(o.values);return{values:p.filter(l=>typeof l=="string").map(l=>/^attr\.(style|class|id)$/.exec(l)?.[1]??l),dynamic:o.dynamic||p.some(l=>typeof l!="\
string")}}for(let t of Ee.getSyntacticDiagnostics())t.file&&Be(t.file.fileName)&&O(t.file.fileName,"parse-error",e.default.flattenDiagnosticMessageText(t.messageText,
`
`),t.file.text,t.start??0);let qt=[],ht=t=>pe.some(n=>Y(n,t))||Y(u,t)&&W.default.relative(u,t).split(W.default.sep).includes("node_modules"),bi={...be,paths:void 0,
baseUrl:void 0},Ho=e.default.createModuleResolutionCache(u,Ie.getCanonicalFileName,bi),Vn=new Map,$t=t=>t&&t.flags&e.default.SymbolFlags.Alias?I.getAliasedSymbol(
t):t;function Go(t,n){let a=Vn.get(t);if(a!==void 0)return a;if(Vn.set(t,!1),t.text.startsWith(".")||W.default.isAbsolute(t.text)||!n.declarations?.some(S=>e.default.
isSourceFile(S)&&ht(S.fileName)))return!1;let o=t.getSourceFile(),p=gi(t.text,o,t);if(!p||!ht(p.resolvedFileName))return!1;let l=be.paths||be.baseUrl?e.default.
resolveModuleName(t.text,o.fileName,bi,Ie,Ho,void 0,Ee.getModeForUsageLocation(o,t)).resolvedModule:p,h=l?.packageId?.name,F=!!l?.isExternalLibraryImport&&l.resolvedFileName===
p.resolvedFileName&&!!h&&(t.text===h||t.text.startsWith(h+"/"));return Vn.set(t,F),F}function Ct(t,n,a,o){if(!e.default.isStringLiteralLike(t)||o.has(t))return[];
let p=I.getSymbolAtLocation(t);if(!p||$t(I.getExportsOfModule(p).find(k=>k.name===n))!==a)return[];if(Go(t,p))return[{surface:{specifier:t,module:p},export:n}];
let l=new Set(o).add(t),h=[],F=[],S=!1;for(let k of p.declarations??[])if(e.default.isSourceFile(k))for(let y of k.statements){if(n==="default"&&e.default.isExportAssignment(
y)&&!y.isExportEquals){S=!0,h.push(...Si(Pn(y.expression),a,l));continue}if(!(!e.default.isExportDeclaration(y)||y.isTypeOnly)&&(!y.exportClause&&y.moduleSpecifier&&
n!=="default"&&F.push(y.moduleSpecifier),!(!y.exportClause||!e.default.isNamedExports(y.exportClause))))for(let w of y.exportClause.elements)w.name.text===n&&(S=
!0,!w.isTypeOnly&&(y.moduleSpecifier?h.push(...Ct(y.moduleSpecifier,(w.propertyName??w.name).text,a,l)):h.push(...vi(I.getExportSpecifierLocalTargetSymbol(w),a,
l))))}return S?h:F.flatMap(k=>Ct(k,n,a,l))}function vi(t,n,a){let o=[];for(let p of t?.declarations??[])e.default.isImportSpecifier(p)&&!p.isTypeOnly&&!p.parent.
parent.isTypeOnly?o.push(...Ct(p.parent.parent.parent.moduleSpecifier,(p.propertyName??p.name).text,n,a)):e.default.isImportClause(p)&&!p.isTypeOnly&&o.push(...Ct(
p.parent.moduleSpecifier,"default",n,a));return o}function Si(t,n,a=new Set){let o=e.default.isPropertyAccessExpression(t)?t.expression:e.default.isQualifiedName(
t)?t.left:void 0;if(!o){let F=e.default.isIdentifier(t)?j.symbol(t):I.getSymbolAtLocation(t);return vi(F,n,a)}let p=e.default.isPropertyAccessExpression(t)?t.name.
text:t.right.text,l=I.getSymbolAtLocation(o),h=new Set;for(;l&&!h.has(l);){h.add(l);for(let F of l.declarations??[]){if(e.default.isNamespaceImport(F)&&!F.parent.
isTypeOnly)return Ct(F.parent.parent.moduleSpecifier,p,n,a);if(e.default.isNamespaceExport(F)&&F.parent.moduleSpecifier&&!F.parent.isTypeOnly)return Ct(F.parent.
moduleSpecifier,p,n,a)}l=l.flags&e.default.SymbolFlags.Alias?I.getImmediateAliasedSymbol(l):void 0}return[]}let _o=t=>i.approved_components.some(n=>n.module===t.
module&&n.export===t.export),un=new ee.DomElementSchemaRegistry;for(let t of Ee.getSourceFiles())for(let n of Kt(t)){let a=dt(n,I),o,p=a?.kind;if(a){let w=nt(a.
expression,j),x=w?.get("selector");o=we(j.evaluate(x))[0],a.kind==="component"&&w&&(!x||o==="")&&(o=un.getDefaultComponentElementName())}if(!o)for(let w of n.members){
if(!e.default.isPropertyDeclaration(w)||!w.type||!e.default.isTypeReferenceNode(w.type))continue;let x=de(w.name);if(x!=="\u0275cmp"&&x!=="\u0275dir")continue;p=
x==="\u0275cmp"?"component":"directive";let D=w.type.typeArguments?.[1];D&&e.default.isLiteralTypeNode(D)&&e.default.isStringLiteral(D.literal)&&(o=D.literal.text)}
if(!o||!p)continue;let l=Y(r,t.fileName)||f.policy.generated_components.some(w=>w.name===n.name?.text&&w.selector===o&&Ae(t.fileName)===Ae(W.default.resolve(u,w.
file))),h=ht(t.fileName)&&/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(t.fileName.replaceAll("\\","/")),F=!!a&&!t.isDeclarationFile&&!ht(t.fileName)&&
ye(t.fileName)&&!W.default.relative(u,t.fileName).split(W.default.sep).some(w=>Bt.has(w.toLowerCase()))&&X.some(w=>Y(w,t.fileName)),S=l?"generated":h?"angular":
F?"application":ht(t.fileName)?"external":"unknown",k=Be(t.fileName)?"inside":F?"outside":"not-applicable",y=S==="application"&&k==="outside"?i.unchecked_local_components??
"error":S==="generated"||S==="angular"||S==="application"?"allow":"error";qt.push({file:t.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:p,node:n,ownership:S,
inspection:k,usage:y})}for(let t of f.policy.generated_components)qt.some(n=>n.ownership==="generated"&&Ae(n.file)===Ae(W.default.resolve(u,t.file))&&n.selector===
t.selector&&n.name===t.name)||qt.push({...t,ownership:"generated",inspection:"not-applicable",usage:"allow"});function xi(t){return wt(t).some(n=>e.default.isCallExpression(
n.expression)&&Ke(n.expression.expression,t.getSourceFile(),I)==="Pipe")?!0:t.members.some(n=>{if(!e.default.isPropertyDeclaration(n)||de(n.name)!=="\u0275pipe"||
!n.type||!e.default.isTypeReferenceNode(n.type))return!1;let a=n.type.typeName;if(e.default.isIdentifier(a))return Ke(a,t.getSourceFile(),I)==="\u0275\u0275PipeDeclaratio\
n";if(e.default.isQualifiedName(a)&&e.default.isIdentifier(a.left)){for(let o of t.getSourceFile().statements)if(e.default.isImportDeclaration(o)&&e.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&e.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===a.left.text&&a.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let wi=new Map(qt.filter(t=>t.node).map(t=>[t.node,t]));
function Rn(t){for(let n of wt(t)){let a=n.expression;if(e.default.isCallExpression(a)&&Ke(a.expression,t.getSourceFile(),I)==="NgModule")return a}}function Ei(t){
if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t)||e.default.isNonNullExpression(t))return t.expression;
if(!e.default.isCallExpression(t)||t.arguments.length!==1||Ke(t.expression,t.getSourceFile(),I)!=="forwardRef")return;let n=Pn(t.arguments[0]);if(!e.default.isArrowFunction(
n)&&!e.default.isFunctionExpression(n))return;if(!e.default.isBlock(n.body))return n.body;let[a]=n.body.statements;if(n.body.statements.length===1&&e.default.isReturnStatement(
a))return a.expression}function Ti(t){if(t){if(e.default.isVariableDeclaration(t))return t.initializer;if(e.default.isExportAssignment(t)&&!t.isExportEquals)return t.
expression}}function rt(t,n,a=new Set,o=[],p=!1){if(a.has(t)){p&&(n.incompleteModule=!0);return}let l=new Set(a).add(t);if(e.default.isArrayLiteralExpression(t)||
e.default.isTupleTypeNode(t)){for(let M of t.elements)rt(e.default.isSpreadElement(M)?M.expression:M,n,l,o,p);return}let h=Ei(t);if(h){rt(h,n,l,o,p);return}if(p&&
e.default.isCallExpression(t)&&e.default.isPropertyAccessExpression(t.expression)){let M=t.expression.expression,V=$t(I.getSymbolAtLocation(M)),q=I.getTypeAtLocation(
t).getProperty("ngModule"),_=q&&I.getTypeOfSymbolAtLocation(q,t).getConstructSignatures();if(V&&_?.length===1&&_[0].getReturnType().getSymbol()===V){rt(M,n,l,o,
p);return}}if(t.kind===e.default.SyntaxKind.NeverKeyword)return;let F=e.default.isTypeQueryNode(t)?t.exprName:e.default.isTypeReferenceNode(t)?t.typeName:t,S=$t(
e.default.isIdentifier(F)||e.default.isPropertyAccessExpression(F)?j.symbol(F):I.getSymbolAtLocation(F)),k=S?.valueDeclaration??S?.declarations?.[0],y=Ti(k);if(y){
rt(y,n,l,o,p);return}if(!S||!k||!e.default.isClassDeclaration(k)){p&&(n.incompleteModule=!0);return}let w=wi.get(k),x=ht(k.getSourceFile().fileName)?Si(F,S):[];
if(w){let M=n.declarations.get(w)??[];for(let V of x)M.push({module:V.surface.specifier.text,export:V.export});for(let V of o)for(let q of I.getExportsOfModule(
V.module))$t(q)===S&&M.push({module:V.specifier.text,export:q.name});n.declarations.set(w,M);return}let D=[...o,...x.map(M=>M.surface)];for(let M of k.members)if(e.default.
isPropertyDeclaration(M)&&de(M.name)==="\u0275mod"&&M.type&&e.default.isTypeReferenceNode(M.type)){let V=M.type.typeArguments?.[3];V?rt(V,n,l,D,p):p&&(n.incompleteModule=
!0);return}let A=Rn(k);if(A){let M=A.arguments[0];if(!M)return;let V=nt(M,j),q=V?.get("exports");q?rt(q,n,l,D,!0):V||(n.incompleteModule=!0);return}p&&!xi(k)&&(n.
incompleteModule=!0)}let ki=()=>({declarations:new Map,incompleteModule:!1}),Ci=new Map;for(let t of Ee.getSourceFiles())if(!(t.isDeclarationFile||ht(t.fileName)))
for(let n of Kt(t)){let a=Rn(n)?.arguments[0],o=a&&nt(a,j),p=o?.get("declarations");if(!p)continue;let l=ki();rt(p,l,void 0,void 0,!0);let h=[...l.declarations.
keys()],F=o?.get("imports");F&&rt(F,l,void 0,void 0,!0);for(let S of h)S.node&&Ci.set(S.node,l)}let Ai=new Map;function Li(t,n){let a=Ai.get(t);if(a)return a;let o=n?.
get("imports"),p=Ci.get(t),l=p??ki();o&&!p&&rt(o,l);let h=wi.get(t);!p&&h?.kind==="component"&&l.declarations.set(h,[]);let F=n?.get("standalone");return!p&&F&&
j.evaluate(F).values.includes(!1)&&(l.incompleteModule=!0),Ai.set(t,l),l}let Pi=new ee.SelectorMatcher,Di=new Map;for(let t of qt)try{let n=ee.CssSelector.parse(
t.selector);Pi.addSelectables(n,t),t.node&&Di.set(t.node,n)}catch{Be(t.file)&&O(t.file,"parse-error",`Invalid Angular selector ${t.selector}.`)}let Mn="Check th\
e template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function Ni(t,n,a=!1){let o=(0,ee.createCssSelectorFromNode)(
t),p=new Set,l=!1;return Pi.match(o,(h,F)=>{F.kind==="directive"&&F.ownership==="angular"&&h.element&&h.element===o.element&&n?.declarations.get(F)?.some(S=>/^@angular\/(core|common|forms|router)$/.
test(S.module))&&(l=!0),(n?.declarations.has(F)||!F.node||a&&(F.inspection==="inside"||F.ownership!=="application"))&&p.add(F)}),{matches:p,angularElement:l}}let ln=new Set,
Ii=new Set,it=new Set,cn=new Map,On=new Map,jn=new Set,Bn=new Set,Vi=new Map;function Ve(t,n,a,o,p){O(t,"unresolved",o,n,a,"warning",p)}function Pe(t,n,a,o,p="",l=v,h=it){
let F=new Set,S=new Set(et(t)),k=!!t.fragments,y={...l,separateLiteralValues:l.separateLiteralValues||!!(t.dynamic&&t.fragments),emit:x=>{let D=x;if(k){let M=/Concrete value (.+?) in /.
exec(x.message)?.[1]??"",V=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(M);(x.rule==="parse-error"||x.rule==="literal-token"&&!V||x.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(x.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(x.source)))&&(D={...x,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+x.message})}if(t.fragments){let M=x.source.slice(
x.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(x.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(M))){let q=a.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(x.source)?.[0]||n,_=D.rule==="literal-token"?/Concrete value (.+?) in /.exec(D.message)?.[1]:void 0,
$=_?`${q}:(dynamic expression; fixed ${_})`:`${q}:(dynamic expression)`;D={...D,source:l===v?`${o.text.slice(o.offset).split(`
`)[0]} :: ${$}`:$}}}let A=`${D.file}:${D.line}:${D.column}:${D.rule}:${D.message}:${D.source}`;t.dynamic&&k&&D.rule==="unresolved"||F.has(A)||(F.add(A),l.emit(D))}};
for(let x of t.values)if(k=!!t.fragments&&!S.has(x),!(x===ke||x===null||x===void 0||typeof x=="boolean")&&!(k&&typeof x=="string"&&Bo.test(x))){if(Array.isArray(
x)){k=!1,Pe(ci.get(x)??{values:x,dynamic:!1,fragments:t.fragments,completeValues:S.has(x)?x:void 0},n,a,o,p,y,h);continue}if(typeof x=="object"){k=!1;for(let[D,
A]of Object.entries(x)){if(n==="class"){ot(A)&&(0,Se.checkClasses)(D,o,y,h);continue}Pe(Ut(A),"style",D,o,"",y,h)}}else n==="class"?(0,Se.checkClasses)(String(x),
o,y,h):n==="css"?(0,Se.checkCSS)(String(x),o,y):(0,Se.checkStyle)(a.replace(/^--%NS%/,"--"),String(x)+p,o,y)}let w=n==="class"&&t.classDomain&&To(t.classDomain,
{utilities:l.utilities,resolveComputed:x=>j.computedCallBody(x),isTrustedInputRead:x=>j.trustedInputRead(x),intrinsicRegExpTestIntact:j.classGuardIntact()});t.dynamic&&
!w&&l.emit(Qe(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function Oe(t){for(;e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t);)t=t.expression;return t}function Ri(t){let n=I.getNonNullableType(I.getTypeAtLocation(
t));function a(p,l=0){if(l>32)return!1;let h=k=>a(k,l+1);if(p.isUnion())return p.types.every(h);if(p.isIntersection())return p.types.some(h);if(p.flags&e.default.
TypeFlags.TypeParameter){let k=I.getBaseConstraintOfType(p);return!!k&&h(k)}let F=p.getSymbol();return F?.name==="Element"&&F.declarations?.some(k=>{let y=k.getSourceFile().
fileName;return e.default.isInterfaceDeclaration(k)&&W.default.basename(y)==="lib.dom.d.ts"&&ce.some(w=>Y(w,y))})?!0:(F&&F.flags&(e.default.SymbolFlags.Class|e.default.
SymbolFlags.Interface)?I.getDeclaredTypeOfSymbol(F):p).getBaseTypes()?.some(h)??!1}let o=I.getPropertyOfType(n,"animate")?.declarations;return!!o?.length&&a(n)&&
o.every(p=>{let l=p.getSourceFile().fileName;return e.default.isMethodSignature(p)&&W.default.basename(l)==="lib.dom.d.ts"&&ce.some(h=>Y(h,l))})}function Yo(t,n){
s++;let a=new Map([["duration","animation-duration"],["delay","animation-delay"],["endDelay","animation-delay"],["easing","animation-timing-function"]]),o=!1;function p(T,R){
let P=a.get(T);if(P){o||=R.dynamic;for(let B of et(R))B==null||T==="duration"&&B==="auto"||(typeof B=="number"&&T!=="easing"?(0,Se.checkStyle)(P,B+"ms",n,v):typeof B==
"string"?(0,Se.checkStyle)(P,B,n,v):o=!0)}}let l={values:[],dynamic:!0},h={definite:!1,value:l};function F(T){let R=T.filter(P=>P!==void 0);if(R.length)return{definite:R.
length===T.length&&R.every(P=>P.definite),value:_e(R.map(P=>P.value))}}function S(T){for(;!e.default.isStatement(T);){if(e.default.isFunctionLike(T)||e.default.
isSourceFile(T))return;T=T.parent}return T}function k(T){return e.default.isBinaryExpression(T)&&(T.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken||
T.operatorToken.kind===e.default.SyntaxKind.BarBarToken||T.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken)}function y(T,R,P){let B=S(R),N=B&&
S(T)?.parent===B.parent&&(e.default.isBlock(B.parent)||e.default.isSourceFile(B.parent))?B.parent:void 0,E=new Map,z=new Set;function ne(ve,Ge){return z.size>=128||
z.has(ve)||j.exported(ve)?!1:(z.add(ve),j.references(ve).every(lt=>{let Te=j.accessUse(lt);for(;!me(Oe(Te),I)&&(e.default.isConditionalExpression(Te.parent)&&Te.
parent.condition!==Te||k(Te.parent));)Te=j.accessUse(Te.parent);let Xe=S(Te),Mt=!!B&&!!N&&Xe?.parent===N;if(Mt&&Xe.pos>=B.end)return!0;let ct=Oe(Te);if(j.written(
Te)){let bt=Te.parent,oi=me(ct,I),si=P?ct===lt?"value":void 0:oi&&Oe(oi.receiver)===lt?oi.name:void 0;if(!Ge||!Mt||!e.default.isExpressionStatement(Xe)||!e.default.
isBinaryExpression(bt)||bt.operatorToken.kind!==e.default.SyntaxKind.EqualsToken||Oe(Xe.expression)!==bt||si===void 0)return!1;if(Xe===B)return bt.right.pos<=R.
pos&&R.end<=bt.right.end;let po=E.get(si);return(!po||po.pos<bt.right.pos)&&E.set(si,bt.right),!0}if(P)return!0;if(e.default.isPropertyAccessExpression(ct)||e.default.
isElementAccessExpression(ct))return!(e.default.isCallExpression(Te.parent)&&Te.parent.expression===Te);let We=Te.parent;if(e.default.isSpreadAssignment(We))return!0;
if(e.default.isVariableDeclaration(We)&&e.default.isIdentifier(We.name)&&We.initializer===Te&&e.default.isVariableDeclarationList(We.parent)&&We.parent.flags&e.default.
NodeFlags.Const)return ne(We,Ge&&Oe(Te)===lt);if(!e.default.isCallExpression(We)||We.arguments[1]!==Te)return!1;let co=me(Oe(We.expression),I);return co?.name===
"animate"&&Ri(co.receiver)}))}if(!ne(T,!0))return;let ae=T.initializer&&Oe(T.initializer);if(!(!P&&E.size&&(!ae||!e.default.isObjectLiteralExpression(ae)||ae.properties.
some(ve=>e.default.isGetAccessorDeclaration(ve)||e.default.isSetAccessorDeclaration(ve)))))return E}let w=128,x=new Map,D=!1,A=[],M=new Map;function V(T){let R=_(
T,!0);return R.dynamic&&A.push(T),R}function q(T){let R=j.symbol(T);R&&R.flags&e.default.SymbolFlags.Alias&&(R=I.getAliasedSymbol(R));let P=R?.valueDeclaration;
return P&&e.default.isVariableDeclaration(P)&&e.default.isVariableDeclarationList(P.parent)?P:void 0}function _(T,R=!1){return--w<0?l:j.evaluate(T,new Set,P=>{if(e.default.
isConditionalExpression(P))return di(V(P.condition),()=>_(P.whenTrue),()=>_(P.whenFalse));if(e.default.isIdentifier(P)){let E=q(P)??j.symbol(P)?.valueDeclaration;
if(!E)return P.text==="undefined"?void 0:l;let z=j.accessUse(P),ne=R&&T&&Oe(T)===P||e.default.isPrefixUnaryExpression(z.parent)&&z.parent.operator===e.default.SyntaxKind.
ExclamationToken&&Oe(z)===P,ae=x.get(E);if(ae!==void 0)return ae==="falsy"&&!ne&&(D=!0),Ut(ae===!0);let ve=l;if(e.default.isVariableDeclaration(E))if(E.parent.flags&
e.default.NodeFlags.Const)ve=_(E.initializer,ne);else{let Ge=y(E,P,!0);Ge&&(ve=_(Ge.get("value")??E.initializer))}return(ve.dynamic||ve.values.length>1)&&I.getTypeAtLocation(
P).flags&e.default.TypeFlags.BooleanLike&&A.push(E),ve}if(e.default.isArrayLiteralExpression(P)||e.default.isObjectLiteralExpression(P)||e.default.isCallExpression(
P))return l;let B=me(P,I);if(!B)return;if(B.name===void 0)return l;let N=$(B.receiver,B.name,!0,P);return N?N.definite?N.value:_e([N.value,Ut(void 0)]):Ut(void 0)})}
function $(T,R,P=!1,B=T){if(--w<0)return h;if(T=Oe(T),e.default.isIdentifier(T)){let N=q(T);if(N?.initializer&&!(I.getTypeAtLocation(T).flags&e.default.TypeFlags.
NumberLike)){if(!(N.parent.flags&e.default.NodeFlags.Const))return h;let E=Oe(N.initializer);if(e.default.isIdentifier(E))return $(E,R,P,B);let z=y(N,B,!1);if(!z)
return h;let ne=z.get(R);return ne?{definite:!0,value:_(ne)}:$(E,R,P,B)}}if(e.default.isConditionalExpression(T)||k(T)&&T.operatorToken.kind===e.default.SyntaxKind.
AmpersandAmpersandToken){let[N,E,z]=e.default.isConditionalExpression(T)?[T.condition,T.whenTrue,T.whenFalse]:[T.left,T.right,void 0],ne=A.length,ae=V(N),ve=new Set(
A.slice(ne)),Ge=Ne(ae.values),lt=[],Te=w;(ae.dynamic||Ge.some(Boolean))&&lt.push($(E,R,P,B));let Xe=w;(ae.dynamic||Ge.some(We=>!We))&&lt.push(z?$(z,R,P,B):void 0);
let Mt=Math.min(Te-Xe,Xe-w);for(let We of ve)M.set(We,(M.get(We)??0)+Mt);let ct=F(lt);return ct||(A.length=ne),ct}if(k(T)){let N=Oe(T.left),E=e.default.isIdentifier(
N)?q(N):void 0,z=E?.initializer&&E.parent.flags&e.default.NodeFlags.Const?Oe(E.initializer):N;if(e.default.isObjectLiteralExpression(z))return $(N,R,P,B)}if(e.default.
isObjectLiteralExpression(T)){let N;for(let E=T.properties.length-1;E>=0;E--){let z=T.properties[E],ne;if(e.default.isSpreadAssignment(z))ne=$(z.expression,R,!0,
z.expression);else{let ae=e.default.isComputedPropertyName(z.name)?Ye(z.name.expression,I):de(z.name);ae===void 0?ne=h:ae===R&&(ne={definite:!0,value:_(e.default.
isPropertyAssignment(z)?z.initializer:e.default.isShorthandPropertyAssignment(z)?z.name:void 0)})}if(ne&&(N=N?{definite:ne.definite,value:_e([ne.value,N.value])}:
ne,N.definite))break}return N}return P?h:R==="duration"?{definite:!0,value:_(T)}:void 0}function se(T){if(e.default.isParameter(T)&&T.questionToken)return!1;if(!I.
isTypeAssignableTo(I.getUndefinedType(),I.getBooleanType()))return!0;if(e.default.isParameter(T)||!T.initializer)return!1;let R=Oe(T.initializer);return R.kind===
e.default.SyntaxKind.TrueKeyword||R.kind===e.default.SyntaxKind.FalseKeyword||e.default.isPrefixUnaryExpression(R)&&R.operator===e.default.SyntaxKind.ExclamationToken}
function H(T){w=128,D=!1,A.length=0,M.clear();let R=$(t,T);if(D)return h;let P=new Set,B=new Set;for(let ae of A)P.has(ae)&&B.add(ae),P.add(ae);if(w>=0&&(!R||!B.
size))return R;let E=(w<0?[...new Set([...P,...M.keys()])].sort((ae,ve)=>(M.get(ve)??0)-(M.get(ae)??0)):[...B]).find(ae=>(e.default.isVariableDeclaration(ae)||e.default.
isParameter(ae))&&e.default.isIdentifier(ae.name)&&!!(I.getTypeAtLocation(ae.name).flags&e.default.TypeFlags.BooleanLike)&&!j.references(ae).some(ve=>j.written(
j.accessUse(ve))));if(!E||x.size>=4)return h;x.set(E,!0);let z=H(T);x.set(E,se(E)?!1:"falsy");let ne=H(T);return x.delete(E),F([z,ne])}for(let T of a.keys()){let R=H(
T);R&&p(T,R.value)}o&&C(Qe(n,"unresolved","warning","Cannot fully resolve Element.animate timing. Known literal branches were inspected.","Check the timing agai\
nst the active motion tokens and the reduced-motion preference."))}function Ze(t,n,a=0){if(!t||a>40)return{values:[],dynamic:!0};let o=p=>Ze(p,n,a+1);switch(jo.
get(t.constructor)){case"ASTWithSource":return o(t.ast);case"PrefixNot":{let p=o(t.expression);return{values:Ne(p.values).filter(l=>l!==ke).map(l=>!l),dynamic:p.
dynamic}}case"LiteralPrimitive":return{values:[t.value],dynamic:!1};case"LiteralArray":{let p=t.expressions.map(o),l=p.flatMap(h=>h.values);return ci.set(l,_e(p)),
{values:[l],dynamic:p.some(h=>h.dynamic),fragments:p.some(h=>h.fragments)}}case"LiteralMap":{let p={},l=!1,h=!1;return t.keys.forEach((F,S)=>{let k=o(t.values[S]);
p[F.key]=Ko(k),l||=k.dynamic,h||=!!k.fragments}),{values:[p],dynamic:l,fragments:h}}case"Conditional":return di(o(t.condition),()=>o(t.trueExp),()=>o(t.falseExp));case"\
Call":{let p=t.receiver;if(p instanceof ee.PropertyRead&&(p.receiver instanceof ee.ImplicitReceiver||p.receiver instanceof ee.ThisReceiver)){let l=n.get(p.name);
if(l&&e.default.isPropertyDeclaration(l.parent)&&!t.args.length)return j.computedMemberValue(l.parent);if(l&&e.default.isMethodDeclaration(l.parent))return j.methodValue(
l.parent,t.args.map(o))}return{values:[],dynamic:!0}}case"Binary":{let p=o(t.left);if(["||","??","&&"].includes(t.operation))return Ln(p,()=>o(t.right),t.operation);
let l=o(t.right);return t.operation==="+"?pi(p,l):{values:[],dynamic:!0}}case"PropertyRead":if((t.receiver instanceof ee.ImplicitReceiver||t.receiver instanceof
ee.ThisReceiver)&&n.has(t.name)){let p=n.get(t.name);return e.default.isPropertyDeclaration(p.parent)?j.declarationValue(p.parent):j.evaluate(p)}return{values:[],
dynamic:!0};case"Interpolation":{let p=t.expressions.map(o);return{values:[...t.strings.filter(l=>l.trim()),...p.flatMap(l=>l.values)],dynamic:!0,fragments:!0}}default:
return{values:[],dynamic:!0}}}function Ht(t,n,a=new Set){if(a.has(t))return;if(a.add(t),e.default.isStringLiteralLike(t))return t.text===n?t:void 0;if(e.default.
isArrayLiteralExpression(t))for(let l of t.elements){let h=Ht(e.default.isSpreadElement(l)?l.expression:l,n,a);if(h)return h}if(e.default.isParenthesizedExpression(
t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return Ht(t.expression,n,a);let o=j.symbol(t);o&&o.flags&e.default.SymbolFlags.Alias&&(o=I.getAliasedSymbol(
o));let p=o?.valueDeclaration;if(p&&e.default.isVariableDeclaration(p)&&p.initializer)return Ht(p.initializer,n,a)}function Mi(t){let n=t.getText().slice(1,-1),
a=[],o=0;for(;o<n.length;){let l=o;if(n[o]!=="\\"){a.push(l),o+=n[o]==="\r"&&n[o+1]===`
`?2:1;continue}o++;let h=n[o++];if(h===`
`||h==="\r"){h==="\r"&&n[o]===`
`&&o++;continue}if(h==="x")o+=2;else if(h==="u")if(n[o]==="{"){let F=n.indexOf("}",o),S=Number.parseInt(n.slice(o+1,F),16);o=F<0?n.length:F+1,S>65535&&a.push(l)}else
o+=4;a.push(l)}let p=t.getStart()+1;return l=>p+(a[l]??n.length)}function yt(t,n=new Set){if(n.has(t))return[];if(n=new Set(n).add(t),e.default.isArrayLiteralExpression(
t))return t.elements.flatMap(l=>yt(e.default.isSpreadElement(l)?l.expression:l,n));if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.
isSatisfiesExpression(t))return yt(t.expression,n);let a=j.symbol(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=I.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer)return yt(o.initializer,n);if(e.default.isBinaryExpression(t)&&t.operatorToken.kind===e.default.SyntaxKind.
PlusToken){let l=[...yt(t.left,n),...yt(t.right,n)];if(l.length&&l.every(h=>{if(h.fragments)return!1;try{return xt.default.parse(h.value),!0}catch{return!1}}))return l}
let p=j.evaluate(t);return we(p).map(l=>({value:l,expression:t,fragments:p.fragments}))}let Oi=new Set,Wn=new Map;async function Un(t){if(Be(t))return!0;if(Wn.has(
t))return Wn.get(t);let a=await Z(t)!==void 0;return Wn.set(t,a),a&&ln.add(t),a}function Qo(t,n){let a=t.node;if(!a)return t.kind==="component";let o=dt(a,I),p=o?
nt(o.expression,j)?.get("inputs"):void 0;if(p&&we(j.evaluate(p)).some(l=>l.split(":").at(-1)?.trim()===n))return!0;for(let l of a.members){if(e.default.isPropertyDeclaration(
l)&&["\u0275cmp","\u0275dir"].includes(de(l.name)??"")&&l.type&&e.default.isTypeReferenceNode(l.type)){let h=l.type.typeArguments?.[3];if(h&&e.default.isTypeLiteralNode(
h)){for(let F of h.members)if(e.default.isPropertySignature(F)&&F.type&&(e.default.isLiteralTypeNode(F.type)&&e.default.isStringLiteral(F.type.literal)&&F.type.
literal.text===n||e.default.isTypeLiteralNode(F.type)&&F.type.members.some(S=>e.default.isPropertySignature(S)&&de(S.name)==="alias"&&S.type&&e.default.isLiteralTypeNode(
S.type)&&e.default.isStringLiteral(S.type.literal)&&S.type.literal.text===n)))return!0}}for(let h of wt(l)){let F=e.default.isCallExpression(h.expression)?h.expression:
void 0;if(Ke(F?.expression??h.expression,a.getSourceFile(),I)!=="Input")continue;if(((F?j.evaluate(F.arguments[0]).values:[]).flatMap(y=>typeof y=="string"?[y]:
y&&typeof y=="object"&&!Array.isArray(y)&&typeof y.alias=="string"?[y.alias]:[])[0]??de(l.name))===n)return!0}if(e.default.isPropertyDeclaration(l)&&l.initializer&&
e.default.isCallExpression(l.initializer)){let h=l.initializer.expression;if(Ke(h,a.getSourceFile(),I)==="input"||e.default.isPropertyAccessExpression(h)&&h.name.
text==="required"&&Ke(h.expression,a.getSourceFile(),I)==="input"){let S=l.initializer.arguments.at(-1);if(((S?j.evaluate(S).values.flatMap(y=>y&&typeof y=="obj\
ect"&&!Array.isArray(y)&&typeof y.alias=="string"?[y.alias]:[]):[])[0]??de(l.name))===n)return!0}}}return!1}let ji=new Map;function dn(t,n,a,o,p=new Map,l,h,F=it,S,k=!1){
let y=(0,ee.parseTemplate)(a,Wt(u,t),{preserveWhitespaces:!1});if(s++,y.errors?.length){for(let A of y.errors)O(t,"parse-error",A.msg,n,h?h(A.span.start.offset):
o+A.span.start.offset);return}K?.template(y.nodes,Q(t,n,a,h??(A=>o+A),["Angular message"]),p,(A,M)=>(0,De.templateOpeningContext)(a.slice(A,M)),I,fi);let w=S?ji.
get(S)??new Set:new Set;S&&ji.set(S,w);let x=new Set;function D(A,M){if(!A||typeof A!="object"||x.has(A))return;x.add(A);let V=A.startSourceSpan,q=V?[...M,a.slice(
V.start.offset,V.end.offset)]:M,_=$=>{let se=$.rule==="unapproved-component"?(0,De.withBaselineSubject)($,"Angular declaration",$.message):$;v.emit(se.severity===
"error"?(0,De.withBaselineContext)(se,"Template",...q.map(De.templateOpeningContext)):se)};if((A.name||A.tagName)&&A.attributes&&A.inputs){let $=A.name??"ng-tem\
plate",se=A.name||A.tagName==="ng-template"?A.attributes:[],H=A.name||A.tagName==="ng-template"?A.inputs:[],T=E=>{let z=E.sourceSpan?.start?.offset??A.sourceSpan?.
start?.offset??0;return L(t,n,h?h(z):o+z)},R=a.slice(A.startSourceSpan?.start?.offset??A.sourceSpan.start.offset,A.startSourceSpan?.end?.offset??A.sourceSpan.end.
offset),P={...v,emit:E=>_({...E,source:`${R} :: ${E.source}`})};for(let E of se)E.name==="stroke-width"&&hs(A)||(E.name==="class"&&(0,Se.checkClasses)(E.value,T(
E),P,F),E.name==="style"&&(0,Se.checkCSS)(E.value,T(E),P),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(E.name)||
["width","height"].includes(E.name)&&un.hasElement($,[]))&&(0,Se.checkStyle)(E.name,E.value,T(E),P));let{matches:B,angularElement:N}=k?{matches:new Set,angularElement:!1}:
Ni(A,l,!S);if(!k){for(let E of B){s++;let z=R;if(E.ownership==="application"&&E.inspection==="outside"){if(w.has(E))continue;w.add(E);let ne=Wt(u,E.file),ae=E.usage===
"warning"?"warning":"error";_({...Qe(T(A),"unchecked-local-component",ae,`Angular ${E.kind} ${E.name} in ${ne} matches ${E.selector}. Its declaration is outside\
 checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(ne)} or its directory to checks.source_roots to inspect the component body.`,z),component:{
name:E.name,declaration:ne,selector:E.selector,ownership:"application",inspection:"outside",usage:ae}})}else if(E.usage==="error"){let ne=l?.declarations.get(E)??
[];if(E.ownership==="external"&&ne.some(_o))continue;let ae=ne[0];_(Qe(T(A),"unapproved-component","error",`Unapproved Angular ${E.kind} ${E.name} (${ae?.module??
"unknown module"}:${ae?.export??E.name}) matches ${E.selector}.`,E.ownership==="external"&&ae?"Approve the exported identity and module with a reason, or use a \
generated/local component.":Mn,a.slice(A.sourceSpan.start.offset,A.sourceSpan.end.offset)))}}!un.hasElement($,[])&&!["ng-template","ng-content"].includes($)&&!N&&
![...B].some(E=>E.kind==="component")&&_(Qe(T(A),"unapproved-component","error",`Unknown custom element ${$}; its Angular identity cannot be approved.`,Mn,a.slice(
A.sourceSpan.start.offset,A.sourceSpan.end.offset)))}for(let E of H)if(E.type===3)Pe(Ze(E.value,p),"style",E.name,T(E),E.unit??"",P,F);else if(E.type===2){let z=Ze(
E.value,p);(z.dynamic||z.values.some(ot))&&Pe({values:[E.name],dynamic:!1},"class","",T(E),"",P,F)}else E.name==="class"||E.name==="ngClass"?Pe(Ze(E.value,p),"c\
lass","",T(E),"",P,F):E.name==="style"||E.name==="ngStyle"?Pe(Ze(E.value,p),E.name==="ngStyle"?"style":"css","",T(E),"",P,F):(["width","height"].includes(E.name)&&
un.hasElement($,[])&&(E.type===1||E.type===0&&![...B].some(z=>z.kind==="component"||Qo(z,E.name)))||E.type===1&&["fill","stroke","opacity","font-size","stroke-w\
idth"].includes(E.name))&&Pe(Ze(E.value,p),"style",E.name,T(E),"",P,F)}for(let $ of["children","branches","cases","nodes"])if(Array.isArray(A[$]))for(let se of A[$])
D(se,q);for(let $ of["empty","placeholder","loading","error"])A[$]&&D(A[$],q)}for(let A of y.nodes)D(A,[])}async function Kn(t,n){let a=W.default.resolve(W.default.
dirname(t),n);if(Y(r,a)||W.default.relative(u,a).split(W.default.sep).some(p=>Bt.has(p))){O(t,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await Z(a);if(o!==void 0)return ln.add(a),{file:a,text:o}}function zn(t,n=new Set){if(!t)return"scoped";if(n.has(t))return"unknown";if(n=
new Set(n).add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return zn(t.expression,n);if(e.default.
isPropertyAccessExpression(t)&&Ke(t.expression,t.getSourceFile(),I)==="ViewEncapsulation"){if(t.name.text==="None")return"global";if(t.name.text==="Emulated")return"\
scoped";if(t.name.text==="ShadowDom")return"shadow"}if(e.default.isNumericLiteral(t))return t.text==="2"?"global":t.text==="3"?"shadow":t.text==="0"?"scoped":"u\
nknown";if(e.default.isIdentifier(t)){let a=I.getSymbolAtLocation(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=I.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer&&e.default.isVariableDeclarationList(o.parent)&&o.parent.flags&e.default.NodeFlags.Const)return zn(o.initializer,
n)}return"unknown"}function qn(t){let n=new Set;for(;!n.has(t);){if(n.add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t)){t=t.expression;continue}let a=e.default.isIdentifier(t)&&j.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&a.initializer){t=a.initializer;continue}break}return t}function Re(t){let n=I.getTypeAtLocation(t);if((n.isUnion()?n.types:
[n]).some(l=>["setProperty","cssText"].some(h=>I.getPropertyOfType(l,h)?.declarations?.some(F=>{let S=F.getSourceFile().fileName;return W.default.basename(S)===
"lib.dom.d.ts"&&ce.some(k=>Y(k,S))}))))return!0;let o=qn(t);if(o!==t)return Re(o);let p=me(t,I);return p?.name==="style"&&$e(p.receiver)}function $e(t){let n=I.
getTypeAtLocation(t);if((n.isUnion()?n.types:[n]).some(p=>I.getPropertyOfType(p,"setAttribute")?.declarations?.some(l=>{let h=l.getSourceFile().fileName;return W.default.
basename(h)==="lib.dom.d.ts"&&ce.some(F=>Y(F,h))})))return!0;let o=qn(t);return o!==t&&$e(o)}function ut(t){let n=I.getTypeAtLocation(t);if(n.getSymbol()?.declarations?.
some(p=>p.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(I.typeToString(n)))return!0;let o=I.getSymbolAtLocation(
e.default.isPropertyAccessExpression(t)?t.name:t)?.valueDeclaration;if(o&&(e.default.isParameter(o)||e.default.isPropertyDeclaration(o))&&o.type&&e.default.isTypeReferenceNode(
o.type)&&e.default.isIdentifier(o.type.typeName)){let p=zo(o.type.typeName,o.getSourceFile());return p?.module==="@angular/core"&&p.export==="Renderer2"}return!1}
function Je(t,n){let a=I.getTypeAtLocation(t);if((a.isUnion()?a.types:[a]).some(l=>{let h=l.getSymbol();return!!h&&(!n||n.includes(h.name))&&!!h.declarations?.some(
F=>W.default.basename(F.getSourceFile().fileName)==="lib.dom.d.ts"&&ce.some(S=>Y(S,F.getSourceFile().fileName)))}))return!0;let p=qn(t);return p!==t&&Je(p,n)}function Bi(t){
if($e(t)||Je(t,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=I.getTypeAtLocation(
t);return(n.isUnion()?n.types:[n]).some(o=>{let p=o.getSymbol()?.name;return!!p&&p.startsWith("CSS")&&Je(t)})}function $n(t,n=new Set){if(n.has(t))return!1;for(n=
new Set(n).add(t);e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isNonNullExpression(t);)t=t.expression;let a=j.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&e.default.isVariableDeclarationList(a.parent)&&a.parent.flags&e.default.NodeFlags.Const&&a.initializer)return $n(a.initializer,
n);if(!e.default.isCallExpression(t))return!1;let o=me(t.expression,I);if(!o||!Je(o.receiver)||!o.name)return!1;let p=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!t.arguments[p]&&Ye(t.arguments[p],I)==="style"}function pn(t){let n=j.
symbol(t);return n?.name==="Object"&&!!n.declarations?.some(a=>ce.some(o=>Y(o,a.getSourceFile().fileName)))}function Gt(t){let n=me(t.expression,I);if(n?.name!==
"assign"||!pn(n.receiver)||!j.nativeIntact("Object")||t.arguments.length<2||!Re(t.arguments[0]))return;let a=[];for(let o of t.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(o))return;for(let p of o.properties){if(!e.default.isPropertyAssignment(p))return;let l=e.default.isComputedPropertyName(p.name)?Ye(p.
name.expression,I):de(p.name);if(l===void 0)return;a.push({name:l,value:p.initializer})}}return a}let At=!1,He=!1,Hn=new Set,Ft=new Map,fn=new Set,Wi=new Map,_t=new Map,
Lt=new Map,mn=new Map,Yt=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),Qt=(t,n)=>{if(!(!t||!n||t.length*
n.length>128))return[...new Map(t.flatMap(a=>n.map(o=>{let p=new Set([...a,...o]);return[[...p].sort().join(" "),p]}))).values()]},gn=t=>{if(t!==ke){if(typeof t==
"string")return[new Set(t.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(t)){if(Et.has(t)){let n=t.map(gn);return n.every(a=>!!a)?n.flatMap(a=>a):
void 0}return t.reduce((n,a)=>Qt(n,gn(a)),[new Set])}return t&&typeof t=="object"?Object.entries(t).reduce((n,[a,o])=>{let p=Ut(o),l=Ne(p.values),h=[];return(p.
dynamic||l.some(F=>!ot(F)))&&h.push(new Set),(p.dynamic||l.some(ot))&&h.push(...gn(a)),Qt(n,h)},[new Set]):[new Set]}},Zt=(t,n)=>{for(let a of n.selectors)t.selectors.
add(a);for(let a of n.optional)t.optional.add(a);t.classesUnknown||=n.classesUnknown,t.idUnknown||=n.idUnknown,t.classAlternatives=Qt(t.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(t.keyAlternatives=[...new Set([...t.keyAlternatives??[],...n.keyAlternatives])])},Gn=(t,n,a,o=!1)=>{let p=l=>{t.selectors.add(l),t.optional.
add(l)};if(n.startsWith("class.")){(a.dynamic||a.values.some(ot))&&p("."+n.slice(6));let l=[];(a.dynamic||a.values.some(h=>!ot(h)))&&l.push(new Set),(a.dynamic||
a.values.some(ot))&&l.push(new Set(["."+n.slice(6)])),t.classAlternatives=Qt(t.classAlternatives,l)}else if(n==="class"||n==="ngClass"){let l=F=>{if(typeof F=="\
string")for(let S of F.split(/\s+/).filter(Boolean))p("."+S);else if(Array.isArray(F))for(let S of F)l(S);else if(F&&typeof F=="object")for(let[S,k]of Object.entries(
F))ot(k)&&l(S)};for(let F of et(a))l(F);t.classesUnknown||=!!a.fragments||a.dynamic&&!o;let h=et(a).map(gn);t.classAlternatives=Qt(t.classAlternatives,!a.dynamic&&
!a.fragments&&h.every(F=>!!F)?h.flatMap(F=>F):void 0)}else if(n==="id"){for(let l of et(a))(typeof l=="string"||typeof l=="number")&&String(l)&&p("#"+l);t.idUnknown||=
a.dynamic||!!a.fragments}},hn=new Map,Ui=new Map,pt=t=>{let n=Ui.get(t);return n||Ui.set(t,n=Yt()),n},Ki=[],Pt=new Map,_n=new Map,yn=new Set,zi=new Set,Jt=(t,n,a=!1)=>{
if(Hn.add(t),n||yn.add(t),n&&a){let o=mn.get(t)??new Set;o.add(n),mn.set(t,o)}},Dt=(t,n,a)=>t.set(n,t.has(n)?_e([t.get(n),a]):a);v.customPropertyWrites=Hn;let Xt=(t,n)=>{
t.dynamic&&(v.customPropertyWrites="unknown");for(let a of we(t))a.startsWith("--")&&(Jt(a),n&&!n.fragments&&Ft.set(a,[...Ft.get(a)??[],...we(n)]))},qi=t=>{t.dynamic&&
(v.customPropertyWrites="unknown");for(let n of we(t))try{xt.default.parse(n).walkDecls(a=>{a.prop.startsWith("--")&&(Jt(a.prop),t.fragments||Ft.set(a.prop,[...Ft.
get(a.prop)??[],a.value]))})}catch{v.customPropertyWrites="unknown"}},ft=t=>{At=!0,qi(t)},$i=t=>{let n=t.parent;return!e.default.isVariableDeclaration(n)||!e.default.
isIdentifier(n.name)||j.exported(n)||n.initializer!==t||!e.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&e.default.NodeFlags.Const)?!1:j.references(
n).every(a=>{let o=a.parent;return(e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o))&&o.expression===a||e.default.isCallExpression(
o)&&o.arguments[0]===a&&!!Gt(o)})},Yn=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),Hi=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[t]of c){let a=function(o){
if(e.default.isTypeNode(o))return;let p=me(o,I);if(p&&$n(p.receiver)&&j.written(o)&&(He=!0,Mo(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(p.name??"")?ft(hi(o.parent)):v.customPropertyWrites="unknown"),p&&Bi(p.receiver)){if(I.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.
Unknown)&&(He=!0,v.customPropertyWrites="unknown"),j.written(o)){let S=Re(p.receiver)&&p.name!==void 0,k=$e(p.receiver)&&p.name==="style";!S&&!k&&(He=!0),Je(p.receiver,
["Attr"])&&(He=!0,$n(p.receiver)||(v.customPropertyWrites="unknown"))}let h=e.default.isCallExpression(o.parent)&&o.parent.expression===o,F=I.getTypeAtLocation(
o);F.getCallSignatures().length&&!Yn.has(p.name??"")&&!Hi.has(p.name??"")&&(He=!0,Je(p.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(v.customPropertyWrites="unknown")),!h&&F.getCallSignatures().length&&Hi.has(p.name??"")&&(v.customPropertyWrites=
"unknown")}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.isCallExpression(o)||e.default.isNewExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Bi(o)){let h=o;for(;(e.default.isParenthesizedExpression(h.parent)||e.default.isAsExpression(h.
parent)||e.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let F=h.parent,S=(e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F))&&F.expression===h,k=e.default.isCallExpression(F)&&F.arguments.includes(h)&&(()=>{let w=me(F.expression,I),x=j.symbol(F.expression);return w&&Yn.has(w.name??
"")&&Je(w.receiver)||!!x&&Yn.has(x.name)&&!!x.declarations?.some(D=>W.default.basename(D.getSourceFile().fileName)==="lib.dom.d.ts")})(),y=e.default.isCallExpression(
F)&&F.arguments[0]===h&&Re(h)&&!!Gt(F);!S&&!k&&!y&&!$i(h)&&(He=!0,v.customPropertyWrites="unknown")}if(p){let h=!!(I.getTypeAtLocation(p.receiver).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)),F=p.name,S=Re(p.receiver),k=ut(p.receiver),y=$e(p.receiver);if(F&&(["setProperty","removeProperty"].includes(F)&&(S||
h)||["setStyle","removeStyle"].includes(F)&&(k||h)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(F)&&(y||k||h))&&!(e.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(v.customPropertyWrites="\
unknown"),S&&F===void 0&&(v.customPropertyWrites="unknown"),S){let x=p.receiver.parent;(!(e.default.isPropertyAccessExpression(x)||e.default.isElementAccessExpression(
x))||x.expression!==p.receiver)&&(v.customPropertyWrites="unknown")}}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Re(o)){let h=o;for(;(e.default.isParenthesizedExpression(h.parent)||e.default.isAsExpression(h.
parent)||e.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let F=h.parent;!((e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F))&&F.expression===h)&&!(e.default.isCallExpression(F)&&F.arguments[0]===h&&Gt(F))&&!$i(h)&&(v.customPropertyWrites="unknown")}if(e.default.isCallExpression(o)){
let h=me(o.expression,I);if(h){let F=h.name,S=h.receiver;Je(S)&&I.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&(He=!0,v.customPropertyWrites=
"unknown");let k=!!(I.getTypeAtLocation(S).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown));if(F&&["setProperty","removeProperty"].includes(F)&&(Re(
S)||k)&&Xt(j.evaluate(o.arguments[0]),F==="setProperty"&&Re(S)?j.evaluate(o.arguments[1]):void 0),F&&["setStyle","removeStyle"].includes(F)&&(ut(S)||k)&&Xt(j.evaluate(
o.arguments[1]),F==="setStyle"&&ut(S)?j.evaluate(o.arguments[2]):void 0),F&&["setAttribute","removeAttribute"].includes(F)&&($e(S)||ut(S)||k)){let y=j.evaluate(
o.arguments[ut(S)?1:0]);y.dynamic?v.customPropertyWrites="unknown":we(y).includes("style")&&(F==="removeAttribute"?At=!0:$e(S)||ut(S)?ft(j.evaluate(o.arguments[ut(
S)?2:1])):v.customPropertyWrites="unknown")}if(F&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(F)&&($e(S)||k)){let y=j.evaluate(o.arguments[F===
"toggleAttribute"?0:1]);y.dynamic?v.customPropertyWrites="unknown":we(y).includes("style")&&(F==="setAttributeNS"?$e(S)?ft(j.evaluate(o.arguments[2])):v.customPropertyWrites=
"unknown":At=!0)}if(F&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(F)&&($e(S)||k)&&(F==="removeAttributeNode"?At=!0:v.customPropertyWrites=
"unknown"),F&&["insertRule","replaceSync","replace"].includes(F)&&Je(S)&&(He=!0,v.customPropertyWrites="unknown",qi(j.evaluate(o.arguments[0]))),F&&Je(S,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(F)&&(He=!0,F.startsWith("remove")?At=!0:v.customPropertyWrites="unk\
nown"),F==="assign"&&pn(S)&&o.arguments[0]&&Je(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&(He=!0,v.customPropertyWrites="unknown"),
F==="assign"&&pn(S)&&o.arguments[0]&&$e(o.arguments[0])){j.nativeIntact("Object")||(v.customPropertyWrites="unknown");for(let y of o.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(y)){v.customPropertyWrites="unknown";continue}for(let w of y.properties){if(!e.default.isPropertyAssignment(w)){v.customPropertyWrites=
"unknown";continue}let x=e.default.isComputedPropertyName(w.name)?Ye(w.name.expression,I):de(w.name);x===void 0?v.customPropertyWrites="unknown":x==="style"&&ft(
j.evaluate(w.initializer))}}}if(F==="assign"&&pn(S)&&o.arguments[0]&&Re(o.arguments[0])){let y=Gt(o);if(!y)v.customPropertyWrites="unknown";else for(let w of y)
if(w.name==="cssText")ft(j.evaluate(w.value));else if(w.name.startsWith("--")){Jt(w.name);let x=j.evaluate(w.value);x.fragments||Ft.set(w.name,[...Ft.get(w.name)??
[],...we(x)])}}}}e.default.isDeleteExpression(o)&&e.default.isElementAccessExpression(o.expression)&&Re(o.expression.expression)&&Xt(j.evaluate(o.expression.argumentExpression));
let l=yi(o);if(l){let h=l.target,F=l.value,S=me(h,I);S&&Re(S.receiver)&&S.name?.startsWith("--")&&Xt({values:[S.name],dynamic:!1},F()),S?.name==="style"&&$e(S.receiver)&&
ft(F()),S?.name==="cssText"&&Re(S.receiver)&&ft(F()),e.default.isPropertyAccessExpression(h)&&h.name.text==="cssText"&&(Re(h.expression)||I.getTypeAtLocation(h.
expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&ft(F()),e.default.isElementAccessExpression(h)&&Re(h.expression)&&Xt(j.evaluate(h.argumentExpression))}
e.default.forEachChild(o,a)};var Jo=a;if(!t.endsWith(".ts"))continue;let n=Ee.getSourceFile(t);n&&a(n)}let Gi=new Set,en=!1;function tn(t,n=new Map,a,o=!1){let p=(0,ee.parseTemplate)(
t,"custom-property-write-coverage");for(let y of p.styles)Gi.add(y);if((p.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(t))&&(en=!0),p.errors?.length){v.
customPropertyWrites="unknown";return}let l=new Set,h=a&&dt(a,I),F=h&&nt(h.expression,j),S=a?Li(a,F):void 0;!o&&S?.incompleteModule&&(He=!0,v.customPropertyWrites=
"unknown");function k(y,w=[],x=!1){if(!y||typeof y!="object"||l.has(y))return;l.add(y);let D=Yt(),A=new Map,M=!1,V=!1,q=!1,_=!1,$=typeof y.name=="string"&&y.name!==
"ng-container"&&y.name!=="ng-template",se=new Set;typeof y.name=="string"&&se.add(y.name);let H=(N,E)=>{Jt(N,a,o),Dt(A,N,E)},T=N=>{(N.dynamic||N.values.some(E=>typeof E!=
"string"))&&(M=!0,v.customPropertyWrites="unknown");for(let E of we(N))try{xt.default.parse(E).walkDecls(z=>{z.prop.startsWith("--")&&H(z.prop,{values:[z.value],
dynamic:!1})})}catch{M=!0,v.customPropertyWrites="unknown"}};for(let N of $?y.attributes??[]:[]){if(N.name==="style"&&T({values:[N.value],dynamic:!1}),N.name===
"class")for(let E of N.value.split(/\s+/).filter(Boolean))se.add("."+E);N.name==="id"&&se.add("#"+N.value)}for(let N of $?y.inputs??[]:[]){if(N.type===2?Gn(D,"c\
lass."+N.name,Ze(N.value,n)):["class","ngClass","id"].includes(N.name)&&Gn(D,N.name,Ze(N.value,n),jo.get((N.value.ast??N.value).constructor)==="LiteralMap"),N.type===
3&&N.name.startsWith("--")){let E=Ze(N.value,n);H(N.name.replace(/^--%NS%/,"--"),{...E,values:E.values.map(z=>typeof z=="number"&&N.unit?`${z}${N.unit}`:z)})}else if(N.
name==="style")M=!0,v.customPropertyWrites="unknown",T(Ze(N.value,n));else if(N.name==="ngStyle"){M=!0,v.customPropertyWrites="unknown";let E=Ze(N.value,n);(E.dynamic||
!E.values.length||E.values.some(z=>!z||typeof z!="object"||Array.isArray(z)))&&(M=!0,v.customPropertyWrites="unknown");for(let z of E.values)if(z&&typeof z=="ob\
ject"&&!Array.isArray(z))for(let[ne,ae]of Object.entries(z))ne.startsWith("--")&&H(ne,Ut(ae))}(N.name==="class"||N.name==="ngClass"||N.type===2)&&(q=!0),N.name===
"id"&&(_=!0),V=q||_}let R={selectors:se,values:A,uncertainStyles:M,uncertainClasses:V,unknownClassNames:q,unknownId:_,ancestors:w,bindings:D,hostDetached:x};if(a){
if(o){Zt(pt(a),D);let N=Lt.get(a)??new Map;for(let[E,z]of A)Dt(N,E,z);Lt.set(a,N)}else if($){let N=_t.get(a)??[];N.push(R),_t.set(a,N)}}if(!o&&a&&y.attributes&&
y.inputs){let N=[...Ni(y,S).matches];N.some(z=>z.ownership==="application"&&z.inspection==="outside")&&(He=!0,v.customPropertyWrites="unknown",R.uncertainStyles=
R.uncertainClasses=R.unknownClassNames=R.unknownId=!0);let E=N.filter(z=>z.node&&S?.declarations.has(z)&&!(z.ownership==="application"&&z.inspection==="outside"));
$&&E.length&&Ki.push({owner:a,subject:R,matches:E,values:A,selectors:se,state:D})}let P=y.tagName==="ng-template"?[]:$?[...w,R]:w,B=x||y.tagName==="ng-template";
for(let N of["children","branches","cases","nodes"])if(Array.isArray(y[N]))for(let E of y[N])k(E,P,B);for(let N of["empty","placeholder","loading","error"])y[N]&&
k(y[N],P,B)}for(let y of p.nodes)k(y)}let Qn=new Map,_i=new Set,Fn=new Set,Zo=(t,n)=>{try{(n?li.default.parse(t):xt.default.parse(t)).walkAtRules("property",a=>{
Fn.add(a.params.trim())})}catch{}},bn=!1,Yi=(t,n=!1,a=!1)=>{if(a&&_i.add(t),Qn.has(t))return;let o=[];try{let p=n?li.default.parse(t):xt.default.parse(t);n&&p.walkAtRules(
l=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(l.name)&&(bn=!0)}),p.walkDecls(l=>{if(!l.prop.startsWith("--"))return;/\$|#\{/.
test(l.prop)&&(bn=!0);let h=l.parent?.type==="rule"?l.parent.selector:void 0,F=!0;for(let k=l.parent?.parent;k&&k.type!=="root";k=k.parent)(k.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(k.name))&&(F=!1);let S=F?h?.split(",").map(k=>k.trim()).filter(k=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(k)&&!!k)??[]:[];S.length||o.push({name:l.prop});
for(let k of S)o.push({name:l.prop,value:l.value,selector:k})}),p.walkAtRules("property",l=>{o.push({name:l.params.trim()}),Fn.add(l.params.trim())})}catch{bn=!0}
Qn.set(t,o)},vn=new Set,Nt=new Set,It=new Set,nn=new Set;for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=Ee.getSourceFile(t);if(a)for(let o of Kt(a)){let p=dt(
o,I);if(!p)continue;fn.add(o);let l=(w,x)=>{Jt(w,o,!0);let D=Lt.get(o)??new Map;Dt(D,w,x),Lt.set(o,D)};for(let w of o.members)for(let x of wt(w)){if(!e.default.
isCallExpression(x.expression))continue;let D=Ke(x.expression.expression,a,I);if(D!=="HostBinding"){if(!D&&I.getTypeAtLocation(x.expression.expression).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)){v.customPropertyWrites="unknown";let $=pt(o);$.classesUnknown=$.idUnknown=!0}continue}let A=Fi(x.expression,w);if(A.
dynamic){v.customPropertyWrites="unknown";let $=pt(o);$.classesUnknown=$.idUnknown=!0}let M=e.default.isPropertyDeclaration(w)?j.declarationValue(w):{values:[],
dynamic:!0},V=[...new Set(we(A))],q=pt(o),_=[];for(let $ of V){let se=$,H=V.length>1?Yt():q;if(Gn(H,se,M),_.push(H),se.startsWith("style.--")){let[T,R]=se.slice(
6).split(".");l(T,{...M,dynamic:M.dynamic||A.dynamic||V.length>1,values:M.values.map(P=>typeof P=="number"&&R?`${P}${R}`:P)})}else if(se==="style"){v.customPropertyWrites=
"unknown";for(let T of we(M))try{xt.default.parse(T).walkDecls(R=>{R.prop.startsWith("--")&&l(R.prop,{values:[R.value],dynamic:!1})})}catch{v.customPropertyWrites=
"unknown"}}}V.length>1&&_.some($=>$.selectors.size||$.classesUnknown||$.idUnknown)&&(q.keyAlternatives??=[]).push(_)}let h=nt(p.expression,j);if(!h){v.customPropertyWrites=
"unknown";continue}let F=new Map;for(let w of o.members){let x=de(w.name);x&&e.default.isPropertyDeclaration(w)&&w.initializer?F.set(x,w.initializer):x&&e.default.
isMethodDeclaration(w)&&e.default.isIdentifier(w.name)&&F.set(x,w.name)}let S=h.get("template");if(S){let w=j.evaluate(S);w.dynamic&&(v.customPropertyWrites="un\
known");for(let x of we(w))tn(x,F,o)}let k=h.get("templateUrl");if(k){let w=j.evaluate(k);w.dynamic&&(v.customPropertyWrites="unknown");for(let x of we(w)){let D=await Kn(
t,x);D?(zi.add(D.file),tn(D.text,F,o)):v.customPropertyWrites="unknown"}}let y=h.get("host");if(y){let w=j.evaluate(y);if(w.dynamic){v.customPropertyWrites="unk\
nown";let x=pt(o);x.classesUnknown=x.idUnknown=!0}for(let x of w.values)if(x&&typeof x=="object"&&!Array.isArray(x))for(let[D,A]of Object.entries(x)){if((D==="c\
lass"||D==="id")&&typeof A!="string"){let M=pt(o);D==="class"?M.classesUnknown=!0:M.idUnknown=!0}if((D==="class"||D==="id")&&typeof A=="string"){let M=hn.get(o)??
new Set;if(D==="class")for(let V of A.split(/\s+/).filter(Boolean))M.add("."+V);else A&&M.add("#"+A);hn.set(o,M)}D==="style"&&tn(`<div style="${String(A).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,F,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(D)&&typeof A=="string"&&tn(`<div ${D}="${A.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,F,o,!0)}}}}for(let[t,n]of c)t.endsWith(".html")&&!zi.has(t)&&tn(n);for(let t of Ki){let n=new Map;for(let o of t.
matches)for(let p of hn.get(o.node)??[])t.selectors.add(p);for(let o of t.matches)if(o.kind==="directive")for(let[p,l]of Lt.get(o.node)??[])Dt(n,p,{...l,dynamic:!0,
classDomain:void 0});let a=Yt();Zt(a,t.state);for(let o of t.matches)Zt(a,pt(o.node));Object.assign(t.state,a);for(let o of t.matches){let p=new Map;for(let[h,F]of t.
values)Dt(p,h,{...F,dynamic:!0,classDomain:void 0});for(let[h,F]of n)Dt(p,h,F);let l=Pt.get(o.node)??[];l.push({id:{},values:p,selectors:new Set(t.selectors),state:a,
parent:t.owner,subject:t.subject}),Pt.set(o.node,l)}n.size&&_n.set(t.values,n)}if(At)for(let t of Hn)yn.add(t);let Qi=t=>!!t&&!t.dynamic&&t.values.length>0&&Ne(
t.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),Vt=t=>et(
t).filter(n=>typeof n=="string"||typeof n=="number").map(String),on=t=>t?Ne(t.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!t.
fragments||Vt(t).includes(n)||!Bo.test(n)):[];for(let t of fn){let n=[],a={selectors:[":host"],host:!0};for(let[l,h]of Lt.get(t)??[])n.push({name:l,selector:":h\
ost",origin:a,values:on(h),fragments:h.fragments,wholeValues:Vt(h),complete:!He&&Qi(h)&&!(Pt.get(t)??[]).some(F=>F.values.has(l))&&!yn.has(l)&&[...mn.get(l)??[]].
every(F=>F===t)});let o=_t.get(t)??[],p=new Set(o.flatMap(l=>[...l.selectors]));for(let l of p){let h=o.filter(S=>S.selectors.has(l)||S.uncertainClasses&&(l.startsWith(
".")||l.startsWith("#"))),F=new Set(h.flatMap(S=>[...S.values.keys()]));for(let S of F){let k=!He&&h.length>0&&h.every(y=>!y.uncertainStyles&&!y.uncertainClasses&&
Qi(y.values.get(S)))&&!yn.has(S)&&!mn.get(S)?.size;for(let y of h){let w=y.values.get(S);n.push({name:S,selector:l,values:on(w),complete:k,fragments:w?.fragments,
wholeValues:w?Vt(w):[],subjectSelectors:[...y.selectors],partialSubject:!0,subjectClassesUnknown:y.unknownClassNames,subjectIdUnknown:y.unknownId,subjectId:y.values,
origin:{subjectId:y.values,selectors:[...y.selectors]}})}}}for(let l of o)for(let h of l.ancestors)for(let[F,S]of[...h.values,..._n.get(h.values)??[]])for(let k of l.
selectors)n.push({name:F,selector:k,values:on(S),fragments:S.fragments,wholeValues:Vt(S),complete:!1,subjectSelectors:[...l.selectors],partialSubject:!0,subjectClassesUnknown:l.
unknownClassNames,subjectIdUnknown:l.unknownId,subjectId:l.values,inherited:!0,origin:{subjectId:h.values,selectors:[...h.selectors]}});for(let l of o)for(let[h,
F]of _n.get(l.values)??[])for(let S of l.selectors)n.push({name:h,selector:S,values:on(F),fragments:F.fragments,wholeValues:Vt(F),complete:!1,subjectSelectors:[
...l.selectors],subjectId:l.values,origin:{subjectId:l.values,selectors:[...l.selectors]}});Wi.set(t,n)}for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=Ee.
getSourceFile(t);if(a)for(let o of Kt(a)){let p=dt(o,I);if(p?.kind!=="component")continue;let l=nt(p.expression,j),h=zn(l?.get("encapsulation"));(h==="scoped"||
h==="shadow")&&vn.add(o),h!=="unknown"&&Nt.add(o),h==="shadow"&&It.add(o),h==="unknown"&&nn.add(o),h==="unknown"&&Ve(t,n,l.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let F=new Set;cn.set(o,F);let S=[];On.set(o,S);let k=(w,x=!1)=>{S.push(
{css:w,scss:x}),Zo(w,x),h==="global"&&Yi(w,x,!0);for(let D of(0,Se.collectLocalClasses)(w,x))F.add(D),h==="global"&&it.add(D)},y=l?.get("styles");if(le&&y&&j.evaluate(
y).dynamic&&(en=!0),y)for(let w of yt(y))!Y(r,w.expression.getSourceFile().fileName)&&await Un(w.expression.getSourceFile().fileName)&&k(w.value);for(let w of["\
styleUrl","styleUrls"]){let x=l?.get(w);if(x){le&&j.evaluate(x).dynamic&&(en=!0);for(let D of we(j.evaluate(x))){let A=await Kn(t,D);if(!A){en=!0;continue}Vi.set(
A.file,A.text),(h==="global"?Bn:jn).add(A.file),k(A.text,A.file.endsWith(".scss"))}}}}}for(let[t,n]of c)if(/\.(css|scss)$/.test(t)&&(!jn.has(t)||Bn.has(t))){Yi(
n,t.endsWith(".scss"));for(let a of(0,Se.collectLocalClasses)(n,t.endsWith(".scss")))it.add(a)}for(let t of Bn)for(let n of(0,Se.collectLocalClasses)(Vi.get(t),
t.endsWith(".scss")))it.add(n);for(let t of cn.values())for(let n of it)t.add(n);let Sn=le&&W.default.resolve(u,le.sourceRoot),Zn=le&&Sn!==void 0?Ao(le,new Map(
[...c].filter(([t])=>/\.(css|scss)$/.test(t)).map(([t,n])=>[Wt(u,t),n])),[...Gi,...[...On.values()].flatMap(t=>t.map(n=>n.css))],v.customPropertyWrites,Fn,!en&&
i.source_roots.some(t=>Y(W.default.resolve(u,t),Sn))):void 0,Zi=new Map,Ji=new Map,Xi=(t,n)=>{if(!t.parent)return!0;if(!(t.subject?.hostDetached||nn.has(t.parent)))
return It.has(t.parent)?n:(n?Ji:Zi).get(t.parent)};for(let t of[!1,!0]){let n=t?Ji:Zi,a=!0;for(;a;){a=!1;for(let o of fn){if(n.has(o))continue;let p=(Pt.get(o)??
[]).map(h=>Xi(h,t)),l=p.every(h=>h===!0)?!0:p.every(h=>h===!1)?!1:void 0;l!==void 0&&(n.set(o,l),a=!0)}}}let eo=new Set,to=new WeakMap,xn=(t,n,a)=>{if(n.keyAlternatives?.
length){let S=to.get(n.selectors);if(S)return S.flatMap(y=>xn(t,y,a));let k=[{...n,keyAlternatives:void 0}];for(let y of n.keyAlternatives){let w=[],x=!1;for(let D of k)
for(let A of y){if(w.length>=128){x=!0;continue}let M=Yt();Zt(M,D),Zt(M,A),M.keyBranch={},w.push(M)}if(k=w,x&&(v.customPropertyWrites="unknown",!eo.has(a))){let D=a.
getSourceFile();Ve(D.fileName,D.text,a.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
eo.add(a)}}return to.set(n.selectors,k),k.flatMap(y=>xn(t,y,a))}let o=[...t],p=new Set([...o,...n.selectors]),l=o.filter(S=>S.startsWith(".")),h=n.classAlternatives?.
map(S=>({classes:new Set([...S,...l]),identity:S})),F=[...p].filter(S=>S.startsWith("#"));return(h?.length?h:[void 0]).flatMap(S=>(F.length>1?F:[void 0]).map(k=>{
let y=[...p].filter(x=>(!S||!x.startsWith(".")||S.classes.has(x))&&(!k||!x.startsWith("#")||x===k)),w=new Set([...n.optional].filter(x=>y.includes(x)));if([...w].
some(x=>x.startsWith(".")))for(let x of y)x.startsWith(".")&&w.add(x);if([...w].some(x=>x.startsWith("#")))for(let x of y)x.startsWith("#")&&w.add(x);return{selectors:y,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...w],classBranch:S?.identity,idBranch:k,keyBranch:n.keyBranch}}))},
Rt=new Map;function no(t,n=[]){let a=Rt.get(t);if(a)return a;let o=new Set(hn.get(t)),p=Pt.get(t),l=(Di.get(t)??[new ee.CssSelector]).map(k=>{let y=new Set;k.element&&
y.add(k.element);for(let w of k.classNames)y.add("."+w);for(let w=0;w<k.attrs.length;w+=2)k.attrs[w]==="id"&&k.attrs[w+1]&&y.add("#"+k.attrs[w+1]);return{id:{owner:t,
selector:k},values:new Map,selectors:y,state:pt(t)}}),h=128,S=(p?.length?p.every(k=>k.parent===t)?[...l,...p]:p:l).flatMap(k=>{let y=xn([...o,...k.selectors],k.
state,t),w=Math.min(32,Math.floor(h/y.length)),x=k.parent&&k.subject&&n.length<8&&![...n,t].includes(k.parent),D=x?no(k.parent,[...n,t]):[],A=D.filter(V=>V.depth<
8).slice(0,w),M=!!k.parent&&(!x||A.length<D.length);return h=Math.max(0,h-A.length*y.length),(A.length?A:[void 0]).flatMap(V=>y.map(q=>{let _=V||y.length>1?{application:k.
id,parent:V?.id,variant:q}:k.id,$=se=>k.subject?.hostDetached||k.parent&&nn.has(k.parent)?void 0:k.parent&&It.has(k.parent)?se:V?se?V.facts.sharedStyles:V.facts.
documentStyles:Xi(k,se);return{id:_,owner:t,depth:V?V.depth+1:0,values:k.values,facts:{...q,applicationId:_,host:!0,selectors:[":host",...q.selectors],documentStyles:$(
!1),sharedStyles:$(!0),untrackedSupply:M||!k.subject?.hostDetached&&V?.facts.untrackedSupply},parent:V&&k.subject?{context:V,subject:k.subject}:void 0}}))});return Rt.
set(t,S),S}for(let t of fn)no(t);let io=(t,n)=>{let a=t.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(a.filter(o=>o.startsWith("#"))).size<=1&&a.length>0&&
a.every(o=>n.selectors.includes(o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},oo=new Map;function Jn(t){let n=oo.get(t);
if(n)return n;let a=new Map;for(let o of _t.get(t.owner)??[]){let p=xn(o.selectors,o.bindings,t.owner);a.set(o.values,p.map(l=>({...l,applicationId:t.id,hostDetached:o.
hostDetached,documentStyles:o.hostDetached||nn.has(t.owner)?void 0:It.has(t.owner)?!1:t.facts.documentStyles,sharedStyles:o.hostDetached||nn.has(t.owner)?void 0:
It.has(t.owner)?!0:t.facts.sharedStyles,subjectId:p.length>1?{node:o.values,variant:l}:o.values})))}for(let o of _t.get(t.owner)??[]){let p=o.ancestors.flatMap(
l=>a.get(l.values)??[]);for(let l of a.get(o.values)??[])l.nativeAncestors=p}return oo.set(t,a),a}let so=new Map,ao=t=>{if(!t.parent)return[];let{context:n,subject:a}=t.
parent;return(Jn(n).get(a.values)??[]).filter(o=>o.keyBranch===t.facts.keyBranch&&(!o.classBranch||!t.facts.classBranch||o.classBranch===t.facts.classBranch)&&(!o.
idBranch||!t.facts.idBranch||o.idBranch===t.facts.idBranch))},Xn=t=>{let n=so.get(t);return n||(n=wn("",t.owner,vn.has(t.owner),[t]),so.set(t,n)),n},ei=new Map,
ro=new Map,uo=new Map;for(let t of Rt.values())for(let n of t)if(n.parent){let{context:a}=n.parent,o;if(n.facts.supply=p=>(o||(o=ao(n).map(h=>(0,Se.customPropertyResolver)(
Xn(a),h,"incoming"))),{complete:!1,candidates:o.map(h=>h(p)).flatMap(h=>h.candidates)}),Nt.has(n.owner))for(let p of ao(n)){if(p.sharedStyles!==!0)continue;let l=ei.
get(p)??[];l.push(n),ei.set(p,l),p.sameHost=h=>({complete:!1,candidates:l.flatMap(F=>{let S=ro.get(F);return S||(S=(0,Se.customPropertyResolver)(Xn(F),F.facts,"\
own"),ro.set(F,S)),S(h).candidates})})}}for(let[t,n]of Pt)if(Nt.has(t)){for(let a of n)if(a.parent&&a.subject)for(let o of Rt.get(a.parent)??[])for(let p of Jn(
o).get(a.subject.values)??[])ei.get(p)?.some(l=>l.owner===t)||(p.untrackedSupply=!0)}function wn(t,n,a=!1,o){let p=[...Qn].filter(([V])=>V!==t).flatMap(([V,q])=>q.
map(_=>({..._,shared:_i.has(V)}))),l=new Set(p.map(V=>V.name)),h=bn||v.customPropertyWrites==="unknown"?"unknown":new Set([...v.customPropertyWrites??[],...l]),
F=[],S=[],k=[],y=new Set,w=new Map,x=!n||!a&&Nt.has(n),D=o??(n&&!x?Rt.get(n)??[]:[...Rt.values()].flat()),A=(V,q)=>!!n&&q.owner===n||(n?V.sharedStyles:V.documentStyles)===
!0;for(let V of D){let q=V.id,_=V.facts,$=Jn(V),se=A(_,V);if(!se&&![...$.values()].some(T=>T.some(R=>A(R,V))))continue;S.push(_),se&&(!n||V.owner===n)&&y.add(_);
let H=a?{applicationId:q,host:!0,selectors:[":host"]}:_;for(let T of Wi.get(V.owner)??[]){let R=T.subjectId?$.get(T.subjectId)??[void 0]:[void 0];for(let P of R){
if(P?!A(P,V):!se)continue;let B=T.origin?.host?[H]:T.origin?.subjectId===T.subjectId&&P?[P]:T.origin?.subjectId?$.get(T.origin.subjectId)??[T.origin]:[T.origin];
for(let N of B)F.push({...T,applicationId:q,subjectId:P?.subjectId??T.subjectId,subjectSelectors:P?.selectors??T.subjectSelectors,subjectClassesUnknown:P?.subjectClassesUnknown??
T.subjectClassesUnknown,subjectIdUnknown:P?.subjectIdUnknown??T.subjectIdUnknown,subjectOptionalSelectors:P?.subjectOptionalSelectors??T.subjectOptionalSelectors,
complete:T.complete&&!l.has(T.name)&&(!P||!P.subjectClassesUnknown&&!P.subjectIdUnknown&&!P.subjectOptionalSelectors?.length),origin:N?{...N,applicationId:q}:void 0})}}
if(se)for(let[T,R]of V.values)F.push({name:T,selector:":host",applicationId:q,origin:H,incomingHost:!0,values:on(R),fragments:R.fragments,wholeValues:Vt(R),complete:!1});
for(let T of $.values())for(let R of T)if(A(R,V)){k.push(R),V.owner!==n&&!R.hostDetached&&Nt.has(V.owner)&&w.set(R,P=>{let B=uo.get(V);return B||(B=(0,Se.customPropertyResolver)(
Xn(V),V.facts),uo.set(V,B)),B(P)});for(let P of p)if((P.shared?R.sharedStyles:R.documentStyles)===!0&&P.selector&&P.value!==void 0&&io(P.selector,R))for(let B of R.
selectors)F.push({name:P.name,selector:B,values:[P.value],applicationId:q,complete:!1,subjectSelectors:R.selectors,subjectClassesUnknown:R.subjectClassesUnknown,
subjectIdUnknown:R.subjectIdUnknown,subjectOptionalSelectors:R.subjectOptionalSelectors,subjectId:R.subjectId,origin:R})}if(se)for(let T of p)(T.shared?_.sharedStyles:
_.documentStyles)===!0&&T.selector&&T.value!==void 0&&io(T.selector,_)&&F.push({name:T.name,selector:":host",applicationId:q,origin:H,values:[T.value],complete:!1})}
if(!n)for(let V of p)V.selector&&V.value!==void 0&&F.push({name:V.name,selector:V.selector,values:[V.value],complete:!1});let M=Sn&&n&&Y(Sn,n.getSourceFile().fileName)&&
Nt.has(n)&&!It.has(n);return{...v,documentProperties:M?Zn?.lookup:void 0,customPropertyWrites:h,customPropertyValues:n?Ft:v.customPropertyValues,registeredCustomProperties:Fn,
scopedCustomProperties:F,componentStyles:a,hostSubjects:S,hostConsumers:y,nativeSubjects:k,hostInheritance:w,siblingStyles:n?On.get(n)?.filter(V=>V.css!==t):void 0}}
for(let[t,n]of[...c]){let o=function(y,w,x,D=it){let A=j.evaluate(w),M=we(A),V=L(t,n,y.getStart());for(let q of M)q==="style"?Pe(j.evaluate(x),"css","style",V,"",
v,D):q==="class"?Pe(j.evaluate(x),"class","class",V,"",v,D):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes(q)&&Pe(j.evaluate(x),"style",q,V);A.dynamic&&Ve(t,n,y.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},p=function(y){return e.default.isPropertyAccessExpression(y)&&y.name.text==="style"&&!!(I.getTypeAtLocation(y).flags&(e.default.TypeFlags.
Any|e.default.TypeFlags.Unknown))},l=function(y,w,x){let D=I.getNonNullableType(I.getTypeAtLocation(w));I.getPropertyOfType(D,"finished")?.declarations?.some(M=>{
let V=M.getSourceFile().fileName;return e.default.isInterfaceDeclaration(M.parent)&&M.parent.name.text==="Animation"&&W.default.basename(V)==="lib.dom.d.ts"&&ce.
some(q=>Y(q,V))})&&(x&&I.getTypeAtLocation(x).flags&(e.default.TypeFlags.Null|e.default.TypeFlags.Undefined)||(s++,C(Qe(L(t,n,y.getStart()),"unresolved","warnin\
g","Review how DOM animation completion is used. The callback or following code may only update presentation.","Verify save and approval outcomes independently \
of animation completion, cancellation and reduced motion."))))},h=function(y,w,x){let D=me(Oe(w),I);D?.name==="finished"&&l(y,D.receiver,x)},F=function(y){let w=Oe(
y.expression),x=me(w,I);if(!x)return;let{name:D,receiver:A}=x;D==="then"&&y.arguments[0]&&h(y,A,y.arguments[0]),D==="addEventListener"&&y.arguments[0]&&y.arguments[1]&&
Ye(y.arguments[0],I)==="finish"&&l(y,A,y.arguments[1]),D==="animate"&&y.arguments[1]&&Ri(A)&&Yo(y.arguments[1],L(t,n,y.getStart()))},S=function(y,w=it){if(e.default.
isClassDeclaration(y)&&(w=cn.get(y)??it),e.default.isAwaitExpression(y)&&h(y,y.expression),e.default.isCallExpression(y)&&F(y),e.default.isBinaryExpression(y)&&
[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.SyntaxKind.AmpersandAmpersandEqualsToken].
includes(y.operatorToken.kind)){let D=me(Oe(y.left),I);D?.name==="onfinish"&&l(y,D.receiver,y.right)}let x=yi(y);if(x){let D=x.target,A=x.value;if(Re(D))Pe(A(),
"css","style",L(t,n,y.getStart()));else if(e.default.isPropertyAccessExpression(D)&&Re(D.expression))Pe(A(),D.name.text==="cssText"?"css":"style",D.name.text.replace(
/[A-Z]/g,M=>"-"+M.toLowerCase()),L(t,n,y.getStart()));else if(e.default.isElementAccessExpression(D)&&Re(D.expression)){let M=j.evaluate(D.argumentExpression),V=we(
M);for(let q of new Set(V))Pe(A(),q==="cssText"?"css":"style",q,L(t,n,y.getStart()));(M.dynamic||!V.length)&&Ve(t,n,y.getStart(),"Dynamic DOM style property can\
not be fully resolved; known names were inspected.")}else(e.default.isPropertyAccessExpression(D)||e.default.isElementAccessExpression(D))&&p(D.expression)&&Ve(
t,n,y.getStart(),"DOM style target type is unavailable; this style assignment requires manual review.")}if(e.default.isCallExpression(y)&&me(y.expression,I)){let D=me(
y.expression,I),A=D.receiver,M=D.name,V=Gt(y);if(V)for(let q of V)Pe(j.evaluate(q.value),q.name==="cssText"?"css":"style",q.name.replace(/[A-Z]/g,_=>"-"+_.toLowerCase()),
L(t,n,y.getStart()));if(M&&["insertRule","replaceSync","replace"].includes(M)&&Je(A)&&Pe(j.evaluate(y.arguments[0]),"css","style",L(t,n,y.getStart())),M==="setA\
ttributeNS"&&$e(A)&&o(y,y.arguments[1],y.arguments[2],w),M==="setAttribute"&&($e(A)?o(y,y.arguments[0],y.arguments[1],w):ut(A)&&o(y,y.arguments[1],y.arguments[2],
w)),M==="setProperty"&&Re(A)){let q=j.evaluate(y.arguments[0]),_=we(q);for(let $ of new Set(_))Pe(j.evaluate(y.arguments[1]),"style",$,L(t,n,y.getStart()));(q.dynamic||
!_.length)&&Ve(t,n,y.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}if(M==="setProperty"&&!Re(A)&&p(A)&&Ve(t,n,y.
getStart(),"DOM style target type is unavailable; this setProperty call requires manual review."),M==="setStyle"&&ut(A)){let q=j.evaluate(y.arguments[1]),_=we(q);
for(let $ of new Set(_))Pe(j.evaluate(y.arguments[2]),"style",$,L(t,n,y.getStart()));(q.dynamic||!_.length)&&Ve(t,n,y.getStart(),"Dynamic Renderer2 style proper\
ty cannot be fully resolved; known names were inspected.")}M&&["setOption","setPaintProperty"].includes(M)&&Ve(t,n,y.getStart(),"Styling inside an external rend\
ering engine requires manual review.")}e.default.forEachChild(y,D=>S(D,w))};var xs=o,ws=p,Es=l,Ts=h,ks=F,Jo=S;if(!t.endsWith(".ts"))continue;let a=Ee.getSourceFile(
t);if(a){for(let y of Kt(a)){let w=dt(y,I);if(!w)continue;let x=cn.get(y)??it,D=Pn(w.expression),A=nt(D,j);if(!A){Ve(t,n,w.expression.getStart(),"Angular decora\
tor metadata cannot be resolved statically.");continue}e.default.isObjectLiteralExpression(D)&&D.properties.some(H=>!e.default.isShorthandPropertyAssignment(H)&&
(!e.default.isPropertyAssignment(H)||!de(H.name)))&&Ve(t,n,w.expression.getStart(),"Angular metadata includes unsupported spread or computed fields.");let M=new Map;
for(let H of y.members){let T=de(H.name);T&&e.default.isPropertyDeclaration(H)&&H.initializer?M.set(T,H.initializer):T&&e.default.isMethodDeclaration(H)&&e.default.
isIdentifier(H.name)&&M.set(T,H.name)}let V=(H,T=new Set)=>{if(T.has(H)){Ve(t,n,H.getStart(),"Cyclic Angular import metadata cannot be resolved.");return}if(T=new Set(
T).add(H),e.default.isArrayLiteralExpression(H)){for(let E of H.elements)V(e.default.isSpreadElement(E)?E.expression:E,T);return}let R=Ei(H);if(R){V(R,T);return}
let P=$t(j.symbol(H)),B=P?.valueDeclaration??P?.declarations?.[0],N=Ti(B);if(N){V(N,T);return}B&&e.default.isClassDeclaration(B)&&(dt(B,I)||Rn(B)||xi(B)||B.members.
some(E=>["\u0275cmp","\u0275dir","\u0275mod"].includes(de(E.name)??"")))||C(Qe(L(t,n,H.getStart()),"unresolved","warning","Imported Angular declaration/module m\
etadata is unavailable; attribute directive coverage is incomplete.",Mn))},q=A.get("imports");q&&V(q);let _=Li(y,A);w.kind==="component"&&_.incompleteModule&&C(
Qe(L(t,n,(q??A.get("standalone")??w.expression).getStart()),"source-error","error","Angular NgModule scope is incomplete, so directive coverage cannot be establ\
ished.","Include the declaring module in checks.source_roots and use statically resolvable NgModule imports and exports."));let $=A.get("selector");$&&j.evaluate(
$).dynamic&&Ve(t,n,$.getStart(),"Angular selector cannot be fully resolved.");for(let H of["template","styles","templateUrl","styleUrl","styleUrls"]){let T=A.get(
H);if(!T)continue;let R=j.evaluate(T);R.dynamic&&Ve(t,n,T.getStart(),`Angular ${H} cannot be fully resolved.`);for(let P of we(R))if(H==="template"){let B=Ht(T,
P),N=B?.getSourceFile();if(N&&(Y(r,N.fileName)||!await Un(N.fileName)))continue;dn(N?.fileName??t,N?.text??n,P,T.getStart(),M,_,B?Mi(B):void 0,x,y)}else if(H!==
"styles"){let B=await Kn(t,P);if(B)if(H==="templateUrl")dn(B.file,B.text,B.text,0,M,_,void 0,x,y);else{let N=`${B.file}:${t}:${y.getStart()}`;Ii.has(N)||(Ii.add(
N),(0,Se.checkCSS)(B.text,L(B.file,B.text),wn(B.text,y,vn.has(y)),B.file.endsWith(".scss")))}}if(H==="styles")for(let P of yt(T)){let B=P.expression.getSourceFile();
if(Y(r,B.fileName)||!await Un(B.fileName))continue;let N=Ht(P.expression,P.value),E=N?.getStart()??P.expression.getStart(),z=`${B.fileName}:${E}:${P.value}:${t}\
:${y.getStart()}`;if(Oi.has(z))continue;Oi.add(z);let ne=N?Mi(N):void 0,ae={...wn(P.value,y,vn.has(y)),emit:ve=>{let Ge=ve;if(ne){let Te=P.value.split(`
`).slice(0,ve.line-1).reduce((Mt,ct)=>Mt+ct.length+1,0)+ve.column-1,Xe=B.text.slice(0,ne(Te));Ge={...ve,line:Xe.split(`
`).length,column:Xe.length-Xe.lastIndexOf(`
`)}}v.emit(P.fragments&&Ge.rule==="parse-error"?{...Ge,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+Ge.message}:Ge)}};
(0,Se.checkCSS)(P.value,N?L(B.fileName,P.value):L(B.fileName,B.text,E),ae)}}let se=A.get("host");if(se){let H=j.evaluate(se);H.dynamic&&Ve(t,n,se.getStart(),"An\
gular host metadata cannot be fully resolved.");for(let T of H.values)if(T&&typeof T=="object"&&!Array.isArray(T))for(let[R,P]of Object.entries(T)){let B=L(t,n,
se.getStart());R==="class"?Pe({values:[P],dynamic:P===ke},"class","",B,"",v,x):R==="style"?Pe({values:[P],dynamic:P===ke},"css","",B,"",v,x):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test(R)&&(typeof P=="string"?dn(t,n,`<div ${R}="${P.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,se.getStart(),M,_,void 0,x,y,!0):Ve(t,n,se.getStart(),
`Cannot resolve host binding ${R}.`))}}for(let H of y.members)for(let T of wt(H)){if(!e.default.isCallExpression(T.expression))continue;let R=Ke(T.expression.expression,
a,I);if(R!=="HostBinding"){!R&&I.getTypeAtLocation(T.expression.expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&Ve(t,n,H.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let P=Fi(T.expression,H),B=L(t,n,H.getStart());(P.dynamic||!P.values.
length)&&Ve(t,n,H.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let N of new Set(we(P))){let E=N;if(E==="class"||
E==="style"||E.startsWith("style.")||E.startsWith("class."))if(E.startsWith("class.")){let z=e.default.isPropertyDeclaration(H)&&H.modifiers?.some(ne=>ne.kind===
e.default.SyntaxKind.ReadonlyKeyword)?j.evaluate(H.initializer):void 0;(!z||z.dynamic||z.values.some(ot))&&(0,Se.checkClasses)(E.slice(6),B,v,x)}else if(e.default.
isPropertyDeclaration(H)){let[z,ne]=E.startsWith("style.")?E.slice(6).split("."):["",""];Pe(j.declarationValue(H),E==="class"?"class":E==="style"?"css":"style",
z,B,ne,v,x)}else Ve(t,n,H.getStart(),`Computed HostBinding ${E} cannot be resolved.`)}}}S(a)}}for(let[t,n]of c)if(!ln.has(t)&&(t.endsWith(".html")&&dn(t,n,n,0),
/\.(css|scss)$/.test(t))){let a=wn(n);Zn?.partials.has(Wt(u,t))&&!jn.has(t)&&(a.documentProperties=Zn.lookup),(0,Se.checkCSS)(n,L(t,n),a,t.endsWith(".scss"))}if(K)
for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=Ee.getSourceFile(t);a&&K.typescript(a,I,Q(t,n,n,o=>o),fi)}let ti=new Set;for(let t of i.exceptions){let n=d.
filter(a=>a.file===t.file&&a.rule===t.rule&&(a.rule.startsWith("i18n-")?a.source===t.source:a.source.includes(t.source))&&(t.line===void 0||a.line===t.line)&&(t.
column===void 0||a.column===t.column));if(!(0,De.isExceptableRule)(t.rule)||n.length!==1||ti.has(n[0]))O(W.default.resolve(u,t.file),"exception-error",`Exceptio\
n must match exactly one unsuppressed diagnostic: ${t.rule} (${n.length} matches).`,t.source);else{let a=n[0];ti.add(a);let{baseline_context:o,baseline_subject:p,
...l}=a;m.push({...l,exception:t.reason})}}let sn;if(f.baselinePath!==void 0){let t=W.default.resolve(u,f.baselinePath);if(W.default.isAbsolute(f.baselinePath)||
f.baselinePath.split("/").some(n=>!n||n==="."||n===".."||Bt.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(f.baselinePath))O(t,"baseline-error","Use a normalized proj\
ect-relative path for the diagnostic baseline.");else{let n=await Z(t);if(n!==void 0)try{sn=(0,De.readBaseline)(n)}catch(a){O(t,"baseline-error",`Cannot use sou\
rce baseline: ${a.message}`)}}}let ni=[],mt=[];for(let t of d){if(ti.has(t))continue;if(t.severity!=="error"||!(0,De.isExceptableRule)(t.rule)){mt.push(t);continue}
let n=Ee.getSourceFile(W.default.resolve(u,t.file)),a=n?(0,De.typescriptBaselineContext)(n,t.line,t.column):[],o=t.baseline_subject?(0,De.withBaselineContext)(t,
...a):{...t,baseline_context:null};if(!sn||!o.baseline_context){mt.push(o);continue}let p=(0,De.fingerprint)(o),l=sn.get(p)??0;l>0?(sn.set(p,l-1),ni.push(o)):mt.
push(o)}let ii=(t,n)=>t.file.localeCompare(n.file)||t.line-n.line||t.column-n.column||t.rule.localeCompare(n.rule)||t.message.localeCompare(n.message);mt.sort(ii),
m.sort(ii),ni.sort(ii);let lo=!mt.some(t=>t.severity==="error");return{status:lo?mt.length?"warnings":"passed":"failed",valid:lo,files:c.size+[...ln].filter(t=>!Be(
t)).length,checked:s,diagnostics:mt,exceptions:m,source_roots:i.source_roots,...(0,Wo.propertyWarnings)(mt,b),...sn?{existing_diagnostics:ni}:{},...re.length?{excluded_projects:re}:
{}}}0&&(module.exports={angularDeclarations,checkSources});
