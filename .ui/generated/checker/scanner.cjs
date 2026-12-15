"use strict";var _o=Object.create;var Sn=Object.defineProperty;var Yo=Object.getOwnPropertyDescriptor;var Qo=Object.getOwnPropertyNames;var Zo=Object.getPrototypeOf,Jo=Object.prototype.hasOwnProperty;var xn=(f,i)=>()=>{try{return i||f((i={exports:{}}).exports,i),i.exports}catch(u){throw i=0,u}},Xo=(f,i)=>{for(var u in i)Sn(f,u,{get:i[u],enumerable:!0})},ao=(f,i,u,r)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let l of Qo(i))!Jo.call(f,l)&&l!==u&&Sn(f,l,{get:()=>i[l],enumerable:!(r=Yo(i,l))||r.enumerable});return f};var Ve=(f,i,u)=>(u=f!=null?_o(Zo(f)):{},ao(i||!f||!f.__esModule?Sn(u,"default",{value:f,enumerable:!0}):u,f)),es=f=>ao(Sn({},"__esModule",{value:!0}),f);var tn=xn((ws,ro)=>{ro.exports=require("./runtime.cjs").compiler("typescript")});var wn=xn((Es,uo)=>{uo.exports=require("./vendor/postcss.cjs").postcss});var ti=xn((Ts,lo)=>{lo.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var po=xn((ks,co)=>{co.exports=require("./runtime.cjs").compiler("@angular/compiler")});var hs={};Xo(hs,{angularDeclarations:()=>ms,checkSources:()=>gs});module.exports=es(hs);var yt=Ve(require("node:fs/promises"),1),Ie=Ve(require("node:fs"),1),W=Ve(require("node:path"),1),
e=Ve(tn(),1),Ft=Ve(wn(),1),si=Ve(ti(),1),te=Ve(po(),1),be=require("./styles.cjs");var fo=require("./vendor/tailwindcss.cjs"),mo=Ve(wn(),1),go=Ve(require("./vendor/postcss-selector-parser.cjs"),1),En=Ve(require("./vendor/postcss-value-parser.cjs"),1),
ho=require("./styles.cjs"),ts;function yo(){return ts??=(async()=>{let f=await(0,fo.__unstable__loadDesignSystem)(""),i=[...f.utilities.keys("static"),...f.utilities.
keys("functional"),...(0,ho.fallbackUtilityRoots)()],u=new Map;return Object.assign(r=>{if(u.has(r))return u.get(r);let l=f.candidatesToCss([r])[0];if(!l){u.set(
r,void 0);return}let d=mo.default.parse(l),m=[];d.walkDecls(z=>{let $=z.parent;for(;$;){if($.type==="rule"){let Z=!1;if((0,go.default)(se=>se.walkClasses(X=>{X.
value===r&&(Z=!0)})).processSync($.selector),Z){m.push(z);break}}$=$.parent}});let s=f.parseCandidate(r)[0],g=s?.kind==="arbitrary"?s.value:s?.kind==="functiona\
l"&&s.value?.kind==="arbitrary"?s.value.value:void 0,E=new Set,b=s?.kind==="functional"||s?.kind==="arbitrary"?s.modifier:void 0,v=[g,b?.kind==="arbitrary"?b.value:
void 0].filter(z=>z!==void 0).join(" ");(0,En.default)(v).walk(z=>{if(z.type==="function"&&z.value==="var"){let $=z.nodes.find(Z=>Z.type==="word")?.value;$&&E.add(
$)}});let L=new Map(m.filter(z=>z.prop.startsWith("--tw-")).map(z=>[z.prop,z.value])),R=(z,$=new Set)=>{let Z=(0,En.default)(z);return Z.walk(se=>{if(se.type!==
"function"||se.value!=="var")return;let X=se.nodes.find(de=>de.type==="word")?.value;if(!X?.startsWith("--tw-")||E.has(X))return;let ue=se.nodes.findIndex(de=>de.
type==="div"&&de.value===","),oe=ue<0?"":En.default.stringify(se.nodes.slice(ue+1)),re=$.has(X)?"":R(L.get(X)??oe,new Set([...$,X]));return Object.assign(se,{type:"\
word",value:re}),!1}),Z.toString()},J=[];for(let z of m){if(z.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(z.value)&&m.some(Z=>/^--tw-mask-.*-(size|position|color)$/.
test(Z.prop)))continue;if(!z.prop.startsWith("--tw-")){J.push([z.prop,R(z.value)]);continue}let $;if(/^--tw-gradient-(from|via|to)$/.test(z.prop))$="color";else if(z.
prop.endsWith("-color"))$="color";else if(/^--tw-mask-.*-position$/.test(z.prop))$="mask-position";else if(/^--tw-mask-.*-size$/.test(z.prop))$="mask-size";else if(/^--tw-gradient-.*-position$/.
test(z.prop))$="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(z.prop)&&g!==void 0){J.push(["outline-width",g]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(z.prop)?$=z.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(z.prop)?$="transform":z.prop==="--tw-font-weight"?$="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(z.prop)?$="box-shadow":z.prop==="--tw-text-shadow"?$="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(z.prop)&&($="filter");$&&J.push([$,R(z.value)])}return u.set(r,J),J},{disjointClassPrefix:r=>{if(!/^[a-z]+-$/.test(r))return!1;let l=r.slice(0,-1);return!i.
some(d=>d===l||d.startsWith(`${l}-`))},variantThresholds:r=>{let l=f.parseVariant(r);for(;l?.kind==="compound";)l=l.variant;return l?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(l.root)&&l.value?.kind==="arbitrary"?[l.value.value]:[]}})})()}var ne=Ve(tn(),1),Oe=f=>{for(;ne.default.isParenthesizedExpression(f)||ne.default.isAsExpression(f)||ne.default.isTypeAssertionExpression(f)||ne.default.isNonNullExpression(
f)||ne.default.isSatisfiesExpression(f);)f=f.expression;return f};function ni(f){let i=Oe(f);return ne.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&ne.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===ne.default.SyntaxKind.ThisKeyword&&!i.
expression.questionDotToken?i:void 0}function ns(f,i){let u=ni(f),r=ni(i);return!!u&&!!r&&u.expression.name.text===r.expression.name.text}function is(f){return ne.default.
isBlock(f)?f.statements.length===1&&ne.default.isReturnStatement(f.statements[0])&&f.statements[0].expression?Oe(f.statements[0].expression):void 0:Oe(f)}function nn(f,i){
let u=Oe(f);return ne.default.isIdentifier(u)&&u.text===i}function Nt(f,i){let u=Oe(f);return ne.default.isBinaryExpression(u)&&u.operatorToken.kind===i?u:void 0}
function ii(f,i){let u=Oe(f);return ne.default.isStringLiteralLike(u)&&u.text===i}function Fo(f){return Oe(f).kind===ne.default.SyntaxKind.NullKeyword}function os(f,i){
if(!ne.default.isIfStatement(f)||f.elseStatement)return!1;let u=Nt(f.expression,ne.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Nt(u.left,ne.default.SyntaxKind.
EqualsEqualsToken),l=Nt(u.right,ne.default.SyntaxKind.EqualsEqualsEqualsToken),d=ne.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.
statements[0]:f.thenStatement;return!!r&&nn(r.left,i)&&Fo(r.right)&&!!l&&nn(l.left,i)&&ii(l.right,"")&&ne.default.isReturnStatement(d)&&!!d.expression&&ii(d.expression,
"")}function ss(f){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(f.text);if(!i)return!1;let u=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
r=i[1];for(let l=0;l<r.length;l++){let d=r[l];if(!u.has(d))return!1;if(r[l+1]==="-"&&l+2<r.length){let m=r[l+2],s=d.charCodeAt(0),g=m.charCodeAt(0);if(s>g)return!1;
for(let E=s;E<=g;E++)if(!u.has(String.fromCharCode(E)))return!1;l+=2}}return!0}function as(f,i){if(!ne.default.isIfStatement(f)||f.elseStatement)return!1;let u=Nt(
f.expression,ne.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Nt(u.left,ne.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!r||!ne.default.isTypeOfExpression(
Oe(r.left))||!nn(Oe(r.left).expression,i)||!ii(r.right,"string"))return!1;let l=Oe(u.right);if(!ne.default.isPrefixUnaryExpression(l)||l.operator!==ne.default.SyntaxKind.
ExclamationToken)return!1;let d=Oe(l.operand);if(!ne.default.isCallExpression(d)||d.arguments.length!==1||!nn(d.arguments[0],i)||d.questionDotToken||!ne.default.
isPropertyAccessExpression(d.expression)||d.expression.name.text!=="test")return!1;let m=Oe(d.expression.expression);if(!ne.default.isRegularExpressionLiteral(m)||
!ss(m))return!1;let s=ne.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.statements[0]:f.thenStatement;return ne.default.
isThrowStatement(s)}function rs(f,i){if(!ne.default.isBlock(f))return!1;let u=f.statements;if(u.length!==3&&u.length!==4)return!1;let r=u[0];if(!ne.default.isVariableStatement(
r)||!(r.declarationList.flags&ne.default.NodeFlags.Const)||r.declarationList.declarations.length!==1)return!1;let l=r.declarationList.declarations[0];if(!ne.default.
isIdentifier(l.name)||!l.initializer||!i.isTrustedInputRead(Oe(l.initializer)))return!1;let d=l.name.text,m=1;if(u.length===4&&!os(u[m++],d)||!as(u[m++],d))return!1;
let s=u[m];return ne.default.isReturnStatement(s)&&!!s.expression&&nn(s.expression,d)}function bo(f,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)
return!1;let u=is(f);if(!u||!ne.default.isConditionalExpression(u)||!Fo(u.whenFalse))return!1;let r=ni(u.condition),l=Nt(u.whenTrue,ne.default.SyntaxKind.PlusToken);
if(!r||!l||!ns(r,l.right)||!ne.default.isStringLiteralLike(Oe(l.left)))return!1;let d=Oe(l.left).text;if(!i.utilities.disjointClassPrefix(d))return!1;let m=i.resolveComputed(
r);return!!m&&rs(m,i)}var It=Ve(require("node:path"),1),vo=Ve(wn(),1),So=Ve(ti(),1);function xo(f,i,u,r,l,d){let m=new Set(f.entries);if(![...m].some($=>i.has($)))return;let s=new Set,g=new Map,E=new Set,b=new Set,v=new Set(l),L=d&&r!=="unknown"&&
f.entries.every($=>i.has($));function R($,Z,se){try{let X=se?So.default.parse($):vo.default.parse($);/\$|#\{|\\/.test($)&&(L=!1),X.walkAtRules(ue=>{if(ue.name.toLowerCase()===
"property"&&v.add(ue.params.trim()),m.has(Z)&&se&&ue.parent===X&&ue.name==="use"){let oe=/^(['"])(\.\/[\w/-]+)\1$/.exec(ue.params);if(oe){let re=It.default.posix.
join(It.default.posix.dirname(Z),oe[2]),de=It.default.posix.join(It.default.posix.dirname(re),"_"+It.default.posix.basename(re)+".scss");i.has(de)&&!i.has(re+".\
scss")&&s.add(de)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(ue.name)&&(L=!1)}),X.walkDecls(ue=>{let oe=ue.prop;if(!oe.startsWith(
"--"))return;let re=ue.parent;if(!m.has(Z)||re?.type!=="rule"||re.parent!==X||re.selector!==":root"){b.add(oe);return}g.has(oe)&&E.add(oe);let de=ue.source.start;
g.set(oe,{value:ue.value.trim(),root:{name:oe,file:Z,line:de.line,column:de.column}})})}catch{L=!1}}for(let[$,Z]of i)R(Z,$,$.endsWith(".scss"));for(let $ of u)R(
$,"",!0);let J=$=>{let Z=g.get($),se=Z?.value;return!Z||!se||E.has($)||v.has($)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(se)||/\$|#\{|\\/.test(se)?
{complete:!1,candidates:[]}:{complete:L&&!b.has($)&&r!=="unknown"&&!r.has($),candidates:[{value:se,resolve:J,root:Z.root}]}};return{lookup:$=>b.has($)||r!=="unk\
nown"&&r.has($)?{complete:!1,candidates:[]}:J($),partials:s}}var Vo=require("./report.cjs");var ht=Ve(require("node:path"),1),ge=Ve(tn(),1);var us=["circle-check","circle-alert","info","search","x","chevron-right","chevron-down","copy","calendar","menu","plus","loader-circle"],wo=[...us,"folder"],Eo="\
icons/lucide.ts";var Tn={basic:["action-control","core","forms","layout","disclosure","step-navigation","page-frame","navigation","feedback","data-table","selection","display","\
file-upload","dialog","dialog-variants","action-tools","navigation-menus","containers","overlays","notices","content","form-controls","date-controls","form-work\
flow","filters","collections","sortable-list","motion","trees","advanced-table","media","boards","file-browser","messaging","feature-models"],specialist:["map",
"chart","gantt","pdf-viewer","spreadsheet","diagram","scheduler","agenda","code-editor","rich-text-editor","markdown-editor","diff-viewer","json-viewer","qr-cod\
e","barcode"],named:{dialog:["Dialog","DialogTemplate","DialogCloseRequest","DialogCloseReason","DialogResult","DialogContext"]}};var To=Tn.named;function ko(f){return["icons.ts","icons/defaults.ts",...wo.map(i=>`icons/${i}.ts`),...Tn.basic.map(i=>i+".ts"),...f.icons?.lucide_interop?[Eo]:[],
...Tn.specialist.map(i=>i+".ts"),"index.ts"]}function Co(f){let{angularOutput:i,config:u,compilerHost:r,compilerOptions:l,resolutionCache:d,checker:m,fileKey:s,within:g,projectPath:E,resolveModule:b,warn:v}=f,
L=ko(u).map(oe=>ht.default.join(i,oe)),R=new Set(L.map(s)),J=s(ht.default.join(i,"index.ts")),z=new Map(Object.entries(To).map(([oe,re])=>[s(ht.default.join(i,oe+
".ts")),new Set(re)]));function $(oe,re){return Z(oe.text,re,oe)}function Z(oe,re,de){return b(oe,re,de)?.resolvedFileName}let se;function X(){if(se)return se;se=
new Map;let oe=new Map;function re(le){let _=s(le),ee=oe.get(_);if(ee)return ee;let me=[];if(oe.set(_,me),!r.fileExists(le))return me;let he=r.readFile(le);if(he===
void 0)return me;let pe=ge.default.createSourceFile(le,he,{languageVersion:ge.default.ScriptTarget.Latest,impliedNodeFormat:ge.default.getImpliedNodeFormatForFile(
le,d.getPackageJsonInfoCache(),r,l)},!0);for(let ye of pe.statements){if(!ge.default.isExportDeclaration(ye)||!ye.moduleSpecifier||!ge.default.isStringLiteralLike(
ye.moduleSpecifier)||ye.exportClause&&!ge.default.isNamedExports(ye.exportClause))continue;let Ee=$(ye.moduleSpecifier,pe);!Ee||!g(i,Ee)||me.push({target:Ee,names:ye.
exportClause&&new Map(ye.exportClause.elements.map(ve=>[ve.name.text,(ve.propertyName??ve.name).text]))})}return me}for(let le of L){let me=function(he,pe,ye){let Ee=s(
he),ve=_.get(Ee);ve||(ve=new Map,_.set(Ee,ve)),(pe===ye||!ve.has(pe))&&ve.set(pe,ye)};var de=me;let _=new Map,ee=z.get(s(le));for(let{target:he,names:pe}of re(le))
if(pe){for(let[ye,Ee]of pe)if(!(ee&&!ee.has(ye))){me(he,Ee,ye);for(let ve of re(he)){let ot=ve.names?ve.names.get(Ee):Ee;ot&&me(ve.target,ot,ye)}}}se.set(le,_)}
return se}function ue(oe,re,de){let le=m.getSymbolAtLocation(oe),_=[];if(le&&le.flags&ge.default.SymbolFlags.Module)for(let ee of m.getExportsOfModule(le)){if(!re.
includes(ee.name))continue;let me=ee.flags&ge.default.SymbolFlags.Alias?m.getAliasedSymbol(ee):ee,he=me.declarations?.[0]?.getSourceFile().fileName;he&&g(i,he)&&
s(he)!==de&&_.push({imported:ee.name,original:me.name,key:s(he)})}return _}return function(re){function de(_,ee=[],me=!1){let he=b(_.text,re,_);me||f.reviewValueImport(
re,_,he);let pe=he?.resolvedFileName;if(!pe||!g(i,pe))return;let ye=s(pe);if(R.has(ye)){let ve=z.get(ye);if(!ve||ee.length&&ee.every(ot=>ve.has(ot)))return;v(re,
_,`Only named public exports are supported from ${E(pe)}.`,`Use named imports or re-exports of: ${[...ve].join(", ")}.`);return}let Ee="Use a public API where a\
vailable, or request a public export for this dependency.";if(ee.length){let ve=new Map,ot=ue(_,ee,ye),St;for(let[Te,Be]of X()){let Me=s(Te),We=z.get(Me),ke=new Map(
Be.get(ye));for(let{imported:xe,original:I,key:j}of ot){let dt=j===Me?I:Be.get(j)?.get(I);dt&&(!We||We.has(dt))&&!ke.has(xe)&&ke.set(xe,dt)}if(!ee.some(xe=>ke.has(
xe)))continue;let Qe=ht.default.relative(ht.default.dirname(re.fileName),Te).split(ht.default.sep).join("/").replace(/\.ts$/,""),xt=Qe.startsWith("../")?Qe:"./"+
Qe,Ot=(_.text.endsWith(".js")?[xt+".js",xt]:[xt,xt+".js"]).find(xe=>{let I=Z(xe,re,_);return I!==void 0&&s(I)===Me});Ot&&(Me!==J?ve.set(Ot,ke):ee.every(xe=>ke.has(
xe))&&(St=Ot))}let Fe=[...ve].find(([,Te])=>ee.every(Be=>Te.has(Be))),Pe=ee.map(Te=>[...ve].find(([,Be])=>Be.has(Te)));if(Fe){let[Te,Be]=Fe,Me=ee.map(We=>Be.get(
We)===We?We:`${Be.get(We)} as ${We}`);Ee=ee.every(We=>Be.get(We)===We)?`Import the same names from '${Te}' instead.`:`Use the public exports { ${Me.join(", ")} \
} from '${Te}'. Keep your local aliases.`}else Pe.every(Te=>Te!==void 0)?Ee="Split the import by feature: "+Pe.map(([Te,Be],Me)=>`${Be.get(ee[Me])} from '${Te}'`).
join(", ")+".":St&&(Ee=`Use '${St}' only if the app resolves all specialist dependencies. Otherwise request a feature entry.`)}v(re,_,`Import resolves to intern\
al generated file ${E(pe)}.`,Ee)}function le(_){if(ge.default.isImportDeclaration(_)&&ge.default.isStringLiteralLike(_.moduleSpecifier)){let ee=_.importClause?.
namedBindings,me=ee&&ge.default.isNamedImports(ee)&&!_.importClause?.name?ee.elements:void 0,he=_.importClause?.isTypeOnly||!!me?.length&&me.every(pe=>pe.isTypeOnly);
de(_.moduleSpecifier,me?.map(pe=>(pe.propertyName??pe.name).text),he)}if(ge.default.isExportDeclaration(_)&&_.moduleSpecifier&&ge.default.isStringLiteralLike(_.
moduleSpecifier)){let ee=_.exportClause,me=ee&&ge.default.isNamedExports(ee)?ee.elements:void 0,he=_.isTypeOnly||!!me?.length&&me.every(pe=>pe.isTypeOnly);de(_.
moduleSpecifier,me?.map(pe=>(pe.propertyName??pe.name).text),he)}if(ge.default.isImportTypeNode(_)&&ge.default.isLiteralTypeNode(_.argument)&&ge.default.isStringLiteralLike(
_.argument.literal)){let ee=_.qualifier;for(;ee&&ge.default.isQualifiedName(ee);)ee=ee.left;de(_.argument.literal,ee?[ee.text]:[],!0)}ge.default.isCallExpression(
_)&&_.expression.kind===ge.default.SyntaxKind.ImportKeyword&&_.arguments[0]&&ge.default.isStringLiteralLike(_.arguments[0])&&de(_.arguments[0]),ge.default.isImportEqualsDeclaration(
_)&&ge.default.isExternalModuleReference(_.moduleReference)&&_.moduleReference.expression&&ge.default.isStringLiteralLike(_.moduleReference.expression)&&de(_.moduleReference.
expression,[],_.isTypeOnly),ge.default.forEachChild(_,le)}le(re)}}var ie=Ve(tn(),1);function Ao(f,i,u){if(!u||!ie.default.isForStatement(f)||i.statements.at(-2)!==f||!ie.default.isThrowStatement(i.statements.at(-1)))return;let r=X=>{
for(;ie.default.isParenthesizedExpression(X)||ie.default.isAsExpression(X)||ie.default.isTypeAssertionExpression(X)||ie.default.isNonNullExpression(X)||ie.default.
isSatisfiesExpression(X);)X=X.expression;return X},l=(X,ue)=>u.getSymbolAtLocation(X)===u.getSymbolAtLocation(ue)&&!!u.getSymbolAtLocation(X),d=f.initializer,m=f.
condition,s=f.incrementor;if(!d||!ie.default.isVariableDeclarationList(d)||!(d.flags&ie.default.NodeFlags.Let)||d.declarations.length!==1)return;let g=d.declarations[0];
if(!ie.default.isIdentifier(g.name)||!g.initializer||!ie.default.isNumericLiteral(g.initializer)||Number(g.initializer.text)!==0||!m||!ie.default.isBinaryExpression(
m)||m.operatorToken.kind!==ie.default.SyntaxKind.LessThanToken||!ie.default.isIdentifier(m.left)||!l(m.left,g.name))return;let E=r(m.right);if(!ie.default.isPropertyAccessExpression(
E)||E.name.text!=="length"||!ie.default.isIdentifier(E.expression)||!s||!(ie.default.isPostfixUnaryExpression(s)||ie.default.isPrefixUnaryExpression(s))||s.operator!==
ie.default.SyntaxKind.PlusPlusToken||!ie.default.isIdentifier(s.operand)||!l(s.operand,g.name)||!ie.default.isBlock(f.statement)||f.statement.statements.length!==
2)return;let[b,v]=f.statement.statements;if(!b||!ie.default.isVariableStatement(b)||!(b.declarationList.flags&ie.default.NodeFlags.Const)||b.declarationList.declarations.
length!==1)return;let L=b.declarationList.declarations[0];if(!ie.default.isIdentifier(L.name)||!L.initializer)return;let R=r(L.initializer);if(!ie.default.isElementAccessExpression(
R)||!ie.default.isIdentifier(R.expression)||!l(R.expression,E.expression)||!ie.default.isIdentifier(R.argumentExpression)||!l(R.argumentExpression,g.name)||!v||
!ie.default.isIfStatement(v)||v.elseStatement)return;let J=r(v.expression);if(!ie.default.isBinaryExpression(J)||J.operatorToken.kind!==ie.default.SyntaxKind.EqualsEqualsEqualsToken||
!ie.default.isIdentifier(J.left)||!ie.default.isIdentifier(J.right))return;let z=l(J.left,L.name)?J.right:l(J.right,L.name)?J.left:void 0;if(!z||l(z,L.name)||l(
z,g.name))return;let $=u.getSymbolAtLocation(z)?.valueDeclaration;if(!$||!(ie.default.isParameter($)||ie.default.isVariableDeclaration($)))return;let Z=v.thenStatement;
if(ie.default.isBlock(Z)){if(Z.statements.length!==1)return;Z=Z.statements[0]}if(!ie.default.isReturnStatement(Z)||!Z.expression)return;let se=r(Z.expression);if(!(!ie.default.
isIdentifier(se)||!l(se,L.name)))return{collection:E.expression,input:z}}var Ae=require("./application.cjs");var Lo={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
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
eAreNoAvailableSteps":{},"uiFoundation.yearPicker.formattedYear":{year:["number"]}};var Ln=require("./i18n.cjs");function ds(f){function i(r,l,d){return r instanceof te.TmplAstElement&&r.name===l&&!r.inputs.length&&!r.outputs.length&&!r.references.
length&&r.attributes.length===Object.keys(d).length&&Object.entries(d).every(([m,s])=>r.attributes.some(g=>g.name===m&&g.value===s))}if(!i(f,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||f.children.length!==
1)return!1;let u=f.children[0];return i(u,":svg:path",{d:"m6 9 6 6 6-6"})&&!u.children.length}var Vt=new Set(["node_modules",".git",".agents","dist","build","co\
verage","artifacts"]),ps=new Set([".ts",".html",".css",".scss"]),we=Symbol("unknown"),Q=(f,i)=>i===f||!W.default.relative(f,i).startsWith(".."+W.default.sep)&&W.default.
relative(f,i)!==".."&&!W.default.isAbsolute(W.default.relative(f,i)),Rt=(f,i)=>W.default.relative(f,i).split(W.default.sep).join("/");function $e(f,i,u,r,l,d){let m=f.
text.slice(0,Math.max(0,f.offset)),s=m.split(`
`).length,g=m.length-m.lastIndexOf(`
`);return{file:f.file,line:s,column:g,rule:i,severity:u,message:r,suggestion:l,source:d??f.text.slice(f.offset).split(`
`)[0]??""}}var vt=new WeakSet,Ro=new WeakMap,ai=new WeakMap;function Mo(f){if(!f.dynamic&&f.values.length===1)return f.values[0];let i=f.dynamic?[...f.values,we]:
f.values;return i.length?(vt.add(i),Ro.set(i,f),i):we}function oi(f){return f===we?{values:[],dynamic:!0}:Array.isArray(f)&&vt.has(f)?Ro.get(f)??{values:Le(f).filter(
i=>i!==we),dynamic:f.includes(we)}:{values:[f],dynamic:!1}}function nt(f){return f===we?!0:Array.isArray(f)&&vt.has(f)?f.some(nt):!!f}var He=f=>({values:f.flatMap(
i=>i.values),dynamic:f.some(i=>i.dynamic),fragments:f.some(i=>i.fragments),completeValues:f.flatMap(Ye)});function Le(f){return f.flatMap(i=>Array.isArray(i)&&vt.
has(i)?Le(i):[i])}function Ye(f){return Le(f.fragments?f.completeValues??[]:f.values)}function kn(f,i,u){let r=Le(f.values).filter(g=>g!==we),l=g=>u==="&&"?!!g:
u==="||"?!g:g==null,d=r.filter(g=>!l(g)),m=f.dynamic||r.some(l),s=He([{...f,values:d,completeValues:Ye(f).filter(g=>!l(g))},...m?[i()]:[]]);return{...s,dynamic:f.
dynamic||s.dynamic}}function Oo(f,i,u){let r=Le(f.values).filter(d=>d!==we);return He([...f.dynamic||r.some(d=>!!d)?[i()]:[],...f.dynamic||r.some(d=>!d)?[u()]:[]])}
function it(f){return f==null||["string","number","boolean"].includes(typeof f)}function ri(f,i){let u=[],r=!1;for(let m of Le(f.values))for(let s of Le(i.values)){
if(!it(m)||!it(s)){r=!0;continue}let g=typeof m=="string"||typeof s=="string"?String(m)+String(s):Number(m)+Number(s);typeof g=="number"&&!Number.isFinite(g)?r=
!0:u.push(g)}let l=f.dynamic||i.dynamic||r||!u.length||u.length>128,d=[];for(let m of Ye(f))for(let s of Ye(i))if(it(m)&&it(s)){let g=typeof m=="string"||typeof s==
"string"?String(m)+String(s):Number(m)+Number(s);(typeof g!="number"||Number.isFinite(g))&&d.push(g)}return l&&u.push(...f.values,...i.values),{values:u.slice(0,
128),dynamic:l,fragments:l,completeValues:d.slice(0,128)}}function Po(f){return e.default.isBinaryExpression(f)&&f.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&
f.operatorToken.kind<=e.default.SyntaxKind.LastAssignment}function fs(f){return(e.default.isPrefixUnaryExpression(f)||e.default.isPostfixUnaryExpression(f))&&(f.
operator===e.default.SyntaxKind.PlusPlusToken||f.operator===e.default.SyntaxKind.MinusMinusToken)}function ce(f){if(f&&(e.default.isIdentifier(f)||e.default.isStringLiteralLike(
f)||e.default.isNumericLiteral(f)))return f.text}function qe(f,i,u=new Set){if(u.has(f))return;if(u=new Set(u).add(f),e.default.isStringLiteralLike(f)||e.default.
isNumericLiteral(f))return f.text;if(e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f)||e.default.isNonNullExpression(f)||e.default.isSatisfiesExpression(
f))return qe(f.expression,i,u);if(e.default.isBinaryExpression(f)&&f.operatorToken.kind===e.default.SyntaxKind.PlusToken){let d=qe(f.left,i,u),m=qe(f.right,i,u);
return d!==void 0&&m!==void 0?d+m:void 0}let r=i?.getSymbolAtLocation(f);r&&r.flags&e.default.SymbolFlags.Alias&&(r=i?.getAliasedSymbol(r));let l=r?.valueDeclaration;
return l&&e.default.isVariableDeclaration(l)&&e.default.isVariableDeclarationList(l.parent)&&l.parent.flags&e.default.NodeFlags.Const&&l.initializer?qe(l.initializer,
i,u):void 0}function fe(f,i){if(e.default.isPropertyAccessExpression(f))return{receiver:f.expression,name:f.name.text};if(e.default.isElementAccessExpression(f))
return{receiver:f.expression,name:f.argumentExpression?qe(f.argumentExpression,i):void 0}}function bt(f){return e.default.canHaveDecorators(f)?e.default.getDecorators(
f)??[]:[]}function jo(f,i){for(let u of i.statements){if(!e.default.isImportDeclaration(u)||!e.default.isStringLiteral(u.moduleSpecifier))continue;let r=u.importClause?.
namedBindings;if(r&&e.default.isNamedImports(r)&&e.default.isIdentifier(f)){let l=r.elements.find(d=>d.name.text===f.text);if(l)return{module:u.moduleSpecifier.
text,export:l.propertyName?.text??l.name.text}}if(r&&e.default.isNamespaceImport(r)&&e.default.isPropertyAccessExpression(f)&&e.default.isIdentifier(f.expression)&&
r.name.text===f.expression.text)return{module:u.moduleSpecifier.text,export:f.name.text}}}function je(f,i,u){let r=jo(f,i),l=r?.module==="@angular/core"?r.export:
void 0;if(l&&u){let d=e.default.isPropertyAccessExpression(f)?f.expression:f;u.getSymbolAtLocation(d)?.declarations?.some(s=>e.default.isImportSpecifier(s)||e.default.
isNamespaceImport(s)||e.default.isImportClause(s))||(l=void 0)}if(!l&&u){let d=u.getSymbolAtLocation(e.default.isPropertyAccessExpression(f)?f.name:f),m=new Set;
for(;d&&!m.has(d)&&m.size<32;){if(m.add(d),d.declarations?.some(s=>s.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){l=
d.name;break}for(let s of d.declarations??[]){let g=e.default.isImportSpecifier(s)?s.parent.parent.parent:e.default.isExportSpecifier(s)?s.parent.parent:void 0;
g&&(e.default.isImportDeclaration(g)||e.default.isExportDeclaration(g))&&g.moduleSpecifier&&e.default.isStringLiteral(g.moduleSpecifier)&&g.moduleSpecifier.text===
"@angular/core"&&(e.default.isImportSpecifier(s)||e.default.isExportSpecifier(s))&&(l=s.propertyName?.text??s.name.text)}if(l||!(d.flags&e.default.SymbolFlags.Alias))
break;d=u.getImmediateAliasedSymbol(d)}}return l}function Bo(f,i,u){let r=je(f,i,u);if(r==="Component")return"component";if(r==="Directive")return"directive"}var Do=new WeakMap,
No=new Map([[te.ASTWithSource,"ASTWithSource"],[te.LiteralPrimitive,"LiteralPrimitive"],[te.LiteralArray,"LiteralArray"],[te.LiteralMap,"LiteralMap"],[te.Conditional,
"Conditional"],[te.Binary,"Binary"],[te.PropertyRead,"PropertyRead"],[te.Call,"Call"],[te.Interpolation,"Interpolation"],[te.PrefixNot,"PrefixNot"]]);function Mt(f){
let i=Do.get(f);if(i)return i;i=[];function u(r){e.default.isClassDeclaration(r)&&i.push(r),e.default.forEachChild(r,u)}return u(f),Do.set(f,i),i}function rt(f,i){
for(let u of bt(f)){if(!e.default.isCallExpression(u.expression))continue;let r=Bo(u.expression.expression,f.getSourceFile(),i);if(r&&u.expression.arguments[0])
return{kind:r,expression:u.expression.arguments[0]}}}var An=class f{constructor(i,u=[],r=new Map,l=new Map,d=[],m=new Map){this.checker=i;this.libraries=u;this.
bindings=r;this.ranges=l;this.sources=d;this.builtinIntegrity=m}checker;libraries;bindings;ranges;sources;builtinIntegrity;referenceCache=new WeakMap;referenceState={
indexed:new Set,bySymbol:new Map};computedOwnerEscapeCache=new WeakMap;ownerExposure={indexed:!1,owners:new Set};methodReplacementState={indexed:!1,writes:[],byMethod:new WeakMap};symbol(i){
return e.default.isIdentifier(i)&&e.default.isShorthandPropertyAssignment(i.parent)&&i.parent.name===i?this.checker?.getShorthandAssignmentValueSymbol(i.parent):
this.checker?.getSymbolAtLocation(e.default.isPropertyAccessExpression(i)?i.name:i)}computedValue(i,u=new Set){if(!i||!e.default.isCallExpression(i)||je(i.expression,
i.getSourceFile(),this.checker)!=="computed")return{values:[],dynamic:!0};let r=i.arguments[0];return!r||!e.default.isArrowFunction(r)||r.parameters.length?{values:[],
dynamic:!0}:e.default.isBlock(r.body)?this.blockValue(r.body,u):this.evaluate(r.body,u)}fork(){let i=new f(this.checker,this.libraries,new Map(this.bindings),new Map(
[...this.ranges].map(([u,r])=>[u,{...r}])),this.sources,this.builtinIntegrity);return i.referenceCache=this.referenceCache,i.referenceState=this.referenceState,
i.computedOwnerEscapeCache=this.computedOwnerEscapeCache,i.ownerExposure=this.ownerExposure,i.methodReplacementState=this.methodReplacementState,i}unwrapped(i){
for(;e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(i)||e.default.isSatisfiesExpression(
i);)i=i.expression;return i}standard(i,u){let r=this.symbol(i);return r?.name===u&&!!r.declarations?.some(l=>this.libraries.some(d=>Q(d,l.getSourceFile().fileName)))}ownInstanceFieldWrite(i){
if(!e.default.isPropertyAccessExpression(i)||i.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;let u=i;for(;u.parent&&!e.default.isClassDeclaration(
u.parent);)if(u=u.parent,e.default.isFunctionExpression(u)||e.default.isFunctionDeclaration(u))return!1;let r=u.parent;return!!r&&e.default.isClassDeclaration(r)&&
!r.heritageClauses?.length&&r.members.some(l=>e.default.isPropertyDeclaration(l)&&ce(l.name)===i.name.text)}unknownIntrinsicMember(i,u){if(!e.default.isElementAccessExpression(
i)||qe(i.argumentExpression,this.checker)!==void 0)return!1;let r=this.unwrapped(i.expression),l=8;for(;e.default.isIdentifier(r)&&l-- >0;){let g=this.symbol(r)?.
valueDeclaration;if(!g||!e.default.isVariableDeclaration(g)||!g.initializer)break;r=this.unwrapped(g.initializer)}let d=this.checker?.getTypeAtLocation(r);if(u===
"Array"?e.default.isArrayLiteralExpression(r)||!!d&&!!this.checker?.isArrayType(d):e.default.isRegularExpressionLiteral(r)||d?.getSymbol()?.name==="RegExp")return!0;
let s=i;for(;(e.default.isParenthesizedExpression(s.parent)||e.default.isAsExpression(s.parent)||e.default.isNonNullExpression(s.parent))&&s.parent.expression===
s;)s=s.parent;return!!d&&!!(d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&e.default.isCallExpression(s.parent)&&s.parent.arguments.includes(s)&&
!!fe(s.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(fe(s.parent.expression,this.checker).name??"")}builtinIntact(i){
let u=this.builtinIntegrity.get(i);if(u!==void 0)return u;let r=!0,l=d=>{if(!r||e.default.isTypeNode(d))return;e.default.isIdentifier(d)&&["Function","eval"].includes(
d.text)&&this.standard(d,d.text)&&(r=!1);let m=fe(d,this.checker);if(m?.name&&["constructor","eval","Function"].includes(m.name)&&(r=!1),e.default.isCallExpression(
d)){let s=fe(d.expression,this.checker);if(s?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(s.name)&&d.arguments[0]){let g=d.arguments[0],
E=8;for(;e.default.isIdentifier(g)&&E-- >0;){let b=this.symbol(g)?.valueDeclaration;if(!b||!e.default.isVariableDeclaration(b)||!b.initializer)break;g=this.unwrapped(
b.initializer)}this.unknownIntrinsicMember(g,i==="Array"?"Array":"RegExp")&&(r=!1)}}if(i==="Array"){let s=fe(d,this.checker),g=s?.name;if(g&&["includes","map","\
filter","some","every","find"].includes(g)&&this.written(this.accessUse(d))&&!this.ownInstanceFieldWrite(d)&&(r=!1),this.unknownIntrinsicMember(d,"Array")&&(r=!1),
g&&["constructor","__proto__","prototype"].includes(g)&&!(g==="prototype"&&s&&this.standard(s.receiver,"Object"))&&(r=!1),s&&this.standard(s.receiver,"Object")&&
(g===void 0||["getPrototypeOf","setPrototypeOf"].includes(g))&&(r=!1),g&&["getPrototypeOf","setPrototypeOf"].includes(g)&&(r=!1),e.default.isIdentifier(d)&&d.text===
"Object"&&this.standard(d,"Object")&&this.accessUse(d)===d&&(r=!1),e.default.isBindingElement(d)){let E=d.propertyName?e.default.isComputedPropertyName(d.propertyName)?
qe(d.propertyName.expression,this.checker):ce(d.propertyName):ce(d.name);(E===void 0?d.propertyName&&e.default.isComputedPropertyName(d.propertyName):["construc\
tor","prototype","__proto__"].includes(E))&&(r=!1)}if(e.default.isIdentifier(d)&&d.text==="Reflect"&&this.standard(d,"Reflect")&&(r=!1),e.default.isCallExpression(
d)){let E=fe(d.expression,this.checker);if(E?.name==="defineProperty"&&this.standard(E.receiver,"Object")&&d.arguments[1]){let b=qe(d.arguments[1],this.checker);
(b===void 0||["includes","map","filter","some","every","find"].includes(b))&&(r=!1)}}}if(e.default.isIdentifier(d)&&d.text===i&&this.standard(d,i)){let s=this.accessUse(
d),g=!!this.checker&&!!(this.checker.getTypeAtLocation(s).flags&(e.default.TypeFlags.NumberLike|e.default.TypeFlags.StringLike|e.default.TypeFlags.BooleanLike)),
E=e.default.isCallExpression(s.parent)&&s.parent.expression===s||e.default.isNewExpression(s.parent)&&s.parent.expression===s,b=e.default.isPropertyAccessExpression(
s)&&s.expression===d&&!!this.checker?.getTypeAtLocation(s).getCallSignatures().length,v=s.parent,L=i==="Number"&&s===d&&e.default.isCallExpression(v)&&v.arguments.
includes(s)&&e.default.isPropertyAccessExpression(v.expression)&&["map","filter","some","every","find"].includes(v.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(v.expression.expression))&&!!this.symbol(v.expression)?.declarations?.some(R=>this.libraries.some(J=>Q(J,R.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(s)||!g&&!E&&!b&&!L)&&(r=!1)}e.default.forEachChild(d,l)};for(let d of this.sources)l(d);return this.builtinIntegrity.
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
min(L.max??1/0,m)),this.ranges.set(v,L),L.integer&&Number.isSafeInteger(L.min)&&Number.isSafeInteger(L.max)&&L.max-L.min<128){let R=Array.from({length:Math.max(
0,L.max-L.min+1)},(z,$)=>L.min+$),J=this.bindings.get(v);this.bindings.set(v,{values:J&&!J.dynamic?J.values.filter(z=>R.includes(z)):R,dynamic:!1})}}}if(!u||!e.default.
isCallExpression(i))return;let g,E;if(e.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Array")&&i.arguments.
length===1){let b=this.evaluate(i.expression.expression,r);!b.dynamic&&b.values.every(v=>Array.isArray(v)&&!vt.has(v)&&v.every(L=>typeof L=="string"||typeof L==
"number"))&&(g=i.arguments[0],E={values:b.values.flatMap(v=>v),dynamic:!1})}else if(this.hasOwnCall(i)){let b=this.evaluate(i.arguments[0],r),v=this.unwrapped(i.
arguments[1]),L=e.default.isIdentifier(v)?this.symbol(v)?.valueDeclaration:void 0,R=this.evaluate(v,r);(L&&this.ranges.get(L)?.string||!R.dynamic&&R.values.length>
0&&R.values.every(z=>typeof z=="string"))&&!b.dynamic&&b.values.every(z=>!!z&&typeof z=="object"&&!Array.isArray(z))&&(g=i.arguments[1],E={values:b.values.flatMap(
z=>Object.keys(z)),dynamic:!1})}if(g&&E){g=this.unwrapped(g);let b=e.default.isIdentifier(g)?this.symbol(g)?.valueDeclaration:void 0;if(b&&(e.default.isParameter(
b)||e.default.isVariableDeclaration(b))&&!this.references(b).some(v=>this.written(this.accessUse(v)))){let v=this.bindings.get(b);this.bindings.set(b,v&&!v.dynamic?
{values:v.values.filter(L=>E.values.includes(L)),dynamic:!1}:E)}}}blockValue(i,u){let r=[],l=256,d=(s,g)=>{let E=g;for(let b of s){let v=[];for(let L of E){if(--l<
0){r.push({values:[],dynamic:!0});continue}let R=L.evaluator,J=Ao(b,i,this.checker);if(J){let z=R.evaluate(J.collection,u),$=z.values.filter(oe=>Array.isArray(oe)&&
!vt.has(oe)),Z=$.flat().filter(it),se=!z.dynamic&&$.length===z.values.length&&$.length>0&&$.every(oe=>oe.length<=32&&oe.every(it)),X=R.evaluate(J.input,u),ue=X.
dynamic?Z:Z.filter(oe=>Le(X.values).some(re=>oe===re));r.push({values:ue,dynamic:!se||L.uncertain}),v.push({...L,uncertain:L.uncertain||!se});continue}if(e.default.
isReturnStatement(b)){let z=b.expression?R.evaluate(b.expression,u):{values:[void 0],dynamic:!1};r.push({...z,dynamic:z.dynamic||L.uncertain})}else if(!e.default.
isThrowStatement(b))if(e.default.isBlock(b))v.push(...d(b.statements,[L]));else if(e.default.isIfStatement(b)){let z=R.evaluate(b.expression,u),$=Le(z.values).filter(
Z=>Z!==we);for(let Z of[!0,!1]){if(!z.dynamic&&!$.some(ue=>!!ue===Z))continue;let se={evaluator:R.fork(),uncertain:L.uncertain};se.evaluator.refine(b.expression,
Z,u);let X=Z?b.thenStatement:b.elseStatement;v.push(...X?d(e.default.isBlock(X)?X.statements:[X],[se]):[se])}}else if(e.default.isVariableStatement(b)&&b.declarationList.
flags&e.default.NodeFlags.Const&&b.declarationList.declarations.every(z=>e.default.isIdentifier(z.name))){for(let z of b.declarationList.declarations)R.bindings.
set(z,R.declarationValue(z,u));v.push(L)}else{let z=$=>{e.default.isFunctionLike($)||e.default.isClassDeclaration($)||e.default.isClassExpression($)||(e.default.
isReturnStatement($)&&$.expression&&r.push({...R.evaluate($.expression,u),dynamic:!0}),e.default.forEachChild($,z))};z(b);for(let[$,Z]of R.bindings)R.bindings.set(
$,{...Z,dynamic:!0});v.push({evaluator:R,uncertain:!0})}}E=v}return E},m=d(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return m.length&&r.push({values:[
void 0],dynamic:m.some(s=>s.uncertain)}),r.length?He(r):{values:[],dynamic:!1}}argumentValue(i,u){let r=u.dynamic;for(let l of this.references(i)){let d=!1,m=l;
for(;m.parent&&m.parent!==i.parent;){if(m=m.parent,e.default.isTryStatement(m)||e.default.isFunctionLike(m)){d=!1;break}e.default.isThrowStatement(m)&&(d=!0)}if(!d&&
(this.written(this.accessUse(l))&&(r=!0),u.values.some(s=>!!s&&typeof s=="object"))){let s=l.parent;!(e.default.isPropertyAccessExpression(s)&&s.expression===l&&
["includes","join"].includes(s.name.text)&&e.default.isCallExpression(s.parent)&&s.parent.expression===s&&this.builtinIntact("Array")&&u.values.every(E=>Array.isArray(
E)&&E.every(b=>b===null||["string","number","boolean","undefined"].includes(typeof b))))&&this.objectReferenceUnsafe(l,u)&&(r=!0)}}return{...u,dynamic:r}}methodReplacementConstructor(i,u,r=new Set){
if(i=this.unwrapped(i),r.has(i)||r.size>8)return!1;r=new Set(r).add(i);let l=this.symbol(i);l&&l.flags&e.default.SymbolFlags.Alias&&(l=this.checker?.getAliasedSymbol(
l));let d=l?.valueDeclaration;return d===u?!this.references(u).some(m=>this.written(this.accessUse(m))):!!d&&e.default.isVariableDeclaration(d)&&e.default.isVariableDeclarationList(
d.parent)&&!!(d.parent.flags&e.default.NodeFlags.Const)&&!this.references(d).some(m=>this.written(m))&&!!d.initializer&&this.methodReplacementConstructor(d.initializer,
u,r)}methodReplacementReceiver(i,u,r=new Set){if(i=this.unwrapped(i),!this.checker||r.has(i)||r.size>8)return!1;if(r=new Set(r).add(i),e.default.isIdentifier(i)){
let s=this.symbol(i)?.valueDeclaration;if(s&&this.references(s).some(g=>this.written(g)))return!1;if(s&&e.default.isVariableDeclaration(s)&&e.default.isVariableDeclarationList(
s.parent)&&s.parent.flags&e.default.NodeFlags.Const&&s.initializer)return this.methodReplacementReceiver(s.initializer,u,r);if(!s||!e.default.isParameter(s))return!1}else{
if(e.default.isNewExpression(i))return e.default.isClassDeclaration(u.parent)&&this.methodReplacementConstructor(i.expression,u.parent);if(i.kind===e.default.SyntaxKind.
ThisKeyword){let s=i.parent;for(;s&&!e.default.isClassDeclaration(s)&&!e.default.isClassExpression(s);){if(e.default.isFunctionDeclaration(s)||e.default.isFunctionExpression(
s)||e.default.canHaveModifiers(s)&&e.default.getModifiers(s)?.some(g=>g.kind===e.default.SyntaxKind.StaticKeyword))return!1;s=s.parent}if(!s)return!1}else return!1}
let l=ce(u.name),d=this.checker.getTypeAtLocation(i);return!l||d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)||d.getConstructSignatures().length?
!1:this.checker.getPropertyOfType(d,l)?.valueDeclaration===u}methodReplacementCallable(i,u=new Set){if(i=this.unwrapped(i),u.has(i)||u.size>8)return;if(u=new Set(
u).add(i),e.default.isArrowFunction(i)||e.default.isFunctionExpression(i))return i;if(!e.default.isIdentifier(i))return;let r=this.symbol(i);r&&r.flags&e.default.
SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let l=r?.valueDeclaration;if(!(!l||l.getSourceFile().isDeclarationFile||this.references(l).some(d=>this.
written(d)))){if(e.default.isFunctionDeclaration(l))return l.body?l:void 0;if(e.default.isVariableDeclaration(l)&&e.default.isVariableDeclarationList(l.parent)&&
l.parent.flags&e.default.NodeFlags.Const&&l.initializer){let d=m=>{for(let s=m.parent;s;s=s.parent){if(e.default.isPropertyDeclaration(s)&&!s.modifiers?.some(g=>g.
kind===e.default.SyntaxKind.StaticKeyword))return s;if(e.default.isFunctionLike(s)){if((e.default.isArrowFunction(s)||e.default.isFunctionExpression(s))&&e.default.
isExternalModule(s.getSourceFile())&&!s.asteriskToken&&!s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)){let g=s;for(;(e.default.isParenthesizedExpression(
g.parent)||e.default.isAsExpression(g.parent)||e.default.isTypeAssertionExpression(g.parent)||e.default.isNonNullExpression(g.parent)||e.default.isSatisfiesExpression(
g.parent))&&g.parent.expression===g;)g=g.parent;let E=e.default.isCallExpression(g.parent)&&g.parent.expression===g,b=!1;if(E&&e.default.isFunctionExpression(s)&&
!s.name){let v=L=>{e.default.isIdentifier(L)&&L.text==="arguments"&&(b=!0),b||e.default.forEachChild(L,v)};v(s)}if(E&&(!e.default.isFunctionExpression(s)||!s.name&&
!b))continue}return s}if(e.default.isSourceFile(s))return s}return m.getSourceFile()};return l.getSourceFile()===i.getSourceFile()&&i.getStart()<l.getEnd()&&d(l)===
d(i)?void 0:this.methodReplacementCallable(l.initializer,u)}}}methodReplacements(i){let u=this.methodReplacementState,r=u.byMethod.get(i);if(r)return r;if(!u.indexed){
u.indexed=!0;let m=s=>{if(!e.default.isTypeNode(s)){if(e.default.isBinaryExpression(s)&&s.operatorToken.kind===e.default.SyntaxKind.EqualsToken){let g=fe(this.unwrapped(
s.left),this.checker);g&&u.writes.push({...g,value:s.right})}if(e.default.isCallExpression(s)&&s.arguments.length===2){let g=fe(this.unwrapped(s.expression),this.
checker),E=this.unwrapped(s.arguments[1]);if(g?.name==="assign"&&this.standard(this.unwrapped(g.receiver),"Object")&&this.builtinIntact("Object")&&e.default.isObjectLiteralExpression(
E)&&E.properties.every(b=>(e.default.isPropertyAssignment(b)||e.default.isShorthandPropertyAssignment(b))&&ce(b.name)!==void 0)){let b=new Map;for(let v of E.properties)
e.default.isPropertyAssignment(v)&&ce(v.name)!=="__proto__"?b.set(ce(v.name),v.initializer):e.default.isShorthandPropertyAssignment(v)&&b.set(v.name.text,v.name);
for(let[v,L]of b)u.writes.push({receiver:s.arguments[0],name:v,value:L})}}e.default.forEachChild(s,m)}};for(let s of this.sources.length?this.sources:[i.getSourceFile()])
m(s)}let l=[],d=ce(i.name);for(let m of u.writes){if(!d||m.name!==d||!this.methodReplacementReceiver(m.receiver,i))continue;let s=this.methodReplacementCallable(
m.value);!s?.body||s.asteriskToken||s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||s.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||
g.initializer)||l.push(s)}return u.byMethod.set(i,l),l}methodValue(i,u,r=new Set){if(!i.body||r.has(i)||r.size>40||!e.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(E=>E.kind===e.default.SyntaxKind.ProtectedKeyword||E.kind===e.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(E=>E.kind===e.default.SyntaxKind.AsyncKeyword||
E.kind===e.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(E=>!e.default.isIdentifier(E.name)||E.dotDotDotToken||E.initializer))return{values:[],
dynamic:!0};let l=this.methodReplacements(i),d=l.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(E=>this.written(this.accessUse(E))),m=this.
fork();for(let[E,b]of this.runtimeParameters(i).entries())m.bindings.set(b,this.argumentValue(b,u[E]??{values:[],dynamic:!0}));let s=new Set(r).add(i),g=He([m.blockValue(
i.body,s),...l.map(E=>{if(!E.body)return{values:[],dynamic:!0};let b=this.fork();for(let[L,R]of this.runtimeParameters(E).entries())b.bindings.set(R,this.argumentValue(
R,u[L]??{values:[],dynamic:!0}));let v=new Set(s).add(E);return e.default.isBlock(E.body)?b.blockValue(E.body,v):b.evaluate(E.body,v)})]);return d?{...g,dynamic:!0,
classDomain:void 0}:g}runtimeParameters(i){return i.parameters.filter(u=>!e.default.isIdentifier(u.name)||u.name.text!=="this")}functionValue(i,u){let r=this.symbol(
i.expression);r&&r.flags&e.default.SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let l=r?.valueDeclaration;if(l&&e.default.isMethodDeclaration(l))return this.
methodValue(l,i.arguments.map(g=>this.evaluate(g,u)),u);let d=l&&e.default.isFunctionDeclaration(l)?l:l&&e.default.isVariableDeclaration(l)&&e.default.isVariableDeclarationList(
l.parent)&&l.parent.flags&e.default.NodeFlags.Const&&l.initializer&&e.default.isArrowFunction(l.initializer)?l.initializer:void 0;if(!d?.body||d.getSourceFile().
isDeclarationFile||!l||u.has(d)||u.size>40||d.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||e.default.isFunctionDeclaration(d)&&d.asteriskToken||
d.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||g.initializer)||this.references(l).some(g=>this.written(this.accessUse(g))))return;let m=this.
fork();for(let[g,E]of this.runtimeParameters(d).entries()){let b=this.evaluate(i.arguments[g],u);m.bindings.set(E,this.argumentValue(E,b))}let s=new Set(u).add(
d);return e.default.isBlock(d.body)?m.blockValue(d.body,s):m.evaluate(d.body,s)}exported(i){if(!e.default.isVariableDeclaration(i)||!e.default.isVariableDeclarationList(
i.parent)||!e.default.isVariableStatement(i.parent.parent))return!1;let u=i.parent.parent,r=u.parent;if(!e.default.isSourceFile(r))return!1;if(u.modifiers?.some(
m=>m.kind===e.default.SyntaxKind.ExportKeyword))return!0;let l=i.name,d=l&&this.checker?.getSymbolAtLocation(l);return!!d&&r.statements.some(m=>e.default.isExportDeclaration(
m)&&m.exportClause&&e.default.isNamedExports(m.exportClause)&&m.exportClause.elements.some(s=>this.checker?.getExportSpecifierLocalTargetSymbol(s)===d))}inputOwned(i){
if(bt(i).some(s=>je(e.default.isCallExpression(s.expression)?s.expression.expression:s.expression,i.getSourceFile(),this.checker)==="Input"))return!0;if(!e.default.
isClassDeclaration(i.parent))return!1;let u=rt(i.parent,this.checker),r=u&&Xe(u.expression,this)?.get("inputs");if(!r)return!1;let l=this.evaluate(r),d=ce(i.name),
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
g=>!g||typeof g!="object"||Object.values(g).some(E=>E!==null&&typeof E=="object")))return!0;l=l.flatMap(g=>Object.values(g)),d=m;continue}l=l.flatMap(g=>g&&typeof g==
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
"input"}classGuardIntact(){if(!this.builtinIntact("RegExp"))return!1;let i=!0,u=r=>{if(!i||e.default.isTypeNode(r))return;let l=fe(r,this.checker);if(e.default.
isIdentifier(r)&&["Function","eval"].includes(r.text)&&this.standard(r,r.text)&&(i=!1),l?.name&&["getPrototypeOf","setPrototypeOf"].includes(l.name)&&(i=!1),this.
unknownIntrinsicMember(r,"RegExp")&&(i=!1),l?.name&&["constructor","__proto__","prototype"].includes(l.name)&&!(l.name==="prototype"&&this.standard(l.receiver,"\
Object"))&&(i=!1),l&&this.standard(l.receiver,"Object")&&(l.name===void 0||["getPrototypeOf","setPrototypeOf"].includes(l.name))&&(i=!1),e.default.isIdentifier(
r)&&r.text==="Object"&&this.standard(r,"Object")&&this.accessUse(r)===r&&(i=!1),e.default.isBindingElement(r)){let d=r.propertyName?e.default.isComputedPropertyName(
r.propertyName)?qe(r.propertyName.expression,this.checker):ce(r.propertyName):ce(r.name);(d===void 0?r.propertyName&&e.default.isComputedPropertyName(r.propertyName):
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
forEachChild(b,g)},E=b=>{if(e.default.isTypeNode(b)){g(b);return}if((e.default.isIdentifier(b)&&!(e.default.isPropertyAccessExpression(b.parent)&&b.parent.name===
b)||e.default.isPropertyAccessExpression(b))&&!e.default.isImportSpecifier(b.parent)&&!e.default.isImportClause(b.parent)&&!e.default.isExportSpecifier(b.parent)&&
!e.default.isExportAssignment(b.parent)){let v=this.symbol(b);v&&v.flags&e.default.SymbolFlags.Alias&&(v=this.checker?.getAliasedSymbol(v));let L=v?.valueDeclaration;
L&&e.default.isClassDeclaration(L)&&b!==L.name&&d(v)}e.default.isNewExpression(b)&&(d(this.symbol(this.unwrapped(b.expression))),s(this.checker?.getTypeAtLocation(
b))),(e.default.isAsExpression(b)||e.default.isTypeAssertionExpression(b))&&(s(this.checker?.getTypeAtLocation(b.expression)),s(this.checker?.getTypeAtLocation(
b))),(e.default.isParameter(b)||e.default.isPropertyDeclaration(b)||e.default.isVariableDeclaration(b)||e.default.isPropertyAccessExpression(b)||e.default.isElementAccessExpression(
b)||e.default.isCallExpression(b))&&s(this.checker?.getTypeAtLocation(b)),e.default.isClassDeclaration(b)&&b.heritageClauses?.some(v=>v.token===e.default.SyntaxKind.
ExtendsKeyword)&&s(this.checker?.getTypeAtLocation(b)),e.default.forEachChild(b,E)};for(let b of this.sources)E(b)}if(this.ownerExposure.owners.has(i))return!0;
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
g)),g){let E=this.referenceState.bySymbol.get(g)??[];E.push(s),this.referenceState.bySymbol.set(g,E)}}e.default.forEachChild(s,d)}};for(let s of this.sources.length?
this.sources:[i.getSourceFile()])this.referenceState.indexed.has(s)||(this.referenceState.indexed.add(s),d(s));let m=(l?this.referenceState.bySymbol.get(l)??[]:
[]).filter(s=>s!==r);return this.referenceCache.set(i,m),m}declarationValue(i,u=new Set){let r=this.evaluate(i.initializer,u),l=e.default.isVariableDeclaration(
i)?!(e.default.isVariableDeclarationList(i.parent)&&i.parent.flags&e.default.NodeFlags.Const):e.default.isPropertyDeclaration(i)?!i.modifiers?.some(m=>m.kind===
e.default.SyntaxKind.ReadonlyKeyword)||this.inputOwned(i):!1;e.default.isPropertyDeclaration(i)&&e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(
i.parent)&&(l=!0);let d=[];for(let m of this.references(i)){let s=m.parent;if(this.written(this.accessUse(m))&&(l=!0),e.default.isBinaryExpression(s)&&s.left===
m&&s.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&s.operatorToken.kind<=e.default.SyntaxKind.LastAssignment?(l=!0,s.operatorToken.kind===e.default.
SyntaxKind.EqualsToken&&d.push(this.evaluate(s.right,u))):(e.default.isPostfixUnaryExpression(s)||e.default.isPrefixUnaryExpression(s)&&[e.default.SyntaxKind.PlusPlusToken,
e.default.SyntaxKind.MinusMinusToken].includes(s.operator))&&(l=!0),r.values.some(g=>!!g&&typeof g=="object")){(this.exported(i)||e.default.isPropertyDeclaration(
i)&&!i.modifiers?.some(L=>L.kind===e.default.SyntaxKind.PrivateKeyword))&&(l=!0);let g=e.default.isShorthandPropertyAssignment(s)||e.default.isPropertyAssignment(
s)?s.parent:void 0,E=g&&e.default.isObjectLiteralExpression(g)&&e.default.isCallExpression(g.parent)&&Bo(g.parent.expression,g.getSourceFile(),this.checker),b=e.default.
isCallExpression(s)&&this.hasOwnCall(s)&&s.arguments[0]===m,v=e.default.isSpreadAssignment(s)&&r.values.every(L=>!!L&&typeof L=="object"&&!Array.isArray(L)&&Object.
values(L).every(R=>R===null||typeof R!="object"));!E&&!v&&!b&&this.objectReferenceUnsafe(m,r)&&(l=!0)}}return{...He([r,...d]),dynamic:l||r.dynamic||d.some(m=>m.
dynamic)}}parameterValues(i,u){let r=i.parent,l=e.default.isArrowFunction(r)&&e.default.isVariableDeclaration(r.parent)&&e.default.isVariableDeclarationList(r.parent.
parent)&&r.parent.parent.flags&e.default.NodeFlags.Const?r.parent:e.default.isMethodDeclaration(r)&&r.modifiers?.some(b=>b.kind===e.default.SyntaxKind.PrivateKeyword)?
r:void 0;if(!l||this.exported(l)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let d=this.references(l),m=r.parameters.indexOf(i);if(!d.length)return{
values:[],dynamic:!0};let s=d.map(b=>e.default.isCallExpression(b.parent)&&b.parent.expression===b&&b.parent.arguments[m]?this.evaluate(b.parent.arguments[m],u):
{values:[],dynamic:!0}),g=He(s),E=this.references(i).some(b=>this.written(this.accessUse(b))||g.values.some(v=>!!v&&typeof v=="object")&&this.objectReferenceUnsafe(
b,g));return{...g,dynamic:g.dynamic||E}}mapKeys(i,u){let r=this.symbol(i)?.valueDeclaration;if(!r||!(e.default.isVariableDeclaration(r)||e.default.isPropertyDeclaration(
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
i)||e.default.isSatisfiesExpression(i))return d(i.expression);if(e.default.isConditionalExpression(i))return Oo(d(i.condition),()=>d(i.whenTrue),()=>d(i.whenFalse));
if(e.default.isPrefixUnaryExpression(i)){let m=d(i.operand);return i.operator===e.default.SyntaxKind.ExclamationToken?{values:Le(m.values).filter(s=>s!==we).map(
s=>!s),dynamic:m.dynamic}:[e.default.SyntaxKind.PlusToken,e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.TildeToken].includes(i.operator)?{values:m.values.
filter(s=>typeof s=="number").map(s=>i.operator===e.default.SyntaxKind.MinusToken?-s:i.operator===e.default.SyntaxKind.TildeToken?~s:s),dynamic:m.dynamic||!m.values.
every(s=>typeof s=="number")}:{values:[],dynamic:!0}}if(e.default.isBinaryExpression(i)){let m=d(i.left);if(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken)
return kn(m,()=>d(i.right),"||");if(i.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken)return kn(m,()=>d(i.right),"??");if(i.operatorToken.kind===
e.default.SyntaxKind.AmpersandAmpersandToken)return kn(m,()=>d(i.right),"&&");let s=d(i.right);if([e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.AsteriskToken,
e.default.SyntaxKind.SlashToken,e.default.SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let g=[],E=!1;for(let b of Le(m.values))for(let v of Le(s.values)){
if(!it(b)||!it(v)){E=!0;continue}let L=Number(b),R=Number(v),J=i.operatorToken.kind===e.default.SyntaxKind.MinusToken?L-R:i.operatorToken.kind===e.default.SyntaxKind.
AsteriskToken?L*R:i.operatorToken.kind===e.default.SyntaxKind.SlashToken?L/R:L%R;Number.isFinite(J)?g.push(J):E=!0}return{values:g.slice(0,128),dynamic:m.dynamic||
s.dynamic||E||!g.length||g.length>128}}if(i.operatorToken.kind===e.default.SyntaxKind.PlusToken)return ri(m,s)}if(e.default.isTemplateExpression(i)){let m={values:[
i.head.text],dynamic:!1};for(let s of i.templateSpans){let g=d(s.expression),E=[],b=!1;for(let L of m.values)for(let R of Le(g.values))it(R)?E.push(`${String(L)}${String(
R)}${s.literal.text}`):b=!0;g.dynamic&&E.push(...m.values,s.literal.text);let v=[];for(let L of Ye(m))for(let R of Ye(g))it(R)&&v.push(`${String(L)}${String(R)}${s.
literal.text}`);m={values:E.slice(0,128),dynamic:m.dynamic||g.dynamic||b||E.length>128,fragments:m.dynamic||g.dynamic||b,completeValues:v.slice(0,128)}}return m}
if(e.default.isArrayLiteralExpression(i)){let m=i.elements.map(g=>e.default.isSpreadElement(g)?d(g.expression):d(g)),s=m.flatMap(g=>g.values);return ai.set(s,He(
m)),{values:[s],dynamic:m.some(g=>g.dynamic),fragments:m.some(g=>g.fragments)}}if(e.default.isObjectLiteralExpression(i)){let m={},s=!1,g=!1;for(let E of i.properties){
if(e.default.isSpreadAssignment(E)){let L=d(E.expression);s||=L.dynamic,g||=!!L.fragments;for(let R of L.values)R&&typeof R=="object"&&!Array.isArray(R)&&Object.
assign(m,R);continue}let b=ce(E.name);if(!b){s=!0;continue}let v=e.default.isPropertyAssignment(E)?d(E.initializer):e.default.isShorthandPropertyAssignment(E)?d(
E.name):{values:[],dynamic:!0};m[b]=Mo(v),s||=v.dynamic,g||=!!v.fragments}return{values:[m],dynamic:s,fragments:g}}if(e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.expression.kind===e.default.SyntaxKind.ThisKeyword&&i.arguments.length===0){let m=this.symbol(i.expression)?.valueDeclaration;if(m&&
e.default.isPropertyDeclaration(m)&&m.modifiers?.some(s=>s.kind===e.default.SyntaxKind.ReadonlyKeyword)){let s=i.parent;for(;s&&!e.default.isClassDeclaration(s);)
s=s.parent;if(s===m.parent)return this.computedMemberValue(m,u)}}if(e.default.isCallExpression(i)){let m=this.functionValue(i,u);if(m)return m}if(e.default.isElementAccessExpression(
i)){let m=d(i.expression),s=d(i.argumentExpression),g=[];for(let E of m.values)for(let b of s.values)E&&typeof E=="object"&&(typeof b=="string"||typeof b=="numb\
er")&&g.push(Object.hasOwn(E,b)?E[String(b)]:we);return{values:Le(g).filter(E=>E!==we),dynamic:m.dynamic||s.dynamic||!g.length||g.includes(we)}}if(e.default.isPropertyAccessExpression(
i)){let m=d(i.expression),s=[];for(let g of m.values)g&&typeof g=="object"&&!Array.isArray(g)&&g[i.name.text]!==void 0&&s.push(g[i.name.text]);if(s.length)return{
values:s,dynamic:m.dynamic||s.includes(we)}}if(e.default.isIdentifier(i)||e.default.isPropertyAccessExpression(i)){let m=this.symbol(i);if(m&&m.flags&e.default.
SymbolFlags.Alias)try{m=this.checker.getAliasedSymbol(m)}catch{return{values:[],dynamic:!0}}let s=m?.valueDeclaration??m?.declarations?.[0];if(s&&this.bindings.
has(s)){let g=this.bindings.get(s),E=this.references(s).flatMap(b=>e.default.isBinaryExpression(b.parent)&&b.parent.left===b&&b.parent.operatorToken.kind===e.default.
SyntaxKind.EqualsToken?[d(b.parent.right)]:[]);return E.length?{...He([g,...E]),dynamic:!0}:g}if(s&&e.default.isParameter(s))return this.parameterValues(s,u);if(s&&
e.default.isBindingElement(s)&&e.default.isArrayBindingPattern(s.parent)&&s.parent.elements[0]===s&&e.default.isVariableDeclaration(s.parent.parent)){let g=s.parent.
parent.parent;if(e.default.isVariableDeclarationList(g)&&e.default.isForOfStatement(g.parent))return this.mapKeys(g.parent.expression,u)}if(s&&e.default.isVariableDeclaration(
s)&&!s.initializer&&e.default.isVariableDeclarationList(s.parent)&&e.default.isForOfStatement(s.parent.parent)){let g=d(s.parent.parent.expression);return{values:g.
values.flatMap(E=>Array.isArray(E)?E:[]),dynamic:!(s.parent.flags&e.default.NodeFlags.Const)||g.dynamic||g.values.some(E=>!Array.isArray(E))}}if(s&&(e.default.isVariableDeclaration(
s)||e.default.isPropertyDeclaration(s)||e.default.isPropertyAssignment(s)))return this.declarationValue(s,u);if(!this.checker&&e.default.isIdentifier(i)){for(let g of i.
getSourceFile().statements)if(e.default.isVariableStatement(g)){for(let E of g.declarationList.declarations)if(e.default.isIdentifier(E.name)&&E.name.text===i.text)
return d(E.initializer)}}}return{values:[],dynamic:!0}}};function Cn(f){for(;e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f);)f=f.expression;
return f}function Xe(f,i,u=new Set){if(f=Cn(f),u.has(f)||u.size>40)return;if(u=new Set(u).add(f),!e.default.isObjectLiteralExpression(f)){let l=i.checker?.getSymbolAtLocation(
f);l?.flags&&l.flags&e.default.SymbolFlags.Alias&&(l=i.checker?.getAliasedSymbol(l));let d=l?.valueDeclaration;return d&&e.default.isVariableDeclaration(d)&&d.initializer&&
d.initializer!==f?Xe(d.initializer,i,u):void 0}let r=new Map;for(let l of f.properties)if(e.default.isPropertyAssignment(l)){let d=ce(l.name);d&&r.set(d,l.initializer)}else
e.default.isShorthandPropertyAssignment(l)&&r.set(l.name.text,l.name);return r}function Se(f){return f.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
Se({values:i,dynamic:!1}):[])}var Io=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function ms(f){let i=[],u=new An;for(let[r,l]of f){if(!r.endsWith(".ts"))continue;let d=e.default.createSourceFile(r,l,e.default.ScriptTarget.Latest,!0);for(let m of Mt(
d)){let s=rt(m);if(!s)continue;let g=Xe(s.expression,u),E=Se(u.evaluate(g?.get("selector")))[0];E&&i.push({file:r,name:m.name?.text??"(anonymous)",selector:E,kind:s.
kind})}}return i.sort((r,l)=>r.file.localeCompare(l.file)||r.name.localeCompare(l.name))}async function gs(f){let i=f.policy.checks;if(!i)return{status:"not_con\
figured",valid:!f.requireSourceChecks&&f.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let u=W.default.resolve(f.root),r=W.default.resolve(
u,f.config.output),l=new Map,d=[],m=[],s=0,g=new Set,E=t=>{let n=JSON.stringify([t.file,t.line,t.column,t.rule,t.source,t.message,t.severity]);g.has(n)||(g.add(
n),d.push(t))},b=new Map,v={policy:f.policy,emit:E,recordProperty(t,n){let a=b.get(t)??new Set;a.add(n),b.set(t,a)},checked:()=>{s++},utilities:await yo()},L=(t,n,a=0)=>({
file:Rt(u,t),text:n,offset:a}),R=(t,n,a,o="",p=0,c="error",h)=>E($e(L(t,o,p),n,c,a,c==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",h));async function J(t){if(!Q(u,t)){R(t,"source-error","Source path escapes the project root.");return}let n=W.default.
relative(u,t).split(W.default.sep),a=u;try{for(let o of n)if(a=W.default.join(a,o),(await yt.default.lstat(a)).isSymbolicLink()){R(t,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await yt.default.stat(t)).isFile()){R(t,"source-error","Expected a source file.");return}return await yt.default.
readFile(t,"utf8")}catch(o){R(t,"source-error",`Cannot read source: ${o.message}`);return}}let z=[];for(let t of i.i18n?.dictionaries??[]){let n=W.default.resolve(
u,t.file),a=await J(n);if(a!==void 0)try{z.push((0,Ln.readMessageDictionary)(a,t.complete))}catch(o){R(n,"source-error",`Cannot use message dictionary: ${o.message}`,
a)}}let $=i.i18n?(0,Ln.createMessageChecks)(i.i18n,z,{messages:new Map(Object.entries(Lo)),complete:!0}):void 0,Z=(t,n,a,o,p)=>(c,h,F,S,T,y,w=[],x={start:T,end:y})=>{
s++;let P=a.slice(x.start,x.end).trim(),k=(0,Ae.withBaselineSubject)($e(L(t,n,o(T)),c,h,F,S,P),"i18n",F,P);E(p?(0,Ae.withBaselineContext)(k,...p,...w):k)},se=[],
X=W.default.join(u,"angular.json"),ue,oe=!1;try{await yt.default.lstat(X),oe=!0}catch(t){t.code!=="ENOENT"&&R(X,"source-error",`Cannot inspect Angular workspace\
: ${t.message}`)}if(oe){let t=await J(X);if(t!==void 0)try{let n=(0,Ae.workspaceSourceRoots)(X,t);n.length===1&&(ue=n[0].styles);for(let{name:a,sourceRoot:o}of n){
let p=W.default.resolve(u,o),c=!Q(r,p)&&!W.default.relative(u,p).split(W.default.sep).some(F=>Vt.has(F));if(c&&i.source_roots.some(F=>Q(W.default.resolve(u,F),p)))
continue;let h=i.excluded_projects?.find(F=>F.name===a);if(h)se.push({name:a,source_root:o,reason:h.reason});else{let F=c&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";E($e(L(X,t),"uncovered-project","warning",`Angular proj\
ect ${a} is outside the inspected source roots: ${o}.`,`${F} For an intentional exclusion, record ${JSON.stringify(a)} with a reason in checks.excluded_projects\
.`,a))}}}catch(n){R(X,"parse-error",n.message,t)}}async function re(t){if(!Q(u,t))return R(t,"source-error","Source root escapes the project root."),0;if(Q(r,t)||
W.default.relative(u,t).split(W.default.sep).some(n=>Vt.has(n)))return 0;try{let n=await yt.default.lstat(t);if(n.isSymbolicLink())return R(t,"source-error","Sy\
mlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let p of(await yt.default.readdir(t)).sort())o+=await re(W.default.join(t,p));return o}
if(!n.isFile()||!ps.has(W.default.extname(t)))return 0;let a=await J(t);return a===void 0?0:(l.set(t,a),1)}catch(n){return R(t,"source-error",`Cannot enumerate \
source: ${n.message}`),0}}for(let t of i.source_roots){let n=W.default.resolve(u,t);await re(n)||R(n,"source-error","Configured source root contains no inspecta\
ble source files.")}let de=[],le=[];function _(t){let n=u;for(let a of W.default.relative(u,t).split(W.default.sep)){n=W.default.join(n,a);try{if(Ie.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let ee=i.local_component_roots===void 0?[u]:[];for(let t of i.local_component_roots??[]){let n=W.default.resolve(
u,t);if(!Q(u,n)||Q(r,n)||_(n)||W.default.relative(u,n).split(W.default.sep).some(a=>Vt.has(a.toLowerCase()))){R(n,"source-error","Local component root must be a\
 project source directory without symlinks.");continue}try{if(Ie.default.statSync(n).isDirectory()){ee.push(n);continue}}catch{}R(n,"source-error","Local compon\
ent root is not an accessible source directory.")}function me(t){return/\.d\.(?:ts|mts|cts)$/.test(t)||W.default.basename(t)==="package.json"}function he(t,n=!1){
let a=W.default.resolve(t);if(!n&&(me(a)||/\.(?:js|mjs|cjs)$/.test(a))){let o=[...de,...me(a)?le:[]].find(p=>Q(p,a));if(o)try{return Q(Ie.default.realpathSync(o),
Ie.default.realpathSync(a))}catch{return!0}}return!(!Q(u,a)||_(a)||!n&&Q(W.default.join(u,"node_modules"),a))}function pe(t,n=!1){let a=W.default.resolve(t);if(!he(
a,n)){R(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=Ie.default.readFileSync(
a,"utf8");return!n&&Q(u,a)&&!Q(W.default.join(u,"node_modules"),a)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(a)&&!me(a)&&St(a,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&R(a,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function ye(t,n=!1){let a=W.default.resolve(t);if(!he(a,n))return(n||Ie.default.
existsSync(a))&&R(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return Ie.default.statSync(
a).isFile()}catch{return!1}}function Ee(t,n=!1){let a=W.default.resolve(t);if(!n&&[...de,...le].some(o=>Q(o,a)))try{return[...de,...le].some(o=>Q(Ie.default.realpathSync(
o),Ie.default.realpathSync(a)))&&Ie.default.statSync(a).isDirectory()}catch{return!1}if(!Q(u,a)||_(a))return!1;try{return Ie.default.statSync(a).isDirectory()}catch{
return!1}}let ve={useCaseSensitiveFileNames:e.default.sys.useCaseSensitiveFileNames,readFile:t=>pe(t,!0),fileExists:t=>ye(t,!0),readDirectory:t=>(Ee(t,!0)||R(W.default.
resolve(t),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},ot=new Set;function St(t,n){if(ot.has(t))return;ot.
add(t);let a=e.default.createSourceFile(t,n,e.default.ScriptTarget.Latest,!0),o=c=>{(c.startsWith(".")||W.default.isAbsolute(c))&&!he(W.default.resolve(W.default.
dirname(t),c))&&R(t,"source-error",`Imported application source is outside the project or symlinked: ${c}`)};function p(c){(e.default.isImportDeclaration(c)||e.default.
isExportDeclaration(c))&&c.moduleSpecifier&&e.default.isStringLiteralLike(c.moduleSpecifier)&&o(c.moduleSpecifier.text),e.default.isImportTypeNode(c)&&e.default.
isLiteralTypeNode(c.argument)&&e.default.isStringLiteralLike(c.argument.literal)&&o(c.argument.literal.text),e.default.isCallExpression(c)&&c.expression.kind===
e.default.SyntaxKind.ImportKeyword&&c.arguments[0]&&e.default.isStringLiteralLike(c.arguments[0])&&o(c.arguments[0].text),e.default.forEachChild(c,p)}p(a);for(let c of a.
referencedFiles)o(c.fileName.startsWith(".")?c.fileName:"./"+c.fileName)}for(let[t,n]of l)t.endsWith(".ts")&&St(t,n);let Fe={target:e.default.ScriptTarget.Latest,
module:e.default.ModuleKind.ESNext,moduleResolution:e.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let t=W.default.
resolve(u,i.tsconfig),n=await J(t);if(n!==void 0){let a=e.default.parseConfigFileTextToJson(t,n);if(a.error)R(t,"parse-error",e.default.flattenDiagnosticMessageText(
a.error.messageText,`
`),n);else{let o=e.default.parseJsonConfigFileContent(a.config,ve,W.default.dirname(t));Fe=o.options;for(let p of o.errors)p.code!==18003&&R(t,"parse-error",e.default.
flattenDiagnosticMessageText(p.messageText,`
`),n)}}}let Pe=e.default.createCompilerHost(Fe),Te=t=>Pe.getCanonicalFileName(W.default.normalize(t)),Be=new Set([...l.keys()].map(Te)),Me=t=>Be.has(Te(t)),We=e.default.
getDefaultLibFilePath(Fe),ke,Qe=W.default.join(u,"node_modules");try{Ie.default.statSync(Qe).isDirectory()&&de.push(Qe,Ie.default.realpathSync(Qe))}catch{}if(Ie.default.
existsSync(We)&&(ke=W.default.dirname(We)),ke&&Q(u,ke)&&!Q(Qe,ke)&&_(ke)&&(R(ke,"source-error","Packaged TypeScript library roots cannot traverse a source symli\
nk."),ke=void 0),ke){try{le.push(ke,Ie.default.realpathSync(ke))}catch{}Pe.getDefaultLibFileName=t=>W.default.join(ke,W.default.basename(e.default.getDefaultLibFilePath(
t))),Pe.getDefaultLibLocation=()=>ke}else!Fe.noLib&&[...l.keys()].some(t=>t.endsWith(".ts"))&&R([...l.keys()].find(t=>t.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let xt=t=>{let n=W.default.resolve(t);return Q(u,n)&&!Q(Qe,n)&&!_(
n)?!0:[...de,...le].some(a=>Q(a,n))&&(Ee(n)||ye(n))},Pn=[...Fe.typeRoots??[],...Fe.rootDirs??[],...Fe.baseUrl?[Fe.baseUrl]:[]],Ot=Fe.baseUrl??(typeof Fe.pathsBasePath==
"string"?Fe.pathsBasePath:i.tsconfig?W.default.dirname(W.default.resolve(u,i.tsconfig)):u);for(let t of Object.values(Fe.paths??{}))for(let n of t)Pn.push(W.default.
resolve(Ot,n.split("*")[0]||"."));for(let t of Pn)xt(t)||R(W.default.resolve(t),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(Pe.readFile=t=>pe(t),Pe.fileExists=t=>ye(t),Pe.directoryExists=t=>Ee(t),Pe.realpath=t=>Q(u,t)&&!Q(Qe,t)?t:he(t)?(()=>{
try{return Ie.default.realpathSync(t)}catch{return t}})():t,Pe.getDirectories=t=>Ee(t)?Ie.default.readdirSync(t,{withFileTypes:!0}).filter(n=>Ee(W.default.join(
t,n.name))).map(n=>n.name):[],Pe.readDirectory=()=>[],Pe.getCurrentDirectory=()=>u,ke)for(let t of Fe.lib??[])ye(W.default.join(ke,t))||R(W.default.join(ke,t),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let xe=e.default.createProgram([...l.keys()].filter(
t=>t.endsWith(".ts")),Fe,Pe),I=xe.getTypeChecker(),j=new An(I,le,void 0,void 0,xe.getSourceFiles().filter(t=>!t.isDeclarationFile&&!Q(Qe,t.fileName))),dt=W.default.
join(r,"angular"),ui=t=>t.text.startsWith(".")&&Q(dt,W.default.resolve(W.default.dirname(t.getSourceFile().fileName),t.text))||(I.getSymbolAtLocation(t)?.declarations?.
some(n=>Q(dt,W.default.resolve(n.getSourceFile().fileName)))??!1),li=e.default.createModuleResolutionCache(u,Pe.getCanonicalFileName,Fe);function ci(t,n,a){return e.default.
resolveModuleName(t,n.fileName,Fe,Pe,li,void 0,e.default.getModeForUsageLocation(n,a,Fe)).resolvedModule}let Wo=Co({angularOutput:dt,config:f.config,compilerHost:Pe,
compilerOptions:Fe,resolutionCache:li,checker:I,fileKey:Te,within:Q,resolveModule:ci,projectPath:t=>Rt(u,t),reviewValueImport(t,n,a){/^(motion|motion-dom|framer-motion|animejs|ola|shifty|tweenjs)(?:\/|$)/.
test(n.text)&&(a&&!a.isExternalLibraryImport||(s++,E($e(L(t.fileName,t.text,n.getStart(t)),"unresolved","warning",`Review the direct motion engine reference to \
'${n.text}'. Angular component approvals do not cover this API.`,"Prefer the generated motion entry. Check dependency approval and reduced motion for specialist\
 integrations.",n.getText(t)))))},warn(t,n,a,o){E($e(L(t.fileName,t.text,n.getStart(t)),"generated-internal-import","warning",a,o,n.getText(t)))}});for(let t of xe.
getSourceFiles())Me(t.fileName)&&Wo(t);function di(t){let n=j.evaluate(t.right);return[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.
SyntaxKind.AmpersandAmpersandEqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken].includes(t.operatorToken.kind)?n:t.operatorToken.kind===e.default.SyntaxKind.
PlusEqualsToken?ri({values:[],dynamic:!0},n):{values:[],dynamic:!0}}function pi(t){if(Po(t)){let n;return{target:t.left,value:()=>n??=di(t)}}if(fs(t))return{target:t.
operand,value:()=>({values:[],dynamic:!0})}}function fi(t,n){let a=ce(n.name),o=t.arguments.length?j.evaluate(t.arguments[0]):{values:a===void 0?[]:[a],dynamic:a===
void 0},p=Le(o.values);return{values:p.filter(c=>typeof c=="string").map(c=>/^attr\.(style|class|id)$/.exec(c)?.[1]??c),dynamic:o.dynamic||p.some(c=>typeof c!="\
string")}}for(let t of xe.getSyntacticDiagnostics())t.file&&Me(t.file.fileName)&&R(t.file.fileName,"parse-error",e.default.flattenDiagnosticMessageText(t.messageText,
`
`),t.file.text,t.start??0);let jt=[],pt=t=>de.some(n=>Q(n,t))||Q(u,t)&&W.default.relative(u,t).split(W.default.sep).includes("node_modules"),mi={...Fe,paths:void 0,
baseUrl:void 0},Uo=e.default.createModuleResolutionCache(u,Pe.getCanonicalFileName,mi),Dn=new Map,Bt=t=>t&&t.flags&e.default.SymbolFlags.Alias?I.getAliasedSymbol(
t):t;function Ko(t,n){let a=Dn.get(t);if(a!==void 0)return a;if(Dn.set(t,!1),t.text.startsWith(".")||W.default.isAbsolute(t.text)||!n.declarations?.some(S=>e.default.
isSourceFile(S)&&pt(S.fileName)))return!1;let o=t.getSourceFile(),p=ci(t.text,o,t);if(!p||!pt(p.resolvedFileName))return!1;let c=Fe.paths||Fe.baseUrl?e.default.
resolveModuleName(t.text,o.fileName,mi,Pe,Uo,void 0,xe.getModeForUsageLocation(o,t)).resolvedModule:p,h=c?.packageId?.name,F=!!c?.isExternalLibraryImport&&c.resolvedFileName===
p.resolvedFileName&&!!h&&(t.text===h||t.text.startsWith(h+"/"));return Dn.set(t,F),F}function wt(t,n,a,o){if(!e.default.isStringLiteralLike(t)||o.has(t))return[];
let p=I.getSymbolAtLocation(t);if(!p||Bt(I.getExportsOfModule(p).find(T=>T.name===n))!==a)return[];if(Ko(t,p))return[{surface:{specifier:t,module:p},export:n}];
let c=new Set(o).add(t),h=[],F=[],S=!1;for(let T of p.declarations??[])if(e.default.isSourceFile(T))for(let y of T.statements){if(n==="default"&&e.default.isExportAssignment(
y)&&!y.isExportEquals){S=!0,h.push(...hi(Cn(y.expression),a,c));continue}if(!(!e.default.isExportDeclaration(y)||y.isTypeOnly)&&(!y.exportClause&&y.moduleSpecifier&&
n!=="default"&&F.push(y.moduleSpecifier),!(!y.exportClause||!e.default.isNamedExports(y.exportClause))))for(let w of y.exportClause.elements)w.name.text===n&&(S=
!0,!w.isTypeOnly&&(y.moduleSpecifier?h.push(...wt(y.moduleSpecifier,(w.propertyName??w.name).text,a,c)):h.push(...gi(I.getExportSpecifierLocalTargetSymbol(w),a,
c))))}return S?h:F.flatMap(T=>wt(T,n,a,c))}function gi(t,n,a){let o=[];for(let p of t?.declarations??[])e.default.isImportSpecifier(p)&&!p.isTypeOnly&&!p.parent.
parent.isTypeOnly?o.push(...wt(p.parent.parent.parent.moduleSpecifier,(p.propertyName??p.name).text,n,a)):e.default.isImportClause(p)&&!p.isTypeOnly&&o.push(...wt(
p.parent.moduleSpecifier,"default",n,a));return o}function hi(t,n,a=new Set){let o=e.default.isPropertyAccessExpression(t)?t.expression:e.default.isQualifiedName(
t)?t.left:void 0;if(!o){let F=e.default.isIdentifier(t)?j.symbol(t):I.getSymbolAtLocation(t);return gi(F,n,a)}let p=e.default.isPropertyAccessExpression(t)?t.name.
text:t.right.text,c=I.getSymbolAtLocation(o),h=new Set;for(;c&&!h.has(c);){h.add(c);for(let F of c.declarations??[]){if(e.default.isNamespaceImport(F)&&!F.parent.
isTypeOnly)return wt(F.parent.parent.moduleSpecifier,p,n,a);if(e.default.isNamespaceExport(F)&&F.parent.moduleSpecifier&&!F.parent.isTypeOnly)return wt(F.parent.
moduleSpecifier,p,n,a)}c=c.flags&e.default.SymbolFlags.Alias?I.getImmediateAliasedSymbol(c):void 0}return[]}let zo=t=>i.approved_components.some(n=>n.module===t.
module&&n.export===t.export),on=new te.DomElementSchemaRegistry;for(let t of xe.getSourceFiles())for(let n of Mt(t)){let a=rt(n,I),o,p=a?.kind;if(a){let w=Xe(a.
expression,j),x=w?.get("selector");o=Se(j.evaluate(x))[0],a.kind==="component"&&w&&(!x||o==="")&&(o=on.getDefaultComponentElementName())}if(!o)for(let w of n.members){
if(!e.default.isPropertyDeclaration(w)||!w.type||!e.default.isTypeReferenceNode(w.type))continue;let x=ce(w.name);if(x!=="\u0275cmp"&&x!=="\u0275dir")continue;p=
x==="\u0275cmp"?"component":"directive";let P=w.type.typeArguments?.[1];P&&e.default.isLiteralTypeNode(P)&&e.default.isStringLiteral(P.literal)&&(o=P.literal.text)}
if(!o||!p)continue;let c=Q(r,t.fileName)||f.policy.generated_components.some(w=>w.name===n.name?.text&&w.selector===o&&Te(t.fileName)===Te(W.default.resolve(u,w.
file))),h=pt(t.fileName)&&/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(t.fileName.replaceAll("\\","/")),F=!!a&&!t.isDeclarationFile&&!pt(t.fileName)&&
he(t.fileName)&&!W.default.relative(u,t.fileName).split(W.default.sep).some(w=>Vt.has(w.toLowerCase()))&&ee.some(w=>Q(w,t.fileName)),S=c?"generated":h?"angular":
F?"application":pt(t.fileName)?"external":"unknown",T=Me(t.fileName)?"inside":F?"outside":"not-applicable",y=S==="application"&&T==="outside"?i.unchecked_local_components??
"error":S==="generated"||S==="angular"||S==="application"?"allow":"error";jt.push({file:t.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:p,node:n,ownership:S,
inspection:T,usage:y})}for(let t of f.policy.generated_components)jt.some(n=>n.ownership==="generated"&&Te(n.file)===Te(W.default.resolve(u,t.file))&&n.selector===
t.selector&&n.name===t.name)||jt.push({...t,ownership:"generated",inspection:"not-applicable",usage:"allow"});function yi(t){return bt(t).some(n=>e.default.isCallExpression(
n.expression)&&je(n.expression.expression,t.getSourceFile(),I)==="Pipe")?!0:t.members.some(n=>{if(!e.default.isPropertyDeclaration(n)||ce(n.name)!=="\u0275pipe"||
!n.type||!e.default.isTypeReferenceNode(n.type))return!1;let a=n.type.typeName;if(e.default.isIdentifier(a))return je(a,t.getSourceFile(),I)==="\u0275\u0275PipeDeclaratio\
n";if(e.default.isQualifiedName(a)&&e.default.isIdentifier(a.left)){for(let o of t.getSourceFile().statements)if(e.default.isImportDeclaration(o)&&e.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&e.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===a.left.text&&a.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let Fi=new Map(jt.filter(t=>t.node).map(t=>[t.node,t]));
function Nn(t){for(let n of bt(t)){let a=n.expression;if(e.default.isCallExpression(a)&&je(a.expression,t.getSourceFile(),I)==="NgModule")return a}}function bi(t){
if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t)||e.default.isNonNullExpression(t))return t.expression;
if(!e.default.isCallExpression(t)||t.arguments.length!==1||je(t.expression,t.getSourceFile(),I)!=="forwardRef")return;let n=Cn(t.arguments[0]);if(!e.default.isArrowFunction(
n)&&!e.default.isFunctionExpression(n))return;if(!e.default.isBlock(n.body))return n.body;let[a]=n.body.statements;if(n.body.statements.length===1&&e.default.isReturnStatement(
a))return a.expression}function vi(t){if(t){if(e.default.isVariableDeclaration(t))return t.initializer;if(e.default.isExportAssignment(t)&&!t.isExportEquals)return t.
expression}}function st(t,n,a=new Set,o=[],p=!1){if(a.has(t)){p&&(n.incompleteModule=!0);return}let c=new Set(a).add(t);if(e.default.isArrayLiteralExpression(t)||
e.default.isTupleTypeNode(t)){for(let V of t.elements)st(e.default.isSpreadElement(V)?V.expression:V,n,c,o,p);return}let h=bi(t);if(h){st(h,n,c,o,p);return}if(p&&
e.default.isCallExpression(t)&&e.default.isPropertyAccessExpression(t.expression)){let V=t.expression.expression,D=Bt(I.getSymbolAtLocation(V)),A=I.getTypeAtLocation(
t).getProperty("ngModule"),U=A&&I.getTypeOfSymbolAtLocation(A,t).getConstructSignatures();if(D&&U?.length===1&&U[0].getReturnType().getSymbol()===D){st(V,n,c,o,
p);return}}if(t.kind===e.default.SyntaxKind.NeverKeyword)return;let F=e.default.isTypeQueryNode(t)?t.exprName:e.default.isTypeReferenceNode(t)?t.typeName:t,S=Bt(
e.default.isIdentifier(F)||e.default.isPropertyAccessExpression(F)?j.symbol(F):I.getSymbolAtLocation(F)),T=S?.valueDeclaration??S?.declarations?.[0],y=vi(T);if(y){
st(y,n,c,o,p);return}if(!S||!T||!e.default.isClassDeclaration(T)){p&&(n.incompleteModule=!0);return}let w=Fi.get(T),x=pt(T.getSourceFile().fileName)?hi(F,S):[];
if(w){let V=n.declarations.get(w)??[];for(let D of x)V.push({module:D.surface.specifier.text,export:D.export});for(let D of o)for(let A of I.getExportsOfModule(
D.module))Bt(A)===S&&V.push({module:D.specifier.text,export:A.name});n.declarations.set(w,V);return}let P=[...o,...x.map(V=>V.surface)];for(let V of T.members)if(e.default.
isPropertyDeclaration(V)&&ce(V.name)==="\u0275mod"&&V.type&&e.default.isTypeReferenceNode(V.type)){let D=V.type.typeArguments?.[3];D?st(D,n,c,P,p):p&&(n.incompleteModule=
!0);return}let k=Nn(T);if(k){let V=k.arguments[0];if(!V)return;let D=Xe(V,j),A=D?.get("exports");A?st(A,n,c,P,!0):D||(n.incompleteModule=!0);return}p&&!yi(T)&&(n.
incompleteModule=!0)}let Si=()=>({declarations:new Map,incompleteModule:!1}),xi=new Map;for(let t of xe.getSourceFiles())if(!(t.isDeclarationFile||pt(t.fileName)))
for(let n of Mt(t)){let a=Nn(n)?.arguments[0],o=a&&Xe(a,j),p=o?.get("declarations");if(!p)continue;let c=Si();st(p,c,void 0,void 0,!0);let h=[...c.declarations.
keys()],F=o?.get("imports");F&&st(F,c,void 0,void 0,!0);for(let S of h)S.node&&xi.set(S.node,c)}let wi=new Map;function Ei(t,n){let a=wi.get(t);if(a)return a;let o=n?.
get("imports"),p=xi.get(t),c=p??Si();o&&!p&&st(o,c);let h=Fi.get(t);!p&&h?.kind==="component"&&c.declarations.set(h,[]);let F=n?.get("standalone");return!p&&F&&
j.evaluate(F).values.includes(!1)&&(c.incompleteModule=!0),wi.set(t,c),c}let Ti=new te.SelectorMatcher,ki=new Map;for(let t of jt)try{let n=te.CssSelector.parse(
t.selector);Ti.addSelectables(n,t),t.node&&ki.set(t.node,n)}catch{Me(t.file)&&R(t.file,"parse-error",`Invalid Angular selector ${t.selector}.`)}let In="Check th\
e template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function Ci(t,n,a=!1){let o=(0,te.createCssSelectorFromNode)(
t),p=new Set,c=!1;return Ti.match(o,(h,F)=>{F.kind==="directive"&&F.ownership==="angular"&&h.element&&h.element===o.element&&n?.declarations.get(F)?.some(S=>/^@angular\/(core|common|forms|router)$/.
test(S.module))&&(c=!0),(n?.declarations.has(F)||!F.node||a&&(F.inspection==="inside"||F.ownership!=="application"))&&p.add(F)}),{matches:p,angularElement:c}}let sn=new Set,
Ai=new Set,et=new Set,an=new Map,Vn=new Map,Rn=new Set,Mn=new Set,Li=new Map;function De(t,n,a,o,p){R(t,"unresolved",o,n,a,"warning",p)}function Ce(t,n,a,o,p="",c=v,h=et){
let F=new Set,S=new Set(Ye(t)),T=!!t.fragments,y={...c,separateLiteralValues:c.separateLiteralValues||!!(t.dynamic&&t.fragments),emit:x=>{let P=x;if(T){let V=/Concrete value (.+?) in /.
exec(x.message)?.[1]??"",D=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(V);(x.rule==="parse-error"||x.rule==="literal-token"&&!D||x.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(x.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(x.source)))&&(P={...x,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+x.message})}if(t.fragments){let V=x.source.slice(
x.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(x.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(V))){let A=a.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(x.source)?.[0]||n,U=P.rule==="literal-token"?/Concrete value (.+?) in /.exec(P.message)?.[1]:void 0,
B=U?`${A}:(dynamic expression; fixed ${U})`:`${A}:(dynamic expression)`;P={...P,source:c===v?`${o.text.slice(o.offset).split(`
`)[0]} :: ${B}`:B}}}let k=`${P.file}:${P.line}:${P.column}:${P.rule}:${P.message}:${P.source}`;t.dynamic&&T&&P.rule==="unresolved"||F.has(k)||(F.add(k),c.emit(P))}};
for(let x of t.values)if(T=!!t.fragments&&!S.has(x),!(x===we||x===null||x===void 0||typeof x=="boolean")&&!(T&&typeof x=="string"&&Io.test(x))){if(Array.isArray(
x)){T=!1,Ce(ai.get(x)??{values:x,dynamic:!1,fragments:t.fragments,completeValues:S.has(x)?x:void 0},n,a,o,p,y,h);continue}if(typeof x=="object"){T=!1;for(let[P,
k]of Object.entries(x)){if(n==="class"){nt(k)&&(0,be.checkClasses)(P,o,y,h);continue}Ce(oi(k),"style",P,o,"",y,h)}}else n==="class"?(0,be.checkClasses)(String(x),
o,y,h):n==="css"?(0,be.checkCSS)(String(x),o,y):(0,be.checkStyle)(a.replace(/^--%NS%/,"--"),String(x)+p,o,y)}let w=n==="class"&&t.classDomain&&bo(t.classDomain,
{utilities:c.utilities,resolveComputed:x=>j.computedCallBody(x),isTrustedInputRead:x=>j.trustedInputRead(x),intrinsicRegExpTestIntact:j.classGuardIntact()});t.dynamic&&
!w&&c.emit($e(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function Ue(t){for(;e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t);)t=t.expression;return t}function Pi(t){let n=I.getNonNullableType(I.getTypeAtLocation(
t));function a(p,c=0){if(c>32)return!1;let h=S=>a(S,c+1);if(p.isUnion())return p.types.every(h);if(p.isIntersection())return p.types.some(h);if(p.flags&e.default.
TypeFlags.TypeParameter){let S=I.getBaseConstraintOfType(p);return!!S&&h(S)}let F=p.getSymbol();return F?.name==="Element"&&F.declarations?.some(S=>{let T=S.getSourceFile().
fileName;return e.default.isInterfaceDeclaration(S)&&W.default.basename(T)==="lib.dom.d.ts"&&le.some(y=>Q(y,T))})?!0:p.getBaseTypes()?.some(h)??!1}let o=I.getPropertyOfType(
n,"animate")?.declarations;return!!o?.length&&a(n)&&o.every(p=>{let c=p.getSourceFile().fileName;return e.default.isMethodSignature(p)&&W.default.basename(c)===
"lib.dom.d.ts"&&le.some(h=>Q(h,c))})}function qo(t,n){s++;let a=new Map([["duration","animation-duration"],["delay","animation-delay"],["endDelay","animation-de\
lay"],["easing","animation-timing-function"]]),o=!1;function p(A,U){let B=a.get(A);if(B){o||=U.dynamic;for(let K of Ye(U))K==null||A==="duration"&&K==="auto"||(typeof K==
"number"&&A!=="easing"?(0,be.checkStyle)(B,K+"ms",n,v):typeof K=="string"?(0,be.checkStyle)(B,K,n,v):o=!0)}}let c=[...a.keys()],h={values:[],dynamic:!0};function F(A){
return new Map(A.map(U=>[U,{definite:!1,value:h}]))}function S(A){let U=new Map;for(let B of new Set(A.flatMap(K=>[...K.keys()]))){let K=A.flatMap(O=>O.get(B)??
[]);K.length&&U.set(B,{definite:K.length===A.length&&K.every(O=>O.definite),value:He(K.map(O=>O.value))})}return U}function T(A,U){for(let[B,K]of U){let O=A.get(
B);A.set(B,!O||K.definite?K:{definite:O.definite,value:He([O.value,K.value])})}}function y(A){for(;!e.default.isStatement(A);){if(e.default.isFunctionLike(A)||e.default.
isSourceFile(A))return;A=A.parent}return A}function w(A){return e.default.isBinaryExpression(A)&&(A.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken||
A.operatorToken.kind===e.default.SyntaxKind.BarBarToken||A.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken)}function x(A,U,B){let K=y(U),O=K&&
y(A)?.parent===K.parent&&(e.default.isBlock(K.parent)||e.default.isSourceFile(K.parent))?K.parent:void 0,N=new Map,H=new Set;function q(M,C){return H.size>=128||
H.has(M)||j.exported(M)?!1:(H.add(M),j.references(M).every(Y=>{let ae=j.accessUse(Y);for(;!fe(Ue(ae),I)&&(e.default.isConditionalExpression(ae.parent)&&ae.parent.
condition!==ae||w(ae.parent));)ae=j.accessUse(ae.parent);let Re=y(ae),gt=!!K&&!!O&&Re?.parent===O;if(gt&&Re.pos>=K.end)return!0;let tt=Ue(ae);if(j.written(ae)){
let Je=ae.parent,Xt=fe(tt,I),en=B?tt===Y?"value":void 0:Xt&&Ue(Xt.receiver)===Y?Xt.name:void 0;if(!C||!gt||!e.default.isExpressionStatement(Re)||!e.default.isBinaryExpression(
Je)||Je.operatorToken.kind!==e.default.SyntaxKind.EqualsToken||Ue(Re.expression)!==Je||en===void 0)return!1;if(Re===K)return Je.right.pos<=U.pos&&U.end<=Je.right.
end;let so=N.get(en);return(!so||so.pos<Je.right.pos)&&N.set(en,Je.right),!0}if(B)return!0;if(e.default.isPropertyAccessExpression(tt)||e.default.isElementAccessExpression(
tt))return!(e.default.isCallExpression(ae.parent)&&ae.parent.expression===ae);let Ze=ae.parent;if(e.default.isSpreadAssignment(Ze))return!0;if(e.default.isVariableDeclaration(
Ze)&&e.default.isIdentifier(Ze.name)&&Ze.initializer===ae&&e.default.isVariableDeclarationList(Ze.parent)&&Ze.parent.flags&e.default.NodeFlags.Const)return q(Ze,
C&&Ue(ae)===Y);if(!e.default.isCallExpression(Ze)||Ze.arguments[1]!==ae)return!1;let vn=fe(Ue(Ze.expression),I);return vn?.name==="animate"&&Pi(vn.receiver)}))}
if(!q(A,!0))return;let G=A.initializer&&Ue(A.initializer);if(!(!B&&N.size&&(!G||!e.default.isObjectLiteralExpression(G)||G.properties.some(M=>e.default.isGetAccessorDeclaration(
M)||e.default.isSetAccessorDeclaration(M)))))return N}let P=128;function k(A){let U=j.symbol(A);U&&U.flags&e.default.SymbolFlags.Alias&&(U=I.getAliasedSymbol(U));
let B=U?.valueDeclaration;return B&&e.default.isVariableDeclaration(B)&&e.default.isVariableDeclarationList(B.parent)?B:void 0}function V(A){return--P<0?h:j.evaluate(
A,new Set,U=>{if(e.default.isIdentifier(U)){let K=k(U);if(!K)return U.text==="undefined"?void 0:h;if(K.parent.flags&e.default.NodeFlags.Const)return V(K.initializer);
let O=x(K,U,!0);return O?V(O.get("value")??K.initializer):h}if(e.default.isArrayLiteralExpression(U)||e.default.isObjectLiteralExpression(U)||e.default.isCallExpression(
U))return h;let B=fe(U,I);if(B)return B.name===void 0?h:D(B.receiver,!0,U,[B.name]).get(B.name)?.value??h})}function D(A,U=!1,B=A,K=c){if(--P<0)return F(K);if(A=
Ue(A),e.default.isIdentifier(A)){let O=k(A);if(O?.initializer&&!(I.getTypeAtLocation(A).flags&e.default.TypeFlags.NumberLike)){if(!(O.parent.flags&e.default.NodeFlags.
Const))return F(K);let N=Ue(O.initializer);if(e.default.isIdentifier(N))return D(N,U,B,K);let H=x(O,B,!1);if(!H)return F(K);let q=D(N,U,B,K);for(let[G,M]of H)K.
includes(G)&&q.set(G,{definite:!0,value:V(M)});return q}}if(e.default.isConditionalExpression(A)||w(A)&&A.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken){
let[O,N,H]=e.default.isConditionalExpression(A)?[A.condition,A.whenTrue,A.whenFalse]:[A.left,A.right,void 0],q=V(O),G=Le(q.values),M=[];return(q.dynamic||G.some(
Boolean))&&M.push(D(N,U,B,K)),(q.dynamic||G.some(C=>!C))&&M.push(H?D(H,U,B,K):new Map),S(M)}if(w(A)){let O=Ue(A.left),N=e.default.isIdentifier(O)?k(O):void 0,H=N?.
initializer&&N.parent.flags&e.default.NodeFlags.Const?Ue(N.initializer):O;if(e.default.isObjectLiteralExpression(H))return D(O,U,B,K)}if(e.default.isObjectLiteralExpression(
A)){let O=new Map;for(let N of A.properties){if(e.default.isSpreadAssignment(N)){T(O,D(N.expression,!0,N.expression,K));continue}let H=e.default.isComputedPropertyName(
N.name)?qe(N.name.expression,I):ce(N.name);H===void 0?T(O,F(K)):K.includes(H)&&O.set(H,{definite:!0,value:V(e.default.isPropertyAssignment(N)?N.initializer:e.default.
isShorthandPropertyAssignment(N)?N.name:void 0)})}return O}return U?F(K):new Map([["duration",{definite:!0,value:V(A)}]])}for(let[A,U]of D(t))p(A,U.value);o&&E(
$e(n,"unresolved","warning","Cannot fully resolve Element.animate timing. Known literal branches were inspected.","Check the timing against the active motion to\
kens and the reduced-motion preference."))}function Ge(t,n,a=0){if(!t||a>40)return{values:[],dynamic:!0};let o=p=>Ge(p,n,a+1);switch(No.get(t.constructor)){case"\
ASTWithSource":return o(t.ast);case"PrefixNot":{let p=o(t.expression);return{values:Le(p.values).filter(c=>c!==we).map(c=>!c),dynamic:p.dynamic}}case"LiteralPri\
mitive":return{values:[t.value],dynamic:!1};case"LiteralArray":{let p=t.expressions.map(o),c=p.flatMap(h=>h.values);return ai.set(c,He(p)),{values:[c],dynamic:p.
some(h=>h.dynamic),fragments:p.some(h=>h.fragments)}}case"LiteralMap":{let p={},c=!1,h=!1;return t.keys.forEach((F,S)=>{let T=o(t.values[S]);p[F.key]=Mo(T),c||=
T.dynamic,h||=!!T.fragments}),{values:[p],dynamic:c,fragments:h}}case"Conditional":return Oo(o(t.condition),()=>o(t.trueExp),()=>o(t.falseExp));case"Call":{let p=t.
receiver;if(p instanceof te.PropertyRead&&(p.receiver instanceof te.ImplicitReceiver||p.receiver instanceof te.ThisReceiver)){let c=n.get(p.name);if(c&&e.default.
isPropertyDeclaration(c.parent)&&!t.args.length)return j.computedMemberValue(c.parent);if(c&&e.default.isMethodDeclaration(c.parent))return j.methodValue(c.parent,
t.args.map(o))}return{values:[],dynamic:!0}}case"Binary":{let p=o(t.left);if(["||","??","&&"].includes(t.operation))return kn(p,()=>o(t.right),t.operation);let c=o(
t.right);return t.operation==="+"?ri(p,c):{values:[],dynamic:!0}}case"PropertyRead":if((t.receiver instanceof te.ImplicitReceiver||t.receiver instanceof te.ThisReceiver)&&
n.has(t.name)){let p=n.get(t.name);return e.default.isPropertyDeclaration(p.parent)?j.declarationValue(p.parent):j.evaluate(p)}return{values:[],dynamic:!0};case"\
Interpolation":{let p=t.expressions.map(o);return{values:[...t.strings.filter(c=>c.trim()),...p.flatMap(c=>c.values)],dynamic:!0,fragments:!0}}default:return{values:[],
dynamic:!0}}}function Wt(t,n,a=new Set){if(a.has(t))return;if(a.add(t),e.default.isStringLiteralLike(t))return t.text===n?t:void 0;if(e.default.isArrayLiteralExpression(
t))for(let c of t.elements){let h=Wt(e.default.isSpreadElement(c)?c.expression:c,n,a);if(h)return h}if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(
t)||e.default.isSatisfiesExpression(t))return Wt(t.expression,n,a);let o=j.symbol(t);o&&o.flags&e.default.SymbolFlags.Alias&&(o=I.getAliasedSymbol(o));let p=o?.
valueDeclaration;if(p&&e.default.isVariableDeclaration(p)&&p.initializer)return Wt(p.initializer,n,a)}function Di(t){let n=t.getText().slice(1,-1),a=[],o=0;for(;o<
n.length;){let c=o;if(n[o]!=="\\"){a.push(c),o+=n[o]==="\r"&&n[o+1]===`
`?2:1;continue}o++;let h=n[o++];if(h===`
`||h==="\r"){h==="\r"&&n[o]===`
`&&o++;continue}if(h==="x")o+=2;else if(h==="u")if(n[o]==="{"){let F=n.indexOf("}",o),S=Number.parseInt(n.slice(o+1,F),16);o=F<0?n.length:F+1,S>65535&&a.push(c)}else
o+=4;a.push(c)}let p=t.getStart()+1;return c=>p+(a[c]??n.length)}function ft(t,n=new Set){if(n.has(t))return[];if(n=new Set(n).add(t),e.default.isArrayLiteralExpression(
t))return t.elements.flatMap(c=>ft(e.default.isSpreadElement(c)?c.expression:c,n));if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.
isSatisfiesExpression(t))return ft(t.expression,n);let a=j.symbol(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=I.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer)return ft(o.initializer,n);if(e.default.isBinaryExpression(t)&&t.operatorToken.kind===e.default.SyntaxKind.
PlusToken){let c=[...ft(t.left,n),...ft(t.right,n)];if(c.length&&c.every(h=>{if(h.fragments)return!1;try{return Ft.default.parse(h.value),!0}catch{return!1}}))return c}
let p=j.evaluate(t);return Se(p).map(c=>({value:c,expression:t,fragments:p.fragments}))}let Ni=new Set,On=new Map;async function jn(t){if(Me(t))return!0;if(On.has(
t))return On.get(t);let a=await J(t)!==void 0;return On.set(t,a),a&&sn.add(t),a}function $o(t,n){let a=t.node;if(!a)return t.kind==="component";let o=rt(a,I),p=o?
Xe(o.expression,j)?.get("inputs"):void 0;if(p&&Se(j.evaluate(p)).some(c=>c.split(":").at(-1)?.trim()===n))return!0;for(let c of a.members){if(e.default.isPropertyDeclaration(
c)&&["\u0275cmp","\u0275dir"].includes(ce(c.name)??"")&&c.type&&e.default.isTypeReferenceNode(c.type)){let h=c.type.typeArguments?.[3];if(h&&e.default.isTypeLiteralNode(
h)){for(let F of h.members)if(e.default.isPropertySignature(F)&&F.type&&(e.default.isLiteralTypeNode(F.type)&&e.default.isStringLiteral(F.type.literal)&&F.type.
literal.text===n||e.default.isTypeLiteralNode(F.type)&&F.type.members.some(S=>e.default.isPropertySignature(S)&&ce(S.name)==="alias"&&S.type&&e.default.isLiteralTypeNode(
S.type)&&e.default.isStringLiteral(S.type.literal)&&S.type.literal.text===n)))return!0}}for(let h of bt(c)){let F=e.default.isCallExpression(h.expression)?h.expression:
void 0;if(je(F?.expression??h.expression,a.getSourceFile(),I)!=="Input")continue;if(((F?j.evaluate(F.arguments[0]).values:[]).flatMap(y=>typeof y=="string"?[y]:
y&&typeof y=="object"&&!Array.isArray(y)&&typeof y.alias=="string"?[y.alias]:[])[0]??ce(c.name))===n)return!0}if(e.default.isPropertyDeclaration(c)&&c.initializer&&
e.default.isCallExpression(c.initializer)){let h=c.initializer.expression;if(je(h,a.getSourceFile(),I)==="input"||e.default.isPropertyAccessExpression(h)&&h.name.
text==="required"&&je(h.expression,a.getSourceFile(),I)==="input"){let S=c.initializer.arguments.at(-1);if(((S?j.evaluate(S).values.flatMap(y=>y&&typeof y=="obj\
ect"&&!Array.isArray(y)&&typeof y.alias=="string"?[y.alias]:[]):[])[0]??ce(c.name))===n)return!0}}}return!1}let Ii=new Map;function rn(t,n,a,o,p=new Map,c,h,F=et,S,T=!1){
let y=(0,te.parseTemplate)(a,Rt(u,t),{preserveWhitespaces:!1});if(s++,y.errors?.length){for(let k of y.errors)R(t,"parse-error",k.msg,n,h?h(k.span.start.offset):
o+k.span.start.offset);return}$?.template(y.nodes,Z(t,n,a,h??(k=>o+k),["Angular message"]),p,(k,V)=>(0,Ae.templateOpeningContext)(a.slice(k,V)),I,ui);let w=S?Ii.
get(S)??new Set:new Set;S&&Ii.set(S,w);let x=new Set;function P(k,V){if(!k||typeof k!="object"||x.has(k))return;x.add(k);let D=k.startSourceSpan,A=D?[...V,a.slice(
D.start.offset,D.end.offset)]:V,U=B=>{let K=B.rule==="unapproved-component"?(0,Ae.withBaselineSubject)(B,"Angular declaration",B.message):B;v.emit(K.severity===
"error"?(0,Ae.withBaselineContext)(K,"Template",...A.map(Ae.templateOpeningContext)):K)};if((k.name||k.tagName)&&k.attributes&&k.inputs){let B=k.name??"ng-templ\
ate",K=k.name||k.tagName==="ng-template"?k.attributes:[],O=k.name||k.tagName==="ng-template"?k.inputs:[],N=C=>{let Y=C.sourceSpan?.start?.offset??k.sourceSpan?.
start?.offset??0;return L(t,n,h?h(Y):o+Y)},H=a.slice(k.startSourceSpan?.start?.offset??k.sourceSpan.start.offset,k.startSourceSpan?.end?.offset??k.sourceSpan.end.
offset),q={...v,emit:C=>U({...C,source:`${H} :: ${C.source}`})};for(let C of K)C.name==="stroke-width"&&ds(k)||(C.name==="class"&&(0,be.checkClasses)(C.value,N(
C),q,F),C.name==="style"&&(0,be.checkCSS)(C.value,N(C),q),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(C.name)||
["width","height"].includes(C.name)&&on.hasElement(B,[]))&&(0,be.checkStyle)(C.name,C.value,N(C),q));let{matches:G,angularElement:M}=T?{matches:new Set,angularElement:!1}:
Ci(k,c,!S);if(!T){for(let C of G){s++;let Y=H;if(C.ownership==="application"&&C.inspection==="outside"){if(w.has(C))continue;w.add(C);let ae=Rt(u,C.file),Re=C.usage===
"warning"?"warning":"error";U({...$e(N(k),"unchecked-local-component",Re,`Angular ${C.kind} ${C.name} in ${ae} matches ${C.selector}. Its declaration is outside\
 checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(ae)} or its directory to checks.source_roots to inspect the component body.`,Y),component:{
name:C.name,declaration:ae,selector:C.selector,ownership:"application",inspection:"outside",usage:Re}})}else if(C.usage==="error"){let ae=c?.declarations.get(C)??
[];if(C.ownership==="external"&&ae.some(zo))continue;let Re=ae[0];U($e(N(k),"unapproved-component","error",`Unapproved Angular ${C.kind} ${C.name} (${Re?.module??
"unknown module"}:${Re?.export??C.name}) matches ${C.selector}.`,C.ownership==="external"&&Re?"Approve the exported identity and module with a reason, or use a \
generated/local component.":In,a.slice(k.sourceSpan.start.offset,k.sourceSpan.end.offset)))}}!on.hasElement(B,[])&&!["ng-template","ng-content"].includes(B)&&!M&&
![...G].some(C=>C.kind==="component")&&U($e(N(k),"unapproved-component","error",`Unknown custom element ${B}; its Angular identity cannot be approved.`,In,a.slice(
k.sourceSpan.start.offset,k.sourceSpan.end.offset)))}for(let C of O)if(C.type===3)Ce(Ge(C.value,p),"style",C.name,N(C),C.unit??"",q,F);else if(C.type===2){let Y=Ge(
C.value,p);(Y.dynamic||Y.values.some(nt))&&Ce({values:[C.name],dynamic:!1},"class","",N(C),"",q,F)}else C.name==="class"||C.name==="ngClass"?Ce(Ge(C.value,p),"c\
lass","",N(C),"",q,F):C.name==="style"||C.name==="ngStyle"?Ce(Ge(C.value,p),C.name==="ngStyle"?"style":"css","",N(C),"",q,F):(["width","height"].includes(C.name)&&
on.hasElement(B,[])&&(C.type===1||C.type===0&&![...G].some(Y=>Y.kind==="component"||$o(Y,C.name)))||C.type===1&&["fill","stroke","opacity","font-size","stroke-w\
idth"].includes(C.name))&&Ce(Ge(C.value,p),"style",C.name,N(C),"",q,F)}for(let B of["children","branches","cases","nodes"])if(Array.isArray(k[B]))for(let K of k[B])
P(K,A);for(let B of["empty","placeholder","loading","error"])k[B]&&P(k[B],A)}for(let k of y.nodes)P(k,[])}async function Bn(t,n){let a=W.default.resolve(W.default.
dirname(t),n);if(Q(r,a)||W.default.relative(u,a).split(W.default.sep).some(p=>Vt.has(p))){R(t,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await J(a);if(o!==void 0)return sn.add(a),{file:a,text:o}}function Wn(t,n=new Set){if(!t)return"scoped";if(n.has(t))return"unknown";if(n=
new Set(n).add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return Wn(t.expression,n);if(e.default.
isPropertyAccessExpression(t)&&je(t.expression,t.getSourceFile(),I)==="ViewEncapsulation"){if(t.name.text==="None")return"global";if(t.name.text==="Emulated")return"\
scoped";if(t.name.text==="ShadowDom")return"shadow"}if(e.default.isNumericLiteral(t))return t.text==="2"?"global":t.text==="3"?"shadow":t.text==="0"?"scoped":"u\
nknown";if(e.default.isIdentifier(t)){let a=I.getSymbolAtLocation(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=I.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer&&e.default.isVariableDeclarationList(o.parent)&&o.parent.flags&e.default.NodeFlags.Const)return Wn(o.initializer,
n)}return"unknown"}function Un(t){let n=new Set;for(;!n.has(t);){if(n.add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t)){t=t.expression;continue}let a=e.default.isIdentifier(t)&&j.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&a.initializer){t=a.initializer;continue}break}return t}function Ne(t){let n=I.getTypeAtLocation(t);if((n.isUnion()?n.types:
[n]).some(c=>["setProperty","cssText"].some(h=>I.getPropertyOfType(c,h)?.declarations?.some(F=>{let S=F.getSourceFile().fileName;return W.default.basename(S)===
"lib.dom.d.ts"&&le.some(T=>Q(T,S))}))))return!0;let o=Un(t);if(o!==t)return Ne(o);let p=fe(t,I);return p?.name==="style"&&Ke(p.receiver)}function Ke(t){let n=I.
getTypeAtLocation(t);if((n.isUnion()?n.types:[n]).some(p=>I.getPropertyOfType(p,"setAttribute")?.declarations?.some(c=>{let h=c.getSourceFile().fileName;return W.default.
basename(h)==="lib.dom.d.ts"&&le.some(F=>Q(F,h))})))return!0;let o=Un(t);return o!==t&&Ke(o)}function at(t){let n=I.getTypeAtLocation(t);if(n.getSymbol()?.declarations?.
some(p=>p.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(I.typeToString(n)))return!0;let o=I.getSymbolAtLocation(
e.default.isPropertyAccessExpression(t)?t.name:t)?.valueDeclaration;if(o&&(e.default.isParameter(o)||e.default.isPropertyDeclaration(o))&&o.type&&e.default.isTypeReferenceNode(
o.type)&&e.default.isIdentifier(o.type.typeName)){let p=jo(o.type.typeName,o.getSourceFile());return p?.module==="@angular/core"&&p.export==="Renderer2"}return!1}
function _e(t,n){let a=I.getTypeAtLocation(t);if((a.isUnion()?a.types:[a]).some(c=>{let h=c.getSymbol();return!!h&&(!n||n.includes(h.name))&&!!h.declarations?.some(
F=>W.default.basename(F.getSourceFile().fileName)==="lib.dom.d.ts"&&le.some(S=>Q(S,F.getSourceFile().fileName)))}))return!0;let p=Un(t);return p!==t&&_e(p,n)}function Vi(t){
if(Ke(t)||_e(t,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=I.getTypeAtLocation(
t);return(n.isUnion()?n.types:[n]).some(o=>{let p=o.getSymbol()?.name;return!!p&&p.startsWith("CSS")&&_e(t)})}function Kn(t,n=new Set){if(n.has(t))return!1;for(n=
new Set(n).add(t);e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isNonNullExpression(t);)t=t.expression;let a=j.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&e.default.isVariableDeclarationList(a.parent)&&a.parent.flags&e.default.NodeFlags.Const&&a.initializer)return Kn(a.initializer,
n);if(!e.default.isCallExpression(t))return!1;let o=fe(t.expression,I);if(!o||!_e(o.receiver)||!o.name)return!1;let p=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!t.arguments[p]&&qe(t.arguments[p],I)==="style"}function un(t){let n=j.
symbol(t);return n?.name==="Object"&&!!n.declarations?.some(a=>le.some(o=>Q(o,a.getSourceFile().fileName)))}function Ut(t){let n=fe(t.expression,I);if(n?.name!==
"assign"||!un(n.receiver)||!j.nativeIntact("Object")||t.arguments.length<2||!Ne(t.arguments[0]))return;let a=[];for(let o of t.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(o))return;for(let p of o.properties){if(!e.default.isPropertyAssignment(p))return;let c=e.default.isComputedPropertyName(p.name)?qe(p.
name.expression,I):ce(p.name);if(c===void 0)return;a.push({name:c,value:p.initializer})}}return a}let Et=!1,ze=!1,zn=new Set,mt=new Map,ln=new Set,Ri=new Map,Kt=new Map,
Tt=new Map,cn=new Map,zt=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),qt=(t,n)=>{if(!(!t||!n||t.length*
n.length>128))return[...new Map(t.flatMap(a=>n.map(o=>{let p=new Set([...a,...o]);return[[...p].sort().join(" "),p]}))).values()]},dn=t=>{if(t!==we){if(typeof t==
"string")return[new Set(t.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(t)){if(vt.has(t)){let n=t.map(dn);return n.every(a=>!!a)?n.flatMap(a=>a):
void 0}return t.reduce((n,a)=>qt(n,dn(a)),[new Set])}return t&&typeof t=="object"?Object.entries(t).reduce((n,[a,o])=>{let p=oi(o),c=Le(p.values),h=[];return(p.
dynamic||c.some(F=>!nt(F)))&&h.push(new Set),(p.dynamic||c.some(nt))&&h.push(...dn(a)),qt(n,h)},[new Set]):[new Set]}},$t=(t,n)=>{for(let a of n.selectors)t.selectors.
add(a);for(let a of n.optional)t.optional.add(a);t.classesUnknown||=n.classesUnknown,t.idUnknown||=n.idUnknown,t.classAlternatives=qt(t.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(t.keyAlternatives=[...new Set([...t.keyAlternatives??[],...n.keyAlternatives])])},qn=(t,n,a,o=!1)=>{let p=c=>{t.selectors.add(c),t.optional.
add(c)};if(n.startsWith("class.")){(a.dynamic||a.values.some(nt))&&p("."+n.slice(6));let c=[];(a.dynamic||a.values.some(h=>!nt(h)))&&c.push(new Set),(a.dynamic||
a.values.some(nt))&&c.push(new Set(["."+n.slice(6)])),t.classAlternatives=qt(t.classAlternatives,c)}else if(n==="class"||n==="ngClass"){let c=F=>{if(typeof F=="\
string")for(let S of F.split(/\s+/).filter(Boolean))p("."+S);else if(Array.isArray(F))for(let S of F)c(S);else if(F&&typeof F=="object")for(let[S,T]of Object.entries(
F))nt(T)&&c(S)};for(let F of Ye(a))c(F);t.classesUnknown||=!!a.fragments||a.dynamic&&!o;let h=Ye(a).map(dn);t.classAlternatives=qt(t.classAlternatives,!a.dynamic&&
!a.fragments&&h.every(F=>!!F)?h.flatMap(F=>F):void 0)}else if(n==="id"){for(let c of Ye(a))(typeof c=="string"||typeof c=="number")&&String(c)&&p("#"+c);t.idUnknown||=
a.dynamic||!!a.fragments}},pn=new Map,Mi=new Map,ut=t=>{let n=Mi.get(t);return n||Mi.set(t,n=zt()),n},Oi=[],kt=new Map,$n=new Map,fn=new Set,ji=new Set,Ht=(t,n,a=!1)=>{
if(zn.add(t),n||fn.add(t),n&&a){let o=cn.get(t)??new Set;o.add(n),cn.set(t,o)}},Ct=(t,n,a)=>t.set(n,t.has(n)?He([t.get(n),a]):a);v.customPropertyWrites=zn;let Gt=(t,n)=>{
t.dynamic&&(v.customPropertyWrites="unknown");for(let a of Se(t))a.startsWith("--")&&(Ht(a),n&&!n.fragments&&mt.set(a,[...mt.get(a)??[],...Se(n)]))},Bi=t=>{t.dynamic&&
(v.customPropertyWrites="unknown");for(let n of Se(t))try{Ft.default.parse(n).walkDecls(a=>{a.prop.startsWith("--")&&(Ht(a.prop),t.fragments||mt.set(a.prop,[...mt.
get(a.prop)??[],a.value]))})}catch{v.customPropertyWrites="unknown"}},lt=t=>{Et=!0,Bi(t)},Wi=t=>{let n=t.parent;return!e.default.isVariableDeclaration(n)||!e.default.
isIdentifier(n.name)||j.exported(n)||n.initializer!==t||!e.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&e.default.NodeFlags.Const)?!1:j.references(
n).every(a=>{let o=a.parent;return(e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o))&&o.expression===a||e.default.isCallExpression(
o)&&o.arguments[0]===a&&!!Ut(o)})},Hn=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),Ui=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[t]of l){let a=function(o){
if(e.default.isTypeNode(o))return;let p=fe(o,I);if(p&&Kn(p.receiver)&&j.written(o)&&(ze=!0,Po(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(p.name??"")?lt(di(o.parent)):v.customPropertyWrites="unknown"),p&&Vi(p.receiver)){if(I.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.
Unknown)&&(ze=!0,v.customPropertyWrites="unknown"),j.written(o)){let S=Ne(p.receiver)&&p.name!==void 0,T=Ke(p.receiver)&&p.name==="style";!S&&!T&&(ze=!0),_e(p.receiver,
["Attr"])&&(ze=!0,Kn(p.receiver)||(v.customPropertyWrites="unknown"))}let h=e.default.isCallExpression(o.parent)&&o.parent.expression===o,F=I.getTypeAtLocation(
o);F.getCallSignatures().length&&!Hn.has(p.name??"")&&!Ui.has(p.name??"")&&(ze=!0,_e(p.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(v.customPropertyWrites="unknown")),!h&&F.getCallSignatures().length&&Ui.has(p.name??"")&&(v.customPropertyWrites=
"unknown")}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.isCallExpression(o)||e.default.isNewExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Vi(o)){let h=o;for(;(e.default.isParenthesizedExpression(h.parent)||e.default.isAsExpression(h.
parent)||e.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let F=h.parent,S=(e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F))&&F.expression===h,T=e.default.isCallExpression(F)&&F.arguments.includes(h)&&(()=>{let w=fe(F.expression,I),x=j.symbol(F.expression);return w&&Hn.has(w.name??
"")&&_e(w.receiver)||!!x&&Hn.has(x.name)&&!!x.declarations?.some(P=>W.default.basename(P.getSourceFile().fileName)==="lib.dom.d.ts")})(),y=e.default.isCallExpression(
F)&&F.arguments[0]===h&&Ne(h)&&!!Ut(F);!S&&!T&&!y&&!Wi(h)&&(ze=!0,v.customPropertyWrites="unknown")}if(p){let h=!!(I.getTypeAtLocation(p.receiver).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)),F=p.name,S=Ne(p.receiver),T=at(p.receiver),y=Ke(p.receiver);if(F&&(["setProperty","removeProperty"].includes(F)&&(S||
h)||["setStyle","removeStyle"].includes(F)&&(T||h)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(F)&&(y||T||h))&&!(e.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(v.customPropertyWrites="\
unknown"),S&&F===void 0&&(v.customPropertyWrites="unknown"),S){let x=p.receiver.parent;(!(e.default.isPropertyAccessExpression(x)||e.default.isElementAccessExpression(
x))||x.expression!==p.receiver)&&(v.customPropertyWrites="unknown")}}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Ne(o)){let h=o;for(;(e.default.isParenthesizedExpression(h.parent)||e.default.isAsExpression(h.
parent)||e.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let F=h.parent;!((e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F))&&F.expression===h)&&!(e.default.isCallExpression(F)&&F.arguments[0]===h&&Ut(F))&&!Wi(h)&&(v.customPropertyWrites="unknown")}if(e.default.isCallExpression(o)){
let h=fe(o.expression,I);if(h){let F=h.name,S=h.receiver;_e(S)&&I.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&(ze=!0,v.customPropertyWrites=
"unknown");let T=!!(I.getTypeAtLocation(S).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown));if(F&&["setProperty","removeProperty"].includes(F)&&(Ne(
S)||T)&&Gt(j.evaluate(o.arguments[0]),F==="setProperty"&&Ne(S)?j.evaluate(o.arguments[1]):void 0),F&&["setStyle","removeStyle"].includes(F)&&(at(S)||T)&&Gt(j.evaluate(
o.arguments[1]),F==="setStyle"&&at(S)?j.evaluate(o.arguments[2]):void 0),F&&["setAttribute","removeAttribute"].includes(F)&&(Ke(S)||at(S)||T)){let y=j.evaluate(
o.arguments[at(S)?1:0]);y.dynamic?v.customPropertyWrites="unknown":Se(y).includes("style")&&(F==="removeAttribute"?Et=!0:Ke(S)||at(S)?lt(j.evaluate(o.arguments[at(
S)?2:1])):v.customPropertyWrites="unknown")}if(F&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(F)&&(Ke(S)||T)){let y=j.evaluate(o.arguments[F===
"toggleAttribute"?0:1]);y.dynamic?v.customPropertyWrites="unknown":Se(y).includes("style")&&(F==="setAttributeNS"?Ke(S)?lt(j.evaluate(o.arguments[2])):v.customPropertyWrites=
"unknown":Et=!0)}if(F&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(F)&&(Ke(S)||T)&&(F==="removeAttributeNode"?Et=!0:v.customPropertyWrites=
"unknown"),F&&["insertRule","replaceSync","replace"].includes(F)&&_e(S)&&(ze=!0,v.customPropertyWrites="unknown",Bi(j.evaluate(o.arguments[0]))),F&&_e(S,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(F)&&(ze=!0,F.startsWith("remove")?Et=!0:v.customPropertyWrites="unk\
nown"),F==="assign"&&un(S)&&o.arguments[0]&&_e(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&(ze=!0,v.customPropertyWrites="unknown"),
F==="assign"&&un(S)&&o.arguments[0]&&Ke(o.arguments[0])){j.nativeIntact("Object")||(v.customPropertyWrites="unknown");for(let y of o.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(y)){v.customPropertyWrites="unknown";continue}for(let w of y.properties){if(!e.default.isPropertyAssignment(w)){v.customPropertyWrites=
"unknown";continue}let x=e.default.isComputedPropertyName(w.name)?qe(w.name.expression,I):ce(w.name);x===void 0?v.customPropertyWrites="unknown":x==="style"&&lt(
j.evaluate(w.initializer))}}}if(F==="assign"&&un(S)&&o.arguments[0]&&Ne(o.arguments[0])){let y=Ut(o);if(!y)v.customPropertyWrites="unknown";else for(let w of y)
if(w.name==="cssText")lt(j.evaluate(w.value));else if(w.name.startsWith("--")){Ht(w.name);let x=j.evaluate(w.value);x.fragments||mt.set(w.name,[...mt.get(w.name)??
[],...Se(x)])}}}}e.default.isDeleteExpression(o)&&e.default.isElementAccessExpression(o.expression)&&Ne(o.expression.expression)&&Gt(j.evaluate(o.expression.argumentExpression));
let c=pi(o);if(c){let h=c.target,F=c.value,S=fe(h,I);S&&Ne(S.receiver)&&S.name?.startsWith("--")&&Gt({values:[S.name],dynamic:!1},F()),S?.name==="style"&&Ke(S.receiver)&&
lt(F()),S?.name==="cssText"&&Ne(S.receiver)&&lt(F()),e.default.isPropertyAccessExpression(h)&&h.name.text==="cssText"&&(Ne(h.expression)||I.getTypeAtLocation(h.
expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&lt(F()),e.default.isElementAccessExpression(h)&&Ne(h.expression)&&Gt(j.evaluate(h.argumentExpression))}
e.default.forEachChild(o,a)};var Go=a;if(!t.endsWith(".ts"))continue;let n=xe.getSourceFile(t);n&&a(n)}let Ki=new Set,_t=!1;function Yt(t,n=new Map,a,o=!1){let p=(0,te.parseTemplate)(
t,"custom-property-write-coverage");for(let y of p.styles)Ki.add(y);if((p.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(t))&&(_t=!0),p.errors?.length){v.
customPropertyWrites="unknown";return}let c=new Set,h=a&&rt(a,I),F=h&&Xe(h.expression,j),S=a?Ei(a,F):void 0;!o&&S?.incompleteModule&&(ze=!0,v.customPropertyWrites=
"unknown");function T(y,w=[],x=!1){if(!y||typeof y!="object"||c.has(y))return;c.add(y);let P=zt(),k=new Map,V=!1,D=!1,A=!1,U=!1,B=typeof y.name=="string"&&y.name!==
"ng-container"&&y.name!=="ng-template",K=new Set;typeof y.name=="string"&&K.add(y.name);let O=(M,C)=>{Ht(M,a,o),Ct(k,M,C)},N=M=>{(M.dynamic||M.values.some(C=>typeof C!=
"string"))&&(V=!0,v.customPropertyWrites="unknown");for(let C of Se(M))try{Ft.default.parse(C).walkDecls(Y=>{Y.prop.startsWith("--")&&O(Y.prop,{values:[Y.value],
dynamic:!1})})}catch{V=!0,v.customPropertyWrites="unknown"}};for(let M of B?y.attributes??[]:[]){if(M.name==="style"&&N({values:[M.value],dynamic:!1}),M.name===
"class")for(let C of M.value.split(/\s+/).filter(Boolean))K.add("."+C);M.name==="id"&&K.add("#"+M.value)}for(let M of B?y.inputs??[]:[]){if(M.type===2?qn(P,"cla\
ss."+M.name,Ge(M.value,n)):["class","ngClass","id"].includes(M.name)&&qn(P,M.name,Ge(M.value,n),No.get((M.value.ast??M.value).constructor)==="LiteralMap"),M.type===
3&&M.name.startsWith("--")){let C=Ge(M.value,n);O(M.name.replace(/^--%NS%/,"--"),{...C,values:C.values.map(Y=>typeof Y=="number"&&M.unit?`${Y}${M.unit}`:Y)})}else if(M.
name==="style")V=!0,v.customPropertyWrites="unknown",N(Ge(M.value,n));else if(M.name==="ngStyle"){V=!0,v.customPropertyWrites="unknown";let C=Ge(M.value,n);(C.dynamic||
!C.values.length||C.values.some(Y=>!Y||typeof Y!="object"||Array.isArray(Y)))&&(V=!0,v.customPropertyWrites="unknown");for(let Y of C.values)if(Y&&typeof Y=="ob\
ject"&&!Array.isArray(Y))for(let[ae,Re]of Object.entries(Y))ae.startsWith("--")&&O(ae,oi(Re))}(M.name==="class"||M.name==="ngClass"||M.type===2)&&(A=!0),M.name===
"id"&&(U=!0),D=A||U}let H={selectors:K,values:k,uncertainStyles:V,uncertainClasses:D,unknownClassNames:A,unknownId:U,ancestors:w,bindings:P,hostDetached:x};if(a){
if(o){$t(ut(a),P);let M=Tt.get(a)??new Map;for(let[C,Y]of k)Ct(M,C,Y);Tt.set(a,M)}else if(B){let M=Kt.get(a)??[];M.push(H),Kt.set(a,M)}}if(!o&&a&&y.attributes&&
y.inputs){let M=[...Ci(y,S).matches];M.some(Y=>Y.ownership==="application"&&Y.inspection==="outside")&&(ze=!0,v.customPropertyWrites="unknown",H.uncertainStyles=
H.uncertainClasses=H.unknownClassNames=H.unknownId=!0);let C=M.filter(Y=>Y.node&&S?.declarations.has(Y)&&!(Y.ownership==="application"&&Y.inspection==="outside"));
B&&C.length&&Oi.push({owner:a,subject:H,matches:C,values:k,selectors:K,state:P})}let q=y.tagName==="ng-template"?[]:B?[...w,H]:w,G=x||y.tagName==="ng-template";
for(let M of["children","branches","cases","nodes"])if(Array.isArray(y[M]))for(let C of y[M])T(C,q,G);for(let M of["empty","placeholder","loading","error"])y[M]&&
T(y[M],q,G)}for(let y of p.nodes)T(y)}let Gn=new Map,zi=new Set,mn=new Set,Ho=(t,n)=>{try{(n?si.default.parse(t):Ft.default.parse(t)).walkAtRules("property",a=>{
mn.add(a.params.trim())})}catch{}},gn=!1,qi=(t,n=!1,a=!1)=>{if(a&&zi.add(t),Gn.has(t))return;let o=[];try{let p=n?si.default.parse(t):Ft.default.parse(t);n&&p.walkAtRules(
c=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(c.name)&&(gn=!0)}),p.walkDecls(c=>{if(!c.prop.startsWith("--"))return;/\$|#\{/.
test(c.prop)&&(gn=!0);let h=c.parent?.type==="rule"?c.parent.selector:void 0,F=!0;for(let T=c.parent?.parent;T&&T.type!=="root";T=T.parent)(T.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(T.name))&&(F=!1);let S=F?h?.split(",").map(T=>T.trim()).filter(T=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(T)&&!!T)??[]:[];S.length||o.push({name:c.prop});
for(let T of S)o.push({name:c.prop,value:c.value,selector:T})}),p.walkAtRules("property",c=>{o.push({name:c.params.trim()}),mn.add(c.params.trim())})}catch{gn=!0}
Gn.set(t,o)},hn=new Set,At=new Set,Lt=new Set,Qt=new Set;for(let[t,n]of l){if(!t.endsWith(".ts"))continue;let a=xe.getSourceFile(t);if(a)for(let o of Mt(a)){let p=rt(
o,I);if(!p)continue;ln.add(o);let c=(w,x)=>{Ht(w,o,!0);let P=Tt.get(o)??new Map;Ct(P,w,x),Tt.set(o,P)};for(let w of o.members)for(let x of bt(w)){if(!e.default.
isCallExpression(x.expression))continue;let P=je(x.expression.expression,a,I);if(P!=="HostBinding"){if(!P&&I.getTypeAtLocation(x.expression.expression).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)){v.customPropertyWrites="unknown";let B=ut(o);B.classesUnknown=B.idUnknown=!0}continue}let k=fi(x.expression,w);if(k.
dynamic){v.customPropertyWrites="unknown";let B=ut(o);B.classesUnknown=B.idUnknown=!0}let V=e.default.isPropertyDeclaration(w)?j.declarationValue(w):{values:[],
dynamic:!0},D=[...new Set(Se(k))],A=ut(o),U=[];for(let B of D){let K=B,O=D.length>1?zt():A;if(qn(O,K,V),U.push(O),K.startsWith("style.--")){let[N,H]=K.slice(6).
split(".");c(N,{...V,dynamic:V.dynamic||k.dynamic||D.length>1,values:V.values.map(q=>typeof q=="number"&&H?`${q}${H}`:q)})}else if(K==="style"){v.customPropertyWrites=
"unknown";for(let N of Se(V))try{Ft.default.parse(N).walkDecls(H=>{H.prop.startsWith("--")&&c(H.prop,{values:[H.value],dynamic:!1})})}catch{v.customPropertyWrites=
"unknown"}}}D.length>1&&U.some(B=>B.selectors.size||B.classesUnknown||B.idUnknown)&&(A.keyAlternatives??=[]).push(U)}let h=Xe(p.expression,j);if(!h){v.customPropertyWrites=
"unknown";continue}let F=new Map;for(let w of o.members){let x=ce(w.name);x&&e.default.isPropertyDeclaration(w)&&w.initializer?F.set(x,w.initializer):x&&e.default.
isMethodDeclaration(w)&&e.default.isIdentifier(w.name)&&F.set(x,w.name)}let S=h.get("template");if(S){let w=j.evaluate(S);w.dynamic&&(v.customPropertyWrites="un\
known");for(let x of Se(w))Yt(x,F,o)}let T=h.get("templateUrl");if(T){let w=j.evaluate(T);w.dynamic&&(v.customPropertyWrites="unknown");for(let x of Se(w)){let P=await Bn(
t,x);P?(ji.add(P.file),Yt(P.text,F,o)):v.customPropertyWrites="unknown"}}let y=h.get("host");if(y){let w=j.evaluate(y);if(w.dynamic){v.customPropertyWrites="unk\
nown";let x=ut(o);x.classesUnknown=x.idUnknown=!0}for(let x of w.values)if(x&&typeof x=="object"&&!Array.isArray(x))for(let[P,k]of Object.entries(x)){if((P==="c\
lass"||P==="id")&&typeof k!="string"){let V=ut(o);P==="class"?V.classesUnknown=!0:V.idUnknown=!0}if((P==="class"||P==="id")&&typeof k=="string"){let V=pn.get(o)??
new Set;if(P==="class")for(let D of k.split(/\s+/).filter(Boolean))V.add("."+D);else k&&V.add("#"+k);pn.set(o,V)}P==="style"&&Yt(`<div style="${String(k).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,F,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(P)&&typeof k=="string"&&Yt(`<div ${P}="${k.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,F,o,!0)}}}}for(let[t,n]of l)t.endsWith(".html")&&!ji.has(t)&&Yt(n);for(let t of Oi){let n=new Map;for(let o of t.
matches)for(let p of pn.get(o.node)??[])t.selectors.add(p);for(let o of t.matches)if(o.kind==="directive")for(let[p,c]of Tt.get(o.node)??[])Ct(n,p,{...c,dynamic:!0,
classDomain:void 0});let a=zt();$t(a,t.state);for(let o of t.matches)$t(a,ut(o.node));Object.assign(t.state,a);for(let o of t.matches){let p=new Map;for(let[h,F]of t.
values)Ct(p,h,{...F,dynamic:!0,classDomain:void 0});for(let[h,F]of n)Ct(p,h,F);let c=kt.get(o.node)??[];c.push({id:{},values:p,selectors:new Set(t.selectors),state:a,
parent:t.owner,subject:t.subject}),kt.set(o.node,c)}n.size&&$n.set(t.values,n)}if(Et)for(let t of zn)fn.add(t);let $i=t=>!!t&&!t.dynamic&&t.values.length>0&&Le(
t.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),Pt=t=>Ye(
t).filter(n=>typeof n=="string"||typeof n=="number").map(String),Zt=t=>t?Le(t.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!t.
fragments||Pt(t).includes(n)||!Io.test(n)):[];for(let t of ln){let n=[],a={selectors:[":host"],host:!0};for(let[c,h]of Tt.get(t)??[])n.push({name:c,selector:":h\
ost",origin:a,values:Zt(h),fragments:h.fragments,wholeValues:Pt(h),complete:!ze&&$i(h)&&!(kt.get(t)??[]).some(F=>F.values.has(c))&&!fn.has(c)&&[...cn.get(c)??[]].
every(F=>F===t)});let o=Kt.get(t)??[],p=new Set(o.flatMap(c=>[...c.selectors]));for(let c of p){let h=o.filter(S=>S.selectors.has(c)||S.uncertainClasses&&(c.startsWith(
".")||c.startsWith("#"))),F=new Set(h.flatMap(S=>[...S.values.keys()]));for(let S of F){let T=!ze&&h.length>0&&h.every(y=>!y.uncertainStyles&&!y.uncertainClasses&&
$i(y.values.get(S)))&&!fn.has(S)&&!cn.get(S)?.size;for(let y of h){let w=y.values.get(S);n.push({name:S,selector:c,values:Zt(w),complete:T,fragments:w?.fragments,
wholeValues:w?Pt(w):[],subjectSelectors:[...y.selectors],partialSubject:!0,subjectClassesUnknown:y.unknownClassNames,subjectIdUnknown:y.unknownId,subjectId:y.values,
origin:{subjectId:y.values,selectors:[...y.selectors]}})}}}for(let c of o)for(let h of c.ancestors)for(let[F,S]of[...h.values,...$n.get(h.values)??[]])for(let T of c.
selectors)n.push({name:F,selector:T,values:Zt(S),fragments:S.fragments,wholeValues:Pt(S),complete:!1,subjectSelectors:[...c.selectors],partialSubject:!0,subjectClassesUnknown:c.
unknownClassNames,subjectIdUnknown:c.unknownId,subjectId:c.values,inherited:!0,origin:{subjectId:h.values,selectors:[...h.selectors]}});for(let c of o)for(let[h,
F]of $n.get(c.values)??[])for(let S of c.selectors)n.push({name:h,selector:S,values:Zt(F),fragments:F.fragments,wholeValues:Pt(F),complete:!1,subjectSelectors:[
...c.selectors],subjectId:c.values,origin:{subjectId:c.values,selectors:[...c.selectors]}});Ri.set(t,n)}for(let[t,n]of l){if(!t.endsWith(".ts"))continue;let a=xe.
getSourceFile(t);if(a)for(let o of Mt(a)){let p=rt(o,I);if(p?.kind!=="component")continue;let c=Xe(p.expression,j),h=Wn(c?.get("encapsulation"));(h==="scoped"||
h==="shadow")&&hn.add(o),h!=="unknown"&&At.add(o),h==="shadow"&&Lt.add(o),h==="unknown"&&Qt.add(o),h==="unknown"&&De(t,n,c.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let F=new Set;an.set(o,F);let S=[];Vn.set(o,S);let T=(w,x=!1)=>{S.push(
{css:w,scss:x}),Ho(w,x),h==="global"&&qi(w,x,!0);for(let P of(0,be.collectLocalClasses)(w,x))F.add(P),h==="global"&&et.add(P)},y=c?.get("styles");if(ue&&y&&j.evaluate(
y).dynamic&&(_t=!0),y)for(let w of ft(y))!Q(r,w.expression.getSourceFile().fileName)&&await jn(w.expression.getSourceFile().fileName)&&T(w.value);for(let w of["\
styleUrl","styleUrls"]){let x=c?.get(w);if(x){ue&&j.evaluate(x).dynamic&&(_t=!0);for(let P of Se(j.evaluate(x))){let k=await Bn(t,P);if(!k){_t=!0;continue}Li.set(
k.file,k.text),(h==="global"?Mn:Rn).add(k.file),T(k.text,k.file.endsWith(".scss"))}}}}}for(let[t,n]of l)if(/\.(css|scss)$/.test(t)&&(!Rn.has(t)||Mn.has(t))){qi(
n,t.endsWith(".scss"));for(let a of(0,be.collectLocalClasses)(n,t.endsWith(".scss")))et.add(a)}for(let t of Mn)for(let n of(0,be.collectLocalClasses)(Li.get(t),
t.endsWith(".scss")))et.add(n);for(let t of an.values())for(let n of et)t.add(n);let yn=ue&&W.default.resolve(u,ue.sourceRoot),_n=ue&&yn!==void 0?xo(ue,new Map(
[...l].filter(([t])=>/\.(css|scss)$/.test(t)).map(([t,n])=>[Rt(u,t),n])),[...Ki,...[...Vn.values()].flatMap(t=>t.map(n=>n.css))],v.customPropertyWrites,mn,!_t&&
i.source_roots.some(t=>Q(W.default.resolve(u,t),yn))):void 0,Hi=new Map,Gi=new Map,_i=(t,n)=>{if(!t.parent)return!0;if(!(t.subject?.hostDetached||Qt.has(t.parent)))
return Lt.has(t.parent)?n:(n?Gi:Hi).get(t.parent)};for(let t of[!1,!0]){let n=t?Gi:Hi,a=!0;for(;a;){a=!1;for(let o of ln){if(n.has(o))continue;let p=(kt.get(o)??
[]).map(h=>_i(h,t)),c=p.every(h=>h===!0)?!0:p.every(h=>h===!1)?!1:void 0;c!==void 0&&(n.set(o,c),a=!0)}}}let Yi=new Set,Qi=new WeakMap,Fn=(t,n,a)=>{if(n.keyAlternatives?.
length){let S=Qi.get(n.selectors);if(S)return S.flatMap(y=>Fn(t,y,a));let T=[{...n,keyAlternatives:void 0}];for(let y of n.keyAlternatives){let w=[],x=!1;for(let P of T)
for(let k of y){if(w.length>=128){x=!0;continue}let V=zt();$t(V,P),$t(V,k),V.keyBranch={},w.push(V)}if(T=w,x&&(v.customPropertyWrites="unknown",!Yi.has(a))){let P=a.
getSourceFile();De(P.fileName,P.text,a.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
Yi.add(a)}}return Qi.set(n.selectors,T),T.flatMap(y=>Fn(t,y,a))}let o=[...t],p=new Set([...o,...n.selectors]),c=o.filter(S=>S.startsWith(".")),h=n.classAlternatives?.
map(S=>({classes:new Set([...S,...c]),identity:S})),F=[...p].filter(S=>S.startsWith("#"));return(h?.length?h:[void 0]).flatMap(S=>(F.length>1?F:[void 0]).map(T=>{
let y=[...p].filter(x=>(!S||!x.startsWith(".")||S.classes.has(x))&&(!T||!x.startsWith("#")||x===T)),w=new Set([...n.optional].filter(x=>y.includes(x)));if([...w].
some(x=>x.startsWith(".")))for(let x of y)x.startsWith(".")&&w.add(x);if([...w].some(x=>x.startsWith("#")))for(let x of y)x.startsWith("#")&&w.add(x);return{selectors:y,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...w],classBranch:S?.identity,idBranch:T,keyBranch:n.keyBranch}}))},
Dt=new Map;function Zi(t,n=[]){let a=Dt.get(t);if(a)return a;let o=new Set(pn.get(t)),p=kt.get(t),c=(ki.get(t)??[new te.CssSelector]).map(T=>{let y=new Set;T.element&&
y.add(T.element);for(let w of T.classNames)y.add("."+w);for(let w=0;w<T.attrs.length;w+=2)T.attrs[w]==="id"&&T.attrs[w+1]&&y.add("#"+T.attrs[w+1]);return{id:{owner:t,
selector:T},values:new Map,selectors:y,state:ut(t)}}),h=128,S=(p?.length?p.every(T=>T.parent===t)?[...c,...p]:p:c).flatMap(T=>{let y=Fn([...o,...T.selectors],T.
state,t),w=Math.min(32,Math.floor(h/y.length)),x=T.parent&&T.subject&&n.length<8&&![...n,t].includes(T.parent),P=x?Zi(T.parent,[...n,t]):[],k=P.filter(D=>D.depth<
8).slice(0,w),V=!!T.parent&&(!x||k.length<P.length);return h=Math.max(0,h-k.length*y.length),(k.length?k:[void 0]).flatMap(D=>y.map(A=>{let U=D||y.length>1?{application:T.
id,parent:D?.id,variant:A}:T.id,B=K=>T.subject?.hostDetached||T.parent&&Qt.has(T.parent)?void 0:T.parent&&Lt.has(T.parent)?K:D?K?D.facts.sharedStyles:D.facts.documentStyles:
_i(T,K);return{id:U,owner:t,depth:D?D.depth+1:0,values:T.values,facts:{...A,applicationId:U,host:!0,selectors:[":host",...A.selectors],documentStyles:B(!1),sharedStyles:B(
!0),untrackedSupply:V||!T.subject?.hostDetached&&D?.facts.untrackedSupply},parent:D&&T.subject?{context:D,subject:T.subject}:void 0}}))});return Dt.set(t,S),S}for(let t of ln)
Zi(t);let Ji=(t,n)=>{let a=t.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(a.filter(o=>o.startsWith("#"))).size<=1&&a.length>0&&a.every(o=>n.selectors.includes(
o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},Xi=new Map;function Yn(t){let n=Xi.get(t);if(n)return n;let a=new Map;for(let o of Kt.
get(t.owner)??[]){let p=Fn(o.selectors,o.bindings,t.owner);a.set(o.values,p.map(c=>({...c,applicationId:t.id,hostDetached:o.hostDetached,documentStyles:o.hostDetached||
Qt.has(t.owner)?void 0:Lt.has(t.owner)?!1:t.facts.documentStyles,sharedStyles:o.hostDetached||Qt.has(t.owner)?void 0:Lt.has(t.owner)?!0:t.facts.sharedStyles,subjectId:p.
length>1?{node:o.values,variant:c}:o.values})))}for(let o of Kt.get(t.owner)??[]){let p=o.ancestors.flatMap(c=>a.get(c.values)??[]);for(let c of a.get(o.values)??
[])c.nativeAncestors=p}return Xi.set(t,a),a}let eo=new Map,to=t=>{if(!t.parent)return[];let{context:n,subject:a}=t.parent;return(Yn(n).get(a.values)??[]).filter(
o=>o.keyBranch===t.facts.keyBranch&&(!o.classBranch||!t.facts.classBranch||o.classBranch===t.facts.classBranch)&&(!o.idBranch||!t.facts.idBranch||o.idBranch===t.
facts.idBranch))},Qn=t=>{let n=eo.get(t);return n||(n=bn("",t.owner,hn.has(t.owner),[t]),eo.set(t,n)),n},Zn=new Map,no=new Map,io=new Map;for(let t of Dt.values())
for(let n of t)if(n.parent){let{context:a}=n.parent,o;if(n.facts.supply=p=>(o||(o=to(n).map(h=>(0,be.customPropertyResolver)(Qn(a),h,"incoming"))),{complete:!1,
candidates:o.map(h=>h(p)).flatMap(h=>h.candidates)}),At.has(n.owner))for(let p of to(n)){if(p.sharedStyles!==!0)continue;let c=Zn.get(p)??[];c.push(n),Zn.set(p,
c),p.sameHost=h=>({complete:!1,candidates:c.flatMap(F=>{let S=no.get(F);return S||(S=(0,be.customPropertyResolver)(Qn(F),F.facts,"own"),no.set(F,S)),S(h).candidates})})}}
for(let[t,n]of kt)if(At.has(t)){for(let a of n)if(a.parent&&a.subject)for(let o of Dt.get(a.parent)??[])for(let p of Yn(o).get(a.subject.values)??[])Zn.get(p)?.
some(c=>c.owner===t)||(p.untrackedSupply=!0)}function bn(t,n,a=!1,o){let p=[...Gn].filter(([D])=>D!==t).flatMap(([D,A])=>A.map(U=>({...U,shared:zi.has(D)}))),c=new Set(
p.map(D=>D.name)),h=gn||v.customPropertyWrites==="unknown"?"unknown":new Set([...v.customPropertyWrites??[],...c]),F=[],S=[],T=[],y=new Set,w=new Map,x=!n||!a&&
At.has(n),P=o??(n&&!x?Dt.get(n)??[]:[...Dt.values()].flat()),k=(D,A)=>!!n&&A.owner===n||(n?D.sharedStyles:D.documentStyles)===!0;for(let D of P){let A=D.id,U=D.
facts,B=Yn(D),K=k(U,D);if(!K&&![...B.values()].some(N=>N.some(H=>k(H,D))))continue;S.push(U),K&&(!n||D.owner===n)&&y.add(U);let O=a?{applicationId:A,host:!0,selectors:[
":host"]}:U;for(let N of Ri.get(D.owner)??[]){let H=N.subjectId?B.get(N.subjectId)??[void 0]:[void 0];for(let q of H){if(q?!k(q,D):!K)continue;let G=N.origin?.host?
[O]:N.origin?.subjectId===N.subjectId&&q?[q]:N.origin?.subjectId?B.get(N.origin.subjectId)??[N.origin]:[N.origin];for(let M of G)F.push({...N,applicationId:A,subjectId:q?.
subjectId??N.subjectId,subjectSelectors:q?.selectors??N.subjectSelectors,subjectClassesUnknown:q?.subjectClassesUnknown??N.subjectClassesUnknown,subjectIdUnknown:q?.
subjectIdUnknown??N.subjectIdUnknown,subjectOptionalSelectors:q?.subjectOptionalSelectors??N.subjectOptionalSelectors,complete:N.complete&&!c.has(N.name)&&(!q||
!q.subjectClassesUnknown&&!q.subjectIdUnknown&&!q.subjectOptionalSelectors?.length),origin:M?{...M,applicationId:A}:void 0})}}if(K)for(let[N,H]of D.values)F.push(
{name:N,selector:":host",applicationId:A,origin:O,incomingHost:!0,values:Zt(H),fragments:H.fragments,wholeValues:Pt(H),complete:!1});for(let N of B.values())for(let H of N)
if(k(H,D)){T.push(H),D.owner!==n&&!H.hostDetached&&At.has(D.owner)&&w.set(H,q=>{let G=io.get(D);return G||(G=(0,be.customPropertyResolver)(Qn(D),D.facts),io.set(
D,G)),G(q)});for(let q of p)if((q.shared?H.sharedStyles:H.documentStyles)===!0&&q.selector&&q.value!==void 0&&Ji(q.selector,H))for(let G of H.selectors)F.push({
name:q.name,selector:G,values:[q.value],applicationId:A,complete:!1,subjectSelectors:H.selectors,subjectClassesUnknown:H.subjectClassesUnknown,subjectIdUnknown:H.
subjectIdUnknown,subjectOptionalSelectors:H.subjectOptionalSelectors,subjectId:H.subjectId,origin:H})}if(K)for(let N of p)(N.shared?U.sharedStyles:U.documentStyles)===
!0&&N.selector&&N.value!==void 0&&Ji(N.selector,U)&&F.push({name:N.name,selector:":host",applicationId:A,origin:O,values:[N.value],complete:!1})}if(!n)for(let D of p)
D.selector&&D.value!==void 0&&F.push({name:D.name,selector:D.selector,values:[D.value],complete:!1});let V=yn&&n&&Q(yn,n.getSourceFile().fileName)&&At.has(n)&&!Lt.
has(n);return{...v,documentProperties:V?_n?.lookup:void 0,customPropertyWrites:h,customPropertyValues:n?mt:v.customPropertyValues,registeredCustomProperties:mn,
scopedCustomProperties:F,componentStyles:a,hostSubjects:S,hostConsumers:y,nativeSubjects:T,hostInheritance:w,siblingStyles:n?Vn.get(n)?.filter(D=>D.css!==t):void 0}}
for(let[t,n]of[...l]){let o=function(y,w,x,P=et){let k=j.evaluate(w),V=Se(k),D=L(t,n,y.getStart());for(let A of V)A==="style"?Ce(j.evaluate(x),"css","style",D,"",
v,P):A==="class"?Ce(j.evaluate(x),"class","class",D,"",v,P):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes(A)&&Ce(j.evaluate(x),"style",A,D);k.dynamic&&De(t,n,y.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},p=function(y){return e.default.isPropertyAccessExpression(y)&&y.name.text==="style"&&!!(I.getTypeAtLocation(y).flags&(e.default.TypeFlags.
Any|e.default.TypeFlags.Unknown))},c=function(y,w,x){let P=I.getNonNullableType(I.getTypeAtLocation(w));I.getPropertyOfType(P,"finished")?.declarations?.some(V=>{
let D=V.getSourceFile().fileName;return e.default.isInterfaceDeclaration(V.parent)&&V.parent.name.text==="Animation"&&W.default.basename(D)==="lib.dom.d.ts"&&le.
some(A=>Q(A,D))})&&(x&&I.getTypeAtLocation(x).flags&(e.default.TypeFlags.Null|e.default.TypeFlags.Undefined)||(s++,E($e(L(t,n,y.getStart()),"unresolved","warnin\
g","Review how DOM animation completion is used. The callback or following code may only update presentation.","Verify save and approval outcomes independently \
of animation completion, cancellation and reduced motion."))))},h=function(y,w,x){let P=fe(Ue(w),I);P?.name==="finished"&&c(y,P.receiver,x)},F=function(y){let w=Ue(
y.expression),x=fe(w,I);if(!x)return;let{name:P,receiver:k}=x;P==="then"&&y.arguments[0]&&h(y,k,y.arguments[0]),P==="addEventListener"&&y.arguments[0]&&y.arguments[1]&&
qe(y.arguments[0],I)==="finish"&&c(y,k,y.arguments[1]),P==="animate"&&y.arguments[1]&&Pi(k)&&qo(y.arguments[1],L(t,n,y.getStart()))},S=function(y,w=et){if(e.default.
isClassDeclaration(y)&&(w=an.get(y)??et),e.default.isAwaitExpression(y)&&h(y,y.expression),e.default.isCallExpression(y)&&F(y),e.default.isBinaryExpression(y)&&
[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.SyntaxKind.AmpersandAmpersandEqualsToken].
includes(y.operatorToken.kind)){let P=fe(Ue(y.left),I);P?.name==="onfinish"&&c(y,P.receiver,y.right)}let x=pi(y);if(x){let P=x.target,k=x.value;if(Ne(P))Ce(k(),
"css","style",L(t,n,y.getStart()));else if(e.default.isPropertyAccessExpression(P)&&Ne(P.expression))Ce(k(),P.name.text==="cssText"?"css":"style",P.name.text.replace(
/[A-Z]/g,V=>"-"+V.toLowerCase()),L(t,n,y.getStart()));else if(e.default.isElementAccessExpression(P)&&Ne(P.expression)){let V=j.evaluate(P.argumentExpression),D=Se(
V);for(let A of new Set(D))Ce(k(),A==="cssText"?"css":"style",A,L(t,n,y.getStart()));(V.dynamic||!D.length)&&De(t,n,y.getStart(),"Dynamic DOM style property can\
not be fully resolved; known names were inspected.")}else(e.default.isPropertyAccessExpression(P)||e.default.isElementAccessExpression(P))&&p(P.expression)&&De(
t,n,y.getStart(),"DOM style target type is unavailable; this style assignment requires manual review.")}if(e.default.isCallExpression(y)&&fe(y.expression,I)){let P=fe(
y.expression,I),k=P.receiver,V=P.name,D=Ut(y);if(D)for(let A of D)Ce(j.evaluate(A.value),A.name==="cssText"?"css":"style",A.name.replace(/[A-Z]/g,U=>"-"+U.toLowerCase()),
L(t,n,y.getStart()));if(V&&["insertRule","replaceSync","replace"].includes(V)&&_e(k)&&Ce(j.evaluate(y.arguments[0]),"css","style",L(t,n,y.getStart())),V==="setA\
ttributeNS"&&Ke(k)&&o(y,y.arguments[1],y.arguments[2],w),V==="setAttribute"&&(Ke(k)?o(y,y.arguments[0],y.arguments[1],w):at(k)&&o(y,y.arguments[1],y.arguments[2],
w)),V==="setProperty"&&Ne(k)){let A=j.evaluate(y.arguments[0]),U=Se(A);for(let B of new Set(U))Ce(j.evaluate(y.arguments[1]),"style",B,L(t,n,y.getStart()));(A.dynamic||
!U.length)&&De(t,n,y.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}if(V==="setProperty"&&!Ne(k)&&p(k)&&De(t,n,y.
getStart(),"DOM style target type is unavailable; this setProperty call requires manual review."),V==="setStyle"&&at(k)){let A=j.evaluate(y.arguments[1]),U=Se(A);
for(let B of new Set(U))Ce(j.evaluate(y.arguments[2]),"style",B,L(t,n,y.getStart()));(A.dynamic||!U.length)&&De(t,n,y.getStart(),"Dynamic Renderer2 style proper\
ty cannot be fully resolved; known names were inspected.")}V&&["setOption","setPaintProperty"].includes(V)&&De(t,n,y.getStart(),"Styling inside an external rend\
ering engine requires manual review.")}e.default.forEachChild(y,P=>S(P,w))};var ys=o,Fs=p,bs=c,vs=h,Ss=F,Go=S;if(!t.endsWith(".ts"))continue;let a=xe.getSourceFile(
t);if(a){for(let y of Mt(a)){let w=rt(y,I);if(!w)continue;let x=an.get(y)??et,P=Cn(w.expression),k=Xe(P,j);if(!k){De(t,n,w.expression.getStart(),"Angular decora\
tor metadata cannot be resolved statically.");continue}e.default.isObjectLiteralExpression(P)&&P.properties.some(O=>!e.default.isShorthandPropertyAssignment(O)&&
(!e.default.isPropertyAssignment(O)||!ce(O.name)))&&De(t,n,w.expression.getStart(),"Angular metadata includes unsupported spread or computed fields.");let V=new Map;
for(let O of y.members){let N=ce(O.name);N&&e.default.isPropertyDeclaration(O)&&O.initializer?V.set(N,O.initializer):N&&e.default.isMethodDeclaration(O)&&e.default.
isIdentifier(O.name)&&V.set(N,O.name)}let D=(O,N=new Set)=>{if(N.has(O)){De(t,n,O.getStart(),"Cyclic Angular import metadata cannot be resolved.");return}if(N=new Set(
N).add(O),e.default.isArrayLiteralExpression(O)){for(let C of O.elements)D(e.default.isSpreadElement(C)?C.expression:C,N);return}let H=bi(O);if(H){D(H,N);return}
let q=Bt(j.symbol(O)),G=q?.valueDeclaration??q?.declarations?.[0],M=vi(G);if(M){D(M,N);return}G&&e.default.isClassDeclaration(G)&&(rt(G,I)||Nn(G)||yi(G)||G.members.
some(C=>["\u0275cmp","\u0275dir","\u0275mod"].includes(ce(C.name)??"")))||E($e(L(t,n,O.getStart()),"unresolved","warning","Imported Angular declaration/module m\
etadata is unavailable; attribute directive coverage is incomplete.",In))},A=k.get("imports");A&&D(A);let U=Ei(y,k);w.kind==="component"&&U.incompleteModule&&E(
$e(L(t,n,(A??k.get("standalone")??w.expression).getStart()),"source-error","error","Angular NgModule scope is incomplete, so directive coverage cannot be establ\
ished.","Include the declaring module in checks.source_roots and use statically resolvable NgModule imports and exports."));let B=k.get("selector");B&&j.evaluate(
B).dynamic&&De(t,n,B.getStart(),"Angular selector cannot be fully resolved.");for(let O of["template","styles","templateUrl","styleUrl","styleUrls"]){let N=k.get(
O);if(!N)continue;let H=j.evaluate(N);H.dynamic&&De(t,n,N.getStart(),`Angular ${O} cannot be fully resolved.`);for(let q of Se(H))if(O==="template"){let G=Wt(N,
q),M=G?.getSourceFile();if(M&&(Q(r,M.fileName)||!await jn(M.fileName)))continue;rn(M?.fileName??t,M?.text??n,q,N.getStart(),V,U,G?Di(G):void 0,x,y)}else if(O!==
"styles"){let G=await Bn(t,q);if(G)if(O==="templateUrl")rn(G.file,G.text,G.text,0,V,U,void 0,x,y);else{let M=`${G.file}:${t}:${y.getStart()}`;Ai.has(M)||(Ai.add(
M),(0,be.checkCSS)(G.text,L(G.file,G.text),bn(G.text,y,hn.has(y)),G.file.endsWith(".scss")))}}if(O==="styles")for(let q of ft(N)){let G=q.expression.getSourceFile();
if(Q(r,G.fileName)||!await jn(G.fileName))continue;let M=Wt(q.expression,q.value),C=M?.getStart()??q.expression.getStart(),Y=`${G.fileName}:${C}:${q.value}:${t}\
:${y.getStart()}`;if(Ni.has(Y))continue;Ni.add(Y);let ae=M?Di(M):void 0,Re={...bn(q.value,y,hn.has(y)),emit:gt=>{let tt=gt;if(ae){let vn=q.value.split(`
`).slice(0,gt.line-1).reduce((Xt,en)=>Xt+en.length+1,0)+gt.column-1,Je=G.text.slice(0,ae(vn));tt={...gt,line:Je.split(`
`).length,column:Je.length-Je.lastIndexOf(`
`)}}v.emit(q.fragments&&tt.rule==="parse-error"?{...tt,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+tt.message}:tt)}};
(0,be.checkCSS)(q.value,M?L(G.fileName,q.value):L(G.fileName,G.text,C),Re)}}let K=k.get("host");if(K){let O=j.evaluate(K);O.dynamic&&De(t,n,K.getStart(),"Angula\
r host metadata cannot be fully resolved.");for(let N of O.values)if(N&&typeof N=="object"&&!Array.isArray(N))for(let[H,q]of Object.entries(N)){let G=L(t,n,K.getStart());
H==="class"?Ce({values:[q],dynamic:q===we},"class","",G,"",v,x):H==="style"?Ce({values:[q],dynamic:q===we},"css","",G,"",v,x):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test(H)&&(typeof q=="string"?rn(t,n,`<div ${H}="${q.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,K.getStart(),V,U,void 0,x,y,!0):De(t,n,K.getStart(),
`Cannot resolve host binding ${H}.`))}}for(let O of y.members)for(let N of bt(O)){if(!e.default.isCallExpression(N.expression))continue;let H=je(N.expression.expression,
a,I);if(H!=="HostBinding"){!H&&I.getTypeAtLocation(N.expression.expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&De(t,n,O.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let q=fi(N.expression,O),G=L(t,n,O.getStart());(q.dynamic||!q.values.
length)&&De(t,n,O.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let M of new Set(Se(q))){let C=M;if(C==="class"||
C==="style"||C.startsWith("style.")||C.startsWith("class."))if(C.startsWith("class.")){let Y=e.default.isPropertyDeclaration(O)&&O.modifiers?.some(ae=>ae.kind===
e.default.SyntaxKind.ReadonlyKeyword)?j.evaluate(O.initializer):void 0;(!Y||Y.dynamic||Y.values.some(nt))&&(0,be.checkClasses)(C.slice(6),G,v,x)}else if(e.default.
isPropertyDeclaration(O)){let[Y,ae]=C.startsWith("style.")?C.slice(6).split("."):["",""];Ce(j.declarationValue(O),C==="class"?"class":C==="style"?"css":"style",
Y,G,ae,v,x)}else De(t,n,O.getStart(),`Computed HostBinding ${C} cannot be resolved.`)}}}S(a)}}for(let[t,n]of l)if(!sn.has(t)&&(t.endsWith(".html")&&rn(t,n,n,0),
/\.(css|scss)$/.test(t))){let a=bn(n);_n?.partials.has(Rt(u,t))&&!Rn.has(t)&&(a.documentProperties=_n.lookup),(0,be.checkCSS)(n,L(t,n),a,t.endsWith(".scss"))}if($)
for(let[t,n]of l){if(!t.endsWith(".ts"))continue;let a=xe.getSourceFile(t);a&&$.typescript(a,I,Z(t,n,n,o=>o),ui)}let Jn=new Set;for(let t of i.exceptions){let n=d.
filter(a=>a.file===t.file&&a.rule===t.rule&&(a.rule.startsWith("i18n-")?a.source===t.source:a.source.includes(t.source))&&(t.line===void 0||a.line===t.line)&&(t.
column===void 0||a.column===t.column));if(!(0,Ae.isExceptableRule)(t.rule)||n.length!==1||Jn.has(n[0]))R(W.default.resolve(u,t.file),"exception-error",`Exceptio\
n must match exactly one unsuppressed diagnostic: ${t.rule} (${n.length} matches).`,t.source);else{let a=n[0];Jn.add(a);let{baseline_context:o,baseline_subject:p,
...c}=a;m.push({...c,exception:t.reason})}}let Jt;if(f.baselinePath!==void 0){let t=W.default.resolve(u,f.baselinePath);if(W.default.isAbsolute(f.baselinePath)||
f.baselinePath.split("/").some(n=>!n||n==="."||n===".."||Vt.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(f.baselinePath))R(t,"baseline-error","Use a normalized proj\
ect-relative path for the diagnostic baseline.");else{let n=await J(t);if(n!==void 0)try{Jt=(0,Ae.readBaseline)(n)}catch(a){R(t,"baseline-error",`Cannot use sou\
rce baseline: ${a.message}`)}}}let Xn=[],ct=[];for(let t of d){if(Jn.has(t))continue;if(t.severity!=="error"||!(0,Ae.isExceptableRule)(t.rule)){ct.push(t);continue}
let n=xe.getSourceFile(W.default.resolve(u,t.file)),a=n?(0,Ae.typescriptBaselineContext)(n,t.line,t.column):[],o=t.baseline_subject?(0,Ae.withBaselineContext)(t,
...a):{...t,baseline_context:null};if(!Jt||!o.baseline_context){ct.push(o);continue}let p=(0,Ae.fingerprint)(o),c=Jt.get(p)??0;c>0?(Jt.set(p,c-1),Xn.push(o)):ct.
push(o)}let ei=(t,n)=>t.file.localeCompare(n.file)||t.line-n.line||t.column-n.column||t.rule.localeCompare(n.rule)||t.message.localeCompare(n.message);ct.sort(ei),
m.sort(ei),Xn.sort(ei);let oo=!ct.some(t=>t.severity==="error");return{status:oo?ct.length?"warnings":"passed":"failed",valid:oo,files:l.size+[...sn].filter(t=>!Me(
t)).length,checked:s,diagnostics:ct,exceptions:m,source_roots:i.source_roots,...(0,Vo.propertyWarnings)(ct,b),...Jt?{existing_diagnostics:Xn}:{},...se.length?{excluded_projects:se}:
{}}}0&&(module.exports={angularDeclarations,checkSources});
