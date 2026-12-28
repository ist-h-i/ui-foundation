"use strict";var Oe=Object.create;var de=Object.defineProperty;var Fe=Object.getOwnPropertyDescriptor;var He=Object.getOwnPropertyNames;var Ke=Object.getPrototypeOf,_e=Object.prototype.hasOwnProperty;var xe=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(r){throw e=0,r}},Be=(t,e)=>{for(var r in e)de(t,r,{get:e[r],enumerable:!0})},Se=(t,e,r,c)=>{
if(e&&typeof e=="object"||typeof e=="function")for(let o of He(e))!_e.call(t,o)&&o!==r&&de(t,o,{get:()=>e[o],enumerable:!(c=Fe(e,o))||c.enumerable});return t};var ue=(t,e,r)=>(r=t!=null?Oe(Ke(t)):{},Se(e||!t||!t.__esModule?de(r,"default",{value:t,enumerable:!0}):r,t)),Te=t=>Se(de({},"__esModule",{value:!0}),t);var Ce=xe((at,ze)=>{ze.exports=require("./vendor/postcss.cjs").postcss});var Re=xe((lt,je)=>{je.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var ot={};Be(ot,{checkCSS:()=>Ye,checkClasses:()=>rt,checkStyle:()=>le,collectLocalClasses:()=>st,customPropertyResolver:()=>Qe,diagnostic:()=>ee,fallbackUtilityRoots:()=>et});
module.exports=Te(ot);var oe=ue(Ce(),1),he=ue(Re(),1),se=ue(require("./vendor/postcss-value-parser.cjs"),1),ve=ue(require("./vendor/postcss-selector-parser.cjs"),1),
ne=require("./application.cjs"),fe=/^(calc|min|max|clamp)$/,ye=new Set(["inherit","initial","unset","revert","revert-layer"]),we=["none","hidden","solid","dashe\
d","dotted","double","groove","ridge","inset","outset"],Z=["transparent","currentcolor"],Ne=["min-content","max-content","fit-content"],We=["auto","none",...Ne,
"stretch","contain"],Pe={categories:["color"],keywords:Z};function Je(t){let e=t.toLowerCase();if(/^(fill|stroke)$/.test(e))return{categories:["color"],keywords:[
...Z,"none"]};if(/^(color|text-fill-color|background-color|accent-color|caret-color|fill|stroke|stop-color|flood-color|lighting-color|text-decoration-color|text-emphasis-color|column-rule-color|scrollbar-color)$/.
test(e))return Pe;if(e==="background"||e==="background-image"||e==="mask-image"||e==="list-style-image")return{categories:["color","size","space"],keywords:[...Z,
"none","center","left","right","top","bottom","repeat","no-repeat","repeat-x","repeat-y","space","round","cover","contain","scroll","fixed","local","border-box",
"padding-box","content-box"]};if(e==="font-family")return{categories:["font"]};if(e==="font-size")return{categories:["text"]};if(e==="font-weight")return{categories:[
"weight"]};if(e==="line-height")return{categories:["leading"],keywords:["normal"]};if(e==="font")return{categories:["font","text","leading","weight"],keywords:[
"normal","italic","oblique","small-caps"]};if(e==="text-decoration")return{categories:["color","border"],keywords:[...Z,"none","underline","overline","line-thro\
ugh","solid","double","dotted","dashed","wavy","auto","from-font"]};if(e==="text-emphasis")return{categories:["color"],keywords:[...Z,"none","filled","open","do\
t","circle","double-circle","triangle","sesame"]};if(/^(letter-spacing|word-spacing|text-indent)$/.test(e))return{categories:["space"],keywords:["normal"]};if(/^(margin|padding|scroll-margin|scroll-padding)(-|$)/.
test(e)||/^(gap|row-gap|column-gap)$/.test(e))return{categories:["space","border"],keywords:["auto","normal"]};if(/^border(?:-(?:top|right|bottom|left|top-left|top-right|bottom-left|bottom-right|start-start|start-end|end-start|end-end))?-radius$/.
test(e)||e==="border-radius")return{categories:["radius"]};if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*(?:-color)$/.test(
e))return Pe;if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*(?:-width)$/.test(e)||/^(outline-offset|text-decoration-thickness|text-underline-offset|stroke-width)$/.
test(e))return{categories:["border"],keywords:["auto","from-font"]};if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*$/.test(
e))return{categories:["border","color"],keywords:[...we,...Z]};if(/^border-spacing(?:-[xy])?$/.test(e))return{categories:["space","border"]};if(/^border-image(?:-source)?$/.
test(e))return{categories:["color","border","size","space"],keywords:[...Z,"none","fill","stretch","repeat","round","space","auto"]};if(/^border-image-(?:slice|width|outset)$/.
test(e))return{categories:["border","size","space"],keywords:["auto","fill"]};if(/^(?:min-|max-)?(?:width|height|inline-size|block-size)$/.test(e)||e==="flex-ba\
sis")return{categories:["size","space","border"],keywords:We,full:!0};if(/^(?:top|right|bottom|left|inset(?:-(?:block|inline)(?:-(?:start|end))?)?)$/.test(e))return{
categories:["size","space","border"],keywords:["auto"]};if(/^((?:background|mask)-(?:size|position|position-x|position-y)|object-position|transform-origin|perspective-origin)$/.
test(e))return{categories:["size","space"],keywords:["auto","cover","contain","center","left","right","top","bottom"]};if(/^(grid-template-(?:columns|rows)|grid-auto-(?:columns|rows))$/.
test(e))return{categories:["size","space"],keywords:[...We,"subgrid","masonry"]};if(e==="flex")return{categories:["size","space","border"],keywords:["auto","non\
e","content",...Ne]};if(/^(stroke-dasharray|stroke-dashoffset)$/.test(e))return{categories:["border","size"],keywords:["none"]};if(e==="columns"||e==="column-wi\
dth"||e==="tab-size"||e==="vertical-align")return{categories:["size","space"],keywords:["auto","baseline","sub","super","text-top","text-bottom","middle","top",
"bottom"]};if(e==="zoom")return{categories:["size"],keywords:["normal"],identity:!0};if(e==="aspect-ratio")return{categories:["size"],keywords:["auto"]};if(/^(box-shadow|text-shadow)$/.
test(e))return{categories:["color","size","space","border"],keywords:["none","inset",...Z]};if(/^(opacity|fill-opacity|stroke-opacity|stop-opacity)$/.test(e))return{
categories:["opacity"],identity:!0};if(/^(animation|transition)(?:-(?:duration|delay|timing-function))?$/.test(e))return{categories:["motion"],keywords:["none"],
identity:!1};if(e==="transform"||e==="translate"||e==="scale"||e==="rotate"||e==="perspective")return{categories:["size","space"],keywords:["none"],identity:!0};
if(e==="filter"||e==="backdrop-filter")return{categories:["size","color","opacity"],keywords:["none"],identity:!0};if(e==="clip"||e==="clip-path")return{categories:[
"size"],keywords:["auto","none"]}}function ee(t,e,r,c,o,s=""){let a=t.text.slice(0,Math.max(0,t.offset)),C=a.lastIndexOf(`
`);return{file:t.file,line:a.split(`
`).length,column:a.length-C,rule:e,severity:r,message:c,suggestion:o,source:s}}var pe=t=>t.filter(e=>e.type!=="space"&&e.type!=="comment");function Le(t){return t.
flatMap(e=>{if(e.type!=="word"&&e.type!=="function"||!e.value.includes("*"))return[e];let r=e.value.split(/(?<!\\)(\*)/),c=e.sourceIndex;return r.flatMap((o,s)=>{
let a=c;return c+=o.length,e.type==="function"&&s===r.length-1?[{...e,value:o,sourceIndex:a}]:o?[{type:"word",value:o,sourceIndex:a,sourceEndIndex:c}]:[]})})}function Ge(t,e){
let r=new Set,c=/^(?:min-|max-)?(width|height|inline-size|block-size)$/.exec(t)?.[1],o=/^grid-(?:template|auto)-(?:columns|rows)$/.test(t);if(!c&&!o)return r;let s=c===
"width"||c==="inline-size"?/^100[lsd]?vw$/i:/^100[lsd]?vh$/i;function a(L){if(L.type==="word"&&!o&&s.test(L.value)&&r.add(L),L.type!=="function"||L.unclosed)return;
let k=L.value.toLowerCase(),p=pe(L.nodes);if(o&&(k==="repeat"||k==="minmax"))p.forEach(a);else if(k==="min"&&p.some($=>$.type==="div"&&$.value===","))p.forEach(
($,z)=>{z&&p[z-1].value!==","||z+1<p.length&&p[z+1].value!==","||($.type==="word"&&$.value==="100%"&&(o||c==="width"||c==="inline-size")?r.add($):o||a($))});else if(!o&&
k==="calc"&&p[0]?.type==="word"&&s.test(p[0].value)&&p.length>1){for(let $=1;$<p.length;)if(p[$++].value!=="-"||(p[$]?.type==="word"&&/^\d+$/.test(p[$].value)&&
p[$+1]?.value==="*"&&($+=2),p[$]?.type!=="function"||p[$++].value!=="var"))return;r.add(p[0])}}let C=pe(e);return o?C.forEach(a):C.length===1&&a(C[0]),r}function le(t,e,r,c,o){
let s=t.startsWith("--")?t:t.replace(/[A-Z]/g,n=>`-${n.toLowerCase()}`).toLowerCase().replace(/^-(?:webkit|moz|ms|o)-/,""),a=c.policy.semantic[s],C=a?{categories:[
a.category]}:Je(s),L=!C,k=C??(/var\(\s*--ui-/.test(e)?{categories:["color","font","text","leading","weight","space","radius","size","border","motion","opacity"]}:
void 0);if(!k)return;c.checked();let p=`${t}:${e}`,$=new Map,z,R="",x=!1,g=(n,u,y)=>{let _=/^Concrete value (.+?) in /.exec(y)?.[1],H=_&&/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:[a-z]+|%)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(_);x&&(n==="parse-error"||n==="literal-token"&&_&&!H||n==="unknown-token"&&/Semantic token --ui-[\w-]*- is not defined/.test(y))&&(n="unresolved",u="warnin\
g",y="Incomplete dynamic alias fragment: "+y);let q=u==="error"&&R?`${y} Via ${R}.`:y,X=u==="error"&&(R||c.separateLiteralValues&&n==="literal-token")?`${n}:${q}`:
n;$.has(X)||$.set(X,{rule:n,severity:u,message:q,root:z,alias:u==="error"&&R?R:void 0})},l=(0,se.default)(e),D=new Set([...k.keywords??[],...ye]),G=s==="transit\
ion"||s==="animation",m=(n,u=k.categories)=>{if(n.startsWith("--ui-p-"))g("primitive-reference","error",`Primitive ${n} must be accessed through a semantic toke\
n.`);else if(n.startsWith("--ui-")){let y=c.policy.semantic[n];y?u.includes(y.category)?s.endsWith("-duration")||s.endsWith("-delay")?y.type!=="duration"&&g("to\
ken-category","error",`${n} is not a duration token.`):s.endsWith("-timing-function")&&y.type!=="easing"&&g("token-category","error",`${n} is not an easing toke\
n.`):g("token-category","error",`${n} (${y.category}) does not match ${s} (${u.join(", ")}).`):/^--ui-(color|font|text|leading|weight|space|radius|size|border|motion|opacity)-/.
test(n)?g("unknown-token","error",`Semantic token ${n} is not defined in the policy.`):g("unresolved","warning",`Local UI custom property ${n} cannot be resolve\
d to a semantic token.`)}else g("unresolved","warning",`Custom property ${n} cannot be resolved to a semantic token.`)},w=Ge(s,l.nodes),A=[...w].some(n=>n.value===
"100%"),K=n=>(n.type==="word"||n.type==="div")&&/^[-+*/]$/.test(n.value),Q=n=>[...new Set([...n,...n.includes("space")?["size","border","text"]:[],"leading"])],
f=512,d=(n,u,y,_,H,q,X)=>{let W=fe.test(u),P=L&&s.startsWith("--")&&(!u||u==="var"),N=W||P?Le(n):n;if(!W)return b(N,u,y,_,H,q);let E=y.some(v=>["space","size","\
border","text","radius"].includes(v));if(!E||!A)return b(N,u,E?Q(y):y,_,H,q);let j=0;for(let v=0;v<=N.length;v++)v<N.length&&!(N[v].type==="div"&&N[v].value==="\
,")||(b(pe(N.slice(j,v)),u,y,_,H,q,{before:j===0&&!!X?.before,after:v===N.length&&!!X?.after}),j=v+1)},b=(n,u="",y=k.categories,_=!1,H=o,q=[],X)=>{for(let[W,P]of n.
entries()){if(P.type==="space"||P.type==="comment"||P.type==="div")continue;let N=X&&{before:W===0?X.before:K(n[W-1]),after:W===n.length-1?X.after:K(n[W+1])},E=N?.
before||N?.after?Q(y):y;if(P.type==="function"){let v=P.value.toLowerCase();if(P.unclosed&&g("parse-error","error","Unclosed CSS value function."),!v&&fe.test(u)){
let M=pe(Le(P.nodes)),T=!0,S=!1,I=h=>{T===h&&(S=!0),T=h};for(let h of M)if(h.type==="div")h.value!=="/"&&(S=!0),I(!0);else if(h.type==="word"&&/^[+*\/-]$/.test(
h.value))I(!0);else if(h.type==="word"){let V=h.value.match(/^([*\/])?([+-]?(?:\d*\.)?\d+(?:[a-z%]+)?)([*\/+-])?$/i);V?.[1]&&I(!0),I(!1),V?.[3]&&I(!0)}else I(!1);
M.length?(S||T)&&g("parse-error","error","CSS math group has a missing operand or operator."):g("parse-error","error","Empty CSS math group.");let F=A&&M.some(K)?
Q(E):E;b(M,u,F,_,H,q);continue}if(v==="var"){let M=P.nodes.find(S=>S.type==="word");if(M){let S=M.value;if(c.policy.semantic[S]||/^--ui-(p|color|font|text|leading|weight|space|radius|size|border|motion|opacity)-/.
test(S)||!H||q.length>=32||f<=0)m(S,E);else{let I=H(S);!q.length&&!I.complete&&!I.candidates.length&&c.documentProperties&&(I=c.documentProperties(S)),I.complete||
m(S,E);for(let F of I.candidates){if(q.some(i=>i.resolve===F.resolve&&i.name===S)){m(S,E);continue}if(f--<=0){m(S,E);break}let h=z;z=F.root;let V=R,ie=x;R=`${V?
V+" -> ":""}${S}=${F.value}`,x||=!!F.fragments,d((0,se.default)(F.value).nodes,u,y,_,F.resolve,[...q,{resolve:F.resolve,name:S}],N),z=h,R=V,x=ie}}}else g("parse\
-error","error","var() requires a custom property.");let T=P.nodes.findIndex(S=>S.type==="div"&&S.value===",");T>=0&&d(P.nodes.slice(T+1),u||v,y,_,H,q,N);continue}
if(v==="url")continue;if(["rgb","rgba","hsl","hsla","hwb","lab","lch","oklab","oklch","color"].includes(v)){E.includes("color")||g("token-category","error",`${v}\
() color does not match ${s} (${E.join(", ")}).`);let M=P.nodes.findIndex(h=>h.type==="div"&&h.value==="/"),T=P.nodes.map((h,V)=>h.type==="div"&&h.value===","?V:
-1).filter(h=>h>=0),S=M>=0?M:/^(rgba|hsla)$/.test(v)&&T.length?T[T.length-1]:-1,I=S<0?P.nodes:P.nodes.slice(0,S),F=!1;(0,se.default)(se.default.stringify(I)).walk(
h=>{h.type==="function"&&(h.value==="var"||h.value==="env")&&(F=!0),h.type==="word"&&/\$|#\{/.test(h.value)&&(F=!0)}),F||g("literal-token","error",`Concrete ${v}\
() color needs a semantic color token.`),b(I,v,["color"],!1,H,q),S>=0&&b(P.nodes.slice(S+1),v,["opacity"],!1,H,q);continue}if(v==="color-mix"||/^(?:repeating-)?(?:linear|radial|conic)-gradient$/.
test(v)){E.includes("color")||g("token-category","error",`${v}() image/color does not match ${s} (${E.join(", ")}).`);let M=[[]];for(let h of P.nodes)h.type==="\
div"&&h.value===","?M.push([]):M[M.length-1].push(h);let T=h=>h.filter(V=>V.type!=="space"&&V.type!=="comment"),S=h=>{if(!h)return!1;if(h.type==="word")return/^[+-]?(?:\d*\.)?\d+(?:px|rem|em|%|vh|vw|ch|lh)$/.
test(h.value);if(h.type==="function"&&h.value==="var"){let V=h.nodes.find(ie=>ie.type==="word")?.value;return!!V&&["size","space"].includes(c.policy.semantic[V]?.
category)}return!1},I=0,F=T(M[0])[0];v==="color-mix"?(b(M[0],v,[],!1,H,q),I=1):(F?.type==="word"&&/^(to|in|from|at|circle|ellipse|closest-side|closest-corner|farthest-side|farthest-corner)$/.
test(F.value)||F?.type==="word"&&/^[+-]?(?:\d*\.)?\d+(?:deg|rad|grad|turn)$/.test(F.value)||v.includes("radial")&&M.length>=2&&S(F))&&(b(M[0],v,["size","space"],
!1,H,q),I=1);for(let h=I;h<M.length;h++){let V=T(M[h]);if(v!=="color-mix"&&h>I&&h<M.length-1&&V.length===1&&S(V[0])){b(V,v,["size","space"],!1,H,q);continue}V.length&&
b([V[0]],v,["color"],!1,H,q),b(V.slice(1),v,v==="color-mix"?["opacity"]:["size","space"],!1,H,q)}continue}if(v==="env"){g("unresolved","warning","Environment-de\
pendent CSS value cannot be statically verified.");continue}if(/^(calc|min|max|clamp|round|mod|rem|abs|sign|pow|sqrt|hypot|log|exp|sin|cos|tan|asin|acos|atan|atan2|linear-gradient|radial-gradient|conic-gradient|repeating-linear-gradient|repeating-radial-gradient|color-mix|drop-shadow|blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|translate[xyz3d]*|scale[xyz3d]*|rotate[xyz3d]*|skew[xy]*|matrix(?:3d)?|perspective|inset|circle|ellipse|polygon|rect|fit-content|repeat|minmax|cubic-bezier|steps|linear)$/.
test(v)){let M=v==="drop-shadow"?["size","space","border","color"]:v==="blur"?["size"]:/^(brightness|contrast|grayscale|invert|opacity|saturate|sepia)$/.test(v)?
["opacity"]:E,T=fe.test(v)&&(_||/var\(/.test(se.default.stringify(P.nodes)));d(P.nodes,v,M,T,H,q)}else g("unresolved","warning",`CSS/Sass function ${P.value}() \
cannot be statically resolved.`);continue}let j=P.value.toLowerCase();if(P.type==="string"){P.unclosed&&g("parse-error","error","Unclosed CSS string."),(s==="fo\
nt-family"||s==="font")&&g("literal-token","error","Concrete font family needs a semantic font token.");continue}if(/\$|#\{|\{\{|\$\{/.test(j)){g("unresolved","\
warning","Sass or dynamic CSS value cannot be statically resolved.");continue}if(j.startsWith("--")){m(j,E);continue}L||/^(aspect-ratio|columns|tab-size)$/.test(
s)&&/^[+]?(?:\d*\.)?\d+$/.test(j)||s==="animation"&&!u&&(/^[+]?(?:\d*\.)?\d+$/.test(j)||/^(infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused)$/.
test(j))||/^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/.test(u)&&/^(from|r|g|b|h|s|l|w|a|c|x|y|z|none|srgb|srgb-linear|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz|xyz-d50|xyz-d65)$/.
test(j)||E.length===1&&E[0]==="opacity"&&/^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/.test(u)&&/^(1|100%)$/.test(j)||D.has(j)||/^(?:[+-]?0(?:\.0+)?)(?:[a-z%]+)?$/.
test(j)||w.has(P)||k.full&&j==="100%"&&!u||k.identity&&/^(?:[+]?1(?:\.0+)?|100%)$/.test(j)&&(!u||/^(scale|brightness|contrast|saturate|opacity)/.test(u))||/^[+*/-]$/.
test(j)||s==="flex"&&/^[+-]?(?:\d*\.)?\d+$/.test(j)||/^grid-/.test(s)&&(/^(?:\d*\.)?\d+fr$/.test(j)||u==="repeat"&&/^\d+$/.test(j)||u==="repeat"&&/^(auto-fit|auto-fill)$/.
test(j))||(/gradient$/.test(u)||/^(rotate|skew)/.test(u)||s==="rotate")&&/^[+-]?(?:\d*\.)?\d+(?:deg|rad|grad|turn)$/.test(j)||E.length===1&&E[0]==="opacity"&&j===
"100%"&&(u==="color-mix"||/^(calc|min|max|clamp)$/.test(u)&&_)||_&&fe.test(u)&&/^(?:[*\/])?[+-]?(?:\d*\.)?\d+(?:[*\/+-])?$/.test(j)||u==="color-mix"&&/^(in|srgb|srgb-linear|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch|shorter|longer|increasing|decreasing|hue)$/.
test(j)||/gradient$/.test(u)&&/^(to|in|left|right|top|bottom|circle|ellipse|closest-side|closest-corner|farthest-side|farthest-corner|at|center|srgb|srgb-linear|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch|shorter|longer|increasing|decreasing|hue)$/.
test(j)||G&&!/^(?:[+-]?(?:\d*\.)?\d+(?:[a-z%]+)?|#[\da-f]+)$/.test(j)&&(s==="transition"&&/^(?:all|opacity|color|background(?:-color)?|border(?:-color)?|transform|width|height|[a-z]+(?:-[a-z]+)+)$/.
test(j)&&!/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end)$/.test(j)||s==="animation"&&!/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end|infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused)$/.
test(j))||g("literal-token","error",`Concrete value ${P.value} in ${s} needs a semantic token or a justified exception.`)}};d(l.nodes,"",k.categories,!1,o,[]);for(let n of $.
values()){let u=ee(r,n.rule,n.severity,n.message,n.rule==="unresolved"?"Review this unresolved value; use an explicit semantic token where possible.":"Use a sem\
antic token of the matching category, or record a narrow reasoned exception.",p+(n.alias?" :: "+n.alias:""));if(n.root&&n.severity==="error"&&(u.document_root=n.
root),n.severity!=="error"){c.emit(u);continue}let y=n.alias?n.message.slice(0,-(n.alias.length+6)):n.message;c.emit((0,ne.withBaselineSubject)(u,"CSS declarati\
on",s,ce(e),ce(y),ce(n.alias??"")))}}var Ae=()=>({anchors:[],terminal:[],required:[],wildcard:!0,excluded:[],selector:"",conditions:[],simple:!1,controlled:!1,subjectKnown:!1});
function ge(t){if(!t)return[Ae()];try{let e=[];(0,ve.default)(r=>{for(let c of r.nodes){let o=[],s=[],a=[],C=[],L=[],k=!1,p=!1,$=[],z=[],R=!1,x=t.parent?.type!==
"rule",g=t.parent?.type!=="rule",l,D,G=()=>{a=s,L=C,p=k,z=$,o.push(...s),s.length!==1&&(x=!1),D=l,s=[],C=[],k=!1,$=[],l=void 0};for(let m of c.nodes)if(m.type===
"combinator")G(),g=!1,/^\s*$|^\s*>\s*$/.test(m.value)||(x=!1);else if(m.type==="class"||m.type==="id"||m.type==="tag"){let w=`${m.type}:${m.value}`;s.push(w),C.
push(w),m.type==="tag"&&m.namespace&&(x=!1,g=!1)}else if(m.type==="pseudo")if((m.value.startsWith("::")||/^:(before|after|first-line|first-letter)$/i.test(m.value))&&
(l=m.value.toLowerCase().replace(/^:(?!:)/,"::")),m.value===":host"){if(s.push(":host"),C.push(":host"),m.nodes?.length&&(R=!0,g=!1),m.nodes?.length===1&&m.nodes[0].
nodes.every(w=>["class","id","tag","attribute","comment"].includes(w.type))){for(let w of m.nodes[0].nodes)if(w.type==="class"||w.type==="id"||w.type==="tag"){let A=`${w.
type}:${w.value}`;s.push(A),C.push(A)}}m.nodes?.some(w=>w.nodes.some(A=>A.type!=="attribute"))&&(x=!1)}else{if(R=!0,m.value===":not"){(m.nodes?.length!==1||m.nodes[0].
nodes.length!==1||!["class","id","tag"].includes(m.nodes[0].nodes[0].type))&&(g=!1);for(let w of m.nodes??[])if(w.nodes.length===1){let A=w.nodes[0];(A.type==="\
class"||A.type==="id"||A.type==="tag")&&$.push(`${A.type}:${A.value}`),A.type==="tag"&&A.namespace&&(g=!1)}}else if(m.nodes?.length){g=!1,m.walk(w=>{(w.type==="\
class"||w.type==="id"||w.type==="tag")&&s.push(`${w.type}:${w.value}`)});for(let w of m.nodes)w.nodes.some(A=>A.type==="class"||A.type==="id"||A.type==="tag")||
(k=!0)}m.nodes?.length&&(m.value!==":not"||m.nodes.some(w=>w.nodes.some(A=>A.type!=="attribute")))&&(x=!1)}else m.type==="attribute"?(R=!0,g=!1):m.type!=="comme\
nt"&&(x=!1,g=!1);G(),e.push({anchors:o,terminal:a,required:L,wildcard:p,excluded:z,selector:c.toString(),conditions:[],simple:o.length===1&&!R,controlled:x,subjectKnown:g,
pseudoElement:D})}}).processSync(t.selector);for(let r=t.parent;r;r=r.parent)if(r.type==="atrule"){let c=r;for(let o of e)/^(media|container|supports|layer)$/.test(
c.name)||(o.controlled=!1),c.name!=="layer"&&o.conditions.push(`${c.name}:${c.params}`)}return e}catch{return[Ae()]}}function qe(t,e,r,c,o="all"){let s=new Map,
a=f=>{let d=s.get(f);return d||(d=ge(oe.default.rule({selector:f})),s.set(f,d)),d},C=new Map,L=(f,d)=>f.walkDecls(b=>{if(!b.prop.startsWith("--"))return;for(let y=b.
parent;y;y=y.parent)if(y.type==="atrule"&&/^(mixin|function)$/.test(y.name))return;let n=ge(b.parent?.type==="rule"?b.parent:void 0),u=C.get(b.prop)??[];u.push(
{value:b.value,scopes:n,candidateOnly:d}),C.set(b.prop,u)});L(t,!1);for(let f of e.siblingStyles??[])try{L(f.scss?he.default.parse(f.css):oe.default.parse(f.css),
!0)}catch{}let k=new Set(e.registeredCustomProperties);t.walkAtRules("property",f=>{k.add(f.params.trim())});let p=f=>({subjectSelectors:f.selectors,partialSubject:!0,
subjectClassesUnknown:f.subjectClassesUnknown,subjectIdUnknown:f.subjectIdUnknown,subjectOptionalSelectors:f.subjectOptionalSelectors}),$=(f,d)=>!!f.subjectClassesUnknown&&
d.startsWith("class:")||!!f.subjectIdUnknown&&d.startsWith("id:")||!!f.subjectOptionalSelectors?.some(b=>a(b).some(n=>n.terminal.includes(d))),z=(f,d)=>{let b=f.
subjectSelectors;if(!b)return!0;if(!d.subjectKnown&&!f.partialSubject)return!1;let n=new Set(b.flatMap(y=>a(y).flatMap(_=>_.terminal))),u=y=>$(f,y);return d.required.
every(y=>u(y)||n.has(y))&&!d.excluded.some(y=>!u(y)&&n.has(y))},R=(f,d)=>{let b=f.selector;return!z(f,d)||!d.controlled?!1:b===":host"?!!e.componentStyles&&d.anchors.
length===1&&d.terminal[0]===":host":b===d.selector&&d.simple},x=(f,d)=>{let b=f.selector;if(!z(f,d))return!1;if(b===":host")return e.componentStyles?!0:f.origin?.
host?z(p(f.origin),d)||!!e.nativeSubjects?.some(u=>!u.hostDetached&&u.applicationId===f.applicationId&&z(p(u),d)):!1;if((f.partialSubject||f.subjectClassesUnknown||
f.subjectIdUnknown||f.subjectOptionalSelectors?.length)&&(d.anchors.some(y=>$(f,y))||!d.required.length))return!0;let n=a(b);return n.length===1&&n[0].simple&&n[0].
controlled&&n[0].terminal.some(u=>d.anchors.includes(u)||d.wildcard&&!d.required.length)},g=new WeakMap,l=1,D=f=>{if(!f)return 0;let d=g.get(f);return d||(d=l++,
g.set(f,d)),d},G=new Map,m=new Map,w=(f,d,b,n,u="all")=>{let y=`${D(n)}:${D(d)}:${D(b)}:${u}:${JSON.stringify(f)}`,_=G.get(y);if(_)return _;let H=W=>{let P=(e.scopedCustomProperties??
[]).filter(i=>(u!=="own"||!i.incomingHost)&&(!n||!i.applicationId||i.applicationId===n)),N=d&&e.nativeSubjects?.find(i=>i.subjectId===d&&(!n||i.applicationId===
n)),E=e.hostSubjects?.find(i=>i.applicationId===n),j=b&&n&&E?E:b,v=j?p(j):d&&(P.find(i=>i.subjectId===d&&!i.inherited&&i.partialSubject)??P.find(i=>i.subjectId===
d&&!i.inherited)??(N?p(N):void 0));m.has(n)||m.set(n,{selectors:[":host"],host:!0,applicationId:n});let M=E??b??m.get(n),T=C.get(W)??[],S=[],I=new Map,F=e.customPropertyWrites!==
void 0&&e.customPropertyWrites!=="unknown",h=!r&&f.every(i=>i.controlled)&&F&&!k.has(W),V=j?f.some(i=>z(p(j),i)):N?f.some(i=>z(p(N),i)):!!E&&f.some(i=>z(p(E),i)||
e.nativeSubjects?.some(J=>!J.hostDetached&&J.applicationId===n&&z(p(J),i)));if((N?.untrackedSupply||E?.untrackedSupply&&!N?.hostDetached&&V)&&(h=!1),u!=="own"&&
E?.supply&&!N?.hostDetached&&V&&!(k.has(W)&&(d||f.every(i=>!!i.pseudoElement)))){let i=E.supply(W);S.push(...i.candidates),i.candidates.length&&(h=!1)}if(u==="a\
ll"&&N?.sameHost&&V&&!(k.has(W)&&f.every(i=>!!i.pseudoElement))){let i=N.sameHost(W);S.push(...i.candidates),i.candidates.length&&(h=!1)}if(u==="all"&&N&&!N.hostDetached&&
!k.has(W)){let i=e.hostInheritance?.get(N)?.(W);i?.candidates.length&&(S.push(...i.candidates),h=!1)}if(!k.has(W))for(let i of N?.nativeAncestors??[]){i.untrackedSupply&&
(h=!1);let J=i.sameHost?.(W);J?.candidates.length&&(S.push(...J.candidates),h=!1);for(let B of T)for(let Y of B.scopes)!Y.subjectKnown||Y.pseudoElement||Y.terminal.
includes(":host")||!z(p(i),Y)||(S.push({value:B.value,resolve:w([Y],i.subjectId,void 0,i.applicationId)}),h=!1);for(let B of P)if(B.name===W&&B.subjectId===i.subjectId&&
!B.inherited){for(let Y of B.values)S.push({value:Y,resolve:w(i.selectors.flatMap(a),i.subjectId,void 0,i.applicationId),fragments:!!B.fragments&&!B.wholeValues?.
includes(Y)});h=!1}}let ie=new Set;for(let i of f){let J=P.filter(U=>U.name===W&&(b?U.selector===":host":!d||U.subjectId===d||U.selector===":host"&&!N?.hostDetached)),
B=J.filter(U=>R(U,i)),Y=B.length>0&&B.every(U=>U.complete&&U.values.length>0&&U.values.every(te=>!!te.trim()&&!ye.has(te.trim().toLowerCase())));for(let U of J){
let te=!!b||!d&&(i.terminal.includes(":host")||!e.componentStyles&&!!U.origin?.host&&z(p(U.origin),i));!((U.inherited||i.pseudoElement||U.selector===":host"&&!te)&&
k.has(W))&&x(U,i)&&ie.add(U)}(B.length&&!Y||F&&e.customPropertyWrites!=="unknown"&&e.customPropertyWrites?.has(W)&&!Y)&&(h=!1);let $e=Y;for(let U of T){let te=!1;
for(let O of U.scopes){if(!e.componentStyles&&O.terminal.includes(":host"))continue;let ae=!!e.componentStyles&&O.terminal.includes(":host")&&!i.terminal.includes(
":host");if(ae&&N?.hostDetached||e.componentStyles&&b&&!O.terminal.includes(":host")||U.candidateOnly&&e.componentStyles&&!v&&!i.terminal.includes(":host")&&!ae||
O.pseudoElement&&O.pseudoElement!==i.pseudoElement||!O.pseudoElement&&i.pseudoElement&&k.has(W)||ae&&k.has(W))continue;O.controlled||(h=!1);let Ve=i.simple&&O.excluded.
some(re=>i.terminal.includes(re)),ke=O.required.length?O.required:O.terminal;if(ae&&E?z(p(E),O):v?ae||z({...v,partialSubject:!0},O):!Ve&&(!O.required.length&&O.
wildcard||!ke.length||ke.some(re=>re===":host"?e.componentStyles:i.anchors.includes(re)))){te=!0;let re=I.get(U)??new Set;re.add(O),I.set(U,re);let Ie=O.conditions.
every(be=>i.conditions.includes(be)),Ue=!!v&&[...O.required,...O.excluded].some(be=>$(v,be)),De=!v||!ae&&!Ue&&z({...v,partialSubject:!1,subjectClassesUnknown:!1,
subjectIdUnknown:!1,subjectOptionalSelectors:[]},O);!U.candidateOnly&&O.controlled&&Ie&&De&&(O.simple||O.selector===i.selector)&&($e=!0)}}te&&ye.has(U.value.trim().
toLowerCase())&&(h=!1)}$e||(h=!1)}for(let[i,J]of I)if(d)for(let B of J)S.push({value:i.value,resolve:w([B],B.terminal.includes(":host")?void 0:d,B.terminal.includes(
":host")?M:b,n)});else S.push({value:i.value,resolve:w([...J],void 0,b,n)});for(let i of ie)for(let J of i.values){let B=i.origin?i.origin.selectors.flatMap(a):
f;S.push({value:J,resolve:w(B,i.origin?i.origin.subjectId:i.subjectId??d,i.origin?i.origin.host?i.origin:void 0:b,i.origin?.applicationId??i.applicationId??n),fragments:!!i.
fragments&&!i.wholeValues?.includes(J)})}if(!(k.has(W)&&f.every(i=>i.pseudoElement)))for(let i of e.customPropertyValues?.get(W)??[])S.push({value:i,resolve:w(f,
d,b,n)});return{complete:h,candidates:S}},q=new Set,X=W=>{if(q.has(W))return{complete:!1,candidates:[]};q.add(W);try{return H(W)}finally{q.delete(W)}};return G.
set(y,X),X},A=e.hostSubjects??[],K=new Map,Q=f=>{if(!K.size)for(let d of e.nativeSubjects??[]){let b=K.get(d.applicationId);b?b.push(d):K.set(d.applicationId,[d])}
return A.flatMap(d=>f.flatMap(b=>{if(e.componentStyles&&b.terminal.includes(":host"))return[w([b],void 0,d,d.applicationId)];let u=(K.get(d.applicationId)?.filter(
y=>z(p(y),b))??[]).map(y=>w([b],y.subjectId,void 0,d.applicationId));return e.componentStyles&&u.length||!e.componentStyles&&e.hostConsumers&&!e.hostConsumers.has(
d)?u:!e.componentStyles&&u.length?[w([b],void 0,void 0,d.applicationId),...u]:[w([b],void 0,void 0,d.applicationId)]}))};return f=>{if(c)return w(f,c.subjectId,
c.host?c:void 0,c.applicationId,o);if(!A.length)return w(f);let d;return b=>{d??=Q(f);let n=d.map(u=>u(b));return{complete:n.length>0&&n.every(u=>u.complete),candidates:n.
flatMap(u=>u.candidates)}}}}function Qe(t,e,r="all"){let c=e.selectors.flatMap(o=>ge(oe.default.rule({selector:o})));return qe(oe.default.root(),t,!1,e,r)(c)}function ce(t){
return(0,se.default)(t).walk(e=>{if(e.type==="function"&&e.value.toLowerCase()==="selector")return!1;if(e.type==="function"&&e.value.toLowerCase()==="style"){e.
before="",e.after="";let r=e.nodes.find(c=>c.type==="div"&&c.value===":");return r?.type==="div"&&(r.before="",r.after=""),!1}e.type==="space"&&(e.value=" "),(e.
type==="function"||e.type==="div")&&(e.before="",e.after="")}).toString().trim()}function Ee(t){let e=[];for(let r=t.parent;r;r=r.parent)if(r.type==="rule"&&e.push(
JSON.stringify(["selector",r.selector])),r.type==="atrule"){let c=r,o=/^(media|container)$/i.test(c.name)?ce(c.params):c.params;e.push(JSON.stringify(["at-rule",
c.name,o]))}return["Stylesheet",...e.reverse()]}function Xe(t){if(t.parent?.type!=="rule"||!/^(?:1px|-1px|inset\(50%\))$/.test(t.value))return!1;let e=new Map;for(let s of t.
parent.nodes){if(s.type==="comment")continue;if(s.type!=="decl")return!1;let a=s.prop.toLowerCase();if(e.has(a)||/^(?:all|overflow-.+|white-space-.+|text-wrap.*)$/.
test(a))return!1;e.set(a,s.value)}let r=(s,a)=>e.get(s)===a,c=r("width","1px")&&r("height","1px"),o=r("inline-size","1px")&&r("block-size","1px");return!(c||o)||
!r("position","absolute")||!r("overflow","hidden")||!r("clip-path","inset(50%)")||!r("white-space","nowrap")?!1:c&&/^(width|height)$/.test(t.prop)||o&&/^(inline-size|block-size)$/.
test(t.prop)||t.prop==="clip-path"||t.prop==="margin"&&t.value==="-1px"}function Ye(t,e,r,c=!1){try{let o=c?he.default.parse(t):oe.default.parse(t),s=qe(o,r,c);
o.walkAtRules(a=>{if(/^(media|container)$/.test(a.name)){let C=`@${a.name} ${a.params}`,L={...e,offset:e.offset+(a.source?.start?.offset??0)};if(/\$|#\{/.test(a.
params))r.emit(ee(L,"unresolved","warning","Dynamic query threshold cannot be resolved without Sass expansion.","Review compiled queries separately.",C));else if(/[+-]?(?:\d*\.)?\d+(?:px|em|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc)\b/i.
test(a.params)){let k=ee(L,"literal-token","error","Fixed query dimensions need an explicit geometry exception.","Record a narrow exception explaining the respo\
nsive threshold.",C),p=(0,ne.withBaselineSubject)(k,"CSS at-rule",a.name,ce(a.params));r.emit((0,ne.withBaselineContext)(p,...Ee(a)))}}if(/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.
test(a.name)&&(c||/\$|#\{/.test(a.params))){let C=a.source?.start?.offset??0;r.emit(ee({...e,offset:e.offset+C},"unresolved","warning",`Sass @${a.name} requires\
 expansion; its resulting declarations are unverified.`,"Review compiled styles separately or replace with statically inspectable declarations.",a.toString()))}}),
o.walkDecls(a=>{if(c&&a.prop.startsWith("$")){r.emit(ee({...e,offset:e.offset+(a.source?.start?.offset??0)},"unresolved","warning","Sass variable requires expan\
sion before its use can be verified.","Review compiled styles separately.",a.toString()));return}let C=a.source?.start?.offset??0;a.prop.startsWith("--")&&r.recordProperty?.(
a.prop,e.file);let L=a.parent?.type==="rule"?a.parent.selector:void 0;if(Xe(a)){r.checked();return}let k=L?`${L}{${a.toString()}}`:a.toString(),p=`${a.prop}:${a.
value} :: `,$={...r,emit:z=>{let R={...z,source:k+(z.source.startsWith(p)?" :: "+z.source.slice(p.length):"")};r.emit(z.severity==="error"?(0,ne.withBaselineContext)(
R,...Ee(a)):R)}};le(a.prop,a.value,{...e,offset:e.offset+C},$,s(ge(a.parent?.type==="rule"?a.parent:void 0)))})}catch(o){let s=o,C=t.split(`
`).slice(0,Math.max(0,(s.line??1)-1)).reduce((L,k)=>L+k.length+1,0)+(s.column??1)-1;r.emit(ee({...e,offset:e.offset+C},"parse-error","error",s.reason??s.message??
"Cannot parse CSS.","Repair CSS syntax before rerunning the check.",t))}}function Ze(t){let e=0,r=0;for(let c=0;c<t.length;c++)t[c]==="["||t[c]==="("?e++:t[c]===
"]"||t[c]===")"?e--:t[c]===":"&&e===0&&(r=c+1);return t.slice(r).replace(/^!/,"").replace(/!$/,"")}var me={"sr-only":["width","1px"],border:["border-width","1px"],
ring:["border-width","1px"],outline:["border-width","1px"],rounded:["border-radius","default"],shadow:["box-shadow","default"],blur:["filter","default"],"backdr\
op-blur":["filter","default"]};for(let t of["grayscale","invert","sepia","backdrop-grayscale","backdrop-invert","backdrop-sepia"])me[t]=[t.startsWith("backdrop-")?
"backdrop-filter":"filter",`${t.replace(/^backdrop-/,"")}(1)`];function Me(){let t={p:"padding",px:"padding-inline",py:"padding-block",pt:"padding-top",pr:"padd\
ing-right",pb:"padding-bottom",pl:"padding-left",ps:"padding-inline-start",pe:"padding-inline-end",m:"margin",mx:"margin-inline",my:"margin-block",mt:"margin-to\
p",mr:"margin-right",mb:"margin-bottom",ml:"margin-left",ms:"margin-inline-start",me:"margin-inline-end",gap:"gap","gap-x":"column-gap","gap-y":"row-gap","space\
-x":"margin-inline","space-y":"margin-block",w:"width",h:"height",size:"width","min-w":"min-width","min-h":"min-height","max-w":"max-width","max-h":"max-height",
basis:"flex-basis",inset:"inset","inset-x":"inset-inline","inset-y":"inset-block",top:"top",right:"right",bottom:"bottom",left:"left",start:"inset-inline-start",
end:"inset-inline-end",leading:"line-height",tracking:"letter-spacing",opacity:"opacity",duration:"transition-duration",delay:"transition-delay",ease:"transitio\
n-timing-function",animate:"animation",transition:"transition",fill:"fill",stroke:"stroke",accent:"accent-color",caret:"caret-color",decoration:"text-decoration\
-color","underline-offset":"text-underline-offset","translate-x":"translate","translate-y":"translate",scale:"scale",rotate:"rotate",blur:"filter","backdrop-blu\
r":"backdrop-filter",brightness:"filter",contrast:"filter",saturate:"filter"};Object.assign(t,{"grid-cols":"grid-template-columns","grid-rows":"grid-template-ro\
ws","auto-cols":"grid-auto-columns","auto-rows":"grid-auto-rows","bg-size":"background-size","bg-position":"background-position"});for(let[r,c]of Object.entries(
{"scroll-p":"scroll-padding","scroll-px":"scroll-padding-inline","scroll-py":"scroll-padding-block","scroll-pt":"scroll-padding-top","scroll-pr":"scroll-padding\
-right","scroll-pb":"scroll-padding-bottom","scroll-pl":"scroll-padding-left","scroll-m":"scroll-margin","scroll-mx":"scroll-margin-inline","scroll-my":"scroll-\
margin-block","scroll-mt":"scroll-margin-top","scroll-mr":"scroll-margin-right","scroll-mb":"scroll-margin-bottom","scroll-ml":"scroll-margin-left","border-spac\
ing":"border-spacing","border-spacing-x":"border-spacing-x","border-spacing-y":"border-spacing-y"}))t[r]=c;let e=[...Object.keys(t),"from","via","to","bg","text",
"font","shadow","rounded","rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-es","rounded-ee","rounded-t\
l","rounded-tr","rounded-bl","rounded-br","border","border-x","border-y","border-t","border-r","border-b","border-l","border-s","border-e","divide","divide-x","\
divide-y","ring-offset","ring","outline-offset","outline"];Object.assign(t,{block:"block-size",inline:"inline-size","min-inline":"min-inline-size","max-inline":"\
max-inline-size","min-block":"min-block-size","max-block":"max-block-size",flex:"flex",aspect:"aspect-ratio",object:"object-position",placeholder:"color",filter:"\
filter","backdrop-filter":"backdrop-filter",columns:"columns",tab:"tab-size",zoom:"zoom",align:"vertical-align","list-image":"list-style-image","scrollbar-thumb":"\
scrollbar-color","scrollbar-track":"scrollbar-color",mask:"mask-image","mask-size":"mask-size","mask-position":"mask-position",pbs:"padding-block-start",pbe:"pa\
dding-block-end",mbs:"margin-block-start",mbe:"margin-block-end","inset-s":"inset-inline-start","inset-e":"inset-inline-end","inset-bs":"inset-block-start","ins\
et-be":"inset-block-end",translate:"translate","translate-z":"translate",perspective:"perspective",transform:"transform",origin:"transform-origin","perspective-\
origin":"perspective-origin","object-position":"object-position",indent:"text-indent","scale-x":"scale","scale-y":"scale","scale-z":"scale","rotate-x":"rotate",
"rotate-y":"rotate","rotate-z":"rotate",skew:"transform","skew-x":"transform","skew-y":"transform","drop-shadow":"filter","text-shadow":"text-shadow","inset-sha\
dow":"box-shadow","inset-ring":"outline-width"});for(let[r,c]of Object.entries({s:"inline-start",e:"inline-end",bs:"block-start",be:"block-end"}))t[`scroll-p${r}`]=
`scroll-padding-${c}`,t[`scroll-m${r}`]=`scroll-margin-${c}`;for(let r of["brightness","contrast","grayscale","hue-rotate","invert","opacity","saturate","sepia",
"blur"])r!=="opacity"&&(t[r]="filter"),t[`backdrop-${r}`]="backdrop-filter";for(let r of["x","y","t","r","b","l"])for(let c of["from","to"])t[`mask-${r}-${c}`]=
"mask-position";return t["mask-radial-at"]="mask-position",e.push(...Object.keys(t),"border-bs","border-be","divide-bs","divide-be"),{mapping:t,prefixes:e}}function et(){
return[...Object.keys(me),...Me().prefixes]}function tt(t){if(t==="sr-only")return me[t];let e=/^\[([\w-]+):(.+)\]$/.exec(t);if(e)return[e[1],e[2].replace(/_/g,
" ")];let r=/^-?(bg|mask)-(linear|radial|conic)(?:-(.+))?$/.exec(t);if(r){let[,D,G,m]=r;if(D==="mask"&&/^(from|to)(?:-|$)/.test(m??"")){let K=m.replace(/^(from|to)-/,
""),Q=/^[[(]([a-z-]+):/.exec(K)?.[1],f=K.startsWith("(")?`var(${K.slice(1,-1).replace(/^[a-z-]+:/,"")})`:K.startsWith("[")?K.slice(1,-1).replace(/^[a-z-]+:/,"").
replace(/_/g," "):K;return[Q==="color"?"color":"mask-position",f]}if(D==="mask"&&G==="radial"&&m){if(["circle","ellipse"].includes(m))return;let K=m.startsWith(
"at-"),Q=K?m.slice(3):m,f=Q.startsWith("(")?`var(${Q.slice(1,-1).replace(/^[a-z-]+:/,"")})`:Q.startsWith("[")?Q.slice(1,-1).replace(/^[a-z-]+:/,"").replace(/_/g,
" "):Q;return[K?"mask-position":"mask-size",f]}let w=D==="mask"?"mask-image":"background-image",A=`${G}-gradient`;return m?.startsWith("[")&&m.endsWith("]")?[w,
`${A}(${m.slice(1,-1).replace(/_/g," ")})`]:m?.startsWith("(")&&m.endsWith(")")?[w,`${A}(var(${m.slice(1,-1)}))`]:G==="linear"&&/^to-(t|tr|r|br|b|bl|l|tl)$/.test(
m??"")?[w,`linear-gradient(to ${{t:"top",tr:"top right",r:"right",br:"bottom right",b:"bottom",bl:"bottom left",l:"left",tl:"top left"}[m.slice(3)]})`]:/^\d+(?:\.\d+)?$/.
test(m??"")?[w,`${A}(${t.startsWith("-")?"-":""}${m}deg)`]:m?[w,`${A}(${m})`]:[w,`${A}(transparent)`]}let c=/^-?([a-z][a-z-]*?)-(.+)$/.exec(t);if(!c)return me[t];
let[,o,s]=c,{mapping:a,prefixes:C}=Me(),L=t.replace(/^-/,""),k=C.sort((D,G)=>G.length-D.length).find(D=>L.startsWith(`${D}-`));k&&(o=k,s=L.slice(k.length+1));let p=/^[[(]([a-z-]+):/.
exec(s)?.[1],$=s.startsWith("[")&&s.endsWith("]")?s.slice(1,-1).replace(/_/g," ").replace(/^[a-z-]+:/,""):void 0,z=$!==void 0&&!$.startsWith("var(")&&/\b(?:calc|min|max|clamp|mod|rem|sin|cos|tan|asin|acos|atan|atan2|pow|sqrt|hypot|log|exp|round)\(/.
test($),R=z||$!==void 0&&/^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:cm|mm|Q|in|pc|pt|px|em|ex|ch|rem|lh|rlh|vw|vh|vmin|vmax|vb|vi|svw|svh|lvw|lvh|dvw|dvh|cqw|cqh|cqi|cqb|cqmin|cqmax)$/.
test($),x=$!==void 0&&/^[+-]?(?:\d*\.)?\d+%$/.test($),g=a[o];if(o==="decoration"&&(g=p?["length","number"].includes(p)?"text-decoration-thickness":"text-decorat\
ion-color":R||/^(?:\d|\[\d|auto$|from-font$)/.test(s)?"text-decoration-thickness":"text-decoration-color"),o==="stroke"&&(g=p?["length","number","percentage"].includes(
p)?"stroke-width":"stroke":R||x||/^\d|^\[\d/.test(s)?"stroke-width":"stroke"),/^mask-[xytblr]-(from|to)$/.test(o)&&p==="color"&&(g="color"),/^(from|via|to)$/.test(
o)&&(g=p?["length","percentage"].includes(p)?"background-position":"background-color":R||x?"background-position":"background-color"),o==="bg"){if(/^(auto|cover|contain)$/.
test(s))return["background-size",s];if(/^(fixed|local|scroll|clip-|origin-|repeat|no-repeat|gradient-to-|center|top|bottom|left|right|none)/.test(s))return;g=p?
{image:"background-image",length:"background-size",size:"background-size","bg-size":"background-size",percentage:"background-position",position:"background-posi\
tion"}[p]??"background-color":/^\[(?:repeating-)?(?:linear|radial|conic)-gradient\(|^\[url\(/.test(s)?"background-image":R||x?"background-position":"background-\
color"}if(o==="text"){if(/^(left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)$/.test(s))return;g=p?["length","percentage","absolute-\
size","relative-size"].includes(p)?"font-size":"color":/^(?:size-|xs(?:\/|$)|sm(?:\/|$)|base(?:\/|$)|lg(?:\/|$)|[2-9]?xl(?:\/|$))/.test(s)||R||x||$!==void 0&&/^(xx?-small|small|medium|large|xx?-large|xxx-large|larger|smaller)$/.
test($)?"font-size":"color"}if(o==="font"&&(g=p?["family-name","generic-name"].includes(p)?"font-family":"font-weight":/^(family-|sans$|serif$|mono$)/.test(s)||
$!==void 0&&!$.startsWith("var(")&&!z&&!/^[\d.]/.test($)?"font-family":"font-weight"),/^rounded(?:-(?:s|e|t|r|b|l|ss|se|es|ee|tl|tr|bl|br))?$/.test(o)&&(g="bord\
er-radius"),/^divide-(x|y)$/.test(o)&&s==="reverse"||o==="ring"&&s==="inset")return;if(/^(?:border|divide)(?:-(?:x|y|t|r|b|l|s|e|bs|be))?$/.test(o)){if(we.includes(
s))return;g=p?p==="length"?"border-width":"border-color":R||/^(?:\d+|\[\d.*\])$/.test(s)?"border-width":"border-color"}if(/^(ring|ring-offset|outline|outline-offset)$/.
test(o)){if(we.includes(s))return;g=o==="outline-offset"?"outline-width":p?p==="length"?"outline-width":"outline-color":R||/^(?:\d+|\[\d.*\])$/.test(s)?"outline\
-width":"outline-color"}if(["shadow","text-shadow","inset-shadow","drop-shadow"].includes(o)&&p==="color"&&(g="color"),o==="inset-ring"&&p==="color"&&(g="outlin\
e-color"),!g)return;let l=s;if(l.startsWith("[")&&l.endsWith("]")?l=l.slice(1,-1).replace(/_/g," ").replace(/^(color|length|number|percentage|family-name|generic-name|absolute-size|relative-size|image|url|size|bg-size|position):/,
""):l.startsWith("(")&&l.endsWith(")")?l=`var(${l.slice(1,-1).replace(/^(color|length|number|percentage|family-name|generic-name|absolute-size|relative-size|image|url|size|bg-size|position):/,
"")})`:/^color-/.test(l)?l=`var(--ui-color-${l.slice(6)})`:/^size-/.test(l)?l=`var(--ui-${g==="font-size"?"text":"size"}-${l.slice(5)})`:o==="font"&&l.startsWith(
"family-")?l=`var(--ui-font-${l.slice(7)})`:o==="font"&&l.startsWith("weight-")?l=`var(--ui-weight-${l.slice(7)})`:/^(p(?:[xytrblse]|bs|be)?|m(?:[xytrblse]|bs|be)?|gap(?:-[xy])?|space-[xy]|scroll-[pm](?:[xytrblse]|bs|be)?|border-spacing(?:-[xy])?)$/.
test(o)&&!/^\d|auto$/.test(l)?l=`var(--ui-space-${l})`:o==="leading"&&!/^\d|none$|tight$|snug$|normal$|relaxed$|loose$/.test(l)?l=`var(--ui-leading-${l})`:o.startsWith(
"rounded")&&!/^(none|sm|md|lg|xl|[2-4]xl|full)$/.test(l)&&(l=`var(--ui-radius-${l})`),/^grid-(cols|rows)$/.test(o)&&/^\d+$/.test(l)&&(l=`repeat(${l},minmax(0,1f\
r))`),/^auto-(cols|rows)$/.test(o)&&l==="fr"&&(l="minmax(0,1fr)"),/^auto-(cols|rows)$/.test(o)&&l==="min"&&(l="min-content"),/^auto-(cols|rows)$/.test(o)&&l==="\
max"&&(l="max-content"),o==="aspect"&&l==="square"&&(l="1/1"),o==="aspect"&&l==="video"&&(l="16/9"),l==="full"&&/^(width|height|.*-width|.*-height)$/.test(g)&&(l=
"100%"),l==="min"&&/width|height/.test(g)&&(l="min-content"),l==="max"&&/width|height/.test(g)&&(l="max-content"),l==="fit"&&/width|height/.test(g)&&(l="fit-con\
tent"),l==="none"&&g==="border-radius"&&(l="0"),g==="opacity"&&l==="100"&&(l="1"),/^scale(?:-[xyz])?$/.test(o)&&/^\d+(?:\.\d+)?$/.test(l)&&(l=String(Number(l)/100)),
/^(rotate(?:-[xyz])?|skew(?:-[xy])?|hue-rotate|backdrop-hue-rotate)$/.test(o)&&/^\d+(?:\.\d+)?$/.test(l)&&(l+="deg"),/^skew(?:-[xy])?$/.test(o)&&(l=`${o==="skew\
-x"?"skewX":o==="skew-y"?"skewY":"skew"}(${l})`),o!=="opacity"&&!(o==="drop-shadow"&&p==="color")&&/^(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(o)){let D=o.replace(/^backdrop-/,"");D!=="blur"&&D!=="drop-shadow"&&D!=="hue-rotate"&&/^\d+(?:\.\d+)?$/.test(l)&&(l=String(Number(l)/100)),l=`${D}(${l})`}return t.
startsWith("-")&&(l=`calc(-1 * ${l})`),[g,l]}function rt(t,e,r,c){for(let o of t.matchAll(/\S+/g)){let s=o[0],a={...e,offset:e.offset+(o.index??0)};if(c?.has(s))
continue;let C=Ze(s),L=new Set,k=x=>{L.has(x.rule)||(L.add(x.rule),r.emit((0,ne.withBaselineSubject)({...x,source:s},"CSS utility",s)))},p=0,$=0;for(let x=0;x<s.
length;x++){let g=s[x];if(g==="["||g==="(")p++;else if(g==="]"||g===")")p--;else if(g===":"&&p===0){let l=s.slice($,x);for(let D of r.utilities?.variantThresholds(
l)??[])le("width",D,a,{...r,emit:k});$=x+1}}let z;try{z=r.utilities?.(C)}catch(x){k(ee(a,"parse-error","error",`Cannot parse utility: ${x instanceof Error?x.message:
String(x)}`,"Repair the utility syntax before rerunning the check.",s));continue}if(z){for(let[x,g]of z)le(x,g,a,{...r,emit:k});continue}let R=tt(C.replace(/\/(\d+|\[.+\])$/,
""));if(R){le(R[0],R[1],a,{...r,emit:k});let x=/\/(\d+|\[.+\])$/.exec(C);x&&le(R[0]==="font-size"?"line-height":"opacity",R[0]==="font-size"?x[1].replace(/^\[|\]$/g,
""):/^\d+$/.test(x[1])?String(Number(x[1])/100):x[1].replace(/^\[|\]$/g,""),a,{...r,emit:k})}}}function st(t,e=!1){let r=new Set;try{(e?he.default.parse(t):oe.default.
parse(t)).walkRules(o=>{let s=o;for(;s;){if(s.type==="rule"){let a=s.selector;if(/\$|#\{/.test(a)||e&&a.includes("&"))return}if(e&&s.type==="atrule"){let a=s;if(/^(mixin|function|if|else|for|each|while)$/.
test(a.name)||/\$|#\{/.test(a.params))return}s=s.parent}try{(0,ve.default)(a=>{a.walkClasses(C=>{r.add(C.value)})}).processSync(o.selector)}catch{}})}catch{}return r}0&&(module.exports={checkCSS,checkClasses,checkStyle,collectLocalClasses,customPropertyResolver,diagnostic,fallbackUtilityRoots});
