"use strict";var es=Object.create;var kn=Object.defineProperty;var ts=Object.getOwnPropertyDescriptor;var ns=Object.getOwnPropertyNames;var is=Object.getPrototypeOf,os=Object.prototype.hasOwnProperty;var Cn=(f,i)=>()=>{try{return i||f((i={exports:{}}).exports,i),i.exports}catch(u){throw i=0,u}},ss=(f,i)=>{for(var u in i)kn(f,u,{get:i[u],enumerable:!0})},mo=(f,i,u,r)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let c of ns(i))!os.call(f,c)&&c!==u&&kn(f,c,{get:()=>i[c],enumerable:!(r=ts(i,c))||r.enumerable});return f};var Be=(f,i,u)=>(u=f!=null?es(is(f)):{},mo(i||!f||!f.__esModule?kn(u,"default",{value:f,enumerable:!0}):u,f)),as=f=>mo(kn({},"__esModule",{value:!0}),f);var un=Cn((Ps,go)=>{go.exports=require("./runtime.cjs").compiler("typescript")});var An=Cn((Ds,ho)=>{ho.exports=require("./vendor/postcss.cjs").postcss});var ui=Cn((Ns,yo)=>{yo.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var bo=Cn((Is,Fo)=>{Fo.exports=require("./runtime.cjs").compiler("@angular/compiler")});var xs={};ss(xs,{angularDeclarations:()=>vs,checkSources:()=>Ss});module.exports=as(xs);var Et=Be(require("node:fs/promises"),1),je=Be(require("node:fs"),1),K=Be(require("node:path"),1),
e=Be(un(),1),Tt=Be(An(),1),di=Be(ui(),1),te=Be(bo(),1),Se=require("./styles.cjs");var vo=require("./vendor/tailwindcss.cjs"),So=Be(An(),1),xo=Be(require("./vendor/postcss-selector-parser.cjs"),1),Ln=Be(require("./vendor/postcss-value-parser.cjs"),1),
wo=require("./styles.cjs"),rs;function Eo(){return rs??=(async()=>{let f=await(0,vo.__unstable__loadDesignSystem)(""),i=[...f.utilities.keys("static"),...f.utilities.
keys("functional"),...(0,wo.fallbackUtilityRoots)()],u=new Map;return Object.assign(r=>{if(u.has(r))return u.get(r);let c=f.candidatesToCss([r])[0];if(!c){u.set(
r,void 0);return}let d=So.default.parse(c),m=[];d.walkDecls(U=>{let z=U.parent;for(;z;){if(z.type==="rule"){let Q=!1;if((0,xo.default)(ae=>ae.walkClasses(X=>{X.
value===r&&(Q=!0)})).processSync(z.selector),Q){m.push(U);break}}z=z.parent}});let s=f.parseCandidate(r)[0],g=s?.kind==="arbitrary"?s.value:s?.kind==="functiona\
l"&&s.value?.kind==="arbitrary"?s.value.value:void 0,A=new Set,b=s?.kind==="functional"||s?.kind==="arbitrary"?s.modifier:void 0,v=[g,b?.kind==="arbitrary"?b.value:
void 0].filter(U=>U!==void 0).join(" ");(0,Ln.default)(v).walk(U=>{if(U.type==="function"&&U.value==="var"){let z=U.nodes.find(Q=>Q.type==="word")?.value;z&&A.add(
z)}});let P=new Map(m.filter(U=>U.prop.startsWith("--tw-")).map(U=>[U.prop,U.value])),B=(U,z=new Set)=>{let Q=(0,Ln.default)(U);return Q.walk(ae=>{if(ae.type!==
"function"||ae.value!=="var")return;let X=ae.nodes.find(de=>de.type==="word")?.value;if(!X?.startsWith("--tw-")||A.has(X))return;let ue=ae.nodes.findIndex(de=>de.
type==="div"&&de.value===","),se=ue<0?"":Ln.default.stringify(ae.nodes.slice(ue+1)),re=z.has(X)?"":B(P.get(X)??se,new Set([...z,X]));return Object.assign(ae,{type:"\
word",value:re}),!1}),Q.toString()},J=[];for(let U of m){if(U.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(U.value)&&m.some(Q=>/^--tw-mask-.*-(size|position|color)$/.
test(Q.prop)))continue;if(!U.prop.startsWith("--tw-")){J.push([U.prop,B(U.value)]);continue}let z;if(/^--tw-gradient-(from|via|to)$/.test(U.prop))z="color";else if(U.
prop.endsWith("-color"))z="color";else if(/^--tw-mask-.*-position$/.test(U.prop))z="mask-position";else if(/^--tw-mask-.*-size$/.test(U.prop))z="mask-size";else if(/^--tw-gradient-.*-position$/.
test(U.prop))z="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(U.prop)&&g!==void 0){J.push(["outline-width",g]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(U.prop)?z=U.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(U.prop)?z="transform":U.prop==="--tw-font-weight"?z="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(U.prop)?z="box-shadow":U.prop==="--tw-text-shadow"?z="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(U.prop)&&(z="filter");z&&J.push([z,B(U.value)])}return u.set(r,J),J},{disjointClassPrefix:r=>{if(!/^[a-z]+-$/.test(r))return!1;let c=r.slice(0,-1);return!i.
some(d=>d===c||d.startsWith(`${c}-`))},variantThresholds:r=>{let c=f.parseVariant(r);for(;c?.kind==="compound";)c=c.variant;return c?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(c.root)&&c.value?.kind==="arbitrary"?[c.value.value]:[]}})})()}var ne=Be(un(),1),Ke=f=>{for(;ne.default.isParenthesizedExpression(f)||ne.default.isAsExpression(f)||ne.default.isTypeAssertionExpression(f)||ne.default.isNonNullExpression(
f)||ne.default.isSatisfiesExpression(f);)f=f.expression;return f};function li(f){let i=Ke(f);return ne.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&ne.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===ne.default.SyntaxKind.ThisKeyword&&!i.
expression.questionDotToken?i:void 0}function us(f,i){let u=li(f),r=li(i);return!!u&&!!r&&u.expression.name.text===r.expression.name.text}function ls(f){return ne.default.
isBlock(f)?f.statements.length===1&&ne.default.isReturnStatement(f.statements[0])&&f.statements[0].expression?Ke(f.statements[0].expression):void 0:Ke(f)}function ln(f,i){
let u=Ke(f);return ne.default.isIdentifier(u)&&u.text===i}function Bt(f,i){let u=Ke(f);return ne.default.isBinaryExpression(u)&&u.operatorToken.kind===i?u:void 0}
function ci(f,i){let u=Ke(f);return ne.default.isStringLiteralLike(u)&&u.text===i}function To(f){return Ke(f).kind===ne.default.SyntaxKind.NullKeyword}function cs(f,i){
if(!ne.default.isIfStatement(f)||f.elseStatement)return!1;let u=Bt(f.expression,ne.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Bt(u.left,ne.default.SyntaxKind.
EqualsEqualsToken),c=Bt(u.right,ne.default.SyntaxKind.EqualsEqualsEqualsToken),d=ne.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.
statements[0]:f.thenStatement;return!!r&&ln(r.left,i)&&To(r.right)&&!!c&&ln(c.left,i)&&ci(c.right,"")&&ne.default.isReturnStatement(d)&&!!d.expression&&ci(d.expression,
"")}function ds(f){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(f.text);if(!i)return!1;let u=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
r=i[1];for(let c=0;c<r.length;c++){let d=r[c];if(!u.has(d))return!1;if(r[c+1]==="-"&&c+2<r.length){let m=r[c+2],s=d.charCodeAt(0),g=m.charCodeAt(0);if(s>g)return!1;
for(let A=s;A<=g;A++)if(!u.has(String.fromCharCode(A)))return!1;c+=2}}return!0}function ps(f,i){if(!ne.default.isIfStatement(f)||f.elseStatement)return!1;let u=Bt(
f.expression,ne.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Bt(u.left,ne.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!r||!ne.default.isTypeOfExpression(
Ke(r.left))||!ln(Ke(r.left).expression,i)||!ci(r.right,"string"))return!1;let c=Ke(u.right);if(!ne.default.isPrefixUnaryExpression(c)||c.operator!==ne.default.SyntaxKind.
ExclamationToken)return!1;let d=Ke(c.operand);if(!ne.default.isCallExpression(d)||d.arguments.length!==1||!ln(d.arguments[0],i)||d.questionDotToken||!ne.default.
isPropertyAccessExpression(d.expression)||d.expression.name.text!=="test")return!1;let m=Ke(d.expression.expression);if(!ne.default.isRegularExpressionLiteral(m)||
!ds(m))return!1;let s=ne.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.statements[0]:f.thenStatement;return ne.default.
isThrowStatement(s)}function fs(f,i){if(!ne.default.isBlock(f))return!1;let u=f.statements;if(u.length!==3&&u.length!==4)return!1;let r=u[0];if(!ne.default.isVariableStatement(
r)||!(r.declarationList.flags&ne.default.NodeFlags.Const)||r.declarationList.declarations.length!==1)return!1;let c=r.declarationList.declarations[0];if(!ne.default.
isIdentifier(c.name)||!c.initializer||!i.isTrustedInputRead(Ke(c.initializer)))return!1;let d=c.name.text,m=1;if(u.length===4&&!cs(u[m++],d)||!ps(u[m++],d))return!1;
let s=u[m];return ne.default.isReturnStatement(s)&&!!s.expression&&ln(s.expression,d)}function ko(f,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)
return!1;let u=ls(f);if(!u||!ne.default.isConditionalExpression(u)||!To(u.whenFalse))return!1;let r=li(u.condition),c=Bt(u.whenTrue,ne.default.SyntaxKind.PlusToken);
if(!r||!c||!us(r,c.right)||!ne.default.isStringLiteralLike(Ke(c.left)))return!1;let d=Ke(c.left).text;if(!i.utilities.disjointClassPrefix(d))return!1;let m=i.resolveComputed(
r);return!!m&&fs(m,i)}var Wt=Be(require("node:path"),1),Co=Be(An(),1),Ao=Be(ui(),1);function Lo(f,i,u,r,c,d){let m=new Set(f.entries);if(![...m].some(z=>i.has(z)))return;let s=new Set,g=new Map,A=new Set,b=new Set,v=new Set(c),P=d&&r!=="unknown"&&
f.entries.every(z=>i.has(z));function B(z,Q,ae){try{let X=ae?Ao.default.parse(z):Co.default.parse(z);/\$|#\{|\\/.test(z)&&(P=!1),X.walkAtRules(ue=>{if(ue.name.toLowerCase()===
"property"&&v.add(ue.params.trim()),m.has(Q)&&ae&&ue.parent===X&&ue.name==="use"){let se=/^(['"])(\.\/[\w/-]+)\1$/.exec(ue.params);if(se){let re=Wt.default.posix.
join(Wt.default.posix.dirname(Q),se[2]),de=Wt.default.posix.join(Wt.default.posix.dirname(re),"_"+Wt.default.posix.basename(re)+".scss");i.has(de)&&!i.has(re+".\
scss")&&s.add(de)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(ue.name)&&(P=!1)}),X.walkDecls(ue=>{let se=ue.prop;if(!se.startsWith(
"--"))return;let re=ue.parent;if(!m.has(Q)||re?.type!=="rule"||re.parent!==X||re.selector!==":root"){b.add(se);return}g.has(se)&&A.add(se);let de=ue.source.start;
g.set(se,{value:ue.value.trim(),root:{name:se,file:Q,line:de.line,column:de.column}})})}catch{P=!1}}for(let[z,Q]of i)B(Q,z,z.endsWith(".scss"));for(let z of u)B(
z,"",!0);let J=z=>{let Q=g.get(z),ae=Q?.value;return!Q||!ae||A.has(z)||v.has(z)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(ae)||/\$|#\{|\\/.test(ae)?
{complete:!1,candidates:[]}:{complete:P&&!b.has(z)&&r!=="unknown"&&!r.has(z),candidates:[{value:ae,resolve:J,root:Q.root}]}};return{lookup:z=>b.has(z)||r!=="unk\
nown"&&r.has(z)?{complete:!1,candidates:[]}:J(z),partials:s}}var Ko=require("./report.cjs");var wt=Be(require("node:path"),1),he=Be(un(),1);var ms=["circle-check","circle-alert","info","search","x","chevron-right","chevron-down","copy","calendar","menu","plus","loader-circle"],Po=[...ms,"folder"],Do="\
icons/lucide.ts";var Pn={basic:["action-control","core","forms","interaction","layout","disclosure","step-navigation","page-frame","navigation","async-region","execution","feedb\
ack","data-table","selection","display","file-upload","dialog","dialog-variants","action-tools","navigation-menus","containers","overlays","notices","content","\
form-controls","date-controls","form-workflow","filters","collections","sortable-list","motion","trees","advanced-table","media","boards","file-browser","messag\
ing","feature-models"],specialist:["map","chart","gantt","pdf-viewer","spreadsheet","diagram","scheduler","agenda","code-editor","rich-text-editor","markdown-ed\
itor","diff-viewer","json-viewer","qr-code","barcode"],named:{dialog:["Dialog","DialogTemplate","DialogCloseRequest","DialogCloseReason","DialogResult","DialogC\
ontext"]}};var No=Pn.named;function Io(f){return["icons.ts","icons/defaults.ts",...Po.map(i=>`icons/${i}.ts`),...Pn.basic.map(i=>i+".ts"),...f.icons?.lucide_interop?[Do]:[],
...Pn.specialist.map(i=>i+".ts"),"index.ts"]}function Vo(f){let{angularOutput:i,config:u,compilerHost:r,compilerOptions:c,resolutionCache:d,checker:m,fileKey:s,within:g,projectPath:A,resolveModule:b,warn:v}=f,
P=Io(u).map(se=>wt.default.join(i,se)),B=new Set(P.map(s)),J=s(wt.default.join(i,"index.ts")),U=new Map(Object.entries(No).map(([se,re])=>[s(wt.default.join(i,se+
".ts")),new Set(re)]));function z(se,re){return Q(se.text,re,se)}function Q(se,re,de){return b(se,re,de)?.resolvedFileName}let ae;function X(){if(ae)return ae;ae=
new Map;let se=new Map;function re(le){let G=s(le),ee=se.get(G);if(ee)return ee;let ge=[];if(se.set(G,ge),!r.fileExists(le))return ge;let ye=r.readFile(le);if(ye===
void 0)return ge;let pe=he.default.createSourceFile(le,ye,{languageVersion:he.default.ScriptTarget.Latest,impliedNodeFormat:he.default.getImpliedNodeFormatForFile(
le,d.getPackageJsonInfoCache(),r,c)},!0);for(let Fe of pe.statements){if(!he.default.isExportDeclaration(Fe)||!Fe.moduleSpecifier||!he.default.isStringLiteralLike(
Fe.moduleSpecifier)||Fe.exportClause&&!he.default.isNamedExports(Fe.exportClause))continue;let Ae=z(Fe.moduleSpecifier,pe);!Ae||!g(i,Ae)||ge.push({target:Ae,names:Fe.
exportClause&&new Map(Fe.exportClause.elements.map(xe=>[xe.name.text,(xe.propertyName??xe.name).text]))})}return ge}for(let le of P){let ge=function(ye,pe,Fe){let Ae=s(
ye),xe=G.get(Ae);xe||(xe=new Map,G.set(Ae,xe)),(pe===Fe||!xe.has(pe))&&xe.set(pe,Fe)};var de=ge;let G=new Map,ee=U.get(s(le));for(let{target:ye,names:pe}of re(le))
if(pe){for(let[Fe,Ae]of pe)if(!(ee&&!ee.has(Fe))){ge(ye,Ae,Fe);for(let xe of re(ye)){let rt=xe.names?xe.names.get(Ae):Ae;rt&&ge(xe.target,rt,Fe)}}}ae.set(le,G)}
return ae}function ue(se,re,de){let le=m.getSymbolAtLocation(se),G=[];if(le&&le.flags&he.default.SymbolFlags.Module)for(let ee of m.getExportsOfModule(le)){if(!re.
includes(ee.name))continue;let ge=ee.flags&he.default.SymbolFlags.Alias?m.getAliasedSymbol(ee):ee,ye=ge.declarations?.[0]?.getSourceFile().fileName;ye&&g(i,ye)&&
s(ye)!==de&&G.push({imported:ee.name,original:ge.name,key:s(ye)})}return G}return function(re){function de(G,ee=[],ge=!1){let ye=b(G.text,re,G);ge||f.reviewValueImport(
re,G,ye);let pe=ye?.resolvedFileName;if(!pe||!g(i,pe))return;let Fe=s(pe);if(B.has(Fe)){let xe=U.get(Fe);if(!xe||ee.length&&ee.every(rt=>xe.has(rt)))return;v(re,
G,`Only named public exports are supported from ${A(pe)}.`,`Use named imports or re-exports of: ${[...xe].join(", ")}.`);return}let Ae="Use a public API where a\
vailable, or request a public export for this dependency.";if(ee.length){let xe=new Map,rt=ue(G,ee,Fe),At;for(let[we,ze]of X()){let We=s(we),qe=U.get(We),Le=new Map(
ze.get(Fe));for(let{imported:ke,original:I,key:W}of rt){let dt=W===We?I:ze.get(W)?.get(I);dt&&(!qe||qe.has(dt))&&!Le.has(ke)&&Le.set(ke,dt)}if(!ee.some(ke=>Le.has(
ke)))continue;let et=wt.default.relative(wt.default.dirname(re.fileName),we).split(wt.default.sep).join("/").replace(/\.ts$/,""),Lt=et.startsWith("../")?et:"./"+
et,$t=(G.text.endsWith(".js")?[Lt+".js",Lt]:[Lt,Lt+".js"]).find(ke=>{let I=Q(ke,re,G);return I!==void 0&&s(I)===We});$t&&(We!==J?xe.set($t,Le):ee.every(ke=>Le.has(
ke))&&(At=$t))}let be=[...xe].find(([,we])=>ee.every(ze=>we.has(ze))),Re=ee.map(we=>[...xe].find(([,ze])=>ze.has(we)));if(be){let[we,ze]=be,We=ee.map(qe=>ze.get(
qe)===qe?qe:`${ze.get(qe)} as ${qe}`);Ae=ee.every(qe=>ze.get(qe)===qe)?`Import the same names from '${we}' instead.`:`Use the public exports { ${We.join(", ")} \
} from '${we}'. Keep your local aliases.`}else Re.every(we=>we!==void 0)?Ae="Split the import by feature: "+Re.map(([we,ze],We)=>`${ze.get(ee[We])} from '${we}'`).
join(", ")+".":At&&(Ae=`Use '${At}' only if the app resolves all specialist dependencies. Otherwise request a feature entry.`)}v(re,G,`Import resolves to intern\
al generated file ${A(pe)}.`,Ae)}function le(G){if(he.default.isImportDeclaration(G)&&he.default.isStringLiteralLike(G.moduleSpecifier)){let ee=G.importClause?.
namedBindings,ge=ee&&he.default.isNamedImports(ee)&&!G.importClause?.name?ee.elements:void 0,ye=G.importClause?.isTypeOnly||!!ge?.length&&ge.every(pe=>pe.isTypeOnly);
de(G.moduleSpecifier,ge?.map(pe=>(pe.propertyName??pe.name).text),ye)}if(he.default.isExportDeclaration(G)&&G.moduleSpecifier&&he.default.isStringLiteralLike(G.
moduleSpecifier)){let ee=G.exportClause,ge=ee&&he.default.isNamedExports(ee)?ee.elements:void 0,ye=G.isTypeOnly||!!ge?.length&&ge.every(pe=>pe.isTypeOnly);de(G.
moduleSpecifier,ge?.map(pe=>(pe.propertyName??pe.name).text),ye)}if(he.default.isImportTypeNode(G)&&he.default.isLiteralTypeNode(G.argument)&&he.default.isStringLiteralLike(
G.argument.literal)){let ee=G.qualifier;for(;ee&&he.default.isQualifiedName(ee);)ee=ee.left;de(G.argument.literal,ee?[ee.text]:[],!0)}he.default.isCallExpression(
G)&&G.expression.kind===he.default.SyntaxKind.ImportKeyword&&G.arguments[0]&&he.default.isStringLiteralLike(G.arguments[0])&&de(G.arguments[0]),he.default.isImportEqualsDeclaration(
G)&&he.default.isExternalModuleReference(G.moduleReference)&&G.moduleReference.expression&&he.default.isStringLiteralLike(G.moduleReference.expression)&&de(G.moduleReference.
expression,[],G.isTypeOnly),he.default.forEachChild(G,le)}le(re)}}var oe=Be(un(),1);function Ro(f,i,u){if(!u||!oe.default.isForStatement(f)||i.statements.at(-2)!==f||!oe.default.isThrowStatement(i.statements.at(-1)))return;let r=X=>{
for(;oe.default.isParenthesizedExpression(X)||oe.default.isAsExpression(X)||oe.default.isTypeAssertionExpression(X)||oe.default.isNonNullExpression(X)||oe.default.
isSatisfiesExpression(X);)X=X.expression;return X},c=(X,ue)=>u.getSymbolAtLocation(X)===u.getSymbolAtLocation(ue)&&!!u.getSymbolAtLocation(X),d=f.initializer,m=f.
condition,s=f.incrementor;if(!d||!oe.default.isVariableDeclarationList(d)||!(d.flags&oe.default.NodeFlags.Let)||d.declarations.length!==1)return;let g=d.declarations[0];
if(!oe.default.isIdentifier(g.name)||!g.initializer||!oe.default.isNumericLiteral(g.initializer)||Number(g.initializer.text)!==0||!m||!oe.default.isBinaryExpression(
m)||m.operatorToken.kind!==oe.default.SyntaxKind.LessThanToken||!oe.default.isIdentifier(m.left)||!c(m.left,g.name))return;let A=r(m.right);if(!oe.default.isPropertyAccessExpression(
A)||A.name.text!=="length"||!oe.default.isIdentifier(A.expression)||!s||!(oe.default.isPostfixUnaryExpression(s)||oe.default.isPrefixUnaryExpression(s))||s.operator!==
oe.default.SyntaxKind.PlusPlusToken||!oe.default.isIdentifier(s.operand)||!c(s.operand,g.name)||!oe.default.isBlock(f.statement)||f.statement.statements.length!==
2)return;let[b,v]=f.statement.statements;if(!b||!oe.default.isVariableStatement(b)||!(b.declarationList.flags&oe.default.NodeFlags.Const)||b.declarationList.declarations.
length!==1)return;let P=b.declarationList.declarations[0];if(!oe.default.isIdentifier(P.name)||!P.initializer)return;let B=r(P.initializer);if(!oe.default.isElementAccessExpression(
B)||!oe.default.isIdentifier(B.expression)||!c(B.expression,A.expression)||!oe.default.isIdentifier(B.argumentExpression)||!c(B.argumentExpression,g.name)||!v||
!oe.default.isIfStatement(v)||v.elseStatement)return;let J=r(v.expression);if(!oe.default.isBinaryExpression(J)||J.operatorToken.kind!==oe.default.SyntaxKind.EqualsEqualsEqualsToken||
!oe.default.isIdentifier(J.left)||!oe.default.isIdentifier(J.right))return;let U=c(J.left,P.name)?J.right:c(J.right,P.name)?J.left:void 0;if(!U||c(U,P.name)||c(
U,g.name))return;let z=u.getSymbolAtLocation(U)?.valueDeclaration;if(!z||!(oe.default.isParameter(z)||oe.default.isVariableDeclaration(z)))return;let Q=v.thenStatement;
if(oe.default.isBlock(Q)){if(Q.statements.length!==1)return;Q=Q.statements[0]}if(!oe.default.isReturnStatement(Q)||!Q.expression)return;let ae=r(Q.expression);if(!(!oe.default.
isIdentifier(ae)||!c(ae,P.name)))return{collection:A.expression,input:U}}var Ie=require("./application.cjs");var Mo={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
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
"uiFoundation.diffViewer.searchDifferences":{},"uiFoundation.diffViewer.unableToCopyTryAgain":{},"uiFoundation.execution.approve":{},"uiFoundation.execution.app\
roving":{},"uiFoundation.execution.checking":{},"uiFoundation.execution.failed":{},"uiFoundation.execution.inspect":{},"uiFoundation.execution.partial":{},"uiFo\
undation.execution.progress":{count:["number"]},"uiFoundation.execution.retry":{},"uiFoundation.execution.retrying":{},"uiFoundation.execution.return":{},"uiFou\
ndation.execution.returned":{},"uiFoundation.execution.returning":{},"uiFoundation.execution.review":{},"uiFoundation.execution.running":{},"uiFoundation.execut\
ion.succeeded":{},"uiFoundation.execution.unknown":{},"uiFoundation.fileExplorer.actionRegionLabel":{label:["string"]},"uiFoundation.fileExplorer.checkTheFolder\
Structure":{},"uiFoundation.fileExplorer.collapse":{},"uiFoundation.fileExplorer.download":{},"uiFoundation.fileExplorer.expand":{},"uiFoundation.fileExplorer.f\
ileHasChildren":{},"uiFoundation.fileExplorer.files":{},"uiFoundation.fileExplorer.grid":{},"uiFoundation.fileExplorer.hierarchy":{},"uiFoundation.fileExplorer.\
hierarchyTooDeep":{},"uiFoundation.fileExplorer.invalidFileIds":{},"uiFoundation.fileExplorer.invalidHierarchy":{},"uiFoundation.fileExplorer.itemAndSize":{label:[
"string"],count:["number"]},"uiFoundation.fileExplorer.itemsForLabel":{label:["string"]},"uiFoundation.fileExplorer.itemWithoutSize":{label:["string"]},"uiFound\
ation.fileExplorer.list":{},"uiFoundation.fileExplorer.newName":{},"uiFoundation.fileExplorer.open":{},"uiFoundation.fileExplorer.requestDeletion":{},"uiFoundat\
ion.fileExplorer.requestNewFolder":{},"uiFoundation.fileExplorer.requestRename":{},"uiFoundation.fileExplorer.searchFiles":{},"uiFoundation.fileExplorer.theAppA\
ppliesTheResultTheNameYouEnteredIsKeptIfAnErrorOccurs":{},"uiFoundation.fileExplorer.unknownFileKind":{},"uiFoundation.fileExplorer.view":{},"uiFoundation.fileU\
pload.acceptedFormats":{formats:["string"]},"uiFoundation.fileUpload.anyFormat":{},"uiFoundation.fileUpload.chooseFiles":{},"uiFoundation.fileUpload.chooseFiles\
ForTheForm":{},"uiFoundation.fileUpload.dropFilesHere":{},"uiFoundation.fileUpload.fileLimit":{count:["number"]},"uiFoundation.fileUpload.filesAcceptedAcceptedF\
ilesRejectedRejected":{accepted:["number"],rejected:["number"]},"uiFoundation.fileUpload.multipleSelectionsAllowed":{},"uiFoundation.fileUpload.noSizeLimit":{},
"uiFoundation.fileUpload.oneAtATime":{},"uiFoundation.fileUpload.perFileLimit":{size:["string"]},"uiFoundation.fileUpload.rejectedCount":{},"uiFoundation.fileUp\
load.rejectedSize":{},"uiFoundation.fileUpload.rejectedType":{},"uiFoundation.fileUpload.theFileExceedsTheSizeLimit":{},"uiFoundation.fileUpload.theFileFormatIs\
NotAccepted":{},"uiFoundation.fileUpload.tooManyFiles":{},"uiFoundation.fileUpload.useAnArrayOfFileObjectsAsThe":{},"uiFoundation.filterBuilder.addCriteriaGroup":{},
"uiFoundation.filterBuilder.addCriterion":{},"uiFoundation.filterBuilder.all":{},"uiFoundation.filterBuilder.any":{},"uiFoundation.filterBuilder.checkingWhether\
TheChangesWereSaved":{},"uiFoundation.filterBuilder.checkTheCriteriaFieldIdsDescriptionsAndTypes":{},"uiFoundation.filterBuilder.checkTheCriteriaGroupAndItsAndO\
r":{},"uiFoundation.filterBuilder.checkTheCriteriaStructureForInvalidEntriesOr":{},"uiFoundation.filterBuilder.checkTheCriterionFieldAndOperator":{},"uiFoundati\
on.filterBuilder.checkTheOptionValuesAndDescriptionsAndLook":{},"uiFoundation.filterBuilder.chooseAFieldForTheCriterion":{},"uiFoundation.filterBuilder.chooseAn\
OperatorSupportedByThisField":{},"uiFoundation.filterBuilder.chooseYesOrNo":{},"uiFoundation.filterBuilder.clearCriteria":{},"uiFoundation.filterBuilder.combine\
Criteria":{},"uiFoundation.filterBuilder.conditionRequired":{},"uiFoundation.filterBuilder.criteriaSaved":{},"uiFoundation.filterBuilder.enterAFiniteNumber":{},
"uiFoundation.filterBuilder.enterAValidDateInYyyyMmDd":{},"uiFoundation.filterBuilder.item":{},"uiFoundation.filterBuilder.matchAllAND":{},"uiFoundation.filterB\
uilder.matchAnyOR":{},"uiFoundation.filterBuilder.nestedConditions":{},"uiFoundation.filterBuilder.no":{},"uiFoundation.filterBuilder.operator":{},"uiFoundation\
.filterBuilder.operatorAfter":{},"uiFoundation.filterBuilder.operatorBefore":{},"uiFoundation.filterBuilder.operatorContains":{},"uiFoundation.filterBuilder.ope\
ratorEq":{},"uiFoundation.filterBuilder.operatorGt":{},"uiFoundation.filterBuilder.operatorGte":{},"uiFoundation.filterBuilder.operatorLt":{},"uiFoundation.filt\
erBuilder.operatorLte":{},"uiFoundation.filterBuilder.operatorMissing":{},"uiFoundation.filterBuilder.operatorNeq":{},"uiFoundation.filterBuilder.operatorPresen\
t":{},"uiFoundation.filterBuilder.operatorStartsWith":{},"uiFoundation.filterBuilder.provideAValueForTheCriterion":{},"uiFoundation.filterBuilder.provideTheOpti\
onsAsAnArray":{},"uiFoundation.filterBuilder.remove":{},"uiFoundation.filterBuilder.removeSavedFilters":{},"uiFoundation.filterBuilder.restoreSavedFilters":{},"\
uiFoundation.filterBuilder.saveCriteria":{},"uiFoundation.filterBuilder.selectAField":{},"uiFoundation.filterBuilder.selectAnOperator":{},"uiFoundation.filterBu\
ilder.selectAValue":{},"uiFoundation.filterBuilder.theCriteriaChangedTheResultOfTheEarlierSaveWasKeptSeparateFromThisEdit":{},"uiFoundation.filterBuilder.unconf\
iguredGroupsAreExcludedFromFilters":{},"uiFoundation.filterBuilder.useACriteriaGroupAtTheRoot":{},"uiFoundation.filterBuilder.useAUniqueNonemptyStringForEachCri\
terion":{},"uiFoundation.filterBuilder.value":{},"uiFoundation.filterBuilder.yes":{},"uiFoundation.filterChips.appliedCriteria":{},"uiFoundation.filterChips.cle\
arAllCriteria":{},"uiFoundation.filterChips.criterionWithoutValue":{column:["string"],operator:["string"]},"uiFoundation.filterChips.criterionWithValue":{column:[
"string"],operator:["string"],value:["string"]},"uiFoundation.filterChips.no":{},"uiFoundation.filterChips.removeCriterion":{criterion:["string"]},"uiFoundation\
.filterChips.removeSearch":{search:["string"]},"uiFoundation.filterChips.thereAreNoActiveFilters":{},"uiFoundation.filterChips.yes":{},"uiFoundation.floatingAct\
ionButton.menuLabel":{},"uiFoundation.flowEditor.actions":{},"uiFoundation.flowEditor.addNode":{},"uiFoundation.flowEditor.autoLayout":{},"uiFoundation.flowEdit\
or.connect":{},"uiFoundation.flowEditor.connection":{},"uiFoundation.flowEditor.connectionUnknownNode":{},"uiFoundation.flowEditor.couldNotCalculateTheLayoutThe\
CurrentDiagramHasBeenKept":{},"uiFoundation.flowEditor.destination":{},"uiFoundation.flowEditor.diagramForLabel":{label:["string"]},"uiFoundation.flowEditor.edi\
torForLabel":{label:["string"]},"uiFoundation.flowEditor.emptyNodeLabel":{},"uiFoundation.flowEditor.flow":{},"uiFoundation.flowEditor.horizontalPosition":{},"u\
iFoundation.flowEditor.horizontalPositionForDiagramForLabel":{label:["string"]},"uiFoundation.flowEditor.invalidConnectionIds":{},"uiFoundation.flowEditor.inval\
idDiagram":{},"uiFoundation.flowEditor.invalidNodeCoordinates":{},"uiFoundation.flowEditor.invalidNodeIds":{},"uiFoundation.flowEditor.labelForDiagram":{},"uiFo\
undation.flowEditor.labelForLabel":{label:["string"]},"uiFoundation.flowEditor.newNode":{},"uiFoundation.flowEditor.node":{},"uiFoundation.flowEditor.nodeEditEr\
ror":{node:["string"],field:["string"],problem:["string"]},"uiFoundation.flowEditor.nodeLabelAndPosition":{},"uiFoundation.flowEditor.nodeLabelRequired":{},"uiF\
oundation.flowEditor.nodePositionRange":{},"uiFoundation.flowEditor.removeConnection":{},"uiFoundation.flowEditor.removeForLabel":{label:["string"]},"uiFoundati\
on.flowEditor.selection":{},"uiFoundation.flowEditor.setTheZoomLevelToAValueBetween025And4":{},"uiFoundation.flowEditor.source":{},"uiFoundation.flowEditor.vert\
icalPosition":{},"uiFoundation.flowEditor.verticalPositionForDiagramForLabel":{label:["string"]},"uiFoundation.flowEditor.zoom":{},"uiFoundation.flowEditor.zoom\
In":{},"uiFoundation.flowEditor.zoomOut":{},"uiFoundation.formActions.cancel":{},"uiFoundation.formActions.formActions":{},"uiFoundation.formActions.resetInput":{},
"uiFoundation.formActions.send":{},"uiFoundation.formDialog.cancel":{},"uiFoundation.formDialog.closeWithoutSaving":{},"uiFoundation.formDialog.closeWithUnsaved\
Changes":{},"uiFoundation.formDialog.keepEditing":{},"uiFoundation.formDialog.save":{},"uiFoundation.formDialog.saving":{},"uiFoundation.formErrorSummary.checkY\
ourInput":{},"uiFoundation.formField.optional":{},"uiFoundation.formField.required":{},"uiFoundation.gallery.carousel":{},"uiFoundation.gallery.imageToShow":{},
"uiFoundation.gallery.next":{},"uiFoundation.gallery.noImages":{},"uiFoundation.gallery.previous":{},"uiFoundation.gallery.slide":{},"uiFoundation.gallery.start\
Slideshow":{},"uiFoundation.gallery.stopSlideshow":{},"uiFoundation.gantt.checkTheDateRangeAndEnterProgressFrom0To100YourInputIsStillAvailable":{},"uiFoundation\
.gantt.couldNotDrawTheGanttChartReviewTheTaskTable":{},"uiFoundation.gantt.dateRangeDependenciesAndProgress":{},"uiFoundation.gantt.dayScale":{},"uiFoundation.g\
antt.dependency":{},"uiFoundation.gantt.dependencyCycle":{},"uiFoundation.gantt.diagramLabel":{label:["string"]},"uiFoundation.gantt.editTaskProgressLabel":{label:[
"string"]},"uiFoundation.gantt.end":{},"uiFoundation.gantt.ganttChart":{},"uiFoundation.gantt.invalidCivilDate":{},"uiFoundation.gantt.invalidDependencyIds":{},
"uiFoundation.gantt.invalidProgress":{},"uiFoundation.gantt.invalidTaskIds":{},"uiFoundation.gantt.invalidTaskOrder":{},"uiFoundation.gantt.month":{},"uiFoundat\
ion.gantt.none":{},"uiFoundation.gantt.progress":{},"uiFoundation.gantt.start":{},"uiFoundation.gantt.task":{},"uiFoundation.gantt.taskEndLabel":{label:["string"]},
"uiFoundation.gantt.taskProgressLabel":{label:["string"]},"uiFoundation.gantt.taskRegionLabel":{label:["string"]},"uiFoundation.gantt.taskStartLabel":{label:["s\
tring"]},"uiFoundation.gantt.timeline":{},"uiFoundation.gantt.unavailable":{},"uiFoundation.gantt.unknownDependency":{},"uiFoundation.gantt.week":{},"uiFoundati\
on.gridList.checkTheColumnCountAndItemWidth":{},"uiFoundation.gridList.clearListSelection":{},"uiFoundation.gridList.selectAllItemsInTheList":{},"uiFoundation.g\
ridList.selectForLabel":{label:["string"]},"uiFoundation.gridList.thereAreNoItemsToDisplay":{},"uiFoundation.gridList.useAUniqueStringOrFiniteNumberForEachItemK\
ey":{},"uiFoundation.image.decorativeImage":{},"uiFoundation.image.loadFailed":{label:["string"]},"uiFoundation.image.reloadImage":{},"uiFoundation.imageCompare\
.afterLoadFailed":{},"uiFoundation.imageCompare.beforeLoadFailed":{},"uiFoundation.imageCompare.comparisonBoundary":{},"uiFoundation.imageCompare.showAfterPerce\
nt":{position:["number"]},"uiFoundation.imageCropper.applyCrop":{},"uiFoundation.imageCropper.aspectRatio":{},"uiFoundation.imageCropper.aspectRatioChanged":{},
"uiFoundation.imageCropper.chooseACropAreaInsideTheImageWith":{},"uiFoundation.imageCropper.couldNotCreateTheCropCheckTheCropAreaAndTryAgain":{},"uiFoundation.i\
mageCropper.couldNotDetermineTheImageDimensions":{},"uiFoundation.imageCropper.couldNotLoadTheImageCheckItsFormatAndDataThenSelectItAgain":{},"uiFoundation.imag\
eCropper.creatingTheCrop":{},"uiFoundation.imageCropper.cropCreated":{},"uiFoundation.imageCropper.customRatio":{},"uiFoundation.imageCropper.freeform":{},"uiFo\
undation.imageCropper.height":{},"uiFoundation.imageCropper.imageRotated":{},"uiFoundation.imageCropper.loadingTheImage":{},"uiFoundation.imageCropper.resetCrop\
Area":{},"uiFoundation.imageCropper.rotateRight90":{},"uiFoundation.imageCropper.rotationDegrees":{angle:["number"]},"uiFoundation.imageCropper.selectAnImage":{},
"uiFoundation.imageCropper.setTheCropAreaUsingImageCoordinatesOrDragAcrossTheImageFromStartToEnd":{},"uiFoundation.imageCropper.theCropAreaDoesNotMatchTheSelect\
ed":{},"uiFoundation.imageCropper.width":{},"uiFoundation.imageCropper.youCanAdjustTheCropArea":{},"uiFoundation.imageGallery.showImage":{position:["number"],description:[
"string"]},"uiFoundation.imageViewer.imageDisplayArea":{},"uiFoundation.imageViewer.imageViewer":{},"uiFoundation.imageViewer.nextImage":{},"uiFoundation.imageV\
iewer.noImages":{},"uiFoundation.imageViewer.previousImage":{},"uiFoundation.imageViewer.resetView":{},"uiFoundation.imageViewer.rotateRight90":{},"uiFoundation\
.imageViewer.rotationDegrees":{angle:["number"]},"uiFoundation.imageViewer.zoom":{},"uiFoundation.infiniteScroll.allItemsAreDisplayed":{},"uiFoundation.infinite\
Scroll.checkTheAreaThatTriggersAutomaticLoadingYouCanStillLoadMoreItemsManually":{},"uiFoundation.infiniteScroll.loading":{},"uiFoundation.infiniteScroll.loadMo\
re":{},"uiFoundation.infiniteScroll.provideADescriptionForLoadingMoreItems":{},"uiFoundation.infiniteScroll.retry":{},"uiFoundation.inlineEdit.cancel":{},"uiFou\
ndation.inlineEdit.checkingWhetherTheChangesWereSaved":{},"uiFoundation.inlineEdit.checkTheEditorDescriptionRowCountAndCharacterLimit":{},"uiFoundation.inlineEd\
it.couldNotFinishValidatingTheInput":{},"uiFoundation.inlineEdit.edit":{},"uiFoundation.inlineEdit.enterAValue":{},"uiFoundation.inlineEdit.enterNoMoreThanUi0Ch\
aracters":{ui0:["string","number"]},"uiFoundation.inlineEdit.noInput":{},"uiFoundation.inlineEdit.required":{},"uiFoundation.inlineEdit.save":{},"uiFoundation.i\
nteraction.previewInstructions":{},"uiFoundation.jsonViewer.collapseLabel":{label:["string"]},"uiFoundation.jsonViewer.copied":{},"uiFoundation.jsonViewer.copyi\
ng":{},"uiFoundation.jsonViewer.copyOriginalText":{},"uiFoundation.jsonViewer.emptySource":{},"uiFoundation.jsonViewer.expandLabel":{label:["string"]},"uiFounda\
tion.jsonViewer.hierarchy":{},"uiFoundation.jsonViewer.parseErrorAtOffset":{code:["string"],offset:["number"]},"uiFoundation.jsonViewer.rootLabel":{},"uiFoundat\
ion.jsonViewer.searchJSON":{},"uiFoundation.jsonViewer.sourceTooLarge":{},"uiFoundation.jsonViewer.treeForLabel":{label:["string"]},"uiFoundation.jsonViewer.tre\
eLimit":{},"uiFoundation.jsonViewer.type":{},"uiFoundation.jsonViewer.unableToCopyTryAgain":{},"uiFoundation.jsonViewer.value":{},"uiFoundation.kanban.cardMoveU\
navailable":{},"uiFoundation.kanban.destination":{},"uiFoundation.kanban.destinationForKanbanForLabel":{label:["string"]},"uiFoundation.kanban.invalidBoard":{},
"uiFoundation.kanban.invalidCardIds":{},"uiFoundation.kanban.invalidCardPosition":{},"uiFoundation.kanban.invalidColumnIds":{},"uiFoundation.kanban.invalidColum\
nLimit":{},"uiFoundation.kanban.moveEarlierForLabel":{label:["string"]},"uiFoundation.kanban.moveLaterForKanban":{},"uiFoundation.kanban.moveLaterForLabel":{label:[
"string"]},"uiFoundation.kanban.previous":{},"uiFoundation.kanban.targetColumnFull":{},"uiFoundation.kanban.taskBoard":{},"uiFoundation.kanban.unableToMove":{},
"uiFoundation.kanban.unknownCardColumn":{},"uiFoundation.knob.decreaseLabel":{label:["string"]},"uiFoundation.knob.increaseLabel":{label:["string"]},"uiFoundati\
on.listbox.clearVisible":{},"uiFoundation.listbox.invalidControlIdentity":{},"uiFoundation.listbox.invalidOptions":{},"uiFoundation.listbox.invalidSearchLocale":{},
"uiFoundation.listbox.invalidSelection":{},"uiFoundation.listbox.invalidSelectionLimit":{},"uiFoundation.listbox.invalidVirtualConfiguration":{},"uiFoundation.l\
istbox.multipleValueRequired":{},"uiFoundation.listbox.noOptions":{},"uiFoundation.listbox.noSearchResults":{},"uiFoundation.listbox.searchLabel":{},"uiFoundati\
on.listbox.selectedCount":{count:["number"]},"uiFoundation.listbox.selectedCountWithInvalidSelection":{count:["number"]},"uiFoundation.listbox.selectionRequired":{},
"uiFoundation.listbox.selectVisible":{},"uiFoundation.listbox.singleValueRequired":{},"uiFoundation.mapView.couldNotDrawTheMapCheckTheListOfMarkersAndRegions":{},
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
eAreNoAvailableSteps":{},"uiFoundation.yearPicker.formattedYear":{year:["number"]}};var Vn=require("./i18n.cjs");function ys(f){function i(r,c,d){return r instanceof te.TmplAstElement&&r.name===c&&!r.inputs.length&&!r.outputs.length&&!r.references.
length&&r.attributes.length===Object.keys(d).length&&Object.entries(d).every(([m,s])=>r.attributes.some(g=>g.name===m&&g.value===s))}if(!i(f,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||f.children.length!==
1)return!1;let u=f.children[0];return i(u,":svg:path",{d:"m6 9 6 6 6-6"})&&!u.children.length}var Kt=new Set(["node_modules",".git",".agents","dist","build","co\
verage","artifacts"]),Fs=new Set([".ts",".html",".css",".scss"]),Ce=Symbol("unknown"),_=(f,i)=>i===f||!K.default.relative(f,i).startsWith(".."+K.default.sep)&&K.default.
relative(f,i)!==".."&&!K.default.isAbsolute(K.default.relative(f,i)),Ut=(f,i)=>K.default.relative(f,i).split(K.default.sep).join("/");function Ge(f,i,u,r,c,d){let m=f.
text.slice(0,Math.max(0,f.offset)),s=m.split(`
`).length,g=m.length-m.lastIndexOf(`
`);return{file:f.file,line:s,column:g,rule:i,severity:u,message:r,suggestion:c,source:d??f.text.slice(f.offset).split(`
`)[0]??""}}var Ct=new WeakSet,Uo=new WeakMap,pi=new WeakMap;function zo(f){if(!f.dynamic&&f.values.length===1)return f.values[0];let i=f.dynamic?[...f.values,Ce]:
f.values;return i.length?(Ct.add(i),Uo.set(i,f),i):Ce}function zt(f){return f===Ce?{values:[],dynamic:!0}:Array.isArray(f)&&Ct.has(f)?Uo.get(f)??{values:Ve(f).filter(
i=>i!==Ce),dynamic:f.includes(Ce)}:{values:[f],dynamic:!1}}function st(f){return f===Ce?!0:Array.isArray(f)&&Ct.has(f)?f.some(st):!!f}var _e=f=>({values:f.flatMap(
i=>i.values),dynamic:f.some(i=>i.dynamic),fragments:f.some(i=>i.fragments),completeValues:f.flatMap(Xe)});function Ve(f){return f.flatMap(i=>Array.isArray(i)&&Ct.
has(i)?Ve(i):[i])}function Xe(f){return Ve(f.fragments?f.completeValues??[]:f.values)}function Dn(f,i,u){let r=Ve(f.values).filter(g=>g!==Ce),c=g=>u==="&&"?!!g:
u==="||"?!g:g==null,d=r.filter(g=>!c(g)),m=f.dynamic||r.some(c),s=_e([{...f,values:d,completeValues:Xe(f).filter(g=>!c(g))},...m?[i()]:[]]);return{...s,dynamic:f.
dynamic||s.dynamic}}function fi(f,i,u){let r=Ve(f.values).filter(d=>d!==Ce);return _e([...f.dynamic||r.some(d=>!!d)?[i()]:[],...f.dynamic||r.some(d=>!d)?[u()]:[]])}
function at(f){return f==null||["string","number","boolean"].includes(typeof f)}function mi(f,i){let u=[],r=!1;for(let m of Ve(f.values))for(let s of Ve(i.values)){
if(!at(m)||!at(s)){r=!0;continue}let g=typeof m=="string"||typeof s=="string"?String(m)+String(s):Number(m)+Number(s);typeof g=="number"&&!Number.isFinite(g)?r=
!0:u.push(g)}let c=f.dynamic||i.dynamic||r||!u.length||u.length>128,d=[];for(let m of Xe(f))for(let s of Xe(i))if(at(m)&&at(s)){let g=typeof m=="string"||typeof s==
"string"?String(m)+String(s):Number(m)+Number(s);(typeof g!="number"||Number.isFinite(g))&&d.push(g)}return c&&u.push(...f.values,...i.values),{values:u.slice(0,
128),dynamic:c,fragments:c,completeValues:d.slice(0,128)}}function Oo(f){return e.default.isBinaryExpression(f)&&f.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&
f.operatorToken.kind<=e.default.SyntaxKind.LastAssignment}function bs(f){return(e.default.isPrefixUnaryExpression(f)||e.default.isPostfixUnaryExpression(f))&&(f.
operator===e.default.SyntaxKind.PlusPlusToken||f.operator===e.default.SyntaxKind.MinusMinusToken)}function ce(f){if(f&&(e.default.isIdentifier(f)||e.default.isStringLiteralLike(
f)||e.default.isNumericLiteral(f)))return f.text}function Ye(f,i,u=new Set){if(u.has(f))return;if(u=new Set(u).add(f),e.default.isStringLiteralLike(f)||e.default.
isNumericLiteral(f))return f.text;if(e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f)||e.default.isNonNullExpression(f)||e.default.isSatisfiesExpression(
f))return Ye(f.expression,i,u);if(e.default.isBinaryExpression(f)&&f.operatorToken.kind===e.default.SyntaxKind.PlusToken){let d=Ye(f.left,i,u),m=Ye(f.right,i,u);
return d!==void 0&&m!==void 0?d+m:void 0}let r=i?.getSymbolAtLocation(f);r&&r.flags&e.default.SymbolFlags.Alias&&(r=i?.getAliasedSymbol(r));let c=r?.valueDeclaration;
return c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer?Ye(c.initializer,
i,u):void 0}function me(f,i){if(e.default.isPropertyAccessExpression(f))return{receiver:f.expression,name:f.name.text};if(e.default.isElementAccessExpression(f))
return{receiver:f.expression,name:f.argumentExpression?Ye(f.argumentExpression,i):void 0}}function kt(f){return e.default.canHaveDecorators(f)?e.default.getDecorators(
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
Bo=new Map([[te.ASTWithSource,"ASTWithSource"],[te.LiteralPrimitive,"LiteralPrimitive"],[te.LiteralArray,"LiteralArray"],[te.LiteralMap,"LiteralMap"],[te.Conditional,
"Conditional"],[te.Binary,"Binary"],[te.PropertyRead,"PropertyRead"],[te.Call,"Call"],[te.Interpolation,"Interpolation"],[te.PrefixNot,"PrefixNot"]]);function qt(f){
let i=jo.get(f);if(i)return i;i=[];function u(r){e.default.isClassDeclaration(r)&&i.push(r),e.default.forEachChild(r,u)}return u(f),jo.set(f,i),i}function ct(f,i){
for(let u of kt(f)){if(!e.default.isCallExpression(u.expression))continue;let r=$o(u.expression.expression,f.getSourceFile(),i);if(r&&u.expression.arguments[0])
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
!r.heritageClauses?.length&&r.members.some(c=>e.default.isPropertyDeclaration(c)&&ce(c.name)===i.name.text)}unknownIntrinsicMember(i,u){if(!e.default.isElementAccessExpression(
i)||Ye(i.argumentExpression,this.checker)!==void 0)return!1;let r=this.unwrapped(i.expression),c=8;for(;e.default.isIdentifier(r)&&c-- >0;){let g=this.symbol(r)?.
valueDeclaration;if(!g||!e.default.isVariableDeclaration(g)||!g.initializer)break;r=this.unwrapped(g.initializer)}let d=this.checker?.getTypeAtLocation(r);if(u===
"Array"?e.default.isArrayLiteralExpression(r)||!!d&&!!this.checker?.isArrayType(d):e.default.isRegularExpressionLiteral(r)||d?.getSymbol()?.name==="RegExp")return!0;
let s=i;for(;(e.default.isParenthesizedExpression(s.parent)||e.default.isAsExpression(s.parent)||e.default.isNonNullExpression(s.parent))&&s.parent.expression===
s;)s=s.parent;return!!d&&!!(d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&e.default.isCallExpression(s.parent)&&s.parent.arguments.includes(s)&&
!!me(s.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(me(s.parent.expression,this.checker).name??"")}builtinIntact(i){
let u=this.builtinIntegrity.get(i);if(u!==void 0)return u;let r=!0,c=d=>{if(!r||e.default.isTypeNode(d))return;e.default.isIdentifier(d)&&["Function","eval"].includes(
d.text)&&this.standard(d,d.text)&&(r=!1);let m=me(d,this.checker);if(m?.name&&["constructor","eval","Function"].includes(m.name)&&(r=!1),e.default.isCallExpression(
d)){let s=me(d.expression,this.checker);if(s?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(s.name)&&d.arguments[0]){let g=d.arguments[0],
A=8;for(;e.default.isIdentifier(g)&&A-- >0;){let b=this.symbol(g)?.valueDeclaration;if(!b||!e.default.isVariableDeclaration(b)||!b.initializer)break;g=this.unwrapped(
b.initializer)}this.unknownIntrinsicMember(g,i==="Array"?"Array":"RegExp")&&(r=!1)}}if(i==="Array"){let s=me(d,this.checker),g=s?.name;if(g&&["includes","map","\
filter","some","every","find"].includes(g)&&this.written(this.accessUse(d))&&!this.ownInstanceFieldWrite(d)&&(r=!1),this.unknownIntrinsicMember(d,"Array")&&(r=!1),
g&&["constructor","__proto__","prototype"].includes(g)&&!(g==="prototype"&&s&&this.standard(s.receiver,"Object"))&&(r=!1),s&&this.standard(s.receiver,"Object")&&
(g===void 0||["getPrototypeOf","setPrototypeOf"].includes(g))&&(r=!1),g&&["getPrototypeOf","setPrototypeOf"].includes(g)&&(r=!1),e.default.isIdentifier(d)&&d.text===
"Object"&&this.standard(d,"Object")&&this.accessUse(d)===d&&(r=!1),e.default.isBindingElement(d)){let A=d.propertyName?e.default.isComputedPropertyName(d.propertyName)?
Ye(d.propertyName.expression,this.checker):ce(d.propertyName):ce(d.name);(A===void 0?d.propertyName&&e.default.isComputedPropertyName(d.propertyName):["construc\
tor","prototype","__proto__"].includes(A))&&(r=!1)}if(e.default.isIdentifier(d)&&d.text==="Reflect"&&this.standard(d,"Reflect")&&(r=!1),e.default.isCallExpression(
d)){let A=me(d.expression,this.checker);if(A?.name==="defineProperty"&&this.standard(A.receiver,"Object")&&d.arguments[1]){let b=Ye(d.arguments[1],this.checker);
(b===void 0||["includes","map","filter","some","every","find"].includes(b))&&(r=!1)}}}if(e.default.isIdentifier(d)&&d.text===i&&this.standard(d,i)){let s=this.accessUse(
d),g=!!this.checker&&!!(this.checker.getTypeAtLocation(s).flags&(e.default.TypeFlags.NumberLike|e.default.TypeFlags.StringLike|e.default.TypeFlags.BooleanLike)),
A=e.default.isCallExpression(s.parent)&&s.parent.expression===s||e.default.isNewExpression(s.parent)&&s.parent.expression===s,b=e.default.isPropertyAccessExpression(
s)&&s.expression===d&&!!this.checker?.getTypeAtLocation(s).getCallSignatures().length,v=s.parent,P=i==="Number"&&s===d&&e.default.isCallExpression(v)&&v.arguments.
includes(s)&&e.default.isPropertyAccessExpression(v.expression)&&["map","filter","some","every","find"].includes(v.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(v.expression.expression))&&!!this.symbol(v.expression)?.declarations?.some(B=>this.libraries.some(J=>_(J,B.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(s)||!g&&!A&&!b&&!P)&&(r=!1)}e.default.forEachChild(d,c)};for(let d of this.sources)c(d);return this.builtinIntegrity.
set(i,r),r}nativeIntact(i){return this.builtinIntact(i)}hasOwnCall(i){return e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(i.expression)&&
i.expression.name.text==="hasOwn"&&this.standard(i.expression.expression,"Object")&&this.builtinIntact("Object")&&i.arguments.length===2}refine(i,u,r){if(i=this.
unwrapped(i),e.default.isPrefixUnaryExpression(i)&&i.operator===e.default.SyntaxKind.ExclamationToken){this.refine(i.operand,!u,r);return}if(e.default.isBinaryExpression(
i)&&(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken&&!u||i.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken&&u)){this.refine(i.left,u,
r),this.refine(i.right,u,r);return}if(e.default.isBinaryExpression(i)&&e.default.isTypeOfExpression(this.unwrapped(i.left))&&e.default.isStringLiteralLike(i.right)&&
i.right.text==="string"&&([e.default.SyntaxKind.EqualsEqualsEqualsToken,e.default.SyntaxKind.EqualsEqualsToken].includes(i.operatorToken.kind)&&u||[e.default.SyntaxKind.
ExclamationEqualsEqualsToken,e.default.SyntaxKind.ExclamationEqualsToken].includes(i.operatorToken.kind)&&!u)){let b=this.unwrapped(this.unwrapped(i.left).expression),
v=e.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;v&&(e.default.isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(v).some(
P=>this.written(this.accessUse(P)))&&this.ranges.set(v,{...this.ranges.get(v),string:!0})}let c,d,m,s=!1;if(u&&e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.name.text==="isSafeInteger"&&this.standard(i.expression.expression,"Number")&&this.builtinIntact("Number")&&i.arguments.length===1&&
(c=i.arguments[0],s=!0),e.default.isBinaryExpression(i)){let b=i.operatorToken.kind,v=this.evaluate(i.right,r);if(!v.dynamic&&v.values.length===1&&typeof v.values[0]==
"number"){let P=v.values[0];c=i.left,u||(b={[e.default.SyntaxKind.LessThanToken]:e.default.SyntaxKind.GreaterThanEqualsToken,[e.default.SyntaxKind.LessThanEqualsToken]:e.default.
SyntaxKind.GreaterThanToken,[e.default.SyntaxKind.GreaterThanToken]:e.default.SyntaxKind.LessThanEqualsToken,[e.default.SyntaxKind.GreaterThanEqualsToken]:e.default.
SyntaxKind.LessThanToken}[b]??e.default.SyntaxKind.Unknown),b===e.default.SyntaxKind.LessThanToken?m=Math.ceil(P)-1:b===e.default.SyntaxKind.LessThanEqualsToken?
m=Math.floor(P):b===e.default.SyntaxKind.GreaterThanToken?d=Math.floor(P)+1:b===e.default.SyntaxKind.GreaterThanEqualsToken?d=Math.ceil(P):c=void 0}}if(c){let b=this.
unwrapped(c),v=e.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;if(v&&(e.default.isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(
v).some(P=>this.written(this.accessUse(P)))){let P={...this.ranges.get(v)};if(s&&(P.integer=!0),d!==void 0&&(P.min=Math.max(P.min??-1/0,d)),m!==void 0&&(P.max=Math.
min(P.max??1/0,m)),this.ranges.set(v,P),P.integer&&Number.isSafeInteger(P.min)&&Number.isSafeInteger(P.max)&&P.max-P.min<128){let B=Array.from({length:Math.max(
0,P.max-P.min+1)},(U,z)=>P.min+z),J=this.bindings.get(v);this.bindings.set(v,{values:J&&!J.dynamic?J.values.filter(U=>B.includes(U)):B,dynamic:!1})}}}if(!u||!e.default.
isCallExpression(i))return;let g,A;if(e.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Array")&&i.arguments.
length===1){let b=this.evaluate(i.expression.expression,r);!b.dynamic&&b.values.every(v=>Array.isArray(v)&&!Ct.has(v)&&v.every(P=>typeof P=="string"||typeof P==
"number"))&&(g=i.arguments[0],A={values:b.values.flatMap(v=>v),dynamic:!1})}else if(this.hasOwnCall(i)){let b=this.evaluate(i.arguments[0],r),v=this.unwrapped(i.
arguments[1]),P=e.default.isIdentifier(v)?this.symbol(v)?.valueDeclaration:void 0,B=this.evaluate(v,r);(P&&this.ranges.get(P)?.string||!B.dynamic&&B.values.length>
0&&B.values.every(U=>typeof U=="string"))&&!b.dynamic&&b.values.every(U=>!!U&&typeof U=="object"&&!Array.isArray(U))&&(g=i.arguments[1],A={values:b.values.flatMap(
U=>Object.keys(U)),dynamic:!1})}if(g&&A){g=this.unwrapped(g);let b=e.default.isIdentifier(g)?this.symbol(g)?.valueDeclaration:void 0;if(b&&(e.default.isParameter(
b)||e.default.isVariableDeclaration(b))&&!this.references(b).some(v=>this.written(this.accessUse(v)))){let v=this.bindings.get(b);this.bindings.set(b,v&&!v.dynamic?
{values:v.values.filter(P=>A.values.includes(P)),dynamic:!1}:A)}}}blockValue(i,u){let r=[],c=256,d=(s,g)=>{let A=g;for(let b of s){let v=[];for(let P of A){if(--c<
0){r.push({values:[],dynamic:!0});continue}let B=P.evaluator,J=Ro(b,i,this.checker);if(J){let U=B.evaluate(J.collection,u),z=U.values.filter(se=>Array.isArray(se)&&
!Ct.has(se)),Q=z.flat().filter(at),ae=!U.dynamic&&z.length===U.values.length&&z.length>0&&z.every(se=>se.length<=32&&se.every(at)),X=B.evaluate(J.input,u),ue=X.
dynamic?Q:Q.filter(se=>Ve(X.values).some(re=>se===re));r.push({values:ue,dynamic:!ae||P.uncertain}),v.push({...P,uncertain:P.uncertain||!ae});continue}if(e.default.
isReturnStatement(b)){let U=b.expression?B.evaluate(b.expression,u):{values:[void 0],dynamic:!1};r.push({...U,dynamic:U.dynamic||P.uncertain})}else if(!e.default.
isThrowStatement(b))if(e.default.isBlock(b))v.push(...d(b.statements,[P]));else if(e.default.isIfStatement(b)){let U=B.evaluate(b.expression,u),z=Ve(U.values).filter(
Q=>Q!==Ce);for(let Q of[!0,!1]){if(!U.dynamic&&!z.some(ue=>!!ue===Q))continue;let ae={evaluator:B.fork(),uncertain:P.uncertain};ae.evaluator.refine(b.expression,
Q,u);let X=Q?b.thenStatement:b.elseStatement;v.push(...X?d(e.default.isBlock(X)?X.statements:[X],[ae]):[ae])}}else if(e.default.isVariableStatement(b)&&b.declarationList.
flags&e.default.NodeFlags.Const&&b.declarationList.declarations.every(U=>e.default.isIdentifier(U.name))){for(let U of b.declarationList.declarations)B.bindings.
set(U,B.declarationValue(U,u));v.push(P)}else{let U=z=>{e.default.isFunctionLike(z)||e.default.isClassDeclaration(z)||e.default.isClassExpression(z)||(e.default.
isReturnStatement(z)&&z.expression&&r.push({...B.evaluate(z.expression,u),dynamic:!0}),e.default.forEachChild(z,U))};U(b);for(let[z,Q]of B.bindings)B.bindings.set(
z,{...Q,dynamic:!0});v.push({evaluator:B,uncertain:!0})}}A=v}return A},m=d(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return m.length&&r.push({values:[
void 0],dynamic:m.some(s=>s.uncertain)}),r.length?_e(r):{values:[],dynamic:!1}}argumentValue(i,u){let r=u.dynamic;for(let c of this.references(i)){let d=!1,m=c;
for(;m.parent&&m.parent!==i.parent;){if(m=m.parent,e.default.isTryStatement(m)||e.default.isFunctionLike(m)){d=!1;break}e.default.isThrowStatement(m)&&(d=!0)}if(!d&&
(this.written(this.accessUse(c))&&(r=!0),u.values.some(s=>!!s&&typeof s=="object"))){let s=c.parent;!(e.default.isPropertyAccessExpression(s)&&s.expression===c&&
["includes","join"].includes(s.name.text)&&e.default.isCallExpression(s.parent)&&s.parent.expression===s&&this.builtinIntact("Array")&&u.values.every(A=>Array.isArray(
A)&&A.every(b=>b===null||["string","number","boolean","undefined"].includes(typeof b))))&&this.objectReferenceUnsafe(c,u)&&(r=!0)}}return{...u,dynamic:r}}methodReplacementConstructor(i,u,r=new Set){
if(i=this.unwrapped(i),r.has(i)||r.size>8)return!1;r=new Set(r).add(i);let c=this.symbol(i);c&&c.flags&e.default.SymbolFlags.Alias&&(c=this.checker?.getAliasedSymbol(
c));let d=c?.valueDeclaration;return d===u?!this.references(u).some(m=>this.written(this.accessUse(m))):!!d&&e.default.isVariableDeclaration(d)&&e.default.isVariableDeclarationList(
d.parent)&&!!(d.parent.flags&e.default.NodeFlags.Const)&&!this.references(d).some(m=>this.written(m))&&!!d.initializer&&this.methodReplacementConstructor(d.initializer,
u,r)}methodReplacementReceiver(i,u,r=new Set){if(i=this.unwrapped(i),!this.checker||r.has(i)||r.size>8)return!1;if(r=new Set(r).add(i),e.default.isIdentifier(i)){
let s=this.symbol(i)?.valueDeclaration;if(s&&this.references(s).some(g=>this.written(g)))return!1;if(s&&e.default.isVariableDeclaration(s)&&e.default.isVariableDeclarationList(
s.parent)&&s.parent.flags&e.default.NodeFlags.Const&&s.initializer)return this.methodReplacementReceiver(s.initializer,u,r);if(!s||!e.default.isParameter(s))return!1}else{
if(e.default.isNewExpression(i))return e.default.isClassDeclaration(u.parent)&&this.methodReplacementConstructor(i.expression,u.parent);if(i.kind===e.default.SyntaxKind.
ThisKeyword){let s=i.parent;for(;s&&!e.default.isClassDeclaration(s)&&!e.default.isClassExpression(s);){if(e.default.isFunctionDeclaration(s)||e.default.isFunctionExpression(
s)||e.default.canHaveModifiers(s)&&e.default.getModifiers(s)?.some(g=>g.kind===e.default.SyntaxKind.StaticKeyword))return!1;s=s.parent}if(!s)return!1}else return!1}
let c=ce(u.name),d=this.checker.getTypeAtLocation(i);return!c||d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)||d.getConstructSignatures().length?
!1:this.checker.getPropertyOfType(d,c)?.valueDeclaration===u}methodReplacementCallable(i,u=new Set){if(i=this.unwrapped(i),u.has(i)||u.size>8)return;if(u=new Set(
u).add(i),e.default.isArrowFunction(i)||e.default.isFunctionExpression(i))return i;if(!e.default.isIdentifier(i))return;let r=this.symbol(i);r&&r.flags&e.default.
SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let c=r?.valueDeclaration;if(!(!c||c.getSourceFile().isDeclarationFile||this.references(c).some(d=>this.
written(d)))){if(e.default.isFunctionDeclaration(c))return c.body?c:void 0;if(e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&
c.parent.flags&e.default.NodeFlags.Const&&c.initializer){let d=m=>{for(let s=m.parent;s;s=s.parent){if(e.default.isPropertyDeclaration(s)&&!s.modifiers?.some(g=>g.
kind===e.default.SyntaxKind.StaticKeyword))return s;if(e.default.isFunctionLike(s)){if((e.default.isArrowFunction(s)||e.default.isFunctionExpression(s))&&e.default.
isExternalModule(s.getSourceFile())&&!s.asteriskToken&&!s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)){let g=s;for(;(e.default.isParenthesizedExpression(
g.parent)||e.default.isAsExpression(g.parent)||e.default.isTypeAssertionExpression(g.parent)||e.default.isNonNullExpression(g.parent)||e.default.isSatisfiesExpression(
g.parent))&&g.parent.expression===g;)g=g.parent;let A=e.default.isCallExpression(g.parent)&&g.parent.expression===g,b=!1;if(A&&e.default.isFunctionExpression(s)&&
!s.name){let v=P=>{e.default.isIdentifier(P)&&P.text==="arguments"&&(b=!0),b||e.default.forEachChild(P,v)};v(s)}if(A&&(!e.default.isFunctionExpression(s)||!s.name&&
!b))continue}return s}if(e.default.isSourceFile(s))return s}return m.getSourceFile()};return c.getSourceFile()===i.getSourceFile()&&i.getStart()<c.getEnd()&&d(c)===
d(i)?void 0:this.methodReplacementCallable(c.initializer,u)}}}methodReplacements(i){let u=this.methodReplacementState,r=u.byMethod.get(i);if(r)return r;if(!u.indexed){
u.indexed=!0;let m=s=>{if(!e.default.isTypeNode(s)){if(e.default.isBinaryExpression(s)&&s.operatorToken.kind===e.default.SyntaxKind.EqualsToken){let g=me(this.unwrapped(
s.left),this.checker);g&&u.writes.push({...g,value:s.right})}if(e.default.isCallExpression(s)&&s.arguments.length===2){let g=me(this.unwrapped(s.expression),this.
checker),A=this.unwrapped(s.arguments[1]);if(g?.name==="assign"&&this.standard(this.unwrapped(g.receiver),"Object")&&this.builtinIntact("Object")&&e.default.isObjectLiteralExpression(
A)&&A.properties.every(b=>(e.default.isPropertyAssignment(b)||e.default.isShorthandPropertyAssignment(b))&&ce(b.name)!==void 0)){let b=new Map;for(let v of A.properties)
e.default.isPropertyAssignment(v)&&ce(v.name)!=="__proto__"?b.set(ce(v.name),v.initializer):e.default.isShorthandPropertyAssignment(v)&&b.set(v.name.text,v.name);
for(let[v,P]of b)u.writes.push({receiver:s.arguments[0],name:v,value:P})}}e.default.forEachChild(s,m)}};for(let s of this.sources.length?this.sources:[i.getSourceFile()])
m(s)}let c=[],d=ce(i.name);for(let m of u.writes){if(!d||m.name!==d||!this.methodReplacementReceiver(m.receiver,i))continue;let s=this.methodReplacementCallable(
m.value);!s?.body||s.asteriskToken||s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||s.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||
g.initializer)||c.push(s)}return u.byMethod.set(i,c),c}methodValue(i,u,r=new Set){if(!i.body||r.has(i)||r.size>40||!e.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(A=>A.kind===e.default.SyntaxKind.ProtectedKeyword||A.kind===e.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(A=>A.kind===e.default.SyntaxKind.AsyncKeyword||
A.kind===e.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(A=>!e.default.isIdentifier(A.name)||A.dotDotDotToken||A.initializer))return{values:[],
dynamic:!0};let c=this.methodReplacements(i),d=c.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(A=>this.written(this.accessUse(A))),m=this.
fork();for(let[A,b]of this.runtimeParameters(i).entries())m.bindings.set(b,this.argumentValue(b,u[A]??{values:[],dynamic:!0}));let s=new Set(r).add(i),g=_e([m.blockValue(
i.body,s),...c.map(A=>{if(!A.body)return{values:[],dynamic:!0};let b=this.fork();for(let[P,B]of this.runtimeParameters(A).entries())b.bindings.set(B,this.argumentValue(
B,u[P]??{values:[],dynamic:!0}));let v=new Set(s).add(A);return e.default.isBlock(A.body)?b.blockValue(A.body,v):b.evaluate(A.body,v)})]);return d?{...g,dynamic:!0,
classDomain:void 0}:g}runtimeParameters(i){return i.parameters.filter(u=>!e.default.isIdentifier(u.name)||u.name.text!=="this")}functionValue(i,u){let r=this.symbol(
i.expression);r&&r.flags&e.default.SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let c=r?.valueDeclaration;if(c&&e.default.isMethodDeclaration(c))return this.
methodValue(c,i.arguments.map(g=>this.evaluate(g,u)),u);let d=c&&e.default.isFunctionDeclaration(c)?c:c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(
c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer&&e.default.isArrowFunction(c.initializer)?c.initializer:void 0;if(!d?.body||d.getSourceFile().
isDeclarationFile||!c||u.has(d)||u.size>40||d.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||e.default.isFunctionDeclaration(d)&&d.asteriskToken||
d.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||g.initializer)||this.references(c).some(g=>this.written(this.accessUse(g))))return;let m=this.
fork();for(let[g,A]of this.runtimeParameters(d).entries()){let b=this.evaluate(i.arguments[g],u);m.bindings.set(A,this.argumentValue(A,b))}let s=new Set(u).add(
d);return e.default.isBlock(d.body)?m.blockValue(d.body,s):m.evaluate(d.body,s)}exported(i){if(!e.default.isVariableDeclaration(i)||!e.default.isVariableDeclarationList(
i.parent)||!e.default.isVariableStatement(i.parent.parent))return!1;let u=i.parent.parent,r=u.parent;if(!e.default.isSourceFile(r))return!1;if(u.modifiers?.some(
m=>m.kind===e.default.SyntaxKind.ExportKeyword))return!0;let c=i.name,d=c&&this.checker?.getSymbolAtLocation(c);return!!d&&r.statements.some(m=>e.default.isExportDeclaration(
m)&&m.exportClause&&e.default.isNamedExports(m.exportClause)&&m.exportClause.elements.some(s=>this.checker?.getExportSpecifierLocalTargetSymbol(s)===d))}inputOwned(i){
if(kt(i).some(s=>Ue(e.default.isCallExpression(s.expression)?s.expression.expression:s.expression,i.getSourceFile(),this.checker)==="Input"))return!0;if(!e.default.
isClassDeclaration(i.parent))return!1;let u=ct(i.parent,this.checker),r=u&&nt(u.expression,this)?.get("inputs");if(!r)return!1;let c=this.evaluate(r),d=ce(i.name),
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
g=>!g||typeof g!="object"||Object.values(g).some(A=>A!==null&&typeof A=="object")))return!0;c=c.flatMap(g=>Object.values(g)),d=m;continue}c=c.flatMap(g=>g&&typeof g==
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
"input"}classGuardIntact(){if(!this.builtinIntact("RegExp"))return!1;let i=!0,u=r=>{if(!i||e.default.isTypeNode(r))return;let c=me(r,this.checker);if(e.default.
isIdentifier(r)&&["Function","eval"].includes(r.text)&&this.standard(r,r.text)&&(i=!1),c?.name&&["getPrototypeOf","setPrototypeOf"].includes(c.name)&&(i=!1),this.
unknownIntrinsicMember(r,"RegExp")&&(i=!1),c?.name&&["constructor","__proto__","prototype"].includes(c.name)&&!(c.name==="prototype"&&this.standard(c.receiver,"\
Object"))&&(i=!1),c&&this.standard(c.receiver,"Object")&&(c.name===void 0||["getPrototypeOf","setPrototypeOf"].includes(c.name))&&(i=!1),e.default.isIdentifier(
r)&&r.text==="Object"&&this.standard(r,"Object")&&this.accessUse(r)===r&&(i=!1),e.default.isBindingElement(r)){let d=r.propertyName?e.default.isComputedPropertyName(
r.propertyName)?Ye(r.propertyName.expression,this.checker):ce(r.propertyName):ce(r.name);(d===void 0?r.propertyName&&e.default.isComputedPropertyName(r.propertyName):
["constructor","prototype","__proto__"].includes(d))&&(i=!1)}if(e.default.isElementAccessExpression(r)&&this.standard(r.expression,"Object")&&(i=!1),e.default.isIdentifier(
r)&&r.text==="Reflect"&&this.standard(r,"Reflect")&&(i=!1),(e.default.isPropertyAccessExpression(r)&&["test","exec"].includes(r.name.text)&&this.written(r)||e.default.
isElementAccessExpression(r)&&r.argumentExpression&&(!e.default.isStringLiteralLike(r.argumentExpression)||["test","exec"].includes(r.argumentExpression.text))&&
this.written(r)&&/RegExp|prototype/.test(r.expression.getText()))&&(i=!1),e.default.isCallExpression(r)&&me(r.expression,this.checker)){let d=me(r.expression,this.
checker).name;if((d==="getPrototypeOf"||d==="setPrototypeOf")&&(i=!1),d==="defineProperty"){let m=this.evaluate(r.arguments[1]);(m.dynamic||m.values.some(s=>s===
"test"||s==="exec"))&&(i=!1)}if(d&&["defineProperties","assign"].includes(d))for(let m of r.arguments.slice(1))e.default.isObjectLiteralExpression(m)&&m.properties.
some(s=>["test","exec"].includes(ce(s.name)??""))&&(i=!1)}e.default.forEachChild(r,u)};for(let r of this.sources)u(r);return i}computedOwnerEscaped(i){if(i.heritageClauses?.
some(d=>d.token===e.default.SyntaxKind.ExtendsKeyword))return!0;if(!this.ownerExposure.indexed){this.ownerExposure.indexed=!0;let d=b=>{b&&b.flags&e.default.SymbolFlags.
Alias&&(b=this.checker?.getAliasedSymbol(b));let v=b?.valueDeclaration;v&&e.default.isClassDeclaration(v)&&this.ownerExposure.owners.add(v)},m=new Set,s=b=>{if(!(!b||
m.has(b))){if(m.add(b),b.isUnionOrIntersection()){for(let v of b.types)s(v);return}for(let v of b.aliasTypeArguments??[])s(v);if(b.flags&e.default.TypeFlags.Object&&
b.objectFlags&e.default.ObjectFlags.Reference)for(let v of this.checker?.getTypeArguments(b)??[])s(v);if(!b.getConstructSignatures().length&&(d(b.getSymbol()),b.
isClassOrInterface()))for(let v of b.getBaseTypes()??[])s(v)}},g=b=>{e.default.isTypeReferenceNode(b)&&d(this.checker?.getSymbolAtLocation(b.typeName)),e.default.
forEachChild(b,g)},A=b=>{if(e.default.isTypeNode(b)){g(b);return}if((e.default.isIdentifier(b)&&!(e.default.isPropertyAccessExpression(b.parent)&&b.parent.name===
b)||e.default.isPropertyAccessExpression(b))&&!e.default.isImportSpecifier(b.parent)&&!e.default.isImportClause(b.parent)&&!e.default.isExportSpecifier(b.parent)&&
!e.default.isExportAssignment(b.parent)){let v=this.symbol(b);v&&v.flags&e.default.SymbolFlags.Alias&&(v=this.checker?.getAliasedSymbol(v));let P=v?.valueDeclaration;
P&&e.default.isClassDeclaration(P)&&b!==P.name&&d(v)}e.default.isNewExpression(b)&&(d(this.symbol(this.unwrapped(b.expression))),s(this.checker?.getTypeAtLocation(
b))),(e.default.isAsExpression(b)||e.default.isTypeAssertionExpression(b))&&(s(this.checker?.getTypeAtLocation(b.expression)),s(this.checker?.getTypeAtLocation(
b))),(e.default.isParameter(b)||e.default.isPropertyDeclaration(b)||e.default.isVariableDeclaration(b)||e.default.isPropertyAccessExpression(b)||e.default.isElementAccessExpression(
b)||e.default.isCallExpression(b))&&s(this.checker?.getTypeAtLocation(b)),e.default.isClassDeclaration(b)&&b.heritageClauses?.some(v=>v.token===e.default.SyntaxKind.
ExtendsKeyword)&&s(this.checker?.getTypeAtLocation(b)),e.default.forEachChild(b,A)};for(let b of this.sources)A(b)}if(this.ownerExposure.owners.has(i))return!0;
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
g)),g){let A=this.referenceState.bySymbol.get(g)??[];A.push(s),this.referenceState.bySymbol.set(g,A)}}e.default.forEachChild(s,d)}};for(let s of this.sources.length?
this.sources:[i.getSourceFile()])this.referenceState.indexed.has(s)||(this.referenceState.indexed.add(s),d(s));let m=(c?this.referenceState.bySymbol.get(c)??[]:
[]).filter(s=>s!==r);return this.referenceCache.set(i,m),m}declarationValue(i,u=new Set){let r=this.evaluate(i.initializer,u),c=e.default.isVariableDeclaration(
i)?!(e.default.isVariableDeclarationList(i.parent)&&i.parent.flags&e.default.NodeFlags.Const):e.default.isPropertyDeclaration(i)?!i.modifiers?.some(m=>m.kind===
e.default.SyntaxKind.ReadonlyKeyword)||this.inputOwned(i):!1;e.default.isPropertyDeclaration(i)&&e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(
i.parent)&&(c=!0);let d=[];for(let m of this.references(i)){let s=m.parent;if(this.written(this.accessUse(m))&&(c=!0),e.default.isBinaryExpression(s)&&s.left===
m&&s.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&s.operatorToken.kind<=e.default.SyntaxKind.LastAssignment?(c=!0,s.operatorToken.kind===e.default.
SyntaxKind.EqualsToken&&d.push(this.evaluate(s.right,u))):(e.default.isPostfixUnaryExpression(s)||e.default.isPrefixUnaryExpression(s)&&[e.default.SyntaxKind.PlusPlusToken,
e.default.SyntaxKind.MinusMinusToken].includes(s.operator))&&(c=!0),r.values.some(g=>!!g&&typeof g=="object")){(this.exported(i)||e.default.isPropertyDeclaration(
i)&&!i.modifiers?.some(P=>P.kind===e.default.SyntaxKind.PrivateKeyword))&&(c=!0);let g=e.default.isShorthandPropertyAssignment(s)||e.default.isPropertyAssignment(
s)?s.parent:void 0,A=g&&e.default.isObjectLiteralExpression(g)&&e.default.isCallExpression(g.parent)&&$o(g.parent.expression,g.getSourceFile(),this.checker),b=e.default.
isCallExpression(s)&&this.hasOwnCall(s)&&s.arguments[0]===m,v=e.default.isSpreadAssignment(s)&&r.values.every(P=>!!P&&typeof P=="object"&&!Array.isArray(P)&&Object.
values(P).every(B=>B===null||typeof B!="object"));!A&&!v&&!b&&this.objectReferenceUnsafe(m,r)&&(c=!0)}}return{..._e([r,...d]),dynamic:c||r.dynamic||d.some(m=>m.
dynamic)}}parameterValues(i,u){let r=i.parent,c=e.default.isArrowFunction(r)&&e.default.isVariableDeclaration(r.parent)&&e.default.isVariableDeclarationList(r.parent.
parent)&&r.parent.parent.flags&e.default.NodeFlags.Const?r.parent:e.default.isMethodDeclaration(r)&&r.modifiers?.some(b=>b.kind===e.default.SyntaxKind.PrivateKeyword)?
r:void 0;if(!c||this.exported(c)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let d=this.references(c),m=r.parameters.indexOf(i);if(!d.length)return{
values:[],dynamic:!0};let s=d.map(b=>e.default.isCallExpression(b.parent)&&b.parent.expression===b&&b.parent.arguments[m]?this.evaluate(b.parent.arguments[m],u):
{values:[],dynamic:!0}),g=_e(s),A=this.references(i).some(b=>this.written(this.accessUse(b))||g.values.some(v=>!!v&&typeof v=="object")&&this.objectReferenceUnsafe(
b,g));return{...g,dynamic:g.dynamic||A}}mapKeys(i,u){let r=this.symbol(i)?.valueDeclaration;if(!r||!(e.default.isVariableDeclaration(r)||e.default.isPropertyDeclaration(
r))||!r.initializer||!e.default.isNewExpression(r.initializer))return{values:[],dynamic:!0};if(this.exported(r)||(e.default.isVariableDeclaration(r)?!(e.default.
isVariableDeclarationList(r.parent)&&r.parent.flags&e.default.NodeFlags.Const):!r.modifiers?.some(m=>m.kind===e.default.SyntaxKind.PrivateKeyword)))return{values:[],
dynamic:!0};let c=this.symbol(r.initializer.expression);if(c?.name!=="Map"||!c.declarations?.some(m=>this.libraries.some(s=>_(s,m.getSourceFile().fileName))))return{
values:[],dynamic:!0};if(r.initializer.arguments?.length)return{values:[],dynamic:!0};let d=[];for(let m of this.references(r)){let s=m.parent;if(!(e.default.isForOfStatement(
s)&&s.expression===m)){if(!e.default.isPropertyAccessExpression(s)||s.expression!==m||!e.default.isCallExpression(s.parent)||s.parent.expression!==s){d.push({values:[],
dynamic:!0});continue}s.name.text==="set"?(d.push(this.evaluate(s.parent.arguments[0],u)),e.default.isExpressionStatement(s.parent.parent)||d.push({values:[],dynamic:!0})):
["get","has","delete","clear","entries","keys","values"].includes(s.name.text)||d.push({values:[],dynamic:!0})}}return d.length?_e(d):{values:[],dynamic:!0}}evaluate(i,u=new Set,r){
if(!i||u.has(i)||u.size>40)return{values:[],dynamic:!0};let c=r?.(i);if(c)return c;u=new Set(u).add(i);let d=m=>this.evaluate(m,u,r);if(e.default.isStringLiteralLike(
i)||e.default.isNumericLiteral(i))return{values:[e.default.isNumericLiteral(i)?Number(i.text):i.text],dynamic:!1};if(i.kind===e.default.SyntaxKind.TrueKeyword||
i.kind===e.default.SyntaxKind.FalseKeyword)return{values:[i.kind===e.default.SyntaxKind.TrueKeyword],dynamic:!1};if(i.kind===e.default.SyntaxKind.NullKeyword)return{
values:[null],dynamic:!1};if(e.default.isIdentifier(i)&&i.text==="undefined"&&this.checker&&!this.checker.getSymbolAtLocation(i)?.declarations?.length)return{values:[
void 0],dynamic:!1};if(e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(
i)||e.default.isSatisfiesExpression(i))return d(i.expression);if(e.default.isConditionalExpression(i))return fi(d(i.condition),()=>d(i.whenTrue),()=>d(i.whenFalse));
if(e.default.isPrefixUnaryExpression(i)){let m=d(i.operand);return i.operator===e.default.SyntaxKind.ExclamationToken?{values:Ve(m.values).filter(s=>s!==Ce).map(
s=>!s),dynamic:m.dynamic}:[e.default.SyntaxKind.PlusToken,e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.TildeToken].includes(i.operator)?{values:m.values.
filter(s=>typeof s=="number").map(s=>i.operator===e.default.SyntaxKind.MinusToken?-s:i.operator===e.default.SyntaxKind.TildeToken?~s:s),dynamic:m.dynamic||!m.values.
every(s=>typeof s=="number")}:{values:[],dynamic:!0}}if(e.default.isBinaryExpression(i)){let m=d(i.left);if(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken)
return Dn(m,()=>d(i.right),"||");if(i.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken)return Dn(m,()=>d(i.right),"??");if(i.operatorToken.kind===
e.default.SyntaxKind.AmpersandAmpersandToken)return Dn(m,()=>d(i.right),"&&");let s=d(i.right);if([e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.AsteriskToken,
e.default.SyntaxKind.SlashToken,e.default.SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let g=[],A=!1;for(let b of Ve(m.values))for(let v of Ve(s.values)){
if(!at(b)||!at(v)){A=!0;continue}let P=Number(b),B=Number(v),J=i.operatorToken.kind===e.default.SyntaxKind.MinusToken?P-B:i.operatorToken.kind===e.default.SyntaxKind.
AsteriskToken?P*B:i.operatorToken.kind===e.default.SyntaxKind.SlashToken?P/B:P%B;Number.isFinite(J)?g.push(J):A=!0}return{values:g.slice(0,128),dynamic:m.dynamic||
s.dynamic||A||!g.length||g.length>128}}if(i.operatorToken.kind===e.default.SyntaxKind.PlusToken)return mi(m,s)}if(e.default.isTemplateExpression(i)){let m={values:[
i.head.text],dynamic:!1};for(let s of i.templateSpans){let g=d(s.expression),A=[],b=!1;for(let P of m.values)for(let B of Ve(g.values))at(B)?A.push(`${String(P)}${String(
B)}${s.literal.text}`):b=!0;g.dynamic&&A.push(...m.values,s.literal.text);let v=[];for(let P of Xe(m))for(let B of Xe(g))at(B)&&v.push(`${String(P)}${String(B)}${s.
literal.text}`);m={values:A.slice(0,128),dynamic:m.dynamic||g.dynamic||b||A.length>128,fragments:m.dynamic||g.dynamic||b,completeValues:v.slice(0,128)}}return m}
if(e.default.isArrayLiteralExpression(i)){let m=i.elements.map(g=>e.default.isSpreadElement(g)?d(g.expression):d(g)),s=m.flatMap(g=>g.values);return pi.set(s,_e(
m)),{values:[s],dynamic:m.some(g=>g.dynamic),fragments:m.some(g=>g.fragments)}}if(e.default.isObjectLiteralExpression(i)){let m={},s=!1,g=!1;for(let A of i.properties){
if(e.default.isSpreadAssignment(A)){let P=d(A.expression);s||=P.dynamic,g||=!!P.fragments;for(let B of P.values)B&&typeof B=="object"&&!Array.isArray(B)&&Object.
assign(m,B);continue}let b=ce(A.name);if(!b){s=!0;continue}let v=e.default.isPropertyAssignment(A)?d(A.initializer):e.default.isShorthandPropertyAssignment(A)?d(
A.name):{values:[],dynamic:!0};m[b]=zo(v),s||=v.dynamic,g||=!!v.fragments}return{values:[m],dynamic:s,fragments:g}}if(e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.expression.kind===e.default.SyntaxKind.ThisKeyword&&i.arguments.length===0){let m=this.symbol(i.expression)?.valueDeclaration;if(m&&
e.default.isPropertyDeclaration(m)&&m.modifiers?.some(s=>s.kind===e.default.SyntaxKind.ReadonlyKeyword)){let s=i.parent;for(;s&&!e.default.isClassDeclaration(s);)
s=s.parent;if(s===m.parent)return this.computedMemberValue(m,u)}}if(e.default.isCallExpression(i)){let m=this.functionValue(i,u);if(m)return m}if(e.default.isElementAccessExpression(
i)){let m=d(i.expression),s=d(i.argumentExpression),g=[];for(let A of m.values)for(let b of s.values)A&&typeof A=="object"&&(typeof b=="string"||typeof b=="numb\
er")&&g.push(Object.hasOwn(A,b)?A[String(b)]:Ce);return{values:Ve(g).filter(A=>A!==Ce),dynamic:m.dynamic||s.dynamic||!g.length||g.includes(Ce)}}if(e.default.isPropertyAccessExpression(
i)){let m=d(i.expression),s=[];for(let g of m.values)g&&typeof g=="object"&&!Array.isArray(g)&&g[i.name.text]!==void 0&&s.push(g[i.name.text]);if(s.length)return{
values:s,dynamic:m.dynamic||s.includes(Ce)}}if(e.default.isIdentifier(i)||e.default.isPropertyAccessExpression(i)){let m=this.symbol(i);if(m&&m.flags&e.default.
SymbolFlags.Alias)try{m=this.checker.getAliasedSymbol(m)}catch{return{values:[],dynamic:!0}}let s=m?.valueDeclaration??m?.declarations?.[0];if(s&&this.bindings.
has(s)){let g=this.bindings.get(s),A=this.references(s).flatMap(b=>e.default.isBinaryExpression(b.parent)&&b.parent.left===b&&b.parent.operatorToken.kind===e.default.
SyntaxKind.EqualsToken?[d(b.parent.right)]:[]);return A.length?{..._e([g,...A]),dynamic:!0}:g}if(s&&e.default.isParameter(s))return this.parameterValues(s,u);if(s&&
e.default.isBindingElement(s)&&e.default.isArrayBindingPattern(s.parent)&&s.parent.elements[0]===s&&e.default.isVariableDeclaration(s.parent.parent)){let g=s.parent.
parent.parent;if(e.default.isVariableDeclarationList(g)&&e.default.isForOfStatement(g.parent))return this.mapKeys(g.parent.expression,u)}if(s&&e.default.isVariableDeclaration(
s)&&!s.initializer&&e.default.isVariableDeclarationList(s.parent)&&e.default.isForOfStatement(s.parent.parent)){let g=d(s.parent.parent.expression);return{values:g.
values.flatMap(A=>Array.isArray(A)?A:[]),dynamic:!(s.parent.flags&e.default.NodeFlags.Const)||g.dynamic||g.values.some(A=>!Array.isArray(A))}}if(s&&(e.default.isVariableDeclaration(
s)||e.default.isPropertyDeclaration(s)||e.default.isPropertyAssignment(s)))return this.declarationValue(s,u);if(!this.checker&&e.default.isIdentifier(i)){for(let g of i.
getSourceFile().statements)if(e.default.isVariableStatement(g)){for(let A of g.declarationList.declarations)if(e.default.isIdentifier(A.name)&&A.name.text===i.text)
return d(A.initializer)}}}return{values:[],dynamic:!0}}};function Nn(f){for(;e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f);)f=f.expression;
return f}function nt(f,i,u=new Set){if(f=Nn(f),u.has(f)||u.size>40)return;if(u=new Set(u).add(f),!e.default.isObjectLiteralExpression(f)){let c=i.checker?.getSymbolAtLocation(
f);c?.flags&&c.flags&e.default.SymbolFlags.Alias&&(c=i.checker?.getAliasedSymbol(c));let d=c?.valueDeclaration;return d&&e.default.isVariableDeclaration(d)&&d.initializer&&
d.initializer!==f?nt(d.initializer,i,u):void 0}let r=new Map;for(let c of f.properties)if(e.default.isPropertyAssignment(c)){let d=ce(c.name);d&&r.set(d,c.initializer)}else
e.default.isShorthandPropertyAssignment(c)&&r.set(c.name.text,c.name);return r}function Te(f){return f.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
Te({values:i,dynamic:!1}):[])}var Wo=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function vs(f){let i=[],u=new In;for(let[r,c]of f){if(!r.endsWith(".ts"))continue;let d=e.default.createSourceFile(r,c,e.default.ScriptTarget.Latest,!0);for(let m of qt(
d)){let s=ct(m);if(!s)continue;let g=nt(s.expression,u),A=Te(u.evaluate(g?.get("selector")))[0];A&&i.push({file:r,name:m.name?.text??"(anonymous)",selector:A,kind:s.
kind})}}return i.sort((r,c)=>r.file.localeCompare(c.file)||r.name.localeCompare(c.name))}async function Ss(f){let i=f.policy.checks;if(!i)return{status:"not_con\
figured",valid:!f.requireSourceChecks&&f.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let u=K.default.resolve(f.root),r=K.default.resolve(
u,f.config.output),c=new Map,d=[],m=[],s=0,g=new Set,A=t=>{let n=JSON.stringify([t.file,t.line,t.column,t.rule,t.source,t.message,t.severity]);g.has(n)||(g.add(
n),d.push(t))},b=new Map,v={policy:f.policy,emit:A,recordProperty(t,n){let a=b.get(t)??new Set;a.add(n),b.set(t,a)},checked:()=>{s++},utilities:await Eo()},P=(t,n,a=0)=>({
file:Ut(u,t),text:n,offset:a}),B=(t,n,a,o="",p=0,l="error",h)=>A(Ge(P(t,o,p),n,l,a,l==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",h));async function J(t){if(!_(u,t)){B(t,"source-error","Source path escapes the project root.");return}let n=K.default.
relative(u,t).split(K.default.sep),a=u;try{for(let o of n)if(a=K.default.join(a,o),(await Et.default.lstat(a)).isSymbolicLink()){B(t,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await Et.default.stat(t)).isFile()){B(t,"source-error","Expected a source file.");return}return await Et.default.
readFile(t,"utf8")}catch(o){B(t,"source-error",`Cannot read source: ${o.message}`);return}}let U=[];for(let t of i.i18n?.dictionaries??[]){let n=K.default.resolve(
u,t.file),a=await J(n);if(a!==void 0)try{U.push((0,Vn.readMessageDictionary)(a,t.complete))}catch(o){B(n,"source-error",`Cannot use message dictionary: ${o.message}`,
a)}}let z=i.i18n?(0,Vn.createMessageChecks)(i.i18n,U,{messages:new Map(Object.entries(Mo)),complete:!0}):void 0,Q=(t,n,a,o,p)=>(l,h,F,S,T,C,y=[],x={start:T,end:C})=>{
s++;let N=a.slice(x.start,x.end).trim(),w=(0,Ie.withBaselineSubject)(Ge(P(t,n,o(T)),l,h,F,S,N),"i18n",F,N);A(p?(0,Ie.withBaselineContext)(w,...p,...y):w)},ae=[],
X=K.default.join(u,"angular.json"),ue,se=!1;try{await Et.default.lstat(X),se=!0}catch(t){t.code!=="ENOENT"&&B(X,"source-error",`Cannot inspect Angular workspace\
: ${t.message}`)}if(se){let t=await J(X);if(t!==void 0)try{let n=(0,Ie.workspaceSourceRoots)(X,t);n.length===1&&(ue=n[0].styles);for(let{name:a,sourceRoot:o}of n){
let p=K.default.resolve(u,o),l=!_(r,p)&&!K.default.relative(u,p).split(K.default.sep).some(F=>Kt.has(F));if(l&&i.source_roots.some(F=>_(K.default.resolve(u,F),p)))
continue;let h=i.excluded_projects?.find(F=>F.name===a);if(h)ae.push({name:a,source_root:o,reason:h.reason});else{let F=l&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";A(Ge(P(X,t),"uncovered-project","warning",`Angular proj\
ect ${a} is outside the inspected source roots: ${o}.`,`${F} For an intentional exclusion, record ${JSON.stringify(a)} with a reason in checks.excluded_projects\
.`,a))}}}catch(n){B(X,"parse-error",n.message,t)}}async function re(t){if(!_(u,t))return B(t,"source-error","Source root escapes the project root."),0;if(_(r,t)||
K.default.relative(u,t).split(K.default.sep).some(n=>Kt.has(n)))return 0;try{let n=await Et.default.lstat(t);if(n.isSymbolicLink())return B(t,"source-error","Sy\
mlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let p of(await Et.default.readdir(t)).sort())o+=await re(K.default.join(t,p));return o}
if(!n.isFile()||!Fs.has(K.default.extname(t)))return 0;let a=await J(t);return a===void 0?0:(c.set(t,a),1)}catch(n){return B(t,"source-error",`Cannot enumerate \
source: ${n.message}`),0}}for(let t of i.source_roots){let n=K.default.resolve(u,t);await re(n)||B(n,"source-error","Configured source root contains no inspecta\
ble source files.")}let de=[],le=[];function G(t){let n=u;for(let a of K.default.relative(u,t).split(K.default.sep)){n=K.default.join(n,a);try{if(je.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let ee=i.local_component_roots===void 0?[u]:[];for(let t of i.local_component_roots??[]){let n=K.default.resolve(
u,t);if(!_(u,n)||_(r,n)||G(n)||K.default.relative(u,n).split(K.default.sep).some(a=>Kt.has(a.toLowerCase()))){B(n,"source-error","Local component root must be a\
 project source directory without symlinks.");continue}try{if(je.default.statSync(n).isDirectory()){ee.push(n);continue}}catch{}B(n,"source-error","Local compon\
ent root is not an accessible source directory.")}function ge(t){return/\.d\.(?:ts|mts|cts)$/.test(t)||K.default.basename(t)==="package.json"}function ye(t,n=!1){
let a=K.default.resolve(t);if(!n&&(ge(a)||/\.(?:js|mjs|cjs)$/.test(a))){let o=[...de,...ge(a)?le:[]].find(p=>_(p,a));if(o)try{return _(je.default.realpathSync(o),
je.default.realpathSync(a))}catch{return!0}}return!(!_(u,a)||G(a)||!n&&_(K.default.join(u,"node_modules"),a))}function pe(t,n=!1){let a=K.default.resolve(t);if(!ye(
a,n)){B(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=je.default.readFileSync(
a,"utf8");return!n&&_(u,a)&&!_(K.default.join(u,"node_modules"),a)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(a)&&!ge(a)&&At(a,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&B(a,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function Fe(t,n=!1){let a=K.default.resolve(t);if(!ye(a,n))return(n||je.default.
existsSync(a))&&B(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return je.default.statSync(
a).isFile()}catch{return!1}}function Ae(t,n=!1){let a=K.default.resolve(t);if(!n&&[...de,...le].some(o=>_(o,a)))try{return[...de,...le].some(o=>_(je.default.realpathSync(
o),je.default.realpathSync(a)))&&je.default.statSync(a).isDirectory()}catch{return!1}if(!_(u,a)||G(a))return!1;try{return je.default.statSync(a).isDirectory()}catch{
return!1}}let xe={useCaseSensitiveFileNames:e.default.sys.useCaseSensitiveFileNames,readFile:t=>pe(t,!0),fileExists:t=>Fe(t,!0),readDirectory:t=>(Ae(t,!0)||B(K.default.
resolve(t),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},rt=new Set;function At(t,n){if(rt.has(t))return;rt.
add(t);let a=e.default.createSourceFile(t,n,e.default.ScriptTarget.Latest,!0),o=l=>{(l.startsWith(".")||K.default.isAbsolute(l))&&!ye(K.default.resolve(K.default.
dirname(t),l))&&B(t,"source-error",`Imported application source is outside the project or symlinked: ${l}`)};function p(l){(e.default.isImportDeclaration(l)||e.default.
isExportDeclaration(l))&&l.moduleSpecifier&&e.default.isStringLiteralLike(l.moduleSpecifier)&&o(l.moduleSpecifier.text),e.default.isImportTypeNode(l)&&e.default.
isLiteralTypeNode(l.argument)&&e.default.isStringLiteralLike(l.argument.literal)&&o(l.argument.literal.text),e.default.isCallExpression(l)&&l.expression.kind===
e.default.SyntaxKind.ImportKeyword&&l.arguments[0]&&e.default.isStringLiteralLike(l.arguments[0])&&o(l.arguments[0].text),e.default.forEachChild(l,p)}p(a);for(let l of a.
referencedFiles)o(l.fileName.startsWith(".")?l.fileName:"./"+l.fileName)}for(let[t,n]of c)t.endsWith(".ts")&&At(t,n);let be={target:e.default.ScriptTarget.Latest,
module:e.default.ModuleKind.ESNext,moduleResolution:e.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let t=K.default.
resolve(u,i.tsconfig),n=await J(t);if(n!==void 0){let a=e.default.parseConfigFileTextToJson(t,n);if(a.error)B(t,"parse-error",e.default.flattenDiagnosticMessageText(
a.error.messageText,`
`),n);else{let o=e.default.parseJsonConfigFileContent(a.config,xe,K.default.dirname(t));be=o.options;for(let p of o.errors)p.code!==18003&&B(t,"parse-error",e.default.
flattenDiagnosticMessageText(p.messageText,`
`),n)}}}let Re=e.default.createCompilerHost(be),we=t=>Re.getCanonicalFileName(K.default.normalize(t)),ze=new Set([...c.keys()].map(we)),We=t=>ze.has(we(t)),qe=e.default.
getDefaultLibFilePath(be),Le,et=K.default.join(u,"node_modules");try{je.default.statSync(et).isDirectory()&&de.push(et,je.default.realpathSync(et))}catch{}if(je.default.
existsSync(qe)&&(Le=K.default.dirname(qe)),Le&&_(u,Le)&&!_(et,Le)&&G(Le)&&(B(Le,"source-error","Packaged TypeScript library roots cannot traverse a source symli\
nk."),Le=void 0),Le){try{le.push(Le,je.default.realpathSync(Le))}catch{}Re.getDefaultLibFileName=t=>K.default.join(Le,K.default.basename(e.default.getDefaultLibFilePath(
t))),Re.getDefaultLibLocation=()=>Le}else!be.noLib&&[...c.keys()].some(t=>t.endsWith(".ts"))&&B([...c.keys()].find(t=>t.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let Lt=t=>{let n=K.default.resolve(t);return _(u,n)&&!_(et,n)&&!G(
n)?!0:[...de,...le].some(a=>_(a,n))&&(Ae(n)||Fe(n))},Rn=[...be.typeRoots??[],...be.rootDirs??[],...be.baseUrl?[be.baseUrl]:[]],$t=be.baseUrl??(typeof be.pathsBasePath==
"string"?be.pathsBasePath:i.tsconfig?K.default.dirname(K.default.resolve(u,i.tsconfig)):u);for(let t of Object.values(be.paths??{}))for(let n of t)Rn.push(K.default.
resolve($t,n.split("*")[0]||"."));for(let t of Rn)Lt(t)||B(K.default.resolve(t),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(Re.readFile=t=>pe(t),Re.fileExists=t=>Fe(t),Re.directoryExists=t=>Ae(t),Re.realpath=t=>_(u,t)&&!_(et,t)?t:ye(t)?(()=>{
try{return je.default.realpathSync(t)}catch{return t}})():t,Re.getDirectories=t=>Ae(t)?je.default.readdirSync(t,{withFileTypes:!0}).filter(n=>Ae(K.default.join(
t,n.name))).map(n=>n.name):[],Re.readDirectory=()=>[],Re.getCurrentDirectory=()=>u,Le)for(let t of be.lib??[])Fe(K.default.join(Le,t))||B(K.default.join(Le,t),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let ke=e.default.createProgram([...c.keys()].filter(
t=>t.endsWith(".ts")),be,Re),I=ke.getTypeChecker(),W=new In(I,le,void 0,void 0,ke.getSourceFiles().filter(t=>!t.isDeclarationFile&&!_(et,t.fileName))),dt=K.default.
join(r,"angular"),gi=t=>t.text.startsWith(".")&&_(dt,K.default.resolve(K.default.dirname(t.getSourceFile().fileName),t.text))||(I.getSymbolAtLocation(t)?.declarations?.
some(n=>_(dt,K.default.resolve(n.getSourceFile().fileName)))??!1),hi=e.default.createModuleResolutionCache(u,Re.getCanonicalFileName,be);function yi(t,n,a){return e.default.
resolveModuleName(t,n.fileName,be,Re,hi,void 0,e.default.getModeForUsageLocation(n,a,be)).resolvedModule}let Ho=Vo({angularOutput:dt,config:f.config,compilerHost:Re,
compilerOptions:be,resolutionCache:hi,checker:I,fileKey:we,within:_,resolveModule:yi,projectPath:t=>Ut(u,t),reviewValueImport(t,n,a){/^(motion|motion-dom|framer-motion|animejs|ola|shifty|tweenjs)(?:\/|$)/.
test(n.text)&&(a&&!a.isExternalLibraryImport||(s++,A(Ge(P(t.fileName,t.text,n.getStart(t)),"unresolved","warning",`Review the direct motion engine reference to \
'${n.text}'. Angular component approvals do not cover this API.`,"Prefer the generated motion entry. Check dependency approval and reduced motion for specialist\
 integrations.",n.getText(t)))))},warn(t,n,a,o){A(Ge(P(t.fileName,t.text,n.getStart(t)),"generated-internal-import","warning",a,o,n.getText(t)))}});for(let t of ke.
getSourceFiles())We(t.fileName)&&Ho(t);function Fi(t){let n=W.evaluate(t.right);return[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.
SyntaxKind.AmpersandAmpersandEqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken].includes(t.operatorToken.kind)?n:t.operatorToken.kind===e.default.SyntaxKind.
PlusEqualsToken?mi({values:[],dynamic:!0},n):{values:[],dynamic:!0}}function bi(t){if(Oo(t)){let n;return{target:t.left,value:()=>n??=Fi(t)}}if(bs(t))return{target:t.
operand,value:()=>({values:[],dynamic:!0})}}function vi(t,n){let a=ce(n.name),o=t.arguments.length?W.evaluate(t.arguments[0]):{values:a===void 0?[]:[a],dynamic:a===
void 0},p=Ve(o.values);return{values:p.filter(l=>typeof l=="string").map(l=>/^attr\.(style|class|id)$/.exec(l)?.[1]??l),dynamic:o.dynamic||p.some(l=>typeof l!="\
string")}}for(let t of ke.getSyntacticDiagnostics())t.file&&We(t.file.fileName)&&B(t.file.fileName,"parse-error",e.default.flattenDiagnosticMessageText(t.messageText,
`
`),t.file.text,t.start??0);let Ht=[],yt=t=>de.some(n=>_(n,t))||_(u,t)&&K.default.relative(u,t).split(K.default.sep).includes("node_modules"),Si={...be,paths:void 0,
baseUrl:void 0},Go=e.default.createModuleResolutionCache(u,Re.getCanonicalFileName,Si),Mn=new Map,Gt=t=>t&&t.flags&e.default.SymbolFlags.Alias?I.getAliasedSymbol(
t):t;function _o(t,n){let a=Mn.get(t);if(a!==void 0)return a;if(Mn.set(t,!1),t.text.startsWith(".")||K.default.isAbsolute(t.text)||!n.declarations?.some(S=>e.default.
isSourceFile(S)&&yt(S.fileName)))return!1;let o=t.getSourceFile(),p=yi(t.text,o,t);if(!p||!yt(p.resolvedFileName))return!1;let l=be.paths||be.baseUrl?e.default.
resolveModuleName(t.text,o.fileName,Si,Re,Go,void 0,ke.getModeForUsageLocation(o,t)).resolvedModule:p,h=l?.packageId?.name,F=!!l?.isExternalLibraryImport&&l.resolvedFileName===
p.resolvedFileName&&!!h&&(t.text===h||t.text.startsWith(h+"/"));return Mn.set(t,F),F}function Pt(t,n,a,o){if(!e.default.isStringLiteralLike(t)||o.has(t))return[];
let p=I.getSymbolAtLocation(t);if(!p||Gt(I.getExportsOfModule(p).find(T=>T.name===n))!==a)return[];if(_o(t,p))return[{surface:{specifier:t,module:p},export:n}];
let l=new Set(o).add(t),h=[],F=[],S=!1;for(let T of p.declarations??[])if(e.default.isSourceFile(T))for(let C of T.statements){if(n==="default"&&e.default.isExportAssignment(
C)&&!C.isExportEquals){S=!0,h.push(...wi(Nn(C.expression),a,l));continue}if(!(!e.default.isExportDeclaration(C)||C.isTypeOnly)&&(!C.exportClause&&C.moduleSpecifier&&
n!=="default"&&F.push(C.moduleSpecifier),!(!C.exportClause||!e.default.isNamedExports(C.exportClause))))for(let y of C.exportClause.elements)y.name.text===n&&(S=
!0,!y.isTypeOnly&&(C.moduleSpecifier?h.push(...Pt(C.moduleSpecifier,(y.propertyName??y.name).text,a,l)):h.push(...xi(I.getExportSpecifierLocalTargetSymbol(y),a,
l))))}return S?h:F.flatMap(T=>Pt(T,n,a,l))}function xi(t,n,a){let o=[];for(let p of t?.declarations??[])e.default.isImportSpecifier(p)&&!p.isTypeOnly&&!p.parent.
parent.isTypeOnly?o.push(...Pt(p.parent.parent.parent.moduleSpecifier,(p.propertyName??p.name).text,n,a)):e.default.isImportClause(p)&&!p.isTypeOnly&&o.push(...Pt(
p.parent.moduleSpecifier,"default",n,a));return o}function wi(t,n,a=new Set){let o=e.default.isPropertyAccessExpression(t)?t.expression:e.default.isQualifiedName(
t)?t.left:void 0;if(!o){let F=e.default.isIdentifier(t)?W.symbol(t):I.getSymbolAtLocation(t);return xi(F,n,a)}let p=e.default.isPropertyAccessExpression(t)?t.name.
text:t.right.text,l=I.getSymbolAtLocation(o),h=new Set;for(;l&&!h.has(l);){h.add(l);for(let F of l.declarations??[]){if(e.default.isNamespaceImport(F)&&!F.parent.
isTypeOnly)return Pt(F.parent.parent.moduleSpecifier,p,n,a);if(e.default.isNamespaceExport(F)&&F.parent.moduleSpecifier&&!F.parent.isTypeOnly)return Pt(F.parent.
moduleSpecifier,p,n,a)}l=l.flags&e.default.SymbolFlags.Alias?I.getImmediateAliasedSymbol(l):void 0}return[]}let Yo=t=>i.approved_components.some(n=>n.module===t.
module&&n.export===t.export),cn=new te.DomElementSchemaRegistry;for(let t of ke.getSourceFiles())for(let n of qt(t)){let a=ct(n,I),o,p=a?.kind;if(a){let y=nt(a.
expression,W),x=y?.get("selector");o=Te(W.evaluate(x))[0],a.kind==="component"&&y&&(!x||o==="")&&(o=cn.getDefaultComponentElementName())}if(!o)for(let y of n.members){
if(!e.default.isPropertyDeclaration(y)||!y.type||!e.default.isTypeReferenceNode(y.type))continue;let x=ce(y.name);if(x!=="\u0275cmp"&&x!=="\u0275dir")continue;p=
x==="\u0275cmp"?"component":"directive";let N=y.type.typeArguments?.[1];N&&e.default.isLiteralTypeNode(N)&&e.default.isStringLiteral(N.literal)&&(o=N.literal.text)}
if(!o||!p)continue;let l=_(r,t.fileName)||f.policy.generated_components.some(y=>y.name===n.name?.text&&y.selector===o&&we(t.fileName)===we(K.default.resolve(u,y.
file))),h=yt(t.fileName)&&/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(t.fileName.replaceAll("\\","/")),F=!!a&&!t.isDeclarationFile&&!yt(t.fileName)&&
ye(t.fileName)&&!K.default.relative(u,t.fileName).split(K.default.sep).some(y=>Kt.has(y.toLowerCase()))&&ee.some(y=>_(y,t.fileName)),S=l?"generated":h?"angular":
F?"application":yt(t.fileName)?"external":"unknown",T=We(t.fileName)?"inside":F?"outside":"not-applicable",C=S==="application"&&T==="outside"?i.unchecked_local_components??
"error":S==="generated"||S==="angular"||S==="application"?"allow":"error";Ht.push({file:t.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:p,node:n,ownership:S,
inspection:T,usage:C})}for(let t of f.policy.generated_components)Ht.some(n=>n.ownership==="generated"&&we(n.file)===we(K.default.resolve(u,t.file))&&n.selector===
t.selector&&n.name===t.name)||Ht.push({...t,ownership:"generated",inspection:"not-applicable",usage:"allow"});function Ei(t){return kt(t).some(n=>e.default.isCallExpression(
n.expression)&&Ue(n.expression.expression,t.getSourceFile(),I)==="Pipe")?!0:t.members.some(n=>{if(!e.default.isPropertyDeclaration(n)||ce(n.name)!=="\u0275pipe"||
!n.type||!e.default.isTypeReferenceNode(n.type))return!1;let a=n.type.typeName;if(e.default.isIdentifier(a))return Ue(a,t.getSourceFile(),I)==="\u0275\u0275PipeDeclaratio\
n";if(e.default.isQualifiedName(a)&&e.default.isIdentifier(a.left)){for(let o of t.getSourceFile().statements)if(e.default.isImportDeclaration(o)&&e.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&e.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===a.left.text&&a.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let Ti=new Map(Ht.filter(t=>t.node).map(t=>[t.node,t]));
function On(t){for(let n of kt(t)){let a=n.expression;if(e.default.isCallExpression(a)&&Ue(a.expression,t.getSourceFile(),I)==="NgModule")return a}}function ki(t){
if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t)||e.default.isNonNullExpression(t))return t.expression;
if(!e.default.isCallExpression(t)||t.arguments.length!==1||Ue(t.expression,t.getSourceFile(),I)!=="forwardRef")return;let n=Nn(t.arguments[0]);if(!e.default.isArrowFunction(
n)&&!e.default.isFunctionExpression(n))return;if(!e.default.isBlock(n.body))return n.body;let[a]=n.body.statements;if(n.body.statements.length===1&&e.default.isReturnStatement(
a))return a.expression}function Ci(t){if(t){if(e.default.isVariableDeclaration(t))return t.initializer;if(e.default.isExportAssignment(t)&&!t.isExportEquals)return t.
expression}}function ut(t,n,a=new Set,o=[],p=!1){if(a.has(t)){p&&(n.incompleteModule=!0);return}let l=new Set(a).add(t);if(e.default.isArrayLiteralExpression(t)||
e.default.isTupleTypeNode(t)){for(let V of t.elements)ut(e.default.isSpreadElement(V)?V.expression:V,n,l,o,p);return}let h=ki(t);if(h){ut(h,n,l,o,p);return}if(p&&
e.default.isCallExpression(t)&&e.default.isPropertyAccessExpression(t.expression)){let V=t.expression.expression,D=Gt(I.getSymbolAtLocation(V)),$=I.getTypeAtLocation(
t).getProperty("ngModule"),H=$&&I.getTypeOfSymbolAtLocation($,t).getConstructSignatures();if(D&&H?.length===1&&H[0].getReturnType().getSymbol()===D){ut(V,n,l,o,
p);return}}if(t.kind===e.default.SyntaxKind.NeverKeyword)return;let F=e.default.isTypeQueryNode(t)?t.exprName:e.default.isTypeReferenceNode(t)?t.typeName:t,S=Gt(
e.default.isIdentifier(F)||e.default.isPropertyAccessExpression(F)?W.symbol(F):I.getSymbolAtLocation(F)),T=S?.valueDeclaration??S?.declarations?.[0],C=Ci(T);if(C){
ut(C,n,l,o,p);return}if(!S||!T||!e.default.isClassDeclaration(T)){p&&(n.incompleteModule=!0);return}let y=Ti.get(T),x=yt(T.getSourceFile().fileName)?wi(F,S):[];
if(y){let V=n.declarations.get(y)??[];for(let D of x)V.push({module:D.surface.specifier.text,export:D.export});for(let D of o)for(let $ of I.getExportsOfModule(
D.module))Gt($)===S&&V.push({module:D.specifier.text,export:$.name});n.declarations.set(y,V);return}let N=[...o,...x.map(V=>V.surface)];for(let V of T.members)if(e.default.
isPropertyDeclaration(V)&&ce(V.name)==="\u0275mod"&&V.type&&e.default.isTypeReferenceNode(V.type)){let D=V.type.typeArguments?.[3];D?ut(D,n,l,N,p):p&&(n.incompleteModule=
!0);return}let w=On(T);if(w){let V=w.arguments[0];if(!V)return;let D=nt(V,W),$=D?.get("exports");$?ut($,n,l,N,!0):D||(n.incompleteModule=!0);return}p&&!Ei(T)&&(n.
incompleteModule=!0)}let Ai=()=>({declarations:new Map,incompleteModule:!1}),Li=new Map;for(let t of ke.getSourceFiles())if(!(t.isDeclarationFile||yt(t.fileName)))
for(let n of qt(t)){let a=On(n)?.arguments[0],o=a&&nt(a,W),p=o?.get("declarations");if(!p)continue;let l=Ai();ut(p,l,void 0,void 0,!0);let h=[...l.declarations.
keys()],F=o?.get("imports");F&&ut(F,l,void 0,void 0,!0);for(let S of h)S.node&&Li.set(S.node,l)}let Pi=new Map;function Di(t,n){let a=Pi.get(t);if(a)return a;let o=n?.
get("imports"),p=Li.get(t),l=p??Ai();o&&!p&&ut(o,l);let h=Ti.get(t);!p&&h?.kind==="component"&&l.declarations.set(h,[]);let F=n?.get("standalone");return!p&&F&&
W.evaluate(F).values.includes(!1)&&(l.incompleteModule=!0),Pi.set(t,l),l}let Ni=new te.SelectorMatcher,Ii=new Map;for(let t of Ht)try{let n=te.CssSelector.parse(
t.selector);Ni.addSelectables(n,t),t.node&&Ii.set(t.node,n)}catch{We(t.file)&&B(t.file,"parse-error",`Invalid Angular selector ${t.selector}.`)}let jn="Check th\
e template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function Vi(t,n,a=!1){let o=(0,te.createCssSelectorFromNode)(
t),p=new Set,l=!1;return Ni.match(o,(h,F)=>{F.kind==="directive"&&F.ownership==="angular"&&h.element&&h.element===o.element&&n?.declarations.get(F)?.some(S=>/^@angular\/(core|common|forms|router)$/.
test(S.module))&&(l=!0),(n?.declarations.has(F)||!F.node||a&&(F.inspection==="inside"||F.ownership!=="application"))&&p.add(F)}),{matches:p,angularElement:l}}let dn=new Set,
Ri=new Set,it=new Set,pn=new Map,Bn=new Map,Wn=new Set,Kn=new Set,Mi=new Map;function Me(t,n,a,o,p){B(t,"unresolved",o,n,a,"warning",p)}function Pe(t,n,a,o,p="",l=v,h=it){
let F=new Set,S=new Set(Xe(t)),T=!!t.fragments,C={...l,separateLiteralValues:l.separateLiteralValues||!!(t.dynamic&&t.fragments),emit:x=>{let N=x;if(T){let V=/Concrete value (.+?) in /.
exec(x.message)?.[1]??"",D=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(V);(x.rule==="parse-error"||x.rule==="literal-token"&&!D||x.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(x.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(x.source)))&&(N={...x,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+x.message})}if(t.fragments){let V=x.source.slice(
x.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(x.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(V))){let $=a.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(x.source)?.[0]||n,H=N.rule==="literal-token"?/Concrete value (.+?) in /.exec(N.message)?.[1]:void 0,
q=H?`${$}:(dynamic expression; fixed ${H})`:`${$}:(dynamic expression)`;N={...N,source:l===v?`${o.text.slice(o.offset).split(`
`)[0]} :: ${q}`:q}}}let w=`${N.file}:${N.line}:${N.column}:${N.rule}:${N.message}:${N.source}`;t.dynamic&&T&&N.rule==="unresolved"||F.has(w)||(F.add(w),l.emit(N))}};
for(let x of t.values)if(T=!!t.fragments&&!S.has(x),!(x===Ce||x===null||x===void 0||typeof x=="boolean")&&!(T&&typeof x=="string"&&Wo.test(x))){if(Array.isArray(
x)){T=!1,Pe(pi.get(x)??{values:x,dynamic:!1,fragments:t.fragments,completeValues:S.has(x)?x:void 0},n,a,o,p,C,h);continue}if(typeof x=="object"){T=!1;for(let[N,
w]of Object.entries(x)){if(n==="class"){st(w)&&(0,Se.checkClasses)(N,o,C,h);continue}Pe(zt(w),"style",N,o,"",C,h)}}else n==="class"?(0,Se.checkClasses)(String(x),
o,C,h):n==="css"?(0,Se.checkCSS)(String(x),o,C):(0,Se.checkStyle)(a.replace(/^--%NS%/,"--"),String(x)+p,o,C)}let y=n==="class"&&t.classDomain&&ko(t.classDomain,
{utilities:l.utilities,resolveComputed:x=>W.computedCallBody(x),isTrustedInputRead:x=>W.trustedInputRead(x),intrinsicRegExpTestIntact:W.classGuardIntact()});t.dynamic&&
!y&&l.emit(Ge(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function De(t){for(;e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t);)t=t.expression;return t}function Oi(t){let n=I.getNonNullableType(I.getTypeAtLocation(
t));function a(p,l=0){if(l>32)return!1;let h=T=>a(T,l+1);if(p.isUnion())return p.types.every(h);if(p.isIntersection())return p.types.some(h);if(p.flags&e.default.
TypeFlags.TypeParameter){let T=I.getBaseConstraintOfType(p);return!!T&&h(T)}let F=p.getSymbol();return F?.name==="Element"&&F.declarations?.some(T=>{let C=T.getSourceFile().
fileName;return e.default.isInterfaceDeclaration(T)&&K.default.basename(C)==="lib.dom.d.ts"&&le.some(y=>_(y,C))})?!0:(F&&F.flags&(e.default.SymbolFlags.Class|e.default.
SymbolFlags.Interface)?I.getDeclaredTypeOfSymbol(F):p).getBaseTypes()?.some(h)??!1}let o=I.getPropertyOfType(n,"animate")?.declarations;return!!o?.length&&a(n)&&
o.every(p=>{let l=p.getSourceFile().fileName;return e.default.isMethodSignature(p)&&K.default.basename(l)==="lib.dom.d.ts"&&le.some(h=>_(h,l))})}function Qo(t,n){
s++;let a=new Map([["duration","animation-duration"],["delay","animation-delay"],["endDelay","animation-delay"],["easing","animation-timing-function"]]),o=!1;function p(E,R){
let O=a.get(E);if(O){o||=R.dynamic;for(let L of Xe(R))L==null||E==="duration"&&L==="auto"||(typeof L=="number"&&E!=="easing"?(0,Se.checkStyle)(O,L+"ms",n,v):typeof L==
"string"?(0,Se.checkStyle)(O,L,n,v):o=!0)}}let l={values:[],dynamic:!0},h={definite:!1,value:l};function F(E){let R=E.filter(O=>O!==void 0);if(R.length)return{definite:R.
length===E.length&&R.every(O=>O.definite),value:_e(R.map(O=>O.value))}}function S(E){for(;!e.default.isStatement(E);){if(e.default.isFunctionLike(E)||e.default.
isSourceFile(E))return;E=E.parent}return E}function T(E){return e.default.isBinaryExpression(E)&&(E.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken||
E.operatorToken.kind===e.default.SyntaxKind.BarBarToken||E.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken)}function C(E,R,O){let L=S(R),k=L&&
S(E)?.parent===L.parent&&(e.default.isBlock(L.parent)||e.default.isSourceFile(L.parent))?L.parent:void 0,j=new Map,Y=new Set;function ie(Ee,ot){return Y.size>=128||
Y.has(Ee)||W.exported(Ee)?!1:(Y.add(Ee),W.references(Ee).every(gt=>{let ve=W.accessUse(gt);for(;!me(De(ve),I)&&(e.default.isConditionalExpression(ve.parent)&&ve.
parent.condition!==ve||T(ve.parent));)ve=W.accessUse(ve.parent);let tt=S(ve),vt=!!L&&!!k&&tt?.parent===k;if(vt&&tt.pos>=L.end)return!0;let ht=De(ve);if(W.written(
ve)){let xt=ve.parent,ai=me(ht,I),ri=O?ht===gt?"value":void 0:ai&&De(ai.receiver)===gt?ai.name:void 0;if(!ot||!vt||!e.default.isExpressionStatement(tt)||!e.default.
isBinaryExpression(xt)||xt.operatorToken.kind!==e.default.SyntaxKind.EqualsToken||De(tt.expression)!==xt||ri===void 0)return!1;if(tt===L)return xt.right.pos<=R.
pos&&R.end<=xt.right.end;let fo=j.get(ri);return(!fo||fo.pos<xt.right.pos)&&j.set(ri,xt.right),!0}if(O)return!0;if(e.default.isPropertyAccessExpression(ht)||e.default.
isElementAccessExpression(ht))return!(e.default.isCallExpression(ve.parent)&&ve.parent.expression===ve);let Qe=ve.parent;if(e.default.isSpreadAssignment(Qe))return!0;
if(e.default.isVariableDeclaration(Qe)&&e.default.isIdentifier(Qe.name)&&Qe.initializer===ve&&e.default.isVariableDeclarationList(Qe.parent)&&Qe.parent.flags&e.default.
NodeFlags.Const)return ie(Qe,ot&&De(ve)===gt);if(!e.default.isCallExpression(Qe)||Qe.arguments[1]!==ve)return!1;let St=me(De(Qe.expression),I);return St?.name===
"animate"&&Oi(St.receiver)}))}if(!ie(E,!0))return;let fe=E.initializer&&De(E.initializer);if(!(!O&&j.size&&(!fe||!e.default.isObjectLiteralExpression(fe)||fe.properties.
some(Ee=>e.default.isGetAccessorDeclaration(Ee)||e.default.isSetAccessorDeclaration(Ee)))))return j}let y=128,x=new Map,N=!1,w=[],V=new Map;function D(E){let R=q(
E,!0);return R.dynamic&&w.push(E),R}function $(E){let R=W.symbol(E);R&&R.flags&e.default.SymbolFlags.Alias&&(R=I.getAliasedSymbol(R));let O=R?.valueDeclaration;
return O&&e.default.isVariableDeclaration(O)&&e.default.isVariableDeclarationList(O.parent)?O:void 0}function H(E,R){for(;E!==R;){let O=W.accessUse(E);if(De(O)!==
E)return!1;let L=O.parent;if(e.default.isPrefixUnaryExpression(L))return L.operator===e.default.SyntaxKind.ExclamationToken;if(!e.default.isBinaryExpression(L)||
L.operatorToken.kind!==e.default.SyntaxKind.AmpersandAmpersandToken&&L.operatorToken.kind!==e.default.SyntaxKind.BarBarToken)return!1;E=L}return!0}function q(E,R=!1){
return--y<0?l:W.evaluate(E,new Set,O=>{if(e.default.isConditionalExpression(O))return fi(D(O.condition),()=>q(O.whenTrue),()=>q(O.whenFalse));if(e.default.isIdentifier(
O)){let j=$(O)??W.symbol(O)?.valueDeclaration;if(!j)return O.text==="undefined"?void 0:l;let Y=H(O,R&&E?De(E):void 0),ie=x.get(j);if(ie!==void 0)return ie==="fa\
lsy"&&!Y?(N=!0,l):zt(ie===!0);let fe=l;if(e.default.isVariableDeclaration(j))if(j.parent.flags&e.default.NodeFlags.Const)fe=q(j.initializer,Y);else{let Ee=C(j,O,
!0);Ee&&(fe=q(Ee.get("value")??j.initializer))}return(fe.dynamic||fe.values.length>1)&&I.getTypeAtLocation(O).flags&e.default.TypeFlags.BooleanLike&&w.push(j),fe}
if(e.default.isArrayLiteralExpression(O)||e.default.isObjectLiteralExpression(O)||e.default.isCallExpression(O))return l;let L=me(O,I);if(!L)return;if(L.name===
void 0)return l;let k=Z(L.receiver,L.name,!0,O);return k?k.definite?k.value:_e([k.value,zt(void 0)]):zt(void 0)})}function Z(E,R,O=!1,L=E){if(--y<0)return h;if(E=
De(E),e.default.isIdentifier(E)){let k=$(E);if(k?.initializer&&!(I.getTypeAtLocation(E).flags&e.default.TypeFlags.NumberLike)){if(!(k.parent.flags&e.default.NodeFlags.
Const))return h;let j=De(k.initializer);if(e.default.isIdentifier(j))return Z(j,R,O,L);let Y=C(k,L,!1);if(!Y)return h;let ie=Y.get(R);return ie?{definite:!0,value:q(
ie)}:Z(j,R,O,L)}}if(e.default.isConditionalExpression(E)||T(E)&&E.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken){let[k,j,Y]=e.default.isConditionalExpression(
E)?[E.condition,E.whenTrue,E.whenFalse]:[E.left,E.right,void 0],ie=w.length,fe=N,Ee=D(k),ot=new Set(w.slice(ie)),gt=Ve(Ee.values),ve=[],tt=y;(Ee.dynamic||gt.some(
Boolean))&&ve.push(Z(j,R,O,L));let vt=y;(Ee.dynamic||gt.some(St=>!St))&&ve.push(Y?Z(Y,R,O,L):void 0);let ht=Math.min(tt-vt,vt-y);for(let St of ot)V.set(St,(V.get(
St)??0)+ht);let Qe=F(ve);return Qe||(w.length=ie,N=fe),Qe}if(T(E)){let k=De(E.left),j=e.default.isIdentifier(k)?$(k):void 0,Y=j?.initializer&&j.parent.flags&e.default.
NodeFlags.Const?De(j.initializer):k;if(e.default.isObjectLiteralExpression(Y))return Z(k,R,O,L)}if(e.default.isObjectLiteralExpression(E)){let k;for(let j=E.properties.
length-1;j>=0;j--){let Y=E.properties[j],ie;if(e.default.isSpreadAssignment(Y))ie=Z(Y.expression,R,!0,Y.expression);else{let fe=e.default.isComputedPropertyName(
Y.name)?Ye(Y.name.expression,I):ce(Y.name);fe===void 0?ie=h:fe===R&&(ie={definite:!0,value:q(e.default.isPropertyAssignment(Y)?Y.initializer:e.default.isShorthandPropertyAssignment(
Y)?Y.name:void 0)})}if(ie&&(k=k?{definite:ie.definite,value:_e([ie.value,k.value])}:ie,k.definite))break}return k}return O?h:R==="duration"?{definite:!0,value:q(
E)}:void 0}function Ne(E){if(e.default.isParameter(E)&&E.questionToken)return!1;if(!I.isTypeAssignableTo(I.getUndefinedType(),I.getBooleanType()))return!0;if(e.default.
isParameter(E)||!E.initializer)return!1;let R=De(E.initializer);return R.kind===e.default.SyntaxKind.TrueKeyword||R.kind===e.default.SyntaxKind.FalseKeyword||e.default.
isPrefixUnaryExpression(R)&&R.operator===e.default.SyntaxKind.ExclamationToken}function M(E){y=128,N=!1,w.length=0,V.clear();let R=Z(t,E);if(N)return h;let O=new Set,
L=new Set;for(let fe of w)O.has(fe)&&L.add(fe),O.add(fe);if(y>=0&&(!R||!L.size))return R;let j=(y<0?[...new Set([...O,...V.keys()])].sort((fe,Ee)=>(V.get(Ee)??0)-
(V.get(fe)??0)):[...L]).find(fe=>(e.default.isVariableDeclaration(fe)||e.default.isParameter(fe))&&e.default.isIdentifier(fe.name)&&!!(I.getTypeAtLocation(fe.name).
flags&e.default.TypeFlags.BooleanLike)&&!W.references(fe).some(Ee=>W.written(W.accessUse(Ee))));if(!j||x.size>=4)return h;x.set(j,!0);let Y=M(E);x.set(j,Ne(j)?!1:
"falsy");let ie=M(E);return x.delete(j),F([Y,ie])}for(let E of a.keys()){let R=M(E);R&&p(E,R.value)}o&&A(Ge(n,"unresolved","warning","Cannot fully resolve Eleme\
nt.animate timing. Known literal branches were inspected.","Check the timing against the active motion tokens and the reduced-motion preference."))}function Ze(t,n,a=0){
if(!t||a>40)return{values:[],dynamic:!0};let o=p=>Ze(p,n,a+1);switch(Bo.get(t.constructor)){case"ASTWithSource":return o(t.ast);case"PrefixNot":{let p=o(t.expression);
return{values:Ve(p.values).filter(l=>l!==Ce).map(l=>!l),dynamic:p.dynamic}}case"LiteralPrimitive":return{values:[t.value],dynamic:!1};case"LiteralArray":{let p=t.
expressions.map(o),l=p.flatMap(h=>h.values);return pi.set(l,_e(p)),{values:[l],dynamic:p.some(h=>h.dynamic),fragments:p.some(h=>h.fragments)}}case"LiteralMap":{
let p={},l=!1,h=!1;return t.keys.forEach((F,S)=>{let T=o(t.values[S]);p[F.key]=zo(T),l||=T.dynamic,h||=!!T.fragments}),{values:[p],dynamic:l,fragments:h}}case"C\
onditional":return fi(o(t.condition),()=>o(t.trueExp),()=>o(t.falseExp));case"Call":{let p=t.receiver;if(p instanceof te.PropertyRead&&(p.receiver instanceof te.ImplicitReceiver||
p.receiver instanceof te.ThisReceiver)){let l=n.get(p.name);if(l&&e.default.isPropertyDeclaration(l.parent)&&!t.args.length)return W.computedMemberValue(l.parent);
if(l&&e.default.isMethodDeclaration(l.parent))return W.methodValue(l.parent,t.args.map(o))}return{values:[],dynamic:!0}}case"Binary":{let p=o(t.left);if(["||","\
??","&&"].includes(t.operation))return Dn(p,()=>o(t.right),t.operation);let l=o(t.right);return t.operation==="+"?mi(p,l):{values:[],dynamic:!0}}case"PropertyRe\
ad":if((t.receiver instanceof te.ImplicitReceiver||t.receiver instanceof te.ThisReceiver)&&n.has(t.name)){let p=n.get(t.name);return e.default.isPropertyDeclaration(
p.parent)?W.declarationValue(p.parent):W.evaluate(p)}return{values:[],dynamic:!0};case"Interpolation":{let p=t.expressions.map(o);return{values:[...t.strings.filter(
l=>l.trim()),...p.flatMap(l=>l.values)],dynamic:!0,fragments:!0}}default:return{values:[],dynamic:!0}}}function _t(t,n,a=new Set){if(a.has(t))return;if(a.add(t),
e.default.isStringLiteralLike(t))return t.text===n?t:void 0;if(e.default.isArrayLiteralExpression(t))for(let l of t.elements){let h=_t(e.default.isSpreadElement(
l)?l.expression:l,n,a);if(h)return h}if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return _t(t.expression,
n,a);let o=W.symbol(t);o&&o.flags&e.default.SymbolFlags.Alias&&(o=I.getAliasedSymbol(o));let p=o?.valueDeclaration;if(p&&e.default.isVariableDeclaration(p)&&p.initializer)
return _t(p.initializer,n,a)}function ji(t){let n=t.getText().slice(1,-1),a=[],o=0;for(;o<n.length;){let l=o;if(n[o]!=="\\"){a.push(l),o+=n[o]==="\r"&&n[o+1]===
`
`?2:1;continue}o++;let h=n[o++];if(h===`
`||h==="\r"){h==="\r"&&n[o]===`
`&&o++;continue}if(h==="x")o+=2;else if(h==="u")if(n[o]==="{"){let F=n.indexOf("}",o),S=Number.parseInt(n.slice(o+1,F),16);o=F<0?n.length:F+1,S>65535&&a.push(l)}else
o+=4;a.push(l)}let p=t.getStart()+1;return l=>p+(a[l]??n.length)}function Ft(t,n=new Set){if(n.has(t))return[];if(n=new Set(n).add(t),e.default.isArrayLiteralExpression(
t))return t.elements.flatMap(l=>Ft(e.default.isSpreadElement(l)?l.expression:l,n));if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.
isSatisfiesExpression(t))return Ft(t.expression,n);let a=W.symbol(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=I.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer)return Ft(o.initializer,n);if(e.default.isBinaryExpression(t)&&t.operatorToken.kind===e.default.SyntaxKind.
PlusToken){let l=[...Ft(t.left,n),...Ft(t.right,n)];if(l.length&&l.every(h=>{if(h.fragments)return!1;try{return Tt.default.parse(h.value),!0}catch{return!1}}))return l}
let p=W.evaluate(t);return Te(p).map(l=>({value:l,expression:t,fragments:p.fragments}))}let Bi=new Set,Un=new Map;async function zn(t){if(We(t))return!0;if(Un.has(
t))return Un.get(t);let a=await J(t)!==void 0;return Un.set(t,a),a&&dn.add(t),a}function Zo(t,n){let a=t.node;if(!a)return t.kind==="component";let o=ct(a,I),p=o?
nt(o.expression,W)?.get("inputs"):void 0;if(p&&Te(W.evaluate(p)).some(l=>l.split(":").at(-1)?.trim()===n))return!0;for(let l of a.members){if(e.default.isPropertyDeclaration(
l)&&["\u0275cmp","\u0275dir"].includes(ce(l.name)??"")&&l.type&&e.default.isTypeReferenceNode(l.type)){let h=l.type.typeArguments?.[3];if(h&&e.default.isTypeLiteralNode(
h)){for(let F of h.members)if(e.default.isPropertySignature(F)&&F.type&&(e.default.isLiteralTypeNode(F.type)&&e.default.isStringLiteral(F.type.literal)&&F.type.
literal.text===n||e.default.isTypeLiteralNode(F.type)&&F.type.members.some(S=>e.default.isPropertySignature(S)&&ce(S.name)==="alias"&&S.type&&e.default.isLiteralTypeNode(
S.type)&&e.default.isStringLiteral(S.type.literal)&&S.type.literal.text===n)))return!0}}for(let h of kt(l)){let F=e.default.isCallExpression(h.expression)?h.expression:
void 0;if(Ue(F?.expression??h.expression,a.getSourceFile(),I)!=="Input")continue;if(((F?W.evaluate(F.arguments[0]).values:[]).flatMap(C=>typeof C=="string"?[C]:
C&&typeof C=="object"&&!Array.isArray(C)&&typeof C.alias=="string"?[C.alias]:[])[0]??ce(l.name))===n)return!0}if(e.default.isPropertyDeclaration(l)&&l.initializer&&
e.default.isCallExpression(l.initializer)){let h=l.initializer.expression;if(Ue(h,a.getSourceFile(),I)==="input"||e.default.isPropertyAccessExpression(h)&&h.name.
text==="required"&&Ue(h.expression,a.getSourceFile(),I)==="input"){let S=l.initializer.arguments.at(-1);if(((S?W.evaluate(S).values.flatMap(C=>C&&typeof C=="obj\
ect"&&!Array.isArray(C)&&typeof C.alias=="string"?[C.alias]:[]):[])[0]??ce(l.name))===n)return!0}}}return!1}let Wi=new Map;function fn(t,n,a,o,p=new Map,l,h,F=it,S,T=!1){
let C=(0,te.parseTemplate)(a,Ut(u,t),{preserveWhitespaces:!1});if(s++,C.errors?.length){for(let w of C.errors)B(t,"parse-error",w.msg,n,h?h(w.span.start.offset):
o+w.span.start.offset);return}z?.template(C.nodes,Q(t,n,a,h??(w=>o+w),["Angular message"]),p,(w,V)=>(0,Ie.templateOpeningContext)(a.slice(w,V)),I,gi);let y=S?Wi.
get(S)??new Set:new Set;S&&Wi.set(S,y);let x=new Set;function N(w,V){if(!w||typeof w!="object"||x.has(w))return;x.add(w);let D=w.startSourceSpan,$=D?[...V,a.slice(
D.start.offset,D.end.offset)]:V,H=q=>{let Z=q.rule==="unapproved-component"?(0,Ie.withBaselineSubject)(q,"Angular declaration",q.message):q;v.emit(Z.severity===
"error"?(0,Ie.withBaselineContext)(Z,"Template",...$.map(Ie.templateOpeningContext)):Z)};if((w.name||w.tagName)&&w.attributes&&w.inputs){let q=w.name??"ng-templ\
ate",Z=w.name||w.tagName==="ng-template"?w.attributes:[],Ne=w.name||w.tagName==="ng-template"?w.inputs:[],M=k=>{let j=k.sourceSpan?.start?.offset??w.sourceSpan?.
start?.offset??0;return P(t,n,h?h(j):o+j)},E=a.slice(w.startSourceSpan?.start?.offset??w.sourceSpan.start.offset,w.startSourceSpan?.end?.offset??w.sourceSpan.end.
offset),R={...v,emit:k=>H({...k,source:`${E} :: ${k.source}`})};for(let k of Z)k.name==="stroke-width"&&ys(w)||(k.name==="class"&&(0,Se.checkClasses)(k.value,M(
k),R,F),k.name==="style"&&(0,Se.checkCSS)(k.value,M(k),R),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(k.name)||
["width","height"].includes(k.name)&&cn.hasElement(q,[]))&&(0,Se.checkStyle)(k.name,k.value,M(k),R));let{matches:O,angularElement:L}=T?{matches:new Set,angularElement:!1}:
Vi(w,l,!S);if(!T){for(let k of O){s++;let j=E;if(k.ownership==="application"&&k.inspection==="outside"){if(y.has(k))continue;y.add(k);let Y=Ut(u,k.file),ie=k.usage===
"warning"?"warning":"error";H({...Ge(M(w),"unchecked-local-component",ie,`Angular ${k.kind} ${k.name} in ${Y} matches ${k.selector}. Its declaration is outside \
checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(Y)} or its directory to checks.source_roots to inspect the component body.`,j),component:{
name:k.name,declaration:Y,selector:k.selector,ownership:"application",inspection:"outside",usage:ie}})}else if(k.usage==="error"){let Y=l?.declarations.get(k)??
[];if(k.ownership==="external"&&Y.some(Yo))continue;let ie=Y[0];H(Ge(M(w),"unapproved-component","error",`Unapproved Angular ${k.kind} ${k.name} (${ie?.module??
"unknown module"}:${ie?.export??k.name}) matches ${k.selector}.`,k.ownership==="external"&&ie?"Approve the exported identity and module with a reason, or use a \
generated/local component.":jn,a.slice(w.sourceSpan.start.offset,w.sourceSpan.end.offset)))}}!cn.hasElement(q,[])&&!["ng-template","ng-content"].includes(q)&&!L&&
![...O].some(k=>k.kind==="component")&&H(Ge(M(w),"unapproved-component","error",`Unknown custom element ${q}; its Angular identity cannot be approved.`,jn,a.slice(
w.sourceSpan.start.offset,w.sourceSpan.end.offset)))}for(let k of Ne)if(k.type===3)Pe(Ze(k.value,p),"style",k.name,M(k),k.unit??"",R,F);else if(k.type===2){let j=Ze(
k.value,p);(j.dynamic||j.values.some(st))&&Pe({values:[k.name],dynamic:!1},"class","",M(k),"",R,F)}else k.name==="class"||k.name==="ngClass"?Pe(Ze(k.value,p),"c\
lass","",M(k),"",R,F):k.name==="style"||k.name==="ngStyle"?Pe(Ze(k.value,p),k.name==="ngStyle"?"style":"css","",M(k),"",R,F):(["width","height"].includes(k.name)&&
cn.hasElement(q,[])&&(k.type===1||k.type===0&&![...O].some(j=>j.kind==="component"||Zo(j,k.name)))||k.type===1&&["fill","stroke","opacity","font-size","stroke-w\
idth"].includes(k.name))&&Pe(Ze(k.value,p),"style",k.name,M(k),"",R,F)}for(let q of["children","branches","cases","nodes"])if(Array.isArray(w[q]))for(let Z of w[q])
N(Z,$);for(let q of["empty","placeholder","loading","error"])w[q]&&N(w[q],$)}for(let w of C.nodes)N(w,[])}async function qn(t,n){let a=K.default.resolve(K.default.
dirname(t),n);if(_(r,a)||K.default.relative(u,a).split(K.default.sep).some(p=>Kt.has(p))){B(t,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await J(a);if(o!==void 0)return dn.add(a),{file:a,text:o}}function $n(t,n=new Set){if(!t)return"scoped";if(n.has(t))return"unknown";if(n=
new Set(n).add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return $n(t.expression,n);if(e.default.
isPropertyAccessExpression(t)&&Ue(t.expression,t.getSourceFile(),I)==="ViewEncapsulation"){if(t.name.text==="None")return"global";if(t.name.text==="Emulated")return"\
scoped";if(t.name.text==="ShadowDom")return"shadow"}if(e.default.isNumericLiteral(t))return t.text==="2"?"global":t.text==="3"?"shadow":t.text==="0"?"scoped":"u\
nknown";if(e.default.isIdentifier(t)){let a=I.getSymbolAtLocation(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=I.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer&&e.default.isVariableDeclarationList(o.parent)&&o.parent.flags&e.default.NodeFlags.Const)return $n(o.initializer,
n)}return"unknown"}function Hn(t){let n=new Set;for(;!n.has(t);){if(n.add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t)){t=t.expression;continue}let a=e.default.isIdentifier(t)&&W.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&a.initializer){t=a.initializer;continue}break}return t}function Oe(t){let n=I.getTypeAtLocation(t);if((n.isUnion()?n.types:
[n]).some(l=>["setProperty","cssText"].some(h=>I.getPropertyOfType(l,h)?.declarations?.some(F=>{let S=F.getSourceFile().fileName;return K.default.basename(S)===
"lib.dom.d.ts"&&le.some(T=>_(T,S))}))))return!0;let o=Hn(t);if(o!==t)return Oe(o);let p=me(t,I);return p?.name==="style"&&$e(p.receiver)}function $e(t){let n=I.
getTypeAtLocation(t);if((n.isUnion()?n.types:[n]).some(p=>I.getPropertyOfType(p,"setAttribute")?.declarations?.some(l=>{let h=l.getSourceFile().fileName;return K.default.
basename(h)==="lib.dom.d.ts"&&le.some(F=>_(F,h))})))return!0;let o=Hn(t);return o!==t&&$e(o)}function lt(t){let n=I.getTypeAtLocation(t);if(n.getSymbol()?.declarations?.
some(p=>p.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(I.typeToString(n)))return!0;let o=I.getSymbolAtLocation(
e.default.isPropertyAccessExpression(t)?t.name:t)?.valueDeclaration;if(o&&(e.default.isParameter(o)||e.default.isPropertyDeclaration(o))&&o.type&&e.default.isTypeReferenceNode(
o.type)&&e.default.isIdentifier(o.type.typeName)){let p=qo(o.type.typeName,o.getSourceFile());return p?.module==="@angular/core"&&p.export==="Renderer2"}return!1}
function Je(t,n){let a=I.getTypeAtLocation(t);if((a.isUnion()?a.types:[a]).some(l=>{let h=l.getSymbol();return!!h&&(!n||n.includes(h.name))&&!!h.declarations?.some(
F=>K.default.basename(F.getSourceFile().fileName)==="lib.dom.d.ts"&&le.some(S=>_(S,F.getSourceFile().fileName)))}))return!0;let p=Hn(t);return p!==t&&Je(p,n)}function Ki(t){
if($e(t)||Je(t,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=I.getTypeAtLocation(
t);return(n.isUnion()?n.types:[n]).some(o=>{let p=o.getSymbol()?.name;return!!p&&p.startsWith("CSS")&&Je(t)})}function Gn(t,n=new Set){if(n.has(t))return!1;for(n=
new Set(n).add(t);e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isNonNullExpression(t);)t=t.expression;let a=W.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&e.default.isVariableDeclarationList(a.parent)&&a.parent.flags&e.default.NodeFlags.Const&&a.initializer)return Gn(a.initializer,
n);if(!e.default.isCallExpression(t))return!1;let o=me(t.expression,I);if(!o||!Je(o.receiver)||!o.name)return!1;let p=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!t.arguments[p]&&Ye(t.arguments[p],I)==="style"}function mn(t){let n=W.
symbol(t);return n?.name==="Object"&&!!n.declarations?.some(a=>le.some(o=>_(o,a.getSourceFile().fileName)))}function Yt(t){let n=me(t.expression,I);if(n?.name!==
"assign"||!mn(n.receiver)||!W.nativeIntact("Object")||t.arguments.length<2||!Oe(t.arguments[0]))return;let a=[];for(let o of t.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(o))return;for(let p of o.properties){if(!e.default.isPropertyAssignment(p))return;let l=e.default.isComputedPropertyName(p.name)?Ye(p.
name.expression,I):ce(p.name);if(l===void 0)return;a.push({name:l,value:p.initializer})}}return a}let Dt=!1,He=!1,_n=new Set,bt=new Map,gn=new Set,Ui=new Map,Qt=new Map,
Nt=new Map,hn=new Map,Zt=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),Jt=(t,n)=>{if(!(!t||!n||t.length*
n.length>128))return[...new Map(t.flatMap(a=>n.map(o=>{let p=new Set([...a,...o]);return[[...p].sort().join(" "),p]}))).values()]},yn=t=>{if(t!==Ce){if(typeof t==
"string")return[new Set(t.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(t)){if(Ct.has(t)){let n=t.map(yn);return n.every(a=>!!a)?n.flatMap(a=>a):
void 0}return t.reduce((n,a)=>Jt(n,yn(a)),[new Set])}return t&&typeof t=="object"?Object.entries(t).reduce((n,[a,o])=>{let p=zt(o),l=Ve(p.values),h=[];return(p.
dynamic||l.some(F=>!st(F)))&&h.push(new Set),(p.dynamic||l.some(st))&&h.push(...yn(a)),Jt(n,h)},[new Set]):[new Set]}},Xt=(t,n)=>{for(let a of n.selectors)t.selectors.
add(a);for(let a of n.optional)t.optional.add(a);t.classesUnknown||=n.classesUnknown,t.idUnknown||=n.idUnknown,t.classAlternatives=Jt(t.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(t.keyAlternatives=[...new Set([...t.keyAlternatives??[],...n.keyAlternatives])])},Yn=(t,n,a,o=!1)=>{let p=l=>{t.selectors.add(l),t.optional.
add(l)};if(n.startsWith("class.")){(a.dynamic||a.values.some(st))&&p("."+n.slice(6));let l=[];(a.dynamic||a.values.some(h=>!st(h)))&&l.push(new Set),(a.dynamic||
a.values.some(st))&&l.push(new Set(["."+n.slice(6)])),t.classAlternatives=Jt(t.classAlternatives,l)}else if(n==="class"||n==="ngClass"){let l=F=>{if(typeof F=="\
string")for(let S of F.split(/\s+/).filter(Boolean))p("."+S);else if(Array.isArray(F))for(let S of F)l(S);else if(F&&typeof F=="object")for(let[S,T]of Object.entries(
F))st(T)&&l(S)};for(let F of Xe(a))l(F);t.classesUnknown||=!!a.fragments||a.dynamic&&!o;let h=Xe(a).map(yn);t.classAlternatives=Jt(t.classAlternatives,!a.dynamic&&
!a.fragments&&h.every(F=>!!F)?h.flatMap(F=>F):void 0)}else if(n==="id"){for(let l of Xe(a))(typeof l=="string"||typeof l=="number")&&String(l)&&p("#"+l);t.idUnknown||=
a.dynamic||!!a.fragments}},Fn=new Map,zi=new Map,pt=t=>{let n=zi.get(t);return n||zi.set(t,n=Zt()),n},qi=[],It=new Map,Qn=new Map,bn=new Set,$i=new Set,en=(t,n,a=!1)=>{
if(_n.add(t),n||bn.add(t),n&&a){let o=hn.get(t)??new Set;o.add(n),hn.set(t,o)}},Vt=(t,n,a)=>t.set(n,t.has(n)?_e([t.get(n),a]):a);v.customPropertyWrites=_n;let tn=(t,n)=>{
t.dynamic&&(v.customPropertyWrites="unknown");for(let a of Te(t))a.startsWith("--")&&(en(a),n&&!n.fragments&&bt.set(a,[...bt.get(a)??[],...Te(n)]))},Hi=t=>{t.dynamic&&
(v.customPropertyWrites="unknown");for(let n of Te(t))try{Tt.default.parse(n).walkDecls(a=>{a.prop.startsWith("--")&&(en(a.prop),t.fragments||bt.set(a.prop,[...bt.
get(a.prop)??[],a.value]))})}catch{v.customPropertyWrites="unknown"}},ft=t=>{Dt=!0,Hi(t)},Gi=t=>{let n=t.parent;return!e.default.isVariableDeclaration(n)||!e.default.
isIdentifier(n.name)||W.exported(n)||n.initializer!==t||!e.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&e.default.NodeFlags.Const)?!1:W.references(
n).every(a=>{let o=a.parent;return(e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o))&&o.expression===a||e.default.isCallExpression(
o)&&o.arguments[0]===a&&!!Yt(o)})},Zn=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),_i=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[t]of c){let a=function(o){
if(e.default.isTypeNode(o))return;let p=me(o,I);if(p&&Gn(p.receiver)&&W.written(o)&&(He=!0,Oo(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(p.name??"")?ft(Fi(o.parent)):v.customPropertyWrites="unknown"),p&&Ki(p.receiver)){if(I.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.
Unknown)&&(He=!0,v.customPropertyWrites="unknown"),W.written(o)){let S=Oe(p.receiver)&&p.name!==void 0,T=$e(p.receiver)&&p.name==="style";!S&&!T&&(He=!0),Je(p.receiver,
["Attr"])&&(He=!0,Gn(p.receiver)||(v.customPropertyWrites="unknown"))}let h=e.default.isCallExpression(o.parent)&&o.parent.expression===o,F=I.getTypeAtLocation(
o);F.getCallSignatures().length&&!Zn.has(p.name??"")&&!_i.has(p.name??"")&&(He=!0,Je(p.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(v.customPropertyWrites="unknown")),!h&&F.getCallSignatures().length&&_i.has(p.name??"")&&(v.customPropertyWrites=
"unknown")}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.isCallExpression(o)||e.default.isNewExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Ki(o)){let h=o;for(;(e.default.isParenthesizedExpression(h.parent)||e.default.isAsExpression(h.
parent)||e.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let F=h.parent,S=(e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F))&&F.expression===h,T=e.default.isCallExpression(F)&&F.arguments.includes(h)&&(()=>{let y=me(F.expression,I),x=W.symbol(F.expression);return y&&Zn.has(y.name??
"")&&Je(y.receiver)||!!x&&Zn.has(x.name)&&!!x.declarations?.some(N=>K.default.basename(N.getSourceFile().fileName)==="lib.dom.d.ts")})(),C=e.default.isCallExpression(
F)&&F.arguments[0]===h&&Oe(h)&&!!Yt(F);!S&&!T&&!C&&!Gi(h)&&(He=!0,v.customPropertyWrites="unknown")}if(p){let h=!!(I.getTypeAtLocation(p.receiver).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)),F=p.name,S=Oe(p.receiver),T=lt(p.receiver),C=$e(p.receiver);if(F&&(["setProperty","removeProperty"].includes(F)&&(S||
h)||["setStyle","removeStyle"].includes(F)&&(T||h)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(F)&&(C||T||h))&&!(e.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(v.customPropertyWrites="\
unknown"),S&&F===void 0&&(v.customPropertyWrites="unknown"),S){let x=p.receiver.parent;(!(e.default.isPropertyAccessExpression(x)||e.default.isElementAccessExpression(
x))||x.expression!==p.receiver)&&(v.customPropertyWrites="unknown")}}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Oe(o)){let h=o;for(;(e.default.isParenthesizedExpression(h.parent)||e.default.isAsExpression(h.
parent)||e.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let F=h.parent;!((e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F))&&F.expression===h)&&!(e.default.isCallExpression(F)&&F.arguments[0]===h&&Yt(F))&&!Gi(h)&&(v.customPropertyWrites="unknown")}if(e.default.isCallExpression(o)){
let h=me(o.expression,I);if(h){let F=h.name,S=h.receiver;Je(S)&&I.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&(He=!0,v.customPropertyWrites=
"unknown");let T=!!(I.getTypeAtLocation(S).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown));if(F&&["setProperty","removeProperty"].includes(F)&&(Oe(
S)||T)&&tn(W.evaluate(o.arguments[0]),F==="setProperty"&&Oe(S)?W.evaluate(o.arguments[1]):void 0),F&&["setStyle","removeStyle"].includes(F)&&(lt(S)||T)&&tn(W.evaluate(
o.arguments[1]),F==="setStyle"&&lt(S)?W.evaluate(o.arguments[2]):void 0),F&&["setAttribute","removeAttribute"].includes(F)&&($e(S)||lt(S)||T)){let C=W.evaluate(
o.arguments[lt(S)?1:0]);C.dynamic?v.customPropertyWrites="unknown":Te(C).includes("style")&&(F==="removeAttribute"?Dt=!0:$e(S)||lt(S)?ft(W.evaluate(o.arguments[lt(
S)?2:1])):v.customPropertyWrites="unknown")}if(F&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(F)&&($e(S)||T)){let C=W.evaluate(o.arguments[F===
"toggleAttribute"?0:1]);C.dynamic?v.customPropertyWrites="unknown":Te(C).includes("style")&&(F==="setAttributeNS"?$e(S)?ft(W.evaluate(o.arguments[2])):v.customPropertyWrites=
"unknown":Dt=!0)}if(F&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(F)&&($e(S)||T)&&(F==="removeAttributeNode"?Dt=!0:v.customPropertyWrites=
"unknown"),F&&["insertRule","replaceSync","replace"].includes(F)&&Je(S)&&(He=!0,v.customPropertyWrites="unknown",Hi(W.evaluate(o.arguments[0]))),F&&Je(S,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(F)&&(He=!0,F.startsWith("remove")?Dt=!0:v.customPropertyWrites="unk\
nown"),F==="assign"&&mn(S)&&o.arguments[0]&&Je(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&(He=!0,v.customPropertyWrites="unknown"),
F==="assign"&&mn(S)&&o.arguments[0]&&$e(o.arguments[0])){W.nativeIntact("Object")||(v.customPropertyWrites="unknown");for(let C of o.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(C)){v.customPropertyWrites="unknown";continue}for(let y of C.properties){if(!e.default.isPropertyAssignment(y)){v.customPropertyWrites=
"unknown";continue}let x=e.default.isComputedPropertyName(y.name)?Ye(y.name.expression,I):ce(y.name);x===void 0?v.customPropertyWrites="unknown":x==="style"&&ft(
W.evaluate(y.initializer))}}}if(F==="assign"&&mn(S)&&o.arguments[0]&&Oe(o.arguments[0])){let C=Yt(o);if(!C)v.customPropertyWrites="unknown";else for(let y of C)
if(y.name==="cssText")ft(W.evaluate(y.value));else if(y.name.startsWith("--")){en(y.name);let x=W.evaluate(y.value);x.fragments||bt.set(y.name,[...bt.get(y.name)??
[],...Te(x)])}}}}e.default.isDeleteExpression(o)&&e.default.isElementAccessExpression(o.expression)&&Oe(o.expression.expression)&&tn(W.evaluate(o.expression.argumentExpression));
let l=bi(o);if(l){let h=l.target,F=l.value,S=me(h,I);S&&Oe(S.receiver)&&S.name?.startsWith("--")&&tn({values:[S.name],dynamic:!1},F()),S?.name==="style"&&$e(S.receiver)&&
ft(F()),S?.name==="cssText"&&Oe(S.receiver)&&ft(F()),e.default.isPropertyAccessExpression(h)&&h.name.text==="cssText"&&(Oe(h.expression)||I.getTypeAtLocation(h.
expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&ft(F()),e.default.isElementAccessExpression(h)&&Oe(h.expression)&&tn(W.evaluate(h.argumentExpression))}
e.default.forEachChild(o,a)};var Xo=a;if(!t.endsWith(".ts"))continue;let n=ke.getSourceFile(t);n&&a(n)}let Yi=new Set,nn=!1;function on(t,n=new Map,a,o=!1){let p=(0,te.parseTemplate)(
t,"custom-property-write-coverage");for(let C of p.styles)Yi.add(C);if((p.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(t))&&(nn=!0),p.errors?.length){v.
customPropertyWrites="unknown";return}let l=new Set,h=a&&ct(a,I),F=h&&nt(h.expression,W),S=a?Di(a,F):void 0;!o&&S?.incompleteModule&&(He=!0,v.customPropertyWrites=
"unknown");function T(C,y=[],x=!1){if(!C||typeof C!="object"||l.has(C))return;l.add(C);let N=Zt(),w=new Map,V=!1,D=!1,$=!1,H=!1,q=typeof C.name=="string"&&C.name!==
"ng-container"&&C.name!=="ng-template",Z=new Set;typeof C.name=="string"&&Z.add(C.name);let Ne=(L,k)=>{en(L,a,o),Vt(w,L,k)},M=L=>{(L.dynamic||L.values.some(k=>typeof k!=
"string"))&&(V=!0,v.customPropertyWrites="unknown");for(let k of Te(L))try{Tt.default.parse(k).walkDecls(j=>{j.prop.startsWith("--")&&Ne(j.prop,{values:[j.value],
dynamic:!1})})}catch{V=!0,v.customPropertyWrites="unknown"}};for(let L of q?C.attributes??[]:[]){if(L.name==="style"&&M({values:[L.value],dynamic:!1}),L.name===
"class")for(let k of L.value.split(/\s+/).filter(Boolean))Z.add("."+k);L.name==="id"&&Z.add("#"+L.value)}for(let L of q?C.inputs??[]:[]){if(L.type===2?Yn(N,"cla\
ss."+L.name,Ze(L.value,n)):["class","ngClass","id"].includes(L.name)&&Yn(N,L.name,Ze(L.value,n),Bo.get((L.value.ast??L.value).constructor)==="LiteralMap"),L.type===
3&&L.name.startsWith("--")){let k=Ze(L.value,n);Ne(L.name.replace(/^--%NS%/,"--"),{...k,values:k.values.map(j=>typeof j=="number"&&L.unit?`${j}${L.unit}`:j)})}else if(L.
name==="style")V=!0,v.customPropertyWrites="unknown",M(Ze(L.value,n));else if(L.name==="ngStyle"){V=!0,v.customPropertyWrites="unknown";let k=Ze(L.value,n);(k.dynamic||
!k.values.length||k.values.some(j=>!j||typeof j!="object"||Array.isArray(j)))&&(V=!0,v.customPropertyWrites="unknown");for(let j of k.values)if(j&&typeof j=="ob\
ject"&&!Array.isArray(j))for(let[Y,ie]of Object.entries(j))Y.startsWith("--")&&Ne(Y,zt(ie))}(L.name==="class"||L.name==="ngClass"||L.type===2)&&($=!0),L.name===
"id"&&(H=!0),D=$||H}let E={selectors:Z,values:w,uncertainStyles:V,uncertainClasses:D,unknownClassNames:$,unknownId:H,ancestors:y,bindings:N,hostDetached:x};if(a){
if(o){Xt(pt(a),N);let L=Nt.get(a)??new Map;for(let[k,j]of w)Vt(L,k,j);Nt.set(a,L)}else if(q){let L=Qt.get(a)??[];L.push(E),Qt.set(a,L)}}if(!o&&a&&C.attributes&&
C.inputs){let L=[...Vi(C,S).matches];L.some(j=>j.ownership==="application"&&j.inspection==="outside")&&(He=!0,v.customPropertyWrites="unknown",E.uncertainStyles=
E.uncertainClasses=E.unknownClassNames=E.unknownId=!0);let k=L.filter(j=>j.node&&S?.declarations.has(j)&&!(j.ownership==="application"&&j.inspection==="outside"));
q&&k.length&&qi.push({owner:a,subject:E,matches:k,values:w,selectors:Z,state:N})}let R=C.tagName==="ng-template"?[]:q?[...y,E]:y,O=x||C.tagName==="ng-template";
for(let L of["children","branches","cases","nodes"])if(Array.isArray(C[L]))for(let k of C[L])T(k,R,O);for(let L of["empty","placeholder","loading","error"])C[L]&&
T(C[L],R,O)}for(let C of p.nodes)T(C)}let Jn=new Map,Qi=new Set,vn=new Set,Jo=(t,n)=>{try{(n?di.default.parse(t):Tt.default.parse(t)).walkAtRules("property",a=>{
vn.add(a.params.trim())})}catch{}},Sn=!1,Zi=(t,n=!1,a=!1)=>{if(a&&Qi.add(t),Jn.has(t))return;let o=[];try{let p=n?di.default.parse(t):Tt.default.parse(t);n&&p.walkAtRules(
l=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(l.name)&&(Sn=!0)}),p.walkDecls(l=>{if(!l.prop.startsWith("--"))return;/\$|#\{/.
test(l.prop)&&(Sn=!0);let h=l.parent?.type==="rule"?l.parent.selector:void 0,F=!0;for(let T=l.parent?.parent;T&&T.type!=="root";T=T.parent)(T.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(T.name))&&(F=!1);let S=F?h?.split(",").map(T=>T.trim()).filter(T=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(T)&&!!T)??[]:[];S.length||o.push({name:l.prop});
for(let T of S)o.push({name:l.prop,value:l.value,selector:T})}),p.walkAtRules("property",l=>{o.push({name:l.params.trim()}),vn.add(l.params.trim())})}catch{Sn=!0}
Jn.set(t,o)},xn=new Set,Rt=new Set,Mt=new Set,sn=new Set;for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=ke.getSourceFile(t);if(a)for(let o of qt(a)){let p=ct(
o,I);if(!p)continue;gn.add(o);let l=(y,x)=>{en(y,o,!0);let N=Nt.get(o)??new Map;Vt(N,y,x),Nt.set(o,N)};for(let y of o.members)for(let x of kt(y)){if(!e.default.
isCallExpression(x.expression))continue;let N=Ue(x.expression.expression,a,I);if(N!=="HostBinding"){if(!N&&I.getTypeAtLocation(x.expression.expression).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)){v.customPropertyWrites="unknown";let q=pt(o);q.classesUnknown=q.idUnknown=!0}continue}let w=vi(x.expression,y);if(w.
dynamic){v.customPropertyWrites="unknown";let q=pt(o);q.classesUnknown=q.idUnknown=!0}let V=e.default.isPropertyDeclaration(y)?W.declarationValue(y):{values:[],
dynamic:!0},D=[...new Set(Te(w))],$=pt(o),H=[];for(let q of D){let Z=q,Ne=D.length>1?Zt():$;if(Yn(Ne,Z,V),H.push(Ne),Z.startsWith("style.--")){let[M,E]=Z.slice(
6).split(".");l(M,{...V,dynamic:V.dynamic||w.dynamic||D.length>1,values:V.values.map(R=>typeof R=="number"&&E?`${R}${E}`:R)})}else if(Z==="style"){v.customPropertyWrites=
"unknown";for(let M of Te(V))try{Tt.default.parse(M).walkDecls(E=>{E.prop.startsWith("--")&&l(E.prop,{values:[E.value],dynamic:!1})})}catch{v.customPropertyWrites=
"unknown"}}}D.length>1&&H.some(q=>q.selectors.size||q.classesUnknown||q.idUnknown)&&($.keyAlternatives??=[]).push(H)}let h=nt(p.expression,W);if(!h){v.customPropertyWrites=
"unknown";continue}let F=new Map;for(let y of o.members){let x=ce(y.name);x&&e.default.isPropertyDeclaration(y)&&y.initializer?F.set(x,y.initializer):x&&e.default.
isMethodDeclaration(y)&&e.default.isIdentifier(y.name)&&F.set(x,y.name)}let S=h.get("template");if(S){let y=W.evaluate(S);y.dynamic&&(v.customPropertyWrites="un\
known");for(let x of Te(y))on(x,F,o)}let T=h.get("templateUrl");if(T){let y=W.evaluate(T);y.dynamic&&(v.customPropertyWrites="unknown");for(let x of Te(y)){let N=await qn(
t,x);N?($i.add(N.file),on(N.text,F,o)):v.customPropertyWrites="unknown"}}let C=h.get("host");if(C){let y=W.evaluate(C);if(y.dynamic){v.customPropertyWrites="unk\
nown";let x=pt(o);x.classesUnknown=x.idUnknown=!0}for(let x of y.values)if(x&&typeof x=="object"&&!Array.isArray(x))for(let[N,w]of Object.entries(x)){if((N==="c\
lass"||N==="id")&&typeof w!="string"){let V=pt(o);N==="class"?V.classesUnknown=!0:V.idUnknown=!0}if((N==="class"||N==="id")&&typeof w=="string"){let V=Fn.get(o)??
new Set;if(N==="class")for(let D of w.split(/\s+/).filter(Boolean))V.add("."+D);else w&&V.add("#"+w);Fn.set(o,V)}N==="style"&&on(`<div style="${String(w).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,F,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(N)&&typeof w=="string"&&on(`<div ${N}="${w.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,F,o,!0)}}}}for(let[t,n]of c)t.endsWith(".html")&&!$i.has(t)&&on(n);for(let t of qi){let n=new Map;for(let o of t.
matches)for(let p of Fn.get(o.node)??[])t.selectors.add(p);for(let o of t.matches)if(o.kind==="directive")for(let[p,l]of Nt.get(o.node)??[])Vt(n,p,{...l,dynamic:!0,
classDomain:void 0});let a=Zt();Xt(a,t.state);for(let o of t.matches)Xt(a,pt(o.node));Object.assign(t.state,a);for(let o of t.matches){let p=new Map;for(let[h,F]of t.
values)Vt(p,h,{...F,dynamic:!0,classDomain:void 0});for(let[h,F]of n)Vt(p,h,F);let l=It.get(o.node)??[];l.push({id:{},values:p,selectors:new Set(t.selectors),state:a,
parent:t.owner,subject:t.subject}),It.set(o.node,l)}n.size&&Qn.set(t.values,n)}if(Dt)for(let t of _n)bn.add(t);let Ji=t=>!!t&&!t.dynamic&&t.values.length>0&&Ve(
t.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),Ot=t=>Xe(
t).filter(n=>typeof n=="string"||typeof n=="number").map(String),an=t=>t?Ve(t.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!t.
fragments||Ot(t).includes(n)||!Wo.test(n)):[];for(let t of gn){let n=[],a={selectors:[":host"],host:!0};for(let[l,h]of Nt.get(t)??[])n.push({name:l,selector:":h\
ost",origin:a,values:an(h),fragments:h.fragments,wholeValues:Ot(h),complete:!He&&Ji(h)&&!(It.get(t)??[]).some(F=>F.values.has(l))&&!bn.has(l)&&[...hn.get(l)??[]].
every(F=>F===t)});let o=Qt.get(t)??[],p=new Set(o.flatMap(l=>[...l.selectors]));for(let l of p){let h=o.filter(S=>S.selectors.has(l)||S.uncertainClasses&&(l.startsWith(
".")||l.startsWith("#"))),F=new Set(h.flatMap(S=>[...S.values.keys()]));for(let S of F){let T=!He&&h.length>0&&h.every(C=>!C.uncertainStyles&&!C.uncertainClasses&&
Ji(C.values.get(S)))&&!bn.has(S)&&!hn.get(S)?.size;for(let C of h){let y=C.values.get(S);n.push({name:S,selector:l,values:an(y),complete:T,fragments:y?.fragments,
wholeValues:y?Ot(y):[],subjectSelectors:[...C.selectors],partialSubject:!0,subjectClassesUnknown:C.unknownClassNames,subjectIdUnknown:C.unknownId,subjectId:C.values,
origin:{subjectId:C.values,selectors:[...C.selectors]}})}}}for(let l of o)for(let h of l.ancestors)for(let[F,S]of[...h.values,...Qn.get(h.values)??[]])for(let T of l.
selectors)n.push({name:F,selector:T,values:an(S),fragments:S.fragments,wholeValues:Ot(S),complete:!1,subjectSelectors:[...l.selectors],partialSubject:!0,subjectClassesUnknown:l.
unknownClassNames,subjectIdUnknown:l.unknownId,subjectId:l.values,inherited:!0,origin:{subjectId:h.values,selectors:[...h.selectors]}});for(let l of o)for(let[h,
F]of Qn.get(l.values)??[])for(let S of l.selectors)n.push({name:h,selector:S,values:an(F),fragments:F.fragments,wholeValues:Ot(F),complete:!1,subjectSelectors:[
...l.selectors],subjectId:l.values,origin:{subjectId:l.values,selectors:[...l.selectors]}});Ui.set(t,n)}for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=ke.
getSourceFile(t);if(a)for(let o of qt(a)){let p=ct(o,I);if(p?.kind!=="component")continue;let l=nt(p.expression,W),h=$n(l?.get("encapsulation"));(h==="scoped"||
h==="shadow")&&xn.add(o),h!=="unknown"&&Rt.add(o),h==="shadow"&&Mt.add(o),h==="unknown"&&sn.add(o),h==="unknown"&&Me(t,n,l.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let F=new Set;pn.set(o,F);let S=[];Bn.set(o,S);let T=(y,x=!1)=>{S.push(
{css:y,scss:x}),Jo(y,x),h==="global"&&Zi(y,x,!0);for(let N of(0,Se.collectLocalClasses)(y,x))F.add(N),h==="global"&&it.add(N)},C=l?.get("styles");if(ue&&C&&W.evaluate(
C).dynamic&&(nn=!0),C)for(let y of Ft(C))!_(r,y.expression.getSourceFile().fileName)&&await zn(y.expression.getSourceFile().fileName)&&T(y.value);for(let y of["\
styleUrl","styleUrls"]){let x=l?.get(y);if(x){ue&&W.evaluate(x).dynamic&&(nn=!0);for(let N of Te(W.evaluate(x))){let w=await qn(t,N);if(!w){nn=!0;continue}Mi.set(
w.file,w.text),(h==="global"?Kn:Wn).add(w.file),T(w.text,w.file.endsWith(".scss"))}}}}}for(let[t,n]of c)if(/\.(css|scss)$/.test(t)&&(!Wn.has(t)||Kn.has(t))){Zi(
n,t.endsWith(".scss"));for(let a of(0,Se.collectLocalClasses)(n,t.endsWith(".scss")))it.add(a)}for(let t of Kn)for(let n of(0,Se.collectLocalClasses)(Mi.get(t),
t.endsWith(".scss")))it.add(n);for(let t of pn.values())for(let n of it)t.add(n);let wn=ue&&K.default.resolve(u,ue.sourceRoot),Xn=ue&&wn!==void 0?Lo(ue,new Map(
[...c].filter(([t])=>/\.(css|scss)$/.test(t)).map(([t,n])=>[Ut(u,t),n])),[...Yi,...[...Bn.values()].flatMap(t=>t.map(n=>n.css))],v.customPropertyWrites,vn,!nn&&
i.source_roots.some(t=>_(K.default.resolve(u,t),wn))):void 0,Xi=new Map,eo=new Map,to=(t,n)=>{if(!t.parent)return!0;if(!(t.subject?.hostDetached||sn.has(t.parent)))
return Mt.has(t.parent)?n:(n?eo:Xi).get(t.parent)};for(let t of[!1,!0]){let n=t?eo:Xi,a=!0;for(;a;){a=!1;for(let o of gn){if(n.has(o))continue;let p=(It.get(o)??
[]).map(h=>to(h,t)),l=p.every(h=>h===!0)?!0:p.every(h=>h===!1)?!1:void 0;l!==void 0&&(n.set(o,l),a=!0)}}}let no=new Set,io=new WeakMap,En=(t,n,a)=>{if(n.keyAlternatives?.
length){let S=io.get(n.selectors);if(S)return S.flatMap(C=>En(t,C,a));let T=[{...n,keyAlternatives:void 0}];for(let C of n.keyAlternatives){let y=[],x=!1;for(let N of T)
for(let w of C){if(y.length>=128){x=!0;continue}let V=Zt();Xt(V,N),Xt(V,w),V.keyBranch={},y.push(V)}if(T=y,x&&(v.customPropertyWrites="unknown",!no.has(a))){let N=a.
getSourceFile();Me(N.fileName,N.text,a.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
no.add(a)}}return io.set(n.selectors,T),T.flatMap(C=>En(t,C,a))}let o=[...t],p=new Set([...o,...n.selectors]),l=o.filter(S=>S.startsWith(".")),h=n.classAlternatives?.
map(S=>({classes:new Set([...S,...l]),identity:S})),F=[...p].filter(S=>S.startsWith("#"));return(h?.length?h:[void 0]).flatMap(S=>(F.length>1?F:[void 0]).map(T=>{
let C=[...p].filter(x=>(!S||!x.startsWith(".")||S.classes.has(x))&&(!T||!x.startsWith("#")||x===T)),y=new Set([...n.optional].filter(x=>C.includes(x)));if([...y].
some(x=>x.startsWith(".")))for(let x of C)x.startsWith(".")&&y.add(x);if([...y].some(x=>x.startsWith("#")))for(let x of C)x.startsWith("#")&&y.add(x);return{selectors:C,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...y],classBranch:S?.identity,idBranch:T,keyBranch:n.keyBranch}}))},
jt=new Map;function oo(t,n=[]){let a=jt.get(t);if(a)return a;let o=new Set(Fn.get(t)),p=It.get(t),l=(Ii.get(t)??[new te.CssSelector]).map(T=>{let C=new Set;T.element&&
C.add(T.element);for(let y of T.classNames)C.add("."+y);for(let y=0;y<T.attrs.length;y+=2)T.attrs[y]==="id"&&T.attrs[y+1]&&C.add("#"+T.attrs[y+1]);return{id:{owner:t,
selector:T},values:new Map,selectors:C,state:pt(t)}}),h=128,S=(p?.length?p.every(T=>T.parent===t)?[...l,...p]:p:l).flatMap(T=>{let C=En([...o,...T.selectors],T.
state,t),y=Math.min(32,Math.floor(h/C.length)),x=T.parent&&T.subject&&n.length<8&&![...n,t].includes(T.parent),N=x?oo(T.parent,[...n,t]):[],w=N.filter(D=>D.depth<
8).slice(0,y),V=!!T.parent&&(!x||w.length<N.length);return h=Math.max(0,h-w.length*C.length),(w.length?w:[void 0]).flatMap(D=>C.map($=>{let H=D||C.length>1?{application:T.
id,parent:D?.id,variant:$}:T.id,q=Z=>T.subject?.hostDetached||T.parent&&sn.has(T.parent)?void 0:T.parent&&Mt.has(T.parent)?Z:D?Z?D.facts.sharedStyles:D.facts.documentStyles:
to(T,Z);return{id:H,owner:t,depth:D?D.depth+1:0,values:T.values,facts:{...$,applicationId:H,host:!0,selectors:[":host",...$.selectors],documentStyles:q(!1),sharedStyles:q(
!0),untrackedSupply:V||!T.subject?.hostDetached&&D?.facts.untrackedSupply},parent:D&&T.subject?{context:D,subject:T.subject}:void 0}}))});return jt.set(t,S),S}for(let t of gn)
oo(t);let so=(t,n)=>{let a=t.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(a.filter(o=>o.startsWith("#"))).size<=1&&a.length>0&&a.every(o=>n.selectors.includes(
o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},ao=new Map;function ei(t){let n=ao.get(t);if(n)return n;let a=new Map;for(let o of Qt.
get(t.owner)??[]){let p=En(o.selectors,o.bindings,t.owner);a.set(o.values,p.map(l=>({...l,applicationId:t.id,hostDetached:o.hostDetached,documentStyles:o.hostDetached||
sn.has(t.owner)?void 0:Mt.has(t.owner)?!1:t.facts.documentStyles,sharedStyles:o.hostDetached||sn.has(t.owner)?void 0:Mt.has(t.owner)?!0:t.facts.sharedStyles,subjectId:p.
length>1?{node:o.values,variant:l}:o.values})))}for(let o of Qt.get(t.owner)??[]){let p=o.ancestors.flatMap(l=>a.get(l.values)??[]);for(let l of a.get(o.values)??
[])l.nativeAncestors=p}return ao.set(t,a),a}let ro=new Map,uo=t=>{if(!t.parent)return[];let{context:n,subject:a}=t.parent;return(ei(n).get(a.values)??[]).filter(
o=>o.keyBranch===t.facts.keyBranch&&(!o.classBranch||!t.facts.classBranch||o.classBranch===t.facts.classBranch)&&(!o.idBranch||!t.facts.idBranch||o.idBranch===t.
facts.idBranch))},ti=t=>{let n=ro.get(t);return n||(n=Tn("",t.owner,xn.has(t.owner),[t]),ro.set(t,n)),n},ni=new Map,lo=new Map,co=new Map;for(let t of jt.values())
for(let n of t)if(n.parent){let{context:a}=n.parent,o;if(n.facts.supply=p=>(o||(o=uo(n).map(h=>(0,Se.customPropertyResolver)(ti(a),h,"incoming"))),{complete:!1,
candidates:o.map(h=>h(p)).flatMap(h=>h.candidates)}),Rt.has(n.owner))for(let p of uo(n)){if(p.sharedStyles!==!0)continue;let l=ni.get(p)??[];l.push(n),ni.set(p,
l),p.sameHost=h=>({complete:!1,candidates:l.flatMap(F=>{let S=lo.get(F);return S||(S=(0,Se.customPropertyResolver)(ti(F),F.facts,"own"),lo.set(F,S)),S(h).candidates})})}}
for(let[t,n]of It)if(Rt.has(t)){for(let a of n)if(a.parent&&a.subject)for(let o of jt.get(a.parent)??[])for(let p of ei(o).get(a.subject.values)??[])ni.get(p)?.
some(l=>l.owner===t)||(p.untrackedSupply=!0)}function Tn(t,n,a=!1,o){let p=[...Jn].filter(([D])=>D!==t).flatMap(([D,$])=>$.map(H=>({...H,shared:Qi.has(D)}))),l=new Set(
p.map(D=>D.name)),h=Sn||v.customPropertyWrites==="unknown"?"unknown":new Set([...v.customPropertyWrites??[],...l]),F=[],S=[],T=[],C=new Set,y=new Map,x=!n||!a&&
Rt.has(n),N=o??(n&&!x?jt.get(n)??[]:[...jt.values()].flat()),w=(D,$)=>!!n&&$.owner===n||(n?D.sharedStyles:D.documentStyles)===!0;for(let D of N){let $=D.id,H=D.
facts,q=ei(D),Z=w(H,D);if(!Z&&![...q.values()].some(M=>M.some(E=>w(E,D))))continue;S.push(H),Z&&(!n||D.owner===n)&&C.add(H);let Ne=a?{applicationId:$,host:!0,selectors:[
":host"]}:H;for(let M of Ui.get(D.owner)??[]){let E=M.subjectId?q.get(M.subjectId)??[void 0]:[void 0];for(let R of E){if(R?!w(R,D):!Z)continue;let O=M.origin?.host?
[Ne]:M.origin?.subjectId===M.subjectId&&R?[R]:M.origin?.subjectId?q.get(M.origin.subjectId)??[M.origin]:[M.origin];for(let L of O)F.push({...M,applicationId:$,subjectId:R?.
subjectId??M.subjectId,subjectSelectors:R?.selectors??M.subjectSelectors,subjectClassesUnknown:R?.subjectClassesUnknown??M.subjectClassesUnknown,subjectIdUnknown:R?.
subjectIdUnknown??M.subjectIdUnknown,subjectOptionalSelectors:R?.subjectOptionalSelectors??M.subjectOptionalSelectors,complete:M.complete&&!l.has(M.name)&&(!R||
!R.subjectClassesUnknown&&!R.subjectIdUnknown&&!R.subjectOptionalSelectors?.length),origin:L?{...L,applicationId:$}:void 0})}}if(Z)for(let[M,E]of D.values)F.push(
{name:M,selector:":host",applicationId:$,origin:Ne,incomingHost:!0,values:an(E),fragments:E.fragments,wholeValues:Ot(E),complete:!1});for(let M of q.values())for(let E of M)
if(w(E,D)){T.push(E),D.owner!==n&&!E.hostDetached&&Rt.has(D.owner)&&y.set(E,R=>{let O=co.get(D);return O||(O=(0,Se.customPropertyResolver)(ti(D),D.facts),co.set(
D,O)),O(R)});for(let R of p)if((R.shared?E.sharedStyles:E.documentStyles)===!0&&R.selector&&R.value!==void 0&&so(R.selector,E))for(let O of E.selectors)F.push({
name:R.name,selector:O,values:[R.value],applicationId:$,complete:!1,subjectSelectors:E.selectors,subjectClassesUnknown:E.subjectClassesUnknown,subjectIdUnknown:E.
subjectIdUnknown,subjectOptionalSelectors:E.subjectOptionalSelectors,subjectId:E.subjectId,origin:E})}if(Z)for(let M of p)(M.shared?H.sharedStyles:H.documentStyles)===
!0&&M.selector&&M.value!==void 0&&so(M.selector,H)&&F.push({name:M.name,selector:":host",applicationId:$,origin:Ne,values:[M.value],complete:!1})}if(!n)for(let D of p)
D.selector&&D.value!==void 0&&F.push({name:D.name,selector:D.selector,values:[D.value],complete:!1});let V=wn&&n&&_(wn,n.getSourceFile().fileName)&&Rt.has(n)&&!Mt.
has(n);return{...v,documentProperties:V?Xn?.lookup:void 0,customPropertyWrites:h,customPropertyValues:n?bt:v.customPropertyValues,registeredCustomProperties:vn,
scopedCustomProperties:F,componentStyles:a,hostSubjects:S,hostConsumers:C,nativeSubjects:T,hostInheritance:y,siblingStyles:n?Bn.get(n)?.filter(D=>D.css!==t):void 0}}
for(let[t,n]of[...c]){let o=function(y,x,N,w=it){let V=W.evaluate(x),D=Te(V),$=P(t,n,y.getStart());for(let H of D)H==="style"?Pe(W.evaluate(N),"css","style",$,"",
v,w):H==="class"?Pe(W.evaluate(N),"class","class",$,"",v,w):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes(H)&&Pe(W.evaluate(N),"style",H,$);V.dynamic&&Me(t,n,y.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},p=function(y){return e.default.isPropertyAccessExpression(y)&&y.name.text==="style"&&!!(I.getTypeAtLocation(y).flags&(e.default.TypeFlags.
Any|e.default.TypeFlags.Unknown))},l=function(y,x,N){let w=I.getNonNullableType(I.getTypeAtLocation(x));I.getPropertyOfType(w,"finished")?.declarations?.some(D=>{
let $=D.getSourceFile().fileName;return e.default.isInterfaceDeclaration(D.parent)&&D.parent.name.text==="Animation"&&K.default.basename($)==="lib.dom.d.ts"&&le.
some(H=>_(H,$))})&&(N&&I.getTypeAtLocation(N).flags&(e.default.TypeFlags.Null|e.default.TypeFlags.Undefined)||(s++,A(Ge(P(t,n,y.getStart()),"unresolved","warnin\
g","Review how DOM animation completion is used. The callback or following code may only update presentation.","Verify save and approval outcomes independently \
of animation completion, cancellation and reduced motion."))))},h=function(y,x,N){let w=me(De(x),I);w?.name==="finished"&&l(y,w.receiver,N)},F=function(y){let x=De(
y.expression),N=me(x,I);if(!N)return;let{name:w,receiver:V}=N;w==="then"&&y.arguments[0]&&h(y,V,y.arguments[0]),w==="addEventListener"&&y.arguments[0]&&y.arguments[1]&&
Ye(y.arguments[0],I)==="finish"&&l(y,V,y.arguments[1]),w==="animate"&&y.arguments[1]&&Oi(V)&&Qo(y.arguments[1],P(t,n,y.getStart()))},S=function(y){let x=De(y.expression);
for(;e.default.isVoidExpression(x)||e.default.isAwaitExpression(x);)x=De(x.expression);if(!e.default.isCallExpression(x))return;let N=De(x.expression),w;if(e.default.
isIdentifier(N))w=I.getSymbolAtLocation(N);else{let $=me(N,I);if(!$?.name)return;let H=De($.receiver);if(!e.default.isIdentifier(H)||!I.getSymbolAtLocation(H)?.
declarations?.some(e.default.isNamespaceImport))return;w=I.getTypeAtLocation(H).getProperty($.name)}w&&w.flags&e.default.SymbolFlags.Alias&&(w=I.getAliasedSymbol(
w));let V=w?.valueDeclaration;if(!V||!e.default.isFunctionDeclaration(V))return;let D=V.name?.text;D!=="requestExecution"&&D!=="receiveExecution"&&D!=="stopExec\
utionObservation"||we(V.getSourceFile().fileName)!==we(K.default.join(dt,"execution-model.ts"))||(s++,A(Ge(P(t,n,x.getStart()),"unresolved","warning",`The execu\
tion state returned by ${D} is discarded. This function does not update the job in place.`,D==="requestExecution"?"Check for a changed state and publish it befo\
re sending the request.":D==="stopExecutionObservation"?"Keep the unknown outcome available for a lookup of the original operation.":"Apply only accepted update\
s to the current job. Ignore duplicate or stale responses.")))},T=function(y,x=it){if(e.default.isExpressionStatement(y)&&S(y),e.default.isClassDeclaration(y)&&
(x=pn.get(y)??it),e.default.isAwaitExpression(y)&&h(y,y.expression),e.default.isCallExpression(y)&&F(y),e.default.isBinaryExpression(y)&&[e.default.SyntaxKind.EqualsToken,
e.default.SyntaxKind.QuestionQuestionEqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.SyntaxKind.AmpersandAmpersandEqualsToken].includes(y.operatorToken.
kind)){let w=me(De(y.left),I);w?.name==="onfinish"&&l(y,w.receiver,y.right)}let N=bi(y);if(N){let w=N.target,V=N.value;if(Oe(w))Pe(V(),"css","style",P(t,n,y.getStart()));else if(e.default.
isPropertyAccessExpression(w)&&Oe(w.expression))Pe(V(),w.name.text==="cssText"?"css":"style",w.name.text.replace(/[A-Z]/g,D=>"-"+D.toLowerCase()),P(t,n,y.getStart()));else if(e.default.
isElementAccessExpression(w)&&Oe(w.expression)){let D=W.evaluate(w.argumentExpression),$=Te(D);for(let H of new Set($))Pe(V(),H==="cssText"?"css":"style",H,P(t,
n,y.getStart()));(D.dynamic||!$.length)&&Me(t,n,y.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}else(e.default.
isPropertyAccessExpression(w)||e.default.isElementAccessExpression(w))&&p(w.expression)&&Me(t,n,y.getStart(),"DOM style target type is unavailable; this style a\
ssignment requires manual review.")}if(e.default.isCallExpression(y)&&me(y.expression,I)){let w=me(y.expression,I),V=w.receiver,D=w.name,$=Yt(y);if($)for(let H of $)
Pe(W.evaluate(H.value),H.name==="cssText"?"css":"style",H.name.replace(/[A-Z]/g,q=>"-"+q.toLowerCase()),P(t,n,y.getStart()));if(D&&["insertRule","replaceSync","\
replace"].includes(D)&&Je(V)&&Pe(W.evaluate(y.arguments[0]),"css","style",P(t,n,y.getStart())),D==="setAttributeNS"&&$e(V)&&o(y,y.arguments[1],y.arguments[2],x),
D==="setAttribute"&&($e(V)?o(y,y.arguments[0],y.arguments[1],x):lt(V)&&o(y,y.arguments[1],y.arguments[2],x)),D==="setProperty"&&Oe(V)){let H=W.evaluate(y.arguments[0]),
q=Te(H);for(let Z of new Set(q))Pe(W.evaluate(y.arguments[1]),"style",Z,P(t,n,y.getStart()));(H.dynamic||!q.length)&&Me(t,n,y.getStart(),"Dynamic DOM style prop\
erty cannot be fully resolved; known names were inspected.")}if(D==="setProperty"&&!Oe(V)&&p(V)&&Me(t,n,y.getStart(),"DOM style target type is unavailable; this\
 setProperty call requires manual review."),D==="setStyle"&&lt(V)){let H=W.evaluate(y.arguments[1]),q=Te(H);for(let Z of new Set(q))Pe(W.evaluate(y.arguments[2]),
"style",Z,P(t,n,y.getStart()));(H.dynamic||!q.length)&&Me(t,n,y.getStart(),"Dynamic Renderer2 style property cannot be fully resolved; known names were inspecte\
d.")}D&&["setOption","setPaintProperty"].includes(D)&&Me(t,n,y.getStart(),"Styling inside an external rendering engine requires manual review.")}e.default.forEachChild(
y,w=>T(w,x))};var ws=o,Es=p,Ts=l,ks=h,Cs=F,As=S,Xo=T;if(!t.endsWith(".ts"))continue;let a=ke.getSourceFile(t);if(a){for(let y of qt(a)){let x=ct(y,I);if(!x)continue;
let N=pn.get(y)??it,w=Nn(x.expression),V=nt(w,W);if(!V){Me(t,n,x.expression.getStart(),"Angular decorator metadata cannot be resolved statically.");continue}e.default.
isObjectLiteralExpression(w)&&w.properties.some(M=>!e.default.isShorthandPropertyAssignment(M)&&(!e.default.isPropertyAssignment(M)||!ce(M.name)))&&Me(t,n,x.expression.
getStart(),"Angular metadata includes unsupported spread or computed fields.");let D=new Map;for(let M of y.members){let E=ce(M.name);E&&e.default.isPropertyDeclaration(
M)&&M.initializer?D.set(E,M.initializer):E&&e.default.isMethodDeclaration(M)&&e.default.isIdentifier(M.name)&&D.set(E,M.name)}let $=(M,E=new Set)=>{if(E.has(M)){
Me(t,n,M.getStart(),"Cyclic Angular import metadata cannot be resolved.");return}if(E=new Set(E).add(M),e.default.isArrayLiteralExpression(M)){for(let j of M.elements)
$(e.default.isSpreadElement(j)?j.expression:j,E);return}let R=ki(M);if(R){$(R,E);return}let O=Gt(W.symbol(M)),L=O?.valueDeclaration??O?.declarations?.[0],k=Ci(L);
if(k){$(k,E);return}L&&e.default.isClassDeclaration(L)&&(ct(L,I)||On(L)||Ei(L)||L.members.some(j=>["\u0275cmp","\u0275dir","\u0275mod"].includes(ce(j.name)??"")))||
A(Ge(P(t,n,M.getStart()),"unresolved","warning","Imported Angular declaration/module metadata is unavailable; attribute directive coverage is incomplete.",jn))},
H=V.get("imports");H&&$(H);let q=Di(y,V);x.kind==="component"&&q.incompleteModule&&A(Ge(P(t,n,(H??V.get("standalone")??x.expression).getStart()),"source-error",
"error","Angular NgModule scope is incomplete, so directive coverage cannot be established.","Include the declaring module in checks.source_roots and use static\
ally resolvable NgModule imports and exports."));let Z=V.get("selector");Z&&W.evaluate(Z).dynamic&&Me(t,n,Z.getStart(),"Angular selector cannot be fully resolve\
d.");for(let M of["template","styles","templateUrl","styleUrl","styleUrls"]){let E=V.get(M);if(!E)continue;let R=W.evaluate(E);R.dynamic&&Me(t,n,E.getStart(),`A\
ngular ${M} cannot be fully resolved.`);for(let O of Te(R))if(M==="template"){let L=_t(E,O),k=L?.getSourceFile();if(k&&(_(r,k.fileName)||!await zn(k.fileName)))
continue;fn(k?.fileName??t,k?.text??n,O,E.getStart(),D,q,L?ji(L):void 0,N,y)}else if(M!=="styles"){let L=await qn(t,O);if(L)if(M==="templateUrl")fn(L.file,L.text,
L.text,0,D,q,void 0,N,y);else{let k=`${L.file}:${t}:${y.getStart()}`;Ri.has(k)||(Ri.add(k),(0,Se.checkCSS)(L.text,P(L.file,L.text),Tn(L.text,y,xn.has(y)),L.file.
endsWith(".scss")))}}if(M==="styles")for(let O of Ft(E)){let L=O.expression.getSourceFile();if(_(r,L.fileName)||!await zn(L.fileName))continue;let k=_t(O.expression,
O.value),j=k?.getStart()??O.expression.getStart(),Y=`${L.fileName}:${j}:${O.value}:${t}:${y.getStart()}`;if(Bi.has(Y))continue;Bi.add(Y);let ie=k?ji(k):void 0,fe={
...Tn(O.value,y,xn.has(y)),emit:Ee=>{let ot=Ee;if(ie){let ve=O.value.split(`
`).slice(0,Ee.line-1).reduce((vt,ht)=>vt+ht.length+1,0)+Ee.column-1,tt=L.text.slice(0,ie(ve));ot={...Ee,line:tt.split(`
`).length,column:tt.length-tt.lastIndexOf(`
`)}}v.emit(O.fragments&&ot.rule==="parse-error"?{...ot,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+ot.message}:ot)}};
(0,Se.checkCSS)(O.value,k?P(L.fileName,O.value):P(L.fileName,L.text,j),fe)}}let Ne=V.get("host");if(Ne){let M=W.evaluate(Ne);M.dynamic&&Me(t,n,Ne.getStart(),"An\
gular host metadata cannot be fully resolved.");for(let E of M.values)if(E&&typeof E=="object"&&!Array.isArray(E))for(let[R,O]of Object.entries(E)){let L=P(t,n,
Ne.getStart());R==="class"?Pe({values:[O],dynamic:O===Ce},"class","",L,"",v,N):R==="style"?Pe({values:[O],dynamic:O===Ce},"css","",L,"",v,N):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test(R)&&(typeof O=="string"?fn(t,n,`<div ${R}="${O.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,Ne.getStart(),D,q,void 0,N,y,!0):Me(t,n,Ne.getStart(),
`Cannot resolve host binding ${R}.`))}}for(let M of y.members)for(let E of kt(M)){if(!e.default.isCallExpression(E.expression))continue;let R=Ue(E.expression.expression,
a,I);if(R!=="HostBinding"){!R&&I.getTypeAtLocation(E.expression.expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&Me(t,n,M.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let O=vi(E.expression,M),L=P(t,n,M.getStart());(O.dynamic||!O.values.
length)&&Me(t,n,M.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let k of new Set(Te(O))){let j=k;if(j==="class"||
j==="style"||j.startsWith("style.")||j.startsWith("class."))if(j.startsWith("class.")){let Y=e.default.isPropertyDeclaration(M)&&M.modifiers?.some(ie=>ie.kind===
e.default.SyntaxKind.ReadonlyKeyword)?W.evaluate(M.initializer):void 0;(!Y||Y.dynamic||Y.values.some(st))&&(0,Se.checkClasses)(j.slice(6),L,v,N)}else if(e.default.
isPropertyDeclaration(M)){let[Y,ie]=j.startsWith("style.")?j.slice(6).split("."):["",""];Pe(W.declarationValue(M),j==="class"?"class":j==="style"?"css":"style",
Y,L,ie,v,N)}else Me(t,n,M.getStart(),`Computed HostBinding ${j} cannot be resolved.`)}}}T(a)}}for(let[t,n]of c)if(!dn.has(t)&&(t.endsWith(".html")&&fn(t,n,n,0),
/\.(css|scss)$/.test(t))){let a=Tn(n);Xn?.partials.has(Ut(u,t))&&!Wn.has(t)&&(a.documentProperties=Xn.lookup),(0,Se.checkCSS)(n,P(t,n),a,t.endsWith(".scss"))}if(z)
for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=ke.getSourceFile(t);a&&z.typescript(a,I,Q(t,n,n,o=>o),gi)}let ii=new Set;for(let t of i.exceptions){let n=d.
filter(a=>a.file===t.file&&a.rule===t.rule&&(a.rule.startsWith("i18n-")?a.source===t.source:a.source.includes(t.source))&&(t.line===void 0||a.line===t.line)&&(t.
column===void 0||a.column===t.column));if(!(0,Ie.isExceptableRule)(t.rule)||n.length!==1||ii.has(n[0]))B(K.default.resolve(u,t.file),"exception-error",`Exceptio\
n must match exactly one unsuppressed diagnostic: ${t.rule} (${n.length} matches).`,t.source);else{let a=n[0];ii.add(a);let{baseline_context:o,baseline_subject:p,
...l}=a;m.push({...l,exception:t.reason})}}let rn;if(f.baselinePath!==void 0){let t=K.default.resolve(u,f.baselinePath);if(K.default.isAbsolute(f.baselinePath)||
f.baselinePath.split("/").some(n=>!n||n==="."||n===".."||Kt.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(f.baselinePath))B(t,"baseline-error","Use a normalized proj\
ect-relative path for the diagnostic baseline.");else{let n=await J(t);if(n!==void 0)try{rn=(0,Ie.readBaseline)(n)}catch(a){B(t,"baseline-error",`Cannot use sou\
rce baseline: ${a.message}`)}}}let oi=[],mt=[];for(let t of d){if(ii.has(t))continue;if(t.severity!=="error"||!(0,Ie.isExceptableRule)(t.rule)){mt.push(t);continue}
let n=ke.getSourceFile(K.default.resolve(u,t.file)),a=n?(0,Ie.typescriptBaselineContext)(n,t.line,t.column):[],o=t.baseline_subject?(0,Ie.withBaselineContext)(t,
...a):{...t,baseline_context:null};if(!rn||!o.baseline_context){mt.push(o);continue}let p=(0,Ie.fingerprint)(o),l=rn.get(p)??0;l>0?(rn.set(p,l-1),oi.push(o)):mt.
push(o)}let si=(t,n)=>t.file.localeCompare(n.file)||t.line-n.line||t.column-n.column||t.rule.localeCompare(n.rule)||t.message.localeCompare(n.message);mt.sort(si),
m.sort(si),oi.sort(si);let po=!mt.some(t=>t.severity==="error");return{status:po?mt.length?"warnings":"passed":"failed",valid:po,files:c.size+[...dn].filter(t=>!We(
t)).length,checked:s,diagnostics:mt,exceptions:m,source_roots:i.source_roots,...(0,Ko.propertyWarnings)(mt,b),...rn?{existing_diagnostics:oi}:{},...ae.length?{excluded_projects:ae}:
{}}}0&&(module.exports={angularDeclarations,checkSources});
