"use strict";var Ue=Object.create;var ae=Object.defineProperty;var De=Object.getOwnPropertyDescriptor;var Ie=Object.getOwnPropertyNames;var Oe=Object.getPrototypeOf,Fe=Object.prototype.hasOwnProperty;var ve=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(r){throw e=0,r}},He=(t,e)=>{for(var r in e)ae(t,r,{get:e[r],enumerable:!0})},$e=(t,e,r,c)=>{
if(e&&typeof e=="object"||typeof e=="function")for(let o of Ie(e))!Fe.call(t,o)&&o!==r&&ae(t,o,{get:()=>e[o],enumerable:!(c=De(e,o))||c.enumerable});return t};var le=(t,e,r)=>(r=t!=null?Ue(Oe(t)):{},$e(e||!t||!t.__esModule?ae(r,"default",{value:t,enumerable:!0}):r,t)),Ke=t=>$e(ae({},"__esModule",{value:!0}),t);var Se=ve((ot,ke)=>{ke.exports=require("./vendor/postcss.cjs").postcss});var ze=ve((nt,xe)=>{xe.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var tt={};He(tt,{checkCSS:()=>Ge,checkClasses:()=>Ze,checkStyle:()=>oe,collectLocalClasses:()=>et,customPropertyResolver:()=>Te,diagnostic:()=>Q,fallbackUtilityRoots:()=>Xe});
module.exports=Ke(tt);var te=le(Se(),1),fe=le(ze(),1),ee=le(require("./vendor/postcss-value-parser.cjs"),1),be=le(require("./vendor/postcss-selector-parser.cjs"),1),
re=require("./application.cjs"),ce=/^(calc|min|max|clamp)$/,ge=new Set(["inherit","initial","unset","revert","revert-layer"]),me=["none","hidden","solid","dashe\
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
e))return{categories:["border","color"],keywords:[...me,...G]};if(/^border-spacing(?:-[xy])?$/.test(e))return{categories:["space","border"]};if(/^border-image(?:-source)?$/.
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
"size"],keywords:["auto","none"]}}function Q(t,e,r,c,o,s=""){let a=t.text.slice(0,Math.max(0,t.offset)),L=a.lastIndexOf(`
`);return{file:t.file,line:a.split(`
`).length,column:a.length-L,rule:e,severity:r,message:c,suggestion:o,source:s}}var he=t=>t.filter(e=>e.type!=="space"&&e.type!=="comment");function Re(t){return t.
flatMap(e=>{if(e.type!=="word"&&e.type!=="function"||!e.value.includes("*"))return[e];let r=e.value.split(/(?<!\\)(\*)/),c=e.sourceIndex;return r.flatMap((o,s)=>{
let a=c;return c+=o.length,e.type==="function"&&s===r.length-1?[{...e,value:o,sourceIndex:a}]:o?[{type:"word",value:o,sourceIndex:a,sourceEndIndex:c}]:[]})})}function Be(t,e){
let r=new Set,c=/^(?:min-|max-)?(width|height|inline-size|block-size)$/.exec(t)?.[1],o=/^grid-(?:template|auto)-(?:columns|rows)$/.test(t);if(!c&&!o)return r;let s=c===
"width"||c==="inline-size"?/^100[lsd]?vw$/i:/^100[lsd]?vh$/i;function a(V){if(V.type==="word"&&!o&&s.test(V.value)&&r.add(V),V.type!=="function"||V.unclosed)return;
let S=V.value.toLowerCase(),u=he(V.nodes);if(o&&(S==="repeat"||S==="minmax"))u.forEach(a);else if(S==="min"&&u.some(w=>w.type==="div"&&w.value===","))u.forEach(
(w,R)=>{R&&u[R-1].value!==","||R+1<u.length&&u[R+1].value!==","||(w.type==="word"&&w.value==="100%"&&(o||c==="width"||c==="inline-size")?r.add(w):o||a(w))});else if(!o&&
S==="calc"&&u[0]?.type==="word"&&s.test(u[0].value)&&u.length>1){for(let w=1;w<u.length;)if(u[w++].value!=="-"||(u[w]?.type==="word"&&/^\d+$/.test(u[w].value)&&
u[w+1]?.value==="*"&&(w+=2),u[w]?.type!=="function"||u[w++].value!=="var"))return;r.add(u[0])}}let L=he(e);return o?L.forEach(a):L.length===1&&a(L[0]),r}function oe(t,e,r,c,o){
let s=t.startsWith("--")?t:t.replace(/[A-Z]/g,g=>`-${g.toLowerCase()}`).toLowerCase().replace(/^-(?:webkit|moz|ms|o)-/,""),a=c.policy.semantic[s],L=a?{categories:[
a.category]}:_e(s),V=!L,S=L??(/var\(\s*--ui-/.test(e)?{categories:["color","font","text","leading","weight","space","radius","size","border","motion","opacity"]}:
void 0);if(!S)return;c.checked();let u=`${t}:${e}`,w=new Map,R,A="",z=!1,f=(g,k,$)=>{let _=/^Concrete value (.+?) in /.exec($)?.[1],x=_&&/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:[a-z]+|%)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(_);z&&(g==="parse-error"||g==="literal-token"&&_&&!x||g==="unknown-token"&&/Semantic token --ui-[\w-]*- is not defined/.test($))&&(g="unresolved",k="warnin\
g",$="Incomplete dynamic alias fragment: "+$);let U=k==="error"&&A?`${$} Via ${A}.`:$,h=k==="error"&&(A||c.separateLiteralValues&&g==="literal-token")?`${g}:${U}`:
g;w.has(h)||w.set(h,{rule:g,severity:k,message:U,root:R,alias:k==="error"&&A?A:void 0})},l=(0,ee.default)(e),I=new Set([...S.keywords??[],...ge]),T=s==="transit\
ion"||s==="animation",p=(g,k=S.categories)=>{if(g.startsWith("--ui-p-"))f("primitive-reference","error",`Primitive ${g} must be accessed through a semantic toke\
n.`);else if(g.startsWith("--ui-")){let $=c.policy.semantic[g];$?k.includes($.category)?s.endsWith("-duration")||s.endsWith("-delay")?$.type!=="duration"&&f("to\
ken-category","error",`${g} is not a duration token.`):s.endsWith("-timing-function")&&$.type!=="easing"&&f("token-category","error",`${g} is not an easing toke\
n.`):f("token-category","error",`${g} (${$.category}) does not match ${s} (${k.join(", ")}).`):/^--ui-(color|font|text|leading|weight|space|radius|size|border|motion|opacity)-/.
test(g)?f("unknown-token","error",`Semantic token ${g} is not defined in the policy.`):f("unresolved","warning",`Local UI custom property ${g} cannot be resolve\
d to a semantic token.`)}else f("unresolved","warning",`Custom property ${g} cannot be resolved to a semantic token.`)},b=Be(s,l.nodes),n=[...b].some(g=>g.value===
"100%"),d=g=>g.some(k=>(k.type==="word"||k.type==="div")&&/^[-+*/]$/.test(k.value)),m=g=>[...new Set([...g,...g.includes("space")?["size","border","text"]:[],"l\
eading"])],v=512,M=(g,k,$,_,x,U)=>{if(!ce.test(k))return W(g,k,$,_,x,U);let h=Re(g),j=$.some(C=>["space","size","border","text","radius"].includes(C));if(!j||!n)
return W(h,k,j?m($):$,_,x,U);let P=0;for(let C=0;C<=h.length;C++){if(C<h.length&&!(h[C].type==="div"&&h[C].value===","))continue;let H=h.slice(P,C);W(H,k,d(H)?m(
$):$,_,x,U),P=C+1}},W=(g,k="",$=S.categories,_=!1,x=o,U=[])=>{for(let h of g){if(h.type==="space"||h.type==="comment"||h.type==="div")continue;if(h.type==="func\
tion"){let P=h.value.toLowerCase();if(h.unclosed&&f("parse-error","error","Unclosed CSS value function."),!P&&ce.test(k)){let C=he(Re(h.nodes)),H=!0,q=!1,E=y=>{
H===y&&(q=!0),H=y};for(let y of C)if(y.type==="div")y.value!=="/"&&(q=!0),E(!0);else if(y.type==="word"&&/^[+*\/-]$/.test(y.value))E(!0);else if(y.type==="word"){
let N=y.value.match(/^([*\/])?([+-]?(?:\d*\.)?\d+(?:[a-z%]+)?)([*\/+-])?$/i);N?.[1]&&E(!0),E(!1),N?.[3]&&E(!0)}else E(!1);C.length?(q||H)&&f("parse-error","erro\
r","CSS math group has a missing operand or operator."):f("parse-error","error","Empty CSS math group.");let O=n&&d(C)?m($):$;W(C,k,O,_,x,U);continue}if(P==="va\
r"){let C=h.nodes.find(q=>q.type==="word");if(C){let q=C.value;if(c.policy.semantic[q]||/^--ui-(p|color|font|text|leading|weight|space|radius|size|border|motion|opacity)-/.
test(q)||!x||U.length>=32||v<=0)p(q,$);else{let E=x(q);!U.length&&!E.complete&&!E.candidates.length&&c.documentProperties&&(E=c.documentProperties(q)),E.complete||
p(q,$);for(let O of E.candidates){if(U.some(ne=>ne.resolve===O.resolve&&ne.name===q)){p(q,$);continue}if(v--<=0){p(q,$);break}let y=R;R=O.root;let N=A,X=z;A=`${N?
N+" -> ":""}${q}=${O.value}`,z||=!!O.fragments,M((0,ee.default)(O.value).nodes,k,$,_,O.resolve,[...U,{resolve:O.resolve,name:q}]),R=y,A=N,z=X}}}else f("parse-er\
ror","error","var() requires a custom property.");let H=h.nodes.findIndex(q=>q.type==="div"&&q.value===",");H>=0&&M(h.nodes.slice(H+1),k||P,$,_,x,U);continue}if(P===
"url")continue;if(["rgb","rgba","hsl","hsla","hwb","lab","lch","oklab","oklch","color"].includes(P)){$.includes("color")||f("token-category","error",`${P}() col\
or does not match ${s} (${$.join(", ")}).`);let C=h.nodes.findIndex(y=>y.type==="div"&&y.value==="/"),H=h.nodes.map((y,N)=>y.type==="div"&&y.value===","?N:-1).filter(
y=>y>=0),q=C>=0?C:/^(rgba|hsla)$/.test(P)&&H.length?H[H.length-1]:-1,E=q<0?h.nodes:h.nodes.slice(0,q),O=!1;(0,ee.default)(ee.default.stringify(E)).walk(y=>{y.type===
"function"&&(y.value==="var"||y.value==="env")&&(O=!0),y.type==="word"&&/\$|#\{/.test(y.value)&&(O=!0)}),O||f("literal-token","error",`Concrete ${P}() color nee\
ds a semantic color token.`),W(E,P,["color"],!1,x,U),q>=0&&W(h.nodes.slice(q+1),P,["opacity"],!1,x,U);continue}if(P==="color-mix"||/^(?:repeating-)?(?:linear|radial|conic)-gradient$/.
test(P)){$.includes("color")||f("token-category","error",`${P}() image/color does not match ${s} (${$.join(", ")}).`);let C=[[]];for(let y of h.nodes)y.type==="\
div"&&y.value===","?C.push([]):C[C.length-1].push(y);let H=y=>y.filter(N=>N.type!=="space"&&N.type!=="comment"),q=y=>{if(!y)return!1;if(y.type==="word")return/^[+-]?(?:\d*\.)?\d+(?:px|rem|em|%|vh|vw|ch|lh)$/.
test(y.value);if(y.type==="function"&&y.value==="var"){let N=y.nodes.find(X=>X.type==="word")?.value;return!!N&&["size","space"].includes(c.policy.semantic[N]?.
category)}return!1},E=0,O=H(C[0])[0];P==="color-mix"?(W(C[0],P,[],!1,x,U),E=1):(O?.type==="word"&&/^(to|in|from|at|circle|ellipse|closest-side|closest-corner|farthest-side|farthest-corner)$/.
test(O.value)||O?.type==="word"&&/^[+-]?(?:\d*\.)?\d+(?:deg|rad|grad|turn)$/.test(O.value)||P.includes("radial")&&C.length>=2&&q(O))&&(W(C[0],P,["size","space"],
!1,x,U),E=1);for(let y=E;y<C.length;y++){let N=H(C[y]);if(P!=="color-mix"&&y>E&&y<C.length-1&&N.length===1&&q(N[0])){W(N,P,["size","space"],!1,x,U);continue}N.length&&
W([N[0]],P,["color"],!1,x,U),W(N.slice(1),P,P==="color-mix"?["opacity"]:["size","space"],!1,x,U)}continue}if(P==="env"){f("unresolved","warning","Environment-de\
pendent CSS value cannot be statically verified.");continue}if(/^(calc|min|max|clamp|round|mod|rem|abs|sign|pow|sqrt|hypot|log|exp|sin|cos|tan|asin|acos|atan|atan2|linear-gradient|radial-gradient|conic-gradient|repeating-linear-gradient|repeating-radial-gradient|color-mix|drop-shadow|blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|translate[xyz3d]*|scale[xyz3d]*|rotate[xyz3d]*|skew[xy]*|matrix(?:3d)?|perspective|inset|circle|ellipse|polygon|rect|fit-content|repeat|minmax|cubic-bezier|steps|linear)$/.
test(P)){let C=P==="drop-shadow"?["size","space","border","color"]:P==="blur"?["size"]:/^(brightness|contrast|grayscale|invert|opacity|saturate|sepia)$/.test(P)?
["opacity"]:$,H=ce.test(P)&&(_||/var\(/.test(ee.default.stringify(h.nodes)));M(h.nodes,P,C,H,x,U)}else f("unresolved","warning",`CSS/Sass function ${h.value}() \
cannot be statically resolved.`);continue}let j=h.value.toLowerCase();if(h.type==="string"){h.unclosed&&f("parse-error","error","Unclosed CSS string."),(s==="fo\
nt-family"||s==="font")&&f("literal-token","error","Concrete font family needs a semantic font token.");continue}if(/\$|#\{|\{\{|\$\{/.test(j)){f("unresolved","\
warning","Sass or dynamic CSS value cannot be statically resolved.");continue}if(j.startsWith("--")){p(j,$);continue}V||/^(aspect-ratio|columns|tab-size)$/.test(
s)&&/^[+]?(?:\d*\.)?\d+$/.test(j)||s==="animation"&&!k&&(/^[+]?(?:\d*\.)?\d+$/.test(j)||/^(infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused)$/.
test(j))||/^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/.test(k)&&/^(from|r|g|b|h|s|l|w|a|c|x|y|z|none|srgb|srgb-linear|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz|xyz-d50|xyz-d65)$/.
test(j)||$.length===1&&$[0]==="opacity"&&/^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)$/.test(k)&&/^(1|100%)$/.test(j)||I.has(j)||/^(?:[+-]?0(?:\.0+)?)(?:[a-z%]+)?$/.
test(j)||b.has(h)||S.full&&j==="100%"&&!k||S.identity&&/^(?:[+]?1(?:\.0+)?|100%)$/.test(j)&&(!k||/^(scale|brightness|contrast|saturate|opacity)/.test(k))||/^[+*/-]$/.
test(j)||s==="flex"&&/^[+-]?(?:\d*\.)?\d+$/.test(j)||/^grid-/.test(s)&&(/^(?:\d*\.)?\d+fr$/.test(j)||k==="repeat"&&/^\d+$/.test(j)||k==="repeat"&&/^(auto-fit|auto-fill)$/.
test(j))||(/gradient$/.test(k)||/^(rotate|skew)/.test(k)||s==="rotate")&&/^[+-]?(?:\d*\.)?\d+(?:deg|rad|grad|turn)$/.test(j)||$.length===1&&$[0]==="opacity"&&j===
"100%"&&(k==="color-mix"||/^(calc|min|max|clamp)$/.test(k)&&_)||_&&ce.test(k)&&/^(?:[*\/])?[+-]?(?:\d*\.)?\d+(?:[*\/+-])?$/.test(j)||k==="color-mix"&&/^(in|srgb|srgb-linear|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch|shorter|longer|increasing|decreasing|hue)$/.
test(j)||/gradient$/.test(k)&&/^(to|in|left|right|top|bottom|circle|ellipse|closest-side|closest-corner|farthest-side|farthest-corner|at|center|srgb|srgb-linear|lab|oklab|xyz|xyz-d50|xyz-d65|hsl|hwb|lch|oklch|shorter|longer|increasing|decreasing|hue)$/.
test(j)||T&&!/^(?:[+-]?(?:\d*\.)?\d+(?:[a-z%]+)?|#[\da-f]+)$/.test(j)&&(s==="transition"&&/^(?:all|opacity|color|background(?:-color)?|border(?:-color)?|transform|width|height|[a-z]+(?:-[a-z]+)+)$/.
test(j)&&!/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end)$/.test(j)||s==="animation"&&!/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end|infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused)$/.
test(j))||f("literal-token","error",`Concrete value ${h.value} in ${s} needs a semantic token or a justified exception.`)}};W(l.nodes);for(let g of w.values()){
let k=Q(r,g.rule,g.severity,g.message,g.rule==="unresolved"?"Review this unresolved value; use an explicit semantic token where possible.":"Use a semantic token\
 of the matching category, or record a narrow reasoned exception.",u+(g.alias?" :: "+g.alias:""));if(g.root&&g.severity==="error"&&(k.document_root=g.root),g.severity!==
"error"){c.emit(k);continue}let $=g.alias?g.message.slice(0,-(g.alias.length+6)):g.message;c.emit((0,re.withBaselineSubject)(k,"CSS declaration",s,ie(e),ie($),ie(
g.alias??"")))}}var We=()=>({anchors:[],terminal:[],required:[],wildcard:!0,excluded:[],selector:"",conditions:[],simple:!1,controlled:!1,subjectKnown:!1});function de(t){
if(!t)return[We()];try{let e=[];(0,be.default)(r=>{for(let c of r.nodes){let o=[],s=[],a=[],L=[],V=[],S=!1,u=!1,w=[],R=[],A=!1,z=t.parent?.type!=="rule",f=t.parent?.
type!=="rule",l,I,T=()=>{a=s,V=L,u=S,R=w,o.push(...s),s.length!==1&&(z=!1),I=l,s=[],L=[],S=!1,w=[],l=void 0};for(let p of c.nodes)if(p.type==="combinator")T(),f=
!1,/^\s*$|^\s*>\s*$/.test(p.value)||(z=!1);else if(p.type==="class"||p.type==="id"||p.type==="tag"){let b=`${p.type}:${p.value}`;s.push(b),L.push(b),p.type==="t\
ag"&&p.namespace&&(z=!1,f=!1)}else if(p.type==="pseudo")if((p.value.startsWith("::")||/^:(before|after|first-line|first-letter)$/i.test(p.value))&&(l=p.value.toLowerCase().
replace(/^:(?!:)/,"::")),p.value===":host"){if(s.push(":host"),L.push(":host"),p.nodes?.length&&(A=!0,f=!1),p.nodes?.length===1&&p.nodes[0].nodes.every(b=>["cla\
ss","id","tag","attribute","comment"].includes(b.type))){for(let b of p.nodes[0].nodes)if(b.type==="class"||b.type==="id"||b.type==="tag"){let n=`${b.type}:${b.
value}`;s.push(n),L.push(n)}}p.nodes?.some(b=>b.nodes.some(n=>n.type!=="attribute"))&&(z=!1)}else{if(A=!0,p.value===":not"){(p.nodes?.length!==1||p.nodes[0].nodes.
length!==1||!["class","id","tag"].includes(p.nodes[0].nodes[0].type))&&(f=!1);for(let b of p.nodes??[])if(b.nodes.length===1){let n=b.nodes[0];(n.type==="class"||
n.type==="id"||n.type==="tag")&&w.push(`${n.type}:${n.value}`),n.type==="tag"&&n.namespace&&(f=!1)}}else if(p.nodes?.length){f=!1,p.walk(b=>{(b.type==="class"||
b.type==="id"||b.type==="tag")&&s.push(`${b.type}:${b.value}`)});for(let b of p.nodes)b.nodes.some(n=>n.type==="class"||n.type==="id"||n.type==="tag")||(S=!0)}p.
nodes?.length&&(p.value!==":not"||p.nodes.some(b=>b.nodes.some(n=>n.type!=="attribute")))&&(z=!1)}else p.type==="attribute"?(A=!0,f=!1):p.type!=="comment"&&(z=!1,
f=!1);T(),e.push({anchors:o,terminal:a,required:V,wildcard:u,excluded:R,selector:c.toString(),conditions:[],simple:o.length===1&&!A,controlled:z,subjectKnown:f,
pseudoElement:I})}}).processSync(t.selector);for(let r=t.parent;r;r=r.parent)if(r.type==="atrule"){let c=r;for(let o of e)/^(media|container|supports|layer)$/.test(
c.name)||(o.controlled=!1),c.name!=="layer"&&o.conditions.push(`${c.name}:${c.params}`)}return e}catch{return[We()]}}function Ne(t,e,r,c,o="all"){let s=new Map,
a=n=>{let d=s.get(n);return d||(d=de(te.default.rule({selector:n})),s.set(n,d)),d},L=new Map,V=(n,d)=>n.walkDecls(m=>{if(!m.prop.startsWith("--"))return;for(let W=m.
parent;W;W=W.parent)if(W.type==="atrule"&&/^(mixin|function)$/.test(W.name))return;let v=de(m.parent?.type==="rule"?m.parent:void 0),M=L.get(m.prop)??[];M.push(
{value:m.value,scopes:v,candidateOnly:d}),L.set(m.prop,M)});V(t,!1);for(let n of e.siblingStyles??[])try{V(n.scss?fe.default.parse(n.css):te.default.parse(n.css),
!0)}catch{}let S=new Set(e.registeredCustomProperties);t.walkAtRules("property",n=>{S.add(n.params.trim())});let u=n=>({subjectSelectors:n.selectors,partialSubject:!0,
subjectClassesUnknown:n.subjectClassesUnknown,subjectIdUnknown:n.subjectIdUnknown,subjectOptionalSelectors:n.subjectOptionalSelectors}),w=(n,d)=>!!n.subjectClassesUnknown&&
d.startsWith("class:")||!!n.subjectIdUnknown&&d.startsWith("id:")||!!n.subjectOptionalSelectors?.some(m=>a(m).some(v=>v.terminal.includes(d))),R=(n,d)=>{let m=n.
subjectSelectors;if(!m)return!0;if(!d.subjectKnown&&!n.partialSubject)return!1;let v=new Set(m.flatMap(W=>a(W).flatMap(g=>g.terminal))),M=W=>w(n,W);return d.required.
every(W=>M(W)||v.has(W))&&!d.excluded.some(W=>!M(W)&&v.has(W))},A=(n,d)=>{let m=n.selector;return!R(n,d)||!d.controlled?!1:m===":host"?!!e.componentStyles&&d.anchors.
length===1&&d.terminal[0]===":host":m===d.selector&&d.simple},z=(n,d)=>{let m=n.selector;if(!R(n,d))return!1;if(m===":host")return e.componentStyles?!0:n.origin?.
host?R(u(n.origin),d)||!!e.nativeSubjects?.some(M=>!M.hostDetached&&M.applicationId===n.applicationId&&R(u(M),d)):!1;if((n.partialSubject||n.subjectClassesUnknown||
n.subjectIdUnknown||n.subjectOptionalSelectors?.length)&&(d.anchors.some(W=>w(n,W))||!d.required.length))return!0;let v=a(m);return v.length===1&&v[0].simple&&v[0].
controlled&&v[0].terminal.some(M=>d.anchors.includes(M)||d.wildcard&&!d.required.length)},f=new WeakMap,l=1,I=n=>{if(!n)return 0;let d=f.get(n);return d||(d=l++,
f.set(n,d)),d},T=new Map,p=new Map,b=(n,d,m,v,M="all")=>{let W=`${I(v)}:${I(d)}:${I(m)}:${M}:${JSON.stringify(n)}`,g=T.get(W);if(g)return g;let k=x=>{let U=(e.scopedCustomProperties??
[]).filter(i=>(M!=="own"||!i.incomingHost)&&(!v||!i.applicationId||i.applicationId===v)),h=d&&e.nativeSubjects?.find(i=>i.subjectId===d&&(!v||i.applicationId===
v)),j=e.hostSubjects?.find(i=>i.applicationId===v),P=m&&v&&j?j:m,C=P?u(P):d&&(U.find(i=>i.subjectId===d&&!i.inherited&&i.partialSubject)??U.find(i=>i.subjectId===
d&&!i.inherited)??(h?u(h):void 0));p.has(v)||p.set(v,{selectors:[":host"],host:!0,applicationId:v});let H=j??m??p.get(v),q=L.get(x)??[],E=[],O=new Map,y=e.customPropertyWrites!==
void 0&&e.customPropertyWrites!=="unknown",N=!r&&n.every(i=>i.controlled)&&y&&!S.has(x),X=P?n.some(i=>R(u(P),i)):h?n.some(i=>R(u(h),i)):!!j&&n.some(i=>R(u(j),i)||
e.nativeSubjects?.some(B=>!B.hostDetached&&B.applicationId===v&&R(u(B),i)));if((h?.untrackedSupply||j?.untrackedSupply&&!h?.hostDetached&&X)&&(N=!1),M!=="own"&&
j?.supply&&!h?.hostDetached&&X&&!(S.has(x)&&(d||n.every(i=>!!i.pseudoElement)))){let i=j.supply(x);E.push(...i.candidates),i.candidates.length&&(N=!1)}if(M==="a\
ll"&&h?.sameHost&&X&&!(S.has(x)&&n.every(i=>!!i.pseudoElement))){let i=h.sameHost(x);E.push(...i.candidates),i.candidates.length&&(N=!1)}if(M==="all"&&h&&!h.hostDetached&&
!S.has(x)){let i=e.hostInheritance?.get(h)?.(x);i?.candidates.length&&(E.push(...i.candidates),N=!1)}if(!S.has(x))for(let i of h?.nativeAncestors??[]){i.untrackedSupply&&
(N=!1);let B=i.sameHost?.(x);B?.candidates.length&&(E.push(...B.candidates),N=!1);for(let K of q)for(let J of K.scopes)!J.subjectKnown||J.pseudoElement||J.terminal.
includes(":host")||!R(u(i),J)||(E.push({value:K.value,resolve:b([J],i.subjectId,void 0,i.applicationId)}),N=!1);for(let K of U)if(K.name===x&&K.subjectId===i.subjectId&&
!K.inherited){for(let J of K.values)E.push({value:J,resolve:b(i.selectors.flatMap(a),i.subjectId,void 0,i.applicationId),fragments:!!K.fragments&&!K.wholeValues?.
includes(J)});N=!1}}let ne=new Set;for(let i of n){let B=U.filter(D=>D.name===x&&(m?D.selector===":host":!d||D.subjectId===d||D.selector===":host"&&!h?.hostDetached)),
K=B.filter(D=>A(D,i)),J=K.length>0&&K.every(D=>D.complete&&D.values.length>0&&D.values.every(Y=>!!Y.trim()&&!ge.has(Y.trim().toLowerCase())));for(let D of B){let Y=!!m||
!d&&(i.terminal.includes(":host")||!e.componentStyles&&!!D.origin?.host&&R(u(D.origin),i));!((D.inherited||i.pseudoElement||D.selector===":host"&&!Y)&&S.has(x))&&
z(D,i)&&ne.add(D)}(K.length&&!J||y&&e.customPropertyWrites!=="unknown"&&e.customPropertyWrites?.has(x)&&!J)&&(N=!1);let ye=J;for(let D of q){let Y=!1;for(let F of D.
scopes){if(!e.componentStyles&&F.terminal.includes(":host"))continue;let se=!!e.componentStyles&&F.terminal.includes(":host")&&!i.terminal.includes(":host");if(se&&
h?.hostDetached||e.componentStyles&&m&&!F.terminal.includes(":host")||D.candidateOnly&&e.componentStyles&&!C&&!i.terminal.includes(":host")&&!se||F.pseudoElement&&
F.pseudoElement!==i.pseudoElement||!F.pseudoElement&&i.pseudoElement&&S.has(x)||se&&S.has(x))continue;F.controlled||(N=!1);let Ee=i.simple&&F.excluded.some(Z=>i.
terminal.includes(Z)),we=F.required.length?F.required:F.terminal;if(se&&j?R(u(j),F):C?se||R({...C,partialSubject:!0},F):!Ee&&(!F.required.length&&F.wildcard||!we.
length||we.some(Z=>Z===":host"?e.componentStyles:i.anchors.includes(Z)))){Y=!0;let Z=O.get(D)??new Set;Z.add(F),O.set(D,Z);let qe=F.conditions.every(pe=>i.conditions.
includes(pe)),Ve=!!C&&[...F.required,...F.excluded].some(pe=>w(C,pe)),Me=!C||!se&&!Ve&&R({...C,partialSubject:!1,subjectClassesUnknown:!1,subjectIdUnknown:!1,subjectOptionalSelectors:[]},
F);!D.candidateOnly&&F.controlled&&qe&&Me&&(F.simple||F.selector===i.selector)&&(ye=!0)}}Y&&ge.has(D.value.trim().toLowerCase())&&(N=!1)}ye||(N=!1)}for(let[i,B]of O)
if(d)for(let K of B)E.push({value:i.value,resolve:b([K],K.terminal.includes(":host")?void 0:d,K.terminal.includes(":host")?H:m,v)});else E.push({value:i.value,resolve:b(
[...B],void 0,m,v)});for(let i of ne)for(let B of i.values){let K=i.origin?i.origin.selectors.flatMap(a):n;E.push({value:B,resolve:b(K,i.origin?i.origin.subjectId:
i.subjectId??d,i.origin?i.origin.host?i.origin:void 0:m,i.origin?.applicationId??i.applicationId??v),fragments:!!i.fragments&&!i.wholeValues?.includes(B)})}if(!(S.
has(x)&&n.every(i=>i.pseudoElement)))for(let i of e.customPropertyValues?.get(x)??[])E.push({value:i,resolve:b(n,d,m,v)});return{complete:N,candidates:E}},$=new Set,
_=x=>{if($.has(x))return{complete:!1,candidates:[]};$.add(x);try{return k(x)}finally{$.delete(x)}};return T.set(W,_),_};return n=>{if(c)return b(n,c.subjectId,c.
host?c:void 0,c.applicationId,o);if(!e.hostSubjects?.length)return b(n);let d=e.hostSubjects.flatMap(m=>n.flatMap(v=>{if(e.componentStyles&&v.terminal.includes(
":host"))return[b([v],void 0,m,m.applicationId)];let W=(e.nativeSubjects?.filter(g=>g.applicationId===m.applicationId&&R(u(g),v))??[]).map(g=>b([v],g.subjectId,
void 0,m.applicationId));return e.componentStyles&&W.length||!e.componentStyles&&e.hostConsumers&&!e.hostConsumers.has(m)?W:!e.componentStyles&&W.length?[b([v],
void 0,void 0,m.applicationId),...W]:[b([v],void 0,void 0,m.applicationId)]}));return m=>{let v=d.map(M=>M(m));return{complete:v.length>0&&v.every(M=>M.complete),
candidates:v.flatMap(M=>M.candidates)}}}}function Te(t,e,r="all"){let c=e.selectors.flatMap(o=>de(te.default.rule({selector:o})));return Ne(te.default.root(),t,
!1,e,r)(c)}function ie(t){return(0,ee.default)(t).walk(e=>{if(e.type==="function"&&e.value.toLowerCase()==="selector")return!1;if(e.type==="function"&&e.value.toLowerCase()===
"style"){e.before="",e.after="";let r=e.nodes.find(c=>c.type==="div"&&c.value===":");return r?.type==="div"&&(r.before="",r.after=""),!1}e.type==="space"&&(e.value=
" "),(e.type==="function"||e.type==="div")&&(e.before="",e.after="")}).toString().trim()}function Pe(t){let e=[];for(let r=t.parent;r;r=r.parent)if(r.type==="ru\
le"&&e.push(JSON.stringify(["selector",r.selector])),r.type==="atrule"){let c=r,o=/^(media|container)$/i.test(c.name)?ie(c.params):c.params;e.push(JSON.stringify(
["at-rule",c.name,o]))}return["Stylesheet",...e.reverse()]}function Je(t){if(t.parent?.type!=="rule"||!/^(?:1px|-1px|inset\(50%\))$/.test(t.value))return!1;let e=new Map;
for(let s of t.parent.nodes){if(s.type==="comment")continue;if(s.type!=="decl")return!1;let a=s.prop.toLowerCase();if(e.has(a)||/^(?:all|overflow-.+|white-space-.+|text-wrap.*)$/.
test(a))return!1;e.set(a,s.value)}let r=(s,a)=>e.get(s)===a,c=r("width","1px")&&r("height","1px"),o=r("inline-size","1px")&&r("block-size","1px");return!(c||o)||
!r("position","absolute")||!r("overflow","hidden")||!r("clip-path","inset(50%)")||!r("white-space","nowrap")?!1:c&&/^(width|height)$/.test(t.prop)||o&&/^(inline-size|block-size)$/.
test(t.prop)||t.prop==="clip-path"||t.prop==="margin"&&t.value==="-1px"}function Ge(t,e,r,c=!1){try{let o=c?fe.default.parse(t):te.default.parse(t),s=Ne(o,r,c);
o.walkAtRules(a=>{if(/^(media|container)$/.test(a.name)){let L=`@${a.name} ${a.params}`,V={...e,offset:e.offset+(a.source?.start?.offset??0)};if(/\$|#\{/.test(a.
params))r.emit(Q(V,"unresolved","warning","Dynamic query threshold cannot be resolved without Sass expansion.","Review compiled queries separately.",L));else if(/[+-]?(?:\d*\.)?\d+(?:px|em|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc)\b/i.
test(a.params)){let S=Q(V,"literal-token","error","Fixed query dimensions need an explicit geometry exception.","Record a narrow exception explaining the respon\
sive threshold.",L),u=(0,re.withBaselineSubject)(S,"CSS at-rule",a.name,ie(a.params));r.emit((0,re.withBaselineContext)(u,...Pe(a)))}}if(/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.
test(a.name)&&(c||/\$|#\{/.test(a.params))){let L=a.source?.start?.offset??0;r.emit(Q({...e,offset:e.offset+L},"unresolved","warning",`Sass @${a.name} requires \
expansion; its resulting declarations are unverified.`,"Review compiled styles separately or replace with statically inspectable declarations.",a.toString()))}}),
o.walkDecls(a=>{if(c&&a.prop.startsWith("$")){r.emit(Q({...e,offset:e.offset+(a.source?.start?.offset??0)},"unresolved","warning","Sass variable requires expans\
ion before its use can be verified.","Review compiled styles separately.",a.toString()));return}let L=a.source?.start?.offset??0;a.prop.startsWith("--")&&r.recordProperty?.(
a.prop,e.file);let V=a.parent?.type==="rule"?a.parent.selector:void 0;if(Je(a)){r.checked();return}let S=V?`${V}{${a.toString()}}`:a.toString(),u=`${a.prop}:${a.
value} :: `,w={...r,emit:R=>{let A={...R,source:S+(R.source.startsWith(u)?" :: "+R.source.slice(u.length):"")};r.emit(R.severity==="error"?(0,re.withBaselineContext)(
A,...Pe(a)):A)}};oe(a.prop,a.value,{...e,offset:e.offset+L},w,s(de(a.parent?.type==="rule"?a.parent:void 0)))})}catch(o){let s=o,L=t.split(`
`).slice(0,Math.max(0,(s.line??1)-1)).reduce((V,S)=>V+S.length+1,0)+(s.column??1)-1;r.emit(Q({...e,offset:e.offset+L},"parse-error","error",s.reason??s.message??
"Cannot parse CSS.","Repair CSS syntax before rerunning the check.",t))}}function Qe(t){let e=0,r=0;for(let c=0;c<t.length;c++)t[c]==="["||t[c]==="("?e++:t[c]===
"]"||t[c]===")"?e--:t[c]===":"&&e===0&&(r=c+1);return t.slice(r).replace(/^!/,"").replace(/!$/,"")}var ue={"sr-only":["width","1px"],border:["border-width","1px"],
ring:["border-width","1px"],outline:["border-width","1px"],rounded:["border-radius","default"],shadow:["box-shadow","default"],blur:["filter","default"],"backdr\
op-blur":["filter","default"]};for(let t of["grayscale","invert","sepia","backdrop-grayscale","backdrop-invert","backdrop-sepia"])ue[t]=[t.startsWith("backdrop-")?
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
return[...Object.keys(ue),...Ae().prefixes]}function Ye(t){if(t==="sr-only")return ue[t];let e=/^\[([\w-]+):(.+)\]$/.exec(t);if(e)return[e[1],e[2].replace(/_/g,
" ")];let r=/^-?(bg|mask)-(linear|radial|conic)(?:-(.+))?$/.exec(t);if(r){let[,I,T,p]=r;if(I==="mask"&&/^(from|to)(?:-|$)/.test(p??"")){let d=p.replace(/^(from|to)-/,
""),m=/^[[(]([a-z-]+):/.exec(d)?.[1],v=d.startsWith("(")?`var(${d.slice(1,-1).replace(/^[a-z-]+:/,"")})`:d.startsWith("[")?d.slice(1,-1).replace(/^[a-z-]+:/,"").
replace(/_/g," "):d;return[m==="color"?"color":"mask-position",v]}if(I==="mask"&&T==="radial"&&p){if(["circle","ellipse"].includes(p))return;let d=p.startsWith(
"at-"),m=d?p.slice(3):p,v=m.startsWith("(")?`var(${m.slice(1,-1).replace(/^[a-z-]+:/,"")})`:m.startsWith("[")?m.slice(1,-1).replace(/^[a-z-]+:/,"").replace(/_/g,
" "):m;return[d?"mask-position":"mask-size",v]}let b=I==="mask"?"mask-image":"background-image",n=`${T}-gradient`;return p?.startsWith("[")&&p.endsWith("]")?[b,
`${n}(${p.slice(1,-1).replace(/_/g," ")})`]:p?.startsWith("(")&&p.endsWith(")")?[b,`${n}(var(${p.slice(1,-1)}))`]:T==="linear"&&/^to-(t|tr|r|br|b|bl|l|tl)$/.test(
p??"")?[b,`linear-gradient(to ${{t:"top",tr:"top right",r:"right",br:"bottom right",b:"bottom",bl:"bottom left",l:"left",tl:"top left"}[p.slice(3)]})`]:/^\d+(?:\.\d+)?$/.
test(p??"")?[b,`${n}(${t.startsWith("-")?"-":""}${p}deg)`]:p?[b,`${n}(${p})`]:[b,`${n}(transparent)`]}let c=/^-?([a-z][a-z-]*?)-(.+)$/.exec(t);if(!c)return ue[t];
let[,o,s]=c,{mapping:a,prefixes:L}=Ae(),V=t.replace(/^-/,""),S=L.sort((I,T)=>T.length-I.length).find(I=>V.startsWith(`${I}-`));S&&(o=S,s=V.slice(S.length+1));let u=/^[[(]([a-z-]+):/.
exec(s)?.[1],w=s.startsWith("[")&&s.endsWith("]")?s.slice(1,-1).replace(/_/g," ").replace(/^[a-z-]+:/,""):void 0,R=w!==void 0&&!w.startsWith("var(")&&/\b(?:calc|min|max|clamp|mod|rem|sin|cos|tan|asin|acos|atan|atan2|pow|sqrt|hypot|log|exp|round)\(/.
test(w),A=R||w!==void 0&&/^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:cm|mm|Q|in|pc|pt|px|em|ex|ch|rem|lh|rlh|vw|vh|vmin|vmax|vb|vi|svw|svh|lvw|lvh|dvw|dvh|cqw|cqh|cqi|cqb|cqmin|cqmax)$/.
test(w),z=w!==void 0&&/^[+-]?(?:\d*\.)?\d+%$/.test(w),f=a[o];if(o==="decoration"&&(f=u?["length","number"].includes(u)?"text-decoration-thickness":"text-decorat\
ion-color":A||/^(?:\d|\[\d|auto$|from-font$)/.test(s)?"text-decoration-thickness":"text-decoration-color"),o==="stroke"&&(f=u?["length","number","percentage"].includes(
u)?"stroke-width":"stroke":A||z||/^\d|^\[\d/.test(s)?"stroke-width":"stroke"),/^mask-[xytblr]-(from|to)$/.test(o)&&u==="color"&&(f="color"),/^(from|via|to)$/.test(
o)&&(f=u?["length","percentage"].includes(u)?"background-position":"background-color":A||z?"background-position":"background-color"),o==="bg"){if(/^(auto|cover|contain)$/.
test(s))return["background-size",s];if(/^(fixed|local|scroll|clip-|origin-|repeat|no-repeat|gradient-to-|center|top|bottom|left|right|none)/.test(s))return;f=u?
{image:"background-image",length:"background-size",size:"background-size","bg-size":"background-size",percentage:"background-position",position:"background-posi\
tion"}[u]??"background-color":/^\[(?:repeating-)?(?:linear|radial|conic)-gradient\(|^\[url\(/.test(s)?"background-image":A||z?"background-position":"background-\
color"}if(o==="text"){if(/^(left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)$/.test(s))return;f=u?["length","percentage","absolute-\
size","relative-size"].includes(u)?"font-size":"color":/^(?:size-|xs(?:\/|$)|sm(?:\/|$)|base(?:\/|$)|lg(?:\/|$)|[2-9]?xl(?:\/|$))/.test(s)||A||z||w!==void 0&&/^(xx?-small|small|medium|large|xx?-large|xxx-large|larger|smaller)$/.
test(w)?"font-size":"color"}if(o==="font"&&(f=u?["family-name","generic-name"].includes(u)?"font-family":"font-weight":/^(family-|sans$|serif$|mono$)/.test(s)||
w!==void 0&&!w.startsWith("var(")&&!R&&!/^[\d.]/.test(w)?"font-family":"font-weight"),/^rounded(?:-(?:s|e|t|r|b|l|ss|se|es|ee|tl|tr|bl|br))?$/.test(o)&&(f="bord\
er-radius"),/^divide-(x|y)$/.test(o)&&s==="reverse"||o==="ring"&&s==="inset")return;if(/^(?:border|divide)(?:-(?:x|y|t|r|b|l|s|e|bs|be))?$/.test(o)){if(me.includes(
s))return;f=u?u==="length"?"border-width":"border-color":A||/^(?:\d+|\[\d.*\])$/.test(s)?"border-width":"border-color"}if(/^(ring|ring-offset|outline|outline-offset)$/.
test(o)){if(me.includes(s))return;f=o==="outline-offset"?"outline-width":u?u==="length"?"outline-width":"outline-color":A||/^(?:\d+|\[\d.*\])$/.test(s)?"outline\
-width":"outline-color"}if(["shadow","text-shadow","inset-shadow","drop-shadow"].includes(o)&&u==="color"&&(f="color"),o==="inset-ring"&&u==="color"&&(f="outlin\
e-color"),!f)return;let l=s;if(l.startsWith("[")&&l.endsWith("]")?l=l.slice(1,-1).replace(/_/g," ").replace(/^(color|length|number|percentage|family-name|generic-name|absolute-size|relative-size|image|url|size|bg-size|position):/,
""):l.startsWith("(")&&l.endsWith(")")?l=`var(${l.slice(1,-1).replace(/^(color|length|number|percentage|family-name|generic-name|absolute-size|relative-size|image|url|size|bg-size|position):/,
"")})`:/^color-/.test(l)?l=`var(--ui-color-${l.slice(6)})`:/^size-/.test(l)?l=`var(--ui-${f==="font-size"?"text":"size"}-${l.slice(5)})`:o==="font"&&l.startsWith(
"family-")?l=`var(--ui-font-${l.slice(7)})`:o==="font"&&l.startsWith("weight-")?l=`var(--ui-weight-${l.slice(7)})`:/^(p(?:[xytrblse]|bs|be)?|m(?:[xytrblse]|bs|be)?|gap(?:-[xy])?|space-[xy]|scroll-[pm](?:[xytrblse]|bs|be)?|border-spacing(?:-[xy])?)$/.
test(o)&&!/^\d|auto$/.test(l)?l=`var(--ui-space-${l})`:o==="leading"&&!/^\d|none$|tight$|snug$|normal$|relaxed$|loose$/.test(l)?l=`var(--ui-leading-${l})`:o.startsWith(
"rounded")&&!/^(none|sm|md|lg|xl|[2-4]xl|full)$/.test(l)&&(l=`var(--ui-radius-${l})`),/^grid-(cols|rows)$/.test(o)&&/^\d+$/.test(l)&&(l=`repeat(${l},minmax(0,1f\
r))`),/^auto-(cols|rows)$/.test(o)&&l==="fr"&&(l="minmax(0,1fr)"),/^auto-(cols|rows)$/.test(o)&&l==="min"&&(l="min-content"),/^auto-(cols|rows)$/.test(o)&&l==="\
max"&&(l="max-content"),o==="aspect"&&l==="square"&&(l="1/1"),o==="aspect"&&l==="video"&&(l="16/9"),l==="full"&&/^(width|height|.*-width|.*-height)$/.test(f)&&(l=
"100%"),l==="min"&&/width|height/.test(f)&&(l="min-content"),l==="max"&&/width|height/.test(f)&&(l="max-content"),l==="fit"&&/width|height/.test(f)&&(l="fit-con\
tent"),l==="none"&&f==="border-radius"&&(l="0"),f==="opacity"&&l==="100"&&(l="1"),/^scale(?:-[xyz])?$/.test(o)&&/^\d+(?:\.\d+)?$/.test(l)&&(l=String(Number(l)/100)),
/^(rotate(?:-[xyz])?|skew(?:-[xy])?|hue-rotate|backdrop-hue-rotate)$/.test(o)&&/^\d+(?:\.\d+)?$/.test(l)&&(l+="deg"),/^skew(?:-[xy])?$/.test(o)&&(l=`${o==="skew\
-x"?"skewX":o==="skew-y"?"skewY":"skew"}(${l})`),o!=="opacity"&&!(o==="drop-shadow"&&u==="color")&&/^(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(o)){let I=o.replace(/^backdrop-/,"");I!=="blur"&&I!=="drop-shadow"&&I!=="hue-rotate"&&/^\d+(?:\.\d+)?$/.test(l)&&(l=String(Number(l)/100)),l=`${I}(${l})`}return t.
startsWith("-")&&(l=`calc(-1 * ${l})`),[f,l]}function Ze(t,e,r,c){for(let o of t.matchAll(/\S+/g)){let s=o[0],a={...e,offset:e.offset+(o.index??0)};if(c?.has(s))
continue;let L=Qe(s),V=new Set,S=z=>{V.has(z.rule)||(V.add(z.rule),r.emit((0,re.withBaselineSubject)({...z,source:s},"CSS utility",s)))},u=0,w=0;for(let z=0;z<s.
length;z++){let f=s[z];if(f==="["||f==="(")u++;else if(f==="]"||f===")")u--;else if(f===":"&&u===0){let l=s.slice(w,z);for(let I of r.utilities?.variantThresholds(
l)??[])oe("width",I,a,{...r,emit:S});w=z+1}}let R;try{R=r.utilities?.(L)}catch(z){S(Q(a,"parse-error","error",`Cannot parse utility: ${z instanceof Error?z.message:
String(z)}`,"Repair the utility syntax before rerunning the check.",s));continue}if(R){for(let[z,f]of R)oe(z,f,a,{...r,emit:S});continue}let A=Ye(L.replace(/\/(\d+|\[.+\])$/,
""));if(A){oe(A[0],A[1],a,{...r,emit:S});let z=/\/(\d+|\[.+\])$/.exec(L);z&&oe(A[0]==="font-size"?"line-height":"opacity",A[0]==="font-size"?z[1].replace(/^\[|\]$/g,
""):/^\d+$/.test(z[1])?String(Number(z[1])/100):z[1].replace(/^\[|\]$/g,""),a,{...r,emit:S})}}}function et(t,e=!1){let r=new Set;try{(e?fe.default.parse(t):te.default.
parse(t)).walkRules(o=>{let s=o;for(;s;){if(s.type==="rule"){let a=s.selector;if(/\$|#\{/.test(a)||e&&a.includes("&"))return}if(e&&s.type==="atrule"){let a=s;if(/^(mixin|function|if|else|for|each|while)$/.
test(a.name)||/\$|#\{/.test(a.params))return}s=s.parent}try{(0,be.default)(a=>{a.walkClasses(L=>{r.add(L.value)})}).processSync(o.selector)}catch{}})}catch{}return r}0&&(module.exports={checkCSS,checkClasses,checkStyle,collectLocalClasses,customPropertyResolver,diagnostic,fallbackUtilityRoots});
