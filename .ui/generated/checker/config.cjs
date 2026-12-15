"use strict";var A=Object.defineProperty;var H=Object.getOwnPropertyDescriptor;var Q=Object.getOwnPropertyNames;var X=Object.prototype.hasOwnProperty;var ee=(a,e)=>{for(var t in e)A(a,t,{get:e[t],enumerable:!0})},te=(a,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let f of Q(e))!X.call(a,f)&&f!==
t&&A(a,f,{get:()=>e[f],enumerable:!(n=H(e,f))||n.enumerable});return a};var oe=a=>te(A({},"__esModule",{value:!0}),a);var be={};ee(be,{ConfigValidationError:()=>C,configLocation:()=>de,parseConfig:()=>fe,readConfigFile:()=>ge,resolveConfig:()=>he});module.exports=oe(be);var _=require("./vendor/yaml.cjs"),z=require("node:fs/promises"),v=require("node:path");var D=require("node:path");function F(a,e,t=D.sep){return e!==a&&e.startsWith(a.endsWith(t)?a:a+t)}var C=class extends Error{constructor(t){super(t.map(n=>`${n.file?n.file+":":""}${n.line}:${n.column} ${n.path}: ${n.message}`).join(`
`));this.issues=t;this.name="ConfigValidationError"}issues};function E(a,e){let t=new _.LineCounter,n=(0,_.parseDocument)(a,{lineCounter:t,prettyErrors:!1,strict:!0,
uniqueKeys:!0,version:"1.2",schema:"core",merge:!1,resolveKnownTags:!1}),f=new Map,g=l=>{let{line:d,col:c}=t.linePos(l);return{...e?{file:e}:{},line:d,column:c}};
if(n.errors.length||n.warnings.length)throw new C([...n.errors,...n.warnings].map(l=>({path:"$",message:l.message,...g(l.pos[0])})));let u=[],h=(l,d)=>u.push({path:l,
message:d,...f.get(l)});function b(l,d){let c=l&&typeof l=="object"&&"range"in l?l.range:void 0;if(f.has(d)||f.set(d,g(c?.[0]??0)),(0,_.isAlias)(l))return h(d,"\
YAML aliases are unsupported; use direct literal values"),null;if(l&&typeof l=="object"&&"tag"in l&&l.tag&&h(d,"Explicit YAML tags are unsupported; use literal \
values"),(0,_.isScalar)(l))return l.value;if((0,_.isSeq)(l))return l.items.map((o,i)=>b(o,`${d}.${i}`));if((0,_.isMap)(l)){let o=Object.create(null);for(let i of l.
items){if(!(0,_.isScalar)(i.key)||typeof i.key.value!="string"){h(d,"Mapping keys must be strings");continue}let s=i.key.value,r=d==="$"?s:`${d}.${s}`;f.set(r,g(
i.key.range?.[0]??c?.[0]??0)),o[s]=b(i.value,r)}return o}return null}let p=b(n.contents,"$");if(u.length)throw new C(u);return{input:p,sourceLocations:f}}var R=a=>!!a&&
typeof a=="object"&&!Array.isArray(a);async function W(a,e){let t=c=>(0,v.relative)(a,c).split(v.sep).join("/"),n=E(await(0,z.readFile)(e,"utf8"),t(e)),{input:f,
sourceLocations:g}=n;if(!R(f)||f.schema_version!==2)return n;let u=(c,o)=>{throw new C([{path:c,message:o,...g.get(c)??g.get("$")}])},h=new Set([e.toLowerCase()]),
b=[".agents/skills/project-ui",".ui/generated",...typeof f.output=="string"?[f.output]:[]].map(c=>(0,v.resolve)(a,c).toLowerCase());async function p(c,o,i){if(typeof o!=
"string"||o.trim()!==o||!/\.ya?ml$/i.test(o)||/[\\\u0000-\u001f<>:"|?*]/.test(o)||o.split("/").some(m=>!m||m==="."||m===".."||[".git","node_modules"].includes(m.
toLowerCase())))return u(c,"Expected a normalized YAML path relative to the config directory");let s=(0,v.resolve)((0,v.dirname)(e),o),r=s.toLowerCase();if(!F(a,
s)||b.some(m=>r===m||F(m,r)))return u(c,"Source must be in the project and outside generated directories");if(h.has(r))return u(c,"Duplicate configuration sourc\
e");h.add(r);let k=t(s),$;try{let m=(0,v.dirname)(e);for(let w of o.split("/")){m=(0,v.resolve)(m,w);let j=await(0,z.lstat)(m);if(j.isSymbolicLink()||(m===s?!j.
isFile():!j.isDirectory()))return u(c,`Expected a regular file without symlinks: ${k}`)}$=await(0,z.readFile)(s,"utf8")}catch(m){if(m instanceof C)throw m;return u(
c,`Cannot read ${k} (${m.code})`)}let x=E($,k);for(let[m,w]of x.sourceLocations){let j=m==="$"?i:`${i}.${m}`;g.set(j,w)}return x.input}let l=f.sources;if(!R(l)||
!Object.keys(l).length)return u("sources","Version 2 requires one or more sources");function d(c,o,i,s){Object.hasOwn(c,o)&&u(s,`Duplicate definition of ${o}. C\
hoose one source.`),c[o]=i}for(let[c,o]of Object.entries(l)){let i=`sources.${c}`;if(["context","primitives","semantic"].includes(c)){d(f,c,await p(i,o,c),i);continue}
if(c!=="profiles"&&c!=="checks")return u(i,"Unknown configuration source");if(!R(o)||!Object.keys(o).length)return u(i,"Expected a nonempty mapping of source na\
mes to YAML paths");let s=f[c]??(Object.hasOwn(f,c)?void 0:Object.create(null));if(!R(s))return u(c,"Expected a mapping");f[c]=s;for(let[r,k]of Object.entries(o)){
let $=`${i}.${r}`;if(c==="profiles"){if(!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(r))return u($,"Expected a profile ID")}else if(r==="policy"){let x=await p($,k,c);
if(!R(x))return u($,"Expected a mapping of check settings");for(let[m,w]of Object.entries(x)){if(["approved_components","exceptions"].includes(m))return u($,`Ke\
ep ${m} separate from checks.policy`);d(s,m,w,$)}continue}else if(r!=="exceptions"&&r!=="approved_components")return u($,"Unknown checks source");d(s,r,await p(
$,k,`${c}.${r}`),$)}}return delete f.sources,f.schema_version=1,n}var L={"color.text":"color","color.muted":"color","color.surface":"color","color.background":"color","color.border":"color","color.action":"color","color.action\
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
ing":"easing","opacity.watermark":"number","opacity.map-region":"number"},T={"color.card-surface":"color.surface","color.field-surface":"color.surface","color.s\
econdary-action-surface":"color.surface","color.popup-surface":"color.surface","color.indicator-surface":"color.background","text.page-title":"text.heading","te\
xt.section-title":"text.heading","text.subheading":"text.body"};function Y(a){let e={...a};for(let[t,n]of Object.entries(T))!Object.hasOwn(e,t)&&Object.hasOwn(e,
n)&&(e[t]=e[n]);return e}var N={color:["color"],font:["fontFamily"],text:["length"],leading:["number"],weight:["number"],space:["length"],radius:["length"],size:[
"length"],border:["length"],motion:["duration","easing"],opacity:["number"]},q=[["color.text","color.surface"],["color.text","color.background"],["color.text","\
color.disabled-surface"],["color.muted","color.surface"],["color.muted","color.background"],["color.muted","color.disabled-surface"],["color.on-action","color.a\
ction"],["color.on-action","color.action-hover"],["color.link","color.surface"],["color.link","color.background"],["color.tab-selected","color.surface"],["color\
.on-danger","color.danger"],["color.on-danger","color.danger-hover"],["color.danger","color.surface"],["color.danger","color.error-surface"],["color.success","c\
olor.success-surface"],["color.warning","color.warning-surface"],["color.text","color.card-surface"],["color.muted","color.card-surface"],["color.link","color.c\
ard-surface"],["color.danger","color.card-surface"],["color.text","color.field-surface"],["color.muted","color.field-surface"],["color.text","color.secondary-ac\
tion-surface"],["color.link","color.secondary-action-surface"],["color.danger","color.secondary-action-surface"],["color.tab-selected","color.secondary-action-s\
urface"],["color.text","color.popup-surface"],["color.muted","color.popup-surface"],["color.link","color.popup-surface"],["color.danger","color.popup-surface"],
["color.text","color.indicator-surface"],["color.muted","color.indicator-surface"],["color.link","color.indicator-surface"]];var U=a=>`--ui-${a.replace(".","-")}`;function K(a){let[e,t]=a.split("."),n={color:"color-color",font:"font-family",text:"text-size",leading:"leading",weight:"f\
ont-weight-weight",space:"spacing",radius:"radius",size:"spacing-size"};return n[e]?`--${n[e]}-${t}`:void 0}var ne=["literal-token","primitive-reference","unknown-token","token-category","unapproved-component","unresolved","generated-internal-import","i18n-raw-text","\
i18n-message-reference","i18n-message-arguments","i18n-fragment","i18n-unconfirmed","i18n-legacy-key"];function Z(a){return ne.some(e=>e===a)}var I=new WeakMap,y=(a,e)=>Object.hasOwn(a,e),S=/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/,se=/^([a-z]+)\.([a-z][a-z0-9]*(?:-[a-z0-9]+)*)$/,G="(?:[0-9]+(?:\\.[0-9]+)?|\\.[\
0-9]+)",ie=new RegExp(`^${G}(?:px|rem|em)$`),re=new RegExp(`^${G}(?:ms|s)$`),ce=new Set(["linear","ease","ease-in","ease-out","ease-in-out","step-start","step-e\
nd"]),ae=new Set(["color","length","fontFamily","number","duration","easing"]),P=class{constructor(e=new Map){this.source=e}source;issues=[];issue(e,t){let n=e;
for(;!this.source.has(n)&&n.includes(".");)n=n.slice(0,n.lastIndexOf("."));let f=this.source.get(n)??this.source.get("$")??{line:1,column:1};this.issues.push({path:e,
message:t,...f})}finish(){if(this.issues.length)throw new C(this.issues)}object(e,t,n,f=[]){if(!e||typeof e!="object"||Array.isArray(e))return this.issue(t,"Exp\
ected a mapping"),{};let g=e;if(n){for(let u of Object.keys(g))n.includes(u)||this.issue(t==="$"?u:`${t}.${u}`,`Unknown key "${u}"`);for(let u of n)!y(g,u)&&!f.
includes(u)&&this.issue(t==="$"?u:`${t}.${u}`,`Required field "${u}" is missing`)}return g}text(e,t){return typeof e!="string"||!e.trim()?(this.issue(t,"Expecte\
d a non-empty string"),""):e}list(e,t,n=!1){return Array.isArray(e)?(n&&!e.length&&this.issue(t,"Expected at least one item"),e.map((f,g)=>this.text(f,`${t}.${g}`))):
(this.issue(t,"Expected a list of strings"),[])}semantics(e,t){let n=this.object(e,t),f={};for(let g of Object.keys(n).sort()){let u=se.exec(g);(!u||!y(N,u[1]))&&
this.issue(`${t}.${g}`,"Semantic name must be a known category followed by one kebab-case role");let h=this.text(n[g],`${t}.${g}`);S.test(h)||this.issue(`${t}.${g}`,
"Semantic value must be a direct primitive reference"),f[g]=h}return f}};function le(a){let e=/^(?:"[\p{L}\p{N}_ -]+"|'[\p{L}\p{N}_ -]+'|[\p{L}_-][\p{L}\p{N}_ -]*)$/u,
t=new Set(["inherit","initial","unset","revert","revert-layer"]);return a.split(",").every(n=>e.test(n.trim())&&!t.has(n.trim().toLowerCase()))}function ue(a,e){
switch(a){case"number":return typeof e=="number"&&Number.isFinite(e)&&e>=0;case"color":return typeof e=="string"&&/^#[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(e);case"\
length":return typeof e=="string"&&ie.test(e)&&Number.isFinite(parseFloat(e));case"duration":return typeof e=="string"&&re.test(e)&&Number.isFinite(parseFloat(e));case"\
fontFamily":return typeof e=="string"&&le(e);case"easing":return typeof e=="string"&&ce.has(e)}}function B(a,e){let t=new P(e),n=t.object(a,"$",["schema_version",
"context","output","default_profile","primitives","semantic","profiles","checks","default_language","icons"],["checks","default_language","icons"]);n.schema_version!==
1&&t.issue("schema_version","Only schema_version: 1 is supported"),y(n,"default_language")&&n.default_language!=="en"&&n.default_language!=="ja"&&t.issue("defau\
lt_language","Default language must be en or ja");let f;if(y(n,"icons")){let o=t.object(n.icons,"icons",["lucide_interop"],["lucide_interop"]);typeof o.lucide_interop==
"boolean"?f={lucide_interop:o.lucide_interop}:y(o,"lucide_interop")&&t.issue("icons.lucide_interop","Expected a boolean")}let g=t.object(n.context,"context",["p\
roduct","goals","constraints"]),u=t.text(n.output,"output");(u!==u.trim()||!u||u.startsWith("/")||/[\\\u0000-\u001f<>:"|?*]/.test(u)||u.split("/").some(o=>!o||o===
"."||o===".."))&&t.issue("output","Output must be a normalized relative directory within the project");let h=t.text(n.default_profile,"default_profile");S.test(
h)||t.issue("default_profile","Expected a safe kebab-case profile ID");let b=t.object(n.primitives,"primitives");Object.keys(b).length||t.issue("primitives","Ex\
pected at least one primitive");let p={};for(let o of Object.keys(b).sort()){let i=`primitives.${o}`;S.test(o)||t.issue(i,"Expected a safe kebab-case primitive \
name");let s=t.object(b[o],i,["type","value"]),r=s.type;ae.has(r)?ue(r,s.value)||t.issue(`${i}.value`,`Invalid ${r} value; use a supported literal value`):t.issue(
`${i}.type`,"Unknown primitive type"),p[o]={type:r,value:s.value}}let l=t.object(n.profiles,"profiles");Object.keys(l).length||t.issue("profiles","Expected at l\
east one profile");let d={};for(let o of Object.keys(l).sort()){let i=`profiles.${o}`;S.test(o)||t.issue(i,"Expected a safe kebab-case profile ID");let s=t.object(
l[o],i,["label","context","guidance","semantic"]),r=t.object(s.context,`${i}.context`,["audience","usage","goals","constraints"]);d[o]={label:t.text(s.label,`${i}\
.label`),context:{audience:t.list(r.audience,`${i}.context.audience`,!0),usage:t.text(r.usage,`${i}.context.usage`),goals:t.list(r.goals,`${i}.context.goals`,!0),
constraints:t.list(r.constraints,`${i}.context.constraints`)},guidance:t.text(s.guidance,`${i}.guidance`),semantic:t.semantics(s.semantic,`${i}.semantic`)}}y(d,
h)||t.issue("default_profile",`Unknown default_profile "${h}"`);let c={schema_version:1,context:{product:t.text(g.product,"context.product"),goals:t.list(g.goals,
"context.goals",!0),constraints:t.list(g.constraints,"context.constraints")},output:u,default_profile:h,...y(n,"default_language")?{default_language:n.default_language}:
{},...f?{icons:f}:{},primitives:p,semantic:t.semantics(n.semantic,"semantic"),profiles:d,...y(n,"checks")?{checks:pe(n.checks,t)}:{}};return t.finish(),c}function pe(a,e){
let t=e.object(a,"checks",["source_roots","tsconfig","approved_components","exceptions","excluded_projects","i18n","unchecked_local_components","local_component\
_roots"],["tsconfig","approved_components","exceptions","excluded_projects","i18n","unchecked_local_components","local_component_roots"]),n=(o,i)=>{let s=e.text(
o,i);return(s!==s.trim()||/[\\\u0000-\u001f<>:"|?*]/.test(s)||s.startsWith("/")||s.split("/").some(r=>!r||r==="."||r===".."||[".git","node_modules"].includes(r.
toLowerCase())))&&e.issue(i,"Expected a normalized project-relative path without traversal or glob patterns"),s},f=e.list(t.source_roots,"checks.source_roots",!0).
map((o,i)=>n(o,`checks.source_roots.${i}`));new Set(f).size!==f.length&&e.issue("checks.source_roots","Duplicate source roots");let g=t.unchecked_local_components;
y(t,"unchecked_local_components")&&g!=="warning"&&g!=="error"&&e.issue("checks.unchecked_local_components","Expected warning or error");let u=y(t,"local_compone\
nt_roots")?e.list(t.local_component_roots,"checks.local_component_roots",!0).map((o,i)=>{let s=`checks.local_component_roots.${i}`,r=n(o,s);return(/[\[\]{}]/.test(
r)||r.startsWith("!"))&&e.issue(s,"Glob patterns are not permitted"),r.split("/").some(k=>[".agents","dist","build","coverage","artifacts"].includes(k.toLowerCase()))&&
e.issue(s,"Generated and build directories cannot establish application component ownership"),r}):void 0;u&&new Set(u).size!==u.length&&e.issue("checks.local_co\
mponent_roots","Duplicate local component roots");let h=o=>y(t,o)?Array.isArray(t[o])?t[o]:(e.issue(`checks.${o}`,"Expected a list"),[]):[],b=h("approved_compon\
ents").map((o,i)=>{let s=`checks.approved_components.${i}`,r=e.object(o,s,["module","export","reason"]),k=e.text(r.module,`${s}.module`);(!/^(?:@[a-z0-9_-]+\/)?[a-z0-9_-]+(?:\/[a-z0-9_.-]+)*$/i.
test(k)||k.split("/").includes(".."))&&e.issue(`${s}.module`,"Expected a bare package module specifier");let $=e.text(r.export,`${s}.export`);return/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.
test($)||e.issue(`${s}.export`,"Expected an exported identifier"),{module:k,export:$,reason:e.text(r.reason,`${s}.reason`)}}),p=b.map(o=>`${o.module}:${o.export}`);
new Set(p).size!==p.length&&e.issue("checks.approved_components","Duplicate component approvals");let l=h("exceptions").map((o,i)=>{let s=`checks.exceptions.${i}`,
r=e.object(o,s,["file","rule","source","reason","line","column"],["line","column"]),k=e.text(r.rule,`${s}.rule`);Z(k)||e.issue(`${s}.rule`,"Unknown or non-exemp\
tible check rule");let $={};for(let x of["line","column"])y(r,x)&&(!Number.isSafeInteger(r[x])||Number(r[x])<1?e.issue(`${s}.${x}`,"Expected a positive integer \
source coordinate"):$[x]=Number(r[x]));return{file:n(r.file,`${s}.file`),rule:k,source:e.text(r.source,`${s}.source`),reason:e.text(r.reason,`${s}.reason`),...$}}),
d=h("excluded_projects").map((o,i)=>{let s=`checks.excluded_projects.${i}`,r=e.object(o,s,["name","reason"]);return{name:e.text(r.name,`${s}.name`),reason:e.text(
r.reason,`${s}.reason`)}});new Set(d.map(o=>o.name)).size!==d.length&&e.issue("checks.excluded_projects","Duplicate excluded projects");let c;if(y(t,"i18n")){let o="\
checks.i18n",i=e.object(t.i18n,o,["functions","pipes","dictionaries","display_bindings"],["functions","pipes","dictionaries","display_bindings"]),s=x=>y(i,x)?e.
list(i[x],`${o}.${x}`,!1):[],r=(x,m)=>{let w=s(x).map((j,O)=>{let M=`${o}.${x}.${O}`,V=e.text(j,M);return m.test(V)||e.issue(M,"Expected a supported identifier"),
V});return new Set(w).size!==w.length&&e.issue(`${o}.${x}`,"Duplicate identifiers"),w};y(i,"dictionaries")&&!Array.isArray(i.dictionaries)&&e.issue(`${o}.dictio\
naries`,"Expected a list");let $=(Array.isArray(i.dictionaries)?i.dictionaries:[]).map((x,m)=>{let w=`${o}.dictionaries.${m}`,j=e.object(x,w,["file","complete"],
["complete"]);y(j,"complete")&&typeof j.complete!="boolean"&&e.issue(`${w}.complete`,"Expected a boolean");let O=n(j.file,`${w}.file`);return O.endsWith(".json")||
e.issue(`${w}.file`,"Expected a JSON dictionary"),{file:O,complete:j.complete!==!1}});new Set($.map(x=>x.file)).size!==$.length&&e.issue(`${o}.dictionaries`,"Du\
plicate dictionary files"),c={functions:r("functions",/^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/),pipes:r("pipes",/^[A-Za-z_$][\w$]*$/),display_bindings:r("dis\
play_bindings",/^[A-Za-z][\w-]*$/),dictionaries:$}}return{source_roots:f,...g==="warning"||g==="error"?{unchecked_local_components:g}:{},...u?{local_component_roots:u}:
{},...y(t,"excluded_projects")?{excluded_projects:d}:{},...y(t,"tsconfig")?{tsconfig:n(t.tsconfig,"checks.tsconfig")}:{},approved_components:b,exceptions:l,...c?
{i18n:c}:{}}}function J({input:a,sourceLocations:e}){let t=B(a,e);return I.set(t,e),t}function fe(a){return J(E(a))}async function ge(a,e){return J(await W(a,e))}
function de(a,e){return I.get(a)?.get(e)}function me(a,e){let t=g=>{let u=g.length===4?[...g.slice(1)].map(b=>b+b).join(""):g.slice(1),h=[0,2,4].map(b=>parseInt(
u.slice(b,b+2),16)/255).map(b=>b<=.04045?b/12.92:((b+.055)/1.055)**2.4);return h[0]*.2126+h[1]*.7152+h[2]*.0722},n=t(a),f=t(e);return(Math.max(n,f)+.05)/(Math.min(
n,f)+.05)}function he(a){let e=I.get(a)??new Map,t=B(a,e),n=new P(e);for(let p of Object.keys(L))y(t.semantic,p)||n.issue(`semantic.${p}`,`Required role "${p}" \
is missing from the base semantic mapping`);let f=[...new Set([...Object.keys(t.semantic),...Object.values(t.profiles).flatMap(p=>Object.keys(p.semantic)),...Object.
keys(T)])].sort(),g=new Map,u=new Map;for(let p of f)for(let[l,d]of[[U(p),g],[K(p),u]]){if(!l)continue;let c=d.get(l);c&&c!==p&&n.issue(`semantic.${p}`,`Variabl\
e name collision: "${p}" and "${c}" both generate ${l}`),d.set(l,p)}let h=(p,l,d)=>{if(!y(t.primitives,l)){n.issue(d,`Unknown primitive reference "${l}"`);return}
let c=t.primitives[l],o=y(L,p)?[L[p]]:N[p.split(".")[0]];if(!o.includes(c.type)){n.issue(d,`Role "${p}" requires ${o.join(" or ")}; "${l}" has type ${c.type}`);
return}return p.startsWith("weight.")&&(Number(c.value)<100||Number(c.value)>900)&&n.issue(d,`Font weight role "${p}" must be between 100 and 900`),p.startsWith(
"opacity.")&&Number(c.value)>1&&n.issue(d,`Opacity role "${p}" must be between 0 and 1`),(p.startsWith("leading.")||p.startsWith("text.")||p.startsWith("size.")||
p==="border.focus")&&parseFloat(String(c.value))<=0&&n.issue(d,`Role "${p}" value must be greater than zero`),{reference:l,...c}};for(let[p,l]of Object.entries(
t.semantic))h(p,l,`semantic.${p}`);let b={};for(let[p,l]of Object.entries(t.profiles)){let d=Y({...t.semantic,...l.semantic}),c={};for(let o of f){let i=y(l.semantic,
o)?`profiles.${p}.semantic.${o}`:`semantic.${o}`;if(!y(d,o)){n.issue(`profiles.${p}.semantic`,`Role "${o}" must be defined in every profile or the base semantic\
 mapping`);continue}let s=h(o,d[o],i);s&&(c[o]=s)}for(let[o,i]of q){let s=c[o],r=c[i];if(!s||!r)continue;let k=me(String(s.value),String(r.value));if(k<4.5){let $=y(
l.semantic,o)?`profiles.${p}.semantic.${o}`:`semantic.${o}`;n.issue($,`Profile "${p}" contrast ${o} / ${i} is ${k.toFixed(2)}:1; requires at least 4.5:1`)}}b[p]=
{label:l.label,context:l.context,guidance:l.guidance,semantic:c}}return n.finish(),{schema_version:t.schema_version,context:t.context,output:t.output,default_profile:t.
default_profile,...t.default_language?{default_language:t.default_language}:{},...t.icons?{icons:t.icons}:{},primitives:t.primitives,profiles:b,...t.checks?{checks:t.
checks}:{}}}0&&(module.exports={ConfigValidationError,configLocation,parseConfig,readConfigFile,resolveConfig});
