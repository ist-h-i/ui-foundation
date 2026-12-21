"use strict";var Ue=Object.create;var ae=Object.defineProperty;var De=Object.getOwnPropertyDescriptor;var Ie=Object.getOwnPropertyNames;var Oe=Object.getPrototypeOf,Fe=Object.prototype.hasOwnProperty;var $e=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(r){throw e=0,r}},He=(t,e)=>{for(var r in e)ae(t,r,{get:e[r],enumerable:!0})},ke=(t,e,r,c)=>{
if(e&&typeof e=="object"||typeof e=="function")for(let n of Ie(e))!Fe.call(t,n)&&n!==r&&ae(t,n,{get:()=>e[n],enumerable:!(c=De(e,n))||c.enumerable});return t};var le=(t,e,r)=>(r=t!=null?Ue(Oe(t)):{},ke(e||!t||!t.__esModule?ae(r,"default",{value:t,enumerable:!0}):r,t)),Ke=t=>ke(ae({},"__esModule",{value:!0}),t);var xe=$e((ot,Se)=>{Se.exports=require("./vendor/postcss.cjs").postcss});var Ce=$e((nt,ze)=>{ze.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var tt={};He(tt,{checkCSS:()=>Ge,checkClasses:()=>Ze,checkStyle:()=>ne,collectLocalClasses:()=>et,customPropertyResolver:()=>Te,diagnostic:()=>Y,fallbackUtilityRoots:()=>Xe});
module.exports=Ke(tt);var re=le(xe(),1),pe=le(Ce(),1),te=le(require("./vendor/postcss-value-parser.cjs"),1),ye=le(require("./vendor/postcss-selector-parser.cjs"),1),
se=require("./application.cjs"),ce=/^(calc|min|max|clamp)$/,he=new Set(["inherit","initial","unset","revert","revert-layer"]),be=["none","hidden","solid","dashe\
d","dotted","double","groove","ridge","inset","outset"],X=["transparent","currentcolor"],Le=["min-content","max-content","fit-content"],je=["auto","none",...Le,
"stretch","contain"],Re={categories:["color"],keywords:X};function _e(t){let e=t.toLowerCase();if(/^(fill|stroke)$/.test(e))return{categories:["color"],keywords:[
...X,"none"]};if(/^(color|text-fill-color|background-color|accent-color|caret-color|fill|stroke|stop-color|flood-color|lighting-color|text-decoration-color|text-emphasis-color|column-rule-color|scrollbar-color)$/.
test(e))return Re;if(e==="background"||e==="background-image"||e==="mask-image"||e==="list-style-image")return{categories:["color","size","space"],keywords:[...X,
"none","center","left","right","top","bottom","repeat","no-repeat","repeat-x","repeat-y","space","round","cover","contain","scroll","fixed","local","border-box",
"padding-box","content-box"]};if(e==="font-family")return{categories:["font"]};if(e==="font-size")return{categories:["text"]};if(e==="font-weight")return{categories:[
"weight"]};if(e==="line-height")return{categories:["leading"],keywords:["normal"]};if(e==="font")return{categories:["font","text","leading","weight"],keywords:[
"normal","italic","oblique","small-caps"]};if(e==="text-decoration")return{categories:["color","border"],keywords:[...X,"none","underline","overline","line-thro\
ugh","solid","double","dotted","dashed","wavy","auto","from-font"]};if(e==="text-emphasis")return{categories:["color"],keywords:[...X,"none","filled","open","do\
t","circle","double-circle","triangle","sesame"]};if(/^(letter-spacing|word-spacing|text-indent)$/.test(e))return{categories:["space"],keywords:["normal"]};if(/^(margin|padding|scroll-margin|scroll-padding)(-|$)/.
test(e)||/^(gap|row-gap|column-gap)$/.test(e))return{categories:["space","border"],keywords:["auto","normal"]};if(/^border(?:-(?:top|right|bottom|left|top-left|top-right|bottom-left|bottom-right|start-start|start-end|end-start|end-end))?-radius$/.
test(e)||e==="border-radius")return{categories:["radius"]};if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*(?:-color)$/.test(
e))return Re;if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*(?:-width)$/.test(e)||/^(outline-offset|text-decoration-thickness|text-underline-offset|stroke-width)$/.
test(e))return{categories:["border"],keywords:["auto","from-font"]};if(/^(border|outline|column-rule)(?:-(?:top|right|bottom|left|block|inline|start|end))*$/.test(
e))return{categories:["border","color"],keywords:[...be,...X]};if(/^border-spacing(?:-[xy])?$/.test(e))return{categories:["space","border"]};if(/^border-image(?:-source)?$/.
test(e))return{categories:["color","border","size","space"],keywords:[...X,"none","fill","stretch","repeat","round","space","auto"]};if(/^border-image-(?:slice|width|outset)$/.
test(e))return{categories:["border","size","space"],keywords:["auto","fill"]};if(/^(?:min-|max-)?(?:width|height|inline-size|block-size)$/.test(e)||e==="flex-ba\
sis")return{categories:["size","space","border"],keywords:je,full:!0};if(/^(?:top|right|bottom|left|inset(?:-(?:block|inline)(?:-(?:start|end))?)?)$/.test(e))return{
categories:["size","space","border"],keywords:["auto"]};if(/^((?:background|mask)-(?:size|position|position-x|position-y)|object-position|transform-origin|perspective-origin)$/.
test(e))return{categories:["size","space"],keywords:["auto","cover","contain","center","left","right","top","bottom"]};if(/^(grid-template-(?:columns|rows)|grid-auto-(?:columns|rows))$/.
test(e))return{categories:["size","space"],keywords:[...je,"subgrid","masonry"]};if(e==="flex")return{categories:["size","space","border"],keywords:["auto","non\
e","content",...Le]};if(/^(stroke-dasharray|stroke-dashoffset)$/.test(e))return{categories:["border","size"],keywords:["none"]};if(e==="columns"||e==="column-wi\
dth"||e==="tab-size"||e==="vertical-align")return{categories:["size","space"],keywords:["auto","baseline","sub","super","text-top","text-bottom","middle","top",
"bottom"]};if(e==="zoom")return{categories:["size"],keywords:["normal"],identity:!0};if(e==="aspect-ratio")return{categories:["size"],keywords:["auto"]};if(/^(box-shadow|text-shadow)$/.
test(e))return{categories:["color","size","space","border"],keywords:["none","inset",...X]};if(/^(opacity|fill-opacity|stroke-opacity|stop-opacity)$/.test(e))return{
categories:["opacity"],identity:!0};if(/^(animation|transition)(?:-(?:duration|delay|timing-function))?$/.test(e))return{categories:["motion"],keywords:["none"],
identity:!1};if(e==="transform"||e==="translate"||e==="scale"||e==="rotate"||e==="perspective")return{categories:["size","space"],keywords:["none"],identity:!0};
if(e==="filter"||e==="backdrop-filter")return{categories:["size","color","opacity"],keywords:["none"],identity:!0};if(e==="clip"||e==="clip-path")return{categories:[
"size"],keywords:["auto","none"]}}function Y(t,e,r,c,n,s=""){let l=t.text.slice(0,Math.max(0,t.offset)),W=l.lastIndexOf(`
`);return{file:t.file,line:l.split(`
`).length,column:l.length-W,rule:e,severity:r,message:c,suggestion:n,source:s}}var de=t=>t.filter(e=>e.type!=="space"&&e.type!=="comment");function me(t){return t.
flatMap(e=>{if(e.type!=="word"&&e.type!=="function"||!e.value.includes("*"))return[e];let r=e.value.split(/(?<!\\)(\*)/),c=e.sourceIndex;return r.flatMap((n,s)=>{
let l=c;return c+=n.length,e.type==="function"&&s===r.length-1?[{...e,value:n,sourceIndex:l}]:n?[{type:"word",value:n,sourceIndex:l,sourceEndIndex:c}]:[]})})}function Be(t,e){
let r=new Set,c=/^(?:min-|max-)?(width|height|inline-size|block-size)$/.exec(t)?.[1],n=/^grid-(?:template|auto)-(?:columns|rows)$/.test(t);if(!c&&!n)return r;let s=c===
"width"||c==="inline-size"?/^100[lsd]?vw$/i:/^100[lsd]?vh$/i;function l(A){if(A.type==="word"&&!n&&s.test(A.value)&&r.add(A),A.type!=="function"||A.unclosed)return;
let k=A.value.toLowerCase(),u=de(A.nodes);if(n&&(k==="repeat"||k==="minmax"))u.forEach(l);else if(k==="min"&&u.some(y=>y.type==="div"&&y.value===","))u.forEach(
(y,C)=>{C&&u[C-1].value!==","||C+1<u.length&&u[C+1].value!==","||(y.type==="word"&&y.value==="100%"&&(n||c==="width"||c==="inline-size")?r.add(y):n||l(y))});else if(!n&&
k==="calc"&&u[0]?.type==="word"&&s.test(u[0].value)&&u.length>1){for(let y=1;y<u.length;)if(u[y++].value!=="-"||(u[y]?.type==="word"&&/^\d+$/.test(u[y].value)&&
u[y+1]?.value==="*"&&(y+=2),u[y]?.type!=="function"||u[y++].value!=="var"))return;r.add(u[0])}}let W=de(e);return n?W.forEach(l):W.length===1&&l(W[0]),r}function ne(t,e,r,c,n){
let s=t.startsWith("--")?t:t.replace(/[A-Z]/g,p=>`-${p.toLowerCase()}`).toLowerCase().replace(/^-(?:webkit|moz|ms|o)-/,""),l=c.policy.semantic[s],W=l?{categories:[
l.category]}:_e(s),A=!W,k=W??(/var\(\s*--ui-/.test(e)?{categories:["color","font","text","leading","weight","space","radius","size","border","motion","opacity"]}:
void 0);if(!k)return;c.checked();let u=`${t}:${e}`,y=new Map,C,E="",z=!1,f=(p,v,$)=>{let T=/^Concrete value (.+?) in /.exec($)?.[1],S=T&&/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:[a-z]+|%)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(T);z&&(p==="parse-error"||p==="literal-token"&&T&&!S||p==="unknown-token"&&/Semantic token --ui-[\w-]*- is not defined/.test($))&&(p="unresolved",v="warnin\
g",$="Incomplete dynamic alias fragment: "+$);let U=v==="error"&&E?`${$} Via ${E}.`:$,M=v==="error"&&(E||c.separateLiteralValues&&p==="literal-token")?`${p}:${U}`:
p;y.has(M)||y.set(M,{rule:p,severity:v,message:U,root:C,alias:v==="error"&&E?E:void 0})},a=(0,te.default)(e),O=new Set([...k.keywords??[],...he]),G=s==="transit\
ion"||s==="animation",g=(p,v=k.categories)=>{if(p.startsWith("--ui-p-"))f("primitive-reference","error",`Primitive ${p} must be accessed through a semantic toke\
n.`);else if(p.startsWith("--ui-")){let $=c.policy.semantic[p];$?v.includes($.category)?s.endsWith("-duration")||s.endsWith("-delay")?$.type!=="duration"&&f("to\
ken-category","error",`${p} is not a duration token.`):s.endsWith("-timing-function")&&$.type!=="easing"&&f("token-category","error",`${p} is not an easing toke\
n.`):f("token-category","error",`${p} (${$.category}) does not match ${s} (${v.join(", ")}).`):/^--ui-(color|font|text|leading|weight|space|radius|size|border|motion|opacity)-/.
test(p)?f("unknown-token","error",`Semantic token ${p} is not defined in the policy.`):f("unresolved","warning",`Local UI custom property ${p} cannot be resolve\
d to a semantic token.`)}else f("unresolved","warning",`Custom property ${p} cannot be resolved to a semantic token.`)},b=Be(s,a.nodes),i=[...b].some(p=>p.value===
"100%"),d=p=>p.some(v=>(v.type==="word"||v.type==="div")&&/^[-+*/]$/.test(v.value)),h=p=>[...new Set([...p,...p.includes("space")?["size","border","text"]:[],"l\
eading"])],w=512,q=(p,v,$,T,S,U,M)=>{if(!ce.test(v))return j(p,v,$,T,S,U);let H=me(p),P=$.some(x=>["space","size","border","text","radius"].includes(x));if(!P||
!i)return j(H,v,P?h($):$,T,S,U);let R=0;for(let x=0;x<=H.length;x++)x<H.length&&!(H[x].type==="div"&&H[x].value===",")||(j(de(H.slice(R,x)),v,$,T,S,U,{before:R===
0&&!!M?.before,after:x===H.length&&!!M?.after}),R=x+1)},j=(p,v="",$=k.categories,T=!1,S=n,U=[],M)=>{let H=$;M&&(M.before||M.after||d(p))&&($=h(H));for(let P of p){
if(P.type==="space"||P.type==="comment"||P.type==="div")continue;if(P.type==="function"){let x=P.value.toLowerCase();if(P.unclosed&&f("parse-error","error","Unc\
losed CSS value function."),!x&&ce.test(v)){let D=de(me(P.nodes)),V=!0,B=!1,L=m=>{V===m&&(B=!0),V=m};for(let m of D)if(m.type==="div")m.value!=="/"&&(B=!0),L(!0);else if(m.
type==="word"&&/^[+*\/-]$/.test(m.value))L(!0);else if(m.type==="word"){let K=m.value.match(/^([*\/])?([+-]?(?:\d*\.)?\d+(?:[a-z%]+)?)([*\/+-])?$/i);K?.[1]&&L(!0),
L(!1),K?.[3]&&L(!0)}else L(!1);D.length?(B||V)&&f("parse-error","error","CSS math group has a missing operand or operator."):f("parse-error","error","Empty CSS \
math group.");let N=i&&d(D)?h($):$;j(D,v,N,T,S,U);continue}if(x==="var"){let D=M&&{before:M.before||P!==p[0],after:M.after||P!==p.at(-1)},V=P.nodes.find(L=>L.type===
"word");if(V){let L=V.value;if(c.policy.semantic[L]||/^--ui-(p|color|font|text|leading|weight|space|radius|size|border|motion|opacity)-/.test(L)||!S||U.length>=
32||w<=0)g(L,$);else{let N=S(L);!U.length&&!N.complete&&!N.candidates.length&&c.documentProperties&&(N=c.documentProperties(L)),N.complete||g(L,$);for(let m of N.
candidates){if(U.some(_=>_.resolve===m.resolve&&_.name===L)){g(L,$);continue}if(w--<=0){g(L,$);break}let K=C;C=m.root;let o=E,J=z;E=`${o?o+" -> ":""}${L}=${m.value}`,
z||=!!m.fragments,q((0,te.default)(m.value).nodes,v,H,T,m.resolve,[...U,{resolve:m.resolve,name:L}],D),C=K,E=o,z=J}}}else f("parse-error","error","var() require\
s a custom property.");let B=P.nodes.findIndex(L=>L.type==="div"&&L.value===",");B>=0&&q(P.nodes.slice(B+1),v||x,H,T,S,U,D);continue}if(x==="url")continue;if(["\
rgb","rgba","hsl","hsla","hwb","lab","lch","oklab","oklch","color"].includes(x)){$.includes("color")||f("token-category","error",`${x}() color does not match ${s}\
 (${$.join(", ")}).`);let D=P.nodes.findIndex(m=>m.type==="div"&&m.value==="/"),V=P.nodes.map((m,K)=>m.type==="div"&&m.value===","?K:-1).filter(m=>m>=0),B=D>=0?
D:/^(rgba|hsla)$/.test(x)&&V.length?V[V.length-1]:-1,L=B<0?P.nodes:P.nodes.slice(0,B),N=!1;(0,te.default)(te.default.stringify(L)).walk(m=>{m.type==="function"&&
(m.value==="var"||m.value==="env")&&(N=!0),m.type==="word"&&/\$|#\{/.test(m.value)&&(N=!0)}),N||f("literal-token","error",`Concrete ${x}() color needs a semanti\
c color token.`),j(L,x,["color"],!1,S,U),B>=0&&j(P.nodes.slice(B+1),x,["opacity"],!1,S,U);continue}if(x==="color-mix"||/^(?:repeating-)?(?:linear|radial|conic)-gradient$/.
test(x)){$.includes("color")||f("token-category","error",`${x}() image/color does not match ${s} (${$.join(", ")}).`);let D=[[]];for(let m of P.nodes)m.type==="\
div"&&m.value===","?D.push([]):D[D.length-1].push(m);let V=m=>m.filter(K=>K.type!=="space"&&K.type!=="comment"),B=m=>{if(!m)return!1;if(m.type==="word")return/^[+-]?(?:\d*\.)?\d+(?:px|rem|em|%|vh|vw|ch|lh)$/.
test(m.value);if(m.type==="function"&&m.value==="var"){let K=m.nodes.find(o=>o.type==="word")?.value;return!!K&&["size","space"].includes(c.policy.semantic[K]?.
category)}return!1},L=0,N=V(D[0])[0];x==="color-mix"?(j(D[0],x,[],!1,S,U),L=1):(N?.type==="word"&&/^(to|in|from|at|circle|ellipse|closest-side|closest-corner|farthest-side|farthest-corner)$/.
test(N.value)||N?.type==="word"&&/^[+-]?(?:\d*\.)?\d+(?:deg|rad|grad|turn)$/.test(N.value)||x.includes("radial")&&D.length>=2&&B(N))&&(j(D[0],x,["size","space"],
!1,S,U),L=1);for(let m=L;m<D.length;m++){let K=V(D[m]);if(x!=="color-mix"&&m>L&&m<D.length-1&&K.length===1&&B(K[0])){j(K,x,["size","space"],!1,S,U);continue}K.length&&
j([K[0]],x,["color"],!1,S,U),j(K.slice(1),x,x==="color-mix"?["opacity"]:["size","space"],!1,S,U)}continue}if(x==="env"){f("unresolved","warning","Environment-de\
pendent CSS value cannot be statically verified.");continue}if(/^(calc|min|max|clamp|round|mod|rem|abs|sign|pow|sqrt|hypot|log|exp|sin|cos|tan|asin|acos|atan|atan2|linear-gradient|radial-gradient|conic-gradient|repeating-linear-gradient|repeating-radial-gradient|color-mix|drop-shadow|blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|translate[xyz3d]*|scale[xyz3d]*|rotate[xyz3d]*|skew[xy]*|matrix(?:3d)?|perspective|inset|circle|ellipse|polygon|rect|fit-content|repeat|minmax|cubic-bezier|steps|linear)$/.
test(x)){let D=x==="drop-shadow"?["size","space","border","color"]:x==="blur"?["size"]:/^(brightness|contrast|grayscale|invert|opacity|saturate|sepia)$/.test(x)?
["opacity"]:$,V=ce.test(x)&&(T||/var\(/.test(te.default.stringify(P.nodes)));q(P.nodes,x,D,V,S,U)}else f("unresolved","warning",`CSS/Sass function ${P.value}() \
cannot be statically resolved.`);continue}let R=P.value.toLowerCase();if(P.type==="string"){P.unclosed&&f("parse-error","error","Unclosed CSS string."),(s==="fo\
nt-family"||s==="font")&&f("literal-token","error","Concrete font family needs a semantic font token.");continue}if(/\$|#\{|\{\{|\$\{/.test(R)){f("unresolved","\
warning","Sass or dynamic CSS value cannot be statically resolved.");continue}if(R.startsWith("--")){g(R,$);continue}A||/^(aspect-ratio|columns|tab-size)$/.test(
s)&&/^[+]?(?:\d*\.)?\d+$/.test(R)||s==="animation"&&!v&&(/^[+]?(?:\d*\.)?\d+$/.test(R)||/^(infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused)$/.
test(R))||/^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/.test(v)&&/^(from|r|g|b|h|s|l|w|a|c|x|y|z|none|srgb|srgb-linear|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz|xyz-d50|xyz-d65)$/.
test(R)||$.length===1&&$[0]==="opacity"&&/^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/.test(v)&&/^(1|100%)$/.test(R)||O.has(R)||/^(?:[+-]?0(?:\.0+)?)(?:[a-z%]+)?$/.
test(R)||b.has(P)||k.full&&R==="100%"&&!v||k.identity&&/^(?:[+]?1(?:\.0+)?|100%)$/.test(R)&&(!v||/^(scale|brightness|contrast|saturate|opacity)/.test(v))||/^[+*/-]$/.
test(R)||s==="flex"&&/^[+-]?(?:\d*\.)?\d+$/.test(R)||/^grid-/.test(s)&&(/^(?:\d*\.)?\d+fr$/.test(R)||v==="repeat"&&/^\d+$/.test(R)||v==="repeat"&&/^(auto-fit|auto-fill)$/.
test(R))||(/gradient$/.test(v)||/^(rotate|skew)/.test(v)||s==="rotate")&&/^[+-]?(?:\d*\.)?\d+(?:deg|rad|grad|turn)$/.test(R)||$.length===1&&$[0]==="opacity"&&R===
"100%"&&(v==="color-mix"||/^(calc|min|max|clamp)$/.test(v)&&T)||T&&ce.test(v)&&/^(?:[*\/])?[+-]?(?:\d*\.)?\d+(?:[*\/+-])?$/.test(R)||v==="color-mix"&&/^(in|srgb|srgb-linear|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch|shorter|longer|increasing|decreasing|hue)$/.
test(R)||/gradient$/.test(v)&&/^(to|in|left|right|top|bottom|circle|ellipse|closest-side|closest-corner|farthest-side|farthest-corner|at|center|srgb|srgb-linear|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch|shorter|longer|increasing|decreasing|hue)$/.
test(R)||G&&!/^(?:[+-]?(?:\d*\.)?\d+(?:[a-z%]+)?|#[\da-f]+)$/.test(R)&&(s==="transition"&&/^(?:all|opacity|color|background(?:-color)?|border(?:-color)?|transform|width|height|[a-z]+(?:-[a-z]+)+)$/.
test(R)&&!/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end)$/.test(R)||s==="animation"&&!/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end|infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused)$/.
test(R))||f("literal-token","error",`Concrete value ${P.value} in ${s} needs a semantic token or a justified exception.`)}};j(A&&s.startsWith("--")?me(a.nodes):
a.nodes);for(let p of y.values()){let v=Y(r,p.rule,p.severity,p.message,p.rule==="unresolved"?"Review this unresolved value; use an explicit semantic token wher\
e possible.":"Use a semantic token of the matching category, or record a narrow reasoned exception.",u+(p.alias?" :: "+p.alias:""));if(p.root&&p.severity==="err\
or"&&(v.document_root=p.root),p.severity!=="error"){c.emit(v);continue}let $=p.alias?p.message.slice(0,-(p.alias.length+6)):p.message;c.emit((0,se.withBaselineSubject)(
v,"CSS declaration",s,ie(e),ie($),ie(p.alias??"")))}}var We=()=>({anchors:[],terminal:[],required:[],wildcard:!0,excluded:[],selector:"",conditions:[],simple:!1,
controlled:!1,subjectKnown:!1});function ue(t){if(!t)return[We()];try{let e=[];(0,ye.default)(r=>{for(let c of r.nodes){let n=[],s=[],l=[],W=[],A=[],k=!1,u=!1,y=[],
C=[],E=!1,z=t.parent?.type!=="rule",f=t.parent?.type!=="rule",a,O,G=()=>{l=s,A=W,u=k,C=y,n.push(...s),s.length!==1&&(z=!1),O=a,s=[],W=[],k=!1,y=[],a=void 0};for(let g of c.
nodes)if(g.type==="combinator")G(),f=!1,/^\s*$|^\s*>\s*$/.test(g.value)||(z=!1);else if(g.type==="class"||g.type==="id"||g.type==="tag"){let b=`${g.type}:${g.value}`;
s.push(b),W.push(b),g.type==="tag"&&g.namespace&&(z=!1,f=!1)}else if(g.type==="pseudo")if((g.value.startsWith("::")||/^:(before|after|first-line|first-letter)$/i.
test(g.value))&&(a=g.value.toLowerCase().replace(/^:(?!:)/,"::")),g.value===":host"){if(s.push(":host"),W.push(":host"),g.nodes?.length&&(E=!0,f=!1),g.nodes?.length===
1&&g.nodes[0].nodes.every(b=>["class","id","tag","attribute","comment"].includes(b.type))){for(let b of g.nodes[0].nodes)if(b.type==="class"||b.type==="id"||b.type===
"tag"){let i=`${b.type}:${b.value}`;s.push(i),W.push(i)}}g.nodes?.some(b=>b.nodes.some(i=>i.type!=="attribute"))&&(z=!1)}else{if(E=!0,g.value===":not"){(g.nodes?.
length!==1||g.nodes[0].nodes.length!==1||!["class","id","tag"].includes(g.nodes[0].nodes[0].type))&&(f=!1);for(let b of g.nodes??[])if(b.nodes.length===1){let i=b.
nodes[0];(i.type==="class"||i.type==="id"||i.type==="tag")&&y.push(`${i.type}:${i.value}`),i.type==="tag"&&i.namespace&&(f=!1)}}else if(g.nodes?.length){f=!1,g.
walk(b=>{(b.type==="class"||b.type==="id"||b.type==="tag")&&s.push(`${b.type}:${b.value}`)});for(let b of g.nodes)b.nodes.some(i=>i.type==="class"||i.type==="id"||
i.type==="tag")||(k=!0)}g.nodes?.length&&(g.value!==":not"||g.nodes.some(b=>b.nodes.some(i=>i.type!=="attribute")))&&(z=!1)}else g.type==="attribute"?(E=!0,f=!1):
g.type!=="comment"&&(z=!1,f=!1);G(),e.push({anchors:n,terminal:l,required:A,wildcard:u,excluded:C,selector:c.toString(),conditions:[],simple:n.length===1&&!E,controlled:z,
subjectKnown:f,pseudoElement:O})}}).processSync(t.selector);for(let r=t.parent;r;r=r.parent)if(r.type==="atrule"){let c=r;for(let n of e)/^(media|container|supports|layer)$/.
test(c.name)||(n.controlled=!1),c.name!=="layer"&&n.conditions.push(`${c.name}:${c.params}`)}return e}catch{return[We()]}}function Ee(t,e,r,c,n="all"){let s=new Map,
l=i=>{let d=s.get(i);return d||(d=ue(re.default.rule({selector:i})),s.set(i,d)),d},W=new Map,A=(i,d)=>i.walkDecls(h=>{if(!h.prop.startsWith("--"))return;for(let j=h.
parent;j;j=j.parent)if(j.type==="atrule"&&/^(mixin|function)$/.test(j.name))return;let w=ue(h.parent?.type==="rule"?h.parent:void 0),q=W.get(h.prop)??[];q.push(
{value:h.value,scopes:w,candidateOnly:d}),W.set(h.prop,q)});A(t,!1);for(let i of e.siblingStyles??[])try{A(i.scss?pe.default.parse(i.css):re.default.parse(i.css),
!0)}catch{}let k=new Set(e.registeredCustomProperties);t.walkAtRules("property",i=>{k.add(i.params.trim())});let u=i=>({subjectSelectors:i.selectors,partialSubject:!0,
subjectClassesUnknown:i.subjectClassesUnknown,subjectIdUnknown:i.subjectIdUnknown,subjectOptionalSelectors:i.subjectOptionalSelectors}),y=(i,d)=>!!i.subjectClassesUnknown&&
d.startsWith("class:")||!!i.subjectIdUnknown&&d.startsWith("id:")||!!i.subjectOptionalSelectors?.some(h=>l(h).some(w=>w.terminal.includes(d))),C=(i,d)=>{let h=i.
subjectSelectors;if(!h)return!0;if(!d.subjectKnown&&!i.partialSubject)return!1;let w=new Set(h.flatMap(j=>l(j).flatMap(p=>p.terminal))),q=j=>y(i,j);return d.required.
every(j=>q(j)||w.has(j))&&!d.excluded.some(j=>!q(j)&&w.has(j))},E=(i,d)=>{let h=i.selector;return!C(i,d)||!d.controlled?!1:h===":host"?!!e.componentStyles&&d.anchors.
length===1&&d.terminal[0]===":host":h===d.selector&&d.simple},z=(i,d)=>{let h=i.selector;if(!C(i,d))return!1;if(h===":host")return e.componentStyles?!0:i.origin?.
host?C(u(i.origin),d)||!!e.nativeSubjects?.some(q=>!q.hostDetached&&q.applicationId===i.applicationId&&C(u(q),d)):!1;if((i.partialSubject||i.subjectClassesUnknown||
i.subjectIdUnknown||i.subjectOptionalSelectors?.length)&&(d.anchors.some(j=>y(i,j))||!d.required.length))return!0;let w=l(h);return w.length===1&&w[0].simple&&w[0].
controlled&&w[0].terminal.some(q=>d.anchors.includes(q)||d.wildcard&&!d.required.length)},f=new WeakMap,a=1,O=i=>{if(!i)return 0;let d=f.get(i);return d||(d=a++,
f.set(i,d)),d},G=new Map,g=new Map,b=(i,d,h,w,q="all")=>{let j=`${O(w)}:${O(d)}:${O(h)}:${q}:${JSON.stringify(i)}`,p=G.get(j);if(p)return p;let v=S=>{let U=(e.scopedCustomProperties??
[]).filter(o=>(q!=="own"||!o.incomingHost)&&(!w||!o.applicationId||o.applicationId===w)),M=d&&e.nativeSubjects?.find(o=>o.subjectId===d&&(!w||o.applicationId===
w)),H=e.hostSubjects?.find(o=>o.applicationId===w),P=h&&w&&H?H:h,R=P?u(P):d&&(U.find(o=>o.subjectId===d&&!o.inherited&&o.partialSubject)??U.find(o=>o.subjectId===
d&&!o.inherited)??(M?u(M):void 0));g.has(w)||g.set(w,{selectors:[":host"],host:!0,applicationId:w});let x=H??h??g.get(w),D=W.get(S)??[],V=[],B=new Map,L=e.customPropertyWrites!==
void 0&&e.customPropertyWrites!=="unknown",N=!r&&i.every(o=>o.controlled)&&L&&!k.has(S),m=P?i.some(o=>C(u(P),o)):M?i.some(o=>C(u(M),o)):!!H&&i.some(o=>C(u(H),o)||
e.nativeSubjects?.some(J=>!J.hostDetached&&J.applicationId===w&&C(u(J),o)));if((M?.untrackedSupply||H?.untrackedSupply&&!M?.hostDetached&&m)&&(N=!1),q!=="own"&&
H?.supply&&!M?.hostDetached&&m&&!(k.has(S)&&(d||i.every(o=>!!o.pseudoElement)))){let o=H.supply(S);V.push(...o.candidates),o.candidates.length&&(N=!1)}if(q==="a\
ll"&&M?.sameHost&&m&&!(k.has(S)&&i.every(o=>!!o.pseudoElement))){let o=M.sameHost(S);V.push(...o.candidates),o.candidates.length&&(N=!1)}if(q==="all"&&M&&!M.hostDetached&&
!k.has(S)){let o=e.hostInheritance?.get(M)?.(S);o?.candidates.length&&(V.push(...o.candidates),N=!1)}if(!k.has(S))for(let o of M?.nativeAncestors??[]){o.untrackedSupply&&
(N=!1);let J=o.sameHost?.(S);J?.candidates.length&&(V.push(...J.candidates),N=!1);for(let _ of D)for(let Q of _.scopes)!Q.subjectKnown||Q.pseudoElement||Q.terminal.
includes(":host")||!C(u(o),Q)||(V.push({value:_.value,resolve:b([Q],o.subjectId,void 0,o.applicationId)}),N=!1);for(let _ of U)if(_.name===S&&_.subjectId===o.subjectId&&
!_.inherited){for(let Q of _.values)V.push({value:Q,resolve:b(o.selectors.flatMap(l),o.subjectId,void 0,o.applicationId),fragments:!!_.fragments&&!_.wholeValues?.
includes(Q)});N=!1}}let K=new Set;for(let o of i){let J=U.filter(I=>I.name===S&&(h?I.selector===":host":!d||I.subjectId===d||I.selector===":host"&&!M?.hostDetached)),
_=J.filter(I=>E(I,o)),Q=_.length>0&&_.every(I=>I.complete&&I.values.length>0&&I.values.every(Z=>!!Z.trim()&&!he.has(Z.trim().toLowerCase())));for(let I of J){let Z=!!h||
!d&&(o.terminal.includes(":host")||!e.componentStyles&&!!I.origin?.host&&C(u(I.origin),o));!((I.inherited||o.pseudoElement||I.selector===":host"&&!Z)&&k.has(S))&&
z(I,o)&&K.add(I)}(_.length&&!Q||L&&e.customPropertyWrites!=="unknown"&&e.customPropertyWrites?.has(S)&&!Q)&&(N=!1);let we=Q;for(let I of D){let Z=!1;for(let F of I.
scopes){if(!e.componentStyles&&F.terminal.includes(":host"))continue;let oe=!!e.componentStyles&&F.terminal.includes(":host")&&!o.terminal.includes(":host");if(oe&&
M?.hostDetached||e.componentStyles&&h&&!F.terminal.includes(":host")||I.candidateOnly&&e.componentStyles&&!R&&!o.terminal.includes(":host")&&!oe||F.pseudoElement&&
F.pseudoElement!==o.pseudoElement||!F.pseudoElement&&o.pseudoElement&&k.has(S)||oe&&k.has(S))continue;F.controlled||(N=!1);let Ae=o.simple&&F.excluded.some(ee=>o.
terminal.includes(ee)),ve=F.required.length?F.required:F.terminal;if(oe&&H?C(u(H),F):R?oe||C({...R,partialSubject:!0},F):!Ae&&(!F.required.length&&F.wildcard||!ve.
length||ve.some(ee=>ee===":host"?e.componentStyles:o.anchors.includes(ee)))){Z=!0;let ee=B.get(I)??new Set;ee.add(F),B.set(I,ee);let qe=F.conditions.every(ge=>o.
conditions.includes(ge)),Me=!!R&&[...F.required,...F.excluded].some(ge=>y(R,ge)),Ve=!R||!oe&&!Me&&C({...R,partialSubject:!1,subjectClassesUnknown:!1,subjectIdUnknown:!1,
subjectOptionalSelectors:[]},F);!I.candidateOnly&&F.controlled&&qe&&Ve&&(F.simple||F.selector===o.selector)&&(we=!0)}}Z&&he.has(I.value.trim().toLowerCase())&&(N=
!1)}we||(N=!1)}for(let[o,J]of B)if(d)for(let _ of J)V.push({value:o.value,resolve:b([_],_.terminal.includes(":host")?void 0:d,_.terminal.includes(":host")?x:h,w)});else
V.push({value:o.value,resolve:b([...J],void 0,h,w)});for(let o of K)for(let J of o.values){let _=o.origin?o.origin.selectors.flatMap(l):i;V.push({value:J,resolve:b(
_,o.origin?o.origin.subjectId:o.subjectId??d,o.origin?o.origin.host?o.origin:void 0:h,o.origin?.applicationId??o.applicationId??w),fragments:!!o.fragments&&!o.wholeValues?.
includes(J)})}if(!(k.has(S)&&i.every(o=>o.pseudoElement)))for(let o of e.customPropertyValues?.get(S)??[])V.push({value:o,resolve:b(i,d,h,w)});return{complete:N,
candidates:V}},$=new Set,T=S=>{if($.has(S))return{complete:!1,candidates:[]};$.add(S);try{return v(S)}finally{$.delete(S)}};return G.set(j,T),T};return i=>{if(c)
return b(i,c.subjectId,c.host?c:void 0,c.applicationId,n);if(!e.hostSubjects?.length)return b(i);let d=e.hostSubjects.flatMap(h=>i.flatMap(w=>{if(e.componentStyles&&
w.terminal.includes(":host"))return[b([w],void 0,h,h.applicationId)];let j=(e.nativeSubjects?.filter(p=>p.applicationId===h.applicationId&&C(u(p),w))??[]).map(p=>b(
[w],p.subjectId,void 0,h.applicationId));return e.componentStyles&&j.length||!e.componentStyles&&e.hostConsumers&&!e.hostConsumers.has(h)?j:!e.componentStyles&&
j.length?[b([w],void 0,void 0,h.applicationId),...j]:[b([w],void 0,void 0,h.applicationId)]}));return h=>{let w=d.map(q=>q(h));return{complete:w.length>0&&w.every(
q=>q.complete),candidates:w.flatMap(q=>q.candidates)}}}}function Te(t,e,r="all"){let c=e.selectors.flatMap(n=>ue(re.default.rule({selector:n})));return Ee(re.default.
root(),t,!1,e,r)(c)}function ie(t){return(0,te.default)(t).walk(e=>{if(e.type==="function"&&e.value.toLowerCase()==="selector")return!1;if(e.type==="function"&&
e.value.toLowerCase()==="style"){e.before="",e.after="";let r=e.nodes.find(c=>c.type==="div"&&c.value===":");return r?.type==="div"&&(r.before="",r.after=""),!1}
e.type==="space"&&(e.value=" "),(e.type==="function"||e.type==="div")&&(e.before="",e.after="")}).toString().trim()}function Pe(t){let e=[];for(let r=t.parent;r;r=
r.parent)if(r.type==="rule"&&e.push(JSON.stringify(["selector",r.selector])),r.type==="atrule"){let c=r,n=/^(media|container)$/i.test(c.name)?ie(c.params):c.params;
e.push(JSON.stringify(["at-rule",c.name,n]))}return["Stylesheet",...e.reverse()]}function Je(t){if(t.parent?.type!=="rule"||!/^(?:1px|-1px|inset\(50%\))$/.test(
t.value))return!1;let e=new Map;for(let s of t.parent.nodes){if(s.type==="comment")continue;if(s.type!=="decl")return!1;let l=s.prop.toLowerCase();if(e.has(l)||
/^(?:all|overflow-.+|white-space-.+|text-wrap.*)$/.test(l))return!1;e.set(l,s.value)}let r=(s,l)=>e.get(s)===l,c=r("width","1px")&&r("height","1px"),n=r("inline\
-size","1px")&&r("block-size","1px");return!(c||n)||!r("position","absolute")||!r("overflow","hidden")||!r("clip-path","inset(50%)")||!r("white-space","nowrap")?
!1:c&&/^(width|height)$/.test(t.prop)||n&&/^(inline-size|block-size)$/.test(t.prop)||t.prop==="clip-path"||t.prop==="margin"&&t.value==="-1px"}function Ge(t,e,r,c=!1){
try{let n=c?pe.default.parse(t):re.default.parse(t),s=Ee(n,r,c);n.walkAtRules(l=>{if(/^(media|container)$/.test(l.name)){let W=`@${l.name} ${l.params}`,A={...e,
offset:e.offset+(l.source?.start?.offset??0)};if(/\$|#\{/.test(l.params))r.emit(Y(A,"unresolved","warning","Dynamic query threshold cannot be resolved without S\
ass expansion.","Review compiled queries separately.",W));else if(/[+-]?(?:\d*\.)?\d+(?:px|em|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc)\b/i.test(l.params)){let k=Y(A,
"literal-token","error","Fixed query dimensions need an explicit geometry exception.","Record a narrow exception explaining the responsive threshold.",W),u=(0,se.withBaselineSubject)(
k,"CSS at-rule",l.name,ie(l.params));r.emit((0,se.withBaselineContext)(u,...Pe(l)))}}if(/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.
test(l.name)&&(c||/\$|#\{/.test(l.params))){let W=l.source?.start?.offset??0;r.emit(Y({...e,offset:e.offset+W},"unresolved","warning",`Sass @${l.name} requires \
expansion; its resulting declarations are unverified.`,"Review compiled styles separately or replace with statically inspectable declarations.",l.toString()))}}),
n.walkDecls(l=>{if(c&&l.prop.startsWith("$")){r.emit(Y({...e,offset:e.offset+(l.source?.start?.offset??0)},"unresolved","warning","Sass variable requires expans\
ion before its use can be verified.","Review compiled styles separately.",l.toString()));return}let W=l.source?.start?.offset??0;l.prop.startsWith("--")&&r.recordProperty?.(
l.prop,e.file);let A=l.parent?.type==="rule"?l.parent.selector:void 0;if(Je(l)){r.checked();return}let k=A?`${A}{${l.toString()}}`:l.toString(),u=`${l.prop}:${l.
value} :: `,y={...r,emit:C=>{let E={...C,source:k+(C.source.startsWith(u)?" :: "+C.source.slice(u.length):"")};r.emit(C.severity==="error"?(0,se.withBaselineContext)(
E,...Pe(l)):E)}};ne(l.prop,l.value,{...e,offset:e.offset+W},y,s(ue(l.parent?.type==="rule"?l.parent:void 0)))})}catch(n){let s=n,W=t.split(`
`).slice(0,Math.max(0,(s.line??1)-1)).reduce((A,k)=>A+k.length+1,0)+(s.column??1)-1;r.emit(Y({...e,offset:e.offset+W},"parse-error","error",s.reason??s.message??
"Cannot parse CSS.","Repair CSS syntax before rerunning the check.",t))}}function Qe(t){let e=0,r=0;for(let c=0;c<t.length;c++)t[c]==="["||t[c]==="("?e++:t[c]===
"]"||t[c]===")"?e--:t[c]===":"&&e===0&&(r=c+1);return t.slice(r).replace(/^!/,"").replace(/!$/,"")}var fe={"sr-only":["width","1px"],border:["border-width","1px"],
ring:["border-width","1px"],outline:["border-width","1px"],rounded:["border-radius","default"],shadow:["box-shadow","default"],blur:["filter","default"],"backdr\
op-blur":["filter","default"]};for(let t of["grayscale","invert","sepia","backdrop-grayscale","backdrop-invert","backdrop-sepia"])fe[t]=[t.startsWith("backdrop-")?
"backdrop-filter":"filter",`${t.replace(/^backdrop-/,"")}(1)`];function Ne(){let t={p:"padding",px:"padding-inline",py:"padding-block",pt:"padding-top",pr:"padd\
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
return[...Object.keys(fe),...Ne().prefixes]}function Ye(t){if(t==="sr-only")return fe[t];let e=/^\[([\w-]+):(.+)\]$/.exec(t);if(e)return[e[1],e[2].replace(/_/g,
" ")];let r=/^-?(bg|mask)-(linear|radial|conic)(?:-(.+))?$/.exec(t);if(r){let[,O,G,g]=r;if(O==="mask"&&/^(from|to)(?:-|$)/.test(g??"")){let d=g.replace(/^(from|to)-/,
""),h=/^[[(]([a-z-]+):/.exec(d)?.[1],w=d.startsWith("(")?`var(${d.slice(1,-1).replace(/^[a-z-]+:/,"")})`:d.startsWith("[")?d.slice(1,-1).replace(/^[a-z-]+:/,"").
replace(/_/g," "):d;return[h==="color"?"color":"mask-position",w]}if(O==="mask"&&G==="radial"&&g){if(["circle","ellipse"].includes(g))return;let d=g.startsWith(
"at-"),h=d?g.slice(3):g,w=h.startsWith("(")?`var(${h.slice(1,-1).replace(/^[a-z-]+:/,"")})`:h.startsWith("[")?h.slice(1,-1).replace(/^[a-z-]+:/,"").replace(/_/g,
" "):h;return[d?"mask-position":"mask-size",w]}let b=O==="mask"?"mask-image":"background-image",i=`${G}-gradient`;return g?.startsWith("[")&&g.endsWith("]")?[b,
`${i}(${g.slice(1,-1).replace(/_/g," ")})`]:g?.startsWith("(")&&g.endsWith(")")?[b,`${i}(var(${g.slice(1,-1)}))`]:G==="linear"&&/^to-(t|tr|r|br|b|bl|l|tl)$/.test(
g??"")?[b,`linear-gradient(to ${{t:"top",tr:"top right",r:"right",br:"bottom right",b:"bottom",bl:"bottom left",l:"left",tl:"top left"}[g.slice(3)]})`]:/^\d+(?:\.\d+)?$/.
test(g??"")?[b,`${i}(${t.startsWith("-")?"-":""}${g}deg)`]:g?[b,`${i}(${g})`]:[b,`${i}(transparent)`]}let c=/^-?([a-z][a-z-]*?)-(.+)$/.exec(t);if(!c)return fe[t];
let[,n,s]=c,{mapping:l,prefixes:W}=Ne(),A=t.replace(/^-/,""),k=W.sort((O,G)=>G.length-O.length).find(O=>A.startsWith(`${O}-`));k&&(n=k,s=A.slice(k.length+1));let u=/^[[(]([a-z-]+):/.
exec(s)?.[1],y=s.startsWith("[")&&s.endsWith("]")?s.slice(1,-1).replace(/_/g," ").replace(/^[a-z-]+:/,""):void 0,C=y!==void 0&&!y.startsWith("var(")&&/\b(?:calc|min|max|clamp|mod|rem|sin|cos|tan|asin|acos|atan|atan2|pow|sqrt|hypot|log|exp|round)\(/.
test(y),E=C||y!==void 0&&/^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:cm|mm|Q|in|pc|pt|px|em|ex|ch|rem|lh|rlh|vw|vh|vmin|vmax|vb|vi|svw|svh|lvw|lvh|dvw|dvh|cqw|cqh|cqi|cqb|cqmin|cqmax)$/.
test(y),z=y!==void 0&&/^[+-]?(?:\d*\.)?\d+%$/.test(y),f=l[n];if(n==="decoration"&&(f=u?["length","number"].includes(u)?"text-decoration-thickness":"text-decorat\
ion-color":E||/^(?:\d|\[\d|auto$|from-font$)/.test(s)?"text-decoration-thickness":"text-decoration-color"),n==="stroke"&&(f=u?["length","number","percentage"].includes(
u)?"stroke-width":"stroke":E||z||/^\d|^\[\d/.test(s)?"stroke-width":"stroke"),/^mask-[xytblr]-(from|to)$/.test(n)&&u==="color"&&(f="color"),/^(from|via|to)$/.test(
n)&&(f=u?["length","percentage"].includes(u)?"background-position":"background-color":E||z?"background-position":"background-color"),n==="bg"){if(/^(auto|cover|contain)$/.
test(s))return["background-size",s];if(/^(fixed|local|scroll|clip-|origin-|repeat|no-repeat|gradient-to-|center|top|bottom|left|right|none)/.test(s))return;f=u?
{image:"background-image",length:"background-size",size:"background-size","bg-size":"background-size",percentage:"background-position",position:"background-posi\
tion"}[u]??"background-color":/^\[(?:repeating-)?(?:linear|radial|conic)-gradient\(|^\[url\(/.test(s)?"background-image":E||z?"background-position":"background-\
color"}if(n==="text"){if(/^(left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)$/.test(s))return;f=u?["length","percentage","absolute-\
size","relative-size"].includes(u)?"font-size":"color":/^(?:size-|xs(?:\/|$)|sm(?:\/|$)|base(?:\/|$)|lg(?:\/|$)|[2-9]?xl(?:\/|$))/.test(s)||E||z||y!==void 0&&/^(xx?-small|small|medium|large|xx?-large|xxx-large|larger|smaller)$/.
test(y)?"font-size":"color"}if(n==="font"&&(f=u?["family-name","generic-name"].includes(u)?"font-family":"font-weight":/^(family-|sans$|serif$|mono$)/.test(s)||
y!==void 0&&!y.startsWith("var(")&&!C&&!/^[\d.]/.test(y)?"font-family":"font-weight"),/^rounded(?:-(?:s|e|t|r|b|l|ss|se|es|ee|tl|tr|bl|br))?$/.test(n)&&(f="bord\
er-radius"),/^divide-(x|y)$/.test(n)&&s==="reverse"||n==="ring"&&s==="inset")return;if(/^(?:border|divide)(?:-(?:x|y|t|r|b|l|s|e|bs|be))?$/.test(n)){if(be.includes(
s))return;f=u?u==="length"?"border-width":"border-color":E||/^(?:\d+|\[\d.*\])$/.test(s)?"border-width":"border-color"}if(/^(ring|ring-offset|outline|outline-offset)$/.
test(n)){if(be.includes(s))return;f=n==="outline-offset"?"outline-width":u?u==="length"?"outline-width":"outline-color":E||/^(?:\d+|\[\d.*\])$/.test(s)?"outline\
-width":"outline-color"}if(["shadow","text-shadow","inset-shadow","drop-shadow"].includes(n)&&u==="color"&&(f="color"),n==="inset-ring"&&u==="color"&&(f="outlin\
e-color"),!f)return;let a=s;if(a.startsWith("[")&&a.endsWith("]")?a=a.slice(1,-1).replace(/_/g," ").replace(/^(color|length|number|percentage|family-name|generic-name|absolute-size|relative-size|image|url|size|bg-size|position):/,
""):a.startsWith("(")&&a.endsWith(")")?a=`var(${a.slice(1,-1).replace(/^(color|length|number|percentage|family-name|generic-name|absolute-size|relative-size|image|url|size|bg-size|position):/,
"")})`:/^color-/.test(a)?a=`var(--ui-color-${a.slice(6)})`:/^size-/.test(a)?a=`var(--ui-${f==="font-size"?"text":"size"}-${a.slice(5)})`:n==="font"&&a.startsWith(
"family-")?a=`var(--ui-font-${a.slice(7)})`:n==="font"&&a.startsWith("weight-")?a=`var(--ui-weight-${a.slice(7)})`:/^(p(?:[xytrblse]|bs|be)?|m(?:[xytrblse]|bs|be)?|gap(?:-[xy])?|space-[xy]|scroll-[pm](?:[xytrblse]|bs|be)?|border-spacing(?:-[xy])?)$/.
test(n)&&!/^\d|auto$/.test(a)?a=`var(--ui-space-${a})`:n==="leading"&&!/^\d|none$|tight$|snug$|normal$|relaxed$|loose$/.test(a)?a=`var(--ui-leading-${a})`:n.startsWith(
"rounded")&&!/^(none|sm|md|lg|xl|[2-4]xl|full)$/.test(a)&&(a=`var(--ui-radius-${a})`),/^grid-(cols|rows)$/.test(n)&&/^\d+$/.test(a)&&(a=`repeat(${a},minmax(0,1f\
r))`),/^auto-(cols|rows)$/.test(n)&&a==="fr"&&(a="minmax(0,1fr)"),/^auto-(cols|rows)$/.test(n)&&a==="min"&&(a="min-content"),/^auto-(cols|rows)$/.test(n)&&a==="\
max"&&(a="max-content"),n==="aspect"&&a==="square"&&(a="1/1"),n==="aspect"&&a==="video"&&(a="16/9"),a==="full"&&/^(width|height|.*-width|.*-height)$/.test(f)&&(a=
"100%"),a==="min"&&/width|height/.test(f)&&(a="min-content"),a==="max"&&/width|height/.test(f)&&(a="max-content"),a==="fit"&&/width|height/.test(f)&&(a="fit-con\
tent"),a==="none"&&f==="border-radius"&&(a="0"),f==="opacity"&&a==="100"&&(a="1"),/^scale(?:-[xyz])?$/.test(n)&&/^\d+(?:\.\d+)?$/.test(a)&&(a=String(Number(a)/100)),
/^(rotate(?:-[xyz])?|skew(?:-[xy])?|hue-rotate|backdrop-hue-rotate)$/.test(n)&&/^\d+(?:\.\d+)?$/.test(a)&&(a+="deg"),/^skew(?:-[xy])?$/.test(n)&&(a=`${n==="skew\
-x"?"skewX":n==="skew-y"?"skewY":"skew"}(${a})`),n!=="opacity"&&!(n==="drop-shadow"&&u==="color")&&/^(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(n)){let O=n.replace(/^backdrop-/,"");O!=="blur"&&O!=="drop-shadow"&&O!=="hue-rotate"&&/^\d+(?:\.\d+)?$/.test(a)&&(a=String(Number(a)/100)),a=`${O}(${a})`}return t.
startsWith("-")&&(a=`calc(-1 * ${a})`),[f,a]}function Ze(t,e,r,c){for(let n of t.matchAll(/\S+/g)){let s=n[0],l={...e,offset:e.offset+(n.index??0)};if(c?.has(s))
continue;let W=Qe(s),A=new Set,k=z=>{A.has(z.rule)||(A.add(z.rule),r.emit((0,se.withBaselineSubject)({...z,source:s},"CSS utility",s)))},u=0,y=0;for(let z=0;z<s.
length;z++){let f=s[z];if(f==="["||f==="(")u++;else if(f==="]"||f===")")u--;else if(f===":"&&u===0){let a=s.slice(y,z);for(let O of r.utilities?.variantThresholds(
a)??[])ne("width",O,l,{...r,emit:k});y=z+1}}let C;try{C=r.utilities?.(W)}catch(z){k(Y(l,"parse-error","error",`Cannot parse utility: ${z instanceof Error?z.message:
String(z)}`,"Repair the utility syntax before rerunning the check.",s));continue}if(C){for(let[z,f]of C)ne(z,f,l,{...r,emit:k});continue}let E=Ye(W.replace(/\/(\d+|\[.+\])$/,
""));if(E){ne(E[0],E[1],l,{...r,emit:k});let z=/\/(\d+|\[.+\])$/.exec(W);z&&ne(E[0]==="font-size"?"line-height":"opacity",E[0]==="font-size"?z[1].replace(/^\[|\]$/g,
""):/^\d+$/.test(z[1])?String(Number(z[1])/100):z[1].replace(/^\[|\]$/g,""),l,{...r,emit:k})}}}function et(t,e=!1){let r=new Set;try{(e?pe.default.parse(t):re.default.
parse(t)).walkRules(n=>{let s=n;for(;s;){if(s.type==="rule"){let l=s.selector;if(/\$|#\{/.test(l)||e&&l.includes("&"))return}if(e&&s.type==="atrule"){let l=s;if(/^(mixin|function|if|else|for|each|while)$/.
test(l.name)||/\$|#\{/.test(l.params))return}s=s.parent}try{(0,ye.default)(l=>{l.walkClasses(W=>{r.add(W.value)})}).processSync(n.selector)}catch{}})}catch{}return r}0&&(module.exports={checkCSS,checkClasses,checkStyle,collectLocalClasses,customPropertyResolver,diagnostic,fallbackUtilityRoots});
