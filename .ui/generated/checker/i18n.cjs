"use strict";var ke=Object.create;var H=Object.defineProperty;var Ie=Object.getOwnPropertyDescriptor;var we=Object.getOwnPropertyNames;var Ne=Object.getPrototypeOf,Me=Object.prototype.hasOwnProperty;var re=(a,l)=>()=>{try{return l||a((l={exports:{}}).exports,l),l.exports}catch(b){throw l=0,b}},Pe=(a,l)=>{for(var b in l)H(a,b,{get:l[b],enumerable:!0})},oe=(a,l,b,A)=>{
if(l&&typeof l=="object"||typeof l=="function")for(let x of we(l))!Me.call(a,x)&&x!==b&&H(a,x,{get:()=>l[x],enumerable:!(A=Ie(l,x))||A.enumerable});return a};var ae=(a,l,b)=>(b=a!=null?ke(Ne(a)):{},oe(l||!a||!a.__esModule?H(b,"default",{value:a,enumerable:!0}):b,a)),je=a=>oe(H({},"__esModule",{value:!0}),a);var fe=re((Ue,ce)=>{ce.exports=require("./runtime.cjs").compiler("@angular/compiler")});var de=re((Be,pe)=>{pe.exports=require("./runtime.cjs").compiler("typescript")});var We={};Pe(We,{createMessageChecks:()=>De,readMessageDictionary:()=>Re});module.exports=je(We);var i=ae(fe(),1),n=ae(de(),1),Y=12,Se=/^[A-Za-z][A-Za-z0-9_-]*(?:[.:/][A-Za-z0-9_-]+)*$/,
$e=/^[A-Za-z_$][\w$]*$/,ze=new Set(["string","number","boolean","null"]),Oe=new Set(["aria-label","aria-description","aria-valuetext","aria-roledescription","la\
bel","placeholder","alt","title","textContent","innerText","innerHTML","message","errorMessage","notice","emptyMessage","loadingMessage"]),ge=new Set(["uiMessag\
e","injectUiText"]),Fe=new i.Parser(new i.Lexer);function F(a,l,b=0){if(a instanceof i.LiteralPrimitive&&typeof a.value=="string")return a.value;if(a instanceof
i.Binary&&a.operation==="+"){let A=F(a.left,l,b),x=F(a.right,l,b);if(A!==void 0&&x!==void 0)return A+x}if(a instanceof i.ASTWithSource)return F(a.ast,l,b);if(a instanceof
i.NonNullAssert||a instanceof i.ParenthesizedExpression)return F(a.expression,l,b);if(a instanceof i.PropertyRead&&a.receiver instanceof i.ImplicitReceiver&&b<Y){
let A=l.get(a.name);if(A)return F(A.initializer,A.scope,b+1)}}var Ce="Wrap display text in Angular i18n or call a configured function such as t('feature.message\
').";function Re(a,l){let b=JSON.parse(a);if(!b||typeof b!="object"||Array.isArray(b))throw new Error("Expected a flat JSON object of message IDs.");let A=new Map;
for(let[x,j]of Object.entries(b)){if(!Se.test(x)||x.startsWith("uiFoundation."))throw new Error(`Invalid app-owned message ID ${JSON.stringify(x)}.`);if(typeof j==
"string"){A.set(x,Object.fromEntries([...j.matchAll(/\{([A-Za-z_$][\w$]*)\}/g)].map($=>[$[1],[]])));continue}if(!j||typeof j!="object"||!("parameters"in j)||!j.
parameters||typeof j.parameters!="object"||Array.isArray(j.parameters))throw new Error(`Expected text or a parameters object for ${JSON.stringify(x)}.`);let R=[];
for(let[$,W]of Object.entries(j.parameters)){if(!$e.test($)||typeof W!="string"||!ze.has(W))throw new Error(`Invalid parameter ${JSON.stringify($)} for ${JSON.stringify(
x)}.`);R.push([$,[W]])}A.set(x,Object.fromEntries(R))}return{messages:A,complete:l}}function ue(a){return{start:a.sourceSpan?.start.offset??0,end:a.sourceSpan?.
end.offset??0}}function le(a){return typeof a=="string"&&new RegExp("\\p{L}","u").test(a)&&!/^\s*$/.test(a)}function xe(a){if(a instanceof i.PropertyRead||a instanceof
i.SafePropertyRead){if(a.receiver instanceof i.ImplicitReceiver||a.receiver instanceof i.ThisReceiver)return a.name;let l=xe(a.receiver);if(l)return`${l}.${a.name}`}}
function Ve(a){return a===null?"null":typeof a}function me(a,l,b){if(n.default.isIdentifier(a)){let A=l.getSymbolAtLocation(a)?.declarations?.find(n.default.isImportSpecifier),
x=A?.parent.parent.parent;if(A&&x&&n.default.isImportDeclaration(x)&&n.default.isStringLiteralLike(x.moduleSpecifier)&&b(x.moduleSpecifier))return(A.propertyName??
A.name).text}if(n.default.isPropertyAccessExpression(a)){let x=l.getSymbolAtLocation(a.expression)?.declarations?.find(n.default.isNamespaceImport)?.parent.parent;
if(x&&n.default.isImportDeclaration(x)&&n.default.isStringLiteralLike(x.moduleSpecifier)&&b(x.moduleSpecifier))return a.name.text}}function ye(a){if(a==="inject\
UiMessage")return"request";if(a==="injectUiMessageText")return"positional"}function v(a){if(a.isUnion()){let A=a.types.map(v);return A.every(x=>x!==void 0)?A.flatMap(
x=>x):void 0}let l=a.flags,b=l&n.default.TypeFlags.StringLike?"string":l&n.default.TypeFlags.NumberLike?"number":l&n.default.TypeFlags.BooleanLike?"boolean":l&n.default.
TypeFlags.Null?"null":l&n.default.TypeFlags.BigIntLike?"bigint":l&n.default.TypeFlags.Object?"object":l&n.default.TypeFlags.Undefined?"undefined":void 0;return b?
[b]:void 0}function De(a,l,b){let A=new Set(a.functions),x=new Set(a.pipes),j=new Set([...Oe,...a.display_bindings]);function R(e,s,o,p,d,g=!1){let u=(c,L)=>d("\
i18n-unconfirmed","warning",c,L,p.start,p.end);if(typeof s!="string"){u(`The message ID passed to ${e} cannot be determined statically.`,"Use a stable literal I\
D or verify the complete set of possible IDs in the loaded dictionaries.");return}let S=g||s.startsWith("uiFoundation.");if(!Se.test(s)){d("i18n-legacy-key","er\
ror",`Expected a stable message ID in ${e}.`,"Move the displayed phrase to an ID in a selected dictionary and pass that ID.",p.start,p.end);return}let T=S?[b]:l,
h=T.flatMap(c=>c.messages.has(s)?[c.messages.get(s)]:[]);if(!h.length){T.length&&T.every(c=>c.complete)?d("i18n-message-reference","error",`Message ID "${s}" is\
 absent from the selected dictionary scope.`,"Add the ID to a selected dictionary or correct the ID at the call site.",p.start,p.end):u(`Message ID "${s}" canno\
t be confirmed from the selected dictionaries.`,"Select its dictionary in checks.i18n.dictionaries or verify the lazy-loaded message at runtime.");return}if(o===
void 0){h.some(c=>Object.keys(c).length)&&u(`Named arguments for "${s}" cannot be determined statically.`,"Pass the required arguments as a named object or veri\
fy the values in the loaded dictionary.");return}let k=new Map;for(let c of h)for(let[L,w]of Object.entries(c)){let M=k.get(L)??new Set;for(let z of w)M.add(z);
k.set(L,M)}for(let[c,L]of k){let w=[...L].sort();Object.hasOwn(o,c)?w.length>1&&!S?u(`The selected dictionaries declare incompatible types for "${s}.${c}".`,"Us\
e the same parameter definitions in each selected dictionary."):w.length&&o[c].kinds?.every(M=>!w.includes(M))&&d("i18n-message-arguments","error",`Message "${s}\
" expects "${c}" to have type ${w.join(" or ")}.`,`Pass the original ${w.join(" or ")} value as "${c}".`,o[c].start,o[c].end,void 0,p):d("i18n-message-arguments",
"error",`Message "${s}" requires the named argument "${c}".`,`Add { ${c}: value } to the call.`,p.start,p.end)}}function $(e,s,o){le(e)&&o("i18n-raw-text","warn\
ing","Display or accessible text is written directly in the source.",Ce,s.start,s.end)}function W(e,s){s("i18n-fragment","warning","Concatenation around a trans\
lated fragment fixes the sentence order in code.","Translate the complete message and pass the inserted values as named arguments.",e.start,e.end)}function G(e,s,o){
o("i18n-legacy-key","error",`"${e}" uses the former source-text translation API.`,"Use uiStableMessage with a library ID, or a configured app translator with an\
 app-owned ID.",s.start,s.end)}function X(e,s){if(!e)return{};if(e instanceof i.LiteralMap&&!e.keys.some(o=>!("key"in o)))return Object.fromEntries(e.keys.flatMap(
(o,p)=>{if(!("key"in o))return[];let d=e.values[p],g=d instanceof i.LiteralPrimitive?Ve(d.value):F(d,s)!==void 0?"string":d instanceof i.LiteralArray?"array":d instanceof
i.LiteralMap?"object":void 0;return[[o.key,{...d.sourceSpan,kinds:g?[g]:void 0}]]}))}function ee(e,s){for(let o=e.keys.length-1;o>=0;o--){let p=e.keys[o];if("ke\
y"in p&&p.key===s)return e.values[o]}}let ne=e=>{if(e instanceof i.PropertyRead||e instanceof i.SafePropertyRead)return e.receiver instanceof i.ImplicitReceiver?
e.name:ne(e.receiver)};function B(e,s){let o=ne(e);return o&&s.has(o)?void 0:xe(e)}function V(e,s,o,p=0){if(e instanceof i.ASTWithSource)return V(e.ast,s,o,p);if(e instanceof
i.NonNullAssert||e instanceof i.ParenthesizedExpression)return V(e.expression,s,o,p);if(e instanceof i.PropertyRead&&e.receiver instanceof i.ImplicitReceiver&&p<
Y){let d=o.get(e.name);return!!d&&V(d.initializer,s,d.scope,p+1)}if(e instanceof i.BindingPipe)return e.name==="uiStableMessage"||x.has(e.name);if(e instanceof i.Call||
e instanceof i.SafeCall){let d=B(e.receiver,o);return!!d&&(!!s(e.receiver)||A.has(d))}return!1}function P(e,s,o,p,d,g,u=0){if(e instanceof i.ASTWithSource)return P(
e.ast,s,o,p,d,g,u);if(e instanceof i.Chain){for(let S of e.expressions)P(S,s,o,p,d,g,u);return}if(e instanceof i.NonNullAssert||e instanceof i.ParenthesizedExpression)
return P(e.expression,s,o,p,d,g,u);if(e instanceof i.BindingPipe){if(e.name==="uiMessage"&&!x.has(e.name)){u||G(e.name,e.sourceSpan,o);return}if(V(e,d,g)){u||R(
e.name,F(e.exp,g),X(e.args[0],g),e.sourceSpan,o,e.name==="uiStableMessage"&&!x.has(e.name));return}P(e.exp,s,o,p,d,g,u);return}if(e instanceof i.Call||e instanceof
i.SafeCall){let S=B(e.receiver,g);if(s&&S){let h=p.get(S);h&&J(h,e.sourceSpan,o,p)}let T=S&&d(e.receiver);if(u&&V(e,d,g))return;if(S&&T==="request"){let h=e.args[0],
k=h instanceof i.LiteralMap&&h.keys.every(c=>"key"in c)?h:void 0;R(S,k&&F(ee(k,"id"),g),k?X(ee(k,"parameters"),g):void 0,e.sourceSpan,o,!0)}else if(S&&(T==="pos\
itional"||A.has(S)))R(S,F(e.args[0],g),X(e.args[1],g),e.sourceSpan,o,!!T);else for(let h of e.args)P(h,!1,o,p,d,g,u);return}if(e instanceof i.Conditional){P(e.trueExp,
s,o,p,d,g,u),P(e.falseExp,s,o,p,d,g,u);return}if(e instanceof i.Interpolation){s&&e.strings.some(le)&&(!u&&e.expressions.some(S=>V(S,d,g))&&W(e.sourceSpan,o),$(
e.strings.join(""),e.sourceSpan,o));for(let S of e.expressions)P(S,s,o,p,d,g,u);return}if(e instanceof i.Binary){!u&&e.operation==="+"&&(V(e.left,d,g)||V(e.right,
d,g))&&W(e.sourceSpan,o),["+","||","??"].includes(e.operation)&&(P(e.left,s,o,p,d,g,u),P(e.right,s,o,p,d,g,u));return}if(s&&(e instanceof i.KeyedRead||e instanceof
i.SafeKeyedRead)){let S=B(e.receiver,g),T=S&&p.get(S);if(T){let h=F(e.key,g);q(T,h,e.sourceSpan,o,p,new Set)}}if(s&&e instanceof i.LiteralPrimitive&&$(e.value,e.
sourceSpan,o),s&&(e instanceof i.PropertyRead||e instanceof i.SafePropertyRead)){if(e.receiver instanceof i.ImplicitReceiver&&g.has(e.name)){let c=g.get(e.name);
if(c&&u<Y){let L=(w,M,z,N)=>o(w,M,z,N,e.sourceSpan.start,e.sourceSpan.end);P(c.initializer,!0,L,p,d,c.scope,u+1)}return}let S=B(e,g),T=S&&p.get(S);T&&J(T,e.sourceSpan,
o,p);let h=B(e.receiver,g),k=h&&p.get(h);k&&q(k,e.name,e.sourceSpan,o,p,new Set)}}function U(e){let s=n.default.isComputedPropertyName(e)?e.expression:e;return n.default.
isIdentifier(s)&&!n.default.isComputedPropertyName(e)||n.default.isStringLiteralLike(s)||n.default.isNumericLiteral(s)?s.text:void 0}function q(e,s,o,p,d,g){if(n.default.
isAsExpression(e)||n.default.isSatisfiesExpression(e)||n.default.isParenthesizedExpression(e))q(e.expression,s,o,p,d,g);else if(n.default.isObjectLiteralExpression(
e))for(let u of e.properties)n.default.isPropertyAssignment(u)&&(s===void 0||U(u.name)===s)&&J(u.initializer,o,p,d,g)}function J(e,s,o,p,d=new Set){if(d.has(e))
return;d.add(e);let g=u=>J(u,s,o,p,d);if(n.default.isStringLiteralLike(e))$(e.text,s,o);else if(n.default.isConditionalExpression(e))g(e.whenTrue),g(e.whenFalse);else if(n.default.
isIdentifier(e)&&n.default.isMethodDeclaration(e.parent)){let u=e.parent;if(u.body)for(let S of u.body.statements)n.default.isReturnStatement(S)&&S.expression&&
g(S.expression)}else if(n.default.isElementAccessExpression(e)||n.default.isPropertyAccessExpression(e)){let u=e.expression;if(n.default.isPropertyAccessExpression(
u)&&u.expression.kind===n.default.SyntaxKind.ThisKeyword){let S=p.get(u.name.text),T=n.default.isElementAccessExpression(e)?e.argumentExpression:e.name,h=n.default.
isPropertyAccessExpression(e)||n.default.isStringLiteralLike(T)?T.getText().replace(/^['"]|['"]$/g,""):void 0;S&&q(S,h,s,o,p,d)}}else n.default.isCallExpression(
e)&&n.default.isIdentifier(e.expression)&&["input","model","signal"].includes(e.expression.text)&&e.arguments[0]?g(e.arguments[0]):n.default.isAsExpression(e)||
n.default.isSatisfiesExpression(e)||n.default.isParenthesizedExpression(e)?g(e.expression):n.default.isBinaryExpression(e)&&[n.default.SyntaxKind.QuestionQuestionToken,
n.default.SyntaxKind.BarBarToken,n.default.SyntaxKind.PlusToken].includes(e.operatorToken.kind)&&(g(e.left),g(e.right))}function te(e,s,o){return p=>{if(!(p instanceof
i.PropertyRead||p instanceof i.SafePropertyRead)||!(p.receiver instanceof i.ThisReceiver||p.receiver instanceof i.ImplicitReceiver))return;let d=e.get(p.name);if(d&&
n.default.isCallExpression(d))return ye(me(d.expression,s,o))}}function be(e,s,o,p,d,g){let u=te(o,d,g),S=new Set;function T(c,L,w=[]){let M=new Map(L);for(let N of w)
M.set(N.name,void 0);function z(N){for(let O of N.references??[])M.set(O.name,void 0);if(N instanceof i.TmplAstElement)for(let O of N.children)z(O)}for(let N of c)
z(N);return M}function h(c,L,w=!1,M=!1,z=[]){if(S.has(c))return;S.add(c);let N=c.startSourceSpan,O=N?[...z,p(N.start.offset,N.end.offset)]:z,D=(r,y,m,E,I,C,_,Q)=>s(
r,y,m,E,I,C,O,Q),K=c.attributes??[],Z=c.name==="input"&&K.some(r=>r.name==="type"&&typeof r.value=="string"&&/^(?:submit|reset|button)$/i.test(r.value)),t=w||!!c.
i18n||K.some(r=>r.name==="i18n"),f=M||["script","style"].includes(c.name??"");for(let r of[...K,...c.inputs??[]]){let y=K.some(I=>I.name===`i18n-${r.name}`)||!!r.
i18n,m=r.name?.replace(/^attr\./,"")??"",E=!f&&!y&&(j.has(m)||Z&&m==="value");typeof r.value=="string"?E&&$(r.value,ue(r),D):r.value&&P(r.value,E,D,o,u,L)}for(let r of c.
outputs??[])P(r.handler,!1,D,o,u,L);if(typeof c.value=="string"?!t&&!f&&$(c.value,ue(c),D):c.value instanceof i.AST&&P(c.value,!(c instanceof i.TmplAstLetDeclaration)&&
!t&&!f,D,o,u,L),c instanceof i.TmplAstLetDeclaration&&L.set(c.name,{initializer:c.value,scope:new Map(L)}),c.children?.length){let r=[...c.variables??[],...c.contextVariables??
[]];c.item&&r.push(c.item),c.expressionAlias&&r.push(c.expressionAlias);let y=c instanceof i.TmplAstElement?L:T(c.children,L,r);for(let m of c.children)h(m,y,t,
f,O)}for(let r of[c.branches,c.groups,c.cases])for(let y of r??[])h(y,L,t,f,O);for(let r of[c.placeholder,c.empty,c.loading,c.error])r&&h(r,L,t,f,O)}let k=T(e,new Map);
for(let c of e)h(c,k)}function Te(e,s,o,p){let d=new Map,g=new Set,u=new Set,S=t=>{let f=s.getSymbolAtLocation(t);if(f&&g.has(f))return!0;if(!n.default.isPropertyAccessExpression(
t)||!["Component","Directive"].includes(t.name.text))return!1;let r=s.getSymbolAtLocation(t.expression);return!!r&&u.has(r)},T=t=>({start:t.getStart(e),end:t.getEnd()}),
h=t=>t.getText(e).replace(/^this\./,""),k=t=>n.default.isParenthesizedExpression(t)||n.default.isAsExpression(t)||n.default.isSatisfiesExpression(t)?k(t.expression):
t,c=t=>s.getSymbolAtLocation(n.default.isPropertyAccessExpression(t)?t.name:t),L=t=>{if(!t)return;let f=k(t);if(n.default.isStringLiteralLike(f))return f.text;if(n.default.
isBinaryExpression(f)&&f.operatorToken.kind===n.default.SyntaxKind.PlusToken){let y=L(f.left),m=L(f.right);if(y!==void 0&&m!==void 0)return y+m}let r=s.getTypeAtLocation(
f);if(r.isStringLiteral())return r.value},w=(t,f)=>{let r=k(t);if(n.default.isObjectLiteralExpression(r)){for(let E of[...r.properties].reverse()){if(n.default.
isSpreadAssignment(E)){let I=w(E.expression,f);if(I.value||I.type||I.unknown)return I;continue}if(U(E.name)===void 0)return{unknown:!0};if(U(E.name)===f){if(n.default.
isPropertyAssignment(E))return{value:E.initializer};if(n.default.isShorthandPropertyAssignment(E)){let I=s.getShorthandAssignmentValueSymbol(E);if(I)return{value:E.
name,type:s.getTypeOfSymbolAtLocation(I,E.name)}}return{unknown:!0}}}return{}}let y=s.getTypeAtLocation(r);if(!(y.flags&n.default.TypeFlags.Object)||y.getStringIndexType())
return{unknown:!0};let m=y.getProperty(f);return m?{type:s.getTypeOfSymbolAtLocation(m,r)}:{}},M=(t,f)=>{if(!(!(t.flags&n.default.TypeFlags.Object)||t.getStringIndexType()||
t.getProperties().some(r=>r.flags&n.default.SymbolFlags.Optional)))return Object.fromEntries(t.getProperties().map(r=>[r.getName(),{...T(f),kinds:v(s.getTypeOfSymbolAtLocation(
r,f))}]))},z=t=>{if(!t)return{};let f=k(t),r=s.getTypeAtLocation(f);if(!n.default.isObjectLiteralExpression(f))return M(r,f);if(!f.properties.some(y=>n.default.
isSpreadAssignment(y)?M(s.getTypeAtLocation(y.expression),y.expression)===void 0:U(y.name)===void 0))return Object.fromEntries(r.getProperties().map(y=>{let m=w(
f,y.getName()),E=m.value??f;return[y.getName(),{...T(E),kinds:v(m.type??s.getTypeOfSymbolAtLocation(y,E))}]}))};for(let t of e.statements){if(!n.default.isImportDeclaration(
t)||!n.default.isStringLiteralLike(t.moduleSpecifier))continue;let f=t.importClause?.namedBindings;if(t.moduleSpecifier.text==="@angular/core"){if(f&&n.default.
isNamespaceImport(f)){let r=s.getSymbolAtLocation(f.name);r&&u.add(r)}if(f&&n.default.isNamedImports(f))for(let r of f.elements){if(!["Component","Directive"].includes(
(r.propertyName??r.name).text))continue;let y=s.getSymbolAtLocation(r.name);y&&g.add(y)}}if(p(t.moduleSpecifier)&&f&&n.default.isNamedImports(f))for(let r of f.
elements){let y=(r.propertyName??r.name).text;(ge.has(y)||["UiMessagePipe","uiEnglishMessages","uiJapaneseMessages","UiMessages"].includes(y))&&G(y,T(r),o)}}let N=t=>me(
t,s,p);function O(t){if((n.default.isVariableDeclaration(t)||n.default.isPropertyDeclaration(t))&&t.initializer&&n.default.isCallExpression(t.initializer)&&n.default.
isIdentifier(t.name)){let f=ye(N(t.initializer.expression)),r=s.getSymbolAtLocation(t.name);r&&f&&d.set(r,f)}n.default.forEachChild(t,O)}O(e);let D=t=>{let f=c(
t);return f&&d.get(f)},K=t=>{let f=k(t);return n.default.isCallExpression(f)&&(A.has(h(f.expression))||!!D(f.expression)||N(f.expression)==="resolveUiMessage")};
function Z(t){if(n.default.isPropertyAssignment(t)&&U(t.name)==="host"&&n.default.isObjectLiteralExpression(t.initializer)&&n.default.isObjectLiteralExpression(
t.parent)&&n.default.isCallExpression(t.parent.parent)&&n.default.isDecorator(t.parent.parent.parent)&&S(t.parent.parent.expression)){let f=t.parent.parent.parent.
parent,r=new Map;if(n.default.isClassLike(f))for(let m of f.members)n.default.isPropertyDeclaration(m)&&m.initializer&&n.default.isIdentifier(m.name)?r.set(m.name.
text,m.initializer):n.default.isMethodDeclaration(m)&&n.default.isIdentifier(m.name)&&r.set(m.name.text,m.name);let y=te(r,s,p);for(let m of t.initializer.properties){
if(!n.default.isPropertyAssignment(m)||!n.default.isStringLiteralLike(m.initializer))continue;let E=U(m.name);if(E===void 0)continue;let I=E.match(/^\[(?:attr\.)?([A-Za-z][\w-]*)\]$/)?.[1];
if(I&&j.has(I)){let C=m.initializer.text,_=new i.ParseSourceFile(C,e.fileName),Q=new i.ParseLocation(_,0,0,0),ie=Fe.parseBinding(C,new i.ParseSourceSpan(Q,Q.moveBy(
C.length)),0);if(!ie.errors.length){let se=T(m);P(ie,!0,(Ae,he,Ee,Le)=>o(Ae,he,Ee,Le,se.start,se.end),r,y,new Map)}}else j.has(E)&&$(m.initializer.text,T(m),o)}}
if(n.default.isBinaryExpression(t)&&t.operatorToken.kind===n.default.SyntaxKind.PlusToken&&(K(t.left)||K(t.right))&&W(T(t),o),n.default.isCallExpression(t)){let f=h(
t.expression),r=t.arguments[0]&&k(t.arguments[0]),y=D(t.expression),m=N(t.expression);if(n.default.isPropertyAccessExpression(t.expression)&&m&&ge.has(m))G(m,T(
t),o);else if(y==="request"||m==="resolveUiMessage"){let E=r&&w(r,"id"),I=r&&w(r,"parameters"),C;E?.type?.isStringLiteral()?C=E.type.value:E?.value&&(C=L(E.value));
let _=I?.value?z(I.value):I?.type&&r?M(I.type,r):!r||I?.unknown?void 0:{};R(f,C,_,T(t),o,!0)}else(y==="positional"||A.has(f))&&R(f,L(r),z(t.arguments[1]),T(t),o,
!!y)}n.default.forEachChild(t,Z)}Z(e)}return{template:be,typescript:Te}}0&&(module.exports={createMessageChecks,readMessageDictionary});
