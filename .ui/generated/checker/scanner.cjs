"use strict";var Uo=Object.create;var fn=Object.defineProperty;var Ko=Object.getOwnPropertyDescriptor;var zo=Object.getOwnPropertyNames;var $o=Object.getPrototypeOf,qo=Object.prototype.hasOwnProperty;var mn=(f,i)=>()=>{try{return i||f((i={exports:{}}).exports,i),i.exports}catch(r){throw i=0,r}},Ho=(f,i)=>{for(var r in i)fn(f,r,{get:i[r],enumerable:!0})},Zi=(f,i,r,s)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let u of zo(i))!qo.call(f,u)&&u!==r&&fn(f,u,{get:()=>i[u],enumerable:!(s=Ko(i,u))||s.enumerable});return f};var De=(f,i,r)=>(r=f!=null?Uo($o(f)):{},Zi(i||!f||!f.__esModule?fn(r,"default",{value:f,enumerable:!0}):r,f)),Go=f=>Zi(fn({},"__esModule",{value:!0}),f);var _t=mn((fs,Ji)=>{Ji.exports=require("./runtime.cjs").compiler("typescript")});var gn=mn((ms,Xi)=>{Xi.exports=require("./vendor/postcss.cjs").postcss});var _n=mn((gs,eo)=>{eo.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var no=mn((hs,to)=>{to.exports=require("./runtime.cjs").compiler("@angular/compiler")});var ls={};Ho(ls,{angularDeclarations:()=>rs,checkSources:()=>us});module.exports=Go(ls);var pt=De(require("node:fs/promises"),1),Le=De(require("node:fs"),1),I=De(require("node:path"),1),
t=De(_t(),1),ft=De(gn(),1),Jn=De(_n(),1),X=De(no(),1),be=require("./styles.cjs");var io=require("./vendor/tailwindcss.cjs"),oo=De(gn(),1),so=De(require("./vendor/postcss-selector-parser.cjs"),1),hn=De(require("./vendor/postcss-value-parser.cjs"),1),
ao=require("./styles.cjs"),_o;function ro(){return _o??=(async()=>{let f=await(0,io.__unstable__loadDesignSystem)(""),i=[...f.utilities.keys("static"),...f.utilities.
keys("functional"),...(0,ao.fallbackUtilityRoots)()],r=new Map;return Object.assign(s=>{if(r.has(s))return r.get(s);let u=f.candidatesToCss([s])[0];if(!u){r.set(
s,void 0);return}let c=oo.default.parse(u),g=[];c.walkDecls(N=>{let V=N.parent;for(;V;){if(V.type==="rule"){let q=!1;if((0,so.default)(oe=>oe.walkClasses(Q=>{Q.
value===s&&(q=!0)})).processSync(V.selector),q){g.push(N);break}}V=V.parent}});let l=f.parseCandidate(s)[0],y=l?.kind==="arbitrary"?l.value:l?.kind==="functiona\
l"&&l.value?.kind==="arbitrary"?l.value.value:void 0,T=new Set,b=l?.kind==="functional"||l?.kind==="arbitrary"?l.modifier:void 0,F=[y,b?.kind==="arbitrary"?b.value:
void 0].filter(N=>N!==void 0).join(" ");(0,hn.default)(F).walk(N=>{if(N.type==="function"&&N.value==="var"){let V=N.nodes.find(q=>q.type==="word")?.value;V&&T.add(
V)}});let C=new Map(g.filter(N=>N.prop.startsWith("--tw-")).map(N=>[N.prop,N.value])),M=(N,V=new Set)=>{let q=(0,hn.default)(N);return q.walk(oe=>{if(oe.type!==
"function"||oe.value!=="var")return;let Q=oe.nodes.find(le=>le.type==="word")?.value;if(!Q?.startsWith("--tw-")||T.has(Q))return;let re=oe.nodes.findIndex(le=>le.
type==="div"&&le.value===","),ie=re<0?"":hn.default.stringify(oe.nodes.slice(re+1)),ae=V.has(Q)?"":M(C.get(Q)??ie,new Set([...V,Q]));return Object.assign(oe,{type:"\
word",value:ae}),!1}),q.toString()},te=[];for(let N of g){if(N.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(N.value)&&g.some(q=>/^--tw-mask-.*-(size|position|color)$/.
test(q.prop)))continue;if(!N.prop.startsWith("--tw-")){te.push([N.prop,M(N.value)]);continue}let V;if(/^--tw-gradient-(from|via|to)$/.test(N.prop))V="color";else if(N.
prop.endsWith("-color"))V="color";else if(/^--tw-mask-.*-position$/.test(N.prop))V="mask-position";else if(/^--tw-mask-.*-size$/.test(N.prop))V="mask-size";else if(/^--tw-gradient-.*-position$/.
test(N.prop))V="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(N.prop)&&y!==void 0){te.push(["outline-width",y]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(N.prop)?V=N.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(N.prop)?V="transform":N.prop==="--tw-font-weight"?V="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(N.prop)?V="box-shadow":N.prop==="--tw-text-shadow"?V="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(N.prop)&&(V="filter");V&&te.push([V,M(N.value)])}return r.set(s,te),te},{disjointClassPrefix:s=>{if(!/^[a-z]+-$/.test(s))return!1;let u=s.slice(0,-1);return!i.
some(c=>c===u||c.startsWith(`${u}-`))},variantThresholds:s=>{let u=f.parseVariant(s);for(;u?.kind==="compound";)u=u.variant;return u?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(u.root)&&u.value?.kind==="arbitrary"?[u.value.value]:[]}})})()}var ee=De(_t(),1),Re=f=>{for(;ee.default.isParenthesizedExpression(f)||ee.default.isAsExpression(f)||ee.default.isTypeAssertionExpression(f)||ee.default.isNonNullExpression(
f)||ee.default.isSatisfiesExpression(f);)f=f.expression;return f};function Yn(f){let i=Re(f);return ee.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&ee.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===ee.default.SyntaxKind.ThisKeyword&&!i.
expression.questionDotToken?i:void 0}function Yo(f,i){let r=Yn(f),s=Yn(i);return!!r&&!!s&&r.expression.name.text===s.expression.name.text}function Qo(f){return ee.default.
isBlock(f)?f.statements.length===1&&ee.default.isReturnStatement(f.statements[0])&&f.statements[0].expression?Re(f.statements[0].expression):void 0:Re(f)}function Yt(f,i){
let r=Re(f);return ee.default.isIdentifier(r)&&r.text===i}function Tt(f,i){let r=Re(f);return ee.default.isBinaryExpression(r)&&r.operatorToken.kind===i?r:void 0}
function Qn(f,i){let r=Re(f);return ee.default.isStringLiteralLike(r)&&r.text===i}function uo(f){return Re(f).kind===ee.default.SyntaxKind.NullKeyword}function Zo(f,i){
if(!ee.default.isIfStatement(f)||f.elseStatement)return!1;let r=Tt(f.expression,ee.default.SyntaxKind.BarBarToken);if(!r)return!1;let s=Tt(r.left,ee.default.SyntaxKind.
EqualsEqualsToken),u=Tt(r.right,ee.default.SyntaxKind.EqualsEqualsEqualsToken),c=ee.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.
statements[0]:f.thenStatement;return!!s&&Yt(s.left,i)&&uo(s.right)&&!!u&&Yt(u.left,i)&&Qn(u.right,"")&&ee.default.isReturnStatement(c)&&!!c.expression&&Qn(c.expression,
"")}function Jo(f){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(f.text);if(!i)return!1;let r=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
s=i[1];for(let u=0;u<s.length;u++){let c=s[u];if(!r.has(c))return!1;if(s[u+1]==="-"&&u+2<s.length){let g=s[u+2],l=c.charCodeAt(0),y=g.charCodeAt(0);if(l>y)return!1;
for(let T=l;T<=y;T++)if(!r.has(String.fromCharCode(T)))return!1;u+=2}}return!0}function Xo(f,i){if(!ee.default.isIfStatement(f)||f.elseStatement)return!1;let r=Tt(
f.expression,ee.default.SyntaxKind.BarBarToken);if(!r)return!1;let s=Tt(r.left,ee.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!s||!ee.default.isTypeOfExpression(
Re(s.left))||!Yt(Re(s.left).expression,i)||!Qn(s.right,"string"))return!1;let u=Re(r.right);if(!ee.default.isPrefixUnaryExpression(u)||u.operator!==ee.default.SyntaxKind.
ExclamationToken)return!1;let c=Re(u.operand);if(!ee.default.isCallExpression(c)||c.arguments.length!==1||!Yt(c.arguments[0],i)||c.questionDotToken||!ee.default.
isPropertyAccessExpression(c.expression)||c.expression.name.text!=="test")return!1;let g=Re(c.expression.expression);if(!ee.default.isRegularExpressionLiteral(g)||
!Jo(g))return!1;let l=ee.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.statements[0]:f.thenStatement;return ee.default.
isThrowStatement(l)}function es(f,i){if(!ee.default.isBlock(f))return!1;let r=f.statements;if(r.length!==3&&r.length!==4)return!1;let s=r[0];if(!ee.default.isVariableStatement(
s)||!(s.declarationList.flags&ee.default.NodeFlags.Const)||s.declarationList.declarations.length!==1)return!1;let u=s.declarationList.declarations[0];if(!ee.default.
isIdentifier(u.name)||!u.initializer||!i.isTrustedInputRead(Re(u.initializer)))return!1;let c=u.name.text,g=1;if(r.length===4&&!Zo(r[g++],c)||!Xo(r[g++],c))return!1;
let l=r[g];return ee.default.isReturnStatement(l)&&!!l.expression&&Yt(l.expression,c)}function lo(f,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)
return!1;let r=Qo(f);if(!r||!ee.default.isConditionalExpression(r)||!uo(r.whenFalse))return!1;let s=Yn(r.condition),u=Tt(r.whenTrue,ee.default.SyntaxKind.PlusToken);
if(!s||!u||!Yo(s,u.right)||!ee.default.isStringLiteralLike(Re(u.left)))return!1;let c=Re(u.left).text;if(!i.utilities.disjointClassPrefix(c))return!1;let g=i.resolveComputed(
s);return!!g&&es(g,i)}var Ct=De(require("node:path"),1),co=De(gn(),1),po=De(_n(),1);function fo(f,i,r,s,u,c){let g=new Set(f.entries);if(![...g].some(V=>i.has(V)))return;let l=new Set,y=new Map,T=new Set,b=new Set,F=new Set(u),C=c&&s!=="unknown"&&
f.entries.every(V=>i.has(V));function M(V,q,oe){try{let Q=oe?po.default.parse(V):co.default.parse(V);/\$|#\{|\\/.test(V)&&(C=!1),Q.walkAtRules(re=>{if(re.name.toLowerCase()===
"property"&&F.add(re.params.trim()),g.has(q)&&oe&&re.parent===Q&&re.name==="use"){let ie=/^(['"])(\.\/[\w/-]+)\1$/.exec(re.params);if(ie){let ae=Ct.default.posix.
join(Ct.default.posix.dirname(q),ie[2]),le=Ct.default.posix.join(Ct.default.posix.dirname(ae),"_"+Ct.default.posix.basename(ae)+".scss");i.has(le)&&!i.has(ae+".\
scss")&&l.add(le)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(re.name)&&(C=!1)}),Q.walkDecls(re=>{let ie=re.prop;if(!ie.startsWith(
"--"))return;let ae=re.parent;if(!g.has(q)||ae?.type!=="rule"||ae.parent!==Q||ae.selector!==":root"){b.add(ie);return}y.has(ie)&&T.add(ie);let le=re.source.start;
y.set(ie,{value:re.value.trim(),root:{name:ie,file:q,line:le.line,column:le.column}})})}catch{C=!1}}for(let[V,q]of i)M(q,V,V.endsWith(".scss"));for(let V of r)M(
V,"",!0);let te=V=>{let q=y.get(V),oe=q?.value;return!q||!oe||T.has(V)||F.has(V)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(oe)||/\$|#\{|\\/.test(
oe)?{complete:!1,candidates:[]}:{complete:C&&!b.has(V)&&s!=="unknown"&&!s.has(V),candidates:[{value:oe,resolve:te,root:q.root}]}};return{lookup:V=>b.has(V)||s!==
"unknown"&&s.has(V)?{complete:!1,candidates:[]}:te(V),partials:l}}var ko=require("./report.cjs");var dt=De(require("node:path"),1),me=De(_t(),1);var ts=["circle-check","circle-alert","info","search","x","chevron-right","chevron-down","copy","calendar","menu","plus","loader-circle"],mo=[...ts,"folder"],go="\
icons/lucide.ts";var yn={basic:["action-control","core","forms","layout","disclosure","step-navigation","page-frame","navigation","feedback","data-table","selection","display","\
file-upload","dialog","dialog-variants","action-tools","navigation-menus","containers","overlays","notices","content","form-controls","date-controls","form-work\
flow","filters","collections","trees","advanced-table","media","boards","file-browser","messaging","feature-models"],specialist:["map","chart","gantt","pdf-view\
er","spreadsheet","diagram","scheduler","agenda","code-editor","rich-text-editor","markdown-editor","diff-viewer","json-viewer","qr-code","barcode"],named:{dialog:[
"Dialog","DialogTemplate","DialogCloseRequest","DialogCloseReason","DialogResult","DialogContext"]}};var ho=yn.named;function yo(f){return["icons.ts","icons/defaults.ts",...mo.map(i=>`icons/${i}.ts`),...yn.basic.map(i=>i+".ts"),...f.icons?.lucide_interop?[go]:[],
...yn.specialist.map(i=>i+".ts"),"index.ts"]}function Fo(f){let{angularOutput:i,config:r,compilerHost:s,compilerOptions:u,resolutionCache:c,checker:g,fileKey:l,within:y,projectPath:T,resolveModule:b,warn:F}=f,
C=yo(r).map(ie=>dt.default.join(i,ie)),M=new Set(C.map(l)),te=l(dt.default.join(i,"index.ts")),N=new Map(Object.entries(ho).map(([ie,ae])=>[l(dt.default.join(i,
ie+".ts")),new Set(ae)]));function V(ie,ae){return q(ie.text,ae,ie)}function q(ie,ae,le){return b(ie,ae,le)?.resolvedFileName}let oe;function Q(){if(oe)return oe;
oe=new Map;let ie=new Map;function ae(fe){let $=l(fe),Z=ie.get($);if(Z)return Z;let ce=[];if(ie.set($,ce),!s.fileExists(fe))return ce;let he=s.readFile(fe);if(he===
void 0)return ce;let Pe=me.default.createSourceFile(fe,he,{languageVersion:me.default.ScriptTarget.Latest,impliedNodeFormat:me.default.getImpliedNodeFormatForFile(
fe,c.getPackageJsonInfoCache(),s,u)},!0);for(let de of Pe.statements){if(!me.default.isExportDeclaration(de)||!de.moduleSpecifier||!me.default.isStringLiteralLike(
de.moduleSpecifier)||de.exportClause&&!me.default.isNamedExports(de.exportClause))continue;let xe=V(de.moduleSpecifier,Pe);!xe||!y(i,xe)||ce.push({target:xe,names:de.
exportClause&&new Map(de.exportClause.elements.map(ke=>[ke.name.text,(ke.propertyName??ke.name).text]))})}return ce}for(let fe of C){let ce=function(he,Pe,de){let xe=l(
he),ke=$.get(xe);ke||(ke=new Map,$.set(xe,ke)),(Pe===de||!ke.has(Pe))&&ke.set(Pe,de)};var le=ce;let $=new Map,Z=N.get(l(fe));for(let{target:he,names:Pe}of ae(fe))
if(Pe){for(let[de,xe]of Pe)if(!(Z&&!Z.has(de))){ce(he,xe,de);for(let ke of ae(he)){let nt=ke.names?ke.names.get(xe):xe;nt&&ce(ke.target,nt,de)}}}oe.set(fe,$)}return oe}
function re(ie,ae,le){let fe=g.getSymbolAtLocation(ie),$=[];if(fe&&fe.flags&me.default.SymbolFlags.Module)for(let Z of g.getExportsOfModule(fe)){if(!ae.includes(
Z.name))continue;let ce=Z.flags&me.default.SymbolFlags.Alias?g.getAliasedSymbol(Z):Z,he=ce.declarations?.[0]?.getSourceFile().fileName;he&&y(i,he)&&l(he)!==le&&
$.push({imported:Z.name,original:ce.name,key:l(he)})}return $}return function(ae){function le($,Z=[]){let ce=V($,ae);if(!ce||!y(i,ce))return;let he=l(ce);if(M.has(
he)){let de=N.get(he);if(!de||Z.length&&Z.every(xe=>de.has(xe)))return;F(ae,$,`Only named public exports are supported from ${T(ce)}.`,`Use named imports or re-\
exports of: ${[...de].join(", ")}.`);return}let Pe="Use a public API where available, or request a public export for this dependency.";if(Z.length){let de=new Map,
xe=re($,Z,he),ke;for(let[se,ue]of Q()){let Ie=l(se),Be=N.get(Ie),We=new Map(ue.get(he));for(let{imported:$e,original:rt,key:Ne}of xe){let B=Ne===Ie?rt:ue.get(Ne)?.
get(rt);B&&(!Be||Be.has(B))&&!We.has($e)&&We.set($e,B)}if(!Z.some($e=>We.has($e)))continue;let ht=dt.default.relative(dt.default.dirname(ae.fileName),se).split(
dt.default.sep).join("/").replace(/\.ts$/,""),we=ht.startsWith("../")?ht:"./"+ht,It=($.text.endsWith(".js")?[we+".js",we]:[we,we+".js"]).find($e=>{let rt=q($e,ae,
$);return rt!==void 0&&l(rt)===Ie});It&&(Ie!==te?de.set(It,We):Z.every($e=>We.has($e))&&(ke=It))}let nt=[...de].find(([,se])=>Z.every(ue=>se.has(ue))),Dt=Z.map(
se=>[...de].find(([,ue])=>ue.has(se)));if(nt){let[se,ue]=nt,Ie=Z.map(Be=>ue.get(Be)===Be?Be:`${ue.get(Be)} as ${Be}`);Pe=Z.every(Be=>ue.get(Be)===Be)?`Import th\
e same names from '${se}' instead.`:`Use the public exports { ${Ie.join(", ")} } from '${se}'. Keep your local aliases.`}else Dt.every(se=>se!==void 0)?Pe="Spli\
t the import by feature: "+Dt.map(([se,ue],Ie)=>`${ue.get(Z[Ie])} from '${se}'`).join(", ")+".":ke&&(Pe=`Use '${ke}' only if the app resolves all specialist dep\
endencies. Otherwise request a feature entry.`)}F(ae,$,`Import resolves to internal generated file ${T(ce)}.`,Pe)}function fe($){if(me.default.isImportDeclaration(
$)&&me.default.isStringLiteralLike($.moduleSpecifier)){let Z=$.importClause?.namedBindings;le($.moduleSpecifier,Z&&me.default.isNamedImports(Z)&&!$.importClause?.
name?Z.elements.map(ce=>(ce.propertyName??ce.name).text):[])}if(me.default.isExportDeclaration($)&&$.moduleSpecifier&&me.default.isStringLiteralLike($.moduleSpecifier)){
let Z=$.exportClause;le($.moduleSpecifier,Z&&me.default.isNamedExports(Z)?Z.elements.map(ce=>(ce.propertyName??ce.name).text):[])}if(me.default.isImportTypeNode(
$)&&me.default.isLiteralTypeNode($.argument)&&me.default.isStringLiteralLike($.argument.literal)){let Z=$.qualifier;for(;Z&&me.default.isQualifiedName(Z);)Z=Z.left;
le($.argument.literal,Z?[Z.text]:[])}me.default.isCallExpression($)&&$.expression.kind===me.default.SyntaxKind.ImportKeyword&&$.arguments[0]&&me.default.isStringLiteralLike(
$.arguments[0])&&le($.arguments[0]),me.default.isImportEqualsDeclaration($)&&me.default.isExternalModuleReference($.moduleReference)&&$.moduleReference.expression&&
me.default.isStringLiteralLike($.moduleReference.expression)&&le($.moduleReference.expression),me.default.forEachChild($,fe)}fe(ae)}}var ne=De(_t(),1);function bo(f,i,r){if(!r||!ne.default.isForStatement(f)||i.statements.at(-2)!==f||!ne.default.isThrowStatement(i.statements.at(-1)))return;let s=Q=>{
for(;ne.default.isParenthesizedExpression(Q)||ne.default.isAsExpression(Q)||ne.default.isTypeAssertionExpression(Q)||ne.default.isNonNullExpression(Q)||ne.default.
isSatisfiesExpression(Q);)Q=Q.expression;return Q},u=(Q,re)=>r.getSymbolAtLocation(Q)===r.getSymbolAtLocation(re)&&!!r.getSymbolAtLocation(Q),c=f.initializer,g=f.
condition,l=f.incrementor;if(!c||!ne.default.isVariableDeclarationList(c)||!(c.flags&ne.default.NodeFlags.Let)||c.declarations.length!==1)return;let y=c.declarations[0];
if(!ne.default.isIdentifier(y.name)||!y.initializer||!ne.default.isNumericLiteral(y.initializer)||Number(y.initializer.text)!==0||!g||!ne.default.isBinaryExpression(
g)||g.operatorToken.kind!==ne.default.SyntaxKind.LessThanToken||!ne.default.isIdentifier(g.left)||!u(g.left,y.name))return;let T=s(g.right);if(!ne.default.isPropertyAccessExpression(
T)||T.name.text!=="length"||!ne.default.isIdentifier(T.expression)||!l||!(ne.default.isPostfixUnaryExpression(l)||ne.default.isPrefixUnaryExpression(l))||l.operator!==
ne.default.SyntaxKind.PlusPlusToken||!ne.default.isIdentifier(l.operand)||!u(l.operand,y.name)||!ne.default.isBlock(f.statement)||f.statement.statements.length!==
2)return;let[b,F]=f.statement.statements;if(!b||!ne.default.isVariableStatement(b)||!(b.declarationList.flags&ne.default.NodeFlags.Const)||b.declarationList.declarations.
length!==1)return;let C=b.declarationList.declarations[0];if(!ne.default.isIdentifier(C.name)||!C.initializer)return;let M=s(C.initializer);if(!ne.default.isElementAccessExpression(
M)||!ne.default.isIdentifier(M.expression)||!u(M.expression,T.expression)||!ne.default.isIdentifier(M.argumentExpression)||!u(M.argumentExpression,y.name)||!F||
!ne.default.isIfStatement(F)||F.elseStatement)return;let te=s(F.expression);if(!ne.default.isBinaryExpression(te)||te.operatorToken.kind!==ne.default.SyntaxKind.
EqualsEqualsEqualsToken||!ne.default.isIdentifier(te.left)||!ne.default.isIdentifier(te.right))return;let N=u(te.left,C.name)?te.right:u(te.right,C.name)?te.left:
void 0;if(!N||u(N,C.name)||u(N,y.name))return;let V=r.getSymbolAtLocation(N)?.valueDeclaration;if(!V||!(ne.default.isParameter(V)||ne.default.isVariableDeclaration(
V)))return;let q=F.thenStatement;if(ne.default.isBlock(q)){if(q.statements.length!==1)return;q=q.statements[0]}if(!ne.default.isReturnStatement(q)||!q.expression)
return;let oe=s(q.expression);if(!(!ne.default.isIdentifier(oe)||!u(oe,C.name)))return{collection:T.expression,input:N}}var ve=require("./application.cjs");var So={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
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
eAreNoAvailableSteps":{},"uiFoundation.yearPicker.formattedYear":{year:["number"]}};var vn=require("./i18n.cjs");function os(f){function i(s,u,c){return s instanceof X.TmplAstElement&&s.name===u&&!s.inputs.length&&!s.outputs.length&&!s.references.
length&&s.attributes.length===Object.keys(c).length&&Object.entries(c).every(([g,l])=>s.attributes.some(y=>y.name===g&&y.value===l))}if(!i(f,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||f.children.length!==
1)return!1;let r=f.children[0];return i(r,":svg:path",{d:"m6 9 6 6 6-6"})&&!r.children.length}var At=new Set(["node_modules",".git",".agents","dist","build","co\
verage","artifacts"]),ss=new Set([".ts",".html",".css",".scss"]),Fe=Symbol("unknown"),G=(f,i)=>i===f||!I.default.relative(f,i).startsWith(".."+I.default.sep)&&I.default.
relative(f,i)!==".."&&!I.default.isAbsolute(I.default.relative(f,i)),Lt=(f,i)=>I.default.relative(f,i).split(I.default.sep).join("/");function Ye(f,i,r,s,u,c){let g=f.
text.slice(0,Math.max(0,f.offset)),l=g.split(`
`).length,y=g.length-g.lastIndexOf(`
`);return{file:f.file,line:l,column:y,rule:i,severity:r,message:s,suggestion:u,source:c??f.text.slice(f.offset).split(`
`)[0]??""}}var gt=new WeakSet,To=new WeakMap,Xn=new WeakMap;function Co(f){if(!f.dynamic&&f.values.length===1)return f.values[0];let i=f.dynamic?[...f.values,Fe]:
f.values;return i.length?(gt.add(i),To.set(i,f),i):Fe}function Zn(f){return f===Fe?{values:[],dynamic:!0}:Array.isArray(f)&&gt.has(f)?To.get(f)??{values:Ae(f).filter(
i=>i!==Fe),dynamic:f.includes(Fe)}:{values:[f],dynamic:!1}}function Qe(f){return f===Fe?!0:Array.isArray(f)&&gt.has(f)?f.some(Qe):!!f}var He=f=>({values:f.flatMap(
i=>i.values),dynamic:f.some(i=>i.dynamic),fragments:f.some(i=>i.fragments),completeValues:f.flatMap(Ge)});function Ae(f){return f.flatMap(i=>Array.isArray(i)&&gt.
has(i)?Ae(i):[i])}function Ge(f){return Ae(f.fragments?f.completeValues??[]:f.values)}function Fn(f,i,r){let s=Ae(f.values).filter(y=>y!==Fe),u=y=>r==="&&"?!!y:
r==="||"?!y:y==null,c=s.filter(y=>!u(y)),g=f.dynamic||s.some(u),l=He([{...f,values:c,completeValues:Ge(f).filter(y=>!u(y))},...g?[i()]:[]]);return{...l,dynamic:f.
dynamic||l.dynamic}}function Ao(f,i,r){let s=Ae(f.values).filter(c=>c!==Fe);return He([...f.dynamic||s.some(c=>!!c)?[i()]:[],...f.dynamic||s.some(c=>!c)?[r()]:[]])}
function Ze(f){return f==null||["string","number","boolean"].includes(typeof f)}function ei(f,i){let r=[],s=!1;for(let g of Ae(f.values))for(let l of Ae(i.values)){
if(!Ze(g)||!Ze(l)){s=!0;continue}let y=typeof g=="string"||typeof l=="string"?String(g)+String(l):Number(g)+Number(l);typeof y=="number"&&!Number.isFinite(y)?s=
!0:r.push(y)}let u=f.dynamic||i.dynamic||s||!r.length||r.length>128,c=[];for(let g of Ge(f))for(let l of Ge(i))if(Ze(g)&&Ze(l)){let y=typeof g=="string"||typeof l==
"string"?String(g)+String(l):Number(g)+Number(l);(typeof y!="number"||Number.isFinite(y))&&c.push(y)}return u&&r.push(...f.values,...i.values),{values:r.slice(0,
128),dynamic:u,fragments:u,completeValues:c.slice(0,128)}}function vo(f){return t.default.isBinaryExpression(f)&&f.operatorToken.kind>=t.default.SyntaxKind.FirstAssignment&&
f.operatorToken.kind<=t.default.SyntaxKind.LastAssignment}function as(f){return(t.default.isPrefixUnaryExpression(f)||t.default.isPostfixUnaryExpression(f))&&(f.
operator===t.default.SyntaxKind.PlusPlusToken||f.operator===t.default.SyntaxKind.MinusMinusToken)}function pe(f){if(f&&(t.default.isIdentifier(f)||t.default.isStringLiteralLike(
f)||t.default.isNumericLiteral(f)))return f.text}function ze(f,i,r=new Set){if(r.has(f))return;if(r=new Set(r).add(f),t.default.isStringLiteralLike(f)||t.default.
isNumericLiteral(f))return f.text;if(t.default.isParenthesizedExpression(f)||t.default.isAsExpression(f)||t.default.isNonNullExpression(f)||t.default.isSatisfiesExpression(
f))return ze(f.expression,i,r);if(t.default.isBinaryExpression(f)&&f.operatorToken.kind===t.default.SyntaxKind.PlusToken){let c=ze(f.left,i,r),g=ze(f.right,i,r);
return c!==void 0&&g!==void 0?c+g:void 0}let s=i?.getSymbolAtLocation(f);s&&s.flags&t.default.SymbolFlags.Alias&&(s=i?.getAliasedSymbol(s));let u=s?.valueDeclaration;
return u&&t.default.isVariableDeclaration(u)&&t.default.isVariableDeclarationList(u.parent)&&u.parent.flags&t.default.NodeFlags.Const&&u.initializer?ze(u.initializer,
i,r):void 0}function Ee(f,i){if(t.default.isPropertyAccessExpression(f))return{receiver:f.expression,name:f.name.text};if(t.default.isElementAccessExpression(f))
return{receiver:f.expression,name:f.argumentExpression?ze(f.argumentExpression,i):void 0}}function mt(f){return t.default.canHaveDecorators(f)?t.default.getDecorators(
f)??[]:[]}function Lo(f,i){for(let r of i.statements){if(!t.default.isImportDeclaration(r)||!t.default.isStringLiteral(r.moduleSpecifier))continue;let s=r.importClause?.
namedBindings;if(s&&t.default.isNamedImports(s)&&t.default.isIdentifier(f)){let u=s.elements.find(c=>c.name.text===f.text);if(u)return{module:r.moduleSpecifier.
text,export:u.propertyName?.text??u.name.text}}if(s&&t.default.isNamespaceImport(s)&&t.default.isPropertyAccessExpression(f)&&t.default.isIdentifier(f.expression)&&
s.name.text===f.expression.text)return{module:r.moduleSpecifier.text,export:f.name.text}}}function Me(f,i,r){let s=Lo(f,i),u=s?.module==="@angular/core"?s.export:
void 0;if(u&&r){let c=t.default.isPropertyAccessExpression(f)?f.expression:f;r.getSymbolAtLocation(c)?.declarations?.some(l=>t.default.isImportSpecifier(l)||t.default.
isNamespaceImport(l)||t.default.isImportClause(l))||(u=void 0)}if(!u&&r){let c=r.getSymbolAtLocation(t.default.isPropertyAccessExpression(f)?f.name:f),g=new Set;
for(;c&&!g.has(c)&&g.size<32;){if(g.add(c),c.declarations?.some(l=>l.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){u=
c.name;break}for(let l of c.declarations??[]){let y=t.default.isImportSpecifier(l)?l.parent.parent.parent:t.default.isExportSpecifier(l)?l.parent.parent:void 0;
y&&(t.default.isImportDeclaration(y)||t.default.isExportDeclaration(y))&&y.moduleSpecifier&&t.default.isStringLiteral(y.moduleSpecifier)&&y.moduleSpecifier.text===
"@angular/core"&&(t.default.isImportSpecifier(l)||t.default.isExportSpecifier(l))&&(u=l.propertyName?.text??l.name.text)}if(u||!(c.flags&t.default.SymbolFlags.Alias))
break;c=r.getImmediateAliasedSymbol(c)}}return u}function Po(f,i,r){let s=Me(f,i,r);if(s==="Component")return"component";if(s==="Directive")return"directive"}var xo=new WeakMap,
wo=new Map([[X.ASTWithSource,"ASTWithSource"],[X.LiteralPrimitive,"LiteralPrimitive"],[X.LiteralArray,"LiteralArray"],[X.LiteralMap,"LiteralMap"],[X.Conditional,
"Conditional"],[X.Binary,"Binary"],[X.PropertyRead,"PropertyRead"],[X.Call,"Call"],[X.Interpolation,"Interpolation"],[X.PrefixNot,"PrefixNot"]]);function Pt(f){
let i=xo.get(f);if(i)return i;i=[];function r(s){t.default.isClassDeclaration(s)&&i.push(s),t.default.forEachChild(s,r)}return r(f),xo.set(f,i),i}function tt(f,i){
for(let r of mt(f)){if(!t.default.isCallExpression(r.expression))continue;let s=Po(r.expression.expression,f.getSourceFile(),i);if(s&&r.expression.arguments[0])
return{kind:s,expression:r.expression.arguments[0]}}}var Sn=class f{constructor(i,r=[],s=new Map,u=new Map,c=[],g=new Map){this.checker=i;this.libraries=r;this.
bindings=s;this.ranges=u;this.sources=c;this.builtinIntegrity=g}checker;libraries;bindings;ranges;sources;builtinIntegrity;referenceCache=new WeakMap;referenceState={
indexed:new Set,bySymbol:new Map};computedOwnerEscapeCache=new WeakMap;ownerExposure={indexed:!1,owners:new Set};methodReplacementState={indexed:!1,writes:[],byMethod:new WeakMap};symbol(i){
return t.default.isIdentifier(i)&&t.default.isShorthandPropertyAssignment(i.parent)&&i.parent.name===i?this.checker?.getShorthandAssignmentValueSymbol(i.parent):
this.checker?.getSymbolAtLocation(t.default.isPropertyAccessExpression(i)?i.name:i)}computedValue(i,r=new Set){if(!i||!t.default.isCallExpression(i)||Me(i.expression,
i.getSourceFile(),this.checker)!=="computed")return{values:[],dynamic:!0};let s=i.arguments[0];return!s||!t.default.isArrowFunction(s)||s.parameters.length?{values:[],
dynamic:!0}:t.default.isBlock(s.body)?this.blockValue(s.body,r):this.evaluate(s.body,r)}fork(){let i=new f(this.checker,this.libraries,new Map(this.bindings),new Map(
[...this.ranges].map(([r,s])=>[r,{...s}])),this.sources,this.builtinIntegrity);return i.referenceCache=this.referenceCache,i.referenceState=this.referenceState,
i.computedOwnerEscapeCache=this.computedOwnerEscapeCache,i.ownerExposure=this.ownerExposure,i.methodReplacementState=this.methodReplacementState,i}unwrapped(i){
for(;t.default.isParenthesizedExpression(i)||t.default.isAsExpression(i)||t.default.isTypeAssertionExpression(i)||t.default.isNonNullExpression(i)||t.default.isSatisfiesExpression(
i);)i=i.expression;return i}standard(i,r){let s=this.symbol(i);return s?.name===r&&!!s.declarations?.some(u=>this.libraries.some(c=>G(c,u.getSourceFile().fileName)))}ownInstanceFieldWrite(i){
if(!t.default.isPropertyAccessExpression(i)||i.expression.kind!==t.default.SyntaxKind.ThisKeyword)return!1;let r=i;for(;r.parent&&!t.default.isClassDeclaration(
r.parent);)if(r=r.parent,t.default.isFunctionExpression(r)||t.default.isFunctionDeclaration(r))return!1;let s=r.parent;return!!s&&t.default.isClassDeclaration(s)&&
!s.heritageClauses?.length&&s.members.some(u=>t.default.isPropertyDeclaration(u)&&pe(u.name)===i.name.text)}unknownIntrinsicMember(i,r){if(!t.default.isElementAccessExpression(
i)||ze(i.argumentExpression,this.checker)!==void 0)return!1;let s=this.unwrapped(i.expression),u=8;for(;t.default.isIdentifier(s)&&u-- >0;){let y=this.symbol(s)?.
valueDeclaration;if(!y||!t.default.isVariableDeclaration(y)||!y.initializer)break;s=this.unwrapped(y.initializer)}let c=this.checker?.getTypeAtLocation(s);if(r===
"Array"?t.default.isArrayLiteralExpression(s)||!!c&&!!this.checker?.isArrayType(c):t.default.isRegularExpressionLiteral(s)||c?.getSymbol()?.name==="RegExp")return!0;
let l=i;for(;(t.default.isParenthesizedExpression(l.parent)||t.default.isAsExpression(l.parent)||t.default.isNonNullExpression(l.parent))&&l.parent.expression===
l;)l=l.parent;return!!c&&!!(c.flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown))&&t.default.isCallExpression(l.parent)&&l.parent.arguments.includes(l)&&
!!Ee(l.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(Ee(l.parent.expression,this.checker).name??"")}builtinIntact(i){
let r=this.builtinIntegrity.get(i);if(r!==void 0)return r;let s=!0,u=c=>{if(!s||t.default.isTypeNode(c))return;t.default.isIdentifier(c)&&["Function","eval"].includes(
c.text)&&this.standard(c,c.text)&&(s=!1);let g=Ee(c,this.checker);if(g?.name&&["constructor","eval","Function"].includes(g.name)&&(s=!1),t.default.isCallExpression(
c)){let l=Ee(c.expression,this.checker);if(l?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(l.name)&&c.arguments[0]){let y=c.arguments[0],
T=8;for(;t.default.isIdentifier(y)&&T-- >0;){let b=this.symbol(y)?.valueDeclaration;if(!b||!t.default.isVariableDeclaration(b)||!b.initializer)break;y=this.unwrapped(
b.initializer)}this.unknownIntrinsicMember(y,i==="Array"?"Array":"RegExp")&&(s=!1)}}if(i==="Array"){let l=Ee(c,this.checker),y=l?.name;if(y&&["includes","map","\
filter","some","every","find"].includes(y)&&this.written(this.accessUse(c))&&!this.ownInstanceFieldWrite(c)&&(s=!1),this.unknownIntrinsicMember(c,"Array")&&(s=!1),
y&&["constructor","__proto__","prototype"].includes(y)&&!(y==="prototype"&&l&&this.standard(l.receiver,"Object"))&&(s=!1),l&&this.standard(l.receiver,"Object")&&
(y===void 0||["getPrototypeOf","setPrototypeOf"].includes(y))&&(s=!1),y&&["getPrototypeOf","setPrototypeOf"].includes(y)&&(s=!1),t.default.isIdentifier(c)&&c.text===
"Object"&&this.standard(c,"Object")&&this.accessUse(c)===c&&(s=!1),t.default.isBindingElement(c)){let T=c.propertyName?t.default.isComputedPropertyName(c.propertyName)?
ze(c.propertyName.expression,this.checker):pe(c.propertyName):pe(c.name);(T===void 0?c.propertyName&&t.default.isComputedPropertyName(c.propertyName):["construc\
tor","prototype","__proto__"].includes(T))&&(s=!1)}if(t.default.isIdentifier(c)&&c.text==="Reflect"&&this.standard(c,"Reflect")&&(s=!1),t.default.isCallExpression(
c)){let T=Ee(c.expression,this.checker);if(T?.name==="defineProperty"&&this.standard(T.receiver,"Object")&&c.arguments[1]){let b=ze(c.arguments[1],this.checker);
(b===void 0||["includes","map","filter","some","every","find"].includes(b))&&(s=!1)}}}if(t.default.isIdentifier(c)&&c.text===i&&this.standard(c,i)){let l=this.accessUse(
c),y=!!this.checker&&!!(this.checker.getTypeAtLocation(l).flags&(t.default.TypeFlags.NumberLike|t.default.TypeFlags.StringLike|t.default.TypeFlags.BooleanLike)),
T=t.default.isCallExpression(l.parent)&&l.parent.expression===l||t.default.isNewExpression(l.parent)&&l.parent.expression===l,b=t.default.isPropertyAccessExpression(
l)&&l.expression===c&&!!this.checker?.getTypeAtLocation(l).getCallSignatures().length,F=l.parent,C=i==="Number"&&l===c&&t.default.isCallExpression(F)&&F.arguments.
includes(l)&&t.default.isPropertyAccessExpression(F.expression)&&["map","filter","some","every","find"].includes(F.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(F.expression.expression))&&!!this.symbol(F.expression)?.declarations?.some(M=>this.libraries.some(te=>G(te,M.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(l)||!y&&!T&&!b&&!C)&&(s=!1)}t.default.forEachChild(c,u)};for(let c of this.sources)u(c);return this.builtinIntegrity.
set(i,s),s}nativeIntact(i){return this.builtinIntact(i)}hasOwnCall(i){return t.default.isCallExpression(i)&&t.default.isPropertyAccessExpression(i.expression)&&
i.expression.name.text==="hasOwn"&&this.standard(i.expression.expression,"Object")&&this.builtinIntact("Object")&&i.arguments.length===2}refine(i,r,s){if(i=this.
unwrapped(i),t.default.isPrefixUnaryExpression(i)&&i.operator===t.default.SyntaxKind.ExclamationToken){this.refine(i.operand,!r,s);return}if(t.default.isBinaryExpression(
i)&&(i.operatorToken.kind===t.default.SyntaxKind.BarBarToken&&!r||i.operatorToken.kind===t.default.SyntaxKind.AmpersandAmpersandToken&&r)){this.refine(i.left,r,
s),this.refine(i.right,r,s);return}if(t.default.isBinaryExpression(i)&&t.default.isTypeOfExpression(this.unwrapped(i.left))&&t.default.isStringLiteralLike(i.right)&&
i.right.text==="string"&&([t.default.SyntaxKind.EqualsEqualsEqualsToken,t.default.SyntaxKind.EqualsEqualsToken].includes(i.operatorToken.kind)&&r||[t.default.SyntaxKind.
ExclamationEqualsEqualsToken,t.default.SyntaxKind.ExclamationEqualsToken].includes(i.operatorToken.kind)&&!r)){let b=this.unwrapped(this.unwrapped(i.left).expression),
F=t.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;F&&(t.default.isParameter(F)||t.default.isVariableDeclaration(F))&&!this.references(F).some(
C=>this.written(this.accessUse(C)))&&this.ranges.set(F,{...this.ranges.get(F),string:!0})}let u,c,g,l=!1;if(r&&t.default.isCallExpression(i)&&t.default.isPropertyAccessExpression(
i.expression)&&i.expression.name.text==="isSafeInteger"&&this.standard(i.expression.expression,"Number")&&this.builtinIntact("Number")&&i.arguments.length===1&&
(u=i.arguments[0],l=!0),t.default.isBinaryExpression(i)){let b=i.operatorToken.kind,F=this.evaluate(i.right,s);if(!F.dynamic&&F.values.length===1&&typeof F.values[0]==
"number"){let C=F.values[0];u=i.left,r||(b={[t.default.SyntaxKind.LessThanToken]:t.default.SyntaxKind.GreaterThanEqualsToken,[t.default.SyntaxKind.LessThanEqualsToken]:t.default.
SyntaxKind.GreaterThanToken,[t.default.SyntaxKind.GreaterThanToken]:t.default.SyntaxKind.LessThanEqualsToken,[t.default.SyntaxKind.GreaterThanEqualsToken]:t.default.
SyntaxKind.LessThanToken}[b]??t.default.SyntaxKind.Unknown),b===t.default.SyntaxKind.LessThanToken?g=Math.ceil(C)-1:b===t.default.SyntaxKind.LessThanEqualsToken?
g=Math.floor(C):b===t.default.SyntaxKind.GreaterThanToken?c=Math.floor(C)+1:b===t.default.SyntaxKind.GreaterThanEqualsToken?c=Math.ceil(C):u=void 0}}if(u){let b=this.
unwrapped(u),F=t.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;if(F&&(t.default.isParameter(F)||t.default.isVariableDeclaration(F))&&!this.references(
F).some(C=>this.written(this.accessUse(C)))){let C={...this.ranges.get(F)};if(l&&(C.integer=!0),c!==void 0&&(C.min=Math.max(C.min??-1/0,c)),g!==void 0&&(C.max=Math.
min(C.max??1/0,g)),this.ranges.set(F,C),C.integer&&Number.isSafeInteger(C.min)&&Number.isSafeInteger(C.max)&&C.max-C.min<128){let M=Array.from({length:Math.max(
0,C.max-C.min+1)},(N,V)=>C.min+V),te=this.bindings.get(F);this.bindings.set(F,{values:te&&!te.dynamic?te.values.filter(N=>M.includes(N)):M,dynamic:!1})}}}if(!r||
!t.default.isCallExpression(i))return;let y,T;if(t.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Ar\
ray")&&i.arguments.length===1){let b=this.evaluate(i.expression.expression,s);!b.dynamic&&b.values.every(F=>Array.isArray(F)&&!gt.has(F)&&F.every(C=>typeof C=="\
string"||typeof C=="number"))&&(y=i.arguments[0],T={values:b.values.flatMap(F=>F),dynamic:!1})}else if(this.hasOwnCall(i)){let b=this.evaluate(i.arguments[0],s),
F=this.unwrapped(i.arguments[1]),C=t.default.isIdentifier(F)?this.symbol(F)?.valueDeclaration:void 0,M=this.evaluate(F,s);(C&&this.ranges.get(C)?.string||!M.dynamic&&
M.values.length>0&&M.values.every(N=>typeof N=="string"))&&!b.dynamic&&b.values.every(N=>!!N&&typeof N=="object"&&!Array.isArray(N))&&(y=i.arguments[1],T={values:b.
values.flatMap(N=>Object.keys(N)),dynamic:!1})}if(y&&T){y=this.unwrapped(y);let b=t.default.isIdentifier(y)?this.symbol(y)?.valueDeclaration:void 0;if(b&&(t.default.
isParameter(b)||t.default.isVariableDeclaration(b))&&!this.references(b).some(F=>this.written(this.accessUse(F)))){let F=this.bindings.get(b);this.bindings.set(
b,F&&!F.dynamic?{values:F.values.filter(C=>T.values.includes(C)),dynamic:!1}:T)}}}blockValue(i,r){let s=[],u=256,c=(l,y)=>{let T=y;for(let b of l){let F=[];for(let C of T){
if(--u<0){s.push({values:[],dynamic:!0});continue}let M=C.evaluator,te=bo(b,i,this.checker);if(te){let N=M.evaluate(te.collection,r),V=N.values.filter(ie=>Array.
isArray(ie)&&!gt.has(ie)),q=V.flat().filter(Ze),oe=!N.dynamic&&V.length===N.values.length&&V.length>0&&V.every(ie=>ie.length<=32&&ie.every(Ze)),Q=M.evaluate(te.
input,r),re=Q.dynamic?q:q.filter(ie=>Ae(Q.values).some(ae=>ie===ae));s.push({values:re,dynamic:!oe||C.uncertain}),F.push({...C,uncertain:C.uncertain||!oe});continue}
if(t.default.isReturnStatement(b)){let N=b.expression?M.evaluate(b.expression,r):{values:[void 0],dynamic:!1};s.push({...N,dynamic:N.dynamic||C.uncertain})}else if(!t.default.
isThrowStatement(b))if(t.default.isBlock(b))F.push(...c(b.statements,[C]));else if(t.default.isIfStatement(b)){let N=M.evaluate(b.expression,r),V=Ae(N.values).filter(
q=>q!==Fe);for(let q of[!0,!1]){if(!N.dynamic&&!V.some(re=>!!re===q))continue;let oe={evaluator:M.fork(),uncertain:C.uncertain};oe.evaluator.refine(b.expression,
q,r);let Q=q?b.thenStatement:b.elseStatement;F.push(...Q?c(t.default.isBlock(Q)?Q.statements:[Q],[oe]):[oe])}}else if(t.default.isVariableStatement(b)&&b.declarationList.
flags&t.default.NodeFlags.Const&&b.declarationList.declarations.every(N=>t.default.isIdentifier(N.name))){for(let N of b.declarationList.declarations)M.bindings.
set(N,M.declarationValue(N,r));F.push(C)}else{let N=V=>{t.default.isFunctionLike(V)||t.default.isClassDeclaration(V)||t.default.isClassExpression(V)||(t.default.
isReturnStatement(V)&&V.expression&&s.push({...M.evaluate(V.expression,r),dynamic:!0}),t.default.forEachChild(V,N))};N(b);for(let[V,q]of M.bindings)M.bindings.set(
V,{...q,dynamic:!0});F.push({evaluator:M,uncertain:!0})}}T=F}return T},g=c(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return g.length&&s.push({values:[
void 0],dynamic:g.some(l=>l.uncertain)}),s.length?He(s):{values:[],dynamic:!1}}argumentValue(i,r){let s=r.dynamic;for(let u of this.references(i)){let c=!1,g=u;
for(;g.parent&&g.parent!==i.parent;){if(g=g.parent,t.default.isTryStatement(g)||t.default.isFunctionLike(g)){c=!1;break}t.default.isThrowStatement(g)&&(c=!0)}if(!c&&
(this.written(this.accessUse(u))&&(s=!0),r.values.some(l=>!!l&&typeof l=="object"))){let l=u.parent;!(t.default.isPropertyAccessExpression(l)&&l.expression===u&&
["includes","join"].includes(l.name.text)&&t.default.isCallExpression(l.parent)&&l.parent.expression===l&&this.builtinIntact("Array")&&r.values.every(T=>Array.isArray(
T)&&T.every(b=>b===null||["string","number","boolean","undefined"].includes(typeof b))))&&this.objectReferenceUnsafe(u,r)&&(s=!0)}}return{...r,dynamic:s}}methodReplacementConstructor(i,r,s=new Set){
if(i=this.unwrapped(i),s.has(i)||s.size>8)return!1;s=new Set(s).add(i);let u=this.symbol(i);u&&u.flags&t.default.SymbolFlags.Alias&&(u=this.checker?.getAliasedSymbol(
u));let c=u?.valueDeclaration;return c===r?!this.references(r).some(g=>this.written(this.accessUse(g))):!!c&&t.default.isVariableDeclaration(c)&&t.default.isVariableDeclarationList(
c.parent)&&!!(c.parent.flags&t.default.NodeFlags.Const)&&!this.references(c).some(g=>this.written(g))&&!!c.initializer&&this.methodReplacementConstructor(c.initializer,
r,s)}methodReplacementReceiver(i,r,s=new Set){if(i=this.unwrapped(i),!this.checker||s.has(i)||s.size>8)return!1;if(s=new Set(s).add(i),t.default.isIdentifier(i)){
let l=this.symbol(i)?.valueDeclaration;if(l&&this.references(l).some(y=>this.written(y)))return!1;if(l&&t.default.isVariableDeclaration(l)&&t.default.isVariableDeclarationList(
l.parent)&&l.parent.flags&t.default.NodeFlags.Const&&l.initializer)return this.methodReplacementReceiver(l.initializer,r,s);if(!l||!t.default.isParameter(l))return!1}else{
if(t.default.isNewExpression(i))return t.default.isClassDeclaration(r.parent)&&this.methodReplacementConstructor(i.expression,r.parent);if(i.kind===t.default.SyntaxKind.
ThisKeyword){let l=i.parent;for(;l&&!t.default.isClassDeclaration(l)&&!t.default.isClassExpression(l);){if(t.default.isFunctionDeclaration(l)||t.default.isFunctionExpression(
l)||t.default.canHaveModifiers(l)&&t.default.getModifiers(l)?.some(y=>y.kind===t.default.SyntaxKind.StaticKeyword))return!1;l=l.parent}if(!l)return!1}else return!1}
let u=pe(r.name),c=this.checker.getTypeAtLocation(i);return!u||c.flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown)||c.getConstructSignatures().length?
!1:this.checker.getPropertyOfType(c,u)?.valueDeclaration===r}methodReplacementCallable(i,r=new Set){if(i=this.unwrapped(i),r.has(i)||r.size>8)return;if(r=new Set(
r).add(i),t.default.isArrowFunction(i)||t.default.isFunctionExpression(i))return i;if(!t.default.isIdentifier(i))return;let s=this.symbol(i);s&&s.flags&t.default.
SymbolFlags.Alias&&(s=this.checker?.getAliasedSymbol(s));let u=s?.valueDeclaration;if(!(!u||u.getSourceFile().isDeclarationFile||this.references(u).some(c=>this.
written(c)))){if(t.default.isFunctionDeclaration(u))return u.body?u:void 0;if(t.default.isVariableDeclaration(u)&&t.default.isVariableDeclarationList(u.parent)&&
u.parent.flags&t.default.NodeFlags.Const&&u.initializer){let c=g=>{for(let l=g.parent;l;l=l.parent){if(t.default.isPropertyDeclaration(l)&&!l.modifiers?.some(y=>y.
kind===t.default.SyntaxKind.StaticKeyword))return l;if(t.default.isFunctionLike(l)){if((t.default.isArrowFunction(l)||t.default.isFunctionExpression(l))&&t.default.
isExternalModule(l.getSourceFile())&&!l.asteriskToken&&!l.modifiers?.some(y=>y.kind===t.default.SyntaxKind.AsyncKeyword)){let y=l;for(;(t.default.isParenthesizedExpression(
y.parent)||t.default.isAsExpression(y.parent)||t.default.isTypeAssertionExpression(y.parent)||t.default.isNonNullExpression(y.parent)||t.default.isSatisfiesExpression(
y.parent))&&y.parent.expression===y;)y=y.parent;let T=t.default.isCallExpression(y.parent)&&y.parent.expression===y,b=!1;if(T&&t.default.isFunctionExpression(l)&&
!l.name){let F=C=>{t.default.isIdentifier(C)&&C.text==="arguments"&&(b=!0),b||t.default.forEachChild(C,F)};F(l)}if(T&&(!t.default.isFunctionExpression(l)||!l.name&&
!b))continue}return l}if(t.default.isSourceFile(l))return l}return g.getSourceFile()};return u.getSourceFile()===i.getSourceFile()&&i.getStart()<u.getEnd()&&c(u)===
c(i)?void 0:this.methodReplacementCallable(u.initializer,r)}}}methodReplacements(i){let r=this.methodReplacementState,s=r.byMethod.get(i);if(s)return s;if(!r.indexed){
r.indexed=!0;let g=l=>{if(!t.default.isTypeNode(l)){if(t.default.isBinaryExpression(l)&&l.operatorToken.kind===t.default.SyntaxKind.EqualsToken){let y=Ee(this.unwrapped(
l.left),this.checker);y&&r.writes.push({...y,value:l.right})}if(t.default.isCallExpression(l)&&l.arguments.length===2){let y=Ee(this.unwrapped(l.expression),this.
checker),T=this.unwrapped(l.arguments[1]);if(y?.name==="assign"&&this.standard(this.unwrapped(y.receiver),"Object")&&this.builtinIntact("Object")&&t.default.isObjectLiteralExpression(
T)&&T.properties.every(b=>(t.default.isPropertyAssignment(b)||t.default.isShorthandPropertyAssignment(b))&&pe(b.name)!==void 0)){let b=new Map;for(let F of T.properties)
t.default.isPropertyAssignment(F)&&pe(F.name)!=="__proto__"?b.set(pe(F.name),F.initializer):t.default.isShorthandPropertyAssignment(F)&&b.set(F.name.text,F.name);
for(let[F,C]of b)r.writes.push({receiver:l.arguments[0],name:F,value:C})}}t.default.forEachChild(l,g)}};for(let l of this.sources.length?this.sources:[i.getSourceFile()])
g(l)}let u=[],c=pe(i.name);for(let g of r.writes){if(!c||g.name!==c||!this.methodReplacementReceiver(g.receiver,i))continue;let l=this.methodReplacementCallable(
g.value);!l?.body||l.asteriskToken||l.modifiers?.some(y=>y.kind===t.default.SyntaxKind.AsyncKeyword)||l.parameters.some(y=>!t.default.isIdentifier(y.name)||y.dotDotDotToken||
y.initializer)||u.push(l)}return r.byMethod.set(i,u),u}methodValue(i,r,s=new Set){if(!i.body||s.has(i)||s.size>40||!t.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(T=>T.kind===t.default.SyntaxKind.ProtectedKeyword||T.kind===t.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(T=>T.kind===t.default.SyntaxKind.AsyncKeyword||
T.kind===t.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(T=>!t.default.isIdentifier(T.name)||T.dotDotDotToken||T.initializer))return{values:[],
dynamic:!0};let u=this.methodReplacements(i),c=u.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(T=>this.written(this.accessUse(T))),g=this.
fork();for(let[T,b]of this.runtimeParameters(i).entries())g.bindings.set(b,this.argumentValue(b,r[T]??{values:[],dynamic:!0}));let l=new Set(s).add(i),y=He([g.blockValue(
i.body,l),...u.map(T=>{if(!T.body)return{values:[],dynamic:!0};let b=this.fork();for(let[C,M]of this.runtimeParameters(T).entries())b.bindings.set(M,this.argumentValue(
M,r[C]??{values:[],dynamic:!0}));let F=new Set(l).add(T);return t.default.isBlock(T.body)?b.blockValue(T.body,F):b.evaluate(T.body,F)})]);return c?{...y,dynamic:!0,
classDomain:void 0}:y}runtimeParameters(i){return i.parameters.filter(r=>!t.default.isIdentifier(r.name)||r.name.text!=="this")}functionValue(i,r){let s=this.symbol(
i.expression);s&&s.flags&t.default.SymbolFlags.Alias&&(s=this.checker?.getAliasedSymbol(s));let u=s?.valueDeclaration;if(u&&t.default.isMethodDeclaration(u))return this.
methodValue(u,i.arguments.map(y=>this.evaluate(y,r)),r);let c=u&&t.default.isFunctionDeclaration(u)?u:u&&t.default.isVariableDeclaration(u)&&t.default.isVariableDeclarationList(
u.parent)&&u.parent.flags&t.default.NodeFlags.Const&&u.initializer&&t.default.isArrowFunction(u.initializer)?u.initializer:void 0;if(!c?.body||c.getSourceFile().
isDeclarationFile||!u||r.has(c)||r.size>40||c.modifiers?.some(y=>y.kind===t.default.SyntaxKind.AsyncKeyword)||t.default.isFunctionDeclaration(c)&&c.asteriskToken||
c.parameters.some(y=>!t.default.isIdentifier(y.name)||y.dotDotDotToken||y.initializer)||this.references(u).some(y=>this.written(this.accessUse(y))))return;let g=this.
fork();for(let[y,T]of this.runtimeParameters(c).entries()){let b=this.evaluate(i.arguments[y],r);g.bindings.set(T,this.argumentValue(T,b))}let l=new Set(r).add(
c);return t.default.isBlock(c.body)?g.blockValue(c.body,l):g.evaluate(c.body,l)}exported(i){if(!t.default.isVariableDeclaration(i)||!t.default.isVariableDeclarationList(
i.parent)||!t.default.isVariableStatement(i.parent.parent))return!1;let r=i.parent.parent,s=r.parent;if(!t.default.isSourceFile(s))return!1;if(r.modifiers?.some(
g=>g.kind===t.default.SyntaxKind.ExportKeyword))return!0;let u=i.name,c=u&&this.checker?.getSymbolAtLocation(u);return!!c&&s.statements.some(g=>t.default.isExportDeclaration(
g)&&g.exportClause&&t.default.isNamedExports(g.exportClause)&&g.exportClause.elements.some(l=>this.checker?.getExportSpecifierLocalTargetSymbol(l)===c))}inputOwned(i){
if(mt(i).some(l=>Me(t.default.isCallExpression(l.expression)?l.expression.expression:l.expression,i.getSourceFile(),this.checker)==="Input"))return!0;if(!t.default.
isClassDeclaration(i.parent))return!1;let r=tt(i.parent,this.checker),s=r&&qe(r.expression,this)?.get("inputs");if(!s)return!1;let u=this.evaluate(s),c=pe(i.name),
g=u.values.flatMap(l=>Array.isArray(l)?l:[l]);return u.dynamic||g.some(l=>typeof l=="string"?l.split(":")[0].trim()===c:l&&typeof l=="object"&&!Array.isArray(l)?
l.name===c:!0)}accessUse(i){let r=i;for(;(t.default.isPropertyAccessExpression(r.parent)||t.default.isElementAccessExpression(r.parent))&&r.parent.expression===
r||(t.default.isParenthesizedExpression(r.parent)||t.default.isAsExpression(r.parent)||t.default.isTypeAssertionExpression(r.parent)||t.default.isNonNullExpression(
r.parent)||t.default.isSatisfiesExpression(r.parent))&&r.parent.expression===r;)r=r.parent;return r}written(i){let r=i;for(;;){let u=r.parent;if((t.default.isParenthesizedExpression(
u)||t.default.isAsExpression(u)||t.default.isTypeAssertionExpression(u)||t.default.isNonNullExpression(u)||t.default.isSatisfiesExpression(u))&&u.expression===r||
t.default.isPropertyAssignment(u)&&u.initializer===r||t.default.isShorthandPropertyAssignment(u)&&u.name===r||(t.default.isSpreadElement(u)||t.default.isSpreadAssignment(
u))&&u.expression===r||t.default.isArrayLiteralExpression(u)&&u.elements.some(c=>c===r)||t.default.isObjectLiteralExpression(u)&&u.properties.some(c=>c===r))r=u;else
break}let s=r.parent;return t.default.isBinaryExpression(s)&&s.left===r&&s.operatorToken.kind>=t.default.SyntaxKind.FirstAssignment&&s.operatorToken.kind<=t.default.
SyntaxKind.LastAssignment||(t.default.isForOfStatement(s)||t.default.isForInStatement(s))&&s.initializer===r||(t.default.isPrefixUnaryExpression(s)||t.default.isPostfixUnaryExpression(
s))&&[t.default.SyntaxKind.PlusPlusToken,t.default.SyntaxKind.MinusMinusToken].includes(s.operator)||t.default.isDeleteExpression(s)}objectReferenceUnsafe(i,r){
let s=this.accessUse(i);if(this.written(s)||t.default.isCallExpression(s.parent)&&s.parent.expression===s)return!0;let u=r.values,c=i;for(;c!==s;){let g=c.parent;
if(t.default.isPropertyAccessExpression(g)||t.default.isElementAccessExpression(g)){let l=t.default.isPropertyAccessExpression(g)?g.name.text:g.argumentExpression&&
(t.default.isStringLiteralLike(g.argumentExpression)||t.default.isNumericLiteral(g.argumentExpression))?g.argumentExpression.text:void 0;if(l===void 0){if(u.some(
y=>!y||typeof y!="object"||Object.values(y).some(T=>T!==null&&typeof T=="object")))return!0;u=u.flatMap(y=>Object.values(y)),c=g;continue}u=u.flatMap(y=>y&&typeof y==
"object"?[y[l]??Fe]:[Fe])}c=g}return u.some(g=>g===Fe||!!g&&typeof g=="object")}closedComputedBody(i){if(!i.modifiers?.some(u=>u.kind===t.default.SyntaxKind.ReadonlyKeyword)||
i.modifiers.some(u=>u.kind===t.default.SyntaxKind.StaticKeyword)||this.inputOwned(i)||t.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(i.parent)||
this.references(i).some(u=>this.written(this.accessUse(u))))return;let r=i.initializer;if(!r||!t.default.isCallExpression(r)||Me(r.expression,r.getSourceFile(),
this.checker)!=="computed")return;let s=r.arguments[0];return s&&t.default.isArrowFunction(s)&&!s.parameters.length?s.body:void 0}computedMemberValue(i,r=new Set){
let s=this.closedComputedBody(i);return s?{...t.default.isBlock(s)?this.blockValue(s,r):this.evaluate(s,r),classDomain:s}:{values:[],dynamic:!0}}computedCallBody(i){
let r=this.symbol(i.expression)?.valueDeclaration;return r&&t.default.isPropertyDeclaration(r)?this.closedComputedBody(r):void 0}trustedInputRead(i){if(!t.default.
isCallExpression(i)||i.arguments.length||!t.default.isPropertyAccessExpression(i.expression)||i.expression.expression.kind!==t.default.SyntaxKind.ThisKeyword)return!1;
let r=this.symbol(i.expression)?.valueDeclaration;if(!r||!t.default.isPropertyDeclaration(r)||!r.modifiers?.some(u=>u.kind===t.default.SyntaxKind.ReadonlyKeyword)||
r.modifiers.some(u=>u.kind===t.default.SyntaxKind.StaticKeyword)||!t.default.isClassDeclaration(r.parent)||this.computedOwnerEscaped(r.parent)||this.references(
r).some(u=>this.written(this.accessUse(u))))return!1;let s=r.initializer;return!!s&&t.default.isCallExpression(s)&&Me(s.expression,s.getSourceFile(),this.checker)===
"input"}classGuardIntact(){if(!this.builtinIntact("RegExp"))return!1;let i=!0,r=s=>{if(!i||t.default.isTypeNode(s))return;let u=Ee(s,this.checker);if(t.default.
isIdentifier(s)&&["Function","eval"].includes(s.text)&&this.standard(s,s.text)&&(i=!1),u?.name&&["getPrototypeOf","setPrototypeOf"].includes(u.name)&&(i=!1),this.
unknownIntrinsicMember(s,"RegExp")&&(i=!1),u?.name&&["constructor","__proto__","prototype"].includes(u.name)&&!(u.name==="prototype"&&this.standard(u.receiver,"\
Object"))&&(i=!1),u&&this.standard(u.receiver,"Object")&&(u.name===void 0||["getPrototypeOf","setPrototypeOf"].includes(u.name))&&(i=!1),t.default.isIdentifier(
s)&&s.text==="Object"&&this.standard(s,"Object")&&this.accessUse(s)===s&&(i=!1),t.default.isBindingElement(s)){let c=s.propertyName?t.default.isComputedPropertyName(
s.propertyName)?ze(s.propertyName.expression,this.checker):pe(s.propertyName):pe(s.name);(c===void 0?s.propertyName&&t.default.isComputedPropertyName(s.propertyName):
["constructor","prototype","__proto__"].includes(c))&&(i=!1)}if(t.default.isElementAccessExpression(s)&&this.standard(s.expression,"Object")&&(i=!1),t.default.isIdentifier(
s)&&s.text==="Reflect"&&this.standard(s,"Reflect")&&(i=!1),(t.default.isPropertyAccessExpression(s)&&["test","exec"].includes(s.name.text)&&this.written(s)||t.default.
isElementAccessExpression(s)&&s.argumentExpression&&(!t.default.isStringLiteralLike(s.argumentExpression)||["test","exec"].includes(s.argumentExpression.text))&&
this.written(s)&&/RegExp|prototype/.test(s.expression.getText()))&&(i=!1),t.default.isCallExpression(s)&&Ee(s.expression,this.checker)){let c=Ee(s.expression,this.
checker).name;if((c==="getPrototypeOf"||c==="setPrototypeOf")&&(i=!1),c==="defineProperty"){let g=this.evaluate(s.arguments[1]);(g.dynamic||g.values.some(l=>l===
"test"||l==="exec"))&&(i=!1)}if(c&&["defineProperties","assign"].includes(c))for(let g of s.arguments.slice(1))t.default.isObjectLiteralExpression(g)&&g.properties.
some(l=>["test","exec"].includes(pe(l.name)??""))&&(i=!1)}t.default.forEachChild(s,r)};for(let s of this.sources)r(s);return i}computedOwnerEscaped(i){if(i.heritageClauses?.
some(c=>c.token===t.default.SyntaxKind.ExtendsKeyword))return!0;if(!this.ownerExposure.indexed){this.ownerExposure.indexed=!0;let c=b=>{b&&b.flags&t.default.SymbolFlags.
Alias&&(b=this.checker?.getAliasedSymbol(b));let F=b?.valueDeclaration;F&&t.default.isClassDeclaration(F)&&this.ownerExposure.owners.add(F)},g=new Set,l=b=>{if(!(!b||
g.has(b))){if(g.add(b),b.isUnionOrIntersection()){for(let F of b.types)l(F);return}for(let F of b.aliasTypeArguments??[])l(F);if(b.flags&t.default.TypeFlags.Object&&
b.objectFlags&t.default.ObjectFlags.Reference)for(let F of this.checker?.getTypeArguments(b)??[])l(F);if(!b.getConstructSignatures().length&&(c(b.getSymbol()),b.
isClassOrInterface()))for(let F of b.getBaseTypes()??[])l(F)}},y=b=>{t.default.isTypeReferenceNode(b)&&c(this.checker?.getSymbolAtLocation(b.typeName)),t.default.
forEachChild(b,y)},T=b=>{if(t.default.isTypeNode(b)){y(b);return}if((t.default.isIdentifier(b)&&!(t.default.isPropertyAccessExpression(b.parent)&&b.parent.name===
b)||t.default.isPropertyAccessExpression(b))&&!t.default.isImportSpecifier(b.parent)&&!t.default.isImportClause(b.parent)&&!t.default.isExportSpecifier(b.parent)&&
!t.default.isExportAssignment(b.parent)){let F=this.symbol(b);F&&F.flags&t.default.SymbolFlags.Alias&&(F=this.checker?.getAliasedSymbol(F));let C=F?.valueDeclaration;
C&&t.default.isClassDeclaration(C)&&b!==C.name&&c(F)}t.default.isNewExpression(b)&&(c(this.symbol(this.unwrapped(b.expression))),l(this.checker?.getTypeAtLocation(
b))),(t.default.isAsExpression(b)||t.default.isTypeAssertionExpression(b))&&(l(this.checker?.getTypeAtLocation(b.expression)),l(this.checker?.getTypeAtLocation(
b))),(t.default.isParameter(b)||t.default.isPropertyDeclaration(b)||t.default.isVariableDeclaration(b)||t.default.isPropertyAccessExpression(b)||t.default.isElementAccessExpression(
b)||t.default.isCallExpression(b))&&l(this.checker?.getTypeAtLocation(b)),t.default.isClassDeclaration(b)&&b.heritageClauses?.some(F=>F.token===t.default.SyntaxKind.
ExtendsKeyword)&&l(this.checker?.getTypeAtLocation(b)),t.default.forEachChild(b,T)};for(let b of this.sources)T(b)}if(this.ownerExposure.owners.has(i))return!0;
let r=this.computedOwnerEscapeCache.get(i);if(r!==void 0)return r;let s=!1,u=c=>{if(!(s||t.default.isClassDeclaration(c)||t.default.isClassExpression(c)||t.default.
isFunctionDeclaration(c)||t.default.isFunctionExpression(c)||(t.default.isMethodDeclaration(c)||t.default.isGetAccessorDeclaration(c)||t.default.isSetAccessorDeclaration(
c))&&c.parent!==i)){if(c.kind===t.default.SyntaxKind.ThisKeyword){let g=c,l=!1;for(;(t.default.isParenthesizedExpression(g.parent)||t.default.isAsExpression(g.parent)||
t.default.isTypeAssertionExpression(g.parent)||t.default.isNonNullExpression(g.parent))&&g.parent.expression===g;)l||=t.default.isAsExpression(g.parent)||t.default.
isTypeAssertionExpression(g.parent),g=g.parent;let y=g.parent;(l||!(t.default.isPropertyAccessExpression(y)||t.default.isElementAccessExpression(y))||y.expression!==
g||t.default.isElementAccessExpression(y)&&this.written(this.accessUse(y)))&&(s=!0)}t.default.forEachChild(c,u)}};for(let c of i.members)!t.default.isClassStaticBlockDeclaration(
c)&&!(t.default.canHaveModifiers(c)&&t.default.getModifiers(c)?.some(g=>g.kind===t.default.SyntaxKind.StaticKeyword))&&u(c);return this.computedOwnerEscapeCache.
set(i,s),s}references(i){let r=this.referenceCache.get(i);if(r)return r;let s=i.name,u=s?this.checker?.getSymbolAtLocation(s):void 0;if(!u)return[];u.flags&t.default.
SymbolFlags.Alias&&(u=this.checker?.getAliasedSymbol(u));let c=l=>{if(!t.default.isTypeNode(l)){if(t.default.isPropertyAccessExpression(l)||t.default.isIdentifier(
l)&&!(t.default.isPropertyAccessExpression(l.parent)&&l.parent.name===l)){let y=this.symbol(l);if(y&&y.flags&t.default.SymbolFlags.Alias&&(y=this.checker?.getAliasedSymbol(
y)),y){let T=this.referenceState.bySymbol.get(y)??[];T.push(l),this.referenceState.bySymbol.set(y,T)}}t.default.forEachChild(l,c)}};for(let l of this.sources.length?
this.sources:[i.getSourceFile()])this.referenceState.indexed.has(l)||(this.referenceState.indexed.add(l),c(l));let g=(u?this.referenceState.bySymbol.get(u)??[]:
[]).filter(l=>l!==s);return this.referenceCache.set(i,g),g}declarationValue(i,r=new Set){let s=this.evaluate(i.initializer,r),u=t.default.isVariableDeclaration(
i)?!(t.default.isVariableDeclarationList(i.parent)&&i.parent.flags&t.default.NodeFlags.Const):t.default.isPropertyDeclaration(i)?!i.modifiers?.some(g=>g.kind===
t.default.SyntaxKind.ReadonlyKeyword)||this.inputOwned(i):!1;t.default.isPropertyDeclaration(i)&&t.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(
i.parent)&&(u=!0);let c=[];for(let g of this.references(i)){let l=g.parent;if(this.written(this.accessUse(g))&&(u=!0),t.default.isBinaryExpression(l)&&l.left===
g&&l.operatorToken.kind>=t.default.SyntaxKind.FirstAssignment&&l.operatorToken.kind<=t.default.SyntaxKind.LastAssignment?(u=!0,l.operatorToken.kind===t.default.
SyntaxKind.EqualsToken&&c.push(this.evaluate(l.right,r))):(t.default.isPostfixUnaryExpression(l)||t.default.isPrefixUnaryExpression(l)&&[t.default.SyntaxKind.PlusPlusToken,
t.default.SyntaxKind.MinusMinusToken].includes(l.operator))&&(u=!0),s.values.some(y=>!!y&&typeof y=="object")){(this.exported(i)||t.default.isPropertyDeclaration(
i)&&!i.modifiers?.some(C=>C.kind===t.default.SyntaxKind.PrivateKeyword))&&(u=!0);let y=t.default.isShorthandPropertyAssignment(l)||t.default.isPropertyAssignment(
l)?l.parent:void 0,T=y&&t.default.isObjectLiteralExpression(y)&&t.default.isCallExpression(y.parent)&&Po(y.parent.expression,y.getSourceFile(),this.checker),b=t.default.
isCallExpression(l)&&this.hasOwnCall(l)&&l.arguments[0]===g,F=t.default.isSpreadAssignment(l)&&s.values.every(C=>!!C&&typeof C=="object"&&!Array.isArray(C)&&Object.
values(C).every(M=>M===null||typeof M!="object"));!T&&!F&&!b&&this.objectReferenceUnsafe(g,s)&&(u=!0)}}return{...He([s,...c]),dynamic:u||s.dynamic||c.some(g=>g.
dynamic)}}parameterValues(i,r){let s=i.parent,u=t.default.isArrowFunction(s)&&t.default.isVariableDeclaration(s.parent)&&t.default.isVariableDeclarationList(s.parent.
parent)&&s.parent.parent.flags&t.default.NodeFlags.Const?s.parent:t.default.isMethodDeclaration(s)&&s.modifiers?.some(b=>b.kind===t.default.SyntaxKind.PrivateKeyword)?
s:void 0;if(!u||this.exported(u)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let c=this.references(u),g=s.parameters.indexOf(i);if(!c.length)return{
values:[],dynamic:!0};let l=c.map(b=>t.default.isCallExpression(b.parent)&&b.parent.expression===b&&b.parent.arguments[g]?this.evaluate(b.parent.arguments[g],r):
{values:[],dynamic:!0}),y=He(l),T=this.references(i).some(b=>this.written(this.accessUse(b))||y.values.some(F=>!!F&&typeof F=="object")&&this.objectReferenceUnsafe(
b,y));return{...y,dynamic:y.dynamic||T}}mapKeys(i,r){let s=this.symbol(i)?.valueDeclaration;if(!s||!(t.default.isVariableDeclaration(s)||t.default.isPropertyDeclaration(
s))||!s.initializer||!t.default.isNewExpression(s.initializer))return{values:[],dynamic:!0};if(this.exported(s)||(t.default.isVariableDeclaration(s)?!(t.default.
isVariableDeclarationList(s.parent)&&s.parent.flags&t.default.NodeFlags.Const):!s.modifiers?.some(g=>g.kind===t.default.SyntaxKind.PrivateKeyword)))return{values:[],
dynamic:!0};let u=this.symbol(s.initializer.expression);if(u?.name!=="Map"||!u.declarations?.some(g=>this.libraries.some(l=>G(l,g.getSourceFile().fileName))))return{
values:[],dynamic:!0};if(s.initializer.arguments?.length)return{values:[],dynamic:!0};let c=[];for(let g of this.references(s)){let l=g.parent;if(!(t.default.isForOfStatement(
l)&&l.expression===g)){if(!t.default.isPropertyAccessExpression(l)||l.expression!==g||!t.default.isCallExpression(l.parent)||l.parent.expression!==l){c.push({values:[],
dynamic:!0});continue}l.name.text==="set"?(c.push(this.evaluate(l.parent.arguments[0],r)),t.default.isExpressionStatement(l.parent.parent)||c.push({values:[],dynamic:!0})):
["get","has","delete","clear","entries","keys","values"].includes(l.name.text)||c.push({values:[],dynamic:!0})}}return c.length?He(c):{values:[],dynamic:!0}}evaluate(i,r=new Set){
if(!i||r.has(i)||r.size>40)return{values:[],dynamic:!0};r=new Set(r).add(i);let s=u=>this.evaluate(u,r);if(t.default.isStringLiteralLike(i)||t.default.isNumericLiteral(
i))return{values:[t.default.isNumericLiteral(i)?Number(i.text):i.text],dynamic:!1};if(i.kind===t.default.SyntaxKind.TrueKeyword||i.kind===t.default.SyntaxKind.FalseKeyword)
return{values:[i.kind===t.default.SyntaxKind.TrueKeyword],dynamic:!1};if(i.kind===t.default.SyntaxKind.NullKeyword)return{values:[null],dynamic:!1};if(t.default.
isIdentifier(i)&&i.text==="undefined"&&this.checker&&!this.checker.getSymbolAtLocation(i)?.declarations?.length)return{values:[void 0],dynamic:!1};if(t.default.
isParenthesizedExpression(i)||t.default.isAsExpression(i)||t.default.isTypeAssertionExpression(i)||t.default.isNonNullExpression(i)||t.default.isSatisfiesExpression(
i))return s(i.expression);if(t.default.isConditionalExpression(i))return Ao(s(i.condition),()=>s(i.whenTrue),()=>s(i.whenFalse));if(t.default.isPrefixUnaryExpression(
i)){let u=s(i.operand);return i.operator===t.default.SyntaxKind.ExclamationToken?{values:Ae(u.values).filter(c=>c!==Fe).map(c=>!c),dynamic:u.dynamic}:[t.default.
SyntaxKind.PlusToken,t.default.SyntaxKind.MinusToken,t.default.SyntaxKind.TildeToken].includes(i.operator)?{values:u.values.filter(c=>typeof c=="number").map(c=>i.
operator===t.default.SyntaxKind.MinusToken?-c:i.operator===t.default.SyntaxKind.TildeToken?~c:c),dynamic:u.dynamic||!u.values.every(c=>typeof c=="number")}:{values:[],
dynamic:!0}}if(t.default.isBinaryExpression(i)){let u=s(i.left);if(i.operatorToken.kind===t.default.SyntaxKind.BarBarToken)return Fn(u,()=>s(i.right),"||");if(i.
operatorToken.kind===t.default.SyntaxKind.QuestionQuestionToken)return Fn(u,()=>s(i.right),"??");if(i.operatorToken.kind===t.default.SyntaxKind.AmpersandAmpersandToken)
return Fn(u,()=>s(i.right),"&&");let c=s(i.right);if([t.default.SyntaxKind.MinusToken,t.default.SyntaxKind.AsteriskToken,t.default.SyntaxKind.SlashToken,t.default.
SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let g=[],l=!1;for(let y of Ae(u.values))for(let T of Ae(c.values)){if(!Ze(y)||!Ze(T)){l=!0;continue}let b=Number(
y),F=Number(T),C=i.operatorToken.kind===t.default.SyntaxKind.MinusToken?b-F:i.operatorToken.kind===t.default.SyntaxKind.AsteriskToken?b*F:i.operatorToken.kind===
t.default.SyntaxKind.SlashToken?b/F:b%F;Number.isFinite(C)?g.push(C):l=!0}return{values:g.slice(0,128),dynamic:u.dynamic||c.dynamic||l||!g.length||g.length>128}}
if(i.operatorToken.kind===t.default.SyntaxKind.PlusToken)return ei(u,c)}if(t.default.isTemplateExpression(i)){let u={values:[i.head.text],dynamic:!1};for(let c of i.
templateSpans){let g=s(c.expression),l=[],y=!1;for(let b of u.values)for(let F of Ae(g.values))Ze(F)?l.push(`${String(b)}${String(F)}${c.literal.text}`):y=!0;g.
dynamic&&l.push(...u.values,c.literal.text);let T=[];for(let b of Ge(u))for(let F of Ge(g))Ze(F)&&T.push(`${String(b)}${String(F)}${c.literal.text}`);u={values:l.
slice(0,128),dynamic:u.dynamic||g.dynamic||y||l.length>128,fragments:u.dynamic||g.dynamic||y,completeValues:T.slice(0,128)}}return u}if(t.default.isArrayLiteralExpression(
i)){let u=i.elements.map(g=>t.default.isSpreadElement(g)?s(g.expression):s(g)),c=u.flatMap(g=>g.values);return Xn.set(c,He(u)),{values:[c],dynamic:u.some(g=>g.dynamic),
fragments:u.some(g=>g.fragments)}}if(t.default.isObjectLiteralExpression(i)){let u={},c=!1,g=!1;for(let l of i.properties){if(t.default.isSpreadAssignment(l)){let b=s(
l.expression);c||=b.dynamic,g||=!!b.fragments;for(let F of b.values)F&&typeof F=="object"&&!Array.isArray(F)&&Object.assign(u,F);continue}let y=pe(l.name);if(!y){
c=!0;continue}let T=t.default.isPropertyAssignment(l)?s(l.initializer):t.default.isShorthandPropertyAssignment(l)?s(l.name):{values:[],dynamic:!0};u[y]=Co(T),c||=
T.dynamic,g||=!!T.fragments}return{values:[u],dynamic:c,fragments:g}}if(t.default.isCallExpression(i)&&t.default.isPropertyAccessExpression(i.expression)&&i.expression.
expression.kind===t.default.SyntaxKind.ThisKeyword&&i.arguments.length===0){let u=this.symbol(i.expression)?.valueDeclaration;if(u&&t.default.isPropertyDeclaration(
u)&&u.modifiers?.some(c=>c.kind===t.default.SyntaxKind.ReadonlyKeyword)){let c=i.parent;for(;c&&!t.default.isClassDeclaration(c);)c=c.parent;if(c===u.parent)return this.
computedMemberValue(u,r)}}if(t.default.isCallExpression(i)){let u=this.functionValue(i,r);if(u)return u}if(t.default.isElementAccessExpression(i)){let u=s(i.expression),
c=s(i.argumentExpression),g=[];for(let l of u.values)for(let y of c.values)l&&typeof l=="object"&&(typeof y=="string"||typeof y=="number")&&g.push(Object.hasOwn(
l,y)?l[String(y)]:Fe);return{values:Ae(g).filter(l=>l!==Fe),dynamic:u.dynamic||c.dynamic||!g.length||g.includes(Fe)}}if(t.default.isPropertyAccessExpression(i)){
let u=s(i.expression),c=[];for(let g of u.values)g&&typeof g=="object"&&!Array.isArray(g)&&g[i.name.text]!==void 0&&c.push(g[i.name.text]);if(c.length)return{values:c,
dynamic:u.dynamic||c.includes(Fe)}}if(t.default.isIdentifier(i)||t.default.isPropertyAccessExpression(i)){let u=this.symbol(i);if(u&&u.flags&t.default.SymbolFlags.
Alias)try{u=this.checker.getAliasedSymbol(u)}catch{return{values:[],dynamic:!0}}let c=u?.valueDeclaration??u?.declarations?.[0];if(c&&this.bindings.has(c)){let g=this.
bindings.get(c),l=this.references(c).flatMap(y=>t.default.isBinaryExpression(y.parent)&&y.parent.left===y&&y.parent.operatorToken.kind===t.default.SyntaxKind.EqualsToken?
[s(y.parent.right)]:[]);return l.length?{...He([g,...l]),dynamic:!0}:g}if(c&&t.default.isParameter(c))return this.parameterValues(c,r);if(c&&t.default.isBindingElement(
c)&&t.default.isArrayBindingPattern(c.parent)&&c.parent.elements[0]===c&&t.default.isVariableDeclaration(c.parent.parent)){let g=c.parent.parent.parent;if(t.default.
isVariableDeclarationList(g)&&t.default.isForOfStatement(g.parent))return this.mapKeys(g.parent.expression,r)}if(c&&t.default.isVariableDeclaration(c)&&!c.initializer&&
t.default.isVariableDeclarationList(c.parent)&&t.default.isForOfStatement(c.parent.parent)){let g=s(c.parent.parent.expression);return{values:g.values.flatMap(l=>Array.
isArray(l)?l:[]),dynamic:!(c.parent.flags&t.default.NodeFlags.Const)||g.dynamic||g.values.some(l=>!Array.isArray(l))}}if(c&&(t.default.isVariableDeclaration(c)||
t.default.isPropertyDeclaration(c)||t.default.isPropertyAssignment(c)))return this.declarationValue(c,r);if(!this.checker&&t.default.isIdentifier(i)){for(let g of i.
getSourceFile().statements)if(t.default.isVariableStatement(g)){for(let l of g.declarationList.declarations)if(t.default.isIdentifier(l.name)&&l.name.text===i.text)
return s(l.initializer)}}}return{values:[],dynamic:!0}}};function bn(f){for(;t.default.isParenthesizedExpression(f)||t.default.isAsExpression(f);)f=f.expression;
return f}function qe(f,i,r=new Set){if(f=bn(f),r.has(f)||r.size>40)return;if(r=new Set(r).add(f),!t.default.isObjectLiteralExpression(f)){let u=i.checker?.getSymbolAtLocation(
f);u?.flags&&u.flags&t.default.SymbolFlags.Alias&&(u=i.checker?.getAliasedSymbol(u));let c=u?.valueDeclaration;return c&&t.default.isVariableDeclaration(c)&&c.initializer&&
c.initializer!==f?qe(c.initializer,i,r):void 0}let s=new Map;for(let u of f.properties)if(t.default.isPropertyAssignment(u)){let c=pe(u.name);c&&s.set(c,u.initializer)}else
t.default.isShorthandPropertyAssignment(u)&&s.set(u.name.text,u.name);return s}function ye(f){return f.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
ye({values:i,dynamic:!1}):[])}var Eo=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function rs(f){let i=[],r=new Sn;for(let[s,u]of f){if(!s.endsWith(".ts"))continue;let c=t.default.createSourceFile(s,u,t.default.ScriptTarget.Latest,!0);for(let g of Pt(
c)){let l=tt(g);if(!l)continue;let y=qe(l.expression,r),T=ye(r.evaluate(y?.get("selector")))[0];T&&i.push({file:s,name:g.name?.text??"(anonymous)",selector:T,kind:l.
kind})}}return i.sort((s,u)=>s.file.localeCompare(u.file)||s.name.localeCompare(u.name))}async function us(f){let i=f.policy.checks;if(!i)return{status:"not_con\
figured",valid:!f.requireSourceChecks&&f.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let r=I.default.resolve(f.root),s=I.default.resolve(
r,f.config.output),u=new Map,c=[],g=[],l=0,y=new Set,T=e=>{let n=JSON.stringify([e.file,e.line,e.column,e.rule,e.source,e.message,e.severity]);y.has(n)||(y.add(
n),c.push(e))},b=new Map,F={policy:f.policy,emit:T,recordProperty(e,n){let a=b.get(e)??new Set;a.add(n),b.set(e,a)},checked:()=>{l++},utilities:await ro()},C=(e,n,a=0)=>({
file:Lt(r,e),text:n,offset:a}),M=(e,n,a,o="",m=0,d="error",h)=>T(Ye(C(e,o,m),n,d,a,d==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",h));async function te(e){if(!G(r,e)){M(e,"source-error","Source path escapes the project root.");return}let n=I.default.
relative(r,e).split(I.default.sep),a=r;try{for(let o of n)if(a=I.default.join(a,o),(await pt.default.lstat(a)).isSymbolicLink()){M(e,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await pt.default.stat(e)).isFile()){M(e,"source-error","Expected a source file.");return}return await pt.default.
readFile(e,"utf8")}catch(o){M(e,"source-error",`Cannot read source: ${o.message}`);return}}let N=[];for(let e of i.i18n?.dictionaries??[]){let n=I.default.resolve(
r,e.file),a=await te(n);if(a!==void 0)try{N.push((0,vn.readMessageDictionary)(a,e.complete))}catch(o){M(n,"source-error",`Cannot use message dictionary: ${o.message}`,
a)}}let V=i.i18n?(0,vn.createMessageChecks)(i.i18n,N,{messages:new Map(Object.entries(So)),complete:!0}):void 0,q=(e,n,a,o,m)=>(d,h,p,S,E,v,w=[],x={start:E,end:v})=>{
l++;let L=a.slice(x.start,x.end).trim(),k=(0,ve.withBaselineSubject)(Ye(C(e,n,o(E)),d,h,p,S,L),"i18n",p,L);T(m?(0,ve.withBaselineContext)(k,...m,...w):k)},oe=[],
Q=I.default.join(r,"angular.json"),re,ie=!1;try{await pt.default.lstat(Q),ie=!0}catch(e){e.code!=="ENOENT"&&M(Q,"source-error",`Cannot inspect Angular workspace\
: ${e.message}`)}if(ie){let e=await te(Q);if(e!==void 0)try{let n=(0,ve.workspaceSourceRoots)(Q,e);n.length===1&&(re=n[0].styles);for(let{name:a,sourceRoot:o}of n){
let m=I.default.resolve(r,o),d=!G(s,m)&&!I.default.relative(r,m).split(I.default.sep).some(p=>At.has(p));if(d&&i.source_roots.some(p=>G(I.default.resolve(r,p),m)))
continue;let h=i.excluded_projects?.find(p=>p.name===a);if(h)oe.push({name:a,source_root:o,reason:h.reason});else{let p=d&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";T(Ye(C(Q,e),"uncovered-project","warning",`Angular proj\
ect ${a} is outside the inspected source roots: ${o}.`,`${p} For an intentional exclusion, record ${JSON.stringify(a)} with a reason in checks.excluded_projects\
.`,a))}}}catch(n){M(Q,"parse-error",n.message,e)}}async function ae(e){if(!G(r,e))return M(e,"source-error","Source root escapes the project root."),0;if(G(s,e)||
I.default.relative(r,e).split(I.default.sep).some(n=>At.has(n)))return 0;try{let n=await pt.default.lstat(e);if(n.isSymbolicLink())return M(e,"source-error","Sy\
mlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let m of(await pt.default.readdir(e)).sort())o+=await ae(I.default.join(e,m));return o}
if(!n.isFile()||!ss.has(I.default.extname(e)))return 0;let a=await te(e);return a===void 0?0:(u.set(e,a),1)}catch(n){return M(e,"source-error",`Cannot enumerate\
 source: ${n.message}`),0}}for(let e of i.source_roots){let n=I.default.resolve(r,e);await ae(n)||M(n,"source-error","Configured source root contains no inspect\
able source files.")}let le=[],fe=[];function $(e){let n=r;for(let a of I.default.relative(r,e).split(I.default.sep)){n=I.default.join(n,a);try{if(Le.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let Z=i.local_component_roots===void 0?[r]:[];for(let e of i.local_component_roots??[]){let n=I.default.resolve(
r,e);if(!G(r,n)||G(s,n)||$(n)||I.default.relative(r,n).split(I.default.sep).some(a=>At.has(a.toLowerCase()))){M(n,"source-error","Local component root must be a\
 project source directory without symlinks.");continue}try{if(Le.default.statSync(n).isDirectory()){Z.push(n);continue}}catch{}M(n,"source-error","Local compone\
nt root is not an accessible source directory.")}function ce(e){return/\.d\.(?:ts|mts|cts)$/.test(e)||I.default.basename(e)==="package.json"}function he(e,n=!1){
let a=I.default.resolve(e);if(!n&&(ce(a)||/\.(?:js|mjs|cjs)$/.test(a))){let o=[...le,...ce(a)?fe:[]].find(m=>G(m,a));if(o)try{return G(Le.default.realpathSync(o),
Le.default.realpathSync(a))}catch{return!0}}return!(!G(r,a)||$(a)||!n&&G(I.default.join(r,"node_modules"),a))}function Pe(e,n=!1){let a=I.default.resolve(e);if(!he(
a,n)){M(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=Le.default.readFileSync(
a,"utf8");return!n&&G(r,a)&&!G(I.default.join(r,"node_modules"),a)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(a)&&!ce(a)&&Dt(a,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&M(a,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function de(e,n=!1){let a=I.default.resolve(e);if(!he(a,n))return(n||Le.default.
existsSync(a))&&M(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return Le.default.statSync(
a).isFile()}catch{return!1}}function xe(e,n=!1){let a=I.default.resolve(e);if(!n&&[...le,...fe].some(o=>G(o,a)))try{return[...le,...fe].some(o=>G(Le.default.realpathSync(
o),Le.default.realpathSync(a)))&&Le.default.statSync(a).isDirectory()}catch{return!1}if(!G(r,a)||$(a))return!1;try{return Le.default.statSync(a).isDirectory()}catch{
return!1}}let ke={useCaseSensitiveFileNames:t.default.sys.useCaseSensitiveFileNames,readFile:e=>Pe(e,!0),fileExists:e=>de(e,!0),readDirectory:e=>(xe(e,!0)||M(I.default.
resolve(e),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},nt=new Set;function Dt(e,n){if(nt.has(e))return;nt.
add(e);let a=t.default.createSourceFile(e,n,t.default.ScriptTarget.Latest,!0),o=d=>{(d.startsWith(".")||I.default.isAbsolute(d))&&!he(I.default.resolve(I.default.
dirname(e),d))&&M(e,"source-error",`Imported application source is outside the project or symlinked: ${d}`)};function m(d){(t.default.isImportDeclaration(d)||t.default.
isExportDeclaration(d))&&d.moduleSpecifier&&t.default.isStringLiteralLike(d.moduleSpecifier)&&o(d.moduleSpecifier.text),t.default.isImportTypeNode(d)&&t.default.
isLiteralTypeNode(d.argument)&&t.default.isStringLiteralLike(d.argument.literal)&&o(d.argument.literal.text),t.default.isCallExpression(d)&&d.expression.kind===
t.default.SyntaxKind.ImportKeyword&&d.arguments[0]&&t.default.isStringLiteralLike(d.arguments[0])&&o(d.arguments[0].text),t.default.forEachChild(d,m)}m(a);for(let d of a.
referencedFiles)o(d.fileName.startsWith(".")?d.fileName:"./"+d.fileName)}for(let[e,n]of u)e.endsWith(".ts")&&Dt(e,n);let se={target:t.default.ScriptTarget.Latest,
module:t.default.ModuleKind.ESNext,moduleResolution:t.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let e=I.default.
resolve(r,i.tsconfig),n=await te(e);if(n!==void 0){let a=t.default.parseConfigFileTextToJson(e,n);if(a.error)M(e,"parse-error",t.default.flattenDiagnosticMessageText(
a.error.messageText,`
`),n);else{let o=t.default.parseJsonConfigFileContent(a.config,ke,I.default.dirname(e));se=o.options;for(let m of o.errors)m.code!==18003&&M(e,"parse-error",t.default.
flattenDiagnosticMessageText(m.messageText,`
`),n)}}}let ue=t.default.createCompilerHost(se),Ie=e=>ue.getCanonicalFileName(I.default.normalize(e)),Be=new Set([...u.keys()].map(Ie)),We=e=>Be.has(Ie(e)),ht=t.default.
getDefaultLibFilePath(se),we,it=I.default.join(r,"node_modules");try{Le.default.statSync(it).isDirectory()&&le.push(it,Le.default.realpathSync(it))}catch{}if(Le.default.
existsSync(ht)&&(we=I.default.dirname(ht)),we&&G(r,we)&&!G(it,we)&&$(we)&&(M(we,"source-error","Packaged TypeScript library roots cannot traverse a source symli\
nk."),we=void 0),we){try{fe.push(we,Le.default.realpathSync(we))}catch{}ue.getDefaultLibFileName=e=>I.default.join(we,I.default.basename(t.default.getDefaultLibFilePath(
e))),ue.getDefaultLibLocation=()=>we}else!se.noLib&&[...u.keys()].some(e=>e.endsWith(".ts"))&&M([...u.keys()].find(e=>e.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let It=e=>{let n=I.default.resolve(e);return G(r,n)&&!G(it,n)&&!$(
n)?!0:[...le,...fe].some(a=>G(a,n))&&(xe(n)||de(n))},$e=[...se.typeRoots??[],...se.rootDirs??[],...se.baseUrl?[se.baseUrl]:[]],rt=se.baseUrl??(typeof se.pathsBasePath==
"string"?se.pathsBasePath:i.tsconfig?I.default.dirname(I.default.resolve(r,i.tsconfig)):r);for(let e of Object.values(se.paths??{}))for(let n of e)$e.push(I.default.
resolve(rt,n.split("*")[0]||"."));for(let e of $e)It(e)||M(I.default.resolve(e),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(ue.readFile=e=>Pe(e),ue.fileExists=e=>de(e),ue.directoryExists=e=>xe(e),ue.realpath=e=>G(r,e)&&!G(it,e)?e:he(e)?(()=>{
try{return Le.default.realpathSync(e)}catch{return e}})():e,ue.getDirectories=e=>xe(e)?Le.default.readdirSync(e,{withFileTypes:!0}).filter(n=>xe(I.default.join(
e,n.name))).map(n=>n.name):[],ue.readDirectory=()=>[],ue.getCurrentDirectory=()=>r,we)for(let e of se.lib??[])de(I.default.join(we,e))||M(I.default.join(we,e),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let Ne=t.default.createProgram([...u.keys()].filter(
e=>e.endsWith(".ts")),se,ue),B=Ne.getTypeChecker(),R=new Sn(B,fe,void 0,void 0,Ne.getSourceFiles().filter(e=>!e.isDeclarationFile&&!G(it,e.fileName))),xn=I.default.
join(s,"angular"),ti=e=>e.text.startsWith(".")&&G(xn,I.default.resolve(I.default.dirname(e.getSourceFile().fileName),e.text))||(B.getSymbolAtLocation(e)?.declarations?.
some(n=>G(xn,I.default.resolve(n.getSourceFile().fileName)))??!1),ni=t.default.createModuleResolutionCache(r,ue.getCanonicalFileName,se);function ii(e,n,a){return t.default.
resolveModuleName(e,n.fileName,se,ue,ni,void 0,t.default.getModeForUsageLocation(n,a,se)).resolvedModule}let Do=Fo({angularOutput:xn,config:f.config,compilerHost:ue,
compilerOptions:se,resolutionCache:ni,checker:B,fileKey:Ie,within:G,resolveModule:ii,projectPath:e=>Lt(r,e),warn(e,n,a,o){T(Ye(C(e.fileName,e.text,n.getStart(e)),
"generated-internal-import","warning",a,o,n.getText(e)))}});for(let e of Ne.getSourceFiles())We(e.fileName)&&Do(e);function oi(e){let n=R.evaluate(e.right);return[
t.default.SyntaxKind.EqualsToken,t.default.SyntaxKind.BarBarEqualsToken,t.default.SyntaxKind.AmpersandAmpersandEqualsToken,t.default.SyntaxKind.QuestionQuestionEqualsToken].
includes(e.operatorToken.kind)?n:e.operatorToken.kind===t.default.SyntaxKind.PlusEqualsToken?ei({values:[],dynamic:!0},n):{values:[],dynamic:!0}}function si(e){
if(vo(e)){let n;return{target:e.left,value:()=>n??=oi(e)}}if(as(e))return{target:e.operand,value:()=>({values:[],dynamic:!0})}}function ai(e,n){let a=pe(n.name),
o=e.arguments.length?R.evaluate(e.arguments[0]):{values:a===void 0?[]:[a],dynamic:a===void 0},m=Ae(o.values);return{values:m.filter(d=>typeof d=="string").map(d=>/^attr\.(style|class|id)$/.
exec(d)?.[1]??d),dynamic:o.dynamic||m.some(d=>typeof d!="string")}}for(let e of Ne.getSyntacticDiagnostics())e.file&&We(e.file.fileName)&&M(e.file.fileName,"par\
se-error",t.default.flattenDiagnosticMessageText(e.messageText,`
`),e.file.text,e.start??0);let Nt=[],ut=e=>le.some(n=>G(n,e))||G(r,e)&&I.default.relative(r,e).split(I.default.sep).includes("node_modules"),ri={...se,paths:void 0,
baseUrl:void 0},Io=t.default.createModuleResolutionCache(r,ue.getCanonicalFileName,ri),wn=new Map,Vt=e=>e&&e.flags&t.default.SymbolFlags.Alias?B.getAliasedSymbol(
e):e;function No(e,n){let a=wn.get(e);if(a!==void 0)return a;if(wn.set(e,!1),e.text.startsWith(".")||I.default.isAbsolute(e.text)||!n.declarations?.some(S=>t.default.
isSourceFile(S)&&ut(S.fileName)))return!1;let o=e.getSourceFile(),m=ii(e.text,o,e);if(!m||!ut(m.resolvedFileName))return!1;let d=se.paths||se.baseUrl?t.default.
resolveModuleName(e.text,o.fileName,ri,ue,Io,void 0,Ne.getModeForUsageLocation(o,e)).resolvedModule:m,h=d?.packageId?.name,p=!!d?.isExternalLibraryImport&&d.resolvedFileName===
m.resolvedFileName&&!!h&&(e.text===h||e.text.startsWith(h+"/"));return wn.set(e,p),p}function yt(e,n,a,o){if(!t.default.isStringLiteralLike(e)||o.has(e))return[];
let m=B.getSymbolAtLocation(e);if(!m||Vt(B.getExportsOfModule(m).find(E=>E.name===n))!==a)return[];if(No(e,m))return[{surface:{specifier:e,module:m},export:n}];
let d=new Set(o).add(e),h=[],p=[],S=!1;for(let E of m.declarations??[])if(t.default.isSourceFile(E))for(let v of E.statements){if(n==="default"&&t.default.isExportAssignment(
v)&&!v.isExportEquals){S=!0,h.push(...li(bn(v.expression),a,d));continue}if(!(!t.default.isExportDeclaration(v)||v.isTypeOnly)&&(!v.exportClause&&v.moduleSpecifier&&
n!=="default"&&p.push(v.moduleSpecifier),!(!v.exportClause||!t.default.isNamedExports(v.exportClause))))for(let w of v.exportClause.elements)w.name.text===n&&(S=
!0,!w.isTypeOnly&&(v.moduleSpecifier?h.push(...yt(v.moduleSpecifier,(w.propertyName??w.name).text,a,d)):h.push(...ui(B.getExportSpecifierLocalTargetSymbol(w),a,
d))))}return S?h:p.flatMap(E=>yt(E,n,a,d))}function ui(e,n,a){let o=[];for(let m of e?.declarations??[])t.default.isImportSpecifier(m)&&!m.isTypeOnly&&!m.parent.
parent.isTypeOnly?o.push(...yt(m.parent.parent.parent.moduleSpecifier,(m.propertyName??m.name).text,n,a)):t.default.isImportClause(m)&&!m.isTypeOnly&&o.push(...yt(
m.parent.moduleSpecifier,"default",n,a));return o}function li(e,n,a=new Set){let o=t.default.isPropertyAccessExpression(e)?e.expression:t.default.isQualifiedName(
e)?e.left:void 0;if(!o){let p=t.default.isIdentifier(e)?R.symbol(e):B.getSymbolAtLocation(e);return ui(p,n,a)}let m=t.default.isPropertyAccessExpression(e)?e.name.
text:e.right.text,d=B.getSymbolAtLocation(o),h=new Set;for(;d&&!h.has(d);){h.add(d);for(let p of d.declarations??[]){if(t.default.isNamespaceImport(p)&&!p.parent.
isTypeOnly)return yt(p.parent.parent.moduleSpecifier,m,n,a);if(t.default.isNamespaceExport(p)&&p.parent.moduleSpecifier&&!p.parent.isTypeOnly)return yt(p.parent.
moduleSpecifier,m,n,a)}d=d.flags&t.default.SymbolFlags.Alias?B.getImmediateAliasedSymbol(d):void 0}return[]}let Vo=e=>i.approved_components.some(n=>n.module===e.
module&&n.export===e.export),Qt=new X.DomElementSchemaRegistry;for(let e of Ne.getSourceFiles())for(let n of Pt(e)){let a=tt(n,B),o,m=a?.kind;if(a){let w=qe(a.expression,
R),x=w?.get("selector");o=ye(R.evaluate(x))[0],a.kind==="component"&&w&&(!x||o==="")&&(o=Qt.getDefaultComponentElementName())}if(!o)for(let w of n.members){if(!t.default.
isPropertyDeclaration(w)||!w.type||!t.default.isTypeReferenceNode(w.type))continue;let x=pe(w.name);if(x!=="\u0275cmp"&&x!=="\u0275dir")continue;m=x==="\u0275cmp"?
"component":"directive";let L=w.type.typeArguments?.[1];L&&t.default.isLiteralTypeNode(L)&&t.default.isStringLiteral(L.literal)&&(o=L.literal.text)}if(!o||!m)continue;
let d=G(s,e.fileName)||f.policy.generated_components.some(w=>w.name===n.name?.text&&w.selector===o&&Ie(e.fileName)===Ie(I.default.resolve(r,w.file))),h=ut(e.fileName)&&
/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(e.fileName.replaceAll("\\","/")),p=!!a&&!e.isDeclarationFile&&!ut(e.fileName)&&he(e.fileName)&&!I.default.
relative(r,e.fileName).split(I.default.sep).some(w=>At.has(w.toLowerCase()))&&Z.some(w=>G(w,e.fileName)),S=d?"generated":h?"angular":p?"application":ut(e.fileName)?
"external":"unknown",E=We(e.fileName)?"inside":p?"outside":"not-applicable",v=S==="application"&&E==="outside"?i.unchecked_local_components??"error":S==="genera\
ted"||S==="angular"||S==="application"?"allow":"error";Nt.push({file:e.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:m,node:n,ownership:S,inspection:E,
usage:v})}for(let e of f.policy.generated_components)Nt.some(n=>n.ownership==="generated"&&Ie(n.file)===Ie(I.default.resolve(r,e.file))&&n.selector===e.selector&&
n.name===e.name)||Nt.push({...e,ownership:"generated",inspection:"not-applicable",usage:"allow"});function ci(e){return mt(e).some(n=>t.default.isCallExpression(
n.expression)&&Me(n.expression.expression,e.getSourceFile(),B)==="Pipe")?!0:e.members.some(n=>{if(!t.default.isPropertyDeclaration(n)||pe(n.name)!=="\u0275pipe"||
!n.type||!t.default.isTypeReferenceNode(n.type))return!1;let a=n.type.typeName;if(t.default.isIdentifier(a))return Me(a,e.getSourceFile(),B)==="\u0275\u0275PipeDeclaratio\
n";if(t.default.isQualifiedName(a)&&t.default.isIdentifier(a.left)){for(let o of e.getSourceFile().statements)if(t.default.isImportDeclaration(o)&&t.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&t.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===a.left.text&&a.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let di=new Map(Nt.filter(e=>e.node).map(e=>[e.node,e]));
function En(e){for(let n of mt(e)){let a=n.expression;if(t.default.isCallExpression(a)&&Me(a.expression,e.getSourceFile(),B)==="NgModule")return a}}function pi(e){
if(t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.isSatisfiesExpression(e)||t.default.isNonNullExpression(e))return e.expression;
if(!t.default.isCallExpression(e)||e.arguments.length!==1||Me(e.expression,e.getSourceFile(),B)!=="forwardRef")return;let n=bn(e.arguments[0]);if(!t.default.isArrowFunction(
n)&&!t.default.isFunctionExpression(n))return;if(!t.default.isBlock(n.body))return n.body;let[a]=n.body.statements;if(n.body.statements.length===1&&t.default.isReturnStatement(
a))return a.expression}function fi(e){if(e){if(t.default.isVariableDeclaration(e))return e.initializer;if(t.default.isExportAssignment(e)&&!e.isExportEquals)return e.
expression}}function Je(e,n,a=new Set,o=[],m=!1){if(a.has(e)){m&&(n.incompleteModule=!0);return}let d=new Set(a).add(e);if(t.default.isArrayLiteralExpression(e)||
t.default.isTupleTypeNode(e)){for(let W of e.elements)Je(t.default.isSpreadElement(W)?W.expression:W,n,d,o,m);return}let h=pi(e);if(h){Je(h,n,d,o,m);return}if(m&&
t.default.isCallExpression(e)&&t.default.isPropertyAccessExpression(e.expression)){let W=e.expression.expression,D=Vt(B.getSymbolAtLocation(W)),H=B.getTypeAtLocation(
e).getProperty("ngModule"),O=H&&B.getTypeOfSymbolAtLocation(H,e).getConstructSignatures();if(D&&O?.length===1&&O[0].getReturnType().getSymbol()===D){Je(W,n,d,o,
m);return}}if(e.kind===t.default.SyntaxKind.NeverKeyword)return;let p=t.default.isTypeQueryNode(e)?e.exprName:t.default.isTypeReferenceNode(e)?e.typeName:e,S=Vt(
t.default.isIdentifier(p)||t.default.isPropertyAccessExpression(p)?R.symbol(p):B.getSymbolAtLocation(p)),E=S?.valueDeclaration??S?.declarations?.[0],v=fi(E);if(v){
Je(v,n,d,o,m);return}if(!S||!E||!t.default.isClassDeclaration(E)){m&&(n.incompleteModule=!0);return}let w=di.get(E),x=ut(E.getSourceFile().fileName)?li(p,S):[];
if(w){let W=n.declarations.get(w)??[];for(let D of x)W.push({module:D.surface.specifier.text,export:D.export});for(let D of o)for(let H of B.getExportsOfModule(
D.module))Vt(H)===S&&W.push({module:D.specifier.text,export:H.name});n.declarations.set(w,W);return}let L=[...o,...x.map(W=>W.surface)];for(let W of E.members)if(t.default.
isPropertyDeclaration(W)&&pe(W.name)==="\u0275mod"&&W.type&&t.default.isTypeReferenceNode(W.type)){let D=W.type.typeArguments?.[3];D?Je(D,n,d,L,m):m&&(n.incompleteModule=
!0);return}let k=En(E);if(k){let W=k.arguments[0];if(!W)return;let D=qe(W,R),H=D?.get("exports");H?Je(H,n,d,L,!0):D||(n.incompleteModule=!0);return}m&&!ci(E)&&(n.
incompleteModule=!0)}let mi=()=>({declarations:new Map,incompleteModule:!1}),gi=new Map;for(let e of Ne.getSourceFiles())if(!(e.isDeclarationFile||ut(e.fileName)))
for(let n of Pt(e)){let a=En(n)?.arguments[0],o=a&&qe(a,R),m=o?.get("declarations");if(!m)continue;let d=mi();Je(m,d,void 0,void 0,!0);let h=[...d.declarations.
keys()],p=o?.get("imports");p&&Je(p,d,void 0,void 0,!0);for(let S of h)S.node&&gi.set(S.node,d)}let hi=new Map;function yi(e,n){let a=hi.get(e);if(a)return a;let o=n?.
get("imports"),m=gi.get(e),d=m??mi();o&&!m&&Je(o,d);let h=di.get(e);!m&&h?.kind==="component"&&d.declarations.set(h,[]);let p=n?.get("standalone");return!m&&p&&
R.evaluate(p).values.includes(!1)&&(d.incompleteModule=!0),hi.set(e,d),d}let Fi=new X.SelectorMatcher,bi=new Map;for(let e of Nt)try{let n=X.CssSelector.parse(e.
selector);Fi.addSelectables(n,e),e.node&&bi.set(e.node,n)}catch{We(e.file)&&M(e.file,"parse-error",`Invalid Angular selector ${e.selector}.`)}let kn="Check the \
template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function Si(e,n,a=!1){let o=(0,X.createCssSelectorFromNode)(
e),m=new Set,d=!1;return Fi.match(o,(h,p)=>{p.kind==="directive"&&p.ownership==="angular"&&h.element&&h.element===o.element&&n?.declarations.get(p)?.some(S=>/^@angular\/(core|common|forms|router)$/.
test(S.module))&&(d=!0),(n?.declarations.has(p)||!p.node||a&&(p.inspection==="inside"||p.ownership!=="application"))&&m.add(p)}),{matches:m,angularElement:d}}let Zt=new Set,
vi=new Set,_e=new Set,Jt=new Map,Tn=new Map,Cn=new Set,An=new Set,xi=new Map;function Te(e,n,a,o,m){M(e,"unresolved",o,n,a,"warning",m)}function Se(e,n,a,o,m="",d=F,h=_e){
let p=new Set,S=new Set(Ge(e)),E=!!e.fragments,v={...d,separateLiteralValues:d.separateLiteralValues||!!(e.dynamic&&e.fragments),emit:x=>{let L=x;if(E){let W=/Concrete value (.+?) in /.
exec(x.message)?.[1]??"",D=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(W);(x.rule==="parse-error"||x.rule==="literal-token"&&!D||x.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(x.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(x.source)))&&(L={...x,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+x.message})}if(e.fragments){let W=x.source.slice(
x.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(x.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(W))){let H=a.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(x.source)?.[0]||n,O=L.rule==="literal-token"?/Concrete value (.+?) in /.exec(L.message)?.[1]:void 0,
j=O?`${H}:(dynamic expression; fixed ${O})`:`${H}:(dynamic expression)`;L={...L,source:d===F?`${o.text.slice(o.offset).split(`
`)[0]} :: ${j}`:j}}}let k=`${L.file}:${L.line}:${L.column}:${L.rule}:${L.message}:${L.source}`;e.dynamic&&E&&L.rule==="unresolved"||p.has(k)||(p.add(k),d.emit(L))}};
for(let x of e.values)if(E=!!e.fragments&&!S.has(x),!(x===Fe||x===null||x===void 0||typeof x=="boolean")&&!(E&&typeof x=="string"&&Eo.test(x))){if(Array.isArray(
x)){E=!1,Se(Xn.get(x)??{values:x,dynamic:!1,fragments:e.fragments,completeValues:S.has(x)?x:void 0},n,a,o,m,v,h);continue}if(typeof x=="object"){E=!1;for(let[L,
k]of Object.entries(x)){if(n==="class"){Qe(k)&&(0,be.checkClasses)(L,o,v,h);continue}Se(Zn(k),"style",L,o,"",v,h)}}else n==="class"?(0,be.checkClasses)(String(x),
o,v,h):n==="css"?(0,be.checkCSS)(String(x),o,v):(0,be.checkStyle)(a.replace(/^--%NS%/,"--"),String(x)+m,o,v)}let w=n==="class"&&e.classDomain&&lo(e.classDomain,
{utilities:d.utilities,resolveComputed:x=>R.computedCallBody(x),isTrustedInputRead:x=>R.trustedInputRead(x),intrinsicRegExpTestIntact:R.classGuardIntact()});e.dynamic&&
!w&&d.emit(Ye(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function Ue(e,n,a=0){if(!e||a>40)return{values:[],dynamic:!0};let o=m=>Ue(m,n,a+1);switch(wo.get(e.constructor)){case"\
ASTWithSource":return o(e.ast);case"PrefixNot":{let m=o(e.expression);return{values:Ae(m.values).filter(d=>d!==Fe).map(d=>!d),dynamic:m.dynamic}}case"LiteralPri\
mitive":return{values:[e.value],dynamic:!1};case"LiteralArray":{let m=e.expressions.map(o),d=m.flatMap(h=>h.values);return Xn.set(d,He(m)),{values:[d],dynamic:m.
some(h=>h.dynamic),fragments:m.some(h=>h.fragments)}}case"LiteralMap":{let m={},d=!1,h=!1;return e.keys.forEach((p,S)=>{let E=o(e.values[S]);m[p.key]=Co(E),d||=
E.dynamic,h||=!!E.fragments}),{values:[m],dynamic:d,fragments:h}}case"Conditional":return Ao(o(e.condition),()=>o(e.trueExp),()=>o(e.falseExp));case"Call":{let m=e.
receiver;if(m instanceof X.PropertyRead&&(m.receiver instanceof X.ImplicitReceiver||m.receiver instanceof X.ThisReceiver)){let d=n.get(m.name);if(d&&t.default.isPropertyDeclaration(
d.parent)&&!e.args.length)return R.computedMemberValue(d.parent);if(d&&t.default.isMethodDeclaration(d.parent))return R.methodValue(d.parent,e.args.map(o))}return{
values:[],dynamic:!0}}case"Binary":{let m=o(e.left);if(["||","??","&&"].includes(e.operation))return Fn(m,()=>o(e.right),e.operation);let d=o(e.right);return e.
operation==="+"?ei(m,d):{values:[],dynamic:!0}}case"PropertyRead":if((e.receiver instanceof X.ImplicitReceiver||e.receiver instanceof X.ThisReceiver)&&n.has(e.name)){
let m=n.get(e.name);return t.default.isPropertyDeclaration(m.parent)?R.declarationValue(m.parent):R.evaluate(m)}return{values:[],dynamic:!0};case"Interpolation":{
let m=e.expressions.map(o);return{values:[...e.strings.filter(d=>d.trim()),...m.flatMap(d=>d.values)],dynamic:!0,fragments:!0}}default:return{values:[],dynamic:!0}}}
function Rt(e,n,a=new Set){if(a.has(e))return;if(a.add(e),t.default.isStringLiteralLike(e))return e.text===n?e:void 0;if(t.default.isArrayLiteralExpression(e))for(let d of e.
elements){let h=Rt(t.default.isSpreadElement(d)?d.expression:d,n,a);if(h)return h}if(t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.
isSatisfiesExpression(e))return Rt(e.expression,n,a);let o=R.symbol(e);o&&o.flags&t.default.SymbolFlags.Alias&&(o=B.getAliasedSymbol(o));let m=o?.valueDeclaration;
if(m&&t.default.isVariableDeclaration(m)&&m.initializer)return Rt(m.initializer,n,a)}function wi(e){let n=e.getText().slice(1,-1),a=[],o=0;for(;o<n.length;){let d=o;
if(n[o]!=="\\"){a.push(d),o+=n[o]==="\r"&&n[o+1]===`
`?2:1;continue}o++;let h=n[o++];if(h===`
`||h==="\r"){h==="\r"&&n[o]===`
`&&o++;continue}if(h==="x")o+=2;else if(h==="u")if(n[o]==="{"){let p=n.indexOf("}",o),S=Number.parseInt(n.slice(o+1,p),16);o=p<0?n.length:p+1,S>65535&&a.push(d)}else
o+=4;a.push(d)}let m=e.getStart()+1;return d=>m+(a[d]??n.length)}function lt(e,n=new Set){if(n.has(e))return[];if(n=new Set(n).add(e),t.default.isArrayLiteralExpression(
e))return e.elements.flatMap(d=>lt(t.default.isSpreadElement(d)?d.expression:d,n));if(t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.
isSatisfiesExpression(e))return lt(e.expression,n);let a=R.symbol(e);a&&a.flags&t.default.SymbolFlags.Alias&&(a=B.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&t.default.isVariableDeclaration(o)&&o.initializer)return lt(o.initializer,n);if(t.default.isBinaryExpression(e)&&e.operatorToken.kind===t.default.SyntaxKind.
PlusToken){let d=[...lt(e.left,n),...lt(e.right,n)];if(d.length&&d.every(h=>{if(h.fragments)return!1;try{return ft.default.parse(h.value),!0}catch{return!1}}))return d}
let m=R.evaluate(e);return ye(m).map(d=>({value:d,expression:e,fragments:m.fragments}))}let Ei=new Set,Ln=new Map;async function Pn(e){if(We(e))return!0;if(Ln.has(
e))return Ln.get(e);let a=await te(e)!==void 0;return Ln.set(e,a),a&&Zt.add(e),a}function Ro(e,n){let a=e.node;if(!a)return e.kind==="component";let o=tt(a,B),m=o?
qe(o.expression,R)?.get("inputs"):void 0;if(m&&ye(R.evaluate(m)).some(d=>d.split(":").at(-1)?.trim()===n))return!0;for(let d of a.members){if(t.default.isPropertyDeclaration(
d)&&["\u0275cmp","\u0275dir"].includes(pe(d.name)??"")&&d.type&&t.default.isTypeReferenceNode(d.type)){let h=d.type.typeArguments?.[3];if(h&&t.default.isTypeLiteralNode(
h)){for(let p of h.members)if(t.default.isPropertySignature(p)&&p.type&&(t.default.isLiteralTypeNode(p.type)&&t.default.isStringLiteral(p.type.literal)&&p.type.
literal.text===n||t.default.isTypeLiteralNode(p.type)&&p.type.members.some(S=>t.default.isPropertySignature(S)&&pe(S.name)==="alias"&&S.type&&t.default.isLiteralTypeNode(
S.type)&&t.default.isStringLiteral(S.type.literal)&&S.type.literal.text===n)))return!0}}for(let h of mt(d)){let p=t.default.isCallExpression(h.expression)?h.expression:
void 0;if(Me(p?.expression??h.expression,a.getSourceFile(),B)!=="Input")continue;if(((p?R.evaluate(p.arguments[0]).values:[]).flatMap(v=>typeof v=="string"?[v]:
v&&typeof v=="object"&&!Array.isArray(v)&&typeof v.alias=="string"?[v.alias]:[])[0]??pe(d.name))===n)return!0}if(t.default.isPropertyDeclaration(d)&&d.initializer&&
t.default.isCallExpression(d.initializer)){let h=d.initializer.expression;if(Me(h,a.getSourceFile(),B)==="input"||t.default.isPropertyAccessExpression(h)&&h.name.
text==="required"&&Me(h.expression,a.getSourceFile(),B)==="input"){let S=d.initializer.arguments.at(-1);if(((S?R.evaluate(S).values.flatMap(v=>v&&typeof v=="obj\
ect"&&!Array.isArray(v)&&typeof v.alias=="string"?[v.alias]:[]):[])[0]??pe(d.name))===n)return!0}}}return!1}let ki=new Map;function Xt(e,n,a,o,m=new Map,d,h,p=_e,S,E=!1){
let v=(0,X.parseTemplate)(a,Lt(r,e),{preserveWhitespaces:!1});if(l++,v.errors?.length){for(let k of v.errors)M(e,"parse-error",k.msg,n,h?h(k.span.start.offset):
o+k.span.start.offset);return}V?.template(v.nodes,q(e,n,a,h??(k=>o+k),["Angular message"]),m,(k,W)=>(0,ve.templateOpeningContext)(a.slice(k,W)),B,ti);let w=S?ki.
get(S)??new Set:new Set;S&&ki.set(S,w);let x=new Set;function L(k,W){if(!k||typeof k!="object"||x.has(k))return;x.add(k);let D=k.startSourceSpan,H=D?[...W,a.slice(
D.start.offset,D.end.offset)]:W,O=j=>{let _=j.rule==="unapproved-component"?(0,ve.withBaselineSubject)(j,"Angular declaration",j.message):j;F.emit(_.severity===
"error"?(0,ve.withBaselineContext)(_,"Template",...H.map(ve.templateOpeningContext)):_)};if((k.name||k.tagName)&&k.attributes&&k.inputs){let j=k.name??"ng-templ\
ate",_=k.name||k.tagName==="ng-template"?k.attributes:[],J=k.name||k.tagName==="ng-template"?k.inputs:[],P=A=>{let Y=A.sourceSpan?.start?.offset??k.sourceSpan?.
start?.offset??0;return C(e,n,h?h(Y):o+Y)},z=a.slice(k.startSourceSpan?.start?.offset??k.sourceSpan.start.offset,k.startSourceSpan?.end?.offset??k.sourceSpan.end.
offset),K={...F,emit:A=>O({...A,source:`${z} :: ${A.source}`})};for(let A of _)A.name==="stroke-width"&&os(k)||(A.name==="class"&&(0,be.checkClasses)(A.value,P(
A),K,p),A.name==="style"&&(0,be.checkCSS)(A.value,P(A),K),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(A.name)||
["width","height"].includes(A.name)&&Qt.hasElement(j,[]))&&(0,be.checkStyle)(A.name,A.value,P(A),K));let{matches:ge,angularElement:U}=E?{matches:new Set,angularElement:!1}:
Si(k,d,!S);if(!E){for(let A of ge){l++;let Y=z;if(A.ownership==="application"&&A.inspection==="outside"){if(w.has(A))continue;w.add(A);let Ve=Lt(r,A.file),et=A.
usage==="warning"?"warning":"error";O({...Ye(P(k),"unchecked-local-component",et,`Angular ${A.kind} ${A.name} in ${Ve} matches ${A.selector}. Its declaration is\
 outside checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(Ve)} or its directory to checks.source_roots to inspect the component body.`,
Y),component:{name:A.name,declaration:Ve,selector:A.selector,ownership:"application",inspection:"outside",usage:et}})}else if(A.usage==="error"){let Ve=d?.declarations.
get(A)??[];if(A.ownership==="external"&&Ve.some(Vo))continue;let et=Ve[0];O(Ye(P(k),"unapproved-component","error",`Unapproved Angular ${A.kind} ${A.name} (${et?.
module??"unknown module"}:${et?.export??A.name}) matches ${A.selector}.`,A.ownership==="external"&&et?"Approve the exported identity and module with a reason, o\
r use a generated/local component.":kn,a.slice(k.sourceSpan.start.offset,k.sourceSpan.end.offset)))}}!Qt.hasElement(j,[])&&!["ng-template","ng-content"].includes(
j)&&!U&&![...ge].some(A=>A.kind==="component")&&O(Ye(P(k),"unapproved-component","error",`Unknown custom element ${j}; its Angular identity cannot be approved.`,
kn,a.slice(k.sourceSpan.start.offset,k.sourceSpan.end.offset)))}for(let A of J)if(A.type===3)Se(Ue(A.value,m),"style",A.name,P(A),A.unit??"",K,p);else if(A.type===
2){let Y=Ue(A.value,m);(Y.dynamic||Y.values.some(Qe))&&Se({values:[A.name],dynamic:!1},"class","",P(A),"",K,p)}else A.name==="class"||A.name==="ngClass"?Se(Ue(A.
value,m),"class","",P(A),"",K,p):A.name==="style"||A.name==="ngStyle"?Se(Ue(A.value,m),A.name==="ngStyle"?"style":"css","",P(A),"",K,p):(["width","height"].includes(
A.name)&&Qt.hasElement(j,[])&&(A.type===1||A.type===0&&![...ge].some(Y=>Y.kind==="component"||Ro(Y,A.name)))||A.type===1&&["fill","stroke","opacity","font-size",
"stroke-width"].includes(A.name))&&Se(Ue(A.value,m),"style",A.name,P(A),"",K,p)}for(let j of["children","branches","cases","nodes"])if(Array.isArray(k[j]))for(let _ of k[j])
L(_,H);for(let j of["empty","placeholder","loading","error"])k[j]&&L(k[j],H)}for(let k of v.nodes)L(k,[])}async function Dn(e,n){let a=I.default.resolve(I.default.
dirname(e),n);if(G(s,a)||I.default.relative(r,a).split(I.default.sep).some(m=>At.has(m))){M(e,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await te(a);if(o!==void 0)return Zt.add(a),{file:a,text:o}}function In(e,n=new Set){if(!e)return"scoped";if(n.has(e))return"unknown";if(n=
new Set(n).add(e),t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.isSatisfiesExpression(e))return In(e.expression,n);if(t.default.
isPropertyAccessExpression(e)&&Me(e.expression,e.getSourceFile(),B)==="ViewEncapsulation"){if(e.name.text==="None")return"global";if(e.name.text==="Emulated")return"\
scoped";if(e.name.text==="ShadowDom")return"shadow"}if(t.default.isNumericLiteral(e))return e.text==="2"?"global":e.text==="3"?"shadow":e.text==="0"?"scoped":"u\
nknown";if(t.default.isIdentifier(e)){let a=B.getSymbolAtLocation(e);a&&a.flags&t.default.SymbolFlags.Alias&&(a=B.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&t.default.isVariableDeclaration(o)&&o.initializer&&t.default.isVariableDeclarationList(o.parent)&&o.parent.flags&t.default.NodeFlags.Const)return In(o.initializer,
n)}return"unknown"}function Nn(e){let n=new Set;for(;!n.has(e);){if(n.add(e),t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.isTypeAssertionExpression(
e)||t.default.isNonNullExpression(e)||t.default.isSatisfiesExpression(e)){e=e.expression;continue}let a=t.default.isIdentifier(e)&&R.symbol(e)?.valueDeclaration;
if(a&&t.default.isVariableDeclaration(a)&&a.initializer){e=a.initializer;continue}break}return e}function Ce(e){let n=B.getTypeAtLocation(e);if((n.isUnion()?n.types:
[n]).some(d=>["setProperty","cssText"].some(h=>B.getPropertyOfType(d,h)?.declarations?.some(p=>{let S=p.getSourceFile().fileName;return I.default.basename(S)===
"lib.dom.d.ts"&&fe.some(E=>G(E,S))}))))return!0;let o=Nn(e);if(o!==e)return Ce(o);let m=Ee(e,B);return m?.name==="style"&&Oe(m.receiver)}function Oe(e){let n=B.
getTypeAtLocation(e);if((n.isUnion()?n.types:[n]).some(m=>B.getPropertyOfType(m,"setAttribute")?.declarations?.some(d=>{let h=d.getSourceFile().fileName;return I.default.
basename(h)==="lib.dom.d.ts"&&fe.some(p=>G(p,h))})))return!0;let o=Nn(e);return o!==e&&Oe(o)}function Xe(e){let n=B.getTypeAtLocation(e);if(n.getSymbol()?.declarations?.
some(m=>m.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(B.typeToString(n)))return!0;let o=B.getSymbolAtLocation(
t.default.isPropertyAccessExpression(e)?e.name:e)?.valueDeclaration;if(o&&(t.default.isParameter(o)||t.default.isPropertyDeclaration(o))&&o.type&&t.default.isTypeReferenceNode(
o.type)&&t.default.isIdentifier(o.type.typeName)){let m=Lo(o.type.typeName,o.getSourceFile());return m?.module==="@angular/core"&&m.export==="Renderer2"}return!1}
function Ke(e,n){let a=B.getTypeAtLocation(e);if((a.isUnion()?a.types:[a]).some(d=>{let h=d.getSymbol();return!!h&&(!n||n.includes(h.name))&&!!h.declarations?.some(
p=>I.default.basename(p.getSourceFile().fileName)==="lib.dom.d.ts"&&fe.some(S=>G(S,p.getSourceFile().fileName)))}))return!0;let m=Nn(e);return m!==e&&Ke(m,n)}function Ti(e){
if(Oe(e)||Ke(e,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=B.getTypeAtLocation(
e);return(n.isUnion()?n.types:[n]).some(o=>{let m=o.getSymbol()?.name;return!!m&&m.startsWith("CSS")&&Ke(e)})}function Vn(e,n=new Set){if(n.has(e))return!1;for(n=
new Set(n).add(e);t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.isNonNullExpression(e);)e=e.expression;let a=R.symbol(e)?.valueDeclaration;
if(a&&t.default.isVariableDeclaration(a)&&t.default.isVariableDeclarationList(a.parent)&&a.parent.flags&t.default.NodeFlags.Const&&a.initializer)return Vn(a.initializer,
n);if(!t.default.isCallExpression(e))return!1;let o=Ee(e.expression,B);if(!o||!Ke(o.receiver)||!o.name)return!1;let m=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!e.arguments[m]&&ze(e.arguments[m],B)==="style"}function en(e){let n=R.
symbol(e);return n?.name==="Object"&&!!n.declarations?.some(a=>fe.some(o=>G(o,a.getSourceFile().fileName)))}function Mt(e){let n=Ee(e.expression,B);if(n?.name!==
"assign"||!en(n.receiver)||!R.nativeIntact("Object")||e.arguments.length<2||!Ce(e.arguments[0]))return;let a=[];for(let o of e.arguments.slice(1)){if(!t.default.
isObjectLiteralExpression(o))return;for(let m of o.properties){if(!t.default.isPropertyAssignment(m))return;let d=t.default.isComputedPropertyName(m.name)?ze(m.
name.expression,B):pe(m.name);if(d===void 0)return;a.push({name:d,value:m.initializer})}}return a}let Ft=!1,je=!1,Rn=new Set,ct=new Map,tn=new Set,Ci=new Map,Ot=new Map,
bt=new Map,nn=new Map,jt=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),Bt=(e,n)=>{if(!(!e||!n||e.length*
n.length>128))return[...new Map(e.flatMap(a=>n.map(o=>{let m=new Set([...a,...o]);return[[...m].sort().join(" "),m]}))).values()]},on=e=>{if(e!==Fe){if(typeof e==
"string")return[new Set(e.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(e)){if(gt.has(e)){let n=e.map(on);return n.every(a=>!!a)?n.flatMap(a=>a):
void 0}return e.reduce((n,a)=>Bt(n,on(a)),[new Set])}return e&&typeof e=="object"?Object.entries(e).reduce((n,[a,o])=>{let m=Zn(o),d=Ae(m.values),h=[];return(m.
dynamic||d.some(p=>!Qe(p)))&&h.push(new Set),(m.dynamic||d.some(Qe))&&h.push(...on(a)),Bt(n,h)},[new Set]):[new Set]}},Wt=(e,n)=>{for(let a of n.selectors)e.selectors.
add(a);for(let a of n.optional)e.optional.add(a);e.classesUnknown||=n.classesUnknown,e.idUnknown||=n.idUnknown,e.classAlternatives=Bt(e.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(e.keyAlternatives=[...new Set([...e.keyAlternatives??[],...n.keyAlternatives])])},Mn=(e,n,a,o=!1)=>{let m=d=>{e.selectors.add(d),e.optional.
add(d)};if(n.startsWith("class.")){(a.dynamic||a.values.some(Qe))&&m("."+n.slice(6));let d=[];(a.dynamic||a.values.some(h=>!Qe(h)))&&d.push(new Set),(a.dynamic||
a.values.some(Qe))&&d.push(new Set(["."+n.slice(6)])),e.classAlternatives=Bt(e.classAlternatives,d)}else if(n==="class"||n==="ngClass"){let d=p=>{if(typeof p=="\
string")for(let S of p.split(/\s+/).filter(Boolean))m("."+S);else if(Array.isArray(p))for(let S of p)d(S);else if(p&&typeof p=="object")for(let[S,E]of Object.entries(
p))Qe(E)&&d(S)};for(let p of Ge(a))d(p);e.classesUnknown||=!!a.fragments||a.dynamic&&!o;let h=Ge(a).map(on);e.classAlternatives=Bt(e.classAlternatives,!a.dynamic&&
!a.fragments&&h.every(p=>!!p)?h.flatMap(p=>p):void 0)}else if(n==="id"){for(let d of Ge(a))(typeof d=="string"||typeof d=="number")&&String(d)&&m("#"+d);e.idUnknown||=
a.dynamic||!!a.fragments}},sn=new Map,Ai=new Map,ot=e=>{let n=Ai.get(e);return n||Ai.set(e,n=jt()),n},Li=[],St=new Map,On=new Map,an=new Set,Pi=new Set,Ut=(e,n,a=!1)=>{
if(Rn.add(e),n||an.add(e),n&&a){let o=nn.get(e)??new Set;o.add(n),nn.set(e,o)}},vt=(e,n,a)=>e.set(n,e.has(n)?He([e.get(n),a]):a);F.customPropertyWrites=Rn;let Kt=(e,n)=>{
e.dynamic&&(F.customPropertyWrites="unknown");for(let a of ye(e))a.startsWith("--")&&(Ut(a),n&&!n.fragments&&ct.set(a,[...ct.get(a)??[],...ye(n)]))},Di=e=>{e.dynamic&&
(F.customPropertyWrites="unknown");for(let n of ye(e))try{ft.default.parse(n).walkDecls(a=>{a.prop.startsWith("--")&&(Ut(a.prop),e.fragments||ct.set(a.prop,[...ct.
get(a.prop)??[],a.value]))})}catch{F.customPropertyWrites="unknown"}},st=e=>{Ft=!0,Di(e)},Ii=e=>{let n=e.parent;return!t.default.isVariableDeclaration(n)||!t.default.
isIdentifier(n.name)||R.exported(n)||n.initializer!==e||!t.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&t.default.NodeFlags.Const)?!1:R.references(
n).every(a=>{let o=a.parent;return(t.default.isPropertyAccessExpression(o)||t.default.isElementAccessExpression(o))&&o.expression===a||t.default.isCallExpression(
o)&&o.arguments[0]===a&&!!Mt(o)})},jn=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),Ni=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[e]of u){let a=function(o){
if(t.default.isTypeNode(o))return;let m=Ee(o,B);if(m&&Vn(m.receiver)&&R.written(o)&&(je=!0,vo(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(m.name??"")?st(oi(o.parent)):F.customPropertyWrites="unknown"),m&&Ti(m.receiver)){if(B.getTypeAtLocation(o).flags&(t.default.TypeFlags.Any|t.default.TypeFlags.
Unknown)&&(je=!0,F.customPropertyWrites="unknown"),R.written(o)){let S=Ce(m.receiver)&&m.name!==void 0,E=Oe(m.receiver)&&m.name==="style";!S&&!E&&(je=!0),Ke(m.receiver,
["Attr"])&&(je=!0,Vn(m.receiver)||(F.customPropertyWrites="unknown"))}let h=t.default.isCallExpression(o.parent)&&o.parent.expression===o,p=B.getTypeAtLocation(
o);p.getCallSignatures().length&&!jn.has(m.name??"")&&!Ni.has(m.name??"")&&(je=!0,Ke(m.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(F.customPropertyWrites="unknown")),!h&&p.getCallSignatures().length&&Ni.has(m.name??"")&&(F.customPropertyWrites=
"unknown")}if((t.default.isPropertyAccessExpression(o)||t.default.isElementAccessExpression(o)||t.default.isCallExpression(o)||t.default.isNewExpression(o)||t.default.
isIdentifier(o)&&!(t.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((t.default.isVariableDeclaration(o.parent)||t.default.isParameter(o.parent)||
t.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Ti(o)){let h=o;for(;(t.default.isParenthesizedExpression(h.parent)||t.default.isAsExpression(h.
parent)||t.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let p=h.parent,S=(t.default.isPropertyAccessExpression(p)||t.default.isElementAccessExpression(
p))&&p.expression===h,E=t.default.isCallExpression(p)&&p.arguments.includes(h)&&(()=>{let w=Ee(p.expression,B),x=R.symbol(p.expression);return w&&jn.has(w.name??
"")&&Ke(w.receiver)||!!x&&jn.has(x.name)&&!!x.declarations?.some(L=>I.default.basename(L.getSourceFile().fileName)==="lib.dom.d.ts")})(),v=t.default.isCallExpression(
p)&&p.arguments[0]===h&&Ce(h)&&!!Mt(p);!S&&!E&&!v&&!Ii(h)&&(je=!0,F.customPropertyWrites="unknown")}if(m){let h=!!(B.getTypeAtLocation(m.receiver).flags&(t.default.
TypeFlags.Any|t.default.TypeFlags.Unknown)),p=m.name,S=Ce(m.receiver),E=Xe(m.receiver),v=Oe(m.receiver);if(p&&(["setProperty","removeProperty"].includes(p)&&(S||
h)||["setStyle","removeStyle"].includes(p)&&(E||h)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(p)&&(v||E||h))&&!(t.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(F.customPropertyWrites="\
unknown"),S&&p===void 0&&(F.customPropertyWrites="unknown"),S){let x=m.receiver.parent;(!(t.default.isPropertyAccessExpression(x)||t.default.isElementAccessExpression(
x))||x.expression!==m.receiver)&&(F.customPropertyWrites="unknown")}}if((t.default.isPropertyAccessExpression(o)||t.default.isElementAccessExpression(o)||t.default.
isIdentifier(o)&&!(t.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((t.default.isVariableDeclaration(o.parent)||t.default.isParameter(o.parent)||
t.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Ce(o)){let h=o;for(;(t.default.isParenthesizedExpression(h.parent)||t.default.isAsExpression(h.
parent)||t.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let p=h.parent;!((t.default.isPropertyAccessExpression(p)||t.default.isElementAccessExpression(
p))&&p.expression===h)&&!(t.default.isCallExpression(p)&&p.arguments[0]===h&&Mt(p))&&!Ii(h)&&(F.customPropertyWrites="unknown")}if(t.default.isCallExpression(o)){
let h=Ee(o.expression,B);if(h){let p=h.name,S=h.receiver;Ke(S)&&B.getTypeAtLocation(o).flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown)&&(je=!0,F.customPropertyWrites=
"unknown");let E=!!(B.getTypeAtLocation(S).flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown));if(p&&["setProperty","removeProperty"].includes(p)&&(Ce(
S)||E)&&Kt(R.evaluate(o.arguments[0]),p==="setProperty"&&Ce(S)?R.evaluate(o.arguments[1]):void 0),p&&["setStyle","removeStyle"].includes(p)&&(Xe(S)||E)&&Kt(R.evaluate(
o.arguments[1]),p==="setStyle"&&Xe(S)?R.evaluate(o.arguments[2]):void 0),p&&["setAttribute","removeAttribute"].includes(p)&&(Oe(S)||Xe(S)||E)){let v=R.evaluate(
o.arguments[Xe(S)?1:0]);v.dynamic?F.customPropertyWrites="unknown":ye(v).includes("style")&&(p==="removeAttribute"?Ft=!0:Oe(S)||Xe(S)?st(R.evaluate(o.arguments[Xe(
S)?2:1])):F.customPropertyWrites="unknown")}if(p&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(p)&&(Oe(S)||E)){let v=R.evaluate(o.arguments[p===
"toggleAttribute"?0:1]);v.dynamic?F.customPropertyWrites="unknown":ye(v).includes("style")&&(p==="setAttributeNS"?Oe(S)?st(R.evaluate(o.arguments[2])):F.customPropertyWrites=
"unknown":Ft=!0)}if(p&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(p)&&(Oe(S)||E)&&(p==="removeAttributeNode"?Ft=!0:F.customPropertyWrites=
"unknown"),p&&["insertRule","replaceSync","replace"].includes(p)&&Ke(S)&&(je=!0,F.customPropertyWrites="unknown",Di(R.evaluate(o.arguments[0]))),p&&Ke(S,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(p)&&(je=!0,p.startsWith("remove")?Ft=!0:F.customPropertyWrites="unk\
nown"),p==="assign"&&en(S)&&o.arguments[0]&&Ke(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&(je=!0,F.customPropertyWrites="unknown"),
p==="assign"&&en(S)&&o.arguments[0]&&Oe(o.arguments[0])){R.nativeIntact("Object")||(F.customPropertyWrites="unknown");for(let v of o.arguments.slice(1)){if(!t.default.
isObjectLiteralExpression(v)){F.customPropertyWrites="unknown";continue}for(let w of v.properties){if(!t.default.isPropertyAssignment(w)){F.customPropertyWrites=
"unknown";continue}let x=t.default.isComputedPropertyName(w.name)?ze(w.name.expression,B):pe(w.name);x===void 0?F.customPropertyWrites="unknown":x==="style"&&st(
R.evaluate(w.initializer))}}}if(p==="assign"&&en(S)&&o.arguments[0]&&Ce(o.arguments[0])){let v=Mt(o);if(!v)F.customPropertyWrites="unknown";else for(let w of v)
if(w.name==="cssText")st(R.evaluate(w.value));else if(w.name.startsWith("--")){Ut(w.name);let x=R.evaluate(w.value);x.fragments||ct.set(w.name,[...ct.get(w.name)??
[],...ye(x)])}}}}t.default.isDeleteExpression(o)&&t.default.isElementAccessExpression(o.expression)&&Ce(o.expression.expression)&&Kt(R.evaluate(o.expression.argumentExpression));
let d=si(o);if(d){let h=d.target,p=d.value,S=Ee(h,B);S&&Ce(S.receiver)&&S.name?.startsWith("--")&&Kt({values:[S.name],dynamic:!1},p()),S?.name==="style"&&Oe(S.receiver)&&
st(p()),S?.name==="cssText"&&Ce(S.receiver)&&st(p()),t.default.isPropertyAccessExpression(h)&&h.name.text==="cssText"&&(Ce(h.expression)||B.getTypeAtLocation(h.
expression).flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown))&&st(p()),t.default.isElementAccessExpression(h)&&Ce(h.expression)&&Kt(R.evaluate(h.argumentExpression))}
t.default.forEachChild(o,a)};var Oo=a;if(!e.endsWith(".ts"))continue;let n=Ne.getSourceFile(e);n&&a(n)}let Vi=new Set,zt=!1;function $t(e,n=new Map,a,o=!1){let m=(0,X.parseTemplate)(
e,"custom-property-write-coverage");for(let v of m.styles)Vi.add(v);if((m.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(e))&&(zt=!0),m.errors?.length){F.
customPropertyWrites="unknown";return}let d=new Set,h=a&&tt(a,B),p=h&&qe(h.expression,R),S=a?yi(a,p):void 0;!o&&S?.incompleteModule&&(je=!0,F.customPropertyWrites=
"unknown");function E(v,w=[],x=!1){if(!v||typeof v!="object"||d.has(v))return;d.add(v);let L=jt(),k=new Map,W=!1,D=!1,H=!1,O=!1,j=typeof v.name=="string"&&v.name!==
"ng-container"&&v.name!=="ng-template",_=new Set;typeof v.name=="string"&&_.add(v.name);let J=(U,A)=>{Ut(U,a,o),vt(k,U,A)},P=U=>{(U.dynamic||U.values.some(A=>typeof A!=
"string"))&&(W=!0,F.customPropertyWrites="unknown");for(let A of ye(U))try{ft.default.parse(A).walkDecls(Y=>{Y.prop.startsWith("--")&&J(Y.prop,{values:[Y.value],
dynamic:!1})})}catch{W=!0,F.customPropertyWrites="unknown"}};for(let U of j?v.attributes??[]:[]){if(U.name==="style"&&P({values:[U.value],dynamic:!1}),U.name===
"class")for(let A of U.value.split(/\s+/).filter(Boolean))_.add("."+A);U.name==="id"&&_.add("#"+U.value)}for(let U of j?v.inputs??[]:[]){if(U.type===2?Mn(L,"cla\
ss."+U.name,Ue(U.value,n)):["class","ngClass","id"].includes(U.name)&&Mn(L,U.name,Ue(U.value,n),wo.get((U.value.ast??U.value).constructor)==="LiteralMap"),U.type===
3&&U.name.startsWith("--")){let A=Ue(U.value,n);J(U.name.replace(/^--%NS%/,"--"),{...A,values:A.values.map(Y=>typeof Y=="number"&&U.unit?`${Y}${U.unit}`:Y)})}else if(U.
name==="style")W=!0,F.customPropertyWrites="unknown",P(Ue(U.value,n));else if(U.name==="ngStyle"){W=!0,F.customPropertyWrites="unknown";let A=Ue(U.value,n);(A.dynamic||
!A.values.length||A.values.some(Y=>!Y||typeof Y!="object"||Array.isArray(Y)))&&(W=!0,F.customPropertyWrites="unknown");for(let Y of A.values)if(Y&&typeof Y=="ob\
ject"&&!Array.isArray(Y))for(let[Ve,et]of Object.entries(Y))Ve.startsWith("--")&&J(Ve,Zn(et))}(U.name==="class"||U.name==="ngClass"||U.type===2)&&(H=!0),U.name===
"id"&&(O=!0),D=H||O}let z={selectors:_,values:k,uncertainStyles:W,uncertainClasses:D,unknownClassNames:H,unknownId:O,ancestors:w,bindings:L,hostDetached:x};if(a){
if(o){Wt(ot(a),L);let U=bt.get(a)??new Map;for(let[A,Y]of k)vt(U,A,Y);bt.set(a,U)}else if(j){let U=Ot.get(a)??[];U.push(z),Ot.set(a,U)}}if(!o&&a&&v.attributes&&
v.inputs){let U=[...Si(v,S).matches];U.some(Y=>Y.ownership==="application"&&Y.inspection==="outside")&&(je=!0,F.customPropertyWrites="unknown",z.uncertainStyles=
z.uncertainClasses=z.unknownClassNames=z.unknownId=!0);let A=U.filter(Y=>Y.node&&S?.declarations.has(Y)&&!(Y.ownership==="application"&&Y.inspection==="outside"));
j&&A.length&&Li.push({owner:a,subject:z,matches:A,values:k,selectors:_,state:L})}let K=v.tagName==="ng-template"?[]:j?[...w,z]:w,ge=x||v.tagName==="ng-template";
for(let U of["children","branches","cases","nodes"])if(Array.isArray(v[U]))for(let A of v[U])E(A,K,ge);for(let U of["empty","placeholder","loading","error"])v[U]&&
E(v[U],K,ge)}for(let v of m.nodes)E(v)}let Bn=new Map,Ri=new Set,rn=new Set,Mo=(e,n)=>{try{(n?Jn.default.parse(e):ft.default.parse(e)).walkAtRules("property",a=>{
rn.add(a.params.trim())})}catch{}},un=!1,Mi=(e,n=!1,a=!1)=>{if(a&&Ri.add(e),Bn.has(e))return;let o=[];try{let m=n?Jn.default.parse(e):ft.default.parse(e);n&&m.walkAtRules(
d=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(d.name)&&(un=!0)}),m.walkDecls(d=>{if(!d.prop.startsWith("--"))return;/\$|#\{/.
test(d.prop)&&(un=!0);let h=d.parent?.type==="rule"?d.parent.selector:void 0,p=!0;for(let E=d.parent?.parent;E&&E.type!=="root";E=E.parent)(E.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(E.name))&&(p=!1);let S=p?h?.split(",").map(E=>E.trim()).filter(E=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(E)&&!!E)??[]:[];S.length||o.push({name:d.prop});
for(let E of S)o.push({name:d.prop,value:d.value,selector:E})}),m.walkAtRules("property",d=>{o.push({name:d.params.trim()}),rn.add(d.params.trim())})}catch{un=!0}
Bn.set(e,o)},ln=new Set,xt=new Set,wt=new Set,qt=new Set;for(let[e,n]of u){if(!e.endsWith(".ts"))continue;let a=Ne.getSourceFile(e);if(a)for(let o of Pt(a)){let m=tt(
o,B);if(!m)continue;tn.add(o);let d=(w,x)=>{Ut(w,o,!0);let L=bt.get(o)??new Map;vt(L,w,x),bt.set(o,L)};for(let w of o.members)for(let x of mt(w)){if(!t.default.
isCallExpression(x.expression))continue;let L=Me(x.expression.expression,a,B);if(L!=="HostBinding"){if(!L&&B.getTypeAtLocation(x.expression.expression).flags&(t.default.
TypeFlags.Any|t.default.TypeFlags.Unknown)){F.customPropertyWrites="unknown";let j=ot(o);j.classesUnknown=j.idUnknown=!0}continue}let k=ai(x.expression,w);if(k.
dynamic){F.customPropertyWrites="unknown";let j=ot(o);j.classesUnknown=j.idUnknown=!0}let W=t.default.isPropertyDeclaration(w)?R.declarationValue(w):{values:[],
dynamic:!0},D=[...new Set(ye(k))],H=ot(o),O=[];for(let j of D){let _=j,J=D.length>1?jt():H;if(Mn(J,_,W),O.push(J),_.startsWith("style.--")){let[P,z]=_.slice(6).
split(".");d(P,{...W,dynamic:W.dynamic||k.dynamic||D.length>1,values:W.values.map(K=>typeof K=="number"&&z?`${K}${z}`:K)})}else if(_==="style"){F.customPropertyWrites=
"unknown";for(let P of ye(W))try{ft.default.parse(P).walkDecls(z=>{z.prop.startsWith("--")&&d(z.prop,{values:[z.value],dynamic:!1})})}catch{F.customPropertyWrites=
"unknown"}}}D.length>1&&O.some(j=>j.selectors.size||j.classesUnknown||j.idUnknown)&&(H.keyAlternatives??=[]).push(O)}let h=qe(m.expression,R);if(!h){F.customPropertyWrites=
"unknown";continue}let p=new Map;for(let w of o.members){let x=pe(w.name);x&&t.default.isPropertyDeclaration(w)&&w.initializer?p.set(x,w.initializer):x&&t.default.
isMethodDeclaration(w)&&t.default.isIdentifier(w.name)&&p.set(x,w.name)}let S=h.get("template");if(S){let w=R.evaluate(S);w.dynamic&&(F.customPropertyWrites="un\
known");for(let x of ye(w))$t(x,p,o)}let E=h.get("templateUrl");if(E){let w=R.evaluate(E);w.dynamic&&(F.customPropertyWrites="unknown");for(let x of ye(w)){let L=await Dn(
e,x);L?(Pi.add(L.file),$t(L.text,p,o)):F.customPropertyWrites="unknown"}}let v=h.get("host");if(v){let w=R.evaluate(v);if(w.dynamic){F.customPropertyWrites="unk\
nown";let x=ot(o);x.classesUnknown=x.idUnknown=!0}for(let x of w.values)if(x&&typeof x=="object"&&!Array.isArray(x))for(let[L,k]of Object.entries(x)){if((L==="c\
lass"||L==="id")&&typeof k!="string"){let W=ot(o);L==="class"?W.classesUnknown=!0:W.idUnknown=!0}if((L==="class"||L==="id")&&typeof k=="string"){let W=sn.get(o)??
new Set;if(L==="class")for(let D of k.split(/\s+/).filter(Boolean))W.add("."+D);else k&&W.add("#"+k);sn.set(o,W)}L==="style"&&$t(`<div style="${String(k).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,p,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(L)&&typeof k=="string"&&$t(`<div ${L}="${k.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,p,o,!0)}}}}for(let[e,n]of u)e.endsWith(".html")&&!Pi.has(e)&&$t(n);for(let e of Li){let n=new Map;for(let o of e.
matches)for(let m of sn.get(o.node)??[])e.selectors.add(m);for(let o of e.matches)if(o.kind==="directive")for(let[m,d]of bt.get(o.node)??[])vt(n,m,{...d,dynamic:!0,
classDomain:void 0});let a=jt();Wt(a,e.state);for(let o of e.matches)Wt(a,ot(o.node));Object.assign(e.state,a);for(let o of e.matches){let m=new Map;for(let[h,p]of e.
values)vt(m,h,{...p,dynamic:!0,classDomain:void 0});for(let[h,p]of n)vt(m,h,p);let d=St.get(o.node)??[];d.push({id:{},values:m,selectors:new Set(e.selectors),state:a,
parent:e.owner,subject:e.subject}),St.set(o.node,d)}n.size&&On.set(e.values,n)}if(Ft)for(let e of Rn)an.add(e);let Oi=e=>!!e&&!e.dynamic&&e.values.length>0&&Ae(
e.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),Et=e=>Ge(
e).filter(n=>typeof n=="string"||typeof n=="number").map(String),Ht=e=>e?Ae(e.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!e.
fragments||Et(e).includes(n)||!Eo.test(n)):[];for(let e of tn){let n=[],a={selectors:[":host"],host:!0};for(let[d,h]of bt.get(e)??[])n.push({name:d,selector:":h\
ost",origin:a,values:Ht(h),fragments:h.fragments,wholeValues:Et(h),complete:!je&&Oi(h)&&!(St.get(e)??[]).some(p=>p.values.has(d))&&!an.has(d)&&[...nn.get(d)??[]].
every(p=>p===e)});let o=Ot.get(e)??[],m=new Set(o.flatMap(d=>[...d.selectors]));for(let d of m){let h=o.filter(S=>S.selectors.has(d)||S.uncertainClasses&&(d.startsWith(
".")||d.startsWith("#"))),p=new Set(h.flatMap(S=>[...S.values.keys()]));for(let S of p){let E=!je&&h.length>0&&h.every(v=>!v.uncertainStyles&&!v.uncertainClasses&&
Oi(v.values.get(S)))&&!an.has(S)&&!nn.get(S)?.size;for(let v of h){let w=v.values.get(S);n.push({name:S,selector:d,values:Ht(w),complete:E,fragments:w?.fragments,
wholeValues:w?Et(w):[],subjectSelectors:[...v.selectors],partialSubject:!0,subjectClassesUnknown:v.unknownClassNames,subjectIdUnknown:v.unknownId,subjectId:v.values,
origin:{subjectId:v.values,selectors:[...v.selectors]}})}}}for(let d of o)for(let h of d.ancestors)for(let[p,S]of[...h.values,...On.get(h.values)??[]])for(let E of d.
selectors)n.push({name:p,selector:E,values:Ht(S),fragments:S.fragments,wholeValues:Et(S),complete:!1,subjectSelectors:[...d.selectors],partialSubject:!0,subjectClassesUnknown:d.
unknownClassNames,subjectIdUnknown:d.unknownId,subjectId:d.values,inherited:!0,origin:{subjectId:h.values,selectors:[...h.selectors]}});for(let d of o)for(let[h,
p]of On.get(d.values)??[])for(let S of d.selectors)n.push({name:h,selector:S,values:Ht(p),fragments:p.fragments,wholeValues:Et(p),complete:!1,subjectSelectors:[
...d.selectors],subjectId:d.values,origin:{subjectId:d.values,selectors:[...d.selectors]}});Ci.set(e,n)}for(let[e,n]of u){if(!e.endsWith(".ts"))continue;let a=Ne.
getSourceFile(e);if(a)for(let o of Pt(a)){let m=tt(o,B);if(m?.kind!=="component")continue;let d=qe(m.expression,R),h=In(d?.get("encapsulation"));(h==="scoped"||
h==="shadow")&&ln.add(o),h!=="unknown"&&xt.add(o),h==="shadow"&&wt.add(o),h==="unknown"&&qt.add(o),h==="unknown"&&Te(e,n,d.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let p=new Set;Jt.set(o,p);let S=[];Tn.set(o,S);let E=(w,x=!1)=>{S.push(
{css:w,scss:x}),Mo(w,x),h==="global"&&Mi(w,x,!0);for(let L of(0,be.collectLocalClasses)(w,x))p.add(L),h==="global"&&_e.add(L)},v=d?.get("styles");if(re&&v&&R.evaluate(
v).dynamic&&(zt=!0),v)for(let w of lt(v))!G(s,w.expression.getSourceFile().fileName)&&await Pn(w.expression.getSourceFile().fileName)&&E(w.value);for(let w of["\
styleUrl","styleUrls"]){let x=d?.get(w);if(x){re&&R.evaluate(x).dynamic&&(zt=!0);for(let L of ye(R.evaluate(x))){let k=await Dn(e,L);if(!k){zt=!0;continue}xi.set(
k.file,k.text),(h==="global"?An:Cn).add(k.file),E(k.text,k.file.endsWith(".scss"))}}}}}for(let[e,n]of u)if(/\.(css|scss)$/.test(e)&&(!Cn.has(e)||An.has(e))){Mi(
n,e.endsWith(".scss"));for(let a of(0,be.collectLocalClasses)(n,e.endsWith(".scss")))_e.add(a)}for(let e of An)for(let n of(0,be.collectLocalClasses)(xi.get(e),
e.endsWith(".scss")))_e.add(n);for(let e of Jt.values())for(let n of _e)e.add(n);let cn=re&&I.default.resolve(r,re.sourceRoot),Wn=re&&cn!==void 0?fo(re,new Map(
[...u].filter(([e])=>/\.(css|scss)$/.test(e)).map(([e,n])=>[Lt(r,e),n])),[...Vi,...[...Tn.values()].flatMap(e=>e.map(n=>n.css))],F.customPropertyWrites,rn,!zt&&
i.source_roots.some(e=>G(I.default.resolve(r,e),cn))):void 0,ji=new Map,Bi=new Map,Wi=(e,n)=>{if(!e.parent)return!0;if(!(e.subject?.hostDetached||qt.has(e.parent)))
return wt.has(e.parent)?n:(n?Bi:ji).get(e.parent)};for(let e of[!1,!0]){let n=e?Bi:ji,a=!0;for(;a;){a=!1;for(let o of tn){if(n.has(o))continue;let m=(St.get(o)??
[]).map(h=>Wi(h,e)),d=m.every(h=>h===!0)?!0:m.every(h=>h===!1)?!1:void 0;d!==void 0&&(n.set(o,d),a=!0)}}}let Ui=new Set,Ki=new WeakMap,dn=(e,n,a)=>{if(n.keyAlternatives?.
length){let S=Ki.get(n.selectors);if(S)return S.flatMap(v=>dn(e,v,a));let E=[{...n,keyAlternatives:void 0}];for(let v of n.keyAlternatives){let w=[],x=!1;for(let L of E)
for(let k of v){if(w.length>=128){x=!0;continue}let W=jt();Wt(W,L),Wt(W,k),W.keyBranch={},w.push(W)}if(E=w,x&&(F.customPropertyWrites="unknown",!Ui.has(a))){let L=a.
getSourceFile();Te(L.fileName,L.text,a.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
Ui.add(a)}}return Ki.set(n.selectors,E),E.flatMap(v=>dn(e,v,a))}let o=[...e],m=new Set([...o,...n.selectors]),d=o.filter(S=>S.startsWith(".")),h=n.classAlternatives?.
map(S=>({classes:new Set([...S,...d]),identity:S})),p=[...m].filter(S=>S.startsWith("#"));return(h?.length?h:[void 0]).flatMap(S=>(p.length>1?p:[void 0]).map(E=>{
let v=[...m].filter(x=>(!S||!x.startsWith(".")||S.classes.has(x))&&(!E||!x.startsWith("#")||x===E)),w=new Set([...n.optional].filter(x=>v.includes(x)));if([...w].
some(x=>x.startsWith(".")))for(let x of v)x.startsWith(".")&&w.add(x);if([...w].some(x=>x.startsWith("#")))for(let x of v)x.startsWith("#")&&w.add(x);return{selectors:v,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...w],classBranch:S?.identity,idBranch:E,keyBranch:n.keyBranch}}))},
kt=new Map;function zi(e,n=[]){let a=kt.get(e);if(a)return a;let o=new Set(sn.get(e)),m=St.get(e),d=(bi.get(e)??[new X.CssSelector]).map(E=>{let v=new Set;E.element&&
v.add(E.element);for(let w of E.classNames)v.add("."+w);for(let w=0;w<E.attrs.length;w+=2)E.attrs[w]==="id"&&E.attrs[w+1]&&v.add("#"+E.attrs[w+1]);return{id:{owner:e,
selector:E},values:new Map,selectors:v,state:ot(e)}}),h=128,S=(m?.length?m.every(E=>E.parent===e)?[...d,...m]:m:d).flatMap(E=>{let v=dn([...o,...E.selectors],E.
state,e),w=Math.min(32,Math.floor(h/v.length)),x=E.parent&&E.subject&&n.length<8&&![...n,e].includes(E.parent),L=x?zi(E.parent,[...n,e]):[],k=L.filter(D=>D.depth<
8).slice(0,w),W=!!E.parent&&(!x||k.length<L.length);return h=Math.max(0,h-k.length*v.length),(k.length?k:[void 0]).flatMap(D=>v.map(H=>{let O=D||v.length>1?{application:E.
id,parent:D?.id,variant:H}:E.id,j=_=>E.subject?.hostDetached||E.parent&&qt.has(E.parent)?void 0:E.parent&&wt.has(E.parent)?_:D?_?D.facts.sharedStyles:D.facts.documentStyles:
Wi(E,_);return{id:O,owner:e,depth:D?D.depth+1:0,values:E.values,facts:{...H,applicationId:O,host:!0,selectors:[":host",...H.selectors],documentStyles:j(!1),sharedStyles:j(
!0),untrackedSupply:W||!E.subject?.hostDetached&&D?.facts.untrackedSupply},parent:D&&E.subject?{context:D,subject:E.subject}:void 0}}))});return kt.set(e,S),S}for(let e of tn)
zi(e);let $i=(e,n)=>{let a=e.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(a.filter(o=>o.startsWith("#"))).size<=1&&a.length>0&&a.every(o=>n.selectors.includes(
o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},qi=new Map;function Un(e){let n=qi.get(e);if(n)return n;let a=new Map;for(let o of Ot.
get(e.owner)??[]){let m=dn(o.selectors,o.bindings,e.owner);a.set(o.values,m.map(d=>({...d,applicationId:e.id,hostDetached:o.hostDetached,documentStyles:o.hostDetached||
qt.has(e.owner)?void 0:wt.has(e.owner)?!1:e.facts.documentStyles,sharedStyles:o.hostDetached||qt.has(e.owner)?void 0:wt.has(e.owner)?!0:e.facts.sharedStyles,subjectId:m.
length>1?{node:o.values,variant:d}:o.values})))}for(let o of Ot.get(e.owner)??[]){let m=o.ancestors.flatMap(d=>a.get(d.values)??[]);for(let d of a.get(o.values)??
[])d.nativeAncestors=m}return qi.set(e,a),a}let Hi=new Map,Gi=e=>{if(!e.parent)return[];let{context:n,subject:a}=e.parent;return(Un(n).get(a.values)??[]).filter(
o=>o.keyBranch===e.facts.keyBranch&&(!o.classBranch||!e.facts.classBranch||o.classBranch===e.facts.classBranch)&&(!o.idBranch||!e.facts.idBranch||o.idBranch===e.
facts.idBranch))},Kn=e=>{let n=Hi.get(e);return n||(n=pn("",e.owner,ln.has(e.owner),[e]),Hi.set(e,n)),n},zn=new Map,_i=new Map,Yi=new Map;for(let e of kt.values())
for(let n of e)if(n.parent){let{context:a}=n.parent,o;if(n.facts.supply=m=>(o||(o=Gi(n).map(h=>(0,be.customPropertyResolver)(Kn(a),h,"incoming"))),{complete:!1,
candidates:o.map(h=>h(m)).flatMap(h=>h.candidates)}),xt.has(n.owner))for(let m of Gi(n)){if(m.sharedStyles!==!0)continue;let d=zn.get(m)??[];d.push(n),zn.set(m,
d),m.sameHost=h=>({complete:!1,candidates:d.flatMap(p=>{let S=_i.get(p);return S||(S=(0,be.customPropertyResolver)(Kn(p),p.facts,"own"),_i.set(p,S)),S(h).candidates})})}}
for(let[e,n]of St)if(xt.has(e)){for(let a of n)if(a.parent&&a.subject)for(let o of kt.get(a.parent)??[])for(let m of Un(o).get(a.subject.values)??[])zn.get(m)?.
some(d=>d.owner===e)||(m.untrackedSupply=!0)}function pn(e,n,a=!1,o){let m=[...Bn].filter(([D])=>D!==e).flatMap(([D,H])=>H.map(O=>({...O,shared:Ri.has(D)}))),d=new Set(
m.map(D=>D.name)),h=un||F.customPropertyWrites==="unknown"?"unknown":new Set([...F.customPropertyWrites??[],...d]),p=[],S=[],E=[],v=new Set,w=new Map,x=!n||!a&&
xt.has(n),L=o??(n&&!x?kt.get(n)??[]:[...kt.values()].flat()),k=(D,H)=>!!n&&H.owner===n||(n?D.sharedStyles:D.documentStyles)===!0;for(let D of L){let H=D.id,O=D.
facts,j=Un(D),_=k(O,D);if(!_&&![...j.values()].some(P=>P.some(z=>k(z,D))))continue;S.push(O),_&&(!n||D.owner===n)&&v.add(O);let J=a?{applicationId:H,host:!0,selectors:[
":host"]}:O;for(let P of Ci.get(D.owner)??[]){let z=P.subjectId?j.get(P.subjectId)??[void 0]:[void 0];for(let K of z){if(K?!k(K,D):!_)continue;let ge=P.origin?.
host?[J]:P.origin?.subjectId===P.subjectId&&K?[K]:P.origin?.subjectId?j.get(P.origin.subjectId)??[P.origin]:[P.origin];for(let U of ge)p.push({...P,applicationId:H,
subjectId:K?.subjectId??P.subjectId,subjectSelectors:K?.selectors??P.subjectSelectors,subjectClassesUnknown:K?.subjectClassesUnknown??P.subjectClassesUnknown,subjectIdUnknown:K?.
subjectIdUnknown??P.subjectIdUnknown,subjectOptionalSelectors:K?.subjectOptionalSelectors??P.subjectOptionalSelectors,complete:P.complete&&!d.has(P.name)&&(!K||
!K.subjectClassesUnknown&&!K.subjectIdUnknown&&!K.subjectOptionalSelectors?.length),origin:U?{...U,applicationId:H}:void 0})}}if(_)for(let[P,z]of D.values)p.push(
{name:P,selector:":host",applicationId:H,origin:J,incomingHost:!0,values:Ht(z),fragments:z.fragments,wholeValues:Et(z),complete:!1});for(let P of j.values())for(let z of P)
if(k(z,D)){E.push(z),D.owner!==n&&!z.hostDetached&&xt.has(D.owner)&&w.set(z,K=>{let ge=Yi.get(D);return ge||(ge=(0,be.customPropertyResolver)(Kn(D),D.facts),Yi.
set(D,ge)),ge(K)});for(let K of m)if((K.shared?z.sharedStyles:z.documentStyles)===!0&&K.selector&&K.value!==void 0&&$i(K.selector,z))for(let ge of z.selectors)p.
push({name:K.name,selector:ge,values:[K.value],applicationId:H,complete:!1,subjectSelectors:z.selectors,subjectClassesUnknown:z.subjectClassesUnknown,subjectIdUnknown:z.
subjectIdUnknown,subjectOptionalSelectors:z.subjectOptionalSelectors,subjectId:z.subjectId,origin:z})}if(_)for(let P of m)(P.shared?O.sharedStyles:O.documentStyles)===
!0&&P.selector&&P.value!==void 0&&$i(P.selector,O)&&p.push({name:P.name,selector:":host",applicationId:H,origin:J,values:[P.value],complete:!1})}if(!n)for(let D of m)
D.selector&&D.value!==void 0&&p.push({name:D.name,selector:D.selector,values:[D.value],complete:!1});let W=cn&&n&&G(cn,n.getSourceFile().fileName)&&xt.has(n)&&!wt.
has(n);return{...F,documentProperties:W?Wn?.lookup:void 0,customPropertyWrites:h,customPropertyValues:n?ct:F.customPropertyValues,registeredCustomProperties:rn,
scopedCustomProperties:p,componentStyles:a,hostSubjects:S,hostConsumers:v,nativeSubjects:E,hostInheritance:w,siblingStyles:n?Tn.get(n)?.filter(D=>D.css!==e):void 0}}
for(let[e,n]of[...u]){let o=function(p,S,E,v=_e){let w=R.evaluate(S),x=ye(w),L=C(e,n,p.getStart());for(let k of x)k==="style"?Se(R.evaluate(E),"css","style",L,"",
F,v):k==="class"?Se(R.evaluate(E),"class","class",L,"",F,v):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes(k)&&Se(R.evaluate(E),"style",k,L);w.dynamic&&Te(e,n,p.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},m=function(p){return t.default.isPropertyAccessExpression(p)&&p.name.text==="style"&&!!(B.getTypeAtLocation(p).flags&(t.default.TypeFlags.
Any|t.default.TypeFlags.Unknown))},d=function(p,S=_e){t.default.isClassDeclaration(p)&&(S=Jt.get(p)??_e);let E=si(p);if(E){let v=E.target,w=E.value;if(Ce(v))Se(
w(),"css","style",C(e,n,p.getStart()));else if(t.default.isPropertyAccessExpression(v)&&Ce(v.expression))Se(w(),v.name.text==="cssText"?"css":"style",v.name.text.
replace(/[A-Z]/g,x=>"-"+x.toLowerCase()),C(e,n,p.getStart()));else if(t.default.isElementAccessExpression(v)&&Ce(v.expression)){let x=R.evaluate(v.argumentExpression),
L=ye(x);for(let k of new Set(L))Se(w(),k==="cssText"?"css":"style",k,C(e,n,p.getStart()));(x.dynamic||!L.length)&&Te(e,n,p.getStart(),"Dynamic DOM style propert\
y cannot be fully resolved; known names were inspected.")}else(t.default.isPropertyAccessExpression(v)||t.default.isElementAccessExpression(v))&&m(v.expression)&&
Te(e,n,p.getStart(),"DOM style target type is unavailable; this style assignment requires manual review.")}if(t.default.isCallExpression(p)&&Ee(p.expression,B)){
let v=Ee(p.expression,B),w=v.receiver,x=v.name,L=Mt(p);if(L)for(let k of L)Se(R.evaluate(k.value),k.name==="cssText"?"css":"style",k.name.replace(/[A-Z]/g,W=>"-"+
W.toLowerCase()),C(e,n,p.getStart()));if(x&&["insertRule","replaceSync","replace"].includes(x)&&Ke(w)&&Se(R.evaluate(p.arguments[0]),"css","style",C(e,n,p.getStart())),
x==="setAttributeNS"&&Oe(w)&&o(p,p.arguments[1],p.arguments[2],S),x==="setAttribute"&&(Oe(w)?o(p,p.arguments[0],p.arguments[1],S):Xe(w)&&o(p,p.arguments[1],p.arguments[2],
S)),x==="setProperty"&&Ce(w)){let k=R.evaluate(p.arguments[0]),W=ye(k);for(let D of new Set(W))Se(R.evaluate(p.arguments[1]),"style",D,C(e,n,p.getStart()));(k.dynamic||
!W.length)&&Te(e,n,p.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}if(x==="setProperty"&&!Ce(w)&&m(w)&&Te(e,n,p.
getStart(),"DOM style target type is unavailable; this setProperty call requires manual review."),x==="setStyle"&&Xe(w)){let k=R.evaluate(p.arguments[1]),W=ye(k);
for(let D of new Set(W))Se(R.evaluate(p.arguments[2]),"style",D,C(e,n,p.getStart()));(k.dynamic||!W.length)&&Te(e,n,p.getStart(),"Dynamic Renderer2 style proper\
ty cannot be fully resolved; known names were inspected.")}x&&["setOption","setPaintProperty"].includes(x)&&Te(e,n,p.getStart(),"Styling inside an external rend\
ering engine requires manual review.")}t.default.forEachChild(p,v=>d(v,S))};var cs=o,ds=m,Oo=d;if(!e.endsWith(".ts"))continue;let a=Ne.getSourceFile(e);if(a){for(let p of Pt(
a)){let S=tt(p,B);if(!S)continue;let E=Jt.get(p)??_e,v=bn(S.expression),w=qe(v,R);if(!w){Te(e,n,S.expression.getStart(),"Angular decorator metadata cannot be re\
solved statically.");continue}t.default.isObjectLiteralExpression(v)&&v.properties.some(O=>!t.default.isShorthandPropertyAssignment(O)&&(!t.default.isPropertyAssignment(
O)||!pe(O.name)))&&Te(e,n,S.expression.getStart(),"Angular metadata includes unsupported spread or computed fields.");let x=new Map;for(let O of p.members){let j=pe(
O.name);j&&t.default.isPropertyDeclaration(O)&&O.initializer?x.set(j,O.initializer):j&&t.default.isMethodDeclaration(O)&&t.default.isIdentifier(O.name)&&x.set(j,
O.name)}let L=(O,j=new Set)=>{if(j.has(O)){Te(e,n,O.getStart(),"Cyclic Angular import metadata cannot be resolved.");return}if(j=new Set(j).add(O),t.default.isArrayLiteralExpression(
O)){for(let K of O.elements)L(t.default.isSpreadElement(K)?K.expression:K,j);return}let _=pi(O);if(_){L(_,j);return}let J=Vt(R.symbol(O)),P=J?.valueDeclaration??
J?.declarations?.[0],z=fi(P);if(z){L(z,j);return}P&&t.default.isClassDeclaration(P)&&(tt(P,B)||En(P)||ci(P)||P.members.some(K=>["\u0275cmp","\u0275dir","\u0275mod"].
includes(pe(K.name)??"")))||T(Ye(C(e,n,O.getStart()),"unresolved","warning","Imported Angular declaration/module metadata is unavailable; attribute directive co\
verage is incomplete.",kn))},k=w.get("imports");k&&L(k);let W=yi(p,w);S.kind==="component"&&W.incompleteModule&&T(Ye(C(e,n,(k??w.get("standalone")??S.expression).
getStart()),"source-error","error","Angular NgModule scope is incomplete, so directive coverage cannot be established.","Include the declaring module in checks.\
source_roots and use statically resolvable NgModule imports and exports."));let D=w.get("selector");D&&R.evaluate(D).dynamic&&Te(e,n,D.getStart(),"Angular selec\
tor cannot be fully resolved.");for(let O of["template","styles","templateUrl","styleUrl","styleUrls"]){let j=w.get(O);if(!j)continue;let _=R.evaluate(j);_.dynamic&&
Te(e,n,j.getStart(),`Angular ${O} cannot be fully resolved.`);for(let J of ye(_))if(O==="template"){let P=Rt(j,J),z=P?.getSourceFile();if(z&&(G(s,z.fileName)||!await Pn(
z.fileName)))continue;Xt(z?.fileName??e,z?.text??n,J,j.getStart(),x,W,P?wi(P):void 0,E,p)}else if(O!=="styles"){let P=await Dn(e,J);if(P)if(O==="templateUrl")Xt(
P.file,P.text,P.text,0,x,W,void 0,E,p);else{let z=`${P.file}:${e}:${p.getStart()}`;vi.has(z)||(vi.add(z),(0,be.checkCSS)(P.text,C(P.file,P.text),pn(P.text,p,ln.
has(p)),P.file.endsWith(".scss")))}}if(O==="styles")for(let J of lt(j)){let P=J.expression.getSourceFile();if(G(s,P.fileName)||!await Pn(P.fileName))continue;let z=Rt(
J.expression,J.value),K=z?.getStart()??J.expression.getStart(),ge=`${P.fileName}:${K}:${J.value}:${e}:${p.getStart()}`;if(Ei.has(ge))continue;Ei.add(ge);let U=z?
wi(z):void 0,A={...pn(J.value,p,ln.has(p)),emit:Y=>{let Ve=Y;if(U){let jo=J.value.split(`
`).slice(0,Y.line-1).reduce((Bo,Wo)=>Bo+Wo.length+1,0)+Y.column-1,Gn=P.text.slice(0,U(jo));Ve={...Y,line:Gn.split(`
`).length,column:Gn.length-Gn.lastIndexOf(`
`)}}F.emit(J.fragments&&Ve.rule==="parse-error"?{...Ve,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+Ve.message}:Ve)}};
(0,be.checkCSS)(J.value,z?C(P.fileName,J.value):C(P.fileName,P.text,K),A)}}let H=w.get("host");if(H){let O=R.evaluate(H);O.dynamic&&Te(e,n,H.getStart(),"Angular\
 host metadata cannot be fully resolved.");for(let j of O.values)if(j&&typeof j=="object"&&!Array.isArray(j))for(let[_,J]of Object.entries(j)){let P=C(e,n,H.getStart());
_==="class"?Se({values:[J],dynamic:J===Fe},"class","",P,"",F,E):_==="style"?Se({values:[J],dynamic:J===Fe},"css","",P,"",F,E):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test(_)&&(typeof J=="string"?Xt(e,n,`<div ${_}="${J.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,H.getStart(),x,W,void 0,E,p,!0):Te(e,n,H.getStart(),
`Cannot resolve host binding ${_}.`))}}for(let O of p.members)for(let j of mt(O)){if(!t.default.isCallExpression(j.expression))continue;let _=Me(j.expression.expression,
a,B);if(_!=="HostBinding"){!_&&B.getTypeAtLocation(j.expression.expression).flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown)&&Te(e,n,O.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let J=ai(j.expression,O),P=C(e,n,O.getStart());(J.dynamic||!J.values.
length)&&Te(e,n,O.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let z of new Set(ye(J))){let K=z;if(K==="class"||
K==="style"||K.startsWith("style.")||K.startsWith("class."))if(K.startsWith("class.")){let ge=t.default.isPropertyDeclaration(O)&&O.modifiers?.some(U=>U.kind===
t.default.SyntaxKind.ReadonlyKeyword)?R.evaluate(O.initializer):void 0;(!ge||ge.dynamic||ge.values.some(Qe))&&(0,be.checkClasses)(K.slice(6),P,F,E)}else if(t.default.
isPropertyDeclaration(O)){let[ge,U]=K.startsWith("style.")?K.slice(6).split("."):["",""];Se(R.declarationValue(O),K==="class"?"class":K==="style"?"css":"style",
ge,P,U,F,E)}else Te(e,n,O.getStart(),`Computed HostBinding ${K} cannot be resolved.`)}}}d(a)}}for(let[e,n]of u)if(!Zt.has(e)&&(e.endsWith(".html")&&Xt(e,n,n,0),
/\.(css|scss)$/.test(e))){let a=pn(n);Wn?.partials.has(Lt(r,e))&&!Cn.has(e)&&(a.documentProperties=Wn.lookup),(0,be.checkCSS)(n,C(e,n),a,e.endsWith(".scss"))}if(V)
for(let[e,n]of u){if(!e.endsWith(".ts"))continue;let a=Ne.getSourceFile(e);a&&V.typescript(a,B,q(e,n,n,o=>o),ti)}let $n=new Set;for(let e of i.exceptions){let n=c.
filter(a=>a.file===e.file&&a.rule===e.rule&&(a.rule.startsWith("i18n-")?a.source===e.source:a.source.includes(e.source))&&(e.line===void 0||a.line===e.line)&&(e.
column===void 0||a.column===e.column));if(!(0,ve.isExceptableRule)(e.rule)||n.length!==1||$n.has(n[0]))M(I.default.resolve(r,e.file),"exception-error",`Exceptio\
n must match exactly one unsuppressed diagnostic: ${e.rule} (${n.length} matches).`,e.source);else{let a=n[0];$n.add(a);let{baseline_context:o,baseline_subject:m,
...d}=a;g.push({...d,exception:e.reason})}}let Gt;if(f.baselinePath!==void 0){let e=I.default.resolve(r,f.baselinePath);if(I.default.isAbsolute(f.baselinePath)||
f.baselinePath.split("/").some(n=>!n||n==="."||n===".."||At.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(f.baselinePath))M(e,"baseline-error","Use a normalized proj\
ect-relative path for the diagnostic baseline.");else{let n=await te(e);if(n!==void 0)try{Gt=(0,ve.readBaseline)(n)}catch(a){M(e,"baseline-error",`Cannot use so\
urce baseline: ${a.message}`)}}}let qn=[],at=[];for(let e of c){if($n.has(e))continue;if(e.severity!=="error"||!(0,ve.isExceptableRule)(e.rule)){at.push(e);continue}
let n=Ne.getSourceFile(I.default.resolve(r,e.file)),a=n?(0,ve.typescriptBaselineContext)(n,e.line,e.column):[],o=e.baseline_subject?(0,ve.withBaselineContext)(e,
...a):{...e,baseline_context:null};if(!Gt||!o.baseline_context){at.push(o);continue}let m=(0,ve.fingerprint)(o),d=Gt.get(m)??0;d>0?(Gt.set(m,d-1),qn.push(o)):at.
push(o)}let Hn=(e,n)=>e.file.localeCompare(n.file)||e.line-n.line||e.column-n.column||e.rule.localeCompare(n.rule)||e.message.localeCompare(n.message);at.sort(Hn),
g.sort(Hn),qn.sort(Hn);let Qi=!at.some(e=>e.severity==="error");return{status:Qi?at.length?"warnings":"passed":"failed",valid:Qi,files:u.size+[...Zt].filter(e=>!We(
e)).length,checked:l,diagnostics:at,exceptions:g,source_roots:i.source_roots,...(0,ko.propertyWarnings)(at,b),...Gt?{existing_diagnostics:qn}:{},...oe.length?{excluded_projects:oe}:
{}}}0&&(module.exports={angularDeclarations,checkSources});
