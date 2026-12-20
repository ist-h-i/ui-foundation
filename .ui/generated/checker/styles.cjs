"use strict";var Ue=Object.create;var ne=Object.defineProperty;var De=Object.getOwnPropertyDescriptor;var Ve=Object.getOwnPropertyNames;var Ie=Object.getPrototypeOf,Oe=Object.prototype.hasOwnProperty;var we=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(s){throw e=0,s}},Fe=(t,e)=>{for(var s in e)ne(t,s,{get:e[s],enumerable:!0})},ve=(t,e,s,d)=>{
if(e&&typeof e=="object"||typeof e=="function")for(let i of Ve(e))!Oe.call(t,i)&&i!==s&&ne(t,i,{get:()=>e[i],enumerable:!(d=De(e,i))||d.enumerable});return t};var ie=(t,e,s)=>(s=t!=null?Ue(Ie(t)):{},ve(e||!t||!t.__esModule?ne(s,"default",{value:t,enumerable:!0}):s,t)),He=t=>ve(ne({},"__esModule",{value:!0}),t);var ke=we((rt,$e)=>{$e.exports=require("./vendor/postcss.cjs").postcss});var xe=we((ot,Se)=>{Se.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var et={};Fe(et,{checkCSS:()=>Je,checkClasses:()=>Ye,checkStyle:()=>se,collectLocalClasses:()=>Ze,customPropertyResolver:()=>Be,diagnostic:()=>G,fallbackUtilityRoots:()=>Qe});
module.exports=He(et);var Z=ie(ke(),1),de=ie(xe(),1),Y=ie(require("./vendor/postcss-value-parser.cjs"),1),me=ie(require("./vendor/postcss-selector-parser.cjs"),1),
ee=require("./application.cjs"),ae=/^(calc|min|max|clamp)$/,pe=new Set(["inherit","initial","unset","revert","revert-layer"]),ge=["none","hidden","solid","dashe\
d","dotted","double","groove","ridge","inset","outset"],J=["transparent","currentcolor"],Pe=["min-content","max-content","fit-content"],ze=["auto","none",...Pe,
"stretch","contain"],Ce={categories:["color"],keywords:J};function Ke(t){let e=t.toLowerCase();if(/^(fill|stroke)$/.test(e))return{categories:["color"],keywords:[
...J,"none"]};if(/^(color|text-fill-color|background-color|accent-color|caret-color|fill|stroke|stop-color|flood-color|lighting-color|text-decoration-color|text-emphasis-color|column-rule-color|scrollbar-color)$/.
test(e))return Ce;if(e==="background"||e==="background-image"||e==="mask-image"||e==="list-style-image")return{categories:["color","size","space"],keywords:[...J,
"none","center","left","right","top","bottom","repeat","no-repeat","repeat-x","repeat-y","space","round","cover","contain","scroll","fixed","local","border-box",
"padding-box","content-box"]};if(e==="font-family")return{categories:["font"]};if(e==="font-size")return{categories:["text"]};if(e==="font-weight")return{categories:[
"weight"]};if(e==="line-height")return{categories:["leading"],keywords:["normal"]};if(e==="font")return{categories:["font","text","leading","weight"],keywords:[
"normal","italic","oblique","small-caps"]};if(e==="text-decoration")return{categories:["color","border"],keywords:[...J,"none","underline","overline","line-thro\
ugh","solid","double","dotted","dashed","wavy","auto","from-font"]};if(e==="text-emphasis")return{categories:["color"],keywords:[...J,"none","filled","open","do\
t","circle","double-circle","triangle","sesame"]};if(/^(letter-spacing|word-spacing|text-indent)$/.test(e))return{categories:["space"],keywords:["normal"]};if(/^(margin|padding|scroll-margin|scroll-padding)(-|$)/.
test(e)||/^(gap|row-gap|column-gap)$/.test(e))return{categories:["space","border"],keywords:["auto","normal"]};if(/^border(?:-(?:top|right|bottom|left|top-left|top-right|bottom-left|bottom-right|start-start|start-end|end-start|end-end))?-radius$/.
test(e)||e==="border-radius")return{categories:["radius"]};if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*(?:-color)$/.test(
e))return Ce;if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*(?:-width)$/.test(e)||/^(outline-offset|text-decoration-thickness|text-underline-offset|stroke-width)$/.
test(e))return{categories:["border"],keywords:["auto","from-font"]};if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*$/.test(
e))return{categories:["border","color"],keywords:[...ge,...J]};if(/^border-spacing(?:-[xy])?$/.test(e))return{categories:["space","border"]};if(/^border-image(?:-source)?$/.
test(e))return{categories:["color","border","size","space"],keywords:[...J,"none","fill","stretch","repeat","round","space","auto"]};if(/^border-image-(?:slice|width|outset)$/.
test(e))return{categories:["border","size","space"],keywords:["auto","fill"]};if(/^(?:min-|max-)?(?:width|height|inline-size|block-size)$/.test(e)||e==="flex-ba\
sis")return{categories:["size","space","border"],keywords:ze,full:!0};if(/^(?:top|right|bottom|left|inset(?:-(?:block|inline)(?:-(?:start|end))?)?)$/.test(e))return{
categories:["size","space","border"],keywords:["auto"]};if(/^((?:background|mask)-(?:size|position|position-x|position-y)|object-position|transform-origin|perspective-origin)$/.
test(e))return{categories:["size","space"],keywords:["auto","cover","contain","center","left","right","top","bottom"]};if(/^(grid-template-(?:columns|rows)|grid-auto-(?:columns|rows))$/.
test(e))return{categories:["size","space"],keywords:[...ze,"subgrid","masonry"]};if(e==="flex")return{categories:["size","space","border"],keywords:["auto","non\
e","content",...Pe]};if(/^(stroke-dasharray|stroke-dashoffset)$/.test(e))return{categories:["border","size"],keywords:["none"]};if(e==="columns"||e==="column-wi\
dth"||e==="tab-size"||e==="vertical-align")return{categories:["size","space"],keywords:["auto","baseline","sub","super","text-top","text-bottom","middle","top",
"bottom"]};if(e==="zoom")return{categories:["size"],keywords:["normal"],identity:!0};if(e==="aspect-ratio")return{categories:["size"],keywords:["auto"]};if(/^(box-shadow|text-shadow)$/.
test(e))return{categories:["color","size","space","border"],keywords:["none","inset",...J]};if(/^(opacity|fill-opacity|stroke-opacity|stop-opacity)$/.test(e))return{
categories:["opacity"],identity:!0};if(/^(animation|transition)(?:-(?:duration|delay|timing-function))?$/.test(e))return{categories:["motion"],keywords:["none"],
identity:!1};if(e==="transform"||e==="translate"||e==="scale"||e==="rotate"||e==="perspective")return{categories:["size","space"],keywords:["none"],identity:!0};
if(e==="filter"||e==="backdrop-filter")return{categories:["size","color","opacity"],keywords:["none"],identity:!0};if(e==="clip"||e==="clip-path")return{categories:[
"size"],keywords:["auto","none"]}}function G(t,e,s,d,i,r=""){let c=t.text.slice(0,Math.max(0,t.offset)),W=c.lastIndexOf(`
`);return{file:t.file,line:c.split(`
`).length,column:c.length-W,rule:e,severity:s,message:d,suggestion:i,source:r}}var je=t=>t.filter(e=>e.type!=="space"&&e.type!=="comment");function _e(t,e){let s=new Set,
d=/^(?:min-|max-)?(width|height|inline-size|block-size)$/.exec(t)?.[1],i=/^grid-(?:template|auto)-(?:columns|rows)$/.test(t);if(!d&&!i)return s;let r=d==="width"||
d==="inline-size"?/^100[lsd]?vw$/i:/^100[lsd]?vh$/i;function c(E){if(E.type==="word"&&!i&&r.test(E.value)&&s.add(E),E.type!=="function"||E.unclosed)return;let k=E.
value.toLowerCase(),f=je(E.nodes);if(i&&(k==="repeat"||k==="minmax"))f.forEach(c);else if(k==="min"&&f.some($=>$.type==="div"&&$.value===","))f.forEach(($,x)=>{
x&&f[x-1].value!==","||x+1<f.length&&f[x+1].value!==","||($.type==="word"&&$.value==="100%"&&(i||d==="width"||d==="inline-size")?s.add($):i||c($))});else if(!i&&
k==="calc"&&f[0]?.type==="word"&&r.test(f[0].value)&&f.length>1){for(let $=1;$<f.length;)if(f[$++].value!=="-"||(f[$]?.type==="word"&&/^\d+$/.test(f[$].value)&&
f[$+1]?.value==="*"&&($+=2),f[$]?.type!=="function"||f[$++].value!=="var"))return;s.add(f[0])}}let W=je(e);return i?W.forEach(c):W.length===1&&c(W[0]),s}function se(t,e,s,d,i){
let r=t.startsWith("--")?t:t.replace(/[A-Z]/g,o=>`-${o.toLowerCase()}`).toLowerCase().replace(/^-(?:webkit|moz|ms|o)-/,""),c=d.policy.semantic[r],W=c?{categories:[
c.category]}:Ke(r),E=!W,k=W??(/var\(\s*--ui-/.test(e)?{categories:["color","font","text","leading","weight","space","radius","size","border","motion","opacity"]}:
void 0);if(!k)return;d.checked();let f=`${t}:${e}`,$=new Map,x,P="",S=!1,p=(o,b,g)=>{let I=/^Concrete value (.+?) in /.exec(g)?.[1],F=I&&/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:[a-z]+|%)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(I);S&&(o==="parse-error"||o==="literal-token"&&I&&!F||o==="unknown-token"&&/Semantic token --ui-[\w-]*- is not defined/.test(g))&&(o="unresolved",b="warnin\
g",g="Incomplete dynamic alias fragment: "+g);let V=b==="error"&&P?`${g} Via ${P}.`:g,L=b==="error"&&(P||d.separateLiteralValues&&o==="literal-token")?`${o}:${V}`:
o;$.has(L)||$.set(L,{rule:o,severity:b,message:V,root:x,alias:b==="error"&&P?P:void 0})},l=(0,Y.default)(e),U=new Set([...k.keywords??[],...pe]),K=r==="transiti\
on"||r==="animation",m=(o,b=k.categories)=>{if(o.startsWith("--ui-p-"))p("primitive-reference","error",`Primitive ${o} must be accessed through a semantic token\
.`);else if(o.startsWith("--ui-")){let g=d.policy.semantic[o];g?b.includes(g.category)?r.endsWith("-duration")||r.endsWith("-delay")?g.type!=="duration"&&p("tok\
en-category","error",`${o} is not a duration token.`):r.endsWith("-timing-function")&&g.type!=="easing"&&p("token-category","error",`${o} is not an easing token\
.`):p("token-category","error",`${o} (${g.category}) does not match ${r} (${b.join(", ")}).`):/^--ui-(color|font|text|leading|weight|space|radius|size|border|motion|opacity)-/.
test(o)?p("unknown-token","error",`Semantic token ${o} is not defined in the policy.`):p("unresolved","warning",`Local UI custom property ${o} cannot be resolve\
d to a semantic token.`)}else p("unresolved","warning",`Custom property ${o} cannot be resolved to a semantic token.`)},w=_e(r,l.nodes),n=[...w].some(o=>o.value===
"100%"),u=512,h=(o,b="",g=k.categories,I=!1,F=i,V=[])=>{for(let L of o){if(L.type==="space"||L.type==="comment"||L.type==="div")continue;if(L.type==="function"){
let j=L.value.toLowerCase();if(L.unclosed&&p("parse-error","error","Unclosed CSS value function."),!j&&ae.test(b)){let C=L.nodes.filter(z=>z.type!=="space"&&z.type!==
"comment"),N=!0,R=!1,q=z=>{N===z&&(R=!0),N=z};for(let z of C)if(z.type==="div")z.value!=="/"&&(R=!0),q(!0);else if(z.type==="word"&&/^[+*\/-]$/.test(z.value))q(
!0);else if(z.type==="word"){let v=z.value.match(/^([*\/])?([+-]?(?:\d*\.)?\d+(?:[a-z%]+)?)([*\/+-])?$/i);v?.[1]&&q(!0),q(!1),v?.[3]&&q(!0)}else q(!1);C.length?
(R||N)&&p("parse-error","error","CSS math group has a missing operand or operator."):p("parse-error","error","Empty CSS math group."),h(L.nodes,b,g,I,F,V);continue}
if(j==="var"){let C=L.nodes.find(R=>R.type==="word");if(C){let R=C.value;if(d.policy.semantic[R]||/^--ui-(p|color|font|text|leading|weight|space|radius|size|border|motion|opacity)-/.
test(R)||!F||V.length>=32||u<=0)m(R,g);else{let q=F(R);!V.length&&!q.complete&&!q.candidates.length&&d.documentProperties&&(q=d.documentProperties(R)),q.complete||
m(R,g);for(let z of q.candidates){if(V.some(re=>re.resolve===z.resolve&&re.name===R)){m(R,g);continue}if(u--<=0){m(R,g);break}let v=x;x=z.root;let A=P,T=S;P=`${A?
A+" -> ":""}${R}=${z.value}`,S||=!!z.fragments,h((0,Y.default)(z.value).nodes,b,g,I,z.resolve,[...V,{resolve:z.resolve,name:R}]),x=v,P=A,S=T}}}else p("parse-err\
or","error","var() requires a custom property.");let N=L.nodes.findIndex(R=>R.type==="div"&&R.value===",");N>=0&&h(L.nodes.slice(N+1),b||j,g,I,F,V);continue}if(j===
"url")continue;if(["rgb","rgba","hsl","hsla","hwb","lab","lch","oklab","oklch","color"].includes(j)){g.includes("color")||p("token-category","error",`${j}() col\
or does not match ${r} (${g.join(", ")}).`);let C=L.nodes.findIndex(v=>v.type==="div"&&v.value==="/"),N=L.nodes.map((v,A)=>v.type==="div"&&v.value===","?A:-1).filter(
v=>v>=0),R=C>=0?C:/^(rgba|hsla)$/.test(j)&&N.length?N[N.length-1]:-1,q=R<0?L.nodes:L.nodes.slice(0,R),z=!1;(0,Y.default)(Y.default.stringify(q)).walk(v=>{v.type===
"function"&&(v.value==="var"||v.value==="env")&&(z=!0),v.type==="word"&&/\$|#\{/.test(v.value)&&(z=!0)}),z||p("literal-token","error",`Concrete ${j}() color nee\
ds a semantic color token.`),h(q,j,["color"],!1,F,V),R>=0&&h(L.nodes.slice(R+1),j,["opacity"],!1,F,V);continue}if(j==="color-mix"||/^(?:repeating-)?(?:linear|radial|conic)-gradient$/.
test(j)){g.includes("color")||p("token-category","error",`${j}() image/color does not match ${r} (${g.join(", ")}).`);let C=[[]];for(let v of L.nodes)v.type==="\
div"&&v.value===","?C.push([]):C[C.length-1].push(v);let N=v=>v.filter(A=>A.type!=="space"&&A.type!=="comment"),R=v=>{if(!v)return!1;if(v.type==="word")return/^[+-]?(?:\d*\.)?\d+(?:px|rem|em|%|vh|vw|ch|lh)$/.
test(v.value);if(v.type==="function"&&v.value==="var"){let A=v.nodes.find(T=>T.type==="word")?.value;return!!A&&["size","space"].includes(d.policy.semantic[A]?.
category)}return!1},q=0,z=N(C[0])[0];j==="color-mix"?(h(C[0],j,[],!1,F,V),q=1):(z?.type==="word"&&/^(to|in|from|at|circle|ellipse|closest-side|closest-corner|farthest-side|farthest-corner)$/.
test(z.value)||z?.type==="word"&&/^[+-]?(?:\d*\.)?\d+(?:deg|rad|grad|turn)$/.test(z.value)||j.includes("radial")&&C.length>=2&&R(z))&&(h(C[0],j,["size","space"],
!1,F,V),q=1);for(let v=q;v<C.length;v++){let A=N(C[v]);if(j!=="color-mix"&&v>q&&v<C.length-1&&A.length===1&&R(A[0])){h(A,j,["size","space"],!1,F,V);continue}A.length&&
h([A[0]],j,["color"],!1,F,V),h(A.slice(1),j,j==="color-mix"?["opacity"]:["size","space"],!1,F,V)}continue}if(j==="env"){p("unresolved","warning","Environment-de\
pendent CSS value cannot be statically verified.");continue}if(/^(calc|min|max|clamp|round|mod|rem|abs|sign|pow|sqrt|hypot|log|exp|sin|cos|tan|asin|acos|atan|atan2|linear-gradient|radial-gradient|conic-gradient|repeating-linear-gradient|repeating-radial-gradient|color-mix|drop-shadow|blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|translate[xyz3d]*|scale[xyz3d]*|rotate[xyz3d]*|skew[xy]*|matrix(?:3d)?|perspective|inset|circle|ellipse|polygon|rect|fit-content|repeat|minmax|cubic-bezier|steps|linear)$/.
test(j)){let C=ae.test(j)&&g.some(z=>["space","size","border","text","radius"].includes(z)),N=j==="drop-shadow"?["size","space","border","color"]:j==="blur"?["s\
ize"]:/^(brightness|contrast|grayscale|invert|opacity|saturate|sepia)$/.test(j)?["opacity"]:g,R=C?[...new Set([...g,...g.includes("space")?["size","border","tex\
t"]:[],"leading"])]:N,q=ae.test(j)&&(I||/var\(/.test(Y.default.stringify(L.nodes)));if(n&&C){let z=[[]];for(let v of L.nodes)v.type==="div"&&v.value===","?z.push(
[]):z[z.length-1].push(v);for(let v of z){let A=v.some(T=>(T.type==="word"||T.type==="div")&&/^[-+*/]$/.test(T.value));h(v,j,A?R:g,q,F,V)}}else h(L.nodes,j,R,q,
F,V)}else p("unresolved","warning",`CSS/Sass function ${L.value}() cannot be statically resolved.`);continue}let y=L.value.toLowerCase();if(L.type==="string"){L.
unclosed&&p("parse-error","error","Unclosed CSS string."),(r==="font-family"||r==="font")&&p("literal-token","error","Concrete font family needs a semantic font\
 token.");continue}if(/\$|#\{|\{\{|\$\{/.test(y)){p("unresolved","warning","Sass or dynamic CSS value cannot be statically resolved.");continue}if(y.startsWith(
"--")){m(y,g);continue}E||/^(aspect-ratio|columns|tab-size)$/.test(r)&&/^[+]?(?:\d*\.)?\d+$/.test(y)||r==="animation"&&!b&&(/^[+]?(?:\d*\.)?\d+$/.test(y)||/^(infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused)$/.
test(y))||/^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/.test(b)&&/^(from|r|g|b|h|s|l|w|a|c|x|y|z|none|srgb|srgb-linear|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz|xyz-d50|xyz-d65)$/.
test(y)||g.length===1&&g[0]==="opacity"&&/^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/.test(b)&&/^(1|100%)$/.test(y)||U.has(y)||/^(?:[+-]?0(?:\.0+)?)(?:[a-z%]+)?$/.
test(y)||w.has(L)||k.full&&y==="100%"&&!b||k.identity&&/^(?:[+]?1(?:\.0+)?|100%)$/.test(y)&&(!b||/^(scale|brightness|contrast|saturate|opacity)/.test(b))||/^[+*/-]$/.
test(y)||r==="flex"&&/^[+-]?(?:\d*\.)?\d+$/.test(y)||/^grid-/.test(r)&&(/^(?:\d*\.)?\d+fr$/.test(y)||b==="repeat"&&/^\d+$/.test(y)||b==="repeat"&&/^(auto-fit|auto-fill)$/.
test(y))||(/gradient$/.test(b)||/^(rotate|skew)/.test(b)||r==="rotate")&&/^[+-]?(?:\d*\.)?\d+(?:deg|rad|grad|turn)$/.test(y)||g.length===1&&g[0]==="opacity"&&y===
"100%"&&(b==="color-mix"||/^(calc|min|max|clamp)$/.test(b)&&I)||I&&ae.test(b)&&/^(?:[*\/])?[+-]?(?:\d*\.)?\d+(?:[*\/+-])?$/.test(y)||b==="color-mix"&&/^(in|srgb|srgb-linear|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch|shorter|longer|increasing|decreasing|hue)$/.
test(y)||/gradient$/.test(b)&&/^(to|in|left|right|top|bottom|circle|ellipse|closest-side|closest-corner|farthest-side|farthest-corner|at|center|srgb|srgb-linear|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch|shorter|longer|increasing|decreasing|hue)$/.
test(y)||K&&!/^(?:[+-]?(?:\d*\.)?\d+(?:[a-z%]+)?|#[\da-f]+)$/.test(y)&&(r==="transition"&&/^(?:all|opacity|color|background(?:-color)?|border(?:-color)?|transform|width|height|[a-z]+(?:-[a-z]+)+)$/.
test(y)&&!/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end)$/.test(y)||r==="animation"&&!/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end|infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused)$/.
test(y))||p("literal-token","error",`Concrete value ${L.value} in ${r} needs a semantic token or a justified exception.`)}};h(l.nodes);for(let o of $.values()){
let b=G(s,o.rule,o.severity,o.message,o.rule==="unresolved"?"Review this unresolved value; use an explicit semantic token where possible.":"Use a semantic token\
 of the matching category, or record a narrow reasoned exception.",f+(o.alias?" :: "+o.alias:""));if(o.root&&o.severity==="error"&&(b.document_root=o.root),o.severity!==
"error"){d.emit(b);continue}let g=o.alias?o.message.slice(0,-(o.alias.length+6)):o.message;d.emit((0,ee.withBaselineSubject)(b,"CSS declaration",r,oe(e),oe(g),oe(
o.alias??"")))}}var Re=()=>({anchors:[],terminal:[],required:[],wildcard:!0,excluded:[],selector:"",conditions:[],simple:!1,controlled:!1,subjectKnown:!1});function le(t){
if(!t)return[Re()];try{let e=[];(0,me.default)(s=>{for(let d of s.nodes){let i=[],r=[],c=[],W=[],E=[],k=!1,f=!1,$=[],x=[],P=!1,S=t.parent?.type!=="rule",p=t.parent?.
type!=="rule",l,U,K=()=>{c=r,E=W,f=k,x=$,i.push(...r),r.length!==1&&(S=!1),U=l,r=[],W=[],k=!1,$=[],l=void 0};for(let m of d.nodes)if(m.type==="combinator")K(),p=
!1,/^\s*$|^\s*>\s*$/.test(m.value)||(S=!1);else if(m.type==="class"||m.type==="id"||m.type==="tag"){let w=`${m.type}:${m.value}`;r.push(w),W.push(w),m.type==="t\
ag"&&m.namespace&&(S=!1,p=!1)}else if(m.type==="pseudo")if((m.value.startsWith("::")||/^:(before|after|first-line|first-letter)$/i.test(m.value))&&(l=m.value.toLowerCase().
replace(/^:(?!:)/,"::")),m.value===":host"){if(r.push(":host"),W.push(":host"),m.nodes?.length&&(P=!0,p=!1),m.nodes?.length===1&&m.nodes[0].nodes.every(w=>["cla\
ss","id","tag","attribute","comment"].includes(w.type))){for(let w of m.nodes[0].nodes)if(w.type==="class"||w.type==="id"||w.type==="tag"){let n=`${w.type}:${w.
value}`;r.push(n),W.push(n)}}m.nodes?.some(w=>w.nodes.some(n=>n.type!=="attribute"))&&(S=!1)}else{if(P=!0,m.value===":not"){(m.nodes?.length!==1||m.nodes[0].nodes.
length!==1||!["class","id","tag"].includes(m.nodes[0].nodes[0].type))&&(p=!1);for(let w of m.nodes??[])if(w.nodes.length===1){let n=w.nodes[0];(n.type==="class"||
n.type==="id"||n.type==="tag")&&$.push(`${n.type}:${n.value}`),n.type==="tag"&&n.namespace&&(p=!1)}}else if(m.nodes?.length){p=!1,m.walk(w=>{(w.type==="class"||
w.type==="id"||w.type==="tag")&&r.push(`${w.type}:${w.value}`)});for(let w of m.nodes)w.nodes.some(n=>n.type==="class"||n.type==="id"||n.type==="tag")||(k=!0)}m.
nodes?.length&&(m.value!==":not"||m.nodes.some(w=>w.nodes.some(n=>n.type!=="attribute")))&&(S=!1)}else m.type==="attribute"?(P=!0,p=!1):m.type!=="comment"&&(S=!1,
p=!1);K(),e.push({anchors:i,terminal:c,required:E,wildcard:f,excluded:x,selector:d.toString(),conditions:[],simple:i.length===1&&!P,controlled:S,subjectKnown:p,
pseudoElement:U})}}).processSync(t.selector);for(let s=t.parent;s;s=s.parent)if(s.type==="atrule"){let d=s;for(let i of e)/^(media|container|supports|layer)$/.test(
d.name)||(i.controlled=!1),d.name!=="layer"&&i.conditions.push(`${d.name}:${d.params}`)}return e}catch{return[Re()]}}function Le(t,e,s,d,i="all"){let r=new Map,
c=n=>{let u=r.get(n);return u||(u=le(Z.default.rule({selector:n})),r.set(n,u)),u},W=new Map,E=(n,u)=>n.walkDecls(h=>{if(!h.prop.startsWith("--"))return;for(let g=h.
parent;g;g=g.parent)if(g.type==="atrule"&&/^(mixin|function)$/.test(g.name))return;let o=le(h.parent?.type==="rule"?h.parent:void 0),b=W.get(h.prop)??[];b.push(
{value:h.value,scopes:o,candidateOnly:u}),W.set(h.prop,b)});E(t,!1);for(let n of e.siblingStyles??[])try{E(n.scss?de.default.parse(n.css):Z.default.parse(n.css),
!0)}catch{}let k=new Set(e.registeredCustomProperties);t.walkAtRules("property",n=>{k.add(n.params.trim())});let f=n=>({subjectSelectors:n.selectors,partialSubject:!0,
subjectClassesUnknown:n.subjectClassesUnknown,subjectIdUnknown:n.subjectIdUnknown,subjectOptionalSelectors:n.subjectOptionalSelectors}),$=(n,u)=>!!n.subjectClassesUnknown&&
u.startsWith("class:")||!!n.subjectIdUnknown&&u.startsWith("id:")||!!n.subjectOptionalSelectors?.some(h=>c(h).some(o=>o.terminal.includes(u))),x=(n,u)=>{let h=n.
subjectSelectors;if(!h)return!0;if(!u.subjectKnown&&!n.partialSubject)return!1;let o=new Set(h.flatMap(g=>c(g).flatMap(I=>I.terminal))),b=g=>$(n,g);return u.required.
every(g=>b(g)||o.has(g))&&!u.excluded.some(g=>!b(g)&&o.has(g))},P=(n,u)=>{let h=n.selector;return!x(n,u)||!u.controlled?!1:h===":host"?!!e.componentStyles&&u.anchors.
length===1&&u.terminal[0]===":host":h===u.selector&&u.simple},S=(n,u)=>{let h=n.selector;if(!x(n,u))return!1;if(h===":host")return e.componentStyles?!0:n.origin?.
host?x(f(n.origin),u)||!!e.nativeSubjects?.some(b=>!b.hostDetached&&b.applicationId===n.applicationId&&x(f(b),u)):!1;if((n.partialSubject||n.subjectClassesUnknown||
n.subjectIdUnknown||n.subjectOptionalSelectors?.length)&&(u.anchors.some(g=>$(n,g))||!u.required.length))return!0;let o=c(h);return o.length===1&&o[0].simple&&o[0].
controlled&&o[0].terminal.some(b=>u.anchors.includes(b)||u.wildcard&&!u.required.length)},p=new WeakMap,l=1,U=n=>{if(!n)return 0;let u=p.get(n);return u||(u=l++,
p.set(n,u)),u},K=new Map,m=new Map,w=(n,u,h,o,b="all")=>{let g=`${U(o)}:${U(u)}:${U(h)}:${b}:${JSON.stringify(n)}`,I=K.get(g);if(I)return I;let F=y=>{let j=(e.scopedCustomProperties??
[]).filter(a=>(b!=="own"||!a.incomingHost)&&(!o||!a.applicationId||a.applicationId===o)),C=u&&e.nativeSubjects?.find(a=>a.subjectId===u&&(!o||a.applicationId===
o)),N=e.hostSubjects?.find(a=>a.applicationId===o),R=h&&o&&N?N:h,q=R?f(R):u&&(j.find(a=>a.subjectId===u&&!a.inherited&&a.partialSubject)??j.find(a=>a.subjectId===
u&&!a.inherited)??(C?f(C):void 0));m.has(o)||m.set(o,{selectors:[":host"],host:!0,applicationId:o});let z=N??h??m.get(o),v=W.get(y)??[],A=[],T=new Map,re=e.customPropertyWrites!==
void 0&&e.customPropertyWrites!=="unknown",_=!s&&n.every(a=>a.controlled)&&re&&!k.has(y),ue=R?n.some(a=>x(f(R),a)):C?n.some(a=>x(f(C),a)):!!N&&n.some(a=>x(f(N),
a)||e.nativeSubjects?.some(H=>!H.hostDetached&&H.applicationId===o&&x(f(H),a)));if((C?.untrackedSupply||N?.untrackedSupply&&!C?.hostDetached&&ue)&&(_=!1),b!=="o\
wn"&&N?.supply&&!C?.hostDetached&&ue&&!(k.has(y)&&(u||n.every(a=>!!a.pseudoElement)))){let a=N.supply(y);A.push(...a.candidates),a.candidates.length&&(_=!1)}if(b===
"all"&&C?.sameHost&&ue&&!(k.has(y)&&n.every(a=>!!a.pseudoElement))){let a=C.sameHost(y);A.push(...a.candidates),a.candidates.length&&(_=!1)}if(b==="all"&&C&&!C.
hostDetached&&!k.has(y)){let a=e.hostInheritance?.get(C)?.(y);a?.candidates.length&&(A.push(...a.candidates),_=!1)}if(!k.has(y))for(let a of C?.nativeAncestors??
[]){a.untrackedSupply&&(_=!1);let H=a.sameHost?.(y);H?.candidates.length&&(A.push(...H.candidates),_=!1);for(let O of v)for(let B of O.scopes)!B.subjectKnown||B.
pseudoElement||B.terminal.includes(":host")||!x(f(a),B)||(A.push({value:O.value,resolve:w([B],a.subjectId,void 0,a.applicationId)}),_=!1);for(let O of j)if(O.name===
y&&O.subjectId===a.subjectId&&!O.inherited){for(let B of O.values)A.push({value:B,resolve:w(a.selectors.flatMap(c),a.subjectId,void 0,a.applicationId),fragments:!!O.
fragments&&!O.wholeValues?.includes(B)});_=!1}}let he=new Set;for(let a of n){let H=j.filter(M=>M.name===y&&(h?M.selector===":host":!u||M.subjectId===u||M.selector===
":host"&&!C?.hostDetached)),O=H.filter(M=>P(M,a)),B=O.length>0&&O.every(M=>M.complete&&M.values.length>0&&M.values.every(Q=>!!Q.trim()&&!pe.has(Q.trim().toLowerCase())));
for(let M of H){let Q=!!h||!u&&(a.terminal.includes(":host")||!e.componentStyles&&!!M.origin?.host&&x(f(M.origin),a));!((M.inherited||a.pseudoElement||M.selector===
":host"&&!Q)&&k.has(y))&&S(M,a)&&he.add(M)}(O.length&&!B||re&&e.customPropertyWrites!=="unknown"&&e.customPropertyWrites?.has(y)&&!B)&&(_=!1);let be=B;for(let M of v){
let Q=!1;for(let D of M.scopes){if(!e.componentStyles&&D.terminal.includes(":host"))continue;let te=!!e.componentStyles&&D.terminal.includes(":host")&&!a.terminal.
includes(":host");if(te&&C?.hostDetached||e.componentStyles&&h&&!D.terminal.includes(":host")||M.candidateOnly&&e.componentStyles&&!q&&!a.terminal.includes(":ho\
st")&&!te||D.pseudoElement&&D.pseudoElement!==a.pseudoElement||!D.pseudoElement&&a.pseudoElement&&k.has(y)||te&&k.has(y))continue;D.controlled||(_=!1);let qe=a.
simple&&D.excluded.some(X=>a.terminal.includes(X)),ye=D.required.length?D.required:D.terminal;if(te&&N?x(f(N),D):q?te||x({...q,partialSubject:!0},D):!qe&&(!D.required.
length&&D.wildcard||!ye.length||ye.some(X=>X===":host"?e.componentStyles:a.anchors.includes(X)))){Q=!0;let X=T.get(M)??new Set;X.add(D),T.set(M,X);let Ee=D.conditions.
every(fe=>a.conditions.includes(fe)),Ne=!!q&&[...D.required,...D.excluded].some(fe=>$(q,fe)),Me=!q||!te&&!Ne&&x({...q,partialSubject:!1,subjectClassesUnknown:!1,
subjectIdUnknown:!1,subjectOptionalSelectors:[]},D);!M.candidateOnly&&D.controlled&&Ee&&Me&&(D.simple||D.selector===a.selector)&&(be=!0)}}Q&&pe.has(M.value.trim().
toLowerCase())&&(_=!1)}be||(_=!1)}for(let[a,H]of T)if(u)for(let O of H)A.push({value:a.value,resolve:w([O],O.terminal.includes(":host")?void 0:u,O.terminal.includes(
":host")?z:h,o)});else A.push({value:a.value,resolve:w([...H],void 0,h,o)});for(let a of he)for(let H of a.values){let O=a.origin?a.origin.selectors.flatMap(c):
n;A.push({value:H,resolve:w(O,a.origin?a.origin.subjectId:a.subjectId??u,a.origin?a.origin.host?a.origin:void 0:h,a.origin?.applicationId??a.applicationId??o),fragments:!!a.
fragments&&!a.wholeValues?.includes(H)})}if(!(k.has(y)&&n.every(a=>a.pseudoElement)))for(let a of e.customPropertyValues?.get(y)??[])A.push({value:a,resolve:w(n,
u,h,o)});return{complete:_,candidates:A}},V=new Set,L=y=>{if(V.has(y))return{complete:!1,candidates:[]};V.add(y);try{return F(y)}finally{V.delete(y)}};return K.
set(g,L),L};return n=>{if(d)return w(n,d.subjectId,d.host?d:void 0,d.applicationId,i);if(!e.hostSubjects?.length)return w(n);let u=e.hostSubjects.flatMap(h=>n.flatMap(
o=>{if(e.componentStyles&&o.terminal.includes(":host"))return[w([o],void 0,h,h.applicationId)];let g=(e.nativeSubjects?.filter(I=>I.applicationId===h.applicationId&&
x(f(I),o))??[]).map(I=>w([o],I.subjectId,void 0,h.applicationId));return e.componentStyles&&g.length||!e.componentStyles&&e.hostConsumers&&!e.hostConsumers.has(
h)?g:!e.componentStyles&&g.length?[w([o],void 0,void 0,h.applicationId),...g]:[w([o],void 0,void 0,h.applicationId)]}));return h=>{let o=u.map(b=>b(h));return{complete:o.
length>0&&o.every(b=>b.complete),candidates:o.flatMap(b=>b.candidates)}}}}function Be(t,e,s="all"){let d=e.selectors.flatMap(i=>le(Z.default.rule({selector:i})));
return Le(Z.default.root(),t,!1,e,s)(d)}function oe(t){return(0,Y.default)(t).walk(e=>{if(e.type==="function"&&e.value.toLowerCase()==="selector")return!1;if(e.
type==="function"&&e.value.toLowerCase()==="style"){e.before="",e.after="";let s=e.nodes.find(d=>d.type==="div"&&d.value===":");return s?.type==="div"&&(s.before=
"",s.after=""),!1}e.type==="space"&&(e.value=" "),(e.type==="function"||e.type==="div")&&(e.before="",e.after="")}).toString().trim()}function We(t){let e=[];for(let s=t.
parent;s;s=s.parent)if(s.type==="rule"&&e.push(JSON.stringify(["selector",s.selector])),s.type==="atrule"){let d=s,i=/^(media|container)$/i.test(d.name)?oe(d.params):
d.params;e.push(JSON.stringify(["at-rule",d.name,i]))}return["Stylesheet",...e.reverse()]}function Te(t){if(t.parent?.type!=="rule"||!/^(?:1px|-1px|inset\(50%\))$/.
test(t.value))return!1;let e=new Map;for(let r of t.parent.nodes){if(r.type==="comment")continue;if(r.type!=="decl")return!1;let c=r.prop.toLowerCase();if(e.has(
c)||/^(?:all|overflow-.+|white-space-.+|text-wrap.*)$/.test(c))return!1;e.set(c,r.value)}let s=(r,c)=>e.get(r)===c,d=s("width","1px")&&s("height","1px"),i=s("in\
line-size","1px")&&s("block-size","1px");return!(d||i)||!s("position","absolute")||!s("overflow","hidden")||!s("clip-path","inset(50%)")||!s("white-space","nowr\
ap")?!1:d&&/^(width|height)$/.test(t.prop)||i&&/^(inline-size|block-size)$/.test(t.prop)||t.prop==="clip-path"||t.prop==="margin"&&t.value==="-1px"}function Je(t,e,s,d=!1){
try{let i=d?de.default.parse(t):Z.default.parse(t),r=Le(i,s,d);i.walkAtRules(c=>{if(/^(media|container)$/.test(c.name)){let W=`@${c.name} ${c.params}`,E={...e,offset:e.
offset+(c.source?.start?.offset??0)};if(/\$|#\{/.test(c.params))s.emit(G(E,"unresolved","warning","Dynamic query threshold cannot be resolved without Sass expan\
sion.","Review compiled queries separately.",W));else if(/[+-]?(?:\d*\.)?\d+(?:px|em|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc)\b/i.test(c.params)){let k=G(E,"literal-\
token","error","Fixed query dimensions need an explicit geometry exception.","Record a narrow exception explaining the responsive threshold.",W),f=(0,ee.withBaselineSubject)(
k,"CSS at-rule",c.name,oe(c.params));s.emit((0,ee.withBaselineContext)(f,...We(c)))}}if(/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.
test(c.name)&&(d||/\$|#\{/.test(c.params))){let W=c.source?.start?.offset??0;s.emit(G({...e,offset:e.offset+W},"unresolved","warning",`Sass @${c.name} requires \
expansion; its resulting declarations are unverified.`,"Review compiled styles separately or replace with statically inspectable declarations.",c.toString()))}}),
i.walkDecls(c=>{if(d&&c.prop.startsWith("$")){s.emit(G({...e,offset:e.offset+(c.source?.start?.offset??0)},"unresolved","warning","Sass variable requires expans\
ion before its use can be verified.","Review compiled styles separately.",c.toString()));return}let W=c.source?.start?.offset??0;c.prop.startsWith("--")&&s.recordProperty?.(
c.prop,e.file);let E=c.parent?.type==="rule"?c.parent.selector:void 0;if(Te(c)){s.checked();return}let k=E?`${E}{${c.toString()}}`:c.toString(),f=`${c.prop}:${c.
value} :: `,$={...s,emit:x=>{let P={...x,source:k+(x.source.startsWith(f)?" :: "+x.source.slice(f.length):"")};s.emit(x.severity==="error"?(0,ee.withBaselineContext)(
P,...We(c)):P)}};se(c.prop,c.value,{...e,offset:e.offset+W},$,r(le(c.parent?.type==="rule"?c.parent:void 0)))})}catch(i){let r=i,W=t.split(`
`).slice(0,Math.max(0,(r.line??1)-1)).reduce((E,k)=>E+k.length+1,0)+(r.column??1)-1;s.emit(G({...e,offset:e.offset+W},"parse-error","error",r.reason??r.message??
"Cannot parse CSS.","Repair CSS syntax before rerunning the check.",t))}}function Ge(t){let e=0,s=0;for(let d=0;d<t.length;d++)t[d]==="["||t[d]==="("?e++:t[d]===
"]"||t[d]===")"?e--:t[d]===":"&&e===0&&(s=d+1);return t.slice(s).replace(/^!/,"").replace(/!$/,"")}var ce={"sr-only":["width","1px"],border:["border-width","1px"],
ring:["border-width","1px"],outline:["border-width","1px"],rounded:["border-radius","default"],shadow:["box-shadow","default"],blur:["filter","default"],"backdr\
op-blur":["filter","default"]};for(let t of["grayscale","invert","sepia","backdrop-grayscale","backdrop-invert","backdrop-sepia"])ce[t]=[t.startsWith("backdrop-")?
"backdrop-filter":"filter",`${t.replace(/^backdrop-/,"")}(1)`];function Ae(){let t={p:"padding",px:"padding-inline",py:"padding-block",pt:"padding-top",pr:"padd\
ing-right",pb:"padding-bottom",pl:"padding-left",ps:"padding-inline-start",pe:"padding-inline-end",m:"margin",mx:"margin-inline",my:"margin-block",mt:"margin-to\
p",mr:"margin-right",mb:"margin-bottom",ml:"margin-left",ms:"margin-inline-start",me:"margin-inline-end",gap:"gap","gap-x":"column-gap","gap-y":"row-gap","space\
-x":"margin-inline","space-y":"margin-block",w:"width",h:"height",size:"width","min-w":"min-width","min-h":"min-height","max-w":"max-width","max-h":"max-height",
basis:"flex-basis",inset:"inset","inset-x":"inset-inline","inset-y":"inset-block",top:"top",right:"right",bottom:"bottom",left:"left",start:"inset-inline-start",
end:"inset-inline-end",leading:"line-height",tracking:"letter-spacing",opacity:"opacity",duration:"transition-duration",delay:"transition-delay",ease:"transitio\
n-timing-function",animate:"animation",transition:"transition",fill:"fill",stroke:"stroke",accent:"accent-color",caret:"caret-color",decoration:"text-decoration\
-color","underline-offset":"text-underline-offset","translate-x":"translate","translate-y":"translate",scale:"scale",rotate:"rotate",blur:"filter","backdrop-blu\
r":"backdrop-filter",brightness:"filter",contrast:"filter",saturate:"filter"};Object.assign(t,{"grid-cols":"grid-template-columns","grid-rows":"grid-template-ro\
ws","auto-cols":"grid-auto-columns","auto-rows":"grid-auto-rows","bg-size":"background-size","bg-position":"background-position"});for(let[s,d]of Object.entries(
{"scroll-p":"scroll-padding","scroll-px":"scroll-padding-inline","scroll-py":"scroll-padding-block","scroll-pt":"scroll-padding-top","scroll-pr":"scroll-padding\
-right","scroll-pb":"scroll-padding-bottom","scroll-pl":"scroll-padding-left","scroll-m":"scroll-margin","scroll-mx":"scroll-margin-inline","scroll-my":"scroll-\
margin-block","scroll-mt":"scroll-margin-top","scroll-mr":"scroll-margin-right","scroll-mb":"scroll-margin-bottom","scroll-ml":"scroll-margin-left","border-spac\
ing":"border-spacing","border-spacing-x":"border-spacing-x","border-spacing-y":"border-spacing-y"}))t[s]=d;let e=[...Object.keys(t),"from","via","to","bg","text",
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
dow":"box-shadow","inset-ring":"outline-width"});for(let[s,d]of Object.entries({s:"inline-start",e:"inline-end",bs:"block-start",be:"block-end"}))t[`scroll-p${s}`]=
`scroll-padding-${d}`,t[`scroll-m${s}`]=`scroll-margin-${d}`;for(let s of["brightness","contrast","grayscale","hue-rotate","invert","opacity","saturate","sepia",
"blur"])s!=="opacity"&&(t[s]="filter"),t[`backdrop-${s}`]="backdrop-filter";for(let s of["x","y","t","r","b","l"])for(let d of["from","to"])t[`mask-${s}-${d}`]=
"mask-position";return t["mask-radial-at"]="mask-position",e.push(...Object.keys(t),"border-bs","border-be","divide-bs","divide-be"),{mapping:t,prefixes:e}}function Qe(){
return[...Object.keys(ce),...Ae().prefixes]}function Xe(t){if(t==="sr-only")return ce[t];let e=/^\[([\w-]+):(.+)\]$/.exec(t);if(e)return[e[1],e[2].replace(/_/g,
" ")];let s=/^-?(bg|mask)-(linear|radial|conic)(?:-(.+))?$/.exec(t);if(s){let[,U,K,m]=s;if(U==="mask"&&/^(from|to)(?:-|$)/.test(m??"")){let u=m.replace(/^(from|to)-/,
""),h=/^[[(]([a-z-]+):/.exec(u)?.[1],o=u.startsWith("(")?`var(${u.slice(1,-1).replace(/^[a-z-]+:/,"")})`:u.startsWith("[")?u.slice(1,-1).replace(/^[a-z-]+:/,"").
replace(/_/g," "):u;return[h==="color"?"color":"mask-position",o]}if(U==="mask"&&K==="radial"&&m){if(["circle","ellipse"].includes(m))return;let u=m.startsWith(
"at-"),h=u?m.slice(3):m,o=h.startsWith("(")?`var(${h.slice(1,-1).replace(/^[a-z-]+:/,"")})`:h.startsWith("[")?h.slice(1,-1).replace(/^[a-z-]+:/,"").replace(/_/g,
" "):h;return[u?"mask-position":"mask-size",o]}let w=U==="mask"?"mask-image":"background-image",n=`${K}-gradient`;return m?.startsWith("[")&&m.endsWith("]")?[w,
`${n}(${m.slice(1,-1).replace(/_/g," ")})`]:m?.startsWith("(")&&m.endsWith(")")?[w,`${n}(var(${m.slice(1,-1)}))`]:K==="linear"&&/^to-(t|tr|r|br|b|bl|l|tl)$/.test(
m??"")?[w,`linear-gradient(to ${{t:"top",tr:"top right",r:"right",br:"bottom right",b:"bottom",bl:"bottom left",l:"left",tl:"top left"}[m.slice(3)]})`]:/^\d+(?:\.\d+)?$/.
test(m??"")?[w,`${n}(${t.startsWith("-")?"-":""}${m}deg)`]:m?[w,`${n}(${m})`]:[w,`${n}(transparent)`]}let d=/^-?([a-z][a-z-]*?)-(.+)$/.exec(t);if(!d)return ce[t];
let[,i,r]=d,{mapping:c,prefixes:W}=Ae(),E=t.replace(/^-/,""),k=W.sort((U,K)=>K.length-U.length).find(U=>E.startsWith(`${U}-`));k&&(i=k,r=E.slice(k.length+1));let f=/^[[(]([a-z-]+):/.
exec(r)?.[1],$=r.startsWith("[")&&r.endsWith("]")?r.slice(1,-1).replace(/_/g," ").replace(/^[a-z-]+:/,""):void 0,x=$!==void 0&&!$.startsWith("var(")&&/\b(?:calc|min|max|clamp|mod|rem|sin|cos|tan|asin|acos|atan|atan2|pow|sqrt|hypot|log|exp|round)\(/.
test($),P=x||$!==void 0&&/^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:cm|mm|Q|in|pc|pt|px|em|ex|ch|rem|lh|rlh|vw|vh|vmin|vmax|vb|vi|svw|svh|lvw|lvh|dvw|dvh|cqw|cqh|cqi|cqb|cqmin|cqmax)$/.
test($),S=$!==void 0&&/^[+-]?(?:\d*\.)?\d+%$/.test($),p=c[i];if(i==="decoration"&&(p=f?["length","number"].includes(f)?"text-decoration-thickness":"text-decorat\
ion-color":P||/^(?:\d|\[\d|auto$|from-font$)/.test(r)?"text-decoration-thickness":"text-decoration-color"),i==="stroke"&&(p=f?["length","number","percentage"].includes(
f)?"stroke-width":"stroke":P||S||/^\d|^\[\d/.test(r)?"stroke-width":"stroke"),/^mask-[xytblr]-(from|to)$/.test(i)&&f==="color"&&(p="color"),/^(from|via|to)$/.test(
i)&&(p=f?["length","percentage"].includes(f)?"background-position":"background-color":P||S?"background-position":"background-color"),i==="bg"){if(/^(auto|cover|contain)$/.
test(r))return["background-size",r];if(/^(fixed|local|scroll|clip-|origin-|repeat|no-repeat|gradient-to-|center|top|bottom|left|right|none)/.test(r))return;p=f?
{image:"background-image",length:"background-size",size:"background-size","bg-size":"background-size",percentage:"background-position",position:"background-posi\
tion"}[f]??"background-color":/^\[(?:repeating-)?(?:linear|radial|conic)-gradient\(|^\[url\(/.test(r)?"background-image":P||S?"background-position":"background-\
color"}if(i==="text"){if(/^(left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)$/.test(r))return;p=f?["length","percentage","absolute-\
size","relative-size"].includes(f)?"font-size":"color":/^(?:size-|xs(?:\/|$)|sm(?:\/|$)|base(?:\/|$)|lg(?:\/|$)|[2-9]?xl(?:\/|$))/.test(r)||P||S||$!==void 0&&/^(xx?-small|small|medium|large|xx?-large|xxx-large|larger|smaller)$/.
test($)?"font-size":"color"}if(i==="font"&&(p=f?["family-name","generic-name"].includes(f)?"font-family":"font-weight":/^(family-|sans$|serif$|mono$)/.test(r)||
$!==void 0&&!$.startsWith("var(")&&!x&&!/^[\d.]/.test($)?"font-family":"font-weight"),/^rounded(?:-(?:s|e|t|r|b|l|ss|se|es|ee|tl|tr|bl|br))?$/.test(i)&&(p="bord\
er-radius"),/^divide-(x|y)$/.test(i)&&r==="reverse"||i==="ring"&&r==="inset")return;if(/^(?:border|divide)(?:-(?:x|y|t|r|b|l|s|e|bs|be))?$/.test(i)){if(ge.includes(
r))return;p=f?f==="length"?"border-width":"border-color":P||/^(?:\d+|\[\d.*\])$/.test(r)?"border-width":"border-color"}if(/^(ring|ring-offset|outline|outline-offset)$/.
test(i)){if(ge.includes(r))return;p=i==="outline-offset"?"outline-width":f?f==="length"?"outline-width":"outline-color":P||/^(?:\d+|\[\d.*\])$/.test(r)?"outline\
-width":"outline-color"}if(["shadow","text-shadow","inset-shadow","drop-shadow"].includes(i)&&f==="color"&&(p="color"),i==="inset-ring"&&f==="color"&&(p="outlin\
e-color"),!p)return;let l=r;if(l.startsWith("[")&&l.endsWith("]")?l=l.slice(1,-1).replace(/_/g," ").replace(/^(color|length|number|percentage|family-name|generic-name|absolute-size|relative-size|image|url|size|bg-size|position):/,
""):l.startsWith("(")&&l.endsWith(")")?l=`var(${l.slice(1,-1).replace(/^(color|length|number|percentage|family-name|generic-name|absolute-size|relative-size|image|url|size|bg-size|position):/,
"")})`:/^color-/.test(l)?l=`var(--ui-color-${l.slice(6)})`:/^size-/.test(l)?l=`var(--ui-${p==="font-size"?"text":"size"}-${l.slice(5)})`:i==="font"&&l.startsWith(
"family-")?l=`var(--ui-font-${l.slice(7)})`:i==="font"&&l.startsWith("weight-")?l=`var(--ui-weight-${l.slice(7)})`:/^(p(?:[xytrblse]|bs|be)?|m(?:[xytrblse]|bs|be)?|gap(?:-[xy])?|space-[xy]|scroll-[pm](?:[xytrblse]|bs|be)?|border-spacing(?:-[xy])?)$/.
test(i)&&!/^\d|auto$/.test(l)?l=`var(--ui-space-${l})`:i==="leading"&&!/^\d|none$|tight$|snug$|normal$|relaxed$|loose$/.test(l)?l=`var(--ui-leading-${l})`:i.startsWith(
"rounded")&&!/^(none|sm|md|lg|xl|[2-4]xl|full)$/.test(l)&&(l=`var(--ui-radius-${l})`),/^grid-(cols|rows)$/.test(i)&&/^\d+$/.test(l)&&(l=`repeat(${l},minmax(0,1f\
r))`),/^auto-(cols|rows)$/.test(i)&&l==="fr"&&(l="minmax(0,1fr)"),/^auto-(cols|rows)$/.test(i)&&l==="min"&&(l="min-content"),/^auto-(cols|rows)$/.test(i)&&l==="\
max"&&(l="max-content"),i==="aspect"&&l==="square"&&(l="1/1"),i==="aspect"&&l==="video"&&(l="16/9"),l==="full"&&/^(width|height|.*-width|.*-height)$/.test(p)&&(l=
"100%"),l==="min"&&/width|height/.test(p)&&(l="min-content"),l==="max"&&/width|height/.test(p)&&(l="max-content"),l==="fit"&&/width|height/.test(p)&&(l="fit-con\
tent"),l==="none"&&p==="border-radius"&&(l="0"),p==="opacity"&&l==="100"&&(l="1"),/^scale(?:-[xyz])?$/.test(i)&&/^\d+(?:\.\d+)?$/.test(l)&&(l=String(Number(l)/100)),
/^(rotate(?:-[xyz])?|skew(?:-[xy])?|hue-rotate|backdrop-hue-rotate)$/.test(i)&&/^\d+(?:\.\d+)?$/.test(l)&&(l+="deg"),/^skew(?:-[xy])?$/.test(i)&&(l=`${i==="skew\
-x"?"skewX":i==="skew-y"?"skewY":"skew"}(${l})`),i!=="opacity"&&!(i==="drop-shadow"&&f==="color")&&/^(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(i)){let U=i.replace(/^backdrop-/,"");U!=="blur"&&U!=="drop-shadow"&&U!=="hue-rotate"&&/^\d+(?:\.\d+)?$/.test(l)&&(l=String(Number(l)/100)),l=`${U}(${l})`}return t.
startsWith("-")&&(l=`calc(-1 * ${l})`),[p,l]}function Ye(t,e,s,d){for(let i of t.matchAll(/\S+/g)){let r=i[0],c={...e,offset:e.offset+(i.index??0)};if(d?.has(r))
continue;let W=Ge(r),E=new Set,k=S=>{E.has(S.rule)||(E.add(S.rule),s.emit((0,ee.withBaselineSubject)({...S,source:r},"CSS utility",r)))},f=0,$=0;for(let S=0;S<r.
length;S++){let p=r[S];if(p==="["||p==="(")f++;else if(p==="]"||p===")")f--;else if(p===":"&&f===0){let l=r.slice($,S);for(let U of s.utilities?.variantThresholds(
l)??[])se("width",U,c,{...s,emit:k});$=S+1}}let x;try{x=s.utilities?.(W)}catch(S){k(G(c,"parse-error","error",`Cannot parse utility: ${S instanceof Error?S.message:
String(S)}`,"Repair the utility syntax before rerunning the check.",r));continue}if(x){for(let[S,p]of x)se(S,p,c,{...s,emit:k});continue}let P=Xe(W.replace(/\/(\d+|\[.+\])$/,
""));if(P){se(P[0],P[1],c,{...s,emit:k});let S=/\/(\d+|\[.+\])$/.exec(W);S&&se(P[0]==="font-size"?"line-height":"opacity",P[0]==="font-size"?S[1].replace(/^\[|\]$/g,
""):/^\d+$/.test(S[1])?String(Number(S[1])/100):S[1].replace(/^\[|\]$/g,""),c,{...s,emit:k})}}}function Ze(t,e=!1){let s=new Set;try{(e?de.default.parse(t):Z.default.
parse(t)).walkRules(i=>{let r=i;for(;r;){if(r.type==="rule"){let c=r.selector;if(/\$|#\{/.test(c)||e&&c.includes("&"))return}if(e&&r.type==="atrule"){let c=r;if(/^(mixin|function|if|else|for|each|while)$/.
test(c.name)||/\$|#\{/.test(c.params))return}r=r.parent}try{(0,me.default)(c=>{c.walkClasses(W=>{s.add(W.value)})}).processSync(i.selector)}catch{}})}catch{}return s}0&&(module.exports={checkCSS,checkClasses,checkStyle,collectLocalClasses,customPropertyResolver,diagnostic,fallbackUtilityRoots});
