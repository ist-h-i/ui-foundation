"use strict";var ta=Object.create;var En=Object.defineProperty;var na=Object.getOwnPropertyDescriptor;var ia=Object.getOwnPropertyNames;var oa=Object.getPrototypeOf,aa=Object.prototype.hasOwnProperty;var Tn=(f,i)=>()=>{try{return i||f((i={exports:{}}).exports,i),i.exports}catch(u){throw i=0,u}},sa=(f,i)=>{for(var u in i)En(f,u,{get:i[u],enumerable:!0})},go=(f,i,u,r)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let c of ia(i))!aa.call(f,c)&&c!==u&&En(f,c,{get:()=>i[c],enumerable:!(r=na(i,c))||r.enumerable});return f};var Ke=(f,i,u)=>(u=f!=null?ta(oa(f)):{},go(i||!f||!f.__esModule?En(u,"default",{value:f,enumerable:!0}):u,f)),ra=f=>go(En({},"__esModule",{value:!0}),f);var un=Tn((Va,ho)=>{ho.exports=require("./runtime.cjs").compiler("typescript")});var Cn=Tn((Ra,yo)=>{yo.exports=require("./vendor/postcss.cjs").postcss});var ui=Tn((Ma,Fo)=>{Fo.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var vo=Tn((Oa,bo)=>{bo.exports=require("./runtime.cjs").compiler("@angular/compiler")});var wa={};sa(wa,{angularDeclarations:()=>Sa,checkSources:()=>xa});module.exports=ra(wa);var wt=Ke(require("node:fs/promises"),1),je=Ke(require("node:fs"),1),K=Ke(require("node:path"),1),
e=Ke(un(),1),kt=Ke(Cn(),1),pi=Ke(ui(),1),oe=Ke(vo(),1),Ee=require("./styles.cjs");var So=require("./vendor/tailwindcss.cjs"),xo=Ke(Cn(),1),wo=Ke(require("./vendor/postcss-selector-parser.cjs"),1),An=Ke(require("./vendor/postcss-value-parser.cjs"),1),
ko=require("./styles.cjs"),ua;function Eo(){return ua??=(async()=>{let f=await(0,So.__unstable__loadDesignSystem)(""),i=[...f.utilities.keys("static"),...f.utilities.
keys("functional"),...(0,ko.fallbackUtilityRoots)()],u=new Map;return Object.assign(r=>{if(u.has(r))return u.get(r);let c=f.candidatesToCss([r])[0];if(!c){u.set(
r,void 0);return}let d=xo.default.parse(c),m=[];d.walkDecls(U=>{let $=U.parent;for(;$;){if($.type==="rule"){let ee=!1;if((0,wo.default)(ue=>ue.walkClasses(ne=>{
ne.value===r&&(ee=!0)})).processSync($.selector),ee){m.push(U);break}}$=$.parent}});let a=f.parseCandidate(r)[0],g=a?.kind==="arbitrary"?a.value:a?.kind==="func\
tional"&&a.value?.kind==="arbitrary"?a.value.value:void 0,E=new Set,b=a?.kind==="functional"||a?.kind==="arbitrary"?a.modifier:void 0,v=[g,b?.kind==="arbitrary"?
b.value:void 0].filter(U=>U!==void 0).join(" ");(0,An.default)(v).walk(U=>{if(U.type==="function"&&U.value==="var"){let $=U.nodes.find(ee=>ee.type==="word")?.value;
$&&E.add($)}});let D=new Map(m.filter(U=>U.prop.startsWith("--tw-")).map(U=>[U.prop,U.value])),j=(U,$=new Set)=>{let ee=(0,An.default)(U);return ee.walk(ue=>{if(ue.
type!=="function"||ue.value!=="var")return;let ne=ue.nodes.find(ge=>ge.type==="word")?.value;if(!ne?.startsWith("--tw-")||E.has(ne))return;let ce=ue.nodes.findIndex(
ge=>ge.type==="div"&&ge.value===","),re=ce<0?"":An.default.stringify(ue.nodes.slice(ce+1)),le=$.has(ne)?"":j(D.get(ne)??re,new Set([...$,ne]));return Object.assign(
ue,{type:"word",value:le}),!1}),ee.toString()},te=[];for(let U of m){if(U.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(U.value)&&m.some(ee=>/^--tw-mask-.*-(size|position|color)$/.
test(ee.prop)))continue;if(!U.prop.startsWith("--tw-")){te.push([U.prop,j(U.value)]);continue}let $;if(/^--tw-gradient-(from|via|to)$/.test(U.prop))$="color";else if(U.
prop.endsWith("-color"))$="color";else if(/^--tw-mask-.*-position$/.test(U.prop))$="mask-position";else if(/^--tw-mask-.*-size$/.test(U.prop))$="mask-size";else if(/^--tw-gradient-.*-position$/.
test(U.prop))$="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(U.prop)&&g!==void 0){te.push(["outline-width",g]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(U.prop)?$=U.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(U.prop)?$="transform":U.prop==="--tw-font-weight"?$="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(U.prop)?$="box-shadow":U.prop==="--tw-text-shadow"?$="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(U.prop)&&($="filter");$&&te.push([$,j(U.value)])}return u.set(r,te),te},{disjointClassPrefix:r=>{if(!/^[a-z]+-$/.test(r))return!1;let c=r.slice(0,-1);return!i.
some(d=>d===c||d.startsWith(`${c}-`))},variantThresholds:r=>{let c=f.parseVariant(r);for(;c?.kind==="compound";)c=c.variant;return c?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(c.root)&&c.value?.kind==="arbitrary"?[c.value.value]:[]}})})()}var ae=Ke(un(),1),ze=f=>{for(;ae.default.isParenthesizedExpression(f)||ae.default.isAsExpression(f)||ae.default.isTypeAssertionExpression(f)||ae.default.isNonNullExpression(
f)||ae.default.isSatisfiesExpression(f);)f=f.expression;return f};function li(f){let i=ze(f);return ae.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&ae.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===ae.default.SyntaxKind.ThisKeyword&&!i.
expression.questionDotToken?i:void 0}function la(f,i){let u=li(f),r=li(i);return!!u&&!!r&&u.expression.name.text===r.expression.name.text}function ca(f){return ae.default.
isBlock(f)?f.statements.length===1&&ae.default.isReturnStatement(f.statements[0])&&f.statements[0].expression?ze(f.statements[0].expression):void 0:ze(f)}function ln(f,i){
let u=ze(f);return ae.default.isIdentifier(u)&&u.text===i}function Bt(f,i){let u=ze(f);return ae.default.isBinaryExpression(u)&&u.operatorToken.kind===i?u:void 0}
function ci(f,i){let u=ze(f);return ae.default.isStringLiteralLike(u)&&u.text===i}function To(f){return ze(f).kind===ae.default.SyntaxKind.NullKeyword}function da(f,i){
if(!ae.default.isIfStatement(f)||f.elseStatement)return!1;let u=Bt(f.expression,ae.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Bt(u.left,ae.default.SyntaxKind.
EqualsEqualsToken),c=Bt(u.right,ae.default.SyntaxKind.EqualsEqualsEqualsToken),d=ae.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.
statements[0]:f.thenStatement;return!!r&&ln(r.left,i)&&To(r.right)&&!!c&&ln(c.left,i)&&ci(c.right,"")&&ae.default.isReturnStatement(d)&&!!d.expression&&ci(d.expression,
"")}function pa(f){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(f.text);if(!i)return!1;let u=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
r=i[1];for(let c=0;c<r.length;c++){let d=r[c];if(!u.has(d))return!1;if(r[c+1]==="-"&&c+2<r.length){let m=r[c+2],a=d.charCodeAt(0),g=m.charCodeAt(0);if(a>g)return!1;
for(let E=a;E<=g;E++)if(!u.has(String.fromCharCode(E)))return!1;c+=2}}return!0}function fa(f,i){if(!ae.default.isIfStatement(f)||f.elseStatement)return!1;let u=Bt(
f.expression,ae.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Bt(u.left,ae.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!r||!ae.default.isTypeOfExpression(
ze(r.left))||!ln(ze(r.left).expression,i)||!ci(r.right,"string"))return!1;let c=ze(u.right);if(!ae.default.isPrefixUnaryExpression(c)||c.operator!==ae.default.SyntaxKind.
ExclamationToken)return!1;let d=ze(c.operand);if(!ae.default.isCallExpression(d)||d.arguments.length!==1||!ln(d.arguments[0],i)||d.questionDotToken||!ae.default.
isPropertyAccessExpression(d.expression)||d.expression.name.text!=="test")return!1;let m=ze(d.expression.expression);if(!ae.default.isRegularExpressionLiteral(m)||
!pa(m))return!1;let a=ae.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.statements[0]:f.thenStatement;return ae.default.
isThrowStatement(a)}function ma(f,i){if(!ae.default.isBlock(f))return!1;let u=f.statements;if(u.length!==3&&u.length!==4)return!1;let r=u[0];if(!ae.default.isVariableStatement(
r)||!(r.declarationList.flags&ae.default.NodeFlags.Const)||r.declarationList.declarations.length!==1)return!1;let c=r.declarationList.declarations[0];if(!ae.default.
isIdentifier(c.name)||!c.initializer||!i.isTrustedInputRead(ze(c.initializer)))return!1;let d=c.name.text,m=1;if(u.length===4&&!da(u[m++],d)||!fa(u[m++],d))return!1;
let a=u[m];return ae.default.isReturnStatement(a)&&!!a.expression&&ln(a.expression,d)}function Co(f,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)
return!1;let u=ca(f);if(!u||!ae.default.isConditionalExpression(u)||!To(u.whenFalse))return!1;let r=li(u.condition),c=Bt(u.whenTrue,ae.default.SyntaxKind.PlusToken);
if(!r||!c||!la(r,c.right)||!ae.default.isStringLiteralLike(ze(c.left)))return!1;let d=ze(c.left).text;if(!i.utilities.disjointClassPrefix(d))return!1;let m=i.resolveComputed(
r);return!!m&&ma(m,i)}var Kt=Ke(require("node:path"),1),Ao=Ke(Cn(),1),Lo=Ke(ui(),1);function Po(f,i,u,r,c,d){let m=new Set(f.entries);if(![...m].some($=>i.has($)))return;let a=new Set,g=new Map,E=new Set,b=new Set,v=new Set(c),D=d&&r!=="unknown"&&
f.entries.every($=>i.has($));function j($,ee,ue){try{let ne=ue?Lo.default.parse($):Ao.default.parse($);/\$|#\{|\\/.test($)&&(D=!1),ne.walkAtRules(ce=>{if(ce.name.
toLowerCase()==="property"&&v.add(ce.params.trim()),m.has(ee)&&ue&&ce.parent===ne&&ce.name==="use"){let re=/^(['"])(\.\/[\w/-]+)\1$/.exec(ce.params);if(re){let le=Kt.default.
posix.join(Kt.default.posix.dirname(ee),re[2]),ge=Kt.default.posix.join(Kt.default.posix.dirname(le),"_"+Kt.default.posix.basename(le)+".scss");i.has(ge)&&!i.has(
le+".scss")&&a.add(ge)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(ce.name)&&(D=!1)}),ne.walkDecls(ce=>{let re=ce.prop;if(!re.startsWith(
"--"))return;let le=ce.parent;if(!m.has(ee)||le?.type!=="rule"||le.parent!==ne||le.selector!==":root"){b.add(re);return}g.has(re)&&E.add(re);let ge=ce.source.start;
g.set(re,{value:ce.value.trim(),root:{name:re,file:ee,line:ge.line,column:ge.column}})})}catch{D=!1}}for(let[$,ee]of i)j(ee,$,$.endsWith(".scss"));for(let $ of u)
j($,"",!0);let te=$=>{let ee=g.get($),ue=ee?.value;return!ee||!ue||E.has($)||v.has($)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(ue)||/\$|#\{|\\/.
test(ue)?{complete:!1,candidates:[]}:{complete:D&&!b.has($)&&r!=="unknown"&&!r.has($),candidates:[{value:ue,resolve:te,root:ee.root}]}};return{lookup:$=>b.has($)||
r!=="unknown"&&r.has($)?{complete:!1,candidates:[]}:te($),partials:a}}var Uo=require("./report.cjs");var xt=Ke(require("node:path"),1),ve=Ke(un(),1);var ga=["circle-check","circle-alert","info","search","x","chevron-right","chevron-down","copy","calendar","menu","plus","loader-circle"],Do=[...ga,"folder"],No="\
icons/lucide.ts";var Ln={basic:["action-control","core","forms","interaction","layout","disclosure","step-navigation","page-frame","navigation","async-region","execution","feedb\
ack","data-table","selection","display","file-upload","dialog","dialog-variants","action-tools","navigation-menus","containers","popup","notification","overlay",
"drawer","action-feedback","notification-center","tour","overlays","notices","content","form-controls","date-controls","form-workflow","filters","collections","\
sortable-list","motion","playback-model","playback","playback-editor","playback-media","playback-drawing","drawing-model","drawing","drawing-layout","drawing-to\
ols","drawing-canvas","trees","advanced-table","media","boards","file-browser","messaging","feature-models"],specialist:["map","chart","gantt","pdf-viewer","spr\
eadsheet","scheduler","agenda","code-editor","rich-text-editor","markdown-editor","diff-viewer","json-viewer","qr-code","barcode"],named:{overlay:["OverlayHost",
"OverlayRegistry","OverlayPlacement","OverlayCloseReason"],dialog:["Dialog","DialogTemplate","DialogCloseRequest","DialogCloseReason","DialogResult","DialogCont\
ext"]}};var Io=Ln.named;function Vo(f){return["icons.ts","icons/defaults.ts",...Do.map(i=>`icons/${i}.ts`),...Ln.basic.map(i=>i+".ts"),...f.icons?.lucide_interop?[No]:[],
...Ln.specialist.map(i=>i+".ts"),"index.ts"]}function Ro(f){let{angularOutput:i,config:u,compilerHost:r,compilerOptions:c,resolutionCache:d,checker:m,fileKey:a,within:g,projectPath:E,resolveModule:b,warn:v}=f,
D=Vo(u).map(re=>xt.default.join(i,re)),j=new Set(D.map(a)),te=a(xt.default.join(i,"index.ts")),U=new Map(Object.entries(Io).map(([re,le])=>[a(xt.default.join(i,
re+".ts")),new Set(le)]));function $(re,le){return ee(re.text,le,re)}function ee(re,le,ge){return b(re,le,ge)?.resolvedFileName}let ue;function ne(){if(ue)return ue;
ue=new Map;let re=new Map;function le(de){let Y=a(de),ie=re.get(Y);if(ie)return ie;let be=[];if(re.set(Y,be),!r.fileExists(de))return be;let Se=r.readFile(de);if(Se===
void 0)return be;let he=ve.default.createSourceFile(de,Se,{languageVersion:ve.default.ScriptTarget.Latest,impliedNodeFormat:ve.default.getImpliedNodeFormatForFile(
de,d.getPackageJsonInfoCache(),r,c)},!0);for(let xe of he.statements){if(!ve.default.isExportDeclaration(xe)||!xe.moduleSpecifier||!ve.default.isStringLiteralLike(
xe.moduleSpecifier)||xe.exportClause&&!ve.default.isNamedExports(xe.exportClause))continue;let Pe=$(xe.moduleSpecifier,he);!Pe||!g(i,Pe)||be.push({target:Pe,names:xe.
exportClause&&new Map(xe.exportClause.elements.map(Te=>[Te.name.text,(Te.propertyName??Te.name).text]))})}return be}for(let de of D){let be=function(Se,he,xe){let Pe=a(
Se),Te=Y.get(Pe);Te||(Te=new Map,Y.set(Pe,Te)),(he===xe||!Te.has(he))&&Te.set(he,xe)};var ge=be;let Y=new Map,ie=U.get(a(de));for(let{target:Se,names:he}of le(de))
if(he){for(let[xe,Pe]of he)if(!(ie&&!ie.has(xe))){be(Se,Pe,xe);for(let Te of le(Se)){let ut=Te.names?Te.names.get(Pe):Pe;ut&&be(Te.target,ut,xe)}}}ue.set(de,Y)}
return ue}function ce(re,le,ge){let de=m.getSymbolAtLocation(re),Y=[];if(de&&de.flags&ve.default.SymbolFlags.Module)for(let ie of m.getExportsOfModule(de)){if(!le.
includes(ie.name))continue;let be=ie.flags&ve.default.SymbolFlags.Alias?m.getAliasedSymbol(ie):ie,Se=be.declarations?.[0]?.getSourceFile().fileName;Se&&g(i,Se)&&
a(Se)!==ge&&Y.push({imported:ie.name,original:be.name,key:a(Se)})}return Y}return function(le){function ge(Y,ie=[],be=!1){let Se=b(Y.text,le,Y);be||f.reviewValueImport(
le,Y,Se);let he=Se?.resolvedFileName;if(!he||!g(i,he))return;let xe=a(he);if(j.has(xe)){let Te=U.get(xe);if(!Te||ie.length&&ie.every(ut=>Te.has(ut)))return;v(le,
Y,`Only named public exports are supported from ${E(he)}.`,`Use named imports or re-exports of: ${[...Te].join(", ")}.`);return}let Pe="Use a public API where a\
vailable, or request a public export for this dependency.";if(ie.length){let Te=new Map,ut=ce(Y,ie,xe),Ct;for(let[fe,qe]of ne()){let Ue=a(fe),He=U.get(Ue),De=new Map(
qe.get(xe));for(let{imported:Ae,original:I,key:B}of ut){let nt=B===Ue?I:qe.get(B)?.get(I);nt&&(!He||He.has(nt))&&!De.has(Ae)&&De.set(Ae,nt)}if(!ie.some(Ae=>De.has(
Ae)))continue;let tt=xt.default.relative(xt.default.dirname(le.fileName),fe).split(xt.default.sep).join("/").replace(/\.ts$/,""),At=tt.startsWith("../")?tt:"./"+
tt,qt=(Y.text.endsWith(".js")?[At+".js",At]:[At,At+".js"]).find(Ae=>{let I=ee(Ae,le,Y);return I!==void 0&&a(I)===Ue});qt&&(Ue!==te?Te.set(qt,De):ie.every(Ae=>De.
has(Ae))&&(Ct=qt))}let we=[...Te].find(([,fe])=>ie.every(qe=>fe.has(qe))),Re=ie.map(fe=>[...Te].find(([,qe])=>qe.has(fe)));if(we){let[fe,qe]=we,Ue=ie.map(He=>qe.
get(He)===He?He:`${qe.get(He)} as ${He}`);Pe=ie.every(He=>qe.get(He)===He)?`Import the same names from '${fe}' instead.`:`Use the public exports { ${Ue.join(", ")}\
 } from '${fe}'. Keep your local aliases.`}else Re.every(fe=>fe!==void 0)?Pe="Split the import by feature: "+Re.map(([fe,qe],Ue)=>`${qe.get(ie[Ue])} from '${fe}\
'`).join(", ")+".":Ct&&(Pe=`Use '${Ct}' only if the app resolves all specialist dependencies. Otherwise request a feature entry.`)}v(le,Y,`Import resolves to in\
ternal generated file ${E(he)}.`,Pe)}function de(Y){if(ve.default.isImportDeclaration(Y)&&ve.default.isStringLiteralLike(Y.moduleSpecifier)){let ie=Y.importClause?.
namedBindings,be=ie&&ve.default.isNamedImports(ie)&&!Y.importClause?.name?ie.elements:void 0,Se=Y.importClause?.isTypeOnly||!!be?.length&&be.every(he=>he.isTypeOnly);
ge(Y.moduleSpecifier,be?.map(he=>(he.propertyName??he.name).text),Se)}if(ve.default.isExportDeclaration(Y)&&Y.moduleSpecifier&&ve.default.isStringLiteralLike(Y.
moduleSpecifier)){let ie=Y.exportClause,be=ie&&ve.default.isNamedExports(ie)?ie.elements:void 0,Se=Y.isTypeOnly||!!be?.length&&be.every(he=>he.isTypeOnly);ge(Y.
moduleSpecifier,be?.map(he=>(he.propertyName??he.name).text),Se)}if(ve.default.isImportTypeNode(Y)&&ve.default.isLiteralTypeNode(Y.argument)&&ve.default.isStringLiteralLike(
Y.argument.literal)){let ie=Y.qualifier;for(;ie&&ve.default.isQualifiedName(ie);)ie=ie.left;ge(Y.argument.literal,ie?[ie.text]:[],!0)}ve.default.isCallExpression(
Y)&&Y.expression.kind===ve.default.SyntaxKind.ImportKeyword&&Y.arguments[0]&&ve.default.isStringLiteralLike(Y.arguments[0])&&ge(Y.arguments[0]),ve.default.isImportEqualsDeclaration(
Y)&&ve.default.isExternalModuleReference(Y.moduleReference)&&Y.moduleReference.expression&&ve.default.isStringLiteralLike(Y.moduleReference.expression)&&ge(Y.moduleReference.
expression,[],Y.isTypeOnly),ve.default.forEachChild(Y,de)}de(le)}}var se=Ke(un(),1);function Mo(f,i,u){if(!u||!se.default.isForStatement(f)||i.statements.at(-2)!==f||!se.default.isThrowStatement(i.statements.at(-1)))return;let r=ne=>{
for(;se.default.isParenthesizedExpression(ne)||se.default.isAsExpression(ne)||se.default.isTypeAssertionExpression(ne)||se.default.isNonNullExpression(ne)||se.default.
isSatisfiesExpression(ne);)ne=ne.expression;return ne},c=(ne,ce)=>u.getSymbolAtLocation(ne)===u.getSymbolAtLocation(ce)&&!!u.getSymbolAtLocation(ne),d=f.initializer,
m=f.condition,a=f.incrementor;if(!d||!se.default.isVariableDeclarationList(d)||!(d.flags&se.default.NodeFlags.Let)||d.declarations.length!==1)return;let g=d.declarations[0];
if(!se.default.isIdentifier(g.name)||!g.initializer||!se.default.isNumericLiteral(g.initializer)||Number(g.initializer.text)!==0||!m||!se.default.isBinaryExpression(
m)||m.operatorToken.kind!==se.default.SyntaxKind.LessThanToken||!se.default.isIdentifier(m.left)||!c(m.left,g.name))return;let E=r(m.right);if(!se.default.isPropertyAccessExpression(
E)||E.name.text!=="length"||!se.default.isIdentifier(E.expression)||!a||!(se.default.isPostfixUnaryExpression(a)||se.default.isPrefixUnaryExpression(a))||a.operator!==
se.default.SyntaxKind.PlusPlusToken||!se.default.isIdentifier(a.operand)||!c(a.operand,g.name)||!se.default.isBlock(f.statement)||f.statement.statements.length!==
2)return;let[b,v]=f.statement.statements;if(!b||!se.default.isVariableStatement(b)||!(b.declarationList.flags&se.default.NodeFlags.Const)||b.declarationList.declarations.
length!==1)return;let D=b.declarationList.declarations[0];if(!se.default.isIdentifier(D.name)||!D.initializer)return;let j=r(D.initializer);if(!se.default.isElementAccessExpression(
j)||!se.default.isIdentifier(j.expression)||!c(j.expression,E.expression)||!se.default.isIdentifier(j.argumentExpression)||!c(j.argumentExpression,g.name)||!v||
!se.default.isIfStatement(v)||v.elseStatement)return;let te=r(v.expression);if(!se.default.isBinaryExpression(te)||te.operatorToken.kind!==se.default.SyntaxKind.
EqualsEqualsEqualsToken||!se.default.isIdentifier(te.left)||!se.default.isIdentifier(te.right))return;let U=c(te.left,D.name)?te.right:c(te.right,D.name)?te.left:
void 0;if(!U||c(U,D.name)||c(U,g.name))return;let $=u.getSymbolAtLocation(U)?.valueDeclaration;if(!$||!(se.default.isParameter($)||se.default.isVariableDeclaration(
$)))return;let ee=v.thenStatement;if(se.default.isBlock(ee)){if(ee.statements.length!==1)return;ee=ee.statements[0]}if(!se.default.isReturnStatement(ee)||!ee.expression)
return;let ue=r(ee.expression);if(!(!se.default.isIdentifier(ue)||!c(ue,D.name)))return{collection:E.expression,input:U}}var Ie=require("./application.cjs");var Oo={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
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
"uiFoundation.diffViewer.searchDifferences":{},"uiFoundation.diffViewer.unableToCopyTryAgain":{},"uiFoundation.drawing.addLayer":{},"uiFoundation.drawing.addPag\
e":{},"uiFoundation.drawing.addPoint":{},"uiFoundation.drawing.addSelection":{},"uiFoundation.drawing.align":{},"uiFoundation.drawing.aligncenter":{},"uiFoundat\
ion.drawing.alignleft":{},"uiFoundation.drawing.alignright":{},"uiFoundation.drawing.angle":{},"uiFoundation.drawing.appearance":{},"uiFoundation.drawing.apply":{},
"uiFoundation.drawing.arrange":{},"uiFoundation.drawing.attached":{},"uiFoundation.drawing.back":{},"uiFoundation.drawing.backward":{},"uiFoundation.drawing.bad\
Color":{},"uiFoundation.drawing.badName":{},"uiFoundation.drawing.badNumber":{},"uiFoundation.drawing.bottom":{},"uiFoundation.drawing.centerX":{},"uiFoundation\
.drawing.centerY":{},"uiFoundation.drawing.clear":{},"uiFoundation.drawing.command":{},"uiFoundation.drawing.connect":{},"uiFoundation.drawing.connection":{},"u\
iFoundation.drawing.copy":{},"uiFoundation.drawing.delete":{},"uiFoundation.drawing.deltaX":{},"uiFoundation.drawing.deltaY":{},"uiFoundation.drawing.distribute\
X":{},"uiFoundation.drawing.distributeY":{},"uiFoundation.drawing.duplicate":{},"uiFoundation.drawing.edit":{},"uiFoundation.drawing.end":{},"uiFoundation.drawi\
ng.endMarker":{},"uiFoundation.drawing.endpointLimit":{},"uiFoundation.drawing.fill":{},"uiFoundation.drawing.filterEndpoints":{},"uiFoundation.drawing.fitPage":{},
"uiFoundation.drawing.fitSelection":{},"uiFoundation.drawing.fontSize":{},"uiFoundation.drawing.forward":{},"uiFoundation.drawing.from":{},"uiFoundation.drawing\
.front":{},"uiFoundation.drawing.grid":{},"uiFoundation.drawing.group":{},"uiFoundation.drawing.grouped":{},"uiFoundation.drawing.height":{},"uiFoundation.drawi\
ng.hidden":{},"uiFoundation.drawing.hideLayer":{},"uiFoundation.drawing.insert":{},"uiFoundation.drawing.insertHint":{},"uiFoundation.drawing.inspector":{},"uiF\
oundation.drawing.kindarrow":{},"uiFoundation.drawing.kindbezier":{},"uiFoundation.drawing.kindcircle":{},"uiFoundation.drawing.kindconnect":{},"uiFoundation.dr\
awing.kindellipse":{},"uiFoundation.drawing.kindfreehand":{},"uiFoundation.drawing.kindline":{},"uiFoundation.drawing.kindnode":{},"uiFoundation.drawing.kindnot\
e":{},"uiFoundation.drawing.kindpan":{},"uiFoundation.drawing.kindpolygon":{},"uiFoundation.drawing.kindpolyline":{},"uiFoundation.drawing.kindrect":{},"uiFound\
ation.drawing.kindroundRect":{},"uiFoundation.drawing.kindselect":{},"uiFoundation.drawing.kindtext":{},"uiFoundation.drawing.kindtriangle":{},"uiFoundation.dra\
wing.label":{},"uiFoundation.drawing.labels":{},"uiFoundation.drawing.layer":{},"uiFoundation.drawing.layerName":{},"uiFoundation.drawing.layers":{},"uiFoundati\
on.drawing.left":{},"uiFoundation.drawing.lines":{},"uiFoundation.drawing.lock":{},"uiFoundation.drawing.locked":{},"uiFoundation.drawing.loop":{},"uiFoundation\
.drawing.lower":{},"uiFoundation.drawing.margin":{},"uiFoundation.drawing.markerarrow":{},"uiFoundation.drawing.markerdot":{},"uiFoundation.drawing.markernone":{},
"uiFoundation.drawing.mixed":{},"uiFoundation.drawing.mm":{},"uiFoundation.drawing.name":{},"uiFoundation.drawing.next":{},"uiFoundation.drawing.noResults":{},"\
uiFoundation.drawing.objects":{},"uiFoundation.drawing.opacity":{},"uiFoundation.drawing.page":{},"uiFoundation.drawing.pageName":{},"uiFoundation.drawing.paste":{},
"uiFoundation.drawing.pick":{},"uiFoundation.drawing.pickColor":{},"uiFoundation.drawing.point":{},"uiFoundation.drawing.pointHelp":{},"uiFoundation.drawing.poi\
ntIndex":{},"uiFoundation.drawing.pointPending":{},"uiFoundation.drawing.pointX":{},"uiFoundation.drawing.pointY":{},"uiFoundation.drawing.portauto":{},"uiFound\
ation.drawing.portbottom":{},"uiFoundation.drawing.portleft":{},"uiFoundation.drawing.portright":{},"uiFoundation.drawing.porttop":{},"uiFoundation.drawing.posi\
tionHelp":{},"uiFoundation.drawing.previous":{},"uiFoundation.drawing.px":{},"uiFoundation.drawing.raise":{},"uiFoundation.drawing.range":{},"uiFoundation.drawi\
ng.readonly":{},"uiFoundation.drawing.redo":{},"uiFoundation.drawing.removePoint":{},"uiFoundation.drawing.right":{},"uiFoundation.drawing.rotation":{},"uiFound\
ation.drawing.route":{},"uiFoundation.drawing.routecurve":{},"uiFoundation.drawing.routeline":{},"uiFoundation.drawing.routeorthogonal":{},"uiFoundation.drawing\
.scale":{},"uiFoundation.drawing.search":{},"uiFoundation.drawing.selectAll":{},"uiFoundation.drawing.selected":{},"uiFoundation.drawing.shapes":{},"uiFoundatio\
n.drawing.showLayer":{},"uiFoundation.drawing.size":{},"uiFoundation.drawing.snap":{},"uiFoundation.drawing.start":{},"uiFoundation.drawing.startMarker":{},"uiF\
oundation.drawing.stroke":{},"uiFoundation.drawing.strokeWidth":{},"uiFoundation.drawing.surfaceAdjust":{x:["number"],y:["number"]},"uiFoundation.drawing.surfac\
eConnection":{},"uiFoundation.drawing.surfaceCount":{count:["number"]},"uiFoundation.drawing.surfaceEmpty":{},"uiFoundation.drawing.surfaceFallback":{},"uiFound\
ation.drawing.surfaceKeys":{},"uiFoundation.drawing.surfaceLabel":{},"uiFoundation.drawing.surfaceReadOnlyKeys":{},"uiFoundation.drawing.surfaceSelection":{name:[
"string"]},"uiFoundation.drawing.text":{},"uiFoundation.drawing.textAlign":{},"uiFoundation.drawing.to":{},"uiFoundation.drawing.tool":{},"uiFoundation.drawing.\
toolbar":{},"uiFoundation.drawing.top":{},"uiFoundation.drawing.undo":{},"uiFoundation.drawing.ungroup":{},"uiFoundation.drawing.unit":{},"uiFoundation.drawing.\
unlock":{},"uiFoundation.drawing.width":{},"uiFoundation.drawing.x":{},"uiFoundation.drawing.y":{},"uiFoundation.drawing.zoom":{},"uiFoundation.execution.approv\
e":{},"uiFoundation.execution.approving":{},"uiFoundation.execution.checking":{},"uiFoundation.execution.failed":{},"uiFoundation.execution.inspect":{},"uiFound\
ation.execution.partial":{},"uiFoundation.execution.progress":{count:["number"]},"uiFoundation.execution.retry":{},"uiFoundation.execution.retrying":{},"uiFound\
ation.execution.return":{},"uiFoundation.execution.returned":{},"uiFoundation.execution.returning":{},"uiFoundation.execution.review":{},"uiFoundation.execution\
.running":{},"uiFoundation.execution.succeeded":{},"uiFoundation.execution.unknown":{},"uiFoundation.fileExplorer.actionRegionLabel":{label:["string"]},"uiFound\
ation.fileExplorer.checkTheFolderStructure":{},"uiFoundation.fileExplorer.collapse":{},"uiFoundation.fileExplorer.download":{},"uiFoundation.fileExplorer.expand":{},
"uiFoundation.fileExplorer.fileHasChildren":{},"uiFoundation.fileExplorer.files":{},"uiFoundation.fileExplorer.grid":{},"uiFoundation.fileExplorer.hierarchy":{},
"uiFoundation.fileExplorer.hierarchyTooDeep":{},"uiFoundation.fileExplorer.invalidFileIds":{},"uiFoundation.fileExplorer.invalidHierarchy":{},"uiFoundation.file\
Explorer.itemAndSize":{label:["string"],count:["number"]},"uiFoundation.fileExplorer.itemsForLabel":{label:["string"]},"uiFoundation.fileExplorer.itemWithoutSiz\
e":{label:["string"]},"uiFoundation.fileExplorer.list":{},"uiFoundation.fileExplorer.newName":{},"uiFoundation.fileExplorer.open":{},"uiFoundation.fileExplorer.\
requestDeletion":{},"uiFoundation.fileExplorer.requestNewFolder":{},"uiFoundation.fileExplorer.requestRename":{},"uiFoundation.fileExplorer.searchFiles":{},"uiF\
oundation.fileExplorer.theAppAppliesTheResultTheNameYouEnteredIsKeptIfAnErrorOccurs":{},"uiFoundation.fileExplorer.unknownFileKind":{},"uiFoundation.fileExplore\
r.view":{},"uiFoundation.fileUpload.acceptedFormats":{formats:["string"]},"uiFoundation.fileUpload.anyFormat":{},"uiFoundation.fileUpload.chooseFiles":{},"uiFou\
ndation.fileUpload.chooseFilesForTheForm":{},"uiFoundation.fileUpload.dropFilesHere":{},"uiFoundation.fileUpload.fileLimit":{count:["number"]},"uiFoundation.fil\
eUpload.filesAcceptedAcceptedFilesRejectedRejected":{accepted:["number"],rejected:["number"]},"uiFoundation.fileUpload.multipleSelectionsAllowed":{},"uiFoundati\
on.fileUpload.noSizeLimit":{},"uiFoundation.fileUpload.oneAtATime":{},"uiFoundation.fileUpload.perFileLimit":{size:["string"]},"uiFoundation.fileUpload.rejected\
Count":{},"uiFoundation.fileUpload.rejectedSize":{},"uiFoundation.fileUpload.rejectedType":{},"uiFoundation.fileUpload.theFileExceedsTheSizeLimit":{},"uiFoundat\
ion.fileUpload.theFileFormatIsNotAccepted":{},"uiFoundation.fileUpload.tooManyFiles":{},"uiFoundation.fileUpload.useAnArrayOfFileObjectsAsThe":{},"uiFoundation.\
filterBuilder.addCriteriaGroup":{},"uiFoundation.filterBuilder.addCriterion":{},"uiFoundation.filterBuilder.all":{},"uiFoundation.filterBuilder.any":{},"uiFound\
ation.filterBuilder.checkingWhetherTheChangesWereSaved":{},"uiFoundation.filterBuilder.checkTheCriteriaFieldIdsDescriptionsAndTypes":{},"uiFoundation.filterBuil\
der.checkTheCriteriaGroupAndItsAndOr":{},"uiFoundation.filterBuilder.checkTheCriteriaStructureForInvalidEntriesOr":{},"uiFoundation.filterBuilder.checkTheCriter\
ionFieldAndOperator":{},"uiFoundation.filterBuilder.checkTheOptionValuesAndDescriptionsAndLook":{},"uiFoundation.filterBuilder.chooseAFieldForTheCriterion":{},"\
uiFoundation.filterBuilder.chooseAnOperatorSupportedByThisField":{},"uiFoundation.filterBuilder.chooseYesOrNo":{},"uiFoundation.filterBuilder.clearCriteria":{},
"uiFoundation.filterBuilder.combineCriteria":{},"uiFoundation.filterBuilder.conditionRequired":{},"uiFoundation.filterBuilder.criteriaSaved":{},"uiFoundation.fi\
lterBuilder.enterAFiniteNumber":{},"uiFoundation.filterBuilder.enterAValidDateInYyyyMmDd":{},"uiFoundation.filterBuilder.item":{},"uiFoundation.filterBuilder.ma\
tchAllAND":{},"uiFoundation.filterBuilder.matchAnyOR":{},"uiFoundation.filterBuilder.nestedConditions":{},"uiFoundation.filterBuilder.no":{},"uiFoundation.filte\
rBuilder.operator":{},"uiFoundation.filterBuilder.operatorAfter":{},"uiFoundation.filterBuilder.operatorBefore":{},"uiFoundation.filterBuilder.operatorContains":{},
"uiFoundation.filterBuilder.operatorEq":{},"uiFoundation.filterBuilder.operatorGt":{},"uiFoundation.filterBuilder.operatorGte":{},"uiFoundation.filterBuilder.op\
eratorLt":{},"uiFoundation.filterBuilder.operatorLte":{},"uiFoundation.filterBuilder.operatorMissing":{},"uiFoundation.filterBuilder.operatorNeq":{},"uiFoundati\
on.filterBuilder.operatorPresent":{},"uiFoundation.filterBuilder.operatorStartsWith":{},"uiFoundation.filterBuilder.provideAValueForTheCriterion":{},"uiFoundati\
on.filterBuilder.provideTheOptionsAsAnArray":{},"uiFoundation.filterBuilder.remove":{},"uiFoundation.filterBuilder.removeSavedFilters":{},"uiFoundation.filterBu\
ilder.restoreSavedFilters":{},"uiFoundation.filterBuilder.saveCriteria":{},"uiFoundation.filterBuilder.selectAField":{},"uiFoundation.filterBuilder.selectAnOper\
ator":{},"uiFoundation.filterBuilder.selectAValue":{},"uiFoundation.filterBuilder.theCriteriaChangedTheResultOfTheEarlierSaveWasKeptSeparateFromThisEdit":{},"ui\
Foundation.filterBuilder.unconfiguredGroupsAreExcludedFromFilters":{},"uiFoundation.filterBuilder.useACriteriaGroupAtTheRoot":{},"uiFoundation.filterBuilder.use\
AUniqueNonemptyStringForEachCriterion":{},"uiFoundation.filterBuilder.value":{},"uiFoundation.filterBuilder.yes":{},"uiFoundation.filterChips.appliedCriteria":{},
"uiFoundation.filterChips.clearAllCriteria":{},"uiFoundation.filterChips.criterionWithoutValue":{column:["string"],operator:["string"]},"uiFoundation.filterChip\
s.criterionWithValue":{column:["string"],operator:["string"],value:["string"]},"uiFoundation.filterChips.no":{},"uiFoundation.filterChips.removeCriterion":{criterion:[
"string"]},"uiFoundation.filterChips.removeSearch":{search:["string"]},"uiFoundation.filterChips.thereAreNoActiveFilters":{},"uiFoundation.filterChips.yes":{},"\
uiFoundation.floatingActionButton.menuLabel":{},"uiFoundation.formActions.cancel":{},"uiFoundation.formActions.formActions":{},"uiFoundation.formActions.resetIn\
put":{},"uiFoundation.formActions.send":{},"uiFoundation.formDialog.cancel":{},"uiFoundation.formDialog.closeWithoutSaving":{},"uiFoundation.formDialog.closeWit\
hUnsavedChanges":{},"uiFoundation.formDialog.keepEditing":{},"uiFoundation.formDialog.save":{},"uiFoundation.formDialog.saving":{},"uiFoundation.formErrorSummar\
y.checkYourInput":{},"uiFoundation.formField.optional":{},"uiFoundation.formField.required":{},"uiFoundation.gallery.carousel":{},"uiFoundation.gallery.imageToS\
how":{},"uiFoundation.gallery.next":{},"uiFoundation.gallery.noImages":{},"uiFoundation.gallery.previous":{},"uiFoundation.gallery.slide":{},"uiFoundation.galle\
ry.startSlideshow":{},"uiFoundation.gallery.stopSlideshow":{},"uiFoundation.gantt.checkTheDateRangeAndEnterProgressFrom0To100YourInputIsStillAvailable":{},"uiFo\
undation.gantt.couldNotDrawTheGanttChartReviewTheTaskTable":{},"uiFoundation.gantt.dateRangeDependenciesAndProgress":{},"uiFoundation.gantt.dayScale":{},"uiFoun\
dation.gantt.dependency":{},"uiFoundation.gantt.dependencyCycle":{},"uiFoundation.gantt.diagramLabel":{label:["string"]},"uiFoundation.gantt.editTaskProgressLab\
el":{label:["string"]},"uiFoundation.gantt.end":{},"uiFoundation.gantt.ganttChart":{},"uiFoundation.gantt.invalidCivilDate":{},"uiFoundation.gantt.invalidDepend\
encyIds":{},"uiFoundation.gantt.invalidProgress":{},"uiFoundation.gantt.invalidTaskIds":{},"uiFoundation.gantt.invalidTaskOrder":{},"uiFoundation.gantt.month":{},
"uiFoundation.gantt.none":{},"uiFoundation.gantt.progress":{},"uiFoundation.gantt.start":{},"uiFoundation.gantt.task":{},"uiFoundation.gantt.taskEndLabel":{label:[
"string"]},"uiFoundation.gantt.taskProgressLabel":{label:["string"]},"uiFoundation.gantt.taskRegionLabel":{label:["string"]},"uiFoundation.gantt.taskStartLabel":{
label:["string"]},"uiFoundation.gantt.timeline":{},"uiFoundation.gantt.unavailable":{},"uiFoundation.gantt.unknownDependency":{},"uiFoundation.gantt.week":{},"u\
iFoundation.gridList.checkTheColumnCountAndItemWidth":{},"uiFoundation.gridList.clearListSelection":{},"uiFoundation.gridList.selectAllItemsInTheList":{},"uiFou\
ndation.gridList.selectForLabel":{label:["string"]},"uiFoundation.gridList.thereAreNoItemsToDisplay":{},"uiFoundation.gridList.useAUniqueStringOrFiniteNumberFor\
EachItemKey":{},"uiFoundation.image.decorativeImage":{},"uiFoundation.image.loadFailed":{label:["string"]},"uiFoundation.image.reloadImage":{},"uiFoundation.ima\
geCompare.afterLoadFailed":{},"uiFoundation.imageCompare.beforeLoadFailed":{},"uiFoundation.imageCompare.comparisonBoundary":{},"uiFoundation.imageCompare.showA\
fterPercent":{position:["number"]},"uiFoundation.imageCropper.applyCrop":{},"uiFoundation.imageCropper.aspectRatio":{},"uiFoundation.imageCropper.aspectRatioCha\
nged":{},"uiFoundation.imageCropper.chooseACropAreaInsideTheImageWith":{},"uiFoundation.imageCropper.couldNotCreateTheCropCheckTheCropAreaAndTryAgain":{},"uiFou\
ndation.imageCropper.couldNotDetermineTheImageDimensions":{},"uiFoundation.imageCropper.couldNotLoadTheImageCheckItsFormatAndDataThenSelectItAgain":{},"uiFounda\
tion.imageCropper.creatingTheCrop":{},"uiFoundation.imageCropper.cropCreated":{},"uiFoundation.imageCropper.customRatio":{},"uiFoundation.imageCropper.freeform":{},
"uiFoundation.imageCropper.height":{},"uiFoundation.imageCropper.imageRotated":{},"uiFoundation.imageCropper.loadingTheImage":{},"uiFoundation.imageCropper.rese\
tCropArea":{},"uiFoundation.imageCropper.rotateRight90":{},"uiFoundation.imageCropper.rotationDegrees":{angle:["number"]},"uiFoundation.imageCropper.selectAnIma\
ge":{},"uiFoundation.imageCropper.setTheCropAreaUsingImageCoordinatesOrDragAcrossTheImageFromStartToEnd":{},"uiFoundation.imageCropper.theCropAreaDoesNotMatchTh\
eSelected":{},"uiFoundation.imageCropper.width":{},"uiFoundation.imageCropper.youCanAdjustTheCropArea":{},"uiFoundation.imageGallery.showImage":{position:["numb\
er"],description:["string"]},"uiFoundation.imageViewer.imageDisplayArea":{},"uiFoundation.imageViewer.imageViewer":{},"uiFoundation.imageViewer.nextImage":{},"u\
iFoundation.imageViewer.noImages":{},"uiFoundation.imageViewer.previousImage":{},"uiFoundation.imageViewer.resetView":{},"uiFoundation.imageViewer.rotateRight90":{},
"uiFoundation.imageViewer.rotationDegrees":{angle:["number"]},"uiFoundation.imageViewer.zoom":{},"uiFoundation.infiniteScroll.allItemsAreDisplayed":{},"uiFounda\
tion.infiniteScroll.checkTheAreaThatTriggersAutomaticLoadingYouCanStillLoadMoreItemsManually":{},"uiFoundation.infiniteScroll.loading":{},"uiFoundation.infinite\
Scroll.loadMore":{},"uiFoundation.infiniteScroll.provideADescriptionForLoadingMoreItems":{},"uiFoundation.infiniteScroll.retry":{},"uiFoundation.inlineEdit.canc\
el":{},"uiFoundation.inlineEdit.checkingWhetherTheChangesWereSaved":{},"uiFoundation.inlineEdit.checkTheEditorDescriptionRowCountAndCharacterLimit":{},"uiFounda\
tion.inlineEdit.couldNotFinishValidatingTheInput":{},"uiFoundation.inlineEdit.edit":{},"uiFoundation.inlineEdit.enterAValue":{},"uiFoundation.inlineEdit.enterNo\
MoreThanUi0Characters":{ui0:["string","number"]},"uiFoundation.inlineEdit.noInput":{},"uiFoundation.inlineEdit.required":{},"uiFoundation.inlineEdit.save":{},"u\
iFoundation.interaction.previewInstructions":{},"uiFoundation.jsonViewer.collapseLabel":{label:["string"]},"uiFoundation.jsonViewer.copied":{},"uiFoundation.jso\
nViewer.copying":{},"uiFoundation.jsonViewer.copyOriginalText":{},"uiFoundation.jsonViewer.emptySource":{},"uiFoundation.jsonViewer.expandLabel":{label:["string"]},
"uiFoundation.jsonViewer.hierarchy":{},"uiFoundation.jsonViewer.parseErrorAtOffset":{code:["string"],offset:["number"]},"uiFoundation.jsonViewer.rootLabel":{},"\
uiFoundation.jsonViewer.searchJSON":{},"uiFoundation.jsonViewer.sourceTooLarge":{},"uiFoundation.jsonViewer.treeForLabel":{label:["string"]},"uiFoundation.jsonV\
iewer.treeLimit":{},"uiFoundation.jsonViewer.type":{},"uiFoundation.jsonViewer.unableToCopyTryAgain":{},"uiFoundation.jsonViewer.value":{},"uiFoundation.kanban.\
cardMoveUnavailable":{},"uiFoundation.kanban.destination":{},"uiFoundation.kanban.destinationForKanbanForLabel":{label:["string"]},"uiFoundation.kanban.invalidB\
oard":{},"uiFoundation.kanban.invalidCardIds":{},"uiFoundation.kanban.invalidCardPosition":{},"uiFoundation.kanban.invalidColumnIds":{},"uiFoundation.kanban.inv\
alidColumnLimit":{},"uiFoundation.kanban.moveEarlierForLabel":{label:["string"]},"uiFoundation.kanban.moveLaterForKanban":{},"uiFoundation.kanban.moveLaterForLa\
bel":{label:["string"]},"uiFoundation.kanban.previous":{},"uiFoundation.kanban.targetColumnFull":{},"uiFoundation.kanban.taskBoard":{},"uiFoundation.kanban.unab\
leToMove":{},"uiFoundation.kanban.unknownCardColumn":{},"uiFoundation.knob.decreaseLabel":{label:["string"]},"uiFoundation.knob.increaseLabel":{label:["string"]},
"uiFoundation.listbox.clearVisible":{},"uiFoundation.listbox.invalidControlIdentity":{},"uiFoundation.listbox.invalidOptions":{},"uiFoundation.listbox.invalidSe\
archLocale":{},"uiFoundation.listbox.invalidSelection":{},"uiFoundation.listbox.invalidSelectionLimit":{},"uiFoundation.listbox.invalidVirtualConfiguration":{},
"uiFoundation.listbox.multipleValueRequired":{},"uiFoundation.listbox.noOptions":{},"uiFoundation.listbox.noSearchResults":{},"uiFoundation.listbox.searchLabel":{},
"uiFoundation.listbox.selectedCount":{count:["number"]},"uiFoundation.listbox.selectedCountWithInvalidSelection":{count:["number"]},"uiFoundation.listbox.select\
ionRequired":{},"uiFoundation.listbox.selectVisible":{},"uiFoundation.listbox.singleValueRequired":{},"uiFoundation.mapView.couldNotDrawTheMapCheckTheListOfMark\
ersAndRegions":{},"uiFoundation.mapView.invalidCamera":{},"uiFoundation.mapView.invalidData":{},"uiFoundation.mapView.invalidMarker":{},"uiFoundation.mapView.in\
validObjectIds":{},"uiFoundation.mapView.invalidRegionPolygon":{},"uiFoundation.mapView.mapForLabel":{label:["string"]},"uiFoundation.mapView.mapForMap":{},"uiF\
oundation.mapView.markersAndRegions":{},"uiFoundation.mapView.missingRegionPolygon":{},"uiFoundation.mapView.partOfTheMapCouldNotBeDisplayedCheckTheListOfMarker\
sAndRegions":{},"uiFoundation.mapView.preparingTheMap":{},"uiFoundation.mapView.regionsForLabel":{label:["string"]},"uiFoundation.mapView.zoomIn":{},"uiFoundati\
on.mapView.zoomOut":{},"uiFoundation.mapView.zoomValue":{zoom:["number"]},"uiFoundation.markdownEditor.edit":{},"uiFoundation.markdownEditor.markdownDisplay":{},
"uiFoundation.markdownEditor.markdownForLabel":{label:["string"]},"uiFoundation.markdownEditor.preview":{},"uiFoundation.markdownEditor.splitView":{},"uiFoundat\
ion.maskedInput.checkForCharactersThatDoNotMatchTheInputFormat":{},"uiFoundation.maskedInput.checkTheInputFormatAndThePlaceholderCharacter":{},"uiFoundation.mas\
kedInput.inputFormat":{},"uiFoundation.maskedInput.theInputIsIncomplete":{},"uiFoundation.masonry.checkTheColumnCountAndItemWidth":{},"uiFoundation.mediaPlayer.\
captions":{},"uiFoundation.mediaPlayer.couldNotPlayTheMediaCheckItsFormatAndAvailabilityThenTryAgain":{},"uiFoundation.mediaPlayer.couldNotSwitchToFullScreen":{},
"uiFoundation.mediaPlayer.doubleSpeed":{},"uiFoundation.mediaPlayer.fullScreen":{},"uiFoundation.mediaPlayer.halfSpeed":{},"uiFoundation.mediaPlayer.loading":{},
"uiFoundation.mediaPlayer.noCaptions":{},"uiFoundation.mediaPlayer.normalSpeed":{},"uiFoundation.mediaPlayer.oneAndHalfSpeed":{},"uiFoundation.mediaPlayer.pause":{},
"uiFoundation.mediaPlayer.pausedOrStopped":{},"uiFoundation.mediaPlayer.play":{},"uiFoundation.mediaPlayer.playbackPosition":{},"uiFoundation.mediaPlayer.playba\
ckSpeed":{},"uiFoundation.mediaPlayer.playing":{},"uiFoundation.mediaPlayer.quarterSpeed":{},"uiFoundation.mediaPlayer.reloadMedia":{},"uiFoundation.mediaPlayer\
.stop":{},"uiFoundation.mediaPlayer.stopped":{},"uiFoundation.mediaPlayer.transcript":{},"uiFoundation.mediaPlayer.unableToLoadTheMediaCheckTheSourceAndFormatTh\
enTryAgain":{},"uiFoundation.mediaPlayer.volume":{},"uiFoundation.megaMenu.close":{},"uiFoundation.megaMenu.openForLabel":{label:["string"]},"uiFoundation.menu.\
backToParentMenu":{},"uiFoundation.menu.targetForLabel":{label:["string"]},"uiFoundation.messageComposer.attachments":{},"uiFoundation.messageComposer.attachmen\
tsToSend":{},"uiFoundation.messageComposer.couldNotConfirmWhetherTheMessageWasSentYourInputHasBeenKeptCheckTheResultInTheApp":{},"uiFoundation.messageComposer.e\
nterAMessage":{},"uiFoundation.messageComposer.remove":{},"uiFoundation.messageComposer.removeAttachmentForLabel":{label:["string"]},"uiFoundation.messageCompos\
er.send":{},"uiFoundation.messageComposer.sending":{},"uiFoundation.messageComposer.sizeUnavailable":{},"uiFoundation.messageList.attachmentsForLabel":{label:["\
string"]},"uiFoundation.messageList.attachmentSize":{count:["number"]},"uiFoundation.messageList.conversation":{},"uiFoundation.messageList.couldNotConfirmTheLo\
adResultTheCurrentConversationHasBeenKept":{},"uiFoundation.messageList.couldNotLoadEarlierMessagesTryAgain":{},"uiFoundation.messageList.invalidAttachmentIds":{},
"uiFoundation.messageList.invalidAttachmentSize":{},"uiFoundation.messageList.invalidData":{},"uiFoundation.messageList.invalidMessageIds":{},"uiFoundation.mess\
ageList.loadEarlierMessages":{},"uiFoundation.messageList.loading":{},"uiFoundation.messageList.resendMessageForLabel":{label:["string"]},"uiFoundation.messageL\
ist.sendDraft":{},"uiFoundation.messageList.sendFailed":{},"uiFoundation.messageList.sendSending":{},"uiFoundation.messageList.sendSent":{},"uiFoundation.messag\
eList.sendUnknown":{},"uiFoundation.messageList.sizeUnavailable":{},"uiFoundation.messageList.unknownSendState":{},"uiFoundation.meter.unavailable":{},"uiFounda\
tion.meterGroup.availableForLabel":{label:["string"]},"uiFoundation.meterGroup.unavailableCount":{count:["number"]},"uiFoundation.multiSelect.clearSelection":{},
"uiFoundation.multiSelect.deselectForLabel":{label:["string"]},"uiFoundation.multiSelect.noMatchingSuggestions":{},"uiFoundation.multiSelect.options":{},"uiFoun\
dation.multiSelect.required":{},"uiFoundation.multiSelect.searchSuggestionsForLabel":{label:["string"]},"uiFoundation.multiSelect.selectAllShown":{},"uiFoundati\
on.multiSelect.selectedCount":{count:["number"]},"uiFoundation.multiSelect.selectedCountWithLimit":{count:["number"],limit:["number"]},"uiFoundation.notificatio\
nCenter.allCategories":{},"uiFoundation.notificationCenter.allStatuses":{},"uiFoundation.notificationCenter.categoryFilter":{},"uiFoundation.notificationCenter.\
delete":{},"uiFoundation.notificationCenter.deleteLabel":{title:["string"]},"uiFoundation.notificationCenter.empty":{},"uiFoundation.notificationCenter.loading":{},
"uiFoundation.notificationCenter.loadMore":{},"uiFoundation.notificationCenter.markRead":{},"uiFoundation.notificationCenter.markReadLabel":{title:["string"]},"\
uiFoundation.notificationCenter.markUnread":{},"uiFoundation.notificationCenter.markUnreadLabel":{title:["string"]},"uiFoundation.notificationCenter.read":{},"u\
iFoundation.notificationCenter.retry":{},"uiFoundation.notificationCenter.status":{visible:["number"],unread:["number"],loading:["string","null"]},"uiFoundation\
.notificationCenter.statusFilter":{},"uiFoundation.notificationCenter.unread":{},"uiFoundation.numberInput.checkTheNumberLocaleSettings":{},"uiFoundation.number\
Input.checkTheNumberRangeSettings":{},"uiFoundation.numberInput.enterAPositiveStepSize":{},"uiFoundation.numberInput.enterAWholeNumberOfDecimalPlacesFrom0To100":{},
"uiFoundation.numberInput.formattedNumber":{value:["string"]},"uiFoundation.numberInput.formattedNumberWithUnit":{value:["string"],unit:["string"]},"uiFoundatio\
n.numericField.invalidIncrement":{step:["number"]},"uiFoundation.numericField.invalidRangeOrder":{},"uiFoundation.numericField.numericValueRequired":{},"uiFound\
ation.numericField.rangeEndpointsRequired":{},"uiFoundation.numericField.valueOutsideRange":{min:["number"],max:["number"]},"uiFoundation.numericFieldControl.ch\
eckTheMinimumMaximumAndPositiveStepSize":{},"uiFoundation.numericFieldControl.checkTheValue":{},"uiFoundation.numericFieldControl.useUniqueValuesWithinTheRangeF\
orTickMarks":{},"uiFoundation.organizationChart.childOrganizationsHaveNotBeenLoadedPassTheLoadedHierarchyFromTheApp":{},"uiFoundation.organizationChart.collapse\
ChildOrganizations":{},"uiFoundation.organizationChart.collapseLabel":{label:["string"]},"uiFoundation.organizationChart.expandChildOrganizations":{},"uiFoundat\
ion.organizationChart.expandLabel":{label:["string"]},"uiFoundation.organizationChart.suborganizationsForLabel":{label:["string"]},"uiFoundation.organizationCha\
rt.thereAreNoOrganizationItems":{},"uiFoundation.otpInput.alphanumericLength":{count:["number"],total:["number"]},"uiFoundation.oTPInput.checkTheRequiredLengthA\
ndCharacterType":{},"uiFoundation.oTPInput.enterALengthFrom1To64Characters":{},"uiFoundation.otpInput.numericLength":{count:["number"],total:["number"]},"uiFoun\
dation.pageFrame.sidebarLabel":{},"uiFoundation.pagination.chooseAPage":{},"uiFoundation.pagination.first":{},"uiFoundation.pagination.firstPage":{},"uiFoundati\
on.pagination.itemsCount":{count:["number"]},"uiFoundation.pagination.itemsPerPage":{},"uiFoundation.pagination.last":{},"uiFoundation.pagination.lastPage":{},"\
uiFoundation.pagination.next":{},"uiFoundation.pagination.nextPage":{},"uiFoundation.pagination.noPages":{},"uiFoundation.pagination.pageInformationIsUnavailabl\
e":{},"uiFoundation.pagination.pageProgress":{page:["number"],total:["number"]},"uiFoundation.pagination.previous":{},"uiFoundation.pagination.previousPage":{},
"uiFoundation.panel.collapse":{},"uiFoundation.panel.expand":{},"uiFoundation.passwordInput.hide":{},"uiFoundation.passwordInput.hidePassword":{},"uiFoundation.\
passwordInput.show":{},"uiFoundation.passwordInput.showPassword":{},"uiFoundation.passwordInput.strengthMedium":{},"uiFoundation.passwordInput.strengthStrong":{},
"uiFoundation.passwordInput.strengthWeak":{},"uiFoundation.passwordInput.unrated":{},"uiFoundation.pDFViewer.downloadPDF":{},"uiFoundation.pDFViewer.loadingPDF":{},
"uiFoundation.pDFViewer.nextPage":{},"uiFoundation.pDFViewer.page":{},"uiFoundation.pDFViewer.pageDisplayed":{},"uiFoundation.pdfViewer.pageInputRange":{pages:[
"number"]},"uiFoundation.pdfViewer.pagePreviewLabel":{label:["string"],page:["number"]},"uiFoundation.pDFViewer.pageText":{},"uiFoundation.pDFViewer.pageViewFor\
Label":{label:["string"]},"uiFoundation.pDFViewer.pDFLoaded":{},"uiFoundation.pDFViewer.previousPage":{},"uiFoundation.pDFViewer.reloadPDF":{},"uiFoundation.pDF\
Viewer.renderingPage":{},"uiFoundation.pDFViewer.selectAPDF":{},"uiFoundation.pDFViewer.thePDFDownloadHasStarted":{},"uiFoundation.pDFViewer.theTextOnThisPageIs\
UnavailableDownloadTheOriginalPDFToReviewIt":{},"uiFoundation.pDFViewer.unableToDisplayThisPageTryAnotherPageOrZoomLevel":{},"uiFoundation.pDFViewer.unableToDow\
nloadThePDFTryAgain":{},"uiFoundation.pDFViewer.unableToLoadThePDFCheckTheSourceAndHowTheWorkerAndSupportingFilesAreServedThenTryAga":{},"uiFoundation.pDFViewer\
.zoom":{},"uiFoundation.playback.apply":{},"uiFoundation.playback.back":{},"uiFoundation.playback.from":{},"uiFoundation.playback.group":{},"uiFoundation.playba\
ck.invalid":{},"uiFoundation.playback.loop":{},"uiFoundation.playback.media":{},"uiFoundation.playback.next":{},"uiFoundation.playback.pause":{},"uiFoundation.p\
layback.paused":{},"uiFoundation.playback.play":{},"uiFoundation.playback.playing":{},"uiFoundation.playback.position":{},"uiFoundation.playback.prev":{},"uiFou\
ndation.playback.reduced":{},"uiFoundation.playback.reverse":{},"uiFoundation.playback.seek":{},"uiFoundation.playback.speed":{},"uiFoundation.playback.start":{},
"uiFoundation.playback.to":{},"uiFoundation.playbackEditor.addScene":{},"uiFoundation.playbackEditor.addTrack":{},"uiFoundation.playbackEditor.adjust":{},"uiFou\
ndation.playbackEditor.allAdded":{},"uiFoundation.playbackEditor.apply":{},"uiFoundation.playbackEditor.applyScene":{},"uiFoundation.playbackEditor.cancel":{},"\
uiFoundation.playbackEditor.clear":{},"uiFoundation.playbackEditor.collision":{},"uiFoundation.playbackEditor.color":{},"uiFoundation.playbackEditor.confirm":{},
"uiFoundation.playbackEditor.conflict":{},"uiFoundation.playbackEditor.count":{},"uiFoundation.playbackEditor.curve":{},"uiFoundation.playbackEditor.delta":{},"\
uiFoundation.playbackEditor.discard":{},"uiFoundation.playbackEditor.down":{},"uiFoundation.playbackEditor.draft":{},"uiFoundation.playbackEditor.draftPending":{},
"uiFoundation.playbackEditor.duplicate":{},"uiFoundation.playbackEditor.duplicateScene":{},"uiFoundation.playbackEditor.duration":{},"uiFoundation.playbackEdito\
r.durationError":{},"uiFoundation.playbackEditor.earlier":{},"uiFoundation.playbackEditor.ease":{},"uiFoundation.playbackEditor.editor":{},"uiFoundation.playbac\
kEditor.empty":{},"uiFoundation.playbackEditor.enter":{},"uiFoundation.playbackEditor.hidden":{},"uiFoundation.playbackEditor.hide":{},"uiFoundation.playbackEdi\
tor.inertia":{},"uiFoundation.playbackEditor.invalid":{},"uiFoundation.playbackEditor.key":{},"uiFoundation.playbackEditor.keysShown":{},"uiFoundation.playbackE\
ditor.lastKey":{},"uiFoundation.playbackEditor.later":{},"uiFoundation.playbackEditor.linear":{},"uiFoundation.playbackEditor.lock":{},"uiFoundation.playbackEdi\
tor.locked":{},"uiFoundation.playbackEditor.lockError":{},"uiFoundation.playbackEditor.move":{},"uiFoundation.playbackEditor.multi":{},"uiFoundation.playbackEdi\
tor.nameError":{},"uiFoundation.playbackEditor.newKey":{},"uiFoundation.playbackEditor.newScene":{},"uiFoundation.playbackEditor.next":{},"uiFoundation.playback\
Editor.no":{},"uiFoundation.playbackEditor.noResults":{},"uiFoundation.playbackEditor.noTargets":{},"uiFoundation.playbackEditor.number":{},"uiFoundation.playba\
ckEditor.object":{},"uiFoundation.playbackEditor.off":{},"uiFoundation.playbackEditor.offset":{},"uiFoundation.playbackEditor.pageNext":{},"uiFoundation.playbac\
kEditor.pagePrev":{},"uiFoundation.playbackEditor.position":{},"uiFoundation.playbackEditor.preview":{},"uiFoundation.playbackEditor.previous":{},"uiFoundation.\
playbackEditor.range":{},"uiFoundation.playbackEditor.remove":{},"uiFoundation.playbackEditor.removeScene":{},"uiFoundation.playbackEditor.removeTrack":{},"uiFo\
undation.playbackEditor.scene":{},"uiFoundation.playbackEditor.sceneEnd":{},"uiFoundation.playbackEditor.sceneName":{},"uiFoundation.playbackEditor.sceneOrder":{},
"uiFoundation.playbackEditor.sceneSettings":{},"uiFoundation.playbackEditor.search":{},"uiFoundation.playbackEditor.searchTarget":{},"uiFoundation.playbackEdito\
r.select":{},"uiFoundation.playbackEditor.selection":{},"uiFoundation.playbackEditor.series":{},"uiFoundation.playbackEditor.shortened":{},"uiFoundation.playbac\
kEditor.show":{},"uiFoundation.playbackEditor.snap":{},"uiFoundation.playbackEditor.spring":{},"uiFoundation.playbackEditor.step":{},"uiFoundation.playbackEdito\
r.target":{},"uiFoundation.playbackEditor.targetRange":{},"uiFoundation.playbackEditor.timeline":{},"uiFoundation.playbackEditor.track":{},"uiFoundation.playbac\
kEditor.trackSettings":{},"uiFoundation.playbackEditor.tracksShown":{},"uiFoundation.playbackEditor.unlock":{},"uiFoundation.playbackEditor.up":{},"uiFoundation\
.playbackEditor.value":{},"uiFoundation.playbackEditor.yes":{},"uiFoundation.playbackEditor.zoom":{},"uiFoundation.popover.close":{},"uiFoundation.popover.worki\
ng":{},"uiFoundation.progressBar.description":{value:["number"],total:["number"],percent:["number"]},"uiFoundation.progressBar.indeterminate":{},"uiFoundation.q\
RCode.unableToCreateAQRCodeWithThisContentAndSizeCheckTheContentOrSize":{},"uiFoundation.radioGroup.optional":{},"uiFoundation.radioGroup.required":{},"uiFounda\
tion.rangeSlider.endValue":{},"uiFoundation.rangeSlider.required":{},"uiFoundation.rangeSlider.startValue":{},"uiFoundation.rangeSlider.tickMarks":{},"uiFoundat\
ion.rating.checkTheRating":{},"uiFoundation.rating.chooseARating":{},"uiFoundation.rating.clearRating":{},"uiFoundation.rating.required":{},"uiFoundation.rating\
.setTheRatingCountToAWholeNumberBetween1And20AndProvideALabelForClearingTheRating":{},"uiFoundation.rating.unrated":{},"uiFoundation.rating.valueOutOfTotal":{value:[
"number"],total:["number"]},"uiFoundation.readMore.collapse":{},"uiFoundation.readMore.showFullText":{},"uiFoundation.resultState.detailsLabel":{},"uiFoundation\
.richTextEditor.checkTheDocumentFormatOrURLTheOriginalContentHasBeenKept":{},"uiFoundation.richTextEditor.couldNotDisplayTheDocumentTheOriginalContentHasBeenKep\
t":{},"uiFoundation.richTextEditor.enterAnHTTPHTTPSOrMailtoURL":{},"uiFoundation.richTextEditor.enterAnHTTPOrHTTPSImageURLAndAlternativeText":{},"uiFoundation.r\
ichTextEditor.formattingForLabel":{label:["string"]},"uiFoundation.richTextEditor.imageAlternativeText":{},"uiFoundation.richTextEditor.linkOrImageURL":{},"uiFo\
undation.richTextEditor.preparingTheEditor":{},"uiFoundation.richTextEditor.selectTheTextToLink":{},"uiFoundation.richTextEditor.toolbarBold":{},"uiFoundation.r\
ichTextEditor.toolbarCode":{},"uiFoundation.richTextEditor.toolbarHeading":{},"uiFoundation.richTextEditor.toolbarImage":{},"uiFoundation.richTextEditor.toolbar\
Italic":{},"uiFoundation.richTextEditor.toolbarLink":{},"uiFoundation.richTextEditor.toolbarParagraph":{},"uiFoundation.richTextEditor.toolbarRedo":{},"uiFounda\
tion.richTextEditor.toolbarUndo":{},"uiFoundation.scheduler.busy":{},"uiFoundation.scheduler.closeDraft":{},"uiFoundation.scheduler.confirmTime":{},"uiFoundatio\
n.scheduler.continuingEvent":{title:["string"]},"uiFoundation.scheduler.day":{},"uiFoundation.scheduler.destination":{title:["string"]},"uiFoundation.scheduler.\
destinationResources":{},"uiFoundation.scheduler.destinationZone":{},"uiFoundation.scheduler.disabled":{},"uiFoundation.scheduler.disabledDestination":{label:["\
string"]},"uiFoundation.scheduler.displayDate":{},"uiFoundation.scheduler.displaySummary":{zone:["string"],to:["string"],start:["string"],end:["string"],count:[
"number"],from:["string"]},"uiFoundation.scheduler.earlierTime":{},"uiFoundation.scheduler.editDestination":{},"uiFoundation.scheduler.editEvent":{title:["strin\
g"]},"uiFoundation.scheduler.empty":{},"uiFoundation.scheduler.endPreview":{},"uiFoundation.scheduler.endRepeatedTime":{},"uiFoundation.scheduler.eventCount":{count:[
"number"]},"uiFoundation.scheduler.eventLocked":{},"uiFoundation.scheduler.hideUnassigned":{},"uiFoundation.scheduler.incomplete":{},"uiFoundation.scheduler.inv\
alidEventOrder":{},"uiFoundation.scheduler.invalidEventResources":{},"uiFoundation.scheduler.invalidEventTimestamp":{},"uiFoundation.scheduler.invalidLocaleOrZo\
ne":{},"uiFoundation.scheduler.invalidMoveDisambiguation":{},"uiFoundation.scheduler.invalidMoveResources":{},"uiFoundation.scheduler.invalidMoveTimestamps":{},
"uiFoundation.scheduler.invalidMoveZone":{},"uiFoundation.scheduler.invalidTimeBand":{},"uiFoundation.scheduler.invalidViewSettings":{},"uiFoundation.scheduler.\
jumpToDate":{},"uiFoundation.scheduler.laterTime":{},"uiFoundation.scheduler.list":{},"uiFoundation.scheduler.localeAndZoneRequired":{},"uiFoundation.scheduler.\
localEnd":{},"uiFoundation.scheduler.localStart":{},"uiFoundation.scheduler.month":{},"uiFoundation.scheduler.moveForm":{title:["string"]},"uiFoundation.schedul\
er.moveInstructions":{},"uiFoundation.scheduler.moveValidationHelp":{},"uiFoundation.scheduler.moveZoneRequired":{},"uiFoundation.scheduler.multiDayEvent":{start:[
"string"],end:["string"]},"uiFoundation.scheduler.nextPeriod":{},"uiFoundation.scheduler.noEvents":{},"uiFoundation.scheduler.offsetTransition":{},"uiFoundation\
.scheduler.previousPeriod":{},"uiFoundation.scheduler.readonly":{},"uiFoundation.scheduler.repeatedTimeHelp":{},"uiFoundation.scheduler.requestMove":{},"uiFound\
ation.scheduler.resetDraft":{},"uiFoundation.scheduler.showAllResources":{},"uiFoundation.scheduler.showUnassigned":{},"uiFoundation.scheduler.startPreview":{},
"uiFoundation.scheduler.startRepeatedTime":{},"uiFoundation.scheduler.unassigned":{},"uiFoundation.scheduler.unknownResource":{id:["string"]},"uiFoundation.sche\
duler.view":{},"uiFoundation.scheduler.viewLabel":{label:["string"]},"uiFoundation.scheduler.visibleResources":{},"uiFoundation.scheduler.week":{},"uiFoundation\
.schedulerController.checkingTheMoveResult":{},"uiFoundation.schedulerController.checkTheIncompleteLocalDateAndTime":{},"uiFoundation.schedulerController.theApp\
ReportedThatTheMoveIsComplete":{},"uiFoundation.schedulerController.theAppReportedThatTheMoveIsCompleteCheckTheLatestSchedule":{},"uiFoundation.schedulerControl\
ler.theEventChangedElsewhereYourInputHasBeenKeptRestoreTheCurrentEventDetailsOrReviewYourC":{},"uiFoundation.schedulerController.theMoveFormWasReset":{},"uiFoun\
dation.schedulerController.theMoveRequestExpiredYourInputIsStillAvailable":{},"uiFoundation.schedulerController.thisMoveIsUnavailableYourInputIsStillAvailable":{},
"uiFoundation.schedulerController.unableToMoveYourInputIsStillAvailable":{},"uiFoundation.schedulerController.unableToVerifyWhetherTheMoveIsAllowedYourInputIsSt\
illAvailable":{},"uiFoundation.searchInput.clear":{},"uiFoundation.searchInput.clearSearchText":{},"uiFoundation.searchInput.loadingSuggestions":{},"uiFoundatio\
n.searchInput.search":{},"uiFoundation.searchPanel.clearSearch":{},"uiFoundation.searchPanel.nameForSavedFilters":{},"uiFoundation.searchPanel.saveCriteria":{},
"uiFoundation.searchPanel.savedFilters":{},"uiFoundation.searchPanel.searchAllColumns":{},"uiFoundation.searchPanel.searchCriteria":{},"uiFoundation.searchPanel\
.selectAnOption":{},"uiFoundation.segmentedControl.requiredLegend":{label:["string"]},"uiFoundation.select.noSelection":{},"uiFoundation.sideNav.collapse":{},"u\
iFoundation.sideNav.collapseDestination":{},"uiFoundation.sideNav.expand":{},"uiFoundation.sideNav.expandDestination":{},"uiFoundation.sideNav.openForLabel":{label:[
"string"]},"uiFoundation.slider.tickMarks":{},"uiFoundation.snackbar.dismiss":{},"uiFoundation.snackbar.dismissLabel":{message:["string"]},"uiFoundation.sortabl\
eList.chooseNewPositionForLabel":{label:["string"]},"uiFoundation.sortableList.choosePositionForItem":{label:["string"]},"uiFoundation.sortableList.move":{},"ui\
Foundation.sortableList.moveBack":{},"uiFoundation.sortableList.moveBackwardLabel":{label:["string"]},"uiFoundation.sortableList.moveCanceled":{},"uiFoundation.\
sortableList.moveCanceledAfterLeavingTheViewport":{},"uiFoundation.sortableList.moveCanceledLiftYourFingerToFinish":{},"uiFoundation.sortableList.moveDownForSor\
tableList":{},"uiFoundation.sortableList.moveDownLabel":{label:["string"]},"uiFoundation.sortableList.movedToPosition":{label:["string"],position:["number"]},"u\
iFoundation.sortableList.moveEarlierLabel":{label:["string"]},"uiFoundation.sortableList.moveUpForSortableList":{},"uiFoundation.sortableList.moveUpLabel":{label:[
"string"]},"uiFoundation.sortableList.movingPressEscapeToCancelOrLiftYourFingerToFinish":{},"uiFoundation.sortableList.previous":{},"uiFoundation.sortableList.p\
roposedItemPosition":{label:["string"],position:["number"]},"uiFoundation.sortableList.provideAnIDAndDescriptionForTheReorderableList":{},"uiFoundation.sortable\
List.theListChangedSoTheMoveWasCanceled":{},"uiFoundation.sortableList.theListChangedSoTheMoveWasCanceledForSortableList":{},"uiFoundation.sortableList.theListC\
hangedSoTheMoveWasCanceledLiftYourFingerToFinish":{},"uiFoundation.sortableList.thePositionStayedTheSame":{},"uiFoundation.sortableList.thereAreNoItemsToMove":{},
"uiFoundation.sortableList.useTheArrowKeysToAdjustTheProposedPositionEnterToConfirmAndEscapeToCancel":{},"uiFoundation.sortableList.useTheMoveButtonsToChangePos\
itionActivateTheHandleToChooseAPreviewPositionWithTheKeyboa":{},"uiFoundation.sparkline.compactTrendChart":{},"uiFoundation.sparkline.comparisonUnavailable":{},
"uiFoundation.sparkline.delta":{delta:["string"]},"uiFoundation.sparkline.legend":{},"uiFoundation.sparkline.missingCount":{count:["number"]},"uiFoundation.spec\
ialistEditorControl.edit":{},"uiFoundation.splitButton.menuLabel":{},"uiFoundation.splitter.collapse":{},"uiFoundation.splitter.collapsed":{},"uiFoundation.spli\
tter.expandForLabel":{label:["string"]},"uiFoundation.splitter.expandForSplitter":{},"uiFoundation.splitter.shrinkForLabel":{label:["string"]},"uiFoundation.spr\
eadsheet.anExternalUpdateConflictsWithYourEditsReviewTheChangesBeforeConfirming":{},"uiFoundation.spreadsheet.blank":{},"uiFoundation.spreadsheet.calculated":{},
"uiFoundation.spreadsheet.calculatingFormulas":{},"uiFoundation.spreadsheet.calculationFailed":{},"uiFoundation.spreadsheet.calculationPreparationTimedOut":{},"\
uiFoundation.spreadsheet.calculationStartFailed":{},"uiFoundation.spreadsheet.calculationTimedOut":{},"uiFoundation.spreadsheet.calculationUnconfirmed":{},"uiFo\
undation.spreadsheet.cellForLabel":{label:["string"]},"uiFoundation.spreadsheet.cellLimit":{},"uiFoundation.spreadsheet.checkTheNumberOfPinnedRowsAndColumns":{},
"uiFoundation.spreadsheet.csvSizeLimit":{},"uiFoundation.spreadsheet.cSVToImport":{},"uiFoundation.spreadsheet.csvUnclosedQuote":{},"uiFoundation.spreadsheet.cs\
vUnexpectedText":{},"uiFoundation.spreadsheet.exportCSV":{},"uiFoundation.spreadsheet.exportJSONWithFormulas":{},"uiFoundation.spreadsheet.importCSV":{},"uiFoun\
dation.spreadsheet.invalidCalculationTimeout":{},"uiFoundation.spreadsheet.invalidCell":{},"uiFoundation.spreadsheet.retryFormulaCalculation":{},"uiFoundation.s\
preadsheet.reviewTheExternalChangesYourInputIsStillAvailable":{},"uiFoundation.spreadsheet.row":{},"uiFoundation.spreadsheet.rowLimit":{},"uiFoundation.spreadsh\
eet.selectionSummary":{address:["string"],value:["string"]},"uiFoundation.spreadsheet.selectionWithDraft":{address:["string"],value:["string"],draft:["string"]},
"uiFoundation.spreadsheet.spreadsheet":{},"uiFoundation.spreadsheet.unableToImportTheCSVFile":{},"uiFoundation.spreadsheet.unevenRows":{},"uiFoundation.spreadsh\
eet.useTheArrowKeysToSelectCellsPressEnterOrF2ToEditEnterToRequestTheChangeAndEscapeTo":{},"uiFoundation.statistic.change":{},"uiFoundation.statistic.comparison\
Unavailable":{},"uiFoundation.statistic.unavailable":{},"uiFoundation.table.booleanFalse":{},"uiFoundation.table.booleanTrue":{},"uiFoundation.table.columnRequi\
red":{},"uiFoundation.table.invalidColumns":{},"uiFoundation.table.invalidColumnWidthBounds":{},"uiFoundation.table.invalidPageSettings":{},"uiFoundation.table.\
invalidRowKeys":{},"uiFoundation.table.invalidSavedWidths":{},"uiFoundation.tableContainer.checkTheTableRegionDescriptionViewportSizeAndScrollPosition":{},"uiFo\
undation.tableControls.moveColumnEarlierLabel":{column:["string"]},"uiFoundation.tableControls.moveColumnLaterLabel":{column:["string"]},"uiFoundation.tableCont\
rols.moveEarlier":{},"uiFoundation.tableControls.moveLater":{},"uiFoundation.tableEdit.booleanRequired":{},"uiFoundation.tableEdit.draftValidationFailed":{},"ui\
Foundation.tableEdit.invalidEditableColumns":{},"uiFoundation.tableEdit.invalidEditBounds":{},"uiFoundation.tableEdit.missingOriginalValue":{},"uiFoundation.tab\
leEdit.numberRequired":{},"uiFoundation.tableEdit.optionRequired":{},"uiFoundation.tableEdit.outOfRange":{},"uiFoundation.tableEdit.rowKeyImmutable":{},"uiFound\
ation.tableEdit.unreadableDraft":{},"uiFoundation.tableEdit.validDateRequired":{},"uiFoundation.tableEdit.valueRequired":{},"uiFoundation.tableEditors.cancel":{},
"uiFoundation.tableEditors.checkingWhetherTheChangesWereSavedYourInputHasBeenKept":{},"uiFoundation.tableEditors.dateEntered":{},"uiFoundation.tableEditors.no":{},
"uiFoundation.tableEditors.noInput":{},"uiFoundation.tableEditors.required":{},"uiFoundation.tableEditors.save":{},"uiFoundation.tableEditors.yes":{},"uiFoundat\
ion.tableEditorSession.checkTheEditorIDDescriptionAndColumnSettings":{},"uiFoundation.tableEditorSession.edit":{},"uiFoundation.tableEditorSession.theOriginalVa\
lueOrEditedColumnChangedReviewYourInputBeforeSaving":{},"uiFoundation.tableEditorSession.thereAreNoEditableColumns":{},"uiFoundation.tableEditorSession.unavaila\
ble":{},"uiFoundation.tableHeader.invalidGroupHierarchy":{},"uiFoundation.tableHeader.invalidGroups":{},"uiFoundation.tableHeader.unknownOrDuplicateColumn":{},"\
uiFoundation.tableOperator.after":{},"uiFoundation.tableOperator.atLeast":{},"uiFoundation.tableOperator.atMost":{},"uiFoundation.tableOperator.before":{},"uiFo\
undation.tableOperator.contains":{},"uiFoundation.tableOperator.equal":{},"uiFoundation.tableOperator.missing":{},"uiFoundation.tableOperator.startsWith":{},"ui\
Foundation.tableOutput.csvFilenameRequired":{},"uiFoundation.tableOutput.printFrameClosed":{},"uiFoundation.tableOutput.printFrameTitle":{title:["string"]},"uiF\
oundation.tableOutput.printFrameUnavailable":{},"uiFoundation.tableOutput.printTitleRequired":{},"uiFoundation.tablePaste.invalidCell":{row:["number"],column:["\
string"],message:["string"]},"uiFoundation.tablePaste.rangeOutsideTable":{},"uiFoundation.tablePaste.readonlyCell":{row:["number"],column:["string"]},"uiFoundat\
ion.tableToolbar.allReceivedRows":{},"uiFoundation.tableToolbar.bulkActionCount":{label:["string"],count:["number"]},"uiFoundation.tableToolbar.clearSearch":{},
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
eAreNoAvailableSteps":{},"uiFoundation.yearPicker.formattedYear":{year:["number"]}};var In=require("./i18n.cjs");function Fa(f){function i(r,c,d){return r instanceof oe.TmplAstElement&&r.name===c&&!r.inputs.length&&!r.outputs.length&&!r.references.
length&&r.attributes.length===Object.keys(d).length&&Object.entries(d).every(([m,a])=>r.attributes.some(g=>g.name===m&&g.value===a))}if(!i(f,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||f.children.length!==
1)return!1;let u=f.children[0];return i(u,":svg:path",{d:"m6 9 6 6 6-6"})&&!u.children.length}var di="For split checks, edit source_roots in the file referenced\
 by sources.checks.policy.",Wt=new Set(["node_modules",".git",".agents","dist","build","coverage","artifacts"]),ba=new Set([".ts",".html",".css",".scss"]),Le=Symbol(
"unknown"),X=(f,i)=>i===f||!K.default.relative(f,i).startsWith(".."+K.default.sep)&&K.default.relative(f,i)!==".."&&!K.default.isAbsolute(K.default.relative(f,i)),
Ut=(f,i)=>K.default.relative(f,i).split(K.default.sep).join("/");function We(f,i,u,r,c,d){let m=f.text.slice(0,Math.max(0,f.offset)),a=m.split(`
`).length,g=m.length-m.lastIndexOf(`
`);return{file:f.file,line:a,column:g,rule:i,severity:u,message:r,suggestion:c,source:d??f.text.slice(f.offset).split(`
`)[0]??""}}var Tt=new WeakSet,zo=new WeakMap,fi=new WeakMap;function $o(f){if(!f.dynamic&&f.values.length===1)return f.values[0];let i=f.dynamic?[...f.values,Le]:
f.values;return i.length?(Tt.add(i),zo.set(i,f),i):Le}function zt(f){return f===Le?{values:[],dynamic:!0}:Array.isArray(f)&&Tt.has(f)?zo.get(f)??{values:Ve(f).filter(
i=>i!==Le),dynamic:f.includes(Le)}:{values:[f],dynamic:!1}}function st(f){return f===Le?!0:Array.isArray(f)&&Tt.has(f)?f.some(st):!!f}var Ye=f=>({values:f.flatMap(
i=>i.values),dynamic:f.some(i=>i.dynamic),fragments:f.some(i=>i.fragments),completeValues:f.flatMap(et)});function Ve(f){return f.flatMap(i=>Array.isArray(i)&&Tt.
has(i)?Ve(i):[i])}function et(f){return Ve(f.fragments?f.completeValues??[]:f.values)}function Pn(f,i,u){let r=Ve(f.values).filter(g=>g!==Le),c=g=>u==="&&"?!!g:
u==="||"?!g:g==null,d=r.filter(g=>!c(g)),m=f.dynamic||r.some(c),a=Ye([{...f,values:d,completeValues:et(f).filter(g=>!c(g))},...m?[i()]:[]]);return{...a,dynamic:f.
dynamic||a.dynamic}}function mi(f,i,u){let r=Ve(f.values).filter(d=>d!==Le);return Ye([...f.dynamic||r.some(d=>!!d)?[i()]:[],...f.dynamic||r.some(d=>!d)?[u()]:[]])}
function rt(f){return f==null||["string","number","boolean"].includes(typeof f)}function gi(f,i){let u=[],r=!1;for(let m of Ve(f.values))for(let a of Ve(i.values)){
if(!rt(m)||!rt(a)){r=!0;continue}let g=typeof m=="string"||typeof a=="string"?String(m)+String(a):Number(m)+Number(a);typeof g=="number"&&!Number.isFinite(g)?r=
!0:u.push(g)}let c=f.dynamic||i.dynamic||r||!u.length||u.length>128,d=[];for(let m of et(f))for(let a of et(i))if(rt(m)&&rt(a)){let g=typeof m=="string"||typeof a==
"string"?String(m)+String(a):Number(m)+Number(a);(typeof g!="number"||Number.isFinite(g))&&d.push(g)}return c&&u.push(...f.values,...i.values),{values:u.slice(0,
128),dynamic:c,fragments:c,completeValues:d.slice(0,128)}}function jo(f){return e.default.isBinaryExpression(f)&&f.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&
f.operatorToken.kind<=e.default.SyntaxKind.LastAssignment}function va(f){return(e.default.isPrefixUnaryExpression(f)||e.default.isPostfixUnaryExpression(f))&&(f.
operator===e.default.SyntaxKind.PlusPlusToken||f.operator===e.default.SyntaxKind.MinusMinusToken)}function me(f){if(f&&(e.default.isIdentifier(f)||e.default.isStringLiteralLike(
f)||e.default.isNumericLiteral(f)))return f.text}function Qe(f,i,u=new Set){if(u.has(f))return;if(u=new Set(u).add(f),e.default.isStringLiteralLike(f)||e.default.
isNumericLiteral(f))return f.text;if(e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f)||e.default.isNonNullExpression(f)||e.default.isSatisfiesExpression(
f))return Qe(f.expression,i,u);if(e.default.isBinaryExpression(f)&&f.operatorToken.kind===e.default.SyntaxKind.PlusToken){let d=Qe(f.left,i,u),m=Qe(f.right,i,u);
return d!==void 0&&m!==void 0?d+m:void 0}let r=i?.getSymbolAtLocation(f);r&&r.flags&e.default.SymbolFlags.Alias&&(r=i?.getAliasedSymbol(r));let c=r?.valueDeclaration;
return c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer?Qe(c.initializer,
i,u):void 0}function pe(f,i){if(e.default.isPropertyAccessExpression(f))return{receiver:f.expression,name:f.name.text};if(e.default.isElementAccessExpression(f))
return{receiver:f.expression,name:f.argumentExpression?Qe(f.argumentExpression,i):void 0}}function Et(f){return e.default.canHaveDecorators(f)?e.default.getDecorators(
f)??[]:[]}function qo(f,i){for(let u of i.statements){if(!e.default.isImportDeclaration(u)||!e.default.isStringLiteral(u.moduleSpecifier))continue;let r=u.importClause?.
namedBindings;if(r&&e.default.isNamedImports(r)&&e.default.isIdentifier(f)){let c=r.elements.find(d=>d.name.text===f.text);if(c)return{module:u.moduleSpecifier.
text,export:c.propertyName?.text??c.name.text}}if(r&&e.default.isNamespaceImport(r)&&e.default.isPropertyAccessExpression(f)&&e.default.isIdentifier(f.expression)&&
r.name.text===f.expression.text)return{module:u.moduleSpecifier.text,export:f.name.text}}}function $e(f,i,u){let r=qo(f,i),c=r?.module==="@angular/core"?r.export:
void 0;if(c&&u){let d=e.default.isPropertyAccessExpression(f)?f.expression:f;u.getSymbolAtLocation(d)?.declarations?.some(a=>e.default.isImportSpecifier(a)||e.default.
isNamespaceImport(a)||e.default.isImportClause(a))||(c=void 0)}if(!c&&u){let d=u.getSymbolAtLocation(e.default.isPropertyAccessExpression(f)?f.name:f),m=new Set;
for(;d&&!m.has(d)&&m.size<32;){if(m.add(d),d.declarations?.some(a=>a.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){c=
d.name;break}for(let a of d.declarations??[]){let g=e.default.isImportSpecifier(a)?a.parent.parent.parent:e.default.isExportSpecifier(a)?a.parent.parent:void 0;
g&&(e.default.isImportDeclaration(g)||e.default.isExportDeclaration(g))&&g.moduleSpecifier&&e.default.isStringLiteral(g.moduleSpecifier)&&g.moduleSpecifier.text===
"@angular/core"&&(e.default.isImportSpecifier(a)||e.default.isExportSpecifier(a))&&(c=a.propertyName?.text??a.name.text)}if(c||!(d.flags&e.default.SymbolFlags.Alias))
break;d=u.getImmediateAliasedSymbol(d)}}return c}function Ho(f,i,u){let r=$e(f,i,u);if(r==="Component")return"component";if(r==="Directive")return"directive"}var Bo=new WeakMap,
Ko=new Map([[oe.ASTWithSource,"ASTWithSource"],[oe.LiteralPrimitive,"LiteralPrimitive"],[oe.LiteralArray,"LiteralArray"],[oe.LiteralMap,"LiteralMap"],[oe.Conditional,
"Conditional"],[oe.Binary,"Binary"],[oe.PropertyRead,"PropertyRead"],[oe.Call,"Call"],[oe.Interpolation,"Interpolation"],[oe.PrefixNot,"PrefixNot"]]);function $t(f){
let i=Bo.get(f);if(i)return i;i=[];function u(r){e.default.isClassDeclaration(r)&&i.push(r),e.default.forEachChild(r,u)}return u(f),Bo.set(f,i),i}function mt(f,i){
for(let u of Et(f)){if(!e.default.isCallExpression(u.expression))continue;let r=Ho(u.expression.expression,f.getSourceFile(),i);if(r&&u.expression.arguments[0])
return{kind:r,expression:u.expression.arguments[0]}}}var Nn=class f{constructor(i,u=[],r=new Map,c=new Map,d=[],m=new Map){this.checker=i;this.libraries=u;this.
bindings=r;this.ranges=c;this.sources=d;this.builtinIntegrity=m}checker;libraries;bindings;ranges;sources;builtinIntegrity;referenceCache=new WeakMap;referenceState={
indexed:new Set,bySymbol:new Map};computedOwnerEscapeCache=new WeakMap;ownerExposure={indexed:!1,owners:new Set};methodReplacementState={indexed:!1,writes:[],byMethod:new WeakMap};symbol(i){
return e.default.isIdentifier(i)&&e.default.isShorthandPropertyAssignment(i.parent)&&i.parent.name===i?this.checker?.getShorthandAssignmentValueSymbol(i.parent):
this.checker?.getSymbolAtLocation(e.default.isPropertyAccessExpression(i)?i.name:i)}computedValue(i,u=new Set){if(!i||!e.default.isCallExpression(i)||$e(i.expression,
i.getSourceFile(),this.checker)!=="computed")return{values:[],dynamic:!0};let r=i.arguments[0];return!r||!e.default.isArrowFunction(r)||r.parameters.length?{values:[],
dynamic:!0}:e.default.isBlock(r.body)?this.blockValue(r.body,u):this.evaluate(r.body,u)}fork(){let i=new f(this.checker,this.libraries,new Map(this.bindings),new Map(
[...this.ranges].map(([u,r])=>[u,{...r}])),this.sources,this.builtinIntegrity);return i.referenceCache=this.referenceCache,i.referenceState=this.referenceState,
i.computedOwnerEscapeCache=this.computedOwnerEscapeCache,i.ownerExposure=this.ownerExposure,i.methodReplacementState=this.methodReplacementState,i}unwrapped(i){
for(;e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(i)||e.default.isSatisfiesExpression(
i);)i=i.expression;return i}standard(i,u){let r=this.symbol(i);return r?.name===u&&!!r.declarations?.some(c=>this.libraries.some(d=>X(d,c.getSourceFile().fileName)))}ownInstanceFieldWrite(i){
if(!e.default.isPropertyAccessExpression(i)||i.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;let u=i;for(;u.parent&&!e.default.isClassDeclaration(
u.parent);)if(u=u.parent,e.default.isFunctionExpression(u)||e.default.isFunctionDeclaration(u))return!1;let r=u.parent;return!!r&&e.default.isClassDeclaration(r)&&
!r.heritageClauses?.length&&r.members.some(c=>e.default.isPropertyDeclaration(c)&&me(c.name)===i.name.text)}unknownIntrinsicMember(i,u){if(!e.default.isElementAccessExpression(
i)||Qe(i.argumentExpression,this.checker)!==void 0)return!1;let r=this.unwrapped(i.expression),c=8;for(;e.default.isIdentifier(r)&&c-- >0;){let g=this.symbol(r)?.
valueDeclaration;if(!g||!e.default.isVariableDeclaration(g)||!g.initializer)break;r=this.unwrapped(g.initializer)}let d=this.checker?.getTypeAtLocation(r);if(u===
"Array"?e.default.isArrayLiteralExpression(r)||!!d&&!!this.checker?.isArrayType(d):e.default.isRegularExpressionLiteral(r)||d?.getSymbol()?.name==="RegExp")return!0;
let a=i;for(;(e.default.isParenthesizedExpression(a.parent)||e.default.isAsExpression(a.parent)||e.default.isNonNullExpression(a.parent))&&a.parent.expression===
a;)a=a.parent;return!!d&&!!(d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&e.default.isCallExpression(a.parent)&&a.parent.arguments.includes(a)&&
!!pe(a.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(pe(a.parent.expression,this.checker).name??"")}builtinIntact(i){
let u=this.builtinIntegrity.get(i);if(u!==void 0)return u;let r=!0,c=d=>{if(!r||e.default.isTypeNode(d))return;e.default.isIdentifier(d)&&["Function","eval"].includes(
d.text)&&this.standard(d,d.text)&&(r=!1);let m=pe(d,this.checker);if(m?.name&&["constructor","eval","Function"].includes(m.name)&&(r=!1),e.default.isCallExpression(
d)){let a=pe(d.expression,this.checker);if(a?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(a.name)&&d.arguments[0]){let g=d.arguments[0],
E=8;for(;e.default.isIdentifier(g)&&E-- >0;){let b=this.symbol(g)?.valueDeclaration;if(!b||!e.default.isVariableDeclaration(b)||!b.initializer)break;g=this.unwrapped(
b.initializer)}this.unknownIntrinsicMember(g,i==="Array"?"Array":"RegExp")&&(r=!1)}}if(i==="Array"){let a=pe(d,this.checker),g=a?.name;if(g&&["includes","map","\
filter","some","every","find"].includes(g)&&this.written(this.accessUse(d))&&!this.ownInstanceFieldWrite(d)&&(r=!1),this.unknownIntrinsicMember(d,"Array")&&(r=!1),
g&&["constructor","__proto__","prototype"].includes(g)&&!(g==="prototype"&&a&&this.standard(a.receiver,"Object"))&&(r=!1),a&&this.standard(a.receiver,"Object")&&
(g===void 0||["getPrototypeOf","setPrototypeOf"].includes(g))&&(r=!1),g&&["getPrototypeOf","setPrototypeOf"].includes(g)&&(r=!1),e.default.isIdentifier(d)&&d.text===
"Object"&&this.standard(d,"Object")&&this.accessUse(d)===d&&(r=!1),e.default.isBindingElement(d)){let E=d.propertyName?e.default.isComputedPropertyName(d.propertyName)?
Qe(d.propertyName.expression,this.checker):me(d.propertyName):me(d.name);(E===void 0?d.propertyName&&e.default.isComputedPropertyName(d.propertyName):["construc\
tor","prototype","__proto__"].includes(E))&&(r=!1)}if(e.default.isIdentifier(d)&&d.text==="Reflect"&&this.standard(d,"Reflect")&&(r=!1),e.default.isCallExpression(
d)){let E=pe(d.expression,this.checker);if(E?.name==="defineProperty"&&this.standard(E.receiver,"Object")&&d.arguments[1]){let b=Qe(d.arguments[1],this.checker);
(b===void 0||["includes","map","filter","some","every","find"].includes(b))&&(r=!1)}}}if(e.default.isIdentifier(d)&&d.text===i&&this.standard(d,i)){let a=this.accessUse(
d),g=!!this.checker&&!!(this.checker.getTypeAtLocation(a).flags&(e.default.TypeFlags.NumberLike|e.default.TypeFlags.StringLike|e.default.TypeFlags.BooleanLike)),
E=e.default.isCallExpression(a.parent)&&a.parent.expression===a||e.default.isNewExpression(a.parent)&&a.parent.expression===a,b=e.default.isPropertyAccessExpression(
a)&&a.expression===d&&!!this.checker?.getTypeAtLocation(a).getCallSignatures().length,v=a.parent,D=i==="Number"&&a===d&&e.default.isCallExpression(v)&&v.arguments.
includes(a)&&e.default.isPropertyAccessExpression(v.expression)&&["map","filter","some","every","find"].includes(v.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(v.expression.expression))&&!!this.symbol(v.expression)?.declarations?.some(j=>this.libraries.some(te=>X(te,j.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(a)||!g&&!E&&!b&&!D)&&(r=!1)}e.default.forEachChild(d,c)};for(let d of this.sources)c(d);return this.builtinIntegrity.
set(i,r),r}nativeIntact(i){return this.builtinIntact(i)}hasOwnCall(i){return e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(i.expression)&&
i.expression.name.text==="hasOwn"&&this.standard(i.expression.expression,"Object")&&this.builtinIntact("Object")&&i.arguments.length===2}refine(i,u,r){if(i=this.
unwrapped(i),e.default.isPrefixUnaryExpression(i)&&i.operator===e.default.SyntaxKind.ExclamationToken){this.refine(i.operand,!u,r);return}if(e.default.isBinaryExpression(
i)&&(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken&&!u||i.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken&&u)){this.refine(i.left,u,
r),this.refine(i.right,u,r);return}if(e.default.isBinaryExpression(i)&&e.default.isTypeOfExpression(this.unwrapped(i.left))&&e.default.isStringLiteralLike(i.right)&&
i.right.text==="string"&&([e.default.SyntaxKind.EqualsEqualsEqualsToken,e.default.SyntaxKind.EqualsEqualsToken].includes(i.operatorToken.kind)&&u||[e.default.SyntaxKind.
ExclamationEqualsEqualsToken,e.default.SyntaxKind.ExclamationEqualsToken].includes(i.operatorToken.kind)&&!u)){let b=this.unwrapped(this.unwrapped(i.left).expression),
v=e.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;v&&(e.default.isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(v).some(
D=>this.written(this.accessUse(D)))&&this.ranges.set(v,{...this.ranges.get(v),string:!0})}let c,d,m,a=!1;if(u&&e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.name.text==="isSafeInteger"&&this.standard(i.expression.expression,"Number")&&this.builtinIntact("Number")&&i.arguments.length===1&&
(c=i.arguments[0],a=!0),e.default.isBinaryExpression(i)){let b=i.operatorToken.kind,v=this.evaluate(i.right,r);if(!v.dynamic&&v.values.length===1&&typeof v.values[0]==
"number"){let D=v.values[0];c=i.left,u||(b={[e.default.SyntaxKind.LessThanToken]:e.default.SyntaxKind.GreaterThanEqualsToken,[e.default.SyntaxKind.LessThanEqualsToken]:e.default.
SyntaxKind.GreaterThanToken,[e.default.SyntaxKind.GreaterThanToken]:e.default.SyntaxKind.LessThanEqualsToken,[e.default.SyntaxKind.GreaterThanEqualsToken]:e.default.
SyntaxKind.LessThanToken}[b]??e.default.SyntaxKind.Unknown),b===e.default.SyntaxKind.LessThanToken?m=Math.ceil(D)-1:b===e.default.SyntaxKind.LessThanEqualsToken?
m=Math.floor(D):b===e.default.SyntaxKind.GreaterThanToken?d=Math.floor(D)+1:b===e.default.SyntaxKind.GreaterThanEqualsToken?d=Math.ceil(D):c=void 0}}if(c){let b=this.
unwrapped(c),v=e.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;if(v&&(e.default.isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(
v).some(D=>this.written(this.accessUse(D)))){let D={...this.ranges.get(v)};if(a&&(D.integer=!0),d!==void 0&&(D.min=Math.max(D.min??-1/0,d)),m!==void 0&&(D.max=Math.
min(D.max??1/0,m)),this.ranges.set(v,D),D.integer&&Number.isSafeInteger(D.min)&&Number.isSafeInteger(D.max)&&D.max-D.min<128){let j=Array.from({length:Math.max(
0,D.max-D.min+1)},(U,$)=>D.min+$),te=this.bindings.get(v);this.bindings.set(v,{values:te&&!te.dynamic?te.values.filter(U=>j.includes(U)):j,dynamic:!1})}}}if(!u||
!e.default.isCallExpression(i))return;let g,E;if(e.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Ar\
ray")&&i.arguments.length===1){let b=this.evaluate(i.expression.expression,r);!b.dynamic&&b.values.every(v=>Array.isArray(v)&&!Tt.has(v)&&v.every(D=>typeof D=="\
string"||typeof D=="number"))&&(g=i.arguments[0],E={values:b.values.flatMap(v=>v),dynamic:!1})}else if(this.hasOwnCall(i)){let b=this.evaluate(i.arguments[0],r),
v=this.unwrapped(i.arguments[1]),D=e.default.isIdentifier(v)?this.symbol(v)?.valueDeclaration:void 0,j=this.evaluate(v,r);(D&&this.ranges.get(D)?.string||!j.dynamic&&
j.values.length>0&&j.values.every(U=>typeof U=="string"))&&!b.dynamic&&b.values.every(U=>!!U&&typeof U=="object"&&!Array.isArray(U))&&(g=i.arguments[1],E={values:b.
values.flatMap(U=>Object.keys(U)),dynamic:!1})}if(g&&E){g=this.unwrapped(g);let b=e.default.isIdentifier(g)?this.symbol(g)?.valueDeclaration:void 0;if(b&&(e.default.
isParameter(b)||e.default.isVariableDeclaration(b))&&!this.references(b).some(v=>this.written(this.accessUse(v)))){let v=this.bindings.get(b);this.bindings.set(
b,v&&!v.dynamic?{values:v.values.filter(D=>E.values.includes(D)),dynamic:!1}:E)}}}blockValue(i,u){let r=[],c=256,d=(a,g)=>{let E=g;for(let b of a){let v=[];for(let D of E){
if(--c<0){r.push({values:[],dynamic:!0});continue}let j=D.evaluator,te=Mo(b,i,this.checker);if(te){let U=j.evaluate(te.collection,u),$=U.values.filter(re=>Array.
isArray(re)&&!Tt.has(re)),ee=$.flat().filter(rt),ue=!U.dynamic&&$.length===U.values.length&&$.length>0&&$.every(re=>re.length<=32&&re.every(rt)),ne=j.evaluate(te.
input,u),ce=ne.dynamic?ee:ee.filter(re=>Ve(ne.values).some(le=>re===le));r.push({values:ce,dynamic:!ue||D.uncertain}),v.push({...D,uncertain:D.uncertain||!ue});
continue}if(e.default.isReturnStatement(b)){let U=b.expression?j.evaluate(b.expression,u):{values:[void 0],dynamic:!1};r.push({...U,dynamic:U.dynamic||D.uncertain})}else if(!e.default.
isThrowStatement(b))if(e.default.isBlock(b))v.push(...d(b.statements,[D]));else if(e.default.isIfStatement(b)){let U=j.evaluate(b.expression,u),$=Ve(U.values).filter(
ee=>ee!==Le);for(let ee of[!0,!1]){if(!U.dynamic&&!$.some(ce=>!!ce===ee))continue;let ue={evaluator:j.fork(),uncertain:D.uncertain};ue.evaluator.refine(b.expression,
ee,u);let ne=ee?b.thenStatement:b.elseStatement;v.push(...ne?d(e.default.isBlock(ne)?ne.statements:[ne],[ue]):[ue])}}else if(e.default.isVariableStatement(b)&&b.
declarationList.flags&e.default.NodeFlags.Const&&b.declarationList.declarations.every(U=>e.default.isIdentifier(U.name))){for(let U of b.declarationList.declarations)
j.bindings.set(U,j.declarationValue(U,u));v.push(D)}else{let U=$=>{e.default.isFunctionLike($)||e.default.isClassDeclaration($)||e.default.isClassExpression($)||
(e.default.isReturnStatement($)&&$.expression&&r.push({...j.evaluate($.expression,u),dynamic:!0}),e.default.forEachChild($,U))};U(b);for(let[$,ee]of j.bindings)
j.bindings.set($,{...ee,dynamic:!0});v.push({evaluator:j,uncertain:!0})}}E=v}return E},m=d(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return m.length&&
r.push({values:[void 0],dynamic:m.some(a=>a.uncertain)}),r.length?Ye(r):{values:[],dynamic:!1}}argumentValue(i,u){let r=u.dynamic;for(let c of this.references(i)){
let d=!1,m=c;for(;m.parent&&m.parent!==i.parent;){if(m=m.parent,e.default.isTryStatement(m)||e.default.isFunctionLike(m)){d=!1;break}e.default.isThrowStatement(
m)&&(d=!0)}if(!d&&(this.written(this.accessUse(c))&&(r=!0),u.values.some(a=>!!a&&typeof a=="object"))){let a=c.parent;!(e.default.isPropertyAccessExpression(a)&&
a.expression===c&&["includes","join"].includes(a.name.text)&&e.default.isCallExpression(a.parent)&&a.parent.expression===a&&this.builtinIntact("Array")&&u.values.
every(E=>Array.isArray(E)&&E.every(b=>b===null||["string","number","boolean","undefined"].includes(typeof b))))&&this.objectReferenceUnsafe(c,u)&&(r=!0)}}return{
...u,dynamic:r}}methodReplacementConstructor(i,u,r=new Set){if(i=this.unwrapped(i),r.has(i)||r.size>8)return!1;r=new Set(r).add(i);let c=this.symbol(i);c&&c.flags&
e.default.SymbolFlags.Alias&&(c=this.checker?.getAliasedSymbol(c));let d=c?.valueDeclaration;return d===u?!this.references(u).some(m=>this.written(this.accessUse(
m))):!!d&&e.default.isVariableDeclaration(d)&&e.default.isVariableDeclarationList(d.parent)&&!!(d.parent.flags&e.default.NodeFlags.Const)&&!this.references(d).some(
m=>this.written(m))&&!!d.initializer&&this.methodReplacementConstructor(d.initializer,u,r)}methodReplacementReceiver(i,u,r=new Set){if(i=this.unwrapped(i),!this.
checker||r.has(i)||r.size>8)return!1;if(r=new Set(r).add(i),e.default.isIdentifier(i)){let a=this.symbol(i)?.valueDeclaration;if(a&&this.references(a).some(g=>this.
written(g)))return!1;if(a&&e.default.isVariableDeclaration(a)&&e.default.isVariableDeclarationList(a.parent)&&a.parent.flags&e.default.NodeFlags.Const&&a.initializer)
return this.methodReplacementReceiver(a.initializer,u,r);if(!a||!e.default.isParameter(a))return!1}else{if(e.default.isNewExpression(i))return e.default.isClassDeclaration(
u.parent)&&this.methodReplacementConstructor(i.expression,u.parent);if(i.kind===e.default.SyntaxKind.ThisKeyword){let a=i.parent;for(;a&&!e.default.isClassDeclaration(
a)&&!e.default.isClassExpression(a);){if(e.default.isFunctionDeclaration(a)||e.default.isFunctionExpression(a)||e.default.canHaveModifiers(a)&&e.default.getModifiers(
a)?.some(g=>g.kind===e.default.SyntaxKind.StaticKeyword))return!1;a=a.parent}if(!a)return!1}else return!1}let c=me(u.name),d=this.checker.getTypeAtLocation(i);return!c||
d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)||d.getConstructSignatures().length?!1:this.checker.getPropertyOfType(d,c)?.valueDeclaration===u}methodReplacementCallable(i,u=new Set){
if(i=this.unwrapped(i),u.has(i)||u.size>8)return;if(u=new Set(u).add(i),e.default.isArrowFunction(i)||e.default.isFunctionExpression(i))return i;if(!e.default.isIdentifier(
i))return;let r=this.symbol(i);r&&r.flags&e.default.SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let c=r?.valueDeclaration;if(!(!c||c.getSourceFile().
isDeclarationFile||this.references(c).some(d=>this.written(d)))){if(e.default.isFunctionDeclaration(c))return c.body?c:void 0;if(e.default.isVariableDeclaration(
c)&&e.default.isVariableDeclarationList(c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer){let d=m=>{for(let a=m.parent;a;a=a.parent){if(e.default.
isPropertyDeclaration(a)&&!a.modifiers?.some(g=>g.kind===e.default.SyntaxKind.StaticKeyword))return a;if(e.default.isFunctionLike(a)){if((e.default.isArrowFunction(
a)||e.default.isFunctionExpression(a))&&e.default.isExternalModule(a.getSourceFile())&&!a.asteriskToken&&!a.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)){
let g=a;for(;(e.default.isParenthesizedExpression(g.parent)||e.default.isAsExpression(g.parent)||e.default.isTypeAssertionExpression(g.parent)||e.default.isNonNullExpression(
g.parent)||e.default.isSatisfiesExpression(g.parent))&&g.parent.expression===g;)g=g.parent;let E=e.default.isCallExpression(g.parent)&&g.parent.expression===g,b=!1;
if(E&&e.default.isFunctionExpression(a)&&!a.name){let v=D=>{e.default.isIdentifier(D)&&D.text==="arguments"&&(b=!0),b||e.default.forEachChild(D,v)};v(a)}if(E&&(!e.default.
isFunctionExpression(a)||!a.name&&!b))continue}return a}if(e.default.isSourceFile(a))return a}return m.getSourceFile()};return c.getSourceFile()===i.getSourceFile()&&
i.getStart()<c.getEnd()&&d(c)===d(i)?void 0:this.methodReplacementCallable(c.initializer,u)}}}methodReplacements(i){let u=this.methodReplacementState,r=u.byMethod.
get(i);if(r)return r;if(!u.indexed){u.indexed=!0;let m=a=>{if(!e.default.isTypeNode(a)){if(e.default.isBinaryExpression(a)&&a.operatorToken.kind===e.default.SyntaxKind.
EqualsToken){let g=pe(this.unwrapped(a.left),this.checker);g&&u.writes.push({...g,value:a.right})}if(e.default.isCallExpression(a)&&a.arguments.length===2){let g=pe(
this.unwrapped(a.expression),this.checker),E=this.unwrapped(a.arguments[1]);if(g?.name==="assign"&&this.standard(this.unwrapped(g.receiver),"Object")&&this.builtinIntact(
"Object")&&e.default.isObjectLiteralExpression(E)&&E.properties.every(b=>(e.default.isPropertyAssignment(b)||e.default.isShorthandPropertyAssignment(b))&&me(b.name)!==
void 0)){let b=new Map;for(let v of E.properties)e.default.isPropertyAssignment(v)&&me(v.name)!=="__proto__"?b.set(me(v.name),v.initializer):e.default.isShorthandPropertyAssignment(
v)&&b.set(v.name.text,v.name);for(let[v,D]of b)u.writes.push({receiver:a.arguments[0],name:v,value:D})}}e.default.forEachChild(a,m)}};for(let a of this.sources.
length?this.sources:[i.getSourceFile()])m(a)}let c=[],d=me(i.name);for(let m of u.writes){if(!d||m.name!==d||!this.methodReplacementReceiver(m.receiver,i))continue;
let a=this.methodReplacementCallable(m.value);!a?.body||a.asteriskToken||a.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||a.parameters.some(g=>!e.default.
isIdentifier(g.name)||g.dotDotDotToken||g.initializer)||c.push(a)}return u.byMethod.set(i,c),c}methodValue(i,u,r=new Set){if(!i.body||r.has(i)||r.size>40||!e.default.
isClassDeclaration(i.parent)||!i.modifiers?.some(E=>E.kind===e.default.SyntaxKind.ProtectedKeyword||E.kind===e.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(
E=>E.kind===e.default.SyntaxKind.AsyncKeyword||E.kind===e.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(E=>!e.default.isIdentifier(E.name)||
E.dotDotDotToken||E.initializer))return{values:[],dynamic:!0};let c=this.methodReplacements(i),d=c.length>0||this.computedOwnerEscaped(i.parent)||this.references(
i).some(E=>this.written(this.accessUse(E))),m=this.fork();for(let[E,b]of this.runtimeParameters(i).entries())m.bindings.set(b,this.argumentValue(b,u[E]??{values:[],
dynamic:!0}));let a=new Set(r).add(i),g=Ye([m.blockValue(i.body,a),...c.map(E=>{if(!E.body)return{values:[],dynamic:!0};let b=this.fork();for(let[D,j]of this.runtimeParameters(
E).entries())b.bindings.set(j,this.argumentValue(j,u[D]??{values:[],dynamic:!0}));let v=new Set(a).add(E);return e.default.isBlock(E.body)?b.blockValue(E.body,v):
b.evaluate(E.body,v)})]);return d?{...g,dynamic:!0,classDomain:void 0}:g}runtimeParameters(i){return i.parameters.filter(u=>!e.default.isIdentifier(u.name)||u.name.
text!=="this")}functionValue(i,u){let r=this.symbol(i.expression);r&&r.flags&e.default.SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let c=r?.valueDeclaration;
if(c&&e.default.isMethodDeclaration(c))return this.methodValue(c,i.arguments.map(g=>this.evaluate(g,u)),u);let d=c&&e.default.isFunctionDeclaration(c)?c:c&&e.default.
isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer&&e.default.isArrowFunction(c.initializer)?
c.initializer:void 0;if(!d?.body||d.getSourceFile().isDeclarationFile||!c||u.has(d)||u.size>40||d.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||
e.default.isFunctionDeclaration(d)&&d.asteriskToken||d.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||g.initializer)||this.references(c).
some(g=>this.written(this.accessUse(g))))return;let m=this.fork();for(let[g,E]of this.runtimeParameters(d).entries()){let b=this.evaluate(i.arguments[g],u);m.bindings.
set(E,this.argumentValue(E,b))}let a=new Set(u).add(d);return e.default.isBlock(d.body)?m.blockValue(d.body,a):m.evaluate(d.body,a)}exported(i){if(!e.default.isVariableDeclaration(
i)||!e.default.isVariableDeclarationList(i.parent)||!e.default.isVariableStatement(i.parent.parent))return!1;let u=i.parent.parent,r=u.parent;if(!e.default.isSourceFile(
r))return!1;if(u.modifiers?.some(m=>m.kind===e.default.SyntaxKind.ExportKeyword))return!0;let c=i.name,d=c&&this.checker?.getSymbolAtLocation(c);return!!d&&r.statements.
some(m=>e.default.isExportDeclaration(m)&&m.exportClause&&e.default.isNamedExports(m.exportClause)&&m.exportClause.elements.some(a=>this.checker?.getExportSpecifierLocalTargetSymbol(
a)===d))}inputOwned(i){if(Et(i).some(a=>$e(e.default.isCallExpression(a.expression)?a.expression.expression:a.expression,i.getSourceFile(),this.checker)==="Inpu\
t"))return!0;if(!e.default.isClassDeclaration(i.parent))return!1;let u=mt(i.parent,this.checker),r=u&&ot(u.expression,this)?.get("inputs");if(!r)return!1;let c=this.
evaluate(r),d=me(i.name),m=c.values.flatMap(a=>Array.isArray(a)?a:[a]);return c.dynamic||m.some(a=>typeof a=="string"?a.split(":")[0].trim()===d:a&&typeof a=="o\
bject"&&!Array.isArray(a)?a.name===d:!0)}accessUse(i){let u=i;for(;(e.default.isPropertyAccessExpression(u.parent)||e.default.isElementAccessExpression(u.parent))&&
u.parent.expression===u||(e.default.isParenthesizedExpression(u.parent)||e.default.isAsExpression(u.parent)||e.default.isTypeAssertionExpression(u.parent)||e.default.
isNonNullExpression(u.parent)||e.default.isSatisfiesExpression(u.parent))&&u.parent.expression===u;)u=u.parent;return u}written(i){let u=i;for(;;){let c=u.parent;
if((e.default.isParenthesizedExpression(c)||e.default.isAsExpression(c)||e.default.isTypeAssertionExpression(c)||e.default.isNonNullExpression(c)||e.default.isSatisfiesExpression(
c))&&c.expression===u||e.default.isPropertyAssignment(c)&&c.initializer===u||e.default.isShorthandPropertyAssignment(c)&&c.name===u||(e.default.isSpreadElement(
c)||e.default.isSpreadAssignment(c))&&c.expression===u||e.default.isArrayLiteralExpression(c)&&c.elements.some(d=>d===u)||e.default.isObjectLiteralExpression(c)&&
c.properties.some(d=>d===u))u=c;else break}let r=u.parent;return e.default.isBinaryExpression(r)&&r.left===u&&r.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&
r.operatorToken.kind<=e.default.SyntaxKind.LastAssignment||(e.default.isForOfStatement(r)||e.default.isForInStatement(r))&&r.initializer===u||(e.default.isPrefixUnaryExpression(
r)||e.default.isPostfixUnaryExpression(r))&&[e.default.SyntaxKind.PlusPlusToken,e.default.SyntaxKind.MinusMinusToken].includes(r.operator)||e.default.isDeleteExpression(
r)}objectReferenceUnsafe(i,u){let r=this.accessUse(i);if(this.written(r)||e.default.isCallExpression(r.parent)&&r.parent.expression===r)return!0;let c=u.values,
d=i;for(;d!==r;){let m=d.parent;if(e.default.isPropertyAccessExpression(m)||e.default.isElementAccessExpression(m)){let a=e.default.isPropertyAccessExpression(m)?
m.name.text:m.argumentExpression&&(e.default.isStringLiteralLike(m.argumentExpression)||e.default.isNumericLiteral(m.argumentExpression))?m.argumentExpression.text:
void 0;if(a===void 0){if(c.some(g=>!g||typeof g!="object"||Object.values(g).some(E=>E!==null&&typeof E=="object")))return!0;c=c.flatMap(g=>Object.values(g)),d=m;
continue}c=c.flatMap(g=>g&&typeof g=="object"?[g[a]??Le]:[Le])}d=m}return c.some(m=>m===Le||!!m&&typeof m=="object")}closedComputedBody(i){if(!i.modifiers?.some(
c=>c.kind===e.default.SyntaxKind.ReadonlyKeyword)||i.modifiers.some(c=>c.kind===e.default.SyntaxKind.StaticKeyword)||this.inputOwned(i)||e.default.isClassDeclaration(
i.parent)&&this.computedOwnerEscaped(i.parent)||this.references(i).some(c=>this.written(this.accessUse(c))))return;let u=i.initializer;if(!u||!e.default.isCallExpression(
u)||$e(u.expression,u.getSourceFile(),this.checker)!=="computed")return;let r=u.arguments[0];return r&&e.default.isArrowFunction(r)&&!r.parameters.length?r.body:
void 0}computedMemberValue(i,u=new Set){let r=this.closedComputedBody(i);return r?{...e.default.isBlock(r)?this.blockValue(r,u):this.evaluate(r,u),classDomain:r}:
{values:[],dynamic:!0}}computedCallBody(i){let u=this.symbol(i.expression)?.valueDeclaration;return u&&e.default.isPropertyDeclaration(u)?this.closedComputedBody(
u):void 0}trustedInputRead(i){if(!e.default.isCallExpression(i)||i.arguments.length||!e.default.isPropertyAccessExpression(i.expression)||i.expression.expression.
kind!==e.default.SyntaxKind.ThisKeyword)return!1;let u=this.symbol(i.expression)?.valueDeclaration;if(!u||!e.default.isPropertyDeclaration(u)||!u.modifiers?.some(
c=>c.kind===e.default.SyntaxKind.ReadonlyKeyword)||u.modifiers.some(c=>c.kind===e.default.SyntaxKind.StaticKeyword)||!e.default.isClassDeclaration(u.parent)||this.
computedOwnerEscaped(u.parent)||this.references(u).some(c=>this.written(this.accessUse(c))))return!1;let r=u.initializer;return!!r&&e.default.isCallExpression(r)&&
$e(r.expression,r.getSourceFile(),this.checker)==="input"}classGuardIntact(){if(!this.builtinIntact("RegExp"))return!1;let i=!0,u=r=>{if(!i||e.default.isTypeNode(
r))return;let c=pe(r,this.checker);if(e.default.isIdentifier(r)&&["Function","eval"].includes(r.text)&&this.standard(r,r.text)&&(i=!1),c?.name&&["getPrototypeOf",
"setPrototypeOf"].includes(c.name)&&(i=!1),this.unknownIntrinsicMember(r,"RegExp")&&(i=!1),c?.name&&["constructor","__proto__","prototype"].includes(c.name)&&!(c.
name==="prototype"&&this.standard(c.receiver,"Object"))&&(i=!1),c&&this.standard(c.receiver,"Object")&&(c.name===void 0||["getPrototypeOf","setPrototypeOf"].includes(
c.name))&&(i=!1),e.default.isIdentifier(r)&&r.text==="Object"&&this.standard(r,"Object")&&this.accessUse(r)===r&&(i=!1),e.default.isBindingElement(r)){let d=r.propertyName?
e.default.isComputedPropertyName(r.propertyName)?Qe(r.propertyName.expression,this.checker):me(r.propertyName):me(r.name);(d===void 0?r.propertyName&&e.default.
isComputedPropertyName(r.propertyName):["constructor","prototype","__proto__"].includes(d))&&(i=!1)}if(e.default.isElementAccessExpression(r)&&this.standard(r.expression,
"Object")&&(i=!1),e.default.isIdentifier(r)&&r.text==="Reflect"&&this.standard(r,"Reflect")&&(i=!1),(e.default.isPropertyAccessExpression(r)&&["test","exec"].includes(
r.name.text)&&this.written(r)||e.default.isElementAccessExpression(r)&&r.argumentExpression&&(!e.default.isStringLiteralLike(r.argumentExpression)||["test","exe\
c"].includes(r.argumentExpression.text))&&this.written(r)&&/RegExp|prototype/.test(r.expression.getText()))&&(i=!1),e.default.isCallExpression(r)&&pe(r.expression,
this.checker)){let d=pe(r.expression,this.checker).name;if((d==="getPrototypeOf"||d==="setPrototypeOf")&&(i=!1),d==="defineProperty"){let m=this.evaluate(r.arguments[1]);
(m.dynamic||m.values.some(a=>a==="test"||a==="exec"))&&(i=!1)}if(d&&["defineProperties","assign"].includes(d))for(let m of r.arguments.slice(1))e.default.isObjectLiteralExpression(
m)&&m.properties.some(a=>["test","exec"].includes(me(a.name)??""))&&(i=!1)}e.default.forEachChild(r,u)};for(let r of this.sources)u(r);return i}computedOwnerEscaped(i){
if(i.heritageClauses?.some(d=>d.token===e.default.SyntaxKind.ExtendsKeyword))return!0;if(!this.ownerExposure.indexed){this.ownerExposure.indexed=!0;let d=b=>{b&&
b.flags&e.default.SymbolFlags.Alias&&(b=this.checker?.getAliasedSymbol(b));let v=b?.valueDeclaration;v&&e.default.isClassDeclaration(v)&&this.ownerExposure.owners.
add(v)},m=new Set,a=b=>{if(!(!b||m.has(b))){if(m.add(b),b.isUnionOrIntersection()){for(let v of b.types)a(v);return}for(let v of b.aliasTypeArguments??[])a(v);if(b.
flags&e.default.TypeFlags.Object&&b.objectFlags&e.default.ObjectFlags.Reference)for(let v of this.checker?.getTypeArguments(b)??[])a(v);if(!b.getConstructSignatures().
length&&(d(b.getSymbol()),b.isClassOrInterface()))for(let v of b.getBaseTypes()??[])a(v)}},g=b=>{e.default.isTypeReferenceNode(b)&&d(this.checker?.getSymbolAtLocation(
b.typeName)),e.default.forEachChild(b,g)},E=b=>{if(e.default.isTypeNode(b)){g(b);return}if((e.default.isIdentifier(b)&&!(e.default.isPropertyAccessExpression(b.
parent)&&b.parent.name===b)||e.default.isPropertyAccessExpression(b))&&!e.default.isImportSpecifier(b.parent)&&!e.default.isImportClause(b.parent)&&!e.default.isExportSpecifier(
b.parent)&&!e.default.isExportAssignment(b.parent)){let v=this.symbol(b);v&&v.flags&e.default.SymbolFlags.Alias&&(v=this.checker?.getAliasedSymbol(v));let D=v?.
valueDeclaration;D&&e.default.isClassDeclaration(D)&&b!==D.name&&d(v)}e.default.isNewExpression(b)&&(d(this.symbol(this.unwrapped(b.expression))),a(this.checker?.
getTypeAtLocation(b))),(e.default.isAsExpression(b)||e.default.isTypeAssertionExpression(b))&&(a(this.checker?.getTypeAtLocation(b.expression)),a(this.checker?.
getTypeAtLocation(b))),(e.default.isParameter(b)||e.default.isPropertyDeclaration(b)||e.default.isVariableDeclaration(b)||e.default.isPropertyAccessExpression(b)||
e.default.isElementAccessExpression(b)||e.default.isCallExpression(b))&&a(this.checker?.getTypeAtLocation(b)),e.default.isClassDeclaration(b)&&b.heritageClauses?.
some(v=>v.token===e.default.SyntaxKind.ExtendsKeyword)&&a(this.checker?.getTypeAtLocation(b)),e.default.forEachChild(b,E)};for(let b of this.sources)E(b)}if(this.
ownerExposure.owners.has(i))return!0;let u=this.computedOwnerEscapeCache.get(i);if(u!==void 0)return u;let r=!1,c=d=>{if(!(r||e.default.isClassDeclaration(d)||e.default.
isClassExpression(d)||e.default.isFunctionDeclaration(d)||e.default.isFunctionExpression(d)||(e.default.isMethodDeclaration(d)||e.default.isGetAccessorDeclaration(
d)||e.default.isSetAccessorDeclaration(d))&&d.parent!==i)){if(d.kind===e.default.SyntaxKind.ThisKeyword){let m=d,a=!1;for(;(e.default.isParenthesizedExpression(
m.parent)||e.default.isAsExpression(m.parent)||e.default.isTypeAssertionExpression(m.parent)||e.default.isNonNullExpression(m.parent))&&m.parent.expression===m;)
a||=e.default.isAsExpression(m.parent)||e.default.isTypeAssertionExpression(m.parent),m=m.parent;let g=m.parent;(a||!(e.default.isPropertyAccessExpression(g)||e.default.
isElementAccessExpression(g))||g.expression!==m||e.default.isElementAccessExpression(g)&&this.written(this.accessUse(g)))&&(r=!0)}e.default.forEachChild(d,c)}};
for(let d of i.members)!e.default.isClassStaticBlockDeclaration(d)&&!(e.default.canHaveModifiers(d)&&e.default.getModifiers(d)?.some(m=>m.kind===e.default.SyntaxKind.
StaticKeyword))&&c(d);return this.computedOwnerEscapeCache.set(i,r),r}references(i){let u=this.referenceCache.get(i);if(u)return u;let r=i.name,c=r?this.checker?.
getSymbolAtLocation(r):void 0;if(!c)return[];c.flags&e.default.SymbolFlags.Alias&&(c=this.checker?.getAliasedSymbol(c));let d=a=>{if(!e.default.isTypeNode(a)){if(e.default.
isPropertyAccessExpression(a)||e.default.isIdentifier(a)&&!(e.default.isPropertyAccessExpression(a.parent)&&a.parent.name===a)){let g=this.symbol(a);if(g&&g.flags&
e.default.SymbolFlags.Alias&&(g=this.checker?.getAliasedSymbol(g)),g){let E=this.referenceState.bySymbol.get(g)??[];E.push(a),this.referenceState.bySymbol.set(g,
E)}}e.default.forEachChild(a,d)}};for(let a of this.sources.length?this.sources:[i.getSourceFile()])this.referenceState.indexed.has(a)||(this.referenceState.indexed.
add(a),d(a));let m=(c?this.referenceState.bySymbol.get(c)??[]:[]).filter(a=>a!==r);return this.referenceCache.set(i,m),m}declarationValue(i,u=new Set){let r=this.
evaluate(i.initializer,u),c=e.default.isVariableDeclaration(i)?!(e.default.isVariableDeclarationList(i.parent)&&i.parent.flags&e.default.NodeFlags.Const):e.default.
isPropertyDeclaration(i)?!i.modifiers?.some(m=>m.kind===e.default.SyntaxKind.ReadonlyKeyword)||this.inputOwned(i):!1;e.default.isPropertyDeclaration(i)&&e.default.
isClassDeclaration(i.parent)&&this.computedOwnerEscaped(i.parent)&&(c=!0);let d=[];for(let m of this.references(i)){let a=m.parent;if(this.written(this.accessUse(
m))&&(c=!0),e.default.isBinaryExpression(a)&&a.left===m&&a.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&a.operatorToken.kind<=e.default.SyntaxKind.
LastAssignment?(c=!0,a.operatorToken.kind===e.default.SyntaxKind.EqualsToken&&d.push(this.evaluate(a.right,u))):(e.default.isPostfixUnaryExpression(a)||e.default.
isPrefixUnaryExpression(a)&&[e.default.SyntaxKind.PlusPlusToken,e.default.SyntaxKind.MinusMinusToken].includes(a.operator))&&(c=!0),r.values.some(g=>!!g&&typeof g==
"object")){(this.exported(i)||e.default.isPropertyDeclaration(i)&&!i.modifiers?.some(D=>D.kind===e.default.SyntaxKind.PrivateKeyword))&&(c=!0);let g=e.default.isShorthandPropertyAssignment(
a)||e.default.isPropertyAssignment(a)?a.parent:void 0,E=g&&e.default.isObjectLiteralExpression(g)&&e.default.isCallExpression(g.parent)&&Ho(g.parent.expression,
g.getSourceFile(),this.checker),b=e.default.isCallExpression(a)&&this.hasOwnCall(a)&&a.arguments[0]===m,v=e.default.isSpreadAssignment(a)&&r.values.every(D=>!!D&&
typeof D=="object"&&!Array.isArray(D)&&Object.values(D).every(j=>j===null||typeof j!="object"));!E&&!v&&!b&&this.objectReferenceUnsafe(m,r)&&(c=!0)}}return{...Ye(
[r,...d]),dynamic:c||r.dynamic||d.some(m=>m.dynamic)}}parameterValues(i,u){let r=i.parent,c=e.default.isArrowFunction(r)&&e.default.isVariableDeclaration(r.parent)&&
e.default.isVariableDeclarationList(r.parent.parent)&&r.parent.parent.flags&e.default.NodeFlags.Const?r.parent:e.default.isMethodDeclaration(r)&&r.modifiers?.some(
b=>b.kind===e.default.SyntaxKind.PrivateKeyword)?r:void 0;if(!c||this.exported(c)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let d=this.references(
c),m=r.parameters.indexOf(i);if(!d.length)return{values:[],dynamic:!0};let a=d.map(b=>e.default.isCallExpression(b.parent)&&b.parent.expression===b&&b.parent.arguments[m]?
this.evaluate(b.parent.arguments[m],u):{values:[],dynamic:!0}),g=Ye(a),E=this.references(i).some(b=>this.written(this.accessUse(b))||g.values.some(v=>!!v&&typeof v==
"object")&&this.objectReferenceUnsafe(b,g));return{...g,dynamic:g.dynamic||E}}mapKeys(i,u){let r=this.symbol(i)?.valueDeclaration;if(!r||!(e.default.isVariableDeclaration(
r)||e.default.isPropertyDeclaration(r))||!r.initializer||!e.default.isNewExpression(r.initializer))return{values:[],dynamic:!0};if(this.exported(r)||(e.default.
isVariableDeclaration(r)?!(e.default.isVariableDeclarationList(r.parent)&&r.parent.flags&e.default.NodeFlags.Const):!r.modifiers?.some(m=>m.kind===e.default.SyntaxKind.
PrivateKeyword)))return{values:[],dynamic:!0};let c=this.symbol(r.initializer.expression);if(c?.name!=="Map"||!c.declarations?.some(m=>this.libraries.some(a=>X(
a,m.getSourceFile().fileName))))return{values:[],dynamic:!0};if(r.initializer.arguments?.length)return{values:[],dynamic:!0};let d=[];for(let m of this.references(
r)){let a=m.parent;if(!(e.default.isForOfStatement(a)&&a.expression===m)){if(!e.default.isPropertyAccessExpression(a)||a.expression!==m||!e.default.isCallExpression(
a.parent)||a.parent.expression!==a){d.push({values:[],dynamic:!0});continue}a.name.text==="set"?(d.push(this.evaluate(a.parent.arguments[0],u)),e.default.isExpressionStatement(
a.parent.parent)||d.push({values:[],dynamic:!0})):["get","has","delete","clear","entries","keys","values"].includes(a.name.text)||d.push({values:[],dynamic:!0})}}
return d.length?Ye(d):{values:[],dynamic:!0}}evaluate(i,u=new Set,r){if(!i||u.has(i)||u.size>40)return{values:[],dynamic:!0};let c=r?.(i);if(c)return c;u=new Set(
u).add(i);let d=m=>this.evaluate(m,u,r);if(e.default.isStringLiteralLike(i)||e.default.isNumericLiteral(i))return{values:[e.default.isNumericLiteral(i)?Number(i.
text):i.text],dynamic:!1};if(i.kind===e.default.SyntaxKind.TrueKeyword||i.kind===e.default.SyntaxKind.FalseKeyword)return{values:[i.kind===e.default.SyntaxKind.
TrueKeyword],dynamic:!1};if(i.kind===e.default.SyntaxKind.NullKeyword)return{values:[null],dynamic:!1};if(e.default.isIdentifier(i)&&i.text==="undefined"&&this.
checker&&!this.checker.getSymbolAtLocation(i)?.declarations?.length)return{values:[void 0],dynamic:!1};if(e.default.isParenthesizedExpression(i)||e.default.isAsExpression(
i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(i)||e.default.isSatisfiesExpression(i))return d(i.expression);if(e.default.isConditionalExpression(
i))return mi(d(i.condition),()=>d(i.whenTrue),()=>d(i.whenFalse));if(e.default.isPrefixUnaryExpression(i)){let m=d(i.operand);return i.operator===e.default.SyntaxKind.
ExclamationToken?{values:Ve(m.values).filter(a=>a!==Le).map(a=>!a),dynamic:m.dynamic}:[e.default.SyntaxKind.PlusToken,e.default.SyntaxKind.MinusToken,e.default.
SyntaxKind.TildeToken].includes(i.operator)?{values:m.values.filter(a=>typeof a=="number").map(a=>i.operator===e.default.SyntaxKind.MinusToken?-a:i.operator===e.default.
SyntaxKind.TildeToken?~a:a),dynamic:m.dynamic||!m.values.every(a=>typeof a=="number")}:{values:[],dynamic:!0}}if(e.default.isBinaryExpression(i)){let m=d(i.left);
if(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken)return Pn(m,()=>d(i.right),"||");if(i.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken)
return Pn(m,()=>d(i.right),"??");if(i.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken)return Pn(m,()=>d(i.right),"&&");let a=d(i.right);if([e.default.
SyntaxKind.MinusToken,e.default.SyntaxKind.AsteriskToken,e.default.SyntaxKind.SlashToken,e.default.SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let g=[],
E=!1;for(let b of Ve(m.values))for(let v of Ve(a.values)){if(!rt(b)||!rt(v)){E=!0;continue}let D=Number(b),j=Number(v),te=i.operatorToken.kind===e.default.SyntaxKind.
MinusToken?D-j:i.operatorToken.kind===e.default.SyntaxKind.AsteriskToken?D*j:i.operatorToken.kind===e.default.SyntaxKind.SlashToken?D/j:D%j;Number.isFinite(te)?
g.push(te):E=!0}return{values:g.slice(0,128),dynamic:m.dynamic||a.dynamic||E||!g.length||g.length>128}}if(i.operatorToken.kind===e.default.SyntaxKind.PlusToken)
return gi(m,a)}if(e.default.isTemplateExpression(i)){let m={values:[i.head.text],dynamic:!1};for(let a of i.templateSpans){let g=d(a.expression),E=[],b=!1;for(let D of m.
values)for(let j of Ve(g.values))rt(j)?E.push(`${String(D)}${String(j)}${a.literal.text}`):b=!0;g.dynamic&&E.push(...m.values,a.literal.text);let v=[];for(let D of et(
m))for(let j of et(g))rt(j)&&v.push(`${String(D)}${String(j)}${a.literal.text}`);m={values:E.slice(0,128),dynamic:m.dynamic||g.dynamic||b||E.length>128,fragments:m.
dynamic||g.dynamic||b,completeValues:v.slice(0,128)}}return m}if(e.default.isArrayLiteralExpression(i)){let m=i.elements.map(g=>e.default.isSpreadElement(g)?d(g.
expression):d(g)),a=m.flatMap(g=>g.values);return fi.set(a,Ye(m)),{values:[a],dynamic:m.some(g=>g.dynamic),fragments:m.some(g=>g.fragments)}}if(e.default.isObjectLiteralExpression(
i)){let m={},a=!1,g=!1;for(let E of i.properties){if(e.default.isSpreadAssignment(E)){let D=d(E.expression);a||=D.dynamic,g||=!!D.fragments;for(let j of D.values)
j&&typeof j=="object"&&!Array.isArray(j)&&Object.assign(m,j);continue}let b=me(E.name);if(!b){a=!0;continue}let v=e.default.isPropertyAssignment(E)?d(E.initializer):
e.default.isShorthandPropertyAssignment(E)?d(E.name):{values:[],dynamic:!0};m[b]=$o(v),a||=v.dynamic,g||=!!v.fragments}return{values:[m],dynamic:a,fragments:g}}
if(e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===e.default.SyntaxKind.ThisKeyword&&i.arguments.
length===0){let m=this.symbol(i.expression)?.valueDeclaration;if(m&&e.default.isPropertyDeclaration(m)&&m.modifiers?.some(a=>a.kind===e.default.SyntaxKind.ReadonlyKeyword)){
let a=i.parent;for(;a&&!e.default.isClassDeclaration(a);)a=a.parent;if(a===m.parent)return this.computedMemberValue(m,u)}}if(e.default.isCallExpression(i)){let m=this.
functionValue(i,u);if(m)return m}if(e.default.isElementAccessExpression(i)){let m=d(i.expression),a=d(i.argumentExpression),g=[];for(let E of m.values)for(let b of a.
values)E&&typeof E=="object"&&(typeof b=="string"||typeof b=="number")&&g.push(Object.hasOwn(E,b)?E[String(b)]:Le);return{values:Ve(g).filter(E=>E!==Le),dynamic:m.
dynamic||a.dynamic||!g.length||g.includes(Le)}}if(e.default.isPropertyAccessExpression(i)){let m=d(i.expression),a=[];for(let g of m.values)g&&typeof g=="object"&&
!Array.isArray(g)&&g[i.name.text]!==void 0&&a.push(g[i.name.text]);if(a.length)return{values:a,dynamic:m.dynamic||a.includes(Le)}}if(e.default.isIdentifier(i)||
e.default.isPropertyAccessExpression(i)){let m=this.symbol(i);if(m&&m.flags&e.default.SymbolFlags.Alias)try{m=this.checker.getAliasedSymbol(m)}catch{return{values:[],
dynamic:!0}}let a=m?.valueDeclaration??m?.declarations?.[0];if(a&&this.bindings.has(a)){let g=this.bindings.get(a),E=this.references(a).flatMap(b=>e.default.isBinaryExpression(
b.parent)&&b.parent.left===b&&b.parent.operatorToken.kind===e.default.SyntaxKind.EqualsToken?[d(b.parent.right)]:[]);return E.length?{...Ye([g,...E]),dynamic:!0}:
g}if(a&&e.default.isParameter(a))return this.parameterValues(a,u);if(a&&e.default.isBindingElement(a)&&e.default.isArrayBindingPattern(a.parent)&&a.parent.elements[0]===
a&&e.default.isVariableDeclaration(a.parent.parent)){let g=a.parent.parent.parent;if(e.default.isVariableDeclarationList(g)&&e.default.isForOfStatement(g.parent))
return this.mapKeys(g.parent.expression,u)}if(a&&e.default.isVariableDeclaration(a)&&!a.initializer&&e.default.isVariableDeclarationList(a.parent)&&e.default.isForOfStatement(
a.parent.parent)){let g=d(a.parent.parent.expression);return{values:g.values.flatMap(E=>Array.isArray(E)?E:[]),dynamic:!(a.parent.flags&e.default.NodeFlags.Const)||
g.dynamic||g.values.some(E=>!Array.isArray(E))}}if(a&&(e.default.isVariableDeclaration(a)||e.default.isPropertyDeclaration(a)||e.default.isPropertyAssignment(a)))
return this.declarationValue(a,u);if(!this.checker&&e.default.isIdentifier(i)){for(let g of i.getSourceFile().statements)if(e.default.isVariableStatement(g)){for(let E of g.
declarationList.declarations)if(e.default.isIdentifier(E.name)&&E.name.text===i.text)return d(E.initializer)}}}return{values:[],dynamic:!0}}};function Dn(f){for(;e.default.
isParenthesizedExpression(f)||e.default.isAsExpression(f);)f=f.expression;return f}function ot(f,i,u=new Set){if(f=Dn(f),u.has(f)||u.size>40)return;if(u=new Set(
u).add(f),!e.default.isObjectLiteralExpression(f)){let c=i.checker?.getSymbolAtLocation(f);c?.flags&&c.flags&e.default.SymbolFlags.Alias&&(c=i.checker?.getAliasedSymbol(
c));let d=c?.valueDeclaration;return d&&e.default.isVariableDeclaration(d)&&d.initializer&&d.initializer!==f?ot(d.initializer,i,u):void 0}let r=new Map;for(let c of f.
properties)if(e.default.isPropertyAssignment(c)){let d=me(c.name);d&&r.set(d,c.initializer)}else e.default.isShorthandPropertyAssignment(c)&&r.set(c.name.text,c.
name);return r}function Ce(f){return f.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?Ce({values:i,dynamic:!1}):[])}var Wo=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function Sa(f){let i=[],u=new Nn;for(let[r,c]of f){if(!r.endsWith(".ts"))continue;let d=e.default.createSourceFile(r,c,e.default.ScriptTarget.Latest,!0);for(let m of $t(
d)){let a=mt(m);if(!a)continue;let g=ot(a.expression,u),E=Ce(u.evaluate(g?.get("selector")))[0];E&&i.push({file:r,name:m.name?.text??"(anonymous)",selector:E,kind:a.
kind})}}return i.sort((r,c)=>r.file.localeCompare(c.file)||r.name.localeCompare(c.name))}async function xa(f){let i=f.policy.checks;if(!i)return{status:"not_con\
figured",valid:!f.requireSourceChecks&&f.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let u=K.default.resolve(f.root),r=K.default.resolve(
u,f.config.output),c=new Map,d=[],m=[],a=0,g=new Set,E=t=>{let n=JSON.stringify([t.file,t.line,t.column,t.rule,t.source,t.message,t.severity]);g.has(n)||(g.add(
n),d.push(t))},b=new Map,v={policy:f.policy,emit:E,recordProperty(t,n){let s=b.get(t)??new Set;s.add(n),b.set(t,s)},checked:()=>{a++},utilities:await Eo()},D=(t,n,s=0)=>({
file:Ut(u,t),text:n,offset:s}),j=(t,n,s,o="",p=0,l="error",h)=>E(We(D(t,o,p),n,l,s,l==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",h));async function te(t){if(!X(u,t)){j(t,"source-error","Source path escapes the project root.");return}let n=K.default.
relative(u,t).split(K.default.sep),s=u;try{for(let o of n)if(s=K.default.join(s,o),(await wt.default.lstat(s)).isSymbolicLink()){j(t,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await wt.default.stat(t)).isFile()){j(t,"source-error","Expected a source file.");return}return await wt.default.
readFile(t,"utf8")}catch(o){j(t,"source-error",`Cannot read source: ${o.message}`);return}}let U=[];for(let t of i.i18n?.dictionaries??[]){let n=K.default.resolve(
u,t.file),s=await te(n);if(s!==void 0)try{U.push((0,In.readMessageDictionary)(s,t.complete))}catch(o){j(n,"source-error",`Cannot use message dictionary: ${o.message}`,
s)}}let $=i.i18n?(0,In.createMessageChecks)(i.i18n,U,{messages:new Map(Object.entries(Oo)),complete:!0}):void 0,ee=(t,n,s,o,p)=>(l,h,y,S,w,k,A=[],C={start:w,end:k})=>{
a++;let W=s.slice(C.start,C.end).trim(),F=(0,Ie.withBaselineSubject)(We(D(t,n,o(w)),l,h,y,S,W),"i18n",y,W);E(p?(0,Ie.withBaselineContext)(F,...p,...A):F)},ue=[],
ne=K.default.join(u,"angular.json"),ce,re=!1;try{await wt.default.lstat(ne),re=!0}catch(t){t.code!=="ENOENT"&&j(ne,"source-error",`Cannot inspect Angular worksp\
ace: ${t.message}`)}if(re){let t=await te(ne);if(t!==void 0)try{let n=(0,Ie.workspaceSourceRoots)(ne,t);n.length===1&&(ce=n[0].styles);for(let{name:s,sourceRoot:o}of n){
let p=K.default.resolve(u,o),l=!X(r,p)&&!K.default.relative(u,p).split(K.default.sep).some(y=>Wt.has(y));if(l&&i.source_roots.some(y=>X(K.default.resolve(u,y),p)))
continue;let h=i.excluded_projects?.find(y=>y.name===s);if(h)ue.push({name:s,source_root:o,reason:h.reason});else{let y=l&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";E(We(D(ne,t),"uncovered-project","warning",`Angular pro\
ject ${s} is outside the inspected source roots: ${o}.`,`${y} ${di} For an intentional exclusion, record ${JSON.stringify(s)} with a reason in checks.excluded_p\
rojects.`,s))}}}catch(n){j(ne,"parse-error",n.message,t)}}async function le(t){if(!X(u,t))return j(t,"source-error","Source root escapes the project root."),0;if(X(
r,t)||K.default.relative(u,t).split(K.default.sep).some(n=>Wt.has(n)))return 0;try{let n=await wt.default.lstat(t);if(n.isSymbolicLink())return j(t,"source-erro\
r","Symlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let p of(await wt.default.readdir(t)).sort())o+=await le(K.default.join(t,p));
return o}if(!n.isFile()||!ba.has(K.default.extname(t)))return 0;let s=await te(t);return s===void 0?0:(c.set(t,s),1)}catch(n){return j(t,"source-error",`Cannot \
enumerate source: ${n.message}`),0}}for(let t of i.source_roots){let n=K.default.resolve(u,t);await le(n)||j(n,"source-error","Configured source root contains n\
o inspectable source files.")}let ge=[],de=[];function Y(t){let n=u;for(let s of K.default.relative(u,t).split(K.default.sep)){n=K.default.join(n,s);try{if(je.default.
lstatSync(n).isSymbolicLink())return!0}catch{return!1}}return!1}let ie=i.local_component_roots===void 0?[u]:[];for(let t of i.local_component_roots??[]){let n=K.default.
resolve(u,t);if(!X(u,n)||X(r,n)||Y(n)||K.default.relative(u,n).split(K.default.sep).some(s=>Wt.has(s.toLowerCase()))){j(n,"source-error","Local component root m\
ust be a project source directory without symlinks.");continue}try{if(je.default.statSync(n).isDirectory()){ie.push(n);continue}}catch{}j(n,"source-error","Loca\
l component root is not an accessible source directory.")}function be(t){return/\.d\.(?:ts|mts|cts)$/.test(t)||K.default.basename(t)==="package.json"}function Se(t,n=!1){
let s=K.default.resolve(t);if(!n&&(be(s)||/\.(?:js|mjs|cjs)$/.test(s))){let o=[...ge,...be(s)?de:[]].find(p=>X(p,s));if(o)try{return X(je.default.realpathSync(o),
je.default.realpathSync(s))}catch{return!0}}return!(!X(u,s)||Y(s)||!n&&X(K.default.join(u,"node_modules"),s))}function he(t,n=!1){let s=K.default.resolve(t);if(!Se(
s,n)){j(s,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=je.default.readFileSync(
s,"utf8");return!n&&X(u,s)&&!X(K.default.join(u,"node_modules"),s)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(s)&&!be(s)&&Ct(s,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&j(s,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function xe(t,n=!1){let s=K.default.resolve(t);if(!Se(s,n))return(n||je.default.
existsSync(s))&&j(s,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return je.default.statSync(
s).isFile()}catch{return!1}}function Pe(t,n=!1){let s=K.default.resolve(t);if(!n&&[...ge,...de].some(o=>X(o,s)))try{return[...ge,...de].some(o=>X(je.default.realpathSync(
o),je.default.realpathSync(s)))&&je.default.statSync(s).isDirectory()}catch{return!1}if(!X(u,s)||Y(s))return!1;try{return je.default.statSync(s).isDirectory()}catch{
return!1}}let Te={useCaseSensitiveFileNames:e.default.sys.useCaseSensitiveFileNames,readFile:t=>he(t,!0),fileExists:t=>xe(t,!0),readDirectory:t=>(Pe(t,!0)||j(K.default.
resolve(t),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},ut=new Set;function Ct(t,n){if(ut.has(t))return;ut.
add(t);let s=e.default.createSourceFile(t,n,e.default.ScriptTarget.Latest,!0),o=l=>{(l.startsWith(".")||K.default.isAbsolute(l))&&!Se(K.default.resolve(K.default.
dirname(t),l))&&j(t,"source-error",`Imported application source is outside the project or symlinked: ${l}`)};function p(l){(e.default.isImportDeclaration(l)||e.default.
isExportDeclaration(l))&&l.moduleSpecifier&&e.default.isStringLiteralLike(l.moduleSpecifier)&&o(l.moduleSpecifier.text),e.default.isImportTypeNode(l)&&e.default.
isLiteralTypeNode(l.argument)&&e.default.isStringLiteralLike(l.argument.literal)&&o(l.argument.literal.text),e.default.isCallExpression(l)&&l.expression.kind===
e.default.SyntaxKind.ImportKeyword&&l.arguments[0]&&e.default.isStringLiteralLike(l.arguments[0])&&o(l.arguments[0].text),e.default.forEachChild(l,p)}p(s);for(let l of s.
referencedFiles)o(l.fileName.startsWith(".")?l.fileName:"./"+l.fileName)}for(let[t,n]of c)t.endsWith(".ts")&&Ct(t,n);let we={target:e.default.ScriptTarget.Latest,
module:e.default.ModuleKind.ESNext,moduleResolution:e.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let t=K.default.
resolve(u,i.tsconfig),n=await te(t);if(n!==void 0){let s=e.default.parseConfigFileTextToJson(t,n);if(s.error)j(t,"parse-error",e.default.flattenDiagnosticMessageText(
s.error.messageText,`
`),n);else{let o=e.default.parseJsonConfigFileContent(s.config,Te,K.default.dirname(t));we=o.options;for(let p of o.errors)p.code!==18003&&j(t,"parse-error",e.default.
flattenDiagnosticMessageText(p.messageText,`
`),n)}}}let Re=e.default.createCompilerHost(we),fe=t=>Re.getCanonicalFileName(K.default.normalize(t)),qe=new Set([...c.keys()].map(fe)),Ue=t=>qe.has(fe(t)),He=e.default.
getDefaultLibFilePath(we),De,tt=K.default.join(u,"node_modules");try{je.default.statSync(tt).isDirectory()&&ge.push(tt,je.default.realpathSync(tt))}catch{}if(je.default.
existsSync(He)&&(De=K.default.dirname(He)),De&&X(u,De)&&!X(tt,De)&&Y(De)&&(j(De,"source-error","Packaged TypeScript library roots cannot traverse a source symli\
nk."),De=void 0),De){try{de.push(De,je.default.realpathSync(De))}catch{}Re.getDefaultLibFileName=t=>K.default.join(De,K.default.basename(e.default.getDefaultLibFilePath(
t))),Re.getDefaultLibLocation=()=>De}else!we.noLib&&[...c.keys()].some(t=>t.endsWith(".ts"))&&j([...c.keys()].find(t=>t.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let At=t=>{let n=K.default.resolve(t);return X(u,n)&&!X(tt,n)&&!Y(
n)?!0:[...ge,...de].some(s=>X(s,n))&&(Pe(n)||xe(n))},Vn=[...we.typeRoots??[],...we.rootDirs??[],...we.baseUrl?[we.baseUrl]:[]],qt=we.baseUrl??(typeof we.pathsBasePath==
"string"?we.pathsBasePath:i.tsconfig?K.default.dirname(K.default.resolve(u,i.tsconfig)):u);for(let t of Object.values(we.paths??{}))for(let n of t)Vn.push(K.default.
resolve(qt,n.split("*")[0]||"."));for(let t of Vn)At(t)||j(K.default.resolve(t),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(Re.readFile=t=>he(t),Re.fileExists=t=>xe(t),Re.directoryExists=t=>Pe(t),Re.realpath=t=>X(u,t)&&!X(tt,t)?t:Se(t)?(()=>{
try{return je.default.realpathSync(t)}catch{return t}})():t,Re.getDirectories=t=>Pe(t)?je.default.readdirSync(t,{withFileTypes:!0}).filter(n=>Pe(K.default.join(
t,n.name))).map(n=>n.name):[],Re.readDirectory=()=>[],Re.getCurrentDirectory=()=>u,De)for(let t of we.lib??[])xe(K.default.join(De,t))||j(K.default.join(De,t),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let Ae=e.default.createProgram([...c.keys()].filter(
t=>t.endsWith(".ts")),we,Re),I=Ae.getTypeChecker(),B=new Nn(I,de,void 0,void 0,Ae.getSourceFiles().filter(t=>!t.isDeclarationFile&&!X(tt,t.fileName))),nt=K.default.
join(r,"angular"),hi=t=>t.text.startsWith(".")&&X(nt,K.default.resolve(K.default.dirname(t.getSourceFile().fileName),t.text))||(I.getSymbolAtLocation(t)?.declarations?.
some(n=>X(nt,K.default.resolve(n.getSourceFile().fileName)))??!1),yi=e.default.createModuleResolutionCache(u,Re.getCanonicalFileName,we);function Fi(t,n,s){return e.default.
resolveModuleName(t,n.fileName,we,Re,yi,void 0,e.default.getModeForUsageLocation(n,s,we)).resolvedModule}let Go=Ro({angularOutput:nt,config:f.config,compilerHost:Re,
compilerOptions:we,resolutionCache:yi,checker:I,fileKey:fe,within:X,resolveModule:Fi,projectPath:t=>Ut(u,t),reviewValueImport(t,n,s){let o=/^(konva|@dagrejs\/dagre|dagre)(?:\/|$)/.
test(n.text),p=/^(@motion-canvas\/[^/]+|remotion|@remotion\/[^/]+)(?:\/|$)/.test(n.text);!o&&!p&&!/^(motion|motion-dom|framer-motion|animejs|ola|shifty|tweenjs)(?:\/|$)/.
test(n.text)||s&&!s.isExternalLibraryImport||(a++,E(We(D(t.fileName,t.text,n.getStart(t)),"unresolved","warning",p?`Review the direct playback engine reference \
to '${n.text}'.`:o?`Review the direct drawing engine reference to '${n.text}'. Angular component approvals do not cover this API.`:`Review the direct motion eng\
ine reference to '${n.text}'. Angular component approvals do not cover this API.`,p?"Prefer the generated playback entry for scenes and timed content.":o?"Use d\
rawing and drawing-layout for editing and layout. Review any specialist adapter separately.":"Prefer the generated motion entry. Check dependency approval and r\
educed motion for specialist integrations.",n.getText(t))))},warn(t,n,s,o){E(We(D(t.fileName,t.text,n.getStart(t)),"generated-internal-import","warning",s,o,n.getText(
t)))}});for(let t of Ae.getSourceFiles())Ue(t.fileName)&&Go(t);function bi(t){let n=B.evaluate(t.right);return[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.
BarBarEqualsToken,e.default.SyntaxKind.AmpersandAmpersandEqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken].includes(t.operatorToken.kind)?n:t.operatorToken.
kind===e.default.SyntaxKind.PlusEqualsToken?gi({values:[],dynamic:!0},n):{values:[],dynamic:!0}}function vi(t){if(jo(t)){let n;return{target:t.left,value:()=>n??=
bi(t)}}if(va(t))return{target:t.operand,value:()=>({values:[],dynamic:!0})}}function Si(t,n){let s=me(n.name),o=t.arguments.length?B.evaluate(t.arguments[0]):{values:s===
void 0?[]:[s],dynamic:s===void 0},p=Ve(o.values);return{values:p.filter(l=>typeof l=="string").map(l=>/^attr\.(style|class|id)$/.exec(l)?.[1]??l),dynamic:o.dynamic||
p.some(l=>typeof l!="string")}}for(let t of Ae.getSyntacticDiagnostics())t.file&&Ue(t.file.fileName)&&j(t.file.fileName,"parse-error",e.default.flattenDiagnosticMessageText(
t.messageText,`
`),t.file.text,t.start??0);let Ht=[],bt=t=>ge.some(n=>X(n,t))||X(u,t)&&K.default.relative(u,t).split(K.default.sep).includes("node_modules"),xi={...we,paths:void 0,
baseUrl:void 0},_o=e.default.createModuleResolutionCache(u,Re.getCanonicalFileName,xi),Rn=new Map,Gt=t=>t&&t.flags&e.default.SymbolFlags.Alias?I.getAliasedSymbol(
t):t;function Yo(t,n){let s=Rn.get(t);if(s!==void 0)return s;if(Rn.set(t,!1),t.text.startsWith(".")||K.default.isAbsolute(t.text)||!n.declarations?.some(S=>e.default.
isSourceFile(S)&&bt(S.fileName)))return!1;let o=t.getSourceFile(),p=Fi(t.text,o,t);if(!p||!bt(p.resolvedFileName))return!1;let l=we.paths||we.baseUrl?e.default.
resolveModuleName(t.text,o.fileName,xi,Re,_o,void 0,Ae.getModeForUsageLocation(o,t)).resolvedModule:p,h=l?.packageId?.name,y=!!l?.isExternalLibraryImport&&l.resolvedFileName===
p.resolvedFileName&&!!h&&(t.text===h||t.text.startsWith(h+"/"));return Rn.set(t,y),y}function Lt(t,n,s,o){if(!e.default.isStringLiteralLike(t)||o.has(t))return[];
let p=I.getSymbolAtLocation(t);if(!p||Gt(I.getExportsOfModule(p).find(w=>w.name===n))!==s)return[];if(Yo(t,p))return[{surface:{specifier:t,module:p},export:n}];
let l=new Set(o).add(t),h=[],y=[],S=!1;for(let w of p.declarations??[])if(e.default.isSourceFile(w))for(let k of w.statements){if(n==="default"&&e.default.isExportAssignment(
k)&&!k.isExportEquals){S=!0,h.push(...ki(Dn(k.expression),s,l));continue}if(!(!e.default.isExportDeclaration(k)||k.isTypeOnly)&&(!k.exportClause&&k.moduleSpecifier&&
n!=="default"&&y.push(k.moduleSpecifier),!(!k.exportClause||!e.default.isNamedExports(k.exportClause))))for(let A of k.exportClause.elements)A.name.text===n&&(S=
!0,!A.isTypeOnly&&(k.moduleSpecifier?h.push(...Lt(k.moduleSpecifier,(A.propertyName??A.name).text,s,l)):h.push(...wi(I.getExportSpecifierLocalTargetSymbol(A),s,
l))))}return S?h:y.flatMap(w=>Lt(w,n,s,l))}function wi(t,n,s){let o=[];for(let p of t?.declarations??[])e.default.isImportSpecifier(p)&&!p.isTypeOnly&&!p.parent.
parent.isTypeOnly?o.push(...Lt(p.parent.parent.parent.moduleSpecifier,(p.propertyName??p.name).text,n,s)):e.default.isImportClause(p)&&!p.isTypeOnly&&o.push(...Lt(
p.parent.moduleSpecifier,"default",n,s));return o}function ki(t,n,s=new Set){let o=e.default.isPropertyAccessExpression(t)?t.expression:e.default.isQualifiedName(
t)?t.left:void 0;if(!o){let y=e.default.isIdentifier(t)?B.symbol(t):I.getSymbolAtLocation(t);return wi(y,n,s)}let p=e.default.isPropertyAccessExpression(t)?t.name.
text:t.right.text,l=I.getSymbolAtLocation(o),h=new Set;for(;l&&!h.has(l);){h.add(l);for(let y of l.declarations??[]){if(e.default.isNamespaceImport(y)&&!y.parent.
isTypeOnly)return Lt(y.parent.parent.moduleSpecifier,p,n,s);if(e.default.isNamespaceExport(y)&&y.parent.moduleSpecifier&&!y.parent.isTypeOnly)return Lt(y.parent.
moduleSpecifier,p,n,s)}l=l.flags&e.default.SymbolFlags.Alias?I.getImmediateAliasedSymbol(l):void 0}return[]}let Qo=t=>i.approved_components.some(n=>n.module===t.
module&&n.export===t.export),Mn=new oe.DomElementSchemaRegistry;for(let t of Ae.getSourceFiles())for(let n of $t(t)){let s=mt(n,I),o,p=s?.kind;if(s){let A=ot(s.
expression,B),C=A?.get("selector");o=Ce(B.evaluate(C))[0],s.kind==="component"&&A&&(!C||o==="")&&(o=Mn.getDefaultComponentElementName())}if(!o)for(let A of n.members){
if(!e.default.isPropertyDeclaration(A)||!A.type||!e.default.isTypeReferenceNode(A.type))continue;let C=me(A.name);if(C!=="\u0275cmp"&&C!=="\u0275dir")continue;p=
C==="\u0275cmp"?"component":"directive";let W=A.type.typeArguments?.[1];W&&e.default.isLiteralTypeNode(W)&&e.default.isStringLiteral(W.literal)&&(o=W.literal.text)}
if(!o||!p)continue;let l=X(r,t.fileName)||f.policy.generated_components.some(A=>A.name===n.name?.text&&A.selector===o&&fe(t.fileName)===fe(K.default.resolve(u,A.
file))),h=bt(t.fileName)&&/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(t.fileName.replaceAll("\\","/")),y=!!s&&!t.isDeclarationFile&&!bt(t.fileName)&&
Se(t.fileName)&&!K.default.relative(u,t.fileName).split(K.default.sep).some(A=>Wt.has(A.toLowerCase()))&&ie.some(A=>X(A,t.fileName)),S=l?"generated":h?"angular":
y?"application":bt(t.fileName)?"external":"unknown",w=Ue(t.fileName)?"inside":y?"outside":"not-applicable",k=S==="application"&&w==="outside"?i.unchecked_local_components??
"error":S==="generated"||S==="angular"||S==="application"?"allow":"error";Ht.push({file:t.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:p,node:n,ownership:S,
inspection:w,usage:k})}for(let t of f.policy.generated_components)Ht.some(n=>n.ownership==="generated"&&fe(n.file)===fe(K.default.resolve(u,t.file))&&n.selector===
t.selector&&n.name===t.name)||Ht.push({...t,ownership:"generated",inspection:"not-applicable",usage:"allow"});function Ei(t){return Et(t).some(n=>e.default.isCallExpression(
n.expression)&&$e(n.expression.expression,t.getSourceFile(),I)==="Pipe")?!0:t.members.some(n=>{if(!e.default.isPropertyDeclaration(n)||me(n.name)!=="\u0275pipe"||
!n.type||!e.default.isTypeReferenceNode(n.type))return!1;let s=n.type.typeName;if(e.default.isIdentifier(s))return $e(s,t.getSourceFile(),I)==="\u0275\u0275PipeDeclaratio\
n";if(e.default.isQualifiedName(s)&&e.default.isIdentifier(s.left)){for(let o of t.getSourceFile().statements)if(e.default.isImportDeclaration(o)&&e.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&e.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===s.left.text&&s.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let Ti=new Map(Ht.filter(t=>t.node).map(t=>[t.node,t]));
function On(t){for(let n of Et(t)){let s=n.expression;if(e.default.isCallExpression(s)&&$e(s.expression,t.getSourceFile(),I)==="NgModule")return s}}function Ci(t){
if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t)||e.default.isNonNullExpression(t))return t.expression;
if(!e.default.isCallExpression(t)||t.arguments.length!==1||$e(t.expression,t.getSourceFile(),I)!=="forwardRef")return;let n=Dn(t.arguments[0]);if(!e.default.isArrowFunction(
n)&&!e.default.isFunctionExpression(n))return;if(!e.default.isBlock(n.body))return n.body;let[s]=n.body.statements;if(n.body.statements.length===1&&e.default.isReturnStatement(
s))return s.expression}function Ai(t){if(t){if(e.default.isVariableDeclaration(t))return t.initializer;if(e.default.isExportAssignment(t)&&!t.isExportEquals)return t.
expression}}function lt(t,n,s=new Set,o=[],p=!1){if(s.has(t)){p&&(n.incompleteModule=!0);return}let l=new Set(s).add(t);if(e.default.isArrayLiteralExpression(t)||
e.default.isTupleTypeNode(t)){for(let V of t.elements)lt(e.default.isSpreadElement(V)?V.expression:V,n,l,o,p);return}let h=Ci(t);if(h){lt(h,n,l,o,p);return}if(p&&
e.default.isCallExpression(t)&&e.default.isPropertyAccessExpression(t.expression)){let V=t.expression.expression,L=Gt(I.getSymbolAtLocation(V)),M=I.getTypeAtLocation(
t).getProperty("ngModule"),q=M&&I.getTypeOfSymbolAtLocation(M,t).getConstructSignatures();if(L&&q?.length===1&&q[0].getReturnType().getSymbol()===L){lt(V,n,l,o,
p);return}}if(t.kind===e.default.SyntaxKind.NeverKeyword)return;let y=e.default.isTypeQueryNode(t)?t.exprName:e.default.isTypeReferenceNode(t)?t.typeName:t,S=Gt(
e.default.isIdentifier(y)||e.default.isPropertyAccessExpression(y)?B.symbol(y):I.getSymbolAtLocation(y)),w=S?.valueDeclaration??S?.declarations?.[0],k=Ai(w);if(k){
lt(k,n,l,o,p);return}if(!S||!w||!e.default.isClassDeclaration(w)){p&&(n.incompleteModule=!0);return}let A=Ti.get(w),C=bt(w.getSourceFile().fileName)?ki(y,S):[];
if(A){let V=n.declarations.get(A)??[];for(let L of C)V.push({module:L.surface.specifier.text,export:L.export});for(let L of o)for(let M of I.getExportsOfModule(
L.module))Gt(M)===S&&V.push({module:L.specifier.text,export:M.name});n.declarations.set(A,V);return}let W=[...o,...C.map(V=>V.surface)];for(let V of w.members)if(e.default.
isPropertyDeclaration(V)&&me(V.name)==="\u0275mod"&&V.type&&e.default.isTypeReferenceNode(V.type)){let L=V.type.typeArguments?.[3];L?lt(L,n,l,W,p):p&&(n.incompleteModule=
!0);return}let F=On(w);if(F){let V=F.arguments[0];if(!V)return;let L=ot(V,B),M=L?.get("exports");M?lt(M,n,l,W,!0):L||(n.incompleteModule=!0);return}p&&!Ei(w)&&(n.
incompleteModule=!0)}let Li=()=>({declarations:new Map,incompleteModule:!1}),Pi=new Map;for(let t of Ae.getSourceFiles())if(!(t.isDeclarationFile||bt(t.fileName)))
for(let n of $t(t)){let s=On(n)?.arguments[0],o=s&&ot(s,B),p=o?.get("declarations");if(!p)continue;let l=Li();lt(p,l,void 0,void 0,!0);let h=[...l.declarations.
keys()],y=o?.get("imports");y&&lt(y,l,void 0,void 0,!0);for(let S of h)S.node&&Pi.set(S.node,l)}let Di=new Map;function Ni(t,n){let s=Di.get(t);if(s)return s;let o=n?.
get("imports"),p=Pi.get(t),l=p??Li();o&&!p&&lt(o,l);let h=Ti.get(t);!p&&h?.kind==="component"&&l.declarations.set(h,[]);let y=n?.get("standalone");return!p&&y&&
B.evaluate(y).values.includes(!1)&&(l.incompleteModule=!0),Di.set(t,l),l}let Ii=new oe.SelectorMatcher,Vi=new Map;for(let t of Ht)try{let n=oe.CssSelector.parse(
t.selector);Ii.addSelectables(n,t),t.node&&Vi.set(t.node,n)}catch{Ue(t.file)&&j(t.file,"parse-error",`Invalid Angular selector ${t.selector}.`)}let jn="Check th\
e template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function Ri(t,n,s=!1){let o=(0,oe.createCssSelectorFromNode)(
t),p=new Set,l=!1;return Ii.match(o,(h,y)=>{y.kind==="directive"&&y.ownership==="angular"&&h.element&&h.element===o.element&&n?.declarations.get(y)?.some(S=>/^@angular\/(core|common|forms|router)$/.
test(S.module))&&(l=!0),(n?.declarations.has(y)||!y.node||s&&(y.inspection==="inside"||y.ownership!=="application"))&&p.add(y)}),{matches:p,angularElement:l}}let cn=new Set,
Mi=new Set,at=new Set,dn=new Map,Bn=new Map,Kn=new Set,Wn=new Set,Oi=new Map;function Me(t,n,s,o,p){j(t,"unresolved",o,n,s,"warning",p)}function Ne(t,n,s,o,p="",l=v,h=at){
let y=new Set,S=new Set(et(t)),w=!!t.fragments,k={...l,separateLiteralValues:l.separateLiteralValues||!!(t.dynamic&&t.fragments),emit:C=>{let W=C;if(w){let V=/Concrete value (.+?) in /.
exec(C.message)?.[1]??"",L=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(V);(C.rule==="parse-error"||C.rule==="literal-token"&&!L||C.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(C.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(C.source)))&&(W={...C,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+C.message})}if(t.fragments){let V=C.source.slice(
C.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(C.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(V))){let M=s.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(C.source)?.[0]||n,q=W.rule==="literal-token"?/Concrete value (.+?) in /.exec(W.message)?.[1]:void 0,
R=q?`${M}:(dynamic expression; fixed ${q})`:`${M}:(dynamic expression)`;W={...W,source:l===v?`${o.text.slice(o.offset).split(`
`)[0]} :: ${R}`:R}}}let F=`${W.file}:${W.line}:${W.column}:${W.rule}:${W.message}:${W.source}`;t.dynamic&&w&&W.rule==="unresolved"||y.has(F)||(y.add(F),l.emit(W))}};
for(let C of t.values)if(w=!!t.fragments&&!S.has(C),!(C===Le||C===null||C===void 0||typeof C=="boolean")&&!(w&&typeof C=="string"&&Wo.test(C))){if(Array.isArray(
C)){w=!1,Ne(fi.get(C)??{values:C,dynamic:!1,fragments:t.fragments,completeValues:S.has(C)?C:void 0},n,s,o,p,k,h);continue}if(typeof C=="object"){w=!1;for(let[W,
F]of Object.entries(C)){if(n==="class"){st(F)&&(0,Ee.checkClasses)(W,o,k,h);continue}Ne(zt(F),"style",W,o,"",k,h)}}else n==="class"?(0,Ee.checkClasses)(String(C),
o,k,h):n==="css"?(0,Ee.checkCSS)(String(C),o,k):(0,Ee.checkStyle)(s.replace(/^--%NS%/,"--"),String(C)+p,o,k)}let A=n==="class"&&t.classDomain&&Co(t.classDomain,
{utilities:l.utilities,resolveComputed:C=>B.computedCallBody(C),isTrustedInputRead:C=>B.trustedInputRead(C),intrinsicRegExpTestIntact:B.classGuardIntact()});t.dynamic&&
!A&&l.emit(We(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function ke(t){for(;e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t);)t=t.expression;return t}function ji(t){let n=I.getNonNullableType(I.getTypeAtLocation(
t));function s(p,l=0){if(l>32)return!1;let h=w=>s(w,l+1);if(p.isUnion())return p.types.every(h);if(p.isIntersection())return p.types.some(h);if(p.flags&e.default.
TypeFlags.TypeParameter){let w=I.getBaseConstraintOfType(p);return!!w&&h(w)}let y=p.getSymbol();return y?.name==="Element"&&y.declarations?.some(w=>{let k=w.getSourceFile().
fileName;return e.default.isInterfaceDeclaration(w)&&K.default.basename(k)==="lib.dom.d.ts"&&de.some(A=>X(A,k))})?!0:(y&&y.flags&(e.default.SymbolFlags.Class|e.default.
SymbolFlags.Interface)?I.getDeclaredTypeOfSymbol(y):p).getBaseTypes()?.some(h)??!1}let o=I.getPropertyOfType(n,"animate")?.declarations;return!!o?.length&&s(n)&&
o.every(p=>{let l=p.getSourceFile().fileName;return e.default.isMethodSignature(p)&&K.default.basename(l)==="lib.dom.d.ts"&&de.some(h=>X(h,l))})}function Zo(t,n){
a++;let s=new Map([["duration","animation-duration"],["delay","animation-delay"],["endDelay","animation-delay"],["easing","animation-timing-function"]]),o=!1;function p(T,O){
let N=s.get(T);if(N){o||=O.dynamic;for(let P of et(O))P==null||T==="duration"&&P==="auto"||(typeof P=="number"&&T!=="easing"?(0,Ee.checkStyle)(N,P+"ms",n,v):typeof P==
"string"?(0,Ee.checkStyle)(N,P,n,v):o=!0)}}let l={values:[],dynamic:!0},h={definite:!1,value:l};function y(T){let O=T.filter(N=>N!==void 0);if(O.length)return{definite:O.
length===T.length&&O.every(N=>N.definite),value:Ye(O.map(N=>N.value))}}function S(T){for(;!e.default.isStatement(T);){if(e.default.isFunctionLike(T)||e.default.
isSourceFile(T))return;T=T.parent}return T}function w(T){return e.default.isBinaryExpression(T)&&(T.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken||
T.operatorToken.kind===e.default.SyntaxKind.BarBarToken||T.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken)}function k(T,O,N){let P=S(O),H=P&&
S(T)?.parent===P.parent&&(e.default.isBlock(P.parent)||e.default.isSourceFile(P.parent))?P.parent:void 0,x=new Map,z=new Set;function J(ye,it){return z.size>=128||
z.has(ye)||B.exported(ye)?!1:(z.add(ye),B.references(ye).every(dt=>{let Fe=B.accessUse(dt);for(;!pe(ke(Fe),I)&&(e.default.isConditionalExpression(Fe.parent)&&Fe.
parent.condition!==Fe||w(Fe.parent));)Fe=B.accessUse(Fe.parent);let Ze=S(Fe),jt=!!P&&!!H&&Ze?.parent===H;if(jt&&Ze.pos>=P.end)return!0;let Ft=ke(Fe);if(B.written(
Fe)){let ft=Fe.parent,si=pe(Ft,I),ri=N?Ft===dt?"value":void 0:si&&ke(si.receiver)===dt?si.name:void 0;if(!it||!jt||!e.default.isExpressionStatement(Ze)||!e.default.
isBinaryExpression(ft)||ft.operatorToken.kind!==e.default.SyntaxKind.EqualsToken||ke(Ze.expression)!==ft||ri===void 0)return!1;if(Ze===P)return ft.right.pos<=O.
pos&&O.end<=ft.right.end;let mo=x.get(ri);return(!mo||mo.pos<ft.right.pos)&&x.set(ri,ft.right),!0}if(N)return!0;if(e.default.isPropertyAccessExpression(Ft)||e.default.
isElementAccessExpression(Ft))return!(e.default.isCallExpression(Fe.parent)&&Fe.parent.expression===Fe);let Be=Fe.parent;if(e.default.isSpreadAssignment(Be))return!0;
if(e.default.isVariableDeclaration(Be)&&e.default.isIdentifier(Be.name)&&Be.initializer===Fe&&e.default.isVariableDeclarationList(Be.parent)&&Be.parent.flags&e.default.
NodeFlags.Const)return J(Be,it&&ke(Fe)===dt);if(!e.default.isCallExpression(Be)||Be.arguments[1]!==Fe)return!1;let pt=pe(ke(Be.expression),I);return pt?.name===
"animate"&&ji(pt.receiver)}))}if(!J(T,!0))return;let Q=T.initializer&&ke(T.initializer);if(!(!N&&x.size&&(!Q||!e.default.isObjectLiteralExpression(Q)||Q.properties.
some(ye=>e.default.isGetAccessorDeclaration(ye)||e.default.isSetAccessorDeclaration(ye)))))return x}let A=128,C=new Map,W=!1,F=[],V=new Map;function L(T){let O=R(
T,!0);return O.dynamic&&F.push(T),O}function M(T){let O=B.symbol(T);O&&O.flags&e.default.SymbolFlags.Alias&&(O=I.getAliasedSymbol(O));let N=O?.valueDeclaration;
return N&&e.default.isVariableDeclaration(N)&&e.default.isVariableDeclarationList(N.parent)?N:void 0}function q(T,O){for(;T!==O;){let N=B.accessUse(T);if(ke(N)!==
T)return!1;let P=N.parent;if(e.default.isPrefixUnaryExpression(P))return P.operator===e.default.SyntaxKind.ExclamationToken;if(!e.default.isBinaryExpression(P)||
P.operatorToken.kind!==e.default.SyntaxKind.AmpersandAmpersandToken&&P.operatorToken.kind!==e.default.SyntaxKind.BarBarToken)return!1;T=P}return!0}function R(T,O=!1){
return--A<0?l:B.evaluate(T,new Set,N=>{if(e.default.isConditionalExpression(N))return mi(L(N.condition),()=>R(N.whenTrue),()=>R(N.whenFalse));if(e.default.isIdentifier(
N)){let x=M(N)??B.symbol(N)?.valueDeclaration;if(!x)return N.text==="undefined"?void 0:l;let z=q(N,O&&T?ke(T):void 0),J=C.get(x);if(J!==void 0)return J==="falsy"&&
!z?(W=!0,l):zt(J===!0);let Q=l;if(e.default.isVariableDeclaration(x))if(x.parent.flags&e.default.NodeFlags.Const)Q=R(x.initializer,z);else{let ye=k(x,N,!0);ye&&
(Q=R(ye.get("value")??x.initializer))}return(Q.dynamic||Q.values.length>1)&&I.getTypeAtLocation(N).flags&e.default.TypeFlags.BooleanLike&&F.push(x),Q}if(e.default.
isArrayLiteralExpression(N)||e.default.isObjectLiteralExpression(N)||e.default.isCallExpression(N))return l;let P=pe(N,I);if(!P)return;if(P.name===void 0)return l;
let H=_(P.receiver,P.name,!0,N);return H?H.definite?H.value:Ye([H.value,zt(void 0)]):zt(void 0)})}function _(T,O,N=!1,P=T){if(--A<0)return h;if(T=ke(T),e.default.
isIdentifier(T)){let H=M(T);if(H?.initializer&&!(I.getTypeAtLocation(T).flags&e.default.TypeFlags.NumberLike)){if(!(H.parent.flags&e.default.NodeFlags.Const))return h;
let x=ke(H.initializer);if(e.default.isIdentifier(x))return _(x,O,N,P);let z=k(H,P,!1);if(!z)return h;let J=z.get(O);return J?{definite:!0,value:R(J)}:_(x,O,N,P)}}
if(e.default.isConditionalExpression(T)||w(T)&&T.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken){let[H,x,z]=e.default.isConditionalExpression(
T)?[T.condition,T.whenTrue,T.whenFalse]:[T.left,T.right,void 0],J=F.length,Q=W,ye=L(H),it=new Set(F.slice(J)),dt=Ve(ye.values),Fe=[],Ze=A;(ye.dynamic||dt.some(Boolean))&&
Fe.push(_(x,O,N,P));let jt=A;(ye.dynamic||dt.some(pt=>!pt))&&Fe.push(z?_(z,O,N,P):void 0);let Ft=Math.min(Ze-jt,jt-A);for(let pt of it)V.set(pt,(V.get(pt)??0)+Ft);
let Be=y(Fe);return Be||(F.length=J,W=Q),Be}if(w(T)){let H=ke(T.left),x=e.default.isIdentifier(H)?M(H):void 0,z=x?.initializer&&x.parent.flags&e.default.NodeFlags.
Const?ke(x.initializer):H;if(e.default.isObjectLiteralExpression(z))return _(H,O,N,P)}if(e.default.isObjectLiteralExpression(T)){let H;for(let x=T.properties.length-
1;x>=0;x--){let z=T.properties[x],J;if(e.default.isSpreadAssignment(z))J=_(z.expression,O,!0,z.expression);else{let Q=e.default.isComputedPropertyName(z.name)?Qe(
z.name.expression,I):me(z.name);Q===void 0?J=h:Q===O&&(J={definite:!0,value:R(e.default.isPropertyAssignment(z)?z.initializer:e.default.isShorthandPropertyAssignment(
z)?z.name:void 0)})}if(J&&(H=H?{definite:J.definite,value:Ye([J.value,H.value])}:J,H.definite))break}return H}return N?h:O==="duration"?{definite:!0,value:R(T)}:
void 0}function Z(T){if(e.default.isParameter(T)&&T.questionToken)return!1;if(!I.isTypeAssignableTo(I.getUndefinedType(),I.getBooleanType()))return!0;if(e.default.
isParameter(T)||!T.initializer)return!1;let O=ke(T.initializer);return O.kind===e.default.SyntaxKind.TrueKeyword||O.kind===e.default.SyntaxKind.FalseKeyword||e.default.
isPrefixUnaryExpression(O)&&O.operator===e.default.SyntaxKind.ExclamationToken}function G(T){A=128,W=!1,F.length=0,V.clear();let O=_(t,T);if(W)return h;let N=new Set,
P=new Set;for(let Q of F)N.has(Q)&&P.add(Q),N.add(Q);if(A>=0&&(!O||!P.size))return O;let x=(A<0?[...new Set([...N,...V.keys()])].sort((Q,ye)=>(V.get(ye)??0)-(V.
get(Q)??0)):[...P]).find(Q=>(e.default.isVariableDeclaration(Q)||e.default.isParameter(Q))&&e.default.isIdentifier(Q.name)&&!!(I.getTypeAtLocation(Q.name).flags&
e.default.TypeFlags.BooleanLike)&&!B.references(Q).some(ye=>B.written(B.accessUse(ye))));if(!x||C.size>=4)return h;C.set(x,!0);let z=G(T);C.set(x,Z(x)?!1:"falsy");
let J=G(T);return C.delete(x),y([z,J])}for(let T of s.keys()){let O=G(T);O&&p(T,O.value)}o&&E(We(n,"unresolved","warning","Cannot fully resolve Element.animate \
timing. Known literal branches were inspected.","Check the timing against the active motion tokens and the reduced-motion preference."))}function Je(t,n,s=0){if(!t||
s>40)return{values:[],dynamic:!0};let o=p=>Je(p,n,s+1);switch(Ko.get(t.constructor)){case"ASTWithSource":return o(t.ast);case"PrefixNot":{let p=o(t.expression);
return{values:Ve(p.values).filter(l=>l!==Le).map(l=>!l),dynamic:p.dynamic}}case"LiteralPrimitive":return{values:[t.value],dynamic:!1};case"LiteralArray":{let p=t.
expressions.map(o),l=p.flatMap(h=>h.values);return fi.set(l,Ye(p)),{values:[l],dynamic:p.some(h=>h.dynamic),fragments:p.some(h=>h.fragments)}}case"LiteralMap":{
let p={},l=!1,h=!1;return t.keys.forEach((y,S)=>{let w=o(t.values[S]);p[y.key]=$o(w),l||=w.dynamic,h||=!!w.fragments}),{values:[p],dynamic:l,fragments:h}}case"C\
onditional":return mi(o(t.condition),()=>o(t.trueExp),()=>o(t.falseExp));case"Call":{let p=t.receiver;if(p instanceof oe.PropertyRead&&(p.receiver instanceof oe.ImplicitReceiver||
p.receiver instanceof oe.ThisReceiver)){let l=n.get(p.name);if(l&&e.default.isPropertyDeclaration(l.parent)&&!t.args.length)return B.computedMemberValue(l.parent);
if(l&&e.default.isMethodDeclaration(l.parent))return B.methodValue(l.parent,t.args.map(o))}return{values:[],dynamic:!0}}case"Binary":{let p=o(t.left);if(["||","\
??","&&"].includes(t.operation))return Pn(p,()=>o(t.right),t.operation);let l=o(t.right);return t.operation==="+"?gi(p,l):{values:[],dynamic:!0}}case"PropertyRe\
ad":if((t.receiver instanceof oe.ImplicitReceiver||t.receiver instanceof oe.ThisReceiver)&&n.has(t.name)){let p=n.get(t.name);return e.default.isPropertyDeclaration(
p.parent)?B.declarationValue(p.parent):B.evaluate(p)}return{values:[],dynamic:!0};case"Interpolation":{let p=t.expressions.map(o);return{values:[...t.strings.filter(
l=>l.trim()),...p.flatMap(l=>l.values)],dynamic:!0,fragments:!0}}default:return{values:[],dynamic:!0}}}function _t(t,n,s=new Set){if(s.has(t))return;if(s.add(t),
e.default.isStringLiteralLike(t))return t.text===n?t:void 0;if(e.default.isArrayLiteralExpression(t))for(let l of t.elements){let h=_t(e.default.isSpreadElement(
l)?l.expression:l,n,s);if(h)return h}if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return _t(t.expression,
n,s);let o=B.symbol(t);o&&o.flags&e.default.SymbolFlags.Alias&&(o=I.getAliasedSymbol(o));let p=o?.valueDeclaration;if(p&&e.default.isVariableDeclaration(p)&&p.initializer)
return _t(p.initializer,n,s)}function Bi(t){let n=t.getText().slice(1,-1),s=[],o=0;for(;o<n.length;){let l=o;if(n[o]!=="\\"){s.push(l),o+=n[o]==="\r"&&n[o+1]===
`
`?2:1;continue}o++;let h=n[o++];if(h===`
`||h==="\r"){h==="\r"&&n[o]===`
`&&o++;continue}if(h==="x")o+=2;else if(h==="u")if(n[o]==="{"){let y=n.indexOf("}",o),S=Number.parseInt(n.slice(o+1,y),16);o=y<0?n.length:y+1,S>65535&&s.push(l)}else
o+=4;s.push(l)}let p=t.getStart()+1;return l=>p+(s[l]??n.length)}function vt(t,n=new Set){if(n.has(t))return[];if(n=new Set(n).add(t),e.default.isArrayLiteralExpression(
t))return t.elements.flatMap(l=>vt(e.default.isSpreadElement(l)?l.expression:l,n));if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.
isSatisfiesExpression(t))return vt(t.expression,n);let s=B.symbol(t);s&&s.flags&e.default.SymbolFlags.Alias&&(s=I.getAliasedSymbol(s));let o=s?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer)return vt(o.initializer,n);if(e.default.isBinaryExpression(t)&&t.operatorToken.kind===e.default.SyntaxKind.
PlusToken){let l=[...vt(t.left,n),...vt(t.right,n)];if(l.length&&l.every(h=>{if(h.fragments)return!1;try{return kt.default.parse(h.value),!0}catch{return!1}}))return l}
let p=B.evaluate(t);return Ce(p).map(l=>({value:l,expression:t,fragments:p.fragments}))}let Ki=new Set,Un=new Map;async function zn(t){if(Ue(t))return!0;if(Un.has(
t))return Un.get(t);let s=await te(t)!==void 0;return Un.set(t,s),s&&cn.add(t),s}function Jo(t,n){let s=t.node;if(!s)return t.kind==="component";let o=mt(s,I),p=o?
ot(o.expression,B)?.get("inputs"):void 0;if(p&&Ce(B.evaluate(p)).some(l=>l.split(":").at(-1)?.trim()===n))return!0;for(let l of s.members){if(e.default.isPropertyDeclaration(
l)&&["\u0275cmp","\u0275dir"].includes(me(l.name)??"")&&l.type&&e.default.isTypeReferenceNode(l.type)){let h=l.type.typeArguments?.[3];if(h&&e.default.isTypeLiteralNode(
h)){for(let y of h.members)if(e.default.isPropertySignature(y)&&y.type&&(e.default.isLiteralTypeNode(y.type)&&e.default.isStringLiteral(y.type.literal)&&y.type.
literal.text===n||e.default.isTypeLiteralNode(y.type)&&y.type.members.some(S=>e.default.isPropertySignature(S)&&me(S.name)==="alias"&&S.type&&e.default.isLiteralTypeNode(
S.type)&&e.default.isStringLiteral(S.type.literal)&&S.type.literal.text===n)))return!0}}for(let h of Et(l)){let y=e.default.isCallExpression(h.expression)?h.expression:
void 0;if($e(y?.expression??h.expression,s.getSourceFile(),I)!=="Input")continue;if(((y?B.evaluate(y.arguments[0]).values:[]).flatMap(k=>typeof k=="string"?[k]:
k&&typeof k=="object"&&!Array.isArray(k)&&typeof k.alias=="string"?[k.alias]:[])[0]??me(l.name))===n)return!0}if(e.default.isPropertyDeclaration(l)&&l.initializer&&
e.default.isCallExpression(l.initializer)){let h=l.initializer.expression;if($e(h,s.getSourceFile(),I)==="input"||e.default.isPropertyAccessExpression(h)&&h.name.
text==="required"&&$e(h.expression,s.getSourceFile(),I)==="input"){let S=l.initializer.arguments.at(-1);if(((S?B.evaluate(S).values.flatMap(k=>k&&typeof k=="obj\
ect"&&!Array.isArray(k)&&typeof k.alias=="string"?[k.alias]:[]):[])[0]??me(l.name))===n)return!0}}}return!1}let Wi=new Map;function pn(t,n,s,o,p=new Map,l,h,y=at,S,w=!1){
let k=(0,oe.parseTemplate)(s,Ut(u,t),{preserveWhitespaces:!1});if(a++,k.errors?.length){for(let F of k.errors)j(t,"parse-error",F.msg,n,h?h(F.span.start.offset):
o+F.span.start.offset);return}$?.template(k.nodes,ee(t,n,s,h??(F=>o+F),["Angular message"]),p,(F,V)=>(0,Ie.templateOpeningContext)(s.slice(F,V)),I,hi);let A=S?Wi.
get(S)??new Set:new Set;S&&Wi.set(S,A);let C=new Set;function W(F,V){if(!F||typeof F!="object"||C.has(F))return;C.add(F);let L=F.startSourceSpan,M=L?[...V,s.slice(
L.start.offset,L.end.offset)]:V,q=R=>{let _=R.rule==="unapproved-component"?(0,Ie.withBaselineSubject)(R,"Angular declaration",R.message):R;v.emit(_.severity===
"error"?(0,Ie.withBaselineContext)(_,"Template",...M.map(Ie.templateOpeningContext)):_)};if((F.name||F.tagName)&&F.attributes&&F.inputs){let R=F.name??"ng-templ\
ate",_=x=>R!==":svg:rect"&&(x==="width"||x==="height")&&Mn.hasElement(R,[]),Z=F.name||F.tagName==="ng-template"?F.attributes:[],G=F.name||F.tagName==="ng-templa\
te"?F.inputs:[],T=x=>{let z=x.sourceSpan?.start?.offset??F.sourceSpan?.start?.offset??0;return D(t,n,h?h(z):o+z)},O=s.slice(F.startSourceSpan?.start?.offset??F.
sourceSpan.start.offset,F.startSourceSpan?.end?.offset??F.sourceSpan.end.offset),N={...v,emit:x=>q({...x,source:`${O} :: ${x.source}`})};for(let x of Z)x.name===
"stroke-width"&&Fa(F)||(x.name==="class"&&(0,Ee.checkClasses)(x.value,T(x),N,y),x.name==="style"&&(0,Ee.checkCSS)(x.value,T(x),N),(["fill","stroke","stroke-widt\
h","opacity","font-size","font-family","font-weight"].includes(x.name)||_(x.name))&&(0,Ee.checkStyle)(x.name,x.value,T(x),N));let{matches:P,angularElement:H}=w?
{matches:new Set,angularElement:!1}:Ri(F,l,!S);if(!w){for(let x of P){a++;let z=O;if(x.ownership==="application"&&x.inspection==="outside"){if(A.has(x))continue;
A.add(x);let J=Ut(u,x.file),Q=x.usage==="warning"?"warning":"error";q({...We(T(F),"unchecked-local-component",Q,`Angular ${x.kind} ${x.name} in ${J} matches ${x.
selector}. Its declaration is outside checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(J)} or its directory to checks.source_roots to \
inspect the component body. ${di}`,z),component:{name:x.name,declaration:J,selector:x.selector,ownership:"application",inspection:"outside",usage:Q}})}else if(x.
usage==="error"){let J=l?.declarations.get(x)??[];if(x.ownership==="external"&&J.some(Qo))continue;let Q=J[0];q(We(T(F),"unapproved-component","error",`Unapprov\
ed Angular ${x.kind} ${x.name} (${Q?.module??"unknown module"}:${Q?.export??x.name}) matches ${x.selector}.`,x.ownership==="external"&&Q?"Approve the exported i\
dentity and module with a reason, or use a generated/local component.":jn,s.slice(F.sourceSpan.start.offset,F.sourceSpan.end.offset)))}}!Mn.hasElement(R,[])&&![
"ng-template","ng-content"].includes(R)&&!H&&![...P].some(x=>x.kind==="component")&&q(We(T(F),"unapproved-component","error",`Unknown custom element ${R}; its A\
ngular identity cannot be approved.`,jn,s.slice(F.sourceSpan.start.offset,F.sourceSpan.end.offset)))}for(let x of G)if(x.type===3)Ne(Je(x.value,p),"style",x.name,
T(x),x.unit??"",N,y);else if(x.type===2){let z=Je(x.value,p);(z.dynamic||z.values.some(st))&&Ne({values:[x.name],dynamic:!1},"class","",T(x),"",N,y)}else x.name===
"class"||x.name==="ngClass"?Ne(Je(x.value,p),"class","",T(x),"",N,y):x.name==="style"||x.name==="ngStyle"?Ne(Je(x.value,p),x.name==="ngStyle"?"style":"css","",T(
x),"",N,y):(_(x.name)&&(x.type===1||x.type===0&&![...P].some(z=>z.kind==="component"||Jo(z,x.name)))||x.type===1&&["fill","stroke","opacity","font-size","stroke\
-width"].includes(x.name))&&Ne(Je(x.value,p),"style",x.name,T(x),"",N,y)}for(let R of["children","branches","cases","nodes"])if(Array.isArray(F[R]))for(let _ of F[R])
W(_,M);for(let R of["empty","placeholder","loading","error"])F[R]&&W(F[R],M)}for(let F of k.nodes)W(F,[])}async function $n(t,n){let s=K.default.resolve(K.default.
dirname(t),n);if(X(r,s)||K.default.relative(u,s).split(K.default.sep).some(p=>Wt.has(p))){j(t,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await te(s);if(o!==void 0)return cn.add(s),{file:s,text:o}}function qn(t,n=new Set){if(!t)return"scoped";if(n.has(t))return"unknown";if(n=
new Set(n).add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return qn(t.expression,n);if(e.default.
isPropertyAccessExpression(t)&&$e(t.expression,t.getSourceFile(),I)==="ViewEncapsulation"){if(t.name.text==="None")return"global";if(t.name.text==="Emulated")return"\
scoped";if(t.name.text==="ShadowDom")return"shadow"}if(e.default.isNumericLiteral(t))return t.text==="2"?"global":t.text==="3"?"shadow":t.text==="0"?"scoped":"u\
nknown";if(e.default.isIdentifier(t)){let s=I.getSymbolAtLocation(t);s&&s.flags&e.default.SymbolFlags.Alias&&(s=I.getAliasedSymbol(s));let o=s?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer&&e.default.isVariableDeclarationList(o.parent)&&o.parent.flags&e.default.NodeFlags.Const)return qn(o.initializer,
n)}return"unknown"}function Hn(t){let n=new Set;for(;!n.has(t);){if(n.add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t)){t=t.expression;continue}let s=e.default.isIdentifier(t)&&B.symbol(t)?.valueDeclaration;
if(s&&e.default.isVariableDeclaration(s)&&s.initializer){t=s.initializer;continue}break}return t}function Oe(t){let n=I.getTypeAtLocation(t);if((n.isUnion()?n.types:
[n]).some(l=>["setProperty","cssText"].some(h=>I.getPropertyOfType(l,h)?.declarations?.some(y=>{let S=y.getSourceFile().fileName;return K.default.basename(S)===
"lib.dom.d.ts"&&de.some(w=>X(w,S))}))))return!0;let o=Hn(t);if(o!==t)return Oe(o);let p=pe(t,I);return p?.name==="style"&&Ge(p.receiver)}function Ge(t){let n=I.
getTypeAtLocation(t);if((n.isUnion()?n.types:[n]).some(p=>I.getPropertyOfType(p,"setAttribute")?.declarations?.some(l=>{let h=l.getSourceFile().fileName;return K.default.
basename(h)==="lib.dom.d.ts"&&de.some(y=>X(y,h))})))return!0;let o=Hn(t);return o!==t&&Ge(o)}function ct(t){let n=I.getTypeAtLocation(t);if(n.getSymbol()?.declarations?.
some(p=>p.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(I.typeToString(n)))return!0;let o=I.getSymbolAtLocation(
e.default.isPropertyAccessExpression(t)?t.name:t)?.valueDeclaration;if(o&&(e.default.isParameter(o)||e.default.isPropertyDeclaration(o))&&o.type&&e.default.isTypeReferenceNode(
o.type)&&e.default.isIdentifier(o.type.typeName)){let p=qo(o.type.typeName,o.getSourceFile());return p?.module==="@angular/core"&&p.export==="Renderer2"}return!1}
function Xe(t,n){let s=I.getTypeAtLocation(t);if((s.isUnion()?s.types:[s]).some(l=>{let h=l.getSymbol();return!!h&&(!n||n.includes(h.name))&&!!h.declarations?.some(
y=>K.default.basename(y.getSourceFile().fileName)==="lib.dom.d.ts"&&de.some(S=>X(S,y.getSourceFile().fileName)))}))return!0;let p=Hn(t);return p!==t&&Xe(p,n)}function Ui(t){
if(Ge(t)||Xe(t,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=I.getTypeAtLocation(
t);return(n.isUnion()?n.types:[n]).some(o=>{let p=o.getSymbol()?.name;return!!p&&p.startsWith("CSS")&&Xe(t)})}function Gn(t,n=new Set){if(n.has(t))return!1;for(n=
new Set(n).add(t);e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isNonNullExpression(t);)t=t.expression;let s=B.symbol(t)?.valueDeclaration;
if(s&&e.default.isVariableDeclaration(s)&&e.default.isVariableDeclarationList(s.parent)&&s.parent.flags&e.default.NodeFlags.Const&&s.initializer)return Gn(s.initializer,
n);if(!e.default.isCallExpression(t))return!1;let o=pe(t.expression,I);if(!o||!Xe(o.receiver)||!o.name)return!1;let p=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!t.arguments[p]&&Qe(t.arguments[p],I)==="style"}function fn(t){let n=B.
symbol(t);return n?.name==="Object"&&!!n.declarations?.some(s=>de.some(o=>X(o,s.getSourceFile().fileName)))}function Yt(t){let n=pe(t.expression,I);if(n?.name!==
"assign"||!fn(n.receiver)||!B.nativeIntact("Object")||t.arguments.length<2||!Oe(t.arguments[0]))return;let s=[];for(let o of t.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(o))return;for(let p of o.properties){if(!e.default.isPropertyAssignment(p))return;let l=e.default.isComputedPropertyName(p.name)?Qe(p.
name.expression,I):me(p.name);if(l===void 0)return;s.push({name:l,value:p.initializer})}}return s}let Pt=!1,_e=!1,_n=new Set,St=new Map,mn=new Set,zi=new Map,Qt=new Map,
Dt=new Map,gn=new Map,Zt=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),Jt=(t,n)=>{if(!(!t||!n||t.length*
n.length>128))return[...new Map(t.flatMap(s=>n.map(o=>{let p=new Set([...s,...o]);return[[...p].sort().join(" "),p]}))).values()]},hn=t=>{if(t!==Le){if(typeof t==
"string")return[new Set(t.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(t)){if(Tt.has(t)){let n=t.map(hn);return n.every(s=>!!s)?n.flatMap(s=>s):
void 0}return t.reduce((n,s)=>Jt(n,hn(s)),[new Set])}return t&&typeof t=="object"?Object.entries(t).reduce((n,[s,o])=>{let p=zt(o),l=Ve(p.values),h=[];return(p.
dynamic||l.some(y=>!st(y)))&&h.push(new Set),(p.dynamic||l.some(st))&&h.push(...hn(s)),Jt(n,h)},[new Set]):[new Set]}},Xt=(t,n)=>{for(let s of n.selectors)t.selectors.
add(s);for(let s of n.optional)t.optional.add(s);t.classesUnknown||=n.classesUnknown,t.idUnknown||=n.idUnknown,t.classAlternatives=Jt(t.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(t.keyAlternatives=[...new Set([...t.keyAlternatives??[],...n.keyAlternatives])])},Yn=(t,n,s,o=!1)=>{let p=l=>{t.selectors.add(l),t.optional.
add(l)};if(n.startsWith("class.")){(s.dynamic||s.values.some(st))&&p("."+n.slice(6));let l=[];(s.dynamic||s.values.some(h=>!st(h)))&&l.push(new Set),(s.dynamic||
s.values.some(st))&&l.push(new Set(["."+n.slice(6)])),t.classAlternatives=Jt(t.classAlternatives,l)}else if(n==="class"||n==="ngClass"){let l=y=>{if(typeof y=="\
string")for(let S of y.split(/\s+/).filter(Boolean))p("."+S);else if(Array.isArray(y))for(let S of y)l(S);else if(y&&typeof y=="object")for(let[S,w]of Object.entries(
y))st(w)&&l(S)};for(let y of et(s))l(y);t.classesUnknown||=!!s.fragments||s.dynamic&&!o;let h=et(s).map(hn);t.classAlternatives=Jt(t.classAlternatives,!s.dynamic&&
!s.fragments&&h.every(y=>!!y)?h.flatMap(y=>y):void 0)}else if(n==="id"){for(let l of et(s))(typeof l=="string"||typeof l=="number")&&String(l)&&p("#"+l);t.idUnknown||=
s.dynamic||!!s.fragments}},yn=new Map,$i=new Map,gt=t=>{let n=$i.get(t);return n||$i.set(t,n=Zt()),n},qi=[],Nt=new Map,Qn=new Map,Fn=new Set,Hi=new Set,en=(t,n,s=!1)=>{
if(_n.add(t),n||Fn.add(t),n&&s){let o=gn.get(t)??new Set;o.add(n),gn.set(t,o)}},It=(t,n,s)=>t.set(n,t.has(n)?Ye([t.get(n),s]):s);v.customPropertyWrites=_n;let tn=(t,n)=>{
t.dynamic&&(v.customPropertyWrites="unknown");for(let s of Ce(t))s.startsWith("--")&&(en(s),n&&!n.fragments&&St.set(s,[...St.get(s)??[],...Ce(n)]))},Gi=t=>{t.dynamic&&
(v.customPropertyWrites="unknown");for(let n of Ce(t))try{kt.default.parse(n).walkDecls(s=>{s.prop.startsWith("--")&&(en(s.prop),t.fragments||St.set(s.prop,[...St.
get(s.prop)??[],s.value]))})}catch{v.customPropertyWrites="unknown"}},ht=t=>{Pt=!0,Gi(t)},_i=t=>{let n=t.parent;return!e.default.isVariableDeclaration(n)||!e.default.
isIdentifier(n.name)||B.exported(n)||n.initializer!==t||!e.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&e.default.NodeFlags.Const)?!1:B.references(
n).every(s=>{let o=s.parent;return(e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o))&&o.expression===s||e.default.isCallExpression(
o)&&o.arguments[0]===s&&!!Yt(o)})},Zn=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),Yi=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[t]of c){let s=function(o){
if(e.default.isTypeNode(o))return;let p=pe(o,I);if(p&&Gn(p.receiver)&&B.written(o)&&(_e=!0,jo(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(p.name??"")?ht(bi(o.parent)):v.customPropertyWrites="unknown"),p&&Ui(p.receiver)){if(I.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.
Unknown)&&(_e=!0,v.customPropertyWrites="unknown"),B.written(o)){let S=Oe(p.receiver)&&p.name!==void 0,w=Ge(p.receiver)&&p.name==="style";!S&&!w&&(_e=!0),Xe(p.receiver,
["Attr"])&&(_e=!0,Gn(p.receiver)||(v.customPropertyWrites="unknown"))}let h=e.default.isCallExpression(o.parent)&&o.parent.expression===o,y=I.getTypeAtLocation(
o);y.getCallSignatures().length&&!Zn.has(p.name??"")&&!Yi.has(p.name??"")&&(_e=!0,Xe(p.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(v.customPropertyWrites="unknown")),!h&&y.getCallSignatures().length&&Yi.has(p.name??"")&&(v.customPropertyWrites=
"unknown")}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.isCallExpression(o)||e.default.isNewExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Ui(o)){let h=o;for(;(e.default.isParenthesizedExpression(h.parent)||e.default.isAsExpression(h.
parent)||e.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let y=h.parent,S=(e.default.isPropertyAccessExpression(y)||e.default.isElementAccessExpression(
y))&&y.expression===h,w=e.default.isCallExpression(y)&&y.arguments.includes(h)&&(()=>{let A=pe(y.expression,I),C=B.symbol(y.expression);return A&&Zn.has(A.name??
"")&&Xe(A.receiver)||!!C&&Zn.has(C.name)&&!!C.declarations?.some(W=>K.default.basename(W.getSourceFile().fileName)==="lib.dom.d.ts")})(),k=e.default.isCallExpression(
y)&&y.arguments[0]===h&&Oe(h)&&!!Yt(y);!S&&!w&&!k&&!_i(h)&&(_e=!0,v.customPropertyWrites="unknown")}if(p){let h=!!(I.getTypeAtLocation(p.receiver).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)),y=p.name,S=Oe(p.receiver),w=ct(p.receiver),k=Ge(p.receiver);if(y&&(["setProperty","removeProperty"].includes(y)&&(S||
h)||["setStyle","removeStyle"].includes(y)&&(w||h)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(y)&&(k||w||h))&&!(e.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(v.customPropertyWrites="\
unknown"),S&&y===void 0&&(v.customPropertyWrites="unknown"),S){let C=p.receiver.parent;(!(e.default.isPropertyAccessExpression(C)||e.default.isElementAccessExpression(
C))||C.expression!==p.receiver)&&(v.customPropertyWrites="unknown")}}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Oe(o)){let h=o;for(;(e.default.isParenthesizedExpression(h.parent)||e.default.isAsExpression(h.
parent)||e.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let y=h.parent;!((e.default.isPropertyAccessExpression(y)||e.default.isElementAccessExpression(
y))&&y.expression===h)&&!(e.default.isCallExpression(y)&&y.arguments[0]===h&&Yt(y))&&!_i(h)&&(v.customPropertyWrites="unknown")}if(e.default.isCallExpression(o)){
let h=pe(o.expression,I);if(h){let y=h.name,S=h.receiver;Xe(S)&&I.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&(_e=!0,v.customPropertyWrites=
"unknown");let w=!!(I.getTypeAtLocation(S).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown));if(y&&["setProperty","removeProperty"].includes(y)&&(Oe(
S)||w)&&tn(B.evaluate(o.arguments[0]),y==="setProperty"&&Oe(S)?B.evaluate(o.arguments[1]):void 0),y&&["setStyle","removeStyle"].includes(y)&&(ct(S)||w)&&tn(B.evaluate(
o.arguments[1]),y==="setStyle"&&ct(S)?B.evaluate(o.arguments[2]):void 0),y&&["setAttribute","removeAttribute"].includes(y)&&(Ge(S)||ct(S)||w)){let k=B.evaluate(
o.arguments[ct(S)?1:0]);k.dynamic?v.customPropertyWrites="unknown":Ce(k).includes("style")&&(y==="removeAttribute"?Pt=!0:Ge(S)||ct(S)?ht(B.evaluate(o.arguments[ct(
S)?2:1])):v.customPropertyWrites="unknown")}if(y&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(y)&&(Ge(S)||w)){let k=B.evaluate(o.arguments[y===
"toggleAttribute"?0:1]);k.dynamic?v.customPropertyWrites="unknown":Ce(k).includes("style")&&(y==="setAttributeNS"?Ge(S)?ht(B.evaluate(o.arguments[2])):v.customPropertyWrites=
"unknown":Pt=!0)}if(y&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(y)&&(Ge(S)||w)&&(y==="removeAttributeNode"?Pt=!0:v.customPropertyWrites=
"unknown"),y&&["insertRule","replaceSync","replace"].includes(y)&&Xe(S)&&(_e=!0,v.customPropertyWrites="unknown",Gi(B.evaluate(o.arguments[0]))),y&&Xe(S,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(y)&&(_e=!0,y.startsWith("remove")?Pt=!0:v.customPropertyWrites="unk\
nown"),y==="assign"&&fn(S)&&o.arguments[0]&&Xe(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&(_e=!0,v.customPropertyWrites="unknown"),
y==="assign"&&fn(S)&&o.arguments[0]&&Ge(o.arguments[0])){B.nativeIntact("Object")||(v.customPropertyWrites="unknown");for(let k of o.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(k)){v.customPropertyWrites="unknown";continue}for(let A of k.properties){if(!e.default.isPropertyAssignment(A)){v.customPropertyWrites=
"unknown";continue}let C=e.default.isComputedPropertyName(A.name)?Qe(A.name.expression,I):me(A.name);C===void 0?v.customPropertyWrites="unknown":C==="style"&&ht(
B.evaluate(A.initializer))}}}if(y==="assign"&&fn(S)&&o.arguments[0]&&Oe(o.arguments[0])){let k=Yt(o);if(!k)v.customPropertyWrites="unknown";else for(let A of k)
if(A.name==="cssText")ht(B.evaluate(A.value));else if(A.name.startsWith("--")){en(A.name);let C=B.evaluate(A.value);C.fragments||St.set(A.name,[...St.get(A.name)??
[],...Ce(C)])}}}}e.default.isDeleteExpression(o)&&e.default.isElementAccessExpression(o.expression)&&Oe(o.expression.expression)&&tn(B.evaluate(o.expression.argumentExpression));
let l=vi(o);if(l){let h=l.target,y=l.value,S=pe(h,I);S&&Oe(S.receiver)&&S.name?.startsWith("--")&&tn({values:[S.name],dynamic:!1},y()),S?.name==="style"&&Ge(S.receiver)&&
ht(y()),S?.name==="cssText"&&Oe(S.receiver)&&ht(y()),e.default.isPropertyAccessExpression(h)&&h.name.text==="cssText"&&(Oe(h.expression)||I.getTypeAtLocation(h.
expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&ht(y()),e.default.isElementAccessExpression(h)&&Oe(h.expression)&&tn(B.evaluate(h.argumentExpression))}
e.default.forEachChild(o,s)};var ea=s;if(!t.endsWith(".ts"))continue;let n=Ae.getSourceFile(t);n&&s(n)}let Qi=new Set,nn=!1;function on(t,n=new Map,s,o=!1){let p=(0,oe.parseTemplate)(
t,"custom-property-write-coverage");for(let k of p.styles)Qi.add(k);if((p.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(t))&&(nn=!0),p.errors?.length){v.
customPropertyWrites="unknown";return}let l=new Set,h=s&&mt(s,I),y=h&&ot(h.expression,B),S=s?Ni(s,y):void 0;!o&&S?.incompleteModule&&(_e=!0,v.customPropertyWrites=
"unknown");function w(k,A=[],C=!1){if(!k||typeof k!="object"||l.has(k))return;l.add(k);let W=Zt(),F=new Map,V=!1,L=!1,M=!1,q=!1,R=typeof k.name=="string"&&k.name!==
"ng-container"&&k.name!=="ng-template",_=new Set;typeof k.name=="string"&&_.add(k.name);let Z=(P,H)=>{en(P,s,o),It(F,P,H)},G=P=>{(P.dynamic||P.values.some(H=>typeof H!=
"string"))&&(V=!0,v.customPropertyWrites="unknown");for(let H of Ce(P))try{kt.default.parse(H).walkDecls(x=>{x.prop.startsWith("--")&&Z(x.prop,{values:[x.value],
dynamic:!1})})}catch{V=!0,v.customPropertyWrites="unknown"}};for(let P of R?k.attributes??[]:[]){if(P.name==="style"&&G({values:[P.value],dynamic:!1}),P.name===
"class")for(let H of P.value.split(/\s+/).filter(Boolean))_.add("."+H);P.name==="id"&&_.add("#"+P.value)}for(let P of R?k.inputs??[]:[]){if(P.type===2?Yn(W,"cla\
ss."+P.name,Je(P.value,n)):["class","ngClass","id"].includes(P.name)&&Yn(W,P.name,Je(P.value,n),Ko.get((P.value.ast??P.value).constructor)==="LiteralMap"),P.type===
3&&P.name.startsWith("--")){let H=Je(P.value,n);Z(P.name.replace(/^--%NS%/,"--"),{...H,values:H.values.map(x=>typeof x=="number"&&P.unit?`${x}${P.unit}`:x)})}else if(P.
name==="style")V=!0,v.customPropertyWrites="unknown",G(Je(P.value,n));else if(P.name==="ngStyle"){V=!0,v.customPropertyWrites="unknown";let H=Je(P.value,n);(H.dynamic||
!H.values.length||H.values.some(x=>!x||typeof x!="object"||Array.isArray(x)))&&(V=!0,v.customPropertyWrites="unknown");for(let x of H.values)if(x&&typeof x=="ob\
ject"&&!Array.isArray(x))for(let[z,J]of Object.entries(x))z.startsWith("--")&&Z(z,zt(J))}(P.name==="class"||P.name==="ngClass"||P.type===2)&&(M=!0),P.name==="id"&&
(q=!0),L=M||q}let T={selectors:_,values:F,uncertainStyles:V,uncertainClasses:L,unknownClassNames:M,unknownId:q,ancestors:A,bindings:W,hostDetached:C};if(s){if(o){
Xt(gt(s),W);let P=Dt.get(s)??new Map;for(let[H,x]of F)It(P,H,x);Dt.set(s,P)}else if(R){let P=Qt.get(s)??[];P.push(T),Qt.set(s,P)}}if(!o&&s&&k.attributes&&k.inputs){
let P=[...Ri(k,S).matches];P.some(x=>x.ownership==="application"&&x.inspection==="outside")&&(_e=!0,v.customPropertyWrites="unknown",T.uncertainStyles=T.uncertainClasses=
T.unknownClassNames=T.unknownId=!0);let H=P.filter(x=>x.node&&S?.declarations.has(x)&&!(x.ownership==="application"&&x.inspection==="outside"));R&&H.length&&qi.
push({owner:s,subject:T,matches:H,values:F,selectors:_,state:W})}let O=k.tagName==="ng-template"?[]:R?[...A,T]:A,N=C||k.tagName==="ng-template";for(let P of["ch\
ildren","branches","cases","nodes"])if(Array.isArray(k[P]))for(let H of k[P])w(H,O,N);for(let P of["empty","placeholder","loading","error"])k[P]&&w(k[P],O,N)}for(let k of p.
nodes)w(k)}let Jn=new Map,Zi=new Set,bn=new Set,Xo=(t,n)=>{try{(n?pi.default.parse(t):kt.default.parse(t)).walkAtRules("property",s=>{bn.add(s.params.trim())})}catch{}},
vn=!1,Ji=(t,n=!1,s=!1)=>{if(s&&Zi.add(t),Jn.has(t))return;let o=[];try{let p=n?pi.default.parse(t):kt.default.parse(t);n&&p.walkAtRules(l=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.
test(l.name)&&(vn=!0)}),p.walkDecls(l=>{if(!l.prop.startsWith("--"))return;/\$|#\{/.test(l.prop)&&(vn=!0);let h=l.parent?.type==="rule"?l.parent.selector:void 0,
y=!0;for(let w=l.parent?.parent;w&&w.type!=="root";w=w.parent)(w.type!=="atrule"||!/^(media|container|supports|layer)$/.test(w.name))&&(y=!1);let S=y?h?.split("\
,").map(w=>w.trim()).filter(w=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(w)&&!!w)??[]:[];S.length||o.push({name:l.prop});for(let w of S)o.push({name:l.prop,value:l.
value,selector:w})}),p.walkAtRules("property",l=>{o.push({name:l.params.trim()}),bn.add(l.params.trim())})}catch{vn=!0}Jn.set(t,o)},Sn=new Set,Vt=new Set,Rt=new Set,
an=new Set;for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let s=Ae.getSourceFile(t);if(s)for(let o of $t(s)){let p=mt(o,I);if(!p)continue;mn.add(o);let l=(A,C)=>{
en(A,o,!0);let W=Dt.get(o)??new Map;It(W,A,C),Dt.set(o,W)};for(let A of o.members)for(let C of Et(A)){if(!e.default.isCallExpression(C.expression))continue;let W=$e(
C.expression.expression,s,I);if(W!=="HostBinding"){if(!W&&I.getTypeAtLocation(C.expression.expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)){
v.customPropertyWrites="unknown";let R=gt(o);R.classesUnknown=R.idUnknown=!0}continue}let F=Si(C.expression,A);if(F.dynamic){v.customPropertyWrites="unknown";let R=gt(
o);R.classesUnknown=R.idUnknown=!0}let V=e.default.isPropertyDeclaration(A)?B.declarationValue(A):{values:[],dynamic:!0},L=[...new Set(Ce(F))],M=gt(o),q=[];for(let R of L){
let _=R,Z=L.length>1?Zt():M;if(Yn(Z,_,V),q.push(Z),_.startsWith("style.--")){let[G,T]=_.slice(6).split(".");l(G,{...V,dynamic:V.dynamic||F.dynamic||L.length>1,values:V.
values.map(O=>typeof O=="number"&&T?`${O}${T}`:O)})}else if(_==="style"){v.customPropertyWrites="unknown";for(let G of Ce(V))try{kt.default.parse(G).walkDecls(T=>{
T.prop.startsWith("--")&&l(T.prop,{values:[T.value],dynamic:!1})})}catch{v.customPropertyWrites="unknown"}}}L.length>1&&q.some(R=>R.selectors.size||R.classesUnknown||
R.idUnknown)&&(M.keyAlternatives??=[]).push(q)}let h=ot(p.expression,B);if(!h){v.customPropertyWrites="unknown";continue}let y=new Map;for(let A of o.members){let C=me(
A.name);C&&e.default.isPropertyDeclaration(A)&&A.initializer?y.set(C,A.initializer):C&&e.default.isMethodDeclaration(A)&&e.default.isIdentifier(A.name)&&y.set(C,
A.name)}let S=h.get("template");if(S){let A=B.evaluate(S);A.dynamic&&(v.customPropertyWrites="unknown");for(let C of Ce(A))on(C,y,o)}let w=h.get("templateUrl");
if(w){let A=B.evaluate(w);A.dynamic&&(v.customPropertyWrites="unknown");for(let C of Ce(A)){let W=await $n(t,C);W?(Hi.add(W.file),on(W.text,y,o)):v.customPropertyWrites=
"unknown"}}let k=h.get("host");if(k){let A=B.evaluate(k);if(A.dynamic){v.customPropertyWrites="unknown";let C=gt(o);C.classesUnknown=C.idUnknown=!0}for(let C of A.
values)if(C&&typeof C=="object"&&!Array.isArray(C))for(let[W,F]of Object.entries(C)){if((W==="class"||W==="id")&&typeof F!="string"){let V=gt(o);W==="class"?V.classesUnknown=
!0:V.idUnknown=!0}if((W==="class"||W==="id")&&typeof F=="string"){let V=yn.get(o)??new Set;if(W==="class")for(let L of F.split(/\s+/).filter(Boolean))V.add("."+
L);else F&&V.add("#"+F);yn.set(o,V)}W==="style"&&on(`<div style="${String(F).replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,y,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.
test(W)&&typeof F=="string"&&on(`<div ${W}="${F.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,y,o,!0)}}}}for(let[t,n]of c)t.endsWith(".html")&&!Hi.
has(t)&&on(n);for(let t of qi){let n=new Map;for(let o of t.matches)for(let p of yn.get(o.node)??[])t.selectors.add(p);for(let o of t.matches)if(o.kind==="direc\
tive")for(let[p,l]of Dt.get(o.node)??[])It(n,p,{...l,dynamic:!0,classDomain:void 0});let s=Zt();Xt(s,t.state);for(let o of t.matches)Xt(s,gt(o.node));Object.assign(
t.state,s);for(let o of t.matches){let p=new Map;for(let[h,y]of t.values)It(p,h,{...y,dynamic:!0,classDomain:void 0});for(let[h,y]of n)It(p,h,y);let l=Nt.get(o.
node)??[];l.push({id:{},values:p,selectors:new Set(t.selectors),state:s,parent:t.owner,subject:t.subject}),Nt.set(o.node,l)}n.size&&Qn.set(t.values,n)}if(Pt)for(let t of _n)
Fn.add(t);let Xi=t=>!!t&&!t.dynamic&&t.values.length>0&&Ve(t.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.
test(String(n).trim())),Mt=t=>et(t).filter(n=>typeof n=="string"||typeof n=="number").map(String),sn=t=>t?Ve(t.values).filter(n=>typeof n=="string"||typeof n=="\
number").map(String).filter(n=>!t.fragments||Mt(t).includes(n)||!Wo.test(n)):[];for(let t of mn){let n=[],s={selectors:[":host"],host:!0};for(let[l,h]of Dt.get(
t)??[])n.push({name:l,selector:":host",origin:s,values:sn(h),fragments:h.fragments,wholeValues:Mt(h),complete:!_e&&Xi(h)&&!(Nt.get(t)??[]).some(y=>y.values.has(
l))&&!Fn.has(l)&&[...gn.get(l)??[]].every(y=>y===t)});let o=Qt.get(t)??[],p=new Set(o.flatMap(l=>[...l.selectors]));for(let l of p){let h=o.filter(S=>S.selectors.
has(l)||S.uncertainClasses&&(l.startsWith(".")||l.startsWith("#"))),y=new Set(h.flatMap(S=>[...S.values.keys()]));for(let S of y){let w=!_e&&h.length>0&&h.every(
k=>!k.uncertainStyles&&!k.uncertainClasses&&Xi(k.values.get(S)))&&!Fn.has(S)&&!gn.get(S)?.size;for(let k of h){let A=k.values.get(S);n.push({name:S,selector:l,values:sn(
A),complete:w,fragments:A?.fragments,wholeValues:A?Mt(A):[],subjectSelectors:[...k.selectors],partialSubject:!0,subjectClassesUnknown:k.unknownClassNames,subjectIdUnknown:k.
unknownId,subjectId:k.values,origin:{subjectId:k.values,selectors:[...k.selectors]}})}}}for(let l of o)for(let h of l.ancestors)for(let[y,S]of[...h.values,...Qn.
get(h.values)??[]])for(let w of l.selectors)n.push({name:y,selector:w,values:sn(S),fragments:S.fragments,wholeValues:Mt(S),complete:!1,subjectSelectors:[...l.selectors],
partialSubject:!0,subjectClassesUnknown:l.unknownClassNames,subjectIdUnknown:l.unknownId,subjectId:l.values,inherited:!0,origin:{subjectId:h.values,selectors:[...h.
selectors]}});for(let l of o)for(let[h,y]of Qn.get(l.values)??[])for(let S of l.selectors)n.push({name:h,selector:S,values:sn(y),fragments:y.fragments,wholeValues:Mt(
y),complete:!1,subjectSelectors:[...l.selectors],subjectId:l.values,origin:{subjectId:l.values,selectors:[...l.selectors]}});zi.set(t,n)}for(let[t,n]of c){if(!t.
endsWith(".ts"))continue;let s=Ae.getSourceFile(t);if(s)for(let o of $t(s)){let p=mt(o,I);if(p?.kind!=="component")continue;let l=ot(p.expression,B),h=qn(l?.get(
"encapsulation"));(h==="scoped"||h==="shadow")&&Sn.add(o),h!=="unknown"&&Vt.add(o),h==="shadow"&&Rt.add(o),h==="unknown"&&an.add(o),h==="unknown"&&Me(t,n,l.get(
"encapsulation").getStart(),"Angular style encapsulation cannot be resolved; its class approvals remain component-local.");let y=new Set;dn.set(o,y);let S=[];Bn.
set(o,S);let w=(A,C=!1)=>{S.push({css:A,scss:C}),Xo(A,C),h==="global"&&Ji(A,C,!0);for(let W of(0,Ee.collectLocalClasses)(A,C))y.add(W),h==="global"&&at.add(W)},
k=l?.get("styles");if(ce&&k&&B.evaluate(k).dynamic&&(nn=!0),k)for(let A of vt(k))!X(r,A.expression.getSourceFile().fileName)&&await zn(A.expression.getSourceFile().
fileName)&&w(A.value);for(let A of["styleUrl","styleUrls"]){let C=l?.get(A);if(C){ce&&B.evaluate(C).dynamic&&(nn=!0);for(let W of Ce(B.evaluate(C))){let F=await $n(
t,W);if(!F){nn=!0;continue}Oi.set(F.file,F.text),(h==="global"?Wn:Kn).add(F.file),w(F.text,F.file.endsWith(".scss"))}}}}}for(let[t,n]of c)if(/\.(css|scss)$/.test(
t)&&(!Kn.has(t)||Wn.has(t))){Ji(n,t.endsWith(".scss"));for(let s of(0,Ee.collectLocalClasses)(n,t.endsWith(".scss")))at.add(s)}for(let t of Wn)for(let n of(0,Ee.collectLocalClasses)(
Oi.get(t),t.endsWith(".scss")))at.add(n);for(let t of dn.values())for(let n of at)t.add(n);let xn=ce&&K.default.resolve(u,ce.sourceRoot),Xn=ce&&xn!==void 0?Po(ce,
new Map([...c].filter(([t])=>/\.(css|scss)$/.test(t)).map(([t,n])=>[Ut(u,t),n])),[...Qi,...[...Bn.values()].flatMap(t=>t.map(n=>n.css))],v.customPropertyWrites,
bn,!nn&&i.source_roots.some(t=>X(K.default.resolve(u,t),xn))):void 0,eo=new Map,to=new Map,no=(t,n)=>{if(!t.parent)return!0;if(!(t.subject?.hostDetached||an.has(
t.parent)))return Rt.has(t.parent)?n:(n?to:eo).get(t.parent)};for(let t of[!1,!0]){let n=t?to:eo,s=!0;for(;s;){s=!1;for(let o of mn){if(n.has(o))continue;let p=(Nt.
get(o)??[]).map(h=>no(h,t)),l=p.every(h=>h===!0)?!0:p.every(h=>h===!1)?!1:void 0;l!==void 0&&(n.set(o,l),s=!0)}}}let io=new Set,oo=new WeakMap,wn=(t,n,s)=>{if(n.
keyAlternatives?.length){let S=oo.get(n.selectors);if(S)return S.flatMap(k=>wn(t,k,s));let w=[{...n,keyAlternatives:void 0}];for(let k of n.keyAlternatives){let A=[],
C=!1;for(let W of w)for(let F of k){if(A.length>=128){C=!0;continue}let V=Zt();Xt(V,W),Xt(V,F),V.keyBranch={},A.push(V)}if(w=A,C&&(v.customPropertyWrites="unkno\
wn",!io.has(s))){let W=s.getSourceFile();Me(W.fileName,W.text,s.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and \
coverage remains unknown."),io.add(s)}}return oo.set(n.selectors,w),w.flatMap(k=>wn(t,k,s))}let o=[...t],p=new Set([...o,...n.selectors]),l=o.filter(S=>S.startsWith(
".")),h=n.classAlternatives?.map(S=>({classes:new Set([...S,...l]),identity:S})),y=[...p].filter(S=>S.startsWith("#"));return(h?.length?h:[void 0]).flatMap(S=>(y.
length>1?y:[void 0]).map(w=>{let k=[...p].filter(C=>(!S||!C.startsWith(".")||S.classes.has(C))&&(!w||!C.startsWith("#")||C===w)),A=new Set([...n.optional].filter(
C=>k.includes(C)));if([...A].some(C=>C.startsWith(".")))for(let C of k)C.startsWith(".")&&A.add(C);if([...A].some(C=>C.startsWith("#")))for(let C of k)C.startsWith(
"#")&&A.add(C);return{selectors:k,subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...A],classBranch:S?.identity,idBranch:w,
keyBranch:n.keyBranch}}))},Ot=new Map;function ao(t,n=[]){let s=Ot.get(t);if(s)return s;let o=new Set(yn.get(t)),p=Nt.get(t),l=(Vi.get(t)??[new oe.CssSelector]).
map(w=>{let k=new Set;w.element&&k.add(w.element);for(let A of w.classNames)k.add("."+A);for(let A=0;A<w.attrs.length;A+=2)w.attrs[A]==="id"&&w.attrs[A+1]&&k.add(
"#"+w.attrs[A+1]);return{id:{owner:t,selector:w},values:new Map,selectors:k,state:gt(t)}}),h=128,S=(p?.length?p.every(w=>w.parent===t)?[...l,...p]:p:l).flatMap(
w=>{let k=wn([...o,...w.selectors],w.state,t),A=Math.min(32,Math.floor(h/k.length)),C=w.parent&&w.subject&&n.length<8&&![...n,t].includes(w.parent),W=C?ao(w.parent,
[...n,t]):[],F=W.filter(L=>L.depth<8).slice(0,A),V=!!w.parent&&(!C||F.length<W.length);return h=Math.max(0,h-F.length*k.length),(F.length?F:[void 0]).flatMap(L=>k.
map(M=>{let q=L||k.length>1?{application:w.id,parent:L?.id,variant:M}:w.id,R=_=>w.subject?.hostDetached||w.parent&&an.has(w.parent)?void 0:w.parent&&Rt.has(w.parent)?
_:L?_?L.facts.sharedStyles:L.facts.documentStyles:no(w,_);return{id:q,owner:t,depth:L?L.depth+1:0,values:w.values,facts:{...M,applicationId:q,host:!0,selectors:[
":host",...M.selectors],documentStyles:R(!1),sharedStyles:R(!0),untrackedSupply:V||!w.subject?.hostDetached&&L?.facts.untrackedSupply},parent:L&&w.subject?{context:L,
subject:w.subject}:void 0}}))});return Ot.set(t,S),S}for(let t of mn)ao(t);let so=(t,n)=>{let s=t.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(s.filter(
o=>o.startsWith("#"))).size<=1&&s.length>0&&s.every(o=>n.selectors.includes(o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},
ro=new Map;function ei(t){let n=ro.get(t);if(n)return n;let s=new Map;for(let o of Qt.get(t.owner)??[]){let p=wn(o.selectors,o.bindings,t.owner);s.set(o.values,
p.map(l=>({...l,applicationId:t.id,hostDetached:o.hostDetached,documentStyles:o.hostDetached||an.has(t.owner)?void 0:Rt.has(t.owner)?!1:t.facts.documentStyles,sharedStyles:o.
hostDetached||an.has(t.owner)?void 0:Rt.has(t.owner)?!0:t.facts.sharedStyles,subjectId:p.length>1?{node:o.values,variant:l}:o.values})))}for(let o of Qt.get(t.owner)??
[]){let p=o.ancestors.flatMap(l=>s.get(l.values)??[]);for(let l of s.get(o.values)??[])l.nativeAncestors=p}return ro.set(t,s),s}let uo=new Map,lo=t=>{if(!t.parent)
return[];let{context:n,subject:s}=t.parent;return(ei(n).get(s.values)??[]).filter(o=>o.keyBranch===t.facts.keyBranch&&(!o.classBranch||!t.facts.classBranch||o.classBranch===
t.facts.classBranch)&&(!o.idBranch||!t.facts.idBranch||o.idBranch===t.facts.idBranch))},ti=t=>{let n=uo.get(t);return n||(n=kn("",t.owner,Sn.has(t.owner),[t]),uo.
set(t,n)),n},ni=new Map,co=new Map,po=new Map;for(let t of Ot.values())for(let n of t)if(n.parent){let{context:s}=n.parent,o;if(n.facts.supply=p=>(o||(o=lo(n).map(
h=>(0,Ee.customPropertyResolver)(ti(s),h,"incoming"))),{complete:!1,candidates:o.map(h=>h(p)).flatMap(h=>h.candidates)}),Vt.has(n.owner))for(let p of lo(n)){if(p.
sharedStyles!==!0)continue;let l=ni.get(p)??[];l.push(n),ni.set(p,l),p.sameHost=h=>({complete:!1,candidates:l.flatMap(y=>{let S=co.get(y);return S||(S=(0,Ee.customPropertyResolver)(
ti(y),y.facts,"own"),co.set(y,S)),S(h).candidates})})}}for(let[t,n]of Nt)if(Vt.has(t)){for(let s of n)if(s.parent&&s.subject)for(let o of Ot.get(s.parent)??[])for(let p of ei(
o).get(s.subject.values)??[])ni.get(p)?.some(l=>l.owner===t)||(p.untrackedSupply=!0)}function kn(t,n,s=!1,o){let p=[...Jn].filter(([L])=>L!==t).flatMap(([L,M])=>M.
map(q=>({...q,shared:Zi.has(L)}))),l=new Set(p.map(L=>L.name)),h=vn||v.customPropertyWrites==="unknown"?"unknown":new Set([...v.customPropertyWrites??[],...l]),
y=[],S=[],w=[],k=new Set,A=new Map,C=!n||!s&&Vt.has(n),W=o??(n&&!C?Ot.get(n)??[]:[...Ot.values()].flat()),F=(L,M)=>!!n&&M.owner===n||(n?L.sharedStyles:L.documentStyles)===
!0;for(let L of W){let M=L.id,q=L.facts,R=ei(L),_=F(q,L);if(!_&&![...R.values()].some(G=>G.some(T=>F(T,L))))continue;S.push(q),_&&(!n||L.owner===n)&&k.add(q);let Z=s?
{applicationId:M,host:!0,selectors:[":host"]}:q;for(let G of zi.get(L.owner)??[]){let T=G.subjectId?R.get(G.subjectId)??[void 0]:[void 0];for(let O of T){if(O?!F(
O,L):!_)continue;let N=G.origin?.host?[Z]:G.origin?.subjectId===G.subjectId&&O?[O]:G.origin?.subjectId?R.get(G.origin.subjectId)??[G.origin]:[G.origin];for(let P of N)
y.push({...G,applicationId:M,subjectId:O?.subjectId??G.subjectId,subjectSelectors:O?.selectors??G.subjectSelectors,subjectClassesUnknown:O?.subjectClassesUnknown??
G.subjectClassesUnknown,subjectIdUnknown:O?.subjectIdUnknown??G.subjectIdUnknown,subjectOptionalSelectors:O?.subjectOptionalSelectors??G.subjectOptionalSelectors,
complete:G.complete&&!l.has(G.name)&&(!O||!O.subjectClassesUnknown&&!O.subjectIdUnknown&&!O.subjectOptionalSelectors?.length),origin:P?{...P,applicationId:M}:void 0})}}
if(_)for(let[G,T]of L.values)y.push({name:G,selector:":host",applicationId:M,origin:Z,incomingHost:!0,values:sn(T),fragments:T.fragments,wholeValues:Mt(T),complete:!1});
for(let G of R.values())for(let T of G)if(F(T,L)){w.push(T),L.owner!==n&&!T.hostDetached&&Vt.has(L.owner)&&A.set(T,O=>{let N=po.get(L);return N||(N=(0,Ee.customPropertyResolver)(
ti(L),L.facts),po.set(L,N)),N(O)});for(let O of p)if((O.shared?T.sharedStyles:T.documentStyles)===!0&&O.selector&&O.value!==void 0&&so(O.selector,T))for(let N of T.
selectors)y.push({name:O.name,selector:N,values:[O.value],applicationId:M,complete:!1,subjectSelectors:T.selectors,subjectClassesUnknown:T.subjectClassesUnknown,
subjectIdUnknown:T.subjectIdUnknown,subjectOptionalSelectors:T.subjectOptionalSelectors,subjectId:T.subjectId,origin:T})}if(_)for(let G of p)(G.shared?q.sharedStyles:
q.documentStyles)===!0&&G.selector&&G.value!==void 0&&so(G.selector,q)&&y.push({name:G.name,selector:":host",applicationId:M,origin:Z,values:[G.value],complete:!1})}
if(!n)for(let L of p)L.selector&&L.value!==void 0&&y.push({name:L.name,selector:L.selector,values:[L.value],complete:!1});let V=xn&&n&&X(xn,n.getSourceFile().fileName)&&
Vt.has(n)&&!Rt.has(n);return{...v,documentProperties:V?Xn?.lookup:void 0,customPropertyWrites:h,customPropertyValues:n?St:v.customPropertyValues,registeredCustomProperties:bn,
scopedCustomProperties:y,componentStyles:s,hostSubjects:S,hostConsumers:k,nativeSubjects:w,hostInheritance:A,siblingStyles:n?Bn.get(n)?.filter(L=>L.css!==t):void 0}}
for(let[t,n]of[...c]){let o=function(F,V,L,M=at){let q=B.evaluate(V),R=Ce(q),_=D(t,n,F.getStart());for(let Z of R)Z==="style"?Ne(B.evaluate(L),"css","style",_,"",
v,M):Z==="class"?Ne(B.evaluate(L),"class","class",_,"",v,M):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes(Z)&&Ne(B.evaluate(L),"style",Z,_);q.dynamic&&Me(t,n,F.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},p=function(F){return e.default.isPropertyAccessExpression(F)&&F.name.text==="style"&&!!(I.getTypeAtLocation(F).flags&(e.default.TypeFlags.
Any|e.default.TypeFlags.Unknown))},l=function(F,V,L){let M=I.getNonNullableType(I.getTypeAtLocation(V));I.getPropertyOfType(M,"finished")?.declarations?.some(R=>{
let _=R.getSourceFile().fileName;return e.default.isInterfaceDeclaration(R.parent)&&R.parent.name.text==="Animation"&&K.default.basename(_)==="lib.dom.d.ts"&&de.
some(Z=>X(Z,_))})&&(L&&I.getTypeAtLocation(L).flags&(e.default.TypeFlags.Null|e.default.TypeFlags.Undefined)||(a++,E(We(D(t,n,F.getStart()),"unresolved","warnin\
g","Review how DOM animation completion is used. The callback or following code may only update presentation.","Verify save and approval outcomes independently \
of animation completion, cancellation and reduced motion."))))},h=function(F,V,L){let M=pe(ke(V),I);M?.name==="finished"&&l(F,M.receiver,L)},y=function(F){let V=ke(
F.expression),L=pe(V,I);if(!L)return;let{name:M,receiver:q}=L;M==="then"&&F.arguments[0]&&h(F,q,F.arguments[0]),M==="addEventListener"&&F.arguments[0]&&F.arguments[1]&&
Qe(F.arguments[0],I)==="finish"&&l(F,q,F.arguments[1]),M==="animate"&&F.arguments[1]&&ji(q)&&Zo(F.arguments[1],D(t,n,F.getStart()))},S=function(F,V){let L=I.getSymbolAtLocation(
F);return L&&I.getExportsOfModule(L).find(M=>M.name===V)},w=function(F){let V=new Set;for(;F&&F.flags&e.default.SymbolFlags.Alias;){if(V.has(F))return;V.add(F);
let L=F.declarations?.[0];if(L&&e.default.isImportSpecifier(L)&&!L.isTypeOnly&&!L.parent.parent.isTypeOnly)F=S(L.parent.parent.parent.moduleSpecifier,(L.propertyName??
L.name).text);else if(L&&e.default.isExportSpecifier(L)&&!L.isTypeOnly&&!L.parent.parent.isTypeOnly){let M=L.parent.parent.moduleSpecifier;F=M?S(M,(L.propertyName??
L.name).text):I.getExportSpecifierLocalTargetSymbol(L)}else return}return F?.valueDeclaration},k=function(F){let V=ke(F.expression);for(;e.default.isVoidExpression(
V)||e.default.isAwaitExpression(V);)V=ke(V.expression);if(!e.default.isCallExpression(V))return;let L=ke(V.expression),M;if(e.default.isIdentifier(L))M=I.getSymbolAtLocation(
L);else{let Z=pe(L,I);if(!Z?.name)return;let G=ke(Z.receiver);if(!e.default.isIdentifier(G))return;let T=I.getSymbolAtLocation(G)?.declarations?.find(e.default.
isNamespaceImport);if(!T||T.parent.isTypeOnly)return;M=S(T.parent.parent.moduleSpecifier,Z.name)}let q=w(M);if(!q||!e.default.isFunctionDeclaration(q))return;let R=q.
name?.text,_={applyPlaybackIntent:"playback-model",appendPlaybackData:"playback-model",applyPlaybackEdit:"playback-editor-model",keyframeDrawing:"playback-drawi\
ng-model",applyPlaybackProjectIntent:"playback-project",markPlaybackSaved:"playback-project"};if(R&&Object.hasOwn(_,R)&&fe(q.getSourceFile().fileName)===fe(K.default.
join(nt,_[R]+".ts"))){a++,E(We(D(t,n,V.getStart()),"unresolved","warning",`The playback state returned by ${R} is discarded.`,"Retain the accepted version. Chec\
k rejected edits and save outcomes separately."));return}if((R==="applyDrawingIntent"||R==="markDrawingSaved")&&fe(q.getSourceFile().fileName)===fe(K.default.join(
nt,"drawing-model.ts"))){a++,E(We(D(t,n,V.getStart()),"unresolved","warning",`The drawing state returned by ${R} is discarded. The document is immutable.`,R==="\
applyDrawingIntent"?"Check accepted and publish result.state. Keep rejected input available for correction.":"Publish the state after matching the successful sa\
ve to the submitted version."));return}R!=="requestExecution"&&R!=="receiveExecution"&&R!=="stopExecutionObservation"||fe(q.getSourceFile().fileName)!==fe(K.default.
join(nt,"execution-model.ts"))||(a++,E(We(D(t,n,V.getStart()),"unresolved","warning",`The execution state returned by ${R} is discarded. This function does not \
update the job in place.`,R==="requestExecution"?"Check for a changed state and publish it before sending the request.":R==="stopExecutionObservation"?"Keep the\
 unknown outcome available for a lookup of the original operation.":"Apply only accepted updates to the current job. Ignore duplicate or stale responses.")))},A=function(F){
let V=ke(F.expression),L=e.default.isIdentifier(V)?V.text:pe(V,I)?.name;if(!L||!["effect","computed","setInterval","requestAnimationFrame"].includes(L))return;let M=F.
arguments[0]&&ke(F.arguments[0]);if(!M||!(e.default.isArrowFunction(M)||e.default.isFunctionExpression(M)))return;let q=!1,R=[];function _(Z){if(!e.default.isFunctionLike(
Z)){if(e.default.isCallExpression(Z)){let G=ke(Z.expression),T=pe(G,I),O=e.default.isIdentifier(G)?G.text:T?.name;if(T&&(O==="frame"||O==="state")){let P=I.getTypeAtLocation(
T.receiver).getProperty(O)?.valueDeclaration?.getSourceFile().fileName;P&&fe(P)===fe(K.default.join(nt,"playback.ts"))&&(q=!0)}O&&["save","approve","notify","se\
nd","submit","fetch","setInterval","requestAnimationFrame"].includes(O)&&R.push(Z)}e.default.forEachChild(Z,_)}}if(_(M.body),!!q){a++,(L==="requestAnimationFram\
e"||L==="setInterval")&&R.unshift(F);for(let Z of R)E(We(D(t,n,Z.getStart()),"unresolved","warning","Review this timer or side effect in a playback observer.","\
Use one clock. Seeking and replay must not repeat storage, approval or notification requests."))}},C=function(F,V=at){if(e.default.isExpressionStatement(F)&&k(F),
e.default.isClassDeclaration(F)&&(V=dn.get(F)??at),e.default.isAwaitExpression(F)&&h(F,F.expression),e.default.isCallExpression(F)&&(y(F),A(F)),e.default.isBinaryExpression(
F)&&[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.SyntaxKind.AmpersandAmpersandEqualsToken].
includes(F.operatorToken.kind)){let M=pe(ke(F.left),I);M?.name==="onfinish"&&l(F,M.receiver,F.right)}let L=vi(F);if(L){let M=L.target,q=L.value;if(Oe(M))Ne(q(),
"css","style",D(t,n,F.getStart()));else if(e.default.isPropertyAccessExpression(M)&&Oe(M.expression))Ne(q(),M.name.text==="cssText"?"css":"style",M.name.text.replace(
/[A-Z]/g,R=>"-"+R.toLowerCase()),D(t,n,F.getStart()));else if(e.default.isElementAccessExpression(M)&&Oe(M.expression)){let R=B.evaluate(M.argumentExpression),_=Ce(
R);for(let Z of new Set(_))Ne(q(),Z==="cssText"?"css":"style",Z,D(t,n,F.getStart()));(R.dynamic||!_.length)&&Me(t,n,F.getStart(),"Dynamic DOM style property can\
not be fully resolved; known names were inspected.")}else(e.default.isPropertyAccessExpression(M)||e.default.isElementAccessExpression(M))&&p(M.expression)&&Me(
t,n,F.getStart(),"DOM style target type is unavailable; this style assignment requires manual review.")}if(e.default.isCallExpression(F)&&pe(F.expression,I)){let M=pe(
F.expression,I),q=M.receiver,R=M.name,_=Yt(F);if(_)for(let Z of _)Ne(B.evaluate(Z.value),Z.name==="cssText"?"css":"style",Z.name.replace(/[A-Z]/g,G=>"-"+G.toLowerCase()),
D(t,n,F.getStart()));if(R&&["insertRule","replaceSync","replace"].includes(R)&&Xe(q)&&Ne(B.evaluate(F.arguments[0]),"css","style",D(t,n,F.getStart())),R==="setA\
ttributeNS"&&Ge(q)&&o(F,F.arguments[1],F.arguments[2],V),R==="setAttribute"&&(Ge(q)?o(F,F.arguments[0],F.arguments[1],V):ct(q)&&o(F,F.arguments[1],F.arguments[2],
V)),R==="setProperty"&&Oe(q)){let Z=B.evaluate(F.arguments[0]),G=Ce(Z);for(let T of new Set(G))Ne(B.evaluate(F.arguments[1]),"style",T,D(t,n,F.getStart()));(Z.dynamic||
!G.length)&&Me(t,n,F.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}if(R==="setProperty"&&!Oe(q)&&p(q)&&Me(t,n,F.
getStart(),"DOM style target type is unavailable; this setProperty call requires manual review."),R==="setStyle"&&ct(q)){let Z=B.evaluate(F.arguments[1]),G=Ce(Z);
for(let T of new Set(G))Ne(B.evaluate(F.arguments[2]),"style",T,D(t,n,F.getStart()));(Z.dynamic||!G.length)&&Me(t,n,F.getStart(),"Dynamic Renderer2 style proper\
ty cannot be fully resolved; known names were inspected.")}R&&["setOption","setPaintProperty"].includes(R)&&Me(t,n,F.getStart(),"Styling inside an external rend\
ering engine requires manual review.")}e.default.forEachChild(F,M=>C(M,V))};var ka=o,Ea=p,Ta=l,Ca=h,Aa=y,La=S,Pa=w,Da=k,Na=A,ea=C;if(!t.endsWith(".ts"))continue;
let s=Ae.getSourceFile(t);if(s){for(let F of $t(s)){let V=mt(F,I);if(!V)continue;let L=dn.get(F)??at,M=Dn(V.expression),q=ot(M,B);if(!q){Me(t,n,V.expression.getStart(),
"Angular decorator metadata cannot be resolved statically.");continue}e.default.isObjectLiteralExpression(M)&&M.properties.some(N=>!e.default.isShorthandPropertyAssignment(
N)&&(!e.default.isPropertyAssignment(N)||!me(N.name)))&&Me(t,n,V.expression.getStart(),"Angular metadata includes unsupported spread or computed fields.");let R=new Map;
for(let N of F.members){let P=me(N.name);P&&e.default.isPropertyDeclaration(N)&&N.initializer?R.set(P,N.initializer):P&&e.default.isMethodDeclaration(N)&&e.default.
isIdentifier(N.name)&&R.set(P,N.name)}let _=(N,P=new Set)=>{if(P.has(N)){Me(t,n,N.getStart(),"Cyclic Angular import metadata cannot be resolved.");return}if(P=new Set(
P).add(N),e.default.isArrayLiteralExpression(N)){for(let Q of N.elements)_(e.default.isSpreadElement(Q)?Q.expression:Q,P);return}let H=Ci(N);if(H){_(H,P);return}
let x=Gt(B.symbol(N)),z=x?.valueDeclaration??x?.declarations?.[0],J=Ai(z);if(J){_(J,P);return}z&&e.default.isClassDeclaration(z)&&(mt(z,I)||On(z)||Ei(z)||z.members.
some(Q=>["\u0275cmp","\u0275dir","\u0275mod"].includes(me(Q.name)??"")))||E(We(D(t,n,N.getStart()),"unresolved","warning","Imported Angular declaration/module m\
etadata is unavailable; attribute directive coverage is incomplete.",jn))},Z=q.get("imports");Z&&_(Z);let G=Ni(F,q);V.kind==="component"&&G.incompleteModule&&E(
We(D(t,n,(Z??q.get("standalone")??V.expression).getStart()),"source-error","error","Angular NgModule scope is incomplete, so directive coverage cannot be establ\
ished.","Include the declaring module in checks.source_roots and use statically resolvable NgModule imports and exports. "+di));let T=q.get("selector");T&&B.evaluate(
T).dynamic&&Me(t,n,T.getStart(),"Angular selector cannot be fully resolved.");for(let N of["template","styles","templateUrl","styleUrl","styleUrls"]){let P=q.get(
N);if(!P)continue;let H=B.evaluate(P);H.dynamic&&Me(t,n,P.getStart(),`Angular ${N} cannot be fully resolved.`);for(let x of Ce(H))if(N==="template"){let z=_t(P,
x),J=z?.getSourceFile();if(J&&(X(r,J.fileName)||!await zn(J.fileName)))continue;pn(J?.fileName??t,J?.text??n,x,P.getStart(),R,G,z?Bi(z):void 0,L,F)}else if(N!==
"styles"){let z=await $n(t,x);if(z)if(N==="templateUrl")pn(z.file,z.text,z.text,0,R,G,void 0,L,F);else{let J=`${z.file}:${t}:${F.getStart()}`;Mi.has(J)||(Mi.add(
J),(0,Ee.checkCSS)(z.text,D(z.file,z.text),kn(z.text,F,Sn.has(F)),z.file.endsWith(".scss")))}}if(N==="styles")for(let x of vt(P)){let z=x.expression.getSourceFile();
if(X(r,z.fileName)||!await zn(z.fileName))continue;let J=_t(x.expression,x.value),Q=J?.getStart()??x.expression.getStart(),ye=`${z.fileName}:${Q}:${x.value}:${t}\
:${F.getStart()}`;if(Ki.has(ye))continue;Ki.add(ye);let it=J?Bi(J):void 0,dt={...kn(x.value,F,Sn.has(F)),emit:Fe=>{let Ze=Fe;if(it){let Ft=x.value.split(`
`).slice(0,Fe.line-1).reduce((pt,ft)=>pt+ft.length+1,0)+Fe.column-1,Be=z.text.slice(0,it(Ft));Ze={...Fe,line:Be.split(`
`).length,column:Be.length-Be.lastIndexOf(`
`)}}v.emit(x.fragments&&Ze.rule==="parse-error"?{...Ze,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+Ze.message}:Ze)}};
(0,Ee.checkCSS)(x.value,J?D(z.fileName,x.value):D(z.fileName,z.text,Q),dt)}}let O=q.get("host");if(O){let N=B.evaluate(O);N.dynamic&&Me(t,n,O.getStart(),"Angula\
r host metadata cannot be fully resolved.");for(let P of N.values)if(P&&typeof P=="object"&&!Array.isArray(P))for(let[H,x]of Object.entries(P)){let z=D(t,n,O.getStart());
H==="class"?Ne({values:[x],dynamic:x===Le},"class","",z,"",v,L):H==="style"?Ne({values:[x],dynamic:x===Le},"css","",z,"",v,L):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test(H)&&(typeof x=="string"?pn(t,n,`<div ${H}="${x.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,O.getStart(),R,G,void 0,L,F,!0):Me(t,n,O.getStart(),
`Cannot resolve host binding ${H}.`))}}for(let N of F.members)for(let P of Et(N)){if(!e.default.isCallExpression(P.expression))continue;let H=$e(P.expression.expression,
s,I);if(H!=="HostBinding"){!H&&I.getTypeAtLocation(P.expression.expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&Me(t,n,N.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let x=Si(P.expression,N),z=D(t,n,N.getStart());(x.dynamic||!x.values.
length)&&Me(t,n,N.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let J of new Set(Ce(x))){let Q=J;if(Q==="class"||
Q==="style"||Q.startsWith("style.")||Q.startsWith("class."))if(Q.startsWith("class.")){let ye=e.default.isPropertyDeclaration(N)&&N.modifiers?.some(it=>it.kind===
e.default.SyntaxKind.ReadonlyKeyword)?B.evaluate(N.initializer):void 0;(!ye||ye.dynamic||ye.values.some(st))&&(0,Ee.checkClasses)(Q.slice(6),z,v,L)}else if(e.default.
isPropertyDeclaration(N)){let[ye,it]=Q.startsWith("style.")?Q.slice(6).split("."):["",""];Ne(B.declarationValue(N),Q==="class"?"class":Q==="style"?"css":"style",
ye,z,it,v,L)}else Me(t,n,N.getStart(),`Computed HostBinding ${Q} cannot be resolved.`)}}}C(s)}}for(let[t,n]of c)if(!cn.has(t)&&(t.endsWith(".html")&&pn(t,n,n,0),
/\.(css|scss)$/.test(t))){let s=kn(n);Xn?.partials.has(Ut(u,t))&&!Kn.has(t)&&(s.documentProperties=Xn.lookup),(0,Ee.checkCSS)(n,D(t,n),s,t.endsWith(".scss"))}if($)
for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let s=Ae.getSourceFile(t);s&&$.typescript(s,I,ee(t,n,n,o=>o),hi)}let ii=new Set;for(let t of i.exceptions){let n=d.
filter(s=>s.file===t.file&&s.rule===t.rule&&(s.rule.startsWith("i18n-")?s.source===t.source:s.source.includes(t.source))&&(t.line===void 0||s.line===t.line)&&(t.
column===void 0||s.column===t.column));if(!(0,Ie.isExceptableRule)(t.rule)||n.length!==1||ii.has(n[0]))j(K.default.resolve(u,t.file),"exception-error",`Exceptio\
n must match exactly one unsuppressed diagnostic: ${t.rule} (${n.length} matches).`,t.source);else{let s=n[0];ii.add(s);let{baseline_context:o,baseline_subject:p,
...l}=s;m.push({...l,exception:t.reason})}}let rn;if(f.baselinePath!==void 0){let t=K.default.resolve(u,f.baselinePath);if(K.default.isAbsolute(f.baselinePath)||
f.baselinePath.split("/").some(n=>!n||n==="."||n===".."||Wt.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(f.baselinePath))j(t,"baseline-error","Use a normalized proj\
ect-relative path for the diagnostic baseline.");else{let n=await te(t);if(n!==void 0)try{rn=(0,Ie.readBaseline)(n)}catch(s){j(t,"baseline-error",`Cannot use so\
urce baseline: ${s.message}`)}}}let oi=[],yt=[];for(let t of d){if(ii.has(t))continue;if(t.severity!=="error"||!(0,Ie.isExceptableRule)(t.rule)){yt.push(t);continue}
let n=Ae.getSourceFile(K.default.resolve(u,t.file)),s=n?(0,Ie.typescriptBaselineContext)(n,t.line,t.column):[],o=t.baseline_subject?(0,Ie.withBaselineContext)(t,
...s):{...t,baseline_context:null};if(!rn||!o.baseline_context){yt.push(o);continue}let p=(0,Ie.fingerprint)(o),l=rn.get(p)??0;l>0?(rn.set(p,l-1),oi.push(o)):yt.
push(o)}let ai=(t,n)=>t.file.localeCompare(n.file)||t.line-n.line||t.column-n.column||t.rule.localeCompare(n.rule)||t.message.localeCompare(n.message);yt.sort(ai),
m.sort(ai),oi.sort(ai);let fo=!yt.some(t=>t.severity==="error");return{status:fo?yt.length?"warnings":"passed":"failed",valid:fo,files:c.size+[...cn].filter(t=>!Ue(
t)).length,checked:a,diagnostics:yt,exceptions:m,source_roots:i.source_roots,...(0,Uo.propertyWarnings)(yt,b),...rn?{existing_diagnostics:oi}:{},...ue.length?{excluded_projects:ue}:
{}}}0&&(module.exports={angularDeclarations,checkSources});
