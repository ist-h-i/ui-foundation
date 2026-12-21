"use strict";var ea=Object.create;var Tn=Object.defineProperty;var ta=Object.getOwnPropertyDescriptor;var na=Object.getOwnPropertyNames;var ia=Object.getPrototypeOf,oa=Object.prototype.hasOwnProperty;var Cn=(f,i)=>()=>{try{return i||f((i={exports:{}}).exports,i),i.exports}catch(u){throw i=0,u}},aa=(f,i)=>{for(var u in i)Tn(f,u,{get:i[u],enumerable:!0})},mo=(f,i,u,r)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let c of na(i))!oa.call(f,c)&&c!==u&&Tn(f,c,{get:()=>i[c],enumerable:!(r=ta(i,c))||r.enumerable});return f};var Be=(f,i,u)=>(u=f!=null?ea(ia(f)):{},mo(i||!f||!f.__esModule?Tn(u,"default",{value:f,enumerable:!0}):u,f)),sa=f=>mo(Tn({},"__esModule",{value:!0}),f);var un=Cn((Na,go)=>{go.exports=require("./runtime.cjs").compiler("typescript")});var An=Cn((Ia,ho)=>{ho.exports=require("./vendor/postcss.cjs").postcss});var ui=Cn((Va,yo)=>{yo.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var bo=Cn((Ra,Fo)=>{Fo.exports=require("./runtime.cjs").compiler("@angular/compiler")});var va={};aa(va,{angularDeclarations:()=>Sa,checkSources:()=>xa});module.exports=sa(va);var wt=Be(require("node:fs/promises"),1),je=Be(require("node:fs"),1),W=Be(require("node:path"),1),
e=Be(un(),1),kt=Be(An(),1),di=Be(ui(),1),ne=Be(bo(),1),ke=require("./styles.cjs");var So=require("./vendor/tailwindcss.cjs"),xo=Be(An(),1),vo=Be(require("./vendor/postcss-selector-parser.cjs"),1),Ln=Be(require("./vendor/postcss-value-parser.cjs"),1),
wo=require("./styles.cjs"),ra;function ko(){return ra??=(async()=>{let f=await(0,So.__unstable__loadDesignSystem)(""),i=[...f.utilities.keys("static"),...f.utilities.
keys("functional"),...(0,wo.fallbackUtilityRoots)()],u=new Map;return Object.assign(r=>{if(u.has(r))return u.get(r);let c=f.candidatesToCss([r])[0];if(!c){u.set(
r,void 0);return}let d=xo.default.parse(c),m=[];d.walkDecls(K=>{let U=K.parent;for(;U;){if(U.type==="rule"){let J=!1;if((0,vo.default)(se=>se.walkClasses(ee=>{ee.
value===r&&(J=!0)})).processSync(U.selector),J){m.push(K);break}}U=U.parent}});let a=f.parseCandidate(r)[0],g=a?.kind==="arbitrary"?a.value:a?.kind==="functiona\
l"&&a.value?.kind==="arbitrary"?a.value.value:void 0,E=new Set,F=a?.kind==="functional"||a?.kind==="arbitrary"?a.modifier:void 0,b=[g,F?.kind==="arbitrary"?F.value:
void 0].filter(K=>K!==void 0).join(" ");(0,Ln.default)(b).walk(K=>{if(K.type==="function"&&K.value==="var"){let U=K.nodes.find(J=>J.type==="word")?.value;U&&E.add(
U)}});let N=new Map(m.filter(K=>K.prop.startsWith("--tw-")).map(K=>[K.prop,K.value])),j=(K,U=new Set)=>{let J=(0,Ln.default)(K);return J.walk(se=>{if(se.type!==
"function"||se.value!=="var")return;let ee=se.nodes.find(fe=>fe.type==="word")?.value;if(!ee?.startsWith("--tw-")||E.has(ee))return;let ce=se.nodes.findIndex(fe=>fe.
type==="div"&&fe.value===","),ae=ce<0?"":Ln.default.stringify(se.nodes.slice(ce+1)),ue=U.has(ee)?"":j(N.get(ee)??ae,new Set([...U,ee]));return Object.assign(se,
{type:"word",value:ue}),!1}),J.toString()},X=[];for(let K of m){if(K.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(K.value)&&m.some(J=>/^--tw-mask-.*-(size|position|color)$/.
test(J.prop)))continue;if(!K.prop.startsWith("--tw-")){X.push([K.prop,j(K.value)]);continue}let U;if(/^--tw-gradient-(from|via|to)$/.test(K.prop))U="color";else if(K.
prop.endsWith("-color"))U="color";else if(/^--tw-mask-.*-position$/.test(K.prop))U="mask-position";else if(/^--tw-mask-.*-size$/.test(K.prop))U="mask-size";else if(/^--tw-gradient-.*-position$/.
test(K.prop))U="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(K.prop)&&g!==void 0){X.push(["outline-width",g]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(K.prop)?U=K.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(K.prop)?U="transform":K.prop==="--tw-font-weight"?U="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(K.prop)?U="box-shadow":K.prop==="--tw-text-shadow"?U="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(K.prop)&&(U="filter");U&&X.push([U,j(K.value)])}return u.set(r,X),X},{disjointClassPrefix:r=>{if(!/^[a-z]+-$/.test(r))return!1;let c=r.slice(0,-1);return!i.
some(d=>d===c||d.startsWith(`${c}-`))},variantThresholds:r=>{let c=f.parseVariant(r);for(;c?.kind==="compound";)c=c.variant;return c?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(c.root)&&c.value?.kind==="arbitrary"?[c.value.value]:[]}})})()}var ie=Be(un(),1),Ue=f=>{for(;ie.default.isParenthesizedExpression(f)||ie.default.isAsExpression(f)||ie.default.isTypeAssertionExpression(f)||ie.default.isNonNullExpression(
f)||ie.default.isSatisfiesExpression(f);)f=f.expression;return f};function li(f){let i=Ue(f);return ie.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&ie.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===ie.default.SyntaxKind.ThisKeyword&&!i.
expression.questionDotToken?i:void 0}function ua(f,i){let u=li(f),r=li(i);return!!u&&!!r&&u.expression.name.text===r.expression.name.text}function la(f){return ie.default.
isBlock(f)?f.statements.length===1&&ie.default.isReturnStatement(f.statements[0])&&f.statements[0].expression?Ue(f.statements[0].expression):void 0:Ue(f)}function ln(f,i){
let u=Ue(f);return ie.default.isIdentifier(u)&&u.text===i}function Bt(f,i){let u=Ue(f);return ie.default.isBinaryExpression(u)&&u.operatorToken.kind===i?u:void 0}
function ci(f,i){let u=Ue(f);return ie.default.isStringLiteralLike(u)&&u.text===i}function Eo(f){return Ue(f).kind===ie.default.SyntaxKind.NullKeyword}function ca(f,i){
if(!ie.default.isIfStatement(f)||f.elseStatement)return!1;let u=Bt(f.expression,ie.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Bt(u.left,ie.default.SyntaxKind.
EqualsEqualsToken),c=Bt(u.right,ie.default.SyntaxKind.EqualsEqualsEqualsToken),d=ie.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.
statements[0]:f.thenStatement;return!!r&&ln(r.left,i)&&Eo(r.right)&&!!c&&ln(c.left,i)&&ci(c.right,"")&&ie.default.isReturnStatement(d)&&!!d.expression&&ci(d.expression,
"")}function da(f){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(f.text);if(!i)return!1;let u=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
r=i[1];for(let c=0;c<r.length;c++){let d=r[c];if(!u.has(d))return!1;if(r[c+1]==="-"&&c+2<r.length){let m=r[c+2],a=d.charCodeAt(0),g=m.charCodeAt(0);if(a>g)return!1;
for(let E=a;E<=g;E++)if(!u.has(String.fromCharCode(E)))return!1;c+=2}}return!0}function pa(f,i){if(!ie.default.isIfStatement(f)||f.elseStatement)return!1;let u=Bt(
f.expression,ie.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Bt(u.left,ie.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!r||!ie.default.isTypeOfExpression(
Ue(r.left))||!ln(Ue(r.left).expression,i)||!ci(r.right,"string"))return!1;let c=Ue(u.right);if(!ie.default.isPrefixUnaryExpression(c)||c.operator!==ie.default.SyntaxKind.
ExclamationToken)return!1;let d=Ue(c.operand);if(!ie.default.isCallExpression(d)||d.arguments.length!==1||!ln(d.arguments[0],i)||d.questionDotToken||!ie.default.
isPropertyAccessExpression(d.expression)||d.expression.name.text!=="test")return!1;let m=Ue(d.expression.expression);if(!ie.default.isRegularExpressionLiteral(m)||
!da(m))return!1;let a=ie.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.statements[0]:f.thenStatement;return ie.default.
isThrowStatement(a)}function fa(f,i){if(!ie.default.isBlock(f))return!1;let u=f.statements;if(u.length!==3&&u.length!==4)return!1;let r=u[0];if(!ie.default.isVariableStatement(
r)||!(r.declarationList.flags&ie.default.NodeFlags.Const)||r.declarationList.declarations.length!==1)return!1;let c=r.declarationList.declarations[0];if(!ie.default.
isIdentifier(c.name)||!c.initializer||!i.isTrustedInputRead(Ue(c.initializer)))return!1;let d=c.name.text,m=1;if(u.length===4&&!ca(u[m++],d)||!pa(u[m++],d))return!1;
let a=u[m];return ie.default.isReturnStatement(a)&&!!a.expression&&ln(a.expression,d)}function To(f,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)
return!1;let u=la(f);if(!u||!ie.default.isConditionalExpression(u)||!Eo(u.whenFalse))return!1;let r=li(u.condition),c=Bt(u.whenTrue,ie.default.SyntaxKind.PlusToken);
if(!r||!c||!ua(r,c.right)||!ie.default.isStringLiteralLike(Ue(c.left)))return!1;let d=Ue(c.left).text;if(!i.utilities.disjointClassPrefix(d))return!1;let m=i.resolveComputed(
r);return!!m&&fa(m,i)}var Wt=Be(require("node:path"),1),Co=Be(An(),1),Ao=Be(ui(),1);function Lo(f,i,u,r,c,d){let m=new Set(f.entries);if(![...m].some(U=>i.has(U)))return;let a=new Set,g=new Map,E=new Set,F=new Set,b=new Set(c),N=d&&r!=="unknown"&&
f.entries.every(U=>i.has(U));function j(U,J,se){try{let ee=se?Ao.default.parse(U):Co.default.parse(U);/\$|#\{|\\/.test(U)&&(N=!1),ee.walkAtRules(ce=>{if(ce.name.
toLowerCase()==="property"&&b.add(ce.params.trim()),m.has(J)&&se&&ce.parent===ee&&ce.name==="use"){let ae=/^(['"])(\.\/[\w/-]+)\1$/.exec(ce.params);if(ae){let ue=Wt.default.
posix.join(Wt.default.posix.dirname(J),ae[2]),fe=Wt.default.posix.join(Wt.default.posix.dirname(ue),"_"+Wt.default.posix.basename(ue)+".scss");i.has(fe)&&!i.has(
ue+".scss")&&a.add(fe)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(ce.name)&&(N=!1)}),ee.walkDecls(ce=>{let ae=ce.prop;if(!ae.startsWith(
"--"))return;let ue=ce.parent;if(!m.has(J)||ue?.type!=="rule"||ue.parent!==ee||ue.selector!==":root"){F.add(ae);return}g.has(ae)&&E.add(ae);let fe=ce.source.start;
g.set(ae,{value:ce.value.trim(),root:{name:ae,file:J,line:fe.line,column:fe.column}})})}catch{N=!1}}for(let[U,J]of i)j(J,U,U.endsWith(".scss"));for(let U of u)j(
U,"",!0);let X=U=>{let J=g.get(U),se=J?.value;return!J||!se||E.has(U)||b.has(U)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(se)||/\$|#\{|\\/.test(se)?
{complete:!1,candidates:[]}:{complete:N&&!F.has(U)&&r!=="unknown"&&!r.has(U),candidates:[{value:se,resolve:X,root:J.root}]}};return{lookup:U=>F.has(U)||r!=="unk\
nown"&&r.has(U)?{complete:!1,candidates:[]}:X(U),partials:a}}var Ko=require("./report.cjs");var vt=Be(require("node:path"),1),Fe=Be(un(),1);var ma=["circle-check","circle-alert","info","search","x","chevron-right","chevron-down","copy","calendar","menu","plus","loader-circle"],Po=[...ma,"folder"],Do="\
icons/lucide.ts";var Pn={basic:["action-control","core","forms","interaction","layout","disclosure","step-navigation","page-frame","navigation","async-region","execution","feedb\
ack","data-table","selection","display","file-upload","dialog","dialog-variants","action-tools","navigation-menus","containers","overlays","notices","content","\
form-controls","date-controls","form-workflow","filters","collections","sortable-list","motion","drawing","drawing-model","drawing-layout","drawing-tools","draw\
ing-canvas","trees","advanced-table","media","boards","file-browser","messaging","feature-models"],specialist:["map","chart","gantt","pdf-viewer","spreadsheet",
"scheduler","agenda","code-editor","rich-text-editor","markdown-editor","diff-viewer","json-viewer","qr-code","barcode"],named:{dialog:["Dialog","DialogTemplate",
"DialogCloseRequest","DialogCloseReason","DialogResult","DialogContext"]}};var No=Pn.named;function Io(f){return["icons.ts","icons/defaults.ts",...Po.map(i=>`icons/${i}.ts`),...Pn.basic.map(i=>i+".ts"),...f.icons?.lucide_interop?[Do]:[],
...Pn.specialist.map(i=>i+".ts"),"index.ts"]}function Vo(f){let{angularOutput:i,config:u,compilerHost:r,compilerOptions:c,resolutionCache:d,checker:m,fileKey:a,within:g,projectPath:E,resolveModule:F,warn:b}=f,
N=Io(u).map(ae=>vt.default.join(i,ae)),j=new Set(N.map(a)),X=a(vt.default.join(i,"index.ts")),K=new Map(Object.entries(No).map(([ae,ue])=>[a(vt.default.join(i,ae+
".ts")),new Set(ue)]));function U(ae,ue){return J(ae.text,ue,ae)}function J(ae,ue,fe){return F(ae,ue,fe)?.resolvedFileName}let se;function ee(){if(se)return se;
se=new Map;let ae=new Map;function ue(de){let Y=a(de),te=ae.get(Y);if(te)return te;let ye=[];if(ae.set(Y,ye),!r.fileExists(de))return ye;let be=r.readFile(de);if(be===
void 0)return ye;let me=Fe.default.createSourceFile(de,be,{languageVersion:Fe.default.ScriptTarget.Latest,impliedNodeFormat:Fe.default.getImpliedNodeFormatForFile(
de,d.getPackageJsonInfoCache(),r,c)},!0);for(let Se of me.statements){if(!Fe.default.isExportDeclaration(Se)||!Se.moduleSpecifier||!Fe.default.isStringLiteralLike(
Se.moduleSpecifier)||Se.exportClause&&!Fe.default.isNamedExports(Se.exportClause))continue;let Le=U(Se.moduleSpecifier,me);!Le||!g(i,Le)||ye.push({target:Le,names:Se.
exportClause&&new Map(Se.exportClause.elements.map(Ee=>[Ee.name.text,(Ee.propertyName??Ee.name).text]))})}return ye}for(let de of N){let ye=function(be,me,Se){let Le=a(
be),Ee=Y.get(Le);Ee||(Ee=new Map,Y.set(Le,Ee)),(me===Se||!Ee.has(me))&&Ee.set(me,Se)};var fe=ye;let Y=new Map,te=K.get(a(de));for(let{target:be,names:me}of ue(de))
if(me){for(let[Se,Le]of me)if(!(te&&!te.has(Se))){ye(be,Le,Se);for(let Ee of ue(be)){let rt=Ee.names?Ee.names.get(Le):Le;rt&&ye(Ee.target,rt,Se)}}}se.set(de,Y)}
return se}function ce(ae,ue,fe){let de=m.getSymbolAtLocation(ae),Y=[];if(de&&de.flags&Fe.default.SymbolFlags.Module)for(let te of m.getExportsOfModule(de)){if(!ue.
includes(te.name))continue;let ye=te.flags&Fe.default.SymbolFlags.Alias?m.getAliasedSymbol(te):te,be=ye.declarations?.[0]?.getSourceFile().fileName;be&&g(i,be)&&
a(be)!==fe&&Y.push({imported:te.name,original:ye.name,key:a(be)})}return Y}return function(ue){function fe(Y,te=[],ye=!1){let be=F(Y.text,ue,Y);ye||f.reviewValueImport(
ue,Y,be);let me=be?.resolvedFileName;if(!me||!g(i,me))return;let Se=a(me);if(j.has(Se)){let Ee=K.get(Se);if(!Ee||te.length&&te.every(rt=>Ee.has(rt)))return;b(ue,
Y,`Only named public exports are supported from ${E(me)}.`,`Use named imports or re-exports of: ${[...Ee].join(", ")}.`);return}let Le="Use a public API where a\
vailable, or request a public export for this dependency.";if(te.length){let Ee=new Map,rt=ce(Y,te,Se),Ct;for(let[xe,qe]of ee()){let We=a(xe),He=K.get(We),Pe=new Map(
qe.get(Se));for(let{imported:Ce,original:M,key:B}of rt){let ut=B===We?M:qe.get(B)?.get(M);ut&&(!He||He.has(ut))&&!Pe.has(Ce)&&Pe.set(Ce,ut)}if(!te.some(Ce=>Pe.has(
Ce)))continue;let tt=vt.default.relative(vt.default.dirname(ue.fileName),xe).split(vt.default.sep).join("/").replace(/\.ts$/,""),At=tt.startsWith("../")?tt:"./"+
tt,qt=(Y.text.endsWith(".js")?[At+".js",At]:[At,At+".js"]).find(Ce=>{let M=J(Ce,ue,Y);return M!==void 0&&a(M)===We});qt&&(We!==X?Ee.set(qt,Pe):te.every(Ce=>Pe.has(
Ce))&&(Ct=qt))}let we=[...Ee].find(([,xe])=>te.every(qe=>xe.has(qe))),Re=te.map(xe=>[...Ee].find(([,qe])=>qe.has(xe)));if(we){let[xe,qe]=we,We=te.map(He=>qe.get(
He)===He?He:`${qe.get(He)} as ${He}`);Le=te.every(He=>qe.get(He)===He)?`Import the same names from '${xe}' instead.`:`Use the public exports { ${We.join(", ")} \
} from '${xe}'. Keep your local aliases.`}else Re.every(xe=>xe!==void 0)?Le="Split the import by feature: "+Re.map(([xe,qe],We)=>`${qe.get(te[We])} from '${xe}'`).
join(", ")+".":Ct&&(Le=`Use '${Ct}' only if the app resolves all specialist dependencies. Otherwise request a feature entry.`)}b(ue,Y,`Import resolves to intern\
al generated file ${E(me)}.`,Le)}function de(Y){if(Fe.default.isImportDeclaration(Y)&&Fe.default.isStringLiteralLike(Y.moduleSpecifier)){let te=Y.importClause?.
namedBindings,ye=te&&Fe.default.isNamedImports(te)&&!Y.importClause?.name?te.elements:void 0,be=Y.importClause?.isTypeOnly||!!ye?.length&&ye.every(me=>me.isTypeOnly);
fe(Y.moduleSpecifier,ye?.map(me=>(me.propertyName??me.name).text),be)}if(Fe.default.isExportDeclaration(Y)&&Y.moduleSpecifier&&Fe.default.isStringLiteralLike(Y.
moduleSpecifier)){let te=Y.exportClause,ye=te&&Fe.default.isNamedExports(te)?te.elements:void 0,be=Y.isTypeOnly||!!ye?.length&&ye.every(me=>me.isTypeOnly);fe(Y.
moduleSpecifier,ye?.map(me=>(me.propertyName??me.name).text),be)}if(Fe.default.isImportTypeNode(Y)&&Fe.default.isLiteralTypeNode(Y.argument)&&Fe.default.isStringLiteralLike(
Y.argument.literal)){let te=Y.qualifier;for(;te&&Fe.default.isQualifiedName(te);)te=te.left;fe(Y.argument.literal,te?[te.text]:[],!0)}Fe.default.isCallExpression(
Y)&&Y.expression.kind===Fe.default.SyntaxKind.ImportKeyword&&Y.arguments[0]&&Fe.default.isStringLiteralLike(Y.arguments[0])&&fe(Y.arguments[0]),Fe.default.isImportEqualsDeclaration(
Y)&&Fe.default.isExternalModuleReference(Y.moduleReference)&&Y.moduleReference.expression&&Fe.default.isStringLiteralLike(Y.moduleReference.expression)&&fe(Y.moduleReference.
expression,[],Y.isTypeOnly),Fe.default.forEachChild(Y,de)}de(ue)}}var oe=Be(un(),1);function Ro(f,i,u){if(!u||!oe.default.isForStatement(f)||i.statements.at(-2)!==f||!oe.default.isThrowStatement(i.statements.at(-1)))return;let r=ee=>{
for(;oe.default.isParenthesizedExpression(ee)||oe.default.isAsExpression(ee)||oe.default.isTypeAssertionExpression(ee)||oe.default.isNonNullExpression(ee)||oe.default.
isSatisfiesExpression(ee);)ee=ee.expression;return ee},c=(ee,ce)=>u.getSymbolAtLocation(ee)===u.getSymbolAtLocation(ce)&&!!u.getSymbolAtLocation(ee),d=f.initializer,
m=f.condition,a=f.incrementor;if(!d||!oe.default.isVariableDeclarationList(d)||!(d.flags&oe.default.NodeFlags.Let)||d.declarations.length!==1)return;let g=d.declarations[0];
if(!oe.default.isIdentifier(g.name)||!g.initializer||!oe.default.isNumericLiteral(g.initializer)||Number(g.initializer.text)!==0||!m||!oe.default.isBinaryExpression(
m)||m.operatorToken.kind!==oe.default.SyntaxKind.LessThanToken||!oe.default.isIdentifier(m.left)||!c(m.left,g.name))return;let E=r(m.right);if(!oe.default.isPropertyAccessExpression(
E)||E.name.text!=="length"||!oe.default.isIdentifier(E.expression)||!a||!(oe.default.isPostfixUnaryExpression(a)||oe.default.isPrefixUnaryExpression(a))||a.operator!==
oe.default.SyntaxKind.PlusPlusToken||!oe.default.isIdentifier(a.operand)||!c(a.operand,g.name)||!oe.default.isBlock(f.statement)||f.statement.statements.length!==
2)return;let[F,b]=f.statement.statements;if(!F||!oe.default.isVariableStatement(F)||!(F.declarationList.flags&oe.default.NodeFlags.Const)||F.declarationList.declarations.
length!==1)return;let N=F.declarationList.declarations[0];if(!oe.default.isIdentifier(N.name)||!N.initializer)return;let j=r(N.initializer);if(!oe.default.isElementAccessExpression(
j)||!oe.default.isIdentifier(j.expression)||!c(j.expression,E.expression)||!oe.default.isIdentifier(j.argumentExpression)||!c(j.argumentExpression,g.name)||!b||
!oe.default.isIfStatement(b)||b.elseStatement)return;let X=r(b.expression);if(!oe.default.isBinaryExpression(X)||X.operatorToken.kind!==oe.default.SyntaxKind.EqualsEqualsEqualsToken||
!oe.default.isIdentifier(X.left)||!oe.default.isIdentifier(X.right))return;let K=c(X.left,N.name)?X.right:c(X.right,N.name)?X.left:void 0;if(!K||c(K,N.name)||c(
K,g.name))return;let U=u.getSymbolAtLocation(K)?.valueDeclaration;if(!U||!(oe.default.isParameter(U)||oe.default.isVariableDeclaration(U)))return;let J=b.thenStatement;
if(oe.default.isBlock(J)){if(J.statements.length!==1)return;J=J.statements[0]}if(!oe.default.isReturnStatement(J)||!J.expression)return;let se=r(J.expression);if(!(!oe.default.
isIdentifier(se)||!c(se,N.name)))return{collection:E.expression,input:K}}var Ie=require("./application.cjs");var Mo={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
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
ntIndex":{},"uiFoundation.drawing.pointX":{},"uiFoundation.drawing.pointY":{},"uiFoundation.drawing.portauto":{},"uiFoundation.drawing.portbottom":{},"uiFoundat\
ion.drawing.portleft":{},"uiFoundation.drawing.portright":{},"uiFoundation.drawing.porttop":{},"uiFoundation.drawing.positionHelp":{},"uiFoundation.drawing.prev\
ious":{},"uiFoundation.drawing.px":{},"uiFoundation.drawing.raise":{},"uiFoundation.drawing.range":{},"uiFoundation.drawing.readonly":{},"uiFoundation.drawing.r\
edo":{},"uiFoundation.drawing.removePoint":{},"uiFoundation.drawing.right":{},"uiFoundation.drawing.rotation":{},"uiFoundation.drawing.route":{},"uiFoundation.d\
rawing.routecurve":{},"uiFoundation.drawing.routeline":{},"uiFoundation.drawing.routeorthogonal":{},"uiFoundation.drawing.scale":{},"uiFoundation.drawing.search":{},
"uiFoundation.drawing.selectAll":{},"uiFoundation.drawing.selected":{},"uiFoundation.drawing.shapes":{},"uiFoundation.drawing.showLayer":{},"uiFoundation.drawin\
g.size":{},"uiFoundation.drawing.snap":{},"uiFoundation.drawing.start":{},"uiFoundation.drawing.startMarker":{},"uiFoundation.drawing.stroke":{},"uiFoundation.d\
rawing.strokeWidth":{},"uiFoundation.drawing.surfaceAdjust":{x:["number"],y:["number"]},"uiFoundation.drawing.surfaceConnection":{},"uiFoundation.drawing.surfac\
eCount":{count:["number"]},"uiFoundation.drawing.surfaceEmpty":{},"uiFoundation.drawing.surfaceFallback":{},"uiFoundation.drawing.surfaceKeys":{},"uiFoundation.\
drawing.surfaceLabel":{},"uiFoundation.drawing.surfaceReadOnlyKeys":{},"uiFoundation.drawing.surfaceSelection":{name:["string"]},"uiFoundation.drawing.text":{},
"uiFoundation.drawing.textAlign":{},"uiFoundation.drawing.to":{},"uiFoundation.drawing.tool":{},"uiFoundation.drawing.toolbar":{},"uiFoundation.drawing.top":{},
"uiFoundation.drawing.undo":{},"uiFoundation.drawing.ungroup":{},"uiFoundation.drawing.unit":{},"uiFoundation.drawing.unlock":{},"uiFoundation.drawing.width":{},
"uiFoundation.drawing.x":{},"uiFoundation.drawing.y":{},"uiFoundation.drawing.zoom":{},"uiFoundation.execution.approve":{},"uiFoundation.execution.approving":{},
"uiFoundation.execution.checking":{},"uiFoundation.execution.failed":{},"uiFoundation.execution.inspect":{},"uiFoundation.execution.partial":{},"uiFoundation.ex\
ecution.progress":{count:["number"]},"uiFoundation.execution.retry":{},"uiFoundation.execution.retrying":{},"uiFoundation.execution.return":{},"uiFoundation.exe\
cution.returned":{},"uiFoundation.execution.returning":{},"uiFoundation.execution.review":{},"uiFoundation.execution.running":{},"uiFoundation.execution.succeed\
ed":{},"uiFoundation.execution.unknown":{},"uiFoundation.fileExplorer.actionRegionLabel":{label:["string"]},"uiFoundation.fileExplorer.checkTheFolderStructure":{},
"uiFoundation.fileExplorer.collapse":{},"uiFoundation.fileExplorer.download":{},"uiFoundation.fileExplorer.expand":{},"uiFoundation.fileExplorer.fileHasChildren":{},
"uiFoundation.fileExplorer.files":{},"uiFoundation.fileExplorer.grid":{},"uiFoundation.fileExplorer.hierarchy":{},"uiFoundation.fileExplorer.hierarchyTooDeep":{},
"uiFoundation.fileExplorer.invalidFileIds":{},"uiFoundation.fileExplorer.invalidHierarchy":{},"uiFoundation.fileExplorer.itemAndSize":{label:["string"],count:["\
number"]},"uiFoundation.fileExplorer.itemsForLabel":{label:["string"]},"uiFoundation.fileExplorer.itemWithoutSize":{label:["string"]},"uiFoundation.fileExplorer\
.list":{},"uiFoundation.fileExplorer.newName":{},"uiFoundation.fileExplorer.open":{},"uiFoundation.fileExplorer.requestDeletion":{},"uiFoundation.fileExplorer.r\
equestNewFolder":{},"uiFoundation.fileExplorer.requestRename":{},"uiFoundation.fileExplorer.searchFiles":{},"uiFoundation.fileExplorer.theAppAppliesTheResultThe\
NameYouEnteredIsKeptIfAnErrorOccurs":{},"uiFoundation.fileExplorer.unknownFileKind":{},"uiFoundation.fileExplorer.view":{},"uiFoundation.fileUpload.acceptedForm\
ats":{formats:["string"]},"uiFoundation.fileUpload.anyFormat":{},"uiFoundation.fileUpload.chooseFiles":{},"uiFoundation.fileUpload.chooseFilesForTheForm":{},"ui\
Foundation.fileUpload.dropFilesHere":{},"uiFoundation.fileUpload.fileLimit":{count:["number"]},"uiFoundation.fileUpload.filesAcceptedAcceptedFilesRejectedReject\
ed":{accepted:["number"],rejected:["number"]},"uiFoundation.fileUpload.multipleSelectionsAllowed":{},"uiFoundation.fileUpload.noSizeLimit":{},"uiFoundation.file\
Upload.oneAtATime":{},"uiFoundation.fileUpload.perFileLimit":{size:["string"]},"uiFoundation.fileUpload.rejectedCount":{},"uiFoundation.fileUpload.rejectedSize":{},
"uiFoundation.fileUpload.rejectedType":{},"uiFoundation.fileUpload.theFileExceedsTheSizeLimit":{},"uiFoundation.fileUpload.theFileFormatIsNotAccepted":{},"uiFou\
ndation.fileUpload.tooManyFiles":{},"uiFoundation.fileUpload.useAnArrayOfFileObjectsAsThe":{},"uiFoundation.filterBuilder.addCriteriaGroup":{},"uiFoundation.fil\
terBuilder.addCriterion":{},"uiFoundation.filterBuilder.all":{},"uiFoundation.filterBuilder.any":{},"uiFoundation.filterBuilder.checkingWhetherTheChangesWereSav\
ed":{},"uiFoundation.filterBuilder.checkTheCriteriaFieldIdsDescriptionsAndTypes":{},"uiFoundation.filterBuilder.checkTheCriteriaGroupAndItsAndOr":{},"uiFoundati\
on.filterBuilder.checkTheCriteriaStructureForInvalidEntriesOr":{},"uiFoundation.filterBuilder.checkTheCriterionFieldAndOperator":{},"uiFoundation.filterBuilder.\
checkTheOptionValuesAndDescriptionsAndLook":{},"uiFoundation.filterBuilder.chooseAFieldForTheCriterion":{},"uiFoundation.filterBuilder.chooseAnOperatorSupported\
ByThisField":{},"uiFoundation.filterBuilder.chooseYesOrNo":{},"uiFoundation.filterBuilder.clearCriteria":{},"uiFoundation.filterBuilder.combineCriteria":{},"uiF\
oundation.filterBuilder.conditionRequired":{},"uiFoundation.filterBuilder.criteriaSaved":{},"uiFoundation.filterBuilder.enterAFiniteNumber":{},"uiFoundation.fil\
terBuilder.enterAValidDateInYyyyMmDd":{},"uiFoundation.filterBuilder.item":{},"uiFoundation.filterBuilder.matchAllAND":{},"uiFoundation.filterBuilder.matchAnyOR":{},
"uiFoundation.filterBuilder.nestedConditions":{},"uiFoundation.filterBuilder.no":{},"uiFoundation.filterBuilder.operator":{},"uiFoundation.filterBuilder.operato\
rAfter":{},"uiFoundation.filterBuilder.operatorBefore":{},"uiFoundation.filterBuilder.operatorContains":{},"uiFoundation.filterBuilder.operatorEq":{},"uiFoundat\
ion.filterBuilder.operatorGt":{},"uiFoundation.filterBuilder.operatorGte":{},"uiFoundation.filterBuilder.operatorLt":{},"uiFoundation.filterBuilder.operatorLte":{},
"uiFoundation.filterBuilder.operatorMissing":{},"uiFoundation.filterBuilder.operatorNeq":{},"uiFoundation.filterBuilder.operatorPresent":{},"uiFoundation.filter\
Builder.operatorStartsWith":{},"uiFoundation.filterBuilder.provideAValueForTheCriterion":{},"uiFoundation.filterBuilder.provideTheOptionsAsAnArray":{},"uiFounda\
tion.filterBuilder.remove":{},"uiFoundation.filterBuilder.removeSavedFilters":{},"uiFoundation.filterBuilder.restoreSavedFilters":{},"uiFoundation.filterBuilder\
.saveCriteria":{},"uiFoundation.filterBuilder.selectAField":{},"uiFoundation.filterBuilder.selectAnOperator":{},"uiFoundation.filterBuilder.selectAValue":{},"ui\
Foundation.filterBuilder.theCriteriaChangedTheResultOfTheEarlierSaveWasKeptSeparateFromThisEdit":{},"uiFoundation.filterBuilder.unconfiguredGroupsAreExcludedFro\
mFilters":{},"uiFoundation.filterBuilder.useACriteriaGroupAtTheRoot":{},"uiFoundation.filterBuilder.useAUniqueNonemptyStringForEachCriterion":{},"uiFoundation.f\
ilterBuilder.value":{},"uiFoundation.filterBuilder.yes":{},"uiFoundation.filterChips.appliedCriteria":{},"uiFoundation.filterChips.clearAllCriteria":{},"uiFound\
ation.filterChips.criterionWithoutValue":{column:["string"],operator:["string"]},"uiFoundation.filterChips.criterionWithValue":{column:["string"],operator:["str\
ing"],value:["string"]},"uiFoundation.filterChips.no":{},"uiFoundation.filterChips.removeCriterion":{criterion:["string"]},"uiFoundation.filterChips.removeSearc\
h":{search:["string"]},"uiFoundation.filterChips.thereAreNoActiveFilters":{},"uiFoundation.filterChips.yes":{},"uiFoundation.floatingActionButton.menuLabel":{},
"uiFoundation.formActions.cancel":{},"uiFoundation.formActions.formActions":{},"uiFoundation.formActions.resetInput":{},"uiFoundation.formActions.send":{},"uiFo\
undation.formDialog.cancel":{},"uiFoundation.formDialog.closeWithoutSaving":{},"uiFoundation.formDialog.closeWithUnsavedChanges":{},"uiFoundation.formDialog.kee\
pEditing":{},"uiFoundation.formDialog.save":{},"uiFoundation.formDialog.saving":{},"uiFoundation.formErrorSummary.checkYourInput":{},"uiFoundation.formField.opt\
ional":{},"uiFoundation.formField.required":{},"uiFoundation.gallery.carousel":{},"uiFoundation.gallery.imageToShow":{},"uiFoundation.gallery.next":{},"uiFounda\
tion.gallery.noImages":{},"uiFoundation.gallery.previous":{},"uiFoundation.gallery.slide":{},"uiFoundation.gallery.startSlideshow":{},"uiFoundation.gallery.stop\
Slideshow":{},"uiFoundation.gantt.checkTheDateRangeAndEnterProgressFrom0To100YourInputIsStillAvailable":{},"uiFoundation.gantt.couldNotDrawTheGanttChartReviewTh\
eTaskTable":{},"uiFoundation.gantt.dateRangeDependenciesAndProgress":{},"uiFoundation.gantt.dayScale":{},"uiFoundation.gantt.dependency":{},"uiFoundation.gantt.\
dependencyCycle":{},"uiFoundation.gantt.diagramLabel":{label:["string"]},"uiFoundation.gantt.editTaskProgressLabel":{label:["string"]},"uiFoundation.gantt.end":{},
"uiFoundation.gantt.ganttChart":{},"uiFoundation.gantt.invalidCivilDate":{},"uiFoundation.gantt.invalidDependencyIds":{},"uiFoundation.gantt.invalidProgress":{},
"uiFoundation.gantt.invalidTaskIds":{},"uiFoundation.gantt.invalidTaskOrder":{},"uiFoundation.gantt.month":{},"uiFoundation.gantt.none":{},"uiFoundation.gantt.p\
rogress":{},"uiFoundation.gantt.start":{},"uiFoundation.gantt.task":{},"uiFoundation.gantt.taskEndLabel":{label:["string"]},"uiFoundation.gantt.taskProgressLabe\
l":{label:["string"]},"uiFoundation.gantt.taskRegionLabel":{label:["string"]},"uiFoundation.gantt.taskStartLabel":{label:["string"]},"uiFoundation.gantt.timelin\
e":{},"uiFoundation.gantt.unavailable":{},"uiFoundation.gantt.unknownDependency":{},"uiFoundation.gantt.week":{},"uiFoundation.gridList.checkTheColumnCountAndIt\
emWidth":{},"uiFoundation.gridList.clearListSelection":{},"uiFoundation.gridList.selectAllItemsInTheList":{},"uiFoundation.gridList.selectForLabel":{label:["str\
ing"]},"uiFoundation.gridList.thereAreNoItemsToDisplay":{},"uiFoundation.gridList.useAUniqueStringOrFiniteNumberForEachItemKey":{},"uiFoundation.image.decorativ\
eImage":{},"uiFoundation.image.loadFailed":{label:["string"]},"uiFoundation.image.reloadImage":{},"uiFoundation.imageCompare.afterLoadFailed":{},"uiFoundation.i\
mageCompare.beforeLoadFailed":{},"uiFoundation.imageCompare.comparisonBoundary":{},"uiFoundation.imageCompare.showAfterPercent":{position:["number"]},"uiFoundat\
ion.imageCropper.applyCrop":{},"uiFoundation.imageCropper.aspectRatio":{},"uiFoundation.imageCropper.aspectRatioChanged":{},"uiFoundation.imageCropper.chooseACr\
opAreaInsideTheImageWith":{},"uiFoundation.imageCropper.couldNotCreateTheCropCheckTheCropAreaAndTryAgain":{},"uiFoundation.imageCropper.couldNotDetermineTheImag\
eDimensions":{},"uiFoundation.imageCropper.couldNotLoadTheImageCheckItsFormatAndDataThenSelectItAgain":{},"uiFoundation.imageCropper.creatingTheCrop":{},"uiFoun\
dation.imageCropper.cropCreated":{},"uiFoundation.imageCropper.customRatio":{},"uiFoundation.imageCropper.freeform":{},"uiFoundation.imageCropper.height":{},"ui\
Foundation.imageCropper.imageRotated":{},"uiFoundation.imageCropper.loadingTheImage":{},"uiFoundation.imageCropper.resetCropArea":{},"uiFoundation.imageCropper.\
rotateRight90":{},"uiFoundation.imageCropper.rotationDegrees":{angle:["number"]},"uiFoundation.imageCropper.selectAnImage":{},"uiFoundation.imageCropper.setTheC\
ropAreaUsingImageCoordinatesOrDragAcrossTheImageFromStartToEnd":{},"uiFoundation.imageCropper.theCropAreaDoesNotMatchTheSelected":{},"uiFoundation.imageCropper.\
width":{},"uiFoundation.imageCropper.youCanAdjustTheCropArea":{},"uiFoundation.imageGallery.showImage":{position:["number"],description:["string"]},"uiFoundatio\
n.imageViewer.imageDisplayArea":{},"uiFoundation.imageViewer.imageViewer":{},"uiFoundation.imageViewer.nextImage":{},"uiFoundation.imageViewer.noImages":{},"uiF\
oundation.imageViewer.previousImage":{},"uiFoundation.imageViewer.resetView":{},"uiFoundation.imageViewer.rotateRight90":{},"uiFoundation.imageViewer.rotationDe\
grees":{angle:["number"]},"uiFoundation.imageViewer.zoom":{},"uiFoundation.infiniteScroll.allItemsAreDisplayed":{},"uiFoundation.infiniteScroll.checkTheAreaThat\
TriggersAutomaticLoadingYouCanStillLoadMoreItemsManually":{},"uiFoundation.infiniteScroll.loading":{},"uiFoundation.infiniteScroll.loadMore":{},"uiFoundation.in\
finiteScroll.provideADescriptionForLoadingMoreItems":{},"uiFoundation.infiniteScroll.retry":{},"uiFoundation.inlineEdit.cancel":{},"uiFoundation.inlineEdit.chec\
kingWhetherTheChangesWereSaved":{},"uiFoundation.inlineEdit.checkTheEditorDescriptionRowCountAndCharacterLimit":{},"uiFoundation.inlineEdit.couldNotFinishValida\
tingTheInput":{},"uiFoundation.inlineEdit.edit":{},"uiFoundation.inlineEdit.enterAValue":{},"uiFoundation.inlineEdit.enterNoMoreThanUi0Characters":{ui0:["string",
"number"]},"uiFoundation.inlineEdit.noInput":{},"uiFoundation.inlineEdit.required":{},"uiFoundation.inlineEdit.save":{},"uiFoundation.interaction.previewInstruc\
tions":{},"uiFoundation.jsonViewer.collapseLabel":{label:["string"]},"uiFoundation.jsonViewer.copied":{},"uiFoundation.jsonViewer.copying":{},"uiFoundation.json\
Viewer.copyOriginalText":{},"uiFoundation.jsonViewer.emptySource":{},"uiFoundation.jsonViewer.expandLabel":{label:["string"]},"uiFoundation.jsonViewer.hierarchy":{},
"uiFoundation.jsonViewer.parseErrorAtOffset":{code:["string"],offset:["number"]},"uiFoundation.jsonViewer.rootLabel":{},"uiFoundation.jsonViewer.searchJSON":{},
"uiFoundation.jsonViewer.sourceTooLarge":{},"uiFoundation.jsonViewer.treeForLabel":{label:["string"]},"uiFoundation.jsonViewer.treeLimit":{},"uiFoundation.jsonV\
iewer.type":{},"uiFoundation.jsonViewer.unableToCopyTryAgain":{},"uiFoundation.jsonViewer.value":{},"uiFoundation.kanban.cardMoveUnavailable":{},"uiFoundation.k\
anban.destination":{},"uiFoundation.kanban.destinationForKanbanForLabel":{label:["string"]},"uiFoundation.kanban.invalidBoard":{},"uiFoundation.kanban.invalidCa\
rdIds":{},"uiFoundation.kanban.invalidCardPosition":{},"uiFoundation.kanban.invalidColumnIds":{},"uiFoundation.kanban.invalidColumnLimit":{},"uiFoundation.kanba\
n.moveEarlierForLabel":{label:["string"]},"uiFoundation.kanban.moveLaterForKanban":{},"uiFoundation.kanban.moveLaterForLabel":{label:["string"]},"uiFoundation.k\
anban.previous":{},"uiFoundation.kanban.targetColumnFull":{},"uiFoundation.kanban.taskBoard":{},"uiFoundation.kanban.unableToMove":{},"uiFoundation.kanban.unkno\
wnCardColumn":{},"uiFoundation.knob.decreaseLabel":{label:["string"]},"uiFoundation.knob.increaseLabel":{label:["string"]},"uiFoundation.listbox.clearVisible":{},
"uiFoundation.listbox.invalidControlIdentity":{},"uiFoundation.listbox.invalidOptions":{},"uiFoundation.listbox.invalidSearchLocale":{},"uiFoundation.listbox.in\
validSelection":{},"uiFoundation.listbox.invalidSelectionLimit":{},"uiFoundation.listbox.invalidVirtualConfiguration":{},"uiFoundation.listbox.multipleValueRequ\
ired":{},"uiFoundation.listbox.noOptions":{},"uiFoundation.listbox.noSearchResults":{},"uiFoundation.listbox.searchLabel":{},"uiFoundation.listbox.selectedCount":{
count:["number"]},"uiFoundation.listbox.selectedCountWithInvalidSelection":{count:["number"]},"uiFoundation.listbox.selectionRequired":{},"uiFoundation.listbox.\
selectVisible":{},"uiFoundation.listbox.singleValueRequired":{},"uiFoundation.mapView.couldNotDrawTheMapCheckTheListOfMarkersAndRegions":{},"uiFoundation.mapVie\
w.invalidCamera":{},"uiFoundation.mapView.invalidData":{},"uiFoundation.mapView.invalidMarker":{},"uiFoundation.mapView.invalidObjectIds":{},"uiFoundation.mapVi\
ew.invalidRegionPolygon":{},"uiFoundation.mapView.mapForLabel":{label:["string"]},"uiFoundation.mapView.mapForMap":{},"uiFoundation.mapView.markersAndRegions":{},
"uiFoundation.mapView.missingRegionPolygon":{},"uiFoundation.mapView.partOfTheMapCouldNotBeDisplayedCheckTheListOfMarkersAndRegions":{},"uiFoundation.mapView.pr\
eparingTheMap":{},"uiFoundation.mapView.regionsForLabel":{label:["string"]},"uiFoundation.mapView.zoomIn":{},"uiFoundation.mapView.zoomOut":{},"uiFoundation.map\
View.zoomValue":{zoom:["number"]},"uiFoundation.markdownEditor.edit":{},"uiFoundation.markdownEditor.markdownDisplay":{},"uiFoundation.markdownEditor.markdownFo\
rLabel":{label:["string"]},"uiFoundation.markdownEditor.preview":{},"uiFoundation.markdownEditor.splitView":{},"uiFoundation.maskedInput.checkForCharactersThatD\
oNotMatchTheInputFormat":{},"uiFoundation.maskedInput.checkTheInputFormatAndThePlaceholderCharacter":{},"uiFoundation.maskedInput.inputFormat":{},"uiFoundation.\
maskedInput.theInputIsIncomplete":{},"uiFoundation.masonry.checkTheColumnCountAndItemWidth":{},"uiFoundation.mediaPlayer.captions":{},"uiFoundation.mediaPlayer.\
couldNotPlayTheMediaCheckItsFormatAndAvailabilityThenTryAgain":{},"uiFoundation.mediaPlayer.couldNotSwitchToFullScreen":{},"uiFoundation.mediaPlayer.doubleSpeed":{},
"uiFoundation.mediaPlayer.fullScreen":{},"uiFoundation.mediaPlayer.halfSpeed":{},"uiFoundation.mediaPlayer.loading":{},"uiFoundation.mediaPlayer.noCaptions":{},
"uiFoundation.mediaPlayer.normalSpeed":{},"uiFoundation.mediaPlayer.oneAndHalfSpeed":{},"uiFoundation.mediaPlayer.pause":{},"uiFoundation.mediaPlayer.pausedOrSt\
opped":{},"uiFoundation.mediaPlayer.play":{},"uiFoundation.mediaPlayer.playbackPosition":{},"uiFoundation.mediaPlayer.playbackSpeed":{},"uiFoundation.mediaPlaye\
r.playing":{},"uiFoundation.mediaPlayer.reloadMedia":{},"uiFoundation.mediaPlayer.stop":{},"uiFoundation.mediaPlayer.stopped":{},"uiFoundation.mediaPlayer.trans\
cript":{},"uiFoundation.mediaPlayer.unableToLoadTheMediaCheckTheSourceAndFormatThenTryAgain":{},"uiFoundation.mediaPlayer.volume":{},"uiFoundation.megaMenu.clos\
e":{},"uiFoundation.megaMenu.openForLabel":{label:["string"]},"uiFoundation.menu.backToParentMenu":{},"uiFoundation.menu.targetForLabel":{label:["string"]},"uiF\
oundation.messageComposer.attachments":{},"uiFoundation.messageComposer.attachmentsToSend":{},"uiFoundation.messageComposer.couldNotConfirmWhetherTheMessageWasS\
entYourInputHasBeenKeptCheckTheResultInTheApp":{},"uiFoundation.messageComposer.enterAMessage":{},"uiFoundation.messageComposer.remove":{},"uiFoundation.message\
Composer.removeAttachmentForLabel":{label:["string"]},"uiFoundation.messageComposer.send":{},"uiFoundation.messageComposer.sending":{},"uiFoundation.messageComp\
oser.sizeUnavailable":{},"uiFoundation.messageList.attachmentsForLabel":{label:["string"]},"uiFoundation.messageList.attachmentSize":{count:["number"]},"uiFound\
ation.messageList.conversation":{},"uiFoundation.messageList.couldNotConfirmTheLoadResultTheCurrentConversationHasBeenKept":{},"uiFoundation.messageList.couldNo\
tLoadEarlierMessagesTryAgain":{},"uiFoundation.messageList.invalidAttachmentIds":{},"uiFoundation.messageList.invalidAttachmentSize":{},"uiFoundation.messageLis\
t.invalidData":{},"uiFoundation.messageList.invalidMessageIds":{},"uiFoundation.messageList.loadEarlierMessages":{},"uiFoundation.messageList.loading":{},"uiFou\
ndation.messageList.resendMessageForLabel":{label:["string"]},"uiFoundation.messageList.sendDraft":{},"uiFoundation.messageList.sendFailed":{},"uiFoundation.mes\
sageList.sendSending":{},"uiFoundation.messageList.sendSent":{},"uiFoundation.messageList.sendUnknown":{},"uiFoundation.messageList.sizeUnavailable":{},"uiFound\
ation.messageList.unknownSendState":{},"uiFoundation.meter.unavailable":{},"uiFoundation.meterGroup.availableForLabel":{label:["string"]},"uiFoundation.meterGro\
up.unavailableCount":{count:["number"]},"uiFoundation.multiSelect.clearSelection":{},"uiFoundation.multiSelect.deselectForLabel":{label:["string"]},"uiFoundatio\
n.multiSelect.noMatchingSuggestions":{},"uiFoundation.multiSelect.options":{},"uiFoundation.multiSelect.required":{},"uiFoundation.multiSelect.searchSuggestions\
ForLabel":{label:["string"]},"uiFoundation.multiSelect.selectAllShown":{},"uiFoundation.multiSelect.selectedCount":{count:["number"]},"uiFoundation.multiSelect.\
selectedCountWithLimit":{count:["number"],limit:["number"]},"uiFoundation.notificationCenter.allCategories":{},"uiFoundation.notificationCenter.allStatuses":{},
"uiFoundation.notificationCenter.categoryFilter":{},"uiFoundation.notificationCenter.delete":{},"uiFoundation.notificationCenter.deleteLabel":{title:["string"]},
"uiFoundation.notificationCenter.empty":{},"uiFoundation.notificationCenter.loading":{},"uiFoundation.notificationCenter.loadMore":{},"uiFoundation.notification\
Center.markRead":{},"uiFoundation.notificationCenter.markReadLabel":{title:["string"]},"uiFoundation.notificationCenter.markUnread":{},"uiFoundation.notificatio\
nCenter.markUnreadLabel":{title:["string"]},"uiFoundation.notificationCenter.read":{},"uiFoundation.notificationCenter.retry":{},"uiFoundation.notificationCente\
r.status":{visible:["number"],unread:["number"],loading:["string","null"]},"uiFoundation.notificationCenter.statusFilter":{},"uiFoundation.notificationCenter.un\
read":{},"uiFoundation.numberInput.checkTheNumberLocaleSettings":{},"uiFoundation.numberInput.checkTheNumberRangeSettings":{},"uiFoundation.numberInput.enterAPo\
sitiveStepSize":{},"uiFoundation.numberInput.enterAWholeNumberOfDecimalPlacesFrom0To100":{},"uiFoundation.numberInput.formattedNumber":{value:["string"]},"uiFou\
ndation.numberInput.formattedNumberWithUnit":{value:["string"],unit:["string"]},"uiFoundation.numericField.invalidIncrement":{step:["number"]},"uiFoundation.num\
ericField.invalidRangeOrder":{},"uiFoundation.numericField.numericValueRequired":{},"uiFoundation.numericField.rangeEndpointsRequired":{},"uiFoundation.numericF\
ield.valueOutsideRange":{min:["number"],max:["number"]},"uiFoundation.numericFieldControl.checkTheMinimumMaximumAndPositiveStepSize":{},"uiFoundation.numericFie\
ldControl.checkTheValue":{},"uiFoundation.numericFieldControl.useUniqueValuesWithinTheRangeForTickMarks":{},"uiFoundation.organizationChart.childOrganizationsHa\
veNotBeenLoadedPassTheLoadedHierarchyFromTheApp":{},"uiFoundation.organizationChart.collapseChildOrganizations":{},"uiFoundation.organizationChart.collapseLabel":{
label:["string"]},"uiFoundation.organizationChart.expandChildOrganizations":{},"uiFoundation.organizationChart.expandLabel":{label:["string"]},"uiFoundation.org\
anizationChart.suborganizationsForLabel":{label:["string"]},"uiFoundation.organizationChart.thereAreNoOrganizationItems":{},"uiFoundation.otpInput.alphanumericL\
ength":{count:["number"],total:["number"]},"uiFoundation.oTPInput.checkTheRequiredLengthAndCharacterType":{},"uiFoundation.oTPInput.enterALengthFrom1To64Charact\
ers":{},"uiFoundation.otpInput.numericLength":{count:["number"],total:["number"]},"uiFoundation.pageFrame.sidebarLabel":{},"uiFoundation.pagination.chooseAPage":{},
"uiFoundation.pagination.first":{},"uiFoundation.pagination.firstPage":{},"uiFoundation.pagination.itemsCount":{count:["number"]},"uiFoundation.pagination.items\
PerPage":{},"uiFoundation.pagination.last":{},"uiFoundation.pagination.lastPage":{},"uiFoundation.pagination.next":{},"uiFoundation.pagination.nextPage":{},"uiF\
oundation.pagination.noPages":{},"uiFoundation.pagination.pageInformationIsUnavailable":{},"uiFoundation.pagination.pageProgress":{page:["number"],total:["numbe\
r"]},"uiFoundation.pagination.previous":{},"uiFoundation.pagination.previousPage":{},"uiFoundation.panel.collapse":{},"uiFoundation.panel.expand":{},"uiFoundati\
on.passwordInput.hide":{},"uiFoundation.passwordInput.hidePassword":{},"uiFoundation.passwordInput.show":{},"uiFoundation.passwordInput.showPassword":{},"uiFoun\
dation.passwordInput.strengthMedium":{},"uiFoundation.passwordInput.strengthStrong":{},"uiFoundation.passwordInput.strengthWeak":{},"uiFoundation.passwordInput.\
unrated":{},"uiFoundation.pDFViewer.downloadPDF":{},"uiFoundation.pDFViewer.loadingPDF":{},"uiFoundation.pDFViewer.nextPage":{},"uiFoundation.pDFViewer.page":{},
"uiFoundation.pDFViewer.pageDisplayed":{},"uiFoundation.pdfViewer.pageInputRange":{pages:["number"]},"uiFoundation.pdfViewer.pagePreviewLabel":{label:["string"],
page:["number"]},"uiFoundation.pDFViewer.pageText":{},"uiFoundation.pDFViewer.pageViewForLabel":{label:["string"]},"uiFoundation.pDFViewer.pDFLoaded":{},"uiFoun\
dation.pDFViewer.previousPage":{},"uiFoundation.pDFViewer.reloadPDF":{},"uiFoundation.pDFViewer.renderingPage":{},"uiFoundation.pDFViewer.selectAPDF":{},"uiFoun\
dation.pDFViewer.thePDFDownloadHasStarted":{},"uiFoundation.pDFViewer.theTextOnThisPageIsUnavailableDownloadTheOriginalPDFToReviewIt":{},"uiFoundation.pDFViewer\
.unableToDisplayThisPageTryAnotherPageOrZoomLevel":{},"uiFoundation.pDFViewer.unableToDownloadThePDFTryAgain":{},"uiFoundation.pDFViewer.unableToLoadThePDFCheck\
TheSourceAndHowTheWorkerAndSupportingFilesAreServedThenTryAga":{},"uiFoundation.pDFViewer.zoom":{},"uiFoundation.popover.close":{},"uiFoundation.popover.working":{},
"uiFoundation.progressBar.description":{value:["number"],total:["number"],percent:["number"]},"uiFoundation.progressBar.indeterminate":{},"uiFoundation.qRCode.u\
nableToCreateAQRCodeWithThisContentAndSizeCheckTheContentOrSize":{},"uiFoundation.radioGroup.optional":{},"uiFoundation.radioGroup.required":{},"uiFoundation.ra\
ngeSlider.endValue":{},"uiFoundation.rangeSlider.required":{},"uiFoundation.rangeSlider.startValue":{},"uiFoundation.rangeSlider.tickMarks":{},"uiFoundation.rat\
ing.checkTheRating":{},"uiFoundation.rating.chooseARating":{},"uiFoundation.rating.clearRating":{},"uiFoundation.rating.required":{},"uiFoundation.rating.setThe\
RatingCountToAWholeNumberBetween1And20AndProvideALabelForClearingTheRating":{},"uiFoundation.rating.unrated":{},"uiFoundation.rating.valueOutOfTotal":{value:["n\
umber"],total:["number"]},"uiFoundation.readMore.collapse":{},"uiFoundation.readMore.showFullText":{},"uiFoundation.resultState.detailsLabel":{},"uiFoundation.r\
ichTextEditor.checkTheDocumentFormatOrURLTheOriginalContentHasBeenKept":{},"uiFoundation.richTextEditor.couldNotDisplayTheDocumentTheOriginalContentHasBeenKept":{},
"uiFoundation.richTextEditor.enterAnHTTPHTTPSOrMailtoURL":{},"uiFoundation.richTextEditor.enterAnHTTPOrHTTPSImageURLAndAlternativeText":{},"uiFoundation.richTex\
tEditor.formattingForLabel":{label:["string"]},"uiFoundation.richTextEditor.imageAlternativeText":{},"uiFoundation.richTextEditor.linkOrImageURL":{},"uiFoundati\
on.richTextEditor.preparingTheEditor":{},"uiFoundation.richTextEditor.selectTheTextToLink":{},"uiFoundation.richTextEditor.toolbarBold":{},"uiFoundation.richTex\
tEditor.toolbarCode":{},"uiFoundation.richTextEditor.toolbarHeading":{},"uiFoundation.richTextEditor.toolbarImage":{},"uiFoundation.richTextEditor.toolbarItalic":{},
"uiFoundation.richTextEditor.toolbarLink":{},"uiFoundation.richTextEditor.toolbarParagraph":{},"uiFoundation.richTextEditor.toolbarRedo":{},"uiFoundation.richTe\
xtEditor.toolbarUndo":{},"uiFoundation.scheduler.busy":{},"uiFoundation.scheduler.closeDraft":{},"uiFoundation.scheduler.confirmTime":{},"uiFoundation.scheduler\
.continuingEvent":{title:["string"]},"uiFoundation.scheduler.day":{},"uiFoundation.scheduler.destination":{title:["string"]},"uiFoundation.scheduler.destination\
Resources":{},"uiFoundation.scheduler.destinationZone":{},"uiFoundation.scheduler.disabled":{},"uiFoundation.scheduler.disabledDestination":{label:["string"]},"\
uiFoundation.scheduler.displayDate":{},"uiFoundation.scheduler.displaySummary":{zone:["string"],to:["string"],start:["string"],end:["string"],count:["number"],from:[
"string"]},"uiFoundation.scheduler.earlierTime":{},"uiFoundation.scheduler.editDestination":{},"uiFoundation.scheduler.editEvent":{title:["string"]},"uiFoundati\
on.scheduler.empty":{},"uiFoundation.scheduler.endPreview":{},"uiFoundation.scheduler.endRepeatedTime":{},"uiFoundation.scheduler.eventCount":{count:["number"]},
"uiFoundation.scheduler.eventLocked":{},"uiFoundation.scheduler.hideUnassigned":{},"uiFoundation.scheduler.incomplete":{},"uiFoundation.scheduler.invalidEventOr\
der":{},"uiFoundation.scheduler.invalidEventResources":{},"uiFoundation.scheduler.invalidEventTimestamp":{},"uiFoundation.scheduler.invalidLocaleOrZone":{},"uiF\
oundation.scheduler.invalidMoveDisambiguation":{},"uiFoundation.scheduler.invalidMoveResources":{},"uiFoundation.scheduler.invalidMoveTimestamps":{},"uiFoundati\
on.scheduler.invalidMoveZone":{},"uiFoundation.scheduler.invalidTimeBand":{},"uiFoundation.scheduler.invalidViewSettings":{},"uiFoundation.scheduler.jumpToDate":{},
"uiFoundation.scheduler.laterTime":{},"uiFoundation.scheduler.list":{},"uiFoundation.scheduler.localeAndZoneRequired":{},"uiFoundation.scheduler.localEnd":{},"u\
iFoundation.scheduler.localStart":{},"uiFoundation.scheduler.month":{},"uiFoundation.scheduler.moveForm":{title:["string"]},"uiFoundation.scheduler.moveInstruct\
ions":{},"uiFoundation.scheduler.moveValidationHelp":{},"uiFoundation.scheduler.moveZoneRequired":{},"uiFoundation.scheduler.multiDayEvent":{start:["string"],end:[
"string"]},"uiFoundation.scheduler.nextPeriod":{},"uiFoundation.scheduler.noEvents":{},"uiFoundation.scheduler.offsetTransition":{},"uiFoundation.scheduler.prev\
iousPeriod":{},"uiFoundation.scheduler.readonly":{},"uiFoundation.scheduler.repeatedTimeHelp":{},"uiFoundation.scheduler.requestMove":{},"uiFoundation.scheduler\
.resetDraft":{},"uiFoundation.scheduler.showAllResources":{},"uiFoundation.scheduler.showUnassigned":{},"uiFoundation.scheduler.startPreview":{},"uiFoundation.s\
cheduler.startRepeatedTime":{},"uiFoundation.scheduler.unassigned":{},"uiFoundation.scheduler.unknownResource":{id:["string"]},"uiFoundation.scheduler.view":{},
"uiFoundation.scheduler.viewLabel":{label:["string"]},"uiFoundation.scheduler.visibleResources":{},"uiFoundation.scheduler.week":{},"uiFoundation.schedulerContr\
oller.checkingTheMoveResult":{},"uiFoundation.schedulerController.checkTheIncompleteLocalDateAndTime":{},"uiFoundation.schedulerController.theAppReportedThatThe\
MoveIsComplete":{},"uiFoundation.schedulerController.theAppReportedThatTheMoveIsCompleteCheckTheLatestSchedule":{},"uiFoundation.schedulerController.theEventCha\
ngedElsewhereYourInputHasBeenKeptRestoreTheCurrentEventDetailsOrReviewYourC":{},"uiFoundation.schedulerController.theMoveFormWasReset":{},"uiFoundation.schedule\
rController.theMoveRequestExpiredYourInputIsStillAvailable":{},"uiFoundation.schedulerController.thisMoveIsUnavailableYourInputIsStillAvailable":{},"uiFoundatio\
n.schedulerController.unableToMoveYourInputIsStillAvailable":{},"uiFoundation.schedulerController.unableToVerifyWhetherTheMoveIsAllowedYourInputIsStillAvailable":{},
"uiFoundation.searchInput.clear":{},"uiFoundation.searchInput.clearSearchText":{},"uiFoundation.searchInput.loadingSuggestions":{},"uiFoundation.searchInput.sea\
rch":{},"uiFoundation.searchPanel.clearSearch":{},"uiFoundation.searchPanel.nameForSavedFilters":{},"uiFoundation.searchPanel.saveCriteria":{},"uiFoundation.sea\
rchPanel.savedFilters":{},"uiFoundation.searchPanel.searchAllColumns":{},"uiFoundation.searchPanel.searchCriteria":{},"uiFoundation.searchPanel.selectAnOption":{},
"uiFoundation.segmentedControl.requiredLegend":{label:["string"]},"uiFoundation.select.noSelection":{},"uiFoundation.sideNav.collapse":{},"uiFoundation.sideNav.\
collapseDestination":{},"uiFoundation.sideNav.expand":{},"uiFoundation.sideNav.expandDestination":{},"uiFoundation.sideNav.openForLabel":{label:["string"]},"uiF\
oundation.slider.tickMarks":{},"uiFoundation.snackbar.dismiss":{},"uiFoundation.snackbar.dismissLabel":{message:["string"]},"uiFoundation.sortableList.chooseNew\
PositionForLabel":{label:["string"]},"uiFoundation.sortableList.choosePositionForItem":{label:["string"]},"uiFoundation.sortableList.move":{},"uiFoundation.sort\
ableList.moveBack":{},"uiFoundation.sortableList.moveBackwardLabel":{label:["string"]},"uiFoundation.sortableList.moveCanceled":{},"uiFoundation.sortableList.mo\
veCanceledAfterLeavingTheViewport":{},"uiFoundation.sortableList.moveCanceledLiftYourFingerToFinish":{},"uiFoundation.sortableList.moveDownForSortableList":{},"\
uiFoundation.sortableList.moveDownLabel":{label:["string"]},"uiFoundation.sortableList.movedToPosition":{label:["string"],position:["number"]},"uiFoundation.sor\
tableList.moveEarlierLabel":{label:["string"]},"uiFoundation.sortableList.moveUpForSortableList":{},"uiFoundation.sortableList.moveUpLabel":{label:["string"]},"\
uiFoundation.sortableList.movingPressEscapeToCancelOrLiftYourFingerToFinish":{},"uiFoundation.sortableList.previous":{},"uiFoundation.sortableList.proposedItemP\
osition":{label:["string"],position:["number"]},"uiFoundation.sortableList.provideAnIDAndDescriptionForTheReorderableList":{},"uiFoundation.sortableList.theList\
ChangedSoTheMoveWasCanceled":{},"uiFoundation.sortableList.theListChangedSoTheMoveWasCanceledForSortableList":{},"uiFoundation.sortableList.theListChangedSoTheM\
oveWasCanceledLiftYourFingerToFinish":{},"uiFoundation.sortableList.thePositionStayedTheSame":{},"uiFoundation.sortableList.thereAreNoItemsToMove":{},"uiFoundat\
ion.sortableList.useTheArrowKeysToAdjustTheProposedPositionEnterToConfirmAndEscapeToCancel":{},"uiFoundation.sortableList.useTheMoveButtonsToChangePositionActiv\
ateTheHandleToChooseAPreviewPositionWithTheKeyboa":{},"uiFoundation.sparkline.compactTrendChart":{},"uiFoundation.sparkline.comparisonUnavailable":{},"uiFoundat\
ion.sparkline.delta":{delta:["string"]},"uiFoundation.sparkline.legend":{},"uiFoundation.sparkline.missingCount":{count:["number"]},"uiFoundation.specialistEdit\
orControl.edit":{},"uiFoundation.splitButton.menuLabel":{},"uiFoundation.splitter.collapse":{},"uiFoundation.splitter.collapsed":{},"uiFoundation.splitter.expan\
dForLabel":{label:["string"]},"uiFoundation.splitter.expandForSplitter":{},"uiFoundation.splitter.shrinkForLabel":{label:["string"]},"uiFoundation.spreadsheet.a\
nExternalUpdateConflictsWithYourEditsReviewTheChangesBeforeConfirming":{},"uiFoundation.spreadsheet.blank":{},"uiFoundation.spreadsheet.calculated":{},"uiFounda\
tion.spreadsheet.calculatingFormulas":{},"uiFoundation.spreadsheet.calculationFailed":{},"uiFoundation.spreadsheet.calculationPreparationTimedOut":{},"uiFoundat\
ion.spreadsheet.calculationStartFailed":{},"uiFoundation.spreadsheet.calculationTimedOut":{},"uiFoundation.spreadsheet.calculationUnconfirmed":{},"uiFoundation.\
spreadsheet.cellForLabel":{label:["string"]},"uiFoundation.spreadsheet.cellLimit":{},"uiFoundation.spreadsheet.checkTheNumberOfPinnedRowsAndColumns":{},"uiFound\
ation.spreadsheet.csvSizeLimit":{},"uiFoundation.spreadsheet.cSVToImport":{},"uiFoundation.spreadsheet.csvUnclosedQuote":{},"uiFoundation.spreadsheet.csvUnexpec\
tedText":{},"uiFoundation.spreadsheet.exportCSV":{},"uiFoundation.spreadsheet.exportJSONWithFormulas":{},"uiFoundation.spreadsheet.importCSV":{},"uiFoundation.s\
preadsheet.invalidCalculationTimeout":{},"uiFoundation.spreadsheet.invalidCell":{},"uiFoundation.spreadsheet.retryFormulaCalculation":{},"uiFoundation.spreadshe\
et.reviewTheExternalChangesYourInputIsStillAvailable":{},"uiFoundation.spreadsheet.row":{},"uiFoundation.spreadsheet.rowLimit":{},"uiFoundation.spreadsheet.sele\
ctionSummary":{address:["string"],value:["string"]},"uiFoundation.spreadsheet.selectionWithDraft":{address:["string"],value:["string"],draft:["string"]},"uiFoun\
dation.spreadsheet.spreadsheet":{},"uiFoundation.spreadsheet.unableToImportTheCSVFile":{},"uiFoundation.spreadsheet.unevenRows":{},"uiFoundation.spreadsheet.use\
TheArrowKeysToSelectCellsPressEnterOrF2ToEditEnterToRequestTheChangeAndEscapeTo":{},"uiFoundation.statistic.change":{},"uiFoundation.statistic.comparisonUnavail\
able":{},"uiFoundation.statistic.unavailable":{},"uiFoundation.table.booleanFalse":{},"uiFoundation.table.booleanTrue":{},"uiFoundation.table.columnRequired":{},
"uiFoundation.table.invalidColumns":{},"uiFoundation.table.invalidColumnWidthBounds":{},"uiFoundation.table.invalidPageSettings":{},"uiFoundation.table.invalidR\
owKeys":{},"uiFoundation.table.invalidSavedWidths":{},"uiFoundation.tableContainer.checkTheTableRegionDescriptionViewportSizeAndScrollPosition":{},"uiFoundation\
.tableControls.moveColumnEarlierLabel":{column:["string"]},"uiFoundation.tableControls.moveColumnLaterLabel":{column:["string"]},"uiFoundation.tableControls.mov\
eEarlier":{},"uiFoundation.tableControls.moveLater":{},"uiFoundation.tableEdit.booleanRequired":{},"uiFoundation.tableEdit.draftValidationFailed":{},"uiFoundati\
on.tableEdit.invalidEditableColumns":{},"uiFoundation.tableEdit.invalidEditBounds":{},"uiFoundation.tableEdit.missingOriginalValue":{},"uiFoundation.tableEdit.n\
umberRequired":{},"uiFoundation.tableEdit.optionRequired":{},"uiFoundation.tableEdit.outOfRange":{},"uiFoundation.tableEdit.rowKeyImmutable":{},"uiFoundation.ta\
bleEdit.unreadableDraft":{},"uiFoundation.tableEdit.validDateRequired":{},"uiFoundation.tableEdit.valueRequired":{},"uiFoundation.tableEditors.cancel":{},"uiFou\
ndation.tableEditors.checkingWhetherTheChangesWereSavedYourInputHasBeenKept":{},"uiFoundation.tableEditors.dateEntered":{},"uiFoundation.tableEditors.no":{},"ui\
Foundation.tableEditors.noInput":{},"uiFoundation.tableEditors.required":{},"uiFoundation.tableEditors.save":{},"uiFoundation.tableEditors.yes":{},"uiFoundation\
.tableEditorSession.checkTheEditorIDDescriptionAndColumnSettings":{},"uiFoundation.tableEditorSession.edit":{},"uiFoundation.tableEditorSession.theOriginalValue\
OrEditedColumnChangedReviewYourInputBeforeSaving":{},"uiFoundation.tableEditorSession.thereAreNoEditableColumns":{},"uiFoundation.tableEditorSession.unavailable":{},
"uiFoundation.tableHeader.invalidGroupHierarchy":{},"uiFoundation.tableHeader.invalidGroups":{},"uiFoundation.tableHeader.unknownOrDuplicateColumn":{},"uiFounda\
tion.tableOperator.after":{},"uiFoundation.tableOperator.atLeast":{},"uiFoundation.tableOperator.atMost":{},"uiFoundation.tableOperator.before":{},"uiFoundation\
.tableOperator.contains":{},"uiFoundation.tableOperator.equal":{},"uiFoundation.tableOperator.missing":{},"uiFoundation.tableOperator.startsWith":{},"uiFoundati\
on.tableOutput.csvFilenameRequired":{},"uiFoundation.tableOutput.printFrameClosed":{},"uiFoundation.tableOutput.printFrameTitle":{title:["string"]},"uiFoundatio\
n.tableOutput.printFrameUnavailable":{},"uiFoundation.tableOutput.printTitleRequired":{},"uiFoundation.tablePaste.invalidCell":{row:["number"],column:["string"],
message:["string"]},"uiFoundation.tablePaste.rangeOutsideTable":{},"uiFoundation.tablePaste.readonlyCell":{row:["number"],column:["string"]},"uiFoundation.table\
Toolbar.allReceivedRows":{},"uiFoundation.tableToolbar.bulkActionCount":{label:["string"],count:["number"]},"uiFoundation.tableToolbar.clearSearch":{},"uiFounda\
tion.tableToolbar.copyTable":{},"uiFoundation.tableToolbar.exportCSV":{},"uiFoundation.tableToolbar.exportScope":{},"uiFoundation.tableToolbar.loadedSearchResul\
ts":{},"uiFoundation.tableToolbar.loadedSelectedRows":{},"uiFoundation.tableToolbar.pageShown":{},"uiFoundation.tableToolbar.printTable":{},"uiFoundation.tableT\
oolbar.searchAllColumns":{},"uiFoundation.tableToolbar.tableActions":{},"uiFoundation.tabs.closeSelectedTab":{},"uiFoundation.tabs.moveSelectedTabEarlier":{},"u\
iFoundation.tabs.moveSelectedTabLater":{},"uiFoundation.tabs.selectedTabActionsLabel":{label:["string"]},"uiFoundation.tag.removeForLabel":{label:["string"]},"u\
iFoundation.tag.working":{},"uiFoundation.tagInput.add":{},"uiFoundation.tagInput.addTheCurrentItemOrClearTheField":{},"uiFoundation.tagInput.chooseAnItemFromTh\
eSuggestions":{},"uiFoundation.tagInput.enterAWholeNumberOfZeroOrGreaterForTheMaximumCount":{},"uiFoundation.tagInput.enteredCount":{count:["number"]},"uiFounda\
tion.tagInput.enteredCountWithLimit":{count:["number"],limit:["number"]},"uiFoundation.tagInput.enteredValuesForLabel":{label:["string"]},"uiFoundation.tagInput\
.removeForStructuredInput":{},"uiFoundation.tagInput.removeValue":{value:["string"],position:["number"]},"uiFoundation.tagInput.reviewTheDuplicateItems":{},"uiF\
oundation.tagInput.reviewTheItemsThatAreMissingFromTheSuggestions":{},"uiFoundation.tagInput.theMaximumNumberOfItemsHasBeenReached":{},"uiFoundation.tagInput.th\
isItemHasAlreadyBeenAdded":{},"uiFoundation.tagInput.tooManyItemsRemoveSomeToContinue":{},"uiFoundation.textarea.characterCount":{count:["number"]},"uiFoundatio\
n.textarea.characterCountWithLimit":{count:["number"],limit:["number"]},"uiFoundation.textInput.characterCount":{count:["number"]},"uiFoundation.textInput.chara\
cterCountWithLimit":{count:["number"],limit:["number"]},"uiFoundation.textInput.clearForLabel":{label:["string"]},"uiFoundation.textInput.clearForTextInput":{},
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
eAreNoAvailableSteps":{},"uiFoundation.yearPicker.formattedYear":{year:["number"]}};var Vn=require("./i18n.cjs");function ya(f){function i(r,c,d){return r instanceof ne.TmplAstElement&&r.name===c&&!r.inputs.length&&!r.outputs.length&&!r.references.
length&&r.attributes.length===Object.keys(d).length&&Object.entries(d).every(([m,a])=>r.attributes.some(g=>g.name===m&&g.value===a))}if(!i(f,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||f.children.length!==
1)return!1;let u=f.children[0];return i(u,":svg:path",{d:"m6 9 6 6 6-6"})&&!u.children.length}var Kt=new Set(["node_modules",".git",".agents","dist","build","co\
verage","artifacts"]),Fa=new Set([".ts",".html",".css",".scss"]),Ae=Symbol("unknown"),Z=(f,i)=>i===f||!W.default.relative(f,i).startsWith(".."+W.default.sep)&&W.default.
relative(f,i)!==".."&&!W.default.isAbsolute(W.default.relative(f,i)),Ut=(f,i)=>W.default.relative(f,i).split(W.default.sep).join("/");function ze(f,i,u,r,c,d){let m=f.
text.slice(0,Math.max(0,f.offset)),a=m.split(`
`).length,g=m.length-m.lastIndexOf(`
`);return{file:f.file,line:a,column:g,rule:i,severity:u,message:r,suggestion:c,source:d??f.text.slice(f.offset).split(`
`)[0]??""}}var Tt=new WeakSet,Uo=new WeakMap,pi=new WeakMap;function zo(f){if(!f.dynamic&&f.values.length===1)return f.values[0];let i=f.dynamic?[...f.values,Ae]:
f.values;return i.length?(Tt.add(i),Uo.set(i,f),i):Ae}function zt(f){return f===Ae?{values:[],dynamic:!0}:Array.isArray(f)&&Tt.has(f)?Uo.get(f)??{values:Ve(f).filter(
i=>i!==Ae),dynamic:f.includes(Ae)}:{values:[f],dynamic:!1}}function at(f){return f===Ae?!0:Array.isArray(f)&&Tt.has(f)?f.some(at):!!f}var Ye=f=>({values:f.flatMap(
i=>i.values),dynamic:f.some(i=>i.dynamic),fragments:f.some(i=>i.fragments),completeValues:f.flatMap(et)});function Ve(f){return f.flatMap(i=>Array.isArray(i)&&Tt.
has(i)?Ve(i):[i])}function et(f){return Ve(f.fragments?f.completeValues??[]:f.values)}function Dn(f,i,u){let r=Ve(f.values).filter(g=>g!==Ae),c=g=>u==="&&"?!!g:
u==="||"?!g:g==null,d=r.filter(g=>!c(g)),m=f.dynamic||r.some(c),a=Ye([{...f,values:d,completeValues:et(f).filter(g=>!c(g))},...m?[i()]:[]]);return{...a,dynamic:f.
dynamic||a.dynamic}}function fi(f,i,u){let r=Ve(f.values).filter(d=>d!==Ae);return Ye([...f.dynamic||r.some(d=>!!d)?[i()]:[],...f.dynamic||r.some(d=>!d)?[u()]:[]])}
function st(f){return f==null||["string","number","boolean"].includes(typeof f)}function mi(f,i){let u=[],r=!1;for(let m of Ve(f.values))for(let a of Ve(i.values)){
if(!st(m)||!st(a)){r=!0;continue}let g=typeof m=="string"||typeof a=="string"?String(m)+String(a):Number(m)+Number(a);typeof g=="number"&&!Number.isFinite(g)?r=
!0:u.push(g)}let c=f.dynamic||i.dynamic||r||!u.length||u.length>128,d=[];for(let m of et(f))for(let a of et(i))if(st(m)&&st(a)){let g=typeof m=="string"||typeof a==
"string"?String(m)+String(a):Number(m)+Number(a);(typeof g!="number"||Number.isFinite(g))&&d.push(g)}return c&&u.push(...f.values,...i.values),{values:u.slice(0,
128),dynamic:c,fragments:c,completeValues:d.slice(0,128)}}function Oo(f){return e.default.isBinaryExpression(f)&&f.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&
f.operatorToken.kind<=e.default.SyntaxKind.LastAssignment}function ba(f){return(e.default.isPrefixUnaryExpression(f)||e.default.isPostfixUnaryExpression(f))&&(f.
operator===e.default.SyntaxKind.PlusPlusToken||f.operator===e.default.SyntaxKind.MinusMinusToken)}function pe(f){if(f&&(e.default.isIdentifier(f)||e.default.isStringLiteralLike(
f)||e.default.isNumericLiteral(f)))return f.text}function Qe(f,i,u=new Set){if(u.has(f))return;if(u=new Set(u).add(f),e.default.isStringLiteralLike(f)||e.default.
isNumericLiteral(f))return f.text;if(e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f)||e.default.isNonNullExpression(f)||e.default.isSatisfiesExpression(
f))return Qe(f.expression,i,u);if(e.default.isBinaryExpression(f)&&f.operatorToken.kind===e.default.SyntaxKind.PlusToken){let d=Qe(f.left,i,u),m=Qe(f.right,i,u);
return d!==void 0&&m!==void 0?d+m:void 0}let r=i?.getSymbolAtLocation(f);r&&r.flags&e.default.SymbolFlags.Alias&&(r=i?.getAliasedSymbol(r));let c=r?.valueDeclaration;
return c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer?Qe(c.initializer,
i,u):void 0}function he(f,i){if(e.default.isPropertyAccessExpression(f))return{receiver:f.expression,name:f.name.text};if(e.default.isElementAccessExpression(f))
return{receiver:f.expression,name:f.argumentExpression?Qe(f.argumentExpression,i):void 0}}function Et(f){return e.default.canHaveDecorators(f)?e.default.getDecorators(
f)??[]:[]}function $o(f,i){for(let u of i.statements){if(!e.default.isImportDeclaration(u)||!e.default.isStringLiteral(u.moduleSpecifier))continue;let r=u.importClause?.
namedBindings;if(r&&e.default.isNamedImports(r)&&e.default.isIdentifier(f)){let c=r.elements.find(d=>d.name.text===f.text);if(c)return{module:u.moduleSpecifier.
text,export:c.propertyName?.text??c.name.text}}if(r&&e.default.isNamespaceImport(r)&&e.default.isPropertyAccessExpression(f)&&e.default.isIdentifier(f.expression)&&
r.name.text===f.expression.text)return{module:u.moduleSpecifier.text,export:f.name.text}}}function $e(f,i,u){let r=$o(f,i),c=r?.module==="@angular/core"?r.export:
void 0;if(c&&u){let d=e.default.isPropertyAccessExpression(f)?f.expression:f;u.getSymbolAtLocation(d)?.declarations?.some(a=>e.default.isImportSpecifier(a)||e.default.
isNamespaceImport(a)||e.default.isImportClause(a))||(c=void 0)}if(!c&&u){let d=u.getSymbolAtLocation(e.default.isPropertyAccessExpression(f)?f.name:f),m=new Set;
for(;d&&!m.has(d)&&m.size<32;){if(m.add(d),d.declarations?.some(a=>a.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){c=
d.name;break}for(let a of d.declarations??[]){let g=e.default.isImportSpecifier(a)?a.parent.parent.parent:e.default.isExportSpecifier(a)?a.parent.parent:void 0;
g&&(e.default.isImportDeclaration(g)||e.default.isExportDeclaration(g))&&g.moduleSpecifier&&e.default.isStringLiteral(g.moduleSpecifier)&&g.moduleSpecifier.text===
"@angular/core"&&(e.default.isImportSpecifier(a)||e.default.isExportSpecifier(a))&&(c=a.propertyName?.text??a.name.text)}if(c||!(d.flags&e.default.SymbolFlags.Alias))
break;d=u.getImmediateAliasedSymbol(d)}}return c}function qo(f,i,u){let r=$e(f,i,u);if(r==="Component")return"component";if(r==="Directive")return"directive"}var jo=new WeakMap,
Bo=new Map([[ne.ASTWithSource,"ASTWithSource"],[ne.LiteralPrimitive,"LiteralPrimitive"],[ne.LiteralArray,"LiteralArray"],[ne.LiteralMap,"LiteralMap"],[ne.Conditional,
"Conditional"],[ne.Binary,"Binary"],[ne.PropertyRead,"PropertyRead"],[ne.Call,"Call"],[ne.Interpolation,"Interpolation"],[ne.PrefixNot,"PrefixNot"]]);function $t(f){
let i=jo.get(f);if(i)return i;i=[];function u(r){e.default.isClassDeclaration(r)&&i.push(r),e.default.forEachChild(r,u)}return u(f),jo.set(f,i),i}function pt(f,i){
for(let u of Et(f)){if(!e.default.isCallExpression(u.expression))continue;let r=qo(u.expression.expression,f.getSourceFile(),i);if(r&&u.expression.arguments[0])
return{kind:r,expression:u.expression.arguments[0]}}}var In=class f{constructor(i,u=[],r=new Map,c=new Map,d=[],m=new Map){this.checker=i;this.libraries=u;this.
bindings=r;this.ranges=c;this.sources=d;this.builtinIntegrity=m}checker;libraries;bindings;ranges;sources;builtinIntegrity;referenceCache=new WeakMap;referenceState={
indexed:new Set,bySymbol:new Map};computedOwnerEscapeCache=new WeakMap;ownerExposure={indexed:!1,owners:new Set};methodReplacementState={indexed:!1,writes:[],byMethod:new WeakMap};symbol(i){
return e.default.isIdentifier(i)&&e.default.isShorthandPropertyAssignment(i.parent)&&i.parent.name===i?this.checker?.getShorthandAssignmentValueSymbol(i.parent):
this.checker?.getSymbolAtLocation(e.default.isPropertyAccessExpression(i)?i.name:i)}computedValue(i,u=new Set){if(!i||!e.default.isCallExpression(i)||$e(i.expression,
i.getSourceFile(),this.checker)!=="computed")return{values:[],dynamic:!0};let r=i.arguments[0];return!r||!e.default.isArrowFunction(r)||r.parameters.length?{values:[],
dynamic:!0}:e.default.isBlock(r.body)?this.blockValue(r.body,u):this.evaluate(r.body,u)}fork(){let i=new f(this.checker,this.libraries,new Map(this.bindings),new Map(
[...this.ranges].map(([u,r])=>[u,{...r}])),this.sources,this.builtinIntegrity);return i.referenceCache=this.referenceCache,i.referenceState=this.referenceState,
i.computedOwnerEscapeCache=this.computedOwnerEscapeCache,i.ownerExposure=this.ownerExposure,i.methodReplacementState=this.methodReplacementState,i}unwrapped(i){
for(;e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(i)||e.default.isSatisfiesExpression(
i);)i=i.expression;return i}standard(i,u){let r=this.symbol(i);return r?.name===u&&!!r.declarations?.some(c=>this.libraries.some(d=>Z(d,c.getSourceFile().fileName)))}ownInstanceFieldWrite(i){
if(!e.default.isPropertyAccessExpression(i)||i.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;let u=i;for(;u.parent&&!e.default.isClassDeclaration(
u.parent);)if(u=u.parent,e.default.isFunctionExpression(u)||e.default.isFunctionDeclaration(u))return!1;let r=u.parent;return!!r&&e.default.isClassDeclaration(r)&&
!r.heritageClauses?.length&&r.members.some(c=>e.default.isPropertyDeclaration(c)&&pe(c.name)===i.name.text)}unknownIntrinsicMember(i,u){if(!e.default.isElementAccessExpression(
i)||Qe(i.argumentExpression,this.checker)!==void 0)return!1;let r=this.unwrapped(i.expression),c=8;for(;e.default.isIdentifier(r)&&c-- >0;){let g=this.symbol(r)?.
valueDeclaration;if(!g||!e.default.isVariableDeclaration(g)||!g.initializer)break;r=this.unwrapped(g.initializer)}let d=this.checker?.getTypeAtLocation(r);if(u===
"Array"?e.default.isArrayLiteralExpression(r)||!!d&&!!this.checker?.isArrayType(d):e.default.isRegularExpressionLiteral(r)||d?.getSymbol()?.name==="RegExp")return!0;
let a=i;for(;(e.default.isParenthesizedExpression(a.parent)||e.default.isAsExpression(a.parent)||e.default.isNonNullExpression(a.parent))&&a.parent.expression===
a;)a=a.parent;return!!d&&!!(d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&e.default.isCallExpression(a.parent)&&a.parent.arguments.includes(a)&&
!!he(a.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(he(a.parent.expression,this.checker).name??"")}builtinIntact(i){
let u=this.builtinIntegrity.get(i);if(u!==void 0)return u;let r=!0,c=d=>{if(!r||e.default.isTypeNode(d))return;e.default.isIdentifier(d)&&["Function","eval"].includes(
d.text)&&this.standard(d,d.text)&&(r=!1);let m=he(d,this.checker);if(m?.name&&["constructor","eval","Function"].includes(m.name)&&(r=!1),e.default.isCallExpression(
d)){let a=he(d.expression,this.checker);if(a?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(a.name)&&d.arguments[0]){let g=d.arguments[0],
E=8;for(;e.default.isIdentifier(g)&&E-- >0;){let F=this.symbol(g)?.valueDeclaration;if(!F||!e.default.isVariableDeclaration(F)||!F.initializer)break;g=this.unwrapped(
F.initializer)}this.unknownIntrinsicMember(g,i==="Array"?"Array":"RegExp")&&(r=!1)}}if(i==="Array"){let a=he(d,this.checker),g=a?.name;if(g&&["includes","map","\
filter","some","every","find"].includes(g)&&this.written(this.accessUse(d))&&!this.ownInstanceFieldWrite(d)&&(r=!1),this.unknownIntrinsicMember(d,"Array")&&(r=!1),
g&&["constructor","__proto__","prototype"].includes(g)&&!(g==="prototype"&&a&&this.standard(a.receiver,"Object"))&&(r=!1),a&&this.standard(a.receiver,"Object")&&
(g===void 0||["getPrototypeOf","setPrototypeOf"].includes(g))&&(r=!1),g&&["getPrototypeOf","setPrototypeOf"].includes(g)&&(r=!1),e.default.isIdentifier(d)&&d.text===
"Object"&&this.standard(d,"Object")&&this.accessUse(d)===d&&(r=!1),e.default.isBindingElement(d)){let E=d.propertyName?e.default.isComputedPropertyName(d.propertyName)?
Qe(d.propertyName.expression,this.checker):pe(d.propertyName):pe(d.name);(E===void 0?d.propertyName&&e.default.isComputedPropertyName(d.propertyName):["construc\
tor","prototype","__proto__"].includes(E))&&(r=!1)}if(e.default.isIdentifier(d)&&d.text==="Reflect"&&this.standard(d,"Reflect")&&(r=!1),e.default.isCallExpression(
d)){let E=he(d.expression,this.checker);if(E?.name==="defineProperty"&&this.standard(E.receiver,"Object")&&d.arguments[1]){let F=Qe(d.arguments[1],this.checker);
(F===void 0||["includes","map","filter","some","every","find"].includes(F))&&(r=!1)}}}if(e.default.isIdentifier(d)&&d.text===i&&this.standard(d,i)){let a=this.accessUse(
d),g=!!this.checker&&!!(this.checker.getTypeAtLocation(a).flags&(e.default.TypeFlags.NumberLike|e.default.TypeFlags.StringLike|e.default.TypeFlags.BooleanLike)),
E=e.default.isCallExpression(a.parent)&&a.parent.expression===a||e.default.isNewExpression(a.parent)&&a.parent.expression===a,F=e.default.isPropertyAccessExpression(
a)&&a.expression===d&&!!this.checker?.getTypeAtLocation(a).getCallSignatures().length,b=a.parent,N=i==="Number"&&a===d&&e.default.isCallExpression(b)&&b.arguments.
includes(a)&&e.default.isPropertyAccessExpression(b.expression)&&["map","filter","some","every","find"].includes(b.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(b.expression.expression))&&!!this.symbol(b.expression)?.declarations?.some(j=>this.libraries.some(X=>Z(X,j.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(a)||!g&&!E&&!F&&!N)&&(r=!1)}e.default.forEachChild(d,c)};for(let d of this.sources)c(d);return this.builtinIntegrity.
set(i,r),r}nativeIntact(i){return this.builtinIntact(i)}hasOwnCall(i){return e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(i.expression)&&
i.expression.name.text==="hasOwn"&&this.standard(i.expression.expression,"Object")&&this.builtinIntact("Object")&&i.arguments.length===2}refine(i,u,r){if(i=this.
unwrapped(i),e.default.isPrefixUnaryExpression(i)&&i.operator===e.default.SyntaxKind.ExclamationToken){this.refine(i.operand,!u,r);return}if(e.default.isBinaryExpression(
i)&&(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken&&!u||i.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken&&u)){this.refine(i.left,u,
r),this.refine(i.right,u,r);return}if(e.default.isBinaryExpression(i)&&e.default.isTypeOfExpression(this.unwrapped(i.left))&&e.default.isStringLiteralLike(i.right)&&
i.right.text==="string"&&([e.default.SyntaxKind.EqualsEqualsEqualsToken,e.default.SyntaxKind.EqualsEqualsToken].includes(i.operatorToken.kind)&&u||[e.default.SyntaxKind.
ExclamationEqualsEqualsToken,e.default.SyntaxKind.ExclamationEqualsToken].includes(i.operatorToken.kind)&&!u)){let F=this.unwrapped(this.unwrapped(i.left).expression),
b=e.default.isIdentifier(F)?this.symbol(F)?.valueDeclaration:void 0;b&&(e.default.isParameter(b)||e.default.isVariableDeclaration(b))&&!this.references(b).some(
N=>this.written(this.accessUse(N)))&&this.ranges.set(b,{...this.ranges.get(b),string:!0})}let c,d,m,a=!1;if(u&&e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.name.text==="isSafeInteger"&&this.standard(i.expression.expression,"Number")&&this.builtinIntact("Number")&&i.arguments.length===1&&
(c=i.arguments[0],a=!0),e.default.isBinaryExpression(i)){let F=i.operatorToken.kind,b=this.evaluate(i.right,r);if(!b.dynamic&&b.values.length===1&&typeof b.values[0]==
"number"){let N=b.values[0];c=i.left,u||(F={[e.default.SyntaxKind.LessThanToken]:e.default.SyntaxKind.GreaterThanEqualsToken,[e.default.SyntaxKind.LessThanEqualsToken]:e.default.
SyntaxKind.GreaterThanToken,[e.default.SyntaxKind.GreaterThanToken]:e.default.SyntaxKind.LessThanEqualsToken,[e.default.SyntaxKind.GreaterThanEqualsToken]:e.default.
SyntaxKind.LessThanToken}[F]??e.default.SyntaxKind.Unknown),F===e.default.SyntaxKind.LessThanToken?m=Math.ceil(N)-1:F===e.default.SyntaxKind.LessThanEqualsToken?
m=Math.floor(N):F===e.default.SyntaxKind.GreaterThanToken?d=Math.floor(N)+1:F===e.default.SyntaxKind.GreaterThanEqualsToken?d=Math.ceil(N):c=void 0}}if(c){let F=this.
unwrapped(c),b=e.default.isIdentifier(F)?this.symbol(F)?.valueDeclaration:void 0;if(b&&(e.default.isParameter(b)||e.default.isVariableDeclaration(b))&&!this.references(
b).some(N=>this.written(this.accessUse(N)))){let N={...this.ranges.get(b)};if(a&&(N.integer=!0),d!==void 0&&(N.min=Math.max(N.min??-1/0,d)),m!==void 0&&(N.max=Math.
min(N.max??1/0,m)),this.ranges.set(b,N),N.integer&&Number.isSafeInteger(N.min)&&Number.isSafeInteger(N.max)&&N.max-N.min<128){let j=Array.from({length:Math.max(
0,N.max-N.min+1)},(K,U)=>N.min+U),X=this.bindings.get(b);this.bindings.set(b,{values:X&&!X.dynamic?X.values.filter(K=>j.includes(K)):j,dynamic:!1})}}}if(!u||!e.default.
isCallExpression(i))return;let g,E;if(e.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Array")&&i.arguments.
length===1){let F=this.evaluate(i.expression.expression,r);!F.dynamic&&F.values.every(b=>Array.isArray(b)&&!Tt.has(b)&&b.every(N=>typeof N=="string"||typeof N==
"number"))&&(g=i.arguments[0],E={values:F.values.flatMap(b=>b),dynamic:!1})}else if(this.hasOwnCall(i)){let F=this.evaluate(i.arguments[0],r),b=this.unwrapped(i.
arguments[1]),N=e.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0,j=this.evaluate(b,r);(N&&this.ranges.get(N)?.string||!j.dynamic&&j.values.length>
0&&j.values.every(K=>typeof K=="string"))&&!F.dynamic&&F.values.every(K=>!!K&&typeof K=="object"&&!Array.isArray(K))&&(g=i.arguments[1],E={values:F.values.flatMap(
K=>Object.keys(K)),dynamic:!1})}if(g&&E){g=this.unwrapped(g);let F=e.default.isIdentifier(g)?this.symbol(g)?.valueDeclaration:void 0;if(F&&(e.default.isParameter(
F)||e.default.isVariableDeclaration(F))&&!this.references(F).some(b=>this.written(this.accessUse(b)))){let b=this.bindings.get(F);this.bindings.set(F,b&&!b.dynamic?
{values:b.values.filter(N=>E.values.includes(N)),dynamic:!1}:E)}}}blockValue(i,u){let r=[],c=256,d=(a,g)=>{let E=g;for(let F of a){let b=[];for(let N of E){if(--c<
0){r.push({values:[],dynamic:!0});continue}let j=N.evaluator,X=Ro(F,i,this.checker);if(X){let K=j.evaluate(X.collection,u),U=K.values.filter(ae=>Array.isArray(ae)&&
!Tt.has(ae)),J=U.flat().filter(st),se=!K.dynamic&&U.length===K.values.length&&U.length>0&&U.every(ae=>ae.length<=32&&ae.every(st)),ee=j.evaluate(X.input,u),ce=ee.
dynamic?J:J.filter(ae=>Ve(ee.values).some(ue=>ae===ue));r.push({values:ce,dynamic:!se||N.uncertain}),b.push({...N,uncertain:N.uncertain||!se});continue}if(e.default.
isReturnStatement(F)){let K=F.expression?j.evaluate(F.expression,u):{values:[void 0],dynamic:!1};r.push({...K,dynamic:K.dynamic||N.uncertain})}else if(!e.default.
isThrowStatement(F))if(e.default.isBlock(F))b.push(...d(F.statements,[N]));else if(e.default.isIfStatement(F)){let K=j.evaluate(F.expression,u),U=Ve(K.values).filter(
J=>J!==Ae);for(let J of[!0,!1]){if(!K.dynamic&&!U.some(ce=>!!ce===J))continue;let se={evaluator:j.fork(),uncertain:N.uncertain};se.evaluator.refine(F.expression,
J,u);let ee=J?F.thenStatement:F.elseStatement;b.push(...ee?d(e.default.isBlock(ee)?ee.statements:[ee],[se]):[se])}}else if(e.default.isVariableStatement(F)&&F.declarationList.
flags&e.default.NodeFlags.Const&&F.declarationList.declarations.every(K=>e.default.isIdentifier(K.name))){for(let K of F.declarationList.declarations)j.bindings.
set(K,j.declarationValue(K,u));b.push(N)}else{let K=U=>{e.default.isFunctionLike(U)||e.default.isClassDeclaration(U)||e.default.isClassExpression(U)||(e.default.
isReturnStatement(U)&&U.expression&&r.push({...j.evaluate(U.expression,u),dynamic:!0}),e.default.forEachChild(U,K))};K(F);for(let[U,J]of j.bindings)j.bindings.set(
U,{...J,dynamic:!0});b.push({evaluator:j,uncertain:!0})}}E=b}return E},m=d(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return m.length&&r.push({values:[
void 0],dynamic:m.some(a=>a.uncertain)}),r.length?Ye(r):{values:[],dynamic:!1}}argumentValue(i,u){let r=u.dynamic;for(let c of this.references(i)){let d=!1,m=c;
for(;m.parent&&m.parent!==i.parent;){if(m=m.parent,e.default.isTryStatement(m)||e.default.isFunctionLike(m)){d=!1;break}e.default.isThrowStatement(m)&&(d=!0)}if(!d&&
(this.written(this.accessUse(c))&&(r=!0),u.values.some(a=>!!a&&typeof a=="object"))){let a=c.parent;!(e.default.isPropertyAccessExpression(a)&&a.expression===c&&
["includes","join"].includes(a.name.text)&&e.default.isCallExpression(a.parent)&&a.parent.expression===a&&this.builtinIntact("Array")&&u.values.every(E=>Array.isArray(
E)&&E.every(F=>F===null||["string","number","boolean","undefined"].includes(typeof F))))&&this.objectReferenceUnsafe(c,u)&&(r=!0)}}return{...u,dynamic:r}}methodReplacementConstructor(i,u,r=new Set){
if(i=this.unwrapped(i),r.has(i)||r.size>8)return!1;r=new Set(r).add(i);let c=this.symbol(i);c&&c.flags&e.default.SymbolFlags.Alias&&(c=this.checker?.getAliasedSymbol(
c));let d=c?.valueDeclaration;return d===u?!this.references(u).some(m=>this.written(this.accessUse(m))):!!d&&e.default.isVariableDeclaration(d)&&e.default.isVariableDeclarationList(
d.parent)&&!!(d.parent.flags&e.default.NodeFlags.Const)&&!this.references(d).some(m=>this.written(m))&&!!d.initializer&&this.methodReplacementConstructor(d.initializer,
u,r)}methodReplacementReceiver(i,u,r=new Set){if(i=this.unwrapped(i),!this.checker||r.has(i)||r.size>8)return!1;if(r=new Set(r).add(i),e.default.isIdentifier(i)){
let a=this.symbol(i)?.valueDeclaration;if(a&&this.references(a).some(g=>this.written(g)))return!1;if(a&&e.default.isVariableDeclaration(a)&&e.default.isVariableDeclarationList(
a.parent)&&a.parent.flags&e.default.NodeFlags.Const&&a.initializer)return this.methodReplacementReceiver(a.initializer,u,r);if(!a||!e.default.isParameter(a))return!1}else{
if(e.default.isNewExpression(i))return e.default.isClassDeclaration(u.parent)&&this.methodReplacementConstructor(i.expression,u.parent);if(i.kind===e.default.SyntaxKind.
ThisKeyword){let a=i.parent;for(;a&&!e.default.isClassDeclaration(a)&&!e.default.isClassExpression(a);){if(e.default.isFunctionDeclaration(a)||e.default.isFunctionExpression(
a)||e.default.canHaveModifiers(a)&&e.default.getModifiers(a)?.some(g=>g.kind===e.default.SyntaxKind.StaticKeyword))return!1;a=a.parent}if(!a)return!1}else return!1}
let c=pe(u.name),d=this.checker.getTypeAtLocation(i);return!c||d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)||d.getConstructSignatures().length?
!1:this.checker.getPropertyOfType(d,c)?.valueDeclaration===u}methodReplacementCallable(i,u=new Set){if(i=this.unwrapped(i),u.has(i)||u.size>8)return;if(u=new Set(
u).add(i),e.default.isArrowFunction(i)||e.default.isFunctionExpression(i))return i;if(!e.default.isIdentifier(i))return;let r=this.symbol(i);r&&r.flags&e.default.
SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let c=r?.valueDeclaration;if(!(!c||c.getSourceFile().isDeclarationFile||this.references(c).some(d=>this.
written(d)))){if(e.default.isFunctionDeclaration(c))return c.body?c:void 0;if(e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&
c.parent.flags&e.default.NodeFlags.Const&&c.initializer){let d=m=>{for(let a=m.parent;a;a=a.parent){if(e.default.isPropertyDeclaration(a)&&!a.modifiers?.some(g=>g.
kind===e.default.SyntaxKind.StaticKeyword))return a;if(e.default.isFunctionLike(a)){if((e.default.isArrowFunction(a)||e.default.isFunctionExpression(a))&&e.default.
isExternalModule(a.getSourceFile())&&!a.asteriskToken&&!a.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)){let g=a;for(;(e.default.isParenthesizedExpression(
g.parent)||e.default.isAsExpression(g.parent)||e.default.isTypeAssertionExpression(g.parent)||e.default.isNonNullExpression(g.parent)||e.default.isSatisfiesExpression(
g.parent))&&g.parent.expression===g;)g=g.parent;let E=e.default.isCallExpression(g.parent)&&g.parent.expression===g,F=!1;if(E&&e.default.isFunctionExpression(a)&&
!a.name){let b=N=>{e.default.isIdentifier(N)&&N.text==="arguments"&&(F=!0),F||e.default.forEachChild(N,b)};b(a)}if(E&&(!e.default.isFunctionExpression(a)||!a.name&&
!F))continue}return a}if(e.default.isSourceFile(a))return a}return m.getSourceFile()};return c.getSourceFile()===i.getSourceFile()&&i.getStart()<c.getEnd()&&d(c)===
d(i)?void 0:this.methodReplacementCallable(c.initializer,u)}}}methodReplacements(i){let u=this.methodReplacementState,r=u.byMethod.get(i);if(r)return r;if(!u.indexed){
u.indexed=!0;let m=a=>{if(!e.default.isTypeNode(a)){if(e.default.isBinaryExpression(a)&&a.operatorToken.kind===e.default.SyntaxKind.EqualsToken){let g=he(this.unwrapped(
a.left),this.checker);g&&u.writes.push({...g,value:a.right})}if(e.default.isCallExpression(a)&&a.arguments.length===2){let g=he(this.unwrapped(a.expression),this.
checker),E=this.unwrapped(a.arguments[1]);if(g?.name==="assign"&&this.standard(this.unwrapped(g.receiver),"Object")&&this.builtinIntact("Object")&&e.default.isObjectLiteralExpression(
E)&&E.properties.every(F=>(e.default.isPropertyAssignment(F)||e.default.isShorthandPropertyAssignment(F))&&pe(F.name)!==void 0)){let F=new Map;for(let b of E.properties)
e.default.isPropertyAssignment(b)&&pe(b.name)!=="__proto__"?F.set(pe(b.name),b.initializer):e.default.isShorthandPropertyAssignment(b)&&F.set(b.name.text,b.name);
for(let[b,N]of F)u.writes.push({receiver:a.arguments[0],name:b,value:N})}}e.default.forEachChild(a,m)}};for(let a of this.sources.length?this.sources:[i.getSourceFile()])
m(a)}let c=[],d=pe(i.name);for(let m of u.writes){if(!d||m.name!==d||!this.methodReplacementReceiver(m.receiver,i))continue;let a=this.methodReplacementCallable(
m.value);!a?.body||a.asteriskToken||a.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||a.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||
g.initializer)||c.push(a)}return u.byMethod.set(i,c),c}methodValue(i,u,r=new Set){if(!i.body||r.has(i)||r.size>40||!e.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(E=>E.kind===e.default.SyntaxKind.ProtectedKeyword||E.kind===e.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(E=>E.kind===e.default.SyntaxKind.AsyncKeyword||
E.kind===e.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(E=>!e.default.isIdentifier(E.name)||E.dotDotDotToken||E.initializer))return{values:[],
dynamic:!0};let c=this.methodReplacements(i),d=c.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(E=>this.written(this.accessUse(E))),m=this.
fork();for(let[E,F]of this.runtimeParameters(i).entries())m.bindings.set(F,this.argumentValue(F,u[E]??{values:[],dynamic:!0}));let a=new Set(r).add(i),g=Ye([m.blockValue(
i.body,a),...c.map(E=>{if(!E.body)return{values:[],dynamic:!0};let F=this.fork();for(let[N,j]of this.runtimeParameters(E).entries())F.bindings.set(j,this.argumentValue(
j,u[N]??{values:[],dynamic:!0}));let b=new Set(a).add(E);return e.default.isBlock(E.body)?F.blockValue(E.body,b):F.evaluate(E.body,b)})]);return d?{...g,dynamic:!0,
classDomain:void 0}:g}runtimeParameters(i){return i.parameters.filter(u=>!e.default.isIdentifier(u.name)||u.name.text!=="this")}functionValue(i,u){let r=this.symbol(
i.expression);r&&r.flags&e.default.SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let c=r?.valueDeclaration;if(c&&e.default.isMethodDeclaration(c))return this.
methodValue(c,i.arguments.map(g=>this.evaluate(g,u)),u);let d=c&&e.default.isFunctionDeclaration(c)?c:c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(
c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer&&e.default.isArrowFunction(c.initializer)?c.initializer:void 0;if(!d?.body||d.getSourceFile().
isDeclarationFile||!c||u.has(d)||u.size>40||d.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||e.default.isFunctionDeclaration(d)&&d.asteriskToken||
d.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||g.initializer)||this.references(c).some(g=>this.written(this.accessUse(g))))return;let m=this.
fork();for(let[g,E]of this.runtimeParameters(d).entries()){let F=this.evaluate(i.arguments[g],u);m.bindings.set(E,this.argumentValue(E,F))}let a=new Set(u).add(
d);return e.default.isBlock(d.body)?m.blockValue(d.body,a):m.evaluate(d.body,a)}exported(i){if(!e.default.isVariableDeclaration(i)||!e.default.isVariableDeclarationList(
i.parent)||!e.default.isVariableStatement(i.parent.parent))return!1;let u=i.parent.parent,r=u.parent;if(!e.default.isSourceFile(r))return!1;if(u.modifiers?.some(
m=>m.kind===e.default.SyntaxKind.ExportKeyword))return!0;let c=i.name,d=c&&this.checker?.getSymbolAtLocation(c);return!!d&&r.statements.some(m=>e.default.isExportDeclaration(
m)&&m.exportClause&&e.default.isNamedExports(m.exportClause)&&m.exportClause.elements.some(a=>this.checker?.getExportSpecifierLocalTargetSymbol(a)===d))}inputOwned(i){
if(Et(i).some(a=>$e(e.default.isCallExpression(a.expression)?a.expression.expression:a.expression,i.getSourceFile(),this.checker)==="Input"))return!0;if(!e.default.
isClassDeclaration(i.parent))return!1;let u=pt(i.parent,this.checker),r=u&&nt(u.expression,this)?.get("inputs");if(!r)return!1;let c=this.evaluate(r),d=pe(i.name),
m=c.values.flatMap(a=>Array.isArray(a)?a:[a]);return c.dynamic||m.some(a=>typeof a=="string"?a.split(":")[0].trim()===d:a&&typeof a=="object"&&!Array.isArray(a)?
a.name===d:!0)}accessUse(i){let u=i;for(;(e.default.isPropertyAccessExpression(u.parent)||e.default.isElementAccessExpression(u.parent))&&u.parent.expression===
u||(e.default.isParenthesizedExpression(u.parent)||e.default.isAsExpression(u.parent)||e.default.isTypeAssertionExpression(u.parent)||e.default.isNonNullExpression(
u.parent)||e.default.isSatisfiesExpression(u.parent))&&u.parent.expression===u;)u=u.parent;return u}written(i){let u=i;for(;;){let c=u.parent;if((e.default.isParenthesizedExpression(
c)||e.default.isAsExpression(c)||e.default.isTypeAssertionExpression(c)||e.default.isNonNullExpression(c)||e.default.isSatisfiesExpression(c))&&c.expression===u||
e.default.isPropertyAssignment(c)&&c.initializer===u||e.default.isShorthandPropertyAssignment(c)&&c.name===u||(e.default.isSpreadElement(c)||e.default.isSpreadAssignment(
c))&&c.expression===u||e.default.isArrayLiteralExpression(c)&&c.elements.some(d=>d===u)||e.default.isObjectLiteralExpression(c)&&c.properties.some(d=>d===u))u=c;else
break}let r=u.parent;return e.default.isBinaryExpression(r)&&r.left===u&&r.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&r.operatorToken.kind<=e.default.
SyntaxKind.LastAssignment||(e.default.isForOfStatement(r)||e.default.isForInStatement(r))&&r.initializer===u||(e.default.isPrefixUnaryExpression(r)||e.default.isPostfixUnaryExpression(
r))&&[e.default.SyntaxKind.PlusPlusToken,e.default.SyntaxKind.MinusMinusToken].includes(r.operator)||e.default.isDeleteExpression(r)}objectReferenceUnsafe(i,u){
let r=this.accessUse(i);if(this.written(r)||e.default.isCallExpression(r.parent)&&r.parent.expression===r)return!0;let c=u.values,d=i;for(;d!==r;){let m=d.parent;
if(e.default.isPropertyAccessExpression(m)||e.default.isElementAccessExpression(m)){let a=e.default.isPropertyAccessExpression(m)?m.name.text:m.argumentExpression&&
(e.default.isStringLiteralLike(m.argumentExpression)||e.default.isNumericLiteral(m.argumentExpression))?m.argumentExpression.text:void 0;if(a===void 0){if(c.some(
g=>!g||typeof g!="object"||Object.values(g).some(E=>E!==null&&typeof E=="object")))return!0;c=c.flatMap(g=>Object.values(g)),d=m;continue}c=c.flatMap(g=>g&&typeof g==
"object"?[g[a]??Ae]:[Ae])}d=m}return c.some(m=>m===Ae||!!m&&typeof m=="object")}closedComputedBody(i){if(!i.modifiers?.some(c=>c.kind===e.default.SyntaxKind.ReadonlyKeyword)||
i.modifiers.some(c=>c.kind===e.default.SyntaxKind.StaticKeyword)||this.inputOwned(i)||e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(i.parent)||
this.references(i).some(c=>this.written(this.accessUse(c))))return;let u=i.initializer;if(!u||!e.default.isCallExpression(u)||$e(u.expression,u.getSourceFile(),
this.checker)!=="computed")return;let r=u.arguments[0];return r&&e.default.isArrowFunction(r)&&!r.parameters.length?r.body:void 0}computedMemberValue(i,u=new Set){
let r=this.closedComputedBody(i);return r?{...e.default.isBlock(r)?this.blockValue(r,u):this.evaluate(r,u),classDomain:r}:{values:[],dynamic:!0}}computedCallBody(i){
let u=this.symbol(i.expression)?.valueDeclaration;return u&&e.default.isPropertyDeclaration(u)?this.closedComputedBody(u):void 0}trustedInputRead(i){if(!e.default.
isCallExpression(i)||i.arguments.length||!e.default.isPropertyAccessExpression(i.expression)||i.expression.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;
let u=this.symbol(i.expression)?.valueDeclaration;if(!u||!e.default.isPropertyDeclaration(u)||!u.modifiers?.some(c=>c.kind===e.default.SyntaxKind.ReadonlyKeyword)||
u.modifiers.some(c=>c.kind===e.default.SyntaxKind.StaticKeyword)||!e.default.isClassDeclaration(u.parent)||this.computedOwnerEscaped(u.parent)||this.references(
u).some(c=>this.written(this.accessUse(c))))return!1;let r=u.initializer;return!!r&&e.default.isCallExpression(r)&&$e(r.expression,r.getSourceFile(),this.checker)===
"input"}classGuardIntact(){if(!this.builtinIntact("RegExp"))return!1;let i=!0,u=r=>{if(!i||e.default.isTypeNode(r))return;let c=he(r,this.checker);if(e.default.
isIdentifier(r)&&["Function","eval"].includes(r.text)&&this.standard(r,r.text)&&(i=!1),c?.name&&["getPrototypeOf","setPrototypeOf"].includes(c.name)&&(i=!1),this.
unknownIntrinsicMember(r,"RegExp")&&(i=!1),c?.name&&["constructor","__proto__","prototype"].includes(c.name)&&!(c.name==="prototype"&&this.standard(c.receiver,"\
Object"))&&(i=!1),c&&this.standard(c.receiver,"Object")&&(c.name===void 0||["getPrototypeOf","setPrototypeOf"].includes(c.name))&&(i=!1),e.default.isIdentifier(
r)&&r.text==="Object"&&this.standard(r,"Object")&&this.accessUse(r)===r&&(i=!1),e.default.isBindingElement(r)){let d=r.propertyName?e.default.isComputedPropertyName(
r.propertyName)?Qe(r.propertyName.expression,this.checker):pe(r.propertyName):pe(r.name);(d===void 0?r.propertyName&&e.default.isComputedPropertyName(r.propertyName):
["constructor","prototype","__proto__"].includes(d))&&(i=!1)}if(e.default.isElementAccessExpression(r)&&this.standard(r.expression,"Object")&&(i=!1),e.default.isIdentifier(
r)&&r.text==="Reflect"&&this.standard(r,"Reflect")&&(i=!1),(e.default.isPropertyAccessExpression(r)&&["test","exec"].includes(r.name.text)&&this.written(r)||e.default.
isElementAccessExpression(r)&&r.argumentExpression&&(!e.default.isStringLiteralLike(r.argumentExpression)||["test","exec"].includes(r.argumentExpression.text))&&
this.written(r)&&/RegExp|prototype/.test(r.expression.getText()))&&(i=!1),e.default.isCallExpression(r)&&he(r.expression,this.checker)){let d=he(r.expression,this.
checker).name;if((d==="getPrototypeOf"||d==="setPrototypeOf")&&(i=!1),d==="defineProperty"){let m=this.evaluate(r.arguments[1]);(m.dynamic||m.values.some(a=>a===
"test"||a==="exec"))&&(i=!1)}if(d&&["defineProperties","assign"].includes(d))for(let m of r.arguments.slice(1))e.default.isObjectLiteralExpression(m)&&m.properties.
some(a=>["test","exec"].includes(pe(a.name)??""))&&(i=!1)}e.default.forEachChild(r,u)};for(let r of this.sources)u(r);return i}computedOwnerEscaped(i){if(i.heritageClauses?.
some(d=>d.token===e.default.SyntaxKind.ExtendsKeyword))return!0;if(!this.ownerExposure.indexed){this.ownerExposure.indexed=!0;let d=F=>{F&&F.flags&e.default.SymbolFlags.
Alias&&(F=this.checker?.getAliasedSymbol(F));let b=F?.valueDeclaration;b&&e.default.isClassDeclaration(b)&&this.ownerExposure.owners.add(b)},m=new Set,a=F=>{if(!(!F||
m.has(F))){if(m.add(F),F.isUnionOrIntersection()){for(let b of F.types)a(b);return}for(let b of F.aliasTypeArguments??[])a(b);if(F.flags&e.default.TypeFlags.Object&&
F.objectFlags&e.default.ObjectFlags.Reference)for(let b of this.checker?.getTypeArguments(F)??[])a(b);if(!F.getConstructSignatures().length&&(d(F.getSymbol()),F.
isClassOrInterface()))for(let b of F.getBaseTypes()??[])a(b)}},g=F=>{e.default.isTypeReferenceNode(F)&&d(this.checker?.getSymbolAtLocation(F.typeName)),e.default.
forEachChild(F,g)},E=F=>{if(e.default.isTypeNode(F)){g(F);return}if((e.default.isIdentifier(F)&&!(e.default.isPropertyAccessExpression(F.parent)&&F.parent.name===
F)||e.default.isPropertyAccessExpression(F))&&!e.default.isImportSpecifier(F.parent)&&!e.default.isImportClause(F.parent)&&!e.default.isExportSpecifier(F.parent)&&
!e.default.isExportAssignment(F.parent)){let b=this.symbol(F);b&&b.flags&e.default.SymbolFlags.Alias&&(b=this.checker?.getAliasedSymbol(b));let N=b?.valueDeclaration;
N&&e.default.isClassDeclaration(N)&&F!==N.name&&d(b)}e.default.isNewExpression(F)&&(d(this.symbol(this.unwrapped(F.expression))),a(this.checker?.getTypeAtLocation(
F))),(e.default.isAsExpression(F)||e.default.isTypeAssertionExpression(F))&&(a(this.checker?.getTypeAtLocation(F.expression)),a(this.checker?.getTypeAtLocation(
F))),(e.default.isParameter(F)||e.default.isPropertyDeclaration(F)||e.default.isVariableDeclaration(F)||e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F)||e.default.isCallExpression(F))&&a(this.checker?.getTypeAtLocation(F)),e.default.isClassDeclaration(F)&&F.heritageClauses?.some(b=>b.token===e.default.SyntaxKind.
ExtendsKeyword)&&a(this.checker?.getTypeAtLocation(F)),e.default.forEachChild(F,E)};for(let F of this.sources)E(F)}if(this.ownerExposure.owners.has(i))return!0;
let u=this.computedOwnerEscapeCache.get(i);if(u!==void 0)return u;let r=!1,c=d=>{if(!(r||e.default.isClassDeclaration(d)||e.default.isClassExpression(d)||e.default.
isFunctionDeclaration(d)||e.default.isFunctionExpression(d)||(e.default.isMethodDeclaration(d)||e.default.isGetAccessorDeclaration(d)||e.default.isSetAccessorDeclaration(
d))&&d.parent!==i)){if(d.kind===e.default.SyntaxKind.ThisKeyword){let m=d,a=!1;for(;(e.default.isParenthesizedExpression(m.parent)||e.default.isAsExpression(m.parent)||
e.default.isTypeAssertionExpression(m.parent)||e.default.isNonNullExpression(m.parent))&&m.parent.expression===m;)a||=e.default.isAsExpression(m.parent)||e.default.
isTypeAssertionExpression(m.parent),m=m.parent;let g=m.parent;(a||!(e.default.isPropertyAccessExpression(g)||e.default.isElementAccessExpression(g))||g.expression!==
m||e.default.isElementAccessExpression(g)&&this.written(this.accessUse(g)))&&(r=!0)}e.default.forEachChild(d,c)}};for(let d of i.members)!e.default.isClassStaticBlockDeclaration(
d)&&!(e.default.canHaveModifiers(d)&&e.default.getModifiers(d)?.some(m=>m.kind===e.default.SyntaxKind.StaticKeyword))&&c(d);return this.computedOwnerEscapeCache.
set(i,r),r}references(i){let u=this.referenceCache.get(i);if(u)return u;let r=i.name,c=r?this.checker?.getSymbolAtLocation(r):void 0;if(!c)return[];c.flags&e.default.
SymbolFlags.Alias&&(c=this.checker?.getAliasedSymbol(c));let d=a=>{if(!e.default.isTypeNode(a)){if(e.default.isPropertyAccessExpression(a)||e.default.isIdentifier(
a)&&!(e.default.isPropertyAccessExpression(a.parent)&&a.parent.name===a)){let g=this.symbol(a);if(g&&g.flags&e.default.SymbolFlags.Alias&&(g=this.checker?.getAliasedSymbol(
g)),g){let E=this.referenceState.bySymbol.get(g)??[];E.push(a),this.referenceState.bySymbol.set(g,E)}}e.default.forEachChild(a,d)}};for(let a of this.sources.length?
this.sources:[i.getSourceFile()])this.referenceState.indexed.has(a)||(this.referenceState.indexed.add(a),d(a));let m=(c?this.referenceState.bySymbol.get(c)??[]:
[]).filter(a=>a!==r);return this.referenceCache.set(i,m),m}declarationValue(i,u=new Set){let r=this.evaluate(i.initializer,u),c=e.default.isVariableDeclaration(
i)?!(e.default.isVariableDeclarationList(i.parent)&&i.parent.flags&e.default.NodeFlags.Const):e.default.isPropertyDeclaration(i)?!i.modifiers?.some(m=>m.kind===
e.default.SyntaxKind.ReadonlyKeyword)||this.inputOwned(i):!1;e.default.isPropertyDeclaration(i)&&e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(
i.parent)&&(c=!0);let d=[];for(let m of this.references(i)){let a=m.parent;if(this.written(this.accessUse(m))&&(c=!0),e.default.isBinaryExpression(a)&&a.left===
m&&a.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&a.operatorToken.kind<=e.default.SyntaxKind.LastAssignment?(c=!0,a.operatorToken.kind===e.default.
SyntaxKind.EqualsToken&&d.push(this.evaluate(a.right,u))):(e.default.isPostfixUnaryExpression(a)||e.default.isPrefixUnaryExpression(a)&&[e.default.SyntaxKind.PlusPlusToken,
e.default.SyntaxKind.MinusMinusToken].includes(a.operator))&&(c=!0),r.values.some(g=>!!g&&typeof g=="object")){(this.exported(i)||e.default.isPropertyDeclaration(
i)&&!i.modifiers?.some(N=>N.kind===e.default.SyntaxKind.PrivateKeyword))&&(c=!0);let g=e.default.isShorthandPropertyAssignment(a)||e.default.isPropertyAssignment(
a)?a.parent:void 0,E=g&&e.default.isObjectLiteralExpression(g)&&e.default.isCallExpression(g.parent)&&qo(g.parent.expression,g.getSourceFile(),this.checker),F=e.default.
isCallExpression(a)&&this.hasOwnCall(a)&&a.arguments[0]===m,b=e.default.isSpreadAssignment(a)&&r.values.every(N=>!!N&&typeof N=="object"&&!Array.isArray(N)&&Object.
values(N).every(j=>j===null||typeof j!="object"));!E&&!b&&!F&&this.objectReferenceUnsafe(m,r)&&(c=!0)}}return{...Ye([r,...d]),dynamic:c||r.dynamic||d.some(m=>m.
dynamic)}}parameterValues(i,u){let r=i.parent,c=e.default.isArrowFunction(r)&&e.default.isVariableDeclaration(r.parent)&&e.default.isVariableDeclarationList(r.parent.
parent)&&r.parent.parent.flags&e.default.NodeFlags.Const?r.parent:e.default.isMethodDeclaration(r)&&r.modifiers?.some(F=>F.kind===e.default.SyntaxKind.PrivateKeyword)?
r:void 0;if(!c||this.exported(c)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let d=this.references(c),m=r.parameters.indexOf(i);if(!d.length)return{
values:[],dynamic:!0};let a=d.map(F=>e.default.isCallExpression(F.parent)&&F.parent.expression===F&&F.parent.arguments[m]?this.evaluate(F.parent.arguments[m],u):
{values:[],dynamic:!0}),g=Ye(a),E=this.references(i).some(F=>this.written(this.accessUse(F))||g.values.some(b=>!!b&&typeof b=="object")&&this.objectReferenceUnsafe(
F,g));return{...g,dynamic:g.dynamic||E}}mapKeys(i,u){let r=this.symbol(i)?.valueDeclaration;if(!r||!(e.default.isVariableDeclaration(r)||e.default.isPropertyDeclaration(
r))||!r.initializer||!e.default.isNewExpression(r.initializer))return{values:[],dynamic:!0};if(this.exported(r)||(e.default.isVariableDeclaration(r)?!(e.default.
isVariableDeclarationList(r.parent)&&r.parent.flags&e.default.NodeFlags.Const):!r.modifiers?.some(m=>m.kind===e.default.SyntaxKind.PrivateKeyword)))return{values:[],
dynamic:!0};let c=this.symbol(r.initializer.expression);if(c?.name!=="Map"||!c.declarations?.some(m=>this.libraries.some(a=>Z(a,m.getSourceFile().fileName))))return{
values:[],dynamic:!0};if(r.initializer.arguments?.length)return{values:[],dynamic:!0};let d=[];for(let m of this.references(r)){let a=m.parent;if(!(e.default.isForOfStatement(
a)&&a.expression===m)){if(!e.default.isPropertyAccessExpression(a)||a.expression!==m||!e.default.isCallExpression(a.parent)||a.parent.expression!==a){d.push({values:[],
dynamic:!0});continue}a.name.text==="set"?(d.push(this.evaluate(a.parent.arguments[0],u)),e.default.isExpressionStatement(a.parent.parent)||d.push({values:[],dynamic:!0})):
["get","has","delete","clear","entries","keys","values"].includes(a.name.text)||d.push({values:[],dynamic:!0})}}return d.length?Ye(d):{values:[],dynamic:!0}}evaluate(i,u=new Set,r){
if(!i||u.has(i)||u.size>40)return{values:[],dynamic:!0};let c=r?.(i);if(c)return c;u=new Set(u).add(i);let d=m=>this.evaluate(m,u,r);if(e.default.isStringLiteralLike(
i)||e.default.isNumericLiteral(i))return{values:[e.default.isNumericLiteral(i)?Number(i.text):i.text],dynamic:!1};if(i.kind===e.default.SyntaxKind.TrueKeyword||
i.kind===e.default.SyntaxKind.FalseKeyword)return{values:[i.kind===e.default.SyntaxKind.TrueKeyword],dynamic:!1};if(i.kind===e.default.SyntaxKind.NullKeyword)return{
values:[null],dynamic:!1};if(e.default.isIdentifier(i)&&i.text==="undefined"&&this.checker&&!this.checker.getSymbolAtLocation(i)?.declarations?.length)return{values:[
void 0],dynamic:!1};if(e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(
i)||e.default.isSatisfiesExpression(i))return d(i.expression);if(e.default.isConditionalExpression(i))return fi(d(i.condition),()=>d(i.whenTrue),()=>d(i.whenFalse));
if(e.default.isPrefixUnaryExpression(i)){let m=d(i.operand);return i.operator===e.default.SyntaxKind.ExclamationToken?{values:Ve(m.values).filter(a=>a!==Ae).map(
a=>!a),dynamic:m.dynamic}:[e.default.SyntaxKind.PlusToken,e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.TildeToken].includes(i.operator)?{values:m.values.
filter(a=>typeof a=="number").map(a=>i.operator===e.default.SyntaxKind.MinusToken?-a:i.operator===e.default.SyntaxKind.TildeToken?~a:a),dynamic:m.dynamic||!m.values.
every(a=>typeof a=="number")}:{values:[],dynamic:!0}}if(e.default.isBinaryExpression(i)){let m=d(i.left);if(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken)
return Dn(m,()=>d(i.right),"||");if(i.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken)return Dn(m,()=>d(i.right),"??");if(i.operatorToken.kind===
e.default.SyntaxKind.AmpersandAmpersandToken)return Dn(m,()=>d(i.right),"&&");let a=d(i.right);if([e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.AsteriskToken,
e.default.SyntaxKind.SlashToken,e.default.SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let g=[],E=!1;for(let F of Ve(m.values))for(let b of Ve(a.values)){
if(!st(F)||!st(b)){E=!0;continue}let N=Number(F),j=Number(b),X=i.operatorToken.kind===e.default.SyntaxKind.MinusToken?N-j:i.operatorToken.kind===e.default.SyntaxKind.
AsteriskToken?N*j:i.operatorToken.kind===e.default.SyntaxKind.SlashToken?N/j:N%j;Number.isFinite(X)?g.push(X):E=!0}return{values:g.slice(0,128),dynamic:m.dynamic||
a.dynamic||E||!g.length||g.length>128}}if(i.operatorToken.kind===e.default.SyntaxKind.PlusToken)return mi(m,a)}if(e.default.isTemplateExpression(i)){let m={values:[
i.head.text],dynamic:!1};for(let a of i.templateSpans){let g=d(a.expression),E=[],F=!1;for(let N of m.values)for(let j of Ve(g.values))st(j)?E.push(`${String(N)}${String(
j)}${a.literal.text}`):F=!0;g.dynamic&&E.push(...m.values,a.literal.text);let b=[];for(let N of et(m))for(let j of et(g))st(j)&&b.push(`${String(N)}${String(j)}${a.
literal.text}`);m={values:E.slice(0,128),dynamic:m.dynamic||g.dynamic||F||E.length>128,fragments:m.dynamic||g.dynamic||F,completeValues:b.slice(0,128)}}return m}
if(e.default.isArrayLiteralExpression(i)){let m=i.elements.map(g=>e.default.isSpreadElement(g)?d(g.expression):d(g)),a=m.flatMap(g=>g.values);return pi.set(a,Ye(
m)),{values:[a],dynamic:m.some(g=>g.dynamic),fragments:m.some(g=>g.fragments)}}if(e.default.isObjectLiteralExpression(i)){let m={},a=!1,g=!1;for(let E of i.properties){
if(e.default.isSpreadAssignment(E)){let N=d(E.expression);a||=N.dynamic,g||=!!N.fragments;for(let j of N.values)j&&typeof j=="object"&&!Array.isArray(j)&&Object.
assign(m,j);continue}let F=pe(E.name);if(!F){a=!0;continue}let b=e.default.isPropertyAssignment(E)?d(E.initializer):e.default.isShorthandPropertyAssignment(E)?d(
E.name):{values:[],dynamic:!0};m[F]=zo(b),a||=b.dynamic,g||=!!b.fragments}return{values:[m],dynamic:a,fragments:g}}if(e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.expression.kind===e.default.SyntaxKind.ThisKeyword&&i.arguments.length===0){let m=this.symbol(i.expression)?.valueDeclaration;if(m&&
e.default.isPropertyDeclaration(m)&&m.modifiers?.some(a=>a.kind===e.default.SyntaxKind.ReadonlyKeyword)){let a=i.parent;for(;a&&!e.default.isClassDeclaration(a);)
a=a.parent;if(a===m.parent)return this.computedMemberValue(m,u)}}if(e.default.isCallExpression(i)){let m=this.functionValue(i,u);if(m)return m}if(e.default.isElementAccessExpression(
i)){let m=d(i.expression),a=d(i.argumentExpression),g=[];for(let E of m.values)for(let F of a.values)E&&typeof E=="object"&&(typeof F=="string"||typeof F=="numb\
er")&&g.push(Object.hasOwn(E,F)?E[String(F)]:Ae);return{values:Ve(g).filter(E=>E!==Ae),dynamic:m.dynamic||a.dynamic||!g.length||g.includes(Ae)}}if(e.default.isPropertyAccessExpression(
i)){let m=d(i.expression),a=[];for(let g of m.values)g&&typeof g=="object"&&!Array.isArray(g)&&g[i.name.text]!==void 0&&a.push(g[i.name.text]);if(a.length)return{
values:a,dynamic:m.dynamic||a.includes(Ae)}}if(e.default.isIdentifier(i)||e.default.isPropertyAccessExpression(i)){let m=this.symbol(i);if(m&&m.flags&e.default.
SymbolFlags.Alias)try{m=this.checker.getAliasedSymbol(m)}catch{return{values:[],dynamic:!0}}let a=m?.valueDeclaration??m?.declarations?.[0];if(a&&this.bindings.
has(a)){let g=this.bindings.get(a),E=this.references(a).flatMap(F=>e.default.isBinaryExpression(F.parent)&&F.parent.left===F&&F.parent.operatorToken.kind===e.default.
SyntaxKind.EqualsToken?[d(F.parent.right)]:[]);return E.length?{...Ye([g,...E]),dynamic:!0}:g}if(a&&e.default.isParameter(a))return this.parameterValues(a,u);if(a&&
e.default.isBindingElement(a)&&e.default.isArrayBindingPattern(a.parent)&&a.parent.elements[0]===a&&e.default.isVariableDeclaration(a.parent.parent)){let g=a.parent.
parent.parent;if(e.default.isVariableDeclarationList(g)&&e.default.isForOfStatement(g.parent))return this.mapKeys(g.parent.expression,u)}if(a&&e.default.isVariableDeclaration(
a)&&!a.initializer&&e.default.isVariableDeclarationList(a.parent)&&e.default.isForOfStatement(a.parent.parent)){let g=d(a.parent.parent.expression);return{values:g.
values.flatMap(E=>Array.isArray(E)?E:[]),dynamic:!(a.parent.flags&e.default.NodeFlags.Const)||g.dynamic||g.values.some(E=>!Array.isArray(E))}}if(a&&(e.default.isVariableDeclaration(
a)||e.default.isPropertyDeclaration(a)||e.default.isPropertyAssignment(a)))return this.declarationValue(a,u);if(!this.checker&&e.default.isIdentifier(i)){for(let g of i.
getSourceFile().statements)if(e.default.isVariableStatement(g)){for(let E of g.declarationList.declarations)if(e.default.isIdentifier(E.name)&&E.name.text===i.text)
return d(E.initializer)}}}return{values:[],dynamic:!0}}};function Nn(f){for(;e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f);)f=f.expression;
return f}function nt(f,i,u=new Set){if(f=Nn(f),u.has(f)||u.size>40)return;if(u=new Set(u).add(f),!e.default.isObjectLiteralExpression(f)){let c=i.checker?.getSymbolAtLocation(
f);c?.flags&&c.flags&e.default.SymbolFlags.Alias&&(c=i.checker?.getAliasedSymbol(c));let d=c?.valueDeclaration;return d&&e.default.isVariableDeclaration(d)&&d.initializer&&
d.initializer!==f?nt(d.initializer,i,u):void 0}let r=new Map;for(let c of f.properties)if(e.default.isPropertyAssignment(c)){let d=pe(c.name);d&&r.set(d,c.initializer)}else
e.default.isShorthandPropertyAssignment(c)&&r.set(c.name.text,c.name);return r}function Te(f){return f.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
Te({values:i,dynamic:!1}):[])}var Wo=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function Sa(f){let i=[],u=new In;for(let[r,c]of f){if(!r.endsWith(".ts"))continue;let d=e.default.createSourceFile(r,c,e.default.ScriptTarget.Latest,!0);for(let m of $t(
d)){let a=pt(m);if(!a)continue;let g=nt(a.expression,u),E=Te(u.evaluate(g?.get("selector")))[0];E&&i.push({file:r,name:m.name?.text??"(anonymous)",selector:E,kind:a.
kind})}}return i.sort((r,c)=>r.file.localeCompare(c.file)||r.name.localeCompare(c.name))}async function xa(f){let i=f.policy.checks;if(!i)return{status:"not_con\
figured",valid:!f.requireSourceChecks&&f.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let u=W.default.resolve(f.root),r=W.default.resolve(
u,f.config.output),c=new Map,d=[],m=[],a=0,g=new Set,E=t=>{let n=JSON.stringify([t.file,t.line,t.column,t.rule,t.source,t.message,t.severity]);g.has(n)||(g.add(
n),d.push(t))},F=new Map,b={policy:f.policy,emit:E,recordProperty(t,n){let s=F.get(t)??new Set;s.add(n),F.set(t,s)},checked:()=>{a++},utilities:await ko()},N=(t,n,s=0)=>({
file:Ut(u,t),text:n,offset:s}),j=(t,n,s,o="",p=0,l="error",h)=>E(ze(N(t,o,p),n,l,s,l==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",h));async function X(t){if(!Z(u,t)){j(t,"source-error","Source path escapes the project root.");return}let n=W.default.
relative(u,t).split(W.default.sep),s=u;try{for(let o of n)if(s=W.default.join(s,o),(await wt.default.lstat(s)).isSymbolicLink()){j(t,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await wt.default.stat(t)).isFile()){j(t,"source-error","Expected a source file.");return}return await wt.default.
readFile(t,"utf8")}catch(o){j(t,"source-error",`Cannot read source: ${o.message}`);return}}let K=[];for(let t of i.i18n?.dictionaries??[]){let n=W.default.resolve(
u,t.file),s=await X(n);if(s!==void 0)try{K.push((0,Vn.readMessageDictionary)(s,t.complete))}catch(o){j(n,"source-error",`Cannot use message dictionary: ${o.message}`,
s)}}let U=i.i18n?(0,Vn.createMessageChecks)(i.i18n,K,{messages:new Map(Object.entries(Mo)),complete:!0}):void 0,J=(t,n,s,o,p)=>(l,h,y,x,w,k,T=[],A={start:w,end:k})=>{
a++;let S=s.slice(A.start,A.end).trim(),C=(0,Ie.withBaselineSubject)(ze(N(t,n,o(w)),l,h,y,x,S),"i18n",y,S);E(p?(0,Ie.withBaselineContext)(C,...p,...T):C)},se=[],
ee=W.default.join(u,"angular.json"),ce,ae=!1;try{await wt.default.lstat(ee),ae=!0}catch(t){t.code!=="ENOENT"&&j(ee,"source-error",`Cannot inspect Angular worksp\
ace: ${t.message}`)}if(ae){let t=await X(ee);if(t!==void 0)try{let n=(0,Ie.workspaceSourceRoots)(ee,t);n.length===1&&(ce=n[0].styles);for(let{name:s,sourceRoot:o}of n){
let p=W.default.resolve(u,o),l=!Z(r,p)&&!W.default.relative(u,p).split(W.default.sep).some(y=>Kt.has(y));if(l&&i.source_roots.some(y=>Z(W.default.resolve(u,y),p)))
continue;let h=i.excluded_projects?.find(y=>y.name===s);if(h)se.push({name:s,source_root:o,reason:h.reason});else{let y=l&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";E(ze(N(ee,t),"uncovered-project","warning",`Angular pro\
ject ${s} is outside the inspected source roots: ${o}.`,`${y} For an intentional exclusion, record ${JSON.stringify(s)} with a reason in checks.excluded_project\
s.`,s))}}}catch(n){j(ee,"parse-error",n.message,t)}}async function ue(t){if(!Z(u,t))return j(t,"source-error","Source root escapes the project root."),0;if(Z(r,
t)||W.default.relative(u,t).split(W.default.sep).some(n=>Kt.has(n)))return 0;try{let n=await wt.default.lstat(t);if(n.isSymbolicLink())return j(t,"source-error",
"Symlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let p of(await wt.default.readdir(t)).sort())o+=await ue(W.default.join(t,p));return o}
if(!n.isFile()||!Fa.has(W.default.extname(t)))return 0;let s=await X(t);return s===void 0?0:(c.set(t,s),1)}catch(n){return j(t,"source-error",`Cannot enumerate \
source: ${n.message}`),0}}for(let t of i.source_roots){let n=W.default.resolve(u,t);await ue(n)||j(n,"source-error","Configured source root contains no inspecta\
ble source files.")}let fe=[],de=[];function Y(t){let n=u;for(let s of W.default.relative(u,t).split(W.default.sep)){n=W.default.join(n,s);try{if(je.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let te=i.local_component_roots===void 0?[u]:[];for(let t of i.local_component_roots??[]){let n=W.default.resolve(
u,t);if(!Z(u,n)||Z(r,n)||Y(n)||W.default.relative(u,n).split(W.default.sep).some(s=>Kt.has(s.toLowerCase()))){j(n,"source-error","Local component root must be a\
 project source directory without symlinks.");continue}try{if(je.default.statSync(n).isDirectory()){te.push(n);continue}}catch{}j(n,"source-error","Local compon\
ent root is not an accessible source directory.")}function ye(t){return/\.d\.(?:ts|mts|cts)$/.test(t)||W.default.basename(t)==="package.json"}function be(t,n=!1){
let s=W.default.resolve(t);if(!n&&(ye(s)||/\.(?:js|mjs|cjs)$/.test(s))){let o=[...fe,...ye(s)?de:[]].find(p=>Z(p,s));if(o)try{return Z(je.default.realpathSync(o),
je.default.realpathSync(s))}catch{return!0}}return!(!Z(u,s)||Y(s)||!n&&Z(W.default.join(u,"node_modules"),s))}function me(t,n=!1){let s=W.default.resolve(t);if(!be(
s,n)){j(s,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=je.default.readFileSync(
s,"utf8");return!n&&Z(u,s)&&!Z(W.default.join(u,"node_modules"),s)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(s)&&!ye(s)&&Ct(s,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&j(s,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function Se(t,n=!1){let s=W.default.resolve(t);if(!be(s,n))return(n||je.default.
existsSync(s))&&j(s,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return je.default.statSync(
s).isFile()}catch{return!1}}function Le(t,n=!1){let s=W.default.resolve(t);if(!n&&[...fe,...de].some(o=>Z(o,s)))try{return[...fe,...de].some(o=>Z(je.default.realpathSync(
o),je.default.realpathSync(s)))&&je.default.statSync(s).isDirectory()}catch{return!1}if(!Z(u,s)||Y(s))return!1;try{return je.default.statSync(s).isDirectory()}catch{
return!1}}let Ee={useCaseSensitiveFileNames:e.default.sys.useCaseSensitiveFileNames,readFile:t=>me(t,!0),fileExists:t=>Se(t,!0),readDirectory:t=>(Le(t,!0)||j(W.default.
resolve(t),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},rt=new Set;function Ct(t,n){if(rt.has(t))return;rt.
add(t);let s=e.default.createSourceFile(t,n,e.default.ScriptTarget.Latest,!0),o=l=>{(l.startsWith(".")||W.default.isAbsolute(l))&&!be(W.default.resolve(W.default.
dirname(t),l))&&j(t,"source-error",`Imported application source is outside the project or symlinked: ${l}`)};function p(l){(e.default.isImportDeclaration(l)||e.default.
isExportDeclaration(l))&&l.moduleSpecifier&&e.default.isStringLiteralLike(l.moduleSpecifier)&&o(l.moduleSpecifier.text),e.default.isImportTypeNode(l)&&e.default.
isLiteralTypeNode(l.argument)&&e.default.isStringLiteralLike(l.argument.literal)&&o(l.argument.literal.text),e.default.isCallExpression(l)&&l.expression.kind===
e.default.SyntaxKind.ImportKeyword&&l.arguments[0]&&e.default.isStringLiteralLike(l.arguments[0])&&o(l.arguments[0].text),e.default.forEachChild(l,p)}p(s);for(let l of s.
referencedFiles)o(l.fileName.startsWith(".")?l.fileName:"./"+l.fileName)}for(let[t,n]of c)t.endsWith(".ts")&&Ct(t,n);let we={target:e.default.ScriptTarget.Latest,
module:e.default.ModuleKind.ESNext,moduleResolution:e.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let t=W.default.
resolve(u,i.tsconfig),n=await X(t);if(n!==void 0){let s=e.default.parseConfigFileTextToJson(t,n);if(s.error)j(t,"parse-error",e.default.flattenDiagnosticMessageText(
s.error.messageText,`
`),n);else{let o=e.default.parseJsonConfigFileContent(s.config,Ee,W.default.dirname(t));we=o.options;for(let p of o.errors)p.code!==18003&&j(t,"parse-error",e.default.
flattenDiagnosticMessageText(p.messageText,`
`),n)}}}let Re=e.default.createCompilerHost(we),xe=t=>Re.getCanonicalFileName(W.default.normalize(t)),qe=new Set([...c.keys()].map(xe)),We=t=>qe.has(xe(t)),He=e.default.
getDefaultLibFilePath(we),Pe,tt=W.default.join(u,"node_modules");try{je.default.statSync(tt).isDirectory()&&fe.push(tt,je.default.realpathSync(tt))}catch{}if(je.default.
existsSync(He)&&(Pe=W.default.dirname(He)),Pe&&Z(u,Pe)&&!Z(tt,Pe)&&Y(Pe)&&(j(Pe,"source-error","Packaged TypeScript library roots cannot traverse a source symli\
nk."),Pe=void 0),Pe){try{de.push(Pe,je.default.realpathSync(Pe))}catch{}Re.getDefaultLibFileName=t=>W.default.join(Pe,W.default.basename(e.default.getDefaultLibFilePath(
t))),Re.getDefaultLibLocation=()=>Pe}else!we.noLib&&[...c.keys()].some(t=>t.endsWith(".ts"))&&j([...c.keys()].find(t=>t.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let At=t=>{let n=W.default.resolve(t);return Z(u,n)&&!Z(tt,n)&&!Y(
n)?!0:[...fe,...de].some(s=>Z(s,n))&&(Le(n)||Se(n))},Rn=[...we.typeRoots??[],...we.rootDirs??[],...we.baseUrl?[we.baseUrl]:[]],qt=we.baseUrl??(typeof we.pathsBasePath==
"string"?we.pathsBasePath:i.tsconfig?W.default.dirname(W.default.resolve(u,i.tsconfig)):u);for(let t of Object.values(we.paths??{}))for(let n of t)Rn.push(W.default.
resolve(qt,n.split("*")[0]||"."));for(let t of Rn)At(t)||j(W.default.resolve(t),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(Re.readFile=t=>me(t),Re.fileExists=t=>Se(t),Re.directoryExists=t=>Le(t),Re.realpath=t=>Z(u,t)&&!Z(tt,t)?t:be(t)?(()=>{
try{return je.default.realpathSync(t)}catch{return t}})():t,Re.getDirectories=t=>Le(t)?je.default.readdirSync(t,{withFileTypes:!0}).filter(n=>Le(W.default.join(
t,n.name))).map(n=>n.name):[],Re.readDirectory=()=>[],Re.getCurrentDirectory=()=>u,Pe)for(let t of we.lib??[])Se(W.default.join(Pe,t))||j(W.default.join(Pe,t),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let Ce=e.default.createProgram([...c.keys()].filter(
t=>t.endsWith(".ts")),we,Re),M=Ce.getTypeChecker(),B=new In(M,de,void 0,void 0,Ce.getSourceFiles().filter(t=>!t.isDeclarationFile&&!Z(tt,t.fileName))),ut=W.default.
join(r,"angular"),gi=t=>t.text.startsWith(".")&&Z(ut,W.default.resolve(W.default.dirname(t.getSourceFile().fileName),t.text))||(M.getSymbolAtLocation(t)?.declarations?.
some(n=>Z(ut,W.default.resolve(n.getSourceFile().fileName)))??!1),hi=e.default.createModuleResolutionCache(u,Re.getCanonicalFileName,we);function yi(t,n,s){return e.default.
resolveModuleName(t,n.fileName,we,Re,hi,void 0,e.default.getModeForUsageLocation(n,s,we)).resolvedModule}let Ho=Vo({angularOutput:ut,config:f.config,compilerHost:Re,
compilerOptions:we,resolutionCache:hi,checker:M,fileKey:xe,within:Z,resolveModule:yi,projectPath:t=>Ut(u,t),reviewValueImport(t,n,s){let o=/^(konva|@dagrejs\/dagre|dagre)(?:\/|$)/.
test(n.text);!o&&!/^(motion|motion-dom|framer-motion|animejs|ola|shifty|tweenjs)(?:\/|$)/.test(n.text)||s&&!s.isExternalLibraryImport||(a++,E(ze(N(t.fileName,t.
text,n.getStart(t)),"unresolved","warning",o?`Review the direct drawing engine reference to '${n.text}'. Angular component approvals do not cover this API.`:`Re\
view the direct motion engine reference to '${n.text}'. Angular component approvals do not cover this API.`,o?"Use drawing and drawing-layout for editing and la\
yout. Review any specialist adapter separately.":"Prefer the generated motion entry. Check dependency approval and reduced motion for specialist integrations.",
n.getText(t))))},warn(t,n,s,o){E(ze(N(t.fileName,t.text,n.getStart(t)),"generated-internal-import","warning",s,o,n.getText(t)))}});for(let t of Ce.getSourceFiles())
We(t.fileName)&&Ho(t);function Fi(t){let n=B.evaluate(t.right);return[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.SyntaxKind.
AmpersandAmpersandEqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken].includes(t.operatorToken.kind)?n:t.operatorToken.kind===e.default.SyntaxKind.PlusEqualsToken?
mi({values:[],dynamic:!0},n):{values:[],dynamic:!0}}function bi(t){if(Oo(t)){let n;return{target:t.left,value:()=>n??=Fi(t)}}if(ba(t))return{target:t.operand,value:()=>({
values:[],dynamic:!0})}}function Si(t,n){let s=pe(n.name),o=t.arguments.length?B.evaluate(t.arguments[0]):{values:s===void 0?[]:[s],dynamic:s===void 0},p=Ve(o.values);
return{values:p.filter(l=>typeof l=="string").map(l=>/^attr\.(style|class|id)$/.exec(l)?.[1]??l),dynamic:o.dynamic||p.some(l=>typeof l!="string")}}for(let t of Ce.
getSyntacticDiagnostics())t.file&&We(t.file.fileName)&&j(t.file.fileName,"parse-error",e.default.flattenDiagnosticMessageText(t.messageText,`
`),t.file.text,t.start??0);let Ht=[],yt=t=>fe.some(n=>Z(n,t))||Z(u,t)&&W.default.relative(u,t).split(W.default.sep).includes("node_modules"),xi={...we,paths:void 0,
baseUrl:void 0},Go=e.default.createModuleResolutionCache(u,Re.getCanonicalFileName,xi),Mn=new Map,Gt=t=>t&&t.flags&e.default.SymbolFlags.Alias?M.getAliasedSymbol(
t):t;function _o(t,n){let s=Mn.get(t);if(s!==void 0)return s;if(Mn.set(t,!1),t.text.startsWith(".")||W.default.isAbsolute(t.text)||!n.declarations?.some(x=>e.default.
isSourceFile(x)&&yt(x.fileName)))return!1;let o=t.getSourceFile(),p=yi(t.text,o,t);if(!p||!yt(p.resolvedFileName))return!1;let l=we.paths||we.baseUrl?e.default.
resolveModuleName(t.text,o.fileName,xi,Re,Go,void 0,Ce.getModeForUsageLocation(o,t)).resolvedModule:p,h=l?.packageId?.name,y=!!l?.isExternalLibraryImport&&l.resolvedFileName===
p.resolvedFileName&&!!h&&(t.text===h||t.text.startsWith(h+"/"));return Mn.set(t,y),y}function Lt(t,n,s,o){if(!e.default.isStringLiteralLike(t)||o.has(t))return[];
let p=M.getSymbolAtLocation(t);if(!p||Gt(M.getExportsOfModule(p).find(w=>w.name===n))!==s)return[];if(_o(t,p))return[{surface:{specifier:t,module:p},export:n}];
let l=new Set(o).add(t),h=[],y=[],x=!1;for(let w of p.declarations??[])if(e.default.isSourceFile(w))for(let k of w.statements){if(n==="default"&&e.default.isExportAssignment(
k)&&!k.isExportEquals){x=!0,h.push(...wi(Nn(k.expression),s,l));continue}if(!(!e.default.isExportDeclaration(k)||k.isTypeOnly)&&(!k.exportClause&&k.moduleSpecifier&&
n!=="default"&&y.push(k.moduleSpecifier),!(!k.exportClause||!e.default.isNamedExports(k.exportClause))))for(let T of k.exportClause.elements)T.name.text===n&&(x=
!0,!T.isTypeOnly&&(k.moduleSpecifier?h.push(...Lt(k.moduleSpecifier,(T.propertyName??T.name).text,s,l)):h.push(...vi(M.getExportSpecifierLocalTargetSymbol(T),s,
l))))}return x?h:y.flatMap(w=>Lt(w,n,s,l))}function vi(t,n,s){let o=[];for(let p of t?.declarations??[])e.default.isImportSpecifier(p)&&!p.isTypeOnly&&!p.parent.
parent.isTypeOnly?o.push(...Lt(p.parent.parent.parent.moduleSpecifier,(p.propertyName??p.name).text,n,s)):e.default.isImportClause(p)&&!p.isTypeOnly&&o.push(...Lt(
p.parent.moduleSpecifier,"default",n,s));return o}function wi(t,n,s=new Set){let o=e.default.isPropertyAccessExpression(t)?t.expression:e.default.isQualifiedName(
t)?t.left:void 0;if(!o){let y=e.default.isIdentifier(t)?B.symbol(t):M.getSymbolAtLocation(t);return vi(y,n,s)}let p=e.default.isPropertyAccessExpression(t)?t.name.
text:t.right.text,l=M.getSymbolAtLocation(o),h=new Set;for(;l&&!h.has(l);){h.add(l);for(let y of l.declarations??[]){if(e.default.isNamespaceImport(y)&&!y.parent.
isTypeOnly)return Lt(y.parent.parent.moduleSpecifier,p,n,s);if(e.default.isNamespaceExport(y)&&y.parent.moduleSpecifier&&!y.parent.isTypeOnly)return Lt(y.parent.
moduleSpecifier,p,n,s)}l=l.flags&e.default.SymbolFlags.Alias?M.getImmediateAliasedSymbol(l):void 0}return[]}let Yo=t=>i.approved_components.some(n=>n.module===t.
module&&n.export===t.export),cn=new ne.DomElementSchemaRegistry;for(let t of Ce.getSourceFiles())for(let n of $t(t)){let s=pt(n,M),o,p=s?.kind;if(s){let T=nt(s.
expression,B),A=T?.get("selector");o=Te(B.evaluate(A))[0],s.kind==="component"&&T&&(!A||o==="")&&(o=cn.getDefaultComponentElementName())}if(!o)for(let T of n.members){
if(!e.default.isPropertyDeclaration(T)||!T.type||!e.default.isTypeReferenceNode(T.type))continue;let A=pe(T.name);if(A!=="\u0275cmp"&&A!=="\u0275dir")continue;p=
A==="\u0275cmp"?"component":"directive";let S=T.type.typeArguments?.[1];S&&e.default.isLiteralTypeNode(S)&&e.default.isStringLiteral(S.literal)&&(o=S.literal.text)}
if(!o||!p)continue;let l=Z(r,t.fileName)||f.policy.generated_components.some(T=>T.name===n.name?.text&&T.selector===o&&xe(t.fileName)===xe(W.default.resolve(u,T.
file))),h=yt(t.fileName)&&/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(t.fileName.replaceAll("\\","/")),y=!!s&&!t.isDeclarationFile&&!yt(t.fileName)&&
be(t.fileName)&&!W.default.relative(u,t.fileName).split(W.default.sep).some(T=>Kt.has(T.toLowerCase()))&&te.some(T=>Z(T,t.fileName)),x=l?"generated":h?"angular":
y?"application":yt(t.fileName)?"external":"unknown",w=We(t.fileName)?"inside":y?"outside":"not-applicable",k=x==="application"&&w==="outside"?i.unchecked_local_components??
"error":x==="generated"||x==="angular"||x==="application"?"allow":"error";Ht.push({file:t.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:p,node:n,ownership:x,
inspection:w,usage:k})}for(let t of f.policy.generated_components)Ht.some(n=>n.ownership==="generated"&&xe(n.file)===xe(W.default.resolve(u,t.file))&&n.selector===
t.selector&&n.name===t.name)||Ht.push({...t,ownership:"generated",inspection:"not-applicable",usage:"allow"});function ki(t){return Et(t).some(n=>e.default.isCallExpression(
n.expression)&&$e(n.expression.expression,t.getSourceFile(),M)==="Pipe")?!0:t.members.some(n=>{if(!e.default.isPropertyDeclaration(n)||pe(n.name)!=="\u0275pipe"||
!n.type||!e.default.isTypeReferenceNode(n.type))return!1;let s=n.type.typeName;if(e.default.isIdentifier(s))return $e(s,t.getSourceFile(),M)==="\u0275\u0275PipeDeclaratio\
n";if(e.default.isQualifiedName(s)&&e.default.isIdentifier(s.left)){for(let o of t.getSourceFile().statements)if(e.default.isImportDeclaration(o)&&e.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&e.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===s.left.text&&s.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let Ei=new Map(Ht.filter(t=>t.node).map(t=>[t.node,t]));
function On(t){for(let n of Et(t)){let s=n.expression;if(e.default.isCallExpression(s)&&$e(s.expression,t.getSourceFile(),M)==="NgModule")return s}}function Ti(t){
if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t)||e.default.isNonNullExpression(t))return t.expression;
if(!e.default.isCallExpression(t)||t.arguments.length!==1||$e(t.expression,t.getSourceFile(),M)!=="forwardRef")return;let n=Nn(t.arguments[0]);if(!e.default.isArrowFunction(
n)&&!e.default.isFunctionExpression(n))return;if(!e.default.isBlock(n.body))return n.body;let[s]=n.body.statements;if(n.body.statements.length===1&&e.default.isReturnStatement(
s))return s.expression}function Ci(t){if(t){if(e.default.isVariableDeclaration(t))return t.initializer;if(e.default.isExportAssignment(t)&&!t.isExportEquals)return t.
expression}}function lt(t,n,s=new Set,o=[],p=!1){if(s.has(t)){p&&(n.incompleteModule=!0);return}let l=new Set(s).add(t);if(e.default.isArrayLiteralExpression(t)||
e.default.isTupleTypeNode(t)){for(let I of t.elements)lt(e.default.isSpreadElement(I)?I.expression:I,n,l,o,p);return}let h=Ti(t);if(h){lt(h,n,l,o,p);return}if(p&&
e.default.isCallExpression(t)&&e.default.isPropertyAccessExpression(t.expression)){let I=t.expression.expression,P=Gt(M.getSymbolAtLocation(I)),z=M.getTypeAtLocation(
t).getProperty("ngModule"),q=z&&M.getTypeOfSymbolAtLocation(z,t).getConstructSignatures();if(P&&q?.length===1&&q[0].getReturnType().getSymbol()===P){lt(I,n,l,o,
p);return}}if(t.kind===e.default.SyntaxKind.NeverKeyword)return;let y=e.default.isTypeQueryNode(t)?t.exprName:e.default.isTypeReferenceNode(t)?t.typeName:t,x=Gt(
e.default.isIdentifier(y)||e.default.isPropertyAccessExpression(y)?B.symbol(y):M.getSymbolAtLocation(y)),w=x?.valueDeclaration??x?.declarations?.[0],k=Ci(w);if(k){
lt(k,n,l,o,p);return}if(!x||!w||!e.default.isClassDeclaration(w)){p&&(n.incompleteModule=!0);return}let T=Ei.get(w),A=yt(w.getSourceFile().fileName)?wi(y,x):[];
if(T){let I=n.declarations.get(T)??[];for(let P of A)I.push({module:P.surface.specifier.text,export:P.export});for(let P of o)for(let z of M.getExportsOfModule(
P.module))Gt(z)===x&&I.push({module:P.specifier.text,export:z.name});n.declarations.set(T,I);return}let S=[...o,...A.map(I=>I.surface)];for(let I of w.members)if(e.default.
isPropertyDeclaration(I)&&pe(I.name)==="\u0275mod"&&I.type&&e.default.isTypeReferenceNode(I.type)){let P=I.type.typeArguments?.[3];P?lt(P,n,l,S,p):p&&(n.incompleteModule=
!0);return}let C=On(w);if(C){let I=C.arguments[0];if(!I)return;let P=nt(I,B),z=P?.get("exports");z?lt(z,n,l,S,!0):P||(n.incompleteModule=!0);return}p&&!ki(w)&&(n.
incompleteModule=!0)}let Ai=()=>({declarations:new Map,incompleteModule:!1}),Li=new Map;for(let t of Ce.getSourceFiles())if(!(t.isDeclarationFile||yt(t.fileName)))
for(let n of $t(t)){let s=On(n)?.arguments[0],o=s&&nt(s,B),p=o?.get("declarations");if(!p)continue;let l=Ai();lt(p,l,void 0,void 0,!0);let h=[...l.declarations.
keys()],y=o?.get("imports");y&&lt(y,l,void 0,void 0,!0);for(let x of h)x.node&&Li.set(x.node,l)}let Pi=new Map;function Di(t,n){let s=Pi.get(t);if(s)return s;let o=n?.
get("imports"),p=Li.get(t),l=p??Ai();o&&!p&&lt(o,l);let h=Ei.get(t);!p&&h?.kind==="component"&&l.declarations.set(h,[]);let y=n?.get("standalone");return!p&&y&&
B.evaluate(y).values.includes(!1)&&(l.incompleteModule=!0),Pi.set(t,l),l}let Ni=new ne.SelectorMatcher,Ii=new Map;for(let t of Ht)try{let n=ne.CssSelector.parse(
t.selector);Ni.addSelectables(n,t),t.node&&Ii.set(t.node,n)}catch{We(t.file)&&j(t.file,"parse-error",`Invalid Angular selector ${t.selector}.`)}let jn="Check th\
e template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function Vi(t,n,s=!1){let o=(0,ne.createCssSelectorFromNode)(
t),p=new Set,l=!1;return Ni.match(o,(h,y)=>{y.kind==="directive"&&y.ownership==="angular"&&h.element&&h.element===o.element&&n?.declarations.get(y)?.some(x=>/^@angular\/(core|common|forms|router)$/.
test(x.module))&&(l=!0),(n?.declarations.has(y)||!y.node||s&&(y.inspection==="inside"||y.ownership!=="application"))&&p.add(y)}),{matches:p,angularElement:l}}let dn=new Set,
Ri=new Set,it=new Set,pn=new Map,Bn=new Map,Wn=new Set,Kn=new Set,Mi=new Map;function Me(t,n,s,o,p){j(t,"unresolved",o,n,s,"warning",p)}function De(t,n,s,o,p="",l=b,h=it){
let y=new Set,x=new Set(et(t)),w=!!t.fragments,k={...l,separateLiteralValues:l.separateLiteralValues||!!(t.dynamic&&t.fragments),emit:A=>{let S=A;if(w){let I=/Concrete value (.+?) in /.
exec(A.message)?.[1]??"",P=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(I);(A.rule==="parse-error"||A.rule==="literal-token"&&!P||A.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(A.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(A.source)))&&(S={...A,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+A.message})}if(t.fragments){let I=A.source.slice(
A.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(A.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(I))){let z=s.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(A.source)?.[0]||n,q=S.rule==="literal-token"?/Concrete value (.+?) in /.exec(S.message)?.[1]:void 0,
$=q?`${z}:(dynamic expression; fixed ${q})`:`${z}:(dynamic expression)`;S={...S,source:l===b?`${o.text.slice(o.offset).split(`
`)[0]} :: ${$}`:$}}}let C=`${S.file}:${S.line}:${S.column}:${S.rule}:${S.message}:${S.source}`;t.dynamic&&w&&S.rule==="unresolved"||y.has(C)||(y.add(C),l.emit(S))}};
for(let A of t.values)if(w=!!t.fragments&&!x.has(A),!(A===Ae||A===null||A===void 0||typeof A=="boolean")&&!(w&&typeof A=="string"&&Wo.test(A))){if(Array.isArray(
A)){w=!1,De(pi.get(A)??{values:A,dynamic:!1,fragments:t.fragments,completeValues:x.has(A)?A:void 0},n,s,o,p,k,h);continue}if(typeof A=="object"){w=!1;for(let[S,
C]of Object.entries(A)){if(n==="class"){at(C)&&(0,ke.checkClasses)(S,o,k,h);continue}De(zt(C),"style",S,o,"",k,h)}}else n==="class"?(0,ke.checkClasses)(String(A),
o,k,h):n==="css"?(0,ke.checkCSS)(String(A),o,k):(0,ke.checkStyle)(s.replace(/^--%NS%/,"--"),String(A)+p,o,k)}let T=n==="class"&&t.classDomain&&To(t.classDomain,
{utilities:l.utilities,resolveComputed:A=>B.computedCallBody(A),isTrustedInputRead:A=>B.trustedInputRead(A),intrinsicRegExpTestIntact:B.classGuardIntact()});t.dynamic&&
!T&&l.emit(ze(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function Ne(t){for(;e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t);)t=t.expression;return t}function Oi(t){let n=M.getNonNullableType(M.getTypeAtLocation(
t));function s(p,l=0){if(l>32)return!1;let h=w=>s(w,l+1);if(p.isUnion())return p.types.every(h);if(p.isIntersection())return p.types.some(h);if(p.flags&e.default.
TypeFlags.TypeParameter){let w=M.getBaseConstraintOfType(p);return!!w&&h(w)}let y=p.getSymbol();return y?.name==="Element"&&y.declarations?.some(w=>{let k=w.getSourceFile().
fileName;return e.default.isInterfaceDeclaration(w)&&W.default.basename(k)==="lib.dom.d.ts"&&de.some(T=>Z(T,k))})?!0:(y&&y.flags&(e.default.SymbolFlags.Class|e.default.
SymbolFlags.Interface)?M.getDeclaredTypeOfSymbol(y):p).getBaseTypes()?.some(h)??!1}let o=M.getPropertyOfType(n,"animate")?.declarations;return!!o?.length&&s(n)&&
o.every(p=>{let l=p.getSourceFile().fileName;return e.default.isMethodSignature(p)&&W.default.basename(l)==="lib.dom.d.ts"&&de.some(h=>Z(h,l))})}function Qo(t,n){
a++;let s=new Map([["duration","animation-duration"],["delay","animation-delay"],["endDelay","animation-delay"],["easing","animation-timing-function"]]),o=!1;function p(D,L){
let O=s.get(D);if(O){o||=L.dynamic;for(let V of et(L))V==null||D==="duration"&&V==="auto"||(typeof V=="number"&&D!=="easing"?(0,ke.checkStyle)(O,V+"ms",n,b):typeof V==
"string"?(0,ke.checkStyle)(O,V,n,b):o=!0)}}let l={values:[],dynamic:!0},h={definite:!1,value:l};function y(D){let L=D.filter(O=>O!==void 0);if(L.length)return{definite:L.
length===D.length&&L.every(O=>O.definite),value:Ye(L.map(O=>O.value))}}function x(D){for(;!e.default.isStatement(D);){if(e.default.isFunctionLike(D)||e.default.
isSourceFile(D))return;D=D.parent}return D}function w(D){return e.default.isBinaryExpression(D)&&(D.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken||
D.operatorToken.kind===e.default.SyntaxKind.BarBarToken||D.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken)}function k(D,L,O){let V=x(L),v=V&&
x(D)?.parent===V.parent&&(e.default.isBlock(V.parent)||e.default.isSourceFile(V.parent))?V.parent:void 0,R=new Map,_=new Set;function Q(ve,jt){return _.size>=128||
_.has(ve)||B.exported(ve)?!1:(_.add(ve),B.references(ve).every(Xe=>{let ge=B.accessUse(Xe);for(;!he(Ne(ge),M)&&(e.default.isConditionalExpression(ge.parent)&&ge.
parent.condition!==ge||w(ge.parent));)ge=B.accessUse(ge.parent);let ht=x(ge),St=!!V&&!!v&&ht?.parent===v;if(St&&ht.pos>=V.end)return!0;let ot=Ne(ge);if(B.written(
ge)){let xt=ge.parent,si=he(ot,M),ri=O?ot===Xe?"value":void 0:si&&Ne(si.receiver)===Xe?si.name:void 0;if(!jt||!St||!e.default.isExpressionStatement(ht)||!e.default.
isBinaryExpression(xt)||xt.operatorToken.kind!==e.default.SyntaxKind.EqualsToken||Ne(ht.expression)!==xt||ri===void 0)return!1;if(ht===V)return xt.right.pos<=L.
pos&&L.end<=xt.right.end;let fo=R.get(ri);return(!fo||fo.pos<xt.right.pos)&&R.set(ri,xt.right),!0}if(O)return!0;if(e.default.isPropertyAccessExpression(ot)||e.default.
isElementAccessExpression(ot))return!(e.default.isCallExpression(ge.parent)&&ge.parent.expression===ge);let Ke=ge.parent;if(e.default.isSpreadAssignment(Ke))return!0;
if(e.default.isVariableDeclaration(Ke)&&e.default.isIdentifier(Ke.name)&&Ke.initializer===ge&&e.default.isVariableDeclarationList(Ke.parent)&&Ke.parent.flags&e.default.
NodeFlags.Const)return Q(Ke,jt&&Ne(ge)===Xe);if(!e.default.isCallExpression(Ke)||Ke.arguments[1]!==ge)return!1;let dt=he(Ne(Ke.expression),M);return dt?.name===
"animate"&&Oi(dt.receiver)}))}if(!Q(D,!0))return;let re=D.initializer&&Ne(D.initializer);if(!(!O&&R.size&&(!re||!e.default.isObjectLiteralExpression(re)||re.properties.
some(ve=>e.default.isGetAccessorDeclaration(ve)||e.default.isSetAccessorDeclaration(ve)))))return R}let T=128,A=new Map,S=!1,C=[],I=new Map;function P(D){let L=$(
D,!0);return L.dynamic&&C.push(D),L}function z(D){let L=B.symbol(D);L&&L.flags&e.default.SymbolFlags.Alias&&(L=M.getAliasedSymbol(L));let O=L?.valueDeclaration;
return O&&e.default.isVariableDeclaration(O)&&e.default.isVariableDeclarationList(O.parent)?O:void 0}function q(D,L){for(;D!==L;){let O=B.accessUse(D);if(Ne(O)!==
D)return!1;let V=O.parent;if(e.default.isPrefixUnaryExpression(V))return V.operator===e.default.SyntaxKind.ExclamationToken;if(!e.default.isBinaryExpression(V)||
V.operatorToken.kind!==e.default.SyntaxKind.AmpersandAmpersandToken&&V.operatorToken.kind!==e.default.SyntaxKind.BarBarToken)return!1;D=V}return!0}function $(D,L=!1){
return--T<0?l:B.evaluate(D,new Set,O=>{if(e.default.isConditionalExpression(O))return fi(P(O.condition),()=>$(O.whenTrue),()=>$(O.whenFalse));if(e.default.isIdentifier(
O)){let R=z(O)??B.symbol(O)?.valueDeclaration;if(!R)return O.text==="undefined"?void 0:l;let _=q(O,L&&D?Ne(D):void 0),Q=A.get(R);if(Q!==void 0)return Q==="falsy"&&
!_?(S=!0,l):zt(Q===!0);let re=l;if(e.default.isVariableDeclaration(R))if(R.parent.flags&e.default.NodeFlags.Const)re=$(R.initializer,_);else{let ve=k(R,O,!0);ve&&
(re=$(ve.get("value")??R.initializer))}return(re.dynamic||re.values.length>1)&&M.getTypeAtLocation(O).flags&e.default.TypeFlags.BooleanLike&&C.push(R),re}if(e.default.
isArrayLiteralExpression(O)||e.default.isObjectLiteralExpression(O)||e.default.isCallExpression(O))return l;let V=he(O,M);if(!V)return;if(V.name===void 0)return l;
let v=H(V.receiver,V.name,!0,O);return v?v.definite?v.value:Ye([v.value,zt(void 0)]):zt(void 0)})}function H(D,L,O=!1,V=D){if(--T<0)return h;if(D=Ne(D),e.default.
isIdentifier(D)){let v=z(D);if(v?.initializer&&!(M.getTypeAtLocation(D).flags&e.default.TypeFlags.NumberLike)){if(!(v.parent.flags&e.default.NodeFlags.Const))return h;
let R=Ne(v.initializer);if(e.default.isIdentifier(R))return H(R,L,O,V);let _=k(v,V,!1);if(!_)return h;let Q=_.get(L);return Q?{definite:!0,value:$(Q)}:H(R,L,O,V)}}
if(e.default.isConditionalExpression(D)||w(D)&&D.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken){let[v,R,_]=e.default.isConditionalExpression(
D)?[D.condition,D.whenTrue,D.whenFalse]:[D.left,D.right,void 0],Q=C.length,re=S,ve=P(v),jt=new Set(C.slice(Q)),Xe=Ve(ve.values),ge=[],ht=T;(ve.dynamic||Xe.some(
Boolean))&&ge.push(H(R,L,O,V));let St=T;(ve.dynamic||Xe.some(dt=>!dt))&&ge.push(_?H(_,L,O,V):void 0);let ot=Math.min(ht-St,St-T);for(let dt of jt)I.set(dt,(I.get(
dt)??0)+ot);let Ke=y(ge);return Ke||(C.length=Q,S=re),Ke}if(w(D)){let v=Ne(D.left),R=e.default.isIdentifier(v)?z(v):void 0,_=R?.initializer&&R.parent.flags&e.default.
NodeFlags.Const?Ne(R.initializer):v;if(e.default.isObjectLiteralExpression(_))return H(v,L,O,V)}if(e.default.isObjectLiteralExpression(D)){let v;for(let R=D.properties.
length-1;R>=0;R--){let _=D.properties[R],Q;if(e.default.isSpreadAssignment(_))Q=H(_.expression,L,!0,_.expression);else{let re=e.default.isComputedPropertyName(_.
name)?Qe(_.name.expression,M):pe(_.name);re===void 0?Q=h:re===L&&(Q={definite:!0,value:$(e.default.isPropertyAssignment(_)?_.initializer:e.default.isShorthandPropertyAssignment(
_)?_.name:void 0)})}if(Q&&(v=v?{definite:Q.definite,value:Ye([Q.value,v.value])}:Q,v.definite))break}return v}return O?h:L==="duration"?{definite:!0,value:$(D)}:
void 0}function le(D){if(e.default.isParameter(D)&&D.questionToken)return!1;if(!M.isTypeAssignableTo(M.getUndefinedType(),M.getBooleanType()))return!0;if(e.default.
isParameter(D)||!D.initializer)return!1;let L=Ne(D.initializer);return L.kind===e.default.SyntaxKind.TrueKeyword||L.kind===e.default.SyntaxKind.FalseKeyword||e.default.
isPrefixUnaryExpression(L)&&L.operator===e.default.SyntaxKind.ExclamationToken}function G(D){T=128,S=!1,C.length=0,I.clear();let L=H(t,D);if(S)return h;let O=new Set,
V=new Set;for(let re of C)O.has(re)&&V.add(re),O.add(re);if(T>=0&&(!L||!V.size))return L;let R=(T<0?[...new Set([...O,...I.keys()])].sort((re,ve)=>(I.get(ve)??0)-
(I.get(re)??0)):[...V]).find(re=>(e.default.isVariableDeclaration(re)||e.default.isParameter(re))&&e.default.isIdentifier(re.name)&&!!(M.getTypeAtLocation(re.name).
flags&e.default.TypeFlags.BooleanLike)&&!B.references(re).some(ve=>B.written(B.accessUse(ve))));if(!R||A.size>=4)return h;A.set(R,!0);let _=G(D);A.set(R,le(R)?!1:
"falsy");let Q=G(D);return A.delete(R),y([_,Q])}for(let D of s.keys()){let L=G(D);L&&p(D,L.value)}o&&E(ze(n,"unresolved","warning","Cannot fully resolve Element\
.animate timing. Known literal branches were inspected.","Check the timing against the active motion tokens and the reduced-motion preference."))}function Ze(t,n,s=0){
if(!t||s>40)return{values:[],dynamic:!0};let o=p=>Ze(p,n,s+1);switch(Bo.get(t.constructor)){case"ASTWithSource":return o(t.ast);case"PrefixNot":{let p=o(t.expression);
return{values:Ve(p.values).filter(l=>l!==Ae).map(l=>!l),dynamic:p.dynamic}}case"LiteralPrimitive":return{values:[t.value],dynamic:!1};case"LiteralArray":{let p=t.
expressions.map(o),l=p.flatMap(h=>h.values);return pi.set(l,Ye(p)),{values:[l],dynamic:p.some(h=>h.dynamic),fragments:p.some(h=>h.fragments)}}case"LiteralMap":{
let p={},l=!1,h=!1;return t.keys.forEach((y,x)=>{let w=o(t.values[x]);p[y.key]=zo(w),l||=w.dynamic,h||=!!w.fragments}),{values:[p],dynamic:l,fragments:h}}case"C\
onditional":return fi(o(t.condition),()=>o(t.trueExp),()=>o(t.falseExp));case"Call":{let p=t.receiver;if(p instanceof ne.PropertyRead&&(p.receiver instanceof ne.ImplicitReceiver||
p.receiver instanceof ne.ThisReceiver)){let l=n.get(p.name);if(l&&e.default.isPropertyDeclaration(l.parent)&&!t.args.length)return B.computedMemberValue(l.parent);
if(l&&e.default.isMethodDeclaration(l.parent))return B.methodValue(l.parent,t.args.map(o))}return{values:[],dynamic:!0}}case"Binary":{let p=o(t.left);if(["||","\
??","&&"].includes(t.operation))return Dn(p,()=>o(t.right),t.operation);let l=o(t.right);return t.operation==="+"?mi(p,l):{values:[],dynamic:!0}}case"PropertyRe\
ad":if((t.receiver instanceof ne.ImplicitReceiver||t.receiver instanceof ne.ThisReceiver)&&n.has(t.name)){let p=n.get(t.name);return e.default.isPropertyDeclaration(
p.parent)?B.declarationValue(p.parent):B.evaluate(p)}return{values:[],dynamic:!0};case"Interpolation":{let p=t.expressions.map(o);return{values:[...t.strings.filter(
l=>l.trim()),...p.flatMap(l=>l.values)],dynamic:!0,fragments:!0}}default:return{values:[],dynamic:!0}}}function _t(t,n,s=new Set){if(s.has(t))return;if(s.add(t),
e.default.isStringLiteralLike(t))return t.text===n?t:void 0;if(e.default.isArrayLiteralExpression(t))for(let l of t.elements){let h=_t(e.default.isSpreadElement(
l)?l.expression:l,n,s);if(h)return h}if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return _t(t.expression,
n,s);let o=B.symbol(t);o&&o.flags&e.default.SymbolFlags.Alias&&(o=M.getAliasedSymbol(o));let p=o?.valueDeclaration;if(p&&e.default.isVariableDeclaration(p)&&p.initializer)
return _t(p.initializer,n,s)}function ji(t){let n=t.getText().slice(1,-1),s=[],o=0;for(;o<n.length;){let l=o;if(n[o]!=="\\"){s.push(l),o+=n[o]==="\r"&&n[o+1]===
`
`?2:1;continue}o++;let h=n[o++];if(h===`
`||h==="\r"){h==="\r"&&n[o]===`
`&&o++;continue}if(h==="x")o+=2;else if(h==="u")if(n[o]==="{"){let y=n.indexOf("}",o),x=Number.parseInt(n.slice(o+1,y),16);o=y<0?n.length:y+1,x>65535&&s.push(l)}else
o+=4;s.push(l)}let p=t.getStart()+1;return l=>p+(s[l]??n.length)}function Ft(t,n=new Set){if(n.has(t))return[];if(n=new Set(n).add(t),e.default.isArrayLiteralExpression(
t))return t.elements.flatMap(l=>Ft(e.default.isSpreadElement(l)?l.expression:l,n));if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.
isSatisfiesExpression(t))return Ft(t.expression,n);let s=B.symbol(t);s&&s.flags&e.default.SymbolFlags.Alias&&(s=M.getAliasedSymbol(s));let o=s?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer)return Ft(o.initializer,n);if(e.default.isBinaryExpression(t)&&t.operatorToken.kind===e.default.SyntaxKind.
PlusToken){let l=[...Ft(t.left,n),...Ft(t.right,n)];if(l.length&&l.every(h=>{if(h.fragments)return!1;try{return kt.default.parse(h.value),!0}catch{return!1}}))return l}
let p=B.evaluate(t);return Te(p).map(l=>({value:l,expression:t,fragments:p.fragments}))}let Bi=new Set,Un=new Map;async function zn(t){if(We(t))return!0;if(Un.has(
t))return Un.get(t);let s=await X(t)!==void 0;return Un.set(t,s),s&&dn.add(t),s}function Zo(t,n){let s=t.node;if(!s)return t.kind==="component";let o=pt(s,M),p=o?
nt(o.expression,B)?.get("inputs"):void 0;if(p&&Te(B.evaluate(p)).some(l=>l.split(":").at(-1)?.trim()===n))return!0;for(let l of s.members){if(e.default.isPropertyDeclaration(
l)&&["\u0275cmp","\u0275dir"].includes(pe(l.name)??"")&&l.type&&e.default.isTypeReferenceNode(l.type)){let h=l.type.typeArguments?.[3];if(h&&e.default.isTypeLiteralNode(
h)){for(let y of h.members)if(e.default.isPropertySignature(y)&&y.type&&(e.default.isLiteralTypeNode(y.type)&&e.default.isStringLiteral(y.type.literal)&&y.type.
literal.text===n||e.default.isTypeLiteralNode(y.type)&&y.type.members.some(x=>e.default.isPropertySignature(x)&&pe(x.name)==="alias"&&x.type&&e.default.isLiteralTypeNode(
x.type)&&e.default.isStringLiteral(x.type.literal)&&x.type.literal.text===n)))return!0}}for(let h of Et(l)){let y=e.default.isCallExpression(h.expression)?h.expression:
void 0;if($e(y?.expression??h.expression,s.getSourceFile(),M)!=="Input")continue;if(((y?B.evaluate(y.arguments[0]).values:[]).flatMap(k=>typeof k=="string"?[k]:
k&&typeof k=="object"&&!Array.isArray(k)&&typeof k.alias=="string"?[k.alias]:[])[0]??pe(l.name))===n)return!0}if(e.default.isPropertyDeclaration(l)&&l.initializer&&
e.default.isCallExpression(l.initializer)){let h=l.initializer.expression;if($e(h,s.getSourceFile(),M)==="input"||e.default.isPropertyAccessExpression(h)&&h.name.
text==="required"&&$e(h.expression,s.getSourceFile(),M)==="input"){let x=l.initializer.arguments.at(-1);if(((x?B.evaluate(x).values.flatMap(k=>k&&typeof k=="obj\
ect"&&!Array.isArray(k)&&typeof k.alias=="string"?[k.alias]:[]):[])[0]??pe(l.name))===n)return!0}}}return!1}let Wi=new Map;function fn(t,n,s,o,p=new Map,l,h,y=it,x,w=!1){
let k=(0,ne.parseTemplate)(s,Ut(u,t),{preserveWhitespaces:!1});if(a++,k.errors?.length){for(let C of k.errors)j(t,"parse-error",C.msg,n,h?h(C.span.start.offset):
o+C.span.start.offset);return}U?.template(k.nodes,J(t,n,s,h??(C=>o+C),["Angular message"]),p,(C,I)=>(0,Ie.templateOpeningContext)(s.slice(C,I)),M,gi);let T=x?Wi.
get(x)??new Set:new Set;x&&Wi.set(x,T);let A=new Set;function S(C,I){if(!C||typeof C!="object"||A.has(C))return;A.add(C);let P=C.startSourceSpan,z=P?[...I,s.slice(
P.start.offset,P.end.offset)]:I,q=$=>{let H=$.rule==="unapproved-component"?(0,Ie.withBaselineSubject)($,"Angular declaration",$.message):$;b.emit(H.severity===
"error"?(0,Ie.withBaselineContext)(H,"Template",...z.map(Ie.templateOpeningContext)):H)};if((C.name||C.tagName)&&C.attributes&&C.inputs){let $=C.name??"ng-templ\
ate",H=C.name||C.tagName==="ng-template"?C.attributes:[],le=C.name||C.tagName==="ng-template"?C.inputs:[],G=v=>{let R=v.sourceSpan?.start?.offset??C.sourceSpan?.
start?.offset??0;return N(t,n,h?h(R):o+R)},D=s.slice(C.startSourceSpan?.start?.offset??C.sourceSpan.start.offset,C.startSourceSpan?.end?.offset??C.sourceSpan.end.
offset),L={...b,emit:v=>q({...v,source:`${D} :: ${v.source}`})};for(let v of H)v.name==="stroke-width"&&ya(C)||(v.name==="class"&&(0,ke.checkClasses)(v.value,G(
v),L,y),v.name==="style"&&(0,ke.checkCSS)(v.value,G(v),L),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(v.name)||
["width","height"].includes(v.name)&&cn.hasElement($,[]))&&(0,ke.checkStyle)(v.name,v.value,G(v),L));let{matches:O,angularElement:V}=w?{matches:new Set,angularElement:!1}:
Vi(C,l,!x);if(!w){for(let v of O){a++;let R=D;if(v.ownership==="application"&&v.inspection==="outside"){if(T.has(v))continue;T.add(v);let _=Ut(u,v.file),Q=v.usage===
"warning"?"warning":"error";q({...ze(G(C),"unchecked-local-component",Q,`Angular ${v.kind} ${v.name} in ${_} matches ${v.selector}. Its declaration is outside c\
hecks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(_)} or its directory to checks.source_roots to inspect the component body.`,R),component:{
name:v.name,declaration:_,selector:v.selector,ownership:"application",inspection:"outside",usage:Q}})}else if(v.usage==="error"){let _=l?.declarations.get(v)??[];
if(v.ownership==="external"&&_.some(Yo))continue;let Q=_[0];q(ze(G(C),"unapproved-component","error",`Unapproved Angular ${v.kind} ${v.name} (${Q?.module??"unkn\
own module"}:${Q?.export??v.name}) matches ${v.selector}.`,v.ownership==="external"&&Q?"Approve the exported identity and module with a reason, or use a generat\
ed/local component.":jn,s.slice(C.sourceSpan.start.offset,C.sourceSpan.end.offset)))}}!cn.hasElement($,[])&&!["ng-template","ng-content"].includes($)&&!V&&![...O].
some(v=>v.kind==="component")&&q(ze(G(C),"unapproved-component","error",`Unknown custom element ${$}; its Angular identity cannot be approved.`,jn,s.slice(C.sourceSpan.
start.offset,C.sourceSpan.end.offset)))}for(let v of le)if(v.type===3)De(Ze(v.value,p),"style",v.name,G(v),v.unit??"",L,y);else if(v.type===2){let R=Ze(v.value,
p);(R.dynamic||R.values.some(at))&&De({values:[v.name],dynamic:!1},"class","",G(v),"",L,y)}else v.name==="class"||v.name==="ngClass"?De(Ze(v.value,p),"class","",
G(v),"",L,y):v.name==="style"||v.name==="ngStyle"?De(Ze(v.value,p),v.name==="ngStyle"?"style":"css","",G(v),"",L,y):(["width","height"].includes(v.name)&&cn.hasElement(
$,[])&&(v.type===1||v.type===0&&![...O].some(R=>R.kind==="component"||Zo(R,v.name)))||v.type===1&&["fill","stroke","opacity","font-size","stroke-width"].includes(
v.name))&&De(Ze(v.value,p),"style",v.name,G(v),"",L,y)}for(let $ of["children","branches","cases","nodes"])if(Array.isArray(C[$]))for(let H of C[$])S(H,z);for(let $ of[
"empty","placeholder","loading","error"])C[$]&&S(C[$],z)}for(let C of k.nodes)S(C,[])}async function $n(t,n){let s=W.default.resolve(W.default.dirname(t),n);if(Z(
r,s)||W.default.relative(u,s).split(W.default.sep).some(p=>Kt.has(p))){j(t,"source-error",`External template/style points into excluded output: ${n}.`);return}let o=await X(
s);if(o!==void 0)return dn.add(s),{file:s,text:o}}function qn(t,n=new Set){if(!t)return"scoped";if(n.has(t))return"unknown";if(n=new Set(n).add(t),e.default.isParenthesizedExpression(
t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return qn(t.expression,n);if(e.default.isPropertyAccessExpression(t)&&$e(t.expression,t.getSourceFile(),
M)==="ViewEncapsulation"){if(t.name.text==="None")return"global";if(t.name.text==="Emulated")return"scoped";if(t.name.text==="ShadowDom")return"shadow"}if(e.default.
isNumericLiteral(t))return t.text==="2"?"global":t.text==="3"?"shadow":t.text==="0"?"scoped":"unknown";if(e.default.isIdentifier(t)){let s=M.getSymbolAtLocation(
t);s&&s.flags&e.default.SymbolFlags.Alias&&(s=M.getAliasedSymbol(s));let o=s?.valueDeclaration;if(o&&e.default.isVariableDeclaration(o)&&o.initializer&&e.default.
isVariableDeclarationList(o.parent)&&o.parent.flags&e.default.NodeFlags.Const)return qn(o.initializer,n)}return"unknown"}function Hn(t){let n=new Set;for(;!n.has(
t);){if(n.add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(t)||e.default.isNonNullExpression(t)||
e.default.isSatisfiesExpression(t)){t=t.expression;continue}let s=e.default.isIdentifier(t)&&B.symbol(t)?.valueDeclaration;if(s&&e.default.isVariableDeclaration(
s)&&s.initializer){t=s.initializer;continue}break}return t}function Oe(t){let n=M.getTypeAtLocation(t);if((n.isUnion()?n.types:[n]).some(l=>["setProperty","cssT\
ext"].some(h=>M.getPropertyOfType(l,h)?.declarations?.some(y=>{let x=y.getSourceFile().fileName;return W.default.basename(x)==="lib.dom.d.ts"&&de.some(w=>Z(w,x))}))))
return!0;let o=Hn(t);if(o!==t)return Oe(o);let p=he(t,M);return p?.name==="style"&&Ge(p.receiver)}function Ge(t){let n=M.getTypeAtLocation(t);if((n.isUnion()?n.
types:[n]).some(p=>M.getPropertyOfType(p,"setAttribute")?.declarations?.some(l=>{let h=l.getSourceFile().fileName;return W.default.basename(h)==="lib.dom.d.ts"&&
de.some(y=>Z(y,h))})))return!0;let o=Hn(t);return o!==t&&Ge(o)}function ct(t){let n=M.getTypeAtLocation(t);if(n.getSymbol()?.declarations?.some(p=>p.getSourceFile().
fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(M.typeToString(n)))return!0;let o=M.getSymbolAtLocation(e.default.
isPropertyAccessExpression(t)?t.name:t)?.valueDeclaration;if(o&&(e.default.isParameter(o)||e.default.isPropertyDeclaration(o))&&o.type&&e.default.isTypeReferenceNode(
o.type)&&e.default.isIdentifier(o.type.typeName)){let p=$o(o.type.typeName,o.getSourceFile());return p?.module==="@angular/core"&&p.export==="Renderer2"}return!1}
function Je(t,n){let s=M.getTypeAtLocation(t);if((s.isUnion()?s.types:[s]).some(l=>{let h=l.getSymbol();return!!h&&(!n||n.includes(h.name))&&!!h.declarations?.some(
y=>W.default.basename(y.getSourceFile().fileName)==="lib.dom.d.ts"&&de.some(x=>Z(x,y.getSourceFile().fileName)))}))return!0;let p=Hn(t);return p!==t&&Je(p,n)}function Ki(t){
if(Ge(t)||Je(t,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=M.getTypeAtLocation(
t);return(n.isUnion()?n.types:[n]).some(o=>{let p=o.getSymbol()?.name;return!!p&&p.startsWith("CSS")&&Je(t)})}function Gn(t,n=new Set){if(n.has(t))return!1;for(n=
new Set(n).add(t);e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isNonNullExpression(t);)t=t.expression;let s=B.symbol(t)?.valueDeclaration;
if(s&&e.default.isVariableDeclaration(s)&&e.default.isVariableDeclarationList(s.parent)&&s.parent.flags&e.default.NodeFlags.Const&&s.initializer)return Gn(s.initializer,
n);if(!e.default.isCallExpression(t))return!1;let o=he(t.expression,M);if(!o||!Je(o.receiver)||!o.name)return!1;let p=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!t.arguments[p]&&Qe(t.arguments[p],M)==="style"}function mn(t){let n=B.
symbol(t);return n?.name==="Object"&&!!n.declarations?.some(s=>de.some(o=>Z(o,s.getSourceFile().fileName)))}function Yt(t){let n=he(t.expression,M);if(n?.name!==
"assign"||!mn(n.receiver)||!B.nativeIntact("Object")||t.arguments.length<2||!Oe(t.arguments[0]))return;let s=[];for(let o of t.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(o))return;for(let p of o.properties){if(!e.default.isPropertyAssignment(p))return;let l=e.default.isComputedPropertyName(p.name)?Qe(p.
name.expression,M):pe(p.name);if(l===void 0)return;s.push({name:l,value:p.initializer})}}return s}let Pt=!1,_e=!1,_n=new Set,bt=new Map,gn=new Set,Ui=new Map,Qt=new Map,
Dt=new Map,hn=new Map,Zt=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),Jt=(t,n)=>{if(!(!t||!n||t.length*
n.length>128))return[...new Map(t.flatMap(s=>n.map(o=>{let p=new Set([...s,...o]);return[[...p].sort().join(" "),p]}))).values()]},yn=t=>{if(t!==Ae){if(typeof t==
"string")return[new Set(t.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(t)){if(Tt.has(t)){let n=t.map(yn);return n.every(s=>!!s)?n.flatMap(s=>s):
void 0}return t.reduce((n,s)=>Jt(n,yn(s)),[new Set])}return t&&typeof t=="object"?Object.entries(t).reduce((n,[s,o])=>{let p=zt(o),l=Ve(p.values),h=[];return(p.
dynamic||l.some(y=>!at(y)))&&h.push(new Set),(p.dynamic||l.some(at))&&h.push(...yn(s)),Jt(n,h)},[new Set]):[new Set]}},Xt=(t,n)=>{for(let s of n.selectors)t.selectors.
add(s);for(let s of n.optional)t.optional.add(s);t.classesUnknown||=n.classesUnknown,t.idUnknown||=n.idUnknown,t.classAlternatives=Jt(t.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(t.keyAlternatives=[...new Set([...t.keyAlternatives??[],...n.keyAlternatives])])},Yn=(t,n,s,o=!1)=>{let p=l=>{t.selectors.add(l),t.optional.
add(l)};if(n.startsWith("class.")){(s.dynamic||s.values.some(at))&&p("."+n.slice(6));let l=[];(s.dynamic||s.values.some(h=>!at(h)))&&l.push(new Set),(s.dynamic||
s.values.some(at))&&l.push(new Set(["."+n.slice(6)])),t.classAlternatives=Jt(t.classAlternatives,l)}else if(n==="class"||n==="ngClass"){let l=y=>{if(typeof y=="\
string")for(let x of y.split(/\s+/).filter(Boolean))p("."+x);else if(Array.isArray(y))for(let x of y)l(x);else if(y&&typeof y=="object")for(let[x,w]of Object.entries(
y))at(w)&&l(x)};for(let y of et(s))l(y);t.classesUnknown||=!!s.fragments||s.dynamic&&!o;let h=et(s).map(yn);t.classAlternatives=Jt(t.classAlternatives,!s.dynamic&&
!s.fragments&&h.every(y=>!!y)?h.flatMap(y=>y):void 0)}else if(n==="id"){for(let l of et(s))(typeof l=="string"||typeof l=="number")&&String(l)&&p("#"+l);t.idUnknown||=
s.dynamic||!!s.fragments}},Fn=new Map,zi=new Map,ft=t=>{let n=zi.get(t);return n||zi.set(t,n=Zt()),n},$i=[],Nt=new Map,Qn=new Map,bn=new Set,qi=new Set,en=(t,n,s=!1)=>{
if(_n.add(t),n||bn.add(t),n&&s){let o=hn.get(t)??new Set;o.add(n),hn.set(t,o)}},It=(t,n,s)=>t.set(n,t.has(n)?Ye([t.get(n),s]):s);b.customPropertyWrites=_n;let tn=(t,n)=>{
t.dynamic&&(b.customPropertyWrites="unknown");for(let s of Te(t))s.startsWith("--")&&(en(s),n&&!n.fragments&&bt.set(s,[...bt.get(s)??[],...Te(n)]))},Hi=t=>{t.dynamic&&
(b.customPropertyWrites="unknown");for(let n of Te(t))try{kt.default.parse(n).walkDecls(s=>{s.prop.startsWith("--")&&(en(s.prop),t.fragments||bt.set(s.prop,[...bt.
get(s.prop)??[],s.value]))})}catch{b.customPropertyWrites="unknown"}},mt=t=>{Pt=!0,Hi(t)},Gi=t=>{let n=t.parent;return!e.default.isVariableDeclaration(n)||!e.default.
isIdentifier(n.name)||B.exported(n)||n.initializer!==t||!e.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&e.default.NodeFlags.Const)?!1:B.references(
n).every(s=>{let o=s.parent;return(e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o))&&o.expression===s||e.default.isCallExpression(
o)&&o.arguments[0]===s&&!!Yt(o)})},Zn=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),_i=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[t]of c){let s=function(o){
if(e.default.isTypeNode(o))return;let p=he(o,M);if(p&&Gn(p.receiver)&&B.written(o)&&(_e=!0,Oo(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(p.name??"")?mt(Fi(o.parent)):b.customPropertyWrites="unknown"),p&&Ki(p.receiver)){if(M.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.
Unknown)&&(_e=!0,b.customPropertyWrites="unknown"),B.written(o)){let x=Oe(p.receiver)&&p.name!==void 0,w=Ge(p.receiver)&&p.name==="style";!x&&!w&&(_e=!0),Je(p.receiver,
["Attr"])&&(_e=!0,Gn(p.receiver)||(b.customPropertyWrites="unknown"))}let h=e.default.isCallExpression(o.parent)&&o.parent.expression===o,y=M.getTypeAtLocation(
o);y.getCallSignatures().length&&!Zn.has(p.name??"")&&!_i.has(p.name??"")&&(_e=!0,Je(p.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(b.customPropertyWrites="unknown")),!h&&y.getCallSignatures().length&&_i.has(p.name??"")&&(b.customPropertyWrites=
"unknown")}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.isCallExpression(o)||e.default.isNewExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Ki(o)){let h=o;for(;(e.default.isParenthesizedExpression(h.parent)||e.default.isAsExpression(h.
parent)||e.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let y=h.parent,x=(e.default.isPropertyAccessExpression(y)||e.default.isElementAccessExpression(
y))&&y.expression===h,w=e.default.isCallExpression(y)&&y.arguments.includes(h)&&(()=>{let T=he(y.expression,M),A=B.symbol(y.expression);return T&&Zn.has(T.name??
"")&&Je(T.receiver)||!!A&&Zn.has(A.name)&&!!A.declarations?.some(S=>W.default.basename(S.getSourceFile().fileName)==="lib.dom.d.ts")})(),k=e.default.isCallExpression(
y)&&y.arguments[0]===h&&Oe(h)&&!!Yt(y);!x&&!w&&!k&&!Gi(h)&&(_e=!0,b.customPropertyWrites="unknown")}if(p){let h=!!(M.getTypeAtLocation(p.receiver).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)),y=p.name,x=Oe(p.receiver),w=ct(p.receiver),k=Ge(p.receiver);if(y&&(["setProperty","removeProperty"].includes(y)&&(x||
h)||["setStyle","removeStyle"].includes(y)&&(w||h)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(y)&&(k||w||h))&&!(e.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(b.customPropertyWrites="\
unknown"),x&&y===void 0&&(b.customPropertyWrites="unknown"),x){let A=p.receiver.parent;(!(e.default.isPropertyAccessExpression(A)||e.default.isElementAccessExpression(
A))||A.expression!==p.receiver)&&(b.customPropertyWrites="unknown")}}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Oe(o)){let h=o;for(;(e.default.isParenthesizedExpression(h.parent)||e.default.isAsExpression(h.
parent)||e.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let y=h.parent;!((e.default.isPropertyAccessExpression(y)||e.default.isElementAccessExpression(
y))&&y.expression===h)&&!(e.default.isCallExpression(y)&&y.arguments[0]===h&&Yt(y))&&!Gi(h)&&(b.customPropertyWrites="unknown")}if(e.default.isCallExpression(o)){
let h=he(o.expression,M);if(h){let y=h.name,x=h.receiver;Je(x)&&M.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&(_e=!0,b.customPropertyWrites=
"unknown");let w=!!(M.getTypeAtLocation(x).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown));if(y&&["setProperty","removeProperty"].includes(y)&&(Oe(
x)||w)&&tn(B.evaluate(o.arguments[0]),y==="setProperty"&&Oe(x)?B.evaluate(o.arguments[1]):void 0),y&&["setStyle","removeStyle"].includes(y)&&(ct(x)||w)&&tn(B.evaluate(
o.arguments[1]),y==="setStyle"&&ct(x)?B.evaluate(o.arguments[2]):void 0),y&&["setAttribute","removeAttribute"].includes(y)&&(Ge(x)||ct(x)||w)){let k=B.evaluate(
o.arguments[ct(x)?1:0]);k.dynamic?b.customPropertyWrites="unknown":Te(k).includes("style")&&(y==="removeAttribute"?Pt=!0:Ge(x)||ct(x)?mt(B.evaluate(o.arguments[ct(
x)?2:1])):b.customPropertyWrites="unknown")}if(y&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(y)&&(Ge(x)||w)){let k=B.evaluate(o.arguments[y===
"toggleAttribute"?0:1]);k.dynamic?b.customPropertyWrites="unknown":Te(k).includes("style")&&(y==="setAttributeNS"?Ge(x)?mt(B.evaluate(o.arguments[2])):b.customPropertyWrites=
"unknown":Pt=!0)}if(y&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(y)&&(Ge(x)||w)&&(y==="removeAttributeNode"?Pt=!0:b.customPropertyWrites=
"unknown"),y&&["insertRule","replaceSync","replace"].includes(y)&&Je(x)&&(_e=!0,b.customPropertyWrites="unknown",Hi(B.evaluate(o.arguments[0]))),y&&Je(x,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(y)&&(_e=!0,y.startsWith("remove")?Pt=!0:b.customPropertyWrites="unk\
nown"),y==="assign"&&mn(x)&&o.arguments[0]&&Je(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&(_e=!0,b.customPropertyWrites="unknown"),
y==="assign"&&mn(x)&&o.arguments[0]&&Ge(o.arguments[0])){B.nativeIntact("Object")||(b.customPropertyWrites="unknown");for(let k of o.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(k)){b.customPropertyWrites="unknown";continue}for(let T of k.properties){if(!e.default.isPropertyAssignment(T)){b.customPropertyWrites=
"unknown";continue}let A=e.default.isComputedPropertyName(T.name)?Qe(T.name.expression,M):pe(T.name);A===void 0?b.customPropertyWrites="unknown":A==="style"&&mt(
B.evaluate(T.initializer))}}}if(y==="assign"&&mn(x)&&o.arguments[0]&&Oe(o.arguments[0])){let k=Yt(o);if(!k)b.customPropertyWrites="unknown";else for(let T of k)
if(T.name==="cssText")mt(B.evaluate(T.value));else if(T.name.startsWith("--")){en(T.name);let A=B.evaluate(T.value);A.fragments||bt.set(T.name,[...bt.get(T.name)??
[],...Te(A)])}}}}e.default.isDeleteExpression(o)&&e.default.isElementAccessExpression(o.expression)&&Oe(o.expression.expression)&&tn(B.evaluate(o.expression.argumentExpression));
let l=bi(o);if(l){let h=l.target,y=l.value,x=he(h,M);x&&Oe(x.receiver)&&x.name?.startsWith("--")&&tn({values:[x.name],dynamic:!1},y()),x?.name==="style"&&Ge(x.receiver)&&
mt(y()),x?.name==="cssText"&&Oe(x.receiver)&&mt(y()),e.default.isPropertyAccessExpression(h)&&h.name.text==="cssText"&&(Oe(h.expression)||M.getTypeAtLocation(h.
expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&mt(y()),e.default.isElementAccessExpression(h)&&Oe(h.expression)&&tn(B.evaluate(h.argumentExpression))}
e.default.forEachChild(o,s)};var Xo=s;if(!t.endsWith(".ts"))continue;let n=Ce.getSourceFile(t);n&&s(n)}let Yi=new Set,nn=!1;function on(t,n=new Map,s,o=!1){let p=(0,ne.parseTemplate)(
t,"custom-property-write-coverage");for(let k of p.styles)Yi.add(k);if((p.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(t))&&(nn=!0),p.errors?.length){b.
customPropertyWrites="unknown";return}let l=new Set,h=s&&pt(s,M),y=h&&nt(h.expression,B),x=s?Di(s,y):void 0;!o&&x?.incompleteModule&&(_e=!0,b.customPropertyWrites=
"unknown");function w(k,T=[],A=!1){if(!k||typeof k!="object"||l.has(k))return;l.add(k);let S=Zt(),C=new Map,I=!1,P=!1,z=!1,q=!1,$=typeof k.name=="string"&&k.name!==
"ng-container"&&k.name!=="ng-template",H=new Set;typeof k.name=="string"&&H.add(k.name);let le=(V,v)=>{en(V,s,o),It(C,V,v)},G=V=>{(V.dynamic||V.values.some(v=>typeof v!=
"string"))&&(I=!0,b.customPropertyWrites="unknown");for(let v of Te(V))try{kt.default.parse(v).walkDecls(R=>{R.prop.startsWith("--")&&le(R.prop,{values:[R.value],
dynamic:!1})})}catch{I=!0,b.customPropertyWrites="unknown"}};for(let V of $?k.attributes??[]:[]){if(V.name==="style"&&G({values:[V.value],dynamic:!1}),V.name===
"class")for(let v of V.value.split(/\s+/).filter(Boolean))H.add("."+v);V.name==="id"&&H.add("#"+V.value)}for(let V of $?k.inputs??[]:[]){if(V.type===2?Yn(S,"cla\
ss."+V.name,Ze(V.value,n)):["class","ngClass","id"].includes(V.name)&&Yn(S,V.name,Ze(V.value,n),Bo.get((V.value.ast??V.value).constructor)==="LiteralMap"),V.type===
3&&V.name.startsWith("--")){let v=Ze(V.value,n);le(V.name.replace(/^--%NS%/,"--"),{...v,values:v.values.map(R=>typeof R=="number"&&V.unit?`${R}${V.unit}`:R)})}else if(V.
name==="style")I=!0,b.customPropertyWrites="unknown",G(Ze(V.value,n));else if(V.name==="ngStyle"){I=!0,b.customPropertyWrites="unknown";let v=Ze(V.value,n);(v.dynamic||
!v.values.length||v.values.some(R=>!R||typeof R!="object"||Array.isArray(R)))&&(I=!0,b.customPropertyWrites="unknown");for(let R of v.values)if(R&&typeof R=="ob\
ject"&&!Array.isArray(R))for(let[_,Q]of Object.entries(R))_.startsWith("--")&&le(_,zt(Q))}(V.name==="class"||V.name==="ngClass"||V.type===2)&&(z=!0),V.name==="i\
d"&&(q=!0),P=z||q}let D={selectors:H,values:C,uncertainStyles:I,uncertainClasses:P,unknownClassNames:z,unknownId:q,ancestors:T,bindings:S,hostDetached:A};if(s){
if(o){Xt(ft(s),S);let V=Dt.get(s)??new Map;for(let[v,R]of C)It(V,v,R);Dt.set(s,V)}else if($){let V=Qt.get(s)??[];V.push(D),Qt.set(s,V)}}if(!o&&s&&k.attributes&&
k.inputs){let V=[...Vi(k,x).matches];V.some(R=>R.ownership==="application"&&R.inspection==="outside")&&(_e=!0,b.customPropertyWrites="unknown",D.uncertainStyles=
D.uncertainClasses=D.unknownClassNames=D.unknownId=!0);let v=V.filter(R=>R.node&&x?.declarations.has(R)&&!(R.ownership==="application"&&R.inspection==="outside"));
$&&v.length&&$i.push({owner:s,subject:D,matches:v,values:C,selectors:H,state:S})}let L=k.tagName==="ng-template"?[]:$?[...T,D]:T,O=A||k.tagName==="ng-template";
for(let V of["children","branches","cases","nodes"])if(Array.isArray(k[V]))for(let v of k[V])w(v,L,O);for(let V of["empty","placeholder","loading","error"])k[V]&&
w(k[V],L,O)}for(let k of p.nodes)w(k)}let Jn=new Map,Qi=new Set,Sn=new Set,Jo=(t,n)=>{try{(n?di.default.parse(t):kt.default.parse(t)).walkAtRules("property",s=>{
Sn.add(s.params.trim())})}catch{}},xn=!1,Zi=(t,n=!1,s=!1)=>{if(s&&Qi.add(t),Jn.has(t))return;let o=[];try{let p=n?di.default.parse(t):kt.default.parse(t);n&&p.walkAtRules(
l=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(l.name)&&(xn=!0)}),p.walkDecls(l=>{if(!l.prop.startsWith("--"))return;/\$|#\{/.
test(l.prop)&&(xn=!0);let h=l.parent?.type==="rule"?l.parent.selector:void 0,y=!0;for(let w=l.parent?.parent;w&&w.type!=="root";w=w.parent)(w.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(w.name))&&(y=!1);let x=y?h?.split(",").map(w=>w.trim()).filter(w=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(w)&&!!w)??[]:[];x.length||o.push({name:l.prop});
for(let w of x)o.push({name:l.prop,value:l.value,selector:w})}),p.walkAtRules("property",l=>{o.push({name:l.params.trim()}),Sn.add(l.params.trim())})}catch{xn=!0}
Jn.set(t,o)},vn=new Set,Vt=new Set,Rt=new Set,an=new Set;for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let s=Ce.getSourceFile(t);if(s)for(let o of $t(s)){let p=pt(
o,M);if(!p)continue;gn.add(o);let l=(T,A)=>{en(T,o,!0);let S=Dt.get(o)??new Map;It(S,T,A),Dt.set(o,S)};for(let T of o.members)for(let A of Et(T)){if(!e.default.
isCallExpression(A.expression))continue;let S=$e(A.expression.expression,s,M);if(S!=="HostBinding"){if(!S&&M.getTypeAtLocation(A.expression.expression).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)){b.customPropertyWrites="unknown";let $=ft(o);$.classesUnknown=$.idUnknown=!0}continue}let C=Si(A.expression,T);if(C.
dynamic){b.customPropertyWrites="unknown";let $=ft(o);$.classesUnknown=$.idUnknown=!0}let I=e.default.isPropertyDeclaration(T)?B.declarationValue(T):{values:[],
dynamic:!0},P=[...new Set(Te(C))],z=ft(o),q=[];for(let $ of P){let H=$,le=P.length>1?Zt():z;if(Yn(le,H,I),q.push(le),H.startsWith("style.--")){let[G,D]=H.slice(
6).split(".");l(G,{...I,dynamic:I.dynamic||C.dynamic||P.length>1,values:I.values.map(L=>typeof L=="number"&&D?`${L}${D}`:L)})}else if(H==="style"){b.customPropertyWrites=
"unknown";for(let G of Te(I))try{kt.default.parse(G).walkDecls(D=>{D.prop.startsWith("--")&&l(D.prop,{values:[D.value],dynamic:!1})})}catch{b.customPropertyWrites=
"unknown"}}}P.length>1&&q.some($=>$.selectors.size||$.classesUnknown||$.idUnknown)&&(z.keyAlternatives??=[]).push(q)}let h=nt(p.expression,B);if(!h){b.customPropertyWrites=
"unknown";continue}let y=new Map;for(let T of o.members){let A=pe(T.name);A&&e.default.isPropertyDeclaration(T)&&T.initializer?y.set(A,T.initializer):A&&e.default.
isMethodDeclaration(T)&&e.default.isIdentifier(T.name)&&y.set(A,T.name)}let x=h.get("template");if(x){let T=B.evaluate(x);T.dynamic&&(b.customPropertyWrites="un\
known");for(let A of Te(T))on(A,y,o)}let w=h.get("templateUrl");if(w){let T=B.evaluate(w);T.dynamic&&(b.customPropertyWrites="unknown");for(let A of Te(T)){let S=await $n(
t,A);S?(qi.add(S.file),on(S.text,y,o)):b.customPropertyWrites="unknown"}}let k=h.get("host");if(k){let T=B.evaluate(k);if(T.dynamic){b.customPropertyWrites="unk\
nown";let A=ft(o);A.classesUnknown=A.idUnknown=!0}for(let A of T.values)if(A&&typeof A=="object"&&!Array.isArray(A))for(let[S,C]of Object.entries(A)){if((S==="c\
lass"||S==="id")&&typeof C!="string"){let I=ft(o);S==="class"?I.classesUnknown=!0:I.idUnknown=!0}if((S==="class"||S==="id")&&typeof C=="string"){let I=Fn.get(o)??
new Set;if(S==="class")for(let P of C.split(/\s+/).filter(Boolean))I.add("."+P);else C&&I.add("#"+C);Fn.set(o,I)}S==="style"&&on(`<div style="${String(C).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,y,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(S)&&typeof C=="string"&&on(`<div ${S}="${C.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,y,o,!0)}}}}for(let[t,n]of c)t.endsWith(".html")&&!qi.has(t)&&on(n);for(let t of $i){let n=new Map;for(let o of t.
matches)for(let p of Fn.get(o.node)??[])t.selectors.add(p);for(let o of t.matches)if(o.kind==="directive")for(let[p,l]of Dt.get(o.node)??[])It(n,p,{...l,dynamic:!0,
classDomain:void 0});let s=Zt();Xt(s,t.state);for(let o of t.matches)Xt(s,ft(o.node));Object.assign(t.state,s);for(let o of t.matches){let p=new Map;for(let[h,y]of t.
values)It(p,h,{...y,dynamic:!0,classDomain:void 0});for(let[h,y]of n)It(p,h,y);let l=Nt.get(o.node)??[];l.push({id:{},values:p,selectors:new Set(t.selectors),state:s,
parent:t.owner,subject:t.subject}),Nt.set(o.node,l)}n.size&&Qn.set(t.values,n)}if(Pt)for(let t of _n)bn.add(t);let Ji=t=>!!t&&!t.dynamic&&t.values.length>0&&Ve(
t.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),Mt=t=>et(
t).filter(n=>typeof n=="string"||typeof n=="number").map(String),sn=t=>t?Ve(t.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!t.
fragments||Mt(t).includes(n)||!Wo.test(n)):[];for(let t of gn){let n=[],s={selectors:[":host"],host:!0};for(let[l,h]of Dt.get(t)??[])n.push({name:l,selector:":h\
ost",origin:s,values:sn(h),fragments:h.fragments,wholeValues:Mt(h),complete:!_e&&Ji(h)&&!(Nt.get(t)??[]).some(y=>y.values.has(l))&&!bn.has(l)&&[...hn.get(l)??[]].
every(y=>y===t)});let o=Qt.get(t)??[],p=new Set(o.flatMap(l=>[...l.selectors]));for(let l of p){let h=o.filter(x=>x.selectors.has(l)||x.uncertainClasses&&(l.startsWith(
".")||l.startsWith("#"))),y=new Set(h.flatMap(x=>[...x.values.keys()]));for(let x of y){let w=!_e&&h.length>0&&h.every(k=>!k.uncertainStyles&&!k.uncertainClasses&&
Ji(k.values.get(x)))&&!bn.has(x)&&!hn.get(x)?.size;for(let k of h){let T=k.values.get(x);n.push({name:x,selector:l,values:sn(T),complete:w,fragments:T?.fragments,
wholeValues:T?Mt(T):[],subjectSelectors:[...k.selectors],partialSubject:!0,subjectClassesUnknown:k.unknownClassNames,subjectIdUnknown:k.unknownId,subjectId:k.values,
origin:{subjectId:k.values,selectors:[...k.selectors]}})}}}for(let l of o)for(let h of l.ancestors)for(let[y,x]of[...h.values,...Qn.get(h.values)??[]])for(let w of l.
selectors)n.push({name:y,selector:w,values:sn(x),fragments:x.fragments,wholeValues:Mt(x),complete:!1,subjectSelectors:[...l.selectors],partialSubject:!0,subjectClassesUnknown:l.
unknownClassNames,subjectIdUnknown:l.unknownId,subjectId:l.values,inherited:!0,origin:{subjectId:h.values,selectors:[...h.selectors]}});for(let l of o)for(let[h,
y]of Qn.get(l.values)??[])for(let x of l.selectors)n.push({name:h,selector:x,values:sn(y),fragments:y.fragments,wholeValues:Mt(y),complete:!1,subjectSelectors:[
...l.selectors],subjectId:l.values,origin:{subjectId:l.values,selectors:[...l.selectors]}});Ui.set(t,n)}for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let s=Ce.
getSourceFile(t);if(s)for(let o of $t(s)){let p=pt(o,M);if(p?.kind!=="component")continue;let l=nt(p.expression,B),h=qn(l?.get("encapsulation"));(h==="scoped"||
h==="shadow")&&vn.add(o),h!=="unknown"&&Vt.add(o),h==="shadow"&&Rt.add(o),h==="unknown"&&an.add(o),h==="unknown"&&Me(t,n,l.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let y=new Set;pn.set(o,y);let x=[];Bn.set(o,x);let w=(T,A=!1)=>{x.push(
{css:T,scss:A}),Jo(T,A),h==="global"&&Zi(T,A,!0);for(let S of(0,ke.collectLocalClasses)(T,A))y.add(S),h==="global"&&it.add(S)},k=l?.get("styles");if(ce&&k&&B.evaluate(
k).dynamic&&(nn=!0),k)for(let T of Ft(k))!Z(r,T.expression.getSourceFile().fileName)&&await zn(T.expression.getSourceFile().fileName)&&w(T.value);for(let T of["\
styleUrl","styleUrls"]){let A=l?.get(T);if(A){ce&&B.evaluate(A).dynamic&&(nn=!0);for(let S of Te(B.evaluate(A))){let C=await $n(t,S);if(!C){nn=!0;continue}Mi.set(
C.file,C.text),(h==="global"?Kn:Wn).add(C.file),w(C.text,C.file.endsWith(".scss"))}}}}}for(let[t,n]of c)if(/\.(css|scss)$/.test(t)&&(!Wn.has(t)||Kn.has(t))){Zi(
n,t.endsWith(".scss"));for(let s of(0,ke.collectLocalClasses)(n,t.endsWith(".scss")))it.add(s)}for(let t of Kn)for(let n of(0,ke.collectLocalClasses)(Mi.get(t),
t.endsWith(".scss")))it.add(n);for(let t of pn.values())for(let n of it)t.add(n);let wn=ce&&W.default.resolve(u,ce.sourceRoot),Xn=ce&&wn!==void 0?Lo(ce,new Map(
[...c].filter(([t])=>/\.(css|scss)$/.test(t)).map(([t,n])=>[Ut(u,t),n])),[...Yi,...[...Bn.values()].flatMap(t=>t.map(n=>n.css))],b.customPropertyWrites,Sn,!nn&&
i.source_roots.some(t=>Z(W.default.resolve(u,t),wn))):void 0,Xi=new Map,eo=new Map,to=(t,n)=>{if(!t.parent)return!0;if(!(t.subject?.hostDetached||an.has(t.parent)))
return Rt.has(t.parent)?n:(n?eo:Xi).get(t.parent)};for(let t of[!1,!0]){let n=t?eo:Xi,s=!0;for(;s;){s=!1;for(let o of gn){if(n.has(o))continue;let p=(Nt.get(o)??
[]).map(h=>to(h,t)),l=p.every(h=>h===!0)?!0:p.every(h=>h===!1)?!1:void 0;l!==void 0&&(n.set(o,l),s=!0)}}}let no=new Set,io=new WeakMap,kn=(t,n,s)=>{if(n.keyAlternatives?.
length){let x=io.get(n.selectors);if(x)return x.flatMap(k=>kn(t,k,s));let w=[{...n,keyAlternatives:void 0}];for(let k of n.keyAlternatives){let T=[],A=!1;for(let S of w)
for(let C of k){if(T.length>=128){A=!0;continue}let I=Zt();Xt(I,S),Xt(I,C),I.keyBranch={},T.push(I)}if(w=T,A&&(b.customPropertyWrites="unknown",!no.has(s))){let S=s.
getSourceFile();Me(S.fileName,S.text,s.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
no.add(s)}}return io.set(n.selectors,w),w.flatMap(k=>kn(t,k,s))}let o=[...t],p=new Set([...o,...n.selectors]),l=o.filter(x=>x.startsWith(".")),h=n.classAlternatives?.
map(x=>({classes:new Set([...x,...l]),identity:x})),y=[...p].filter(x=>x.startsWith("#"));return(h?.length?h:[void 0]).flatMap(x=>(y.length>1?y:[void 0]).map(w=>{
let k=[...p].filter(A=>(!x||!A.startsWith(".")||x.classes.has(A))&&(!w||!A.startsWith("#")||A===w)),T=new Set([...n.optional].filter(A=>k.includes(A)));if([...T].
some(A=>A.startsWith(".")))for(let A of k)A.startsWith(".")&&T.add(A);if([...T].some(A=>A.startsWith("#")))for(let A of k)A.startsWith("#")&&T.add(A);return{selectors:k,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...T],classBranch:x?.identity,idBranch:w,keyBranch:n.keyBranch}}))},
Ot=new Map;function oo(t,n=[]){let s=Ot.get(t);if(s)return s;let o=new Set(Fn.get(t)),p=Nt.get(t),l=(Ii.get(t)??[new ne.CssSelector]).map(w=>{let k=new Set;w.element&&
k.add(w.element);for(let T of w.classNames)k.add("."+T);for(let T=0;T<w.attrs.length;T+=2)w.attrs[T]==="id"&&w.attrs[T+1]&&k.add("#"+w.attrs[T+1]);return{id:{owner:t,
selector:w},values:new Map,selectors:k,state:ft(t)}}),h=128,x=(p?.length?p.every(w=>w.parent===t)?[...l,...p]:p:l).flatMap(w=>{let k=kn([...o,...w.selectors],w.
state,t),T=Math.min(32,Math.floor(h/k.length)),A=w.parent&&w.subject&&n.length<8&&![...n,t].includes(w.parent),S=A?oo(w.parent,[...n,t]):[],C=S.filter(P=>P.depth<
8).slice(0,T),I=!!w.parent&&(!A||C.length<S.length);return h=Math.max(0,h-C.length*k.length),(C.length?C:[void 0]).flatMap(P=>k.map(z=>{let q=P||k.length>1?{application:w.
id,parent:P?.id,variant:z}:w.id,$=H=>w.subject?.hostDetached||w.parent&&an.has(w.parent)?void 0:w.parent&&Rt.has(w.parent)?H:P?H?P.facts.sharedStyles:P.facts.documentStyles:
to(w,H);return{id:q,owner:t,depth:P?P.depth+1:0,values:w.values,facts:{...z,applicationId:q,host:!0,selectors:[":host",...z.selectors],documentStyles:$(!1),sharedStyles:$(
!0),untrackedSupply:I||!w.subject?.hostDetached&&P?.facts.untrackedSupply},parent:P&&w.subject?{context:P,subject:w.subject}:void 0}}))});return Ot.set(t,x),x}for(let t of gn)
oo(t);let ao=(t,n)=>{let s=t.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(s.filter(o=>o.startsWith("#"))).size<=1&&s.length>0&&s.every(o=>n.selectors.includes(
o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},so=new Map;function ei(t){let n=so.get(t);if(n)return n;let s=new Map;for(let o of Qt.
get(t.owner)??[]){let p=kn(o.selectors,o.bindings,t.owner);s.set(o.values,p.map(l=>({...l,applicationId:t.id,hostDetached:o.hostDetached,documentStyles:o.hostDetached||
an.has(t.owner)?void 0:Rt.has(t.owner)?!1:t.facts.documentStyles,sharedStyles:o.hostDetached||an.has(t.owner)?void 0:Rt.has(t.owner)?!0:t.facts.sharedStyles,subjectId:p.
length>1?{node:o.values,variant:l}:o.values})))}for(let o of Qt.get(t.owner)??[]){let p=o.ancestors.flatMap(l=>s.get(l.values)??[]);for(let l of s.get(o.values)??
[])l.nativeAncestors=p}return so.set(t,s),s}let ro=new Map,uo=t=>{if(!t.parent)return[];let{context:n,subject:s}=t.parent;return(ei(n).get(s.values)??[]).filter(
o=>o.keyBranch===t.facts.keyBranch&&(!o.classBranch||!t.facts.classBranch||o.classBranch===t.facts.classBranch)&&(!o.idBranch||!t.facts.idBranch||o.idBranch===t.
facts.idBranch))},ti=t=>{let n=ro.get(t);return n||(n=En("",t.owner,vn.has(t.owner),[t]),ro.set(t,n)),n},ni=new Map,lo=new Map,co=new Map;for(let t of Ot.values())
for(let n of t)if(n.parent){let{context:s}=n.parent,o;if(n.facts.supply=p=>(o||(o=uo(n).map(h=>(0,ke.customPropertyResolver)(ti(s),h,"incoming"))),{complete:!1,
candidates:o.map(h=>h(p)).flatMap(h=>h.candidates)}),Vt.has(n.owner))for(let p of uo(n)){if(p.sharedStyles!==!0)continue;let l=ni.get(p)??[];l.push(n),ni.set(p,
l),p.sameHost=h=>({complete:!1,candidates:l.flatMap(y=>{let x=lo.get(y);return x||(x=(0,ke.customPropertyResolver)(ti(y),y.facts,"own"),lo.set(y,x)),x(h).candidates})})}}
for(let[t,n]of Nt)if(Vt.has(t)){for(let s of n)if(s.parent&&s.subject)for(let o of Ot.get(s.parent)??[])for(let p of ei(o).get(s.subject.values)??[])ni.get(p)?.
some(l=>l.owner===t)||(p.untrackedSupply=!0)}function En(t,n,s=!1,o){let p=[...Jn].filter(([P])=>P!==t).flatMap(([P,z])=>z.map(q=>({...q,shared:Qi.has(P)}))),l=new Set(
p.map(P=>P.name)),h=xn||b.customPropertyWrites==="unknown"?"unknown":new Set([...b.customPropertyWrites??[],...l]),y=[],x=[],w=[],k=new Set,T=new Map,A=!n||!s&&
Vt.has(n),S=o??(n&&!A?Ot.get(n)??[]:[...Ot.values()].flat()),C=(P,z)=>!!n&&z.owner===n||(n?P.sharedStyles:P.documentStyles)===!0;for(let P of S){let z=P.id,q=P.
facts,$=ei(P),H=C(q,P);if(!H&&![...$.values()].some(G=>G.some(D=>C(D,P))))continue;x.push(q),H&&(!n||P.owner===n)&&k.add(q);let le=s?{applicationId:z,host:!0,selectors:[
":host"]}:q;for(let G of Ui.get(P.owner)??[]){let D=G.subjectId?$.get(G.subjectId)??[void 0]:[void 0];for(let L of D){if(L?!C(L,P):!H)continue;let O=G.origin?.host?
[le]:G.origin?.subjectId===G.subjectId&&L?[L]:G.origin?.subjectId?$.get(G.origin.subjectId)??[G.origin]:[G.origin];for(let V of O)y.push({...G,applicationId:z,subjectId:L?.
subjectId??G.subjectId,subjectSelectors:L?.selectors??G.subjectSelectors,subjectClassesUnknown:L?.subjectClassesUnknown??G.subjectClassesUnknown,subjectIdUnknown:L?.
subjectIdUnknown??G.subjectIdUnknown,subjectOptionalSelectors:L?.subjectOptionalSelectors??G.subjectOptionalSelectors,complete:G.complete&&!l.has(G.name)&&(!L||
!L.subjectClassesUnknown&&!L.subjectIdUnknown&&!L.subjectOptionalSelectors?.length),origin:V?{...V,applicationId:z}:void 0})}}if(H)for(let[G,D]of P.values)y.push(
{name:G,selector:":host",applicationId:z,origin:le,incomingHost:!0,values:sn(D),fragments:D.fragments,wholeValues:Mt(D),complete:!1});for(let G of $.values())for(let D of G)
if(C(D,P)){w.push(D),P.owner!==n&&!D.hostDetached&&Vt.has(P.owner)&&T.set(D,L=>{let O=co.get(P);return O||(O=(0,ke.customPropertyResolver)(ti(P),P.facts),co.set(
P,O)),O(L)});for(let L of p)if((L.shared?D.sharedStyles:D.documentStyles)===!0&&L.selector&&L.value!==void 0&&ao(L.selector,D))for(let O of D.selectors)y.push({
name:L.name,selector:O,values:[L.value],applicationId:z,complete:!1,subjectSelectors:D.selectors,subjectClassesUnknown:D.subjectClassesUnknown,subjectIdUnknown:D.
subjectIdUnknown,subjectOptionalSelectors:D.subjectOptionalSelectors,subjectId:D.subjectId,origin:D})}if(H)for(let G of p)(G.shared?q.sharedStyles:q.documentStyles)===
!0&&G.selector&&G.value!==void 0&&ao(G.selector,q)&&y.push({name:G.name,selector:":host",applicationId:z,origin:le,values:[G.value],complete:!1})}if(!n)for(let P of p)
P.selector&&P.value!==void 0&&y.push({name:P.name,selector:P.selector,values:[P.value],complete:!1});let I=wn&&n&&Z(wn,n.getSourceFile().fileName)&&Vt.has(n)&&!Rt.
has(n);return{...b,documentProperties:I?Xn?.lookup:void 0,customPropertyWrites:h,customPropertyValues:n?bt:b.customPropertyValues,registeredCustomProperties:Sn,
scopedCustomProperties:y,componentStyles:s,hostSubjects:x,hostConsumers:k,nativeSubjects:w,hostInheritance:T,siblingStyles:n?Bn.get(n)?.filter(P=>P.css!==t):void 0}}
for(let[t,n]of[...c]){let o=function(S,C,I,P=it){let z=B.evaluate(C),q=Te(z),$=N(t,n,S.getStart());for(let H of q)H==="style"?De(B.evaluate(I),"css","style",$,"",
b,P):H==="class"?De(B.evaluate(I),"class","class",$,"",b,P):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes(H)&&De(B.evaluate(I),"style",H,$);z.dynamic&&Me(t,n,S.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},p=function(S){return e.default.isPropertyAccessExpression(S)&&S.name.text==="style"&&!!(M.getTypeAtLocation(S).flags&(e.default.TypeFlags.
Any|e.default.TypeFlags.Unknown))},l=function(S,C,I){let P=M.getNonNullableType(M.getTypeAtLocation(C));M.getPropertyOfType(P,"finished")?.declarations?.some(q=>{
let $=q.getSourceFile().fileName;return e.default.isInterfaceDeclaration(q.parent)&&q.parent.name.text==="Animation"&&W.default.basename($)==="lib.dom.d.ts"&&de.
some(H=>Z(H,$))})&&(I&&M.getTypeAtLocation(I).flags&(e.default.TypeFlags.Null|e.default.TypeFlags.Undefined)||(a++,E(ze(N(t,n,S.getStart()),"unresolved","warnin\
g","Review how DOM animation completion is used. The callback or following code may only update presentation.","Verify save and approval outcomes independently \
of animation completion, cancellation and reduced motion."))))},h=function(S,C,I){let P=he(Ne(C),M);P?.name==="finished"&&l(S,P.receiver,I)},y=function(S){let C=Ne(
S.expression),I=he(C,M);if(!I)return;let{name:P,receiver:z}=I;P==="then"&&S.arguments[0]&&h(S,z,S.arguments[0]),P==="addEventListener"&&S.arguments[0]&&S.arguments[1]&&
Qe(S.arguments[0],M)==="finish"&&l(S,z,S.arguments[1]),P==="animate"&&S.arguments[1]&&Oi(z)&&Qo(S.arguments[1],N(t,n,S.getStart()))},x=function(S,C){let I=M.getSymbolAtLocation(
S);return I&&M.getExportsOfModule(I).find(P=>P.name===C)},w=function(S){let C=new Set;for(;S&&S.flags&e.default.SymbolFlags.Alias;){if(C.has(S))return;C.add(S);
let I=S.declarations?.[0];if(I&&e.default.isImportSpecifier(I)&&!I.isTypeOnly&&!I.parent.parent.isTypeOnly)S=x(I.parent.parent.parent.moduleSpecifier,(I.propertyName??
I.name).text);else if(I&&e.default.isExportSpecifier(I)&&!I.isTypeOnly&&!I.parent.parent.isTypeOnly){let P=I.parent.parent.moduleSpecifier;S=P?x(P,(I.propertyName??
I.name).text):M.getExportSpecifierLocalTargetSymbol(I)}else return}return S?.valueDeclaration},k=function(S){let C=Ne(S.expression);for(;e.default.isVoidExpression(
C)||e.default.isAwaitExpression(C);)C=Ne(C.expression);if(!e.default.isCallExpression(C))return;let I=Ne(C.expression),P;if(e.default.isIdentifier(I))P=M.getSymbolAtLocation(
I);else{let $=he(I,M);if(!$?.name)return;let H=Ne($.receiver);if(!e.default.isIdentifier(H))return;let le=M.getSymbolAtLocation(H)?.declarations?.find(e.default.
isNamespaceImport);if(!le||le.parent.isTypeOnly)return;P=x(le.parent.parent.moduleSpecifier,$.name)}let z=w(P);if(!z||!e.default.isFunctionDeclaration(z))return;
let q=z.name?.text;if((q==="applyDrawingIntent"||q==="markDrawingSaved")&&xe(z.getSourceFile().fileName)===xe(W.default.join(ut,"drawing-model.ts"))){a++,E(ze(N(
t,n,C.getStart()),"unresolved","warning",`The drawing state returned by ${q} is discarded. The document is immutable.`,q==="applyDrawingIntent"?"Check accepted \
and publish result.state. Keep rejected input available for correction.":"Publish the state after matching the successful save to the submitted version."));return}
q!=="requestExecution"&&q!=="receiveExecution"&&q!=="stopExecutionObservation"||xe(z.getSourceFile().fileName)!==xe(W.default.join(ut,"execution-model.ts"))||(a++,
E(ze(N(t,n,C.getStart()),"unresolved","warning",`The execution state returned by ${q} is discarded. This function does not update the job in place.`,q==="reques\
tExecution"?"Check for a changed state and publish it before sending the request.":q==="stopExecutionObservation"?"Keep the unknown outcome available for a look\
up of the original operation.":"Apply only accepted updates to the current job. Ignore duplicate or stale responses.")))},T=function(S,C=it){if(e.default.isExpressionStatement(
S)&&k(S),e.default.isClassDeclaration(S)&&(C=pn.get(S)??it),e.default.isAwaitExpression(S)&&h(S,S.expression),e.default.isCallExpression(S)&&y(S),e.default.isBinaryExpression(
S)&&[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.SyntaxKind.AmpersandAmpersandEqualsToken].
includes(S.operatorToken.kind)){let P=he(Ne(S.left),M);P?.name==="onfinish"&&l(S,P.receiver,S.right)}let I=bi(S);if(I){let P=I.target,z=I.value;if(Oe(P))De(z(),
"css","style",N(t,n,S.getStart()));else if(e.default.isPropertyAccessExpression(P)&&Oe(P.expression))De(z(),P.name.text==="cssText"?"css":"style",P.name.text.replace(
/[A-Z]/g,q=>"-"+q.toLowerCase()),N(t,n,S.getStart()));else if(e.default.isElementAccessExpression(P)&&Oe(P.expression)){let q=B.evaluate(P.argumentExpression),$=Te(
q);for(let H of new Set($))De(z(),H==="cssText"?"css":"style",H,N(t,n,S.getStart()));(q.dynamic||!$.length)&&Me(t,n,S.getStart(),"Dynamic DOM style property can\
not be fully resolved; known names were inspected.")}else(e.default.isPropertyAccessExpression(P)||e.default.isElementAccessExpression(P))&&p(P.expression)&&Me(
t,n,S.getStart(),"DOM style target type is unavailable; this style assignment requires manual review.")}if(e.default.isCallExpression(S)&&he(S.expression,M)){let P=he(
S.expression,M),z=P.receiver,q=P.name,$=Yt(S);if($)for(let H of $)De(B.evaluate(H.value),H.name==="cssText"?"css":"style",H.name.replace(/[A-Z]/g,le=>"-"+le.toLowerCase()),
N(t,n,S.getStart()));if(q&&["insertRule","replaceSync","replace"].includes(q)&&Je(z)&&De(B.evaluate(S.arguments[0]),"css","style",N(t,n,S.getStart())),q==="setA\
ttributeNS"&&Ge(z)&&o(S,S.arguments[1],S.arguments[2],C),q==="setAttribute"&&(Ge(z)?o(S,S.arguments[0],S.arguments[1],C):ct(z)&&o(S,S.arguments[1],S.arguments[2],
C)),q==="setProperty"&&Oe(z)){let H=B.evaluate(S.arguments[0]),le=Te(H);for(let G of new Set(le))De(B.evaluate(S.arguments[1]),"style",G,N(t,n,S.getStart()));(H.
dynamic||!le.length)&&Me(t,n,S.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}if(q==="setProperty"&&!Oe(z)&&p(z)&&
Me(t,n,S.getStart(),"DOM style target type is unavailable; this setProperty call requires manual review."),q==="setStyle"&&ct(z)){let H=B.evaluate(S.arguments[1]),
le=Te(H);for(let G of new Set(le))De(B.evaluate(S.arguments[2]),"style",G,N(t,n,S.getStart()));(H.dynamic||!le.length)&&Me(t,n,S.getStart(),"Dynamic Renderer2 s\
tyle property cannot be fully resolved; known names were inspected.")}q&&["setOption","setPaintProperty"].includes(q)&&Me(t,n,S.getStart(),"Styling inside an ex\
ternal rendering engine requires manual review.")}e.default.forEachChild(S,P=>T(P,C))};var wa=o,ka=p,Ea=l,Ta=h,Ca=y,Aa=x,La=w,Pa=k,Xo=T;if(!t.endsWith(".ts"))continue;
let s=Ce.getSourceFile(t);if(s){for(let S of $t(s)){let C=pt(S,M);if(!C)continue;let I=pn.get(S)??it,P=Nn(C.expression),z=nt(P,B);if(!z){Me(t,n,C.expression.getStart(),
"Angular decorator metadata cannot be resolved statically.");continue}e.default.isObjectLiteralExpression(P)&&P.properties.some(L=>!e.default.isShorthandPropertyAssignment(
L)&&(!e.default.isPropertyAssignment(L)||!pe(L.name)))&&Me(t,n,C.expression.getStart(),"Angular metadata includes unsupported spread or computed fields.");let q=new Map;
for(let L of S.members){let O=pe(L.name);O&&e.default.isPropertyDeclaration(L)&&L.initializer?q.set(O,L.initializer):O&&e.default.isMethodDeclaration(L)&&e.default.
isIdentifier(L.name)&&q.set(O,L.name)}let $=(L,O=new Set)=>{if(O.has(L)){Me(t,n,L.getStart(),"Cyclic Angular import metadata cannot be resolved.");return}if(O=new Set(
O).add(L),e.default.isArrayLiteralExpression(L)){for(let Q of L.elements)$(e.default.isSpreadElement(Q)?Q.expression:Q,O);return}let V=Ti(L);if(V){$(V,O);return}
let v=Gt(B.symbol(L)),R=v?.valueDeclaration??v?.declarations?.[0],_=Ci(R);if(_){$(_,O);return}R&&e.default.isClassDeclaration(R)&&(pt(R,M)||On(R)||ki(R)||R.members.
some(Q=>["\u0275cmp","\u0275dir","\u0275mod"].includes(pe(Q.name)??"")))||E(ze(N(t,n,L.getStart()),"unresolved","warning","Imported Angular declaration/module m\
etadata is unavailable; attribute directive coverage is incomplete.",jn))},H=z.get("imports");H&&$(H);let le=Di(S,z);C.kind==="component"&&le.incompleteModule&&
E(ze(N(t,n,(H??z.get("standalone")??C.expression).getStart()),"source-error","error","Angular NgModule scope is incomplete, so directive coverage cannot be esta\
blished.","Include the declaring module in checks.source_roots and use statically resolvable NgModule imports and exports."));let G=z.get("selector");G&&B.evaluate(
G).dynamic&&Me(t,n,G.getStart(),"Angular selector cannot be fully resolved.");for(let L of["template","styles","templateUrl","styleUrl","styleUrls"]){let O=z.get(
L);if(!O)continue;let V=B.evaluate(O);V.dynamic&&Me(t,n,O.getStart(),`Angular ${L} cannot be fully resolved.`);for(let v of Te(V))if(L==="template"){let R=_t(O,
v),_=R?.getSourceFile();if(_&&(Z(r,_.fileName)||!await zn(_.fileName)))continue;fn(_?.fileName??t,_?.text??n,v,O.getStart(),q,le,R?ji(R):void 0,I,S)}else if(L!==
"styles"){let R=await $n(t,v);if(R)if(L==="templateUrl")fn(R.file,R.text,R.text,0,q,le,void 0,I,S);else{let _=`${R.file}:${t}:${S.getStart()}`;Ri.has(_)||(Ri.add(
_),(0,ke.checkCSS)(R.text,N(R.file,R.text),En(R.text,S,vn.has(S)),R.file.endsWith(".scss")))}}if(L==="styles")for(let v of Ft(O)){let R=v.expression.getSourceFile();
if(Z(r,R.fileName)||!await zn(R.fileName))continue;let _=_t(v.expression,v.value),Q=_?.getStart()??v.expression.getStart(),re=`${R.fileName}:${Q}:${v.value}:${t}\
:${S.getStart()}`;if(Bi.has(re))continue;Bi.add(re);let ve=_?ji(_):void 0,jt={...En(v.value,S,vn.has(S)),emit:Xe=>{let ge=Xe;if(ve){let St=v.value.split(`
`).slice(0,Xe.line-1).reduce((Ke,dt)=>Ke+dt.length+1,0)+Xe.column-1,ot=R.text.slice(0,ve(St));ge={...Xe,line:ot.split(`
`).length,column:ot.length-ot.lastIndexOf(`
`)}}b.emit(v.fragments&&ge.rule==="parse-error"?{...ge,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+ge.message}:ge)}};
(0,ke.checkCSS)(v.value,_?N(R.fileName,v.value):N(R.fileName,R.text,Q),jt)}}let D=z.get("host");if(D){let L=B.evaluate(D);L.dynamic&&Me(t,n,D.getStart(),"Angula\
r host metadata cannot be fully resolved.");for(let O of L.values)if(O&&typeof O=="object"&&!Array.isArray(O))for(let[V,v]of Object.entries(O)){let R=N(t,n,D.getStart());
V==="class"?De({values:[v],dynamic:v===Ae},"class","",R,"",b,I):V==="style"?De({values:[v],dynamic:v===Ae},"css","",R,"",b,I):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test(V)&&(typeof v=="string"?fn(t,n,`<div ${V}="${v.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,D.getStart(),q,le,void 0,I,S,!0):Me(t,n,D.getStart(),
`Cannot resolve host binding ${V}.`))}}for(let L of S.members)for(let O of Et(L)){if(!e.default.isCallExpression(O.expression))continue;let V=$e(O.expression.expression,
s,M);if(V!=="HostBinding"){!V&&M.getTypeAtLocation(O.expression.expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&Me(t,n,L.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let v=Si(O.expression,L),R=N(t,n,L.getStart());(v.dynamic||!v.values.
length)&&Me(t,n,L.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let _ of new Set(Te(v))){let Q=_;if(Q==="class"||
Q==="style"||Q.startsWith("style.")||Q.startsWith("class."))if(Q.startsWith("class.")){let re=e.default.isPropertyDeclaration(L)&&L.modifiers?.some(ve=>ve.kind===
e.default.SyntaxKind.ReadonlyKeyword)?B.evaluate(L.initializer):void 0;(!re||re.dynamic||re.values.some(at))&&(0,ke.checkClasses)(Q.slice(6),R,b,I)}else if(e.default.
isPropertyDeclaration(L)){let[re,ve]=Q.startsWith("style.")?Q.slice(6).split("."):["",""];De(B.declarationValue(L),Q==="class"?"class":Q==="style"?"css":"style",
re,R,ve,b,I)}else Me(t,n,L.getStart(),`Computed HostBinding ${Q} cannot be resolved.`)}}}T(s)}}for(let[t,n]of c)if(!dn.has(t)&&(t.endsWith(".html")&&fn(t,n,n,0),
/\.(css|scss)$/.test(t))){let s=En(n);Xn?.partials.has(Ut(u,t))&&!Wn.has(t)&&(s.documentProperties=Xn.lookup),(0,ke.checkCSS)(n,N(t,n),s,t.endsWith(".scss"))}if(U)
for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let s=Ce.getSourceFile(t);s&&U.typescript(s,M,J(t,n,n,o=>o),gi)}let ii=new Set;for(let t of i.exceptions){let n=d.
filter(s=>s.file===t.file&&s.rule===t.rule&&(s.rule.startsWith("i18n-")?s.source===t.source:s.source.includes(t.source))&&(t.line===void 0||s.line===t.line)&&(t.
column===void 0||s.column===t.column));if(!(0,Ie.isExceptableRule)(t.rule)||n.length!==1||ii.has(n[0]))j(W.default.resolve(u,t.file),"exception-error",`Exceptio\
n must match exactly one unsuppressed diagnostic: ${t.rule} (${n.length} matches).`,t.source);else{let s=n[0];ii.add(s);let{baseline_context:o,baseline_subject:p,
...l}=s;m.push({...l,exception:t.reason})}}let rn;if(f.baselinePath!==void 0){let t=W.default.resolve(u,f.baselinePath);if(W.default.isAbsolute(f.baselinePath)||
f.baselinePath.split("/").some(n=>!n||n==="."||n===".."||Kt.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(f.baselinePath))j(t,"baseline-error","Use a normalized proj\
ect-relative path for the diagnostic baseline.");else{let n=await X(t);if(n!==void 0)try{rn=(0,Ie.readBaseline)(n)}catch(s){j(t,"baseline-error",`Cannot use sou\
rce baseline: ${s.message}`)}}}let oi=[],gt=[];for(let t of d){if(ii.has(t))continue;if(t.severity!=="error"||!(0,Ie.isExceptableRule)(t.rule)){gt.push(t);continue}
let n=Ce.getSourceFile(W.default.resolve(u,t.file)),s=n?(0,Ie.typescriptBaselineContext)(n,t.line,t.column):[],o=t.baseline_subject?(0,Ie.withBaselineContext)(t,
...s):{...t,baseline_context:null};if(!rn||!o.baseline_context){gt.push(o);continue}let p=(0,Ie.fingerprint)(o),l=rn.get(p)??0;l>0?(rn.set(p,l-1),oi.push(o)):gt.
push(o)}let ai=(t,n)=>t.file.localeCompare(n.file)||t.line-n.line||t.column-n.column||t.rule.localeCompare(n.rule)||t.message.localeCompare(n.message);gt.sort(ai),
m.sort(ai),oi.sort(ai);let po=!gt.some(t=>t.severity==="error");return{status:po?gt.length?"warnings":"passed":"failed",valid:po,files:c.size+[...dn].filter(t=>!We(
t)).length,checked:a,diagnostics:gt,exceptions:m,source_roots:i.source_roots,...(0,Ko.propertyWarnings)(gt,F),...rn?{existing_diagnostics:oi}:{},...se.length?{excluded_projects:se}:
{}}}0&&(module.exports={angularDeclarations,checkSources});
