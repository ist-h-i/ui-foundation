"use strict";var $o=Object.create;var yn=Object.defineProperty;var Ho=Object.getOwnPropertyDescriptor;var Go=Object.getOwnPropertyNames;var _o=Object.getPrototypeOf,Yo=Object.prototype.hasOwnProperty;var Fn=(p,i)=>()=>{try{return i||p((i={exports:{}}).exports,i),i.exports}catch(r){throw i=0,r}},Qo=(p,i)=>{for(var r in i)yn(p,r,{get:i[r],enumerable:!0})},eo=(p,i,r,a)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let u of Go(i))!Yo.call(p,u)&&u!==r&&yn(p,u,{get:()=>i[u],enumerable:!(a=Ho(i,u))||a.enumerable});return p};var Ve=(p,i,r)=>(r=p!=null?$o(_o(p)):{},eo(i||!p||!p.__esModule?yn(r,"default",{value:p,enumerable:!0}):r,p)),Zo=p=>eo(yn({},"__esModule",{value:!0}),p);var Zt=Fn((Ss,to)=>{to.exports=require("./runtime.cjs").compiler("typescript")});var bn=Fn((xs,no)=>{no.exports=require("./vendor/postcss.cjs").postcss});var Jn=Fn((ws,io)=>{io.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var so=Fn((Es,oo)=>{oo.exports=require("./runtime.cjs").compiler("@angular/compiler")});var fs={};Qo(fs,{angularDeclarations:()=>ds,checkSources:()=>ps});module.exports=Zo(fs);var gt=Ve(require("node:fs/promises"),1),Ie=Ve(require("node:fs"),1),O=Ve(require("node:path"),1),
e=Ve(Zt(),1),ht=Ve(bn(),1),ti=Ve(Jn(),1),ee=Ve(so(),1),Fe=require("./styles.cjs");var ao=require("./vendor/tailwindcss.cjs"),ro=Ve(bn(),1),uo=Ve(require("./vendor/postcss-selector-parser.cjs"),1),vn=Ve(require("./vendor/postcss-value-parser.cjs"),1),
lo=require("./styles.cjs"),Jo;function co(){return Jo??=(async()=>{let p=await(0,ao.__unstable__loadDesignSystem)(""),i=[...p.utilities.keys("static"),...p.utilities.
keys("functional"),...(0,lo.fallbackUtilityRoots)()],r=new Map;return Object.assign(a=>{if(r.has(a))return r.get(a);let u=p.candidatesToCss([a])[0];if(!u){r.set(
a,void 0);return}let c=ro.default.parse(u),m=[];c.walkDecls(j=>{let W=j.parent;for(;W;){if(W.type==="rule"){let Q=!1;if((0,uo.default)(se=>se.walkClasses(Z=>{Z.
value===a&&(Q=!0)})).processSync(W.selector),Q){m.push(j);break}}W=W.parent}});let l=p.parseCandidate(a)[0],F=l?.kind==="arbitrary"?l.value:l?.kind==="functiona\
l"&&l.value?.kind==="arbitrary"?l.value.value:void 0,P=new Set,S=l?.kind==="functional"||l?.kind==="arbitrary"?l.modifier:void 0,v=[F,S?.kind==="arbitrary"?S.value:
void 0].filter(j=>j!==void 0).join(" ");(0,vn.default)(v).walk(j=>{if(j.type==="function"&&j.value==="var"){let W=j.nodes.find(Q=>Q.type==="word")?.value;W&&P.add(
W)}});let D=new Map(m.filter(j=>j.prop.startsWith("--tw-")).map(j=>[j.prop,j.value])),U=(j,W=new Set)=>{let Q=(0,vn.default)(j);return Q.walk(se=>{if(se.type!==
"function"||se.value!=="var")return;let Z=se.nodes.find(ce=>ce.type==="word")?.value;if(!Z?.startsWith("--tw-")||P.has(Z))return;let re=se.nodes.findIndex(ce=>ce.
type==="div"&&ce.value===","),oe=re<0?"":vn.default.stringify(se.nodes.slice(re+1)),ae=W.has(Z)?"":U(D.get(Z)??oe,new Set([...W,Z]));return Object.assign(se,{type:"\
word",value:ae}),!1}),Q.toString()},ne=[];for(let j of m){if(j.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(j.value)&&m.some(Q=>/^--tw-mask-.*-(size|position|color)$/.
test(Q.prop)))continue;if(!j.prop.startsWith("--tw-")){ne.push([j.prop,U(j.value)]);continue}let W;if(/^--tw-gradient-(from|via|to)$/.test(j.prop))W="color";else if(j.
prop.endsWith("-color"))W="color";else if(/^--tw-mask-.*-position$/.test(j.prop))W="mask-position";else if(/^--tw-mask-.*-size$/.test(j.prop))W="mask-size";else if(/^--tw-gradient-.*-position$/.
test(j.prop))W="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(j.prop)&&F!==void 0){ne.push(["outline-width",F]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(j.prop)?W=j.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(j.prop)?W="transform":j.prop==="--tw-font-weight"?W="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(j.prop)?W="box-shadow":j.prop==="--tw-text-shadow"?W="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(j.prop)&&(W="filter");W&&ne.push([W,U(j.value)])}return r.set(a,ne),ne},{disjointClassPrefix:a=>{if(!/^[a-z]+-$/.test(a))return!1;let u=a.slice(0,-1);return!i.
some(c=>c===u||c.startsWith(`${u}-`))},variantThresholds:a=>{let u=p.parseVariant(a);for(;u?.kind==="compound";)u=u.variant;return u?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(u.root)&&u.value?.kind==="arbitrary"?[u.value.value]:[]}})})()}var te=Ve(Zt(),1),je=p=>{for(;te.default.isParenthesizedExpression(p)||te.default.isAsExpression(p)||te.default.isTypeAssertionExpression(p)||te.default.isNonNullExpression(
p)||te.default.isSatisfiesExpression(p);)p=p.expression;return p};function Xn(p){let i=je(p);return te.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&te.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===te.default.SyntaxKind.ThisKeyword&&!i.
expression.questionDotToken?i:void 0}function Xo(p,i){let r=Xn(p),a=Xn(i);return!!r&&!!a&&r.expression.name.text===a.expression.name.text}function es(p){return te.default.
isBlock(p)?p.statements.length===1&&te.default.isReturnStatement(p.statements[0])&&p.statements[0].expression?je(p.statements[0].expression):void 0:je(p)}function Jt(p,i){
let r=je(p);return te.default.isIdentifier(r)&&r.text===i}function Pt(p,i){let r=je(p);return te.default.isBinaryExpression(r)&&r.operatorToken.kind===i?r:void 0}
function ei(p,i){let r=je(p);return te.default.isStringLiteralLike(r)&&r.text===i}function po(p){return je(p).kind===te.default.SyntaxKind.NullKeyword}function ts(p,i){
if(!te.default.isIfStatement(p)||p.elseStatement)return!1;let r=Pt(p.expression,te.default.SyntaxKind.BarBarToken);if(!r)return!1;let a=Pt(r.left,te.default.SyntaxKind.
EqualsEqualsToken),u=Pt(r.right,te.default.SyntaxKind.EqualsEqualsEqualsToken),c=te.default.isBlock(p.thenStatement)&&p.thenStatement.statements.length===1?p.thenStatement.
statements[0]:p.thenStatement;return!!a&&Jt(a.left,i)&&po(a.right)&&!!u&&Jt(u.left,i)&&ei(u.right,"")&&te.default.isReturnStatement(c)&&!!c.expression&&ei(c.expression,
"")}function ns(p){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(p.text);if(!i)return!1;let r=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
a=i[1];for(let u=0;u<a.length;u++){let c=a[u];if(!r.has(c))return!1;if(a[u+1]==="-"&&u+2<a.length){let m=a[u+2],l=c.charCodeAt(0),F=m.charCodeAt(0);if(l>F)return!1;
for(let P=l;P<=F;P++)if(!r.has(String.fromCharCode(P)))return!1;u+=2}}return!0}function is(p,i){if(!te.default.isIfStatement(p)||p.elseStatement)return!1;let r=Pt(
p.expression,te.default.SyntaxKind.BarBarToken);if(!r)return!1;let a=Pt(r.left,te.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!a||!te.default.isTypeOfExpression(
je(a.left))||!Jt(je(a.left).expression,i)||!ei(a.right,"string"))return!1;let u=je(r.right);if(!te.default.isPrefixUnaryExpression(u)||u.operator!==te.default.SyntaxKind.
ExclamationToken)return!1;let c=je(u.operand);if(!te.default.isCallExpression(c)||c.arguments.length!==1||!Jt(c.arguments[0],i)||c.questionDotToken||!te.default.
isPropertyAccessExpression(c.expression)||c.expression.name.text!=="test")return!1;let m=je(c.expression.expression);if(!te.default.isRegularExpressionLiteral(m)||
!ns(m))return!1;let l=te.default.isBlock(p.thenStatement)&&p.thenStatement.statements.length===1?p.thenStatement.statements[0]:p.thenStatement;return te.default.
isThrowStatement(l)}function os(p,i){if(!te.default.isBlock(p))return!1;let r=p.statements;if(r.length!==3&&r.length!==4)return!1;let a=r[0];if(!te.default.isVariableStatement(
a)||!(a.declarationList.flags&te.default.NodeFlags.Const)||a.declarationList.declarations.length!==1)return!1;let u=a.declarationList.declarations[0];if(!te.default.
isIdentifier(u.name)||!u.initializer||!i.isTrustedInputRead(je(u.initializer)))return!1;let c=u.name.text,m=1;if(r.length===4&&!ts(r[m++],c)||!is(r[m++],c))return!1;
let l=r[m];return te.default.isReturnStatement(l)&&!!l.expression&&Jt(l.expression,c)}function fo(p,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)
return!1;let r=es(p);if(!r||!te.default.isConditionalExpression(r)||!po(r.whenFalse))return!1;let a=Xn(r.condition),u=Pt(r.whenTrue,te.default.SyntaxKind.PlusToken);
if(!a||!u||!Xo(a,u.right)||!te.default.isStringLiteralLike(je(u.left)))return!1;let c=je(u.left).text;if(!i.utilities.disjointClassPrefix(c))return!1;let m=i.resolveComputed(
a);return!!m&&os(m,i)}var Dt=Ve(require("node:path"),1),mo=Ve(bn(),1),go=Ve(Jn(),1);function ho(p,i,r,a,u,c){let m=new Set(p.entries);if(![...m].some(W=>i.has(W)))return;let l=new Set,F=new Map,P=new Set,S=new Set,v=new Set(u),D=c&&a!=="unknown"&&
p.entries.every(W=>i.has(W));function U(W,Q,se){try{let Z=se?go.default.parse(W):mo.default.parse(W);/\$|#\{|\\/.test(W)&&(D=!1),Z.walkAtRules(re=>{if(re.name.toLowerCase()===
"property"&&v.add(re.params.trim()),m.has(Q)&&se&&re.parent===Z&&re.name==="use"){let oe=/^(['"])(\.\/[\w/-]+)\1$/.exec(re.params);if(oe){let ae=Dt.default.posix.
join(Dt.default.posix.dirname(Q),oe[2]),ce=Dt.default.posix.join(Dt.default.posix.dirname(ae),"_"+Dt.default.posix.basename(ae)+".scss");i.has(ce)&&!i.has(ae+".\
scss")&&l.add(ce)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(re.name)&&(D=!1)}),Z.walkDecls(re=>{let oe=re.prop;if(!oe.startsWith(
"--"))return;let ae=re.parent;if(!m.has(Q)||ae?.type!=="rule"||ae.parent!==Z||ae.selector!==":root"){S.add(oe);return}F.has(oe)&&P.add(oe);let ce=re.source.start;
F.set(oe,{value:re.value.trim(),root:{name:oe,file:Q,line:ce.line,column:ce.column}})})}catch{D=!1}}for(let[W,Q]of i)U(Q,W,W.endsWith(".scss"));for(let W of r)U(
W,"",!0);let ne=W=>{let Q=F.get(W),se=Q?.value;return!Q||!se||P.has(W)||v.has(W)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(se)||/\$|#\{|\\/.test(
se)?{complete:!1,candidates:[]}:{complete:D&&!S.has(W)&&a!=="unknown"&&!a.has(W),candidates:[{value:se,resolve:ne,root:Q.root}]}};return{lookup:W=>S.has(W)||a!==
"unknown"&&a.has(W)?{complete:!1,candidates:[]}:ne(W),partials:l}}var Ao=require("./report.cjs");var mt=Ve(require("node:path"),1),fe=Ve(Zt(),1);var ss=["circle-check","circle-alert","info","search","x","chevron-right","chevron-down","copy","calendar","menu","plus","loader-circle"],yo=[...ss,"folder"],Fo="\
icons/lucide.ts";var Sn={basic:["action-control","core","forms","layout","disclosure","step-navigation","page-frame","navigation","feedback","data-table","selection","display","\
file-upload","dialog","dialog-variants","action-tools","navigation-menus","containers","overlays","notices","content","form-controls","date-controls","form-work\
flow","filters","collections","sortable-list","motion","trees","advanced-table","media","boards","file-browser","messaging","feature-models"],specialist:["map",
"chart","gantt","pdf-viewer","spreadsheet","diagram","scheduler","agenda","code-editor","rich-text-editor","markdown-editor","diff-viewer","json-viewer","qr-cod\
e","barcode"],named:{dialog:["Dialog","DialogTemplate","DialogCloseRequest","DialogCloseReason","DialogResult","DialogContext"]}};var bo=Sn.named;function vo(p){return["icons.ts","icons/defaults.ts",...yo.map(i=>`icons/${i}.ts`),...Sn.basic.map(i=>i+".ts"),...p.icons?.lucide_interop?[Fo]:[],
...Sn.specialist.map(i=>i+".ts"),"index.ts"]}function So(p){let{angularOutput:i,config:r,compilerHost:a,compilerOptions:u,resolutionCache:c,checker:m,fileKey:l,within:F,projectPath:P,resolveModule:S,warn:v}=p,
D=vo(r).map(oe=>mt.default.join(i,oe)),U=new Set(D.map(l)),ne=l(mt.default.join(i,"index.ts")),j=new Map(Object.entries(bo).map(([oe,ae])=>[l(mt.default.join(i,
oe+".ts")),new Set(ae)]));function W(oe,ae){return Q(oe.text,ae,oe)}function Q(oe,ae,ce){return S(oe,ae,ce)?.resolvedFileName}let se;function Z(){if(se)return se;
se=new Map;let oe=new Map;function ae(ue){let _=l(ue),J=oe.get(_);if(J)return J;let pe=[];if(oe.set(_,pe),!a.fileExists(ue))return pe;let me=a.readFile(ue);if(me===
void 0)return pe;let de=fe.default.createSourceFile(ue,me,{languageVersion:fe.default.ScriptTarget.Latest,impliedNodeFormat:fe.default.getImpliedNodeFormatForFile(
ue,c.getPackageJsonInfoCache(),a,u)},!0);for(let ge of de.statements){if(!fe.default.isExportDeclaration(ge)||!ge.moduleSpecifier||!fe.default.isStringLiteralLike(
ge.moduleSpecifier)||ge.exportClause&&!fe.default.isNamedExports(ge.exportClause))continue;let we=W(ge.moduleSpecifier,de);!we||!F(i,we)||pe.push({target:we,names:ge.
exportClause&&new Map(ge.exportClause.elements.map(be=>[be.name.text,(be.propertyName??be.name).text]))})}return pe}for(let ue of D){let pe=function(me,de,ge){let we=l(
me),be=_.get(we);be||(be=new Map,_.set(we,be)),(de===ge||!be.has(de))&&be.set(de,ge)};var ce=pe;let _=new Map,J=j.get(l(ue));for(let{target:me,names:de}of ae(ue))
if(de){for(let[ge,we]of de)if(!(J&&!J.has(ge))){pe(me,we,ge);for(let be of ae(me)){let tt=be.names?be.names.get(we):we;tt&&pe(be.target,tt,ge)}}}se.set(ue,_)}return se}
function re(oe,ae,ce){let ue=m.getSymbolAtLocation(oe),_=[];if(ue&&ue.flags&fe.default.SymbolFlags.Module)for(let J of m.getExportsOfModule(ue)){if(!ae.includes(
J.name))continue;let pe=J.flags&fe.default.SymbolFlags.Alias?m.getAliasedSymbol(J):J,me=pe.declarations?.[0]?.getSourceFile().fileName;me&&F(i,me)&&l(me)!==ce&&
_.push({imported:J.name,original:pe.name,key:l(me)})}return _}return function(ae){function ce(_,J=[],pe=!1){let me=S(_.text,ae,_);pe||p.reviewValueImport(ae,_,me);
let de=me?.resolvedFileName;if(!de||!F(i,de))return;let ge=l(de);if(U.has(ge)){let be=j.get(ge);if(!be||J.length&&J.every(tt=>be.has(tt)))return;v(ae,_,`Only na\
med public exports are supported from ${P(de)}.`,`Use named imports or re-exports of: ${[...be].join(", ")}.`);return}let we="Use a public API where available, \
or request a public export for this dependency.";if(J.length){let be=new Map,tt=re(_,J,ge),bt;for(let[Ee,We]of Z()){let Oe=l(Ee),Ue=j.get(Oe),ke=new Map(We.get(
ge));for(let{imported:Se,original:N,key:V}of tt){let ct=V===Oe?N:We.get(V)?.get(N);ct&&(!Ue||Ue.has(ct))&&!ke.has(Se)&&ke.set(Se,ct)}if(!J.some(Se=>ke.has(Se)))
continue;let Ye=mt.default.relative(mt.default.dirname(ae.fileName),Ee).split(mt.default.sep).join("/").replace(/\.ts$/,""),vt=Ye.startsWith("../")?Ye:"./"+Ye,Rt=(_.
text.endsWith(".js")?[vt+".js",vt]:[vt,vt+".js"]).find(Se=>{let N=Q(Se,ae,_);return N!==void 0&&l(N)===Oe});Rt&&(Oe!==ne?be.set(Rt,ke):J.every(Se=>ke.has(Se))&&
(bt=Rt))}let ye=[...be].find(([,Ee])=>J.every(We=>Ee.has(We))),Le=J.map(Ee=>[...be].find(([,We])=>We.has(Ee)));if(ye){let[Ee,We]=ye,Oe=J.map(Ue=>We.get(Ue)===Ue?
Ue:`${We.get(Ue)} as ${Ue}`);we=J.every(Ue=>We.get(Ue)===Ue)?`Import the same names from '${Ee}' instead.`:`Use the public exports { ${Oe.join(", ")} } from '${Ee}\
'. Keep your local aliases.`}else Le.every(Ee=>Ee!==void 0)?we="Split the import by feature: "+Le.map(([Ee,We],Oe)=>`${We.get(J[Oe])} from '${Ee}'`).join(", ")+
".":bt&&(we=`Use '${bt}' only if the app resolves all specialist dependencies. Otherwise request a feature entry.`)}v(ae,_,`Import resolves to internal generate\
d file ${P(de)}.`,we)}function ue(_){if(fe.default.isImportDeclaration(_)&&fe.default.isStringLiteralLike(_.moduleSpecifier)){let J=_.importClause?.namedBindings,
pe=J&&fe.default.isNamedImports(J)&&!_.importClause?.name?J.elements:void 0,me=_.importClause?.isTypeOnly||!!pe?.length&&pe.every(de=>de.isTypeOnly);ce(_.moduleSpecifier,
pe?.map(de=>(de.propertyName??de.name).text),me)}if(fe.default.isExportDeclaration(_)&&_.moduleSpecifier&&fe.default.isStringLiteralLike(_.moduleSpecifier)){let J=_.
exportClause,pe=J&&fe.default.isNamedExports(J)?J.elements:void 0,me=_.isTypeOnly||!!pe?.length&&pe.every(de=>de.isTypeOnly);ce(_.moduleSpecifier,pe?.map(de=>(de.
propertyName??de.name).text),me)}if(fe.default.isImportTypeNode(_)&&fe.default.isLiteralTypeNode(_.argument)&&fe.default.isStringLiteralLike(_.argument.literal)){
let J=_.qualifier;for(;J&&fe.default.isQualifiedName(J);)J=J.left;ce(_.argument.literal,J?[J.text]:[],!0)}fe.default.isCallExpression(_)&&_.expression.kind===fe.default.
SyntaxKind.ImportKeyword&&_.arguments[0]&&fe.default.isStringLiteralLike(_.arguments[0])&&ce(_.arguments[0]),fe.default.isImportEqualsDeclaration(_)&&fe.default.
isExternalModuleReference(_.moduleReference)&&_.moduleReference.expression&&fe.default.isStringLiteralLike(_.moduleReference.expression)&&ce(_.moduleReference.expression,
[],_.isTypeOnly),fe.default.forEachChild(_,ue)}ue(ae)}}var ie=Ve(Zt(),1);function xo(p,i,r){if(!r||!ie.default.isForStatement(p)||i.statements.at(-2)!==p||!ie.default.isThrowStatement(i.statements.at(-1)))return;let a=Z=>{
for(;ie.default.isParenthesizedExpression(Z)||ie.default.isAsExpression(Z)||ie.default.isTypeAssertionExpression(Z)||ie.default.isNonNullExpression(Z)||ie.default.
isSatisfiesExpression(Z);)Z=Z.expression;return Z},u=(Z,re)=>r.getSymbolAtLocation(Z)===r.getSymbolAtLocation(re)&&!!r.getSymbolAtLocation(Z),c=p.initializer,m=p.
condition,l=p.incrementor;if(!c||!ie.default.isVariableDeclarationList(c)||!(c.flags&ie.default.NodeFlags.Let)||c.declarations.length!==1)return;let F=c.declarations[0];
if(!ie.default.isIdentifier(F.name)||!F.initializer||!ie.default.isNumericLiteral(F.initializer)||Number(F.initializer.text)!==0||!m||!ie.default.isBinaryExpression(
m)||m.operatorToken.kind!==ie.default.SyntaxKind.LessThanToken||!ie.default.isIdentifier(m.left)||!u(m.left,F.name))return;let P=a(m.right);if(!ie.default.isPropertyAccessExpression(
P)||P.name.text!=="length"||!ie.default.isIdentifier(P.expression)||!l||!(ie.default.isPostfixUnaryExpression(l)||ie.default.isPrefixUnaryExpression(l))||l.operator!==
ie.default.SyntaxKind.PlusPlusToken||!ie.default.isIdentifier(l.operand)||!u(l.operand,F.name)||!ie.default.isBlock(p.statement)||p.statement.statements.length!==
2)return;let[S,v]=p.statement.statements;if(!S||!ie.default.isVariableStatement(S)||!(S.declarationList.flags&ie.default.NodeFlags.Const)||S.declarationList.declarations.
length!==1)return;let D=S.declarationList.declarations[0];if(!ie.default.isIdentifier(D.name)||!D.initializer)return;let U=a(D.initializer);if(!ie.default.isElementAccessExpression(
U)||!ie.default.isIdentifier(U.expression)||!u(U.expression,P.expression)||!ie.default.isIdentifier(U.argumentExpression)||!u(U.argumentExpression,F.name)||!v||
!ie.default.isIfStatement(v)||v.elseStatement)return;let ne=a(v.expression);if(!ie.default.isBinaryExpression(ne)||ne.operatorToken.kind!==ie.default.SyntaxKind.
EqualsEqualsEqualsToken||!ie.default.isIdentifier(ne.left)||!ie.default.isIdentifier(ne.right))return;let j=u(ne.left,D.name)?ne.right:u(ne.right,D.name)?ne.left:
void 0;if(!j||u(j,D.name)||u(j,F.name))return;let W=r.getSymbolAtLocation(j)?.valueDeclaration;if(!W||!(ie.default.isParameter(W)||ie.default.isVariableDeclaration(
W)))return;let Q=v.thenStatement;if(ie.default.isBlock(Q)){if(Q.statements.length!==1)return;Q=Q.statements[0]}if(!ie.default.isReturnStatement(Q)||!Q.expression)
return;let se=a(Q.expression);if(!(!ie.default.isIdentifier(se)||!u(se,D.name)))return{collection:P.expression,input:j}}var Ce=require("./application.cjs");var wo={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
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
eAreNoAvailableSteps":{},"uiFoundation.yearPicker.formattedYear":{year:["number"]}};var kn=require("./i18n.cjs");function us(p){function i(a,u,c){return a instanceof ee.TmplAstElement&&a.name===u&&!a.inputs.length&&!a.outputs.length&&!a.references.
length&&a.attributes.length===Object.keys(c).length&&Object.entries(c).every(([m,l])=>a.attributes.some(F=>F.name===m&&F.value===l))}if(!i(p,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||p.children.length!==
1)return!1;let r=p.children[0];return i(r,":svg:path",{d:"m6 9 6 6 6-6"})&&!r.children.length}var Nt=new Set(["node_modules",".git",".agents","dist","build","co\
verage","artifacts"]),ls=new Set([".ts",".html",".css",".scss"]),xe=Symbol("unknown"),Y=(p,i)=>i===p||!O.default.relative(p,i).startsWith(".."+O.default.sep)&&O.default.
relative(p,i)!==".."&&!O.default.isAbsolute(O.default.relative(p,i)),It=(p,i)=>O.default.relative(p,i).split(O.default.sep).join("/");function qe(p,i,r,a,u,c){let m=p.
text.slice(0,Math.max(0,p.offset)),l=m.split(`
`).length,F=m.length-m.lastIndexOf(`
`);return{file:p.file,line:l,column:F,rule:i,severity:r,message:a,suggestion:u,source:c??p.text.slice(p.offset).split(`
`)[0]??""}}var Ft=new WeakSet,Lo=new WeakMap,ni=new WeakMap;function Po(p){if(!p.dynamic&&p.values.length===1)return p.values[0];let i=p.dynamic?[...p.values,xe]:
p.values;return i.length?(Ft.add(i),Lo.set(i,p),i):xe}function Xt(p){return p===xe?{values:[],dynamic:!0}:Array.isArray(p)&&Ft.has(p)?Lo.get(p)??{values:Ae(p).filter(
i=>i!==xe),dynamic:p.includes(xe)}:{values:[p],dynamic:!1}}function Xe(p){return p===xe?!0:Array.isArray(p)&&Ft.has(p)?p.some(Xe):!!p}var $e=p=>({values:p.flatMap(
i=>i.values),dynamic:p.some(i=>i.dynamic),fragments:p.some(i=>i.fragments),completeValues:p.flatMap(He)});function Ae(p){return p.flatMap(i=>Array.isArray(i)&&Ft.
has(i)?Ae(i):[i])}function He(p){return Ae(p.fragments?p.completeValues??[]:p.values)}function xn(p,i,r){let a=Ae(p.values).filter(F=>F!==xe),u=F=>r==="&&"?!!F:
r==="||"?!F:F==null,c=a.filter(F=>!u(F)),m=p.dynamic||a.some(u),l=$e([{...p,values:c,completeValues:He(p).filter(F=>!u(F))},...m?[i()]:[]]);return{...l,dynamic:p.
dynamic||l.dynamic}}function Do(p,i,r){let a=Ae(p.values).filter(c=>c!==xe);return $e([...p.dynamic||a.some(c=>!!c)?[i()]:[],...p.dynamic||a.some(c=>!c)?[r()]:[]])}
function et(p){return p==null||["string","number","boolean"].includes(typeof p)}function ii(p,i){let r=[],a=!1;for(let m of Ae(p.values))for(let l of Ae(i.values)){
if(!et(m)||!et(l)){a=!0;continue}let F=typeof m=="string"||typeof l=="string"?String(m)+String(l):Number(m)+Number(l);typeof F=="number"&&!Number.isFinite(F)?a=
!0:r.push(F)}let u=p.dynamic||i.dynamic||a||!r.length||r.length>128,c=[];for(let m of He(p))for(let l of He(i))if(et(m)&&et(l)){let F=typeof m=="string"||typeof l==
"string"?String(m)+String(l):Number(m)+Number(l);(typeof F!="number"||Number.isFinite(F))&&c.push(F)}return u&&r.push(...p.values,...i.values),{values:r.slice(0,
128),dynamic:u,fragments:u,completeValues:c.slice(0,128)}}function Eo(p){return e.default.isBinaryExpression(p)&&p.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&
p.operatorToken.kind<=e.default.SyntaxKind.LastAssignment}function cs(p){return(e.default.isPrefixUnaryExpression(p)||e.default.isPostfixUnaryExpression(p))&&(p.
operator===e.default.SyntaxKind.PlusPlusToken||p.operator===e.default.SyntaxKind.MinusMinusToken)}function le(p){if(p&&(e.default.isIdentifier(p)||e.default.isStringLiteralLike(
p)||e.default.isNumericLiteral(p)))return p.text}function ze(p,i,r=new Set){if(r.has(p))return;if(r=new Set(r).add(p),e.default.isStringLiteralLike(p)||e.default.
isNumericLiteral(p))return p.text;if(e.default.isParenthesizedExpression(p)||e.default.isAsExpression(p)||e.default.isNonNullExpression(p)||e.default.isSatisfiesExpression(
p))return ze(p.expression,i,r);if(e.default.isBinaryExpression(p)&&p.operatorToken.kind===e.default.SyntaxKind.PlusToken){let c=ze(p.left,i,r),m=ze(p.right,i,r);
return c!==void 0&&m!==void 0?c+m:void 0}let a=i?.getSymbolAtLocation(p);a&&a.flags&e.default.SymbolFlags.Alias&&(a=i?.getAliasedSymbol(a));let u=a?.valueDeclaration;
return u&&e.default.isVariableDeclaration(u)&&e.default.isVariableDeclarationList(u.parent)&&u.parent.flags&e.default.NodeFlags.Const&&u.initializer?ze(u.initializer,
i,r):void 0}function he(p,i){if(e.default.isPropertyAccessExpression(p))return{receiver:p.expression,name:p.name.text};if(e.default.isElementAccessExpression(p))
return{receiver:p.expression,name:p.argumentExpression?ze(p.argumentExpression,i):void 0}}function yt(p){return e.default.canHaveDecorators(p)?e.default.getDecorators(
p)??[]:[]}function No(p,i){for(let r of i.statements){if(!e.default.isImportDeclaration(r)||!e.default.isStringLiteral(r.moduleSpecifier))continue;let a=r.importClause?.
namedBindings;if(a&&e.default.isNamedImports(a)&&e.default.isIdentifier(p)){let u=a.elements.find(c=>c.name.text===p.text);if(u)return{module:r.moduleSpecifier.
text,export:u.propertyName?.text??u.name.text}}if(a&&e.default.isNamespaceImport(a)&&e.default.isPropertyAccessExpression(p)&&e.default.isIdentifier(p.expression)&&
a.name.text===p.expression.text)return{module:r.moduleSpecifier.text,export:p.name.text}}}function Be(p,i,r){let a=No(p,i),u=a?.module==="@angular/core"?a.export:
void 0;if(u&&r){let c=e.default.isPropertyAccessExpression(p)?p.expression:p;r.getSymbolAtLocation(c)?.declarations?.some(l=>e.default.isImportSpecifier(l)||e.default.
isNamespaceImport(l)||e.default.isImportClause(l))||(u=void 0)}if(!u&&r){let c=r.getSymbolAtLocation(e.default.isPropertyAccessExpression(p)?p.name:p),m=new Set;
for(;c&&!m.has(c)&&m.size<32;){if(m.add(c),c.declarations?.some(l=>l.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){u=
c.name;break}for(let l of c.declarations??[]){let F=e.default.isImportSpecifier(l)?l.parent.parent.parent:e.default.isExportSpecifier(l)?l.parent.parent:void 0;
F&&(e.default.isImportDeclaration(F)||e.default.isExportDeclaration(F))&&F.moduleSpecifier&&e.default.isStringLiteral(F.moduleSpecifier)&&F.moduleSpecifier.text===
"@angular/core"&&(e.default.isImportSpecifier(l)||e.default.isExportSpecifier(l))&&(u=l.propertyName?.text??l.name.text)}if(u||!(c.flags&e.default.SymbolFlags.Alias))
break;c=r.getImmediateAliasedSymbol(c)}}return u}function Io(p,i,r){let a=Be(p,i,r);if(a==="Component")return"component";if(a==="Directive")return"directive"}var ko=new WeakMap,
To=new Map([[ee.ASTWithSource,"ASTWithSource"],[ee.LiteralPrimitive,"LiteralPrimitive"],[ee.LiteralArray,"LiteralArray"],[ee.LiteralMap,"LiteralMap"],[ee.Conditional,
"Conditional"],[ee.Binary,"Binary"],[ee.PropertyRead,"PropertyRead"],[ee.Call,"Call"],[ee.Interpolation,"Interpolation"],[ee.PrefixNot,"PrefixNot"]]);function Vt(p){
let i=ko.get(p);if(i)return i;i=[];function r(a){e.default.isClassDeclaration(a)&&i.push(a),e.default.forEachChild(a,r)}return r(p),ko.set(p,i),i}function st(p,i){
for(let r of yt(p)){if(!e.default.isCallExpression(r.expression))continue;let a=Io(r.expression.expression,p.getSourceFile(),i);if(a&&r.expression.arguments[0])
return{kind:a,expression:r.expression.arguments[0]}}}var En=class p{constructor(i,r=[],a=new Map,u=new Map,c=[],m=new Map){this.checker=i;this.libraries=r;this.
bindings=a;this.ranges=u;this.sources=c;this.builtinIntegrity=m}checker;libraries;bindings;ranges;sources;builtinIntegrity;referenceCache=new WeakMap;referenceState={
indexed:new Set,bySymbol:new Map};computedOwnerEscapeCache=new WeakMap;ownerExposure={indexed:!1,owners:new Set};methodReplacementState={indexed:!1,writes:[],byMethod:new WeakMap};symbol(i){
return e.default.isIdentifier(i)&&e.default.isShorthandPropertyAssignment(i.parent)&&i.parent.name===i?this.checker?.getShorthandAssignmentValueSymbol(i.parent):
this.checker?.getSymbolAtLocation(e.default.isPropertyAccessExpression(i)?i.name:i)}computedValue(i,r=new Set){if(!i||!e.default.isCallExpression(i)||Be(i.expression,
i.getSourceFile(),this.checker)!=="computed")return{values:[],dynamic:!0};let a=i.arguments[0];return!a||!e.default.isArrowFunction(a)||a.parameters.length?{values:[],
dynamic:!0}:e.default.isBlock(a.body)?this.blockValue(a.body,r):this.evaluate(a.body,r)}fork(){let i=new p(this.checker,this.libraries,new Map(this.bindings),new Map(
[...this.ranges].map(([r,a])=>[r,{...a}])),this.sources,this.builtinIntegrity);return i.referenceCache=this.referenceCache,i.referenceState=this.referenceState,
i.computedOwnerEscapeCache=this.computedOwnerEscapeCache,i.ownerExposure=this.ownerExposure,i.methodReplacementState=this.methodReplacementState,i}unwrapped(i){
for(;e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(i)||e.default.isSatisfiesExpression(
i);)i=i.expression;return i}standard(i,r){let a=this.symbol(i);return a?.name===r&&!!a.declarations?.some(u=>this.libraries.some(c=>Y(c,u.getSourceFile().fileName)))}ownInstanceFieldWrite(i){
if(!e.default.isPropertyAccessExpression(i)||i.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;let r=i;for(;r.parent&&!e.default.isClassDeclaration(
r.parent);)if(r=r.parent,e.default.isFunctionExpression(r)||e.default.isFunctionDeclaration(r))return!1;let a=r.parent;return!!a&&e.default.isClassDeclaration(a)&&
!a.heritageClauses?.length&&a.members.some(u=>e.default.isPropertyDeclaration(u)&&le(u.name)===i.name.text)}unknownIntrinsicMember(i,r){if(!e.default.isElementAccessExpression(
i)||ze(i.argumentExpression,this.checker)!==void 0)return!1;let a=this.unwrapped(i.expression),u=8;for(;e.default.isIdentifier(a)&&u-- >0;){let F=this.symbol(a)?.
valueDeclaration;if(!F||!e.default.isVariableDeclaration(F)||!F.initializer)break;a=this.unwrapped(F.initializer)}let c=this.checker?.getTypeAtLocation(a);if(r===
"Array"?e.default.isArrayLiteralExpression(a)||!!c&&!!this.checker?.isArrayType(c):e.default.isRegularExpressionLiteral(a)||c?.getSymbol()?.name==="RegExp")return!0;
let l=i;for(;(e.default.isParenthesizedExpression(l.parent)||e.default.isAsExpression(l.parent)||e.default.isNonNullExpression(l.parent))&&l.parent.expression===
l;)l=l.parent;return!!c&&!!(c.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&e.default.isCallExpression(l.parent)&&l.parent.arguments.includes(l)&&
!!he(l.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(he(l.parent.expression,this.checker).name??"")}builtinIntact(i){
let r=this.builtinIntegrity.get(i);if(r!==void 0)return r;let a=!0,u=c=>{if(!a||e.default.isTypeNode(c))return;e.default.isIdentifier(c)&&["Function","eval"].includes(
c.text)&&this.standard(c,c.text)&&(a=!1);let m=he(c,this.checker);if(m?.name&&["constructor","eval","Function"].includes(m.name)&&(a=!1),e.default.isCallExpression(
c)){let l=he(c.expression,this.checker);if(l?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(l.name)&&c.arguments[0]){let F=c.arguments[0],
P=8;for(;e.default.isIdentifier(F)&&P-- >0;){let S=this.symbol(F)?.valueDeclaration;if(!S||!e.default.isVariableDeclaration(S)||!S.initializer)break;F=this.unwrapped(
S.initializer)}this.unknownIntrinsicMember(F,i==="Array"?"Array":"RegExp")&&(a=!1)}}if(i==="Array"){let l=he(c,this.checker),F=l?.name;if(F&&["includes","map","\
filter","some","every","find"].includes(F)&&this.written(this.accessUse(c))&&!this.ownInstanceFieldWrite(c)&&(a=!1),this.unknownIntrinsicMember(c,"Array")&&(a=!1),
F&&["constructor","__proto__","prototype"].includes(F)&&!(F==="prototype"&&l&&this.standard(l.receiver,"Object"))&&(a=!1),l&&this.standard(l.receiver,"Object")&&
(F===void 0||["getPrototypeOf","setPrototypeOf"].includes(F))&&(a=!1),F&&["getPrototypeOf","setPrototypeOf"].includes(F)&&(a=!1),e.default.isIdentifier(c)&&c.text===
"Object"&&this.standard(c,"Object")&&this.accessUse(c)===c&&(a=!1),e.default.isBindingElement(c)){let P=c.propertyName?e.default.isComputedPropertyName(c.propertyName)?
ze(c.propertyName.expression,this.checker):le(c.propertyName):le(c.name);(P===void 0?c.propertyName&&e.default.isComputedPropertyName(c.propertyName):["construc\
tor","prototype","__proto__"].includes(P))&&(a=!1)}if(e.default.isIdentifier(c)&&c.text==="Reflect"&&this.standard(c,"Reflect")&&(a=!1),e.default.isCallExpression(
c)){let P=he(c.expression,this.checker);if(P?.name==="defineProperty"&&this.standard(P.receiver,"Object")&&c.arguments[1]){let S=ze(c.arguments[1],this.checker);
(S===void 0||["includes","map","filter","some","every","find"].includes(S))&&(a=!1)}}}if(e.default.isIdentifier(c)&&c.text===i&&this.standard(c,i)){let l=this.accessUse(
c),F=!!this.checker&&!!(this.checker.getTypeAtLocation(l).flags&(e.default.TypeFlags.NumberLike|e.default.TypeFlags.StringLike|e.default.TypeFlags.BooleanLike)),
P=e.default.isCallExpression(l.parent)&&l.parent.expression===l||e.default.isNewExpression(l.parent)&&l.parent.expression===l,S=e.default.isPropertyAccessExpression(
l)&&l.expression===c&&!!this.checker?.getTypeAtLocation(l).getCallSignatures().length,v=l.parent,D=i==="Number"&&l===c&&e.default.isCallExpression(v)&&v.arguments.
includes(l)&&e.default.isPropertyAccessExpression(v.expression)&&["map","filter","some","every","find"].includes(v.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(v.expression.expression))&&!!this.symbol(v.expression)?.declarations?.some(U=>this.libraries.some(ne=>Y(ne,U.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(l)||!F&&!P&&!S&&!D)&&(a=!1)}e.default.forEachChild(c,u)};for(let c of this.sources)u(c);return this.builtinIntegrity.
set(i,a),a}nativeIntact(i){return this.builtinIntact(i)}hasOwnCall(i){return e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(i.expression)&&
i.expression.name.text==="hasOwn"&&this.standard(i.expression.expression,"Object")&&this.builtinIntact("Object")&&i.arguments.length===2}refine(i,r,a){if(i=this.
unwrapped(i),e.default.isPrefixUnaryExpression(i)&&i.operator===e.default.SyntaxKind.ExclamationToken){this.refine(i.operand,!r,a);return}if(e.default.isBinaryExpression(
i)&&(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken&&!r||i.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken&&r)){this.refine(i.left,r,
a),this.refine(i.right,r,a);return}if(e.default.isBinaryExpression(i)&&e.default.isTypeOfExpression(this.unwrapped(i.left))&&e.default.isStringLiteralLike(i.right)&&
i.right.text==="string"&&([e.default.SyntaxKind.EqualsEqualsEqualsToken,e.default.SyntaxKind.EqualsEqualsToken].includes(i.operatorToken.kind)&&r||[e.default.SyntaxKind.
ExclamationEqualsEqualsToken,e.default.SyntaxKind.ExclamationEqualsToken].includes(i.operatorToken.kind)&&!r)){let S=this.unwrapped(this.unwrapped(i.left).expression),
v=e.default.isIdentifier(S)?this.symbol(S)?.valueDeclaration:void 0;v&&(e.default.isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(v).some(
D=>this.written(this.accessUse(D)))&&this.ranges.set(v,{...this.ranges.get(v),string:!0})}let u,c,m,l=!1;if(r&&e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.name.text==="isSafeInteger"&&this.standard(i.expression.expression,"Number")&&this.builtinIntact("Number")&&i.arguments.length===1&&
(u=i.arguments[0],l=!0),e.default.isBinaryExpression(i)){let S=i.operatorToken.kind,v=this.evaluate(i.right,a);if(!v.dynamic&&v.values.length===1&&typeof v.values[0]==
"number"){let D=v.values[0];u=i.left,r||(S={[e.default.SyntaxKind.LessThanToken]:e.default.SyntaxKind.GreaterThanEqualsToken,[e.default.SyntaxKind.LessThanEqualsToken]:e.default.
SyntaxKind.GreaterThanToken,[e.default.SyntaxKind.GreaterThanToken]:e.default.SyntaxKind.LessThanEqualsToken,[e.default.SyntaxKind.GreaterThanEqualsToken]:e.default.
SyntaxKind.LessThanToken}[S]??e.default.SyntaxKind.Unknown),S===e.default.SyntaxKind.LessThanToken?m=Math.ceil(D)-1:S===e.default.SyntaxKind.LessThanEqualsToken?
m=Math.floor(D):S===e.default.SyntaxKind.GreaterThanToken?c=Math.floor(D)+1:S===e.default.SyntaxKind.GreaterThanEqualsToken?c=Math.ceil(D):u=void 0}}if(u){let S=this.
unwrapped(u),v=e.default.isIdentifier(S)?this.symbol(S)?.valueDeclaration:void 0;if(v&&(e.default.isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(
v).some(D=>this.written(this.accessUse(D)))){let D={...this.ranges.get(v)};if(l&&(D.integer=!0),c!==void 0&&(D.min=Math.max(D.min??-1/0,c)),m!==void 0&&(D.max=Math.
min(D.max??1/0,m)),this.ranges.set(v,D),D.integer&&Number.isSafeInteger(D.min)&&Number.isSafeInteger(D.max)&&D.max-D.min<128){let U=Array.from({length:Math.max(
0,D.max-D.min+1)},(j,W)=>D.min+W),ne=this.bindings.get(v);this.bindings.set(v,{values:ne&&!ne.dynamic?ne.values.filter(j=>U.includes(j)):U,dynamic:!1})}}}if(!r||
!e.default.isCallExpression(i))return;let F,P;if(e.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Ar\
ray")&&i.arguments.length===1){let S=this.evaluate(i.expression.expression,a);!S.dynamic&&S.values.every(v=>Array.isArray(v)&&!Ft.has(v)&&v.every(D=>typeof D=="\
string"||typeof D=="number"))&&(F=i.arguments[0],P={values:S.values.flatMap(v=>v),dynamic:!1})}else if(this.hasOwnCall(i)){let S=this.evaluate(i.arguments[0],a),
v=this.unwrapped(i.arguments[1]),D=e.default.isIdentifier(v)?this.symbol(v)?.valueDeclaration:void 0,U=this.evaluate(v,a);(D&&this.ranges.get(D)?.string||!U.dynamic&&
U.values.length>0&&U.values.every(j=>typeof j=="string"))&&!S.dynamic&&S.values.every(j=>!!j&&typeof j=="object"&&!Array.isArray(j))&&(F=i.arguments[1],P={values:S.
values.flatMap(j=>Object.keys(j)),dynamic:!1})}if(F&&P){F=this.unwrapped(F);let S=e.default.isIdentifier(F)?this.symbol(F)?.valueDeclaration:void 0;if(S&&(e.default.
isParameter(S)||e.default.isVariableDeclaration(S))&&!this.references(S).some(v=>this.written(this.accessUse(v)))){let v=this.bindings.get(S);this.bindings.set(
S,v&&!v.dynamic?{values:v.values.filter(D=>P.values.includes(D)),dynamic:!1}:P)}}}blockValue(i,r){let a=[],u=256,c=(l,F)=>{let P=F;for(let S of l){let v=[];for(let D of P){
if(--u<0){a.push({values:[],dynamic:!0});continue}let U=D.evaluator,ne=xo(S,i,this.checker);if(ne){let j=U.evaluate(ne.collection,r),W=j.values.filter(oe=>Array.
isArray(oe)&&!Ft.has(oe)),Q=W.flat().filter(et),se=!j.dynamic&&W.length===j.values.length&&W.length>0&&W.every(oe=>oe.length<=32&&oe.every(et)),Z=U.evaluate(ne.
input,r),re=Z.dynamic?Q:Q.filter(oe=>Ae(Z.values).some(ae=>oe===ae));a.push({values:re,dynamic:!se||D.uncertain}),v.push({...D,uncertain:D.uncertain||!se});continue}
if(e.default.isReturnStatement(S)){let j=S.expression?U.evaluate(S.expression,r):{values:[void 0],dynamic:!1};a.push({...j,dynamic:j.dynamic||D.uncertain})}else if(!e.default.
isThrowStatement(S))if(e.default.isBlock(S))v.push(...c(S.statements,[D]));else if(e.default.isIfStatement(S)){let j=U.evaluate(S.expression,r),W=Ae(j.values).filter(
Q=>Q!==xe);for(let Q of[!0,!1]){if(!j.dynamic&&!W.some(re=>!!re===Q))continue;let se={evaluator:U.fork(),uncertain:D.uncertain};se.evaluator.refine(S.expression,
Q,r);let Z=Q?S.thenStatement:S.elseStatement;v.push(...Z?c(e.default.isBlock(Z)?Z.statements:[Z],[se]):[se])}}else if(e.default.isVariableStatement(S)&&S.declarationList.
flags&e.default.NodeFlags.Const&&S.declarationList.declarations.every(j=>e.default.isIdentifier(j.name))){for(let j of S.declarationList.declarations)U.bindings.
set(j,U.declarationValue(j,r));v.push(D)}else{let j=W=>{e.default.isFunctionLike(W)||e.default.isClassDeclaration(W)||e.default.isClassExpression(W)||(e.default.
isReturnStatement(W)&&W.expression&&a.push({...U.evaluate(W.expression,r),dynamic:!0}),e.default.forEachChild(W,j))};j(S);for(let[W,Q]of U.bindings)U.bindings.set(
W,{...Q,dynamic:!0});v.push({evaluator:U,uncertain:!0})}}P=v}return P},m=c(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return m.length&&a.push({values:[
void 0],dynamic:m.some(l=>l.uncertain)}),a.length?$e(a):{values:[],dynamic:!1}}argumentValue(i,r){let a=r.dynamic;for(let u of this.references(i)){let c=!1,m=u;
for(;m.parent&&m.parent!==i.parent;){if(m=m.parent,e.default.isTryStatement(m)||e.default.isFunctionLike(m)){c=!1;break}e.default.isThrowStatement(m)&&(c=!0)}if(!c&&
(this.written(this.accessUse(u))&&(a=!0),r.values.some(l=>!!l&&typeof l=="object"))){let l=u.parent;!(e.default.isPropertyAccessExpression(l)&&l.expression===u&&
["includes","join"].includes(l.name.text)&&e.default.isCallExpression(l.parent)&&l.parent.expression===l&&this.builtinIntact("Array")&&r.values.every(P=>Array.isArray(
P)&&P.every(S=>S===null||["string","number","boolean","undefined"].includes(typeof S))))&&this.objectReferenceUnsafe(u,r)&&(a=!0)}}return{...r,dynamic:a}}methodReplacementConstructor(i,r,a=new Set){
if(i=this.unwrapped(i),a.has(i)||a.size>8)return!1;a=new Set(a).add(i);let u=this.symbol(i);u&&u.flags&e.default.SymbolFlags.Alias&&(u=this.checker?.getAliasedSymbol(
u));let c=u?.valueDeclaration;return c===r?!this.references(r).some(m=>this.written(this.accessUse(m))):!!c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(
c.parent)&&!!(c.parent.flags&e.default.NodeFlags.Const)&&!this.references(c).some(m=>this.written(m))&&!!c.initializer&&this.methodReplacementConstructor(c.initializer,
r,a)}methodReplacementReceiver(i,r,a=new Set){if(i=this.unwrapped(i),!this.checker||a.has(i)||a.size>8)return!1;if(a=new Set(a).add(i),e.default.isIdentifier(i)){
let l=this.symbol(i)?.valueDeclaration;if(l&&this.references(l).some(F=>this.written(F)))return!1;if(l&&e.default.isVariableDeclaration(l)&&e.default.isVariableDeclarationList(
l.parent)&&l.parent.flags&e.default.NodeFlags.Const&&l.initializer)return this.methodReplacementReceiver(l.initializer,r,a);if(!l||!e.default.isParameter(l))return!1}else{
if(e.default.isNewExpression(i))return e.default.isClassDeclaration(r.parent)&&this.methodReplacementConstructor(i.expression,r.parent);if(i.kind===e.default.SyntaxKind.
ThisKeyword){let l=i.parent;for(;l&&!e.default.isClassDeclaration(l)&&!e.default.isClassExpression(l);){if(e.default.isFunctionDeclaration(l)||e.default.isFunctionExpression(
l)||e.default.canHaveModifiers(l)&&e.default.getModifiers(l)?.some(F=>F.kind===e.default.SyntaxKind.StaticKeyword))return!1;l=l.parent}if(!l)return!1}else return!1}
let u=le(r.name),c=this.checker.getTypeAtLocation(i);return!u||c.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)||c.getConstructSignatures().length?
!1:this.checker.getPropertyOfType(c,u)?.valueDeclaration===r}methodReplacementCallable(i,r=new Set){if(i=this.unwrapped(i),r.has(i)||r.size>8)return;if(r=new Set(
r).add(i),e.default.isArrowFunction(i)||e.default.isFunctionExpression(i))return i;if(!e.default.isIdentifier(i))return;let a=this.symbol(i);a&&a.flags&e.default.
SymbolFlags.Alias&&(a=this.checker?.getAliasedSymbol(a));let u=a?.valueDeclaration;if(!(!u||u.getSourceFile().isDeclarationFile||this.references(u).some(c=>this.
written(c)))){if(e.default.isFunctionDeclaration(u))return u.body?u:void 0;if(e.default.isVariableDeclaration(u)&&e.default.isVariableDeclarationList(u.parent)&&
u.parent.flags&e.default.NodeFlags.Const&&u.initializer){let c=m=>{for(let l=m.parent;l;l=l.parent){if(e.default.isPropertyDeclaration(l)&&!l.modifiers?.some(F=>F.
kind===e.default.SyntaxKind.StaticKeyword))return l;if(e.default.isFunctionLike(l)){if((e.default.isArrowFunction(l)||e.default.isFunctionExpression(l))&&e.default.
isExternalModule(l.getSourceFile())&&!l.asteriskToken&&!l.modifiers?.some(F=>F.kind===e.default.SyntaxKind.AsyncKeyword)){let F=l;for(;(e.default.isParenthesizedExpression(
F.parent)||e.default.isAsExpression(F.parent)||e.default.isTypeAssertionExpression(F.parent)||e.default.isNonNullExpression(F.parent)||e.default.isSatisfiesExpression(
F.parent))&&F.parent.expression===F;)F=F.parent;let P=e.default.isCallExpression(F.parent)&&F.parent.expression===F,S=!1;if(P&&e.default.isFunctionExpression(l)&&
!l.name){let v=D=>{e.default.isIdentifier(D)&&D.text==="arguments"&&(S=!0),S||e.default.forEachChild(D,v)};v(l)}if(P&&(!e.default.isFunctionExpression(l)||!l.name&&
!S))continue}return l}if(e.default.isSourceFile(l))return l}return m.getSourceFile()};return u.getSourceFile()===i.getSourceFile()&&i.getStart()<u.getEnd()&&c(u)===
c(i)?void 0:this.methodReplacementCallable(u.initializer,r)}}}methodReplacements(i){let r=this.methodReplacementState,a=r.byMethod.get(i);if(a)return a;if(!r.indexed){
r.indexed=!0;let m=l=>{if(!e.default.isTypeNode(l)){if(e.default.isBinaryExpression(l)&&l.operatorToken.kind===e.default.SyntaxKind.EqualsToken){let F=he(this.unwrapped(
l.left),this.checker);F&&r.writes.push({...F,value:l.right})}if(e.default.isCallExpression(l)&&l.arguments.length===2){let F=he(this.unwrapped(l.expression),this.
checker),P=this.unwrapped(l.arguments[1]);if(F?.name==="assign"&&this.standard(this.unwrapped(F.receiver),"Object")&&this.builtinIntact("Object")&&e.default.isObjectLiteralExpression(
P)&&P.properties.every(S=>(e.default.isPropertyAssignment(S)||e.default.isShorthandPropertyAssignment(S))&&le(S.name)!==void 0)){let S=new Map;for(let v of P.properties)
e.default.isPropertyAssignment(v)&&le(v.name)!=="__proto__"?S.set(le(v.name),v.initializer):e.default.isShorthandPropertyAssignment(v)&&S.set(v.name.text,v.name);
for(let[v,D]of S)r.writes.push({receiver:l.arguments[0],name:v,value:D})}}e.default.forEachChild(l,m)}};for(let l of this.sources.length?this.sources:[i.getSourceFile()])
m(l)}let u=[],c=le(i.name);for(let m of r.writes){if(!c||m.name!==c||!this.methodReplacementReceiver(m.receiver,i))continue;let l=this.methodReplacementCallable(
m.value);!l?.body||l.asteriskToken||l.modifiers?.some(F=>F.kind===e.default.SyntaxKind.AsyncKeyword)||l.parameters.some(F=>!e.default.isIdentifier(F.name)||F.dotDotDotToken||
F.initializer)||u.push(l)}return r.byMethod.set(i,u),u}methodValue(i,r,a=new Set){if(!i.body||a.has(i)||a.size>40||!e.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(P=>P.kind===e.default.SyntaxKind.ProtectedKeyword||P.kind===e.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(P=>P.kind===e.default.SyntaxKind.AsyncKeyword||
P.kind===e.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(P=>!e.default.isIdentifier(P.name)||P.dotDotDotToken||P.initializer))return{values:[],
dynamic:!0};let u=this.methodReplacements(i),c=u.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(P=>this.written(this.accessUse(P))),m=this.
fork();for(let[P,S]of this.runtimeParameters(i).entries())m.bindings.set(S,this.argumentValue(S,r[P]??{values:[],dynamic:!0}));let l=new Set(a).add(i),F=$e([m.blockValue(
i.body,l),...u.map(P=>{if(!P.body)return{values:[],dynamic:!0};let S=this.fork();for(let[D,U]of this.runtimeParameters(P).entries())S.bindings.set(U,this.argumentValue(
U,r[D]??{values:[],dynamic:!0}));let v=new Set(l).add(P);return e.default.isBlock(P.body)?S.blockValue(P.body,v):S.evaluate(P.body,v)})]);return c?{...F,dynamic:!0,
classDomain:void 0}:F}runtimeParameters(i){return i.parameters.filter(r=>!e.default.isIdentifier(r.name)||r.name.text!=="this")}functionValue(i,r){let a=this.symbol(
i.expression);a&&a.flags&e.default.SymbolFlags.Alias&&(a=this.checker?.getAliasedSymbol(a));let u=a?.valueDeclaration;if(u&&e.default.isMethodDeclaration(u))return this.
methodValue(u,i.arguments.map(F=>this.evaluate(F,r)),r);let c=u&&e.default.isFunctionDeclaration(u)?u:u&&e.default.isVariableDeclaration(u)&&e.default.isVariableDeclarationList(
u.parent)&&u.parent.flags&e.default.NodeFlags.Const&&u.initializer&&e.default.isArrowFunction(u.initializer)?u.initializer:void 0;if(!c?.body||c.getSourceFile().
isDeclarationFile||!u||r.has(c)||r.size>40||c.modifiers?.some(F=>F.kind===e.default.SyntaxKind.AsyncKeyword)||e.default.isFunctionDeclaration(c)&&c.asteriskToken||
c.parameters.some(F=>!e.default.isIdentifier(F.name)||F.dotDotDotToken||F.initializer)||this.references(u).some(F=>this.written(this.accessUse(F))))return;let m=this.
fork();for(let[F,P]of this.runtimeParameters(c).entries()){let S=this.evaluate(i.arguments[F],r);m.bindings.set(P,this.argumentValue(P,S))}let l=new Set(r).add(
c);return e.default.isBlock(c.body)?m.blockValue(c.body,l):m.evaluate(c.body,l)}exported(i){if(!e.default.isVariableDeclaration(i)||!e.default.isVariableDeclarationList(
i.parent)||!e.default.isVariableStatement(i.parent.parent))return!1;let r=i.parent.parent,a=r.parent;if(!e.default.isSourceFile(a))return!1;if(r.modifiers?.some(
m=>m.kind===e.default.SyntaxKind.ExportKeyword))return!0;let u=i.name,c=u&&this.checker?.getSymbolAtLocation(u);return!!c&&a.statements.some(m=>e.default.isExportDeclaration(
m)&&m.exportClause&&e.default.isNamedExports(m.exportClause)&&m.exportClause.elements.some(l=>this.checker?.getExportSpecifierLocalTargetSymbol(l)===c))}inputOwned(i){
if(yt(i).some(l=>Be(e.default.isCallExpression(l.expression)?l.expression.expression:l.expression,i.getSourceFile(),this.checker)==="Input"))return!0;if(!e.default.
isClassDeclaration(i.parent))return!1;let r=st(i.parent,this.checker),a=r&&Ze(r.expression,this)?.get("inputs");if(!a)return!1;let u=this.evaluate(a),c=le(i.name),
m=u.values.flatMap(l=>Array.isArray(l)?l:[l]);return u.dynamic||m.some(l=>typeof l=="string"?l.split(":")[0].trim()===c:l&&typeof l=="object"&&!Array.isArray(l)?
l.name===c:!0)}accessUse(i){let r=i;for(;(e.default.isPropertyAccessExpression(r.parent)||e.default.isElementAccessExpression(r.parent))&&r.parent.expression===
r||(e.default.isParenthesizedExpression(r.parent)||e.default.isAsExpression(r.parent)||e.default.isTypeAssertionExpression(r.parent)||e.default.isNonNullExpression(
r.parent)||e.default.isSatisfiesExpression(r.parent))&&r.parent.expression===r;)r=r.parent;return r}written(i){let r=i;for(;;){let u=r.parent;if((e.default.isParenthesizedExpression(
u)||e.default.isAsExpression(u)||e.default.isTypeAssertionExpression(u)||e.default.isNonNullExpression(u)||e.default.isSatisfiesExpression(u))&&u.expression===r||
e.default.isPropertyAssignment(u)&&u.initializer===r||e.default.isShorthandPropertyAssignment(u)&&u.name===r||(e.default.isSpreadElement(u)||e.default.isSpreadAssignment(
u))&&u.expression===r||e.default.isArrayLiteralExpression(u)&&u.elements.some(c=>c===r)||e.default.isObjectLiteralExpression(u)&&u.properties.some(c=>c===r))r=u;else
break}let a=r.parent;return e.default.isBinaryExpression(a)&&a.left===r&&a.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&a.operatorToken.kind<=e.default.
SyntaxKind.LastAssignment||(e.default.isForOfStatement(a)||e.default.isForInStatement(a))&&a.initializer===r||(e.default.isPrefixUnaryExpression(a)||e.default.isPostfixUnaryExpression(
a))&&[e.default.SyntaxKind.PlusPlusToken,e.default.SyntaxKind.MinusMinusToken].includes(a.operator)||e.default.isDeleteExpression(a)}objectReferenceUnsafe(i,r){
let a=this.accessUse(i);if(this.written(a)||e.default.isCallExpression(a.parent)&&a.parent.expression===a)return!0;let u=r.values,c=i;for(;c!==a;){let m=c.parent;
if(e.default.isPropertyAccessExpression(m)||e.default.isElementAccessExpression(m)){let l=e.default.isPropertyAccessExpression(m)?m.name.text:m.argumentExpression&&
(e.default.isStringLiteralLike(m.argumentExpression)||e.default.isNumericLiteral(m.argumentExpression))?m.argumentExpression.text:void 0;if(l===void 0){if(u.some(
F=>!F||typeof F!="object"||Object.values(F).some(P=>P!==null&&typeof P=="object")))return!0;u=u.flatMap(F=>Object.values(F)),c=m;continue}u=u.flatMap(F=>F&&typeof F==
"object"?[F[l]??xe]:[xe])}c=m}return u.some(m=>m===xe||!!m&&typeof m=="object")}closedComputedBody(i){if(!i.modifiers?.some(u=>u.kind===e.default.SyntaxKind.ReadonlyKeyword)||
i.modifiers.some(u=>u.kind===e.default.SyntaxKind.StaticKeyword)||this.inputOwned(i)||e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(i.parent)||
this.references(i).some(u=>this.written(this.accessUse(u))))return;let r=i.initializer;if(!r||!e.default.isCallExpression(r)||Be(r.expression,r.getSourceFile(),
this.checker)!=="computed")return;let a=r.arguments[0];return a&&e.default.isArrowFunction(a)&&!a.parameters.length?a.body:void 0}computedMemberValue(i,r=new Set){
let a=this.closedComputedBody(i);return a?{...e.default.isBlock(a)?this.blockValue(a,r):this.evaluate(a,r),classDomain:a}:{values:[],dynamic:!0}}computedCallBody(i){
let r=this.symbol(i.expression)?.valueDeclaration;return r&&e.default.isPropertyDeclaration(r)?this.closedComputedBody(r):void 0}trustedInputRead(i){if(!e.default.
isCallExpression(i)||i.arguments.length||!e.default.isPropertyAccessExpression(i.expression)||i.expression.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;
let r=this.symbol(i.expression)?.valueDeclaration;if(!r||!e.default.isPropertyDeclaration(r)||!r.modifiers?.some(u=>u.kind===e.default.SyntaxKind.ReadonlyKeyword)||
r.modifiers.some(u=>u.kind===e.default.SyntaxKind.StaticKeyword)||!e.default.isClassDeclaration(r.parent)||this.computedOwnerEscaped(r.parent)||this.references(
r).some(u=>this.written(this.accessUse(u))))return!1;let a=r.initializer;return!!a&&e.default.isCallExpression(a)&&Be(a.expression,a.getSourceFile(),this.checker)===
"input"}classGuardIntact(){if(!this.builtinIntact("RegExp"))return!1;let i=!0,r=a=>{if(!i||e.default.isTypeNode(a))return;let u=he(a,this.checker);if(e.default.
isIdentifier(a)&&["Function","eval"].includes(a.text)&&this.standard(a,a.text)&&(i=!1),u?.name&&["getPrototypeOf","setPrototypeOf"].includes(u.name)&&(i=!1),this.
unknownIntrinsicMember(a,"RegExp")&&(i=!1),u?.name&&["constructor","__proto__","prototype"].includes(u.name)&&!(u.name==="prototype"&&this.standard(u.receiver,"\
Object"))&&(i=!1),u&&this.standard(u.receiver,"Object")&&(u.name===void 0||["getPrototypeOf","setPrototypeOf"].includes(u.name))&&(i=!1),e.default.isIdentifier(
a)&&a.text==="Object"&&this.standard(a,"Object")&&this.accessUse(a)===a&&(i=!1),e.default.isBindingElement(a)){let c=a.propertyName?e.default.isComputedPropertyName(
a.propertyName)?ze(a.propertyName.expression,this.checker):le(a.propertyName):le(a.name);(c===void 0?a.propertyName&&e.default.isComputedPropertyName(a.propertyName):
["constructor","prototype","__proto__"].includes(c))&&(i=!1)}if(e.default.isElementAccessExpression(a)&&this.standard(a.expression,"Object")&&(i=!1),e.default.isIdentifier(
a)&&a.text==="Reflect"&&this.standard(a,"Reflect")&&(i=!1),(e.default.isPropertyAccessExpression(a)&&["test","exec"].includes(a.name.text)&&this.written(a)||e.default.
isElementAccessExpression(a)&&a.argumentExpression&&(!e.default.isStringLiteralLike(a.argumentExpression)||["test","exec"].includes(a.argumentExpression.text))&&
this.written(a)&&/RegExp|prototype/.test(a.expression.getText()))&&(i=!1),e.default.isCallExpression(a)&&he(a.expression,this.checker)){let c=he(a.expression,this.
checker).name;if((c==="getPrototypeOf"||c==="setPrototypeOf")&&(i=!1),c==="defineProperty"){let m=this.evaluate(a.arguments[1]);(m.dynamic||m.values.some(l=>l===
"test"||l==="exec"))&&(i=!1)}if(c&&["defineProperties","assign"].includes(c))for(let m of a.arguments.slice(1))e.default.isObjectLiteralExpression(m)&&m.properties.
some(l=>["test","exec"].includes(le(l.name)??""))&&(i=!1)}e.default.forEachChild(a,r)};for(let a of this.sources)r(a);return i}computedOwnerEscaped(i){if(i.heritageClauses?.
some(c=>c.token===e.default.SyntaxKind.ExtendsKeyword))return!0;if(!this.ownerExposure.indexed){this.ownerExposure.indexed=!0;let c=S=>{S&&S.flags&e.default.SymbolFlags.
Alias&&(S=this.checker?.getAliasedSymbol(S));let v=S?.valueDeclaration;v&&e.default.isClassDeclaration(v)&&this.ownerExposure.owners.add(v)},m=new Set,l=S=>{if(!(!S||
m.has(S))){if(m.add(S),S.isUnionOrIntersection()){for(let v of S.types)l(v);return}for(let v of S.aliasTypeArguments??[])l(v);if(S.flags&e.default.TypeFlags.Object&&
S.objectFlags&e.default.ObjectFlags.Reference)for(let v of this.checker?.getTypeArguments(S)??[])l(v);if(!S.getConstructSignatures().length&&(c(S.getSymbol()),S.
isClassOrInterface()))for(let v of S.getBaseTypes()??[])l(v)}},F=S=>{e.default.isTypeReferenceNode(S)&&c(this.checker?.getSymbolAtLocation(S.typeName)),e.default.
forEachChild(S,F)},P=S=>{if(e.default.isTypeNode(S)){F(S);return}if((e.default.isIdentifier(S)&&!(e.default.isPropertyAccessExpression(S.parent)&&S.parent.name===
S)||e.default.isPropertyAccessExpression(S))&&!e.default.isImportSpecifier(S.parent)&&!e.default.isImportClause(S.parent)&&!e.default.isExportSpecifier(S.parent)&&
!e.default.isExportAssignment(S.parent)){let v=this.symbol(S);v&&v.flags&e.default.SymbolFlags.Alias&&(v=this.checker?.getAliasedSymbol(v));let D=v?.valueDeclaration;
D&&e.default.isClassDeclaration(D)&&S!==D.name&&c(v)}e.default.isNewExpression(S)&&(c(this.symbol(this.unwrapped(S.expression))),l(this.checker?.getTypeAtLocation(
S))),(e.default.isAsExpression(S)||e.default.isTypeAssertionExpression(S))&&(l(this.checker?.getTypeAtLocation(S.expression)),l(this.checker?.getTypeAtLocation(
S))),(e.default.isParameter(S)||e.default.isPropertyDeclaration(S)||e.default.isVariableDeclaration(S)||e.default.isPropertyAccessExpression(S)||e.default.isElementAccessExpression(
S)||e.default.isCallExpression(S))&&l(this.checker?.getTypeAtLocation(S)),e.default.isClassDeclaration(S)&&S.heritageClauses?.some(v=>v.token===e.default.SyntaxKind.
ExtendsKeyword)&&l(this.checker?.getTypeAtLocation(S)),e.default.forEachChild(S,P)};for(let S of this.sources)P(S)}if(this.ownerExposure.owners.has(i))return!0;
let r=this.computedOwnerEscapeCache.get(i);if(r!==void 0)return r;let a=!1,u=c=>{if(!(a||e.default.isClassDeclaration(c)||e.default.isClassExpression(c)||e.default.
isFunctionDeclaration(c)||e.default.isFunctionExpression(c)||(e.default.isMethodDeclaration(c)||e.default.isGetAccessorDeclaration(c)||e.default.isSetAccessorDeclaration(
c))&&c.parent!==i)){if(c.kind===e.default.SyntaxKind.ThisKeyword){let m=c,l=!1;for(;(e.default.isParenthesizedExpression(m.parent)||e.default.isAsExpression(m.parent)||
e.default.isTypeAssertionExpression(m.parent)||e.default.isNonNullExpression(m.parent))&&m.parent.expression===m;)l||=e.default.isAsExpression(m.parent)||e.default.
isTypeAssertionExpression(m.parent),m=m.parent;let F=m.parent;(l||!(e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(F))||F.expression!==
m||e.default.isElementAccessExpression(F)&&this.written(this.accessUse(F)))&&(a=!0)}e.default.forEachChild(c,u)}};for(let c of i.members)!e.default.isClassStaticBlockDeclaration(
c)&&!(e.default.canHaveModifiers(c)&&e.default.getModifiers(c)?.some(m=>m.kind===e.default.SyntaxKind.StaticKeyword))&&u(c);return this.computedOwnerEscapeCache.
set(i,a),a}references(i){let r=this.referenceCache.get(i);if(r)return r;let a=i.name,u=a?this.checker?.getSymbolAtLocation(a):void 0;if(!u)return[];u.flags&e.default.
SymbolFlags.Alias&&(u=this.checker?.getAliasedSymbol(u));let c=l=>{if(!e.default.isTypeNode(l)){if(e.default.isPropertyAccessExpression(l)||e.default.isIdentifier(
l)&&!(e.default.isPropertyAccessExpression(l.parent)&&l.parent.name===l)){let F=this.symbol(l);if(F&&F.flags&e.default.SymbolFlags.Alias&&(F=this.checker?.getAliasedSymbol(
F)),F){let P=this.referenceState.bySymbol.get(F)??[];P.push(l),this.referenceState.bySymbol.set(F,P)}}e.default.forEachChild(l,c)}};for(let l of this.sources.length?
this.sources:[i.getSourceFile()])this.referenceState.indexed.has(l)||(this.referenceState.indexed.add(l),c(l));let m=(u?this.referenceState.bySymbol.get(u)??[]:
[]).filter(l=>l!==a);return this.referenceCache.set(i,m),m}declarationValue(i,r=new Set){let a=this.evaluate(i.initializer,r),u=e.default.isVariableDeclaration(
i)?!(e.default.isVariableDeclarationList(i.parent)&&i.parent.flags&e.default.NodeFlags.Const):e.default.isPropertyDeclaration(i)?!i.modifiers?.some(m=>m.kind===
e.default.SyntaxKind.ReadonlyKeyword)||this.inputOwned(i):!1;e.default.isPropertyDeclaration(i)&&e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(
i.parent)&&(u=!0);let c=[];for(let m of this.references(i)){let l=m.parent;if(this.written(this.accessUse(m))&&(u=!0),e.default.isBinaryExpression(l)&&l.left===
m&&l.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&l.operatorToken.kind<=e.default.SyntaxKind.LastAssignment?(u=!0,l.operatorToken.kind===e.default.
SyntaxKind.EqualsToken&&c.push(this.evaluate(l.right,r))):(e.default.isPostfixUnaryExpression(l)||e.default.isPrefixUnaryExpression(l)&&[e.default.SyntaxKind.PlusPlusToken,
e.default.SyntaxKind.MinusMinusToken].includes(l.operator))&&(u=!0),a.values.some(F=>!!F&&typeof F=="object")){(this.exported(i)||e.default.isPropertyDeclaration(
i)&&!i.modifiers?.some(D=>D.kind===e.default.SyntaxKind.PrivateKeyword))&&(u=!0);let F=e.default.isShorthandPropertyAssignment(l)||e.default.isPropertyAssignment(
l)?l.parent:void 0,P=F&&e.default.isObjectLiteralExpression(F)&&e.default.isCallExpression(F.parent)&&Io(F.parent.expression,F.getSourceFile(),this.checker),S=e.default.
isCallExpression(l)&&this.hasOwnCall(l)&&l.arguments[0]===m,v=e.default.isSpreadAssignment(l)&&a.values.every(D=>!!D&&typeof D=="object"&&!Array.isArray(D)&&Object.
values(D).every(U=>U===null||typeof U!="object"));!P&&!v&&!S&&this.objectReferenceUnsafe(m,a)&&(u=!0)}}return{...$e([a,...c]),dynamic:u||a.dynamic||c.some(m=>m.
dynamic)}}parameterValues(i,r){let a=i.parent,u=e.default.isArrowFunction(a)&&e.default.isVariableDeclaration(a.parent)&&e.default.isVariableDeclarationList(a.parent.
parent)&&a.parent.parent.flags&e.default.NodeFlags.Const?a.parent:e.default.isMethodDeclaration(a)&&a.modifiers?.some(S=>S.kind===e.default.SyntaxKind.PrivateKeyword)?
a:void 0;if(!u||this.exported(u)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let c=this.references(u),m=a.parameters.indexOf(i);if(!c.length)return{
values:[],dynamic:!0};let l=c.map(S=>e.default.isCallExpression(S.parent)&&S.parent.expression===S&&S.parent.arguments[m]?this.evaluate(S.parent.arguments[m],r):
{values:[],dynamic:!0}),F=$e(l),P=this.references(i).some(S=>this.written(this.accessUse(S))||F.values.some(v=>!!v&&typeof v=="object")&&this.objectReferenceUnsafe(
S,F));return{...F,dynamic:F.dynamic||P}}mapKeys(i,r){let a=this.symbol(i)?.valueDeclaration;if(!a||!(e.default.isVariableDeclaration(a)||e.default.isPropertyDeclaration(
a))||!a.initializer||!e.default.isNewExpression(a.initializer))return{values:[],dynamic:!0};if(this.exported(a)||(e.default.isVariableDeclaration(a)?!(e.default.
isVariableDeclarationList(a.parent)&&a.parent.flags&e.default.NodeFlags.Const):!a.modifiers?.some(m=>m.kind===e.default.SyntaxKind.PrivateKeyword)))return{values:[],
dynamic:!0};let u=this.symbol(a.initializer.expression);if(u?.name!=="Map"||!u.declarations?.some(m=>this.libraries.some(l=>Y(l,m.getSourceFile().fileName))))return{
values:[],dynamic:!0};if(a.initializer.arguments?.length)return{values:[],dynamic:!0};let c=[];for(let m of this.references(a)){let l=m.parent;if(!(e.default.isForOfStatement(
l)&&l.expression===m)){if(!e.default.isPropertyAccessExpression(l)||l.expression!==m||!e.default.isCallExpression(l.parent)||l.parent.expression!==l){c.push({values:[],
dynamic:!0});continue}l.name.text==="set"?(c.push(this.evaluate(l.parent.arguments[0],r)),e.default.isExpressionStatement(l.parent.parent)||c.push({values:[],dynamic:!0})):
["get","has","delete","clear","entries","keys","values"].includes(l.name.text)||c.push({values:[],dynamic:!0})}}return c.length?$e(c):{values:[],dynamic:!0}}evaluate(i,r=new Set){
if(!i||r.has(i)||r.size>40)return{values:[],dynamic:!0};r=new Set(r).add(i);let a=u=>this.evaluate(u,r);if(e.default.isStringLiteralLike(i)||e.default.isNumericLiteral(
i))return{values:[e.default.isNumericLiteral(i)?Number(i.text):i.text],dynamic:!1};if(i.kind===e.default.SyntaxKind.TrueKeyword||i.kind===e.default.SyntaxKind.FalseKeyword)
return{values:[i.kind===e.default.SyntaxKind.TrueKeyword],dynamic:!1};if(i.kind===e.default.SyntaxKind.NullKeyword)return{values:[null],dynamic:!1};if(e.default.
isIdentifier(i)&&i.text==="undefined"&&this.checker&&!this.checker.getSymbolAtLocation(i)?.declarations?.length)return{values:[void 0],dynamic:!1};if(e.default.
isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(i)||e.default.isSatisfiesExpression(
i))return a(i.expression);if(e.default.isConditionalExpression(i))return Do(a(i.condition),()=>a(i.whenTrue),()=>a(i.whenFalse));if(e.default.isPrefixUnaryExpression(
i)){let u=a(i.operand);return i.operator===e.default.SyntaxKind.ExclamationToken?{values:Ae(u.values).filter(c=>c!==xe).map(c=>!c),dynamic:u.dynamic}:[e.default.
SyntaxKind.PlusToken,e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.TildeToken].includes(i.operator)?{values:u.values.filter(c=>typeof c=="number").map(c=>i.
operator===e.default.SyntaxKind.MinusToken?-c:i.operator===e.default.SyntaxKind.TildeToken?~c:c),dynamic:u.dynamic||!u.values.every(c=>typeof c=="number")}:{values:[],
dynamic:!0}}if(e.default.isBinaryExpression(i)){let u=a(i.left);if(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken)return xn(u,()=>a(i.right),"||");if(i.
operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken)return xn(u,()=>a(i.right),"??");if(i.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken)
return xn(u,()=>a(i.right),"&&");let c=a(i.right);if([e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.AsteriskToken,e.default.SyntaxKind.SlashToken,e.default.
SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let m=[],l=!1;for(let F of Ae(u.values))for(let P of Ae(c.values)){if(!et(F)||!et(P)){l=!0;continue}let S=Number(
F),v=Number(P),D=i.operatorToken.kind===e.default.SyntaxKind.MinusToken?S-v:i.operatorToken.kind===e.default.SyntaxKind.AsteriskToken?S*v:i.operatorToken.kind===
e.default.SyntaxKind.SlashToken?S/v:S%v;Number.isFinite(D)?m.push(D):l=!0}return{values:m.slice(0,128),dynamic:u.dynamic||c.dynamic||l||!m.length||m.length>128}}
if(i.operatorToken.kind===e.default.SyntaxKind.PlusToken)return ii(u,c)}if(e.default.isTemplateExpression(i)){let u={values:[i.head.text],dynamic:!1};for(let c of i.
templateSpans){let m=a(c.expression),l=[],F=!1;for(let S of u.values)for(let v of Ae(m.values))et(v)?l.push(`${String(S)}${String(v)}${c.literal.text}`):F=!0;m.
dynamic&&l.push(...u.values,c.literal.text);let P=[];for(let S of He(u))for(let v of He(m))et(v)&&P.push(`${String(S)}${String(v)}${c.literal.text}`);u={values:l.
slice(0,128),dynamic:u.dynamic||m.dynamic||F||l.length>128,fragments:u.dynamic||m.dynamic||F,completeValues:P.slice(0,128)}}return u}if(e.default.isArrayLiteralExpression(
i)){let u=i.elements.map(m=>e.default.isSpreadElement(m)?a(m.expression):a(m)),c=u.flatMap(m=>m.values);return ni.set(c,$e(u)),{values:[c],dynamic:u.some(m=>m.dynamic),
fragments:u.some(m=>m.fragments)}}if(e.default.isObjectLiteralExpression(i)){let u={},c=!1,m=!1;for(let l of i.properties){if(e.default.isSpreadAssignment(l)){let S=a(
l.expression);c||=S.dynamic,m||=!!S.fragments;for(let v of S.values)v&&typeof v=="object"&&!Array.isArray(v)&&Object.assign(u,v);continue}let F=le(l.name);if(!F){
c=!0;continue}let P=e.default.isPropertyAssignment(l)?a(l.initializer):e.default.isShorthandPropertyAssignment(l)?a(l.name):{values:[],dynamic:!0};u[F]=Po(P),c||=
P.dynamic,m||=!!P.fragments}return{values:[u],dynamic:c,fragments:m}}if(e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(i.expression)&&i.expression.
expression.kind===e.default.SyntaxKind.ThisKeyword&&i.arguments.length===0){let u=this.symbol(i.expression)?.valueDeclaration;if(u&&e.default.isPropertyDeclaration(
u)&&u.modifiers?.some(c=>c.kind===e.default.SyntaxKind.ReadonlyKeyword)){let c=i.parent;for(;c&&!e.default.isClassDeclaration(c);)c=c.parent;if(c===u.parent)return this.
computedMemberValue(u,r)}}if(e.default.isCallExpression(i)){let u=this.functionValue(i,r);if(u)return u}if(e.default.isElementAccessExpression(i)){let u=a(i.expression),
c=a(i.argumentExpression),m=[];for(let l of u.values)for(let F of c.values)l&&typeof l=="object"&&(typeof F=="string"||typeof F=="number")&&m.push(Object.hasOwn(
l,F)?l[String(F)]:xe);return{values:Ae(m).filter(l=>l!==xe),dynamic:u.dynamic||c.dynamic||!m.length||m.includes(xe)}}if(e.default.isPropertyAccessExpression(i)){
let u=a(i.expression),c=[];for(let m of u.values)m&&typeof m=="object"&&!Array.isArray(m)&&m[i.name.text]!==void 0&&c.push(m[i.name.text]);if(c.length)return{values:c,
dynamic:u.dynamic||c.includes(xe)}}if(e.default.isIdentifier(i)||e.default.isPropertyAccessExpression(i)){let u=this.symbol(i);if(u&&u.flags&e.default.SymbolFlags.
Alias)try{u=this.checker.getAliasedSymbol(u)}catch{return{values:[],dynamic:!0}}let c=u?.valueDeclaration??u?.declarations?.[0];if(c&&this.bindings.has(c)){let m=this.
bindings.get(c),l=this.references(c).flatMap(F=>e.default.isBinaryExpression(F.parent)&&F.parent.left===F&&F.parent.operatorToken.kind===e.default.SyntaxKind.EqualsToken?
[a(F.parent.right)]:[]);return l.length?{...$e([m,...l]),dynamic:!0}:m}if(c&&e.default.isParameter(c))return this.parameterValues(c,r);if(c&&e.default.isBindingElement(
c)&&e.default.isArrayBindingPattern(c.parent)&&c.parent.elements[0]===c&&e.default.isVariableDeclaration(c.parent.parent)){let m=c.parent.parent.parent;if(e.default.
isVariableDeclarationList(m)&&e.default.isForOfStatement(m.parent))return this.mapKeys(m.parent.expression,r)}if(c&&e.default.isVariableDeclaration(c)&&!c.initializer&&
e.default.isVariableDeclarationList(c.parent)&&e.default.isForOfStatement(c.parent.parent)){let m=a(c.parent.parent.expression);return{values:m.values.flatMap(l=>Array.
isArray(l)?l:[]),dynamic:!(c.parent.flags&e.default.NodeFlags.Const)||m.dynamic||m.values.some(l=>!Array.isArray(l))}}if(c&&(e.default.isVariableDeclaration(c)||
e.default.isPropertyDeclaration(c)||e.default.isPropertyAssignment(c)))return this.declarationValue(c,r);if(!this.checker&&e.default.isIdentifier(i)){for(let m of i.
getSourceFile().statements)if(e.default.isVariableStatement(m)){for(let l of m.declarationList.declarations)if(e.default.isIdentifier(l.name)&&l.name.text===i.text)
return a(l.initializer)}}}return{values:[],dynamic:!0}}};function wn(p){for(;e.default.isParenthesizedExpression(p)||e.default.isAsExpression(p);)p=p.expression;
return p}function Ze(p,i,r=new Set){if(p=wn(p),r.has(p)||r.size>40)return;if(r=new Set(r).add(p),!e.default.isObjectLiteralExpression(p)){let u=i.checker?.getSymbolAtLocation(
p);u?.flags&&u.flags&e.default.SymbolFlags.Alias&&(u=i.checker?.getAliasedSymbol(u));let c=u?.valueDeclaration;return c&&e.default.isVariableDeclaration(c)&&c.initializer&&
c.initializer!==p?Ze(c.initializer,i,r):void 0}let a=new Map;for(let u of p.properties)if(e.default.isPropertyAssignment(u)){let c=le(u.name);c&&a.set(c,u.initializer)}else
e.default.isShorthandPropertyAssignment(u)&&a.set(u.name.text,u.name);return a}function ve(p){return p.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
ve({values:i,dynamic:!1}):[])}var Co=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function ds(p){let i=[],r=new En;for(let[a,u]of p){if(!a.endsWith(".ts"))continue;let c=e.default.createSourceFile(a,u,e.default.ScriptTarget.Latest,!0);for(let m of Vt(
c)){let l=st(m);if(!l)continue;let F=Ze(l.expression,r),P=ve(r.evaluate(F?.get("selector")))[0];P&&i.push({file:a,name:m.name?.text??"(anonymous)",selector:P,kind:l.
kind})}}return i.sort((a,u)=>a.file.localeCompare(u.file)||a.name.localeCompare(u.name))}async function ps(p){let i=p.policy.checks;if(!i)return{status:"not_con\
figured",valid:!p.requireSourceChecks&&p.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let r=O.default.resolve(p.root),a=O.default.resolve(
r,p.config.output),u=new Map,c=[],m=[],l=0,F=new Set,P=t=>{let n=JSON.stringify([t.file,t.line,t.column,t.rule,t.source,t.message,t.severity]);F.has(n)||(F.add(
n),c.push(t))},S=new Map,v={policy:p.policy,emit:P,recordProperty(t,n){let s=S.get(t)??new Set;s.add(n),S.set(t,s)},checked:()=>{l++},utilities:await co()},D=(t,n,s=0)=>({
file:It(r,t),text:n,offset:s}),U=(t,n,s,o="",f=0,d="error",y)=>P(qe(D(t,o,f),n,d,s,d==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",y));async function ne(t){if(!Y(r,t)){U(t,"source-error","Source path escapes the project root.");return}let n=O.default.
relative(r,t).split(O.default.sep),s=r;try{for(let o of n)if(s=O.default.join(s,o),(await gt.default.lstat(s)).isSymbolicLink()){U(t,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await gt.default.stat(t)).isFile()){U(t,"source-error","Expected a source file.");return}return await gt.default.
readFile(t,"utf8")}catch(o){U(t,"source-error",`Cannot read source: ${o.message}`);return}}let j=[];for(let t of i.i18n?.dictionaries??[]){let n=O.default.resolve(
r,t.file),s=await ne(n);if(s!==void 0)try{j.push((0,kn.readMessageDictionary)(s,t.complete))}catch(o){U(n,"source-error",`Cannot use message dictionary: ${o.message}`,
s)}}let W=i.i18n?(0,kn.createMessageChecks)(i.i18n,j,{messages:new Map(Object.entries(wo)),complete:!0}):void 0,Q=(t,n,s,o,f)=>(d,y,h,x,T,g,w=[],b={start:T,end:g})=>{
l++;let k=s.slice(b.start,b.end).trim(),E=(0,Ce.withBaselineSubject)(qe(D(t,n,o(T)),d,y,h,x,k),"i18n",h,k);P(f?(0,Ce.withBaselineContext)(E,...f,...w):E)},se=[],
Z=O.default.join(r,"angular.json"),re,oe=!1;try{await gt.default.lstat(Z),oe=!0}catch(t){t.code!=="ENOENT"&&U(Z,"source-error",`Cannot inspect Angular workspace\
: ${t.message}`)}if(oe){let t=await ne(Z);if(t!==void 0)try{let n=(0,Ce.workspaceSourceRoots)(Z,t);n.length===1&&(re=n[0].styles);for(let{name:s,sourceRoot:o}of n){
let f=O.default.resolve(r,o),d=!Y(a,f)&&!O.default.relative(r,f).split(O.default.sep).some(h=>Nt.has(h));if(d&&i.source_roots.some(h=>Y(O.default.resolve(r,h),f)))
continue;let y=i.excluded_projects?.find(h=>h.name===s);if(y)se.push({name:s,source_root:o,reason:y.reason});else{let h=d&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";P(qe(D(Z,t),"uncovered-project","warning",`Angular proj\
ect ${s} is outside the inspected source roots: ${o}.`,`${h} For an intentional exclusion, record ${JSON.stringify(s)} with a reason in checks.excluded_projects\
.`,s))}}}catch(n){U(Z,"parse-error",n.message,t)}}async function ae(t){if(!Y(r,t))return U(t,"source-error","Source root escapes the project root."),0;if(Y(a,t)||
O.default.relative(r,t).split(O.default.sep).some(n=>Nt.has(n)))return 0;try{let n=await gt.default.lstat(t);if(n.isSymbolicLink())return U(t,"source-error","Sy\
mlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let f of(await gt.default.readdir(t)).sort())o+=await ae(O.default.join(t,f));return o}
if(!n.isFile()||!ls.has(O.default.extname(t)))return 0;let s=await ne(t);return s===void 0?0:(u.set(t,s),1)}catch(n){return U(t,"source-error",`Cannot enumerate\
 source: ${n.message}`),0}}for(let t of i.source_roots){let n=O.default.resolve(r,t);await ae(n)||U(n,"source-error","Configured source root contains no inspect\
able source files.")}let ce=[],ue=[];function _(t){let n=r;for(let s of O.default.relative(r,t).split(O.default.sep)){n=O.default.join(n,s);try{if(Ie.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let J=i.local_component_roots===void 0?[r]:[];for(let t of i.local_component_roots??[]){let n=O.default.resolve(
r,t);if(!Y(r,n)||Y(a,n)||_(n)||O.default.relative(r,n).split(O.default.sep).some(s=>Nt.has(s.toLowerCase()))){U(n,"source-error","Local component root must be a\
 project source directory without symlinks.");continue}try{if(Ie.default.statSync(n).isDirectory()){J.push(n);continue}}catch{}U(n,"source-error","Local compone\
nt root is not an accessible source directory.")}function pe(t){return/\.d\.(?:ts|mts|cts)$/.test(t)||O.default.basename(t)==="package.json"}function me(t,n=!1){
let s=O.default.resolve(t);if(!n&&(pe(s)||/\.(?:js|mjs|cjs)$/.test(s))){let o=[...ce,...pe(s)?ue:[]].find(f=>Y(f,s));if(o)try{return Y(Ie.default.realpathSync(o),
Ie.default.realpathSync(s))}catch{return!0}}return!(!Y(r,s)||_(s)||!n&&Y(O.default.join(r,"node_modules"),s))}function de(t,n=!1){let s=O.default.resolve(t);if(!me(
s,n)){U(s,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=Ie.default.readFileSync(
s,"utf8");return!n&&Y(r,s)&&!Y(O.default.join(r,"node_modules"),s)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(s)&&!pe(s)&&bt(s,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&U(s,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function ge(t,n=!1){let s=O.default.resolve(t);if(!me(s,n))return(n||Ie.default.
existsSync(s))&&U(s,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return Ie.default.statSync(
s).isFile()}catch{return!1}}function we(t,n=!1){let s=O.default.resolve(t);if(!n&&[...ce,...ue].some(o=>Y(o,s)))try{return[...ce,...ue].some(o=>Y(Ie.default.realpathSync(
o),Ie.default.realpathSync(s)))&&Ie.default.statSync(s).isDirectory()}catch{return!1}if(!Y(r,s)||_(s))return!1;try{return Ie.default.statSync(s).isDirectory()}catch{
return!1}}let be={useCaseSensitiveFileNames:e.default.sys.useCaseSensitiveFileNames,readFile:t=>de(t,!0),fileExists:t=>ge(t,!0),readDirectory:t=>(we(t,!0)||U(O.default.
resolve(t),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},tt=new Set;function bt(t,n){if(tt.has(t))return;tt.
add(t);let s=e.default.createSourceFile(t,n,e.default.ScriptTarget.Latest,!0),o=d=>{(d.startsWith(".")||O.default.isAbsolute(d))&&!me(O.default.resolve(O.default.
dirname(t),d))&&U(t,"source-error",`Imported application source is outside the project or symlinked: ${d}`)};function f(d){(e.default.isImportDeclaration(d)||e.default.
isExportDeclaration(d))&&d.moduleSpecifier&&e.default.isStringLiteralLike(d.moduleSpecifier)&&o(d.moduleSpecifier.text),e.default.isImportTypeNode(d)&&e.default.
isLiteralTypeNode(d.argument)&&e.default.isStringLiteralLike(d.argument.literal)&&o(d.argument.literal.text),e.default.isCallExpression(d)&&d.expression.kind===
e.default.SyntaxKind.ImportKeyword&&d.arguments[0]&&e.default.isStringLiteralLike(d.arguments[0])&&o(d.arguments[0].text),e.default.forEachChild(d,f)}f(s);for(let d of s.
referencedFiles)o(d.fileName.startsWith(".")?d.fileName:"./"+d.fileName)}for(let[t,n]of u)t.endsWith(".ts")&&bt(t,n);let ye={target:e.default.ScriptTarget.Latest,
module:e.default.ModuleKind.ESNext,moduleResolution:e.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let t=O.default.
resolve(r,i.tsconfig),n=await ne(t);if(n!==void 0){let s=e.default.parseConfigFileTextToJson(t,n);if(s.error)U(t,"parse-error",e.default.flattenDiagnosticMessageText(
s.error.messageText,`
`),n);else{let o=e.default.parseJsonConfigFileContent(s.config,be,O.default.dirname(t));ye=o.options;for(let f of o.errors)f.code!==18003&&U(t,"parse-error",e.default.
flattenDiagnosticMessageText(f.messageText,`
`),n)}}}let Le=e.default.createCompilerHost(ye),Ee=t=>Le.getCanonicalFileName(O.default.normalize(t)),We=new Set([...u.keys()].map(Ee)),Oe=t=>We.has(Ee(t)),Ue=e.default.
getDefaultLibFilePath(ye),ke,Ye=O.default.join(r,"node_modules");try{Ie.default.statSync(Ye).isDirectory()&&ce.push(Ye,Ie.default.realpathSync(Ye))}catch{}if(Ie.default.
existsSync(Ue)&&(ke=O.default.dirname(Ue)),ke&&Y(r,ke)&&!Y(Ye,ke)&&_(ke)&&(U(ke,"source-error","Packaged TypeScript library roots cannot traverse a source symli\
nk."),ke=void 0),ke){try{ue.push(ke,Ie.default.realpathSync(ke))}catch{}Le.getDefaultLibFileName=t=>O.default.join(ke,O.default.basename(e.default.getDefaultLibFilePath(
t))),Le.getDefaultLibLocation=()=>ke}else!ye.noLib&&[...u.keys()].some(t=>t.endsWith(".ts"))&&U([...u.keys()].find(t=>t.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let vt=t=>{let n=O.default.resolve(t);return Y(r,n)&&!Y(Ye,n)&&!_(
n)?!0:[...ce,...ue].some(s=>Y(s,n))&&(we(n)||ge(n))},Tn=[...ye.typeRoots??[],...ye.rootDirs??[],...ye.baseUrl?[ye.baseUrl]:[]],Rt=ye.baseUrl??(typeof ye.pathsBasePath==
"string"?ye.pathsBasePath:i.tsconfig?O.default.dirname(O.default.resolve(r,i.tsconfig)):r);for(let t of Object.values(ye.paths??{}))for(let n of t)Tn.push(O.default.
resolve(Rt,n.split("*")[0]||"."));for(let t of Tn)vt(t)||U(O.default.resolve(t),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(Le.readFile=t=>de(t),Le.fileExists=t=>ge(t),Le.directoryExists=t=>we(t),Le.realpath=t=>Y(r,t)&&!Y(Ye,t)?t:me(t)?(()=>{
try{return Ie.default.realpathSync(t)}catch{return t}})():t,Le.getDirectories=t=>we(t)?Ie.default.readdirSync(t,{withFileTypes:!0}).filter(n=>we(O.default.join(
t,n.name))).map(n=>n.name):[],Le.readDirectory=()=>[],Le.getCurrentDirectory=()=>r,ke)for(let t of ye.lib??[])ge(O.default.join(ke,t))||U(O.default.join(ke,t),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let Se=e.default.createProgram([...u.keys()].filter(
t=>t.endsWith(".ts")),ye,Le),N=Se.getTypeChecker(),V=new En(N,ue,void 0,void 0,Se.getSourceFiles().filter(t=>!t.isDeclarationFile&&!Y(Ye,t.fileName))),ct=O.default.
join(a,"angular"),oi=t=>t.text.startsWith(".")&&Y(ct,O.default.resolve(O.default.dirname(t.getSourceFile().fileName),t.text))||(N.getSymbolAtLocation(t)?.declarations?.
some(n=>Y(ct,O.default.resolve(n.getSourceFile().fileName)))??!1),si=e.default.createModuleResolutionCache(r,Le.getCanonicalFileName,ye);function ai(t,n,s){return e.default.
resolveModuleName(t,n.fileName,ye,Le,si,void 0,e.default.getModeForUsageLocation(n,s,ye)).resolvedModule}let Vo=So({angularOutput:ct,config:p.config,compilerHost:Le,
compilerOptions:ye,resolutionCache:si,checker:N,fileKey:Ee,within:Y,resolveModule:ai,projectPath:t=>It(r,t),reviewValueImport(t,n,s){/^(motion|motion-dom|framer-motion|animejs|ola|shifty|tweenjs)(?:\/|$)/.
test(n.text)&&(s&&!s.isExternalLibraryImport||(l++,P(qe(D(t.fileName,t.text,n.getStart(t)),"unresolved","warning",`Review the direct motion engine reference to \
'${n.text}'. Angular component approvals do not cover this API.`,"Prefer the generated motion entry. Check dependency approval and reduced motion for specialist\
 integrations.",n.getText(t)))))},warn(t,n,s,o){P(qe(D(t.fileName,t.text,n.getStart(t)),"generated-internal-import","warning",s,o,n.getText(t)))}});for(let t of Se.
getSourceFiles())Oe(t.fileName)&&Vo(t);function ri(t){let n=V.evaluate(t.right);return[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.
SyntaxKind.AmpersandAmpersandEqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken].includes(t.operatorToken.kind)?n:t.operatorToken.kind===e.default.SyntaxKind.
PlusEqualsToken?ii({values:[],dynamic:!0},n):{values:[],dynamic:!0}}function ui(t){if(Eo(t)){let n;return{target:t.left,value:()=>n??=ri(t)}}if(cs(t))return{target:t.
operand,value:()=>({values:[],dynamic:!0})}}function li(t,n){let s=le(n.name),o=t.arguments.length?V.evaluate(t.arguments[0]):{values:s===void 0?[]:[s],dynamic:s===
void 0},f=Ae(o.values);return{values:f.filter(d=>typeof d=="string").map(d=>/^attr\.(style|class|id)$/.exec(d)?.[1]??d),dynamic:o.dynamic||f.some(d=>typeof d!="\
string")}}for(let t of Se.getSyntacticDiagnostics())t.file&&Oe(t.file.fileName)&&U(t.file.fileName,"parse-error",e.default.flattenDiagnosticMessageText(t.messageText,
`
`),t.file.text,t.start??0);let Mt=[],dt=t=>ce.some(n=>Y(n,t))||Y(r,t)&&O.default.relative(r,t).split(O.default.sep).includes("node_modules"),ci={...ye,paths:void 0,
baseUrl:void 0},Ro=e.default.createModuleResolutionCache(r,Le.getCanonicalFileName,ci),Cn=new Map,Ot=t=>t&&t.flags&e.default.SymbolFlags.Alias?N.getAliasedSymbol(
t):t;function Mo(t,n){let s=Cn.get(t);if(s!==void 0)return s;if(Cn.set(t,!1),t.text.startsWith(".")||O.default.isAbsolute(t.text)||!n.declarations?.some(x=>e.default.
isSourceFile(x)&&dt(x.fileName)))return!1;let o=t.getSourceFile(),f=ai(t.text,o,t);if(!f||!dt(f.resolvedFileName))return!1;let d=ye.paths||ye.baseUrl?e.default.
resolveModuleName(t.text,o.fileName,ci,Le,Ro,void 0,Se.getModeForUsageLocation(o,t)).resolvedModule:f,y=d?.packageId?.name,h=!!d?.isExternalLibraryImport&&d.resolvedFileName===
f.resolvedFileName&&!!y&&(t.text===y||t.text.startsWith(y+"/"));return Cn.set(t,h),h}function St(t,n,s,o){if(!e.default.isStringLiteralLike(t)||o.has(t))return[];
let f=N.getSymbolAtLocation(t);if(!f||Ot(N.getExportsOfModule(f).find(T=>T.name===n))!==s)return[];if(Mo(t,f))return[{surface:{specifier:t,module:f},export:n}];
let d=new Set(o).add(t),y=[],h=[],x=!1;for(let T of f.declarations??[])if(e.default.isSourceFile(T))for(let g of T.statements){if(n==="default"&&e.default.isExportAssignment(
g)&&!g.isExportEquals){x=!0,y.push(...pi(wn(g.expression),s,d));continue}if(!(!e.default.isExportDeclaration(g)||g.isTypeOnly)&&(!g.exportClause&&g.moduleSpecifier&&
n!=="default"&&h.push(g.moduleSpecifier),!(!g.exportClause||!e.default.isNamedExports(g.exportClause))))for(let w of g.exportClause.elements)w.name.text===n&&(x=
!0,!w.isTypeOnly&&(g.moduleSpecifier?y.push(...St(g.moduleSpecifier,(w.propertyName??w.name).text,s,d)):y.push(...di(N.getExportSpecifierLocalTargetSymbol(w),s,
d))))}return x?y:h.flatMap(T=>St(T,n,s,d))}function di(t,n,s){let o=[];for(let f of t?.declarations??[])e.default.isImportSpecifier(f)&&!f.isTypeOnly&&!f.parent.
parent.isTypeOnly?o.push(...St(f.parent.parent.parent.moduleSpecifier,(f.propertyName??f.name).text,n,s)):e.default.isImportClause(f)&&!f.isTypeOnly&&o.push(...St(
f.parent.moduleSpecifier,"default",n,s));return o}function pi(t,n,s=new Set){let o=e.default.isPropertyAccessExpression(t)?t.expression:e.default.isQualifiedName(
t)?t.left:void 0;if(!o){let h=e.default.isIdentifier(t)?V.symbol(t):N.getSymbolAtLocation(t);return di(h,n,s)}let f=e.default.isPropertyAccessExpression(t)?t.name.
text:t.right.text,d=N.getSymbolAtLocation(o),y=new Set;for(;d&&!y.has(d);){y.add(d);for(let h of d.declarations??[]){if(e.default.isNamespaceImport(h)&&!h.parent.
isTypeOnly)return St(h.parent.parent.moduleSpecifier,f,n,s);if(e.default.isNamespaceExport(h)&&h.parent.moduleSpecifier&&!h.parent.isTypeOnly)return St(h.parent.
moduleSpecifier,f,n,s)}d=d.flags&e.default.SymbolFlags.Alias?N.getImmediateAliasedSymbol(d):void 0}return[]}let Oo=t=>i.approved_components.some(n=>n.module===t.
module&&n.export===t.export),en=new ee.DomElementSchemaRegistry;for(let t of Se.getSourceFiles())for(let n of Vt(t)){let s=st(n,N),o,f=s?.kind;if(s){let w=Ze(s.
expression,V),b=w?.get("selector");o=ve(V.evaluate(b))[0],s.kind==="component"&&w&&(!b||o==="")&&(o=en.getDefaultComponentElementName())}if(!o)for(let w of n.members){
if(!e.default.isPropertyDeclaration(w)||!w.type||!e.default.isTypeReferenceNode(w.type))continue;let b=le(w.name);if(b!=="\u0275cmp"&&b!=="\u0275dir")continue;f=
b==="\u0275cmp"?"component":"directive";let k=w.type.typeArguments?.[1];k&&e.default.isLiteralTypeNode(k)&&e.default.isStringLiteral(k.literal)&&(o=k.literal.text)}
if(!o||!f)continue;let d=Y(a,t.fileName)||p.policy.generated_components.some(w=>w.name===n.name?.text&&w.selector===o&&Ee(t.fileName)===Ee(O.default.resolve(r,w.
file))),y=dt(t.fileName)&&/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(t.fileName.replaceAll("\\","/")),h=!!s&&!t.isDeclarationFile&&!dt(t.fileName)&&
me(t.fileName)&&!O.default.relative(r,t.fileName).split(O.default.sep).some(w=>Nt.has(w.toLowerCase()))&&J.some(w=>Y(w,t.fileName)),x=d?"generated":y?"angular":
h?"application":dt(t.fileName)?"external":"unknown",T=Oe(t.fileName)?"inside":h?"outside":"not-applicable",g=x==="application"&&T==="outside"?i.unchecked_local_components??
"error":x==="generated"||x==="angular"||x==="application"?"allow":"error";Mt.push({file:t.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:f,node:n,ownership:x,
inspection:T,usage:g})}for(let t of p.policy.generated_components)Mt.some(n=>n.ownership==="generated"&&Ee(n.file)===Ee(O.default.resolve(r,t.file))&&n.selector===
t.selector&&n.name===t.name)||Mt.push({...t,ownership:"generated",inspection:"not-applicable",usage:"allow"});function fi(t){return yt(t).some(n=>e.default.isCallExpression(
n.expression)&&Be(n.expression.expression,t.getSourceFile(),N)==="Pipe")?!0:t.members.some(n=>{if(!e.default.isPropertyDeclaration(n)||le(n.name)!=="\u0275pipe"||
!n.type||!e.default.isTypeReferenceNode(n.type))return!1;let s=n.type.typeName;if(e.default.isIdentifier(s))return Be(s,t.getSourceFile(),N)==="\u0275\u0275PipeDeclaratio\
n";if(e.default.isQualifiedName(s)&&e.default.isIdentifier(s.left)){for(let o of t.getSourceFile().statements)if(e.default.isImportDeclaration(o)&&e.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&e.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===s.left.text&&s.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let mi=new Map(Mt.filter(t=>t.node).map(t=>[t.node,t]));
function An(t){for(let n of yt(t)){let s=n.expression;if(e.default.isCallExpression(s)&&Be(s.expression,t.getSourceFile(),N)==="NgModule")return s}}function gi(t){
if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t)||e.default.isNonNullExpression(t))return t.expression;
if(!e.default.isCallExpression(t)||t.arguments.length!==1||Be(t.expression,t.getSourceFile(),N)!=="forwardRef")return;let n=wn(t.arguments[0]);if(!e.default.isArrowFunction(
n)&&!e.default.isFunctionExpression(n))return;if(!e.default.isBlock(n.body))return n.body;let[s]=n.body.statements;if(n.body.statements.length===1&&e.default.isReturnStatement(
s))return s.expression}function hi(t){if(t){if(e.default.isVariableDeclaration(t))return t.initializer;if(e.default.isExportAssignment(t)&&!t.isExportEquals)return t.
expression}}function nt(t,n,s=new Set,o=[],f=!1){if(s.has(t)){f&&(n.incompleteModule=!0);return}let d=new Set(s).add(t);if(e.default.isArrayLiteralExpression(t)||
e.default.isTupleTypeNode(t)){for(let L of t.elements)nt(e.default.isSpreadElement(L)?L.expression:L,n,d,o,f);return}let y=gi(t);if(y){nt(y,n,d,o,f);return}if(f&&
e.default.isCallExpression(t)&&e.default.isPropertyAccessExpression(t.expression)){let L=t.expression.expression,A=Ot(N.getSymbolAtLocation(L)),I=N.getTypeAtLocation(
t).getProperty("ngModule"),K=I&&N.getTypeOfSymbolAtLocation(I,t).getConstructSignatures();if(A&&K?.length===1&&K[0].getReturnType().getSymbol()===A){nt(L,n,d,o,
f);return}}if(t.kind===e.default.SyntaxKind.NeverKeyword)return;let h=e.default.isTypeQueryNode(t)?t.exprName:e.default.isTypeReferenceNode(t)?t.typeName:t,x=Ot(
e.default.isIdentifier(h)||e.default.isPropertyAccessExpression(h)?V.symbol(h):N.getSymbolAtLocation(h)),T=x?.valueDeclaration??x?.declarations?.[0],g=hi(T);if(g){
nt(g,n,d,o,f);return}if(!x||!T||!e.default.isClassDeclaration(T)){f&&(n.incompleteModule=!0);return}let w=mi.get(T),b=dt(T.getSourceFile().fileName)?pi(h,x):[];
if(w){let L=n.declarations.get(w)??[];for(let A of b)L.push({module:A.surface.specifier.text,export:A.export});for(let A of o)for(let I of N.getExportsOfModule(
A.module))Ot(I)===x&&L.push({module:A.specifier.text,export:I.name});n.declarations.set(w,L);return}let k=[...o,...b.map(L=>L.surface)];for(let L of T.members)if(e.default.
isPropertyDeclaration(L)&&le(L.name)==="\u0275mod"&&L.type&&e.default.isTypeReferenceNode(L.type)){let A=L.type.typeArguments?.[3];A?nt(A,n,d,k,f):f&&(n.incompleteModule=
!0);return}let E=An(T);if(E){let L=E.arguments[0];if(!L)return;let A=Ze(L,V),I=A?.get("exports");I?nt(I,n,d,k,!0):A||(n.incompleteModule=!0);return}f&&!fi(T)&&(n.
incompleteModule=!0)}let yi=()=>({declarations:new Map,incompleteModule:!1}),Fi=new Map;for(let t of Se.getSourceFiles())if(!(t.isDeclarationFile||dt(t.fileName)))
for(let n of Vt(t)){let s=An(n)?.arguments[0],o=s&&Ze(s,V),f=o?.get("declarations");if(!f)continue;let d=yi();nt(f,d,void 0,void 0,!0);let y=[...d.declarations.
keys()],h=o?.get("imports");h&&nt(h,d,void 0,void 0,!0);for(let x of y)x.node&&Fi.set(x.node,d)}let bi=new Map;function vi(t,n){let s=bi.get(t);if(s)return s;let o=n?.
get("imports"),f=Fi.get(t),d=f??yi();o&&!f&&nt(o,d);let y=mi.get(t);!f&&y?.kind==="component"&&d.declarations.set(y,[]);let h=n?.get("standalone");return!f&&h&&
V.evaluate(h).values.includes(!1)&&(d.incompleteModule=!0),bi.set(t,d),d}let Si=new ee.SelectorMatcher,xi=new Map;for(let t of Mt)try{let n=ee.CssSelector.parse(
t.selector);Si.addSelectables(n,t),t.node&&xi.set(t.node,n)}catch{Oe(t.file)&&U(t.file,"parse-error",`Invalid Angular selector ${t.selector}.`)}let Ln="Check th\
e template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function wi(t,n,s=!1){let o=(0,ee.createCssSelectorFromNode)(
t),f=new Set,d=!1;return Si.match(o,(y,h)=>{h.kind==="directive"&&h.ownership==="angular"&&y.element&&y.element===o.element&&n?.declarations.get(h)?.some(x=>/^@angular\/(core|common|forms|router)$/.
test(x.module))&&(d=!0),(n?.declarations.has(h)||!h.node||s&&(h.inspection==="inside"||h.ownership!=="application"))&&f.add(h)}),{matches:f,angularElement:d}}let tn=new Set,
Ei=new Set,Je=new Set,nn=new Map,Pn=new Map,Dn=new Set,Nn=new Set,ki=new Map;function Pe(t,n,s,o,f){U(t,"unresolved",o,n,s,"warning",f)}function Te(t,n,s,o,f="",d=v,y=Je){
let h=new Set,x=new Set(He(t)),T=!!t.fragments,g={...d,separateLiteralValues:d.separateLiteralValues||!!(t.dynamic&&t.fragments),emit:b=>{let k=b;if(T){let L=/Concrete value (.+?) in /.
exec(b.message)?.[1]??"",A=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(L);(b.rule==="parse-error"||b.rule==="literal-token"&&!A||b.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(b.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(b.source)))&&(k={...b,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+b.message})}if(t.fragments){let L=b.source.slice(
b.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(b.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(L))){let I=s.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(b.source)?.[0]||n,K=k.rule==="literal-token"?/Concrete value (.+?) in /.exec(k.message)?.[1]:void 0,
z=K?`${I}:(dynamic expression; fixed ${K})`:`${I}:(dynamic expression)`;k={...k,source:d===v?`${o.text.slice(o.offset).split(`
`)[0]} :: ${z}`:z}}}let E=`${k.file}:${k.line}:${k.column}:${k.rule}:${k.message}:${k.source}`;t.dynamic&&T&&k.rule==="unresolved"||h.has(E)||(h.add(E),d.emit(k))}};
for(let b of t.values)if(T=!!t.fragments&&!x.has(b),!(b===xe||b===null||b===void 0||typeof b=="boolean")&&!(T&&typeof b=="string"&&Co.test(b))){if(Array.isArray(
b)){T=!1,Te(ni.get(b)??{values:b,dynamic:!1,fragments:t.fragments,completeValues:x.has(b)?b:void 0},n,s,o,f,g,y);continue}if(typeof b=="object"){T=!1;for(let[k,
E]of Object.entries(b)){if(n==="class"){Xe(E)&&(0,Fe.checkClasses)(k,o,g,y);continue}Te(Xt(E),"style",k,o,"",g,y)}}else n==="class"?(0,Fe.checkClasses)(String(b),
o,g,y):n==="css"?(0,Fe.checkCSS)(String(b),o,g):(0,Fe.checkStyle)(s.replace(/^--%NS%/,"--"),String(b)+f,o,g)}let w=n==="class"&&t.classDomain&&fo(t.classDomain,
{utilities:d.utilities,resolveComputed:b=>V.computedCallBody(b),isTrustedInputRead:b=>V.trustedInputRead(b),intrinsicRegExpTestIntact:V.classGuardIntact()});t.dynamic&&
!w&&d.emit(qe(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function Qe(t){for(;e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t);)t=t.expression;return t}function jo(t,n){l++;let s=new Map([["duration","animation-dur\
ation"],["delay","animation-delay"],["endDelay","animation-delay"],["easing","animation-timing-function"]]),o=!1;function f(b,k){let E=s.get(b);if(E){o||=k.dynamic;
for(let L of He(k))L==null||b==="duration"&&L==="auto"||(typeof L=="number"&&b!=="easing"?(0,Fe.checkStyle)(E,L+"ms",n,v):typeof L=="string"?(0,Fe.checkStyle)(E,
L,n,v):o=!0)}}function d(){return new Map([...s.keys()].map(b=>[b,{definite:!1,value:{values:[],dynamic:!0}}]))}function y(b){let k=new Map;for(let E of s.keys()){
let L=b.flatMap(A=>A.get(E)??[]);L.length&&k.set(E,{definite:L.length===b.length&&L.every(A=>A.definite),value:$e(L.map(A=>A.value))})}return k}function h(b,k){
for(let[E,L]of k){let A=b.get(E);b.set(E,!A||L.definite?L:{definite:A.definite,value:$e([A.value,L.value])})}}function x(b){for(;!e.default.isStatement(b);){if(e.default.
isFunctionLike(b)||e.default.isSourceFile(b))return;b=b.parent}return b}function T(b,k,E){let L=x(k),A=L&&x(b)?.parent===L.parent&&(e.default.isBlock(L.parent)||
e.default.isSourceFile(L.parent))?L.parent:void 0,I=new Map,K=new Set;function z(q,M){return K.size>=128||K.has(q)||V.exported(q)?!1:(K.add(q),V.references(q).every(
$=>{let R=V.accessUse($),H=x(R),B=!!L&&!!A&&H?.parent===A;if(B&&H.pos>=L.end)return!0;let C=Qe(R);if(V.written(R)){let Me=R.parent,ot=he(C,N);if(!M||!B||H.end>L.
pos||!e.default.isExpressionStatement(H)||!e.default.isBinaryExpression(Me)||Me.operatorToken.kind!==e.default.SyntaxKind.EqualsToken||Qe(H.expression)!==Me||!ot?.
name||Qe(ot.receiver)!==$)return!1;let lt=I.get(ot.name);return(!lt||lt.pos<Me.right.pos)&&I.set(ot.name,Me.right),!0}if(e.default.isPropertyAccessExpression(C)||
e.default.isElementAccessExpression(C))return!(e.default.isCallExpression(R.parent)&&R.parent.expression===R);for(;e.default.isConditionalExpression(R.parent)&&
R.parent.condition!==R;)R=V.accessUse(R.parent);let G=R.parent;if(e.default.isSpreadAssignment(G))return!0;if(e.default.isVariableDeclaration(G)&&e.default.isIdentifier(
G.name)&&G.initializer===R&&e.default.isVariableDeclarationList(G.parent)&&G.parent.flags&e.default.NodeFlags.Const)return z(G,M&&Qe(R)===$);if(!e.default.isCallExpression(
G)||G.arguments[1]!==R)return!1;let Ne=he(Qe(G.expression),N);return Ne?.name==="animate"&&Re(Ne.receiver)}))}if(!z(b,!0))return d();let X=b.initializer&&Qe(b.initializer);
if(I.size&&(!X||!e.default.isObjectLiteralExpression(X)||X.properties.some(q=>e.default.isGetAccessorDeclaration(q)||e.default.isSetAccessorDeclaration(q))))return d();
for(let[q,M]of I)s.has(q)&&E.set(q,{definite:!0,value:V.evaluate(M)});return E}let g=128;function w(b,k=!1,E=b){if(--g<0)return d();if(b=Qe(b),e.default.isIdentifier(
b)){let I=V.symbol(b);I&&I.flags&e.default.SymbolFlags.Alias&&(I=N.getAliasedSymbol(I));let K=I?.valueDeclaration;if(K&&e.default.isVariableDeclaration(K)&&K.initializer&&
e.default.isVariableDeclarationList(K.parent)&&!(N.getTypeAtLocation(b).flags&e.default.TypeFlags.NumberLike)){if(!(K.parent.flags&e.default.NodeFlags.Const))return d();
let z=Qe(K.initializer);return e.default.isIdentifier(z)?w(z,k,E):T(K,E,w(z,k,E))}}if(e.default.isConditionalExpression(b)){let I=V.evaluate(b.condition),K=Ae(I.
values),z=[];return(I.dynamic||K.some(Boolean))&&z.push(w(b.whenTrue,k,E)),(I.dynamic||K.some(X=>!X))&&z.push(w(b.whenFalse,k,E)),y(z)}if(e.default.isObjectLiteralExpression(
b)){let I=new Map;for(let K of b.properties){if(e.default.isSpreadAssignment(K)){h(I,w(K.expression,!0));continue}let z=e.default.isComputedPropertyName(K.name)?
ze(K.name.expression,N):le(K.name);z===void 0?h(I,d()):s.has(z)&&I.set(z,{definite:!0,value:V.evaluate(e.default.isPropertyAssignment(K)?K.initializer:e.default.
isShorthandPropertyAssignment(K)?K.name:void 0)})}return I}let L=V.evaluate(b),A=He(L).map(I=>{let K=new Map;if(I&&typeof I=="object"&&!Array.isArray(I))for(let z of s.
keys())Object.hasOwn(I,z)&&K.set(z,{definite:!0,value:Xt(I[z])});else k||K.set("duration",{definite:!0,value:Xt(I)});return K});return L.dynamic&&A.push(d()),y(
A)}for(let[b,k]of w(t))f(b,k.value);o&&P(qe(n,"unresolved","warning","Cannot fully resolve Element.animate timing. Known literal branches were inspected.","Chec\
k the timing against the active motion tokens and the reduced-motion preference."))}function Ge(t,n,s=0){if(!t||s>40)return{values:[],dynamic:!0};let o=f=>Ge(f,
n,s+1);switch(To.get(t.constructor)){case"ASTWithSource":return o(t.ast);case"PrefixNot":{let f=o(t.expression);return{values:Ae(f.values).filter(d=>d!==xe).map(
d=>!d),dynamic:f.dynamic}}case"LiteralPrimitive":return{values:[t.value],dynamic:!1};case"LiteralArray":{let f=t.expressions.map(o),d=f.flatMap(y=>y.values);return ni.
set(d,$e(f)),{values:[d],dynamic:f.some(y=>y.dynamic),fragments:f.some(y=>y.fragments)}}case"LiteralMap":{let f={},d=!1,y=!1;return t.keys.forEach((h,x)=>{let T=o(
t.values[x]);f[h.key]=Po(T),d||=T.dynamic,y||=!!T.fragments}),{values:[f],dynamic:d,fragments:y}}case"Conditional":return Do(o(t.condition),()=>o(t.trueExp),()=>o(
t.falseExp));case"Call":{let f=t.receiver;if(f instanceof ee.PropertyRead&&(f.receiver instanceof ee.ImplicitReceiver||f.receiver instanceof ee.ThisReceiver)){let d=n.
get(f.name);if(d&&e.default.isPropertyDeclaration(d.parent)&&!t.args.length)return V.computedMemberValue(d.parent);if(d&&e.default.isMethodDeclaration(d.parent))
return V.methodValue(d.parent,t.args.map(o))}return{values:[],dynamic:!0}}case"Binary":{let f=o(t.left);if(["||","??","&&"].includes(t.operation))return xn(f,()=>o(
t.right),t.operation);let d=o(t.right);return t.operation==="+"?ii(f,d):{values:[],dynamic:!0}}case"PropertyRead":if((t.receiver instanceof ee.ImplicitReceiver||
t.receiver instanceof ee.ThisReceiver)&&n.has(t.name)){let f=n.get(t.name);return e.default.isPropertyDeclaration(f.parent)?V.declarationValue(f.parent):V.evaluate(
f)}return{values:[],dynamic:!0};case"Interpolation":{let f=t.expressions.map(o);return{values:[...t.strings.filter(d=>d.trim()),...f.flatMap(d=>d.values)],dynamic:!0,
fragments:!0}}default:return{values:[],dynamic:!0}}}function jt(t,n,s=new Set){if(s.has(t))return;if(s.add(t),e.default.isStringLiteralLike(t))return t.text===n?
t:void 0;if(e.default.isArrayLiteralExpression(t))for(let d of t.elements){let y=jt(e.default.isSpreadElement(d)?d.expression:d,n,s);if(y)return y}if(e.default.
isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return jt(t.expression,n,s);let o=V.symbol(t);o&&o.flags&e.default.
SymbolFlags.Alias&&(o=N.getAliasedSymbol(o));let f=o?.valueDeclaration;if(f&&e.default.isVariableDeclaration(f)&&f.initializer)return jt(f.initializer,n,s)}function Ti(t){
let n=t.getText().slice(1,-1),s=[],o=0;for(;o<n.length;){let d=o;if(n[o]!=="\\"){s.push(d),o+=n[o]==="\r"&&n[o+1]===`
`?2:1;continue}o++;let y=n[o++];if(y===`
`||y==="\r"){y==="\r"&&n[o]===`
`&&o++;continue}if(y==="x")o+=2;else if(y==="u")if(n[o]==="{"){let h=n.indexOf("}",o),x=Number.parseInt(n.slice(o+1,h),16);o=h<0?n.length:h+1,x>65535&&s.push(d)}else
o+=4;s.push(d)}let f=t.getStart()+1;return d=>f+(s[d]??n.length)}function pt(t,n=new Set){if(n.has(t))return[];if(n=new Set(n).add(t),e.default.isArrayLiteralExpression(
t))return t.elements.flatMap(d=>pt(e.default.isSpreadElement(d)?d.expression:d,n));if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.
isSatisfiesExpression(t))return pt(t.expression,n);let s=V.symbol(t);s&&s.flags&e.default.SymbolFlags.Alias&&(s=N.getAliasedSymbol(s));let o=s?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer)return pt(o.initializer,n);if(e.default.isBinaryExpression(t)&&t.operatorToken.kind===e.default.SyntaxKind.
PlusToken){let d=[...pt(t.left,n),...pt(t.right,n)];if(d.length&&d.every(y=>{if(y.fragments)return!1;try{return ht.default.parse(y.value),!0}catch{return!1}}))return d}
let f=V.evaluate(t);return ve(f).map(d=>({value:d,expression:t,fragments:f.fragments}))}let Ci=new Set,In=new Map;async function Vn(t){if(Oe(t))return!0;if(In.has(
t))return In.get(t);let s=await ne(t)!==void 0;return In.set(t,s),s&&tn.add(t),s}function Bo(t,n){let s=t.node;if(!s)return t.kind==="component";let o=st(s,N),f=o?
Ze(o.expression,V)?.get("inputs"):void 0;if(f&&ve(V.evaluate(f)).some(d=>d.split(":").at(-1)?.trim()===n))return!0;for(let d of s.members){if(e.default.isPropertyDeclaration(
d)&&["\u0275cmp","\u0275dir"].includes(le(d.name)??"")&&d.type&&e.default.isTypeReferenceNode(d.type)){let y=d.type.typeArguments?.[3];if(y&&e.default.isTypeLiteralNode(
y)){for(let h of y.members)if(e.default.isPropertySignature(h)&&h.type&&(e.default.isLiteralTypeNode(h.type)&&e.default.isStringLiteral(h.type.literal)&&h.type.
literal.text===n||e.default.isTypeLiteralNode(h.type)&&h.type.members.some(x=>e.default.isPropertySignature(x)&&le(x.name)==="alias"&&x.type&&e.default.isLiteralTypeNode(
x.type)&&e.default.isStringLiteral(x.type.literal)&&x.type.literal.text===n)))return!0}}for(let y of yt(d)){let h=e.default.isCallExpression(y.expression)?y.expression:
void 0;if(Be(h?.expression??y.expression,s.getSourceFile(),N)!=="Input")continue;if(((h?V.evaluate(h.arguments[0]).values:[]).flatMap(g=>typeof g=="string"?[g]:
g&&typeof g=="object"&&!Array.isArray(g)&&typeof g.alias=="string"?[g.alias]:[])[0]??le(d.name))===n)return!0}if(e.default.isPropertyDeclaration(d)&&d.initializer&&
e.default.isCallExpression(d.initializer)){let y=d.initializer.expression;if(Be(y,s.getSourceFile(),N)==="input"||e.default.isPropertyAccessExpression(y)&&y.name.
text==="required"&&Be(y.expression,s.getSourceFile(),N)==="input"){let x=d.initializer.arguments.at(-1);if(((x?V.evaluate(x).values.flatMap(g=>g&&typeof g=="obj\
ect"&&!Array.isArray(g)&&typeof g.alias=="string"?[g.alias]:[]):[])[0]??le(d.name))===n)return!0}}}return!1}let Ai=new Map;function on(t,n,s,o,f=new Map,d,y,h=Je,x,T=!1){
let g=(0,ee.parseTemplate)(s,It(r,t),{preserveWhitespaces:!1});if(l++,g.errors?.length){for(let E of g.errors)U(t,"parse-error",E.msg,n,y?y(E.span.start.offset):
o+E.span.start.offset);return}W?.template(g.nodes,Q(t,n,s,y??(E=>o+E),["Angular message"]),f,(E,L)=>(0,Ce.templateOpeningContext)(s.slice(E,L)),N,oi);let w=x?Ai.
get(x)??new Set:new Set;x&&Ai.set(x,w);let b=new Set;function k(E,L){if(!E||typeof E!="object"||b.has(E))return;b.add(E);let A=E.startSourceSpan,I=A?[...L,s.slice(
A.start.offset,A.end.offset)]:L,K=z=>{let X=z.rule==="unapproved-component"?(0,Ce.withBaselineSubject)(z,"Angular declaration",z.message):z;v.emit(X.severity===
"error"?(0,Ce.withBaselineContext)(X,"Template",...I.map(Ce.templateOpeningContext)):X)};if((E.name||E.tagName)&&E.attributes&&E.inputs){let z=E.name??"ng-templ\
ate",X=E.name||E.tagName==="ng-template"?E.attributes:[],q=E.name||E.tagName==="ng-template"?E.inputs:[],M=C=>{let G=C.sourceSpan?.start?.offset??E.sourceSpan?.
start?.offset??0;return D(t,n,y?y(G):o+G)},$=s.slice(E.startSourceSpan?.start?.offset??E.sourceSpan.start.offset,E.startSourceSpan?.end?.offset??E.sourceSpan.end.
offset),R={...v,emit:C=>K({...C,source:`${$} :: ${C.source}`})};for(let C of X)C.name==="stroke-width"&&us(E)||(C.name==="class"&&(0,Fe.checkClasses)(C.value,M(
C),R,h),C.name==="style"&&(0,Fe.checkCSS)(C.value,M(C),R),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(C.name)||
["width","height"].includes(C.name)&&en.hasElement(z,[]))&&(0,Fe.checkStyle)(C.name,C.value,M(C),R));let{matches:H,angularElement:B}=T?{matches:new Set,angularElement:!1}:
wi(E,d,!x);if(!T){for(let C of H){l++;let G=$;if(C.ownership==="application"&&C.inspection==="outside"){if(w.has(C))continue;w.add(C);let Ne=It(r,C.file),Me=C.usage===
"warning"?"warning":"error";K({...qe(M(E),"unchecked-local-component",Me,`Angular ${C.kind} ${C.name} in ${Ne} matches ${C.selector}. Its declaration is outside\
 checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(Ne)} or its directory to checks.source_roots to inspect the component body.`,G),component:{
name:C.name,declaration:Ne,selector:C.selector,ownership:"application",inspection:"outside",usage:Me}})}else if(C.usage==="error"){let Ne=d?.declarations.get(C)??
[];if(C.ownership==="external"&&Ne.some(Oo))continue;let Me=Ne[0];K(qe(M(E),"unapproved-component","error",`Unapproved Angular ${C.kind} ${C.name} (${Me?.module??
"unknown module"}:${Me?.export??C.name}) matches ${C.selector}.`,C.ownership==="external"&&Me?"Approve the exported identity and module with a reason, or use a \
generated/local component.":Ln,s.slice(E.sourceSpan.start.offset,E.sourceSpan.end.offset)))}}!en.hasElement(z,[])&&!["ng-template","ng-content"].includes(z)&&!B&&
![...H].some(C=>C.kind==="component")&&K(qe(M(E),"unapproved-component","error",`Unknown custom element ${z}; its Angular identity cannot be approved.`,Ln,s.slice(
E.sourceSpan.start.offset,E.sourceSpan.end.offset)))}for(let C of q)if(C.type===3)Te(Ge(C.value,f),"style",C.name,M(C),C.unit??"",R,h);else if(C.type===2){let G=Ge(
C.value,f);(G.dynamic||G.values.some(Xe))&&Te({values:[C.name],dynamic:!1},"class","",M(C),"",R,h)}else C.name==="class"||C.name==="ngClass"?Te(Ge(C.value,f),"c\
lass","",M(C),"",R,h):C.name==="style"||C.name==="ngStyle"?Te(Ge(C.value,f),C.name==="ngStyle"?"style":"css","",M(C),"",R,h):(["width","height"].includes(C.name)&&
en.hasElement(z,[])&&(C.type===1||C.type===0&&![...H].some(G=>G.kind==="component"||Bo(G,C.name)))||C.type===1&&["fill","stroke","opacity","font-size","stroke-w\
idth"].includes(C.name))&&Te(Ge(C.value,f),"style",C.name,M(C),"",R,h)}for(let z of["children","branches","cases","nodes"])if(Array.isArray(E[z]))for(let X of E[z])
k(X,I);for(let z of["empty","placeholder","loading","error"])E[z]&&k(E[z],I)}for(let E of g.nodes)k(E,[])}async function Rn(t,n){let s=O.default.resolve(O.default.
dirname(t),n);if(Y(a,s)||O.default.relative(r,s).split(O.default.sep).some(f=>Nt.has(f))){U(t,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await ne(s);if(o!==void 0)return tn.add(s),{file:s,text:o}}function Mn(t,n=new Set){if(!t)return"scoped";if(n.has(t))return"unknown";if(n=
new Set(n).add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return Mn(t.expression,n);if(e.default.
isPropertyAccessExpression(t)&&Be(t.expression,t.getSourceFile(),N)==="ViewEncapsulation"){if(t.name.text==="None")return"global";if(t.name.text==="Emulated")return"\
scoped";if(t.name.text==="ShadowDom")return"shadow"}if(e.default.isNumericLiteral(t))return t.text==="2"?"global":t.text==="3"?"shadow":t.text==="0"?"scoped":"u\
nknown";if(e.default.isIdentifier(t)){let s=N.getSymbolAtLocation(t);s&&s.flags&e.default.SymbolFlags.Alias&&(s=N.getAliasedSymbol(s));let o=s?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer&&e.default.isVariableDeclarationList(o.parent)&&o.parent.flags&e.default.NodeFlags.Const)return Mn(o.initializer,
n)}return"unknown"}function On(t){let n=new Set;for(;!n.has(t);){if(n.add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t)){t=t.expression;continue}let s=e.default.isIdentifier(t)&&V.symbol(t)?.valueDeclaration;
if(s&&e.default.isVariableDeclaration(s)&&s.initializer){t=s.initializer;continue}break}return t}function De(t){let n=N.getTypeAtLocation(t);if((n.isUnion()?n.types:
[n]).some(d=>["setProperty","cssText"].some(y=>N.getPropertyOfType(d,y)?.declarations?.some(h=>{let x=h.getSourceFile().fileName;return O.default.basename(x)===
"lib.dom.d.ts"&&ue.some(T=>Y(T,x))}))))return!0;let o=On(t);if(o!==t)return De(o);let f=he(t,N);return f?.name==="style"&&Re(f.receiver)}function Re(t){let n=N.
getTypeAtLocation(t);if((n.isUnion()?n.types:[n]).some(f=>N.getPropertyOfType(f,"setAttribute")?.declarations?.some(d=>{let y=d.getSourceFile().fileName;return O.default.
basename(y)==="lib.dom.d.ts"&&ue.some(h=>Y(h,y))})))return!0;let o=On(t);return o!==t&&Re(o)}function it(t){let n=N.getTypeAtLocation(t);if(n.getSymbol()?.declarations?.
some(f=>f.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(N.typeToString(n)))return!0;let o=N.getSymbolAtLocation(
e.default.isPropertyAccessExpression(t)?t.name:t)?.valueDeclaration;if(o&&(e.default.isParameter(o)||e.default.isPropertyDeclaration(o))&&o.type&&e.default.isTypeReferenceNode(
o.type)&&e.default.isIdentifier(o.type.typeName)){let f=No(o.type.typeName,o.getSourceFile());return f?.module==="@angular/core"&&f.export==="Renderer2"}return!1}
function _e(t,n){let s=N.getTypeAtLocation(t);if((s.isUnion()?s.types:[s]).some(d=>{let y=d.getSymbol();return!!y&&(!n||n.includes(y.name))&&!!y.declarations?.some(
h=>O.default.basename(h.getSourceFile().fileName)==="lib.dom.d.ts"&&ue.some(x=>Y(x,h.getSourceFile().fileName)))}))return!0;let f=On(t);return f!==t&&_e(f,n)}function Li(t){
if(Re(t)||_e(t,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=N.getTypeAtLocation(
t);return(n.isUnion()?n.types:[n]).some(o=>{let f=o.getSymbol()?.name;return!!f&&f.startsWith("CSS")&&_e(t)})}function jn(t,n=new Set){if(n.has(t))return!1;for(n=
new Set(n).add(t);e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isNonNullExpression(t);)t=t.expression;let s=V.symbol(t)?.valueDeclaration;
if(s&&e.default.isVariableDeclaration(s)&&e.default.isVariableDeclarationList(s.parent)&&s.parent.flags&e.default.NodeFlags.Const&&s.initializer)return jn(s.initializer,
n);if(!e.default.isCallExpression(t))return!1;let o=he(t.expression,N);if(!o||!_e(o.receiver)||!o.name)return!1;let f=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!t.arguments[f]&&ze(t.arguments[f],N)==="style"}function sn(t){let n=V.
symbol(t);return n?.name==="Object"&&!!n.declarations?.some(s=>ue.some(o=>Y(o,s.getSourceFile().fileName)))}function Bt(t){let n=he(t.expression,N);if(n?.name!==
"assign"||!sn(n.receiver)||!V.nativeIntact("Object")||t.arguments.length<2||!De(t.arguments[0]))return;let s=[];for(let o of t.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(o))return;for(let f of o.properties){if(!e.default.isPropertyAssignment(f))return;let d=e.default.isComputedPropertyName(f.name)?ze(f.
name.expression,N):le(f.name);if(d===void 0)return;s.push({name:d,value:f.initializer})}}return s}let xt=!1,Ke=!1,Bn=new Set,ft=new Map,an=new Set,Pi=new Map,Wt=new Map,
wt=new Map,rn=new Map,Ut=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),Kt=(t,n)=>{if(!(!t||!n||t.length*
n.length>128))return[...new Map(t.flatMap(s=>n.map(o=>{let f=new Set([...s,...o]);return[[...f].sort().join(" "),f]}))).values()]},un=t=>{if(t!==xe){if(typeof t==
"string")return[new Set(t.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(t)){if(Ft.has(t)){let n=t.map(un);return n.every(s=>!!s)?n.flatMap(s=>s):
void 0}return t.reduce((n,s)=>Kt(n,un(s)),[new Set])}return t&&typeof t=="object"?Object.entries(t).reduce((n,[s,o])=>{let f=Xt(o),d=Ae(f.values),y=[];return(f.
dynamic||d.some(h=>!Xe(h)))&&y.push(new Set),(f.dynamic||d.some(Xe))&&y.push(...un(s)),Kt(n,y)},[new Set]):[new Set]}},zt=(t,n)=>{for(let s of n.selectors)t.selectors.
add(s);for(let s of n.optional)t.optional.add(s);t.classesUnknown||=n.classesUnknown,t.idUnknown||=n.idUnknown,t.classAlternatives=Kt(t.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(t.keyAlternatives=[...new Set([...t.keyAlternatives??[],...n.keyAlternatives])])},Wn=(t,n,s,o=!1)=>{let f=d=>{t.selectors.add(d),t.optional.
add(d)};if(n.startsWith("class.")){(s.dynamic||s.values.some(Xe))&&f("."+n.slice(6));let d=[];(s.dynamic||s.values.some(y=>!Xe(y)))&&d.push(new Set),(s.dynamic||
s.values.some(Xe))&&d.push(new Set(["."+n.slice(6)])),t.classAlternatives=Kt(t.classAlternatives,d)}else if(n==="class"||n==="ngClass"){let d=h=>{if(typeof h=="\
string")for(let x of h.split(/\s+/).filter(Boolean))f("."+x);else if(Array.isArray(h))for(let x of h)d(x);else if(h&&typeof h=="object")for(let[x,T]of Object.entries(
h))Xe(T)&&d(x)};for(let h of He(s))d(h);t.classesUnknown||=!!s.fragments||s.dynamic&&!o;let y=He(s).map(un);t.classAlternatives=Kt(t.classAlternatives,!s.dynamic&&
!s.fragments&&y.every(h=>!!h)?y.flatMap(h=>h):void 0)}else if(n==="id"){for(let d of He(s))(typeof d=="string"||typeof d=="number")&&String(d)&&f("#"+d);t.idUnknown||=
s.dynamic||!!s.fragments}},ln=new Map,Di=new Map,at=t=>{let n=Di.get(t);return n||Di.set(t,n=Ut()),n},Ni=[],Et=new Map,Un=new Map,cn=new Set,Ii=new Set,qt=(t,n,s=!1)=>{
if(Bn.add(t),n||cn.add(t),n&&s){let o=rn.get(t)??new Set;o.add(n),rn.set(t,o)}},kt=(t,n,s)=>t.set(n,t.has(n)?$e([t.get(n),s]):s);v.customPropertyWrites=Bn;let $t=(t,n)=>{
t.dynamic&&(v.customPropertyWrites="unknown");for(let s of ve(t))s.startsWith("--")&&(qt(s),n&&!n.fragments&&ft.set(s,[...ft.get(s)??[],...ve(n)]))},Vi=t=>{t.dynamic&&
(v.customPropertyWrites="unknown");for(let n of ve(t))try{ht.default.parse(n).walkDecls(s=>{s.prop.startsWith("--")&&(qt(s.prop),t.fragments||ft.set(s.prop,[...ft.
get(s.prop)??[],s.value]))})}catch{v.customPropertyWrites="unknown"}},rt=t=>{xt=!0,Vi(t)},Ri=t=>{let n=t.parent;return!e.default.isVariableDeclaration(n)||!e.default.
isIdentifier(n.name)||V.exported(n)||n.initializer!==t||!e.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&e.default.NodeFlags.Const)?!1:V.references(
n).every(s=>{let o=s.parent;return(e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o))&&o.expression===s||e.default.isCallExpression(
o)&&o.arguments[0]===s&&!!Bt(o)})},Kn=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),Mi=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[t]of u){let s=function(o){
if(e.default.isTypeNode(o))return;let f=he(o,N);if(f&&jn(f.receiver)&&V.written(o)&&(Ke=!0,Eo(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(f.name??"")?rt(ri(o.parent)):v.customPropertyWrites="unknown"),f&&Li(f.receiver)){if(N.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.
Unknown)&&(Ke=!0,v.customPropertyWrites="unknown"),V.written(o)){let x=De(f.receiver)&&f.name!==void 0,T=Re(f.receiver)&&f.name==="style";!x&&!T&&(Ke=!0),_e(f.receiver,
["Attr"])&&(Ke=!0,jn(f.receiver)||(v.customPropertyWrites="unknown"))}let y=e.default.isCallExpression(o.parent)&&o.parent.expression===o,h=N.getTypeAtLocation(
o);h.getCallSignatures().length&&!Kn.has(f.name??"")&&!Mi.has(f.name??"")&&(Ke=!0,_e(f.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(v.customPropertyWrites="unknown")),!y&&h.getCallSignatures().length&&Mi.has(f.name??"")&&(v.customPropertyWrites=
"unknown")}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.isCallExpression(o)||e.default.isNewExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Li(o)){let y=o;for(;(e.default.isParenthesizedExpression(y.parent)||e.default.isAsExpression(y.
parent)||e.default.isNonNullExpression(y.parent))&&y.parent.expression===y;)y=y.parent;let h=y.parent,x=(e.default.isPropertyAccessExpression(h)||e.default.isElementAccessExpression(
h))&&h.expression===y,T=e.default.isCallExpression(h)&&h.arguments.includes(y)&&(()=>{let w=he(h.expression,N),b=V.symbol(h.expression);return w&&Kn.has(w.name??
"")&&_e(w.receiver)||!!b&&Kn.has(b.name)&&!!b.declarations?.some(k=>O.default.basename(k.getSourceFile().fileName)==="lib.dom.d.ts")})(),g=e.default.isCallExpression(
h)&&h.arguments[0]===y&&De(y)&&!!Bt(h);!x&&!T&&!g&&!Ri(y)&&(Ke=!0,v.customPropertyWrites="unknown")}if(f){let y=!!(N.getTypeAtLocation(f.receiver).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)),h=f.name,x=De(f.receiver),T=it(f.receiver),g=Re(f.receiver);if(h&&(["setProperty","removeProperty"].includes(h)&&(x||
y)||["setStyle","removeStyle"].includes(h)&&(T||y)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(h)&&(g||T||y))&&!(e.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(v.customPropertyWrites="\
unknown"),x&&h===void 0&&(v.customPropertyWrites="unknown"),x){let b=f.receiver.parent;(!(e.default.isPropertyAccessExpression(b)||e.default.isElementAccessExpression(
b))||b.expression!==f.receiver)&&(v.customPropertyWrites="unknown")}}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&De(o)){let y=o;for(;(e.default.isParenthesizedExpression(y.parent)||e.default.isAsExpression(y.
parent)||e.default.isNonNullExpression(y.parent))&&y.parent.expression===y;)y=y.parent;let h=y.parent;!((e.default.isPropertyAccessExpression(h)||e.default.isElementAccessExpression(
h))&&h.expression===y)&&!(e.default.isCallExpression(h)&&h.arguments[0]===y&&Bt(h))&&!Ri(y)&&(v.customPropertyWrites="unknown")}if(e.default.isCallExpression(o)){
let y=he(o.expression,N);if(y){let h=y.name,x=y.receiver;_e(x)&&N.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&(Ke=!0,v.customPropertyWrites=
"unknown");let T=!!(N.getTypeAtLocation(x).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown));if(h&&["setProperty","removeProperty"].includes(h)&&(De(
x)||T)&&$t(V.evaluate(o.arguments[0]),h==="setProperty"&&De(x)?V.evaluate(o.arguments[1]):void 0),h&&["setStyle","removeStyle"].includes(h)&&(it(x)||T)&&$t(V.evaluate(
o.arguments[1]),h==="setStyle"&&it(x)?V.evaluate(o.arguments[2]):void 0),h&&["setAttribute","removeAttribute"].includes(h)&&(Re(x)||it(x)||T)){let g=V.evaluate(
o.arguments[it(x)?1:0]);g.dynamic?v.customPropertyWrites="unknown":ve(g).includes("style")&&(h==="removeAttribute"?xt=!0:Re(x)||it(x)?rt(V.evaluate(o.arguments[it(
x)?2:1])):v.customPropertyWrites="unknown")}if(h&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(h)&&(Re(x)||T)){let g=V.evaluate(o.arguments[h===
"toggleAttribute"?0:1]);g.dynamic?v.customPropertyWrites="unknown":ve(g).includes("style")&&(h==="setAttributeNS"?Re(x)?rt(V.evaluate(o.arguments[2])):v.customPropertyWrites=
"unknown":xt=!0)}if(h&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(h)&&(Re(x)||T)&&(h==="removeAttributeNode"?xt=!0:v.customPropertyWrites=
"unknown"),h&&["insertRule","replaceSync","replace"].includes(h)&&_e(x)&&(Ke=!0,v.customPropertyWrites="unknown",Vi(V.evaluate(o.arguments[0]))),h&&_e(x,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(h)&&(Ke=!0,h.startsWith("remove")?xt=!0:v.customPropertyWrites="unk\
nown"),h==="assign"&&sn(x)&&o.arguments[0]&&_e(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&(Ke=!0,v.customPropertyWrites="unknown"),
h==="assign"&&sn(x)&&o.arguments[0]&&Re(o.arguments[0])){V.nativeIntact("Object")||(v.customPropertyWrites="unknown");for(let g of o.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(g)){v.customPropertyWrites="unknown";continue}for(let w of g.properties){if(!e.default.isPropertyAssignment(w)){v.customPropertyWrites=
"unknown";continue}let b=e.default.isComputedPropertyName(w.name)?ze(w.name.expression,N):le(w.name);b===void 0?v.customPropertyWrites="unknown":b==="style"&&rt(
V.evaluate(w.initializer))}}}if(h==="assign"&&sn(x)&&o.arguments[0]&&De(o.arguments[0])){let g=Bt(o);if(!g)v.customPropertyWrites="unknown";else for(let w of g)
if(w.name==="cssText")rt(V.evaluate(w.value));else if(w.name.startsWith("--")){qt(w.name);let b=V.evaluate(w.value);b.fragments||ft.set(w.name,[...ft.get(w.name)??
[],...ve(b)])}}}}e.default.isDeleteExpression(o)&&e.default.isElementAccessExpression(o.expression)&&De(o.expression.expression)&&$t(V.evaluate(o.expression.argumentExpression));
let d=ui(o);if(d){let y=d.target,h=d.value,x=he(y,N);x&&De(x.receiver)&&x.name?.startsWith("--")&&$t({values:[x.name],dynamic:!1},h()),x?.name==="style"&&Re(x.receiver)&&
rt(h()),x?.name==="cssText"&&De(x.receiver)&&rt(h()),e.default.isPropertyAccessExpression(y)&&y.name.text==="cssText"&&(De(y.expression)||N.getTypeAtLocation(y.
expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&rt(h()),e.default.isElementAccessExpression(y)&&De(y.expression)&&$t(V.evaluate(y.argumentExpression))}
e.default.forEachChild(o,s)};var Uo=s;if(!t.endsWith(".ts"))continue;let n=Se.getSourceFile(t);n&&s(n)}let Oi=new Set,Ht=!1;function Gt(t,n=new Map,s,o=!1){let f=(0,ee.parseTemplate)(
t,"custom-property-write-coverage");for(let g of f.styles)Oi.add(g);if((f.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(t))&&(Ht=!0),f.errors?.length){v.
customPropertyWrites="unknown";return}let d=new Set,y=s&&st(s,N),h=y&&Ze(y.expression,V),x=s?vi(s,h):void 0;!o&&x?.incompleteModule&&(Ke=!0,v.customPropertyWrites=
"unknown");function T(g,w=[],b=!1){if(!g||typeof g!="object"||d.has(g))return;d.add(g);let k=Ut(),E=new Map,L=!1,A=!1,I=!1,K=!1,z=typeof g.name=="string"&&g.name!==
"ng-container"&&g.name!=="ng-template",X=new Set;typeof g.name=="string"&&X.add(g.name);let q=(B,C)=>{qt(B,s,o),kt(E,B,C)},M=B=>{(B.dynamic||B.values.some(C=>typeof C!=
"string"))&&(L=!0,v.customPropertyWrites="unknown");for(let C of ve(B))try{ht.default.parse(C).walkDecls(G=>{G.prop.startsWith("--")&&q(G.prop,{values:[G.value],
dynamic:!1})})}catch{L=!0,v.customPropertyWrites="unknown"}};for(let B of z?g.attributes??[]:[]){if(B.name==="style"&&M({values:[B.value],dynamic:!1}),B.name===
"class")for(let C of B.value.split(/\s+/).filter(Boolean))X.add("."+C);B.name==="id"&&X.add("#"+B.value)}for(let B of z?g.inputs??[]:[]){if(B.type===2?Wn(k,"cla\
ss."+B.name,Ge(B.value,n)):["class","ngClass","id"].includes(B.name)&&Wn(k,B.name,Ge(B.value,n),To.get((B.value.ast??B.value).constructor)==="LiteralMap"),B.type===
3&&B.name.startsWith("--")){let C=Ge(B.value,n);q(B.name.replace(/^--%NS%/,"--"),{...C,values:C.values.map(G=>typeof G=="number"&&B.unit?`${G}${B.unit}`:G)})}else if(B.
name==="style")L=!0,v.customPropertyWrites="unknown",M(Ge(B.value,n));else if(B.name==="ngStyle"){L=!0,v.customPropertyWrites="unknown";let C=Ge(B.value,n);(C.dynamic||
!C.values.length||C.values.some(G=>!G||typeof G!="object"||Array.isArray(G)))&&(L=!0,v.customPropertyWrites="unknown");for(let G of C.values)if(G&&typeof G=="ob\
ject"&&!Array.isArray(G))for(let[Ne,Me]of Object.entries(G))Ne.startsWith("--")&&q(Ne,Xt(Me))}(B.name==="class"||B.name==="ngClass"||B.type===2)&&(I=!0),B.name===
"id"&&(K=!0),A=I||K}let $={selectors:X,values:E,uncertainStyles:L,uncertainClasses:A,unknownClassNames:I,unknownId:K,ancestors:w,bindings:k,hostDetached:b};if(s){
if(o){zt(at(s),k);let B=wt.get(s)??new Map;for(let[C,G]of E)kt(B,C,G);wt.set(s,B)}else if(z){let B=Wt.get(s)??[];B.push($),Wt.set(s,B)}}if(!o&&s&&g.attributes&&
g.inputs){let B=[...wi(g,x).matches];B.some(G=>G.ownership==="application"&&G.inspection==="outside")&&(Ke=!0,v.customPropertyWrites="unknown",$.uncertainStyles=
$.uncertainClasses=$.unknownClassNames=$.unknownId=!0);let C=B.filter(G=>G.node&&x?.declarations.has(G)&&!(G.ownership==="application"&&G.inspection==="outside"));
z&&C.length&&Ni.push({owner:s,subject:$,matches:C,values:E,selectors:X,state:k})}let R=g.tagName==="ng-template"?[]:z?[...w,$]:w,H=b||g.tagName==="ng-template";
for(let B of["children","branches","cases","nodes"])if(Array.isArray(g[B]))for(let C of g[B])T(C,R,H);for(let B of["empty","placeholder","loading","error"])g[B]&&
T(g[B],R,H)}for(let g of f.nodes)T(g)}let zn=new Map,ji=new Set,dn=new Set,Wo=(t,n)=>{try{(n?ti.default.parse(t):ht.default.parse(t)).walkAtRules("property",s=>{
dn.add(s.params.trim())})}catch{}},pn=!1,Bi=(t,n=!1,s=!1)=>{if(s&&ji.add(t),zn.has(t))return;let o=[];try{let f=n?ti.default.parse(t):ht.default.parse(t);n&&f.walkAtRules(
d=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(d.name)&&(pn=!0)}),f.walkDecls(d=>{if(!d.prop.startsWith("--"))return;/\$|#\{/.
test(d.prop)&&(pn=!0);let y=d.parent?.type==="rule"?d.parent.selector:void 0,h=!0;for(let T=d.parent?.parent;T&&T.type!=="root";T=T.parent)(T.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(T.name))&&(h=!1);let x=h?y?.split(",").map(T=>T.trim()).filter(T=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(T)&&!!T)??[]:[];x.length||o.push({name:d.prop});
for(let T of x)o.push({name:d.prop,value:d.value,selector:T})}),f.walkAtRules("property",d=>{o.push({name:d.params.trim()}),dn.add(d.params.trim())})}catch{pn=!0}
zn.set(t,o)},fn=new Set,Tt=new Set,Ct=new Set,_t=new Set;for(let[t,n]of u){if(!t.endsWith(".ts"))continue;let s=Se.getSourceFile(t);if(s)for(let o of Vt(s)){let f=st(
o,N);if(!f)continue;an.add(o);let d=(w,b)=>{qt(w,o,!0);let k=wt.get(o)??new Map;kt(k,w,b),wt.set(o,k)};for(let w of o.members)for(let b of yt(w)){if(!e.default.
isCallExpression(b.expression))continue;let k=Be(b.expression.expression,s,N);if(k!=="HostBinding"){if(!k&&N.getTypeAtLocation(b.expression.expression).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)){v.customPropertyWrites="unknown";let z=at(o);z.classesUnknown=z.idUnknown=!0}continue}let E=li(b.expression,w);if(E.
dynamic){v.customPropertyWrites="unknown";let z=at(o);z.classesUnknown=z.idUnknown=!0}let L=e.default.isPropertyDeclaration(w)?V.declarationValue(w):{values:[],
dynamic:!0},A=[...new Set(ve(E))],I=at(o),K=[];for(let z of A){let X=z,q=A.length>1?Ut():I;if(Wn(q,X,L),K.push(q),X.startsWith("style.--")){let[M,$]=X.slice(6).
split(".");d(M,{...L,dynamic:L.dynamic||E.dynamic||A.length>1,values:L.values.map(R=>typeof R=="number"&&$?`${R}${$}`:R)})}else if(X==="style"){v.customPropertyWrites=
"unknown";for(let M of ve(L))try{ht.default.parse(M).walkDecls($=>{$.prop.startsWith("--")&&d($.prop,{values:[$.value],dynamic:!1})})}catch{v.customPropertyWrites=
"unknown"}}}A.length>1&&K.some(z=>z.selectors.size||z.classesUnknown||z.idUnknown)&&(I.keyAlternatives??=[]).push(K)}let y=Ze(f.expression,V);if(!y){v.customPropertyWrites=
"unknown";continue}let h=new Map;for(let w of o.members){let b=le(w.name);b&&e.default.isPropertyDeclaration(w)&&w.initializer?h.set(b,w.initializer):b&&e.default.
isMethodDeclaration(w)&&e.default.isIdentifier(w.name)&&h.set(b,w.name)}let x=y.get("template");if(x){let w=V.evaluate(x);w.dynamic&&(v.customPropertyWrites="un\
known");for(let b of ve(w))Gt(b,h,o)}let T=y.get("templateUrl");if(T){let w=V.evaluate(T);w.dynamic&&(v.customPropertyWrites="unknown");for(let b of ve(w)){let k=await Rn(
t,b);k?(Ii.add(k.file),Gt(k.text,h,o)):v.customPropertyWrites="unknown"}}let g=y.get("host");if(g){let w=V.evaluate(g);if(w.dynamic){v.customPropertyWrites="unk\
nown";let b=at(o);b.classesUnknown=b.idUnknown=!0}for(let b of w.values)if(b&&typeof b=="object"&&!Array.isArray(b))for(let[k,E]of Object.entries(b)){if((k==="c\
lass"||k==="id")&&typeof E!="string"){let L=at(o);k==="class"?L.classesUnknown=!0:L.idUnknown=!0}if((k==="class"||k==="id")&&typeof E=="string"){let L=ln.get(o)??
new Set;if(k==="class")for(let A of E.split(/\s+/).filter(Boolean))L.add("."+A);else E&&L.add("#"+E);ln.set(o,L)}k==="style"&&Gt(`<div style="${String(E).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,h,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(k)&&typeof E=="string"&&Gt(`<div ${k}="${E.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,h,o,!0)}}}}for(let[t,n]of u)t.endsWith(".html")&&!Ii.has(t)&&Gt(n);for(let t of Ni){let n=new Map;for(let o of t.
matches)for(let f of ln.get(o.node)??[])t.selectors.add(f);for(let o of t.matches)if(o.kind==="directive")for(let[f,d]of wt.get(o.node)??[])kt(n,f,{...d,dynamic:!0,
classDomain:void 0});let s=Ut();zt(s,t.state);for(let o of t.matches)zt(s,at(o.node));Object.assign(t.state,s);for(let o of t.matches){let f=new Map;for(let[y,h]of t.
values)kt(f,y,{...h,dynamic:!0,classDomain:void 0});for(let[y,h]of n)kt(f,y,h);let d=Et.get(o.node)??[];d.push({id:{},values:f,selectors:new Set(t.selectors),state:s,
parent:t.owner,subject:t.subject}),Et.set(o.node,d)}n.size&&Un.set(t.values,n)}if(xt)for(let t of Bn)cn.add(t);let Wi=t=>!!t&&!t.dynamic&&t.values.length>0&&Ae(
t.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),At=t=>He(
t).filter(n=>typeof n=="string"||typeof n=="number").map(String),Yt=t=>t?Ae(t.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!t.
fragments||At(t).includes(n)||!Co.test(n)):[];for(let t of an){let n=[],s={selectors:[":host"],host:!0};for(let[d,y]of wt.get(t)??[])n.push({name:d,selector:":h\
ost",origin:s,values:Yt(y),fragments:y.fragments,wholeValues:At(y),complete:!Ke&&Wi(y)&&!(Et.get(t)??[]).some(h=>h.values.has(d))&&!cn.has(d)&&[...rn.get(d)??[]].
every(h=>h===t)});let o=Wt.get(t)??[],f=new Set(o.flatMap(d=>[...d.selectors]));for(let d of f){let y=o.filter(x=>x.selectors.has(d)||x.uncertainClasses&&(d.startsWith(
".")||d.startsWith("#"))),h=new Set(y.flatMap(x=>[...x.values.keys()]));for(let x of h){let T=!Ke&&y.length>0&&y.every(g=>!g.uncertainStyles&&!g.uncertainClasses&&
Wi(g.values.get(x)))&&!cn.has(x)&&!rn.get(x)?.size;for(let g of y){let w=g.values.get(x);n.push({name:x,selector:d,values:Yt(w),complete:T,fragments:w?.fragments,
wholeValues:w?At(w):[],subjectSelectors:[...g.selectors],partialSubject:!0,subjectClassesUnknown:g.unknownClassNames,subjectIdUnknown:g.unknownId,subjectId:g.values,
origin:{subjectId:g.values,selectors:[...g.selectors]}})}}}for(let d of o)for(let y of d.ancestors)for(let[h,x]of[...y.values,...Un.get(y.values)??[]])for(let T of d.
selectors)n.push({name:h,selector:T,values:Yt(x),fragments:x.fragments,wholeValues:At(x),complete:!1,subjectSelectors:[...d.selectors],partialSubject:!0,subjectClassesUnknown:d.
unknownClassNames,subjectIdUnknown:d.unknownId,subjectId:d.values,inherited:!0,origin:{subjectId:y.values,selectors:[...y.selectors]}});for(let d of o)for(let[y,
h]of Un.get(d.values)??[])for(let x of d.selectors)n.push({name:y,selector:x,values:Yt(h),fragments:h.fragments,wholeValues:At(h),complete:!1,subjectSelectors:[
...d.selectors],subjectId:d.values,origin:{subjectId:d.values,selectors:[...d.selectors]}});Pi.set(t,n)}for(let[t,n]of u){if(!t.endsWith(".ts"))continue;let s=Se.
getSourceFile(t);if(s)for(let o of Vt(s)){let f=st(o,N);if(f?.kind!=="component")continue;let d=Ze(f.expression,V),y=Mn(d?.get("encapsulation"));(y==="scoped"||
y==="shadow")&&fn.add(o),y!=="unknown"&&Tt.add(o),y==="shadow"&&Ct.add(o),y==="unknown"&&_t.add(o),y==="unknown"&&Pe(t,n,d.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let h=new Set;nn.set(o,h);let x=[];Pn.set(o,x);let T=(w,b=!1)=>{x.push(
{css:w,scss:b}),Wo(w,b),y==="global"&&Bi(w,b,!0);for(let k of(0,Fe.collectLocalClasses)(w,b))h.add(k),y==="global"&&Je.add(k)},g=d?.get("styles");if(re&&g&&V.evaluate(
g).dynamic&&(Ht=!0),g)for(let w of pt(g))!Y(a,w.expression.getSourceFile().fileName)&&await Vn(w.expression.getSourceFile().fileName)&&T(w.value);for(let w of["\
styleUrl","styleUrls"]){let b=d?.get(w);if(b){re&&V.evaluate(b).dynamic&&(Ht=!0);for(let k of ve(V.evaluate(b))){let E=await Rn(t,k);if(!E){Ht=!0;continue}ki.set(
E.file,E.text),(y==="global"?Nn:Dn).add(E.file),T(E.text,E.file.endsWith(".scss"))}}}}}for(let[t,n]of u)if(/\.(css|scss)$/.test(t)&&(!Dn.has(t)||Nn.has(t))){Bi(
n,t.endsWith(".scss"));for(let s of(0,Fe.collectLocalClasses)(n,t.endsWith(".scss")))Je.add(s)}for(let t of Nn)for(let n of(0,Fe.collectLocalClasses)(ki.get(t),
t.endsWith(".scss")))Je.add(n);for(let t of nn.values())for(let n of Je)t.add(n);let mn=re&&O.default.resolve(r,re.sourceRoot),qn=re&&mn!==void 0?ho(re,new Map(
[...u].filter(([t])=>/\.(css|scss)$/.test(t)).map(([t,n])=>[It(r,t),n])),[...Oi,...[...Pn.values()].flatMap(t=>t.map(n=>n.css))],v.customPropertyWrites,dn,!Ht&&
i.source_roots.some(t=>Y(O.default.resolve(r,t),mn))):void 0,Ui=new Map,Ki=new Map,zi=(t,n)=>{if(!t.parent)return!0;if(!(t.subject?.hostDetached||_t.has(t.parent)))
return Ct.has(t.parent)?n:(n?Ki:Ui).get(t.parent)};for(let t of[!1,!0]){let n=t?Ki:Ui,s=!0;for(;s;){s=!1;for(let o of an){if(n.has(o))continue;let f=(Et.get(o)??
[]).map(y=>zi(y,t)),d=f.every(y=>y===!0)?!0:f.every(y=>y===!1)?!1:void 0;d!==void 0&&(n.set(o,d),s=!0)}}}let qi=new Set,$i=new WeakMap,gn=(t,n,s)=>{if(n.keyAlternatives?.
length){let x=$i.get(n.selectors);if(x)return x.flatMap(g=>gn(t,g,s));let T=[{...n,keyAlternatives:void 0}];for(let g of n.keyAlternatives){let w=[],b=!1;for(let k of T)
for(let E of g){if(w.length>=128){b=!0;continue}let L=Ut();zt(L,k),zt(L,E),L.keyBranch={},w.push(L)}if(T=w,b&&(v.customPropertyWrites="unknown",!qi.has(s))){let k=s.
getSourceFile();Pe(k.fileName,k.text,s.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
qi.add(s)}}return $i.set(n.selectors,T),T.flatMap(g=>gn(t,g,s))}let o=[...t],f=new Set([...o,...n.selectors]),d=o.filter(x=>x.startsWith(".")),y=n.classAlternatives?.
map(x=>({classes:new Set([...x,...d]),identity:x})),h=[...f].filter(x=>x.startsWith("#"));return(y?.length?y:[void 0]).flatMap(x=>(h.length>1?h:[void 0]).map(T=>{
let g=[...f].filter(b=>(!x||!b.startsWith(".")||x.classes.has(b))&&(!T||!b.startsWith("#")||b===T)),w=new Set([...n.optional].filter(b=>g.includes(b)));if([...w].
some(b=>b.startsWith(".")))for(let b of g)b.startsWith(".")&&w.add(b);if([...w].some(b=>b.startsWith("#")))for(let b of g)b.startsWith("#")&&w.add(b);return{selectors:g,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...w],classBranch:x?.identity,idBranch:T,keyBranch:n.keyBranch}}))},
Lt=new Map;function Hi(t,n=[]){let s=Lt.get(t);if(s)return s;let o=new Set(ln.get(t)),f=Et.get(t),d=(xi.get(t)??[new ee.CssSelector]).map(T=>{let g=new Set;T.element&&
g.add(T.element);for(let w of T.classNames)g.add("."+w);for(let w=0;w<T.attrs.length;w+=2)T.attrs[w]==="id"&&T.attrs[w+1]&&g.add("#"+T.attrs[w+1]);return{id:{owner:t,
selector:T},values:new Map,selectors:g,state:at(t)}}),y=128,x=(f?.length?f.every(T=>T.parent===t)?[...d,...f]:f:d).flatMap(T=>{let g=gn([...o,...T.selectors],T.
state,t),w=Math.min(32,Math.floor(y/g.length)),b=T.parent&&T.subject&&n.length<8&&![...n,t].includes(T.parent),k=b?Hi(T.parent,[...n,t]):[],E=k.filter(A=>A.depth<
8).slice(0,w),L=!!T.parent&&(!b||E.length<k.length);return y=Math.max(0,y-E.length*g.length),(E.length?E:[void 0]).flatMap(A=>g.map(I=>{let K=A||g.length>1?{application:T.
id,parent:A?.id,variant:I}:T.id,z=X=>T.subject?.hostDetached||T.parent&&_t.has(T.parent)?void 0:T.parent&&Ct.has(T.parent)?X:A?X?A.facts.sharedStyles:A.facts.documentStyles:
zi(T,X);return{id:K,owner:t,depth:A?A.depth+1:0,values:T.values,facts:{...I,applicationId:K,host:!0,selectors:[":host",...I.selectors],documentStyles:z(!1),sharedStyles:z(
!0),untrackedSupply:L||!T.subject?.hostDetached&&A?.facts.untrackedSupply},parent:A&&T.subject?{context:A,subject:T.subject}:void 0}}))});return Lt.set(t,x),x}for(let t of an)
Hi(t);let Gi=(t,n)=>{let s=t.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(s.filter(o=>o.startsWith("#"))).size<=1&&s.length>0&&s.every(o=>n.selectors.includes(
o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},_i=new Map;function $n(t){let n=_i.get(t);if(n)return n;let s=new Map;for(let o of Wt.
get(t.owner)??[]){let f=gn(o.selectors,o.bindings,t.owner);s.set(o.values,f.map(d=>({...d,applicationId:t.id,hostDetached:o.hostDetached,documentStyles:o.hostDetached||
_t.has(t.owner)?void 0:Ct.has(t.owner)?!1:t.facts.documentStyles,sharedStyles:o.hostDetached||_t.has(t.owner)?void 0:Ct.has(t.owner)?!0:t.facts.sharedStyles,subjectId:f.
length>1?{node:o.values,variant:d}:o.values})))}for(let o of Wt.get(t.owner)??[]){let f=o.ancestors.flatMap(d=>s.get(d.values)??[]);for(let d of s.get(o.values)??
[])d.nativeAncestors=f}return _i.set(t,s),s}let Yi=new Map,Qi=t=>{if(!t.parent)return[];let{context:n,subject:s}=t.parent;return($n(n).get(s.values)??[]).filter(
o=>o.keyBranch===t.facts.keyBranch&&(!o.classBranch||!t.facts.classBranch||o.classBranch===t.facts.classBranch)&&(!o.idBranch||!t.facts.idBranch||o.idBranch===t.
facts.idBranch))},Hn=t=>{let n=Yi.get(t);return n||(n=hn("",t.owner,fn.has(t.owner),[t]),Yi.set(t,n)),n},Gn=new Map,Zi=new Map,Ji=new Map;for(let t of Lt.values())
for(let n of t)if(n.parent){let{context:s}=n.parent,o;if(n.facts.supply=f=>(o||(o=Qi(n).map(y=>(0,Fe.customPropertyResolver)(Hn(s),y,"incoming"))),{complete:!1,
candidates:o.map(y=>y(f)).flatMap(y=>y.candidates)}),Tt.has(n.owner))for(let f of Qi(n)){if(f.sharedStyles!==!0)continue;let d=Gn.get(f)??[];d.push(n),Gn.set(f,
d),f.sameHost=y=>({complete:!1,candidates:d.flatMap(h=>{let x=Zi.get(h);return x||(x=(0,Fe.customPropertyResolver)(Hn(h),h.facts,"own"),Zi.set(h,x)),x(y).candidates})})}}
for(let[t,n]of Et)if(Tt.has(t)){for(let s of n)if(s.parent&&s.subject)for(let o of Lt.get(s.parent)??[])for(let f of $n(o).get(s.subject.values)??[])Gn.get(f)?.
some(d=>d.owner===t)||(f.untrackedSupply=!0)}function hn(t,n,s=!1,o){let f=[...zn].filter(([A])=>A!==t).flatMap(([A,I])=>I.map(K=>({...K,shared:ji.has(A)}))),d=new Set(
f.map(A=>A.name)),y=pn||v.customPropertyWrites==="unknown"?"unknown":new Set([...v.customPropertyWrites??[],...d]),h=[],x=[],T=[],g=new Set,w=new Map,b=!n||!s&&
Tt.has(n),k=o??(n&&!b?Lt.get(n)??[]:[...Lt.values()].flat()),E=(A,I)=>!!n&&I.owner===n||(n?A.sharedStyles:A.documentStyles)===!0;for(let A of k){let I=A.id,K=A.
facts,z=$n(A),X=E(K,A);if(!X&&![...z.values()].some(M=>M.some($=>E($,A))))continue;x.push(K),X&&(!n||A.owner===n)&&g.add(K);let q=s?{applicationId:I,host:!0,selectors:[
":host"]}:K;for(let M of Pi.get(A.owner)??[]){let $=M.subjectId?z.get(M.subjectId)??[void 0]:[void 0];for(let R of $){if(R?!E(R,A):!X)continue;let H=M.origin?.host?
[q]:M.origin?.subjectId===M.subjectId&&R?[R]:M.origin?.subjectId?z.get(M.origin.subjectId)??[M.origin]:[M.origin];for(let B of H)h.push({...M,applicationId:I,subjectId:R?.
subjectId??M.subjectId,subjectSelectors:R?.selectors??M.subjectSelectors,subjectClassesUnknown:R?.subjectClassesUnknown??M.subjectClassesUnknown,subjectIdUnknown:R?.
subjectIdUnknown??M.subjectIdUnknown,subjectOptionalSelectors:R?.subjectOptionalSelectors??M.subjectOptionalSelectors,complete:M.complete&&!d.has(M.name)&&(!R||
!R.subjectClassesUnknown&&!R.subjectIdUnknown&&!R.subjectOptionalSelectors?.length),origin:B?{...B,applicationId:I}:void 0})}}if(X)for(let[M,$]of A.values)h.push(
{name:M,selector:":host",applicationId:I,origin:q,incomingHost:!0,values:Yt($),fragments:$.fragments,wholeValues:At($),complete:!1});for(let M of z.values())for(let $ of M)
if(E($,A)){T.push($),A.owner!==n&&!$.hostDetached&&Tt.has(A.owner)&&w.set($,R=>{let H=Ji.get(A);return H||(H=(0,Fe.customPropertyResolver)(Hn(A),A.facts),Ji.set(
A,H)),H(R)});for(let R of f)if((R.shared?$.sharedStyles:$.documentStyles)===!0&&R.selector&&R.value!==void 0&&Gi(R.selector,$))for(let H of $.selectors)h.push({
name:R.name,selector:H,values:[R.value],applicationId:I,complete:!1,subjectSelectors:$.selectors,subjectClassesUnknown:$.subjectClassesUnknown,subjectIdUnknown:$.
subjectIdUnknown,subjectOptionalSelectors:$.subjectOptionalSelectors,subjectId:$.subjectId,origin:$})}if(X)for(let M of f)(M.shared?K.sharedStyles:K.documentStyles)===
!0&&M.selector&&M.value!==void 0&&Gi(M.selector,K)&&h.push({name:M.name,selector:":host",applicationId:I,origin:q,values:[M.value],complete:!1})}if(!n)for(let A of f)
A.selector&&A.value!==void 0&&h.push({name:A.name,selector:A.selector,values:[A.value],complete:!1});let L=mn&&n&&Y(mn,n.getSourceFile().fileName)&&Tt.has(n)&&!Ct.
has(n);return{...v,documentProperties:L?qn?.lookup:void 0,customPropertyWrites:y,customPropertyValues:n?ft:v.customPropertyValues,registeredCustomProperties:dn,
scopedCustomProperties:h,componentStyles:s,hostSubjects:x,hostConsumers:g,nativeSubjects:T,hostInheritance:w,siblingStyles:n?Pn.get(n)?.filter(A=>A.css!==t):void 0}}
for(let[t,n]of[...u]){let o=function(g,w,b,k=Je){let E=V.evaluate(w),L=ve(E),A=D(t,n,g.getStart());for(let I of L)I==="style"?Te(V.evaluate(b),"css","style",A,"",
v,k):I==="class"?Te(V.evaluate(b),"class","class",A,"",v,k):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes(I)&&Te(V.evaluate(b),"style",I,A);E.dynamic&&Pe(t,n,g.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},f=function(g){return e.default.isPropertyAccessExpression(g)&&g.name.text==="style"&&!!(N.getTypeAtLocation(g).flags&(e.default.TypeFlags.
Any|e.default.TypeFlags.Unknown))},d=function(g,w,b){let k=N.getNonNullableType(N.getTypeAtLocation(w));N.getPropertyOfType(k,"finished")?.declarations?.some(L=>{
let A=L.getSourceFile().fileName;return e.default.isInterfaceDeclaration(L.parent)&&L.parent.name.text==="Animation"&&O.default.basename(A)==="lib.dom.d.ts"&&ue.
some(I=>Y(I,A))})&&(b&&N.getTypeAtLocation(b).flags&(e.default.TypeFlags.Null|e.default.TypeFlags.Undefined)||(l++,P(qe(D(t,n,g.getStart()),"unresolved","warnin\
g","Review how DOM animation completion is used. The callback or following code may only update presentation.","Verify save and approval outcomes independently \
of animation completion, cancellation and reduced motion."))))},y=function(g,w,b){let k=he(Qe(w),N);k?.name==="finished"&&d(g,k.receiver,b)},h=function(g){let w=Qe(
g.expression),b=he(w,N);if(!b)return;let{name:k,receiver:E}=b;if(k==="then"&&g.arguments[0]&&y(g,E,g.arguments[0]),k==="addEventListener"&&g.arguments[0]&&g.arguments[1]&&
ze(g.arguments[0],N)==="finish"&&d(g,E,g.arguments[1]),k==="animate"&&g.arguments[1]&&Re(E)){let A=(w===g.expression?N.getResolvedSignature(g)?.declaration:N.getNonNullableType(
N.getTypeAtLocation(w)).getCallSignatures()[0]?.declaration)?.getSourceFile().fileName;(!A||O.default.basename(A)==="lib.dom.d.ts"&&ue.some(I=>Y(I,A)))&&jo(g.arguments[1],
D(t,n,g.getStart()))}},x=function(g,w=Je){if(e.default.isClassDeclaration(g)&&(w=nn.get(g)??Je),e.default.isAwaitExpression(g)&&y(g,g.expression),e.default.isCallExpression(
g)&&h(g),e.default.isBinaryExpression(g)&&[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken,e.default.SyntaxKind.BarBarEqualsToken,
e.default.SyntaxKind.AmpersandAmpersandEqualsToken].includes(g.operatorToken.kind)){let k=he(Qe(g.left),N);k?.name==="onfinish"&&d(g,k.receiver,g.right)}let b=ui(
g);if(b){let k=b.target,E=b.value;if(De(k))Te(E(),"css","style",D(t,n,g.getStart()));else if(e.default.isPropertyAccessExpression(k)&&De(k.expression))Te(E(),k.
name.text==="cssText"?"css":"style",k.name.text.replace(/[A-Z]/g,L=>"-"+L.toLowerCase()),D(t,n,g.getStart()));else if(e.default.isElementAccessExpression(k)&&De(
k.expression)){let L=V.evaluate(k.argumentExpression),A=ve(L);for(let I of new Set(A))Te(E(),I==="cssText"?"css":"style",I,D(t,n,g.getStart()));(L.dynamic||!A.length)&&
Pe(t,n,g.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}else(e.default.isPropertyAccessExpression(k)||e.default.
isElementAccessExpression(k))&&f(k.expression)&&Pe(t,n,g.getStart(),"DOM style target type is unavailable; this style assignment requires manual review.")}if(e.default.
isCallExpression(g)&&he(g.expression,N)){let k=he(g.expression,N),E=k.receiver,L=k.name,A=Bt(g);if(A)for(let I of A)Te(V.evaluate(I.value),I.name==="cssText"?"c\
ss":"style",I.name.replace(/[A-Z]/g,K=>"-"+K.toLowerCase()),D(t,n,g.getStart()));if(L&&["insertRule","replaceSync","replace"].includes(L)&&_e(E)&&Te(V.evaluate(
g.arguments[0]),"css","style",D(t,n,g.getStart())),L==="setAttributeNS"&&Re(E)&&o(g,g.arguments[1],g.arguments[2],w),L==="setAttribute"&&(Re(E)?o(g,g.arguments[0],
g.arguments[1],w):it(E)&&o(g,g.arguments[1],g.arguments[2],w)),L==="setProperty"&&De(E)){let I=V.evaluate(g.arguments[0]),K=ve(I);for(let z of new Set(K))Te(V.evaluate(
g.arguments[1]),"style",z,D(t,n,g.getStart()));(I.dynamic||!K.length)&&Pe(t,n,g.getStart(),"Dynamic DOM style property cannot be fully resolved; known names wer\
e inspected.")}if(L==="setProperty"&&!De(E)&&f(E)&&Pe(t,n,g.getStart(),"DOM style target type is unavailable; this setProperty call requires manual review."),L===
"setStyle"&&it(E)){let I=V.evaluate(g.arguments[1]),K=ve(I);for(let z of new Set(K))Te(V.evaluate(g.arguments[2]),"style",z,D(t,n,g.getStart()));(I.dynamic||!K.
length)&&Pe(t,n,g.getStart(),"Dynamic Renderer2 style property cannot be fully resolved; known names were inspected.")}L&&["setOption","setPaintProperty"].includes(
L)&&Pe(t,n,g.getStart(),"Styling inside an external rendering engine requires manual review.")}e.default.forEachChild(g,k=>x(k,w))};var ms=o,gs=f,hs=d,ys=y,Fs=h,
Uo=x;if(!t.endsWith(".ts"))continue;let s=Se.getSourceFile(t);if(s){for(let g of Vt(s)){let w=st(g,N);if(!w)continue;let b=nn.get(g)??Je,k=wn(w.expression),E=Ze(
k,V);if(!E){Pe(t,n,w.expression.getStart(),"Angular decorator metadata cannot be resolved statically.");continue}e.default.isObjectLiteralExpression(k)&&k.properties.
some(q=>!e.default.isShorthandPropertyAssignment(q)&&(!e.default.isPropertyAssignment(q)||!le(q.name)))&&Pe(t,n,w.expression.getStart(),"Angular metadata includ\
es unsupported spread or computed fields.");let L=new Map;for(let q of g.members){let M=le(q.name);M&&e.default.isPropertyDeclaration(q)&&q.initializer?L.set(M,
q.initializer):M&&e.default.isMethodDeclaration(q)&&e.default.isIdentifier(q.name)&&L.set(M,q.name)}let A=(q,M=new Set)=>{if(M.has(q)){Pe(t,n,q.getStart(),"Cycl\
ic Angular import metadata cannot be resolved.");return}if(M=new Set(M).add(q),e.default.isArrayLiteralExpression(q)){for(let C of q.elements)A(e.default.isSpreadElement(
C)?C.expression:C,M);return}let $=gi(q);if($){A($,M);return}let R=Ot(V.symbol(q)),H=R?.valueDeclaration??R?.declarations?.[0],B=hi(H);if(B){A(B,M);return}H&&e.default.
isClassDeclaration(H)&&(st(H,N)||An(H)||fi(H)||H.members.some(C=>["\u0275cmp","\u0275dir","\u0275mod"].includes(le(C.name)??"")))||P(qe(D(t,n,q.getStart()),"unr\
esolved","warning","Imported Angular declaration/module metadata is unavailable; attribute directive coverage is incomplete.",Ln))},I=E.get("imports");I&&A(I);let K=vi(
g,E);w.kind==="component"&&K.incompleteModule&&P(qe(D(t,n,(I??E.get("standalone")??w.expression).getStart()),"source-error","error","Angular NgModule scope is i\
ncomplete, so directive coverage cannot be established.","Include the declaring module in checks.source_roots and use statically resolvable NgModule imports and\
 exports."));let z=E.get("selector");z&&V.evaluate(z).dynamic&&Pe(t,n,z.getStart(),"Angular selector cannot be fully resolved.");for(let q of["template","styles",
"templateUrl","styleUrl","styleUrls"]){let M=E.get(q);if(!M)continue;let $=V.evaluate(M);$.dynamic&&Pe(t,n,M.getStart(),`Angular ${q} cannot be fully resolved.`);
for(let R of ve($))if(q==="template"){let H=jt(M,R),B=H?.getSourceFile();if(B&&(Y(a,B.fileName)||!await Vn(B.fileName)))continue;on(B?.fileName??t,B?.text??n,R,
M.getStart(),L,K,H?Ti(H):void 0,b,g)}else if(q!=="styles"){let H=await Rn(t,R);if(H)if(q==="templateUrl")on(H.file,H.text,H.text,0,L,K,void 0,b,g);else{let B=`${H.
file}:${t}:${g.getStart()}`;Ei.has(B)||(Ei.add(B),(0,Fe.checkCSS)(H.text,D(H.file,H.text),hn(H.text,g,fn.has(g)),H.file.endsWith(".scss")))}}if(q==="styles")for(let R of pt(
M)){let H=R.expression.getSourceFile();if(Y(a,H.fileName)||!await Vn(H.fileName))continue;let B=jt(R.expression,R.value),C=B?.getStart()??R.expression.getStart(),
G=`${H.fileName}:${C}:${R.value}:${t}:${g.getStart()}`;if(Ci.has(G))continue;Ci.add(G);let Ne=B?Ti(B):void 0,Me={...hn(R.value,g,fn.has(g)),emit:ot=>{let lt=ot;
if(Ne){let Ko=R.value.split(`
`).slice(0,ot.line-1).reduce((zo,qo)=>zo+qo.length+1,0)+ot.column-1,Zn=H.text.slice(0,Ne(Ko));lt={...ot,line:Zn.split(`
`).length,column:Zn.length-Zn.lastIndexOf(`
`)}}v.emit(R.fragments&&lt.rule==="parse-error"?{...lt,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+lt.message}:lt)}};
(0,Fe.checkCSS)(R.value,B?D(H.fileName,R.value):D(H.fileName,H.text,C),Me)}}let X=E.get("host");if(X){let q=V.evaluate(X);q.dynamic&&Pe(t,n,X.getStart(),"Angula\
r host metadata cannot be fully resolved.");for(let M of q.values)if(M&&typeof M=="object"&&!Array.isArray(M))for(let[$,R]of Object.entries(M)){let H=D(t,n,X.getStart());
$==="class"?Te({values:[R],dynamic:R===xe},"class","",H,"",v,b):$==="style"?Te({values:[R],dynamic:R===xe},"css","",H,"",v,b):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test($)&&(typeof R=="string"?on(t,n,`<div ${$}="${R.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,X.getStart(),L,K,void 0,b,g,!0):Pe(t,n,X.getStart(),
`Cannot resolve host binding ${$}.`))}}for(let q of g.members)for(let M of yt(q)){if(!e.default.isCallExpression(M.expression))continue;let $=Be(M.expression.expression,
s,N);if($!=="HostBinding"){!$&&N.getTypeAtLocation(M.expression.expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&Pe(t,n,q.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let R=li(M.expression,q),H=D(t,n,q.getStart());(R.dynamic||!R.values.
length)&&Pe(t,n,q.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let B of new Set(ve(R))){let C=B;if(C==="class"||
C==="style"||C.startsWith("style.")||C.startsWith("class."))if(C.startsWith("class.")){let G=e.default.isPropertyDeclaration(q)&&q.modifiers?.some(Ne=>Ne.kind===
e.default.SyntaxKind.ReadonlyKeyword)?V.evaluate(q.initializer):void 0;(!G||G.dynamic||G.values.some(Xe))&&(0,Fe.checkClasses)(C.slice(6),H,v,b)}else if(e.default.
isPropertyDeclaration(q)){let[G,Ne]=C.startsWith("style.")?C.slice(6).split("."):["",""];Te(V.declarationValue(q),C==="class"?"class":C==="style"?"css":"style",
G,H,Ne,v,b)}else Pe(t,n,q.getStart(),`Computed HostBinding ${C} cannot be resolved.`)}}}x(s)}}for(let[t,n]of u)if(!tn.has(t)&&(t.endsWith(".html")&&on(t,n,n,0),
/\.(css|scss)$/.test(t))){let s=hn(n);qn?.partials.has(It(r,t))&&!Dn.has(t)&&(s.documentProperties=qn.lookup),(0,Fe.checkCSS)(n,D(t,n),s,t.endsWith(".scss"))}if(W)
for(let[t,n]of u){if(!t.endsWith(".ts"))continue;let s=Se.getSourceFile(t);s&&W.typescript(s,N,Q(t,n,n,o=>o),oi)}let _n=new Set;for(let t of i.exceptions){let n=c.
filter(s=>s.file===t.file&&s.rule===t.rule&&(s.rule.startsWith("i18n-")?s.source===t.source:s.source.includes(t.source))&&(t.line===void 0||s.line===t.line)&&(t.
column===void 0||s.column===t.column));if(!(0,Ce.isExceptableRule)(t.rule)||n.length!==1||_n.has(n[0]))U(O.default.resolve(r,t.file),"exception-error",`Exceptio\
n must match exactly one unsuppressed diagnostic: ${t.rule} (${n.length} matches).`,t.source);else{let s=n[0];_n.add(s);let{baseline_context:o,baseline_subject:f,
...d}=s;m.push({...d,exception:t.reason})}}let Qt;if(p.baselinePath!==void 0){let t=O.default.resolve(r,p.baselinePath);if(O.default.isAbsolute(p.baselinePath)||
p.baselinePath.split("/").some(n=>!n||n==="."||n===".."||Nt.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(p.baselinePath))U(t,"baseline-error","Use a normalized proj\
ect-relative path for the diagnostic baseline.");else{let n=await ne(t);if(n!==void 0)try{Qt=(0,Ce.readBaseline)(n)}catch(s){U(t,"baseline-error",`Cannot use so\
urce baseline: ${s.message}`)}}}let Yn=[],ut=[];for(let t of c){if(_n.has(t))continue;if(t.severity!=="error"||!(0,Ce.isExceptableRule)(t.rule)){ut.push(t);continue}
let n=Se.getSourceFile(O.default.resolve(r,t.file)),s=n?(0,Ce.typescriptBaselineContext)(n,t.line,t.column):[],o=t.baseline_subject?(0,Ce.withBaselineContext)(t,
...s):{...t,baseline_context:null};if(!Qt||!o.baseline_context){ut.push(o);continue}let f=(0,Ce.fingerprint)(o),d=Qt.get(f)??0;d>0?(Qt.set(f,d-1),Yn.push(o)):ut.
push(o)}let Qn=(t,n)=>t.file.localeCompare(n.file)||t.line-n.line||t.column-n.column||t.rule.localeCompare(n.rule)||t.message.localeCompare(n.message);ut.sort(Qn),
m.sort(Qn),Yn.sort(Qn);let Xi=!ut.some(t=>t.severity==="error");return{status:Xi?ut.length?"warnings":"passed":"failed",valid:Xi,files:u.size+[...tn].filter(t=>!Oe(
t)).length,checked:l,diagnostics:ut,exceptions:m,source_roots:i.source_roots,...(0,Ao.propertyWarnings)(ut,S),...Qt?{existing_diagnostics:Yn}:{},...se.length?{excluded_projects:se}:
{}}}0&&(module.exports={angularDeclarations,checkSources});
