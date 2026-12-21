"use strict";var Ue=Object.create;var ae=Object.defineProperty;var De=Object.getOwnPropertyDescriptor;var Ie=Object.getOwnPropertyNames;var Oe=Object.getPrototypeOf,Fe=Object.prototype.hasOwnProperty;var ve=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(s){throw e=0,s}},He=(r,e)=>{for(var s in e)ae(r,s,{get:e[s],enumerable:!0})},$e=(r,e,s,c)=>{
if(e&&typeof e=="object"||typeof e=="function")for(let n of Ie(e))!Fe.call(r,n)&&n!==s&&ae(r,n,{get:()=>e[n],enumerable:!(c=De(e,n))||c.enumerable});return r};var le=(r,e,s)=>(s=r!=null?Ue(Oe(r)):{},$e(e||!r||!r.__esModule?ae(s,"default",{value:r,enumerable:!0}):s,r)),Ke=r=>$e(ae({},"__esModule",{value:!0}),r);var xe=ve((ot,ke)=>{ke.exports=require("./vendor/postcss.cjs").postcss});var ze=ve((nt,Se)=>{Se.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var tt={};He(tt,{checkCSS:()=>Ge,checkClasses:()=>Ze,checkStyle:()=>ne,collectLocalClasses:()=>et,customPropertyResolver:()=>Te,diagnostic:()=>Y,fallbackUtilityRoots:()=>Xe});
module.exports=Ke(tt);var re=le(xe(),1),pe=le(ze(),1),te=le(require("./vendor/postcss-value-parser.cjs"),1),be=le(require("./vendor/postcss-selector-parser.cjs"),1),
se=require("./application.cjs"),ce=/^(calc|min|max|clamp)$/,me=new Set(["inherit","initial","unset","revert","revert-layer"]),he=["none","hidden","solid","dashe\
d","dotted","double","groove","ridge","inset","outset"],X=["transparent","currentcolor"],Le=["min-content","max-content","fit-content"],Ce=["auto","none",...Le,
"stretch","contain"],je={categories:["color"],keywords:X};function _e(r){let e=r.toLowerCase();if(/^(fill|stroke)$/.test(e))return{categories:["color"],keywords:[
...X,"none"]};if(/^(color|text-fill-color|background-color|accent-color|caret-color|fill|stroke|stop-color|flood-color|lighting-color|text-decoration-color|text-emphasis-color|column-rule-color|scrollbar-color)$/.
test(e))return je;if(e==="background"||e==="background-image"||e==="mask-image"||e==="list-style-image")return{categories:["color","size","space"],keywords:[...X,
"none","center","left","right","top","bottom","repeat","no-repeat","repeat-x","repeat-y","space","round","cover","contain","scroll","fixed","local","border-box",
"padding-box","content-box"]};if(e==="font-family")return{categories:["font"]};if(e==="font-size")return{categories:["text"]};if(e==="font-weight")return{categories:[
"weight"]};if(e==="line-height")return{categories:["leading"],keywords:["normal"]};if(e==="font")return{categories:["font","text","leading","weight"],keywords:[
"normal","italic","oblique","small-caps"]};if(e==="text-decoration")return{categories:["color","border"],keywords:[...X,"none","underline","overline","line-thro\
ugh","solid","double","dotted","dashed","wavy","auto","from-font"]};if(e==="text-emphasis")return{categories:["color"],keywords:[...X,"none","filled","open","do\
t","circle","double-circle","triangle","sesame"]};if(/^(letter-spacing|word-spacing|text-indent)$/.test(e))return{categories:["space"],keywords:["normal"]};if(/^(margin|padding|scroll-margin|scroll-padding)(-|$)/.
test(e)||/^(gap|row-gap|column-gap)$/.test(e))return{categories:["space","border"],keywords:["auto","normal"]};if(/^border(?:-(?:top|right|bottom|left|top-left|top-right|bottom-left|bottom-right|start-start|start-end|end-start|end-end))?-radius$/.
test(e)||e==="border-radius")return{categories:["radius"]};if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*(?:-color)$/.test(
e))return je;if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*(?:-width)$/.test(e)||/^(outline-offset|text-decoration-thickness|text-underline-offset|stroke-width)$/.
test(e))return{categories:["border"],keywords:["auto","from-font"]};if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*$/.test(
e))return{categories:["border","color"],keywords:[...he,...X]};if(/^border-spacing(?:-[xy])?$/.test(e))return{categories:["space","border"]};if(/^border-image(?:-source)?$/.
test(e))return{categories:["color","border","size","space"],keywords:[...X,"none","fill","stretch","repeat","round","space","auto"]};if(/^border-image-(?:slice|width|outset)$/.
test(e))return{categories:["border","size","space"],keywords:["auto","fill"]};if(/^(?:min-|max-)?(?:width|height|inline-size|block-size)$/.test(e)||e==="flex-ba\
sis")return{categories:["size","space","border"],keywords:Ce,full:!0};if(/^(?:top|right|bottom|left|inset(?:-(?:block|inline)(?:-(?:start|end))?)?)$/.test(e))return{
categories:["size","space","border"],keywords:["auto"]};if(/^((?:background|mask)-(?:size|position|position-x|position-y)|object-position|transform-origin|perspective-origin)$/.
test(e))return{categories:["size","space"],keywords:["auto","cover","contain","center","left","right","top","bottom"]};if(/^(grid-template-(?:columns|rows)|grid-auto-(?:columns|rows))$/.
test(e))return{categories:["size","space"],keywords:[...Ce,"subgrid","masonry"]};if(e==="flex")return{categories:["size","space","border"],keywords:["auto","non\
e","content",...Le]};if(/^(stroke-dasharray|stroke-dashoffset)$/.test(e))return{categories:["border","size"],keywords:["none"]};if(e==="columns"||e==="column-wi\
dth"||e==="tab-size"||e==="vertical-align")return{categories:["size","space"],keywords:["auto","baseline","sub","super","text-top","text-bottom","middle","top",
"bottom"]};if(e==="zoom")return{categories:["size"],keywords:["normal"],identity:!0};if(e==="aspect-ratio")return{categories:["size"],keywords:["auto"]};if(/^(box-shadow|text-shadow)$/.
test(e))return{categories:["color","size","space","border"],keywords:["none","inset",...X]};if(/^(opacity|fill-opacity|stroke-opacity|stop-opacity)$/.test(e))return{
categories:["opacity"],identity:!0};if(/^(animation|transition)(?:-(?:duration|delay|timing-function))?$/.test(e))return{categories:["motion"],keywords:["none"],
identity:!1};if(e==="transform"||e==="translate"||e==="scale"||e==="rotate"||e==="perspective")return{categories:["size","space"],keywords:["none"],identity:!0};
if(e==="filter"||e==="backdrop-filter")return{categories:["size","color","opacity"],keywords:["none"],identity:!0};if(e==="clip"||e==="clip-path")return{categories:[
"size"],keywords:["auto","none"]}}function Y(r,e,s,c,n,o=""){let a=r.text.slice(0,Math.max(0,r.offset)),R=a.lastIndexOf(`
`);return{file:r.file,line:a.split(`
`).length,column:a.length-R,rule:e,severity:s,message:c,suggestion:n,source:o}}var de=r=>r.filter(e=>e.type!=="space"&&e.type!=="comment");function Re(r){return r.
flatMap(e=>{if(e.type!=="word"&&e.type!=="function"||!e.value.includes("*"))return[e];let s=e.value.split(/(?<!\\)(\*)/),c=e.sourceIndex;return s.flatMap((n,o)=>{
let a=c;return c+=n.length,e.type==="function"&&o===s.length-1?[{...e,value:n,sourceIndex:a}]:n?[{type:"word",value:n,sourceIndex:a,sourceEndIndex:c}]:[]})})}function Be(r,e){
let s=new Set,c=/^(?:min-|max-)?(width|height|inline-size|block-size)$/.exec(r)?.[1],n=/^grid-(?:template|auto)-(?:columns|rows)$/.test(r);if(!c&&!n)return s;let o=c===
"width"||c==="inline-size"?/^100[lsd]?vw$/i:/^100[lsd]?vh$/i;function a(E){if(E.type==="word"&&!n&&o.test(E.value)&&s.add(E),E.type!=="function"||E.unclosed)return;
let v=E.value.toLowerCase(),u=de(E.nodes);if(n&&(v==="repeat"||v==="minmax"))u.forEach(a);else if(v==="min"&&u.some(y=>y.type==="div"&&y.value===","))u.forEach(
(y,z)=>{z&&u[z-1].value!==","||z+1<u.length&&u[z+1].value!==","||(y.type==="word"&&y.value==="100%"&&(n||c==="width"||c==="inline-size")?s.add(y):n||a(y))});else if(!n&&
v==="calc"&&u[0]?.type==="word"&&o.test(u[0].value)&&u.length>1){for(let y=1;y<u.length;)if(u[y++].value!=="-"||(u[y]?.type==="word"&&/^\d+$/.test(u[y].value)&&
u[y+1]?.value==="*"&&(y+=2),u[y]?.type!=="function"||u[y++].value!=="var"))return;s.add(u[0])}}let R=de(e);return n?R.forEach(a):R.length===1&&a(R[0]),s}function ne(r,e,s,c,n){
let o=r.startsWith("--")?r:r.replace(/[A-Z]/g,f=>`-${f.toLowerCase()}`).toLowerCase().replace(/^-(?:webkit|moz|ms|o)-/,""),a=c.policy.semantic[o],R=a?{categories:[
a.category]}:_e(o),E=!R,v=R??(/var\(\s*--ui-/.test(e)?{categories:["color","font","text","leading","weight","space","radius","size","border","motion","opacity"]}:
void 0);if(!v)return;c.checked();let u=`${r}:${e}`,y=new Map,z,P="",x=!1,p=(f,S,A)=>{let J=/^Concrete value (.+?) in /.exec(A)?.[1],$=J&&/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:[a-z]+|%)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(J);x&&(f==="parse-error"||f==="literal-token"&&J&&!$||f==="unknown-token"&&/Semantic token --ui-[\w-]*- is not defined/.test(A))&&(f="unresolved",S="warnin\
g",A="Incomplete dynamic alias fragment: "+A);let M=S==="error"&&P?`${A} Via ${P}.`:A,V=S==="error"&&(P||c.separateLiteralValues&&f==="literal-token")?`${f}:${M}`:
f;y.has(V)||y.set(V,{rule:f,severity:S,message:M,root:z,alias:S==="error"&&P?P:void 0})},l=(0,te.default)(e),I=new Set([...v.keywords??[],...me]),Q=o==="transit\
ion"||o==="animation",g=(f,S=v.categories)=>{if(f.startsWith("--ui-p-"))p("primitive-reference","error",`Primitive ${f} must be accessed through a semantic toke\
n.`);else if(f.startsWith("--ui-")){let A=c.policy.semantic[f];A?S.includes(A.category)?o.endsWith("-duration")||o.endsWith("-delay")?A.type!=="duration"&&p("to\
ken-category","error",`${f} is not a duration token.`):o.endsWith("-timing-function")&&A.type!=="easing"&&p("token-category","error",`${f} is not an easing toke\
n.`):p("token-category","error",`${f} (${A.category}) does not match ${o} (${S.join(", ")}).`):/^--ui-(color|font|text|leading|weight|space|radius|size|border|motion|opacity)-/.
test(f)?p("unknown-token","error",`Semantic token ${f} is not defined in the policy.`):p("unresolved","warning",`Local UI custom property ${f} cannot be resolve\
d to a semantic token.`)}else p("unresolved","warning",`Custom property ${f} cannot be resolved to a semantic token.`)},b=Be(o,l.nodes),i=[...b].some(f=>f.value===
"100%"),d=f=>(f.type==="word"||f.type==="div")&&/^[-+*/]$/.test(f.value),m=f=>[...new Set([...f,...f.includes("space")?["size","border","text"]:[],"leading"])],
w=512,N=(f,S,A,J,$,M,V)=>{let B=ce.test(S),L=E&&o.startsWith("--")&&(!S||S==="var"),K=B||L?Re(f):f;if(!B)return C(K,S,A,J,$,M);let _=A.some(h=>["space","size","\
border","text","radius"].includes(h));if(!_||!i)return C(K,S,_?m(A):A,J,$,M);let W=0;for(let h=0;h<=K.length;h++)h<K.length&&!(K[h].type==="div"&&K[h].value==="\
,")||(C(de(K.slice(W,h)),S,A,J,$,M,{before:W===0&&!!V?.before,after:h===K.length&&!!V?.after}),W=h+1)},C=(f,S="",A=v.categories,J=!1,$=n,M=[],V)=>{for(let[B,L]of f.
entries()){if(L.type==="space"||L.type==="comment"||L.type==="div")continue;let K=V&&{before:B===0?V.before:d(f[B-1]),after:B===f.length-1?V.after:d(f[B+1])},_=K?.
before||K?.after?m(A):A;if(L.type==="function"){let h=L.value.toLowerCase();if(L.unclosed&&p("parse-error","error","Unclosed CSS value function."),!h&&ce.test(S)){
let q=de(Re(L.nodes)),T=!0,k=!1,U=t=>{T===t&&(k=!0),T=t};for(let t of q)if(t.type==="div")t.value!=="/"&&(k=!0),U(!0);else if(t.type==="word"&&/^[+*\/-]$/.test(
t.value))U(!0);else if(t.type==="word"){let j=t.value.match(/^([*\/])?([+-]?(?:\d*\.)?\d+(?:[a-z%]+)?)([*\/+-])?$/i);j?.[1]&&U(!0),U(!1),j?.[3]&&U(!0)}else U(!1);
q.length?(k||T)&&p("parse-error","error","CSS math group has a missing operand or operator."):p("parse-error","error","Empty CSS math group.");let H=i&&q.some(d)?
m(_):_;C(q,S,H,J,$,M);continue}if(h==="var"){let q=L.nodes.find(k=>k.type==="word");if(q){let k=q.value;if(c.policy.semantic[k]||/^--ui-(p|color|font|text|leading|weight|space|radius|size|border|motion|opacity)-/.
test(k)||!$||M.length>=32||w<=0)g(k,_);else{let U=$(k);!M.length&&!U.complete&&!U.candidates.length&&c.documentProperties&&(U=c.documentProperties(k)),U.complete||
g(k,_);for(let H of U.candidates){if(M.some(G=>G.resolve===H.resolve&&G.name===k)){g(k,_);continue}if(w--<=0){g(k,_);break}let t=z;z=H.root;let j=P,O=x;P=`${j?j+
" -> ":""}${k}=${H.value}`,x||=!!H.fragments,N((0,te.default)(H.value).nodes,S,A,J,H.resolve,[...M,{resolve:H.resolve,name:k}],K),z=t,P=j,x=O}}}else p("parse-er\
ror","error","var() requires a custom property.");let T=L.nodes.findIndex(k=>k.type==="div"&&k.value===",");T>=0&&N(L.nodes.slice(T+1),S||h,A,J,$,M,K);continue}
if(h==="url")continue;if(["rgb","rgba","hsl","hsla","hwb","lab","lch","oklab","oklch","color"].includes(h)){_.includes("color")||p("token-category","error",`${h}\
() color does not match ${o} (${_.join(", ")}).`);let q=L.nodes.findIndex(t=>t.type==="div"&&t.value==="/"),T=L.nodes.map((t,j)=>t.type==="div"&&t.value===","?j:
-1).filter(t=>t>=0),k=q>=0?q:/^(rgba|hsla)$/.test(h)&&T.length?T[T.length-1]:-1,U=k<0?L.nodes:L.nodes.slice(0,k),H=!1;(0,te.default)(te.default.stringify(U)).walk(
t=>{t.type==="function"&&(t.value==="var"||t.value==="env")&&(H=!0),t.type==="word"&&/\$|#\{/.test(t.value)&&(H=!0)}),H||p("literal-token","error",`Concrete ${h}\
() color needs a semantic color token.`),C(U,h,["color"],!1,$,M),k>=0&&C(L.nodes.slice(k+1),h,["opacity"],!1,$,M);continue}if(h==="color-mix"||/^(?:repeating-)?(?:linear|radial|conic)-gradient$/.
test(h)){_.includes("color")||p("token-category","error",`${h}() image/color does not match ${o} (${_.join(", ")}).`);let q=[[]];for(let t of L.nodes)t.type==="\
div"&&t.value===","?q.push([]):q[q.length-1].push(t);let T=t=>t.filter(j=>j.type!=="space"&&j.type!=="comment"),k=t=>{if(!t)return!1;if(t.type==="word")return/^[+-]?(?:\d*\.)?\d+(?:px|rem|em|%|vh|vw|ch|lh)$/.
test(t.value);if(t.type==="function"&&t.value==="var"){let j=t.nodes.find(O=>O.type==="word")?.value;return!!j&&["size","space"].includes(c.policy.semantic[j]?.
category)}return!1},U=0,H=T(q[0])[0];h==="color-mix"?(C(q[0],h,[],!1,$,M),U=1):(H?.type==="word"&&/^(to|in|from|at|circle|ellipse|closest-side|closest-corner|farthest-side|farthest-corner)$/.
test(H.value)||H?.type==="word"&&/^[+-]?(?:\d*\.)?\d+(?:deg|rad|grad|turn)$/.test(H.value)||h.includes("radial")&&q.length>=2&&k(H))&&(C(q[0],h,["size","space"],
!1,$,M),U=1);for(let t=U;t<q.length;t++){let j=T(q[t]);if(h!=="color-mix"&&t>U&&t<q.length-1&&j.length===1&&k(j[0])){C(j,h,["size","space"],!1,$,M);continue}j.length&&
C([j[0]],h,["color"],!1,$,M),C(j.slice(1),h,h==="color-mix"?["opacity"]:["size","space"],!1,$,M)}continue}if(h==="env"){p("unresolved","warning","Environment-de\
pendent CSS value cannot be statically verified.");continue}if(/^(calc|min|max|clamp|round|mod|rem|abs|sign|pow|sqrt|hypot|log|exp|sin|cos|tan|asin|acos|atan|atan2|linear-gradient|radial-gradient|conic-gradient|repeating-linear-gradient|repeating-radial-gradient|color-mix|drop-shadow|blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|translate[xyz3d]*|scale[xyz3d]*|rotate[xyz3d]*|skew[xy]*|matrix(?:3d)?|perspective|inset|circle|ellipse|polygon|rect|fit-content|repeat|minmax|cubic-bezier|steps|linear)$/.
test(h)){let q=h==="drop-shadow"?["size","space","border","color"]:h==="blur"?["size"]:/^(brightness|contrast|grayscale|invert|opacity|saturate|sepia)$/.test(h)?
["opacity"]:_,T=ce.test(h)&&(J||/var\(/.test(te.default.stringify(L.nodes)));N(L.nodes,h,q,T,$,M)}else p("unresolved","warning",`CSS/Sass function ${L.value}() \
cannot be statically resolved.`);continue}let W=L.value.toLowerCase();if(L.type==="string"){L.unclosed&&p("parse-error","error","Unclosed CSS string."),(o==="fo\
nt-family"||o==="font")&&p("literal-token","error","Concrete font family needs a semantic font token.");continue}if(/\$|#\{|\{\{|\$\{/.test(W)){p("unresolved","\
warning","Sass or dynamic CSS value cannot be statically resolved.");continue}if(W.startsWith("--")){g(W,_);continue}E||/^(aspect-ratio|columns|tab-size)$/.test(
o)&&/^[+]?(?:\d*\.)?\d+$/.test(W)||o==="animation"&&!S&&(/^[+]?(?:\d*\.)?\d+$/.test(W)||/^(infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused)$/.
test(W))||/^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/.test(S)&&/^(from|r|g|b|h|s|l|w|a|c|x|y|z|none|srgb|srgb-linear|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz|xyz-d50|xyz-d65)$/.
test(W)||_.length===1&&_[0]==="opacity"&&/^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/.test(S)&&/^(1|100%)$/.test(W)||I.has(W)||/^(?:[+-]?0(?:\.0+)?)(?:[a-z%]+)?$/.
test(W)||b.has(L)||v.full&&W==="100%"&&!S||v.identity&&/^(?:[+]?1(?:\.0+)?|100%)$/.test(W)&&(!S||/^(scale|brightness|contrast|saturate|opacity)/.test(S))||/^[+*/-]$/.
test(W)||o==="flex"&&/^[+-]?(?:\d*\.)?\d+$/.test(W)||/^grid-/.test(o)&&(/^(?:\d*\.)?\d+fr$/.test(W)||S==="repeat"&&/^\d+$/.test(W)||S==="repeat"&&/^(auto-fit|auto-fill)$/.
test(W))||(/gradient$/.test(S)||/^(rotate|skew)/.test(S)||o==="rotate")&&/^[+-]?(?:\d*\.)?\d+(?:deg|rad|grad|turn)$/.test(W)||_.length===1&&_[0]==="opacity"&&W===
"100%"&&(S==="color-mix"||/^(calc|min|max|clamp)$/.test(S)&&J)||J&&ce.test(S)&&/^(?:[*\/])?[+-]?(?:\d*\.)?\d+(?:[*\/+-])?$/.test(W)||S==="color-mix"&&/^(in|srgb|srgb-linear|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch|shorter|longer|increasing|decreasing|hue)$/.
test(W)||/gradient$/.test(S)&&/^(to|in|left|right|top|bottom|circle|ellipse|closest-side|closest-corner|farthest-side|farthest-corner|at|center|srgb|srgb-linear|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch|shorter|longer|increasing|decreasing|hue)$/.
test(W)||Q&&!/^(?:[+-]?(?:\d*\.)?\d+(?:[a-z%]+)?|#[\da-f]+)$/.test(W)&&(o==="transition"&&/^(?:all|opacity|color|background(?:-color)?|border(?:-color)?|transform|width|height|[a-z]+(?:-[a-z]+)+)$/.
test(W)&&!/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end)$/.test(W)||o==="animation"&&!/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end|infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused)$/.
test(W))||p("literal-token","error",`Concrete value ${L.value} in ${o} needs a semantic token or a justified exception.`)}};N(l.nodes,"",v.categories,!1,n,[]);for(let f of y.
values()){let S=Y(s,f.rule,f.severity,f.message,f.rule==="unresolved"?"Review this unresolved value; use an explicit semantic token where possible.":"Use a sema\
ntic token of the matching category, or record a narrow reasoned exception.",u+(f.alias?" :: "+f.alias:""));if(f.root&&f.severity==="error"&&(S.document_root=f.
root),f.severity!=="error"){c.emit(S);continue}let A=f.alias?f.message.slice(0,-(f.alias.length+6)):f.message;c.emit((0,se.withBaselineSubject)(S,"CSS declarati\
on",o,ie(e),ie(A),ie(f.alias??"")))}}var We=()=>({anchors:[],terminal:[],required:[],wildcard:!0,excluded:[],selector:"",conditions:[],simple:!1,controlled:!1,subjectKnown:!1});
function ue(r){if(!r)return[We()];try{let e=[];(0,be.default)(s=>{for(let c of s.nodes){let n=[],o=[],a=[],R=[],E=[],v=!1,u=!1,y=[],z=[],P=!1,x=r.parent?.type!==
"rule",p=r.parent?.type!=="rule",l,I,Q=()=>{a=o,E=R,u=v,z=y,n.push(...o),o.length!==1&&(x=!1),I=l,o=[],R=[],v=!1,y=[],l=void 0};for(let g of c.nodes)if(g.type===
"combinator")Q(),p=!1,/^\s*$|^\s*>\s*$/.test(g.value)||(x=!1);else if(g.type==="class"||g.type==="id"||g.type==="tag"){let b=`${g.type}:${g.value}`;o.push(b),R.
push(b),g.type==="tag"&&g.namespace&&(x=!1,p=!1)}else if(g.type==="pseudo")if((g.value.startsWith("::")||/^:(before|after|first-line|first-letter)$/i.test(g.value))&&
(l=g.value.toLowerCase().replace(/^:(?!:)/,"::")),g.value===":host"){if(o.push(":host"),R.push(":host"),g.nodes?.length&&(P=!0,p=!1),g.nodes?.length===1&&g.nodes[0].
nodes.every(b=>["class","id","tag","attribute","comment"].includes(b.type))){for(let b of g.nodes[0].nodes)if(b.type==="class"||b.type==="id"||b.type==="tag"){let i=`${b.
type}:${b.value}`;o.push(i),R.push(i)}}g.nodes?.some(b=>b.nodes.some(i=>i.type!=="attribute"))&&(x=!1)}else{if(P=!0,g.value===":not"){(g.nodes?.length!==1||g.nodes[0].
nodes.length!==1||!["class","id","tag"].includes(g.nodes[0].nodes[0].type))&&(p=!1);for(let b of g.nodes??[])if(b.nodes.length===1){let i=b.nodes[0];(i.type==="\
class"||i.type==="id"||i.type==="tag")&&y.push(`${i.type}:${i.value}`),i.type==="tag"&&i.namespace&&(p=!1)}}else if(g.nodes?.length){p=!1,g.walk(b=>{(b.type==="\
class"||b.type==="id"||b.type==="tag")&&o.push(`${b.type}:${b.value}`)});for(let b of g.nodes)b.nodes.some(i=>i.type==="class"||i.type==="id"||i.type==="tag")||
(v=!0)}g.nodes?.length&&(g.value!==":not"||g.nodes.some(b=>b.nodes.some(i=>i.type!=="attribute")))&&(x=!1)}else g.type==="attribute"?(P=!0,p=!1):g.type!=="comme\
nt"&&(x=!1,p=!1);Q(),e.push({anchors:n,terminal:a,required:E,wildcard:u,excluded:z,selector:c.toString(),conditions:[],simple:n.length===1&&!P,controlled:x,subjectKnown:p,
pseudoElement:I})}}).processSync(r.selector);for(let s=r.parent;s;s=s.parent)if(s.type==="atrule"){let c=s;for(let n of e)/^(media|container|supports|layer)$/.test(
c.name)||(n.controlled=!1),c.name!=="layer"&&n.conditions.push(`${c.name}:${c.params}`)}return e}catch{return[We()]}}function Ee(r,e,s,c,n="all"){let o=new Map,
a=i=>{let d=o.get(i);return d||(d=ue(re.default.rule({selector:i})),o.set(i,d)),d},R=new Map,E=(i,d)=>i.walkDecls(m=>{if(!m.prop.startsWith("--"))return;for(let C=m.
parent;C;C=C.parent)if(C.type==="atrule"&&/^(mixin|function)$/.test(C.name))return;let w=ue(m.parent?.type==="rule"?m.parent:void 0),N=R.get(m.prop)??[];N.push(
{value:m.value,scopes:w,candidateOnly:d}),R.set(m.prop,N)});E(r,!1);for(let i of e.siblingStyles??[])try{E(i.scss?pe.default.parse(i.css):re.default.parse(i.css),
!0)}catch{}let v=new Set(e.registeredCustomProperties);r.walkAtRules("property",i=>{v.add(i.params.trim())});let u=i=>({subjectSelectors:i.selectors,partialSubject:!0,
subjectClassesUnknown:i.subjectClassesUnknown,subjectIdUnknown:i.subjectIdUnknown,subjectOptionalSelectors:i.subjectOptionalSelectors}),y=(i,d)=>!!i.subjectClassesUnknown&&
d.startsWith("class:")||!!i.subjectIdUnknown&&d.startsWith("id:")||!!i.subjectOptionalSelectors?.some(m=>a(m).some(w=>w.terminal.includes(d))),z=(i,d)=>{let m=i.
subjectSelectors;if(!m)return!0;if(!d.subjectKnown&&!i.partialSubject)return!1;let w=new Set(m.flatMap(C=>a(C).flatMap(f=>f.terminal))),N=C=>y(i,C);return d.required.
every(C=>N(C)||w.has(C))&&!d.excluded.some(C=>!N(C)&&w.has(C))},P=(i,d)=>{let m=i.selector;return!z(i,d)||!d.controlled?!1:m===":host"?!!e.componentStyles&&d.anchors.
length===1&&d.terminal[0]===":host":m===d.selector&&d.simple},x=(i,d)=>{let m=i.selector;if(!z(i,d))return!1;if(m===":host")return e.componentStyles?!0:i.origin?.
host?z(u(i.origin),d)||!!e.nativeSubjects?.some(N=>!N.hostDetached&&N.applicationId===i.applicationId&&z(u(N),d)):!1;if((i.partialSubject||i.subjectClassesUnknown||
i.subjectIdUnknown||i.subjectOptionalSelectors?.length)&&(d.anchors.some(C=>y(i,C))||!d.required.length))return!0;let w=a(m);return w.length===1&&w[0].simple&&w[0].
controlled&&w[0].terminal.some(N=>d.anchors.includes(N)||d.wildcard&&!d.required.length)},p=new WeakMap,l=1,I=i=>{if(!i)return 0;let d=p.get(i);return d||(d=l++,
p.set(i,d)),d},Q=new Map,g=new Map,b=(i,d,m,w,N="all")=>{let C=`${I(w)}:${I(d)}:${I(m)}:${N}:${JSON.stringify(i)}`,f=Q.get(C);if(f)return f;let S=$=>{let M=(e.scopedCustomProperties??
[]).filter(t=>(N!=="own"||!t.incomingHost)&&(!w||!t.applicationId||t.applicationId===w)),V=d&&e.nativeSubjects?.find(t=>t.subjectId===d&&(!w||t.applicationId===
w)),B=e.hostSubjects?.find(t=>t.applicationId===w),L=m&&w&&B?B:m,K=L?u(L):d&&(M.find(t=>t.subjectId===d&&!t.inherited&&t.partialSubject)??M.find(t=>t.subjectId===
d&&!t.inherited)??(V?u(V):void 0));g.has(w)||g.set(w,{selectors:[":host"],host:!0,applicationId:w});let _=B??m??g.get(w),W=R.get($)??[],h=[],q=new Map,T=e.customPropertyWrites!==
void 0&&e.customPropertyWrites!=="unknown",k=!s&&i.every(t=>t.controlled)&&T&&!v.has($),U=L?i.some(t=>z(u(L),t)):V?i.some(t=>z(u(V),t)):!!B&&i.some(t=>z(u(B),t)||
e.nativeSubjects?.some(j=>!j.hostDetached&&j.applicationId===w&&z(u(j),t)));if((V?.untrackedSupply||B?.untrackedSupply&&!V?.hostDetached&&U)&&(k=!1),N!=="own"&&
B?.supply&&!V?.hostDetached&&U&&!(v.has($)&&(d||i.every(t=>!!t.pseudoElement)))){let t=B.supply($);h.push(...t.candidates),t.candidates.length&&(k=!1)}if(N==="a\
ll"&&V?.sameHost&&U&&!(v.has($)&&i.every(t=>!!t.pseudoElement))){let t=V.sameHost($);h.push(...t.candidates),t.candidates.length&&(k=!1)}if(N==="all"&&V&&!V.hostDetached&&
!v.has($)){let t=e.hostInheritance?.get(V)?.($);t?.candidates.length&&(h.push(...t.candidates),k=!1)}if(!v.has($))for(let t of V?.nativeAncestors??[]){t.untrackedSupply&&
(k=!1);let j=t.sameHost?.($);j?.candidates.length&&(h.push(...j.candidates),k=!1);for(let O of W)for(let G of O.scopes)!G.subjectKnown||G.pseudoElement||G.terminal.
includes(":host")||!z(u(t),G)||(h.push({value:O.value,resolve:b([G],t.subjectId,void 0,t.applicationId)}),k=!1);for(let O of M)if(O.name===$&&O.subjectId===t.subjectId&&
!O.inherited){for(let G of O.values)h.push({value:G,resolve:b(t.selectors.flatMap(a),t.subjectId,void 0,t.applicationId),fragments:!!O.fragments&&!O.wholeValues?.
includes(G)});k=!1}}let H=new Set;for(let t of i){let j=M.filter(D=>D.name===$&&(m?D.selector===":host":!d||D.subjectId===d||D.selector===":host"&&!V?.hostDetached)),
O=j.filter(D=>P(D,t)),G=O.length>0&&O.every(D=>D.complete&&D.values.length>0&&D.values.every(Z=>!!Z.trim()&&!me.has(Z.trim().toLowerCase())));for(let D of j){let Z=!!m||
!d&&(t.terminal.includes(":host")||!e.componentStyles&&!!D.origin?.host&&z(u(D.origin),t));!((D.inherited||t.pseudoElement||D.selector===":host"&&!Z)&&v.has($))&&
x(D,t)&&H.add(D)}(O.length&&!G||T&&e.customPropertyWrites!=="unknown"&&e.customPropertyWrites?.has($)&&!G)&&(k=!1);let ye=G;for(let D of W){let Z=!1;for(let F of D.
scopes){if(!e.componentStyles&&F.terminal.includes(":host"))continue;let oe=!!e.componentStyles&&F.terminal.includes(":host")&&!t.terminal.includes(":host");if(oe&&
V?.hostDetached||e.componentStyles&&m&&!F.terminal.includes(":host")||D.candidateOnly&&e.componentStyles&&!K&&!t.terminal.includes(":host")&&!oe||F.pseudoElement&&
F.pseudoElement!==t.pseudoElement||!F.pseudoElement&&t.pseudoElement&&v.has($)||oe&&v.has($))continue;F.controlled||(k=!1);let Ae=t.simple&&F.excluded.some(ee=>t.
terminal.includes(ee)),we=F.required.length?F.required:F.terminal;if(oe&&B?z(u(B),F):K?oe||z({...K,partialSubject:!0},F):!Ae&&(!F.required.length&&F.wildcard||!we.
length||we.some(ee=>ee===":host"?e.componentStyles:t.anchors.includes(ee)))){Z=!0;let ee=q.get(D)??new Set;ee.add(F),q.set(D,ee);let qe=F.conditions.every(ge=>t.
conditions.includes(ge)),Me=!!K&&[...F.required,...F.excluded].some(ge=>y(K,ge)),Ve=!K||!oe&&!Me&&z({...K,partialSubject:!1,subjectClassesUnknown:!1,subjectIdUnknown:!1,
subjectOptionalSelectors:[]},F);!D.candidateOnly&&F.controlled&&qe&&Ve&&(F.simple||F.selector===t.selector)&&(ye=!0)}}Z&&me.has(D.value.trim().toLowerCase())&&(k=
!1)}ye||(k=!1)}for(let[t,j]of q)if(d)for(let O of j)h.push({value:t.value,resolve:b([O],O.terminal.includes(":host")?void 0:d,O.terminal.includes(":host")?_:m,w)});else
h.push({value:t.value,resolve:b([...j],void 0,m,w)});for(let t of H)for(let j of t.values){let O=t.origin?t.origin.selectors.flatMap(a):i;h.push({value:j,resolve:b(
O,t.origin?t.origin.subjectId:t.subjectId??d,t.origin?t.origin.host?t.origin:void 0:m,t.origin?.applicationId??t.applicationId??w),fragments:!!t.fragments&&!t.wholeValues?.
includes(j)})}if(!(v.has($)&&i.every(t=>t.pseudoElement)))for(let t of e.customPropertyValues?.get($)??[])h.push({value:t,resolve:b(i,d,m,w)});return{complete:k,
candidates:h}},A=new Set,J=$=>{if(A.has($))return{complete:!1,candidates:[]};A.add($);try{return S($)}finally{A.delete($)}};return Q.set(C,J),J};return i=>{if(c)
return b(i,c.subjectId,c.host?c:void 0,c.applicationId,n);if(!e.hostSubjects?.length)return b(i);let d=e.hostSubjects.flatMap(m=>i.flatMap(w=>{if(e.componentStyles&&
w.terminal.includes(":host"))return[b([w],void 0,m,m.applicationId)];let C=(e.nativeSubjects?.filter(f=>f.applicationId===m.applicationId&&z(u(f),w))??[]).map(f=>b(
[w],f.subjectId,void 0,m.applicationId));return e.componentStyles&&C.length||!e.componentStyles&&e.hostConsumers&&!e.hostConsumers.has(m)?C:!e.componentStyles&&
C.length?[b([w],void 0,void 0,m.applicationId),...C]:[b([w],void 0,void 0,m.applicationId)]}));return m=>{let w=d.map(N=>N(m));return{complete:w.length>0&&w.every(
N=>N.complete),candidates:w.flatMap(N=>N.candidates)}}}}function Te(r,e,s="all"){let c=e.selectors.flatMap(n=>ue(re.default.rule({selector:n})));return Ee(re.default.
root(),r,!1,e,s)(c)}function ie(r){return(0,te.default)(r).walk(e=>{if(e.type==="function"&&e.value.toLowerCase()==="selector")return!1;if(e.type==="function"&&
e.value.toLowerCase()==="style"){e.before="",e.after="";let s=e.nodes.find(c=>c.type==="div"&&c.value===":");return s?.type==="div"&&(s.before="",s.after=""),!1}
e.type==="space"&&(e.value=" "),(e.type==="function"||e.type==="div")&&(e.before="",e.after="")}).toString().trim()}function Pe(r){let e=[];for(let s=r.parent;s;s=
s.parent)if(s.type==="rule"&&e.push(JSON.stringify(["selector",s.selector])),s.type==="atrule"){let c=s,n=/^(media|container)$/i.test(c.name)?ie(c.params):c.params;
e.push(JSON.stringify(["at-rule",c.name,n]))}return["Stylesheet",...e.reverse()]}function Je(r){if(r.parent?.type!=="rule"||!/^(?:1px|-1px|inset\(50%\))$/.test(
r.value))return!1;let e=new Map;for(let o of r.parent.nodes){if(o.type==="comment")continue;if(o.type!=="decl")return!1;let a=o.prop.toLowerCase();if(e.has(a)||
/^(?:all|overflow-.+|white-space-.+|text-wrap.*)$/.test(a))return!1;e.set(a,o.value)}let s=(o,a)=>e.get(o)===a,c=s("width","1px")&&s("height","1px"),n=s("inline\
-size","1px")&&s("block-size","1px");return!(c||n)||!s("position","absolute")||!s("overflow","hidden")||!s("clip-path","inset(50%)")||!s("white-space","nowrap")?
!1:c&&/^(width|height)$/.test(r.prop)||n&&/^(inline-size|block-size)$/.test(r.prop)||r.prop==="clip-path"||r.prop==="margin"&&r.value==="-1px"}function Ge(r,e,s,c=!1){
try{let n=c?pe.default.parse(r):re.default.parse(r),o=Ee(n,s,c);n.walkAtRules(a=>{if(/^(media|container)$/.test(a.name)){let R=`@${a.name} ${a.params}`,E={...e,
offset:e.offset+(a.source?.start?.offset??0)};if(/\$|#\{/.test(a.params))s.emit(Y(E,"unresolved","warning","Dynamic query threshold cannot be resolved without S\
ass expansion.","Review compiled queries separately.",R));else if(/[+-]?(?:\d*\.)?\d+(?:px|em|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc)\b/i.test(a.params)){let v=Y(E,
"literal-token","error","Fixed query dimensions need an explicit geometry exception.","Record a narrow exception explaining the responsive threshold.",R),u=(0,se.withBaselineSubject)(
v,"CSS at-rule",a.name,ie(a.params));s.emit((0,se.withBaselineContext)(u,...Pe(a)))}}if(/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.
test(a.name)&&(c||/\$|#\{/.test(a.params))){let R=a.source?.start?.offset??0;s.emit(Y({...e,offset:e.offset+R},"unresolved","warning",`Sass @${a.name} requires \
expansion; its resulting declarations are unverified.`,"Review compiled styles separately or replace with statically inspectable declarations.",a.toString()))}}),
n.walkDecls(a=>{if(c&&a.prop.startsWith("$")){s.emit(Y({...e,offset:e.offset+(a.source?.start?.offset??0)},"unresolved","warning","Sass variable requires expans\
ion before its use can be verified.","Review compiled styles separately.",a.toString()));return}let R=a.source?.start?.offset??0;a.prop.startsWith("--")&&s.recordProperty?.(
a.prop,e.file);let E=a.parent?.type==="rule"?a.parent.selector:void 0;if(Je(a)){s.checked();return}let v=E?`${E}{${a.toString()}}`:a.toString(),u=`${a.prop}:${a.
value} :: `,y={...s,emit:z=>{let P={...z,source:v+(z.source.startsWith(u)?" :: "+z.source.slice(u.length):"")};s.emit(z.severity==="error"?(0,se.withBaselineContext)(
P,...Pe(a)):P)}};ne(a.prop,a.value,{...e,offset:e.offset+R},y,o(ue(a.parent?.type==="rule"?a.parent:void 0)))})}catch(n){let o=n,R=r.split(`
`).slice(0,Math.max(0,(o.line??1)-1)).reduce((E,v)=>E+v.length+1,0)+(o.column??1)-1;s.emit(Y({...e,offset:e.offset+R},"parse-error","error",o.reason??o.message??
"Cannot parse CSS.","Repair CSS syntax before rerunning the check.",r))}}function Qe(r){let e=0,s=0;for(let c=0;c<r.length;c++)r[c]==="["||r[c]==="("?e++:r[c]===
"]"||r[c]===")"?e--:r[c]===":"&&e===0&&(s=c+1);return r.slice(s).replace(/^!/,"").replace(/!$/,"")}var fe={"sr-only":["width","1px"],border:["border-width","1px"],
ring:["border-width","1px"],outline:["border-width","1px"],rounded:["border-radius","default"],shadow:["box-shadow","default"],blur:["filter","default"],"backdr\
op-blur":["filter","default"]};for(let r of["grayscale","invert","sepia","backdrop-grayscale","backdrop-invert","backdrop-sepia"])fe[r]=[r.startsWith("backdrop-")?
"backdrop-filter":"filter",`${r.replace(/^backdrop-/,"")}(1)`];function Ne(){let r={p:"padding",px:"padding-inline",py:"padding-block",pt:"padding-top",pr:"padd\
ing-right",pb:"padding-bottom",pl:"padding-left",ps:"padding-inline-start",pe:"padding-inline-end",m:"margin",mx:"margin-inline",my:"margin-block",mt:"margin-to\
p",mr:"margin-right",mb:"margin-bottom",ml:"margin-left",ms:"margin-inline-start",me:"margin-inline-end",gap:"gap","gap-x":"column-gap","gap-y":"row-gap","space\
-x":"margin-inline","space-y":"margin-block",w:"width",h:"height",size:"width","min-w":"min-width","min-h":"min-height","max-w":"max-width","max-h":"max-height",
basis:"flex-basis",inset:"inset","inset-x":"inset-inline","inset-y":"inset-block",top:"top",right:"right",bottom:"bottom",left:"left",start:"inset-inline-start",
end:"inset-inline-end",leading:"line-height",tracking:"letter-spacing",opacity:"opacity",duration:"transition-duration",delay:"transition-delay",ease:"transitio\
n-timing-function",animate:"animation",transition:"transition",fill:"fill",stroke:"stroke",accent:"accent-color",caret:"caret-color",decoration:"text-decoration\
-color","underline-offset":"text-underline-offset","translate-x":"translate","translate-y":"translate",scale:"scale",rotate:"rotate",blur:"filter","backdrop-blu\
r":"backdrop-filter",brightness:"filter",contrast:"filter",saturate:"filter"};Object.assign(r,{"grid-cols":"grid-template-columns","grid-rows":"grid-template-ro\
ws","auto-cols":"grid-auto-columns","auto-rows":"grid-auto-rows","bg-size":"background-size","bg-position":"background-position"});for(let[s,c]of Object.entries(
{"scroll-p":"scroll-padding","scroll-px":"scroll-padding-inline","scroll-py":"scroll-padding-block","scroll-pt":"scroll-padding-top","scroll-pr":"scroll-padding\
-right","scroll-pb":"scroll-padding-bottom","scroll-pl":"scroll-padding-left","scroll-m":"scroll-margin","scroll-mx":"scroll-margin-inline","scroll-my":"scroll-\
margin-block","scroll-mt":"scroll-margin-top","scroll-mr":"scroll-margin-right","scroll-mb":"scroll-margin-bottom","scroll-ml":"scroll-margin-left","border-spac\
ing":"border-spacing","border-spacing-x":"border-spacing-x","border-spacing-y":"border-spacing-y"}))r[s]=c;let e=[...Object.keys(r),"from","via","to","bg","text",
"font","shadow","rounded","rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-es","rounded-ee","rounded-t\
l","rounded-tr","rounded-bl","rounded-br","border","border-x","border-y","border-t","border-r","border-b","border-l","border-s","border-e","divide","divide-x","\
divide-y","ring-offset","ring","outline-offset","outline"];Object.assign(r,{block:"block-size",inline:"inline-size","min-inline":"min-inline-size","max-inline":"\
max-inline-size","min-block":"min-block-size","max-block":"max-block-size",flex:"flex",aspect:"aspect-ratio",object:"object-position",placeholder:"color",filter:"\
filter","backdrop-filter":"backdrop-filter",columns:"columns",tab:"tab-size",zoom:"zoom",align:"vertical-align","list-image":"list-style-image","scrollbar-thumb":"\
scrollbar-color","scrollbar-track":"scrollbar-color",mask:"mask-image","mask-size":"mask-size","mask-position":"mask-position",pbs:"padding-block-start",pbe:"pa\
dding-block-end",mbs:"margin-block-start",mbe:"margin-block-end","inset-s":"inset-inline-start","inset-e":"inset-inline-end","inset-bs":"inset-block-start","ins\
et-be":"inset-block-end",translate:"translate","translate-z":"translate",perspective:"perspective",transform:"transform",origin:"transform-origin","perspective-\
origin":"perspective-origin","object-position":"object-position",indent:"text-indent","scale-x":"scale","scale-y":"scale","scale-z":"scale","rotate-x":"rotate",
"rotate-y":"rotate","rotate-z":"rotate",skew:"transform","skew-x":"transform","skew-y":"transform","drop-shadow":"filter","text-shadow":"text-shadow","inset-sha\
dow":"box-shadow","inset-ring":"outline-width"});for(let[s,c]of Object.entries({s:"inline-start",e:"inline-end",bs:"block-start",be:"block-end"}))r[`scroll-p${s}`]=
`scroll-padding-${c}`,r[`scroll-m${s}`]=`scroll-margin-${c}`;for(let s of["brightness","contrast","grayscale","hue-rotate","invert","opacity","saturate","sepia",
"blur"])s!=="opacity"&&(r[s]="filter"),r[`backdrop-${s}`]="backdrop-filter";for(let s of["x","y","t","r","b","l"])for(let c of["from","to"])r[`mask-${s}-${c}`]=
"mask-position";return r["mask-radial-at"]="mask-position",e.push(...Object.keys(r),"border-bs","border-be","divide-bs","divide-be"),{mapping:r,prefixes:e}}function Xe(){
return[...Object.keys(fe),...Ne().prefixes]}function Ye(r){if(r==="sr-only")return fe[r];let e=/^\[([\w-]+):(.+)\]$/.exec(r);if(e)return[e[1],e[2].replace(/_/g,
" ")];let s=/^-?(bg|mask)-(linear|radial|conic)(?:-(.+))?$/.exec(r);if(s){let[,I,Q,g]=s;if(I==="mask"&&/^(from|to)(?:-|$)/.test(g??"")){let d=g.replace(/^(from|to)-/,
""),m=/^[[(]([a-z-]+):/.exec(d)?.[1],w=d.startsWith("(")?`var(${d.slice(1,-1).replace(/^[a-z-]+:/,"")})`:d.startsWith("[")?d.slice(1,-1).replace(/^[a-z-]+:/,"").
replace(/_/g," "):d;return[m==="color"?"color":"mask-position",w]}if(I==="mask"&&Q==="radial"&&g){if(["circle","ellipse"].includes(g))return;let d=g.startsWith(
"at-"),m=d?g.slice(3):g,w=m.startsWith("(")?`var(${m.slice(1,-1).replace(/^[a-z-]+:/,"")})`:m.startsWith("[")?m.slice(1,-1).replace(/^[a-z-]+:/,"").replace(/_/g,
" "):m;return[d?"mask-position":"mask-size",w]}let b=I==="mask"?"mask-image":"background-image",i=`${Q}-gradient`;return g?.startsWith("[")&&g.endsWith("]")?[b,
`${i}(${g.slice(1,-1).replace(/_/g," ")})`]:g?.startsWith("(")&&g.endsWith(")")?[b,`${i}(var(${g.slice(1,-1)}))`]:Q==="linear"&&/^to-(t|tr|r|br|b|bl|l|tl)$/.test(
g??"")?[b,`linear-gradient(to ${{t:"top",tr:"top right",r:"right",br:"bottom right",b:"bottom",bl:"bottom left",l:"left",tl:"top left"}[g.slice(3)]})`]:/^\d+(?:\.\d+)?$/.
test(g??"")?[b,`${i}(${r.startsWith("-")?"-":""}${g}deg)`]:g?[b,`${i}(${g})`]:[b,`${i}(transparent)`]}let c=/^-?([a-z][a-z-]*?)-(.+)$/.exec(r);if(!c)return fe[r];
let[,n,o]=c,{mapping:a,prefixes:R}=Ne(),E=r.replace(/^-/,""),v=R.sort((I,Q)=>Q.length-I.length).find(I=>E.startsWith(`${I}-`));v&&(n=v,o=E.slice(v.length+1));let u=/^[[(]([a-z-]+):/.
exec(o)?.[1],y=o.startsWith("[")&&o.endsWith("]")?o.slice(1,-1).replace(/_/g," ").replace(/^[a-z-]+:/,""):void 0,z=y!==void 0&&!y.startsWith("var(")&&/\b(?:calc|min|max|clamp|mod|rem|sin|cos|tan|asin|acos|atan|atan2|pow|sqrt|hypot|log|exp|round)\(/.
test(y),P=z||y!==void 0&&/^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:cm|mm|Q|in|pc|pt|px|em|ex|ch|rem|lh|rlh|vw|vh|vmin|vmax|vb|vi|svw|svh|lvw|lvh|dvw|dvh|cqw|cqh|cqi|cqb|cqmin|cqmax)$/.
test(y),x=y!==void 0&&/^[+-]?(?:\d*\.)?\d+%$/.test(y),p=a[n];if(n==="decoration"&&(p=u?["length","number"].includes(u)?"text-decoration-thickness":"text-decorat\
ion-color":P||/^(?:\d|\[\d|auto$|from-font$)/.test(o)?"text-decoration-thickness":"text-decoration-color"),n==="stroke"&&(p=u?["length","number","percentage"].includes(
u)?"stroke-width":"stroke":P||x||/^\d|^\[\d/.test(o)?"stroke-width":"stroke"),/^mask-[xytblr]-(from|to)$/.test(n)&&u==="color"&&(p="color"),/^(from|via|to)$/.test(
n)&&(p=u?["length","percentage"].includes(u)?"background-position":"background-color":P||x?"background-position":"background-color"),n==="bg"){if(/^(auto|cover|contain)$/.
test(o))return["background-size",o];if(/^(fixed|local|scroll|clip-|origin-|repeat|no-repeat|gradient-to-|center|top|bottom|left|right|none)/.test(o))return;p=u?
{image:"background-image",length:"background-size",size:"background-size","bg-size":"background-size",percentage:"background-position",position:"background-posi\
tion"}[u]??"background-color":/^\[(?:repeating-)?(?:linear|radial|conic)-gradient\(|^\[url\(/.test(o)?"background-image":P||x?"background-position":"background-\
color"}if(n==="text"){if(/^(left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)$/.test(o))return;p=u?["length","percentage","absolute-\
size","relative-size"].includes(u)?"font-size":"color":/^(?:size-|xs(?:\/|$)|sm(?:\/|$)|base(?:\/|$)|lg(?:\/|$)|[2-9]?xl(?:\/|$))/.test(o)||P||x||y!==void 0&&/^(xx?-small|small|medium|large|xx?-large|xxx-large|larger|smaller)$/.
test(y)?"font-size":"color"}if(n==="font"&&(p=u?["family-name","generic-name"].includes(u)?"font-family":"font-weight":/^(family-|sans$|serif$|mono$)/.test(o)||
y!==void 0&&!y.startsWith("var(")&&!z&&!/^[\d.]/.test(y)?"font-family":"font-weight"),/^rounded(?:-(?:s|e|t|r|b|l|ss|se|es|ee|tl|tr|bl|br))?$/.test(n)&&(p="bord\
er-radius"),/^divide-(x|y)$/.test(n)&&o==="reverse"||n==="ring"&&o==="inset")return;if(/^(?:border|divide)(?:-(?:x|y|t|r|b|l|s|e|bs|be))?$/.test(n)){if(he.includes(
o))return;p=u?u==="length"?"border-width":"border-color":P||/^(?:\d+|\[\d.*\])$/.test(o)?"border-width":"border-color"}if(/^(ring|ring-offset|outline|outline-offset)$/.
test(n)){if(he.includes(o))return;p=n==="outline-offset"?"outline-width":u?u==="length"?"outline-width":"outline-color":P||/^(?:\d+|\[\d.*\])$/.test(o)?"outline\
-width":"outline-color"}if(["shadow","text-shadow","inset-shadow","drop-shadow"].includes(n)&&u==="color"&&(p="color"),n==="inset-ring"&&u==="color"&&(p="outlin\
e-color"),!p)return;let l=o;if(l.startsWith("[")&&l.endsWith("]")?l=l.slice(1,-1).replace(/_/g," ").replace(/^(color|length|number|percentage|family-name|generic-name|absolute-size|relative-size|image|url|size|bg-size|position):/,
""):l.startsWith("(")&&l.endsWith(")")?l=`var(${l.slice(1,-1).replace(/^(color|length|number|percentage|family-name|generic-name|absolute-size|relative-size|image|url|size|bg-size|position):/,
"")})`:/^color-/.test(l)?l=`var(--ui-color-${l.slice(6)})`:/^size-/.test(l)?l=`var(--ui-${p==="font-size"?"text":"size"}-${l.slice(5)})`:n==="font"&&l.startsWith(
"family-")?l=`var(--ui-font-${l.slice(7)})`:n==="font"&&l.startsWith("weight-")?l=`var(--ui-weight-${l.slice(7)})`:/^(p(?:[xytrblse]|bs|be)?|m(?:[xytrblse]|bs|be)?|gap(?:-[xy])?|space-[xy]|scroll-[pm](?:[xytrblse]|bs|be)?|border-spacing(?:-[xy])?)$/.
test(n)&&!/^\d|auto$/.test(l)?l=`var(--ui-space-${l})`:n==="leading"&&!/^\d|none$|tight$|snug$|normal$|relaxed$|loose$/.test(l)?l=`var(--ui-leading-${l})`:n.startsWith(
"rounded")&&!/^(none|sm|md|lg|xl|[2-4]xl|full)$/.test(l)&&(l=`var(--ui-radius-${l})`),/^grid-(cols|rows)$/.test(n)&&/^\d+$/.test(l)&&(l=`repeat(${l},minmax(0,1f\
r))`),/^auto-(cols|rows)$/.test(n)&&l==="fr"&&(l="minmax(0,1fr)"),/^auto-(cols|rows)$/.test(n)&&l==="min"&&(l="min-content"),/^auto-(cols|rows)$/.test(n)&&l==="\
max"&&(l="max-content"),n==="aspect"&&l==="square"&&(l="1/1"),n==="aspect"&&l==="video"&&(l="16/9"),l==="full"&&/^(width|height|.*-width|.*-height)$/.test(p)&&(l=
"100%"),l==="min"&&/width|height/.test(p)&&(l="min-content"),l==="max"&&/width|height/.test(p)&&(l="max-content"),l==="fit"&&/width|height/.test(p)&&(l="fit-con\
tent"),l==="none"&&p==="border-radius"&&(l="0"),p==="opacity"&&l==="100"&&(l="1"),/^scale(?:-[xyz])?$/.test(n)&&/^\d+(?:\.\d+)?$/.test(l)&&(l=String(Number(l)/100)),
/^(rotate(?:-[xyz])?|skew(?:-[xy])?|hue-rotate|backdrop-hue-rotate)$/.test(n)&&/^\d+(?:\.\d+)?$/.test(l)&&(l+="deg"),/^skew(?:-[xy])?$/.test(n)&&(l=`${n==="skew\
-x"?"skewX":n==="skew-y"?"skewY":"skew"}(${l})`),n!=="opacity"&&!(n==="drop-shadow"&&u==="color")&&/^(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(n)){let I=n.replace(/^backdrop-/,"");I!=="blur"&&I!=="drop-shadow"&&I!=="hue-rotate"&&/^\d+(?:\.\d+)?$/.test(l)&&(l=String(Number(l)/100)),l=`${I}(${l})`}return r.
startsWith("-")&&(l=`calc(-1 * ${l})`),[p,l]}function Ze(r,e,s,c){for(let n of r.matchAll(/\S+/g)){let o=n[0],a={...e,offset:e.offset+(n.index??0)};if(c?.has(o))
continue;let R=Qe(o),E=new Set,v=x=>{E.has(x.rule)||(E.add(x.rule),s.emit((0,se.withBaselineSubject)({...x,source:o},"CSS utility",o)))},u=0,y=0;for(let x=0;x<o.
length;x++){let p=o[x];if(p==="["||p==="(")u++;else if(p==="]"||p===")")u--;else if(p===":"&&u===0){let l=o.slice(y,x);for(let I of s.utilities?.variantThresholds(
l)??[])ne("width",I,a,{...s,emit:v});y=x+1}}let z;try{z=s.utilities?.(R)}catch(x){v(Y(a,"parse-error","error",`Cannot parse utility: ${x instanceof Error?x.message:
String(x)}`,"Repair the utility syntax before rerunning the check.",o));continue}if(z){for(let[x,p]of z)ne(x,p,a,{...s,emit:v});continue}let P=Ye(R.replace(/\/(\d+|\[.+\])$/,
""));if(P){ne(P[0],P[1],a,{...s,emit:v});let x=/\/(\d+|\[.+\])$/.exec(R);x&&ne(P[0]==="font-size"?"line-height":"opacity",P[0]==="font-size"?x[1].replace(/^\[|\]$/g,
""):/^\d+$/.test(x[1])?String(Number(x[1])/100):x[1].replace(/^\[|\]$/g,""),a,{...s,emit:v})}}}function et(r,e=!1){let s=new Set;try{(e?pe.default.parse(r):re.default.
parse(r)).walkRules(n=>{let o=n;for(;o;){if(o.type==="rule"){let a=o.selector;if(/\$|#\{/.test(a)||e&&a.includes("&"))return}if(e&&o.type==="atrule"){let a=o;if(/^(mixin|function|if|else|for|each|while)$/.
test(a.name)||/\$|#\{/.test(a.params))return}o=o.parent}try{(0,be.default)(a=>{a.walkClasses(R=>{s.add(R.value)})}).processSync(n.selector)}catch{}})}catch{}return s}0&&(module.exports={checkCSS,checkClasses,checkStyle,collectLocalClasses,customPropertyResolver,diagnostic,fallbackUtilityRoots});
