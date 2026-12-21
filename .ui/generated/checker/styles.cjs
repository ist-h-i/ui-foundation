"use strict";var Ue=Object.create;var ae=Object.defineProperty;var De=Object.getOwnPropertyDescriptor;var Ie=Object.getOwnPropertyNames;var Oe=Object.getPrototypeOf,Fe=Object.prototype.hasOwnProperty;var ve=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(r){throw e=0,r}},He=(t,e)=>{for(var r in e)ae(t,r,{get:e[r],enumerable:!0})},$e=(t,e,r,c)=>{
if(e&&typeof e=="object"||typeof e=="function")for(let o of Ie(e))!Fe.call(t,o)&&o!==r&&ae(t,o,{get:()=>e[o],enumerable:!(c=De(e,o))||c.enumerable});return t};var le=(t,e,r)=>(r=t!=null?Ue(Oe(t)):{},$e(e||!t||!t.__esModule?ae(r,"default",{value:t,enumerable:!0}):r,t)),Ke=t=>$e(ae({},"__esModule",{value:!0}),t);var xe=ve((ot,ke)=>{ke.exports=require("./vendor/postcss.cjs").postcss});var ze=ve((nt,Se)=>{Se.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var tt={};He(tt,{checkCSS:()=>Ge,checkClasses:()=>Ze,checkStyle:()=>oe,collectLocalClasses:()=>et,customPropertyResolver:()=>Te,diagnostic:()=>Q,fallbackUtilityRoots:()=>Xe});
module.exports=Ke(tt);var ee=le(xe(),1),ue=le(ze(),1),Z=le(require("./vendor/postcss-value-parser.cjs"),1),he=le(require("./vendor/postcss-selector-parser.cjs"),1),
te=require("./application.cjs"),ne=/^(calc|min|max|clamp)$/,pe=new Set(["inherit","initial","unset","revert","revert-layer"]),ge=["none","hidden","solid","dashe\
d","dotted","double","groove","ridge","inset","outset"],G=["transparent","currentcolor"],Le=["min-content","max-content","fit-content"],Ce=["auto","none",...Le,
"stretch","contain"],je={categories:["color"],keywords:G};function _e(t){let e=t.toLowerCase();if(/^(fill|stroke)$/.test(e))return{categories:["color"],keywords:[
...G,"none"]};if(/^(color|text-fill-color|background-color|accent-color|caret-color|fill|stroke|stop-color|flood-color|lighting-color|text-decoration-color|text-emphasis-color|column-rule-color|scrollbar-color)$/.
test(e))return je;if(e==="background"||e==="background-image"||e==="mask-image"||e==="list-style-image")return{categories:["color","size","space"],keywords:[...G,
"none","center","left","right","top","bottom","repeat","no-repeat","repeat-x","repeat-y","space","round","cover","contain","scroll","fixed","local","border-box",
"padding-box","content-box"]};if(e==="font-family")return{categories:["font"]};if(e==="font-size")return{categories:["text"]};if(e==="font-weight")return{categories:[
"weight"]};if(e==="line-height")return{categories:["leading"],keywords:["normal"]};if(e==="font")return{categories:["font","text","leading","weight"],keywords:[
"normal","italic","oblique","small-caps"]};if(e==="text-decoration")return{categories:["color","border"],keywords:[...G,"none","underline","overline","line-thro\
ugh","solid","double","dotted","dashed","wavy","auto","from-font"]};if(e==="text-emphasis")return{categories:["color"],keywords:[...G,"none","filled","open","do\
t","circle","double-circle","triangle","sesame"]};if(/^(letter-spacing|word-spacing|text-indent)$/.test(e))return{categories:["space"],keywords:["normal"]};if(/^(margin|padding|scroll-margin|scroll-padding)(-|$)/.
test(e)||/^(gap|row-gap|column-gap)$/.test(e))return{categories:["space","border"],keywords:["auto","normal"]};if(/^border(?:-(?:top|right|bottom|left|top-left|top-right|bottom-left|bottom-right|start-start|start-end|end-start|end-end))?-radius$/.
test(e)||e==="border-radius")return{categories:["radius"]};if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*(?:-color)$/.test(
e))return je;if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*(?:-width)$/.test(e)||/^(outline-offset|text-decoration-thickness|text-underline-offset|stroke-width)$/.
test(e))return{categories:["border"],keywords:["auto","from-font"]};if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*$/.test(
e))return{categories:["border","color"],keywords:[...ge,...G]};if(/^border-spacing(?:-[xy])?$/.test(e))return{categories:["space","border"]};if(/^border-image(?:-source)?$/.
test(e))return{categories:["color","border","size","space"],keywords:[...G,"none","fill","stretch","repeat","round","space","auto"]};if(/^border-image-(?:slice|width|outset)$/.
test(e))return{categories:["border","size","space"],keywords:["auto","fill"]};if(/^(?:min-|max-)?(?:width|height|inline-size|block-size)$/.test(e)||e==="flex-ba\
sis")return{categories:["size","space","border"],keywords:Ce,full:!0};if(/^(?:top|right|bottom|left|inset(?:-(?:block|inline)(?:-(?:start|end))?)?)$/.test(e))return{
categories:["size","space","border"],keywords:["auto"]};if(/^((?:background|mask)-(?:size|position|position-x|position-y)|object-position|transform-origin|perspective-origin)$/.
test(e))return{categories:["size","space"],keywords:["auto","cover","contain","center","left","right","top","bottom"]};if(/^(grid-template-(?:columns|rows)|grid-auto-(?:columns|rows))$/.
test(e))return{categories:["size","space"],keywords:[...Ce,"subgrid","masonry"]};if(e==="flex")return{categories:["size","space","border"],keywords:["auto","non\
e","content",...Le]};if(/^(stroke-dasharray|stroke-dashoffset)$/.test(e))return{categories:["border","size"],keywords:["none"]};if(e==="columns"||e==="column-wi\
dth"||e==="tab-size"||e==="vertical-align")return{categories:["size","space"],keywords:["auto","baseline","sub","super","text-top","text-bottom","middle","top",
"bottom"]};if(e==="zoom")return{categories:["size"],keywords:["normal"],identity:!0};if(e==="aspect-ratio")return{categories:["size"],keywords:["auto"]};if(/^(box-shadow|text-shadow)$/.
test(e))return{categories:["color","size","space","border"],keywords:["none","inset",...G]};if(/^(opacity|fill-opacity|stroke-opacity|stop-opacity)$/.test(e))return{
categories:["opacity"],identity:!0};if(/^(animation|transition)(?:-(?:duration|delay|timing-function))?$/.test(e))return{categories:["motion"],keywords:["none"],
identity:!1};if(e==="transform"||e==="translate"||e==="scale"||e==="rotate"||e==="perspective")return{categories:["size","space"],keywords:["none"],identity:!0};
if(e==="filter"||e==="backdrop-filter")return{categories:["size","color","opacity"],keywords:["none"],identity:!0};if(e==="clip"||e==="clip-path")return{categories:[
"size"],keywords:["auto","none"]}}function Q(t,e,r,c,o,s=""){let a=t.text.slice(0,Math.max(0,t.offset)),W=a.lastIndexOf(`
`);return{file:t.file,line:a.split(`
`).length,column:a.length-W,rule:e,severity:r,message:c,suggestion:o,source:s}}var me=t=>t.filter(e=>e.type!=="space"&&e.type!=="comment");function Re(t){return t.
flatMap(e=>{if(e.type!=="word"&&e.type!=="function"||!e.value.includes("*"))return[e];let r=e.value.split(/(?<!\\)(\*)/),c=e.sourceIndex;return r.flatMap((o,s)=>{
let a=c;return c+=o.length,e.type==="function"&&s===r.length-1?[{...e,value:o,sourceIndex:a}]:o?[{type:"word",value:o,sourceIndex:a,sourceEndIndex:c}]:[]})})}function Be(t,e){
let r=new Set,c=/^(?:min-|max-)?(width|height|inline-size|block-size)$/.exec(t)?.[1],o=/^grid-(?:template|auto)-(?:columns|rows)$/.test(t);if(!c&&!o)return r;let s=c===
"width"||c==="inline-size"?/^100[lsd]?vw$/i:/^100[lsd]?vh$/i;function a(q){if(q.type==="word"&&!o&&s.test(q.value)&&r.add(q),q.type!=="function"||q.unclosed)return;
let k=q.value.toLowerCase(),f=me(q.nodes);if(o&&(k==="repeat"||k==="minmax"))f.forEach(a);else if(k==="min"&&f.some(y=>y.type==="div"&&y.value===","))f.forEach(
(y,C)=>{C&&f[C-1].value!==","||C+1<f.length&&f[C+1].value!==","||(y.type==="word"&&y.value==="100%"&&(o||c==="width"||c==="inline-size")?r.add(y):o||a(y))});else if(!o&&
k==="calc"&&f[0]?.type==="word"&&s.test(f[0].value)&&f.length>1){for(let y=1;y<f.length;)if(f[y++].value!=="-"||(f[y]?.type==="word"&&/^\d+$/.test(f[y].value)&&
f[y+1]?.value==="*"&&(y+=2),f[y]?.type!=="function"||f[y++].value!=="var"))return;r.add(f[0])}}let W=me(e);return o?W.forEach(a):W.length===1&&a(W[0]),r}function oe(t,e,r,c,o){
let s=t.startsWith("--")?t:t.replace(/[A-Z]/g,d=>`-${d.toLowerCase()}`).toLowerCase().replace(/^-(?:webkit|moz|ms|o)-/,""),a=c.policy.semantic[s],W=a?{categories:[
a.category]}:_e(s),q=!W,k=W??(/var\(\s*--ui-/.test(e)?{categories:["color","font","text","leading","weight","space","radius","size","border","motion","opacity"]}:
void 0);if(!k)return;c.checked();let f=`${t}:${e}`,y=new Map,C,A="",z=!1,p=(d,v,R)=>{let B=/^Concrete value (.+?) in /.exec(R)?.[1],H=B&&/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:[a-z]+|%)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(B);z&&(d==="parse-error"||d==="literal-token"&&B&&!H||d==="unknown-token"&&/Semantic token --ui-[\w-]*- is not defined/.test(R))&&(d="unresolved",v="warnin\
g",R="Incomplete dynamic alias fragment: "+R);let x=v==="error"&&A?`${R} Via ${A}.`:R,L=v==="error"&&(A||c.separateLiteralValues&&d==="literal-token")?`${d}:${x}`:
d;y.has(L)||y.set(L,{rule:d,severity:v,message:x,root:C,alias:v==="error"&&A?A:void 0})},l=(0,Z.default)(e),D=new Set([...k.keywords??[],...pe]),T=s==="transiti\
on"||s==="animation",g=(d,v=k.categories)=>{if(d.startsWith("--ui-p-"))p("primitive-reference","error",`Primitive ${d} must be accessed through a semantic token\
.`);else if(d.startsWith("--ui-")){let R=c.policy.semantic[d];R?v.includes(R.category)?s.endsWith("-duration")||s.endsWith("-delay")?R.type!=="duration"&&p("tok\
en-category","error",`${d} is not a duration token.`):s.endsWith("-timing-function")&&R.type!=="easing"&&p("token-category","error",`${d} is not an easing token\
.`):p("token-category","error",`${d} (${R.category}) does not match ${s} (${v.join(", ")}).`):/^--ui-(color|font|text|leading|weight|space|radius|size|border|motion|opacity)-/.
test(d)?p("unknown-token","error",`Semantic token ${d} is not defined in the policy.`):p("unresolved","warning",`Local UI custom property ${d} cannot be resolve\
d to a semantic token.`)}else p("unresolved","warning",`Custom property ${d} cannot be resolved to a semantic token.`)},b=Be(s,l.nodes),n=[...b].some(d=>d.value===
"100%"),u=d=>d.some(v=>(v.type==="word"||v.type==="div")&&/^[-+*/]$/.test(v.value)),h=d=>[...new Set([...d,...d.includes("space")?["size","border","text"]:[],"l\
eading"])],w=512,j=(d,v="",R=k.categories,B=!1,H=o,x=[])=>{for(let L of d){if(L.type==="space"||L.type==="comment"||L.type==="div")continue;if(L.type==="functio\
n"){let $=L.value.toLowerCase();if(L.unclosed&&p("parse-error","error","Unclosed CSS value function."),!$&&ne.test(v)){let M=me(Re(L.nodes)),I=!0,N=!1,V=m=>{I===
m&&(N=!0),I=m};for(let m of M)if(m.type==="div")m.value!=="/"&&(N=!0),V(!0);else if(m.type==="word"&&/^[+*\/-]$/.test(m.value))V(!0);else if(m.type==="word"){let E=m.
value.match(/^([*\/])?([+-]?(?:\d*\.)?\d+(?:[a-z%]+)?)([*\/+-])?$/i);E?.[1]&&V(!0),V(!1),E?.[3]&&V(!0)}else V(!1);M.length?(N||I)&&p("parse-error","error","CSS \
math group has a missing operand or operator."):p("parse-error","error","Empty CSS math group.");let P=n&&u(M)?h(R):R;j(M,v,P,B,H,x);continue}if($==="var"){let M=L.
nodes.find(N=>N.type==="word");if(M){let N=M.value;if(c.policy.semantic[N]||/^--ui-(p|color|font|text|leading|weight|space|radius|size|border|motion|opacity)-/.
test(N)||!H||x.length>=32||w<=0)g(N,R);else{let V=H(N);!x.length&&!V.complete&&!V.candidates.length&&c.documentProperties&&(V=c.documentProperties(N)),V.complete||
g(N,R);for(let P of V.candidates){if(x.some(re=>re.resolve===P.resolve&&re.name===N)){g(N,R);continue}if(w--<=0){g(N,R);break}let m=C;C=P.root;let E=A,K=z;A=`${E?
E+" -> ":""}${N}=${P.value}`,z||=!!P.fragments,j((0,Z.default)(P.value).nodes,v,R,B,P.resolve,[...x,{resolve:P.resolve,name:N}]),C=m,A=E,z=K}}}else p("parse-err\
or","error","var() requires a custom property.");let I=L.nodes.findIndex(N=>N.type==="div"&&N.value===",");I>=0&&j(L.nodes.slice(I+1),v||$,R,B,H,x);continue}if($===
"url")continue;if(["rgb","rgba","hsl","hsla","hwb","lab","lch","oklab","oklch","color"].includes($)){R.includes("color")||p("token-category","error",`${$}() col\
or does not match ${s} (${R.join(", ")}).`);let M=L.nodes.findIndex(m=>m.type==="div"&&m.value==="/"),I=L.nodes.map((m,E)=>m.type==="div"&&m.value===","?E:-1).filter(
m=>m>=0),N=M>=0?M:/^(rgba|hsla)$/.test($)&&I.length?I[I.length-1]:-1,V=N<0?L.nodes:L.nodes.slice(0,N),P=!1;(0,Z.default)(Z.default.stringify(V)).walk(m=>{m.type===
"function"&&(m.value==="var"||m.value==="env")&&(P=!0),m.type==="word"&&/\$|#\{/.test(m.value)&&(P=!0)}),P||p("literal-token","error",`Concrete ${$}() color nee\
ds a semantic color token.`),j(V,$,["color"],!1,H,x),N>=0&&j(L.nodes.slice(N+1),$,["opacity"],!1,H,x);continue}if($==="color-mix"||/^(?:repeating-)?(?:linear|radial|conic)-gradient$/.
test($)){R.includes("color")||p("token-category","error",`${$}() image/color does not match ${s} (${R.join(", ")}).`);let M=[[]];for(let m of L.nodes)m.type==="\
div"&&m.value===","?M.push([]):M[M.length-1].push(m);let I=m=>m.filter(E=>E.type!=="space"&&E.type!=="comment"),N=m=>{if(!m)return!1;if(m.type==="word")return/^[+-]?(?:\d*\.)?\d+(?:px|rem|em|%|vh|vw|ch|lh)$/.
test(m.value);if(m.type==="function"&&m.value==="var"){let E=m.nodes.find(K=>K.type==="word")?.value;return!!E&&["size","space"].includes(c.policy.semantic[E]?.
category)}return!1},V=0,P=I(M[0])[0];$==="color-mix"?(j(M[0],$,[],!1,H,x),V=1):(P?.type==="word"&&/^(to|in|from|at|circle|ellipse|closest-side|closest-corner|farthest-side|farthest-corner)$/.
test(P.value)||P?.type==="word"&&/^[+-]?(?:\d*\.)?\d+(?:deg|rad|grad|turn)$/.test(P.value)||$.includes("radial")&&M.length>=2&&N(P))&&(j(M[0],$,["size","space"],
!1,H,x),V=1);for(let m=V;m<M.length;m++){let E=I(M[m]);if($!=="color-mix"&&m>V&&m<M.length-1&&E.length===1&&N(E[0])){j(E,$,["size","space"],!1,H,x);continue}E.length&&
j([E[0]],$,["color"],!1,H,x),j(E.slice(1),$,$==="color-mix"?["opacity"]:["size","space"],!1,H,x)}continue}if($==="env"){p("unresolved","warning","Environment-de\
pendent CSS value cannot be statically verified.");continue}if(/^(calc|min|max|clamp|round|mod|rem|abs|sign|pow|sqrt|hypot|log|exp|sin|cos|tan|asin|acos|atan|atan2|linear-gradient|radial-gradient|conic-gradient|repeating-linear-gradient|repeating-radial-gradient|color-mix|drop-shadow|blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|translate[xyz3d]*|scale[xyz3d]*|rotate[xyz3d]*|skew[xy]*|matrix(?:3d)?|perspective|inset|circle|ellipse|polygon|rect|fit-content|repeat|minmax|cubic-bezier|steps|linear)$/.
test($)){let M=ne.test($)&&R.some(m=>["space","size","border","text","radius"].includes(m)),I=$==="drop-shadow"?["size","space","border","color"]:$==="blur"?["s\
ize"]:/^(brightness|contrast|grayscale|invert|opacity|saturate|sepia)$/.test($)?["opacity"]:R,N=M?h(R):I,V=ne.test($)&&(B||/var\(/.test(Z.default.stringify(L.nodes))),
P=ne.test($)?Re(L.nodes):L.nodes;if(n&&M){let m=[[]];for(let E of P)E.type==="div"&&E.value===","?m.push([]):m[m.length-1].push(E);for(let E of m)j(E,$,u(E)?N:R,
V,H,x)}else j(P,$,N,V,H,x)}else p("unresolved","warning",`CSS/Sass function ${L.value}() cannot be statically resolved.`);continue}let S=L.value.toLowerCase();if(L.
type==="string"){L.unclosed&&p("parse-error","error","Unclosed CSS string."),(s==="font-family"||s==="font")&&p("literal-token","error","Concrete font family ne\
eds a semantic font token.");continue}if(/\$|#\{|\{\{|\$\{/.test(S)){p("unresolved","warning","Sass or dynamic CSS value cannot be statically resolved.");continue}
if(S.startsWith("--")){g(S,R);continue}q||/^(aspect-ratio|columns|tab-size)$/.test(s)&&/^[+]?(?:\d*\.)?\d+$/.test(S)||s==="animation"&&!v&&(/^[+]?(?:\d*\.)?\d+$/.
test(S)||/^(infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused)$/.test(S))||/^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/.
test(v)&&/^(from|r|g|b|h|s|l|w|a|c|x|y|z|none|srgb|srgb-linear|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz|xyz-d50|xyz-d65)$/.test(S)||R.length===1&&R[0]==="opa\
city"&&/^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/.test(v)&&/^(1|100%)$/.test(S)||D.has(S)||/^(?:[+-]?0(?:\.0+)?)(?:[a-z%]+)?$/.test(S)||b.has(L)||k.full&&
S==="100%"&&!v||k.identity&&/^(?:[+]?1(?:\.0+)?|100%)$/.test(S)&&(!v||/^(scale|brightness|contrast|saturate|opacity)/.test(v))||/^[+*/-]$/.test(S)||s==="flex"&&
/^[+-]?(?:\d*\.)?\d+$/.test(S)||/^grid-/.test(s)&&(/^(?:\d*\.)?\d+fr$/.test(S)||v==="repeat"&&/^\d+$/.test(S)||v==="repeat"&&/^(auto-fit|auto-fill)$/.test(S))||
(/gradient$/.test(v)||/^(rotate|skew)/.test(v)||s==="rotate")&&/^[+-]?(?:\d*\.)?\d+(?:deg|rad|grad|turn)$/.test(S)||R.length===1&&R[0]==="opacity"&&S==="100%"&&
(v==="color-mix"||/^(calc|min|max|clamp)$/.test(v)&&B)||B&&ne.test(v)&&/^(?:[*\/])?[+-]?(?:\d*\.)?\d+(?:[*\/+-])?$/.test(S)||v==="color-mix"&&/^(in|srgb|srgb-linear|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch|shorter|longer|increasing|decreasing|hue)$/.
test(S)||/gradient$/.test(v)&&/^(to|in|left|right|top|bottom|circle|ellipse|closest-side|closest-corner|farthest-side|farthest-corner|at|center|srgb|srgb-linear|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch|shorter|longer|increasing|decreasing|hue)$/.
test(S)||T&&!/^(?:[+-]?(?:\d*\.)?\d+(?:[a-z%]+)?|#[\da-f]+)$/.test(S)&&(s==="transition"&&/^(?:all|opacity|color|background(?:-color)?|border(?:-color)?|transform|width|height|[a-z]+(?:-[a-z]+)+)$/.
test(S)&&!/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end)$/.test(S)||s==="animation"&&!/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end|infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused)$/.
test(S))||p("literal-token","error",`Concrete value ${L.value} in ${s} needs a semantic token or a justified exception.`)}};j(l.nodes);for(let d of y.values()){
let v=Q(r,d.rule,d.severity,d.message,d.rule==="unresolved"?"Review this unresolved value; use an explicit semantic token where possible.":"Use a semantic token\
 of the matching category, or record a narrow reasoned exception.",f+(d.alias?" :: "+d.alias:""));if(d.root&&d.severity==="error"&&(v.document_root=d.root),d.severity!==
"error"){c.emit(v);continue}let R=d.alias?d.message.slice(0,-(d.alias.length+6)):d.message;c.emit((0,te.withBaselineSubject)(v,"CSS declaration",s,ie(e),ie(R),ie(
d.alias??"")))}}var We=()=>({anchors:[],terminal:[],required:[],wildcard:!0,excluded:[],selector:"",conditions:[],simple:!1,controlled:!1,subjectKnown:!1});function ce(t){
if(!t)return[We()];try{let e=[];(0,he.default)(r=>{for(let c of r.nodes){let o=[],s=[],a=[],W=[],q=[],k=!1,f=!1,y=[],C=[],A=!1,z=t.parent?.type!=="rule",p=t.parent?.
type!=="rule",l,D,T=()=>{a=s,q=W,f=k,C=y,o.push(...s),s.length!==1&&(z=!1),D=l,s=[],W=[],k=!1,y=[],l=void 0};for(let g of c.nodes)if(g.type==="combinator")T(),p=
!1,/^\s*$|^\s*>\s*$/.test(g.value)||(z=!1);else if(g.type==="class"||g.type==="id"||g.type==="tag"){let b=`${g.type}:${g.value}`;s.push(b),W.push(b),g.type==="t\
ag"&&g.namespace&&(z=!1,p=!1)}else if(g.type==="pseudo")if((g.value.startsWith("::")||/^:(before|after|first-line|first-letter)$/i.test(g.value))&&(l=g.value.toLowerCase().
replace(/^:(?!:)/,"::")),g.value===":host"){if(s.push(":host"),W.push(":host"),g.nodes?.length&&(A=!0,p=!1),g.nodes?.length===1&&g.nodes[0].nodes.every(b=>["cla\
ss","id","tag","attribute","comment"].includes(b.type))){for(let b of g.nodes[0].nodes)if(b.type==="class"||b.type==="id"||b.type==="tag"){let n=`${b.type}:${b.
value}`;s.push(n),W.push(n)}}g.nodes?.some(b=>b.nodes.some(n=>n.type!=="attribute"))&&(z=!1)}else{if(A=!0,g.value===":not"){(g.nodes?.length!==1||g.nodes[0].nodes.
length!==1||!["class","id","tag"].includes(g.nodes[0].nodes[0].type))&&(p=!1);for(let b of g.nodes??[])if(b.nodes.length===1){let n=b.nodes[0];(n.type==="class"||
n.type==="id"||n.type==="tag")&&y.push(`${n.type}:${n.value}`),n.type==="tag"&&n.namespace&&(p=!1)}}else if(g.nodes?.length){p=!1,g.walk(b=>{(b.type==="class"||
b.type==="id"||b.type==="tag")&&s.push(`${b.type}:${b.value}`)});for(let b of g.nodes)b.nodes.some(n=>n.type==="class"||n.type==="id"||n.type==="tag")||(k=!0)}g.
nodes?.length&&(g.value!==":not"||g.nodes.some(b=>b.nodes.some(n=>n.type!=="attribute")))&&(z=!1)}else g.type==="attribute"?(A=!0,p=!1):g.type!=="comment"&&(z=!1,
p=!1);T(),e.push({anchors:o,terminal:a,required:q,wildcard:f,excluded:C,selector:c.toString(),conditions:[],simple:o.length===1&&!A,controlled:z,subjectKnown:p,
pseudoElement:D})}}).processSync(t.selector);for(let r=t.parent;r;r=r.parent)if(r.type==="atrule"){let c=r;for(let o of e)/^(media|container|supports|layer)$/.test(
c.name)||(o.controlled=!1),c.name!=="layer"&&o.conditions.push(`${c.name}:${c.params}`)}return e}catch{return[We()]}}function Ne(t,e,r,c,o="all"){let s=new Map,
a=n=>{let u=s.get(n);return u||(u=ce(ee.default.rule({selector:n})),s.set(n,u)),u},W=new Map,q=(n,u)=>n.walkDecls(h=>{if(!h.prop.startsWith("--"))return;for(let d=h.
parent;d;d=d.parent)if(d.type==="atrule"&&/^(mixin|function)$/.test(d.name))return;let w=ce(h.parent?.type==="rule"?h.parent:void 0),j=W.get(h.prop)??[];j.push(
{value:h.value,scopes:w,candidateOnly:u}),W.set(h.prop,j)});q(t,!1);for(let n of e.siblingStyles??[])try{q(n.scss?ue.default.parse(n.css):ee.default.parse(n.css),
!0)}catch{}let k=new Set(e.registeredCustomProperties);t.walkAtRules("property",n=>{k.add(n.params.trim())});let f=n=>({subjectSelectors:n.selectors,partialSubject:!0,
subjectClassesUnknown:n.subjectClassesUnknown,subjectIdUnknown:n.subjectIdUnknown,subjectOptionalSelectors:n.subjectOptionalSelectors}),y=(n,u)=>!!n.subjectClassesUnknown&&
u.startsWith("class:")||!!n.subjectIdUnknown&&u.startsWith("id:")||!!n.subjectOptionalSelectors?.some(h=>a(h).some(w=>w.terminal.includes(u))),C=(n,u)=>{let h=n.
subjectSelectors;if(!h)return!0;if(!u.subjectKnown&&!n.partialSubject)return!1;let w=new Set(h.flatMap(d=>a(d).flatMap(v=>v.terminal))),j=d=>y(n,d);return u.required.
every(d=>j(d)||w.has(d))&&!u.excluded.some(d=>!j(d)&&w.has(d))},A=(n,u)=>{let h=n.selector;return!C(n,u)||!u.controlled?!1:h===":host"?!!e.componentStyles&&u.anchors.
length===1&&u.terminal[0]===":host":h===u.selector&&u.simple},z=(n,u)=>{let h=n.selector;if(!C(n,u))return!1;if(h===":host")return e.componentStyles?!0:n.origin?.
host?C(f(n.origin),u)||!!e.nativeSubjects?.some(j=>!j.hostDetached&&j.applicationId===n.applicationId&&C(f(j),u)):!1;if((n.partialSubject||n.subjectClassesUnknown||
n.subjectIdUnknown||n.subjectOptionalSelectors?.length)&&(u.anchors.some(d=>y(n,d))||!u.required.length))return!0;let w=a(h);return w.length===1&&w[0].simple&&w[0].
controlled&&w[0].terminal.some(j=>u.anchors.includes(j)||u.wildcard&&!u.required.length)},p=new WeakMap,l=1,D=n=>{if(!n)return 0;let u=p.get(n);return u||(u=l++,
p.set(n,u)),u},T=new Map,g=new Map,b=(n,u,h,w,j="all")=>{let d=`${D(w)}:${D(u)}:${D(h)}:${j}:${JSON.stringify(n)}`,v=T.get(d);if(v)return v;let R=x=>{let L=(e.scopedCustomProperties??
[]).filter(i=>(j!=="own"||!i.incomingHost)&&(!w||!i.applicationId||i.applicationId===w)),S=u&&e.nativeSubjects?.find(i=>i.subjectId===u&&(!w||i.applicationId===
w)),$=e.hostSubjects?.find(i=>i.applicationId===w),M=h&&w&&$?$:h,I=M?f(M):u&&(L.find(i=>i.subjectId===u&&!i.inherited&&i.partialSubject)??L.find(i=>i.subjectId===
u&&!i.inherited)??(S?f(S):void 0));g.has(w)||g.set(w,{selectors:[":host"],host:!0,applicationId:w});let N=$??h??g.get(w),V=W.get(x)??[],P=[],m=new Map,E=e.customPropertyWrites!==
void 0&&e.customPropertyWrites!=="unknown",K=!r&&n.every(i=>i.controlled)&&E&&!k.has(x),re=M?n.some(i=>C(f(M),i)):S?n.some(i=>C(f(S),i)):!!$&&n.some(i=>C(f($),i)||
e.nativeSubjects?.some(_=>!_.hostDetached&&_.applicationId===w&&C(f(_),i)));if((S?.untrackedSupply||$?.untrackedSupply&&!S?.hostDetached&&re)&&(K=!1),j!=="own"&&
$?.supply&&!S?.hostDetached&&re&&!(k.has(x)&&(u||n.every(i=>!!i.pseudoElement)))){let i=$.supply(x);P.push(...i.candidates),i.candidates.length&&(K=!1)}if(j==="\
all"&&S?.sameHost&&re&&!(k.has(x)&&n.every(i=>!!i.pseudoElement))){let i=S.sameHost(x);P.push(...i.candidates),i.candidates.length&&(K=!1)}if(j==="all"&&S&&!S.hostDetached&&
!k.has(x)){let i=e.hostInheritance?.get(S)?.(x);i?.candidates.length&&(P.push(...i.candidates),K=!1)}if(!k.has(x))for(let i of S?.nativeAncestors??[]){i.untrackedSupply&&
(K=!1);let _=i.sameHost?.(x);_?.candidates.length&&(P.push(..._.candidates),K=!1);for(let F of V)for(let J of F.scopes)!J.subjectKnown||J.pseudoElement||J.terminal.
includes(":host")||!C(f(i),J)||(P.push({value:F.value,resolve:b([J],i.subjectId,void 0,i.applicationId)}),K=!1);for(let F of L)if(F.name===x&&F.subjectId===i.subjectId&&
!F.inherited){for(let J of F.values)P.push({value:J,resolve:b(i.selectors.flatMap(a),i.subjectId,void 0,i.applicationId),fragments:!!F.fragments&&!F.wholeValues?.
includes(J)});K=!1}}let be=new Set;for(let i of n){let _=L.filter(U=>U.name===x&&(h?U.selector===":host":!u||U.subjectId===u||U.selector===":host"&&!S?.hostDetached)),
F=_.filter(U=>A(U,i)),J=F.length>0&&F.every(U=>U.complete&&U.values.length>0&&U.values.every(X=>!!X.trim()&&!pe.has(X.trim().toLowerCase())));for(let U of _){let X=!!h||
!u&&(i.terminal.includes(":host")||!e.componentStyles&&!!U.origin?.host&&C(f(U.origin),i));!((U.inherited||i.pseudoElement||U.selector===":host"&&!X)&&k.has(x))&&
z(U,i)&&be.add(U)}(F.length&&!J||E&&e.customPropertyWrites!=="unknown"&&e.customPropertyWrites?.has(x)&&!J)&&(K=!1);let ye=J;for(let U of V){let X=!1;for(let O of U.
scopes){if(!e.componentStyles&&O.terminal.includes(":host"))continue;let se=!!e.componentStyles&&O.terminal.includes(":host")&&!i.terminal.includes(":host");if(se&&
S?.hostDetached||e.componentStyles&&h&&!O.terminal.includes(":host")||U.candidateOnly&&e.componentStyles&&!I&&!i.terminal.includes(":host")&&!se||O.pseudoElement&&
O.pseudoElement!==i.pseudoElement||!O.pseudoElement&&i.pseudoElement&&k.has(x)||se&&k.has(x))continue;O.controlled||(K=!1);let Ee=i.simple&&O.excluded.some(Y=>i.
terminal.includes(Y)),we=O.required.length?O.required:O.terminal;if(se&&$?C(f($),O):I?se||C({...I,partialSubject:!0},O):!Ee&&(!O.required.length&&O.wildcard||!we.
length||we.some(Y=>Y===":host"?e.componentStyles:i.anchors.includes(Y)))){X=!0;let Y=m.get(U)??new Set;Y.add(O),m.set(U,Y);let qe=O.conditions.every(fe=>i.conditions.
includes(fe)),Me=!!I&&[...O.required,...O.excluded].some(fe=>y(I,fe)),Ve=!I||!se&&!Me&&C({...I,partialSubject:!1,subjectClassesUnknown:!1,subjectIdUnknown:!1,subjectOptionalSelectors:[]},
O);!U.candidateOnly&&O.controlled&&qe&&Ve&&(O.simple||O.selector===i.selector)&&(ye=!0)}}X&&pe.has(U.value.trim().toLowerCase())&&(K=!1)}ye||(K=!1)}for(let[i,_]of m)
if(u)for(let F of _)P.push({value:i.value,resolve:b([F],F.terminal.includes(":host")?void 0:u,F.terminal.includes(":host")?N:h,w)});else P.push({value:i.value,resolve:b(
[..._],void 0,h,w)});for(let i of be)for(let _ of i.values){let F=i.origin?i.origin.selectors.flatMap(a):n;P.push({value:_,resolve:b(F,i.origin?i.origin.subjectId:
i.subjectId??u,i.origin?i.origin.host?i.origin:void 0:h,i.origin?.applicationId??i.applicationId??w),fragments:!!i.fragments&&!i.wholeValues?.includes(_)})}if(!(k.
has(x)&&n.every(i=>i.pseudoElement)))for(let i of e.customPropertyValues?.get(x)??[])P.push({value:i,resolve:b(n,u,h,w)});return{complete:K,candidates:P}},B=new Set,
H=x=>{if(B.has(x))return{complete:!1,candidates:[]};B.add(x);try{return R(x)}finally{B.delete(x)}};return T.set(d,H),H};return n=>{if(c)return b(n,c.subjectId,c.
host?c:void 0,c.applicationId,o);if(!e.hostSubjects?.length)return b(n);let u=e.hostSubjects.flatMap(h=>n.flatMap(w=>{if(e.componentStyles&&w.terminal.includes(
":host"))return[b([w],void 0,h,h.applicationId)];let d=(e.nativeSubjects?.filter(v=>v.applicationId===h.applicationId&&C(f(v),w))??[]).map(v=>b([w],v.subjectId,
void 0,h.applicationId));return e.componentStyles&&d.length||!e.componentStyles&&e.hostConsumers&&!e.hostConsumers.has(h)?d:!e.componentStyles&&d.length?[b([w],
void 0,void 0,h.applicationId),...d]:[b([w],void 0,void 0,h.applicationId)]}));return h=>{let w=u.map(j=>j(h));return{complete:w.length>0&&w.every(j=>j.complete),
candidates:w.flatMap(j=>j.candidates)}}}}function Te(t,e,r="all"){let c=e.selectors.flatMap(o=>ce(ee.default.rule({selector:o})));return Ne(ee.default.root(),t,
!1,e,r)(c)}function ie(t){return(0,Z.default)(t).walk(e=>{if(e.type==="function"&&e.value.toLowerCase()==="selector")return!1;if(e.type==="function"&&e.value.toLowerCase()===
"style"){e.before="",e.after="";let r=e.nodes.find(c=>c.type==="div"&&c.value===":");return r?.type==="div"&&(r.before="",r.after=""),!1}e.type==="space"&&(e.value=
" "),(e.type==="function"||e.type==="div")&&(e.before="",e.after="")}).toString().trim()}function Pe(t){let e=[];for(let r=t.parent;r;r=r.parent)if(r.type==="ru\
le"&&e.push(JSON.stringify(["selector",r.selector])),r.type==="atrule"){let c=r,o=/^(media|container)$/i.test(c.name)?ie(c.params):c.params;e.push(JSON.stringify(
["at-rule",c.name,o]))}return["Stylesheet",...e.reverse()]}function Je(t){if(t.parent?.type!=="rule"||!/^(?:1px|-1px|inset\(50%\))$/.test(t.value))return!1;let e=new Map;
for(let s of t.parent.nodes){if(s.type==="comment")continue;if(s.type!=="decl")return!1;let a=s.prop.toLowerCase();if(e.has(a)||/^(?:all|overflow-.+|white-space-.+|text-wrap.*)$/.
test(a))return!1;e.set(a,s.value)}let r=(s,a)=>e.get(s)===a,c=r("width","1px")&&r("height","1px"),o=r("inline-size","1px")&&r("block-size","1px");return!(c||o)||
!r("position","absolute")||!r("overflow","hidden")||!r("clip-path","inset(50%)")||!r("white-space","nowrap")?!1:c&&/^(width|height)$/.test(t.prop)||o&&/^(inline-size|block-size)$/.
test(t.prop)||t.prop==="clip-path"||t.prop==="margin"&&t.value==="-1px"}function Ge(t,e,r,c=!1){try{let o=c?ue.default.parse(t):ee.default.parse(t),s=Ne(o,r,c);
o.walkAtRules(a=>{if(/^(media|container)$/.test(a.name)){let W=`@${a.name} ${a.params}`,q={...e,offset:e.offset+(a.source?.start?.offset??0)};if(/\$|#\{/.test(a.
params))r.emit(Q(q,"unresolved","warning","Dynamic query threshold cannot be resolved without Sass expansion.","Review compiled queries separately.",W));else if(/[+-]?(?:\d*\.)?\d+(?:px|em|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc)\b/i.
test(a.params)){let k=Q(q,"literal-token","error","Fixed query dimensions need an explicit geometry exception.","Record a narrow exception explaining the respon\
sive threshold.",W),f=(0,te.withBaselineSubject)(k,"CSS at-rule",a.name,ie(a.params));r.emit((0,te.withBaselineContext)(f,...Pe(a)))}}if(/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.
test(a.name)&&(c||/\$|#\{/.test(a.params))){let W=a.source?.start?.offset??0;r.emit(Q({...e,offset:e.offset+W},"unresolved","warning",`Sass @${a.name} requires \
expansion; its resulting declarations are unverified.`,"Review compiled styles separately or replace with statically inspectable declarations.",a.toString()))}}),
o.walkDecls(a=>{if(c&&a.prop.startsWith("$")){r.emit(Q({...e,offset:e.offset+(a.source?.start?.offset??0)},"unresolved","warning","Sass variable requires expans\
ion before its use can be verified.","Review compiled styles separately.",a.toString()));return}let W=a.source?.start?.offset??0;a.prop.startsWith("--")&&r.recordProperty?.(
a.prop,e.file);let q=a.parent?.type==="rule"?a.parent.selector:void 0;if(Je(a)){r.checked();return}let k=q?`${q}{${a.toString()}}`:a.toString(),f=`${a.prop}:${a.
value} :: `,y={...r,emit:C=>{let A={...C,source:k+(C.source.startsWith(f)?" :: "+C.source.slice(f.length):"")};r.emit(C.severity==="error"?(0,te.withBaselineContext)(
A,...Pe(a)):A)}};oe(a.prop,a.value,{...e,offset:e.offset+W},y,s(ce(a.parent?.type==="rule"?a.parent:void 0)))})}catch(o){let s=o,W=t.split(`
`).slice(0,Math.max(0,(s.line??1)-1)).reduce((q,k)=>q+k.length+1,0)+(s.column??1)-1;r.emit(Q({...e,offset:e.offset+W},"parse-error","error",s.reason??s.message??
"Cannot parse CSS.","Repair CSS syntax before rerunning the check.",t))}}function Qe(t){let e=0,r=0;for(let c=0;c<t.length;c++)t[c]==="["||t[c]==="("?e++:t[c]===
"]"||t[c]===")"?e--:t[c]===":"&&e===0&&(r=c+1);return t.slice(r).replace(/^!/,"").replace(/!$/,"")}var de={"sr-only":["width","1px"],border:["border-width","1px"],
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
"mask-position";return t["mask-radial-at"]="mask-position",e.push(...Object.keys(t),"border-bs","border-be","divide-bs","divide-be"),{mapping:t,prefixes:e}}function Xe(){
return[...Object.keys(de),...Ae().prefixes]}function Ye(t){if(t==="sr-only")return de[t];let e=/^\[([\w-]+):(.+)\]$/.exec(t);if(e)return[e[1],e[2].replace(/_/g,
" ")];let r=/^-?(bg|mask)-(linear|radial|conic)(?:-(.+))?$/.exec(t);if(r){let[,D,T,g]=r;if(D==="mask"&&/^(from|to)(?:-|$)/.test(g??"")){let u=g.replace(/^(from|to)-/,
""),h=/^[[(]([a-z-]+):/.exec(u)?.[1],w=u.startsWith("(")?`var(${u.slice(1,-1).replace(/^[a-z-]+:/,"")})`:u.startsWith("[")?u.slice(1,-1).replace(/^[a-z-]+:/,"").
replace(/_/g," "):u;return[h==="color"?"color":"mask-position",w]}if(D==="mask"&&T==="radial"&&g){if(["circle","ellipse"].includes(g))return;let u=g.startsWith(
"at-"),h=u?g.slice(3):g,w=h.startsWith("(")?`var(${h.slice(1,-1).replace(/^[a-z-]+:/,"")})`:h.startsWith("[")?h.slice(1,-1).replace(/^[a-z-]+:/,"").replace(/_/g,
" "):h;return[u?"mask-position":"mask-size",w]}let b=D==="mask"?"mask-image":"background-image",n=`${T}-gradient`;return g?.startsWith("[")&&g.endsWith("]")?[b,
`${n}(${g.slice(1,-1).replace(/_/g," ")})`]:g?.startsWith("(")&&g.endsWith(")")?[b,`${n}(var(${g.slice(1,-1)}))`]:T==="linear"&&/^to-(t|tr|r|br|b|bl|l|tl)$/.test(
g??"")?[b,`linear-gradient(to ${{t:"top",tr:"top right",r:"right",br:"bottom right",b:"bottom",bl:"bottom left",l:"left",tl:"top left"}[g.slice(3)]})`]:/^\d+(?:\.\d+)?$/.
test(g??"")?[b,`${n}(${t.startsWith("-")?"-":""}${g}deg)`]:g?[b,`${n}(${g})`]:[b,`${n}(transparent)`]}let c=/^-?([a-z][a-z-]*?)-(.+)$/.exec(t);if(!c)return de[t];
let[,o,s]=c,{mapping:a,prefixes:W}=Ae(),q=t.replace(/^-/,""),k=W.sort((D,T)=>T.length-D.length).find(D=>q.startsWith(`${D}-`));k&&(o=k,s=q.slice(k.length+1));let f=/^[[(]([a-z-]+):/.
exec(s)?.[1],y=s.startsWith("[")&&s.endsWith("]")?s.slice(1,-1).replace(/_/g," ").replace(/^[a-z-]+:/,""):void 0,C=y!==void 0&&!y.startsWith("var(")&&/\b(?:calc|min|max|clamp|mod|rem|sin|cos|tan|asin|acos|atan|atan2|pow|sqrt|hypot|log|exp|round)\(/.
test(y),A=C||y!==void 0&&/^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:cm|mm|Q|in|pc|pt|px|em|ex|ch|rem|lh|rlh|vw|vh|vmin|vmax|vb|vi|svw|svh|lvw|lvh|dvw|dvh|cqw|cqh|cqi|cqb|cqmin|cqmax)$/.
test(y),z=y!==void 0&&/^[+-]?(?:\d*\.)?\d+%$/.test(y),p=a[o];if(o==="decoration"&&(p=f?["length","number"].includes(f)?"text-decoration-thickness":"text-decorat\
ion-color":A||/^(?:\d|\[\d|auto$|from-font$)/.test(s)?"text-decoration-thickness":"text-decoration-color"),o==="stroke"&&(p=f?["length","number","percentage"].includes(
f)?"stroke-width":"stroke":A||z||/^\d|^\[\d/.test(s)?"stroke-width":"stroke"),/^mask-[xytblr]-(from|to)$/.test(o)&&f==="color"&&(p="color"),/^(from|via|to)$/.test(
o)&&(p=f?["length","percentage"].includes(f)?"background-position":"background-color":A||z?"background-position":"background-color"),o==="bg"){if(/^(auto|cover|contain)$/.
test(s))return["background-size",s];if(/^(fixed|local|scroll|clip-|origin-|repeat|no-repeat|gradient-to-|center|top|bottom|left|right|none)/.test(s))return;p=f?
{image:"background-image",length:"background-size",size:"background-size","bg-size":"background-size",percentage:"background-position",position:"background-posi\
tion"}[f]??"background-color":/^\[(?:repeating-)?(?:linear|radial|conic)-gradient\(|^\[url\(/.test(s)?"background-image":A||z?"background-position":"background-\
color"}if(o==="text"){if(/^(left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)$/.test(s))return;p=f?["length","percentage","absolute-\
size","relative-size"].includes(f)?"font-size":"color":/^(?:size-|xs(?:\/|$)|sm(?:\/|$)|base(?:\/|$)|lg(?:\/|$)|[2-9]?xl(?:\/|$))/.test(s)||A||z||y!==void 0&&/^(xx?-small|small|medium|large|xx?-large|xxx-large|larger|smaller)$/.
test(y)?"font-size":"color"}if(o==="font"&&(p=f?["family-name","generic-name"].includes(f)?"font-family":"font-weight":/^(family-|sans$|serif$|mono$)/.test(s)||
y!==void 0&&!y.startsWith("var(")&&!C&&!/^[\d.]/.test(y)?"font-family":"font-weight"),/^rounded(?:-(?:s|e|t|r|b|l|ss|se|es|ee|tl|tr|bl|br))?$/.test(o)&&(p="bord\
er-radius"),/^divide-(x|y)$/.test(o)&&s==="reverse"||o==="ring"&&s==="inset")return;if(/^(?:border|divide)(?:-(?:x|y|t|r|b|l|s|e|bs|be))?$/.test(o)){if(ge.includes(
s))return;p=f?f==="length"?"border-width":"border-color":A||/^(?:\d+|\[\d.*\])$/.test(s)?"border-width":"border-color"}if(/^(ring|ring-offset|outline|outline-offset)$/.
test(o)){if(ge.includes(s))return;p=o==="outline-offset"?"outline-width":f?f==="length"?"outline-width":"outline-color":A||/^(?:\d+|\[\d.*\])$/.test(s)?"outline\
-width":"outline-color"}if(["shadow","text-shadow","inset-shadow","drop-shadow"].includes(o)&&f==="color"&&(p="color"),o==="inset-ring"&&f==="color"&&(p="outlin\
e-color"),!p)return;let l=s;if(l.startsWith("[")&&l.endsWith("]")?l=l.slice(1,-1).replace(/_/g," ").replace(/^(color|length|number|percentage|family-name|generic-name|absolute-size|relative-size|image|url|size|bg-size|position):/,
""):l.startsWith("(")&&l.endsWith(")")?l=`var(${l.slice(1,-1).replace(/^(color|length|number|percentage|family-name|generic-name|absolute-size|relative-size|image|url|size|bg-size|position):/,
"")})`:/^color-/.test(l)?l=`var(--ui-color-${l.slice(6)})`:/^size-/.test(l)?l=`var(--ui-${p==="font-size"?"text":"size"}-${l.slice(5)})`:o==="font"&&l.startsWith(
"family-")?l=`var(--ui-font-${l.slice(7)})`:o==="font"&&l.startsWith("weight-")?l=`var(--ui-weight-${l.slice(7)})`:/^(p(?:[xytrblse]|bs|be)?|m(?:[xytrblse]|bs|be)?|gap(?:-[xy])?|space-[xy]|scroll-[pm](?:[xytrblse]|bs|be)?|border-spacing(?:-[xy])?)$/.
test(o)&&!/^\d|auto$/.test(l)?l=`var(--ui-space-${l})`:o==="leading"&&!/^\d|none$|tight$|snug$|normal$|relaxed$|loose$/.test(l)?l=`var(--ui-leading-${l})`:o.startsWith(
"rounded")&&!/^(none|sm|md|lg|xl|[2-4]xl|full)$/.test(l)&&(l=`var(--ui-radius-${l})`),/^grid-(cols|rows)$/.test(o)&&/^\d+$/.test(l)&&(l=`repeat(${l},minmax(0,1f\
r))`),/^auto-(cols|rows)$/.test(o)&&l==="fr"&&(l="minmax(0,1fr)"),/^auto-(cols|rows)$/.test(o)&&l==="min"&&(l="min-content"),/^auto-(cols|rows)$/.test(o)&&l==="\
max"&&(l="max-content"),o==="aspect"&&l==="square"&&(l="1/1"),o==="aspect"&&l==="video"&&(l="16/9"),l==="full"&&/^(width|height|.*-width|.*-height)$/.test(p)&&(l=
"100%"),l==="min"&&/width|height/.test(p)&&(l="min-content"),l==="max"&&/width|height/.test(p)&&(l="max-content"),l==="fit"&&/width|height/.test(p)&&(l="fit-con\
tent"),l==="none"&&p==="border-radius"&&(l="0"),p==="opacity"&&l==="100"&&(l="1"),/^scale(?:-[xyz])?$/.test(o)&&/^\d+(?:\.\d+)?$/.test(l)&&(l=String(Number(l)/100)),
/^(rotate(?:-[xyz])?|skew(?:-[xy])?|hue-rotate|backdrop-hue-rotate)$/.test(o)&&/^\d+(?:\.\d+)?$/.test(l)&&(l+="deg"),/^skew(?:-[xy])?$/.test(o)&&(l=`${o==="skew\
-x"?"skewX":o==="skew-y"?"skewY":"skew"}(${l})`),o!=="opacity"&&!(o==="drop-shadow"&&f==="color")&&/^(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(o)){let D=o.replace(/^backdrop-/,"");D!=="blur"&&D!=="drop-shadow"&&D!=="hue-rotate"&&/^\d+(?:\.\d+)?$/.test(l)&&(l=String(Number(l)/100)),l=`${D}(${l})`}return t.
startsWith("-")&&(l=`calc(-1 * ${l})`),[p,l]}function Ze(t,e,r,c){for(let o of t.matchAll(/\S+/g)){let s=o[0],a={...e,offset:e.offset+(o.index??0)};if(c?.has(s))
continue;let W=Qe(s),q=new Set,k=z=>{q.has(z.rule)||(q.add(z.rule),r.emit((0,te.withBaselineSubject)({...z,source:s},"CSS utility",s)))},f=0,y=0;for(let z=0;z<s.
length;z++){let p=s[z];if(p==="["||p==="(")f++;else if(p==="]"||p===")")f--;else if(p===":"&&f===0){let l=s.slice(y,z);for(let D of r.utilities?.variantThresholds(
l)??[])oe("width",D,a,{...r,emit:k});y=z+1}}let C;try{C=r.utilities?.(W)}catch(z){k(Q(a,"parse-error","error",`Cannot parse utility: ${z instanceof Error?z.message:
String(z)}`,"Repair the utility syntax before rerunning the check.",s));continue}if(C){for(let[z,p]of C)oe(z,p,a,{...r,emit:k});continue}let A=Ye(W.replace(/\/(\d+|\[.+\])$/,
""));if(A){oe(A[0],A[1],a,{...r,emit:k});let z=/\/(\d+|\[.+\])$/.exec(W);z&&oe(A[0]==="font-size"?"line-height":"opacity",A[0]==="font-size"?z[1].replace(/^\[|\]$/g,
""):/^\d+$/.test(z[1])?String(Number(z[1])/100):z[1].replace(/^\[|\]$/g,""),a,{...r,emit:k})}}}function et(t,e=!1){let r=new Set;try{(e?ue.default.parse(t):ee.default.
parse(t)).walkRules(o=>{let s=o;for(;s;){if(s.type==="rule"){let a=s.selector;if(/\$|#\{/.test(a)||e&&a.includes("&"))return}if(e&&s.type==="atrule"){let a=s;if(/^(mixin|function|if|else|for|each|while)$/.
test(a.name)||/\$|#\{/.test(a.params))return}s=s.parent}try{(0,he.default)(a=>{a.walkClasses(W=>{r.add(W.value)})}).processSync(o.selector)}catch{}})}catch{}return r}0&&(module.exports={checkCSS,checkClasses,checkStyle,collectLocalClasses,customPropertyResolver,diagnostic,fallbackUtilityRoots});
