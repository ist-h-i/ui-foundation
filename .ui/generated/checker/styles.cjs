"use strict";var Ue=Object.create;var ie=Object.defineProperty;var Ve=Object.getOwnPropertyDescriptor;var De=Object.getOwnPropertyNames;var Ie=Object.getPrototypeOf,Oe=Object.prototype.hasOwnProperty;var we=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(s){throw e=0,s}},Fe=(t,e)=>{for(var s in e)ie(t,s,{get:e[s],enumerable:!0})},ve=(t,e,s,c)=>{
if(e&&typeof e=="object"||typeof e=="function")for(let n of De(e))!Oe.call(t,n)&&n!==s&&ie(t,n,{get:()=>e[n],enumerable:!(c=Ve(e,n))||c.enumerable});return t};var ae=(t,e,s)=>(s=t!=null?Ue(Ie(t)):{},ve(e||!t||!t.__esModule?ie(s,"default",{value:t,enumerable:!0}):s,t)),He=t=>ve(ie({},"__esModule",{value:!0}),t);var ke=we((rt,$e)=>{$e.exports=require("./vendor/postcss.cjs").postcss});var xe=we((ot,Se)=>{Se.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var et={};Fe(et,{checkCSS:()=>Je,checkClasses:()=>Ye,checkStyle:()=>oe,collectLocalClasses:()=>Ze,customPropertyResolver:()=>Be,diagnostic:()=>Q,fallbackUtilityRoots:()=>Qe});
module.exports=He(et);var ee=ae(ke(),1),ue=ae(xe(),1),Z=ae(require("./vendor/postcss-value-parser.cjs"),1),me=ae(require("./vendor/postcss-selector-parser.cjs"),1),
te=require("./application.cjs"),le=/^(calc|min|max|clamp)$/,pe=new Set(["inherit","initial","unset","revert","revert-layer"]),ge=["none","hidden","solid","dashe\
d","dotted","double","groove","ridge","inset","outset"],G=["transparent","currentcolor"],Pe=["min-content","max-content","fit-content"],ze=["auto","none",...Pe,
"stretch","contain"],Ce={categories:["color"],keywords:G};function Ke(t){let e=t.toLowerCase();if(/^(fill|stroke)$/.test(e))return{categories:["color"],keywords:[
...G,"none"]};if(/^(color|text-fill-color|background-color|accent-color|caret-color|fill|stroke|stop-color|flood-color|lighting-color|text-decoration-color|text-emphasis-color|column-rule-color|scrollbar-color)$/.
test(e))return Ce;if(e==="background"||e==="background-image"||e==="mask-image"||e==="list-style-image")return{categories:["color","size","space"],keywords:[...G,
"none","center","left","right","top","bottom","repeat","no-repeat","repeat-x","repeat-y","space","round","cover","contain","scroll","fixed","local","border-box",
"padding-box","content-box"]};if(e==="font-family")return{categories:["font"]};if(e==="font-size")return{categories:["text"]};if(e==="font-weight")return{categories:[
"weight"]};if(e==="line-height")return{categories:["leading"],keywords:["normal"]};if(e==="font")return{categories:["font","text","leading","weight"],keywords:[
"normal","italic","oblique","small-caps"]};if(e==="text-decoration")return{categories:["color","border"],keywords:[...G,"none","underline","overline","line-thro\
ugh","solid","double","dotted","dashed","wavy","auto","from-font"]};if(e==="text-emphasis")return{categories:["color"],keywords:[...G,"none","filled","open","do\
t","circle","double-circle","triangle","sesame"]};if(/^(letter-spacing|word-spacing|text-indent)$/.test(e))return{categories:["space"],keywords:["normal"]};if(/^(margin|padding|scroll-margin|scroll-padding)(-|$)/.
test(e)||/^(gap|row-gap|column-gap)$/.test(e))return{categories:["space","border"],keywords:["auto","normal"]};if(/^border(?:-(?:top|right|bottom|left|top-left|top-right|bottom-left|bottom-right|start-start|start-end|end-start|end-end))?-radius$/.
test(e)||e==="border-radius")return{categories:["radius"]};if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*(?:-color)$/.test(
e))return Ce;if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*(?:-width)$/.test(e)||/^(outline-offset|text-decoration-thickness|text-underline-offset|stroke-width)$/.
test(e))return{categories:["border"],keywords:["auto","from-font"]};if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*$/.test(
e))return{categories:["border","color"],keywords:[...ge,...G]};if(/^border-spacing(?:-[xy])?$/.test(e))return{categories:["space","border"]};if(/^border-image(?:-source)?$/.
test(e))return{categories:["color","border","size","space"],keywords:[...G,"none","fill","stretch","repeat","round","space","auto"]};if(/^border-image-(?:slice|width|outset)$/.
test(e))return{categories:["border","size","space"],keywords:["auto","fill"]};if(/^(?:min-|max-)?(?:width|height|inline-size|block-size)$/.test(e)||e==="flex-ba\
sis")return{categories:["size","space","border"],keywords:ze,full:!0};if(/^(?:top|right|bottom|left|inset(?:-(?:block|inline)(?:-(?:start|end))?)?)$/.test(e))return{
categories:["size","space","border"],keywords:["auto"]};if(/^((?:background|mask)-(?:size|position|position-x|position-y)|object-position|transform-origin|perspective-origin)$/.
test(e))return{categories:["size","space"],keywords:["auto","cover","contain","center","left","right","top","bottom"]};if(/^(grid-template-(?:columns|rows)|grid-auto-(?:columns|rows))$/.
test(e))return{categories:["size","space"],keywords:[...ze,"subgrid","masonry"]};if(e==="flex")return{categories:["size","space","border"],keywords:["auto","non\
e","content",...Pe]};if(/^(stroke-dasharray|stroke-dashoffset)$/.test(e))return{categories:["border","size"],keywords:["none"]};if(e==="columns"||e==="column-wi\
dth"||e==="tab-size"||e==="vertical-align")return{categories:["size","space"],keywords:["auto","baseline","sub","super","text-top","text-bottom","middle","top",
"bottom"]};if(e==="zoom")return{categories:["size"],keywords:["normal"],identity:!0};if(e==="aspect-ratio")return{categories:["size"],keywords:["auto"]};if(/^(box-shadow|text-shadow)$/.
test(e))return{categories:["color","size","space","border"],keywords:["none","inset",...G]};if(/^(opacity|fill-opacity|stroke-opacity|stop-opacity)$/.test(e))return{
categories:["opacity"],identity:!0};if(/^(animation|transition)(?:-(?:duration|delay|timing-function))?$/.test(e))return{categories:["motion"],keywords:["none"],
identity:!1};if(e==="transform"||e==="translate"||e==="scale"||e==="rotate"||e==="perspective")return{categories:["size","space"],keywords:["none"],identity:!0};
if(e==="filter"||e==="backdrop-filter")return{categories:["size","color","opacity"],keywords:["none"],identity:!0};if(e==="clip"||e==="clip-path")return{categories:[
"size"],keywords:["auto","none"]}}function Q(t,e,s,c,n,r=""){let l=t.text.slice(0,Math.max(0,t.offset)),P=l.lastIndexOf(`
`);return{file:t.file,line:l.split(`
`).length,column:l.length-P,rule:e,severity:s,message:c,suggestion:n,source:r}}var je=t=>t.filter(e=>e.type!=="space"&&e.type!=="comment");function _e(t,e){let s=new Set,
c=/^(?:min-|max-)?(width|height|inline-size|block-size)$/.exec(t)?.[1],n=/^grid-(?:template|auto)-(?:columns|rows)$/.test(t);if(!c&&!n)return s;let r=c==="width"||
c==="inline-size"?/^100[lsd]?vw$/i:/^100[lsd]?vh$/i;function l(E){if(E.type==="word"&&!n&&r.test(E.value)&&s.add(E),E.type!=="function"||E.unclosed)return;let $=E.
value.toLowerCase(),f=je(E.nodes);if(n&&($==="repeat"||$==="minmax"))f.forEach(l);else if($==="min"&&f.some(y=>y.type==="div"&&y.value===","))f.forEach((y,C)=>{
C&&f[C-1].value!==","||C+1<f.length&&f[C+1].value!==","||(y.type==="word"&&y.value==="100%"&&(n||c==="width"||c==="inline-size")?s.add(y):n||l(y))});else if(!n&&
$==="calc"&&f[0]?.type==="word"&&r.test(f[0].value)&&f.length>1){for(let y=1;y<f.length;)if(f[y++].value!=="-"||(f[y]?.type==="word"&&/^\d+$/.test(f[y].value)&&
f[y+1]?.value==="*"&&(y+=2),f[y]?.type!=="function"||f[y++].value!=="var"))return;s.add(f[0])}}let P=je(e);return n?P.forEach(l):P.length===1&&l(P[0]),s}function oe(t,e,s,c,n){
let r=t.startsWith("--")?t:t.replace(/[A-Z]/g,d=>`-${d.toLowerCase()}`).toLowerCase().replace(/^-(?:webkit|moz|ms|o)-/,""),l=c.policy.semantic[r],P=l?{categories:[
l.category]}:Ke(r),E=!P,$=P??(/var\(\s*--ui-/.test(e)?{categories:["color","font","text","leading","weight","space","radius","size","border","motion","opacity"]}:
void 0);if(!$)return;c.checked();let f=`${t}:${e}`,y=new Map,C,q="",z=!1,p=(d,v,R)=>{let B=/^Concrete value (.+?) in /.exec(R)?.[1],H=B&&/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:[a-z]+|%)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(B);z&&(d==="parse-error"||d==="literal-token"&&B&&!H||d==="unknown-token"&&/Semantic token --ui-[\w-]*- is not defined/.test(R))&&(d="unresolved",v="warnin\
g",R="Incomplete dynamic alias fragment: "+R);let k=v==="error"&&q?`${R} Via ${q}.`:R,L=v==="error"&&(q||c.separateLiteralValues&&d==="literal-token")?`${d}:${k}`:
d;y.has(L)||y.set(L,{rule:d,severity:v,message:k,root:C,alias:v==="error"&&q?q:void 0})},a=(0,Z.default)(e),D=new Set([...$.keywords??[],...pe]),T=r==="transiti\
on"||r==="animation",g=(d,v=$.categories)=>{if(d.startsWith("--ui-p-"))p("primitive-reference","error",`Primitive ${d} must be accessed through a semantic token\
.`);else if(d.startsWith("--ui-")){let R=c.policy.semantic[d];R?v.includes(R.category)?r.endsWith("-duration")||r.endsWith("-delay")?R.type!=="duration"&&p("tok\
en-category","error",`${d} is not a duration token.`):r.endsWith("-timing-function")&&R.type!=="easing"&&p("token-category","error",`${d} is not an easing token\
.`):p("token-category","error",`${d} (${R.category}) does not match ${r} (${v.join(", ")}).`):/^--ui-(color|font|text|leading|weight|space|radius|size|border|motion|opacity)-/.
test(d)?p("unknown-token","error",`Semantic token ${d} is not defined in the policy.`):p("unresolved","warning",`Local UI custom property ${d} cannot be resolve\
d to a semantic token.`)}else p("unresolved","warning",`Custom property ${d} cannot be resolved to a semantic token.`)},b=_e(r,a.nodes),o=[...b].some(d=>d.value===
"100%"),u=d=>d.some(v=>(v.type==="word"||v.type==="div")&&/^(?:[-+*/]|[*/][+-]?(?:\d*\.)?\d+)$/.test(v.value)),h=d=>[...new Set([...d,...d.includes("space")?["s\
ize","border","text"]:[],"leading"])],w=512,j=(d,v="",R=$.categories,B=!1,H=n,k=[])=>{for(let L of d){if(L.type==="space"||L.type==="comment"||L.type==="div")continue;
if(L.type==="function"){let x=L.value.toLowerCase();if(L.unclosed&&p("parse-error","error","Unclosed CSS value function."),!x&&le.test(v)){let N=L.nodes.filter(
m=>m.type!=="space"&&m.type!=="comment"),I=!0,A=!1,M=m=>{I===m&&(A=!0),I=m};for(let m of N)if(m.type==="div")m.value!=="/"&&(A=!0),M(!0);else if(m.type==="word"&&
/^[+*\/-]$/.test(m.value))M(!0);else if(m.type==="word"){let U=m.value.match(/^([*\/])?([+-]?(?:\d*\.)?\d+(?:[a-z%]+)?)([*\/+-])?$/i);U?.[1]&&M(!0),M(!1),U?.[3]&&
M(!0)}else M(!1);N.length?(A||I)&&p("parse-error","error","CSS math group has a missing operand or operator."):p("parse-error","error","Empty CSS math group.");
let W=o&&u(N)?h(R):R;j(L.nodes,v,W,B,H,k);continue}if(x==="var"){let N=L.nodes.find(A=>A.type==="word");if(N){let A=N.value;if(c.policy.semantic[A]||/^--ui-(p|color|font|text|leading|weight|space|radius|size|border|motion|opacity)-/.
test(A)||!H||k.length>=32||w<=0)g(A,R);else{let M=H(A);!k.length&&!M.complete&&!M.candidates.length&&c.documentProperties&&(M=c.documentProperties(A)),M.complete||
g(A,R);for(let W of M.candidates){if(k.some(se=>se.resolve===W.resolve&&se.name===A)){g(A,R);continue}if(w--<=0){g(A,R);break}let m=C;C=W.root;let U=q,K=z;q=`${U?
U+" -> ":""}${A}=${W.value}`,z||=!!W.fragments,j((0,Z.default)(W.value).nodes,v,R,B,W.resolve,[...k,{resolve:W.resolve,name:A}]),C=m,q=U,z=K}}}else p("parse-err\
or","error","var() requires a custom property.");let I=L.nodes.findIndex(A=>A.type==="div"&&A.value===",");I>=0&&j(L.nodes.slice(I+1),v||x,R,B,H,k);continue}if(x===
"url")continue;if(["rgb","rgba","hsl","hsla","hwb","lab","lch","oklab","oklch","color"].includes(x)){R.includes("color")||p("token-category","error",`${x}() col\
or does not match ${r} (${R.join(", ")}).`);let N=L.nodes.findIndex(m=>m.type==="div"&&m.value==="/"),I=L.nodes.map((m,U)=>m.type==="div"&&m.value===","?U:-1).filter(
m=>m>=0),A=N>=0?N:/^(rgba|hsla)$/.test(x)&&I.length?I[I.length-1]:-1,M=A<0?L.nodes:L.nodes.slice(0,A),W=!1;(0,Z.default)(Z.default.stringify(M)).walk(m=>{m.type===
"function"&&(m.value==="var"||m.value==="env")&&(W=!0),m.type==="word"&&/\$|#\{/.test(m.value)&&(W=!0)}),W||p("literal-token","error",`Concrete ${x}() color nee\
ds a semantic color token.`),j(M,x,["color"],!1,H,k),A>=0&&j(L.nodes.slice(A+1),x,["opacity"],!1,H,k);continue}if(x==="color-mix"||/^(?:repeating-)?(?:linear|radial|conic)-gradient$/.
test(x)){R.includes("color")||p("token-category","error",`${x}() image/color does not match ${r} (${R.join(", ")}).`);let N=[[]];for(let m of L.nodes)m.type==="\
div"&&m.value===","?N.push([]):N[N.length-1].push(m);let I=m=>m.filter(U=>U.type!=="space"&&U.type!=="comment"),A=m=>{if(!m)return!1;if(m.type==="word")return/^[+-]?(?:\d*\.)?\d+(?:px|rem|em|%|vh|vw|ch|lh)$/.
test(m.value);if(m.type==="function"&&m.value==="var"){let U=m.nodes.find(K=>K.type==="word")?.value;return!!U&&["size","space"].includes(c.policy.semantic[U]?.
category)}return!1},M=0,W=I(N[0])[0];x==="color-mix"?(j(N[0],x,[],!1,H,k),M=1):(W?.type==="word"&&/^(to|in|from|at|circle|ellipse|closest-side|closest-corner|farthest-side|farthest-corner)$/.
test(W.value)||W?.type==="word"&&/^[+-]?(?:\d*\.)?\d+(?:deg|rad|grad|turn)$/.test(W.value)||x.includes("radial")&&N.length>=2&&A(W))&&(j(N[0],x,["size","space"],
!1,H,k),M=1);for(let m=M;m<N.length;m++){let U=I(N[m]);if(x!=="color-mix"&&m>M&&m<N.length-1&&U.length===1&&A(U[0])){j(U,x,["size","space"],!1,H,k);continue}U.length&&
j([U[0]],x,["color"],!1,H,k),j(U.slice(1),x,x==="color-mix"?["opacity"]:["size","space"],!1,H,k)}continue}if(x==="env"){p("unresolved","warning","Environment-de\
pendent CSS value cannot be statically verified.");continue}if(/^(calc|min|max|clamp|round|mod|rem|abs|sign|pow|sqrt|hypot|log|exp|sin|cos|tan|asin|acos|atan|atan2|linear-gradient|radial-gradient|conic-gradient|repeating-linear-gradient|repeating-radial-gradient|color-mix|drop-shadow|blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|translate[xyz3d]*|scale[xyz3d]*|rotate[xyz3d]*|skew[xy]*|matrix(?:3d)?|perspective|inset|circle|ellipse|polygon|rect|fit-content|repeat|minmax|cubic-bezier|steps|linear)$/.
test(x)){let N=le.test(x)&&R.some(W=>["space","size","border","text","radius"].includes(W)),I=x==="drop-shadow"?["size","space","border","color"]:x==="blur"?["s\
ize"]:/^(brightness|contrast|grayscale|invert|opacity|saturate|sepia)$/.test(x)?["opacity"]:R,A=N?h(R):I,M=le.test(x)&&(B||/var\(/.test(Z.default.stringify(L.nodes)));
if(o&&N){let W=[[]];for(let m of L.nodes)m.type==="div"&&m.value===","?W.push([]):W[W.length-1].push(m);for(let m of W)j(m,x,u(m)?A:R,M,H,k)}else j(L.nodes,x,A,
M,H,k)}else p("unresolved","warning",`CSS/Sass function ${L.value}() cannot be statically resolved.`);continue}let S=L.value.toLowerCase();if(L.type==="string"){
L.unclosed&&p("parse-error","error","Unclosed CSS string."),(r==="font-family"||r==="font")&&p("literal-token","error","Concrete font family needs a semantic fo\
nt token.");continue}if(/\$|#\{|\{\{|\$\{/.test(S)){p("unresolved","warning","Sass or dynamic CSS value cannot be statically resolved.");continue}if(S.startsWith(
"--")){g(S,R);continue}E||/^(aspect-ratio|columns|tab-size)$/.test(r)&&/^[+]?(?:\d*\.)?\d+$/.test(S)||r==="animation"&&!v&&(/^[+]?(?:\d*\.)?\d+$/.test(S)||/^(infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused)$/.
test(S))||/^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/.test(v)&&/^(from|r|g|b|h|s|l|w|a|c|x|y|z|none|srgb|srgb-linear|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz|xyz-d50|xyz-d65)$/.
test(S)||R.length===1&&R[0]==="opacity"&&/^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/.test(v)&&/^(1|100%)$/.test(S)||D.has(S)||/^(?:[+-]?0(?:\.0+)?)(?:[a-z%]+)?$/.
test(S)||b.has(L)||$.full&&S==="100%"&&!v||$.identity&&/^(?:[+]?1(?:\.0+)?|100%)$/.test(S)&&(!v||/^(scale|brightness|contrast|saturate|opacity)/.test(v))||/^[+*/-]$/.
test(S)||r==="flex"&&/^[+-]?(?:\d*\.)?\d+$/.test(S)||/^grid-/.test(r)&&(/^(?:\d*\.)?\d+fr$/.test(S)||v==="repeat"&&/^\d+$/.test(S)||v==="repeat"&&/^(auto-fit|auto-fill)$/.
test(S))||(/gradient$/.test(v)||/^(rotate|skew)/.test(v)||r==="rotate")&&/^[+-]?(?:\d*\.)?\d+(?:deg|rad|grad|turn)$/.test(S)||R.length===1&&R[0]==="opacity"&&S===
"100%"&&(v==="color-mix"||/^(calc|min|max|clamp)$/.test(v)&&B)||B&&le.test(v)&&/^(?:[*\/])?[+-]?(?:\d*\.)?\d+(?:[*\/+-])?$/.test(S)||v==="color-mix"&&/^(in|srgb|srgb-linear|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch|shorter|longer|increasing|decreasing|hue)$/.
test(S)||/gradient$/.test(v)&&/^(to|in|left|right|top|bottom|circle|ellipse|closest-side|closest-corner|farthest-side|farthest-corner|at|center|srgb|srgb-linear|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch|shorter|longer|increasing|decreasing|hue)$/.
test(S)||T&&!/^(?:[+-]?(?:\d*\.)?\d+(?:[a-z%]+)?|#[\da-f]+)$/.test(S)&&(r==="transition"&&/^(?:all|opacity|color|background(?:-color)?|border(?:-color)?|transform|width|height|[a-z]+(?:-[a-z]+)+)$/.
test(S)&&!/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end)$/.test(S)||r==="animation"&&!/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end|infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused)$/.
test(S))||p("literal-token","error",`Concrete value ${L.value} in ${r} needs a semantic token or a justified exception.`)}};j(a.nodes);for(let d of y.values()){
let v=Q(s,d.rule,d.severity,d.message,d.rule==="unresolved"?"Review this unresolved value; use an explicit semantic token where possible.":"Use a semantic token\
 of the matching category, or record a narrow reasoned exception.",f+(d.alias?" :: "+d.alias:""));if(d.root&&d.severity==="error"&&(v.document_root=d.root),d.severity!==
"error"){c.emit(v);continue}let R=d.alias?d.message.slice(0,-(d.alias.length+6)):d.message;c.emit((0,te.withBaselineSubject)(v,"CSS declaration",r,ne(e),ne(R),ne(
d.alias??"")))}}var Re=()=>({anchors:[],terminal:[],required:[],wildcard:!0,excluded:[],selector:"",conditions:[],simple:!1,controlled:!1,subjectKnown:!1});function ce(t){
if(!t)return[Re()];try{let e=[];(0,me.default)(s=>{for(let c of s.nodes){let n=[],r=[],l=[],P=[],E=[],$=!1,f=!1,y=[],C=[],q=!1,z=t.parent?.type!=="rule",p=t.parent?.
type!=="rule",a,D,T=()=>{l=r,E=P,f=$,C=y,n.push(...r),r.length!==1&&(z=!1),D=a,r=[],P=[],$=!1,y=[],a=void 0};for(let g of c.nodes)if(g.type==="combinator")T(),p=
!1,/^\s*$|^\s*>\s*$/.test(g.value)||(z=!1);else if(g.type==="class"||g.type==="id"||g.type==="tag"){let b=`${g.type}:${g.value}`;r.push(b),P.push(b),g.type==="t\
ag"&&g.namespace&&(z=!1,p=!1)}else if(g.type==="pseudo")if((g.value.startsWith("::")||/^:(before|after|first-line|first-letter)$/i.test(g.value))&&(a=g.value.toLowerCase().
replace(/^:(?!:)/,"::")),g.value===":host"){if(r.push(":host"),P.push(":host"),g.nodes?.length&&(q=!0,p=!1),g.nodes?.length===1&&g.nodes[0].nodes.every(b=>["cla\
ss","id","tag","attribute","comment"].includes(b.type))){for(let b of g.nodes[0].nodes)if(b.type==="class"||b.type==="id"||b.type==="tag"){let o=`${b.type}:${b.
value}`;r.push(o),P.push(o)}}g.nodes?.some(b=>b.nodes.some(o=>o.type!=="attribute"))&&(z=!1)}else{if(q=!0,g.value===":not"){(g.nodes?.length!==1||g.nodes[0].nodes.
length!==1||!["class","id","tag"].includes(g.nodes[0].nodes[0].type))&&(p=!1);for(let b of g.nodes??[])if(b.nodes.length===1){let o=b.nodes[0];(o.type==="class"||
o.type==="id"||o.type==="tag")&&y.push(`${o.type}:${o.value}`),o.type==="tag"&&o.namespace&&(p=!1)}}else if(g.nodes?.length){p=!1,g.walk(b=>{(b.type==="class"||
b.type==="id"||b.type==="tag")&&r.push(`${b.type}:${b.value}`)});for(let b of g.nodes)b.nodes.some(o=>o.type==="class"||o.type==="id"||o.type==="tag")||($=!0)}g.
nodes?.length&&(g.value!==":not"||g.nodes.some(b=>b.nodes.some(o=>o.type!=="attribute")))&&(z=!1)}else g.type==="attribute"?(q=!0,p=!1):g.type!=="comment"&&(z=!1,
p=!1);T(),e.push({anchors:n,terminal:l,required:E,wildcard:f,excluded:C,selector:c.toString(),conditions:[],simple:n.length===1&&!q,controlled:z,subjectKnown:p,
pseudoElement:D})}}).processSync(t.selector);for(let s=t.parent;s;s=s.parent)if(s.type==="atrule"){let c=s;for(let n of e)/^(media|container|supports|layer)$/.test(
c.name)||(n.controlled=!1),c.name!=="layer"&&n.conditions.push(`${c.name}:${c.params}`)}return e}catch{return[Re()]}}function Le(t,e,s,c,n="all"){let r=new Map,
l=o=>{let u=r.get(o);return u||(u=ce(ee.default.rule({selector:o})),r.set(o,u)),u},P=new Map,E=(o,u)=>o.walkDecls(h=>{if(!h.prop.startsWith("--"))return;for(let d=h.
parent;d;d=d.parent)if(d.type==="atrule"&&/^(mixin|function)$/.test(d.name))return;let w=ce(h.parent?.type==="rule"?h.parent:void 0),j=P.get(h.prop)??[];j.push(
{value:h.value,scopes:w,candidateOnly:u}),P.set(h.prop,j)});E(t,!1);for(let o of e.siblingStyles??[])try{E(o.scss?ue.default.parse(o.css):ee.default.parse(o.css),
!0)}catch{}let $=new Set(e.registeredCustomProperties);t.walkAtRules("property",o=>{$.add(o.params.trim())});let f=o=>({subjectSelectors:o.selectors,partialSubject:!0,
subjectClassesUnknown:o.subjectClassesUnknown,subjectIdUnknown:o.subjectIdUnknown,subjectOptionalSelectors:o.subjectOptionalSelectors}),y=(o,u)=>!!o.subjectClassesUnknown&&
u.startsWith("class:")||!!o.subjectIdUnknown&&u.startsWith("id:")||!!o.subjectOptionalSelectors?.some(h=>l(h).some(w=>w.terminal.includes(u))),C=(o,u)=>{let h=o.
subjectSelectors;if(!h)return!0;if(!u.subjectKnown&&!o.partialSubject)return!1;let w=new Set(h.flatMap(d=>l(d).flatMap(v=>v.terminal))),j=d=>y(o,d);return u.required.
every(d=>j(d)||w.has(d))&&!u.excluded.some(d=>!j(d)&&w.has(d))},q=(o,u)=>{let h=o.selector;return!C(o,u)||!u.controlled?!1:h===":host"?!!e.componentStyles&&u.anchors.
length===1&&u.terminal[0]===":host":h===u.selector&&u.simple},z=(o,u)=>{let h=o.selector;if(!C(o,u))return!1;if(h===":host")return e.componentStyles?!0:o.origin?.
host?C(f(o.origin),u)||!!e.nativeSubjects?.some(j=>!j.hostDetached&&j.applicationId===o.applicationId&&C(f(j),u)):!1;if((o.partialSubject||o.subjectClassesUnknown||
o.subjectIdUnknown||o.subjectOptionalSelectors?.length)&&(u.anchors.some(d=>y(o,d))||!u.required.length))return!0;let w=l(h);return w.length===1&&w[0].simple&&w[0].
controlled&&w[0].terminal.some(j=>u.anchors.includes(j)||u.wildcard&&!u.required.length)},p=new WeakMap,a=1,D=o=>{if(!o)return 0;let u=p.get(o);return u||(u=a++,
p.set(o,u)),u},T=new Map,g=new Map,b=(o,u,h,w,j="all")=>{let d=`${D(w)}:${D(u)}:${D(h)}:${j}:${JSON.stringify(o)}`,v=T.get(d);if(v)return v;let R=k=>{let L=(e.scopedCustomProperties??
[]).filter(i=>(j!=="own"||!i.incomingHost)&&(!w||!i.applicationId||i.applicationId===w)),S=u&&e.nativeSubjects?.find(i=>i.subjectId===u&&(!w||i.applicationId===
w)),x=e.hostSubjects?.find(i=>i.applicationId===w),N=h&&w&&x?x:h,I=N?f(N):u&&(L.find(i=>i.subjectId===u&&!i.inherited&&i.partialSubject)??L.find(i=>i.subjectId===
u&&!i.inherited)??(S?f(S):void 0));g.has(w)||g.set(w,{selectors:[":host"],host:!0,applicationId:w});let A=x??h??g.get(w),M=P.get(k)??[],W=[],m=new Map,U=e.customPropertyWrites!==
void 0&&e.customPropertyWrites!=="unknown",K=!s&&o.every(i=>i.controlled)&&U&&!$.has(k),se=N?o.some(i=>C(f(N),i)):S?o.some(i=>C(f(S),i)):!!x&&o.some(i=>C(f(x),i)||
e.nativeSubjects?.some(_=>!_.hostDetached&&_.applicationId===w&&C(f(_),i)));if((S?.untrackedSupply||x?.untrackedSupply&&!S?.hostDetached&&se)&&(K=!1),j!=="own"&&
x?.supply&&!S?.hostDetached&&se&&!($.has(k)&&(u||o.every(i=>!!i.pseudoElement)))){let i=x.supply(k);W.push(...i.candidates),i.candidates.length&&(K=!1)}if(j==="\
all"&&S?.sameHost&&se&&!($.has(k)&&o.every(i=>!!i.pseudoElement))){let i=S.sameHost(k);W.push(...i.candidates),i.candidates.length&&(K=!1)}if(j==="all"&&S&&!S.hostDetached&&
!$.has(k)){let i=e.hostInheritance?.get(S)?.(k);i?.candidates.length&&(W.push(...i.candidates),K=!1)}if(!$.has(k))for(let i of S?.nativeAncestors??[]){i.untrackedSupply&&
(K=!1);let _=i.sameHost?.(k);_?.candidates.length&&(W.push(..._.candidates),K=!1);for(let F of M)for(let J of F.scopes)!J.subjectKnown||J.pseudoElement||J.terminal.
includes(":host")||!C(f(i),J)||(W.push({value:F.value,resolve:b([J],i.subjectId,void 0,i.applicationId)}),K=!1);for(let F of L)if(F.name===k&&F.subjectId===i.subjectId&&
!F.inherited){for(let J of F.values)W.push({value:J,resolve:b(i.selectors.flatMap(l),i.subjectId,void 0,i.applicationId),fragments:!!F.fragments&&!F.wholeValues?.
includes(J)});K=!1}}let he=new Set;for(let i of o){let _=L.filter(V=>V.name===k&&(h?V.selector===":host":!u||V.subjectId===u||V.selector===":host"&&!S?.hostDetached)),
F=_.filter(V=>q(V,i)),J=F.length>0&&F.every(V=>V.complete&&V.values.length>0&&V.values.every(X=>!!X.trim()&&!pe.has(X.trim().toLowerCase())));for(let V of _){let X=!!h||
!u&&(i.terminal.includes(":host")||!e.componentStyles&&!!V.origin?.host&&C(f(V.origin),i));!((V.inherited||i.pseudoElement||V.selector===":host"&&!X)&&$.has(k))&&
z(V,i)&&he.add(V)}(F.length&&!J||U&&e.customPropertyWrites!=="unknown"&&e.customPropertyWrites?.has(k)&&!J)&&(K=!1);let be=J;for(let V of M){let X=!1;for(let O of V.
scopes){if(!e.componentStyles&&O.terminal.includes(":host"))continue;let re=!!e.componentStyles&&O.terminal.includes(":host")&&!i.terminal.includes(":host");if(re&&
S?.hostDetached||e.componentStyles&&h&&!O.terminal.includes(":host")||V.candidateOnly&&e.componentStyles&&!I&&!i.terminal.includes(":host")&&!re||O.pseudoElement&&
O.pseudoElement!==i.pseudoElement||!O.pseudoElement&&i.pseudoElement&&$.has(k)||re&&$.has(k))continue;O.controlled||(K=!1);let qe=i.simple&&O.excluded.some(Y=>i.
terminal.includes(Y)),ye=O.required.length?O.required:O.terminal;if(re&&x?C(f(x),O):I?re||C({...I,partialSubject:!0},O):!qe&&(!O.required.length&&O.wildcard||!ye.
length||ye.some(Y=>Y===":host"?e.componentStyles:i.anchors.includes(Y)))){X=!0;let Y=m.get(V)??new Set;Y.add(O),m.set(V,Y);let Ee=O.conditions.every(fe=>i.conditions.
includes(fe)),Ne=!!I&&[...O.required,...O.excluded].some(fe=>y(I,fe)),Me=!I||!re&&!Ne&&C({...I,partialSubject:!1,subjectClassesUnknown:!1,subjectIdUnknown:!1,subjectOptionalSelectors:[]},
O);!V.candidateOnly&&O.controlled&&Ee&&Me&&(O.simple||O.selector===i.selector)&&(be=!0)}}X&&pe.has(V.value.trim().toLowerCase())&&(K=!1)}be||(K=!1)}for(let[i,_]of m)
if(u)for(let F of _)W.push({value:i.value,resolve:b([F],F.terminal.includes(":host")?void 0:u,F.terminal.includes(":host")?A:h,w)});else W.push({value:i.value,resolve:b(
[..._],void 0,h,w)});for(let i of he)for(let _ of i.values){let F=i.origin?i.origin.selectors.flatMap(l):o;W.push({value:_,resolve:b(F,i.origin?i.origin.subjectId:
i.subjectId??u,i.origin?i.origin.host?i.origin:void 0:h,i.origin?.applicationId??i.applicationId??w),fragments:!!i.fragments&&!i.wholeValues?.includes(_)})}if(!($.
has(k)&&o.every(i=>i.pseudoElement)))for(let i of e.customPropertyValues?.get(k)??[])W.push({value:i,resolve:b(o,u,h,w)});return{complete:K,candidates:W}},B=new Set,
H=k=>{if(B.has(k))return{complete:!1,candidates:[]};B.add(k);try{return R(k)}finally{B.delete(k)}};return T.set(d,H),H};return o=>{if(c)return b(o,c.subjectId,c.
host?c:void 0,c.applicationId,n);if(!e.hostSubjects?.length)return b(o);let u=e.hostSubjects.flatMap(h=>o.flatMap(w=>{if(e.componentStyles&&w.terminal.includes(
":host"))return[b([w],void 0,h,h.applicationId)];let d=(e.nativeSubjects?.filter(v=>v.applicationId===h.applicationId&&C(f(v),w))??[]).map(v=>b([w],v.subjectId,
void 0,h.applicationId));return e.componentStyles&&d.length||!e.componentStyles&&e.hostConsumers&&!e.hostConsumers.has(h)?d:!e.componentStyles&&d.length?[b([w],
void 0,void 0,h.applicationId),...d]:[b([w],void 0,void 0,h.applicationId)]}));return h=>{let w=u.map(j=>j(h));return{complete:w.length>0&&w.every(j=>j.complete),
candidates:w.flatMap(j=>j.candidates)}}}}function Be(t,e,s="all"){let c=e.selectors.flatMap(n=>ce(ee.default.rule({selector:n})));return Le(ee.default.root(),t,
!1,e,s)(c)}function ne(t){return(0,Z.default)(t).walk(e=>{if(e.type==="function"&&e.value.toLowerCase()==="selector")return!1;if(e.type==="function"&&e.value.toLowerCase()===
"style"){e.before="",e.after="";let s=e.nodes.find(c=>c.type==="div"&&c.value===":");return s?.type==="div"&&(s.before="",s.after=""),!1}e.type==="space"&&(e.value=
" "),(e.type==="function"||e.type==="div")&&(e.before="",e.after="")}).toString().trim()}function We(t){let e=[];for(let s=t.parent;s;s=s.parent)if(s.type==="ru\
le"&&e.push(JSON.stringify(["selector",s.selector])),s.type==="atrule"){let c=s,n=/^(media|container)$/i.test(c.name)?ne(c.params):c.params;e.push(JSON.stringify(
["at-rule",c.name,n]))}return["Stylesheet",...e.reverse()]}function Te(t){if(t.parent?.type!=="rule"||!/^(?:1px|-1px|inset\(50%\))$/.test(t.value))return!1;let e=new Map;
for(let r of t.parent.nodes){if(r.type==="comment")continue;if(r.type!=="decl")return!1;let l=r.prop.toLowerCase();if(e.has(l)||/^(?:all|overflow-.+|white-space-.+|text-wrap.*)$/.
test(l))return!1;e.set(l,r.value)}let s=(r,l)=>e.get(r)===l,c=s("width","1px")&&s("height","1px"),n=s("inline-size","1px")&&s("block-size","1px");return!(c||n)||
!s("position","absolute")||!s("overflow","hidden")||!s("clip-path","inset(50%)")||!s("white-space","nowrap")?!1:c&&/^(width|height)$/.test(t.prop)||n&&/^(inline-size|block-size)$/.
test(t.prop)||t.prop==="clip-path"||t.prop==="margin"&&t.value==="-1px"}function Je(t,e,s,c=!1){try{let n=c?ue.default.parse(t):ee.default.parse(t),r=Le(n,s,c);
n.walkAtRules(l=>{if(/^(media|container)$/.test(l.name)){let P=`@${l.name} ${l.params}`,E={...e,offset:e.offset+(l.source?.start?.offset??0)};if(/\$|#\{/.test(l.
params))s.emit(Q(E,"unresolved","warning","Dynamic query threshold cannot be resolved without Sass expansion.","Review compiled queries separately.",P));else if(/[+-]?(?:\d*\.)?\d+(?:px|em|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc)\b/i.
test(l.params)){let $=Q(E,"literal-token","error","Fixed query dimensions need an explicit geometry exception.","Record a narrow exception explaining the respon\
sive threshold.",P),f=(0,te.withBaselineSubject)($,"CSS at-rule",l.name,ne(l.params));s.emit((0,te.withBaselineContext)(f,...We(l)))}}if(/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.
test(l.name)&&(c||/\$|#\{/.test(l.params))){let P=l.source?.start?.offset??0;s.emit(Q({...e,offset:e.offset+P},"unresolved","warning",`Sass @${l.name} requires \
expansion; its resulting declarations are unverified.`,"Review compiled styles separately or replace with statically inspectable declarations.",l.toString()))}}),
n.walkDecls(l=>{if(c&&l.prop.startsWith("$")){s.emit(Q({...e,offset:e.offset+(l.source?.start?.offset??0)},"unresolved","warning","Sass variable requires expans\
ion before its use can be verified.","Review compiled styles separately.",l.toString()));return}let P=l.source?.start?.offset??0;l.prop.startsWith("--")&&s.recordProperty?.(
l.prop,e.file);let E=l.parent?.type==="rule"?l.parent.selector:void 0;if(Te(l)){s.checked();return}let $=E?`${E}{${l.toString()}}`:l.toString(),f=`${l.prop}:${l.
value} :: `,y={...s,emit:C=>{let q={...C,source:$+(C.source.startsWith(f)?" :: "+C.source.slice(f.length):"")};s.emit(C.severity==="error"?(0,te.withBaselineContext)(
q,...We(l)):q)}};oe(l.prop,l.value,{...e,offset:e.offset+P},y,r(ce(l.parent?.type==="rule"?l.parent:void 0)))})}catch(n){let r=n,P=t.split(`
`).slice(0,Math.max(0,(r.line??1)-1)).reduce((E,$)=>E+$.length+1,0)+(r.column??1)-1;s.emit(Q({...e,offset:e.offset+P},"parse-error","error",r.reason??r.message??
"Cannot parse CSS.","Repair CSS syntax before rerunning the check.",t))}}function Ge(t){let e=0,s=0;for(let c=0;c<t.length;c++)t[c]==="["||t[c]==="("?e++:t[c]===
"]"||t[c]===")"?e--:t[c]===":"&&e===0&&(s=c+1);return t.slice(s).replace(/^!/,"").replace(/!$/,"")}var de={"sr-only":["width","1px"],border:["border-width","1px"],
ring:["border-width","1px"],outline:["border-width","1px"],rounded:["border-radius","default"],shadow:["box-shadow","default"],blur:["filter","default"],"backdr\
op-blur":["filter","default"]};for(let t of["grayscale","invert","sepia","backdrop-grayscale","backdrop-invert","backdrop-sepia"])de[t]=[t.startsWith("backdrop-")?
"backdrop-filter":"filter",`${t.replace(/^backdrop-/,"")}(1)`];function Ae(){let t={p:"padding",px:"padding-inline",py:"padding-block",pt:"padding-top",pr:"padd\
ing-right",pb:"padding-bottom",pl:"padding-left",ps:"padding-inline-start",pe:"padding-inline-end",m:"margin",mx:"margin-inline",my:"margin-block",mt:"margin-to\
p",mr:"margin-right",mb:"margin-bottom",ml:"margin-left",ms:"margin-inline-start",me:"margin-inline-end",gap:"gap","gap-x":"column-gap","gap-y":"row-gap","space\
-x":"margin-inline","space-y":"margin-block",w:"width",h:"height",size:"width","min-w":"min-width","min-h":"min-height","max-w":"max-width","max-h":"max-height",
basis:"flex-basis",inset:"inset","inset-x":"inset-inline","inset-y":"inset-block",top:"top",right:"right",bottom:"bottom",left:"left",start:"inset-inline-start",
end:"inset-inline-end",leading:"line-height",tracking:"letter-spacing",opacity:"opacity",duration:"transition-duration",delay:"transition-delay",ease:"transitio\
n-timing-function",animate:"animation",transition:"transition",fill:"fill",stroke:"stroke",accent:"accent-color",caret:"caret-color",decoration:"text-decoration\
-color","underline-offset":"text-underline-offset","translate-x":"translate","translate-y":"translate",scale:"scale",rotate:"rotate",blur:"filter","backdrop-blu\
r":"backdrop-filter",brightness:"filter",contrast:"filter",saturate:"filter"};Object.assign(t,{"grid-cols":"grid-template-columns","grid-rows":"grid-template-ro\
ws","auto-cols":"grid-auto-columns","auto-rows":"grid-auto-rows","bg-size":"background-size","bg-position":"background-position"});for(let[s,c]of Object.entries(
{"scroll-p":"scroll-padding","scroll-px":"scroll-padding-inline","scroll-py":"scroll-padding-block","scroll-pt":"scroll-padding-top","scroll-pr":"scroll-padding\
-right","scroll-pb":"scroll-padding-bottom","scroll-pl":"scroll-padding-left","scroll-m":"scroll-margin","scroll-mx":"scroll-margin-inline","scroll-my":"scroll-\
margin-block","scroll-mt":"scroll-margin-top","scroll-mr":"scroll-margin-right","scroll-mb":"scroll-margin-bottom","scroll-ml":"scroll-margin-left","border-spac\
ing":"border-spacing","border-spacing-x":"border-spacing-x","border-spacing-y":"border-spacing-y"}))t[s]=c;let e=[...Object.keys(t),"from","via","to","bg","text",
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
dow":"box-shadow","inset-ring":"outline-width"});for(let[s,c]of Object.entries({s:"inline-start",e:"inline-end",bs:"block-start",be:"block-end"}))t[`scroll-p${s}`]=
`scroll-padding-${c}`,t[`scroll-m${s}`]=`scroll-margin-${c}`;for(let s of["brightness","contrast","grayscale","hue-rotate","invert","opacity","saturate","sepia",
"blur"])s!=="opacity"&&(t[s]="filter"),t[`backdrop-${s}`]="backdrop-filter";for(let s of["x","y","t","r","b","l"])for(let c of["from","to"])t[`mask-${s}-${c}`]=
"mask-position";return t["mask-radial-at"]="mask-position",e.push(...Object.keys(t),"border-bs","border-be","divide-bs","divide-be"),{mapping:t,prefixes:e}}function Qe(){
return[...Object.keys(de),...Ae().prefixes]}function Xe(t){if(t==="sr-only")return de[t];let e=/^\[([\w-]+):(.+)\]$/.exec(t);if(e)return[e[1],e[2].replace(/_/g,
" ")];let s=/^-?(bg|mask)-(linear|radial|conic)(?:-(.+))?$/.exec(t);if(s){let[,D,T,g]=s;if(D==="mask"&&/^(from|to)(?:-|$)/.test(g??"")){let u=g.replace(/^(from|to)-/,
""),h=/^[[(]([a-z-]+):/.exec(u)?.[1],w=u.startsWith("(")?`var(${u.slice(1,-1).replace(/^[a-z-]+:/,"")})`:u.startsWith("[")?u.slice(1,-1).replace(/^[a-z-]+:/,"").
replace(/_/g," "):u;return[h==="color"?"color":"mask-position",w]}if(D==="mask"&&T==="radial"&&g){if(["circle","ellipse"].includes(g))return;let u=g.startsWith(
"at-"),h=u?g.slice(3):g,w=h.startsWith("(")?`var(${h.slice(1,-1).replace(/^[a-z-]+:/,"")})`:h.startsWith("[")?h.slice(1,-1).replace(/^[a-z-]+:/,"").replace(/_/g,
" "):h;return[u?"mask-position":"mask-size",w]}let b=D==="mask"?"mask-image":"background-image",o=`${T}-gradient`;return g?.startsWith("[")&&g.endsWith("]")?[b,
`${o}(${g.slice(1,-1).replace(/_/g," ")})`]:g?.startsWith("(")&&g.endsWith(")")?[b,`${o}(var(${g.slice(1,-1)}))`]:T==="linear"&&/^to-(t|tr|r|br|b|bl|l|tl)$/.test(
g??"")?[b,`linear-gradient(to ${{t:"top",tr:"top right",r:"right",br:"bottom right",b:"bottom",bl:"bottom left",l:"left",tl:"top left"}[g.slice(3)]})`]:/^\d+(?:\.\d+)?$/.
test(g??"")?[b,`${o}(${t.startsWith("-")?"-":""}${g}deg)`]:g?[b,`${o}(${g})`]:[b,`${o}(transparent)`]}let c=/^-?([a-z][a-z-]*?)-(.+)$/.exec(t);if(!c)return de[t];
let[,n,r]=c,{mapping:l,prefixes:P}=Ae(),E=t.replace(/^-/,""),$=P.sort((D,T)=>T.length-D.length).find(D=>E.startsWith(`${D}-`));$&&(n=$,r=E.slice($.length+1));let f=/^[[(]([a-z-]+):/.
exec(r)?.[1],y=r.startsWith("[")&&r.endsWith("]")?r.slice(1,-1).replace(/_/g," ").replace(/^[a-z-]+:/,""):void 0,C=y!==void 0&&!y.startsWith("var(")&&/\b(?:calc|min|max|clamp|mod|rem|sin|cos|tan|asin|acos|atan|atan2|pow|sqrt|hypot|log|exp|round)\(/.
test(y),q=C||y!==void 0&&/^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:cm|mm|Q|in|pc|pt|px|em|ex|ch|rem|lh|rlh|vw|vh|vmin|vmax|vb|vi|svw|svh|lvw|lvh|dvw|dvh|cqw|cqh|cqi|cqb|cqmin|cqmax)$/.
test(y),z=y!==void 0&&/^[+-]?(?:\d*\.)?\d+%$/.test(y),p=l[n];if(n==="decoration"&&(p=f?["length","number"].includes(f)?"text-decoration-thickness":"text-decorat\
ion-color":q||/^(?:\d|\[\d|auto$|from-font$)/.test(r)?"text-decoration-thickness":"text-decoration-color"),n==="stroke"&&(p=f?["length","number","percentage"].includes(
f)?"stroke-width":"stroke":q||z||/^\d|^\[\d/.test(r)?"stroke-width":"stroke"),/^mask-[xytblr]-(from|to)$/.test(n)&&f==="color"&&(p="color"),/^(from|via|to)$/.test(
n)&&(p=f?["length","percentage"].includes(f)?"background-position":"background-color":q||z?"background-position":"background-color"),n==="bg"){if(/^(auto|cover|contain)$/.
test(r))return["background-size",r];if(/^(fixed|local|scroll|clip-|origin-|repeat|no-repeat|gradient-to-|center|top|bottom|left|right|none)/.test(r))return;p=f?
{image:"background-image",length:"background-size",size:"background-size","bg-size":"background-size",percentage:"background-position",position:"background-posi\
tion"}[f]??"background-color":/^\[(?:repeating-)?(?:linear|radial|conic)-gradient\(|^\[url\(/.test(r)?"background-image":q||z?"background-position":"background-\
color"}if(n==="text"){if(/^(left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)$/.test(r))return;p=f?["length","percentage","absolute-\
size","relative-size"].includes(f)?"font-size":"color":/^(?:size-|xs(?:\/|$)|sm(?:\/|$)|base(?:\/|$)|lg(?:\/|$)|[2-9]?xl(?:\/|$))/.test(r)||q||z||y!==void 0&&/^(xx?-small|small|medium|large|xx?-large|xxx-large|larger|smaller)$/.
test(y)?"font-size":"color"}if(n==="font"&&(p=f?["family-name","generic-name"].includes(f)?"font-family":"font-weight":/^(family-|sans$|serif$|mono$)/.test(r)||
y!==void 0&&!y.startsWith("var(")&&!C&&!/^[\d.]/.test(y)?"font-family":"font-weight"),/^rounded(?:-(?:s|e|t|r|b|l|ss|se|es|ee|tl|tr|bl|br))?$/.test(n)&&(p="bord\
er-radius"),/^divide-(x|y)$/.test(n)&&r==="reverse"||n==="ring"&&r==="inset")return;if(/^(?:border|divide)(?:-(?:x|y|t|r|b|l|s|e|bs|be))?$/.test(n)){if(ge.includes(
r))return;p=f?f==="length"?"border-width":"border-color":q||/^(?:\d+|\[\d.*\])$/.test(r)?"border-width":"border-color"}if(/^(ring|ring-offset|outline|outline-offset)$/.
test(n)){if(ge.includes(r))return;p=n==="outline-offset"?"outline-width":f?f==="length"?"outline-width":"outline-color":q||/^(?:\d+|\[\d.*\])$/.test(r)?"outline\
-width":"outline-color"}if(["shadow","text-shadow","inset-shadow","drop-shadow"].includes(n)&&f==="color"&&(p="color"),n==="inset-ring"&&f==="color"&&(p="outlin\
e-color"),!p)return;let a=r;if(a.startsWith("[")&&a.endsWith("]")?a=a.slice(1,-1).replace(/_/g," ").replace(/^(color|length|number|percentage|family-name|generic-name|absolute-size|relative-size|image|url|size|bg-size|position):/,
""):a.startsWith("(")&&a.endsWith(")")?a=`var(${a.slice(1,-1).replace(/^(color|length|number|percentage|family-name|generic-name|absolute-size|relative-size|image|url|size|bg-size|position):/,
"")})`:/^color-/.test(a)?a=`var(--ui-color-${a.slice(6)})`:/^size-/.test(a)?a=`var(--ui-${p==="font-size"?"text":"size"}-${a.slice(5)})`:n==="font"&&a.startsWith(
"family-")?a=`var(--ui-font-${a.slice(7)})`:n==="font"&&a.startsWith("weight-")?a=`var(--ui-weight-${a.slice(7)})`:/^(p(?:[xytrblse]|bs|be)?|m(?:[xytrblse]|bs|be)?|gap(?:-[xy])?|space-[xy]|scroll-[pm](?:[xytrblse]|bs|be)?|border-spacing(?:-[xy])?)$/.
test(n)&&!/^\d|auto$/.test(a)?a=`var(--ui-space-${a})`:n==="leading"&&!/^\d|none$|tight$|snug$|normal$|relaxed$|loose$/.test(a)?a=`var(--ui-leading-${a})`:n.startsWith(
"rounded")&&!/^(none|sm|md|lg|xl|[2-4]xl|full)$/.test(a)&&(a=`var(--ui-radius-${a})`),/^grid-(cols|rows)$/.test(n)&&/^\d+$/.test(a)&&(a=`repeat(${a},minmax(0,1f\
r))`),/^auto-(cols|rows)$/.test(n)&&a==="fr"&&(a="minmax(0,1fr)"),/^auto-(cols|rows)$/.test(n)&&a==="min"&&(a="min-content"),/^auto-(cols|rows)$/.test(n)&&a==="\
max"&&(a="max-content"),n==="aspect"&&a==="square"&&(a="1/1"),n==="aspect"&&a==="video"&&(a="16/9"),a==="full"&&/^(width|height|.*-width|.*-height)$/.test(p)&&(a=
"100%"),a==="min"&&/width|height/.test(p)&&(a="min-content"),a==="max"&&/width|height/.test(p)&&(a="max-content"),a==="fit"&&/width|height/.test(p)&&(a="fit-con\
tent"),a==="none"&&p==="border-radius"&&(a="0"),p==="opacity"&&a==="100"&&(a="1"),/^scale(?:-[xyz])?$/.test(n)&&/^\d+(?:\.\d+)?$/.test(a)&&(a=String(Number(a)/100)),
/^(rotate(?:-[xyz])?|skew(?:-[xy])?|hue-rotate|backdrop-hue-rotate)$/.test(n)&&/^\d+(?:\.\d+)?$/.test(a)&&(a+="deg"),/^skew(?:-[xy])?$/.test(n)&&(a=`${n==="skew\
-x"?"skewX":n==="skew-y"?"skewY":"skew"}(${a})`),n!=="opacity"&&!(n==="drop-shadow"&&f==="color")&&/^(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(n)){let D=n.replace(/^backdrop-/,"");D!=="blur"&&D!=="drop-shadow"&&D!=="hue-rotate"&&/^\d+(?:\.\d+)?$/.test(a)&&(a=String(Number(a)/100)),a=`${D}(${a})`}return t.
startsWith("-")&&(a=`calc(-1 * ${a})`),[p,a]}function Ye(t,e,s,c){for(let n of t.matchAll(/\S+/g)){let r=n[0],l={...e,offset:e.offset+(n.index??0)};if(c?.has(r))
continue;let P=Ge(r),E=new Set,$=z=>{E.has(z.rule)||(E.add(z.rule),s.emit((0,te.withBaselineSubject)({...z,source:r},"CSS utility",r)))},f=0,y=0;for(let z=0;z<r.
length;z++){let p=r[z];if(p==="["||p==="(")f++;else if(p==="]"||p===")")f--;else if(p===":"&&f===0){let a=r.slice(y,z);for(let D of s.utilities?.variantThresholds(
a)??[])oe("width",D,l,{...s,emit:$});y=z+1}}let C;try{C=s.utilities?.(P)}catch(z){$(Q(l,"parse-error","error",`Cannot parse utility: ${z instanceof Error?z.message:
String(z)}`,"Repair the utility syntax before rerunning the check.",r));continue}if(C){for(let[z,p]of C)oe(z,p,l,{...s,emit:$});continue}let q=Xe(P.replace(/\/(\d+|\[.+\])$/,
""));if(q){oe(q[0],q[1],l,{...s,emit:$});let z=/\/(\d+|\[.+\])$/.exec(P);z&&oe(q[0]==="font-size"?"line-height":"opacity",q[0]==="font-size"?z[1].replace(/^\[|\]$/g,
""):/^\d+$/.test(z[1])?String(Number(z[1])/100):z[1].replace(/^\[|\]$/g,""),l,{...s,emit:$})}}}function Ze(t,e=!1){let s=new Set;try{(e?ue.default.parse(t):ee.default.
parse(t)).walkRules(n=>{let r=n;for(;r;){if(r.type==="rule"){let l=r.selector;if(/\$|#\{/.test(l)||e&&l.includes("&"))return}if(e&&r.type==="atrule"){let l=r;if(/^(mixin|function|if|else|for|each|while)$/.
test(l.name)||/\$|#\{/.test(l.params))return}r=r.parent}try{(0,me.default)(l=>{l.walkClasses(P=>{s.add(P.value)})}).processSync(n.selector)}catch{}})}catch{}return s}0&&(module.exports={checkCSS,checkClasses,checkStyle,collectLocalClasses,customPropertyResolver,diagnostic,fallbackUtilityRoots});
