"use strict";var Ue=Object.create;var oe=Object.defineProperty;var De=Object.getOwnPropertyDescriptor;var Ve=Object.getOwnPropertyNames;var Ie=Object.getPrototypeOf,Oe=Object.prototype.hasOwnProperty;var we=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(r){throw e=0,r}},Fe=(t,e)=>{for(var r in e)oe(t,r,{get:e[r],enumerable:!0})},ve=(t,e,r,f)=>{
if(e&&typeof e=="object"||typeof e=="function")for(let i of Ve(e))!Oe.call(t,i)&&i!==r&&oe(t,i,{get:()=>e[i],enumerable:!(f=De(e,i))||f.enumerable});return t};var ne=(t,e,r)=>(r=t!=null?Ue(Ie(t)):{},ve(e||!t||!t.__esModule?oe(r,"default",{value:t,enumerable:!0}):r,t)),He=t=>ve(oe({},"__esModule",{value:!0}),t);var ke=we((st,$e)=>{$e.exports=require("./vendor/postcss.cjs").postcss});var xe=we((ot,Se)=>{Se.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var et={};Fe(et,{checkCSS:()=>Je,checkClasses:()=>Ye,checkStyle:()=>re,collectLocalClasses:()=>Ze,customPropertyResolver:()=>Be,diagnostic:()=>J,fallbackUtilityRoots:()=>Qe});
module.exports=He(et);var Y=ne(ke(),1),le=ne(xe(),1),X=ne(require("./vendor/postcss-value-parser.cjs"),1),ge=ne(require("./vendor/postcss-selector-parser.cjs"),1),
Z=require("./application.cjs"),ue=/^(calc|min|max|clamp)$/,fe=new Set(["inherit","initial","unset","revert","revert-layer"]),pe=["none","hidden","solid","dashed",
"dotted","double","groove","ridge","inset","outset"],T=["transparent","currentcolor"],Pe=["min-content","max-content","fit-content"],ze=["auto","none",...Pe,"st\
retch","contain"],Ce={categories:["color"],keywords:T};function Ke(t){let e=t.toLowerCase();if(/^(fill|stroke)$/.test(e))return{categories:["color"],keywords:[...T,
"none"]};if(/^(color|text-fill-color|background-color|accent-color|caret-color|fill|stroke|stop-color|flood-color|lighting-color|text-decoration-color|text-emphasis-color|column-rule-color|scrollbar-color)$/.
test(e))return Ce;if(e==="background"||e==="background-image"||e==="mask-image"||e==="list-style-image")return{categories:["color","size","space"],keywords:[...T,
"none","center","left","right","top","bottom","repeat","no-repeat","repeat-x","repeat-y","space","round","cover","contain","scroll","fixed","local","border-box",
"padding-box","content-box"]};if(e==="font-family")return{categories:["font"]};if(e==="font-size")return{categories:["text"]};if(e==="font-weight")return{categories:[
"weight"]};if(e==="line-height")return{categories:["leading"],keywords:["normal"]};if(e==="font")return{categories:["font","text","leading","weight"],keywords:[
"normal","italic","oblique","small-caps"]};if(e==="text-decoration")return{categories:["color","border"],keywords:[...T,"none","underline","overline","line-thro\
ugh","solid","double","dotted","dashed","wavy","auto","from-font"]};if(e==="text-emphasis")return{categories:["color"],keywords:[...T,"none","filled","open","do\
t","circle","double-circle","triangle","sesame"]};if(/^(letter-spacing|word-spacing|text-indent)$/.test(e))return{categories:["space"],keywords:["normal"]};if(/^(margin|padding|scroll-margin|scroll-padding)(-|$)/.
test(e)||/^(gap|row-gap|column-gap)$/.test(e))return{categories:["space","border"],keywords:["auto","normal"]};if(/^border(?:-(?:top|right|bottom|left|top-left|top-right|bottom-left|bottom-right|start-start|start-end|end-start|end-end))?-radius$/.
test(e)||e==="border-radius")return{categories:["radius"]};if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*(?:-color)$/.test(
e))return Ce;if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*(?:-width)$/.test(e)||/^(outline-offset|text-decoration-thickness|text-underline-offset|stroke-width)$/.
test(e))return{categories:["border"],keywords:["auto","from-font"]};if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*$/.test(
e))return{categories:["border","color"],keywords:[...pe,...T]};if(/^border-spacing(?:-[xy])?$/.test(e))return{categories:["space","border"]};if(/^border-image(?:-source)?$/.
test(e))return{categories:["color","border","size","space"],keywords:[...T,"none","fill","stretch","repeat","round","space","auto"]};if(/^border-image-(?:slice|width|outset)$/.
test(e))return{categories:["border","size","space"],keywords:["auto","fill"]};if(/^(?:min-|max-)?(?:width|height|inline-size|block-size)$/.test(e)||e==="flex-ba\
sis")return{categories:["size","space","border"],keywords:ze,full:!0};if(/^(?:top|right|bottom|left|inset(?:-(?:block|inline)(?:-(?:start|end))?)?)$/.test(e))return{
categories:["size","space","border"],keywords:["auto"]};if(/^((?:background|mask)-(?:size|position|position-x|position-y)|object-position|transform-origin|perspective-origin)$/.
test(e))return{categories:["size","space"],keywords:["auto","cover","contain","center","left","right","top","bottom"]};if(/^(grid-template-(?:columns|rows)|grid-auto-(?:columns|rows))$/.
test(e))return{categories:["size","space"],keywords:[...ze,"subgrid","masonry"]};if(e==="flex")return{categories:["size","space","border"],keywords:["auto","non\
e","content",...Pe]};if(/^(stroke-dasharray|stroke-dashoffset)$/.test(e))return{categories:["border","size"],keywords:["none"]};if(e==="columns"||e==="column-wi\
dth"||e==="tab-size"||e==="vertical-align")return{categories:["size","space"],keywords:["auto","baseline","sub","super","text-top","text-bottom","middle","top",
"bottom"]};if(e==="zoom")return{categories:["size"],keywords:["normal"],identity:!0};if(e==="aspect-ratio")return{categories:["size"],keywords:["auto"]};if(/^(box-shadow|text-shadow)$/.
test(e))return{categories:["color","size","space","border"],keywords:["none","inset",...T]};if(/^(opacity|fill-opacity|stroke-opacity|stop-opacity)$/.test(e))return{
categories:["opacity"],identity:!0};if(/^(animation|transition)(?:-(?:duration|delay|timing-function))?$/.test(e))return{categories:["motion"],keywords:["none"],
identity:!1};if(e==="transform"||e==="translate"||e==="scale"||e==="rotate"||e==="perspective")return{categories:["size","space"],keywords:["none"],identity:!0};
if(e==="filter"||e==="backdrop-filter")return{categories:["size","color","opacity"],keywords:["none"],identity:!0};if(e==="clip"||e==="clip-path")return{categories:[
"size"],keywords:["auto","none"]}}function J(t,e,r,f,i,s=""){let c=t.text.slice(0,Math.max(0,t.offset)),j=c.lastIndexOf(`
`);return{file:t.file,line:c.split(`
`).length,column:c.length-j,rule:e,severity:r,message:f,suggestion:i,source:s}}var je=t=>t.filter(e=>e.type!=="space"&&e.type!=="comment");function _e(t,e){let r=new Set,
f=/^(?:min-|max-)?(width|height|inline-size|block-size)$/.exec(t)?.[1],i=/^grid-(?:template|auto)-(?:columns|rows)$/.test(t);if(!f&&!i)return r;let s=f==="width"||
f==="inline-size"?/^100[lsd]?vw$/i:/^100[lsd]?vh$/i;function c(L){if(L.type==="word"&&!i&&s.test(L.value)&&r.add(L),L.type!=="function"||L.unclosed)return;let $=L.
value.toLowerCase(),p=je(L.nodes);if(i&&($==="repeat"||$==="minmax"))p.forEach(c);else if($==="min"&&p.some(w=>w.type==="div"&&w.value===","))p.forEach((w,x)=>{
x&&p[x-1].value!==","||x+1<p.length&&p[x+1].value!==","||(w.type==="word"&&w.value==="100%"&&(i||f==="width"||f==="inline-size")?r.add(w):i||c(w))});else if(!i&&
$==="calc"&&p[0]?.type==="word"&&s.test(p[0].value)&&p.length>1){for(let w=1;w<p.length;)if(p[w++].value!=="-"||(p[w]?.type==="word"&&/^\d+$/.test(p[w].value)&&
p[w+1]?.value==="*"&&(w+=2),p[w]?.type!=="function"||p[w++].value!=="var"))return;r.add(p[0])}}let j=je(e);return i?j.forEach(c):j.length===1&&c(j[0]),r}function re(t,e,r,f,i){
let s=t.startsWith("--")?t:t.replace(/[A-Z]/g,o=>`-${o.toLowerCase()}`).toLowerCase().replace(/^-(?:webkit|moz|ms|o)-/,""),c=f.policy.semantic[s],j=c?{categories:[
c.category]}:Ke(s),L=!j,$=j??(/var\(\s*--ui-/.test(e)?{categories:["color","font","text","leading","weight","space","radius","size","border","motion","opacity"]}:
void 0);if(!$)return;f.checked();let p=`${t}:${e}`,w=new Map,x,W="",k=!1,g=(o,u,h)=>{let C=/^Concrete value (.+?) in /.exec(h)?.[1],N=C&&/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:[a-z]+|%)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(C);k&&(o==="parse-error"||o==="literal-token"&&C&&!N||o==="unknown-token"&&/Semantic token --ui-[\w-]*- is not defined/.test(h))&&(o="unresolved",u="warnin\
g",h="Incomplete dynamic alias fragment: "+h);let I=u==="error"&&W?`${h} Via ${W}.`:h,R=u==="error"&&(W||f.separateLiteralValues&&o==="literal-token")?`${o}:${I}`:
o;w.has(R)||w.set(R,{rule:o,severity:u,message:I,root:x,alias:u==="error"&&W?W:void 0})},l=(0,X.default)(e),U=new Set([...$.keywords??[],...fe]),K=s==="transiti\
on"||s==="animation",m=(o,u=$.categories)=>{if(o.startsWith("--ui-p-"))g("primitive-reference","error",`Primitive ${o} must be accessed through a semantic token\
.`);else if(o.startsWith("--ui-")){let h=f.policy.semantic[o];h?u.includes(h.category)?s.endsWith("-duration")||s.endsWith("-delay")?h.type!=="duration"&&g("tok\
en-category","error",`${o} is not a duration token.`):s.endsWith("-timing-function")&&h.type!=="easing"&&g("token-category","error",`${o} is not an easing token\
.`):g("token-category","error",`${o} (${h.category}) does not match ${s} (${u.join(", ")}).`):/^--ui-(color|font|text|leading|weight|space|radius|size|border|motion|opacity)-/.
test(o)?g("unknown-token","error",`Semantic token ${o} is not defined in the policy.`):g("unresolved","warning",`Local UI custom property ${o} cannot be resolve\
d to a semantic token.`)}else g("unresolved","warning",`Custom property ${o} cannot be resolved to a semantic token.`)},y=_e(s,l.nodes),n=512,d=(o,u="",h=$.categories,C=!1,N=i,I=[])=>{
for(let R of o){if(R.type==="space"||R.type==="comment"||R.type==="div")continue;if(R.type==="function"){let b=R.value.toLowerCase();if(R.unclosed&&g("parse-err\
or","error","Unclosed CSS value function."),!b&&ue.test(u)){let E=R.nodes.filter(v=>v.type!=="space"&&v.type!=="comment"),P=!0,S=!1,q=v=>{P===v&&(S=!0),P=v};for(let v of E)
if(v.type==="div")v.value!=="/"&&(S=!0),q(!0);else if(v.type==="word"&&/^[+*\/-]$/.test(v.value))q(!0);else if(v.type==="word"){let z=v.value.match(/^([*\/])?([+-]?(?:\d*\.)?\d+(?:[a-z%]+)?)([*\/+-])?$/i);
z?.[1]&&q(!0),q(!1),z?.[3]&&q(!0)}else q(!1);E.length?(S||P)&&g("parse-error","error","CSS math group has a missing operand or operator."):g("parse-error","erro\
r","Empty CSS math group."),d(R.nodes,u,h,C,N,I);continue}if(b==="var"){let E=R.nodes.find(S=>S.type==="word");if(E){let S=E.value;if(f.policy.semantic[S]||/^--ui-(p|color|font|text|leading|weight|space|radius|size|border|motion|opacity)-/.
test(S)||!N||I.length>=32||n<=0)m(S,h);else{let q=N(S);!I.length&&!q.complete&&!q.candidates.length&&f.documentProperties&&(q=f.documentProperties(S)),q.complete||
m(S,h);for(let v of q.candidates){if(I.some(ee=>ee.resolve===v.resolve&&ee.name===S)){m(S,h);continue}if(n--<=0){m(S,h);break}let z=x;x=v.root;let V=W,F=k;W=`${V?
V+" -> ":""}${S}=${v.value}`,k||=!!v.fragments,d((0,X.default)(v.value).nodes,u,h,C,v.resolve,[...I,{resolve:v.resolve,name:S}]),x=z,W=V,k=F}}}else g("parse-err\
or","error","var() requires a custom property.");let P=R.nodes.findIndex(S=>S.type==="div"&&S.value===",");P>=0&&d(R.nodes.slice(P+1),u||b,h,C,N,I);continue}if(b===
"url")continue;if(["rgb","rgba","hsl","hsla","hwb","lab","lch","oklab","oklch","color"].includes(b)){h.includes("color")||g("token-category","error",`${b}() col\
or does not match ${s} (${h.join(", ")}).`);let E=R.nodes.findIndex(z=>z.type==="div"&&z.value==="/"),P=R.nodes.map((z,V)=>z.type==="div"&&z.value===","?V:-1).filter(
z=>z>=0),S=E>=0?E:/^(rgba|hsla)$/.test(b)&&P.length?P[P.length-1]:-1,q=S<0?R.nodes:R.nodes.slice(0,S),v=!1;(0,X.default)(X.default.stringify(q)).walk(z=>{z.type===
"function"&&(z.value==="var"||z.value==="env")&&(v=!0),z.type==="word"&&/\$|#\{/.test(z.value)&&(v=!0)}),v||g("literal-token","error",`Concrete ${b}() color nee\
ds a semantic color token.`),d(q,b,["color"],!1,N,I),S>=0&&d(R.nodes.slice(S+1),b,["opacity"],!1,N,I);continue}if(b==="color-mix"||/^(?:repeating-)?(?:linear|radial|conic)-gradient$/.
test(b)){h.includes("color")||g("token-category","error",`${b}() image/color does not match ${s} (${h.join(", ")}).`);let E=[[]];for(let z of R.nodes)z.type==="\
div"&&z.value===","?E.push([]):E[E.length-1].push(z);let P=z=>z.filter(V=>V.type!=="space"&&V.type!=="comment"),S=z=>{if(!z)return!1;if(z.type==="word")return/^[+-]?(?:\d*\.)?\d+(?:px|rem|em|%|vh|vw|ch|lh)$/.
test(z.value);if(z.type==="function"&&z.value==="var"){let V=z.nodes.find(F=>F.type==="word")?.value;return!!V&&["size","space"].includes(f.policy.semantic[V]?.
category)}return!1},q=0,v=P(E[0])[0];b==="color-mix"?(d(E[0],b,[],!1,N,I),q=1):(v?.type==="word"&&/^(to|in|from|at|circle|ellipse|closest-side|closest-corner|farthest-side|farthest-corner)$/.
test(v.value)||v?.type==="word"&&/^[+-]?(?:\d*\.)?\d+(?:deg|rad|grad|turn)$/.test(v.value)||b.includes("radial")&&E.length>=2&&S(v))&&(d(E[0],b,["size","space"],
!1,N,I),q=1);for(let z=q;z<E.length;z++){let V=P(E[z]);if(b!=="color-mix"&&z>q&&z<E.length-1&&V.length===1&&S(V[0])){d(V,b,["size","space"],!1,N,I);continue}V.length&&
d([V[0]],b,["color"],!1,N,I),d(V.slice(1),b,b==="color-mix"?["opacity"]:["size","space"],!1,N,I)}continue}if(b==="env"){g("unresolved","warning","Environment-de\
pendent CSS value cannot be statically verified.");continue}if(/^(calc|min|max|clamp|round|mod|rem|abs|sign|pow|sqrt|hypot|log|exp|sin|cos|tan|asin|acos|atan|atan2|linear-gradient|radial-gradient|conic-gradient|repeating-linear-gradient|repeating-radial-gradient|color-mix|drop-shadow|blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|translate[xyz3d]*|scale[xyz3d]*|rotate[xyz3d]*|skew[xy]*|matrix(?:3d)?|perspective|inset|circle|ellipse|polygon|rect|fit-content|repeat|minmax|cubic-bezier|steps|linear)$/.
test(b)){let P=!(b==="min"&&R.nodes.some(v=>v.value==="100%"&&y.has(v)))&&/^(calc|min|max|clamp)$/.test(b)&&h.some(v=>["space","size","border","text","radius"].
includes(v)),S=b==="drop-shadow"?["size","space","border","color"]:b==="blur"?["size"]:/^(brightness|contrast|grayscale|invert|opacity|saturate|sepia)$/.test(b)?
["opacity"]:h,q=P?[...new Set([...h,...h.includes("space")?["size","border","text"]:[],"leading"])]:S;d(R.nodes,b,q,ue.test(b)&&(C||/var\(/.test(X.default.stringify(
R.nodes))),N,I)}else g("unresolved","warning",`CSS/Sass function ${R.value}() cannot be statically resolved.`);continue}let A=R.value.toLowerCase();if(R.type===
"string"){R.unclosed&&g("parse-error","error","Unclosed CSS string."),(s==="font-family"||s==="font")&&g("literal-token","error","Concrete font family needs a s\
emantic font token.");continue}if(/\$|#\{|\{\{|\$\{/.test(A)){g("unresolved","warning","Sass or dynamic CSS value cannot be statically resolved.");continue}if(A.
startsWith("--")){m(A,h);continue}L||/^(aspect-ratio|columns|tab-size)$/.test(s)&&/^[+]?(?:\d*\.)?\d+$/.test(A)||s==="animation"&&!u&&(/^[+]?(?:\d*\.)?\d+$/.test(
A)||/^(infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused)$/.test(A))||/^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/.
test(u)&&/^(from|r|g|b|h|s|l|w|a|c|x|y|z|none|srgb|srgb-linear|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz|xyz-d50|xyz-d65)$/.test(A)||h.length===1&&h[0]==="opa\
city"&&/^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/.test(u)&&/^(1|100%)$/.test(A)||U.has(A)||/^(?:[+-]?0(?:\.0+)?)(?:[a-z%]+)?$/.test(A)||y.has(R)||$.full&&
A==="100%"&&!u||$.identity&&/^(?:[+]?1(?:\.0+)?|100%)$/.test(A)&&(!u||/^(scale|brightness|contrast|saturate|opacity)/.test(u))||/^[+*/-]$/.test(A)||s==="flex"&&
/^[+-]?(?:\d*\.)?\d+$/.test(A)||/^grid-/.test(s)&&(/^(?:\d*\.)?\d+fr$/.test(A)||u==="repeat"&&/^\d+$/.test(A)||u==="repeat"&&/^(auto-fit|auto-fill)$/.test(A))||
(/gradient$/.test(u)||/^(rotate|skew)/.test(u)||s==="rotate")&&/^[+-]?(?:\d*\.)?\d+(?:deg|rad|grad|turn)$/.test(A)||h.length===1&&h[0]==="opacity"&&A==="100%"&&
(u==="color-mix"||/^(calc|min|max|clamp)$/.test(u)&&C)||C&&ue.test(u)&&/^(?:[*\/])?[+-]?(?:\d*\.)?\d+(?:[*\/+-])?$/.test(A)||u==="color-mix"&&/^(in|srgb|srgb-linear|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch|shorter|longer|increasing|decreasing|hue)$/.
test(A)||/gradient$/.test(u)&&/^(to|in|left|right|top|bottom|circle|ellipse|closest-side|closest-corner|farthest-side|farthest-corner|at|center|srgb|srgb-linear|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch|shorter|longer|increasing|decreasing|hue)$/.
test(A)||K&&!/^(?:[+-]?(?:\d*\.)?\d+(?:[a-z%]+)?|#[\da-f]+)$/.test(A)&&(s==="transition"&&/^(?:all|opacity|color|background(?:-color)?|border(?:-color)?|transform|width|height|[a-z]+(?:-[a-z]+)+)$/.
test(A)&&!/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end)$/.test(A)||s==="animation"&&!/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end|infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused)$/.
test(A))||g("literal-token","error",`Concrete value ${R.value} in ${s} needs a semantic token or a justified exception.`)}};d(l.nodes);for(let o of w.values()){
let u=J(r,o.rule,o.severity,o.message,o.rule==="unresolved"?"Review this unresolved value; use an explicit semantic token where possible.":"Use a semantic token\
 of the matching category, or record a narrow reasoned exception.",p+(o.alias?" :: "+o.alias:""));if(o.root&&o.severity==="error"&&(u.document_root=o.root),o.severity!==
"error"){f.emit(u);continue}let h=o.alias?o.message.slice(0,-(o.alias.length+6)):o.message;f.emit((0,Z.withBaselineSubject)(u,"CSS declaration",s,se(e),se(h),se(
o.alias??"")))}}var Re=()=>({anchors:[],terminal:[],required:[],wildcard:!0,excluded:[],selector:"",conditions:[],simple:!1,controlled:!1,subjectKnown:!1});function ie(t){
if(!t)return[Re()];try{let e=[];(0,ge.default)(r=>{for(let f of r.nodes){let i=[],s=[],c=[],j=[],L=[],$=!1,p=!1,w=[],x=[],W=!1,k=t.parent?.type!=="rule",g=t.parent?.
type!=="rule",l,U,K=()=>{c=s,L=j,p=$,x=w,i.push(...s),s.length!==1&&(k=!1),U=l,s=[],j=[],$=!1,w=[],l=void 0};for(let m of f.nodes)if(m.type==="combinator")K(),g=
!1,/^\s*$|^\s*>\s*$/.test(m.value)||(k=!1);else if(m.type==="class"||m.type==="id"||m.type==="tag"){let y=`${m.type}:${m.value}`;s.push(y),j.push(y),m.type==="t\
ag"&&m.namespace&&(k=!1,g=!1)}else if(m.type==="pseudo")if((m.value.startsWith("::")||/^:(before|after|first-line|first-letter)$/i.test(m.value))&&(l=m.value.toLowerCase().
replace(/^:(?!:)/,"::")),m.value===":host"){if(s.push(":host"),j.push(":host"),m.nodes?.length&&(W=!0,g=!1),m.nodes?.length===1&&m.nodes[0].nodes.every(y=>["cla\
ss","id","tag","attribute","comment"].includes(y.type))){for(let y of m.nodes[0].nodes)if(y.type==="class"||y.type==="id"||y.type==="tag"){let n=`${y.type}:${y.
value}`;s.push(n),j.push(n)}}m.nodes?.some(y=>y.nodes.some(n=>n.type!=="attribute"))&&(k=!1)}else{if(W=!0,m.value===":not"){(m.nodes?.length!==1||m.nodes[0].nodes.
length!==1||!["class","id","tag"].includes(m.nodes[0].nodes[0].type))&&(g=!1);for(let y of m.nodes??[])if(y.nodes.length===1){let n=y.nodes[0];(n.type==="class"||
n.type==="id"||n.type==="tag")&&w.push(`${n.type}:${n.value}`),n.type==="tag"&&n.namespace&&(g=!1)}}else if(m.nodes?.length){g=!1,m.walk(y=>{(y.type==="class"||
y.type==="id"||y.type==="tag")&&s.push(`${y.type}:${y.value}`)});for(let y of m.nodes)y.nodes.some(n=>n.type==="class"||n.type==="id"||n.type==="tag")||($=!0)}m.
nodes?.length&&(m.value!==":not"||m.nodes.some(y=>y.nodes.some(n=>n.type!=="attribute")))&&(k=!1)}else m.type==="attribute"?(W=!0,g=!1):m.type!=="comment"&&(k=!1,
g=!1);K(),e.push({anchors:i,terminal:c,required:L,wildcard:p,excluded:x,selector:f.toString(),conditions:[],simple:i.length===1&&!W,controlled:k,subjectKnown:g,
pseudoElement:U})}}).processSync(t.selector);for(let r=t.parent;r;r=r.parent)if(r.type==="atrule"){let f=r;for(let i of e)/^(media|container|supports|layer)$/.test(
f.name)||(i.controlled=!1),f.name!=="layer"&&i.conditions.push(`${f.name}:${f.params}`)}return e}catch{return[Re()]}}function Le(t,e,r,f,i="all"){let s=new Map,
c=n=>{let d=s.get(n);return d||(d=ie(Y.default.rule({selector:n})),s.set(n,d)),d},j=new Map,L=(n,d)=>n.walkDecls(o=>{if(!o.prop.startsWith("--"))return;for(let C=o.
parent;C;C=C.parent)if(C.type==="atrule"&&/^(mixin|function)$/.test(C.name))return;let u=ie(o.parent?.type==="rule"?o.parent:void 0),h=j.get(o.prop)??[];h.push(
{value:o.value,scopes:u,candidateOnly:d}),j.set(o.prop,h)});L(t,!1);for(let n of e.siblingStyles??[])try{L(n.scss?le.default.parse(n.css):Y.default.parse(n.css),
!0)}catch{}let $=new Set(e.registeredCustomProperties);t.walkAtRules("property",n=>{$.add(n.params.trim())});let p=n=>({subjectSelectors:n.selectors,partialSubject:!0,
subjectClassesUnknown:n.subjectClassesUnknown,subjectIdUnknown:n.subjectIdUnknown,subjectOptionalSelectors:n.subjectOptionalSelectors}),w=(n,d)=>!!n.subjectClassesUnknown&&
d.startsWith("class:")||!!n.subjectIdUnknown&&d.startsWith("id:")||!!n.subjectOptionalSelectors?.some(o=>c(o).some(u=>u.terminal.includes(d))),x=(n,d)=>{let o=n.
subjectSelectors;if(!o)return!0;if(!d.subjectKnown&&!n.partialSubject)return!1;let u=new Set(o.flatMap(C=>c(C).flatMap(N=>N.terminal))),h=C=>w(n,C);return d.required.
every(C=>h(C)||u.has(C))&&!d.excluded.some(C=>!h(C)&&u.has(C))},W=(n,d)=>{let o=n.selector;return!x(n,d)||!d.controlled?!1:o===":host"?!!e.componentStyles&&d.anchors.
length===1&&d.terminal[0]===":host":o===d.selector&&d.simple},k=(n,d)=>{let o=n.selector;if(!x(n,d))return!1;if(o===":host")return e.componentStyles?!0:n.origin?.
host?x(p(n.origin),d)||!!e.nativeSubjects?.some(h=>!h.hostDetached&&h.applicationId===n.applicationId&&x(p(h),d)):!1;if((n.partialSubject||n.subjectClassesUnknown||
n.subjectIdUnknown||n.subjectOptionalSelectors?.length)&&(d.anchors.some(C=>w(n,C))||!d.required.length))return!0;let u=c(o);return u.length===1&&u[0].simple&&u[0].
controlled&&u[0].terminal.some(h=>d.anchors.includes(h)||d.wildcard&&!d.required.length)},g=new WeakMap,l=1,U=n=>{if(!n)return 0;let d=g.get(n);return d||(d=l++,
g.set(n,d)),d},K=new Map,m=new Map,y=(n,d,o,u,h="all")=>{let C=`${U(u)}:${U(d)}:${U(o)}:${h}:${JSON.stringify(n)}`,N=K.get(C);if(N)return N;let I=b=>{let E=(e.scopedCustomProperties??
[]).filter(a=>(h!=="own"||!a.incomingHost)&&(!u||!a.applicationId||a.applicationId===u)),P=d&&e.nativeSubjects?.find(a=>a.subjectId===d&&(!u||a.applicationId===
u)),S=e.hostSubjects?.find(a=>a.applicationId===u),q=o&&u&&S?S:o,v=q?p(q):d&&(E.find(a=>a.subjectId===d&&!a.inherited&&a.partialSubject)??E.find(a=>a.subjectId===
d&&!a.inherited)??(P?p(P):void 0));m.has(u)||m.set(u,{selectors:[":host"],host:!0,applicationId:u});let z=S??o??m.get(u),V=j.get(b)??[],F=[],ee=new Map,me=e.customPropertyWrites!==
void 0&&e.customPropertyWrites!=="unknown",_=!r&&n.every(a=>a.controlled)&&me&&!$.has(b),ce=q?n.some(a=>x(p(q),a)):P?n.some(a=>x(p(P),a)):!!S&&n.some(a=>x(p(S),
a)||e.nativeSubjects?.some(H=>!H.hostDetached&&H.applicationId===u&&x(p(H),a)));if((P?.untrackedSupply||S?.untrackedSupply&&!P?.hostDetached&&ce)&&(_=!1),h!=="o\
wn"&&S?.supply&&!P?.hostDetached&&ce&&!($.has(b)&&(d||n.every(a=>!!a.pseudoElement)))){let a=S.supply(b);F.push(...a.candidates),a.candidates.length&&(_=!1)}if(h===
"all"&&P?.sameHost&&ce&&!($.has(b)&&n.every(a=>!!a.pseudoElement))){let a=P.sameHost(b);F.push(...a.candidates),a.candidates.length&&(_=!1)}if(h==="all"&&P&&!P.
hostDetached&&!$.has(b)){let a=e.hostInheritance?.get(P)?.(b);a?.candidates.length&&(F.push(...a.candidates),_=!1)}if(!$.has(b))for(let a of P?.nativeAncestors??
[]){a.untrackedSupply&&(_=!1);let H=a.sameHost?.(b);H?.candidates.length&&(F.push(...H.candidates),_=!1);for(let O of V)for(let B of O.scopes)!B.subjectKnown||B.
pseudoElement||B.terminal.includes(":host")||!x(p(a),B)||(F.push({value:O.value,resolve:y([B],a.subjectId,void 0,a.applicationId)}),_=!1);for(let O of E)if(O.name===
b&&O.subjectId===a.subjectId&&!O.inherited){for(let B of O.values)F.push({value:B,resolve:y(a.selectors.flatMap(c),a.subjectId,void 0,a.applicationId),fragments:!!O.
fragments&&!O.wholeValues?.includes(B)});_=!1}}let he=new Set;for(let a of n){let H=E.filter(M=>M.name===b&&(o?M.selector===":host":!d||M.subjectId===d||M.selector===
":host"&&!P?.hostDetached)),O=H.filter(M=>W(M,a)),B=O.length>0&&O.every(M=>M.complete&&M.values.length>0&&M.values.every(G=>!!G.trim()&&!fe.has(G.trim().toLowerCase())));
for(let M of H){let G=!!o||!d&&(a.terminal.includes(":host")||!e.componentStyles&&!!M.origin?.host&&x(p(M.origin),a));!((M.inherited||a.pseudoElement||M.selector===
":host"&&!G)&&$.has(b))&&k(M,a)&&he.add(M)}(O.length&&!B||me&&e.customPropertyWrites!=="unknown"&&e.customPropertyWrites?.has(b)&&!B)&&(_=!1);let be=B;for(let M of V){
let G=!1;for(let D of M.scopes){if(!e.componentStyles&&D.terminal.includes(":host"))continue;let te=!!e.componentStyles&&D.terminal.includes(":host")&&!a.terminal.
includes(":host");if(te&&P?.hostDetached||e.componentStyles&&o&&!D.terminal.includes(":host")||M.candidateOnly&&e.componentStyles&&!v&&!a.terminal.includes(":ho\
st")&&!te||D.pseudoElement&&D.pseudoElement!==a.pseudoElement||!D.pseudoElement&&a.pseudoElement&&$.has(b)||te&&$.has(b))continue;D.controlled||(_=!1);let qe=a.
simple&&D.excluded.some(Q=>a.terminal.includes(Q)),ye=D.required.length?D.required:D.terminal;if(te&&S?x(p(S),D):v?te||x({...v,partialSubject:!0},D):!qe&&(!D.required.
length&&D.wildcard||!ye.length||ye.some(Q=>Q===":host"?e.componentStyles:a.anchors.includes(Q)))){G=!0;let Q=ee.get(M)??new Set;Q.add(D),ee.set(M,Q);let Ee=D.conditions.
every(de=>a.conditions.includes(de)),Ne=!!v&&[...D.required,...D.excluded].some(de=>w(v,de)),Me=!v||!te&&!Ne&&x({...v,partialSubject:!1,subjectClassesUnknown:!1,
subjectIdUnknown:!1,subjectOptionalSelectors:[]},D);!M.candidateOnly&&D.controlled&&Ee&&Me&&(D.simple||D.selector===a.selector)&&(be=!0)}}G&&fe.has(M.value.trim().
toLowerCase())&&(_=!1)}be||(_=!1)}for(let[a,H]of ee)if(d)for(let O of H)F.push({value:a.value,resolve:y([O],O.terminal.includes(":host")?void 0:d,O.terminal.includes(
":host")?z:o,u)});else F.push({value:a.value,resolve:y([...H],void 0,o,u)});for(let a of he)for(let H of a.values){let O=a.origin?a.origin.selectors.flatMap(c):
n;F.push({value:H,resolve:y(O,a.origin?a.origin.subjectId:a.subjectId??d,a.origin?a.origin.host?a.origin:void 0:o,a.origin?.applicationId??a.applicationId??u),fragments:!!a.
fragments&&!a.wholeValues?.includes(H)})}if(!($.has(b)&&n.every(a=>a.pseudoElement)))for(let a of e.customPropertyValues?.get(b)??[])F.push({value:a,resolve:y(n,
d,o,u)});return{complete:_,candidates:F}},R=new Set,A=b=>{if(R.has(b))return{complete:!1,candidates:[]};R.add(b);try{return I(b)}finally{R.delete(b)}};return K.
set(C,A),A};return n=>{if(f)return y(n,f.subjectId,f.host?f:void 0,f.applicationId,i);if(!e.hostSubjects?.length)return y(n);let d=e.hostSubjects.flatMap(o=>n.flatMap(
u=>{if(e.componentStyles&&u.terminal.includes(":host"))return[y([u],void 0,o,o.applicationId)];let C=(e.nativeSubjects?.filter(N=>N.applicationId===o.applicationId&&
x(p(N),u))??[]).map(N=>y([u],N.subjectId,void 0,o.applicationId));return e.componentStyles&&C.length||!e.componentStyles&&e.hostConsumers&&!e.hostConsumers.has(
o)?C:!e.componentStyles&&C.length?[y([u],void 0,void 0,o.applicationId),...C]:[y([u],void 0,void 0,o.applicationId)]}));return o=>{let u=d.map(h=>h(o));return{complete:u.
length>0&&u.every(h=>h.complete),candidates:u.flatMap(h=>h.candidates)}}}}function Be(t,e,r="all"){let f=e.selectors.flatMap(i=>ie(Y.default.rule({selector:i})));
return Le(Y.default.root(),t,!1,e,r)(f)}function se(t){return(0,X.default)(t).walk(e=>{if(e.type==="function"&&e.value.toLowerCase()==="selector")return!1;if(e.
type==="function"&&e.value.toLowerCase()==="style"){e.before="",e.after="";let r=e.nodes.find(f=>f.type==="div"&&f.value===":");return r?.type==="div"&&(r.before=
"",r.after=""),!1}e.type==="space"&&(e.value=" "),(e.type==="function"||e.type==="div")&&(e.before="",e.after="")}).toString().trim()}function We(t){let e=[];for(let r=t.
parent;r;r=r.parent)if(r.type==="rule"&&e.push(JSON.stringify(["selector",r.selector])),r.type==="atrule"){let f=r,i=/^(media|container)$/i.test(f.name)?se(f.params):
f.params;e.push(JSON.stringify(["at-rule",f.name,i]))}return["Stylesheet",...e.reverse()]}function Te(t){if(t.parent?.type!=="rule"||!/^(?:1px|-1px|inset\(50%\))$/.
test(t.value))return!1;let e=new Map;for(let s of t.parent.nodes){if(s.type==="comment")continue;if(s.type!=="decl")return!1;let c=s.prop.toLowerCase();if(e.has(
c)||/^(?:all|overflow-.+|white-space-.+|text-wrap.*)$/.test(c))return!1;e.set(c,s.value)}let r=(s,c)=>e.get(s)===c,f=r("width","1px")&&r("height","1px"),i=r("in\
line-size","1px")&&r("block-size","1px");return!(f||i)||!r("position","absolute")||!r("overflow","hidden")||!r("clip-path","inset(50%)")||!r("white-space","nowr\
ap")?!1:f&&/^(width|height)$/.test(t.prop)||i&&/^(inline-size|block-size)$/.test(t.prop)||t.prop==="clip-path"||t.prop==="margin"&&t.value==="-1px"}function Je(t,e,r,f=!1){
try{let i=f?le.default.parse(t):Y.default.parse(t),s=Le(i,r,f);i.walkAtRules(c=>{if(/^(media|container)$/.test(c.name)){let j=`@${c.name} ${c.params}`,L={...e,offset:e.
offset+(c.source?.start?.offset??0)};if(/\$|#\{/.test(c.params))r.emit(J(L,"unresolved","warning","Dynamic query threshold cannot be resolved without Sass expan\
sion.","Review compiled queries separately.",j));else if(/[+-]?(?:\d*\.)?\d+(?:px|em|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc)\b/i.test(c.params)){let $=J(L,"literal-\
token","error","Fixed query dimensions need an explicit geometry exception.","Record a narrow exception explaining the responsive threshold.",j),p=(0,Z.withBaselineSubject)(
$,"CSS at-rule",c.name,se(c.params));r.emit((0,Z.withBaselineContext)(p,...We(c)))}}if(/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.
test(c.name)&&(f||/\$|#\{/.test(c.params))){let j=c.source?.start?.offset??0;r.emit(J({...e,offset:e.offset+j},"unresolved","warning",`Sass @${c.name} requires \
expansion; its resulting declarations are unverified.`,"Review compiled styles separately or replace with statically inspectable declarations.",c.toString()))}}),
i.walkDecls(c=>{if(f&&c.prop.startsWith("$")){r.emit(J({...e,offset:e.offset+(c.source?.start?.offset??0)},"unresolved","warning","Sass variable requires expans\
ion before its use can be verified.","Review compiled styles separately.",c.toString()));return}let j=c.source?.start?.offset??0;c.prop.startsWith("--")&&r.recordProperty?.(
c.prop,e.file);let L=c.parent?.type==="rule"?c.parent.selector:void 0;if(Te(c)){r.checked();return}let $=L?`${L}{${c.toString()}}`:c.toString(),p=`${c.prop}:${c.
value} :: `,w={...r,emit:x=>{let W={...x,source:$+(x.source.startsWith(p)?" :: "+x.source.slice(p.length):"")};r.emit(x.severity==="error"?(0,Z.withBaselineContext)(
W,...We(c)):W)}};re(c.prop,c.value,{...e,offset:e.offset+j},w,s(ie(c.parent?.type==="rule"?c.parent:void 0)))})}catch(i){let s=i,j=t.split(`
`).slice(0,Math.max(0,(s.line??1)-1)).reduce((L,$)=>L+$.length+1,0)+(s.column??1)-1;r.emit(J({...e,offset:e.offset+j},"parse-error","error",s.reason??s.message??
"Cannot parse CSS.","Repair CSS syntax before rerunning the check.",t))}}function Ge(t){let e=0,r=0;for(let f=0;f<t.length;f++)t[f]==="["||t[f]==="("?e++:t[f]===
"]"||t[f]===")"?e--:t[f]===":"&&e===0&&(r=f+1);return t.slice(r).replace(/^!/,"").replace(/!$/,"")}var ae={"sr-only":["width","1px"],border:["border-width","1px"],
ring:["border-width","1px"],outline:["border-width","1px"],rounded:["border-radius","default"],shadow:["box-shadow","default"],blur:["filter","default"],"backdr\
op-blur":["filter","default"]};for(let t of["grayscale","invert","sepia","backdrop-grayscale","backdrop-invert","backdrop-sepia"])ae[t]=[t.startsWith("backdrop-")?
"backdrop-filter":"filter",`${t.replace(/^backdrop-/,"")}(1)`];function Ae(){let t={p:"padding",px:"padding-inline",py:"padding-block",pt:"padding-top",pr:"padd\
ing-right",pb:"padding-bottom",pl:"padding-left",ps:"padding-inline-start",pe:"padding-inline-end",m:"margin",mx:"margin-inline",my:"margin-block",mt:"margin-to\
p",mr:"margin-right",mb:"margin-bottom",ml:"margin-left",ms:"margin-inline-start",me:"margin-inline-end",gap:"gap","gap-x":"column-gap","gap-y":"row-gap","space\
-x":"margin-inline","space-y":"margin-block",w:"width",h:"height",size:"width","min-w":"min-width","min-h":"min-height","max-w":"max-width","max-h":"max-height",
basis:"flex-basis",inset:"inset","inset-x":"inset-inline","inset-y":"inset-block",top:"top",right:"right",bottom:"bottom",left:"left",start:"inset-inline-start",
end:"inset-inline-end",leading:"line-height",tracking:"letter-spacing",opacity:"opacity",duration:"transition-duration",delay:"transition-delay",ease:"transitio\
n-timing-function",animate:"animation",transition:"transition",fill:"fill",stroke:"stroke",accent:"accent-color",caret:"caret-color",decoration:"text-decoration\
-color","underline-offset":"text-underline-offset","translate-x":"translate","translate-y":"translate",scale:"scale",rotate:"rotate",blur:"filter","backdrop-blu\
r":"backdrop-filter",brightness:"filter",contrast:"filter",saturate:"filter"};Object.assign(t,{"grid-cols":"grid-template-columns","grid-rows":"grid-template-ro\
ws","auto-cols":"grid-auto-columns","auto-rows":"grid-auto-rows","bg-size":"background-size","bg-position":"background-position"});for(let[r,f]of Object.entries(
{"scroll-p":"scroll-padding","scroll-px":"scroll-padding-inline","scroll-py":"scroll-padding-block","scroll-pt":"scroll-padding-top","scroll-pr":"scroll-padding\
-right","scroll-pb":"scroll-padding-bottom","scroll-pl":"scroll-padding-left","scroll-m":"scroll-margin","scroll-mx":"scroll-margin-inline","scroll-my":"scroll-\
margin-block","scroll-mt":"scroll-margin-top","scroll-mr":"scroll-margin-right","scroll-mb":"scroll-margin-bottom","scroll-ml":"scroll-margin-left","border-spac\
ing":"border-spacing","border-spacing-x":"border-spacing-x","border-spacing-y":"border-spacing-y"}))t[r]=f;let e=[...Object.keys(t),"from","via","to","bg","text",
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
dow":"box-shadow","inset-ring":"outline-width"});for(let[r,f]of Object.entries({s:"inline-start",e:"inline-end",bs:"block-start",be:"block-end"}))t[`scroll-p${r}`]=
`scroll-padding-${f}`,t[`scroll-m${r}`]=`scroll-margin-${f}`;for(let r of["brightness","contrast","grayscale","hue-rotate","invert","opacity","saturate","sepia",
"blur"])r!=="opacity"&&(t[r]="filter"),t[`backdrop-${r}`]="backdrop-filter";for(let r of["x","y","t","r","b","l"])for(let f of["from","to"])t[`mask-${r}-${f}`]=
"mask-position";return t["mask-radial-at"]="mask-position",e.push(...Object.keys(t),"border-bs","border-be","divide-bs","divide-be"),{mapping:t,prefixes:e}}function Qe(){
return[...Object.keys(ae),...Ae().prefixes]}function Xe(t){if(t==="sr-only")return ae[t];let e=/^\[([\w-]+):(.+)\]$/.exec(t);if(e)return[e[1],e[2].replace(/_/g,
" ")];let r=/^-?(bg|mask)-(linear|radial|conic)(?:-(.+))?$/.exec(t);if(r){let[,U,K,m]=r;if(U==="mask"&&/^(from|to)(?:-|$)/.test(m??"")){let d=m.replace(/^(from|to)-/,
""),o=/^[[(]([a-z-]+):/.exec(d)?.[1],u=d.startsWith("(")?`var(${d.slice(1,-1).replace(/^[a-z-]+:/,"")})`:d.startsWith("[")?d.slice(1,-1).replace(/^[a-z-]+:/,"").
replace(/_/g," "):d;return[o==="color"?"color":"mask-position",u]}if(U==="mask"&&K==="radial"&&m){if(["circle","ellipse"].includes(m))return;let d=m.startsWith(
"at-"),o=d?m.slice(3):m,u=o.startsWith("(")?`var(${o.slice(1,-1).replace(/^[a-z-]+:/,"")})`:o.startsWith("[")?o.slice(1,-1).replace(/^[a-z-]+:/,"").replace(/_/g,
" "):o;return[d?"mask-position":"mask-size",u]}let y=U==="mask"?"mask-image":"background-image",n=`${K}-gradient`;return m?.startsWith("[")&&m.endsWith("]")?[y,
`${n}(${m.slice(1,-1).replace(/_/g," ")})`]:m?.startsWith("(")&&m.endsWith(")")?[y,`${n}(var(${m.slice(1,-1)}))`]:K==="linear"&&/^to-(t|tr|r|br|b|bl|l|tl)$/.test(
m??"")?[y,`linear-gradient(to ${{t:"top",tr:"top right",r:"right",br:"bottom right",b:"bottom",bl:"bottom left",l:"left",tl:"top left"}[m.slice(3)]})`]:/^\d+(?:\.\d+)?$/.
test(m??"")?[y,`${n}(${t.startsWith("-")?"-":""}${m}deg)`]:m?[y,`${n}(${m})`]:[y,`${n}(transparent)`]}let f=/^-?([a-z][a-z-]*?)-(.+)$/.exec(t);if(!f)return ae[t];
let[,i,s]=f,{mapping:c,prefixes:j}=Ae(),L=t.replace(/^-/,""),$=j.sort((U,K)=>K.length-U.length).find(U=>L.startsWith(`${U}-`));$&&(i=$,s=L.slice($.length+1));let p=/^[[(]([a-z-]+):/.
exec(s)?.[1],w=s.startsWith("[")&&s.endsWith("]")?s.slice(1,-1).replace(/_/g," ").replace(/^[a-z-]+:/,""):void 0,x=w!==void 0&&!w.startsWith("var(")&&/\b(?:calc|min|max|clamp|mod|rem|sin|cos|tan|asin|acos|atan|atan2|pow|sqrt|hypot|log|exp|round)\(/.
test(w),W=x||w!==void 0&&/^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:cm|mm|Q|in|pc|pt|px|em|ex|ch|rem|lh|rlh|vw|vh|vmin|vmax|vb|vi|svw|svh|lvw|lvh|dvw|dvh|cqw|cqh|cqi|cqb|cqmin|cqmax)$/.
test(w),k=w!==void 0&&/^[+-]?(?:\d*\.)?\d+%$/.test(w),g=c[i];if(i==="decoration"&&(g=p?["length","number"].includes(p)?"text-decoration-thickness":"text-decorat\
ion-color":W||/^(?:\d|\[\d|auto$|from-font$)/.test(s)?"text-decoration-thickness":"text-decoration-color"),i==="stroke"&&(g=p?["length","number","percentage"].includes(
p)?"stroke-width":"stroke":W||k||/^\d|^\[\d/.test(s)?"stroke-width":"stroke"),/^mask-[xytblr]-(from|to)$/.test(i)&&p==="color"&&(g="color"),/^(from|via|to)$/.test(
i)&&(g=p?["length","percentage"].includes(p)?"background-position":"background-color":W||k?"background-position":"background-color"),i==="bg"){if(/^(auto|cover|contain)$/.
test(s))return["background-size",s];if(/^(fixed|local|scroll|clip-|origin-|repeat|no-repeat|gradient-to-|center|top|bottom|left|right|none)/.test(s))return;g=p?
{image:"background-image",length:"background-size",size:"background-size","bg-size":"background-size",percentage:"background-position",position:"background-posi\
tion"}[p]??"background-color":/^\[(?:repeating-)?(?:linear|radial|conic)-gradient\(|^\[url\(/.test(s)?"background-image":W||k?"background-position":"background-\
color"}if(i==="text"){if(/^(left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)$/.test(s))return;g=p?["length","percentage","absolute-\
size","relative-size"].includes(p)?"font-size":"color":/^(?:size-|xs(?:\/|$)|sm(?:\/|$)|base(?:\/|$)|lg(?:\/|$)|[2-9]?xl(?:\/|$))/.test(s)||W||k||w!==void 0&&/^(xx?-small|small|medium|large|xx?-large|xxx-large|larger|smaller)$/.
test(w)?"font-size":"color"}if(i==="font"&&(g=p?["family-name","generic-name"].includes(p)?"font-family":"font-weight":/^(family-|sans$|serif$|mono$)/.test(s)||
w!==void 0&&!w.startsWith("var(")&&!x&&!/^[\d.]/.test(w)?"font-family":"font-weight"),/^rounded(?:-(?:s|e|t|r|b|l|ss|se|es|ee|tl|tr|bl|br))?$/.test(i)&&(g="bord\
er-radius"),/^divide-(x|y)$/.test(i)&&s==="reverse"||i==="ring"&&s==="inset")return;if(/^(?:border|divide)(?:-(?:x|y|t|r|b|l|s|e|bs|be))?$/.test(i)){if(pe.includes(
s))return;g=p?p==="length"?"border-width":"border-color":W||/^(?:\d+|\[\d.*\])$/.test(s)?"border-width":"border-color"}if(/^(ring|ring-offset|outline|outline-offset)$/.
test(i)){if(pe.includes(s))return;g=i==="outline-offset"?"outline-width":p?p==="length"?"outline-width":"outline-color":W||/^(?:\d+|\[\d.*\])$/.test(s)?"outline\
-width":"outline-color"}if(["shadow","text-shadow","inset-shadow","drop-shadow"].includes(i)&&p==="color"&&(g="color"),i==="inset-ring"&&p==="color"&&(g="outlin\
e-color"),!g)return;let l=s;if(l.startsWith("[")&&l.endsWith("]")?l=l.slice(1,-1).replace(/_/g," ").replace(/^(color|length|number|percentage|family-name|generic-name|absolute-size|relative-size|image|url|size|bg-size|position):/,
""):l.startsWith("(")&&l.endsWith(")")?l=`var(${l.slice(1,-1).replace(/^(color|length|number|percentage|family-name|generic-name|absolute-size|relative-size|image|url|size|bg-size|position):/,
"")})`:/^color-/.test(l)?l=`var(--ui-color-${l.slice(6)})`:/^size-/.test(l)?l=`var(--ui-${g==="font-size"?"text":"size"}-${l.slice(5)})`:i==="font"&&l.startsWith(
"family-")?l=`var(--ui-font-${l.slice(7)})`:i==="font"&&l.startsWith("weight-")?l=`var(--ui-weight-${l.slice(7)})`:/^(p(?:[xytrblse]|bs|be)?|m(?:[xytrblse]|bs|be)?|gap(?:-[xy])?|space-[xy]|scroll-[pm](?:[xytrblse]|bs|be)?|border-spacing(?:-[xy])?)$/.
test(i)&&!/^\d|auto$/.test(l)?l=`var(--ui-space-${l})`:i==="leading"&&!/^\d|none$|tight$|snug$|normal$|relaxed$|loose$/.test(l)?l=`var(--ui-leading-${l})`:i.startsWith(
"rounded")&&!/^(none|sm|md|lg|xl|[2-4]xl|full)$/.test(l)&&(l=`var(--ui-radius-${l})`),/^grid-(cols|rows)$/.test(i)&&/^\d+$/.test(l)&&(l=`repeat(${l},minmax(0,1f\
r))`),/^auto-(cols|rows)$/.test(i)&&l==="fr"&&(l="minmax(0,1fr)"),/^auto-(cols|rows)$/.test(i)&&l==="min"&&(l="min-content"),/^auto-(cols|rows)$/.test(i)&&l==="\
max"&&(l="max-content"),i==="aspect"&&l==="square"&&(l="1/1"),i==="aspect"&&l==="video"&&(l="16/9"),l==="full"&&/^(width|height|.*-width|.*-height)$/.test(g)&&(l=
"100%"),l==="min"&&/width|height/.test(g)&&(l="min-content"),l==="max"&&/width|height/.test(g)&&(l="max-content"),l==="fit"&&/width|height/.test(g)&&(l="fit-con\
tent"),l==="none"&&g==="border-radius"&&(l="0"),g==="opacity"&&l==="100"&&(l="1"),/^scale(?:-[xyz])?$/.test(i)&&/^\d+(?:\.\d+)?$/.test(l)&&(l=String(Number(l)/100)),
/^(rotate(?:-[xyz])?|skew(?:-[xy])?|hue-rotate|backdrop-hue-rotate)$/.test(i)&&/^\d+(?:\.\d+)?$/.test(l)&&(l+="deg"),/^skew(?:-[xy])?$/.test(i)&&(l=`${i==="skew\
-x"?"skewX":i==="skew-y"?"skewY":"skew"}(${l})`),i!=="opacity"&&!(i==="drop-shadow"&&p==="color")&&/^(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(i)){let U=i.replace(/^backdrop-/,"");U!=="blur"&&U!=="drop-shadow"&&U!=="hue-rotate"&&/^\d+(?:\.\d+)?$/.test(l)&&(l=String(Number(l)/100)),l=`${U}(${l})`}return t.
startsWith("-")&&(l=`calc(-1 * ${l})`),[g,l]}function Ye(t,e,r,f){for(let i of t.matchAll(/\S+/g)){let s=i[0],c={...e,offset:e.offset+(i.index??0)};if(f?.has(s))
continue;let j=Ge(s),L=new Set,$=k=>{L.has(k.rule)||(L.add(k.rule),r.emit((0,Z.withBaselineSubject)({...k,source:s},"CSS utility",s)))},p=0,w=0;for(let k=0;k<s.
length;k++){let g=s[k];if(g==="["||g==="(")p++;else if(g==="]"||g===")")p--;else if(g===":"&&p===0){let l=s.slice(w,k);for(let U of r.utilities?.variantThresholds(
l)??[])re("width",U,c,{...r,emit:$});w=k+1}}let x;try{x=r.utilities?.(j)}catch(k){$(J(c,"parse-error","error",`Cannot parse utility: ${k instanceof Error?k.message:
String(k)}`,"Repair the utility syntax before rerunning the check.",s));continue}if(x){for(let[k,g]of x)re(k,g,c,{...r,emit:$});continue}let W=Xe(j.replace(/\/(\d+|\[.+\])$/,
""));if(W){re(W[0],W[1],c,{...r,emit:$});let k=/\/(\d+|\[.+\])$/.exec(j);k&&re(W[0]==="font-size"?"line-height":"opacity",W[0]==="font-size"?k[1].replace(/^\[|\]$/g,
""):/^\d+$/.test(k[1])?String(Number(k[1])/100):k[1].replace(/^\[|\]$/g,""),c,{...r,emit:$})}}}function Ze(t,e=!1){let r=new Set;try{(e?le.default.parse(t):Y.default.
parse(t)).walkRules(i=>{let s=i;for(;s;){if(s.type==="rule"){let c=s.selector;if(/\$|#\{/.test(c)||e&&c.includes("&"))return}if(e&&s.type==="atrule"){let c=s;if(/^(mixin|function|if|else|for|each|while)$/.
test(c.name)||/\$|#\{/.test(c.params))return}s=s.parent}try{(0,ge.default)(c=>{c.walkClasses(j=>{r.add(j.value)})}).processSync(i.selector)}catch{}})}catch{}return r}0&&(module.exports={checkCSS,checkClasses,checkStyle,collectLocalClasses,customPropertyResolver,diagnostic,fallbackUtilityRoots});
