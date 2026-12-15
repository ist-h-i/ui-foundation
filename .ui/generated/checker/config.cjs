"use strict";var T=Object.defineProperty;var Q=Object.getOwnPropertyDescriptor;var X=Object.getOwnPropertyNames;var ee=Object.prototype.hasOwnProperty;var te=(r,e)=>{for(var t in e)T(r,t,{get:e[t],enumerable:!0})},oe=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let u of X(e))!ee.call(r,u)&&u!==
t&&T(r,u,{get:()=>e[u],enumerable:!(n=Q(e,u))||n.enumerable});return r};var ne=r=>oe(T({},"__esModule",{value:!0}),r);var $e={};te($e,{ConfigValidationError:()=>C,configLocation:()=>he,parseConfig:()=>de,readConfigFile:()=>me,resolveConfig:()=>xe});module.exports=ne($e);var _=require("./vendor/yaml.cjs"),E=require("node:fs/promises"),j=require("node:path");var W=require("node:path");function N(r,e,t=W.sep){return e!==r&&e.startsWith(r.endsWith(t)?r:r+t)}var C=class extends Error{constructor(t){super(t.map(n=>`${n.file?n.file+":":""}${n.line}:${n.column} ${n.path}: ${n.message}`).join(`
`));this.issues=t;this.name="ConfigValidationError"}issues},se={prettyErrors:!1,strict:!0,uniqueKeys:!0,version:"1.2",schema:"core",merge:!1,resolveKnownTags:!1};
function L(r,e){let t=new _.LineCounter,n=(0,_.parseDocument)(r,{...se,lineCounter:t}),u=new Map,f=l=>{let{line:g,col:d}=t.linePos(l);return{...e?{file:e}:{},line:g,
column:d}};if(n.errors.length||n.warnings.length)throw new C([...n.errors,...n.warnings].map(l=>({path:"$",message:l.message,...f(l.pos[0])})));let a=[],b=(l,g)=>a.
push({path:l,message:g,...u.get(l)});function x(l,g){let d=l&&typeof l=="object"&&"range"in l?l.range:void 0;if(u.has(g)||u.set(g,f(d?.[0]??0)),(0,_.isAlias)(l))
return b(g,"YAML aliases are unsupported; use direct literal values"),null;if(l&&typeof l=="object"&&"tag"in l&&l.tag&&b(g,"Explicit YAML tags are unsupported; \
use literal values"),(0,_.isScalar)(l))return l.value;if((0,_.isSeq)(l))return l.items.map((s,c)=>x(s,g==="$"?String(c):`${g}.${c}`));if((0,_.isMap)(l)){let s=Object.
create(null);for(let c of l.items){if(!(0,_.isScalar)(c.key)||typeof c.key.value!="string"){b(g,"Mapping keys must be strings");continue}let o=c.key.value,i=g===
"$"?o:`${g}.${o}`;u.set(i,f(c.key.range?.[0]??d?.[0]??0)),s[o]=x(c.value,i)}return s}return null}let p=x(n.contents,"$");if(a.length)throw new C(a);return{input:p,
sourceLocations:u}}var S=r=>!!r&&typeof r=="object"&&!Array.isArray(r);async function Y(r,e){let t=o=>(0,j.relative)(r,o).split(j.sep).join("/"),n=L(await(0,E.readFile)(
e,"utf8"),t(e)),{input:u,sourceLocations:f}=n;if(!S(u)||u.schema_version===1)return n;let a=(o,i)=>{throw new C([{path:o,message:i,...f.get(o)??f.get("$")}])};if(u.
schema_version!==2)return a("schema_version","Expected schema_version: 1 (single file) or 2 (with sources)");let b=o=>o.normalize("NFC").toLowerCase(),x=new Set(
[b(e)]),p=o=>`${o.dev}:${o.ino}`,l=new Set([p(await(0,E.lstat)(e,{bigint:!0}))]),g=[".agents/skills/project-ui",".ui/generated",...typeof u.output=="string"?[u.
output]:[]].map(o=>b((0,j.resolve)(r,o)));async function d(o,i,w){if(typeof i!="string"||i.trim()!==i||!/\.ya?ml$/i.test(i)||/[\\\u0000-\u001f<>:"|?*]/.test(i)||
i.split("/").some(h=>!h||h==="."||h===".."||[".git","node_modules"].includes(h.toLowerCase())))return a(o,"Expected a normalized YAML path relative to the confi\
g directory");let $=(0,j.resolve)((0,j.dirname)(e),i),m=b($);if(!N(r,$)||g.some(h=>m===h||N(h,m)))return a(o,"Source must be in the project and outside generate\
d directories");if(x.has(m))return a(o,"Duplicate configuration source");x.add(m);let z=t($),k;try{let h=(0,j.dirname)(e);for(let O of i.split("/")){h=(0,j.resolve)(
h,O);let R=await(0,E.lstat)(h,{bigint:!0});if(R.isSymbolicLink()||(h===$?!R.isFile():!R.isDirectory()))return a(o,`Expected a regular file without symlinks: ${z}`);
if(h===$){let V=p(R);if(l.has(V))return a(o,"Duplicate configuration source");l.add(V)}}k=await(0,E.readFile)($,"utf8")}catch(h){if(h instanceof C)throw h;return a(
o,`Cannot read ${z} (${h.code})`)}let v=L(k,z);for(let[h,O]of v.sourceLocations){let R=h==="$"?w:`${w}.${h}`;f.set(R,O)}return v.input}let s=u.sources;if(!S(s)||
!Object.keys(s).length)return a("sources","Version 2 requires one or more sources");function c(o,i,w,$){Object.hasOwn(o,i)&&a($,`Duplicate definition of ${i}. C\
hoose one source.`),o[i]=w}for(let[o,i]of Object.entries(s)){let w=`sources.${o}`;if(["context","primitives","semantic"].includes(o)){c(u,o,await d(w,i,o),w);continue}
if(o!=="profiles"&&o!=="checks")return a(w,"Unknown configuration source");if(!S(i)||!Object.keys(i).length)return a(w,"Expected a nonempty mapping of source na\
mes to YAML paths");let $=u[o]??(Object.hasOwn(u,o)?void 0:Object.create(null));if(!S($))return a(o,"Expected a mapping");u[o]=$;for(let[m,z]of Object.entries(i)){
let k=`${w}.${m}`;if(o==="profiles"){if(!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(m))return a(k,"Expected a profile ID")}else if(m==="policy"){let v=await d(k,z,o);
if(!S(v))return a(k,"Expected a mapping of check settings");for(let[h,O]of Object.entries(v)){if(["approved_components","exceptions"].includes(h))return a(k,`Ke\
ep ${h} separate from checks.policy`);c($,h,O,k)}continue}else if(m!=="exceptions"&&m!=="approved_components")return a(k,"Unknown checks source");c($,m,await d(
k,z,`${o}.${m}`),k)}}return delete u.sources,u.schema_version=1,n}var P={"color.text":"color","color.muted":"color","color.surface":"color","color.background":"color","color.border":"color","color.action":"color","color.action\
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
ing":"easing","opacity.watermark":"number","opacity.map-region":"number"},I={"color.card-surface":"color.surface","color.field-surface":"color.surface","color.s\
econdary-action-surface":"color.surface","color.popup-surface":"color.surface","color.indicator-surface":"color.background","text.page-title":"text.heading","te\
xt.section-title":"text.heading","text.subheading":"text.body"};function q(r){let e={...r};for(let[t,n]of Object.entries(I))!Object.hasOwn(e,t)&&Object.hasOwn(e,
n)&&(e[t]=e[n]);return e}var M={color:["color"],font:["fontFamily"],text:["length"],leading:["number"],weight:["number"],space:["length"],radius:["length"],size:[
"length"],border:["length"],motion:["duration","easing"],opacity:["number"]},K=[["color.text","color.surface"],["color.text","color.background"],["color.text","\
color.disabled-surface"],["color.muted","color.surface"],["color.muted","color.background"],["color.muted","color.disabled-surface"],["color.on-action","color.a\
ction"],["color.on-action","color.action-hover"],["color.link","color.surface"],["color.link","color.background"],["color.tab-selected","color.surface"],["color\
.on-danger","color.danger"],["color.on-danger","color.danger-hover"],["color.danger","color.surface"],["color.danger","color.error-surface"],["color.success","c\
olor.success-surface"],["color.warning","color.warning-surface"],["color.text","color.card-surface"],["color.muted","color.card-surface"],["color.link","color.c\
ard-surface"],["color.danger","color.card-surface"],["color.text","color.field-surface"],["color.muted","color.field-surface"],["color.text","color.secondary-ac\
tion-surface"],["color.link","color.secondary-action-surface"],["color.danger","color.secondary-action-surface"],["color.tab-selected","color.secondary-action-s\
urface"],["color.text","color.popup-surface"],["color.muted","color.popup-surface"],["color.link","color.popup-surface"],["color.danger","color.popup-surface"],
["color.text","color.indicator-surface"],["color.muted","color.indicator-surface"],["color.link","color.indicator-surface"]];var U=r=>`--ui-${r.replace(".","-")}`;function Z(r){let[e,t]=r.split("."),n={color:"color-color",font:"font-family",text:"text-size",leading:"leading",weight:"f\
ont-weight-weight",space:"spacing",radius:"radius",size:"spacing-size"};return n[e]?`--${n[e]}-${t}`:void 0}var ie=["literal-token","primitive-reference","unknown-token","token-category","unapproved-component","unresolved","generated-internal-import","i18n-raw-text","\
i18n-message-reference","i18n-message-arguments","i18n-fragment","i18n-unconfirmed","i18n-legacy-key"];function G(r){return ie.some(e=>e===r)}var D=new WeakMap,y=(r,e)=>Object.hasOwn(r,e),F=/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/,re=/^([a-z]+)\.([a-z][a-z0-9]*(?:-[a-z0-9]+)*)$/,B="(?:[0-9]+(?:\\.[0-9]+)?|\\.[\
0-9]+)",ce=new RegExp(`^${B}(?:px|rem|em)$`),ae=new RegExp(`^${B}(?:ms|s)$`),le=new Set(["linear","ease","ease-in","ease-out","ease-in-out","step-start","step-e\
nd"]),ue=new Set(["color","length","fontFamily","number","duration","easing"]),A=class{constructor(e=new Map){this.source=e}source;issues=[];issue(e,t){let n=e;
for(;!this.source.has(n)&&n.includes(".");)n=n.slice(0,n.lastIndexOf("."));let u=this.source.get(n)??this.source.get("$")??{line:1,column:1};this.issues.push({path:e,
message:t,...u})}finish(){if(this.issues.length)throw new C(this.issues)}object(e,t,n,u=[]){if(!e||typeof e!="object"||Array.isArray(e))return this.issue(t,"Exp\
ected a mapping"),{};let f=e;if(n){for(let a of Object.keys(f))n.includes(a)||this.issue(t==="$"?a:`${t}.${a}`,`Unknown key "${a}"`);for(let a of n)!y(f,a)&&!u.
includes(a)&&this.issue(t==="$"?a:`${t}.${a}`,`Required field "${a}" is missing`)}return f}text(e,t){return typeof e!="string"||!e.trim()?(this.issue(t,"Expecte\
d a non-empty string"),""):e}list(e,t,n=!1){return Array.isArray(e)?(n&&!e.length&&this.issue(t,"Expected at least one item"),e.map((u,f)=>this.text(u,`${t}.${f}`))):
(this.issue(t,"Expected a list of strings"),[])}semantics(e,t){let n=this.object(e,t),u={};for(let f of Object.keys(n).sort()){let a=re.exec(f);(!a||!y(M,a[1]))&&
this.issue(`${t}.${f}`,"Semantic name must be a known category followed by one kebab-case role");let b=this.text(n[f],`${t}.${f}`);F.test(b)||this.issue(`${t}.${f}`,
"Semantic value must be a direct primitive reference"),u[f]=b}return u}};function pe(r){let e=/^(?:"[\p{L}\p{N}_ -]+"|'[\p{L}\p{N}_ -]+'|[\p{L}_-][\p{L}\p{N}_ -]*)$/u,
t=new Set(["inherit","initial","unset","revert","revert-layer"]);return r.split(",").every(n=>e.test(n.trim())&&!t.has(n.trim().toLowerCase()))}function fe(r,e){
switch(r){case"number":return typeof e=="number"&&Number.isFinite(e)&&e>=0;case"color":return typeof e=="string"&&/^#[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(e);case"\
length":return typeof e=="string"&&ce.test(e)&&Number.isFinite(parseFloat(e));case"duration":return typeof e=="string"&&ae.test(e)&&Number.isFinite(parseFloat(e));case"\
fontFamily":return typeof e=="string"&&pe(e);case"easing":return typeof e=="string"&&le.has(e)}}function J(r,e){let t=new A(e),n=t.object(r,"$",["schema_version",
"context","output","default_profile","primitives","semantic","profiles","checks","default_language","icons"],["checks","default_language","icons"]);n.schema_version!==
1&&t.issue("schema_version","Only schema_version: 1 is supported"),y(n,"default_language")&&n.default_language!=="en"&&n.default_language!=="ja"&&t.issue("defau\
lt_language","Default language must be en or ja");let u;if(y(n,"icons")){let s=t.object(n.icons,"icons",["lucide_interop"],["lucide_interop"]);typeof s.lucide_interop==
"boolean"?u={lucide_interop:s.lucide_interop}:y(s,"lucide_interop")&&t.issue("icons.lucide_interop","Expected a boolean")}let f=t.object(n.context,"context",["p\
roduct","goals","constraints"]),a=t.text(n.output,"output");(a!==a.trim()||!a||a.startsWith("/")||/[\\\u0000-\u001f<>:"|?*]/.test(a)||a.split("/").some(s=>!s||s===
"."||s===".."))&&t.issue("output","Output must be a normalized relative directory within the project");let b=t.text(n.default_profile,"default_profile");F.test(
b)||t.issue("default_profile","Expected a safe kebab-case profile ID");let x=t.object(n.primitives,"primitives");Object.keys(x).length||t.issue("primitives","Ex\
pected at least one primitive");let p={};for(let s of Object.keys(x).sort()){let c=`primitives.${s}`;F.test(s)||t.issue(c,"Expected a safe kebab-case primitive \
name");let o=t.object(x[s],c,["type","value"]),i=o.type;ue.has(i)?fe(i,o.value)||t.issue(`${c}.value`,`Invalid ${i} value; use a supported literal value`):t.issue(
`${c}.type`,"Unknown primitive type"),p[s]={type:i,value:o.value}}let l=t.object(n.profiles,"profiles");Object.keys(l).length||t.issue("profiles","Expected at l\
east one profile");let g={};for(let s of Object.keys(l).sort()){let c=`profiles.${s}`;F.test(s)||t.issue(c,"Expected a safe kebab-case profile ID");let o=t.object(
l[s],c,["label","context","guidance","semantic"]),i=t.object(o.context,`${c}.context`,["audience","usage","goals","constraints"]);g[s]={label:t.text(o.label,`${c}\
.label`),context:{audience:t.list(i.audience,`${c}.context.audience`,!0),usage:t.text(i.usage,`${c}.context.usage`),goals:t.list(i.goals,`${c}.context.goals`,!0),
constraints:t.list(i.constraints,`${c}.context.constraints`)},guidance:t.text(o.guidance,`${c}.guidance`),semantic:t.semantics(o.semantic,`${c}.semantic`)}}y(g,
b)||t.issue("default_profile",`Unknown default_profile "${b}"`);let d={schema_version:1,context:{product:t.text(f.product,"context.product"),goals:t.list(f.goals,
"context.goals",!0),constraints:t.list(f.constraints,"context.constraints")},output:a,default_profile:b,...y(n,"default_language")?{default_language:n.default_language}:
{},...u?{icons:u}:{},primitives:p,semantic:t.semantics(n.semantic,"semantic"),profiles:g,...y(n,"checks")?{checks:ge(n.checks,t)}:{}};return t.finish(),d}function ge(r,e){
let t=e.object(r,"checks",["source_roots","tsconfig","approved_components","exceptions","excluded_projects","i18n","unchecked_local_components","local_component\
_roots"],["tsconfig","approved_components","exceptions","excluded_projects","i18n","unchecked_local_components","local_component_roots"]),n=(s,c)=>{let o=e.text(
s,c);return(o!==o.trim()||/[\\\u0000-\u001f<>:"|?*]/.test(o)||o.startsWith("/")||o.split("/").some(i=>!i||i==="."||i===".."||[".git","node_modules"].includes(i.
toLowerCase())))&&e.issue(c,"Expected a normalized project-relative path without traversal or glob patterns"),o},u=e.list(t.source_roots,"checks.source_roots",!0).
map((s,c)=>n(s,`checks.source_roots.${c}`));new Set(u).size!==u.length&&e.issue("checks.source_roots","Duplicate source roots");let f=t.unchecked_local_components;
y(t,"unchecked_local_components")&&f!=="warning"&&f!=="error"&&e.issue("checks.unchecked_local_components","Expected warning or error");let a=y(t,"local_compone\
nt_roots")?e.list(t.local_component_roots,"checks.local_component_roots",!0).map((s,c)=>{let o=`checks.local_component_roots.${c}`,i=n(s,o);return(/[\[\]{}]/.test(
i)||i.startsWith("!"))&&e.issue(o,"Glob patterns are not permitted"),i.split("/").some(w=>[".agents","dist","build","coverage","artifacts"].includes(w.toLowerCase()))&&
e.issue(o,"Generated and build directories cannot establish application component ownership"),i}):void 0;a&&new Set(a).size!==a.length&&e.issue("checks.local_co\
mponent_roots","Duplicate local component roots");let b=s=>y(t,s)?Array.isArray(t[s])?t[s]:(e.issue(`checks.${s}`,"Expected a list"),[]):[],x=b("approved_compon\
ents").map((s,c)=>{let o=`checks.approved_components.${c}`,i=e.object(s,o,["module","export","reason"]),w=e.text(i.module,`${o}.module`);(!/^(?:@[a-z0-9_-]+\/)?[a-z0-9_-]+(?:\/[a-z0-9_.-]+)*$/i.
test(w)||w.split("/").includes(".."))&&e.issue(`${o}.module`,"Expected a bare package module specifier");let $=e.text(i.export,`${o}.export`);return/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.
test($)||e.issue(`${o}.export`,"Expected an exported identifier"),{module:w,export:$,reason:e.text(i.reason,`${o}.reason`)}}),p=x.map(s=>`${s.module}:${s.export}`);
new Set(p).size!==p.length&&e.issue("checks.approved_components","Duplicate component approvals");let l=b("exceptions").map((s,c)=>{let o=`checks.exceptions.${c}`,
i=e.object(s,o,["file","rule","source","reason","line","column"],["line","column"]),w=e.text(i.rule,`${o}.rule`);G(w)||e.issue(`${o}.rule`,"Unknown or non-exemp\
tible check rule");let $={};for(let m of["line","column"])y(i,m)&&(!Number.isSafeInteger(i[m])||Number(i[m])<1?e.issue(`${o}.${m}`,"Expected a positive integer \
source coordinate"):$[m]=Number(i[m]));return{file:n(i.file,`${o}.file`),rule:w,source:e.text(i.source,`${o}.source`),reason:e.text(i.reason,`${o}.reason`),...$}}),
g=b("excluded_projects").map((s,c)=>{let o=`checks.excluded_projects.${c}`,i=e.object(s,o,["name","reason"]);return{name:e.text(i.name,`${o}.name`),reason:e.text(
i.reason,`${o}.reason`)}});new Set(g.map(s=>s.name)).size!==g.length&&e.issue("checks.excluded_projects","Duplicate excluded projects");let d;if(y(t,"i18n")){let s="\
checks.i18n",c=e.object(t.i18n,s,["functions","pipes","dictionaries","display_bindings"],["functions","pipes","dictionaries","display_bindings"]),o=m=>y(c,m)?e.
list(c[m],`${s}.${m}`,!1):[],i=(m,z)=>{let k=o(m).map((v,h)=>{let O=`${s}.${m}.${h}`,R=e.text(v,O);return z.test(R)||e.issue(O,"Expected a supported identifier"),
R});return new Set(k).size!==k.length&&e.issue(`${s}.${m}`,"Duplicate identifiers"),k};y(c,"dictionaries")&&!Array.isArray(c.dictionaries)&&e.issue(`${s}.dictio\
naries`,"Expected a list");let $=(Array.isArray(c.dictionaries)?c.dictionaries:[]).map((m,z)=>{let k=`${s}.dictionaries.${z}`,v=e.object(m,k,["file","complete"],
["complete"]);y(v,"complete")&&typeof v.complete!="boolean"&&e.issue(`${k}.complete`,"Expected a boolean");let h=n(v.file,`${k}.file`);return h.endsWith(".json")||
e.issue(`${k}.file`,"Expected a JSON dictionary"),{file:h,complete:v.complete!==!1}});new Set($.map(m=>m.file)).size!==$.length&&e.issue(`${s}.dictionaries`,"Du\
plicate dictionary files"),d={functions:i("functions",/^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/),pipes:i("pipes",/^[A-Za-z_$][\w$]*$/),display_bindings:i("dis\
play_bindings",/^[A-Za-z][\w-]*$/),dictionaries:$}}return{source_roots:u,...f==="warning"||f==="error"?{unchecked_local_components:f}:{},...a?{local_component_roots:a}:
{},...y(t,"excluded_projects")?{excluded_projects:g}:{},...y(t,"tsconfig")?{tsconfig:n(t.tsconfig,"checks.tsconfig")}:{},approved_components:x,exceptions:l,...d?
{i18n:d}:{}}}function H({input:r,sourceLocations:e}){let t=J(r,e);return D.set(t,e),t}function de(r){return H(L(r))}async function me(r,e){return H(await Y(r,e))}
function he(r,e){return D.get(r)?.get(e)}function be(r,e){let t=f=>{let a=f.length===4?[...f.slice(1)].map(x=>x+x).join(""):f.slice(1),b=[0,2,4].map(x=>parseInt(
a.slice(x,x+2),16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return b[0]*.2126+b[1]*.7152+b[2]*.0722},n=t(r),u=t(e);return(Math.max(n,u)+.05)/(Math.min(
n,u)+.05)}function xe(r){let e=D.get(r)??new Map,t=J(r,e),n=new A(e);for(let p of Object.keys(P))y(t.semantic,p)||n.issue(`semantic.${p}`,`Required role "${p}" \
is missing from the base semantic mapping`);let u=[...new Set([...Object.keys(t.semantic),...Object.values(t.profiles).flatMap(p=>Object.keys(p.semantic)),...Object.
keys(I)])].sort(),f=new Map,a=new Map;for(let p of u)for(let[l,g]of[[U(p),f],[Z(p),a]]){if(!l)continue;let d=g.get(l);d&&d!==p&&n.issue(`semantic.${p}`,`Variabl\
e name collision: "${p}" and "${d}" both generate ${l}`),g.set(l,p)}let b=(p,l,g)=>{if(!y(t.primitives,l)){n.issue(g,`Unknown primitive reference "${l}"`);return}
let d=t.primitives[l],s=y(P,p)?[P[p]]:M[p.split(".")[0]];if(!s.includes(d.type)){n.issue(g,`Role "${p}" requires ${s.join(" or ")}; "${l}" has type ${d.type}`);
return}return p.startsWith("weight.")&&(Number(d.value)<100||Number(d.value)>900)&&n.issue(g,`Font weight role "${p}" must be between 100 and 900`),p.startsWith(
"opacity.")&&Number(d.value)>1&&n.issue(g,`Opacity role "${p}" must be between 0 and 1`),(p.startsWith("leading.")||p.startsWith("text.")||p.startsWith("size.")||
p==="border.focus")&&parseFloat(String(d.value))<=0&&n.issue(g,`Role "${p}" value must be greater than zero`),{reference:l,...d}};for(let[p,l]of Object.entries(
t.semantic))b(p,l,`semantic.${p}`);let x={};for(let[p,l]of Object.entries(t.profiles)){let g=q({...t.semantic,...l.semantic}),d={};for(let s of u){let c=y(l.semantic,
s)?`profiles.${p}.semantic.${s}`:`semantic.${s}`;if(!y(g,s)){n.issue(`profiles.${p}.semantic`,`Role "${s}" must be defined in every profile or the base semantic\
 mapping`);continue}let o=b(s,g[s],c);o&&(d[s]=o)}for(let[s,c]of K){let o=d[s],i=d[c];if(!o||!i)continue;let w=be(String(o.value),String(i.value));if(w<4.5){let $=y(
l.semantic,s)?`profiles.${p}.semantic.${s}`:`semantic.${s}`;n.issue($,`Profile "${p}" contrast ${s} / ${c} is ${w.toFixed(2)}:1; requires at least 4.5:1`)}}x[p]=
{label:l.label,context:l.context,guidance:l.guidance,semantic:d}}return n.finish(),{schema_version:t.schema_version,context:t.context,output:t.output,default_profile:t.
default_profile,...t.default_language?{default_language:t.default_language}:{},...t.icons?{icons:t.icons}:{},primitives:t.primitives,profiles:x,...t.checks?{checks:t.
checks}:{}}}0&&(module.exports={ConfigValidationError,configLocation,parseConfig,readConfigFile,resolveConfig});
