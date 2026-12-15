"use strict";var es=Object.create;var kn=Object.defineProperty;var ts=Object.getOwnPropertyDescriptor;var ns=Object.getOwnPropertyNames;var is=Object.getPrototypeOf,os=Object.prototype.hasOwnProperty;var Cn=(f,i)=>()=>{try{return i||f((i={exports:{}}).exports,i),i.exports}catch(u){throw i=0,u}},ss=(f,i)=>{for(var u in i)kn(f,u,{get:i[u],enumerable:!0})},mo=(f,i,u,r)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let c of ns(i))!os.call(f,c)&&c!==u&&kn(f,c,{get:()=>i[c],enumerable:!(r=ts(i,c))||r.enumerable});return f};var Be=(f,i,u)=>(u=f!=null?es(is(f)):{},mo(i||!f||!f.__esModule?kn(u,"default",{value:f,enumerable:!0}):u,f)),as=f=>mo(kn({},"__esModule",{value:!0}),f);var un=Cn((Ls,go)=>{go.exports=require("./runtime.cjs").compiler("typescript")});var An=Cn((Ps,ho)=>{ho.exports=require("./vendor/postcss.cjs").postcss});var ui=Cn((Ds,yo)=>{yo.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var bo=Cn((Ns,Fo)=>{Fo.exports=require("./runtime.cjs").compiler("@angular/compiler")});var xs={};ss(xs,{angularDeclarations:()=>vs,checkSources:()=>Ss});module.exports=as(xs);var xt=Be(require("node:fs/promises"),1),Oe=Be(require("node:fs"),1),B=Be(require("node:path"),1),
e=Be(un(),1),wt=Be(An(),1),di=Be(ui(),1),ne=Be(bo(),1),we=require("./styles.cjs");var vo=require("./vendor/tailwindcss.cjs"),So=Be(An(),1),xo=Be(require("./vendor/postcss-selector-parser.cjs"),1),Ln=Be(require("./vendor/postcss-value-parser.cjs"),1),
wo=require("./styles.cjs"),rs;function Eo(){return rs??=(async()=>{let f=await(0,vo.__unstable__loadDesignSystem)(""),i=[...f.utilities.keys("static"),...f.utilities.
keys("functional"),...(0,wo.fallbackUtilityRoots)()],u=new Map;return Object.assign(r=>{if(u.has(r))return u.get(r);let c=f.candidatesToCss([r])[0];if(!c){u.set(
r,void 0);return}let d=So.default.parse(c),m=[];d.walkDecls(U=>{let z=U.parent;for(;z;){if(z.type==="rule"){let Q=!1;if((0,xo.default)(ae=>ae.walkClasses(ee=>{ee.
value===r&&(Q=!0)})).processSync(z.selector),Q){m.push(U);break}}z=z.parent}});let s=f.parseCandidate(r)[0],g=s?.kind==="arbitrary"?s.value:s?.kind==="functiona\
l"&&s.value?.kind==="arbitrary"?s.value.value:void 0,k=new Set,b=s?.kind==="functional"||s?.kind==="arbitrary"?s.modifier:void 0,v=[g,b?.kind==="arbitrary"?b.value:
void 0].filter(U=>U!==void 0).join(" ");(0,Ln.default)(v).walk(U=>{if(U.type==="function"&&U.value==="var"){let z=U.nodes.find(Q=>Q.type==="word")?.value;z&&k.add(
z)}});let L=new Map(m.filter(U=>U.prop.startsWith("--tw-")).map(U=>[U.prop,U.value])),O=(U,z=new Set)=>{let Q=(0,Ln.default)(U);return Q.walk(ae=>{if(ae.type!==
"function"||ae.value!=="var")return;let ee=ae.nodes.find(fe=>fe.type==="word")?.value;if(!ee?.startsWith("--tw-")||k.has(ee))return;let ce=ae.nodes.findIndex(fe=>fe.
type==="div"&&fe.value===","),se=ce<0?"":Ln.default.stringify(ae.nodes.slice(ce+1)),re=z.has(ee)?"":O(L.get(ee)??se,new Set([...z,ee]));return Object.assign(ae,
{type:"word",value:re}),!1}),Q.toString()},X=[];for(let U of m){if(U.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(U.value)&&m.some(Q=>/^--tw-mask-.*-(size|position|color)$/.
test(Q.prop)))continue;if(!U.prop.startsWith("--tw-")){X.push([U.prop,O(U.value)]);continue}let z;if(/^--tw-gradient-(from|via|to)$/.test(U.prop))z="color";else if(U.
prop.endsWith("-color"))z="color";else if(/^--tw-mask-.*-position$/.test(U.prop))z="mask-position";else if(/^--tw-mask-.*-size$/.test(U.prop))z="mask-size";else if(/^--tw-gradient-.*-position$/.
test(U.prop))z="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(U.prop)&&g!==void 0){X.push(["outline-width",g]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(U.prop)?z=U.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(U.prop)?z="transform":U.prop==="--tw-font-weight"?z="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(U.prop)?z="box-shadow":U.prop==="--tw-text-shadow"?z="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(U.prop)&&(z="filter");z&&X.push([z,O(U.value)])}return u.set(r,X),X},{disjointClassPrefix:r=>{if(!/^[a-z]+-$/.test(r))return!1;let c=r.slice(0,-1);return!i.
some(d=>d===c||d.startsWith(`${c}-`))},variantThresholds:r=>{let c=f.parseVariant(r);for(;c?.kind==="compound";)c=c.variant;return c?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(c.root)&&c.value?.kind==="arbitrary"?[c.value.value]:[]}})})()}var ie=Be(un(),1),Ke=f=>{for(;ie.default.isParenthesizedExpression(f)||ie.default.isAsExpression(f)||ie.default.isTypeAssertionExpression(f)||ie.default.isNonNullExpression(
f)||ie.default.isSatisfiesExpression(f);)f=f.expression;return f};function li(f){let i=Ke(f);return ie.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&ie.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===ie.default.SyntaxKind.ThisKeyword&&!i.
expression.questionDotToken?i:void 0}function us(f,i){let u=li(f),r=li(i);return!!u&&!!r&&u.expression.name.text===r.expression.name.text}function ls(f){return ie.default.
isBlock(f)?f.statements.length===1&&ie.default.isReturnStatement(f.statements[0])&&f.statements[0].expression?Ke(f.statements[0].expression):void 0:Ke(f)}function ln(f,i){
let u=Ke(f);return ie.default.isIdentifier(u)&&u.text===i}function jt(f,i){let u=Ke(f);return ie.default.isBinaryExpression(u)&&u.operatorToken.kind===i?u:void 0}
function ci(f,i){let u=Ke(f);return ie.default.isStringLiteralLike(u)&&u.text===i}function To(f){return Ke(f).kind===ie.default.SyntaxKind.NullKeyword}function cs(f,i){
if(!ie.default.isIfStatement(f)||f.elseStatement)return!1;let u=jt(f.expression,ie.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=jt(u.left,ie.default.SyntaxKind.
EqualsEqualsToken),c=jt(u.right,ie.default.SyntaxKind.EqualsEqualsEqualsToken),d=ie.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.
statements[0]:f.thenStatement;return!!r&&ln(r.left,i)&&To(r.right)&&!!c&&ln(c.left,i)&&ci(c.right,"")&&ie.default.isReturnStatement(d)&&!!d.expression&&ci(d.expression,
"")}function ds(f){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(f.text);if(!i)return!1;let u=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
r=i[1];for(let c=0;c<r.length;c++){let d=r[c];if(!u.has(d))return!1;if(r[c+1]==="-"&&c+2<r.length){let m=r[c+2],s=d.charCodeAt(0),g=m.charCodeAt(0);if(s>g)return!1;
for(let k=s;k<=g;k++)if(!u.has(String.fromCharCode(k)))return!1;c+=2}}return!0}function ps(f,i){if(!ie.default.isIfStatement(f)||f.elseStatement)return!1;let u=jt(
f.expression,ie.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=jt(u.left,ie.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!r||!ie.default.isTypeOfExpression(
Ke(r.left))||!ln(Ke(r.left).expression,i)||!ci(r.right,"string"))return!1;let c=Ke(u.right);if(!ie.default.isPrefixUnaryExpression(c)||c.operator!==ie.default.SyntaxKind.
ExclamationToken)return!1;let d=Ke(c.operand);if(!ie.default.isCallExpression(d)||d.arguments.length!==1||!ln(d.arguments[0],i)||d.questionDotToken||!ie.default.
isPropertyAccessExpression(d.expression)||d.expression.name.text!=="test")return!1;let m=Ke(d.expression.expression);if(!ie.default.isRegularExpressionLiteral(m)||
!ds(m))return!1;let s=ie.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.statements[0]:f.thenStatement;return ie.default.
isThrowStatement(s)}function fs(f,i){if(!ie.default.isBlock(f))return!1;let u=f.statements;if(u.length!==3&&u.length!==4)return!1;let r=u[0];if(!ie.default.isVariableStatement(
r)||!(r.declarationList.flags&ie.default.NodeFlags.Const)||r.declarationList.declarations.length!==1)return!1;let c=r.declarationList.declarations[0];if(!ie.default.
isIdentifier(c.name)||!c.initializer||!i.isTrustedInputRead(Ke(c.initializer)))return!1;let d=c.name.text,m=1;if(u.length===4&&!cs(u[m++],d)||!ps(u[m++],d))return!1;
let s=u[m];return ie.default.isReturnStatement(s)&&!!s.expression&&ln(s.expression,d)}function ko(f,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)
return!1;let u=ls(f);if(!u||!ie.default.isConditionalExpression(u)||!To(u.whenFalse))return!1;let r=li(u.condition),c=jt(u.whenTrue,ie.default.SyntaxKind.PlusToken);
if(!r||!c||!us(r,c.right)||!ie.default.isStringLiteralLike(Ke(c.left)))return!1;let d=Ke(c.left).text;if(!i.utilities.disjointClassPrefix(d))return!1;let m=i.resolveComputed(
r);return!!m&&fs(m,i)}var Bt=Be(require("node:path"),1),Co=Be(An(),1),Ao=Be(ui(),1);function Lo(f,i,u,r,c,d){let m=new Set(f.entries);if(![...m].some(z=>i.has(z)))return;let s=new Set,g=new Map,k=new Set,b=new Set,v=new Set(c),L=d&&r!=="unknown"&&
f.entries.every(z=>i.has(z));function O(z,Q,ae){try{let ee=ae?Ao.default.parse(z):Co.default.parse(z);/\$|#\{|\\/.test(z)&&(L=!1),ee.walkAtRules(ce=>{if(ce.name.
toLowerCase()==="property"&&v.add(ce.params.trim()),m.has(Q)&&ae&&ce.parent===ee&&ce.name==="use"){let se=/^(['"])(\.\/[\w/-]+)\1$/.exec(ce.params);if(se){let re=Bt.default.
posix.join(Bt.default.posix.dirname(Q),se[2]),fe=Bt.default.posix.join(Bt.default.posix.dirname(re),"_"+Bt.default.posix.basename(re)+".scss");i.has(fe)&&!i.has(
re+".scss")&&s.add(fe)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(ce.name)&&(L=!1)}),ee.walkDecls(ce=>{let se=ce.prop;if(!se.startsWith(
"--"))return;let re=ce.parent;if(!m.has(Q)||re?.type!=="rule"||re.parent!==ee||re.selector!==":root"){b.add(se);return}g.has(se)&&k.add(se);let fe=ce.source.start;
g.set(se,{value:ce.value.trim(),root:{name:se,file:Q,line:fe.line,column:fe.column}})})}catch{L=!1}}for(let[z,Q]of i)O(Q,z,z.endsWith(".scss"));for(let z of u)O(
z,"",!0);let X=z=>{let Q=g.get(z),ae=Q?.value;return!Q||!ae||k.has(z)||v.has(z)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(ae)||/\$|#\{|\\/.test(ae)?
{complete:!1,candidates:[]}:{complete:L&&!b.has(z)&&r!=="unknown"&&!r.has(z),candidates:[{value:ae,resolve:X,root:Q.root}]}};return{lookup:z=>b.has(z)||r!=="unk\
nown"&&r.has(z)?{complete:!1,candidates:[]}:X(z),partials:s}}var Ko=require("./report.cjs");var St=Be(require("node:path"),1),Fe=Be(un(),1);var ms=["circle-check","circle-alert","info","search","x","chevron-right","chevron-down","copy","calendar","menu","plus","loader-circle"],Po=[...ms,"folder"],Do="\
icons/lucide.ts";var Pn={basic:["action-control","core","forms","layout","disclosure","step-navigation","page-frame","navigation","feedback","data-table","selection","display","\
file-upload","dialog","dialog-variants","action-tools","navigation-menus","containers","overlays","notices","content","form-controls","date-controls","form-work\
flow","filters","collections","sortable-list","motion","trees","advanced-table","media","boards","file-browser","messaging","feature-models"],specialist:["map",
"chart","gantt","pdf-viewer","spreadsheet","diagram","scheduler","agenda","code-editor","rich-text-editor","markdown-editor","diff-viewer","json-viewer","qr-cod\
e","barcode"],named:{dialog:["Dialog","DialogTemplate","DialogCloseRequest","DialogCloseReason","DialogResult","DialogContext"]}};var No=Pn.named;function Io(f){return["icons.ts","icons/defaults.ts",...Po.map(i=>`icons/${i}.ts`),...Pn.basic.map(i=>i+".ts"),...f.icons?.lucide_interop?[Do]:[],
...Pn.specialist.map(i=>i+".ts"),"index.ts"]}function Vo(f){let{angularOutput:i,config:u,compilerHost:r,compilerOptions:c,resolutionCache:d,checker:m,fileKey:s,within:g,projectPath:k,resolveModule:b,warn:v}=f,
L=Io(u).map(se=>St.default.join(i,se)),O=new Set(L.map(s)),X=s(St.default.join(i,"index.ts")),U=new Map(Object.entries(No).map(([se,re])=>[s(St.default.join(i,se+
".ts")),new Set(re)]));function z(se,re){return Q(se.text,re,se)}function Q(se,re,fe){return b(se,re,fe)?.resolvedFileName}let ae;function ee(){if(ae)return ae;
ae=new Map;let se=new Map;function re(de){let G=s(de),te=se.get(G);if(te)return te;let he=[];if(se.set(G,he),!r.fileExists(de))return he;let be=r.readFile(de);if(be===
void 0)return he;let me=Fe.default.createSourceFile(de,be,{languageVersion:Fe.default.ScriptTarget.Latest,impliedNodeFormat:Fe.default.getImpliedNodeFormatForFile(
de,d.getPackageJsonInfoCache(),r,c)},!0);for(let ve of me.statements){if(!Fe.default.isExportDeclaration(ve)||!ve.moduleSpecifier||!Fe.default.isStringLiteralLike(
ve.moduleSpecifier)||ve.exportClause&&!Fe.default.isNamedExports(ve.exportClause))continue;let Ae=z(ve.moduleSpecifier,me);!Ae||!g(i,Ae)||he.push({target:Ae,names:ve.
exportClause&&new Map(ve.exportClause.elements.map(Ee=>[Ee.name.text,(Ee.propertyName??Ee.name).text]))})}return he}for(let de of L){let he=function(be,me,ve){let Ae=s(
be),Ee=G.get(Ae);Ee||(Ee=new Map,G.set(Ae,Ee)),(me===ve||!Ee.has(me))&&Ee.set(me,ve)};var fe=he;let G=new Map,te=U.get(s(de));for(let{target:be,names:me}of re(de))
if(me){for(let[ve,Ae]of me)if(!(te&&!te.has(ve))){he(be,Ae,ve);for(let Ee of re(be)){let st=Ee.names?Ee.names.get(Ae):Ae;st&&he(Ee.target,st,ve)}}}ae.set(de,G)}
return ae}function ce(se,re,fe){let de=m.getSymbolAtLocation(se),G=[];if(de&&de.flags&Fe.default.SymbolFlags.Module)for(let te of m.getExportsOfModule(de)){if(!re.
includes(te.name))continue;let he=te.flags&Fe.default.SymbolFlags.Alias?m.getAliasedSymbol(te):te,be=he.declarations?.[0]?.getSourceFile().fileName;be&&g(i,be)&&
s(be)!==fe&&G.push({imported:te.name,original:he.name,key:s(be)})}return G}return function(re){function fe(G,te=[],he=!1){let be=b(G.text,re,G);he||f.reviewValueImport(
re,G,be);let me=be?.resolvedFileName;if(!me||!g(i,me))return;let ve=s(me);if(O.has(ve)){let Ee=U.get(ve);if(!Ee||te.length&&te.every(st=>Ee.has(st)))return;v(re,
G,`Only named public exports are supported from ${k(me)}.`,`Use named imports or re-exports of: ${[...Ee].join(", ")}.`);return}let Ae="Use a public API where a\
vailable, or request a public export for this dependency.";if(te.length){let Ee=new Map,st=ce(G,te,ve),kt;for(let[Le,ze]of ee()){let We=s(Le),qe=U.get(We),Pe=new Map(
ze.get(ve));for(let{imported:ke,original:V,key:j}of st){let mt=j===We?V:ze.get(j)?.get(V);mt&&(!qe||qe.has(mt))&&!Pe.has(ke)&&Pe.set(ke,mt)}if(!te.some(ke=>Pe.has(
ke)))continue;let et=St.default.relative(St.default.dirname(re.fileName),Le).split(St.default.sep).join("/").replace(/\.ts$/,""),Ct=et.startsWith("../")?et:"./"+
et,qt=(G.text.endsWith(".js")?[Ct+".js",Ct]:[Ct,Ct+".js"]).find(ke=>{let V=Q(ke,re,G);return V!==void 0&&s(V)===We});qt&&(We!==X?Ee.set(qt,Pe):te.every(ke=>Pe.has(
ke))&&(kt=qt))}let Se=[...Ee].find(([,Le])=>te.every(ze=>Le.has(ze))),Ve=te.map(Le=>[...Ee].find(([,ze])=>ze.has(Le)));if(Se){let[Le,ze]=Se,We=te.map(qe=>ze.get(
qe)===qe?qe:`${ze.get(qe)} as ${qe}`);Ae=te.every(qe=>ze.get(qe)===qe)?`Import the same names from '${Le}' instead.`:`Use the public exports { ${We.join(", ")} \
} from '${Le}'. Keep your local aliases.`}else Ve.every(Le=>Le!==void 0)?Ae="Split the import by feature: "+Ve.map(([Le,ze],We)=>`${ze.get(te[We])} from '${Le}'`).
join(", ")+".":kt&&(Ae=`Use '${kt}' only if the app resolves all specialist dependencies. Otherwise request a feature entry.`)}v(re,G,`Import resolves to intern\
al generated file ${k(me)}.`,Ae)}function de(G){if(Fe.default.isImportDeclaration(G)&&Fe.default.isStringLiteralLike(G.moduleSpecifier)){let te=G.importClause?.
namedBindings,he=te&&Fe.default.isNamedImports(te)&&!G.importClause?.name?te.elements:void 0,be=G.importClause?.isTypeOnly||!!he?.length&&he.every(me=>me.isTypeOnly);
fe(G.moduleSpecifier,he?.map(me=>(me.propertyName??me.name).text),be)}if(Fe.default.isExportDeclaration(G)&&G.moduleSpecifier&&Fe.default.isStringLiteralLike(G.
moduleSpecifier)){let te=G.exportClause,he=te&&Fe.default.isNamedExports(te)?te.elements:void 0,be=G.isTypeOnly||!!he?.length&&he.every(me=>me.isTypeOnly);fe(G.
moduleSpecifier,he?.map(me=>(me.propertyName??me.name).text),be)}if(Fe.default.isImportTypeNode(G)&&Fe.default.isLiteralTypeNode(G.argument)&&Fe.default.isStringLiteralLike(
G.argument.literal)){let te=G.qualifier;for(;te&&Fe.default.isQualifiedName(te);)te=te.left;fe(G.argument.literal,te?[te.text]:[],!0)}Fe.default.isCallExpression(
G)&&G.expression.kind===Fe.default.SyntaxKind.ImportKeyword&&G.arguments[0]&&Fe.default.isStringLiteralLike(G.arguments[0])&&fe(G.arguments[0]),Fe.default.isImportEqualsDeclaration(
G)&&Fe.default.isExternalModuleReference(G.moduleReference)&&G.moduleReference.expression&&Fe.default.isStringLiteralLike(G.moduleReference.expression)&&fe(G.moduleReference.
expression,[],G.isTypeOnly),Fe.default.forEachChild(G,de)}de(re)}}var oe=Be(un(),1);function Ro(f,i,u){if(!u||!oe.default.isForStatement(f)||i.statements.at(-2)!==f||!oe.default.isThrowStatement(i.statements.at(-1)))return;let r=ee=>{
for(;oe.default.isParenthesizedExpression(ee)||oe.default.isAsExpression(ee)||oe.default.isTypeAssertionExpression(ee)||oe.default.isNonNullExpression(ee)||oe.default.
isSatisfiesExpression(ee);)ee=ee.expression;return ee},c=(ee,ce)=>u.getSymbolAtLocation(ee)===u.getSymbolAtLocation(ce)&&!!u.getSymbolAtLocation(ee),d=f.initializer,
m=f.condition,s=f.incrementor;if(!d||!oe.default.isVariableDeclarationList(d)||!(d.flags&oe.default.NodeFlags.Let)||d.declarations.length!==1)return;let g=d.declarations[0];
if(!oe.default.isIdentifier(g.name)||!g.initializer||!oe.default.isNumericLiteral(g.initializer)||Number(g.initializer.text)!==0||!m||!oe.default.isBinaryExpression(
m)||m.operatorToken.kind!==oe.default.SyntaxKind.LessThanToken||!oe.default.isIdentifier(m.left)||!c(m.left,g.name))return;let k=r(m.right);if(!oe.default.isPropertyAccessExpression(
k)||k.name.text!=="length"||!oe.default.isIdentifier(k.expression)||!s||!(oe.default.isPostfixUnaryExpression(s)||oe.default.isPrefixUnaryExpression(s))||s.operator!==
oe.default.SyntaxKind.PlusPlusToken||!oe.default.isIdentifier(s.operand)||!c(s.operand,g.name)||!oe.default.isBlock(f.statement)||f.statement.statements.length!==
2)return;let[b,v]=f.statement.statements;if(!b||!oe.default.isVariableStatement(b)||!(b.declarationList.flags&oe.default.NodeFlags.Const)||b.declarationList.declarations.
length!==1)return;let L=b.declarationList.declarations[0];if(!oe.default.isIdentifier(L.name)||!L.initializer)return;let O=r(L.initializer);if(!oe.default.isElementAccessExpression(
O)||!oe.default.isIdentifier(O.expression)||!c(O.expression,k.expression)||!oe.default.isIdentifier(O.argumentExpression)||!c(O.argumentExpression,g.name)||!v||
!oe.default.isIfStatement(v)||v.elseStatement)return;let X=r(v.expression);if(!oe.default.isBinaryExpression(X)||X.operatorToken.kind!==oe.default.SyntaxKind.EqualsEqualsEqualsToken||
!oe.default.isIdentifier(X.left)||!oe.default.isIdentifier(X.right))return;let U=c(X.left,L.name)?X.right:c(X.right,L.name)?X.left:void 0;if(!U||c(U,L.name)||c(
U,g.name))return;let z=u.getSymbolAtLocation(U)?.valueDeclaration;if(!z||!(oe.default.isParameter(z)||oe.default.isVariableDeclaration(z)))return;let Q=v.thenStatement;
if(oe.default.isBlock(Q)){if(Q.statements.length!==1)return;Q=Q.statements[0]}if(!oe.default.isReturnStatement(Q)||!Q.expression)return;let ae=r(Q.expression);if(!(!oe.default.
isIdentifier(ae)||!c(ae,L.name)))return{collection:k.expression,input:U}}var Ne=require("./application.cjs");var Mo={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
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
eAreNoAvailableSteps":{},"uiFoundation.yearPicker.formattedYear":{year:["number"]}};var Vn=require("./i18n.cjs");function ys(f){function i(r,c,d){return r instanceof ne.TmplAstElement&&r.name===c&&!r.inputs.length&&!r.outputs.length&&!r.references.
length&&r.attributes.length===Object.keys(d).length&&Object.entries(d).every(([m,s])=>r.attributes.some(g=>g.name===m&&g.value===s))}if(!i(f,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||f.children.length!==
1)return!1;let u=f.children[0];return i(u,":svg:path",{d:"m6 9 6 6 6-6"})&&!u.children.length}var Wt=new Set(["node_modules",".git",".agents","dist","build","co\
verage","artifacts"]),Fs=new Set([".ts",".html",".css",".scss"]),Ce=Symbol("unknown"),_=(f,i)=>i===f||!B.default.relative(f,i).startsWith(".."+B.default.sep)&&B.default.
relative(f,i)!==".."&&!B.default.isAbsolute(B.default.relative(f,i)),Kt=(f,i)=>B.default.relative(f,i).split(B.default.sep).join("/");function Qe(f,i,u,r,c,d){let m=f.
text.slice(0,Math.max(0,f.offset)),s=m.split(`
`).length,g=m.length-m.lastIndexOf(`
`);return{file:f.file,line:s,column:g,rule:i,severity:u,message:r,suggestion:c,source:d??f.text.slice(f.offset).split(`
`)[0]??""}}var Tt=new WeakSet,Uo=new WeakMap,pi=new WeakMap;function zo(f){if(!f.dynamic&&f.values.length===1)return f.values[0];let i=f.dynamic?[...f.values,Ce]:
f.values;return i.length?(Tt.add(i),Uo.set(i,f),i):Ce}function Ut(f){return f===Ce?{values:[],dynamic:!0}:Array.isArray(f)&&Tt.has(f)?Uo.get(f)??{values:Ie(f).filter(
i=>i!==Ce),dynamic:f.includes(Ce)}:{values:[f],dynamic:!1}}function it(f){return f===Ce?!0:Array.isArray(f)&&Tt.has(f)?f.some(it):!!f}var Ge=f=>({values:f.flatMap(
i=>i.values),dynamic:f.some(i=>i.dynamic),fragments:f.some(i=>i.fragments),completeValues:f.flatMap(Xe)});function Ie(f){return f.flatMap(i=>Array.isArray(i)&&Tt.
has(i)?Ie(i):[i])}function Xe(f){return Ie(f.fragments?f.completeValues??[]:f.values)}function Dn(f,i,u){let r=Ie(f.values).filter(g=>g!==Ce),c=g=>u==="&&"?!!g:
u==="||"?!g:g==null,d=r.filter(g=>!c(g)),m=f.dynamic||r.some(c),s=Ge([{...f,values:d,completeValues:Xe(f).filter(g=>!c(g))},...m?[i()]:[]]);return{...s,dynamic:f.
dynamic||s.dynamic}}function fi(f,i,u){let r=Ie(f.values).filter(d=>d!==Ce);return Ge([...f.dynamic||r.some(d=>!!d)?[i()]:[],...f.dynamic||r.some(d=>!d)?[u()]:[]])}
function ot(f){return f==null||["string","number","boolean"].includes(typeof f)}function mi(f,i){let u=[],r=!1;for(let m of Ie(f.values))for(let s of Ie(i.values)){
if(!ot(m)||!ot(s)){r=!0;continue}let g=typeof m=="string"||typeof s=="string"?String(m)+String(s):Number(m)+Number(s);typeof g=="number"&&!Number.isFinite(g)?r=
!0:u.push(g)}let c=f.dynamic||i.dynamic||r||!u.length||u.length>128,d=[];for(let m of Xe(f))for(let s of Xe(i))if(ot(m)&&ot(s)){let g=typeof m=="string"||typeof s==
"string"?String(m)+String(s):Number(m)+Number(s);(typeof g!="number"||Number.isFinite(g))&&d.push(g)}return c&&u.push(...f.values,...i.values),{values:u.slice(0,
128),dynamic:c,fragments:c,completeValues:d.slice(0,128)}}function Oo(f){return e.default.isBinaryExpression(f)&&f.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&
f.operatorToken.kind<=e.default.SyntaxKind.LastAssignment}function bs(f){return(e.default.isPrefixUnaryExpression(f)||e.default.isPostfixUnaryExpression(f))&&(f.
operator===e.default.SyntaxKind.PlusPlusToken||f.operator===e.default.SyntaxKind.MinusMinusToken)}function pe(f){if(f&&(e.default.isIdentifier(f)||e.default.isStringLiteralLike(
f)||e.default.isNumericLiteral(f)))return f.text}function _e(f,i,u=new Set){if(u.has(f))return;if(u=new Set(u).add(f),e.default.isStringLiteralLike(f)||e.default.
isNumericLiteral(f))return f.text;if(e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f)||e.default.isNonNullExpression(f)||e.default.isSatisfiesExpression(
f))return _e(f.expression,i,u);if(e.default.isBinaryExpression(f)&&f.operatorToken.kind===e.default.SyntaxKind.PlusToken){let d=_e(f.left,i,u),m=_e(f.right,i,u);
return d!==void 0&&m!==void 0?d+m:void 0}let r=i?.getSymbolAtLocation(f);r&&r.flags&e.default.SymbolFlags.Alias&&(r=i?.getAliasedSymbol(r));let c=r?.valueDeclaration;
return c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer?_e(c.initializer,
i,u):void 0}function ge(f,i){if(e.default.isPropertyAccessExpression(f))return{receiver:f.expression,name:f.name.text};if(e.default.isElementAccessExpression(f))
return{receiver:f.expression,name:f.argumentExpression?_e(f.argumentExpression,i):void 0}}function Et(f){return e.default.canHaveDecorators(f)?e.default.getDecorators(
f)??[]:[]}function qo(f,i){for(let u of i.statements){if(!e.default.isImportDeclaration(u)||!e.default.isStringLiteral(u.moduleSpecifier))continue;let r=u.importClause?.
namedBindings;if(r&&e.default.isNamedImports(r)&&e.default.isIdentifier(f)){let c=r.elements.find(d=>d.name.text===f.text);if(c)return{module:u.moduleSpecifier.
text,export:c.propertyName?.text??c.name.text}}if(r&&e.default.isNamespaceImport(r)&&e.default.isPropertyAccessExpression(f)&&e.default.isIdentifier(f.expression)&&
r.name.text===f.expression.text)return{module:u.moduleSpecifier.text,export:f.name.text}}}function Ue(f,i,u){let r=qo(f,i),c=r?.module==="@angular/core"?r.export:
void 0;if(c&&u){let d=e.default.isPropertyAccessExpression(f)?f.expression:f;u.getSymbolAtLocation(d)?.declarations?.some(s=>e.default.isImportSpecifier(s)||e.default.
isNamespaceImport(s)||e.default.isImportClause(s))||(c=void 0)}if(!c&&u){let d=u.getSymbolAtLocation(e.default.isPropertyAccessExpression(f)?f.name:f),m=new Set;
for(;d&&!m.has(d)&&m.size<32;){if(m.add(d),d.declarations?.some(s=>s.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){c=
d.name;break}for(let s of d.declarations??[]){let g=e.default.isImportSpecifier(s)?s.parent.parent.parent:e.default.isExportSpecifier(s)?s.parent.parent:void 0;
g&&(e.default.isImportDeclaration(g)||e.default.isExportDeclaration(g))&&g.moduleSpecifier&&e.default.isStringLiteral(g.moduleSpecifier)&&g.moduleSpecifier.text===
"@angular/core"&&(e.default.isImportSpecifier(s)||e.default.isExportSpecifier(s))&&(c=s.propertyName?.text??s.name.text)}if(c||!(d.flags&e.default.SymbolFlags.Alias))
break;d=u.getImmediateAliasedSymbol(d)}}return c}function $o(f,i,u){let r=Ue(f,i,u);if(r==="Component")return"component";if(r==="Directive")return"directive"}var jo=new WeakMap,
Bo=new Map([[ne.ASTWithSource,"ASTWithSource"],[ne.LiteralPrimitive,"LiteralPrimitive"],[ne.LiteralArray,"LiteralArray"],[ne.LiteralMap,"LiteralMap"],[ne.Conditional,
"Conditional"],[ne.Binary,"Binary"],[ne.PropertyRead,"PropertyRead"],[ne.Call,"Call"],[ne.Interpolation,"Interpolation"],[ne.PrefixNot,"PrefixNot"]]);function zt(f){
let i=jo.get(f);if(i)return i;i=[];function u(r){e.default.isClassDeclaration(r)&&i.push(r),e.default.forEachChild(r,u)}return u(f),jo.set(f,i),i}function ct(f,i){
for(let u of Et(f)){if(!e.default.isCallExpression(u.expression))continue;let r=$o(u.expression.expression,f.getSourceFile(),i);if(r&&u.expression.arguments[0])
return{kind:r,expression:u.expression.arguments[0]}}}var In=class f{constructor(i,u=[],r=new Map,c=new Map,d=[],m=new Map){this.checker=i;this.libraries=u;this.
bindings=r;this.ranges=c;this.sources=d;this.builtinIntegrity=m}checker;libraries;bindings;ranges;sources;builtinIntegrity;referenceCache=new WeakMap;referenceState={
indexed:new Set,bySymbol:new Map};computedOwnerEscapeCache=new WeakMap;ownerExposure={indexed:!1,owners:new Set};methodReplacementState={indexed:!1,writes:[],byMethod:new WeakMap};symbol(i){
return e.default.isIdentifier(i)&&e.default.isShorthandPropertyAssignment(i.parent)&&i.parent.name===i?this.checker?.getShorthandAssignmentValueSymbol(i.parent):
this.checker?.getSymbolAtLocation(e.default.isPropertyAccessExpression(i)?i.name:i)}computedValue(i,u=new Set){if(!i||!e.default.isCallExpression(i)||Ue(i.expression,
i.getSourceFile(),this.checker)!=="computed")return{values:[],dynamic:!0};let r=i.arguments[0];return!r||!e.default.isArrowFunction(r)||r.parameters.length?{values:[],
dynamic:!0}:e.default.isBlock(r.body)?this.blockValue(r.body,u):this.evaluate(r.body,u)}fork(){let i=new f(this.checker,this.libraries,new Map(this.bindings),new Map(
[...this.ranges].map(([u,r])=>[u,{...r}])),this.sources,this.builtinIntegrity);return i.referenceCache=this.referenceCache,i.referenceState=this.referenceState,
i.computedOwnerEscapeCache=this.computedOwnerEscapeCache,i.ownerExposure=this.ownerExposure,i.methodReplacementState=this.methodReplacementState,i}unwrapped(i){
for(;e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(i)||e.default.isSatisfiesExpression(
i);)i=i.expression;return i}standard(i,u){let r=this.symbol(i);return r?.name===u&&!!r.declarations?.some(c=>this.libraries.some(d=>_(d,c.getSourceFile().fileName)))}ownInstanceFieldWrite(i){
if(!e.default.isPropertyAccessExpression(i)||i.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;let u=i;for(;u.parent&&!e.default.isClassDeclaration(
u.parent);)if(u=u.parent,e.default.isFunctionExpression(u)||e.default.isFunctionDeclaration(u))return!1;let r=u.parent;return!!r&&e.default.isClassDeclaration(r)&&
!r.heritageClauses?.length&&r.members.some(c=>e.default.isPropertyDeclaration(c)&&pe(c.name)===i.name.text)}unknownIntrinsicMember(i,u){if(!e.default.isElementAccessExpression(
i)||_e(i.argumentExpression,this.checker)!==void 0)return!1;let r=this.unwrapped(i.expression),c=8;for(;e.default.isIdentifier(r)&&c-- >0;){let g=this.symbol(r)?.
valueDeclaration;if(!g||!e.default.isVariableDeclaration(g)||!g.initializer)break;r=this.unwrapped(g.initializer)}let d=this.checker?.getTypeAtLocation(r);if(u===
"Array"?e.default.isArrayLiteralExpression(r)||!!d&&!!this.checker?.isArrayType(d):e.default.isRegularExpressionLiteral(r)||d?.getSymbol()?.name==="RegExp")return!0;
let s=i;for(;(e.default.isParenthesizedExpression(s.parent)||e.default.isAsExpression(s.parent)||e.default.isNonNullExpression(s.parent))&&s.parent.expression===
s;)s=s.parent;return!!d&&!!(d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&e.default.isCallExpression(s.parent)&&s.parent.arguments.includes(s)&&
!!ge(s.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(ge(s.parent.expression,this.checker).name??"")}builtinIntact(i){
let u=this.builtinIntegrity.get(i);if(u!==void 0)return u;let r=!0,c=d=>{if(!r||e.default.isTypeNode(d))return;e.default.isIdentifier(d)&&["Function","eval"].includes(
d.text)&&this.standard(d,d.text)&&(r=!1);let m=ge(d,this.checker);if(m?.name&&["constructor","eval","Function"].includes(m.name)&&(r=!1),e.default.isCallExpression(
d)){let s=ge(d.expression,this.checker);if(s?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(s.name)&&d.arguments[0]){let g=d.arguments[0],
k=8;for(;e.default.isIdentifier(g)&&k-- >0;){let b=this.symbol(g)?.valueDeclaration;if(!b||!e.default.isVariableDeclaration(b)||!b.initializer)break;g=this.unwrapped(
b.initializer)}this.unknownIntrinsicMember(g,i==="Array"?"Array":"RegExp")&&(r=!1)}}if(i==="Array"){let s=ge(d,this.checker),g=s?.name;if(g&&["includes","map","\
filter","some","every","find"].includes(g)&&this.written(this.accessUse(d))&&!this.ownInstanceFieldWrite(d)&&(r=!1),this.unknownIntrinsicMember(d,"Array")&&(r=!1),
g&&["constructor","__proto__","prototype"].includes(g)&&!(g==="prototype"&&s&&this.standard(s.receiver,"Object"))&&(r=!1),s&&this.standard(s.receiver,"Object")&&
(g===void 0||["getPrototypeOf","setPrototypeOf"].includes(g))&&(r=!1),g&&["getPrototypeOf","setPrototypeOf"].includes(g)&&(r=!1),e.default.isIdentifier(d)&&d.text===
"Object"&&this.standard(d,"Object")&&this.accessUse(d)===d&&(r=!1),e.default.isBindingElement(d)){let k=d.propertyName?e.default.isComputedPropertyName(d.propertyName)?
_e(d.propertyName.expression,this.checker):pe(d.propertyName):pe(d.name);(k===void 0?d.propertyName&&e.default.isComputedPropertyName(d.propertyName):["construc\
tor","prototype","__proto__"].includes(k))&&(r=!1)}if(e.default.isIdentifier(d)&&d.text==="Reflect"&&this.standard(d,"Reflect")&&(r=!1),e.default.isCallExpression(
d)){let k=ge(d.expression,this.checker);if(k?.name==="defineProperty"&&this.standard(k.receiver,"Object")&&d.arguments[1]){let b=_e(d.arguments[1],this.checker);
(b===void 0||["includes","map","filter","some","every","find"].includes(b))&&(r=!1)}}}if(e.default.isIdentifier(d)&&d.text===i&&this.standard(d,i)){let s=this.accessUse(
d),g=!!this.checker&&!!(this.checker.getTypeAtLocation(s).flags&(e.default.TypeFlags.NumberLike|e.default.TypeFlags.StringLike|e.default.TypeFlags.BooleanLike)),
k=e.default.isCallExpression(s.parent)&&s.parent.expression===s||e.default.isNewExpression(s.parent)&&s.parent.expression===s,b=e.default.isPropertyAccessExpression(
s)&&s.expression===d&&!!this.checker?.getTypeAtLocation(s).getCallSignatures().length,v=s.parent,L=i==="Number"&&s===d&&e.default.isCallExpression(v)&&v.arguments.
includes(s)&&e.default.isPropertyAccessExpression(v.expression)&&["map","filter","some","every","find"].includes(v.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(v.expression.expression))&&!!this.symbol(v.expression)?.declarations?.some(O=>this.libraries.some(X=>_(X,O.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(s)||!g&&!k&&!b&&!L)&&(r=!1)}e.default.forEachChild(d,c)};for(let d of this.sources)c(d);return this.builtinIntegrity.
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
0,L.max-L.min+1)},(U,z)=>L.min+z),X=this.bindings.get(v);this.bindings.set(v,{values:X&&!X.dynamic?X.values.filter(U=>O.includes(U)):O,dynamic:!1})}}}if(!u||!e.default.
isCallExpression(i))return;let g,k;if(e.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Array")&&i.arguments.
length===1){let b=this.evaluate(i.expression.expression,r);!b.dynamic&&b.values.every(v=>Array.isArray(v)&&!Tt.has(v)&&v.every(L=>typeof L=="string"||typeof L==
"number"))&&(g=i.arguments[0],k={values:b.values.flatMap(v=>v),dynamic:!1})}else if(this.hasOwnCall(i)){let b=this.evaluate(i.arguments[0],r),v=this.unwrapped(i.
arguments[1]),L=e.default.isIdentifier(v)?this.symbol(v)?.valueDeclaration:void 0,O=this.evaluate(v,r);(L&&this.ranges.get(L)?.string||!O.dynamic&&O.values.length>
0&&O.values.every(U=>typeof U=="string"))&&!b.dynamic&&b.values.every(U=>!!U&&typeof U=="object"&&!Array.isArray(U))&&(g=i.arguments[1],k={values:b.values.flatMap(
U=>Object.keys(U)),dynamic:!1})}if(g&&k){g=this.unwrapped(g);let b=e.default.isIdentifier(g)?this.symbol(g)?.valueDeclaration:void 0;if(b&&(e.default.isParameter(
b)||e.default.isVariableDeclaration(b))&&!this.references(b).some(v=>this.written(this.accessUse(v)))){let v=this.bindings.get(b);this.bindings.set(b,v&&!v.dynamic?
{values:v.values.filter(L=>k.values.includes(L)),dynamic:!1}:k)}}}blockValue(i,u){let r=[],c=256,d=(s,g)=>{let k=g;for(let b of s){let v=[];for(let L of k){if(--c<
0){r.push({values:[],dynamic:!0});continue}let O=L.evaluator,X=Ro(b,i,this.checker);if(X){let U=O.evaluate(X.collection,u),z=U.values.filter(se=>Array.isArray(se)&&
!Tt.has(se)),Q=z.flat().filter(ot),ae=!U.dynamic&&z.length===U.values.length&&z.length>0&&z.every(se=>se.length<=32&&se.every(ot)),ee=O.evaluate(X.input,u),ce=ee.
dynamic?Q:Q.filter(se=>Ie(ee.values).some(re=>se===re));r.push({values:ce,dynamic:!ae||L.uncertain}),v.push({...L,uncertain:L.uncertain||!ae});continue}if(e.default.
isReturnStatement(b)){let U=b.expression?O.evaluate(b.expression,u):{values:[void 0],dynamic:!1};r.push({...U,dynamic:U.dynamic||L.uncertain})}else if(!e.default.
isThrowStatement(b))if(e.default.isBlock(b))v.push(...d(b.statements,[L]));else if(e.default.isIfStatement(b)){let U=O.evaluate(b.expression,u),z=Ie(U.values).filter(
Q=>Q!==Ce);for(let Q of[!0,!1]){if(!U.dynamic&&!z.some(ce=>!!ce===Q))continue;let ae={evaluator:O.fork(),uncertain:L.uncertain};ae.evaluator.refine(b.expression,
Q,u);let ee=Q?b.thenStatement:b.elseStatement;v.push(...ee?d(e.default.isBlock(ee)?ee.statements:[ee],[ae]):[ae])}}else if(e.default.isVariableStatement(b)&&b.declarationList.
flags&e.default.NodeFlags.Const&&b.declarationList.declarations.every(U=>e.default.isIdentifier(U.name))){for(let U of b.declarationList.declarations)O.bindings.
set(U,O.declarationValue(U,u));v.push(L)}else{let U=z=>{e.default.isFunctionLike(z)||e.default.isClassDeclaration(z)||e.default.isClassExpression(z)||(e.default.
isReturnStatement(z)&&z.expression&&r.push({...O.evaluate(z.expression,u),dynamic:!0}),e.default.forEachChild(z,U))};U(b);for(let[z,Q]of O.bindings)O.bindings.set(
z,{...Q,dynamic:!0});v.push({evaluator:O,uncertain:!0})}}k=v}return k},m=d(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return m.length&&r.push({values:[
void 0],dynamic:m.some(s=>s.uncertain)}),r.length?Ge(r):{values:[],dynamic:!1}}argumentValue(i,u){let r=u.dynamic;for(let c of this.references(i)){let d=!1,m=c;
for(;m.parent&&m.parent!==i.parent;){if(m=m.parent,e.default.isTryStatement(m)||e.default.isFunctionLike(m)){d=!1;break}e.default.isThrowStatement(m)&&(d=!0)}if(!d&&
(this.written(this.accessUse(c))&&(r=!0),u.values.some(s=>!!s&&typeof s=="object"))){let s=c.parent;!(e.default.isPropertyAccessExpression(s)&&s.expression===c&&
["includes","join"].includes(s.name.text)&&e.default.isCallExpression(s.parent)&&s.parent.expression===s&&this.builtinIntact("Array")&&u.values.every(k=>Array.isArray(
k)&&k.every(b=>b===null||["string","number","boolean","undefined"].includes(typeof b))))&&this.objectReferenceUnsafe(c,u)&&(r=!0)}}return{...u,dynamic:r}}methodReplacementConstructor(i,u,r=new Set){
if(i=this.unwrapped(i),r.has(i)||r.size>8)return!1;r=new Set(r).add(i);let c=this.symbol(i);c&&c.flags&e.default.SymbolFlags.Alias&&(c=this.checker?.getAliasedSymbol(
c));let d=c?.valueDeclaration;return d===u?!this.references(u).some(m=>this.written(this.accessUse(m))):!!d&&e.default.isVariableDeclaration(d)&&e.default.isVariableDeclarationList(
d.parent)&&!!(d.parent.flags&e.default.NodeFlags.Const)&&!this.references(d).some(m=>this.written(m))&&!!d.initializer&&this.methodReplacementConstructor(d.initializer,
u,r)}methodReplacementReceiver(i,u,r=new Set){if(i=this.unwrapped(i),!this.checker||r.has(i)||r.size>8)return!1;if(r=new Set(r).add(i),e.default.isIdentifier(i)){
let s=this.symbol(i)?.valueDeclaration;if(s&&this.references(s).some(g=>this.written(g)))return!1;if(s&&e.default.isVariableDeclaration(s)&&e.default.isVariableDeclarationList(
s.parent)&&s.parent.flags&e.default.NodeFlags.Const&&s.initializer)return this.methodReplacementReceiver(s.initializer,u,r);if(!s||!e.default.isParameter(s))return!1}else{
if(e.default.isNewExpression(i))return e.default.isClassDeclaration(u.parent)&&this.methodReplacementConstructor(i.expression,u.parent);if(i.kind===e.default.SyntaxKind.
ThisKeyword){let s=i.parent;for(;s&&!e.default.isClassDeclaration(s)&&!e.default.isClassExpression(s);){if(e.default.isFunctionDeclaration(s)||e.default.isFunctionExpression(
s)||e.default.canHaveModifiers(s)&&e.default.getModifiers(s)?.some(g=>g.kind===e.default.SyntaxKind.StaticKeyword))return!1;s=s.parent}if(!s)return!1}else return!1}
let c=pe(u.name),d=this.checker.getTypeAtLocation(i);return!c||d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)||d.getConstructSignatures().length?
!1:this.checker.getPropertyOfType(d,c)?.valueDeclaration===u}methodReplacementCallable(i,u=new Set){if(i=this.unwrapped(i),u.has(i)||u.size>8)return;if(u=new Set(
u).add(i),e.default.isArrowFunction(i)||e.default.isFunctionExpression(i))return i;if(!e.default.isIdentifier(i))return;let r=this.symbol(i);r&&r.flags&e.default.
SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let c=r?.valueDeclaration;if(!(!c||c.getSourceFile().isDeclarationFile||this.references(c).some(d=>this.
written(d)))){if(e.default.isFunctionDeclaration(c))return c.body?c:void 0;if(e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&
c.parent.flags&e.default.NodeFlags.Const&&c.initializer){let d=m=>{for(let s=m.parent;s;s=s.parent){if(e.default.isPropertyDeclaration(s)&&!s.modifiers?.some(g=>g.
kind===e.default.SyntaxKind.StaticKeyword))return s;if(e.default.isFunctionLike(s)){if((e.default.isArrowFunction(s)||e.default.isFunctionExpression(s))&&e.default.
isExternalModule(s.getSourceFile())&&!s.asteriskToken&&!s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)){let g=s;for(;(e.default.isParenthesizedExpression(
g.parent)||e.default.isAsExpression(g.parent)||e.default.isTypeAssertionExpression(g.parent)||e.default.isNonNullExpression(g.parent)||e.default.isSatisfiesExpression(
g.parent))&&g.parent.expression===g;)g=g.parent;let k=e.default.isCallExpression(g.parent)&&g.parent.expression===g,b=!1;if(k&&e.default.isFunctionExpression(s)&&
!s.name){let v=L=>{e.default.isIdentifier(L)&&L.text==="arguments"&&(b=!0),b||e.default.forEachChild(L,v)};v(s)}if(k&&(!e.default.isFunctionExpression(s)||!s.name&&
!b))continue}return s}if(e.default.isSourceFile(s))return s}return m.getSourceFile()};return c.getSourceFile()===i.getSourceFile()&&i.getStart()<c.getEnd()&&d(c)===
d(i)?void 0:this.methodReplacementCallable(c.initializer,u)}}}methodReplacements(i){let u=this.methodReplacementState,r=u.byMethod.get(i);if(r)return r;if(!u.indexed){
u.indexed=!0;let m=s=>{if(!e.default.isTypeNode(s)){if(e.default.isBinaryExpression(s)&&s.operatorToken.kind===e.default.SyntaxKind.EqualsToken){let g=ge(this.unwrapped(
s.left),this.checker);g&&u.writes.push({...g,value:s.right})}if(e.default.isCallExpression(s)&&s.arguments.length===2){let g=ge(this.unwrapped(s.expression),this.
checker),k=this.unwrapped(s.arguments[1]);if(g?.name==="assign"&&this.standard(this.unwrapped(g.receiver),"Object")&&this.builtinIntact("Object")&&e.default.isObjectLiteralExpression(
k)&&k.properties.every(b=>(e.default.isPropertyAssignment(b)||e.default.isShorthandPropertyAssignment(b))&&pe(b.name)!==void 0)){let b=new Map;for(let v of k.properties)
e.default.isPropertyAssignment(v)&&pe(v.name)!=="__proto__"?b.set(pe(v.name),v.initializer):e.default.isShorthandPropertyAssignment(v)&&b.set(v.name.text,v.name);
for(let[v,L]of b)u.writes.push({receiver:s.arguments[0],name:v,value:L})}}e.default.forEachChild(s,m)}};for(let s of this.sources.length?this.sources:[i.getSourceFile()])
m(s)}let c=[],d=pe(i.name);for(let m of u.writes){if(!d||m.name!==d||!this.methodReplacementReceiver(m.receiver,i))continue;let s=this.methodReplacementCallable(
m.value);!s?.body||s.asteriskToken||s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||s.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||
g.initializer)||c.push(s)}return u.byMethod.set(i,c),c}methodValue(i,u,r=new Set){if(!i.body||r.has(i)||r.size>40||!e.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(k=>k.kind===e.default.SyntaxKind.ProtectedKeyword||k.kind===e.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(k=>k.kind===e.default.SyntaxKind.AsyncKeyword||
k.kind===e.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(k=>!e.default.isIdentifier(k.name)||k.dotDotDotToken||k.initializer))return{values:[],
dynamic:!0};let c=this.methodReplacements(i),d=c.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(k=>this.written(this.accessUse(k))),m=this.
fork();for(let[k,b]of this.runtimeParameters(i).entries())m.bindings.set(b,this.argumentValue(b,u[k]??{values:[],dynamic:!0}));let s=new Set(r).add(i),g=Ge([m.blockValue(
i.body,s),...c.map(k=>{if(!k.body)return{values:[],dynamic:!0};let b=this.fork();for(let[L,O]of this.runtimeParameters(k).entries())b.bindings.set(O,this.argumentValue(
O,u[L]??{values:[],dynamic:!0}));let v=new Set(s).add(k);return e.default.isBlock(k.body)?b.blockValue(k.body,v):b.evaluate(k.body,v)})]);return d?{...g,dynamic:!0,
classDomain:void 0}:g}runtimeParameters(i){return i.parameters.filter(u=>!e.default.isIdentifier(u.name)||u.name.text!=="this")}functionValue(i,u){let r=this.symbol(
i.expression);r&&r.flags&e.default.SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let c=r?.valueDeclaration;if(c&&e.default.isMethodDeclaration(c))return this.
methodValue(c,i.arguments.map(g=>this.evaluate(g,u)),u);let d=c&&e.default.isFunctionDeclaration(c)?c:c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(
c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer&&e.default.isArrowFunction(c.initializer)?c.initializer:void 0;if(!d?.body||d.getSourceFile().
isDeclarationFile||!c||u.has(d)||u.size>40||d.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||e.default.isFunctionDeclaration(d)&&d.asteriskToken||
d.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||g.initializer)||this.references(c).some(g=>this.written(this.accessUse(g))))return;let m=this.
fork();for(let[g,k]of this.runtimeParameters(d).entries()){let b=this.evaluate(i.arguments[g],u);m.bindings.set(k,this.argumentValue(k,b))}let s=new Set(u).add(
d);return e.default.isBlock(d.body)?m.blockValue(d.body,s):m.evaluate(d.body,s)}exported(i){if(!e.default.isVariableDeclaration(i)||!e.default.isVariableDeclarationList(
i.parent)||!e.default.isVariableStatement(i.parent.parent))return!1;let u=i.parent.parent,r=u.parent;if(!e.default.isSourceFile(r))return!1;if(u.modifiers?.some(
m=>m.kind===e.default.SyntaxKind.ExportKeyword))return!0;let c=i.name,d=c&&this.checker?.getSymbolAtLocation(c);return!!d&&r.statements.some(m=>e.default.isExportDeclaration(
m)&&m.exportClause&&e.default.isNamedExports(m.exportClause)&&m.exportClause.elements.some(s=>this.checker?.getExportSpecifierLocalTargetSymbol(s)===d))}inputOwned(i){
if(Et(i).some(s=>Ue(e.default.isCallExpression(s.expression)?s.expression.expression:s.expression,i.getSourceFile(),this.checker)==="Input"))return!0;if(!e.default.
isClassDeclaration(i.parent))return!1;let u=ct(i.parent,this.checker),r=u&&tt(u.expression,this)?.get("inputs");if(!r)return!1;let c=this.evaluate(r),d=pe(i.name),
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
g=>!g||typeof g!="object"||Object.values(g).some(k=>k!==null&&typeof k=="object")))return!0;c=c.flatMap(g=>Object.values(g)),d=m;continue}c=c.flatMap(g=>g&&typeof g==
"object"?[g[s]??Ce]:[Ce])}d=m}return c.some(m=>m===Ce||!!m&&typeof m=="object")}closedComputedBody(i){if(!i.modifiers?.some(c=>c.kind===e.default.SyntaxKind.ReadonlyKeyword)||
i.modifiers.some(c=>c.kind===e.default.SyntaxKind.StaticKeyword)||this.inputOwned(i)||e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(i.parent)||
this.references(i).some(c=>this.written(this.accessUse(c))))return;let u=i.initializer;if(!u||!e.default.isCallExpression(u)||Ue(u.expression,u.getSourceFile(),
this.checker)!=="computed")return;let r=u.arguments[0];return r&&e.default.isArrowFunction(r)&&!r.parameters.length?r.body:void 0}computedMemberValue(i,u=new Set){
let r=this.closedComputedBody(i);return r?{...e.default.isBlock(r)?this.blockValue(r,u):this.evaluate(r,u),classDomain:r}:{values:[],dynamic:!0}}computedCallBody(i){
let u=this.symbol(i.expression)?.valueDeclaration;return u&&e.default.isPropertyDeclaration(u)?this.closedComputedBody(u):void 0}trustedInputRead(i){if(!e.default.
isCallExpression(i)||i.arguments.length||!e.default.isPropertyAccessExpression(i.expression)||i.expression.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;
let u=this.symbol(i.expression)?.valueDeclaration;if(!u||!e.default.isPropertyDeclaration(u)||!u.modifiers?.some(c=>c.kind===e.default.SyntaxKind.ReadonlyKeyword)||
u.modifiers.some(c=>c.kind===e.default.SyntaxKind.StaticKeyword)||!e.default.isClassDeclaration(u.parent)||this.computedOwnerEscaped(u.parent)||this.references(
u).some(c=>this.written(this.accessUse(c))))return!1;let r=u.initializer;return!!r&&e.default.isCallExpression(r)&&Ue(r.expression,r.getSourceFile(),this.checker)===
"input"}classGuardIntact(){if(!this.builtinIntact("RegExp"))return!1;let i=!0,u=r=>{if(!i||e.default.isTypeNode(r))return;let c=ge(r,this.checker);if(e.default.
isIdentifier(r)&&["Function","eval"].includes(r.text)&&this.standard(r,r.text)&&(i=!1),c?.name&&["getPrototypeOf","setPrototypeOf"].includes(c.name)&&(i=!1),this.
unknownIntrinsicMember(r,"RegExp")&&(i=!1),c?.name&&["constructor","__proto__","prototype"].includes(c.name)&&!(c.name==="prototype"&&this.standard(c.receiver,"\
Object"))&&(i=!1),c&&this.standard(c.receiver,"Object")&&(c.name===void 0||["getPrototypeOf","setPrototypeOf"].includes(c.name))&&(i=!1),e.default.isIdentifier(
r)&&r.text==="Object"&&this.standard(r,"Object")&&this.accessUse(r)===r&&(i=!1),e.default.isBindingElement(r)){let d=r.propertyName?e.default.isComputedPropertyName(
r.propertyName)?_e(r.propertyName.expression,this.checker):pe(r.propertyName):pe(r.name);(d===void 0?r.propertyName&&e.default.isComputedPropertyName(r.propertyName):
["constructor","prototype","__proto__"].includes(d))&&(i=!1)}if(e.default.isElementAccessExpression(r)&&this.standard(r.expression,"Object")&&(i=!1),e.default.isIdentifier(
r)&&r.text==="Reflect"&&this.standard(r,"Reflect")&&(i=!1),(e.default.isPropertyAccessExpression(r)&&["test","exec"].includes(r.name.text)&&this.written(r)||e.default.
isElementAccessExpression(r)&&r.argumentExpression&&(!e.default.isStringLiteralLike(r.argumentExpression)||["test","exec"].includes(r.argumentExpression.text))&&
this.written(r)&&/RegExp|prototype/.test(r.expression.getText()))&&(i=!1),e.default.isCallExpression(r)&&ge(r.expression,this.checker)){let d=ge(r.expression,this.
checker).name;if((d==="getPrototypeOf"||d==="setPrototypeOf")&&(i=!1),d==="defineProperty"){let m=this.evaluate(r.arguments[1]);(m.dynamic||m.values.some(s=>s===
"test"||s==="exec"))&&(i=!1)}if(d&&["defineProperties","assign"].includes(d))for(let m of r.arguments.slice(1))e.default.isObjectLiteralExpression(m)&&m.properties.
some(s=>["test","exec"].includes(pe(s.name)??""))&&(i=!1)}e.default.forEachChild(r,u)};for(let r of this.sources)u(r);return i}computedOwnerEscaped(i){if(i.heritageClauses?.
some(d=>d.token===e.default.SyntaxKind.ExtendsKeyword))return!0;if(!this.ownerExposure.indexed){this.ownerExposure.indexed=!0;let d=b=>{b&&b.flags&e.default.SymbolFlags.
Alias&&(b=this.checker?.getAliasedSymbol(b));let v=b?.valueDeclaration;v&&e.default.isClassDeclaration(v)&&this.ownerExposure.owners.add(v)},m=new Set,s=b=>{if(!(!b||
m.has(b))){if(m.add(b),b.isUnionOrIntersection()){for(let v of b.types)s(v);return}for(let v of b.aliasTypeArguments??[])s(v);if(b.flags&e.default.TypeFlags.Object&&
b.objectFlags&e.default.ObjectFlags.Reference)for(let v of this.checker?.getTypeArguments(b)??[])s(v);if(!b.getConstructSignatures().length&&(d(b.getSymbol()),b.
isClassOrInterface()))for(let v of b.getBaseTypes()??[])s(v)}},g=b=>{e.default.isTypeReferenceNode(b)&&d(this.checker?.getSymbolAtLocation(b.typeName)),e.default.
forEachChild(b,g)},k=b=>{if(e.default.isTypeNode(b)){g(b);return}if((e.default.isIdentifier(b)&&!(e.default.isPropertyAccessExpression(b.parent)&&b.parent.name===
b)||e.default.isPropertyAccessExpression(b))&&!e.default.isImportSpecifier(b.parent)&&!e.default.isImportClause(b.parent)&&!e.default.isExportSpecifier(b.parent)&&
!e.default.isExportAssignment(b.parent)){let v=this.symbol(b);v&&v.flags&e.default.SymbolFlags.Alias&&(v=this.checker?.getAliasedSymbol(v));let L=v?.valueDeclaration;
L&&e.default.isClassDeclaration(L)&&b!==L.name&&d(v)}e.default.isNewExpression(b)&&(d(this.symbol(this.unwrapped(b.expression))),s(this.checker?.getTypeAtLocation(
b))),(e.default.isAsExpression(b)||e.default.isTypeAssertionExpression(b))&&(s(this.checker?.getTypeAtLocation(b.expression)),s(this.checker?.getTypeAtLocation(
b))),(e.default.isParameter(b)||e.default.isPropertyDeclaration(b)||e.default.isVariableDeclaration(b)||e.default.isPropertyAccessExpression(b)||e.default.isElementAccessExpression(
b)||e.default.isCallExpression(b))&&s(this.checker?.getTypeAtLocation(b)),e.default.isClassDeclaration(b)&&b.heritageClauses?.some(v=>v.token===e.default.SyntaxKind.
ExtendsKeyword)&&s(this.checker?.getTypeAtLocation(b)),e.default.forEachChild(b,k)};for(let b of this.sources)k(b)}if(this.ownerExposure.owners.has(i))return!0;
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
g)),g){let k=this.referenceState.bySymbol.get(g)??[];k.push(s),this.referenceState.bySymbol.set(g,k)}}e.default.forEachChild(s,d)}};for(let s of this.sources.length?
this.sources:[i.getSourceFile()])this.referenceState.indexed.has(s)||(this.referenceState.indexed.add(s),d(s));let m=(c?this.referenceState.bySymbol.get(c)??[]:
[]).filter(s=>s!==r);return this.referenceCache.set(i,m),m}declarationValue(i,u=new Set){let r=this.evaluate(i.initializer,u),c=e.default.isVariableDeclaration(
i)?!(e.default.isVariableDeclarationList(i.parent)&&i.parent.flags&e.default.NodeFlags.Const):e.default.isPropertyDeclaration(i)?!i.modifiers?.some(m=>m.kind===
e.default.SyntaxKind.ReadonlyKeyword)||this.inputOwned(i):!1;e.default.isPropertyDeclaration(i)&&e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(
i.parent)&&(c=!0);let d=[];for(let m of this.references(i)){let s=m.parent;if(this.written(this.accessUse(m))&&(c=!0),e.default.isBinaryExpression(s)&&s.left===
m&&s.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&s.operatorToken.kind<=e.default.SyntaxKind.LastAssignment?(c=!0,s.operatorToken.kind===e.default.
SyntaxKind.EqualsToken&&d.push(this.evaluate(s.right,u))):(e.default.isPostfixUnaryExpression(s)||e.default.isPrefixUnaryExpression(s)&&[e.default.SyntaxKind.PlusPlusToken,
e.default.SyntaxKind.MinusMinusToken].includes(s.operator))&&(c=!0),r.values.some(g=>!!g&&typeof g=="object")){(this.exported(i)||e.default.isPropertyDeclaration(
i)&&!i.modifiers?.some(L=>L.kind===e.default.SyntaxKind.PrivateKeyword))&&(c=!0);let g=e.default.isShorthandPropertyAssignment(s)||e.default.isPropertyAssignment(
s)?s.parent:void 0,k=g&&e.default.isObjectLiteralExpression(g)&&e.default.isCallExpression(g.parent)&&$o(g.parent.expression,g.getSourceFile(),this.checker),b=e.default.
isCallExpression(s)&&this.hasOwnCall(s)&&s.arguments[0]===m,v=e.default.isSpreadAssignment(s)&&r.values.every(L=>!!L&&typeof L=="object"&&!Array.isArray(L)&&Object.
values(L).every(O=>O===null||typeof O!="object"));!k&&!v&&!b&&this.objectReferenceUnsafe(m,r)&&(c=!0)}}return{...Ge([r,...d]),dynamic:c||r.dynamic||d.some(m=>m.
dynamic)}}parameterValues(i,u){let r=i.parent,c=e.default.isArrowFunction(r)&&e.default.isVariableDeclaration(r.parent)&&e.default.isVariableDeclarationList(r.parent.
parent)&&r.parent.parent.flags&e.default.NodeFlags.Const?r.parent:e.default.isMethodDeclaration(r)&&r.modifiers?.some(b=>b.kind===e.default.SyntaxKind.PrivateKeyword)?
r:void 0;if(!c||this.exported(c)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let d=this.references(c),m=r.parameters.indexOf(i);if(!d.length)return{
values:[],dynamic:!0};let s=d.map(b=>e.default.isCallExpression(b.parent)&&b.parent.expression===b&&b.parent.arguments[m]?this.evaluate(b.parent.arguments[m],u):
{values:[],dynamic:!0}),g=Ge(s),k=this.references(i).some(b=>this.written(this.accessUse(b))||g.values.some(v=>!!v&&typeof v=="object")&&this.objectReferenceUnsafe(
b,g));return{...g,dynamic:g.dynamic||k}}mapKeys(i,u){let r=this.symbol(i)?.valueDeclaration;if(!r||!(e.default.isVariableDeclaration(r)||e.default.isPropertyDeclaration(
r))||!r.initializer||!e.default.isNewExpression(r.initializer))return{values:[],dynamic:!0};if(this.exported(r)||(e.default.isVariableDeclaration(r)?!(e.default.
isVariableDeclarationList(r.parent)&&r.parent.flags&e.default.NodeFlags.Const):!r.modifiers?.some(m=>m.kind===e.default.SyntaxKind.PrivateKeyword)))return{values:[],
dynamic:!0};let c=this.symbol(r.initializer.expression);if(c?.name!=="Map"||!c.declarations?.some(m=>this.libraries.some(s=>_(s,m.getSourceFile().fileName))))return{
values:[],dynamic:!0};if(r.initializer.arguments?.length)return{values:[],dynamic:!0};let d=[];for(let m of this.references(r)){let s=m.parent;if(!(e.default.isForOfStatement(
s)&&s.expression===m)){if(!e.default.isPropertyAccessExpression(s)||s.expression!==m||!e.default.isCallExpression(s.parent)||s.parent.expression!==s){d.push({values:[],
dynamic:!0});continue}s.name.text==="set"?(d.push(this.evaluate(s.parent.arguments[0],u)),e.default.isExpressionStatement(s.parent.parent)||d.push({values:[],dynamic:!0})):
["get","has","delete","clear","entries","keys","values"].includes(s.name.text)||d.push({values:[],dynamic:!0})}}return d.length?Ge(d):{values:[],dynamic:!0}}evaluate(i,u=new Set,r){
if(!i||u.has(i)||u.size>40)return{values:[],dynamic:!0};let c=r?.(i);if(c)return c;u=new Set(u).add(i);let d=m=>this.evaluate(m,u,r);if(e.default.isStringLiteralLike(
i)||e.default.isNumericLiteral(i))return{values:[e.default.isNumericLiteral(i)?Number(i.text):i.text],dynamic:!1};if(i.kind===e.default.SyntaxKind.TrueKeyword||
i.kind===e.default.SyntaxKind.FalseKeyword)return{values:[i.kind===e.default.SyntaxKind.TrueKeyword],dynamic:!1};if(i.kind===e.default.SyntaxKind.NullKeyword)return{
values:[null],dynamic:!1};if(e.default.isIdentifier(i)&&i.text==="undefined"&&this.checker&&!this.checker.getSymbolAtLocation(i)?.declarations?.length)return{values:[
void 0],dynamic:!1};if(e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(
i)||e.default.isSatisfiesExpression(i))return d(i.expression);if(e.default.isConditionalExpression(i))return fi(d(i.condition),()=>d(i.whenTrue),()=>d(i.whenFalse));
if(e.default.isPrefixUnaryExpression(i)){let m=d(i.operand);return i.operator===e.default.SyntaxKind.ExclamationToken?{values:Ie(m.values).filter(s=>s!==Ce).map(
s=>!s),dynamic:m.dynamic}:[e.default.SyntaxKind.PlusToken,e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.TildeToken].includes(i.operator)?{values:m.values.
filter(s=>typeof s=="number").map(s=>i.operator===e.default.SyntaxKind.MinusToken?-s:i.operator===e.default.SyntaxKind.TildeToken?~s:s),dynamic:m.dynamic||!m.values.
every(s=>typeof s=="number")}:{values:[],dynamic:!0}}if(e.default.isBinaryExpression(i)){let m=d(i.left);if(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken)
return Dn(m,()=>d(i.right),"||");if(i.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken)return Dn(m,()=>d(i.right),"??");if(i.operatorToken.kind===
e.default.SyntaxKind.AmpersandAmpersandToken)return Dn(m,()=>d(i.right),"&&");let s=d(i.right);if([e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.AsteriskToken,
e.default.SyntaxKind.SlashToken,e.default.SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let g=[],k=!1;for(let b of Ie(m.values))for(let v of Ie(s.values)){
if(!ot(b)||!ot(v)){k=!0;continue}let L=Number(b),O=Number(v),X=i.operatorToken.kind===e.default.SyntaxKind.MinusToken?L-O:i.operatorToken.kind===e.default.SyntaxKind.
AsteriskToken?L*O:i.operatorToken.kind===e.default.SyntaxKind.SlashToken?L/O:L%O;Number.isFinite(X)?g.push(X):k=!0}return{values:g.slice(0,128),dynamic:m.dynamic||
s.dynamic||k||!g.length||g.length>128}}if(i.operatorToken.kind===e.default.SyntaxKind.PlusToken)return mi(m,s)}if(e.default.isTemplateExpression(i)){let m={values:[
i.head.text],dynamic:!1};for(let s of i.templateSpans){let g=d(s.expression),k=[],b=!1;for(let L of m.values)for(let O of Ie(g.values))ot(O)?k.push(`${String(L)}${String(
O)}${s.literal.text}`):b=!0;g.dynamic&&k.push(...m.values,s.literal.text);let v=[];for(let L of Xe(m))for(let O of Xe(g))ot(O)&&v.push(`${String(L)}${String(O)}${s.
literal.text}`);m={values:k.slice(0,128),dynamic:m.dynamic||g.dynamic||b||k.length>128,fragments:m.dynamic||g.dynamic||b,completeValues:v.slice(0,128)}}return m}
if(e.default.isArrayLiteralExpression(i)){let m=i.elements.map(g=>e.default.isSpreadElement(g)?d(g.expression):d(g)),s=m.flatMap(g=>g.values);return pi.set(s,Ge(
m)),{values:[s],dynamic:m.some(g=>g.dynamic),fragments:m.some(g=>g.fragments)}}if(e.default.isObjectLiteralExpression(i)){let m={},s=!1,g=!1;for(let k of i.properties){
if(e.default.isSpreadAssignment(k)){let L=d(k.expression);s||=L.dynamic,g||=!!L.fragments;for(let O of L.values)O&&typeof O=="object"&&!Array.isArray(O)&&Object.
assign(m,O);continue}let b=pe(k.name);if(!b){s=!0;continue}let v=e.default.isPropertyAssignment(k)?d(k.initializer):e.default.isShorthandPropertyAssignment(k)?d(
k.name):{values:[],dynamic:!0};m[b]=zo(v),s||=v.dynamic,g||=!!v.fragments}return{values:[m],dynamic:s,fragments:g}}if(e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.expression.kind===e.default.SyntaxKind.ThisKeyword&&i.arguments.length===0){let m=this.symbol(i.expression)?.valueDeclaration;if(m&&
e.default.isPropertyDeclaration(m)&&m.modifiers?.some(s=>s.kind===e.default.SyntaxKind.ReadonlyKeyword)){let s=i.parent;for(;s&&!e.default.isClassDeclaration(s);)
s=s.parent;if(s===m.parent)return this.computedMemberValue(m,u)}}if(e.default.isCallExpression(i)){let m=this.functionValue(i,u);if(m)return m}if(e.default.isElementAccessExpression(
i)){let m=d(i.expression),s=d(i.argumentExpression),g=[];for(let k of m.values)for(let b of s.values)k&&typeof k=="object"&&(typeof b=="string"||typeof b=="numb\
er")&&g.push(Object.hasOwn(k,b)?k[String(b)]:Ce);return{values:Ie(g).filter(k=>k!==Ce),dynamic:m.dynamic||s.dynamic||!g.length||g.includes(Ce)}}if(e.default.isPropertyAccessExpression(
i)){let m=d(i.expression),s=[];for(let g of m.values)g&&typeof g=="object"&&!Array.isArray(g)&&g[i.name.text]!==void 0&&s.push(g[i.name.text]);if(s.length)return{
values:s,dynamic:m.dynamic||s.includes(Ce)}}if(e.default.isIdentifier(i)||e.default.isPropertyAccessExpression(i)){let m=this.symbol(i);if(m&&m.flags&e.default.
SymbolFlags.Alias)try{m=this.checker.getAliasedSymbol(m)}catch{return{values:[],dynamic:!0}}let s=m?.valueDeclaration??m?.declarations?.[0];if(s&&this.bindings.
has(s)){let g=this.bindings.get(s),k=this.references(s).flatMap(b=>e.default.isBinaryExpression(b.parent)&&b.parent.left===b&&b.parent.operatorToken.kind===e.default.
SyntaxKind.EqualsToken?[d(b.parent.right)]:[]);return k.length?{...Ge([g,...k]),dynamic:!0}:g}if(s&&e.default.isParameter(s))return this.parameterValues(s,u);if(s&&
e.default.isBindingElement(s)&&e.default.isArrayBindingPattern(s.parent)&&s.parent.elements[0]===s&&e.default.isVariableDeclaration(s.parent.parent)){let g=s.parent.
parent.parent;if(e.default.isVariableDeclarationList(g)&&e.default.isForOfStatement(g.parent))return this.mapKeys(g.parent.expression,u)}if(s&&e.default.isVariableDeclaration(
s)&&!s.initializer&&e.default.isVariableDeclarationList(s.parent)&&e.default.isForOfStatement(s.parent.parent)){let g=d(s.parent.parent.expression);return{values:g.
values.flatMap(k=>Array.isArray(k)?k:[]),dynamic:!(s.parent.flags&e.default.NodeFlags.Const)||g.dynamic||g.values.some(k=>!Array.isArray(k))}}if(s&&(e.default.isVariableDeclaration(
s)||e.default.isPropertyDeclaration(s)||e.default.isPropertyAssignment(s)))return this.declarationValue(s,u);if(!this.checker&&e.default.isIdentifier(i)){for(let g of i.
getSourceFile().statements)if(e.default.isVariableStatement(g)){for(let k of g.declarationList.declarations)if(e.default.isIdentifier(k.name)&&k.name.text===i.text)
return d(k.initializer)}}}return{values:[],dynamic:!0}}};function Nn(f){for(;e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f);)f=f.expression;
return f}function tt(f,i,u=new Set){if(f=Nn(f),u.has(f)||u.size>40)return;if(u=new Set(u).add(f),!e.default.isObjectLiteralExpression(f)){let c=i.checker?.getSymbolAtLocation(
f);c?.flags&&c.flags&e.default.SymbolFlags.Alias&&(c=i.checker?.getAliasedSymbol(c));let d=c?.valueDeclaration;return d&&e.default.isVariableDeclaration(d)&&d.initializer&&
d.initializer!==f?tt(d.initializer,i,u):void 0}let r=new Map;for(let c of f.properties)if(e.default.isPropertyAssignment(c)){let d=pe(c.name);d&&r.set(d,c.initializer)}else
e.default.isShorthandPropertyAssignment(c)&&r.set(c.name.text,c.name);return r}function Te(f){return f.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
Te({values:i,dynamic:!1}):[])}var Wo=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function vs(f){let i=[],u=new In;for(let[r,c]of f){if(!r.endsWith(".ts"))continue;let d=e.default.createSourceFile(r,c,e.default.ScriptTarget.Latest,!0);for(let m of zt(
d)){let s=ct(m);if(!s)continue;let g=tt(s.expression,u),k=Te(u.evaluate(g?.get("selector")))[0];k&&i.push({file:r,name:m.name?.text??"(anonymous)",selector:k,kind:s.
kind})}}return i.sort((r,c)=>r.file.localeCompare(c.file)||r.name.localeCompare(c.name))}async function Ss(f){let i=f.policy.checks;if(!i)return{status:"not_con\
figured",valid:!f.requireSourceChecks&&f.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let u=B.default.resolve(f.root),r=B.default.resolve(
u,f.config.output),c=new Map,d=[],m=[],s=0,g=new Set,k=t=>{let n=JSON.stringify([t.file,t.line,t.column,t.rule,t.source,t.message,t.severity]);g.has(n)||(g.add(
n),d.push(t))},b=new Map,v={policy:f.policy,emit:k,recordProperty(t,n){let a=b.get(t)??new Set;a.add(n),b.set(t,a)},checked:()=>{s++},utilities:await Eo()},L=(t,n,a=0)=>({
file:Kt(u,t),text:n,offset:a}),O=(t,n,a,o="",p=0,l="error",h)=>k(Qe(L(t,o,p),n,l,a,l==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",h));async function X(t){if(!_(u,t)){O(t,"source-error","Source path escapes the project root.");return}let n=B.default.
relative(u,t).split(B.default.sep),a=u;try{for(let o of n)if(a=B.default.join(a,o),(await xt.default.lstat(a)).isSymbolicLink()){O(t,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await xt.default.stat(t)).isFile()){O(t,"source-error","Expected a source file.");return}return await xt.default.
readFile(t,"utf8")}catch(o){O(t,"source-error",`Cannot read source: ${o.message}`);return}}let U=[];for(let t of i.i18n?.dictionaries??[]){let n=B.default.resolve(
u,t.file),a=await X(n);if(a!==void 0)try{U.push((0,Vn.readMessageDictionary)(a,t.complete))}catch(o){O(n,"source-error",`Cannot use message dictionary: ${o.message}`,
a)}}let z=i.i18n?(0,Vn.createMessageChecks)(i.i18n,U,{messages:new Map(Object.entries(Mo)),complete:!0}):void 0,Q=(t,n,a,o,p)=>(l,h,F,S,T,y,w=[],x={start:T,end:y})=>{
s++;let P=a.slice(x.start,x.end).trim(),C=(0,Ne.withBaselineSubject)(Qe(L(t,n,o(T)),l,h,F,S,P),"i18n",F,P);k(p?(0,Ne.withBaselineContext)(C,...p,...w):C)},ae=[],
ee=B.default.join(u,"angular.json"),ce,se=!1;try{await xt.default.lstat(ee),se=!0}catch(t){t.code!=="ENOENT"&&O(ee,"source-error",`Cannot inspect Angular worksp\
ace: ${t.message}`)}if(se){let t=await X(ee);if(t!==void 0)try{let n=(0,Ne.workspaceSourceRoots)(ee,t);n.length===1&&(ce=n[0].styles);for(let{name:a,sourceRoot:o}of n){
let p=B.default.resolve(u,o),l=!_(r,p)&&!B.default.relative(u,p).split(B.default.sep).some(F=>Wt.has(F));if(l&&i.source_roots.some(F=>_(B.default.resolve(u,F),p)))
continue;let h=i.excluded_projects?.find(F=>F.name===a);if(h)ae.push({name:a,source_root:o,reason:h.reason});else{let F=l&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";k(Qe(L(ee,t),"uncovered-project","warning",`Angular pro\
ject ${a} is outside the inspected source roots: ${o}.`,`${F} For an intentional exclusion, record ${JSON.stringify(a)} with a reason in checks.excluded_project\
s.`,a))}}}catch(n){O(ee,"parse-error",n.message,t)}}async function re(t){if(!_(u,t))return O(t,"source-error","Source root escapes the project root."),0;if(_(r,
t)||B.default.relative(u,t).split(B.default.sep).some(n=>Wt.has(n)))return 0;try{let n=await xt.default.lstat(t);if(n.isSymbolicLink())return O(t,"source-error",
"Symlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let p of(await xt.default.readdir(t)).sort())o+=await re(B.default.join(t,p));return o}
if(!n.isFile()||!Fs.has(B.default.extname(t)))return 0;let a=await X(t);return a===void 0?0:(c.set(t,a),1)}catch(n){return O(t,"source-error",`Cannot enumerate \
source: ${n.message}`),0}}for(let t of i.source_roots){let n=B.default.resolve(u,t);await re(n)||O(n,"source-error","Configured source root contains no inspecta\
ble source files.")}let fe=[],de=[];function G(t){let n=u;for(let a of B.default.relative(u,t).split(B.default.sep)){n=B.default.join(n,a);try{if(Oe.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let te=i.local_component_roots===void 0?[u]:[];for(let t of i.local_component_roots??[]){let n=B.default.resolve(
u,t);if(!_(u,n)||_(r,n)||G(n)||B.default.relative(u,n).split(B.default.sep).some(a=>Wt.has(a.toLowerCase()))){O(n,"source-error","Local component root must be a\
 project source directory without symlinks.");continue}try{if(Oe.default.statSync(n).isDirectory()){te.push(n);continue}}catch{}O(n,"source-error","Local compon\
ent root is not an accessible source directory.")}function he(t){return/\.d\.(?:ts|mts|cts)$/.test(t)||B.default.basename(t)==="package.json"}function be(t,n=!1){
let a=B.default.resolve(t);if(!n&&(he(a)||/\.(?:js|mjs|cjs)$/.test(a))){let o=[...fe,...he(a)?de:[]].find(p=>_(p,a));if(o)try{return _(Oe.default.realpathSync(o),
Oe.default.realpathSync(a))}catch{return!0}}return!(!_(u,a)||G(a)||!n&&_(B.default.join(u,"node_modules"),a))}function me(t,n=!1){let a=B.default.resolve(t);if(!be(
a,n)){O(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=Oe.default.readFileSync(
a,"utf8");return!n&&_(u,a)&&!_(B.default.join(u,"node_modules"),a)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(a)&&!he(a)&&kt(a,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&O(a,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function ve(t,n=!1){let a=B.default.resolve(t);if(!be(a,n))return(n||Oe.default.
existsSync(a))&&O(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return Oe.default.statSync(
a).isFile()}catch{return!1}}function Ae(t,n=!1){let a=B.default.resolve(t);if(!n&&[...fe,...de].some(o=>_(o,a)))try{return[...fe,...de].some(o=>_(Oe.default.realpathSync(
o),Oe.default.realpathSync(a)))&&Oe.default.statSync(a).isDirectory()}catch{return!1}if(!_(u,a)||G(a))return!1;try{return Oe.default.statSync(a).isDirectory()}catch{
return!1}}let Ee={useCaseSensitiveFileNames:e.default.sys.useCaseSensitiveFileNames,readFile:t=>me(t,!0),fileExists:t=>ve(t,!0),readDirectory:t=>(Ae(t,!0)||O(B.default.
resolve(t),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},st=new Set;function kt(t,n){if(st.has(t))return;st.
add(t);let a=e.default.createSourceFile(t,n,e.default.ScriptTarget.Latest,!0),o=l=>{(l.startsWith(".")||B.default.isAbsolute(l))&&!be(B.default.resolve(B.default.
dirname(t),l))&&O(t,"source-error",`Imported application source is outside the project or symlinked: ${l}`)};function p(l){(e.default.isImportDeclaration(l)||e.default.
isExportDeclaration(l))&&l.moduleSpecifier&&e.default.isStringLiteralLike(l.moduleSpecifier)&&o(l.moduleSpecifier.text),e.default.isImportTypeNode(l)&&e.default.
isLiteralTypeNode(l.argument)&&e.default.isStringLiteralLike(l.argument.literal)&&o(l.argument.literal.text),e.default.isCallExpression(l)&&l.expression.kind===
e.default.SyntaxKind.ImportKeyword&&l.arguments[0]&&e.default.isStringLiteralLike(l.arguments[0])&&o(l.arguments[0].text),e.default.forEachChild(l,p)}p(a);for(let l of a.
referencedFiles)o(l.fileName.startsWith(".")?l.fileName:"./"+l.fileName)}for(let[t,n]of c)t.endsWith(".ts")&&kt(t,n);let Se={target:e.default.ScriptTarget.Latest,
module:e.default.ModuleKind.ESNext,moduleResolution:e.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let t=B.default.
resolve(u,i.tsconfig),n=await X(t);if(n!==void 0){let a=e.default.parseConfigFileTextToJson(t,n);if(a.error)O(t,"parse-error",e.default.flattenDiagnosticMessageText(
a.error.messageText,`
`),n);else{let o=e.default.parseJsonConfigFileContent(a.config,Ee,B.default.dirname(t));Se=o.options;for(let p of o.errors)p.code!==18003&&O(t,"parse-error",e.default.
flattenDiagnosticMessageText(p.messageText,`
`),n)}}}let Ve=e.default.createCompilerHost(Se),Le=t=>Ve.getCanonicalFileName(B.default.normalize(t)),ze=new Set([...c.keys()].map(Le)),We=t=>ze.has(Le(t)),qe=e.default.
getDefaultLibFilePath(Se),Pe,et=B.default.join(u,"node_modules");try{Oe.default.statSync(et).isDirectory()&&fe.push(et,Oe.default.realpathSync(et))}catch{}if(Oe.default.
existsSync(qe)&&(Pe=B.default.dirname(qe)),Pe&&_(u,Pe)&&!_(et,Pe)&&G(Pe)&&(O(Pe,"source-error","Packaged TypeScript library roots cannot traverse a source symli\
nk."),Pe=void 0),Pe){try{de.push(Pe,Oe.default.realpathSync(Pe))}catch{}Ve.getDefaultLibFileName=t=>B.default.join(Pe,B.default.basename(e.default.getDefaultLibFilePath(
t))),Ve.getDefaultLibLocation=()=>Pe}else!Se.noLib&&[...c.keys()].some(t=>t.endsWith(".ts"))&&O([...c.keys()].find(t=>t.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let Ct=t=>{let n=B.default.resolve(t);return _(u,n)&&!_(et,n)&&!G(
n)?!0:[...fe,...de].some(a=>_(a,n))&&(Ae(n)||ve(n))},Rn=[...Se.typeRoots??[],...Se.rootDirs??[],...Se.baseUrl?[Se.baseUrl]:[]],qt=Se.baseUrl??(typeof Se.pathsBasePath==
"string"?Se.pathsBasePath:i.tsconfig?B.default.dirname(B.default.resolve(u,i.tsconfig)):u);for(let t of Object.values(Se.paths??{}))for(let n of t)Rn.push(B.default.
resolve(qt,n.split("*")[0]||"."));for(let t of Rn)Ct(t)||O(B.default.resolve(t),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(Ve.readFile=t=>me(t),Ve.fileExists=t=>ve(t),Ve.directoryExists=t=>Ae(t),Ve.realpath=t=>_(u,t)&&!_(et,t)?t:be(t)?(()=>{
try{return Oe.default.realpathSync(t)}catch{return t}})():t,Ve.getDirectories=t=>Ae(t)?Oe.default.readdirSync(t,{withFileTypes:!0}).filter(n=>Ae(B.default.join(
t,n.name))).map(n=>n.name):[],Ve.readDirectory=()=>[],Ve.getCurrentDirectory=()=>u,Pe)for(let t of Se.lib??[])ve(B.default.join(Pe,t))||O(B.default.join(Pe,t),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let ke=e.default.createProgram([...c.keys()].filter(
t=>t.endsWith(".ts")),Se,Ve),V=ke.getTypeChecker(),j=new In(V,de,void 0,void 0,ke.getSourceFiles().filter(t=>!t.isDeclarationFile&&!_(et,t.fileName))),mt=B.default.
join(r,"angular"),gi=t=>t.text.startsWith(".")&&_(mt,B.default.resolve(B.default.dirname(t.getSourceFile().fileName),t.text))||(V.getSymbolAtLocation(t)?.declarations?.
some(n=>_(mt,B.default.resolve(n.getSourceFile().fileName)))??!1),hi=e.default.createModuleResolutionCache(u,Ve.getCanonicalFileName,Se);function yi(t,n,a){return e.default.
resolveModuleName(t,n.fileName,Se,Ve,hi,void 0,e.default.getModeForUsageLocation(n,a,Se)).resolvedModule}let Ho=Vo({angularOutput:mt,config:f.config,compilerHost:Ve,
compilerOptions:Se,resolutionCache:hi,checker:V,fileKey:Le,within:_,resolveModule:yi,projectPath:t=>Kt(u,t),reviewValueImport(t,n,a){/^(motion|motion-dom|framer-motion|animejs|ola|shifty|tweenjs)(?:\/|$)/.
test(n.text)&&(a&&!a.isExternalLibraryImport||(s++,k(Qe(L(t.fileName,t.text,n.getStart(t)),"unresolved","warning",`Review the direct motion engine reference to \
'${n.text}'. Angular component approvals do not cover this API.`,"Prefer the generated motion entry. Check dependency approval and reduced motion for specialist\
 integrations.",n.getText(t)))))},warn(t,n,a,o){k(Qe(L(t.fileName,t.text,n.getStart(t)),"generated-internal-import","warning",a,o,n.getText(t)))}});for(let t of ke.
getSourceFiles())We(t.fileName)&&Ho(t);function Fi(t){let n=j.evaluate(t.right);return[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.
SyntaxKind.AmpersandAmpersandEqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken].includes(t.operatorToken.kind)?n:t.operatorToken.kind===e.default.SyntaxKind.
PlusEqualsToken?mi({values:[],dynamic:!0},n):{values:[],dynamic:!0}}function bi(t){if(Oo(t)){let n;return{target:t.left,value:()=>n??=Fi(t)}}if(bs(t))return{target:t.
operand,value:()=>({values:[],dynamic:!0})}}function vi(t,n){let a=pe(n.name),o=t.arguments.length?j.evaluate(t.arguments[0]):{values:a===void 0?[]:[a],dynamic:a===
void 0},p=Ie(o.values);return{values:p.filter(l=>typeof l=="string").map(l=>/^attr\.(style|class|id)$/.exec(l)?.[1]??l),dynamic:o.dynamic||p.some(l=>typeof l!="\
string")}}for(let t of ke.getSyntacticDiagnostics())t.file&&We(t.file.fileName)&&O(t.file.fileName,"parse-error",e.default.flattenDiagnosticMessageText(t.messageText,
`
`),t.file.text,t.start??0);let $t=[],gt=t=>fe.some(n=>_(n,t))||_(u,t)&&B.default.relative(u,t).split(B.default.sep).includes("node_modules"),Si={...Se,paths:void 0,
baseUrl:void 0},Go=e.default.createModuleResolutionCache(u,Ve.getCanonicalFileName,Si),Mn=new Map,Ht=t=>t&&t.flags&e.default.SymbolFlags.Alias?V.getAliasedSymbol(
t):t;function _o(t,n){let a=Mn.get(t);if(a!==void 0)return a;if(Mn.set(t,!1),t.text.startsWith(".")||B.default.isAbsolute(t.text)||!n.declarations?.some(S=>e.default.
isSourceFile(S)&&gt(S.fileName)))return!1;let o=t.getSourceFile(),p=yi(t.text,o,t);if(!p||!gt(p.resolvedFileName))return!1;let l=Se.paths||Se.baseUrl?e.default.
resolveModuleName(t.text,o.fileName,Si,Ve,Go,void 0,ke.getModeForUsageLocation(o,t)).resolvedModule:p,h=l?.packageId?.name,F=!!l?.isExternalLibraryImport&&l.resolvedFileName===
p.resolvedFileName&&!!h&&(t.text===h||t.text.startsWith(h+"/"));return Mn.set(t,F),F}function At(t,n,a,o){if(!e.default.isStringLiteralLike(t)||o.has(t))return[];
let p=V.getSymbolAtLocation(t);if(!p||Ht(V.getExportsOfModule(p).find(T=>T.name===n))!==a)return[];if(_o(t,p))return[{surface:{specifier:t,module:p},export:n}];
let l=new Set(o).add(t),h=[],F=[],S=!1;for(let T of p.declarations??[])if(e.default.isSourceFile(T))for(let y of T.statements){if(n==="default"&&e.default.isExportAssignment(
y)&&!y.isExportEquals){S=!0,h.push(...wi(Nn(y.expression),a,l));continue}if(!(!e.default.isExportDeclaration(y)||y.isTypeOnly)&&(!y.exportClause&&y.moduleSpecifier&&
n!=="default"&&F.push(y.moduleSpecifier),!(!y.exportClause||!e.default.isNamedExports(y.exportClause))))for(let w of y.exportClause.elements)w.name.text===n&&(S=
!0,!w.isTypeOnly&&(y.moduleSpecifier?h.push(...At(y.moduleSpecifier,(w.propertyName??w.name).text,a,l)):h.push(...xi(V.getExportSpecifierLocalTargetSymbol(w),a,
l))))}return S?h:F.flatMap(T=>At(T,n,a,l))}function xi(t,n,a){let o=[];for(let p of t?.declarations??[])e.default.isImportSpecifier(p)&&!p.isTypeOnly&&!p.parent.
parent.isTypeOnly?o.push(...At(p.parent.parent.parent.moduleSpecifier,(p.propertyName??p.name).text,n,a)):e.default.isImportClause(p)&&!p.isTypeOnly&&o.push(...At(
p.parent.moduleSpecifier,"default",n,a));return o}function wi(t,n,a=new Set){let o=e.default.isPropertyAccessExpression(t)?t.expression:e.default.isQualifiedName(
t)?t.left:void 0;if(!o){let F=e.default.isIdentifier(t)?j.symbol(t):V.getSymbolAtLocation(t);return xi(F,n,a)}let p=e.default.isPropertyAccessExpression(t)?t.name.
text:t.right.text,l=V.getSymbolAtLocation(o),h=new Set;for(;l&&!h.has(l);){h.add(l);for(let F of l.declarations??[]){if(e.default.isNamespaceImport(F)&&!F.parent.
isTypeOnly)return At(F.parent.parent.moduleSpecifier,p,n,a);if(e.default.isNamespaceExport(F)&&F.parent.moduleSpecifier&&!F.parent.isTypeOnly)return At(F.parent.
moduleSpecifier,p,n,a)}l=l.flags&e.default.SymbolFlags.Alias?V.getImmediateAliasedSymbol(l):void 0}return[]}let Yo=t=>i.approved_components.some(n=>n.module===t.
module&&n.export===t.export),cn=new ne.DomElementSchemaRegistry;for(let t of ke.getSourceFiles())for(let n of zt(t)){let a=ct(n,V),o,p=a?.kind;if(a){let w=tt(a.
expression,j),x=w?.get("selector");o=Te(j.evaluate(x))[0],a.kind==="component"&&w&&(!x||o==="")&&(o=cn.getDefaultComponentElementName())}if(!o)for(let w of n.members){
if(!e.default.isPropertyDeclaration(w)||!w.type||!e.default.isTypeReferenceNode(w.type))continue;let x=pe(w.name);if(x!=="\u0275cmp"&&x!=="\u0275dir")continue;p=
x==="\u0275cmp"?"component":"directive";let P=w.type.typeArguments?.[1];P&&e.default.isLiteralTypeNode(P)&&e.default.isStringLiteral(P.literal)&&(o=P.literal.text)}
if(!o||!p)continue;let l=_(r,t.fileName)||f.policy.generated_components.some(w=>w.name===n.name?.text&&w.selector===o&&Le(t.fileName)===Le(B.default.resolve(u,w.
file))),h=gt(t.fileName)&&/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(t.fileName.replaceAll("\\","/")),F=!!a&&!t.isDeclarationFile&&!gt(t.fileName)&&
be(t.fileName)&&!B.default.relative(u,t.fileName).split(B.default.sep).some(w=>Wt.has(w.toLowerCase()))&&te.some(w=>_(w,t.fileName)),S=l?"generated":h?"angular":
F?"application":gt(t.fileName)?"external":"unknown",T=We(t.fileName)?"inside":F?"outside":"not-applicable",y=S==="application"&&T==="outside"?i.unchecked_local_components??
"error":S==="generated"||S==="angular"||S==="application"?"allow":"error";$t.push({file:t.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:p,node:n,ownership:S,
inspection:T,usage:y})}for(let t of f.policy.generated_components)$t.some(n=>n.ownership==="generated"&&Le(n.file)===Le(B.default.resolve(u,t.file))&&n.selector===
t.selector&&n.name===t.name)||$t.push({...t,ownership:"generated",inspection:"not-applicable",usage:"allow"});function Ei(t){return Et(t).some(n=>e.default.isCallExpression(
n.expression)&&Ue(n.expression.expression,t.getSourceFile(),V)==="Pipe")?!0:t.members.some(n=>{if(!e.default.isPropertyDeclaration(n)||pe(n.name)!=="\u0275pipe"||
!n.type||!e.default.isTypeReferenceNode(n.type))return!1;let a=n.type.typeName;if(e.default.isIdentifier(a))return Ue(a,t.getSourceFile(),V)==="\u0275\u0275PipeDeclaratio\
n";if(e.default.isQualifiedName(a)&&e.default.isIdentifier(a.left)){for(let o of t.getSourceFile().statements)if(e.default.isImportDeclaration(o)&&e.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&e.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===a.left.text&&a.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let Ti=new Map($t.filter(t=>t.node).map(t=>[t.node,t]));
function On(t){for(let n of Et(t)){let a=n.expression;if(e.default.isCallExpression(a)&&Ue(a.expression,t.getSourceFile(),V)==="NgModule")return a}}function ki(t){
if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t)||e.default.isNonNullExpression(t))return t.expression;
if(!e.default.isCallExpression(t)||t.arguments.length!==1||Ue(t.expression,t.getSourceFile(),V)!=="forwardRef")return;let n=Nn(t.arguments[0]);if(!e.default.isArrowFunction(
n)&&!e.default.isFunctionExpression(n))return;if(!e.default.isBlock(n.body))return n.body;let[a]=n.body.statements;if(n.body.statements.length===1&&e.default.isReturnStatement(
a))return a.expression}function Ci(t){if(t){if(e.default.isVariableDeclaration(t))return t.initializer;if(e.default.isExportAssignment(t)&&!t.isExportEquals)return t.
expression}}function at(t,n,a=new Set,o=[],p=!1){if(a.has(t)){p&&(n.incompleteModule=!0);return}let l=new Set(a).add(t);if(e.default.isArrayLiteralExpression(t)||
e.default.isTupleTypeNode(t)){for(let M of t.elements)at(e.default.isSpreadElement(M)?M.expression:M,n,l,o,p);return}let h=ki(t);if(h){at(h,n,l,o,p);return}if(p&&
e.default.isCallExpression(t)&&e.default.isPropertyAccessExpression(t.expression)){let M=t.expression.expression,R=Ht(V.getSymbolAtLocation(M)),q=V.getTypeAtLocation(
t).getProperty("ngModule"),Y=q&&V.getTypeOfSymbolAtLocation(q,t).getConstructSignatures();if(R&&Y?.length===1&&Y[0].getReturnType().getSymbol()===R){at(M,n,l,o,
p);return}}if(t.kind===e.default.SyntaxKind.NeverKeyword)return;let F=e.default.isTypeQueryNode(t)?t.exprName:e.default.isTypeReferenceNode(t)?t.typeName:t,S=Ht(
e.default.isIdentifier(F)||e.default.isPropertyAccessExpression(F)?j.symbol(F):V.getSymbolAtLocation(F)),T=S?.valueDeclaration??S?.declarations?.[0],y=Ci(T);if(y){
at(y,n,l,o,p);return}if(!S||!T||!e.default.isClassDeclaration(T)){p&&(n.incompleteModule=!0);return}let w=Ti.get(T),x=gt(T.getSourceFile().fileName)?wi(F,S):[];
if(w){let M=n.declarations.get(w)??[];for(let R of x)M.push({module:R.surface.specifier.text,export:R.export});for(let R of o)for(let q of V.getExportsOfModule(
R.module))Ht(q)===S&&M.push({module:R.specifier.text,export:q.name});n.declarations.set(w,M);return}let P=[...o,...x.map(M=>M.surface)];for(let M of T.members)if(e.default.
isPropertyDeclaration(M)&&pe(M.name)==="\u0275mod"&&M.type&&e.default.isTypeReferenceNode(M.type)){let R=M.type.typeArguments?.[3];R?at(R,n,l,P,p):p&&(n.incompleteModule=
!0);return}let C=On(T);if(C){let M=C.arguments[0];if(!M)return;let R=tt(M,j),q=R?.get("exports");q?at(q,n,l,P,!0):R||(n.incompleteModule=!0);return}p&&!Ei(T)&&(n.
incompleteModule=!0)}let Ai=()=>({declarations:new Map,incompleteModule:!1}),Li=new Map;for(let t of ke.getSourceFiles())if(!(t.isDeclarationFile||gt(t.fileName)))
for(let n of zt(t)){let a=On(n)?.arguments[0],o=a&&tt(a,j),p=o?.get("declarations");if(!p)continue;let l=Ai();at(p,l,void 0,void 0,!0);let h=[...l.declarations.
keys()],F=o?.get("imports");F&&at(F,l,void 0,void 0,!0);for(let S of h)S.node&&Li.set(S.node,l)}let Pi=new Map;function Di(t,n){let a=Pi.get(t);if(a)return a;let o=n?.
get("imports"),p=Li.get(t),l=p??Ai();o&&!p&&at(o,l);let h=Ti.get(t);!p&&h?.kind==="component"&&l.declarations.set(h,[]);let F=n?.get("standalone");return!p&&F&&
j.evaluate(F).values.includes(!1)&&(l.incompleteModule=!0),Pi.set(t,l),l}let Ni=new ne.SelectorMatcher,Ii=new Map;for(let t of $t)try{let n=ne.CssSelector.parse(
t.selector);Ni.addSelectables(n,t),t.node&&Ii.set(t.node,n)}catch{We(t.file)&&O(t.file,"parse-error",`Invalid Angular selector ${t.selector}.`)}let jn="Check th\
e template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function Vi(t,n,a=!1){let o=(0,ne.createCssSelectorFromNode)(
t),p=new Set,l=!1;return Ni.match(o,(h,F)=>{F.kind==="directive"&&F.ownership==="angular"&&h.element&&h.element===o.element&&n?.declarations.get(F)?.some(S=>/^@angular\/(core|common|forms|router)$/.
test(S.module))&&(l=!0),(n?.declarations.has(F)||!F.node||a&&(F.inspection==="inside"||F.ownership!=="application"))&&p.add(F)}),{matches:p,angularElement:l}}let dn=new Set,
Ri=new Set,nt=new Set,pn=new Map,Bn=new Map,Wn=new Set,Kn=new Set,Mi=new Map;function Re(t,n,a,o,p){O(t,"unresolved",o,n,a,"warning",p)}function De(t,n,a,o,p="",l=v,h=nt){
let F=new Set,S=new Set(Xe(t)),T=!!t.fragments,y={...l,separateLiteralValues:l.separateLiteralValues||!!(t.dynamic&&t.fragments),emit:x=>{let P=x;if(T){let M=/Concrete value (.+?) in /.
exec(x.message)?.[1]??"",R=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(M);(x.rule==="parse-error"||x.rule==="literal-token"&&!R||x.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(x.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(x.source)))&&(P={...x,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+x.message})}if(t.fragments){let M=x.source.slice(
x.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(x.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(M))){let q=a.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(x.source)?.[0]||n,Y=P.rule==="literal-token"?/Concrete value (.+?) in /.exec(P.message)?.[1]:void 0,
$=Y?`${q}:(dynamic expression; fixed ${Y})`:`${q}:(dynamic expression)`;P={...P,source:l===v?`${o.text.slice(o.offset).split(`
`)[0]} :: ${$}`:$}}}let C=`${P.file}:${P.line}:${P.column}:${P.rule}:${P.message}:${P.source}`;t.dynamic&&T&&P.rule==="unresolved"||F.has(C)||(F.add(C),l.emit(P))}};
for(let x of t.values)if(T=!!t.fragments&&!S.has(x),!(x===Ce||x===null||x===void 0||typeof x=="boolean")&&!(T&&typeof x=="string"&&Wo.test(x))){if(Array.isArray(
x)){T=!1,De(pi.get(x)??{values:x,dynamic:!1,fragments:t.fragments,completeValues:S.has(x)?x:void 0},n,a,o,p,y,h);continue}if(typeof x=="object"){T=!1;for(let[P,
C]of Object.entries(x)){if(n==="class"){it(C)&&(0,we.checkClasses)(P,o,y,h);continue}De(Ut(C),"style",P,o,"",y,h)}}else n==="class"?(0,we.checkClasses)(String(x),
o,y,h):n==="css"?(0,we.checkCSS)(String(x),o,y):(0,we.checkStyle)(a.replace(/^--%NS%/,"--"),String(x)+p,o,y)}let w=n==="class"&&t.classDomain&&ko(t.classDomain,
{utilities:l.utilities,resolveComputed:x=>j.computedCallBody(x),isTrustedInputRead:x=>j.trustedInputRead(x),intrinsicRegExpTestIntact:j.classGuardIntact()});t.dynamic&&
!w&&l.emit(Qe(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function je(t){for(;e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t);)t=t.expression;return t}function Oi(t){let n=V.getNonNullableType(V.getTypeAtLocation(
t));function a(p,l=0){if(l>32)return!1;let h=T=>a(T,l+1);if(p.isUnion())return p.types.every(h);if(p.isIntersection())return p.types.some(h);if(p.flags&e.default.
TypeFlags.TypeParameter){let T=V.getBaseConstraintOfType(p);return!!T&&h(T)}let F=p.getSymbol();return F?.name==="Element"&&F.declarations?.some(T=>{let y=T.getSourceFile().
fileName;return e.default.isInterfaceDeclaration(T)&&B.default.basename(y)==="lib.dom.d.ts"&&de.some(w=>_(w,y))})?!0:(F&&F.flags&(e.default.SymbolFlags.Class|e.default.
SymbolFlags.Interface)?V.getDeclaredTypeOfSymbol(F):p).getBaseTypes()?.some(h)??!1}let o=V.getPropertyOfType(n,"animate")?.declarations;return!!o?.length&&a(n)&&
o.every(p=>{let l=p.getSourceFile().fileName;return e.default.isMethodSignature(p)&&B.default.basename(l)==="lib.dom.d.ts"&&de.some(h=>_(h,l))})}function Qo(t,n){
s++;let a=new Map([["duration","animation-duration"],["delay","animation-delay"],["endDelay","animation-delay"],["easing","animation-timing-function"]]),o=!1;function p(A,D){
let I=a.get(A);if(I){o||=D.dynamic;for(let N of Xe(D))N==null||A==="duration"&&N==="auto"||(typeof N=="number"&&A!=="easing"?(0,we.checkStyle)(I,N+"ms",n,v):typeof N==
"string"?(0,we.checkStyle)(I,N,n,v):o=!0)}}let l={values:[],dynamic:!0},h={definite:!1,value:l};function F(A){let D=A.filter(I=>I!==void 0);if(D.length)return{definite:D.
length===A.length&&D.every(I=>I.definite),value:Ge(D.map(I=>I.value))}}function S(A){for(;!e.default.isStatement(A);){if(e.default.isFunctionLike(A)||e.default.
isSourceFile(A))return;A=A.parent}return A}function T(A){return e.default.isBinaryExpression(A)&&(A.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken||
A.operatorToken.kind===e.default.SyntaxKind.BarBarToken||A.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken)}function y(A,D,I){let N=S(D),E=N&&
S(A)?.parent===N.parent&&(e.default.isBlock(N.parent)||e.default.isSourceFile(N.parent))?N.parent:void 0,K=new Map,J=new Set;function ue(xe,rn){return J.size>=128||
J.has(xe)||j.exported(xe)?!1:(J.add(xe),j.references(xe).every(ut=>{let ye=j.accessUse(ut);for(;!ge(je(ye),V)&&(e.default.isConditionalExpression(ye.parent)&&ye.
parent.condition!==ye||T(ye.parent));)ye=j.accessUse(ye.parent);let lt=S(ye),Ft=!!N&&!!E&&lt?.parent===E;if(Ft&&lt.pos>=N.end)return!0;let Ot=je(ye);if(j.written(
ye)){let vt=ye.parent,ai=ge(Ot,V),ri=I?Ot===ut?"value":void 0:ai&&je(ai.receiver)===ut?ai.name:void 0;if(!rn||!Ft||!e.default.isExpressionStatement(lt)||!e.default.
isBinaryExpression(vt)||vt.operatorToken.kind!==e.default.SyntaxKind.EqualsToken||je(lt.expression)!==vt||ri===void 0)return!1;if(lt===N)return vt.right.pos<=D.
pos&&D.end<=vt.right.end;let fo=K.get(ri);return(!fo||fo.pos<vt.right.pos)&&K.set(ri,vt.right),!0}if(I)return!0;if(e.default.isPropertyAccessExpression(Ot)||e.default.
isElementAccessExpression(Ot))return!(e.default.isCallExpression(ye.parent)&&ye.parent.expression===ye);let Ye=ye.parent;if(e.default.isSpreadAssignment(Ye))return!0;
if(e.default.isVariableDeclaration(Ye)&&e.default.isIdentifier(Ye.name)&&Ye.initializer===ye&&e.default.isVariableDeclarationList(Ye.parent)&&Ye.parent.flags&e.default.
NodeFlags.Const)return ue(Ye,rn&&je(ye)===ut);if(!e.default.isCallExpression(Ye)||Ye.arguments[1]!==ye)return!1;let bt=ge(je(Ye.expression),V);return bt?.name===
"animate"&&Oi(bt.receiver)}))}if(!ue(A,!0))return;let le=A.initializer&&je(A.initializer);if(!(!I&&K.size&&(!le||!e.default.isObjectLiteralExpression(le)||le.properties.
some(xe=>e.default.isGetAccessorDeclaration(xe)||e.default.isSetAccessorDeclaration(xe)))))return K}let w=128,x=new Map,P=!1,C=[],M=new Map;function R(A){let D=$(
A,!0);return D.dynamic&&C.push(A),D}function q(A){let D=j.symbol(A);D&&D.flags&e.default.SymbolFlags.Alias&&(D=V.getAliasedSymbol(D));let I=D?.valueDeclaration;
return I&&e.default.isVariableDeclaration(I)&&e.default.isVariableDeclarationList(I.parent)?I:void 0}function Y(A,D){for(;A!==D;){let I=j.accessUse(A);if(je(I)!==
A)return!1;let N=I.parent;if(e.default.isPrefixUnaryExpression(N))return N.operator===e.default.SyntaxKind.ExclamationToken;if(!e.default.isBinaryExpression(N)||
N.operatorToken.kind!==e.default.SyntaxKind.AmpersandAmpersandToken&&N.operatorToken.kind!==e.default.SyntaxKind.BarBarToken)return!1;A=N}return!0}function $(A,D=!1){
return--w<0?l:j.evaluate(A,new Set,I=>{if(e.default.isConditionalExpression(I))return fi(R(I.condition),()=>$(I.whenTrue),()=>$(I.whenFalse));if(e.default.isIdentifier(
I)){let K=q(I)??j.symbol(I)?.valueDeclaration;if(!K)return I.text==="undefined"?void 0:l;let J=Y(I,D&&A?je(A):void 0),ue=x.get(K);if(ue!==void 0)return ue==="fa\
lsy"&&!J?(P=!0,l):Ut(ue===!0);let le=l;if(e.default.isVariableDeclaration(K))if(K.parent.flags&e.default.NodeFlags.Const)le=$(K.initializer,J);else{let xe=y(K,I,
!0);xe&&(le=$(xe.get("value")??K.initializer))}return(le.dynamic||le.values.length>1)&&V.getTypeAtLocation(I).flags&e.default.TypeFlags.BooleanLike&&C.push(K),le}
if(e.default.isArrayLiteralExpression(I)||e.default.isObjectLiteralExpression(I)||e.default.isCallExpression(I))return l;let N=ge(I,V);if(!N)return;if(N.name===
void 0)return l;let E=Z(N.receiver,N.name,!0,I);return E?E.definite?E.value:Ge([E.value,Ut(void 0)]):Ut(void 0)})}function Z(A,D,I=!1,N=A){if(--w<0)return h;if(A=
je(A),e.default.isIdentifier(A)){let E=q(A);if(E?.initializer&&!(V.getTypeAtLocation(A).flags&e.default.TypeFlags.NumberLike)){if(!(E.parent.flags&e.default.NodeFlags.
Const))return h;let K=je(E.initializer);if(e.default.isIdentifier(K))return Z(K,D,I,N);let J=y(E,N,!1);if(!J)return h;let ue=J.get(D);return ue?{definite:!0,value:$(
ue)}:Z(K,D,I,N)}}if(e.default.isConditionalExpression(A)||T(A)&&A.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken){let[E,K,J]=e.default.isConditionalExpression(
A)?[A.condition,A.whenTrue,A.whenFalse]:[A.left,A.right,void 0],ue=C.length,le=P,xe=R(E),rn=new Set(C.slice(ue)),ut=Ie(xe.values),ye=[],lt=w;(xe.dynamic||ut.some(
Boolean))&&ye.push(Z(K,D,I,N));let Ft=w;(xe.dynamic||ut.some(bt=>!bt))&&ye.push(J?Z(J,D,I,N):void 0);let Ot=Math.min(lt-Ft,Ft-w);for(let bt of rn)M.set(bt,(M.get(
bt)??0)+Ot);let Ye=F(ye);return Ye||(C.length=ue,P=le),Ye}if(T(A)){let E=je(A.left),K=e.default.isIdentifier(E)?q(E):void 0,J=K?.initializer&&K.parent.flags&e.default.
NodeFlags.Const?je(K.initializer):E;if(e.default.isObjectLiteralExpression(J))return Z(E,D,I,N)}if(e.default.isObjectLiteralExpression(A)){let E;for(let K=A.properties.
length-1;K>=0;K--){let J=A.properties[K],ue;if(e.default.isSpreadAssignment(J))ue=Z(J.expression,D,!0,J.expression);else{let le=e.default.isComputedPropertyName(
J.name)?_e(J.name.expression,V):pe(J.name);le===void 0?ue=h:le===D&&(ue={definite:!0,value:$(e.default.isPropertyAssignment(J)?J.initializer:e.default.isShorthandPropertyAssignment(
J)?J.name:void 0)})}if(ue&&(E=E?{definite:ue.definite,value:Ge([ue.value,E.value])}:ue,E.definite))break}return E}return I?h:D==="duration"?{definite:!0,value:$(
A)}:void 0}function H(A){if(e.default.isParameter(A)&&A.questionToken)return!1;if(!V.isTypeAssignableTo(V.getUndefinedType(),V.getBooleanType()))return!0;if(e.default.
isParameter(A)||!A.initializer)return!1;let D=je(A.initializer);return D.kind===e.default.SyntaxKind.TrueKeyword||D.kind===e.default.SyntaxKind.FalseKeyword||e.default.
isPrefixUnaryExpression(D)&&D.operator===e.default.SyntaxKind.ExclamationToken}function W(A){w=128,P=!1,C.length=0,M.clear();let D=Z(t,A);if(P)return h;let I=new Set,
N=new Set;for(let le of C)I.has(le)&&N.add(le),I.add(le);if(w>=0&&(!D||!N.size))return D;let K=(w<0?[...new Set([...I,...M.keys()])].sort((le,xe)=>(M.get(xe)??0)-
(M.get(le)??0)):[...N]).find(le=>(e.default.isVariableDeclaration(le)||e.default.isParameter(le))&&e.default.isIdentifier(le.name)&&!!(V.getTypeAtLocation(le.name).
flags&e.default.TypeFlags.BooleanLike)&&!j.references(le).some(xe=>j.written(j.accessUse(xe))));if(!K||x.size>=4)return h;x.set(K,!0);let J=W(A);x.set(K,H(K)?!1:
"falsy");let ue=W(A);return x.delete(K),F([J,ue])}for(let A of a.keys()){let D=W(A);D&&p(A,D.value)}o&&k(Qe(n,"unresolved","warning","Cannot fully resolve Eleme\
nt.animate timing. Known literal branches were inspected.","Check the timing against the active motion tokens and the reduced-motion preference."))}function Ze(t,n,a=0){
if(!t||a>40)return{values:[],dynamic:!0};let o=p=>Ze(p,n,a+1);switch(Bo.get(t.constructor)){case"ASTWithSource":return o(t.ast);case"PrefixNot":{let p=o(t.expression);
return{values:Ie(p.values).filter(l=>l!==Ce).map(l=>!l),dynamic:p.dynamic}}case"LiteralPrimitive":return{values:[t.value],dynamic:!1};case"LiteralArray":{let p=t.
expressions.map(o),l=p.flatMap(h=>h.values);return pi.set(l,Ge(p)),{values:[l],dynamic:p.some(h=>h.dynamic),fragments:p.some(h=>h.fragments)}}case"LiteralMap":{
let p={},l=!1,h=!1;return t.keys.forEach((F,S)=>{let T=o(t.values[S]);p[F.key]=zo(T),l||=T.dynamic,h||=!!T.fragments}),{values:[p],dynamic:l,fragments:h}}case"C\
onditional":return fi(o(t.condition),()=>o(t.trueExp),()=>o(t.falseExp));case"Call":{let p=t.receiver;if(p instanceof ne.PropertyRead&&(p.receiver instanceof ne.ImplicitReceiver||
p.receiver instanceof ne.ThisReceiver)){let l=n.get(p.name);if(l&&e.default.isPropertyDeclaration(l.parent)&&!t.args.length)return j.computedMemberValue(l.parent);
if(l&&e.default.isMethodDeclaration(l.parent))return j.methodValue(l.parent,t.args.map(o))}return{values:[],dynamic:!0}}case"Binary":{let p=o(t.left);if(["||","\
??","&&"].includes(t.operation))return Dn(p,()=>o(t.right),t.operation);let l=o(t.right);return t.operation==="+"?mi(p,l):{values:[],dynamic:!0}}case"PropertyRe\
ad":if((t.receiver instanceof ne.ImplicitReceiver||t.receiver instanceof ne.ThisReceiver)&&n.has(t.name)){let p=n.get(t.name);return e.default.isPropertyDeclaration(
p.parent)?j.declarationValue(p.parent):j.evaluate(p)}return{values:[],dynamic:!0};case"Interpolation":{let p=t.expressions.map(o);return{values:[...t.strings.filter(
l=>l.trim()),...p.flatMap(l=>l.values)],dynamic:!0,fragments:!0}}default:return{values:[],dynamic:!0}}}function Gt(t,n,a=new Set){if(a.has(t))return;if(a.add(t),
e.default.isStringLiteralLike(t))return t.text===n?t:void 0;if(e.default.isArrayLiteralExpression(t))for(let l of t.elements){let h=Gt(e.default.isSpreadElement(
l)?l.expression:l,n,a);if(h)return h}if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return Gt(t.expression,
n,a);let o=j.symbol(t);o&&o.flags&e.default.SymbolFlags.Alias&&(o=V.getAliasedSymbol(o));let p=o?.valueDeclaration;if(p&&e.default.isVariableDeclaration(p)&&p.initializer)
return Gt(p.initializer,n,a)}function ji(t){let n=t.getText().slice(1,-1),a=[],o=0;for(;o<n.length;){let l=o;if(n[o]!=="\\"){a.push(l),o+=n[o]==="\r"&&n[o+1]===
`
`?2:1;continue}o++;let h=n[o++];if(h===`
`||h==="\r"){h==="\r"&&n[o]===`
`&&o++;continue}if(h==="x")o+=2;else if(h==="u")if(n[o]==="{"){let F=n.indexOf("}",o),S=Number.parseInt(n.slice(o+1,F),16);o=F<0?n.length:F+1,S>65535&&a.push(l)}else
o+=4;a.push(l)}let p=t.getStart()+1;return l=>p+(a[l]??n.length)}function ht(t,n=new Set){if(n.has(t))return[];if(n=new Set(n).add(t),e.default.isArrayLiteralExpression(
t))return t.elements.flatMap(l=>ht(e.default.isSpreadElement(l)?l.expression:l,n));if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.
isSatisfiesExpression(t))return ht(t.expression,n);let a=j.symbol(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=V.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer)return ht(o.initializer,n);if(e.default.isBinaryExpression(t)&&t.operatorToken.kind===e.default.SyntaxKind.
PlusToken){let l=[...ht(t.left,n),...ht(t.right,n)];if(l.length&&l.every(h=>{if(h.fragments)return!1;try{return wt.default.parse(h.value),!0}catch{return!1}}))return l}
let p=j.evaluate(t);return Te(p).map(l=>({value:l,expression:t,fragments:p.fragments}))}let Bi=new Set,Un=new Map;async function zn(t){if(We(t))return!0;if(Un.has(
t))return Un.get(t);let a=await X(t)!==void 0;return Un.set(t,a),a&&dn.add(t),a}function Zo(t,n){let a=t.node;if(!a)return t.kind==="component";let o=ct(a,V),p=o?
tt(o.expression,j)?.get("inputs"):void 0;if(p&&Te(j.evaluate(p)).some(l=>l.split(":").at(-1)?.trim()===n))return!0;for(let l of a.members){if(e.default.isPropertyDeclaration(
l)&&["\u0275cmp","\u0275dir"].includes(pe(l.name)??"")&&l.type&&e.default.isTypeReferenceNode(l.type)){let h=l.type.typeArguments?.[3];if(h&&e.default.isTypeLiteralNode(
h)){for(let F of h.members)if(e.default.isPropertySignature(F)&&F.type&&(e.default.isLiteralTypeNode(F.type)&&e.default.isStringLiteral(F.type.literal)&&F.type.
literal.text===n||e.default.isTypeLiteralNode(F.type)&&F.type.members.some(S=>e.default.isPropertySignature(S)&&pe(S.name)==="alias"&&S.type&&e.default.isLiteralTypeNode(
S.type)&&e.default.isStringLiteral(S.type.literal)&&S.type.literal.text===n)))return!0}}for(let h of Et(l)){let F=e.default.isCallExpression(h.expression)?h.expression:
void 0;if(Ue(F?.expression??h.expression,a.getSourceFile(),V)!=="Input")continue;if(((F?j.evaluate(F.arguments[0]).values:[]).flatMap(y=>typeof y=="string"?[y]:
y&&typeof y=="object"&&!Array.isArray(y)&&typeof y.alias=="string"?[y.alias]:[])[0]??pe(l.name))===n)return!0}if(e.default.isPropertyDeclaration(l)&&l.initializer&&
e.default.isCallExpression(l.initializer)){let h=l.initializer.expression;if(Ue(h,a.getSourceFile(),V)==="input"||e.default.isPropertyAccessExpression(h)&&h.name.
text==="required"&&Ue(h.expression,a.getSourceFile(),V)==="input"){let S=l.initializer.arguments.at(-1);if(((S?j.evaluate(S).values.flatMap(y=>y&&typeof y=="obj\
ect"&&!Array.isArray(y)&&typeof y.alias=="string"?[y.alias]:[]):[])[0]??pe(l.name))===n)return!0}}}return!1}let Wi=new Map;function fn(t,n,a,o,p=new Map,l,h,F=nt,S,T=!1){
let y=(0,ne.parseTemplate)(a,Kt(u,t),{preserveWhitespaces:!1});if(s++,y.errors?.length){for(let C of y.errors)O(t,"parse-error",C.msg,n,h?h(C.span.start.offset):
o+C.span.start.offset);return}z?.template(y.nodes,Q(t,n,a,h??(C=>o+C),["Angular message"]),p,(C,M)=>(0,Ne.templateOpeningContext)(a.slice(C,M)),V,gi);let w=S?Wi.
get(S)??new Set:new Set;S&&Wi.set(S,w);let x=new Set;function P(C,M){if(!C||typeof C!="object"||x.has(C))return;x.add(C);let R=C.startSourceSpan,q=R?[...M,a.slice(
R.start.offset,R.end.offset)]:M,Y=$=>{let Z=$.rule==="unapproved-component"?(0,Ne.withBaselineSubject)($,"Angular declaration",$.message):$;v.emit(Z.severity===
"error"?(0,Ne.withBaselineContext)(Z,"Template",...q.map(Ne.templateOpeningContext)):Z)};if((C.name||C.tagName)&&C.attributes&&C.inputs){let $=C.name??"ng-templ\
ate",Z=C.name||C.tagName==="ng-template"?C.attributes:[],H=C.name||C.tagName==="ng-template"?C.inputs:[],W=E=>{let K=E.sourceSpan?.start?.offset??C.sourceSpan?.
start?.offset??0;return L(t,n,h?h(K):o+K)},A=a.slice(C.startSourceSpan?.start?.offset??C.sourceSpan.start.offset,C.startSourceSpan?.end?.offset??C.sourceSpan.end.
offset),D={...v,emit:E=>Y({...E,source:`${A} :: ${E.source}`})};for(let E of Z)E.name==="stroke-width"&&ys(C)||(E.name==="class"&&(0,we.checkClasses)(E.value,W(
E),D,F),E.name==="style"&&(0,we.checkCSS)(E.value,W(E),D),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(E.name)||
["width","height"].includes(E.name)&&cn.hasElement($,[]))&&(0,we.checkStyle)(E.name,E.value,W(E),D));let{matches:I,angularElement:N}=T?{matches:new Set,angularElement:!1}:
Vi(C,l,!S);if(!T){for(let E of I){s++;let K=A;if(E.ownership==="application"&&E.inspection==="outside"){if(w.has(E))continue;w.add(E);let J=Kt(u,E.file),ue=E.usage===
"warning"?"warning":"error";Y({...Qe(W(C),"unchecked-local-component",ue,`Angular ${E.kind} ${E.name} in ${J} matches ${E.selector}. Its declaration is outside \
checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(J)} or its directory to checks.source_roots to inspect the component body.`,K),component:{
name:E.name,declaration:J,selector:E.selector,ownership:"application",inspection:"outside",usage:ue}})}else if(E.usage==="error"){let J=l?.declarations.get(E)??
[];if(E.ownership==="external"&&J.some(Yo))continue;let ue=J[0];Y(Qe(W(C),"unapproved-component","error",`Unapproved Angular ${E.kind} ${E.name} (${ue?.module??
"unknown module"}:${ue?.export??E.name}) matches ${E.selector}.`,E.ownership==="external"&&ue?"Approve the exported identity and module with a reason, or use a \
generated/local component.":jn,a.slice(C.sourceSpan.start.offset,C.sourceSpan.end.offset)))}}!cn.hasElement($,[])&&!["ng-template","ng-content"].includes($)&&!N&&
![...I].some(E=>E.kind==="component")&&Y(Qe(W(C),"unapproved-component","error",`Unknown custom element ${$}; its Angular identity cannot be approved.`,jn,a.slice(
C.sourceSpan.start.offset,C.sourceSpan.end.offset)))}for(let E of H)if(E.type===3)De(Ze(E.value,p),"style",E.name,W(E),E.unit??"",D,F);else if(E.type===2){let K=Ze(
E.value,p);(K.dynamic||K.values.some(it))&&De({values:[E.name],dynamic:!1},"class","",W(E),"",D,F)}else E.name==="class"||E.name==="ngClass"?De(Ze(E.value,p),"c\
lass","",W(E),"",D,F):E.name==="style"||E.name==="ngStyle"?De(Ze(E.value,p),E.name==="ngStyle"?"style":"css","",W(E),"",D,F):(["width","height"].includes(E.name)&&
cn.hasElement($,[])&&(E.type===1||E.type===0&&![...I].some(K=>K.kind==="component"||Zo(K,E.name)))||E.type===1&&["fill","stroke","opacity","font-size","stroke-w\
idth"].includes(E.name))&&De(Ze(E.value,p),"style",E.name,W(E),"",D,F)}for(let $ of["children","branches","cases","nodes"])if(Array.isArray(C[$]))for(let Z of C[$])
P(Z,q);for(let $ of["empty","placeholder","loading","error"])C[$]&&P(C[$],q)}for(let C of y.nodes)P(C,[])}async function qn(t,n){let a=B.default.resolve(B.default.
dirname(t),n);if(_(r,a)||B.default.relative(u,a).split(B.default.sep).some(p=>Wt.has(p))){O(t,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await X(a);if(o!==void 0)return dn.add(a),{file:a,text:o}}function $n(t,n=new Set){if(!t)return"scoped";if(n.has(t))return"unknown";if(n=
new Set(n).add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return $n(t.expression,n);if(e.default.
isPropertyAccessExpression(t)&&Ue(t.expression,t.getSourceFile(),V)==="ViewEncapsulation"){if(t.name.text==="None")return"global";if(t.name.text==="Emulated")return"\
scoped";if(t.name.text==="ShadowDom")return"shadow"}if(e.default.isNumericLiteral(t))return t.text==="2"?"global":t.text==="3"?"shadow":t.text==="0"?"scoped":"u\
nknown";if(e.default.isIdentifier(t)){let a=V.getSymbolAtLocation(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=V.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer&&e.default.isVariableDeclarationList(o.parent)&&o.parent.flags&e.default.NodeFlags.Const)return $n(o.initializer,
n)}return"unknown"}function Hn(t){let n=new Set;for(;!n.has(t);){if(n.add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t)){t=t.expression;continue}let a=e.default.isIdentifier(t)&&j.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&a.initializer){t=a.initializer;continue}break}return t}function Me(t){let n=V.getTypeAtLocation(t);if((n.isUnion()?n.types:
[n]).some(l=>["setProperty","cssText"].some(h=>V.getPropertyOfType(l,h)?.declarations?.some(F=>{let S=F.getSourceFile().fileName;return B.default.basename(S)===
"lib.dom.d.ts"&&de.some(T=>_(T,S))}))))return!0;let o=Hn(t);if(o!==t)return Me(o);let p=ge(t,V);return p?.name==="style"&&$e(p.receiver)}function $e(t){let n=V.
getTypeAtLocation(t);if((n.isUnion()?n.types:[n]).some(p=>V.getPropertyOfType(p,"setAttribute")?.declarations?.some(l=>{let h=l.getSourceFile().fileName;return B.default.
basename(h)==="lib.dom.d.ts"&&de.some(F=>_(F,h))})))return!0;let o=Hn(t);return o!==t&&$e(o)}function rt(t){let n=V.getTypeAtLocation(t);if(n.getSymbol()?.declarations?.
some(p=>p.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(V.typeToString(n)))return!0;let o=V.getSymbolAtLocation(
e.default.isPropertyAccessExpression(t)?t.name:t)?.valueDeclaration;if(o&&(e.default.isParameter(o)||e.default.isPropertyDeclaration(o))&&o.type&&e.default.isTypeReferenceNode(
o.type)&&e.default.isIdentifier(o.type.typeName)){let p=qo(o.type.typeName,o.getSourceFile());return p?.module==="@angular/core"&&p.export==="Renderer2"}return!1}
function Je(t,n){let a=V.getTypeAtLocation(t);if((a.isUnion()?a.types:[a]).some(l=>{let h=l.getSymbol();return!!h&&(!n||n.includes(h.name))&&!!h.declarations?.some(
F=>B.default.basename(F.getSourceFile().fileName)==="lib.dom.d.ts"&&de.some(S=>_(S,F.getSourceFile().fileName)))}))return!0;let p=Hn(t);return p!==t&&Je(p,n)}function Ki(t){
if($e(t)||Je(t,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=V.getTypeAtLocation(
t);return(n.isUnion()?n.types:[n]).some(o=>{let p=o.getSymbol()?.name;return!!p&&p.startsWith("CSS")&&Je(t)})}function Gn(t,n=new Set){if(n.has(t))return!1;for(n=
new Set(n).add(t);e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isNonNullExpression(t);)t=t.expression;let a=j.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&e.default.isVariableDeclarationList(a.parent)&&a.parent.flags&e.default.NodeFlags.Const&&a.initializer)return Gn(a.initializer,
n);if(!e.default.isCallExpression(t))return!1;let o=ge(t.expression,V);if(!o||!Je(o.receiver)||!o.name)return!1;let p=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!t.arguments[p]&&_e(t.arguments[p],V)==="style"}function mn(t){let n=j.
symbol(t);return n?.name==="Object"&&!!n.declarations?.some(a=>de.some(o=>_(o,a.getSourceFile().fileName)))}function _t(t){let n=ge(t.expression,V);if(n?.name!==
"assign"||!mn(n.receiver)||!j.nativeIntact("Object")||t.arguments.length<2||!Me(t.arguments[0]))return;let a=[];for(let o of t.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(o))return;for(let p of o.properties){if(!e.default.isPropertyAssignment(p))return;let l=e.default.isComputedPropertyName(p.name)?_e(p.
name.expression,V):pe(p.name);if(l===void 0)return;a.push({name:l,value:p.initializer})}}return a}let Lt=!1,He=!1,_n=new Set,yt=new Map,gn=new Set,Ui=new Map,Yt=new Map,
Pt=new Map,hn=new Map,Qt=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),Zt=(t,n)=>{if(!(!t||!n||t.length*
n.length>128))return[...new Map(t.flatMap(a=>n.map(o=>{let p=new Set([...a,...o]);return[[...p].sort().join(" "),p]}))).values()]},yn=t=>{if(t!==Ce){if(typeof t==
"string")return[new Set(t.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(t)){if(Tt.has(t)){let n=t.map(yn);return n.every(a=>!!a)?n.flatMap(a=>a):
void 0}return t.reduce((n,a)=>Zt(n,yn(a)),[new Set])}return t&&typeof t=="object"?Object.entries(t).reduce((n,[a,o])=>{let p=Ut(o),l=Ie(p.values),h=[];return(p.
dynamic||l.some(F=>!it(F)))&&h.push(new Set),(p.dynamic||l.some(it))&&h.push(...yn(a)),Zt(n,h)},[new Set]):[new Set]}},Jt=(t,n)=>{for(let a of n.selectors)t.selectors.
add(a);for(let a of n.optional)t.optional.add(a);t.classesUnknown||=n.classesUnknown,t.idUnknown||=n.idUnknown,t.classAlternatives=Zt(t.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(t.keyAlternatives=[...new Set([...t.keyAlternatives??[],...n.keyAlternatives])])},Yn=(t,n,a,o=!1)=>{let p=l=>{t.selectors.add(l),t.optional.
add(l)};if(n.startsWith("class.")){(a.dynamic||a.values.some(it))&&p("."+n.slice(6));let l=[];(a.dynamic||a.values.some(h=>!it(h)))&&l.push(new Set),(a.dynamic||
a.values.some(it))&&l.push(new Set(["."+n.slice(6)])),t.classAlternatives=Zt(t.classAlternatives,l)}else if(n==="class"||n==="ngClass"){let l=F=>{if(typeof F=="\
string")for(let S of F.split(/\s+/).filter(Boolean))p("."+S);else if(Array.isArray(F))for(let S of F)l(S);else if(F&&typeof F=="object")for(let[S,T]of Object.entries(
F))it(T)&&l(S)};for(let F of Xe(a))l(F);t.classesUnknown||=!!a.fragments||a.dynamic&&!o;let h=Xe(a).map(yn);t.classAlternatives=Zt(t.classAlternatives,!a.dynamic&&
!a.fragments&&h.every(F=>!!F)?h.flatMap(F=>F):void 0)}else if(n==="id"){for(let l of Xe(a))(typeof l=="string"||typeof l=="number")&&String(l)&&p("#"+l);t.idUnknown||=
a.dynamic||!!a.fragments}},Fn=new Map,zi=new Map,dt=t=>{let n=zi.get(t);return n||zi.set(t,n=Qt()),n},qi=[],Dt=new Map,Qn=new Map,bn=new Set,$i=new Set,Xt=(t,n,a=!1)=>{
if(_n.add(t),n||bn.add(t),n&&a){let o=hn.get(t)??new Set;o.add(n),hn.set(t,o)}},Nt=(t,n,a)=>t.set(n,t.has(n)?Ge([t.get(n),a]):a);v.customPropertyWrites=_n;let en=(t,n)=>{
t.dynamic&&(v.customPropertyWrites="unknown");for(let a of Te(t))a.startsWith("--")&&(Xt(a),n&&!n.fragments&&yt.set(a,[...yt.get(a)??[],...Te(n)]))},Hi=t=>{t.dynamic&&
(v.customPropertyWrites="unknown");for(let n of Te(t))try{wt.default.parse(n).walkDecls(a=>{a.prop.startsWith("--")&&(Xt(a.prop),t.fragments||yt.set(a.prop,[...yt.
get(a.prop)??[],a.value]))})}catch{v.customPropertyWrites="unknown"}},pt=t=>{Lt=!0,Hi(t)},Gi=t=>{let n=t.parent;return!e.default.isVariableDeclaration(n)||!e.default.
isIdentifier(n.name)||j.exported(n)||n.initializer!==t||!e.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&e.default.NodeFlags.Const)?!1:j.references(
n).every(a=>{let o=a.parent;return(e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o))&&o.expression===a||e.default.isCallExpression(
o)&&o.arguments[0]===a&&!!_t(o)})},Zn=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),_i=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[t]of c){let a=function(o){
if(e.default.isTypeNode(o))return;let p=ge(o,V);if(p&&Gn(p.receiver)&&j.written(o)&&(He=!0,Oo(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(p.name??"")?pt(Fi(o.parent)):v.customPropertyWrites="unknown"),p&&Ki(p.receiver)){if(V.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.
Unknown)&&(He=!0,v.customPropertyWrites="unknown"),j.written(o)){let S=Me(p.receiver)&&p.name!==void 0,T=$e(p.receiver)&&p.name==="style";!S&&!T&&(He=!0),Je(p.receiver,
["Attr"])&&(He=!0,Gn(p.receiver)||(v.customPropertyWrites="unknown"))}let h=e.default.isCallExpression(o.parent)&&o.parent.expression===o,F=V.getTypeAtLocation(
o);F.getCallSignatures().length&&!Zn.has(p.name??"")&&!_i.has(p.name??"")&&(He=!0,Je(p.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(v.customPropertyWrites="unknown")),!h&&F.getCallSignatures().length&&_i.has(p.name??"")&&(v.customPropertyWrites=
"unknown")}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.isCallExpression(o)||e.default.isNewExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Ki(o)){let h=o;for(;(e.default.isParenthesizedExpression(h.parent)||e.default.isAsExpression(h.
parent)||e.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let F=h.parent,S=(e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F))&&F.expression===h,T=e.default.isCallExpression(F)&&F.arguments.includes(h)&&(()=>{let w=ge(F.expression,V),x=j.symbol(F.expression);return w&&Zn.has(w.name??
"")&&Je(w.receiver)||!!x&&Zn.has(x.name)&&!!x.declarations?.some(P=>B.default.basename(P.getSourceFile().fileName)==="lib.dom.d.ts")})(),y=e.default.isCallExpression(
F)&&F.arguments[0]===h&&Me(h)&&!!_t(F);!S&&!T&&!y&&!Gi(h)&&(He=!0,v.customPropertyWrites="unknown")}if(p){let h=!!(V.getTypeAtLocation(p.receiver).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)),F=p.name,S=Me(p.receiver),T=rt(p.receiver),y=$e(p.receiver);if(F&&(["setProperty","removeProperty"].includes(F)&&(S||
h)||["setStyle","removeStyle"].includes(F)&&(T||h)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(F)&&(y||T||h))&&!(e.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(v.customPropertyWrites="\
unknown"),S&&F===void 0&&(v.customPropertyWrites="unknown"),S){let x=p.receiver.parent;(!(e.default.isPropertyAccessExpression(x)||e.default.isElementAccessExpression(
x))||x.expression!==p.receiver)&&(v.customPropertyWrites="unknown")}}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Me(o)){let h=o;for(;(e.default.isParenthesizedExpression(h.parent)||e.default.isAsExpression(h.
parent)||e.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let F=h.parent;!((e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F))&&F.expression===h)&&!(e.default.isCallExpression(F)&&F.arguments[0]===h&&_t(F))&&!Gi(h)&&(v.customPropertyWrites="unknown")}if(e.default.isCallExpression(o)){
let h=ge(o.expression,V);if(h){let F=h.name,S=h.receiver;Je(S)&&V.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&(He=!0,v.customPropertyWrites=
"unknown");let T=!!(V.getTypeAtLocation(S).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown));if(F&&["setProperty","removeProperty"].includes(F)&&(Me(
S)||T)&&en(j.evaluate(o.arguments[0]),F==="setProperty"&&Me(S)?j.evaluate(o.arguments[1]):void 0),F&&["setStyle","removeStyle"].includes(F)&&(rt(S)||T)&&en(j.evaluate(
o.arguments[1]),F==="setStyle"&&rt(S)?j.evaluate(o.arguments[2]):void 0),F&&["setAttribute","removeAttribute"].includes(F)&&($e(S)||rt(S)||T)){let y=j.evaluate(
o.arguments[rt(S)?1:0]);y.dynamic?v.customPropertyWrites="unknown":Te(y).includes("style")&&(F==="removeAttribute"?Lt=!0:$e(S)||rt(S)?pt(j.evaluate(o.arguments[rt(
S)?2:1])):v.customPropertyWrites="unknown")}if(F&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(F)&&($e(S)||T)){let y=j.evaluate(o.arguments[F===
"toggleAttribute"?0:1]);y.dynamic?v.customPropertyWrites="unknown":Te(y).includes("style")&&(F==="setAttributeNS"?$e(S)?pt(j.evaluate(o.arguments[2])):v.customPropertyWrites=
"unknown":Lt=!0)}if(F&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(F)&&($e(S)||T)&&(F==="removeAttributeNode"?Lt=!0:v.customPropertyWrites=
"unknown"),F&&["insertRule","replaceSync","replace"].includes(F)&&Je(S)&&(He=!0,v.customPropertyWrites="unknown",Hi(j.evaluate(o.arguments[0]))),F&&Je(S,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(F)&&(He=!0,F.startsWith("remove")?Lt=!0:v.customPropertyWrites="unk\
nown"),F==="assign"&&mn(S)&&o.arguments[0]&&Je(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&(He=!0,v.customPropertyWrites="unknown"),
F==="assign"&&mn(S)&&o.arguments[0]&&$e(o.arguments[0])){j.nativeIntact("Object")||(v.customPropertyWrites="unknown");for(let y of o.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(y)){v.customPropertyWrites="unknown";continue}for(let w of y.properties){if(!e.default.isPropertyAssignment(w)){v.customPropertyWrites=
"unknown";continue}let x=e.default.isComputedPropertyName(w.name)?_e(w.name.expression,V):pe(w.name);x===void 0?v.customPropertyWrites="unknown":x==="style"&&pt(
j.evaluate(w.initializer))}}}if(F==="assign"&&mn(S)&&o.arguments[0]&&Me(o.arguments[0])){let y=_t(o);if(!y)v.customPropertyWrites="unknown";else for(let w of y)
if(w.name==="cssText")pt(j.evaluate(w.value));else if(w.name.startsWith("--")){Xt(w.name);let x=j.evaluate(w.value);x.fragments||yt.set(w.name,[...yt.get(w.name)??
[],...Te(x)])}}}}e.default.isDeleteExpression(o)&&e.default.isElementAccessExpression(o.expression)&&Me(o.expression.expression)&&en(j.evaluate(o.expression.argumentExpression));
let l=bi(o);if(l){let h=l.target,F=l.value,S=ge(h,V);S&&Me(S.receiver)&&S.name?.startsWith("--")&&en({values:[S.name],dynamic:!1},F()),S?.name==="style"&&$e(S.receiver)&&
pt(F()),S?.name==="cssText"&&Me(S.receiver)&&pt(F()),e.default.isPropertyAccessExpression(h)&&h.name.text==="cssText"&&(Me(h.expression)||V.getTypeAtLocation(h.
expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&pt(F()),e.default.isElementAccessExpression(h)&&Me(h.expression)&&en(j.evaluate(h.argumentExpression))}
e.default.forEachChild(o,a)};var Xo=a;if(!t.endsWith(".ts"))continue;let n=ke.getSourceFile(t);n&&a(n)}let Yi=new Set,tn=!1;function nn(t,n=new Map,a,o=!1){let p=(0,ne.parseTemplate)(
t,"custom-property-write-coverage");for(let y of p.styles)Yi.add(y);if((p.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(t))&&(tn=!0),p.errors?.length){v.
customPropertyWrites="unknown";return}let l=new Set,h=a&&ct(a,V),F=h&&tt(h.expression,j),S=a?Di(a,F):void 0;!o&&S?.incompleteModule&&(He=!0,v.customPropertyWrites=
"unknown");function T(y,w=[],x=!1){if(!y||typeof y!="object"||l.has(y))return;l.add(y);let P=Qt(),C=new Map,M=!1,R=!1,q=!1,Y=!1,$=typeof y.name=="string"&&y.name!==
"ng-container"&&y.name!=="ng-template",Z=new Set;typeof y.name=="string"&&Z.add(y.name);let H=(N,E)=>{Xt(N,a,o),Nt(C,N,E)},W=N=>{(N.dynamic||N.values.some(E=>typeof E!=
"string"))&&(M=!0,v.customPropertyWrites="unknown");for(let E of Te(N))try{wt.default.parse(E).walkDecls(K=>{K.prop.startsWith("--")&&H(K.prop,{values:[K.value],
dynamic:!1})})}catch{M=!0,v.customPropertyWrites="unknown"}};for(let N of $?y.attributes??[]:[]){if(N.name==="style"&&W({values:[N.value],dynamic:!1}),N.name===
"class")for(let E of N.value.split(/\s+/).filter(Boolean))Z.add("."+E);N.name==="id"&&Z.add("#"+N.value)}for(let N of $?y.inputs??[]:[]){if(N.type===2?Yn(P,"cla\
ss."+N.name,Ze(N.value,n)):["class","ngClass","id"].includes(N.name)&&Yn(P,N.name,Ze(N.value,n),Bo.get((N.value.ast??N.value).constructor)==="LiteralMap"),N.type===
3&&N.name.startsWith("--")){let E=Ze(N.value,n);H(N.name.replace(/^--%NS%/,"--"),{...E,values:E.values.map(K=>typeof K=="number"&&N.unit?`${K}${N.unit}`:K)})}else if(N.
name==="style")M=!0,v.customPropertyWrites="unknown",W(Ze(N.value,n));else if(N.name==="ngStyle"){M=!0,v.customPropertyWrites="unknown";let E=Ze(N.value,n);(E.dynamic||
!E.values.length||E.values.some(K=>!K||typeof K!="object"||Array.isArray(K)))&&(M=!0,v.customPropertyWrites="unknown");for(let K of E.values)if(K&&typeof K=="ob\
ject"&&!Array.isArray(K))for(let[J,ue]of Object.entries(K))J.startsWith("--")&&H(J,Ut(ue))}(N.name==="class"||N.name==="ngClass"||N.type===2)&&(q=!0),N.name==="\
id"&&(Y=!0),R=q||Y}let A={selectors:Z,values:C,uncertainStyles:M,uncertainClasses:R,unknownClassNames:q,unknownId:Y,ancestors:w,bindings:P,hostDetached:x};if(a){
if(o){Jt(dt(a),P);let N=Pt.get(a)??new Map;for(let[E,K]of C)Nt(N,E,K);Pt.set(a,N)}else if($){let N=Yt.get(a)??[];N.push(A),Yt.set(a,N)}}if(!o&&a&&y.attributes&&
y.inputs){let N=[...Vi(y,S).matches];N.some(K=>K.ownership==="application"&&K.inspection==="outside")&&(He=!0,v.customPropertyWrites="unknown",A.uncertainStyles=
A.uncertainClasses=A.unknownClassNames=A.unknownId=!0);let E=N.filter(K=>K.node&&S?.declarations.has(K)&&!(K.ownership==="application"&&K.inspection==="outside"));
$&&E.length&&qi.push({owner:a,subject:A,matches:E,values:C,selectors:Z,state:P})}let D=y.tagName==="ng-template"?[]:$?[...w,A]:w,I=x||y.tagName==="ng-template";
for(let N of["children","branches","cases","nodes"])if(Array.isArray(y[N]))for(let E of y[N])T(E,D,I);for(let N of["empty","placeholder","loading","error"])y[N]&&
T(y[N],D,I)}for(let y of p.nodes)T(y)}let Jn=new Map,Qi=new Set,vn=new Set,Jo=(t,n)=>{try{(n?di.default.parse(t):wt.default.parse(t)).walkAtRules("property",a=>{
vn.add(a.params.trim())})}catch{}},Sn=!1,Zi=(t,n=!1,a=!1)=>{if(a&&Qi.add(t),Jn.has(t))return;let o=[];try{let p=n?di.default.parse(t):wt.default.parse(t);n&&p.walkAtRules(
l=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(l.name)&&(Sn=!0)}),p.walkDecls(l=>{if(!l.prop.startsWith("--"))return;/\$|#\{/.
test(l.prop)&&(Sn=!0);let h=l.parent?.type==="rule"?l.parent.selector:void 0,F=!0;for(let T=l.parent?.parent;T&&T.type!=="root";T=T.parent)(T.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(T.name))&&(F=!1);let S=F?h?.split(",").map(T=>T.trim()).filter(T=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(T)&&!!T)??[]:[];S.length||o.push({name:l.prop});
for(let T of S)o.push({name:l.prop,value:l.value,selector:T})}),p.walkAtRules("property",l=>{o.push({name:l.params.trim()}),vn.add(l.params.trim())})}catch{Sn=!0}
Jn.set(t,o)},xn=new Set,It=new Set,Vt=new Set,on=new Set;for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=ke.getSourceFile(t);if(a)for(let o of zt(a)){let p=ct(
o,V);if(!p)continue;gn.add(o);let l=(w,x)=>{Xt(w,o,!0);let P=Pt.get(o)??new Map;Nt(P,w,x),Pt.set(o,P)};for(let w of o.members)for(let x of Et(w)){if(!e.default.
isCallExpression(x.expression))continue;let P=Ue(x.expression.expression,a,V);if(P!=="HostBinding"){if(!P&&V.getTypeAtLocation(x.expression.expression).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)){v.customPropertyWrites="unknown";let $=dt(o);$.classesUnknown=$.idUnknown=!0}continue}let C=vi(x.expression,w);if(C.
dynamic){v.customPropertyWrites="unknown";let $=dt(o);$.classesUnknown=$.idUnknown=!0}let M=e.default.isPropertyDeclaration(w)?j.declarationValue(w):{values:[],
dynamic:!0},R=[...new Set(Te(C))],q=dt(o),Y=[];for(let $ of R){let Z=$,H=R.length>1?Qt():q;if(Yn(H,Z,M),Y.push(H),Z.startsWith("style.--")){let[W,A]=Z.slice(6).
split(".");l(W,{...M,dynamic:M.dynamic||C.dynamic||R.length>1,values:M.values.map(D=>typeof D=="number"&&A?`${D}${A}`:D)})}else if(Z==="style"){v.customPropertyWrites=
"unknown";for(let W of Te(M))try{wt.default.parse(W).walkDecls(A=>{A.prop.startsWith("--")&&l(A.prop,{values:[A.value],dynamic:!1})})}catch{v.customPropertyWrites=
"unknown"}}}R.length>1&&Y.some($=>$.selectors.size||$.classesUnknown||$.idUnknown)&&(q.keyAlternatives??=[]).push(Y)}let h=tt(p.expression,j);if(!h){v.customPropertyWrites=
"unknown";continue}let F=new Map;for(let w of o.members){let x=pe(w.name);x&&e.default.isPropertyDeclaration(w)&&w.initializer?F.set(x,w.initializer):x&&e.default.
isMethodDeclaration(w)&&e.default.isIdentifier(w.name)&&F.set(x,w.name)}let S=h.get("template");if(S){let w=j.evaluate(S);w.dynamic&&(v.customPropertyWrites="un\
known");for(let x of Te(w))nn(x,F,o)}let T=h.get("templateUrl");if(T){let w=j.evaluate(T);w.dynamic&&(v.customPropertyWrites="unknown");for(let x of Te(w)){let P=await qn(
t,x);P?($i.add(P.file),nn(P.text,F,o)):v.customPropertyWrites="unknown"}}let y=h.get("host");if(y){let w=j.evaluate(y);if(w.dynamic){v.customPropertyWrites="unk\
nown";let x=dt(o);x.classesUnknown=x.idUnknown=!0}for(let x of w.values)if(x&&typeof x=="object"&&!Array.isArray(x))for(let[P,C]of Object.entries(x)){if((P==="c\
lass"||P==="id")&&typeof C!="string"){let M=dt(o);P==="class"?M.classesUnknown=!0:M.idUnknown=!0}if((P==="class"||P==="id")&&typeof C=="string"){let M=Fn.get(o)??
new Set;if(P==="class")for(let R of C.split(/\s+/).filter(Boolean))M.add("."+R);else C&&M.add("#"+C);Fn.set(o,M)}P==="style"&&nn(`<div style="${String(C).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,F,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(P)&&typeof C=="string"&&nn(`<div ${P}="${C.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,F,o,!0)}}}}for(let[t,n]of c)t.endsWith(".html")&&!$i.has(t)&&nn(n);for(let t of qi){let n=new Map;for(let o of t.
matches)for(let p of Fn.get(o.node)??[])t.selectors.add(p);for(let o of t.matches)if(o.kind==="directive")for(let[p,l]of Pt.get(o.node)??[])Nt(n,p,{...l,dynamic:!0,
classDomain:void 0});let a=Qt();Jt(a,t.state);for(let o of t.matches)Jt(a,dt(o.node));Object.assign(t.state,a);for(let o of t.matches){let p=new Map;for(let[h,F]of t.
values)Nt(p,h,{...F,dynamic:!0,classDomain:void 0});for(let[h,F]of n)Nt(p,h,F);let l=Dt.get(o.node)??[];l.push({id:{},values:p,selectors:new Set(t.selectors),state:a,
parent:t.owner,subject:t.subject}),Dt.set(o.node,l)}n.size&&Qn.set(t.values,n)}if(Lt)for(let t of _n)bn.add(t);let Ji=t=>!!t&&!t.dynamic&&t.values.length>0&&Ie(
t.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),Rt=t=>Xe(
t).filter(n=>typeof n=="string"||typeof n=="number").map(String),sn=t=>t?Ie(t.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!t.
fragments||Rt(t).includes(n)||!Wo.test(n)):[];for(let t of gn){let n=[],a={selectors:[":host"],host:!0};for(let[l,h]of Pt.get(t)??[])n.push({name:l,selector:":h\
ost",origin:a,values:sn(h),fragments:h.fragments,wholeValues:Rt(h),complete:!He&&Ji(h)&&!(Dt.get(t)??[]).some(F=>F.values.has(l))&&!bn.has(l)&&[...hn.get(l)??[]].
every(F=>F===t)});let o=Yt.get(t)??[],p=new Set(o.flatMap(l=>[...l.selectors]));for(let l of p){let h=o.filter(S=>S.selectors.has(l)||S.uncertainClasses&&(l.startsWith(
".")||l.startsWith("#"))),F=new Set(h.flatMap(S=>[...S.values.keys()]));for(let S of F){let T=!He&&h.length>0&&h.every(y=>!y.uncertainStyles&&!y.uncertainClasses&&
Ji(y.values.get(S)))&&!bn.has(S)&&!hn.get(S)?.size;for(let y of h){let w=y.values.get(S);n.push({name:S,selector:l,values:sn(w),complete:T,fragments:w?.fragments,
wholeValues:w?Rt(w):[],subjectSelectors:[...y.selectors],partialSubject:!0,subjectClassesUnknown:y.unknownClassNames,subjectIdUnknown:y.unknownId,subjectId:y.values,
origin:{subjectId:y.values,selectors:[...y.selectors]}})}}}for(let l of o)for(let h of l.ancestors)for(let[F,S]of[...h.values,...Qn.get(h.values)??[]])for(let T of l.
selectors)n.push({name:F,selector:T,values:sn(S),fragments:S.fragments,wholeValues:Rt(S),complete:!1,subjectSelectors:[...l.selectors],partialSubject:!0,subjectClassesUnknown:l.
unknownClassNames,subjectIdUnknown:l.unknownId,subjectId:l.values,inherited:!0,origin:{subjectId:h.values,selectors:[...h.selectors]}});for(let l of o)for(let[h,
F]of Qn.get(l.values)??[])for(let S of l.selectors)n.push({name:h,selector:S,values:sn(F),fragments:F.fragments,wholeValues:Rt(F),complete:!1,subjectSelectors:[
...l.selectors],subjectId:l.values,origin:{subjectId:l.values,selectors:[...l.selectors]}});Ui.set(t,n)}for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=ke.
getSourceFile(t);if(a)for(let o of zt(a)){let p=ct(o,V);if(p?.kind!=="component")continue;let l=tt(p.expression,j),h=$n(l?.get("encapsulation"));(h==="scoped"||
h==="shadow")&&xn.add(o),h!=="unknown"&&It.add(o),h==="shadow"&&Vt.add(o),h==="unknown"&&on.add(o),h==="unknown"&&Re(t,n,l.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let F=new Set;pn.set(o,F);let S=[];Bn.set(o,S);let T=(w,x=!1)=>{S.push(
{css:w,scss:x}),Jo(w,x),h==="global"&&Zi(w,x,!0);for(let P of(0,we.collectLocalClasses)(w,x))F.add(P),h==="global"&&nt.add(P)},y=l?.get("styles");if(ce&&y&&j.evaluate(
y).dynamic&&(tn=!0),y)for(let w of ht(y))!_(r,w.expression.getSourceFile().fileName)&&await zn(w.expression.getSourceFile().fileName)&&T(w.value);for(let w of["\
styleUrl","styleUrls"]){let x=l?.get(w);if(x){ce&&j.evaluate(x).dynamic&&(tn=!0);for(let P of Te(j.evaluate(x))){let C=await qn(t,P);if(!C){tn=!0;continue}Mi.set(
C.file,C.text),(h==="global"?Kn:Wn).add(C.file),T(C.text,C.file.endsWith(".scss"))}}}}}for(let[t,n]of c)if(/\.(css|scss)$/.test(t)&&(!Wn.has(t)||Kn.has(t))){Zi(
n,t.endsWith(".scss"));for(let a of(0,we.collectLocalClasses)(n,t.endsWith(".scss")))nt.add(a)}for(let t of Kn)for(let n of(0,we.collectLocalClasses)(Mi.get(t),
t.endsWith(".scss")))nt.add(n);for(let t of pn.values())for(let n of nt)t.add(n);let wn=ce&&B.default.resolve(u,ce.sourceRoot),Xn=ce&&wn!==void 0?Lo(ce,new Map(
[...c].filter(([t])=>/\.(css|scss)$/.test(t)).map(([t,n])=>[Kt(u,t),n])),[...Yi,...[...Bn.values()].flatMap(t=>t.map(n=>n.css))],v.customPropertyWrites,vn,!tn&&
i.source_roots.some(t=>_(B.default.resolve(u,t),wn))):void 0,Xi=new Map,eo=new Map,to=(t,n)=>{if(!t.parent)return!0;if(!(t.subject?.hostDetached||on.has(t.parent)))
return Vt.has(t.parent)?n:(n?eo:Xi).get(t.parent)};for(let t of[!1,!0]){let n=t?eo:Xi,a=!0;for(;a;){a=!1;for(let o of gn){if(n.has(o))continue;let p=(Dt.get(o)??
[]).map(h=>to(h,t)),l=p.every(h=>h===!0)?!0:p.every(h=>h===!1)?!1:void 0;l!==void 0&&(n.set(o,l),a=!0)}}}let no=new Set,io=new WeakMap,En=(t,n,a)=>{if(n.keyAlternatives?.
length){let S=io.get(n.selectors);if(S)return S.flatMap(y=>En(t,y,a));let T=[{...n,keyAlternatives:void 0}];for(let y of n.keyAlternatives){let w=[],x=!1;for(let P of T)
for(let C of y){if(w.length>=128){x=!0;continue}let M=Qt();Jt(M,P),Jt(M,C),M.keyBranch={},w.push(M)}if(T=w,x&&(v.customPropertyWrites="unknown",!no.has(a))){let P=a.
getSourceFile();Re(P.fileName,P.text,a.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
no.add(a)}}return io.set(n.selectors,T),T.flatMap(y=>En(t,y,a))}let o=[...t],p=new Set([...o,...n.selectors]),l=o.filter(S=>S.startsWith(".")),h=n.classAlternatives?.
map(S=>({classes:new Set([...S,...l]),identity:S})),F=[...p].filter(S=>S.startsWith("#"));return(h?.length?h:[void 0]).flatMap(S=>(F.length>1?F:[void 0]).map(T=>{
let y=[...p].filter(x=>(!S||!x.startsWith(".")||S.classes.has(x))&&(!T||!x.startsWith("#")||x===T)),w=new Set([...n.optional].filter(x=>y.includes(x)));if([...w].
some(x=>x.startsWith(".")))for(let x of y)x.startsWith(".")&&w.add(x);if([...w].some(x=>x.startsWith("#")))for(let x of y)x.startsWith("#")&&w.add(x);return{selectors:y,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...w],classBranch:S?.identity,idBranch:T,keyBranch:n.keyBranch}}))},
Mt=new Map;function oo(t,n=[]){let a=Mt.get(t);if(a)return a;let o=new Set(Fn.get(t)),p=Dt.get(t),l=(Ii.get(t)??[new ne.CssSelector]).map(T=>{let y=new Set;T.element&&
y.add(T.element);for(let w of T.classNames)y.add("."+w);for(let w=0;w<T.attrs.length;w+=2)T.attrs[w]==="id"&&T.attrs[w+1]&&y.add("#"+T.attrs[w+1]);return{id:{owner:t,
selector:T},values:new Map,selectors:y,state:dt(t)}}),h=128,S=(p?.length?p.every(T=>T.parent===t)?[...l,...p]:p:l).flatMap(T=>{let y=En([...o,...T.selectors],T.
state,t),w=Math.min(32,Math.floor(h/y.length)),x=T.parent&&T.subject&&n.length<8&&![...n,t].includes(T.parent),P=x?oo(T.parent,[...n,t]):[],C=P.filter(R=>R.depth<
8).slice(0,w),M=!!T.parent&&(!x||C.length<P.length);return h=Math.max(0,h-C.length*y.length),(C.length?C:[void 0]).flatMap(R=>y.map(q=>{let Y=R||y.length>1?{application:T.
id,parent:R?.id,variant:q}:T.id,$=Z=>T.subject?.hostDetached||T.parent&&on.has(T.parent)?void 0:T.parent&&Vt.has(T.parent)?Z:R?Z?R.facts.sharedStyles:R.facts.documentStyles:
to(T,Z);return{id:Y,owner:t,depth:R?R.depth+1:0,values:T.values,facts:{...q,applicationId:Y,host:!0,selectors:[":host",...q.selectors],documentStyles:$(!1),sharedStyles:$(
!0),untrackedSupply:M||!T.subject?.hostDetached&&R?.facts.untrackedSupply},parent:R&&T.subject?{context:R,subject:T.subject}:void 0}}))});return Mt.set(t,S),S}for(let t of gn)
oo(t);let so=(t,n)=>{let a=t.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(a.filter(o=>o.startsWith("#"))).size<=1&&a.length>0&&a.every(o=>n.selectors.includes(
o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},ao=new Map;function ei(t){let n=ao.get(t);if(n)return n;let a=new Map;for(let o of Yt.
get(t.owner)??[]){let p=En(o.selectors,o.bindings,t.owner);a.set(o.values,p.map(l=>({...l,applicationId:t.id,hostDetached:o.hostDetached,documentStyles:o.hostDetached||
on.has(t.owner)?void 0:Vt.has(t.owner)?!1:t.facts.documentStyles,sharedStyles:o.hostDetached||on.has(t.owner)?void 0:Vt.has(t.owner)?!0:t.facts.sharedStyles,subjectId:p.
length>1?{node:o.values,variant:l}:o.values})))}for(let o of Yt.get(t.owner)??[]){let p=o.ancestors.flatMap(l=>a.get(l.values)??[]);for(let l of a.get(o.values)??
[])l.nativeAncestors=p}return ao.set(t,a),a}let ro=new Map,uo=t=>{if(!t.parent)return[];let{context:n,subject:a}=t.parent;return(ei(n).get(a.values)??[]).filter(
o=>o.keyBranch===t.facts.keyBranch&&(!o.classBranch||!t.facts.classBranch||o.classBranch===t.facts.classBranch)&&(!o.idBranch||!t.facts.idBranch||o.idBranch===t.
facts.idBranch))},ti=t=>{let n=ro.get(t);return n||(n=Tn("",t.owner,xn.has(t.owner),[t]),ro.set(t,n)),n},ni=new Map,lo=new Map,co=new Map;for(let t of Mt.values())
for(let n of t)if(n.parent){let{context:a}=n.parent,o;if(n.facts.supply=p=>(o||(o=uo(n).map(h=>(0,we.customPropertyResolver)(ti(a),h,"incoming"))),{complete:!1,
candidates:o.map(h=>h(p)).flatMap(h=>h.candidates)}),It.has(n.owner))for(let p of uo(n)){if(p.sharedStyles!==!0)continue;let l=ni.get(p)??[];l.push(n),ni.set(p,
l),p.sameHost=h=>({complete:!1,candidates:l.flatMap(F=>{let S=lo.get(F);return S||(S=(0,we.customPropertyResolver)(ti(F),F.facts,"own"),lo.set(F,S)),S(h).candidates})})}}
for(let[t,n]of Dt)if(It.has(t)){for(let a of n)if(a.parent&&a.subject)for(let o of Mt.get(a.parent)??[])for(let p of ei(o).get(a.subject.values)??[])ni.get(p)?.
some(l=>l.owner===t)||(p.untrackedSupply=!0)}function Tn(t,n,a=!1,o){let p=[...Jn].filter(([R])=>R!==t).flatMap(([R,q])=>q.map(Y=>({...Y,shared:Qi.has(R)}))),l=new Set(
p.map(R=>R.name)),h=Sn||v.customPropertyWrites==="unknown"?"unknown":new Set([...v.customPropertyWrites??[],...l]),F=[],S=[],T=[],y=new Set,w=new Map,x=!n||!a&&
It.has(n),P=o??(n&&!x?Mt.get(n)??[]:[...Mt.values()].flat()),C=(R,q)=>!!n&&q.owner===n||(n?R.sharedStyles:R.documentStyles)===!0;for(let R of P){let q=R.id,Y=R.
facts,$=ei(R),Z=C(Y,R);if(!Z&&![...$.values()].some(W=>W.some(A=>C(A,R))))continue;S.push(Y),Z&&(!n||R.owner===n)&&y.add(Y);let H=a?{applicationId:q,host:!0,selectors:[
":host"]}:Y;for(let W of Ui.get(R.owner)??[]){let A=W.subjectId?$.get(W.subjectId)??[void 0]:[void 0];for(let D of A){if(D?!C(D,R):!Z)continue;let I=W.origin?.host?
[H]:W.origin?.subjectId===W.subjectId&&D?[D]:W.origin?.subjectId?$.get(W.origin.subjectId)??[W.origin]:[W.origin];for(let N of I)F.push({...W,applicationId:q,subjectId:D?.
subjectId??W.subjectId,subjectSelectors:D?.selectors??W.subjectSelectors,subjectClassesUnknown:D?.subjectClassesUnknown??W.subjectClassesUnknown,subjectIdUnknown:D?.
subjectIdUnknown??W.subjectIdUnknown,subjectOptionalSelectors:D?.subjectOptionalSelectors??W.subjectOptionalSelectors,complete:W.complete&&!l.has(W.name)&&(!D||
!D.subjectClassesUnknown&&!D.subjectIdUnknown&&!D.subjectOptionalSelectors?.length),origin:N?{...N,applicationId:q}:void 0})}}if(Z)for(let[W,A]of R.values)F.push(
{name:W,selector:":host",applicationId:q,origin:H,incomingHost:!0,values:sn(A),fragments:A.fragments,wholeValues:Rt(A),complete:!1});for(let W of $.values())for(let A of W)
if(C(A,R)){T.push(A),R.owner!==n&&!A.hostDetached&&It.has(R.owner)&&w.set(A,D=>{let I=co.get(R);return I||(I=(0,we.customPropertyResolver)(ti(R),R.facts),co.set(
R,I)),I(D)});for(let D of p)if((D.shared?A.sharedStyles:A.documentStyles)===!0&&D.selector&&D.value!==void 0&&so(D.selector,A))for(let I of A.selectors)F.push({
name:D.name,selector:I,values:[D.value],applicationId:q,complete:!1,subjectSelectors:A.selectors,subjectClassesUnknown:A.subjectClassesUnknown,subjectIdUnknown:A.
subjectIdUnknown,subjectOptionalSelectors:A.subjectOptionalSelectors,subjectId:A.subjectId,origin:A})}if(Z)for(let W of p)(W.shared?Y.sharedStyles:Y.documentStyles)===
!0&&W.selector&&W.value!==void 0&&so(W.selector,Y)&&F.push({name:W.name,selector:":host",applicationId:q,origin:H,values:[W.value],complete:!1})}if(!n)for(let R of p)
R.selector&&R.value!==void 0&&F.push({name:R.name,selector:R.selector,values:[R.value],complete:!1});let M=wn&&n&&_(wn,n.getSourceFile().fileName)&&It.has(n)&&!Vt.
has(n);return{...v,documentProperties:M?Xn?.lookup:void 0,customPropertyWrites:h,customPropertyValues:n?yt:v.customPropertyValues,registeredCustomProperties:vn,
scopedCustomProperties:F,componentStyles:a,hostSubjects:S,hostConsumers:y,nativeSubjects:T,hostInheritance:w,siblingStyles:n?Bn.get(n)?.filter(R=>R.css!==t):void 0}}
for(let[t,n]of[...c]){let o=function(y,w,x,P=nt){let C=j.evaluate(w),M=Te(C),R=L(t,n,y.getStart());for(let q of M)q==="style"?De(j.evaluate(x),"css","style",R,"",
v,P):q==="class"?De(j.evaluate(x),"class","class",R,"",v,P):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes(q)&&De(j.evaluate(x),"style",q,R);C.dynamic&&Re(t,n,y.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},p=function(y){return e.default.isPropertyAccessExpression(y)&&y.name.text==="style"&&!!(V.getTypeAtLocation(y).flags&(e.default.TypeFlags.
Any|e.default.TypeFlags.Unknown))},l=function(y,w,x){let P=V.getNonNullableType(V.getTypeAtLocation(w));V.getPropertyOfType(P,"finished")?.declarations?.some(M=>{
let R=M.getSourceFile().fileName;return e.default.isInterfaceDeclaration(M.parent)&&M.parent.name.text==="Animation"&&B.default.basename(R)==="lib.dom.d.ts"&&de.
some(q=>_(q,R))})&&(x&&V.getTypeAtLocation(x).flags&(e.default.TypeFlags.Null|e.default.TypeFlags.Undefined)||(s++,k(Qe(L(t,n,y.getStart()),"unresolved","warnin\
g","Review how DOM animation completion is used. The callback or following code may only update presentation.","Verify save and approval outcomes independently \
of animation completion, cancellation and reduced motion."))))},h=function(y,w,x){let P=ge(je(w),V);P?.name==="finished"&&l(y,P.receiver,x)},F=function(y){let w=je(
y.expression),x=ge(w,V);if(!x)return;let{name:P,receiver:C}=x;P==="then"&&y.arguments[0]&&h(y,C,y.arguments[0]),P==="addEventListener"&&y.arguments[0]&&y.arguments[1]&&
_e(y.arguments[0],V)==="finish"&&l(y,C,y.arguments[1]),P==="animate"&&y.arguments[1]&&Oi(C)&&Qo(y.arguments[1],L(t,n,y.getStart()))},S=function(y,w=nt){if(e.default.
isClassDeclaration(y)&&(w=pn.get(y)??nt),e.default.isAwaitExpression(y)&&h(y,y.expression),e.default.isCallExpression(y)&&F(y),e.default.isBinaryExpression(y)&&
[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.SyntaxKind.AmpersandAmpersandEqualsToken].
includes(y.operatorToken.kind)){let P=ge(je(y.left),V);P?.name==="onfinish"&&l(y,P.receiver,y.right)}let x=bi(y);if(x){let P=x.target,C=x.value;if(Me(P))De(C(),
"css","style",L(t,n,y.getStart()));else if(e.default.isPropertyAccessExpression(P)&&Me(P.expression))De(C(),P.name.text==="cssText"?"css":"style",P.name.text.replace(
/[A-Z]/g,M=>"-"+M.toLowerCase()),L(t,n,y.getStart()));else if(e.default.isElementAccessExpression(P)&&Me(P.expression)){let M=j.evaluate(P.argumentExpression),R=Te(
M);for(let q of new Set(R))De(C(),q==="cssText"?"css":"style",q,L(t,n,y.getStart()));(M.dynamic||!R.length)&&Re(t,n,y.getStart(),"Dynamic DOM style property can\
not be fully resolved; known names were inspected.")}else(e.default.isPropertyAccessExpression(P)||e.default.isElementAccessExpression(P))&&p(P.expression)&&Re(
t,n,y.getStart(),"DOM style target type is unavailable; this style assignment requires manual review.")}if(e.default.isCallExpression(y)&&ge(y.expression,V)){let P=ge(
y.expression,V),C=P.receiver,M=P.name,R=_t(y);if(R)for(let q of R)De(j.evaluate(q.value),q.name==="cssText"?"css":"style",q.name.replace(/[A-Z]/g,Y=>"-"+Y.toLowerCase()),
L(t,n,y.getStart()));if(M&&["insertRule","replaceSync","replace"].includes(M)&&Je(C)&&De(j.evaluate(y.arguments[0]),"css","style",L(t,n,y.getStart())),M==="setA\
ttributeNS"&&$e(C)&&o(y,y.arguments[1],y.arguments[2],w),M==="setAttribute"&&($e(C)?o(y,y.arguments[0],y.arguments[1],w):rt(C)&&o(y,y.arguments[1],y.arguments[2],
w)),M==="setProperty"&&Me(C)){let q=j.evaluate(y.arguments[0]),Y=Te(q);for(let $ of new Set(Y))De(j.evaluate(y.arguments[1]),"style",$,L(t,n,y.getStart()));(q.dynamic||
!Y.length)&&Re(t,n,y.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}if(M==="setProperty"&&!Me(C)&&p(C)&&Re(t,n,y.
getStart(),"DOM style target type is unavailable; this setProperty call requires manual review."),M==="setStyle"&&rt(C)){let q=j.evaluate(y.arguments[1]),Y=Te(q);
for(let $ of new Set(Y))De(j.evaluate(y.arguments[2]),"style",$,L(t,n,y.getStart()));(q.dynamic||!Y.length)&&Re(t,n,y.getStart(),"Dynamic Renderer2 style proper\
ty cannot be fully resolved; known names were inspected.")}M&&["setOption","setPaintProperty"].includes(M)&&Re(t,n,y.getStart(),"Styling inside an external rend\
ering engine requires manual review.")}e.default.forEachChild(y,P=>S(P,w))};var ws=o,Es=p,Ts=l,ks=h,Cs=F,Xo=S;if(!t.endsWith(".ts"))continue;let a=ke.getSourceFile(
t);if(a){for(let y of zt(a)){let w=ct(y,V);if(!w)continue;let x=pn.get(y)??nt,P=Nn(w.expression),C=tt(P,j);if(!C){Re(t,n,w.expression.getStart(),"Angular decora\
tor metadata cannot be resolved statically.");continue}e.default.isObjectLiteralExpression(P)&&P.properties.some(H=>!e.default.isShorthandPropertyAssignment(H)&&
(!e.default.isPropertyAssignment(H)||!pe(H.name)))&&Re(t,n,w.expression.getStart(),"Angular metadata includes unsupported spread or computed fields.");let M=new Map;
for(let H of y.members){let W=pe(H.name);W&&e.default.isPropertyDeclaration(H)&&H.initializer?M.set(W,H.initializer):W&&e.default.isMethodDeclaration(H)&&e.default.
isIdentifier(H.name)&&M.set(W,H.name)}let R=(H,W=new Set)=>{if(W.has(H)){Re(t,n,H.getStart(),"Cyclic Angular import metadata cannot be resolved.");return}if(W=new Set(
W).add(H),e.default.isArrayLiteralExpression(H)){for(let E of H.elements)R(e.default.isSpreadElement(E)?E.expression:E,W);return}let A=ki(H);if(A){R(A,W);return}
let D=Ht(j.symbol(H)),I=D?.valueDeclaration??D?.declarations?.[0],N=Ci(I);if(N){R(N,W);return}I&&e.default.isClassDeclaration(I)&&(ct(I,V)||On(I)||Ei(I)||I.members.
some(E=>["\u0275cmp","\u0275dir","\u0275mod"].includes(pe(E.name)??"")))||k(Qe(L(t,n,H.getStart()),"unresolved","warning","Imported Angular declaration/module m\
etadata is unavailable; attribute directive coverage is incomplete.",jn))},q=C.get("imports");q&&R(q);let Y=Di(y,C);w.kind==="component"&&Y.incompleteModule&&k(
Qe(L(t,n,(q??C.get("standalone")??w.expression).getStart()),"source-error","error","Angular NgModule scope is incomplete, so directive coverage cannot be establ\
ished.","Include the declaring module in checks.source_roots and use statically resolvable NgModule imports and exports."));let $=C.get("selector");$&&j.evaluate(
$).dynamic&&Re(t,n,$.getStart(),"Angular selector cannot be fully resolved.");for(let H of["template","styles","templateUrl","styleUrl","styleUrls"]){let W=C.get(
H);if(!W)continue;let A=j.evaluate(W);A.dynamic&&Re(t,n,W.getStart(),`Angular ${H} cannot be fully resolved.`);for(let D of Te(A))if(H==="template"){let I=Gt(W,
D),N=I?.getSourceFile();if(N&&(_(r,N.fileName)||!await zn(N.fileName)))continue;fn(N?.fileName??t,N?.text??n,D,W.getStart(),M,Y,I?ji(I):void 0,x,y)}else if(H!==
"styles"){let I=await qn(t,D);if(I)if(H==="templateUrl")fn(I.file,I.text,I.text,0,M,Y,void 0,x,y);else{let N=`${I.file}:${t}:${y.getStart()}`;Ri.has(N)||(Ri.add(
N),(0,we.checkCSS)(I.text,L(I.file,I.text),Tn(I.text,y,xn.has(y)),I.file.endsWith(".scss")))}}if(H==="styles")for(let D of ht(W)){let I=D.expression.getSourceFile();
if(_(r,I.fileName)||!await zn(I.fileName))continue;let N=Gt(D.expression,D.value),E=N?.getStart()??D.expression.getStart(),K=`${I.fileName}:${E}:${D.value}:${t}\
:${y.getStart()}`;if(Bi.has(K))continue;Bi.add(K);let J=N?ji(N):void 0,ue={...Tn(D.value,y,xn.has(y)),emit:le=>{let xe=le;if(J){let ut=D.value.split(`
`).slice(0,le.line-1).reduce((lt,Ft)=>lt+Ft.length+1,0)+le.column-1,ye=I.text.slice(0,J(ut));xe={...le,line:ye.split(`
`).length,column:ye.length-ye.lastIndexOf(`
`)}}v.emit(D.fragments&&xe.rule==="parse-error"?{...xe,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+xe.message}:xe)}};
(0,we.checkCSS)(D.value,N?L(I.fileName,D.value):L(I.fileName,I.text,E),ue)}}let Z=C.get("host");if(Z){let H=j.evaluate(Z);H.dynamic&&Re(t,n,Z.getStart(),"Angula\
r host metadata cannot be fully resolved.");for(let W of H.values)if(W&&typeof W=="object"&&!Array.isArray(W))for(let[A,D]of Object.entries(W)){let I=L(t,n,Z.getStart());
A==="class"?De({values:[D],dynamic:D===Ce},"class","",I,"",v,x):A==="style"?De({values:[D],dynamic:D===Ce},"css","",I,"",v,x):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test(A)&&(typeof D=="string"?fn(t,n,`<div ${A}="${D.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,Z.getStart(),M,Y,void 0,x,y,!0):Re(t,n,Z.getStart(),
`Cannot resolve host binding ${A}.`))}}for(let H of y.members)for(let W of Et(H)){if(!e.default.isCallExpression(W.expression))continue;let A=Ue(W.expression.expression,
a,V);if(A!=="HostBinding"){!A&&V.getTypeAtLocation(W.expression.expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&Re(t,n,H.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let D=vi(W.expression,H),I=L(t,n,H.getStart());(D.dynamic||!D.values.
length)&&Re(t,n,H.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let N of new Set(Te(D))){let E=N;if(E==="class"||
E==="style"||E.startsWith("style.")||E.startsWith("class."))if(E.startsWith("class.")){let K=e.default.isPropertyDeclaration(H)&&H.modifiers?.some(J=>J.kind===e.default.
SyntaxKind.ReadonlyKeyword)?j.evaluate(H.initializer):void 0;(!K||K.dynamic||K.values.some(it))&&(0,we.checkClasses)(E.slice(6),I,v,x)}else if(e.default.isPropertyDeclaration(
H)){let[K,J]=E.startsWith("style.")?E.slice(6).split("."):["",""];De(j.declarationValue(H),E==="class"?"class":E==="style"?"css":"style",K,I,J,v,x)}else Re(t,n,
H.getStart(),`Computed HostBinding ${E} cannot be resolved.`)}}}S(a)}}for(let[t,n]of c)if(!dn.has(t)&&(t.endsWith(".html")&&fn(t,n,n,0),/\.(css|scss)$/.test(t))){
let a=Tn(n);Xn?.partials.has(Kt(u,t))&&!Wn.has(t)&&(a.documentProperties=Xn.lookup),(0,we.checkCSS)(n,L(t,n),a,t.endsWith(".scss"))}if(z)for(let[t,n]of c){if(!t.
endsWith(".ts"))continue;let a=ke.getSourceFile(t);a&&z.typescript(a,V,Q(t,n,n,o=>o),gi)}let ii=new Set;for(let t of i.exceptions){let n=d.filter(a=>a.file===t.
file&&a.rule===t.rule&&(a.rule.startsWith("i18n-")?a.source===t.source:a.source.includes(t.source))&&(t.line===void 0||a.line===t.line)&&(t.column===void 0||a.column===
t.column));if(!(0,Ne.isExceptableRule)(t.rule)||n.length!==1||ii.has(n[0]))O(B.default.resolve(u,t.file),"exception-error",`Exception must match exactly one uns\
uppressed diagnostic: ${t.rule} (${n.length} matches).`,t.source);else{let a=n[0];ii.add(a);let{baseline_context:o,baseline_subject:p,...l}=a;m.push({...l,exception:t.
reason})}}let an;if(f.baselinePath!==void 0){let t=B.default.resolve(u,f.baselinePath);if(B.default.isAbsolute(f.baselinePath)||f.baselinePath.split("/").some(n=>!n||
n==="."||n===".."||Wt.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(f.baselinePath))O(t,"baseline-error","Use a normalized project-relative path for the diagnostic b\
aseline.");else{let n=await X(t);if(n!==void 0)try{an=(0,Ne.readBaseline)(n)}catch(a){O(t,"baseline-error",`Cannot use source baseline: ${a.message}`)}}}let oi=[],
ft=[];for(let t of d){if(ii.has(t))continue;if(t.severity!=="error"||!(0,Ne.isExceptableRule)(t.rule)){ft.push(t);continue}let n=ke.getSourceFile(B.default.resolve(
u,t.file)),a=n?(0,Ne.typescriptBaselineContext)(n,t.line,t.column):[],o=t.baseline_subject?(0,Ne.withBaselineContext)(t,...a):{...t,baseline_context:null};if(!an||
!o.baseline_context){ft.push(o);continue}let p=(0,Ne.fingerprint)(o),l=an.get(p)??0;l>0?(an.set(p,l-1),oi.push(o)):ft.push(o)}let si=(t,n)=>t.file.localeCompare(
n.file)||t.line-n.line||t.column-n.column||t.rule.localeCompare(n.rule)||t.message.localeCompare(n.message);ft.sort(si),m.sort(si),oi.sort(si);let po=!ft.some(t=>t.
severity==="error");return{status:po?ft.length?"warnings":"passed":"failed",valid:po,files:c.size+[...dn].filter(t=>!We(t)).length,checked:s,diagnostics:ft,exceptions:m,
source_roots:i.source_roots,...(0,Ko.propertyWarnings)(ft,b),...an?{existing_diagnostics:oi}:{},...ae.length?{excluded_projects:ae}:{}}}0&&(module.exports={angularDeclarations,checkSources});
