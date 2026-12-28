"use strict";var T=Object.defineProperty;var Q=Object.getOwnPropertyDescriptor;var X=Object.getOwnPropertyNames;var ee=Object.prototype.hasOwnProperty;var te=(a,e)=>{for(var t in e)T(a,t,{get:e[t],enumerable:!0})},oe=(a,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let p of X(e))!ee.call(a,p)&&p!==
t&&T(a,p,{get:()=>e[p],enumerable:!(n=Q(e,p))||n.enumerable});return a};var ne=a=>oe(T({},"__esModule",{value:!0}),a);var $e={};te($e,{ConfigValidationError:()=>O,configLocation:()=>he,parseConfig:()=>de,readConfigFile:()=>me,resolveConfig:()=>xe});module.exports=ne($e);var j=require("./vendor/yaml.cjs"),S=require("node:fs/promises"),C=require("node:path");var W=require("node:path");function N(a,e,t=W.sep){return e!==a&&e.startsWith(a.endsWith(t)?a:a+t)}var O=class extends Error{constructor(t){super(t.map(n=>`${n.file?n.file+":":""}${n.line}:${n.column} ${n.path}: ${n.message}`).join(`
`));this.issues=t;this.name="ConfigValidationError"}issues},se={prettyErrors:!1,strict:!0,uniqueKeys:!0,version:"1.2",schema:"core",merge:!1,resolveKnownTags:!1};
function L(a,e){let t=new j.LineCounter,n=(0,j.parseDocument)(a,{...se,lineCounter:t}),p=new Map,f=l=>{let{line:g,col:m}=t.linePos(l);return{...e?{file:e}:{},line:g,
column:m}};if(n.errors.length||n.warnings.length)throw new O([...n.errors,...n.warnings].map(l=>({path:"$",message:l.message,...f(l.pos[0])})));let r=[],b=(l,g)=>r.
push({path:l,message:g,...p.get(l)});function x(l,g){let m=l&&typeof l=="object"&&"range"in l?l.range:void 0;if(p.has(g)||p.set(g,f(m?.[0]??0)),(0,j.isAlias)(l))
return b(g,"YAML aliases are unsupported; use direct literal values"),null;if(l&&typeof l=="object"&&"tag"in l&&l.tag&&b(g,"Explicit YAML tags are unsupported; \
use literal values"),(0,j.isScalar)(l))return l.value;if((0,j.isSeq)(l))return l.items.map((s,c)=>x(s,g==="$"?String(c):`${g}.${c}`));if((0,j.isMap)(l)){let s=Object.
create(null);for(let c of l.items){if(!(0,j.isScalar)(c.key)||typeof c.key.value!="string"){b(g,"Mapping keys must be strings");continue}let o=c.key.value,i=g===
"$"?o:`${g}.${o}`;p.set(i,f(c.key.range?.[0]??m?.[0]??0)),s[o]=x(c.value,i)}return s}return null}let u=x(n.contents,"$");if(r.length)throw new O(r);return{input:u,
sourceLocations:p}}var E=a=>!!a&&typeof a=="object"&&!Array.isArray(a);async function Y(a,e){let t=o=>(0,C.relative)(a,o).split(C.sep).join("/"),n=L(await(0,S.readFile)(
e,"utf8"),t(e)),{input:p,sourceLocations:f}=n;if(!E(p)||p.schema_version===1)return n;let r=(o,i)=>{throw new O([{path:o,message:i,...f.get(o)??f.get("$")}])};if(p.
schema_version!==2)return r("schema_version","Expected schema_version: 1 (single file) or 2 (with sources)");let b=o=>o.normalize("NFC").toLowerCase(),x=new Set(
[b(e)]),u=o=>`${o.dev}:${o.ino}`,l=new Set([u(await(0,S.lstat)(e,{bigint:!0}))]),g=[".agents/skills/project-ui",".ui/generated",...typeof p.output=="string"?[p.
output]:[]].map(o=>b((0,C.resolve)(a,o)));async function m(o,i,k){if(typeof i!="string"||i.trim()!==i||!/\.ya?ml$/i.test(i)||/[\\\u0000-\u001f<>:"|?*]/.test(i)||
i.split("/").some(d=>!d||d==="."||d===".."||[".git","node_modules"].includes(d.toLowerCase())))return r(o,"Expected a normalized YAML path relative to the confi\
g directory");let $=(0,C.resolve)((0,C.dirname)(e),i),h=b($);if(!N(a,$)||g.some(d=>h===d||N(d,h)))return r(o,"Source must be in the project and outside generate\
d directories");if(x.has(h))return r(o,"Duplicate configuration source");x.add(h);let z=t($),w;try{let d=(0,C.dirname)(e);for(let v of i.split("/")){d=(0,C.resolve)(
d,v);let R=await(0,S.lstat)(d,{bigint:!0});if(R.isSymbolicLink()||(d===$?!R.isFile():!R.isDirectory()))return r(o,`Expected a regular file without symlinks: ${z}`);
if(d===$){let V=u(R);if(l.has(V))return r(o,"Duplicate configuration source");l.add(V)}}w=await(0,S.readFile)($,"utf8")}catch(d){if(d instanceof O)throw d;return r(
o,`Cannot read ${z} (${d.code})`)}let _=L(w,z);for(let[d,v]of _.sourceLocations){let R=d==="$"?k:`${k}.${d}`;f.set(R,v)}return _.input}let s=p.sources;if(!E(s)||
!Object.keys(s).length)return r("sources","Version 2 requires one or more sources");function c(o,i,k,$){Object.hasOwn(o,i)&&r($,`Duplicate definition of ${i}. C\
hoose one source.`),o[i]=k}for(let[o,i]of Object.entries(s)){let k=`sources.${o}`;if(["context","primitives","semantic"].includes(o)){c(p,o,await m(k,i,o),k);continue}
if(o!=="profiles"&&o!=="checks")return r(k,"Unknown configuration source");if(!E(i)||!Object.keys(i).length)return r(k,"Expected a nonempty mapping of source na\
mes to YAML paths");let $=p[o]??(Object.hasOwn(p,o)?void 0:Object.create(null));if(!E($))return r(o,"Expected a mapping");p[o]=$;for(let[h,z]of Object.entries(i)){
let w=`${k}.${h}`;if(o==="profiles"){if(!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(h))return r(w,"Expected a profile ID");if(E(z)){for(let v of Object.keys(z))if(v!==
"context"&&v!=="semantic")return r(`${w}.${v}`,`Unknown profile source "${v}"`);for(let v of["context","semantic"])if(!Object.hasOwn(z,v))return r(w,`Missing pr\
ofile source "${v}"`);let _=`profiles.${h}`,d=await m(`${w}.context`,z.context,_);if(!E(d))return r(_,"Expected profile information");if(Object.hasOwn(d,"semant\
ic"))return r(`${_}.semantic`,"Define semantic only in the separate profile source");d.semantic=await m(`${w}.semantic`,z.semantic,`${_}.semantic`),c($,h,d,w);continue}}else if(h===
"policy"){let _=await m(w,z,o);if(!E(_))return r(w,"Expected a mapping of check settings");for(let[d,v]of Object.entries(_)){if(["approved_components","exceptio\
ns"].includes(d))return r(w,`Keep ${d} separate from checks.policy`);c($,d,v,w)}continue}else if(h!=="exceptions"&&h!=="approved_components")return r(w,"Unknown\
 checks source");c($,h,await m(w,z,`${o}.${h}`),w)}}return delete p.sources,p.schema_version=1,n}var P={"color.text":"color","color.muted":"color","color.surface":"color","color.background":"color","color.border":"color","color.action":"color","color.action\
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
ing":"easing","opacity.watermark":"number","opacity.map-region":"number"},I={"color.card-surface":"color.surface","color.canvas":"color.surface","color.field-su\
rface":"color.surface","color.secondary-action-surface":"color.surface","color.popup-surface":"color.surface","color.indicator-surface":"color.background","colo\
r.divider":"color.border","color.line":"color.divider","color.selected-surface":"color.surface","color.selected-text":"color.link","color.cursor-surface":"color\
.selected-surface","color.cursor-text":"color.selected-text","font.heading":"font.body","font.measure":"font.body","text.page-title":"text.heading","text.sectio\
n-title":"text.heading","text.subheading":"text.body","text.caption":"text.small","text.label":"text.body","text.micro":"text.small","text.brand":"text.subheadi\
ng","weight.medium":"weight.control","space.navigation-gap":"space.control-gap","space.frame-narrow":"space.control-x","border.current":"border.focus","text.mea\
sure":"text.heading","text.measure-wide":"text.heading","radius.action":"radius.control","radius.choice":"radius.control","size.workspace":"size.content","size.\
inspector":"size.sidebar","color.series":"color.text","color.series-end":"color.text","leading.solid":"leading.heading","radius.pill":"radius.surface","radius.m\
ark":"radius.control","size.chart":"size.visualization-viewport","size.chart-small":"size.table-column-min","size.bar":"size.icon","size.progress":"size.icon","\
size.masthead":"size.navigation-rail","size.action":"size.control","size.nav-height":"size.navigation-rail","size.nav-item":"size.table-column-min","opacity.ser\
ies":"opacity.map-region","opacity.guide":"opacity.map-region"};function U(a){let e={...a};for(let[t,n]of Object.entries(I))!Object.hasOwn(e,t)&&Object.hasOwn(e,
n)&&(e[t]=e[n]);return e}var M={color:["color"],font:["fontFamily"],text:["length"],leading:["number"],weight:["number"],space:["length"],radius:["length"],size:[
"length"],border:["length"],motion:["duration","easing"],opacity:["number"]},q=[["color.text","color.surface"],["color.text","color.background"],["color.text","\
color.disabled-surface"],["color.muted","color.surface"],["color.muted","color.background"],["color.muted","color.disabled-surface"],["color.on-action","color.a\
ction"],["color.on-action","color.action-hover"],["color.link","color.surface"],["color.link","color.background"],["color.tab-selected","color.surface"],["color\
.on-danger","color.danger"],["color.on-danger","color.danger-hover"],["color.danger","color.surface"],["color.danger","color.error-surface"],["color.success","c\
olor.success-surface"],["color.warning","color.warning-surface"],["color.text","color.card-surface"],["color.muted","color.card-surface"],["color.link","color.c\
ard-surface"],["color.danger","color.card-surface"],["color.text","color.field-surface"],["color.muted","color.field-surface"],["color.text","color.secondary-ac\
tion-surface"],["color.link","color.secondary-action-surface"],["color.danger","color.secondary-action-surface"],["color.tab-selected","color.secondary-action-s\
urface"],["color.text","color.popup-surface"],["color.muted","color.popup-surface"],["color.link","color.popup-surface"],["color.danger","color.popup-surface"],
["color.text","color.indicator-surface"],["color.muted","color.indicator-surface"],["color.link","color.indicator-surface"],["color.selected-text","color.select\
ed-surface"],["color.cursor-text","color.cursor-surface"]];var K=a=>`--ui-${a.replace(".","-")}`;function Z(a){let[e,t]=a.split("."),n={color:"color-color",font:"font-family",text:"text-size",leading:"leading",weight:"f\
ont-weight-weight",space:"spacing",radius:"radius",size:"spacing-size"};return n[e]?`--${n[e]}-${t}`:void 0}var ie=["literal-token","primitive-reference","unknown-token","token-category","unapproved-component","unresolved","generated-internal-import","i18n-raw-text","\
i18n-message-reference","i18n-message-arguments","i18n-fragment","i18n-unconfirmed","i18n-legacy-key"];function G(a){return ie.some(e=>e===a)}var D=new WeakMap,y=(a,e)=>Object.hasOwn(a,e),F=/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/,re=/^([a-z]+)\.([a-z][a-z0-9]*(?:-[a-z0-9]+)*)$/,B="(?:[0-9]+(?:\\.[0-9]+)?|\\.[\
0-9]+)",ce=new RegExp(`^${B}(?:px|rem|em)$`),ae=new RegExp(`^${B}(?:ms|s)$`),le=new Set(["linear","ease","ease-in","ease-out","ease-in-out","step-start","step-e\
nd"]),ue=new Set(["color","length","fontFamily","number","duration","easing"]),A=class{constructor(e=new Map){this.source=e}source;issues=[];issue(e,t){let n=e;
for(;!this.source.has(n)&&n.includes(".");)n=n.slice(0,n.lastIndexOf("."));let p=this.source.get(n)??this.source.get("$")??{line:1,column:1};this.issues.push({path:e,
message:t,...p})}finish(){if(this.issues.length)throw new O(this.issues)}object(e,t,n,p=[]){if(!e||typeof e!="object"||Array.isArray(e))return this.issue(t,"Exp\
ected a mapping"),{};let f=e;if(n){for(let r of Object.keys(f))n.includes(r)||this.issue(t==="$"?r:`${t}.${r}`,`Unknown key "${r}"`);for(let r of n)!y(f,r)&&!p.
includes(r)&&this.issue(t==="$"?r:`${t}.${r}`,`Required field "${r}" is missing`)}return f}text(e,t){return typeof e!="string"||!e.trim()?(this.issue(t,"Expecte\
d a non-empty string"),""):e}list(e,t,n=!1){return Array.isArray(e)?(n&&!e.length&&this.issue(t,"Expected at least one item"),e.map((p,f)=>this.text(p,`${t}.${f}`))):
(this.issue(t,"Expected a list of strings"),[])}semantics(e,t){let n=this.object(e,t),p={};for(let f of Object.keys(n).sort()){let r=re.exec(f);(!r||!y(M,r[1]))&&
this.issue(`${t}.${f}`,"Semantic name must be a known category followed by one kebab-case role");let b=this.text(n[f],`${t}.${f}`);F.test(b)||this.issue(`${t}.${f}`,
"Semantic value must be a direct primitive reference"),p[f]=b}return p}};function pe(a){let e=/^(?:"[\p{L}\p{N}_ -]+"|'[\p{L}\p{N}_ -]+'|[\p{L}_-][\p{L}\p{N}_ -]*)$/u,
t=new Set(["inherit","initial","unset","revert","revert-layer"]);return a.split(",").every(n=>e.test(n.trim())&&!t.has(n.trim().toLowerCase()))}function fe(a,e){
switch(a){case"number":return typeof e=="number"&&Number.isFinite(e)&&e>=0;case"color":return typeof e=="string"&&/^#[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(e);case"\
length":return typeof e=="string"&&ce.test(e)&&Number.isFinite(parseFloat(e));case"duration":return typeof e=="string"&&ae.test(e)&&Number.isFinite(parseFloat(e));case"\
fontFamily":return typeof e=="string"&&pe(e);case"easing":return typeof e=="string"&&le.has(e)}}function J(a,e){let t=new A(e),n=t.object(a,"$",["schema_version",
"context","output","default_profile","primitives","semantic","profiles","checks","default_language","icons"],["checks","default_language","icons"]);n.schema_version!==
1&&t.issue("schema_version","Only schema_version: 1 is supported"),y(n,"default_language")&&n.default_language!=="en"&&n.default_language!=="ja"&&t.issue("defau\
lt_language","Default language must be en or ja");let p;if(y(n,"icons")){let s=t.object(n.icons,"icons",["lucide_interop"],["lucide_interop"]);typeof s.lucide_interop==
"boolean"?p={lucide_interop:s.lucide_interop}:y(s,"lucide_interop")&&t.issue("icons.lucide_interop","Expected a boolean")}let f=t.object(n.context,"context",["p\
roduct","goals","constraints"]),r=t.text(n.output,"output");(r!==r.trim()||!r||r.startsWith("/")||/[\\\u0000-\u001f<>:"|?*]/.test(r)||r.split("/").some(s=>!s||s===
"."||s===".."))&&t.issue("output","Output must be a normalized relative directory within the project");let b=t.text(n.default_profile,"default_profile");F.test(
b)||t.issue("default_profile","Expected a safe kebab-case profile ID");let x=t.object(n.primitives,"primitives");Object.keys(x).length||t.issue("primitives","Ex\
pected at least one primitive");let u={};for(let s of Object.keys(x).sort()){let c=`primitives.${s}`;F.test(s)||t.issue(c,"Expected a safe kebab-case primitive \
name");let o=t.object(x[s],c,["type","value"]),i=o.type;ue.has(i)?fe(i,o.value)||t.issue(`${c}.value`,`Invalid ${i} value; use a supported literal value`):t.issue(
`${c}.type`,"Unknown primitive type"),u[s]={type:i,value:o.value}}let l=t.object(n.profiles,"profiles");Object.keys(l).length||t.issue("profiles","Expected at l\
east one profile");let g={};for(let s of Object.keys(l).sort()){let c=`profiles.${s}`;F.test(s)||t.issue(c,"Expected a safe kebab-case profile ID");let o=t.object(
l[s],c,["label","context","guidance","semantic"]),i=t.object(o.context,`${c}.context`,["audience","usage","goals","constraints"]);g[s]={label:t.text(o.label,`${c}\
.label`),context:{audience:t.list(i.audience,`${c}.context.audience`,!0),usage:t.text(i.usage,`${c}.context.usage`),goals:t.list(i.goals,`${c}.context.goals`,!0),
constraints:t.list(i.constraints,`${c}.context.constraints`)},guidance:t.text(o.guidance,`${c}.guidance`),semantic:t.semantics(o.semantic,`${c}.semantic`)}}y(g,
b)||t.issue("default_profile",`Unknown default_profile "${b}"`);let m={schema_version:1,context:{product:t.text(f.product,"context.product"),goals:t.list(f.goals,
"context.goals",!0),constraints:t.list(f.constraints,"context.constraints")},output:r,default_profile:b,...y(n,"default_language")?{default_language:n.default_language}:
{},...p?{icons:p}:{},primitives:u,semantic:t.semantics(n.semantic,"semantic"),profiles:g,...y(n,"checks")?{checks:ge(n.checks,t)}:{}};return t.finish(),m}function ge(a,e){
let t=e.object(a,"checks",["source_roots","tsconfig","approved_components","exceptions","excluded_projects","i18n","unchecked_local_components","local_component\
_roots"],["tsconfig","approved_components","exceptions","excluded_projects","i18n","unchecked_local_components","local_component_roots"]),n=(s,c)=>{let o=e.text(
s,c);return(o!==o.trim()||/[\\\u0000-\u001f<>:"|?*]/.test(o)||o.startsWith("/")||o.split("/").some(i=>!i||i==="."||i===".."||[".git","node_modules"].includes(i.
toLowerCase())))&&e.issue(c,"Expected a normalized project-relative path without traversal or glob patterns"),o},p=e.list(t.source_roots,"checks.source_roots",!0).
map((s,c)=>n(s,`checks.source_roots.${c}`));new Set(p).size!==p.length&&e.issue("checks.source_roots","Duplicate source roots");let f=t.unchecked_local_components;
y(t,"unchecked_local_components")&&f!=="warning"&&f!=="error"&&e.issue("checks.unchecked_local_components","Expected warning or error");let r=y(t,"local_compone\
nt_roots")?e.list(t.local_component_roots,"checks.local_component_roots",!0).map((s,c)=>{let o=`checks.local_component_roots.${c}`,i=n(s,o);return(/[\[\]{}]/.test(
i)||i.startsWith("!"))&&e.issue(o,"Glob patterns are not permitted"),i.split("/").some(k=>[".agents","dist","build","coverage","artifacts"].includes(k.toLowerCase()))&&
e.issue(o,"Generated and build directories cannot establish application component ownership"),i}):void 0;r&&new Set(r).size!==r.length&&e.issue("checks.local_co\
mponent_roots","Duplicate local component roots");let b=s=>y(t,s)?Array.isArray(t[s])?t[s]:(e.issue(`checks.${s}`,"Expected a list"),[]):[],x=b("approved_compon\
ents").map((s,c)=>{let o=`checks.approved_components.${c}`,i=e.object(s,o,["module","export","reason"]),k=e.text(i.module,`${o}.module`);(!/^(?:@[a-z0-9_-]+\/)?[a-z0-9_-]+(?:\/[a-z0-9_.-]+)*$/i.
test(k)||k.split("/").includes(".."))&&e.issue(`${o}.module`,"Expected a bare package module specifier");let $=e.text(i.export,`${o}.export`);return/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.
test($)||e.issue(`${o}.export`,"Expected an exported identifier"),{module:k,export:$,reason:e.text(i.reason,`${o}.reason`)}}),u=x.map(s=>`${s.module}:${s.export}`);
new Set(u).size!==u.length&&e.issue("checks.approved_components","Duplicate component approvals");let l=b("exceptions").map((s,c)=>{let o=`checks.exceptions.${c}`,
i=e.object(s,o,["file","rule","source","reason","line","column"],["line","column"]),k=e.text(i.rule,`${o}.rule`);G(k)||e.issue(`${o}.rule`,"Unknown or non-exemp\
tible check rule");let $={};for(let h of["line","column"])y(i,h)&&(!Number.isSafeInteger(i[h])||Number(i[h])<1?e.issue(`${o}.${h}`,"Expected a positive integer \
source coordinate"):$[h]=Number(i[h]));return{file:n(i.file,`${o}.file`),rule:k,source:e.text(i.source,`${o}.source`),reason:e.text(i.reason,`${o}.reason`),...$}}),
g=b("excluded_projects").map((s,c)=>{let o=`checks.excluded_projects.${c}`,i=e.object(s,o,["name","reason"]);return{name:e.text(i.name,`${o}.name`),reason:e.text(
i.reason,`${o}.reason`)}});new Set(g.map(s=>s.name)).size!==g.length&&e.issue("checks.excluded_projects","Duplicate excluded projects");let m;if(y(t,"i18n")){let s="\
checks.i18n",c=e.object(t.i18n,s,["functions","pipes","dictionaries","display_bindings"],["functions","pipes","dictionaries","display_bindings"]),o=h=>y(c,h)?e.
list(c[h],`${s}.${h}`,!1):[],i=(h,z)=>{let w=o(h).map((_,d)=>{let v=`${s}.${h}.${d}`,R=e.text(_,v);return z.test(R)||e.issue(v,"Expected a supported identifier"),
R});return new Set(w).size!==w.length&&e.issue(`${s}.${h}`,"Duplicate identifiers"),w};y(c,"dictionaries")&&!Array.isArray(c.dictionaries)&&e.issue(`${s}.dictio\
naries`,"Expected a list");let $=(Array.isArray(c.dictionaries)?c.dictionaries:[]).map((h,z)=>{let w=`${s}.dictionaries.${z}`,_=e.object(h,w,["file","complete"],
["complete"]);y(_,"complete")&&typeof _.complete!="boolean"&&e.issue(`${w}.complete`,"Expected a boolean");let d=n(_.file,`${w}.file`);return d.endsWith(".json")||
e.issue(`${w}.file`,"Expected a JSON dictionary"),{file:d,complete:_.complete!==!1}});new Set($.map(h=>h.file)).size!==$.length&&e.issue(`${s}.dictionaries`,"Du\
plicate dictionary files"),m={functions:i("functions",/^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/),pipes:i("pipes",/^[A-Za-z_$][\w$]*$/),display_bindings:i("dis\
play_bindings",/^[A-Za-z][\w-]*$/),dictionaries:$}}return{source_roots:p,...f==="warning"||f==="error"?{unchecked_local_components:f}:{},...r?{local_component_roots:r}:
{},...y(t,"excluded_projects")?{excluded_projects:g}:{},...y(t,"tsconfig")?{tsconfig:n(t.tsconfig,"checks.tsconfig")}:{},approved_components:x,exceptions:l,...m?
{i18n:m}:{}}}function H({input:a,sourceLocations:e}){let t=J(a,e);return D.set(t,e),t}function de(a){return H(L(a))}async function me(a,e){return H(await Y(a,e))}
function he(a,e){return D.get(a)?.get(e)}function be(a,e){let t=f=>{let r=f.length===4?[...f.slice(1)].map(x=>x+x).join(""):f.slice(1),b=[0,2,4].map(x=>parseInt(
r.slice(x,x+2),16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return b[0]*.2126+b[1]*.7152+b[2]*.0722},n=t(a),p=t(e);return(Math.max(n,p)+.05)/(Math.min(
n,p)+.05)}function xe(a){let e=D.get(a)??new Map,t=J(a,e),n=new A(e);for(let u of Object.keys(P))y(t.semantic,u)||n.issue(`semantic.${u}`,`Required role "${u}" \
is missing from the base semantic mapping`);let p=[...new Set([...Object.keys(t.semantic),...Object.values(t.profiles).flatMap(u=>Object.keys(u.semantic)),...Object.
keys(I)])].sort(),f=new Map,r=new Map;for(let u of p)for(let[l,g]of[[K(u),f],[Z(u),r]]){if(!l)continue;let m=g.get(l);if(m&&m!==u){let s=y(t.semantic,u)?void 0:
Object.keys(t.profiles).find(o=>y(t.profiles[o].semantic,u)),c=s?`profiles.${s}.semantic.${u}`:`semantic.${u}`;n.issue(c,`Variable name collision: "${u}" and "${m}\
" both generate ${l}`)}g.set(l,u)}let b=(u,l,g)=>{if(!y(t.primitives,l)){n.issue(g,`Unknown primitive reference "${l}"`);return}let m=t.primitives[l],s=y(P,u)?[
P[u]]:M[u.split(".")[0]];if(!s.includes(m.type)){n.issue(g,`Role "${u}" requires ${s.join(" or ")}; "${l}" has type ${m.type}`);return}return u.startsWith("weig\
ht.")&&(Number(m.value)<100||Number(m.value)>900)&&n.issue(g,`Font weight role "${u}" must be between 100 and 900`),u.startsWith("opacity.")&&Number(m.value)>1&&
n.issue(g,`Opacity role "${u}" must be between 0 and 1`),(u.startsWith("leading.")||u.startsWith("text.")||u.startsWith("size.")||u==="border.focus")&&parseFloat(
String(m.value))<=0&&n.issue(g,`Role "${u}" value must be greater than zero`),{reference:l,...m}};for(let[u,l]of Object.entries(t.semantic))b(u,l,`semantic.${u}`);
let x={};for(let[u,l]of Object.entries(t.profiles)){let g=U({...t.semantic,...l.semantic}),m={};for(let s of p){let c=y(l.semantic,s)?`profiles.${u}.semantic.${s}`:
`semantic.${s}`;if(!y(g,s)){n.issue(`profiles.${u}.semantic`,`Role "${s}" must be defined in every profile or the base semantic mapping`);continue}let o=b(s,g[s],
c);o&&(m[s]=o)}for(let[s,c]of q){let o=m[s],i=m[c];if(!o||!i)continue;let k=be(String(o.value),String(i.value));if(k<4.5){let $=y(l.semantic,s)?`profiles.${u}.s\
emantic.${s}`:`semantic.${s}`;n.issue($,`Profile "${u}" contrast ${s} / ${c} is ${k.toFixed(2)}:1; requires at least 4.5:1`)}}x[u]={label:l.label,context:l.context,
guidance:l.guidance,semantic:m}}return n.finish(),{schema_version:t.schema_version,context:t.context,output:t.output,default_profile:t.default_profile,...t.default_language?
{default_language:t.default_language}:{},...t.icons?{icons:t.icons}:{},primitives:t.primitives,profiles:x,...t.checks?{checks:t.checks}:{}}}0&&(module.exports={ConfigValidationError,configLocation,parseConfig,readConfigFile,resolveConfig});
