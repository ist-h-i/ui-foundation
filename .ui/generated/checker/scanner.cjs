"use strict";var Go=Object.create;var Sn=Object.defineProperty;var _o=Object.getOwnPropertyDescriptor;var Yo=Object.getOwnPropertyNames;var Qo=Object.getPrototypeOf,Zo=Object.prototype.hasOwnProperty;var xn=(p,i)=>()=>{try{return i||p((i={exports:{}}).exports,i),i.exports}catch(u){throw i=0,u}},Jo=(p,i)=>{for(var u in i)Sn(p,u,{get:i[u],enumerable:!0})},so=(p,i,u,r)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let l of Yo(i))!Zo.call(p,l)&&l!==u&&Sn(p,l,{get:()=>i[l],enumerable:!(r=_o(i,l))||r.enumerable});return p};var Ve=(p,i,u)=>(u=p!=null?Go(Qo(p)):{},so(i||!p||!p.__esModule?Sn(u,"default",{value:p,enumerable:!0}):u,p)),Xo=p=>so(Sn({},"__esModule",{value:!0}),p);var en=xn((xs,ao)=>{ao.exports=require("./runtime.cjs").compiler("typescript")});var wn=xn((ws,ro)=>{ro.exports=require("./vendor/postcss.cjs").postcss});var ni=xn((Es,uo)=>{uo.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var co=xn((ks,lo)=>{lo.exports=require("./runtime.cjs").compiler("@angular/compiler")});var gs={};Jo(gs,{angularDeclarations:()=>fs,checkSources:()=>ms});module.exports=Xo(gs);var yt=Ve(require("node:fs/promises"),1),Ie=Ve(require("node:fs"),1),B=Ve(require("node:path"),1),
e=Ve(en(),1),Ft=Ve(wn(),1),si=Ve(ni(),1),te=Ve(co(),1),Fe=require("./styles.cjs");var po=require("./vendor/tailwindcss.cjs"),fo=Ve(wn(),1),mo=Ve(require("./vendor/postcss-selector-parser.cjs"),1),En=Ve(require("./vendor/postcss-value-parser.cjs"),1),
go=require("./styles.cjs"),es;function ho(){return es??=(async()=>{let p=await(0,po.__unstable__loadDesignSystem)(""),i=[...p.utilities.keys("static"),...p.utilities.
keys("functional"),...(0,go.fallbackUtilityRoots)()],u=new Map;return Object.assign(r=>{if(u.has(r))return u.get(r);let l=p.candidatesToCss([r])[0];if(!l){u.set(
r,void 0);return}let d=fo.default.parse(l),m=[];d.walkDecls(K=>{let z=K.parent;for(;z;){if(z.type==="rule"){let Z=!1;if((0,mo.default)(se=>se.walkClasses(X=>{X.
value===r&&(Z=!0)})).processSync(z.selector),Z){m.push(K);break}}z=z.parent}});let s=p.parseCandidate(r)[0],g=s?.kind==="arbitrary"?s.value:s?.kind==="functiona\
l"&&s.value?.kind==="arbitrary"?s.value.value:void 0,k=new Set,b=s?.kind==="functional"||s?.kind==="arbitrary"?s.modifier:void 0,v=[g,b?.kind==="arbitrary"?b.value:
void 0].filter(K=>K!==void 0).join(" ");(0,En.default)(v).walk(K=>{if(K.type==="function"&&K.value==="var"){let z=K.nodes.find(Z=>Z.type==="word")?.value;z&&k.add(
z)}});let L=new Map(m.filter(K=>K.prop.startsWith("--tw-")).map(K=>[K.prop,K.value])),M=(K,z=new Set)=>{let Z=(0,En.default)(K);return Z.walk(se=>{if(se.type!==
"function"||se.value!=="var")return;let X=se.nodes.find(ce=>ce.type==="word")?.value;if(!X?.startsWith("--tw-")||k.has(X))return;let re=se.nodes.findIndex(ce=>ce.
type==="div"&&ce.value===","),oe=re<0?"":En.default.stringify(se.nodes.slice(re+1)),ae=z.has(X)?"":M(L.get(X)??oe,new Set([...z,X]));return Object.assign(se,{type:"\
word",value:ae}),!1}),Z.toString()},J=[];for(let K of m){if(K.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(K.value)&&m.some(Z=>/^--tw-mask-.*-(size|position|color)$/.
test(Z.prop)))continue;if(!K.prop.startsWith("--tw-")){J.push([K.prop,M(K.value)]);continue}let z;if(/^--tw-gradient-(from|via|to)$/.test(K.prop))z="color";else if(K.
prop.endsWith("-color"))z="color";else if(/^--tw-mask-.*-position$/.test(K.prop))z="mask-position";else if(/^--tw-mask-.*-size$/.test(K.prop))z="mask-size";else if(/^--tw-gradient-.*-position$/.
test(K.prop))z="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(K.prop)&&g!==void 0){J.push(["outline-width",g]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(K.prop)?z=K.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(K.prop)?z="transform":K.prop==="--tw-font-weight"?z="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(K.prop)?z="box-shadow":K.prop==="--tw-text-shadow"?z="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(K.prop)&&(z="filter");z&&J.push([z,M(K.value)])}return u.set(r,J),J},{disjointClassPrefix:r=>{if(!/^[a-z]+-$/.test(r))return!1;let l=r.slice(0,-1);return!i.
some(d=>d===l||d.startsWith(`${l}-`))},variantThresholds:r=>{let l=p.parseVariant(r);for(;l?.kind==="compound";)l=l.variant;return l?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(l.root)&&l.value?.kind==="arbitrary"?[l.value.value]:[]}})})()}var ne=Ve(en(),1),Oe=p=>{for(;ne.default.isParenthesizedExpression(p)||ne.default.isAsExpression(p)||ne.default.isTypeAssertionExpression(p)||ne.default.isNonNullExpression(
p)||ne.default.isSatisfiesExpression(p);)p=p.expression;return p};function ii(p){let i=Oe(p);return ne.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&ne.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===ne.default.SyntaxKind.ThisKeyword&&!i.
expression.questionDotToken?i:void 0}function ts(p,i){let u=ii(p),r=ii(i);return!!u&&!!r&&u.expression.name.text===r.expression.name.text}function ns(p){return ne.default.
isBlock(p)?p.statements.length===1&&ne.default.isReturnStatement(p.statements[0])&&p.statements[0].expression?Oe(p.statements[0].expression):void 0:Oe(p)}function tn(p,i){
let u=Oe(p);return ne.default.isIdentifier(u)&&u.text===i}function Nt(p,i){let u=Oe(p);return ne.default.isBinaryExpression(u)&&u.operatorToken.kind===i?u:void 0}
function oi(p,i){let u=Oe(p);return ne.default.isStringLiteralLike(u)&&u.text===i}function yo(p){return Oe(p).kind===ne.default.SyntaxKind.NullKeyword}function is(p,i){
if(!ne.default.isIfStatement(p)||p.elseStatement)return!1;let u=Nt(p.expression,ne.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Nt(u.left,ne.default.SyntaxKind.
EqualsEqualsToken),l=Nt(u.right,ne.default.SyntaxKind.EqualsEqualsEqualsToken),d=ne.default.isBlock(p.thenStatement)&&p.thenStatement.statements.length===1?p.thenStatement.
statements[0]:p.thenStatement;return!!r&&tn(r.left,i)&&yo(r.right)&&!!l&&tn(l.left,i)&&oi(l.right,"")&&ne.default.isReturnStatement(d)&&!!d.expression&&oi(d.expression,
"")}function os(p){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(p.text);if(!i)return!1;let u=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
r=i[1];for(let l=0;l<r.length;l++){let d=r[l];if(!u.has(d))return!1;if(r[l+1]==="-"&&l+2<r.length){let m=r[l+2],s=d.charCodeAt(0),g=m.charCodeAt(0);if(s>g)return!1;
for(let k=s;k<=g;k++)if(!u.has(String.fromCharCode(k)))return!1;l+=2}}return!0}function ss(p,i){if(!ne.default.isIfStatement(p)||p.elseStatement)return!1;let u=Nt(
p.expression,ne.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Nt(u.left,ne.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!r||!ne.default.isTypeOfExpression(
Oe(r.left))||!tn(Oe(r.left).expression,i)||!oi(r.right,"string"))return!1;let l=Oe(u.right);if(!ne.default.isPrefixUnaryExpression(l)||l.operator!==ne.default.SyntaxKind.
ExclamationToken)return!1;let d=Oe(l.operand);if(!ne.default.isCallExpression(d)||d.arguments.length!==1||!tn(d.arguments[0],i)||d.questionDotToken||!ne.default.
isPropertyAccessExpression(d.expression)||d.expression.name.text!=="test")return!1;let m=Oe(d.expression.expression);if(!ne.default.isRegularExpressionLiteral(m)||
!os(m))return!1;let s=ne.default.isBlock(p.thenStatement)&&p.thenStatement.statements.length===1?p.thenStatement.statements[0]:p.thenStatement;return ne.default.
isThrowStatement(s)}function as(p,i){if(!ne.default.isBlock(p))return!1;let u=p.statements;if(u.length!==3&&u.length!==4)return!1;let r=u[0];if(!ne.default.isVariableStatement(
r)||!(r.declarationList.flags&ne.default.NodeFlags.Const)||r.declarationList.declarations.length!==1)return!1;let l=r.declarationList.declarations[0];if(!ne.default.
isIdentifier(l.name)||!l.initializer||!i.isTrustedInputRead(Oe(l.initializer)))return!1;let d=l.name.text,m=1;if(u.length===4&&!is(u[m++],d)||!ss(u[m++],d))return!1;
let s=u[m];return ne.default.isReturnStatement(s)&&!!s.expression&&tn(s.expression,d)}function Fo(p,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)
return!1;let u=ns(p);if(!u||!ne.default.isConditionalExpression(u)||!yo(u.whenFalse))return!1;let r=ii(u.condition),l=Nt(u.whenTrue,ne.default.SyntaxKind.PlusToken);
if(!r||!l||!ts(r,l.right)||!ne.default.isStringLiteralLike(Oe(l.left)))return!1;let d=Oe(l.left).text;if(!i.utilities.disjointClassPrefix(d))return!1;let m=i.resolveComputed(
r);return!!m&&as(m,i)}var It=Ve(require("node:path"),1),bo=Ve(wn(),1),vo=Ve(ni(),1);function So(p,i,u,r,l,d){let m=new Set(p.entries);if(![...m].some(z=>i.has(z)))return;let s=new Set,g=new Map,k=new Set,b=new Set,v=new Set(l),L=d&&r!=="unknown"&&
p.entries.every(z=>i.has(z));function M(z,Z,se){try{let X=se?vo.default.parse(z):bo.default.parse(z);/\$|#\{|\\/.test(z)&&(L=!1),X.walkAtRules(re=>{if(re.name.toLowerCase()===
"property"&&v.add(re.params.trim()),m.has(Z)&&se&&re.parent===X&&re.name==="use"){let oe=/^(['"])(\.\/[\w/-]+)\1$/.exec(re.params);if(oe){let ae=It.default.posix.
join(It.default.posix.dirname(Z),oe[2]),ce=It.default.posix.join(It.default.posix.dirname(ae),"_"+It.default.posix.basename(ae)+".scss");i.has(ce)&&!i.has(ae+".\
scss")&&s.add(ce)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(re.name)&&(L=!1)}),X.walkDecls(re=>{let oe=re.prop;if(!oe.startsWith(
"--"))return;let ae=re.parent;if(!m.has(Z)||ae?.type!=="rule"||ae.parent!==X||ae.selector!==":root"){b.add(oe);return}g.has(oe)&&k.add(oe);let ce=re.source.start;
g.set(oe,{value:re.value.trim(),root:{name:oe,file:Z,line:ce.line,column:ce.column}})})}catch{L=!1}}for(let[z,Z]of i)M(Z,z,z.endsWith(".scss"));for(let z of u)M(
z,"",!0);let J=z=>{let Z=g.get(z),se=Z?.value;return!Z||!se||k.has(z)||v.has(z)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(se)||/\$|#\{|\\/.test(se)?
{complete:!1,candidates:[]}:{complete:L&&!b.has(z)&&r!=="unknown"&&!r.has(z),candidates:[{value:se,resolve:J,root:Z.root}]}};return{lookup:z=>b.has(z)||r!=="unk\
nown"&&r.has(z)?{complete:!1,candidates:[]}:J(z),partials:s}}var Io=require("./report.cjs");var ht=Ve(require("node:path"),1),fe=Ve(en(),1);var rs=["circle-check","circle-alert","info","search","x","chevron-right","chevron-down","copy","calendar","menu","plus","loader-circle"],xo=[...rs,"folder"],wo="\
icons/lucide.ts";var kn={basic:["action-control","core","forms","layout","disclosure","step-navigation","page-frame","navigation","feedback","data-table","selection","display","\
file-upload","dialog","dialog-variants","action-tools","navigation-menus","containers","overlays","notices","content","form-controls","date-controls","form-work\
flow","filters","collections","sortable-list","motion","trees","advanced-table","media","boards","file-browser","messaging","feature-models"],specialist:["map",
"chart","gantt","pdf-viewer","spreadsheet","diagram","scheduler","agenda","code-editor","rich-text-editor","markdown-editor","diff-viewer","json-viewer","qr-cod\
e","barcode"],named:{dialog:["Dialog","DialogTemplate","DialogCloseRequest","DialogCloseReason","DialogResult","DialogContext"]}};var Eo=kn.named;function ko(p){return["icons.ts","icons/defaults.ts",...xo.map(i=>`icons/${i}.ts`),...kn.basic.map(i=>i+".ts"),...p.icons?.lucide_interop?[wo]:[],
...kn.specialist.map(i=>i+".ts"),"index.ts"]}function To(p){let{angularOutput:i,config:u,compilerHost:r,compilerOptions:l,resolutionCache:d,checker:m,fileKey:s,within:g,projectPath:k,resolveModule:b,warn:v}=p,
L=ko(u).map(oe=>ht.default.join(i,oe)),M=new Set(L.map(s)),J=s(ht.default.join(i,"index.ts")),K=new Map(Object.entries(Eo).map(([oe,ae])=>[s(ht.default.join(i,oe+
".ts")),new Set(ae)]));function z(oe,ae){return Z(oe.text,ae,oe)}function Z(oe,ae,ce){return b(oe,ae,ce)?.resolvedFileName}let se;function X(){if(se)return se;se=
new Map;let oe=new Map;function ae(ue){let Y=s(ue),ee=oe.get(Y);if(ee)return ee;let pe=[];if(oe.set(Y,pe),!r.fileExists(ue))return pe;let ge=r.readFile(ue);if(ge===
void 0)return pe;let de=fe.default.createSourceFile(ue,ge,{languageVersion:fe.default.ScriptTarget.Latest,impliedNodeFormat:fe.default.getImpliedNodeFormatForFile(
ue,d.getPackageJsonInfoCache(),r,l)},!0);for(let he of de.statements){if(!fe.default.isExportDeclaration(he)||!he.moduleSpecifier||!fe.default.isStringLiteralLike(
he.moduleSpecifier)||he.exportClause&&!fe.default.isNamedExports(he.exportClause))continue;let Ee=z(he.moduleSpecifier,de);!Ee||!g(i,Ee)||pe.push({target:Ee,names:he.
exportClause&&new Map(he.exportClause.elements.map(be=>[be.name.text,(be.propertyName??be.name).text]))})}return pe}for(let ue of L){let pe=function(ge,de,he){let Ee=s(
ge),be=Y.get(Ee);be||(be=new Map,Y.set(Ee,be)),(de===he||!be.has(de))&&be.set(de,he)};var ce=pe;let Y=new Map,ee=K.get(s(ue));for(let{target:ge,names:de}of ae(ue))
if(de){for(let[he,Ee]of de)if(!(ee&&!ee.has(he))){pe(ge,Ee,he);for(let be of ae(ge)){let nt=be.names?be.names.get(Ee):Ee;nt&&pe(be.target,nt,he)}}}se.set(ue,Y)}
return se}function re(oe,ae,ce){let ue=m.getSymbolAtLocation(oe),Y=[];if(ue&&ue.flags&fe.default.SymbolFlags.Module)for(let ee of m.getExportsOfModule(ue)){if(!ae.
includes(ee.name))continue;let pe=ee.flags&fe.default.SymbolFlags.Alias?m.getAliasedSymbol(ee):ee,ge=pe.declarations?.[0]?.getSourceFile().fileName;ge&&g(i,ge)&&
s(ge)!==ce&&Y.push({imported:ee.name,original:pe.name,key:s(ge)})}return Y}return function(ae){function ce(Y,ee=[],pe=!1){let ge=b(Y.text,ae,Y);pe||p.reviewValueImport(
ae,Y,ge);let de=ge?.resolvedFileName;if(!de||!g(i,de))return;let he=s(de);if(M.has(he)){let be=K.get(he);if(!be||ee.length&&ee.every(nt=>be.has(nt)))return;v(ae,
Y,`Only named public exports are supported from ${k(de)}.`,`Use named imports or re-exports of: ${[...be].join(", ")}.`);return}let Ee="Use a public API where a\
vailable, or request a public export for this dependency.";if(ee.length){let be=new Map,nt=re(Y,ee,he),St;for(let[ke,Be]of X()){let Me=s(ke),We=K.get(Me),Te=new Map(
Be.get(he));for(let{imported:Se,original:R,key:j}of nt){let ct=j===Me?R:Be.get(j)?.get(R);ct&&(!We||We.has(ct))&&!Te.has(Se)&&Te.set(Se,ct)}if(!ee.some(Se=>Te.has(
Se)))continue;let Ze=ht.default.relative(ht.default.dirname(ae.fileName),ke).split(ht.default.sep).join("/").replace(/\.ts$/,""),xt=Ze.startsWith("../")?Ze:"./"+
Ze,Ot=(Y.text.endsWith(".js")?[xt+".js",xt]:[xt,xt+".js"]).find(Se=>{let R=Z(Se,ae,Y);return R!==void 0&&s(R)===Me});Ot&&(Me!==J?be.set(Ot,Te):ee.every(Se=>Te.has(
Se))&&(St=Ot))}let ye=[...be].find(([,ke])=>ee.every(Be=>ke.has(Be))),Pe=ee.map(ke=>[...be].find(([,Be])=>Be.has(ke)));if(ye){let[ke,Be]=ye,Me=ee.map(We=>Be.get(
We)===We?We:`${Be.get(We)} as ${We}`);Ee=ee.every(We=>Be.get(We)===We)?`Import the same names from '${ke}' instead.`:`Use the public exports { ${Me.join(", ")} \
} from '${ke}'. Keep your local aliases.`}else Pe.every(ke=>ke!==void 0)?Ee="Split the import by feature: "+Pe.map(([ke,Be],Me)=>`${Be.get(ee[Me])} from '${ke}'`).
join(", ")+".":St&&(Ee=`Use '${St}' only if the app resolves all specialist dependencies. Otherwise request a feature entry.`)}v(ae,Y,`Import resolves to intern\
al generated file ${k(de)}.`,Ee)}function ue(Y){if(fe.default.isImportDeclaration(Y)&&fe.default.isStringLiteralLike(Y.moduleSpecifier)){let ee=Y.importClause?.
namedBindings,pe=ee&&fe.default.isNamedImports(ee)&&!Y.importClause?.name?ee.elements:void 0,ge=Y.importClause?.isTypeOnly||!!pe?.length&&pe.every(de=>de.isTypeOnly);
ce(Y.moduleSpecifier,pe?.map(de=>(de.propertyName??de.name).text),ge)}if(fe.default.isExportDeclaration(Y)&&Y.moduleSpecifier&&fe.default.isStringLiteralLike(Y.
moduleSpecifier)){let ee=Y.exportClause,pe=ee&&fe.default.isNamedExports(ee)?ee.elements:void 0,ge=Y.isTypeOnly||!!pe?.length&&pe.every(de=>de.isTypeOnly);ce(Y.
moduleSpecifier,pe?.map(de=>(de.propertyName??de.name).text),ge)}if(fe.default.isImportTypeNode(Y)&&fe.default.isLiteralTypeNode(Y.argument)&&fe.default.isStringLiteralLike(
Y.argument.literal)){let ee=Y.qualifier;for(;ee&&fe.default.isQualifiedName(ee);)ee=ee.left;ce(Y.argument.literal,ee?[ee.text]:[],!0)}fe.default.isCallExpression(
Y)&&Y.expression.kind===fe.default.SyntaxKind.ImportKeyword&&Y.arguments[0]&&fe.default.isStringLiteralLike(Y.arguments[0])&&ce(Y.arguments[0]),fe.default.isImportEqualsDeclaration(
Y)&&fe.default.isExternalModuleReference(Y.moduleReference)&&Y.moduleReference.expression&&fe.default.isStringLiteralLike(Y.moduleReference.expression)&&ce(Y.moduleReference.
expression,[],Y.isTypeOnly),fe.default.forEachChild(Y,ue)}ue(ae)}}var ie=Ve(en(),1);function Co(p,i,u){if(!u||!ie.default.isForStatement(p)||i.statements.at(-2)!==p||!ie.default.isThrowStatement(i.statements.at(-1)))return;let r=X=>{
for(;ie.default.isParenthesizedExpression(X)||ie.default.isAsExpression(X)||ie.default.isTypeAssertionExpression(X)||ie.default.isNonNullExpression(X)||ie.default.
isSatisfiesExpression(X);)X=X.expression;return X},l=(X,re)=>u.getSymbolAtLocation(X)===u.getSymbolAtLocation(re)&&!!u.getSymbolAtLocation(X),d=p.initializer,m=p.
condition,s=p.incrementor;if(!d||!ie.default.isVariableDeclarationList(d)||!(d.flags&ie.default.NodeFlags.Let)||d.declarations.length!==1)return;let g=d.declarations[0];
if(!ie.default.isIdentifier(g.name)||!g.initializer||!ie.default.isNumericLiteral(g.initializer)||Number(g.initializer.text)!==0||!m||!ie.default.isBinaryExpression(
m)||m.operatorToken.kind!==ie.default.SyntaxKind.LessThanToken||!ie.default.isIdentifier(m.left)||!l(m.left,g.name))return;let k=r(m.right);if(!ie.default.isPropertyAccessExpression(
k)||k.name.text!=="length"||!ie.default.isIdentifier(k.expression)||!s||!(ie.default.isPostfixUnaryExpression(s)||ie.default.isPrefixUnaryExpression(s))||s.operator!==
ie.default.SyntaxKind.PlusPlusToken||!ie.default.isIdentifier(s.operand)||!l(s.operand,g.name)||!ie.default.isBlock(p.statement)||p.statement.statements.length!==
2)return;let[b,v]=p.statement.statements;if(!b||!ie.default.isVariableStatement(b)||!(b.declarationList.flags&ie.default.NodeFlags.Const)||b.declarationList.declarations.
length!==1)return;let L=b.declarationList.declarations[0];if(!ie.default.isIdentifier(L.name)||!L.initializer)return;let M=r(L.initializer);if(!ie.default.isElementAccessExpression(
M)||!ie.default.isIdentifier(M.expression)||!l(M.expression,k.expression)||!ie.default.isIdentifier(M.argumentExpression)||!l(M.argumentExpression,g.name)||!v||
!ie.default.isIfStatement(v)||v.elseStatement)return;let J=r(v.expression);if(!ie.default.isBinaryExpression(J)||J.operatorToken.kind!==ie.default.SyntaxKind.EqualsEqualsEqualsToken||
!ie.default.isIdentifier(J.left)||!ie.default.isIdentifier(J.right))return;let K=l(J.left,L.name)?J.right:l(J.right,L.name)?J.left:void 0;if(!K||l(K,L.name)||l(
K,g.name))return;let z=u.getSymbolAtLocation(K)?.valueDeclaration;if(!z||!(ie.default.isParameter(z)||ie.default.isVariableDeclaration(z)))return;let Z=v.thenStatement;
if(ie.default.isBlock(Z)){if(Z.statements.length!==1)return;Z=Z.statements[0]}if(!ie.default.isReturnStatement(Z)||!Z.expression)return;let se=r(Z.expression);if(!(!ie.default.
isIdentifier(se)||!l(se,L.name)))return{collection:k.expression,input:K}}var Ae=require("./application.cjs");var Ao={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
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
eAreNoAvailableSteps":{},"uiFoundation.yearPicker.formattedYear":{year:["number"]}};var Ln=require("./i18n.cjs");function cs(p){function i(r,l,d){return r instanceof te.TmplAstElement&&r.name===l&&!r.inputs.length&&!r.outputs.length&&!r.references.
length&&r.attributes.length===Object.keys(d).length&&Object.entries(d).every(([m,s])=>r.attributes.some(g=>g.name===m&&g.value===s))}if(!i(p,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||p.children.length!==
1)return!1;let u=p.children[0];return i(u,":svg:path",{d:"m6 9 6 6 6-6"})&&!u.children.length}var Vt=new Set(["node_modules",".git",".agents","dist","build","co\
verage","artifacts"]),ds=new Set([".ts",".html",".css",".scss"]),we=Symbol("unknown"),Q=(p,i)=>i===p||!B.default.relative(p,i).startsWith(".."+B.default.sep)&&B.default.
relative(p,i)!==".."&&!B.default.isAbsolute(B.default.relative(p,i)),Rt=(p,i)=>B.default.relative(p,i).split(B.default.sep).join("/");function $e(p,i,u,r,l,d){let m=p.
text.slice(0,Math.max(0,p.offset)),s=m.split(`
`).length,g=m.length-m.lastIndexOf(`
`);return{file:p.file,line:s,column:g,rule:i,severity:u,message:r,suggestion:l,source:d??p.text.slice(p.offset).split(`
`)[0]??""}}var vt=new WeakSet,Vo=new WeakMap,ai=new WeakMap;function Ro(p){if(!p.dynamic&&p.values.length===1)return p.values[0];let i=p.dynamic?[...p.values,we]:
p.values;return i.length?(vt.add(i),Vo.set(i,p),i):we}function nn(p){return p===we?{values:[],dynamic:!0}:Array.isArray(p)&&vt.has(p)?Vo.get(p)??{values:Le(p).filter(
i=>i!==we),dynamic:p.includes(we)}:{values:[p],dynamic:!1}}function et(p){return p===we?!0:Array.isArray(p)&&vt.has(p)?p.some(et):!!p}var He=p=>({values:p.flatMap(
i=>i.values),dynamic:p.some(i=>i.dynamic),fragments:p.some(i=>i.fragments),completeValues:p.flatMap(Ge)});function Le(p){return p.flatMap(i=>Array.isArray(i)&&vt.
has(i)?Le(i):[i])}function Ge(p){return Le(p.fragments?p.completeValues??[]:p.values)}function Tn(p,i,u){let r=Le(p.values).filter(g=>g!==we),l=g=>u==="&&"?!!g:
u==="||"?!g:g==null,d=r.filter(g=>!l(g)),m=p.dynamic||r.some(l),s=He([{...p,values:d,completeValues:Ge(p).filter(g=>!l(g))},...m?[i()]:[]]);return{...s,dynamic:p.
dynamic||s.dynamic}}function Mo(p,i,u){let r=Le(p.values).filter(d=>d!==we);return He([...p.dynamic||r.some(d=>!!d)?[i()]:[],...p.dynamic||r.some(d=>!d)?[u()]:[]])}
function tt(p){return p==null||["string","number","boolean"].includes(typeof p)}function ri(p,i){let u=[],r=!1;for(let m of Le(p.values))for(let s of Le(i.values)){
if(!tt(m)||!tt(s)){r=!0;continue}let g=typeof m=="string"||typeof s=="string"?String(m)+String(s):Number(m)+Number(s);typeof g=="number"&&!Number.isFinite(g)?r=
!0:u.push(g)}let l=p.dynamic||i.dynamic||r||!u.length||u.length>128,d=[];for(let m of Ge(p))for(let s of Ge(i))if(tt(m)&&tt(s)){let g=typeof m=="string"||typeof s==
"string"?String(m)+String(s):Number(m)+Number(s);(typeof g!="number"||Number.isFinite(g))&&d.push(g)}return l&&u.push(...p.values,...i.values),{values:u.slice(0,
128),dynamic:l,fragments:l,completeValues:d.slice(0,128)}}function Lo(p){return e.default.isBinaryExpression(p)&&p.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&
p.operatorToken.kind<=e.default.SyntaxKind.LastAssignment}function ps(p){return(e.default.isPrefixUnaryExpression(p)||e.default.isPostfixUnaryExpression(p))&&(p.
operator===e.default.SyntaxKind.PlusPlusToken||p.operator===e.default.SyntaxKind.MinusMinusToken)}function le(p){if(p&&(e.default.isIdentifier(p)||e.default.isStringLiteralLike(
p)||e.default.isNumericLiteral(p)))return p.text}function ze(p,i,u=new Set){if(u.has(p))return;if(u=new Set(u).add(p),e.default.isStringLiteralLike(p)||e.default.
isNumericLiteral(p))return p.text;if(e.default.isParenthesizedExpression(p)||e.default.isAsExpression(p)||e.default.isNonNullExpression(p)||e.default.isSatisfiesExpression(
p))return ze(p.expression,i,u);if(e.default.isBinaryExpression(p)&&p.operatorToken.kind===e.default.SyntaxKind.PlusToken){let d=ze(p.left,i,u),m=ze(p.right,i,u);
return d!==void 0&&m!==void 0?d+m:void 0}let r=i?.getSymbolAtLocation(p);r&&r.flags&e.default.SymbolFlags.Alias&&(r=i?.getAliasedSymbol(r));let l=r?.valueDeclaration;
return l&&e.default.isVariableDeclaration(l)&&e.default.isVariableDeclarationList(l.parent)&&l.parent.flags&e.default.NodeFlags.Const&&l.initializer?ze(l.initializer,
i,u):void 0}function me(p,i){if(e.default.isPropertyAccessExpression(p))return{receiver:p.expression,name:p.name.text};if(e.default.isElementAccessExpression(p))
return{receiver:p.expression,name:p.argumentExpression?ze(p.argumentExpression,i):void 0}}function bt(p){return e.default.canHaveDecorators(p)?e.default.getDecorators(
p)??[]:[]}function Oo(p,i){for(let u of i.statements){if(!e.default.isImportDeclaration(u)||!e.default.isStringLiteral(u.moduleSpecifier))continue;let r=u.importClause?.
namedBindings;if(r&&e.default.isNamedImports(r)&&e.default.isIdentifier(p)){let l=r.elements.find(d=>d.name.text===p.text);if(l)return{module:u.moduleSpecifier.
text,export:l.propertyName?.text??l.name.text}}if(r&&e.default.isNamespaceImport(r)&&e.default.isPropertyAccessExpression(p)&&e.default.isIdentifier(p.expression)&&
r.name.text===p.expression.text)return{module:u.moduleSpecifier.text,export:p.name.text}}}function je(p,i,u){let r=Oo(p,i),l=r?.module==="@angular/core"?r.export:
void 0;if(l&&u){let d=e.default.isPropertyAccessExpression(p)?p.expression:p;u.getSymbolAtLocation(d)?.declarations?.some(s=>e.default.isImportSpecifier(s)||e.default.
isNamespaceImport(s)||e.default.isImportClause(s))||(l=void 0)}if(!l&&u){let d=u.getSymbolAtLocation(e.default.isPropertyAccessExpression(p)?p.name:p),m=new Set;
for(;d&&!m.has(d)&&m.size<32;){if(m.add(d),d.declarations?.some(s=>s.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){l=
d.name;break}for(let s of d.declarations??[]){let g=e.default.isImportSpecifier(s)?s.parent.parent.parent:e.default.isExportSpecifier(s)?s.parent.parent:void 0;
g&&(e.default.isImportDeclaration(g)||e.default.isExportDeclaration(g))&&g.moduleSpecifier&&e.default.isStringLiteral(g.moduleSpecifier)&&g.moduleSpecifier.text===
"@angular/core"&&(e.default.isImportSpecifier(s)||e.default.isExportSpecifier(s))&&(l=s.propertyName?.text??s.name.text)}if(l||!(d.flags&e.default.SymbolFlags.Alias))
break;d=u.getImmediateAliasedSymbol(d)}}return l}function jo(p,i,u){let r=je(p,i,u);if(r==="Component")return"component";if(r==="Directive")return"directive"}var Po=new WeakMap,
Do=new Map([[te.ASTWithSource,"ASTWithSource"],[te.LiteralPrimitive,"LiteralPrimitive"],[te.LiteralArray,"LiteralArray"],[te.LiteralMap,"LiteralMap"],[te.Conditional,
"Conditional"],[te.Binary,"Binary"],[te.PropertyRead,"PropertyRead"],[te.Call,"Call"],[te.Interpolation,"Interpolation"],[te.PrefixNot,"PrefixNot"]]);function Mt(p){
let i=Po.get(p);if(i)return i;i=[];function u(r){e.default.isClassDeclaration(r)&&i.push(r),e.default.forEachChild(r,u)}return u(p),Po.set(p,i),i}function at(p,i){
for(let u of bt(p)){if(!e.default.isCallExpression(u.expression))continue;let r=jo(u.expression.expression,p.getSourceFile(),i);if(r&&u.expression.arguments[0])
return{kind:r,expression:u.expression.arguments[0]}}}var An=class p{constructor(i,u=[],r=new Map,l=new Map,d=[],m=new Map){this.checker=i;this.libraries=u;this.
bindings=r;this.ranges=l;this.sources=d;this.builtinIntegrity=m}checker;libraries;bindings;ranges;sources;builtinIntegrity;referenceCache=new WeakMap;referenceState={
indexed:new Set,bySymbol:new Map};computedOwnerEscapeCache=new WeakMap;ownerExposure={indexed:!1,owners:new Set};methodReplacementState={indexed:!1,writes:[],byMethod:new WeakMap};symbol(i){
return e.default.isIdentifier(i)&&e.default.isShorthandPropertyAssignment(i.parent)&&i.parent.name===i?this.checker?.getShorthandAssignmentValueSymbol(i.parent):
this.checker?.getSymbolAtLocation(e.default.isPropertyAccessExpression(i)?i.name:i)}computedValue(i,u=new Set){if(!i||!e.default.isCallExpression(i)||je(i.expression,
i.getSourceFile(),this.checker)!=="computed")return{values:[],dynamic:!0};let r=i.arguments[0];return!r||!e.default.isArrowFunction(r)||r.parameters.length?{values:[],
dynamic:!0}:e.default.isBlock(r.body)?this.blockValue(r.body,u):this.evaluate(r.body,u)}fork(){let i=new p(this.checker,this.libraries,new Map(this.bindings),new Map(
[...this.ranges].map(([u,r])=>[u,{...r}])),this.sources,this.builtinIntegrity);return i.referenceCache=this.referenceCache,i.referenceState=this.referenceState,
i.computedOwnerEscapeCache=this.computedOwnerEscapeCache,i.ownerExposure=this.ownerExposure,i.methodReplacementState=this.methodReplacementState,i}unwrapped(i){
for(;e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(i)||e.default.isSatisfiesExpression(
i);)i=i.expression;return i}standard(i,u){let r=this.symbol(i);return r?.name===u&&!!r.declarations?.some(l=>this.libraries.some(d=>Q(d,l.getSourceFile().fileName)))}ownInstanceFieldWrite(i){
if(!e.default.isPropertyAccessExpression(i)||i.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;let u=i;for(;u.parent&&!e.default.isClassDeclaration(
u.parent);)if(u=u.parent,e.default.isFunctionExpression(u)||e.default.isFunctionDeclaration(u))return!1;let r=u.parent;return!!r&&e.default.isClassDeclaration(r)&&
!r.heritageClauses?.length&&r.members.some(l=>e.default.isPropertyDeclaration(l)&&le(l.name)===i.name.text)}unknownIntrinsicMember(i,u){if(!e.default.isElementAccessExpression(
i)||ze(i.argumentExpression,this.checker)!==void 0)return!1;let r=this.unwrapped(i.expression),l=8;for(;e.default.isIdentifier(r)&&l-- >0;){let g=this.symbol(r)?.
valueDeclaration;if(!g||!e.default.isVariableDeclaration(g)||!g.initializer)break;r=this.unwrapped(g.initializer)}let d=this.checker?.getTypeAtLocation(r);if(u===
"Array"?e.default.isArrayLiteralExpression(r)||!!d&&!!this.checker?.isArrayType(d):e.default.isRegularExpressionLiteral(r)||d?.getSymbol()?.name==="RegExp")return!0;
let s=i;for(;(e.default.isParenthesizedExpression(s.parent)||e.default.isAsExpression(s.parent)||e.default.isNonNullExpression(s.parent))&&s.parent.expression===
s;)s=s.parent;return!!d&&!!(d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&e.default.isCallExpression(s.parent)&&s.parent.arguments.includes(s)&&
!!me(s.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(me(s.parent.expression,this.checker).name??"")}builtinIntact(i){
let u=this.builtinIntegrity.get(i);if(u!==void 0)return u;let r=!0,l=d=>{if(!r||e.default.isTypeNode(d))return;e.default.isIdentifier(d)&&["Function","eval"].includes(
d.text)&&this.standard(d,d.text)&&(r=!1);let m=me(d,this.checker);if(m?.name&&["constructor","eval","Function"].includes(m.name)&&(r=!1),e.default.isCallExpression(
d)){let s=me(d.expression,this.checker);if(s?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(s.name)&&d.arguments[0]){let g=d.arguments[0],
k=8;for(;e.default.isIdentifier(g)&&k-- >0;){let b=this.symbol(g)?.valueDeclaration;if(!b||!e.default.isVariableDeclaration(b)||!b.initializer)break;g=this.unwrapped(
b.initializer)}this.unknownIntrinsicMember(g,i==="Array"?"Array":"RegExp")&&(r=!1)}}if(i==="Array"){let s=me(d,this.checker),g=s?.name;if(g&&["includes","map","\
filter","some","every","find"].includes(g)&&this.written(this.accessUse(d))&&!this.ownInstanceFieldWrite(d)&&(r=!1),this.unknownIntrinsicMember(d,"Array")&&(r=!1),
g&&["constructor","__proto__","prototype"].includes(g)&&!(g==="prototype"&&s&&this.standard(s.receiver,"Object"))&&(r=!1),s&&this.standard(s.receiver,"Object")&&
(g===void 0||["getPrototypeOf","setPrototypeOf"].includes(g))&&(r=!1),g&&["getPrototypeOf","setPrototypeOf"].includes(g)&&(r=!1),e.default.isIdentifier(d)&&d.text===
"Object"&&this.standard(d,"Object")&&this.accessUse(d)===d&&(r=!1),e.default.isBindingElement(d)){let k=d.propertyName?e.default.isComputedPropertyName(d.propertyName)?
ze(d.propertyName.expression,this.checker):le(d.propertyName):le(d.name);(k===void 0?d.propertyName&&e.default.isComputedPropertyName(d.propertyName):["construc\
tor","prototype","__proto__"].includes(k))&&(r=!1)}if(e.default.isIdentifier(d)&&d.text==="Reflect"&&this.standard(d,"Reflect")&&(r=!1),e.default.isCallExpression(
d)){let k=me(d.expression,this.checker);if(k?.name==="defineProperty"&&this.standard(k.receiver,"Object")&&d.arguments[1]){let b=ze(d.arguments[1],this.checker);
(b===void 0||["includes","map","filter","some","every","find"].includes(b))&&(r=!1)}}}if(e.default.isIdentifier(d)&&d.text===i&&this.standard(d,i)){let s=this.accessUse(
d),g=!!this.checker&&!!(this.checker.getTypeAtLocation(s).flags&(e.default.TypeFlags.NumberLike|e.default.TypeFlags.StringLike|e.default.TypeFlags.BooleanLike)),
k=e.default.isCallExpression(s.parent)&&s.parent.expression===s||e.default.isNewExpression(s.parent)&&s.parent.expression===s,b=e.default.isPropertyAccessExpression(
s)&&s.expression===d&&!!this.checker?.getTypeAtLocation(s).getCallSignatures().length,v=s.parent,L=i==="Number"&&s===d&&e.default.isCallExpression(v)&&v.arguments.
includes(s)&&e.default.isPropertyAccessExpression(v.expression)&&["map","filter","some","every","find"].includes(v.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(v.expression.expression))&&!!this.symbol(v.expression)?.declarations?.some(M=>this.libraries.some(J=>Q(J,M.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(s)||!g&&!k&&!b&&!L)&&(r=!1)}e.default.forEachChild(d,l)};for(let d of this.sources)l(d);return this.builtinIntegrity.
set(i,r),r}nativeIntact(i){return this.builtinIntact(i)}hasOwnCall(i){return e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(i.expression)&&
i.expression.name.text==="hasOwn"&&this.standard(i.expression.expression,"Object")&&this.builtinIntact("Object")&&i.arguments.length===2}refine(i,u,r){if(i=this.
unwrapped(i),e.default.isPrefixUnaryExpression(i)&&i.operator===e.default.SyntaxKind.ExclamationToken){this.refine(i.operand,!u,r);return}if(e.default.isBinaryExpression(
i)&&(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken&&!u||i.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken&&u)){this.refine(i.left,u,
r),this.refine(i.right,u,r);return}if(e.default.isBinaryExpression(i)&&e.default.isTypeOfExpression(this.unwrapped(i.left))&&e.default.isStringLiteralLike(i.right)&&
i.right.text==="string"&&([e.default.SyntaxKind.EqualsEqualsEqualsToken,e.default.SyntaxKind.EqualsEqualsToken].includes(i.operatorToken.kind)&&u||[e.default.SyntaxKind.
ExclamationEqualsEqualsToken,e.default.SyntaxKind.ExclamationEqualsToken].includes(i.operatorToken.kind)&&!u)){let b=this.unwrapped(this.unwrapped(i.left).expression),
v=e.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;v&&(e.default.isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(v).some(
L=>this.written(this.accessUse(L)))&&this.ranges.set(v,{...this.ranges.get(v),string:!0})}let l,d,m,s=!1;if(u&&e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.name.text==="isSafeInteger"&&this.standard(i.expression.expression,"Number")&&this.builtinIntact("Number")&&i.arguments.length===1&&
(l=i.arguments[0],s=!0),e.default.isBinaryExpression(i)){let b=i.operatorToken.kind,v=this.evaluate(i.right,r);if(!v.dynamic&&v.values.length===1&&typeof v.values[0]==
"number"){let L=v.values[0];l=i.left,u||(b={[e.default.SyntaxKind.LessThanToken]:e.default.SyntaxKind.GreaterThanEqualsToken,[e.default.SyntaxKind.LessThanEqualsToken]:e.default.
SyntaxKind.GreaterThanToken,[e.default.SyntaxKind.GreaterThanToken]:e.default.SyntaxKind.LessThanEqualsToken,[e.default.SyntaxKind.GreaterThanEqualsToken]:e.default.
SyntaxKind.LessThanToken}[b]??e.default.SyntaxKind.Unknown),b===e.default.SyntaxKind.LessThanToken?m=Math.ceil(L)-1:b===e.default.SyntaxKind.LessThanEqualsToken?
m=Math.floor(L):b===e.default.SyntaxKind.GreaterThanToken?d=Math.floor(L)+1:b===e.default.SyntaxKind.GreaterThanEqualsToken?d=Math.ceil(L):l=void 0}}if(l){let b=this.
unwrapped(l),v=e.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;if(v&&(e.default.isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(
v).some(L=>this.written(this.accessUse(L)))){let L={...this.ranges.get(v)};if(s&&(L.integer=!0),d!==void 0&&(L.min=Math.max(L.min??-1/0,d)),m!==void 0&&(L.max=Math.
min(L.max??1/0,m)),this.ranges.set(v,L),L.integer&&Number.isSafeInteger(L.min)&&Number.isSafeInteger(L.max)&&L.max-L.min<128){let M=Array.from({length:Math.max(
0,L.max-L.min+1)},(K,z)=>L.min+z),J=this.bindings.get(v);this.bindings.set(v,{values:J&&!J.dynamic?J.values.filter(K=>M.includes(K)):M,dynamic:!1})}}}if(!u||!e.default.
isCallExpression(i))return;let g,k;if(e.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Array")&&i.arguments.
length===1){let b=this.evaluate(i.expression.expression,r);!b.dynamic&&b.values.every(v=>Array.isArray(v)&&!vt.has(v)&&v.every(L=>typeof L=="string"||typeof L==
"number"))&&(g=i.arguments[0],k={values:b.values.flatMap(v=>v),dynamic:!1})}else if(this.hasOwnCall(i)){let b=this.evaluate(i.arguments[0],r),v=this.unwrapped(i.
arguments[1]),L=e.default.isIdentifier(v)?this.symbol(v)?.valueDeclaration:void 0,M=this.evaluate(v,r);(L&&this.ranges.get(L)?.string||!M.dynamic&&M.values.length>
0&&M.values.every(K=>typeof K=="string"))&&!b.dynamic&&b.values.every(K=>!!K&&typeof K=="object"&&!Array.isArray(K))&&(g=i.arguments[1],k={values:b.values.flatMap(
K=>Object.keys(K)),dynamic:!1})}if(g&&k){g=this.unwrapped(g);let b=e.default.isIdentifier(g)?this.symbol(g)?.valueDeclaration:void 0;if(b&&(e.default.isParameter(
b)||e.default.isVariableDeclaration(b))&&!this.references(b).some(v=>this.written(this.accessUse(v)))){let v=this.bindings.get(b);this.bindings.set(b,v&&!v.dynamic?
{values:v.values.filter(L=>k.values.includes(L)),dynamic:!1}:k)}}}blockValue(i,u){let r=[],l=256,d=(s,g)=>{let k=g;for(let b of s){let v=[];for(let L of k){if(--l<
0){r.push({values:[],dynamic:!0});continue}let M=L.evaluator,J=Co(b,i,this.checker);if(J){let K=M.evaluate(J.collection,u),z=K.values.filter(oe=>Array.isArray(oe)&&
!vt.has(oe)),Z=z.flat().filter(tt),se=!K.dynamic&&z.length===K.values.length&&z.length>0&&z.every(oe=>oe.length<=32&&oe.every(tt)),X=M.evaluate(J.input,u),re=X.
dynamic?Z:Z.filter(oe=>Le(X.values).some(ae=>oe===ae));r.push({values:re,dynamic:!se||L.uncertain}),v.push({...L,uncertain:L.uncertain||!se});continue}if(e.default.
isReturnStatement(b)){let K=b.expression?M.evaluate(b.expression,u):{values:[void 0],dynamic:!1};r.push({...K,dynamic:K.dynamic||L.uncertain})}else if(!e.default.
isThrowStatement(b))if(e.default.isBlock(b))v.push(...d(b.statements,[L]));else if(e.default.isIfStatement(b)){let K=M.evaluate(b.expression,u),z=Le(K.values).filter(
Z=>Z!==we);for(let Z of[!0,!1]){if(!K.dynamic&&!z.some(re=>!!re===Z))continue;let se={evaluator:M.fork(),uncertain:L.uncertain};se.evaluator.refine(b.expression,
Z,u);let X=Z?b.thenStatement:b.elseStatement;v.push(...X?d(e.default.isBlock(X)?X.statements:[X],[se]):[se])}}else if(e.default.isVariableStatement(b)&&b.declarationList.
flags&e.default.NodeFlags.Const&&b.declarationList.declarations.every(K=>e.default.isIdentifier(K.name))){for(let K of b.declarationList.declarations)M.bindings.
set(K,M.declarationValue(K,u));v.push(L)}else{let K=z=>{e.default.isFunctionLike(z)||e.default.isClassDeclaration(z)||e.default.isClassExpression(z)||(e.default.
isReturnStatement(z)&&z.expression&&r.push({...M.evaluate(z.expression,u),dynamic:!0}),e.default.forEachChild(z,K))};K(b);for(let[z,Z]of M.bindings)M.bindings.set(
z,{...Z,dynamic:!0});v.push({evaluator:M,uncertain:!0})}}k=v}return k},m=d(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return m.length&&r.push({values:[
void 0],dynamic:m.some(s=>s.uncertain)}),r.length?He(r):{values:[],dynamic:!1}}argumentValue(i,u){let r=u.dynamic;for(let l of this.references(i)){let d=!1,m=l;
for(;m.parent&&m.parent!==i.parent;){if(m=m.parent,e.default.isTryStatement(m)||e.default.isFunctionLike(m)){d=!1;break}e.default.isThrowStatement(m)&&(d=!0)}if(!d&&
(this.written(this.accessUse(l))&&(r=!0),u.values.some(s=>!!s&&typeof s=="object"))){let s=l.parent;!(e.default.isPropertyAccessExpression(s)&&s.expression===l&&
["includes","join"].includes(s.name.text)&&e.default.isCallExpression(s.parent)&&s.parent.expression===s&&this.builtinIntact("Array")&&u.values.every(k=>Array.isArray(
k)&&k.every(b=>b===null||["string","number","boolean","undefined"].includes(typeof b))))&&this.objectReferenceUnsafe(l,u)&&(r=!0)}}return{...u,dynamic:r}}methodReplacementConstructor(i,u,r=new Set){
if(i=this.unwrapped(i),r.has(i)||r.size>8)return!1;r=new Set(r).add(i);let l=this.symbol(i);l&&l.flags&e.default.SymbolFlags.Alias&&(l=this.checker?.getAliasedSymbol(
l));let d=l?.valueDeclaration;return d===u?!this.references(u).some(m=>this.written(this.accessUse(m))):!!d&&e.default.isVariableDeclaration(d)&&e.default.isVariableDeclarationList(
d.parent)&&!!(d.parent.flags&e.default.NodeFlags.Const)&&!this.references(d).some(m=>this.written(m))&&!!d.initializer&&this.methodReplacementConstructor(d.initializer,
u,r)}methodReplacementReceiver(i,u,r=new Set){if(i=this.unwrapped(i),!this.checker||r.has(i)||r.size>8)return!1;if(r=new Set(r).add(i),e.default.isIdentifier(i)){
let s=this.symbol(i)?.valueDeclaration;if(s&&this.references(s).some(g=>this.written(g)))return!1;if(s&&e.default.isVariableDeclaration(s)&&e.default.isVariableDeclarationList(
s.parent)&&s.parent.flags&e.default.NodeFlags.Const&&s.initializer)return this.methodReplacementReceiver(s.initializer,u,r);if(!s||!e.default.isParameter(s))return!1}else{
if(e.default.isNewExpression(i))return e.default.isClassDeclaration(u.parent)&&this.methodReplacementConstructor(i.expression,u.parent);if(i.kind===e.default.SyntaxKind.
ThisKeyword){let s=i.parent;for(;s&&!e.default.isClassDeclaration(s)&&!e.default.isClassExpression(s);){if(e.default.isFunctionDeclaration(s)||e.default.isFunctionExpression(
s)||e.default.canHaveModifiers(s)&&e.default.getModifiers(s)?.some(g=>g.kind===e.default.SyntaxKind.StaticKeyword))return!1;s=s.parent}if(!s)return!1}else return!1}
let l=le(u.name),d=this.checker.getTypeAtLocation(i);return!l||d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)||d.getConstructSignatures().length?
!1:this.checker.getPropertyOfType(d,l)?.valueDeclaration===u}methodReplacementCallable(i,u=new Set){if(i=this.unwrapped(i),u.has(i)||u.size>8)return;if(u=new Set(
u).add(i),e.default.isArrowFunction(i)||e.default.isFunctionExpression(i))return i;if(!e.default.isIdentifier(i))return;let r=this.symbol(i);r&&r.flags&e.default.
SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let l=r?.valueDeclaration;if(!(!l||l.getSourceFile().isDeclarationFile||this.references(l).some(d=>this.
written(d)))){if(e.default.isFunctionDeclaration(l))return l.body?l:void 0;if(e.default.isVariableDeclaration(l)&&e.default.isVariableDeclarationList(l.parent)&&
l.parent.flags&e.default.NodeFlags.Const&&l.initializer){let d=m=>{for(let s=m.parent;s;s=s.parent){if(e.default.isPropertyDeclaration(s)&&!s.modifiers?.some(g=>g.
kind===e.default.SyntaxKind.StaticKeyword))return s;if(e.default.isFunctionLike(s)){if((e.default.isArrowFunction(s)||e.default.isFunctionExpression(s))&&e.default.
isExternalModule(s.getSourceFile())&&!s.asteriskToken&&!s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)){let g=s;for(;(e.default.isParenthesizedExpression(
g.parent)||e.default.isAsExpression(g.parent)||e.default.isTypeAssertionExpression(g.parent)||e.default.isNonNullExpression(g.parent)||e.default.isSatisfiesExpression(
g.parent))&&g.parent.expression===g;)g=g.parent;let k=e.default.isCallExpression(g.parent)&&g.parent.expression===g,b=!1;if(k&&e.default.isFunctionExpression(s)&&
!s.name){let v=L=>{e.default.isIdentifier(L)&&L.text==="arguments"&&(b=!0),b||e.default.forEachChild(L,v)};v(s)}if(k&&(!e.default.isFunctionExpression(s)||!s.name&&
!b))continue}return s}if(e.default.isSourceFile(s))return s}return m.getSourceFile()};return l.getSourceFile()===i.getSourceFile()&&i.getStart()<l.getEnd()&&d(l)===
d(i)?void 0:this.methodReplacementCallable(l.initializer,u)}}}methodReplacements(i){let u=this.methodReplacementState,r=u.byMethod.get(i);if(r)return r;if(!u.indexed){
u.indexed=!0;let m=s=>{if(!e.default.isTypeNode(s)){if(e.default.isBinaryExpression(s)&&s.operatorToken.kind===e.default.SyntaxKind.EqualsToken){let g=me(this.unwrapped(
s.left),this.checker);g&&u.writes.push({...g,value:s.right})}if(e.default.isCallExpression(s)&&s.arguments.length===2){let g=me(this.unwrapped(s.expression),this.
checker),k=this.unwrapped(s.arguments[1]);if(g?.name==="assign"&&this.standard(this.unwrapped(g.receiver),"Object")&&this.builtinIntact("Object")&&e.default.isObjectLiteralExpression(
k)&&k.properties.every(b=>(e.default.isPropertyAssignment(b)||e.default.isShorthandPropertyAssignment(b))&&le(b.name)!==void 0)){let b=new Map;for(let v of k.properties)
e.default.isPropertyAssignment(v)&&le(v.name)!=="__proto__"?b.set(le(v.name),v.initializer):e.default.isShorthandPropertyAssignment(v)&&b.set(v.name.text,v.name);
for(let[v,L]of b)u.writes.push({receiver:s.arguments[0],name:v,value:L})}}e.default.forEachChild(s,m)}};for(let s of this.sources.length?this.sources:[i.getSourceFile()])
m(s)}let l=[],d=le(i.name);for(let m of u.writes){if(!d||m.name!==d||!this.methodReplacementReceiver(m.receiver,i))continue;let s=this.methodReplacementCallable(
m.value);!s?.body||s.asteriskToken||s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||s.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||
g.initializer)||l.push(s)}return u.byMethod.set(i,l),l}methodValue(i,u,r=new Set){if(!i.body||r.has(i)||r.size>40||!e.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(k=>k.kind===e.default.SyntaxKind.ProtectedKeyword||k.kind===e.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(k=>k.kind===e.default.SyntaxKind.AsyncKeyword||
k.kind===e.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(k=>!e.default.isIdentifier(k.name)||k.dotDotDotToken||k.initializer))return{values:[],
dynamic:!0};let l=this.methodReplacements(i),d=l.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(k=>this.written(this.accessUse(k))),m=this.
fork();for(let[k,b]of this.runtimeParameters(i).entries())m.bindings.set(b,this.argumentValue(b,u[k]??{values:[],dynamic:!0}));let s=new Set(r).add(i),g=He([m.blockValue(
i.body,s),...l.map(k=>{if(!k.body)return{values:[],dynamic:!0};let b=this.fork();for(let[L,M]of this.runtimeParameters(k).entries())b.bindings.set(M,this.argumentValue(
M,u[L]??{values:[],dynamic:!0}));let v=new Set(s).add(k);return e.default.isBlock(k.body)?b.blockValue(k.body,v):b.evaluate(k.body,v)})]);return d?{...g,dynamic:!0,
classDomain:void 0}:g}runtimeParameters(i){return i.parameters.filter(u=>!e.default.isIdentifier(u.name)||u.name.text!=="this")}functionValue(i,u){let r=this.symbol(
i.expression);r&&r.flags&e.default.SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let l=r?.valueDeclaration;if(l&&e.default.isMethodDeclaration(l))return this.
methodValue(l,i.arguments.map(g=>this.evaluate(g,u)),u);let d=l&&e.default.isFunctionDeclaration(l)?l:l&&e.default.isVariableDeclaration(l)&&e.default.isVariableDeclarationList(
l.parent)&&l.parent.flags&e.default.NodeFlags.Const&&l.initializer&&e.default.isArrowFunction(l.initializer)?l.initializer:void 0;if(!d?.body||d.getSourceFile().
isDeclarationFile||!l||u.has(d)||u.size>40||d.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||e.default.isFunctionDeclaration(d)&&d.asteriskToken||
d.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||g.initializer)||this.references(l).some(g=>this.written(this.accessUse(g))))return;let m=this.
fork();for(let[g,k]of this.runtimeParameters(d).entries()){let b=this.evaluate(i.arguments[g],u);m.bindings.set(k,this.argumentValue(k,b))}let s=new Set(u).add(
d);return e.default.isBlock(d.body)?m.blockValue(d.body,s):m.evaluate(d.body,s)}exported(i){if(!e.default.isVariableDeclaration(i)||!e.default.isVariableDeclarationList(
i.parent)||!e.default.isVariableStatement(i.parent.parent))return!1;let u=i.parent.parent,r=u.parent;if(!e.default.isSourceFile(r))return!1;if(u.modifiers?.some(
m=>m.kind===e.default.SyntaxKind.ExportKeyword))return!0;let l=i.name,d=l&&this.checker?.getSymbolAtLocation(l);return!!d&&r.statements.some(m=>e.default.isExportDeclaration(
m)&&m.exportClause&&e.default.isNamedExports(m.exportClause)&&m.exportClause.elements.some(s=>this.checker?.getExportSpecifierLocalTargetSymbol(s)===d))}inputOwned(i){
if(bt(i).some(s=>je(e.default.isCallExpression(s.expression)?s.expression.expression:s.expression,i.getSourceFile(),this.checker)==="Input"))return!0;if(!e.default.
isClassDeclaration(i.parent))return!1;let u=at(i.parent,this.checker),r=u&&Je(u.expression,this)?.get("inputs");if(!r)return!1;let l=this.evaluate(r),d=le(i.name),
m=l.values.flatMap(s=>Array.isArray(s)?s:[s]);return l.dynamic||m.some(s=>typeof s=="string"?s.split(":")[0].trim()===d:s&&typeof s=="object"&&!Array.isArray(s)?
s.name===d:!0)}accessUse(i){let u=i;for(;(e.default.isPropertyAccessExpression(u.parent)||e.default.isElementAccessExpression(u.parent))&&u.parent.expression===
u||(e.default.isParenthesizedExpression(u.parent)||e.default.isAsExpression(u.parent)||e.default.isTypeAssertionExpression(u.parent)||e.default.isNonNullExpression(
u.parent)||e.default.isSatisfiesExpression(u.parent))&&u.parent.expression===u;)u=u.parent;return u}written(i){let u=i;for(;;){let l=u.parent;if((e.default.isParenthesizedExpression(
l)||e.default.isAsExpression(l)||e.default.isTypeAssertionExpression(l)||e.default.isNonNullExpression(l)||e.default.isSatisfiesExpression(l))&&l.expression===u||
e.default.isPropertyAssignment(l)&&l.initializer===u||e.default.isShorthandPropertyAssignment(l)&&l.name===u||(e.default.isSpreadElement(l)||e.default.isSpreadAssignment(
l))&&l.expression===u||e.default.isArrayLiteralExpression(l)&&l.elements.some(d=>d===u)||e.default.isObjectLiteralExpression(l)&&l.properties.some(d=>d===u))u=l;else
break}let r=u.parent;return e.default.isBinaryExpression(r)&&r.left===u&&r.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&r.operatorToken.kind<=e.default.
SyntaxKind.LastAssignment||(e.default.isForOfStatement(r)||e.default.isForInStatement(r))&&r.initializer===u||(e.default.isPrefixUnaryExpression(r)||e.default.isPostfixUnaryExpression(
r))&&[e.default.SyntaxKind.PlusPlusToken,e.default.SyntaxKind.MinusMinusToken].includes(r.operator)||e.default.isDeleteExpression(r)}objectReferenceUnsafe(i,u){
let r=this.accessUse(i);if(this.written(r)||e.default.isCallExpression(r.parent)&&r.parent.expression===r)return!0;let l=u.values,d=i;for(;d!==r;){let m=d.parent;
if(e.default.isPropertyAccessExpression(m)||e.default.isElementAccessExpression(m)){let s=e.default.isPropertyAccessExpression(m)?m.name.text:m.argumentExpression&&
(e.default.isStringLiteralLike(m.argumentExpression)||e.default.isNumericLiteral(m.argumentExpression))?m.argumentExpression.text:void 0;if(s===void 0){if(l.some(
g=>!g||typeof g!="object"||Object.values(g).some(k=>k!==null&&typeof k=="object")))return!0;l=l.flatMap(g=>Object.values(g)),d=m;continue}l=l.flatMap(g=>g&&typeof g==
"object"?[g[s]??we]:[we])}d=m}return l.some(m=>m===we||!!m&&typeof m=="object")}closedComputedBody(i){if(!i.modifiers?.some(l=>l.kind===e.default.SyntaxKind.ReadonlyKeyword)||
i.modifiers.some(l=>l.kind===e.default.SyntaxKind.StaticKeyword)||this.inputOwned(i)||e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(i.parent)||
this.references(i).some(l=>this.written(this.accessUse(l))))return;let u=i.initializer;if(!u||!e.default.isCallExpression(u)||je(u.expression,u.getSourceFile(),
this.checker)!=="computed")return;let r=u.arguments[0];return r&&e.default.isArrowFunction(r)&&!r.parameters.length?r.body:void 0}computedMemberValue(i,u=new Set){
let r=this.closedComputedBody(i);return r?{...e.default.isBlock(r)?this.blockValue(r,u):this.evaluate(r,u),classDomain:r}:{values:[],dynamic:!0}}computedCallBody(i){
let u=this.symbol(i.expression)?.valueDeclaration;return u&&e.default.isPropertyDeclaration(u)?this.closedComputedBody(u):void 0}trustedInputRead(i){if(!e.default.
isCallExpression(i)||i.arguments.length||!e.default.isPropertyAccessExpression(i.expression)||i.expression.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;
let u=this.symbol(i.expression)?.valueDeclaration;if(!u||!e.default.isPropertyDeclaration(u)||!u.modifiers?.some(l=>l.kind===e.default.SyntaxKind.ReadonlyKeyword)||
u.modifiers.some(l=>l.kind===e.default.SyntaxKind.StaticKeyword)||!e.default.isClassDeclaration(u.parent)||this.computedOwnerEscaped(u.parent)||this.references(
u).some(l=>this.written(this.accessUse(l))))return!1;let r=u.initializer;return!!r&&e.default.isCallExpression(r)&&je(r.expression,r.getSourceFile(),this.checker)===
"input"}classGuardIntact(){if(!this.builtinIntact("RegExp"))return!1;let i=!0,u=r=>{if(!i||e.default.isTypeNode(r))return;let l=me(r,this.checker);if(e.default.
isIdentifier(r)&&["Function","eval"].includes(r.text)&&this.standard(r,r.text)&&(i=!1),l?.name&&["getPrototypeOf","setPrototypeOf"].includes(l.name)&&(i=!1),this.
unknownIntrinsicMember(r,"RegExp")&&(i=!1),l?.name&&["constructor","__proto__","prototype"].includes(l.name)&&!(l.name==="prototype"&&this.standard(l.receiver,"\
Object"))&&(i=!1),l&&this.standard(l.receiver,"Object")&&(l.name===void 0||["getPrototypeOf","setPrototypeOf"].includes(l.name))&&(i=!1),e.default.isIdentifier(
r)&&r.text==="Object"&&this.standard(r,"Object")&&this.accessUse(r)===r&&(i=!1),e.default.isBindingElement(r)){let d=r.propertyName?e.default.isComputedPropertyName(
r.propertyName)?ze(r.propertyName.expression,this.checker):le(r.propertyName):le(r.name);(d===void 0?r.propertyName&&e.default.isComputedPropertyName(r.propertyName):
["constructor","prototype","__proto__"].includes(d))&&(i=!1)}if(e.default.isElementAccessExpression(r)&&this.standard(r.expression,"Object")&&(i=!1),e.default.isIdentifier(
r)&&r.text==="Reflect"&&this.standard(r,"Reflect")&&(i=!1),(e.default.isPropertyAccessExpression(r)&&["test","exec"].includes(r.name.text)&&this.written(r)||e.default.
isElementAccessExpression(r)&&r.argumentExpression&&(!e.default.isStringLiteralLike(r.argumentExpression)||["test","exec"].includes(r.argumentExpression.text))&&
this.written(r)&&/RegExp|prototype/.test(r.expression.getText()))&&(i=!1),e.default.isCallExpression(r)&&me(r.expression,this.checker)){let d=me(r.expression,this.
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
!e.default.isExportAssignment(b.parent)){let v=this.symbol(b);v&&v.flags&e.default.SymbolFlags.Alias&&(v=this.checker?.getAliasedSymbol(v));let L=v?.valueDeclaration;
L&&e.default.isClassDeclaration(L)&&b!==L.name&&d(v)}e.default.isNewExpression(b)&&(d(this.symbol(this.unwrapped(b.expression))),s(this.checker?.getTypeAtLocation(
b))),(e.default.isAsExpression(b)||e.default.isTypeAssertionExpression(b))&&(s(this.checker?.getTypeAtLocation(b.expression)),s(this.checker?.getTypeAtLocation(
b))),(e.default.isParameter(b)||e.default.isPropertyDeclaration(b)||e.default.isVariableDeclaration(b)||e.default.isPropertyAccessExpression(b)||e.default.isElementAccessExpression(
b)||e.default.isCallExpression(b))&&s(this.checker?.getTypeAtLocation(b)),e.default.isClassDeclaration(b)&&b.heritageClauses?.some(v=>v.token===e.default.SyntaxKind.
ExtendsKeyword)&&s(this.checker?.getTypeAtLocation(b)),e.default.forEachChild(b,k)};for(let b of this.sources)k(b)}if(this.ownerExposure.owners.has(i))return!0;
let u=this.computedOwnerEscapeCache.get(i);if(u!==void 0)return u;let r=!1,l=d=>{if(!(r||e.default.isClassDeclaration(d)||e.default.isClassExpression(d)||e.default.
isFunctionDeclaration(d)||e.default.isFunctionExpression(d)||(e.default.isMethodDeclaration(d)||e.default.isGetAccessorDeclaration(d)||e.default.isSetAccessorDeclaration(
d))&&d.parent!==i)){if(d.kind===e.default.SyntaxKind.ThisKeyword){let m=d,s=!1;for(;(e.default.isParenthesizedExpression(m.parent)||e.default.isAsExpression(m.parent)||
e.default.isTypeAssertionExpression(m.parent)||e.default.isNonNullExpression(m.parent))&&m.parent.expression===m;)s||=e.default.isAsExpression(m.parent)||e.default.
isTypeAssertionExpression(m.parent),m=m.parent;let g=m.parent;(s||!(e.default.isPropertyAccessExpression(g)||e.default.isElementAccessExpression(g))||g.expression!==
m||e.default.isElementAccessExpression(g)&&this.written(this.accessUse(g)))&&(r=!0)}e.default.forEachChild(d,l)}};for(let d of i.members)!e.default.isClassStaticBlockDeclaration(
d)&&!(e.default.canHaveModifiers(d)&&e.default.getModifiers(d)?.some(m=>m.kind===e.default.SyntaxKind.StaticKeyword))&&l(d);return this.computedOwnerEscapeCache.
set(i,r),r}references(i){let u=this.referenceCache.get(i);if(u)return u;let r=i.name,l=r?this.checker?.getSymbolAtLocation(r):void 0;if(!l)return[];l.flags&e.default.
SymbolFlags.Alias&&(l=this.checker?.getAliasedSymbol(l));let d=s=>{if(!e.default.isTypeNode(s)){if(e.default.isPropertyAccessExpression(s)||e.default.isIdentifier(
s)&&!(e.default.isPropertyAccessExpression(s.parent)&&s.parent.name===s)){let g=this.symbol(s);if(g&&g.flags&e.default.SymbolFlags.Alias&&(g=this.checker?.getAliasedSymbol(
g)),g){let k=this.referenceState.bySymbol.get(g)??[];k.push(s),this.referenceState.bySymbol.set(g,k)}}e.default.forEachChild(s,d)}};for(let s of this.sources.length?
this.sources:[i.getSourceFile()])this.referenceState.indexed.has(s)||(this.referenceState.indexed.add(s),d(s));let m=(l?this.referenceState.bySymbol.get(l)??[]:
[]).filter(s=>s!==r);return this.referenceCache.set(i,m),m}declarationValue(i,u=new Set){let r=this.evaluate(i.initializer,u),l=e.default.isVariableDeclaration(
i)?!(e.default.isVariableDeclarationList(i.parent)&&i.parent.flags&e.default.NodeFlags.Const):e.default.isPropertyDeclaration(i)?!i.modifiers?.some(m=>m.kind===
e.default.SyntaxKind.ReadonlyKeyword)||this.inputOwned(i):!1;e.default.isPropertyDeclaration(i)&&e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(
i.parent)&&(l=!0);let d=[];for(let m of this.references(i)){let s=m.parent;if(this.written(this.accessUse(m))&&(l=!0),e.default.isBinaryExpression(s)&&s.left===
m&&s.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&s.operatorToken.kind<=e.default.SyntaxKind.LastAssignment?(l=!0,s.operatorToken.kind===e.default.
SyntaxKind.EqualsToken&&d.push(this.evaluate(s.right,u))):(e.default.isPostfixUnaryExpression(s)||e.default.isPrefixUnaryExpression(s)&&[e.default.SyntaxKind.PlusPlusToken,
e.default.SyntaxKind.MinusMinusToken].includes(s.operator))&&(l=!0),r.values.some(g=>!!g&&typeof g=="object")){(this.exported(i)||e.default.isPropertyDeclaration(
i)&&!i.modifiers?.some(L=>L.kind===e.default.SyntaxKind.PrivateKeyword))&&(l=!0);let g=e.default.isShorthandPropertyAssignment(s)||e.default.isPropertyAssignment(
s)?s.parent:void 0,k=g&&e.default.isObjectLiteralExpression(g)&&e.default.isCallExpression(g.parent)&&jo(g.parent.expression,g.getSourceFile(),this.checker),b=e.default.
isCallExpression(s)&&this.hasOwnCall(s)&&s.arguments[0]===m,v=e.default.isSpreadAssignment(s)&&r.values.every(L=>!!L&&typeof L=="object"&&!Array.isArray(L)&&Object.
values(L).every(M=>M===null||typeof M!="object"));!k&&!v&&!b&&this.objectReferenceUnsafe(m,r)&&(l=!0)}}return{...He([r,...d]),dynamic:l||r.dynamic||d.some(m=>m.
dynamic)}}parameterValues(i,u){let r=i.parent,l=e.default.isArrowFunction(r)&&e.default.isVariableDeclaration(r.parent)&&e.default.isVariableDeclarationList(r.parent.
parent)&&r.parent.parent.flags&e.default.NodeFlags.Const?r.parent:e.default.isMethodDeclaration(r)&&r.modifiers?.some(b=>b.kind===e.default.SyntaxKind.PrivateKeyword)?
r:void 0;if(!l||this.exported(l)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let d=this.references(l),m=r.parameters.indexOf(i);if(!d.length)return{
values:[],dynamic:!0};let s=d.map(b=>e.default.isCallExpression(b.parent)&&b.parent.expression===b&&b.parent.arguments[m]?this.evaluate(b.parent.arguments[m],u):
{values:[],dynamic:!0}),g=He(s),k=this.references(i).some(b=>this.written(this.accessUse(b))||g.values.some(v=>!!v&&typeof v=="object")&&this.objectReferenceUnsafe(
b,g));return{...g,dynamic:g.dynamic||k}}mapKeys(i,u){let r=this.symbol(i)?.valueDeclaration;if(!r||!(e.default.isVariableDeclaration(r)||e.default.isPropertyDeclaration(
r))||!r.initializer||!e.default.isNewExpression(r.initializer))return{values:[],dynamic:!0};if(this.exported(r)||(e.default.isVariableDeclaration(r)?!(e.default.
isVariableDeclarationList(r.parent)&&r.parent.flags&e.default.NodeFlags.Const):!r.modifiers?.some(m=>m.kind===e.default.SyntaxKind.PrivateKeyword)))return{values:[],
dynamic:!0};let l=this.symbol(r.initializer.expression);if(l?.name!=="Map"||!l.declarations?.some(m=>this.libraries.some(s=>Q(s,m.getSourceFile().fileName))))return{
values:[],dynamic:!0};if(r.initializer.arguments?.length)return{values:[],dynamic:!0};let d=[];for(let m of this.references(r)){let s=m.parent;if(!(e.default.isForOfStatement(
s)&&s.expression===m)){if(!e.default.isPropertyAccessExpression(s)||s.expression!==m||!e.default.isCallExpression(s.parent)||s.parent.expression!==s){d.push({values:[],
dynamic:!0});continue}s.name.text==="set"?(d.push(this.evaluate(s.parent.arguments[0],u)),e.default.isExpressionStatement(s.parent.parent)||d.push({values:[],dynamic:!0})):
["get","has","delete","clear","entries","keys","values"].includes(s.name.text)||d.push({values:[],dynamic:!0})}}return d.length?He(d):{values:[],dynamic:!0}}evaluate(i,u=new Set,r){
if(!i||u.has(i)||u.size>40)return{values:[],dynamic:!0};let l=r?.(i);if(l)return l;u=new Set(u).add(i);let d=m=>this.evaluate(m,u,r);if(e.default.isStringLiteralLike(
i)||e.default.isNumericLiteral(i))return{values:[e.default.isNumericLiteral(i)?Number(i.text):i.text],dynamic:!1};if(i.kind===e.default.SyntaxKind.TrueKeyword||
i.kind===e.default.SyntaxKind.FalseKeyword)return{values:[i.kind===e.default.SyntaxKind.TrueKeyword],dynamic:!1};if(i.kind===e.default.SyntaxKind.NullKeyword)return{
values:[null],dynamic:!1};if(e.default.isIdentifier(i)&&i.text==="undefined"&&this.checker&&!this.checker.getSymbolAtLocation(i)?.declarations?.length)return{values:[
void 0],dynamic:!1};if(e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(
i)||e.default.isSatisfiesExpression(i))return d(i.expression);if(e.default.isConditionalExpression(i))return Mo(d(i.condition),()=>d(i.whenTrue),()=>d(i.whenFalse));
if(e.default.isPrefixUnaryExpression(i)){let m=d(i.operand);return i.operator===e.default.SyntaxKind.ExclamationToken?{values:Le(m.values).filter(s=>s!==we).map(
s=>!s),dynamic:m.dynamic}:[e.default.SyntaxKind.PlusToken,e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.TildeToken].includes(i.operator)?{values:m.values.
filter(s=>typeof s=="number").map(s=>i.operator===e.default.SyntaxKind.MinusToken?-s:i.operator===e.default.SyntaxKind.TildeToken?~s:s),dynamic:m.dynamic||!m.values.
every(s=>typeof s=="number")}:{values:[],dynamic:!0}}if(e.default.isBinaryExpression(i)){let m=d(i.left);if(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken)
return Tn(m,()=>d(i.right),"||");if(i.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken)return Tn(m,()=>d(i.right),"??");if(i.operatorToken.kind===
e.default.SyntaxKind.AmpersandAmpersandToken)return Tn(m,()=>d(i.right),"&&");let s=d(i.right);if([e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.AsteriskToken,
e.default.SyntaxKind.SlashToken,e.default.SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let g=[],k=!1;for(let b of Le(m.values))for(let v of Le(s.values)){
if(!tt(b)||!tt(v)){k=!0;continue}let L=Number(b),M=Number(v),J=i.operatorToken.kind===e.default.SyntaxKind.MinusToken?L-M:i.operatorToken.kind===e.default.SyntaxKind.
AsteriskToken?L*M:i.operatorToken.kind===e.default.SyntaxKind.SlashToken?L/M:L%M;Number.isFinite(J)?g.push(J):k=!0}return{values:g.slice(0,128),dynamic:m.dynamic||
s.dynamic||k||!g.length||g.length>128}}if(i.operatorToken.kind===e.default.SyntaxKind.PlusToken)return ri(m,s)}if(e.default.isTemplateExpression(i)){let m={values:[
i.head.text],dynamic:!1};for(let s of i.templateSpans){let g=d(s.expression),k=[],b=!1;for(let L of m.values)for(let M of Le(g.values))tt(M)?k.push(`${String(L)}${String(
M)}${s.literal.text}`):b=!0;g.dynamic&&k.push(...m.values,s.literal.text);let v=[];for(let L of Ge(m))for(let M of Ge(g))tt(M)&&v.push(`${String(L)}${String(M)}${s.
literal.text}`);m={values:k.slice(0,128),dynamic:m.dynamic||g.dynamic||b||k.length>128,fragments:m.dynamic||g.dynamic||b,completeValues:v.slice(0,128)}}return m}
if(e.default.isArrayLiteralExpression(i)){let m=i.elements.map(g=>e.default.isSpreadElement(g)?d(g.expression):d(g)),s=m.flatMap(g=>g.values);return ai.set(s,He(
m)),{values:[s],dynamic:m.some(g=>g.dynamic),fragments:m.some(g=>g.fragments)}}if(e.default.isObjectLiteralExpression(i)){let m={},s=!1,g=!1;for(let k of i.properties){
if(e.default.isSpreadAssignment(k)){let L=d(k.expression);s||=L.dynamic,g||=!!L.fragments;for(let M of L.values)M&&typeof M=="object"&&!Array.isArray(M)&&Object.
assign(m,M);continue}let b=le(k.name);if(!b){s=!0;continue}let v=e.default.isPropertyAssignment(k)?d(k.initializer):e.default.isShorthandPropertyAssignment(k)?d(
k.name):{values:[],dynamic:!0};m[b]=Ro(v),s||=v.dynamic,g||=!!v.fragments}return{values:[m],dynamic:s,fragments:g}}if(e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.expression.kind===e.default.SyntaxKind.ThisKeyword&&i.arguments.length===0){let m=this.symbol(i.expression)?.valueDeclaration;if(m&&
e.default.isPropertyDeclaration(m)&&m.modifiers?.some(s=>s.kind===e.default.SyntaxKind.ReadonlyKeyword)){let s=i.parent;for(;s&&!e.default.isClassDeclaration(s);)
s=s.parent;if(s===m.parent)return this.computedMemberValue(m,u)}}if(e.default.isCallExpression(i)){let m=this.functionValue(i,u);if(m)return m}if(e.default.isElementAccessExpression(
i)){let m=d(i.expression),s=d(i.argumentExpression),g=[];for(let k of m.values)for(let b of s.values)k&&typeof k=="object"&&(typeof b=="string"||typeof b=="numb\
er")&&g.push(Object.hasOwn(k,b)?k[String(b)]:we);return{values:Le(g).filter(k=>k!==we),dynamic:m.dynamic||s.dynamic||!g.length||g.includes(we)}}if(e.default.isPropertyAccessExpression(
i)){let m=d(i.expression),s=[];for(let g of m.values)g&&typeof g=="object"&&!Array.isArray(g)&&g[i.name.text]!==void 0&&s.push(g[i.name.text]);if(s.length)return{
values:s,dynamic:m.dynamic||s.includes(we)}}if(e.default.isIdentifier(i)||e.default.isPropertyAccessExpression(i)){let m=this.symbol(i);if(m&&m.flags&e.default.
SymbolFlags.Alias)try{m=this.checker.getAliasedSymbol(m)}catch{return{values:[],dynamic:!0}}let s=m?.valueDeclaration??m?.declarations?.[0];if(s&&this.bindings.
has(s)){let g=this.bindings.get(s),k=this.references(s).flatMap(b=>e.default.isBinaryExpression(b.parent)&&b.parent.left===b&&b.parent.operatorToken.kind===e.default.
SyntaxKind.EqualsToken?[d(b.parent.right)]:[]);return k.length?{...He([g,...k]),dynamic:!0}:g}if(s&&e.default.isParameter(s))return this.parameterValues(s,u);if(s&&
e.default.isBindingElement(s)&&e.default.isArrayBindingPattern(s.parent)&&s.parent.elements[0]===s&&e.default.isVariableDeclaration(s.parent.parent)){let g=s.parent.
parent.parent;if(e.default.isVariableDeclarationList(g)&&e.default.isForOfStatement(g.parent))return this.mapKeys(g.parent.expression,u)}if(s&&e.default.isVariableDeclaration(
s)&&!s.initializer&&e.default.isVariableDeclarationList(s.parent)&&e.default.isForOfStatement(s.parent.parent)){let g=d(s.parent.parent.expression);return{values:g.
values.flatMap(k=>Array.isArray(k)?k:[]),dynamic:!(s.parent.flags&e.default.NodeFlags.Const)||g.dynamic||g.values.some(k=>!Array.isArray(k))}}if(s&&(e.default.isVariableDeclaration(
s)||e.default.isPropertyDeclaration(s)||e.default.isPropertyAssignment(s)))return this.declarationValue(s,u);if(!this.checker&&e.default.isIdentifier(i)){for(let g of i.
getSourceFile().statements)if(e.default.isVariableStatement(g)){for(let k of g.declarationList.declarations)if(e.default.isIdentifier(k.name)&&k.name.text===i.text)
return d(k.initializer)}}}return{values:[],dynamic:!0}}};function Cn(p){for(;e.default.isParenthesizedExpression(p)||e.default.isAsExpression(p);)p=p.expression;
return p}function Je(p,i,u=new Set){if(p=Cn(p),u.has(p)||u.size>40)return;if(u=new Set(u).add(p),!e.default.isObjectLiteralExpression(p)){let l=i.checker?.getSymbolAtLocation(
p);l?.flags&&l.flags&e.default.SymbolFlags.Alias&&(l=i.checker?.getAliasedSymbol(l));let d=l?.valueDeclaration;return d&&e.default.isVariableDeclaration(d)&&d.initializer&&
d.initializer!==p?Je(d.initializer,i,u):void 0}let r=new Map;for(let l of p.properties)if(e.default.isPropertyAssignment(l)){let d=le(l.name);d&&r.set(d,l.initializer)}else
e.default.isShorthandPropertyAssignment(l)&&r.set(l.name.text,l.name);return r}function ve(p){return p.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
ve({values:i,dynamic:!1}):[])}var No=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function fs(p){let i=[],u=new An;for(let[r,l]of p){if(!r.endsWith(".ts"))continue;let d=e.default.createSourceFile(r,l,e.default.ScriptTarget.Latest,!0);for(let m of Mt(
d)){let s=at(m);if(!s)continue;let g=Je(s.expression,u),k=ve(u.evaluate(g?.get("selector")))[0];k&&i.push({file:r,name:m.name?.text??"(anonymous)",selector:k,kind:s.
kind})}}return i.sort((r,l)=>r.file.localeCompare(l.file)||r.name.localeCompare(l.name))}async function ms(p){let i=p.policy.checks;if(!i)return{status:"not_con\
figured",valid:!p.requireSourceChecks&&p.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let u=B.default.resolve(p.root),r=B.default.resolve(
u,p.config.output),l=new Map,d=[],m=[],s=0,g=new Set,k=t=>{let n=JSON.stringify([t.file,t.line,t.column,t.rule,t.source,t.message,t.severity]);g.has(n)||(g.add(
n),d.push(t))},b=new Map,v={policy:p.policy,emit:k,recordProperty(t,n){let a=b.get(t)??new Set;a.add(n),b.set(t,a)},checked:()=>{s++},utilities:await ho()},L=(t,n,a=0)=>({
file:Rt(u,t),text:n,offset:a}),M=(t,n,a,o="",f=0,c="error",F)=>k($e(L(t,o,f),n,c,a,c==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",F));async function J(t){if(!Q(u,t)){M(t,"source-error","Source path escapes the project root.");return}let n=B.default.
relative(u,t).split(B.default.sep),a=u;try{for(let o of n)if(a=B.default.join(a,o),(await yt.default.lstat(a)).isSymbolicLink()){M(t,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await yt.default.stat(t)).isFile()){M(t,"source-error","Expected a source file.");return}return await yt.default.
readFile(t,"utf8")}catch(o){M(t,"source-error",`Cannot read source: ${o.message}`);return}}let K=[];for(let t of i.i18n?.dictionaries??[]){let n=B.default.resolve(
u,t.file),a=await J(n);if(a!==void 0)try{K.push((0,Ln.readMessageDictionary)(a,t.complete))}catch(o){M(n,"source-error",`Cannot use message dictionary: ${o.message}`,
a)}}let z=i.i18n?(0,Ln.createMessageChecks)(i.i18n,K,{messages:new Map(Object.entries(Ao)),complete:!0}):void 0,Z=(t,n,a,o,f)=>(c,F,y,S,C,h,w=[],x={start:C,end:h})=>{
s++;let P=a.slice(x.start,x.end).trim(),T=(0,Ae.withBaselineSubject)($e(L(t,n,o(C)),c,F,y,S,P),"i18n",y,P);k(f?(0,Ae.withBaselineContext)(T,...f,...w):T)},se=[],
X=B.default.join(u,"angular.json"),re,oe=!1;try{await yt.default.lstat(X),oe=!0}catch(t){t.code!=="ENOENT"&&M(X,"source-error",`Cannot inspect Angular workspace\
: ${t.message}`)}if(oe){let t=await J(X);if(t!==void 0)try{let n=(0,Ae.workspaceSourceRoots)(X,t);n.length===1&&(re=n[0].styles);for(let{name:a,sourceRoot:o}of n){
let f=B.default.resolve(u,o),c=!Q(r,f)&&!B.default.relative(u,f).split(B.default.sep).some(y=>Vt.has(y));if(c&&i.source_roots.some(y=>Q(B.default.resolve(u,y),f)))
continue;let F=i.excluded_projects?.find(y=>y.name===a);if(F)se.push({name:a,source_root:o,reason:F.reason});else{let y=c&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";k($e(L(X,t),"uncovered-project","warning",`Angular proj\
ect ${a} is outside the inspected source roots: ${o}.`,`${y} For an intentional exclusion, record ${JSON.stringify(a)} with a reason in checks.excluded_projects\
.`,a))}}}catch(n){M(X,"parse-error",n.message,t)}}async function ae(t){if(!Q(u,t))return M(t,"source-error","Source root escapes the project root."),0;if(Q(r,t)||
B.default.relative(u,t).split(B.default.sep).some(n=>Vt.has(n)))return 0;try{let n=await yt.default.lstat(t);if(n.isSymbolicLink())return M(t,"source-error","Sy\
mlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let f of(await yt.default.readdir(t)).sort())o+=await ae(B.default.join(t,f));return o}
if(!n.isFile()||!ds.has(B.default.extname(t)))return 0;let a=await J(t);return a===void 0?0:(l.set(t,a),1)}catch(n){return M(t,"source-error",`Cannot enumerate \
source: ${n.message}`),0}}for(let t of i.source_roots){let n=B.default.resolve(u,t);await ae(n)||M(n,"source-error","Configured source root contains no inspecta\
ble source files.")}let ce=[],ue=[];function Y(t){let n=u;for(let a of B.default.relative(u,t).split(B.default.sep)){n=B.default.join(n,a);try{if(Ie.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let ee=i.local_component_roots===void 0?[u]:[];for(let t of i.local_component_roots??[]){let n=B.default.resolve(
u,t);if(!Q(u,n)||Q(r,n)||Y(n)||B.default.relative(u,n).split(B.default.sep).some(a=>Vt.has(a.toLowerCase()))){M(n,"source-error","Local component root must be a\
 project source directory without symlinks.");continue}try{if(Ie.default.statSync(n).isDirectory()){ee.push(n);continue}}catch{}M(n,"source-error","Local compon\
ent root is not an accessible source directory.")}function pe(t){return/\.d\.(?:ts|mts|cts)$/.test(t)||B.default.basename(t)==="package.json"}function ge(t,n=!1){
let a=B.default.resolve(t);if(!n&&(pe(a)||/\.(?:js|mjs|cjs)$/.test(a))){let o=[...ce,...pe(a)?ue:[]].find(f=>Q(f,a));if(o)try{return Q(Ie.default.realpathSync(o),
Ie.default.realpathSync(a))}catch{return!0}}return!(!Q(u,a)||Y(a)||!n&&Q(B.default.join(u,"node_modules"),a))}function de(t,n=!1){let a=B.default.resolve(t);if(!ge(
a,n)){M(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=Ie.default.readFileSync(
a,"utf8");return!n&&Q(u,a)&&!Q(B.default.join(u,"node_modules"),a)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(a)&&!pe(a)&&St(a,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&M(a,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function he(t,n=!1){let a=B.default.resolve(t);if(!ge(a,n))return(n||Ie.default.
existsSync(a))&&M(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return Ie.default.statSync(
a).isFile()}catch{return!1}}function Ee(t,n=!1){let a=B.default.resolve(t);if(!n&&[...ce,...ue].some(o=>Q(o,a)))try{return[...ce,...ue].some(o=>Q(Ie.default.realpathSync(
o),Ie.default.realpathSync(a)))&&Ie.default.statSync(a).isDirectory()}catch{return!1}if(!Q(u,a)||Y(a))return!1;try{return Ie.default.statSync(a).isDirectory()}catch{
return!1}}let be={useCaseSensitiveFileNames:e.default.sys.useCaseSensitiveFileNames,readFile:t=>de(t,!0),fileExists:t=>he(t,!0),readDirectory:t=>(Ee(t,!0)||M(B.default.
resolve(t),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},nt=new Set;function St(t,n){if(nt.has(t))return;nt.
add(t);let a=e.default.createSourceFile(t,n,e.default.ScriptTarget.Latest,!0),o=c=>{(c.startsWith(".")||B.default.isAbsolute(c))&&!ge(B.default.resolve(B.default.
dirname(t),c))&&M(t,"source-error",`Imported application source is outside the project or symlinked: ${c}`)};function f(c){(e.default.isImportDeclaration(c)||e.default.
isExportDeclaration(c))&&c.moduleSpecifier&&e.default.isStringLiteralLike(c.moduleSpecifier)&&o(c.moduleSpecifier.text),e.default.isImportTypeNode(c)&&e.default.
isLiteralTypeNode(c.argument)&&e.default.isStringLiteralLike(c.argument.literal)&&o(c.argument.literal.text),e.default.isCallExpression(c)&&c.expression.kind===
e.default.SyntaxKind.ImportKeyword&&c.arguments[0]&&e.default.isStringLiteralLike(c.arguments[0])&&o(c.arguments[0].text),e.default.forEachChild(c,f)}f(a);for(let c of a.
referencedFiles)o(c.fileName.startsWith(".")?c.fileName:"./"+c.fileName)}for(let[t,n]of l)t.endsWith(".ts")&&St(t,n);let ye={target:e.default.ScriptTarget.Latest,
module:e.default.ModuleKind.ESNext,moduleResolution:e.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let t=B.default.
resolve(u,i.tsconfig),n=await J(t);if(n!==void 0){let a=e.default.parseConfigFileTextToJson(t,n);if(a.error)M(t,"parse-error",e.default.flattenDiagnosticMessageText(
a.error.messageText,`
`),n);else{let o=e.default.parseJsonConfigFileContent(a.config,be,B.default.dirname(t));ye=o.options;for(let f of o.errors)f.code!==18003&&M(t,"parse-error",e.default.
flattenDiagnosticMessageText(f.messageText,`
`),n)}}}let Pe=e.default.createCompilerHost(ye),ke=t=>Pe.getCanonicalFileName(B.default.normalize(t)),Be=new Set([...l.keys()].map(ke)),Me=t=>Be.has(ke(t)),We=e.default.
getDefaultLibFilePath(ye),Te,Ze=B.default.join(u,"node_modules");try{Ie.default.statSync(Ze).isDirectory()&&ce.push(Ze,Ie.default.realpathSync(Ze))}catch{}if(Ie.default.
existsSync(We)&&(Te=B.default.dirname(We)),Te&&Q(u,Te)&&!Q(Ze,Te)&&Y(Te)&&(M(Te,"source-error","Packaged TypeScript library roots cannot traverse a source symli\
nk."),Te=void 0),Te){try{ue.push(Te,Ie.default.realpathSync(Te))}catch{}Pe.getDefaultLibFileName=t=>B.default.join(Te,B.default.basename(e.default.getDefaultLibFilePath(
t))),Pe.getDefaultLibLocation=()=>Te}else!ye.noLib&&[...l.keys()].some(t=>t.endsWith(".ts"))&&M([...l.keys()].find(t=>t.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let xt=t=>{let n=B.default.resolve(t);return Q(u,n)&&!Q(Ze,n)&&!Y(
n)?!0:[...ce,...ue].some(a=>Q(a,n))&&(Ee(n)||he(n))},Pn=[...ye.typeRoots??[],...ye.rootDirs??[],...ye.baseUrl?[ye.baseUrl]:[]],Ot=ye.baseUrl??(typeof ye.pathsBasePath==
"string"?ye.pathsBasePath:i.tsconfig?B.default.dirname(B.default.resolve(u,i.tsconfig)):u);for(let t of Object.values(ye.paths??{}))for(let n of t)Pn.push(B.default.
resolve(Ot,n.split("*")[0]||"."));for(let t of Pn)xt(t)||M(B.default.resolve(t),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(Pe.readFile=t=>de(t),Pe.fileExists=t=>he(t),Pe.directoryExists=t=>Ee(t),Pe.realpath=t=>Q(u,t)&&!Q(Ze,t)?t:ge(t)?(()=>{
try{return Ie.default.realpathSync(t)}catch{return t}})():t,Pe.getDirectories=t=>Ee(t)?Ie.default.readdirSync(t,{withFileTypes:!0}).filter(n=>Ee(B.default.join(
t,n.name))).map(n=>n.name):[],Pe.readDirectory=()=>[],Pe.getCurrentDirectory=()=>u,Te)for(let t of ye.lib??[])he(B.default.join(Te,t))||M(B.default.join(Te,t),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let Se=e.default.createProgram([...l.keys()].filter(
t=>t.endsWith(".ts")),ye,Pe),R=Se.getTypeChecker(),j=new An(R,ue,void 0,void 0,Se.getSourceFiles().filter(t=>!t.isDeclarationFile&&!Q(Ze,t.fileName))),ct=B.default.
join(r,"angular"),ui=t=>t.text.startsWith(".")&&Q(ct,B.default.resolve(B.default.dirname(t.getSourceFile().fileName),t.text))||(R.getSymbolAtLocation(t)?.declarations?.
some(n=>Q(ct,B.default.resolve(n.getSourceFile().fileName)))??!1),li=e.default.createModuleResolutionCache(u,Pe.getCanonicalFileName,ye);function ci(t,n,a){return e.default.
resolveModuleName(t,n.fileName,ye,Pe,li,void 0,e.default.getModeForUsageLocation(n,a,ye)).resolvedModule}let Bo=To({angularOutput:ct,config:p.config,compilerHost:Pe,
compilerOptions:ye,resolutionCache:li,checker:R,fileKey:ke,within:Q,resolveModule:ci,projectPath:t=>Rt(u,t),reviewValueImport(t,n,a){/^(motion|motion-dom|framer-motion|animejs|ola|shifty|tweenjs)(?:\/|$)/.
test(n.text)&&(a&&!a.isExternalLibraryImport||(s++,k($e(L(t.fileName,t.text,n.getStart(t)),"unresolved","warning",`Review the direct motion engine reference to \
'${n.text}'. Angular component approvals do not cover this API.`,"Prefer the generated motion entry. Check dependency approval and reduced motion for specialist\
 integrations.",n.getText(t)))))},warn(t,n,a,o){k($e(L(t.fileName,t.text,n.getStart(t)),"generated-internal-import","warning",a,o,n.getText(t)))}});for(let t of Se.
getSourceFiles())Me(t.fileName)&&Bo(t);function di(t){let n=j.evaluate(t.right);return[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.
SyntaxKind.AmpersandAmpersandEqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken].includes(t.operatorToken.kind)?n:t.operatorToken.kind===e.default.SyntaxKind.
PlusEqualsToken?ri({values:[],dynamic:!0},n):{values:[],dynamic:!0}}function pi(t){if(Lo(t)){let n;return{target:t.left,value:()=>n??=di(t)}}if(ps(t))return{target:t.
operand,value:()=>({values:[],dynamic:!0})}}function fi(t,n){let a=le(n.name),o=t.arguments.length?j.evaluate(t.arguments[0]):{values:a===void 0?[]:[a],dynamic:a===
void 0},f=Le(o.values);return{values:f.filter(c=>typeof c=="string").map(c=>/^attr\.(style|class|id)$/.exec(c)?.[1]??c),dynamic:o.dynamic||f.some(c=>typeof c!="\
string")}}for(let t of Se.getSyntacticDiagnostics())t.file&&Me(t.file.fileName)&&M(t.file.fileName,"parse-error",e.default.flattenDiagnosticMessageText(t.messageText,
`
`),t.file.text,t.start??0);let jt=[],dt=t=>ce.some(n=>Q(n,t))||Q(u,t)&&B.default.relative(u,t).split(B.default.sep).includes("node_modules"),mi={...ye,paths:void 0,
baseUrl:void 0},Wo=e.default.createModuleResolutionCache(u,Pe.getCanonicalFileName,mi),Dn=new Map,Bt=t=>t&&t.flags&e.default.SymbolFlags.Alias?R.getAliasedSymbol(
t):t;function Uo(t,n){let a=Dn.get(t);if(a!==void 0)return a;if(Dn.set(t,!1),t.text.startsWith(".")||B.default.isAbsolute(t.text)||!n.declarations?.some(S=>e.default.
isSourceFile(S)&&dt(S.fileName)))return!1;let o=t.getSourceFile(),f=ci(t.text,o,t);if(!f||!dt(f.resolvedFileName))return!1;let c=ye.paths||ye.baseUrl?e.default.
resolveModuleName(t.text,o.fileName,mi,Pe,Wo,void 0,Se.getModeForUsageLocation(o,t)).resolvedModule:f,F=c?.packageId?.name,y=!!c?.isExternalLibraryImport&&c.resolvedFileName===
f.resolvedFileName&&!!F&&(t.text===F||t.text.startsWith(F+"/"));return Dn.set(t,y),y}function wt(t,n,a,o){if(!e.default.isStringLiteralLike(t)||o.has(t))return[];
let f=R.getSymbolAtLocation(t);if(!f||Bt(R.getExportsOfModule(f).find(C=>C.name===n))!==a)return[];if(Uo(t,f))return[{surface:{specifier:t,module:f},export:n}];
let c=new Set(o).add(t),F=[],y=[],S=!1;for(let C of f.declarations??[])if(e.default.isSourceFile(C))for(let h of C.statements){if(n==="default"&&e.default.isExportAssignment(
h)&&!h.isExportEquals){S=!0,F.push(...hi(Cn(h.expression),a,c));continue}if(!(!e.default.isExportDeclaration(h)||h.isTypeOnly)&&(!h.exportClause&&h.moduleSpecifier&&
n!=="default"&&y.push(h.moduleSpecifier),!(!h.exportClause||!e.default.isNamedExports(h.exportClause))))for(let w of h.exportClause.elements)w.name.text===n&&(S=
!0,!w.isTypeOnly&&(h.moduleSpecifier?F.push(...wt(h.moduleSpecifier,(w.propertyName??w.name).text,a,c)):F.push(...gi(R.getExportSpecifierLocalTargetSymbol(w),a,
c))))}return S?F:y.flatMap(C=>wt(C,n,a,c))}function gi(t,n,a){let o=[];for(let f of t?.declarations??[])e.default.isImportSpecifier(f)&&!f.isTypeOnly&&!f.parent.
parent.isTypeOnly?o.push(...wt(f.parent.parent.parent.moduleSpecifier,(f.propertyName??f.name).text,n,a)):e.default.isImportClause(f)&&!f.isTypeOnly&&o.push(...wt(
f.parent.moduleSpecifier,"default",n,a));return o}function hi(t,n,a=new Set){let o=e.default.isPropertyAccessExpression(t)?t.expression:e.default.isQualifiedName(
t)?t.left:void 0;if(!o){let y=e.default.isIdentifier(t)?j.symbol(t):R.getSymbolAtLocation(t);return gi(y,n,a)}let f=e.default.isPropertyAccessExpression(t)?t.name.
text:t.right.text,c=R.getSymbolAtLocation(o),F=new Set;for(;c&&!F.has(c);){F.add(c);for(let y of c.declarations??[]){if(e.default.isNamespaceImport(y)&&!y.parent.
isTypeOnly)return wt(y.parent.parent.moduleSpecifier,f,n,a);if(e.default.isNamespaceExport(y)&&y.parent.moduleSpecifier&&!y.parent.isTypeOnly)return wt(y.parent.
moduleSpecifier,f,n,a)}c=c.flags&e.default.SymbolFlags.Alias?R.getImmediateAliasedSymbol(c):void 0}return[]}let Ko=t=>i.approved_components.some(n=>n.module===t.
module&&n.export===t.export),on=new te.DomElementSchemaRegistry;for(let t of Se.getSourceFiles())for(let n of Mt(t)){let a=at(n,R),o,f=a?.kind;if(a){let w=Je(a.
expression,j),x=w?.get("selector");o=ve(j.evaluate(x))[0],a.kind==="component"&&w&&(!x||o==="")&&(o=on.getDefaultComponentElementName())}if(!o)for(let w of n.members){
if(!e.default.isPropertyDeclaration(w)||!w.type||!e.default.isTypeReferenceNode(w.type))continue;let x=le(w.name);if(x!=="\u0275cmp"&&x!=="\u0275dir")continue;f=
x==="\u0275cmp"?"component":"directive";let P=w.type.typeArguments?.[1];P&&e.default.isLiteralTypeNode(P)&&e.default.isStringLiteral(P.literal)&&(o=P.literal.text)}
if(!o||!f)continue;let c=Q(r,t.fileName)||p.policy.generated_components.some(w=>w.name===n.name?.text&&w.selector===o&&ke(t.fileName)===ke(B.default.resolve(u,w.
file))),F=dt(t.fileName)&&/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(t.fileName.replaceAll("\\","/")),y=!!a&&!t.isDeclarationFile&&!dt(t.fileName)&&
ge(t.fileName)&&!B.default.relative(u,t.fileName).split(B.default.sep).some(w=>Vt.has(w.toLowerCase()))&&ee.some(w=>Q(w,t.fileName)),S=c?"generated":F?"angular":
y?"application":dt(t.fileName)?"external":"unknown",C=Me(t.fileName)?"inside":y?"outside":"not-applicable",h=S==="application"&&C==="outside"?i.unchecked_local_components??
"error":S==="generated"||S==="angular"||S==="application"?"allow":"error";jt.push({file:t.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:f,node:n,ownership:S,
inspection:C,usage:h})}for(let t of p.policy.generated_components)jt.some(n=>n.ownership==="generated"&&ke(n.file)===ke(B.default.resolve(u,t.file))&&n.selector===
t.selector&&n.name===t.name)||jt.push({...t,ownership:"generated",inspection:"not-applicable",usage:"allow"});function yi(t){return bt(t).some(n=>e.default.isCallExpression(
n.expression)&&je(n.expression.expression,t.getSourceFile(),R)==="Pipe")?!0:t.members.some(n=>{if(!e.default.isPropertyDeclaration(n)||le(n.name)!=="\u0275pipe"||
!n.type||!e.default.isTypeReferenceNode(n.type))return!1;let a=n.type.typeName;if(e.default.isIdentifier(a))return je(a,t.getSourceFile(),R)==="\u0275\u0275PipeDeclaratio\
n";if(e.default.isQualifiedName(a)&&e.default.isIdentifier(a.left)){for(let o of t.getSourceFile().statements)if(e.default.isImportDeclaration(o)&&e.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&e.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===a.left.text&&a.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let Fi=new Map(jt.filter(t=>t.node).map(t=>[t.node,t]));
function Nn(t){for(let n of bt(t)){let a=n.expression;if(e.default.isCallExpression(a)&&je(a.expression,t.getSourceFile(),R)==="NgModule")return a}}function bi(t){
if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t)||e.default.isNonNullExpression(t))return t.expression;
if(!e.default.isCallExpression(t)||t.arguments.length!==1||je(t.expression,t.getSourceFile(),R)!=="forwardRef")return;let n=Cn(t.arguments[0]);if(!e.default.isArrowFunction(
n)&&!e.default.isFunctionExpression(n))return;if(!e.default.isBlock(n.body))return n.body;let[a]=n.body.statements;if(n.body.statements.length===1&&e.default.isReturnStatement(
a))return a.expression}function vi(t){if(t){if(e.default.isVariableDeclaration(t))return t.initializer;if(e.default.isExportAssignment(t)&&!t.isExportEquals)return t.
expression}}function it(t,n,a=new Set,o=[],f=!1){if(a.has(t)){f&&(n.incompleteModule=!0);return}let c=new Set(a).add(t);if(e.default.isArrayLiteralExpression(t)||
e.default.isTupleTypeNode(t)){for(let I of t.elements)it(e.default.isSpreadElement(I)?I.expression:I,n,c,o,f);return}let F=bi(t);if(F){it(F,n,c,o,f);return}if(f&&
e.default.isCallExpression(t)&&e.default.isPropertyAccessExpression(t.expression)){let I=t.expression.expression,E=Bt(R.getSymbolAtLocation(I)),V=R.getTypeAtLocation(
t).getProperty("ngModule"),q=V&&R.getTypeOfSymbolAtLocation(V,t).getConstructSignatures();if(E&&q?.length===1&&q[0].getReturnType().getSymbol()===E){it(I,n,c,o,
f);return}}if(t.kind===e.default.SyntaxKind.NeverKeyword)return;let y=e.default.isTypeQueryNode(t)?t.exprName:e.default.isTypeReferenceNode(t)?t.typeName:t,S=Bt(
e.default.isIdentifier(y)||e.default.isPropertyAccessExpression(y)?j.symbol(y):R.getSymbolAtLocation(y)),C=S?.valueDeclaration??S?.declarations?.[0],h=vi(C);if(h){
it(h,n,c,o,f);return}if(!S||!C||!e.default.isClassDeclaration(C)){f&&(n.incompleteModule=!0);return}let w=Fi.get(C),x=dt(C.getSourceFile().fileName)?hi(y,S):[];
if(w){let I=n.declarations.get(w)??[];for(let E of x)I.push({module:E.surface.specifier.text,export:E.export});for(let E of o)for(let V of R.getExportsOfModule(
E.module))Bt(V)===S&&I.push({module:E.specifier.text,export:V.name});n.declarations.set(w,I);return}let P=[...o,...x.map(I=>I.surface)];for(let I of C.members)if(e.default.
isPropertyDeclaration(I)&&le(I.name)==="\u0275mod"&&I.type&&e.default.isTypeReferenceNode(I.type)){let E=I.type.typeArguments?.[3];E?it(E,n,c,P,f):f&&(n.incompleteModule=
!0);return}let T=Nn(C);if(T){let I=T.arguments[0];if(!I)return;let E=Je(I,j),V=E?.get("exports");V?it(V,n,c,P,!0):E||(n.incompleteModule=!0);return}f&&!yi(C)&&(n.
incompleteModule=!0)}let Si=()=>({declarations:new Map,incompleteModule:!1}),xi=new Map;for(let t of Se.getSourceFiles())if(!(t.isDeclarationFile||dt(t.fileName)))
for(let n of Mt(t)){let a=Nn(n)?.arguments[0],o=a&&Je(a,j),f=o?.get("declarations");if(!f)continue;let c=Si();it(f,c,void 0,void 0,!0);let F=[...c.declarations.
keys()],y=o?.get("imports");y&&it(y,c,void 0,void 0,!0);for(let S of F)S.node&&xi.set(S.node,c)}let wi=new Map;function Ei(t,n){let a=wi.get(t);if(a)return a;let o=n?.
get("imports"),f=xi.get(t),c=f??Si();o&&!f&&it(o,c);let F=Fi.get(t);!f&&F?.kind==="component"&&c.declarations.set(F,[]);let y=n?.get("standalone");return!f&&y&&
j.evaluate(y).values.includes(!1)&&(c.incompleteModule=!0),wi.set(t,c),c}let ki=new te.SelectorMatcher,Ti=new Map;for(let t of jt)try{let n=te.CssSelector.parse(
t.selector);ki.addSelectables(n,t),t.node&&Ti.set(t.node,n)}catch{Me(t.file)&&M(t.file,"parse-error",`Invalid Angular selector ${t.selector}.`)}let In="Check th\
e template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function Ci(t,n,a=!1){let o=(0,te.createCssSelectorFromNode)(
t),f=new Set,c=!1;return ki.match(o,(F,y)=>{y.kind==="directive"&&y.ownership==="angular"&&F.element&&F.element===o.element&&n?.declarations.get(y)?.some(S=>/^@angular\/(core|common|forms|router)$/.
test(S.module))&&(c=!0),(n?.declarations.has(y)||!y.node||a&&(y.inspection==="inside"||y.ownership!=="application"))&&f.add(y)}),{matches:f,angularElement:c}}let sn=new Set,
Ai=new Set,Xe=new Set,an=new Map,Vn=new Map,Rn=new Set,Mn=new Set,Li=new Map;function De(t,n,a,o,f){M(t,"unresolved",o,n,a,"warning",f)}function Ce(t,n,a,o,f="",c=v,F=Xe){
let y=new Set,S=new Set(Ge(t)),C=!!t.fragments,h={...c,separateLiteralValues:c.separateLiteralValues||!!(t.dynamic&&t.fragments),emit:x=>{let P=x;if(C){let I=/Concrete value (.+?) in /.
exec(x.message)?.[1]??"",E=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(I);(x.rule==="parse-error"||x.rule==="literal-token"&&!E||x.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(x.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(x.source)))&&(P={...x,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+x.message})}if(t.fragments){let I=x.source.slice(
x.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(x.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(I))){let V=a.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(x.source)?.[0]||n,q=P.rule==="literal-token"?/Concrete value (.+?) in /.exec(P.message)?.[1]:void 0,
N=q?`${V}:(dynamic expression; fixed ${q})`:`${V}:(dynamic expression)`;P={...P,source:c===v?`${o.text.slice(o.offset).split(`
`)[0]} :: ${N}`:N}}}let T=`${P.file}:${P.line}:${P.column}:${P.rule}:${P.message}:${P.source}`;t.dynamic&&C&&P.rule==="unresolved"||y.has(T)||(y.add(T),c.emit(P))}};
for(let x of t.values)if(C=!!t.fragments&&!S.has(x),!(x===we||x===null||x===void 0||typeof x=="boolean")&&!(C&&typeof x=="string"&&No.test(x))){if(Array.isArray(
x)){C=!1,Ce(ai.get(x)??{values:x,dynamic:!1,fragments:t.fragments,completeValues:S.has(x)?x:void 0},n,a,o,f,h,F);continue}if(typeof x=="object"){C=!1;for(let[P,
T]of Object.entries(x)){if(n==="class"){et(T)&&(0,Fe.checkClasses)(P,o,h,F);continue}Ce(nn(T),"style",P,o,"",h,F)}}else n==="class"?(0,Fe.checkClasses)(String(x),
o,h,F):n==="css"?(0,Fe.checkCSS)(String(x),o,h):(0,Fe.checkStyle)(a.replace(/^--%NS%/,"--"),String(x)+f,o,h)}let w=n==="class"&&t.classDomain&&Fo(t.classDomain,
{utilities:c.utilities,resolveComputed:x=>j.computedCallBody(x),isTrustedInputRead:x=>j.trustedInputRead(x),intrinsicRegExpTestIntact:j.classGuardIntact()});t.dynamic&&
!w&&c.emit($e(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function _e(t){for(;e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t);)t=t.expression;return t}function Pi(t){let n=R.getNonNullableType(R.getTypeAtLocation(
t)),a=R.getPropertyOfType(n,"animate")?.declarations;return!!a?.length&&a.every(o=>{let f=o.getSourceFile().fileName;return e.default.isMethodSignature(o)&&B.default.
basename(f)==="lib.dom.d.ts"&&ue.some(c=>Q(c,f))})}function zo(t,n){s++;let a=new Map([["duration","animation-duration"],["delay","animation-delay"],["endDelay",
"animation-delay"],["easing","animation-timing-function"]]),o=!1;function f(E,V){let q=a.get(E);if(q){o||=V.dynamic;for(let N of Ge(V))N==null||E==="duration"&&
N==="auto"||(typeof N=="number"&&E!=="easing"?(0,Fe.checkStyle)(q,N+"ms",n,v):typeof N=="string"?(0,Fe.checkStyle)(q,N,n,v):o=!0)}}let c=[...a.keys()],F={values:[],
dynamic:!0};function y(E){return new Map(E.map(V=>[V,{definite:!1,value:F}]))}function S(E){let V=new Map;for(let q of new Set(E.flatMap(N=>[...N.keys()]))){let N=E.
flatMap(_=>_.get(q)??[]);N.length&&V.set(q,{definite:N.length===E.length&&N.every(_=>_.definite),value:He(N.map(_=>_.value))})}return V}function C(E,V){for(let[
q,N]of V){let _=E.get(q);E.set(q,!_||N.definite?N:{definite:_.definite,value:He([_.value,N.value])})}}function h(E){for(;!e.default.isStatement(E);){if(e.default.
isFunctionLike(E)||e.default.isSourceFile(E))return;E=E.parent}return E}function w(E,V,q){let N=h(V),_=N&&h(E)?.parent===N.parent&&(e.default.isBlock(N.parent)||
e.default.isSourceFile(N.parent))?N.parent:void 0,$=new Map,D=new Set;function U(H,W){return D.size>=128||D.has(H)||j.exported(H)?!1:(D.add(H),j.references(H).every(
A=>{let G=j.accessUse(A),xe=h(G),qe=!!N&&!!_&&xe?.parent===_;if(qe&&xe.pos>=N.end)return!0;let st=_e(G);if(j.written(G)){let mt=G.parent,gt=me(st,R),Xt=q?st===A?
"value":void 0:gt&&_e(gt.receiver)===A?gt.name:void 0;if(!W||!qe||xe.end>N.pos||!e.default.isExpressionStatement(xe)||!e.default.isBinaryExpression(mt)||mt.operatorToken.
kind!==e.default.SyntaxKind.EqualsToken||_e(xe.expression)!==mt||Xt===void 0)return!1;let vn=$.get(Xt);return(!vn||vn.pos<mt.right.pos)&&$.set(Xt,mt.right),!0}if(q)
return!0;if(e.default.isPropertyAccessExpression(st)||e.default.isElementAccessExpression(st))return!(e.default.isCallExpression(G.parent)&&G.parent.expression===
G);for(;e.default.isConditionalExpression(G.parent)&&G.parent.condition!==G;)G=j.accessUse(G.parent);let Re=G.parent;if(e.default.isSpreadAssignment(Re))return!0;
if(e.default.isVariableDeclaration(Re)&&e.default.isIdentifier(Re.name)&&Re.initializer===G&&e.default.isVariableDeclarationList(Re.parent)&&Re.parent.flags&e.default.
NodeFlags.Const)return U(Re,W&&_e(G)===A);if(!e.default.isCallExpression(Re)||Re.arguments[1]!==G)return!1;let ti=me(_e(Re.expression),R);return ti?.name==="ani\
mate"&&Pi(ti.receiver)}))}if(!U(E,!0))return;let O=E.initializer&&_e(E.initializer);if(!(!q&&$.size&&(!O||!e.default.isObjectLiteralExpression(O)||O.properties.
some(H=>e.default.isGetAccessorDeclaration(H)||e.default.isSetAccessorDeclaration(H)))))return $}let x=128;function P(E){let V=j.symbol(E);V&&V.flags&e.default.
SymbolFlags.Alias&&(V=R.getAliasedSymbol(V));let q=V?.valueDeclaration;return q&&e.default.isVariableDeclaration(q)&&e.default.isVariableDeclarationList(q.parent)?
q:void 0}function T(E){return--x<0?F:j.evaluate(E,new Set,V=>{if(e.default.isIdentifier(V)){let _=P(V);if(!_)return;if(_.parent.flags&e.default.NodeFlags.Const)
return T(_.initializer);let $=w(_,V,!0);return $?T($.get("value")??_.initializer):F}let q=me(V,R);if(!q)return;let N=_e(q.receiver);if(!(!e.default.isIdentifier(
N)||!P(N)))return q.name===void 0?F:I(N,!0,V,[q.name]).get(q.name)?.value??F})}function I(E,V=!1,q=E,N=c){if(--x<0)return y(N);if(E=_e(E),e.default.isIdentifier(
E)){let D=P(E);if(D?.initializer&&!(R.getTypeAtLocation(E).flags&e.default.TypeFlags.NumberLike)){if(!(D.parent.flags&e.default.NodeFlags.Const))return y(N);let U=_e(
D.initializer);if(e.default.isIdentifier(U))return I(U,V,q,N);let O=w(D,q,!1);if(!O)return y(N);let H=I(U,V,q,N);for(let[W,A]of O)N.includes(W)&&H.set(W,{definite:!0,
value:T(A)});return H}}if(e.default.isConditionalExpression(E)){let D=T(E.condition),U=Le(D.values),O=[];return(D.dynamic||U.some(Boolean))&&O.push(I(E.whenTrue,
V,q,N)),(D.dynamic||U.some(H=>!H))&&O.push(I(E.whenFalse,V,q,N)),S(O)}if(e.default.isObjectLiteralExpression(E)){let D=new Map;for(let U of E.properties){if(e.default.
isSpreadAssignment(U)){C(D,I(U.expression,!0,U.expression,N));continue}let O=e.default.isComputedPropertyName(U.name)?ze(U.name.expression,R):le(U.name);O===void 0?
C(D,y(N)):N.includes(O)&&D.set(O,{definite:!0,value:T(e.default.isPropertyAssignment(U)?U.initializer:e.default.isShorthandPropertyAssignment(U)?U.name:void 0)})}
return D}let _=T(E),$=Ge(_).map(D=>{let U=new Map;if(D&&typeof D=="object"&&!Array.isArray(D))for(let O of N)Object.hasOwn(D,O)&&U.set(O,{definite:!0,value:nn(D[O])});else
V||U.set("duration",{definite:!0,value:nn(D)});return U});return _.dynamic&&$.push(y(N)),S($)}for(let[E,V]of I(t))f(E,V.value);o&&k($e(n,"unresolved","warning",
"Cannot fully resolve Element.animate timing. Known literal branches were inspected.","Check the timing against the active motion tokens and the reduced-motion \
preference."))}function Ye(t,n,a=0){if(!t||a>40)return{values:[],dynamic:!0};let o=f=>Ye(f,n,a+1);switch(Do.get(t.constructor)){case"ASTWithSource":return o(t.ast);case"\
PrefixNot":{let f=o(t.expression);return{values:Le(f.values).filter(c=>c!==we).map(c=>!c),dynamic:f.dynamic}}case"LiteralPrimitive":return{values:[t.value],dynamic:!1};case"\
LiteralArray":{let f=t.expressions.map(o),c=f.flatMap(F=>F.values);return ai.set(c,He(f)),{values:[c],dynamic:f.some(F=>F.dynamic),fragments:f.some(F=>F.fragments)}}case"\
LiteralMap":{let f={},c=!1,F=!1;return t.keys.forEach((y,S)=>{let C=o(t.values[S]);f[y.key]=Ro(C),c||=C.dynamic,F||=!!C.fragments}),{values:[f],dynamic:c,fragments:F}}case"\
Conditional":return Mo(o(t.condition),()=>o(t.trueExp),()=>o(t.falseExp));case"Call":{let f=t.receiver;if(f instanceof te.PropertyRead&&(f.receiver instanceof te.ImplicitReceiver||
f.receiver instanceof te.ThisReceiver)){let c=n.get(f.name);if(c&&e.default.isPropertyDeclaration(c.parent)&&!t.args.length)return j.computedMemberValue(c.parent);
if(c&&e.default.isMethodDeclaration(c.parent))return j.methodValue(c.parent,t.args.map(o))}return{values:[],dynamic:!0}}case"Binary":{let f=o(t.left);if(["||","\
??","&&"].includes(t.operation))return Tn(f,()=>o(t.right),t.operation);let c=o(t.right);return t.operation==="+"?ri(f,c):{values:[],dynamic:!0}}case"PropertyRe\
ad":if((t.receiver instanceof te.ImplicitReceiver||t.receiver instanceof te.ThisReceiver)&&n.has(t.name)){let f=n.get(t.name);return e.default.isPropertyDeclaration(
f.parent)?j.declarationValue(f.parent):j.evaluate(f)}return{values:[],dynamic:!0};case"Interpolation":{let f=t.expressions.map(o);return{values:[...t.strings.filter(
c=>c.trim()),...f.flatMap(c=>c.values)],dynamic:!0,fragments:!0}}default:return{values:[],dynamic:!0}}}function Wt(t,n,a=new Set){if(a.has(t))return;if(a.add(t),
e.default.isStringLiteralLike(t))return t.text===n?t:void 0;if(e.default.isArrayLiteralExpression(t))for(let c of t.elements){let F=Wt(e.default.isSpreadElement(
c)?c.expression:c,n,a);if(F)return F}if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return Wt(t.expression,
n,a);let o=j.symbol(t);o&&o.flags&e.default.SymbolFlags.Alias&&(o=R.getAliasedSymbol(o));let f=o?.valueDeclaration;if(f&&e.default.isVariableDeclaration(f)&&f.initializer)
return Wt(f.initializer,n,a)}function Di(t){let n=t.getText().slice(1,-1),a=[],o=0;for(;o<n.length;){let c=o;if(n[o]!=="\\"){a.push(c),o+=n[o]==="\r"&&n[o+1]===
`
`?2:1;continue}o++;let F=n[o++];if(F===`
`||F==="\r"){F==="\r"&&n[o]===`
`&&o++;continue}if(F==="x")o+=2;else if(F==="u")if(n[o]==="{"){let y=n.indexOf("}",o),S=Number.parseInt(n.slice(o+1,y),16);o=y<0?n.length:y+1,S>65535&&a.push(c)}else
o+=4;a.push(c)}let f=t.getStart()+1;return c=>f+(a[c]??n.length)}function pt(t,n=new Set){if(n.has(t))return[];if(n=new Set(n).add(t),e.default.isArrayLiteralExpression(
t))return t.elements.flatMap(c=>pt(e.default.isSpreadElement(c)?c.expression:c,n));if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.
isSatisfiesExpression(t))return pt(t.expression,n);let a=j.symbol(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=R.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer)return pt(o.initializer,n);if(e.default.isBinaryExpression(t)&&t.operatorToken.kind===e.default.SyntaxKind.
PlusToken){let c=[...pt(t.left,n),...pt(t.right,n)];if(c.length&&c.every(F=>{if(F.fragments)return!1;try{return Ft.default.parse(F.value),!0}catch{return!1}}))return c}
let f=j.evaluate(t);return ve(f).map(c=>({value:c,expression:t,fragments:f.fragments}))}let Ni=new Set,On=new Map;async function jn(t){if(Me(t))return!0;if(On.has(
t))return On.get(t);let a=await J(t)!==void 0;return On.set(t,a),a&&sn.add(t),a}function qo(t,n){let a=t.node;if(!a)return t.kind==="component";let o=at(a,R),f=o?
Je(o.expression,j)?.get("inputs"):void 0;if(f&&ve(j.evaluate(f)).some(c=>c.split(":").at(-1)?.trim()===n))return!0;for(let c of a.members){if(e.default.isPropertyDeclaration(
c)&&["\u0275cmp","\u0275dir"].includes(le(c.name)??"")&&c.type&&e.default.isTypeReferenceNode(c.type)){let F=c.type.typeArguments?.[3];if(F&&e.default.isTypeLiteralNode(
F)){for(let y of F.members)if(e.default.isPropertySignature(y)&&y.type&&(e.default.isLiteralTypeNode(y.type)&&e.default.isStringLiteral(y.type.literal)&&y.type.
literal.text===n||e.default.isTypeLiteralNode(y.type)&&y.type.members.some(S=>e.default.isPropertySignature(S)&&le(S.name)==="alias"&&S.type&&e.default.isLiteralTypeNode(
S.type)&&e.default.isStringLiteral(S.type.literal)&&S.type.literal.text===n)))return!0}}for(let F of bt(c)){let y=e.default.isCallExpression(F.expression)?F.expression:
void 0;if(je(y?.expression??F.expression,a.getSourceFile(),R)!=="Input")continue;if(((y?j.evaluate(y.arguments[0]).values:[]).flatMap(h=>typeof h=="string"?[h]:
h&&typeof h=="object"&&!Array.isArray(h)&&typeof h.alias=="string"?[h.alias]:[])[0]??le(c.name))===n)return!0}if(e.default.isPropertyDeclaration(c)&&c.initializer&&
e.default.isCallExpression(c.initializer)){let F=c.initializer.expression;if(je(F,a.getSourceFile(),R)==="input"||e.default.isPropertyAccessExpression(F)&&F.name.
text==="required"&&je(F.expression,a.getSourceFile(),R)==="input"){let S=c.initializer.arguments.at(-1);if(((S?j.evaluate(S).values.flatMap(h=>h&&typeof h=="obj\
ect"&&!Array.isArray(h)&&typeof h.alias=="string"?[h.alias]:[]):[])[0]??le(c.name))===n)return!0}}}return!1}let Ii=new Map;function rn(t,n,a,o,f=new Map,c,F,y=Xe,S,C=!1){
let h=(0,te.parseTemplate)(a,Rt(u,t),{preserveWhitespaces:!1});if(s++,h.errors?.length){for(let T of h.errors)M(t,"parse-error",T.msg,n,F?F(T.span.start.offset):
o+T.span.start.offset);return}z?.template(h.nodes,Z(t,n,a,F??(T=>o+T),["Angular message"]),f,(T,I)=>(0,Ae.templateOpeningContext)(a.slice(T,I)),R,ui);let w=S?Ii.
get(S)??new Set:new Set;S&&Ii.set(S,w);let x=new Set;function P(T,I){if(!T||typeof T!="object"||x.has(T))return;x.add(T);let E=T.startSourceSpan,V=E?[...I,a.slice(
E.start.offset,E.end.offset)]:I,q=N=>{let _=N.rule==="unapproved-component"?(0,Ae.withBaselineSubject)(N,"Angular declaration",N.message):N;v.emit(_.severity===
"error"?(0,Ae.withBaselineContext)(_,"Template",...V.map(Ae.templateOpeningContext)):_)};if((T.name||T.tagName)&&T.attributes&&T.inputs){let N=T.name??"ng-templ\
ate",_=T.name||T.tagName==="ng-template"?T.attributes:[],$=T.name||T.tagName==="ng-template"?T.inputs:[],D=A=>{let G=A.sourceSpan?.start?.offset??T.sourceSpan?.
start?.offset??0;return L(t,n,F?F(G):o+G)},U=a.slice(T.startSourceSpan?.start?.offset??T.sourceSpan.start.offset,T.startSourceSpan?.end?.offset??T.sourceSpan.end.
offset),O={...v,emit:A=>q({...A,source:`${U} :: ${A.source}`})};for(let A of _)A.name==="stroke-width"&&cs(T)||(A.name==="class"&&(0,Fe.checkClasses)(A.value,D(
A),O,y),A.name==="style"&&(0,Fe.checkCSS)(A.value,D(A),O),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(A.name)||
["width","height"].includes(A.name)&&on.hasElement(N,[]))&&(0,Fe.checkStyle)(A.name,A.value,D(A),O));let{matches:H,angularElement:W}=C?{matches:new Set,angularElement:!1}:
Ci(T,c,!S);if(!C){for(let A of H){s++;let G=U;if(A.ownership==="application"&&A.inspection==="outside"){if(w.has(A))continue;w.add(A);let xe=Rt(u,A.file),qe=A.usage===
"warning"?"warning":"error";q({...$e(D(T),"unchecked-local-component",qe,`Angular ${A.kind} ${A.name} in ${xe} matches ${A.selector}. Its declaration is outside\
 checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(xe)} or its directory to checks.source_roots to inspect the component body.`,G),component:{
name:A.name,declaration:xe,selector:A.selector,ownership:"application",inspection:"outside",usage:qe}})}else if(A.usage==="error"){let xe=c?.declarations.get(A)??
[];if(A.ownership==="external"&&xe.some(Ko))continue;let qe=xe[0];q($e(D(T),"unapproved-component","error",`Unapproved Angular ${A.kind} ${A.name} (${qe?.module??
"unknown module"}:${qe?.export??A.name}) matches ${A.selector}.`,A.ownership==="external"&&qe?"Approve the exported identity and module with a reason, or use a \
generated/local component.":In,a.slice(T.sourceSpan.start.offset,T.sourceSpan.end.offset)))}}!on.hasElement(N,[])&&!["ng-template","ng-content"].includes(N)&&!W&&
![...H].some(A=>A.kind==="component")&&q($e(D(T),"unapproved-component","error",`Unknown custom element ${N}; its Angular identity cannot be approved.`,In,a.slice(
T.sourceSpan.start.offset,T.sourceSpan.end.offset)))}for(let A of $)if(A.type===3)Ce(Ye(A.value,f),"style",A.name,D(A),A.unit??"",O,y);else if(A.type===2){let G=Ye(
A.value,f);(G.dynamic||G.values.some(et))&&Ce({values:[A.name],dynamic:!1},"class","",D(A),"",O,y)}else A.name==="class"||A.name==="ngClass"?Ce(Ye(A.value,f),"c\
lass","",D(A),"",O,y):A.name==="style"||A.name==="ngStyle"?Ce(Ye(A.value,f),A.name==="ngStyle"?"style":"css","",D(A),"",O,y):(["width","height"].includes(A.name)&&
on.hasElement(N,[])&&(A.type===1||A.type===0&&![...H].some(G=>G.kind==="component"||qo(G,A.name)))||A.type===1&&["fill","stroke","opacity","font-size","stroke-w\
idth"].includes(A.name))&&Ce(Ye(A.value,f),"style",A.name,D(A),"",O,y)}for(let N of["children","branches","cases","nodes"])if(Array.isArray(T[N]))for(let _ of T[N])
P(_,V);for(let N of["empty","placeholder","loading","error"])T[N]&&P(T[N],V)}for(let T of h.nodes)P(T,[])}async function Bn(t,n){let a=B.default.resolve(B.default.
dirname(t),n);if(Q(r,a)||B.default.relative(u,a).split(B.default.sep).some(f=>Vt.has(f))){M(t,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await J(a);if(o!==void 0)return sn.add(a),{file:a,text:o}}function Wn(t,n=new Set){if(!t)return"scoped";if(n.has(t))return"unknown";if(n=
new Set(n).add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return Wn(t.expression,n);if(e.default.
isPropertyAccessExpression(t)&&je(t.expression,t.getSourceFile(),R)==="ViewEncapsulation"){if(t.name.text==="None")return"global";if(t.name.text==="Emulated")return"\
scoped";if(t.name.text==="ShadowDom")return"shadow"}if(e.default.isNumericLiteral(t))return t.text==="2"?"global":t.text==="3"?"shadow":t.text==="0"?"scoped":"u\
nknown";if(e.default.isIdentifier(t)){let a=R.getSymbolAtLocation(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=R.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer&&e.default.isVariableDeclarationList(o.parent)&&o.parent.flags&e.default.NodeFlags.Const)return Wn(o.initializer,
n)}return"unknown"}function Un(t){let n=new Set;for(;!n.has(t);){if(n.add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t)){t=t.expression;continue}let a=e.default.isIdentifier(t)&&j.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&a.initializer){t=a.initializer;continue}break}return t}function Ne(t){let n=R.getTypeAtLocation(t);if((n.isUnion()?n.types:
[n]).some(c=>["setProperty","cssText"].some(F=>R.getPropertyOfType(c,F)?.declarations?.some(y=>{let S=y.getSourceFile().fileName;return B.default.basename(S)===
"lib.dom.d.ts"&&ue.some(C=>Q(C,S))}))))return!0;let o=Un(t);if(o!==t)return Ne(o);let f=me(t,R);return f?.name==="style"&&Ue(f.receiver)}function Ue(t){let n=R.
getTypeAtLocation(t);if((n.isUnion()?n.types:[n]).some(f=>R.getPropertyOfType(f,"setAttribute")?.declarations?.some(c=>{let F=c.getSourceFile().fileName;return B.default.
basename(F)==="lib.dom.d.ts"&&ue.some(y=>Q(y,F))})))return!0;let o=Un(t);return o!==t&&Ue(o)}function ot(t){let n=R.getTypeAtLocation(t);if(n.getSymbol()?.declarations?.
some(f=>f.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(R.typeToString(n)))return!0;let o=R.getSymbolAtLocation(
e.default.isPropertyAccessExpression(t)?t.name:t)?.valueDeclaration;if(o&&(e.default.isParameter(o)||e.default.isPropertyDeclaration(o))&&o.type&&e.default.isTypeReferenceNode(
o.type)&&e.default.isIdentifier(o.type.typeName)){let f=Oo(o.type.typeName,o.getSourceFile());return f?.module==="@angular/core"&&f.export==="Renderer2"}return!1}
function Qe(t,n){let a=R.getTypeAtLocation(t);if((a.isUnion()?a.types:[a]).some(c=>{let F=c.getSymbol();return!!F&&(!n||n.includes(F.name))&&!!F.declarations?.some(
y=>B.default.basename(y.getSourceFile().fileName)==="lib.dom.d.ts"&&ue.some(S=>Q(S,y.getSourceFile().fileName)))}))return!0;let f=Un(t);return f!==t&&Qe(f,n)}function Vi(t){
if(Ue(t)||Qe(t,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=R.getTypeAtLocation(
t);return(n.isUnion()?n.types:[n]).some(o=>{let f=o.getSymbol()?.name;return!!f&&f.startsWith("CSS")&&Qe(t)})}function Kn(t,n=new Set){if(n.has(t))return!1;for(n=
new Set(n).add(t);e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isNonNullExpression(t);)t=t.expression;let a=j.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&e.default.isVariableDeclarationList(a.parent)&&a.parent.flags&e.default.NodeFlags.Const&&a.initializer)return Kn(a.initializer,
n);if(!e.default.isCallExpression(t))return!1;let o=me(t.expression,R);if(!o||!Qe(o.receiver)||!o.name)return!1;let f=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!t.arguments[f]&&ze(t.arguments[f],R)==="style"}function un(t){let n=j.
symbol(t);return n?.name==="Object"&&!!n.declarations?.some(a=>ue.some(o=>Q(o,a.getSourceFile().fileName)))}function Ut(t){let n=me(t.expression,R);if(n?.name!==
"assign"||!un(n.receiver)||!j.nativeIntact("Object")||t.arguments.length<2||!Ne(t.arguments[0]))return;let a=[];for(let o of t.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(o))return;for(let f of o.properties){if(!e.default.isPropertyAssignment(f))return;let c=e.default.isComputedPropertyName(f.name)?ze(f.
name.expression,R):le(f.name);if(c===void 0)return;a.push({name:c,value:f.initializer})}}return a}let Et=!1,Ke=!1,zn=new Set,ft=new Map,ln=new Set,Ri=new Map,Kt=new Map,
kt=new Map,cn=new Map,zt=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),qt=(t,n)=>{if(!(!t||!n||t.length*
n.length>128))return[...new Map(t.flatMap(a=>n.map(o=>{let f=new Set([...a,...o]);return[[...f].sort().join(" "),f]}))).values()]},dn=t=>{if(t!==we){if(typeof t==
"string")return[new Set(t.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(t)){if(vt.has(t)){let n=t.map(dn);return n.every(a=>!!a)?n.flatMap(a=>a):
void 0}return t.reduce((n,a)=>qt(n,dn(a)),[new Set])}return t&&typeof t=="object"?Object.entries(t).reduce((n,[a,o])=>{let f=nn(o),c=Le(f.values),F=[];return(f.
dynamic||c.some(y=>!et(y)))&&F.push(new Set),(f.dynamic||c.some(et))&&F.push(...dn(a)),qt(n,F)},[new Set]):[new Set]}},$t=(t,n)=>{for(let a of n.selectors)t.selectors.
add(a);for(let a of n.optional)t.optional.add(a);t.classesUnknown||=n.classesUnknown,t.idUnknown||=n.idUnknown,t.classAlternatives=qt(t.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(t.keyAlternatives=[...new Set([...t.keyAlternatives??[],...n.keyAlternatives])])},qn=(t,n,a,o=!1)=>{let f=c=>{t.selectors.add(c),t.optional.
add(c)};if(n.startsWith("class.")){(a.dynamic||a.values.some(et))&&f("."+n.slice(6));let c=[];(a.dynamic||a.values.some(F=>!et(F)))&&c.push(new Set),(a.dynamic||
a.values.some(et))&&c.push(new Set(["."+n.slice(6)])),t.classAlternatives=qt(t.classAlternatives,c)}else if(n==="class"||n==="ngClass"){let c=y=>{if(typeof y=="\
string")for(let S of y.split(/\s+/).filter(Boolean))f("."+S);else if(Array.isArray(y))for(let S of y)c(S);else if(y&&typeof y=="object")for(let[S,C]of Object.entries(
y))et(C)&&c(S)};for(let y of Ge(a))c(y);t.classesUnknown||=!!a.fragments||a.dynamic&&!o;let F=Ge(a).map(dn);t.classAlternatives=qt(t.classAlternatives,!a.dynamic&&
!a.fragments&&F.every(y=>!!y)?F.flatMap(y=>y):void 0)}else if(n==="id"){for(let c of Ge(a))(typeof c=="string"||typeof c=="number")&&String(c)&&f("#"+c);t.idUnknown||=
a.dynamic||!!a.fragments}},pn=new Map,Mi=new Map,rt=t=>{let n=Mi.get(t);return n||Mi.set(t,n=zt()),n},Oi=[],Tt=new Map,$n=new Map,fn=new Set,ji=new Set,Ht=(t,n,a=!1)=>{
if(zn.add(t),n||fn.add(t),n&&a){let o=cn.get(t)??new Set;o.add(n),cn.set(t,o)}},Ct=(t,n,a)=>t.set(n,t.has(n)?He([t.get(n),a]):a);v.customPropertyWrites=zn;let Gt=(t,n)=>{
t.dynamic&&(v.customPropertyWrites="unknown");for(let a of ve(t))a.startsWith("--")&&(Ht(a),n&&!n.fragments&&ft.set(a,[...ft.get(a)??[],...ve(n)]))},Bi=t=>{t.dynamic&&
(v.customPropertyWrites="unknown");for(let n of ve(t))try{Ft.default.parse(n).walkDecls(a=>{a.prop.startsWith("--")&&(Ht(a.prop),t.fragments||ft.set(a.prop,[...ft.
get(a.prop)??[],a.value]))})}catch{v.customPropertyWrites="unknown"}},ut=t=>{Et=!0,Bi(t)},Wi=t=>{let n=t.parent;return!e.default.isVariableDeclaration(n)||!e.default.
isIdentifier(n.name)||j.exported(n)||n.initializer!==t||!e.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&e.default.NodeFlags.Const)?!1:j.references(
n).every(a=>{let o=a.parent;return(e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o))&&o.expression===a||e.default.isCallExpression(
o)&&o.arguments[0]===a&&!!Ut(o)})},Hn=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),Ui=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[t]of l){let a=function(o){
if(e.default.isTypeNode(o))return;let f=me(o,R);if(f&&Kn(f.receiver)&&j.written(o)&&(Ke=!0,Lo(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(f.name??"")?ut(di(o.parent)):v.customPropertyWrites="unknown"),f&&Vi(f.receiver)){if(R.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.
Unknown)&&(Ke=!0,v.customPropertyWrites="unknown"),j.written(o)){let S=Ne(f.receiver)&&f.name!==void 0,C=Ue(f.receiver)&&f.name==="style";!S&&!C&&(Ke=!0),Qe(f.receiver,
["Attr"])&&(Ke=!0,Kn(f.receiver)||(v.customPropertyWrites="unknown"))}let F=e.default.isCallExpression(o.parent)&&o.parent.expression===o,y=R.getTypeAtLocation(
o);y.getCallSignatures().length&&!Hn.has(f.name??"")&&!Ui.has(f.name??"")&&(Ke=!0,Qe(f.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(v.customPropertyWrites="unknown")),!F&&y.getCallSignatures().length&&Ui.has(f.name??"")&&(v.customPropertyWrites=
"unknown")}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.isCallExpression(o)||e.default.isNewExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Vi(o)){let F=o;for(;(e.default.isParenthesizedExpression(F.parent)||e.default.isAsExpression(F.
parent)||e.default.isNonNullExpression(F.parent))&&F.parent.expression===F;)F=F.parent;let y=F.parent,S=(e.default.isPropertyAccessExpression(y)||e.default.isElementAccessExpression(
y))&&y.expression===F,C=e.default.isCallExpression(y)&&y.arguments.includes(F)&&(()=>{let w=me(y.expression,R),x=j.symbol(y.expression);return w&&Hn.has(w.name??
"")&&Qe(w.receiver)||!!x&&Hn.has(x.name)&&!!x.declarations?.some(P=>B.default.basename(P.getSourceFile().fileName)==="lib.dom.d.ts")})(),h=e.default.isCallExpression(
y)&&y.arguments[0]===F&&Ne(F)&&!!Ut(y);!S&&!C&&!h&&!Wi(F)&&(Ke=!0,v.customPropertyWrites="unknown")}if(f){let F=!!(R.getTypeAtLocation(f.receiver).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)),y=f.name,S=Ne(f.receiver),C=ot(f.receiver),h=Ue(f.receiver);if(y&&(["setProperty","removeProperty"].includes(y)&&(S||
F)||["setStyle","removeStyle"].includes(y)&&(C||F)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(y)&&(h||C||F))&&!(e.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(v.customPropertyWrites="\
unknown"),S&&y===void 0&&(v.customPropertyWrites="unknown"),S){let x=f.receiver.parent;(!(e.default.isPropertyAccessExpression(x)||e.default.isElementAccessExpression(
x))||x.expression!==f.receiver)&&(v.customPropertyWrites="unknown")}}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Ne(o)){let F=o;for(;(e.default.isParenthesizedExpression(F.parent)||e.default.isAsExpression(F.
parent)||e.default.isNonNullExpression(F.parent))&&F.parent.expression===F;)F=F.parent;let y=F.parent;!((e.default.isPropertyAccessExpression(y)||e.default.isElementAccessExpression(
y))&&y.expression===F)&&!(e.default.isCallExpression(y)&&y.arguments[0]===F&&Ut(y))&&!Wi(F)&&(v.customPropertyWrites="unknown")}if(e.default.isCallExpression(o)){
let F=me(o.expression,R);if(F){let y=F.name,S=F.receiver;Qe(S)&&R.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&(Ke=!0,v.customPropertyWrites=
"unknown");let C=!!(R.getTypeAtLocation(S).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown));if(y&&["setProperty","removeProperty"].includes(y)&&(Ne(
S)||C)&&Gt(j.evaluate(o.arguments[0]),y==="setProperty"&&Ne(S)?j.evaluate(o.arguments[1]):void 0),y&&["setStyle","removeStyle"].includes(y)&&(ot(S)||C)&&Gt(j.evaluate(
o.arguments[1]),y==="setStyle"&&ot(S)?j.evaluate(o.arguments[2]):void 0),y&&["setAttribute","removeAttribute"].includes(y)&&(Ue(S)||ot(S)||C)){let h=j.evaluate(
o.arguments[ot(S)?1:0]);h.dynamic?v.customPropertyWrites="unknown":ve(h).includes("style")&&(y==="removeAttribute"?Et=!0:Ue(S)||ot(S)?ut(j.evaluate(o.arguments[ot(
S)?2:1])):v.customPropertyWrites="unknown")}if(y&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(y)&&(Ue(S)||C)){let h=j.evaluate(o.arguments[y===
"toggleAttribute"?0:1]);h.dynamic?v.customPropertyWrites="unknown":ve(h).includes("style")&&(y==="setAttributeNS"?Ue(S)?ut(j.evaluate(o.arguments[2])):v.customPropertyWrites=
"unknown":Et=!0)}if(y&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(y)&&(Ue(S)||C)&&(y==="removeAttributeNode"?Et=!0:v.customPropertyWrites=
"unknown"),y&&["insertRule","replaceSync","replace"].includes(y)&&Qe(S)&&(Ke=!0,v.customPropertyWrites="unknown",Bi(j.evaluate(o.arguments[0]))),y&&Qe(S,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(y)&&(Ke=!0,y.startsWith("remove")?Et=!0:v.customPropertyWrites="unk\
nown"),y==="assign"&&un(S)&&o.arguments[0]&&Qe(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&(Ke=!0,v.customPropertyWrites="unknown"),
y==="assign"&&un(S)&&o.arguments[0]&&Ue(o.arguments[0])){j.nativeIntact("Object")||(v.customPropertyWrites="unknown");for(let h of o.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(h)){v.customPropertyWrites="unknown";continue}for(let w of h.properties){if(!e.default.isPropertyAssignment(w)){v.customPropertyWrites=
"unknown";continue}let x=e.default.isComputedPropertyName(w.name)?ze(w.name.expression,R):le(w.name);x===void 0?v.customPropertyWrites="unknown":x==="style"&&ut(
j.evaluate(w.initializer))}}}if(y==="assign"&&un(S)&&o.arguments[0]&&Ne(o.arguments[0])){let h=Ut(o);if(!h)v.customPropertyWrites="unknown";else for(let w of h)
if(w.name==="cssText")ut(j.evaluate(w.value));else if(w.name.startsWith("--")){Ht(w.name);let x=j.evaluate(w.value);x.fragments||ft.set(w.name,[...ft.get(w.name)??
[],...ve(x)])}}}}e.default.isDeleteExpression(o)&&e.default.isElementAccessExpression(o.expression)&&Ne(o.expression.expression)&&Gt(j.evaluate(o.expression.argumentExpression));
let c=pi(o);if(c){let F=c.target,y=c.value,S=me(F,R);S&&Ne(S.receiver)&&S.name?.startsWith("--")&&Gt({values:[S.name],dynamic:!1},y()),S?.name==="style"&&Ue(S.receiver)&&
ut(y()),S?.name==="cssText"&&Ne(S.receiver)&&ut(y()),e.default.isPropertyAccessExpression(F)&&F.name.text==="cssText"&&(Ne(F.expression)||R.getTypeAtLocation(F.
expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&ut(y()),e.default.isElementAccessExpression(F)&&Ne(F.expression)&&Gt(j.evaluate(F.argumentExpression))}
e.default.forEachChild(o,a)};var Ho=a;if(!t.endsWith(".ts"))continue;let n=Se.getSourceFile(t);n&&a(n)}let Ki=new Set,_t=!1;function Yt(t,n=new Map,a,o=!1){let f=(0,te.parseTemplate)(
t,"custom-property-write-coverage");for(let h of f.styles)Ki.add(h);if((f.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(t))&&(_t=!0),f.errors?.length){v.
customPropertyWrites="unknown";return}let c=new Set,F=a&&at(a,R),y=F&&Je(F.expression,j),S=a?Ei(a,y):void 0;!o&&S?.incompleteModule&&(Ke=!0,v.customPropertyWrites=
"unknown");function C(h,w=[],x=!1){if(!h||typeof h!="object"||c.has(h))return;c.add(h);let P=zt(),T=new Map,I=!1,E=!1,V=!1,q=!1,N=typeof h.name=="string"&&h.name!==
"ng-container"&&h.name!=="ng-template",_=new Set;typeof h.name=="string"&&_.add(h.name);let $=(W,A)=>{Ht(W,a,o),Ct(T,W,A)},D=W=>{(W.dynamic||W.values.some(A=>typeof A!=
"string"))&&(I=!0,v.customPropertyWrites="unknown");for(let A of ve(W))try{Ft.default.parse(A).walkDecls(G=>{G.prop.startsWith("--")&&$(G.prop,{values:[G.value],
dynamic:!1})})}catch{I=!0,v.customPropertyWrites="unknown"}};for(let W of N?h.attributes??[]:[]){if(W.name==="style"&&D({values:[W.value],dynamic:!1}),W.name===
"class")for(let A of W.value.split(/\s+/).filter(Boolean))_.add("."+A);W.name==="id"&&_.add("#"+W.value)}for(let W of N?h.inputs??[]:[]){if(W.type===2?qn(P,"cla\
ss."+W.name,Ye(W.value,n)):["class","ngClass","id"].includes(W.name)&&qn(P,W.name,Ye(W.value,n),Do.get((W.value.ast??W.value).constructor)==="LiteralMap"),W.type===
3&&W.name.startsWith("--")){let A=Ye(W.value,n);$(W.name.replace(/^--%NS%/,"--"),{...A,values:A.values.map(G=>typeof G=="number"&&W.unit?`${G}${W.unit}`:G)})}else if(W.
name==="style")I=!0,v.customPropertyWrites="unknown",D(Ye(W.value,n));else if(W.name==="ngStyle"){I=!0,v.customPropertyWrites="unknown";let A=Ye(W.value,n);(A.dynamic||
!A.values.length||A.values.some(G=>!G||typeof G!="object"||Array.isArray(G)))&&(I=!0,v.customPropertyWrites="unknown");for(let G of A.values)if(G&&typeof G=="ob\
ject"&&!Array.isArray(G))for(let[xe,qe]of Object.entries(G))xe.startsWith("--")&&$(xe,nn(qe))}(W.name==="class"||W.name==="ngClass"||W.type===2)&&(V=!0),W.name===
"id"&&(q=!0),E=V||q}let U={selectors:_,values:T,uncertainStyles:I,uncertainClasses:E,unknownClassNames:V,unknownId:q,ancestors:w,bindings:P,hostDetached:x};if(a){
if(o){$t(rt(a),P);let W=kt.get(a)??new Map;for(let[A,G]of T)Ct(W,A,G);kt.set(a,W)}else if(N){let W=Kt.get(a)??[];W.push(U),Kt.set(a,W)}}if(!o&&a&&h.attributes&&
h.inputs){let W=[...Ci(h,S).matches];W.some(G=>G.ownership==="application"&&G.inspection==="outside")&&(Ke=!0,v.customPropertyWrites="unknown",U.uncertainStyles=
U.uncertainClasses=U.unknownClassNames=U.unknownId=!0);let A=W.filter(G=>G.node&&S?.declarations.has(G)&&!(G.ownership==="application"&&G.inspection==="outside"));
N&&A.length&&Oi.push({owner:a,subject:U,matches:A,values:T,selectors:_,state:P})}let O=h.tagName==="ng-template"?[]:N?[...w,U]:w,H=x||h.tagName==="ng-template";
for(let W of["children","branches","cases","nodes"])if(Array.isArray(h[W]))for(let A of h[W])C(A,O,H);for(let W of["empty","placeholder","loading","error"])h[W]&&
C(h[W],O,H)}for(let h of f.nodes)C(h)}let Gn=new Map,zi=new Set,mn=new Set,$o=(t,n)=>{try{(n?si.default.parse(t):Ft.default.parse(t)).walkAtRules("property",a=>{
mn.add(a.params.trim())})}catch{}},gn=!1,qi=(t,n=!1,a=!1)=>{if(a&&zi.add(t),Gn.has(t))return;let o=[];try{let f=n?si.default.parse(t):Ft.default.parse(t);n&&f.walkAtRules(
c=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(c.name)&&(gn=!0)}),f.walkDecls(c=>{if(!c.prop.startsWith("--"))return;/\$|#\{/.
test(c.prop)&&(gn=!0);let F=c.parent?.type==="rule"?c.parent.selector:void 0,y=!0;for(let C=c.parent?.parent;C&&C.type!=="root";C=C.parent)(C.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(C.name))&&(y=!1);let S=y?F?.split(",").map(C=>C.trim()).filter(C=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(C)&&!!C)??[]:[];S.length||o.push({name:c.prop});
for(let C of S)o.push({name:c.prop,value:c.value,selector:C})}),f.walkAtRules("property",c=>{o.push({name:c.params.trim()}),mn.add(c.params.trim())})}catch{gn=!0}
Gn.set(t,o)},hn=new Set,At=new Set,Lt=new Set,Qt=new Set;for(let[t,n]of l){if(!t.endsWith(".ts"))continue;let a=Se.getSourceFile(t);if(a)for(let o of Mt(a)){let f=at(
o,R);if(!f)continue;ln.add(o);let c=(w,x)=>{Ht(w,o,!0);let P=kt.get(o)??new Map;Ct(P,w,x),kt.set(o,P)};for(let w of o.members)for(let x of bt(w)){if(!e.default.
isCallExpression(x.expression))continue;let P=je(x.expression.expression,a,R);if(P!=="HostBinding"){if(!P&&R.getTypeAtLocation(x.expression.expression).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)){v.customPropertyWrites="unknown";let N=rt(o);N.classesUnknown=N.idUnknown=!0}continue}let T=fi(x.expression,w);if(T.
dynamic){v.customPropertyWrites="unknown";let N=rt(o);N.classesUnknown=N.idUnknown=!0}let I=e.default.isPropertyDeclaration(w)?j.declarationValue(w):{values:[],
dynamic:!0},E=[...new Set(ve(T))],V=rt(o),q=[];for(let N of E){let _=N,$=E.length>1?zt():V;if(qn($,_,I),q.push($),_.startsWith("style.--")){let[D,U]=_.slice(6).
split(".");c(D,{...I,dynamic:I.dynamic||T.dynamic||E.length>1,values:I.values.map(O=>typeof O=="number"&&U?`${O}${U}`:O)})}else if(_==="style"){v.customPropertyWrites=
"unknown";for(let D of ve(I))try{Ft.default.parse(D).walkDecls(U=>{U.prop.startsWith("--")&&c(U.prop,{values:[U.value],dynamic:!1})})}catch{v.customPropertyWrites=
"unknown"}}}E.length>1&&q.some(N=>N.selectors.size||N.classesUnknown||N.idUnknown)&&(V.keyAlternatives??=[]).push(q)}let F=Je(f.expression,j);if(!F){v.customPropertyWrites=
"unknown";continue}let y=new Map;for(let w of o.members){let x=le(w.name);x&&e.default.isPropertyDeclaration(w)&&w.initializer?y.set(x,w.initializer):x&&e.default.
isMethodDeclaration(w)&&e.default.isIdentifier(w.name)&&y.set(x,w.name)}let S=F.get("template");if(S){let w=j.evaluate(S);w.dynamic&&(v.customPropertyWrites="un\
known");for(let x of ve(w))Yt(x,y,o)}let C=F.get("templateUrl");if(C){let w=j.evaluate(C);w.dynamic&&(v.customPropertyWrites="unknown");for(let x of ve(w)){let P=await Bn(
t,x);P?(ji.add(P.file),Yt(P.text,y,o)):v.customPropertyWrites="unknown"}}let h=F.get("host");if(h){let w=j.evaluate(h);if(w.dynamic){v.customPropertyWrites="unk\
nown";let x=rt(o);x.classesUnknown=x.idUnknown=!0}for(let x of w.values)if(x&&typeof x=="object"&&!Array.isArray(x))for(let[P,T]of Object.entries(x)){if((P==="c\
lass"||P==="id")&&typeof T!="string"){let I=rt(o);P==="class"?I.classesUnknown=!0:I.idUnknown=!0}if((P==="class"||P==="id")&&typeof T=="string"){let I=pn.get(o)??
new Set;if(P==="class")for(let E of T.split(/\s+/).filter(Boolean))I.add("."+E);else T&&I.add("#"+T);pn.set(o,I)}P==="style"&&Yt(`<div style="${String(T).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,y,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(P)&&typeof T=="string"&&Yt(`<div ${P}="${T.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,y,o,!0)}}}}for(let[t,n]of l)t.endsWith(".html")&&!ji.has(t)&&Yt(n);for(let t of Oi){let n=new Map;for(let o of t.
matches)for(let f of pn.get(o.node)??[])t.selectors.add(f);for(let o of t.matches)if(o.kind==="directive")for(let[f,c]of kt.get(o.node)??[])Ct(n,f,{...c,dynamic:!0,
classDomain:void 0});let a=zt();$t(a,t.state);for(let o of t.matches)$t(a,rt(o.node));Object.assign(t.state,a);for(let o of t.matches){let f=new Map;for(let[F,y]of t.
values)Ct(f,F,{...y,dynamic:!0,classDomain:void 0});for(let[F,y]of n)Ct(f,F,y);let c=Tt.get(o.node)??[];c.push({id:{},values:f,selectors:new Set(t.selectors),state:a,
parent:t.owner,subject:t.subject}),Tt.set(o.node,c)}n.size&&$n.set(t.values,n)}if(Et)for(let t of zn)fn.add(t);let $i=t=>!!t&&!t.dynamic&&t.values.length>0&&Le(
t.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),Pt=t=>Ge(
t).filter(n=>typeof n=="string"||typeof n=="number").map(String),Zt=t=>t?Le(t.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!t.
fragments||Pt(t).includes(n)||!No.test(n)):[];for(let t of ln){let n=[],a={selectors:[":host"],host:!0};for(let[c,F]of kt.get(t)??[])n.push({name:c,selector:":h\
ost",origin:a,values:Zt(F),fragments:F.fragments,wholeValues:Pt(F),complete:!Ke&&$i(F)&&!(Tt.get(t)??[]).some(y=>y.values.has(c))&&!fn.has(c)&&[...cn.get(c)??[]].
every(y=>y===t)});let o=Kt.get(t)??[],f=new Set(o.flatMap(c=>[...c.selectors]));for(let c of f){let F=o.filter(S=>S.selectors.has(c)||S.uncertainClasses&&(c.startsWith(
".")||c.startsWith("#"))),y=new Set(F.flatMap(S=>[...S.values.keys()]));for(let S of y){let C=!Ke&&F.length>0&&F.every(h=>!h.uncertainStyles&&!h.uncertainClasses&&
$i(h.values.get(S)))&&!fn.has(S)&&!cn.get(S)?.size;for(let h of F){let w=h.values.get(S);n.push({name:S,selector:c,values:Zt(w),complete:C,fragments:w?.fragments,
wholeValues:w?Pt(w):[],subjectSelectors:[...h.selectors],partialSubject:!0,subjectClassesUnknown:h.unknownClassNames,subjectIdUnknown:h.unknownId,subjectId:h.values,
origin:{subjectId:h.values,selectors:[...h.selectors]}})}}}for(let c of o)for(let F of c.ancestors)for(let[y,S]of[...F.values,...$n.get(F.values)??[]])for(let C of c.
selectors)n.push({name:y,selector:C,values:Zt(S),fragments:S.fragments,wholeValues:Pt(S),complete:!1,subjectSelectors:[...c.selectors],partialSubject:!0,subjectClassesUnknown:c.
unknownClassNames,subjectIdUnknown:c.unknownId,subjectId:c.values,inherited:!0,origin:{subjectId:F.values,selectors:[...F.selectors]}});for(let c of o)for(let[F,
y]of $n.get(c.values)??[])for(let S of c.selectors)n.push({name:F,selector:S,values:Zt(y),fragments:y.fragments,wholeValues:Pt(y),complete:!1,subjectSelectors:[
...c.selectors],subjectId:c.values,origin:{subjectId:c.values,selectors:[...c.selectors]}});Ri.set(t,n)}for(let[t,n]of l){if(!t.endsWith(".ts"))continue;let a=Se.
getSourceFile(t);if(a)for(let o of Mt(a)){let f=at(o,R);if(f?.kind!=="component")continue;let c=Je(f.expression,j),F=Wn(c?.get("encapsulation"));(F==="scoped"||
F==="shadow")&&hn.add(o),F!=="unknown"&&At.add(o),F==="shadow"&&Lt.add(o),F==="unknown"&&Qt.add(o),F==="unknown"&&De(t,n,c.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let y=new Set;an.set(o,y);let S=[];Vn.set(o,S);let C=(w,x=!1)=>{S.push(
{css:w,scss:x}),$o(w,x),F==="global"&&qi(w,x,!0);for(let P of(0,Fe.collectLocalClasses)(w,x))y.add(P),F==="global"&&Xe.add(P)},h=c?.get("styles");if(re&&h&&j.evaluate(
h).dynamic&&(_t=!0),h)for(let w of pt(h))!Q(r,w.expression.getSourceFile().fileName)&&await jn(w.expression.getSourceFile().fileName)&&C(w.value);for(let w of["\
styleUrl","styleUrls"]){let x=c?.get(w);if(x){re&&j.evaluate(x).dynamic&&(_t=!0);for(let P of ve(j.evaluate(x))){let T=await Bn(t,P);if(!T){_t=!0;continue}Li.set(
T.file,T.text),(F==="global"?Mn:Rn).add(T.file),C(T.text,T.file.endsWith(".scss"))}}}}}for(let[t,n]of l)if(/\.(css|scss)$/.test(t)&&(!Rn.has(t)||Mn.has(t))){qi(
n,t.endsWith(".scss"));for(let a of(0,Fe.collectLocalClasses)(n,t.endsWith(".scss")))Xe.add(a)}for(let t of Mn)for(let n of(0,Fe.collectLocalClasses)(Li.get(t),
t.endsWith(".scss")))Xe.add(n);for(let t of an.values())for(let n of Xe)t.add(n);let yn=re&&B.default.resolve(u,re.sourceRoot),_n=re&&yn!==void 0?So(re,new Map(
[...l].filter(([t])=>/\.(css|scss)$/.test(t)).map(([t,n])=>[Rt(u,t),n])),[...Ki,...[...Vn.values()].flatMap(t=>t.map(n=>n.css))],v.customPropertyWrites,mn,!_t&&
i.source_roots.some(t=>Q(B.default.resolve(u,t),yn))):void 0,Hi=new Map,Gi=new Map,_i=(t,n)=>{if(!t.parent)return!0;if(!(t.subject?.hostDetached||Qt.has(t.parent)))
return Lt.has(t.parent)?n:(n?Gi:Hi).get(t.parent)};for(let t of[!1,!0]){let n=t?Gi:Hi,a=!0;for(;a;){a=!1;for(let o of ln){if(n.has(o))continue;let f=(Tt.get(o)??
[]).map(F=>_i(F,t)),c=f.every(F=>F===!0)?!0:f.every(F=>F===!1)?!1:void 0;c!==void 0&&(n.set(o,c),a=!0)}}}let Yi=new Set,Qi=new WeakMap,Fn=(t,n,a)=>{if(n.keyAlternatives?.
length){let S=Qi.get(n.selectors);if(S)return S.flatMap(h=>Fn(t,h,a));let C=[{...n,keyAlternatives:void 0}];for(let h of n.keyAlternatives){let w=[],x=!1;for(let P of C)
for(let T of h){if(w.length>=128){x=!0;continue}let I=zt();$t(I,P),$t(I,T),I.keyBranch={},w.push(I)}if(C=w,x&&(v.customPropertyWrites="unknown",!Yi.has(a))){let P=a.
getSourceFile();De(P.fileName,P.text,a.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
Yi.add(a)}}return Qi.set(n.selectors,C),C.flatMap(h=>Fn(t,h,a))}let o=[...t],f=new Set([...o,...n.selectors]),c=o.filter(S=>S.startsWith(".")),F=n.classAlternatives?.
map(S=>({classes:new Set([...S,...c]),identity:S})),y=[...f].filter(S=>S.startsWith("#"));return(F?.length?F:[void 0]).flatMap(S=>(y.length>1?y:[void 0]).map(C=>{
let h=[...f].filter(x=>(!S||!x.startsWith(".")||S.classes.has(x))&&(!C||!x.startsWith("#")||x===C)),w=new Set([...n.optional].filter(x=>h.includes(x)));if([...w].
some(x=>x.startsWith(".")))for(let x of h)x.startsWith(".")&&w.add(x);if([...w].some(x=>x.startsWith("#")))for(let x of h)x.startsWith("#")&&w.add(x);return{selectors:h,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...w],classBranch:S?.identity,idBranch:C,keyBranch:n.keyBranch}}))},
Dt=new Map;function Zi(t,n=[]){let a=Dt.get(t);if(a)return a;let o=new Set(pn.get(t)),f=Tt.get(t),c=(Ti.get(t)??[new te.CssSelector]).map(C=>{let h=new Set;C.element&&
h.add(C.element);for(let w of C.classNames)h.add("."+w);for(let w=0;w<C.attrs.length;w+=2)C.attrs[w]==="id"&&C.attrs[w+1]&&h.add("#"+C.attrs[w+1]);return{id:{owner:t,
selector:C},values:new Map,selectors:h,state:rt(t)}}),F=128,S=(f?.length?f.every(C=>C.parent===t)?[...c,...f]:f:c).flatMap(C=>{let h=Fn([...o,...C.selectors],C.
state,t),w=Math.min(32,Math.floor(F/h.length)),x=C.parent&&C.subject&&n.length<8&&![...n,t].includes(C.parent),P=x?Zi(C.parent,[...n,t]):[],T=P.filter(E=>E.depth<
8).slice(0,w),I=!!C.parent&&(!x||T.length<P.length);return F=Math.max(0,F-T.length*h.length),(T.length?T:[void 0]).flatMap(E=>h.map(V=>{let q=E||h.length>1?{application:C.
id,parent:E?.id,variant:V}:C.id,N=_=>C.subject?.hostDetached||C.parent&&Qt.has(C.parent)?void 0:C.parent&&Lt.has(C.parent)?_:E?_?E.facts.sharedStyles:E.facts.documentStyles:
_i(C,_);return{id:q,owner:t,depth:E?E.depth+1:0,values:C.values,facts:{...V,applicationId:q,host:!0,selectors:[":host",...V.selectors],documentStyles:N(!1),sharedStyles:N(
!0),untrackedSupply:I||!C.subject?.hostDetached&&E?.facts.untrackedSupply},parent:E&&C.subject?{context:E,subject:C.subject}:void 0}}))});return Dt.set(t,S),S}for(let t of ln)
Zi(t);let Ji=(t,n)=>{let a=t.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(a.filter(o=>o.startsWith("#"))).size<=1&&a.length>0&&a.every(o=>n.selectors.includes(
o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},Xi=new Map;function Yn(t){let n=Xi.get(t);if(n)return n;let a=new Map;for(let o of Kt.
get(t.owner)??[]){let f=Fn(o.selectors,o.bindings,t.owner);a.set(o.values,f.map(c=>({...c,applicationId:t.id,hostDetached:o.hostDetached,documentStyles:o.hostDetached||
Qt.has(t.owner)?void 0:Lt.has(t.owner)?!1:t.facts.documentStyles,sharedStyles:o.hostDetached||Qt.has(t.owner)?void 0:Lt.has(t.owner)?!0:t.facts.sharedStyles,subjectId:f.
length>1?{node:o.values,variant:c}:o.values})))}for(let o of Kt.get(t.owner)??[]){let f=o.ancestors.flatMap(c=>a.get(c.values)??[]);for(let c of a.get(o.values)??
[])c.nativeAncestors=f}return Xi.set(t,a),a}let eo=new Map,to=t=>{if(!t.parent)return[];let{context:n,subject:a}=t.parent;return(Yn(n).get(a.values)??[]).filter(
o=>o.keyBranch===t.facts.keyBranch&&(!o.classBranch||!t.facts.classBranch||o.classBranch===t.facts.classBranch)&&(!o.idBranch||!t.facts.idBranch||o.idBranch===t.
facts.idBranch))},Qn=t=>{let n=eo.get(t);return n||(n=bn("",t.owner,hn.has(t.owner),[t]),eo.set(t,n)),n},Zn=new Map,no=new Map,io=new Map;for(let t of Dt.values())
for(let n of t)if(n.parent){let{context:a}=n.parent,o;if(n.facts.supply=f=>(o||(o=to(n).map(F=>(0,Fe.customPropertyResolver)(Qn(a),F,"incoming"))),{complete:!1,
candidates:o.map(F=>F(f)).flatMap(F=>F.candidates)}),At.has(n.owner))for(let f of to(n)){if(f.sharedStyles!==!0)continue;let c=Zn.get(f)??[];c.push(n),Zn.set(f,
c),f.sameHost=F=>({complete:!1,candidates:c.flatMap(y=>{let S=no.get(y);return S||(S=(0,Fe.customPropertyResolver)(Qn(y),y.facts,"own"),no.set(y,S)),S(F).candidates})})}}
for(let[t,n]of Tt)if(At.has(t)){for(let a of n)if(a.parent&&a.subject)for(let o of Dt.get(a.parent)??[])for(let f of Yn(o).get(a.subject.values)??[])Zn.get(f)?.
some(c=>c.owner===t)||(f.untrackedSupply=!0)}function bn(t,n,a=!1,o){let f=[...Gn].filter(([E])=>E!==t).flatMap(([E,V])=>V.map(q=>({...q,shared:zi.has(E)}))),c=new Set(
f.map(E=>E.name)),F=gn||v.customPropertyWrites==="unknown"?"unknown":new Set([...v.customPropertyWrites??[],...c]),y=[],S=[],C=[],h=new Set,w=new Map,x=!n||!a&&
At.has(n),P=o??(n&&!x?Dt.get(n)??[]:[...Dt.values()].flat()),T=(E,V)=>!!n&&V.owner===n||(n?E.sharedStyles:E.documentStyles)===!0;for(let E of P){let V=E.id,q=E.
facts,N=Yn(E),_=T(q,E);if(!_&&![...N.values()].some(D=>D.some(U=>T(U,E))))continue;S.push(q),_&&(!n||E.owner===n)&&h.add(q);let $=a?{applicationId:V,host:!0,selectors:[
":host"]}:q;for(let D of Ri.get(E.owner)??[]){let U=D.subjectId?N.get(D.subjectId)??[void 0]:[void 0];for(let O of U){if(O?!T(O,E):!_)continue;let H=D.origin?.host?
[$]:D.origin?.subjectId===D.subjectId&&O?[O]:D.origin?.subjectId?N.get(D.origin.subjectId)??[D.origin]:[D.origin];for(let W of H)y.push({...D,applicationId:V,subjectId:O?.
subjectId??D.subjectId,subjectSelectors:O?.selectors??D.subjectSelectors,subjectClassesUnknown:O?.subjectClassesUnknown??D.subjectClassesUnknown,subjectIdUnknown:O?.
subjectIdUnknown??D.subjectIdUnknown,subjectOptionalSelectors:O?.subjectOptionalSelectors??D.subjectOptionalSelectors,complete:D.complete&&!c.has(D.name)&&(!O||
!O.subjectClassesUnknown&&!O.subjectIdUnknown&&!O.subjectOptionalSelectors?.length),origin:W?{...W,applicationId:V}:void 0})}}if(_)for(let[D,U]of E.values)y.push(
{name:D,selector:":host",applicationId:V,origin:$,incomingHost:!0,values:Zt(U),fragments:U.fragments,wholeValues:Pt(U),complete:!1});for(let D of N.values())for(let U of D)
if(T(U,E)){C.push(U),E.owner!==n&&!U.hostDetached&&At.has(E.owner)&&w.set(U,O=>{let H=io.get(E);return H||(H=(0,Fe.customPropertyResolver)(Qn(E),E.facts),io.set(
E,H)),H(O)});for(let O of f)if((O.shared?U.sharedStyles:U.documentStyles)===!0&&O.selector&&O.value!==void 0&&Ji(O.selector,U))for(let H of U.selectors)y.push({
name:O.name,selector:H,values:[O.value],applicationId:V,complete:!1,subjectSelectors:U.selectors,subjectClassesUnknown:U.subjectClassesUnknown,subjectIdUnknown:U.
subjectIdUnknown,subjectOptionalSelectors:U.subjectOptionalSelectors,subjectId:U.subjectId,origin:U})}if(_)for(let D of f)(D.shared?q.sharedStyles:q.documentStyles)===
!0&&D.selector&&D.value!==void 0&&Ji(D.selector,q)&&y.push({name:D.name,selector:":host",applicationId:V,origin:$,values:[D.value],complete:!1})}if(!n)for(let E of f)
E.selector&&E.value!==void 0&&y.push({name:E.name,selector:E.selector,values:[E.value],complete:!1});let I=yn&&n&&Q(yn,n.getSourceFile().fileName)&&At.has(n)&&!Lt.
has(n);return{...v,documentProperties:I?_n?.lookup:void 0,customPropertyWrites:F,customPropertyValues:n?ft:v.customPropertyValues,registeredCustomProperties:mn,
scopedCustomProperties:y,componentStyles:a,hostSubjects:S,hostConsumers:h,nativeSubjects:C,hostInheritance:w,siblingStyles:n?Vn.get(n)?.filter(E=>E.css!==t):void 0}}
for(let[t,n]of[...l]){let o=function(h,w,x,P=Xe){let T=j.evaluate(w),I=ve(T),E=L(t,n,h.getStart());for(let V of I)V==="style"?Ce(j.evaluate(x),"css","style",E,"",
v,P):V==="class"?Ce(j.evaluate(x),"class","class",E,"",v,P):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes(V)&&Ce(j.evaluate(x),"style",V,E);T.dynamic&&De(t,n,h.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},f=function(h){return e.default.isPropertyAccessExpression(h)&&h.name.text==="style"&&!!(R.getTypeAtLocation(h).flags&(e.default.TypeFlags.
Any|e.default.TypeFlags.Unknown))},c=function(h,w,x){let P=R.getNonNullableType(R.getTypeAtLocation(w));R.getPropertyOfType(P,"finished")?.declarations?.some(I=>{
let E=I.getSourceFile().fileName;return e.default.isInterfaceDeclaration(I.parent)&&I.parent.name.text==="Animation"&&B.default.basename(E)==="lib.dom.d.ts"&&ue.
some(V=>Q(V,E))})&&(x&&R.getTypeAtLocation(x).flags&(e.default.TypeFlags.Null|e.default.TypeFlags.Undefined)||(s++,k($e(L(t,n,h.getStart()),"unresolved","warnin\
g","Review how DOM animation completion is used. The callback or following code may only update presentation.","Verify save and approval outcomes independently \
of animation completion, cancellation and reduced motion."))))},F=function(h,w,x){let P=me(_e(w),R);P?.name==="finished"&&c(h,P.receiver,x)},y=function(h){let w=_e(
h.expression),x=me(w,R);if(!x)return;let{name:P,receiver:T}=x;P==="then"&&h.arguments[0]&&F(h,T,h.arguments[0]),P==="addEventListener"&&h.arguments[0]&&h.arguments[1]&&
ze(h.arguments[0],R)==="finish"&&c(h,T,h.arguments[1]),P==="animate"&&h.arguments[1]&&Pi(T)&&zo(h.arguments[1],L(t,n,h.getStart()))},S=function(h,w=Xe){if(e.default.
isClassDeclaration(h)&&(w=an.get(h)??Xe),e.default.isAwaitExpression(h)&&F(h,h.expression),e.default.isCallExpression(h)&&y(h),e.default.isBinaryExpression(h)&&
[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.SyntaxKind.AmpersandAmpersandEqualsToken].
includes(h.operatorToken.kind)){let P=me(_e(h.left),R);P?.name==="onfinish"&&c(h,P.receiver,h.right)}let x=pi(h);if(x){let P=x.target,T=x.value;if(Ne(P))Ce(T(),
"css","style",L(t,n,h.getStart()));else if(e.default.isPropertyAccessExpression(P)&&Ne(P.expression))Ce(T(),P.name.text==="cssText"?"css":"style",P.name.text.replace(
/[A-Z]/g,I=>"-"+I.toLowerCase()),L(t,n,h.getStart()));else if(e.default.isElementAccessExpression(P)&&Ne(P.expression)){let I=j.evaluate(P.argumentExpression),E=ve(
I);for(let V of new Set(E))Ce(T(),V==="cssText"?"css":"style",V,L(t,n,h.getStart()));(I.dynamic||!E.length)&&De(t,n,h.getStart(),"Dynamic DOM style property can\
not be fully resolved; known names were inspected.")}else(e.default.isPropertyAccessExpression(P)||e.default.isElementAccessExpression(P))&&f(P.expression)&&De(
t,n,h.getStart(),"DOM style target type is unavailable; this style assignment requires manual review.")}if(e.default.isCallExpression(h)&&me(h.expression,R)){let P=me(
h.expression,R),T=P.receiver,I=P.name,E=Ut(h);if(E)for(let V of E)Ce(j.evaluate(V.value),V.name==="cssText"?"css":"style",V.name.replace(/[A-Z]/g,q=>"-"+q.toLowerCase()),
L(t,n,h.getStart()));if(I&&["insertRule","replaceSync","replace"].includes(I)&&Qe(T)&&Ce(j.evaluate(h.arguments[0]),"css","style",L(t,n,h.getStart())),I==="setA\
ttributeNS"&&Ue(T)&&o(h,h.arguments[1],h.arguments[2],w),I==="setAttribute"&&(Ue(T)?o(h,h.arguments[0],h.arguments[1],w):ot(T)&&o(h,h.arguments[1],h.arguments[2],
w)),I==="setProperty"&&Ne(T)){let V=j.evaluate(h.arguments[0]),q=ve(V);for(let N of new Set(q))Ce(j.evaluate(h.arguments[1]),"style",N,L(t,n,h.getStart()));(V.dynamic||
!q.length)&&De(t,n,h.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}if(I==="setProperty"&&!Ne(T)&&f(T)&&De(t,n,h.
getStart(),"DOM style target type is unavailable; this setProperty call requires manual review."),I==="setStyle"&&ot(T)){let V=j.evaluate(h.arguments[1]),q=ve(V);
for(let N of new Set(q))Ce(j.evaluate(h.arguments[2]),"style",N,L(t,n,h.getStart()));(V.dynamic||!q.length)&&De(t,n,h.getStart(),"Dynamic Renderer2 style proper\
ty cannot be fully resolved; known names were inspected.")}I&&["setOption","setPaintProperty"].includes(I)&&De(t,n,h.getStart(),"Styling inside an external rend\
ering engine requires manual review.")}e.default.forEachChild(h,P=>S(P,w))};var hs=o,ys=f,Fs=c,bs=F,vs=y,Ho=S;if(!t.endsWith(".ts"))continue;let a=Se.getSourceFile(
t);if(a){for(let h of Mt(a)){let w=at(h,R);if(!w)continue;let x=an.get(h)??Xe,P=Cn(w.expression),T=Je(P,j);if(!T){De(t,n,w.expression.getStart(),"Angular decora\
tor metadata cannot be resolved statically.");continue}e.default.isObjectLiteralExpression(P)&&P.properties.some($=>!e.default.isShorthandPropertyAssignment($)&&
(!e.default.isPropertyAssignment($)||!le($.name)))&&De(t,n,w.expression.getStart(),"Angular metadata includes unsupported spread or computed fields.");let I=new Map;
for(let $ of h.members){let D=le($.name);D&&e.default.isPropertyDeclaration($)&&$.initializer?I.set(D,$.initializer):D&&e.default.isMethodDeclaration($)&&e.default.
isIdentifier($.name)&&I.set(D,$.name)}let E=($,D=new Set)=>{if(D.has($)){De(t,n,$.getStart(),"Cyclic Angular import metadata cannot be resolved.");return}if(D=new Set(
D).add($),e.default.isArrayLiteralExpression($)){for(let A of $.elements)E(e.default.isSpreadElement(A)?A.expression:A,D);return}let U=bi($);if(U){E(U,D);return}
let O=Bt(j.symbol($)),H=O?.valueDeclaration??O?.declarations?.[0],W=vi(H);if(W){E(W,D);return}H&&e.default.isClassDeclaration(H)&&(at(H,R)||Nn(H)||yi(H)||H.members.
some(A=>["\u0275cmp","\u0275dir","\u0275mod"].includes(le(A.name)??"")))||k($e(L(t,n,$.getStart()),"unresolved","warning","Imported Angular declaration/module m\
etadata is unavailable; attribute directive coverage is incomplete.",In))},V=T.get("imports");V&&E(V);let q=Ei(h,T);w.kind==="component"&&q.incompleteModule&&k(
$e(L(t,n,(V??T.get("standalone")??w.expression).getStart()),"source-error","error","Angular NgModule scope is incomplete, so directive coverage cannot be establ\
ished.","Include the declaring module in checks.source_roots and use statically resolvable NgModule imports and exports."));let N=T.get("selector");N&&j.evaluate(
N).dynamic&&De(t,n,N.getStart(),"Angular selector cannot be fully resolved.");for(let $ of["template","styles","templateUrl","styleUrl","styleUrls"]){let D=T.get(
$);if(!D)continue;let U=j.evaluate(D);U.dynamic&&De(t,n,D.getStart(),`Angular ${$} cannot be fully resolved.`);for(let O of ve(U))if($==="template"){let H=Wt(D,
O),W=H?.getSourceFile();if(W&&(Q(r,W.fileName)||!await jn(W.fileName)))continue;rn(W?.fileName??t,W?.text??n,O,D.getStart(),I,q,H?Di(H):void 0,x,h)}else if($!==
"styles"){let H=await Bn(t,O);if(H)if($==="templateUrl")rn(H.file,H.text,H.text,0,I,q,void 0,x,h);else{let W=`${H.file}:${t}:${h.getStart()}`;Ai.has(W)||(Ai.add(
W),(0,Fe.checkCSS)(H.text,L(H.file,H.text),bn(H.text,h,hn.has(h)),H.file.endsWith(".scss")))}}if($==="styles")for(let O of pt(D)){let H=O.expression.getSourceFile();
if(Q(r,H.fileName)||!await jn(H.fileName))continue;let W=Wt(O.expression,O.value),A=W?.getStart()??O.expression.getStart(),G=`${H.fileName}:${A}:${O.value}:${t}\
:${h.getStart()}`;if(Ni.has(G))continue;Ni.add(G);let xe=W?Di(W):void 0,qe={...bn(O.value,h,hn.has(h)),emit:st=>{let Re=st;if(xe){let mt=O.value.split(`
`).slice(0,st.line-1).reduce((Xt,vn)=>Xt+vn.length+1,0)+st.column-1,gt=H.text.slice(0,xe(mt));Re={...st,line:gt.split(`
`).length,column:gt.length-gt.lastIndexOf(`
`)}}v.emit(O.fragments&&Re.rule==="parse-error"?{...Re,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+Re.message}:Re)}};
(0,Fe.checkCSS)(O.value,W?L(H.fileName,O.value):L(H.fileName,H.text,A),qe)}}let _=T.get("host");if(_){let $=j.evaluate(_);$.dynamic&&De(t,n,_.getStart(),"Angula\
r host metadata cannot be fully resolved.");for(let D of $.values)if(D&&typeof D=="object"&&!Array.isArray(D))for(let[U,O]of Object.entries(D)){let H=L(t,n,_.getStart());
U==="class"?Ce({values:[O],dynamic:O===we},"class","",H,"",v,x):U==="style"?Ce({values:[O],dynamic:O===we},"css","",H,"",v,x):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test(U)&&(typeof O=="string"?rn(t,n,`<div ${U}="${O.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,_.getStart(),I,q,void 0,x,h,!0):De(t,n,_.getStart(),
`Cannot resolve host binding ${U}.`))}}for(let $ of h.members)for(let D of bt($)){if(!e.default.isCallExpression(D.expression))continue;let U=je(D.expression.expression,
a,R);if(U!=="HostBinding"){!U&&R.getTypeAtLocation(D.expression.expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&De(t,n,$.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let O=fi(D.expression,$),H=L(t,n,$.getStart());(O.dynamic||!O.values.
length)&&De(t,n,$.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let W of new Set(ve(O))){let A=W;if(A==="class"||
A==="style"||A.startsWith("style.")||A.startsWith("class."))if(A.startsWith("class.")){let G=e.default.isPropertyDeclaration($)&&$.modifiers?.some(xe=>xe.kind===
e.default.SyntaxKind.ReadonlyKeyword)?j.evaluate($.initializer):void 0;(!G||G.dynamic||G.values.some(et))&&(0,Fe.checkClasses)(A.slice(6),H,v,x)}else if(e.default.
isPropertyDeclaration($)){let[G,xe]=A.startsWith("style.")?A.slice(6).split("."):["",""];Ce(j.declarationValue($),A==="class"?"class":A==="style"?"css":"style",
G,H,xe,v,x)}else De(t,n,$.getStart(),`Computed HostBinding ${A} cannot be resolved.`)}}}S(a)}}for(let[t,n]of l)if(!sn.has(t)&&(t.endsWith(".html")&&rn(t,n,n,0),
/\.(css|scss)$/.test(t))){let a=bn(n);_n?.partials.has(Rt(u,t))&&!Rn.has(t)&&(a.documentProperties=_n.lookup),(0,Fe.checkCSS)(n,L(t,n),a,t.endsWith(".scss"))}if(z)
for(let[t,n]of l){if(!t.endsWith(".ts"))continue;let a=Se.getSourceFile(t);a&&z.typescript(a,R,Z(t,n,n,o=>o),ui)}let Jn=new Set;for(let t of i.exceptions){let n=d.
filter(a=>a.file===t.file&&a.rule===t.rule&&(a.rule.startsWith("i18n-")?a.source===t.source:a.source.includes(t.source))&&(t.line===void 0||a.line===t.line)&&(t.
column===void 0||a.column===t.column));if(!(0,Ae.isExceptableRule)(t.rule)||n.length!==1||Jn.has(n[0]))M(B.default.resolve(u,t.file),"exception-error",`Exceptio\
n must match exactly one unsuppressed diagnostic: ${t.rule} (${n.length} matches).`,t.source);else{let a=n[0];Jn.add(a);let{baseline_context:o,baseline_subject:f,
...c}=a;m.push({...c,exception:t.reason})}}let Jt;if(p.baselinePath!==void 0){let t=B.default.resolve(u,p.baselinePath);if(B.default.isAbsolute(p.baselinePath)||
p.baselinePath.split("/").some(n=>!n||n==="."||n===".."||Vt.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(p.baselinePath))M(t,"baseline-error","Use a normalized proj\
ect-relative path for the diagnostic baseline.");else{let n=await J(t);if(n!==void 0)try{Jt=(0,Ae.readBaseline)(n)}catch(a){M(t,"baseline-error",`Cannot use sou\
rce baseline: ${a.message}`)}}}let Xn=[],lt=[];for(let t of d){if(Jn.has(t))continue;if(t.severity!=="error"||!(0,Ae.isExceptableRule)(t.rule)){lt.push(t);continue}
let n=Se.getSourceFile(B.default.resolve(u,t.file)),a=n?(0,Ae.typescriptBaselineContext)(n,t.line,t.column):[],o=t.baseline_subject?(0,Ae.withBaselineContext)(t,
...a):{...t,baseline_context:null};if(!Jt||!o.baseline_context){lt.push(o);continue}let f=(0,Ae.fingerprint)(o),c=Jt.get(f)??0;c>0?(Jt.set(f,c-1),Xn.push(o)):lt.
push(o)}let ei=(t,n)=>t.file.localeCompare(n.file)||t.line-n.line||t.column-n.column||t.rule.localeCompare(n.rule)||t.message.localeCompare(n.message);lt.sort(ei),
m.sort(ei),Xn.sort(ei);let oo=!lt.some(t=>t.severity==="error");return{status:oo?lt.length?"warnings":"passed":"failed",valid:oo,files:l.size+[...sn].filter(t=>!Me(
t)).length,checked:s,diagnostics:lt,exceptions:m,source_roots:i.source_roots,...(0,Io.propertyWarnings)(lt,b),...Jt?{existing_diagnostics:Xn}:{},...se.length?{excluded_projects:se}:
{}}}0&&(module.exports={angularDeclarations,checkSources});
