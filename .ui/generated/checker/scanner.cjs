"use strict";var Jo=Object.create;var wn=Object.defineProperty;var Xo=Object.getOwnPropertyDescriptor;var es=Object.getOwnPropertyNames;var ts=Object.getPrototypeOf,ns=Object.prototype.hasOwnProperty;var En=(f,i)=>()=>{try{return i||f((i={exports:{}}).exports,i),i.exports}catch(u){throw i=0,u}},is=(f,i)=>{for(var u in i)wn(f,u,{get:i[u],enumerable:!0})},po=(f,i,u,r)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let c of es(i))!ns.call(f,c)&&c!==u&&wn(f,c,{get:()=>i[c],enumerable:!(r=Xo(i,c))||r.enumerable});return f};var Me=(f,i,u)=>(u=f!=null?Jo(ts(f)):{},po(i||!f||!f.__esModule?wn(u,"default",{value:f,enumerable:!0}):u,f)),os=f=>po(wn({},"__esModule",{value:!0}),f);var sn=En((Cs,fo)=>{fo.exports=require("./runtime.cjs").compiler("typescript")});var Tn=En((As,mo)=>{mo.exports=require("./vendor/postcss.cjs").postcss});var si=En((Ls,go)=>{go.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var yo=En((Ps,ho)=>{ho.exports=require("./runtime.cjs").compiler("@angular/compiler")});var vs={};is(vs,{angularDeclarations:()=>Fs,checkSources:()=>bs});module.exports=os(vs);var bt=Me(require("node:fs/promises"),1),Re=Me(require("node:fs"),1),U=Me(require("node:path"),1),
e=Me(sn(),1),vt=Me(Tn(),1),ui=Me(si(),1),ee=Me(yo(),1),be=require("./styles.cjs");var Fo=require("./vendor/tailwindcss.cjs"),bo=Me(Tn(),1),vo=Me(require("./vendor/postcss-selector-parser.cjs"),1),kn=Me(require("./vendor/postcss-value-parser.cjs"),1),
So=require("./styles.cjs"),ss;function xo(){return ss??=(async()=>{let f=await(0,Fo.__unstable__loadDesignSystem)(""),i=[...f.utilities.keys("static"),...f.utilities.
keys("functional"),...(0,So.fallbackUtilityRoots)()],u=new Map;return Object.assign(r=>{if(u.has(r))return u.get(r);let c=f.candidatesToCss([r])[0];if(!c){u.set(
r,void 0);return}let d=bo.default.parse(c),m=[];d.walkDecls(K=>{let z=K.parent;for(;z;){if(z.type==="rule"){let Q=!1;if((0,vo.default)(se=>se.walkClasses(J=>{J.
value===r&&(Q=!0)})).processSync(z.selector),Q){m.push(K);break}}z=z.parent}});let s=f.parseCandidate(r)[0],g=s?.kind==="arbitrary"?s.value:s?.kind==="functiona\
l"&&s.value?.kind==="arbitrary"?s.value.value:void 0,k=new Set,b=s?.kind==="functional"||s?.kind==="arbitrary"?s.modifier:void 0,v=[g,b?.kind==="arbitrary"?b.value:
void 0].filter(K=>K!==void 0).join(" ");(0,kn.default)(v).walk(K=>{if(K.type==="function"&&K.value==="var"){let z=K.nodes.find(Q=>Q.type==="word")?.value;z&&k.add(
z)}});let P=new Map(m.filter(K=>K.prop.startsWith("--tw-")).map(K=>[K.prop,K.value])),M=(K,z=new Set)=>{let Q=(0,kn.default)(K);return Q.walk(se=>{if(se.type!==
"function"||se.value!=="var")return;let J=se.nodes.find(ce=>ce.type==="word")?.value;if(!J?.startsWith("--tw-")||k.has(J))return;let re=se.nodes.findIndex(ce=>ce.
type==="div"&&ce.value===","),oe=re<0?"":kn.default.stringify(se.nodes.slice(re+1)),ae=z.has(J)?"":M(P.get(J)??oe,new Set([...z,J]));return Object.assign(se,{type:"\
word",value:ae}),!1}),Q.toString()},Z=[];for(let K of m){if(K.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(K.value)&&m.some(Q=>/^--tw-mask-.*-(size|position|color)$/.
test(Q.prop)))continue;if(!K.prop.startsWith("--tw-")){Z.push([K.prop,M(K.value)]);continue}let z;if(/^--tw-gradient-(from|via|to)$/.test(K.prop))z="color";else if(K.
prop.endsWith("-color"))z="color";else if(/^--tw-mask-.*-position$/.test(K.prop))z="mask-position";else if(/^--tw-mask-.*-size$/.test(K.prop))z="mask-size";else if(/^--tw-gradient-.*-position$/.
test(K.prop))z="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(K.prop)&&g!==void 0){Z.push(["outline-width",g]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(K.prop)?z=K.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(K.prop)?z="transform":K.prop==="--tw-font-weight"?z="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(K.prop)?z="box-shadow":K.prop==="--tw-text-shadow"?z="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(K.prop)&&(z="filter");z&&Z.push([z,M(K.value)])}return u.set(r,Z),Z},{disjointClassPrefix:r=>{if(!/^[a-z]+-$/.test(r))return!1;let c=r.slice(0,-1);return!i.
some(d=>d===c||d.startsWith(`${c}-`))},variantThresholds:r=>{let c=f.parseVariant(r);for(;c?.kind==="compound";)c=c.variant;return c?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(c.root)&&c.value?.kind==="arbitrary"?[c.value.value]:[]}})})()}var te=Me(sn(),1),je=f=>{for(;te.default.isParenthesizedExpression(f)||te.default.isAsExpression(f)||te.default.isTypeAssertionExpression(f)||te.default.isNonNullExpression(
f)||te.default.isSatisfiesExpression(f);)f=f.expression;return f};function ai(f){let i=je(f);return te.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&te.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===te.default.SyntaxKind.ThisKeyword&&!i.
expression.questionDotToken?i:void 0}function as(f,i){let u=ai(f),r=ai(i);return!!u&&!!r&&u.expression.name.text===r.expression.name.text}function rs(f){return te.default.
isBlock(f)?f.statements.length===1&&te.default.isReturnStatement(f.statements[0])&&f.statements[0].expression?je(f.statements[0].expression):void 0:je(f)}function an(f,i){
let u=je(f);return te.default.isIdentifier(u)&&u.text===i}function Mt(f,i){let u=je(f);return te.default.isBinaryExpression(u)&&u.operatorToken.kind===i?u:void 0}
function ri(f,i){let u=je(f);return te.default.isStringLiteralLike(u)&&u.text===i}function wo(f){return je(f).kind===te.default.SyntaxKind.NullKeyword}function us(f,i){
if(!te.default.isIfStatement(f)||f.elseStatement)return!1;let u=Mt(f.expression,te.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Mt(u.left,te.default.SyntaxKind.
EqualsEqualsToken),c=Mt(u.right,te.default.SyntaxKind.EqualsEqualsEqualsToken),d=te.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.
statements[0]:f.thenStatement;return!!r&&an(r.left,i)&&wo(r.right)&&!!c&&an(c.left,i)&&ri(c.right,"")&&te.default.isReturnStatement(d)&&!!d.expression&&ri(d.expression,
"")}function ls(f){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(f.text);if(!i)return!1;let u=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
r=i[1];for(let c=0;c<r.length;c++){let d=r[c];if(!u.has(d))return!1;if(r[c+1]==="-"&&c+2<r.length){let m=r[c+2],s=d.charCodeAt(0),g=m.charCodeAt(0);if(s>g)return!1;
for(let k=s;k<=g;k++)if(!u.has(String.fromCharCode(k)))return!1;c+=2}}return!0}function cs(f,i){if(!te.default.isIfStatement(f)||f.elseStatement)return!1;let u=Mt(
f.expression,te.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Mt(u.left,te.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!r||!te.default.isTypeOfExpression(
je(r.left))||!an(je(r.left).expression,i)||!ri(r.right,"string"))return!1;let c=je(u.right);if(!te.default.isPrefixUnaryExpression(c)||c.operator!==te.default.SyntaxKind.
ExclamationToken)return!1;let d=je(c.operand);if(!te.default.isCallExpression(d)||d.arguments.length!==1||!an(d.arguments[0],i)||d.questionDotToken||!te.default.
isPropertyAccessExpression(d.expression)||d.expression.name.text!=="test")return!1;let m=je(d.expression.expression);if(!te.default.isRegularExpressionLiteral(m)||
!ls(m))return!1;let s=te.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.statements[0]:f.thenStatement;return te.default.
isThrowStatement(s)}function ds(f,i){if(!te.default.isBlock(f))return!1;let u=f.statements;if(u.length!==3&&u.length!==4)return!1;let r=u[0];if(!te.default.isVariableStatement(
r)||!(r.declarationList.flags&te.default.NodeFlags.Const)||r.declarationList.declarations.length!==1)return!1;let c=r.declarationList.declarations[0];if(!te.default.
isIdentifier(c.name)||!c.initializer||!i.isTrustedInputRead(je(c.initializer)))return!1;let d=c.name.text,m=1;if(u.length===4&&!us(u[m++],d)||!cs(u[m++],d))return!1;
let s=u[m];return te.default.isReturnStatement(s)&&!!s.expression&&an(s.expression,d)}function Eo(f,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)
return!1;let u=rs(f);if(!u||!te.default.isConditionalExpression(u)||!wo(u.whenFalse))return!1;let r=ai(u.condition),c=Mt(u.whenTrue,te.default.SyntaxKind.PlusToken);
if(!r||!c||!as(r,c.right)||!te.default.isStringLiteralLike(je(c.left)))return!1;let d=je(c.left).text;if(!i.utilities.disjointClassPrefix(d))return!1;let m=i.resolveComputed(
r);return!!m&&ds(m,i)}var Ot=Me(require("node:path"),1),To=Me(Tn(),1),ko=Me(si(),1);function Co(f,i,u,r,c,d){let m=new Set(f.entries);if(![...m].some(z=>i.has(z)))return;let s=new Set,g=new Map,k=new Set,b=new Set,v=new Set(c),P=d&&r!=="unknown"&&
f.entries.every(z=>i.has(z));function M(z,Q,se){try{let J=se?ko.default.parse(z):To.default.parse(z);/\$|#\{|\\/.test(z)&&(P=!1),J.walkAtRules(re=>{if(re.name.toLowerCase()===
"property"&&v.add(re.params.trim()),m.has(Q)&&se&&re.parent===J&&re.name==="use"){let oe=/^(['"])(\.\/[\w/-]+)\1$/.exec(re.params);if(oe){let ae=Ot.default.posix.
join(Ot.default.posix.dirname(Q),oe[2]),ce=Ot.default.posix.join(Ot.default.posix.dirname(ae),"_"+Ot.default.posix.basename(ae)+".scss");i.has(ce)&&!i.has(ae+".\
scss")&&s.add(ce)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(re.name)&&(P=!1)}),J.walkDecls(re=>{let oe=re.prop;if(!oe.startsWith(
"--"))return;let ae=re.parent;if(!m.has(Q)||ae?.type!=="rule"||ae.parent!==J||ae.selector!==":root"){b.add(oe);return}g.has(oe)&&k.add(oe);let ce=re.source.start;
g.set(oe,{value:re.value.trim(),root:{name:oe,file:Q,line:ce.line,column:ce.column}})})}catch{P=!1}}for(let[z,Q]of i)M(Q,z,z.endsWith(".scss"));for(let z of u)M(
z,"",!0);let Z=z=>{let Q=g.get(z),se=Q?.value;return!Q||!se||k.has(z)||v.has(z)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(se)||/\$|#\{|\\/.test(se)?
{complete:!1,candidates:[]}:{complete:P&&!b.has(z)&&r!=="unknown"&&!r.has(z),candidates:[{value:se,resolve:Z,root:Q.root}]}};return{lookup:z=>b.has(z)||r!=="unk\
nown"&&r.has(z)?{complete:!1,candidates:[]}:Z(z),partials:s}}var Bo=require("./report.cjs");var Ft=Me(require("node:path"),1),ge=Me(sn(),1);var ps=["circle-check","circle-alert","info","search","x","chevron-right","chevron-down","copy","calendar","menu","plus","loader-circle"],Ao=[...ps,"folder"],Lo="\
icons/lucide.ts";var Cn={basic:["action-control","core","forms","layout","disclosure","step-navigation","page-frame","navigation","feedback","data-table","selection","display","\
file-upload","dialog","dialog-variants","action-tools","navigation-menus","containers","overlays","notices","content","form-controls","date-controls","form-work\
flow","filters","collections","sortable-list","motion","trees","advanced-table","media","boards","file-browser","messaging","feature-models"],specialist:["map",
"chart","gantt","pdf-viewer","spreadsheet","diagram","scheduler","agenda","code-editor","rich-text-editor","markdown-editor","diff-viewer","json-viewer","qr-cod\
e","barcode"],named:{dialog:["Dialog","DialogTemplate","DialogCloseRequest","DialogCloseReason","DialogResult","DialogContext"]}};var Po=Cn.named;function Do(f){return["icons.ts","icons/defaults.ts",...Ao.map(i=>`icons/${i}.ts`),...Cn.basic.map(i=>i+".ts"),...f.icons?.lucide_interop?[Lo]:[],
...Cn.specialist.map(i=>i+".ts"),"index.ts"]}function No(f){let{angularOutput:i,config:u,compilerHost:r,compilerOptions:c,resolutionCache:d,checker:m,fileKey:s,within:g,projectPath:k,resolveModule:b,warn:v}=f,
P=Do(u).map(oe=>Ft.default.join(i,oe)),M=new Set(P.map(s)),Z=s(Ft.default.join(i,"index.ts")),K=new Map(Object.entries(Po).map(([oe,ae])=>[s(Ft.default.join(i,oe+
".ts")),new Set(ae)]));function z(oe,ae){return Q(oe.text,ae,oe)}function Q(oe,ae,ce){return b(oe,ae,ce)?.resolvedFileName}let se;function J(){if(se)return se;se=
new Map;let oe=new Map;function ae(ue){let G=s(ue),X=oe.get(G);if(X)return X;let fe=[];if(oe.set(G,fe),!r.fileExists(ue))return fe;let he=r.readFile(ue);if(he===
void 0)return fe;let de=ge.default.createSourceFile(ue,he,{languageVersion:ge.default.ScriptTarget.Latest,impliedNodeFormat:ge.default.getImpliedNodeFormatForFile(
ue,d.getPackageJsonInfoCache(),r,c)},!0);for(let ye of de.statements){if(!ge.default.isExportDeclaration(ye)||!ye.moduleSpecifier||!ge.default.isStringLiteralLike(
ye.moduleSpecifier)||ye.exportClause&&!ge.default.isNamedExports(ye.exportClause))continue;let Te=z(ye.moduleSpecifier,de);!Te||!g(i,Te)||fe.push({target:Te,names:ye.
exportClause&&new Map(ye.exportClause.elements.map(ve=>[ve.name.text,(ve.propertyName??ve.name).text]))})}return fe}for(let ue of P){let fe=function(he,de,ye){let Te=s(
he),ve=G.get(Te);ve||(ve=new Map,G.set(Te,ve)),(de===ye||!ve.has(de))&&ve.set(de,ye)};var ce=fe;let G=new Map,X=K.get(s(ue));for(let{target:he,names:de}of ae(ue))
if(de){for(let[ye,Te]of de)if(!(X&&!X.has(ye))){fe(he,Te,ye);for(let ve of ae(he)){let ot=ve.names?ve.names.get(Te):Te;ot&&fe(ve.target,ot,ye)}}}se.set(ue,G)}return se}
function re(oe,ae,ce){let ue=m.getSymbolAtLocation(oe),G=[];if(ue&&ue.flags&ge.default.SymbolFlags.Module)for(let X of m.getExportsOfModule(ue)){if(!ae.includes(
X.name))continue;let fe=X.flags&ge.default.SymbolFlags.Alias?m.getAliasedSymbol(X):X,he=fe.declarations?.[0]?.getSourceFile().fileName;he&&g(i,he)&&s(he)!==ce&&
G.push({imported:X.name,original:fe.name,key:s(he)})}return G}return function(ae){function ce(G,X=[],fe=!1){let he=b(G.text,ae,G);fe||f.reviewValueImport(ae,G,he);
let de=he?.resolvedFileName;if(!de||!g(i,de))return;let ye=s(de);if(M.has(ye)){let ve=K.get(ye);if(!ve||X.length&&X.every(ot=>ve.has(ot)))return;v(ae,G,`Only na\
med public exports are supported from ${k(de)}.`,`Use named imports or re-exports of: ${[...ve].join(", ")}.`);return}let Te="Use a public API where available, \
or request a public export for this dependency.";if(X.length){let ve=new Map,ot=re(G,X,ye),wt;for(let[ke,We]of J()){let Oe=s(ke),Ue=K.get(Oe),Ce=new Map(We.get(
ye));for(let{imported:xe,original:R,key:O}of ot){let pt=O===Oe?R:We.get(O)?.get(R);pt&&(!Ue||Ue.has(pt))&&!Ce.has(xe)&&Ce.set(xe,pt)}if(!X.some(xe=>Ce.has(xe)))
continue;let Je=Ft.default.relative(Ft.default.dirname(ae.fileName),ke).split(Ft.default.sep).join("/").replace(/\.ts$/,""),Et=Je.startsWith("../")?Je:"./"+Je,Kt=(G.
text.endsWith(".js")?[Et+".js",Et]:[Et,Et+".js"]).find(xe=>{let R=Q(xe,ae,G);return R!==void 0&&s(R)===Oe});Kt&&(Oe!==Z?ve.set(Kt,Ce):X.every(xe=>Ce.has(xe))&&(wt=
Kt))}let Fe=[...ve].find(([,ke])=>X.every(We=>ke.has(We))),De=X.map(ke=>[...ve].find(([,We])=>We.has(ke)));if(Fe){let[ke,We]=Fe,Oe=X.map(Ue=>We.get(Ue)===Ue?Ue:
`${We.get(Ue)} as ${Ue}`);Te=X.every(Ue=>We.get(Ue)===Ue)?`Import the same names from '${ke}' instead.`:`Use the public exports { ${Oe.join(", ")} } from '${ke}\
'. Keep your local aliases.`}else De.every(ke=>ke!==void 0)?Te="Split the import by feature: "+De.map(([ke,We],Oe)=>`${We.get(X[Oe])} from '${ke}'`).join(", ")+
".":wt&&(Te=`Use '${wt}' only if the app resolves all specialist dependencies. Otherwise request a feature entry.`)}v(ae,G,`Import resolves to internal generate\
d file ${k(de)}.`,Te)}function ue(G){if(ge.default.isImportDeclaration(G)&&ge.default.isStringLiteralLike(G.moduleSpecifier)){let X=G.importClause?.namedBindings,
fe=X&&ge.default.isNamedImports(X)&&!G.importClause?.name?X.elements:void 0,he=G.importClause?.isTypeOnly||!!fe?.length&&fe.every(de=>de.isTypeOnly);ce(G.moduleSpecifier,
fe?.map(de=>(de.propertyName??de.name).text),he)}if(ge.default.isExportDeclaration(G)&&G.moduleSpecifier&&ge.default.isStringLiteralLike(G.moduleSpecifier)){let X=G.
exportClause,fe=X&&ge.default.isNamedExports(X)?X.elements:void 0,he=G.isTypeOnly||!!fe?.length&&fe.every(de=>de.isTypeOnly);ce(G.moduleSpecifier,fe?.map(de=>(de.
propertyName??de.name).text),he)}if(ge.default.isImportTypeNode(G)&&ge.default.isLiteralTypeNode(G.argument)&&ge.default.isStringLiteralLike(G.argument.literal)){
let X=G.qualifier;for(;X&&ge.default.isQualifiedName(X);)X=X.left;ce(G.argument.literal,X?[X.text]:[],!0)}ge.default.isCallExpression(G)&&G.expression.kind===ge.default.
SyntaxKind.ImportKeyword&&G.arguments[0]&&ge.default.isStringLiteralLike(G.arguments[0])&&ce(G.arguments[0]),ge.default.isImportEqualsDeclaration(G)&&ge.default.
isExternalModuleReference(G.moduleReference)&&G.moduleReference.expression&&ge.default.isStringLiteralLike(G.moduleReference.expression)&&ce(G.moduleReference.expression,
[],G.isTypeOnly),ge.default.forEachChild(G,ue)}ue(ae)}}var ie=Me(sn(),1);function Io(f,i,u){if(!u||!ie.default.isForStatement(f)||i.statements.at(-2)!==f||!ie.default.isThrowStatement(i.statements.at(-1)))return;let r=J=>{
for(;ie.default.isParenthesizedExpression(J)||ie.default.isAsExpression(J)||ie.default.isTypeAssertionExpression(J)||ie.default.isNonNullExpression(J)||ie.default.
isSatisfiesExpression(J);)J=J.expression;return J},c=(J,re)=>u.getSymbolAtLocation(J)===u.getSymbolAtLocation(re)&&!!u.getSymbolAtLocation(J),d=f.initializer,m=f.
condition,s=f.incrementor;if(!d||!ie.default.isVariableDeclarationList(d)||!(d.flags&ie.default.NodeFlags.Let)||d.declarations.length!==1)return;let g=d.declarations[0];
if(!ie.default.isIdentifier(g.name)||!g.initializer||!ie.default.isNumericLiteral(g.initializer)||Number(g.initializer.text)!==0||!m||!ie.default.isBinaryExpression(
m)||m.operatorToken.kind!==ie.default.SyntaxKind.LessThanToken||!ie.default.isIdentifier(m.left)||!c(m.left,g.name))return;let k=r(m.right);if(!ie.default.isPropertyAccessExpression(
k)||k.name.text!=="length"||!ie.default.isIdentifier(k.expression)||!s||!(ie.default.isPostfixUnaryExpression(s)||ie.default.isPrefixUnaryExpression(s))||s.operator!==
ie.default.SyntaxKind.PlusPlusToken||!ie.default.isIdentifier(s.operand)||!c(s.operand,g.name)||!ie.default.isBlock(f.statement)||f.statement.statements.length!==
2)return;let[b,v]=f.statement.statements;if(!b||!ie.default.isVariableStatement(b)||!(b.declarationList.flags&ie.default.NodeFlags.Const)||b.declarationList.declarations.
length!==1)return;let P=b.declarationList.declarations[0];if(!ie.default.isIdentifier(P.name)||!P.initializer)return;let M=r(P.initializer);if(!ie.default.isElementAccessExpression(
M)||!ie.default.isIdentifier(M.expression)||!c(M.expression,k.expression)||!ie.default.isIdentifier(M.argumentExpression)||!c(M.argumentExpression,g.name)||!v||
!ie.default.isIfStatement(v)||v.elseStatement)return;let Z=r(v.expression);if(!ie.default.isBinaryExpression(Z)||Z.operatorToken.kind!==ie.default.SyntaxKind.EqualsEqualsEqualsToken||
!ie.default.isIdentifier(Z.left)||!ie.default.isIdentifier(Z.right))return;let K=c(Z.left,P.name)?Z.right:c(Z.right,P.name)?Z.left:void 0;if(!K||c(K,P.name)||c(
K,g.name))return;let z=u.getSymbolAtLocation(K)?.valueDeclaration;if(!z||!(ie.default.isParameter(z)||ie.default.isVariableDeclaration(z)))return;let Q=v.thenStatement;
if(ie.default.isBlock(Q)){if(Q.statements.length!==1)return;Q=Q.statements[0]}if(!ie.default.isReturnStatement(Q)||!Q.expression)return;let se=r(Q.expression);if(!(!ie.default.
isIdentifier(se)||!c(se,P.name)))return{collection:k.expression,input:K}}var Le=require("./application.cjs");var Vo={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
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
verage","artifacts"]),hs=new Set([".ts",".html",".css",".scss"]),Ee=Symbol("unknown"),Y=(f,i)=>i===f||!U.default.relative(f,i).startsWith(".."+U.default.sep)&&U.default.
relative(f,i)!==".."&&!U.default.isAbsolute(U.default.relative(f,i)),Bt=(f,i)=>U.default.relative(f,i).split(U.default.sep).join("/");function Ge(f,i,u,r,c,d){let m=f.
text.slice(0,Math.max(0,f.offset)),s=m.split(`
`).length,g=m.length-m.lastIndexOf(`
`);return{file:f.file,line:s,column:g,rule:i,severity:u,message:r,suggestion:c,source:d??f.text.slice(f.offset).split(`
`)[0]??""}}var xt=new WeakSet,Wo=new WeakMap,li=new WeakMap;function Uo(f){if(!f.dynamic&&f.values.length===1)return f.values[0];let i=f.dynamic?[...f.values,Ee]:
f.values;return i.length?(xt.add(i),Wo.set(i,f),i):Ee}function Wt(f){return f===Ee?{values:[],dynamic:!0}:Array.isArray(f)&&xt.has(f)?Wo.get(f)??{values:Pe(f).filter(
i=>i!==Ee),dynamic:f.includes(Ee)}:{values:[f],dynamic:!1}}function nt(f){return f===Ee?!0:Array.isArray(f)&&xt.has(f)?f.some(nt):!!f}var $e=f=>({values:f.flatMap(
i=>i.values),dynamic:f.some(i=>i.dynamic),fragments:f.some(i=>i.fragments),completeValues:f.flatMap(Ze)});function Pe(f){return f.flatMap(i=>Array.isArray(i)&&xt.
has(i)?Pe(i):[i])}function Ze(f){return Pe(f.fragments?f.completeValues??[]:f.values)}function An(f,i,u){let r=Pe(f.values).filter(g=>g!==Ee),c=g=>u==="&&"?!!g:
u==="||"?!g:g==null,d=r.filter(g=>!c(g)),m=f.dynamic||r.some(c),s=$e([{...f,values:d,completeValues:Ze(f).filter(g=>!c(g))},...m?[i()]:[]]);return{...s,dynamic:f.
dynamic||s.dynamic}}function ci(f,i,u){let r=Pe(f.values).filter(d=>d!==Ee);return $e([...f.dynamic||r.some(d=>!!d)?[i()]:[],...f.dynamic||r.some(d=>!d)?[u()]:[]])}
function it(f){return f==null||["string","number","boolean"].includes(typeof f)}function di(f,i){let u=[],r=!1;for(let m of Pe(f.values))for(let s of Pe(i.values)){
if(!it(m)||!it(s)){r=!0;continue}let g=typeof m=="string"||typeof s=="string"?String(m)+String(s):Number(m)+Number(s);typeof g=="number"&&!Number.isFinite(g)?r=
!0:u.push(g)}let c=f.dynamic||i.dynamic||r||!u.length||u.length>128,d=[];for(let m of Ze(f))for(let s of Ze(i))if(it(m)&&it(s)){let g=typeof m=="string"||typeof s==
"string"?String(m)+String(s):Number(m)+Number(s);(typeof g!="number"||Number.isFinite(g))&&d.push(g)}return c&&u.push(...f.values,...i.values),{values:u.slice(0,
128),dynamic:c,fragments:c,completeValues:d.slice(0,128)}}function Ro(f){return e.default.isBinaryExpression(f)&&f.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&
f.operatorToken.kind<=e.default.SyntaxKind.LastAssignment}function ys(f){return(e.default.isPrefixUnaryExpression(f)||e.default.isPostfixUnaryExpression(f))&&(f.
operator===e.default.SyntaxKind.PlusPlusToken||f.operator===e.default.SyntaxKind.MinusMinusToken)}function le(f){if(f&&(e.default.isIdentifier(f)||e.default.isStringLiteralLike(
f)||e.default.isNumericLiteral(f)))return f.text}function He(f,i,u=new Set){if(u.has(f))return;if(u=new Set(u).add(f),e.default.isStringLiteralLike(f)||e.default.
isNumericLiteral(f))return f.text;if(e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f)||e.default.isNonNullExpression(f)||e.default.isSatisfiesExpression(
f))return He(f.expression,i,u);if(e.default.isBinaryExpression(f)&&f.operatorToken.kind===e.default.SyntaxKind.PlusToken){let d=He(f.left,i,u),m=He(f.right,i,u);
return d!==void 0&&m!==void 0?d+m:void 0}let r=i?.getSymbolAtLocation(f);r&&r.flags&e.default.SymbolFlags.Alias&&(r=i?.getAliasedSymbol(r));let c=r?.valueDeclaration;
return c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer?He(c.initializer,
i,u):void 0}function pe(f,i){if(e.default.isPropertyAccessExpression(f))return{receiver:f.expression,name:f.name.text};if(e.default.isElementAccessExpression(f))
return{receiver:f.expression,name:f.argumentExpression?He(f.argumentExpression,i):void 0}}function St(f){return e.default.canHaveDecorators(f)?e.default.getDecorators(
f)??[]:[]}function Ko(f,i){for(let u of i.statements){if(!e.default.isImportDeclaration(u)||!e.default.isStringLiteral(u.moduleSpecifier))continue;let r=u.importClause?.
namedBindings;if(r&&e.default.isNamedImports(r)&&e.default.isIdentifier(f)){let c=r.elements.find(d=>d.name.text===f.text);if(c)return{module:u.moduleSpecifier.
text,export:c.propertyName?.text??c.name.text}}if(r&&e.default.isNamespaceImport(r)&&e.default.isPropertyAccessExpression(f)&&e.default.isIdentifier(f.expression)&&
r.name.text===f.expression.text)return{module:u.moduleSpecifier.text,export:f.name.text}}}function Be(f,i,u){let r=Ko(f,i),c=r?.module==="@angular/core"?r.export:
void 0;if(c&&u){let d=e.default.isPropertyAccessExpression(f)?f.expression:f;u.getSymbolAtLocation(d)?.declarations?.some(s=>e.default.isImportSpecifier(s)||e.default.
isNamespaceImport(s)||e.default.isImportClause(s))||(c=void 0)}if(!c&&u){let d=u.getSymbolAtLocation(e.default.isPropertyAccessExpression(f)?f.name:f),m=new Set;
for(;d&&!m.has(d)&&m.size<32;){if(m.add(d),d.declarations?.some(s=>s.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){c=
d.name;break}for(let s of d.declarations??[]){let g=e.default.isImportSpecifier(s)?s.parent.parent.parent:e.default.isExportSpecifier(s)?s.parent.parent:void 0;
g&&(e.default.isImportDeclaration(g)||e.default.isExportDeclaration(g))&&g.moduleSpecifier&&e.default.isStringLiteral(g.moduleSpecifier)&&g.moduleSpecifier.text===
"@angular/core"&&(e.default.isImportSpecifier(s)||e.default.isExportSpecifier(s))&&(c=s.propertyName?.text??s.name.text)}if(c||!(d.flags&e.default.SymbolFlags.Alias))
break;d=u.getImmediateAliasedSymbol(d)}}return c}function zo(f,i,u){let r=Be(f,i,u);if(r==="Component")return"component";if(r==="Directive")return"directive"}var Mo=new WeakMap,
Oo=new Map([[ee.ASTWithSource,"ASTWithSource"],[ee.LiteralPrimitive,"LiteralPrimitive"],[ee.LiteralArray,"LiteralArray"],[ee.LiteralMap,"LiteralMap"],[ee.Conditional,
"Conditional"],[ee.Binary,"Binary"],[ee.PropertyRead,"PropertyRead"],[ee.Call,"Call"],[ee.Interpolation,"Interpolation"],[ee.PrefixNot,"PrefixNot"]]);function Ut(f){
let i=Mo.get(f);if(i)return i;i=[];function u(r){e.default.isClassDeclaration(r)&&i.push(r),e.default.forEachChild(r,u)}return u(f),Mo.set(f,i),i}function ut(f,i){
for(let u of St(f)){if(!e.default.isCallExpression(u.expression))continue;let r=zo(u.expression.expression,f.getSourceFile(),i);if(r&&u.expression.arguments[0])
return{kind:r,expression:u.expression.arguments[0]}}}var Pn=class f{constructor(i,u=[],r=new Map,c=new Map,d=[],m=new Map){this.checker=i;this.libraries=u;this.
bindings=r;this.ranges=c;this.sources=d;this.builtinIntegrity=m}checker;libraries;bindings;ranges;sources;builtinIntegrity;referenceCache=new WeakMap;referenceState={
indexed:new Set,bySymbol:new Map};computedOwnerEscapeCache=new WeakMap;ownerExposure={indexed:!1,owners:new Set};methodReplacementState={indexed:!1,writes:[],byMethod:new WeakMap};symbol(i){
return e.default.isIdentifier(i)&&e.default.isShorthandPropertyAssignment(i.parent)&&i.parent.name===i?this.checker?.getShorthandAssignmentValueSymbol(i.parent):
this.checker?.getSymbolAtLocation(e.default.isPropertyAccessExpression(i)?i.name:i)}computedValue(i,u=new Set){if(!i||!e.default.isCallExpression(i)||Be(i.expression,
i.getSourceFile(),this.checker)!=="computed")return{values:[],dynamic:!0};let r=i.arguments[0];return!r||!e.default.isArrowFunction(r)||r.parameters.length?{values:[],
dynamic:!0}:e.default.isBlock(r.body)?this.blockValue(r.body,u):this.evaluate(r.body,u)}fork(){let i=new f(this.checker,this.libraries,new Map(this.bindings),new Map(
[...this.ranges].map(([u,r])=>[u,{...r}])),this.sources,this.builtinIntegrity);return i.referenceCache=this.referenceCache,i.referenceState=this.referenceState,
i.computedOwnerEscapeCache=this.computedOwnerEscapeCache,i.ownerExposure=this.ownerExposure,i.methodReplacementState=this.methodReplacementState,i}unwrapped(i){
for(;e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(i)||e.default.isSatisfiesExpression(
i);)i=i.expression;return i}standard(i,u){let r=this.symbol(i);return r?.name===u&&!!r.declarations?.some(c=>this.libraries.some(d=>Y(d,c.getSourceFile().fileName)))}ownInstanceFieldWrite(i){
if(!e.default.isPropertyAccessExpression(i)||i.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;let u=i;for(;u.parent&&!e.default.isClassDeclaration(
u.parent);)if(u=u.parent,e.default.isFunctionExpression(u)||e.default.isFunctionDeclaration(u))return!1;let r=u.parent;return!!r&&e.default.isClassDeclaration(r)&&
!r.heritageClauses?.length&&r.members.some(c=>e.default.isPropertyDeclaration(c)&&le(c.name)===i.name.text)}unknownIntrinsicMember(i,u){if(!e.default.isElementAccessExpression(
i)||He(i.argumentExpression,this.checker)!==void 0)return!1;let r=this.unwrapped(i.expression),c=8;for(;e.default.isIdentifier(r)&&c-- >0;){let g=this.symbol(r)?.
valueDeclaration;if(!g||!e.default.isVariableDeclaration(g)||!g.initializer)break;r=this.unwrapped(g.initializer)}let d=this.checker?.getTypeAtLocation(r);if(u===
"Array"?e.default.isArrayLiteralExpression(r)||!!d&&!!this.checker?.isArrayType(d):e.default.isRegularExpressionLiteral(r)||d?.getSymbol()?.name==="RegExp")return!0;
let s=i;for(;(e.default.isParenthesizedExpression(s.parent)||e.default.isAsExpression(s.parent)||e.default.isNonNullExpression(s.parent))&&s.parent.expression===
s;)s=s.parent;return!!d&&!!(d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&e.default.isCallExpression(s.parent)&&s.parent.arguments.includes(s)&&
!!pe(s.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(pe(s.parent.expression,this.checker).name??"")}builtinIntact(i){
let u=this.builtinIntegrity.get(i);if(u!==void 0)return u;let r=!0,c=d=>{if(!r||e.default.isTypeNode(d))return;e.default.isIdentifier(d)&&["Function","eval"].includes(
d.text)&&this.standard(d,d.text)&&(r=!1);let m=pe(d,this.checker);if(m?.name&&["constructor","eval","Function"].includes(m.name)&&(r=!1),e.default.isCallExpression(
d)){let s=pe(d.expression,this.checker);if(s?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(s.name)&&d.arguments[0]){let g=d.arguments[0],
k=8;for(;e.default.isIdentifier(g)&&k-- >0;){let b=this.symbol(g)?.valueDeclaration;if(!b||!e.default.isVariableDeclaration(b)||!b.initializer)break;g=this.unwrapped(
b.initializer)}this.unknownIntrinsicMember(g,i==="Array"?"Array":"RegExp")&&(r=!1)}}if(i==="Array"){let s=pe(d,this.checker),g=s?.name;if(g&&["includes","map","\
filter","some","every","find"].includes(g)&&this.written(this.accessUse(d))&&!this.ownInstanceFieldWrite(d)&&(r=!1),this.unknownIntrinsicMember(d,"Array")&&(r=!1),
g&&["constructor","__proto__","prototype"].includes(g)&&!(g==="prototype"&&s&&this.standard(s.receiver,"Object"))&&(r=!1),s&&this.standard(s.receiver,"Object")&&
(g===void 0||["getPrototypeOf","setPrototypeOf"].includes(g))&&(r=!1),g&&["getPrototypeOf","setPrototypeOf"].includes(g)&&(r=!1),e.default.isIdentifier(d)&&d.text===
"Object"&&this.standard(d,"Object")&&this.accessUse(d)===d&&(r=!1),e.default.isBindingElement(d)){let k=d.propertyName?e.default.isComputedPropertyName(d.propertyName)?
He(d.propertyName.expression,this.checker):le(d.propertyName):le(d.name);(k===void 0?d.propertyName&&e.default.isComputedPropertyName(d.propertyName):["construc\
tor","prototype","__proto__"].includes(k))&&(r=!1)}if(e.default.isIdentifier(d)&&d.text==="Reflect"&&this.standard(d,"Reflect")&&(r=!1),e.default.isCallExpression(
d)){let k=pe(d.expression,this.checker);if(k?.name==="defineProperty"&&this.standard(k.receiver,"Object")&&d.arguments[1]){let b=He(d.arguments[1],this.checker);
(b===void 0||["includes","map","filter","some","every","find"].includes(b))&&(r=!1)}}}if(e.default.isIdentifier(d)&&d.text===i&&this.standard(d,i)){let s=this.accessUse(
d),g=!!this.checker&&!!(this.checker.getTypeAtLocation(s).flags&(e.default.TypeFlags.NumberLike|e.default.TypeFlags.StringLike|e.default.TypeFlags.BooleanLike)),
k=e.default.isCallExpression(s.parent)&&s.parent.expression===s||e.default.isNewExpression(s.parent)&&s.parent.expression===s,b=e.default.isPropertyAccessExpression(
s)&&s.expression===d&&!!this.checker?.getTypeAtLocation(s).getCallSignatures().length,v=s.parent,P=i==="Number"&&s===d&&e.default.isCallExpression(v)&&v.arguments.
includes(s)&&e.default.isPropertyAccessExpression(v.expression)&&["map","filter","some","every","find"].includes(v.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(v.expression.expression))&&!!this.symbol(v.expression)?.declarations?.some(M=>this.libraries.some(Z=>Y(Z,M.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(s)||!g&&!k&&!b&&!P)&&(r=!1)}e.default.forEachChild(d,c)};for(let d of this.sources)c(d);return this.builtinIntegrity.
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
min(P.max??1/0,m)),this.ranges.set(v,P),P.integer&&Number.isSafeInteger(P.min)&&Number.isSafeInteger(P.max)&&P.max-P.min<128){let M=Array.from({length:Math.max(
0,P.max-P.min+1)},(K,z)=>P.min+z),Z=this.bindings.get(v);this.bindings.set(v,{values:Z&&!Z.dynamic?Z.values.filter(K=>M.includes(K)):M,dynamic:!1})}}}if(!u||!e.default.
isCallExpression(i))return;let g,k;if(e.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Array")&&i.arguments.
length===1){let b=this.evaluate(i.expression.expression,r);!b.dynamic&&b.values.every(v=>Array.isArray(v)&&!xt.has(v)&&v.every(P=>typeof P=="string"||typeof P==
"number"))&&(g=i.arguments[0],k={values:b.values.flatMap(v=>v),dynamic:!1})}else if(this.hasOwnCall(i)){let b=this.evaluate(i.arguments[0],r),v=this.unwrapped(i.
arguments[1]),P=e.default.isIdentifier(v)?this.symbol(v)?.valueDeclaration:void 0,M=this.evaluate(v,r);(P&&this.ranges.get(P)?.string||!M.dynamic&&M.values.length>
0&&M.values.every(K=>typeof K=="string"))&&!b.dynamic&&b.values.every(K=>!!K&&typeof K=="object"&&!Array.isArray(K))&&(g=i.arguments[1],k={values:b.values.flatMap(
K=>Object.keys(K)),dynamic:!1})}if(g&&k){g=this.unwrapped(g);let b=e.default.isIdentifier(g)?this.symbol(g)?.valueDeclaration:void 0;if(b&&(e.default.isParameter(
b)||e.default.isVariableDeclaration(b))&&!this.references(b).some(v=>this.written(this.accessUse(v)))){let v=this.bindings.get(b);this.bindings.set(b,v&&!v.dynamic?
{values:v.values.filter(P=>k.values.includes(P)),dynamic:!1}:k)}}}blockValue(i,u){let r=[],c=256,d=(s,g)=>{let k=g;for(let b of s){let v=[];for(let P of k){if(--c<
0){r.push({values:[],dynamic:!0});continue}let M=P.evaluator,Z=Io(b,i,this.checker);if(Z){let K=M.evaluate(Z.collection,u),z=K.values.filter(oe=>Array.isArray(oe)&&
!xt.has(oe)),Q=z.flat().filter(it),se=!K.dynamic&&z.length===K.values.length&&z.length>0&&z.every(oe=>oe.length<=32&&oe.every(it)),J=M.evaluate(Z.input,u),re=J.
dynamic?Q:Q.filter(oe=>Pe(J.values).some(ae=>oe===ae));r.push({values:re,dynamic:!se||P.uncertain}),v.push({...P,uncertain:P.uncertain||!se});continue}if(e.default.
isReturnStatement(b)){let K=b.expression?M.evaluate(b.expression,u):{values:[void 0],dynamic:!1};r.push({...K,dynamic:K.dynamic||P.uncertain})}else if(!e.default.
isThrowStatement(b))if(e.default.isBlock(b))v.push(...d(b.statements,[P]));else if(e.default.isIfStatement(b)){let K=M.evaluate(b.expression,u),z=Pe(K.values).filter(
Q=>Q!==Ee);for(let Q of[!0,!1]){if(!K.dynamic&&!z.some(re=>!!re===Q))continue;let se={evaluator:M.fork(),uncertain:P.uncertain};se.evaluator.refine(b.expression,
Q,u);let J=Q?b.thenStatement:b.elseStatement;v.push(...J?d(e.default.isBlock(J)?J.statements:[J],[se]):[se])}}else if(e.default.isVariableStatement(b)&&b.declarationList.
flags&e.default.NodeFlags.Const&&b.declarationList.declarations.every(K=>e.default.isIdentifier(K.name))){for(let K of b.declarationList.declarations)M.bindings.
set(K,M.declarationValue(K,u));v.push(P)}else{let K=z=>{e.default.isFunctionLike(z)||e.default.isClassDeclaration(z)||e.default.isClassExpression(z)||(e.default.
isReturnStatement(z)&&z.expression&&r.push({...M.evaluate(z.expression,u),dynamic:!0}),e.default.forEachChild(z,K))};K(b);for(let[z,Q]of M.bindings)M.bindings.set(
z,{...Q,dynamic:!0});v.push({evaluator:M,uncertain:!0})}}k=v}return k},m=d(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return m.length&&r.push({values:[
void 0],dynamic:m.some(s=>s.uncertain)}),r.length?$e(r):{values:[],dynamic:!1}}argumentValue(i,u){let r=u.dynamic;for(let c of this.references(i)){let d=!1,m=c;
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
let c=le(u.name),d=this.checker.getTypeAtLocation(i);return!c||d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)||d.getConstructSignatures().length?
!1:this.checker.getPropertyOfType(d,c)?.valueDeclaration===u}methodReplacementCallable(i,u=new Set){if(i=this.unwrapped(i),u.has(i)||u.size>8)return;if(u=new Set(
u).add(i),e.default.isArrowFunction(i)||e.default.isFunctionExpression(i))return i;if(!e.default.isIdentifier(i))return;let r=this.symbol(i);r&&r.flags&e.default.
SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let c=r?.valueDeclaration;if(!(!c||c.getSourceFile().isDeclarationFile||this.references(c).some(d=>this.
written(d)))){if(e.default.isFunctionDeclaration(c))return c.body?c:void 0;if(e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&
c.parent.flags&e.default.NodeFlags.Const&&c.initializer){let d=m=>{for(let s=m.parent;s;s=s.parent){if(e.default.isPropertyDeclaration(s)&&!s.modifiers?.some(g=>g.
kind===e.default.SyntaxKind.StaticKeyword))return s;if(e.default.isFunctionLike(s)){if((e.default.isArrowFunction(s)||e.default.isFunctionExpression(s))&&e.default.
isExternalModule(s.getSourceFile())&&!s.asteriskToken&&!s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)){let g=s;for(;(e.default.isParenthesizedExpression(
g.parent)||e.default.isAsExpression(g.parent)||e.default.isTypeAssertionExpression(g.parent)||e.default.isNonNullExpression(g.parent)||e.default.isSatisfiesExpression(
g.parent))&&g.parent.expression===g;)g=g.parent;let k=e.default.isCallExpression(g.parent)&&g.parent.expression===g,b=!1;if(k&&e.default.isFunctionExpression(s)&&
!s.name){let v=P=>{e.default.isIdentifier(P)&&P.text==="arguments"&&(b=!0),b||e.default.forEachChild(P,v)};v(s)}if(k&&(!e.default.isFunctionExpression(s)||!s.name&&
!b))continue}return s}if(e.default.isSourceFile(s))return s}return m.getSourceFile()};return c.getSourceFile()===i.getSourceFile()&&i.getStart()<c.getEnd()&&d(c)===
d(i)?void 0:this.methodReplacementCallable(c.initializer,u)}}}methodReplacements(i){let u=this.methodReplacementState,r=u.byMethod.get(i);if(r)return r;if(!u.indexed){
u.indexed=!0;let m=s=>{if(!e.default.isTypeNode(s)){if(e.default.isBinaryExpression(s)&&s.operatorToken.kind===e.default.SyntaxKind.EqualsToken){let g=pe(this.unwrapped(
s.left),this.checker);g&&u.writes.push({...g,value:s.right})}if(e.default.isCallExpression(s)&&s.arguments.length===2){let g=pe(this.unwrapped(s.expression),this.
checker),k=this.unwrapped(s.arguments[1]);if(g?.name==="assign"&&this.standard(this.unwrapped(g.receiver),"Object")&&this.builtinIntact("Object")&&e.default.isObjectLiteralExpression(
k)&&k.properties.every(b=>(e.default.isPropertyAssignment(b)||e.default.isShorthandPropertyAssignment(b))&&le(b.name)!==void 0)){let b=new Map;for(let v of k.properties)
e.default.isPropertyAssignment(v)&&le(v.name)!=="__proto__"?b.set(le(v.name),v.initializer):e.default.isShorthandPropertyAssignment(v)&&b.set(v.name.text,v.name);
for(let[v,P]of b)u.writes.push({receiver:s.arguments[0],name:v,value:P})}}e.default.forEachChild(s,m)}};for(let s of this.sources.length?this.sources:[i.getSourceFile()])
m(s)}let c=[],d=le(i.name);for(let m of u.writes){if(!d||m.name!==d||!this.methodReplacementReceiver(m.receiver,i))continue;let s=this.methodReplacementCallable(
m.value);!s?.body||s.asteriskToken||s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||s.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||
g.initializer)||c.push(s)}return u.byMethod.set(i,c),c}methodValue(i,u,r=new Set){if(!i.body||r.has(i)||r.size>40||!e.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(k=>k.kind===e.default.SyntaxKind.ProtectedKeyword||k.kind===e.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(k=>k.kind===e.default.SyntaxKind.AsyncKeyword||
k.kind===e.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(k=>!e.default.isIdentifier(k.name)||k.dotDotDotToken||k.initializer))return{values:[],
dynamic:!0};let c=this.methodReplacements(i),d=c.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(k=>this.written(this.accessUse(k))),m=this.
fork();for(let[k,b]of this.runtimeParameters(i).entries())m.bindings.set(b,this.argumentValue(b,u[k]??{values:[],dynamic:!0}));let s=new Set(r).add(i),g=$e([m.blockValue(
i.body,s),...c.map(k=>{if(!k.body)return{values:[],dynamic:!0};let b=this.fork();for(let[P,M]of this.runtimeParameters(k).entries())b.bindings.set(M,this.argumentValue(
M,u[P]??{values:[],dynamic:!0}));let v=new Set(s).add(k);return e.default.isBlock(k.body)?b.blockValue(k.body,v):b.evaluate(k.body,v)})]);return d?{...g,dynamic:!0,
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
if(St(i).some(s=>Be(e.default.isCallExpression(s.expression)?s.expression.expression:s.expression,i.getSourceFile(),this.checker)==="Input"))return!0;if(!e.default.
isClassDeclaration(i.parent))return!1;let u=ut(i.parent,this.checker),r=u&&Xe(u.expression,this)?.get("inputs");if(!r)return!1;let c=this.evaluate(r),d=le(i.name),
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
"object"?[g[s]??Ee]:[Ee])}d=m}return c.some(m=>m===Ee||!!m&&typeof m=="object")}closedComputedBody(i){if(!i.modifiers?.some(c=>c.kind===e.default.SyntaxKind.ReadonlyKeyword)||
i.modifiers.some(c=>c.kind===e.default.SyntaxKind.StaticKeyword)||this.inputOwned(i)||e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(i.parent)||
this.references(i).some(c=>this.written(this.accessUse(c))))return;let u=i.initializer;if(!u||!e.default.isCallExpression(u)||Be(u.expression,u.getSourceFile(),
this.checker)!=="computed")return;let r=u.arguments[0];return r&&e.default.isArrowFunction(r)&&!r.parameters.length?r.body:void 0}computedMemberValue(i,u=new Set){
let r=this.closedComputedBody(i);return r?{...e.default.isBlock(r)?this.blockValue(r,u):this.evaluate(r,u),classDomain:r}:{values:[],dynamic:!0}}computedCallBody(i){
let u=this.symbol(i.expression)?.valueDeclaration;return u&&e.default.isPropertyDeclaration(u)?this.closedComputedBody(u):void 0}trustedInputRead(i){if(!e.default.
isCallExpression(i)||i.arguments.length||!e.default.isPropertyAccessExpression(i.expression)||i.expression.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;
let u=this.symbol(i.expression)?.valueDeclaration;if(!u||!e.default.isPropertyDeclaration(u)||!u.modifiers?.some(c=>c.kind===e.default.SyntaxKind.ReadonlyKeyword)||
u.modifiers.some(c=>c.kind===e.default.SyntaxKind.StaticKeyword)||!e.default.isClassDeclaration(u.parent)||this.computedOwnerEscaped(u.parent)||this.references(
u).some(c=>this.written(this.accessUse(c))))return!1;let r=u.initializer;return!!r&&e.default.isCallExpression(r)&&Be(r.expression,r.getSourceFile(),this.checker)===
"input"}classGuardIntact(){if(!this.builtinIntact("RegExp"))return!1;let i=!0,u=r=>{if(!i||e.default.isTypeNode(r))return;let c=pe(r,this.checker);if(e.default.
isIdentifier(r)&&["Function","eval"].includes(r.text)&&this.standard(r,r.text)&&(i=!1),c?.name&&["getPrototypeOf","setPrototypeOf"].includes(c.name)&&(i=!1),this.
unknownIntrinsicMember(r,"RegExp")&&(i=!1),c?.name&&["constructor","__proto__","prototype"].includes(c.name)&&!(c.name==="prototype"&&this.standard(c.receiver,"\
Object"))&&(i=!1),c&&this.standard(c.receiver,"Object")&&(c.name===void 0||["getPrototypeOf","setPrototypeOf"].includes(c.name))&&(i=!1),e.default.isIdentifier(
r)&&r.text==="Object"&&this.standard(r,"Object")&&this.accessUse(r)===r&&(i=!1),e.default.isBindingElement(r)){let d=r.propertyName?e.default.isComputedPropertyName(
r.propertyName)?He(r.propertyName.expression,this.checker):le(r.propertyName):le(r.name);(d===void 0?r.propertyName&&e.default.isComputedPropertyName(r.propertyName):
["constructor","prototype","__proto__"].includes(d))&&(i=!1)}if(e.default.isElementAccessExpression(r)&&this.standard(r.expression,"Object")&&(i=!1),e.default.isIdentifier(
r)&&r.text==="Reflect"&&this.standard(r,"Reflect")&&(i=!1),(e.default.isPropertyAccessExpression(r)&&["test","exec"].includes(r.name.text)&&this.written(r)||e.default.
isElementAccessExpression(r)&&r.argumentExpression&&(!e.default.isStringLiteralLike(r.argumentExpression)||["test","exec"].includes(r.argumentExpression.text))&&
this.written(r)&&/RegExp|prototype/.test(r.expression.getText()))&&(i=!1),e.default.isCallExpression(r)&&pe(r.expression,this.checker)){let d=pe(r.expression,this.
checker).name;if((d==="getPrototypeOf"||d==="setPrototypeOf")&&(i=!1),d==="defineProperty"){let m=this.evaluate(r.arguments[1]);(m.dynamic||m.values.some(s=>s===
"test"||s==="exec"))&&(i=!1)}if(d&&["defineProperties","assign"].includes(d))for(let m of r.arguments.slice(1))e.default.isObjectLiteralExpression(m)&&m.properties.
some(s=>["test","exec"].includes(le(s.name)??""))&&(i=!1)}e.default.forEachChild(r,u)};for(let r of this.sources)u(r);return i}computedOwnerEscaped(i){if(i.heritageClauses?.
some(d=>d.token===e.default.SyntaxKind.ExtendsKeyword))return!0;if(!this.ownerExposure.indexed){this.ownerExposure.indexed=!0;let d=b=>{b&&b.flags&e.default.SymbolFlags.
Alias&&(b=this.checker?.getAliasedSymbol(b));let v=b?.valueDeclaration;v&&e.default.isClassDeclaration(v)&&this.ownerExposure.owners.add(v)},m=new Set,s=b=>{if(!(!b||
m.has(b))){if(m.add(b),b.isUnionOrIntersection()){for(let v of b.types)s(v);return}for(let v of b.aliasTypeArguments??[])s(v);if(b.flags&e.default.TypeFlags.Object&&
b.objectFlags&e.default.ObjectFlags.Reference)for(let v of this.checker?.getTypeArguments(b)??[])s(v);if(!b.getConstructSignatures().length&&(d(b.getSymbol()),b.
isClassOrInterface()))for(let v of b.getBaseTypes()??[])s(v)}},g=b=>{e.default.isTypeReferenceNode(b)&&d(this.checker?.getSymbolAtLocation(b.typeName)),e.default.
forEachChild(b,g)},k=b=>{if(e.default.isTypeNode(b)){g(b);return}if((e.default.isIdentifier(b)&&!(e.default.isPropertyAccessExpression(b.parent)&&b.parent.name===
b)||e.default.isPropertyAccessExpression(b))&&!e.default.isImportSpecifier(b.parent)&&!e.default.isImportClause(b.parent)&&!e.default.isExportSpecifier(b.parent)&&
!e.default.isExportAssignment(b.parent)){let v=this.symbol(b);v&&v.flags&e.default.SymbolFlags.Alias&&(v=this.checker?.getAliasedSymbol(v));let P=v?.valueDeclaration;
P&&e.default.isClassDeclaration(P)&&b!==P.name&&d(v)}e.default.isNewExpression(b)&&(d(this.symbol(this.unwrapped(b.expression))),s(this.checker?.getTypeAtLocation(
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
i)&&!i.modifiers?.some(P=>P.kind===e.default.SyntaxKind.PrivateKeyword))&&(c=!0);let g=e.default.isShorthandPropertyAssignment(s)||e.default.isPropertyAssignment(
s)?s.parent:void 0,k=g&&e.default.isObjectLiteralExpression(g)&&e.default.isCallExpression(g.parent)&&zo(g.parent.expression,g.getSourceFile(),this.checker),b=e.default.
isCallExpression(s)&&this.hasOwnCall(s)&&s.arguments[0]===m,v=e.default.isSpreadAssignment(s)&&r.values.every(P=>!!P&&typeof P=="object"&&!Array.isArray(P)&&Object.
values(P).every(M=>M===null||typeof M!="object"));!k&&!v&&!b&&this.objectReferenceUnsafe(m,r)&&(c=!0)}}return{...$e([r,...d]),dynamic:c||r.dynamic||d.some(m=>m.
dynamic)}}parameterValues(i,u){let r=i.parent,c=e.default.isArrowFunction(r)&&e.default.isVariableDeclaration(r.parent)&&e.default.isVariableDeclarationList(r.parent.
parent)&&r.parent.parent.flags&e.default.NodeFlags.Const?r.parent:e.default.isMethodDeclaration(r)&&r.modifiers?.some(b=>b.kind===e.default.SyntaxKind.PrivateKeyword)?
r:void 0;if(!c||this.exported(c)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let d=this.references(c),m=r.parameters.indexOf(i);if(!d.length)return{
values:[],dynamic:!0};let s=d.map(b=>e.default.isCallExpression(b.parent)&&b.parent.expression===b&&b.parent.arguments[m]?this.evaluate(b.parent.arguments[m],u):
{values:[],dynamic:!0}),g=$e(s),k=this.references(i).some(b=>this.written(this.accessUse(b))||g.values.some(v=>!!v&&typeof v=="object")&&this.objectReferenceUnsafe(
b,g));return{...g,dynamic:g.dynamic||k}}mapKeys(i,u){let r=this.symbol(i)?.valueDeclaration;if(!r||!(e.default.isVariableDeclaration(r)||e.default.isPropertyDeclaration(
r))||!r.initializer||!e.default.isNewExpression(r.initializer))return{values:[],dynamic:!0};if(this.exported(r)||(e.default.isVariableDeclaration(r)?!(e.default.
isVariableDeclarationList(r.parent)&&r.parent.flags&e.default.NodeFlags.Const):!r.modifiers?.some(m=>m.kind===e.default.SyntaxKind.PrivateKeyword)))return{values:[],
dynamic:!0};let c=this.symbol(r.initializer.expression);if(c?.name!=="Map"||!c.declarations?.some(m=>this.libraries.some(s=>Y(s,m.getSourceFile().fileName))))return{
values:[],dynamic:!0};if(r.initializer.arguments?.length)return{values:[],dynamic:!0};let d=[];for(let m of this.references(r)){let s=m.parent;if(!(e.default.isForOfStatement(
s)&&s.expression===m)){if(!e.default.isPropertyAccessExpression(s)||s.expression!==m||!e.default.isCallExpression(s.parent)||s.parent.expression!==s){d.push({values:[],
dynamic:!0});continue}s.name.text==="set"?(d.push(this.evaluate(s.parent.arguments[0],u)),e.default.isExpressionStatement(s.parent.parent)||d.push({values:[],dynamic:!0})):
["get","has","delete","clear","entries","keys","values"].includes(s.name.text)||d.push({values:[],dynamic:!0})}}return d.length?$e(d):{values:[],dynamic:!0}}evaluate(i,u=new Set,r){
if(!i||u.has(i)||u.size>40)return{values:[],dynamic:!0};let c=r?.(i);if(c)return c;u=new Set(u).add(i);let d=m=>this.evaluate(m,u,r);if(e.default.isStringLiteralLike(
i)||e.default.isNumericLiteral(i))return{values:[e.default.isNumericLiteral(i)?Number(i.text):i.text],dynamic:!1};if(i.kind===e.default.SyntaxKind.TrueKeyword||
i.kind===e.default.SyntaxKind.FalseKeyword)return{values:[i.kind===e.default.SyntaxKind.TrueKeyword],dynamic:!1};if(i.kind===e.default.SyntaxKind.NullKeyword)return{
values:[null],dynamic:!1};if(e.default.isIdentifier(i)&&i.text==="undefined"&&this.checker&&!this.checker.getSymbolAtLocation(i)?.declarations?.length)return{values:[
void 0],dynamic:!1};if(e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(
i)||e.default.isSatisfiesExpression(i))return d(i.expression);if(e.default.isConditionalExpression(i))return ci(d(i.condition),()=>d(i.whenTrue),()=>d(i.whenFalse));
if(e.default.isPrefixUnaryExpression(i)){let m=d(i.operand);return i.operator===e.default.SyntaxKind.ExclamationToken?{values:Pe(m.values).filter(s=>s!==Ee).map(
s=>!s),dynamic:m.dynamic}:[e.default.SyntaxKind.PlusToken,e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.TildeToken].includes(i.operator)?{values:m.values.
filter(s=>typeof s=="number").map(s=>i.operator===e.default.SyntaxKind.MinusToken?-s:i.operator===e.default.SyntaxKind.TildeToken?~s:s),dynamic:m.dynamic||!m.values.
every(s=>typeof s=="number")}:{values:[],dynamic:!0}}if(e.default.isBinaryExpression(i)){let m=d(i.left);if(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken)
return An(m,()=>d(i.right),"||");if(i.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken)return An(m,()=>d(i.right),"??");if(i.operatorToken.kind===
e.default.SyntaxKind.AmpersandAmpersandToken)return An(m,()=>d(i.right),"&&");let s=d(i.right);if([e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.AsteriskToken,
e.default.SyntaxKind.SlashToken,e.default.SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let g=[],k=!1;for(let b of Pe(m.values))for(let v of Pe(s.values)){
if(!it(b)||!it(v)){k=!0;continue}let P=Number(b),M=Number(v),Z=i.operatorToken.kind===e.default.SyntaxKind.MinusToken?P-M:i.operatorToken.kind===e.default.SyntaxKind.
AsteriskToken?P*M:i.operatorToken.kind===e.default.SyntaxKind.SlashToken?P/M:P%M;Number.isFinite(Z)?g.push(Z):k=!0}return{values:g.slice(0,128),dynamic:m.dynamic||
s.dynamic||k||!g.length||g.length>128}}if(i.operatorToken.kind===e.default.SyntaxKind.PlusToken)return di(m,s)}if(e.default.isTemplateExpression(i)){let m={values:[
i.head.text],dynamic:!1};for(let s of i.templateSpans){let g=d(s.expression),k=[],b=!1;for(let P of m.values)for(let M of Pe(g.values))it(M)?k.push(`${String(P)}${String(
M)}${s.literal.text}`):b=!0;g.dynamic&&k.push(...m.values,s.literal.text);let v=[];for(let P of Ze(m))for(let M of Ze(g))it(M)&&v.push(`${String(P)}${String(M)}${s.
literal.text}`);m={values:k.slice(0,128),dynamic:m.dynamic||g.dynamic||b||k.length>128,fragments:m.dynamic||g.dynamic||b,completeValues:v.slice(0,128)}}return m}
if(e.default.isArrayLiteralExpression(i)){let m=i.elements.map(g=>e.default.isSpreadElement(g)?d(g.expression):d(g)),s=m.flatMap(g=>g.values);return li.set(s,$e(
m)),{values:[s],dynamic:m.some(g=>g.dynamic),fragments:m.some(g=>g.fragments)}}if(e.default.isObjectLiteralExpression(i)){let m={},s=!1,g=!1;for(let k of i.properties){
if(e.default.isSpreadAssignment(k)){let P=d(k.expression);s||=P.dynamic,g||=!!P.fragments;for(let M of P.values)M&&typeof M=="object"&&!Array.isArray(M)&&Object.
assign(m,M);continue}let b=le(k.name);if(!b){s=!0;continue}let v=e.default.isPropertyAssignment(k)?d(k.initializer):e.default.isShorthandPropertyAssignment(k)?d(
k.name):{values:[],dynamic:!0};m[b]=Uo(v),s||=v.dynamic,g||=!!v.fragments}return{values:[m],dynamic:s,fragments:g}}if(e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.expression.kind===e.default.SyntaxKind.ThisKeyword&&i.arguments.length===0){let m=this.symbol(i.expression)?.valueDeclaration;if(m&&
e.default.isPropertyDeclaration(m)&&m.modifiers?.some(s=>s.kind===e.default.SyntaxKind.ReadonlyKeyword)){let s=i.parent;for(;s&&!e.default.isClassDeclaration(s);)
s=s.parent;if(s===m.parent)return this.computedMemberValue(m,u)}}if(e.default.isCallExpression(i)){let m=this.functionValue(i,u);if(m)return m}if(e.default.isElementAccessExpression(
i)){let m=d(i.expression),s=d(i.argumentExpression),g=[];for(let k of m.values)for(let b of s.values)k&&typeof k=="object"&&(typeof b=="string"||typeof b=="numb\
er")&&g.push(Object.hasOwn(k,b)?k[String(b)]:Ee);return{values:Pe(g).filter(k=>k!==Ee),dynamic:m.dynamic||s.dynamic||!g.length||g.includes(Ee)}}if(e.default.isPropertyAccessExpression(
i)){let m=d(i.expression),s=[];for(let g of m.values)g&&typeof g=="object"&&!Array.isArray(g)&&g[i.name.text]!==void 0&&s.push(g[i.name.text]);if(s.length)return{
values:s,dynamic:m.dynamic||s.includes(Ee)}}if(e.default.isIdentifier(i)||e.default.isPropertyAccessExpression(i)){let m=this.symbol(i);if(m&&m.flags&e.default.
SymbolFlags.Alias)try{m=this.checker.getAliasedSymbol(m)}catch{return{values:[],dynamic:!0}}let s=m?.valueDeclaration??m?.declarations?.[0];if(s&&this.bindings.
has(s)){let g=this.bindings.get(s),k=this.references(s).flatMap(b=>e.default.isBinaryExpression(b.parent)&&b.parent.left===b&&b.parent.operatorToken.kind===e.default.
SyntaxKind.EqualsToken?[d(b.parent.right)]:[]);return k.length?{...$e([g,...k]),dynamic:!0}:g}if(s&&e.default.isParameter(s))return this.parameterValues(s,u);if(s&&
e.default.isBindingElement(s)&&e.default.isArrayBindingPattern(s.parent)&&s.parent.elements[0]===s&&e.default.isVariableDeclaration(s.parent.parent)){let g=s.parent.
parent.parent;if(e.default.isVariableDeclarationList(g)&&e.default.isForOfStatement(g.parent))return this.mapKeys(g.parent.expression,u)}if(s&&e.default.isVariableDeclaration(
s)&&!s.initializer&&e.default.isVariableDeclarationList(s.parent)&&e.default.isForOfStatement(s.parent.parent)){let g=d(s.parent.parent.expression);return{values:g.
values.flatMap(k=>Array.isArray(k)?k:[]),dynamic:!(s.parent.flags&e.default.NodeFlags.Const)||g.dynamic||g.values.some(k=>!Array.isArray(k))}}if(s&&(e.default.isVariableDeclaration(
s)||e.default.isPropertyDeclaration(s)||e.default.isPropertyAssignment(s)))return this.declarationValue(s,u);if(!this.checker&&e.default.isIdentifier(i)){for(let g of i.
getSourceFile().statements)if(e.default.isVariableStatement(g)){for(let k of g.declarationList.declarations)if(e.default.isIdentifier(k.name)&&k.name.text===i.text)
return d(k.initializer)}}}return{values:[],dynamic:!0}}};function Ln(f){for(;e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f);)f=f.expression;
return f}function Xe(f,i,u=new Set){if(f=Ln(f),u.has(f)||u.size>40)return;if(u=new Set(u).add(f),!e.default.isObjectLiteralExpression(f)){let c=i.checker?.getSymbolAtLocation(
f);c?.flags&&c.flags&e.default.SymbolFlags.Alias&&(c=i.checker?.getAliasedSymbol(c));let d=c?.valueDeclaration;return d&&e.default.isVariableDeclaration(d)&&d.initializer&&
d.initializer!==f?Xe(d.initializer,i,u):void 0}let r=new Map;for(let c of f.properties)if(e.default.isPropertyAssignment(c)){let d=le(c.name);d&&r.set(d,c.initializer)}else
e.default.isShorthandPropertyAssignment(c)&&r.set(c.name.text,c.name);return r}function Se(f){return f.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
Se({values:i,dynamic:!1}):[])}var jo=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function Fs(f){let i=[],u=new Pn;for(let[r,c]of f){if(!r.endsWith(".ts"))continue;let d=e.default.createSourceFile(r,c,e.default.ScriptTarget.Latest,!0);for(let m of Ut(
d)){let s=ut(m);if(!s)continue;let g=Xe(s.expression,u),k=Se(u.evaluate(g?.get("selector")))[0];k&&i.push({file:r,name:m.name?.text??"(anonymous)",selector:k,kind:s.
kind})}}return i.sort((r,c)=>r.file.localeCompare(c.file)||r.name.localeCompare(c.name))}async function bs(f){let i=f.policy.checks;if(!i)return{status:"not_con\
figured",valid:!f.requireSourceChecks&&f.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let u=U.default.resolve(f.root),r=U.default.resolve(
u,f.config.output),c=new Map,d=[],m=[],s=0,g=new Set,k=t=>{let n=JSON.stringify([t.file,t.line,t.column,t.rule,t.source,t.message,t.severity]);g.has(n)||(g.add(
n),d.push(t))},b=new Map,v={policy:f.policy,emit:k,recordProperty(t,n){let a=b.get(t)??new Set;a.add(n),b.set(t,a)},checked:()=>{s++},utilities:await xo()},P=(t,n,a=0)=>({
file:Bt(u,t),text:n,offset:a}),M=(t,n,a,o="",p=0,l="error",y)=>k(Ge(P(t,o,p),n,l,a,l==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",y));async function Z(t){if(!Y(u,t)){M(t,"source-error","Source path escapes the project root.");return}let n=U.default.
relative(u,t).split(U.default.sep),a=u;try{for(let o of n)if(a=U.default.join(a,o),(await bt.default.lstat(a)).isSymbolicLink()){M(t,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await bt.default.stat(t)).isFile()){M(t,"source-error","Expected a source file.");return}return await bt.default.
readFile(t,"utf8")}catch(o){M(t,"source-error",`Cannot read source: ${o.message}`);return}}let K=[];for(let t of i.i18n?.dictionaries??[]){let n=U.default.resolve(
u,t.file),a=await Z(n);if(a!==void 0)try{K.push((0,Dn.readMessageDictionary)(a,t.complete))}catch(o){M(n,"source-error",`Cannot use message dictionary: ${o.message}`,
a)}}let z=i.i18n?(0,Dn.createMessageChecks)(i.i18n,K,{messages:new Map(Object.entries(Vo)),complete:!0}):void 0,Q=(t,n,a,o,p)=>(l,y,F,S,T,h,w=[],x={start:T,end:h})=>{
s++;let D=a.slice(x.start,x.end).trim(),A=(0,Le.withBaselineSubject)(Ge(P(t,n,o(T)),l,y,F,S,D),"i18n",F,D);k(p?(0,Le.withBaselineContext)(A,...p,...w):A)},se=[],
J=U.default.join(u,"angular.json"),re,oe=!1;try{await bt.default.lstat(J),oe=!0}catch(t){t.code!=="ENOENT"&&M(J,"source-error",`Cannot inspect Angular workspace\
: ${t.message}`)}if(oe){let t=await Z(J);if(t!==void 0)try{let n=(0,Le.workspaceSourceRoots)(J,t);n.length===1&&(re=n[0].styles);for(let{name:a,sourceRoot:o}of n){
let p=U.default.resolve(u,o),l=!Y(r,p)&&!U.default.relative(u,p).split(U.default.sep).some(F=>jt.has(F));if(l&&i.source_roots.some(F=>Y(U.default.resolve(u,F),p)))
continue;let y=i.excluded_projects?.find(F=>F.name===a);if(y)se.push({name:a,source_root:o,reason:y.reason});else{let F=l&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";k(Ge(P(J,t),"uncovered-project","warning",`Angular proj\
ect ${a} is outside the inspected source roots: ${o}.`,`${F} For an intentional exclusion, record ${JSON.stringify(a)} with a reason in checks.excluded_projects\
.`,a))}}}catch(n){M(J,"parse-error",n.message,t)}}async function ae(t){if(!Y(u,t))return M(t,"source-error","Source root escapes the project root."),0;if(Y(r,t)||
U.default.relative(u,t).split(U.default.sep).some(n=>jt.has(n)))return 0;try{let n=await bt.default.lstat(t);if(n.isSymbolicLink())return M(t,"source-error","Sy\
mlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let p of(await bt.default.readdir(t)).sort())o+=await ae(U.default.join(t,p));return o}
if(!n.isFile()||!hs.has(U.default.extname(t)))return 0;let a=await Z(t);return a===void 0?0:(c.set(t,a),1)}catch(n){return M(t,"source-error",`Cannot enumerate \
source: ${n.message}`),0}}for(let t of i.source_roots){let n=U.default.resolve(u,t);await ae(n)||M(n,"source-error","Configured source root contains no inspecta\
ble source files.")}let ce=[],ue=[];function G(t){let n=u;for(let a of U.default.relative(u,t).split(U.default.sep)){n=U.default.join(n,a);try{if(Re.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let X=i.local_component_roots===void 0?[u]:[];for(let t of i.local_component_roots??[]){let n=U.default.resolve(
u,t);if(!Y(u,n)||Y(r,n)||G(n)||U.default.relative(u,n).split(U.default.sep).some(a=>jt.has(a.toLowerCase()))){M(n,"source-error","Local component root must be a\
 project source directory without symlinks.");continue}try{if(Re.default.statSync(n).isDirectory()){X.push(n);continue}}catch{}M(n,"source-error","Local compone\
nt root is not an accessible source directory.")}function fe(t){return/\.d\.(?:ts|mts|cts)$/.test(t)||U.default.basename(t)==="package.json"}function he(t,n=!1){
let a=U.default.resolve(t);if(!n&&(fe(a)||/\.(?:js|mjs|cjs)$/.test(a))){let o=[...ce,...fe(a)?ue:[]].find(p=>Y(p,a));if(o)try{return Y(Re.default.realpathSync(o),
Re.default.realpathSync(a))}catch{return!0}}return!(!Y(u,a)||G(a)||!n&&Y(U.default.join(u,"node_modules"),a))}function de(t,n=!1){let a=U.default.resolve(t);if(!he(
a,n)){M(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=Re.default.readFileSync(
a,"utf8");return!n&&Y(u,a)&&!Y(U.default.join(u,"node_modules"),a)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(a)&&!fe(a)&&wt(a,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&M(a,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function ye(t,n=!1){let a=U.default.resolve(t);if(!he(a,n))return(n||Re.default.
existsSync(a))&&M(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return Re.default.statSync(
a).isFile()}catch{return!1}}function Te(t,n=!1){let a=U.default.resolve(t);if(!n&&[...ce,...ue].some(o=>Y(o,a)))try{return[...ce,...ue].some(o=>Y(Re.default.realpathSync(
o),Re.default.realpathSync(a)))&&Re.default.statSync(a).isDirectory()}catch{return!1}if(!Y(u,a)||G(a))return!1;try{return Re.default.statSync(a).isDirectory()}catch{
return!1}}let ve={useCaseSensitiveFileNames:e.default.sys.useCaseSensitiveFileNames,readFile:t=>de(t,!0),fileExists:t=>ye(t,!0),readDirectory:t=>(Te(t,!0)||M(U.default.
resolve(t),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},ot=new Set;function wt(t,n){if(ot.has(t))return;ot.
add(t);let a=e.default.createSourceFile(t,n,e.default.ScriptTarget.Latest,!0),o=l=>{(l.startsWith(".")||U.default.isAbsolute(l))&&!he(U.default.resolve(U.default.
dirname(t),l))&&M(t,"source-error",`Imported application source is outside the project or symlinked: ${l}`)};function p(l){(e.default.isImportDeclaration(l)||e.default.
isExportDeclaration(l))&&l.moduleSpecifier&&e.default.isStringLiteralLike(l.moduleSpecifier)&&o(l.moduleSpecifier.text),e.default.isImportTypeNode(l)&&e.default.
isLiteralTypeNode(l.argument)&&e.default.isStringLiteralLike(l.argument.literal)&&o(l.argument.literal.text),e.default.isCallExpression(l)&&l.expression.kind===
e.default.SyntaxKind.ImportKeyword&&l.arguments[0]&&e.default.isStringLiteralLike(l.arguments[0])&&o(l.arguments[0].text),e.default.forEachChild(l,p)}p(a);for(let l of a.
referencedFiles)o(l.fileName.startsWith(".")?l.fileName:"./"+l.fileName)}for(let[t,n]of c)t.endsWith(".ts")&&wt(t,n);let Fe={target:e.default.ScriptTarget.Latest,
module:e.default.ModuleKind.ESNext,moduleResolution:e.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let t=U.default.
resolve(u,i.tsconfig),n=await Z(t);if(n!==void 0){let a=e.default.parseConfigFileTextToJson(t,n);if(a.error)M(t,"parse-error",e.default.flattenDiagnosticMessageText(
a.error.messageText,`
`),n);else{let o=e.default.parseJsonConfigFileContent(a.config,ve,U.default.dirname(t));Fe=o.options;for(let p of o.errors)p.code!==18003&&M(t,"parse-error",e.default.
flattenDiagnosticMessageText(p.messageText,`
`),n)}}}let De=e.default.createCompilerHost(Fe),ke=t=>De.getCanonicalFileName(U.default.normalize(t)),We=new Set([...c.keys()].map(ke)),Oe=t=>We.has(ke(t)),Ue=e.default.
getDefaultLibFilePath(Fe),Ce,Je=U.default.join(u,"node_modules");try{Re.default.statSync(Je).isDirectory()&&ce.push(Je,Re.default.realpathSync(Je))}catch{}if(Re.default.
existsSync(Ue)&&(Ce=U.default.dirname(Ue)),Ce&&Y(u,Ce)&&!Y(Je,Ce)&&G(Ce)&&(M(Ce,"source-error","Packaged TypeScript library roots cannot traverse a source symli\
nk."),Ce=void 0),Ce){try{ue.push(Ce,Re.default.realpathSync(Ce))}catch{}De.getDefaultLibFileName=t=>U.default.join(Ce,U.default.basename(e.default.getDefaultLibFilePath(
t))),De.getDefaultLibLocation=()=>Ce}else!Fe.noLib&&[...c.keys()].some(t=>t.endsWith(".ts"))&&M([...c.keys()].find(t=>t.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let Et=t=>{let n=U.default.resolve(t);return Y(u,n)&&!Y(Je,n)&&!G(
n)?!0:[...ce,...ue].some(a=>Y(a,n))&&(Te(n)||ye(n))},Nn=[...Fe.typeRoots??[],...Fe.rootDirs??[],...Fe.baseUrl?[Fe.baseUrl]:[]],Kt=Fe.baseUrl??(typeof Fe.pathsBasePath==
"string"?Fe.pathsBasePath:i.tsconfig?U.default.dirname(U.default.resolve(u,i.tsconfig)):u);for(let t of Object.values(Fe.paths??{}))for(let n of t)Nn.push(U.default.
resolve(Kt,n.split("*")[0]||"."));for(let t of Nn)Et(t)||M(U.default.resolve(t),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(De.readFile=t=>de(t),De.fileExists=t=>ye(t),De.directoryExists=t=>Te(t),De.realpath=t=>Y(u,t)&&!Y(Je,t)?t:he(t)?(()=>{
try{return Re.default.realpathSync(t)}catch{return t}})():t,De.getDirectories=t=>Te(t)?Re.default.readdirSync(t,{withFileTypes:!0}).filter(n=>Te(U.default.join(
t,n.name))).map(n=>n.name):[],De.readDirectory=()=>[],De.getCurrentDirectory=()=>u,Ce)for(let t of Fe.lib??[])ye(U.default.join(Ce,t))||M(U.default.join(Ce,t),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let xe=e.default.createProgram([...c.keys()].filter(
t=>t.endsWith(".ts")),Fe,De),R=xe.getTypeChecker(),O=new Pn(R,ue,void 0,void 0,xe.getSourceFiles().filter(t=>!t.isDeclarationFile&&!Y(Je,t.fileName))),pt=U.default.
join(r,"angular"),pi=t=>t.text.startsWith(".")&&Y(pt,U.default.resolve(U.default.dirname(t.getSourceFile().fileName),t.text))||(R.getSymbolAtLocation(t)?.declarations?.
some(n=>Y(pt,U.default.resolve(n.getSourceFile().fileName)))??!1),fi=e.default.createModuleResolutionCache(u,De.getCanonicalFileName,Fe);function mi(t,n,a){return e.default.
resolveModuleName(t,n.fileName,Fe,De,fi,void 0,e.default.getModeForUsageLocation(n,a,Fe)).resolvedModule}let qo=No({angularOutput:pt,config:f.config,compilerHost:De,
compilerOptions:Fe,resolutionCache:fi,checker:R,fileKey:ke,within:Y,resolveModule:mi,projectPath:t=>Bt(u,t),reviewValueImport(t,n,a){/^(motion|motion-dom|framer-motion|animejs|ola|shifty|tweenjs)(?:\/|$)/.
test(n.text)&&(a&&!a.isExternalLibraryImport||(s++,k(Ge(P(t.fileName,t.text,n.getStart(t)),"unresolved","warning",`Review the direct motion engine reference to \
'${n.text}'. Angular component approvals do not cover this API.`,"Prefer the generated motion entry. Check dependency approval and reduced motion for specialist\
 integrations.",n.getText(t)))))},warn(t,n,a,o){k(Ge(P(t.fileName,t.text,n.getStart(t)),"generated-internal-import","warning",a,o,n.getText(t)))}});for(let t of xe.
getSourceFiles())Oe(t.fileName)&&qo(t);function gi(t){let n=O.evaluate(t.right);return[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.
SyntaxKind.AmpersandAmpersandEqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken].includes(t.operatorToken.kind)?n:t.operatorToken.kind===e.default.SyntaxKind.
PlusEqualsToken?di({values:[],dynamic:!0},n):{values:[],dynamic:!0}}function hi(t){if(Ro(t)){let n;return{target:t.left,value:()=>n??=gi(t)}}if(ys(t))return{target:t.
operand,value:()=>({values:[],dynamic:!0})}}function yi(t,n){let a=le(n.name),o=t.arguments.length?O.evaluate(t.arguments[0]):{values:a===void 0?[]:[a],dynamic:a===
void 0},p=Pe(o.values);return{values:p.filter(l=>typeof l=="string").map(l=>/^attr\.(style|class|id)$/.exec(l)?.[1]??l),dynamic:o.dynamic||p.some(l=>typeof l!="\
string")}}for(let t of xe.getSyntacticDiagnostics())t.file&&Oe(t.file.fileName)&&M(t.file.fileName,"parse-error",e.default.flattenDiagnosticMessageText(t.messageText,
`
`),t.file.text,t.start??0);let zt=[],ft=t=>ce.some(n=>Y(n,t))||Y(u,t)&&U.default.relative(u,t).split(U.default.sep).includes("node_modules"),Fi={...Fe,paths:void 0,
baseUrl:void 0},$o=e.default.createModuleResolutionCache(u,De.getCanonicalFileName,Fi),In=new Map,qt=t=>t&&t.flags&e.default.SymbolFlags.Alias?R.getAliasedSymbol(
t):t;function Ho(t,n){let a=In.get(t);if(a!==void 0)return a;if(In.set(t,!1),t.text.startsWith(".")||U.default.isAbsolute(t.text)||!n.declarations?.some(S=>e.default.
isSourceFile(S)&&ft(S.fileName)))return!1;let o=t.getSourceFile(),p=mi(t.text,o,t);if(!p||!ft(p.resolvedFileName))return!1;let l=Fe.paths||Fe.baseUrl?e.default.
resolveModuleName(t.text,o.fileName,Fi,De,$o,void 0,xe.getModeForUsageLocation(o,t)).resolvedModule:p,y=l?.packageId?.name,F=!!l?.isExternalLibraryImport&&l.resolvedFileName===
p.resolvedFileName&&!!y&&(t.text===y||t.text.startsWith(y+"/"));return In.set(t,F),F}function Tt(t,n,a,o){if(!e.default.isStringLiteralLike(t)||o.has(t))return[];
let p=R.getSymbolAtLocation(t);if(!p||qt(R.getExportsOfModule(p).find(T=>T.name===n))!==a)return[];if(Ho(t,p))return[{surface:{specifier:t,module:p},export:n}];
let l=new Set(o).add(t),y=[],F=[],S=!1;for(let T of p.declarations??[])if(e.default.isSourceFile(T))for(let h of T.statements){if(n==="default"&&e.default.isExportAssignment(
h)&&!h.isExportEquals){S=!0,y.push(...vi(Ln(h.expression),a,l));continue}if(!(!e.default.isExportDeclaration(h)||h.isTypeOnly)&&(!h.exportClause&&h.moduleSpecifier&&
n!=="default"&&F.push(h.moduleSpecifier),!(!h.exportClause||!e.default.isNamedExports(h.exportClause))))for(let w of h.exportClause.elements)w.name.text===n&&(S=
!0,!w.isTypeOnly&&(h.moduleSpecifier?y.push(...Tt(h.moduleSpecifier,(w.propertyName??w.name).text,a,l)):y.push(...bi(R.getExportSpecifierLocalTargetSymbol(w),a,
l))))}return S?y:F.flatMap(T=>Tt(T,n,a,l))}function bi(t,n,a){let o=[];for(let p of t?.declarations??[])e.default.isImportSpecifier(p)&&!p.isTypeOnly&&!p.parent.
parent.isTypeOnly?o.push(...Tt(p.parent.parent.parent.moduleSpecifier,(p.propertyName??p.name).text,n,a)):e.default.isImportClause(p)&&!p.isTypeOnly&&o.push(...Tt(
p.parent.moduleSpecifier,"default",n,a));return o}function vi(t,n,a=new Set){let o=e.default.isPropertyAccessExpression(t)?t.expression:e.default.isQualifiedName(
t)?t.left:void 0;if(!o){let F=e.default.isIdentifier(t)?O.symbol(t):R.getSymbolAtLocation(t);return bi(F,n,a)}let p=e.default.isPropertyAccessExpression(t)?t.name.
text:t.right.text,l=R.getSymbolAtLocation(o),y=new Set;for(;l&&!y.has(l);){y.add(l);for(let F of l.declarations??[]){if(e.default.isNamespaceImport(F)&&!F.parent.
isTypeOnly)return Tt(F.parent.parent.moduleSpecifier,p,n,a);if(e.default.isNamespaceExport(F)&&F.parent.moduleSpecifier&&!F.parent.isTypeOnly)return Tt(F.parent.
moduleSpecifier,p,n,a)}l=l.flags&e.default.SymbolFlags.Alias?R.getImmediateAliasedSymbol(l):void 0}return[]}let Go=t=>i.approved_components.some(n=>n.module===t.
module&&n.export===t.export),rn=new ee.DomElementSchemaRegistry;for(let t of xe.getSourceFiles())for(let n of Ut(t)){let a=ut(n,R),o,p=a?.kind;if(a){let w=Xe(a.
expression,O),x=w?.get("selector");o=Se(O.evaluate(x))[0],a.kind==="component"&&w&&(!x||o==="")&&(o=rn.getDefaultComponentElementName())}if(!o)for(let w of n.members){
if(!e.default.isPropertyDeclaration(w)||!w.type||!e.default.isTypeReferenceNode(w.type))continue;let x=le(w.name);if(x!=="\u0275cmp"&&x!=="\u0275dir")continue;p=
x==="\u0275cmp"?"component":"directive";let D=w.type.typeArguments?.[1];D&&e.default.isLiteralTypeNode(D)&&e.default.isStringLiteral(D.literal)&&(o=D.literal.text)}
if(!o||!p)continue;let l=Y(r,t.fileName)||f.policy.generated_components.some(w=>w.name===n.name?.text&&w.selector===o&&ke(t.fileName)===ke(U.default.resolve(u,w.
file))),y=ft(t.fileName)&&/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(t.fileName.replaceAll("\\","/")),F=!!a&&!t.isDeclarationFile&&!ft(t.fileName)&&
he(t.fileName)&&!U.default.relative(u,t.fileName).split(U.default.sep).some(w=>jt.has(w.toLowerCase()))&&X.some(w=>Y(w,t.fileName)),S=l?"generated":y?"angular":
F?"application":ft(t.fileName)?"external":"unknown",T=Oe(t.fileName)?"inside":F?"outside":"not-applicable",h=S==="application"&&T==="outside"?i.unchecked_local_components??
"error":S==="generated"||S==="angular"||S==="application"?"allow":"error";zt.push({file:t.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:p,node:n,ownership:S,
inspection:T,usage:h})}for(let t of f.policy.generated_components)zt.some(n=>n.ownership==="generated"&&ke(n.file)===ke(U.default.resolve(u,t.file))&&n.selector===
t.selector&&n.name===t.name)||zt.push({...t,ownership:"generated",inspection:"not-applicable",usage:"allow"});function Si(t){return St(t).some(n=>e.default.isCallExpression(
n.expression)&&Be(n.expression.expression,t.getSourceFile(),R)==="Pipe")?!0:t.members.some(n=>{if(!e.default.isPropertyDeclaration(n)||le(n.name)!=="\u0275pipe"||
!n.type||!e.default.isTypeReferenceNode(n.type))return!1;let a=n.type.typeName;if(e.default.isIdentifier(a))return Be(a,t.getSourceFile(),R)==="\u0275\u0275PipeDeclaratio\
n";if(e.default.isQualifiedName(a)&&e.default.isIdentifier(a.left)){for(let o of t.getSourceFile().statements)if(e.default.isImportDeclaration(o)&&e.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&e.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===a.left.text&&a.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let xi=new Map(zt.filter(t=>t.node).map(t=>[t.node,t]));
function Vn(t){for(let n of St(t)){let a=n.expression;if(e.default.isCallExpression(a)&&Be(a.expression,t.getSourceFile(),R)==="NgModule")return a}}function wi(t){
if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t)||e.default.isNonNullExpression(t))return t.expression;
if(!e.default.isCallExpression(t)||t.arguments.length!==1||Be(t.expression,t.getSourceFile(),R)!=="forwardRef")return;let n=Ln(t.arguments[0]);if(!e.default.isArrowFunction(
n)&&!e.default.isFunctionExpression(n))return;if(!e.default.isBlock(n.body))return n.body;let[a]=n.body.statements;if(n.body.statements.length===1&&e.default.isReturnStatement(
a))return a.expression}function Ei(t){if(t){if(e.default.isVariableDeclaration(t))return t.initializer;if(e.default.isExportAssignment(t)&&!t.isExportEquals)return t.
expression}}function st(t,n,a=new Set,o=[],p=!1){if(a.has(t)){p&&(n.incompleteModule=!0);return}let l=new Set(a).add(t);if(e.default.isArrayLiteralExpression(t)||
e.default.isTupleTypeNode(t)){for(let j of t.elements)st(e.default.isSpreadElement(j)?j.expression:j,n,l,o,p);return}let y=wi(t);if(y){st(y,n,l,o,p);return}if(p&&
e.default.isCallExpression(t)&&e.default.isPropertyAccessExpression(t.expression)){let j=t.expression.expression,V=qt(R.getSymbolAtLocation(j)),$=R.getTypeAtLocation(
t).getProperty("ngModule"),_=$&&R.getTypeOfSymbolAtLocation($,t).getConstructSignatures();if(V&&_?.length===1&&_[0].getReturnType().getSymbol()===V){st(j,n,l,o,
p);return}}if(t.kind===e.default.SyntaxKind.NeverKeyword)return;let F=e.default.isTypeQueryNode(t)?t.exprName:e.default.isTypeReferenceNode(t)?t.typeName:t,S=qt(
e.default.isIdentifier(F)||e.default.isPropertyAccessExpression(F)?O.symbol(F):R.getSymbolAtLocation(F)),T=S?.valueDeclaration??S?.declarations?.[0],h=Ei(T);if(h){
st(h,n,l,o,p);return}if(!S||!T||!e.default.isClassDeclaration(T)){p&&(n.incompleteModule=!0);return}let w=xi.get(T),x=ft(T.getSourceFile().fileName)?vi(F,S):[];
if(w){let j=n.declarations.get(w)??[];for(let V of x)j.push({module:V.surface.specifier.text,export:V.export});for(let V of o)for(let $ of R.getExportsOfModule(
V.module))qt($)===S&&j.push({module:V.specifier.text,export:$.name});n.declarations.set(w,j);return}let D=[...o,...x.map(j=>j.surface)];for(let j of T.members)if(e.default.
isPropertyDeclaration(j)&&le(j.name)==="\u0275mod"&&j.type&&e.default.isTypeReferenceNode(j.type)){let V=j.type.typeArguments?.[3];V?st(V,n,l,D,p):p&&(n.incompleteModule=
!0);return}let A=Vn(T);if(A){let j=A.arguments[0];if(!j)return;let V=Xe(j,O),$=V?.get("exports");$?st($,n,l,D,!0):V||(n.incompleteModule=!0);return}p&&!Si(T)&&(n.
incompleteModule=!0)}let Ti=()=>({declarations:new Map,incompleteModule:!1}),ki=new Map;for(let t of xe.getSourceFiles())if(!(t.isDeclarationFile||ft(t.fileName)))
for(let n of Ut(t)){let a=Vn(n)?.arguments[0],o=a&&Xe(a,O),p=o?.get("declarations");if(!p)continue;let l=Ti();st(p,l,void 0,void 0,!0);let y=[...l.declarations.
keys()],F=o?.get("imports");F&&st(F,l,void 0,void 0,!0);for(let S of y)S.node&&ki.set(S.node,l)}let Ci=new Map;function Ai(t,n){let a=Ci.get(t);if(a)return a;let o=n?.
get("imports"),p=ki.get(t),l=p??Ti();o&&!p&&st(o,l);let y=xi.get(t);!p&&y?.kind==="component"&&l.declarations.set(y,[]);let F=n?.get("standalone");return!p&&F&&
O.evaluate(F).values.includes(!1)&&(l.incompleteModule=!0),Ci.set(t,l),l}let Li=new ee.SelectorMatcher,Pi=new Map;for(let t of zt)try{let n=ee.CssSelector.parse(
t.selector);Li.addSelectables(n,t),t.node&&Pi.set(t.node,n)}catch{Oe(t.file)&&M(t.file,"parse-error",`Invalid Angular selector ${t.selector}.`)}let Rn="Check th\
e template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function Di(t,n,a=!1){let o=(0,ee.createCssSelectorFromNode)(
t),p=new Set,l=!1;return Li.match(o,(y,F)=>{F.kind==="directive"&&F.ownership==="angular"&&y.element&&y.element===o.element&&n?.declarations.get(F)?.some(S=>/^@angular\/(core|common|forms|router)$/.
test(S.module))&&(l=!0),(n?.declarations.has(F)||!F.node||a&&(F.inspection==="inside"||F.ownership!=="application"))&&p.add(F)}),{matches:p,angularElement:l}}let un=new Set,
Ni=new Set,et=new Set,ln=new Map,Mn=new Map,On=new Set,jn=new Set,Ii=new Map;function Ne(t,n,a,o,p){M(t,"unresolved",o,n,a,"warning",p)}function Ae(t,n,a,o,p="",l=v,y=et){
let F=new Set,S=new Set(Ze(t)),T=!!t.fragments,h={...l,separateLiteralValues:l.separateLiteralValues||!!(t.dynamic&&t.fragments),emit:x=>{let D=x;if(T){let j=/Concrete value (.+?) in /.
exec(x.message)?.[1]??"",V=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(j);(x.rule==="parse-error"||x.rule==="literal-token"&&!V||x.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(x.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(x.source)))&&(D={...x,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+x.message})}if(t.fragments){let j=x.source.slice(
x.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(x.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(j))){let $=a.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(x.source)?.[0]||n,_=D.rule==="literal-token"?/Concrete value (.+?) in /.exec(D.message)?.[1]:void 0,
H=_?`${$}:(dynamic expression; fixed ${_})`:`${$}:(dynamic expression)`;D={...D,source:l===v?`${o.text.slice(o.offset).split(`
`)[0]} :: ${H}`:H}}}let A=`${D.file}:${D.line}:${D.column}:${D.rule}:${D.message}:${D.source}`;t.dynamic&&T&&D.rule==="unresolved"||F.has(A)||(F.add(A),l.emit(D))}};
for(let x of t.values)if(T=!!t.fragments&&!S.has(x),!(x===Ee||x===null||x===void 0||typeof x=="boolean")&&!(T&&typeof x=="string"&&jo.test(x))){if(Array.isArray(
x)){T=!1,Ae(li.get(x)??{values:x,dynamic:!1,fragments:t.fragments,completeValues:S.has(x)?x:void 0},n,a,o,p,h,y);continue}if(typeof x=="object"){T=!1;for(let[D,
A]of Object.entries(x)){if(n==="class"){nt(A)&&(0,be.checkClasses)(D,o,h,y);continue}Ae(Wt(A),"style",D,o,"",h,y)}}else n==="class"?(0,be.checkClasses)(String(x),
o,h,y):n==="css"?(0,be.checkCSS)(String(x),o,h):(0,be.checkStyle)(a.replace(/^--%NS%/,"--"),String(x)+p,o,h)}let w=n==="class"&&t.classDomain&&Eo(t.classDomain,
{utilities:l.utilities,resolveComputed:x=>O.computedCallBody(x),isTrustedInputRead:x=>O.trustedInputRead(x),intrinsicRegExpTestIntact:O.classGuardIntact()});t.dynamic&&
!w&&l.emit(Ge(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function Ke(t){for(;e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t);)t=t.expression;return t}function Vi(t){let n=R.getNonNullableType(R.getTypeAtLocation(
t));function a(p,l=0){if(l>32)return!1;let y=T=>a(T,l+1);if(p.isUnion())return p.types.every(y);if(p.isIntersection())return p.types.some(y);if(p.flags&e.default.
TypeFlags.TypeParameter){let T=R.getBaseConstraintOfType(p);return!!T&&y(T)}let F=p.getSymbol();return F?.name==="Element"&&F.declarations?.some(T=>{let h=T.getSourceFile().
fileName;return e.default.isInterfaceDeclaration(T)&&U.default.basename(h)==="lib.dom.d.ts"&&ue.some(w=>Y(w,h))})?!0:(F&&F.flags&(e.default.SymbolFlags.Class|e.default.
SymbolFlags.Interface)?R.getDeclaredTypeOfSymbol(F):p).getBaseTypes()?.some(y)??!1}let o=R.getPropertyOfType(n,"animate")?.declarations;return!!o?.length&&a(n)&&
o.every(p=>{let l=p.getSourceFile().fileName;return e.default.isMethodSignature(p)&&U.default.basename(l)==="lib.dom.d.ts"&&ue.some(y=>Y(y,l))})}function _o(t,n){
s++;let a=new Map([["duration","animation-duration"],["delay","animation-delay"],["endDelay","animation-delay"],["easing","animation-timing-function"]]),o=!1;function p(L,C){
let B=a.get(L);if(B){o||=C.dynamic;for(let I of Ze(C))I==null||L==="duration"&&I==="auto"||(typeof I=="number"&&L!=="easing"?(0,be.checkStyle)(B,I+"ms",n,v):typeof I==
"string"?(0,be.checkStyle)(B,I,n,v):o=!0)}}let l={values:[],dynamic:!0},y={definite:!1,value:l};function F(L){let C=L.filter(B=>B!==void 0);if(C.length)return{definite:C.
length===L.length&&C.every(B=>B.definite),value:$e(C.map(B=>B.value))}}function S(L){for(;!e.default.isStatement(L);){if(e.default.isFunctionLike(L)||e.default.
isSourceFile(L))return;L=L.parent}return L}function T(L){return e.default.isBinaryExpression(L)&&(L.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken||
L.operatorToken.kind===e.default.SyntaxKind.BarBarToken||L.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken)}function h(L,C,B){let I=S(C),W=I&&
S(L)?.parent===I.parent&&(e.default.isBlock(I.parent)||e.default.isSourceFile(I.parent))?I.parent:void 0,N=new Map,E=new Set;function q(we,rt){return E.size>=128||
E.has(we)||O.exported(we)?!1:(E.add(we),O.references(we).every(tt=>{let Ve=O.accessUse(tt);for(;!pe(Ke(Ve),R)&&(e.default.isConditionalExpression(Ve.parent)&&Ve.
parent.condition!==Ve||T(Ve.parent));)Ve=O.accessUse(Ve.parent);let ht=S(Ve),Vt=!!I&&!!W&&ht?.parent===W;if(Vt&&ht.pos>=I.end)return!0;let Rt=Ke(Ve);if(O.written(
Ve)){let yt=Ve.parent,ii=pe(Rt,R),oi=B?Rt===tt?"value":void 0:ii&&Ke(ii.receiver)===tt?ii.name:void 0;if(!rt||!Vt||!e.default.isExpressionStatement(ht)||!e.default.
isBinaryExpression(yt)||yt.operatorToken.kind!==e.default.SyntaxKind.EqualsToken||Ke(ht.expression)!==yt||oi===void 0)return!1;if(ht===I)return yt.right.pos<=C.
pos&&C.end<=yt.right.end;let co=N.get(oi);return(!co||co.pos<yt.right.pos)&&N.set(oi,yt.right),!0}if(B)return!0;if(e.default.isPropertyAccessExpression(Rt)||e.default.
isElementAccessExpression(Rt))return!(e.default.isCallExpression(Ve.parent)&&Ve.parent.expression===Ve);let Qe=Ve.parent;if(e.default.isSpreadAssignment(Qe))return!0;
if(e.default.isVariableDeclaration(Qe)&&e.default.isIdentifier(Qe.name)&&Qe.initializer===Ve&&e.default.isVariableDeclarationList(Qe.parent)&&Qe.parent.flags&e.default.
NodeFlags.Const)return q(Qe,rt&&Ke(Ve)===tt);if(!e.default.isCallExpression(Qe)||Qe.arguments[1]!==Ve)return!1;let lo=pe(Ke(Qe.expression),R);return lo?.name===
"animate"&&Vi(lo.receiver)}))}if(!q(L,!0))return;let me=L.initializer&&Ke(L.initializer);if(!(!B&&N.size&&(!me||!e.default.isObjectLiteralExpression(me)||me.properties.
some(we=>e.default.isGetAccessorDeclaration(we)||e.default.isSetAccessorDeclaration(we)))))return N}let w=128,x=new Map,D=new Set,A=new Set;function j(L){D.has(
L)&&A.add(L),D.add(L)}function V(L){let C=_(L);return C.dynamic&&j(L),C}function $(L){let C=O.symbol(L);C&&C.flags&e.default.SymbolFlags.Alias&&(C=R.getAliasedSymbol(
C));let B=C?.valueDeclaration;return B&&e.default.isVariableDeclaration(B)&&e.default.isVariableDeclarationList(B.parent)?B:void 0}function _(L){return--w<0?l:O.
evaluate(L,new Set,C=>{if(e.default.isConditionalExpression(C))return ci(V(C.condition),()=>_(C.whenTrue),()=>_(C.whenFalse));if(e.default.isIdentifier(C)){let W=$(
C)??O.symbol(C)?.valueDeclaration;if(!W)return C.text==="undefined"?void 0:l;if(x.has(W))return Wt(x.get(W));let N=l;if(e.default.isVariableDeclaration(W))if(W.
parent.flags&e.default.NodeFlags.Const)N=_(W.initializer);else{let E=h(W,C,!0);E&&(N=_(E.get("value")??W.initializer))}return(N.dynamic||N.values.length>1)&&R.getTypeAtLocation(
C).flags&e.default.TypeFlags.BooleanLike&&j(W),N}if(e.default.isArrayLiteralExpression(C)||e.default.isObjectLiteralExpression(C)||e.default.isCallExpression(C))
return l;let B=pe(C,R);if(!B)return;if(B.name===void 0)return l;let I=H(B.receiver,B.name,!0,C);return I?I.definite?I.value:$e([I.value,Wt(void 0)]):Wt(void 0)})}
function H(L,C,B=!1,I=L){if(--w<0)return y;if(L=Ke(L),e.default.isIdentifier(L)){let W=$(L);if(W?.initializer&&!(R.getTypeAtLocation(L).flags&e.default.TypeFlags.
NumberLike)){if(!(W.parent.flags&e.default.NodeFlags.Const))return y;let N=Ke(W.initializer);if(e.default.isIdentifier(N))return H(N,C,B,I);let E=h(W,I,!1);if(!E)
return y;let q=E.get(C);return q?{definite:!0,value:_(q)}:H(N,C,B,I)}}if(e.default.isConditionalExpression(L)||T(L)&&L.operatorToken.kind===e.default.SyntaxKind.
AmpersandAmpersandToken){let[W,N,E]=e.default.isConditionalExpression(L)?[L.condition,L.whenTrue,L.whenFalse]:[L.left,L.right,void 0],q=V(W),me=Pe(q.values),we=[];
return(q.dynamic||me.some(Boolean))&&we.push(H(N,C,B,I)),(q.dynamic||me.some(rt=>!rt))&&we.push(E?H(E,C,B,I):void 0),F(we)}if(T(L)){let W=Ke(L.left),N=e.default.
isIdentifier(W)?$(W):void 0,E=N?.initializer&&N.parent.flags&e.default.NodeFlags.Const?Ke(N.initializer):W;if(e.default.isObjectLiteralExpression(E))return H(W,
C,B,I)}if(e.default.isObjectLiteralExpression(L)){let W;for(let N=L.properties.length-1;N>=0;N--){let E=L.properties[N],q;if(e.default.isSpreadAssignment(E))q=H(
E.expression,C,!0,E.expression);else{let me=e.default.isComputedPropertyName(E.name)?He(E.name.expression,R):le(E.name);me===void 0?q=y:me===C&&(q={definite:!0,
value:_(e.default.isPropertyAssignment(E)?E.initializer:e.default.isShorthandPropertyAssignment(E)?E.name:void 0)})}if(q&&(W=W?{definite:q.definite,value:$e([q.
value,W.value])}:q,W.definite))break}return W}return B?y:C==="duration"?{definite:!0,value:_(L)}:void 0}function ne(L){w=128,D.clear(),A.clear();let C=H(t,L);if(w>=
0&&(!C||!A.size))return C;let I=[...w<0?D:A].find(E=>(e.default.isVariableDeclaration(E)||e.default.isParameter(E))&&!O.references(E).some(q=>O.written(O.accessUse(
q))));if(!I||x.size>=4)return y;x.set(I,!0);let W=ne(L);x.set(I,!1);let N=ne(L);return x.delete(I),F([W,N])}for(let L of a.keys()){let C=ne(L);C&&p(L,C.value)}o&&
k(Ge(n,"unresolved","warning","Cannot fully resolve Element.animate timing. Known literal branches were inspected.","Check the timing against the active motion \
tokens and the reduced-motion preference."))}function _e(t,n,a=0){if(!t||a>40)return{values:[],dynamic:!0};let o=p=>_e(p,n,a+1);switch(Oo.get(t.constructor)){case"\
ASTWithSource":return o(t.ast);case"PrefixNot":{let p=o(t.expression);return{values:Pe(p.values).filter(l=>l!==Ee).map(l=>!l),dynamic:p.dynamic}}case"LiteralPri\
mitive":return{values:[t.value],dynamic:!1};case"LiteralArray":{let p=t.expressions.map(o),l=p.flatMap(y=>y.values);return li.set(l,$e(p)),{values:[l],dynamic:p.
some(y=>y.dynamic),fragments:p.some(y=>y.fragments)}}case"LiteralMap":{let p={},l=!1,y=!1;return t.keys.forEach((F,S)=>{let T=o(t.values[S]);p[F.key]=Uo(T),l||=
T.dynamic,y||=!!T.fragments}),{values:[p],dynamic:l,fragments:y}}case"Conditional":return ci(o(t.condition),()=>o(t.trueExp),()=>o(t.falseExp));case"Call":{let p=t.
receiver;if(p instanceof ee.PropertyRead&&(p.receiver instanceof ee.ImplicitReceiver||p.receiver instanceof ee.ThisReceiver)){let l=n.get(p.name);if(l&&e.default.
isPropertyDeclaration(l.parent)&&!t.args.length)return O.computedMemberValue(l.parent);if(l&&e.default.isMethodDeclaration(l.parent))return O.methodValue(l.parent,
t.args.map(o))}return{values:[],dynamic:!0}}case"Binary":{let p=o(t.left);if(["||","??","&&"].includes(t.operation))return An(p,()=>o(t.right),t.operation);let l=o(
t.right);return t.operation==="+"?di(p,l):{values:[],dynamic:!0}}case"PropertyRead":if((t.receiver instanceof ee.ImplicitReceiver||t.receiver instanceof ee.ThisReceiver)&&
n.has(t.name)){let p=n.get(t.name);return e.default.isPropertyDeclaration(p.parent)?O.declarationValue(p.parent):O.evaluate(p)}return{values:[],dynamic:!0};case"\
Interpolation":{let p=t.expressions.map(o);return{values:[...t.strings.filter(l=>l.trim()),...p.flatMap(l=>l.values)],dynamic:!0,fragments:!0}}default:return{values:[],
dynamic:!0}}}function $t(t,n,a=new Set){if(a.has(t))return;if(a.add(t),e.default.isStringLiteralLike(t))return t.text===n?t:void 0;if(e.default.isArrayLiteralExpression(
t))for(let l of t.elements){let y=$t(e.default.isSpreadElement(l)?l.expression:l,n,a);if(y)return y}if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(
t)||e.default.isSatisfiesExpression(t))return $t(t.expression,n,a);let o=O.symbol(t);o&&o.flags&e.default.SymbolFlags.Alias&&(o=R.getAliasedSymbol(o));let p=o?.
valueDeclaration;if(p&&e.default.isVariableDeclaration(p)&&p.initializer)return $t(p.initializer,n,a)}function Ri(t){let n=t.getText().slice(1,-1),a=[],o=0;for(;o<
n.length;){let l=o;if(n[o]!=="\\"){a.push(l),o+=n[o]==="\r"&&n[o+1]===`
`?2:1;continue}o++;let y=n[o++];if(y===`
`||y==="\r"){y==="\r"&&n[o]===`
`&&o++;continue}if(y==="x")o+=2;else if(y==="u")if(n[o]==="{"){let F=n.indexOf("}",o),S=Number.parseInt(n.slice(o+1,F),16);o=F<0?n.length:F+1,S>65535&&a.push(l)}else
o+=4;a.push(l)}let p=t.getStart()+1;return l=>p+(a[l]??n.length)}function mt(t,n=new Set){if(n.has(t))return[];if(n=new Set(n).add(t),e.default.isArrayLiteralExpression(
t))return t.elements.flatMap(l=>mt(e.default.isSpreadElement(l)?l.expression:l,n));if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.
isSatisfiesExpression(t))return mt(t.expression,n);let a=O.symbol(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=R.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer)return mt(o.initializer,n);if(e.default.isBinaryExpression(t)&&t.operatorToken.kind===e.default.SyntaxKind.
PlusToken){let l=[...mt(t.left,n),...mt(t.right,n)];if(l.length&&l.every(y=>{if(y.fragments)return!1;try{return vt.default.parse(y.value),!0}catch{return!1}}))return l}
let p=O.evaluate(t);return Se(p).map(l=>({value:l,expression:t,fragments:p.fragments}))}let Mi=new Set,Bn=new Map;async function Wn(t){if(Oe(t))return!0;if(Bn.has(
t))return Bn.get(t);let a=await Z(t)!==void 0;return Bn.set(t,a),a&&un.add(t),a}function Yo(t,n){let a=t.node;if(!a)return t.kind==="component";let o=ut(a,R),p=o?
Xe(o.expression,O)?.get("inputs"):void 0;if(p&&Se(O.evaluate(p)).some(l=>l.split(":").at(-1)?.trim()===n))return!0;for(let l of a.members){if(e.default.isPropertyDeclaration(
l)&&["\u0275cmp","\u0275dir"].includes(le(l.name)??"")&&l.type&&e.default.isTypeReferenceNode(l.type)){let y=l.type.typeArguments?.[3];if(y&&e.default.isTypeLiteralNode(
y)){for(let F of y.members)if(e.default.isPropertySignature(F)&&F.type&&(e.default.isLiteralTypeNode(F.type)&&e.default.isStringLiteral(F.type.literal)&&F.type.
literal.text===n||e.default.isTypeLiteralNode(F.type)&&F.type.members.some(S=>e.default.isPropertySignature(S)&&le(S.name)==="alias"&&S.type&&e.default.isLiteralTypeNode(
S.type)&&e.default.isStringLiteral(S.type.literal)&&S.type.literal.text===n)))return!0}}for(let y of St(l)){let F=e.default.isCallExpression(y.expression)?y.expression:
void 0;if(Be(F?.expression??y.expression,a.getSourceFile(),R)!=="Input")continue;if(((F?O.evaluate(F.arguments[0]).values:[]).flatMap(h=>typeof h=="string"?[h]:
h&&typeof h=="object"&&!Array.isArray(h)&&typeof h.alias=="string"?[h.alias]:[])[0]??le(l.name))===n)return!0}if(e.default.isPropertyDeclaration(l)&&l.initializer&&
e.default.isCallExpression(l.initializer)){let y=l.initializer.expression;if(Be(y,a.getSourceFile(),R)==="input"||e.default.isPropertyAccessExpression(y)&&y.name.
text==="required"&&Be(y.expression,a.getSourceFile(),R)==="input"){let S=l.initializer.arguments.at(-1);if(((S?O.evaluate(S).values.flatMap(h=>h&&typeof h=="obj\
ect"&&!Array.isArray(h)&&typeof h.alias=="string"?[h.alias]:[]):[])[0]??le(l.name))===n)return!0}}}return!1}let Oi=new Map;function cn(t,n,a,o,p=new Map,l,y,F=et,S,T=!1){
let h=(0,ee.parseTemplate)(a,Bt(u,t),{preserveWhitespaces:!1});if(s++,h.errors?.length){for(let A of h.errors)M(t,"parse-error",A.msg,n,y?y(A.span.start.offset):
o+A.span.start.offset);return}z?.template(h.nodes,Q(t,n,a,y??(A=>o+A),["Angular message"]),p,(A,j)=>(0,Le.templateOpeningContext)(a.slice(A,j)),R,pi);let w=S?Oi.
get(S)??new Set:new Set;S&&Oi.set(S,w);let x=new Set;function D(A,j){if(!A||typeof A!="object"||x.has(A))return;x.add(A);let V=A.startSourceSpan,$=V?[...j,a.slice(
V.start.offset,V.end.offset)]:j,_=H=>{let ne=H.rule==="unapproved-component"?(0,Le.withBaselineSubject)(H,"Angular declaration",H.message):H;v.emit(ne.severity===
"error"?(0,Le.withBaselineContext)(ne,"Template",...$.map(Le.templateOpeningContext)):ne)};if((A.name||A.tagName)&&A.attributes&&A.inputs){let H=A.name??"ng-tem\
plate",ne=A.name||A.tagName==="ng-template"?A.attributes:[],L=A.name||A.tagName==="ng-template"?A.inputs:[],C=E=>{let q=E.sourceSpan?.start?.offset??A.sourceSpan?.
start?.offset??0;return P(t,n,y?y(q):o+q)},B=a.slice(A.startSourceSpan?.start?.offset??A.sourceSpan.start.offset,A.startSourceSpan?.end?.offset??A.sourceSpan.end.
offset),I={...v,emit:E=>_({...E,source:`${B} :: ${E.source}`})};for(let E of ne)E.name==="stroke-width"&&gs(A)||(E.name==="class"&&(0,be.checkClasses)(E.value,C(
E),I,F),E.name==="style"&&(0,be.checkCSS)(E.value,C(E),I),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(E.name)||
["width","height"].includes(E.name)&&rn.hasElement(H,[]))&&(0,be.checkStyle)(E.name,E.value,C(E),I));let{matches:W,angularElement:N}=T?{matches:new Set,angularElement:!1}:
Di(A,l,!S);if(!T){for(let E of W){s++;let q=B;if(E.ownership==="application"&&E.inspection==="outside"){if(w.has(E))continue;w.add(E);let me=Bt(u,E.file),we=E.usage===
"warning"?"warning":"error";_({...Ge(C(A),"unchecked-local-component",we,`Angular ${E.kind} ${E.name} in ${me} matches ${E.selector}. Its declaration is outside\
 checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(me)} or its directory to checks.source_roots to inspect the component body.`,q),component:{
name:E.name,declaration:me,selector:E.selector,ownership:"application",inspection:"outside",usage:we}})}else if(E.usage==="error"){let me=l?.declarations.get(E)??
[];if(E.ownership==="external"&&me.some(Go))continue;let we=me[0];_(Ge(C(A),"unapproved-component","error",`Unapproved Angular ${E.kind} ${E.name} (${we?.module??
"unknown module"}:${we?.export??E.name}) matches ${E.selector}.`,E.ownership==="external"&&we?"Approve the exported identity and module with a reason, or use a \
generated/local component.":Rn,a.slice(A.sourceSpan.start.offset,A.sourceSpan.end.offset)))}}!rn.hasElement(H,[])&&!["ng-template","ng-content"].includes(H)&&!N&&
![...W].some(E=>E.kind==="component")&&_(Ge(C(A),"unapproved-component","error",`Unknown custom element ${H}; its Angular identity cannot be approved.`,Rn,a.slice(
A.sourceSpan.start.offset,A.sourceSpan.end.offset)))}for(let E of L)if(E.type===3)Ae(_e(E.value,p),"style",E.name,C(E),E.unit??"",I,F);else if(E.type===2){let q=_e(
E.value,p);(q.dynamic||q.values.some(nt))&&Ae({values:[E.name],dynamic:!1},"class","",C(E),"",I,F)}else E.name==="class"||E.name==="ngClass"?Ae(_e(E.value,p),"c\
lass","",C(E),"",I,F):E.name==="style"||E.name==="ngStyle"?Ae(_e(E.value,p),E.name==="ngStyle"?"style":"css","",C(E),"",I,F):(["width","height"].includes(E.name)&&
rn.hasElement(H,[])&&(E.type===1||E.type===0&&![...W].some(q=>q.kind==="component"||Yo(q,E.name)))||E.type===1&&["fill","stroke","opacity","font-size","stroke-w\
idth"].includes(E.name))&&Ae(_e(E.value,p),"style",E.name,C(E),"",I,F)}for(let H of["children","branches","cases","nodes"])if(Array.isArray(A[H]))for(let ne of A[H])
D(ne,$);for(let H of["empty","placeholder","loading","error"])A[H]&&D(A[H],$)}for(let A of h.nodes)D(A,[])}async function Un(t,n){let a=U.default.resolve(U.default.
dirname(t),n);if(Y(r,a)||U.default.relative(u,a).split(U.default.sep).some(p=>jt.has(p))){M(t,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await Z(a);if(o!==void 0)return un.add(a),{file:a,text:o}}function Kn(t,n=new Set){if(!t)return"scoped";if(n.has(t))return"unknown";if(n=
new Set(n).add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return Kn(t.expression,n);if(e.default.
isPropertyAccessExpression(t)&&Be(t.expression,t.getSourceFile(),R)==="ViewEncapsulation"){if(t.name.text==="None")return"global";if(t.name.text==="Emulated")return"\
scoped";if(t.name.text==="ShadowDom")return"shadow"}if(e.default.isNumericLiteral(t))return t.text==="2"?"global":t.text==="3"?"shadow":t.text==="0"?"scoped":"u\
nknown";if(e.default.isIdentifier(t)){let a=R.getSymbolAtLocation(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=R.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer&&e.default.isVariableDeclarationList(o.parent)&&o.parent.flags&e.default.NodeFlags.Const)return Kn(o.initializer,
n)}return"unknown"}function zn(t){let n=new Set;for(;!n.has(t);){if(n.add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t)){t=t.expression;continue}let a=e.default.isIdentifier(t)&&O.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&a.initializer){t=a.initializer;continue}break}return t}function Ie(t){let n=R.getTypeAtLocation(t);if((n.isUnion()?n.types:
[n]).some(l=>["setProperty","cssText"].some(y=>R.getPropertyOfType(l,y)?.declarations?.some(F=>{let S=F.getSourceFile().fileName;return U.default.basename(S)===
"lib.dom.d.ts"&&ue.some(T=>Y(T,S))}))))return!0;let o=zn(t);if(o!==t)return Ie(o);let p=pe(t,R);return p?.name==="style"&&ze(p.receiver)}function ze(t){let n=R.
getTypeAtLocation(t);if((n.isUnion()?n.types:[n]).some(p=>R.getPropertyOfType(p,"setAttribute")?.declarations?.some(l=>{let y=l.getSourceFile().fileName;return U.default.
basename(y)==="lib.dom.d.ts"&&ue.some(F=>Y(F,y))})))return!0;let o=zn(t);return o!==t&&ze(o)}function at(t){let n=R.getTypeAtLocation(t);if(n.getSymbol()?.declarations?.
some(p=>p.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(R.typeToString(n)))return!0;let o=R.getSymbolAtLocation(
e.default.isPropertyAccessExpression(t)?t.name:t)?.valueDeclaration;if(o&&(e.default.isParameter(o)||e.default.isPropertyDeclaration(o))&&o.type&&e.default.isTypeReferenceNode(
o.type)&&e.default.isIdentifier(o.type.typeName)){let p=Ko(o.type.typeName,o.getSourceFile());return p?.module==="@angular/core"&&p.export==="Renderer2"}return!1}
function Ye(t,n){let a=R.getTypeAtLocation(t);if((a.isUnion()?a.types:[a]).some(l=>{let y=l.getSymbol();return!!y&&(!n||n.includes(y.name))&&!!y.declarations?.some(
F=>U.default.basename(F.getSourceFile().fileName)==="lib.dom.d.ts"&&ue.some(S=>Y(S,F.getSourceFile().fileName)))}))return!0;let p=zn(t);return p!==t&&Ye(p,n)}function ji(t){
if(ze(t)||Ye(t,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=R.getTypeAtLocation(
t);return(n.isUnion()?n.types:[n]).some(o=>{let p=o.getSymbol()?.name;return!!p&&p.startsWith("CSS")&&Ye(t)})}function qn(t,n=new Set){if(n.has(t))return!1;for(n=
new Set(n).add(t);e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isNonNullExpression(t);)t=t.expression;let a=O.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&e.default.isVariableDeclarationList(a.parent)&&a.parent.flags&e.default.NodeFlags.Const&&a.initializer)return qn(a.initializer,
n);if(!e.default.isCallExpression(t))return!1;let o=pe(t.expression,R);if(!o||!Ye(o.receiver)||!o.name)return!1;let p=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!t.arguments[p]&&He(t.arguments[p],R)==="style"}function dn(t){let n=O.
symbol(t);return n?.name==="Object"&&!!n.declarations?.some(a=>ue.some(o=>Y(o,a.getSourceFile().fileName)))}function Ht(t){let n=pe(t.expression,R);if(n?.name!==
"assign"||!dn(n.receiver)||!O.nativeIntact("Object")||t.arguments.length<2||!Ie(t.arguments[0]))return;let a=[];for(let o of t.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(o))return;for(let p of o.properties){if(!e.default.isPropertyAssignment(p))return;let l=e.default.isComputedPropertyName(p.name)?He(p.
name.expression,R):le(p.name);if(l===void 0)return;a.push({name:l,value:p.initializer})}}return a}let kt=!1,qe=!1,$n=new Set,gt=new Map,pn=new Set,Bi=new Map,Gt=new Map,
Ct=new Map,fn=new Map,_t=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),Yt=(t,n)=>{if(!(!t||!n||t.length*
n.length>128))return[...new Map(t.flatMap(a=>n.map(o=>{let p=new Set([...a,...o]);return[[...p].sort().join(" "),p]}))).values()]},mn=t=>{if(t!==Ee){if(typeof t==
"string")return[new Set(t.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(t)){if(xt.has(t)){let n=t.map(mn);return n.every(a=>!!a)?n.flatMap(a=>a):
void 0}return t.reduce((n,a)=>Yt(n,mn(a)),[new Set])}return t&&typeof t=="object"?Object.entries(t).reduce((n,[a,o])=>{let p=Wt(o),l=Pe(p.values),y=[];return(p.
dynamic||l.some(F=>!nt(F)))&&y.push(new Set),(p.dynamic||l.some(nt))&&y.push(...mn(a)),Yt(n,y)},[new Set]):[new Set]}},Qt=(t,n)=>{for(let a of n.selectors)t.selectors.
add(a);for(let a of n.optional)t.optional.add(a);t.classesUnknown||=n.classesUnknown,t.idUnknown||=n.idUnknown,t.classAlternatives=Yt(t.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(t.keyAlternatives=[...new Set([...t.keyAlternatives??[],...n.keyAlternatives])])},Hn=(t,n,a,o=!1)=>{let p=l=>{t.selectors.add(l),t.optional.
add(l)};if(n.startsWith("class.")){(a.dynamic||a.values.some(nt))&&p("."+n.slice(6));let l=[];(a.dynamic||a.values.some(y=>!nt(y)))&&l.push(new Set),(a.dynamic||
a.values.some(nt))&&l.push(new Set(["."+n.slice(6)])),t.classAlternatives=Yt(t.classAlternatives,l)}else if(n==="class"||n==="ngClass"){let l=F=>{if(typeof F=="\
string")for(let S of F.split(/\s+/).filter(Boolean))p("."+S);else if(Array.isArray(F))for(let S of F)l(S);else if(F&&typeof F=="object")for(let[S,T]of Object.entries(
F))nt(T)&&l(S)};for(let F of Ze(a))l(F);t.classesUnknown||=!!a.fragments||a.dynamic&&!o;let y=Ze(a).map(mn);t.classAlternatives=Yt(t.classAlternatives,!a.dynamic&&
!a.fragments&&y.every(F=>!!F)?y.flatMap(F=>F):void 0)}else if(n==="id"){for(let l of Ze(a))(typeof l=="string"||typeof l=="number")&&String(l)&&p("#"+l);t.idUnknown||=
a.dynamic||!!a.fragments}},gn=new Map,Wi=new Map,lt=t=>{let n=Wi.get(t);return n||Wi.set(t,n=_t()),n},Ui=[],At=new Map,Gn=new Map,hn=new Set,Ki=new Set,Zt=(t,n,a=!1)=>{
if($n.add(t),n||hn.add(t),n&&a){let o=fn.get(t)??new Set;o.add(n),fn.set(t,o)}},Lt=(t,n,a)=>t.set(n,t.has(n)?$e([t.get(n),a]):a);v.customPropertyWrites=$n;let Jt=(t,n)=>{
t.dynamic&&(v.customPropertyWrites="unknown");for(let a of Se(t))a.startsWith("--")&&(Zt(a),n&&!n.fragments&&gt.set(a,[...gt.get(a)??[],...Se(n)]))},zi=t=>{t.dynamic&&
(v.customPropertyWrites="unknown");for(let n of Se(t))try{vt.default.parse(n).walkDecls(a=>{a.prop.startsWith("--")&&(Zt(a.prop),t.fragments||gt.set(a.prop,[...gt.
get(a.prop)??[],a.value]))})}catch{v.customPropertyWrites="unknown"}},ct=t=>{kt=!0,zi(t)},qi=t=>{let n=t.parent;return!e.default.isVariableDeclaration(n)||!e.default.
isIdentifier(n.name)||O.exported(n)||n.initializer!==t||!e.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&e.default.NodeFlags.Const)?!1:O.references(
n).every(a=>{let o=a.parent;return(e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o))&&o.expression===a||e.default.isCallExpression(
o)&&o.arguments[0]===a&&!!Ht(o)})},_n=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),$i=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[t]of c){let a=function(o){
if(e.default.isTypeNode(o))return;let p=pe(o,R);if(p&&qn(p.receiver)&&O.written(o)&&(qe=!0,Ro(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(p.name??"")?ct(gi(o.parent)):v.customPropertyWrites="unknown"),p&&ji(p.receiver)){if(R.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.
Unknown)&&(qe=!0,v.customPropertyWrites="unknown"),O.written(o)){let S=Ie(p.receiver)&&p.name!==void 0,T=ze(p.receiver)&&p.name==="style";!S&&!T&&(qe=!0),Ye(p.receiver,
["Attr"])&&(qe=!0,qn(p.receiver)||(v.customPropertyWrites="unknown"))}let y=e.default.isCallExpression(o.parent)&&o.parent.expression===o,F=R.getTypeAtLocation(
o);F.getCallSignatures().length&&!_n.has(p.name??"")&&!$i.has(p.name??"")&&(qe=!0,Ye(p.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(v.customPropertyWrites="unknown")),!y&&F.getCallSignatures().length&&$i.has(p.name??"")&&(v.customPropertyWrites=
"unknown")}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.isCallExpression(o)||e.default.isNewExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&ji(o)){let y=o;for(;(e.default.isParenthesizedExpression(y.parent)||e.default.isAsExpression(y.
parent)||e.default.isNonNullExpression(y.parent))&&y.parent.expression===y;)y=y.parent;let F=y.parent,S=(e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F))&&F.expression===y,T=e.default.isCallExpression(F)&&F.arguments.includes(y)&&(()=>{let w=pe(F.expression,R),x=O.symbol(F.expression);return w&&_n.has(w.name??
"")&&Ye(w.receiver)||!!x&&_n.has(x.name)&&!!x.declarations?.some(D=>U.default.basename(D.getSourceFile().fileName)==="lib.dom.d.ts")})(),h=e.default.isCallExpression(
F)&&F.arguments[0]===y&&Ie(y)&&!!Ht(F);!S&&!T&&!h&&!qi(y)&&(qe=!0,v.customPropertyWrites="unknown")}if(p){let y=!!(R.getTypeAtLocation(p.receiver).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)),F=p.name,S=Ie(p.receiver),T=at(p.receiver),h=ze(p.receiver);if(F&&(["setProperty","removeProperty"].includes(F)&&(S||
y)||["setStyle","removeStyle"].includes(F)&&(T||y)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(F)&&(h||T||y))&&!(e.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(v.customPropertyWrites="\
unknown"),S&&F===void 0&&(v.customPropertyWrites="unknown"),S){let x=p.receiver.parent;(!(e.default.isPropertyAccessExpression(x)||e.default.isElementAccessExpression(
x))||x.expression!==p.receiver)&&(v.customPropertyWrites="unknown")}}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Ie(o)){let y=o;for(;(e.default.isParenthesizedExpression(y.parent)||e.default.isAsExpression(y.
parent)||e.default.isNonNullExpression(y.parent))&&y.parent.expression===y;)y=y.parent;let F=y.parent;!((e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F))&&F.expression===y)&&!(e.default.isCallExpression(F)&&F.arguments[0]===y&&Ht(F))&&!qi(y)&&(v.customPropertyWrites="unknown")}if(e.default.isCallExpression(o)){
let y=pe(o.expression,R);if(y){let F=y.name,S=y.receiver;Ye(S)&&R.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&(qe=!0,v.customPropertyWrites=
"unknown");let T=!!(R.getTypeAtLocation(S).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown));if(F&&["setProperty","removeProperty"].includes(F)&&(Ie(
S)||T)&&Jt(O.evaluate(o.arguments[0]),F==="setProperty"&&Ie(S)?O.evaluate(o.arguments[1]):void 0),F&&["setStyle","removeStyle"].includes(F)&&(at(S)||T)&&Jt(O.evaluate(
o.arguments[1]),F==="setStyle"&&at(S)?O.evaluate(o.arguments[2]):void 0),F&&["setAttribute","removeAttribute"].includes(F)&&(ze(S)||at(S)||T)){let h=O.evaluate(
o.arguments[at(S)?1:0]);h.dynamic?v.customPropertyWrites="unknown":Se(h).includes("style")&&(F==="removeAttribute"?kt=!0:ze(S)||at(S)?ct(O.evaluate(o.arguments[at(
S)?2:1])):v.customPropertyWrites="unknown")}if(F&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(F)&&(ze(S)||T)){let h=O.evaluate(o.arguments[F===
"toggleAttribute"?0:1]);h.dynamic?v.customPropertyWrites="unknown":Se(h).includes("style")&&(F==="setAttributeNS"?ze(S)?ct(O.evaluate(o.arguments[2])):v.customPropertyWrites=
"unknown":kt=!0)}if(F&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(F)&&(ze(S)||T)&&(F==="removeAttributeNode"?kt=!0:v.customPropertyWrites=
"unknown"),F&&["insertRule","replaceSync","replace"].includes(F)&&Ye(S)&&(qe=!0,v.customPropertyWrites="unknown",zi(O.evaluate(o.arguments[0]))),F&&Ye(S,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(F)&&(qe=!0,F.startsWith("remove")?kt=!0:v.customPropertyWrites="unk\
nown"),F==="assign"&&dn(S)&&o.arguments[0]&&Ye(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&(qe=!0,v.customPropertyWrites="unknown"),
F==="assign"&&dn(S)&&o.arguments[0]&&ze(o.arguments[0])){O.nativeIntact("Object")||(v.customPropertyWrites="unknown");for(let h of o.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(h)){v.customPropertyWrites="unknown";continue}for(let w of h.properties){if(!e.default.isPropertyAssignment(w)){v.customPropertyWrites=
"unknown";continue}let x=e.default.isComputedPropertyName(w.name)?He(w.name.expression,R):le(w.name);x===void 0?v.customPropertyWrites="unknown":x==="style"&&ct(
O.evaluate(w.initializer))}}}if(F==="assign"&&dn(S)&&o.arguments[0]&&Ie(o.arguments[0])){let h=Ht(o);if(!h)v.customPropertyWrites="unknown";else for(let w of h)
if(w.name==="cssText")ct(O.evaluate(w.value));else if(w.name.startsWith("--")){Zt(w.name);let x=O.evaluate(w.value);x.fragments||gt.set(w.name,[...gt.get(w.name)??
[],...Se(x)])}}}}e.default.isDeleteExpression(o)&&e.default.isElementAccessExpression(o.expression)&&Ie(o.expression.expression)&&Jt(O.evaluate(o.expression.argumentExpression));
let l=hi(o);if(l){let y=l.target,F=l.value,S=pe(y,R);S&&Ie(S.receiver)&&S.name?.startsWith("--")&&Jt({values:[S.name],dynamic:!1},F()),S?.name==="style"&&ze(S.receiver)&&
ct(F()),S?.name==="cssText"&&Ie(S.receiver)&&ct(F()),e.default.isPropertyAccessExpression(y)&&y.name.text==="cssText"&&(Ie(y.expression)||R.getTypeAtLocation(y.
expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&ct(F()),e.default.isElementAccessExpression(y)&&Ie(y.expression)&&Jt(O.evaluate(y.argumentExpression))}
e.default.forEachChild(o,a)};var Zo=a;if(!t.endsWith(".ts"))continue;let n=xe.getSourceFile(t);n&&a(n)}let Hi=new Set,Xt=!1;function en(t,n=new Map,a,o=!1){let p=(0,ee.parseTemplate)(
t,"custom-property-write-coverage");for(let h of p.styles)Hi.add(h);if((p.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(t))&&(Xt=!0),p.errors?.length){v.
customPropertyWrites="unknown";return}let l=new Set,y=a&&ut(a,R),F=y&&Xe(y.expression,O),S=a?Ai(a,F):void 0;!o&&S?.incompleteModule&&(qe=!0,v.customPropertyWrites=
"unknown");function T(h,w=[],x=!1){if(!h||typeof h!="object"||l.has(h))return;l.add(h);let D=_t(),A=new Map,j=!1,V=!1,$=!1,_=!1,H=typeof h.name=="string"&&h.name!==
"ng-container"&&h.name!=="ng-template",ne=new Set;typeof h.name=="string"&&ne.add(h.name);let L=(N,E)=>{Zt(N,a,o),Lt(A,N,E)},C=N=>{(N.dynamic||N.values.some(E=>typeof E!=
"string"))&&(j=!0,v.customPropertyWrites="unknown");for(let E of Se(N))try{vt.default.parse(E).walkDecls(q=>{q.prop.startsWith("--")&&L(q.prop,{values:[q.value],
dynamic:!1})})}catch{j=!0,v.customPropertyWrites="unknown"}};for(let N of H?h.attributes??[]:[]){if(N.name==="style"&&C({values:[N.value],dynamic:!1}),N.name===
"class")for(let E of N.value.split(/\s+/).filter(Boolean))ne.add("."+E);N.name==="id"&&ne.add("#"+N.value)}for(let N of H?h.inputs??[]:[]){if(N.type===2?Hn(D,"c\
lass."+N.name,_e(N.value,n)):["class","ngClass","id"].includes(N.name)&&Hn(D,N.name,_e(N.value,n),Oo.get((N.value.ast??N.value).constructor)==="LiteralMap"),N.type===
3&&N.name.startsWith("--")){let E=_e(N.value,n);L(N.name.replace(/^--%NS%/,"--"),{...E,values:E.values.map(q=>typeof q=="number"&&N.unit?`${q}${N.unit}`:q)})}else if(N.
name==="style")j=!0,v.customPropertyWrites="unknown",C(_e(N.value,n));else if(N.name==="ngStyle"){j=!0,v.customPropertyWrites="unknown";let E=_e(N.value,n);(E.dynamic||
!E.values.length||E.values.some(q=>!q||typeof q!="object"||Array.isArray(q)))&&(j=!0,v.customPropertyWrites="unknown");for(let q of E.values)if(q&&typeof q=="ob\
ject"&&!Array.isArray(q))for(let[me,we]of Object.entries(q))me.startsWith("--")&&L(me,Wt(we))}(N.name==="class"||N.name==="ngClass"||N.type===2)&&($=!0),N.name===
"id"&&(_=!0),V=$||_}let B={selectors:ne,values:A,uncertainStyles:j,uncertainClasses:V,unknownClassNames:$,unknownId:_,ancestors:w,bindings:D,hostDetached:x};if(a){
if(o){Qt(lt(a),D);let N=Ct.get(a)??new Map;for(let[E,q]of A)Lt(N,E,q);Ct.set(a,N)}else if(H){let N=Gt.get(a)??[];N.push(B),Gt.set(a,N)}}if(!o&&a&&h.attributes&&
h.inputs){let N=[...Di(h,S).matches];N.some(q=>q.ownership==="application"&&q.inspection==="outside")&&(qe=!0,v.customPropertyWrites="unknown",B.uncertainStyles=
B.uncertainClasses=B.unknownClassNames=B.unknownId=!0);let E=N.filter(q=>q.node&&S?.declarations.has(q)&&!(q.ownership==="application"&&q.inspection==="outside"));
H&&E.length&&Ui.push({owner:a,subject:B,matches:E,values:A,selectors:ne,state:D})}let I=h.tagName==="ng-template"?[]:H?[...w,B]:w,W=x||h.tagName==="ng-template";
for(let N of["children","branches","cases","nodes"])if(Array.isArray(h[N]))for(let E of h[N])T(E,I,W);for(let N of["empty","placeholder","loading","error"])h[N]&&
T(h[N],I,W)}for(let h of p.nodes)T(h)}let Yn=new Map,Gi=new Set,yn=new Set,Qo=(t,n)=>{try{(n?ui.default.parse(t):vt.default.parse(t)).walkAtRules("property",a=>{
yn.add(a.params.trim())})}catch{}},Fn=!1,_i=(t,n=!1,a=!1)=>{if(a&&Gi.add(t),Yn.has(t))return;let o=[];try{let p=n?ui.default.parse(t):vt.default.parse(t);n&&p.walkAtRules(
l=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(l.name)&&(Fn=!0)}),p.walkDecls(l=>{if(!l.prop.startsWith("--"))return;/\$|#\{/.
test(l.prop)&&(Fn=!0);let y=l.parent?.type==="rule"?l.parent.selector:void 0,F=!0;for(let T=l.parent?.parent;T&&T.type!=="root";T=T.parent)(T.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(T.name))&&(F=!1);let S=F?y?.split(",").map(T=>T.trim()).filter(T=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(T)&&!!T)??[]:[];S.length||o.push({name:l.prop});
for(let T of S)o.push({name:l.prop,value:l.value,selector:T})}),p.walkAtRules("property",l=>{o.push({name:l.params.trim()}),yn.add(l.params.trim())})}catch{Fn=!0}
Yn.set(t,o)},bn=new Set,Pt=new Set,Dt=new Set,tn=new Set;for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=xe.getSourceFile(t);if(a)for(let o of Ut(a)){let p=ut(
o,R);if(!p)continue;pn.add(o);let l=(w,x)=>{Zt(w,o,!0);let D=Ct.get(o)??new Map;Lt(D,w,x),Ct.set(o,D)};for(let w of o.members)for(let x of St(w)){if(!e.default.
isCallExpression(x.expression))continue;let D=Be(x.expression.expression,a,R);if(D!=="HostBinding"){if(!D&&R.getTypeAtLocation(x.expression.expression).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)){v.customPropertyWrites="unknown";let H=lt(o);H.classesUnknown=H.idUnknown=!0}continue}let A=yi(x.expression,w);if(A.
dynamic){v.customPropertyWrites="unknown";let H=lt(o);H.classesUnknown=H.idUnknown=!0}let j=e.default.isPropertyDeclaration(w)?O.declarationValue(w):{values:[],
dynamic:!0},V=[...new Set(Se(A))],$=lt(o),_=[];for(let H of V){let ne=H,L=V.length>1?_t():$;if(Hn(L,ne,j),_.push(L),ne.startsWith("style.--")){let[C,B]=ne.slice(
6).split(".");l(C,{...j,dynamic:j.dynamic||A.dynamic||V.length>1,values:j.values.map(I=>typeof I=="number"&&B?`${I}${B}`:I)})}else if(ne==="style"){v.customPropertyWrites=
"unknown";for(let C of Se(j))try{vt.default.parse(C).walkDecls(B=>{B.prop.startsWith("--")&&l(B.prop,{values:[B.value],dynamic:!1})})}catch{v.customPropertyWrites=
"unknown"}}}V.length>1&&_.some(H=>H.selectors.size||H.classesUnknown||H.idUnknown)&&($.keyAlternatives??=[]).push(_)}let y=Xe(p.expression,O);if(!y){v.customPropertyWrites=
"unknown";continue}let F=new Map;for(let w of o.members){let x=le(w.name);x&&e.default.isPropertyDeclaration(w)&&w.initializer?F.set(x,w.initializer):x&&e.default.
isMethodDeclaration(w)&&e.default.isIdentifier(w.name)&&F.set(x,w.name)}let S=y.get("template");if(S){let w=O.evaluate(S);w.dynamic&&(v.customPropertyWrites="un\
known");for(let x of Se(w))en(x,F,o)}let T=y.get("templateUrl");if(T){let w=O.evaluate(T);w.dynamic&&(v.customPropertyWrites="unknown");for(let x of Se(w)){let D=await Un(
t,x);D?(Ki.add(D.file),en(D.text,F,o)):v.customPropertyWrites="unknown"}}let h=y.get("host");if(h){let w=O.evaluate(h);if(w.dynamic){v.customPropertyWrites="unk\
nown";let x=lt(o);x.classesUnknown=x.idUnknown=!0}for(let x of w.values)if(x&&typeof x=="object"&&!Array.isArray(x))for(let[D,A]of Object.entries(x)){if((D==="c\
lass"||D==="id")&&typeof A!="string"){let j=lt(o);D==="class"?j.classesUnknown=!0:j.idUnknown=!0}if((D==="class"||D==="id")&&typeof A=="string"){let j=gn.get(o)??
new Set;if(D==="class")for(let V of A.split(/\s+/).filter(Boolean))j.add("."+V);else A&&j.add("#"+A);gn.set(o,j)}D==="style"&&en(`<div style="${String(A).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,F,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(D)&&typeof A=="string"&&en(`<div ${D}="${A.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,F,o,!0)}}}}for(let[t,n]of c)t.endsWith(".html")&&!Ki.has(t)&&en(n);for(let t of Ui){let n=new Map;for(let o of t.
matches)for(let p of gn.get(o.node)??[])t.selectors.add(p);for(let o of t.matches)if(o.kind==="directive")for(let[p,l]of Ct.get(o.node)??[])Lt(n,p,{...l,dynamic:!0,
classDomain:void 0});let a=_t();Qt(a,t.state);for(let o of t.matches)Qt(a,lt(o.node));Object.assign(t.state,a);for(let o of t.matches){let p=new Map;for(let[y,F]of t.
values)Lt(p,y,{...F,dynamic:!0,classDomain:void 0});for(let[y,F]of n)Lt(p,y,F);let l=At.get(o.node)??[];l.push({id:{},values:p,selectors:new Set(t.selectors),state:a,
parent:t.owner,subject:t.subject}),At.set(o.node,l)}n.size&&Gn.set(t.values,n)}if(kt)for(let t of $n)hn.add(t);let Yi=t=>!!t&&!t.dynamic&&t.values.length>0&&Pe(
t.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),Nt=t=>Ze(
t).filter(n=>typeof n=="string"||typeof n=="number").map(String),nn=t=>t?Pe(t.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!t.
fragments||Nt(t).includes(n)||!jo.test(n)):[];for(let t of pn){let n=[],a={selectors:[":host"],host:!0};for(let[l,y]of Ct.get(t)??[])n.push({name:l,selector:":h\
ost",origin:a,values:nn(y),fragments:y.fragments,wholeValues:Nt(y),complete:!qe&&Yi(y)&&!(At.get(t)??[]).some(F=>F.values.has(l))&&!hn.has(l)&&[...fn.get(l)??[]].
every(F=>F===t)});let o=Gt.get(t)??[],p=new Set(o.flatMap(l=>[...l.selectors]));for(let l of p){let y=o.filter(S=>S.selectors.has(l)||S.uncertainClasses&&(l.startsWith(
".")||l.startsWith("#"))),F=new Set(y.flatMap(S=>[...S.values.keys()]));for(let S of F){let T=!qe&&y.length>0&&y.every(h=>!h.uncertainStyles&&!h.uncertainClasses&&
Yi(h.values.get(S)))&&!hn.has(S)&&!fn.get(S)?.size;for(let h of y){let w=h.values.get(S);n.push({name:S,selector:l,values:nn(w),complete:T,fragments:w?.fragments,
wholeValues:w?Nt(w):[],subjectSelectors:[...h.selectors],partialSubject:!0,subjectClassesUnknown:h.unknownClassNames,subjectIdUnknown:h.unknownId,subjectId:h.values,
origin:{subjectId:h.values,selectors:[...h.selectors]}})}}}for(let l of o)for(let y of l.ancestors)for(let[F,S]of[...y.values,...Gn.get(y.values)??[]])for(let T of l.
selectors)n.push({name:F,selector:T,values:nn(S),fragments:S.fragments,wholeValues:Nt(S),complete:!1,subjectSelectors:[...l.selectors],partialSubject:!0,subjectClassesUnknown:l.
unknownClassNames,subjectIdUnknown:l.unknownId,subjectId:l.values,inherited:!0,origin:{subjectId:y.values,selectors:[...y.selectors]}});for(let l of o)for(let[y,
F]of Gn.get(l.values)??[])for(let S of l.selectors)n.push({name:y,selector:S,values:nn(F),fragments:F.fragments,wholeValues:Nt(F),complete:!1,subjectSelectors:[
...l.selectors],subjectId:l.values,origin:{subjectId:l.values,selectors:[...l.selectors]}});Bi.set(t,n)}for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=xe.
getSourceFile(t);if(a)for(let o of Ut(a)){let p=ut(o,R);if(p?.kind!=="component")continue;let l=Xe(p.expression,O),y=Kn(l?.get("encapsulation"));(y==="scoped"||
y==="shadow")&&bn.add(o),y!=="unknown"&&Pt.add(o),y==="shadow"&&Dt.add(o),y==="unknown"&&tn.add(o),y==="unknown"&&Ne(t,n,l.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let F=new Set;ln.set(o,F);let S=[];Mn.set(o,S);let T=(w,x=!1)=>{S.push(
{css:w,scss:x}),Qo(w,x),y==="global"&&_i(w,x,!0);for(let D of(0,be.collectLocalClasses)(w,x))F.add(D),y==="global"&&et.add(D)},h=l?.get("styles");if(re&&h&&O.evaluate(
h).dynamic&&(Xt=!0),h)for(let w of mt(h))!Y(r,w.expression.getSourceFile().fileName)&&await Wn(w.expression.getSourceFile().fileName)&&T(w.value);for(let w of["\
styleUrl","styleUrls"]){let x=l?.get(w);if(x){re&&O.evaluate(x).dynamic&&(Xt=!0);for(let D of Se(O.evaluate(x))){let A=await Un(t,D);if(!A){Xt=!0;continue}Ii.set(
A.file,A.text),(y==="global"?jn:On).add(A.file),T(A.text,A.file.endsWith(".scss"))}}}}}for(let[t,n]of c)if(/\.(css|scss)$/.test(t)&&(!On.has(t)||jn.has(t))){_i(
n,t.endsWith(".scss"));for(let a of(0,be.collectLocalClasses)(n,t.endsWith(".scss")))et.add(a)}for(let t of jn)for(let n of(0,be.collectLocalClasses)(Ii.get(t),
t.endsWith(".scss")))et.add(n);for(let t of ln.values())for(let n of et)t.add(n);let vn=re&&U.default.resolve(u,re.sourceRoot),Qn=re&&vn!==void 0?Co(re,new Map(
[...c].filter(([t])=>/\.(css|scss)$/.test(t)).map(([t,n])=>[Bt(u,t),n])),[...Hi,...[...Mn.values()].flatMap(t=>t.map(n=>n.css))],v.customPropertyWrites,yn,!Xt&&
i.source_roots.some(t=>Y(U.default.resolve(u,t),vn))):void 0,Qi=new Map,Zi=new Map,Ji=(t,n)=>{if(!t.parent)return!0;if(!(t.subject?.hostDetached||tn.has(t.parent)))
return Dt.has(t.parent)?n:(n?Zi:Qi).get(t.parent)};for(let t of[!1,!0]){let n=t?Zi:Qi,a=!0;for(;a;){a=!1;for(let o of pn){if(n.has(o))continue;let p=(At.get(o)??
[]).map(y=>Ji(y,t)),l=p.every(y=>y===!0)?!0:p.every(y=>y===!1)?!1:void 0;l!==void 0&&(n.set(o,l),a=!0)}}}let Xi=new Set,eo=new WeakMap,Sn=(t,n,a)=>{if(n.keyAlternatives?.
length){let S=eo.get(n.selectors);if(S)return S.flatMap(h=>Sn(t,h,a));let T=[{...n,keyAlternatives:void 0}];for(let h of n.keyAlternatives){let w=[],x=!1;for(let D of T)
for(let A of h){if(w.length>=128){x=!0;continue}let j=_t();Qt(j,D),Qt(j,A),j.keyBranch={},w.push(j)}if(T=w,x&&(v.customPropertyWrites="unknown",!Xi.has(a))){let D=a.
getSourceFile();Ne(D.fileName,D.text,a.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
Xi.add(a)}}return eo.set(n.selectors,T),T.flatMap(h=>Sn(t,h,a))}let o=[...t],p=new Set([...o,...n.selectors]),l=o.filter(S=>S.startsWith(".")),y=n.classAlternatives?.
map(S=>({classes:new Set([...S,...l]),identity:S})),F=[...p].filter(S=>S.startsWith("#"));return(y?.length?y:[void 0]).flatMap(S=>(F.length>1?F:[void 0]).map(T=>{
let h=[...p].filter(x=>(!S||!x.startsWith(".")||S.classes.has(x))&&(!T||!x.startsWith("#")||x===T)),w=new Set([...n.optional].filter(x=>h.includes(x)));if([...w].
some(x=>x.startsWith(".")))for(let x of h)x.startsWith(".")&&w.add(x);if([...w].some(x=>x.startsWith("#")))for(let x of h)x.startsWith("#")&&w.add(x);return{selectors:h,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...w],classBranch:S?.identity,idBranch:T,keyBranch:n.keyBranch}}))},
It=new Map;function to(t,n=[]){let a=It.get(t);if(a)return a;let o=new Set(gn.get(t)),p=At.get(t),l=(Pi.get(t)??[new ee.CssSelector]).map(T=>{let h=new Set;T.element&&
h.add(T.element);for(let w of T.classNames)h.add("."+w);for(let w=0;w<T.attrs.length;w+=2)T.attrs[w]==="id"&&T.attrs[w+1]&&h.add("#"+T.attrs[w+1]);return{id:{owner:t,
selector:T},values:new Map,selectors:h,state:lt(t)}}),y=128,S=(p?.length?p.every(T=>T.parent===t)?[...l,...p]:p:l).flatMap(T=>{let h=Sn([...o,...T.selectors],T.
state,t),w=Math.min(32,Math.floor(y/h.length)),x=T.parent&&T.subject&&n.length<8&&![...n,t].includes(T.parent),D=x?to(T.parent,[...n,t]):[],A=D.filter(V=>V.depth<
8).slice(0,w),j=!!T.parent&&(!x||A.length<D.length);return y=Math.max(0,y-A.length*h.length),(A.length?A:[void 0]).flatMap(V=>h.map($=>{let _=V||h.length>1?{application:T.
id,parent:V?.id,variant:$}:T.id,H=ne=>T.subject?.hostDetached||T.parent&&tn.has(T.parent)?void 0:T.parent&&Dt.has(T.parent)?ne:V?ne?V.facts.sharedStyles:V.facts.
documentStyles:Ji(T,ne);return{id:_,owner:t,depth:V?V.depth+1:0,values:T.values,facts:{...$,applicationId:_,host:!0,selectors:[":host",...$.selectors],documentStyles:H(
!1),sharedStyles:H(!0),untrackedSupply:j||!T.subject?.hostDetached&&V?.facts.untrackedSupply},parent:V&&T.subject?{context:V,subject:T.subject}:void 0}}))});return It.
set(t,S),S}for(let t of pn)to(t);let no=(t,n)=>{let a=t.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(a.filter(o=>o.startsWith("#"))).size<=1&&a.length>0&&
a.every(o=>n.selectors.includes(o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},io=new Map;function Zn(t){let n=io.get(t);
if(n)return n;let a=new Map;for(let o of Gt.get(t.owner)??[]){let p=Sn(o.selectors,o.bindings,t.owner);a.set(o.values,p.map(l=>({...l,applicationId:t.id,hostDetached:o.
hostDetached,documentStyles:o.hostDetached||tn.has(t.owner)?void 0:Dt.has(t.owner)?!1:t.facts.documentStyles,sharedStyles:o.hostDetached||tn.has(t.owner)?void 0:
Dt.has(t.owner)?!0:t.facts.sharedStyles,subjectId:p.length>1?{node:o.values,variant:l}:o.values})))}for(let o of Gt.get(t.owner)??[]){let p=o.ancestors.flatMap(
l=>a.get(l.values)??[]);for(let l of a.get(o.values)??[])l.nativeAncestors=p}return io.set(t,a),a}let oo=new Map,so=t=>{if(!t.parent)return[];let{context:n,subject:a}=t.
parent;return(Zn(n).get(a.values)??[]).filter(o=>o.keyBranch===t.facts.keyBranch&&(!o.classBranch||!t.facts.classBranch||o.classBranch===t.facts.classBranch)&&(!o.
idBranch||!t.facts.idBranch||o.idBranch===t.facts.idBranch))},Jn=t=>{let n=oo.get(t);return n||(n=xn("",t.owner,bn.has(t.owner),[t]),oo.set(t,n)),n},Xn=new Map,
ao=new Map,ro=new Map;for(let t of It.values())for(let n of t)if(n.parent){let{context:a}=n.parent,o;if(n.facts.supply=p=>(o||(o=so(n).map(y=>(0,be.customPropertyResolver)(
Jn(a),y,"incoming"))),{complete:!1,candidates:o.map(y=>y(p)).flatMap(y=>y.candidates)}),Pt.has(n.owner))for(let p of so(n)){if(p.sharedStyles!==!0)continue;let l=Xn.
get(p)??[];l.push(n),Xn.set(p,l),p.sameHost=y=>({complete:!1,candidates:l.flatMap(F=>{let S=ao.get(F);return S||(S=(0,be.customPropertyResolver)(Jn(F),F.facts,"\
own"),ao.set(F,S)),S(y).candidates})})}}for(let[t,n]of At)if(Pt.has(t)){for(let a of n)if(a.parent&&a.subject)for(let o of It.get(a.parent)??[])for(let p of Zn(
o).get(a.subject.values)??[])Xn.get(p)?.some(l=>l.owner===t)||(p.untrackedSupply=!0)}function xn(t,n,a=!1,o){let p=[...Yn].filter(([V])=>V!==t).flatMap(([V,$])=>$.
map(_=>({..._,shared:Gi.has(V)}))),l=new Set(p.map(V=>V.name)),y=Fn||v.customPropertyWrites==="unknown"?"unknown":new Set([...v.customPropertyWrites??[],...l]),
F=[],S=[],T=[],h=new Set,w=new Map,x=!n||!a&&Pt.has(n),D=o??(n&&!x?It.get(n)??[]:[...It.values()].flat()),A=(V,$)=>!!n&&$.owner===n||(n?V.sharedStyles:V.documentStyles)===
!0;for(let V of D){let $=V.id,_=V.facts,H=Zn(V),ne=A(_,V);if(!ne&&![...H.values()].some(C=>C.some(B=>A(B,V))))continue;S.push(_),ne&&(!n||V.owner===n)&&h.add(_);
let L=a?{applicationId:$,host:!0,selectors:[":host"]}:_;for(let C of Bi.get(V.owner)??[]){let B=C.subjectId?H.get(C.subjectId)??[void 0]:[void 0];for(let I of B){
if(I?!A(I,V):!ne)continue;let W=C.origin?.host?[L]:C.origin?.subjectId===C.subjectId&&I?[I]:C.origin?.subjectId?H.get(C.origin.subjectId)??[C.origin]:[C.origin];
for(let N of W)F.push({...C,applicationId:$,subjectId:I?.subjectId??C.subjectId,subjectSelectors:I?.selectors??C.subjectSelectors,subjectClassesUnknown:I?.subjectClassesUnknown??
C.subjectClassesUnknown,subjectIdUnknown:I?.subjectIdUnknown??C.subjectIdUnknown,subjectOptionalSelectors:I?.subjectOptionalSelectors??C.subjectOptionalSelectors,
complete:C.complete&&!l.has(C.name)&&(!I||!I.subjectClassesUnknown&&!I.subjectIdUnknown&&!I.subjectOptionalSelectors?.length),origin:N?{...N,applicationId:$}:void 0})}}
if(ne)for(let[C,B]of V.values)F.push({name:C,selector:":host",applicationId:$,origin:L,incomingHost:!0,values:nn(B),fragments:B.fragments,wholeValues:Nt(B),complete:!1});
for(let C of H.values())for(let B of C)if(A(B,V)){T.push(B),V.owner!==n&&!B.hostDetached&&Pt.has(V.owner)&&w.set(B,I=>{let W=ro.get(V);return W||(W=(0,be.customPropertyResolver)(
Jn(V),V.facts),ro.set(V,W)),W(I)});for(let I of p)if((I.shared?B.sharedStyles:B.documentStyles)===!0&&I.selector&&I.value!==void 0&&no(I.selector,B))for(let W of B.
selectors)F.push({name:I.name,selector:W,values:[I.value],applicationId:$,complete:!1,subjectSelectors:B.selectors,subjectClassesUnknown:B.subjectClassesUnknown,
subjectIdUnknown:B.subjectIdUnknown,subjectOptionalSelectors:B.subjectOptionalSelectors,subjectId:B.subjectId,origin:B})}if(ne)for(let C of p)(C.shared?_.sharedStyles:
_.documentStyles)===!0&&C.selector&&C.value!==void 0&&no(C.selector,_)&&F.push({name:C.name,selector:":host",applicationId:$,origin:L,values:[C.value],complete:!1})}
if(!n)for(let V of p)V.selector&&V.value!==void 0&&F.push({name:V.name,selector:V.selector,values:[V.value],complete:!1});let j=vn&&n&&Y(vn,n.getSourceFile().fileName)&&
Pt.has(n)&&!Dt.has(n);return{...v,documentProperties:j?Qn?.lookup:void 0,customPropertyWrites:y,customPropertyValues:n?gt:v.customPropertyValues,registeredCustomProperties:yn,
scopedCustomProperties:F,componentStyles:a,hostSubjects:S,hostConsumers:h,nativeSubjects:T,hostInheritance:w,siblingStyles:n?Mn.get(n)?.filter(V=>V.css!==t):void 0}}
for(let[t,n]of[...c]){let o=function(h,w,x,D=et){let A=O.evaluate(w),j=Se(A),V=P(t,n,h.getStart());for(let $ of j)$==="style"?Ae(O.evaluate(x),"css","style",V,"",
v,D):$==="class"?Ae(O.evaluate(x),"class","class",V,"",v,D):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes($)&&Ae(O.evaluate(x),"style",$,V);A.dynamic&&Ne(t,n,h.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},p=function(h){return e.default.isPropertyAccessExpression(h)&&h.name.text==="style"&&!!(R.getTypeAtLocation(h).flags&(e.default.TypeFlags.
Any|e.default.TypeFlags.Unknown))},l=function(h,w,x){let D=R.getNonNullableType(R.getTypeAtLocation(w));R.getPropertyOfType(D,"finished")?.declarations?.some(j=>{
let V=j.getSourceFile().fileName;return e.default.isInterfaceDeclaration(j.parent)&&j.parent.name.text==="Animation"&&U.default.basename(V)==="lib.dom.d.ts"&&ue.
some($=>Y($,V))})&&(x&&R.getTypeAtLocation(x).flags&(e.default.TypeFlags.Null|e.default.TypeFlags.Undefined)||(s++,k(Ge(P(t,n,h.getStart()),"unresolved","warnin\
g","Review how DOM animation completion is used. The callback or following code may only update presentation.","Verify save and approval outcomes independently \
of animation completion, cancellation and reduced motion."))))},y=function(h,w,x){let D=pe(Ke(w),R);D?.name==="finished"&&l(h,D.receiver,x)},F=function(h){let w=Ke(
h.expression),x=pe(w,R);if(!x)return;let{name:D,receiver:A}=x;D==="then"&&h.arguments[0]&&y(h,A,h.arguments[0]),D==="addEventListener"&&h.arguments[0]&&h.arguments[1]&&
He(h.arguments[0],R)==="finish"&&l(h,A,h.arguments[1]),D==="animate"&&h.arguments[1]&&Vi(A)&&_o(h.arguments[1],P(t,n,h.getStart()))},S=function(h,w=et){if(e.default.
isClassDeclaration(h)&&(w=ln.get(h)??et),e.default.isAwaitExpression(h)&&y(h,h.expression),e.default.isCallExpression(h)&&F(h),e.default.isBinaryExpression(h)&&
[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.SyntaxKind.AmpersandAmpersandEqualsToken].
includes(h.operatorToken.kind)){let D=pe(Ke(h.left),R);D?.name==="onfinish"&&l(h,D.receiver,h.right)}let x=hi(h);if(x){let D=x.target,A=x.value;if(Ie(D))Ae(A(),
"css","style",P(t,n,h.getStart()));else if(e.default.isPropertyAccessExpression(D)&&Ie(D.expression))Ae(A(),D.name.text==="cssText"?"css":"style",D.name.text.replace(
/[A-Z]/g,j=>"-"+j.toLowerCase()),P(t,n,h.getStart()));else if(e.default.isElementAccessExpression(D)&&Ie(D.expression)){let j=O.evaluate(D.argumentExpression),V=Se(
j);for(let $ of new Set(V))Ae(A(),$==="cssText"?"css":"style",$,P(t,n,h.getStart()));(j.dynamic||!V.length)&&Ne(t,n,h.getStart(),"Dynamic DOM style property can\
not be fully resolved; known names were inspected.")}else(e.default.isPropertyAccessExpression(D)||e.default.isElementAccessExpression(D))&&p(D.expression)&&Ne(
t,n,h.getStart(),"DOM style target type is unavailable; this style assignment requires manual review.")}if(e.default.isCallExpression(h)&&pe(h.expression,R)){let D=pe(
h.expression,R),A=D.receiver,j=D.name,V=Ht(h);if(V)for(let $ of V)Ae(O.evaluate($.value),$.name==="cssText"?"css":"style",$.name.replace(/[A-Z]/g,_=>"-"+_.toLowerCase()),
P(t,n,h.getStart()));if(j&&["insertRule","replaceSync","replace"].includes(j)&&Ye(A)&&Ae(O.evaluate(h.arguments[0]),"css","style",P(t,n,h.getStart())),j==="setA\
ttributeNS"&&ze(A)&&o(h,h.arguments[1],h.arguments[2],w),j==="setAttribute"&&(ze(A)?o(h,h.arguments[0],h.arguments[1],w):at(A)&&o(h,h.arguments[1],h.arguments[2],
w)),j==="setProperty"&&Ie(A)){let $=O.evaluate(h.arguments[0]),_=Se($);for(let H of new Set(_))Ae(O.evaluate(h.arguments[1]),"style",H,P(t,n,h.getStart()));($.dynamic||
!_.length)&&Ne(t,n,h.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}if(j==="setProperty"&&!Ie(A)&&p(A)&&Ne(t,n,h.
getStart(),"DOM style target type is unavailable; this setProperty call requires manual review."),j==="setStyle"&&at(A)){let $=O.evaluate(h.arguments[1]),_=Se($);
for(let H of new Set(_))Ae(O.evaluate(h.arguments[2]),"style",H,P(t,n,h.getStart()));($.dynamic||!_.length)&&Ne(t,n,h.getStart(),"Dynamic Renderer2 style proper\
ty cannot be fully resolved; known names were inspected.")}j&&["setOption","setPaintProperty"].includes(j)&&Ne(t,n,h.getStart(),"Styling inside an external rend\
ering engine requires manual review.")}e.default.forEachChild(h,D=>S(D,w))};var Ss=o,xs=p,ws=l,Es=y,Ts=F,Zo=S;if(!t.endsWith(".ts"))continue;let a=xe.getSourceFile(
t);if(a){for(let h of Ut(a)){let w=ut(h,R);if(!w)continue;let x=ln.get(h)??et,D=Ln(w.expression),A=Xe(D,O);if(!A){Ne(t,n,w.expression.getStart(),"Angular decora\
tor metadata cannot be resolved statically.");continue}e.default.isObjectLiteralExpression(D)&&D.properties.some(L=>!e.default.isShorthandPropertyAssignment(L)&&
(!e.default.isPropertyAssignment(L)||!le(L.name)))&&Ne(t,n,w.expression.getStart(),"Angular metadata includes unsupported spread or computed fields.");let j=new Map;
for(let L of h.members){let C=le(L.name);C&&e.default.isPropertyDeclaration(L)&&L.initializer?j.set(C,L.initializer):C&&e.default.isMethodDeclaration(L)&&e.default.
isIdentifier(L.name)&&j.set(C,L.name)}let V=(L,C=new Set)=>{if(C.has(L)){Ne(t,n,L.getStart(),"Cyclic Angular import metadata cannot be resolved.");return}if(C=new Set(
C).add(L),e.default.isArrayLiteralExpression(L)){for(let E of L.elements)V(e.default.isSpreadElement(E)?E.expression:E,C);return}let B=wi(L);if(B){V(B,C);return}
let I=qt(O.symbol(L)),W=I?.valueDeclaration??I?.declarations?.[0],N=Ei(W);if(N){V(N,C);return}W&&e.default.isClassDeclaration(W)&&(ut(W,R)||Vn(W)||Si(W)||W.members.
some(E=>["\u0275cmp","\u0275dir","\u0275mod"].includes(le(E.name)??"")))||k(Ge(P(t,n,L.getStart()),"unresolved","warning","Imported Angular declaration/module m\
etadata is unavailable; attribute directive coverage is incomplete.",Rn))},$=A.get("imports");$&&V($);let _=Ai(h,A);w.kind==="component"&&_.incompleteModule&&k(
Ge(P(t,n,($??A.get("standalone")??w.expression).getStart()),"source-error","error","Angular NgModule scope is incomplete, so directive coverage cannot be establ\
ished.","Include the declaring module in checks.source_roots and use statically resolvable NgModule imports and exports."));let H=A.get("selector");H&&O.evaluate(
H).dynamic&&Ne(t,n,H.getStart(),"Angular selector cannot be fully resolved.");for(let L of["template","styles","templateUrl","styleUrl","styleUrls"]){let C=A.get(
L);if(!C)continue;let B=O.evaluate(C);B.dynamic&&Ne(t,n,C.getStart(),`Angular ${L} cannot be fully resolved.`);for(let I of Se(B))if(L==="template"){let W=$t(C,
I),N=W?.getSourceFile();if(N&&(Y(r,N.fileName)||!await Wn(N.fileName)))continue;cn(N?.fileName??t,N?.text??n,I,C.getStart(),j,_,W?Ri(W):void 0,x,h)}else if(L!==
"styles"){let W=await Un(t,I);if(W)if(L==="templateUrl")cn(W.file,W.text,W.text,0,j,_,void 0,x,h);else{let N=`${W.file}:${t}:${h.getStart()}`;Ni.has(N)||(Ni.add(
N),(0,be.checkCSS)(W.text,P(W.file,W.text),xn(W.text,h,bn.has(h)),W.file.endsWith(".scss")))}}if(L==="styles")for(let I of mt(C)){let W=I.expression.getSourceFile();
if(Y(r,W.fileName)||!await Wn(W.fileName))continue;let N=$t(I.expression,I.value),E=N?.getStart()??I.expression.getStart(),q=`${W.fileName}:${E}:${I.value}:${t}\
:${h.getStart()}`;if(Mi.has(q))continue;Mi.add(q);let me=N?Ri(N):void 0,we={...xn(I.value,h,bn.has(h)),emit:rt=>{let tt=rt;if(me){let ht=I.value.split(`
`).slice(0,rt.line-1).reduce((Rt,Qe)=>Rt+Qe.length+1,0)+rt.column-1,Vt=W.text.slice(0,me(ht));tt={...rt,line:Vt.split(`
`).length,column:Vt.length-Vt.lastIndexOf(`
`)}}v.emit(I.fragments&&tt.rule==="parse-error"?{...tt,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+tt.message}:tt)}};
(0,be.checkCSS)(I.value,N?P(W.fileName,I.value):P(W.fileName,W.text,E),we)}}let ne=A.get("host");if(ne){let L=O.evaluate(ne);L.dynamic&&Ne(t,n,ne.getStart(),"An\
gular host metadata cannot be fully resolved.");for(let C of L.values)if(C&&typeof C=="object"&&!Array.isArray(C))for(let[B,I]of Object.entries(C)){let W=P(t,n,
ne.getStart());B==="class"?Ae({values:[I],dynamic:I===Ee},"class","",W,"",v,x):B==="style"?Ae({values:[I],dynamic:I===Ee},"css","",W,"",v,x):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test(B)&&(typeof I=="string"?cn(t,n,`<div ${B}="${I.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,ne.getStart(),j,_,void 0,x,h,!0):Ne(t,n,ne.getStart(),
`Cannot resolve host binding ${B}.`))}}for(let L of h.members)for(let C of St(L)){if(!e.default.isCallExpression(C.expression))continue;let B=Be(C.expression.expression,
a,R);if(B!=="HostBinding"){!B&&R.getTypeAtLocation(C.expression.expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&Ne(t,n,L.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let I=yi(C.expression,L),W=P(t,n,L.getStart());(I.dynamic||!I.values.
length)&&Ne(t,n,L.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let N of new Set(Se(I))){let E=N;if(E==="class"||
E==="style"||E.startsWith("style.")||E.startsWith("class."))if(E.startsWith("class.")){let q=e.default.isPropertyDeclaration(L)&&L.modifiers?.some(me=>me.kind===
e.default.SyntaxKind.ReadonlyKeyword)?O.evaluate(L.initializer):void 0;(!q||q.dynamic||q.values.some(nt))&&(0,be.checkClasses)(E.slice(6),W,v,x)}else if(e.default.
isPropertyDeclaration(L)){let[q,me]=E.startsWith("style.")?E.slice(6).split("."):["",""];Ae(O.declarationValue(L),E==="class"?"class":E==="style"?"css":"style",
q,W,me,v,x)}else Ne(t,n,L.getStart(),`Computed HostBinding ${E} cannot be resolved.`)}}}S(a)}}for(let[t,n]of c)if(!un.has(t)&&(t.endsWith(".html")&&cn(t,n,n,0),
/\.(css|scss)$/.test(t))){let a=xn(n);Qn?.partials.has(Bt(u,t))&&!On.has(t)&&(a.documentProperties=Qn.lookup),(0,be.checkCSS)(n,P(t,n),a,t.endsWith(".scss"))}if(z)
for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=xe.getSourceFile(t);a&&z.typescript(a,R,Q(t,n,n,o=>o),pi)}let ei=new Set;for(let t of i.exceptions){let n=d.
filter(a=>a.file===t.file&&a.rule===t.rule&&(a.rule.startsWith("i18n-")?a.source===t.source:a.source.includes(t.source))&&(t.line===void 0||a.line===t.line)&&(t.
column===void 0||a.column===t.column));if(!(0,Le.isExceptableRule)(t.rule)||n.length!==1||ei.has(n[0]))M(U.default.resolve(u,t.file),"exception-error",`Exceptio\
n must match exactly one unsuppressed diagnostic: ${t.rule} (${n.length} matches).`,t.source);else{let a=n[0];ei.add(a);let{baseline_context:o,baseline_subject:p,
...l}=a;m.push({...l,exception:t.reason})}}let on;if(f.baselinePath!==void 0){let t=U.default.resolve(u,f.baselinePath);if(U.default.isAbsolute(f.baselinePath)||
f.baselinePath.split("/").some(n=>!n||n==="."||n===".."||jt.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(f.baselinePath))M(t,"baseline-error","Use a normalized proj\
ect-relative path for the diagnostic baseline.");else{let n=await Z(t);if(n!==void 0)try{on=(0,Le.readBaseline)(n)}catch(a){M(t,"baseline-error",`Cannot use sou\
rce baseline: ${a.message}`)}}}let ti=[],dt=[];for(let t of d){if(ei.has(t))continue;if(t.severity!=="error"||!(0,Le.isExceptableRule)(t.rule)){dt.push(t);continue}
let n=xe.getSourceFile(U.default.resolve(u,t.file)),a=n?(0,Le.typescriptBaselineContext)(n,t.line,t.column):[],o=t.baseline_subject?(0,Le.withBaselineContext)(t,
...a):{...t,baseline_context:null};if(!on||!o.baseline_context){dt.push(o);continue}let p=(0,Le.fingerprint)(o),l=on.get(p)??0;l>0?(on.set(p,l-1),ti.push(o)):dt.
push(o)}let ni=(t,n)=>t.file.localeCompare(n.file)||t.line-n.line||t.column-n.column||t.rule.localeCompare(n.rule)||t.message.localeCompare(n.message);dt.sort(ni),
m.sort(ni),ti.sort(ni);let uo=!dt.some(t=>t.severity==="error");return{status:uo?dt.length?"warnings":"passed":"failed",valid:uo,files:c.size+[...un].filter(t=>!Oe(
t)).length,checked:s,diagnostics:dt,exceptions:m,source_roots:i.source_roots,...(0,Bo.propertyWarnings)(dt,b),...on?{existing_diagnostics:ti}:{},...se.length?{excluded_projects:se}:
{}}}0&&(module.exports={angularDeclarations,checkSources});
