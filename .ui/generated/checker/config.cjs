"use strict";var E=Object.defineProperty;var q=Object.getOwnPropertyDescriptor;var Y=Object.getOwnPropertyNames;var Z=Object.prototype.hasOwnProperty;var K=(u,t)=>{for(var e in t)E(u,e,{get:t[e],enumerable:!0})},U=(u,t,e,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let f of Y(t))!Z.call(u,f)&&f!==e&&
E(u,f,{get:()=>t[f],enumerable:!(o=q(t,f))||o.enumerable});return u};var G=u=>U(E({},"__esModule",{value:!0}),u);var ce={};K(ce,{ConfigValidationError:()=>v,parseConfig:()=>se,resolveConfig:()=>re});module.exports=G(ce);var $=require("./vendor/yaml.cjs");var z={"color.text":"color","color.muted":"color","color.surface":"color","color.background":"color","color.border":"color","color.action":"color","color.action\
-hover":"color","color.on-action":"color","color.link":"color","color.tab-selected":"color","color.danger":"color","color.danger-hover":"color","color.on-danger":"\
color","color.success":"color","color.success-surface":"color","color.warning":"color","color.warning-surface":"color","color.error-surface":"color","color.focu\
s":"color","color.disabled-surface":"color","color.backdrop":"color","color.shadow":"color","font.body":"fontFamily","font.code":"fontFamily","text.body":"lengt\
h","text.small":"length","text.heading":"length","text.avatar":"length","leading.body":"number","leading.heading":"number","leading.control":"number","weight.bo\
dy":"number","weight.heading":"number","weight.control":"number","space.page":"length","space.section":"length","space.field":"length","space.control-x":"length",
"space.control-y":"length","space.control-gap":"length","space.table-x":"length","space.table-y":"length","radius.control":"length","radius.surface":"length","s\
ize.control":"length","size.icon":"length","size.dialog":"length","size.content":"length","size.table-column-min":"length","size.table-viewport":"length","size.\
input-max-height":"length","size.form-label":"length","size.grid-item":"length","size.sidebar":"length","size.avatar":"length","size.elevation-blur":"length","s\
ize.overlay-min":"length","size.dialog-min":"length","size.drawer-inline":"length","size.drawer-block":"length","size.navigation-rail":"length","size.mega-menu":"\
length","size.navigation-column":"length","size.knob":"length","size.collection-item":"length","size.collection-viewport":"length","size.media-viewport":"length",
"size.visualization-viewport":"length","border.control":"length","border.focus":"length","border.focus-offset":"length","motion.duration":"duration","motion.eas\
ing":"easing","opacity.watermark":"number","opacity.map-region":"number"},P={"color.card-surface":"color.surface","color.field-surface":"color.surface","color.s\
econdary-action-surface":"color.surface","color.popup-surface":"color.surface","color.indicator-surface":"color.background","text.page-title":"text.heading","te\
xt.section-title":"text.heading","text.subheading":"text.body"};function L(u){let t={...u};for(let[e,o]of Object.entries(P))!Object.hasOwn(t,e)&&Object.hasOwn(t,
o)&&(t[e]=t[o]);return t}var S={color:["color"],font:["fontFamily"],text:["length"],leading:["number"],weight:["number"],space:["length"],radius:["length"],size:[
"length"],border:["length"],motion:["duration","easing"],opacity:["number"]},T=[["color.text","color.surface"],["color.text","color.background"],["color.text","\
color.disabled-surface"],["color.muted","color.surface"],["color.muted","color.background"],["color.muted","color.disabled-surface"],["color.on-action","color.a\
ction"],["color.on-action","color.action-hover"],["color.link","color.surface"],["color.link","color.background"],["color.tab-selected","color.surface"],["color\
.on-danger","color.danger"],["color.on-danger","color.danger-hover"],["color.danger","color.surface"],["color.danger","color.error-surface"],["color.success","c\
olor.success-surface"],["color.warning","color.warning-surface"],["color.text","color.card-surface"],["color.muted","color.card-surface"],["color.link","color.c\
ard-surface"],["color.danger","color.card-surface"],["color.text","color.field-surface"],["color.muted","color.field-surface"],["color.text","color.secondary-ac\
tion-surface"],["color.link","color.secondary-action-surface"],["color.danger","color.secondary-action-surface"],["color.tab-selected","color.secondary-action-s\
urface"],["color.text","color.popup-surface"],["color.muted","color.popup-surface"],["color.link","color.popup-surface"],["color.danger","color.popup-surface"],
["color.text","color.indicator-surface"],["color.muted","color.indicator-surface"],["color.link","color.indicator-surface"]];var N=u=>`--ui-${u.replace(".","-")}`;function I(u){let[t,e]=u.split("."),o={color:"color-color",font:"font-family",text:"text-size",leading:"leading",weight:"f\
ont-weight-weight",space:"spacing",radius:"radius",size:"spacing-size"};return o[t]?`--${o[t]}-${e}`:void 0}var B=["literal-token","primitive-reference","unknown-token","token-category","unapproved-component","unresolved","generated-internal-import","i18n-raw-text","i\
18n-message-reference","i18n-message-arguments","i18n-fragment","i18n-unconfirmed","i18n-legacy-key"];function M(u){return B.some(t=>t===u)}var v=class extends Error{constructor(e){super(e.map(o=>`${o.line}:${o.column} ${o.path}: ${o.message}`).join(`
`));this.issues=e;this.name="ConfigValidationError"}issues},V=new WeakMap,m=(u,t)=>Object.hasOwn(u,t),O=/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/,J=/^([a-z]+)\.([a-z][a-z0-9]*(?:-[a-z0-9]+)*)$/,
D="(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)",H=new RegExp(`^${D}(?:px|rem|em)$`),Q=new RegExp(`^${D}(?:ms|s)$`),X=new Set(["linear","ease","ease-in","ease-out","ease-\
in-out","step-start","step-end"]),ee=new Set(["color","length","fontFamily","number","duration","easing"]),R=class{constructor(t=new Map){this.source=t}source;issues=[];issue(t,e){
let o=t;for(;!this.source.has(o)&&o.includes(".");)o=o.slice(0,o.lastIndexOf("."));let f=this.source.get(o)??this.source.get("$")??{line:1,column:1};this.issues.
push({path:t,message:e,...f})}finish(){if(this.issues.length)throw new v(this.issues)}object(t,e,o,f=[]){if(!t||typeof t!="object"||Array.isArray(t))return this.
issue(e,"Expected a mapping"),{};let p=t;if(o){for(let l of Object.keys(p))o.includes(l)||this.issue(e==="$"?l:`${e}.${l}`,`Unknown key "${l}"`);for(let l of o)
!m(p,l)&&!f.includes(l)&&this.issue(e==="$"?l:`${e}.${l}`,`Required field "${l}" is missing`)}return p}text(t,e){return typeof t!="string"||!t.trim()?(this.issue(
e,"Expected a non-empty string"),""):t}list(t,e,o=!1){return Array.isArray(t)?(o&&!t.length&&this.issue(e,"Expected at least one item"),t.map((f,p)=>this.text(f,
`${e}.${p}`))):(this.issue(e,"Expected a list of strings"),[])}semantics(t,e){let o=this.object(t,e),f={};for(let p of Object.keys(o).sort()){let l=J.exec(p);(!l||
!m(S,l[1]))&&this.issue(`${e}.${p}`,"Semantic name must be a known category followed by one kebab-case role");let b=this.text(o[p],`${e}.${p}`);O.test(b)||this.
issue(`${e}.${p}`,"Semantic value must be a direct primitive reference"),f[p]=b}return f}};function te(u){let t=/^(?:"[\p{L}\p{N}_ -]+"|'[\p{L}\p{N}_ -]+'|[\p{L}_-][\p{L}\p{N}_ -]*)$/u,
e=new Set(["inherit","initial","unset","revert","revert-layer"]);return u.split(",").every(o=>t.test(o.trim())&&!e.has(o.trim().toLowerCase()))}function oe(u,t){
switch(u){case"number":return typeof t=="number"&&Number.isFinite(t)&&t>=0;case"color":return typeof t=="string"&&/^#[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(t);case"\
length":return typeof t=="string"&&H.test(t)&&Number.isFinite(parseFloat(t));case"duration":return typeof t=="string"&&Q.test(t)&&Number.isFinite(parseFloat(t));case"\
fontFamily":return typeof t=="string"&&te(t);case"easing":return typeof t=="string"&&X.has(t)}}function W(u,t){let e=new R(t),o=e.object(u,"$",["schema_version",
"context","output","default_profile","primitives","semantic","profiles","checks","default_language","icons"],["checks","default_language","icons"]);o.schema_version!==
1&&e.issue("schema_version","Only schema_version: 1 is supported"),m(o,"default_language")&&o.default_language!=="en"&&o.default_language!=="ja"&&e.issue("defau\
lt_language","Default language must be en or ja");let f;if(m(o,"icons")){let n=e.object(o.icons,"icons",["lucide_interop"],["lucide_interop"]);typeof n.lucide_interop==
"boolean"?f={lucide_interop:n.lucide_interop}:m(n,"lucide_interop")&&e.issue("icons.lucide_interop","Expected a boolean")}let p=e.object(o.context,"context",["p\
roduct","goals","constraints"]),l=e.text(o.output,"output");(l!==l.trim()||!l||l.startsWith("/")||/[\\\u0000-\u001f<>:"|?*]/.test(l)||l.split("/").some(n=>!n||n===
"."||n===".."))&&e.issue("output","Output must be a normalized relative directory within the project");let b=e.text(o.default_profile,"default_profile");O.test(
b)||e.issue("default_profile","Expected a safe kebab-case profile ID");let h=e.object(o.primitives,"primitives");Object.keys(h).length||e.issue("primitives","Ex\
pected at least one primitive");let s={};for(let n of Object.keys(h).sort()){let r=`primitives.${n}`;O.test(n)||e.issue(r,"Expected a safe kebab-case primitive \
name");let i=e.object(h[n],r,["type","value"]),c=i.type;ee.has(c)?oe(c,i.value)||e.issue(`${r}.value`,`Invalid ${c} value; use a supported literal value`):e.issue(
`${r}.type`,"Unknown primitive type"),s[n]={type:c,value:i.value}}let a=e.object(o.profiles,"profiles");Object.keys(a).length||e.issue("profiles","Expected at l\
east one profile");let d={};for(let n of Object.keys(a).sort()){let r=`profiles.${n}`;O.test(n)||e.issue(r,"Expected a safe kebab-case profile ID");let i=e.object(
a[n],r,["label","context","guidance","semantic"]),c=e.object(i.context,`${r}.context`,["audience","usage","goals","constraints"]);d[n]={label:e.text(i.label,`${r}\
.label`),context:{audience:e.list(c.audience,`${r}.context.audience`,!0),usage:e.text(c.usage,`${r}.context.usage`),goals:e.list(c.goals,`${r}.context.goals`,!0),
constraints:e.list(c.constraints,`${r}.context.constraints`)},guidance:e.text(i.guidance,`${r}.guidance`),semantic:e.semantics(i.semantic,`${r}.semantic`)}}m(d,
b)||e.issue("default_profile",`Unknown default_profile "${b}"`);let g={schema_version:1,context:{product:e.text(p.product,"context.product"),goals:e.list(p.goals,
"context.goals",!0),constraints:e.list(p.constraints,"context.constraints")},output:l,default_profile:b,...m(o,"default_language")?{default_language:o.default_language}:
{},...f?{icons:f}:{},primitives:s,semantic:e.semantics(o.semantic,"semantic"),profiles:d,...m(o,"checks")?{checks:ne(o.checks,e)}:{}};return e.finish(),g}function ne(u,t){
let e=t.object(u,"checks",["source_roots","tsconfig","approved_components","exceptions","excluded_projects","i18n","unchecked_local_components","local_component\
_roots"],["tsconfig","approved_components","exceptions","excluded_projects","i18n","unchecked_local_components","local_component_roots"]),o=(n,r)=>{let i=t.text(
n,r);return(i!==i.trim()||/[\\\u0000-\u001f<>:"|?*]/.test(i)||i.startsWith("/")||i.split("/").some(c=>!c||c==="."||c===".."||[".git","node_modules"].includes(c.
toLowerCase())))&&t.issue(r,"Expected a normalized project-relative path without traversal or glob patterns"),i},f=t.list(e.source_roots,"checks.source_roots",!0).
map((n,r)=>o(n,`checks.source_roots.${r}`));new Set(f).size!==f.length&&t.issue("checks.source_roots","Duplicate source roots");let p=e.unchecked_local_components;
m(e,"unchecked_local_components")&&p!=="warning"&&p!=="error"&&t.issue("checks.unchecked_local_components","Expected warning or error");let l=m(e,"local_compone\
nt_roots")?t.list(e.local_component_roots,"checks.local_component_roots",!0).map((n,r)=>{let i=`checks.local_component_roots.${r}`,c=o(n,i);return(/[\[\]{}]/.test(
c)||c.startsWith("!"))&&t.issue(i,"Glob patterns are not permitted"),c.split("/").some(y=>[".agents","dist","build","coverage","artifacts"].includes(y.toLowerCase()))&&
t.issue(i,"Generated and build directories cannot establish application component ownership"),c}):void 0;l&&new Set(l).size!==l.length&&t.issue("checks.local_co\
mponent_roots","Duplicate local component roots");let b=n=>m(e,n)?Array.isArray(e[n])?e[n]:(t.issue(`checks.${n}`,"Expected a list"),[]):[],h=b("approved_compon\
ents").map((n,r)=>{let i=`checks.approved_components.${r}`,c=t.object(n,i,["module","export","reason"]),y=t.text(c.module,`${i}.module`);(!/^(?:@[a-z0-9_-]+\/)?[a-z0-9_-]+(?:\/[a-z0-9_.-]+)*$/i.
test(y)||y.split("/").includes(".."))&&t.issue(`${i}.module`,"Expected a bare package module specifier");let k=t.text(c.export,`${i}.export`);return/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.
test(k)||t.issue(`${i}.export`,"Expected an exported identifier"),{module:y,export:k,reason:t.text(c.reason,`${i}.reason`)}}),s=h.map(n=>`${n.module}:${n.export}`);
new Set(s).size!==s.length&&t.issue("checks.approved_components","Duplicate component approvals");let a=b("exceptions").map((n,r)=>{let i=`checks.exceptions.${r}`,
c=t.object(n,i,["file","rule","source","reason","line","column"],["line","column"]),y=t.text(c.rule,`${i}.rule`);M(y)||t.issue(`${i}.rule`,"Unknown or non-exemp\
tible check rule");let k={};for(let x of["line","column"])m(c,x)&&(!Number.isSafeInteger(c[x])||Number(c[x])<1?t.issue(`${i}.${x}`,"Expected a positive integer \
source coordinate"):k[x]=Number(c[x]));return{file:o(c.file,`${i}.file`),rule:y,source:t.text(c.source,`${i}.source`),reason:t.text(c.reason,`${i}.reason`),...k}}),
d=b("excluded_projects").map((n,r)=>{let i=`checks.excluded_projects.${r}`,c=t.object(n,i,["name","reason"]);return{name:t.text(c.name,`${i}.name`),reason:t.text(
c.reason,`${i}.reason`)}});new Set(d.map(n=>n.name)).size!==d.length&&t.issue("checks.excluded_projects","Duplicate excluded projects");let g;if(m(e,"i18n")){let n="\
checks.i18n",r=t.object(e.i18n,n,["functions","pipes","dictionaries","display_bindings"],["functions","pipes","dictionaries","display_bindings"]),i=x=>m(r,x)?t.
list(r[x],`${n}.${x}`,!1):[],c=(x,C)=>{let _=i(x).map((w,j)=>{let A=`${n}.${x}.${j}`,F=t.text(w,A);return C.test(F)||t.issue(A,"Expected a supported identifier"),
F});return new Set(_).size!==_.length&&t.issue(`${n}.${x}`,"Duplicate identifiers"),_};m(r,"dictionaries")&&!Array.isArray(r.dictionaries)&&t.issue(`${n}.dictio\
naries`,"Expected a list");let k=(Array.isArray(r.dictionaries)?r.dictionaries:[]).map((x,C)=>{let _=`${n}.dictionaries.${C}`,w=t.object(x,_,["file","complete"],
["complete"]);m(w,"complete")&&typeof w.complete!="boolean"&&t.issue(`${_}.complete`,"Expected a boolean");let j=o(w.file,`${_}.file`);return j.endsWith(".json")||
t.issue(`${_}.file`,"Expected a JSON dictionary"),{file:j,complete:w.complete!==!1}});new Set(k.map(x=>x.file)).size!==k.length&&t.issue(`${n}.dictionaries`,"Du\
plicate dictionary files"),g={functions:c("functions",/^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/),pipes:c("pipes",/^[A-Za-z_$][\w$]*$/),display_bindings:c("dis\
play_bindings",/^[A-Za-z][\w-]*$/),dictionaries:k}}return{source_roots:f,...p==="warning"||p==="error"?{unchecked_local_components:p}:{},...l?{local_component_roots:l}:
{},...m(e,"excluded_projects")?{excluded_projects:d}:{},...m(e,"tsconfig")?{tsconfig:o(e.tsconfig,"checks.tsconfig")}:{},approved_components:h,exceptions:a,...g?
{i18n:g}:{}}}function se(u){let t=new $.LineCounter,e=(0,$.parseDocument)(u,{lineCounter:t,prettyErrors:!1,strict:!0,uniqueKeys:!0,version:"1.2",schema:"core",merge:!1,
resolveKnownTags:!1}),o=new Map,f=s=>{let{line:a,col:d}=t.linePos(s);return{line:a,column:d}};if(e.errors.length||e.warnings.length)throw new v([...e.errors,...e.
warnings].map(s=>({path:"$",message:s.message,...f(s.pos[0])})));let p=new R(o);function l(s,a){let d=s&&typeof s=="object"&&"range"in s?s.range:void 0;if(o.has(
a)||o.set(a,f(d?.[0]??0)),(0,$.isAlias)(s))return p.issue(a,"YAML aliases are unsupported; use direct literal values"),null;if(s&&typeof s=="object"&&"tag"in s&&
s.tag&&p.issue(a,"Explicit YAML tags are unsupported; use literal values"),(0,$.isScalar)(s))return s.value;if((0,$.isSeq)(s))return s.items.map((g,n)=>l(g,`${a}\
.${n}`));if((0,$.isMap)(s)){let g=Object.create(null);for(let n of s.items){if(!(0,$.isScalar)(n.key)||typeof n.key.value!="string"){p.issue(a,"Mapping keys mus\
t be strings");continue}let r=n.key.value,i=a==="$"?r:`${a}.${r}`;o.set(i,f(n.key.range?.[0]??d?.[0]??0)),g[r]=l(n.value,i)}return g}return null}let b=l(e.contents,
"$");p.finish();let h=W(b,o);return V.set(h,o),h}function ie(u,t){let e=p=>{let l=p.length===4?[...p.slice(1)].map(h=>h+h).join(""):p.slice(1),b=[0,2,4].map(h=>parseInt(
l.slice(h,h+2),16)/255).map(h=>h<=.04045?h/12.92:((h+.055)/1.055)**2.4);return b[0]*.2126+b[1]*.7152+b[2]*.0722},o=e(u),f=e(t);return(Math.max(o,f)+.05)/(Math.min(
o,f)+.05)}function re(u){let t=V.get(u)??new Map,e=W(u,t),o=new R(t);for(let s of Object.keys(z))m(e.semantic,s)||o.issue(`semantic.${s}`,`Required role "${s}" \
is missing from the base semantic mapping`);let f=[...new Set([...Object.keys(e.semantic),...Object.values(e.profiles).flatMap(s=>Object.keys(s.semantic)),...Object.
keys(P)])].sort(),p=new Map,l=new Map;for(let s of f)for(let[a,d]of[[N(s),p],[I(s),l]]){if(!a)continue;let g=d.get(a);g&&g!==s&&o.issue(`semantic.${s}`,`Variabl\
e name collision: "${s}" and "${g}" both generate ${a}`),d.set(a,s)}let b=(s,a,d)=>{if(!m(e.primitives,a)){o.issue(d,`Unknown primitive reference "${a}"`);return}
let g=e.primitives[a],n=m(z,s)?[z[s]]:S[s.split(".")[0]];if(!n.includes(g.type)){o.issue(d,`Role "${s}" requires ${n.join(" or ")}; "${a}" has type ${g.type}`);
return}return s.startsWith("weight.")&&(Number(g.value)<100||Number(g.value)>900)&&o.issue(d,`Font weight role "${s}" must be between 100 and 900`),s.startsWith(
"opacity.")&&Number(g.value)>1&&o.issue(d,`Opacity role "${s}" must be between 0 and 1`),(s.startsWith("leading.")||s.startsWith("text.")||s.startsWith("size.")||
s==="border.focus")&&parseFloat(String(g.value))<=0&&o.issue(d,`Role "${s}" value must be greater than zero`),{reference:a,...g}};for(let[s,a]of Object.entries(
e.semantic))b(s,a,`semantic.${s}`);let h={};for(let[s,a]of Object.entries(e.profiles)){let d=L({...e.semantic,...a.semantic}),g={};for(let n of f){let r=m(a.semantic,
n)?`profiles.${s}.semantic.${n}`:`semantic.${n}`;if(!m(d,n)){o.issue(`profiles.${s}.semantic`,`Role "${n}" must be defined in every profile or the base semantic\
 mapping`);continue}let i=b(n,d[n],r);i&&(g[n]=i)}for(let[n,r]of T){let i=g[n],c=g[r];if(!i||!c)continue;let y=ie(String(i.value),String(c.value));if(y<4.5){let k=m(
a.semantic,n)?`profiles.${s}.semantic.${n}`:`semantic.${n}`;o.issue(k,`Profile "${s}" contrast ${n} / ${r} is ${y.toFixed(2)}:1; requires at least 4.5:1`)}}h[s]=
{label:a.label,context:a.context,guidance:a.guidance,semantic:g}}return o.finish(),{schema_version:e.schema_version,context:e.context,output:e.output,default_profile:e.
default_profile,...e.default_language?{default_language:e.default_language}:{},...e.icons?{icons:e.icons}:{},primitives:e.primitives,profiles:h,...e.checks?{checks:e.
checks}:{}}}0&&(module.exports={ConfigValidationError,parseConfig,resolveConfig});
