"use strict";var Zo=Object.create;var wn=Object.defineProperty;var Jo=Object.getOwnPropertyDescriptor;var Xo=Object.getOwnPropertyNames;var es=Object.getPrototypeOf,ts=Object.prototype.hasOwnProperty;var En=(f,i)=>()=>{try{return i||f((i={exports:{}}).exports,i),i.exports}catch(u){throw i=0,u}},ns=(f,i)=>{for(var u in i)wn(f,u,{get:i[u],enumerable:!0})},co=(f,i,u,r)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let c of Xo(i))!ts.call(f,c)&&c!==u&&wn(f,c,{get:()=>i[c],enumerable:!(r=Jo(i,c))||r.enumerable});return f};var Me=(f,i,u)=>(u=f!=null?Zo(es(f)):{},co(i||!f||!f.__esModule?wn(u,"default",{value:f,enumerable:!0}):u,f)),is=f=>co(wn({},"__esModule",{value:!0}),f);var on=En((ks,po)=>{po.exports=require("./runtime.cjs").compiler("typescript")});var Tn=En((Cs,fo)=>{fo.exports=require("./vendor/postcss.cjs").postcss});var si=En((As,mo)=>{mo.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var ho=En((Ls,go)=>{go.exports=require("./runtime.cjs").compiler("@angular/compiler")});var bs={};ns(bs,{angularDeclarations:()=>ys,checkSources:()=>Fs});module.exports=is(bs);var bt=Me(require("node:fs/promises"),1),Ve=Me(require("node:fs"),1),U=Me(require("node:path"),1),
e=Me(on(),1),vt=Me(Tn(),1),ui=Me(si(),1),te=Me(ho(),1),ve=require("./styles.cjs");var yo=require("./vendor/tailwindcss.cjs"),Fo=Me(Tn(),1),bo=Me(require("./vendor/postcss-selector-parser.cjs"),1),kn=Me(require("./vendor/postcss-value-parser.cjs"),1),
vo=require("./styles.cjs"),os;function So(){return os??=(async()=>{let f=await(0,yo.__unstable__loadDesignSystem)(""),i=[...f.utilities.keys("static"),...f.utilities.
keys("functional"),...(0,vo.fallbackUtilityRoots)()],u=new Map;return Object.assign(r=>{if(u.has(r))return u.get(r);let c=f.candidatesToCss([r])[0];if(!c){u.set(
r,void 0);return}let d=Fo.default.parse(c),m=[];d.walkDecls(z=>{let q=z.parent;for(;q;){if(q.type==="rule"){let Z=!1;if((0,bo.default)(se=>se.walkClasses(X=>{X.
value===r&&(Z=!0)})).processSync(q.selector),Z){m.push(z);break}}q=q.parent}});let s=f.parseCandidate(r)[0],g=s?.kind==="arbitrary"?s.value:s?.kind==="functiona\
l"&&s.value?.kind==="arbitrary"?s.value.value:void 0,T=new Set,b=s?.kind==="functional"||s?.kind==="arbitrary"?s.modifier:void 0,v=[g,b?.kind==="arbitrary"?b.value:
void 0].filter(z=>z!==void 0).join(" ");(0,kn.default)(v).walk(z=>{if(z.type==="function"&&z.value==="var"){let q=z.nodes.find(Z=>Z.type==="word")?.value;q&&T.add(
q)}});let L=new Map(m.filter(z=>z.prop.startsWith("--tw-")).map(z=>[z.prop,z.value])),O=(z,q=new Set)=>{let Z=(0,kn.default)(z);return Z.walk(se=>{if(se.type!==
"function"||se.value!=="var")return;let X=se.nodes.find(de=>de.type==="word")?.value;if(!X?.startsWith("--tw-")||T.has(X))return;let re=se.nodes.findIndex(de=>de.
type==="div"&&de.value===","),oe=re<0?"":kn.default.stringify(se.nodes.slice(re+1)),ae=q.has(X)?"":O(L.get(X)??oe,new Set([...q,X]));return Object.assign(se,{type:"\
word",value:ae}),!1}),Z.toString()},J=[];for(let z of m){if(z.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(z.value)&&m.some(Z=>/^--tw-mask-.*-(size|position|color)$/.
test(Z.prop)))continue;if(!z.prop.startsWith("--tw-")){J.push([z.prop,O(z.value)]);continue}let q;if(/^--tw-gradient-(from|via|to)$/.test(z.prop))q="color";else if(z.
prop.endsWith("-color"))q="color";else if(/^--tw-mask-.*-position$/.test(z.prop))q="mask-position";else if(/^--tw-mask-.*-size$/.test(z.prop))q="mask-size";else if(/^--tw-gradient-.*-position$/.
test(z.prop))q="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(z.prop)&&g!==void 0){J.push(["outline-width",g]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(z.prop)?q=z.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(z.prop)?q="transform":z.prop==="--tw-font-weight"?q="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(z.prop)?q="box-shadow":z.prop==="--tw-text-shadow"?q="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(z.prop)&&(q="filter");q&&J.push([q,O(z.value)])}return u.set(r,J),J},{disjointClassPrefix:r=>{if(!/^[a-z]+-$/.test(r))return!1;let c=r.slice(0,-1);return!i.
some(d=>d===c||d.startsWith(`${c}-`))},variantThresholds:r=>{let c=f.parseVariant(r);for(;c?.kind==="compound";)c=c.variant;return c?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(c.root)&&c.value?.kind==="arbitrary"?[c.value.value]:[]}})})()}var ne=Me(on(),1),Be=f=>{for(;ne.default.isParenthesizedExpression(f)||ne.default.isAsExpression(f)||ne.default.isTypeAssertionExpression(f)||ne.default.isNonNullExpression(
f)||ne.default.isSatisfiesExpression(f);)f=f.expression;return f};function ai(f){let i=Be(f);return ne.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&ne.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===ne.default.SyntaxKind.ThisKeyword&&!i.
expression.questionDotToken?i:void 0}function ss(f,i){let u=ai(f),r=ai(i);return!!u&&!!r&&u.expression.name.text===r.expression.name.text}function as(f){return ne.default.
isBlock(f)?f.statements.length===1&&ne.default.isReturnStatement(f.statements[0])&&f.statements[0].expression?Be(f.statements[0].expression):void 0:Be(f)}function sn(f,i){
let u=Be(f);return ne.default.isIdentifier(u)&&u.text===i}function Rt(f,i){let u=Be(f);return ne.default.isBinaryExpression(u)&&u.operatorToken.kind===i?u:void 0}
function ri(f,i){let u=Be(f);return ne.default.isStringLiteralLike(u)&&u.text===i}function xo(f){return Be(f).kind===ne.default.SyntaxKind.NullKeyword}function rs(f,i){
if(!ne.default.isIfStatement(f)||f.elseStatement)return!1;let u=Rt(f.expression,ne.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Rt(u.left,ne.default.SyntaxKind.
EqualsEqualsToken),c=Rt(u.right,ne.default.SyntaxKind.EqualsEqualsEqualsToken),d=ne.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.
statements[0]:f.thenStatement;return!!r&&sn(r.left,i)&&xo(r.right)&&!!c&&sn(c.left,i)&&ri(c.right,"")&&ne.default.isReturnStatement(d)&&!!d.expression&&ri(d.expression,
"")}function us(f){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(f.text);if(!i)return!1;let u=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
r=i[1];for(let c=0;c<r.length;c++){let d=r[c];if(!u.has(d))return!1;if(r[c+1]==="-"&&c+2<r.length){let m=r[c+2],s=d.charCodeAt(0),g=m.charCodeAt(0);if(s>g)return!1;
for(let T=s;T<=g;T++)if(!u.has(String.fromCharCode(T)))return!1;c+=2}}return!0}function ls(f,i){if(!ne.default.isIfStatement(f)||f.elseStatement)return!1;let u=Rt(
f.expression,ne.default.SyntaxKind.BarBarToken);if(!u)return!1;let r=Rt(u.left,ne.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!r||!ne.default.isTypeOfExpression(
Be(r.left))||!sn(Be(r.left).expression,i)||!ri(r.right,"string"))return!1;let c=Be(u.right);if(!ne.default.isPrefixUnaryExpression(c)||c.operator!==ne.default.SyntaxKind.
ExclamationToken)return!1;let d=Be(c.operand);if(!ne.default.isCallExpression(d)||d.arguments.length!==1||!sn(d.arguments[0],i)||d.questionDotToken||!ne.default.
isPropertyAccessExpression(d.expression)||d.expression.name.text!=="test")return!1;let m=Be(d.expression.expression);if(!ne.default.isRegularExpressionLiteral(m)||
!us(m))return!1;let s=ne.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.statements[0]:f.thenStatement;return ne.default.
isThrowStatement(s)}function cs(f,i){if(!ne.default.isBlock(f))return!1;let u=f.statements;if(u.length!==3&&u.length!==4)return!1;let r=u[0];if(!ne.default.isVariableStatement(
r)||!(r.declarationList.flags&ne.default.NodeFlags.Const)||r.declarationList.declarations.length!==1)return!1;let c=r.declarationList.declarations[0];if(!ne.default.
isIdentifier(c.name)||!c.initializer||!i.isTrustedInputRead(Be(c.initializer)))return!1;let d=c.name.text,m=1;if(u.length===4&&!rs(u[m++],d)||!ls(u[m++],d))return!1;
let s=u[m];return ne.default.isReturnStatement(s)&&!!s.expression&&sn(s.expression,d)}function wo(f,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)
return!1;let u=as(f);if(!u||!ne.default.isConditionalExpression(u)||!xo(u.whenFalse))return!1;let r=ai(u.condition),c=Rt(u.whenTrue,ne.default.SyntaxKind.PlusToken);
if(!r||!c||!ss(r,c.right)||!ne.default.isStringLiteralLike(Be(c.left)))return!1;let d=Be(c.left).text;if(!i.utilities.disjointClassPrefix(d))return!1;let m=i.resolveComputed(
r);return!!m&&cs(m,i)}var Mt=Me(require("node:path"),1),Eo=Me(Tn(),1),To=Me(si(),1);function ko(f,i,u,r,c,d){let m=new Set(f.entries);if(![...m].some(q=>i.has(q)))return;let s=new Set,g=new Map,T=new Set,b=new Set,v=new Set(c),L=d&&r!=="unknown"&&
f.entries.every(q=>i.has(q));function O(q,Z,se){try{let X=se?To.default.parse(q):Eo.default.parse(q);/\$|#\{|\\/.test(q)&&(L=!1),X.walkAtRules(re=>{if(re.name.toLowerCase()===
"property"&&v.add(re.params.trim()),m.has(Z)&&se&&re.parent===X&&re.name==="use"){let oe=/^(['"])(\.\/[\w/-]+)\1$/.exec(re.params);if(oe){let ae=Mt.default.posix.
join(Mt.default.posix.dirname(Z),oe[2]),de=Mt.default.posix.join(Mt.default.posix.dirname(ae),"_"+Mt.default.posix.basename(ae)+".scss");i.has(de)&&!i.has(ae+".\
scss")&&s.add(de)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(re.name)&&(L=!1)}),X.walkDecls(re=>{let oe=re.prop;if(!oe.startsWith(
"--"))return;let ae=re.parent;if(!m.has(Z)||ae?.type!=="rule"||ae.parent!==X||ae.selector!==":root"){b.add(oe);return}g.has(oe)&&T.add(oe);let de=re.source.start;
g.set(oe,{value:re.value.trim(),root:{name:oe,file:Z,line:de.line,column:de.column}})})}catch{L=!1}}for(let[q,Z]of i)O(Z,q,q.endsWith(".scss"));for(let q of u)O(
q,"",!0);let J=q=>{let Z=g.get(q),se=Z?.value;return!Z||!se||T.has(q)||v.has(q)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(se)||/\$|#\{|\\/.test(se)?
{complete:!1,candidates:[]}:{complete:L&&!b.has(q)&&r!=="unknown"&&!r.has(q),candidates:[{value:se,resolve:J,root:Z.root}]}};return{lookup:q=>b.has(q)||r!=="unk\
nown"&&r.has(q)?{complete:!1,candidates:[]}:J(q),partials:s}}var jo=require("./report.cjs");var Ft=Me(require("node:path"),1),he=Me(on(),1);var ds=["circle-check","circle-alert","info","search","x","chevron-right","chevron-down","copy","calendar","menu","plus","loader-circle"],Co=[...ds,"folder"],Ao="\
icons/lucide.ts";var Cn={basic:["action-control","core","forms","layout","disclosure","step-navigation","page-frame","navigation","feedback","data-table","selection","display","\
file-upload","dialog","dialog-variants","action-tools","navigation-menus","containers","overlays","notices","content","form-controls","date-controls","form-work\
flow","filters","collections","sortable-list","motion","trees","advanced-table","media","boards","file-browser","messaging","feature-models"],specialist:["map",
"chart","gantt","pdf-viewer","spreadsheet","diagram","scheduler","agenda","code-editor","rich-text-editor","markdown-editor","diff-viewer","json-viewer","qr-cod\
e","barcode"],named:{dialog:["Dialog","DialogTemplate","DialogCloseRequest","DialogCloseReason","DialogResult","DialogContext"]}};var Lo=Cn.named;function Po(f){return["icons.ts","icons/defaults.ts",...Co.map(i=>`icons/${i}.ts`),...Cn.basic.map(i=>i+".ts"),...f.icons?.lucide_interop?[Ao]:[],
...Cn.specialist.map(i=>i+".ts"),"index.ts"]}function Do(f){let{angularOutput:i,config:u,compilerHost:r,compilerOptions:c,resolutionCache:d,checker:m,fileKey:s,within:g,projectPath:T,resolveModule:b,warn:v}=f,
L=Po(u).map(oe=>Ft.default.join(i,oe)),O=new Set(L.map(s)),J=s(Ft.default.join(i,"index.ts")),z=new Map(Object.entries(Lo).map(([oe,ae])=>[s(Ft.default.join(i,oe+
".ts")),new Set(ae)]));function q(oe,ae){return Z(oe.text,ae,oe)}function Z(oe,ae,de){return b(oe,ae,de)?.resolvedFileName}let se;function X(){if(se)return se;se=
new Map;let oe=new Map;function ae(ue){let _=s(ue),ee=oe.get(_);if(ee)return ee;let me=[];if(oe.set(_,me),!r.fileExists(ue))return me;let ye=r.readFile(ue);if(ye===
void 0)return me;let pe=he.default.createSourceFile(ue,ye,{languageVersion:he.default.ScriptTarget.Latest,impliedNodeFormat:he.default.getImpliedNodeFormatForFile(
ue,d.getPackageJsonInfoCache(),r,c)},!0);for(let Fe of pe.statements){if(!he.default.isExportDeclaration(Fe)||!Fe.moduleSpecifier||!he.default.isStringLiteralLike(
Fe.moduleSpecifier)||Fe.exportClause&&!he.default.isNamedExports(Fe.exportClause))continue;let Te=q(Fe.moduleSpecifier,pe);!Te||!g(i,Te)||me.push({target:Te,names:Fe.
exportClause&&new Map(Fe.exportClause.elements.map(Se=>[Se.name.text,(Se.propertyName??Se.name).text]))})}return me}for(let ue of L){let me=function(ye,pe,Fe){let Te=s(
ye),Se=_.get(Te);Se||(Se=new Map,_.set(Te,Se)),(pe===Fe||!Se.has(pe))&&Se.set(pe,Fe)};var de=me;let _=new Map,ee=z.get(s(ue));for(let{target:ye,names:pe}of ae(ue))
if(pe){for(let[Fe,Te]of pe)if(!(ee&&!ee.has(Fe))){me(ye,Te,Fe);for(let Se of ae(ye)){let st=Se.names?Se.names.get(Te):Te;st&&me(Se.target,st,Fe)}}}se.set(ue,_)}
return se}function re(oe,ae,de){let ue=m.getSymbolAtLocation(oe),_=[];if(ue&&ue.flags&he.default.SymbolFlags.Module)for(let ee of m.getExportsOfModule(ue)){if(!ae.
includes(ee.name))continue;let me=ee.flags&he.default.SymbolFlags.Alias?m.getAliasedSymbol(ee):ee,ye=me.declarations?.[0]?.getSourceFile().fileName;ye&&g(i,ye)&&
s(ye)!==de&&_.push({imported:ee.name,original:me.name,key:s(ye)})}return _}return function(ae){function de(_,ee=[],me=!1){let ye=b(_.text,ae,_);me||f.reviewValueImport(
ae,_,ye);let pe=ye?.resolvedFileName;if(!pe||!g(i,pe))return;let Fe=s(pe);if(O.has(Fe)){let Se=z.get(Fe);if(!Se||ee.length&&ee.every(st=>Se.has(st)))return;v(ae,
_,`Only named public exports are supported from ${T(pe)}.`,`Use named imports or re-exports of: ${[...Se].join(", ")}.`);return}let Te="Use a public API where a\
vailable, or request a public export for this dependency.";if(ee.length){let Se=new Map,st=re(_,ee,Fe),wt;for(let[ke,Ue]of X()){let je=s(ke),Ke=z.get(je),Ce=new Map(
Ue.get(Fe));for(let{imported:we,original:R,key:j}of st){let ft=j===je?R:Ue.get(j)?.get(R);ft&&(!Ke||Ke.has(ft))&&!Ce.has(we)&&Ce.set(we,ft)}if(!ee.some(we=>Ce.has(
we)))continue;let Xe=Ft.default.relative(Ft.default.dirname(ae.fileName),ke).split(Ft.default.sep).join("/").replace(/\.ts$/,""),Et=Xe.startsWith("../")?Xe:"./"+
Xe,Ut=(_.text.endsWith(".js")?[Et+".js",Et]:[Et,Et+".js"]).find(we=>{let R=Z(we,ae,_);return R!==void 0&&s(R)===je});Ut&&(je!==J?Se.set(Ut,Ce):ee.every(we=>Ce.has(
we))&&(wt=Ut))}let be=[...Se].find(([,ke])=>ee.every(Ue=>ke.has(Ue))),De=ee.map(ke=>[...Se].find(([,Ue])=>Ue.has(ke)));if(be){let[ke,Ue]=be,je=ee.map(Ke=>Ue.get(
Ke)===Ke?Ke:`${Ue.get(Ke)} as ${Ke}`);Te=ee.every(Ke=>Ue.get(Ke)===Ke)?`Import the same names from '${ke}' instead.`:`Use the public exports { ${je.join(", ")} \
} from '${ke}'. Keep your local aliases.`}else De.every(ke=>ke!==void 0)?Te="Split the import by feature: "+De.map(([ke,Ue],je)=>`${Ue.get(ee[je])} from '${ke}'`).
join(", ")+".":wt&&(Te=`Use '${wt}' only if the app resolves all specialist dependencies. Otherwise request a feature entry.`)}v(ae,_,`Import resolves to intern\
al generated file ${T(pe)}.`,Te)}function ue(_){if(he.default.isImportDeclaration(_)&&he.default.isStringLiteralLike(_.moduleSpecifier)){let ee=_.importClause?.
namedBindings,me=ee&&he.default.isNamedImports(ee)&&!_.importClause?.name?ee.elements:void 0,ye=_.importClause?.isTypeOnly||!!me?.length&&me.every(pe=>pe.isTypeOnly);
de(_.moduleSpecifier,me?.map(pe=>(pe.propertyName??pe.name).text),ye)}if(he.default.isExportDeclaration(_)&&_.moduleSpecifier&&he.default.isStringLiteralLike(_.
moduleSpecifier)){let ee=_.exportClause,me=ee&&he.default.isNamedExports(ee)?ee.elements:void 0,ye=_.isTypeOnly||!!me?.length&&me.every(pe=>pe.isTypeOnly);de(_.
moduleSpecifier,me?.map(pe=>(pe.propertyName??pe.name).text),ye)}if(he.default.isImportTypeNode(_)&&he.default.isLiteralTypeNode(_.argument)&&he.default.isStringLiteralLike(
_.argument.literal)){let ee=_.qualifier;for(;ee&&he.default.isQualifiedName(ee);)ee=ee.left;de(_.argument.literal,ee?[ee.text]:[],!0)}he.default.isCallExpression(
_)&&_.expression.kind===he.default.SyntaxKind.ImportKeyword&&_.arguments[0]&&he.default.isStringLiteralLike(_.arguments[0])&&de(_.arguments[0]),he.default.isImportEqualsDeclaration(
_)&&he.default.isExternalModuleReference(_.moduleReference)&&_.moduleReference.expression&&he.default.isStringLiteralLike(_.moduleReference.expression)&&de(_.moduleReference.
expression,[],_.isTypeOnly),he.default.forEachChild(_,ue)}ue(ae)}}var ie=Me(on(),1);function No(f,i,u){if(!u||!ie.default.isForStatement(f)||i.statements.at(-2)!==f||!ie.default.isThrowStatement(i.statements.at(-1)))return;let r=X=>{
for(;ie.default.isParenthesizedExpression(X)||ie.default.isAsExpression(X)||ie.default.isTypeAssertionExpression(X)||ie.default.isNonNullExpression(X)||ie.default.
isSatisfiesExpression(X);)X=X.expression;return X},c=(X,re)=>u.getSymbolAtLocation(X)===u.getSymbolAtLocation(re)&&!!u.getSymbolAtLocation(X),d=f.initializer,m=f.
condition,s=f.incrementor;if(!d||!ie.default.isVariableDeclarationList(d)||!(d.flags&ie.default.NodeFlags.Let)||d.declarations.length!==1)return;let g=d.declarations[0];
if(!ie.default.isIdentifier(g.name)||!g.initializer||!ie.default.isNumericLiteral(g.initializer)||Number(g.initializer.text)!==0||!m||!ie.default.isBinaryExpression(
m)||m.operatorToken.kind!==ie.default.SyntaxKind.LessThanToken||!ie.default.isIdentifier(m.left)||!c(m.left,g.name))return;let T=r(m.right);if(!ie.default.isPropertyAccessExpression(
T)||T.name.text!=="length"||!ie.default.isIdentifier(T.expression)||!s||!(ie.default.isPostfixUnaryExpression(s)||ie.default.isPrefixUnaryExpression(s))||s.operator!==
ie.default.SyntaxKind.PlusPlusToken||!ie.default.isIdentifier(s.operand)||!c(s.operand,g.name)||!ie.default.isBlock(f.statement)||f.statement.statements.length!==
2)return;let[b,v]=f.statement.statements;if(!b||!ie.default.isVariableStatement(b)||!(b.declarationList.flags&ie.default.NodeFlags.Const)||b.declarationList.declarations.
length!==1)return;let L=b.declarationList.declarations[0];if(!ie.default.isIdentifier(L.name)||!L.initializer)return;let O=r(L.initializer);if(!ie.default.isElementAccessExpression(
O)||!ie.default.isIdentifier(O.expression)||!c(O.expression,T.expression)||!ie.default.isIdentifier(O.argumentExpression)||!c(O.argumentExpression,g.name)||!v||
!ie.default.isIfStatement(v)||v.elseStatement)return;let J=r(v.expression);if(!ie.default.isBinaryExpression(J)||J.operatorToken.kind!==ie.default.SyntaxKind.EqualsEqualsEqualsToken||
!ie.default.isIdentifier(J.left)||!ie.default.isIdentifier(J.right))return;let z=c(J.left,L.name)?J.right:c(J.right,L.name)?J.left:void 0;if(!z||c(z,L.name)||c(
z,g.name))return;let q=u.getSymbolAtLocation(z)?.valueDeclaration;if(!q||!(ie.default.isParameter(q)||ie.default.isVariableDeclaration(q)))return;let Z=v.thenStatement;
if(ie.default.isBlock(Z)){if(Z.statements.length!==1)return;Z=Z.statements[0]}if(!ie.default.isReturnStatement(Z)||!Z.expression)return;let se=r(Z.expression);if(!(!ie.default.
isIdentifier(se)||!c(se,L.name)))return{collection:T.expression,input:z}}var Le=require("./application.cjs");var Io={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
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
eAreNoAvailableSteps":{},"uiFoundation.yearPicker.formattedYear":{year:["number"]}};var Dn=require("./i18n.cjs");function ms(f){function i(r,c,d){return r instanceof te.TmplAstElement&&r.name===c&&!r.inputs.length&&!r.outputs.length&&!r.references.
length&&r.attributes.length===Object.keys(d).length&&Object.entries(d).every(([m,s])=>r.attributes.some(g=>g.name===m&&g.value===s))}if(!i(f,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||f.children.length!==
1)return!1;let u=f.children[0];return i(u,":svg:path",{d:"m6 9 6 6 6-6"})&&!u.children.length}var Ot=new Set(["node_modules",".git",".agents","dist","build","co\
verage","artifacts"]),gs=new Set([".ts",".html",".css",".scss"]),Ee=Symbol("unknown"),Q=(f,i)=>i===f||!U.default.relative(f,i).startsWith(".."+U.default.sep)&&U.default.
relative(f,i)!==".."&&!U.default.isAbsolute(U.default.relative(f,i)),jt=(f,i)=>U.default.relative(f,i).split(U.default.sep).join("/");function Ye(f,i,u,r,c,d){let m=f.
text.slice(0,Math.max(0,f.offset)),s=m.split(`
`).length,g=m.length-m.lastIndexOf(`
`);return{file:f.file,line:s,column:g,rule:i,severity:u,message:r,suggestion:c,source:d??f.text.slice(f.offset).split(`
`)[0]??""}}var xt=new WeakSet,Bo=new WeakMap,li=new WeakMap;function Wo(f){if(!f.dynamic&&f.values.length===1)return f.values[0];let i=f.dynamic?[...f.values,Ee]:
f.values;return i.length?(xt.add(i),Bo.set(i,f),i):Ee}function Bt(f){return f===Ee?{values:[],dynamic:!0}:Array.isArray(f)&&xt.has(f)?Bo.get(f)??{values:Pe(f).filter(
i=>i!==Ee),dynamic:f.includes(Ee)}:{values:[f],dynamic:!1}}function it(f){return f===Ee?!0:Array.isArray(f)&&xt.has(f)?f.some(it):!!f}var He=f=>({values:f.flatMap(
i=>i.values),dynamic:f.some(i=>i.dynamic),fragments:f.some(i=>i.fragments),completeValues:f.flatMap(Je)});function Pe(f){return f.flatMap(i=>Array.isArray(i)&&xt.
has(i)?Pe(i):[i])}function Je(f){return Pe(f.fragments?f.completeValues??[]:f.values)}function An(f,i,u){let r=Pe(f.values).filter(g=>g!==Ee),c=g=>u==="&&"?!!g:
u==="||"?!g:g==null,d=r.filter(g=>!c(g)),m=f.dynamic||r.some(c),s=He([{...f,values:d,completeValues:Je(f).filter(g=>!c(g))},...m?[i()]:[]]);return{...s,dynamic:f.
dynamic||s.dynamic}}function ci(f,i,u){let r=Pe(f.values).filter(d=>d!==Ee);return He([...f.dynamic||r.some(d=>!!d)?[i()]:[],...f.dynamic||r.some(d=>!d)?[u()]:[]])}
function ot(f){return f==null||["string","number","boolean"].includes(typeof f)}function di(f,i){let u=[],r=!1;for(let m of Pe(f.values))for(let s of Pe(i.values)){
if(!ot(m)||!ot(s)){r=!0;continue}let g=typeof m=="string"||typeof s=="string"?String(m)+String(s):Number(m)+Number(s);typeof g=="number"&&!Number.isFinite(g)?r=
!0:u.push(g)}let c=f.dynamic||i.dynamic||r||!u.length||u.length>128,d=[];for(let m of Je(f))for(let s of Je(i))if(ot(m)&&ot(s)){let g=typeof m=="string"||typeof s==
"string"?String(m)+String(s):Number(m)+Number(s);(typeof g!="number"||Number.isFinite(g))&&d.push(g)}return c&&u.push(...f.values,...i.values),{values:u.slice(0,
128),dynamic:c,fragments:c,completeValues:d.slice(0,128)}}function Vo(f){return e.default.isBinaryExpression(f)&&f.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&
f.operatorToken.kind<=e.default.SyntaxKind.LastAssignment}function hs(f){return(e.default.isPrefixUnaryExpression(f)||e.default.isPostfixUnaryExpression(f))&&(f.
operator===e.default.SyntaxKind.PlusPlusToken||f.operator===e.default.SyntaxKind.MinusMinusToken)}function ce(f){if(f&&(e.default.isIdentifier(f)||e.default.isStringLiteralLike(
f)||e.default.isNumericLiteral(f)))return f.text}function Ge(f,i,u=new Set){if(u.has(f))return;if(u=new Set(u).add(f),e.default.isStringLiteralLike(f)||e.default.
isNumericLiteral(f))return f.text;if(e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f)||e.default.isNonNullExpression(f)||e.default.isSatisfiesExpression(
f))return Ge(f.expression,i,u);if(e.default.isBinaryExpression(f)&&f.operatorToken.kind===e.default.SyntaxKind.PlusToken){let d=Ge(f.left,i,u),m=Ge(f.right,i,u);
return d!==void 0&&m!==void 0?d+m:void 0}let r=i?.getSymbolAtLocation(f);r&&r.flags&e.default.SymbolFlags.Alias&&(r=i?.getAliasedSymbol(r));let c=r?.valueDeclaration;
return c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer?Ge(c.initializer,
i,u):void 0}function fe(f,i){if(e.default.isPropertyAccessExpression(f))return{receiver:f.expression,name:f.name.text};if(e.default.isElementAccessExpression(f))
return{receiver:f.expression,name:f.argumentExpression?Ge(f.argumentExpression,i):void 0}}function St(f){return e.default.canHaveDecorators(f)?e.default.getDecorators(
f)??[]:[]}function Uo(f,i){for(let u of i.statements){if(!e.default.isImportDeclaration(u)||!e.default.isStringLiteral(u.moduleSpecifier))continue;let r=u.importClause?.
namedBindings;if(r&&e.default.isNamedImports(r)&&e.default.isIdentifier(f)){let c=r.elements.find(d=>d.name.text===f.text);if(c)return{module:u.moduleSpecifier.
text,export:c.propertyName?.text??c.name.text}}if(r&&e.default.isNamespaceImport(r)&&e.default.isPropertyAccessExpression(f)&&e.default.isIdentifier(f.expression)&&
r.name.text===f.expression.text)return{module:u.moduleSpecifier.text,export:f.name.text}}}function We(f,i,u){let r=Uo(f,i),c=r?.module==="@angular/core"?r.export:
void 0;if(c&&u){let d=e.default.isPropertyAccessExpression(f)?f.expression:f;u.getSymbolAtLocation(d)?.declarations?.some(s=>e.default.isImportSpecifier(s)||e.default.
isNamespaceImport(s)||e.default.isImportClause(s))||(c=void 0)}if(!c&&u){let d=u.getSymbolAtLocation(e.default.isPropertyAccessExpression(f)?f.name:f),m=new Set;
for(;d&&!m.has(d)&&m.size<32;){if(m.add(d),d.declarations?.some(s=>s.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){c=
d.name;break}for(let s of d.declarations??[]){let g=e.default.isImportSpecifier(s)?s.parent.parent.parent:e.default.isExportSpecifier(s)?s.parent.parent:void 0;
g&&(e.default.isImportDeclaration(g)||e.default.isExportDeclaration(g))&&g.moduleSpecifier&&e.default.isStringLiteral(g.moduleSpecifier)&&g.moduleSpecifier.text===
"@angular/core"&&(e.default.isImportSpecifier(s)||e.default.isExportSpecifier(s))&&(c=s.propertyName?.text??s.name.text)}if(c||!(d.flags&e.default.SymbolFlags.Alias))
break;d=u.getImmediateAliasedSymbol(d)}}return c}function Ko(f,i,u){let r=We(f,i,u);if(r==="Component")return"component";if(r==="Directive")return"directive"}var Ro=new WeakMap,
Mo=new Map([[te.ASTWithSource,"ASTWithSource"],[te.LiteralPrimitive,"LiteralPrimitive"],[te.LiteralArray,"LiteralArray"],[te.LiteralMap,"LiteralMap"],[te.Conditional,
"Conditional"],[te.Binary,"Binary"],[te.PropertyRead,"PropertyRead"],[te.Call,"Call"],[te.Interpolation,"Interpolation"],[te.PrefixNot,"PrefixNot"]]);function Wt(f){
let i=Ro.get(f);if(i)return i;i=[];function u(r){e.default.isClassDeclaration(r)&&i.push(r),e.default.forEachChild(r,u)}return u(f),Ro.set(f,i),i}function lt(f,i){
for(let u of St(f)){if(!e.default.isCallExpression(u.expression))continue;let r=Ko(u.expression.expression,f.getSourceFile(),i);if(r&&u.expression.arguments[0])
return{kind:r,expression:u.expression.arguments[0]}}}var Pn=class f{constructor(i,u=[],r=new Map,c=new Map,d=[],m=new Map){this.checker=i;this.libraries=u;this.
bindings=r;this.ranges=c;this.sources=d;this.builtinIntegrity=m}checker;libraries;bindings;ranges;sources;builtinIntegrity;referenceCache=new WeakMap;referenceState={
indexed:new Set,bySymbol:new Map};computedOwnerEscapeCache=new WeakMap;ownerExposure={indexed:!1,owners:new Set};methodReplacementState={indexed:!1,writes:[],byMethod:new WeakMap};symbol(i){
return e.default.isIdentifier(i)&&e.default.isShorthandPropertyAssignment(i.parent)&&i.parent.name===i?this.checker?.getShorthandAssignmentValueSymbol(i.parent):
this.checker?.getSymbolAtLocation(e.default.isPropertyAccessExpression(i)?i.name:i)}computedValue(i,u=new Set){if(!i||!e.default.isCallExpression(i)||We(i.expression,
i.getSourceFile(),this.checker)!=="computed")return{values:[],dynamic:!0};let r=i.arguments[0];return!r||!e.default.isArrowFunction(r)||r.parameters.length?{values:[],
dynamic:!0}:e.default.isBlock(r.body)?this.blockValue(r.body,u):this.evaluate(r.body,u)}fork(){let i=new f(this.checker,this.libraries,new Map(this.bindings),new Map(
[...this.ranges].map(([u,r])=>[u,{...r}])),this.sources,this.builtinIntegrity);return i.referenceCache=this.referenceCache,i.referenceState=this.referenceState,
i.computedOwnerEscapeCache=this.computedOwnerEscapeCache,i.ownerExposure=this.ownerExposure,i.methodReplacementState=this.methodReplacementState,i}unwrapped(i){
for(;e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(i)||e.default.isSatisfiesExpression(
i);)i=i.expression;return i}standard(i,u){let r=this.symbol(i);return r?.name===u&&!!r.declarations?.some(c=>this.libraries.some(d=>Q(d,c.getSourceFile().fileName)))}ownInstanceFieldWrite(i){
if(!e.default.isPropertyAccessExpression(i)||i.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;let u=i;for(;u.parent&&!e.default.isClassDeclaration(
u.parent);)if(u=u.parent,e.default.isFunctionExpression(u)||e.default.isFunctionDeclaration(u))return!1;let r=u.parent;return!!r&&e.default.isClassDeclaration(r)&&
!r.heritageClauses?.length&&r.members.some(c=>e.default.isPropertyDeclaration(c)&&ce(c.name)===i.name.text)}unknownIntrinsicMember(i,u){if(!e.default.isElementAccessExpression(
i)||Ge(i.argumentExpression,this.checker)!==void 0)return!1;let r=this.unwrapped(i.expression),c=8;for(;e.default.isIdentifier(r)&&c-- >0;){let g=this.symbol(r)?.
valueDeclaration;if(!g||!e.default.isVariableDeclaration(g)||!g.initializer)break;r=this.unwrapped(g.initializer)}let d=this.checker?.getTypeAtLocation(r);if(u===
"Array"?e.default.isArrayLiteralExpression(r)||!!d&&!!this.checker?.isArrayType(d):e.default.isRegularExpressionLiteral(r)||d?.getSymbol()?.name==="RegExp")return!0;
let s=i;for(;(e.default.isParenthesizedExpression(s.parent)||e.default.isAsExpression(s.parent)||e.default.isNonNullExpression(s.parent))&&s.parent.expression===
s;)s=s.parent;return!!d&&!!(d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&e.default.isCallExpression(s.parent)&&s.parent.arguments.includes(s)&&
!!fe(s.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(fe(s.parent.expression,this.checker).name??"")}builtinIntact(i){
let u=this.builtinIntegrity.get(i);if(u!==void 0)return u;let r=!0,c=d=>{if(!r||e.default.isTypeNode(d))return;e.default.isIdentifier(d)&&["Function","eval"].includes(
d.text)&&this.standard(d,d.text)&&(r=!1);let m=fe(d,this.checker);if(m?.name&&["constructor","eval","Function"].includes(m.name)&&(r=!1),e.default.isCallExpression(
d)){let s=fe(d.expression,this.checker);if(s?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(s.name)&&d.arguments[0]){let g=d.arguments[0],
T=8;for(;e.default.isIdentifier(g)&&T-- >0;){let b=this.symbol(g)?.valueDeclaration;if(!b||!e.default.isVariableDeclaration(b)||!b.initializer)break;g=this.unwrapped(
b.initializer)}this.unknownIntrinsicMember(g,i==="Array"?"Array":"RegExp")&&(r=!1)}}if(i==="Array"){let s=fe(d,this.checker),g=s?.name;if(g&&["includes","map","\
filter","some","every","find"].includes(g)&&this.written(this.accessUse(d))&&!this.ownInstanceFieldWrite(d)&&(r=!1),this.unknownIntrinsicMember(d,"Array")&&(r=!1),
g&&["constructor","__proto__","prototype"].includes(g)&&!(g==="prototype"&&s&&this.standard(s.receiver,"Object"))&&(r=!1),s&&this.standard(s.receiver,"Object")&&
(g===void 0||["getPrototypeOf","setPrototypeOf"].includes(g))&&(r=!1),g&&["getPrototypeOf","setPrototypeOf"].includes(g)&&(r=!1),e.default.isIdentifier(d)&&d.text===
"Object"&&this.standard(d,"Object")&&this.accessUse(d)===d&&(r=!1),e.default.isBindingElement(d)){let T=d.propertyName?e.default.isComputedPropertyName(d.propertyName)?
Ge(d.propertyName.expression,this.checker):ce(d.propertyName):ce(d.name);(T===void 0?d.propertyName&&e.default.isComputedPropertyName(d.propertyName):["construc\
tor","prototype","__proto__"].includes(T))&&(r=!1)}if(e.default.isIdentifier(d)&&d.text==="Reflect"&&this.standard(d,"Reflect")&&(r=!1),e.default.isCallExpression(
d)){let T=fe(d.expression,this.checker);if(T?.name==="defineProperty"&&this.standard(T.receiver,"Object")&&d.arguments[1]){let b=Ge(d.arguments[1],this.checker);
(b===void 0||["includes","map","filter","some","every","find"].includes(b))&&(r=!1)}}}if(e.default.isIdentifier(d)&&d.text===i&&this.standard(d,i)){let s=this.accessUse(
d),g=!!this.checker&&!!(this.checker.getTypeAtLocation(s).flags&(e.default.TypeFlags.NumberLike|e.default.TypeFlags.StringLike|e.default.TypeFlags.BooleanLike)),
T=e.default.isCallExpression(s.parent)&&s.parent.expression===s||e.default.isNewExpression(s.parent)&&s.parent.expression===s,b=e.default.isPropertyAccessExpression(
s)&&s.expression===d&&!!this.checker?.getTypeAtLocation(s).getCallSignatures().length,v=s.parent,L=i==="Number"&&s===d&&e.default.isCallExpression(v)&&v.arguments.
includes(s)&&e.default.isPropertyAccessExpression(v.expression)&&["map","filter","some","every","find"].includes(v.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(v.expression.expression))&&!!this.symbol(v.expression)?.declarations?.some(O=>this.libraries.some(J=>Q(J,O.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(s)||!g&&!T&&!b&&!L)&&(r=!1)}e.default.forEachChild(d,c)};for(let d of this.sources)c(d);return this.builtinIntegrity.
set(i,r),r}nativeIntact(i){return this.builtinIntact(i)}hasOwnCall(i){return e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(i.expression)&&
i.expression.name.text==="hasOwn"&&this.standard(i.expression.expression,"Object")&&this.builtinIntact("Object")&&i.arguments.length===2}refine(i,u,r){if(i=this.
unwrapped(i),e.default.isPrefixUnaryExpression(i)&&i.operator===e.default.SyntaxKind.ExclamationToken){this.refine(i.operand,!u,r);return}if(e.default.isBinaryExpression(
i)&&(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken&&!u||i.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken&&u)){this.refine(i.left,u,
r),this.refine(i.right,u,r);return}if(e.default.isBinaryExpression(i)&&e.default.isTypeOfExpression(this.unwrapped(i.left))&&e.default.isStringLiteralLike(i.right)&&
i.right.text==="string"&&([e.default.SyntaxKind.EqualsEqualsEqualsToken,e.default.SyntaxKind.EqualsEqualsToken].includes(i.operatorToken.kind)&&u||[e.default.SyntaxKind.
ExclamationEqualsEqualsToken,e.default.SyntaxKind.ExclamationEqualsToken].includes(i.operatorToken.kind)&&!u)){let b=this.unwrapped(this.unwrapped(i.left).expression),
v=e.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;v&&(e.default.isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(v).some(
L=>this.written(this.accessUse(L)))&&this.ranges.set(v,{...this.ranges.get(v),string:!0})}let c,d,m,s=!1;if(u&&e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.name.text==="isSafeInteger"&&this.standard(i.expression.expression,"Number")&&this.builtinIntact("Number")&&i.arguments.length===1&&
(c=i.arguments[0],s=!0),e.default.isBinaryExpression(i)){let b=i.operatorToken.kind,v=this.evaluate(i.right,r);if(!v.dynamic&&v.values.length===1&&typeof v.values[0]==
"number"){let L=v.values[0];c=i.left,u||(b={[e.default.SyntaxKind.LessThanToken]:e.default.SyntaxKind.GreaterThanEqualsToken,[e.default.SyntaxKind.LessThanEqualsToken]:e.default.
SyntaxKind.GreaterThanToken,[e.default.SyntaxKind.GreaterThanToken]:e.default.SyntaxKind.LessThanEqualsToken,[e.default.SyntaxKind.GreaterThanEqualsToken]:e.default.
SyntaxKind.LessThanToken}[b]??e.default.SyntaxKind.Unknown),b===e.default.SyntaxKind.LessThanToken?m=Math.ceil(L)-1:b===e.default.SyntaxKind.LessThanEqualsToken?
m=Math.floor(L):b===e.default.SyntaxKind.GreaterThanToken?d=Math.floor(L)+1:b===e.default.SyntaxKind.GreaterThanEqualsToken?d=Math.ceil(L):c=void 0}}if(c){let b=this.
unwrapped(c),v=e.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;if(v&&(e.default.isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(
v).some(L=>this.written(this.accessUse(L)))){let L={...this.ranges.get(v)};if(s&&(L.integer=!0),d!==void 0&&(L.min=Math.max(L.min??-1/0,d)),m!==void 0&&(L.max=Math.
min(L.max??1/0,m)),this.ranges.set(v,L),L.integer&&Number.isSafeInteger(L.min)&&Number.isSafeInteger(L.max)&&L.max-L.min<128){let O=Array.from({length:Math.max(
0,L.max-L.min+1)},(z,q)=>L.min+q),J=this.bindings.get(v);this.bindings.set(v,{values:J&&!J.dynamic?J.values.filter(z=>O.includes(z)):O,dynamic:!1})}}}if(!u||!e.default.
isCallExpression(i))return;let g,T;if(e.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Array")&&i.arguments.
length===1){let b=this.evaluate(i.expression.expression,r);!b.dynamic&&b.values.every(v=>Array.isArray(v)&&!xt.has(v)&&v.every(L=>typeof L=="string"||typeof L==
"number"))&&(g=i.arguments[0],T={values:b.values.flatMap(v=>v),dynamic:!1})}else if(this.hasOwnCall(i)){let b=this.evaluate(i.arguments[0],r),v=this.unwrapped(i.
arguments[1]),L=e.default.isIdentifier(v)?this.symbol(v)?.valueDeclaration:void 0,O=this.evaluate(v,r);(L&&this.ranges.get(L)?.string||!O.dynamic&&O.values.length>
0&&O.values.every(z=>typeof z=="string"))&&!b.dynamic&&b.values.every(z=>!!z&&typeof z=="object"&&!Array.isArray(z))&&(g=i.arguments[1],T={values:b.values.flatMap(
z=>Object.keys(z)),dynamic:!1})}if(g&&T){g=this.unwrapped(g);let b=e.default.isIdentifier(g)?this.symbol(g)?.valueDeclaration:void 0;if(b&&(e.default.isParameter(
b)||e.default.isVariableDeclaration(b))&&!this.references(b).some(v=>this.written(this.accessUse(v)))){let v=this.bindings.get(b);this.bindings.set(b,v&&!v.dynamic?
{values:v.values.filter(L=>T.values.includes(L)),dynamic:!1}:T)}}}blockValue(i,u){let r=[],c=256,d=(s,g)=>{let T=g;for(let b of s){let v=[];for(let L of T){if(--c<
0){r.push({values:[],dynamic:!0});continue}let O=L.evaluator,J=No(b,i,this.checker);if(J){let z=O.evaluate(J.collection,u),q=z.values.filter(oe=>Array.isArray(oe)&&
!xt.has(oe)),Z=q.flat().filter(ot),se=!z.dynamic&&q.length===z.values.length&&q.length>0&&q.every(oe=>oe.length<=32&&oe.every(ot)),X=O.evaluate(J.input,u),re=X.
dynamic?Z:Z.filter(oe=>Pe(X.values).some(ae=>oe===ae));r.push({values:re,dynamic:!se||L.uncertain}),v.push({...L,uncertain:L.uncertain||!se});continue}if(e.default.
isReturnStatement(b)){let z=b.expression?O.evaluate(b.expression,u):{values:[void 0],dynamic:!1};r.push({...z,dynamic:z.dynamic||L.uncertain})}else if(!e.default.
isThrowStatement(b))if(e.default.isBlock(b))v.push(...d(b.statements,[L]));else if(e.default.isIfStatement(b)){let z=O.evaluate(b.expression,u),q=Pe(z.values).filter(
Z=>Z!==Ee);for(let Z of[!0,!1]){if(!z.dynamic&&!q.some(re=>!!re===Z))continue;let se={evaluator:O.fork(),uncertain:L.uncertain};se.evaluator.refine(b.expression,
Z,u);let X=Z?b.thenStatement:b.elseStatement;v.push(...X?d(e.default.isBlock(X)?X.statements:[X],[se]):[se])}}else if(e.default.isVariableStatement(b)&&b.declarationList.
flags&e.default.NodeFlags.Const&&b.declarationList.declarations.every(z=>e.default.isIdentifier(z.name))){for(let z of b.declarationList.declarations)O.bindings.
set(z,O.declarationValue(z,u));v.push(L)}else{let z=q=>{e.default.isFunctionLike(q)||e.default.isClassDeclaration(q)||e.default.isClassExpression(q)||(e.default.
isReturnStatement(q)&&q.expression&&r.push({...O.evaluate(q.expression,u),dynamic:!0}),e.default.forEachChild(q,z))};z(b);for(let[q,Z]of O.bindings)O.bindings.set(
q,{...Z,dynamic:!0});v.push({evaluator:O,uncertain:!0})}}T=v}return T},m=d(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return m.length&&r.push({values:[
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
let c=ce(u.name),d=this.checker.getTypeAtLocation(i);return!c||d.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)||d.getConstructSignatures().length?
!1:this.checker.getPropertyOfType(d,c)?.valueDeclaration===u}methodReplacementCallable(i,u=new Set){if(i=this.unwrapped(i),u.has(i)||u.size>8)return;if(u=new Set(
u).add(i),e.default.isArrowFunction(i)||e.default.isFunctionExpression(i))return i;if(!e.default.isIdentifier(i))return;let r=this.symbol(i);r&&r.flags&e.default.
SymbolFlags.Alias&&(r=this.checker?.getAliasedSymbol(r));let c=r?.valueDeclaration;if(!(!c||c.getSourceFile().isDeclarationFile||this.references(c).some(d=>this.
written(d)))){if(e.default.isFunctionDeclaration(c))return c.body?c:void 0;if(e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(c.parent)&&
c.parent.flags&e.default.NodeFlags.Const&&c.initializer){let d=m=>{for(let s=m.parent;s;s=s.parent){if(e.default.isPropertyDeclaration(s)&&!s.modifiers?.some(g=>g.
kind===e.default.SyntaxKind.StaticKeyword))return s;if(e.default.isFunctionLike(s)){if((e.default.isArrowFunction(s)||e.default.isFunctionExpression(s))&&e.default.
isExternalModule(s.getSourceFile())&&!s.asteriskToken&&!s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)){let g=s;for(;(e.default.isParenthesizedExpression(
g.parent)||e.default.isAsExpression(g.parent)||e.default.isTypeAssertionExpression(g.parent)||e.default.isNonNullExpression(g.parent)||e.default.isSatisfiesExpression(
g.parent))&&g.parent.expression===g;)g=g.parent;let T=e.default.isCallExpression(g.parent)&&g.parent.expression===g,b=!1;if(T&&e.default.isFunctionExpression(s)&&
!s.name){let v=L=>{e.default.isIdentifier(L)&&L.text==="arguments"&&(b=!0),b||e.default.forEachChild(L,v)};v(s)}if(T&&(!e.default.isFunctionExpression(s)||!s.name&&
!b))continue}return s}if(e.default.isSourceFile(s))return s}return m.getSourceFile()};return c.getSourceFile()===i.getSourceFile()&&i.getStart()<c.getEnd()&&d(c)===
d(i)?void 0:this.methodReplacementCallable(c.initializer,u)}}}methodReplacements(i){let u=this.methodReplacementState,r=u.byMethod.get(i);if(r)return r;if(!u.indexed){
u.indexed=!0;let m=s=>{if(!e.default.isTypeNode(s)){if(e.default.isBinaryExpression(s)&&s.operatorToken.kind===e.default.SyntaxKind.EqualsToken){let g=fe(this.unwrapped(
s.left),this.checker);g&&u.writes.push({...g,value:s.right})}if(e.default.isCallExpression(s)&&s.arguments.length===2){let g=fe(this.unwrapped(s.expression),this.
checker),T=this.unwrapped(s.arguments[1]);if(g?.name==="assign"&&this.standard(this.unwrapped(g.receiver),"Object")&&this.builtinIntact("Object")&&e.default.isObjectLiteralExpression(
T)&&T.properties.every(b=>(e.default.isPropertyAssignment(b)||e.default.isShorthandPropertyAssignment(b))&&ce(b.name)!==void 0)){let b=new Map;for(let v of T.properties)
e.default.isPropertyAssignment(v)&&ce(v.name)!=="__proto__"?b.set(ce(v.name),v.initializer):e.default.isShorthandPropertyAssignment(v)&&b.set(v.name.text,v.name);
for(let[v,L]of b)u.writes.push({receiver:s.arguments[0],name:v,value:L})}}e.default.forEachChild(s,m)}};for(let s of this.sources.length?this.sources:[i.getSourceFile()])
m(s)}let c=[],d=ce(i.name);for(let m of u.writes){if(!d||m.name!==d||!this.methodReplacementReceiver(m.receiver,i))continue;let s=this.methodReplacementCallable(
m.value);!s?.body||s.asteriskToken||s.modifiers?.some(g=>g.kind===e.default.SyntaxKind.AsyncKeyword)||s.parameters.some(g=>!e.default.isIdentifier(g.name)||g.dotDotDotToken||
g.initializer)||c.push(s)}return u.byMethod.set(i,c),c}methodValue(i,u,r=new Set){if(!i.body||r.has(i)||r.size>40||!e.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(T=>T.kind===e.default.SyntaxKind.ProtectedKeyword||T.kind===e.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(T=>T.kind===e.default.SyntaxKind.AsyncKeyword||
T.kind===e.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(T=>!e.default.isIdentifier(T.name)||T.dotDotDotToken||T.initializer))return{values:[],
dynamic:!0};let c=this.methodReplacements(i),d=c.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(T=>this.written(this.accessUse(T))),m=this.
fork();for(let[T,b]of this.runtimeParameters(i).entries())m.bindings.set(b,this.argumentValue(b,u[T]??{values:[],dynamic:!0}));let s=new Set(r).add(i),g=He([m.blockValue(
i.body,s),...c.map(T=>{if(!T.body)return{values:[],dynamic:!0};let b=this.fork();for(let[L,O]of this.runtimeParameters(T).entries())b.bindings.set(O,this.argumentValue(
O,u[L]??{values:[],dynamic:!0}));let v=new Set(s).add(T);return e.default.isBlock(T.body)?b.blockValue(T.body,v):b.evaluate(T.body,v)})]);return d?{...g,dynamic:!0,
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
if(St(i).some(s=>We(e.default.isCallExpression(s.expression)?s.expression.expression:s.expression,i.getSourceFile(),this.checker)==="Input"))return!0;if(!e.default.
isClassDeclaration(i.parent))return!1;let u=lt(i.parent,this.checker),r=u&&tt(u.expression,this)?.get("inputs");if(!r)return!1;let c=this.evaluate(r),d=ce(i.name),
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
r.propertyName)?Ge(r.propertyName.expression,this.checker):ce(r.propertyName):ce(r.name);(d===void 0?r.propertyName&&e.default.isComputedPropertyName(r.propertyName):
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
forEachChild(b,g)},T=b=>{if(e.default.isTypeNode(b)){g(b);return}if((e.default.isIdentifier(b)&&!(e.default.isPropertyAccessExpression(b.parent)&&b.parent.name===
b)||e.default.isPropertyAccessExpression(b))&&!e.default.isImportSpecifier(b.parent)&&!e.default.isImportClause(b.parent)&&!e.default.isExportSpecifier(b.parent)&&
!e.default.isExportAssignment(b.parent)){let v=this.symbol(b);v&&v.flags&e.default.SymbolFlags.Alias&&(v=this.checker?.getAliasedSymbol(v));let L=v?.valueDeclaration;
L&&e.default.isClassDeclaration(L)&&b!==L.name&&d(v)}e.default.isNewExpression(b)&&(d(this.symbol(this.unwrapped(b.expression))),s(this.checker?.getTypeAtLocation(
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
i)&&!i.modifiers?.some(L=>L.kind===e.default.SyntaxKind.PrivateKeyword))&&(c=!0);let g=e.default.isShorthandPropertyAssignment(s)||e.default.isPropertyAssignment(
s)?s.parent:void 0,T=g&&e.default.isObjectLiteralExpression(g)&&e.default.isCallExpression(g.parent)&&Ko(g.parent.expression,g.getSourceFile(),this.checker),b=e.default.
isCallExpression(s)&&this.hasOwnCall(s)&&s.arguments[0]===m,v=e.default.isSpreadAssignment(s)&&r.values.every(L=>!!L&&typeof L=="object"&&!Array.isArray(L)&&Object.
values(L).every(O=>O===null||typeof O!="object"));!T&&!v&&!b&&this.objectReferenceUnsafe(m,r)&&(c=!0)}}return{...He([r,...d]),dynamic:c||r.dynamic||d.some(m=>m.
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
i)||e.default.isSatisfiesExpression(i))return d(i.expression);if(e.default.isConditionalExpression(i))return ci(d(i.condition),()=>d(i.whenTrue),()=>d(i.whenFalse));
if(e.default.isPrefixUnaryExpression(i)){let m=d(i.operand);return i.operator===e.default.SyntaxKind.ExclamationToken?{values:Pe(m.values).filter(s=>s!==Ee).map(
s=>!s),dynamic:m.dynamic}:[e.default.SyntaxKind.PlusToken,e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.TildeToken].includes(i.operator)?{values:m.values.
filter(s=>typeof s=="number").map(s=>i.operator===e.default.SyntaxKind.MinusToken?-s:i.operator===e.default.SyntaxKind.TildeToken?~s:s),dynamic:m.dynamic||!m.values.
every(s=>typeof s=="number")}:{values:[],dynamic:!0}}if(e.default.isBinaryExpression(i)){let m=d(i.left);if(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken)
return An(m,()=>d(i.right),"||");if(i.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken)return An(m,()=>d(i.right),"??");if(i.operatorToken.kind===
e.default.SyntaxKind.AmpersandAmpersandToken)return An(m,()=>d(i.right),"&&");let s=d(i.right);if([e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.AsteriskToken,
e.default.SyntaxKind.SlashToken,e.default.SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let g=[],T=!1;for(let b of Pe(m.values))for(let v of Pe(s.values)){
if(!ot(b)||!ot(v)){T=!0;continue}let L=Number(b),O=Number(v),J=i.operatorToken.kind===e.default.SyntaxKind.MinusToken?L-O:i.operatorToken.kind===e.default.SyntaxKind.
AsteriskToken?L*O:i.operatorToken.kind===e.default.SyntaxKind.SlashToken?L/O:L%O;Number.isFinite(J)?g.push(J):T=!0}return{values:g.slice(0,128),dynamic:m.dynamic||
s.dynamic||T||!g.length||g.length>128}}if(i.operatorToken.kind===e.default.SyntaxKind.PlusToken)return di(m,s)}if(e.default.isTemplateExpression(i)){let m={values:[
i.head.text],dynamic:!1};for(let s of i.templateSpans){let g=d(s.expression),T=[],b=!1;for(let L of m.values)for(let O of Pe(g.values))ot(O)?T.push(`${String(L)}${String(
O)}${s.literal.text}`):b=!0;g.dynamic&&T.push(...m.values,s.literal.text);let v=[];for(let L of Je(m))for(let O of Je(g))ot(O)&&v.push(`${String(L)}${String(O)}${s.
literal.text}`);m={values:T.slice(0,128),dynamic:m.dynamic||g.dynamic||b||T.length>128,fragments:m.dynamic||g.dynamic||b,completeValues:v.slice(0,128)}}return m}
if(e.default.isArrayLiteralExpression(i)){let m=i.elements.map(g=>e.default.isSpreadElement(g)?d(g.expression):d(g)),s=m.flatMap(g=>g.values);return li.set(s,He(
m)),{values:[s],dynamic:m.some(g=>g.dynamic),fragments:m.some(g=>g.fragments)}}if(e.default.isObjectLiteralExpression(i)){let m={},s=!1,g=!1;for(let T of i.properties){
if(e.default.isSpreadAssignment(T)){let L=d(T.expression);s||=L.dynamic,g||=!!L.fragments;for(let O of L.values)O&&typeof O=="object"&&!Array.isArray(O)&&Object.
assign(m,O);continue}let b=ce(T.name);if(!b){s=!0;continue}let v=e.default.isPropertyAssignment(T)?d(T.initializer):e.default.isShorthandPropertyAssignment(T)?d(
T.name):{values:[],dynamic:!0};m[b]=Wo(v),s||=v.dynamic,g||=!!v.fragments}return{values:[m],dynamic:s,fragments:g}}if(e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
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
return d(T.initializer)}}}return{values:[],dynamic:!0}}};function Ln(f){for(;e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f);)f=f.expression;
return f}function tt(f,i,u=new Set){if(f=Ln(f),u.has(f)||u.size>40)return;if(u=new Set(u).add(f),!e.default.isObjectLiteralExpression(f)){let c=i.checker?.getSymbolAtLocation(
f);c?.flags&&c.flags&e.default.SymbolFlags.Alias&&(c=i.checker?.getAliasedSymbol(c));let d=c?.valueDeclaration;return d&&e.default.isVariableDeclaration(d)&&d.initializer&&
d.initializer!==f?tt(d.initializer,i,u):void 0}let r=new Map;for(let c of f.properties)if(e.default.isPropertyAssignment(c)){let d=ce(c.name);d&&r.set(d,c.initializer)}else
e.default.isShorthandPropertyAssignment(c)&&r.set(c.name.text,c.name);return r}function xe(f){return f.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
xe({values:i,dynamic:!1}):[])}var Oo=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function ys(f){let i=[],u=new Pn;for(let[r,c]of f){if(!r.endsWith(".ts"))continue;let d=e.default.createSourceFile(r,c,e.default.ScriptTarget.Latest,!0);for(let m of Wt(
d)){let s=lt(m);if(!s)continue;let g=tt(s.expression,u),T=xe(u.evaluate(g?.get("selector")))[0];T&&i.push({file:r,name:m.name?.text??"(anonymous)",selector:T,kind:s.
kind})}}return i.sort((r,c)=>r.file.localeCompare(c.file)||r.name.localeCompare(c.name))}async function Fs(f){let i=f.policy.checks;if(!i)return{status:"not_con\
figured",valid:!f.requireSourceChecks&&f.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let u=U.default.resolve(f.root),r=U.default.resolve(
u,f.config.output),c=new Map,d=[],m=[],s=0,g=new Set,T=t=>{let n=JSON.stringify([t.file,t.line,t.column,t.rule,t.source,t.message,t.severity]);g.has(n)||(g.add(
n),d.push(t))},b=new Map,v={policy:f.policy,emit:T,recordProperty(t,n){let a=b.get(t)??new Set;a.add(n),b.set(t,a)},checked:()=>{s++},utilities:await So()},L=(t,n,a=0)=>({
file:jt(u,t),text:n,offset:a}),O=(t,n,a,o="",p=0,l="error",y)=>T(Ye(L(t,o,p),n,l,a,l==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",y));async function J(t){if(!Q(u,t)){O(t,"source-error","Source path escapes the project root.");return}let n=U.default.
relative(u,t).split(U.default.sep),a=u;try{for(let o of n)if(a=U.default.join(a,o),(await bt.default.lstat(a)).isSymbolicLink()){O(t,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await bt.default.stat(t)).isFile()){O(t,"source-error","Expected a source file.");return}return await bt.default.
readFile(t,"utf8")}catch(o){O(t,"source-error",`Cannot read source: ${o.message}`);return}}let z=[];for(let t of i.i18n?.dictionaries??[]){let n=U.default.resolve(
u,t.file),a=await J(n);if(a!==void 0)try{z.push((0,Dn.readMessageDictionary)(a,t.complete))}catch(o){O(n,"source-error",`Cannot use message dictionary: ${o.message}`,
a)}}let q=i.i18n?(0,Dn.createMessageChecks)(i.i18n,z,{messages:new Map(Object.entries(Io)),complete:!0}):void 0,Z=(t,n,a,o,p)=>(l,y,F,S,E,h,w=[],x={start:E,end:h})=>{
s++;let A=a.slice(x.start,x.end).trim(),C=(0,Le.withBaselineSubject)(Ye(L(t,n,o(E)),l,y,F,S,A),"i18n",F,A);T(p?(0,Le.withBaselineContext)(C,...p,...w):C)},se=[],
X=U.default.join(u,"angular.json"),re,oe=!1;try{await bt.default.lstat(X),oe=!0}catch(t){t.code!=="ENOENT"&&O(X,"source-error",`Cannot inspect Angular workspace\
: ${t.message}`)}if(oe){let t=await J(X);if(t!==void 0)try{let n=(0,Le.workspaceSourceRoots)(X,t);n.length===1&&(re=n[0].styles);for(let{name:a,sourceRoot:o}of n){
let p=U.default.resolve(u,o),l=!Q(r,p)&&!U.default.relative(u,p).split(U.default.sep).some(F=>Ot.has(F));if(l&&i.source_roots.some(F=>Q(U.default.resolve(u,F),p)))
continue;let y=i.excluded_projects?.find(F=>F.name===a);if(y)se.push({name:a,source_root:o,reason:y.reason});else{let F=l&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";T(Ye(L(X,t),"uncovered-project","warning",`Angular proj\
ect ${a} is outside the inspected source roots: ${o}.`,`${F} For an intentional exclusion, record ${JSON.stringify(a)} with a reason in checks.excluded_projects\
.`,a))}}}catch(n){O(X,"parse-error",n.message,t)}}async function ae(t){if(!Q(u,t))return O(t,"source-error","Source root escapes the project root."),0;if(Q(r,t)||
U.default.relative(u,t).split(U.default.sep).some(n=>Ot.has(n)))return 0;try{let n=await bt.default.lstat(t);if(n.isSymbolicLink())return O(t,"source-error","Sy\
mlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let p of(await bt.default.readdir(t)).sort())o+=await ae(U.default.join(t,p));return o}
if(!n.isFile()||!gs.has(U.default.extname(t)))return 0;let a=await J(t);return a===void 0?0:(c.set(t,a),1)}catch(n){return O(t,"source-error",`Cannot enumerate \
source: ${n.message}`),0}}for(let t of i.source_roots){let n=U.default.resolve(u,t);await ae(n)||O(n,"source-error","Configured source root contains no inspecta\
ble source files.")}let de=[],ue=[];function _(t){let n=u;for(let a of U.default.relative(u,t).split(U.default.sep)){n=U.default.join(n,a);try{if(Ve.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let ee=i.local_component_roots===void 0?[u]:[];for(let t of i.local_component_roots??[]){let n=U.default.resolve(
u,t);if(!Q(u,n)||Q(r,n)||_(n)||U.default.relative(u,n).split(U.default.sep).some(a=>Ot.has(a.toLowerCase()))){O(n,"source-error","Local component root must be a\
 project source directory without symlinks.");continue}try{if(Ve.default.statSync(n).isDirectory()){ee.push(n);continue}}catch{}O(n,"source-error","Local compon\
ent root is not an accessible source directory.")}function me(t){return/\.d\.(?:ts|mts|cts)$/.test(t)||U.default.basename(t)==="package.json"}function ye(t,n=!1){
let a=U.default.resolve(t);if(!n&&(me(a)||/\.(?:js|mjs|cjs)$/.test(a))){let o=[...de,...me(a)?ue:[]].find(p=>Q(p,a));if(o)try{return Q(Ve.default.realpathSync(o),
Ve.default.realpathSync(a))}catch{return!0}}return!(!Q(u,a)||_(a)||!n&&Q(U.default.join(u,"node_modules"),a))}function pe(t,n=!1){let a=U.default.resolve(t);if(!ye(
a,n)){O(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=Ve.default.readFileSync(
a,"utf8");return!n&&Q(u,a)&&!Q(U.default.join(u,"node_modules"),a)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(a)&&!me(a)&&wt(a,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&O(a,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function Fe(t,n=!1){let a=U.default.resolve(t);if(!ye(a,n))return(n||Ve.default.
existsSync(a))&&O(a,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return Ve.default.statSync(
a).isFile()}catch{return!1}}function Te(t,n=!1){let a=U.default.resolve(t);if(!n&&[...de,...ue].some(o=>Q(o,a)))try{return[...de,...ue].some(o=>Q(Ve.default.realpathSync(
o),Ve.default.realpathSync(a)))&&Ve.default.statSync(a).isDirectory()}catch{return!1}if(!Q(u,a)||_(a))return!1;try{return Ve.default.statSync(a).isDirectory()}catch{
return!1}}let Se={useCaseSensitiveFileNames:e.default.sys.useCaseSensitiveFileNames,readFile:t=>pe(t,!0),fileExists:t=>Fe(t,!0),readDirectory:t=>(Te(t,!0)||O(U.default.
resolve(t),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},st=new Set;function wt(t,n){if(st.has(t))return;st.
add(t);let a=e.default.createSourceFile(t,n,e.default.ScriptTarget.Latest,!0),o=l=>{(l.startsWith(".")||U.default.isAbsolute(l))&&!ye(U.default.resolve(U.default.
dirname(t),l))&&O(t,"source-error",`Imported application source is outside the project or symlinked: ${l}`)};function p(l){(e.default.isImportDeclaration(l)||e.default.
isExportDeclaration(l))&&l.moduleSpecifier&&e.default.isStringLiteralLike(l.moduleSpecifier)&&o(l.moduleSpecifier.text),e.default.isImportTypeNode(l)&&e.default.
isLiteralTypeNode(l.argument)&&e.default.isStringLiteralLike(l.argument.literal)&&o(l.argument.literal.text),e.default.isCallExpression(l)&&l.expression.kind===
e.default.SyntaxKind.ImportKeyword&&l.arguments[0]&&e.default.isStringLiteralLike(l.arguments[0])&&o(l.arguments[0].text),e.default.forEachChild(l,p)}p(a);for(let l of a.
referencedFiles)o(l.fileName.startsWith(".")?l.fileName:"./"+l.fileName)}for(let[t,n]of c)t.endsWith(".ts")&&wt(t,n);let be={target:e.default.ScriptTarget.Latest,
module:e.default.ModuleKind.ESNext,moduleResolution:e.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let t=U.default.
resolve(u,i.tsconfig),n=await J(t);if(n!==void 0){let a=e.default.parseConfigFileTextToJson(t,n);if(a.error)O(t,"parse-error",e.default.flattenDiagnosticMessageText(
a.error.messageText,`
`),n);else{let o=e.default.parseJsonConfigFileContent(a.config,Se,U.default.dirname(t));be=o.options;for(let p of o.errors)p.code!==18003&&O(t,"parse-error",e.default.
flattenDiagnosticMessageText(p.messageText,`
`),n)}}}let De=e.default.createCompilerHost(be),ke=t=>De.getCanonicalFileName(U.default.normalize(t)),Ue=new Set([...c.keys()].map(ke)),je=t=>Ue.has(ke(t)),Ke=e.default.
getDefaultLibFilePath(be),Ce,Xe=U.default.join(u,"node_modules");try{Ve.default.statSync(Xe).isDirectory()&&de.push(Xe,Ve.default.realpathSync(Xe))}catch{}if(Ve.default.
existsSync(Ke)&&(Ce=U.default.dirname(Ke)),Ce&&Q(u,Ce)&&!Q(Xe,Ce)&&_(Ce)&&(O(Ce,"source-error","Packaged TypeScript library roots cannot traverse a source symli\
nk."),Ce=void 0),Ce){try{ue.push(Ce,Ve.default.realpathSync(Ce))}catch{}De.getDefaultLibFileName=t=>U.default.join(Ce,U.default.basename(e.default.getDefaultLibFilePath(
t))),De.getDefaultLibLocation=()=>Ce}else!be.noLib&&[...c.keys()].some(t=>t.endsWith(".ts"))&&O([...c.keys()].find(t=>t.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let Et=t=>{let n=U.default.resolve(t);return Q(u,n)&&!Q(Xe,n)&&!_(
n)?!0:[...de,...ue].some(a=>Q(a,n))&&(Te(n)||Fe(n))},Nn=[...be.typeRoots??[],...be.rootDirs??[],...be.baseUrl?[be.baseUrl]:[]],Ut=be.baseUrl??(typeof be.pathsBasePath==
"string"?be.pathsBasePath:i.tsconfig?U.default.dirname(U.default.resolve(u,i.tsconfig)):u);for(let t of Object.values(be.paths??{}))for(let n of t)Nn.push(U.default.
resolve(Ut,n.split("*")[0]||"."));for(let t of Nn)Et(t)||O(U.default.resolve(t),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(De.readFile=t=>pe(t),De.fileExists=t=>Fe(t),De.directoryExists=t=>Te(t),De.realpath=t=>Q(u,t)&&!Q(Xe,t)?t:ye(t)?(()=>{
try{return Ve.default.realpathSync(t)}catch{return t}})():t,De.getDirectories=t=>Te(t)?Ve.default.readdirSync(t,{withFileTypes:!0}).filter(n=>Te(U.default.join(
t,n.name))).map(n=>n.name):[],De.readDirectory=()=>[],De.getCurrentDirectory=()=>u,Ce)for(let t of be.lib??[])Fe(U.default.join(Ce,t))||O(U.default.join(Ce,t),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let we=e.default.createProgram([...c.keys()].filter(
t=>t.endsWith(".ts")),be,De),R=we.getTypeChecker(),j=new Pn(R,ue,void 0,void 0,we.getSourceFiles().filter(t=>!t.isDeclarationFile&&!Q(Xe,t.fileName))),ft=U.default.
join(r,"angular"),pi=t=>t.text.startsWith(".")&&Q(ft,U.default.resolve(U.default.dirname(t.getSourceFile().fileName),t.text))||(R.getSymbolAtLocation(t)?.declarations?.
some(n=>Q(ft,U.default.resolve(n.getSourceFile().fileName)))??!1),fi=e.default.createModuleResolutionCache(u,De.getCanonicalFileName,be);function mi(t,n,a){return e.default.
resolveModuleName(t,n.fileName,be,De,fi,void 0,e.default.getModeForUsageLocation(n,a,be)).resolvedModule}let zo=Do({angularOutput:ft,config:f.config,compilerHost:De,
compilerOptions:be,resolutionCache:fi,checker:R,fileKey:ke,within:Q,resolveModule:mi,projectPath:t=>jt(u,t),reviewValueImport(t,n,a){/^(motion|motion-dom|framer-motion|animejs|ola|shifty|tweenjs)(?:\/|$)/.
test(n.text)&&(a&&!a.isExternalLibraryImport||(s++,T(Ye(L(t.fileName,t.text,n.getStart(t)),"unresolved","warning",`Review the direct motion engine reference to \
'${n.text}'. Angular component approvals do not cover this API.`,"Prefer the generated motion entry. Check dependency approval and reduced motion for specialist\
 integrations.",n.getText(t)))))},warn(t,n,a,o){T(Ye(L(t.fileName,t.text,n.getStart(t)),"generated-internal-import","warning",a,o,n.getText(t)))}});for(let t of we.
getSourceFiles())je(t.fileName)&&zo(t);function gi(t){let n=j.evaluate(t.right);return[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.
SyntaxKind.AmpersandAmpersandEqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken].includes(t.operatorToken.kind)?n:t.operatorToken.kind===e.default.SyntaxKind.
PlusEqualsToken?di({values:[],dynamic:!0},n):{values:[],dynamic:!0}}function hi(t){if(Vo(t)){let n;return{target:t.left,value:()=>n??=gi(t)}}if(hs(t))return{target:t.
operand,value:()=>({values:[],dynamic:!0})}}function yi(t,n){let a=ce(n.name),o=t.arguments.length?j.evaluate(t.arguments[0]):{values:a===void 0?[]:[a],dynamic:a===
void 0},p=Pe(o.values);return{values:p.filter(l=>typeof l=="string").map(l=>/^attr\.(style|class|id)$/.exec(l)?.[1]??l),dynamic:o.dynamic||p.some(l=>typeof l!="\
string")}}for(let t of we.getSyntacticDiagnostics())t.file&&je(t.file.fileName)&&O(t.file.fileName,"parse-error",e.default.flattenDiagnosticMessageText(t.messageText,
`
`),t.file.text,t.start??0);let Kt=[],mt=t=>de.some(n=>Q(n,t))||Q(u,t)&&U.default.relative(u,t).split(U.default.sep).includes("node_modules"),Fi={...be,paths:void 0,
baseUrl:void 0},qo=e.default.createModuleResolutionCache(u,De.getCanonicalFileName,Fi),In=new Map,zt=t=>t&&t.flags&e.default.SymbolFlags.Alias?R.getAliasedSymbol(
t):t;function $o(t,n){let a=In.get(t);if(a!==void 0)return a;if(In.set(t,!1),t.text.startsWith(".")||U.default.isAbsolute(t.text)||!n.declarations?.some(S=>e.default.
isSourceFile(S)&&mt(S.fileName)))return!1;let o=t.getSourceFile(),p=mi(t.text,o,t);if(!p||!mt(p.resolvedFileName))return!1;let l=be.paths||be.baseUrl?e.default.
resolveModuleName(t.text,o.fileName,Fi,De,qo,void 0,we.getModeForUsageLocation(o,t)).resolvedModule:p,y=l?.packageId?.name,F=!!l?.isExternalLibraryImport&&l.resolvedFileName===
p.resolvedFileName&&!!y&&(t.text===y||t.text.startsWith(y+"/"));return In.set(t,F),F}function Tt(t,n,a,o){if(!e.default.isStringLiteralLike(t)||o.has(t))return[];
let p=R.getSymbolAtLocation(t);if(!p||zt(R.getExportsOfModule(p).find(E=>E.name===n))!==a)return[];if($o(t,p))return[{surface:{specifier:t,module:p},export:n}];
let l=new Set(o).add(t),y=[],F=[],S=!1;for(let E of p.declarations??[])if(e.default.isSourceFile(E))for(let h of E.statements){if(n==="default"&&e.default.isExportAssignment(
h)&&!h.isExportEquals){S=!0,y.push(...vi(Ln(h.expression),a,l));continue}if(!(!e.default.isExportDeclaration(h)||h.isTypeOnly)&&(!h.exportClause&&h.moduleSpecifier&&
n!=="default"&&F.push(h.moduleSpecifier),!(!h.exportClause||!e.default.isNamedExports(h.exportClause))))for(let w of h.exportClause.elements)w.name.text===n&&(S=
!0,!w.isTypeOnly&&(h.moduleSpecifier?y.push(...Tt(h.moduleSpecifier,(w.propertyName??w.name).text,a,l)):y.push(...bi(R.getExportSpecifierLocalTargetSymbol(w),a,
l))))}return S?y:F.flatMap(E=>Tt(E,n,a,l))}function bi(t,n,a){let o=[];for(let p of t?.declarations??[])e.default.isImportSpecifier(p)&&!p.isTypeOnly&&!p.parent.
parent.isTypeOnly?o.push(...Tt(p.parent.parent.parent.moduleSpecifier,(p.propertyName??p.name).text,n,a)):e.default.isImportClause(p)&&!p.isTypeOnly&&o.push(...Tt(
p.parent.moduleSpecifier,"default",n,a));return o}function vi(t,n,a=new Set){let o=e.default.isPropertyAccessExpression(t)?t.expression:e.default.isQualifiedName(
t)?t.left:void 0;if(!o){let F=e.default.isIdentifier(t)?j.symbol(t):R.getSymbolAtLocation(t);return bi(F,n,a)}let p=e.default.isPropertyAccessExpression(t)?t.name.
text:t.right.text,l=R.getSymbolAtLocation(o),y=new Set;for(;l&&!y.has(l);){y.add(l);for(let F of l.declarations??[]){if(e.default.isNamespaceImport(F)&&!F.parent.
isTypeOnly)return Tt(F.parent.parent.moduleSpecifier,p,n,a);if(e.default.isNamespaceExport(F)&&F.parent.moduleSpecifier&&!F.parent.isTypeOnly)return Tt(F.parent.
moduleSpecifier,p,n,a)}l=l.flags&e.default.SymbolFlags.Alias?R.getImmediateAliasedSymbol(l):void 0}return[]}let Ho=t=>i.approved_components.some(n=>n.module===t.
module&&n.export===t.export),an=new te.DomElementSchemaRegistry;for(let t of we.getSourceFiles())for(let n of Wt(t)){let a=lt(n,R),o,p=a?.kind;if(a){let w=tt(a.
expression,j),x=w?.get("selector");o=xe(j.evaluate(x))[0],a.kind==="component"&&w&&(!x||o==="")&&(o=an.getDefaultComponentElementName())}if(!o)for(let w of n.members){
if(!e.default.isPropertyDeclaration(w)||!w.type||!e.default.isTypeReferenceNode(w.type))continue;let x=ce(w.name);if(x!=="\u0275cmp"&&x!=="\u0275dir")continue;p=
x==="\u0275cmp"?"component":"directive";let A=w.type.typeArguments?.[1];A&&e.default.isLiteralTypeNode(A)&&e.default.isStringLiteral(A.literal)&&(o=A.literal.text)}
if(!o||!p)continue;let l=Q(r,t.fileName)||f.policy.generated_components.some(w=>w.name===n.name?.text&&w.selector===o&&ke(t.fileName)===ke(U.default.resolve(u,w.
file))),y=mt(t.fileName)&&/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(t.fileName.replaceAll("\\","/")),F=!!a&&!t.isDeclarationFile&&!mt(t.fileName)&&
ye(t.fileName)&&!U.default.relative(u,t.fileName).split(U.default.sep).some(w=>Ot.has(w.toLowerCase()))&&ee.some(w=>Q(w,t.fileName)),S=l?"generated":y?"angular":
F?"application":mt(t.fileName)?"external":"unknown",E=je(t.fileName)?"inside":F?"outside":"not-applicable",h=S==="application"&&E==="outside"?i.unchecked_local_components??
"error":S==="generated"||S==="angular"||S==="application"?"allow":"error";Kt.push({file:t.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:p,node:n,ownership:S,
inspection:E,usage:h})}for(let t of f.policy.generated_components)Kt.some(n=>n.ownership==="generated"&&ke(n.file)===ke(U.default.resolve(u,t.file))&&n.selector===
t.selector&&n.name===t.name)||Kt.push({...t,ownership:"generated",inspection:"not-applicable",usage:"allow"});function Si(t){return St(t).some(n=>e.default.isCallExpression(
n.expression)&&We(n.expression.expression,t.getSourceFile(),R)==="Pipe")?!0:t.members.some(n=>{if(!e.default.isPropertyDeclaration(n)||ce(n.name)!=="\u0275pipe"||
!n.type||!e.default.isTypeReferenceNode(n.type))return!1;let a=n.type.typeName;if(e.default.isIdentifier(a))return We(a,t.getSourceFile(),R)==="\u0275\u0275PipeDeclaratio\
n";if(e.default.isQualifiedName(a)&&e.default.isIdentifier(a.left)){for(let o of t.getSourceFile().statements)if(e.default.isImportDeclaration(o)&&e.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&e.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===a.left.text&&a.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let xi=new Map(Kt.filter(t=>t.node).map(t=>[t.node,t]));
function Vn(t){for(let n of St(t)){let a=n.expression;if(e.default.isCallExpression(a)&&We(a.expression,t.getSourceFile(),R)==="NgModule")return a}}function wi(t){
if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t)||e.default.isNonNullExpression(t))return t.expression;
if(!e.default.isCallExpression(t)||t.arguments.length!==1||We(t.expression,t.getSourceFile(),R)!=="forwardRef")return;let n=Ln(t.arguments[0]);if(!e.default.isArrowFunction(
n)&&!e.default.isFunctionExpression(n))return;if(!e.default.isBlock(n.body))return n.body;let[a]=n.body.statements;if(n.body.statements.length===1&&e.default.isReturnStatement(
a))return a.expression}function Ei(t){if(t){if(e.default.isVariableDeclaration(t))return t.initializer;if(e.default.isExportAssignment(t)&&!t.isExportEquals)return t.
expression}}function at(t,n,a=new Set,o=[],p=!1){if(a.has(t)){p&&(n.incompleteModule=!0);return}let l=new Set(a).add(t);if(e.default.isArrayLiteralExpression(t)||
e.default.isTupleTypeNode(t)){for(let B of t.elements)at(e.default.isSpreadElement(B)?B.expression:B,n,l,o,p);return}let y=wi(t);if(y){at(y,n,l,o,p);return}if(p&&
e.default.isCallExpression(t)&&e.default.isPropertyAccessExpression(t.expression)){let B=t.expression.expression,I=zt(R.getSymbolAtLocation(B)),$=R.getTypeAtLocation(
t).getProperty("ngModule"),Y=$&&R.getTypeOfSymbolAtLocation($,t).getConstructSignatures();if(I&&Y?.length===1&&Y[0].getReturnType().getSymbol()===I){at(B,n,l,o,
p);return}}if(t.kind===e.default.SyntaxKind.NeverKeyword)return;let F=e.default.isTypeQueryNode(t)?t.exprName:e.default.isTypeReferenceNode(t)?t.typeName:t,S=zt(
e.default.isIdentifier(F)||e.default.isPropertyAccessExpression(F)?j.symbol(F):R.getSymbolAtLocation(F)),E=S?.valueDeclaration??S?.declarations?.[0],h=Ei(E);if(h){
at(h,n,l,o,p);return}if(!S||!E||!e.default.isClassDeclaration(E)){p&&(n.incompleteModule=!0);return}let w=xi.get(E),x=mt(E.getSourceFile().fileName)?vi(F,S):[];
if(w){let B=n.declarations.get(w)??[];for(let I of x)B.push({module:I.surface.specifier.text,export:I.export});for(let I of o)for(let $ of R.getExportsOfModule(
I.module))zt($)===S&&B.push({module:I.specifier.text,export:$.name});n.declarations.set(w,B);return}let A=[...o,...x.map(B=>B.surface)];for(let B of E.members)if(e.default.
isPropertyDeclaration(B)&&ce(B.name)==="\u0275mod"&&B.type&&e.default.isTypeReferenceNode(B.type)){let I=B.type.typeArguments?.[3];I?at(I,n,l,A,p):p&&(n.incompleteModule=
!0);return}let C=Vn(E);if(C){let B=C.arguments[0];if(!B)return;let I=tt(B,j),$=I?.get("exports");$?at($,n,l,A,!0):I||(n.incompleteModule=!0);return}p&&!Si(E)&&(n.
incompleteModule=!0)}let Ti=()=>({declarations:new Map,incompleteModule:!1}),ki=new Map;for(let t of we.getSourceFiles())if(!(t.isDeclarationFile||mt(t.fileName)))
for(let n of Wt(t)){let a=Vn(n)?.arguments[0],o=a&&tt(a,j),p=o?.get("declarations");if(!p)continue;let l=Ti();at(p,l,void 0,void 0,!0);let y=[...l.declarations.
keys()],F=o?.get("imports");F&&at(F,l,void 0,void 0,!0);for(let S of y)S.node&&ki.set(S.node,l)}let Ci=new Map;function Ai(t,n){let a=Ci.get(t);if(a)return a;let o=n?.
get("imports"),p=ki.get(t),l=p??Ti();o&&!p&&at(o,l);let y=xi.get(t);!p&&y?.kind==="component"&&l.declarations.set(y,[]);let F=n?.get("standalone");return!p&&F&&
j.evaluate(F).values.includes(!1)&&(l.incompleteModule=!0),Ci.set(t,l),l}let Li=new te.SelectorMatcher,Pi=new Map;for(let t of Kt)try{let n=te.CssSelector.parse(
t.selector);Li.addSelectables(n,t),t.node&&Pi.set(t.node,n)}catch{je(t.file)&&O(t.file,"parse-error",`Invalid Angular selector ${t.selector}.`)}let Rn="Check th\
e template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function Di(t,n,a=!1){let o=(0,te.createCssSelectorFromNode)(
t),p=new Set,l=!1;return Li.match(o,(y,F)=>{F.kind==="directive"&&F.ownership==="angular"&&y.element&&y.element===o.element&&n?.declarations.get(F)?.some(S=>/^@angular\/(core|common|forms|router)$/.
test(S.module))&&(l=!0),(n?.declarations.has(F)||!F.node||a&&(F.inspection==="inside"||F.ownership!=="application"))&&p.add(F)}),{matches:p,angularElement:l}}let rn=new Set,
Ni=new Set,nt=new Set,un=new Map,Mn=new Map,On=new Set,jn=new Set,Ii=new Map;function Ne(t,n,a,o,p){O(t,"unresolved",o,n,a,"warning",p)}function Ae(t,n,a,o,p="",l=v,y=nt){
let F=new Set,S=new Set(Je(t)),E=!!t.fragments,h={...l,separateLiteralValues:l.separateLiteralValues||!!(t.dynamic&&t.fragments),emit:x=>{let A=x;if(E){let B=/Concrete value (.+?) in /.
exec(x.message)?.[1]??"",I=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(B);(x.rule==="parse-error"||x.rule==="literal-token"&&!I||x.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(x.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(x.source)))&&(A={...x,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+x.message})}if(t.fragments){let B=x.source.slice(
x.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(x.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(B))){let $=a.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(x.source)?.[0]||n,Y=A.rule==="literal-token"?/Concrete value (.+?) in /.exec(A.message)?.[1]:void 0,
G=Y?`${$}:(dynamic expression; fixed ${Y})`:`${$}:(dynamic expression)`;A={...A,source:l===v?`${o.text.slice(o.offset).split(`
`)[0]} :: ${G}`:G}}}let C=`${A.file}:${A.line}:${A.column}:${A.rule}:${A.message}:${A.source}`;t.dynamic&&E&&A.rule==="unresolved"||F.has(C)||(F.add(C),l.emit(A))}};
for(let x of t.values)if(E=!!t.fragments&&!S.has(x),!(x===Ee||x===null||x===void 0||typeof x=="boolean")&&!(E&&typeof x=="string"&&Oo.test(x))){if(Array.isArray(
x)){E=!1,Ae(li.get(x)??{values:x,dynamic:!1,fragments:t.fragments,completeValues:S.has(x)?x:void 0},n,a,o,p,h,y);continue}if(typeof x=="object"){E=!1;for(let[A,
C]of Object.entries(x)){if(n==="class"){it(C)&&(0,ve.checkClasses)(A,o,h,y);continue}Ae(Bt(C),"style",A,o,"",h,y)}}else n==="class"?(0,ve.checkClasses)(String(x),
o,h,y):n==="css"?(0,ve.checkCSS)(String(x),o,h):(0,ve.checkStyle)(a.replace(/^--%NS%/,"--"),String(x)+p,o,h)}let w=n==="class"&&t.classDomain&&wo(t.classDomain,
{utilities:l.utilities,resolveComputed:x=>j.computedCallBody(x),isTrustedInputRead:x=>j.trustedInputRead(x),intrinsicRegExpTestIntact:j.classGuardIntact()});t.dynamic&&
!w&&l.emit(Ye(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function ze(t){for(;e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t);)t=t.expression;return t}function Vi(t){let n=R.getNonNullableType(R.getTypeAtLocation(
t));function a(p,l=0){if(l>32)return!1;let y=E=>a(E,l+1);if(p.isUnion())return p.types.every(y);if(p.isIntersection())return p.types.some(y);if(p.flags&e.default.
TypeFlags.TypeParameter){let E=R.getBaseConstraintOfType(p);return!!E&&y(E)}let F=p.getSymbol();return F?.name==="Element"&&F.declarations?.some(E=>{let h=E.getSourceFile().
fileName;return e.default.isInterfaceDeclaration(E)&&U.default.basename(h)==="lib.dom.d.ts"&&ue.some(w=>Q(w,h))})?!0:(F&&F.flags&(e.default.SymbolFlags.Class|e.default.
SymbolFlags.Interface)?R.getDeclaredTypeOfSymbol(F):p).getBaseTypes()?.some(y)??!1}let o=R.getPropertyOfType(n,"animate")?.declarations;return!!o?.length&&a(n)&&
o.every(p=>{let l=p.getSourceFile().fileName;return e.default.isMethodSignature(p)&&U.default.basename(l)==="lib.dom.d.ts"&&ue.some(y=>Q(y,l))})}function Go(t,n){
s++;let a=new Map([["duration","animation-duration"],["delay","animation-delay"],["endDelay","animation-delay"],["easing","animation-timing-function"]]),o=!1;function p(M,D){
let P=a.get(M);if(P){o||=D.dynamic;for(let W of Je(D))W==null||M==="duration"&&W==="auto"||(typeof W=="number"&&M!=="easing"?(0,ve.checkStyle)(P,W+"ms",n,v):typeof W==
"string"?(0,ve.checkStyle)(P,W,n,v):o=!0)}}let l={values:[],dynamic:!0},y={definite:!1,value:l};function F(M){let D=M.filter(P=>P!==void 0);if(D.length)return{definite:D.
length===M.length&&D.every(P=>P.definite),value:He(D.map(P=>P.value))}}function S(M){for(;!e.default.isStatement(M);){if(e.default.isFunctionLike(M)||e.default.
isSourceFile(M))return;M=M.parent}return M}function E(M){return e.default.isBinaryExpression(M)&&(M.operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken||
M.operatorToken.kind===e.default.SyntaxKind.BarBarToken||M.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken)}function h(M,D,P){let W=S(D),V=W&&
S(M)?.parent===W.parent&&(e.default.isBlock(W.parent)||e.default.isSourceFile(W.parent))?W.parent:void 0,K=new Map,N=new Set;function k(le,Oe){return N.size>=128||
N.has(le)||j.exported(le)?!1:(N.add(le),j.references(le).every(_e=>{let ge=j.accessUse(_e);for(;!fe(ze(ge),R)&&(e.default.isConditionalExpression(ge.parent)&&ge.
parent.condition!==ge||E(ge.parent));)ge=j.accessUse(ge.parent);let ut=S(ge),Vt=!!W&&!!V&&ut?.parent===V;if(Vt&&ut.pos>=W.end)return!0;let et=ze(ge);if(j.written(
ge)){let yt=ge.parent,ii=fe(et,R),oi=P?et===_e?"value":void 0:ii&&ze(ii.receiver)===_e?ii.name:void 0;if(!Oe||!Vt||!e.default.isExpressionStatement(ut)||!e.default.
isBinaryExpression(yt)||yt.operatorToken.kind!==e.default.SyntaxKind.EqualsToken||ze(ut.expression)!==yt||oi===void 0)return!1;if(ut===W)return yt.right.pos<=D.
pos&&D.end<=yt.right.end;let lo=K.get(oi);return(!lo||lo.pos<yt.right.pos)&&K.set(oi,yt.right),!0}if(P)return!0;if(e.default.isPropertyAccessExpression(et)||e.default.
isElementAccessExpression(et))return!(e.default.isCallExpression(ge.parent)&&ge.parent.expression===ge);let Re=ge.parent;if(e.default.isSpreadAssignment(Re))return!0;
if(e.default.isVariableDeclaration(Re)&&e.default.isIdentifier(Re.name)&&Re.initializer===ge&&e.default.isVariableDeclarationList(Re.parent)&&Re.parent.flags&e.default.
NodeFlags.Const)return k(Re,Oe&&ze(ge)===_e);if(!e.default.isCallExpression(Re)||Re.arguments[1]!==ge)return!1;let xn=fe(ze(Re.expression),R);return xn?.name===
"animate"&&Vi(xn.receiver)}))}if(!k(M,!0))return;let H=M.initializer&&ze(M.initializer);if(!(!P&&K.size&&(!H||!e.default.isObjectLiteralExpression(H)||H.properties.
some(le=>e.default.isGetAccessorDeclaration(le)||e.default.isSetAccessorDeclaration(le)))))return K}let w=128,x=new Map,A=[],C=new Map;function B(M){let D=$(M);
return D.dynamic&&A.push(M),D}function I(M){let D=j.symbol(M);D&&D.flags&e.default.SymbolFlags.Alias&&(D=R.getAliasedSymbol(D));let P=D?.valueDeclaration;return P&&
e.default.isVariableDeclaration(P)&&e.default.isVariableDeclarationList(P.parent)?P:void 0}function $(M){return--w<0?l:j.evaluate(M,new Set,D=>{if(e.default.isConditionalExpression(
D))return ci(B(D.condition),()=>$(D.whenTrue),()=>$(D.whenFalse));if(e.default.isIdentifier(D)){let V=I(D)??j.symbol(D)?.valueDeclaration;if(!V)return D.text===
"undefined"?void 0:l;if(x.has(V))return Bt(x.get(V));let K=l;if(e.default.isVariableDeclaration(V))if(V.parent.flags&e.default.NodeFlags.Const)K=$(V.initializer);else{
let N=h(V,D,!0);N&&(K=$(N.get("value")??V.initializer))}return(K.dynamic||K.values.length>1)&&R.getTypeAtLocation(D).flags&e.default.TypeFlags.BooleanLike&&A.push(
V),K}if(e.default.isArrayLiteralExpression(D)||e.default.isObjectLiteralExpression(D)||e.default.isCallExpression(D))return l;let P=fe(D,R);if(!P)return;if(P.name===
void 0)return l;let W=Y(P.receiver,P.name,!0,D);return W?W.definite?W.value:He([W.value,Bt(void 0)]):Bt(void 0)})}function Y(M,D,P=!1,W=M){if(--w<0)return y;if(M=
ze(M),e.default.isIdentifier(M)){let V=I(M);if(V?.initializer&&!(R.getTypeAtLocation(M).flags&e.default.TypeFlags.NumberLike)){if(!(V.parent.flags&e.default.NodeFlags.
Const))return y;let K=ze(V.initializer);if(e.default.isIdentifier(K))return Y(K,D,P,W);let N=h(V,W,!1);if(!N)return y;let k=N.get(D);return k?{definite:!0,value:$(
k)}:Y(K,D,P,W)}}if(e.default.isConditionalExpression(M)||E(M)&&M.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken){let[V,K,N]=e.default.isConditionalExpression(
M)?[M.condition,M.whenTrue,M.whenFalse]:[M.left,M.right,void 0],k=A.length,H=B(V),le=new Set(A.slice(k)),Oe=Pe(H.values),_e=[],ge=w;(H.dynamic||Oe.some(Boolean))&&
_e.push(Y(K,D,P,W));let ut=w;(H.dynamic||Oe.some(Re=>!Re))&&_e.push(N?Y(N,D,P,W):void 0);let Vt=Math.min(ge-ut,ut-w);for(let Re of le)C.set(Re,(C.get(Re)??0)+Vt);
let et=F(_e);return et||(A.length=k),et}if(E(M)){let V=ze(M.left),K=e.default.isIdentifier(V)?I(V):void 0,N=K?.initializer&&K.parent.flags&e.default.NodeFlags.Const?
ze(K.initializer):V;if(e.default.isObjectLiteralExpression(N))return Y(V,D,P,W)}if(e.default.isObjectLiteralExpression(M)){let V;for(let K=M.properties.length-1;K>=
0;K--){let N=M.properties[K],k;if(e.default.isSpreadAssignment(N))k=Y(N.expression,D,!0,N.expression);else{let H=e.default.isComputedPropertyName(N.name)?Ge(N.name.
expression,R):ce(N.name);H===void 0?k=y:H===D&&(k={definite:!0,value:$(e.default.isPropertyAssignment(N)?N.initializer:e.default.isShorthandPropertyAssignment(N)?
N.name:void 0)})}if(k&&(V=V?{definite:k.definite,value:He([k.value,V.value])}:k,V.definite))break}return V}return P?y:D==="duration"?{definite:!0,value:$(M)}:void 0}
function G(M){w=128,A.length=0,C.clear();let D=Y(t,M),P=new Set,W=new Set;for(let H of A)P.has(H)&&W.add(H),P.add(H);if(w>=0&&(!D||!W.size))return D;let K=(w<0?
[...new Set([...P,...C.keys()])].sort((H,le)=>(C.get(le)??0)-(C.get(H)??0)):[...W]).find(H=>(e.default.isVariableDeclaration(H)||e.default.isParameter(H))&&!j.references(
H).some(le=>j.written(j.accessUse(le))));if(!K||x.size>=4)return y;x.set(K,!0);let N=G(M);x.set(K,!1);let k=G(M);return x.delete(K),F([N,k])}for(let M of a.keys()){
let D=G(M);D&&p(M,D.value)}o&&T(Ye(n,"unresolved","warning","Cannot fully resolve Element.animate timing. Known literal branches were inspected.","Check the tim\
ing against the active motion tokens and the reduced-motion preference."))}function Qe(t,n,a=0){if(!t||a>40)return{values:[],dynamic:!0};let o=p=>Qe(p,n,a+1);switch(Mo.
get(t.constructor)){case"ASTWithSource":return o(t.ast);case"PrefixNot":{let p=o(t.expression);return{values:Pe(p.values).filter(l=>l!==Ee).map(l=>!l),dynamic:p.
dynamic}}case"LiteralPrimitive":return{values:[t.value],dynamic:!1};case"LiteralArray":{let p=t.expressions.map(o),l=p.flatMap(y=>y.values);return li.set(l,He(p)),
{values:[l],dynamic:p.some(y=>y.dynamic),fragments:p.some(y=>y.fragments)}}case"LiteralMap":{let p={},l=!1,y=!1;return t.keys.forEach((F,S)=>{let E=o(t.values[S]);
p[F.key]=Wo(E),l||=E.dynamic,y||=!!E.fragments}),{values:[p],dynamic:l,fragments:y}}case"Conditional":return ci(o(t.condition),()=>o(t.trueExp),()=>o(t.falseExp));case"\
Call":{let p=t.receiver;if(p instanceof te.PropertyRead&&(p.receiver instanceof te.ImplicitReceiver||p.receiver instanceof te.ThisReceiver)){let l=n.get(p.name);
if(l&&e.default.isPropertyDeclaration(l.parent)&&!t.args.length)return j.computedMemberValue(l.parent);if(l&&e.default.isMethodDeclaration(l.parent))return j.methodValue(
l.parent,t.args.map(o))}return{values:[],dynamic:!0}}case"Binary":{let p=o(t.left);if(["||","??","&&"].includes(t.operation))return An(p,()=>o(t.right),t.operation);
let l=o(t.right);return t.operation==="+"?di(p,l):{values:[],dynamic:!0}}case"PropertyRead":if((t.receiver instanceof te.ImplicitReceiver||t.receiver instanceof
te.ThisReceiver)&&n.has(t.name)){let p=n.get(t.name);return e.default.isPropertyDeclaration(p.parent)?j.declarationValue(p.parent):j.evaluate(p)}return{values:[],
dynamic:!0};case"Interpolation":{let p=t.expressions.map(o);return{values:[...t.strings.filter(l=>l.trim()),...p.flatMap(l=>l.values)],dynamic:!0,fragments:!0}}default:
return{values:[],dynamic:!0}}}function qt(t,n,a=new Set){if(a.has(t))return;if(a.add(t),e.default.isStringLiteralLike(t))return t.text===n?t:void 0;if(e.default.
isArrayLiteralExpression(t))for(let l of t.elements){let y=qt(e.default.isSpreadElement(l)?l.expression:l,n,a);if(y)return y}if(e.default.isParenthesizedExpression(
t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return qt(t.expression,n,a);let o=j.symbol(t);o&&o.flags&e.default.SymbolFlags.Alias&&(o=R.getAliasedSymbol(
o));let p=o?.valueDeclaration;if(p&&e.default.isVariableDeclaration(p)&&p.initializer)return qt(p.initializer,n,a)}function Ri(t){let n=t.getText().slice(1,-1),
a=[],o=0;for(;o<n.length;){let l=o;if(n[o]!=="\\"){a.push(l),o+=n[o]==="\r"&&n[o+1]===`
`?2:1;continue}o++;let y=n[o++];if(y===`
`||y==="\r"){y==="\r"&&n[o]===`
`&&o++;continue}if(y==="x")o+=2;else if(y==="u")if(n[o]==="{"){let F=n.indexOf("}",o),S=Number.parseInt(n.slice(o+1,F),16);o=F<0?n.length:F+1,S>65535&&a.push(l)}else
o+=4;a.push(l)}let p=t.getStart()+1;return l=>p+(a[l]??n.length)}function gt(t,n=new Set){if(n.has(t))return[];if(n=new Set(n).add(t),e.default.isArrayLiteralExpression(
t))return t.elements.flatMap(l=>gt(e.default.isSpreadElement(l)?l.expression:l,n));if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.
isSatisfiesExpression(t))return gt(t.expression,n);let a=j.symbol(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=R.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer)return gt(o.initializer,n);if(e.default.isBinaryExpression(t)&&t.operatorToken.kind===e.default.SyntaxKind.
PlusToken){let l=[...gt(t.left,n),...gt(t.right,n)];if(l.length&&l.every(y=>{if(y.fragments)return!1;try{return vt.default.parse(y.value),!0}catch{return!1}}))return l}
let p=j.evaluate(t);return xe(p).map(l=>({value:l,expression:t,fragments:p.fragments}))}let Mi=new Set,Bn=new Map;async function Wn(t){if(je(t))return!0;if(Bn.has(
t))return Bn.get(t);let a=await J(t)!==void 0;return Bn.set(t,a),a&&rn.add(t),a}function _o(t,n){let a=t.node;if(!a)return t.kind==="component";let o=lt(a,R),p=o?
tt(o.expression,j)?.get("inputs"):void 0;if(p&&xe(j.evaluate(p)).some(l=>l.split(":").at(-1)?.trim()===n))return!0;for(let l of a.members){if(e.default.isPropertyDeclaration(
l)&&["\u0275cmp","\u0275dir"].includes(ce(l.name)??"")&&l.type&&e.default.isTypeReferenceNode(l.type)){let y=l.type.typeArguments?.[3];if(y&&e.default.isTypeLiteralNode(
y)){for(let F of y.members)if(e.default.isPropertySignature(F)&&F.type&&(e.default.isLiteralTypeNode(F.type)&&e.default.isStringLiteral(F.type.literal)&&F.type.
literal.text===n||e.default.isTypeLiteralNode(F.type)&&F.type.members.some(S=>e.default.isPropertySignature(S)&&ce(S.name)==="alias"&&S.type&&e.default.isLiteralTypeNode(
S.type)&&e.default.isStringLiteral(S.type.literal)&&S.type.literal.text===n)))return!0}}for(let y of St(l)){let F=e.default.isCallExpression(y.expression)?y.expression:
void 0;if(We(F?.expression??y.expression,a.getSourceFile(),R)!=="Input")continue;if(((F?j.evaluate(F.arguments[0]).values:[]).flatMap(h=>typeof h=="string"?[h]:
h&&typeof h=="object"&&!Array.isArray(h)&&typeof h.alias=="string"?[h.alias]:[])[0]??ce(l.name))===n)return!0}if(e.default.isPropertyDeclaration(l)&&l.initializer&&
e.default.isCallExpression(l.initializer)){let y=l.initializer.expression;if(We(y,a.getSourceFile(),R)==="input"||e.default.isPropertyAccessExpression(y)&&y.name.
text==="required"&&We(y.expression,a.getSourceFile(),R)==="input"){let S=l.initializer.arguments.at(-1);if(((S?j.evaluate(S).values.flatMap(h=>h&&typeof h=="obj\
ect"&&!Array.isArray(h)&&typeof h.alias=="string"?[h.alias]:[]):[])[0]??ce(l.name))===n)return!0}}}return!1}let Oi=new Map;function ln(t,n,a,o,p=new Map,l,y,F=nt,S,E=!1){
let h=(0,te.parseTemplate)(a,jt(u,t),{preserveWhitespaces:!1});if(s++,h.errors?.length){for(let C of h.errors)O(t,"parse-error",C.msg,n,y?y(C.span.start.offset):
o+C.span.start.offset);return}q?.template(h.nodes,Z(t,n,a,y??(C=>o+C),["Angular message"]),p,(C,B)=>(0,Le.templateOpeningContext)(a.slice(C,B)),R,pi);let w=S?Oi.
get(S)??new Set:new Set;S&&Oi.set(S,w);let x=new Set;function A(C,B){if(!C||typeof C!="object"||x.has(C))return;x.add(C);let I=C.startSourceSpan,$=I?[...B,a.slice(
I.start.offset,I.end.offset)]:B,Y=G=>{let M=G.rule==="unapproved-component"?(0,Le.withBaselineSubject)(G,"Angular declaration",G.message):G;v.emit(M.severity===
"error"?(0,Le.withBaselineContext)(M,"Template",...$.map(Le.templateOpeningContext)):M)};if((C.name||C.tagName)&&C.attributes&&C.inputs){let G=C.name??"ng-templ\
ate",M=C.name||C.tagName==="ng-template"?C.attributes:[],D=C.name||C.tagName==="ng-template"?C.inputs:[],P=k=>{let H=k.sourceSpan?.start?.offset??C.sourceSpan?.
start?.offset??0;return L(t,n,y?y(H):o+H)},W=a.slice(C.startSourceSpan?.start?.offset??C.sourceSpan.start.offset,C.startSourceSpan?.end?.offset??C.sourceSpan.end.
offset),V={...v,emit:k=>Y({...k,source:`${W} :: ${k.source}`})};for(let k of M)k.name==="stroke-width"&&ms(C)||(k.name==="class"&&(0,ve.checkClasses)(k.value,P(
k),V,F),k.name==="style"&&(0,ve.checkCSS)(k.value,P(k),V),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(k.name)||
["width","height"].includes(k.name)&&an.hasElement(G,[]))&&(0,ve.checkStyle)(k.name,k.value,P(k),V));let{matches:K,angularElement:N}=E?{matches:new Set,angularElement:!1}:
Di(C,l,!S);if(!E){for(let k of K){s++;let H=W;if(k.ownership==="application"&&k.inspection==="outside"){if(w.has(k))continue;w.add(k);let le=jt(u,k.file),Oe=k.usage===
"warning"?"warning":"error";Y({...Ye(P(C),"unchecked-local-component",Oe,`Angular ${k.kind} ${k.name} in ${le} matches ${k.selector}. Its declaration is outside\
 checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(le)} or its directory to checks.source_roots to inspect the component body.`,H),component:{
name:k.name,declaration:le,selector:k.selector,ownership:"application",inspection:"outside",usage:Oe}})}else if(k.usage==="error"){let le=l?.declarations.get(k)??
[];if(k.ownership==="external"&&le.some(Ho))continue;let Oe=le[0];Y(Ye(P(C),"unapproved-component","error",`Unapproved Angular ${k.kind} ${k.name} (${Oe?.module??
"unknown module"}:${Oe?.export??k.name}) matches ${k.selector}.`,k.ownership==="external"&&Oe?"Approve the exported identity and module with a reason, or use a \
generated/local component.":Rn,a.slice(C.sourceSpan.start.offset,C.sourceSpan.end.offset)))}}!an.hasElement(G,[])&&!["ng-template","ng-content"].includes(G)&&!N&&
![...K].some(k=>k.kind==="component")&&Y(Ye(P(C),"unapproved-component","error",`Unknown custom element ${G}; its Angular identity cannot be approved.`,Rn,a.slice(
C.sourceSpan.start.offset,C.sourceSpan.end.offset)))}for(let k of D)if(k.type===3)Ae(Qe(k.value,p),"style",k.name,P(k),k.unit??"",V,F);else if(k.type===2){let H=Qe(
k.value,p);(H.dynamic||H.values.some(it))&&Ae({values:[k.name],dynamic:!1},"class","",P(k),"",V,F)}else k.name==="class"||k.name==="ngClass"?Ae(Qe(k.value,p),"c\
lass","",P(k),"",V,F):k.name==="style"||k.name==="ngStyle"?Ae(Qe(k.value,p),k.name==="ngStyle"?"style":"css","",P(k),"",V,F):(["width","height"].includes(k.name)&&
an.hasElement(G,[])&&(k.type===1||k.type===0&&![...K].some(H=>H.kind==="component"||_o(H,k.name)))||k.type===1&&["fill","stroke","opacity","font-size","stroke-w\
idth"].includes(k.name))&&Ae(Qe(k.value,p),"style",k.name,P(k),"",V,F)}for(let G of["children","branches","cases","nodes"])if(Array.isArray(C[G]))for(let M of C[G])
A(M,$);for(let G of["empty","placeholder","loading","error"])C[G]&&A(C[G],$)}for(let C of h.nodes)A(C,[])}async function Un(t,n){let a=U.default.resolve(U.default.
dirname(t),n);if(Q(r,a)||U.default.relative(u,a).split(U.default.sep).some(p=>Ot.has(p))){O(t,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await J(a);if(o!==void 0)return rn.add(a),{file:a,text:o}}function Kn(t,n=new Set){if(!t)return"scoped";if(n.has(t))return"unknown";if(n=
new Set(n).add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return Kn(t.expression,n);if(e.default.
isPropertyAccessExpression(t)&&We(t.expression,t.getSourceFile(),R)==="ViewEncapsulation"){if(t.name.text==="None")return"global";if(t.name.text==="Emulated")return"\
scoped";if(t.name.text==="ShadowDom")return"shadow"}if(e.default.isNumericLiteral(t))return t.text==="2"?"global":t.text==="3"?"shadow":t.text==="0"?"scoped":"u\
nknown";if(e.default.isIdentifier(t)){let a=R.getSymbolAtLocation(t);a&&a.flags&e.default.SymbolFlags.Alias&&(a=R.getAliasedSymbol(a));let o=a?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer&&e.default.isVariableDeclarationList(o.parent)&&o.parent.flags&e.default.NodeFlags.Const)return Kn(o.initializer,
n)}return"unknown"}function zn(t){let n=new Set;for(;!n.has(t);){if(n.add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t)){t=t.expression;continue}let a=e.default.isIdentifier(t)&&j.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&a.initializer){t=a.initializer;continue}break}return t}function Ie(t){let n=R.getTypeAtLocation(t);if((n.isUnion()?n.types:
[n]).some(l=>["setProperty","cssText"].some(y=>R.getPropertyOfType(l,y)?.declarations?.some(F=>{let S=F.getSourceFile().fileName;return U.default.basename(S)===
"lib.dom.d.ts"&&ue.some(E=>Q(E,S))}))))return!0;let o=zn(t);if(o!==t)return Ie(o);let p=fe(t,R);return p?.name==="style"&&qe(p.receiver)}function qe(t){let n=R.
getTypeAtLocation(t);if((n.isUnion()?n.types:[n]).some(p=>R.getPropertyOfType(p,"setAttribute")?.declarations?.some(l=>{let y=l.getSourceFile().fileName;return U.default.
basename(y)==="lib.dom.d.ts"&&ue.some(F=>Q(F,y))})))return!0;let o=zn(t);return o!==t&&qe(o)}function rt(t){let n=R.getTypeAtLocation(t);if(n.getSymbol()?.declarations?.
some(p=>p.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(R.typeToString(n)))return!0;let o=R.getSymbolAtLocation(
e.default.isPropertyAccessExpression(t)?t.name:t)?.valueDeclaration;if(o&&(e.default.isParameter(o)||e.default.isPropertyDeclaration(o))&&o.type&&e.default.isTypeReferenceNode(
o.type)&&e.default.isIdentifier(o.type.typeName)){let p=Uo(o.type.typeName,o.getSourceFile());return p?.module==="@angular/core"&&p.export==="Renderer2"}return!1}
function Ze(t,n){let a=R.getTypeAtLocation(t);if((a.isUnion()?a.types:[a]).some(l=>{let y=l.getSymbol();return!!y&&(!n||n.includes(y.name))&&!!y.declarations?.some(
F=>U.default.basename(F.getSourceFile().fileName)==="lib.dom.d.ts"&&ue.some(S=>Q(S,F.getSourceFile().fileName)))}))return!0;let p=zn(t);return p!==t&&Ze(p,n)}function ji(t){
if(qe(t)||Ze(t,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=R.getTypeAtLocation(
t);return(n.isUnion()?n.types:[n]).some(o=>{let p=o.getSymbol()?.name;return!!p&&p.startsWith("CSS")&&Ze(t)})}function qn(t,n=new Set){if(n.has(t))return!1;for(n=
new Set(n).add(t);e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isNonNullExpression(t);)t=t.expression;let a=j.symbol(t)?.valueDeclaration;
if(a&&e.default.isVariableDeclaration(a)&&e.default.isVariableDeclarationList(a.parent)&&a.parent.flags&e.default.NodeFlags.Const&&a.initializer)return qn(a.initializer,
n);if(!e.default.isCallExpression(t))return!1;let o=fe(t.expression,R);if(!o||!Ze(o.receiver)||!o.name)return!1;let p=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!t.arguments[p]&&Ge(t.arguments[p],R)==="style"}function cn(t){let n=j.
symbol(t);return n?.name==="Object"&&!!n.declarations?.some(a=>ue.some(o=>Q(o,a.getSourceFile().fileName)))}function $t(t){let n=fe(t.expression,R);if(n?.name!==
"assign"||!cn(n.receiver)||!j.nativeIntact("Object")||t.arguments.length<2||!Ie(t.arguments[0]))return;let a=[];for(let o of t.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(o))return;for(let p of o.properties){if(!e.default.isPropertyAssignment(p))return;let l=e.default.isComputedPropertyName(p.name)?Ge(p.
name.expression,R):ce(p.name);if(l===void 0)return;a.push({name:l,value:p.initializer})}}return a}let kt=!1,$e=!1,$n=new Set,ht=new Map,dn=new Set,Bi=new Map,Ht=new Map,
Ct=new Map,pn=new Map,Gt=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),_t=(t,n)=>{if(!(!t||!n||t.length*
n.length>128))return[...new Map(t.flatMap(a=>n.map(o=>{let p=new Set([...a,...o]);return[[...p].sort().join(" "),p]}))).values()]},fn=t=>{if(t!==Ee){if(typeof t==
"string")return[new Set(t.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(t)){if(xt.has(t)){let n=t.map(fn);return n.every(a=>!!a)?n.flatMap(a=>a):
void 0}return t.reduce((n,a)=>_t(n,fn(a)),[new Set])}return t&&typeof t=="object"?Object.entries(t).reduce((n,[a,o])=>{let p=Bt(o),l=Pe(p.values),y=[];return(p.
dynamic||l.some(F=>!it(F)))&&y.push(new Set),(p.dynamic||l.some(it))&&y.push(...fn(a)),_t(n,y)},[new Set]):[new Set]}},Yt=(t,n)=>{for(let a of n.selectors)t.selectors.
add(a);for(let a of n.optional)t.optional.add(a);t.classesUnknown||=n.classesUnknown,t.idUnknown||=n.idUnknown,t.classAlternatives=_t(t.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(t.keyAlternatives=[...new Set([...t.keyAlternatives??[],...n.keyAlternatives])])},Hn=(t,n,a,o=!1)=>{let p=l=>{t.selectors.add(l),t.optional.
add(l)};if(n.startsWith("class.")){(a.dynamic||a.values.some(it))&&p("."+n.slice(6));let l=[];(a.dynamic||a.values.some(y=>!it(y)))&&l.push(new Set),(a.dynamic||
a.values.some(it))&&l.push(new Set(["."+n.slice(6)])),t.classAlternatives=_t(t.classAlternatives,l)}else if(n==="class"||n==="ngClass"){let l=F=>{if(typeof F=="\
string")for(let S of F.split(/\s+/).filter(Boolean))p("."+S);else if(Array.isArray(F))for(let S of F)l(S);else if(F&&typeof F=="object")for(let[S,E]of Object.entries(
F))it(E)&&l(S)};for(let F of Je(a))l(F);t.classesUnknown||=!!a.fragments||a.dynamic&&!o;let y=Je(a).map(fn);t.classAlternatives=_t(t.classAlternatives,!a.dynamic&&
!a.fragments&&y.every(F=>!!F)?y.flatMap(F=>F):void 0)}else if(n==="id"){for(let l of Je(a))(typeof l=="string"||typeof l=="number")&&String(l)&&p("#"+l);t.idUnknown||=
a.dynamic||!!a.fragments}},mn=new Map,Wi=new Map,ct=t=>{let n=Wi.get(t);return n||Wi.set(t,n=Gt()),n},Ui=[],At=new Map,Gn=new Map,gn=new Set,Ki=new Set,Qt=(t,n,a=!1)=>{
if($n.add(t),n||gn.add(t),n&&a){let o=pn.get(t)??new Set;o.add(n),pn.set(t,o)}},Lt=(t,n,a)=>t.set(n,t.has(n)?He([t.get(n),a]):a);v.customPropertyWrites=$n;let Zt=(t,n)=>{
t.dynamic&&(v.customPropertyWrites="unknown");for(let a of xe(t))a.startsWith("--")&&(Qt(a),n&&!n.fragments&&ht.set(a,[...ht.get(a)??[],...xe(n)]))},zi=t=>{t.dynamic&&
(v.customPropertyWrites="unknown");for(let n of xe(t))try{vt.default.parse(n).walkDecls(a=>{a.prop.startsWith("--")&&(Qt(a.prop),t.fragments||ht.set(a.prop,[...ht.
get(a.prop)??[],a.value]))})}catch{v.customPropertyWrites="unknown"}},dt=t=>{kt=!0,zi(t)},qi=t=>{let n=t.parent;return!e.default.isVariableDeclaration(n)||!e.default.
isIdentifier(n.name)||j.exported(n)||n.initializer!==t||!e.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&e.default.NodeFlags.Const)?!1:j.references(
n).every(a=>{let o=a.parent;return(e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o))&&o.expression===a||e.default.isCallExpression(
o)&&o.arguments[0]===a&&!!$t(o)})},_n=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),$i=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[t]of c){let a=function(o){
if(e.default.isTypeNode(o))return;let p=fe(o,R);if(p&&qn(p.receiver)&&j.written(o)&&($e=!0,Vo(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(p.name??"")?dt(gi(o.parent)):v.customPropertyWrites="unknown"),p&&ji(p.receiver)){if(R.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.
Unknown)&&($e=!0,v.customPropertyWrites="unknown"),j.written(o)){let S=Ie(p.receiver)&&p.name!==void 0,E=qe(p.receiver)&&p.name==="style";!S&&!E&&($e=!0),Ze(p.receiver,
["Attr"])&&($e=!0,qn(p.receiver)||(v.customPropertyWrites="unknown"))}let y=e.default.isCallExpression(o.parent)&&o.parent.expression===o,F=R.getTypeAtLocation(
o);F.getCallSignatures().length&&!_n.has(p.name??"")&&!$i.has(p.name??"")&&($e=!0,Ze(p.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(v.customPropertyWrites="unknown")),!y&&F.getCallSignatures().length&&$i.has(p.name??"")&&(v.customPropertyWrites=
"unknown")}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.isCallExpression(o)||e.default.isNewExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&ji(o)){let y=o;for(;(e.default.isParenthesizedExpression(y.parent)||e.default.isAsExpression(y.
parent)||e.default.isNonNullExpression(y.parent))&&y.parent.expression===y;)y=y.parent;let F=y.parent,S=(e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F))&&F.expression===y,E=e.default.isCallExpression(F)&&F.arguments.includes(y)&&(()=>{let w=fe(F.expression,R),x=j.symbol(F.expression);return w&&_n.has(w.name??
"")&&Ze(w.receiver)||!!x&&_n.has(x.name)&&!!x.declarations?.some(A=>U.default.basename(A.getSourceFile().fileName)==="lib.dom.d.ts")})(),h=e.default.isCallExpression(
F)&&F.arguments[0]===y&&Ie(y)&&!!$t(F);!S&&!E&&!h&&!qi(y)&&($e=!0,v.customPropertyWrites="unknown")}if(p){let y=!!(R.getTypeAtLocation(p.receiver).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)),F=p.name,S=Ie(p.receiver),E=rt(p.receiver),h=qe(p.receiver);if(F&&(["setProperty","removeProperty"].includes(F)&&(S||
y)||["setStyle","removeStyle"].includes(F)&&(E||y)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(F)&&(h||E||y))&&!(e.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(v.customPropertyWrites="\
unknown"),S&&F===void 0&&(v.customPropertyWrites="unknown"),S){let x=p.receiver.parent;(!(e.default.isPropertyAccessExpression(x)||e.default.isElementAccessExpression(
x))||x.expression!==p.receiver)&&(v.customPropertyWrites="unknown")}}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Ie(o)){let y=o;for(;(e.default.isParenthesizedExpression(y.parent)||e.default.isAsExpression(y.
parent)||e.default.isNonNullExpression(y.parent))&&y.parent.expression===y;)y=y.parent;let F=y.parent;!((e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(
F))&&F.expression===y)&&!(e.default.isCallExpression(F)&&F.arguments[0]===y&&$t(F))&&!qi(y)&&(v.customPropertyWrites="unknown")}if(e.default.isCallExpression(o)){
let y=fe(o.expression,R);if(y){let F=y.name,S=y.receiver;Ze(S)&&R.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&($e=!0,v.customPropertyWrites=
"unknown");let E=!!(R.getTypeAtLocation(S).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown));if(F&&["setProperty","removeProperty"].includes(F)&&(Ie(
S)||E)&&Zt(j.evaluate(o.arguments[0]),F==="setProperty"&&Ie(S)?j.evaluate(o.arguments[1]):void 0),F&&["setStyle","removeStyle"].includes(F)&&(rt(S)||E)&&Zt(j.evaluate(
o.arguments[1]),F==="setStyle"&&rt(S)?j.evaluate(o.arguments[2]):void 0),F&&["setAttribute","removeAttribute"].includes(F)&&(qe(S)||rt(S)||E)){let h=j.evaluate(
o.arguments[rt(S)?1:0]);h.dynamic?v.customPropertyWrites="unknown":xe(h).includes("style")&&(F==="removeAttribute"?kt=!0:qe(S)||rt(S)?dt(j.evaluate(o.arguments[rt(
S)?2:1])):v.customPropertyWrites="unknown")}if(F&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(F)&&(qe(S)||E)){let h=j.evaluate(o.arguments[F===
"toggleAttribute"?0:1]);h.dynamic?v.customPropertyWrites="unknown":xe(h).includes("style")&&(F==="setAttributeNS"?qe(S)?dt(j.evaluate(o.arguments[2])):v.customPropertyWrites=
"unknown":kt=!0)}if(F&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(F)&&(qe(S)||E)&&(F==="removeAttributeNode"?kt=!0:v.customPropertyWrites=
"unknown"),F&&["insertRule","replaceSync","replace"].includes(F)&&Ze(S)&&($e=!0,v.customPropertyWrites="unknown",zi(j.evaluate(o.arguments[0]))),F&&Ze(S,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(F)&&($e=!0,F.startsWith("remove")?kt=!0:v.customPropertyWrites="unk\
nown"),F==="assign"&&cn(S)&&o.arguments[0]&&Ze(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&($e=!0,v.customPropertyWrites="unknown"),
F==="assign"&&cn(S)&&o.arguments[0]&&qe(o.arguments[0])){j.nativeIntact("Object")||(v.customPropertyWrites="unknown");for(let h of o.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(h)){v.customPropertyWrites="unknown";continue}for(let w of h.properties){if(!e.default.isPropertyAssignment(w)){v.customPropertyWrites=
"unknown";continue}let x=e.default.isComputedPropertyName(w.name)?Ge(w.name.expression,R):ce(w.name);x===void 0?v.customPropertyWrites="unknown":x==="style"&&dt(
j.evaluate(w.initializer))}}}if(F==="assign"&&cn(S)&&o.arguments[0]&&Ie(o.arguments[0])){let h=$t(o);if(!h)v.customPropertyWrites="unknown";else for(let w of h)
if(w.name==="cssText")dt(j.evaluate(w.value));else if(w.name.startsWith("--")){Qt(w.name);let x=j.evaluate(w.value);x.fragments||ht.set(w.name,[...ht.get(w.name)??
[],...xe(x)])}}}}e.default.isDeleteExpression(o)&&e.default.isElementAccessExpression(o.expression)&&Ie(o.expression.expression)&&Zt(j.evaluate(o.expression.argumentExpression));
let l=hi(o);if(l){let y=l.target,F=l.value,S=fe(y,R);S&&Ie(S.receiver)&&S.name?.startsWith("--")&&Zt({values:[S.name],dynamic:!1},F()),S?.name==="style"&&qe(S.receiver)&&
dt(F()),S?.name==="cssText"&&Ie(S.receiver)&&dt(F()),e.default.isPropertyAccessExpression(y)&&y.name.text==="cssText"&&(Ie(y.expression)||R.getTypeAtLocation(y.
expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&dt(F()),e.default.isElementAccessExpression(y)&&Ie(y.expression)&&Zt(j.evaluate(y.argumentExpression))}
e.default.forEachChild(o,a)};var Qo=a;if(!t.endsWith(".ts"))continue;let n=we.getSourceFile(t);n&&a(n)}let Hi=new Set,Jt=!1;function Xt(t,n=new Map,a,o=!1){let p=(0,te.parseTemplate)(
t,"custom-property-write-coverage");for(let h of p.styles)Hi.add(h);if((p.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(t))&&(Jt=!0),p.errors?.length){v.
customPropertyWrites="unknown";return}let l=new Set,y=a&&lt(a,R),F=y&&tt(y.expression,j),S=a?Ai(a,F):void 0;!o&&S?.incompleteModule&&($e=!0,v.customPropertyWrites=
"unknown");function E(h,w=[],x=!1){if(!h||typeof h!="object"||l.has(h))return;l.add(h);let A=Gt(),C=new Map,B=!1,I=!1,$=!1,Y=!1,G=typeof h.name=="string"&&h.name!==
"ng-container"&&h.name!=="ng-template",M=new Set;typeof h.name=="string"&&M.add(h.name);let D=(N,k)=>{Qt(N,a,o),Lt(C,N,k)},P=N=>{(N.dynamic||N.values.some(k=>typeof k!=
"string"))&&(B=!0,v.customPropertyWrites="unknown");for(let k of xe(N))try{vt.default.parse(k).walkDecls(H=>{H.prop.startsWith("--")&&D(H.prop,{values:[H.value],
dynamic:!1})})}catch{B=!0,v.customPropertyWrites="unknown"}};for(let N of G?h.attributes??[]:[]){if(N.name==="style"&&P({values:[N.value],dynamic:!1}),N.name===
"class")for(let k of N.value.split(/\s+/).filter(Boolean))M.add("."+k);N.name==="id"&&M.add("#"+N.value)}for(let N of G?h.inputs??[]:[]){if(N.type===2?Hn(A,"cla\
ss."+N.name,Qe(N.value,n)):["class","ngClass","id"].includes(N.name)&&Hn(A,N.name,Qe(N.value,n),Mo.get((N.value.ast??N.value).constructor)==="LiteralMap"),N.type===
3&&N.name.startsWith("--")){let k=Qe(N.value,n);D(N.name.replace(/^--%NS%/,"--"),{...k,values:k.values.map(H=>typeof H=="number"&&N.unit?`${H}${N.unit}`:H)})}else if(N.
name==="style")B=!0,v.customPropertyWrites="unknown",P(Qe(N.value,n));else if(N.name==="ngStyle"){B=!0,v.customPropertyWrites="unknown";let k=Qe(N.value,n);(k.dynamic||
!k.values.length||k.values.some(H=>!H||typeof H!="object"||Array.isArray(H)))&&(B=!0,v.customPropertyWrites="unknown");for(let H of k.values)if(H&&typeof H=="ob\
ject"&&!Array.isArray(H))for(let[le,Oe]of Object.entries(H))le.startsWith("--")&&D(le,Bt(Oe))}(N.name==="class"||N.name==="ngClass"||N.type===2)&&($=!0),N.name===
"id"&&(Y=!0),I=$||Y}let W={selectors:M,values:C,uncertainStyles:B,uncertainClasses:I,unknownClassNames:$,unknownId:Y,ancestors:w,bindings:A,hostDetached:x};if(a){
if(o){Yt(ct(a),A);let N=Ct.get(a)??new Map;for(let[k,H]of C)Lt(N,k,H);Ct.set(a,N)}else if(G){let N=Ht.get(a)??[];N.push(W),Ht.set(a,N)}}if(!o&&a&&h.attributes&&
h.inputs){let N=[...Di(h,S).matches];N.some(H=>H.ownership==="application"&&H.inspection==="outside")&&($e=!0,v.customPropertyWrites="unknown",W.uncertainStyles=
W.uncertainClasses=W.unknownClassNames=W.unknownId=!0);let k=N.filter(H=>H.node&&S?.declarations.has(H)&&!(H.ownership==="application"&&H.inspection==="outside"));
G&&k.length&&Ui.push({owner:a,subject:W,matches:k,values:C,selectors:M,state:A})}let V=h.tagName==="ng-template"?[]:G?[...w,W]:w,K=x||h.tagName==="ng-template";
for(let N of["children","branches","cases","nodes"])if(Array.isArray(h[N]))for(let k of h[N])E(k,V,K);for(let N of["empty","placeholder","loading","error"])h[N]&&
E(h[N],V,K)}for(let h of p.nodes)E(h)}let Yn=new Map,Gi=new Set,hn=new Set,Yo=(t,n)=>{try{(n?ui.default.parse(t):vt.default.parse(t)).walkAtRules("property",a=>{
hn.add(a.params.trim())})}catch{}},yn=!1,_i=(t,n=!1,a=!1)=>{if(a&&Gi.add(t),Yn.has(t))return;let o=[];try{let p=n?ui.default.parse(t):vt.default.parse(t);n&&p.walkAtRules(
l=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(l.name)&&(yn=!0)}),p.walkDecls(l=>{if(!l.prop.startsWith("--"))return;/\$|#\{/.
test(l.prop)&&(yn=!0);let y=l.parent?.type==="rule"?l.parent.selector:void 0,F=!0;for(let E=l.parent?.parent;E&&E.type!=="root";E=E.parent)(E.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(E.name))&&(F=!1);let S=F?y?.split(",").map(E=>E.trim()).filter(E=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(E)&&!!E)??[]:[];S.length||o.push({name:l.prop});
for(let E of S)o.push({name:l.prop,value:l.value,selector:E})}),p.walkAtRules("property",l=>{o.push({name:l.params.trim()}),hn.add(l.params.trim())})}catch{yn=!0}
Yn.set(t,o)},Fn=new Set,Pt=new Set,Dt=new Set,en=new Set;for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=we.getSourceFile(t);if(a)for(let o of Wt(a)){let p=lt(
o,R);if(!p)continue;dn.add(o);let l=(w,x)=>{Qt(w,o,!0);let A=Ct.get(o)??new Map;Lt(A,w,x),Ct.set(o,A)};for(let w of o.members)for(let x of St(w)){if(!e.default.
isCallExpression(x.expression))continue;let A=We(x.expression.expression,a,R);if(A!=="HostBinding"){if(!A&&R.getTypeAtLocation(x.expression.expression).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)){v.customPropertyWrites="unknown";let G=ct(o);G.classesUnknown=G.idUnknown=!0}continue}let C=yi(x.expression,w);if(C.
dynamic){v.customPropertyWrites="unknown";let G=ct(o);G.classesUnknown=G.idUnknown=!0}let B=e.default.isPropertyDeclaration(w)?j.declarationValue(w):{values:[],
dynamic:!0},I=[...new Set(xe(C))],$=ct(o),Y=[];for(let G of I){let M=G,D=I.length>1?Gt():$;if(Hn(D,M,B),Y.push(D),M.startsWith("style.--")){let[P,W]=M.slice(6).
split(".");l(P,{...B,dynamic:B.dynamic||C.dynamic||I.length>1,values:B.values.map(V=>typeof V=="number"&&W?`${V}${W}`:V)})}else if(M==="style"){v.customPropertyWrites=
"unknown";for(let P of xe(B))try{vt.default.parse(P).walkDecls(W=>{W.prop.startsWith("--")&&l(W.prop,{values:[W.value],dynamic:!1})})}catch{v.customPropertyWrites=
"unknown"}}}I.length>1&&Y.some(G=>G.selectors.size||G.classesUnknown||G.idUnknown)&&($.keyAlternatives??=[]).push(Y)}let y=tt(p.expression,j);if(!y){v.customPropertyWrites=
"unknown";continue}let F=new Map;for(let w of o.members){let x=ce(w.name);x&&e.default.isPropertyDeclaration(w)&&w.initializer?F.set(x,w.initializer):x&&e.default.
isMethodDeclaration(w)&&e.default.isIdentifier(w.name)&&F.set(x,w.name)}let S=y.get("template");if(S){let w=j.evaluate(S);w.dynamic&&(v.customPropertyWrites="un\
known");for(let x of xe(w))Xt(x,F,o)}let E=y.get("templateUrl");if(E){let w=j.evaluate(E);w.dynamic&&(v.customPropertyWrites="unknown");for(let x of xe(w)){let A=await Un(
t,x);A?(Ki.add(A.file),Xt(A.text,F,o)):v.customPropertyWrites="unknown"}}let h=y.get("host");if(h){let w=j.evaluate(h);if(w.dynamic){v.customPropertyWrites="unk\
nown";let x=ct(o);x.classesUnknown=x.idUnknown=!0}for(let x of w.values)if(x&&typeof x=="object"&&!Array.isArray(x))for(let[A,C]of Object.entries(x)){if((A==="c\
lass"||A==="id")&&typeof C!="string"){let B=ct(o);A==="class"?B.classesUnknown=!0:B.idUnknown=!0}if((A==="class"||A==="id")&&typeof C=="string"){let B=mn.get(o)??
new Set;if(A==="class")for(let I of C.split(/\s+/).filter(Boolean))B.add("."+I);else C&&B.add("#"+C);mn.set(o,B)}A==="style"&&Xt(`<div style="${String(C).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,F,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(A)&&typeof C=="string"&&Xt(`<div ${A}="${C.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,F,o,!0)}}}}for(let[t,n]of c)t.endsWith(".html")&&!Ki.has(t)&&Xt(n);for(let t of Ui){let n=new Map;for(let o of t.
matches)for(let p of mn.get(o.node)??[])t.selectors.add(p);for(let o of t.matches)if(o.kind==="directive")for(let[p,l]of Ct.get(o.node)??[])Lt(n,p,{...l,dynamic:!0,
classDomain:void 0});let a=Gt();Yt(a,t.state);for(let o of t.matches)Yt(a,ct(o.node));Object.assign(t.state,a);for(let o of t.matches){let p=new Map;for(let[y,F]of t.
values)Lt(p,y,{...F,dynamic:!0,classDomain:void 0});for(let[y,F]of n)Lt(p,y,F);let l=At.get(o.node)??[];l.push({id:{},values:p,selectors:new Set(t.selectors),state:a,
parent:t.owner,subject:t.subject}),At.set(o.node,l)}n.size&&Gn.set(t.values,n)}if(kt)for(let t of $n)gn.add(t);let Yi=t=>!!t&&!t.dynamic&&t.values.length>0&&Pe(
t.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),Nt=t=>Je(
t).filter(n=>typeof n=="string"||typeof n=="number").map(String),tn=t=>t?Pe(t.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!t.
fragments||Nt(t).includes(n)||!Oo.test(n)):[];for(let t of dn){let n=[],a={selectors:[":host"],host:!0};for(let[l,y]of Ct.get(t)??[])n.push({name:l,selector:":h\
ost",origin:a,values:tn(y),fragments:y.fragments,wholeValues:Nt(y),complete:!$e&&Yi(y)&&!(At.get(t)??[]).some(F=>F.values.has(l))&&!gn.has(l)&&[...pn.get(l)??[]].
every(F=>F===t)});let o=Ht.get(t)??[],p=new Set(o.flatMap(l=>[...l.selectors]));for(let l of p){let y=o.filter(S=>S.selectors.has(l)||S.uncertainClasses&&(l.startsWith(
".")||l.startsWith("#"))),F=new Set(y.flatMap(S=>[...S.values.keys()]));for(let S of F){let E=!$e&&y.length>0&&y.every(h=>!h.uncertainStyles&&!h.uncertainClasses&&
Yi(h.values.get(S)))&&!gn.has(S)&&!pn.get(S)?.size;for(let h of y){let w=h.values.get(S);n.push({name:S,selector:l,values:tn(w),complete:E,fragments:w?.fragments,
wholeValues:w?Nt(w):[],subjectSelectors:[...h.selectors],partialSubject:!0,subjectClassesUnknown:h.unknownClassNames,subjectIdUnknown:h.unknownId,subjectId:h.values,
origin:{subjectId:h.values,selectors:[...h.selectors]}})}}}for(let l of o)for(let y of l.ancestors)for(let[F,S]of[...y.values,...Gn.get(y.values)??[]])for(let E of l.
selectors)n.push({name:F,selector:E,values:tn(S),fragments:S.fragments,wholeValues:Nt(S),complete:!1,subjectSelectors:[...l.selectors],partialSubject:!0,subjectClassesUnknown:l.
unknownClassNames,subjectIdUnknown:l.unknownId,subjectId:l.values,inherited:!0,origin:{subjectId:y.values,selectors:[...y.selectors]}});for(let l of o)for(let[y,
F]of Gn.get(l.values)??[])for(let S of l.selectors)n.push({name:y,selector:S,values:tn(F),fragments:F.fragments,wholeValues:Nt(F),complete:!1,subjectSelectors:[
...l.selectors],subjectId:l.values,origin:{subjectId:l.values,selectors:[...l.selectors]}});Bi.set(t,n)}for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=we.
getSourceFile(t);if(a)for(let o of Wt(a)){let p=lt(o,R);if(p?.kind!=="component")continue;let l=tt(p.expression,j),y=Kn(l?.get("encapsulation"));(y==="scoped"||
y==="shadow")&&Fn.add(o),y!=="unknown"&&Pt.add(o),y==="shadow"&&Dt.add(o),y==="unknown"&&en.add(o),y==="unknown"&&Ne(t,n,l.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let F=new Set;un.set(o,F);let S=[];Mn.set(o,S);let E=(w,x=!1)=>{S.push(
{css:w,scss:x}),Yo(w,x),y==="global"&&_i(w,x,!0);for(let A of(0,ve.collectLocalClasses)(w,x))F.add(A),y==="global"&&nt.add(A)},h=l?.get("styles");if(re&&h&&j.evaluate(
h).dynamic&&(Jt=!0),h)for(let w of gt(h))!Q(r,w.expression.getSourceFile().fileName)&&await Wn(w.expression.getSourceFile().fileName)&&E(w.value);for(let w of["\
styleUrl","styleUrls"]){let x=l?.get(w);if(x){re&&j.evaluate(x).dynamic&&(Jt=!0);for(let A of xe(j.evaluate(x))){let C=await Un(t,A);if(!C){Jt=!0;continue}Ii.set(
C.file,C.text),(y==="global"?jn:On).add(C.file),E(C.text,C.file.endsWith(".scss"))}}}}}for(let[t,n]of c)if(/\.(css|scss)$/.test(t)&&(!On.has(t)||jn.has(t))){_i(
n,t.endsWith(".scss"));for(let a of(0,ve.collectLocalClasses)(n,t.endsWith(".scss")))nt.add(a)}for(let t of jn)for(let n of(0,ve.collectLocalClasses)(Ii.get(t),
t.endsWith(".scss")))nt.add(n);for(let t of un.values())for(let n of nt)t.add(n);let bn=re&&U.default.resolve(u,re.sourceRoot),Qn=re&&bn!==void 0?ko(re,new Map(
[...c].filter(([t])=>/\.(css|scss)$/.test(t)).map(([t,n])=>[jt(u,t),n])),[...Hi,...[...Mn.values()].flatMap(t=>t.map(n=>n.css))],v.customPropertyWrites,hn,!Jt&&
i.source_roots.some(t=>Q(U.default.resolve(u,t),bn))):void 0,Qi=new Map,Zi=new Map,Ji=(t,n)=>{if(!t.parent)return!0;if(!(t.subject?.hostDetached||en.has(t.parent)))
return Dt.has(t.parent)?n:(n?Zi:Qi).get(t.parent)};for(let t of[!1,!0]){let n=t?Zi:Qi,a=!0;for(;a;){a=!1;for(let o of dn){if(n.has(o))continue;let p=(At.get(o)??
[]).map(y=>Ji(y,t)),l=p.every(y=>y===!0)?!0:p.every(y=>y===!1)?!1:void 0;l!==void 0&&(n.set(o,l),a=!0)}}}let Xi=new Set,eo=new WeakMap,vn=(t,n,a)=>{if(n.keyAlternatives?.
length){let S=eo.get(n.selectors);if(S)return S.flatMap(h=>vn(t,h,a));let E=[{...n,keyAlternatives:void 0}];for(let h of n.keyAlternatives){let w=[],x=!1;for(let A of E)
for(let C of h){if(w.length>=128){x=!0;continue}let B=Gt();Yt(B,A),Yt(B,C),B.keyBranch={},w.push(B)}if(E=w,x&&(v.customPropertyWrites="unknown",!Xi.has(a))){let A=a.
getSourceFile();Ne(A.fileName,A.text,a.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
Xi.add(a)}}return eo.set(n.selectors,E),E.flatMap(h=>vn(t,h,a))}let o=[...t],p=new Set([...o,...n.selectors]),l=o.filter(S=>S.startsWith(".")),y=n.classAlternatives?.
map(S=>({classes:new Set([...S,...l]),identity:S})),F=[...p].filter(S=>S.startsWith("#"));return(y?.length?y:[void 0]).flatMap(S=>(F.length>1?F:[void 0]).map(E=>{
let h=[...p].filter(x=>(!S||!x.startsWith(".")||S.classes.has(x))&&(!E||!x.startsWith("#")||x===E)),w=new Set([...n.optional].filter(x=>h.includes(x)));if([...w].
some(x=>x.startsWith(".")))for(let x of h)x.startsWith(".")&&w.add(x);if([...w].some(x=>x.startsWith("#")))for(let x of h)x.startsWith("#")&&w.add(x);return{selectors:h,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...w],classBranch:S?.identity,idBranch:E,keyBranch:n.keyBranch}}))},
It=new Map;function to(t,n=[]){let a=It.get(t);if(a)return a;let o=new Set(mn.get(t)),p=At.get(t),l=(Pi.get(t)??[new te.CssSelector]).map(E=>{let h=new Set;E.element&&
h.add(E.element);for(let w of E.classNames)h.add("."+w);for(let w=0;w<E.attrs.length;w+=2)E.attrs[w]==="id"&&E.attrs[w+1]&&h.add("#"+E.attrs[w+1]);return{id:{owner:t,
selector:E},values:new Map,selectors:h,state:ct(t)}}),y=128,S=(p?.length?p.every(E=>E.parent===t)?[...l,...p]:p:l).flatMap(E=>{let h=vn([...o,...E.selectors],E.
state,t),w=Math.min(32,Math.floor(y/h.length)),x=E.parent&&E.subject&&n.length<8&&![...n,t].includes(E.parent),A=x?to(E.parent,[...n,t]):[],C=A.filter(I=>I.depth<
8).slice(0,w),B=!!E.parent&&(!x||C.length<A.length);return y=Math.max(0,y-C.length*h.length),(C.length?C:[void 0]).flatMap(I=>h.map($=>{let Y=I||h.length>1?{application:E.
id,parent:I?.id,variant:$}:E.id,G=M=>E.subject?.hostDetached||E.parent&&en.has(E.parent)?void 0:E.parent&&Dt.has(E.parent)?M:I?M?I.facts.sharedStyles:I.facts.documentStyles:
Ji(E,M);return{id:Y,owner:t,depth:I?I.depth+1:0,values:E.values,facts:{...$,applicationId:Y,host:!0,selectors:[":host",...$.selectors],documentStyles:G(!1),sharedStyles:G(
!0),untrackedSupply:B||!E.subject?.hostDetached&&I?.facts.untrackedSupply},parent:I&&E.subject?{context:I,subject:E.subject}:void 0}}))});return It.set(t,S),S}for(let t of dn)
to(t);let no=(t,n)=>{let a=t.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(a.filter(o=>o.startsWith("#"))).size<=1&&a.length>0&&a.every(o=>n.selectors.includes(
o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},io=new Map;function Zn(t){let n=io.get(t);if(n)return n;let a=new Map;for(let o of Ht.
get(t.owner)??[]){let p=vn(o.selectors,o.bindings,t.owner);a.set(o.values,p.map(l=>({...l,applicationId:t.id,hostDetached:o.hostDetached,documentStyles:o.hostDetached||
en.has(t.owner)?void 0:Dt.has(t.owner)?!1:t.facts.documentStyles,sharedStyles:o.hostDetached||en.has(t.owner)?void 0:Dt.has(t.owner)?!0:t.facts.sharedStyles,subjectId:p.
length>1?{node:o.values,variant:l}:o.values})))}for(let o of Ht.get(t.owner)??[]){let p=o.ancestors.flatMap(l=>a.get(l.values)??[]);for(let l of a.get(o.values)??
[])l.nativeAncestors=p}return io.set(t,a),a}let oo=new Map,so=t=>{if(!t.parent)return[];let{context:n,subject:a}=t.parent;return(Zn(n).get(a.values)??[]).filter(
o=>o.keyBranch===t.facts.keyBranch&&(!o.classBranch||!t.facts.classBranch||o.classBranch===t.facts.classBranch)&&(!o.idBranch||!t.facts.idBranch||o.idBranch===t.
facts.idBranch))},Jn=t=>{let n=oo.get(t);return n||(n=Sn("",t.owner,Fn.has(t.owner),[t]),oo.set(t,n)),n},Xn=new Map,ao=new Map,ro=new Map;for(let t of It.values())
for(let n of t)if(n.parent){let{context:a}=n.parent,o;if(n.facts.supply=p=>(o||(o=so(n).map(y=>(0,ve.customPropertyResolver)(Jn(a),y,"incoming"))),{complete:!1,
candidates:o.map(y=>y(p)).flatMap(y=>y.candidates)}),Pt.has(n.owner))for(let p of so(n)){if(p.sharedStyles!==!0)continue;let l=Xn.get(p)??[];l.push(n),Xn.set(p,
l),p.sameHost=y=>({complete:!1,candidates:l.flatMap(F=>{let S=ao.get(F);return S||(S=(0,ve.customPropertyResolver)(Jn(F),F.facts,"own"),ao.set(F,S)),S(y).candidates})})}}
for(let[t,n]of At)if(Pt.has(t)){for(let a of n)if(a.parent&&a.subject)for(let o of It.get(a.parent)??[])for(let p of Zn(o).get(a.subject.values)??[])Xn.get(p)?.
some(l=>l.owner===t)||(p.untrackedSupply=!0)}function Sn(t,n,a=!1,o){let p=[...Yn].filter(([I])=>I!==t).flatMap(([I,$])=>$.map(Y=>({...Y,shared:Gi.has(I)}))),l=new Set(
p.map(I=>I.name)),y=yn||v.customPropertyWrites==="unknown"?"unknown":new Set([...v.customPropertyWrites??[],...l]),F=[],S=[],E=[],h=new Set,w=new Map,x=!n||!a&&
Pt.has(n),A=o??(n&&!x?It.get(n)??[]:[...It.values()].flat()),C=(I,$)=>!!n&&$.owner===n||(n?I.sharedStyles:I.documentStyles)===!0;for(let I of A){let $=I.id,Y=I.
facts,G=Zn(I),M=C(Y,I);if(!M&&![...G.values()].some(P=>P.some(W=>C(W,I))))continue;S.push(Y),M&&(!n||I.owner===n)&&h.add(Y);let D=a?{applicationId:$,host:!0,selectors:[
":host"]}:Y;for(let P of Bi.get(I.owner)??[]){let W=P.subjectId?G.get(P.subjectId)??[void 0]:[void 0];for(let V of W){if(V?!C(V,I):!M)continue;let K=P.origin?.host?
[D]:P.origin?.subjectId===P.subjectId&&V?[V]:P.origin?.subjectId?G.get(P.origin.subjectId)??[P.origin]:[P.origin];for(let N of K)F.push({...P,applicationId:$,subjectId:V?.
subjectId??P.subjectId,subjectSelectors:V?.selectors??P.subjectSelectors,subjectClassesUnknown:V?.subjectClassesUnknown??P.subjectClassesUnknown,subjectIdUnknown:V?.
subjectIdUnknown??P.subjectIdUnknown,subjectOptionalSelectors:V?.subjectOptionalSelectors??P.subjectOptionalSelectors,complete:P.complete&&!l.has(P.name)&&(!V||
!V.subjectClassesUnknown&&!V.subjectIdUnknown&&!V.subjectOptionalSelectors?.length),origin:N?{...N,applicationId:$}:void 0})}}if(M)for(let[P,W]of I.values)F.push(
{name:P,selector:":host",applicationId:$,origin:D,incomingHost:!0,values:tn(W),fragments:W.fragments,wholeValues:Nt(W),complete:!1});for(let P of G.values())for(let W of P)
if(C(W,I)){E.push(W),I.owner!==n&&!W.hostDetached&&Pt.has(I.owner)&&w.set(W,V=>{let K=ro.get(I);return K||(K=(0,ve.customPropertyResolver)(Jn(I),I.facts),ro.set(
I,K)),K(V)});for(let V of p)if((V.shared?W.sharedStyles:W.documentStyles)===!0&&V.selector&&V.value!==void 0&&no(V.selector,W))for(let K of W.selectors)F.push({
name:V.name,selector:K,values:[V.value],applicationId:$,complete:!1,subjectSelectors:W.selectors,subjectClassesUnknown:W.subjectClassesUnknown,subjectIdUnknown:W.
subjectIdUnknown,subjectOptionalSelectors:W.subjectOptionalSelectors,subjectId:W.subjectId,origin:W})}if(M)for(let P of p)(P.shared?Y.sharedStyles:Y.documentStyles)===
!0&&P.selector&&P.value!==void 0&&no(P.selector,Y)&&F.push({name:P.name,selector:":host",applicationId:$,origin:D,values:[P.value],complete:!1})}if(!n)for(let I of p)
I.selector&&I.value!==void 0&&F.push({name:I.name,selector:I.selector,values:[I.value],complete:!1});let B=bn&&n&&Q(bn,n.getSourceFile().fileName)&&Pt.has(n)&&!Dt.
has(n);return{...v,documentProperties:B?Qn?.lookup:void 0,customPropertyWrites:y,customPropertyValues:n?ht:v.customPropertyValues,registeredCustomProperties:hn,
scopedCustomProperties:F,componentStyles:a,hostSubjects:S,hostConsumers:h,nativeSubjects:E,hostInheritance:w,siblingStyles:n?Mn.get(n)?.filter(I=>I.css!==t):void 0}}
for(let[t,n]of[...c]){let o=function(h,w,x,A=nt){let C=j.evaluate(w),B=xe(C),I=L(t,n,h.getStart());for(let $ of B)$==="style"?Ae(j.evaluate(x),"css","style",I,"",
v,A):$==="class"?Ae(j.evaluate(x),"class","class",I,"",v,A):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes($)&&Ae(j.evaluate(x),"style",$,I);C.dynamic&&Ne(t,n,h.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},p=function(h){return e.default.isPropertyAccessExpression(h)&&h.name.text==="style"&&!!(R.getTypeAtLocation(h).flags&(e.default.TypeFlags.
Any|e.default.TypeFlags.Unknown))},l=function(h,w,x){let A=R.getNonNullableType(R.getTypeAtLocation(w));R.getPropertyOfType(A,"finished")?.declarations?.some(B=>{
let I=B.getSourceFile().fileName;return e.default.isInterfaceDeclaration(B.parent)&&B.parent.name.text==="Animation"&&U.default.basename(I)==="lib.dom.d.ts"&&ue.
some($=>Q($,I))})&&(x&&R.getTypeAtLocation(x).flags&(e.default.TypeFlags.Null|e.default.TypeFlags.Undefined)||(s++,T(Ye(L(t,n,h.getStart()),"unresolved","warnin\
g","Review how DOM animation completion is used. The callback or following code may only update presentation.","Verify save and approval outcomes independently \
of animation completion, cancellation and reduced motion."))))},y=function(h,w,x){let A=fe(ze(w),R);A?.name==="finished"&&l(h,A.receiver,x)},F=function(h){let w=ze(
h.expression),x=fe(w,R);if(!x)return;let{name:A,receiver:C}=x;A==="then"&&h.arguments[0]&&y(h,C,h.arguments[0]),A==="addEventListener"&&h.arguments[0]&&h.arguments[1]&&
Ge(h.arguments[0],R)==="finish"&&l(h,C,h.arguments[1]),A==="animate"&&h.arguments[1]&&Vi(C)&&Go(h.arguments[1],L(t,n,h.getStart()))},S=function(h,w=nt){if(e.default.
isClassDeclaration(h)&&(w=un.get(h)??nt),e.default.isAwaitExpression(h)&&y(h,h.expression),e.default.isCallExpression(h)&&F(h),e.default.isBinaryExpression(h)&&
[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.SyntaxKind.AmpersandAmpersandEqualsToken].
includes(h.operatorToken.kind)){let A=fe(ze(h.left),R);A?.name==="onfinish"&&l(h,A.receiver,h.right)}let x=hi(h);if(x){let A=x.target,C=x.value;if(Ie(A))Ae(C(),
"css","style",L(t,n,h.getStart()));else if(e.default.isPropertyAccessExpression(A)&&Ie(A.expression))Ae(C(),A.name.text==="cssText"?"css":"style",A.name.text.replace(
/[A-Z]/g,B=>"-"+B.toLowerCase()),L(t,n,h.getStart()));else if(e.default.isElementAccessExpression(A)&&Ie(A.expression)){let B=j.evaluate(A.argumentExpression),I=xe(
B);for(let $ of new Set(I))Ae(C(),$==="cssText"?"css":"style",$,L(t,n,h.getStart()));(B.dynamic||!I.length)&&Ne(t,n,h.getStart(),"Dynamic DOM style property can\
not be fully resolved; known names were inspected.")}else(e.default.isPropertyAccessExpression(A)||e.default.isElementAccessExpression(A))&&p(A.expression)&&Ne(
t,n,h.getStart(),"DOM style target type is unavailable; this style assignment requires manual review.")}if(e.default.isCallExpression(h)&&fe(h.expression,R)){let A=fe(
h.expression,R),C=A.receiver,B=A.name,I=$t(h);if(I)for(let $ of I)Ae(j.evaluate($.value),$.name==="cssText"?"css":"style",$.name.replace(/[A-Z]/g,Y=>"-"+Y.toLowerCase()),
L(t,n,h.getStart()));if(B&&["insertRule","replaceSync","replace"].includes(B)&&Ze(C)&&Ae(j.evaluate(h.arguments[0]),"css","style",L(t,n,h.getStart())),B==="setA\
ttributeNS"&&qe(C)&&o(h,h.arguments[1],h.arguments[2],w),B==="setAttribute"&&(qe(C)?o(h,h.arguments[0],h.arguments[1],w):rt(C)&&o(h,h.arguments[1],h.arguments[2],
w)),B==="setProperty"&&Ie(C)){let $=j.evaluate(h.arguments[0]),Y=xe($);for(let G of new Set(Y))Ae(j.evaluate(h.arguments[1]),"style",G,L(t,n,h.getStart()));($.dynamic||
!Y.length)&&Ne(t,n,h.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}if(B==="setProperty"&&!Ie(C)&&p(C)&&Ne(t,n,h.
getStart(),"DOM style target type is unavailable; this setProperty call requires manual review."),B==="setStyle"&&rt(C)){let $=j.evaluate(h.arguments[1]),Y=xe($);
for(let G of new Set(Y))Ae(j.evaluate(h.arguments[2]),"style",G,L(t,n,h.getStart()));($.dynamic||!Y.length)&&Ne(t,n,h.getStart(),"Dynamic Renderer2 style proper\
ty cannot be fully resolved; known names were inspected.")}B&&["setOption","setPaintProperty"].includes(B)&&Ne(t,n,h.getStart(),"Styling inside an external rend\
ering engine requires manual review.")}e.default.forEachChild(h,A=>S(A,w))};var vs=o,Ss=p,xs=l,ws=y,Es=F,Qo=S;if(!t.endsWith(".ts"))continue;let a=we.getSourceFile(
t);if(a){for(let h of Wt(a)){let w=lt(h,R);if(!w)continue;let x=un.get(h)??nt,A=Ln(w.expression),C=tt(A,j);if(!C){Ne(t,n,w.expression.getStart(),"Angular decora\
tor metadata cannot be resolved statically.");continue}e.default.isObjectLiteralExpression(A)&&A.properties.some(D=>!e.default.isShorthandPropertyAssignment(D)&&
(!e.default.isPropertyAssignment(D)||!ce(D.name)))&&Ne(t,n,w.expression.getStart(),"Angular metadata includes unsupported spread or computed fields.");let B=new Map;
for(let D of h.members){let P=ce(D.name);P&&e.default.isPropertyDeclaration(D)&&D.initializer?B.set(P,D.initializer):P&&e.default.isMethodDeclaration(D)&&e.default.
isIdentifier(D.name)&&B.set(P,D.name)}let I=(D,P=new Set)=>{if(P.has(D)){Ne(t,n,D.getStart(),"Cyclic Angular import metadata cannot be resolved.");return}if(P=new Set(
P).add(D),e.default.isArrayLiteralExpression(D)){for(let k of D.elements)I(e.default.isSpreadElement(k)?k.expression:k,P);return}let W=wi(D);if(W){I(W,P);return}
let V=zt(j.symbol(D)),K=V?.valueDeclaration??V?.declarations?.[0],N=Ei(K);if(N){I(N,P);return}K&&e.default.isClassDeclaration(K)&&(lt(K,R)||Vn(K)||Si(K)||K.members.
some(k=>["\u0275cmp","\u0275dir","\u0275mod"].includes(ce(k.name)??"")))||T(Ye(L(t,n,D.getStart()),"unresolved","warning","Imported Angular declaration/module m\
etadata is unavailable; attribute directive coverage is incomplete.",Rn))},$=C.get("imports");$&&I($);let Y=Ai(h,C);w.kind==="component"&&Y.incompleteModule&&T(
Ye(L(t,n,($??C.get("standalone")??w.expression).getStart()),"source-error","error","Angular NgModule scope is incomplete, so directive coverage cannot be establ\
ished.","Include the declaring module in checks.source_roots and use statically resolvable NgModule imports and exports."));let G=C.get("selector");G&&j.evaluate(
G).dynamic&&Ne(t,n,G.getStart(),"Angular selector cannot be fully resolved.");for(let D of["template","styles","templateUrl","styleUrl","styleUrls"]){let P=C.get(
D);if(!P)continue;let W=j.evaluate(P);W.dynamic&&Ne(t,n,P.getStart(),`Angular ${D} cannot be fully resolved.`);for(let V of xe(W))if(D==="template"){let K=qt(P,
V),N=K?.getSourceFile();if(N&&(Q(r,N.fileName)||!await Wn(N.fileName)))continue;ln(N?.fileName??t,N?.text??n,V,P.getStart(),B,Y,K?Ri(K):void 0,x,h)}else if(D!==
"styles"){let K=await Un(t,V);if(K)if(D==="templateUrl")ln(K.file,K.text,K.text,0,B,Y,void 0,x,h);else{let N=`${K.file}:${t}:${h.getStart()}`;Ni.has(N)||(Ni.add(
N),(0,ve.checkCSS)(K.text,L(K.file,K.text),Sn(K.text,h,Fn.has(h)),K.file.endsWith(".scss")))}}if(D==="styles")for(let V of gt(P)){let K=V.expression.getSourceFile();
if(Q(r,K.fileName)||!await Wn(K.fileName))continue;let N=qt(V.expression,V.value),k=N?.getStart()??V.expression.getStart(),H=`${K.fileName}:${k}:${V.value}:${t}\
:${h.getStart()}`;if(Mi.has(H))continue;Mi.add(H);let le=N?Ri(N):void 0,Oe={...Sn(V.value,h,Fn.has(h)),emit:_e=>{let ge=_e;if(le){let Vt=V.value.split(`
`).slice(0,_e.line-1).reduce((Re,xn)=>Re+xn.length+1,0)+_e.column-1,et=K.text.slice(0,le(Vt));ge={..._e,line:et.split(`
`).length,column:et.length-et.lastIndexOf(`
`)}}v.emit(V.fragments&&ge.rule==="parse-error"?{...ge,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+ge.message}:ge)}};
(0,ve.checkCSS)(V.value,N?L(K.fileName,V.value):L(K.fileName,K.text,k),Oe)}}let M=C.get("host");if(M){let D=j.evaluate(M);D.dynamic&&Ne(t,n,M.getStart(),"Angula\
r host metadata cannot be fully resolved.");for(let P of D.values)if(P&&typeof P=="object"&&!Array.isArray(P))for(let[W,V]of Object.entries(P)){let K=L(t,n,M.getStart());
W==="class"?Ae({values:[V],dynamic:V===Ee},"class","",K,"",v,x):W==="style"?Ae({values:[V],dynamic:V===Ee},"css","",K,"",v,x):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test(W)&&(typeof V=="string"?ln(t,n,`<div ${W}="${V.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,M.getStart(),B,Y,void 0,x,h,!0):Ne(t,n,M.getStart(),
`Cannot resolve host binding ${W}.`))}}for(let D of h.members)for(let P of St(D)){if(!e.default.isCallExpression(P.expression))continue;let W=We(P.expression.expression,
a,R);if(W!=="HostBinding"){!W&&R.getTypeAtLocation(P.expression.expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&Ne(t,n,D.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let V=yi(P.expression,D),K=L(t,n,D.getStart());(V.dynamic||!V.values.
length)&&Ne(t,n,D.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let N of new Set(xe(V))){let k=N;if(k==="class"||
k==="style"||k.startsWith("style.")||k.startsWith("class."))if(k.startsWith("class.")){let H=e.default.isPropertyDeclaration(D)&&D.modifiers?.some(le=>le.kind===
e.default.SyntaxKind.ReadonlyKeyword)?j.evaluate(D.initializer):void 0;(!H||H.dynamic||H.values.some(it))&&(0,ve.checkClasses)(k.slice(6),K,v,x)}else if(e.default.
isPropertyDeclaration(D)){let[H,le]=k.startsWith("style.")?k.slice(6).split("."):["",""];Ae(j.declarationValue(D),k==="class"?"class":k==="style"?"css":"style",
H,K,le,v,x)}else Ne(t,n,D.getStart(),`Computed HostBinding ${k} cannot be resolved.`)}}}S(a)}}for(let[t,n]of c)if(!rn.has(t)&&(t.endsWith(".html")&&ln(t,n,n,0),
/\.(css|scss)$/.test(t))){let a=Sn(n);Qn?.partials.has(jt(u,t))&&!On.has(t)&&(a.documentProperties=Qn.lookup),(0,ve.checkCSS)(n,L(t,n),a,t.endsWith(".scss"))}if(q)
for(let[t,n]of c){if(!t.endsWith(".ts"))continue;let a=we.getSourceFile(t);a&&q.typescript(a,R,Z(t,n,n,o=>o),pi)}let ei=new Set;for(let t of i.exceptions){let n=d.
filter(a=>a.file===t.file&&a.rule===t.rule&&(a.rule.startsWith("i18n-")?a.source===t.source:a.source.includes(t.source))&&(t.line===void 0||a.line===t.line)&&(t.
column===void 0||a.column===t.column));if(!(0,Le.isExceptableRule)(t.rule)||n.length!==1||ei.has(n[0]))O(U.default.resolve(u,t.file),"exception-error",`Exceptio\
n must match exactly one unsuppressed diagnostic: ${t.rule} (${n.length} matches).`,t.source);else{let a=n[0];ei.add(a);let{baseline_context:o,baseline_subject:p,
...l}=a;m.push({...l,exception:t.reason})}}let nn;if(f.baselinePath!==void 0){let t=U.default.resolve(u,f.baselinePath);if(U.default.isAbsolute(f.baselinePath)||
f.baselinePath.split("/").some(n=>!n||n==="."||n===".."||Ot.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(f.baselinePath))O(t,"baseline-error","Use a normalized proj\
ect-relative path for the diagnostic baseline.");else{let n=await J(t);if(n!==void 0)try{nn=(0,Le.readBaseline)(n)}catch(a){O(t,"baseline-error",`Cannot use sou\
rce baseline: ${a.message}`)}}}let ti=[],pt=[];for(let t of d){if(ei.has(t))continue;if(t.severity!=="error"||!(0,Le.isExceptableRule)(t.rule)){pt.push(t);continue}
let n=we.getSourceFile(U.default.resolve(u,t.file)),a=n?(0,Le.typescriptBaselineContext)(n,t.line,t.column):[],o=t.baseline_subject?(0,Le.withBaselineContext)(t,
...a):{...t,baseline_context:null};if(!nn||!o.baseline_context){pt.push(o);continue}let p=(0,Le.fingerprint)(o),l=nn.get(p)??0;l>0?(nn.set(p,l-1),ti.push(o)):pt.
push(o)}let ni=(t,n)=>t.file.localeCompare(n.file)||t.line-n.line||t.column-n.column||t.rule.localeCompare(n.rule)||t.message.localeCompare(n.message);pt.sort(ni),
m.sort(ni),ti.sort(ni);let uo=!pt.some(t=>t.severity==="error");return{status:uo?pt.length?"warnings":"passed":"failed",valid:uo,files:c.size+[...rn].filter(t=>!je(
t)).length,checked:s,diagnostics:pt,exceptions:m,source_roots:i.source_roots,...(0,jo.propertyWarnings)(pt,b),...nn?{existing_diagnostics:ti}:{},...se.length?{excluded_projects:se}:
{}}}0&&(module.exports={angularDeclarations,checkSources});
