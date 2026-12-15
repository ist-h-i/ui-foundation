"use strict";var es=Object.create;var Tn=Object.defineProperty;var ts=Object.getOwnPropertyDescriptor;var ns=Object.getOwnPropertyNames;var is=Object.getPrototypeOf,os=Object.prototype.hasOwnProperty;var kn=(f,i)=>()=>{try{return i||f((i={exports:{}}).exports,i),i.exports}catch(u){throw i=0,u}},ss=(f,i)=>{for(var u in i)Tn(f,u,{get:i[u],enumerable:!0})},mo=(f,i,u,r)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let c of ns(i))!os.call(f,c)&&c!==u&&Tn(f,c,{get:()=>i[c],enumerable:!(r=ts(i,c))||r.enumerable});return f};var Oe=(f,i,u)=>(u=f!=null?es(is(f)):{},mo(i||!f||!f.__esModule?Tn(u,"default",{value:f,enumerable:!0}):u,f)),as=f=>mo(Tn({},"__esModule",{value:!0}),f);var sn=kn((Ls,go)=>{go.exports=require("./runtime.cjs").compiler("typescript")});var Cn=kn((Ps,ho)=>{ho.exports=require("./vendor/postcss.cjs").postcss});var ri=kn((Ds,yo)=>{yo.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var bo=kn((Ns,Fo)=>{Fo.exports=require("./runtime.cjs").compiler("@angular/compiler")});var xs={};ss(xs,{angularDeclarations:()=>vs,checkSources:()=>Ss});module.exports=as(xs);var bt=Oe(require("node:fs/promises"),1),Me=Oe(require("node:fs"),1),B=Oe(require("node:path"),1),
e=Oe(sn(),1),vt=Oe(Cn(),1),ci=Oe(ri(),1),te=Oe(bo(),1),be=require("./styles.cjs");var vo=require("./vendor/tailwindcss.cjs"),So=Oe(Cn(),1),xo=Oe(require("./vendor/postcss-selector-parser.cjs"),1),An=Oe(require("./vendor/postcss-value-parser.cjs"),1),
wo=require("./styles.cjs"),rs;function Eo(){return rs??=(async()=>{let f=await(0,vo.__unstable__loadDesignSystem)(""),i=[...f.utilities.keys("static"),...f.utilities.
keys("functional"),...(0,wo.fallbackUtilityRoots)()],u=new Map;return Object.assign(r=>{if(u.has(r))return u.get(r);let c=f.candidatesToCss([r])[0];if(!c){u.set(
r,void 0);return}let d=So.default.parse(c),m=[];d.walkDecls(K=>{let z=K.parent;for(;z;){if(z.type==="rule"){let Q=!1;if((0,xo.default)(se=>se.walkClasses(X=>{X.
value===r&&(Q=!0)})).processSync(z.selector),Q){m.push(K);break}}z=z.parent}});let s=f.parseCandidate(r)[0],g=s?.kind==="arbitrary"?s.value:s?.kind==="functiona\
l"&&s.value?.kind==="arbitrary"?s.value.value:void 0,k=new Set,b=s?.kind==="functional"||s?.kind==="arbitrary"?s.modifier:void 0,v=[g,b?.kind==="arbitrary"?b.value:
void 0].filter(K=>K!==void 0).join(" ");(0,An.default)(v).walk(K=>{if(K.type==="function"&&K.value==="var"){let z=K.nodes.find(Q=>Q.type==="word")?.value;z&&k.add(
z)}});let D=new Map(m.filter(K=>K.prop.startsWith("--tw-")).map(K=>[K.prop,K.value])),R=(K,z=new Set)=>{let Q=(0,An.default)(K);return Q.walk(se=>{if(se.type!==
"function"||se.value!=="var")return;let X=se.nodes.find(de=>de.type==="word")?.value;if(!X?.startsWith("--tw-")||k.has(X))return;let ue=se.nodes.findIndex(de=>de.
type==="div"&&de.value===","),oe=ue<0?"":An.default.stringify(se.nodes.slice(ue+1)),re=z.has(X)?"":R(D.get(X)??oe,new Set([...z,X]));return Object.assign(se,{type:"\
word",value:re}),!1}),Q.toString()},J=[];for(let K of m){if(K.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(K.value)&&m.some(Q=>/^--tw-mask-.*-(size|position|color)$/.
test(Q.prop)))continue;if(!K.prop.startsWith("--tw-")){J.push([K.prop,R(K.value)]);continue}let z;if(/^--tw-gradient-(from|via|to)$/.test(K.prop))z="color";else if(K.
prop.endsWith("-color"))z="color";else if(/^--tw-mask-.*-position$/.test(K.prop))z="mask-position";else if(/^--tw-mask-.*-size$/.test(K.prop))z="mask-size";else if(/^--tw-gradient-.*-position$/.
test(K.prop))z="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(K.prop)&&g!==void 0){J.push(["outline-width",g]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(K.prop)?z=K.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(K.prop)?z="transform":K.prop==="--tw-font-weight"?z="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(K.prop)?z="box-shadow":K.prop==="--tw-text-shadow"?z="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(K.prop)&&(z="filter");z&&J.push([z,R(K.value)])}return u.set(r,J),J},{disjointClassPrefix:r=>{if(!/^[a-z]+-$/.test(r))return!1;let c=r.slice(0,-1);return!i.
some(d=>d===c||d.startsWith(`${c}-`))},variantThresholds:r=>{let c=f.parseVariant(r);for(;c?.kind==="compound";)c=c.variant;return c?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(c.root)&&c.value?.kind==="arbitrary"?[c.value.value]:[]}})})()}var ne=Oe(sn(),1),Be=f=>{for(;ne.default.isParenthesizedExpression(f)||ne.default.isAsExpression(f)||ne.default.isTypeAssertionExpression(f)||ne.default.isNonNullExpression(
f)||ne.default.isSatisfiesExpression(f);)f=f.expression;return f};function ui(f){let i=Be(f);return ne.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&ne.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===ne.default.SyntaxKind.ThisKeyword&&!i.
expression.questionDotToken?i:void 0}function us(f,i){let u=ui(f),r=ui(i);return!!u&&!!r&&u.expression.name.text===r.expression.name.text}function ls(f){return ne.default.
isBlock(f)?f.statements.length===1&&ne.default.isReturnStatement(f.statements[0])&&f.statements[0].expression?Be(f.statements[0].expression):void 0:Be(f)}function an(f,i){
let u=Be(f);return ne.default.isIdentifier(u)&&u.text===i}function Rt(f,i){let u=Be(f);return ne.default.isBinaryExpression(u)&&u.operatorToken.kind===i?u:void 0}
function li(f,i){let u=Be(f);return ne.default.isStringLiteralLike(u)&&u.text===i}function To(f){return Be(f).kind===ne.default.SyntaxKind.NullKeyword}function cs(f,i){
if(!ne.default.isIfStatement(f)||f.elseStatement)return!1;let u=Rt(f.expression,ne.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Rt(u.left,ne.default.SyntaxKind.
EqualsEqualsToken),c=Rt(u.right,ne.default.SyntaxKind.EqualsEqualsEqualsToken),d=ne.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.
statements[0]:f.thenStatement;return!!r&&an(r.left,i)&&To(r.right)&&!!c&&an(c.left,i)&&li(c.right,"")&&ne.default.isReturnStatement(d)&&!!d.expression&&li(d.expression,
"")}function ds(f){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(f.text);if(!i)return!1;let u=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
r=i[1];for(let c=0;c<r.length;c++){let d=r[c];if(!u.has(d))return!1;if(r[c+1]==="-"&&c+2<r.length){let m=r[c+2],s=d.charCodeAt(0),g=m.charCodeAt(0);if(s>g)return!1;
for(let k=s;k<=g;k++)if(!u.has(String.fromCharCode(k)))return!1;c+=2}}return!0}function ps(f,i){if(!ne.default.isIfStatement(f)||f.elseStatement)return!1;let u=Rt(
f.expression,ne.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Rt(u.left,ne.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!r||!ne.default.isTypeOfExpression(
Be(r.left))||!an(Be(r.left).expression,i)||!li(r.right,"string"))return!1;let c=Be(u.right);if(!ne.default.isPrefixUnaryExpression(c)||c.operator!==ne.default.SyntaxKind.
ExclamationToken)return!1;let d=Be(c.operand);if(!ne.default.isCallExpression(d)||d.arguments.length!==1||!an(d.arguments[0],i)||d.questionDotToken||!ne.default.
isPropertyAccessExpression(d.expression)||d.expression.name.text!=="test")return!1;let m=Be(d.expression.expression);if(!ne.default.isRegularExpressionLiteral(m)||
!ds(m))return!1;let s=ne.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.statements[0]:f.thenStatement;return ne.default.
isThrowStatement(s)}function fs(f,i){if(!ne.default.isBlock(f))return!1;let u=f.statements;if(u.length!==3&&u.length!==4)return!1;let r=u[0];if(!ne.default.isVariableStatement(
r)||!(r.declarationList.flags&ne.default.NodeFlags.Const)||r.declarationList.declarations.length!==1)return!1;let c=r.declarationList.declarations[0];if(!ne.default.
isIdentifier(c.name)||!c.initializer||!i.isTrustedInputRead(Be(c.initializer)))return!1;let d=c.name.text,m=1;if(u.length===4&&!cs(u[m++],d)||!ps(u[m++],d))return!1;
let s=u[m];return ne.default.isReturnStatement(s)&&!!s.expression&&an(s.expression,d)}function ko(f,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)
return!1;let u=ls(f);if(!u||!ne.default.isConditionalExpression(u)||!To(u.whenFalse))return!1;let r=ui(u.condition),c=Rt(u.whenTrue,ne.default.SyntaxKind.PlusToken);
if(!r||!c||!us(r,c.right)||!ne.default.isStringLiteralLike(Be(c.left)))return!1;let d=Be(c.left).text;if(!i.utilities.disjointClassPrefix(d))return!1;let m=i.resolveComputed(
r);return!!m&&fs(m,i)}var Mt=Oe(require("node:path"),1),Co=Oe(Cn(),1),Ao=Oe(ri(),1);function Lo(f,i,u,r,c,d){let m=new Set(f.entries);if(![...m].some(z=>i.has(z)))return;let s=new Set,g=new Map,k=new Set,b=new Set,v=new Set(c),D=d&&r!=="unknown"&&
f.entries.every(z=>i.has(z));function R(z,Q,se){try{let X=se?Ao.default.parse(z):Co.default.parse(z);/\$|#\{|\\/.test(z)&&(D=!1),X.walkAtRules(ue=>{if(ue.name.toLowerCase()===
"property"&&v.add(ue.params.trim()),m.has(Q)&&se&&ue.parent===X&&ue.name==="use"){let oe=/^(['"])(\.\/[\w/-]+)\1$/.exec(ue.params);if(oe){let re=Mt.default.posix.
join(Mt.default.posix.dirname(Q),oe[2]),de=Mt.default.posix.join(Mt.default.posix.dirname(re),"_"+Mt.default.posix.basename(re)+".scss");i.has(de)&&!i.has(re+".\
scss")&&s.add(de)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(ue.name)&&(D=!1)}),X.walkDecls(ue=>{let oe=ue.prop;if(!oe.startsWith(
"--"))return;let re=ue.parent;if(!m.has(Q)||re?.type!=="rule"||re.parent!==X||re.selector!==":root"){b.add(oe);return}g.has(oe)&&k.add(oe);let de=ue.source.start;
g.set(oe,{value:ue.value.trim(),root:{name:oe,file:Q,line:de.line,column:de.column}})})}catch{D=!1}}for(let[z,Q]of i)R(Q,z,z.endsWith(".scss"));for(let z of u)R(
z,"",!0);let J=z=>{let Q=g.get(z),se=Q?.value;return!Q||!se||k.has(z)||v.has(z)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(se)||/\$|#\{|\\/.test(se)?
{complete:!1,candidates:[]}:{complete:D&&!b.has(z)&&r!=="unknown"&&!r.has(z),candidates:[{value:se,resolve:J,root:Q.root}]}};return{lookup:z=>b.has(z)||r!=="unk\
nown"&&r.has(z)?{complete:!1,candidates:[]}:J(z),partials:s}}var Uo=require("./report.cjs");var Ft=Oe(require("node:path"),1),ge=Oe(sn(),1);var ms=["circle-check","circle-alert","info","search","x","chevron-right","chevron-down","copy","calendar","menu","plus","loader-circle"],Po=[...ms,"folder"],Do="\
icons/lucide.ts";var Ln={basic:["action-control","core","forms","layout","disclosure","step-navigation","page-frame","navigation","feedback","data-table","selection","display","\
file-upload","dialog","dialog-variants","action-tools","navigation-menus","containers","overlays","notices","content","form-controls","date-controls","form-work\
flow","filters","collections","sortable-list","motion","trees","advanced-table","media","boards","file-browser","messaging","feature-models"],specialist:["map",
"chart","gantt","pdf-viewer","spreadsheet","diagram","scheduler","agenda","code-editor","rich-text-editor","markdown-editor","diff-viewer","json-viewer","qr-cod\
e","barcode"],named:{dialog:["Dialog","DialogTemplate","DialogCloseRequest","DialogCloseReason","DialogResult","DialogContext"]}};var No=Ln.named;function Io(f){return["icons.ts","icons/defaults.ts",...Po.map(i=>`icons/${i}.ts`),...Ln.basic.map(i=>i+".ts"),...f.icons?.lucide_interop?[Do]:[],
...Ln.specialist.map(i=>i+".ts"),"index.ts"]}function Vo(f){let{angularOutput:i,config:u,compilerHost:r,compilerOptions:c,resolutionCache:d,checker:m,fileKey:s,within:g,projectPath:k,resolveModule:b,warn:v}=f,
D=Io(u).map(oe=>Ft.default.join(i,oe)),R=new Set(D.map(s)),J=s(Ft.default.join(i,"index.ts")),K=new Map(Object.entries(No).map(([oe,re])=>[s(Ft.default.join(i,oe+
".ts")),new Set(re)]));function z(oe,re){return Q(oe.text,re,oe)}function Q(oe,re,de){return b(oe,re,de)?.resolvedFileName}let se;function X(){if(se)return se;se=
new Map;let oe=new Map;function re(le){let G=s(le),ee=oe.get(G);if(ee)return ee;let me=[];if(oe.set(G,me),!r.fileExists(le))return me;let he=r.readFile(le);if(he===
void 0)return me;let pe=ge.default.createSourceFile(le,he,{languageVersion:ge.default.ScriptTarget.Latest,impliedNodeFormat:ge.default.getImpliedNodeFormatForFile(
le,d.getPackageJsonInfoCache(),r,c)},!0);for(let ye of pe.statements){if(!ge.default.isExportDeclaration(ye)||!ye.moduleSpecifier||!ge.default.isStringLiteralLike(
ye.moduleSpecifier)||ye.exportClause&&!ge.default.isNamedExports(ye.exportClause))continue;let Te=z(ye.moduleSpecifier,pe);!Te||!g(i,Te)||me.push({target:Te,names:ye.
exportClause&&new Map(ye.exportClause.elements.map(ve=>[ve.name.text,(ve.propertyName??ve.name).text]))})}return me}for(let le of D){let me=function(he,pe,ye){let Te=s(
he),ve=G.get(Te);ve||(ve=new Map,G.set(Te,ve)),(pe===ye||!ve.has(pe))&&ve.set(pe,ye)};var de=me;let G=new Map,ee=K.get(s(le));for(let{target:he,names:pe}of re(le))
if(pe){for(let[ye,Te]of pe)if(!(ee&&!ee.has(ye))){me(he,Te,ye);for(let ve of re(he)){let st=ve.names?ve.names.get(Te):Te;st&&me(ve.target,st,ye)}}}se.set(le,G)}
return se}function ue(oe,re,de){let le=m.getSymbolAtLocation(oe),G=[];if(le&&le.flags&ge.default.SymbolFlags.Module)for(let ee of m.getExportsOfModule(le)){if(!re.
includes(ee.name))continue;let me=ee.flags&ge.default.SymbolFlags.Alias?m.getAliasedSymbol(ee):ee,he=me.declarations?.[0]?.getSourceFile().fileName;he&&g(i,he)&&
s(he)!==de&&G.push({imported:ee.name,original:me.name,key:s(he)})}return G}return function(re){function de(G,ee=[],me=!1){let he=b(G.text,re,G);me||f.reviewValueImport(
re,G,he);let pe=he?.resolvedFileName;if(!pe||!g(i,pe))return;let ye=s(pe);if(R.has(ye)){let ve=K.get(ye);if(!ve||ee.length&&ee.every(st=>ve.has(st)))return;v(re,
G,`Only named public exports are supported from ${k(pe)}.`,`Use named imports or re-exports of: ${[...ve].join(", ")}.`);return}let Te="Use a public API where a\
vailable, or request a public export for this dependency.";if(ee.length){let ve=new Map,st=ue(G,ee,ye),wt;for(let[ke,Ue]of X()){let je=s(ke),Ke=K.get(je),Ce=new Map(
Ue.get(ye));for(let{imported:xe,original:V,key:O}of st){let pt=O===je?V:Ue.get(O)?.get(V);pt&&(!Ke||Ke.has(pt))&&!Ce.has(xe)&&Ce.set(xe,pt)}if(!ee.some(xe=>Ce.has(
xe)))continue;let Xe=Ft.default.relative(Ft.default.dirname(re.fileName),ke).split(Ft.default.sep).join("/").replace(/\.ts$/,""),Et=Xe.startsWith("../")?Xe:"./"+
Xe,Ut=(G.text.endsWith(".js")?[Et+".js",Et]:[Et,Et+".js"]).find(xe=>{let V=Q(xe,re,G);return V!==void 0&&s(V)===je});Ut&&(je!==J?ve.set(Ut,Ce):ee.every(xe=>Ce.has(
xe))&&(wt=Ut))}let Fe=[...ve].find(([,ke])=>ee.every(Ue=>ke.has(Ue))),Ne=ee.map(ke=>[...ve].find(([,Ue])=>Ue.has(ke)));if(Fe){let[ke,Ue]=Fe,je=ee.map(Ke=>Ue.get(
Ke)===Ke?Ke:`${Ue.get(Ke)} as ${Ke}`);Te=ee.every(Ke=>Ue.get(Ke)===Ke)?`Import the same names from '${ke}' instead.`:`Use the public exports { ${je.join(", ")} \
} from '${ke}'. Keep your local aliases.`}else Ne.every(ke=>ke!==void 0)?Te="Split the import by feature: "+Ne.map(([ke,Ue],je)=>`${Ue.get(ee[je])} from '${ke}'`).
join(", ")+".":wt&&(Te=`Use '${wt}' only if the app resolves all specialist dependencies. Otherwise request a feature entry.`)}v(re,G,`Import resolves to intern\
al generated file ${k(pe)}.`,Te)}function le(G){if(ge.default.isImportDeclaration(G)&&ge.default.isStringLiteralLike(G.moduleSpecifier)){let ee=G.importClause?.
namedBindings,me=ee&&ge.default.isNamedImports(ee)&&!G.importClause?.name?ee.elements:void 0,he=G.importClause?.isTypeOnly||!!me?.length&&me.every(pe=>pe.isTypeOnly);
de(G.moduleSpecifier,me?.map(pe=>(pe.propertyName??pe.name).text),he)}if(ge.default.isExportDeclaration(G)&&G.moduleSpecifier&&ge.default.isStringLiteralLike(G.
moduleSpecifier)){let ee=G.exportClause,me=ee&&ge.default.isNamedExports(ee)?ee.elements:void 0,he=G.isTypeOnly||!!me?.length&&me.every(pe=>pe.isTypeOnly);de(G.
moduleSpecifier,me?.map(pe=>(pe.propertyName??pe.name).text),he)}if(ge.default.isImportTypeNode(G)&&ge.default.isLiteralTypeNode(G.argument)&&ge.default.isStringLiteralLike(
G.argument.literal)){let ee=G.qualifier;for(;ee&&ge.default.isQualifiedName(ee);)ee=ee.left;de(G.argument.literal,ee?[ee.text]:[],!0)}ge.default.isCallExpression(
G)&&G.expression.kind===ge.default.SyntaxKind.ImportKeyword&&G.arguments[0]&&ge.default.isStringLiteralLike(G.arguments[0])&&de(G.arguments[0]),ge.default.isImportEqualsDeclaration(
G)&&ge.default.isExternalModuleReference(G.moduleReference)&&G.moduleReference.expression&&ge.default.isStringLiteralLike(G.moduleReference.expression)&&de(G.moduleReference.
expression,[],G.isTypeOnly),ge.default.forEachChild(G,le)}le(re)}}var ie=Oe(sn(),1);function Ro(f,i,u){if(!u||!ie.default.isForStatement(f)||i.statements.at(-2)!==f||!ie.default.isThrowStatement(i.statements.at(-1)))return;let r=X=>{
for(;ie.default.isParenthesizedExpression(X)||ie.default.isAsExpression(X)||ie.default.isTypeAssertionExpression(X)||ie.default.isNonNullExpression(X)||ie.default.
isSatisfiesExpression(X);)X=X.expression;return X},c=(X,ue)=>u.getSymbolAtLocation(X)===u.getSymbolAtLocation(ue)&&!!u.getSymbolAtLocation(X),d=f.initializer,m=f.
condition,s=f.incrementor;if(!d||!ie.default.isVariableDeclarationList(d)||!(d.flags&ie.default.NodeFlags.Let)||d.declarations.length!==1)return;let g=d.declarations[0];
if(!ie.default.isIdentifier(g.name)||!g.initializer||!ie.default.isNumericLiteral(g.initializer)||Number(g.initializer.text)!==0||!m||!ie.default.isBinaryExpression(
m)||m.operatorToken.kind!==ie.default.SyntaxKind.LessThanToken||!ie.default.isIdentifier(m.left)||!c(m.left,g.name))return;let k=r(m.right);if(!ie.default.isPropertyAccessExpression(
k)||k.name.text!=="length"||!ie.default.isIdentifier(k.expression)||!s||!(ie.default.isPostfixUnaryExpression(s)||ie.default.isPrefixUnaryExpression(s))||s.operator!==
ie.default.SyntaxKind.PlusPlusToken||!ie.default.isIdentifier(s.operand)||!c(s.operand,g.name)||!ie.default.isBlock(f.statement)||f.statement.statements.length!==
2)return;let[b,v]=f.statement.statements;if(!b||!ie.default.isVariableStatement(b)||!(b.declarationList.flags&ie.default.NodeFlags.Const)||b.declarationList.declarations.
length!==1)return;let D=b.declarationList.declarations[0];if(!ie.default.isIdentifier(D.name)||!D.initializer)return;let R=r(D.initializer);if(!ie.default.isElementAccessExpression(
R)||!ie.default.isIdentifier(R.expression)||!c(R.expression,k.expression)||!ie.default.isIdentifier(R.argumentExpression)||!c(R.argumentExpression,g.name)||!v||
!ie.default.isIfStatement(v)||v.elseStatement)return;let J=r(v.expression);if(!ie.default.isBinaryExpression(J)||J.operatorToken.kind!==ie.default.SyntaxKind.EqualsEqualsEqualsToken||
!ie.default.isIdentifier(J.left)||!ie.default.isIdentifier(J.right))return;let K=c(J.left,D.name)?J.right:c(J.right,D.name)?J.left:void 0;if(!K||c(K,D.name)||c(
K,g.name))return;let z=u.getSymbolAtLocation(K)?.valueDeclaration;if(!z||!(ie.default.isParameter(z)||ie.default.isVariableDeclaration(z)))return;let Q=v.thenStatement;
if(ie.default.isBlock(Q)){if(Q.statements.length!==1)return;Q=Q.statements[0]}if(!ie.default.isReturnStatement(Q)||!Q.expression)return;let se=r(Q.expression);if(!(!ie.default.
isIdentifier(se)||!c(se,D.name)))return{collection:k.expression,input:K}}var Le=require("./application.cjs");var Mo={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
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
eAreNoAvailableSteps":{},"uiFoundation.yearPicker.formattedYear":{year:["number"]}};var In=require("./i18n.cjs");function ys(f){function i(r,c,d){return r instanceof te.TmplAstElement&&r.name===c&&!r.inputs.length&&!r.outputs.length&&!r.references.
length&&r.attributes.length===Object.keys(d).length&&Object.entries(d).every(([m,s])=>r.attributes.some(g=>g.name===m&&g.value===s))}if(!i(f,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||f.children.length!==
1)return!1;let u=f.children[0];return i(u,":svg:path",{d:"m6 9 6 6 6-6"})&&!u.children.length}var Ot=new Set(["node_modules",".git",".agents","dist","build","co\
verage","artifacts"]),Fs=new Set([".ts",".html",".css",".scss"]),Ee=Symbol("unknown"),Y=(f,i)=>i===f||!B.default.relative(f,i).startsWith(".."+B.default.sep)&&B.default.
relative(f,i)!==".."&&!B.default.isAbsolute(B.default.relative(f,i)),jt=(f,i)=>B.default.relative(f,i).split(B.default.sep).join("/");function Ye(f,i,u,r,c,d){let m=f.
text.slice(0,Math.max(0,f.offset)),s=m.split(`
`).length,g=m.length-m.lastIndexOf(`
`);return{file:f.file,line:s,column:g,rule:i,severity:u,message:r,suggestion:c,source:d??f.text.slice(f.offset).split(`
`)[0]??""}}var xt=new WeakSet,Ko=new WeakMap,di=new WeakMap;function zo(f){if(!f.dynamic&&f.values.length===1)return f.values[0];let i=f.dynamic?[...f.values,Ee]:
f.values;return i.length?(xt.add(i),Ko.set(i,f),i):Ee}function Bt(f){return f===Ee?{values:[],dynamic:!0}:Array.isArray(f)&&xt.has(f)?Ko.get(f)??{values:De(f).filter(
i=>i!==Ee),dynamic:f.includes(Ee)}:{values:[f],dynamic:!1}}function it(f){return f===Ee?!0:Array.isArray(f)&&xt.has(f)?f.some(it):!!f}var Ge=f=>({values:f.flatMap(
i=>i.values),dynamic:f.some(i=>i.dynamic),fragments:f.some(i=>i.fragments),completeValues:f.flatMap(Je)});function De(f){return f.flatMap(i=>Array.isArray(i)&&xt.
has(i)?De(i):[i])}function Je(f){return De(f.fragments?f.completeValues??[]:f.values)}function Pn(f,i,u){let r=De(f.values).filter(g=>g!==Ee),c=g=>u==="&&"?!!g:
u==="||"?!g:g==null,d=r.filter(g=>!c(g)),m=f.dynamic||r.some(c),s=Ge([{...f,values:d,completeValues:Je(f).filter(g=>!c(g))},...m?[i()]:[]]);return{...s,dynamic:f.
dynamic||s.dynamic}}function pi(f,i,u){let r=De(f.values).filter(d=>d!==Ee);return Ge([...f.dynamic||r.some(d=>!!d)?[i()]:[],...f.dynamic||r.some(d=>!d)?[u()]:[]])}
function ot(f){return f==null||["string","number","boolean"].includes(typeof f)}function fi(f,i){let u=[],r=!1;for(let m of De(f.values))for(let s of De(i.values)){
if(!ot(m)||!ot(s)){r=!0;continue}let g=typeof m=="string"||typeof s=="string"?String(m)+String(s):Number(m)+Number(s);typeof g=="number"&&!Number.isFinite(g)?r=
!0:u.push(g)}let c=f.dynamic||i.dynamic||r||!u.length||u.length>128,d=[];for(let m of Je(f))for(let s of Je(i))if(ot(m)&&ot(s)){let g=typeof m=="string"||typeof s==
"string"?String(m)+String(s):Number(m)+Number(s);(typeof g!="number"||Number.isFinite(g))&&d.push(g)}return c&&u.push(...f.values,...i.values),{values:u.slice(0,
128),dynamic:c,fragments:c,completeValues:d.slice(0,128)}}function Oo(f){return e.default.isBinaryExpression(f)&&f.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&
f.operatorToken.kind<=e.default.SyntaxKind.LastAssignment}function bs(f){return(e.default.isPrefixUnaryExpression(f)||e.default.isPostfixUnaryExpression(f))&&(f.
operator===e.default.SyntaxKind.PlusPlusToken||f.operator===e.default.SyntaxKind.MinusMinusToken)}function ce(f){if(f&&(e.default.isIdentifier(f)||e.default.isStringLiteralLike(
f)||e.default.isNumericLiteral(f)))return f.text}function _e(f,i,u=new Set){if(u.has(f))return;if(u=new Set(u).add(f),e.default.isStringLiteralLike(f)||e.default.
isNumericLiteral(f))return f.text;if(e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f)||e.default.isNonNullExpression(f)||e.default.isSatisfiesExpression(
f))return _e(f.expression,i,u);if(e.default.isBinaryExpression(f)&&f.operatorToken.kind===e.default.SyntaxKind.PlusToken){let d=_e(f.left,i,u),m=_e(f.right,i,u);
return d!==void 0&&m!==void 0?d+m:void 0}let r=i?.getSymbolAtLocation(f);r&&r.flags&e.default.SymbolFlags.Alias&&(r=i?.getAliasedSymbol(r));let c=r?.valueDeclaration;
return c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer?_e(c.initializer,
i,u):void 0}function fe(f,i){if(e.default.isPropertyAccessExpression(f))return{receiver:f.expression,name:f.name.text};if(e.default.isElementAccessExpression(f))
return{receiver:f.expression,name:f.argumentExpression?_e(f.argumentExpression,i):void 0}}function St(f){return e.default.canHaveDecorators(f)?e.default.getDecorators(
f)??[]:[]}function qo(f,i){for(let u of i.statements){if(!e.default.isImportDeclaration(u)||!e.default.isStringLiteral(u.moduleSpecifier))continue;let r=u.importClause?.
namedBindings;if(r&&e.default.isNamedImports(r)&&e.default.isIdentifier(f)){let c=r.elements.find(d=>d.name.text===f.text);if(c)return{module:u.moduleSpecifier.
text,export:c.propertyName?.text??c.name.text}}if(r&&e.default.isNamespaceImport(r)&&e.default.isPropertyAccessExpression(f)&&e.default.isIdentifier(f.expression)&&
r.name.text===f.expression.text)return{module:u.moduleSpecifier.text,export:f.name.text}}}function We(f,i,u){let r=qo(f,i),c=r?.module==="@angular/core"?r.export:
void 0;if(c&&u){let d=e.default.isPropertyAccessExpression(f)?f.expression:f;u.getSymbolAtLocation(d)?.declarations?.some(s=>e.default.isImportSpecifier(s)||e.default.
isNamespaceImport(s)||e.default.isImportClause(s))||(c=void 0)}if(!c&&u){let d=u.getSymbolAtLocation(e.default.isPropertyAccessExpression(f)?f.name:f),m=new Set;
for(;d&&!m.has(d)&&m.size<32;){if(m.add(d),d.declarations?.some(s=>s.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){c=
d.name;break}for(let s of d.declarations??[]){let g=e.default.isImportSpecifier(s)?s.parent.parent.parent:e.default.isExportSpecifier(s)?s.parent.parent:void 0;
g&&(e.default.isImportDeclaration(g)||e.default.isExportDeclaration(g))&&g.moduleSpecifier&&e.default.isStringLiteral(g.moduleSpecifier)&&g.moduleSpecifier.text===
"@angular/core"&&(e.default.isImportSpecifier(s)||e.default.isExportSpecifier(s))&&(c=s.propertyName?.text??s.name.text)}if(c||!(d.flags&e.default.SymbolFlags.Alias))
break;d=u.getImmediateAliasedSymbol(d)}}return c}function $o(f,i,u){let r=We(f,i,u);if(r==="Component")return"component";if(r==="Directive")return"directive"}var jo=new WeakMap,
Bo=new Map([[te.ASTWithSource,"ASTWithSource"],[te.LiteralPrimitive,"LiteralPrimitive"],[te.LiteralArray,"LiteralArray"],[te.LiteralMap,"LiteralMap"],[te.Conditional,
"Conditional"],[te.Binary,"Binary"],[te.PropertyRead,"PropertyRead"],[te.Call,"Call"],[te.Interpolation,"Interpolation"],[te.PrefixNot,"PrefixNot"]]);function Wt(f){
let i=jo.get(f);if(i)return i;i=[];function u(r){e.default.isClassDeclaration(r)&&i.push(r),e.default.forEachChild(r,u)}return u(f),jo.set(f,i),i}function ut(f,i){
for(let u of St(f)){if(!e.default.isCallExpression(u.expression))continue;let r=$o(u.expression.expression,f.getSourceFile(),i);if(r&&u.expression.arguments[0])
return{kind:r,expression:u.expression.arguments[0]}}}var Nn=class f{constructor(i,u=[],r=new Map,c=new Map,d=[],m=new Map){this.checker=i;this.libraries=u;this.
bindings=r;this.ranges=c;this.sources=d;this.builtinIntegrity=m}checker;libraries;bindings;ranges;sources;builtinIntegrity;referenceCache=new WeakMap;referenceState={
indexed:new Set,bySymbol:new Map};computedOwnerEscapeCache=new WeakMap;ownerExposure={indexed:!1,owners:new Set};methodReplacementState={indexed:!1,writes:[],byMethod:new WeakMap};symbol(i){
return e.default.isIdentifier(i)&&e.default.isShorthandPropertyAssignment(i.parent)&&i.parent.name===i?this.checker?.getShorthandAssignmentValueSymbol(i.parent):
this.checker?.getSymbolAtLocation(e.default.isPropertyAccessExpression(i)?i.name:i)}computedValue(i,u=new Set){if(!i||!e.default.isCallExpression(i)||We(i.expression,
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
k=8;for(;e.default.isIdentifier(g)&&k-- >0;){let b=this.symbol(g)?.valueDeclaration;if(!b||!e.default.isVariableDeclaration(b)||!b.initializer)break;g=this.unwrapped(
b.initializer)}this.unknownIntrinsicMember(g,i==="Array"?"Array":"RegExp")&&(r=!1)}}if(i==="Array"){let s=fe(d,this.checker),g=s?.name;if(g&&["includes","map","\
filter","some","every","find"].includes(g)&&this.written(this.accessUse(d))&&!this.ownInstanceFieldWrite(d)&&(r=!1),this.unknownIntrinsicMember(d,"Array")&&(r=!1),
g&&["constructor","__proto__","prototype"].includes(g)&&!(g==="prototype"&&s&&this.standard(s.receiver,"Object"))&&(r=!1),s&&this.standard(s.receiver,"Object")&&
(g===void 0||["getPrototypeOf","setPrototypeOf"].includes(g))&&(r=!1),g&&["getPrototypeOf","setPrototypeOf"].includes(g)&&(r=!1),e.default.isIdentifier(d)&&d.text===
"Object"&&this.standard(d,"Object")&&this.accessUse(d)===d&&(r=!1),e.default.isBindingElement(d)){let k=d.propertyName?e.default.isComputedPropertyName(d.propertyName)?
_e(d.propertyName.expression,this.checker):ce(d.propertyName):ce(d.name);(k===void 0?d.propertyName&&e.default.isComputedPropertyName(d.propertyName):["construc\
tor","prototype","__proto__"].includes(k))&&(r=!1)}if(e.default.isIdentifier(d)&&d.text==="Reflect"&&this.standard(d,"Reflect")&&(r=!1),e.default.isCallExpression(
d)){let k=fe(d.expression,this.checker);if(k?.name==="defineProperty"&&this.standard(k.receiver,"Object")&&d.arguments[1]){let b=_e(d.arguments[1],this.checker);
(b===void 0||["includes","map","filter","some","every","find"].includes(b))&&(r=!1)}}}if(e.default.isIdentifier(d)&&d.text===i&&this.standard(d,i)){let s=this.accessUse(
d),g=!!this.checker&&!!(this.checker.getTypeAtLocation(s).flags&(e.default.TypeFlags.NumberLike|e.default.TypeFlags.StringLike|e.default.TypeFlags.BooleanLike)),
k=e.default.isCallExpression(s.parent)&&s.parent.expression===s||e.default.isNewExpression(s.parent)&&s.parent.expression===s,b=e.default.isPropertyAccessExpression(
s)&&s.expression===d&&!!this.checker?.getTypeAtLocation(s).getCallSignatures().length,v=s.parent,D=i==="Number"&&s===d&&e.default.isCallExpression(v)&&v.arguments.
includes(s)&&e.default.isPropertyAccessExpression(v.expression)&&["map","filter","some","every","find"].includes(v.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(v.expression.expression))&&!!this.symbol(v.expression)?.declarations?.some(R=>this.libraries.some(J=>Y(J,R.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(s)||!g&&!k&&!b&&!D)&&(r=!1)}e.default.forEachChild(d,c)};for(let d of this.sources)c(d);return this.builtinIntegrity.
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
min(D.max??1/0,m)),this.ranges.set(v,D),D.integer&&Number.isSafeInteger(D.min)&&Number.isSafeInteger(D.max)&&D.max-D.min<128){let R=Array.from({length:Math.max(
0,D.max-D.min+1)},(K,z)=>D.min+z),J=this.bindings.get(v);this.bindings.set(v,{values:J&&!J.dynamic?J.values.filter(K=>R.includes(K)):R,dynamic:!1})}}}if(!u||!e.default.
isCallExpression(i))return;let g,k;if(e.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Array")&&i.arguments.
length===1){let b=this.evaluate(i.expression.expression,r);!b.dynamic&&b.values.every(v=>Array.isArray(v)&&!xt.has(v)&&v.every(D=>typeof D=="string"||typeof D==
"number"))&&(g=i.arguments[0],k={values:b.values.flatMap(v=>v),dynamic:!1})}else if(this.hasOwnCall(i)){let b=this.evaluate(i.arguments[0],r),v=this.unwrapped(i.
arguments[1]),D=e.default.isIdentifier(v)?this.symbol(v)?.valueDeclaration:void 0,R=this.evaluate(v,r);(D&&this.ranges.get(D)?.string||!R.dynamic&&R.values.length>
0&&R.values.every(K=>typeof K=="string"))&&!b.dynamic&&b.values.every(K=>!!K&&typeof K=="object"&&!Array.isArray(K))&&(g=i.arguments[1],k={values:b.values.flatMap(
K=>Object.keys(K)),dynamic:!1})}if(g&&k){g=this.unwrapped(g);let b=e.default.isIdentifier(g)?this.symbol(g)?.valueDeclaration:void 0;if(b&&(e.default.isParameter(
b)||e.default.isVariableDeclaration(b))&&!this.references(b).some(v=>this.written(this.accessUse(v)))){let v=this.bindings.get(b);this.bindings.set(b,v&&!v.dynamic?
{values:v.values.filter(D=>k.values.includes(D)),dynamic:!1}:k)}}}blockValue(i,u){let r=[],c=256,d=(s,g)=>{let k=g;for(let b of s){let v=[];for(let D of k){if(--c<
0){r.push({values:[],dynamic:!0});continue}let R=D.evaluator,J=Ro(b,i,this.checker);if(J){let K=R.evaluate(J.collection,u),z=K.values.filter(oe=>Array.isArray(oe)&&
!xt.has(oe)),Q=z.flat().filter(ot),se=!K.dynamic&&z.length===K.values.length&&z.length>0&&z.every(oe=>oe.length<=32&&oe.every(ot)),X=R.evaluate(J.input,u),ue=X.
dynamic?Q:Q.filter(oe=>De(X.values).some(re=>oe===re));r.push({values:ue,dynamic:!se||D.uncertain}),v.push({...D,uncertain:D.uncertain||!se});continue}if(e.default.
isReturnStatement(b)){let K=b.expression?R.evaluate(b.expression,u):{values:[void 0],dynamic:!1};r.push({...K,dynamic:K.dynamic||D.uncertain})}else if(!e.default.
isThrowStatement(b))if(e.default.isBlock(b))v.push(...d(b.statements,[D]));else if(e.default.isIfStatement(b)){let K=R.evaluate(b.expression,u),z=De(K.values).filter(
Q=>Q!==Ee);for(let Q of[!0,!1]){if(!K.dynamic&&!z.some(ue=>!!ue===Q))continue;let se={evaluator:R.fork(),uncertain:D.uncertain};se.evaluator.refine(b.expression,
Q,u);let X=Q?b.thenStatement:b.elseStatement;v.push(...X?d(e.default.isBlock(X)?X.statements:[X],[se]):[se])}}else if(e.default.isVariableStatement(b)&&b.declarationList.
flags&e.default.NodeFlags.Const&&b.declarationList.declarations.every(K=>e.default.isIdentifier(K.name))){for(let K of b.declarationList.declarations)R.bindings.
set(K,R.declarationValue(K,u));v.push(D)}else{let K=z=>{e.default.isFunctionLike(z)||e.default.isClassDeclaration(z)||e.default.isClassExpression(z)||(e.default.
isReturnStatement(z)&&z.expression&&r.push({...R.evaluate(z.expression,u),dynamic:!0}),e.default.forEachChild(z,K))};K(b);for(let[z,Q]of R.bindings)R.bindings.set(
z,{...Q,dynamic:!0});v.push({evaluator:R,uncertain:!0})}}k=v}return k},m=d(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return m.length&&r.push({values:[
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
let c=ce(u.name),d=this.checker.getTypeAtLocation(i);return!c||d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)||d.getConstructSignatures().length?
!1:this.checker.getPropertyOfType(d,c)?.valueDeclaration===u}methodReplacementCallable(i,u=new Set){if(i=this.unwrapped(i),u.has(i)||u.size>8)return;if(u=new Set(
u).add(i),e.default.isArrowFunction(i)||e.default.isFunctionExpression(i))return i;if(!e.default.isIdentifier(i))return;let r=this.symbol(i);r&&r.flags&e.default.
SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let c=r?.valueDeclaration;if(!(!c||c.getSourceFile().isDeclarationFile||this.references(c).some(d=>this.
written(d)))){if(e.default.isFunctionDeclaration(c))return c.body?c:void 0;if(e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&
c.parent.flags&e.default.NodeFlags.Const&&c.initializer){let d=m=>{for(let s=m.parent;s;s=s.parent){if(e.default.isPropertyDeclaration(s)&&!s.modifiers?.some(g=>g.
kind===e.default.SyntaxKind.StaticKeyword))return s;if(e.default.isFunctionLike(s)){if((e.default.isArrowFunction(s)||e.default.isFunctionExpression(s))&&e.default.
isExternalModule(s.getSourceFile())&&!s.asteriskToken&&!s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)){let g=s;for(;(e.default.isParenthesizedExpression(
g.parent)||e.default.isAsExpression(g.parent)||e.default.isTypeAssertionExpression(g.parent)||e.default.isNonNullExpression(g.parent)||e.default.isSatisfiesExpression(
g.parent))&&g.parent.expression===g;)g=g.parent;let k=e.default.isCallExpression(g.parent)&&g.parent.expression===g,b=!1;if(k&&e.default.isFunctionExpression(s)&&
!s.name){let v=D=>{e.default.isIdentifier(D)&&D.text==="arguments"&&(b=!0),b||e.default.forEachChild(D,v)};v(s)}if(k&&(!e.default.isFunctionExpression(s)||!s.name&&
!b))continue}return s}if(e.default.isSourceFile(s))return s}return m.getSourceFile()};return c.getSourceFile()===i.getSourceFile()&&i.getStart()<c.getEnd()&&d(c)===
d(i)?void 0:this.methodReplacementCallable(c.initializer,u)}}}methodReplacements(i){let u=this.methodReplacementState,r=u.byMethod.get(i);if(r)return r;if(!u.indexed){
u.indexed=!0;let m=s=>{if(!e.default.isTypeNode(s)){if(e.default.isBinaryExpression(s)&&s.operatorToken.kind===e.default.SyntaxKind.EqualsToken){let g=fe(this.unwrapped(
s.left),this.checker);g&&u.writes.push({...g,value:s.right})}if(e.default.isCallExpression(s)&&s.arguments.length===2){let g=fe(this.unwrapped(s.expression),this.
checker),k=this.unwrapped(s.arguments[1]);if(g?.name==="assign"&&this.standard(this.unwrapped(g.receiver),"Object")&&this.builtinIntact("Object")&&e.default.isObjectLiteralExpression(
k)&&k.properties.every(b=>(e.default.isPropertyAssignment(b)||e.default.isShorthandPropertyAssignment(b))&&ce(b.name)!==void 0)){let b=new Map;for(let v of k.properties)
e.default.isPropertyAssignment(v)&&ce(v.name)!=="__proto__"?b.set(ce(v.name),v.initializer):e.default.isShorthandPropertyAssignment(v)&&b.set(v.name.text,v.name);
for(let[v,D]of b)u.writes.push({receiver:s.arguments[0],name:v,value:D})}}e.default.forEachChild(s,m)}};for(let s of this.sources.length?this.sources:[i.getSourceFile()])
m(s)}let c=[],d=ce(i.name);for(let m of u.writes){if(!d||m.name!==d||!this.methodReplacementReceiver(m.receiver,i))continue;let s=this.methodReplacementCallable(
m.value);!s?.body||s.asteriskToken||s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||s.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||
g.initializer)||c.push(s)}return u.byMethod.set(i,c),c}methodValue(i,u,r=new Set){if(!i.body||r.has(i)||r.size>40||!e.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(k=>k.kind===e.default.SyntaxKind.ProtectedKeyword||k.kind===e.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(k=>k.kind===e.default.SyntaxKind.AsyncKeyword||
k.kind===e.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(k=>!e.default.isIdentifier(k.name)||k.dotDotDotToken||k.initializer))return{values:[],
dynamic:!0};let c=this.methodReplacements(i),d=c.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(k=>this.written(this.accessUse(k))),m=this.
fork();for(let[k,b]of this.runtimeParameters(i).entries())m.bindings.set(b,this.argumentValue(b,u[k]??{values:[],dynamic:!0}));let s=new Set(r).add(i),g=Ge([m.blockValue(
i.body,s),...c.map(k=>{if(!k.body)return{values:[],dynamic:!0};let b=this.fork();for(let[D,R]of this.runtimeParameters(k).entries())b.bindings.set(R,this.argumentValue(
R,u[D]??{values:[],dynamic:!0}));let v=new Set(s).add(k);return e.default.isBlock(k.body)?b.blockValue(k.body,v):b.evaluate(k.body,v)})]);return d?{...g,dynamic:!0,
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
if(St(i).some(s=>We(e.default.isCallExpression(s.expression)?s.expression.expression:s.expression,i.getSourceFile(),this.checker)==="Input"))return!0;if(!e.default.
isClassDeclaration(i.parent))return!1;let u=ut(i.parent,this.checker),r=u&&et(u.expression,this)?.get("inputs");if(!r)return!1;let c=this.evaluate(r),d=ce(i.name),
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
this.references(i).some(c=>this.written(this.accessUse(c))))return;let u=i.initializer;if(!u||!e.default.isCallExpression(u)||We(u.expression,u.getSourceFile(),
this.checker)!=="computed")return;let r=u.arguments[0];return r&&e.default.isArrowFunction(r)&&!r.parameters.length?r.body:void 0}computedMemberValue(i,u=new Set){
let r=this.closedComputedBody(i);return r?{...e.default.isBlock(r)?this.blockValue(r,u):this.evaluate(r,u),classDomain:r}:{values:[],dynamic:!0}}computedCallBody(i){
let u=this.symbol(i.expression)?.valueDeclaration;return u&&e.default.isPropertyDeclaration(u)?this.closedComputedBody(u):void 0}trustedInputRead(i){if(!e.default.
isCallExpression(i)||i.arguments.length||!e.default.isPropertyAccessExpression(i.expression)||i.expression.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;
let u=this.symbol(i.expression)?.valueDeclaration;if(!u||!e.default.isPropertyDeclaration(u)||!u.modifiers?.some(c=>c.kind===e.default.SyntaxKind.ReadonlyKeyword)||
u.modifiers.some(c=>c.kind===e.default.SyntaxKind.StaticKeyword)||!e.default.isClassDeclaration(u.parent)||this.computedOwnerEscaped(u.parent)||this.references(
u).some(c=>this.written(this.accessUse(c))))return!1;let r=u.initializer;return!!r&&e.default.isCallExpression(r)&&We(r.expression,r.getSourceFile(),this.checker)===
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
forEachChild(b,g)},k=b=>{if(e.default.isTypeNode(b)){g(b);return}if((e.default.isIdentifier(b)&&!(e.default.isPropertyAccessExpression(b.parent)&&b.parent.name===
b)||e.default.isPropertyAccessExpression(b))&&!e.default.isImportSpecifier(b.parent)&&!e.default.isImportClause(b.parent)&&!e.default.isExportSpecifier(b.parent)&&
!e.default.isExportAssignment(b.parent)){let v=this.symbol(b);v&&v.flags&e.default.SymbolFlags.Alias&&(v=this.checker?.getAliasedSymbol(v));let D=v?.valueDeclaration;
D&&e.default.isClassDeclaration(D)&&b!==D.name&&d(v)}e.default.isNewExpression(b)&&(d(this.symbol(this.unwrapped(b.expression))),s(this.checker?.getTypeAtLocation(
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
i)&&!i.modifiers?.some(D=>D.kind===e.default.SyntaxKind.PrivateKeyword))&&(c=!0);let g=e.default.isShorthandPropertyAssignment(s)||e.default.isPropertyAssignment(
s)?s.parent:void 0,k=g&&e.default.isObjectLiteralExpression(g)&&e.default.isCallExpression(g.parent)&&$o(g.parent.expression,g.getSourceFile(),this.checker),b=e.default.
isCallExpression(s)&&this.hasOwnCall(s)&&s.arguments[0]===m,v=e.default.isSpreadAssignment(s)&&r.values.every(D=>!!D&&typeof D=="object"&&!Array.isArray(D)&&Object.
values(D).every(R=>R===null||typeof R!="object"));!k&&!v&&!b&&this.objectReferenceUnsafe(m,r)&&(c=!0)}}return{...Ge([r,...d]),dynamic:c||r.dynamic||d.some(m=>m.
dynamic)}}parameterValues(i,u){let r=i.parent,c=e.default.isArrowFunction(r)&&e.default.isVariableDeclaration(r.parent)&&e.default.isVariableDeclarationList(r.parent.
parent)&&r.parent.parent.flags&e.default.NodeFlags.Const?r.parent:e.default.isMethodDeclaration(r)&&r.modifiers?.some(b=>b.kind===e.default.SyntaxKind.PrivateKeyword)?
r:void 0;if(!c||this.exported(c)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let d=this.references(c),m=r.parameters.indexOf(i);if(!d.length)return{
values:[],dynamic:!0};let s=d.map(b=>e.default.isCallExpression(b.parent)&&b.parent.expression===b&&b.parent.arguments[m]?this.evaluate(b.parent.arguments[m],u):
{values:[],dynamic:!0}),g=Ge(s),k=this.references(i).some(b=>this.written(this.accessUse(b))||g.values.some(v=>!!v&&typeof v=="object")&&this.objectReferenceUnsafe(
b,g));return{...g,dynamic:g.dynamic||k}}mapKeys(i,u){let r=this.symbol(i)?.valueDeclaration;if(!r||!(e.default.isVariableDeclaration(r)||e.default.isPropertyDeclaration(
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
i)||e.default.isSatisfiesExpression(i))return d(i.expression);if(e.default.isConditionalExpression(i))return pi(d(i.condition),()=>d(i.whenTrue),()=>d(i.whenFalse));
if(e.default.isPrefixUnaryExpression(i)){let m=d(i.operand);return i.operator===e.default.SyntaxKind.ExclamationToken?{values:De(m.values).filter(s=>s!==Ee).map(
s=>!s),dynamic:m.dynamic}:[e.default.SyntaxKind.PlusToken,e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.TildeToken].includes(i.operator)?{values:m.values.
filter(s=>typeof s=="number").map(s=>i.operator===e.default.SyntaxKind.MinusToken?-s:i.operator===e.default.SyntaxKind.TildeToken?~s:s),dynamic:m.dynamic||!m.values.
every(s=>typeof s=="number")}:{values:[],dynamic:!0}}if(e.default.isBinaryExpression(i)){let m=d(i.left);if(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken)
return Pn(m,()=>d(i.right),"||");if(i.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken)return Pn(m,()=>d(i.right),"??");if(i.operatorToken.kind===
e.default.SyntaxKind.AmpersandAmpersandToken)return Pn(m,()=>d(i.right),"&&");let s=d(i.right);if([e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.AsteriskToken,
e.default.SyntaxKind.SlashToken,e.default.SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let g=[],k=!1;for(let b of De(m.values))for(let v of De(s.values)){
if(!ot(b)||!ot(v)){k=!0;continue}let D=Number(b),R=Number(v),J=i.operatorToken.kind===e.default.SyntaxKind.MinusToken?D-R:i.operatorToken.kind===e.default.SyntaxKind.
AsteriskToken?D*R:i.operatorToken.kind===e.default.SyntaxKind.SlashToken?D/R:D%R;Number.isFinite(J)?g.push(J):k=!0}return{values:g.slice(0,128),dynamic:m.dynamic||
s.dynamic||k||!g.length||g.length>128}}if(i.operatorToken.kind===e.default.SyntaxKind.PlusToken)return fi(m,s)}if(e.default.isTemplateExpression(i)){let m={values:[
i.head.text],dynamic:!1};for(let s of i.templateSpans){let g=d(s.expression),k=[],b=!1;for(let D of m.values)for(let R of De(g.values))ot(R)?k.push(`${String(D)}${String(
R)}${s.literal.text}`):b=!0;g.dynamic&&k.push(...m.values,s.literal.text);let v=[];for(let D of Je(m))for(let R of Je(g))ot(R)&&v.push(`${String(D)}${String(R)}${s.
literal.text}`);m={values:k.slice(0,128),dynamic:m.dynamic||g.dynamic||b||k.length>128,fragments:m.dynamic||g.dynamic||b,completeValues:v.slice(0,128)}}return m}
if(e.default.isArrayLiteralExpression(i)){let m=i.elements.map(g=>e.default.isSpreadElement(g)?d(g.expression):d(g)),s=m.flatMap(g=>g.values);return di.set(s,Ge(
m)),{values:[s],dynamic:m.some(g=>g.dynamic),fragments:m.some(g=>g.fragments)}}if(e.default.isObjectLiteralExpression(i)){let m={},s=!1,g=!1;for(let k of i.properties){
if(e.default.isSpreadAssignment(k)){let D=d(k.expression);s||=D.dynamic,g||=!!D.fragments;for(let R of D.values)R&&typeof R=="object"&&!Array.isArray(R)&&Object.
assign(m,R);continue}let b=ce(k.name);if(!b){s=!0;continue}let v=e.default.isPropertyAssignment(k)?d(k.initializer):e.default.isShorthandPropertyAssignment(k)?d(
k.name):{values:[],dynamic:!0};m[b]=zo(v),s||=v.dynamic,g||=!!v.fragments}return{values:[m],dynamic:s,fragments:g}}if(e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.expression.kind===e.default.SyntaxKind.ThisKeyword&&i.arguments.length===0){let m=this.symbol(i.expression)?.valueDeclaration;if(m&&
e.default.isPropertyDeclaration(m)&&m.modifiers?.some(s=>s.kind===e.default.SyntaxKind.ReadonlyKeyword)){let s=i.parent;for(;s&&!e.default.isClassDeclaration(s);)
s=s.parent;if(s===m.parent)return this.computedMemberValue(m,u)}}if(e.default.isCallExpression(i)){let m=this.functionValue(i,u);if(m)return m}if(e.default.isElementAccessExpression(
i)){let m=d(i.expression),s=d(i.argumentExpression),g=[];for(let k of m.values)for(let b of s.values)k&&typeof k=="object"&&(typeof b=="string"||typeof b=="numb\
er")&&g.push(Object.hasOwn(k,b)?k[String(b)]:Ee);return{values:De(g).filter(k=>k!==Ee),dynamic:m.dynamic||s.dynamic||!g.length||g.includes(Ee)}}if(e.default.isPropertyAccessExpression(
i)){let m=d(i.expression),s=[];for(let g of m.values)g&&typeof g=="object"&&!Array.isArray(g)&&g[i.name.text]!==void 0&&s.push(g[i.name.text]);if(s.length)return{
values:s,dynamic:m.dynamic||s.includes(Ee)}}if(e.default.isIdentifier(i)||e.default.isPropertyAccessExpression(i)){let m=this.symbol(i);if(m&&m.flags&e.default.
SymbolFlags.Alias)try{m=this.checker.getAliasedSymbol(m)}catch{return{values:[],dynamic:!0}}let s=m?.valueDeclaration??m?.declarations?.[0];if(s&&this.bindings.
has(s)){let g=this.bindings.get(s),k=this.references(s).flatMap(b=>e.default.isBinaryExpression(b.parent)&&b.parent.left===b&&b.parent.operatorToken.kind===e.default.
SyntaxKind.EqualsToken?[d(b.parent.right)]:[]);return k.length?{...Ge([g,...k]),dynamic:!0}:g}if(s&&e.default.isParameter(s))return this.parameterValues(s,u);if(s&&
e.default.isBindingElement(s)&&e.default.isArrayBindingPattern(s.parent)&&s.parent.elements[0]===s&&e.default.isVariableDeclaration(s.parent.parent)){let g=s.parent.
parent.parent;if(e.default.isVariableDeclarationList(g)&&e.default.isForOfStatement(g.parent))return this.mapKeys(g.parent.expression,u)}if(s&&e.default.isVariableDeclaration(
s)&&!s.initializer&&e.default.isVariableDeclarationList(s.parent)&&e.default.isForOfStatement(s.parent.parent)){let g=d(s.parent.parent.expression);return{values:g.
values.flatMap(k=>Array.isArray(k)?k:[]),dynamic:!(s.parent.flags&e.default.NodeFlags.Const)||g.dynamic||g.values.some(k=>!Array.isArray(k))}}if(s&&(e.default.isVariableDeclaration(
s)||e.default.isPropertyDeclaration(s)||e.default.isPropertyAssignment(s)))return this.declarationValue(s,u);if(!this.checker&&e.default.isIdentifier(i)){for(let g of i.
getSourceFile().statements)if(e.default.isVariableStatement(g)){for(let k of g.declarationList.declarations)if(e.default.isIdentifier(k.name)&&k.name.text===i.text)
return d(k.initializer)}}}return{values:[],dynamic:!0}}};function Dn(f){for(;e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f);)f=f.expression;
return f}function et(f,i,u=new Set){if(f=Dn(f),u.has(f)||u.size>40)return;if(u=new Set(u).add(f),!e.default.isObjectLiteralExpression(f)){let c=i.checker?.getSymbolAtLocation(
f);c?.flags&&c.flags&e.default.SymbolFlags.Alias&&(c=i.checker?.getAliasedSymbol(c));let d=c?.valueDeclaration;return d&&e.default.isVariableDeclaration(d)&&d.initializer&&
d.initializer!==f?et(d.initializer,i,u):void 0}let r=new Map;for(let c of f.properties)if(e.default.isPropertyAssignment(c)){let d=ce(c.name);d&&r.set(d,c.initializer)}else
e.default.isShorthandPropertyAssignment(c)&&r.set(c.name.text,c.name);return r}function Se(f){return f.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
Se({values:i,dynamic:!1}):[])}var Wo=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function vs(f){let i=[],u=new Nn;for(let[r,c]of f){if(!r.endsWith(".ts"))continue;let d=e.default.createSourceFile(r,c,e.default.ScriptTarget.Latest,!0);for(let m of Wt(
d)){let s=ut(m);if(!s)continue;let g=et(s.expression,u),k=Se(u.evaluate(g?.get("selector")))[0];k&&i.push({file:r,name:m.name?.text??"(anonymous)",selector:k,kind:s.
kind})}}return i.sort((r,c)=>r.file.localeCompare(c.file)||r.name.localeCompare(c.name))}async function Ss(f){let i=f.policy.checks;if(!i)return{status:"not_con\
figured",valid:!f.requireSourceChecks&&f.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let u=B.default.resolve(f.root),r=B.default.resolve(
u,f.config.output),c=new Map,d=[],m=[],s=0,g=new Set,k=t=>{let n=JSON.stringify([t.file,t.line,t.column,t.rule,t.source,t.message,t.severity]);g.has(n)||(g.add(
n),d.push(t))},b=new Map,v={policy:f.policy,emit:k,recordProperty(t,n){let a=b.get(t)??new Set;a.add(n),b.set(t,a)},checked:()=>{s++},utilities:await Eo()},D=(t,n,a=0)=>({
file:jt(u,t),text:n,offset:a}),R=(t,n,a,o="",p=0,l="error",F)=>k(Ye(D(t,o,p),n,l,a,l==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",F));async function J(t){if(!Y(u,t)){R(t,"source-error","Source path escapes the project root.");return}let n=B.default.
relative(u,t).split(B.default.sep),a=u;try{for(let o of n)if(a=B.default.join(a,o),(await bt.default.lstat(a)).isSymbolicLink()){R(t,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await bt.default.stat(t)).isFile()){R(t,"source-error","Expected a source file.");return}return await bt.default.
readFile(t,"utf8")}catch(o){R(t,"source-error",`Cannot read source: ${o.message}`);return}}let K=[];for(let t of i.i18n?.dictionaries??[]){let n=B.default.resolve(
u,t.file),a=await J(n);if(a!==void 0)try{K.push((0,In.readMessageDictionary)(a,t.complete))}catch(o){R(n,"source-error",`Cannot use message dictionary: ${o.message}`,
a)}}let z=i.i18n?(0,In.createMessageChecks)(i.i18n,K,{messages:new Map(Object.entries(Mo)),complete:!0}):void 0,Q=(t,n,a,o,p)=>(l,F,h,S,T,y,E=[],w={start:T,end:y})=>{
s++;let N=a.slice(w.start,w.end).trim(),C=(0,Le.withBaselineSubject)(Ye(D(t,n,o(T)),l,F,h,S,N),"i18n",h,N);k(p?(0,Le.withBaselineContext)(C,...p,...E):C)},se=[],
X=B.default.join(u,"angular.json"),ue,oe=!1;try{await bt.default.lstat(X),oe=!0}catch(t){t.code!=="ENOENT"&&R(X,"source-error",`Cannot inspect Angular workspace\
: ${t.message}`)}if(oe){let t=await J(X);if(t!==void 0)try{let n=(0,Le.workspaceSourceRoots)(X,t);n.length===1&&(ue=n[0].styles);for(let{name:a,sourceRoot:o}of n){
let p=B.default.resolve(u,o),l=!Y(r,p)&&!B.default.relative(u,p).split(B.default.sep).some(h=>Ot.has(h));if(l&&i.source_roots.some(h=>Y(B.default.resolve(u,h),p)))
continue;let F=i.excluded_projects?.find(h=>h.name===a);if(F)se.push({name:a,source_root:o,reason:F.reason});else{let h=l&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";k(Ye(D(X,t),"uncovered-project","warning",`Angular proj\
ect ${a} is outside the inspected source roots: ${o}.`,`${h} For an intentional exclusion, record ${JSON.stringify(a)} with a reason in checks.excluded_projects\
.`,a))}}}catch(n){R(X,"parse-error",n.message,t)}}async function re(t){if(!Y(u,t))return R(t,"source-error","Source root escapes the project root."),0;if(Y(r,t)||
B.default.relative(u,t).split(B.default.sep).some(n=>Ot.has(n)))return 0;try{let n=await bt.default.lstat(t);if(n.isSymbolicLink())return R(t,"source-error","Sy\
mlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let p of(await bt.default.readdir(t)).sort())o+=await re(B.default.join(t,p));return o}
if(!n.isFile()||!Fs.has(B.default.extname(t)))return 0;let a=await J(t);return a===void 0?0:(c.set(t,a),1)}catch(n){return R(t,"source-error",`Cannot enumerate \
source: ${n.message}`),0}}for(let t of i.source_roots){let n=B.default.resolve(u,t);await re(n)||R(n,"source-error","Configured source root contains no inspecta\
ble source files.")}let de=[],le=[];function G(t){let n=u;for(let a of B.default.relative(u,t).split(B.default.sep)){n=B.default.join(n,a);try{if(Me.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let ee=i.local_component_roots===void 0?[u]:[];for(let t of i.local_component_roots??[]){let n=B.default.resolve(
u,t);if(!Y(u,n)||Y(r,n)||G(n)||B.default.relative(u,n).split(B.default.sep).some(a=>Ot.has(a.toLowerCase()))){R(n,"source-error","Local component root must be a\
 project source directory without symlinks.");continue}try{if(Me.default.statSync(n).isDirectory()){ee.push(n);continue}}catch{}R(n,"source-error","Local compon\
ent root is not an accessible source directory.")}function me(t){return/\.d\.(?:ts|mts|cts)$/.test(t)||B.default.basename(t)==="package.json"}function he(t,n=!1){
let a=B.default.resolve(t);if(!n&&(me(a)||/\.(?:js|mjs|cjs)$/.test(a))){let o=[...de,...me(a)?le:[]].find(p=>Y(p,a));if(o)try{return Y(Me.default.realpathSync(o),
Me.default.realpathSync(a))}catch{return!0}}return!(!Y(u,a)||G(a)||!n&&Y(B.default.join(u,"node_modules"),a))}function pe(t,n=!1){let a=B.default.resolve(t);if(!he(
a,n)){R(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=Me.default.readFileSync(
a,"utf8");return!n&&Y(u,a)&&!Y(B.default.join(u,"node_modules"),a)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(a)&&!me(a)&&wt(a,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&R(a,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function ye(t,n=!1){let a=B.default.resolve(t);if(!he(a,n))return(n||Me.default.
existsSync(a))&&R(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return Me.default.statSync(
a).isFile()}catch{return!1}}function Te(t,n=!1){let a=B.default.resolve(t);if(!n&&[...de,...le].some(o=>Y(o,a)))try{return[...de,...le].some(o=>Y(Me.default.realpathSync(
o),Me.default.realpathSync(a)))&&Me.default.statSync(a).isDirectory()}catch{return!1}if(!Y(u,a)||G(a))return!1;try{return Me.default.statSync(a).isDirectory()}catch{
return!1}}let ve={useCaseSensitiveFileNames:e.default.sys.useCaseSensitiveFileNames,readFile:t=>pe(t,!0),fileExists:t=>ye(t,!0),readDirectory:t=>(Te(t,!0)||R(B.default.
resolve(t),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},st=new Set;function wt(t,n){if(st.has(t))return;st.
add(t);let a=e.default.createSourceFile(t,n,e.default.ScriptTarget.Latest,!0),o=l=>{(l.startsWith(".")||B.default.isAbsolute(l))&&!he(B.default.resolve(B.default.
dirname(t),l))&&R(t,"source-error",`Imported application source is outside the project or symlinked: ${l}`)};function p(l){(e.default.isImportDeclaration(l)||e.default.
isExportDeclaration(l))&&l.moduleSpecifier&&e.default.isStringLiteralLike(l.moduleSpecifier)&&o(l.moduleSpecifier.text),e.default.isImportTypeNode(l)&&e.default.
isLiteralTypeNode(l.argument)&&e.default.isStringLiteralLike(l.argument.literal)&&o(l.argument.literal.text),e.default.isCallExpression(l)&&l.expression.kind===
e.default.SyntaxKind.ImportKeyword&&l.arguments[0]&&e.default.isStringLiteralLike(l.arguments[0])&&o(l.arguments[0].text),e.default.forEachChild(l,p)}p(a);for(let l of a.
referencedFiles)o(l.fileName.startsWith(".")?l.fileName:"./"+l.fileName)}for(let[t,n]of c)t.endsWith(".ts")&&wt(t,n);let Fe={target:e.default.ScriptTarget.Latest,
module:e.default.ModuleKind.ESNext,moduleResolution:e.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let t=B.default.
resolve(u,i.tsconfig),n=await J(t);if(n!==void 0){let a=e.default.parseConfigFileTextToJson(t,n);if(a.error)R(t,"parse-error",e.default.flattenDiagnosticMessageText(
a.error.messageText,`
`),n);else{let o=e.default.parseJsonConfigFileContent(a.config,ve,B.default.dirname(t));Fe=o.options;for(let p of o.errors)p.code!==18003&&R(t,"parse-error",e.default.
flattenDiagnosticMessageText(p.messageText,`
`),n)}}}let Ne=e.default.createCompilerHost(Fe),ke=t=>Ne.getCanonicalFileName(B.default.normalize(t)),Ue=new Set([...c.keys()].map(ke)),je=t=>Ue.has(ke(t)),Ke=e.default.
getDefaultLibFilePath(Fe),Ce,Xe=B.default.join(u,"node_modules");try{Me.default.statSync(Xe).isDirectory()&&de.push(Xe,Me.default.realpathSync(Xe))}catch{}if(Me.default.
existsSync(Ke)&&(Ce=B.default.dirname(Ke)),Ce&&Y(u,Ce)&&!Y(Xe,Ce)&&G(Ce)&&(R(Ce,"source-error","Packaged TypeScript library roots cannot traverse a source symli\
nk."),Ce=void 0),Ce){try{le.push(Ce,Me.default.realpathSync(Ce))}catch{}Ne.getDefaultLibFileName=t=>B.default.join(Ce,B.default.basename(e.default.getDefaultLibFilePath(
t))),Ne.getDefaultLibLocation=()=>Ce}else!Fe.noLib&&[...c.keys()].some(t=>t.endsWith(".ts"))&&R([...c.keys()].find(t=>t.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let Et=t=>{let n=B.default.resolve(t);return Y(u,n)&&!Y(Xe,n)&&!G(
n)?!0:[...de,...le].some(a=>Y(a,n))&&(Te(n)||ye(n))},Vn=[...Fe.typeRoots??[],...Fe.rootDirs??[],...Fe.baseUrl?[Fe.baseUrl]:[]],Ut=Fe.baseUrl??(typeof Fe.pathsBasePath==
"string"?Fe.pathsBasePath:i.tsconfig?B.default.dirname(B.default.resolve(u,i.tsconfig)):u);for(let t of Object.values(Fe.paths??{}))for(let n of t)Vn.push(B.default.
resolve(Ut,n.split("*")[0]||"."));for(let t of Vn)Et(t)||R(B.default.resolve(t),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(Ne.readFile=t=>pe(t),Ne.fileExists=t=>ye(t),Ne.directoryExists=t=>Te(t),Ne.realpath=t=>Y(u,t)&&!Y(Xe,t)?t:he(t)?(()=>{
try{return Me.default.realpathSync(t)}catch{return t}})():t,Ne.getDirectories=t=>Te(t)?Me.default.readdirSync(t,{withFileTypes:!0}).filter(n=>Te(B.default.join(
t,n.name))).map(n=>n.name):[],Ne.readDirectory=()=>[],Ne.getCurrentDirectory=()=>u,Ce)for(let t of Fe.lib??[])ye(B.default.join(Ce,t))||R(B.default.join(Ce,t),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let xe=e.default.createProgram([...c.keys()].filter(
t=>t.endsWith(".ts")),Fe,Ne),V=xe.getTypeChecker(),O=new Nn(V,le,void 0,void 0,xe.getSourceFiles().filter(t=>!t.isDeclarationFile&&!Y(Xe,t.fileName))),pt=B.default.
join(r,"angular"),mi=t=>t.text.startsWith(".")&&Y(pt,B.default.resolve(B.default.dirname(t.getSourceFile().fileName),t.text))||(V.getSymbolAtLocation(t)?.declarations?.
some(n=>Y(pt,B.default.resolve(n.getSourceFile().fileName)))??!1),gi=e.default.createModuleResolutionCache(u,Ne.getCanonicalFileName,Fe);function hi(t,n,a){return e.default.
resolveModuleName(t,n.fileName,Fe,Ne,gi,void 0,e.default.getModeForUsageLocation(n,a,Fe)).resolvedModule}let Ho=Vo({angularOutput:pt,config:f.config,compilerHost:Ne,
compilerOptions:Fe,resolutionCache:gi,checker:V,fileKey:ke,within:Y,resolveModule:hi,projectPath:t=>jt(u,t),reviewValueImport(t,n,a){/^(motion|motion-dom|framer-motion|animejs|ola|shifty|tweenjs)(?:\/|$)/.
test(n.text)&&(a&&!a.isExternalLibraryImport||(s++,k(Ye(D(t.fileName,t.text,n.getStart(t)),"unresolved","warning",`Review the direct motion engine reference to \
'${n.text}'. Angular component approvals do not cover this API.`,"Prefer the generated motion entry. Check dependency approval and reduced motion for specialist\
 integrations.",n.getText(t)))))},warn(t,n,a,o){k(Ye(D(t.fileName,t.text,n.getStart(t)),"generated-internal-import","warning",a,o,n.getText(t)))}});for(let t of xe.
getSourceFiles())je(t.fileName)&&Ho(t);function yi(t){let n=O.evaluate(t.right);return[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.
SyntaxKind.AmpersandAmpersandEqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken].includes(t.operatorToken.kind)?n:t.operatorToken.kind===e.default.SyntaxKind.
PlusEqualsToken?fi({values:[],dynamic:!0},n):{values:[],dynamic:!0}}function Fi(t){if(Oo(t)){let n;return{target:t.left,value:()=>n??=yi(t)}}if(bs(t))return{target:t.
operand,value:()=>({values:[],dynamic:!0})}}function bi(t,n){let a=ce(n.name),o=t.arguments.length?O.evaluate(t.arguments[0]):{values:a===void 0?[]:[a],dynamic:a===
void 0},p=De(o.values);return{values:p.filter(l=>typeof l=="string").map(l=>/^attr\.(style|class|id)$/.exec(l)?.[1]??l),dynamic:o.dynamic||p.some(l=>typeof l!="\
string")}}for(let t of xe.getSyntacticDiagnostics())t.file&&je(t.file.fileName)&&R(t.file.fileName,"parse-error",e.default.flattenDiagnosticMessageText(t.messageText,
`
`),t.file.text,t.start??0);let Kt=[],ft=t=>de.some(n=>Y(n,t))||Y(u,t)&&B.default.relative(u,t).split(B.default.sep).includes("node_modules"),vi={...Fe,paths:void 0,
baseUrl:void 0},Go=e.default.createModuleResolutionCache(u,Ne.getCanonicalFileName,vi),Rn=new Map,zt=t=>t&&t.flags&e.default.SymbolFlags.Alias?V.getAliasedSymbol(
t):t;function _o(t,n){let a=Rn.get(t);if(a!==void 0)return a;if(Rn.set(t,!1),t.text.startsWith(".")||B.default.isAbsolute(t.text)||!n.declarations?.some(S=>e.default.
isSourceFile(S)&&ft(S.fileName)))return!1;let o=t.getSourceFile(),p=hi(t.text,o,t);if(!p||!ft(p.resolvedFileName))return!1;let l=Fe.paths||Fe.baseUrl?e.default.
resolveModuleName(t.text,o.fileName,vi,Ne,Go,void 0,xe.getModeForUsageLocation(o,t)).resolvedModule:p,F=l?.packageId?.name,h=!!l?.isExternalLibraryImport&&l.resolvedFileName===
p.resolvedFileName&&!!F&&(t.text===F||t.text.startsWith(F+"/"));return Rn.set(t,h),h}function Tt(t,n,a,o){if(!e.default.isStringLiteralLike(t)||o.has(t))return[];
let p=V.getSymbolAtLocation(t);if(!p||zt(V.getExportsOfModule(p).find(T=>T.name===n))!==a)return[];if(_o(t,p))return[{surface:{specifier:t,module:p},export:n}];
let l=new Set(o).add(t),F=[],h=[],S=!1;for(let T of p.declarations??[])if(e.default.isSourceFile(T))for(let y of T.statements){if(n==="default"&&e.default.isExportAssignment(
y)&&!y.isExportEquals){S=!0,F.push(...xi(Dn(y.expression),a,l));continue}if(!(!e.default.isExportDeclaration(y)||y.isTypeOnly)&&(!y.exportClause&&y.moduleSpecifier&&
n!=="default"&&h.push(y.moduleSpecifier),!(!y.exportClause||!e.default.isNamedExports(y.exportClause))))for(let E of y.exportClause.elements)E.name.text===n&&(S=
!0,!E.isTypeOnly&&(y.moduleSpecifier?F.push(...Tt(y.moduleSpecifier,(E.propertyName??E.name).text,a,l)):F.push(...Si(V.getExportSpecifierLocalTargetSymbol(E),a,
l))))}return S?F:h.flatMap(T=>Tt(T,n,a,l))}function Si(t,n,a){let o=[];for(let p of t?.declarations??[])e.default.isImportSpecifier(p)&&!p.isTypeOnly&&!p.parent.
parent.isTypeOnly?o.push(...Tt(p.parent.parent.parent.moduleSpecifier,(p.propertyName??p.name).text,n,a)):e.default.isImportClause(p)&&!p.isTypeOnly&&o.push(...Tt(
p.parent.moduleSpecifier,"default",n,a));return o}function xi(t,n,a=new Set){let o=e.default.isPropertyAccessExpression(t)?t.expression:e.default.isQualifiedName(
t)?t.left:void 0;if(!o){let h=e.default.isIdentifier(t)?O.symbol(t):V.getSymbolAtLocation(t);return Si(h,n,a)}let p=e.default.isPropertyAccessExpression(t)?t.name.
text:t.right.text,l=V.getSymbolAtLocation(o),F=new Set;for(;l&&!F.has(l);){F.add(l);for(let h of l.declarations??[]){if(e.default.isNamespaceImport(h)&&!h.parent.
isTypeOnly)return Tt(h.parent.parent.moduleSpecifier,p,n,a);if(e.default.isNamespaceExport(h)&&h.parent.moduleSpecifier&&!h.parent.isTypeOnly)return Tt(h.parent.
moduleSpecifier,p,n,a)}l=l.flags&e.default.SymbolFlags.Alias?V.getImmediateAliasedSymbol(l):void 0}return[]}let Yo=t=>i.approved_components.some(n=>n.module===t.
module&&n.export===t.export),rn=new te.DomElementSchemaRegistry;for(let t of xe.getSourceFiles())for(let n of Wt(t)){let a=ut(n,V),o,p=a?.kind;if(a){let E=et(a.
expression,O),w=E?.get("selector");o=Se(O.evaluate(w))[0],a.kind==="component"&&E&&(!w||o==="")&&(o=rn.getDefaultComponentElementName())}if(!o)for(let E of n.members){
if(!e.default.isPropertyDeclaration(E)||!E.type||!e.default.isTypeReferenceNode(E.type))continue;let w=ce(E.name);if(w!=="\u0275cmp"&&w!=="\u0275dir")continue;p=
w==="\u0275cmp"?"component":"directive";let N=E.type.typeArguments?.[1];N&&e.default.isLiteralTypeNode(N)&&e.default.isStringLiteral(N.literal)&&(o=N.literal.text)}
if(!o||!p)continue;let l=Y(r,t.fileName)||f.policy.generated_components.some(E=>E.name===n.name?.text&&E.selector===o&&ke(t.fileName)===ke(B.default.resolve(u,E.
file))),F=ft(t.fileName)&&/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(t.fileName.replaceAll("\\","/")),h=!!a&&!t.isDeclarationFile&&!ft(t.fileName)&&
he(t.fileName)&&!B.default.relative(u,t.fileName).split(B.default.sep).some(E=>Ot.has(E.toLowerCase()))&&ee.some(E=>Y(E,t.fileName)),S=l?"generated":F?"angular":
h?"application":ft(t.fileName)?"external":"unknown",T=je(t.fileName)?"inside":h?"outside":"not-applicable",y=S==="application"&&T==="outside"?i.unchecked_local_components??
"error":S==="generated"||S==="angular"||S==="application"?"allow":"error";Kt.push({file:t.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:p,node:n,ownership:S,
inspection:T,usage:y})}for(let t of f.policy.generated_components)Kt.some(n=>n.ownership==="generated"&&ke(n.file)===ke(B.default.resolve(u,t.file))&&n.selector===
t.selector&&n.name===t.name)||Kt.push({...t,ownership:"generated",inspection:"not-applicable",usage:"allow"});function wi(t){return St(t).some(n=>e.default.isCallExpression(
n.expression)&&We(n.expression.expression,t.getSourceFile(),V)==="Pipe")?!0:t.members.some(n=>{if(!e.default.isPropertyDeclaration(n)||ce(n.name)!=="\u0275pipe"||
!n.type||!e.default.isTypeReferenceNode(n.type))return!1;let a=n.type.typeName;if(e.default.isIdentifier(a))return We(a,t.getSourceFile(),V)==="\u0275\u0275PipeDeclaratio\
n";if(e.default.isQualifiedName(a)&&e.default.isIdentifier(a.left)){for(let o of t.getSourceFile().statements)if(e.default.isImportDeclaration(o)&&e.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&e.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===a.left.text&&a.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let Ei=new Map(Kt.filter(t=>t.node).map(t=>[t.node,t]));
function Mn(t){for(let n of St(t)){let a=n.expression;if(e.default.isCallExpression(a)&&We(a.expression,t.getSourceFile(),V)==="NgModule")return a}}function Ti(t){
if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t)||e.default.isNonNullExpression(t))return t.expression;
if(!e.default.isCallExpression(t)||t.arguments.length!==1||We(t.expression,t.getSourceFile(),V)!=="forwardRef")return;let n=Dn(t.arguments[0]);if(!e.default.isArrowFunction(
n)&&!e.default.isFunctionExpression(n))return;if(!e.default.isBlock(n.body))return n.body;let[a]=n.body.statements;if(n.body.statements.length===1&&e.default.isReturnStatement(
a))return a.expression}function ki(t){if(t){if(e.default.isVariableDeclaration(t))return t.initializer;if(e.default.isExportAssignment(t)&&!t.isExportEquals)return t.
expression}}function at(t,n,a=new Set,o=[],p=!1){if(a.has(t)){p&&(n.incompleteModule=!0);return}let l=new Set(a).add(t);if(e.default.isArrayLiteralExpression(t)||
e.default.isTupleTypeNode(t)){for(let M of t.elements)at(e.default.isSpreadElement(M)?M.expression:M,n,l,o,p);return}let F=Ti(t);if(F){at(F,n,l,o,p);return}if(p&&
e.default.isCallExpression(t)&&e.default.isPropertyAccessExpression(t.expression)){let M=t.expression.expression,I=zt(V.getSymbolAtLocation(M)),q=V.getTypeAtLocation(
t).getProperty("ngModule"),_=q&&V.getTypeOfSymbolAtLocation(q,t).getConstructSignatures();if(I&&_?.length===1&&_[0].getReturnType().getSymbol()===I){at(M,n,l,o,
p);return}}if(t.kind===e.default.SyntaxKind.NeverKeyword)return;let h=e.default.isTypeQueryNode(t)?t.exprName:e.default.isTypeReferenceNode(t)?t.typeName:t,S=zt(
e.default.isIdentifier(h)||e.default.isPropertyAccessExpression(h)?O.symbol(h):V.getSymbolAtLocation(h)),T=S?.valueDeclaration??S?.declarations?.[0],y=ki(T);if(y){
at(y,n,l,o,p);return}if(!S||!T||!e.default.isClassDeclaration(T)){p&&(n.incompleteModule=!0);return}let E=Ei.get(T),w=ft(T.getSourceFile().fileName)?xi(h,S):[];
if(E){let M=n.declarations.get(E)??[];for(let I of w)M.push({module:I.surface.specifier.text,export:I.export});for(let I of o)for(let q of V.getExportsOfModule(
I.module))zt(q)===S&&M.push({module:I.specifier.text,export:q.name});n.declarations.set(E,M);return}let N=[...o,...w.map(M=>M.surface)];for(let M of T.members)if(e.default.
isPropertyDeclaration(M)&&ce(M.name)==="\u0275mod"&&M.type&&e.default.isTypeReferenceNode(M.type)){let I=M.type.typeArguments?.[3];I?at(I,n,l,N,p):p&&(n.incompleteModule=
!0);return}let C=Mn(T);if(C){let M=C.arguments[0];if(!M)return;let I=et(M,O),q=I?.get("exports");q?at(q,n,l,N,!0):I||(n.incompleteModule=!0);return}p&&!wi(T)&&(n.
incompleteModule=!0)}let Ci=()=>({declarations:new Map,incompleteModule:!1}),Ai=new Map;for(let t of xe.getSourceFiles())if(!(t.isDeclarationFile||ft(t.fileName)))
for(let n of Wt(t)){let a=Mn(n)?.arguments[0],o=a&&et(a,O),p=o?.get("declarations");if(!p)continue;let l=Ci();at(p,l,void 0,void 0,!0);let F=[...l.declarations.
keys()],h=o?.get("imports");h&&at(h,l,void 0,void 0,!0);for(let S of F)S.node&&Ai.set(S.node,l)}let Li=new Map;function Pi(t,n){let a=Li.get(t);if(a)return a;let o=n?.
get("imports"),p=Ai.get(t),l=p??Ci();o&&!p&&at(o,l);let F=Ei.get(t);!p&&F?.kind==="component"&&l.declarations.set(F,[]);let h=n?.get("standalone");return!p&&h&&
O.evaluate(h).values.includes(!1)&&(l.incompleteModule=!0),Li.set(t,l),l}let Di=new te.SelectorMatcher,Ni=new Map;for(let t of Kt)try{let n=te.CssSelector.parse(
t.selector);Di.addSelectables(n,t),t.node&&Ni.set(t.node,n)}catch{je(t.file)&&R(t.file,"parse-error",`Invalid Angular selector ${t.selector}.`)}let On="Check th\
e template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function Ii(t,n,a=!1){let o=(0,te.createCssSelectorFromNode)(
t),p=new Set,l=!1;return Di.match(o,(F,h)=>{h.kind==="directive"&&h.ownership==="angular"&&F.element&&F.element===o.element&&n?.declarations.get(h)?.some(S=>/^@angular\/(core|common|forms|router)$/.
test(S.module))&&(l=!0),(n?.declarations.has(h)||!h.node||a&&(h.inspection==="inside"||h.ownership!=="application"))&&p.add(h)}),{matches:p,angularElement:l}}let un=new Set,
Vi=new Set,tt=new Set,ln=new Map,jn=new Map,Bn=new Set,Wn=new Set,Ri=new Map;function Ie(t,n,a,o,p){R(t,"unresolved",o,n,a,"warning",p)}function Ae(t,n,a,o,p="",l=v,F=tt){
let h=new Set,S=new Set(Je(t)),T=!!t.fragments,y={...l,separateLiteralValues:l.separateLiteralValues||!!(t.dynamic&&t.fragments),emit:w=>{let N=w;if(T){let M=/Concrete value (.+?) in /.
exec(w.message)?.[1]??"",I=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(M);(w.rule==="parse-error"||w.rule==="literal-token"&&!I||w.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(w.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(w.source)))&&(N={...w,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+w.message})}if(t.fragments){let M=w.source.slice(
w.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(w.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(M))){let q=a.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(w.source)?.[0]||n,_=N.rule==="literal-token"?/Concrete value (.+?) in /.exec(N.message)?.[1]:void 0,
H=_?`${q}:(dynamic expression; fixed ${_})`:`${q}:(dynamic expression)`;N={...N,source:l===v?`${o.text.slice(o.offset).split(`
`)[0]} :: ${H}`:H}}}let C=`${N.file}:${N.line}:${N.column}:${N.rule}:${N.message}:${N.source}`;t.dynamic&&T&&N.rule==="unresolved"||h.has(C)||(h.add(C),l.emit(N))}};
for(let w of t.values)if(T=!!t.fragments&&!S.has(w),!(w===Ee||w===null||w===void 0||typeof w=="boolean")&&!(T&&typeof w=="string"&&Wo.test(w))){if(Array.isArray(
w)){T=!1,Ae(di.get(w)??{values:w,dynamic:!1,fragments:t.fragments,completeValues:S.has(w)?w:void 0},n,a,o,p,y,F);continue}if(typeof w=="object"){T=!1;for(let[N,
C]of Object.entries(w)){if(n==="class"){it(C)&&(0,be.checkClasses)(N,o,y,F);continue}Ae(Bt(C),"style",N,o,"",y,F)}}else n==="class"?(0,be.checkClasses)(String(w),
o,y,F):n==="css"?(0,be.checkCSS)(String(w),o,y):(0,be.checkStyle)(a.replace(/^--%NS%/,"--"),String(w)+p,o,y)}let E=n==="class"&&t.classDomain&&ko(t.classDomain,
{utilities:l.utilities,resolveComputed:w=>O.computedCallBody(w),isTrustedInputRead:w=>O.trustedInputRead(w),intrinsicRegExpTestIntact:O.classGuardIntact()});t.dynamic&&
!E&&l.emit(Ye(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function ze(t){for(;e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t);)t=t.expression;return t}function Mi(t){let n=V.getNonNullableType(V.getTypeAtLocation(
t));function a(p,l=0){if(l>32)return!1;let F=T=>a(T,l+1);if(p.isUnion())return p.types.every(F);if(p.isIntersection())return p.types.some(F);if(p.flags&e.default.
TypeFlags.TypeParameter){let T=V.getBaseConstraintOfType(p);return!!T&&F(T)}let h=p.getSymbol();return h?.name==="Element"&&h.declarations?.some(T=>{let y=T.getSourceFile().
fileName;return e.default.isInterfaceDeclaration(T)&&B.default.basename(y)==="lib.dom.d.ts"&&le.some(E=>Y(E,y))})?!0:(h&&h.flags&(e.default.SymbolFlags.Class|e.default.
SymbolFlags.Interface)?V.getDeclaredTypeOfSymbol(h):p).getBaseTypes()?.some(F)??!1}let o=V.getPropertyOfType(n,"animate")?.declarations;return!!o?.length&&a(n)&&
o.every(p=>{let l=p.getSourceFile().fileName;return e.default.isMethodSignature(p)&&B.default.basename(l)==="lib.dom.d.ts"&&le.some(F=>Y(F,l))})}function Qo(t,n){
s++;let a=new Map([["duration","animation-duration"],["delay","animation-delay"],["endDelay","animation-delay"],["easing","animation-timing-function"]]),o=!1;function p(L,P){
let j=a.get(L);if(j){o||=P.dynamic;for(let A of Je(P))A==null||L==="duration"&&A==="auto"||(typeof A=="number"&&L!=="easing"?(0,be.checkStyle)(j,A+"ms",n,v):typeof A==
"string"?(0,be.checkStyle)(j,A,n,v):o=!0)}}let l=[...a.keys()],F={values:[],dynamic:!0};function h(L){return new Map(L.map(P=>[P,{definite:!1,value:F}]))}function S(L){
let P=new Map;for(let j of new Set(L.flatMap(A=>[...A.keys()]))){let A=L.flatMap(x=>x.get(j)??[]);A.length&&P.set(j,{definite:A.length===L.length&&A.every(x=>x.
definite),value:Ge(A.map(x=>x.value))})}return P}function T(L,P){for(let[j,A]of P){let x=L.get(j);L.set(j,!x||A.definite?A:{definite:x.definite,value:Ge([x.value,
A.value])})}}function y(L){for(;!e.default.isStatement(L);){if(e.default.isFunctionLike(L)||e.default.isSourceFile(L))return;L=L.parent}return L}function E(L){return e.default.
isBinaryExpression(L)&&(L.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken||L.operatorToken.kind===e.default.SyntaxKind.BarBarToken||L.operatorToken.
kind===e.default.SyntaxKind.AmpersandAmpersandToken)}function w(L,P,j){let A=y(P),x=A&&y(L)?.parent===A.parent&&(e.default.isBlock(A.parent)||e.default.isSourceFile(
A.parent))?A.parent:void 0,U=new Map,ae=new Set;function Pe(Re,on){return ae.size>=128||ae.has(Re)||O.exported(Re)?!1:(ae.add(Re),O.references(Re).every(Vt=>{let we=O.
accessUse(Vt);for(;!fe(ze(we),V)&&(e.default.isConditionalExpression(we.parent)&&we.parent.condition!==we||E(we.parent));)we=O.accessUse(we.parent);let ht=y(we),
wn=!!A&&!!x&&ht?.parent===x;if(wn&&ht.pos>=A.end)return!0;let En=ze(we);if(O.written(we)){let yt=we.parent,si=fe(En,V),ai=j?En===Vt?"value":void 0:si&&ze(si.receiver)===
Vt?si.name:void 0;if(!on||!wn||!e.default.isExpressionStatement(ht)||!e.default.isBinaryExpression(yt)||yt.operatorToken.kind!==e.default.SyntaxKind.EqualsToken||
ze(ht.expression)!==yt||ai===void 0)return!1;if(ht===A)return yt.right.pos<=P.pos&&P.end<=yt.right.end;let fo=U.get(ai);return(!fo||fo.pos<yt.right.pos)&&U.set(
ai,yt.right),!0}if(j)return!0;if(e.default.isPropertyAccessExpression(En)||e.default.isElementAccessExpression(En))return!(e.default.isCallExpression(we.parent)&&
we.parent.expression===we);let nt=we.parent;if(e.default.isSpreadAssignment(nt))return!0;if(e.default.isVariableDeclaration(nt)&&e.default.isIdentifier(nt.name)&&
nt.initializer===we&&e.default.isVariableDeclarationList(nt.parent)&&nt.parent.flags&e.default.NodeFlags.Const)return Pe(nt,on&&ze(we)===Vt);if(!e.default.isCallExpression(
nt)||nt.arguments[1]!==we)return!1;let po=fe(ze(nt.expression),V);return po?.name==="animate"&&Mi(po.receiver)}))}if(!Pe(L,!0))return;let He=L.initializer&&ze(L.
initializer);if(!(!j&&U.size&&(!He||!e.default.isObjectLiteralExpression(He)||He.properties.some(Re=>e.default.isGetAccessorDeclaration(Re)||e.default.isSetAccessorDeclaration(
Re)))))return U}let N=128,C=new Map,M=new Set,I=new Set;function q(L){M.has(L)&&I.add(L),M.add(L)}function _(L){let P=Z(L);return P.dynamic&&q(L),P}function H(L){
let P=O.symbol(L);P&&P.flags&e.default.SymbolFlags.Alias&&(P=V.getAliasedSymbol(P));let j=P?.valueDeclaration;return j&&e.default.isVariableDeclaration(j)&&e.default.
isVariableDeclarationList(j.parent)?j:void 0}function Z(L){return--N<0?F:O.evaluate(L,new Set,P=>{if(e.default.isConditionalExpression(P))return pi(_(P.condition),
()=>Z(P.whenTrue),()=>Z(P.whenFalse));if(e.default.isIdentifier(P)){let x=H(P)??O.symbol(P)?.valueDeclaration;if(!x)return P.text==="undefined"?void 0:F;if(C.has(
x))return Bt(C.get(x));let U=F;if(e.default.isVariableDeclaration(x))if(x.parent.flags&e.default.NodeFlags.Const)U=Z(x.initializer);else{let ae=w(x,P,!0);ae&&(U=
Z(ae.get("value")??x.initializer))}return(U.dynamic||U.values.length>1)&&V.getTypeAtLocation(P).flags&e.default.TypeFlags.BooleanLike&&q(x),U}if(e.default.isArrayLiteralExpression(
P)||e.default.isObjectLiteralExpression(P)||e.default.isCallExpression(P))return F;let j=fe(P,V);if(!j)return;if(j.name===void 0)return F;let A=$(j.receiver,!0,
P,[j.name]).get(j.name);return A?A.definite?A.value:Ge([A.value,Bt(void 0)]):Bt(void 0)})}function $(L,P=!1,j=L,A=l){if(--N<0)return h(A);if(L=ze(L),e.default.isIdentifier(
L)){let x=H(L);if(x?.initializer&&!(V.getTypeAtLocation(L).flags&e.default.TypeFlags.NumberLike)){if(!(x.parent.flags&e.default.NodeFlags.Const))return h(A);let U=ze(
x.initializer);if(e.default.isIdentifier(U))return $(U,P,j,A);let ae=w(x,j,!1);if(!ae)return h(A);let Pe=$(U,P,j,A);for(let[He,Re]of ae)A.includes(He)&&Pe.set(He,
{definite:!0,value:Z(Re)});return Pe}}if(e.default.isConditionalExpression(L)||E(L)&&L.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken){let[x,
U,ae]=e.default.isConditionalExpression(L)?[L.condition,L.whenTrue,L.whenFalse]:[L.left,L.right,void 0],Pe=_(x),He=De(Pe.values),Re=[];return(Pe.dynamic||He.some(
Boolean))&&Re.push($(U,P,j,A)),(Pe.dynamic||He.some(on=>!on))&&Re.push(ae?$(ae,P,j,A):new Map),S(Re)}if(E(L)){let x=ze(L.left),U=e.default.isIdentifier(x)?H(x):
void 0,ae=U?.initializer&&U.parent.flags&e.default.NodeFlags.Const?ze(U.initializer):x;if(e.default.isObjectLiteralExpression(ae))return $(x,P,j,A)}if(e.default.
isObjectLiteralExpression(L)){let x=new Map;for(let U of L.properties){if(e.default.isSpreadAssignment(U)){T(x,$(U.expression,!0,U.expression,A));continue}let ae=e.default.
isComputedPropertyName(U.name)?_e(U.name.expression,V):ce(U.name);ae===void 0?T(x,h(A)):A.includes(ae)&&x.set(ae,{definite:!0,value:Z(e.default.isPropertyAssignment(
U)?U.initializer:e.default.isShorthandPropertyAssignment(U)?U.name:void 0)})}return x}return P?h(A):new Map([["duration",{definite:!0,value:Z(L)}]])}function W(){
N=128,M.clear(),I.clear();let L=$(t);if(N<0)return h(l);if(!I.size)return L;let P=[...I].find(x=>(e.default.isVariableDeclaration(x)||e.default.isParameter(x))&&
!O.references(x).some(U=>O.written(O.accessUse(U))));if(!P||C.size>=4)return h(l);C.set(P,!0);let j=W();C.set(P,!1);let A=W();return C.delete(P),S([j,A])}for(let[
L,P]of W())p(L,P.value);o&&k(Ye(n,"unresolved","warning","Cannot fully resolve Element.animate timing. Known literal branches were inspected.","Check the timing\
 against the active motion tokens and the reduced-motion preference."))}function Qe(t,n,a=0){if(!t||a>40)return{values:[],dynamic:!0};let o=p=>Qe(p,n,a+1);switch(Bo.
get(t.constructor)){case"ASTWithSource":return o(t.ast);case"PrefixNot":{let p=o(t.expression);return{values:De(p.values).filter(l=>l!==Ee).map(l=>!l),dynamic:p.
dynamic}}case"LiteralPrimitive":return{values:[t.value],dynamic:!1};case"LiteralArray":{let p=t.expressions.map(o),l=p.flatMap(F=>F.values);return di.set(l,Ge(p)),
{values:[l],dynamic:p.some(F=>F.dynamic),fragments:p.some(F=>F.fragments)}}case"LiteralMap":{let p={},l=!1,F=!1;return t.keys.forEach((h,S)=>{let T=o(t.values[S]);
p[h.key]=zo(T),l||=T.dynamic,F||=!!T.fragments}),{values:[p],dynamic:l,fragments:F}}case"Conditional":return pi(o(t.condition),()=>o(t.trueExp),()=>o(t.falseExp));case"\
Call":{let p=t.receiver;if(p instanceof te.PropertyRead&&(p.receiver instanceof te.ImplicitReceiver||p.receiver instanceof te.ThisReceiver)){let l=n.get(p.name);
if(l&&e.default.isPropertyDeclaration(l.parent)&&!t.args.length)return O.computedMemberValue(l.parent);if(l&&e.default.isMethodDeclaration(l.parent))return O.methodValue(
l.parent,t.args.map(o))}return{values:[],dynamic:!0}}case"Binary":{let p=o(t.left);if(["||","??","&&"].includes(t.operation))return Pn(p,()=>o(t.right),t.operation);
let l=o(t.right);return t.operation==="+"?fi(p,l):{values:[],dynamic:!0}}case"PropertyRead":if((t.receiver instanceof te.ImplicitReceiver||t.receiver instanceof
te.ThisReceiver)&&n.has(t.name)){let p=n.get(t.name);return e.default.isPropertyDeclaration(p.parent)?O.declarationValue(p.parent):O.evaluate(p)}return{values:[],
dynamic:!0};case"Interpolation":{let p=t.expressions.map(o);return{values:[...t.strings.filter(l=>l.trim()),...p.flatMap(l=>l.values)],dynamic:!0,fragments:!0}}default:
return{values:[],dynamic:!0}}}function qt(t,n,a=new Set){if(a.has(t))return;if(a.add(t),e.default.isStringLiteralLike(t))return t.text===n?t:void 0;if(e.default.
isArrayLiteralExpression(t))for(let l of t.elements){let F=qt(e.default.isSpreadElement(l)?l.expression:l,n,a);if(F)return F}if(e.default.isParenthesizedExpression(
t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return qt(t.expression,n,a);let o=O.symbol(t);o&&o.flags&e.default.SymbolFlags.Alias&&(o=V.getAliasedSymbol(
o));let p=o?.valueDeclaration;if(p&&e.default.isVariableDeclaration(p)&&p.initializer)return qt(p.initializer,n,a)}function Oi(t){let n=t.getText().slice(1,-1),
a=[],o=0;for(;o<n.length;){let l=o;if(n[o]!=="\\"){a.push(l),o+=n[o]==="\r"&&n[o+1]===`
`?2:1;continue}o++;let F=n[o++];if(F===`
`||F==="\r"){F==="\r"&&n[o]===`
`&&o++;continue}if(F==="x")o+=2;else if(F==="u")if(n[o]==="{"){let h=n.indexOf("}",o),S=Number.parseInt(n.slice(o+1,h),16);o=h<0?n.length:h+1,S>65535&&a.push(l)}else
o+=4;a.push(l)}let p=t.getStart()+1;return l=>p+(a[l]??n.length)}function mt(t,n=new Set){if(n.has(t))return[];if(n=new Set(n).add(t),e.default.isArrayLiteralExpression(
t))return t.elements.flatMap(l=>mt(e.default.isSpreadElement(l)?l.expression:l,n));if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.
isSatisfiesExpression(t))return mt(t.expression,n);let a=O.symbol(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=V.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer)return mt(o.initializer,n);if(e.default.isBinaryExpression(t)&&t.operatorToken.kind===e.default.SyntaxKind.
PlusToken){let l=[...mt(t.left,n),...mt(t.right,n)];if(l.length&&l.every(F=>{if(F.fragments)return!1;try{return vt.default.parse(F.value),!0}catch{return!1}}))return l}
let p=O.evaluate(t);return Se(p).map(l=>({value:l,expression:t,fragments:p.fragments}))}let ji=new Set,Un=new Map;async function Kn(t){if(je(t))return!0;if(Un.has(
t))return Un.get(t);let a=await J(t)!==void 0;return Un.set(t,a),a&&un.add(t),a}function Zo(t,n){let a=t.node;if(!a)return t.kind==="component";let o=ut(a,V),p=o?
et(o.expression,O)?.get("inputs"):void 0;if(p&&Se(O.evaluate(p)).some(l=>l.split(":").at(-1)?.trim()===n))return!0;for(let l of a.members){if(e.default.isPropertyDeclaration(
l)&&["\u0275cmp","\u0275dir"].includes(ce(l.name)??"")&&l.type&&e.default.isTypeReferenceNode(l.type)){let F=l.type.typeArguments?.[3];if(F&&e.default.isTypeLiteralNode(
F)){for(let h of F.members)if(e.default.isPropertySignature(h)&&h.type&&(e.default.isLiteralTypeNode(h.type)&&e.default.isStringLiteral(h.type.literal)&&h.type.
literal.text===n||e.default.isTypeLiteralNode(h.type)&&h.type.members.some(S=>e.default.isPropertySignature(S)&&ce(S.name)==="alias"&&S.type&&e.default.isLiteralTypeNode(
S.type)&&e.default.isStringLiteral(S.type.literal)&&S.type.literal.text===n)))return!0}}for(let F of St(l)){let h=e.default.isCallExpression(F.expression)?F.expression:
void 0;if(We(h?.expression??F.expression,a.getSourceFile(),V)!=="Input")continue;if(((h?O.evaluate(h.arguments[0]).values:[]).flatMap(y=>typeof y=="string"?[y]:
y&&typeof y=="object"&&!Array.isArray(y)&&typeof y.alias=="string"?[y.alias]:[])[0]??ce(l.name))===n)return!0}if(e.default.isPropertyDeclaration(l)&&l.initializer&&
e.default.isCallExpression(l.initializer)){let F=l.initializer.expression;if(We(F,a.getSourceFile(),V)==="input"||e.default.isPropertyAccessExpression(F)&&F.name.
text==="required"&&We(F.expression,a.getSourceFile(),V)==="input"){let S=l.initializer.arguments.at(-1);if(((S?O.evaluate(S).values.flatMap(y=>y&&typeof y=="obj\
ect"&&!Array.isArray(y)&&typeof y.alias=="string"?[y.alias]:[]):[])[0]??ce(l.name))===n)return!0}}}return!1}let Bi=new Map;function cn(t,n,a,o,p=new Map,l,F,h=tt,S,T=!1){
let y=(0,te.parseTemplate)(a,jt(u,t),{preserveWhitespaces:!1});if(s++,y.errors?.length){for(let C of y.errors)R(t,"parse-error",C.msg,n,F?F(C.span.start.offset):
o+C.span.start.offset);return}z?.template(y.nodes,Q(t,n,a,F??(C=>o+C),["Angular message"]),p,(C,M)=>(0,Le.templateOpeningContext)(a.slice(C,M)),V,mi);let E=S?Bi.
get(S)??new Set:new Set;S&&Bi.set(S,E);let w=new Set;function N(C,M){if(!C||typeof C!="object"||w.has(C))return;w.add(C);let I=C.startSourceSpan,q=I?[...M,a.slice(
I.start.offset,I.end.offset)]:M,_=H=>{let Z=H.rule==="unapproved-component"?(0,Le.withBaselineSubject)(H,"Angular declaration",H.message):H;v.emit(Z.severity===
"error"?(0,Le.withBaselineContext)(Z,"Template",...q.map(Le.templateOpeningContext)):Z)};if((C.name||C.tagName)&&C.attributes&&C.inputs){let H=C.name??"ng-templ\
ate",Z=C.name||C.tagName==="ng-template"?C.attributes:[],$=C.name||C.tagName==="ng-template"?C.inputs:[],W=x=>{let U=x.sourceSpan?.start?.offset??C.sourceSpan?.
start?.offset??0;return D(t,n,F?F(U):o+U)},L=a.slice(C.startSourceSpan?.start?.offset??C.sourceSpan.start.offset,C.startSourceSpan?.end?.offset??C.sourceSpan.end.
offset),P={...v,emit:x=>_({...x,source:`${L} :: ${x.source}`})};for(let x of Z)x.name==="stroke-width"&&ys(C)||(x.name==="class"&&(0,be.checkClasses)(x.value,W(
x),P,h),x.name==="style"&&(0,be.checkCSS)(x.value,W(x),P),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(x.name)||
["width","height"].includes(x.name)&&rn.hasElement(H,[]))&&(0,be.checkStyle)(x.name,x.value,W(x),P));let{matches:j,angularElement:A}=T?{matches:new Set,angularElement:!1}:
Ii(C,l,!S);if(!T){for(let x of j){s++;let U=L;if(x.ownership==="application"&&x.inspection==="outside"){if(E.has(x))continue;E.add(x);let ae=jt(u,x.file),Pe=x.usage===
"warning"?"warning":"error";_({...Ye(W(C),"unchecked-local-component",Pe,`Angular ${x.kind} ${x.name} in ${ae} matches ${x.selector}. Its declaration is outside\
 checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(ae)} or its directory to checks.source_roots to inspect the component body.`,U),component:{
name:x.name,declaration:ae,selector:x.selector,ownership:"application",inspection:"outside",usage:Pe}})}else if(x.usage==="error"){let ae=l?.declarations.get(x)??
[];if(x.ownership==="external"&&ae.some(Yo))continue;let Pe=ae[0];_(Ye(W(C),"unapproved-component","error",`Unapproved Angular ${x.kind} ${x.name} (${Pe?.module??
"unknown module"}:${Pe?.export??x.name}) matches ${x.selector}.`,x.ownership==="external"&&Pe?"Approve the exported identity and module with a reason, or use a \
generated/local component.":On,a.slice(C.sourceSpan.start.offset,C.sourceSpan.end.offset)))}}!rn.hasElement(H,[])&&!["ng-template","ng-content"].includes(H)&&!A&&
![...j].some(x=>x.kind==="component")&&_(Ye(W(C),"unapproved-component","error",`Unknown custom element ${H}; its Angular identity cannot be approved.`,On,a.slice(
C.sourceSpan.start.offset,C.sourceSpan.end.offset)))}for(let x of $)if(x.type===3)Ae(Qe(x.value,p),"style",x.name,W(x),x.unit??"",P,h);else if(x.type===2){let U=Qe(
x.value,p);(U.dynamic||U.values.some(it))&&Ae({values:[x.name],dynamic:!1},"class","",W(x),"",P,h)}else x.name==="class"||x.name==="ngClass"?Ae(Qe(x.value,p),"c\
lass","",W(x),"",P,h):x.name==="style"||x.name==="ngStyle"?Ae(Qe(x.value,p),x.name==="ngStyle"?"style":"css","",W(x),"",P,h):(["width","height"].includes(x.name)&&
rn.hasElement(H,[])&&(x.type===1||x.type===0&&![...j].some(U=>U.kind==="component"||Zo(U,x.name)))||x.type===1&&["fill","stroke","opacity","font-size","stroke-w\
idth"].includes(x.name))&&Ae(Qe(x.value,p),"style",x.name,W(x),"",P,h)}for(let H of["children","branches","cases","nodes"])if(Array.isArray(C[H]))for(let Z of C[H])
N(Z,q);for(let H of["empty","placeholder","loading","error"])C[H]&&N(C[H],q)}for(let C of y.nodes)N(C,[])}async function zn(t,n){let a=B.default.resolve(B.default.
dirname(t),n);if(Y(r,a)||B.default.relative(u,a).split(B.default.sep).some(p=>Ot.has(p))){R(t,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await J(a);if(o!==void 0)return un.add(a),{file:a,text:o}}function qn(t,n=new Set){if(!t)return"scoped";if(n.has(t))return"unknown";if(n=
new Set(n).add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return qn(t.expression,n);if(e.default.
isPropertyAccessExpression(t)&&We(t.expression,t.getSourceFile(),V)==="ViewEncapsulation"){if(t.name.text==="None")return"global";if(t.name.text==="Emulated")return"\
scoped";if(t.name.text==="ShadowDom")return"shadow"}if(e.default.isNumericLiteral(t))return t.text==="2"?"global":t.text==="3"?"shadow":t.text==="0"?"scoped":"u\
nknown";if(e.default.isIdentifier(t)){let a=V.getSymbolAtLocation(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=V.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer&&e.default.isVariableDeclarationList(o.parent)&&o.parent.flags&e.default.NodeFlags.Const)return qn(o.initializer,
n)}return"unknown"}function $n(t){let n=new Set;for(;!n.has(t);){if(n.add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t)){t=t.expression;continue}let a=e.default.isIdentifier(t)&&O.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&a.initializer){t=a.initializer;continue}break}return t}function Ve(t){let n=V.getTypeAtLocation(t);if((n.isUnion()?n.types:
[n]).some(l=>["setProperty","cssText"].some(F=>V.getPropertyOfType(l,F)?.declarations?.some(h=>{let S=h.getSourceFile().fileName;return B.default.basename(S)===
"lib.dom.d.ts"&&le.some(T=>Y(T,S))}))))return!0;let o=$n(t);if(o!==t)return Ve(o);let p=fe(t,V);return p?.name==="style"&&qe(p.receiver)}function qe(t){let n=V.
getTypeAtLocation(t);if((n.isUnion()?n.types:[n]).some(p=>V.getPropertyOfType(p,"setAttribute")?.declarations?.some(l=>{let F=l.getSourceFile().fileName;return B.default.
basename(F)==="lib.dom.d.ts"&&le.some(h=>Y(h,F))})))return!0;let o=$n(t);return o!==t&&qe(o)}function rt(t){let n=V.getTypeAtLocation(t);if(n.getSymbol()?.declarations?.
some(p=>p.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(V.typeToString(n)))return!0;let o=V.getSymbolAtLocation(
e.default.isPropertyAccessExpression(t)?t.name:t)?.valueDeclaration;if(o&&(e.default.isParameter(o)||e.default.isPropertyDeclaration(o))&&o.type&&e.default.isTypeReferenceNode(
o.type)&&e.default.isIdentifier(o.type.typeName)){let p=qo(o.type.typeName,o.getSourceFile());return p?.module==="@angular/core"&&p.export==="Renderer2"}return!1}
function Ze(t,n){let a=V.getTypeAtLocation(t);if((a.isUnion()?a.types:[a]).some(l=>{let F=l.getSymbol();return!!F&&(!n||n.includes(F.name))&&!!F.declarations?.some(
h=>B.default.basename(h.getSourceFile().fileName)==="lib.dom.d.ts"&&le.some(S=>Y(S,h.getSourceFile().fileName)))}))return!0;let p=$n(t);return p!==t&&Ze(p,n)}function Wi(t){
if(qe(t)||Ze(t,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=V.getTypeAtLocation(
t);return(n.isUnion()?n.types:[n]).some(o=>{let p=o.getSymbol()?.name;return!!p&&p.startsWith("CSS")&&Ze(t)})}function Hn(t,n=new Set){if(n.has(t))return!1;for(n=
new Set(n).add(t);e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isNonNullExpression(t);)t=t.expression;let a=O.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&e.default.isVariableDeclarationList(a.parent)&&a.parent.flags&e.default.NodeFlags.Const&&a.initializer)return Hn(a.initializer,
n);if(!e.default.isCallExpression(t))return!1;let o=fe(t.expression,V);if(!o||!Ze(o.receiver)||!o.name)return!1;let p=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!t.arguments[p]&&_e(t.arguments[p],V)==="style"}function dn(t){let n=O.
symbol(t);return n?.name==="Object"&&!!n.declarations?.some(a=>le.some(o=>Y(o,a.getSourceFile().fileName)))}function $t(t){let n=fe(t.expression,V);if(n?.name!==
"assign"||!dn(n.receiver)||!O.nativeIntact("Object")||t.arguments.length<2||!Ve(t.arguments[0]))return;let a=[];for(let o of t.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(o))return;for(let p of o.properties){if(!e.default.isPropertyAssignment(p))return;let l=e.default.isComputedPropertyName(p.name)?_e(p.
name.expression,V):ce(p.name);if(l===void 0)return;a.push({name:l,value:p.initializer})}}return a}let kt=!1,$e=!1,Gn=new Set,gt=new Map,pn=new Set,Ui=new Map,Ht=new Map,
Ct=new Map,fn=new Map,Gt=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),_t=(t,n)=>{if(!(!t||!n||t.length*
n.length>128))return[...new Map(t.flatMap(a=>n.map(o=>{let p=new Set([...a,...o]);return[[...p].sort().join(" "),p]}))).values()]},mn=t=>{if(t!==Ee){if(typeof t==
"string")return[new Set(t.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(t)){if(xt.has(t)){let n=t.map(mn);return n.every(a=>!!a)?n.flatMap(a=>a):
void 0}return t.reduce((n,a)=>_t(n,mn(a)),[new Set])}return t&&typeof t=="object"?Object.entries(t).reduce((n,[a,o])=>{let p=Bt(o),l=De(p.values),F=[];return(p.
dynamic||l.some(h=>!it(h)))&&F.push(new Set),(p.dynamic||l.some(it))&&F.push(...mn(a)),_t(n,F)},[new Set]):[new Set]}},Yt=(t,n)=>{for(let a of n.selectors)t.selectors.
add(a);for(let a of n.optional)t.optional.add(a);t.classesUnknown||=n.classesUnknown,t.idUnknown||=n.idUnknown,t.classAlternatives=_t(t.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(t.keyAlternatives=[...new Set([...t.keyAlternatives??[],...n.keyAlternatives])])},_n=(t,n,a,o=!1)=>{let p=l=>{t.selectors.add(l),t.optional.
add(l)};if(n.startsWith("class.")){(a.dynamic||a.values.some(it))&&p("."+n.slice(6));let l=[];(a.dynamic||a.values.some(F=>!it(F)))&&l.push(new Set),(a.dynamic||
a.values.some(it))&&l.push(new Set(["."+n.slice(6)])),t.classAlternatives=_t(t.classAlternatives,l)}else if(n==="class"||n==="ngClass"){let l=h=>{if(typeof h=="\
string")for(let S of h.split(/\s+/).filter(Boolean))p("."+S);else if(Array.isArray(h))for(let S of h)l(S);else if(h&&typeof h=="object")for(let[S,T]of Object.entries(
h))it(T)&&l(S)};for(let h of Je(a))l(h);t.classesUnknown||=!!a.fragments||a.dynamic&&!o;let F=Je(a).map(mn);t.classAlternatives=_t(t.classAlternatives,!a.dynamic&&
!a.fragments&&F.every(h=>!!h)?F.flatMap(h=>h):void 0)}else if(n==="id"){for(let l of Je(a))(typeof l=="string"||typeof l=="number")&&String(l)&&p("#"+l);t.idUnknown||=
a.dynamic||!!a.fragments}},gn=new Map,Ki=new Map,lt=t=>{let n=Ki.get(t);return n||Ki.set(t,n=Gt()),n},zi=[],At=new Map,Yn=new Map,hn=new Set,qi=new Set,Qt=(t,n,a=!1)=>{
if(Gn.add(t),n||hn.add(t),n&&a){let o=fn.get(t)??new Set;o.add(n),fn.set(t,o)}},Lt=(t,n,a)=>t.set(n,t.has(n)?Ge([t.get(n),a]):a);v.customPropertyWrites=Gn;let Zt=(t,n)=>{
t.dynamic&&(v.customPropertyWrites="unknown");for(let a of Se(t))a.startsWith("--")&&(Qt(a),n&&!n.fragments&&gt.set(a,[...gt.get(a)??[],...Se(n)]))},$i=t=>{t.dynamic&&
(v.customPropertyWrites="unknown");for(let n of Se(t))try{vt.default.parse(n).walkDecls(a=>{a.prop.startsWith("--")&&(Qt(a.prop),t.fragments||gt.set(a.prop,[...gt.
get(a.prop)??[],a.value]))})}catch{v.customPropertyWrites="unknown"}},ct=t=>{kt=!0,$i(t)},Hi=t=>{let n=t.parent;return!e.default.isVariableDeclaration(n)||!e.default.
isIdentifier(n.name)||O.exported(n)||n.initializer!==t||!e.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&e.default.NodeFlags.Const)?!1:O.references(
n).every(a=>{let o=a.parent;return(e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o))&&o.expression===a||e.default.isCallExpression(
o)&&o.arguments[0]===a&&!!$t(o)})},Qn=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),Gi=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[t]of c){let a=function(o){
if(e.default.isTypeNode(o))return;let p=fe(o,V);if(p&&Hn(p.receiver)&&O.written(o)&&($e=!0,Oo(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(p.name??"")?ct(yi(o.parent)):v.customPropertyWrites="unknown"),p&&Wi(p.receiver)){if(V.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.
Unknown)&&($e=!0,v.customPropertyWrites="unknown"),O.written(o)){let S=Ve(p.receiver)&&p.name!==void 0,T=qe(p.receiver)&&p.name==="style";!S&&!T&&($e=!0),Ze(p.receiver,
["Attr"])&&($e=!0,Hn(p.receiver)||(v.customPropertyWrites="unknown"))}let F=e.default.isCallExpression(o.parent)&&o.parent.expression===o,h=V.getTypeAtLocation(
o);h.getCallSignatures().length&&!Qn.has(p.name??"")&&!Gi.has(p.name??"")&&($e=!0,Ze(p.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(v.customPropertyWrites="unknown")),!F&&h.getCallSignatures().length&&Gi.has(p.name??"")&&(v.customPropertyWrites=
"unknown")}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.isCallExpression(o)||e.default.isNewExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Wi(o)){let F=o;for(;(e.default.isParenthesizedExpression(F.parent)||e.default.isAsExpression(F.
parent)||e.default.isNonNullExpression(F.parent))&&F.parent.expression===F;)F=F.parent;let h=F.parent,S=(e.default.isPropertyAccessExpression(h)||e.default.isElementAccessExpression(
h))&&h.expression===F,T=e.default.isCallExpression(h)&&h.arguments.includes(F)&&(()=>{let E=fe(h.expression,V),w=O.symbol(h.expression);return E&&Qn.has(E.name??
"")&&Ze(E.receiver)||!!w&&Qn.has(w.name)&&!!w.declarations?.some(N=>B.default.basename(N.getSourceFile().fileName)==="lib.dom.d.ts")})(),y=e.default.isCallExpression(
h)&&h.arguments[0]===F&&Ve(F)&&!!$t(h);!S&&!T&&!y&&!Hi(F)&&($e=!0,v.customPropertyWrites="unknown")}if(p){let F=!!(V.getTypeAtLocation(p.receiver).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)),h=p.name,S=Ve(p.receiver),T=rt(p.receiver),y=qe(p.receiver);if(h&&(["setProperty","removeProperty"].includes(h)&&(S||
F)||["setStyle","removeStyle"].includes(h)&&(T||F)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(h)&&(y||T||F))&&!(e.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(v.customPropertyWrites="\
unknown"),S&&h===void 0&&(v.customPropertyWrites="unknown"),S){let w=p.receiver.parent;(!(e.default.isPropertyAccessExpression(w)||e.default.isElementAccessExpression(
w))||w.expression!==p.receiver)&&(v.customPropertyWrites="unknown")}}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Ve(o)){let F=o;for(;(e.default.isParenthesizedExpression(F.parent)||e.default.isAsExpression(F.
parent)||e.default.isNonNullExpression(F.parent))&&F.parent.expression===F;)F=F.parent;let h=F.parent;!((e.default.isPropertyAccessExpression(h)||e.default.isElementAccessExpression(
h))&&h.expression===F)&&!(e.default.isCallExpression(h)&&h.arguments[0]===F&&$t(h))&&!Hi(F)&&(v.customPropertyWrites="unknown")}if(e.default.isCallExpression(o)){
let F=fe(o.expression,V);if(F){let h=F.name,S=F.receiver;Ze(S)&&V.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&($e=!0,v.customPropertyWrites=
"unknown");let T=!!(V.getTypeAtLocation(S).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown));if(h&&["setProperty","removeProperty"].includes(h)&&(Ve(
S)||T)&&Zt(O.evaluate(o.arguments[0]),h==="setProperty"&&Ve(S)?O.evaluate(o.arguments[1]):void 0),h&&["setStyle","removeStyle"].includes(h)&&(rt(S)||T)&&Zt(O.evaluate(
o.arguments[1]),h==="setStyle"&&rt(S)?O.evaluate(o.arguments[2]):void 0),h&&["setAttribute","removeAttribute"].includes(h)&&(qe(S)||rt(S)||T)){let y=O.evaluate(
o.arguments[rt(S)?1:0]);y.dynamic?v.customPropertyWrites="unknown":Se(y).includes("style")&&(h==="removeAttribute"?kt=!0:qe(S)||rt(S)?ct(O.evaluate(o.arguments[rt(
S)?2:1])):v.customPropertyWrites="unknown")}if(h&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(h)&&(qe(S)||T)){let y=O.evaluate(o.arguments[h===
"toggleAttribute"?0:1]);y.dynamic?v.customPropertyWrites="unknown":Se(y).includes("style")&&(h==="setAttributeNS"?qe(S)?ct(O.evaluate(o.arguments[2])):v.customPropertyWrites=
"unknown":kt=!0)}if(h&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(h)&&(qe(S)||T)&&(h==="removeAttributeNode"?kt=!0:v.customPropertyWrites=
"unknown"),h&&["insertRule","replaceSync","replace"].includes(h)&&Ze(S)&&($e=!0,v.customPropertyWrites="unknown",$i(O.evaluate(o.arguments[0]))),h&&Ze(S,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(h)&&($e=!0,h.startsWith("remove")?kt=!0:v.customPropertyWrites="unk\
nown"),h==="assign"&&dn(S)&&o.arguments[0]&&Ze(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&($e=!0,v.customPropertyWrites="unknown"),
h==="assign"&&dn(S)&&o.arguments[0]&&qe(o.arguments[0])){O.nativeIntact("Object")||(v.customPropertyWrites="unknown");for(let y of o.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(y)){v.customPropertyWrites="unknown";continue}for(let E of y.properties){if(!e.default.isPropertyAssignment(E)){v.customPropertyWrites=
"unknown";continue}let w=e.default.isComputedPropertyName(E.name)?_e(E.name.expression,V):ce(E.name);w===void 0?v.customPropertyWrites="unknown":w==="style"&&ct(
O.evaluate(E.initializer))}}}if(h==="assign"&&dn(S)&&o.arguments[0]&&Ve(o.arguments[0])){let y=$t(o);if(!y)v.customPropertyWrites="unknown";else for(let E of y)
if(E.name==="cssText")ct(O.evaluate(E.value));else if(E.name.startsWith("--")){Qt(E.name);let w=O.evaluate(E.value);w.fragments||gt.set(E.name,[...gt.get(E.name)??
[],...Se(w)])}}}}e.default.isDeleteExpression(o)&&e.default.isElementAccessExpression(o.expression)&&Ve(o.expression.expression)&&Zt(O.evaluate(o.expression.argumentExpression));
let l=Fi(o);if(l){let F=l.target,h=l.value,S=fe(F,V);S&&Ve(S.receiver)&&S.name?.startsWith("--")&&Zt({values:[S.name],dynamic:!1},h()),S?.name==="style"&&qe(S.receiver)&&
ct(h()),S?.name==="cssText"&&Ve(S.receiver)&&ct(h()),e.default.isPropertyAccessExpression(F)&&F.name.text==="cssText"&&(Ve(F.expression)||V.getTypeAtLocation(F.
expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&ct(h()),e.default.isElementAccessExpression(F)&&Ve(F.expression)&&Zt(O.evaluate(F.argumentExpression))}
e.default.forEachChild(o,a)};var Xo=a;if(!t.endsWith(".ts"))continue;let n=xe.getSourceFile(t);n&&a(n)}let _i=new Set,Jt=!1;function Xt(t,n=new Map,a,o=!1){let p=(0,te.parseTemplate)(
t,"custom-property-write-coverage");for(let y of p.styles)_i.add(y);if((p.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(t))&&(Jt=!0),p.errors?.length){v.
customPropertyWrites="unknown";return}let l=new Set,F=a&&ut(a,V),h=F&&et(F.expression,O),S=a?Pi(a,h):void 0;!o&&S?.incompleteModule&&($e=!0,v.customPropertyWrites=
"unknown");function T(y,E=[],w=!1){if(!y||typeof y!="object"||l.has(y))return;l.add(y);let N=Gt(),C=new Map,M=!1,I=!1,q=!1,_=!1,H=typeof y.name=="string"&&y.name!==
"ng-container"&&y.name!=="ng-template",Z=new Set;typeof y.name=="string"&&Z.add(y.name);let $=(A,x)=>{Qt(A,a,o),Lt(C,A,x)},W=A=>{(A.dynamic||A.values.some(x=>typeof x!=
"string"))&&(M=!0,v.customPropertyWrites="unknown");for(let x of Se(A))try{vt.default.parse(x).walkDecls(U=>{U.prop.startsWith("--")&&$(U.prop,{values:[U.value],
dynamic:!1})})}catch{M=!0,v.customPropertyWrites="unknown"}};for(let A of H?y.attributes??[]:[]){if(A.name==="style"&&W({values:[A.value],dynamic:!1}),A.name===
"class")for(let x of A.value.split(/\s+/).filter(Boolean))Z.add("."+x);A.name==="id"&&Z.add("#"+A.value)}for(let A of H?y.inputs??[]:[]){if(A.type===2?_n(N,"cla\
ss."+A.name,Qe(A.value,n)):["class","ngClass","id"].includes(A.name)&&_n(N,A.name,Qe(A.value,n),Bo.get((A.value.ast??A.value).constructor)==="LiteralMap"),A.type===
3&&A.name.startsWith("--")){let x=Qe(A.value,n);$(A.name.replace(/^--%NS%/,"--"),{...x,values:x.values.map(U=>typeof U=="number"&&A.unit?`${U}${A.unit}`:U)})}else if(A.
name==="style")M=!0,v.customPropertyWrites="unknown",W(Qe(A.value,n));else if(A.name==="ngStyle"){M=!0,v.customPropertyWrites="unknown";let x=Qe(A.value,n);(x.dynamic||
!x.values.length||x.values.some(U=>!U||typeof U!="object"||Array.isArray(U)))&&(M=!0,v.customPropertyWrites="unknown");for(let U of x.values)if(U&&typeof U=="ob\
ject"&&!Array.isArray(U))for(let[ae,Pe]of Object.entries(U))ae.startsWith("--")&&$(ae,Bt(Pe))}(A.name==="class"||A.name==="ngClass"||A.type===2)&&(q=!0),A.name===
"id"&&(_=!0),I=q||_}let L={selectors:Z,values:C,uncertainStyles:M,uncertainClasses:I,unknownClassNames:q,unknownId:_,ancestors:E,bindings:N,hostDetached:w};if(a){
if(o){Yt(lt(a),N);let A=Ct.get(a)??new Map;for(let[x,U]of C)Lt(A,x,U);Ct.set(a,A)}else if(H){let A=Ht.get(a)??[];A.push(L),Ht.set(a,A)}}if(!o&&a&&y.attributes&&
y.inputs){let A=[...Ii(y,S).matches];A.some(U=>U.ownership==="application"&&U.inspection==="outside")&&($e=!0,v.customPropertyWrites="unknown",L.uncertainStyles=
L.uncertainClasses=L.unknownClassNames=L.unknownId=!0);let x=A.filter(U=>U.node&&S?.declarations.has(U)&&!(U.ownership==="application"&&U.inspection==="outside"));
H&&x.length&&zi.push({owner:a,subject:L,matches:x,values:C,selectors:Z,state:N})}let P=y.tagName==="ng-template"?[]:H?[...E,L]:E,j=w||y.tagName==="ng-template";
for(let A of["children","branches","cases","nodes"])if(Array.isArray(y[A]))for(let x of y[A])T(x,P,j);for(let A of["empty","placeholder","loading","error"])y[A]&&
T(y[A],P,j)}for(let y of p.nodes)T(y)}let Zn=new Map,Yi=new Set,yn=new Set,Jo=(t,n)=>{try{(n?ci.default.parse(t):vt.default.parse(t)).walkAtRules("property",a=>{
yn.add(a.params.trim())})}catch{}},Fn=!1,Qi=(t,n=!1,a=!1)=>{if(a&&Yi.add(t),Zn.has(t))return;let o=[];try{let p=n?ci.default.parse(t):vt.default.parse(t);n&&p.walkAtRules(
l=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(l.name)&&(Fn=!0)}),p.walkDecls(l=>{if(!l.prop.startsWith("--"))return;/\$|#\{/.
test(l.prop)&&(Fn=!0);let F=l.parent?.type==="rule"?l.parent.selector:void 0,h=!0;for(let T=l.parent?.parent;T&&T.type!=="root";T=T.parent)(T.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(T.name))&&(h=!1);let S=h?F?.split(",").map(T=>T.trim()).filter(T=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(T)&&!!T)??[]:[];S.length||o.push({name:l.prop});
for(let T of S)o.push({name:l.prop,value:l.value,selector:T})}),p.walkAtRules("property",l=>{o.push({name:l.params.trim()}),yn.add(l.params.trim())})}catch{Fn=!0}
Zn.set(t,o)},bn=new Set,Pt=new Set,Dt=new Set,en=new Set;for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=xe.getSourceFile(t);if(a)for(let o of Wt(a)){let p=ut(
o,V);if(!p)continue;pn.add(o);let l=(E,w)=>{Qt(E,o,!0);let N=Ct.get(o)??new Map;Lt(N,E,w),Ct.set(o,N)};for(let E of o.members)for(let w of St(E)){if(!e.default.
isCallExpression(w.expression))continue;let N=We(w.expression.expression,a,V);if(N!=="HostBinding"){if(!N&&V.getTypeAtLocation(w.expression.expression).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)){v.customPropertyWrites="unknown";let H=lt(o);H.classesUnknown=H.idUnknown=!0}continue}let C=bi(w.expression,E);if(C.
dynamic){v.customPropertyWrites="unknown";let H=lt(o);H.classesUnknown=H.idUnknown=!0}let M=e.default.isPropertyDeclaration(E)?O.declarationValue(E):{values:[],
dynamic:!0},I=[...new Set(Se(C))],q=lt(o),_=[];for(let H of I){let Z=H,$=I.length>1?Gt():q;if(_n($,Z,M),_.push($),Z.startsWith("style.--")){let[W,L]=Z.slice(6).
split(".");l(W,{...M,dynamic:M.dynamic||C.dynamic||I.length>1,values:M.values.map(P=>typeof P=="number"&&L?`${P}${L}`:P)})}else if(Z==="style"){v.customPropertyWrites=
"unknown";for(let W of Se(M))try{vt.default.parse(W).walkDecls(L=>{L.prop.startsWith("--")&&l(L.prop,{values:[L.value],dynamic:!1})})}catch{v.customPropertyWrites=
"unknown"}}}I.length>1&&_.some(H=>H.selectors.size||H.classesUnknown||H.idUnknown)&&(q.keyAlternatives??=[]).push(_)}let F=et(p.expression,O);if(!F){v.customPropertyWrites=
"unknown";continue}let h=new Map;for(let E of o.members){let w=ce(E.name);w&&e.default.isPropertyDeclaration(E)&&E.initializer?h.set(w,E.initializer):w&&e.default.
isMethodDeclaration(E)&&e.default.isIdentifier(E.name)&&h.set(w,E.name)}let S=F.get("template");if(S){let E=O.evaluate(S);E.dynamic&&(v.customPropertyWrites="un\
known");for(let w of Se(E))Xt(w,h,o)}let T=F.get("templateUrl");if(T){let E=O.evaluate(T);E.dynamic&&(v.customPropertyWrites="unknown");for(let w of Se(E)){let N=await zn(
t,w);N?(qi.add(N.file),Xt(N.text,h,o)):v.customPropertyWrites="unknown"}}let y=F.get("host");if(y){let E=O.evaluate(y);if(E.dynamic){v.customPropertyWrites="unk\
nown";let w=lt(o);w.classesUnknown=w.idUnknown=!0}for(let w of E.values)if(w&&typeof w=="object"&&!Array.isArray(w))for(let[N,C]of Object.entries(w)){if((N==="c\
lass"||N==="id")&&typeof C!="string"){let M=lt(o);N==="class"?M.classesUnknown=!0:M.idUnknown=!0}if((N==="class"||N==="id")&&typeof C=="string"){let M=gn.get(o)??
new Set;if(N==="class")for(let I of C.split(/\s+/).filter(Boolean))M.add("."+I);else C&&M.add("#"+C);gn.set(o,M)}N==="style"&&Xt(`<div style="${String(C).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,h,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(N)&&typeof C=="string"&&Xt(`<div ${N}="${C.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,h,o,!0)}}}}for(let[t,n]of c)t.endsWith(".html")&&!qi.has(t)&&Xt(n);for(let t of zi){let n=new Map;for(let o of t.
matches)for(let p of gn.get(o.node)??[])t.selectors.add(p);for(let o of t.matches)if(o.kind==="directive")for(let[p,l]of Ct.get(o.node)??[])Lt(n,p,{...l,dynamic:!0,
classDomain:void 0});let a=Gt();Yt(a,t.state);for(let o of t.matches)Yt(a,lt(o.node));Object.assign(t.state,a);for(let o of t.matches){let p=new Map;for(let[F,h]of t.
values)Lt(p,F,{...h,dynamic:!0,classDomain:void 0});for(let[F,h]of n)Lt(p,F,h);let l=At.get(o.node)??[];l.push({id:{},values:p,selectors:new Set(t.selectors),state:a,
parent:t.owner,subject:t.subject}),At.set(o.node,l)}n.size&&Yn.set(t.values,n)}if(kt)for(let t of Gn)hn.add(t);let Zi=t=>!!t&&!t.dynamic&&t.values.length>0&&De(
t.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),Nt=t=>Je(
t).filter(n=>typeof n=="string"||typeof n=="number").map(String),tn=t=>t?De(t.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!t.
fragments||Nt(t).includes(n)||!Wo.test(n)):[];for(let t of pn){let n=[],a={selectors:[":host"],host:!0};for(let[l,F]of Ct.get(t)??[])n.push({name:l,selector:":h\
ost",origin:a,values:tn(F),fragments:F.fragments,wholeValues:Nt(F),complete:!$e&&Zi(F)&&!(At.get(t)??[]).some(h=>h.values.has(l))&&!hn.has(l)&&[...fn.get(l)??[]].
every(h=>h===t)});let o=Ht.get(t)??[],p=new Set(o.flatMap(l=>[...l.selectors]));for(let l of p){let F=o.filter(S=>S.selectors.has(l)||S.uncertainClasses&&(l.startsWith(
".")||l.startsWith("#"))),h=new Set(F.flatMap(S=>[...S.values.keys()]));for(let S of h){let T=!$e&&F.length>0&&F.every(y=>!y.uncertainStyles&&!y.uncertainClasses&&
Zi(y.values.get(S)))&&!hn.has(S)&&!fn.get(S)?.size;for(let y of F){let E=y.values.get(S);n.push({name:S,selector:l,values:tn(E),complete:T,fragments:E?.fragments,
wholeValues:E?Nt(E):[],subjectSelectors:[...y.selectors],partialSubject:!0,subjectClassesUnknown:y.unknownClassNames,subjectIdUnknown:y.unknownId,subjectId:y.values,
origin:{subjectId:y.values,selectors:[...y.selectors]}})}}}for(let l of o)for(let F of l.ancestors)for(let[h,S]of[...F.values,...Yn.get(F.values)??[]])for(let T of l.
selectors)n.push({name:h,selector:T,values:tn(S),fragments:S.fragments,wholeValues:Nt(S),complete:!1,subjectSelectors:[...l.selectors],partialSubject:!0,subjectClassesUnknown:l.
unknownClassNames,subjectIdUnknown:l.unknownId,subjectId:l.values,inherited:!0,origin:{subjectId:F.values,selectors:[...F.selectors]}});for(let l of o)for(let[F,
h]of Yn.get(l.values)??[])for(let S of l.selectors)n.push({name:F,selector:S,values:tn(h),fragments:h.fragments,wholeValues:Nt(h),complete:!1,subjectSelectors:[
...l.selectors],subjectId:l.values,origin:{subjectId:l.values,selectors:[...l.selectors]}});Ui.set(t,n)}for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=xe.
getSourceFile(t);if(a)for(let o of Wt(a)){let p=ut(o,V);if(p?.kind!=="component")continue;let l=et(p.expression,O),F=qn(l?.get("encapsulation"));(F==="scoped"||
F==="shadow")&&bn.add(o),F!=="unknown"&&Pt.add(o),F==="shadow"&&Dt.add(o),F==="unknown"&&en.add(o),F==="unknown"&&Ie(t,n,l.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let h=new Set;ln.set(o,h);let S=[];jn.set(o,S);let T=(E,w=!1)=>{S.push(
{css:E,scss:w}),Jo(E,w),F==="global"&&Qi(E,w,!0);for(let N of(0,be.collectLocalClasses)(E,w))h.add(N),F==="global"&&tt.add(N)},y=l?.get("styles");if(ue&&y&&O.evaluate(
y).dynamic&&(Jt=!0),y)for(let E of mt(y))!Y(r,E.expression.getSourceFile().fileName)&&await Kn(E.expression.getSourceFile().fileName)&&T(E.value);for(let E of["\
styleUrl","styleUrls"]){let w=l?.get(E);if(w){ue&&O.evaluate(w).dynamic&&(Jt=!0);for(let N of Se(O.evaluate(w))){let C=await zn(t,N);if(!C){Jt=!0;continue}Ri.set(
C.file,C.text),(F==="global"?Wn:Bn).add(C.file),T(C.text,C.file.endsWith(".scss"))}}}}}for(let[t,n]of c)if(/\.(css|scss)$/.test(t)&&(!Bn.has(t)||Wn.has(t))){Qi(
n,t.endsWith(".scss"));for(let a of(0,be.collectLocalClasses)(n,t.endsWith(".scss")))tt.add(a)}for(let t of Wn)for(let n of(0,be.collectLocalClasses)(Ri.get(t),
t.endsWith(".scss")))tt.add(n);for(let t of ln.values())for(let n of tt)t.add(n);let vn=ue&&B.default.resolve(u,ue.sourceRoot),Jn=ue&&vn!==void 0?Lo(ue,new Map(
[...c].filter(([t])=>/\.(css|scss)$/.test(t)).map(([t,n])=>[jt(u,t),n])),[..._i,...[...jn.values()].flatMap(t=>t.map(n=>n.css))],v.customPropertyWrites,yn,!Jt&&
i.source_roots.some(t=>Y(B.default.resolve(u,t),vn))):void 0,Ji=new Map,Xi=new Map,eo=(t,n)=>{if(!t.parent)return!0;if(!(t.subject?.hostDetached||en.has(t.parent)))
return Dt.has(t.parent)?n:(n?Xi:Ji).get(t.parent)};for(let t of[!1,!0]){let n=t?Xi:Ji,a=!0;for(;a;){a=!1;for(let o of pn){if(n.has(o))continue;let p=(At.get(o)??
[]).map(F=>eo(F,t)),l=p.every(F=>F===!0)?!0:p.every(F=>F===!1)?!1:void 0;l!==void 0&&(n.set(o,l),a=!0)}}}let to=new Set,no=new WeakMap,Sn=(t,n,a)=>{if(n.keyAlternatives?.
length){let S=no.get(n.selectors);if(S)return S.flatMap(y=>Sn(t,y,a));let T=[{...n,keyAlternatives:void 0}];for(let y of n.keyAlternatives){let E=[],w=!1;for(let N of T)
for(let C of y){if(E.length>=128){w=!0;continue}let M=Gt();Yt(M,N),Yt(M,C),M.keyBranch={},E.push(M)}if(T=E,w&&(v.customPropertyWrites="unknown",!to.has(a))){let N=a.
getSourceFile();Ie(N.fileName,N.text,a.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
to.add(a)}}return no.set(n.selectors,T),T.flatMap(y=>Sn(t,y,a))}let o=[...t],p=new Set([...o,...n.selectors]),l=o.filter(S=>S.startsWith(".")),F=n.classAlternatives?.
map(S=>({classes:new Set([...S,...l]),identity:S})),h=[...p].filter(S=>S.startsWith("#"));return(F?.length?F:[void 0]).flatMap(S=>(h.length>1?h:[void 0]).map(T=>{
let y=[...p].filter(w=>(!S||!w.startsWith(".")||S.classes.has(w))&&(!T||!w.startsWith("#")||w===T)),E=new Set([...n.optional].filter(w=>y.includes(w)));if([...E].
some(w=>w.startsWith(".")))for(let w of y)w.startsWith(".")&&E.add(w);if([...E].some(w=>w.startsWith("#")))for(let w of y)w.startsWith("#")&&E.add(w);return{selectors:y,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...E],classBranch:S?.identity,idBranch:T,keyBranch:n.keyBranch}}))},
It=new Map;function io(t,n=[]){let a=It.get(t);if(a)return a;let o=new Set(gn.get(t)),p=At.get(t),l=(Ni.get(t)??[new te.CssSelector]).map(T=>{let y=new Set;T.element&&
y.add(T.element);for(let E of T.classNames)y.add("."+E);for(let E=0;E<T.attrs.length;E+=2)T.attrs[E]==="id"&&T.attrs[E+1]&&y.add("#"+T.attrs[E+1]);return{id:{owner:t,
selector:T},values:new Map,selectors:y,state:lt(t)}}),F=128,S=(p?.length?p.every(T=>T.parent===t)?[...l,...p]:p:l).flatMap(T=>{let y=Sn([...o,...T.selectors],T.
state,t),E=Math.min(32,Math.floor(F/y.length)),w=T.parent&&T.subject&&n.length<8&&![...n,t].includes(T.parent),N=w?io(T.parent,[...n,t]):[],C=N.filter(I=>I.depth<
8).slice(0,E),M=!!T.parent&&(!w||C.length<N.length);return F=Math.max(0,F-C.length*y.length),(C.length?C:[void 0]).flatMap(I=>y.map(q=>{let _=I||y.length>1?{application:T.
id,parent:I?.id,variant:q}:T.id,H=Z=>T.subject?.hostDetached||T.parent&&en.has(T.parent)?void 0:T.parent&&Dt.has(T.parent)?Z:I?Z?I.facts.sharedStyles:I.facts.documentStyles:
eo(T,Z);return{id:_,owner:t,depth:I?I.depth+1:0,values:T.values,facts:{...q,applicationId:_,host:!0,selectors:[":host",...q.selectors],documentStyles:H(!1),sharedStyles:H(
!0),untrackedSupply:M||!T.subject?.hostDetached&&I?.facts.untrackedSupply},parent:I&&T.subject?{context:I,subject:T.subject}:void 0}}))});return It.set(t,S),S}for(let t of pn)
io(t);let oo=(t,n)=>{let a=t.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(a.filter(o=>o.startsWith("#"))).size<=1&&a.length>0&&a.every(o=>n.selectors.includes(
o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},so=new Map;function Xn(t){let n=so.get(t);if(n)return n;let a=new Map;for(let o of Ht.
get(t.owner)??[]){let p=Sn(o.selectors,o.bindings,t.owner);a.set(o.values,p.map(l=>({...l,applicationId:t.id,hostDetached:o.hostDetached,documentStyles:o.hostDetached||
en.has(t.owner)?void 0:Dt.has(t.owner)?!1:t.facts.documentStyles,sharedStyles:o.hostDetached||en.has(t.owner)?void 0:Dt.has(t.owner)?!0:t.facts.sharedStyles,subjectId:p.
length>1?{node:o.values,variant:l}:o.values})))}for(let o of Ht.get(t.owner)??[]){let p=o.ancestors.flatMap(l=>a.get(l.values)??[]);for(let l of a.get(o.values)??
[])l.nativeAncestors=p}return so.set(t,a),a}let ao=new Map,ro=t=>{if(!t.parent)return[];let{context:n,subject:a}=t.parent;return(Xn(n).get(a.values)??[]).filter(
o=>o.keyBranch===t.facts.keyBranch&&(!o.classBranch||!t.facts.classBranch||o.classBranch===t.facts.classBranch)&&(!o.idBranch||!t.facts.idBranch||o.idBranch===t.
facts.idBranch))},ei=t=>{let n=ao.get(t);return n||(n=xn("",t.owner,bn.has(t.owner),[t]),ao.set(t,n)),n},ti=new Map,uo=new Map,lo=new Map;for(let t of It.values())
for(let n of t)if(n.parent){let{context:a}=n.parent,o;if(n.facts.supply=p=>(o||(o=ro(n).map(F=>(0,be.customPropertyResolver)(ei(a),F,"incoming"))),{complete:!1,
candidates:o.map(F=>F(p)).flatMap(F=>F.candidates)}),Pt.has(n.owner))for(let p of ro(n)){if(p.sharedStyles!==!0)continue;let l=ti.get(p)??[];l.push(n),ti.set(p,
l),p.sameHost=F=>({complete:!1,candidates:l.flatMap(h=>{let S=uo.get(h);return S||(S=(0,be.customPropertyResolver)(ei(h),h.facts,"own"),uo.set(h,S)),S(F).candidates})})}}
for(let[t,n]of At)if(Pt.has(t)){for(let a of n)if(a.parent&&a.subject)for(let o of It.get(a.parent)??[])for(let p of Xn(o).get(a.subject.values)??[])ti.get(p)?.
some(l=>l.owner===t)||(p.untrackedSupply=!0)}function xn(t,n,a=!1,o){let p=[...Zn].filter(([I])=>I!==t).flatMap(([I,q])=>q.map(_=>({..._,shared:Yi.has(I)}))),l=new Set(
p.map(I=>I.name)),F=Fn||v.customPropertyWrites==="unknown"?"unknown":new Set([...v.customPropertyWrites??[],...l]),h=[],S=[],T=[],y=new Set,E=new Map,w=!n||!a&&
Pt.has(n),N=o??(n&&!w?It.get(n)??[]:[...It.values()].flat()),C=(I,q)=>!!n&&q.owner===n||(n?I.sharedStyles:I.documentStyles)===!0;for(let I of N){let q=I.id,_=I.
facts,H=Xn(I),Z=C(_,I);if(!Z&&![...H.values()].some(W=>W.some(L=>C(L,I))))continue;S.push(_),Z&&(!n||I.owner===n)&&y.add(_);let $=a?{applicationId:q,host:!0,selectors:[
":host"]}:_;for(let W of Ui.get(I.owner)??[]){let L=W.subjectId?H.get(W.subjectId)??[void 0]:[void 0];for(let P of L){if(P?!C(P,I):!Z)continue;let j=W.origin?.host?
[$]:W.origin?.subjectId===W.subjectId&&P?[P]:W.origin?.subjectId?H.get(W.origin.subjectId)??[W.origin]:[W.origin];for(let A of j)h.push({...W,applicationId:q,subjectId:P?.
subjectId??W.subjectId,subjectSelectors:P?.selectors??W.subjectSelectors,subjectClassesUnknown:P?.subjectClassesUnknown??W.subjectClassesUnknown,subjectIdUnknown:P?.
subjectIdUnknown??W.subjectIdUnknown,subjectOptionalSelectors:P?.subjectOptionalSelectors??W.subjectOptionalSelectors,complete:W.complete&&!l.has(W.name)&&(!P||
!P.subjectClassesUnknown&&!P.subjectIdUnknown&&!P.subjectOptionalSelectors?.length),origin:A?{...A,applicationId:q}:void 0})}}if(Z)for(let[W,L]of I.values)h.push(
{name:W,selector:":host",applicationId:q,origin:$,incomingHost:!0,values:tn(L),fragments:L.fragments,wholeValues:Nt(L),complete:!1});for(let W of H.values())for(let L of W)
if(C(L,I)){T.push(L),I.owner!==n&&!L.hostDetached&&Pt.has(I.owner)&&E.set(L,P=>{let j=lo.get(I);return j||(j=(0,be.customPropertyResolver)(ei(I),I.facts),lo.set(
I,j)),j(P)});for(let P of p)if((P.shared?L.sharedStyles:L.documentStyles)===!0&&P.selector&&P.value!==void 0&&oo(P.selector,L))for(let j of L.selectors)h.push({
name:P.name,selector:j,values:[P.value],applicationId:q,complete:!1,subjectSelectors:L.selectors,subjectClassesUnknown:L.subjectClassesUnknown,subjectIdUnknown:L.
subjectIdUnknown,subjectOptionalSelectors:L.subjectOptionalSelectors,subjectId:L.subjectId,origin:L})}if(Z)for(let W of p)(W.shared?_.sharedStyles:_.documentStyles)===
!0&&W.selector&&W.value!==void 0&&oo(W.selector,_)&&h.push({name:W.name,selector:":host",applicationId:q,origin:$,values:[W.value],complete:!1})}if(!n)for(let I of p)
I.selector&&I.value!==void 0&&h.push({name:I.name,selector:I.selector,values:[I.value],complete:!1});let M=vn&&n&&Y(vn,n.getSourceFile().fileName)&&Pt.has(n)&&!Dt.
has(n);return{...v,documentProperties:M?Jn?.lookup:void 0,customPropertyWrites:F,customPropertyValues:n?gt:v.customPropertyValues,registeredCustomProperties:yn,
scopedCustomProperties:h,componentStyles:a,hostSubjects:S,hostConsumers:y,nativeSubjects:T,hostInheritance:E,siblingStyles:n?jn.get(n)?.filter(I=>I.css!==t):void 0}}
for(let[t,n]of[...c]){let o=function(y,E,w,N=tt){let C=O.evaluate(E),M=Se(C),I=D(t,n,y.getStart());for(let q of M)q==="style"?Ae(O.evaluate(w),"css","style",I,"",
v,N):q==="class"?Ae(O.evaluate(w),"class","class",I,"",v,N):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes(q)&&Ae(O.evaluate(w),"style",q,I);C.dynamic&&Ie(t,n,y.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},p=function(y){return e.default.isPropertyAccessExpression(y)&&y.name.text==="style"&&!!(V.getTypeAtLocation(y).flags&(e.default.TypeFlags.
Any|e.default.TypeFlags.Unknown))},l=function(y,E,w){let N=V.getNonNullableType(V.getTypeAtLocation(E));V.getPropertyOfType(N,"finished")?.declarations?.some(M=>{
let I=M.getSourceFile().fileName;return e.default.isInterfaceDeclaration(M.parent)&&M.parent.name.text==="Animation"&&B.default.basename(I)==="lib.dom.d.ts"&&le.
some(q=>Y(q,I))})&&(w&&V.getTypeAtLocation(w).flags&(e.default.TypeFlags.Null|e.default.TypeFlags.Undefined)||(s++,k(Ye(D(t,n,y.getStart()),"unresolved","warnin\
g","Review how DOM animation completion is used. The callback or following code may only update presentation.","Verify save and approval outcomes independently \
of animation completion, cancellation and reduced motion."))))},F=function(y,E,w){let N=fe(ze(E),V);N?.name==="finished"&&l(y,N.receiver,w)},h=function(y){let E=ze(
y.expression),w=fe(E,V);if(!w)return;let{name:N,receiver:C}=w;N==="then"&&y.arguments[0]&&F(y,C,y.arguments[0]),N==="addEventListener"&&y.arguments[0]&&y.arguments[1]&&
_e(y.arguments[0],V)==="finish"&&l(y,C,y.arguments[1]),N==="animate"&&y.arguments[1]&&Mi(C)&&Qo(y.arguments[1],D(t,n,y.getStart()))},S=function(y,E=tt){if(e.default.
isClassDeclaration(y)&&(E=ln.get(y)??tt),e.default.isAwaitExpression(y)&&F(y,y.expression),e.default.isCallExpression(y)&&h(y),e.default.isBinaryExpression(y)&&
[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.SyntaxKind.AmpersandAmpersandEqualsToken].
includes(y.operatorToken.kind)){let N=fe(ze(y.left),V);N?.name==="onfinish"&&l(y,N.receiver,y.right)}let w=Fi(y);if(w){let N=w.target,C=w.value;if(Ve(N))Ae(C(),
"css","style",D(t,n,y.getStart()));else if(e.default.isPropertyAccessExpression(N)&&Ve(N.expression))Ae(C(),N.name.text==="cssText"?"css":"style",N.name.text.replace(
/[A-Z]/g,M=>"-"+M.toLowerCase()),D(t,n,y.getStart()));else if(e.default.isElementAccessExpression(N)&&Ve(N.expression)){let M=O.evaluate(N.argumentExpression),I=Se(
M);for(let q of new Set(I))Ae(C(),q==="cssText"?"css":"style",q,D(t,n,y.getStart()));(M.dynamic||!I.length)&&Ie(t,n,y.getStart(),"Dynamic DOM style property can\
not be fully resolved; known names were inspected.")}else(e.default.isPropertyAccessExpression(N)||e.default.isElementAccessExpression(N))&&p(N.expression)&&Ie(
t,n,y.getStart(),"DOM style target type is unavailable; this style assignment requires manual review.")}if(e.default.isCallExpression(y)&&fe(y.expression,V)){let N=fe(
y.expression,V),C=N.receiver,M=N.name,I=$t(y);if(I)for(let q of I)Ae(O.evaluate(q.value),q.name==="cssText"?"css":"style",q.name.replace(/[A-Z]/g,_=>"-"+_.toLowerCase()),
D(t,n,y.getStart()));if(M&&["insertRule","replaceSync","replace"].includes(M)&&Ze(C)&&Ae(O.evaluate(y.arguments[0]),"css","style",D(t,n,y.getStart())),M==="setA\
ttributeNS"&&qe(C)&&o(y,y.arguments[1],y.arguments[2],E),M==="setAttribute"&&(qe(C)?o(y,y.arguments[0],y.arguments[1],E):rt(C)&&o(y,y.arguments[1],y.arguments[2],
E)),M==="setProperty"&&Ve(C)){let q=O.evaluate(y.arguments[0]),_=Se(q);for(let H of new Set(_))Ae(O.evaluate(y.arguments[1]),"style",H,D(t,n,y.getStart()));(q.dynamic||
!_.length)&&Ie(t,n,y.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}if(M==="setProperty"&&!Ve(C)&&p(C)&&Ie(t,n,y.
getStart(),"DOM style target type is unavailable; this setProperty call requires manual review."),M==="setStyle"&&rt(C)){let q=O.evaluate(y.arguments[1]),_=Se(q);
for(let H of new Set(_))Ae(O.evaluate(y.arguments[2]),"style",H,D(t,n,y.getStart()));(q.dynamic||!_.length)&&Ie(t,n,y.getStart(),"Dynamic Renderer2 style proper\
ty cannot be fully resolved; known names were inspected.")}M&&["setOption","setPaintProperty"].includes(M)&&Ie(t,n,y.getStart(),"Styling inside an external rend\
ering engine requires manual review.")}e.default.forEachChild(y,N=>S(N,E))};var ws=o,Es=p,Ts=l,ks=F,Cs=h,Xo=S;if(!t.endsWith(".ts"))continue;let a=xe.getSourceFile(
t);if(a){for(let y of Wt(a)){let E=ut(y,V);if(!E)continue;let w=ln.get(y)??tt,N=Dn(E.expression),C=et(N,O);if(!C){Ie(t,n,E.expression.getStart(),"Angular decora\
tor metadata cannot be resolved statically.");continue}e.default.isObjectLiteralExpression(N)&&N.properties.some($=>!e.default.isShorthandPropertyAssignment($)&&
(!e.default.isPropertyAssignment($)||!ce($.name)))&&Ie(t,n,E.expression.getStart(),"Angular metadata includes unsupported spread or computed fields.");let M=new Map;
for(let $ of y.members){let W=ce($.name);W&&e.default.isPropertyDeclaration($)&&$.initializer?M.set(W,$.initializer):W&&e.default.isMethodDeclaration($)&&e.default.
isIdentifier($.name)&&M.set(W,$.name)}let I=($,W=new Set)=>{if(W.has($)){Ie(t,n,$.getStart(),"Cyclic Angular import metadata cannot be resolved.");return}if(W=new Set(
W).add($),e.default.isArrayLiteralExpression($)){for(let x of $.elements)I(e.default.isSpreadElement(x)?x.expression:x,W);return}let L=Ti($);if(L){I(L,W);return}
let P=zt(O.symbol($)),j=P?.valueDeclaration??P?.declarations?.[0],A=ki(j);if(A){I(A,W);return}j&&e.default.isClassDeclaration(j)&&(ut(j,V)||Mn(j)||wi(j)||j.members.
some(x=>["\u0275cmp","\u0275dir","\u0275mod"].includes(ce(x.name)??"")))||k(Ye(D(t,n,$.getStart()),"unresolved","warning","Imported Angular declaration/module m\
etadata is unavailable; attribute directive coverage is incomplete.",On))},q=C.get("imports");q&&I(q);let _=Pi(y,C);E.kind==="component"&&_.incompleteModule&&k(
Ye(D(t,n,(q??C.get("standalone")??E.expression).getStart()),"source-error","error","Angular NgModule scope is incomplete, so directive coverage cannot be establ\
ished.","Include the declaring module in checks.source_roots and use statically resolvable NgModule imports and exports."));let H=C.get("selector");H&&O.evaluate(
H).dynamic&&Ie(t,n,H.getStart(),"Angular selector cannot be fully resolved.");for(let $ of["template","styles","templateUrl","styleUrl","styleUrls"]){let W=C.get(
$);if(!W)continue;let L=O.evaluate(W);L.dynamic&&Ie(t,n,W.getStart(),`Angular ${$} cannot be fully resolved.`);for(let P of Se(L))if($==="template"){let j=qt(W,
P),A=j?.getSourceFile();if(A&&(Y(r,A.fileName)||!await Kn(A.fileName)))continue;cn(A?.fileName??t,A?.text??n,P,W.getStart(),M,_,j?Oi(j):void 0,w,y)}else if($!==
"styles"){let j=await zn(t,P);if(j)if($==="templateUrl")cn(j.file,j.text,j.text,0,M,_,void 0,w,y);else{let A=`${j.file}:${t}:${y.getStart()}`;Vi.has(A)||(Vi.add(
A),(0,be.checkCSS)(j.text,D(j.file,j.text),xn(j.text,y,bn.has(y)),j.file.endsWith(".scss")))}}if($==="styles")for(let P of mt(W)){let j=P.expression.getSourceFile();
if(Y(r,j.fileName)||!await Kn(j.fileName))continue;let A=qt(P.expression,P.value),x=A?.getStart()??P.expression.getStart(),U=`${j.fileName}:${x}:${P.value}:${t}\
:${y.getStart()}`;if(ji.has(U))continue;ji.add(U);let ae=A?Oi(A):void 0,Pe={...xn(P.value,y,bn.has(y)),emit:He=>{let Re=He;if(ae){let Vt=P.value.split(`
`).slice(0,He.line-1).reduce((ht,wn)=>ht+wn.length+1,0)+He.column-1,we=j.text.slice(0,ae(Vt));Re={...He,line:we.split(`
`).length,column:we.length-we.lastIndexOf(`
`)}}v.emit(P.fragments&&Re.rule==="parse-error"?{...Re,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+Re.message}:Re)}};
(0,be.checkCSS)(P.value,A?D(j.fileName,P.value):D(j.fileName,j.text,x),Pe)}}let Z=C.get("host");if(Z){let $=O.evaluate(Z);$.dynamic&&Ie(t,n,Z.getStart(),"Angula\
r host metadata cannot be fully resolved.");for(let W of $.values)if(W&&typeof W=="object"&&!Array.isArray(W))for(let[L,P]of Object.entries(W)){let j=D(t,n,Z.getStart());
L==="class"?Ae({values:[P],dynamic:P===Ee},"class","",j,"",v,w):L==="style"?Ae({values:[P],dynamic:P===Ee},"css","",j,"",v,w):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test(L)&&(typeof P=="string"?cn(t,n,`<div ${L}="${P.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,Z.getStart(),M,_,void 0,w,y,!0):Ie(t,n,Z.getStart(),
`Cannot resolve host binding ${L}.`))}}for(let $ of y.members)for(let W of St($)){if(!e.default.isCallExpression(W.expression))continue;let L=We(W.expression.expression,
a,V);if(L!=="HostBinding"){!L&&V.getTypeAtLocation(W.expression.expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&Ie(t,n,$.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let P=bi(W.expression,$),j=D(t,n,$.getStart());(P.dynamic||!P.values.
length)&&Ie(t,n,$.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let A of new Set(Se(P))){let x=A;if(x==="class"||
x==="style"||x.startsWith("style.")||x.startsWith("class."))if(x.startsWith("class.")){let U=e.default.isPropertyDeclaration($)&&$.modifiers?.some(ae=>ae.kind===
e.default.SyntaxKind.ReadonlyKeyword)?O.evaluate($.initializer):void 0;(!U||U.dynamic||U.values.some(it))&&(0,be.checkClasses)(x.slice(6),j,v,w)}else if(e.default.
isPropertyDeclaration($)){let[U,ae]=x.startsWith("style.")?x.slice(6).split("."):["",""];Ae(O.declarationValue($),x==="class"?"class":x==="style"?"css":"style",
U,j,ae,v,w)}else Ie(t,n,$.getStart(),`Computed HostBinding ${x} cannot be resolved.`)}}}S(a)}}for(let[t,n]of c)if(!un.has(t)&&(t.endsWith(".html")&&cn(t,n,n,0),
/\.(css|scss)$/.test(t))){let a=xn(n);Jn?.partials.has(jt(u,t))&&!Bn.has(t)&&(a.documentProperties=Jn.lookup),(0,be.checkCSS)(n,D(t,n),a,t.endsWith(".scss"))}if(z)
for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=xe.getSourceFile(t);a&&z.typescript(a,V,Q(t,n,n,o=>o),mi)}let ni=new Set;for(let t of i.exceptions){let n=d.
filter(a=>a.file===t.file&&a.rule===t.rule&&(a.rule.startsWith("i18n-")?a.source===t.source:a.source.includes(t.source))&&(t.line===void 0||a.line===t.line)&&(t.
column===void 0||a.column===t.column));if(!(0,Le.isExceptableRule)(t.rule)||n.length!==1||ni.has(n[0]))R(B.default.resolve(u,t.file),"exception-error",`Exceptio\
n must match exactly one unsuppressed diagnostic: ${t.rule} (${n.length} matches).`,t.source);else{let a=n[0];ni.add(a);let{baseline_context:o,baseline_subject:p,
...l}=a;m.push({...l,exception:t.reason})}}let nn;if(f.baselinePath!==void 0){let t=B.default.resolve(u,f.baselinePath);if(B.default.isAbsolute(f.baselinePath)||
f.baselinePath.split("/").some(n=>!n||n==="."||n===".."||Ot.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(f.baselinePath))R(t,"baseline-error","Use a normalized proj\
ect-relative path for the diagnostic baseline.");else{let n=await J(t);if(n!==void 0)try{nn=(0,Le.readBaseline)(n)}catch(a){R(t,"baseline-error",`Cannot use sou\
rce baseline: ${a.message}`)}}}let ii=[],dt=[];for(let t of d){if(ni.has(t))continue;if(t.severity!=="error"||!(0,Le.isExceptableRule)(t.rule)){dt.push(t);continue}
let n=xe.getSourceFile(B.default.resolve(u,t.file)),a=n?(0,Le.typescriptBaselineContext)(n,t.line,t.column):[],o=t.baseline_subject?(0,Le.withBaselineContext)(t,
...a):{...t,baseline_context:null};if(!nn||!o.baseline_context){dt.push(o);continue}let p=(0,Le.fingerprint)(o),l=nn.get(p)??0;l>0?(nn.set(p,l-1),ii.push(o)):dt.
push(o)}let oi=(t,n)=>t.file.localeCompare(n.file)||t.line-n.line||t.column-n.column||t.rule.localeCompare(n.rule)||t.message.localeCompare(n.message);dt.sort(oi),
m.sort(oi),ii.sort(oi);let co=!dt.some(t=>t.severity==="error");return{status:co?dt.length?"warnings":"passed":"failed",valid:co,files:c.size+[...un].filter(t=>!je(
t)).length,checked:s,diagnostics:dt,exceptions:m,source_roots:i.source_roots,...(0,Uo.propertyWarnings)(dt,b),...nn?{existing_diagnostics:ii}:{},...se.length?{excluded_projects:se}:
{}}}0&&(module.exports={angularDeclarations,checkSources});
