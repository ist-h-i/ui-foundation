"use strict";var Qo=Object.create;var Sn=Object.defineProperty;var Zo=Object.getOwnPropertyDescriptor;var Jo=Object.getOwnPropertyNames;var Xo=Object.getPrototypeOf,es=Object.prototype.hasOwnProperty;var xn=(f,i)=>()=>{try{return i||f((i={exports:{}}).exports,i),i.exports}catch(u){throw i=0,u}},ts=(f,i)=>{for(var u in i)Sn(f,u,{get:i[u],enumerable:!0})},lo=(f,i,u,r)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let c of Jo(i))!es.call(f,c)&&c!==u&&Sn(f,c,{get:()=>i[c],enumerable:!(r=Zo(i,c))||r.enumerable});return f};var Me=(f,i,u)=>(u=f!=null?Qo(Xo(f)):{},lo(i||!f||!f.__esModule?Sn(u,"default",{value:f,enumerable:!0}):u,f)),ns=f=>lo(Sn({},"__esModule",{value:!0}),f);var tn=xn((Ts,co)=>{co.exports=require("./runtime.cjs").compiler("typescript")});var wn=xn((ks,po)=>{po.exports=require("./vendor/postcss.cjs").postcss});var oi=xn((Cs,fo)=>{fo.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var go=xn((As,mo)=>{mo.exports=require("./runtime.cjs").compiler("@angular/compiler")});var Fs={};ts(Fs,{angularDeclarations:()=>hs,checkSources:()=>ys});module.exports=ns(Fs);var yt=Me(require("node:fs/promises"),1),Re=Me(require("node:fs"),1),K=Me(require("node:path"),1),
e=Me(tn(),1),Ft=Me(wn(),1),ri=Me(oi(),1),te=Me(go(),1),be=require("./styles.cjs");var ho=require("./vendor/tailwindcss.cjs"),yo=Me(wn(),1),Fo=Me(require("./vendor/postcss-selector-parser.cjs"),1),En=Me(require("./vendor/postcss-value-parser.cjs"),1),
bo=require("./styles.cjs"),is;function vo(){return is??=(async()=>{let f=await(0,ho.__unstable__loadDesignSystem)(""),i=[...f.utilities.keys("static"),...f.utilities.
keys("functional"),...(0,bo.fallbackUtilityRoots)()],u=new Map;return Object.assign(r=>{if(u.has(r))return u.get(r);let c=f.candidatesToCss([r])[0];if(!c){u.set(
r,void 0);return}let d=yo.default.parse(c),m=[];d.walkDecls(q=>{let $=q.parent;for(;$;){if($.type==="rule"){let Z=!1;if((0,Fo.default)(se=>se.walkClasses(X=>{X.
value===r&&(Z=!0)})).processSync($.selector),Z){m.push(q);break}}$=$.parent}});let s=f.parseCandidate(r)[0],g=s?.kind==="arbitrary"?s.value:s?.kind==="functiona\
l"&&s.value?.kind==="arbitrary"?s.value.value:void 0,T=new Set,b=s?.kind==="functional"||s?.kind==="arbitrary"?s.modifier:void 0,v=[g,b?.kind==="arbitrary"?b.value:
void 0].filter(q=>q!==void 0).join(" ");(0,En.default)(v).walk(q=>{if(q.type==="function"&&q.value==="var"){let $=q.nodes.find(Z=>Z.type==="word")?.value;$&&T.add(
$)}});let A=new Map(m.filter(q=>q.prop.startsWith("--tw-")).map(q=>[q.prop,q.value])),M=(q,$=new Set)=>{let Z=(0,En.default)(q);return Z.walk(se=>{if(se.type!==
"function"||se.value!=="var")return;let X=se.nodes.find(ce=>ce.type==="word")?.value;if(!X?.startsWith("--tw-")||T.has(X))return;let re=se.nodes.findIndex(ce=>ce.
type==="div"&&ce.value===","),oe=re<0?"":En.default.stringify(se.nodes.slice(re+1)),ae=$.has(X)?"":M(A.get(X)??oe,new Set([...$,X]));return Object.assign(se,{type:"\
word",value:ae}),!1}),Z.toString()},J=[];for(let q of m){if(q.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(q.value)&&m.some(Z=>/^--tw-mask-.*-(size|position|color)$/.
test(Z.prop)))continue;if(!q.prop.startsWith("--tw-")){J.push([q.prop,M(q.value)]);continue}let $;if(/^--tw-gradient-(from|via|to)$/.test(q.prop))$="color";else if(q.
prop.endsWith("-color"))$="color";else if(/^--tw-mask-.*-position$/.test(q.prop))$="mask-position";else if(/^--tw-mask-.*-size$/.test(q.prop))$="mask-size";else if(/^--tw-gradient-.*-position$/.
test(q.prop))$="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(q.prop)&&g!==void 0){J.push(["outline-width",g]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(q.prop)?$=q.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(q.prop)?$="transform":q.prop==="--tw-font-weight"?$="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(q.prop)?$="box-shadow":q.prop==="--tw-text-shadow"?$="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(q.prop)&&($="filter");$&&J.push([$,M(q.value)])}return u.set(r,J),J},{disjointClassPrefix:r=>{if(!/^[a-z]+-$/.test(r))return!1;let c=r.slice(0,-1);return!i.
some(d=>d===c||d.startsWith(`${c}-`))},variantThresholds:r=>{let c=f.parseVariant(r);for(;c?.kind==="compound";)c=c.variant;return c?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(c.root)&&c.value?.kind==="arbitrary"?[c.value.value]:[]}})})()}var ne=Me(tn(),1),je=f=>{for(;ne.default.isParenthesizedExpression(f)||ne.default.isAsExpression(f)||ne.default.isTypeAssertionExpression(f)||ne.default.isNonNullExpression(
f)||ne.default.isSatisfiesExpression(f);)f=f.expression;return f};function si(f){let i=je(f);return ne.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&ne.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===ne.default.SyntaxKind.ThisKeyword&&!i.
expression.questionDotToken?i:void 0}function os(f,i){let u=si(f),r=si(i);return!!u&&!!r&&u.expression.name.text===r.expression.name.text}function ss(f){return ne.default.
isBlock(f)?f.statements.length===1&&ne.default.isReturnStatement(f.statements[0])&&f.statements[0].expression?je(f.statements[0].expression):void 0:je(f)}function nn(f,i){
let u=je(f);return ne.default.isIdentifier(u)&&u.text===i}function It(f,i){let u=je(f);return ne.default.isBinaryExpression(u)&&u.operatorToken.kind===i?u:void 0}
function ai(f,i){let u=je(f);return ne.default.isStringLiteralLike(u)&&u.text===i}function So(f){return je(f).kind===ne.default.SyntaxKind.NullKeyword}function as(f,i){
if(!ne.default.isIfStatement(f)||f.elseStatement)return!1;let u=It(f.expression,ne.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=It(u.left,ne.default.SyntaxKind.
EqualsEqualsToken),c=It(u.right,ne.default.SyntaxKind.EqualsEqualsEqualsToken),d=ne.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.
statements[0]:f.thenStatement;return!!r&&nn(r.left,i)&&So(r.right)&&!!c&&nn(c.left,i)&&ai(c.right,"")&&ne.default.isReturnStatement(d)&&!!d.expression&&ai(d.expression,
"")}function rs(f){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(f.text);if(!i)return!1;let u=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
r=i[1];for(let c=0;c<r.length;c++){let d=r[c];if(!u.has(d))return!1;if(r[c+1]==="-"&&c+2<r.length){let m=r[c+2],s=d.charCodeAt(0),g=m.charCodeAt(0);if(s>g)return!1;
for(let T=s;T<=g;T++)if(!u.has(String.fromCharCode(T)))return!1;c+=2}}return!0}function us(f,i){if(!ne.default.isIfStatement(f)||f.elseStatement)return!1;let u=It(
f.expression,ne.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=It(u.left,ne.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!r||!ne.default.isTypeOfExpression(
je(r.left))||!nn(je(r.left).expression,i)||!ai(r.right,"string"))return!1;let c=je(u.right);if(!ne.default.isPrefixUnaryExpression(c)||c.operator!==ne.default.SyntaxKind.
ExclamationToken)return!1;let d=je(c.operand);if(!ne.default.isCallExpression(d)||d.arguments.length!==1||!nn(d.arguments[0],i)||d.questionDotToken||!ne.default.
isPropertyAccessExpression(d.expression)||d.expression.name.text!=="test")return!1;let m=je(d.expression.expression);if(!ne.default.isRegularExpressionLiteral(m)||
!rs(m))return!1;let s=ne.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.statements[0]:f.thenStatement;return ne.default.
isThrowStatement(s)}function ls(f,i){if(!ne.default.isBlock(f))return!1;let u=f.statements;if(u.length!==3&&u.length!==4)return!1;let r=u[0];if(!ne.default.isVariableStatement(
r)||!(r.declarationList.flags&ne.default.NodeFlags.Const)||r.declarationList.declarations.length!==1)return!1;let c=r.declarationList.declarations[0];if(!ne.default.
isIdentifier(c.name)||!c.initializer||!i.isTrustedInputRead(je(c.initializer)))return!1;let d=c.name.text,m=1;if(u.length===4&&!as(u[m++],d)||!us(u[m++],d))return!1;
let s=u[m];return ne.default.isReturnStatement(s)&&!!s.expression&&nn(s.expression,d)}function xo(f,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)
return!1;let u=ss(f);if(!u||!ne.default.isConditionalExpression(u)||!So(u.whenFalse))return!1;let r=si(u.condition),c=It(u.whenTrue,ne.default.SyntaxKind.PlusToken);
if(!r||!c||!os(r,c.right)||!ne.default.isStringLiteralLike(je(c.left)))return!1;let d=je(c.left).text;if(!i.utilities.disjointClassPrefix(d))return!1;let m=i.resolveComputed(
r);return!!m&&ls(m,i)}var Vt=Me(require("node:path"),1),wo=Me(wn(),1),Eo=Me(oi(),1);function To(f,i,u,r,c,d){let m=new Set(f.entries);if(![...m].some($=>i.has($)))return;let s=new Set,g=new Map,T=new Set,b=new Set,v=new Set(c),A=d&&r!=="unknown"&&
f.entries.every($=>i.has($));function M($,Z,se){try{let X=se?Eo.default.parse($):wo.default.parse($);/\$|#\{|\\/.test($)&&(A=!1),X.walkAtRules(re=>{if(re.name.toLowerCase()===
"property"&&v.add(re.params.trim()),m.has(Z)&&se&&re.parent===X&&re.name==="use"){let oe=/^(['"])(\.\/[\w/-]+)\1$/.exec(re.params);if(oe){let ae=Vt.default.posix.
join(Vt.default.posix.dirname(Z),oe[2]),ce=Vt.default.posix.join(Vt.default.posix.dirname(ae),"_"+Vt.default.posix.basename(ae)+".scss");i.has(ce)&&!i.has(ae+".\
scss")&&s.add(ce)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(re.name)&&(A=!1)}),X.walkDecls(re=>{let oe=re.prop;if(!oe.startsWith(
"--"))return;let ae=re.parent;if(!m.has(Z)||ae?.type!=="rule"||ae.parent!==X||ae.selector!==":root"){b.add(oe);return}g.has(oe)&&T.add(oe);let ce=re.source.start;
g.set(oe,{value:re.value.trim(),root:{name:oe,file:Z,line:ce.line,column:ce.column}})})}catch{A=!1}}for(let[$,Z]of i)M(Z,$,$.endsWith(".scss"));for(let $ of u)M(
$,"",!0);let J=$=>{let Z=g.get($),se=Z?.value;return!Z||!se||T.has($)||v.has($)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(se)||/\$|#\{|\\/.test(se)?
{complete:!1,candidates:[]}:{complete:A&&!b.has($)&&r!=="unknown"&&!r.has($),candidates:[{value:se,resolve:J,root:Z.root}]}};return{lookup:$=>b.has($)||r!=="unk\
nown"&&r.has($)?{complete:!1,candidates:[]}:J($),partials:s}}var Oo=require("./report.cjs");var ht=Me(require("node:path"),1),me=Me(tn(),1);var cs=["circle-check","circle-alert","info","search","x","chevron-right","chevron-down","copy","calendar","menu","plus","loader-circle"],ko=[...cs,"folder"],Co="\
icons/lucide.ts";var Tn={basic:["action-control","core","forms","layout","disclosure","step-navigation","page-frame","navigation","feedback","data-table","selection","display","\
file-upload","dialog","dialog-variants","action-tools","navigation-menus","containers","overlays","notices","content","form-controls","date-controls","form-work\
flow","filters","collections","sortable-list","motion","trees","advanced-table","media","boards","file-browser","messaging","feature-models"],specialist:["map",
"chart","gantt","pdf-viewer","spreadsheet","diagram","scheduler","agenda","code-editor","rich-text-editor","markdown-editor","diff-viewer","json-viewer","qr-cod\
e","barcode"],named:{dialog:["Dialog","DialogTemplate","DialogCloseRequest","DialogCloseReason","DialogResult","DialogContext"]}};var Ao=Tn.named;function Lo(f){return["icons.ts","icons/defaults.ts",...ko.map(i=>`icons/${i}.ts`),...Tn.basic.map(i=>i+".ts"),...f.icons?.lucide_interop?[Co]:[],
...Tn.specialist.map(i=>i+".ts"),"index.ts"]}function Po(f){let{angularOutput:i,config:u,compilerHost:r,compilerOptions:c,resolutionCache:d,checker:m,fileKey:s,within:g,projectPath:T,resolveModule:b,warn:v}=f,
A=Lo(u).map(oe=>ht.default.join(i,oe)),M=new Set(A.map(s)),J=s(ht.default.join(i,"index.ts")),q=new Map(Object.entries(Ao).map(([oe,ae])=>[s(ht.default.join(i,oe+
".ts")),new Set(ae)]));function $(oe,ae){return Z(oe.text,ae,oe)}function Z(oe,ae,ce){return b(oe,ae,ce)?.resolvedFileName}let se;function X(){if(se)return se;se=
new Map;let oe=new Map;function ae(ue){let _=s(ue),ee=oe.get(_);if(ee)return ee;let fe=[];if(oe.set(_,fe),!r.fileExists(ue))return fe;let ge=r.readFile(ue);if(ge===
void 0)return fe;let de=me.default.createSourceFile(ue,ge,{languageVersion:me.default.ScriptTarget.Latest,impliedNodeFormat:me.default.getImpliedNodeFormatForFile(
ue,d.getPackageJsonInfoCache(),r,c)},!0);for(let he of de.statements){if(!me.default.isExportDeclaration(he)||!he.moduleSpecifier||!me.default.isStringLiteralLike(
he.moduleSpecifier)||he.exportClause&&!me.default.isNamedExports(he.exportClause))continue;let Te=$(he.moduleSpecifier,de);!Te||!g(i,Te)||fe.push({target:Te,names:he.
exportClause&&new Map(he.exportClause.elements.map(ve=>[ve.name.text,(ve.propertyName??ve.name).text]))})}return fe}for(let ue of A){let fe=function(ge,de,he){let Te=s(
ge),ve=_.get(Te);ve||(ve=new Map,_.set(Te,ve)),(de===he||!ve.has(de))&&ve.set(de,he)};var ce=fe;let _=new Map,ee=q.get(s(ue));for(let{target:ge,names:de}of ae(ue))
if(de){for(let[he,Te]of de)if(!(ee&&!ee.has(he))){fe(ge,Te,he);for(let ve of ae(ge)){let ot=ve.names?ve.names.get(Te):Te;ot&&fe(ve.target,ot,he)}}}se.set(ue,_)}
return se}function re(oe,ae,ce){let ue=m.getSymbolAtLocation(oe),_=[];if(ue&&ue.flags&me.default.SymbolFlags.Module)for(let ee of m.getExportsOfModule(ue)){if(!ae.
includes(ee.name))continue;let fe=ee.flags&me.default.SymbolFlags.Alias?m.getAliasedSymbol(ee):ee,ge=fe.declarations?.[0]?.getSourceFile().fileName;ge&&g(i,ge)&&
s(ge)!==ce&&_.push({imported:ee.name,original:fe.name,key:s(ge)})}return _}return function(ae){function ce(_,ee=[],fe=!1){let ge=b(_.text,ae,_);fe||f.reviewValueImport(
ae,_,ge);let de=ge?.resolvedFileName;if(!de||!g(i,de))return;let he=s(de);if(M.has(he)){let ve=q.get(he);if(!ve||ee.length&&ee.every(ot=>ve.has(ot)))return;v(ae,
_,`Only named public exports are supported from ${T(de)}.`,`Use named imports or re-exports of: ${[...ve].join(", ")}.`);return}let Te="Use a public API where a\
vailable, or request a public export for this dependency.";if(ee.length){let ve=new Map,ot=re(_,ee,he),St;for(let[ke,We]of X()){let Oe=s(ke),Ue=q.get(Oe),Ce=new Map(
We.get(he));for(let{imported:we,original:V,key:B}of ot){let pt=B===Oe?V:We.get(B)?.get(V);pt&&(!Ue||Ue.has(pt))&&!Ce.has(we)&&Ce.set(we,pt)}if(!ee.some(we=>Ce.has(
we)))continue;let Je=ht.default.relative(ht.default.dirname(ae.fileName),ke).split(ht.default.sep).join("/").replace(/\.ts$/,""),xt=Je.startsWith("../")?Je:"./"+
Je,Bt=(_.text.endsWith(".js")?[xt+".js",xt]:[xt,xt+".js"]).find(we=>{let V=Z(we,ae,_);return V!==void 0&&s(V)===Oe});Bt&&(Oe!==J?ve.set(Bt,Ce):ee.every(we=>Ce.has(
we))&&(St=Bt))}let Fe=[...ve].find(([,ke])=>ee.every(We=>ke.has(We))),De=ee.map(ke=>[...ve].find(([,We])=>We.has(ke)));if(Fe){let[ke,We]=Fe,Oe=ee.map(Ue=>We.get(
Ue)===Ue?Ue:`${We.get(Ue)} as ${Ue}`);Te=ee.every(Ue=>We.get(Ue)===Ue)?`Import the same names from '${ke}' instead.`:`Use the public exports { ${Oe.join(", ")} \
} from '${ke}'. Keep your local aliases.`}else De.every(ke=>ke!==void 0)?Te="Split the import by feature: "+De.map(([ke,We],Oe)=>`${We.get(ee[Oe])} from '${ke}'`).
join(", ")+".":St&&(Te=`Use '${St}' only if the app resolves all specialist dependencies. Otherwise request a feature entry.`)}v(ae,_,`Import resolves to intern\
al generated file ${T(de)}.`,Te)}function ue(_){if(me.default.isImportDeclaration(_)&&me.default.isStringLiteralLike(_.moduleSpecifier)){let ee=_.importClause?.
namedBindings,fe=ee&&me.default.isNamedImports(ee)&&!_.importClause?.name?ee.elements:void 0,ge=_.importClause?.isTypeOnly||!!fe?.length&&fe.every(de=>de.isTypeOnly);
ce(_.moduleSpecifier,fe?.map(de=>(de.propertyName??de.name).text),ge)}if(me.default.isExportDeclaration(_)&&_.moduleSpecifier&&me.default.isStringLiteralLike(_.
moduleSpecifier)){let ee=_.exportClause,fe=ee&&me.default.isNamedExports(ee)?ee.elements:void 0,ge=_.isTypeOnly||!!fe?.length&&fe.every(de=>de.isTypeOnly);ce(_.
moduleSpecifier,fe?.map(de=>(de.propertyName??de.name).text),ge)}if(me.default.isImportTypeNode(_)&&me.default.isLiteralTypeNode(_.argument)&&me.default.isStringLiteralLike(
_.argument.literal)){let ee=_.qualifier;for(;ee&&me.default.isQualifiedName(ee);)ee=ee.left;ce(_.argument.literal,ee?[ee.text]:[],!0)}me.default.isCallExpression(
_)&&_.expression.kind===me.default.SyntaxKind.ImportKeyword&&_.arguments[0]&&me.default.isStringLiteralLike(_.arguments[0])&&ce(_.arguments[0]),me.default.isImportEqualsDeclaration(
_)&&me.default.isExternalModuleReference(_.moduleReference)&&_.moduleReference.expression&&me.default.isStringLiteralLike(_.moduleReference.expression)&&ce(_.moduleReference.
expression,[],_.isTypeOnly),me.default.forEachChild(_,ue)}ue(ae)}}var ie=Me(tn(),1);function Do(f,i,u){if(!u||!ie.default.isForStatement(f)||i.statements.at(-2)!==f||!ie.default.isThrowStatement(i.statements.at(-1)))return;let r=X=>{
for(;ie.default.isParenthesizedExpression(X)||ie.default.isAsExpression(X)||ie.default.isTypeAssertionExpression(X)||ie.default.isNonNullExpression(X)||ie.default.
isSatisfiesExpression(X);)X=X.expression;return X},c=(X,re)=>u.getSymbolAtLocation(X)===u.getSymbolAtLocation(re)&&!!u.getSymbolAtLocation(X),d=f.initializer,m=f.
condition,s=f.incrementor;if(!d||!ie.default.isVariableDeclarationList(d)||!(d.flags&ie.default.NodeFlags.Let)||d.declarations.length!==1)return;let g=d.declarations[0];
if(!ie.default.isIdentifier(g.name)||!g.initializer||!ie.default.isNumericLiteral(g.initializer)||Number(g.initializer.text)!==0||!m||!ie.default.isBinaryExpression(
m)||m.operatorToken.kind!==ie.default.SyntaxKind.LessThanToken||!ie.default.isIdentifier(m.left)||!c(m.left,g.name))return;let T=r(m.right);if(!ie.default.isPropertyAccessExpression(
T)||T.name.text!=="length"||!ie.default.isIdentifier(T.expression)||!s||!(ie.default.isPostfixUnaryExpression(s)||ie.default.isPrefixUnaryExpression(s))||s.operator!==
ie.default.SyntaxKind.PlusPlusToken||!ie.default.isIdentifier(s.operand)||!c(s.operand,g.name)||!ie.default.isBlock(f.statement)||f.statement.statements.length!==
2)return;let[b,v]=f.statement.statements;if(!b||!ie.default.isVariableStatement(b)||!(b.declarationList.flags&ie.default.NodeFlags.Const)||b.declarationList.declarations.
length!==1)return;let A=b.declarationList.declarations[0];if(!ie.default.isIdentifier(A.name)||!A.initializer)return;let M=r(A.initializer);if(!ie.default.isElementAccessExpression(
M)||!ie.default.isIdentifier(M.expression)||!c(M.expression,T.expression)||!ie.default.isIdentifier(M.argumentExpression)||!c(M.argumentExpression,g.name)||!v||
!ie.default.isIfStatement(v)||v.elseStatement)return;let J=r(v.expression);if(!ie.default.isBinaryExpression(J)||J.operatorToken.kind!==ie.default.SyntaxKind.EqualsEqualsEqualsToken||
!ie.default.isIdentifier(J.left)||!ie.default.isIdentifier(J.right))return;let q=c(J.left,A.name)?J.right:c(J.right,A.name)?J.left:void 0;if(!q||c(q,A.name)||c(
q,g.name))return;let $=u.getSymbolAtLocation(q)?.valueDeclaration;if(!$||!(ie.default.isParameter($)||ie.default.isVariableDeclaration($)))return;let Z=v.thenStatement;
if(ie.default.isBlock(Z)){if(Z.statements.length!==1)return;Z=Z.statements[0]}if(!ie.default.isReturnStatement(Z)||!Z.expression)return;let se=r(Z.expression);if(!(!ie.default.
isIdentifier(se)||!c(se,A.name)))return{collection:T.expression,input:q}}var Le=require("./application.cjs");var No={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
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
eAreNoAvailableSteps":{},"uiFoundation.yearPicker.formattedYear":{year:["number"]}};var Ln=require("./i18n.cjs");function fs(f){function i(r,c,d){return r instanceof te.TmplAstElement&&r.name===c&&!r.inputs.length&&!r.outputs.length&&!r.references.
length&&r.attributes.length===Object.keys(d).length&&Object.entries(d).every(([m,s])=>r.attributes.some(g=>g.name===m&&g.value===s))}if(!i(f,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||f.children.length!==
1)return!1;let u=f.children[0];return i(u,":svg:path",{d:"m6 9 6 6 6-6"})&&!u.children.length}var Rt=new Set(["node_modules",".git",".agents","dist","build","co\
verage","artifacts"]),ms=new Set([".ts",".html",".css",".scss"]),Ee=Symbol("unknown"),Q=(f,i)=>i===f||!K.default.relative(f,i).startsWith(".."+K.default.sep)&&K.default.
relative(f,i)!==".."&&!K.default.isAbsolute(K.default.relative(f,i)),Mt=(f,i)=>K.default.relative(f,i).split(K.default.sep).join("/");function _e(f,i,u,r,c,d){let m=f.
text.slice(0,Math.max(0,f.offset)),s=m.split(`
`).length,g=m.length-m.lastIndexOf(`
`);return{file:f.file,line:s,column:g,rule:i,severity:u,message:r,suggestion:c,source:d??f.text.slice(f.offset).split(`
`)[0]??""}}var vt=new WeakSet,jo=new WeakMap,ui=new WeakMap;function Bo(f){if(!f.dynamic&&f.values.length===1)return f.values[0];let i=f.dynamic?[...f.values,Ee]:
f.values;return i.length?(vt.add(i),jo.set(i,f),i):Ee}function Ot(f){return f===Ee?{values:[],dynamic:!0}:Array.isArray(f)&&vt.has(f)?jo.get(f)??{values:Pe(f).filter(
i=>i!==Ee),dynamic:f.includes(Ee)}:{values:[f],dynamic:!1}}function nt(f){return f===Ee?!0:Array.isArray(f)&&vt.has(f)?f.some(nt):!!f}var He=f=>({values:f.flatMap(
i=>i.values),dynamic:f.some(i=>i.dynamic),fragments:f.some(i=>i.fragments),completeValues:f.flatMap(Ze)});function Pe(f){return f.flatMap(i=>Array.isArray(i)&&vt.
has(i)?Pe(i):[i])}function Ze(f){return Pe(f.fragments?f.completeValues??[]:f.values)}function kn(f,i,u){let r=Pe(f.values).filter(g=>g!==Ee),c=g=>u==="&&"?!!g:
u==="||"?!g:g==null,d=r.filter(g=>!c(g)),m=f.dynamic||r.some(c),s=He([{...f,values:d,completeValues:Ze(f).filter(g=>!c(g))},...m?[i()]:[]]);return{...s,dynamic:f.
dynamic||s.dynamic}}function li(f,i,u){let r=Pe(f.values).filter(d=>d!==Ee);return He([...f.dynamic||r.some(d=>!!d)?[i()]:[],...f.dynamic||r.some(d=>!d)?[u()]:[]])}
function it(f){return f==null||["string","number","boolean"].includes(typeof f)}function ci(f,i){let u=[],r=!1;for(let m of Pe(f.values))for(let s of Pe(i.values)){
if(!it(m)||!it(s)){r=!0;continue}let g=typeof m=="string"||typeof s=="string"?String(m)+String(s):Number(m)+Number(s);typeof g=="number"&&!Number.isFinite(g)?r=
!0:u.push(g)}let c=f.dynamic||i.dynamic||r||!u.length||u.length>128,d=[];for(let m of Ze(f))for(let s of Ze(i))if(it(m)&&it(s)){let g=typeof m=="string"||typeof s==
"string"?String(m)+String(s):Number(m)+Number(s);(typeof g!="number"||Number.isFinite(g))&&d.push(g)}return c&&u.push(...f.values,...i.values),{values:u.slice(0,
128),dynamic:c,fragments:c,completeValues:d.slice(0,128)}}function Io(f){return e.default.isBinaryExpression(f)&&f.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&
f.operatorToken.kind<=e.default.SyntaxKind.LastAssignment}function gs(f){return(e.default.isPrefixUnaryExpression(f)||e.default.isPostfixUnaryExpression(f))&&(f.
operator===e.default.SyntaxKind.PlusPlusToken||f.operator===e.default.SyntaxKind.MinusMinusToken)}function le(f){if(f&&(e.default.isIdentifier(f)||e.default.isStringLiteralLike(
f)||e.default.isNumericLiteral(f)))return f.text}function Ge(f,i,u=new Set){if(u.has(f))return;if(u=new Set(u).add(f),e.default.isStringLiteralLike(f)||e.default.
isNumericLiteral(f))return f.text;if(e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f)||e.default.isNonNullExpression(f)||e.default.isSatisfiesExpression(
f))return Ge(f.expression,i,u);if(e.default.isBinaryExpression(f)&&f.operatorToken.kind===e.default.SyntaxKind.PlusToken){let d=Ge(f.left,i,u),m=Ge(f.right,i,u);
return d!==void 0&&m!==void 0?d+m:void 0}let r=i?.getSymbolAtLocation(f);r&&r.flags&e.default.SymbolFlags.Alias&&(r=i?.getAliasedSymbol(r));let c=r?.valueDeclaration;
return c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer?Ge(c.initializer,
i,u):void 0}function pe(f,i){if(e.default.isPropertyAccessExpression(f))return{receiver:f.expression,name:f.name.text};if(e.default.isElementAccessExpression(f))
return{receiver:f.expression,name:f.argumentExpression?Ge(f.argumentExpression,i):void 0}}function bt(f){return e.default.canHaveDecorators(f)?e.default.getDecorators(
f)??[]:[]}function Wo(f,i){for(let u of i.statements){if(!e.default.isImportDeclaration(u)||!e.default.isStringLiteral(u.moduleSpecifier))continue;let r=u.importClause?.
namedBindings;if(r&&e.default.isNamedImports(r)&&e.default.isIdentifier(f)){let c=r.elements.find(d=>d.name.text===f.text);if(c)return{module:u.moduleSpecifier.
text,export:c.propertyName?.text??c.name.text}}if(r&&e.default.isNamespaceImport(r)&&e.default.isPropertyAccessExpression(f)&&e.default.isIdentifier(f.expression)&&
r.name.text===f.expression.text)return{module:u.moduleSpecifier.text,export:f.name.text}}}function Be(f,i,u){let r=Wo(f,i),c=r?.module==="@angular/core"?r.export:
void 0;if(c&&u){let d=e.default.isPropertyAccessExpression(f)?f.expression:f;u.getSymbolAtLocation(d)?.declarations?.some(s=>e.default.isImportSpecifier(s)||e.default.
isNamespaceImport(s)||e.default.isImportClause(s))||(c=void 0)}if(!c&&u){let d=u.getSymbolAtLocation(e.default.isPropertyAccessExpression(f)?f.name:f),m=new Set;
for(;d&&!m.has(d)&&m.size<32;){if(m.add(d),d.declarations?.some(s=>s.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){c=
d.name;break}for(let s of d.declarations??[]){let g=e.default.isImportSpecifier(s)?s.parent.parent.parent:e.default.isExportSpecifier(s)?s.parent.parent:void 0;
g&&(e.default.isImportDeclaration(g)||e.default.isExportDeclaration(g))&&g.moduleSpecifier&&e.default.isStringLiteral(g.moduleSpecifier)&&g.moduleSpecifier.text===
"@angular/core"&&(e.default.isImportSpecifier(s)||e.default.isExportSpecifier(s))&&(c=s.propertyName?.text??s.name.text)}if(c||!(d.flags&e.default.SymbolFlags.Alias))
break;d=u.getImmediateAliasedSymbol(d)}}return c}function Uo(f,i,u){let r=Be(f,i,u);if(r==="Component")return"component";if(r==="Directive")return"directive"}var Vo=new WeakMap,
Ro=new Map([[te.ASTWithSource,"ASTWithSource"],[te.LiteralPrimitive,"LiteralPrimitive"],[te.LiteralArray,"LiteralArray"],[te.LiteralMap,"LiteralMap"],[te.Conditional,
"Conditional"],[te.Binary,"Binary"],[te.PropertyRead,"PropertyRead"],[te.Call,"Call"],[te.Interpolation,"Interpolation"],[te.PrefixNot,"PrefixNot"]]);function jt(f){
let i=Vo.get(f);if(i)return i;i=[];function u(r){e.default.isClassDeclaration(r)&&i.push(r),e.default.forEachChild(r,u)}return u(f),Vo.set(f,i),i}function ut(f,i){
for(let u of bt(f)){if(!e.default.isCallExpression(u.expression))continue;let r=Uo(u.expression.expression,f.getSourceFile(),i);if(r&&u.expression.arguments[0])
return{kind:r,expression:u.expression.arguments[0]}}}var An=class f{constructor(i,u=[],r=new Map,c=new Map,d=[],m=new Map){this.checker=i;this.libraries=u;this.
bindings=r;this.ranges=c;this.sources=d;this.builtinIntegrity=m}checker;libraries;bindings;ranges;sources;builtinIntegrity;referenceCache=new WeakMap;referenceState={
indexed:new Set,bySymbol:new Map};computedOwnerEscapeCache=new WeakMap;ownerExposure={indexed:!1,owners:new Set};methodReplacementState={indexed:!1,writes:[],byMethod:new WeakMap};symbol(i){
return e.default.isIdentifier(i)&&e.default.isShorthandPropertyAssignment(i.parent)&&i.parent.name===i?this.checker?.getShorthandAssignmentValueSymbol(i.parent):
this.checker?.getSymbolAtLocation(e.default.isPropertyAccessExpression(i)?i.name:i)}computedValue(i,u=new Set){if(!i||!e.default.isCallExpression(i)||Be(i.expression,
i.getSourceFile(),this.checker)!=="computed")return{values:[],dynamic:!0};let r=i.arguments[0];return!r||!e.default.isArrowFunction(r)||r.parameters.length?{values:[],
dynamic:!0}:e.default.isBlock(r.body)?this.blockValue(r.body,u):this.evaluate(r.body,u)}fork(){let i=new f(this.checker,this.libraries,new Map(this.bindings),new Map(
[...this.ranges].map(([u,r])=>[u,{...r}])),this.sources,this.builtinIntegrity);return i.referenceCache=this.referenceCache,i.referenceState=this.referenceState,
i.computedOwnerEscapeCache=this.computedOwnerEscapeCache,i.ownerExposure=this.ownerExposure,i.methodReplacementState=this.methodReplacementState,i}unwrapped(i){
for(;e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(i)||e.default.isSatisfiesExpression(
i);)i=i.expression;return i}standard(i,u){let r=this.symbol(i);return r?.name===u&&!!r.declarations?.some(c=>this.libraries.some(d=>Q(d,c.getSourceFile().fileName)))}ownInstanceFieldWrite(i){
if(!e.default.isPropertyAccessExpression(i)||i.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;let u=i;for(;u.parent&&!e.default.isClassDeclaration(
u.parent);)if(u=u.parent,e.default.isFunctionExpression(u)||e.default.isFunctionDeclaration(u))return!1;let r=u.parent;return!!r&&e.default.isClassDeclaration(r)&&
!r.heritageClauses?.length&&r.members.some(c=>e.default.isPropertyDeclaration(c)&&le(c.name)===i.name.text)}unknownIntrinsicMember(i,u){if(!e.default.isElementAccessExpression(
i)||Ge(i.argumentExpression,this.checker)!==void 0)return!1;let r=this.unwrapped(i.expression),c=8;for(;e.default.isIdentifier(r)&&c-- >0;){let g=this.symbol(r)?.
valueDeclaration;if(!g||!e.default.isVariableDeclaration(g)||!g.initializer)break;r=this.unwrapped(g.initializer)}let d=this.checker?.getTypeAtLocation(r);if(u===
"Array"?e.default.isArrayLiteralExpression(r)||!!d&&!!this.checker?.isArrayType(d):e.default.isRegularExpressionLiteral(r)||d?.getSymbol()?.name==="RegExp")return!0;
let s=i;for(;(e.default.isParenthesizedExpression(s.parent)||e.default.isAsExpression(s.parent)||e.default.isNonNullExpression(s.parent))&&s.parent.expression===
s;)s=s.parent;return!!d&&!!(d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&e.default.isCallExpression(s.parent)&&s.parent.arguments.includes(s)&&
!!pe(s.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(pe(s.parent.expression,this.checker).name??"")}builtinIntact(i){
let u=this.builtinIntegrity.get(i);if(u!==void 0)return u;let r=!0,c=d=>{if(!r||e.default.isTypeNode(d))return;e.default.isIdentifier(d)&&["Function","eval"].includes(
d.text)&&this.standard(d,d.text)&&(r=!1);let m=pe(d,this.checker);if(m?.name&&["constructor","eval","Function"].includes(m.name)&&(r=!1),e.default.isCallExpression(
d)){let s=pe(d.expression,this.checker);if(s?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(s.name)&&d.arguments[0]){let g=d.arguments[0],
T=8;for(;e.default.isIdentifier(g)&&T-- >0;){let b=this.symbol(g)?.valueDeclaration;if(!b||!e.default.isVariableDeclaration(b)||!b.initializer)break;g=this.unwrapped(
b.initializer)}this.unknownIntrinsicMember(g,i==="Array"?"Array":"RegExp")&&(r=!1)}}if(i==="Array"){let s=pe(d,this.checker),g=s?.name;if(g&&["includes","map","\
filter","some","every","find"].includes(g)&&this.written(this.accessUse(d))&&!this.ownInstanceFieldWrite(d)&&(r=!1),this.unknownIntrinsicMember(d,"Array")&&(r=!1),
g&&["constructor","__proto__","prototype"].includes(g)&&!(g==="prototype"&&s&&this.standard(s.receiver,"Object"))&&(r=!1),s&&this.standard(s.receiver,"Object")&&
(g===void 0||["getPrototypeOf","setPrototypeOf"].includes(g))&&(r=!1),g&&["getPrototypeOf","setPrototypeOf"].includes(g)&&(r=!1),e.default.isIdentifier(d)&&d.text===
"Object"&&this.standard(d,"Object")&&this.accessUse(d)===d&&(r=!1),e.default.isBindingElement(d)){let T=d.propertyName?e.default.isComputedPropertyName(d.propertyName)?
Ge(d.propertyName.expression,this.checker):le(d.propertyName):le(d.name);(T===void 0?d.propertyName&&e.default.isComputedPropertyName(d.propertyName):["construc\
tor","prototype","__proto__"].includes(T))&&(r=!1)}if(e.default.isIdentifier(d)&&d.text==="Reflect"&&this.standard(d,"Reflect")&&(r=!1),e.default.isCallExpression(
d)){let T=pe(d.expression,this.checker);if(T?.name==="defineProperty"&&this.standard(T.receiver,"Object")&&d.arguments[1]){let b=Ge(d.arguments[1],this.checker);
(b===void 0||["includes","map","filter","some","every","find"].includes(b))&&(r=!1)}}}if(e.default.isIdentifier(d)&&d.text===i&&this.standard(d,i)){let s=this.accessUse(
d),g=!!this.checker&&!!(this.checker.getTypeAtLocation(s).flags&(e.default.TypeFlags.NumberLike|e.default.TypeFlags.StringLike|e.default.TypeFlags.BooleanLike)),
T=e.default.isCallExpression(s.parent)&&s.parent.expression===s||e.default.isNewExpression(s.parent)&&s.parent.expression===s,b=e.default.isPropertyAccessExpression(
s)&&s.expression===d&&!!this.checker?.getTypeAtLocation(s).getCallSignatures().length,v=s.parent,A=i==="Number"&&s===d&&e.default.isCallExpression(v)&&v.arguments.
includes(s)&&e.default.isPropertyAccessExpression(v.expression)&&["map","filter","some","every","find"].includes(v.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(v.expression.expression))&&!!this.symbol(v.expression)?.declarations?.some(M=>this.libraries.some(J=>Q(J,M.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(s)||!g&&!T&&!b&&!A)&&(r=!1)}e.default.forEachChild(d,c)};for(let d of this.sources)c(d);return this.builtinIntegrity.
set(i,r),r}nativeIntact(i){return this.builtinIntact(i)}hasOwnCall(i){return e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(i.expression)&&
i.expression.name.text==="hasOwn"&&this.standard(i.expression.expression,"Object")&&this.builtinIntact("Object")&&i.arguments.length===2}refine(i,u,r){if(i=this.
unwrapped(i),e.default.isPrefixUnaryExpression(i)&&i.operator===e.default.SyntaxKind.ExclamationToken){this.refine(i.operand,!u,r);return}if(e.default.isBinaryExpression(
i)&&(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken&&!u||i.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken&&u)){this.refine(i.left,u,
r),this.refine(i.right,u,r);return}if(e.default.isBinaryExpression(i)&&e.default.isTypeOfExpression(this.unwrapped(i.left))&&e.default.isStringLiteralLike(i.right)&&
i.right.text==="string"&&([e.default.SyntaxKind.EqualsEqualsEqualsToken,e.default.SyntaxKind.EqualsEqualsToken].includes(i.operatorToken.kind)&&u||[e.default.SyntaxKind.
ExclamationEqualsEqualsToken,e.default.SyntaxKind.ExclamationEqualsToken].includes(i.operatorToken.kind)&&!u)){let b=this.unwrapped(this.unwrapped(i.left).expression),
v=e.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;v&&(e.default.isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(v).some(
A=>this.written(this.accessUse(A)))&&this.ranges.set(v,{...this.ranges.get(v),string:!0})}let c,d,m,s=!1;if(u&&e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.name.text==="isSafeInteger"&&this.standard(i.expression.expression,"Number")&&this.builtinIntact("Number")&&i.arguments.length===1&&
(c=i.arguments[0],s=!0),e.default.isBinaryExpression(i)){let b=i.operatorToken.kind,v=this.evaluate(i.right,r);if(!v.dynamic&&v.values.length===1&&typeof v.values[0]==
"number"){let A=v.values[0];c=i.left,u||(b={[e.default.SyntaxKind.LessThanToken]:e.default.SyntaxKind.GreaterThanEqualsToken,[e.default.SyntaxKind.LessThanEqualsToken]:e.default.
SyntaxKind.GreaterThanToken,[e.default.SyntaxKind.GreaterThanToken]:e.default.SyntaxKind.LessThanEqualsToken,[e.default.SyntaxKind.GreaterThanEqualsToken]:e.default.
SyntaxKind.LessThanToken}[b]??e.default.SyntaxKind.Unknown),b===e.default.SyntaxKind.LessThanToken?m=Math.ceil(A)-1:b===e.default.SyntaxKind.LessThanEqualsToken?
m=Math.floor(A):b===e.default.SyntaxKind.GreaterThanToken?d=Math.floor(A)+1:b===e.default.SyntaxKind.GreaterThanEqualsToken?d=Math.ceil(A):c=void 0}}if(c){let b=this.
unwrapped(c),v=e.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;if(v&&(e.default.isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(
v).some(A=>this.written(this.accessUse(A)))){let A={...this.ranges.get(v)};if(s&&(A.integer=!0),d!==void 0&&(A.min=Math.max(A.min??-1/0,d)),m!==void 0&&(A.max=Math.
min(A.max??1/0,m)),this.ranges.set(v,A),A.integer&&Number.isSafeInteger(A.min)&&Number.isSafeInteger(A.max)&&A.max-A.min<128){let M=Array.from({length:Math.max(
0,A.max-A.min+1)},(q,$)=>A.min+$),J=this.bindings.get(v);this.bindings.set(v,{values:J&&!J.dynamic?J.values.filter(q=>M.includes(q)):M,dynamic:!1})}}}if(!u||!e.default.
isCallExpression(i))return;let g,T;if(e.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Array")&&i.arguments.
length===1){let b=this.evaluate(i.expression.expression,r);!b.dynamic&&b.values.every(v=>Array.isArray(v)&&!vt.has(v)&&v.every(A=>typeof A=="string"||typeof A==
"number"))&&(g=i.arguments[0],T={values:b.values.flatMap(v=>v),dynamic:!1})}else if(this.hasOwnCall(i)){let b=this.evaluate(i.arguments[0],r),v=this.unwrapped(i.
arguments[1]),A=e.default.isIdentifier(v)?this.symbol(v)?.valueDeclaration:void 0,M=this.evaluate(v,r);(A&&this.ranges.get(A)?.string||!M.dynamic&&M.values.length>
0&&M.values.every(q=>typeof q=="string"))&&!b.dynamic&&b.values.every(q=>!!q&&typeof q=="object"&&!Array.isArray(q))&&(g=i.arguments[1],T={values:b.values.flatMap(
q=>Object.keys(q)),dynamic:!1})}if(g&&T){g=this.unwrapped(g);let b=e.default.isIdentifier(g)?this.symbol(g)?.valueDeclaration:void 0;if(b&&(e.default.isParameter(
b)||e.default.isVariableDeclaration(b))&&!this.references(b).some(v=>this.written(this.accessUse(v)))){let v=this.bindings.get(b);this.bindings.set(b,v&&!v.dynamic?
{values:v.values.filter(A=>T.values.includes(A)),dynamic:!1}:T)}}}blockValue(i,u){let r=[],c=256,d=(s,g)=>{let T=g;for(let b of s){let v=[];for(let A of T){if(--c<
0){r.push({values:[],dynamic:!0});continue}let M=A.evaluator,J=Do(b,i,this.checker);if(J){let q=M.evaluate(J.collection,u),$=q.values.filter(oe=>Array.isArray(oe)&&
!vt.has(oe)),Z=$.flat().filter(it),se=!q.dynamic&&$.length===q.values.length&&$.length>0&&$.every(oe=>oe.length<=32&&oe.every(it)),X=M.evaluate(J.input,u),re=X.
dynamic?Z:Z.filter(oe=>Pe(X.values).some(ae=>oe===ae));r.push({values:re,dynamic:!se||A.uncertain}),v.push({...A,uncertain:A.uncertain||!se});continue}if(e.default.
isReturnStatement(b)){let q=b.expression?M.evaluate(b.expression,u):{values:[void 0],dynamic:!1};r.push({...q,dynamic:q.dynamic||A.uncertain})}else if(!e.default.
isThrowStatement(b))if(e.default.isBlock(b))v.push(...d(b.statements,[A]));else if(e.default.isIfStatement(b)){let q=M.evaluate(b.expression,u),$=Pe(q.values).filter(
Z=>Z!==Ee);for(let Z of[!0,!1]){if(!q.dynamic&&!$.some(re=>!!re===Z))continue;let se={evaluator:M.fork(),uncertain:A.uncertain};se.evaluator.refine(b.expression,
Z,u);let X=Z?b.thenStatement:b.elseStatement;v.push(...X?d(e.default.isBlock(X)?X.statements:[X],[se]):[se])}}else if(e.default.isVariableStatement(b)&&b.declarationList.
flags&e.default.NodeFlags.Const&&b.declarationList.declarations.every(q=>e.default.isIdentifier(q.name))){for(let q of b.declarationList.declarations)M.bindings.
set(q,M.declarationValue(q,u));v.push(A)}else{let q=$=>{e.default.isFunctionLike($)||e.default.isClassDeclaration($)||e.default.isClassExpression($)||(e.default.
isReturnStatement($)&&$.expression&&r.push({...M.evaluate($.expression,u),dynamic:!0}),e.default.forEachChild($,q))};q(b);for(let[$,Z]of M.bindings)M.bindings.set(
$,{...Z,dynamic:!0});v.push({evaluator:M,uncertain:!0})}}T=v}return T},m=d(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return m.length&&r.push({values:[
void 0],dynamic:m.some(s=>s.uncertain)}),r.length?He(r):{values:[],dynamic:!1}}argumentValue(i,u){let r=u.dynamic;for(let c of this.references(i)){let d=!1,m=c;
for(;m.parent&&m.parent!==i.parent;){if(m=m.parent,e.default.isTryStatement(m)||e.default.isFunctionLike(m)){d=!1;break}e.default.isThrowStatement(m)&&(d=!0)}if(!d&&
(this.written(this.accessUse(c))&&(r=!0),u.values.some(s=>!!s&&typeof s=="object"))){let s=c.parent;!(e.default.isPropertyAccessExpression(s)&&s.expression===c&&
["includes","join"].includes(s.name.text)&&e.default.isCallExpression(s.parent)&&s.parent.expression===s&&this.builtinIntact("Array")&&u.values.every(T=>Array.isArray(
T)&&T.every(b=>b===null||["string","number","boolean","undefined"].includes(typeof b))))&&this.objectReferenceUnsafe(c,u)&&(r=!0)}}return{...u,dynamic:r}}methodReplacementConstructor(i,u,r=new Set){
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
g.parent))&&g.parent.expression===g;)g=g.parent;let T=e.default.isCallExpression(g.parent)&&g.parent.expression===g,b=!1;if(T&&e.default.isFunctionExpression(s)&&
!s.name){let v=A=>{e.default.isIdentifier(A)&&A.text==="arguments"&&(b=!0),b||e.default.forEachChild(A,v)};v(s)}if(T&&(!e.default.isFunctionExpression(s)||!s.name&&
!b))continue}return s}if(e.default.isSourceFile(s))return s}return m.getSourceFile()};return c.getSourceFile()===i.getSourceFile()&&i.getStart()<c.getEnd()&&d(c)===
d(i)?void 0:this.methodReplacementCallable(c.initializer,u)}}}methodReplacements(i){let u=this.methodReplacementState,r=u.byMethod.get(i);if(r)return r;if(!u.indexed){
u.indexed=!0;let m=s=>{if(!e.default.isTypeNode(s)){if(e.default.isBinaryExpression(s)&&s.operatorToken.kind===e.default.SyntaxKind.EqualsToken){let g=pe(this.unwrapped(
s.left),this.checker);g&&u.writes.push({...g,value:s.right})}if(e.default.isCallExpression(s)&&s.arguments.length===2){let g=pe(this.unwrapped(s.expression),this.
checker),T=this.unwrapped(s.arguments[1]);if(g?.name==="assign"&&this.standard(this.unwrapped(g.receiver),"Object")&&this.builtinIntact("Object")&&e.default.isObjectLiteralExpression(
T)&&T.properties.every(b=>(e.default.isPropertyAssignment(b)||e.default.isShorthandPropertyAssignment(b))&&le(b.name)!==void 0)){let b=new Map;for(let v of T.properties)
e.default.isPropertyAssignment(v)&&le(v.name)!=="__proto__"?b.set(le(v.name),v.initializer):e.default.isShorthandPropertyAssignment(v)&&b.set(v.name.text,v.name);
for(let[v,A]of b)u.writes.push({receiver:s.arguments[0],name:v,value:A})}}e.default.forEachChild(s,m)}};for(let s of this.sources.length?this.sources:[i.getSourceFile()])
m(s)}let c=[],d=le(i.name);for(let m of u.writes){if(!d||m.name!==d||!this.methodReplacementReceiver(m.receiver,i))continue;let s=this.methodReplacementCallable(
m.value);!s?.body||s.asteriskToken||s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||s.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||
g.initializer)||c.push(s)}return u.byMethod.set(i,c),c}methodValue(i,u,r=new Set){if(!i.body||r.has(i)||r.size>40||!e.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(T=>T.kind===e.default.SyntaxKind.ProtectedKeyword||T.kind===e.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(T=>T.kind===e.default.SyntaxKind.AsyncKeyword||
T.kind===e.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(T=>!e.default.isIdentifier(T.name)||T.dotDotDotToken||T.initializer))return{values:[],
dynamic:!0};let c=this.methodReplacements(i),d=c.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(T=>this.written(this.accessUse(T))),m=this.
fork();for(let[T,b]of this.runtimeParameters(i).entries())m.bindings.set(b,this.argumentValue(b,u[T]??{values:[],dynamic:!0}));let s=new Set(r).add(i),g=He([m.blockValue(
i.body,s),...c.map(T=>{if(!T.body)return{values:[],dynamic:!0};let b=this.fork();for(let[A,M]of this.runtimeParameters(T).entries())b.bindings.set(M,this.argumentValue(
M,u[A]??{values:[],dynamic:!0}));let v=new Set(s).add(T);return e.default.isBlock(T.body)?b.blockValue(T.body,v):b.evaluate(T.body,v)})]);return d?{...g,dynamic:!0,
classDomain:void 0}:g}runtimeParameters(i){return i.parameters.filter(u=>!e.default.isIdentifier(u.name)||u.name.text!=="this")}functionValue(i,u){let r=this.symbol(
i.expression);r&&r.flags&e.default.SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let c=r?.valueDeclaration;if(c&&e.default.isMethodDeclaration(c))return this.
methodValue(c,i.arguments.map(g=>this.evaluate(g,u)),u);let d=c&&e.default.isFunctionDeclaration(c)?c:c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(
c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer&&e.default.isArrowFunction(c.initializer)?c.initializer:void 0;if(!d?.body||d.getSourceFile().
isDeclarationFile||!c||u.has(d)||u.size>40||d.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||e.default.isFunctionDeclaration(d)&&d.asteriskToken||
d.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||g.initializer)||this.references(c).some(g=>this.written(this.accessUse(g))))return;let m=this.
fork();for(let[g,T]of this.runtimeParameters(d).entries()){let b=this.evaluate(i.arguments[g],u);m.bindings.set(T,this.argumentValue(T,b))}let s=new Set(u).add(
d);return e.default.isBlock(d.body)?m.blockValue(d.body,s):m.evaluate(d.body,s)}exported(i){if(!e.default.isVariableDeclaration(i)||!e.default.isVariableDeclarationList(
i.parent)||!e.default.isVariableStatement(i.parent.parent))return!1;let u=i.parent.parent,r=u.parent;if(!e.default.isSourceFile(r))return!1;if(u.modifiers?.some(
m=>m.kind===e.default.SyntaxKind.ExportKeyword))return!0;let c=i.name,d=c&&this.checker?.getSymbolAtLocation(c);return!!d&&r.statements.some(m=>e.default.isExportDeclaration(
m)&&m.exportClause&&e.default.isNamedExports(m.exportClause)&&m.exportClause.elements.some(s=>this.checker?.getExportSpecifierLocalTargetSymbol(s)===d))}inputOwned(i){
if(bt(i).some(s=>Be(e.default.isCallExpression(s.expression)?s.expression.expression:s.expression,i.getSourceFile(),this.checker)==="Input"))return!0;if(!e.default.
isClassDeclaration(i.parent))return!1;let u=ut(i.parent,this.checker),r=u&&et(u.expression,this)?.get("inputs");if(!r)return!1;let c=this.evaluate(r),d=le(i.name),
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
g=>!g||typeof g!="object"||Object.values(g).some(T=>T!==null&&typeof T=="object")))return!0;c=c.flatMap(g=>Object.values(g)),d=m;continue}c=c.flatMap(g=>g&&typeof g==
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
r.propertyName)?Ge(r.propertyName.expression,this.checker):le(r.propertyName):le(r.name);(d===void 0?r.propertyName&&e.default.isComputedPropertyName(r.propertyName):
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
forEachChild(b,g)},T=b=>{if(e.default.isTypeNode(b)){g(b);return}if((e.default.isIdentifier(b)&&!(e.default.isPropertyAccessExpression(b.parent)&&b.parent.name===
b)||e.default.isPropertyAccessExpression(b))&&!e.default.isImportSpecifier(b.parent)&&!e.default.isImportClause(b.parent)&&!e.default.isExportSpecifier(b.parent)&&
!e.default.isExportAssignment(b.parent)){let v=this.symbol(b);v&&v.flags&e.default.SymbolFlags.Alias&&(v=this.checker?.getAliasedSymbol(v));let A=v?.valueDeclaration;
A&&e.default.isClassDeclaration(A)&&b!==A.name&&d(v)}e.default.isNewExpression(b)&&(d(this.symbol(this.unwrapped(b.expression))),s(this.checker?.getTypeAtLocation(
b))),(e.default.isAsExpression(b)||e.default.isTypeAssertionExpression(b))&&(s(this.checker?.getTypeAtLocation(b.expression)),s(this.checker?.getTypeAtLocation(
b))),(e.default.isParameter(b)||e.default.isPropertyDeclaration(b)||e.default.isVariableDeclaration(b)||e.default.isPropertyAccessExpression(b)||e.default.isElementAccessExpression(
b)||e.default.isCallExpression(b))&&s(this.checker?.getTypeAtLocation(b)),e.default.isClassDeclaration(b)&&b.heritageClauses?.some(v=>v.token===e.default.SyntaxKind.
ExtendsKeyword)&&s(this.checker?.getTypeAtLocation(b)),e.default.forEachChild(b,T)};for(let b of this.sources)T(b)}if(this.ownerExposure.owners.has(i))return!0;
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
g)),g){let T=this.referenceState.bySymbol.get(g)??[];T.push(s),this.referenceState.bySymbol.set(g,T)}}e.default.forEachChild(s,d)}};for(let s of this.sources.length?
this.sources:[i.getSourceFile()])this.referenceState.indexed.has(s)||(this.referenceState.indexed.add(s),d(s));let m=(c?this.referenceState.bySymbol.get(c)??[]:
[]).filter(s=>s!==r);return this.referenceCache.set(i,m),m}declarationValue(i,u=new Set){let r=this.evaluate(i.initializer,u),c=e.default.isVariableDeclaration(
i)?!(e.default.isVariableDeclarationList(i.parent)&&i.parent.flags&e.default.NodeFlags.Const):e.default.isPropertyDeclaration(i)?!i.modifiers?.some(m=>m.kind===
e.default.SyntaxKind.ReadonlyKeyword)||this.inputOwned(i):!1;e.default.isPropertyDeclaration(i)&&e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(
i.parent)&&(c=!0);let d=[];for(let m of this.references(i)){let s=m.parent;if(this.written(this.accessUse(m))&&(c=!0),e.default.isBinaryExpression(s)&&s.left===
m&&s.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&s.operatorToken.kind<=e.default.SyntaxKind.LastAssignment?(c=!0,s.operatorToken.kind===e.default.
SyntaxKind.EqualsToken&&d.push(this.evaluate(s.right,u))):(e.default.isPostfixUnaryExpression(s)||e.default.isPrefixUnaryExpression(s)&&[e.default.SyntaxKind.PlusPlusToken,
e.default.SyntaxKind.MinusMinusToken].includes(s.operator))&&(c=!0),r.values.some(g=>!!g&&typeof g=="object")){(this.exported(i)||e.default.isPropertyDeclaration(
i)&&!i.modifiers?.some(A=>A.kind===e.default.SyntaxKind.PrivateKeyword))&&(c=!0);let g=e.default.isShorthandPropertyAssignment(s)||e.default.isPropertyAssignment(
s)?s.parent:void 0,T=g&&e.default.isObjectLiteralExpression(g)&&e.default.isCallExpression(g.parent)&&Uo(g.parent.expression,g.getSourceFile(),this.checker),b=e.default.
isCallExpression(s)&&this.hasOwnCall(s)&&s.arguments[0]===m,v=e.default.isSpreadAssignment(s)&&r.values.every(A=>!!A&&typeof A=="object"&&!Array.isArray(A)&&Object.
values(A).every(M=>M===null||typeof M!="object"));!T&&!v&&!b&&this.objectReferenceUnsafe(m,r)&&(c=!0)}}return{...He([r,...d]),dynamic:c||r.dynamic||d.some(m=>m.
dynamic)}}parameterValues(i,u){let r=i.parent,c=e.default.isArrowFunction(r)&&e.default.isVariableDeclaration(r.parent)&&e.default.isVariableDeclarationList(r.parent.
parent)&&r.parent.parent.flags&e.default.NodeFlags.Const?r.parent:e.default.isMethodDeclaration(r)&&r.modifiers?.some(b=>b.kind===e.default.SyntaxKind.PrivateKeyword)?
r:void 0;if(!c||this.exported(c)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let d=this.references(c),m=r.parameters.indexOf(i);if(!d.length)return{
values:[],dynamic:!0};let s=d.map(b=>e.default.isCallExpression(b.parent)&&b.parent.expression===b&&b.parent.arguments[m]?this.evaluate(b.parent.arguments[m],u):
{values:[],dynamic:!0}),g=He(s),T=this.references(i).some(b=>this.written(this.accessUse(b))||g.values.some(v=>!!v&&typeof v=="object")&&this.objectReferenceUnsafe(
b,g));return{...g,dynamic:g.dynamic||T}}mapKeys(i,u){let r=this.symbol(i)?.valueDeclaration;if(!r||!(e.default.isVariableDeclaration(r)||e.default.isPropertyDeclaration(
r))||!r.initializer||!e.default.isNewExpression(r.initializer))return{values:[],dynamic:!0};if(this.exported(r)||(e.default.isVariableDeclaration(r)?!(e.default.
isVariableDeclarationList(r.parent)&&r.parent.flags&e.default.NodeFlags.Const):!r.modifiers?.some(m=>m.kind===e.default.SyntaxKind.PrivateKeyword)))return{values:[],
dynamic:!0};let c=this.symbol(r.initializer.expression);if(c?.name!=="Map"||!c.declarations?.some(m=>this.libraries.some(s=>Q(s,m.getSourceFile().fileName))))return{
values:[],dynamic:!0};if(r.initializer.arguments?.length)return{values:[],dynamic:!0};let d=[];for(let m of this.references(r)){let s=m.parent;if(!(e.default.isForOfStatement(
s)&&s.expression===m)){if(!e.default.isPropertyAccessExpression(s)||s.expression!==m||!e.default.isCallExpression(s.parent)||s.parent.expression!==s){d.push({values:[],
dynamic:!0});continue}s.name.text==="set"?(d.push(this.evaluate(s.parent.arguments[0],u)),e.default.isExpressionStatement(s.parent.parent)||d.push({values:[],dynamic:!0})):
["get","has","delete","clear","entries","keys","values"].includes(s.name.text)||d.push({values:[],dynamic:!0})}}return d.length?He(d):{values:[],dynamic:!0}}evaluate(i,u=new Set,r){
if(!i||u.has(i)||u.size>40)return{values:[],dynamic:!0};let c=r?.(i);if(c)return c;u=new Set(u).add(i);let d=m=>this.evaluate(m,u,r);if(e.default.isStringLiteralLike(
i)||e.default.isNumericLiteral(i))return{values:[e.default.isNumericLiteral(i)?Number(i.text):i.text],dynamic:!1};if(i.kind===e.default.SyntaxKind.TrueKeyword||
i.kind===e.default.SyntaxKind.FalseKeyword)return{values:[i.kind===e.default.SyntaxKind.TrueKeyword],dynamic:!1};if(i.kind===e.default.SyntaxKind.NullKeyword)return{
values:[null],dynamic:!1};if(e.default.isIdentifier(i)&&i.text==="undefined"&&this.checker&&!this.checker.getSymbolAtLocation(i)?.declarations?.length)return{values:[
void 0],dynamic:!1};if(e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(
i)||e.default.isSatisfiesExpression(i))return d(i.expression);if(e.default.isConditionalExpression(i))return li(d(i.condition),()=>d(i.whenTrue),()=>d(i.whenFalse));
if(e.default.isPrefixUnaryExpression(i)){let m=d(i.operand);return i.operator===e.default.SyntaxKind.ExclamationToken?{values:Pe(m.values).filter(s=>s!==Ee).map(
s=>!s),dynamic:m.dynamic}:[e.default.SyntaxKind.PlusToken,e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.TildeToken].includes(i.operator)?{values:m.values.
filter(s=>typeof s=="number").map(s=>i.operator===e.default.SyntaxKind.MinusToken?-s:i.operator===e.default.SyntaxKind.TildeToken?~s:s),dynamic:m.dynamic||!m.values.
every(s=>typeof s=="number")}:{values:[],dynamic:!0}}if(e.default.isBinaryExpression(i)){let m=d(i.left);if(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken)
return kn(m,()=>d(i.right),"||");if(i.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken)return kn(m,()=>d(i.right),"??");if(i.operatorToken.kind===
e.default.SyntaxKind.AmpersandAmpersandToken)return kn(m,()=>d(i.right),"&&");let s=d(i.right);if([e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.AsteriskToken,
e.default.SyntaxKind.SlashToken,e.default.SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let g=[],T=!1;for(let b of Pe(m.values))for(let v of Pe(s.values)){
if(!it(b)||!it(v)){T=!0;continue}let A=Number(b),M=Number(v),J=i.operatorToken.kind===e.default.SyntaxKind.MinusToken?A-M:i.operatorToken.kind===e.default.SyntaxKind.
AsteriskToken?A*M:i.operatorToken.kind===e.default.SyntaxKind.SlashToken?A/M:A%M;Number.isFinite(J)?g.push(J):T=!0}return{values:g.slice(0,128),dynamic:m.dynamic||
s.dynamic||T||!g.length||g.length>128}}if(i.operatorToken.kind===e.default.SyntaxKind.PlusToken)return ci(m,s)}if(e.default.isTemplateExpression(i)){let m={values:[
i.head.text],dynamic:!1};for(let s of i.templateSpans){let g=d(s.expression),T=[],b=!1;for(let A of m.values)for(let M of Pe(g.values))it(M)?T.push(`${String(A)}${String(
M)}${s.literal.text}`):b=!0;g.dynamic&&T.push(...m.values,s.literal.text);let v=[];for(let A of Ze(m))for(let M of Ze(g))it(M)&&v.push(`${String(A)}${String(M)}${s.
literal.text}`);m={values:T.slice(0,128),dynamic:m.dynamic||g.dynamic||b||T.length>128,fragments:m.dynamic||g.dynamic||b,completeValues:v.slice(0,128)}}return m}
if(e.default.isArrayLiteralExpression(i)){let m=i.elements.map(g=>e.default.isSpreadElement(g)?d(g.expression):d(g)),s=m.flatMap(g=>g.values);return ui.set(s,He(
m)),{values:[s],dynamic:m.some(g=>g.dynamic),fragments:m.some(g=>g.fragments)}}if(e.default.isObjectLiteralExpression(i)){let m={},s=!1,g=!1;for(let T of i.properties){
if(e.default.isSpreadAssignment(T)){let A=d(T.expression);s||=A.dynamic,g||=!!A.fragments;for(let M of A.values)M&&typeof M=="object"&&!Array.isArray(M)&&Object.
assign(m,M);continue}let b=le(T.name);if(!b){s=!0;continue}let v=e.default.isPropertyAssignment(T)?d(T.initializer):e.default.isShorthandPropertyAssignment(T)?d(
T.name):{values:[],dynamic:!0};m[b]=Bo(v),s||=v.dynamic,g||=!!v.fragments}return{values:[m],dynamic:s,fragments:g}}if(e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.expression.kind===e.default.SyntaxKind.ThisKeyword&&i.arguments.length===0){let m=this.symbol(i.expression)?.valueDeclaration;if(m&&
e.default.isPropertyDeclaration(m)&&m.modifiers?.some(s=>s.kind===e.default.SyntaxKind.ReadonlyKeyword)){let s=i.parent;for(;s&&!e.default.isClassDeclaration(s);)
s=s.parent;if(s===m.parent)return this.computedMemberValue(m,u)}}if(e.default.isCallExpression(i)){let m=this.functionValue(i,u);if(m)return m}if(e.default.isElementAccessExpression(
i)){let m=d(i.expression),s=d(i.argumentExpression),g=[];for(let T of m.values)for(let b of s.values)T&&typeof T=="object"&&(typeof b=="string"||typeof b=="numb\
er")&&g.push(Object.hasOwn(T,b)?T[String(b)]:Ee);return{values:Pe(g).filter(T=>T!==Ee),dynamic:m.dynamic||s.dynamic||!g.length||g.includes(Ee)}}if(e.default.isPropertyAccessExpression(
i)){let m=d(i.expression),s=[];for(let g of m.values)g&&typeof g=="object"&&!Array.isArray(g)&&g[i.name.text]!==void 0&&s.push(g[i.name.text]);if(s.length)return{
values:s,dynamic:m.dynamic||s.includes(Ee)}}if(e.default.isIdentifier(i)||e.default.isPropertyAccessExpression(i)){let m=this.symbol(i);if(m&&m.flags&e.default.
SymbolFlags.Alias)try{m=this.checker.getAliasedSymbol(m)}catch{return{values:[],dynamic:!0}}let s=m?.valueDeclaration??m?.declarations?.[0];if(s&&this.bindings.
has(s)){let g=this.bindings.get(s),T=this.references(s).flatMap(b=>e.default.isBinaryExpression(b.parent)&&b.parent.left===b&&b.parent.operatorToken.kind===e.default.
SyntaxKind.EqualsToken?[d(b.parent.right)]:[]);return T.length?{...He([g,...T]),dynamic:!0}:g}if(s&&e.default.isParameter(s))return this.parameterValues(s,u);if(s&&
e.default.isBindingElement(s)&&e.default.isArrayBindingPattern(s.parent)&&s.parent.elements[0]===s&&e.default.isVariableDeclaration(s.parent.parent)){let g=s.parent.
parent.parent;if(e.default.isVariableDeclarationList(g)&&e.default.isForOfStatement(g.parent))return this.mapKeys(g.parent.expression,u)}if(s&&e.default.isVariableDeclaration(
s)&&!s.initializer&&e.default.isVariableDeclarationList(s.parent)&&e.default.isForOfStatement(s.parent.parent)){let g=d(s.parent.parent.expression);return{values:g.
values.flatMap(T=>Array.isArray(T)?T:[]),dynamic:!(s.parent.flags&e.default.NodeFlags.Const)||g.dynamic||g.values.some(T=>!Array.isArray(T))}}if(s&&(e.default.isVariableDeclaration(
s)||e.default.isPropertyDeclaration(s)||e.default.isPropertyAssignment(s)))return this.declarationValue(s,u);if(!this.checker&&e.default.isIdentifier(i)){for(let g of i.
getSourceFile().statements)if(e.default.isVariableStatement(g)){for(let T of g.declarationList.declarations)if(e.default.isIdentifier(T.name)&&T.name.text===i.text)
return d(T.initializer)}}}return{values:[],dynamic:!0}}};function Cn(f){for(;e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f);)f=f.expression;
return f}function et(f,i,u=new Set){if(f=Cn(f),u.has(f)||u.size>40)return;if(u=new Set(u).add(f),!e.default.isObjectLiteralExpression(f)){let c=i.checker?.getSymbolAtLocation(
f);c?.flags&&c.flags&e.default.SymbolFlags.Alias&&(c=i.checker?.getAliasedSymbol(c));let d=c?.valueDeclaration;return d&&e.default.isVariableDeclaration(d)&&d.initializer&&
d.initializer!==f?et(d.initializer,i,u):void 0}let r=new Map;for(let c of f.properties)if(e.default.isPropertyAssignment(c)){let d=le(c.name);d&&r.set(d,c.initializer)}else
e.default.isShorthandPropertyAssignment(c)&&r.set(c.name.text,c.name);return r}function xe(f){return f.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
xe({values:i,dynamic:!1}):[])}var Mo=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function hs(f){let i=[],u=new An;for(let[r,c]of f){if(!r.endsWith(".ts"))continue;let d=e.default.createSourceFile(r,c,e.default.ScriptTarget.Latest,!0);for(let m of jt(
d)){let s=ut(m);if(!s)continue;let g=et(s.expression,u),T=xe(u.evaluate(g?.get("selector")))[0];T&&i.push({file:r,name:m.name?.text??"(anonymous)",selector:T,kind:s.
kind})}}return i.sort((r,c)=>r.file.localeCompare(c.file)||r.name.localeCompare(c.name))}async function ys(f){let i=f.policy.checks;if(!i)return{status:"not_con\
figured",valid:!f.requireSourceChecks&&f.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let u=K.default.resolve(f.root),r=K.default.resolve(
u,f.config.output),c=new Map,d=[],m=[],s=0,g=new Set,T=t=>{let n=JSON.stringify([t.file,t.line,t.column,t.rule,t.source,t.message,t.severity]);g.has(n)||(g.add(
n),d.push(t))},b=new Map,v={policy:f.policy,emit:T,recordProperty(t,n){let a=b.get(t)??new Set;a.add(n),b.set(t,a)},checked:()=>{s++},utilities:await vo()},A=(t,n,a=0)=>({
file:Mt(u,t),text:n,offset:a}),M=(t,n,a,o="",p=0,l="error",y)=>T(_e(A(t,o,p),n,l,a,l==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",y));async function J(t){if(!Q(u,t)){M(t,"source-error","Source path escapes the project root.");return}let n=K.default.
relative(u,t).split(K.default.sep),a=u;try{for(let o of n)if(a=K.default.join(a,o),(await yt.default.lstat(a)).isSymbolicLink()){M(t,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await yt.default.stat(t)).isFile()){M(t,"source-error","Expected a source file.");return}return await yt.default.
readFile(t,"utf8")}catch(o){M(t,"source-error",`Cannot read source: ${o.message}`);return}}let q=[];for(let t of i.i18n?.dictionaries??[]){let n=K.default.resolve(
u,t.file),a=await J(n);if(a!==void 0)try{q.push((0,Ln.readMessageDictionary)(a,t.complete))}catch(o){M(n,"source-error",`Cannot use message dictionary: ${o.message}`,
a)}}let $=i.i18n?(0,Ln.createMessageChecks)(i.i18n,q,{messages:new Map(Object.entries(No)),complete:!0}):void 0,Z=(t,n,a,o,p)=>(l,y,F,S,E,h,w=[],x={start:E,end:h})=>{
s++;let L=a.slice(x.start,x.end).trim(),C=(0,Le.withBaselineSubject)(_e(A(t,n,o(E)),l,y,F,S,L),"i18n",F,L);T(p?(0,Le.withBaselineContext)(C,...p,...w):C)},se=[],
X=K.default.join(u,"angular.json"),re,oe=!1;try{await yt.default.lstat(X),oe=!0}catch(t){t.code!=="ENOENT"&&M(X,"source-error",`Cannot inspect Angular workspace\
: ${t.message}`)}if(oe){let t=await J(X);if(t!==void 0)try{let n=(0,Le.workspaceSourceRoots)(X,t);n.length===1&&(re=n[0].styles);for(let{name:a,sourceRoot:o}of n){
let p=K.default.resolve(u,o),l=!Q(r,p)&&!K.default.relative(u,p).split(K.default.sep).some(F=>Rt.has(F));if(l&&i.source_roots.some(F=>Q(K.default.resolve(u,F),p)))
continue;let y=i.excluded_projects?.find(F=>F.name===a);if(y)se.push({name:a,source_root:o,reason:y.reason});else{let F=l&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";T(_e(A(X,t),"uncovered-project","warning",`Angular proj\
ect ${a} is outside the inspected source roots: ${o}.`,`${F} For an intentional exclusion, record ${JSON.stringify(a)} with a reason in checks.excluded_projects\
.`,a))}}}catch(n){M(X,"parse-error",n.message,t)}}async function ae(t){if(!Q(u,t))return M(t,"source-error","Source root escapes the project root."),0;if(Q(r,t)||
K.default.relative(u,t).split(K.default.sep).some(n=>Rt.has(n)))return 0;try{let n=await yt.default.lstat(t);if(n.isSymbolicLink())return M(t,"source-error","Sy\
mlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let p of(await yt.default.readdir(t)).sort())o+=await ae(K.default.join(t,p));return o}
if(!n.isFile()||!ms.has(K.default.extname(t)))return 0;let a=await J(t);return a===void 0?0:(c.set(t,a),1)}catch(n){return M(t,"source-error",`Cannot enumerate \
source: ${n.message}`),0}}for(let t of i.source_roots){let n=K.default.resolve(u,t);await ae(n)||M(n,"source-error","Configured source root contains no inspecta\
ble source files.")}let ce=[],ue=[];function _(t){let n=u;for(let a of K.default.relative(u,t).split(K.default.sep)){n=K.default.join(n,a);try{if(Re.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let ee=i.local_component_roots===void 0?[u]:[];for(let t of i.local_component_roots??[]){let n=K.default.resolve(
u,t);if(!Q(u,n)||Q(r,n)||_(n)||K.default.relative(u,n).split(K.default.sep).some(a=>Rt.has(a.toLowerCase()))){M(n,"source-error","Local component root must be a\
 project source directory without symlinks.");continue}try{if(Re.default.statSync(n).isDirectory()){ee.push(n);continue}}catch{}M(n,"source-error","Local compon\
ent root is not an accessible source directory.")}function fe(t){return/\.d\.(?:ts|mts|cts)$/.test(t)||K.default.basename(t)==="package.json"}function ge(t,n=!1){
let a=K.default.resolve(t);if(!n&&(fe(a)||/\.(?:js|mjs|cjs)$/.test(a))){let o=[...ce,...fe(a)?ue:[]].find(p=>Q(p,a));if(o)try{return Q(Re.default.realpathSync(o),
Re.default.realpathSync(a))}catch{return!0}}return!(!Q(u,a)||_(a)||!n&&Q(K.default.join(u,"node_modules"),a))}function de(t,n=!1){let a=K.default.resolve(t);if(!ge(
a,n)){M(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=Re.default.readFileSync(
a,"utf8");return!n&&Q(u,a)&&!Q(K.default.join(u,"node_modules"),a)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(a)&&!fe(a)&&St(a,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&M(a,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function he(t,n=!1){let a=K.default.resolve(t);if(!ge(a,n))return(n||Re.default.
existsSync(a))&&M(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return Re.default.statSync(
a).isFile()}catch{return!1}}function Te(t,n=!1){let a=K.default.resolve(t);if(!n&&[...ce,...ue].some(o=>Q(o,a)))try{return[...ce,...ue].some(o=>Q(Re.default.realpathSync(
o),Re.default.realpathSync(a)))&&Re.default.statSync(a).isDirectory()}catch{return!1}if(!Q(u,a)||_(a))return!1;try{return Re.default.statSync(a).isDirectory()}catch{
return!1}}let ve={useCaseSensitiveFileNames:e.default.sys.useCaseSensitiveFileNames,readFile:t=>de(t,!0),fileExists:t=>he(t,!0),readDirectory:t=>(Te(t,!0)||M(K.default.
resolve(t),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},ot=new Set;function St(t,n){if(ot.has(t))return;ot.
add(t);let a=e.default.createSourceFile(t,n,e.default.ScriptTarget.Latest,!0),o=l=>{(l.startsWith(".")||K.default.isAbsolute(l))&&!ge(K.default.resolve(K.default.
dirname(t),l))&&M(t,"source-error",`Imported application source is outside the project or symlinked: ${l}`)};function p(l){(e.default.isImportDeclaration(l)||e.default.
isExportDeclaration(l))&&l.moduleSpecifier&&e.default.isStringLiteralLike(l.moduleSpecifier)&&o(l.moduleSpecifier.text),e.default.isImportTypeNode(l)&&e.default.
isLiteralTypeNode(l.argument)&&e.default.isStringLiteralLike(l.argument.literal)&&o(l.argument.literal.text),e.default.isCallExpression(l)&&l.expression.kind===
e.default.SyntaxKind.ImportKeyword&&l.arguments[0]&&e.default.isStringLiteralLike(l.arguments[0])&&o(l.arguments[0].text),e.default.forEachChild(l,p)}p(a);for(let l of a.
referencedFiles)o(l.fileName.startsWith(".")?l.fileName:"./"+l.fileName)}for(let[t,n]of c)t.endsWith(".ts")&&St(t,n);let Fe={target:e.default.ScriptTarget.Latest,
module:e.default.ModuleKind.ESNext,moduleResolution:e.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let t=K.default.
resolve(u,i.tsconfig),n=await J(t);if(n!==void 0){let a=e.default.parseConfigFileTextToJson(t,n);if(a.error)M(t,"parse-error",e.default.flattenDiagnosticMessageText(
a.error.messageText,`
`),n);else{let o=e.default.parseJsonConfigFileContent(a.config,ve,K.default.dirname(t));Fe=o.options;for(let p of o.errors)p.code!==18003&&M(t,"parse-error",e.default.
flattenDiagnosticMessageText(p.messageText,`
`),n)}}}let De=e.default.createCompilerHost(Fe),ke=t=>De.getCanonicalFileName(K.default.normalize(t)),We=new Set([...c.keys()].map(ke)),Oe=t=>We.has(ke(t)),Ue=e.default.
getDefaultLibFilePath(Fe),Ce,Je=K.default.join(u,"node_modules");try{Re.default.statSync(Je).isDirectory()&&ce.push(Je,Re.default.realpathSync(Je))}catch{}if(Re.default.
existsSync(Ue)&&(Ce=K.default.dirname(Ue)),Ce&&Q(u,Ce)&&!Q(Je,Ce)&&_(Ce)&&(M(Ce,"source-error","Packaged TypeScript library roots cannot traverse a source symli\
nk."),Ce=void 0),Ce){try{ue.push(Ce,Re.default.realpathSync(Ce))}catch{}De.getDefaultLibFileName=t=>K.default.join(Ce,K.default.basename(e.default.getDefaultLibFilePath(
t))),De.getDefaultLibLocation=()=>Ce}else!Fe.noLib&&[...c.keys()].some(t=>t.endsWith(".ts"))&&M([...c.keys()].find(t=>t.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let xt=t=>{let n=K.default.resolve(t);return Q(u,n)&&!Q(Je,n)&&!_(
n)?!0:[...ce,...ue].some(a=>Q(a,n))&&(Te(n)||he(n))},Pn=[...Fe.typeRoots??[],...Fe.rootDirs??[],...Fe.baseUrl?[Fe.baseUrl]:[]],Bt=Fe.baseUrl??(typeof Fe.pathsBasePath==
"string"?Fe.pathsBasePath:i.tsconfig?K.default.dirname(K.default.resolve(u,i.tsconfig)):u);for(let t of Object.values(Fe.paths??{}))for(let n of t)Pn.push(K.default.
resolve(Bt,n.split("*")[0]||"."));for(let t of Pn)xt(t)||M(K.default.resolve(t),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(De.readFile=t=>de(t),De.fileExists=t=>he(t),De.directoryExists=t=>Te(t),De.realpath=t=>Q(u,t)&&!Q(Je,t)?t:ge(t)?(()=>{
try{return Re.default.realpathSync(t)}catch{return t}})():t,De.getDirectories=t=>Te(t)?Re.default.readdirSync(t,{withFileTypes:!0}).filter(n=>Te(K.default.join(
t,n.name))).map(n=>n.name):[],De.readDirectory=()=>[],De.getCurrentDirectory=()=>u,Ce)for(let t of Fe.lib??[])he(K.default.join(Ce,t))||M(K.default.join(Ce,t),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let we=e.default.createProgram([...c.keys()].filter(
t=>t.endsWith(".ts")),Fe,De),V=we.getTypeChecker(),B=new An(V,ue,void 0,void 0,we.getSourceFiles().filter(t=>!t.isDeclarationFile&&!Q(Je,t.fileName))),pt=K.default.
join(r,"angular"),di=t=>t.text.startsWith(".")&&Q(pt,K.default.resolve(K.default.dirname(t.getSourceFile().fileName),t.text))||(V.getSymbolAtLocation(t)?.declarations?.
some(n=>Q(pt,K.default.resolve(n.getSourceFile().fileName)))??!1),pi=e.default.createModuleResolutionCache(u,De.getCanonicalFileName,Fe);function fi(t,n,a){return e.default.
resolveModuleName(t,n.fileName,Fe,De,pi,void 0,e.default.getModeForUsageLocation(n,a,Fe)).resolvedModule}let Ko=Po({angularOutput:pt,config:f.config,compilerHost:De,
compilerOptions:Fe,resolutionCache:pi,checker:V,fileKey:ke,within:Q,resolveModule:fi,projectPath:t=>Mt(u,t),reviewValueImport(t,n,a){/^(motion|motion-dom|framer-motion|animejs|ola|shifty|tweenjs)(?:\/|$)/.
test(n.text)&&(a&&!a.isExternalLibraryImport||(s++,T(_e(A(t.fileName,t.text,n.getStart(t)),"unresolved","warning",`Review the direct motion engine reference to \
'${n.text}'. Angular component approvals do not cover this API.`,"Prefer the generated motion entry. Check dependency approval and reduced motion for specialist\
 integrations.",n.getText(t)))))},warn(t,n,a,o){T(_e(A(t.fileName,t.text,n.getStart(t)),"generated-internal-import","warning",a,o,n.getText(t)))}});for(let t of we.
getSourceFiles())Oe(t.fileName)&&Ko(t);function mi(t){let n=B.evaluate(t.right);return[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.
SyntaxKind.AmpersandAmpersandEqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken].includes(t.operatorToken.kind)?n:t.operatorToken.kind===e.default.SyntaxKind.
PlusEqualsToken?ci({values:[],dynamic:!0},n):{values:[],dynamic:!0}}function gi(t){if(Io(t)){let n;return{target:t.left,value:()=>n??=mi(t)}}if(gs(t))return{target:t.
operand,value:()=>({values:[],dynamic:!0})}}function hi(t,n){let a=le(n.name),o=t.arguments.length?B.evaluate(t.arguments[0]):{values:a===void 0?[]:[a],dynamic:a===
void 0},p=Pe(o.values);return{values:p.filter(l=>typeof l=="string").map(l=>/^attr\.(style|class|id)$/.exec(l)?.[1]??l),dynamic:o.dynamic||p.some(l=>typeof l!="\
string")}}for(let t of we.getSyntacticDiagnostics())t.file&&Oe(t.file.fileName)&&M(t.file.fileName,"parse-error",e.default.flattenDiagnosticMessageText(t.messageText,
`
`),t.file.text,t.start??0);let Wt=[],ft=t=>ce.some(n=>Q(n,t))||Q(u,t)&&K.default.relative(u,t).split(K.default.sep).includes("node_modules"),yi={...Fe,paths:void 0,
baseUrl:void 0},zo=e.default.createModuleResolutionCache(u,De.getCanonicalFileName,yi),Dn=new Map,Ut=t=>t&&t.flags&e.default.SymbolFlags.Alias?V.getAliasedSymbol(
t):t;function qo(t,n){let a=Dn.get(t);if(a!==void 0)return a;if(Dn.set(t,!1),t.text.startsWith(".")||K.default.isAbsolute(t.text)||!n.declarations?.some(S=>e.default.
isSourceFile(S)&&ft(S.fileName)))return!1;let o=t.getSourceFile(),p=fi(t.text,o,t);if(!p||!ft(p.resolvedFileName))return!1;let l=Fe.paths||Fe.baseUrl?e.default.
resolveModuleName(t.text,o.fileName,yi,De,zo,void 0,we.getModeForUsageLocation(o,t)).resolvedModule:p,y=l?.packageId?.name,F=!!l?.isExternalLibraryImport&&l.resolvedFileName===
p.resolvedFileName&&!!y&&(t.text===y||t.text.startsWith(y+"/"));return Dn.set(t,F),F}function wt(t,n,a,o){if(!e.default.isStringLiteralLike(t)||o.has(t))return[];
let p=V.getSymbolAtLocation(t);if(!p||Ut(V.getExportsOfModule(p).find(E=>E.name===n))!==a)return[];if(qo(t,p))return[{surface:{specifier:t,module:p},export:n}];
let l=new Set(o).add(t),y=[],F=[],S=!1;for(let E of p.declarations??[])if(e.default.isSourceFile(E))for(let h of E.statements){if(n==="default"&&e.default.isExportAssignment(
h)&&!h.isExportEquals){S=!0,y.push(...bi(Cn(h.expression),a,l));continue}if(!(!e.default.isExportDeclaration(h)||h.isTypeOnly)&&(!h.exportClause&&h.moduleSpecifier&&
n!=="default"&&F.push(h.moduleSpecifier),!(!h.exportClause||!e.default.isNamedExports(h.exportClause))))for(let w of h.exportClause.elements)w.name.text===n&&(S=
!0,!w.isTypeOnly&&(h.moduleSpecifier?y.push(...wt(h.moduleSpecifier,(w.propertyName??w.name).text,a,l)):y.push(...Fi(V.getExportSpecifierLocalTargetSymbol(w),a,
l))))}return S?y:F.flatMap(E=>wt(E,n,a,l))}function Fi(t,n,a){let o=[];for(let p of t?.declarations??[])e.default.isImportSpecifier(p)&&!p.isTypeOnly&&!p.parent.
parent.isTypeOnly?o.push(...wt(p.parent.parent.parent.moduleSpecifier,(p.propertyName??p.name).text,n,a)):e.default.isImportClause(p)&&!p.isTypeOnly&&o.push(...wt(
p.parent.moduleSpecifier,"default",n,a));return o}function bi(t,n,a=new Set){let o=e.default.isPropertyAccessExpression(t)?t.expression:e.default.isQualifiedName(
t)?t.left:void 0;if(!o){let F=e.default.isIdentifier(t)?B.symbol(t):V.getSymbolAtLocation(t);return Fi(F,n,a)}let p=e.default.isPropertyAccessExpression(t)?t.name.
text:t.right.text,l=V.getSymbolAtLocation(o),y=new Set;for(;l&&!y.has(l);){y.add(l);for(let F of l.declarations??[]){if(e.default.isNamespaceImport(F)&&!F.parent.
isTypeOnly)return wt(F.parent.parent.moduleSpecifier,p,n,a);if(e.default.isNamespaceExport(F)&&F.parent.moduleSpecifier&&!F.parent.isTypeOnly)return wt(F.parent.
moduleSpecifier,p,n,a)}l=l.flags&e.default.SymbolFlags.Alias?V.getImmediateAliasedSymbol(l):void 0}return[]}let $o=t=>i.approved_components.some(n=>n.module===t.
module&&n.export===t.export),on=new te.DomElementSchemaRegistry;for(let t of we.getSourceFiles())for(let n of jt(t)){let a=ut(n,V),o,p=a?.kind;if(a){let w=et(a.
expression,B),x=w?.get("selector");o=xe(B.evaluate(x))[0],a.kind==="component"&&w&&(!x||o==="")&&(o=on.getDefaultComponentElementName())}if(!o)for(let w of n.members){
if(!e.default.isPropertyDeclaration(w)||!w.type||!e.default.isTypeReferenceNode(w.type))continue;let x=le(w.name);if(x!=="\u0275cmp"&&x!=="\u0275dir")continue;p=
x==="\u0275cmp"?"component":"directive";let L=w.type.typeArguments?.[1];L&&e.default.isLiteralTypeNode(L)&&e.default.isStringLiteral(L.literal)&&(o=L.literal.text)}
if(!o||!p)continue;let l=Q(r,t.fileName)||f.policy.generated_components.some(w=>w.name===n.name?.text&&w.selector===o&&ke(t.fileName)===ke(K.default.resolve(u,w.
file))),y=ft(t.fileName)&&/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(t.fileName.replaceAll("\\","/")),F=!!a&&!t.isDeclarationFile&&!ft(t.fileName)&&
ge(t.fileName)&&!K.default.relative(u,t.fileName).split(K.default.sep).some(w=>Rt.has(w.toLowerCase()))&&ee.some(w=>Q(w,t.fileName)),S=l?"generated":y?"angular":
F?"application":ft(t.fileName)?"external":"unknown",E=Oe(t.fileName)?"inside":F?"outside":"not-applicable",h=S==="application"&&E==="outside"?i.unchecked_local_components??
"error":S==="generated"||S==="angular"||S==="application"?"allow":"error";Wt.push({file:t.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:p,node:n,ownership:S,
inspection:E,usage:h})}for(let t of f.policy.generated_components)Wt.some(n=>n.ownership==="generated"&&ke(n.file)===ke(K.default.resolve(u,t.file))&&n.selector===
t.selector&&n.name===t.name)||Wt.push({...t,ownership:"generated",inspection:"not-applicable",usage:"allow"});function vi(t){return bt(t).some(n=>e.default.isCallExpression(
n.expression)&&Be(n.expression.expression,t.getSourceFile(),V)==="Pipe")?!0:t.members.some(n=>{if(!e.default.isPropertyDeclaration(n)||le(n.name)!=="\u0275pipe"||
!n.type||!e.default.isTypeReferenceNode(n.type))return!1;let a=n.type.typeName;if(e.default.isIdentifier(a))return Be(a,t.getSourceFile(),V)==="\u0275\u0275PipeDeclaratio\
n";if(e.default.isQualifiedName(a)&&e.default.isIdentifier(a.left)){for(let o of t.getSourceFile().statements)if(e.default.isImportDeclaration(o)&&e.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&e.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===a.left.text&&a.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let Si=new Map(Wt.filter(t=>t.node).map(t=>[t.node,t]));
function Nn(t){for(let n of bt(t)){let a=n.expression;if(e.default.isCallExpression(a)&&Be(a.expression,t.getSourceFile(),V)==="NgModule")return a}}function xi(t){
if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t)||e.default.isNonNullExpression(t))return t.expression;
if(!e.default.isCallExpression(t)||t.arguments.length!==1||Be(t.expression,t.getSourceFile(),V)!=="forwardRef")return;let n=Cn(t.arguments[0]);if(!e.default.isArrowFunction(
n)&&!e.default.isFunctionExpression(n))return;if(!e.default.isBlock(n.body))return n.body;let[a]=n.body.statements;if(n.body.statements.length===1&&e.default.isReturnStatement(
a))return a.expression}function wi(t){if(t){if(e.default.isVariableDeclaration(t))return t.initializer;if(e.default.isExportAssignment(t)&&!t.isExportEquals)return t.
expression}}function st(t,n,a=new Set,o=[],p=!1){if(a.has(t)){p&&(n.incompleteModule=!0);return}let l=new Set(a).add(t);if(e.default.isArrayLiteralExpression(t)||
e.default.isTupleTypeNode(t)){for(let O of t.elements)st(e.default.isSpreadElement(O)?O.expression:O,n,l,o,p);return}let y=xi(t);if(y){st(y,n,l,o,p);return}if(p&&
e.default.isCallExpression(t)&&e.default.isPropertyAccessExpression(t.expression)){let O=t.expression.expression,N=Ut(V.getSymbolAtLocation(O)),H=V.getTypeAtLocation(
t).getProperty("ngModule"),Y=H&&V.getTypeOfSymbolAtLocation(H,t).getConstructSignatures();if(N&&Y?.length===1&&Y[0].getReturnType().getSymbol()===N){st(O,n,l,o,
p);return}}if(t.kind===e.default.SyntaxKind.NeverKeyword)return;let F=e.default.isTypeQueryNode(t)?t.exprName:e.default.isTypeReferenceNode(t)?t.typeName:t,S=Ut(
e.default.isIdentifier(F)||e.default.isPropertyAccessExpression(F)?B.symbol(F):V.getSymbolAtLocation(F)),E=S?.valueDeclaration??S?.declarations?.[0],h=wi(E);if(h){
st(h,n,l,o,p);return}if(!S||!E||!e.default.isClassDeclaration(E)){p&&(n.incompleteModule=!0);return}let w=Si.get(E),x=ft(E.getSourceFile().fileName)?bi(F,S):[];
if(w){let O=n.declarations.get(w)??[];for(let N of x)O.push({module:N.surface.specifier.text,export:N.export});for(let N of o)for(let H of V.getExportsOfModule(
N.module))Ut(H)===S&&O.push({module:N.specifier.text,export:H.name});n.declarations.set(w,O);return}let L=[...o,...x.map(O=>O.surface)];for(let O of E.members)if(e.default.
isPropertyDeclaration(O)&&le(O.name)==="\u0275mod"&&O.type&&e.default.isTypeReferenceNode(O.type)){let N=O.type.typeArguments?.[3];N?st(N,n,l,L,p):p&&(n.incompleteModule=
!0);return}let C=Nn(E);if(C){let O=C.arguments[0];if(!O)return;let N=et(O,B),H=N?.get("exports");H?st(H,n,l,L,!0):N||(n.incompleteModule=!0);return}p&&!vi(E)&&(n.
incompleteModule=!0)}let Ei=()=>({declarations:new Map,incompleteModule:!1}),Ti=new Map;for(let t of we.getSourceFiles())if(!(t.isDeclarationFile||ft(t.fileName)))
for(let n of jt(t)){let a=Nn(n)?.arguments[0],o=a&&et(a,B),p=o?.get("declarations");if(!p)continue;let l=Ei();st(p,l,void 0,void 0,!0);let y=[...l.declarations.
keys()],F=o?.get("imports");F&&st(F,l,void 0,void 0,!0);for(let S of y)S.node&&Ti.set(S.node,l)}let ki=new Map;function Ci(t,n){let a=ki.get(t);if(a)return a;let o=n?.
get("imports"),p=Ti.get(t),l=p??Ei();o&&!p&&st(o,l);let y=Si.get(t);!p&&y?.kind==="component"&&l.declarations.set(y,[]);let F=n?.get("standalone");return!p&&F&&
B.evaluate(F).values.includes(!1)&&(l.incompleteModule=!0),ki.set(t,l),l}let Ai=new te.SelectorMatcher,Li=new Map;for(let t of Wt)try{let n=te.CssSelector.parse(
t.selector);Ai.addSelectables(n,t),t.node&&Li.set(t.node,n)}catch{Oe(t.file)&&M(t.file,"parse-error",`Invalid Angular selector ${t.selector}.`)}let In="Check th\
e template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function Pi(t,n,a=!1){let o=(0,te.createCssSelectorFromNode)(
t),p=new Set,l=!1;return Ai.match(o,(y,F)=>{F.kind==="directive"&&F.ownership==="angular"&&y.element&&y.element===o.element&&n?.declarations.get(F)?.some(S=>/^@angular\/(core|common|forms|router)$/.
test(S.module))&&(l=!0),(n?.declarations.has(F)||!F.node||a&&(F.inspection==="inside"||F.ownership!=="application"))&&p.add(F)}),{matches:p,angularElement:l}}let sn=new Set,
Di=new Set,tt=new Set,an=new Map,Vn=new Map,Rn=new Set,Mn=new Set,Ni=new Map;function Ne(t,n,a,o,p){M(t,"unresolved",o,n,a,"warning",p)}function Ae(t,n,a,o,p="",l=v,y=tt){
let F=new Set,S=new Set(Ze(t)),E=!!t.fragments,h={...l,separateLiteralValues:l.separateLiteralValues||!!(t.dynamic&&t.fragments),emit:x=>{let L=x;if(E){let O=/Concrete value (.+?) in /.
exec(x.message)?.[1]??"",N=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(O);(x.rule==="parse-error"||x.rule==="literal-token"&&!N||x.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(x.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(x.source)))&&(L={...x,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+x.message})}if(t.fragments){let O=x.source.slice(
x.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(x.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(O))){let H=a.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(x.source)?.[0]||n,Y=L.rule==="literal-token"?/Concrete value (.+?) in /.exec(L.message)?.[1]:void 0,
P=Y?`${H}:(dynamic expression; fixed ${Y})`:`${H}:(dynamic expression)`;L={...L,source:l===v?`${o.text.slice(o.offset).split(`
`)[0]} :: ${P}`:P}}}let C=`${L.file}:${L.line}:${L.column}:${L.rule}:${L.message}:${L.source}`;t.dynamic&&E&&L.rule==="unresolved"||F.has(C)||(F.add(C),l.emit(L))}};
for(let x of t.values)if(E=!!t.fragments&&!S.has(x),!(x===Ee||x===null||x===void 0||typeof x=="boolean")&&!(E&&typeof x=="string"&&Mo.test(x))){if(Array.isArray(
x)){E=!1,Ae(ui.get(x)??{values:x,dynamic:!1,fragments:t.fragments,completeValues:S.has(x)?x:void 0},n,a,o,p,h,y);continue}if(typeof x=="object"){E=!1;for(let[L,
C]of Object.entries(x)){if(n==="class"){nt(C)&&(0,be.checkClasses)(L,o,h,y);continue}Ae(Ot(C),"style",L,o,"",h,y)}}else n==="class"?(0,be.checkClasses)(String(x),
o,h,y):n==="css"?(0,be.checkCSS)(String(x),o,h):(0,be.checkStyle)(a.replace(/^--%NS%/,"--"),String(x)+p,o,h)}let w=n==="class"&&t.classDomain&&xo(t.classDomain,
{utilities:l.utilities,resolveComputed:x=>B.computedCallBody(x),isTrustedInputRead:x=>B.trustedInputRead(x),intrinsicRegExpTestIntact:B.classGuardIntact()});t.dynamic&&
!w&&l.emit(_e(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function Ke(t){for(;e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t);)t=t.expression;return t}function Ii(t){let n=V.getNonNullableType(V.getTypeAtLocation(
t));function a(p,l=0){if(l>32)return!1;let y=E=>a(E,l+1);if(p.isUnion())return p.types.every(y);if(p.isIntersection())return p.types.some(y);if(p.flags&e.default.
TypeFlags.TypeParameter){let E=V.getBaseConstraintOfType(p);return!!E&&y(E)}let F=p.getSymbol();return F?.name==="Element"&&F.declarations?.some(E=>{let h=E.getSourceFile().
fileName;return e.default.isInterfaceDeclaration(E)&&K.default.basename(h)==="lib.dom.d.ts"&&ue.some(w=>Q(w,h))})?!0:(F&&F.flags&(e.default.SymbolFlags.Class|e.default.
SymbolFlags.Interface)?V.getDeclaredTypeOfSymbol(F):p).getBaseTypes()?.some(y)??!1}let o=V.getPropertyOfType(n,"animate")?.declarations;return!!o?.length&&a(n)&&
o.every(p=>{let l=p.getSourceFile().fileName;return e.default.isMethodSignature(p)&&K.default.basename(l)==="lib.dom.d.ts"&&ue.some(y=>Q(y,l))})}function Ho(t,n){
s++;let a=new Map([["duration","animation-duration"],["delay","animation-delay"],["endDelay","animation-delay"],["easing","animation-timing-function"]]),o=!1;function p(P,W){
let j=a.get(P);if(j){o||=W.dynamic;for(let D of Ze(W))D==null||P==="duration"&&D==="auto"||(typeof D=="number"&&P!=="easing"?(0,be.checkStyle)(j,D+"ms",n,v):typeof D==
"string"?(0,be.checkStyle)(j,D,n,v):o=!0)}}let l={values:[],dynamic:!0},y={definite:!1,value:l};function F(P){let W=P.filter(j=>j!==void 0);if(W.length)return{definite:W.
length===P.length&&W.every(j=>j.definite),value:He(W.map(j=>j.value))}}function S(P){for(;!e.default.isStatement(P);){if(e.default.isFunctionLike(P)||e.default.
isSourceFile(P))return;P=P.parent}return P}function E(P){return e.default.isBinaryExpression(P)&&(P.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken||
P.operatorToken.kind===e.default.SyntaxKind.BarBarToken||P.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken)}function h(P,W,j){let D=S(W),U=D&&
S(P)?.parent===D.parent&&(e.default.isBlock(D.parent)||e.default.isSourceFile(D.parent))?D.parent:void 0,I=new Map,z=new Set;function R(G,Se){return z.size>=128||
z.has(G)||B.exported(G)?!1:(z.add(G),B.references(G).every(Ve=>{let ye=B.accessUse(Ve);for(;!pe(Ke(ye),V)&&(e.default.isConditionalExpression(ye.parent)&&ye.parent.
condition!==ye||E(ye.parent));)ye=B.accessUse(ye.parent);let Xe=S(ye),ti=!!D&&!!U&&Xe?.parent===U;if(ti&&Xe.pos>=D.end)return!0;let Nt=Ke(ye);if(B.written(ye)){
let rt=ye.parent,ni=pe(Nt,V),ii=j?Nt===Ve?"value":void 0:ni&&Ke(ni.receiver)===Ve?ni.name:void 0;if(!Se||!ti||!e.default.isExpressionStatement(Xe)||!e.default.isBinaryExpression(
rt)||rt.operatorToken.kind!==e.default.SyntaxKind.EqualsToken||Ke(Xe.expression)!==rt||ii===void 0)return!1;if(Xe===D)return rt.right.pos<=W.pos&&W.end<=rt.right.
end;let uo=I.get(ii);return(!uo||uo.pos<rt.right.pos)&&I.set(ii,rt.right),!0}if(j)return!0;if(e.default.isPropertyAccessExpression(Nt)||e.default.isElementAccessExpression(
Nt))return!(e.default.isCallExpression(ye.parent)&&ye.parent.expression===ye);let $e=ye.parent;if(e.default.isSpreadAssignment($e))return!0;if(e.default.isVariableDeclaration(
$e)&&e.default.isIdentifier($e.name)&&$e.initializer===ye&&e.default.isVariableDeclarationList($e.parent)&&$e.parent.flags&e.default.NodeFlags.Const)return R($e,
Se&&Ke(ye)===Ve);if(!e.default.isCallExpression($e)||$e.arguments[1]!==ye)return!1;let vn=pe(Ke($e.expression),V);return vn?.name==="animate"&&Ii(vn.receiver)}))}
if(!R(P,!0))return;let k=P.initializer&&Ke(P.initializer);if(!(!j&&I.size&&(!k||!e.default.isObjectLiteralExpression(k)||k.properties.some(G=>e.default.isGetAccessorDeclaration(
G)||e.default.isSetAccessorDeclaration(G)))))return I}let w=128,x=new Map,L=[];function C(P){let W=N(P);return W.dynamic&&L.push(P),W}function O(P){let W=B.symbol(
P);W&&W.flags&e.default.SymbolFlags.Alias&&(W=V.getAliasedSymbol(W));let j=W?.valueDeclaration;return j&&e.default.isVariableDeclaration(j)&&e.default.isVariableDeclarationList(
j.parent)?j:void 0}function N(P){return--w<0?l:B.evaluate(P,new Set,W=>{if(e.default.isConditionalExpression(W))return li(C(W.condition),()=>N(W.whenTrue),()=>N(
W.whenFalse));if(e.default.isIdentifier(W)){let U=O(W)??B.symbol(W)?.valueDeclaration;if(!U)return W.text==="undefined"?void 0:l;if(x.has(U))return Ot(x.get(U));
let I=l;if(e.default.isVariableDeclaration(U))if(U.parent.flags&e.default.NodeFlags.Const)I=N(U.initializer);else{let z=h(U,W,!0);z&&(I=N(z.get("value")??U.initializer))}
return(I.dynamic||I.values.length>1)&&V.getTypeAtLocation(W).flags&e.default.TypeFlags.BooleanLike&&L.push(U),I}if(e.default.isArrayLiteralExpression(W)||e.default.
isObjectLiteralExpression(W)||e.default.isCallExpression(W))return l;let j=pe(W,V);if(!j)return;if(j.name===void 0)return l;let D=H(j.receiver,j.name,!0,W);return D?
D.definite?D.value:He([D.value,Ot(void 0)]):Ot(void 0)})}function H(P,W,j=!1,D=P){if(--w<0)return y;if(P=Ke(P),e.default.isIdentifier(P)){let U=O(P);if(U?.initializer&&
!(V.getTypeAtLocation(P).flags&e.default.TypeFlags.NumberLike)){if(!(U.parent.flags&e.default.NodeFlags.Const))return y;let I=Ke(U.initializer);if(e.default.isIdentifier(
I))return H(I,W,j,D);let z=h(U,D,!1);if(!z)return y;let R=z.get(W);return R?{definite:!0,value:N(R)}:H(I,W,j,D)}}if(e.default.isConditionalExpression(P)||E(P)&&
P.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken){let[U,I,z]=e.default.isConditionalExpression(P)?[P.condition,P.whenTrue,P.whenFalse]:[P.left,
P.right,void 0],R=L.length,k=C(U),G=Pe(k.values),Se=[];(k.dynamic||G.some(Boolean))&&Se.push(H(I,W,j,D)),(k.dynamic||G.some(ye=>!ye))&&Se.push(z?H(z,W,j,D):void 0);
let Ve=F(Se);return Ve||(L.length=R),Ve}if(E(P)){let U=Ke(P.left),I=e.default.isIdentifier(U)?O(U):void 0,z=I?.initializer&&I.parent.flags&e.default.NodeFlags.Const?
Ke(I.initializer):U;if(e.default.isObjectLiteralExpression(z))return H(U,W,j,D)}if(e.default.isObjectLiteralExpression(P)){let U;for(let I=P.properties.length-1;I>=
0;I--){let z=P.properties[I],R;if(e.default.isSpreadAssignment(z))R=H(z.expression,W,!0,z.expression);else{let k=e.default.isComputedPropertyName(z.name)?Ge(z.name.
expression,V):le(z.name);k===void 0?R=y:k===W&&(R={definite:!0,value:N(e.default.isPropertyAssignment(z)?z.initializer:e.default.isShorthandPropertyAssignment(z)?
z.name:void 0)})}if(R&&(U=U?{definite:R.definite,value:He([R.value,U.value])}:R,U.definite))break}return U}return j?y:W==="duration"?{definite:!0,value:N(P)}:void 0}
function Y(P){w=128,L.length=0;let W=H(t,P),j=new Set,D=new Set;for(let k of L)j.has(k)&&D.add(k),j.add(k);if(w>=0&&(!W||!D.size))return W;let I=[...w<0?j:D].find(
k=>(e.default.isVariableDeclaration(k)||e.default.isParameter(k))&&!B.references(k).some(G=>B.written(B.accessUse(G))));if(!I||x.size>=4)return y;x.set(I,!0);let z=Y(
P);x.set(I,!1);let R=Y(P);return x.delete(I),F([z,R])}for(let P of a.keys()){let W=Y(P);W&&p(P,W.value)}o&&T(_e(n,"unresolved","warning","Cannot fully resolve E\
lement.animate timing. Known literal branches were inspected.","Check the timing against the active motion tokens and the reduced-motion preference."))}function Ye(t,n,a=0){
if(!t||a>40)return{values:[],dynamic:!0};let o=p=>Ye(p,n,a+1);switch(Ro.get(t.constructor)){case"ASTWithSource":return o(t.ast);case"PrefixNot":{let p=o(t.expression);
return{values:Pe(p.values).filter(l=>l!==Ee).map(l=>!l),dynamic:p.dynamic}}case"LiteralPrimitive":return{values:[t.value],dynamic:!1};case"LiteralArray":{let p=t.
expressions.map(o),l=p.flatMap(y=>y.values);return ui.set(l,He(p)),{values:[l],dynamic:p.some(y=>y.dynamic),fragments:p.some(y=>y.fragments)}}case"LiteralMap":{
let p={},l=!1,y=!1;return t.keys.forEach((F,S)=>{let E=o(t.values[S]);p[F.key]=Bo(E),l||=E.dynamic,y||=!!E.fragments}),{values:[p],dynamic:l,fragments:y}}case"C\
onditional":return li(o(t.condition),()=>o(t.trueExp),()=>o(t.falseExp));case"Call":{let p=t.receiver;if(p instanceof te.PropertyRead&&(p.receiver instanceof te.ImplicitReceiver||
p.receiver instanceof te.ThisReceiver)){let l=n.get(p.name);if(l&&e.default.isPropertyDeclaration(l.parent)&&!t.args.length)return B.computedMemberValue(l.parent);
if(l&&e.default.isMethodDeclaration(l.parent))return B.methodValue(l.parent,t.args.map(o))}return{values:[],dynamic:!0}}case"Binary":{let p=o(t.left);if(["||","\
??","&&"].includes(t.operation))return kn(p,()=>o(t.right),t.operation);let l=o(t.right);return t.operation==="+"?ci(p,l):{values:[],dynamic:!0}}case"PropertyRe\
ad":if((t.receiver instanceof te.ImplicitReceiver||t.receiver instanceof te.ThisReceiver)&&n.has(t.name)){let p=n.get(t.name);return e.default.isPropertyDeclaration(
p.parent)?B.declarationValue(p.parent):B.evaluate(p)}return{values:[],dynamic:!0};case"Interpolation":{let p=t.expressions.map(o);return{values:[...t.strings.filter(
l=>l.trim()),...p.flatMap(l=>l.values)],dynamic:!0,fragments:!0}}default:return{values:[],dynamic:!0}}}function Kt(t,n,a=new Set){if(a.has(t))return;if(a.add(t),
e.default.isStringLiteralLike(t))return t.text===n?t:void 0;if(e.default.isArrayLiteralExpression(t))for(let l of t.elements){let y=Kt(e.default.isSpreadElement(
l)?l.expression:l,n,a);if(y)return y}if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return Kt(t.expression,
n,a);let o=B.symbol(t);o&&o.flags&e.default.SymbolFlags.Alias&&(o=V.getAliasedSymbol(o));let p=o?.valueDeclaration;if(p&&e.default.isVariableDeclaration(p)&&p.initializer)
return Kt(p.initializer,n,a)}function Vi(t){let n=t.getText().slice(1,-1),a=[],o=0;for(;o<n.length;){let l=o;if(n[o]!=="\\"){a.push(l),o+=n[o]==="\r"&&n[o+1]===
`
`?2:1;continue}o++;let y=n[o++];if(y===`
`||y==="\r"){y==="\r"&&n[o]===`
`&&o++;continue}if(y==="x")o+=2;else if(y==="u")if(n[o]==="{"){let F=n.indexOf("}",o),S=Number.parseInt(n.slice(o+1,F),16);o=F<0?n.length:F+1,S>65535&&a.push(l)}else
o+=4;a.push(l)}let p=t.getStart()+1;return l=>p+(a[l]??n.length)}function mt(t,n=new Set){if(n.has(t))return[];if(n=new Set(n).add(t),e.default.isArrayLiteralExpression(
t))return t.elements.flatMap(l=>mt(e.default.isSpreadElement(l)?l.expression:l,n));if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.
isSatisfiesExpression(t))return mt(t.expression,n);let a=B.symbol(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=V.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer)return mt(o.initializer,n);if(e.default.isBinaryExpression(t)&&t.operatorToken.kind===e.default.SyntaxKind.
PlusToken){let l=[...mt(t.left,n),...mt(t.right,n)];if(l.length&&l.every(y=>{if(y.fragments)return!1;try{return Ft.default.parse(y.value),!0}catch{return!1}}))return l}
let p=B.evaluate(t);return xe(p).map(l=>({value:l,expression:t,fragments:p.fragments}))}let Ri=new Set,On=new Map;async function jn(t){if(Oe(t))return!0;if(On.has(
t))return On.get(t);let a=await J(t)!==void 0;return On.set(t,a),a&&sn.add(t),a}function Go(t,n){let a=t.node;if(!a)return t.kind==="component";let o=ut(a,V),p=o?
et(o.expression,B)?.get("inputs"):void 0;if(p&&xe(B.evaluate(p)).some(l=>l.split(":").at(-1)?.trim()===n))return!0;for(let l of a.members){if(e.default.isPropertyDeclaration(
l)&&["\u0275cmp","\u0275dir"].includes(le(l.name)??"")&&l.type&&e.default.isTypeReferenceNode(l.type)){let y=l.type.typeArguments?.[3];if(y&&e.default.isTypeLiteralNode(
y)){for(let F of y.members)if(e.default.isPropertySignature(F)&&F.type&&(e.default.isLiteralTypeNode(F.type)&&e.default.isStringLiteral(F.type.literal)&&F.type.
literal.text===n||e.default.isTypeLiteralNode(F.type)&&F.type.members.some(S=>e.default.isPropertySignature(S)&&le(S.name)==="alias"&&S.type&&e.default.isLiteralTypeNode(
S.type)&&e.default.isStringLiteral(S.type.literal)&&S.type.literal.text===n)))return!0}}for(let y of bt(l)){let F=e.default.isCallExpression(y.expression)?y.expression:
void 0;if(Be(F?.expression??y.expression,a.getSourceFile(),V)!=="Input")continue;if(((F?B.evaluate(F.arguments[0]).values:[]).flatMap(h=>typeof h=="string"?[h]:
h&&typeof h=="object"&&!Array.isArray(h)&&typeof h.alias=="string"?[h.alias]:[])[0]??le(l.name))===n)return!0}if(e.default.isPropertyDeclaration(l)&&l.initializer&&
e.default.isCallExpression(l.initializer)){let y=l.initializer.expression;if(Be(y,a.getSourceFile(),V)==="input"||e.default.isPropertyAccessExpression(y)&&y.name.
text==="required"&&Be(y.expression,a.getSourceFile(),V)==="input"){let S=l.initializer.arguments.at(-1);if(((S?B.evaluate(S).values.flatMap(h=>h&&typeof h=="obj\
ect"&&!Array.isArray(h)&&typeof h.alias=="string"?[h.alias]:[]):[])[0]??le(l.name))===n)return!0}}}return!1}let Mi=new Map;function rn(t,n,a,o,p=new Map,l,y,F=tt,S,E=!1){
let h=(0,te.parseTemplate)(a,Mt(u,t),{preserveWhitespaces:!1});if(s++,h.errors?.length){for(let C of h.errors)M(t,"parse-error",C.msg,n,y?y(C.span.start.offset):
o+C.span.start.offset);return}$?.template(h.nodes,Z(t,n,a,y??(C=>o+C),["Angular message"]),p,(C,O)=>(0,Le.templateOpeningContext)(a.slice(C,O)),V,di);let w=S?Mi.
get(S)??new Set:new Set;S&&Mi.set(S,w);let x=new Set;function L(C,O){if(!C||typeof C!="object"||x.has(C))return;x.add(C);let N=C.startSourceSpan,H=N?[...O,a.slice(
N.start.offset,N.end.offset)]:O,Y=P=>{let W=P.rule==="unapproved-component"?(0,Le.withBaselineSubject)(P,"Angular declaration",P.message):P;v.emit(W.severity===
"error"?(0,Le.withBaselineContext)(W,"Template",...H.map(Le.templateOpeningContext)):W)};if((C.name||C.tagName)&&C.attributes&&C.inputs){let P=C.name??"ng-templ\
ate",W=C.name||C.tagName==="ng-template"?C.attributes:[],j=C.name||C.tagName==="ng-template"?C.inputs:[],D=k=>{let G=k.sourceSpan?.start?.offset??C.sourceSpan?.
start?.offset??0;return A(t,n,y?y(G):o+G)},U=a.slice(C.startSourceSpan?.start?.offset??C.sourceSpan.start.offset,C.startSourceSpan?.end?.offset??C.sourceSpan.end.
offset),I={...v,emit:k=>Y({...k,source:`${U} :: ${k.source}`})};for(let k of W)k.name==="stroke-width"&&fs(C)||(k.name==="class"&&(0,be.checkClasses)(k.value,D(
k),I,F),k.name==="style"&&(0,be.checkCSS)(k.value,D(k),I),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(k.name)||
["width","height"].includes(k.name)&&on.hasElement(P,[]))&&(0,be.checkStyle)(k.name,k.value,D(k),I));let{matches:z,angularElement:R}=E?{matches:new Set,angularElement:!1}:
Pi(C,l,!S);if(!E){for(let k of z){s++;let G=U;if(k.ownership==="application"&&k.inspection==="outside"){if(w.has(k))continue;w.add(k);let Se=Mt(u,k.file),Ve=k.usage===
"warning"?"warning":"error";Y({..._e(D(C),"unchecked-local-component",Ve,`Angular ${k.kind} ${k.name} in ${Se} matches ${k.selector}. Its declaration is outside\
 checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(Se)} or its directory to checks.source_roots to inspect the component body.`,G),component:{
name:k.name,declaration:Se,selector:k.selector,ownership:"application",inspection:"outside",usage:Ve}})}else if(k.usage==="error"){let Se=l?.declarations.get(k)??
[];if(k.ownership==="external"&&Se.some($o))continue;let Ve=Se[0];Y(_e(D(C),"unapproved-component","error",`Unapproved Angular ${k.kind} ${k.name} (${Ve?.module??
"unknown module"}:${Ve?.export??k.name}) matches ${k.selector}.`,k.ownership==="external"&&Ve?"Approve the exported identity and module with a reason, or use a \
generated/local component.":In,a.slice(C.sourceSpan.start.offset,C.sourceSpan.end.offset)))}}!on.hasElement(P,[])&&!["ng-template","ng-content"].includes(P)&&!R&&
![...z].some(k=>k.kind==="component")&&Y(_e(D(C),"unapproved-component","error",`Unknown custom element ${P}; its Angular identity cannot be approved.`,In,a.slice(
C.sourceSpan.start.offset,C.sourceSpan.end.offset)))}for(let k of j)if(k.type===3)Ae(Ye(k.value,p),"style",k.name,D(k),k.unit??"",I,F);else if(k.type===2){let G=Ye(
k.value,p);(G.dynamic||G.values.some(nt))&&Ae({values:[k.name],dynamic:!1},"class","",D(k),"",I,F)}else k.name==="class"||k.name==="ngClass"?Ae(Ye(k.value,p),"c\
lass","",D(k),"",I,F):k.name==="style"||k.name==="ngStyle"?Ae(Ye(k.value,p),k.name==="ngStyle"?"style":"css","",D(k),"",I,F):(["width","height"].includes(k.name)&&
on.hasElement(P,[])&&(k.type===1||k.type===0&&![...z].some(G=>G.kind==="component"||Go(G,k.name)))||k.type===1&&["fill","stroke","opacity","font-size","stroke-w\
idth"].includes(k.name))&&Ae(Ye(k.value,p),"style",k.name,D(k),"",I,F)}for(let P of["children","branches","cases","nodes"])if(Array.isArray(C[P]))for(let W of C[P])
L(W,H);for(let P of["empty","placeholder","loading","error"])C[P]&&L(C[P],H)}for(let C of h.nodes)L(C,[])}async function Bn(t,n){let a=K.default.resolve(K.default.
dirname(t),n);if(Q(r,a)||K.default.relative(u,a).split(K.default.sep).some(p=>Rt.has(p))){M(t,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await J(a);if(o!==void 0)return sn.add(a),{file:a,text:o}}function Wn(t,n=new Set){if(!t)return"scoped";if(n.has(t))return"unknown";if(n=
new Set(n).add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return Wn(t.expression,n);if(e.default.
isPropertyAccessExpression(t)&&Be(t.expression,t.getSourceFile(),V)==="ViewEncapsulation"){if(t.name.text==="None")return"global";if(t.name.text==="Emulated")return"\
scoped";if(t.name.text==="ShadowDom")return"shadow"}if(e.default.isNumericLiteral(t))return t.text==="2"?"global":t.text==="3"?"shadow":t.text==="0"?"scoped":"u\
nknown";if(e.default.isIdentifier(t)){let a=V.getSymbolAtLocation(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=V.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer&&e.default.isVariableDeclarationList(o.parent)&&o.parent.flags&e.default.NodeFlags.Const)return Wn(o.initializer,
n)}return"unknown"}function Un(t){let n=new Set;for(;!n.has(t);){if(n.add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t)){t=t.expression;continue}let a=e.default.isIdentifier(t)&&B.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&a.initializer){t=a.initializer;continue}break}return t}function Ie(t){let n=V.getTypeAtLocation(t);if((n.isUnion()?n.types:
[n]).some(l=>["setProperty","cssText"].some(y=>V.getPropertyOfType(l,y)?.declarations?.some(F=>{let S=F.getSourceFile().fileName;return K.default.basename(S)===
"lib.dom.d.ts"&&ue.some(E=>Q(E,S))}))))return!0;let o=Un(t);if(o!==t)return Ie(o);let p=pe(t,V);return p?.name==="style"&&ze(p.receiver)}function ze(t){let n=V.
getTypeAtLocation(t);if((n.isUnion()?n.types:[n]).some(p=>V.getPropertyOfType(p,"setAttribute")?.declarations?.some(l=>{let y=l.getSourceFile().fileName;return K.default.
basename(y)==="lib.dom.d.ts"&&ue.some(F=>Q(F,y))})))return!0;let o=Un(t);return o!==t&&ze(o)}function at(t){let n=V.getTypeAtLocation(t);if(n.getSymbol()?.declarations?.
some(p=>p.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(V.typeToString(n)))return!0;let o=V.getSymbolAtLocation(
e.default.isPropertyAccessExpression(t)?t.name:t)?.valueDeclaration;if(o&&(e.default.isParameter(o)||e.default.isPropertyDeclaration(o))&&o.type&&e.default.isTypeReferenceNode(
o.type)&&e.default.isIdentifier(o.type.typeName)){let p=Wo(o.type.typeName,o.getSourceFile());return p?.module==="@angular/core"&&p.export==="Renderer2"}return!1}
function Qe(t,n){let a=V.getTypeAtLocation(t);if((a.isUnion()?a.types:[a]).some(l=>{let y=l.getSymbol();return!!y&&(!n||n.includes(y.name))&&!!y.declarations?.some(
F=>K.default.basename(F.getSourceFile().fileName)==="lib.dom.d.ts"&&ue.some(S=>Q(S,F.getSourceFile().fileName)))}))return!0;let p=Un(t);return p!==t&&Qe(p,n)}function Oi(t){
if(ze(t)||Qe(t,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=V.getTypeAtLocation(
t);return(n.isUnion()?n.types:[n]).some(o=>{let p=o.getSymbol()?.name;return!!p&&p.startsWith("CSS")&&Qe(t)})}function Kn(t,n=new Set){if(n.has(t))return!1;for(n=
new Set(n).add(t);e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isNonNullExpression(t);)t=t.expression;let a=B.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&e.default.isVariableDeclarationList(a.parent)&&a.parent.flags&e.default.NodeFlags.Const&&a.initializer)return Kn(a.initializer,
n);if(!e.default.isCallExpression(t))return!1;let o=pe(t.expression,V);if(!o||!Qe(o.receiver)||!o.name)return!1;let p=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!t.arguments[p]&&Ge(t.arguments[p],V)==="style"}function un(t){let n=B.
symbol(t);return n?.name==="Object"&&!!n.declarations?.some(a=>ue.some(o=>Q(o,a.getSourceFile().fileName)))}function zt(t){let n=pe(t.expression,V);if(n?.name!==
"assign"||!un(n.receiver)||!B.nativeIntact("Object")||t.arguments.length<2||!Ie(t.arguments[0]))return;let a=[];for(let o of t.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(o))return;for(let p of o.properties){if(!e.default.isPropertyAssignment(p))return;let l=e.default.isComputedPropertyName(p.name)?Ge(p.
name.expression,V):le(p.name);if(l===void 0)return;a.push({name:l,value:p.initializer})}}return a}let Et=!1,qe=!1,zn=new Set,gt=new Map,ln=new Set,ji=new Map,qt=new Map,
Tt=new Map,cn=new Map,$t=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),Ht=(t,n)=>{if(!(!t||!n||t.length*
n.length>128))return[...new Map(t.flatMap(a=>n.map(o=>{let p=new Set([...a,...o]);return[[...p].sort().join(" "),p]}))).values()]},dn=t=>{if(t!==Ee){if(typeof t==
"string")return[new Set(t.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(t)){if(vt.has(t)){let n=t.map(dn);return n.every(a=>!!a)?n.flatMap(a=>a):
void 0}return t.reduce((n,a)=>Ht(n,dn(a)),[new Set])}return t&&typeof t=="object"?Object.entries(t).reduce((n,[a,o])=>{let p=Ot(o),l=Pe(p.values),y=[];return(p.
dynamic||l.some(F=>!nt(F)))&&y.push(new Set),(p.dynamic||l.some(nt))&&y.push(...dn(a)),Ht(n,y)},[new Set]):[new Set]}},Gt=(t,n)=>{for(let a of n.selectors)t.selectors.
add(a);for(let a of n.optional)t.optional.add(a);t.classesUnknown||=n.classesUnknown,t.idUnknown||=n.idUnknown,t.classAlternatives=Ht(t.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(t.keyAlternatives=[...new Set([...t.keyAlternatives??[],...n.keyAlternatives])])},qn=(t,n,a,o=!1)=>{let p=l=>{t.selectors.add(l),t.optional.
add(l)};if(n.startsWith("class.")){(a.dynamic||a.values.some(nt))&&p("."+n.slice(6));let l=[];(a.dynamic||a.values.some(y=>!nt(y)))&&l.push(new Set),(a.dynamic||
a.values.some(nt))&&l.push(new Set(["."+n.slice(6)])),t.classAlternatives=Ht(t.classAlternatives,l)}else if(n==="class"||n==="ngClass"){let l=F=>{if(typeof F=="\
string")for(let S of F.split(/\s+/).filter(Boolean))p("."+S);else if(Array.isArray(F))for(let S of F)l(S);else if(F&&typeof F=="object")for(let[S,E]of Object.entries(
F))nt(E)&&l(S)};for(let F of Ze(a))l(F);t.classesUnknown||=!!a.fragments||a.dynamic&&!o;let y=Ze(a).map(dn);t.classAlternatives=Ht(t.classAlternatives,!a.dynamic&&
!a.fragments&&y.every(F=>!!F)?y.flatMap(F=>F):void 0)}else if(n==="id"){for(let l of Ze(a))(typeof l=="string"||typeof l=="number")&&String(l)&&p("#"+l);t.idUnknown||=
a.dynamic||!!a.fragments}},pn=new Map,Bi=new Map,lt=t=>{let n=Bi.get(t);return n||Bi.set(t,n=$t()),n},Wi=[],kt=new Map,$n=new Map,fn=new Set,Ui=new Set,_t=(t,n,a=!1)=>{
if(zn.add(t),n||fn.add(t),n&&a){let o=cn.get(t)??new Set;o.add(n),cn.set(t,o)}},Ct=(t,n,a)=>t.set(n,t.has(n)?He([t.get(n),a]):a);v.customPropertyWrites=zn;let Yt=(t,n)=>{
t.dynamic&&(v.customPropertyWrites="unknown");for(let a of xe(t))a.startsWith("--")&&(_t(a),n&&!n.fragments&&gt.set(a,[...gt.get(a)??[],...xe(n)]))},Ki=t=>{t.dynamic&&
(v.customPropertyWrites="unknown");for(let n of xe(t))try{Ft.default.parse(n).walkDecls(a=>{a.prop.startsWith("--")&&(_t(a.prop),t.fragments||gt.set(a.prop,[...gt.
get(a.prop)??[],a.value]))})}catch{v.customPropertyWrites="unknown"}},ct=t=>{Et=!0,Ki(t)},zi=t=>{let n=t.parent;return!e.default.isVariableDeclaration(n)||!e.default.
isIdentifier(n.name)||B.exported(n)||n.initializer!==t||!e.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&e.default.NodeFlags.Const)?!1:B.references(
n).every(a=>{let o=a.parent;return(e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o))&&o.expression===a||e.default.isCallExpression(
o)&&o.arguments[0]===a&&!!zt(o)})},Hn=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),qi=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[t]of c){let a=function(o){
if(e.default.isTypeNode(o))return;let p=pe(o,V);if(p&&Kn(p.receiver)&&B.written(o)&&(qe=!0,Io(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(p.name??"")?ct(mi(o.parent)):v.customPropertyWrites="unknown"),p&&Oi(p.receiver)){if(V.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.
Unknown)&&(qe=!0,v.customPropertyWrites="unknown"),B.written(o)){let S=Ie(p.receiver)&&p.name!==void 0,E=ze(p.receiver)&&p.name==="style";!S&&!E&&(qe=!0),Qe(p.receiver,
["Attr"])&&(qe=!0,Kn(p.receiver)||(v.customPropertyWrites="unknown"))}let y=e.default.isCallExpression(o.parent)&&o.parent.expression===o,F=V.getTypeAtLocation(
o);F.getCallSignatures().length&&!Hn.has(p.name??"")&&!qi.has(p.name??"")&&(qe=!0,Qe(p.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(v.customPropertyWrites="unknown")),!y&&F.getCallSignatures().length&&qi.has(p.name??"")&&(v.customPropertyWrites=
"unknown")}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.isCallExpression(o)||e.default.isNewExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Oi(o)){let y=o;for(;(e.default.isParenthesizedExpression(y.parent)||e.default.isAsExpression(y.
parent)||e.default.isNonNullExpression(y.parent))&&y.parent.expression===y;)y=y.parent;let F=y.parent,S=(e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F))&&F.expression===y,E=e.default.isCallExpression(F)&&F.arguments.includes(y)&&(()=>{let w=pe(F.expression,V),x=B.symbol(F.expression);return w&&Hn.has(w.name??
"")&&Qe(w.receiver)||!!x&&Hn.has(x.name)&&!!x.declarations?.some(L=>K.default.basename(L.getSourceFile().fileName)==="lib.dom.d.ts")})(),h=e.default.isCallExpression(
F)&&F.arguments[0]===y&&Ie(y)&&!!zt(F);!S&&!E&&!h&&!zi(y)&&(qe=!0,v.customPropertyWrites="unknown")}if(p){let y=!!(V.getTypeAtLocation(p.receiver).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)),F=p.name,S=Ie(p.receiver),E=at(p.receiver),h=ze(p.receiver);if(F&&(["setProperty","removeProperty"].includes(F)&&(S||
y)||["setStyle","removeStyle"].includes(F)&&(E||y)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(F)&&(h||E||y))&&!(e.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(v.customPropertyWrites="\
unknown"),S&&F===void 0&&(v.customPropertyWrites="unknown"),S){let x=p.receiver.parent;(!(e.default.isPropertyAccessExpression(x)||e.default.isElementAccessExpression(
x))||x.expression!==p.receiver)&&(v.customPropertyWrites="unknown")}}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Ie(o)){let y=o;for(;(e.default.isParenthesizedExpression(y.parent)||e.default.isAsExpression(y.
parent)||e.default.isNonNullExpression(y.parent))&&y.parent.expression===y;)y=y.parent;let F=y.parent;!((e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F))&&F.expression===y)&&!(e.default.isCallExpression(F)&&F.arguments[0]===y&&zt(F))&&!zi(y)&&(v.customPropertyWrites="unknown")}if(e.default.isCallExpression(o)){
let y=pe(o.expression,V);if(y){let F=y.name,S=y.receiver;Qe(S)&&V.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&(qe=!0,v.customPropertyWrites=
"unknown");let E=!!(V.getTypeAtLocation(S).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown));if(F&&["setProperty","removeProperty"].includes(F)&&(Ie(
S)||E)&&Yt(B.evaluate(o.arguments[0]),F==="setProperty"&&Ie(S)?B.evaluate(o.arguments[1]):void 0),F&&["setStyle","removeStyle"].includes(F)&&(at(S)||E)&&Yt(B.evaluate(
o.arguments[1]),F==="setStyle"&&at(S)?B.evaluate(o.arguments[2]):void 0),F&&["setAttribute","removeAttribute"].includes(F)&&(ze(S)||at(S)||E)){let h=B.evaluate(
o.arguments[at(S)?1:0]);h.dynamic?v.customPropertyWrites="unknown":xe(h).includes("style")&&(F==="removeAttribute"?Et=!0:ze(S)||at(S)?ct(B.evaluate(o.arguments[at(
S)?2:1])):v.customPropertyWrites="unknown")}if(F&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(F)&&(ze(S)||E)){let h=B.evaluate(o.arguments[F===
"toggleAttribute"?0:1]);h.dynamic?v.customPropertyWrites="unknown":xe(h).includes("style")&&(F==="setAttributeNS"?ze(S)?ct(B.evaluate(o.arguments[2])):v.customPropertyWrites=
"unknown":Et=!0)}if(F&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(F)&&(ze(S)||E)&&(F==="removeAttributeNode"?Et=!0:v.customPropertyWrites=
"unknown"),F&&["insertRule","replaceSync","replace"].includes(F)&&Qe(S)&&(qe=!0,v.customPropertyWrites="unknown",Ki(B.evaluate(o.arguments[0]))),F&&Qe(S,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(F)&&(qe=!0,F.startsWith("remove")?Et=!0:v.customPropertyWrites="unk\
nown"),F==="assign"&&un(S)&&o.arguments[0]&&Qe(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&(qe=!0,v.customPropertyWrites="unknown"),
F==="assign"&&un(S)&&o.arguments[0]&&ze(o.arguments[0])){B.nativeIntact("Object")||(v.customPropertyWrites="unknown");for(let h of o.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(h)){v.customPropertyWrites="unknown";continue}for(let w of h.properties){if(!e.default.isPropertyAssignment(w)){v.customPropertyWrites=
"unknown";continue}let x=e.default.isComputedPropertyName(w.name)?Ge(w.name.expression,V):le(w.name);x===void 0?v.customPropertyWrites="unknown":x==="style"&&ct(
B.evaluate(w.initializer))}}}if(F==="assign"&&un(S)&&o.arguments[0]&&Ie(o.arguments[0])){let h=zt(o);if(!h)v.customPropertyWrites="unknown";else for(let w of h)
if(w.name==="cssText")ct(B.evaluate(w.value));else if(w.name.startsWith("--")){_t(w.name);let x=B.evaluate(w.value);x.fragments||gt.set(w.name,[...gt.get(w.name)??
[],...xe(x)])}}}}e.default.isDeleteExpression(o)&&e.default.isElementAccessExpression(o.expression)&&Ie(o.expression.expression)&&Yt(B.evaluate(o.expression.argumentExpression));
let l=gi(o);if(l){let y=l.target,F=l.value,S=pe(y,V);S&&Ie(S.receiver)&&S.name?.startsWith("--")&&Yt({values:[S.name],dynamic:!1},F()),S?.name==="style"&&ze(S.receiver)&&
ct(F()),S?.name==="cssText"&&Ie(S.receiver)&&ct(F()),e.default.isPropertyAccessExpression(y)&&y.name.text==="cssText"&&(Ie(y.expression)||V.getTypeAtLocation(y.
expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&ct(F()),e.default.isElementAccessExpression(y)&&Ie(y.expression)&&Yt(B.evaluate(y.argumentExpression))}
e.default.forEachChild(o,a)};var Yo=a;if(!t.endsWith(".ts"))continue;let n=we.getSourceFile(t);n&&a(n)}let $i=new Set,Qt=!1;function Zt(t,n=new Map,a,o=!1){let p=(0,te.parseTemplate)(
t,"custom-property-write-coverage");for(let h of p.styles)$i.add(h);if((p.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(t))&&(Qt=!0),p.errors?.length){v.
customPropertyWrites="unknown";return}let l=new Set,y=a&&ut(a,V),F=y&&et(y.expression,B),S=a?Ci(a,F):void 0;!o&&S?.incompleteModule&&(qe=!0,v.customPropertyWrites=
"unknown");function E(h,w=[],x=!1){if(!h||typeof h!="object"||l.has(h))return;l.add(h);let L=$t(),C=new Map,O=!1,N=!1,H=!1,Y=!1,P=typeof h.name=="string"&&h.name!==
"ng-container"&&h.name!=="ng-template",W=new Set;typeof h.name=="string"&&W.add(h.name);let j=(R,k)=>{_t(R,a,o),Ct(C,R,k)},D=R=>{(R.dynamic||R.values.some(k=>typeof k!=
"string"))&&(O=!0,v.customPropertyWrites="unknown");for(let k of xe(R))try{Ft.default.parse(k).walkDecls(G=>{G.prop.startsWith("--")&&j(G.prop,{values:[G.value],
dynamic:!1})})}catch{O=!0,v.customPropertyWrites="unknown"}};for(let R of P?h.attributes??[]:[]){if(R.name==="style"&&D({values:[R.value],dynamic:!1}),R.name===
"class")for(let k of R.value.split(/\s+/).filter(Boolean))W.add("."+k);R.name==="id"&&W.add("#"+R.value)}for(let R of P?h.inputs??[]:[]){if(R.type===2?qn(L,"cla\
ss."+R.name,Ye(R.value,n)):["class","ngClass","id"].includes(R.name)&&qn(L,R.name,Ye(R.value,n),Ro.get((R.value.ast??R.value).constructor)==="LiteralMap"),R.type===
3&&R.name.startsWith("--")){let k=Ye(R.value,n);j(R.name.replace(/^--%NS%/,"--"),{...k,values:k.values.map(G=>typeof G=="number"&&R.unit?`${G}${R.unit}`:G)})}else if(R.
name==="style")O=!0,v.customPropertyWrites="unknown",D(Ye(R.value,n));else if(R.name==="ngStyle"){O=!0,v.customPropertyWrites="unknown";let k=Ye(R.value,n);(k.dynamic||
!k.values.length||k.values.some(G=>!G||typeof G!="object"||Array.isArray(G)))&&(O=!0,v.customPropertyWrites="unknown");for(let G of k.values)if(G&&typeof G=="ob\
ject"&&!Array.isArray(G))for(let[Se,Ve]of Object.entries(G))Se.startsWith("--")&&j(Se,Ot(Ve))}(R.name==="class"||R.name==="ngClass"||R.type===2)&&(H=!0),R.name===
"id"&&(Y=!0),N=H||Y}let U={selectors:W,values:C,uncertainStyles:O,uncertainClasses:N,unknownClassNames:H,unknownId:Y,ancestors:w,bindings:L,hostDetached:x};if(a){
if(o){Gt(lt(a),L);let R=Tt.get(a)??new Map;for(let[k,G]of C)Ct(R,k,G);Tt.set(a,R)}else if(P){let R=qt.get(a)??[];R.push(U),qt.set(a,R)}}if(!o&&a&&h.attributes&&
h.inputs){let R=[...Pi(h,S).matches];R.some(G=>G.ownership==="application"&&G.inspection==="outside")&&(qe=!0,v.customPropertyWrites="unknown",U.uncertainStyles=
U.uncertainClasses=U.unknownClassNames=U.unknownId=!0);let k=R.filter(G=>G.node&&S?.declarations.has(G)&&!(G.ownership==="application"&&G.inspection==="outside"));
P&&k.length&&Wi.push({owner:a,subject:U,matches:k,values:C,selectors:W,state:L})}let I=h.tagName==="ng-template"?[]:P?[...w,U]:w,z=x||h.tagName==="ng-template";
for(let R of["children","branches","cases","nodes"])if(Array.isArray(h[R]))for(let k of h[R])E(k,I,z);for(let R of["empty","placeholder","loading","error"])h[R]&&
E(h[R],I,z)}for(let h of p.nodes)E(h)}let Gn=new Map,Hi=new Set,mn=new Set,_o=(t,n)=>{try{(n?ri.default.parse(t):Ft.default.parse(t)).walkAtRules("property",a=>{
mn.add(a.params.trim())})}catch{}},gn=!1,Gi=(t,n=!1,a=!1)=>{if(a&&Hi.add(t),Gn.has(t))return;let o=[];try{let p=n?ri.default.parse(t):Ft.default.parse(t);n&&p.walkAtRules(
l=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(l.name)&&(gn=!0)}),p.walkDecls(l=>{if(!l.prop.startsWith("--"))return;/\$|#\{/.
test(l.prop)&&(gn=!0);let y=l.parent?.type==="rule"?l.parent.selector:void 0,F=!0;for(let E=l.parent?.parent;E&&E.type!=="root";E=E.parent)(E.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(E.name))&&(F=!1);let S=F?y?.split(",").map(E=>E.trim()).filter(E=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(E)&&!!E)??[]:[];S.length||o.push({name:l.prop});
for(let E of S)o.push({name:l.prop,value:l.value,selector:E})}),p.walkAtRules("property",l=>{o.push({name:l.params.trim()}),mn.add(l.params.trim())})}catch{gn=!0}
Gn.set(t,o)},hn=new Set,At=new Set,Lt=new Set,Jt=new Set;for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=we.getSourceFile(t);if(a)for(let o of jt(a)){let p=ut(
o,V);if(!p)continue;ln.add(o);let l=(w,x)=>{_t(w,o,!0);let L=Tt.get(o)??new Map;Ct(L,w,x),Tt.set(o,L)};for(let w of o.members)for(let x of bt(w)){if(!e.default.
isCallExpression(x.expression))continue;let L=Be(x.expression.expression,a,V);if(L!=="HostBinding"){if(!L&&V.getTypeAtLocation(x.expression.expression).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)){v.customPropertyWrites="unknown";let P=lt(o);P.classesUnknown=P.idUnknown=!0}continue}let C=hi(x.expression,w);if(C.
dynamic){v.customPropertyWrites="unknown";let P=lt(o);P.classesUnknown=P.idUnknown=!0}let O=e.default.isPropertyDeclaration(w)?B.declarationValue(w):{values:[],
dynamic:!0},N=[...new Set(xe(C))],H=lt(o),Y=[];for(let P of N){let W=P,j=N.length>1?$t():H;if(qn(j,W,O),Y.push(j),W.startsWith("style.--")){let[D,U]=W.slice(6).
split(".");l(D,{...O,dynamic:O.dynamic||C.dynamic||N.length>1,values:O.values.map(I=>typeof I=="number"&&U?`${I}${U}`:I)})}else if(W==="style"){v.customPropertyWrites=
"unknown";for(let D of xe(O))try{Ft.default.parse(D).walkDecls(U=>{U.prop.startsWith("--")&&l(U.prop,{values:[U.value],dynamic:!1})})}catch{v.customPropertyWrites=
"unknown"}}}N.length>1&&Y.some(P=>P.selectors.size||P.classesUnknown||P.idUnknown)&&(H.keyAlternatives??=[]).push(Y)}let y=et(p.expression,B);if(!y){v.customPropertyWrites=
"unknown";continue}let F=new Map;for(let w of o.members){let x=le(w.name);x&&e.default.isPropertyDeclaration(w)&&w.initializer?F.set(x,w.initializer):x&&e.default.
isMethodDeclaration(w)&&e.default.isIdentifier(w.name)&&F.set(x,w.name)}let S=y.get("template");if(S){let w=B.evaluate(S);w.dynamic&&(v.customPropertyWrites="un\
known");for(let x of xe(w))Zt(x,F,o)}let E=y.get("templateUrl");if(E){let w=B.evaluate(E);w.dynamic&&(v.customPropertyWrites="unknown");for(let x of xe(w)){let L=await Bn(
t,x);L?(Ui.add(L.file),Zt(L.text,F,o)):v.customPropertyWrites="unknown"}}let h=y.get("host");if(h){let w=B.evaluate(h);if(w.dynamic){v.customPropertyWrites="unk\
nown";let x=lt(o);x.classesUnknown=x.idUnknown=!0}for(let x of w.values)if(x&&typeof x=="object"&&!Array.isArray(x))for(let[L,C]of Object.entries(x)){if((L==="c\
lass"||L==="id")&&typeof C!="string"){let O=lt(o);L==="class"?O.classesUnknown=!0:O.idUnknown=!0}if((L==="class"||L==="id")&&typeof C=="string"){let O=pn.get(o)??
new Set;if(L==="class")for(let N of C.split(/\s+/).filter(Boolean))O.add("."+N);else C&&O.add("#"+C);pn.set(o,O)}L==="style"&&Zt(`<div style="${String(C).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,F,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(L)&&typeof C=="string"&&Zt(`<div ${L}="${C.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,F,o,!0)}}}}for(let[t,n]of c)t.endsWith(".html")&&!Ui.has(t)&&Zt(n);for(let t of Wi){let n=new Map;for(let o of t.
matches)for(let p of pn.get(o.node)??[])t.selectors.add(p);for(let o of t.matches)if(o.kind==="directive")for(let[p,l]of Tt.get(o.node)??[])Ct(n,p,{...l,dynamic:!0,
classDomain:void 0});let a=$t();Gt(a,t.state);for(let o of t.matches)Gt(a,lt(o.node));Object.assign(t.state,a);for(let o of t.matches){let p=new Map;for(let[y,F]of t.
values)Ct(p,y,{...F,dynamic:!0,classDomain:void 0});for(let[y,F]of n)Ct(p,y,F);let l=kt.get(o.node)??[];l.push({id:{},values:p,selectors:new Set(t.selectors),state:a,
parent:t.owner,subject:t.subject}),kt.set(o.node,l)}n.size&&$n.set(t.values,n)}if(Et)for(let t of zn)fn.add(t);let _i=t=>!!t&&!t.dynamic&&t.values.length>0&&Pe(
t.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),Pt=t=>Ze(
t).filter(n=>typeof n=="string"||typeof n=="number").map(String),Xt=t=>t?Pe(t.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!t.
fragments||Pt(t).includes(n)||!Mo.test(n)):[];for(let t of ln){let n=[],a={selectors:[":host"],host:!0};for(let[l,y]of Tt.get(t)??[])n.push({name:l,selector:":h\
ost",origin:a,values:Xt(y),fragments:y.fragments,wholeValues:Pt(y),complete:!qe&&_i(y)&&!(kt.get(t)??[]).some(F=>F.values.has(l))&&!fn.has(l)&&[...cn.get(l)??[]].
every(F=>F===t)});let o=qt.get(t)??[],p=new Set(o.flatMap(l=>[...l.selectors]));for(let l of p){let y=o.filter(S=>S.selectors.has(l)||S.uncertainClasses&&(l.startsWith(
".")||l.startsWith("#"))),F=new Set(y.flatMap(S=>[...S.values.keys()]));for(let S of F){let E=!qe&&y.length>0&&y.every(h=>!h.uncertainStyles&&!h.uncertainClasses&&
_i(h.values.get(S)))&&!fn.has(S)&&!cn.get(S)?.size;for(let h of y){let w=h.values.get(S);n.push({name:S,selector:l,values:Xt(w),complete:E,fragments:w?.fragments,
wholeValues:w?Pt(w):[],subjectSelectors:[...h.selectors],partialSubject:!0,subjectClassesUnknown:h.unknownClassNames,subjectIdUnknown:h.unknownId,subjectId:h.values,
origin:{subjectId:h.values,selectors:[...h.selectors]}})}}}for(let l of o)for(let y of l.ancestors)for(let[F,S]of[...y.values,...$n.get(y.values)??[]])for(let E of l.
selectors)n.push({name:F,selector:E,values:Xt(S),fragments:S.fragments,wholeValues:Pt(S),complete:!1,subjectSelectors:[...l.selectors],partialSubject:!0,subjectClassesUnknown:l.
unknownClassNames,subjectIdUnknown:l.unknownId,subjectId:l.values,inherited:!0,origin:{subjectId:y.values,selectors:[...y.selectors]}});for(let l of o)for(let[y,
F]of $n.get(l.values)??[])for(let S of l.selectors)n.push({name:y,selector:S,values:Xt(F),fragments:F.fragments,wholeValues:Pt(F),complete:!1,subjectSelectors:[
...l.selectors],subjectId:l.values,origin:{subjectId:l.values,selectors:[...l.selectors]}});ji.set(t,n)}for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=we.
getSourceFile(t);if(a)for(let o of jt(a)){let p=ut(o,V);if(p?.kind!=="component")continue;let l=et(p.expression,B),y=Wn(l?.get("encapsulation"));(y==="scoped"||
y==="shadow")&&hn.add(o),y!=="unknown"&&At.add(o),y==="shadow"&&Lt.add(o),y==="unknown"&&Jt.add(o),y==="unknown"&&Ne(t,n,l.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let F=new Set;an.set(o,F);let S=[];Vn.set(o,S);let E=(w,x=!1)=>{S.push(
{css:w,scss:x}),_o(w,x),y==="global"&&Gi(w,x,!0);for(let L of(0,be.collectLocalClasses)(w,x))F.add(L),y==="global"&&tt.add(L)},h=l?.get("styles");if(re&&h&&B.evaluate(
h).dynamic&&(Qt=!0),h)for(let w of mt(h))!Q(r,w.expression.getSourceFile().fileName)&&await jn(w.expression.getSourceFile().fileName)&&E(w.value);for(let w of["\
styleUrl","styleUrls"]){let x=l?.get(w);if(x){re&&B.evaluate(x).dynamic&&(Qt=!0);for(let L of xe(B.evaluate(x))){let C=await Bn(t,L);if(!C){Qt=!0;continue}Ni.set(
C.file,C.text),(y==="global"?Mn:Rn).add(C.file),E(C.text,C.file.endsWith(".scss"))}}}}}for(let[t,n]of c)if(/\.(css|scss)$/.test(t)&&(!Rn.has(t)||Mn.has(t))){Gi(
n,t.endsWith(".scss"));for(let a of(0,be.collectLocalClasses)(n,t.endsWith(".scss")))tt.add(a)}for(let t of Mn)for(let n of(0,be.collectLocalClasses)(Ni.get(t),
t.endsWith(".scss")))tt.add(n);for(let t of an.values())for(let n of tt)t.add(n);let yn=re&&K.default.resolve(u,re.sourceRoot),_n=re&&yn!==void 0?To(re,new Map(
[...c].filter(([t])=>/\.(css|scss)$/.test(t)).map(([t,n])=>[Mt(u,t),n])),[...$i,...[...Vn.values()].flatMap(t=>t.map(n=>n.css))],v.customPropertyWrites,mn,!Qt&&
i.source_roots.some(t=>Q(K.default.resolve(u,t),yn))):void 0,Yi=new Map,Qi=new Map,Zi=(t,n)=>{if(!t.parent)return!0;if(!(t.subject?.hostDetached||Jt.has(t.parent)))
return Lt.has(t.parent)?n:(n?Qi:Yi).get(t.parent)};for(let t of[!1,!0]){let n=t?Qi:Yi,a=!0;for(;a;){a=!1;for(let o of ln){if(n.has(o))continue;let p=(kt.get(o)??
[]).map(y=>Zi(y,t)),l=p.every(y=>y===!0)?!0:p.every(y=>y===!1)?!1:void 0;l!==void 0&&(n.set(o,l),a=!0)}}}let Ji=new Set,Xi=new WeakMap,Fn=(t,n,a)=>{if(n.keyAlternatives?.
length){let S=Xi.get(n.selectors);if(S)return S.flatMap(h=>Fn(t,h,a));let E=[{...n,keyAlternatives:void 0}];for(let h of n.keyAlternatives){let w=[],x=!1;for(let L of E)
for(let C of h){if(w.length>=128){x=!0;continue}let O=$t();Gt(O,L),Gt(O,C),O.keyBranch={},w.push(O)}if(E=w,x&&(v.customPropertyWrites="unknown",!Ji.has(a))){let L=a.
getSourceFile();Ne(L.fileName,L.text,a.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
Ji.add(a)}}return Xi.set(n.selectors,E),E.flatMap(h=>Fn(t,h,a))}let o=[...t],p=new Set([...o,...n.selectors]),l=o.filter(S=>S.startsWith(".")),y=n.classAlternatives?.
map(S=>({classes:new Set([...S,...l]),identity:S})),F=[...p].filter(S=>S.startsWith("#"));return(y?.length?y:[void 0]).flatMap(S=>(F.length>1?F:[void 0]).map(E=>{
let h=[...p].filter(x=>(!S||!x.startsWith(".")||S.classes.has(x))&&(!E||!x.startsWith("#")||x===E)),w=new Set([...n.optional].filter(x=>h.includes(x)));if([...w].
some(x=>x.startsWith(".")))for(let x of h)x.startsWith(".")&&w.add(x);if([...w].some(x=>x.startsWith("#")))for(let x of h)x.startsWith("#")&&w.add(x);return{selectors:h,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...w],classBranch:S?.identity,idBranch:E,keyBranch:n.keyBranch}}))},
Dt=new Map;function eo(t,n=[]){let a=Dt.get(t);if(a)return a;let o=new Set(pn.get(t)),p=kt.get(t),l=(Li.get(t)??[new te.CssSelector]).map(E=>{let h=new Set;E.element&&
h.add(E.element);for(let w of E.classNames)h.add("."+w);for(let w=0;w<E.attrs.length;w+=2)E.attrs[w]==="id"&&E.attrs[w+1]&&h.add("#"+E.attrs[w+1]);return{id:{owner:t,
selector:E},values:new Map,selectors:h,state:lt(t)}}),y=128,S=(p?.length?p.every(E=>E.parent===t)?[...l,...p]:p:l).flatMap(E=>{let h=Fn([...o,...E.selectors],E.
state,t),w=Math.min(32,Math.floor(y/h.length)),x=E.parent&&E.subject&&n.length<8&&![...n,t].includes(E.parent),L=x?eo(E.parent,[...n,t]):[],C=L.filter(N=>N.depth<
8).slice(0,w),O=!!E.parent&&(!x||C.length<L.length);return y=Math.max(0,y-C.length*h.length),(C.length?C:[void 0]).flatMap(N=>h.map(H=>{let Y=N||h.length>1?{application:E.
id,parent:N?.id,variant:H}:E.id,P=W=>E.subject?.hostDetached||E.parent&&Jt.has(E.parent)?void 0:E.parent&&Lt.has(E.parent)?W:N?W?N.facts.sharedStyles:N.facts.documentStyles:
Zi(E,W);return{id:Y,owner:t,depth:N?N.depth+1:0,values:E.values,facts:{...H,applicationId:Y,host:!0,selectors:[":host",...H.selectors],documentStyles:P(!1),sharedStyles:P(
!0),untrackedSupply:O||!E.subject?.hostDetached&&N?.facts.untrackedSupply},parent:N&&E.subject?{context:N,subject:E.subject}:void 0}}))});return Dt.set(t,S),S}for(let t of ln)
eo(t);let to=(t,n)=>{let a=t.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(a.filter(o=>o.startsWith("#"))).size<=1&&a.length>0&&a.every(o=>n.selectors.includes(
o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},no=new Map;function Yn(t){let n=no.get(t);if(n)return n;let a=new Map;for(let o of qt.
get(t.owner)??[]){let p=Fn(o.selectors,o.bindings,t.owner);a.set(o.values,p.map(l=>({...l,applicationId:t.id,hostDetached:o.hostDetached,documentStyles:o.hostDetached||
Jt.has(t.owner)?void 0:Lt.has(t.owner)?!1:t.facts.documentStyles,sharedStyles:o.hostDetached||Jt.has(t.owner)?void 0:Lt.has(t.owner)?!0:t.facts.sharedStyles,subjectId:p.
length>1?{node:o.values,variant:l}:o.values})))}for(let o of qt.get(t.owner)??[]){let p=o.ancestors.flatMap(l=>a.get(l.values)??[]);for(let l of a.get(o.values)??
[])l.nativeAncestors=p}return no.set(t,a),a}let io=new Map,oo=t=>{if(!t.parent)return[];let{context:n,subject:a}=t.parent;return(Yn(n).get(a.values)??[]).filter(
o=>o.keyBranch===t.facts.keyBranch&&(!o.classBranch||!t.facts.classBranch||o.classBranch===t.facts.classBranch)&&(!o.idBranch||!t.facts.idBranch||o.idBranch===t.
facts.idBranch))},Qn=t=>{let n=io.get(t);return n||(n=bn("",t.owner,hn.has(t.owner),[t]),io.set(t,n)),n},Zn=new Map,so=new Map,ao=new Map;for(let t of Dt.values())
for(let n of t)if(n.parent){let{context:a}=n.parent,o;if(n.facts.supply=p=>(o||(o=oo(n).map(y=>(0,be.customPropertyResolver)(Qn(a),y,"incoming"))),{complete:!1,
candidates:o.map(y=>y(p)).flatMap(y=>y.candidates)}),At.has(n.owner))for(let p of oo(n)){if(p.sharedStyles!==!0)continue;let l=Zn.get(p)??[];l.push(n),Zn.set(p,
l),p.sameHost=y=>({complete:!1,candidates:l.flatMap(F=>{let S=so.get(F);return S||(S=(0,be.customPropertyResolver)(Qn(F),F.facts,"own"),so.set(F,S)),S(y).candidates})})}}
for(let[t,n]of kt)if(At.has(t)){for(let a of n)if(a.parent&&a.subject)for(let o of Dt.get(a.parent)??[])for(let p of Yn(o).get(a.subject.values)??[])Zn.get(p)?.
some(l=>l.owner===t)||(p.untrackedSupply=!0)}function bn(t,n,a=!1,o){let p=[...Gn].filter(([N])=>N!==t).flatMap(([N,H])=>H.map(Y=>({...Y,shared:Hi.has(N)}))),l=new Set(
p.map(N=>N.name)),y=gn||v.customPropertyWrites==="unknown"?"unknown":new Set([...v.customPropertyWrites??[],...l]),F=[],S=[],E=[],h=new Set,w=new Map,x=!n||!a&&
At.has(n),L=o??(n&&!x?Dt.get(n)??[]:[...Dt.values()].flat()),C=(N,H)=>!!n&&H.owner===n||(n?N.sharedStyles:N.documentStyles)===!0;for(let N of L){let H=N.id,Y=N.
facts,P=Yn(N),W=C(Y,N);if(!W&&![...P.values()].some(D=>D.some(U=>C(U,N))))continue;S.push(Y),W&&(!n||N.owner===n)&&h.add(Y);let j=a?{applicationId:H,host:!0,selectors:[
":host"]}:Y;for(let D of ji.get(N.owner)??[]){let U=D.subjectId?P.get(D.subjectId)??[void 0]:[void 0];for(let I of U){if(I?!C(I,N):!W)continue;let z=D.origin?.host?
[j]:D.origin?.subjectId===D.subjectId&&I?[I]:D.origin?.subjectId?P.get(D.origin.subjectId)??[D.origin]:[D.origin];for(let R of z)F.push({...D,applicationId:H,subjectId:I?.
subjectId??D.subjectId,subjectSelectors:I?.selectors??D.subjectSelectors,subjectClassesUnknown:I?.subjectClassesUnknown??D.subjectClassesUnknown,subjectIdUnknown:I?.
subjectIdUnknown??D.subjectIdUnknown,subjectOptionalSelectors:I?.subjectOptionalSelectors??D.subjectOptionalSelectors,complete:D.complete&&!l.has(D.name)&&(!I||
!I.subjectClassesUnknown&&!I.subjectIdUnknown&&!I.subjectOptionalSelectors?.length),origin:R?{...R,applicationId:H}:void 0})}}if(W)for(let[D,U]of N.values)F.push(
{name:D,selector:":host",applicationId:H,origin:j,incomingHost:!0,values:Xt(U),fragments:U.fragments,wholeValues:Pt(U),complete:!1});for(let D of P.values())for(let U of D)
if(C(U,N)){E.push(U),N.owner!==n&&!U.hostDetached&&At.has(N.owner)&&w.set(U,I=>{let z=ao.get(N);return z||(z=(0,be.customPropertyResolver)(Qn(N),N.facts),ao.set(
N,z)),z(I)});for(let I of p)if((I.shared?U.sharedStyles:U.documentStyles)===!0&&I.selector&&I.value!==void 0&&to(I.selector,U))for(let z of U.selectors)F.push({
name:I.name,selector:z,values:[I.value],applicationId:H,complete:!1,subjectSelectors:U.selectors,subjectClassesUnknown:U.subjectClassesUnknown,subjectIdUnknown:U.
subjectIdUnknown,subjectOptionalSelectors:U.subjectOptionalSelectors,subjectId:U.subjectId,origin:U})}if(W)for(let D of p)(D.shared?Y.sharedStyles:Y.documentStyles)===
!0&&D.selector&&D.value!==void 0&&to(D.selector,Y)&&F.push({name:D.name,selector:":host",applicationId:H,origin:j,values:[D.value],complete:!1})}if(!n)for(let N of p)
N.selector&&N.value!==void 0&&F.push({name:N.name,selector:N.selector,values:[N.value],complete:!1});let O=yn&&n&&Q(yn,n.getSourceFile().fileName)&&At.has(n)&&!Lt.
has(n);return{...v,documentProperties:O?_n?.lookup:void 0,customPropertyWrites:y,customPropertyValues:n?gt:v.customPropertyValues,registeredCustomProperties:mn,
scopedCustomProperties:F,componentStyles:a,hostSubjects:S,hostConsumers:h,nativeSubjects:E,hostInheritance:w,siblingStyles:n?Vn.get(n)?.filter(N=>N.css!==t):void 0}}
for(let[t,n]of[...c]){let o=function(h,w,x,L=tt){let C=B.evaluate(w),O=xe(C),N=A(t,n,h.getStart());for(let H of O)H==="style"?Ae(B.evaluate(x),"css","style",N,"",
v,L):H==="class"?Ae(B.evaluate(x),"class","class",N,"",v,L):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes(H)&&Ae(B.evaluate(x),"style",H,N);C.dynamic&&Ne(t,n,h.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},p=function(h){return e.default.isPropertyAccessExpression(h)&&h.name.text==="style"&&!!(V.getTypeAtLocation(h).flags&(e.default.TypeFlags.
Any|e.default.TypeFlags.Unknown))},l=function(h,w,x){let L=V.getNonNullableType(V.getTypeAtLocation(w));V.getPropertyOfType(L,"finished")?.declarations?.some(O=>{
let N=O.getSourceFile().fileName;return e.default.isInterfaceDeclaration(O.parent)&&O.parent.name.text==="Animation"&&K.default.basename(N)==="lib.dom.d.ts"&&ue.
some(H=>Q(H,N))})&&(x&&V.getTypeAtLocation(x).flags&(e.default.TypeFlags.Null|e.default.TypeFlags.Undefined)||(s++,T(_e(A(t,n,h.getStart()),"unresolved","warnin\
g","Review how DOM animation completion is used. The callback or following code may only update presentation.","Verify save and approval outcomes independently \
of animation completion, cancellation and reduced motion."))))},y=function(h,w,x){let L=pe(Ke(w),V);L?.name==="finished"&&l(h,L.receiver,x)},F=function(h){let w=Ke(
h.expression),x=pe(w,V);if(!x)return;let{name:L,receiver:C}=x;L==="then"&&h.arguments[0]&&y(h,C,h.arguments[0]),L==="addEventListener"&&h.arguments[0]&&h.arguments[1]&&
Ge(h.arguments[0],V)==="finish"&&l(h,C,h.arguments[1]),L==="animate"&&h.arguments[1]&&Ii(C)&&Ho(h.arguments[1],A(t,n,h.getStart()))},S=function(h,w=tt){if(e.default.
isClassDeclaration(h)&&(w=an.get(h)??tt),e.default.isAwaitExpression(h)&&y(h,h.expression),e.default.isCallExpression(h)&&F(h),e.default.isBinaryExpression(h)&&
[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.SyntaxKind.AmpersandAmpersandEqualsToken].
includes(h.operatorToken.kind)){let L=pe(Ke(h.left),V);L?.name==="onfinish"&&l(h,L.receiver,h.right)}let x=gi(h);if(x){let L=x.target,C=x.value;if(Ie(L))Ae(C(),
"css","style",A(t,n,h.getStart()));else if(e.default.isPropertyAccessExpression(L)&&Ie(L.expression))Ae(C(),L.name.text==="cssText"?"css":"style",L.name.text.replace(
/[A-Z]/g,O=>"-"+O.toLowerCase()),A(t,n,h.getStart()));else if(e.default.isElementAccessExpression(L)&&Ie(L.expression)){let O=B.evaluate(L.argumentExpression),N=xe(
O);for(let H of new Set(N))Ae(C(),H==="cssText"?"css":"style",H,A(t,n,h.getStart()));(O.dynamic||!N.length)&&Ne(t,n,h.getStart(),"Dynamic DOM style property can\
not be fully resolved; known names were inspected.")}else(e.default.isPropertyAccessExpression(L)||e.default.isElementAccessExpression(L))&&p(L.expression)&&Ne(
t,n,h.getStart(),"DOM style target type is unavailable; this style assignment requires manual review.")}if(e.default.isCallExpression(h)&&pe(h.expression,V)){let L=pe(
h.expression,V),C=L.receiver,O=L.name,N=zt(h);if(N)for(let H of N)Ae(B.evaluate(H.value),H.name==="cssText"?"css":"style",H.name.replace(/[A-Z]/g,Y=>"-"+Y.toLowerCase()),
A(t,n,h.getStart()));if(O&&["insertRule","replaceSync","replace"].includes(O)&&Qe(C)&&Ae(B.evaluate(h.arguments[0]),"css","style",A(t,n,h.getStart())),O==="setA\
ttributeNS"&&ze(C)&&o(h,h.arguments[1],h.arguments[2],w),O==="setAttribute"&&(ze(C)?o(h,h.arguments[0],h.arguments[1],w):at(C)&&o(h,h.arguments[1],h.arguments[2],
w)),O==="setProperty"&&Ie(C)){let H=B.evaluate(h.arguments[0]),Y=xe(H);for(let P of new Set(Y))Ae(B.evaluate(h.arguments[1]),"style",P,A(t,n,h.getStart()));(H.dynamic||
!Y.length)&&Ne(t,n,h.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}if(O==="setProperty"&&!Ie(C)&&p(C)&&Ne(t,n,h.
getStart(),"DOM style target type is unavailable; this setProperty call requires manual review."),O==="setStyle"&&at(C)){let H=B.evaluate(h.arguments[1]),Y=xe(H);
for(let P of new Set(Y))Ae(B.evaluate(h.arguments[2]),"style",P,A(t,n,h.getStart()));(H.dynamic||!Y.length)&&Ne(t,n,h.getStart(),"Dynamic Renderer2 style proper\
ty cannot be fully resolved; known names were inspected.")}O&&["setOption","setPaintProperty"].includes(O)&&Ne(t,n,h.getStart(),"Styling inside an external rend\
ering engine requires manual review.")}e.default.forEachChild(h,L=>S(L,w))};var bs=o,vs=p,Ss=l,xs=y,ws=F,Yo=S;if(!t.endsWith(".ts"))continue;let a=we.getSourceFile(
t);if(a){for(let h of jt(a)){let w=ut(h,V);if(!w)continue;let x=an.get(h)??tt,L=Cn(w.expression),C=et(L,B);if(!C){Ne(t,n,w.expression.getStart(),"Angular decora\
tor metadata cannot be resolved statically.");continue}e.default.isObjectLiteralExpression(L)&&L.properties.some(j=>!e.default.isShorthandPropertyAssignment(j)&&
(!e.default.isPropertyAssignment(j)||!le(j.name)))&&Ne(t,n,w.expression.getStart(),"Angular metadata includes unsupported spread or computed fields.");let O=new Map;
for(let j of h.members){let D=le(j.name);D&&e.default.isPropertyDeclaration(j)&&j.initializer?O.set(D,j.initializer):D&&e.default.isMethodDeclaration(j)&&e.default.
isIdentifier(j.name)&&O.set(D,j.name)}let N=(j,D=new Set)=>{if(D.has(j)){Ne(t,n,j.getStart(),"Cyclic Angular import metadata cannot be resolved.");return}if(D=new Set(
D).add(j),e.default.isArrayLiteralExpression(j)){for(let k of j.elements)N(e.default.isSpreadElement(k)?k.expression:k,D);return}let U=xi(j);if(U){N(U,D);return}
let I=Ut(B.symbol(j)),z=I?.valueDeclaration??I?.declarations?.[0],R=wi(z);if(R){N(R,D);return}z&&e.default.isClassDeclaration(z)&&(ut(z,V)||Nn(z)||vi(z)||z.members.
some(k=>["\u0275cmp","\u0275dir","\u0275mod"].includes(le(k.name)??"")))||T(_e(A(t,n,j.getStart()),"unresolved","warning","Imported Angular declaration/module m\
etadata is unavailable; attribute directive coverage is incomplete.",In))},H=C.get("imports");H&&N(H);let Y=Ci(h,C);w.kind==="component"&&Y.incompleteModule&&T(
_e(A(t,n,(H??C.get("standalone")??w.expression).getStart()),"source-error","error","Angular NgModule scope is incomplete, so directive coverage cannot be establ\
ished.","Include the declaring module in checks.source_roots and use statically resolvable NgModule imports and exports."));let P=C.get("selector");P&&B.evaluate(
P).dynamic&&Ne(t,n,P.getStart(),"Angular selector cannot be fully resolved.");for(let j of["template","styles","templateUrl","styleUrl","styleUrls"]){let D=C.get(
j);if(!D)continue;let U=B.evaluate(D);U.dynamic&&Ne(t,n,D.getStart(),`Angular ${j} cannot be fully resolved.`);for(let I of xe(U))if(j==="template"){let z=Kt(D,
I),R=z?.getSourceFile();if(R&&(Q(r,R.fileName)||!await jn(R.fileName)))continue;rn(R?.fileName??t,R?.text??n,I,D.getStart(),O,Y,z?Vi(z):void 0,x,h)}else if(j!==
"styles"){let z=await Bn(t,I);if(z)if(j==="templateUrl")rn(z.file,z.text,z.text,0,O,Y,void 0,x,h);else{let R=`${z.file}:${t}:${h.getStart()}`;Di.has(R)||(Di.add(
R),(0,be.checkCSS)(z.text,A(z.file,z.text),bn(z.text,h,hn.has(h)),z.file.endsWith(".scss")))}}if(j==="styles")for(let I of mt(D)){let z=I.expression.getSourceFile();
if(Q(r,z.fileName)||!await jn(z.fileName))continue;let R=Kt(I.expression,I.value),k=R?.getStart()??I.expression.getStart(),G=`${z.fileName}:${k}:${I.value}:${t}\
:${h.getStart()}`;if(Ri.has(G))continue;Ri.add(G);let Se=R?Vi(R):void 0,Ve={...bn(I.value,h,hn.has(h)),emit:ye=>{let Xe=ye;if(Se){let Nt=I.value.split(`
`).slice(0,ye.line-1).reduce((vn,rt)=>vn+rt.length+1,0)+ye.column-1,$e=z.text.slice(0,Se(Nt));Xe={...ye,line:$e.split(`
`).length,column:$e.length-$e.lastIndexOf(`
`)}}v.emit(I.fragments&&Xe.rule==="parse-error"?{...Xe,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+Xe.message}:Xe)}};
(0,be.checkCSS)(I.value,R?A(z.fileName,I.value):A(z.fileName,z.text,k),Ve)}}let W=C.get("host");if(W){let j=B.evaluate(W);j.dynamic&&Ne(t,n,W.getStart(),"Angula\
r host metadata cannot be fully resolved.");for(let D of j.values)if(D&&typeof D=="object"&&!Array.isArray(D))for(let[U,I]of Object.entries(D)){let z=A(t,n,W.getStart());
U==="class"?Ae({values:[I],dynamic:I===Ee},"class","",z,"",v,x):U==="style"?Ae({values:[I],dynamic:I===Ee},"css","",z,"",v,x):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test(U)&&(typeof I=="string"?rn(t,n,`<div ${U}="${I.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,W.getStart(),O,Y,void 0,x,h,!0):Ne(t,n,W.getStart(),
`Cannot resolve host binding ${U}.`))}}for(let j of h.members)for(let D of bt(j)){if(!e.default.isCallExpression(D.expression))continue;let U=Be(D.expression.expression,
a,V);if(U!=="HostBinding"){!U&&V.getTypeAtLocation(D.expression.expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&Ne(t,n,j.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let I=hi(D.expression,j),z=A(t,n,j.getStart());(I.dynamic||!I.values.
length)&&Ne(t,n,j.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let R of new Set(xe(I))){let k=R;if(k==="class"||
k==="style"||k.startsWith("style.")||k.startsWith("class."))if(k.startsWith("class.")){let G=e.default.isPropertyDeclaration(j)&&j.modifiers?.some(Se=>Se.kind===
e.default.SyntaxKind.ReadonlyKeyword)?B.evaluate(j.initializer):void 0;(!G||G.dynamic||G.values.some(nt))&&(0,be.checkClasses)(k.slice(6),z,v,x)}else if(e.default.
isPropertyDeclaration(j)){let[G,Se]=k.startsWith("style.")?k.slice(6).split("."):["",""];Ae(B.declarationValue(j),k==="class"?"class":k==="style"?"css":"style",
G,z,Se,v,x)}else Ne(t,n,j.getStart(),`Computed HostBinding ${k} cannot be resolved.`)}}}S(a)}}for(let[t,n]of c)if(!sn.has(t)&&(t.endsWith(".html")&&rn(t,n,n,0),
/\.(css|scss)$/.test(t))){let a=bn(n);_n?.partials.has(Mt(u,t))&&!Rn.has(t)&&(a.documentProperties=_n.lookup),(0,be.checkCSS)(n,A(t,n),a,t.endsWith(".scss"))}if($)
for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=we.getSourceFile(t);a&&$.typescript(a,V,Z(t,n,n,o=>o),di)}let Jn=new Set;for(let t of i.exceptions){let n=d.
filter(a=>a.file===t.file&&a.rule===t.rule&&(a.rule.startsWith("i18n-")?a.source===t.source:a.source.includes(t.source))&&(t.line===void 0||a.line===t.line)&&(t.
column===void 0||a.column===t.column));if(!(0,Le.isExceptableRule)(t.rule)||n.length!==1||Jn.has(n[0]))M(K.default.resolve(u,t.file),"exception-error",`Exceptio\
n must match exactly one unsuppressed diagnostic: ${t.rule} (${n.length} matches).`,t.source);else{let a=n[0];Jn.add(a);let{baseline_context:o,baseline_subject:p,
...l}=a;m.push({...l,exception:t.reason})}}let en;if(f.baselinePath!==void 0){let t=K.default.resolve(u,f.baselinePath);if(K.default.isAbsolute(f.baselinePath)||
f.baselinePath.split("/").some(n=>!n||n==="."||n===".."||Rt.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(f.baselinePath))M(t,"baseline-error","Use a normalized proj\
ect-relative path for the diagnostic baseline.");else{let n=await J(t);if(n!==void 0)try{en=(0,Le.readBaseline)(n)}catch(a){M(t,"baseline-error",`Cannot use sou\
rce baseline: ${a.message}`)}}}let Xn=[],dt=[];for(let t of d){if(Jn.has(t))continue;if(t.severity!=="error"||!(0,Le.isExceptableRule)(t.rule)){dt.push(t);continue}
let n=we.getSourceFile(K.default.resolve(u,t.file)),a=n?(0,Le.typescriptBaselineContext)(n,t.line,t.column):[],o=t.baseline_subject?(0,Le.withBaselineContext)(t,
...a):{...t,baseline_context:null};if(!en||!o.baseline_context){dt.push(o);continue}let p=(0,Le.fingerprint)(o),l=en.get(p)??0;l>0?(en.set(p,l-1),Xn.push(o)):dt.
push(o)}let ei=(t,n)=>t.file.localeCompare(n.file)||t.line-n.line||t.column-n.column||t.rule.localeCompare(n.rule)||t.message.localeCompare(n.message);dt.sort(ei),
m.sort(ei),Xn.sort(ei);let ro=!dt.some(t=>t.severity==="error");return{status:ro?dt.length?"warnings":"passed":"failed",valid:ro,files:c.size+[...sn].filter(t=>!Oe(
t)).length,checked:s,diagnostics:dt,exceptions:m,source_roots:i.source_roots,...(0,Oo.propertyWarnings)(dt,b),...en?{existing_diagnostics:Xn}:{},...se.length?{excluded_projects:se}:
{}}}0&&(module.exports={angularDeclarations,checkSources});
