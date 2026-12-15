"use strict";var Jo=Object.create;var wn=Object.defineProperty;var Xo=Object.getOwnPropertyDescriptor;var es=Object.getOwnPropertyNames;var ts=Object.getPrototypeOf,ns=Object.prototype.hasOwnProperty;var En=(f,i)=>()=>{try{return i||f((i={exports:{}}).exports,i),i.exports}catch(u){throw i=0,u}},is=(f,i)=>{for(var u in i)wn(f,u,{get:i[u],enumerable:!0})},po=(f,i,u,r)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let c of es(i))!ns.call(f,c)&&c!==u&&wn(f,c,{get:()=>i[c],enumerable:!(r=Xo(i,c))||r.enumerable});return f};var Oe=(f,i,u)=>(u=f!=null?Jo(ts(f)):{},po(i||!f||!f.__esModule?wn(u,"default",{value:f,enumerable:!0}):u,f)),os=f=>po(wn({},"__esModule",{value:!0}),f);var sn=En((Cs,fo)=>{fo.exports=require("./runtime.cjs").compiler("typescript")});var Tn=En((As,mo)=>{mo.exports=require("./vendor/postcss.cjs").postcss});var si=En((Ls,go)=>{go.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var yo=En((Ps,ho)=>{ho.exports=require("./runtime.cjs").compiler("@angular/compiler")});var vs={};is(vs,{angularDeclarations:()=>Fs,checkSources:()=>bs});module.exports=os(vs);var St=Oe(require("node:fs/promises"),1),Re=Oe(require("node:fs"),1),K=Oe(require("node:path"),1),
e=Oe(sn(),1),xt=Oe(Tn(),1),ui=Oe(si(),1),ee=Oe(yo(),1),ve=require("./styles.cjs");var Fo=require("./vendor/tailwindcss.cjs"),bo=Oe(Tn(),1),vo=Oe(require("./vendor/postcss-selector-parser.cjs"),1),kn=Oe(require("./vendor/postcss-value-parser.cjs"),1),
So=require("./styles.cjs"),ss;function xo(){return ss??=(async()=>{let f=await(0,Fo.__unstable__loadDesignSystem)(""),i=[...f.utilities.keys("static"),...f.utilities.
keys("functional"),...(0,So.fallbackUtilityRoots)()],u=new Map;return Object.assign(r=>{if(u.has(r))return u.get(r);let c=f.candidatesToCss([r])[0];if(!c){u.set(
r,void 0);return}let d=bo.default.parse(c),m=[];d.walkDecls(U=>{let z=U.parent;for(;z;){if(z.type==="rule"){let Q=!1;if((0,vo.default)(ae=>ae.walkClasses(J=>{J.
value===r&&(Q=!0)})).processSync(z.selector),Q){m.push(U);break}}z=z.parent}});let s=f.parseCandidate(r)[0],g=s?.kind==="arbitrary"?s.value:s?.kind==="functiona\
l"&&s.value?.kind==="arbitrary"?s.value.value:void 0,C=new Set,b=s?.kind==="functional"||s?.kind==="arbitrary"?s.modifier:void 0,v=[g,b?.kind==="arbitrary"?b.value:
void 0].filter(U=>U!==void 0).join(" ");(0,kn.default)(v).walk(U=>{if(U.type==="function"&&U.value==="var"){let z=U.nodes.find(Q=>Q.type==="word")?.value;z&&C.add(
z)}});let D=new Map(m.filter(U=>U.prop.startsWith("--tw-")).map(U=>[U.prop,U.value])),M=(U,z=new Set)=>{let Q=(0,kn.default)(U);return Q.walk(ae=>{if(ae.type!==
"function"||ae.value!=="var")return;let J=ae.nodes.find(de=>de.type==="word")?.value;if(!J?.startsWith("--tw-")||C.has(J))return;let ue=ae.nodes.findIndex(de=>de.
type==="div"&&de.value===","),se=ue<0?"":kn.default.stringify(ae.nodes.slice(ue+1)),re=z.has(J)?"":M(D.get(J)??se,new Set([...z,J]));return Object.assign(ae,{type:"\
word",value:re}),!1}),Q.toString()},Z=[];for(let U of m){if(U.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(U.value)&&m.some(Q=>/^--tw-mask-.*-(size|position|color)$/.
test(Q.prop)))continue;if(!U.prop.startsWith("--tw-")){Z.push([U.prop,M(U.value)]);continue}let z;if(/^--tw-gradient-(from|via|to)$/.test(U.prop))z="color";else if(U.
prop.endsWith("-color"))z="color";else if(/^--tw-mask-.*-position$/.test(U.prop))z="mask-position";else if(/^--tw-mask-.*-size$/.test(U.prop))z="mask-size";else if(/^--tw-gradient-.*-position$/.
test(U.prop))z="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(U.prop)&&g!==void 0){Z.push(["outline-width",g]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(U.prop)?z=U.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(U.prop)?z="transform":U.prop==="--tw-font-weight"?z="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(U.prop)?z="box-shadow":U.prop==="--tw-text-shadow"?z="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(U.prop)&&(z="filter");z&&Z.push([z,M(U.value)])}return u.set(r,Z),Z},{disjointClassPrefix:r=>{if(!/^[a-z]+-$/.test(r))return!1;let c=r.slice(0,-1);return!i.
some(d=>d===c||d.startsWith(`${c}-`))},variantThresholds:r=>{let c=f.parseVariant(r);for(;c?.kind==="compound";)c=c.variant;return c?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(c.root)&&c.value?.kind==="arbitrary"?[c.value.value]:[]}})})()}var te=Oe(sn(),1),We=f=>{for(;te.default.isParenthesizedExpression(f)||te.default.isAsExpression(f)||te.default.isTypeAssertionExpression(f)||te.default.isNonNullExpression(
f)||te.default.isSatisfiesExpression(f);)f=f.expression;return f};function ai(f){let i=We(f);return te.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&te.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===te.default.SyntaxKind.ThisKeyword&&!i.
expression.questionDotToken?i:void 0}function as(f,i){let u=ai(f),r=ai(i);return!!u&&!!r&&u.expression.name.text===r.expression.name.text}function rs(f){return te.default.
isBlock(f)?f.statements.length===1&&te.default.isReturnStatement(f.statements[0])&&f.statements[0].expression?We(f.statements[0].expression):void 0:We(f)}function an(f,i){
let u=We(f);return te.default.isIdentifier(u)&&u.text===i}function Mt(f,i){let u=We(f);return te.default.isBinaryExpression(u)&&u.operatorToken.kind===i?u:void 0}
function ri(f,i){let u=We(f);return te.default.isStringLiteralLike(u)&&u.text===i}function wo(f){return We(f).kind===te.default.SyntaxKind.NullKeyword}function us(f,i){
if(!te.default.isIfStatement(f)||f.elseStatement)return!1;let u=Mt(f.expression,te.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Mt(u.left,te.default.SyntaxKind.
EqualsEqualsToken),c=Mt(u.right,te.default.SyntaxKind.EqualsEqualsEqualsToken),d=te.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.
statements[0]:f.thenStatement;return!!r&&an(r.left,i)&&wo(r.right)&&!!c&&an(c.left,i)&&ri(c.right,"")&&te.default.isReturnStatement(d)&&!!d.expression&&ri(d.expression,
"")}function ls(f){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(f.text);if(!i)return!1;let u=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
r=i[1];for(let c=0;c<r.length;c++){let d=r[c];if(!u.has(d))return!1;if(r[c+1]==="-"&&c+2<r.length){let m=r[c+2],s=d.charCodeAt(0),g=m.charCodeAt(0);if(s>g)return!1;
for(let C=s;C<=g;C++)if(!u.has(String.fromCharCode(C)))return!1;c+=2}}return!0}function cs(f,i){if(!te.default.isIfStatement(f)||f.elseStatement)return!1;let u=Mt(
f.expression,te.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Mt(u.left,te.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!r||!te.default.isTypeOfExpression(
We(r.left))||!an(We(r.left).expression,i)||!ri(r.right,"string"))return!1;let c=We(u.right);if(!te.default.isPrefixUnaryExpression(c)||c.operator!==te.default.SyntaxKind.
ExclamationToken)return!1;let d=We(c.operand);if(!te.default.isCallExpression(d)||d.arguments.length!==1||!an(d.arguments[0],i)||d.questionDotToken||!te.default.
isPropertyAccessExpression(d.expression)||d.expression.name.text!=="test")return!1;let m=We(d.expression.expression);if(!te.default.isRegularExpressionLiteral(m)||
!ls(m))return!1;let s=te.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.statements[0]:f.thenStatement;return te.default.
isThrowStatement(s)}function ds(f,i){if(!te.default.isBlock(f))return!1;let u=f.statements;if(u.length!==3&&u.length!==4)return!1;let r=u[0];if(!te.default.isVariableStatement(
r)||!(r.declarationList.flags&te.default.NodeFlags.Const)||r.declarationList.declarations.length!==1)return!1;let c=r.declarationList.declarations[0];if(!te.default.
isIdentifier(c.name)||!c.initializer||!i.isTrustedInputRead(We(c.initializer)))return!1;let d=c.name.text,m=1;if(u.length===4&&!us(u[m++],d)||!cs(u[m++],d))return!1;
let s=u[m];return te.default.isReturnStatement(s)&&!!s.expression&&an(s.expression,d)}function Eo(f,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)
return!1;let u=rs(f);if(!u||!te.default.isConditionalExpression(u)||!wo(u.whenFalse))return!1;let r=ai(u.condition),c=Mt(u.whenTrue,te.default.SyntaxKind.PlusToken);
if(!r||!c||!as(r,c.right)||!te.default.isStringLiteralLike(We(c.left)))return!1;let d=We(c.left).text;if(!i.utilities.disjointClassPrefix(d))return!1;let m=i.resolveComputed(
r);return!!m&&ds(m,i)}var Ot=Oe(require("node:path"),1),To=Oe(Tn(),1),ko=Oe(si(),1);function Co(f,i,u,r,c,d){let m=new Set(f.entries);if(![...m].some(z=>i.has(z)))return;let s=new Set,g=new Map,C=new Set,b=new Set,v=new Set(c),D=d&&r!=="unknown"&&
f.entries.every(z=>i.has(z));function M(z,Q,ae){try{let J=ae?ko.default.parse(z):To.default.parse(z);/\$|#\{|\\/.test(z)&&(D=!1),J.walkAtRules(ue=>{if(ue.name.toLowerCase()===
"property"&&v.add(ue.params.trim()),m.has(Q)&&ae&&ue.parent===J&&ue.name==="use"){let se=/^(['"])(\.\/[\w/-]+)\1$/.exec(ue.params);if(se){let re=Ot.default.posix.
join(Ot.default.posix.dirname(Q),se[2]),de=Ot.default.posix.join(Ot.default.posix.dirname(re),"_"+Ot.default.posix.basename(re)+".scss");i.has(de)&&!i.has(re+".\
scss")&&s.add(de)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(ue.name)&&(D=!1)}),J.walkDecls(ue=>{let se=ue.prop;if(!se.startsWith(
"--"))return;let re=ue.parent;if(!m.has(Q)||re?.type!=="rule"||re.parent!==J||re.selector!==":root"){b.add(se);return}g.has(se)&&C.add(se);let de=ue.source.start;
g.set(se,{value:ue.value.trim(),root:{name:se,file:Q,line:de.line,column:de.column}})})}catch{D=!1}}for(let[z,Q]of i)M(Q,z,z.endsWith(".scss"));for(let z of u)M(
z,"",!0);let Z=z=>{let Q=g.get(z),ae=Q?.value;return!Q||!ae||C.has(z)||v.has(z)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(ae)||/\$|#\{|\\/.test(ae)?
{complete:!1,candidates:[]}:{complete:D&&!b.has(z)&&r!=="unknown"&&!r.has(z),candidates:[{value:ae,resolve:Z,root:Q.root}]}};return{lookup:z=>b.has(z)||r!=="unk\
nown"&&r.has(z)?{complete:!1,candidates:[]}:Z(z),partials:s}}var Bo=require("./report.cjs");var vt=Oe(require("node:path"),1),ge=Oe(sn(),1);var ps=["circle-check","circle-alert","info","search","x","chevron-right","chevron-down","copy","calendar","menu","plus","loader-circle"],Ao=[...ps,"folder"],Lo="\
icons/lucide.ts";var Cn={basic:["action-control","core","forms","layout","disclosure","step-navigation","page-frame","navigation","feedback","data-table","selection","display","\
file-upload","dialog","dialog-variants","action-tools","navigation-menus","containers","overlays","notices","content","form-controls","date-controls","form-work\
flow","filters","collections","sortable-list","motion","trees","advanced-table","media","boards","file-browser","messaging","feature-models"],specialist:["map",
"chart","gantt","pdf-viewer","spreadsheet","diagram","scheduler","agenda","code-editor","rich-text-editor","markdown-editor","diff-viewer","json-viewer","qr-cod\
e","barcode"],named:{dialog:["Dialog","DialogTemplate","DialogCloseRequest","DialogCloseReason","DialogResult","DialogContext"]}};var Po=Cn.named;function Do(f){return["icons.ts","icons/defaults.ts",...Ao.map(i=>`icons/${i}.ts`),...Cn.basic.map(i=>i+".ts"),...f.icons?.lucide_interop?[Lo]:[],
...Cn.specialist.map(i=>i+".ts"),"index.ts"]}function No(f){let{angularOutput:i,config:u,compilerHost:r,compilerOptions:c,resolutionCache:d,checker:m,fileKey:s,within:g,projectPath:C,resolveModule:b,warn:v}=f,
D=Do(u).map(se=>vt.default.join(i,se)),M=new Set(D.map(s)),Z=s(vt.default.join(i,"index.ts")),U=new Map(Object.entries(Po).map(([se,re])=>[s(vt.default.join(i,se+
".ts")),new Set(re)]));function z(se,re){return Q(se.text,re,se)}function Q(se,re,de){return b(se,re,de)?.resolvedFileName}let ae;function J(){if(ae)return ae;ae=
new Map;let se=new Map;function re(le){let G=s(le),X=se.get(G);if(X)return X;let me=[];if(se.set(G,me),!r.fileExists(le))return me;let he=r.readFile(le);if(he===
void 0)return me;let pe=ge.default.createSourceFile(le,he,{languageVersion:ge.default.ScriptTarget.Latest,impliedNodeFormat:ge.default.getImpliedNodeFormatForFile(
le,d.getPackageJsonInfoCache(),r,c)},!0);for(let ye of pe.statements){if(!ge.default.isExportDeclaration(ye)||!ye.moduleSpecifier||!ge.default.isStringLiteralLike(
ye.moduleSpecifier)||ye.exportClause&&!ge.default.isNamedExports(ye.exportClause))continue;let Te=z(ye.moduleSpecifier,pe);!Te||!g(i,Te)||me.push({target:Te,names:ye.
exportClause&&new Map(ye.exportClause.elements.map(Se=>[Se.name.text,(Se.propertyName??Se.name).text]))})}return me}for(let le of D){let me=function(he,pe,ye){let Te=s(
he),Se=G.get(Te);Se||(Se=new Map,G.set(Te,Se)),(pe===ye||!Se.has(pe))&&Se.set(pe,ye)};var de=me;let G=new Map,X=U.get(s(le));for(let{target:he,names:pe}of re(le))
if(pe){for(let[ye,Te]of pe)if(!(X&&!X.has(ye))){me(he,Te,ye);for(let Se of re(he)){let at=Se.names?Se.names.get(Te):Te;at&&me(Se.target,at,ye)}}}ae.set(le,G)}return ae}
function ue(se,re,de){let le=m.getSymbolAtLocation(se),G=[];if(le&&le.flags&ge.default.SymbolFlags.Module)for(let X of m.getExportsOfModule(le)){if(!re.includes(
X.name))continue;let me=X.flags&ge.default.SymbolFlags.Alias?m.getAliasedSymbol(X):X,he=me.declarations?.[0]?.getSourceFile().fileName;he&&g(i,he)&&s(he)!==de&&
G.push({imported:X.name,original:me.name,key:s(he)})}return G}return function(re){function de(G,X=[],me=!1){let he=b(G.text,re,G);me||f.reviewValueImport(re,G,he);
let pe=he?.resolvedFileName;if(!pe||!g(i,pe))return;let ye=s(pe);if(M.has(ye)){let Se=U.get(ye);if(!Se||X.length&&X.every(at=>Se.has(at)))return;v(re,G,`Only na\
med public exports are supported from ${C(pe)}.`,`Use named imports or re-exports of: ${[...Se].join(", ")}.`);return}let Te="Use a public API where available, \
or request a public export for this dependency.";if(X.length){let Se=new Map,at=ue(G,X,ye),Tt;for(let[ke,Ue]of J()){let je=s(ke),ze=U.get(je),Ce=new Map(Ue.get(
ye));for(let{imported:we,original:R,key:j}of at){let gt=j===je?R:Ue.get(j)?.get(R);gt&&(!ze||ze.has(gt))&&!Ce.has(we)&&Ce.set(we,gt)}if(!X.some(we=>Ce.has(we)))
continue;let Xe=vt.default.relative(vt.default.dirname(re.fileName),ke).split(vt.default.sep).join("/").replace(/\.ts$/,""),kt=Xe.startsWith("../")?Xe:"./"+Xe,Ut=(G.
text.endsWith(".js")?[kt+".js",kt]:[kt,kt+".js"]).find(we=>{let R=Q(we,re,G);return R!==void 0&&s(R)===je});Ut&&(je!==Z?Se.set(Ut,Ce):X.every(we=>Ce.has(we))&&(Tt=
Ut))}let Fe=[...Se].find(([,ke])=>X.every(Ue=>ke.has(Ue))),Ne=X.map(ke=>[...Se].find(([,Ue])=>Ue.has(ke)));if(Fe){let[ke,Ue]=Fe,je=X.map(ze=>Ue.get(ze)===ze?ze:
`${Ue.get(ze)} as ${ze}`);Te=X.every(ze=>Ue.get(ze)===ze)?`Import the same names from '${ke}' instead.`:`Use the public exports { ${je.join(", ")} } from '${ke}\
'. Keep your local aliases.`}else Ne.every(ke=>ke!==void 0)?Te="Split the import by feature: "+Ne.map(([ke,Ue],je)=>`${Ue.get(X[je])} from '${ke}'`).join(", ")+
".":Tt&&(Te=`Use '${Tt}' only if the app resolves all specialist dependencies. Otherwise request a feature entry.`)}v(re,G,`Import resolves to internal generate\
d file ${C(pe)}.`,Te)}function le(G){if(ge.default.isImportDeclaration(G)&&ge.default.isStringLiteralLike(G.moduleSpecifier)){let X=G.importClause?.namedBindings,
me=X&&ge.default.isNamedImports(X)&&!G.importClause?.name?X.elements:void 0,he=G.importClause?.isTypeOnly||!!me?.length&&me.every(pe=>pe.isTypeOnly);de(G.moduleSpecifier,
me?.map(pe=>(pe.propertyName??pe.name).text),he)}if(ge.default.isExportDeclaration(G)&&G.moduleSpecifier&&ge.default.isStringLiteralLike(G.moduleSpecifier)){let X=G.
exportClause,me=X&&ge.default.isNamedExports(X)?X.elements:void 0,he=G.isTypeOnly||!!me?.length&&me.every(pe=>pe.isTypeOnly);de(G.moduleSpecifier,me?.map(pe=>(pe.
propertyName??pe.name).text),he)}if(ge.default.isImportTypeNode(G)&&ge.default.isLiteralTypeNode(G.argument)&&ge.default.isStringLiteralLike(G.argument.literal)){
let X=G.qualifier;for(;X&&ge.default.isQualifiedName(X);)X=X.left;de(G.argument.literal,X?[X.text]:[],!0)}ge.default.isCallExpression(G)&&G.expression.kind===ge.default.
SyntaxKind.ImportKeyword&&G.arguments[0]&&ge.default.isStringLiteralLike(G.arguments[0])&&de(G.arguments[0]),ge.default.isImportEqualsDeclaration(G)&&ge.default.
isExternalModuleReference(G.moduleReference)&&G.moduleReference.expression&&ge.default.isStringLiteralLike(G.moduleReference.expression)&&de(G.moduleReference.expression,
[],G.isTypeOnly),ge.default.forEachChild(G,le)}le(re)}}var oe=Oe(sn(),1);function Io(f,i,u){if(!u||!oe.default.isForStatement(f)||i.statements.at(-2)!==f||!oe.default.isThrowStatement(i.statements.at(-1)))return;let r=J=>{
for(;oe.default.isParenthesizedExpression(J)||oe.default.isAsExpression(J)||oe.default.isTypeAssertionExpression(J)||oe.default.isNonNullExpression(J)||oe.default.
isSatisfiesExpression(J);)J=J.expression;return J},c=(J,ue)=>u.getSymbolAtLocation(J)===u.getSymbolAtLocation(ue)&&!!u.getSymbolAtLocation(J),d=f.initializer,m=f.
condition,s=f.incrementor;if(!d||!oe.default.isVariableDeclarationList(d)||!(d.flags&oe.default.NodeFlags.Let)||d.declarations.length!==1)return;let g=d.declarations[0];
if(!oe.default.isIdentifier(g.name)||!g.initializer||!oe.default.isNumericLiteral(g.initializer)||Number(g.initializer.text)!==0||!m||!oe.default.isBinaryExpression(
m)||m.operatorToken.kind!==oe.default.SyntaxKind.LessThanToken||!oe.default.isIdentifier(m.left)||!c(m.left,g.name))return;let C=r(m.right);if(!oe.default.isPropertyAccessExpression(
C)||C.name.text!=="length"||!oe.default.isIdentifier(C.expression)||!s||!(oe.default.isPostfixUnaryExpression(s)||oe.default.isPrefixUnaryExpression(s))||s.operator!==
oe.default.SyntaxKind.PlusPlusToken||!oe.default.isIdentifier(s.operand)||!c(s.operand,g.name)||!oe.default.isBlock(f.statement)||f.statement.statements.length!==
2)return;let[b,v]=f.statement.statements;if(!b||!oe.default.isVariableStatement(b)||!(b.declarationList.flags&oe.default.NodeFlags.Const)||b.declarationList.declarations.
length!==1)return;let D=b.declarationList.declarations[0];if(!oe.default.isIdentifier(D.name)||!D.initializer)return;let M=r(D.initializer);if(!oe.default.isElementAccessExpression(
M)||!oe.default.isIdentifier(M.expression)||!c(M.expression,C.expression)||!oe.default.isIdentifier(M.argumentExpression)||!c(M.argumentExpression,g.name)||!v||
!oe.default.isIfStatement(v)||v.elseStatement)return;let Z=r(v.expression);if(!oe.default.isBinaryExpression(Z)||Z.operatorToken.kind!==oe.default.SyntaxKind.EqualsEqualsEqualsToken||
!oe.default.isIdentifier(Z.left)||!oe.default.isIdentifier(Z.right))return;let U=c(Z.left,D.name)?Z.right:c(Z.right,D.name)?Z.left:void 0;if(!U||c(U,D.name)||c(
U,g.name))return;let z=u.getSymbolAtLocation(U)?.valueDeclaration;if(!z||!(oe.default.isParameter(z)||oe.default.isVariableDeclaration(z)))return;let Q=v.thenStatement;
if(oe.default.isBlock(Q)){if(Q.statements.length!==1)return;Q=Q.statements[0]}if(!oe.default.isReturnStatement(Q)||!Q.expression)return;let ae=r(Q.expression);if(!(!oe.default.
isIdentifier(ae)||!c(ae,D.name)))return{collection:C.expression,input:U}}var Pe=require("./application.cjs");var Vo={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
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
eAreNoAvailableSteps":{},"uiFoundation.yearPicker.formattedYear":{year:["number"]}};var Dn=require("./i18n.cjs");function gs(f){function i(r,c,d){return r instanceof ee.TmplAstElement&&r.name===c&&!r.inputs.length&&!r.outputs.length&&!r.references.
length&&r.attributes.length===Object.keys(d).length&&Object.entries(d).every(([m,s])=>r.attributes.some(g=>g.name===m&&g.value===s))}if(!i(f,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||f.children.length!==
1)return!1;let u=f.children[0];return i(u,":svg:path",{d:"m6 9 6 6 6-6"})&&!u.children.length}var jt=new Set(["node_modules",".git",".agents","dist","build","co\
verage","artifacts"]),hs=new Set([".ts",".html",".css",".scss"]),Ee=Symbol("unknown"),Y=(f,i)=>i===f||!K.default.relative(f,i).startsWith(".."+K.default.sep)&&K.default.
relative(f,i)!==".."&&!K.default.isAbsolute(K.default.relative(f,i)),Bt=(f,i)=>K.default.relative(f,i).split(K.default.sep).join("/");function Ye(f,i,u,r,c,d){let m=f.
text.slice(0,Math.max(0,f.offset)),s=m.split(`
`).length,g=m.length-m.lastIndexOf(`
`);return{file:f.file,line:s,column:g,rule:i,severity:u,message:r,suggestion:c,source:d??f.text.slice(f.offset).split(`
`)[0]??""}}var Et=new WeakSet,Wo=new WeakMap,li=new WeakMap;function Ko(f){if(!f.dynamic&&f.values.length===1)return f.values[0];let i=f.dynamic?[...f.values,Ee]:
f.values;return i.length?(Et.add(i),Wo.set(i,f),i):Ee}function Wt(f){return f===Ee?{values:[],dynamic:!0}:Array.isArray(f)&&Et.has(f)?Wo.get(f)??{values:De(f).filter(
i=>i!==Ee),dynamic:f.includes(Ee)}:{values:[f],dynamic:!1}}function ot(f){return f===Ee?!0:Array.isArray(f)&&Et.has(f)?f.some(ot):!!f}var Ge=f=>({values:f.flatMap(
i=>i.values),dynamic:f.some(i=>i.dynamic),fragments:f.some(i=>i.fragments),completeValues:f.flatMap(Je)});function De(f){return f.flatMap(i=>Array.isArray(i)&&Et.
has(i)?De(i):[i])}function Je(f){return De(f.fragments?f.completeValues??[]:f.values)}function An(f,i,u){let r=De(f.values).filter(g=>g!==Ee),c=g=>u==="&&"?!!g:
u==="||"?!g:g==null,d=r.filter(g=>!c(g)),m=f.dynamic||r.some(c),s=Ge([{...f,values:d,completeValues:Je(f).filter(g=>!c(g))},...m?[i()]:[]]);return{...s,dynamic:f.
dynamic||s.dynamic}}function ci(f,i,u){let r=De(f.values).filter(d=>d!==Ee);return Ge([...f.dynamic||r.some(d=>!!d)?[i()]:[],...f.dynamic||r.some(d=>!d)?[u()]:[]])}
function st(f){return f==null||["string","number","boolean"].includes(typeof f)}function di(f,i){let u=[],r=!1;for(let m of De(f.values))for(let s of De(i.values)){
if(!st(m)||!st(s)){r=!0;continue}let g=typeof m=="string"||typeof s=="string"?String(m)+String(s):Number(m)+Number(s);typeof g=="number"&&!Number.isFinite(g)?r=
!0:u.push(g)}let c=f.dynamic||i.dynamic||r||!u.length||u.length>128,d=[];for(let m of Je(f))for(let s of Je(i))if(st(m)&&st(s)){let g=typeof m=="string"||typeof s==
"string"?String(m)+String(s):Number(m)+Number(s);(typeof g!="number"||Number.isFinite(g))&&d.push(g)}return c&&u.push(...f.values,...i.values),{values:u.slice(0,
128),dynamic:c,fragments:c,completeValues:d.slice(0,128)}}function Ro(f){return e.default.isBinaryExpression(f)&&f.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&
f.operatorToken.kind<=e.default.SyntaxKind.LastAssignment}function ys(f){return(e.default.isPrefixUnaryExpression(f)||e.default.isPostfixUnaryExpression(f))&&(f.
operator===e.default.SyntaxKind.PlusPlusToken||f.operator===e.default.SyntaxKind.MinusMinusToken)}function ce(f){if(f&&(e.default.isIdentifier(f)||e.default.isStringLiteralLike(
f)||e.default.isNumericLiteral(f)))return f.text}function _e(f,i,u=new Set){if(u.has(f))return;if(u=new Set(u).add(f),e.default.isStringLiteralLike(f)||e.default.
isNumericLiteral(f))return f.text;if(e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f)||e.default.isNonNullExpression(f)||e.default.isSatisfiesExpression(
f))return _e(f.expression,i,u);if(e.default.isBinaryExpression(f)&&f.operatorToken.kind===e.default.SyntaxKind.PlusToken){let d=_e(f.left,i,u),m=_e(f.right,i,u);
return d!==void 0&&m!==void 0?d+m:void 0}let r=i?.getSymbolAtLocation(f);r&&r.flags&e.default.SymbolFlags.Alias&&(r=i?.getAliasedSymbol(r));let c=r?.valueDeclaration;
return c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer?_e(c.initializer,
i,u):void 0}function fe(f,i){if(e.default.isPropertyAccessExpression(f))return{receiver:f.expression,name:f.name.text};if(e.default.isElementAccessExpression(f))
return{receiver:f.expression,name:f.argumentExpression?_e(f.argumentExpression,i):void 0}}function wt(f){return e.default.canHaveDecorators(f)?e.default.getDecorators(
f)??[]:[]}function Uo(f,i){for(let u of i.statements){if(!e.default.isImportDeclaration(u)||!e.default.isStringLiteral(u.moduleSpecifier))continue;let r=u.importClause?.
namedBindings;if(r&&e.default.isNamedImports(r)&&e.default.isIdentifier(f)){let c=r.elements.find(d=>d.name.text===f.text);if(c)return{module:u.moduleSpecifier.
text,export:c.propertyName?.text??c.name.text}}if(r&&e.default.isNamespaceImport(r)&&e.default.isPropertyAccessExpression(f)&&e.default.isIdentifier(f.expression)&&
r.name.text===f.expression.text)return{module:u.moduleSpecifier.text,export:f.name.text}}}function Ke(f,i,u){let r=Uo(f,i),c=r?.module==="@angular/core"?r.export:
void 0;if(c&&u){let d=e.default.isPropertyAccessExpression(f)?f.expression:f;u.getSymbolAtLocation(d)?.declarations?.some(s=>e.default.isImportSpecifier(s)||e.default.
isNamespaceImport(s)||e.default.isImportClause(s))||(c=void 0)}if(!c&&u){let d=u.getSymbolAtLocation(e.default.isPropertyAccessExpression(f)?f.name:f),m=new Set;
for(;d&&!m.has(d)&&m.size<32;){if(m.add(d),d.declarations?.some(s=>s.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){c=
d.name;break}for(let s of d.declarations??[]){let g=e.default.isImportSpecifier(s)?s.parent.parent.parent:e.default.isExportSpecifier(s)?s.parent.parent:void 0;
g&&(e.default.isImportDeclaration(g)||e.default.isExportDeclaration(g))&&g.moduleSpecifier&&e.default.isStringLiteral(g.moduleSpecifier)&&g.moduleSpecifier.text===
"@angular/core"&&(e.default.isImportSpecifier(s)||e.default.isExportSpecifier(s))&&(c=s.propertyName?.text??s.name.text)}if(c||!(d.flags&e.default.SymbolFlags.Alias))
break;d=u.getImmediateAliasedSymbol(d)}}return c}function zo(f,i,u){let r=Ke(f,i,u);if(r==="Component")return"component";if(r==="Directive")return"directive"}var Mo=new WeakMap,
Oo=new Map([[ee.ASTWithSource,"ASTWithSource"],[ee.LiteralPrimitive,"LiteralPrimitive"],[ee.LiteralArray,"LiteralArray"],[ee.LiteralMap,"LiteralMap"],[ee.Conditional,
"Conditional"],[ee.Binary,"Binary"],[ee.PropertyRead,"PropertyRead"],[ee.Call,"Call"],[ee.Interpolation,"Interpolation"],[ee.PrefixNot,"PrefixNot"]]);function Kt(f){
let i=Mo.get(f);if(i)return i;i=[];function u(r){e.default.isClassDeclaration(r)&&i.push(r),e.default.forEachChild(r,u)}return u(f),Mo.set(f,i),i}function ct(f,i){
for(let u of wt(f)){if(!e.default.isCallExpression(u.expression))continue;let r=zo(u.expression.expression,f.getSourceFile(),i);if(r&&u.expression.arguments[0])
return{kind:r,expression:u.expression.arguments[0]}}}var Pn=class f{constructor(i,u=[],r=new Map,c=new Map,d=[],m=new Map){this.checker=i;this.libraries=u;this.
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
!r.heritageClauses?.length&&r.members.some(c=>e.default.isPropertyDeclaration(c)&&ce(c.name)===i.name.text)}unknownIntrinsicMember(i,u){if(!e.default.isElementAccessExpression(
i)||_e(i.argumentExpression,this.checker)!==void 0)return!1;let r=this.unwrapped(i.expression),c=8;for(;e.default.isIdentifier(r)&&c-- >0;){let g=this.symbol(r)?.
valueDeclaration;if(!g||!e.default.isVariableDeclaration(g)||!g.initializer)break;r=this.unwrapped(g.initializer)}let d=this.checker?.getTypeAtLocation(r);if(u===
"Array"?e.default.isArrayLiteralExpression(r)||!!d&&!!this.checker?.isArrayType(d):e.default.isRegularExpressionLiteral(r)||d?.getSymbol()?.name==="RegExp")return!0;
let s=i;for(;(e.default.isParenthesizedExpression(s.parent)||e.default.isAsExpression(s.parent)||e.default.isNonNullExpression(s.parent))&&s.parent.expression===
s;)s=s.parent;return!!d&&!!(d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&e.default.isCallExpression(s.parent)&&s.parent.arguments.includes(s)&&
!!fe(s.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(fe(s.parent.expression,this.checker).name??"")}builtinIntact(i){
let u=this.builtinIntegrity.get(i);if(u!==void 0)return u;let r=!0,c=d=>{if(!r||e.default.isTypeNode(d))return;e.default.isIdentifier(d)&&["Function","eval"].includes(
d.text)&&this.standard(d,d.text)&&(r=!1);let m=fe(d,this.checker);if(m?.name&&["constructor","eval","Function"].includes(m.name)&&(r=!1),e.default.isCallExpression(
d)){let s=fe(d.expression,this.checker);if(s?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(s.name)&&d.arguments[0]){let g=d.arguments[0],
C=8;for(;e.default.isIdentifier(g)&&C-- >0;){let b=this.symbol(g)?.valueDeclaration;if(!b||!e.default.isVariableDeclaration(b)||!b.initializer)break;g=this.unwrapped(
b.initializer)}this.unknownIntrinsicMember(g,i==="Array"?"Array":"RegExp")&&(r=!1)}}if(i==="Array"){let s=fe(d,this.checker),g=s?.name;if(g&&["includes","map","\
filter","some","every","find"].includes(g)&&this.written(this.accessUse(d))&&!this.ownInstanceFieldWrite(d)&&(r=!1),this.unknownIntrinsicMember(d,"Array")&&(r=!1),
g&&["constructor","__proto__","prototype"].includes(g)&&!(g==="prototype"&&s&&this.standard(s.receiver,"Object"))&&(r=!1),s&&this.standard(s.receiver,"Object")&&
(g===void 0||["getPrototypeOf","setPrototypeOf"].includes(g))&&(r=!1),g&&["getPrototypeOf","setPrototypeOf"].includes(g)&&(r=!1),e.default.isIdentifier(d)&&d.text===
"Object"&&this.standard(d,"Object")&&this.accessUse(d)===d&&(r=!1),e.default.isBindingElement(d)){let C=d.propertyName?e.default.isComputedPropertyName(d.propertyName)?
_e(d.propertyName.expression,this.checker):ce(d.propertyName):ce(d.name);(C===void 0?d.propertyName&&e.default.isComputedPropertyName(d.propertyName):["construc\
tor","prototype","__proto__"].includes(C))&&(r=!1)}if(e.default.isIdentifier(d)&&d.text==="Reflect"&&this.standard(d,"Reflect")&&(r=!1),e.default.isCallExpression(
d)){let C=fe(d.expression,this.checker);if(C?.name==="defineProperty"&&this.standard(C.receiver,"Object")&&d.arguments[1]){let b=_e(d.arguments[1],this.checker);
(b===void 0||["includes","map","filter","some","every","find"].includes(b))&&(r=!1)}}}if(e.default.isIdentifier(d)&&d.text===i&&this.standard(d,i)){let s=this.accessUse(
d),g=!!this.checker&&!!(this.checker.getTypeAtLocation(s).flags&(e.default.TypeFlags.NumberLike|e.default.TypeFlags.StringLike|e.default.TypeFlags.BooleanLike)),
C=e.default.isCallExpression(s.parent)&&s.parent.expression===s||e.default.isNewExpression(s.parent)&&s.parent.expression===s,b=e.default.isPropertyAccessExpression(
s)&&s.expression===d&&!!this.checker?.getTypeAtLocation(s).getCallSignatures().length,v=s.parent,D=i==="Number"&&s===d&&e.default.isCallExpression(v)&&v.arguments.
includes(s)&&e.default.isPropertyAccessExpression(v.expression)&&["map","filter","some","every","find"].includes(v.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(v.expression.expression))&&!!this.symbol(v.expression)?.declarations?.some(M=>this.libraries.some(Z=>Y(Z,M.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(s)||!g&&!C&&!b&&!D)&&(r=!1)}e.default.forEachChild(d,c)};for(let d of this.sources)c(d);return this.builtinIntegrity.
set(i,r),r}nativeIntact(i){return this.builtinIntact(i)}hasOwnCall(i){return e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(i.expression)&&
i.expression.name.text==="hasOwn"&&this.standard(i.expression.expression,"Object")&&this.builtinIntact("Object")&&i.arguments.length===2}refine(i,u,r){if(i=this.
unwrapped(i),e.default.isPrefixUnaryExpression(i)&&i.operator===e.default.SyntaxKind.ExclamationToken){this.refine(i.operand,!u,r);return}if(e.default.isBinaryExpression(
i)&&(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken&&!u||i.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken&&u)){this.refine(i.left,u,
r),this.refine(i.right,u,r);return}if(e.default.isBinaryExpression(i)&&e.default.isTypeOfExpression(this.unwrapped(i.left))&&e.default.isStringLiteralLike(i.right)&&
i.right.text==="string"&&([e.default.SyntaxKind.EqualsEqualsEqualsToken,e.default.SyntaxKind.EqualsEqualsToken].includes(i.operatorToken.kind)&&u||[e.default.SyntaxKind.
ExclamationEqualsEqualsToken,e.default.SyntaxKind.ExclamationEqualsToken].includes(i.operatorToken.kind)&&!u)){let b=this.unwrapped(this.unwrapped(i.left).expression),
v=e.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;v&&(e.default.isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(v).some(
D=>this.written(this.accessUse(D)))&&this.ranges.set(v,{...this.ranges.get(v),string:!0})}let c,d,m,s=!1;if(u&&e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.name.text==="isSafeInteger"&&this.standard(i.expression.expression,"Number")&&this.builtinIntact("Number")&&i.arguments.length===1&&
(c=i.arguments[0],s=!0),e.default.isBinaryExpression(i)){let b=i.operatorToken.kind,v=this.evaluate(i.right,r);if(!v.dynamic&&v.values.length===1&&typeof v.values[0]==
"number"){let D=v.values[0];c=i.left,u||(b={[e.default.SyntaxKind.LessThanToken]:e.default.SyntaxKind.GreaterThanEqualsToken,[e.default.SyntaxKind.LessThanEqualsToken]:e.default.
SyntaxKind.GreaterThanToken,[e.default.SyntaxKind.GreaterThanToken]:e.default.SyntaxKind.LessThanEqualsToken,[e.default.SyntaxKind.GreaterThanEqualsToken]:e.default.
SyntaxKind.LessThanToken}[b]??e.default.SyntaxKind.Unknown),b===e.default.SyntaxKind.LessThanToken?m=Math.ceil(D)-1:b===e.default.SyntaxKind.LessThanEqualsToken?
m=Math.floor(D):b===e.default.SyntaxKind.GreaterThanToken?d=Math.floor(D)+1:b===e.default.SyntaxKind.GreaterThanEqualsToken?d=Math.ceil(D):c=void 0}}if(c){let b=this.
unwrapped(c),v=e.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;if(v&&(e.default.isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(
v).some(D=>this.written(this.accessUse(D)))){let D={...this.ranges.get(v)};if(s&&(D.integer=!0),d!==void 0&&(D.min=Math.max(D.min??-1/0,d)),m!==void 0&&(D.max=Math.
min(D.max??1/0,m)),this.ranges.set(v,D),D.integer&&Number.isSafeInteger(D.min)&&Number.isSafeInteger(D.max)&&D.max-D.min<128){let M=Array.from({length:Math.max(
0,D.max-D.min+1)},(U,z)=>D.min+z),Z=this.bindings.get(v);this.bindings.set(v,{values:Z&&!Z.dynamic?Z.values.filter(U=>M.includes(U)):M,dynamic:!1})}}}if(!u||!e.default.
isCallExpression(i))return;let g,C;if(e.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Array")&&i.arguments.
length===1){let b=this.evaluate(i.expression.expression,r);!b.dynamic&&b.values.every(v=>Array.isArray(v)&&!Et.has(v)&&v.every(D=>typeof D=="string"||typeof D==
"number"))&&(g=i.arguments[0],C={values:b.values.flatMap(v=>v),dynamic:!1})}else if(this.hasOwnCall(i)){let b=this.evaluate(i.arguments[0],r),v=this.unwrapped(i.
arguments[1]),D=e.default.isIdentifier(v)?this.symbol(v)?.valueDeclaration:void 0,M=this.evaluate(v,r);(D&&this.ranges.get(D)?.string||!M.dynamic&&M.values.length>
0&&M.values.every(U=>typeof U=="string"))&&!b.dynamic&&b.values.every(U=>!!U&&typeof U=="object"&&!Array.isArray(U))&&(g=i.arguments[1],C={values:b.values.flatMap(
U=>Object.keys(U)),dynamic:!1})}if(g&&C){g=this.unwrapped(g);let b=e.default.isIdentifier(g)?this.symbol(g)?.valueDeclaration:void 0;if(b&&(e.default.isParameter(
b)||e.default.isVariableDeclaration(b))&&!this.references(b).some(v=>this.written(this.accessUse(v)))){let v=this.bindings.get(b);this.bindings.set(b,v&&!v.dynamic?
{values:v.values.filter(D=>C.values.includes(D)),dynamic:!1}:C)}}}blockValue(i,u){let r=[],c=256,d=(s,g)=>{let C=g;for(let b of s){let v=[];for(let D of C){if(--c<
0){r.push({values:[],dynamic:!0});continue}let M=D.evaluator,Z=Io(b,i,this.checker);if(Z){let U=M.evaluate(Z.collection,u),z=U.values.filter(se=>Array.isArray(se)&&
!Et.has(se)),Q=z.flat().filter(st),ae=!U.dynamic&&z.length===U.values.length&&z.length>0&&z.every(se=>se.length<=32&&se.every(st)),J=M.evaluate(Z.input,u),ue=J.
dynamic?Q:Q.filter(se=>De(J.values).some(re=>se===re));r.push({values:ue,dynamic:!ae||D.uncertain}),v.push({...D,uncertain:D.uncertain||!ae});continue}if(e.default.
isReturnStatement(b)){let U=b.expression?M.evaluate(b.expression,u):{values:[void 0],dynamic:!1};r.push({...U,dynamic:U.dynamic||D.uncertain})}else if(!e.default.
isThrowStatement(b))if(e.default.isBlock(b))v.push(...d(b.statements,[D]));else if(e.default.isIfStatement(b)){let U=M.evaluate(b.expression,u),z=De(U.values).filter(
Q=>Q!==Ee);for(let Q of[!0,!1]){if(!U.dynamic&&!z.some(ue=>!!ue===Q))continue;let ae={evaluator:M.fork(),uncertain:D.uncertain};ae.evaluator.refine(b.expression,
Q,u);let J=Q?b.thenStatement:b.elseStatement;v.push(...J?d(e.default.isBlock(J)?J.statements:[J],[ae]):[ae])}}else if(e.default.isVariableStatement(b)&&b.declarationList.
flags&e.default.NodeFlags.Const&&b.declarationList.declarations.every(U=>e.default.isIdentifier(U.name))){for(let U of b.declarationList.declarations)M.bindings.
set(U,M.declarationValue(U,u));v.push(D)}else{let U=z=>{e.default.isFunctionLike(z)||e.default.isClassDeclaration(z)||e.default.isClassExpression(z)||(e.default.
isReturnStatement(z)&&z.expression&&r.push({...M.evaluate(z.expression,u),dynamic:!0}),e.default.forEachChild(z,U))};U(b);for(let[z,Q]of M.bindings)M.bindings.set(
z,{...Q,dynamic:!0});v.push({evaluator:M,uncertain:!0})}}C=v}return C},m=d(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return m.length&&r.push({values:[
void 0],dynamic:m.some(s=>s.uncertain)}),r.length?Ge(r):{values:[],dynamic:!1}}argumentValue(i,u){let r=u.dynamic;for(let c of this.references(i)){let d=!1,m=c;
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
let c=ce(u.name),d=this.checker.getTypeAtLocation(i);return!c||d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)||d.getConstructSignatures().length?
!1:this.checker.getPropertyOfType(d,c)?.valueDeclaration===u}methodReplacementCallable(i,u=new Set){if(i=this.unwrapped(i),u.has(i)||u.size>8)return;if(u=new Set(
u).add(i),e.default.isArrowFunction(i)||e.default.isFunctionExpression(i))return i;if(!e.default.isIdentifier(i))return;let r=this.symbol(i);r&&r.flags&e.default.
SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let c=r?.valueDeclaration;if(!(!c||c.getSourceFile().isDeclarationFile||this.references(c).some(d=>this.
written(d)))){if(e.default.isFunctionDeclaration(c))return c.body?c:void 0;if(e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&
c.parent.flags&e.default.NodeFlags.Const&&c.initializer){let d=m=>{for(let s=m.parent;s;s=s.parent){if(e.default.isPropertyDeclaration(s)&&!s.modifiers?.some(g=>g.
kind===e.default.SyntaxKind.StaticKeyword))return s;if(e.default.isFunctionLike(s)){if((e.default.isArrowFunction(s)||e.default.isFunctionExpression(s))&&e.default.
isExternalModule(s.getSourceFile())&&!s.asteriskToken&&!s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)){let g=s;for(;(e.default.isParenthesizedExpression(
g.parent)||e.default.isAsExpression(g.parent)||e.default.isTypeAssertionExpression(g.parent)||e.default.isNonNullExpression(g.parent)||e.default.isSatisfiesExpression(
g.parent))&&g.parent.expression===g;)g=g.parent;let C=e.default.isCallExpression(g.parent)&&g.parent.expression===g,b=!1;if(C&&e.default.isFunctionExpression(s)&&
!s.name){let v=D=>{e.default.isIdentifier(D)&&D.text==="arguments"&&(b=!0),b||e.default.forEachChild(D,v)};v(s)}if(C&&(!e.default.isFunctionExpression(s)||!s.name&&
!b))continue}return s}if(e.default.isSourceFile(s))return s}return m.getSourceFile()};return c.getSourceFile()===i.getSourceFile()&&i.getStart()<c.getEnd()&&d(c)===
d(i)?void 0:this.methodReplacementCallable(c.initializer,u)}}}methodReplacements(i){let u=this.methodReplacementState,r=u.byMethod.get(i);if(r)return r;if(!u.indexed){
u.indexed=!0;let m=s=>{if(!e.default.isTypeNode(s)){if(e.default.isBinaryExpression(s)&&s.operatorToken.kind===e.default.SyntaxKind.EqualsToken){let g=fe(this.unwrapped(
s.left),this.checker);g&&u.writes.push({...g,value:s.right})}if(e.default.isCallExpression(s)&&s.arguments.length===2){let g=fe(this.unwrapped(s.expression),this.
checker),C=this.unwrapped(s.arguments[1]);if(g?.name==="assign"&&this.standard(this.unwrapped(g.receiver),"Object")&&this.builtinIntact("Object")&&e.default.isObjectLiteralExpression(
C)&&C.properties.every(b=>(e.default.isPropertyAssignment(b)||e.default.isShorthandPropertyAssignment(b))&&ce(b.name)!==void 0)){let b=new Map;for(let v of C.properties)
e.default.isPropertyAssignment(v)&&ce(v.name)!=="__proto__"?b.set(ce(v.name),v.initializer):e.default.isShorthandPropertyAssignment(v)&&b.set(v.name.text,v.name);
for(let[v,D]of b)u.writes.push({receiver:s.arguments[0],name:v,value:D})}}e.default.forEachChild(s,m)}};for(let s of this.sources.length?this.sources:[i.getSourceFile()])
m(s)}let c=[],d=ce(i.name);for(let m of u.writes){if(!d||m.name!==d||!this.methodReplacementReceiver(m.receiver,i))continue;let s=this.methodReplacementCallable(
m.value);!s?.body||s.asteriskToken||s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||s.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||
g.initializer)||c.push(s)}return u.byMethod.set(i,c),c}methodValue(i,u,r=new Set){if(!i.body||r.has(i)||r.size>40||!e.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(C=>C.kind===e.default.SyntaxKind.ProtectedKeyword||C.kind===e.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(C=>C.kind===e.default.SyntaxKind.AsyncKeyword||
C.kind===e.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(C=>!e.default.isIdentifier(C.name)||C.dotDotDotToken||C.initializer))return{values:[],
dynamic:!0};let c=this.methodReplacements(i),d=c.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(C=>this.written(this.accessUse(C))),m=this.
fork();for(let[C,b]of this.runtimeParameters(i).entries())m.bindings.set(b,this.argumentValue(b,u[C]??{values:[],dynamic:!0}));let s=new Set(r).add(i),g=Ge([m.blockValue(
i.body,s),...c.map(C=>{if(!C.body)return{values:[],dynamic:!0};let b=this.fork();for(let[D,M]of this.runtimeParameters(C).entries())b.bindings.set(M,this.argumentValue(
M,u[D]??{values:[],dynamic:!0}));let v=new Set(s).add(C);return e.default.isBlock(C.body)?b.blockValue(C.body,v):b.evaluate(C.body,v)})]);return d?{...g,dynamic:!0,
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
isClassDeclaration(i.parent))return!1;let u=ct(i.parent,this.checker),r=u&&et(u.expression,this)?.get("inputs");if(!r)return!1;let c=this.evaluate(r),d=ce(i.name),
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
"object"?[g[s]??Ee]:[Ee])}d=m}return c.some(m=>m===Ee||!!m&&typeof m=="object")}closedComputedBody(i){if(!i.modifiers?.some(c=>c.kind===e.default.SyntaxKind.ReadonlyKeyword)||
i.modifiers.some(c=>c.kind===e.default.SyntaxKind.StaticKeyword)||this.inputOwned(i)||e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(i.parent)||
this.references(i).some(c=>this.written(this.accessUse(c))))return;let u=i.initializer;if(!u||!e.default.isCallExpression(u)||Ke(u.expression,u.getSourceFile(),
this.checker)!=="computed")return;let r=u.arguments[0];return r&&e.default.isArrowFunction(r)&&!r.parameters.length?r.body:void 0}computedMemberValue(i,u=new Set){
let r=this.closedComputedBody(i);return r?{...e.default.isBlock(r)?this.blockValue(r,u):this.evaluate(r,u),classDomain:r}:{values:[],dynamic:!0}}computedCallBody(i){
let u=this.symbol(i.expression)?.valueDeclaration;return u&&e.default.isPropertyDeclaration(u)?this.closedComputedBody(u):void 0}trustedInputRead(i){if(!e.default.
isCallExpression(i)||i.arguments.length||!e.default.isPropertyAccessExpression(i.expression)||i.expression.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;
let u=this.symbol(i.expression)?.valueDeclaration;if(!u||!e.default.isPropertyDeclaration(u)||!u.modifiers?.some(c=>c.kind===e.default.SyntaxKind.ReadonlyKeyword)||
u.modifiers.some(c=>c.kind===e.default.SyntaxKind.StaticKeyword)||!e.default.isClassDeclaration(u.parent)||this.computedOwnerEscaped(u.parent)||this.references(
u).some(c=>this.written(this.accessUse(c))))return!1;let r=u.initializer;return!!r&&e.default.isCallExpression(r)&&Ke(r.expression,r.getSourceFile(),this.checker)===
"input"}classGuardIntact(){if(!this.builtinIntact("RegExp"))return!1;let i=!0,u=r=>{if(!i||e.default.isTypeNode(r))return;let c=fe(r,this.checker);if(e.default.
isIdentifier(r)&&["Function","eval"].includes(r.text)&&this.standard(r,r.text)&&(i=!1),c?.name&&["getPrototypeOf","setPrototypeOf"].includes(c.name)&&(i=!1),this.
unknownIntrinsicMember(r,"RegExp")&&(i=!1),c?.name&&["constructor","__proto__","prototype"].includes(c.name)&&!(c.name==="prototype"&&this.standard(c.receiver,"\
Object"))&&(i=!1),c&&this.standard(c.receiver,"Object")&&(c.name===void 0||["getPrototypeOf","setPrototypeOf"].includes(c.name))&&(i=!1),e.default.isIdentifier(
r)&&r.text==="Object"&&this.standard(r,"Object")&&this.accessUse(r)===r&&(i=!1),e.default.isBindingElement(r)){let d=r.propertyName?e.default.isComputedPropertyName(
r.propertyName)?_e(r.propertyName.expression,this.checker):ce(r.propertyName):ce(r.name);(d===void 0?r.propertyName&&e.default.isComputedPropertyName(r.propertyName):
["constructor","prototype","__proto__"].includes(d))&&(i=!1)}if(e.default.isElementAccessExpression(r)&&this.standard(r.expression,"Object")&&(i=!1),e.default.isIdentifier(
r)&&r.text==="Reflect"&&this.standard(r,"Reflect")&&(i=!1),(e.default.isPropertyAccessExpression(r)&&["test","exec"].includes(r.name.text)&&this.written(r)||e.default.
isElementAccessExpression(r)&&r.argumentExpression&&(!e.default.isStringLiteralLike(r.argumentExpression)||["test","exec"].includes(r.argumentExpression.text))&&
this.written(r)&&/RegExp|prototype/.test(r.expression.getText()))&&(i=!1),e.default.isCallExpression(r)&&fe(r.expression,this.checker)){let d=fe(r.expression,this.
checker).name;if((d==="getPrototypeOf"||d==="setPrototypeOf")&&(i=!1),d==="defineProperty"){let m=this.evaluate(r.arguments[1]);(m.dynamic||m.values.some(s=>s===
"test"||s==="exec"))&&(i=!1)}if(d&&["defineProperties","assign"].includes(d))for(let m of r.arguments.slice(1))e.default.isObjectLiteralExpression(m)&&m.properties.
some(s=>["test","exec"].includes(ce(s.name)??""))&&(i=!1)}e.default.forEachChild(r,u)};for(let r of this.sources)u(r);return i}computedOwnerEscaped(i){if(i.heritageClauses?.
some(d=>d.token===e.default.SyntaxKind.ExtendsKeyword))return!0;if(!this.ownerExposure.indexed){this.ownerExposure.indexed=!0;let d=b=>{b&&b.flags&e.default.SymbolFlags.
Alias&&(b=this.checker?.getAliasedSymbol(b));let v=b?.valueDeclaration;v&&e.default.isClassDeclaration(v)&&this.ownerExposure.owners.add(v)},m=new Set,s=b=>{if(!(!b||
m.has(b))){if(m.add(b),b.isUnionOrIntersection()){for(let v of b.types)s(v);return}for(let v of b.aliasTypeArguments??[])s(v);if(b.flags&e.default.TypeFlags.Object&&
b.objectFlags&e.default.ObjectFlags.Reference)for(let v of this.checker?.getTypeArguments(b)??[])s(v);if(!b.getConstructSignatures().length&&(d(b.getSymbol()),b.
isClassOrInterface()))for(let v of b.getBaseTypes()??[])s(v)}},g=b=>{e.default.isTypeReferenceNode(b)&&d(this.checker?.getSymbolAtLocation(b.typeName)),e.default.
forEachChild(b,g)},C=b=>{if(e.default.isTypeNode(b)){g(b);return}if((e.default.isIdentifier(b)&&!(e.default.isPropertyAccessExpression(b.parent)&&b.parent.name===
b)||e.default.isPropertyAccessExpression(b))&&!e.default.isImportSpecifier(b.parent)&&!e.default.isImportClause(b.parent)&&!e.default.isExportSpecifier(b.parent)&&
!e.default.isExportAssignment(b.parent)){let v=this.symbol(b);v&&v.flags&e.default.SymbolFlags.Alias&&(v=this.checker?.getAliasedSymbol(v));let D=v?.valueDeclaration;
D&&e.default.isClassDeclaration(D)&&b!==D.name&&d(v)}e.default.isNewExpression(b)&&(d(this.symbol(this.unwrapped(b.expression))),s(this.checker?.getTypeAtLocation(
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
i)&&!i.modifiers?.some(D=>D.kind===e.default.SyntaxKind.PrivateKeyword))&&(c=!0);let g=e.default.isShorthandPropertyAssignment(s)||e.default.isPropertyAssignment(
s)?s.parent:void 0,C=g&&e.default.isObjectLiteralExpression(g)&&e.default.isCallExpression(g.parent)&&zo(g.parent.expression,g.getSourceFile(),this.checker),b=e.default.
isCallExpression(s)&&this.hasOwnCall(s)&&s.arguments[0]===m,v=e.default.isSpreadAssignment(s)&&r.values.every(D=>!!D&&typeof D=="object"&&!Array.isArray(D)&&Object.
values(D).every(M=>M===null||typeof M!="object"));!C&&!v&&!b&&this.objectReferenceUnsafe(m,r)&&(c=!0)}}return{...Ge([r,...d]),dynamic:c||r.dynamic||d.some(m=>m.
dynamic)}}parameterValues(i,u){let r=i.parent,c=e.default.isArrowFunction(r)&&e.default.isVariableDeclaration(r.parent)&&e.default.isVariableDeclarationList(r.parent.
parent)&&r.parent.parent.flags&e.default.NodeFlags.Const?r.parent:e.default.isMethodDeclaration(r)&&r.modifiers?.some(b=>b.kind===e.default.SyntaxKind.PrivateKeyword)?
r:void 0;if(!c||this.exported(c)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let d=this.references(c),m=r.parameters.indexOf(i);if(!d.length)return{
values:[],dynamic:!0};let s=d.map(b=>e.default.isCallExpression(b.parent)&&b.parent.expression===b&&b.parent.arguments[m]?this.evaluate(b.parent.arguments[m],u):
{values:[],dynamic:!0}),g=Ge(s),C=this.references(i).some(b=>this.written(this.accessUse(b))||g.values.some(v=>!!v&&typeof v=="object")&&this.objectReferenceUnsafe(
b,g));return{...g,dynamic:g.dynamic||C}}mapKeys(i,u){let r=this.symbol(i)?.valueDeclaration;if(!r||!(e.default.isVariableDeclaration(r)||e.default.isPropertyDeclaration(
r))||!r.initializer||!e.default.isNewExpression(r.initializer))return{values:[],dynamic:!0};if(this.exported(r)||(e.default.isVariableDeclaration(r)?!(e.default.
isVariableDeclarationList(r.parent)&&r.parent.flags&e.default.NodeFlags.Const):!r.modifiers?.some(m=>m.kind===e.default.SyntaxKind.PrivateKeyword)))return{values:[],
dynamic:!0};let c=this.symbol(r.initializer.expression);if(c?.name!=="Map"||!c.declarations?.some(m=>this.libraries.some(s=>Y(s,m.getSourceFile().fileName))))return{
values:[],dynamic:!0};if(r.initializer.arguments?.length)return{values:[],dynamic:!0};let d=[];for(let m of this.references(r)){let s=m.parent;if(!(e.default.isForOfStatement(
s)&&s.expression===m)){if(!e.default.isPropertyAccessExpression(s)||s.expression!==m||!e.default.isCallExpression(s.parent)||s.parent.expression!==s){d.push({values:[],
dynamic:!0});continue}s.name.text==="set"?(d.push(this.evaluate(s.parent.arguments[0],u)),e.default.isExpressionStatement(s.parent.parent)||d.push({values:[],dynamic:!0})):
["get","has","delete","clear","entries","keys","values"].includes(s.name.text)||d.push({values:[],dynamic:!0})}}return d.length?Ge(d):{values:[],dynamic:!0}}evaluate(i,u=new Set,r){
if(!i||u.has(i)||u.size>40)return{values:[],dynamic:!0};let c=r?.(i);if(c)return c;u=new Set(u).add(i);let d=m=>this.evaluate(m,u,r);if(e.default.isStringLiteralLike(
i)||e.default.isNumericLiteral(i))return{values:[e.default.isNumericLiteral(i)?Number(i.text):i.text],dynamic:!1};if(i.kind===e.default.SyntaxKind.TrueKeyword||
i.kind===e.default.SyntaxKind.FalseKeyword)return{values:[i.kind===e.default.SyntaxKind.TrueKeyword],dynamic:!1};if(i.kind===e.default.SyntaxKind.NullKeyword)return{
values:[null],dynamic:!1};if(e.default.isIdentifier(i)&&i.text==="undefined"&&this.checker&&!this.checker.getSymbolAtLocation(i)?.declarations?.length)return{values:[
void 0],dynamic:!1};if(e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(
i)||e.default.isSatisfiesExpression(i))return d(i.expression);if(e.default.isConditionalExpression(i))return ci(d(i.condition),()=>d(i.whenTrue),()=>d(i.whenFalse));
if(e.default.isPrefixUnaryExpression(i)){let m=d(i.operand);return i.operator===e.default.SyntaxKind.ExclamationToken?{values:De(m.values).filter(s=>s!==Ee).map(
s=>!s),dynamic:m.dynamic}:[e.default.SyntaxKind.PlusToken,e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.TildeToken].includes(i.operator)?{values:m.values.
filter(s=>typeof s=="number").map(s=>i.operator===e.default.SyntaxKind.MinusToken?-s:i.operator===e.default.SyntaxKind.TildeToken?~s:s),dynamic:m.dynamic||!m.values.
every(s=>typeof s=="number")}:{values:[],dynamic:!0}}if(e.default.isBinaryExpression(i)){let m=d(i.left);if(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken)
return An(m,()=>d(i.right),"||");if(i.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken)return An(m,()=>d(i.right),"??");if(i.operatorToken.kind===
e.default.SyntaxKind.AmpersandAmpersandToken)return An(m,()=>d(i.right),"&&");let s=d(i.right);if([e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.AsteriskToken,
e.default.SyntaxKind.SlashToken,e.default.SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let g=[],C=!1;for(let b of De(m.values))for(let v of De(s.values)){
if(!st(b)||!st(v)){C=!0;continue}let D=Number(b),M=Number(v),Z=i.operatorToken.kind===e.default.SyntaxKind.MinusToken?D-M:i.operatorToken.kind===e.default.SyntaxKind.
AsteriskToken?D*M:i.operatorToken.kind===e.default.SyntaxKind.SlashToken?D/M:D%M;Number.isFinite(Z)?g.push(Z):C=!0}return{values:g.slice(0,128),dynamic:m.dynamic||
s.dynamic||C||!g.length||g.length>128}}if(i.operatorToken.kind===e.default.SyntaxKind.PlusToken)return di(m,s)}if(e.default.isTemplateExpression(i)){let m={values:[
i.head.text],dynamic:!1};for(let s of i.templateSpans){let g=d(s.expression),C=[],b=!1;for(let D of m.values)for(let M of De(g.values))st(M)?C.push(`${String(D)}${String(
M)}${s.literal.text}`):b=!0;g.dynamic&&C.push(...m.values,s.literal.text);let v=[];for(let D of Je(m))for(let M of Je(g))st(M)&&v.push(`${String(D)}${String(M)}${s.
literal.text}`);m={values:C.slice(0,128),dynamic:m.dynamic||g.dynamic||b||C.length>128,fragments:m.dynamic||g.dynamic||b,completeValues:v.slice(0,128)}}return m}
if(e.default.isArrayLiteralExpression(i)){let m=i.elements.map(g=>e.default.isSpreadElement(g)?d(g.expression):d(g)),s=m.flatMap(g=>g.values);return li.set(s,Ge(
m)),{values:[s],dynamic:m.some(g=>g.dynamic),fragments:m.some(g=>g.fragments)}}if(e.default.isObjectLiteralExpression(i)){let m={},s=!1,g=!1;for(let C of i.properties){
if(e.default.isSpreadAssignment(C)){let D=d(C.expression);s||=D.dynamic,g||=!!D.fragments;for(let M of D.values)M&&typeof M=="object"&&!Array.isArray(M)&&Object.
assign(m,M);continue}let b=ce(C.name);if(!b){s=!0;continue}let v=e.default.isPropertyAssignment(C)?d(C.initializer):e.default.isShorthandPropertyAssignment(C)?d(
C.name):{values:[],dynamic:!0};m[b]=Ko(v),s||=v.dynamic,g||=!!v.fragments}return{values:[m],dynamic:s,fragments:g}}if(e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.expression.kind===e.default.SyntaxKind.ThisKeyword&&i.arguments.length===0){let m=this.symbol(i.expression)?.valueDeclaration;if(m&&
e.default.isPropertyDeclaration(m)&&m.modifiers?.some(s=>s.kind===e.default.SyntaxKind.ReadonlyKeyword)){let s=i.parent;for(;s&&!e.default.isClassDeclaration(s);)
s=s.parent;if(s===m.parent)return this.computedMemberValue(m,u)}}if(e.default.isCallExpression(i)){let m=this.functionValue(i,u);if(m)return m}if(e.default.isElementAccessExpression(
i)){let m=d(i.expression),s=d(i.argumentExpression),g=[];for(let C of m.values)for(let b of s.values)C&&typeof C=="object"&&(typeof b=="string"||typeof b=="numb\
er")&&g.push(Object.hasOwn(C,b)?C[String(b)]:Ee);return{values:De(g).filter(C=>C!==Ee),dynamic:m.dynamic||s.dynamic||!g.length||g.includes(Ee)}}if(e.default.isPropertyAccessExpression(
i)){let m=d(i.expression),s=[];for(let g of m.values)g&&typeof g=="object"&&!Array.isArray(g)&&g[i.name.text]!==void 0&&s.push(g[i.name.text]);if(s.length)return{
values:s,dynamic:m.dynamic||s.includes(Ee)}}if(e.default.isIdentifier(i)||e.default.isPropertyAccessExpression(i)){let m=this.symbol(i);if(m&&m.flags&e.default.
SymbolFlags.Alias)try{m=this.checker.getAliasedSymbol(m)}catch{return{values:[],dynamic:!0}}let s=m?.valueDeclaration??m?.declarations?.[0];if(s&&this.bindings.
has(s)){let g=this.bindings.get(s),C=this.references(s).flatMap(b=>e.default.isBinaryExpression(b.parent)&&b.parent.left===b&&b.parent.operatorToken.kind===e.default.
SyntaxKind.EqualsToken?[d(b.parent.right)]:[]);return C.length?{...Ge([g,...C]),dynamic:!0}:g}if(s&&e.default.isParameter(s))return this.parameterValues(s,u);if(s&&
e.default.isBindingElement(s)&&e.default.isArrayBindingPattern(s.parent)&&s.parent.elements[0]===s&&e.default.isVariableDeclaration(s.parent.parent)){let g=s.parent.
parent.parent;if(e.default.isVariableDeclarationList(g)&&e.default.isForOfStatement(g.parent))return this.mapKeys(g.parent.expression,u)}if(s&&e.default.isVariableDeclaration(
s)&&!s.initializer&&e.default.isVariableDeclarationList(s.parent)&&e.default.isForOfStatement(s.parent.parent)){let g=d(s.parent.parent.expression);return{values:g.
values.flatMap(C=>Array.isArray(C)?C:[]),dynamic:!(s.parent.flags&e.default.NodeFlags.Const)||g.dynamic||g.values.some(C=>!Array.isArray(C))}}if(s&&(e.default.isVariableDeclaration(
s)||e.default.isPropertyDeclaration(s)||e.default.isPropertyAssignment(s)))return this.declarationValue(s,u);if(!this.checker&&e.default.isIdentifier(i)){for(let g of i.
getSourceFile().statements)if(e.default.isVariableStatement(g)){for(let C of g.declarationList.declarations)if(e.default.isIdentifier(C.name)&&C.name.text===i.text)
return d(C.initializer)}}}return{values:[],dynamic:!0}}};function Ln(f){for(;e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f);)f=f.expression;
return f}function et(f,i,u=new Set){if(f=Ln(f),u.has(f)||u.size>40)return;if(u=new Set(u).add(f),!e.default.isObjectLiteralExpression(f)){let c=i.checker?.getSymbolAtLocation(
f);c?.flags&&c.flags&e.default.SymbolFlags.Alias&&(c=i.checker?.getAliasedSymbol(c));let d=c?.valueDeclaration;return d&&e.default.isVariableDeclaration(d)&&d.initializer&&
d.initializer!==f?et(d.initializer,i,u):void 0}let r=new Map;for(let c of f.properties)if(e.default.isPropertyAssignment(c)){let d=ce(c.name);d&&r.set(d,c.initializer)}else
e.default.isShorthandPropertyAssignment(c)&&r.set(c.name.text,c.name);return r}function xe(f){return f.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
xe({values:i,dynamic:!1}):[])}var jo=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function Fs(f){let i=[],u=new Pn;for(let[r,c]of f){if(!r.endsWith(".ts"))continue;let d=e.default.createSourceFile(r,c,e.default.ScriptTarget.Latest,!0);for(let m of Kt(
d)){let s=ct(m);if(!s)continue;let g=et(s.expression,u),C=xe(u.evaluate(g?.get("selector")))[0];C&&i.push({file:r,name:m.name?.text??"(anonymous)",selector:C,kind:s.
kind})}}return i.sort((r,c)=>r.file.localeCompare(c.file)||r.name.localeCompare(c.name))}async function bs(f){let i=f.policy.checks;if(!i)return{status:"not_con\
figured",valid:!f.requireSourceChecks&&f.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let u=K.default.resolve(f.root),r=K.default.resolve(
u,f.config.output),c=new Map,d=[],m=[],s=0,g=new Set,C=t=>{let n=JSON.stringify([t.file,t.line,t.column,t.rule,t.source,t.message,t.severity]);g.has(n)||(g.add(
n),d.push(t))},b=new Map,v={policy:f.policy,emit:C,recordProperty(t,n){let a=b.get(t)??new Set;a.add(n),b.set(t,a)},checked:()=>{s++},utilities:await xo()},D=(t,n,a=0)=>({
file:Bt(u,t),text:n,offset:a}),M=(t,n,a,o="",p=0,l="error",y)=>C(Ye(D(t,o,p),n,l,a,l==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",y));async function Z(t){if(!Y(u,t)){M(t,"source-error","Source path escapes the project root.");return}let n=K.default.
relative(u,t).split(K.default.sep),a=u;try{for(let o of n)if(a=K.default.join(a,o),(await St.default.lstat(a)).isSymbolicLink()){M(t,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await St.default.stat(t)).isFile()){M(t,"source-error","Expected a source file.");return}return await St.default.
readFile(t,"utf8")}catch(o){M(t,"source-error",`Cannot read source: ${o.message}`);return}}let U=[];for(let t of i.i18n?.dictionaries??[]){let n=K.default.resolve(
u,t.file),a=await Z(n);if(a!==void 0)try{U.push((0,Dn.readMessageDictionary)(a,t.complete))}catch(o){M(n,"source-error",`Cannot use message dictionary: ${o.message}`,
a)}}let z=i.i18n?(0,Dn.createMessageChecks)(i.i18n,U,{messages:new Map(Object.entries(Vo)),complete:!0}):void 0,Q=(t,n,a,o,p)=>(l,y,F,S,T,h,w=[],x={start:T,end:h})=>{
s++;let P=a.slice(x.start,x.end).trim(),A=(0,Pe.withBaselineSubject)(Ye(D(t,n,o(T)),l,y,F,S,P),"i18n",F,P);C(p?(0,Pe.withBaselineContext)(A,...p,...w):A)},ae=[],
J=K.default.join(u,"angular.json"),ue,se=!1;try{await St.default.lstat(J),se=!0}catch(t){t.code!=="ENOENT"&&M(J,"source-error",`Cannot inspect Angular workspace\
: ${t.message}`)}if(se){let t=await Z(J);if(t!==void 0)try{let n=(0,Pe.workspaceSourceRoots)(J,t);n.length===1&&(ue=n[0].styles);for(let{name:a,sourceRoot:o}of n){
let p=K.default.resolve(u,o),l=!Y(r,p)&&!K.default.relative(u,p).split(K.default.sep).some(F=>jt.has(F));if(l&&i.source_roots.some(F=>Y(K.default.resolve(u,F),p)))
continue;let y=i.excluded_projects?.find(F=>F.name===a);if(y)ae.push({name:a,source_root:o,reason:y.reason});else{let F=l&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";C(Ye(D(J,t),"uncovered-project","warning",`Angular proj\
ect ${a} is outside the inspected source roots: ${o}.`,`${F} For an intentional exclusion, record ${JSON.stringify(a)} with a reason in checks.excluded_projects\
.`,a))}}}catch(n){M(J,"parse-error",n.message,t)}}async function re(t){if(!Y(u,t))return M(t,"source-error","Source root escapes the project root."),0;if(Y(r,t)||
K.default.relative(u,t).split(K.default.sep).some(n=>jt.has(n)))return 0;try{let n=await St.default.lstat(t);if(n.isSymbolicLink())return M(t,"source-error","Sy\
mlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let p of(await St.default.readdir(t)).sort())o+=await re(K.default.join(t,p));return o}
if(!n.isFile()||!hs.has(K.default.extname(t)))return 0;let a=await Z(t);return a===void 0?0:(c.set(t,a),1)}catch(n){return M(t,"source-error",`Cannot enumerate \
source: ${n.message}`),0}}for(let t of i.source_roots){let n=K.default.resolve(u,t);await re(n)||M(n,"source-error","Configured source root contains no inspecta\
ble source files.")}let de=[],le=[];function G(t){let n=u;for(let a of K.default.relative(u,t).split(K.default.sep)){n=K.default.join(n,a);try{if(Re.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let X=i.local_component_roots===void 0?[u]:[];for(let t of i.local_component_roots??[]){let n=K.default.resolve(
u,t);if(!Y(u,n)||Y(r,n)||G(n)||K.default.relative(u,n).split(K.default.sep).some(a=>jt.has(a.toLowerCase()))){M(n,"source-error","Local component root must be a\
 project source directory without symlinks.");continue}try{if(Re.default.statSync(n).isDirectory()){X.push(n);continue}}catch{}M(n,"source-error","Local compone\
nt root is not an accessible source directory.")}function me(t){return/\.d\.(?:ts|mts|cts)$/.test(t)||K.default.basename(t)==="package.json"}function he(t,n=!1){
let a=K.default.resolve(t);if(!n&&(me(a)||/\.(?:js|mjs|cjs)$/.test(a))){let o=[...de,...me(a)?le:[]].find(p=>Y(p,a));if(o)try{return Y(Re.default.realpathSync(o),
Re.default.realpathSync(a))}catch{return!0}}return!(!Y(u,a)||G(a)||!n&&Y(K.default.join(u,"node_modules"),a))}function pe(t,n=!1){let a=K.default.resolve(t);if(!he(
a,n)){M(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=Re.default.readFileSync(
a,"utf8");return!n&&Y(u,a)&&!Y(K.default.join(u,"node_modules"),a)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(a)&&!me(a)&&Tt(a,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&M(a,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function ye(t,n=!1){let a=K.default.resolve(t);if(!he(a,n))return(n||Re.default.
existsSync(a))&&M(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return Re.default.statSync(
a).isFile()}catch{return!1}}function Te(t,n=!1){let a=K.default.resolve(t);if(!n&&[...de,...le].some(o=>Y(o,a)))try{return[...de,...le].some(o=>Y(Re.default.realpathSync(
o),Re.default.realpathSync(a)))&&Re.default.statSync(a).isDirectory()}catch{return!1}if(!Y(u,a)||G(a))return!1;try{return Re.default.statSync(a).isDirectory()}catch{
return!1}}let Se={useCaseSensitiveFileNames:e.default.sys.useCaseSensitiveFileNames,readFile:t=>pe(t,!0),fileExists:t=>ye(t,!0),readDirectory:t=>(Te(t,!0)||M(K.default.
resolve(t),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},at=new Set;function Tt(t,n){if(at.has(t))return;at.
add(t);let a=e.default.createSourceFile(t,n,e.default.ScriptTarget.Latest,!0),o=l=>{(l.startsWith(".")||K.default.isAbsolute(l))&&!he(K.default.resolve(K.default.
dirname(t),l))&&M(t,"source-error",`Imported application source is outside the project or symlinked: ${l}`)};function p(l){(e.default.isImportDeclaration(l)||e.default.
isExportDeclaration(l))&&l.moduleSpecifier&&e.default.isStringLiteralLike(l.moduleSpecifier)&&o(l.moduleSpecifier.text),e.default.isImportTypeNode(l)&&e.default.
isLiteralTypeNode(l.argument)&&e.default.isStringLiteralLike(l.argument.literal)&&o(l.argument.literal.text),e.default.isCallExpression(l)&&l.expression.kind===
e.default.SyntaxKind.ImportKeyword&&l.arguments[0]&&e.default.isStringLiteralLike(l.arguments[0])&&o(l.arguments[0].text),e.default.forEachChild(l,p)}p(a);for(let l of a.
referencedFiles)o(l.fileName.startsWith(".")?l.fileName:"./"+l.fileName)}for(let[t,n]of c)t.endsWith(".ts")&&Tt(t,n);let Fe={target:e.default.ScriptTarget.Latest,
module:e.default.ModuleKind.ESNext,moduleResolution:e.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let t=K.default.
resolve(u,i.tsconfig),n=await Z(t);if(n!==void 0){let a=e.default.parseConfigFileTextToJson(t,n);if(a.error)M(t,"parse-error",e.default.flattenDiagnosticMessageText(
a.error.messageText,`
`),n);else{let o=e.default.parseJsonConfigFileContent(a.config,Se,K.default.dirname(t));Fe=o.options;for(let p of o.errors)p.code!==18003&&M(t,"parse-error",e.default.
flattenDiagnosticMessageText(p.messageText,`
`),n)}}}let Ne=e.default.createCompilerHost(Fe),ke=t=>Ne.getCanonicalFileName(K.default.normalize(t)),Ue=new Set([...c.keys()].map(ke)),je=t=>Ue.has(ke(t)),ze=e.default.
getDefaultLibFilePath(Fe),Ce,Xe=K.default.join(u,"node_modules");try{Re.default.statSync(Xe).isDirectory()&&de.push(Xe,Re.default.realpathSync(Xe))}catch{}if(Re.default.
existsSync(ze)&&(Ce=K.default.dirname(ze)),Ce&&Y(u,Ce)&&!Y(Xe,Ce)&&G(Ce)&&(M(Ce,"source-error","Packaged TypeScript library roots cannot traverse a source symli\
nk."),Ce=void 0),Ce){try{le.push(Ce,Re.default.realpathSync(Ce))}catch{}Ne.getDefaultLibFileName=t=>K.default.join(Ce,K.default.basename(e.default.getDefaultLibFilePath(
t))),Ne.getDefaultLibLocation=()=>Ce}else!Fe.noLib&&[...c.keys()].some(t=>t.endsWith(".ts"))&&M([...c.keys()].find(t=>t.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let kt=t=>{let n=K.default.resolve(t);return Y(u,n)&&!Y(Xe,n)&&!G(
n)?!0:[...de,...le].some(a=>Y(a,n))&&(Te(n)||ye(n))},Nn=[...Fe.typeRoots??[],...Fe.rootDirs??[],...Fe.baseUrl?[Fe.baseUrl]:[]],Ut=Fe.baseUrl??(typeof Fe.pathsBasePath==
"string"?Fe.pathsBasePath:i.tsconfig?K.default.dirname(K.default.resolve(u,i.tsconfig)):u);for(let t of Object.values(Fe.paths??{}))for(let n of t)Nn.push(K.default.
resolve(Ut,n.split("*")[0]||"."));for(let t of Nn)kt(t)||M(K.default.resolve(t),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(Ne.readFile=t=>pe(t),Ne.fileExists=t=>ye(t),Ne.directoryExists=t=>Te(t),Ne.realpath=t=>Y(u,t)&&!Y(Xe,t)?t:he(t)?(()=>{
try{return Re.default.realpathSync(t)}catch{return t}})():t,Ne.getDirectories=t=>Te(t)?Re.default.readdirSync(t,{withFileTypes:!0}).filter(n=>Te(K.default.join(
t,n.name))).map(n=>n.name):[],Ne.readDirectory=()=>[],Ne.getCurrentDirectory=()=>u,Ce)for(let t of Fe.lib??[])ye(K.default.join(Ce,t))||M(K.default.join(Ce,t),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let we=e.default.createProgram([...c.keys()].filter(
t=>t.endsWith(".ts")),Fe,Ne),R=we.getTypeChecker(),j=new Pn(R,le,void 0,void 0,we.getSourceFiles().filter(t=>!t.isDeclarationFile&&!Y(Xe,t.fileName))),gt=K.default.
join(r,"angular"),pi=t=>t.text.startsWith(".")&&Y(gt,K.default.resolve(K.default.dirname(t.getSourceFile().fileName),t.text))||(R.getSymbolAtLocation(t)?.declarations?.
some(n=>Y(gt,K.default.resolve(n.getSourceFile().fileName)))??!1),fi=e.default.createModuleResolutionCache(u,Ne.getCanonicalFileName,Fe);function mi(t,n,a){return e.default.
resolveModuleName(t,n.fileName,Fe,Ne,fi,void 0,e.default.getModeForUsageLocation(n,a,Fe)).resolvedModule}let qo=No({angularOutput:gt,config:f.config,compilerHost:Ne,
compilerOptions:Fe,resolutionCache:fi,checker:R,fileKey:ke,within:Y,resolveModule:mi,projectPath:t=>Bt(u,t),reviewValueImport(t,n,a){/^(motion|motion-dom|framer-motion|animejs|ola|shifty|tweenjs)(?:\/|$)/.
test(n.text)&&(a&&!a.isExternalLibraryImport||(s++,C(Ye(D(t.fileName,t.text,n.getStart(t)),"unresolved","warning",`Review the direct motion engine reference to \
'${n.text}'. Angular component approvals do not cover this API.`,"Prefer the generated motion entry. Check dependency approval and reduced motion for specialist\
 integrations.",n.getText(t)))))},warn(t,n,a,o){C(Ye(D(t.fileName,t.text,n.getStart(t)),"generated-internal-import","warning",a,o,n.getText(t)))}});for(let t of we.
getSourceFiles())je(t.fileName)&&qo(t);function gi(t){let n=j.evaluate(t.right);return[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.
SyntaxKind.AmpersandAmpersandEqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken].includes(t.operatorToken.kind)?n:t.operatorToken.kind===e.default.SyntaxKind.
PlusEqualsToken?di({values:[],dynamic:!0},n):{values:[],dynamic:!0}}function hi(t){if(Ro(t)){let n;return{target:t.left,value:()=>n??=gi(t)}}if(ys(t))return{target:t.
operand,value:()=>({values:[],dynamic:!0})}}function yi(t,n){let a=ce(n.name),o=t.arguments.length?j.evaluate(t.arguments[0]):{values:a===void 0?[]:[a],dynamic:a===
void 0},p=De(o.values);return{values:p.filter(l=>typeof l=="string").map(l=>/^attr\.(style|class|id)$/.exec(l)?.[1]??l),dynamic:o.dynamic||p.some(l=>typeof l!="\
string")}}for(let t of we.getSyntacticDiagnostics())t.file&&je(t.file.fileName)&&M(t.file.fileName,"parse-error",e.default.flattenDiagnosticMessageText(t.messageText,
`
`),t.file.text,t.start??0);let zt=[],ht=t=>de.some(n=>Y(n,t))||Y(u,t)&&K.default.relative(u,t).split(K.default.sep).includes("node_modules"),Fi={...Fe,paths:void 0,
baseUrl:void 0},$o=e.default.createModuleResolutionCache(u,Ne.getCanonicalFileName,Fi),In=new Map,qt=t=>t&&t.flags&e.default.SymbolFlags.Alias?R.getAliasedSymbol(
t):t;function Ho(t,n){let a=In.get(t);if(a!==void 0)return a;if(In.set(t,!1),t.text.startsWith(".")||K.default.isAbsolute(t.text)||!n.declarations?.some(S=>e.default.
isSourceFile(S)&&ht(S.fileName)))return!1;let o=t.getSourceFile(),p=mi(t.text,o,t);if(!p||!ht(p.resolvedFileName))return!1;let l=Fe.paths||Fe.baseUrl?e.default.
resolveModuleName(t.text,o.fileName,Fi,Ne,$o,void 0,we.getModeForUsageLocation(o,t)).resolvedModule:p,y=l?.packageId?.name,F=!!l?.isExternalLibraryImport&&l.resolvedFileName===
p.resolvedFileName&&!!y&&(t.text===y||t.text.startsWith(y+"/"));return In.set(t,F),F}function Ct(t,n,a,o){if(!e.default.isStringLiteralLike(t)||o.has(t))return[];
let p=R.getSymbolAtLocation(t);if(!p||qt(R.getExportsOfModule(p).find(T=>T.name===n))!==a)return[];if(Ho(t,p))return[{surface:{specifier:t,module:p},export:n}];
let l=new Set(o).add(t),y=[],F=[],S=!1;for(let T of p.declarations??[])if(e.default.isSourceFile(T))for(let h of T.statements){if(n==="default"&&e.default.isExportAssignment(
h)&&!h.isExportEquals){S=!0,y.push(...vi(Ln(h.expression),a,l));continue}if(!(!e.default.isExportDeclaration(h)||h.isTypeOnly)&&(!h.exportClause&&h.moduleSpecifier&&
n!=="default"&&F.push(h.moduleSpecifier),!(!h.exportClause||!e.default.isNamedExports(h.exportClause))))for(let w of h.exportClause.elements)w.name.text===n&&(S=
!0,!w.isTypeOnly&&(h.moduleSpecifier?y.push(...Ct(h.moduleSpecifier,(w.propertyName??w.name).text,a,l)):y.push(...bi(R.getExportSpecifierLocalTargetSymbol(w),a,
l))))}return S?y:F.flatMap(T=>Ct(T,n,a,l))}function bi(t,n,a){let o=[];for(let p of t?.declarations??[])e.default.isImportSpecifier(p)&&!p.isTypeOnly&&!p.parent.
parent.isTypeOnly?o.push(...Ct(p.parent.parent.parent.moduleSpecifier,(p.propertyName??p.name).text,n,a)):e.default.isImportClause(p)&&!p.isTypeOnly&&o.push(...Ct(
p.parent.moduleSpecifier,"default",n,a));return o}function vi(t,n,a=new Set){let o=e.default.isPropertyAccessExpression(t)?t.expression:e.default.isQualifiedName(
t)?t.left:void 0;if(!o){let F=e.default.isIdentifier(t)?j.symbol(t):R.getSymbolAtLocation(t);return bi(F,n,a)}let p=e.default.isPropertyAccessExpression(t)?t.name.
text:t.right.text,l=R.getSymbolAtLocation(o),y=new Set;for(;l&&!y.has(l);){y.add(l);for(let F of l.declarations??[]){if(e.default.isNamespaceImport(F)&&!F.parent.
isTypeOnly)return Ct(F.parent.parent.moduleSpecifier,p,n,a);if(e.default.isNamespaceExport(F)&&F.parent.moduleSpecifier&&!F.parent.isTypeOnly)return Ct(F.parent.
moduleSpecifier,p,n,a)}l=l.flags&e.default.SymbolFlags.Alias?R.getImmediateAliasedSymbol(l):void 0}return[]}let Go=t=>i.approved_components.some(n=>n.module===t.
module&&n.export===t.export),rn=new ee.DomElementSchemaRegistry;for(let t of we.getSourceFiles())for(let n of Kt(t)){let a=ct(n,R),o,p=a?.kind;if(a){let w=et(a.
expression,j),x=w?.get("selector");o=xe(j.evaluate(x))[0],a.kind==="component"&&w&&(!x||o==="")&&(o=rn.getDefaultComponentElementName())}if(!o)for(let w of n.members){
if(!e.default.isPropertyDeclaration(w)||!w.type||!e.default.isTypeReferenceNode(w.type))continue;let x=ce(w.name);if(x!=="\u0275cmp"&&x!=="\u0275dir")continue;p=
x==="\u0275cmp"?"component":"directive";let P=w.type.typeArguments?.[1];P&&e.default.isLiteralTypeNode(P)&&e.default.isStringLiteral(P.literal)&&(o=P.literal.text)}
if(!o||!p)continue;let l=Y(r,t.fileName)||f.policy.generated_components.some(w=>w.name===n.name?.text&&w.selector===o&&ke(t.fileName)===ke(K.default.resolve(u,w.
file))),y=ht(t.fileName)&&/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(t.fileName.replaceAll("\\","/")),F=!!a&&!t.isDeclarationFile&&!ht(t.fileName)&&
he(t.fileName)&&!K.default.relative(u,t.fileName).split(K.default.sep).some(w=>jt.has(w.toLowerCase()))&&X.some(w=>Y(w,t.fileName)),S=l?"generated":y?"angular":
F?"application":ht(t.fileName)?"external":"unknown",T=je(t.fileName)?"inside":F?"outside":"not-applicable",h=S==="application"&&T==="outside"?i.unchecked_local_components??
"error":S==="generated"||S==="angular"||S==="application"?"allow":"error";zt.push({file:t.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:p,node:n,ownership:S,
inspection:T,usage:h})}for(let t of f.policy.generated_components)zt.some(n=>n.ownership==="generated"&&ke(n.file)===ke(K.default.resolve(u,t.file))&&n.selector===
t.selector&&n.name===t.name)||zt.push({...t,ownership:"generated",inspection:"not-applicable",usage:"allow"});function Si(t){return wt(t).some(n=>e.default.isCallExpression(
n.expression)&&Ke(n.expression.expression,t.getSourceFile(),R)==="Pipe")?!0:t.members.some(n=>{if(!e.default.isPropertyDeclaration(n)||ce(n.name)!=="\u0275pipe"||
!n.type||!e.default.isTypeReferenceNode(n.type))return!1;let a=n.type.typeName;if(e.default.isIdentifier(a))return Ke(a,t.getSourceFile(),R)==="\u0275\u0275PipeDeclaratio\
n";if(e.default.isQualifiedName(a)&&e.default.isIdentifier(a.left)){for(let o of t.getSourceFile().statements)if(e.default.isImportDeclaration(o)&&e.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&e.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===a.left.text&&a.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let xi=new Map(zt.filter(t=>t.node).map(t=>[t.node,t]));
function Vn(t){for(let n of wt(t)){let a=n.expression;if(e.default.isCallExpression(a)&&Ke(a.expression,t.getSourceFile(),R)==="NgModule")return a}}function wi(t){
if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t)||e.default.isNonNullExpression(t))return t.expression;
if(!e.default.isCallExpression(t)||t.arguments.length!==1||Ke(t.expression,t.getSourceFile(),R)!=="forwardRef")return;let n=Ln(t.arguments[0]);if(!e.default.isArrowFunction(
n)&&!e.default.isFunctionExpression(n))return;if(!e.default.isBlock(n.body))return n.body;let[a]=n.body.statements;if(n.body.statements.length===1&&e.default.isReturnStatement(
a))return a.expression}function Ei(t){if(t){if(e.default.isVariableDeclaration(t))return t.initializer;if(e.default.isExportAssignment(t)&&!t.isExportEquals)return t.
expression}}function rt(t,n,a=new Set,o=[],p=!1){if(a.has(t)){p&&(n.incompleteModule=!0);return}let l=new Set(a).add(t);if(e.default.isArrayLiteralExpression(t)||
e.default.isTupleTypeNode(t)){for(let B of t.elements)rt(e.default.isSpreadElement(B)?B.expression:B,n,l,o,p);return}let y=wi(t);if(y){rt(y,n,l,o,p);return}if(p&&
e.default.isCallExpression(t)&&e.default.isPropertyAccessExpression(t.expression)){let B=t.expression.expression,I=qt(R.getSymbolAtLocation(B)),q=R.getTypeAtLocation(
t).getProperty("ngModule"),_=q&&R.getTypeOfSymbolAtLocation(q,t).getConstructSignatures();if(I&&_?.length===1&&_[0].getReturnType().getSymbol()===I){rt(B,n,l,o,
p);return}}if(t.kind===e.default.SyntaxKind.NeverKeyword)return;let F=e.default.isTypeQueryNode(t)?t.exprName:e.default.isTypeReferenceNode(t)?t.typeName:t,S=qt(
e.default.isIdentifier(F)||e.default.isPropertyAccessExpression(F)?j.symbol(F):R.getSymbolAtLocation(F)),T=S?.valueDeclaration??S?.declarations?.[0],h=Ei(T);if(h){
rt(h,n,l,o,p);return}if(!S||!T||!e.default.isClassDeclaration(T)){p&&(n.incompleteModule=!0);return}let w=xi.get(T),x=ht(T.getSourceFile().fileName)?vi(F,S):[];
if(w){let B=n.declarations.get(w)??[];for(let I of x)B.push({module:I.surface.specifier.text,export:I.export});for(let I of o)for(let q of R.getExportsOfModule(
I.module))qt(q)===S&&B.push({module:I.specifier.text,export:q.name});n.declarations.set(w,B);return}let P=[...o,...x.map(B=>B.surface)];for(let B of T.members)if(e.default.
isPropertyDeclaration(B)&&ce(B.name)==="\u0275mod"&&B.type&&e.default.isTypeReferenceNode(B.type)){let I=B.type.typeArguments?.[3];I?rt(I,n,l,P,p):p&&(n.incompleteModule=
!0);return}let A=Vn(T);if(A){let B=A.arguments[0];if(!B)return;let I=et(B,j),q=I?.get("exports");q?rt(q,n,l,P,!0):I||(n.incompleteModule=!0);return}p&&!Si(T)&&(n.
incompleteModule=!0)}let Ti=()=>({declarations:new Map,incompleteModule:!1}),ki=new Map;for(let t of we.getSourceFiles())if(!(t.isDeclarationFile||ht(t.fileName)))
for(let n of Kt(t)){let a=Vn(n)?.arguments[0],o=a&&et(a,j),p=o?.get("declarations");if(!p)continue;let l=Ti();rt(p,l,void 0,void 0,!0);let y=[...l.declarations.
keys()],F=o?.get("imports");F&&rt(F,l,void 0,void 0,!0);for(let S of y)S.node&&ki.set(S.node,l)}let Ci=new Map;function Ai(t,n){let a=Ci.get(t);if(a)return a;let o=n?.
get("imports"),p=ki.get(t),l=p??Ti();o&&!p&&rt(o,l);let y=xi.get(t);!p&&y?.kind==="component"&&l.declarations.set(y,[]);let F=n?.get("standalone");return!p&&F&&
j.evaluate(F).values.includes(!1)&&(l.incompleteModule=!0),Ci.set(t,l),l}let Li=new ee.SelectorMatcher,Pi=new Map;for(let t of zt)try{let n=ee.CssSelector.parse(
t.selector);Li.addSelectables(n,t),t.node&&Pi.set(t.node,n)}catch{je(t.file)&&M(t.file,"parse-error",`Invalid Angular selector ${t.selector}.`)}let Rn="Check th\
e template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function Di(t,n,a=!1){let o=(0,ee.createCssSelectorFromNode)(
t),p=new Set,l=!1;return Li.match(o,(y,F)=>{F.kind==="directive"&&F.ownership==="angular"&&y.element&&y.element===o.element&&n?.declarations.get(F)?.some(S=>/^@angular\/(core|common|forms|router)$/.
test(S.module))&&(l=!0),(n?.declarations.has(F)||!F.node||a&&(F.inspection==="inside"||F.ownership!=="application"))&&p.add(F)}),{matches:p,angularElement:l}}let un=new Set,
Ni=new Set,tt=new Set,ln=new Map,Mn=new Map,On=new Set,jn=new Set,Ii=new Map;function Ie(t,n,a,o,p){M(t,"unresolved",o,n,a,"warning",p)}function Ae(t,n,a,o,p="",l=v,y=tt){
let F=new Set,S=new Set(Je(t)),T=!!t.fragments,h={...l,separateLiteralValues:l.separateLiteralValues||!!(t.dynamic&&t.fragments),emit:x=>{let P=x;if(T){let B=/Concrete value (.+?) in /.
exec(x.message)?.[1]??"",I=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(B);(x.rule==="parse-error"||x.rule==="literal-token"&&!I||x.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(x.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(x.source)))&&(P={...x,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+x.message})}if(t.fragments){let B=x.source.slice(
x.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(x.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(B))){let q=a.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(x.source)?.[0]||n,_=P.rule==="literal-token"?/Concrete value (.+?) in /.exec(P.message)?.[1]:void 0,
H=_?`${q}:(dynamic expression; fixed ${_})`:`${q}:(dynamic expression)`;P={...P,source:l===v?`${o.text.slice(o.offset).split(`
`)[0]} :: ${H}`:H}}}let A=`${P.file}:${P.line}:${P.column}:${P.rule}:${P.message}:${P.source}`;t.dynamic&&T&&P.rule==="unresolved"||F.has(A)||(F.add(A),l.emit(P))}};
for(let x of t.values)if(T=!!t.fragments&&!S.has(x),!(x===Ee||x===null||x===void 0||typeof x=="boolean")&&!(T&&typeof x=="string"&&jo.test(x))){if(Array.isArray(
x)){T=!1,Ae(li.get(x)??{values:x,dynamic:!1,fragments:t.fragments,completeValues:S.has(x)?x:void 0},n,a,o,p,h,y);continue}if(typeof x=="object"){T=!1;for(let[P,
A]of Object.entries(x)){if(n==="class"){ot(A)&&(0,ve.checkClasses)(P,o,h,y);continue}Ae(Wt(A),"style",P,o,"",h,y)}}else n==="class"?(0,ve.checkClasses)(String(x),
o,h,y):n==="css"?(0,ve.checkCSS)(String(x),o,h):(0,ve.checkStyle)(a.replace(/^--%NS%/,"--"),String(x)+p,o,h)}let w=n==="class"&&t.classDomain&&Eo(t.classDomain,
{utilities:l.utilities,resolveComputed:x=>j.computedCallBody(x),isTrustedInputRead:x=>j.trustedInputRead(x),intrinsicRegExpTestIntact:j.classGuardIntact()});t.dynamic&&
!w&&l.emit(Ye(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function Be(t){for(;e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t);)t=t.expression;return t}function Vi(t){let n=R.getNonNullableType(R.getTypeAtLocation(
t));function a(p,l=0){if(l>32)return!1;let y=T=>a(T,l+1);if(p.isUnion())return p.types.every(y);if(p.isIntersection())return p.types.some(y);if(p.flags&e.default.
TypeFlags.TypeParameter){let T=R.getBaseConstraintOfType(p);return!!T&&y(T)}let F=p.getSymbol();return F?.name==="Element"&&F.declarations?.some(T=>{let h=T.getSourceFile().
fileName;return e.default.isInterfaceDeclaration(T)&&K.default.basename(h)==="lib.dom.d.ts"&&le.some(w=>Y(w,h))})?!0:(F&&F.flags&(e.default.SymbolFlags.Class|e.default.
SymbolFlags.Interface)?R.getDeclaredTypeOfSymbol(F):p).getBaseTypes()?.some(y)??!1}let o=R.getPropertyOfType(n,"animate")?.declarations;return!!o?.length&&a(n)&&
o.every(p=>{let l=p.getSourceFile().fileName;return e.default.isMethodSignature(p)&&K.default.basename(l)==="lib.dom.d.ts"&&le.some(y=>Y(y,l))})}function _o(t,n){
s++;let a=new Map([["duration","animation-duration"],["delay","animation-delay"],["endDelay","animation-delay"],["easing","animation-timing-function"]]),o=!1;function p(L,k){
let O=a.get(L);if(O){o||=k.dynamic;for(let V of Je(k))V==null||L==="duration"&&V==="auto"||(typeof V=="number"&&L!=="easing"?(0,ve.checkStyle)(O,V+"ms",n,v):typeof V==
"string"?(0,ve.checkStyle)(O,V,n,v):o=!0)}}let l={values:[],dynamic:!0},y={definite:!1,value:l};function F(L){let k=L.filter(O=>O!==void 0);if(k.length)return{definite:k.
length===L.length&&k.every(O=>O.definite),value:Ge(k.map(O=>O.value))}}function S(L){for(;!e.default.isStatement(L);){if(e.default.isFunctionLike(L)||e.default.
isSourceFile(L))return;L=L.parent}return L}function T(L){return e.default.isBinaryExpression(L)&&(L.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken||
L.operatorToken.kind===e.default.SyntaxKind.BarBarToken||L.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken)}function h(L,k,O){let V=S(k),W=V&&
S(L)?.parent===V.parent&&(e.default.isBlock(V.parent)||e.default.isSourceFile(V.parent))?V.parent:void 0,N=new Map,E=new Set;function $(be,nt){return E.size>=128||
E.has(be)||j.exported(be)?!1:(E.add(be),j.references(be).every(He=>{let Le=j.accessUse(He);for(;!fe(Be(Le),R)&&(e.default.isConditionalExpression(Le.parent)&&Le.
parent.condition!==Le||T(Le.parent));)Le=j.accessUse(Le.parent);let it=S(Le),mt=!!V&&!!W&&it?.parent===W;if(mt&&it.pos>=V.end)return!0;let lt=Be(Le);if(j.written(
Le)){let bt=Le.parent,ii=fe(lt,R),oi=O?lt===He?"value":void 0:ii&&Be(ii.receiver)===He?ii.name:void 0;if(!nt||!mt||!e.default.isExpressionStatement(it)||!e.default.
isBinaryExpression(bt)||bt.operatorToken.kind!==e.default.SyntaxKind.EqualsToken||Be(it.expression)!==bt||oi===void 0)return!1;if(it===V)return bt.right.pos<=k.
pos&&k.end<=bt.right.end;let co=N.get(oi);return(!co||co.pos<bt.right.pos)&&N.set(oi,bt.right),!0}if(O)return!0;if(e.default.isPropertyAccessExpression(lt)||e.default.
isElementAccessExpression(lt))return!(e.default.isCallExpression(Le.parent)&&Le.parent.expression===Le);let Me=Le.parent;if(e.default.isSpreadAssignment(Me))return!0;
if(e.default.isVariableDeclaration(Me)&&e.default.isIdentifier(Me.name)&&Me.initializer===Le&&e.default.isVariableDeclarationList(Me.parent)&&Me.parent.flags&e.default.
NodeFlags.Const)return $(Me,nt&&Be(Le)===He);if(!e.default.isCallExpression(Me)||Me.arguments[1]!==Le)return!1;let lo=fe(Be(Me.expression),R);return lo?.name===
"animate"&&Vi(lo.receiver)}))}if(!$(L,!0))return;let ie=L.initializer&&Be(L.initializer);if(!(!O&&N.size&&(!ie||!e.default.isObjectLiteralExpression(ie)||ie.properties.
some(be=>e.default.isGetAccessorDeclaration(be)||e.default.isSetAccessorDeclaration(be)))))return N}let w=128,x=new Map,P=[],A=new Map;function B(L){let k=q(L);
return k.dynamic&&P.push(L),k}function I(L){let k=j.symbol(L);k&&k.flags&e.default.SymbolFlags.Alias&&(k=R.getAliasedSymbol(k));let O=k?.valueDeclaration;return O&&
e.default.isVariableDeclaration(O)&&e.default.isVariableDeclarationList(O.parent)?O:void 0}function q(L){return--w<0?l:j.evaluate(L,new Set,k=>{if(e.default.isConditionalExpression(
k))return ci(B(k.condition),()=>q(k.whenTrue),()=>q(k.whenFalse));if(e.default.isIdentifier(k)){let W=I(k)??j.symbol(k)?.valueDeclaration;if(!W)return k.text===
"undefined"?void 0:l;if(x.has(W))return Wt(x.get(W));let N=l;if(e.default.isVariableDeclaration(W))if(W.parent.flags&e.default.NodeFlags.Const)N=q(W.initializer);else{
let E=h(W,k,!0);E&&(N=q(E.get("value")??W.initializer))}return(N.dynamic||N.values.length>1)&&R.getTypeAtLocation(k).flags&e.default.TypeFlags.BooleanLike&&P.push(
W),N}if(e.default.isArrayLiteralExpression(k)||e.default.isObjectLiteralExpression(k)||e.default.isCallExpression(k))return l;let O=fe(k,R);if(!O)return;if(O.name===
void 0)return l;let V=_(O.receiver,O.name,!0,k);return V?V.definite?V.value:Ge([V.value,Wt(void 0)]):Wt(void 0)})}function _(L,k,O=!1,V=L){if(--w<0)return y;if(L=
Be(L),e.default.isIdentifier(L)){let W=I(L);if(W?.initializer&&!(R.getTypeAtLocation(L).flags&e.default.TypeFlags.NumberLike)){if(!(W.parent.flags&e.default.NodeFlags.
Const))return y;let N=Be(W.initializer);if(e.default.isIdentifier(N))return _(N,k,O,V);let E=h(W,V,!1);if(!E)return y;let $=E.get(k);return $?{definite:!0,value:q(
$)}:_(N,k,O,V)}}if(e.default.isConditionalExpression(L)||T(L)&&L.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken){let[W,N,E]=e.default.isConditionalExpression(
L)?[L.condition,L.whenTrue,L.whenFalse]:[L.left,L.right,void 0],$=P.length,ie=B(W),be=new Set(P.slice($)),nt=De(ie.values),He=[],Le=w;(ie.dynamic||nt.some(Boolean))&&
He.push(_(N,k,O,V));let it=w;(ie.dynamic||nt.some(Me=>!Me))&&He.push(E?_(E,k,O,V):void 0);let mt=Math.min(Le-it,it-w);for(let Me of be)A.set(Me,(A.get(Me)??0)+mt);
let lt=F(He);return lt||(P.length=$),lt}if(T(L)){let W=Be(L.left),N=e.default.isIdentifier(W)?I(W):void 0,E=N?.initializer&&N.parent.flags&e.default.NodeFlags.Const?
Be(N.initializer):W;if(e.default.isObjectLiteralExpression(E))return _(W,k,O,V)}if(e.default.isObjectLiteralExpression(L)){let W;for(let N=L.properties.length-1;N>=
0;N--){let E=L.properties[N],$;if(e.default.isSpreadAssignment(E))$=_(E.expression,k,!0,E.expression);else{let ie=e.default.isComputedPropertyName(E.name)?_e(E.
name.expression,R):ce(E.name);ie===void 0?$=y:ie===k&&($={definite:!0,value:q(e.default.isPropertyAssignment(E)?E.initializer:e.default.isShorthandPropertyAssignment(
E)?E.name:void 0)})}if($&&(W=W?{definite:$.definite,value:Ge([$.value,W.value])}:$,W.definite))break}return W}return O?y:k==="duration"?{definite:!0,value:q(L)}:
void 0}function H(L){if(!e.default.isIdentifier(L.name)||e.default.isParameter(L)&&L.questionToken)return!1;if(!R.isTypeAssignableTo(R.getUndefinedType(),R.getBooleanType()))
return!!(R.getTypeAtLocation(L.name).flags&e.default.TypeFlags.BooleanLike);if(!L.initializer)return L.type?.kind===e.default.SyntaxKind.BooleanKeyword;let k=Be(
L.initializer);return k.kind===e.default.SyntaxKind.TrueKeyword||k.kind===e.default.SyntaxKind.FalseKeyword||e.default.isPrefixUnaryExpression(k)&&k.operator===
e.default.SyntaxKind.ExclamationToken}function ne(L){w=128,P.length=0,A.clear();let k=_(t,L),O=new Set,V=new Set;for(let ie of P)O.has(ie)&&V.add(ie),O.add(ie);
if(w>=0&&(!k||!V.size))return k;let N=(w<0?[...new Set([...O,...A.keys()])].sort((ie,be)=>(A.get(be)??0)-(A.get(ie)??0)):[...V]).find(ie=>(e.default.isVariableDeclaration(
ie)||e.default.isParameter(ie))&&H(ie)&&!j.references(ie).some(be=>j.written(j.accessUse(be))));if(!N||x.size>=4)return y;x.set(N,!0);let E=ne(L);x.set(N,!1);let $=ne(
L);return x.delete(N),F([E,$])}for(let L of a.keys()){let k=ne(L);k&&p(L,k.value)}o&&C(Ye(n,"unresolved","warning","Cannot fully resolve Element.animate timing.\
 Known literal branches were inspected.","Check the timing against the active motion tokens and the reduced-motion preference."))}function Qe(t,n,a=0){if(!t||a>
40)return{values:[],dynamic:!0};let o=p=>Qe(p,n,a+1);switch(Oo.get(t.constructor)){case"ASTWithSource":return o(t.ast);case"PrefixNot":{let p=o(t.expression);return{
values:De(p.values).filter(l=>l!==Ee).map(l=>!l),dynamic:p.dynamic}}case"LiteralPrimitive":return{values:[t.value],dynamic:!1};case"LiteralArray":{let p=t.expressions.
map(o),l=p.flatMap(y=>y.values);return li.set(l,Ge(p)),{values:[l],dynamic:p.some(y=>y.dynamic),fragments:p.some(y=>y.fragments)}}case"LiteralMap":{let p={},l=!1,
y=!1;return t.keys.forEach((F,S)=>{let T=o(t.values[S]);p[F.key]=Ko(T),l||=T.dynamic,y||=!!T.fragments}),{values:[p],dynamic:l,fragments:y}}case"Conditional":return ci(
o(t.condition),()=>o(t.trueExp),()=>o(t.falseExp));case"Call":{let p=t.receiver;if(p instanceof ee.PropertyRead&&(p.receiver instanceof ee.ImplicitReceiver||p.receiver instanceof
ee.ThisReceiver)){let l=n.get(p.name);if(l&&e.default.isPropertyDeclaration(l.parent)&&!t.args.length)return j.computedMemberValue(l.parent);if(l&&e.default.isMethodDeclaration(
l.parent))return j.methodValue(l.parent,t.args.map(o))}return{values:[],dynamic:!0}}case"Binary":{let p=o(t.left);if(["||","??","&&"].includes(t.operation))return An(
p,()=>o(t.right),t.operation);let l=o(t.right);return t.operation==="+"?di(p,l):{values:[],dynamic:!0}}case"PropertyRead":if((t.receiver instanceof ee.ImplicitReceiver||
t.receiver instanceof ee.ThisReceiver)&&n.has(t.name)){let p=n.get(t.name);return e.default.isPropertyDeclaration(p.parent)?j.declarationValue(p.parent):j.evaluate(
p)}return{values:[],dynamic:!0};case"Interpolation":{let p=t.expressions.map(o);return{values:[...t.strings.filter(l=>l.trim()),...p.flatMap(l=>l.values)],dynamic:!0,
fragments:!0}}default:return{values:[],dynamic:!0}}}function $t(t,n,a=new Set){if(a.has(t))return;if(a.add(t),e.default.isStringLiteralLike(t))return t.text===n?
t:void 0;if(e.default.isArrayLiteralExpression(t))for(let l of t.elements){let y=$t(e.default.isSpreadElement(l)?l.expression:l,n,a);if(y)return y}if(e.default.
isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return $t(t.expression,n,a);let o=j.symbol(t);o&&o.flags&e.default.
SymbolFlags.Alias&&(o=R.getAliasedSymbol(o));let p=o?.valueDeclaration;if(p&&e.default.isVariableDeclaration(p)&&p.initializer)return $t(p.initializer,n,a)}function Ri(t){
let n=t.getText().slice(1,-1),a=[],o=0;for(;o<n.length;){let l=o;if(n[o]!=="\\"){a.push(l),o+=n[o]==="\r"&&n[o+1]===`
`?2:1;continue}o++;let y=n[o++];if(y===`
`||y==="\r"){y==="\r"&&n[o]===`
`&&o++;continue}if(y==="x")o+=2;else if(y==="u")if(n[o]==="{"){let F=n.indexOf("}",o),S=Number.parseInt(n.slice(o+1,F),16);o=F<0?n.length:F+1,S>65535&&a.push(l)}else
o+=4;a.push(l)}let p=t.getStart()+1;return l=>p+(a[l]??n.length)}function yt(t,n=new Set){if(n.has(t))return[];if(n=new Set(n).add(t),e.default.isArrayLiteralExpression(
t))return t.elements.flatMap(l=>yt(e.default.isSpreadElement(l)?l.expression:l,n));if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.
isSatisfiesExpression(t))return yt(t.expression,n);let a=j.symbol(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=R.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer)return yt(o.initializer,n);if(e.default.isBinaryExpression(t)&&t.operatorToken.kind===e.default.SyntaxKind.
PlusToken){let l=[...yt(t.left,n),...yt(t.right,n)];if(l.length&&l.every(y=>{if(y.fragments)return!1;try{return xt.default.parse(y.value),!0}catch{return!1}}))return l}
let p=j.evaluate(t);return xe(p).map(l=>({value:l,expression:t,fragments:p.fragments}))}let Mi=new Set,Bn=new Map;async function Wn(t){if(je(t))return!0;if(Bn.has(
t))return Bn.get(t);let a=await Z(t)!==void 0;return Bn.set(t,a),a&&un.add(t),a}function Yo(t,n){let a=t.node;if(!a)return t.kind==="component";let o=ct(a,R),p=o?
et(o.expression,j)?.get("inputs"):void 0;if(p&&xe(j.evaluate(p)).some(l=>l.split(":").at(-1)?.trim()===n))return!0;for(let l of a.members){if(e.default.isPropertyDeclaration(
l)&&["\u0275cmp","\u0275dir"].includes(ce(l.name)??"")&&l.type&&e.default.isTypeReferenceNode(l.type)){let y=l.type.typeArguments?.[3];if(y&&e.default.isTypeLiteralNode(
y)){for(let F of y.members)if(e.default.isPropertySignature(F)&&F.type&&(e.default.isLiteralTypeNode(F.type)&&e.default.isStringLiteral(F.type.literal)&&F.type.
literal.text===n||e.default.isTypeLiteralNode(F.type)&&F.type.members.some(S=>e.default.isPropertySignature(S)&&ce(S.name)==="alias"&&S.type&&e.default.isLiteralTypeNode(
S.type)&&e.default.isStringLiteral(S.type.literal)&&S.type.literal.text===n)))return!0}}for(let y of wt(l)){let F=e.default.isCallExpression(y.expression)?y.expression:
void 0;if(Ke(F?.expression??y.expression,a.getSourceFile(),R)!=="Input")continue;if(((F?j.evaluate(F.arguments[0]).values:[]).flatMap(h=>typeof h=="string"?[h]:
h&&typeof h=="object"&&!Array.isArray(h)&&typeof h.alias=="string"?[h.alias]:[])[0]??ce(l.name))===n)return!0}if(e.default.isPropertyDeclaration(l)&&l.initializer&&
e.default.isCallExpression(l.initializer)){let y=l.initializer.expression;if(Ke(y,a.getSourceFile(),R)==="input"||e.default.isPropertyAccessExpression(y)&&y.name.
text==="required"&&Ke(y.expression,a.getSourceFile(),R)==="input"){let S=l.initializer.arguments.at(-1);if(((S?j.evaluate(S).values.flatMap(h=>h&&typeof h=="obj\
ect"&&!Array.isArray(h)&&typeof h.alias=="string"?[h.alias]:[]):[])[0]??ce(l.name))===n)return!0}}}return!1}let Oi=new Map;function cn(t,n,a,o,p=new Map,l,y,F=tt,S,T=!1){
let h=(0,ee.parseTemplate)(a,Bt(u,t),{preserveWhitespaces:!1});if(s++,h.errors?.length){for(let A of h.errors)M(t,"parse-error",A.msg,n,y?y(A.span.start.offset):
o+A.span.start.offset);return}z?.template(h.nodes,Q(t,n,a,y??(A=>o+A),["Angular message"]),p,(A,B)=>(0,Pe.templateOpeningContext)(a.slice(A,B)),R,pi);let w=S?Oi.
get(S)??new Set:new Set;S&&Oi.set(S,w);let x=new Set;function P(A,B){if(!A||typeof A!="object"||x.has(A))return;x.add(A);let I=A.startSourceSpan,q=I?[...B,a.slice(
I.start.offset,I.end.offset)]:B,_=H=>{let ne=H.rule==="unapproved-component"?(0,Pe.withBaselineSubject)(H,"Angular declaration",H.message):H;v.emit(ne.severity===
"error"?(0,Pe.withBaselineContext)(ne,"Template",...q.map(Pe.templateOpeningContext)):ne)};if((A.name||A.tagName)&&A.attributes&&A.inputs){let H=A.name??"ng-tem\
plate",ne=A.name||A.tagName==="ng-template"?A.attributes:[],L=A.name||A.tagName==="ng-template"?A.inputs:[],k=E=>{let $=E.sourceSpan?.start?.offset??A.sourceSpan?.
start?.offset??0;return D(t,n,y?y($):o+$)},O=a.slice(A.startSourceSpan?.start?.offset??A.sourceSpan.start.offset,A.startSourceSpan?.end?.offset??A.sourceSpan.end.
offset),V={...v,emit:E=>_({...E,source:`${O} :: ${E.source}`})};for(let E of ne)E.name==="stroke-width"&&gs(A)||(E.name==="class"&&(0,ve.checkClasses)(E.value,k(
E),V,F),E.name==="style"&&(0,ve.checkCSS)(E.value,k(E),V),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(E.name)||
["width","height"].includes(E.name)&&rn.hasElement(H,[]))&&(0,ve.checkStyle)(E.name,E.value,k(E),V));let{matches:W,angularElement:N}=T?{matches:new Set,angularElement:!1}:
Di(A,l,!S);if(!T){for(let E of W){s++;let $=O;if(E.ownership==="application"&&E.inspection==="outside"){if(w.has(E))continue;w.add(E);let ie=Bt(u,E.file),be=E.usage===
"warning"?"warning":"error";_({...Ye(k(A),"unchecked-local-component",be,`Angular ${E.kind} ${E.name} in ${ie} matches ${E.selector}. Its declaration is outside\
 checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(ie)} or its directory to checks.source_roots to inspect the component body.`,$),component:{
name:E.name,declaration:ie,selector:E.selector,ownership:"application",inspection:"outside",usage:be}})}else if(E.usage==="error"){let ie=l?.declarations.get(E)??
[];if(E.ownership==="external"&&ie.some(Go))continue;let be=ie[0];_(Ye(k(A),"unapproved-component","error",`Unapproved Angular ${E.kind} ${E.name} (${be?.module??
"unknown module"}:${be?.export??E.name}) matches ${E.selector}.`,E.ownership==="external"&&be?"Approve the exported identity and module with a reason, or use a \
generated/local component.":Rn,a.slice(A.sourceSpan.start.offset,A.sourceSpan.end.offset)))}}!rn.hasElement(H,[])&&!["ng-template","ng-content"].includes(H)&&!N&&
![...W].some(E=>E.kind==="component")&&_(Ye(k(A),"unapproved-component","error",`Unknown custom element ${H}; its Angular identity cannot be approved.`,Rn,a.slice(
A.sourceSpan.start.offset,A.sourceSpan.end.offset)))}for(let E of L)if(E.type===3)Ae(Qe(E.value,p),"style",E.name,k(E),E.unit??"",V,F);else if(E.type===2){let $=Qe(
E.value,p);($.dynamic||$.values.some(ot))&&Ae({values:[E.name],dynamic:!1},"class","",k(E),"",V,F)}else E.name==="class"||E.name==="ngClass"?Ae(Qe(E.value,p),"c\
lass","",k(E),"",V,F):E.name==="style"||E.name==="ngStyle"?Ae(Qe(E.value,p),E.name==="ngStyle"?"style":"css","",k(E),"",V,F):(["width","height"].includes(E.name)&&
rn.hasElement(H,[])&&(E.type===1||E.type===0&&![...W].some($=>$.kind==="component"||Yo($,E.name)))||E.type===1&&["fill","stroke","opacity","font-size","stroke-w\
idth"].includes(E.name))&&Ae(Qe(E.value,p),"style",E.name,k(E),"",V,F)}for(let H of["children","branches","cases","nodes"])if(Array.isArray(A[H]))for(let ne of A[H])
P(ne,q);for(let H of["empty","placeholder","loading","error"])A[H]&&P(A[H],q)}for(let A of h.nodes)P(A,[])}async function Kn(t,n){let a=K.default.resolve(K.default.
dirname(t),n);if(Y(r,a)||K.default.relative(u,a).split(K.default.sep).some(p=>jt.has(p))){M(t,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await Z(a);if(o!==void 0)return un.add(a),{file:a,text:o}}function Un(t,n=new Set){if(!t)return"scoped";if(n.has(t))return"unknown";if(n=
new Set(n).add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return Un(t.expression,n);if(e.default.
isPropertyAccessExpression(t)&&Ke(t.expression,t.getSourceFile(),R)==="ViewEncapsulation"){if(t.name.text==="None")return"global";if(t.name.text==="Emulated")return"\
scoped";if(t.name.text==="ShadowDom")return"shadow"}if(e.default.isNumericLiteral(t))return t.text==="2"?"global":t.text==="3"?"shadow":t.text==="0"?"scoped":"u\
nknown";if(e.default.isIdentifier(t)){let a=R.getSymbolAtLocation(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=R.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer&&e.default.isVariableDeclarationList(o.parent)&&o.parent.flags&e.default.NodeFlags.Const)return Un(o.initializer,
n)}return"unknown"}function zn(t){let n=new Set;for(;!n.has(t);){if(n.add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t)){t=t.expression;continue}let a=e.default.isIdentifier(t)&&j.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&a.initializer){t=a.initializer;continue}break}return t}function Ve(t){let n=R.getTypeAtLocation(t);if((n.isUnion()?n.types:
[n]).some(l=>["setProperty","cssText"].some(y=>R.getPropertyOfType(l,y)?.declarations?.some(F=>{let S=F.getSourceFile().fileName;return K.default.basename(S)===
"lib.dom.d.ts"&&le.some(T=>Y(T,S))}))))return!0;let o=zn(t);if(o!==t)return Ve(o);let p=fe(t,R);return p?.name==="style"&&qe(p.receiver)}function qe(t){let n=R.
getTypeAtLocation(t);if((n.isUnion()?n.types:[n]).some(p=>R.getPropertyOfType(p,"setAttribute")?.declarations?.some(l=>{let y=l.getSourceFile().fileName;return K.default.
basename(y)==="lib.dom.d.ts"&&le.some(F=>Y(F,y))})))return!0;let o=zn(t);return o!==t&&qe(o)}function ut(t){let n=R.getTypeAtLocation(t);if(n.getSymbol()?.declarations?.
some(p=>p.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(R.typeToString(n)))return!0;let o=R.getSymbolAtLocation(
e.default.isPropertyAccessExpression(t)?t.name:t)?.valueDeclaration;if(o&&(e.default.isParameter(o)||e.default.isPropertyDeclaration(o))&&o.type&&e.default.isTypeReferenceNode(
o.type)&&e.default.isIdentifier(o.type.typeName)){let p=Uo(o.type.typeName,o.getSourceFile());return p?.module==="@angular/core"&&p.export==="Renderer2"}return!1}
function Ze(t,n){let a=R.getTypeAtLocation(t);if((a.isUnion()?a.types:[a]).some(l=>{let y=l.getSymbol();return!!y&&(!n||n.includes(y.name))&&!!y.declarations?.some(
F=>K.default.basename(F.getSourceFile().fileName)==="lib.dom.d.ts"&&le.some(S=>Y(S,F.getSourceFile().fileName)))}))return!0;let p=zn(t);return p!==t&&Ze(p,n)}function ji(t){
if(qe(t)||Ze(t,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=R.getTypeAtLocation(
t);return(n.isUnion()?n.types:[n]).some(o=>{let p=o.getSymbol()?.name;return!!p&&p.startsWith("CSS")&&Ze(t)})}function qn(t,n=new Set){if(n.has(t))return!1;for(n=
new Set(n).add(t);e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isNonNullExpression(t);)t=t.expression;let a=j.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&e.default.isVariableDeclarationList(a.parent)&&a.parent.flags&e.default.NodeFlags.Const&&a.initializer)return qn(a.initializer,
n);if(!e.default.isCallExpression(t))return!1;let o=fe(t.expression,R);if(!o||!Ze(o.receiver)||!o.name)return!1;let p=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!t.arguments[p]&&_e(t.arguments[p],R)==="style"}function dn(t){let n=j.
symbol(t);return n?.name==="Object"&&!!n.declarations?.some(a=>le.some(o=>Y(o,a.getSourceFile().fileName)))}function Ht(t){let n=fe(t.expression,R);if(n?.name!==
"assign"||!dn(n.receiver)||!j.nativeIntact("Object")||t.arguments.length<2||!Ve(t.arguments[0]))return;let a=[];for(let o of t.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(o))return;for(let p of o.properties){if(!e.default.isPropertyAssignment(p))return;let l=e.default.isComputedPropertyName(p.name)?_e(p.
name.expression,R):ce(p.name);if(l===void 0)return;a.push({name:l,value:p.initializer})}}return a}let At=!1,$e=!1,$n=new Set,Ft=new Map,pn=new Set,Bi=new Map,Gt=new Map,
Lt=new Map,fn=new Map,_t=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),Yt=(t,n)=>{if(!(!t||!n||t.length*
n.length>128))return[...new Map(t.flatMap(a=>n.map(o=>{let p=new Set([...a,...o]);return[[...p].sort().join(" "),p]}))).values()]},mn=t=>{if(t!==Ee){if(typeof t==
"string")return[new Set(t.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(t)){if(Et.has(t)){let n=t.map(mn);return n.every(a=>!!a)?n.flatMap(a=>a):
void 0}return t.reduce((n,a)=>Yt(n,mn(a)),[new Set])}return t&&typeof t=="object"?Object.entries(t).reduce((n,[a,o])=>{let p=Wt(o),l=De(p.values),y=[];return(p.
dynamic||l.some(F=>!ot(F)))&&y.push(new Set),(p.dynamic||l.some(ot))&&y.push(...mn(a)),Yt(n,y)},[new Set]):[new Set]}},Qt=(t,n)=>{for(let a of n.selectors)t.selectors.
add(a);for(let a of n.optional)t.optional.add(a);t.classesUnknown||=n.classesUnknown,t.idUnknown||=n.idUnknown,t.classAlternatives=Yt(t.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(t.keyAlternatives=[...new Set([...t.keyAlternatives??[],...n.keyAlternatives])])},Hn=(t,n,a,o=!1)=>{let p=l=>{t.selectors.add(l),t.optional.
add(l)};if(n.startsWith("class.")){(a.dynamic||a.values.some(ot))&&p("."+n.slice(6));let l=[];(a.dynamic||a.values.some(y=>!ot(y)))&&l.push(new Set),(a.dynamic||
a.values.some(ot))&&l.push(new Set(["."+n.slice(6)])),t.classAlternatives=Yt(t.classAlternatives,l)}else if(n==="class"||n==="ngClass"){let l=F=>{if(typeof F=="\
string")for(let S of F.split(/\s+/).filter(Boolean))p("."+S);else if(Array.isArray(F))for(let S of F)l(S);else if(F&&typeof F=="object")for(let[S,T]of Object.entries(
F))ot(T)&&l(S)};for(let F of Je(a))l(F);t.classesUnknown||=!!a.fragments||a.dynamic&&!o;let y=Je(a).map(mn);t.classAlternatives=Yt(t.classAlternatives,!a.dynamic&&
!a.fragments&&y.every(F=>!!F)?y.flatMap(F=>F):void 0)}else if(n==="id"){for(let l of Je(a))(typeof l=="string"||typeof l=="number")&&String(l)&&p("#"+l);t.idUnknown||=
a.dynamic||!!a.fragments}},gn=new Map,Wi=new Map,dt=t=>{let n=Wi.get(t);return n||Wi.set(t,n=_t()),n},Ki=[],Pt=new Map,Gn=new Map,hn=new Set,Ui=new Set,Zt=(t,n,a=!1)=>{
if($n.add(t),n||hn.add(t),n&&a){let o=fn.get(t)??new Set;o.add(n),fn.set(t,o)}},Dt=(t,n,a)=>t.set(n,t.has(n)?Ge([t.get(n),a]):a);v.customPropertyWrites=$n;let Jt=(t,n)=>{
t.dynamic&&(v.customPropertyWrites="unknown");for(let a of xe(t))a.startsWith("--")&&(Zt(a),n&&!n.fragments&&Ft.set(a,[...Ft.get(a)??[],...xe(n)]))},zi=t=>{t.dynamic&&
(v.customPropertyWrites="unknown");for(let n of xe(t))try{xt.default.parse(n).walkDecls(a=>{a.prop.startsWith("--")&&(Zt(a.prop),t.fragments||Ft.set(a.prop,[...Ft.
get(a.prop)??[],a.value]))})}catch{v.customPropertyWrites="unknown"}},pt=t=>{At=!0,zi(t)},qi=t=>{let n=t.parent;return!e.default.isVariableDeclaration(n)||!e.default.
isIdentifier(n.name)||j.exported(n)||n.initializer!==t||!e.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&e.default.NodeFlags.Const)?!1:j.references(
n).every(a=>{let o=a.parent;return(e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o))&&o.expression===a||e.default.isCallExpression(
o)&&o.arguments[0]===a&&!!Ht(o)})},_n=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),$i=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[t]of c){let a=function(o){
if(e.default.isTypeNode(o))return;let p=fe(o,R);if(p&&qn(p.receiver)&&j.written(o)&&($e=!0,Ro(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(p.name??"")?pt(gi(o.parent)):v.customPropertyWrites="unknown"),p&&ji(p.receiver)){if(R.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.
Unknown)&&($e=!0,v.customPropertyWrites="unknown"),j.written(o)){let S=Ve(p.receiver)&&p.name!==void 0,T=qe(p.receiver)&&p.name==="style";!S&&!T&&($e=!0),Ze(p.receiver,
["Attr"])&&($e=!0,qn(p.receiver)||(v.customPropertyWrites="unknown"))}let y=e.default.isCallExpression(o.parent)&&o.parent.expression===o,F=R.getTypeAtLocation(
o);F.getCallSignatures().length&&!_n.has(p.name??"")&&!$i.has(p.name??"")&&($e=!0,Ze(p.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(v.customPropertyWrites="unknown")),!y&&F.getCallSignatures().length&&$i.has(p.name??"")&&(v.customPropertyWrites=
"unknown")}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.isCallExpression(o)||e.default.isNewExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&ji(o)){let y=o;for(;(e.default.isParenthesizedExpression(y.parent)||e.default.isAsExpression(y.
parent)||e.default.isNonNullExpression(y.parent))&&y.parent.expression===y;)y=y.parent;let F=y.parent,S=(e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F))&&F.expression===y,T=e.default.isCallExpression(F)&&F.arguments.includes(y)&&(()=>{let w=fe(F.expression,R),x=j.symbol(F.expression);return w&&_n.has(w.name??
"")&&Ze(w.receiver)||!!x&&_n.has(x.name)&&!!x.declarations?.some(P=>K.default.basename(P.getSourceFile().fileName)==="lib.dom.d.ts")})(),h=e.default.isCallExpression(
F)&&F.arguments[0]===y&&Ve(y)&&!!Ht(F);!S&&!T&&!h&&!qi(y)&&($e=!0,v.customPropertyWrites="unknown")}if(p){let y=!!(R.getTypeAtLocation(p.receiver).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)),F=p.name,S=Ve(p.receiver),T=ut(p.receiver),h=qe(p.receiver);if(F&&(["setProperty","removeProperty"].includes(F)&&(S||
y)||["setStyle","removeStyle"].includes(F)&&(T||y)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(F)&&(h||T||y))&&!(e.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(v.customPropertyWrites="\
unknown"),S&&F===void 0&&(v.customPropertyWrites="unknown"),S){let x=p.receiver.parent;(!(e.default.isPropertyAccessExpression(x)||e.default.isElementAccessExpression(
x))||x.expression!==p.receiver)&&(v.customPropertyWrites="unknown")}}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Ve(o)){let y=o;for(;(e.default.isParenthesizedExpression(y.parent)||e.default.isAsExpression(y.
parent)||e.default.isNonNullExpression(y.parent))&&y.parent.expression===y;)y=y.parent;let F=y.parent;!((e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F))&&F.expression===y)&&!(e.default.isCallExpression(F)&&F.arguments[0]===y&&Ht(F))&&!qi(y)&&(v.customPropertyWrites="unknown")}if(e.default.isCallExpression(o)){
let y=fe(o.expression,R);if(y){let F=y.name,S=y.receiver;Ze(S)&&R.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&($e=!0,v.customPropertyWrites=
"unknown");let T=!!(R.getTypeAtLocation(S).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown));if(F&&["setProperty","removeProperty"].includes(F)&&(Ve(
S)||T)&&Jt(j.evaluate(o.arguments[0]),F==="setProperty"&&Ve(S)?j.evaluate(o.arguments[1]):void 0),F&&["setStyle","removeStyle"].includes(F)&&(ut(S)||T)&&Jt(j.evaluate(
o.arguments[1]),F==="setStyle"&&ut(S)?j.evaluate(o.arguments[2]):void 0),F&&["setAttribute","removeAttribute"].includes(F)&&(qe(S)||ut(S)||T)){let h=j.evaluate(
o.arguments[ut(S)?1:0]);h.dynamic?v.customPropertyWrites="unknown":xe(h).includes("style")&&(F==="removeAttribute"?At=!0:qe(S)||ut(S)?pt(j.evaluate(o.arguments[ut(
S)?2:1])):v.customPropertyWrites="unknown")}if(F&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(F)&&(qe(S)||T)){let h=j.evaluate(o.arguments[F===
"toggleAttribute"?0:1]);h.dynamic?v.customPropertyWrites="unknown":xe(h).includes("style")&&(F==="setAttributeNS"?qe(S)?pt(j.evaluate(o.arguments[2])):v.customPropertyWrites=
"unknown":At=!0)}if(F&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(F)&&(qe(S)||T)&&(F==="removeAttributeNode"?At=!0:v.customPropertyWrites=
"unknown"),F&&["insertRule","replaceSync","replace"].includes(F)&&Ze(S)&&($e=!0,v.customPropertyWrites="unknown",zi(j.evaluate(o.arguments[0]))),F&&Ze(S,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(F)&&($e=!0,F.startsWith("remove")?At=!0:v.customPropertyWrites="unk\
nown"),F==="assign"&&dn(S)&&o.arguments[0]&&Ze(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&($e=!0,v.customPropertyWrites="unknown"),
F==="assign"&&dn(S)&&o.arguments[0]&&qe(o.arguments[0])){j.nativeIntact("Object")||(v.customPropertyWrites="unknown");for(let h of o.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(h)){v.customPropertyWrites="unknown";continue}for(let w of h.properties){if(!e.default.isPropertyAssignment(w)){v.customPropertyWrites=
"unknown";continue}let x=e.default.isComputedPropertyName(w.name)?_e(w.name.expression,R):ce(w.name);x===void 0?v.customPropertyWrites="unknown":x==="style"&&pt(
j.evaluate(w.initializer))}}}if(F==="assign"&&dn(S)&&o.arguments[0]&&Ve(o.arguments[0])){let h=Ht(o);if(!h)v.customPropertyWrites="unknown";else for(let w of h)
if(w.name==="cssText")pt(j.evaluate(w.value));else if(w.name.startsWith("--")){Zt(w.name);let x=j.evaluate(w.value);x.fragments||Ft.set(w.name,[...Ft.get(w.name)??
[],...xe(x)])}}}}e.default.isDeleteExpression(o)&&e.default.isElementAccessExpression(o.expression)&&Ve(o.expression.expression)&&Jt(j.evaluate(o.expression.argumentExpression));
let l=hi(o);if(l){let y=l.target,F=l.value,S=fe(y,R);S&&Ve(S.receiver)&&S.name?.startsWith("--")&&Jt({values:[S.name],dynamic:!1},F()),S?.name==="style"&&qe(S.receiver)&&
pt(F()),S?.name==="cssText"&&Ve(S.receiver)&&pt(F()),e.default.isPropertyAccessExpression(y)&&y.name.text==="cssText"&&(Ve(y.expression)||R.getTypeAtLocation(y.
expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&pt(F()),e.default.isElementAccessExpression(y)&&Ve(y.expression)&&Jt(j.evaluate(y.argumentExpression))}
e.default.forEachChild(o,a)};var Zo=a;if(!t.endsWith(".ts"))continue;let n=we.getSourceFile(t);n&&a(n)}let Hi=new Set,Xt=!1;function en(t,n=new Map,a,o=!1){let p=(0,ee.parseTemplate)(
t,"custom-property-write-coverage");for(let h of p.styles)Hi.add(h);if((p.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(t))&&(Xt=!0),p.errors?.length){v.
customPropertyWrites="unknown";return}let l=new Set,y=a&&ct(a,R),F=y&&et(y.expression,j),S=a?Ai(a,F):void 0;!o&&S?.incompleteModule&&($e=!0,v.customPropertyWrites=
"unknown");function T(h,w=[],x=!1){if(!h||typeof h!="object"||l.has(h))return;l.add(h);let P=_t(),A=new Map,B=!1,I=!1,q=!1,_=!1,H=typeof h.name=="string"&&h.name!==
"ng-container"&&h.name!=="ng-template",ne=new Set;typeof h.name=="string"&&ne.add(h.name);let L=(N,E)=>{Zt(N,a,o),Dt(A,N,E)},k=N=>{(N.dynamic||N.values.some(E=>typeof E!=
"string"))&&(B=!0,v.customPropertyWrites="unknown");for(let E of xe(N))try{xt.default.parse(E).walkDecls($=>{$.prop.startsWith("--")&&L($.prop,{values:[$.value],
dynamic:!1})})}catch{B=!0,v.customPropertyWrites="unknown"}};for(let N of H?h.attributes??[]:[]){if(N.name==="style"&&k({values:[N.value],dynamic:!1}),N.name===
"class")for(let E of N.value.split(/\s+/).filter(Boolean))ne.add("."+E);N.name==="id"&&ne.add("#"+N.value)}for(let N of H?h.inputs??[]:[]){if(N.type===2?Hn(P,"c\
lass."+N.name,Qe(N.value,n)):["class","ngClass","id"].includes(N.name)&&Hn(P,N.name,Qe(N.value,n),Oo.get((N.value.ast??N.value).constructor)==="LiteralMap"),N.type===
3&&N.name.startsWith("--")){let E=Qe(N.value,n);L(N.name.replace(/^--%NS%/,"--"),{...E,values:E.values.map($=>typeof $=="number"&&N.unit?`${$}${N.unit}`:$)})}else if(N.
name==="style")B=!0,v.customPropertyWrites="unknown",k(Qe(N.value,n));else if(N.name==="ngStyle"){B=!0,v.customPropertyWrites="unknown";let E=Qe(N.value,n);(E.dynamic||
!E.values.length||E.values.some($=>!$||typeof $!="object"||Array.isArray($)))&&(B=!0,v.customPropertyWrites="unknown");for(let $ of E.values)if($&&typeof $=="ob\
ject"&&!Array.isArray($))for(let[ie,be]of Object.entries($))ie.startsWith("--")&&L(ie,Wt(be))}(N.name==="class"||N.name==="ngClass"||N.type===2)&&(q=!0),N.name===
"id"&&(_=!0),I=q||_}let O={selectors:ne,values:A,uncertainStyles:B,uncertainClasses:I,unknownClassNames:q,unknownId:_,ancestors:w,bindings:P,hostDetached:x};if(a){
if(o){Qt(dt(a),P);let N=Lt.get(a)??new Map;for(let[E,$]of A)Dt(N,E,$);Lt.set(a,N)}else if(H){let N=Gt.get(a)??[];N.push(O),Gt.set(a,N)}}if(!o&&a&&h.attributes&&
h.inputs){let N=[...Di(h,S).matches];N.some($=>$.ownership==="application"&&$.inspection==="outside")&&($e=!0,v.customPropertyWrites="unknown",O.uncertainStyles=
O.uncertainClasses=O.unknownClassNames=O.unknownId=!0);let E=N.filter($=>$.node&&S?.declarations.has($)&&!($.ownership==="application"&&$.inspection==="outside"));
H&&E.length&&Ki.push({owner:a,subject:O,matches:E,values:A,selectors:ne,state:P})}let V=h.tagName==="ng-template"?[]:H?[...w,O]:w,W=x||h.tagName==="ng-template";
for(let N of["children","branches","cases","nodes"])if(Array.isArray(h[N]))for(let E of h[N])T(E,V,W);for(let N of["empty","placeholder","loading","error"])h[N]&&
T(h[N],V,W)}for(let h of p.nodes)T(h)}let Yn=new Map,Gi=new Set,yn=new Set,Qo=(t,n)=>{try{(n?ui.default.parse(t):xt.default.parse(t)).walkAtRules("property",a=>{
yn.add(a.params.trim())})}catch{}},Fn=!1,_i=(t,n=!1,a=!1)=>{if(a&&Gi.add(t),Yn.has(t))return;let o=[];try{let p=n?ui.default.parse(t):xt.default.parse(t);n&&p.walkAtRules(
l=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(l.name)&&(Fn=!0)}),p.walkDecls(l=>{if(!l.prop.startsWith("--"))return;/\$|#\{/.
test(l.prop)&&(Fn=!0);let y=l.parent?.type==="rule"?l.parent.selector:void 0,F=!0;for(let T=l.parent?.parent;T&&T.type!=="root";T=T.parent)(T.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(T.name))&&(F=!1);let S=F?y?.split(",").map(T=>T.trim()).filter(T=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(T)&&!!T)??[]:[];S.length||o.push({name:l.prop});
for(let T of S)o.push({name:l.prop,value:l.value,selector:T})}),p.walkAtRules("property",l=>{o.push({name:l.params.trim()}),yn.add(l.params.trim())})}catch{Fn=!0}
Yn.set(t,o)},bn=new Set,Nt=new Set,It=new Set,tn=new Set;for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=we.getSourceFile(t);if(a)for(let o of Kt(a)){let p=ct(
o,R);if(!p)continue;pn.add(o);let l=(w,x)=>{Zt(w,o,!0);let P=Lt.get(o)??new Map;Dt(P,w,x),Lt.set(o,P)};for(let w of o.members)for(let x of wt(w)){if(!e.default.
isCallExpression(x.expression))continue;let P=Ke(x.expression.expression,a,R);if(P!=="HostBinding"){if(!P&&R.getTypeAtLocation(x.expression.expression).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)){v.customPropertyWrites="unknown";let H=dt(o);H.classesUnknown=H.idUnknown=!0}continue}let A=yi(x.expression,w);if(A.
dynamic){v.customPropertyWrites="unknown";let H=dt(o);H.classesUnknown=H.idUnknown=!0}let B=e.default.isPropertyDeclaration(w)?j.declarationValue(w):{values:[],
dynamic:!0},I=[...new Set(xe(A))],q=dt(o),_=[];for(let H of I){let ne=H,L=I.length>1?_t():q;if(Hn(L,ne,B),_.push(L),ne.startsWith("style.--")){let[k,O]=ne.slice(
6).split(".");l(k,{...B,dynamic:B.dynamic||A.dynamic||I.length>1,values:B.values.map(V=>typeof V=="number"&&O?`${V}${O}`:V)})}else if(ne==="style"){v.customPropertyWrites=
"unknown";for(let k of xe(B))try{xt.default.parse(k).walkDecls(O=>{O.prop.startsWith("--")&&l(O.prop,{values:[O.value],dynamic:!1})})}catch{v.customPropertyWrites=
"unknown"}}}I.length>1&&_.some(H=>H.selectors.size||H.classesUnknown||H.idUnknown)&&(q.keyAlternatives??=[]).push(_)}let y=et(p.expression,j);if(!y){v.customPropertyWrites=
"unknown";continue}let F=new Map;for(let w of o.members){let x=ce(w.name);x&&e.default.isPropertyDeclaration(w)&&w.initializer?F.set(x,w.initializer):x&&e.default.
isMethodDeclaration(w)&&e.default.isIdentifier(w.name)&&F.set(x,w.name)}let S=y.get("template");if(S){let w=j.evaluate(S);w.dynamic&&(v.customPropertyWrites="un\
known");for(let x of xe(w))en(x,F,o)}let T=y.get("templateUrl");if(T){let w=j.evaluate(T);w.dynamic&&(v.customPropertyWrites="unknown");for(let x of xe(w)){let P=await Kn(
t,x);P?(Ui.add(P.file),en(P.text,F,o)):v.customPropertyWrites="unknown"}}let h=y.get("host");if(h){let w=j.evaluate(h);if(w.dynamic){v.customPropertyWrites="unk\
nown";let x=dt(o);x.classesUnknown=x.idUnknown=!0}for(let x of w.values)if(x&&typeof x=="object"&&!Array.isArray(x))for(let[P,A]of Object.entries(x)){if((P==="c\
lass"||P==="id")&&typeof A!="string"){let B=dt(o);P==="class"?B.classesUnknown=!0:B.idUnknown=!0}if((P==="class"||P==="id")&&typeof A=="string"){let B=gn.get(o)??
new Set;if(P==="class")for(let I of A.split(/\s+/).filter(Boolean))B.add("."+I);else A&&B.add("#"+A);gn.set(o,B)}P==="style"&&en(`<div style="${String(A).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,F,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(P)&&typeof A=="string"&&en(`<div ${P}="${A.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,F,o,!0)}}}}for(let[t,n]of c)t.endsWith(".html")&&!Ui.has(t)&&en(n);for(let t of Ki){let n=new Map;for(let o of t.
matches)for(let p of gn.get(o.node)??[])t.selectors.add(p);for(let o of t.matches)if(o.kind==="directive")for(let[p,l]of Lt.get(o.node)??[])Dt(n,p,{...l,dynamic:!0,
classDomain:void 0});let a=_t();Qt(a,t.state);for(let o of t.matches)Qt(a,dt(o.node));Object.assign(t.state,a);for(let o of t.matches){let p=new Map;for(let[y,F]of t.
values)Dt(p,y,{...F,dynamic:!0,classDomain:void 0});for(let[y,F]of n)Dt(p,y,F);let l=Pt.get(o.node)??[];l.push({id:{},values:p,selectors:new Set(t.selectors),state:a,
parent:t.owner,subject:t.subject}),Pt.set(o.node,l)}n.size&&Gn.set(t.values,n)}if(At)for(let t of $n)hn.add(t);let Yi=t=>!!t&&!t.dynamic&&t.values.length>0&&De(
t.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),Vt=t=>Je(
t).filter(n=>typeof n=="string"||typeof n=="number").map(String),nn=t=>t?De(t.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!t.
fragments||Vt(t).includes(n)||!jo.test(n)):[];for(let t of pn){let n=[],a={selectors:[":host"],host:!0};for(let[l,y]of Lt.get(t)??[])n.push({name:l,selector:":h\
ost",origin:a,values:nn(y),fragments:y.fragments,wholeValues:Vt(y),complete:!$e&&Yi(y)&&!(Pt.get(t)??[]).some(F=>F.values.has(l))&&!hn.has(l)&&[...fn.get(l)??[]].
every(F=>F===t)});let o=Gt.get(t)??[],p=new Set(o.flatMap(l=>[...l.selectors]));for(let l of p){let y=o.filter(S=>S.selectors.has(l)||S.uncertainClasses&&(l.startsWith(
".")||l.startsWith("#"))),F=new Set(y.flatMap(S=>[...S.values.keys()]));for(let S of F){let T=!$e&&y.length>0&&y.every(h=>!h.uncertainStyles&&!h.uncertainClasses&&
Yi(h.values.get(S)))&&!hn.has(S)&&!fn.get(S)?.size;for(let h of y){let w=h.values.get(S);n.push({name:S,selector:l,values:nn(w),complete:T,fragments:w?.fragments,
wholeValues:w?Vt(w):[],subjectSelectors:[...h.selectors],partialSubject:!0,subjectClassesUnknown:h.unknownClassNames,subjectIdUnknown:h.unknownId,subjectId:h.values,
origin:{subjectId:h.values,selectors:[...h.selectors]}})}}}for(let l of o)for(let y of l.ancestors)for(let[F,S]of[...y.values,...Gn.get(y.values)??[]])for(let T of l.
selectors)n.push({name:F,selector:T,values:nn(S),fragments:S.fragments,wholeValues:Vt(S),complete:!1,subjectSelectors:[...l.selectors],partialSubject:!0,subjectClassesUnknown:l.
unknownClassNames,subjectIdUnknown:l.unknownId,subjectId:l.values,inherited:!0,origin:{subjectId:y.values,selectors:[...y.selectors]}});for(let l of o)for(let[y,
F]of Gn.get(l.values)??[])for(let S of l.selectors)n.push({name:y,selector:S,values:nn(F),fragments:F.fragments,wholeValues:Vt(F),complete:!1,subjectSelectors:[
...l.selectors],subjectId:l.values,origin:{subjectId:l.values,selectors:[...l.selectors]}});Bi.set(t,n)}for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=we.
getSourceFile(t);if(a)for(let o of Kt(a)){let p=ct(o,R);if(p?.kind!=="component")continue;let l=et(p.expression,j),y=Un(l?.get("encapsulation"));(y==="scoped"||
y==="shadow")&&bn.add(o),y!=="unknown"&&Nt.add(o),y==="shadow"&&It.add(o),y==="unknown"&&tn.add(o),y==="unknown"&&Ie(t,n,l.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let F=new Set;ln.set(o,F);let S=[];Mn.set(o,S);let T=(w,x=!1)=>{S.push(
{css:w,scss:x}),Qo(w,x),y==="global"&&_i(w,x,!0);for(let P of(0,ve.collectLocalClasses)(w,x))F.add(P),y==="global"&&tt.add(P)},h=l?.get("styles");if(ue&&h&&j.evaluate(
h).dynamic&&(Xt=!0),h)for(let w of yt(h))!Y(r,w.expression.getSourceFile().fileName)&&await Wn(w.expression.getSourceFile().fileName)&&T(w.value);for(let w of["\
styleUrl","styleUrls"]){let x=l?.get(w);if(x){ue&&j.evaluate(x).dynamic&&(Xt=!0);for(let P of xe(j.evaluate(x))){let A=await Kn(t,P);if(!A){Xt=!0;continue}Ii.set(
A.file,A.text),(y==="global"?jn:On).add(A.file),T(A.text,A.file.endsWith(".scss"))}}}}}for(let[t,n]of c)if(/\.(css|scss)$/.test(t)&&(!On.has(t)||jn.has(t))){_i(
n,t.endsWith(".scss"));for(let a of(0,ve.collectLocalClasses)(n,t.endsWith(".scss")))tt.add(a)}for(let t of jn)for(let n of(0,ve.collectLocalClasses)(Ii.get(t),
t.endsWith(".scss")))tt.add(n);for(let t of ln.values())for(let n of tt)t.add(n);let vn=ue&&K.default.resolve(u,ue.sourceRoot),Qn=ue&&vn!==void 0?Co(ue,new Map(
[...c].filter(([t])=>/\.(css|scss)$/.test(t)).map(([t,n])=>[Bt(u,t),n])),[...Hi,...[...Mn.values()].flatMap(t=>t.map(n=>n.css))],v.customPropertyWrites,yn,!Xt&&
i.source_roots.some(t=>Y(K.default.resolve(u,t),vn))):void 0,Qi=new Map,Zi=new Map,Ji=(t,n)=>{if(!t.parent)return!0;if(!(t.subject?.hostDetached||tn.has(t.parent)))
return It.has(t.parent)?n:(n?Zi:Qi).get(t.parent)};for(let t of[!1,!0]){let n=t?Zi:Qi,a=!0;for(;a;){a=!1;for(let o of pn){if(n.has(o))continue;let p=(Pt.get(o)??
[]).map(y=>Ji(y,t)),l=p.every(y=>y===!0)?!0:p.every(y=>y===!1)?!1:void 0;l!==void 0&&(n.set(o,l),a=!0)}}}let Xi=new Set,eo=new WeakMap,Sn=(t,n,a)=>{if(n.keyAlternatives?.
length){let S=eo.get(n.selectors);if(S)return S.flatMap(h=>Sn(t,h,a));let T=[{...n,keyAlternatives:void 0}];for(let h of n.keyAlternatives){let w=[],x=!1;for(let P of T)
for(let A of h){if(w.length>=128){x=!0;continue}let B=_t();Qt(B,P),Qt(B,A),B.keyBranch={},w.push(B)}if(T=w,x&&(v.customPropertyWrites="unknown",!Xi.has(a))){let P=a.
getSourceFile();Ie(P.fileName,P.text,a.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
Xi.add(a)}}return eo.set(n.selectors,T),T.flatMap(h=>Sn(t,h,a))}let o=[...t],p=new Set([...o,...n.selectors]),l=o.filter(S=>S.startsWith(".")),y=n.classAlternatives?.
map(S=>({classes:new Set([...S,...l]),identity:S})),F=[...p].filter(S=>S.startsWith("#"));return(y?.length?y:[void 0]).flatMap(S=>(F.length>1?F:[void 0]).map(T=>{
let h=[...p].filter(x=>(!S||!x.startsWith(".")||S.classes.has(x))&&(!T||!x.startsWith("#")||x===T)),w=new Set([...n.optional].filter(x=>h.includes(x)));if([...w].
some(x=>x.startsWith(".")))for(let x of h)x.startsWith(".")&&w.add(x);if([...w].some(x=>x.startsWith("#")))for(let x of h)x.startsWith("#")&&w.add(x);return{selectors:h,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...w],classBranch:S?.identity,idBranch:T,keyBranch:n.keyBranch}}))},
Rt=new Map;function to(t,n=[]){let a=Rt.get(t);if(a)return a;let o=new Set(gn.get(t)),p=Pt.get(t),l=(Pi.get(t)??[new ee.CssSelector]).map(T=>{let h=new Set;T.element&&
h.add(T.element);for(let w of T.classNames)h.add("."+w);for(let w=0;w<T.attrs.length;w+=2)T.attrs[w]==="id"&&T.attrs[w+1]&&h.add("#"+T.attrs[w+1]);return{id:{owner:t,
selector:T},values:new Map,selectors:h,state:dt(t)}}),y=128,S=(p?.length?p.every(T=>T.parent===t)?[...l,...p]:p:l).flatMap(T=>{let h=Sn([...o,...T.selectors],T.
state,t),w=Math.min(32,Math.floor(y/h.length)),x=T.parent&&T.subject&&n.length<8&&![...n,t].includes(T.parent),P=x?to(T.parent,[...n,t]):[],A=P.filter(I=>I.depth<
8).slice(0,w),B=!!T.parent&&(!x||A.length<P.length);return y=Math.max(0,y-A.length*h.length),(A.length?A:[void 0]).flatMap(I=>h.map(q=>{let _=I||h.length>1?{application:T.
id,parent:I?.id,variant:q}:T.id,H=ne=>T.subject?.hostDetached||T.parent&&tn.has(T.parent)?void 0:T.parent&&It.has(T.parent)?ne:I?ne?I.facts.sharedStyles:I.facts.
documentStyles:Ji(T,ne);return{id:_,owner:t,depth:I?I.depth+1:0,values:T.values,facts:{...q,applicationId:_,host:!0,selectors:[":host",...q.selectors],documentStyles:H(
!1),sharedStyles:H(!0),untrackedSupply:B||!T.subject?.hostDetached&&I?.facts.untrackedSupply},parent:I&&T.subject?{context:I,subject:T.subject}:void 0}}))});return Rt.
set(t,S),S}for(let t of pn)to(t);let no=(t,n)=>{let a=t.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(a.filter(o=>o.startsWith("#"))).size<=1&&a.length>0&&
a.every(o=>n.selectors.includes(o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},io=new Map;function Zn(t){let n=io.get(t);
if(n)return n;let a=new Map;for(let o of Gt.get(t.owner)??[]){let p=Sn(o.selectors,o.bindings,t.owner);a.set(o.values,p.map(l=>({...l,applicationId:t.id,hostDetached:o.
hostDetached,documentStyles:o.hostDetached||tn.has(t.owner)?void 0:It.has(t.owner)?!1:t.facts.documentStyles,sharedStyles:o.hostDetached||tn.has(t.owner)?void 0:
It.has(t.owner)?!0:t.facts.sharedStyles,subjectId:p.length>1?{node:o.values,variant:l}:o.values})))}for(let o of Gt.get(t.owner)??[]){let p=o.ancestors.flatMap(
l=>a.get(l.values)??[]);for(let l of a.get(o.values)??[])l.nativeAncestors=p}return io.set(t,a),a}let oo=new Map,so=t=>{if(!t.parent)return[];let{context:n,subject:a}=t.
parent;return(Zn(n).get(a.values)??[]).filter(o=>o.keyBranch===t.facts.keyBranch&&(!o.classBranch||!t.facts.classBranch||o.classBranch===t.facts.classBranch)&&(!o.
idBranch||!t.facts.idBranch||o.idBranch===t.facts.idBranch))},Jn=t=>{let n=oo.get(t);return n||(n=xn("",t.owner,bn.has(t.owner),[t]),oo.set(t,n)),n},Xn=new Map,
ao=new Map,ro=new Map;for(let t of Rt.values())for(let n of t)if(n.parent){let{context:a}=n.parent,o;if(n.facts.supply=p=>(o||(o=so(n).map(y=>(0,ve.customPropertyResolver)(
Jn(a),y,"incoming"))),{complete:!1,candidates:o.map(y=>y(p)).flatMap(y=>y.candidates)}),Nt.has(n.owner))for(let p of so(n)){if(p.sharedStyles!==!0)continue;let l=Xn.
get(p)??[];l.push(n),Xn.set(p,l),p.sameHost=y=>({complete:!1,candidates:l.flatMap(F=>{let S=ao.get(F);return S||(S=(0,ve.customPropertyResolver)(Jn(F),F.facts,"\
own"),ao.set(F,S)),S(y).candidates})})}}for(let[t,n]of Pt)if(Nt.has(t)){for(let a of n)if(a.parent&&a.subject)for(let o of Rt.get(a.parent)??[])for(let p of Zn(
o).get(a.subject.values)??[])Xn.get(p)?.some(l=>l.owner===t)||(p.untrackedSupply=!0)}function xn(t,n,a=!1,o){let p=[...Yn].filter(([I])=>I!==t).flatMap(([I,q])=>q.
map(_=>({..._,shared:Gi.has(I)}))),l=new Set(p.map(I=>I.name)),y=Fn||v.customPropertyWrites==="unknown"?"unknown":new Set([...v.customPropertyWrites??[],...l]),
F=[],S=[],T=[],h=new Set,w=new Map,x=!n||!a&&Nt.has(n),P=o??(n&&!x?Rt.get(n)??[]:[...Rt.values()].flat()),A=(I,q)=>!!n&&q.owner===n||(n?I.sharedStyles:I.documentStyles)===
!0;for(let I of P){let q=I.id,_=I.facts,H=Zn(I),ne=A(_,I);if(!ne&&![...H.values()].some(k=>k.some(O=>A(O,I))))continue;S.push(_),ne&&(!n||I.owner===n)&&h.add(_);
let L=a?{applicationId:q,host:!0,selectors:[":host"]}:_;for(let k of Bi.get(I.owner)??[]){let O=k.subjectId?H.get(k.subjectId)??[void 0]:[void 0];for(let V of O){
if(V?!A(V,I):!ne)continue;let W=k.origin?.host?[L]:k.origin?.subjectId===k.subjectId&&V?[V]:k.origin?.subjectId?H.get(k.origin.subjectId)??[k.origin]:[k.origin];
for(let N of W)F.push({...k,applicationId:q,subjectId:V?.subjectId??k.subjectId,subjectSelectors:V?.selectors??k.subjectSelectors,subjectClassesUnknown:V?.subjectClassesUnknown??
k.subjectClassesUnknown,subjectIdUnknown:V?.subjectIdUnknown??k.subjectIdUnknown,subjectOptionalSelectors:V?.subjectOptionalSelectors??k.subjectOptionalSelectors,
complete:k.complete&&!l.has(k.name)&&(!V||!V.subjectClassesUnknown&&!V.subjectIdUnknown&&!V.subjectOptionalSelectors?.length),origin:N?{...N,applicationId:q}:void 0})}}
if(ne)for(let[k,O]of I.values)F.push({name:k,selector:":host",applicationId:q,origin:L,incomingHost:!0,values:nn(O),fragments:O.fragments,wholeValues:Vt(O),complete:!1});
for(let k of H.values())for(let O of k)if(A(O,I)){T.push(O),I.owner!==n&&!O.hostDetached&&Nt.has(I.owner)&&w.set(O,V=>{let W=ro.get(I);return W||(W=(0,ve.customPropertyResolver)(
Jn(I),I.facts),ro.set(I,W)),W(V)});for(let V of p)if((V.shared?O.sharedStyles:O.documentStyles)===!0&&V.selector&&V.value!==void 0&&no(V.selector,O))for(let W of O.
selectors)F.push({name:V.name,selector:W,values:[V.value],applicationId:q,complete:!1,subjectSelectors:O.selectors,subjectClassesUnknown:O.subjectClassesUnknown,
subjectIdUnknown:O.subjectIdUnknown,subjectOptionalSelectors:O.subjectOptionalSelectors,subjectId:O.subjectId,origin:O})}if(ne)for(let k of p)(k.shared?_.sharedStyles:
_.documentStyles)===!0&&k.selector&&k.value!==void 0&&no(k.selector,_)&&F.push({name:k.name,selector:":host",applicationId:q,origin:L,values:[k.value],complete:!1})}
if(!n)for(let I of p)I.selector&&I.value!==void 0&&F.push({name:I.name,selector:I.selector,values:[I.value],complete:!1});let B=vn&&n&&Y(vn,n.getSourceFile().fileName)&&
Nt.has(n)&&!It.has(n);return{...v,documentProperties:B?Qn?.lookup:void 0,customPropertyWrites:y,customPropertyValues:n?Ft:v.customPropertyValues,registeredCustomProperties:yn,
scopedCustomProperties:F,componentStyles:a,hostSubjects:S,hostConsumers:h,nativeSubjects:T,hostInheritance:w,siblingStyles:n?Mn.get(n)?.filter(I=>I.css!==t):void 0}}
for(let[t,n]of[...c]){let o=function(h,w,x,P=tt){let A=j.evaluate(w),B=xe(A),I=D(t,n,h.getStart());for(let q of B)q==="style"?Ae(j.evaluate(x),"css","style",I,"",
v,P):q==="class"?Ae(j.evaluate(x),"class","class",I,"",v,P):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes(q)&&Ae(j.evaluate(x),"style",q,I);A.dynamic&&Ie(t,n,h.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},p=function(h){return e.default.isPropertyAccessExpression(h)&&h.name.text==="style"&&!!(R.getTypeAtLocation(h).flags&(e.default.TypeFlags.
Any|e.default.TypeFlags.Unknown))},l=function(h,w,x){let P=R.getNonNullableType(R.getTypeAtLocation(w));R.getPropertyOfType(P,"finished")?.declarations?.some(B=>{
let I=B.getSourceFile().fileName;return e.default.isInterfaceDeclaration(B.parent)&&B.parent.name.text==="Animation"&&K.default.basename(I)==="lib.dom.d.ts"&&le.
some(q=>Y(q,I))})&&(x&&R.getTypeAtLocation(x).flags&(e.default.TypeFlags.Null|e.default.TypeFlags.Undefined)||(s++,C(Ye(D(t,n,h.getStart()),"unresolved","warnin\
g","Review how DOM animation completion is used. The callback or following code may only update presentation.","Verify save and approval outcomes independently \
of animation completion, cancellation and reduced motion."))))},y=function(h,w,x){let P=fe(Be(w),R);P?.name==="finished"&&l(h,P.receiver,x)},F=function(h){let w=Be(
h.expression),x=fe(w,R);if(!x)return;let{name:P,receiver:A}=x;P==="then"&&h.arguments[0]&&y(h,A,h.arguments[0]),P==="addEventListener"&&h.arguments[0]&&h.arguments[1]&&
_e(h.arguments[0],R)==="finish"&&l(h,A,h.arguments[1]),P==="animate"&&h.arguments[1]&&Vi(A)&&_o(h.arguments[1],D(t,n,h.getStart()))},S=function(h,w=tt){if(e.default.
isClassDeclaration(h)&&(w=ln.get(h)??tt),e.default.isAwaitExpression(h)&&y(h,h.expression),e.default.isCallExpression(h)&&F(h),e.default.isBinaryExpression(h)&&
[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.SyntaxKind.AmpersandAmpersandEqualsToken].
includes(h.operatorToken.kind)){let P=fe(Be(h.left),R);P?.name==="onfinish"&&l(h,P.receiver,h.right)}let x=hi(h);if(x){let P=x.target,A=x.value;if(Ve(P))Ae(A(),
"css","style",D(t,n,h.getStart()));else if(e.default.isPropertyAccessExpression(P)&&Ve(P.expression))Ae(A(),P.name.text==="cssText"?"css":"style",P.name.text.replace(
/[A-Z]/g,B=>"-"+B.toLowerCase()),D(t,n,h.getStart()));else if(e.default.isElementAccessExpression(P)&&Ve(P.expression)){let B=j.evaluate(P.argumentExpression),I=xe(
B);for(let q of new Set(I))Ae(A(),q==="cssText"?"css":"style",q,D(t,n,h.getStart()));(B.dynamic||!I.length)&&Ie(t,n,h.getStart(),"Dynamic DOM style property can\
not be fully resolved; known names were inspected.")}else(e.default.isPropertyAccessExpression(P)||e.default.isElementAccessExpression(P))&&p(P.expression)&&Ie(
t,n,h.getStart(),"DOM style target type is unavailable; this style assignment requires manual review.")}if(e.default.isCallExpression(h)&&fe(h.expression,R)){let P=fe(
h.expression,R),A=P.receiver,B=P.name,I=Ht(h);if(I)for(let q of I)Ae(j.evaluate(q.value),q.name==="cssText"?"css":"style",q.name.replace(/[A-Z]/g,_=>"-"+_.toLowerCase()),
D(t,n,h.getStart()));if(B&&["insertRule","replaceSync","replace"].includes(B)&&Ze(A)&&Ae(j.evaluate(h.arguments[0]),"css","style",D(t,n,h.getStart())),B==="setA\
ttributeNS"&&qe(A)&&o(h,h.arguments[1],h.arguments[2],w),B==="setAttribute"&&(qe(A)?o(h,h.arguments[0],h.arguments[1],w):ut(A)&&o(h,h.arguments[1],h.arguments[2],
w)),B==="setProperty"&&Ve(A)){let q=j.evaluate(h.arguments[0]),_=xe(q);for(let H of new Set(_))Ae(j.evaluate(h.arguments[1]),"style",H,D(t,n,h.getStart()));(q.dynamic||
!_.length)&&Ie(t,n,h.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}if(B==="setProperty"&&!Ve(A)&&p(A)&&Ie(t,n,h.
getStart(),"DOM style target type is unavailable; this setProperty call requires manual review."),B==="setStyle"&&ut(A)){let q=j.evaluate(h.arguments[1]),_=xe(q);
for(let H of new Set(_))Ae(j.evaluate(h.arguments[2]),"style",H,D(t,n,h.getStart()));(q.dynamic||!_.length)&&Ie(t,n,h.getStart(),"Dynamic Renderer2 style proper\
ty cannot be fully resolved; known names were inspected.")}B&&["setOption","setPaintProperty"].includes(B)&&Ie(t,n,h.getStart(),"Styling inside an external rend\
ering engine requires manual review.")}e.default.forEachChild(h,P=>S(P,w))};var Ss=o,xs=p,ws=l,Es=y,Ts=F,Zo=S;if(!t.endsWith(".ts"))continue;let a=we.getSourceFile(
t);if(a){for(let h of Kt(a)){let w=ct(h,R);if(!w)continue;let x=ln.get(h)??tt,P=Ln(w.expression),A=et(P,j);if(!A){Ie(t,n,w.expression.getStart(),"Angular decora\
tor metadata cannot be resolved statically.");continue}e.default.isObjectLiteralExpression(P)&&P.properties.some(L=>!e.default.isShorthandPropertyAssignment(L)&&
(!e.default.isPropertyAssignment(L)||!ce(L.name)))&&Ie(t,n,w.expression.getStart(),"Angular metadata includes unsupported spread or computed fields.");let B=new Map;
for(let L of h.members){let k=ce(L.name);k&&e.default.isPropertyDeclaration(L)&&L.initializer?B.set(k,L.initializer):k&&e.default.isMethodDeclaration(L)&&e.default.
isIdentifier(L.name)&&B.set(k,L.name)}let I=(L,k=new Set)=>{if(k.has(L)){Ie(t,n,L.getStart(),"Cyclic Angular import metadata cannot be resolved.");return}if(k=new Set(
k).add(L),e.default.isArrayLiteralExpression(L)){for(let E of L.elements)I(e.default.isSpreadElement(E)?E.expression:E,k);return}let O=wi(L);if(O){I(O,k);return}
let V=qt(j.symbol(L)),W=V?.valueDeclaration??V?.declarations?.[0],N=Ei(W);if(N){I(N,k);return}W&&e.default.isClassDeclaration(W)&&(ct(W,R)||Vn(W)||Si(W)||W.members.
some(E=>["\u0275cmp","\u0275dir","\u0275mod"].includes(ce(E.name)??"")))||C(Ye(D(t,n,L.getStart()),"unresolved","warning","Imported Angular declaration/module m\
etadata is unavailable; attribute directive coverage is incomplete.",Rn))},q=A.get("imports");q&&I(q);let _=Ai(h,A);w.kind==="component"&&_.incompleteModule&&C(
Ye(D(t,n,(q??A.get("standalone")??w.expression).getStart()),"source-error","error","Angular NgModule scope is incomplete, so directive coverage cannot be establ\
ished.","Include the declaring module in checks.source_roots and use statically resolvable NgModule imports and exports."));let H=A.get("selector");H&&j.evaluate(
H).dynamic&&Ie(t,n,H.getStart(),"Angular selector cannot be fully resolved.");for(let L of["template","styles","templateUrl","styleUrl","styleUrls"]){let k=A.get(
L);if(!k)continue;let O=j.evaluate(k);O.dynamic&&Ie(t,n,k.getStart(),`Angular ${L} cannot be fully resolved.`);for(let V of xe(O))if(L==="template"){let W=$t(k,
V),N=W?.getSourceFile();if(N&&(Y(r,N.fileName)||!await Wn(N.fileName)))continue;cn(N?.fileName??t,N?.text??n,V,k.getStart(),B,_,W?Ri(W):void 0,x,h)}else if(L!==
"styles"){let W=await Kn(t,V);if(W)if(L==="templateUrl")cn(W.file,W.text,W.text,0,B,_,void 0,x,h);else{let N=`${W.file}:${t}:${h.getStart()}`;Ni.has(N)||(Ni.add(
N),(0,ve.checkCSS)(W.text,D(W.file,W.text),xn(W.text,h,bn.has(h)),W.file.endsWith(".scss")))}}if(L==="styles")for(let V of yt(k)){let W=V.expression.getSourceFile();
if(Y(r,W.fileName)||!await Wn(W.fileName))continue;let N=$t(V.expression,V.value),E=N?.getStart()??V.expression.getStart(),$=`${W.fileName}:${E}:${V.value}:${t}\
:${h.getStart()}`;if(Mi.has($))continue;Mi.add($);let ie=N?Ri(N):void 0,be={...xn(V.value,h,bn.has(h)),emit:nt=>{let He=nt;if(ie){let it=V.value.split(`
`).slice(0,nt.line-1).reduce((lt,Me)=>lt+Me.length+1,0)+nt.column-1,mt=W.text.slice(0,ie(it));He={...nt,line:mt.split(`
`).length,column:mt.length-mt.lastIndexOf(`
`)}}v.emit(V.fragments&&He.rule==="parse-error"?{...He,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+He.message}:He)}};
(0,ve.checkCSS)(V.value,N?D(W.fileName,V.value):D(W.fileName,W.text,E),be)}}let ne=A.get("host");if(ne){let L=j.evaluate(ne);L.dynamic&&Ie(t,n,ne.getStart(),"An\
gular host metadata cannot be fully resolved.");for(let k of L.values)if(k&&typeof k=="object"&&!Array.isArray(k))for(let[O,V]of Object.entries(k)){let W=D(t,n,
ne.getStart());O==="class"?Ae({values:[V],dynamic:V===Ee},"class","",W,"",v,x):O==="style"?Ae({values:[V],dynamic:V===Ee},"css","",W,"",v,x):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test(O)&&(typeof V=="string"?cn(t,n,`<div ${O}="${V.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,ne.getStart(),B,_,void 0,x,h,!0):Ie(t,n,ne.getStart(),
`Cannot resolve host binding ${O}.`))}}for(let L of h.members)for(let k of wt(L)){if(!e.default.isCallExpression(k.expression))continue;let O=Ke(k.expression.expression,
a,R);if(O!=="HostBinding"){!O&&R.getTypeAtLocation(k.expression.expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&Ie(t,n,L.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let V=yi(k.expression,L),W=D(t,n,L.getStart());(V.dynamic||!V.values.
length)&&Ie(t,n,L.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let N of new Set(xe(V))){let E=N;if(E==="class"||
E==="style"||E.startsWith("style.")||E.startsWith("class."))if(E.startsWith("class.")){let $=e.default.isPropertyDeclaration(L)&&L.modifiers?.some(ie=>ie.kind===
e.default.SyntaxKind.ReadonlyKeyword)?j.evaluate(L.initializer):void 0;(!$||$.dynamic||$.values.some(ot))&&(0,ve.checkClasses)(E.slice(6),W,v,x)}else if(e.default.
isPropertyDeclaration(L)){let[$,ie]=E.startsWith("style.")?E.slice(6).split("."):["",""];Ae(j.declarationValue(L),E==="class"?"class":E==="style"?"css":"style",
$,W,ie,v,x)}else Ie(t,n,L.getStart(),`Computed HostBinding ${E} cannot be resolved.`)}}}S(a)}}for(let[t,n]of c)if(!un.has(t)&&(t.endsWith(".html")&&cn(t,n,n,0),
/\.(css|scss)$/.test(t))){let a=xn(n);Qn?.partials.has(Bt(u,t))&&!On.has(t)&&(a.documentProperties=Qn.lookup),(0,ve.checkCSS)(n,D(t,n),a,t.endsWith(".scss"))}if(z)
for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=we.getSourceFile(t);a&&z.typescript(a,R,Q(t,n,n,o=>o),pi)}let ei=new Set;for(let t of i.exceptions){let n=d.
filter(a=>a.file===t.file&&a.rule===t.rule&&(a.rule.startsWith("i18n-")?a.source===t.source:a.source.includes(t.source))&&(t.line===void 0||a.line===t.line)&&(t.
column===void 0||a.column===t.column));if(!(0,Pe.isExceptableRule)(t.rule)||n.length!==1||ei.has(n[0]))M(K.default.resolve(u,t.file),"exception-error",`Exceptio\
n must match exactly one unsuppressed diagnostic: ${t.rule} (${n.length} matches).`,t.source);else{let a=n[0];ei.add(a);let{baseline_context:o,baseline_subject:p,
...l}=a;m.push({...l,exception:t.reason})}}let on;if(f.baselinePath!==void 0){let t=K.default.resolve(u,f.baselinePath);if(K.default.isAbsolute(f.baselinePath)||
f.baselinePath.split("/").some(n=>!n||n==="."||n===".."||jt.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(f.baselinePath))M(t,"baseline-error","Use a normalized proj\
ect-relative path for the diagnostic baseline.");else{let n=await Z(t);if(n!==void 0)try{on=(0,Pe.readBaseline)(n)}catch(a){M(t,"baseline-error",`Cannot use sou\
rce baseline: ${a.message}`)}}}let ti=[],ft=[];for(let t of d){if(ei.has(t))continue;if(t.severity!=="error"||!(0,Pe.isExceptableRule)(t.rule)){ft.push(t);continue}
let n=we.getSourceFile(K.default.resolve(u,t.file)),a=n?(0,Pe.typescriptBaselineContext)(n,t.line,t.column):[],o=t.baseline_subject?(0,Pe.withBaselineContext)(t,
...a):{...t,baseline_context:null};if(!on||!o.baseline_context){ft.push(o);continue}let p=(0,Pe.fingerprint)(o),l=on.get(p)??0;l>0?(on.set(p,l-1),ti.push(o)):ft.
push(o)}let ni=(t,n)=>t.file.localeCompare(n.file)||t.line-n.line||t.column-n.column||t.rule.localeCompare(n.rule)||t.message.localeCompare(n.message);ft.sort(ni),
m.sort(ni),ti.sort(ni);let uo=!ft.some(t=>t.severity==="error");return{status:uo?ft.length?"warnings":"passed":"failed",valid:uo,files:c.size+[...un].filter(t=>!je(
t)).length,checked:s,diagnostics:ft,exceptions:m,source_roots:i.source_roots,...(0,Bo.propertyWarnings)(ft,b),...on?{existing_diagnostics:ti}:{},...ae.length?{excluded_projects:ae}:
{}}}0&&(module.exports={angularDeclarations,checkSources});
