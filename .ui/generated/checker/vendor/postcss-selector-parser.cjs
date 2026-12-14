"use strict";var g=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var De=g(me=>{"use strict";Object.defineProperty(me,"__esModule",{value:!0});me.default=Yt;function Ut(n){for(var t=n.toLowerCase(),e="",r=!1,i=0;i<6&&t[i]!==void 0;i++){
var s=t.charCodeAt(i),a=s>=97&&s<=102||s>=48&&s<=57;if(r=s===32,!a)break;e+=t[i]}if(e.length!==0){var o=parseInt(e,16),c=o>=55296&&o<=57343;return c||o===0||o>1114111?
["\uFFFD",e.length+(r?1:0)]:[String.fromCodePoint(o),e.length+(r?1:0)]}}var Bt=/\\/;function Yt(n){var t=Bt.test(n);if(!t)return n;for(var e="",r=0;r<n.length;r++){
if(n[r]==="\\"){var i=Ut(n.slice(r+1,r+7));if(i!==void 0){e+=i[0],r+=i[1];continue}if(n[r+1]==="\\"){e+="\\",r++;continue}n.length===r+1&&(e+=n[r]);continue}e+=
n[r]}return e}});var ft=g(Ie=>{"use strict";Object.defineProperty(Ie,"__esModule",{value:!0});Ie.default=Qt;function Qt(n){for(var t=[],e=1;e<arguments.length;e++)t[e-1]=arguments[e];
for(;t.length>0;){var r=t.shift();if(!n[r])return;n=n[r]}return n}});var lt=g(ke=>{"use strict";Object.defineProperty(ke,"__esModule",{value:!0});ke.default=Gt;function Gt(n){for(var t=[],e=1;e<arguments.length;e++)t[e-1]=arguments[e];
for(;t.length>0;){var r=t.shift();n[r]||(n[r]={}),n=n[r]}}});var ht=g(Ae=>{"use strict";Object.defineProperty(Ae,"__esModule",{value:!0});Ae.default=Wt;function Wt(n){for(var t="",e=n.indexOf("/*"),r=0;e>=0;){t=t+n.slice(
r,e);var i=n.indexOf("*/",e+2);if(i<0)return t;r=i+2,e=n.indexOf("/*",r)}return t=t+n.slice(r),t}});var pt=g(oe=>{"use strict";Object.defineProperty(oe,"__esModule",{value:!0});oe.MAX_NESTING_DEPTH=void 0;oe.default=Vt;oe.MAX_NESTING_DEPTH=256;function Vt(n){return Number.
isSafeInteger(n)&&n>=0?n:oe.MAX_NESTING_DEPTH}});var ue=g(j=>{"use strict";var pe=j&&j.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(j,"__esModule",{value:!0});j.MAX_NESTING_DEPTH=
j.resolveMaxNestingDepth=j.stripComments=j.ensureObject=j.getProp=j.unesc=void 0;var Ht=De();Object.defineProperty(j,"unesc",{enumerable:!0,get:function(){return pe(
Ht).default}});var Xt=ft();Object.defineProperty(j,"getProp",{enumerable:!0,get:function(){return pe(Xt).default}});var Kt=lt();Object.defineProperty(j,"ensureO\
bject",{enumerable:!0,get:function(){return pe(Kt).default}});var zt=ht();Object.defineProperty(j,"stripComments",{enumerable:!0,get:function(){return pe(zt).default}});
var vt=pt();Object.defineProperty(j,"resolveMaxNestingDepth",{enumerable:!0,get:function(){return pe(vt).default}});Object.defineProperty(j,"MAX_NESTING_DEPTH",
{enumerable:!0,get:function(){return vt.MAX_NESTING_DEPTH}})});var B=g(Ne=>{"use strict";Object.defineProperty(Ne,"__esModule",{value:!0});var ge=ue(),je=function(n,t,e){if(e===void 0&&(e=0),e>ge.MAX_NESTING_DEPTH)throw new Error(
"Cannot clone selector: nesting depth exceeds the maximum of ".concat(ge.MAX_NESTING_DEPTH,"."));if(typeof n!="object"||n===null)return n;var r=new n.constructor;
for(var i in n)if(n.hasOwnProperty(i)){var s=n[i],a=typeof s;i==="parent"&&a==="object"?t&&(r[i]=t):s instanceof Array?r[i]=s.map(function(o){return je(o,r,e+1)}):
r[i]=je(s,r,e+1)}return r},$t=(function(){function n(t){t===void 0&&(t={}),Object.assign(this,t),this.spaces=this.spaces||{},this.spaces.before=this.spaces.before||
"",this.spaces.after=this.spaces.after||""}return n.prototype.remove=function(){return this.parent&&this.parent.removeChild(this),this.parent=void 0,this},n.prototype.
replaceWith=function(){if(this.parent){for(var t in arguments)this.parent.insertBefore(this,arguments[t]);this.remove()}return this},n.prototype.next=function(){
return this.parent.at(this.parent.index(this)+1)},n.prototype.prev=function(){return this.parent.at(this.parent.index(this)-1)},n.prototype.clone=function(t){t===
void 0&&(t={});var e=je(this);for(var r in t)e[r]=t[r];return e},n.prototype.appendToPropertyAndEscape=function(t,e,r){this.raws||(this.raws={});var i=this[t],s=this.
raws[t];this[t]=i+e,s||r!==e?this.raws[t]=(s||i)+r:delete this.raws[t]},n.prototype.setPropertyAndEscape=function(t,e,r){this.raws||(this.raws={}),this[t]=e,this.
raws[t]=r},n.prototype.setPropertyWithoutEscape=function(t,e){this[t]=e,this.raws&&delete this.raws[t]},n.prototype.isAtPosition=function(t,e){if(this.source&&this.
source.start&&this.source.end)return!(this.source.start.line>t||this.source.end.line<t||this.source.start.line===t&&this.source.start.column>e||this.source.end.
line===t&&this.source.end.column<e)},n.prototype.stringifyProperty=function(t){return this.raws&&this.raws[t]||this[t]},Object.defineProperty(n.prototype,"rawSp\
aceBefore",{get:function(){var t=this.raws&&this.raws.spaces&&this.raws.spaces.before;return t===void 0&&(t=this.spaces&&this.spaces.before),t||""},set:function(t){
(0,ge.ensureObject)(this,"raws","spaces"),this.raws.spaces.before=t},enumerable:!1,configurable:!0}),Object.defineProperty(n.prototype,"rawSpaceAfter",{get:function(){
var t=this.raws&&this.raws.spaces&&this.raws.spaces.after;return t===void 0&&(t=this.spaces.after),t||""},set:function(t){(0,ge.ensureObject)(this,"raws","space\
s"),this.raws.spaces.after=t},enumerable:!1,configurable:!0}),n.prototype.valueToString=function(){return String(this.stringifyProperty("value"))},n.prototype.toString=
function(){return[this.rawSpaceBefore,this.valueToString(),this.rawSpaceAfter].join("")},n.prototype._stringify=function(){return this.toString()},n})();Ne.default=
$t});var k=g(w=>{"use strict";Object.defineProperty(w,"__esModule",{value:!0});w.UNIVERSAL=w.ATTRIBUTE=w.CLASS=w.COMBINATOR=w.COMMENT=w.ID=w.NESTING=w.PSEUDO=w.ROOT=
w.SELECTOR=w.STRING=w.TAG=void 0;w.TAG="tag";w.STRING="string";w.SELECTOR="selector";w.ROOT="root";w.PSEUDO="pseudo";w.NESTING="nesting";w.ID="id";w.COMMENT="co\
mment";w.COMBINATOR="combinator";w.CLASS="class";w.ATTRIBUTE="attribute";w.UNIVERSAL="universal"});var Se=g(D=>{"use strict";var Jt=D&&D.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),Zt=D&&D.__createBinding||(Object.create?(function(n,t,e,r){r===void 0&&(r=e);var i=Object.getOwnPropertyDescriptor(t,e);
(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[e]}}),Object.defineProperty(n,r,i)}):(function(n,t,e,r){r===
void 0&&(r=e),n[r]=t[e]})),er=D&&D.__setModuleDefault||(Object.create?(function(n,t){Object.defineProperty(n,"default",{enumerable:!0,value:t})}):function(n,t){
n.default=t}),tr=D&&D.__importStar||(function(){var n=function(t){return n=Object.getOwnPropertyNames||function(e){var r=[];for(var i in e)Object.prototype.hasOwnProperty.
call(e,i)&&(r[r.length]=i);return r},n(t)};return function(t){if(t&&t.__esModule)return t;var e={};if(t!=null)for(var r=n(t),i=0;i<r.length;i++)r[i]!=="default"&&
Zt(e,t,r[i]);return er(e,t),e}})(),rr=D&&D.__values||function(n){var t=typeof Symbol=="function"&&Symbol.iterator,e=t&&n[t],r=0;if(e)return e.call(n);if(n&&typeof n.
length=="number")return{next:function(){return n&&r>=n.length&&(n=void 0),{value:n&&n[r++],done:!n}}};throw new TypeError(t?"Object is not iterable.":"Symbol.it\
erator is not defined.")},_t=D&&D.__read||function(n,t){var e=typeof Symbol=="function"&&n[Symbol.iterator];if(!e)return n;var r=e.call(n),i,s=[],a;try{for(;(t===
void 0||t-- >0)&&!(i=r.next()).done;)s.push(i.value)}catch(o){a={error:o}}finally{try{i&&!i.done&&(e=r.return)&&e.call(r)}finally{if(a)throw a.error}}return s},
dt=D&&D.__spreadArray||function(n,t,e){if(e||arguments.length===2)for(var r=0,i=t.length,s;r<i;r++)(s||!(r in t))&&(s||(s=Array.prototype.slice.call(t,0,r)),s[r]=
t[r]);return n.concat(s||Array.prototype.slice.call(t))},nr=D&&D.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(D,"__e\
sModule",{value:!0});var Le=ue(),ir=nr(B()),Y=tr(k()),sr=(function(n){Jt(t,n);function t(e){var r=n.call(this,e)||this;return r.nodes||(r.nodes=[]),r}return t.prototype.
append=function(e){return e.parent=this,this.nodes.push(e),this},t.prototype.prepend=function(e){e.parent=this,this.nodes.unshift(e);for(var r in this.indexes)this.
indexes[r]++;return this},t.prototype.at=function(e){return this.nodes[e]},t.prototype.index=function(e){return typeof e=="number"?e:this.nodes.indexOf(e)},Object.
defineProperty(t.prototype,"first",{get:function(){return this.at(0)},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"last",{get:function(){return this.
at(this.length-1)},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"length",{get:function(){return this.nodes.length},enumerable:!1,configurable:!0}),
t.prototype.removeChild=function(e){e=this.index(e),this.at(e).parent=void 0,this.nodes.splice(e,1);var r;for(var i in this.indexes)r=this.indexes[i],r>=e&&(this.
indexes[i]=r-1);return this},t.prototype.removeAll=function(){var e,r;try{for(var i=rr(this.nodes),s=i.next();!s.done;s=i.next()){var a=s.value;a.parent=void 0}}catch(o){
e={error:o}}finally{try{s&&!s.done&&(r=i.return)&&r.call(i)}finally{if(e)throw e.error}}return this.nodes=[],this},t.prototype.empty=function(){return this.removeAll()},
t.prototype.insertAfter=function(e,r){var i;r.parent=this;for(var s=this.index(e),a=[],o=2;o<arguments.length;o++)a.push(arguments[o]);(i=this.nodes).splice.apply(
i,dt([s+1,0,r],_t(a),!1)),r.parent=this;var c;for(var v in this.indexes)c=this.indexes[v],s<c&&(this.indexes[v]=c+arguments.length-1);return this},t.prototype.insertBefore=
function(e,r){var i;r.parent=this;for(var s=this.index(e),a=[],o=2;o<arguments.length;o++)a.push(arguments[o]);(i=this.nodes).splice.apply(i,dt([s,0,r],_t(a),!1)),
r.parent=this;var c;for(var v in this.indexes)c=this.indexes[v],c>=s&&(this.indexes[v]=c+arguments.length-1);return this},t.prototype._findChildAtPosition=function(e,r){
var i=void 0;return this.each(function(s){if(s.atPosition){var a=s.atPosition(e,r);if(a)return i=a,!1}else if(s.isAtPosition(e,r))return i=s,!1}),i},t.prototype.
atPosition=function(e,r){if(this.isAtPosition(e,r))return this._findChildAtPosition(e,r)||this},t.prototype._inferEndPosition=function(){this.last&&this.last.source&&
this.last.source.end&&(this.source=this.source||{},this.source.end=this.source.end||{},Object.assign(this.source.end,this.last.source.end))},t.prototype.each=function(e){
this.lastEach||(this.lastEach=0),this.indexes||(this.indexes={}),this.lastEach++;var r=this.lastEach;if(this.indexes[r]=0,!!this.length){for(var i,s;this.indexes[r]<
this.length&&(i=this.indexes[r],s=e(this.at(i),i),s!==!1);)this.indexes[r]+=1;if(delete this.indexes[r],s===!1)return!1}},t.prototype.walk=function(e,r){if(r===
void 0&&(r=0),r>Le.MAX_NESTING_DEPTH)throw new Error("Cannot walk selector: nesting depth exceeds the maximum of ".concat(Le.MAX_NESTING_DEPTH,"."));return this.
each(function(i,s){var a=e(i,s);if(a!==!1&&i.length&&(a=i.walk(e,r+1)),a===!1)return!1})},t.prototype.walkAttributes=function(e){var r=this;return this.walk(function(i){
if(i.type===Y.ATTRIBUTE)return e.call(r,i)})},t.prototype.walkClasses=function(e){var r=this;return this.walk(function(i){if(i.type===Y.CLASS)return e.call(r,i)})},
t.prototype.walkCombinators=function(e){var r=this;return this.walk(function(i){if(i.type===Y.COMBINATOR)return e.call(r,i)})},t.prototype.walkComments=function(e){
var r=this;return this.walk(function(i){if(i.type===Y.COMMENT)return e.call(r,i)})},t.prototype.walkIds=function(e){var r=this;return this.walk(function(i){if(i.
type===Y.ID)return e.call(r,i)})},t.prototype.walkNesting=function(e){var r=this;return this.walk(function(i){if(i.type===Y.NESTING)return e.call(r,i)})},t.prototype.
walkPseudos=function(e){var r=this;return this.walk(function(i){if(i.type===Y.PSEUDO)return e.call(r,i)})},t.prototype.walkTags=function(e){var r=this;return this.
walk(function(i){if(i.type===Y.TAG)return e.call(r,i)})},t.prototype.walkUniversals=function(e){var r=this;return this.walk(function(i){if(i.type===Y.UNIVERSAL)
return e.call(r,i)})},t.prototype.split=function(e){var r=this,i=[];return this.reduce(function(s,a,o){var c=e.call(r,a);return i.push(a),c?(s.push(i),i=[]):o===
r.length-1&&s.push(i),s},[])},t.prototype.map=function(e){return this.nodes.map(e)},t.prototype.reduce=function(e,r){return this.nodes.reduce(e,r)},t.prototype.
every=function(e){return this.nodes.every(e)},t.prototype.some=function(e){return this.nodes.some(e)},t.prototype.filter=function(e){return this.nodes.filter(e)},
t.prototype.sort=function(e){return this.nodes.sort(e)},t.prototype.toString=function(e){return e===void 0&&(e={}),this._stringify(e,0,(0,Le.resolveMaxNestingDepth)(
e.maxNestingDepth))},t.prototype._stringify=function(e,r,i){var s=this;return this.map(function(a){return s._stringifyChild(a,e,r,i)}).join("")},t.prototype._stringifyChild=
function(e,r,i,s){return typeof e._stringify=="function"?e._stringify(r,i,s):String(e)},t})(ir.default);D.default=sr});var qe=g(H=>{"use strict";var ar=H&&H.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),or=H&&H.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(H,"__esModule",{value:!0});
var ur=or(Se()),cr=k(),fr=(function(n){ar(t,n);function t(e){var r=n.call(this,e)||this;return r.type=cr.ROOT,r}return t.prototype._stringify=function(e,r,i){var s=this,
a=this.reduce(function(o,c){return o.push(s._stringifyChild(c,e,r,i)),o},[]).join(",");return this.trailingComma?a+",":a},t.prototype.error=function(e,r){return this.
_error?this._error(e,r):new Error(e)},Object.defineProperty(t.prototype,"errorGenerator",{set:function(e){this._error=e},enumerable:!1,configurable:!0}),t})(ur.
default);H.default=fr});var Me=g(X=>{"use strict";var lr=X&&X.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),hr=X&&X.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(X,"__esModule",{value:!0});
var pr=hr(Se()),vr=k(),_r=(function(n){lr(t,n);function t(e){var r=n.call(this,e)||this;return r.type=vr.SELECTOR,r}return t})(pr.default);X.default=_r});var Te=g((Xi,yt)=>{"use strict";var dr={},yr=dr.hasOwnProperty,gr=function(t,e){if(!t)return e;var r={};for(var i in e)r[i]=yr.call(t,i)?t[i]:e[i];return r},Sr=/[ -,\.\/:-@\[-\^`\{-~]/,
Tr=/[ -,\.\/:-@\[\]\^`\{-~]/,wr=/(^|\\+)?(\\[A-F0-9]{1,6})\x20(?![a-fA-F0-9\x20])/g,Ce=function n(t,e){e=gr(e,n.options),e.quotes!="single"&&e.quotes!="double"&&
(e.quotes="single");for(var r=e.quotes=="double"?'"':"'",i=e.isIdentifier,s=t.charAt(0),a="",o=0,c=t.length;o<c;){var v=t.charAt(o++),d=v.charCodeAt(),p=void 0;
if(d<32||d>126){if(d>=55296&&d<=56319&&o<c){var b=t.charCodeAt(o++);(b&64512)==56320?d=((d&1023)<<10)+(b&1023)+65536:o--}p="\\"+d.toString(16).toUpperCase()+" "}else
e.escapeEverything?Sr.test(v)?p="\\"+v:p="\\"+d.toString(16).toUpperCase()+" ":/[\t\n\f\r\x0B]/.test(v)?p="\\"+d.toString(16).toUpperCase()+" ":v=="\\"||!i&&(v==
'"'&&r==v||v=="'"&&r==v)||i&&Tr.test(v)?p="\\"+v:p=v;a+=p}return i&&(/^-[-\d]/.test(a)?a="\\-"+a.slice(1):/\d/.test(s)&&(a="\\3"+s+" "+a.slice(1))),a=a.replace(
wr,function(q,m,P){return m&&m.length%2?q:(m||"")+P}),!i&&e.wrap?r+a+r:a};Ce.options={escapeEverything:!1,isIdentifier:!1,quotes:"single",wrap:!1};Ce.version="3\
.0.0";yt.exports=Ce});var Fe=g(K=>{"use strict";var Or=K&&K.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),gt=K&&K.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(K,"__esModule",{value:!0});
var Er=gt(Te()),br=ue(),Pr=gt(B()),mr=k(),Dr=(function(n){Or(t,n);function t(e){var r=n.call(this,e)||this;return r.type=mr.CLASS,r._constructed=!0,r}return Object.
defineProperty(t.prototype,"value",{get:function(){return this._value},set:function(e){if(this._constructed){var r=(0,Er.default)(e,{isIdentifier:!0});r!==e?((0,br.
ensureObject)(this,"raws"),this.raws.value=r):this.raws&&delete this.raws.value}this._value=e},enumerable:!1,configurable:!0}),t.prototype.valueToString=function(){
return"."+n.prototype.valueToString.call(this)},t})(Pr.default);K.default=Dr});var xe=g(z=>{"use strict";var Ir=z&&z.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),kr=z&&z.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(z,"__esModule",{value:!0});
var Ar=kr(B()),jr=k(),Nr=(function(n){Ir(t,n);function t(e){var r=n.call(this,e)||this;return r.type=jr.COMMENT,r}return t})(Ar.default);z.default=Nr});var Re=g($=>{"use strict";var Lr=$&&$.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),qr=$&&$.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty($,"__esModule",{value:!0});
var Mr=qr(B()),Cr=k(),Fr=(function(n){Lr(t,n);function t(e){var r=n.call(this,e)||this;return r.type=Cr.ID,r}return t.prototype.valueToString=function(){return"\
#"+n.prototype.valueToString.call(this)},t})(Mr.default);$.default=Fr});var we=g(J=>{"use strict";var xr=J&&J.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),St=J&&J.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(J,"__esModule",{value:!0});
var Rr=St(Te()),Ur=ue(),Br=St(B()),Yr=(function(n){xr(t,n);function t(){return n!==null&&n.apply(this,arguments)||this}return Object.defineProperty(t.prototype,
"namespace",{get:function(){return this._namespace},set:function(e){if(e===!0||e==="*"||e==="&"){this._namespace=e,this.raws&&delete this.raws.namespace;return}
var r=(0,Rr.default)(e,{isIdentifier:!0});this._namespace=e,r!==e?((0,Ur.ensureObject)(this,"raws"),this.raws.namespace=r):this.raws&&delete this.raws.namespace},
enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"ns",{get:function(){return this._namespace},set:function(e){this.namespace=e},enumerable:!1,configurable:!0}),
Object.defineProperty(t.prototype,"namespaceString",{get:function(){if(this.namespace){var e=this.stringifyProperty("namespace");return e===!0?"":e}else return""},
enumerable:!1,configurable:!0}),t.prototype.qualifiedName=function(e){return this.namespace?"".concat(this.namespaceString,"|").concat(e):e},t.prototype.valueToString=
function(){return this.qualifiedName(n.prototype.valueToString.call(this))},t})(Br.default);J.default=Yr});var Ue=g(Z=>{"use strict";var Qr=Z&&Z.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),Gr=Z&&Z.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(Z,"__esModule",{value:!0});
var Wr=Gr(we()),Vr=k(),Hr=(function(n){Qr(t,n);function t(e){var r=n.call(this,e)||this;return r.type=Vr.TAG,r}return t})(Wr.default);Z.default=Hr});var Be=g(ee=>{"use strict";var Xr=ee&&ee.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){
r.__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+Tt(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(e):(r.
prototype=e.prototype,new r)}})(),Kr=ee&&ee.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(ee,"__esModule",{value:!0});
var zr=Kr(B()),$r=k(),Tt=(function(n){Xr(t,n);function t(e){var r=n.call(this,e)||this;return r.type=$r.STRING,r}return t})(zr.default);ee.default=Tt});var Ye=g(te=>{"use strict";var Jr=te&&te.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){
r.__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),Zr=te&&te.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(te,"__esModule",{value:!0});
var en=Zr(Se()),tn=k(),rn=(function(n){Jr(t,n);function t(e){var r=n.call(this,e)||this;return r.type=tn.PSEUDO,r}return t.prototype._stringify=function(e,r,i){
var s=this;if(r>=i)throw new Error("Cannot serialize selector: nesting depth exceeds the maximum of ".concat(i,"."));var a=this.length?"("+this.map(function(o){
return s._stringifyChild(o,e,r+1,i)}).join(",")+")":"";return[this.rawSpaceBefore,this.stringifyProperty("value"),a,this.rawSpaceAfter].join("")},t})(en.default);
te.default=rn});var Ot=g((rs,wt)=>{wt.exports=require("util").deprecate});var He=g(W=>{"use strict";var nn=W&&W.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),We=W&&W.__importDefault||function(n){return n&&n.__esModule?n:{default:n}},Qe;Object.defineProperty(W,"__esModule",{value:!0});
W.unescapeValue=Ve;var ve=We(Te()),sn=We(De()),an=We(we()),on=k(),_e=Ot(),un=/^('|")([^]*)\1$/,cn=_e(function(){},"Assigning an attribute a value containing cha\
racters that might need to be escaped is deprecated. Call attribute.setValue() instead."),fn=_e(function(){},"Assigning attr.quoted is deprecated and has no eff\
ect. Assign to attr.quoteMark instead."),ln=_e(function(){},"Constructing an Attribute selector with a value without specifying quoteMark is deprecated. Note: T\
he value should be unescaped now.");function Ve(n){var t=!1,e=null,r=n,i=r.match(un);return i&&(e=i[1],r=i[2]),r=(0,sn.default)(r),r!==n&&(t=!0),{deprecatedUsage:t,
unescaped:r,quoteMark:e}}function hn(n){if(n.quoteMark!==void 0||n.value===void 0)return n;ln();var t=Ve(n.value),e=t.quoteMark,r=t.unescaped;return n.raws||(n.
raws={}),n.raws.value===void 0&&(n.raws.value=n.value),n.value=r,n.quoteMark=e,n}var pn=(function(n){nn(t,n);function t(e){e===void 0&&(e={});var r=n.call(this,
hn(e))||this;return r.type=on.ATTRIBUTE,r.raws=r.raws||{},Object.defineProperty(r.raws,"unquoted",{get:_e(function(){return r.value},"attr.raws.unquoted is depr\
ecated. Call attr.value instead."),set:_e(function(){return r.value},"Setting attr.raws.unquoted is deprecated and has no effect. attr.value is unescaped by def\
ault now.")}),r._constructed=!0,r}return t.prototype.getQuotedValue=function(e){e===void 0&&(e={});var r=this._determineQuoteMark(e),i=Ge[r],s=(0,ve.default)(this.
_value,i);return s},t.prototype._determineQuoteMark=function(e){return e.smart?this.smartQuoteMark(e):this.preferredQuoteMark(e)},t.prototype.setValue=function(e,r){
r===void 0&&(r={}),this._value=e,this._quoteMark=this._determineQuoteMark(r),this._syncRawValue()},t.prototype.smartQuoteMark=function(e){var r=this.value,i=r.replace(
/[^']/g,"").length,s=r.replace(/[^"]/g,"").length;if(i+s===0){var a=(0,ve.default)(r,{isIdentifier:!0});if(a===r)return t.NO_QUOTE;var o=this.preferredQuoteMark(
e);if(o===t.NO_QUOTE){var c=this.quoteMark||e.quoteMark||t.DOUBLE_QUOTE,v=Ge[c],d=(0,ve.default)(r,v);if(d.length<a.length)return c}return o}else return s===i?this.
preferredQuoteMark(e):s<i?t.DOUBLE_QUOTE:t.SINGLE_QUOTE},t.prototype.preferredQuoteMark=function(e){var r=e.preferCurrentQuoteMark?this.quoteMark:e.quoteMark;return r===
void 0&&(r=e.preferCurrentQuoteMark?e.quoteMark:this.quoteMark),r===void 0&&(r=t.DOUBLE_QUOTE),r},Object.defineProperty(t.prototype,"quoted",{get:function(){var e=this.
quoteMark;return e==="'"||e==='"'},set:function(e){fn()},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"quoteMark",{get:function(){return this.
_quoteMark},set:function(e){if(!this._constructed){this._quoteMark=e;return}this._quoteMark!==e&&(this._quoteMark=e,this._syncRawValue())},enumerable:!1,configurable:!0}),
t.prototype._syncRawValue=function(){var e=(0,ve.default)(this._value,Ge[this.quoteMark]);e===this._value?this.raws&&delete this.raws.value:this.raws.value=e},Object.
defineProperty(t.prototype,"qualifiedAttribute",{get:function(){return this.qualifiedName(this.raws.attribute||this.attribute)},enumerable:!1,configurable:!0}),
Object.defineProperty(t.prototype,"insensitiveFlag",{get:function(){return this.insensitive?"i":""},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,
"value",{get:function(){return this._value},set:function(e){if(this._constructed){var r=Ve(e),i=r.deprecatedUsage,s=r.unescaped,a=r.quoteMark;if(i&&cn(),s===this.
_value&&a===this._quoteMark)return;this._value=s,this._quoteMark=a,this._syncRawValue()}else this._value=e},enumerable:!1,configurable:!0}),Object.defineProperty(
t.prototype,"insensitive",{get:function(){return this._insensitive},set:function(e){e||(this._insensitive=!1,this.raws&&(this.raws.insensitiveFlag==="I"||this.raws.
insensitiveFlag==="i")&&(this.raws.insensitiveFlag=void 0)),this._insensitive=e},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"attribute",{
get:function(){return this._attribute},set:function(e){this._handleEscapes("attribute",e),this._attribute=e},enumerable:!1,configurable:!0}),t.prototype._handleEscapes=
function(e,r){if(this._constructed){var i=(0,ve.default)(r,{isIdentifier:!0});i!==r?this.raws[e]=i:delete this.raws[e]}},t.prototype._spacesFor=function(e){var r={
before:"",after:""},i=this.spaces[e]||{},s=this.raws.spaces&&this.raws.spaces[e]||{};return Object.assign(r,i,s)},t.prototype._stringFor=function(e,r,i){r===void 0&&
(r=e),i===void 0&&(i=Et);var s=this._spacesFor(r);return i(this.stringifyProperty(e),s)},t.prototype.offsetOf=function(e){var r=1,i=this._spacesFor("attribute");
if(r+=i.before.length,e==="namespace"||e==="ns")return this.namespace?r:-1;if(e==="attributeNS"||(r+=this.namespaceString.length,this.namespace&&(r+=1),e==="att\
ribute"))return r;r+=this.stringifyProperty("attribute").length,r+=i.after.length;var s=this._spacesFor("operator");r+=s.before.length;var a=this.stringifyProperty(
"operator");if(e==="operator")return a?r:-1;r+=a.length,r+=s.after.length;var o=this._spacesFor("value");r+=o.before.length;var c=this.stringifyProperty("value");
if(e==="value")return c?r:-1;r+=c.length,r+=o.after.length;var v=this._spacesFor("insensitive");return r+=v.before.length,e==="insensitive"&&this.insensitive?r:
-1},t.prototype.toString=function(){var e=this,r=[this.rawSpaceBefore,"["];return r.push(this._stringFor("qualifiedAttribute","attribute")),this.operator&&(this.
value||this.value==="")&&(r.push(this._stringFor("operator")),r.push(this._stringFor("value")),r.push(this._stringFor("insensitiveFlag","insensitive",function(i,s){
return i.length>0&&!e.quoted&&s.before.length===0&&!(e.spaces.value&&e.spaces.value.after)&&(s.before=" "),Et(i,s)}))),r.push("]"),r.push(this.rawSpaceAfter),r.
join("")},t.NO_QUOTE=null,t.SINGLE_QUOTE="'",t.DOUBLE_QUOTE='"',t})(an.default);W.default=pn;var Ge=(Qe={"'":{quotes:"single",wrap:!0},'"':{quotes:"double",wrap:!0}},
Qe[null]={isIdentifier:!0},Qe);function Et(n,t){return"".concat(t.before).concat(n).concat(t.after)}});var Xe=g(re=>{"use strict";var vn=re&&re.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){
r.__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),_n=re&&re.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(re,"__esModule",{value:!0});
var dn=_n(we()),yn=k(),gn=(function(n){vn(t,n);function t(e){var r=n.call(this,e)||this;return r.type=yn.UNIVERSAL,r.value="*",r}return t})(dn.default);re.default=
gn});var Ke=g(ne=>{"use strict";var Sn=ne&&ne.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){
r.__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),Tn=ne&&ne.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(ne,"__esModule",{value:!0});
var wn=Tn(B()),On=k(),En=(function(n){Sn(t,n);function t(e){var r=n.call(this,e)||this;return r.type=On.COMBINATOR,r}return t})(wn.default);ne.default=En});var ze=g(ie=>{"use strict";var bn=ie&&ie.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){
r.__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),Pn=ie&&ie.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(ie,"__esModule",{value:!0});
var mn=Pn(B()),Dn=k(),In=(function(n){bn(t,n);function t(e){var r=n.call(this,e)||this;return r.type=Dn.NESTING,r.value="&",r}return t})(mn.default);ie.default=
In});var bt=g($e=>{"use strict";Object.defineProperty($e,"__esModule",{value:!0});$e.default=kn;function kn(n){return n.sort(function(t,e){return t-e})}});var Je=g(h=>{"use strict";Object.defineProperty(h,"__esModule",{value:!0});h.combinator=h.word=h.comment=h.str=h.tab=h.newline=h.feed=h.cr=h.backslash=h.bang=h.
slash=h.doubleQuote=h.singleQuote=h.space=h.greaterThan=h.pipe=h.equals=h.plus=h.caret=h.tilde=h.dollar=h.closeSquare=h.openSquare=h.closeParenthesis=h.openParenthesis=
h.semicolon=h.colon=h.comma=h.at=h.asterisk=h.ampersand=void 0;h.ampersand=38;h.asterisk=42;h.at=64;h.comma=44;h.colon=58;h.semicolon=59;h.openParenthesis=40;h.
closeParenthesis=41;h.openSquare=91;h.closeSquare=93;h.dollar=36;h.tilde=126;h.caret=94;h.plus=43;h.equals=61;h.pipe=124;h.greaterThan=62;h.space=32;h.singleQuote=
39;h.doubleQuote=34;h.slash=47;h.bang=33;h.backslash=92;h.cr=13;h.feed=12;h.newline=10;h.tab=9;h.str=h.singleQuote;h.comment=-1;h.word=-2;h.combinator=-3});var mt=g(U=>{"use strict";var An=U&&U.__createBinding||(Object.create?(function(n,t,e,r){r===void 0&&(r=e);var i=Object.getOwnPropertyDescriptor(t,e);(!i||("get"in
i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[e]}}),Object.defineProperty(n,r,i)}):(function(n,t,e,r){r===void 0&&(r=e),
n[r]=t[e]})),jn=U&&U.__setModuleDefault||(Object.create?(function(n,t){Object.defineProperty(n,"default",{enumerable:!0,value:t})}):function(n,t){n.default=t}),
Nn=U&&U.__importStar||(function(){var n=function(t){return n=Object.getOwnPropertyNames||function(e){var r=[];for(var i in e)Object.prototype.hasOwnProperty.call(
e,i)&&(r[r.length]=i);return r},n(t)};return function(t){if(t&&t.__esModule)return t;var e={};if(t!=null)for(var r=n(t),i=0;i<r.length;i++)r[i]!=="default"&&An(
e,t,r[i]);return jn(e,t),e}})(),ce,T;Object.defineProperty(U,"__esModule",{value:!0});U.FIELDS=void 0;U.default=Fn;var f=Nn(Je()),Ln=(ce={},ce[f.tab]=!0,ce[f.newline]=
!0,ce[f.cr]=!0,ce[f.feed]=!0,ce),qn=(T={},T[f.space]=!0,T[f.tab]=!0,T[f.newline]=!0,T[f.cr]=!0,T[f.feed]=!0,T[f.ampersand]=!0,T[f.asterisk]=!0,T[f.bang]=!0,T[f.
comma]=!0,T[f.colon]=!0,T[f.semicolon]=!0,T[f.openParenthesis]=!0,T[f.closeParenthesis]=!0,T[f.openSquare]=!0,T[f.closeSquare]=!0,T[f.singleQuote]=!0,T[f.doubleQuote]=
!0,T[f.plus]=!0,T[f.pipe]=!0,T[f.tilde]=!0,T[f.greaterThan]=!0,T[f.equals]=!0,T[f.dollar]=!0,T[f.caret]=!0,T[f.slash]=!0,T),Ze={},Pt="0123456789abcdefABCDEF";for(Oe=
0;Oe<Pt.length;Oe++)Ze[Pt.charCodeAt(Oe)]=!0;var Oe;function Mn(n,t){var e=t,r;do{if(r=n.charCodeAt(e),qn[r])return e-1;r===f.backslash?e=Cn(n,e)+1:e++}while(e<
n.length);return e-1}function Cn(n,t){var e=t,r=n.charCodeAt(e+1);if(!Ln[r])if(Ze[r]){var i=0;do e++,i++,r=n.charCodeAt(e+1);while(Ze[r]&&i<6);i<6&&r===f.space&&
e++}else e++;return e}U.FIELDS={TYPE:0,START_LINE:1,START_COL:2,END_LINE:3,END_COL:4,START_POS:5,END_POS:6};function Fn(n){var t=[],e=n.css.valueOf(),r=e.length,
i=-1,s=1,a=0,o=0,c,v,d,p,b,q,m,P,_,M,N,R,I;function G(V,he){if(n.safe)e+=he,_=e.length-1;else throw n.error("Unclosed "+V,s,a-i,a)}for(;a<r;){switch(c=e.charCodeAt(
a),c===f.newline&&(i=a,s+=1),c){case f.space:case f.tab:case f.newline:case f.cr:case f.feed:_=a;do _+=1,c=e.charCodeAt(_),c===f.newline&&(i=_,s+=1);while(c===f.
space||c===f.newline||c===f.tab||c===f.cr||c===f.feed);I=f.space,p=s,d=_-i-1,o=_;break;case f.plus:case f.greaterThan:case f.tilde:case f.pipe:_=a;do _+=1,c=e.charCodeAt(
_);while(c===f.plus||c===f.greaterThan||c===f.tilde||c===f.pipe);I=f.combinator,p=s,d=a-i,o=_;break;case f.asterisk:case f.ampersand:case f.bang:case f.comma:case f.
equals:case f.dollar:case f.caret:case f.openSquare:case f.closeSquare:case f.colon:case f.semicolon:case f.openParenthesis:case f.closeParenthesis:_=a,I=c,p=s,
d=a-i,o=_+1;break;case f.singleQuote:case f.doubleQuote:R=c===f.singleQuote?"'":'"',_=a;do for(b=!1,_=e.indexOf(R,_+1),_===-1&&G("quote",R),q=_;e.charCodeAt(q-1)===
f.backslash;)q-=1,b=!b;while(b);I=f.str,p=s,d=a-i,o=_+1;break;default:c===f.slash&&e.charCodeAt(a+1)===f.asterisk?(_=e.indexOf("*/",a+2)+1,_===0&&G("comment","*\
/"),v=e.slice(a,_+1),P=v.split(`
`),m=P.length-1,m>0?(M=s+m,N=_-P[m].length):(M=s,N=i),I=f.comment,s=M,p=M,d=_-N):c===f.slash?(_=a,I=c,p=s,d=a-i,o=_+1):(_=Mn(e,a),I=f.word,p=s,d=_-i),o=_+1;break}
t.push([I,s,a-i,p,d,a,o]),N&&(i=N,N=null),a=o}return t}});var Lt=g(A=>{"use strict";var Ee=A&&A.__assign||function(){return Ee=Object.assign||function(n){for(var t,e=1,r=arguments.length;e<r;e++){t=arguments[e];for(var i in t)
Object.prototype.hasOwnProperty.call(t,i)&&(n[i]=t[i])}return n},Ee.apply(this,arguments)},xn=A&&A.__createBinding||(Object.create?(function(n,t,e,r){r===void 0&&
(r=e);var i=Object.getOwnPropertyDescriptor(t,e);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[e]}}),Object.
defineProperty(n,r,i)}):(function(n,t,e,r){r===void 0&&(r=e),n[r]=t[e]})),Rn=A&&A.__setModuleDefault||(Object.create?(function(n,t){Object.defineProperty(n,"def\
ault",{enumerable:!0,value:t})}):function(n,t){n.default=t}),be=A&&A.__importStar||(function(){var n=function(t){return n=Object.getOwnPropertyNames||function(e){
var r=[];for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(r[r.length]=i);return r},n(t)};return function(t){if(t&&t.__esModule)return t;var e={};if(t!=
null)for(var r=n(t),i=0;i<r.length;i++)r[i]!=="default"&&xn(e,t,r[i]);return Rn(e,t),e}})(),Dt=A&&A.__read||function(n,t){var e=typeof Symbol=="function"&&n[Symbol.
iterator];if(!e)return n;var r=e.call(n),i,s=[],a;try{for(;(t===void 0||t-- >0)&&!(i=r.next()).done;)s.push(i.value)}catch(o){a={error:o}}finally{try{i&&!i.done&&
(e=r.return)&&e.call(r)}finally{if(a)throw a.error}}return s},It=A&&A.__spreadArray||function(n,t,e){if(e||arguments.length===2)for(var r=0,i=t.length,s;r<i;r++)
(s||!(r in t))&&(s||(s=Array.prototype.slice.call(t,0,r)),s[r]=t[r]);return n.concat(s||Array.prototype.slice.call(t))},C=A&&A.__importDefault||function(n){return n&&
n.__esModule?n:{default:n}},se,et;Object.defineProperty(A,"__esModule",{value:!0});var Un=C(qe()),tt=C(Me()),Bn=C(Fe()),kt=C(xe()),Yn=C(Re()),Qn=C(Ue()),rt=C(Be()),
Gn=C(Ye()),At=be(He()),Wn=C(Xe()),nt=C(Ke()),Vn=C(ze()),Hn=C(bt()),u=be(mt()),l=be(Je()),Xn=be(k()),O=ue(),at=(se={},se[l.space]=!0,se[l.cr]=!0,se[l.feed]=!0,se[l.
newline]=!0,se[l.tab]=!0,se),Kn=Ee(Ee({},at),(et={},et[l.comment]=!0,et));function jt(n){return{line:n[u.FIELDS.START_LINE],column:n[u.FIELDS.START_COL]}}function Nt(n){
return{line:n[u.FIELDS.END_LINE],column:n[u.FIELDS.END_COL]}}function ae(n,t,e,r){return{start:{line:n,column:t},end:{line:e,column:r}}}function fe(n){return ae(
n[u.FIELDS.START_LINE],n[u.FIELDS.START_COL],n[u.FIELDS.END_LINE],n[u.FIELDS.END_COL])}function it(n,t){if(n)return ae(n[u.FIELDS.START_LINE],n[u.FIELDS.START_COL],
t[u.FIELDS.END_LINE],t[u.FIELDS.END_COL])}function le(n,t){var e=n[t];if(typeof e=="string")return e.indexOf("\\")!==-1&&((0,O.ensureObject)(n,"raws"),n[t]=(0,O.
unesc)(e),n.raws[t]===void 0&&(n.raws[t]=e)),n}function st(n,t){for(var e=-1,r=[];(e=n.indexOf(t,e+1))!==-1;)r.push(e);return r}function zn(){return Array.from(
new Set(Array.prototype.concat.apply([],arguments)))}var $n=(function(){function n(t,e){e===void 0&&(e={}),this.rule=t,this.options=Object.assign({lossy:!1,safe:!1},
e),this.position=0,this.nestingDepth=0,this.maxNestingDepth=(0,O.resolveMaxNestingDepth)(this.options.maxNestingDepth),this.css=typeof this.rule=="string"?this.
rule:this.rule.selector,this.tokens=(0,u.default)({css:this.css,error:this._errorGenerator(),safe:this.options.safe});var r=it(this.tokens[0],this.tokens[this.tokens.
length-1]);this.root=new Un.default({source:r}),this.root.errorGenerator=this._errorGenerator();var i=new tt.default({source:{start:{line:1,column:1}},sourceIndex:0});
this.root.append(i),this.current=i,this.loop()}return n.prototype._errorGenerator=function(){var t=this;return function(e,r){return typeof t.rule=="string"?new Error(
e):t.rule.error(e,r)}},n.prototype.attribute=function(){var t=[],e=this.currToken;for(this.position++;this.position<this.tokens.length&&this.currToken[u.FIELDS.
TYPE]!==l.closeSquare;)t.push(this.currToken),this.position++;if(!this.currToken)return this.expected("closing square bracket",e[u.FIELDS.START_POS]);if(this.currToken[u.
FIELDS.TYPE]!==l.closeSquare)return this.expected("closing square bracket",this.currToken[u.FIELDS.START_POS]);var r=t.length,i={source:ae(e[1],e[2],this.currToken[3],
this.currToken[4]),sourceIndex:e[u.FIELDS.START_POS]};if(r===1&&!~[l.word].indexOf(t[0][u.FIELDS.TYPE]))return this.expected("attribute",t[0][u.FIELDS.START_POS]);
for(var s=0,a="",o="",c=null,v=!1;s<r;){var d=t[s],p=this.content(d),b=t[s+1];switch(d[u.FIELDS.TYPE]){case l.space:if(v=!0,this.options.lossy)break;if(c){(0,O.
ensureObject)(i,"spaces",c);var q=i.spaces[c].after||"";i.spaces[c].after=q+p;var m=(0,O.getProp)(i,"raws","spaces",c,"after")||null;m&&(i.raws.spaces[c].after=
m+p)}else a=a+p,o=o+p;break;case l.asterisk:if(b[u.FIELDS.TYPE]===l.equals)i.operator=p,c="operator";else if((!i.namespace||c==="namespace"&&!v)&&b){a&&((0,O.ensureObject)(
i,"spaces","attribute"),i.spaces.attribute.before=a,a=""),o&&((0,O.ensureObject)(i,"raws","spaces","attribute"),i.raws.spaces.attribute.before=o,o=""),i.namespace=
(i.namespace||"")+p;var P=(0,O.getProp)(i,"raws","namespace")||null;P&&(i.raws.namespace+=p),c="namespace"}v=!1;break;case l.dollar:if(c==="value"){var _=(0,O.getProp)(
i,"raws","value");i.value+="$",_&&(i.raws.value=_+"$");break}case l.caret:b[u.FIELDS.TYPE]===l.equals&&(i.operator=p,c="operator"),v=!1;break;case l.combinator:
if(p==="~"&&b[u.FIELDS.TYPE]===l.equals&&(i.operator=p,c="operator"),p!=="|"){v=!1;break}b[u.FIELDS.TYPE]===l.equals?(i.operator=p,c="operator"):!i.namespace&&!i.
attribute&&(i.namespace=!0),v=!1;break;case l.word:if(b&&this.content(b)==="|"&&t[s+2]&&t[s+2][u.FIELDS.TYPE]!==l.equals&&!i.operator&&!i.namespace)i.namespace=
p,c="namespace";else if(!i.attribute||c==="attribute"&&!v){a&&((0,O.ensureObject)(i,"spaces","attribute"),i.spaces.attribute.before=a,a=""),o&&((0,O.ensureObject)(
i,"raws","spaces","attribute"),i.raws.spaces.attribute.before=o,o=""),i.attribute=(i.attribute||"")+p;var P=(0,O.getProp)(i,"raws","attribute")||null;P&&(i.raws.
attribute+=p),c="attribute"}else if(!i.value&&i.value!==""||c==="value"&&!(v||i.quoteMark)){var M=(0,O.unesc)(p),_=(0,O.getProp)(i,"raws","value")||"",N=i.value||
"";i.value=N+M,i.quoteMark=null,(M!==p||_)&&((0,O.ensureObject)(i,"raws"),i.raws.value=(_||N)+p),c="value"}else{var R=p==="i"||p==="I";(i.value||i.value==="")&&
(i.quoteMark||v)?(i.insensitive=R,(!R||p==="I")&&((0,O.ensureObject)(i,"raws"),i.raws.insensitiveFlag=p),c="insensitive",a&&((0,O.ensureObject)(i,"spaces","inse\
nsitive"),i.spaces.insensitive.before=a,a=""),o&&((0,O.ensureObject)(i,"raws","spaces","insensitive"),i.raws.spaces.insensitive.before=o,o="")):(i.value||i.value===
"")&&(c="value",i.value+=p,i.raws.value&&(i.raws.value+=p))}v=!1;break;case l.str:if(!i.attribute||!i.operator)return this.error("Expected an attribute followed\
 by an operator preceding the string.",{index:d[u.FIELDS.START_POS]});var I=(0,At.unescapeValue)(p),G=I.unescaped,V=I.quoteMark;i.value=G,i.quoteMark=V,c="value",
(0,O.ensureObject)(i,"raws"),i.raws.value=p,v=!1;break;case l.equals:if(!i.attribute)return this.expected("attribute",d[u.FIELDS.START_POS],p);if(i.value)return this.
error('Unexpected "=" found; an operator was already defined.',{index:d[u.FIELDS.START_POS]});i.operator=i.operator?i.operator+p:p,c="operator",v=!1;break;case l.
comment:if(c)if(v||b&&b[u.FIELDS.TYPE]===l.space||c==="insensitive"){var he=(0,O.getProp)(i,"spaces",c,"after")||"",Pe=(0,O.getProp)(i,"raws","spaces",c,"after")||
he;(0,O.ensureObject)(i,"raws","spaces",c),i.raws.spaces[c].after=Pe+p}else{var ye=i[c]||"",Rt=(0,O.getProp)(i,"raws",c)||ye;(0,O.ensureObject)(i,"raws"),i.raws[c]=
Rt+p}else o=o+p;break;default:return this.error('Unexpected "'.concat(p,'" found.'),{index:d[u.FIELDS.START_POS]})}s++}le(i,"attribute"),le(i,"namespace"),this.
newNode(new At.default(i)),this.position++},n.prototype.parseWhitespaceEquivalentTokens=function(t){t<0&&(t=this.tokens.length);var e=this.position,r=[],i="",s=void 0;
do if(at[this.currToken[u.FIELDS.TYPE]])this.options.lossy||(i+=this.content());else if(this.currToken[u.FIELDS.TYPE]===l.comment){var a={};i&&(a.before=i,i=""),
s=new kt.default({value:this.content(),source:fe(this.currToken),sourceIndex:this.currToken[u.FIELDS.START_POS],spaces:a}),r.push(s)}while(++this.position<t);if(i){
if(s)s.spaces.after=i;else if(!this.options.lossy){var o=this.tokens[e],c=this.tokens[this.position-1];r.push(new rt.default({value:"",source:ae(o[u.FIELDS.START_LINE],
o[u.FIELDS.START_COL],c[u.FIELDS.END_LINE],c[u.FIELDS.END_COL]),sourceIndex:o[u.FIELDS.START_POS],spaces:{before:i,after:""}}))}}return r},n.prototype.convertWhitespaceNodesToSpace=
function(t,e){var r=this;e===void 0&&(e=!1);var i="",s="";t.forEach(function(o){var c=r.lossySpace(o.spaces.before,e),v=r.lossySpace(o.rawSpaceBefore,e);i+=c+r.
lossySpace(o.spaces.after,e&&c.length===0),s+=c+o.value+r.lossySpace(o.rawSpaceAfter,e&&v.length===0)}),s===i&&(s=void 0);var a={space:i,rawSpace:s};return a},n.
prototype.isNamedCombinator=function(t){return t===void 0&&(t=this.position),this.tokens[t+0]&&this.tokens[t+0][u.FIELDS.TYPE]===l.slash&&this.tokens[t+1]&&this.
tokens[t+1][u.FIELDS.TYPE]===l.word&&this.tokens[t+2]&&this.tokens[t+2][u.FIELDS.TYPE]===l.slash},n.prototype.namedCombinator=function(){if(this.isNamedCombinator()){
var t=this.content(this.tokens[this.position+1]),e=(0,O.unesc)(t).toLowerCase(),r={};e!==t&&(r.value="/".concat(t,"/"));var i=new nt.default({value:"/".concat(e,
"/"),source:ae(this.currToken[u.FIELDS.START_LINE],this.currToken[u.FIELDS.START_COL],this.tokens[this.position+2][u.FIELDS.END_LINE],this.tokens[this.position+
2][u.FIELDS.END_COL]),sourceIndex:this.currToken[u.FIELDS.START_POS],raws:r});return this.position=this.position+3,i}else this.unexpected()},n.prototype.combinator=
function(){var t=this;if(this.content()==="|")return this.namespace();var e=this.locateNextMeaningfulToken(this.position);if(e<0||this.tokens[e][u.FIELDS.TYPE]===
l.comma||this.tokens[e][u.FIELDS.TYPE]===l.closeParenthesis){var r=this.parseWhitespaceEquivalentTokens(e);if(r.length>0){var i=this.current.last;if(i){var s=this.
convertWhitespaceNodesToSpace(r),a=s.space,o=s.rawSpace;o!==void 0&&(i.rawSpaceAfter+=o),i.spaces.after+=a}else r.forEach(function(P){return t.newNode(P)})}return}
var c=this.currToken,v=void 0;e>this.position&&(v=this.parseWhitespaceEquivalentTokens(e));var d;if(this.isNamedCombinator()?d=this.namedCombinator():this.currToken[u.
FIELDS.TYPE]===l.combinator?(d=new nt.default({value:this.content(),source:fe(this.currToken),sourceIndex:this.currToken[u.FIELDS.START_POS]}),this.position++):
at[this.currToken[u.FIELDS.TYPE]]||v||this.unexpected(),d){if(v){var p=this.convertWhitespaceNodesToSpace(v),a=p.space,o=p.rawSpace;d.spaces.before=a,d.rawSpaceBefore=
o}}else{var b=this.convertWhitespaceNodesToSpace(v,!0),a=b.space,o=b.rawSpace;o||(o=a);var q={},m={spaces:{}};a.endsWith(" ")&&o.endsWith(" ")?(q.before=a.slice(
0,a.length-1),m.spaces.before=o.slice(0,o.length-1)):a[0]===" "&&o[0]===" "?(q.after=a.slice(1),m.spaces.after=o.slice(1)):m.value=o,d=new nt.default({value:" ",
source:it(c,this.tokens[this.position-1]),sourceIndex:c[u.FIELDS.START_POS],spaces:q,raws:m})}return this.currToken&&this.currToken[u.FIELDS.TYPE]===l.space&&(d.
spaces.after=this.optionalSpace(this.content()),this.position++),this.newNode(d)},n.prototype.comma=function(){if(this.position===this.tokens.length-1){this.root.
trailingComma=!0,this.position++;return}this.current._inferEndPosition();var t=new tt.default({source:{start:jt(this.tokens[this.position+1])},sourceIndex:this.
tokens[this.position+1][u.FIELDS.START_POS]});this.current.parent.append(t),this.current=t,this.position++},n.prototype.comment=function(){var t=this.currToken;
this.newNode(new kt.default({value:this.content(),source:fe(t),sourceIndex:t[u.FIELDS.START_POS]})),this.position++},n.prototype.error=function(t,e){throw this.
root.error(t,e)},n.prototype.missingBackslash=function(){return this.error("Expected a backslash preceding the semicolon.",{index:this.currToken[u.FIELDS.START_POS]})},
n.prototype.missingParenthesis=function(){return this.expected("opening parenthesis",this.currToken[u.FIELDS.START_POS])},n.prototype.missingSquareBracket=function(){
return this.expected("opening square bracket",this.currToken[u.FIELDS.START_POS])},n.prototype.unexpected=function(){return this.error("Unexpected '".concat(this.
content(),"'. Escaping special characters with \\ may help."),this.currToken[u.FIELDS.START_POS])},n.prototype.unexpectedPipe=function(){return this.error("Unex\
pected '|'.",this.currToken[u.FIELDS.START_POS])},n.prototype.namespace=function(){var t=this.prevToken,e=t&&(t[u.FIELDS.TYPE]===l.word||t[u.FIELDS.TYPE]===l.asterisk||
t[u.FIELDS.TYPE]===l.ampersand)?this.content(t):!0;if(!this.nextToken)return this.unexpectedPipe();if(this.nextToken[u.FIELDS.TYPE]===l.word)return this.position++,
this.word(e);if(this.nextToken[u.FIELDS.TYPE]===l.asterisk)return this.position++,this.universal(e);this.unexpectedPipe()},n.prototype.nesting=function(){if(this.
nextToken){var t=this.content(this.nextToken);if(t==="|"){this.position++;return}}var e=this.currToken;this.newNode(new Vn.default({value:this.content(),source:fe(
e),sourceIndex:e[u.FIELDS.START_POS]})),this.position++},n.prototype.parentheses=function(){var t=this.current.last,e=1,r=this.currToken;if(this.position++,t&&t.
type===Xn.PSEUDO){var i=new tt.default({source:{start:jt(this.tokens[this.position])},sourceIndex:this.tokens[this.position][u.FIELDS.START_POS]}),s=this.current;
t.append(i),this.current=i,this.nestingDepth++;try{for(this.nestingDepth>this.maxNestingDepth&&this.error("Cannot parse selector: nesting depth exceeds the maxi\
mum of ".concat(this.maxNestingDepth,"."),{index:this.currToken[u.FIELDS.START_POS]});this.position<this.tokens.length&&e;)this.currToken[u.FIELDS.TYPE]===l.openParenthesis&&
e++,this.currToken[u.FIELDS.TYPE]===l.closeParenthesis&&e--,e?this.parse():(this.current.source.end=Nt(this.currToken),this.current.parent.source.end=Nt(this.currToken),
this.position++)}finally{this.nestingDepth--}this.current=s}else{for(var a=this.currToken,o="(",c=void 0;this.position<this.tokens.length&&e;)this.currToken[u.FIELDS.
TYPE]===l.openParenthesis&&e++,this.currToken[u.FIELDS.TYPE]===l.closeParenthesis&&e--,c=this.currToken,o+=this.parseParenthesisToken(this.currToken),this.position++;
t?t.appendToPropertyAndEscape("value",o,o):this.newNode(new rt.default({value:o,source:ae(a[u.FIELDS.START_LINE],a[u.FIELDS.START_COL],c[u.FIELDS.END_LINE],c[u.
FIELDS.END_COL]),sourceIndex:a[u.FIELDS.START_POS]}))}if(e)return this.expected("closing parenthesis",(this.currToken||r)[u.FIELDS.START_POS])},n.prototype.pseudo=
function(){for(var t=this,e="",r=this.currToken;this.currToken&&this.currToken[u.FIELDS.TYPE]===l.colon;)e+=this.content(),this.position++;if(!this.currToken)return this.
expected(["pseudo-class","pseudo-element"],this.position-1);if(this.currToken[u.FIELDS.TYPE]===l.word)this.splitWord(!1,function(i,s){e+=i,t.newNode(new Gn.default(
{value:e,source:it(r,t.currToken),sourceIndex:r[u.FIELDS.START_POS]})),s>1&&t.nextToken&&t.nextToken[u.FIELDS.TYPE]===l.openParenthesis&&t.error("Misplaced pare\
nthesis.",{index:t.nextToken[u.FIELDS.START_POS]})});else return this.expected(["pseudo-class","pseudo-element"],this.currToken[u.FIELDS.START_POS])},n.prototype.
space=function(){var t=this.content();this.position===0||this.prevToken[u.FIELDS.TYPE]===l.comma||this.prevToken[u.FIELDS.TYPE]===l.openParenthesis||this.current.
nodes.every(function(e){return e.type==="comment"})?(this.spaces=this.optionalSpace(t),this.position++):this.position===this.tokens.length-1||this.nextToken[u.FIELDS.
TYPE]===l.comma||this.nextToken[u.FIELDS.TYPE]===l.closeParenthesis?(this.current.last.spaces.after=this.optionalSpace(t),this.position++):this.combinator()},n.
prototype.string=function(){var t=this.currToken;this.newNode(new rt.default({value:this.content(),source:fe(t),sourceIndex:t[u.FIELDS.START_POS]})),this.position++},
n.prototype.universal=function(t){var e=this.nextToken;if(e&&this.content(e)==="|")return this.position++,this.namespace();var r=this.currToken;this.newNode(new Wn.
default({value:this.content(),source:fe(r),sourceIndex:r[u.FIELDS.START_POS]}),t),this.position++},n.prototype.splitWord=function(t,e){for(var r=this,i=this.nextToken,
s=this.content();i&&~[l.dollar,l.caret,l.equals,l.word].indexOf(i[u.FIELDS.TYPE]);){this.position++;var a=this.content();if(s+=a,a.lastIndexOf("\\")===a.length-
1){var o=this.nextToken;o&&o[u.FIELDS.TYPE]===l.space&&(s+=this.requiredSpace(this.content(o)),this.position++)}i=this.nextToken}var c=st(s,".").filter(function(P){
var _=s[P-1]==="\\",M=/^\d+\.\d+%$/.test(s);return!_&&!M}),v=st(s,"#").filter(function(P){return s[P-1]!=="\\"}),d=st(s,"#{");if(d.length){var p=new Set(d);v=v.
filter(function(P){return!p.has(P)})}var b=new Set(c),q=new Set(v),m=(0,Hn.default)(zn(It(It([0],Dt(c),!1),Dt(v),!1)));m.forEach(function(P,_){var M=m[_+1]||s.length,
N=s.slice(P,M);if(_===0&&e)return e.call(r,N,m.length);var R,I=r.currToken,G=I[u.FIELDS.START_POS]+m[_],V=ae(I[1],I[2]+P,I[3],I[2]+(M-1));if(b.has(P)){var he={value:N.
slice(1),source:V,sourceIndex:G};R=new Bn.default(le(he,"value"))}else if(q.has(P)){var Pe={value:N.slice(1),source:V,sourceIndex:G};R=new Yn.default(le(Pe,"val\
ue"))}else{var ye={value:N,source:V,sourceIndex:G};le(ye,"value"),R=new Qn.default(ye)}r.newNode(R,t),t=null}),this.position++},n.prototype.word=function(t){var e=this.
nextToken;return e&&this.content(e)==="|"?(this.position++,this.namespace()):this.splitWord(t)},n.prototype.loop=function(){for(;this.position<this.tokens.length;)
this.parse(!0);return this.current._inferEndPosition(),this.root},n.prototype.parse=function(t){switch(this.currToken[u.FIELDS.TYPE]){case l.space:this.space();
break;case l.comment:this.comment();break;case l.openParenthesis:this.parentheses();break;case l.closeParenthesis:t&&this.missingParenthesis();break;case l.openSquare:
this.attribute();break;case l.dollar:case l.caret:case l.equals:case l.word:this.word();break;case l.colon:this.pseudo();break;case l.comma:this.comma();break;case l.
asterisk:this.universal();break;case l.ampersand:this.nesting();break;case l.slash:case l.combinator:this.combinator();break;case l.str:this.string();break;case l.
closeSquare:this.missingSquareBracket();case l.semicolon:this.missingBackslash();default:this.unexpected()}},n.prototype.expected=function(t,e,r){if(Array.isArray(
t)){var i=t.pop();t="".concat(t.join(", ")," or ").concat(i)}var s=/^[aeiou]/.test(t[0])?"an":"a";return r?this.error("Expected ".concat(s," ").concat(t,', foun\
d "').concat(r,'" instead.'),{index:e}):this.error("Expected ".concat(s," ").concat(t,"."),{index:e})},n.prototype.requiredSpace=function(t){return this.options.
lossy?" ":t},n.prototype.optionalSpace=function(t){return this.options.lossy?"":t},n.prototype.lossySpace=function(t,e){return this.options.lossy?e?" ":"":t},n.
prototype.parseParenthesisToken=function(t){var e=this.content(t);return t[u.FIELDS.TYPE]===l.space?this.requiredSpace(e):e},n.prototype.newNode=function(t,e){return e&&
(/^ +$/.test(e)&&(this.options.lossy||(this.spaces=(this.spaces||"")+e),e=!0),t.namespace=e,le(t,"namespace")),this.spaces&&(t.spaces.before=this.spaces,this.spaces=
""),this.current.append(t)},n.prototype.content=function(t){return t===void 0&&(t=this.currToken),this.css.slice(t[u.FIELDS.START_POS],t[u.FIELDS.END_POS])},Object.
defineProperty(n.prototype,"currToken",{get:function(){return this.tokens[this.position]},enumerable:!1,configurable:!0}),Object.defineProperty(n.prototype,"nex\
tToken",{get:function(){return this.tokens[this.position+1]},enumerable:!1,configurable:!0}),Object.defineProperty(n.prototype,"prevToken",{get:function(){return this.
tokens[this.position-1]},enumerable:!1,configurable:!0}),n.prototype.locateNextMeaningfulToken=function(t){t===void 0&&(t=this.position+1);for(var e=t;e<this.tokens.
length;)if(Kn[this.tokens[e][u.FIELDS.TYPE]]){e++;continue}else return e;return-1},n})();A.default=$n});var qt=g(de=>{"use strict";var Jn=de&&de.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(de,"__esModule",{value:!0});var Zn=Jn(
Lt()),ei=(function(){function n(t,e){this.func=t||function(){},this.funcRes=null,this.options=e}return n.prototype._shouldUpdateSelector=function(t,e){e===void 0&&
(e={});var r=Object.assign({},this.options,e);return r.updateSelector===!1?!1:typeof t!="string"},n.prototype._isLossy=function(t){t===void 0&&(t={});var e=Object.
assign({},this.options,t);return e.lossless===!1},n.prototype._root=function(t,e){e===void 0&&(e={});var r=new Zn.default(t,this._parseOptions(e));return r.root},
n.prototype._parseOptions=function(t){var e=Object.assign({},this.options,t);return{lossy:this._isLossy(e),maxNestingDepth:e.maxNestingDepth}},n.prototype._stringifyOptions=
function(t){var e=Object.assign({},this.options,t);return{maxNestingDepth:e.maxNestingDepth}},n.prototype._run=function(t,e){var r=this;return e===void 0&&(e={}),
new Promise(function(i,s){try{var a=r._root(t,e);Promise.resolve(r.func(a)).then(function(o){var c=void 0;return r._shouldUpdateSelector(t,e)&&(c=a.toString(r._stringifyOptions(
e)),t.selector=c),{transform:o,root:a,string:c}}).then(i,s)}catch(o){s(o);return}})},n.prototype._runSync=function(t,e){e===void 0&&(e={});var r=this._root(t,e),
i=this.func(r);if(i&&typeof i.then=="function")throw new Error("Selector processor returned a promise to a synchronous call.");var s=void 0;return e.updateSelector&&
typeof t!="string"&&(s=r.toString(this._stringifyOptions(e)),t.selector=s),{transform:i,root:r,string:s}},n.prototype.ast=function(t,e){return this._run(t,e).then(
function(r){return r.root})},n.prototype.astSync=function(t,e){return this._runSync(t,e).root},n.prototype.transform=function(t,e){return this._run(t,e).then(function(r){
return r.transform})},n.prototype.transformSync=function(t,e){return this._runSync(t,e).transform},n.prototype.process=function(t,e){var r=this;return this._run(
t,e).then(function(i){return i.string||i.root.toString(r._stringifyOptions(e))})},n.prototype.processSync=function(t,e){var r=this._runSync(t,e);return r.string||
r.root.toString(this._stringifyOptions(e))},n})();de.default=ei});var Mt=g(S=>{"use strict";var F=S&&S.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(S,"__esModule",{value:!0});S.universal=
S.tag=S.string=S.selector=S.root=S.pseudo=S.nesting=S.id=S.comment=S.combinator=S.className=S.attribute=void 0;var ti=F(He()),ri=F(Fe()),ni=F(Ke()),ii=F(xe()),si=F(
Re()),ai=F(ze()),oi=F(Ye()),ui=F(qe()),ci=F(Me()),fi=F(Be()),li=F(Ue()),hi=F(Xe()),pi=function(n){return new ti.default(n)};S.attribute=pi;var vi=function(n){return new ri.
default(n)};S.className=vi;var _i=function(n){return new ni.default(n)};S.combinator=_i;var di=function(n){return new ii.default(n)};S.comment=di;var yi=function(n){
return new si.default(n)};S.id=yi;var gi=function(n){return new ai.default(n)};S.nesting=gi;var Si=function(n){return new oi.default(n)};S.pseudo=Si;var Ti=function(n){
return new ui.default(n)};S.root=Ti;var wi=function(n){return new ci.default(n)};S.selector=wi;var Oi=function(n){return new fi.default(n)};S.string=Oi;var Ei=function(n){
return new li.default(n)};S.tag=Ei;var bi=function(n){return new hi.default(n)};S.universal=bi});var Ft=g(y=>{"use strict";var L;Object.defineProperty(y,"__esModule",{value:!0});y.isUniversal=y.isTag=y.isString=y.isSelector=y.isRoot=y.isPseudo=y.isNesting=y.
isIdentifier=y.isComment=y.isCombinator=y.isClassName=y.isAttribute=void 0;y.isNode=ot;y.isPseudoElement=Ct;y.isPseudoClass=mi;y.isContainer=Di;y.isNamespace=Ii;
var E=k(),Pi=(L={},L[E.ATTRIBUTE]=!0,L[E.CLASS]=!0,L[E.COMBINATOR]=!0,L[E.COMMENT]=!0,L[E.ID]=!0,L[E.NESTING]=!0,L[E.PSEUDO]=!0,L[E.ROOT]=!0,L[E.SELECTOR]=!0,L[E.
STRING]=!0,L[E.TAG]=!0,L[E.UNIVERSAL]=!0,L);function ot(n){return typeof n=="object"&&Pi[n.type]}function x(n,t){return ot(t)&&t.type===n}y.isAttribute=x.bind(null,
E.ATTRIBUTE);y.isClassName=x.bind(null,E.CLASS);y.isCombinator=x.bind(null,E.COMBINATOR);y.isComment=x.bind(null,E.COMMENT);y.isIdentifier=x.bind(null,E.ID);y.isNesting=
x.bind(null,E.NESTING);y.isPseudo=x.bind(null,E.PSEUDO);y.isRoot=x.bind(null,E.ROOT);y.isSelector=x.bind(null,E.SELECTOR);y.isString=x.bind(null,E.STRING);y.isTag=
x.bind(null,E.TAG);y.isUniversal=x.bind(null,E.UNIVERSAL);function Ct(n){return(0,y.isPseudo)(n)&&n.value&&(n.value.startsWith("::")||n.value.toLowerCase()===":\
before"||n.value.toLowerCase()===":after"||n.value.toLowerCase()===":first-letter"||n.value.toLowerCase()===":first-line")}function mi(n){return(0,y.isPseudo)(n)&&
!Ct(n)}function Di(n){return!!(ot(n)&&n.walk)}function Ii(n){return(0,y.isAttribute)(n)||(0,y.isTag)(n)}});var xt=g(Q=>{"use strict";var ki=Q&&Q.__createBinding||(Object.create?(function(n,t,e,r){r===void 0&&(r=e);var i=Object.getOwnPropertyDescriptor(t,e);(!i||("get"in
i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[e]}}),Object.defineProperty(n,r,i)}):(function(n,t,e,r){r===void 0&&(r=e),
n[r]=t[e]})),ut=Q&&Q.__exportStar||function(n,t){for(var e in n)e!=="default"&&!Object.prototype.hasOwnProperty.call(t,e)&&ki(t,n,e)};Object.defineProperty(Q,"_\
_esModule",{value:!0});ut(k(),Q);ut(Mt(),Q);ut(Ft(),Q)});var Ai=exports&&exports.__createBinding||(Object.create?(function(n,t,e,r){r===void 0&&(r=e);var i=Object.getOwnPropertyDescriptor(t,e);(!i||("get"in i?!t.__esModule:
i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[e]}}),Object.defineProperty(n,r,i)}):(function(n,t,e,r){r===void 0&&(r=e),n[r]=t[e]})),ji=exports&&
exports.__setModuleDefault||(Object.create?(function(n,t){Object.defineProperty(n,"default",{enumerable:!0,value:t})}):function(n,t){n.default=t}),Ni=exports&&exports.
__importStar||(function(){var n=function(t){return n=Object.getOwnPropertyNames||function(e){var r=[];for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&
(r[r.length]=i);return r},n(t)};return function(t){if(t&&t.__esModule)return t;var e={};if(t!=null)for(var r=n(t),i=0;i<r.length;i++)r[i]!=="default"&&Ai(e,t,r[i]);
return ji(e,t),e}})(),Li=exports&&exports.__importDefault||function(n){return n&&n.__esModule?n:{default:n}},qi=Li(qt()),Mi=Ni(xt()),ct=function(n){return new qi.
default(n)};Object.assign(ct,Mi);delete ct.__esModule;module.exports=ct;
