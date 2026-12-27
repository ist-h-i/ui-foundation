"use strict";var g=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var ke=g(Ie=>{"use strict";Object.defineProperty(Ie,"__esModule",{value:!0});Ie.default=Ht;function Gt(n){for(var t=n.toLowerCase(),e="",r=0;r<6&&t[r]!==void 0;r++){
var i=t.charCodeAt(r),s=i>=97&&i<=102||i>=48&&i<=57;if(!s)break;e+=t[r]}if(e.length!==0){var a=e.length,u=n[a];(u===" "||u==="	"||u===`
`||u==="\r"||u==="\f")&&(a+=u==="\r"&&n[a+1]===`
`?2:1);var o=parseInt(e,16),p=o>=55296&&o<=57343;return p||o===0||o>1114111?["\uFFFD",a]:[String.fromCodePoint(o),a]}}var Wt=/\\/;function Ht(n){var t=Wt.test(n);
if(!t)return n;for(var e="",r=0;r<n.length;r++){if(n[r]==="\\"){var i=Gt(n.slice(r+1,r+9));if(i!==void 0){e+=i[0],r+=i[1];continue}if(n[r+1]==="\\"){e+="\\",r++;
continue}n.length===r+1&&(e+=n[r]);continue}e+=n[r]}return e}});var lt=g(Ae=>{"use strict";Object.defineProperty(Ae,"__esModule",{value:!0});Ae.default=Vt;function Vt(n){for(var t=[],e=1;e<arguments.length;e++)t[e-1]=arguments[e];
for(;t.length>0;){var r=t.shift();if(!n[r])return;n=n[r]}return n}});var ht=g(je=>{"use strict";Object.defineProperty(je,"__esModule",{value:!0});je.default=Xt;function Xt(n){for(var t=[],e=1;e<arguments.length;e++)t[e-1]=arguments[e];
for(;t.length>0;){var r=t.shift();n[r]||(n[r]={}),n=n[r]}}});var pt=g(Le=>{"use strict";Object.defineProperty(Le,"__esModule",{value:!0});Le.default=Kt;function Kt(n){for(var t="",e=n.indexOf("/*"),r=0;e>=0;){t=t+n.slice(
r,e);var i=n.indexOf("*/",e+2);if(i<0)return t;r=i+2,e=n.indexOf("/*",r)}return t=t+n.slice(r),t}});var vt=g(ce=>{"use strict";Object.defineProperty(ce,"__esModule",{value:!0});ce.MAX_NESTING_DEPTH=void 0;ce.default=$t;ce.MAX_NESTING_DEPTH=256;function $t(n){return Number.
isSafeInteger(n)&&n>=0?n:ce.MAX_NESTING_DEPTH}});var fe=g(A=>{"use strict";var pe=A&&A.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(A,"__esModule",{value:!0});A.MAX_NESTING_DEPTH=
A.resolveMaxNestingDepth=A.stripComments=A.ensureObject=A.getProp=A.unesc=void 0;var zt=ke();Object.defineProperty(A,"unesc",{enumerable:!0,get:function(){return pe(
zt).default}});var Jt=lt();Object.defineProperty(A,"getProp",{enumerable:!0,get:function(){return pe(Jt).default}});var Zt=ht();Object.defineProperty(A,"ensureO\
bject",{enumerable:!0,get:function(){return pe(Zt).default}});var er=pt();Object.defineProperty(A,"stripComments",{enumerable:!0,get:function(){return pe(er).default}});
var _t=vt();Object.defineProperty(A,"resolveMaxNestingDepth",{enumerable:!0,get:function(){return pe(_t).default}});Object.defineProperty(A,"MAX_NESTING_DEPTH",
{enumerable:!0,get:function(){return _t.MAX_NESTING_DEPTH}})});var B=g(qe=>{"use strict";Object.defineProperty(qe,"__esModule",{value:!0});var ge=fe(),Ne=function(n,t,e){if(e===void 0&&(e=0),e>ge.MAX_NESTING_DEPTH)throw new Error(
"Cannot clone selector: nesting depth exceeds the maximum of ".concat(ge.MAX_NESTING_DEPTH,"."));if(typeof n!="object"||n===null)return n;var r=new n.constructor;
for(var i in n)if(n.hasOwnProperty(i)){var s=n[i],a=typeof s;i==="parent"&&a==="object"?t&&(r[i]=t):s instanceof Array?r[i]=s.map(function(u){return Ne(u,r,e+1)}):
r[i]=Ne(s,r,e+1)}return r},tr=(function(){function n(t){t===void 0&&(t={}),Object.assign(this,t),this.spaces=this.spaces||{},this.spaces.before=this.spaces.before||
"",this.spaces.after=this.spaces.after||""}return n.prototype.remove=function(){return this.parent&&this.parent.removeChild(this),this.parent=void 0,this},n.prototype.
replaceWith=function(){if(this.parent){for(var t in arguments)this.parent.insertBefore(this,arguments[t]);this.remove()}return this},n.prototype.next=function(){
return this.parent.at(this.parent.index(this)+1)},n.prototype.prev=function(){return this.parent.at(this.parent.index(this)-1)},n.prototype.clone=function(t){t===
void 0&&(t={});var e=Ne(this);for(var r in t)e[r]=t[r];return e},n.prototype.appendToPropertyAndEscape=function(t,e,r){this.raws||(this.raws={});var i=this[t],s=this.
raws[t];this[t]=i+e,s||r!==e?this.raws[t]=(s||i)+r:delete this.raws[t]},n.prototype.setPropertyAndEscape=function(t,e,r){this.raws||(this.raws={}),this[t]=e,this.
raws[t]=r},n.prototype.setPropertyWithoutEscape=function(t,e){this[t]=e,this.raws&&delete this.raws[t]},n.prototype.isAtPosition=function(t,e){if(this.source&&this.
source.start&&this.source.end)return!(this.source.start.line>t||this.source.end.line<t||this.source.start.line===t&&this.source.start.column>e||this.source.end.
line===t&&this.source.end.column<e)},n.prototype.stringifyProperty=function(t){return this.raws&&this.raws[t]||this[t]},Object.defineProperty(n.prototype,"rawSp\
aceBefore",{get:function(){var t=this.raws&&this.raws.spaces&&this.raws.spaces.before;return t===void 0&&(t=this.spaces&&this.spaces.before),t||""},set:function(t){
(0,ge.ensureObject)(this,"raws","spaces"),this.raws.spaces.before=t},enumerable:!1,configurable:!0}),Object.defineProperty(n.prototype,"rawSpaceAfter",{get:function(){
var t=this.raws&&this.raws.spaces&&this.raws.spaces.after;return t===void 0&&(t=this.spaces.after),t||""},set:function(t){(0,ge.ensureObject)(this,"raws","space\
s"),this.raws.spaces.after=t},enumerable:!1,configurable:!0}),n.prototype.valueToString=function(){return String(this.stringifyProperty("value"))},n.prototype.toString=
function(){return[this.rawSpaceBefore,this.valueToString(),this.rawSpaceAfter].join("")},n.prototype._stringify=function(){return this.toString()},n})();qe.default=
tr});var D=g(O=>{"use strict";Object.defineProperty(O,"__esModule",{value:!0});O.UNIVERSAL=O.ATTRIBUTE=O.CLASS=O.COMBINATOR=O.COMMENT=O.ID=O.NESTING=O.PSEUDO=O.ROOT=
O.SELECTOR=O.STRING=O.TAG=void 0;O.TAG="tag";O.STRING="string";O.SELECTOR="selector";O.ROOT="root";O.PSEUDO="pseudo";O.NESTING="nesting";O.ID="id";O.COMMENT="co\
mment";O.COMBINATOR="combinator";O.CLASS="class";O.ATTRIBUTE="attribute";O.UNIVERSAL="universal"});var Se=g(P=>{"use strict";var rr=P&&P.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),nr=P&&P.__createBinding||(Object.create?(function(n,t,e,r){r===void 0&&(r=e);var i=Object.getOwnPropertyDescriptor(t,e);
(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[e]}}),Object.defineProperty(n,r,i)}):(function(n,t,e,r){r===
void 0&&(r=e),n[r]=t[e]})),ir=P&&P.__setModuleDefault||(Object.create?(function(n,t){Object.defineProperty(n,"default",{enumerable:!0,value:t})}):function(n,t){
n.default=t}),sr=P&&P.__importStar||(function(){var n=function(t){return n=Object.getOwnPropertyNames||function(e){var r=[];for(var i in e)Object.prototype.hasOwnProperty.
call(e,i)&&(r[r.length]=i);return r},n(t)};return function(t){if(t&&t.__esModule)return t;var e={};if(t!=null)for(var r=n(t),i=0;i<r.length;i++)r[i]!=="default"&&
nr(e,t,r[i]);return ir(e,t),e}})(),ar=P&&P.__values||function(n){var t=typeof Symbol=="function"&&Symbol.iterator,e=t&&n[t],r=0;if(e)return e.call(n);if(n&&typeof n.
length=="number")return{next:function(){return n&&r>=n.length&&(n=void 0),{value:n&&n[r++],done:!n}}};throw new TypeError(t?"Object is not iterable.":"Symbol.it\
erator is not defined.")},dt=P&&P.__read||function(n,t){var e=typeof Symbol=="function"&&n[Symbol.iterator];if(!e)return n;var r=e.call(n),i,s=[],a;try{for(;(t===
void 0||t-- >0)&&!(i=r.next()).done;)s.push(i.value)}catch(u){a={error:u}}finally{try{i&&!i.done&&(e=r.return)&&e.call(r)}finally{if(a)throw a.error}}return s},
yt=P&&P.__spreadArray||function(n,t,e){if(e||arguments.length===2)for(var r=0,i=t.length,s;r<i;r++)(s||!(r in t))&&(s||(s=Array.prototype.slice.call(t,0,r)),s[r]=
t[r]);return n.concat(s||Array.prototype.slice.call(t))},or=P&&P.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(P,"__e\
sModule",{value:!0});var Me=fe(),ur=or(B()),Q=sr(D()),cr=(function(n){rr(t,n);function t(e){var r=n.call(this,e)||this;return r.nodes||(r.nodes=[]),r}return t.prototype.
append=function(e){return e.parent=this,this.nodes.push(e),this},t.prototype.prepend=function(e){e.parent=this,this.nodes.unshift(e);for(var r in this.indexes)this.
indexes[r]++;return this},t.prototype.at=function(e){return this.nodes[e]},t.prototype.index=function(e){return typeof e=="number"?e:this.nodes.indexOf(e)},Object.
defineProperty(t.prototype,"first",{get:function(){return this.at(0)},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"last",{get:function(){return this.
at(this.length-1)},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"length",{get:function(){return this.nodes.length},enumerable:!1,configurable:!0}),
t.prototype.removeChild=function(e){e=this.index(e),this.at(e).parent=void 0,this.nodes.splice(e,1);var r;for(var i in this.indexes)r=this.indexes[i],r>=e&&(this.
indexes[i]=r-1);return this},t.prototype.removeAll=function(){var e,r;try{for(var i=ar(this.nodes),s=i.next();!s.done;s=i.next()){var a=s.value;a.parent=void 0}}catch(u){
e={error:u}}finally{try{s&&!s.done&&(r=i.return)&&r.call(i)}finally{if(e)throw e.error}}return this.nodes=[],this},t.prototype.empty=function(){return this.removeAll()},
t.prototype.insertAfter=function(e,r){var i;r.parent=this;for(var s=this.index(e),a=[],u=2;u<arguments.length;u++)arguments[u].parent=this,a.push(arguments[u]);
(i=this.nodes).splice.apply(i,yt([s+1,0,r],dt(a),!1)),r.parent=this;var o;for(var p in this.indexes)o=this.indexes[p],s<o&&(this.indexes[p]=o+arguments.length-1);
return this},t.prototype.insertBefore=function(e,r){var i;r.parent=this;for(var s=this.index(e),a=[],u=2;u<arguments.length;u++)arguments[u].parent=this,a.push(
arguments[u]);(i=this.nodes).splice.apply(i,yt([s,0,r],dt(a),!1)),r.parent=this;var o;for(var p in this.indexes)o=this.indexes[p],o>=s&&(this.indexes[p]=o+arguments.
length-1);return this},t.prototype._findChildAtPosition=function(e,r){var i=void 0;return this.each(function(s){if(s.atPosition){var a=s.atPosition(e,r);if(a)return i=
a,!1}else if(s.isAtPosition(e,r))return i=s,!1}),i},t.prototype.atPosition=function(e,r){if(this.isAtPosition(e,r))return this._findChildAtPosition(e,r)||this},
t.prototype._inferEndPosition=function(){this.last&&this.last.source&&this.last.source.end&&(this.source=this.source||{},this.source.end=this.source.end||{},Object.
assign(this.source.end,this.last.source.end))},t.prototype.each=function(e){this.lastEach||(this.lastEach=0),this.indexes||(this.indexes={}),this.lastEach++;var r=this.
lastEach;if(this.indexes[r]=0,!!this.length){for(var i,s;this.indexes[r]<this.length&&(i=this.indexes[r],s=e(this.at(i),i),s!==!1);)this.indexes[r]+=1;if(delete this.
indexes[r],s===!1)return!1}},t.prototype.walk=function(e,r){if(r===void 0&&(r=0),r>Me.MAX_NESTING_DEPTH)throw new Error("Cannot walk selector: nesting depth exc\
eeds the maximum of ".concat(Me.MAX_NESTING_DEPTH,"."));return this.each(function(i,s){var a=e(i,s);if(a!==!1&&i.length&&(a=i.walk(e,r+1)),a===!1)return!1})},t.
prototype.walkAttributes=function(e){var r=this;return this.walk(function(i){if(i.type===Q.ATTRIBUTE)return e.call(r,i)})},t.prototype.walkClasses=function(e){var r=this;
return this.walk(function(i){if(i.type===Q.CLASS)return e.call(r,i)})},t.prototype.walkCombinators=function(e){var r=this;return this.walk(function(i){if(i.type===
Q.COMBINATOR)return e.call(r,i)})},t.prototype.walkComments=function(e){var r=this;return this.walk(function(i){if(i.type===Q.COMMENT)return e.call(r,i)})},t.prototype.
walkIds=function(e){var r=this;return this.walk(function(i){if(i.type===Q.ID)return e.call(r,i)})},t.prototype.walkNesting=function(e){var r=this;return this.walk(
function(i){if(i.type===Q.NESTING)return e.call(r,i)})},t.prototype.walkPseudos=function(e){var r=this;return this.walk(function(i){if(i.type===Q.PSEUDO)return e.
call(r,i)})},t.prototype.walkTags=function(e){var r=this;return this.walk(function(i){if(i.type===Q.TAG)return e.call(r,i)})},t.prototype.walkUniversals=function(e){
var r=this;return this.walk(function(i){if(i.type===Q.UNIVERSAL)return e.call(r,i)})},t.prototype.split=function(e){var r=this,i=[];return this.reduce(function(s,a,u){
var o=e.call(r,a);return i.push(a),o?(s.push(i),i=[]):u===r.length-1&&s.push(i),s},[])},t.prototype.map=function(e){return this.nodes.map(e)},t.prototype.reduce=
function(e,r){return this.nodes.reduce(e,r)},t.prototype.every=function(e){return this.nodes.every(e)},t.prototype.some=function(e){return this.nodes.some(e)},t.
prototype.filter=function(e){return this.nodes.filter(e)},t.prototype.sort=function(e){return this.nodes.sort(e)},t.prototype.toString=function(e){return e===void 0&&
(e={}),this._stringify(e,0,(0,Me.resolveMaxNestingDepth)(e.maxNestingDepth))},t.prototype._stringify=function(e,r,i){var s=this;return this.map(function(a){return s.
_stringifyChild(a,e,r,i)}).join("")},t.prototype._stringifyChild=function(e,r,i,s){return typeof e._stringify=="function"?e._stringify(r,i,s):String(e)},t})(ur.
default);P.default=cr});var Ce=g(X=>{"use strict";var fr=X&&X.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),lr=X&&X.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(X,"__esModule",{value:!0});
var hr=lr(Se()),pr=D(),vr=(function(n){fr(t,n);function t(e){var r=n.call(this,e)||this;return r.type=pr.ROOT,r}return t.prototype._stringify=function(e,r,i){var s=this,
a=this.reduce(function(u,o){return u.push(s._stringifyChild(o,e,r,i)),u},[]).join(",");return this.trailingComma?a+",":a},t.prototype.error=function(e,r){return this.
_error?this._error(e,r):new Error(e)},Object.defineProperty(t.prototype,"errorGenerator",{set:function(e){this._error=e},enumerable:!1,configurable:!0}),t})(hr.
default);X.default=vr});var Fe=g(K=>{"use strict";var _r=K&&K.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),dr=K&&K.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(K,"__esModule",{value:!0});
var yr=dr(Se()),gr=D(),Sr=(function(n){_r(t,n);function t(e){var r=n.call(this,e)||this;return r.type=gr.SELECTOR,r}return t})(yr.default);K.default=Sr});var Te=g(xe=>{"use strict";/*!
 * Adapted from cssesc v3.0.0 <https://mths.be/cssesc>
 *
 * Copyright Mathias Bynens <https://mathiasbynens.be/>
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */Object.defineProperty(xe,"__esModule",{value:!0});xe.default=Dr;var Tr={escapeEverything:!1,isIdentifier:!1,quotes:"single",wrap:!1},wr=Object.prototype.hasOwnProperty;
function Or(n,t){if(!n)return t;var e={};for(var r in t)e[r]=wr.call(n,r)?n[r]:t[r];return e}var br=/[ -,./:-@[-^`{-~]/,Er=/[ -,./:-@[\]^`{-~]/,gt=92,St=32;function Tt(n){
return n>=48&&n<=57||n>=65&&n<=70}function Pr(n){return Tt(n)||n>=97&&n<=102||n===St}function mr(n){for(var t=n.length,e="",r=0,i=0;i<t;){if(n.charCodeAt(i)!==gt){
i++;continue}for(var s=i+1;s<t&&n.charCodeAt(s)===gt;)s++;for(var a=s;a<t&&a-s<7&&Tt(n.charCodeAt(a));)a++;var u=a-s;u>=1&&u<=6&&n.charCodeAt(a)===St&&!Pr(n.charCodeAt(
a+1))?((s-i-1)%2===0&&(e+=n.slice(r,a),r=a+1),i=a+1):i=s}return r===0?n:e+n.slice(r)}function Dr(n,t){t=Or(t,Tr),t.quotes!=="single"&&t.quotes!=="double"&&(t.quotes=
"single");for(var e=t.quotes==="double"?'"':"'",r=t.isIdentifier,i=n.charAt(0),s="",a=0,u=n.length;a<u;){var o=n.charAt(a++),p=o.charCodeAt(0),d=void 0;if(p<32||
p>126){if(p>=55296&&p<=56319&&a<u){var b=n.charCodeAt(a++);(b&64512)===56320?p=((p&1023)<<10)+(b&1023)+65536:a--}d="\\"+p.toString(16).toUpperCase()+" "}else t.
escapeEverything?br.test(o)?d="\\"+o:d="\\"+p.toString(16).toUpperCase()+" ":o==="\\"||!r&&(o==='"'&&e===o||o==="'"&&e===o)||r&&Er.test(o)?d="\\"+o:d=o;s+=d}return r&&
(/^-[-\d]/.test(s)?s="\\-"+s.slice(1):/\d/.test(i)&&(s="\\3"+i+" "+s.slice(1))),s=mr(s),!r&&t.wrap?e+s+e:s}});var Re=g($=>{"use strict";var Ir=$&&$.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),wt=$&&$.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty($,"__esModule",{value:!0});
var kr=wt(Te()),Ar=fe(),jr=wt(B()),Lr=D(),Nr=(function(n){Ir(t,n);function t(e){var r=n.call(this,e)||this;return r.type=Lr.CLASS,r._constructed=!0,r}return Object.
defineProperty(t.prototype,"value",{get:function(){return this._value},set:function(e){if(this._constructed){var r=(0,kr.default)(e,{isIdentifier:!0});r!==e?((0,Ar.
ensureObject)(this,"raws"),this.raws.value=r):this.raws&&delete this.raws.value}this._value=e},enumerable:!1,configurable:!0}),t.prototype.valueToString=function(){
return"."+n.prototype.valueToString.call(this)},t})(jr.default);$.default=Nr});var Ue=g(z=>{"use strict";var qr=z&&z.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),Mr=z&&z.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(z,"__esModule",{value:!0});
var Cr=Mr(B()),Fr=D(),xr=(function(n){qr(t,n);function t(e){var r=n.call(this,e)||this;return r.type=Fr.COMMENT,r}return t})(Cr.default);z.default=xr});var Ye=g(J=>{"use strict";var Rr=J&&J.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),Ur=J&&J.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(J,"__esModule",{value:!0});
var Yr=Ur(B()),Br=D(),Qr=(function(n){Rr(t,n);function t(e){var r=n.call(this,e)||this;return r.type=Br.ID,r}return t.prototype.valueToString=function(){return"\
#"+n.prototype.valueToString.call(this)},t})(Yr.default);J.default=Qr});var we=g(Z=>{"use strict";var Gr=Z&&Z.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),Ot=Z&&Z.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(Z,"__esModule",{value:!0});
var Wr=Ot(Te()),Hr=fe(),Vr=Ot(B()),Xr=(function(n){Gr(t,n);function t(){return n!==null&&n.apply(this,arguments)||this}return Object.defineProperty(t.prototype,
"namespace",{get:function(){return this._namespace},set:function(e){if(e===!0||e==="*"||e==="&"){this._namespace=e,this.raws&&delete this.raws.namespace;return}
var r=(0,Wr.default)(e,{isIdentifier:!0});this._namespace=e,r!==e?((0,Hr.ensureObject)(this,"raws"),this.raws.namespace=r):this.raws&&delete this.raws.namespace},
enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"ns",{get:function(){return this._namespace},set:function(e){this.namespace=e},enumerable:!1,configurable:!0}),
Object.defineProperty(t.prototype,"namespaceString",{get:function(){if(this.namespace){var e=this.stringifyProperty("namespace");return e===!0?"":e}else return""},
enumerable:!1,configurable:!0}),t.prototype.qualifiedName=function(e){return this.namespace?"".concat(this.namespaceString,"|").concat(e):e},t.prototype.valueToString=
function(){return this.qualifiedName(n.prototype.valueToString.call(this))},t})(Vr.default);Z.default=Xr});var Be=g(ee=>{"use strict";var Kr=ee&&ee.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){
r.__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),$r=ee&&ee.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(ee,"__esModule",{value:!0});
var zr=$r(we()),Jr=D(),Zr=(function(n){Kr(t,n);function t(e){var r=n.call(this,e)||this;return r.type=Jr.TAG,r}return t})(zr.default);ee.default=Zr});var Qe=g(te=>{"use strict";var en=te&&te.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){
r.__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+bt(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(e):(r.
prototype=e.prototype,new r)}})(),tn=te&&te.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(te,"__esModule",{value:!0});
var rn=tn(B()),nn=D(),bt=(function(n){en(t,n);function t(e){var r=n.call(this,e)||this;return r.type=nn.STRING,r}return t})(rn.default);te.default=bt});var Ge=g(re=>{"use strict";var sn=re&&re.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){
r.__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),an=re&&re.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(re,"__esModule",{value:!0});
var on=an(Se()),un=D(),cn=(function(n){sn(t,n);function t(e){var r=n.call(this,e)||this;return r.type=un.PSEUDO,r}return t.prototype._stringify=function(e,r,i){
var s=this;if(r>=i)throw new Error("Cannot serialize selector: nesting depth exceeds the maximum of ".concat(i,"."));var a=this.length?"("+this.map(function(u){
return s._stringifyChild(u,e,r+1,i)}).join(",")+")":"";return[this.rawSpaceBefore,this.stringifyProperty("value"),a,this.rawSpaceAfter].join("")},t})(on.default);
re.default=cn});var Pt=g((os,Et)=>{Et.exports=require("util").deprecate});var Ke=g(W=>{"use strict";var fn=W&&W.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.
__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),Ve=W&&W.__importDefault||function(n){return n&&n.__esModule?n:{default:n}},We;Object.defineProperty(W,"__esModule",{value:!0});
W.unescapeValue=Xe;var ve=Ve(Te()),ln=Ve(ke()),hn=Ve(we()),pn=D(),_e=Pt(),vn=/^('|")([^]*)\1$/,_n=_e(function(){},"Assigning an attribute a value containing cha\
racters that might need to be escaped is deprecated. Call attribute.setValue() instead."),dn=_e(function(){},"Assigning attr.quoted is deprecated and has no eff\
ect. Assign to attr.quoteMark instead."),yn=_e(function(){},"Constructing an Attribute selector with a value without specifying quoteMark is deprecated. Note: T\
he value should be unescaped now.");function Xe(n){var t=!1,e=null,r=n,i=r.match(vn);return i&&(e=i[1],r=i[2]),r=(0,ln.default)(r),r!==n&&(t=!0),{deprecatedUsage:t,
unescaped:r,quoteMark:e}}function gn(n){if(n.quoteMark!==void 0||n.value===void 0)return n;yn();var t=Xe(n.value),e=t.quoteMark,r=t.unescaped;return n.raws||(n.
raws={}),n.raws.value===void 0&&(n.raws.value=n.value),n.value=r,n.quoteMark=e,n}var Sn=(function(n){fn(t,n);function t(e){e===void 0&&(e={});var r=n.call(this,
gn(e))||this;return r.type=pn.ATTRIBUTE,r.raws=r.raws||{},Object.defineProperty(r.raws,"unquoted",{get:_e(function(){return r.value},"attr.raws.unquoted is depr\
ecated. Call attr.value instead."),set:_e(function(){return r.value},"Setting attr.raws.unquoted is deprecated and has no effect. attr.value is unescaped by def\
ault now.")}),r._constructed=!0,r}return t.prototype.getQuotedValue=function(e){e===void 0&&(e={});var r=this._determineQuoteMark(e),i=He[r],s=(0,ve.default)(this.
_value,i);return s},t.prototype._determineQuoteMark=function(e){return e.smart?this.smartQuoteMark(e):this.preferredQuoteMark(e)},t.prototype.setValue=function(e,r){
r===void 0&&(r={}),this._value=e,this._quoteMark=this._determineQuoteMark(r),this._syncRawValue()},t.prototype.smartQuoteMark=function(e){var r=this.value,i=r.replace(
/[^']/g,"").length,s=r.replace(/[^"]/g,"").length;if(i+s===0){var a=(0,ve.default)(r,{isIdentifier:!0});if(a===r)return t.NO_QUOTE;var u=this.preferredQuoteMark(
e);if(u===t.NO_QUOTE){var o=this.quoteMark||e.quoteMark||t.DOUBLE_QUOTE,p=He[o],d=(0,ve.default)(r,p);if(d.length<a.length)return o}return u}else return s===i?this.
preferredQuoteMark(e):s<i?t.DOUBLE_QUOTE:t.SINGLE_QUOTE},t.prototype.preferredQuoteMark=function(e){var r=e.preferCurrentQuoteMark?this.quoteMark:e.quoteMark;return r===
void 0&&(r=e.preferCurrentQuoteMark?e.quoteMark:this.quoteMark),r===void 0&&(r=t.DOUBLE_QUOTE),r},Object.defineProperty(t.prototype,"quoted",{get:function(){var e=this.
quoteMark;return e==="'"||e==='"'},set:function(e){dn()},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"quoteMark",{get:function(){return this.
_quoteMark},set:function(e){if(!this._constructed){this._quoteMark=e;return}this._quoteMark!==e&&(this._quoteMark=e,this._syncRawValue())},enumerable:!1,configurable:!0}),
t.prototype._syncRawValue=function(){var e=(0,ve.default)(this._value,He[this.quoteMark]);e===this._value?this.raws&&delete this.raws.value:this.raws.value=e},Object.
defineProperty(t.prototype,"qualifiedAttribute",{get:function(){return this.qualifiedName(this.raws.attribute||this.attribute)},enumerable:!1,configurable:!0}),
Object.defineProperty(t.prototype,"insensitiveFlag",{get:function(){return this.insensitive?"i":""},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,
"value",{get:function(){return this._value},set:function(e){if(this._constructed){var r=Xe(e),i=r.deprecatedUsage,s=r.unescaped,a=r.quoteMark;if(i&&_n(),s===this.
_value&&a===this._quoteMark)return;this._value=s,this._quoteMark=a,this._syncRawValue()}else this._value=e},enumerable:!1,configurable:!0}),Object.defineProperty(
t.prototype,"insensitive",{get:function(){return this._insensitive},set:function(e){e||(this._insensitive=!1,this.raws&&(this.raws.insensitiveFlag==="I"||this.raws.
insensitiveFlag==="i")&&(this.raws.insensitiveFlag=void 0)),this._insensitive=e},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"attribute",{
get:function(){return this._attribute},set:function(e){this._handleEscapes("attribute",e),this._attribute=e},enumerable:!1,configurable:!0}),t.prototype._handleEscapes=
function(e,r){if(this._constructed){var i=(0,ve.default)(r,{isIdentifier:!0});i!==r?this.raws[e]=i:delete this.raws[e]}},t.prototype._spacesFor=function(e){var r={
before:"",after:""},i=this.spaces[e]||{},s=this.raws.spaces&&this.raws.spaces[e]||{};return Object.assign(r,i,s)},t.prototype._stringFor=function(e,r,i){r===void 0&&
(r=e),i===void 0&&(i=mt);var s=this._spacesFor(r);return i(this.stringifyProperty(e),s)},t.prototype.offsetOf=function(e){var r=1,i=this._spacesFor("attribute");
if(r+=i.before.length,e==="namespace"||e==="ns")return this.namespace?r:-1;if(e==="attributeNS"||(r+=this.namespaceString.length,this.namespace&&(r+=1),e==="att\
ribute"))return r;r+=this.stringifyProperty("attribute").length,r+=i.after.length;var s=this._spacesFor("operator");r+=s.before.length;var a=this.stringifyProperty(
"operator");if(e==="operator")return a?r:-1;r+=a.length,r+=s.after.length;var u=this._spacesFor("value");r+=u.before.length;var o=this.stringifyProperty("value");
if(e==="value")return o?r:-1;r+=o.length,r+=u.after.length;var p=this._spacesFor("insensitive");return r+=p.before.length,e==="insensitive"&&this.insensitive?r:
-1},t.prototype.toString=function(){var e=this,r=[this.rawSpaceBefore,"["];return r.push(this._stringFor("qualifiedAttribute","attribute")),this.operator&&(this.
value||this.value==="")&&(r.push(this._stringFor("operator")),r.push(this._stringFor("value")),r.push(this._stringFor("insensitiveFlag","insensitive",function(i,s){
return i.length>0&&!e.quoted&&s.before.length===0&&!(e.spaces.value&&e.spaces.value.after)&&(s.before=" "),mt(i,s)}))),r.push("]"),r.push(this.rawSpaceAfter),r.
join("")},t.NO_QUOTE=null,t.SINGLE_QUOTE="'",t.DOUBLE_QUOTE='"',t})(hn.default);W.default=Sn;var He=(We={"'":{quotes:"single",wrap:!0},'"':{quotes:"double",wrap:!0}},
We[null]={isIdentifier:!0},We);function mt(n,t){return"".concat(t.before).concat(n).concat(t.after)}});var $e=g(ne=>{"use strict";var Tn=ne&&ne.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){
r.__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),wn=ne&&ne.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(ne,"__esModule",{value:!0});
var On=wn(we()),bn=D(),En=(function(n){Tn(t,n);function t(e){var r=n.call(this,e)||this;return r.type=bn.UNIVERSAL,r.value="*",r}return t})(On.default);ne.default=
En});var ze=g(ie=>{"use strict";var Pn=ie&&ie.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){
r.__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),mn=ie&&ie.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(ie,"__esModule",{value:!0});
var Dn=mn(B()),In=D(),kn=(function(n){Pn(t,n);function t(e){var r=n.call(this,e)||this;return r.type=In.COMBINATOR,r._constructed=!0,r}return Object.defineProperty(
t.prototype,"value",{get:function(){return this._value},set:function(e){this._constructed&&this.raws&&delete this.raws.value,this._value=e},enumerable:!1,configurable:!0}),
t})(Dn.default);ie.default=kn});var Je=g(se=>{"use strict";var An=se&&se.__extends||(function(){var n=function(t,e){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){
r.__proto__=i}||function(r,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])},n(t,e)};return function(t,e){if(typeof e!="function"&&e!==null)
throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");n(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(
e):(r.prototype=e.prototype,new r)}})(),jn=se&&se.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(se,"__esModule",{value:!0});
var Ln=jn(B()),Nn=D(),qn=(function(n){An(t,n);function t(e){var r=n.call(this,e)||this;return r.type=Nn.NESTING,r.value="&",r}return t})(Ln.default);se.default=
qn});var Dt=g(Ze=>{"use strict";Object.defineProperty(Ze,"__esModule",{value:!0});Ze.default=Mn;function Mn(n){return n.sort(function(t,e){return t-e})}});var et=g(h=>{"use strict";Object.defineProperty(h,"__esModule",{value:!0});h.combinator=h.word=h.comment=h.str=h.tab=h.newline=h.feed=h.cr=h.backslash=h.bang=h.
slash=h.doubleQuote=h.singleQuote=h.space=h.greaterThan=h.pipe=h.equals=h.plus=h.caret=h.tilde=h.dollar=h.closeSquare=h.openSquare=h.closeParenthesis=h.openParenthesis=
h.semicolon=h.colon=h.comma=h.at=h.asterisk=h.ampersand=void 0;h.ampersand=38;h.asterisk=42;h.at=64;h.comma=44;h.colon=58;h.semicolon=59;h.openParenthesis=40;h.
closeParenthesis=41;h.openSquare=91;h.closeSquare=93;h.dollar=36;h.tilde=126;h.caret=94;h.plus=43;h.equals=61;h.pipe=124;h.greaterThan=62;h.space=32;h.singleQuote=
39;h.doubleQuote=34;h.slash=47;h.bang=33;h.backslash=92;h.cr=13;h.feed=12;h.newline=10;h.tab=9;h.str=h.singleQuote;h.comment=-1;h.word=-2;h.combinator=-3});var kt=g(Y=>{"use strict";var Cn=Y&&Y.__createBinding||(Object.create?(function(n,t,e,r){r===void 0&&(r=e);var i=Object.getOwnPropertyDescriptor(t,e);(!i||("get"in
i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[e]}}),Object.defineProperty(n,r,i)}):(function(n,t,e,r){r===void 0&&(r=e),
n[r]=t[e]})),Fn=Y&&Y.__setModuleDefault||(Object.create?(function(n,t){Object.defineProperty(n,"default",{enumerable:!0,value:t})}):function(n,t){n.default=t}),
xn=Y&&Y.__importStar||(function(){var n=function(t){return n=Object.getOwnPropertyNames||function(e){var r=[];for(var i in e)Object.prototype.hasOwnProperty.call(
e,i)&&(r[r.length]=i);return r},n(t)};return function(t){if(t&&t.__esModule)return t;var e={};if(t!=null)for(var r=n(t),i=0;i<r.length;i++)r[i]!=="default"&&Cn(
e,t,r[i]);return Fn(e,t),e}})(),le,T;Object.defineProperty(Y,"__esModule",{value:!0});Y.FIELDS=void 0;Y.default=Qn;var f=xn(et()),Rn=(le={},le[f.tab]=!0,le[f.newline]=
!0,le[f.cr]=!0,le[f.feed]=!0,le),Un=(T={},T[f.space]=!0,T[f.tab]=!0,T[f.newline]=!0,T[f.cr]=!0,T[f.feed]=!0,T[f.ampersand]=!0,T[f.asterisk]=!0,T[f.bang]=!0,T[f.
comma]=!0,T[f.colon]=!0,T[f.semicolon]=!0,T[f.openParenthesis]=!0,T[f.closeParenthesis]=!0,T[f.openSquare]=!0,T[f.closeSquare]=!0,T[f.singleQuote]=!0,T[f.doubleQuote]=
!0,T[f.plus]=!0,T[f.pipe]=!0,T[f.tilde]=!0,T[f.greaterThan]=!0,T[f.equals]=!0,T[f.dollar]=!0,T[f.caret]=!0,T[f.slash]=!0,T),tt={},It="0123456789abcdefABCDEF";for(Oe=
0;Oe<It.length;Oe++)tt[It.charCodeAt(Oe)]=!0;var Oe;function Yn(n,t){var e=t,r;do{if(r=n.charCodeAt(e),Un[r])return e-1;r===f.backslash?e=Bn(n,e)+1:e++}while(e<
n.length);return e-1}function Bn(n,t){var e=t,r=n.charCodeAt(e+1);if(!Rn[r])if(tt[r]){var i=0;do e++,i++,r=n.charCodeAt(e+1);while(tt[r]&&i<6);i<6&&r===f.space&&
e++}else e++;return e}Y.FIELDS={TYPE:0,START_LINE:1,START_COL:2,END_LINE:3,END_COL:4,START_POS:5,END_POS:6};function Qn(n){var t=[],e=n.css.valueOf(),r=e.length,
i=-1,s=1,a=0,u=0,o,p,d,b,v,m,N,q,_,j,M,R,k;function U(H,V){if(n.safe)e+=V,_=e.length-1;else throw n.error("Unclosed "+H,s,a-i,a)}for(;a<r;){switch(o=e.charCodeAt(
a),o===f.newline&&(i=a,s+=1),o){case f.space:case f.tab:case f.newline:case f.cr:case f.feed:_=a;do _+=1,o=e.charCodeAt(_),o===f.newline&&(i=_,s+=1);while(o===f.
space||o===f.newline||o===f.tab||o===f.cr||o===f.feed);k=f.space,b=s,d=_-i-1,u=_;break;case f.plus:case f.greaterThan:case f.tilde:case f.pipe:_=a;do _+=1,o=e.charCodeAt(
_);while(o===f.plus||o===f.greaterThan||o===f.tilde||o===f.pipe);k=f.combinator,b=s,d=a-i,u=_;break;case f.asterisk:case f.ampersand:case f.bang:case f.comma:case f.
equals:case f.dollar:case f.caret:case f.openSquare:case f.closeSquare:case f.colon:case f.semicolon:case f.openParenthesis:case f.closeParenthesis:_=a,k=o,b=s,
d=a-i,u=_+1;break;case f.singleQuote:case f.doubleQuote:R=o===f.singleQuote?"'":'"',_=a;do for(v=!1,_=e.indexOf(R,_+1),_===-1&&U("quote",R),m=_;e.charCodeAt(m-1)===
f.backslash;)m-=1,v=!v;while(v);k=f.str,b=s,d=a-i,u=_+1;break;default:o===f.slash&&e.charCodeAt(a+1)===f.asterisk?(_=e.indexOf("*/",a+2)+1,_===0&&U("comment","*\
/"),p=e.slice(a,_+1),q=p.split(`
`),N=q.length-1,N>0?(j=s+N,M=_-q[N].length):(j=s,M=i),k=f.comment,s=j,b=j,d=_-M):o===f.slash?(_=a,k=o,b=s,d=a-i,u=_+1):(_=Yn(e,a),k=f.word,b=s,d=_-i),u=_+1;break}
t.push([k,s,a-i,b,d,a,u]),M&&(i=M,M=null),a=u}return t}});var Ft=g(I=>{"use strict";var Ee=I&&I.__assign||function(){return Ee=Object.assign||function(n){for(var t,e=1,r=arguments.length;e<r;e++){t=arguments[e];for(var i in t)
Object.prototype.hasOwnProperty.call(t,i)&&(n[i]=t[i])}return n},Ee.apply(this,arguments)},Gn=I&&I.__createBinding||(Object.create?(function(n,t,e,r){r===void 0&&
(r=e);var i=Object.getOwnPropertyDescriptor(t,e);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[e]}}),Object.
defineProperty(n,r,i)}):(function(n,t,e,r){r===void 0&&(r=e),n[r]=t[e]})),Wn=I&&I.__setModuleDefault||(Object.create?(function(n,t){Object.defineProperty(n,"def\
ault",{enumerable:!0,value:t})}):function(n,t){n.default=t}),Pe=I&&I.__importStar||(function(){var n=function(t){return n=Object.getOwnPropertyNames||function(e){
var r=[];for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(r[r.length]=i);return r},n(t)};return function(t){if(t&&t.__esModule)return t;var e={};if(t!=
null)for(var r=n(t),i=0;i<r.length;i++)r[i]!=="default"&&Gn(e,t,r[i]);return Wn(e,t),e}})(),At=I&&I.__read||function(n,t){var e=typeof Symbol=="function"&&n[Symbol.
iterator];if(!e)return n;var r=e.call(n),i,s=[],a;try{for(;(t===void 0||t-- >0)&&!(i=r.next()).done;)s.push(i.value)}catch(u){a={error:u}}finally{try{i&&!i.done&&
(e=r.return)&&e.call(r)}finally{if(a)throw a.error}}return s},jt=I&&I.__spreadArray||function(n,t,e){if(e||arguments.length===2)for(var r=0,i=t.length,s;r<i;r++)
(s||!(r in t))&&(s||(s=Array.prototype.slice.call(t,0,r)),s[r]=t[r]);return n.concat(s||Array.prototype.slice.call(t))},C=I&&I.__importDefault||function(n){return n&&
n.__esModule?n:{default:n}},ae,rt;Object.defineProperty(I,"__esModule",{value:!0});var Hn=C(Ce()),nt=C(Fe()),Vn=C(Re()),Lt=C(Ue()),Xn=C(Ye()),Kn=C(Be()),be=C(Qe()),
$n=C(Ge()),Nt=Pe(Ke()),zn=C($e()),it=C(ze()),Jn=C(Je()),Zn=C(Dt()),c=Pe(kt()),l=Pe(et()),qt=Pe(D()),w=fe(),ot=(ae={},ae[l.space]=!0,ae[l.cr]=!0,ae[l.feed]=!0,ae[l.
newline]=!0,ae[l.tab]=!0,ae),ei=Ee(Ee({},ot),(rt={},rt[l.comment]=!0,rt));function Mt(n){return{line:n[c.FIELDS.START_LINE],column:n[c.FIELDS.START_COL]}}function Ct(n){
return{line:n[c.FIELDS.END_LINE],column:n[c.FIELDS.END_COL]}}function ue(n,t,e,r){return{start:{line:n,column:t},end:{line:e,column:r}}}function oe(n){return ue(
n[c.FIELDS.START_LINE],n[c.FIELDS.START_COL],n[c.FIELDS.END_LINE],n[c.FIELDS.END_COL])}function st(n,t){if(n)return ue(n[c.FIELDS.START_LINE],n[c.FIELDS.START_COL],
t[c.FIELDS.END_LINE],t[c.FIELDS.END_COL])}function he(n,t){var e=n[t];if(typeof e=="string")return e.indexOf("\\")!==-1&&((0,w.ensureObject)(n,"raws"),n[t]=(0,w.
unesc)(e),n.raws[t]===void 0&&(n.raws[t]=e)),n}function at(n,t){for(var e=-1,r=[];(e=n.indexOf(t,e+1))!==-1;)r.push(e);return r}function ti(){return Array.from(
new Set(Array.prototype.concat.apply([],arguments)))}var ri=(function(){function n(t,e){e===void 0&&(e={}),this.rule=t,this.options=Object.assign({lossy:!1,safe:!1},
e),this.position=0,this.nestingDepth=0,this.maxNestingDepth=(0,w.resolveMaxNestingDepth)(this.options.maxNestingDepth),this.commentPrefixes=new WeakMap,this.css=
typeof this.rule=="string"?this.rule:this.rule.selector,this.tokens=(0,c.default)({css:this.css,error:this._errorGenerator(),safe:this.options.safe});var r=st(this.
tokens[0],this.tokens[this.tokens.length-1]);this.root=new Hn.default({source:r}),this.root.errorGenerator=this._errorGenerator();var i=new nt.default({source:{
start:{line:1,column:1}},sourceIndex:0});this.root.append(i),this.current=i,this.loop()}return n.prototype._errorGenerator=function(){var t=this;return function(e,r){
return typeof t.rule=="string"?new Error(e):t.rule.error(e,r)}},n.prototype.namespaceSeparatorFollows=function(t,e){for(var r=e;t[r]&&t[r][c.FIELDS.TYPE]===l.space;)
r++;if(!t[r]||this.content(t[r])!=="|"||(r++,t[r]&&t[r][c.FIELDS.TYPE]===l.equals))return!1;for(;t[r]&&t[r][c.FIELDS.TYPE]===l.space;)r++;return!!t[r]},n.prototype.
attribute=function(){var t=[],e=this.currToken;for(this.position++;this.position<this.tokens.length&&this.currToken[c.FIELDS.TYPE]!==l.closeSquare;)t.push(this.
currToken),this.position++;if(!this.currToken)return this.expected("closing square bracket",e[c.FIELDS.START_POS]);if(this.currToken[c.FIELDS.TYPE]!==l.closeSquare)
return this.expected("closing square bracket",this.currToken[c.FIELDS.START_POS]);var r=t.length,i={source:ue(e[1],e[2],this.currToken[3],this.currToken[4]),sourceIndex:e[c.
FIELDS.START_POS]};if(r===1&&!~[l.word].indexOf(t[0][c.FIELDS.TYPE]))return this.expected("attribute",t[0][c.FIELDS.START_POS]);for(var s=0,a="",u="",o=null,p=!1,
d=null;s<r;){var b=t[s],v=this.content(b),m=t[s+1];switch(b[c.FIELDS.TYPE]){case l.space:if(p=!0,this.options.lossy)break;if(d!==null){d+=v;break}if(o==="namesp\
ace"){(0,w.ensureObject)(i,"raws"),i.raws.namespace=(i.raws.namespace||i.namespace)+v;break}if(o){(0,w.ensureObject)(i,"spaces",o);var N=i.spaces[o].after||"";i.
spaces[o].after=N+v;var q=(0,w.getProp)(i,"raws","spaces",o,"after")||null;q&&(i.raws.spaces[o].after=q+v)}else a=a+v,u=u+v;break;case l.asterisk:if(m[c.FIELDS.
TYPE]===l.equals)i.operator=v,o="operator";else if((!i.namespace||o==="namespace"&&!p)&&m){i.namespace=(i.namespace||"")+v;var _=(0,w.getProp)(i,"raws","namespa\
ce")||null;_&&(i.raws.namespace+=v),a&&((0,w.ensureObject)(i,"spaces","attribute"),i.spaces.attribute.before=a,a=""),u&&((0,w.ensureObject)(i,"raws","spaces","a\
ttribute"),i.raws.spaces.attribute.before=u,u=""),o="namespace"}p=!1;break;case l.dollar:if(o==="value"){var j=(0,w.getProp)(i,"raws","value");i.value+="$",j&&(i.
raws.value=j+"$");break}case l.caret:m[c.FIELDS.TYPE]===l.equals&&(i.operator=v,o="operator"),p=!1;break;case l.combinator:if(v==="~"&&m[c.FIELDS.TYPE]===l.equals&&
(i.operator=v,o="operator"),v!=="|"){p=!1;break}m[c.FIELDS.TYPE]===l.equals?(i.operator=v,o="operator"):i.operator||(!i.namespace&&!i.attribute&&(i.namespace=!0),
d=""),p=!1;break;case l.word:if(this.namespaceSeparatorFollows(t,s+1)&&!i.operator&&!i.namespace)i.namespace=v,o="namespace";else if(!i.attribute||o==="attribut\
e"&&!p){a&&((0,w.ensureObject)(i,"spaces","attribute"),i.spaces.attribute.before=a,a=""),u&&((0,w.ensureObject)(i,"raws","spaces","attribute"),i.raws.spaces.attribute.
before=u,u=""),d&&((0,w.ensureObject)(i,"raws"),i.raws.attribute=d+(i.raws.attribute||i.attribute||"")),d=null,i.attribute=(i.attribute||"")+v;var _=(0,w.getProp)(
i,"raws","attribute")||null;_&&(i.raws.attribute+=v),o="attribute"}else if(!i.value&&i.value!==""||o==="value"&&!(p||i.quoteMark)){var M=(0,w.unesc)(v),j=(0,w.getProp)(
i,"raws","value")||"",R=i.value||"";i.value=R+M,i.quoteMark=null,(M!==v||j)&&((0,w.ensureObject)(i,"raws"),i.raws.value=(j||R)+v),o="value"}else{var k=v==="i"||
v==="I";(i.value||i.value==="")&&(i.quoteMark||p)?(i.insensitive=k,(!k||v==="I")&&((0,w.ensureObject)(i,"raws"),i.raws.insensitiveFlag=v),o="insensitive",a&&((0,w.
ensureObject)(i,"spaces","insensitive"),i.spaces.insensitive.before=a,a=""),u&&((0,w.ensureObject)(i,"raws","spaces","insensitive"),i.raws.spaces.insensitive.before=
u,u="")):(i.value||i.value==="")&&(o="value",i.value+=v,i.raws.value&&(i.raws.value+=v))}p=!1;break;case l.str:if(!i.attribute||!i.operator)return this.error("E\
xpected an attribute followed by an operator preceding the string.",{index:b[c.FIELDS.START_POS]});var U=(0,Nt.unescapeValue)(v),H=U.unescaped,V=U.quoteMark;i.value=
H,i.quoteMark=V,o="value",(0,w.ensureObject)(i,"raws"),i.raws.value=v,p=!1;break;case l.equals:if(!i.attribute)return this.expected("attribute",b[c.FIELDS.START_POS],
v);if(i.value)return this.error('Unexpected "=" found; an operator was already defined.',{index:b[c.FIELDS.START_POS]});i.operator=i.operator?i.operator+v:v,o="\
operator",p=!1;break;case l.comment:if(o)if(p||m&&m[c.FIELDS.TYPE]===l.space||o==="insensitive"){var me=(0,w.getProp)(i,"spaces",o,"after")||"",De=(0,w.getProp)(
i,"raws","spaces",o,"after")||me;(0,w.ensureObject)(i,"raws","spaces",o),i.raws.spaces[o].after=De+v}else{var ye=i[o]||"",Qt=(0,w.getProp)(i,"raws",o)||ye;(0,w.
ensureObject)(i,"raws"),i.raws[o]=Qt+v}else u=u+v;break;default:return this.error('Unexpected "'.concat(v,'" found.'),{index:b[c.FIELDS.START_POS]})}s++}he(i,"a\
ttribute"),he(i,"namespace"),this.newNode(new Nt.default(i)),this.position++},n.prototype.parseWhitespaceEquivalentTokens=function(t){t<0&&(t=this.tokens.length);
var e=this.position,r=[],i="",s=void 0;do if(ot[this.currToken[c.FIELDS.TYPE]])this.options.lossy||(i+=this.content());else if(this.currToken[c.FIELDS.TYPE]===l.
comment){var a={};i&&(a.before=i,i=""),s=new Lt.default({value:this.content(),source:oe(this.currToken),sourceIndex:this.currToken[c.FIELDS.START_POS],spaces:a}),
r.push(s)}while(++this.position<t);if(i){if(s)s.spaces.after=i;else if(!this.options.lossy){var u=this.tokens[e],o=this.tokens[this.position-1];r.push(new be.default(
{value:"",source:ue(u[c.FIELDS.START_LINE],u[c.FIELDS.START_COL],o[c.FIELDS.END_LINE],o[c.FIELDS.END_COL]),sourceIndex:u[c.FIELDS.START_POS],spaces:{before:i,after:""}}))}}
return r},n.prototype.convertWhitespaceNodesToSpace=function(t,e){var r=this;e===void 0&&(e=!1);var i="",s="";t.forEach(function(u){var o=r.lossySpace(u.spaces.
before,e),p=r.lossySpace(u.rawSpaceBefore,e);i+=o+r.lossySpace(u.spaces.after,e&&o.length===0),s+=o+u.value+r.lossySpace(u.rawSpaceAfter,e&&p.length===0)}),s===
i&&(s=void 0);var a={space:i,rawSpace:s};return a},n.prototype.isNamedCombinator=function(t){return t===void 0&&(t=this.position),this.tokens[t+0]&&this.tokens[t+
0][c.FIELDS.TYPE]===l.slash&&this.tokens[t+1]&&this.tokens[t+1][c.FIELDS.TYPE]===l.word&&this.tokens[t+2]&&this.tokens[t+2][c.FIELDS.TYPE]===l.slash},n.prototype.
namedCombinator=function(){if(this.isNamedCombinator()){var t=this.content(this.tokens[this.position+1]),e=(0,w.unesc)(t).toLowerCase(),r={};e!==t&&(r.value="/".
concat(t,"/"));var i=new it.default({value:"/".concat(e,"/"),source:ue(this.currToken[c.FIELDS.START_LINE],this.currToken[c.FIELDS.START_COL],this.tokens[this.position+
2][c.FIELDS.END_LINE],this.tokens[this.position+2][c.FIELDS.END_COL]),sourceIndex:this.currToken[c.FIELDS.START_POS],raws:r});return this.position=this.position+
3,i}else this.unexpected()},n.prototype.combinator=function(){var t=this;if(this.content()==="|")return this.namespace();var e=this.locateNextMeaningfulToken(this.
position);if(e<0||this.tokens[e][c.FIELDS.TYPE]===l.comma||this.tokens[e][c.FIELDS.TYPE]===l.closeParenthesis){var r=this.parseWhitespaceEquivalentTokens(e);if(r.
length>0){var i=this.current.last;if(i){var s=this.convertWhitespaceNodesToSpace(r),a=s.space,u=s.rawSpace;u!==void 0&&(i.rawSpaceAfter+=u),i.spaces.after+=a}else
r.forEach(function(q){return t.newNode(q)})}return}var o=this.currToken,p=void 0;e>this.position&&(p=this.parseWhitespaceEquivalentTokens(e));var d;if(this.isNamedCombinator()?
d=this.namedCombinator():this.currToken[c.FIELDS.TYPE]===l.combinator?(d=new it.default({value:this.content(),source:oe(this.currToken),sourceIndex:this.currToken[c.
FIELDS.START_POS]}),this.position++):ot[this.currToken[c.FIELDS.TYPE]]||p||this.unexpected(),d){if(p){var b=this.convertWhitespaceNodesToSpace(p),a=b.space,u=b.
rawSpace;d.spaces.before=a,d.rawSpaceBefore=u}}else{var v=this.convertWhitespaceNodesToSpace(p,!0),a=v.space,u=v.rawSpace;u||(u=a);var m={},N={spaces:{}};a.endsWith(
" ")&&u.endsWith(" ")?(m.before=a.slice(0,a.length-1),N.spaces.before=u.slice(0,u.length-1)):a[0]===" "&&u[0]===" "?(m.after=a.slice(1),N.spaces.after=u.slice(1)):
N.value=u,d=new it.default({value:" ",source:st(o,this.tokens[this.position-1]),sourceIndex:o[c.FIELDS.START_POS],spaces:m,raws:N})}return this.currToken&&this.
currToken[c.FIELDS.TYPE]===l.space&&(d.spaces.after=this.optionalSpace(this.content()),this.position++),this.newNode(d)},n.prototype.flushPendingSpaces=function(){
if(this.spaces){var t=this.current.last;if(t){t.spaces.after+=this.spaces,this.spaces="";return}var e=this.currToken||this.prevToken;this.newNode(new be.default(
{value:"",source:e?oe(e):void 0,sourceIndex:e?e[c.FIELDS.START_POS]:0}))}},n.prototype.comma=function(){if(this.flushPendingSpaces(),this.position===this.tokens.
length-1){this.root.trailingComma=!0,this.position++;return}this.current._inferEndPosition();var t=new nt.default({source:{start:Mt(this.tokens[this.position+1])},
sourceIndex:this.tokens[this.position+1][c.FIELDS.START_POS]});this.current.parent.append(t),this.current=t,this.position++},n.prototype.comment=function(){var t=this.
currToken;this.newNode(new Lt.default({value:this.content(),source:oe(t),sourceIndex:t[c.FIELDS.START_POS]})),this.position++},n.prototype.error=function(t,e){throw this.
root.error(t,e)},n.prototype.missingBackslash=function(){return this.error("Expected a backslash preceding the semicolon.",{index:this.currToken[c.FIELDS.START_POS]})},
n.prototype.missingParenthesis=function(){return this.expected("opening parenthesis",this.currToken[c.FIELDS.START_POS])},n.prototype.missingSquareBracket=function(){
return this.expected("opening square bracket",this.currToken[c.FIELDS.START_POS])},n.prototype.unexpected=function(){return this.error("Unexpected '".concat(this.
content(),"'. Escaping special characters with \\ may help."),this.currToken[c.FIELDS.START_POS])},n.prototype.unexpectedPipe=function(){return this.error("Unex\
pected '|'.",this.currToken[c.FIELDS.START_POS])},n.prototype.namespace=function(){var t=this.prevToken,e=t&&(t[c.FIELDS.TYPE]===l.word||t[c.FIELDS.TYPE]===l.asterisk||
t[c.FIELDS.TYPE]===l.ampersand)?this.content(t):!0;if(!this.nextToken)return this.unexpectedPipe();if(this.nextToken[c.FIELDS.TYPE]===l.word)return this.position++,
this.word(e);if(this.nextToken[c.FIELDS.TYPE]===l.asterisk)return this.position++,this.universal(e);this.unexpectedPipe()},n.prototype.nesting=function(){if(this.
nextToken){var t=this.content(this.nextToken);if(t==="|"){this.position++;return}}var e=this.currToken;this.newNode(new Jn.default({value:this.content(),source:oe(
e),sourceIndex:e[c.FIELDS.START_POS]})),this.position++},n.prototype.parentheses=function(){var t=this.current.last,e=1,r=this.currToken;if(this.position++,t&&t.
type===qt.PSEUDO){var i=new nt.default({source:{start:Mt(this.tokens[this.position])},sourceIndex:this.tokens[this.position][c.FIELDS.START_POS]}),s=this.current;
t.append(i),this.current=i,this.nestingDepth++;try{for(this.nestingDepth>this.maxNestingDepth&&this.error("Cannot parse selector: nesting depth exceeds the maxi\
mum of ".concat(this.maxNestingDepth,"."),{index:this.currToken[c.FIELDS.START_POS]});this.position<this.tokens.length&&e;)this.currToken[c.FIELDS.TYPE]===l.openParenthesis&&
e++,this.currToken[c.FIELDS.TYPE]===l.closeParenthesis&&e--,e?this.parse():(this.flushPendingSpaces(),this.current.source.end=Ct(this.currToken),this.current.parent.
source.end=Ct(this.currToken),this.position++)}finally{this.nestingDepth--}this.current=s}else{for(var a=this.currToken,u="(",o=void 0;;){for(;this.position<this.
tokens.length&&e;)this.currToken[c.FIELDS.TYPE]===l.openParenthesis&&e++,this.currToken[c.FIELDS.TYPE]===l.closeParenthesis&&e--,o=this.currToken,u+=this.parseParenthesisToken(
this.currToken),this.position++;if(e||!t||!this.currToken||this.currToken[c.FIELDS.TYPE]!==l.openParenthesis)break;r=this.currToken,u+="(",e=1,this.position++}t?
t.appendToPropertyAndEscape("value",u,u):this.newNode(new be.default({value:u,source:ue(a[c.FIELDS.START_LINE],a[c.FIELDS.START_COL],o[c.FIELDS.END_LINE],o[c.FIELDS.
END_COL]),sourceIndex:a[c.FIELDS.START_POS]}))}if(e)return this.expected("closing parenthesis",(this.currToken||r)[c.FIELDS.START_POS])},n.prototype.pseudo=function(){
for(var t=this,e="",r=this.currToken;this.currToken&&this.currToken[c.FIELDS.TYPE]===l.colon;)e+=this.content(),this.position++;if(!this.currToken)return this.expected(
["pseudo-class","pseudo-element"],this.position-1);if(this.currToken[c.FIELDS.TYPE]===l.word)this.splitWord(!1,function(i,s){e+=i,t.newNode(new $n.default({value:e,
source:st(r,t.currToken),sourceIndex:r[c.FIELDS.START_POS]})),s>1&&t.nextToken&&t.nextToken[c.FIELDS.TYPE]===l.openParenthesis&&t.error("Misplaced parenthesis.",
{index:t.nextToken[c.FIELDS.START_POS]})});else return this.expected(["pseudo-class","pseudo-element"],this.currToken[c.FIELDS.START_POS])},n.prototype.currentHasOnlyComments=
function(){for(var t=this.current.nodes,e=this.commentPrefixes.get(this.current)||0;e<t.length&&t[e].type===qt.COMMENT;)e++;return this.commentPrefixes.set(this.
current,e),e===t.length},n.prototype.space=function(){var t=this.content();this.position===0||this.prevToken[c.FIELDS.TYPE]===l.comma||this.prevToken[c.FIELDS.TYPE]===
l.openParenthesis||this.currentHasOnlyComments()?(this.spaces=this.optionalSpace(t),this.position++):this.position===this.tokens.length-1||this.nextToken[c.FIELDS.
TYPE]===l.comma||this.nextToken[c.FIELDS.TYPE]===l.closeParenthesis?(this.current.last.spaces.after=this.optionalSpace(t),this.position++):this.combinator()},n.
prototype.string=function(){var t=this.currToken;this.newNode(new be.default({value:this.content(),source:oe(t),sourceIndex:t[c.FIELDS.START_POS]})),this.position++},
n.prototype.universal=function(t){var e=this.nextToken;if(e&&this.content(e)==="|")return this.position++,this.namespace();var r=this.currToken;this.newNode(new zn.
default({value:this.content(),source:oe(r),sourceIndex:r[c.FIELDS.START_POS]}),t),this.position++},n.prototype.splitWord=function(t,e){for(var r=this,i=this.nextToken,
s=this.content();i&&~[l.dollar,l.caret,l.equals,l.word].indexOf(i[c.FIELDS.TYPE]);){this.position++;var a=this.content();if(s+=a,a.lastIndexOf("\\")===a.length-
1){var u=this.nextToken;u&&u[c.FIELDS.TYPE]===l.space&&(s+=this.requiredSpace(this.content(u)),this.position++)}i=this.nextToken}var o=/^\d+\.\d+%$/.test(s),p=o?
[]:at(s,".").filter(function(_){return s[_-1]!=="\\"}),d=at(s,"#").filter(function(_){return s[_-1]!=="\\"}),b=at(s,"#{");if(b.length){var v=new Set(b);d=d.filter(
function(_){return!v.has(_)})}var m=new Set(p),N=new Set(d),q=(0,Zn.default)(ti(jt(jt([0],At(p),!1),At(d),!1)));q.forEach(function(_,j){var M=q[j+1]||s.length,R=s.
slice(_,M);if(j===0&&e)return e.call(r,R,q.length);var k,U=r.currToken,H=U[c.FIELDS.START_POS]+q[j],V=ue(U[1],U[2]+_,U[3],U[2]+(M-1));if(m.has(_)){var me={value:R.
slice(1),source:V,sourceIndex:H};k=new Vn.default(he(me,"value"))}else if(N.has(_)){var De={value:R.slice(1),source:V,sourceIndex:H};k=new Xn.default(he(De,"val\
ue"))}else{var ye={value:R,source:V,sourceIndex:H};he(ye,"value"),k=new Kn.default(ye)}r.newNode(k,t),t=null}),this.position++},n.prototype.word=function(t){var e=this.
nextToken;return e&&this.content(e)==="|"?(this.position++,this.namespace()):this.splitWord(t)},n.prototype.loop=function(){for(;this.position<this.tokens.length;)
this.parse(!0);return this.flushPendingSpaces(),this.current._inferEndPosition(),this.root},n.prototype.parse=function(t){switch(this.currToken[c.FIELDS.TYPE]){case l.
space:this.space();break;case l.comment:this.comment();break;case l.openParenthesis:this.parentheses();break;case l.closeParenthesis:t&&this.missingParenthesis();
break;case l.openSquare:this.attribute();break;case l.dollar:case l.caret:case l.equals:case l.word:this.word();break;case l.colon:this.pseudo();break;case l.comma:
this.comma();break;case l.asterisk:this.universal();break;case l.ampersand:this.nesting();break;case l.slash:case l.combinator:this.combinator();break;case l.str:
this.string();break;case l.closeSquare:this.missingSquareBracket();case l.semicolon:this.missingBackslash();default:this.unexpected()}},n.prototype.expected=function(t,e,r){
if(Array.isArray(t)){var i=t.pop();t="".concat(t.join(", ")," or ").concat(i)}var s=/^[aeiou]/.test(t[0])?"an":"a";return r?this.error("Expected ".concat(s," ").
concat(t,', found "').concat(r,'" instead.'),{index:e}):this.error("Expected ".concat(s," ").concat(t,"."),{index:e})},n.prototype.requiredSpace=function(t){return this.
options.lossy?" ":t},n.prototype.optionalSpace=function(t){return this.options.lossy?"":t},n.prototype.lossySpace=function(t,e){return this.options.lossy?e?" ":
"":t},n.prototype.parseParenthesisToken=function(t){var e=this.content(t);return t[c.FIELDS.TYPE]===l.space?this.requiredSpace(e):e},n.prototype.newNode=function(t,e){
return e&&(/^ +$/.test(e)&&(this.options.lossy||(this.spaces=(this.spaces||"")+e),e=!0),t.namespace=e,he(t,"namespace")),this.spaces&&(t.spaces.before=this.spaces,
this.spaces=""),this.current.append(t)},n.prototype.content=function(t){return t===void 0&&(t=this.currToken),this.css.slice(t[c.FIELDS.START_POS],t[c.FIELDS.END_POS])},
Object.defineProperty(n.prototype,"currToken",{get:function(){return this.tokens[this.position]},enumerable:!1,configurable:!0}),Object.defineProperty(n.prototype,
"nextToken",{get:function(){return this.tokens[this.position+1]},enumerable:!1,configurable:!0}),Object.defineProperty(n.prototype,"prevToken",{get:function(){return this.
tokens[this.position-1]},enumerable:!1,configurable:!0}),n.prototype.locateNextMeaningfulToken=function(t){t===void 0&&(t=this.position+1);for(var e=t;e<this.tokens.
length;)if(ei[this.tokens[e][c.FIELDS.TYPE]]){e++;continue}else return e;return-1},n})();I.default=ri});var xt=g(de=>{"use strict";var ni=de&&de.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(de,"__esModule",{value:!0});var ii=ni(
Ft()),si=(function(){function n(t,e){this.func=t||function(){},this.funcRes=null,this.options=e}return n.prototype._shouldUpdateSelector=function(t,e){e===void 0&&
(e={});var r=Object.assign({},this.options,e);return r.updateSelector===!1?!1:typeof t!="string"},n.prototype._isLossy=function(t){t===void 0&&(t={});var e=Object.
assign({},this.options,t);return e.lossless===!1},n.prototype._root=function(t,e){e===void 0&&(e={});var r=new ii.default(t,this._parseOptions(e));return r.root},
n.prototype._parseOptions=function(t){var e=Object.assign({},this.options,t);return{lossy:this._isLossy(e),maxNestingDepth:e.maxNestingDepth}},n.prototype._stringifyOptions=
function(t){var e=Object.assign({},this.options,t);return{maxNestingDepth:e.maxNestingDepth}},n.prototype._run=function(t,e){var r=this;return e===void 0&&(e={}),
new Promise(function(i,s){try{var a=r._root(t,e);Promise.resolve(r.func(a)).then(function(u){var o=void 0;return r._shouldUpdateSelector(t,e)&&(o=a.toString(r._stringifyOptions(
e)),t.selector=o),{transform:u,root:a,string:o}}).then(i,s)}catch(u){s(u);return}})},n.prototype._runSync=function(t,e){e===void 0&&(e={});var r=this._root(t,e),
i=this.func(r);if(i&&typeof i.then=="function")throw new Error("Selector processor returned a promise to a synchronous call.");var s=void 0;return e.updateSelector&&
typeof t!="string"&&(s=r.toString(this._stringifyOptions(e)),t.selector=s),{transform:i,root:r,string:s}},n.prototype.ast=function(t,e){return this._run(t,e).then(
function(r){return r.root})},n.prototype.astSync=function(t,e){return this._runSync(t,e).root},n.prototype.transform=function(t,e){return this._run(t,e).then(function(r){
return r.transform})},n.prototype.transformSync=function(t,e){return this._runSync(t,e).transform},n.prototype.process=function(t,e){var r=this;return this._run(
t,e).then(function(i){return i.string||i.root.toString(r._stringifyOptions(e))})},n.prototype.processSync=function(t,e){var r=this._runSync(t,e);return r.string||
r.root.toString(this._stringifyOptions(e))},n})();de.default=si});var Rt=g(S=>{"use strict";var F=S&&S.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(S,"__esModule",{value:!0});S.universal=
S.tag=S.string=S.selector=S.root=S.pseudo=S.nesting=S.id=S.comment=S.combinator=S.className=S.attribute=void 0;var ai=F(Ke()),oi=F(Re()),ui=F(ze()),ci=F(Ue()),fi=F(
Ye()),li=F(Je()),hi=F(Ge()),pi=F(Ce()),vi=F(Fe()),_i=F(Qe()),di=F(Be()),yi=F($e()),gi=function(n){return new ai.default(n)};S.attribute=gi;var Si=function(n){return new oi.
default(n)};S.className=Si;var Ti=function(n){return new ui.default(n)};S.combinator=Ti;var wi=function(n){return new ci.default(n)};S.comment=wi;var Oi=function(n){
return new fi.default(n)};S.id=Oi;var bi=function(n){return new li.default(n)};S.nesting=bi;var Ei=function(n){return new hi.default(n)};S.pseudo=Ei;var Pi=function(n){
return new pi.default(n)};S.root=Pi;var mi=function(n){return new vi.default(n)};S.selector=mi;var Di=function(n){return new _i.default(n)};S.string=Di;var Ii=function(n){
return new di.default(n)};S.tag=Ii;var ki=function(n){return new yi.default(n)};S.universal=ki});var Yt=g(y=>{"use strict";var L;Object.defineProperty(y,"__esModule",{value:!0});y.isUniversal=y.isTag=y.isString=y.isSelector=y.isRoot=y.isPseudo=y.isNesting=y.
isIdentifier=y.isComment=y.isCombinator=y.isClassName=y.isAttribute=void 0;y.isNode=ut;y.isPseudoElement=Ut;y.isPseudoClass=ji;y.isContainer=Li;y.isNamespace=Ni;
var E=D(),Ai=(L={},L[E.ATTRIBUTE]=!0,L[E.CLASS]=!0,L[E.COMBINATOR]=!0,L[E.COMMENT]=!0,L[E.ID]=!0,L[E.NESTING]=!0,L[E.PSEUDO]=!0,L[E.ROOT]=!0,L[E.SELECTOR]=!0,L[E.
STRING]=!0,L[E.TAG]=!0,L[E.UNIVERSAL]=!0,L);function ut(n){return typeof n=="object"&&Ai[n.type]}function x(n,t){return ut(t)&&t.type===n}y.isAttribute=x.bind(null,
E.ATTRIBUTE);y.isClassName=x.bind(null,E.CLASS);y.isCombinator=x.bind(null,E.COMBINATOR);y.isComment=x.bind(null,E.COMMENT);y.isIdentifier=x.bind(null,E.ID);y.isNesting=
x.bind(null,E.NESTING);y.isPseudo=x.bind(null,E.PSEUDO);y.isRoot=x.bind(null,E.ROOT);y.isSelector=x.bind(null,E.SELECTOR);y.isString=x.bind(null,E.STRING);y.isTag=
x.bind(null,E.TAG);y.isUniversal=x.bind(null,E.UNIVERSAL);function Ut(n){return(0,y.isPseudo)(n)&&n.value&&(n.value.startsWith("::")||n.value.toLowerCase()===":\
before"||n.value.toLowerCase()===":after"||n.value.toLowerCase()===":first-letter"||n.value.toLowerCase()===":first-line")}function ji(n){return(0,y.isPseudo)(n)&&
!Ut(n)}function Li(n){return!!(ut(n)&&n.walk)}function Ni(n){return(0,y.isAttribute)(n)||(0,y.isTag)(n)}});var Bt=g(G=>{"use strict";var qi=G&&G.__createBinding||(Object.create?(function(n,t,e,r){r===void 0&&(r=e);var i=Object.getOwnPropertyDescriptor(t,e);(!i||("get"in
i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[e]}}),Object.defineProperty(n,r,i)}):(function(n,t,e,r){r===void 0&&(r=e),
n[r]=t[e]})),ct=G&&G.__exportStar||function(n,t){for(var e in n)e!=="default"&&!Object.prototype.hasOwnProperty.call(t,e)&&qi(t,n,e)};Object.defineProperty(G,"_\
_esModule",{value:!0});ct(D(),G);ct(Rt(),G);ct(Yt(),G)});var Mi=exports&&exports.__createBinding||(Object.create?(function(n,t,e,r){r===void 0&&(r=e);var i=Object.getOwnPropertyDescriptor(t,e);(!i||("get"in i?!t.__esModule:
i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[e]}}),Object.defineProperty(n,r,i)}):(function(n,t,e,r){r===void 0&&(r=e),n[r]=t[e]})),Ci=exports&&
exports.__setModuleDefault||(Object.create?(function(n,t){Object.defineProperty(n,"default",{enumerable:!0,value:t})}):function(n,t){n.default=t}),Fi=exports&&exports.
__importStar||(function(){var n=function(t){return n=Object.getOwnPropertyNames||function(e){var r=[];for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&
(r[r.length]=i);return r},n(t)};return function(t){if(t&&t.__esModule)return t;var e={};if(t!=null)for(var r=n(t),i=0;i<r.length;i++)r[i]!=="default"&&Mi(e,t,r[i]);
return Ci(e,t),e}})(),xi=exports&&exports.__importDefault||function(n){return n&&n.__esModule?n:{default:n}},Ri=xi(xt()),Ui=Fi(Bt()),ft=function(n){return new Ri.
default(n)};Object.assign(ft,Ui);delete ft.__esModule;module.exports=ft;
