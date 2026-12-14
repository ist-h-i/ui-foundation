var xt=Object.defineProperty;var Dn=Object.getOwnPropertyDescriptor;var Rn=Object.getOwnPropertyNames;var _n=Object.prototype.hasOwnProperty;var Mn=(e,r)=>{for(var n in r)xt(e,n,{get:r[n],enumerable:!0})},Bn=(e,r,n,t)=>{if(r&&typeof r=="object"||typeof r=="function")for(let a of Rn(r))!_n.call(e,a)&&
a!==n&&xt(e,a,{get:()=>r[a],enumerable:!(t=Dn(r,a))||t.enumerable});return e};var Ln=e=>Bn(xt({},"__esModule",{value:!0}),e);var ul={};Mn(ul,{Features:()=>Wn,Polyfills:()=>Nn,__unstable__loadDesignSystem:()=>ll,compile:()=>ol,compileAst:()=>Un,default:()=>sl});module.exports=Ln(ul);var He={inherit:"inherit",current:"currentcolor",transparent:"transparent",black:"#000",white:"#fff",slate:{50:"oklch(98.4% 0.003 247.858)",100:"oklch(96.8% 0.0\
07 247.896)",200:"oklch(92.9% 0.013 255.508)",300:"oklch(86.9% 0.022 252.894)",400:"oklch(70.4% 0.04 256.788)",500:"oklch(55.4% 0.046 257.417)",600:"oklch(44.6%\
 0.043 257.281)",700:"oklch(37.2% 0.044 257.287)",800:"oklch(27.9% 0.041 260.031)",900:"oklch(20.8% 0.042 265.755)",950:"oklch(12.9% 0.042 264.695)"},gray:{50:"\
oklch(98.5% 0.002 247.839)",100:"oklch(96.7% 0.003 264.542)",200:"oklch(92.8% 0.006 264.531)",300:"oklch(87.2% 0.01 258.338)",400:"oklch(70.7% 0.022 261.325)",500:"\
oklch(55.1% 0.027 264.364)",600:"oklch(44.6% 0.03 256.802)",700:"oklch(37.3% 0.034 259.733)",800:"oklch(27.8% 0.033 256.848)",900:"oklch(21% 0.034 264.665)",950:"\
oklch(13% 0.028 261.692)"},zinc:{50:"oklch(98.5% 0 0)",100:"oklch(96.7% 0.001 286.375)",200:"oklch(92% 0.004 286.32)",300:"oklch(87.1% 0.006 286.286)",400:"oklc\
h(70.5% 0.015 286.067)",500:"oklch(55.2% 0.016 285.938)",600:"oklch(44.2% 0.017 285.786)",700:"oklch(37% 0.013 285.805)",800:"oklch(27.4% 0.006 286.033)",900:"o\
klch(21% 0.006 285.885)",950:"oklch(14.1% 0.005 285.823)"},neutral:{50:"oklch(98.5% 0 0)",100:"oklch(97% 0 0)",200:"oklch(92.2% 0 0)",300:"oklch(87% 0 0)",400:"\
oklch(70.8% 0 0)",500:"oklch(55.6% 0 0)",600:"oklch(43.9% 0 0)",700:"oklch(37.1% 0 0)",800:"oklch(26.9% 0 0)",900:"oklch(20.5% 0 0)",950:"oklch(14.5% 0 0)"},stone:{
50:"oklch(98.5% 0.001 106.423)",100:"oklch(97% 0.001 106.424)",200:"oklch(92.3% 0.003 48.717)",300:"oklch(86.9% 0.005 56.366)",400:"oklch(70.9% 0.01 56.259)",500:"\
oklch(55.3% 0.013 58.071)",600:"oklch(44.4% 0.011 73.639)",700:"oklch(37.4% 0.01 67.558)",800:"oklch(26.8% 0.007 34.298)",900:"oklch(21.6% 0.006 56.043)",950:"o\
klch(14.7% 0.004 49.25)"},mauve:{50:"oklch(98.5% 0 0)",100:"oklch(96% 0.003 325.6)",200:"oklch(92.2% 0.005 325.62)",300:"oklch(86.5% 0.012 325.68)",400:"oklch(7\
1.1% 0.019 323.02)",500:"oklch(54.2% 0.034 322.5)",600:"oklch(43.5% 0.029 321.78)",700:"oklch(36.4% 0.029 323.89)",800:"oklch(26.3% 0.024 320.12)",900:"oklch(21\
.2% 0.019 322.12)",950:"oklch(14.5% 0.008 326)"},olive:{50:"oklch(98.8% 0.003 106.5)",100:"oklch(96.6% 0.005 106.5)",200:"oklch(93% 0.007 106.5)",300:"oklch(88%\
 0.011 106.6)",400:"oklch(73.7% 0.021 106.9)",500:"oklch(58% 0.031 107.3)",600:"oklch(46.6% 0.025 107.3)",700:"oklch(39.4% 0.023 107.4)",800:"oklch(28.6% 0.016 \
107.4)",900:"oklch(22.8% 0.013 107.4)",950:"oklch(15.3% 0.006 107.1)"},mist:{50:"oklch(98.7% 0.002 197.1)",100:"oklch(96.3% 0.002 197.1)",200:"oklch(92.5% 0.005\
 214.3)",300:"oklch(87.2% 0.007 219.6)",400:"oklch(72.3% 0.014 214.4)",500:"oklch(56% 0.021 213.5)",600:"oklch(45% 0.017 213.2)",700:"oklch(37.8% 0.015 216)",800:"\
oklch(27.5% 0.011 216.9)",900:"oklch(21.8% 0.008 223.9)",950:"oklch(14.8% 0.004 228.8)"},taupe:{50:"oklch(98.6% 0.002 67.8)",100:"oklch(96% 0.002 17.2)",200:"ok\
lch(92.2% 0.005 34.3)",300:"oklch(86.8% 0.007 39.5)",400:"oklch(71.4% 0.014 41.2)",500:"oklch(54.7% 0.021 43.1)",600:"oklch(43.8% 0.017 39.3)",700:"oklch(36.7% \
0.016 35.7)",800:"oklch(26.8% 0.011 36.5)",900:"oklch(21.4% 0.009 43.1)",950:"oklch(14.7% 0.004 49.3)"},red:{50:"oklch(97.1% 0.013 17.38)",100:"oklch(93.6% 0.03\
2 17.717)",200:"oklch(88.5% 0.062 18.334)",300:"oklch(80.8% 0.114 19.571)",400:"oklch(70.4% 0.191 22.216)",500:"oklch(63.7% 0.237 25.331)",600:"oklch(57.7% 0.24\
5 27.325)",700:"oklch(50.5% 0.213 27.518)",800:"oklch(44.4% 0.177 26.899)",900:"oklch(39.6% 0.141 25.723)",950:"oklch(25.8% 0.092 26.042)"},orange:{50:"oklch(98\
% 0.016 73.684)",100:"oklch(95.4% 0.038 75.164)",200:"oklch(90.1% 0.076 70.697)",300:"oklch(83.7% 0.128 66.29)",400:"oklch(75% 0.183 55.934)",500:"oklch(70.5% 0\
.213 47.604)",600:"oklch(64.6% 0.222 41.116)",700:"oklch(55.3% 0.195 38.402)",800:"oklch(47% 0.157 37.304)",900:"oklch(40.8% 0.123 38.172)",950:"oklch(26.6% 0.0\
79 36.259)"},amber:{50:"oklch(98.7% 0.022 95.277)",100:"oklch(96.2% 0.059 95.617)",200:"oklch(92.4% 0.12 95.746)",300:"oklch(87.9% 0.169 91.605)",400:"oklch(82.\
8% 0.189 84.429)",500:"oklch(76.9% 0.188 70.08)",600:"oklch(66.6% 0.179 58.318)",700:"oklch(55.5% 0.163 48.998)",800:"oklch(47.3% 0.137 46.201)",900:"oklch(41.4\
% 0.112 45.904)",950:"oklch(27.9% 0.077 45.635)"},yellow:{50:"oklch(98.7% 0.026 102.212)",100:"oklch(97.3% 0.071 103.193)",200:"oklch(94.5% 0.129 101.54)",300:"\
oklch(90.5% 0.182 98.111)",400:"oklch(85.2% 0.199 91.936)",500:"oklch(79.5% 0.184 86.047)",600:"oklch(68.1% 0.162 75.834)",700:"oklch(55.4% 0.135 66.442)",800:"\
oklch(47.6% 0.114 61.907)",900:"oklch(42.1% 0.095 57.708)",950:"oklch(28.6% 0.066 53.813)"},lime:{50:"oklch(98.6% 0.031 120.757)",100:"oklch(96.7% 0.067 122.328\
)",200:"oklch(93.8% 0.127 124.321)",300:"oklch(89.7% 0.196 126.665)",400:"oklch(84.1% 0.238 128.85)",500:"oklch(76.8% 0.233 130.85)",600:"oklch(64.8% 0.2 131.68\
4)",700:"oklch(53.2% 0.157 131.589)",800:"oklch(45.3% 0.124 130.933)",900:"oklch(40.5% 0.101 131.063)",950:"oklch(27.4% 0.072 132.109)"},green:{50:"oklch(98.2% \
0.018 155.826)",100:"oklch(96.2% 0.044 156.743)",200:"oklch(92.5% 0.084 155.995)",300:"oklch(87.1% 0.15 154.449)",400:"oklch(79.2% 0.209 151.711)",500:"oklch(72\
.3% 0.219 149.579)",600:"oklch(62.7% 0.194 149.214)",700:"oklch(52.7% 0.154 150.069)",800:"oklch(44.8% 0.119 151.328)",900:"oklch(39.3% 0.095 152.535)",950:"okl\
ch(26.6% 0.065 152.934)"},emerald:{50:"oklch(97.9% 0.021 166.113)",100:"oklch(95% 0.052 163.051)",200:"oklch(90.5% 0.093 164.15)",300:"oklch(84.5% 0.143 164.978\
)",400:"oklch(76.5% 0.177 163.223)",500:"oklch(69.6% 0.17 162.48)",600:"oklch(59.6% 0.145 163.225)",700:"oklch(50.8% 0.118 165.612)",800:"oklch(43.2% 0.095 166.\
913)",900:"oklch(37.8% 0.077 168.94)",950:"oklch(26.2% 0.051 172.552)"},teal:{50:"oklch(98.4% 0.014 180.72)",100:"oklch(95.3% 0.051 180.801)",200:"oklch(91% 0.0\
96 180.426)",300:"oklch(85.5% 0.138 181.071)",400:"oklch(77.7% 0.152 181.912)",500:"oklch(70.4% 0.14 182.503)",600:"oklch(60% 0.118 184.704)",700:"oklch(51.1% 0\
.096 186.391)",800:"oklch(43.7% 0.078 188.216)",900:"oklch(38.6% 0.063 188.416)",950:"oklch(27.7% 0.046 192.524)"},cyan:{50:"oklch(98.4% 0.019 200.873)",100:"ok\
lch(95.6% 0.045 203.388)",200:"oklch(91.7% 0.08 205.041)",300:"oklch(86.5% 0.127 207.078)",400:"oklch(78.9% 0.154 211.53)",500:"oklch(71.5% 0.143 215.221)",600:"\
oklch(60.9% 0.126 221.723)",700:"oklch(52% 0.105 223.128)",800:"oklch(45% 0.085 224.283)",900:"oklch(39.8% 0.07 227.392)",950:"oklch(30.2% 0.056 229.695)"},sky:{
50:"oklch(97.7% 0.013 236.62)",100:"oklch(95.1% 0.026 236.824)",200:"oklch(90.1% 0.058 230.902)",300:"oklch(82.8% 0.111 230.318)",400:"oklch(74.6% 0.16 232.661)",
500:"oklch(68.5% 0.169 237.323)",600:"oklch(58.8% 0.158 241.966)",700:"oklch(50% 0.134 242.749)",800:"oklch(44.3% 0.11 240.79)",900:"oklch(39.1% 0.09 240.876)",
950:"oklch(29.3% 0.066 243.157)"},blue:{50:"oklch(97% 0.014 254.604)",100:"oklch(93.2% 0.032 255.585)",200:"oklch(88.2% 0.059 254.128)",300:"oklch(80.9% 0.105 2\
51.813)",400:"oklch(70.7% 0.165 254.624)",500:"oklch(62.3% 0.214 259.815)",600:"oklch(54.6% 0.245 262.881)",700:"oklch(48.8% 0.243 264.376)",800:"oklch(42.4% 0.\
199 265.638)",900:"oklch(37.9% 0.146 265.522)",950:"oklch(28.2% 0.091 267.935)"},indigo:{50:"oklch(96.2% 0.018 272.314)",100:"oklch(93% 0.034 272.788)",200:"okl\
ch(87% 0.065 274.039)",300:"oklch(78.5% 0.115 274.713)",400:"oklch(67.3% 0.182 276.935)",500:"oklch(58.5% 0.233 277.117)",600:"oklch(51.1% 0.262 276.966)",700:"\
oklch(45.7% 0.24 277.023)",800:"oklch(39.8% 0.195 277.366)",900:"oklch(35.9% 0.144 278.697)",950:"oklch(25.7% 0.09 281.288)"},violet:{50:"oklch(96.9% 0.016 293.\
756)",100:"oklch(94.3% 0.029 294.588)",200:"oklch(89.4% 0.057 293.283)",300:"oklch(81.1% 0.111 293.571)",400:"oklch(70.2% 0.183 293.541)",500:"oklch(60.6% 0.25 \
292.717)",600:"oklch(54.1% 0.281 293.009)",700:"oklch(49.1% 0.27 292.581)",800:"oklch(43.2% 0.232 292.759)",900:"oklch(38% 0.189 293.745)",950:"oklch(28.3% 0.14\
1 291.089)"},purple:{50:"oklch(97.7% 0.014 308.299)",100:"oklch(94.6% 0.033 307.174)",200:"oklch(90.2% 0.063 306.703)",300:"oklch(82.7% 0.119 306.383)",400:"okl\
ch(71.4% 0.203 305.504)",500:"oklch(62.7% 0.265 303.9)",600:"oklch(55.8% 0.288 302.321)",700:"oklch(49.6% 0.265 301.924)",800:"oklch(43.8% 0.218 303.724)",900:"\
oklch(38.1% 0.176 304.987)",950:"oklch(29.1% 0.149 302.717)"},fuchsia:{50:"oklch(97.7% 0.017 320.058)",100:"oklch(95.2% 0.037 318.852)",200:"oklch(90.3% 0.076 3\
19.62)",300:"oklch(83.3% 0.145 321.434)",400:"oklch(74% 0.238 322.16)",500:"oklch(66.7% 0.295 322.15)",600:"oklch(59.1% 0.293 322.896)",700:"oklch(51.8% 0.253 3\
23.949)",800:"oklch(45.2% 0.211 324.591)",900:"oklch(40.1% 0.17 325.612)",950:"oklch(29.3% 0.136 325.661)"},pink:{50:"oklch(97.1% 0.014 343.198)",100:"oklch(94.\
8% 0.028 342.258)",200:"oklch(89.9% 0.061 343.231)",300:"oklch(82.3% 0.12 346.018)",400:"oklch(71.8% 0.202 349.761)",500:"oklch(65.6% 0.241 354.308)",600:"oklch\
(59.2% 0.249 0.584)",700:"oklch(52.5% 0.223 3.958)",800:"oklch(45.9% 0.187 3.815)",900:"oklch(40.8% 0.153 2.432)",950:"oklch(28.4% 0.109 3.907)"},rose:{50:"oklc\
h(96.9% 0.015 12.422)",100:"oklch(94.1% 0.03 12.58)",200:"oklch(89.2% 0.058 10.001)",300:"oklch(81% 0.117 11.638)",400:"oklch(71.2% 0.194 13.428)",500:"oklch(64\
.5% 0.246 16.439)",600:"oklch(58.6% 0.253 17.585)",700:"oklch(51.4% 0.222 16.935)",800:"oklch(45.5% 0.188 13.697)",900:"oklch(41% 0.159 10.272)",950:"oklch(27.1\
% 0.105 12.094)"}};var In=new Set(["black","silver","gray","white","maroon","red","purple","fuchsia","green","lime","olive","yellow","navy","blue","teal","aqua","aliceblue","antiq\
uewhite","aqua","aquamarine","azure","beige","bisque","black","blanchedalmond","blue","blueviolet","brown","burlywood","cadetblue","chartreuse","chocolate","cor\
al","cornflowerblue","cornsilk","crimson","cyan","darkblue","darkcyan","darkgoldenrod","darkgray","darkgreen","darkgrey","darkkhaki","darkmagenta","darkolivegre\
en","darkorange","darkorchid","darkred","darksalmon","darkseagreen","darkslateblue","darkslategray","darkslategrey","darkturquoise","darkviolet","deeppink","dee\
pskyblue","dimgray","dimgrey","dodgerblue","firebrick","floralwhite","forestgreen","fuchsia","gainsboro","ghostwhite","gold","goldenrod","gray","green","greenye\
llow","grey","honeydew","hotpink","indianred","indigo","ivory","khaki","lavender","lavenderblush","lawngreen","lemonchiffon","lightblue","lightcoral","lightcyan",
"lightgoldenrodyellow","lightgray","lightgreen","lightgrey","lightpink","lightsalmon","lightseagreen","lightskyblue","lightslategray","lightslategrey","lightste\
elblue","lightyellow","lime","limegreen","linen","magenta","maroon","mediumaquamarine","mediumblue","mediumorchid","mediumpurple","mediumseagreen","mediumslateb\
lue","mediumspringgreen","mediumturquoise","mediumvioletred","midnightblue","mintcream","mistyrose","moccasin","navajowhite","navy","oldlace","olive","olivedrab",
"orange","orangered","orchid","palegoldenrod","palegreen","paleturquoise","palevioletred","papayawhip","peachpuff","peru","pink","plum","powderblue","purple","r\
ebeccapurple","red","rosybrown","royalblue","saddlebrown","salmon","sandybrown","seagreen","seashell","sienna","silver","skyblue","slateblue","slategray","slate\
grey","snow","springgreen","steelblue","tan","teal","thistle","tomato","turquoise","violet","wheat","white","whitesmoke","yellow","yellowgreen","transparent","c\
urrentcolor","canvas","canvastext","linktext","visitedtext","activetext","buttonface","buttontext","buttonborder","field","fieldtext","highlight","highlighttext",
"selecteditem","selecteditemtext","mark","marktext","graytext","accentcolor","accentcolortext"]),Pn=/^(rgba?|hsla?|hwb|color|(ok)?(lab|lch)|light-dark|color-mix)\(/i;
function qn(e){return e.charCodeAt(0)===35||Pn.test(e)||In.has(e.toLowerCase())}var $t=["calc","min","max","clamp","mod","rem","sin","cos","tan","asin","acos","\
atan","atan2","pow","sqrt","hypot","log","exp","round"];function Ge(e){return e.indexOf("(")!==-1&&$t.some(r=>e.includes(`${r}(`))}function At(e){if(!$t.some(s=>e.
includes(s)))return e;let r="",n=[],t=null,a=null;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);if(i>=48&&i<=57||t!==null&&(i===37||i>=97&&i<=122||i>=65&&i<=
90)?t=s:(a=t,t=null),i===40){r+=e[s];let d=s;for(let c=s-1;c>=0;c--){let m=e.charCodeAt(c);if(m>=48&&m<=57)d=c;else if(m>=97&&m<=122)d=c;else break}let u=e.slice(
d,s);if($t.includes(u)){n.unshift(!0);continue}else if(n[0]&&u===""){n.unshift(!0);continue}n.unshift(!1);continue}else if(i===41)r+=e[s],n.shift();else if(i===
44&&n[0]){r+=", ";continue}else{if(i===32&&n[0]&&r.charCodeAt(r.length-1)===32)continue;if((i===43||i===42||i===47||i===45)&&n[0]){let d=r.trimEnd(),u=d.charCodeAt(
d.length-1),c=d.charCodeAt(d.length-2),m=e.charCodeAt(s+1);if((u===101||u===69)&&c>=48&&c<=57){r+=e[s];continue}else if(u===43||u===42||u===47||u===45){r+=e[s];
continue}else if(u===40||u===44){r+=e[s];continue}else e.charCodeAt(s-1)===32?r+=`${e[s]} `:u>=48&&u<=57||m>=48&&m<=57||u===41||m===40||m===43||m===42||m===47||
m===45||a!==null&&a===s-1?r+=` ${e[s]} `:r+=e[s]}else r+=e[s]}}return r}var Ze=new Uint8Array(256);function M(e,r){let n=0,t=[],a=0,s=e.length,i=r.charCodeAt(0);
for(let d=0;d<s;d++){let u=e.charCodeAt(d);if(n===0&&u===i){t.push(e.slice(a,d)),a=d+1;continue}switch(u){case 92:d+=1;break;case 39:case 34:for(;++d<s;){let c=e.
charCodeAt(d);if(c===92){d+=1;continue}if(c===u)break}break;case 40:Ze[n]=41,n++;break;case 91:Ze[n]=93,n++;break;case 123:Ze[n]=125,n++;break;case 93:case 125:case 41:
n>0&&u===Ze[n-1]&&n--;break}}return t.push(e.slice(a)),t}var Hn={color:qn,length:je,percentage:zt,ratio:oa,number:er,integer:O,url:Qt,position:ua,"bg-size":ca,"\
line-width":Yn,image:Xn,"family-name":ea,"generic-name":Qn,"absolute-size":ta,"relative-size":ra,angle:pa,vector:ha};function G(e,r){if(e.startsWith("var("))return null;
for(let n of r)if(Hn[n]?.(e))return n;return null}var Zn=/^url\(.*\)$/;function Qt(e){return Zn.test(e)}function Yn(e){return M(e," ").every(r=>je(r)||er(r)||r===
"thin"||r==="medium"||r==="thick")}var Gn=/^(?:element|image|cross-fade|image-set)\(/,Jn=/^(repeating-)?(conic|linear|radial)-gradient\(/;function Xn(e){let r=0;
for(let n of M(e,","))if(!n.startsWith("var(")){if(Qt(n)){r+=1;continue}if(Jn.test(n)){r+=1;continue}if(Gn.test(n)){r+=1;continue}return!1}return r>0}function Qn(e){
return e==="serif"||e==="sans-serif"||e==="monospace"||e==="cursive"||e==="fantasy"||e==="system-ui"||e==="ui-serif"||e==="ui-sans-serif"||e==="ui-monospace"||e===
"ui-rounded"||e==="math"||e==="emoji"||e==="fangsong"}function ea(e){let r=0;for(let n of M(e,",")){let t=n.charCodeAt(0);if(t>=48&&t<=57)return!1;n.startsWith(
"var(")||(r+=1)}return r>0}function ta(e){return e==="xx-small"||e==="x-small"||e==="small"||e==="medium"||e==="large"||e==="x-large"||e==="xx-large"||e==="xxx-\
large"}function ra(e){return e==="larger"||e==="smaller"}var he=/[+-]?\d*\.?\d+(?:[eE][+-]?\d+)?/,na=new RegExp(`^${he.source}$`);function er(e){return na.test(
e)||Ge(e)}var aa=new RegExp(`^${he.source}%$`);function zt(e){return aa.test(e)||Ge(e)}var ia=new RegExp(`^${he.source}\\s*/\\s*${he.source}$`);function oa(e){return ia.
test(e)||Ge(e)}var la=["cm","mm","Q","in","pc","pt","px","em","ex","ch","rem","lh","rlh","vw","vh","vmin","vmax","vb","vi","svw","svh","lvw","lvh","dvw","dvh","\
cqw","cqh","cqi","cqb","cqmin","cqmax"],sa=new RegExp(`^${he.source}(${la.join("|")})$`);function je(e){return sa.test(e)||Ge(e)}function ua(e){let r=0;for(let n of M(
e," ")){if(n==="center"||n==="top"||n==="right"||n==="bottom"||n==="left"){r+=1;continue}if(!n.startsWith("var(")){if(je(n)||zt(n)){r+=1;continue}return!1}}return r>
0}function ca(e){let r=0;for(let n of M(e,",")){if(n==="cover"||n==="contain"){r+=1;continue}let t=M(n," ");if(t.length!==1&&t.length!==2)return!1;if(t.every(a=>a===
"auto"||je(a)||zt(a))){r+=1;continue}}return r>0}var da=["deg","rad","grad","turn"],fa=new RegExp(`^${he.source}(${da.join("|")})$`);function pa(e){return fa.test(
e)}var ma=new RegExp(`^${he.source} +${he.source} +${he.source}$`);function ha(e){return ma.test(e)}function O(e){let r=Number(e);return Number.isInteger(r)&&r>=
0&&String(r)===String(e)}function Ct(e){let r=Number(e);return Number.isInteger(r)&&r>0&&String(r)===String(e)}function Q(e){return tr(e,.25)}function Je(e){return tr(
e,.25)}function tr(e,r){let n=Number(e);return n>=0&&n%r===0&&String(n)===String(e)}function Ae(e){return{__BARE_VALUE__:e}}var ce=Ae(e=>{if(O(e.value))return e.
value}),re=Ae(e=>{if(O(e.value))return`${e.value}%`}),ye=Ae(e=>{if(O(e.value))return`${e.value}px`}),Jt=Ae(e=>{if(O(e.value))return`${e.value}ms`}),Ye=Ae(e=>{if(O(
e.value))return`${e.value}deg`}),va=Ae(e=>{if(e.fraction===null)return;let[r,n]=M(e.fraction,"/");if(!(!O(r)||!O(n)))return e.fraction}),Xt=Ae(e=>{if(O(Number(e.
value)))return`repeat(${e.value}, minmax(0, 1fr))`}),rr={accentColor:({theme:e})=>e("colors"),animation:{none:"none",spin:"spin 1s linear infinite",ping:"ping 1\
s cubic-bezier(0, 0, 0.2, 1) infinite",pulse:"pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",bounce:"bounce 1s infinite"},aria:{busy:'busy="true"',checked:'che\
cked="true"',disabled:'disabled="true"',expanded:'expanded="true"',hidden:'hidden="true"',pressed:'pressed="true"',readonly:'readonly="true"',required:'required\
="true"',selected:'selected="true"'},aspectRatio:{auto:"auto",square:"1 / 1",video:"16 / 9",...va},backdropBlur:({theme:e})=>e("blur"),backdropBrightness:({theme:e})=>({
...e("brightness"),...re}),backdropContrast:({theme:e})=>({...e("contrast"),...re}),backdropGrayscale:({theme:e})=>({...e("grayscale"),...re}),backdropHueRotate:({
theme:e})=>({...e("hueRotate"),...Ye}),backdropInvert:({theme:e})=>({...e("invert"),...re}),backdropOpacity:({theme:e})=>({...e("opacity"),...re}),backdropSaturate:({
theme:e})=>({...e("saturate"),...re}),backdropSepia:({theme:e})=>({...e("sepia"),...re}),backgroundColor:({theme:e})=>e("colors"),backgroundImage:{none:"none","\
gradient-to-t":"linear-gradient(to top, var(--tw-gradient-stops))","gradient-to-tr":"linear-gradient(to top right, var(--tw-gradient-stops))","gradient-to-r":"l\
inear-gradient(to right, var(--tw-gradient-stops))","gradient-to-br":"linear-gradient(to bottom right, var(--tw-gradient-stops))","gradient-to-b":"linear-gradie\
nt(to bottom, var(--tw-gradient-stops))","gradient-to-bl":"linear-gradient(to bottom left, var(--tw-gradient-stops))","gradient-to-l":"linear-gradient(to left, \
var(--tw-gradient-stops))","gradient-to-tl":"linear-gradient(to top left, var(--tw-gradient-stops))"},backgroundOpacity:({theme:e})=>e("opacity"),backgroundPosition:{
bottom:"bottom",center:"center",left:"left","left-bottom":"left bottom","left-top":"left top",right:"right","right-bottom":"right bottom","right-top":"right top",
top:"top"},backgroundSize:{auto:"auto",cover:"cover",contain:"contain"},blur:{0:"0",none:"",sm:"4px",DEFAULT:"8px",md:"12px",lg:"16px",xl:"24px","2xl":"40px","3\
xl":"64px"},borderColor:({theme:e})=>({DEFAULT:"currentcolor",...e("colors")}),borderOpacity:({theme:e})=>e("opacity"),borderRadius:{none:"0px",sm:"0.125rem",DEFAULT:"\
0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem",full:"9999px"},borderSpacing:({theme:e})=>e("spacing"),borderWidth:{DEFAULT:"1px",0:"\
0px",2:"2px",4:"4px",8:"8px",...ye},boxShadow:{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",md:"0 \
4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",lg:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",xl:"0 20px 25px -5px rgb\
(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)","2xl":"0 25px 50px -12px rgb(0 0 0 / 0.25)",inner:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",none:"none"},boxShadowColor:({
theme:e})=>e("colors"),brightness:{0:"0",50:".5",75:".75",90:".9",95:".95",100:"1",105:"1.05",110:"1.1",125:"1.25",150:"1.5",200:"2",...re},caretColor:({theme:e})=>e(
"colors"),colors:()=>({...He}),columns:{auto:"auto",1:"1",2:"2",3:"3",4:"4",5:"5",6:"6",7:"7",8:"8",9:"9",10:"10",11:"11",12:"12","3xs":"16rem","2xs":"18rem",xs:"\
20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",...ce},container:{},content:{
none:"none"},contrast:{0:"0",50:".5",75:".75",100:"1",125:"1.25",150:"1.5",200:"2",...re},cursor:{auto:"auto",default:"default",pointer:"pointer",wait:"wait",text:"\
text",move:"move",help:"help","not-allowed":"not-allowed",none:"none","context-menu":"context-menu",progress:"progress",cell:"cell",crosshair:"crosshair","verti\
cal-text":"vertical-text",alias:"alias",copy:"copy","no-drop":"no-drop",grab:"grab",grabbing:"grabbing","all-scroll":"all-scroll","col-resize":"col-resize","row\
-resize":"row-resize","n-resize":"n-resize","e-resize":"e-resize","s-resize":"s-resize","w-resize":"w-resize","ne-resize":"ne-resize","nw-resize":"nw-resize","s\
e-resize":"se-resize","sw-resize":"sw-resize","ew-resize":"ew-resize","ns-resize":"ns-resize","nesw-resize":"nesw-resize","nwse-resize":"nwse-resize","zoom-in":"\
zoom-in","zoom-out":"zoom-out"},divideColor:({theme:e})=>e("borderColor"),divideOpacity:({theme:e})=>e("borderOpacity"),divideWidth:({theme:e})=>({...e("borderW\
idth"),...ye}),dropShadow:{sm:"0 1px 1px rgb(0 0 0 / 0.05)",DEFAULT:["0 1px 2px rgb(0 0 0 / 0.1)","0 1px 1px rgb(0 0 0 / 0.06)"],md:["0 4px 3px rgb(0 0 0 / 0.07\
)","0 2px 2px rgb(0 0 0 / 0.06)"],lg:["0 10px 8px rgb(0 0 0 / 0.04)","0 4px 3px rgb(0 0 0 / 0.1)"],xl:["0 20px 13px rgb(0 0 0 / 0.03)","0 8px 5px rgb(0 0 0 / 0.\
08)"],"2xl":"0 25px 25px rgb(0 0 0 / 0.15)",none:"0 0 #0000"},fill:({theme:e})=>e("colors"),flex:{1:"1 1 0%",auto:"1 1 auto",initial:"0 1 auto",none:"none"},flexBasis:({
theme:e})=>({auto:"auto","1/2":"50%","1/3":"33.333333%","2/3":"66.666667%","1/4":"25%","2/4":"50%","3/4":"75%","1/5":"20%","2/5":"40%","3/5":"60%","4/5":"80%","\
1/6":"16.666667%","2/6":"33.333333%","3/6":"50%","4/6":"66.666667%","5/6":"83.333333%","1/12":"8.333333%","2/12":"16.666667%","3/12":"25%","4/12":"33.333333%","\
5/12":"41.666667%","6/12":"50%","7/12":"58.333333%","8/12":"66.666667%","9/12":"75%","10/12":"83.333333%","11/12":"91.666667%",full:"100%",...e("spacing")}),flexGrow:{
0:"0",DEFAULT:"1",...ce},flexShrink:{0:"0",DEFAULT:"1",...ce},fontFamily:{sans:["ui-sans-serif","system-ui","sans-serif",'"Apple Color Emoji"','"Segoe UI Emoji"',
'"Segoe UI Symbol"','"Noto Color Emoji"'],serif:["ui-serif","Georgia","Cambria",'"Times New Roman"',"Times","serif"],mono:["ui-monospace","SFMono-Regular","Menl\
o","Monaco","Consolas",'"Liberation Mono"','"Courier New"',"monospace"]},fontSize:{xs:["0.75rem",{lineHeight:"1rem"}],sm:["0.875rem",{lineHeight:"1.25rem"}],base:[
"1rem",{lineHeight:"1.5rem"}],lg:["1.125rem",{lineHeight:"1.75rem"}],xl:["1.25rem",{lineHeight:"1.75rem"}],"2xl":["1.5rem",{lineHeight:"2rem"}],"3xl":["1.875rem",
{lineHeight:"2.25rem"}],"4xl":["2.25rem",{lineHeight:"2.5rem"}],"5xl":["3rem",{lineHeight:"1"}],"6xl":["3.75rem",{lineHeight:"1"}],"7xl":["4.5rem",{lineHeight:"\
1"}],"8xl":["6rem",{lineHeight:"1"}],"9xl":["8rem",{lineHeight:"1"}]},fontWeight:{thin:"100",extralight:"200",light:"300",normal:"400",medium:"500",semibold:"60\
0",bold:"700",extrabold:"800",black:"900"},gap:({theme:e})=>e("spacing"),gradientColorStops:({theme:e})=>e("colors"),gradientColorStopPositions:{"0%":"0%","5%":"\
5%","10%":"10%","15%":"15%","20%":"20%","25%":"25%","30%":"30%","35%":"35%","40%":"40%","45%":"45%","50%":"50%","55%":"55%","60%":"60%","65%":"65%","70%":"70%",
"75%":"75%","80%":"80%","85%":"85%","90%":"90%","95%":"95%","100%":"100%",...re},grayscale:{0:"0",DEFAULT:"100%",...re},gridAutoColumns:{auto:"auto",min:"min-co\
ntent",max:"max-content",fr:"minmax(0, 1fr)"},gridAutoRows:{auto:"auto",min:"min-content",max:"max-content",fr:"minmax(0, 1fr)"},gridColumn:{auto:"auto","span-1":"\
span 1 / span 1","span-2":"span 2 / span 2","span-3":"span 3 / span 3","span-4":"span 4 / span 4","span-5":"span 5 / span 5","span-6":"span 6 / span 6","span-7":"\
span 7 / span 7","span-8":"span 8 / span 8","span-9":"span 9 / span 9","span-10":"span 10 / span 10","span-11":"span 11 / span 11","span-12":"span 12 / span 12",
"span-full":"1 / -1"},gridColumnEnd:{auto:"auto",1:"1",2:"2",3:"3",4:"4",5:"5",6:"6",7:"7",8:"8",9:"9",10:"10",11:"11",12:"12",13:"13",...ce},gridColumnStart:{auto:"\
auto",1:"1",2:"2",3:"3",4:"4",5:"5",6:"6",7:"7",8:"8",9:"9",10:"10",11:"11",12:"12",13:"13",...ce},gridRow:{auto:"auto","span-1":"span 1 / span 1","span-2":"spa\
n 2 / span 2","span-3":"span 3 / span 3","span-4":"span 4 / span 4","span-5":"span 5 / span 5","span-6":"span 6 / span 6","span-7":"span 7 / span 7","span-8":"s\
pan 8 / span 8","span-9":"span 9 / span 9","span-10":"span 10 / span 10","span-11":"span 11 / span 11","span-12":"span 12 / span 12","span-full":"1 / -1"},gridRowEnd:{
auto:"auto",1:"1",2:"2",3:"3",4:"4",5:"5",6:"6",7:"7",8:"8",9:"9",10:"10",11:"11",12:"12",13:"13",...ce},gridRowStart:{auto:"auto",1:"1",2:"2",3:"3",4:"4",5:"5",
6:"6",7:"7",8:"8",9:"9",10:"10",11:"11",12:"12",13:"13",...ce},gridTemplateColumns:{none:"none",subgrid:"subgrid",1:"repeat(1, minmax(0, 1fr))",2:"repeat(2, min\
max(0, 1fr))",3:"repeat(3, minmax(0, 1fr))",4:"repeat(4, minmax(0, 1fr))",5:"repeat(5, minmax(0, 1fr))",6:"repeat(6, minmax(0, 1fr))",7:"repeat(7, minmax(0, 1fr\
))",8:"repeat(8, minmax(0, 1fr))",9:"repeat(9, minmax(0, 1fr))",10:"repeat(10, minmax(0, 1fr))",11:"repeat(11, minmax(0, 1fr))",12:"repeat(12, minmax(0, 1fr))",
...Xt},gridTemplateRows:{none:"none",subgrid:"subgrid",1:"repeat(1, minmax(0, 1fr))",2:"repeat(2, minmax(0, 1fr))",3:"repeat(3, minmax(0, 1fr))",4:"repeat(4, mi\
nmax(0, 1fr))",5:"repeat(5, minmax(0, 1fr))",6:"repeat(6, minmax(0, 1fr))",7:"repeat(7, minmax(0, 1fr))",8:"repeat(8, minmax(0, 1fr))",9:"repeat(9, minmax(0, 1f\
r))",10:"repeat(10, minmax(0, 1fr))",11:"repeat(11, minmax(0, 1fr))",12:"repeat(12, minmax(0, 1fr))",...Xt},height:({theme:e})=>({auto:"auto","1/2":"50%","1/3":"\
33.333333%","2/3":"66.666667%","1/4":"25%","2/4":"50%","3/4":"75%","1/5":"20%","2/5":"40%","3/5":"60%","4/5":"80%","1/6":"16.666667%","2/6":"33.333333%","3/6":"\
50%","4/6":"66.666667%","5/6":"83.333333%",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-conten\
t",...e("spacing")}),hueRotate:{0:"0deg",15:"15deg",30:"30deg",60:"60deg",90:"90deg",180:"180deg",...Ye},inset:({theme:e})=>({auto:"auto","1/2":"50%","1/3":"33.\
333333%","2/3":"66.666667%","1/4":"25%","2/4":"50%","3/4":"75%",full:"100%",...e("spacing")}),invert:{0:"0",DEFAULT:"100%",...re},keyframes:{spin:{to:{transform:"\
rotate(360deg)"}},ping:{"75%, 100%":{transform:"scale(2)",opacity:"0"}},pulse:{"50%":{opacity:".5"}},bounce:{"0%, 100%":{transform:"translateY(-25%)",animationTimingFunction:"\
cubic-bezier(0.8,0,1,1)"},"50%":{transform:"none",animationTimingFunction:"cubic-bezier(0,0,0.2,1)"}}},letterSpacing:{tighter:"-0.05em",tight:"-0.025em",normal:"\
0em",wide:"0.025em",wider:"0.05em",widest:"0.1em"},lineHeight:{none:"1",tight:"1.25",snug:"1.375",normal:"1.5",relaxed:"1.625",loose:"2",3:".75rem",4:"1rem",5:"\
1.25rem",6:"1.5rem",7:"1.75rem",8:"2rem",9:"2.25rem",10:"2.5rem"},listStyleType:{none:"none",disc:"disc",decimal:"decimal"},listStyleImage:{none:"none"},margin:({
theme:e})=>({auto:"auto",...e("spacing")}),lineClamp:{1:"1",2:"2",3:"3",4:"4",5:"5",6:"6",...ce},maxHeight:({theme:e})=>({none:"none",full:"100%",screen:"100vh",
svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content",...e("spacing")}),maxWidth:({theme:e})=>({none:"none",xs:"20rem",sm:"\
24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",full:"100%",min:"min-content",max:"m\
ax-content",fit:"fit-content",prose:"65ch",...e("spacing")}),minHeight:({theme:e})=>({full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min\
-content",max:"max-content",fit:"fit-content",...e("spacing")}),minWidth:({theme:e})=>({full:"100%",min:"min-content",max:"max-content",fit:"fit-content",...e("\
spacing")}),objectPosition:{bottom:"bottom",center:"center",left:"left","left-bottom":"left bottom","left-top":"left top",right:"right","right-bottom":"right bo\
ttom","right-top":"right top",top:"top"},opacity:{0:"0",5:"0.05",10:"0.1",15:"0.15",20:"0.2",25:"0.25",30:"0.3",35:"0.35",40:"0.4",45:"0.45",50:"0.5",55:"0.55",
60:"0.6",65:"0.65",70:"0.7",75:"0.75",80:"0.8",85:"0.85",90:"0.9",95:"0.95",100:"1",...re},order:{first:"-9999",last:"9999",none:"0",1:"1",2:"2",3:"3",4:"4",5:"\
5",6:"6",7:"7",8:"8",9:"9",10:"10",11:"11",12:"12",...ce},outlineColor:({theme:e})=>e("colors"),outlineOffset:{0:"0px",1:"1px",2:"2px",4:"4px",8:"8px",...ye},outlineWidth:{
0:"0px",1:"1px",2:"2px",4:"4px",8:"8px",...ye},padding:({theme:e})=>e("spacing"),placeholderColor:({theme:e})=>e("colors"),placeholderOpacity:({theme:e})=>e("op\
acity"),ringColor:({theme:e})=>({DEFAULT:"currentcolor",...e("colors")}),ringOffsetColor:({theme:e})=>e("colors"),ringOffsetWidth:{0:"0px",1:"1px",2:"2px",4:"4p\
x",8:"8px",...ye},ringOpacity:({theme:e})=>({DEFAULT:"0.5",...e("opacity")}),ringWidth:{DEFAULT:"3px",0:"0px",1:"1px",2:"2px",4:"4px",8:"8px",...ye},rotate:{0:"\
0deg",1:"1deg",2:"2deg",3:"3deg",6:"6deg",12:"12deg",45:"45deg",90:"90deg",180:"180deg",...Ye},saturate:{0:"0",50:".5",100:"1",150:"1.5",200:"2",...re},scale:{0:"\
0",50:".5",75:".75",90:".9",95:".95",100:"1",105:"1.05",110:"1.1",125:"1.25",150:"1.5",...re},screens:{sm:"40rem",md:"48rem",lg:"64rem",xl:"80rem","2xl":"96rem"},
scrollMargin:({theme:e})=>e("spacing"),scrollPadding:({theme:e})=>e("spacing"),sepia:{0:"0",DEFAULT:"100%",...re},skew:{0:"0deg",1:"1deg",2:"2deg",3:"3deg",6:"6\
deg",12:"12deg",...Ye},space:({theme:e})=>e("spacing"),spacing:{px:"1px",0:"0px",.5:"0.125rem",1:"0.25rem",1.5:"0.375rem",2:"0.5rem",2.5:"0.625rem",3:"0.75rem",
3.5:"0.875rem",4:"1rem",5:"1.25rem",6:"1.5rem",7:"1.75rem",8:"2rem",9:"2.25rem",10:"2.5rem",11:"2.75rem",12:"3rem",14:"3.5rem",16:"4rem",20:"5rem",24:"6rem",28:"\
7rem",32:"8rem",36:"9rem",40:"10rem",44:"11rem",48:"12rem",52:"13rem",56:"14rem",60:"15rem",64:"16rem",72:"18rem",80:"20rem",96:"24rem"},stroke:({theme:e})=>({none:"\
none",...e("colors")}),strokeWidth:{0:"0",1:"1",2:"2",...ce},supports:{},data:{},textColor:({theme:e})=>e("colors"),textDecorationColor:({theme:e})=>e("colors"),
textDecorationThickness:{auto:"auto","from-font":"from-font",0:"0px",1:"1px",2:"2px",4:"4px",8:"8px",...ye},textIndent:({theme:e})=>e("spacing"),textOpacity:({theme:e})=>e(
"opacity"),textUnderlineOffset:{auto:"auto",0:"0px",1:"1px",2:"2px",4:"4px",8:"8px",...ye},transformOrigin:{center:"center",top:"top","top-right":"top right",right:"\
right","bottom-right":"bottom right",bottom:"bottom","bottom-left":"bottom left",left:"left","top-left":"top left"},transitionDelay:{0:"0s",75:"75ms",100:"100ms",
150:"150ms",200:"200ms",300:"300ms",500:"500ms",700:"700ms",1e3:"1000ms",...Jt},transitionDuration:{DEFAULT:"150ms",0:"0s",75:"75ms",100:"100ms",150:"150ms",200:"\
200ms",300:"300ms",500:"500ms",700:"700ms",1e3:"1000ms",...Jt},transitionProperty:{none:"none",all:"all",DEFAULT:"color, background-color, border-color, outline\
-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",colors:"color, background-color, border-color, outline-col\
or, text-decoration-color, fill, stroke",opacity:"opacity",shadow:"box-shadow",transform:"transform"},transitionTimingFunction:{DEFAULT:"cubic-bezier(0.4, 0, 0.\
2, 1)",linear:"linear",in:"cubic-bezier(0.4, 0, 1, 1)",out:"cubic-bezier(0, 0, 0.2, 1)","in-out":"cubic-bezier(0.4, 0, 0.2, 1)"},translate:({theme:e})=>({"1/2":"\
50%","1/3":"33.333333%","2/3":"66.666667%","1/4":"25%","2/4":"50%","3/4":"75%",full:"100%",...e("spacing")}),size:({theme:e})=>({auto:"auto","1/2":"50%","1/3":"\
33.333333%","2/3":"66.666667%","1/4":"25%","2/4":"50%","3/4":"75%","1/5":"20%","2/5":"40%","3/5":"60%","4/5":"80%","1/6":"16.666667%","2/6":"33.333333%","3/6":"\
50%","4/6":"66.666667%","5/6":"83.333333%","1/12":"8.333333%","2/12":"16.666667%","3/12":"25%","4/12":"33.333333%","5/12":"41.666667%","6/12":"50%","7/12":"58.3\
33333%","8/12":"66.666667%","9/12":"75%","10/12":"83.333333%","11/12":"91.666667%",full:"100%",min:"min-content",max:"max-content",fit:"fit-content",...e("spaci\
ng")}),width:({theme:e})=>({auto:"auto","1/2":"50%","1/3":"33.333333%","2/3":"66.666667%","1/4":"25%","2/4":"50%","3/4":"75%","1/5":"20%","2/5":"40%","3/5":"60%",
"4/5":"80%","1/6":"16.666667%","2/6":"33.333333%","3/6":"50%","4/6":"66.666667%","5/6":"83.333333%","1/12":"8.333333%","2/12":"16.666667%","3/12":"25%","4/12":"\
33.333333%","5/12":"41.666667%","6/12":"50%","7/12":"58.333333%","8/12":"66.666667%","9/12":"75%","10/12":"83.333333%","11/12":"91.666667%",full:"100%",screen:"\
100vw",svw:"100svw",lvw:"100lvw",dvw:"100dvw",min:"min-content",max:"max-content",fit:"fit-content",...e("spacing")}),willChange:{auto:"auto",scroll:"scroll-pos\
ition",contents:"contents",transform:"transform"},zIndex:{auto:"auto",0:"0",10:"10",20:"20",30:"30",40:"40",50:"50",...ce}};function Ne(e){if(arguments.length===0)throw new TypeError("`CSS.escape` requires an argument.");let r=String(e),n=r.length,t=-1,a,s="",i=r.charCodeAt(0);if(n===
1&&i===45)return"\\"+r;for(;++t<n;){if(a=r.charCodeAt(t),a===0){s+="\uFFFD";continue}if(a>=1&&a<=31||a===127||t===0&&a>=48&&a<=57||t===1&&a>=48&&a<=57&&i===45){
s+="\\"+a.toString(16)+" ";continue}if(a>=128||a===45||a===95||a>=48&&a<=57||a>=65&&a<=90||a>=97&&a<=122){s+=r.charAt(t);continue}s+="\\"+r.charAt(t)}return s}function Ve(e){
return e.replace(/\\([\dA-Fa-f]{1,6}[\t\n\f\r ]?|[\S\s])/g,r=>{if(r.length<=2)return r[1];let n=Number.parseInt(r.slice(1).trim(),16);return n===0||n>1114111||n>=
55296&&n<=57343?"\uFFFD":String.fromCodePoint(n)})}var ar=new Map([["--font",["--font-weight","--font-size"]],["--inset",["--inset-shadow","--inset-ring"]],["--\
text",["--text-color","--text-decoration-color","--text-decoration-thickness","--text-indent","--text-shadow","--text-underline-offset"]],["--grid-column",["--g\
rid-column-start","--grid-column-end"]],["--grid-row",["--grid-row-start","--grid-row-end"]]]);function nr(e,r){return(ar.get(r)??[]).some(n=>e===n||e.startsWith(
`${n}-`))}var ir=class{constructor(e=new Map,r=new Set([])){this.values=e,this.keyframes=r}prefix=null;get size(){return this.values.size}add(e,r,n=0,t){if(e.endsWith(
"-*")){if(r!=="initial")throw new Error(`Invalid theme value \`${r}\` for namespace \`${e}\``);e==="--*"?this.values.clear():this.clearNamespace(e.slice(0,-2),0)}
if(n&4){let a=this.values.get(e);if(a&&!(a.options&4))return}r==="initial"?this.values.delete(e):this.values.set(e,{value:r,options:n,src:t})}keysInNamespaces(e){
let r=[];for(let n of e){let t=`${n}-`;for(let a of this.values.keys())a.startsWith(t)&&a.indexOf("--",2)===-1&&(nr(a,n)||r.push(a.slice(t.length)))}return r}get(e){
for(let r of e){let n=this.values.get(r);if(n)return n.value}return null}hasDefault(e){return(this.getOptions(e)&4)===4}getOptions(e){return e=Ve(this.#r(e)),this.
values.get(e)?.options??0}entries(){return this.prefix?Array.from(this.values,e=>(e[0]=this.prefixKey(e[0]),e)):this.values.entries()}prefixKey(e){return this.prefix?
`--${this.prefix}-${e.slice(2)}`:e}#r(e){return this.prefix?`--${e.slice(3+this.prefix.length)}`:e}clearNamespace(e,r){let n=ar.get(e)??[];e:for(let t of this.values.
keys())if(t.startsWith(e)){if(r!==0&&(this.getOptions(t)&r)!==r)continue;for(let a of n)if(t.startsWith(a))continue e;this.values.delete(t)}}#e(e,r){for(let n of r){
let t=e!==null?`${n}-${e}`:n;if(!this.values.has(t))if(e!==null&&e.includes(".")){if(t=`${n}-${e.replaceAll(".","_")}`,!this.values.has(t))continue}else continue;
if(!nr(t,n))return t}return null}#t(e){let r=this.values.get(e);if(!r)return null;let n=null;return r.options&2&&(n=r.value),`var(${Ne(this.prefixKey(e))}${n?`,\
 ${n}`:""})`}markUsedVariable(e){let r=Ve(this.#r(e)),n=this.values.get(r);if(!n)return!1;let t=n.options&16;return n.options|=16,!t}resolve(e,r,n=0){let t=this.#e(
e,r);if(!t)return null;let a=this.values.get(t);return(n|a.options)&1?a.value:this.#t(t)}resolveValue(e,r){let n=this.#e(e,r);return n?this.values.get(n).value:
null}resolveWith(e,r,n=[]){let t=this.#e(e,r);if(!t)return null;let a={};for(let i of n){let d=`${t}${i}`,u=this.values.get(d);u&&(u.options&1?a[i]=u.value:a[i]=
this.#t(d))}let s=this.values.get(t);return s.options&1?[s.value,a]:[this.#t(t),a]}namespace(e){let r=new Map,n=`${e}-`;for(let[t,a]of this.values)t===e?r.set(null,
a.value):t.startsWith(`${n}-`)?r.set(t.slice(e.length),a.value):t.startsWith(n)&&r.set(t.slice(n.length),a.value);return r}addKeyframes(e){this.keyframes.add(e)}getKeyframes(){
return Array.from(this.keyframes)}};var ga="4.3.0";function ln(e){let r=[0];for(let a=0;a<e.length;a++)e.charCodeAt(a)===10&&r.push(a+1);function n(a){let s=0,i=r.length;for(;i>0;){let u=(i|0)>>1,
c=s+u;r[c]<=a?(s=c+1,i=i-u-1):i=u}s-=1;let d=a-r[s];return{line:s+1,column:d}}function t({line:a,column:s}){a-=1,a=Math.min(Math.max(a,0),r.length-1);let i=r[a],
d=r[a+1]??i;return Math.min(Math.max(i+s,0),d)}return{find:n,findOffset:t}}var Fe=92,Xe=47,Qe=42,or=34,lr=39,wa=58,it=59,fe=10,lt=13,Ue=32,De=9,sr=123,Tt=125,Kt=40,
ur=41,ka=91,ba=93,cr=45,St=64,ya=33,ge=class sn extends Error{loc;constructor(r,n){if(n){let t=n[0],a=ln(t.code).find(n[1]);r=`${t.file}:${a.line}:${a.column+1}\
: ${r}`}super(r),this.name="CssSyntaxError",this.loc=n,Error.captureStackTrace&&Error.captureStackTrace(this,sn)}};function gt(e,r){let n=r?.from?{file:r.from,code:e}:
null;e[0]==="\uFEFF"&&(e=" "+e.slice(1));let t=[],a=[],s=[],i=null,d=null,u="",c="",m=0,f;for(let p=0;p<e.length;p++){let g=e.charCodeAt(p);if(!(g===lt&&(f=e.charCodeAt(
p+1),f===fe)))if(g===Fe)u===""&&(m=p),u+=e.slice(p,p+2),p+=1;else if(g===Xe&&e.charCodeAt(p+1)===Qe){let v=p;for(let x=p+2;x<e.length;x++)if(f=e.charCodeAt(x),f===
Fe)x+=1;else if(f===Qe&&e.charCodeAt(x+1)===Xe){p=x+1;break}let k=e.slice(v,p+1);if(k.charCodeAt(2)===ya){let x=cn(k.slice(2,-2));a.push(x),n&&(x.src=[n,v,p+1],
x.dst=[n,v,p+1])}}else if(g===lr||g===or){let v=dr(e,p,g,n);u+=e.slice(p,v+1),p=v}else{if((g===Ue||g===fe||g===De)&&(f=e.charCodeAt(p+1))&&(f===Ue||f===fe||f===
De||f===lt&&(f=e.charCodeAt(p+2))&&f==fe))continue;if(g===fe){if(u.length===0)continue;f=u.charCodeAt(u.length-1),f!==Ue&&f!==fe&&f!==De&&(u+=" ")}else if(g===cr&&
e.charCodeAt(p+1)===cr&&u.length===0){let v="",k=p,x=-1;for(let $=p+2;$<e.length;$++)if(f=e.charCodeAt($),f===Fe)$+=1;else if(f===lr||f===or)$=dr(e,$,f,n);else if(f===
Xe&&e.charCodeAt($+1)===Qe){for(let y=$+2;y<e.length;y++)if(f=e.charCodeAt(y),f===Fe)y+=1;else if(f===Qe&&e.charCodeAt(y+1)===Xe){$=y+1;break}}else if(x===-1&&f===
wa)x=u.length+$-k;else if(f===it&&v.length===0){u+=e.slice(k,$),p=$;break}else if(f===Kt)v+=")";else if(f===ka)v+="]";else if(f===sr)v+="}";else if((f===Tt||e.length-
1===$)&&v.length===0){p=$-1,u+=e.slice(k,$);break}else(f===ur||f===ba||f===Tt)&&v.length>0&&e[$]===v[v.length-1]&&(v=v.slice(0,-1));let j=jt(u,x);if(!j)throw new ge(
"Invalid custom property, expected a value",n?[n,k,p]:null);n&&(j.src=[n,k,p],j.dst=[n,k,p]),i?i.nodes.push(j):t.push(j),u=""}else if(g===it&&u.charCodeAt(0)===
St)d=ot(u),n&&(d.src=[n,m,p],d.dst=[n,m,p]),i?i.nodes.push(d):t.push(d),u="",d=null;else if(g===it&&c[c.length-1]!==")"){let v=jt(u);if(!v){if(u.length===0)continue;
throw new ge(`Invalid declaration: \`${u.trim()}\``,n?[n,m,p]:null)}n&&(v.src=[n,m,p],v.dst=[n,m,p]),i?i.nodes.push(v):t.push(v),u=""}else if(g===sr&&c[c.length-
1]!==")")c+="}",d=X(u.trim()),n&&(d.src=[n,m,p],d.dst=[n,m,p]),i&&i.nodes.push(d),s.push(i),i=d,u="",d=null;else if(g===Tt&&c[c.length-1]!==")"){if(c==="")throw new ge(
"Missing opening {",n?[n,p,p]:null);if(c=c.slice(0,-1),u.length>0)if(u.charCodeAt(0)===St)d=ot(u),n&&(d.src=[n,m,p],d.dst=[n,m,p]),i?i.nodes.push(d):t.push(d),u=
"",d=null;else{let k=u.indexOf(":");if(i){let x=jt(u,k);if(!x)throw new ge(`Invalid declaration: \`${u.trim()}\``,n?[n,m,p]:null);n&&(x.src=[n,m,p],x.dst=[n,m,p]),
i.nodes.push(x)}}let v=s.pop()??null;v===null&&i&&t.push(i),i=v,u="",d=null}else if(g===Kt)c+=")",u+="(";else if(g===ur){if(c[c.length-1]!==")")throw new ge("Mi\
ssing opening (",n?[n,p,p]:null);c=c.slice(0,-1),u+=")"}else{if(u.length===0&&(g===Ue||g===fe||g===De))continue;u===""&&(m=p),u+=String.fromCharCode(g)}}}if(u.charCodeAt(
0)===St){let p=ot(u);n&&(p.src=[n,m,e.length],p.dst=[n,m,e.length]),t.push(p)}if(c.length>0&&i){if(i.kind==="rule")throw new ge(`Missing closing } at ${i.selector}`,
i.src?[i.src[0],i.src[1],i.src[1]]:null);if(i.kind==="at-rule")throw new ge(`Missing closing } at ${i.name} ${i.params}`,i.src?[i.src[0],i.src[1],i.src[1]]:null)}
return a.length>0?a.concat(t):t}function ot(e,r=[]){let n=e,t="";for(let a=5;a<e.length;a++){let s=e.charCodeAt(a);if(s===Ue||s===De||s===Kt){n=e.slice(0,a),t=e.
slice(a);break}}return H(n.trim(),t.trim(),r)}function jt(e,r=e.indexOf(":")){if(r===-1)return null;let n=e.indexOf("!important",r+1);return o(e.slice(0,r).trim(),
e.slice(r+1,n===-1?e.length:n).trim(),n!==-1)}function dr(e,r,n,t=null){let a;for(let s=r+1;s<e.length;s++)if(a=e.charCodeAt(s),a===Fe)s+=1;else{if(a===n)return s;
if(a===it&&(e.charCodeAt(s+1)===fe||e.charCodeAt(s+1)===lt&&e.charCodeAt(s+2)===fe))throw new ge(`Unterminated string: ${e.slice(r,s+1)+String.fromCharCode(n)}`,
t?[t,r,s+1]:null);if(a===fe||a===lt&&e.charCodeAt(s+1)===fe)throw new ge(`Unterminated string: ${e.slice(r,s)+String.fromCharCode(n)}`,t?[t,r,s+1]:null)}return r}
var _=class extends Map{constructor(e){super(),this.factory=e}get(e){let r=super.get(e);return r===void 0&&(r=this.factory(e,this),this.set(e,r)),r}};function oe(e){
return{kind:"word",value:e}}function xa(e,r){return{kind:"function",value:e,nodes:r}}function $a(e){return{kind:"separator",value:e}}function Z(e){let r="";for(let n of e)
switch(n.kind){case"word":case"separator":{r+=n.value;break}case"function":r+=n.value+"("+Z(n.nodes)+")"}return r}var fr=92,Aa=41,pr=58,mr=44,za=34,hr=61,vr=62,
gr=60,wr=10,Ca=40,Ta=39,Sa=47,kr=32,br=9;function q(e){e=e.replaceAll(`\r
`,`
`);let r=[],n=[],t=null,a="",s;for(let i=0;i<e.length;i++){let d=e.charCodeAt(i);switch(d){case fr:{a+=e[i]+e[i+1],i++;break}case Sa:{if(a.length>0){let c=oe(a);
t?t.nodes.push(c):r.push(c),a=""}let u=oe(e[i]);t?t.nodes.push(u):r.push(u);break}case pr:case mr:case hr:case vr:case gr:case wr:case kr:case br:{if(a.length>0){
let f=oe(a);t?t.nodes.push(f):r.push(f),a=""}let u=i,c=i+1;for(;c<e.length&&(s=e.charCodeAt(c),!(s!==pr&&s!==mr&&s!==hr&&s!==vr&&s!==gr&&s!==wr&&s!==kr&&s!==br));c++)
;i=c-1;let m=$a(e.slice(u,c));t?t.nodes.push(m):r.push(m);break}case Ta:case za:{let u=i;for(let c=i+1;c<e.length;c++)if(s=e.charCodeAt(c),s===fr)c+=1;else if(s===
d){i=c;break}a+=e.slice(u,i+1);break}case Ca:{let u=xa(a,[]);a="",t?t.nodes.push(u):r.push(u),n.push(u),t=u;break}case Aa:{let u=n.pop();if(a.length>0){let c=oe(
a);u?.nodes.push(c),a=""}n.length>0?t=n[n.length-1]:t=null;break}default:a+=String.fromCharCode(d)}}return a.length>0&&r.push(oe(a)),r}var Ot=(e=>(e[e.Continue=
0]="Continue",e[e.Skip=1]="Skip",e[e.Stop=2]="Stop",e[e.Replace=3]="Replace",e[e.ReplaceSkip=4]="ReplaceSkip",e[e.ReplaceStop=5]="ReplaceStop",e))(Ot||{}),N={Continue:{
kind:0},Skip:{kind:1},Stop:{kind:2},Replace:e=>({kind:3,nodes:Array.isArray(e)?e:[e]}),ReplaceSkip:e=>({kind:4,nodes:Array.isArray(e)?e:[e]}),ReplaceStop:e=>({kind:5,
nodes:Array.isArray(e)?e:[e]})};function D(e,r){typeof r=="function"?yr(e,r):yr(e,r.enter,r.exit)}function yr(e,r=()=>N.Continue,n=()=>N.Continue){let t={value:[
e,0,null],prev:null},a={parent:null,depth:0,path(){let s=[],i=t;for(;i;){let d=i.value[2];d&&s.push(d),i=i.prev}return s.reverse(),s}};for(;t!==null;){let s=t.value,
i=s[0],d=s[1],u=s[2];if(d>=i.length){t=t.prev,a.depth-=1;continue}if(a.parent=u,d>=0){let p=i[d],g=r(p,a)??N.Continue;switch(g.kind){case 0:{p.nodes&&p.nodes.length>
0&&(a.depth+=1,t={value:[p.nodes,0,p],prev:t}),s[1]=~d;continue}case 2:return;case 1:{s[1]=~d;continue}case 3:{i.splice(d,1,...g.nodes);continue}case 5:{i.splice(
d,1,...g.nodes);return}case 4:{i.splice(d,1,...g.nodes),s[1]+=g.nodes.length;continue}default:throw new Error(`Invalid \`WalkAction.${Ot[g.kind]??`Unknown(${g.kind}\
)`}\` in enter.`)}}let c=~d,m=i[c],f=n(m,a)??N.Continue;switch(f.kind){case 0:s[1]=c+1;continue;case 2:return;case 3:{i.splice(c,1,...f.nodes),s[1]=c+f.nodes.length;
continue}case 5:{i.splice(c,1,...f.nodes);return}case 4:{i.splice(c,1,...f.nodes),s[1]=c+f.nodes.length;continue}default:throw new Error(`Invalid \`WalkAction.${Ot[f.
kind]??`Unknown(${f.kind})`}\` in exit.`)}}}function un(e){let r=[];return D(q(e),n=>{if(!(n.kind!=="function"||n.value!=="var"))return D(n.nodes,t=>{t.kind!=="\
word"||t.value[0]!=="-"||t.value[1]!=="-"||r.push(t.value)}),N.Skip}),r}var ja=64;function Y(e,r=[]){return{kind:"rule",selector:e,nodes:r}}function H(e,r="",n=[]){
return{kind:"at-rule",name:e,params:r,nodes:n}}function X(e,r=[]){return e.charCodeAt(0)===ja?ot(e,r):Y(e,r)}function o(e,r,n=!1){return{kind:"declaration",property:e,
value:r,important:n}}function cn(e){return{kind:"comment",value:e}}function Ce(e,r){return{kind:"context",context:e,nodes:r}}function P(e){return{kind:"at-root",
nodes:e}}function ae(e){switch(e.kind){case"rule":return{kind:e.kind,selector:e.selector,nodes:e.nodes.map(ae),src:e.src,dst:e.dst};case"at-rule":return{kind:e.
kind,name:e.name,params:e.params,nodes:e.nodes.map(ae),src:e.src,dst:e.dst};case"at-root":return{kind:e.kind,nodes:e.nodes.map(ae),src:e.src,dst:e.dst};case"con\
text":return{kind:e.kind,context:{...e.context},nodes:e.nodes.map(ae),src:e.src,dst:e.dst};case"declaration":return{kind:e.kind,property:e.property,value:e.value,
important:e.important,src:e.src,dst:e.dst};case"comment":return{kind:e.kind,value:e.value,src:e.src,dst:e.dst};default:throw new Error(`Unknown node kind: ${e.kind}`)}}
function _t(e){return{depth:e.depth,get context(){let r={};for(let n of e.path())n.kind==="context"&&Object.assign(r,n.context);return Object.defineProperty(this,
"context",{value:r}),r},get parent(){let r=this.path().pop()??null;return Object.defineProperty(this,"parent",{value:r}),r},path(){return e.path().filter(r=>r.kind!==
"context")}}}function Re(e,r,n=3){let t=[],a=new Set,s=new _(()=>new Set),i=new _(()=>new Set),d=new Set,u=new Set,c=[],m=[],f=new _(()=>new Set);function p(v,k,x={},j=0){
if(v.kind==="declaration"){if(v.property==="--tw-sort"||v.value===void 0||v.value===null)return;if(x.theme&&v.property[0]==="-"&&v.property[1]==="-"){if(v.value===
"initial"){v.value=void 0;return}x.keyframes||s.get(k).add(v)}if(v.value.includes("var("))if(x.theme&&v.property[0]==="-"&&v.property[1]==="-")for(let $ of un(v.
value))f.get($).add(v.property);else r.trackUsedVariables(v.value);if(v.property==="animation")for(let $ of xr(v.value))u.add($);n&2&&v.value.includes("color-mi\
x(")&&!x.supportsColorMix&&!x.keyframes&&i.get(k).add(v),k.push(v)}else if(v.kind==="rule"){let $=[];for(let S of v.nodes)p(S,$,x,j+1);let y={},W=new Set;for(let S of $){
if(S.kind!=="declaration")continue;let V=`${S.property}:${S.value}:${S.important}`;y[V]??=[],y[V].push(S)}for(let S in y)for(let V=0;V<y[S].length-1;++V)W.add(y[S][V]);
if(W.size>0&&($=$.filter(S=>!W.has(S))),$.length===0)return;v.selector==="&"?k.push(...$):k.push({...v,nodes:$})}else if(v.kind==="at-rule"&&v.name==="@property"&&
j===0){if(a.has(v.params))return;if(n&1){let y=v.params,W=null,S=!1;for(let U of v.nodes)U.kind==="declaration"&&(U.property==="initial-value"?W=U.value:U.property===
"inherits"&&(S=U.value==="true"));let V=o(y,W??"initial");V.src=v.src,S?c.push(V):m.push(V)}a.add(v.params);let $={...v,nodes:[]};for(let y of v.nodes)p(y,$.nodes,
x,j+1);k.push($)}else if(v.kind==="at-rule"){v.name==="@keyframes"?x={...x,keyframes:!0}:v.name==="@supports"&&v.params.includes("color-mix(")&&(x={...x,supportsColorMix:!0});
let $={...v,nodes:[]};for(let y of v.nodes)p(y,$.nodes,x,j+1);v.name==="@keyframes"&&x.theme&&d.add($),($.nodes.length>0||$.name==="@layer"||$.name==="@charset"||
$.name==="@custom-media"||$.name==="@namespace"||$.name==="@import")&&k.push($)}else if(v.kind==="at-root")for(let $ of v.nodes){let y=[];p($,y,x,0);for(let W of y)
t.push(W)}else if(v.kind==="context"){if(v.context.reference)return;for(let $ of v.nodes)p($,k,{...x,...v.context},j)}else v.kind==="comment"&&k.push(v)}let g=[];
for(let v of e)p(v,g,{},0);e:for(let[v,k]of s)for(let x of k){if(dn(x.property,r.theme,f)){if(x.property.startsWith(r.theme.prefixKey("--animate-")))for(let $ of xr(
x.value))u.add($);continue}let j=v.indexOf(x);if(v.splice(j,1),v.length===0){let $=Va(g,y=>y.kind==="rule"&&y.nodes===v);if(!$||$.length===0)continue e;$.unshift(
{kind:"at-root",nodes:g});do{let y=$.pop();if(!y)break;let W=$[$.length-1];if(!W||W.kind!=="at-root"&&W.kind!=="at-rule")break;let S=W.nodes.indexOf(y);if(S===-1)
break;W.nodes.splice(S,1)}while(!0);continue e}}for(let v of d)if(!u.has(v.params)){let k=t.indexOf(v);t.splice(k,1)}if(g=g.concat(t),n&2)for(let[v,k]of i)for(let x of k){
let j=v.indexOf(x);if(j===-1||x.value==null)continue;let $=q(x.value),y=!1;if(D($,V=>{if(V.kind!=="function"||V.value!=="color-mix")return;let U=!1,E=!1;if(D(V.
nodes,R=>{if(R.kind=="word"&&R.value.toLowerCase()==="currentcolor"){E=!0,y=!0;return}let B=R,L=null,le=new Set;do{if(B.kind!=="function"||B.value!=="var")return;
let se=B.nodes[0];if(!se||se.kind!=="word")return;let l=se.value;if(le.has(l)){U=!0;return}if(le.add(l),y=!0,L=r.theme.resolveValue(null,[se.value]),!L){U=!0;return}
if(L.toLowerCase()==="currentcolor"){E=!0;return}L.startsWith("var(")?B=q(L)[0]:B=null}while(B);return N.Replace({kind:"word",value:L})}),U||E){let R=V.nodes.findIndex(
L=>L.kind==="separator"&&L.value.trim().includes(","));if(R===-1)return;let B=V.nodes.length>R?V.nodes[R+1]:null;return B?N.Replace(B):void 0}else if(y){let R=V.
nodes[2];R.kind==="word"&&(R.value==="oklab"||R.value==="oklch"||R.value==="lab"||R.value==="lch")&&(R.value="srgb")}}),!y)continue;let W={...x,value:Z($)},S=X(
"@supports (color: color-mix(in lab, red, red))",[x]);S.src=x.src,v.splice(j,1,W,S)}if(n&1){let v=[];if(c.length>0){let k=X(":root, :host",c);k.src=c[0].src,v.push(
k)}if(m.length>0){let k=X("*, ::before, ::after, ::backdrop",m);k.src=m[0].src,v.push(k)}if(v.length>0){let k=g.findIndex($=>!($.kind==="comment"||$.kind==="at-\
rule"&&($.name==="@charset"||$.name==="@import"))),x=H("@layer","properties",[]);x.src=v[0].src,g.splice(k<0?g.length:k,0,x);let j=X("@layer properties",[H("@su\
pports","((-webkit-hyphens: none) and (not (margin-trim: inline))) or ((-moz-orient: inline) and (not (color:rgb(from red r g b))))",v)]);j.src=v[0].src,j.nodes[0].
src=v[0].src,g.push(j)}}return g}function pe(e,r){let n=0,t={file:null,code:""};function a(i,d=0){let u="",c="  ".repeat(d);if(i.kind==="declaration"){if(u+=`${c}${i.
property}: ${i.value}${i.important?" !important":""};
`,r){n+=c.length;let m=n;n+=i.property.length,n+=2,n+=i.value?.length??0,i.important&&(n+=11);let f=n;n+=2,i.dst=[t,m,f]}}else if(i.kind==="rule"){if(u+=`${c}${i.
selector} {
`,r){n+=c.length;let m=n;n+=i.selector.length,n+=1;let f=n;i.dst=[t,m,f],n+=2}for(let m of i.nodes)u+=a(m,d+1);u+=`${c}}
`,r&&(n+=c.length,n+=2)}else if(i.kind==="at-rule"){if(i.nodes.length===0){let m=`${c}${i.name} ${i.params};
`;if(r){n+=c.length;let f=n;n+=i.name.length,n+=1,n+=i.params.length;let p=n;n+=2,i.dst=[t,f,p]}return m}if(u+=`${c}${i.name}${i.params?` ${i.params} `:" "}{
`,r){n+=c.length;let m=n;n+=i.name.length,i.params&&(n+=1,n+=i.params.length),n+=1;let f=n;i.dst=[t,m,f],n+=2}for(let m of i.nodes)u+=a(m,d+1);u+=`${c}}
`,r&&(n+=c.length,n+=2)}else if(i.kind==="comment"){if(u+=`${c}/*${i.value}*/
`,r){n+=c.length;let m=n;n+=2+i.value.length+2;let f=n;i.dst=[t,m,f],n+=1}}else if(i.kind==="context"||i.kind==="at-root")return"";return u}let s="";for(let i of e)
s+=a(i,0);return t.code=s,s}function Va(e,r){let n=[];return D(e,(t,a)=>{if(r(t))return n=a.path(),n.push(t),N.Stop}),n}function dn(e,r,n,t=new Set){if(t.has(e)||
(t.add(e),r.getOptions(e)&24))return!0;{let a=n.get(e)??[];for(let s of a)if(dn(s,r,n,t))return!0}return!1}function xr(e){return e.split(/[\s,]+/)}function Te(e){
if(e.indexOf("(")===-1)return Ee(e);let r=q(e);return Et(r),e=Z(r),e=At(e),e}function Ee(e,r=!1){let n="";for(let t=0;t<e.length;t++){let a=e[t];a==="\\"&&e[t+1]===
"_"?(n+="_",t+=1):a==="_"&&!r?n+=" ":n+=a}return n}function Et(e){for(let r of e)switch(r.kind){case"function":{if(r.value==="url"||r.value.endsWith("_url")){r.
value=Ee(r.value);break}if(r.value==="var"||r.value.endsWith("_var")||r.value==="theme"||r.value.endsWith("_theme")){r.value=Ee(r.value);for(let n=0;n<r.nodes.length;n++){
if(n==0&&r.nodes[n].kind==="word"){r.nodes[n].value=Ee(r.nodes[n].value,!0);continue}Et([r.nodes[n]])}break}r.value=Ee(r.value),Et(r.nodes);break}case"separator":case"\
word":{r.value=Ee(r.value);break}default:Ka(r)}}function Ka(e){throw new Error(`Unexpected value: ${e}`)}var Vt=new Uint8Array(256);function $e(e){let r=0,n=e.length;
for(let t=0;t<n;t++){let a=e.charCodeAt(t);switch(a){case 92:t+=1;break;case 39:case 34:for(;++t<n;){let s=e.charCodeAt(t);if(s===92){t+=1;continue}if(s===a)break}
break;case 40:Vt[r]=41,r++;break;case 91:Vt[r]=93,r++;break;case 123:break;case 93:case 125:case 41:if(r===0)return!1;r>0&&a===Vt[r-1]&&r--;break;case 59:if(r===
0)return!1;break}}return!0}var Oa=58,$r=45,Ar=97,zr=122,Mt=/^[a-zA-Z0-9_.%-]+$/;function _e(e){switch(e.kind){case"arbitrary":return{kind:e.kind,property:e.property,
value:e.value,modifier:e.modifier?{kind:e.modifier.kind,value:e.modifier.value}:null,variants:e.variants.map(Me),important:e.important,raw:e.raw};case"static":return{
kind:e.kind,root:e.root,variants:e.variants.map(Me),important:e.important,raw:e.raw};case"functional":return{kind:e.kind,root:e.root,value:e.value?e.value.kind===
"arbitrary"?{kind:e.value.kind,dataType:e.value.dataType,value:e.value.value}:{kind:e.value.kind,value:e.value.value,fraction:e.value.fraction}:null,modifier:e.
modifier?{kind:e.modifier.kind,value:e.modifier.value}:null,variants:e.variants.map(Me),important:e.important,raw:e.raw};default:throw new Error("Unknown candid\
ate kind")}}function Me(e){switch(e.kind){case"arbitrary":return{kind:e.kind,selector:e.selector,relative:e.relative};case"static":return{kind:e.kind,root:e.root};case"\
functional":return{kind:e.kind,root:e.root,value:e.value?{kind:e.value.kind,value:e.value.value}:null,modifier:e.modifier?{kind:e.modifier.kind,value:e.modifier.
value}:null};case"compound":return{kind:e.kind,root:e.root,variant:Me(e.variant),modifier:e.modifier?{kind:e.modifier.kind,value:e.modifier.value}:null};default:
throw new Error("Unknown variant kind")}}function*Ea(e,r){let n=M(e,":");if(r.theme.prefix){if(n.length===1||n[0]!==r.theme.prefix)return null;n.shift()}let t=n.
pop(),a=[];for(let f=n.length-1;f>=0;--f){let p=r.parseVariant(n[f]);if(p===null)return;a.push(p)}let s=!1;t[t.length-1]==="!"?(s=!0,t=t.slice(0,-1)):t[0]==="!"&&
(s=!0,t=t.slice(1)),r.utilities.has(t,"static")&&!t.includes("[")&&(yield{kind:"static",root:t,variants:a,important:s,raw:e});let[i,d=null,u]=M(t,"/");if(u)return;
let c=d===null?null:Nt(d);if(d!==null&&c===null)return;if(i[0]==="["){if(i[i.length-1]!=="]")return;let f=i.charCodeAt(1);if(f!==$r&&!(f>=Ar&&f<=zr))return;i=i.
slice(1,-1);let p=i.indexOf(":");if(p===-1||p===0||p===i.length-1)return;let g=i.slice(0,p),v=Te(i.slice(p+1));if(!$e(v))return;yield{kind:"arbitrary",property:g,
value:v,modifier:c,variants:a,important:s,raw:e};return}let m;if(i[i.length-1]==="]"){let f=i.indexOf("-[");if(f===-1)return;let p=i.slice(0,f);if(!r.utilities.
has(p,"functional"))return;let g=i.slice(f+1);m=[[p,g]]}else if(i[i.length-1]===")"){let f=i.indexOf("-(");if(f===-1)return;let p=i.slice(0,f);if(!r.utilities.has(
p,"functional"))return;let g=i.slice(f+2,-1),v=M(g,":"),k=null;if(v.length===2&&(k=v[0],g=v[1]),g[0]!=="-"||g[1]!=="-"||!$e(g))return;m=[[p,k===null?`[var(${g})\
]`:`[${k}:var(${g})]`]]}else m=fn(i,f=>r.utilities.has(f,"functional"));for(let[f,p]of m){let g={kind:"functional",root:f,modifier:c,value:null,variants:a,important:s,
raw:e};if(p===null){yield g;continue}{let v=p.indexOf("[");if(v!==-1){if(p[p.length-1]!=="]")return;let k=Te(p.slice(v+1,-1));if(!$e(k))continue;let x=null;for(let j=0;j<
k.length;j++){let $=k.charCodeAt(j);if($===Oa){x=k.slice(0,j),k=k.slice(j+1);break}if(!($===$r||$>=Ar&&$<=zr))break}if(k.length===0||k.trim().length===0||x==="")
continue;g.value={kind:"arbitrary",dataType:x||null,value:k}}else{let k=d===null||g.modifier?.kind==="arbitrary"?null:`${p}/${d}`;if(!Mt.test(p))continue;g.value=
{kind:"named",value:p,fraction:k}}}yield g}}function Nt(e){if(e[0]==="["&&e[e.length-1]==="]"){let r=Te(e.slice(1,-1));return!$e(r)||r.length===0||r.trim().length===
0?null:{kind:"arbitrary",value:r}}return e[0]==="("&&e[e.length-1]===")"?(e=e.slice(1,-1),e[0]!=="-"||e[1]!=="-"||!$e(e)?null:(e=`var(${e})`,{kind:"arbitrary",value:Te(
e)})):Mt.test(e)?{kind:"named",value:e}:null}function Na(e,r){if(e[0]==="["&&e[e.length-1]==="]"){if(e[1]==="@"&&e.includes("&"))return null;let n=Te(e.slice(1,
-1));if(!$e(n)||n.length===0||n.trim().length===0)return null;let t=n[0]===">"||n[0]==="+"||n[0]==="~";return!t&&n[0]!=="@"&&!n.includes("&")&&(n=`&:is(${n})`),
{kind:"arbitrary",selector:n,relative:t}}{let[n,t=null,a]=M(e,"/");if(a)return null;let s=fn(n,i=>r.variants.has(i));for(let[i,d]of s)switch(r.variants.kind(i)){case"\
static":return d!==null||t!==null?null:{kind:"static",root:i};case"functional":{let u=t===null?null:Nt(t);if(t!==null&&u===null)return null;if(d===null)return{kind:"\
functional",root:i,modifier:u,value:null};if(d[d.length-1]==="]"){if(d[0]!=="[")continue;let c=Te(d.slice(1,-1));return!$e(c)||c.length===0||c.trim().length===0?
null:{kind:"functional",root:i,modifier:u,value:{kind:"arbitrary",value:c}}}if(d[d.length-1]===")"){if(d[0]!=="(")continue;let c=Te(d.slice(1,-1));return!$e(c)||
c.length===0||c.trim().length===0||c[0]!=="-"||c[1]!=="-"?null:{kind:"functional",root:i,modifier:u,value:{kind:"arbitrary",value:`var(${c})`}}}if(!Mt.test(d))continue;
return{kind:"functional",root:i,modifier:u,value:{kind:"named",value:d}}}case"compound":{if(d===null)return null;t&&(i==="not"||i==="has"||i==="in")&&(d=`${d}/${t}`,
t=null);let u=r.parseVariant(d);if(u===null||!r.variants.compoundsWith(i,u))return null;let c=t===null?null:Nt(t);return t!==null&&c===null?null:{kind:"compound",
root:i,modifier:c,variant:u}}}}return null}function*fn(e,r){r(e)&&(yield[e,null]);let n=e.lastIndexOf("-");for(;n>0;){let t=e.slice(0,n);if(r(t)){let a=[t,e.slice(
n+1)];if(a[1]===""||a[0]==="@"&&r("@")&&e[n]==="-")break;yield a}n=e.lastIndexOf("-",n-1)}e[0]==="@"&&r("@")&&(yield["@",e.slice(1)])}function Wa(e,r){let n=[];
for(let a of r.variants)n.unshift(Bt(a));e.theme.prefix&&n.unshift(e.theme.prefix);let t="";if(r.kind==="static"&&(t+=r.root),r.kind==="functional"&&(t+=r.root,
r.value))if(r.value.kind==="arbitrary"){if(r.value!==null){let a=Lt(r.value.value),s=a?r.value.value.slice(4,-1):r.value.value,[i,d]=a?["(",")"]:["[","]"];r.value.
dataType?t+=`-${i}${r.value.dataType}:${Se(s)}${d}`:t+=`-${i}${Se(s)}${d}`}}else r.value.kind==="named"&&(t+=`-${r.value.value}`);return r.kind==="arbitrary"&&(t+=
`[${r.property}:${Se(r.value)}]`),(r.kind==="arbitrary"||r.kind==="functional")&&(t+=st(r.modifier)),r.important&&(t+="!"),n.push(t),n.join(":")}function st(e){
if(e===null)return"";let r=Lt(e.value),n=r?e.value.slice(4,-1):e.value,[t,a]=r?["(",")"]:["[","]"];return e.kind==="arbitrary"?`/${t}${Se(n)}${a}`:e.kind==="nam\
ed"?`/${e.value}`:""}function Bt(e){if(e.kind==="static")return e.root;if(e.kind==="arbitrary")return`[${Se(Da(e.selector))}]`;let r="";if(e.kind==="functional"){
r+=e.root;let n=e.root!=="@";if(e.value)if(e.value.kind==="arbitrary"){let t=Lt(e.value.value),a=t?e.value.value.slice(4,-1):e.value.value,[s,i]=t?["(",")"]:["[",
"]"];r+=`${n?"-":""}${s}${Se(a)}${i}`}else e.value.kind==="named"&&(r+=`${n?"-":""}${e.value.value}`)}return e.kind==="compound"&&(r+=e.root,r+="-",r+=Bt(e.variant)),
(e.kind==="functional"||e.kind==="compound")&&(r+=st(e.modifier)),r}var Fa=new _(e=>{let r=q(e),n=new Set,t=new Set(["~",">","+","-","*","/"]);return D(r,(a,s)=>{
let i=s.parent===null?r:s.parent.nodes??[];if(a.kind==="word"&&t.has(a.value)){let d=i.indexOf(a)??-1;if(d===-1)return;let u=i[d-1];if(u?.kind!=="separator"||u.
value!==" ")return;let c=i[d+1];if(c?.kind!=="separator"||c.value!==" ")return;let m=i[d-2];if(m&&t.has(m.value))return;let f=i[d+2];if(f&&t.has(f.value))return;
n.add(u),n.add(c)}else if(a.kind==="separator"&&a.value.length>0&&a.value.trim()==="")(i[0]===a||i[i.length-1]===a)&&n.add(a);else if(a.kind==="separator"&&a.value.
trim()===",")a.value=",";else if(a.kind==="function"&&a.value.startsWith("--")){let d=i.indexOf(a)??-1;if(d<=0)return;let u=i[d-1];if(u?.kind==="separator"&&u.value===
",")return;let c=i[d-2];return c&&!t.has(c.value)?void 0:N.ReplaceSkip({kind:"function",value:"",nodes:[a]})}}),n.size>0&&D(r,a=>{if(n.has(a))return n.delete(a),
N.ReplaceSkip([])}),Wt(r),Z(r)});function Se(e){return Fa.get(e)}var Ua=new _(e=>{let r=q(e);return r.length===3&&r[0].kind==="word"&&r[0].value==="&"&&r[1].kind===
"separator"&&r[1].value===":"&&r[2].kind==="function"&&r[2].value==="is"?Z(r[2].nodes):e});function Da(e){return Ua.get(e)}function Wt(e){for(let r of e)switch(r.
kind){case"function":{if(r.value==="url"||r.value.endsWith("_url")){r.value=We(r.value);break}if(r.value==="var"||r.value.endsWith("_var")||r.value==="theme"||r.
value.endsWith("_theme")){r.value=We(r.value);for(let n=0;n<r.nodes.length;n++)Wt([r.nodes[n]]);break}r.value=We(r.value),Wt(r.nodes);break}case"separator":r.value=
We(r.value);break;case"word":{(r.value[0]!=="-"||r.value[1]!=="-")&&(r.value=We(r.value));break}default:_a(r)}}var Ra=new _(e=>{let r=q(e);return r.length===1&&
r[0].kind==="function"&&r[0].value==="var"});function Lt(e){return Ra.get(e)}function _a(e){throw new Error(`Unexpected value: ${e}`)}function We(e){return e.replaceAll(
"_",String.raw`\_`).replaceAll(" ","_")}function ut(e,r,n){if(e===r)return 0;let t=e.indexOf("("),a=r.indexOf("("),s=t===-1?e.replace(/[\d.]+/g,""):e.slice(0,t),
i=a===-1?r.replace(/[\d.]+/g,""):r.slice(0,a),d=(s===i?0:s<i?-1:1)||(n==="asc"?parseInt(e)-parseInt(r):parseInt(r)-parseInt(e));return Number.isNaN(d)?e<r?-1:1:
d}var Ma=new Set(["inset","inherit","initial","revert","unset"]),Cr=/^-?(\d+|\.\d+)(.*?)$/g;function ct(e,r){return M(e,",").map(n=>{n=n.trim();let t=M(n," ").filter(
u=>u.trim()!==""),a=null,s=null,i=null;for(let u of t)Ma.has(u)||(Cr.test(u)?(s===null?s=u:i===null&&(i=u),Cr.lastIndex=0):a===null&&(a=u));if(s===null||i===null)
return n;let d=r(a??"currentcolor");return a!==null?n.replace(a,d):`${n} ${d}`}).join(", ")}var dt=["0","0.5","1","1.5","2","2.5","3","3.5","4","5","6","7","8",
"9","10","11","12","14","16","20","24","28","32","36","40","44","48","52","56","60","64","72","80","96"],Ba=class{utilities=new _(()=>[]);completions=new Map;static(e,r){
this.utilities.get(e).push({kind:"static",compileFn:r})}functional(e,r,n){this.utilities.get(e).push({kind:"functional",compileFn:r,options:n})}has(e,r){return this.
utilities.has(e)&&this.utilities.get(e).some(n=>n.kind===r)}get(e){return this.utilities.has(e)?this.utilities.get(e):[]}getCompletions(e){return this.has(e,"st\
atic")?this.completions.get(e)?.()??[{supportsNegative:!1,values:[],modifiers:[]}]:this.completions.get(e)?.()??[]}suggest(e,r){let n=this.completions.get(e);n?
this.completions.set(e,()=>[...n?.(),...r?.()]):this.completions.set(e,r)}keys(e){let r=[];for(let[n,t]of this.utilities.entries())for(let a of t)if(a.kind===e){
r.push(n);break}return r}};function z(e,r,n){return H("@property",e,[o("syntax",n?`"${n}"`:'"*"'),o("inherits","false"),...r?[o("initial-value",r)]:[]])}function te(e,r){
if(r===null)return e;let n=Number(r);return Number.isNaN(n)||(r=`${n*100}%`),r==="100%"?e:`color-mix(in oklab, ${e} ${r}, transparent)`}function pn(e,r){let n=Number(
r);return Number.isNaN(n)||(r=`${n*100}%`),`oklab(from ${e} l a b / ${r})`}function J(e,r,n){if(!r)return e;if(r.kind==="arbitrary")return te(e,r.value);let t=n.
resolve(r.value,["--opacity"]);return t?te(e,t):Je(r.value)?te(e,`${r.value}%`):null}function ee(e,r,n){let t=null;switch(e.value.value){case"inherit":{t="inher\
it";break}case"transparent":{t="transparent";break}case"current":{t="currentcolor";break}default:{t=r.resolve(e.value.value,n);break}}return t?J(t,e.modifier,r):
null}var mn=/(\d+)_(\d+)/g;function La(e){let r=new Ba;function n(l,h){function*w(b){for(let C of e.keysInNamespaces(b))yield C.replace(mn,(F,T,K)=>`${T}.${K}`)}
let A=["1/2","1/3","2/3","1/4","2/4","3/4","1/5","2/5","3/5","4/5","1/6","2/6","3/6","4/6","5/6","1/12","2/12","3/12","4/12","5/12","6/12","7/12","8/12","9/12",
"10/12","11/12"];r.suggest(l,()=>{let b=[];for(let C of h()){if(typeof C=="string"){b.push({values:[C],modifiers:[]});continue}let F=[...C.values??[],...w(C.valueThemeKeys??
[])],T=[...C.modifiers??[],...w(C.modifierThemeKeys??[])];C.supportsFractions&&F.push(...A),C.hasDefaultValue&&F.unshift(null),b.push({supportsNegative:C.supportsNegative,
values:F,modifiers:T})}return b})}function t(l,h){r.static(l,()=>h.map(w=>typeof w=="function"?w():o(w[0],w[1])))}function a(l,h){h.staticValues&&(h.staticValues=
Object.assign(Object.create(null),h.staticValues));function w({negative:A}){return b=>{let C=null,F=null;if(b.value)if(b.value.kind==="arbitrary"){if(b.modifier)
return;C=b.value.value,F=b.value.dataType}else{if(C=e.resolve(b.value.fraction??b.value.value,h.themeKeys??[]),C===null&&h.supportsFractions&&b.value.fraction){
let[T,K]=M(b.value.fraction,"/");if(!O(T)||!O(K))return;C=`calc(${T} / ${K} * 100%)`}if(C===null&&A&&h.handleNegativeBareValue){if(C=h.handleNegativeBareValue(b.
value),!C?.includes("/")&&b.modifier)return;if(C!==null)return h.handle(C,null)}if(C===null&&h.handleBareValue&&(C=h.handleBareValue(b.value),!C?.includes("/")&&
b.modifier))return;if(C===null&&!A&&h.staticValues&&!b.modifier){let T=h.staticValues[b.value.value];if(T)return T.map(ae)}}else{if(b.modifier)return;C=h.defaultValue!==
void 0?h.defaultValue:e.resolve(null,h.themeKeys??[])}if(C!==null)return h.handle(A?At(`calc(${C} * -1)`):C,F)}}if(h.supportsNegative&&r.functional(`-${l}`,w({negative:!0})),
r.functional(l,w({negative:!1})),n(l,()=>[{supportsNegative:h.supportsNegative,valueThemeKeys:h.themeKeys??[],hasDefaultValue:h.defaultValue!==void 0&&h.defaultValue!==
null,supportsFractions:h.supportsFractions}]),h.staticValues&&Object.keys(h.staticValues).length>0){let A=Object.keys(h.staticValues);n(l,()=>[{values:A}])}}function s(l,h){
r.functional(l,w=>{if(!w.value)return;let A=null;if(w.value.kind==="arbitrary"?(A=w.value.value,A=J(A,w.modifier,e)):A=ee(w,e,h.themeKeys),A!==null)return h.handle(
A)}),n(l,()=>[{values:["current","inherit","transparent"],valueThemeKeys:h.themeKeys,modifiers:Array.from({length:21},(w,A)=>`${A*5}`)}])}function i(l,h,w,{supportsNegative:A=!1,
supportsFractions:b=!1,staticValues:C}={}){A&&r.static(`-${l}-px`,()=>w("-1px")),r.static(`${l}-px`,()=>w("1px")),a(l,{themeKeys:h,supportsFractions:b,supportsNegative:A,
defaultValue:null,handleBareValue:({value:F})=>{let T=e.resolve(null,["--spacing"]);return!T||!Q(F)?null:`calc(${T} * ${F})`},handleNegativeBareValue:({value:F})=>{
let T=e.resolve(null,["--spacing"]);return!T||!Q(F)?null:`calc(${T} * -${F})`},handle:w,staticValues:C}),n(l,()=>[{values:e.get(["--spacing"])?dt:[],supportsNegative:A,
supportsFractions:b,valueThemeKeys:h}])}t("sr-only",[["position","absolute"],["width","1px"],["height","1px"],["padding","0"],["margin","-1px"],["overflow","hid\
den"],["clip-path","inset(50%)"],["white-space","nowrap"],["border-width","0"]]),t("not-sr-only",[["position","static"],["width","auto"],["height","auto"],["pad\
ding","0"],["margin","0"],["overflow","visible"],["clip-path","none"],["white-space","normal"]]),t("pointer-events-none",[["pointer-events","none"]]),t("pointer\
-events-auto",[["pointer-events","auto"]]),t("visible",[["visibility","visible"]]),t("invisible",[["visibility","hidden"]]),t("collapse",[["visibility","collaps\
e"]]),t("static",[["position","static"]]),t("fixed",[["position","fixed"]]),t("absolute",[["position","absolute"]]),t("relative",[["position","relative"]]),t("s\
ticky",[["position","sticky"]]);for(let[l,h]of[["inset","inset"],["inset-x","inset-inline"],["inset-y","inset-block"],["inset-s","inset-inline-start"],["inset-e",
"inset-inline-end"],["inset-bs","inset-block-start"],["inset-be","inset-block-end"],["top","top"],["right","right"],["bottom","bottom"],["left","left"]])t(`${l}\
-auto`,[[h,"auto"]]),t(`${l}-full`,[[h,"100%"]]),t(`-${l}-full`,[[h,"-100%"]]),i(l,["--inset","--spacing"],w=>[o(h,w)],{supportsNegative:!0,supportsFractions:!0});
t("isolate",[["isolation","isolate"]]),t("isolation-auto",[["isolation","auto"]]),a("z",{supportsNegative:!0,handleBareValue:({value:l})=>O(l)?l:null,themeKeys:[
"--z-index"],handle:l=>[o("z-index",l)],staticValues:{auto:[o("z-index","auto")]}}),n("z",()=>[{supportsNegative:!0,values:["0","10","20","30","40","50"],valueThemeKeys:[
"--z-index"]}]),a("order",{supportsNegative:!0,handleBareValue:({value:l})=>O(l)?l:null,themeKeys:["--order"],handle:l=>[o("order",l)],staticValues:{first:[o("o\
rder","-9999")],last:[o("order","9999")]}}),n("order",()=>[{supportsNegative:!0,values:Array.from({length:12},(l,h)=>`${h+1}`),valueThemeKeys:["--order"]}]),a("\
col",{supportsNegative:!0,handleBareValue:({value:l})=>O(l)?l:null,themeKeys:["--grid-column"],handle:l=>[o("grid-column",l)],staticValues:{auto:[o("grid-column",
"auto")]}}),a("col-span",{handleBareValue:({value:l})=>O(l)?l:null,handle:l=>[o("grid-column",`span ${l} / span ${l}`)],staticValues:{full:[o("grid-column","1 /\
 -1")]}}),a("col-start",{supportsNegative:!0,handleBareValue:({value:l})=>O(l)?l:null,themeKeys:["--grid-column-start"],handle:l=>[o("grid-column-start",l)],staticValues:{
auto:[o("grid-column-start","auto")]}}),a("col-end",{supportsNegative:!0,handleBareValue:({value:l})=>O(l)?l:null,themeKeys:["--grid-column-end"],handle:l=>[o("\
grid-column-end",l)],staticValues:{auto:[o("grid-column-end","auto")]}}),n("col-span",()=>[{values:Array.from({length:12},(l,h)=>`${h+1}`),valueThemeKeys:[]}]),
n("col-start",()=>[{supportsNegative:!0,values:Array.from({length:13},(l,h)=>`${h+1}`),valueThemeKeys:["--grid-column-start"]}]),n("col-end",()=>[{supportsNegative:!0,
values:Array.from({length:13},(l,h)=>`${h+1}`),valueThemeKeys:["--grid-column-end"]}]),a("row",{supportsNegative:!0,handleBareValue:({value:l})=>O(l)?l:null,themeKeys:[
"--grid-row"],handle:l=>[o("grid-row",l)],staticValues:{auto:[o("grid-row","auto")]}}),a("row-span",{themeKeys:[],handleBareValue:({value:l})=>O(l)?l:null,handle:l=>[
o("grid-row",`span ${l} / span ${l}`)],staticValues:{full:[o("grid-row","1 / -1")]}}),a("row-start",{supportsNegative:!0,handleBareValue:({value:l})=>O(l)?l:null,
themeKeys:["--grid-row-start"],handle:l=>[o("grid-row-start",l)],staticValues:{auto:[o("grid-row-start","auto")]}}),a("row-end",{supportsNegative:!0,handleBareValue:({
value:l})=>O(l)?l:null,themeKeys:["--grid-row-end"],handle:l=>[o("grid-row-end",l)],staticValues:{auto:[o("grid-row-end","auto")]}}),n("row-span",()=>[{values:Array.
from({length:12},(l,h)=>`${h+1}`),valueThemeKeys:[]}]),n("row-start",()=>[{supportsNegative:!0,values:Array.from({length:13},(l,h)=>`${h+1}`),valueThemeKeys:["-\
-grid-row-start"]}]),n("row-end",()=>[{supportsNegative:!0,values:Array.from({length:13},(l,h)=>`${h+1}`),valueThemeKeys:["--grid-row-end"]}]),t("float-start",[
["float","inline-start"]]),t("float-end",[["float","inline-end"]]),t("float-right",[["float","right"]]),t("float-left",[["float","left"]]),t("float-none",[["flo\
at","none"]]),t("clear-start",[["clear","inline-start"]]),t("clear-end",[["clear","inline-end"]]),t("clear-right",[["clear","right"]]),t("clear-left",[["clear",
"left"]]),t("clear-both",[["clear","both"]]),t("clear-none",[["clear","none"]]);for(let[l,h]of[["m","margin"],["mx","margin-inline"],["my","margin-block"],["ms",
"margin-inline-start"],["me","margin-inline-end"],["mbs","margin-block-start"],["mbe","margin-block-end"],["mt","margin-top"],["mr","margin-right"],["mb","margi\
n-bottom"],["ml","margin-left"]])t(`${l}-auto`,[[h,"auto"]]),i(l,["--margin","--spacing"],w=>[o(h,w)],{supportsNegative:!0});t("box-border",[["box-sizing","bord\
er-box"]]),t("box-content",[["box-sizing","content-box"]]),a("line-clamp",{themeKeys:["--line-clamp"],handleBareValue:({value:l})=>O(l)?l:null,handle:l=>[o("ove\
rflow","hidden"),o("display","-webkit-box"),o("-webkit-box-orient","vertical"),o("-webkit-line-clamp",l)],staticValues:{none:[o("overflow","visible"),o("display",
"block"),o("-webkit-box-orient","horizontal"),o("-webkit-line-clamp","unset")]}}),n("line-clamp",()=>[{values:["1","2","3","4","5","6"],valueThemeKeys:["--line-\
clamp"]}]),t("block",[["display","block"]]),t("inline-block",[["display","inline-block"]]),t("inline",[["display","inline"]]),t("hidden",[["display","none"]]),t(
"inline-flex",[["display","inline-flex"]]),t("table",[["display","table"]]),t("inline-table",[["display","inline-table"]]),t("table-caption",[["display","table-\
caption"]]),t("table-cell",[["display","table-cell"]]),t("table-column",[["display","table-column"]]),t("table-column-group",[["display","table-column-group"]]),
t("table-footer-group",[["display","table-footer-group"]]),t("table-header-group",[["display","table-header-group"]]),t("table-row-group",[["display","table-row\
-group"]]),t("table-row",[["display","table-row"]]),t("flow-root",[["display","flow-root"]]),t("flex",[["display","flex"]]),t("grid",[["display","grid"]]),t("in\
line-grid",[["display","inline-grid"]]),t("contents",[["display","contents"]]),t("list-item",[["display","list-item"]]),t("field-sizing-content",[["field-sizing",
"content"]]),t("field-sizing-fixed",[["field-sizing","fixed"]]),a("aspect",{themeKeys:["--aspect"],handleBareValue:({fraction:l})=>{if(l===null)return null;let[
h,w]=M(l,"/");return!Q(h)||!Q(w)?null:l},handle:l=>[o("aspect-ratio",l)],staticValues:{auto:[o("aspect-ratio","auto")],square:[o("aspect-ratio","1 / 1")]}});for(let[
l,h]of[["full","100%"],["svw","100svw"],["lvw","100lvw"],["dvw","100dvw"],["svh","100svh"],["lvh","100lvh"],["dvh","100dvh"],["min","min-content"],["max","max-c\
ontent"],["fit","fit-content"]])t(`size-${l}`,[["--tw-sort","size"],["width",h],["height",h]]),t(`w-${l}`,[["width",h]]),t(`h-${l}`,[["height",h]]),t(`min-w-${l}`,
[["min-width",h]]),t(`min-h-${l}`,[["min-height",h]]),t(`max-w-${l}`,[["max-width",h]]),t(`max-h-${l}`,[["max-height",h]]);t("size-auto",[["--tw-sort","size"],[
"width","auto"],["height","auto"]]),t("w-auto",[["width","auto"]]),t("h-auto",[["height","auto"]]),t("min-w-auto",[["min-width","auto"]]),t("min-h-auto",[["min-\
height","auto"]]),t("h-lh",[["height","1lh"]]),t("min-h-lh",[["min-height","1lh"]]),t("max-h-lh",[["max-height","1lh"]]),t("w-screen",[["width","100vw"]]),t("mi\
n-w-screen",[["min-width","100vw"]]),t("max-w-screen",[["max-width","100vw"]]),t("h-screen",[["height","100vh"]]),t("min-h-screen",[["min-height","100vh"]]),t("\
max-h-screen",[["max-height","100vh"]]),t("max-w-none",[["max-width","none"]]),t("max-h-none",[["max-height","none"]]),i("size",["--size","--spacing"],l=>[o("--\
tw-sort","size"),o("width",l),o("height",l)],{supportsFractions:!0});for(let[l,h,w]of[["w",["--width","--spacing","--container"],"width"],["min-w",["--min-width",
"--spacing","--container"],"min-width"],["max-w",["--max-width","--spacing","--container"],"max-width"],["h",["--height","--spacing"],"height"],["min-h",["--min\
-height","--height","--spacing"],"min-height"],["max-h",["--max-height","--height","--spacing"],"max-height"]])i(l,h,A=>[o(w,A)],{supportsFractions:!0});for(let[
l,h]of[["full","100%"],["min","min-content"],["max","max-content"],["fit","fit-content"]])t(`inline-${l}`,[["inline-size",h]]),t(`block-${l}`,[["block-size",h]]),
t(`min-inline-${l}`,[["min-inline-size",h]]),t(`min-block-${l}`,[["min-block-size",h]]),t(`max-inline-${l}`,[["max-inline-size",h]]),t(`max-block-${l}`,[["max-b\
lock-size",h]]);for(let[l,h]of[["svw","100svw"],["lvw","100lvw"],["dvw","100dvw"]])t(`inline-${l}`,[["inline-size",h]]),t(`min-inline-${l}`,[["min-inline-size",
h]]),t(`max-inline-${l}`,[["max-inline-size",h]]);for(let[l,h]of[["svh","100svh"],["lvh","100lvh"],["dvh","100dvh"]])t(`block-${l}`,[["block-size",h]]),t(`min-b\
lock-${l}`,[["min-block-size",h]]),t(`max-block-${l}`,[["max-block-size",h]]);t("inline-auto",[["inline-size","auto"]]),t("block-auto",[["block-size","auto"]]),
t("min-inline-auto",[["min-inline-size","auto"]]),t("min-block-auto",[["min-block-size","auto"]]),t("block-lh",[["block-size","1lh"]]),t("min-block-lh",[["min-b\
lock-size","1lh"]]),t("max-block-lh",[["max-block-size","1lh"]]),t("inline-screen",[["inline-size","100vw"]]),t("min-inline-screen",[["min-inline-size","100vw"]]),
t("max-inline-screen",[["max-inline-size","100vw"]]),t("block-screen",[["block-size","100vh"]]),t("min-block-screen",[["min-block-size","100vh"]]),t("max-block-\
screen",[["max-block-size","100vh"]]),t("max-inline-none",[["max-inline-size","none"]]),t("max-block-none",[["max-block-size","none"]]);for(let[l,h,w]of[["inlin\
e",["--spacing","--container"],"inline-size"],["min-inline",["--spacing","--container"],"min-inline-size"],["max-inline",["--spacing","--container"],"max-inline\
-size"],["block",["--spacing"],"block-size"],["min-block",["--spacing"],"min-block-size"],["max-block",["--spacing"],"max-block-size"]])i(l,h,A=>[o(w,A)],{supportsFractions:!0});
r.static("container",()=>{let l=[...e.namespace("--breakpoint").values()];l.sort((w,A)=>ut(w,A,"asc"));let h=[o("--tw-sort","--tw-container-component"),o("width",
"100%")];for(let w of l)h.push(H("@media",`(width >= ${w})`,[o("max-width",w)]));return h}),t("flex-auto",[["flex","auto"]]),t("flex-initial",[["flex","0 auto"]]),
t("flex-none",[["flex","none"]]),r.functional("flex",l=>{if(l.value){if(l.value.kind==="arbitrary")return l.modifier?void 0:[o("flex",l.value.value)];if(l.value.
fraction){let[h,w]=M(l.value.fraction,"/");return!O(h)||!O(w)?void 0:[o("flex",`calc(${l.value.fraction} * 100%)`)]}if(O(l.value.value))return l.modifier?void 0:
[o("flex",l.value.value)]}}),n("flex",()=>[{supportsFractions:!0},{values:Array.from({length:12},(l,h)=>`${h+1}`)}]),a("shrink",{defaultValue:"1",handleBareValue:({
value:l})=>O(l)?l:null,handle:l=>[o("flex-shrink",l)]}),a("grow",{defaultValue:"1",handleBareValue:({value:l})=>O(l)?l:null,handle:l=>[o("flex-grow",l)]}),n("sh\
rink",()=>[{values:["0"],valueThemeKeys:[],hasDefaultValue:!0}]),n("grow",()=>[{values:["0"],valueThemeKeys:[],hasDefaultValue:!0}]),t("basis-auto",[["flex-basi\
s","auto"]]),t("basis-full",[["flex-basis","100%"]]),i("basis",["--flex-basis","--spacing","--container"],l=>[o("flex-basis",l)],{supportsFractions:!0}),t("tabl\
e-auto",[["table-layout","auto"]]),t("table-fixed",[["table-layout","fixed"]]),t("caption-top",[["caption-side","top"]]),t("caption-bottom",[["caption-side","bo\
ttom"]]),t("border-collapse",[["border-collapse","collapse"]]),t("border-separate",[["border-collapse","separate"]]);let d=()=>P([z("--tw-border-spacing-x","0",
"<length>"),z("--tw-border-spacing-y","0","<length>")]);i("border-spacing",["--border-spacing","--spacing"],l=>[d(),o("--tw-border-spacing-x",l),o("--tw-border-\
spacing-y",l),o("border-spacing","var(--tw-border-spacing-x) var(--tw-border-spacing-y)")]),i("border-spacing-x",["--border-spacing","--spacing"],l=>[d(),o("--t\
w-border-spacing-x",l),o("border-spacing","var(--tw-border-spacing-x) var(--tw-border-spacing-y)")]),i("border-spacing-y",["--border-spacing","--spacing"],l=>[d(),
o("--tw-border-spacing-y",l),o("border-spacing","var(--tw-border-spacing-x) var(--tw-border-spacing-y)")]),a("origin",{themeKeys:["--transform-origin"],handle:l=>[
o("transform-origin",l)],staticValues:{center:[o("transform-origin","center")],top:[o("transform-origin","top")],"top-right":[o("transform-origin","100% 0")],right:[
o("transform-origin","100%")],"bottom-right":[o("transform-origin","100% 100%")],bottom:[o("transform-origin","bottom")],"bottom-left":[o("transform-origin","0 \
100%")],left:[o("transform-origin","0")],"top-left":[o("transform-origin","0 0")]}}),a("perspective-origin",{themeKeys:["--perspective-origin"],handle:l=>[o("pe\
rspective-origin",l)],staticValues:{center:[o("perspective-origin","center")],top:[o("perspective-origin","top")],"top-right":[o("perspective-origin","100% 0")],
right:[o("perspective-origin","100%")],"bottom-right":[o("perspective-origin","100% 100%")],bottom:[o("perspective-origin","bottom")],"bottom-left":[o("perspect\
ive-origin","0 100%")],left:[o("perspective-origin","0")],"top-left":[o("perspective-origin","0 0")]}}),a("perspective",{themeKeys:["--perspective"],handle:l=>[
o("perspective",l)],staticValues:{none:[o("perspective","none")]}});let u=()=>P([z("--tw-translate-x","0"),z("--tw-translate-y","0"),z("--tw-translate-z","0")]);
t("translate-none",[["translate","none"]]),t("-translate-full",[u,["--tw-translate-x","-100%"],["--tw-translate-y","-100%"],["translate","var(--tw-translate-x) \
var(--tw-translate-y)"]]),t("translate-full",[u,["--tw-translate-x","100%"],["--tw-translate-y","100%"],["translate","var(--tw-translate-x) var(--tw-translate-y\
)"]]),i("translate",["--translate","--spacing"],l=>[u(),o("--tw-translate-x",l),o("--tw-translate-y",l),o("translate","var(--tw-translate-x) var(--tw-translate-\
y)")],{supportsNegative:!0,supportsFractions:!0});for(let l of["x","y"])t(`-translate-${l}-full`,[u,[`--tw-translate-${l}`,"-100%"],["translate","var(--tw-trans\
late-x) var(--tw-translate-y)"]]),t(`translate-${l}-full`,[u,[`--tw-translate-${l}`,"100%"],["translate","var(--tw-translate-x) var(--tw-translate-y)"]]),i(`tra\
nslate-${l}`,["--translate","--spacing"],h=>[u(),o(`--tw-translate-${l}`,h),o("translate","var(--tw-translate-x) var(--tw-translate-y)")],{supportsNegative:!0,supportsFractions:!0});
i("translate-z",["--translate","--spacing"],l=>[u(),o("--tw-translate-z",l),o("translate","var(--tw-translate-x) var(--tw-translate-y) var(--tw-translate-z)")],
{supportsNegative:!0}),t("translate-3d",[u,["translate","var(--tw-translate-x) var(--tw-translate-y) var(--tw-translate-z)"]]);let c=()=>P([z("--tw-scale-x","1"),
z("--tw-scale-y","1"),z("--tw-scale-z","1")]);t("scale-none",[["scale","none"]]);function m({negative:l}){return h=>{if(!h.value||h.modifier)return;let w;return h.
value.kind==="arbitrary"?(w=h.value.value,w=l?`calc(${w} * -1)`:w,[o("scale",w)]):(w=e.resolve(h.value.value,["--scale"]),!w&&O(h.value.value)&&(w=`${h.value.value}\
%`),w?(w=l?`calc(${w} * -1)`:w,[c(),o("--tw-scale-x",w),o("--tw-scale-y",w),o("--tw-scale-z",w),o("scale","var(--tw-scale-x) var(--tw-scale-y)")]):void 0)}}r.functional(
"-scale",m({negative:!0})),r.functional("scale",m({negative:!1})),n("scale",()=>[{supportsNegative:!0,values:["0","50","75","90","95","100","105","110","125","1\
50","200"],valueThemeKeys:["--scale"]}]);for(let l of["x","y","z"])a(`scale-${l}`,{supportsNegative:!0,themeKeys:["--scale"],handleBareValue:({value:h})=>O(h)?`${h}\
%`:null,handle:h=>[c(),o(`--tw-scale-${l}`,h),o("scale",`var(--tw-scale-x) var(--tw-scale-y)${l==="z"?" var(--tw-scale-z)":""}`)]}),n(`scale-${l}`,()=>[{supportsNegative:!0,
values:["0","50","75","90","95","100","105","110","125","150","200"],valueThemeKeys:["--scale"]}]);t("scale-3d",[c,["scale","var(--tw-scale-x) var(--tw-scale-y)\
 var(--tw-scale-z)"]]),t("rotate-none",[["rotate","none"]]);function f({negative:l}){return h=>{if(!h.value||h.modifier)return;let w;if(h.value.kind==="arbitrar\
y"){w=h.value.value;let A=h.value.dataType??G(w,["angle","vector"]);if(A==="vector")return[o("rotate",`${w} var(--tw-rotate)`)];if(A!=="angle")return[o("rotate",
l?`calc(${w} * -1)`:w)]}else if(w=e.resolve(h.value.value,["--rotate"]),!w&&O(h.value.value)&&(w=`${h.value.value}deg`),!w)return;return[o("rotate",l?`calc(${w}\
 * -1)`:w)]}}r.functional("-rotate",f({negative:!0})),r.functional("rotate",f({negative:!1})),n("rotate",()=>[{supportsNegative:!0,values:["0","1","2","3","6","\
12","45","90","180"],valueThemeKeys:["--rotate"]}]);{let l=["var(--tw-rotate-x,)","var(--tw-rotate-y,)","var(--tw-rotate-z,)","var(--tw-skew-x,)","var(--tw-skew\
-y,)"].join(" "),h=()=>P([z("--tw-rotate-x"),z("--tw-rotate-y"),z("--tw-rotate-z"),z("--tw-skew-x"),z("--tw-skew-y")]);for(let w of["x","y","z"])a(`rotate-${w}`,
{supportsNegative:!0,themeKeys:["--rotate"],handleBareValue:({value:A})=>O(A)?`${A}deg`:null,handle:A=>[h(),o(`--tw-rotate-${w}`,`rotate${w.toUpperCase()}(${A})`),
o("transform",l)]}),n(`rotate-${w}`,()=>[{supportsNegative:!0,values:["0","1","2","3","6","12","45","90","180"],valueThemeKeys:["--rotate"]}]);a("skew",{supportsNegative:!0,
themeKeys:["--skew"],handleBareValue:({value:w})=>O(w)?`${w}deg`:null,handle:w=>[h(),o("--tw-skew-x",`skewX(${w})`),o("--tw-skew-y",`skewY(${w})`),o("transform",
l)]}),a("skew-x",{supportsNegative:!0,themeKeys:["--skew"],handleBareValue:({value:w})=>O(w)?`${w}deg`:null,handle:w=>[h(),o("--tw-skew-x",`skewX(${w})`),o("tra\
nsform",l)]}),a("skew-y",{supportsNegative:!0,themeKeys:["--skew"],handleBareValue:({value:w})=>O(w)?`${w}deg`:null,handle:w=>[h(),o("--tw-skew-y",`skewY(${w})`),
o("transform",l)]}),n("skew",()=>[{supportsNegative:!0,values:["0","1","2","3","6","12"],valueThemeKeys:["--skew"]}]),n("skew-x",()=>[{supportsNegative:!0,values:[
"0","1","2","3","6","12"],valueThemeKeys:["--skew"]}]),n("skew-y",()=>[{supportsNegative:!0,values:["0","1","2","3","6","12"],valueThemeKeys:["--skew"]}]),r.functional(
"transform",w=>{if(w.modifier)return;let A=null;if(w.value?w.value.kind==="arbitrary"&&(A=w.value.value):A=l,A!==null)return[h(),o("transform",A)]}),n("transfor\
m",()=>[{hasDefaultValue:!0}]),t("transform-cpu",[["transform",l]]),t("transform-gpu",[["transform",`translateZ(0) ${l}`]]),t("transform-none",[["transform","no\
ne"]])}a("zoom",{handleBareValue:({value:l})=>O(l)?`${l}%`:null,handle:l=>[o("zoom",l)]}),n("zoom",()=>[{values:["50","75","90","95","100","105","110","125","15\
0","200"]}]),t("transform-flat",[["transform-style","flat"]]),t("transform-3d",[["transform-style","preserve-3d"]]),t("transform-content",[["transform-box","con\
tent-box"]]),t("transform-border",[["transform-box","border-box"]]),t("transform-fill",[["transform-box","fill-box"]]),t("transform-stroke",[["transform-box","s\
troke-box"]]),t("transform-view",[["transform-box","view-box"]]),t("backface-visible",[["backface-visibility","visible"]]),t("backface-hidden",[["backface-visib\
ility","hidden"]]);for(let l of["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertic\
al-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","\
se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out"])t(`cursor-${l}`,[["cursor",l]]);a("cursor",{themeKeys:["--curso\
r"],handle:l=>[o("cursor",l)]});for(let l of["auto","none","manipulation"])t(`touch-${l}`,[["touch-action",l]]);let p=()=>P([z("--tw-pan-x"),z("--tw-pan-y"),z("\
--tw-pinch-zoom")]);for(let l of["x","left","right"])t(`touch-pan-${l}`,[p,["--tw-pan-x",`pan-${l}`],["touch-action","var(--tw-pan-x,) var(--tw-pan-y,) var(--tw\
-pinch-zoom,)"]]);for(let l of["y","up","down"])t(`touch-pan-${l}`,[p,["--tw-pan-y",`pan-${l}`],["touch-action","var(--tw-pan-x,) var(--tw-pan-y,) var(--tw-pinc\
h-zoom,)"]]);t("touch-pinch-zoom",[p,["--tw-pinch-zoom","pinch-zoom"],["touch-action","var(--tw-pan-x,) var(--tw-pan-y,) var(--tw-pinch-zoom,)"]]);for(let l of[
"none","text","all","auto"])t(`select-${l}`,[["-webkit-user-select",l],["user-select",l]]);t("resize-none",[["resize","none"]]),t("resize-x",[["resize","horizon\
tal"]]),t("resize-y",[["resize","vertical"]]),t("resize",[["resize","both"]]),t("snap-none",[["scroll-snap-type","none"]]);let g=()=>P([z("--tw-scroll-snap-stri\
ctness","proximity","*")]);for(let l of["x","y","both"])t(`snap-${l}`,[g,["scroll-snap-type",`${l} var(--tw-scroll-snap-strictness)`]]);t("snap-mandatory",[g,["\
--tw-scroll-snap-strictness","mandatory"]]),t("snap-proximity",[g,["--tw-scroll-snap-strictness","proximity"]]),t("snap-align-none",[["scroll-snap-align","none"]]),
t("snap-start",[["scroll-snap-align","start"]]),t("snap-end",[["scroll-snap-align","end"]]),t("snap-center",[["scroll-snap-align","center"]]),t("snap-normal",[[
"scroll-snap-stop","normal"]]),t("snap-always",[["scroll-snap-stop","always"]]);for(let[l,h]of[["scroll-m","scroll-margin"],["scroll-mx","scroll-margin-inline"],
["scroll-my","scroll-margin-block"],["scroll-ms","scroll-margin-inline-start"],["scroll-me","scroll-margin-inline-end"],["scroll-mbs","scroll-margin-block-start"],
["scroll-mbe","scroll-margin-block-end"],["scroll-mt","scroll-margin-top"],["scroll-mr","scroll-margin-right"],["scroll-mb","scroll-margin-bottom"],["scroll-ml",
"scroll-margin-left"]])i(l,["--scroll-margin","--spacing"],w=>[o(h,w)],{supportsNegative:!0});for(let[l,h]of[["scroll-p","scroll-padding"],["scroll-px","scroll-\
padding-inline"],["scroll-py","scroll-padding-block"],["scroll-ps","scroll-padding-inline-start"],["scroll-pe","scroll-padding-inline-end"],["scroll-pbs","scrol\
l-padding-block-start"],["scroll-pbe","scroll-padding-block-end"],["scroll-pt","scroll-padding-top"],["scroll-pr","scroll-padding-right"],["scroll-pb","scroll-p\
adding-bottom"],["scroll-pl","scroll-padding-left"]])i(l,["--scroll-padding","--spacing"],w=>[o(h,w)]);t("list-inside",[["list-style-position","inside"]]),t("li\
st-outside",[["list-style-position","outside"]]),a("list",{themeKeys:["--list-style-type"],handle:l=>[o("list-style-type",l)],staticValues:{none:[o("list-style-\
type","none")],disc:[o("list-style-type","disc")],decimal:[o("list-style-type","decimal")]}}),a("list-image",{themeKeys:["--list-style-image"],handle:l=>[o("lis\
t-style-image",l)],staticValues:{none:[o("list-style-image","none")]}}),t("appearance-none",[["appearance","none"]]),t("appearance-auto",[["appearance","auto"]]),
t("scheme-normal",[["color-scheme","normal"]]),t("scheme-dark",[["color-scheme","dark"]]),t("scheme-light",[["color-scheme","light"]]),t("scheme-light-dark",[["\
color-scheme","light dark"]]),t("scheme-only-dark",[["color-scheme","only dark"]]),t("scheme-only-light",[["color-scheme","only light"]]),a("columns",{themeKeys:[
"--columns","--container"],handleBareValue:({value:l})=>O(l)?l:null,handle:l=>[o("columns",l)],staticValues:{auto:[o("columns","auto")]}}),n("columns",()=>[{values:Array.
from({length:12},(l,h)=>`${h+1}`),valueThemeKeys:["--columns","--container"]}]);for(let l of["auto","avoid","all","avoid-page","page","left","right","column"])t(
`break-before-${l}`,[["break-before",l]]);for(let l of["auto","avoid","avoid-page","avoid-column"])t(`break-inside-${l}`,[["break-inside",l]]);for(let l of["aut\
o","avoid","all","avoid-page","page","left","right","column"])t(`break-after-${l}`,[["break-after",l]]);t("grid-flow-row",[["grid-auto-flow","row"]]),t("grid-fl\
ow-col",[["grid-auto-flow","column"]]),t("grid-flow-dense",[["grid-auto-flow","dense"]]),t("grid-flow-row-dense",[["grid-auto-flow","row dense"]]),t("grid-flow-\
col-dense",[["grid-auto-flow","column dense"]]),a("auto-cols",{themeKeys:["--grid-auto-columns"],handle:l=>[o("grid-auto-columns",l)],staticValues:{auto:[o("gri\
d-auto-columns","auto")],min:[o("grid-auto-columns","min-content")],max:[o("grid-auto-columns","max-content")],fr:[o("grid-auto-columns","minmax(0, 1fr)")]}}),a(
"auto-rows",{themeKeys:["--grid-auto-rows"],handle:l=>[o("grid-auto-rows",l)],staticValues:{auto:[o("grid-auto-rows","auto")],min:[o("grid-auto-rows","min-conte\
nt")],max:[o("grid-auto-rows","max-content")],fr:[o("grid-auto-rows","minmax(0, 1fr)")]}}),a("grid-cols",{themeKeys:["--grid-template-columns"],handleBareValue:({
value:l})=>Ct(l)?`repeat(${l}, minmax(0, 1fr))`:null,handle:l=>[o("grid-template-columns",l)],staticValues:{none:[o("grid-template-columns","none")],subgrid:[o(
"grid-template-columns","subgrid")]}}),a("grid-rows",{themeKeys:["--grid-template-rows"],handleBareValue:({value:l})=>Ct(l)?`repeat(${l}, minmax(0, 1fr))`:null,
handle:l=>[o("grid-template-rows",l)],staticValues:{none:[o("grid-template-rows","none")],subgrid:[o("grid-template-rows","subgrid")]}}),n("grid-cols",()=>[{values:Array.
from({length:12},(l,h)=>`${h+1}`),valueThemeKeys:["--grid-template-columns"]}]),n("grid-rows",()=>[{values:Array.from({length:12},(l,h)=>`${h+1}`),valueThemeKeys:[
"--grid-template-rows"]}]),t("flex-row",[["flex-direction","row"]]),t("flex-row-reverse",[["flex-direction","row-reverse"]]),t("flex-col",[["flex-direction","co\
lumn"]]),t("flex-col-reverse",[["flex-direction","column-reverse"]]),t("flex-wrap",[["flex-wrap","wrap"]]),t("flex-nowrap",[["flex-wrap","nowrap"]]),t("flex-wra\
p-reverse",[["flex-wrap","wrap-reverse"]]),t("place-content-center",[["place-content","center"]]),t("place-content-start",[["place-content","start"]]),t("place-\
content-end",[["place-content","end"]]),t("place-content-center-safe",[["place-content","safe center"]]),t("place-content-end-safe",[["place-content","safe end"]]),
t("place-content-between",[["place-content","space-between"]]),t("place-content-around",[["place-content","space-around"]]),t("place-content-evenly",[["place-co\
ntent","space-evenly"]]),t("place-content-baseline",[["place-content","baseline"]]),t("place-content-stretch",[["place-content","stretch"]]),t("place-items-cent\
er",[["place-items","center"]]),t("place-items-start",[["place-items","start"]]),t("place-items-end",[["place-items","end"]]),t("place-items-center-safe",[["pla\
ce-items","safe center"]]),t("place-items-end-safe",[["place-items","safe end"]]),t("place-items-baseline",[["place-items","baseline"]]),t("place-items-stretch",
[["place-items","stretch"]]),t("content-normal",[["align-content","normal"]]),t("content-center",[["align-content","center"]]),t("content-start",[["align-conten\
t","flex-start"]]),t("content-end",[["align-content","flex-end"]]),t("content-center-safe",[["align-content","safe center"]]),t("content-end-safe",[["align-cont\
ent","safe flex-end"]]),t("content-between",[["align-content","space-between"]]),t("content-around",[["align-content","space-around"]]),t("content-evenly",[["al\
ign-content","space-evenly"]]),t("content-baseline",[["align-content","baseline"]]),t("content-stretch",[["align-content","stretch"]]),t("items-center",[["align\
-items","center"]]),t("items-start",[["align-items","flex-start"]]),t("items-end",[["align-items","flex-end"]]),t("items-center-safe",[["align-items","safe cent\
er"]]),t("items-end-safe",[["align-items","safe flex-end"]]),t("items-baseline",[["align-items","baseline"]]),t("items-baseline-last",[["align-items","last base\
line"]]),t("items-stretch",[["align-items","stretch"]]),t("justify-normal",[["justify-content","normal"]]),t("justify-center",[["justify-content","center"]]),t(
"justify-start",[["justify-content","flex-start"]]),t("justify-end",[["justify-content","flex-end"]]),t("justify-center-safe",[["justify-content","safe center"]]),
t("justify-end-safe",[["justify-content","safe flex-end"]]),t("justify-between",[["justify-content","space-between"]]),t("justify-around",[["justify-content","s\
pace-around"]]),t("justify-evenly",[["justify-content","space-evenly"]]),t("justify-baseline",[["justify-content","baseline"]]),t("justify-stretch",[["justify-c\
ontent","stretch"]]),t("justify-items-normal",[["justify-items","normal"]]),t("justify-items-center",[["justify-items","center"]]),t("justify-items-start",[["ju\
stify-items","start"]]),t("justify-items-end",[["justify-items","end"]]),t("justify-items-center-safe",[["justify-items","safe center"]]),t("justify-items-end-s\
afe",[["justify-items","safe end"]]),t("justify-items-stretch",[["justify-items","stretch"]]),i("gap",["--gap","--spacing"],l=>[o("gap",l)]),i("gap-x",["--gap",
"--spacing"],l=>[o("column-gap",l)]),i("gap-y",["--gap","--spacing"],l=>[o("row-gap",l)]),i("space-x",["--space","--spacing"],l=>[P([z("--tw-space-x-reverse","0")]),
Y(":where(& > :not(:last-child))",[o("--tw-sort","row-gap"),o("--tw-space-x-reverse","0"),o("margin-inline-start",`calc(${l} * var(--tw-space-x-reverse))`),o("m\
argin-inline-end",`calc(${l} * calc(1 - var(--tw-space-x-reverse)))`)])],{supportsNegative:!0}),i("space-y",["--space","--spacing"],l=>[P([z("--tw-space-y-rever\
se","0")]),Y(":where(& > :not(:last-child))",[o("--tw-sort","column-gap"),o("--tw-space-y-reverse","0"),o("margin-block-start",`calc(${l} * var(--tw-space-y-rev\
erse))`),o("margin-block-end",`calc(${l} * calc(1 - var(--tw-space-y-reverse)))`)])],{supportsNegative:!0}),t("space-x-reverse",[()=>P([z("--tw-space-x-reverse",
"0")]),()=>Y(":where(& > :not(:last-child))",[o("--tw-sort","row-gap"),o("--tw-space-x-reverse","1")])]),t("space-y-reverse",[()=>P([z("--tw-space-y-reverse","0")]),
()=>Y(":where(& > :not(:last-child))",[o("--tw-sort","column-gap"),o("--tw-space-y-reverse","1")])]),t("accent-auto",[["accent-color","auto"]]),s("accent",{themeKeys:[
"--accent-color","--color"],handle:l=>[o("accent-color",l)]}),s("caret",{themeKeys:["--caret-color","--color"],handle:l=>[o("caret-color",l)]}),s("divide",{themeKeys:[
"--divide-color","--border-color","--color"],handle:l=>[Y(":where(& > :not(:last-child))",[o("--tw-sort","divide-color"),o("border-color",l)])]}),t("place-self-\
auto",[["place-self","auto"]]),t("place-self-start",[["place-self","start"]]),t("place-self-end",[["place-self","end"]]),t("place-self-center",[["place-self","c\
enter"]]),t("place-self-end-safe",[["place-self","safe end"]]),t("place-self-center-safe",[["place-self","safe center"]]),t("place-self-stretch",[["place-self",
"stretch"]]),t("self-auto",[["align-self","auto"]]),t("self-start",[["align-self","flex-start"]]),t("self-end",[["align-self","flex-end"]]),t("self-center",[["a\
lign-self","center"]]),t("self-end-safe",[["align-self","safe flex-end"]]),t("self-center-safe",[["align-self","safe center"]]),t("self-stretch",[["align-self",
"stretch"]]),t("self-baseline",[["align-self","baseline"]]),t("self-baseline-last",[["align-self","last baseline"]]),t("justify-self-auto",[["justify-self","aut\
o"]]),t("justify-self-start",[["justify-self","flex-start"]]),t("justify-self-end",[["justify-self","flex-end"]]),t("justify-self-center",[["justify-self","cent\
er"]]),t("justify-self-end-safe",[["justify-self","safe flex-end"]]),t("justify-self-center-safe",[["justify-self","safe center"]]),t("justify-self-stretch",[["\
justify-self","stretch"]]);for(let l of["auto","hidden","clip","visible","scroll"])t(`overflow-${l}`,[["overflow",l]]),t(`overflow-x-${l}`,[["overflow-x",l]]),t(
`overflow-y-${l}`,[["overflow-y",l]]);for(let l of["auto","contain","none"])t(`overscroll-${l}`,[["overscroll-behavior",l]]),t(`overscroll-x-${l}`,[["overscroll\
-behavior-x",l]]),t(`overscroll-y-${l}`,[["overscroll-behavior-y",l]]);t("scroll-auto",[["scroll-behavior","auto"]]),t("scroll-smooth",[["scroll-behavior","smoo\
th"]]),t("scrollbar-auto",[["scrollbar-width","auto"]]),t("scrollbar-thin",[["scrollbar-width","thin"]]),t("scrollbar-none",[["scrollbar-width","none"]]);{let l=()=>P(
[z("--tw-scrollbar-thumb","#0000","<color>"),z("--tw-scrollbar-track","#0000","<color>")]);s("scrollbar-thumb",{themeKeys:["--color"],handle:h=>[l(),o("--tw-scr\
ollbar-thumb",h),o("scrollbar-color","var(--tw-scrollbar-thumb) var(--tw-scrollbar-track)")]}),s("scrollbar-track",{themeKeys:["--color"],handle:h=>[l(),o("--tw\
-scrollbar-track",h),o("scrollbar-color","var(--tw-scrollbar-thumb) var(--tw-scrollbar-track)")]})}t("scrollbar-gutter-auto",[["scrollbar-gutter","auto"]]),t("s\
crollbar-gutter-stable",[["scrollbar-gutter","stable"]]),t("scrollbar-gutter-both",[["scrollbar-gutter","stable both-edges"]]),t("truncate",[["overflow","hidden"],
["text-overflow","ellipsis"],["white-space","nowrap"]]),t("text-ellipsis",[["text-overflow","ellipsis"]]),t("text-clip",[["text-overflow","clip"]]),t("hyphens-n\
one",[["-webkit-hyphens","none"],["hyphens","none"]]),t("hyphens-manual",[["-webkit-hyphens","manual"],["hyphens","manual"]]),t("hyphens-auto",[["-webkit-hyphen\
s","auto"],["hyphens","auto"]]),t("whitespace-normal",[["white-space","normal"]]),t("whitespace-nowrap",[["white-space","nowrap"]]),t("whitespace-pre",[["white-\
space","pre"]]),t("whitespace-pre-line",[["white-space","pre-line"]]),t("whitespace-pre-wrap",[["white-space","pre-wrap"]]),t("whitespace-break-spaces",[["white\
-space","break-spaces"]]),a("tab",{handleBareValue:({value:l})=>O(l)?l:null,handle:l=>[o("tab-size",l)]}),n("tab",()=>[{values:["2","4","8"]}]),t("text-wrap",[[
"text-wrap","wrap"]]),t("text-nowrap",[["text-wrap","nowrap"]]),t("text-balance",[["text-wrap","balance"]]),t("text-pretty",[["text-wrap","pretty"]]),t("break-n\
ormal",[["overflow-wrap","normal"],["word-break","normal"]]),t("break-all",[["word-break","break-all"]]),t("break-keep",[["word-break","keep-all"]]),t("wrap-any\
where",[["overflow-wrap","anywhere"]]),t("wrap-break-word",[["overflow-wrap","break-word"]]),t("wrap-normal",[["overflow-wrap","normal"]]);for(let[l,h]of[["roun\
ded",["border-radius"]],["rounded-s",["border-start-start-radius","border-end-start-radius"]],["rounded-e",["border-start-end-radius","border-end-end-radius"]],
["rounded-t",["border-top-left-radius","border-top-right-radius"]],["rounded-r",["border-top-right-radius","border-bottom-right-radius"]],["rounded-b",["border-\
bottom-right-radius","border-bottom-left-radius"]],["rounded-l",["border-top-left-radius","border-bottom-left-radius"]],["rounded-ss",["border-start-start-radiu\
s"]],["rounded-se",["border-start-end-radius"]],["rounded-ee",["border-end-end-radius"]],["rounded-es",["border-end-start-radius"]],["rounded-tl",["border-top-l\
eft-radius"]],["rounded-tr",["border-top-right-radius"]],["rounded-br",["border-bottom-right-radius"]],["rounded-bl",["border-bottom-left-radius"]]])a(l,{themeKeys:[
"--radius"],handle:w=>h.map(A=>o(A,w)),staticValues:{none:h.map(w=>o(w,"0")),full:h.map(w=>o(w,"calc(infinity * 1px)"))}});t("border-solid",[["--tw-border-style",
"solid"],["border-style","solid"]]),t("border-dashed",[["--tw-border-style","dashed"],["border-style","dashed"]]),t("border-dotted",[["--tw-border-style","dotte\
d"],["border-style","dotted"]]),t("border-double",[["--tw-border-style","double"],["border-style","double"]]),t("border-hidden",[["--tw-border-style","hidden"],
["border-style","hidden"]]),t("border-none",[["--tw-border-style","none"],["border-style","none"]]);{let l=function(w,A){r.functional(w,b=>{if(!b.value){if(b.modifier)
return;let C=e.get(["--default-border-width"])??"1px",F=A.width(C);return F?[h(),...F]:void 0}if(b.value.kind==="arbitrary"){let C=b.value.value;switch(b.value.
dataType??G(C,["color","line-width","length"])){case"line-width":case"length":{if(b.modifier)return;let F=A.width(C);return F?[h(),...F]:void 0}default:return C=
J(C,b.modifier,e),C===null?void 0:A.color(C)}}{let C=ee(b,e,["--border-color","--color"]);if(C)return A.color(C)}{if(b.modifier)return;let C=e.resolve(b.value.value,
["--border-width"]);if(C){let F=A.width(C);return F?[h(),...F]:void 0}if(O(b.value.value)){let F=A.width(`${b.value.value}px`);return F?[h(),...F]:void 0}}}),n(
w,()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--border-color","--color"],modifiers:Array.from({length:21},(b,C)=>`${C*5}`),hasDefaultValue:!0},
{values:["0","2","4","8"],valueThemeKeys:["--border-width"]}])};var v=l;let h=()=>P([z("--tw-border-style","solid")]);l("border",{width:w=>[o("border-style","va\
r(--tw-border-style)"),o("border-width",w)],color:w=>[o("border-color",w)]}),l("border-x",{width:w=>[o("border-inline-style","var(--tw-border-style)"),o("border\
-inline-width",w)],color:w=>[o("border-inline-color",w)]}),l("border-y",{width:w=>[o("border-block-style","var(--tw-border-style)"),o("border-block-width",w)],color:w=>[
o("border-block-color",w)]}),l("border-s",{width:w=>[o("border-inline-start-style","var(--tw-border-style)"),o("border-inline-start-width",w)],color:w=>[o("bord\
er-inline-start-color",w)]}),l("border-e",{width:w=>[o("border-inline-end-style","var(--tw-border-style)"),o("border-inline-end-width",w)],color:w=>[o("border-i\
nline-end-color",w)]}),l("border-bs",{width:w=>[o("border-block-start-style","var(--tw-border-style)"),o("border-block-start-width",w)],color:w=>[o("border-bloc\
k-start-color",w)]}),l("border-be",{width:w=>[o("border-block-end-style","var(--tw-border-style)"),o("border-block-end-width",w)],color:w=>[o("border-block-end-\
color",w)]}),l("border-t",{width:w=>[o("border-top-style","var(--tw-border-style)"),o("border-top-width",w)],color:w=>[o("border-top-color",w)]}),l("border-r",{
width:w=>[o("border-right-style","var(--tw-border-style)"),o("border-right-width",w)],color:w=>[o("border-right-color",w)]}),l("border-b",{width:w=>[o("border-b\
ottom-style","var(--tw-border-style)"),o("border-bottom-width",w)],color:w=>[o("border-bottom-color",w)]}),l("border-l",{width:w=>[o("border-left-style","var(--\
tw-border-style)"),o("border-left-width",w)],color:w=>[o("border-left-color",w)]}),a("divide-x",{defaultValue:e.get(["--default-border-width"])??"1px",themeKeys:[
"--divide-width","--border-width"],handleBareValue:({value:w})=>O(w)?`${w}px`:null,handle:w=>[P([z("--tw-divide-x-reverse","0")]),Y(":where(& > :not(:last-child\
))",[o("--tw-sort","divide-x-width"),h(),o("--tw-divide-x-reverse","0"),o("border-inline-style","var(--tw-border-style)"),o("border-inline-start-width",`calc(${w}\
 * var(--tw-divide-x-reverse))`),o("border-inline-end-width",`calc(${w} * calc(1 - var(--tw-divide-x-reverse)))`)])]}),a("divide-y",{defaultValue:e.get(["--defa\
ult-border-width"])??"1px",themeKeys:["--divide-width","--border-width"],handleBareValue:({value:w})=>O(w)?`${w}px`:null,handle:w=>[P([z("--tw-divide-y-reverse",
"0")]),Y(":where(& > :not(:last-child))",[o("--tw-sort","divide-y-width"),h(),o("--tw-divide-y-reverse","0"),o("border-bottom-style","var(--tw-border-style)"),o(
"border-top-style","var(--tw-border-style)"),o("border-top-width",`calc(${w} * var(--tw-divide-y-reverse))`),o("border-bottom-width",`calc(${w} * calc(1 - var(-\
-tw-divide-y-reverse)))`)])]}),n("divide-x",()=>[{values:["0","2","4","8"],valueThemeKeys:["--divide-width","--border-width"],hasDefaultValue:!0}]),n("divide-y",
()=>[{values:["0","2","4","8"],valueThemeKeys:["--divide-width","--border-width"],hasDefaultValue:!0}]),t("divide-x-reverse",[()=>P([z("--tw-divide-x-reverse","\
0")]),()=>Y(":where(& > :not(:last-child))",[o("--tw-divide-x-reverse","1")])]),t("divide-y-reverse",[()=>P([z("--tw-divide-y-reverse","0")]),()=>Y(":where(& > \
:not(:last-child))",[o("--tw-divide-y-reverse","1")])]);for(let w of["solid","dashed","dotted","double","none"])t(`divide-${w}`,[()=>Y(":where(& > :not(:last-ch\
ild))",[o("--tw-sort","divide-style"),o("--tw-border-style",w),o("border-style",w)])])}t("bg-auto",[["background-size","auto"]]),t("bg-cover",[["background-size",
"cover"]]),t("bg-contain",[["background-size","contain"]]),a("bg-size",{handle(l){if(l)return[o("background-size",l)]}}),t("bg-fixed",[["background-attachment",
"fixed"]]),t("bg-local",[["background-attachment","local"]]),t("bg-scroll",[["background-attachment","scroll"]]),t("bg-top",[["background-position","top"]]),t("\
bg-top-left",[["background-position","left top"]]),t("bg-top-right",[["background-position","right top"]]),t("bg-bottom",[["background-position","bottom"]]),t("\
bg-bottom-left",[["background-position","left bottom"]]),t("bg-bottom-right",[["background-position","right bottom"]]),t("bg-left",[["background-position","left"]]),
t("bg-right",[["background-position","right"]]),t("bg-center",[["background-position","center"]]),a("bg-position",{handle(l){if(l)return[o("background-position",
l)]}}),t("bg-repeat",[["background-repeat","repeat"]]),t("bg-no-repeat",[["background-repeat","no-repeat"]]),t("bg-repeat-x",[["background-repeat","repeat-x"]]),
t("bg-repeat-y",[["background-repeat","repeat-y"]]),t("bg-repeat-round",[["background-repeat","round"]]),t("bg-repeat-space",[["background-repeat","space"]]),t(
"bg-none",[["background-image","none"]]);{let l=function(C){let F="in oklab";if(C?.kind==="named")switch(C.value){case"longer":case"shorter":case"increasing":case"\
decreasing":F=`in oklch ${C.value} hue`;break;default:F=`in ${C.value}`}else C?.kind==="arbitrary"&&(F=C.value);return F},h=function({negative:C}){return F=>{if(!F.
value)return;if(F.value.kind==="arbitrary"){if(F.modifier)return;let I=F.value.value;return(F.value.dataType??G(I,["angle"]))==="angle"?(I=C?`calc(${I} * -1)`:`${I}`,
[o("--tw-gradient-position",I),o("background-image",`linear-gradient(var(--tw-gradient-stops,${I}))`)]):C?void 0:[o("--tw-gradient-position",I),o("background-im\
age",`linear-gradient(var(--tw-gradient-stops,${I}))`)]}let T=F.value.value;if(!C&&b.has(T))T=b.get(T);else if(O(T))T=C?`calc(${T}deg * -1)`:`${T}deg`;else return;
let K=l(F.modifier);return[o("--tw-gradient-position",`${T}`),X("@supports (background-image: linear-gradient(in lab, red, red))",[o("--tw-gradient-position",`${T}\
 ${K}`)]),o("background-image","linear-gradient(var(--tw-gradient-stops))")]}},w=function({negative:C}){return F=>{if(F.value?.kind==="arbitrary"){if(F.modifier)
return;let I=F.value.value;return[o("--tw-gradient-position",I),o("background-image",`conic-gradient(var(--tw-gradient-stops,${I}))`)]}let T=l(F.modifier);if(!F.
value)return[o("--tw-gradient-position",T),o("background-image","conic-gradient(var(--tw-gradient-stops))")];let K=F.value.value;if(O(K))return K=C?`calc(${K}de\
g * -1)`:`${K}deg`,[o("--tw-gradient-position",`from ${K} ${T}`),o("background-image","conic-gradient(var(--tw-gradient-stops))")]}};var k=l,x=h,j=w;let A=["okl\
ab","oklch","srgb","hsl","longer","shorter","increasing","decreasing"],b=new Map([["to-t","to top"],["to-tr","to top right"],["to-r","to right"],["to-br","to bo\
ttom right"],["to-b","to bottom"],["to-bl","to bottom left"],["to-l","to left"],["to-tl","to top left"]]);r.functional("-bg-linear",h({negative:!0})),r.functional(
"bg-linear",h({negative:!1})),n("bg-linear",()=>[{values:[...b.keys()],modifiers:A},{values:["0","30","60","90","120","150","180","210","240","270","300","330"],
supportsNegative:!0,modifiers:A}]),r.functional("-bg-conic",w({negative:!0})),r.functional("bg-conic",w({negative:!1})),n("bg-conic",()=>[{hasDefaultValue:!0,modifiers:A},
{values:["0","30","60","90","120","150","180","210","240","270","300","330"],supportsNegative:!0,modifiers:A}]),r.functional("bg-radial",C=>{if(!C.value){let F=l(
C.modifier);return[o("--tw-gradient-position",F),o("background-image","radial-gradient(var(--tw-gradient-stops))")]}if(C.value.kind==="arbitrary"){if(C.modifier)
return;let F=C.value.value;return[o("--tw-gradient-position",F),o("background-image",`radial-gradient(var(--tw-gradient-stops,${F}))`)]}}),n("bg-radial",()=>[{hasDefaultValue:!0,
modifiers:A}])}r.functional("bg",l=>{if(l.value){if(l.value.kind==="arbitrary"){let h=l.value.value;switch(l.value.dataType??G(h,["image","color","percentage","\
position","bg-size","length","url"])){case"percentage":case"position":return l.modifier?void 0:[o("background-position",h)];case"bg-size":case"length":case"size":
return l.modifier?void 0:[o("background-size",h)];case"image":case"url":return l.modifier?void 0:[o("background-image",h)];default:return h=J(h,l.modifier,e),h===
null?void 0:[o("background-color",h)]}}{let h=ee(l,e,["--background-color","--color"]);if(h)return[o("background-color",h)]}{if(l.modifier)return;let h=e.resolve(
l.value.value,["--background-image"]);if(h)return[o("background-image",h)]}}}),n("bg",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--backgr\
ound-color","--color"],modifiers:Array.from({length:21},(l,h)=>`${h*5}`)},{values:[],valueThemeKeys:["--background-image"]}]);let $=()=>P([z("--tw-gradient-posi\
tion"),z("--tw-gradient-from","#0000","<color>"),z("--tw-gradient-via","#0000","<color>"),z("--tw-gradient-to","#0000","<color>"),z("--tw-gradient-stops"),z("--\
tw-gradient-via-stops"),z("--tw-gradient-from-position","0%","<length-percentage>"),z("--tw-gradient-via-position","50%","<length-percentage>"),z("--tw-gradient\
-to-position","100%","<length-percentage>")]);function y(l,h){r.functional(l,w=>{if(w.value){if(w.value.kind==="arbitrary"){let A=w.value.value;switch(w.value.dataType??
G(A,["color","length","percentage"])){case"length":case"percentage":return w.modifier?void 0:h.position(A);default:return A=J(A,w.modifier,e),A===null?void 0:h.
color(A)}}{let A=ee(w,e,["--background-color","--color"]);if(A)return h.color(A)}{if(w.modifier)return;let A=e.resolve(w.value.value,["--gradient-color-stop-pos\
itions"]);if(A)return h.position(A);if(w.value.value[w.value.value.length-1]==="%"&&O(w.value.value.slice(0,-1)))return h.position(w.value.value)}}}),n(l,()=>[{
values:["current","inherit","transparent"],valueThemeKeys:["--background-color","--color"],modifiers:Array.from({length:21},(w,A)=>`${A*5}`)},{values:Array.from(
{length:21},(w,A)=>`${A*5}%`),valueThemeKeys:["--gradient-color-stop-positions"]}])}y("from",{color:l=>[$(),o("--tw-sort","--tw-gradient-from"),o("--tw-gradient\
-from",l),o("--tw-gradient-stops","var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-\
gradient-to) var(--tw-gradient-to-position))")],position:l=>[$(),o("--tw-gradient-from-position",l)]}),t("via-none",[["--tw-gradient-via-stops","initial"]]),y("\
via",{color:l=>[$(),o("--tw-sort","--tw-gradient-via"),o("--tw-gradient-via",l),o("--tw-gradient-via-stops","var(--tw-gradient-position), var(--tw-gradient-from\
) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position)"),o("--tw-gradi\
ent-stops","var(--tw-gradient-via-stops)")],position:l=>[$(),o("--tw-gradient-via-position",l)]}),y("to",{color:l=>[$(),o("--tw-sort","--tw-gradient-to"),o("--t\
w-gradient-to",l),o("--tw-gradient-stops","var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), v\
ar(--tw-gradient-to) var(--tw-gradient-to-position))")],position:l=>[$(),o("--tw-gradient-to-position",l)]}),t("mask-none",[["mask-image","none"]]),r.functional(
"mask",l=>{if(!l.value||l.modifier||l.value.kind!=="arbitrary")return;let h=l.value.value;switch(l.value.dataType??G(h,["image","percentage","position","bg-size",
"length","url"])){case"percentage":case"position":return l.modifier?void 0:[o("mask-position",h)];case"bg-size":case"length":case"size":return[o("mask-size",h)];default:
return[o("mask-image",h)]}}),t("mask-add",[["mask-composite","add"]]),t("mask-subtract",[["mask-composite","subtract"]]),t("mask-intersect",[["mask-composite","\
intersect"]]),t("mask-exclude",[["mask-composite","exclude"]]),t("mask-alpha",[["mask-mode","alpha"]]),t("mask-luminance",[["mask-mode","luminance"]]),t("mask-m\
atch",[["mask-mode","match-source"]]),t("mask-type-alpha",[["mask-type","alpha"]]),t("mask-type-luminance",[["mask-type","luminance"]]),t("mask-auto",[["mask-si\
ze","auto"]]),t("mask-cover",[["mask-size","cover"]]),t("mask-contain",[["mask-size","contain"]]),a("mask-size",{handle(l){if(l)return[o("mask-size",l)]}}),t("m\
ask-top",[["mask-position","top"]]),t("mask-top-left",[["mask-position","left top"]]),t("mask-top-right",[["mask-position","right top"]]),t("mask-bottom",[["mas\
k-position","bottom"]]),t("mask-bottom-left",[["mask-position","left bottom"]]),t("mask-bottom-right",[["mask-position","right bottom"]]),t("mask-left",[["mask-\
position","left"]]),t("mask-right",[["mask-position","right"]]),t("mask-center",[["mask-position","center"]]),a("mask-position",{handle(l){if(l)return[o("mask-p\
osition",l)]}}),t("mask-repeat",[["mask-repeat","repeat"]]),t("mask-no-repeat",[["mask-repeat","no-repeat"]]),t("mask-repeat-x",[["mask-repeat","repeat-x"]]),t(
"mask-repeat-y",[["mask-repeat","repeat-y"]]),t("mask-repeat-round",[["mask-repeat","round"]]),t("mask-repeat-space",[["mask-repeat","space"]]),t("mask-clip-bor\
der",[["mask-clip","border-box"]]),t("mask-clip-padding",[["mask-clip","padding-box"]]),t("mask-clip-content",[["mask-clip","content-box"]]),t("mask-clip-fill",
[["mask-clip","fill-box"]]),t("mask-clip-stroke",[["mask-clip","stroke-box"]]),t("mask-clip-view",[["mask-clip","view-box"]]),t("mask-no-clip",[["mask-clip","no\
-clip"]]),t("mask-origin-border",[["mask-origin","border-box"]]),t("mask-origin-padding",[["mask-origin","padding-box"]]),t("mask-origin-content",[["mask-origin",
"content-box"]]),t("mask-origin-fill",[["mask-origin","fill-box"]]),t("mask-origin-stroke",[["mask-origin","stroke-box"]]),t("mask-origin-view",[["mask-origin",
"view-box"]]);let W=()=>P([z("--tw-mask-linear","linear-gradient(#fff, #fff)"),z("--tw-mask-radial","linear-gradient(#fff, #fff)"),z("--tw-mask-conic","linear-g\
radient(#fff, #fff)")]);function S(l,h){r.functional(l,w=>{if(w.value){if(w.value.kind==="arbitrary"){let A=w.value.value;switch(w.value.dataType??G(A,["length",
"percentage","color"])){case"color":return A=J(A,w.modifier,e),A===null?void 0:h.color(A);case"percentage":return w.modifier||!O(A.slice(0,-1))?void 0:h.position(
A);default:return w.modifier?void 0:h.position(A)}}{let A=ee(w,e,["--background-color","--color"]);if(A)return h.color(A)}{if(w.modifier)return;let A=G(w.value.
value,["number","percentage"]);if(!A)return;switch(A){case"number":{let b=e.resolve(null,["--spacing"]);return!b||!Q(w.value.value)?void 0:h.position(`calc(${b}\
 * ${w.value.value})`)}case"percentage":return O(w.value.value.slice(0,-1))?h.position(w.value.value):void 0;default:return}}}}),n(l,()=>[{values:["current","in\
herit","transparent"],valueThemeKeys:["--background-color","--color"],modifiers:Array.from({length:21},(w,A)=>`${A*5}`)},{values:Array.from({length:21},(w,A)=>`${A*
5}%`),valueThemeKeys:["--gradient-color-stop-positions"]}]),n(l,()=>[{values:Array.from({length:21},(w,A)=>`${A*5}%`)},{values:e.get(["--spacing"])?dt:[]},{values:[
"current","inherit","transparent"],valueThemeKeys:["--background-color","--color"],modifiers:Array.from({length:21},(w,A)=>`${A*5}`)}])}let V=()=>P([z("--tw-mas\
k-left","linear-gradient(#fff, #fff)"),z("--tw-mask-right","linear-gradient(#fff, #fff)"),z("--tw-mask-bottom","linear-gradient(#fff, #fff)"),z("--tw-mask-top",
"linear-gradient(#fff, #fff)")]);function U(l,h,w){S(l,{color(A){let b=[W(),V(),o("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-coni\
c)"),o("mask-composite","intersect"),o("--tw-mask-linear","var(--tw-mask-left), var(--tw-mask-right), var(--tw-mask-bottom), var(--tw-mask-top)")];for(let C of[
"top","right","bottom","left"])w[C]&&(b.push(o(`--tw-mask-${C}`,`linear-gradient(to ${C}, var(--tw-mask-${C}-from-color) var(--tw-mask-${C}-from-position), var(\
--tw-mask-${C}-to-color) var(--tw-mask-${C}-to-position))`)),b.push(P([z(`--tw-mask-${C}-from-position`,"0%"),z(`--tw-mask-${C}-to-position`,"100%"),z(`--tw-mas\
k-${C}-from-color`,"black"),z(`--tw-mask-${C}-to-color`,"transparent")])),b.push(o(`--tw-mask-${C}-${h}-color`,A)));return b},position(A){let b=[W(),V(),o("mask\
-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),o("mask-composite","intersect"),o("--tw-mask-linear","var(--tw-mask-left), var(--t\
w-mask-right), var(--tw-mask-bottom), var(--tw-mask-top)")];for(let C of["top","right","bottom","left"])w[C]&&(b.push(o(`--tw-mask-${C}`,`linear-gradient(to ${C}\
, var(--tw-mask-${C}-from-color) var(--tw-mask-${C}-from-position), var(--tw-mask-${C}-to-color) var(--tw-mask-${C}-to-position))`)),b.push(P([z(`--tw-mask-${C}\
-from-position`,"0%"),z(`--tw-mask-${C}-to-position`,"100%"),z(`--tw-mask-${C}-from-color`,"black"),z(`--tw-mask-${C}-to-color`,"transparent")])),b.push(o(`--tw\
-mask-${C}-${h}-position`,A)));return b}})}U("mask-x-from","from",{top:!1,right:!0,bottom:!1,left:!0}),U("mask-x-to","to",{top:!1,right:!0,bottom:!1,left:!0}),U(
"mask-y-from","from",{top:!0,right:!1,bottom:!0,left:!1}),U("mask-y-to","to",{top:!0,right:!1,bottom:!0,left:!1}),U("mask-t-from","from",{top:!0,right:!1,bottom:!1,
left:!1}),U("mask-t-to","to",{top:!0,right:!1,bottom:!1,left:!1}),U("mask-r-from","from",{top:!1,right:!0,bottom:!1,left:!1}),U("mask-r-to","to",{top:!1,right:!0,
bottom:!1,left:!1}),U("mask-b-from","from",{top:!1,right:!1,bottom:!0,left:!1}),U("mask-b-to","to",{top:!1,right:!1,bottom:!0,left:!1}),U("mask-l-from","from",{
top:!1,right:!1,bottom:!1,left:!0}),U("mask-l-to","to",{top:!1,right:!1,bottom:!1,left:!0});let E=()=>P([z("--tw-mask-linear-position","0deg"),z("--tw-mask-line\
ar-from-position","0%"),z("--tw-mask-linear-to-position","100%"),z("--tw-mask-linear-from-color","black"),z("--tw-mask-linear-to-color","transparent")]);a("mask\
-linear",{defaultValue:null,supportsNegative:!0,supportsFractions:!1,handleBareValue(l){return O(l.value)?`calc(1deg * ${l.value})`:null},handleNegativeBareValue(l){
return O(l.value)?`calc(1deg * -${l.value})`:null},handle:l=>[W(),E(),o("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),o("ma\
sk-composite","intersect"),o("--tw-mask-linear","linear-gradient(var(--tw-mask-linear-stops, var(--tw-mask-linear-position)))"),o("--tw-mask-linear-position",l)]}),
n("mask-linear",()=>[{supportsNegative:!0,values:["0","1","2","3","6","12","45","90","180"]}]),S("mask-linear-from",{color:l=>[W(),E(),o("mask-image","var(--tw-\
mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),o("mask-composite","intersect"),o("--tw-mask-linear-stops","var(--tw-mask-linear-position), var(--tw\
-mask-linear-from-color) var(--tw-mask-linear-from-position), var(--tw-mask-linear-to-color) var(--tw-mask-linear-to-position)"),o("--tw-mask-linear","linear-gr\
adient(var(--tw-mask-linear-stops))"),o("--tw-mask-linear-from-color",l)],position:l=>[W(),E(),o("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var\
(--tw-mask-conic)"),o("mask-composite","intersect"),o("--tw-mask-linear-stops","var(--tw-mask-linear-position), var(--tw-mask-linear-from-color) var(--tw-mask-l\
inear-from-position), var(--tw-mask-linear-to-color) var(--tw-mask-linear-to-position)"),o("--tw-mask-linear","linear-gradient(var(--tw-mask-linear-stops))"),o(
"--tw-mask-linear-from-position",l)]}),S("mask-linear-to",{color:l=>[W(),E(),o("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),
o("mask-composite","intersect"),o("--tw-mask-linear-stops","var(--tw-mask-linear-position), var(--tw-mask-linear-from-color) var(--tw-mask-linear-from-position)\
, var(--tw-mask-linear-to-color) var(--tw-mask-linear-to-position)"),o("--tw-mask-linear","linear-gradient(var(--tw-mask-linear-stops))"),o("--tw-mask-linear-to\
-color",l)],position:l=>[W(),E(),o("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),o("mask-composite","intersect"),o("--tw-ma\
sk-linear-stops","var(--tw-mask-linear-position), var(--tw-mask-linear-from-color) var(--tw-mask-linear-from-position), var(--tw-mask-linear-to-color) var(--tw-\
mask-linear-to-position)"),o("--tw-mask-linear","linear-gradient(var(--tw-mask-linear-stops))"),o("--tw-mask-linear-to-position",l)]});let R=()=>P([z("--tw-mask\
-radial-from-position","0%"),z("--tw-mask-radial-to-position","100%"),z("--tw-mask-radial-from-color","black"),z("--tw-mask-radial-to-color","transparent"),z("-\
-tw-mask-radial-shape","ellipse"),z("--tw-mask-radial-size","farthest-corner"),z("--tw-mask-radial-position","center")]);t("mask-circle",[["--tw-mask-radial-sha\
pe","circle"]]),t("mask-ellipse",[["--tw-mask-radial-shape","ellipse"]]),t("mask-radial-closest-side",[["--tw-mask-radial-size","closest-side"]]),t("mask-radial\
-farthest-side",[["--tw-mask-radial-size","farthest-side"]]),t("mask-radial-closest-corner",[["--tw-mask-radial-size","closest-corner"]]),t("mask-radial-farthes\
t-corner",[["--tw-mask-radial-size","farthest-corner"]]),t("mask-radial-at-top",[["--tw-mask-radial-position","top"]]),t("mask-radial-at-top-left",[["--tw-mask-\
radial-position","top left"]]),t("mask-radial-at-top-right",[["--tw-mask-radial-position","top right"]]),t("mask-radial-at-bottom",[["--tw-mask-radial-position",
"bottom"]]),t("mask-radial-at-bottom-left",[["--tw-mask-radial-position","bottom left"]]),t("mask-radial-at-bottom-right",[["--tw-mask-radial-position","bottom \
right"]]),t("mask-radial-at-left",[["--tw-mask-radial-position","left"]]),t("mask-radial-at-right",[["--tw-mask-radial-position","right"]]),t("mask-radial-at-ce\
nter",[["--tw-mask-radial-position","center"]]),a("mask-radial-at",{defaultValue:null,supportsNegative:!1,supportsFractions:!1,handle:l=>[o("--tw-mask-radial-po\
sition",l)]}),a("mask-radial",{defaultValue:null,supportsNegative:!1,supportsFractions:!1,handle:l=>[W(),R(),o("mask-image","var(--tw-mask-linear), var(--tw-mas\
k-radial), var(--tw-mask-conic)"),o("mask-composite","intersect"),o("--tw-mask-radial","radial-gradient(var(--tw-mask-radial-stops, var(--tw-mask-radial-size)))"),
o("--tw-mask-radial-size",l)]}),S("mask-radial-from",{color:l=>[W(),R(),o("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),o("\
mask-composite","intersect"),o("--tw-mask-radial-stops","var(--tw-mask-radial-shape) var(--tw-mask-radial-size) at var(--tw-mask-radial-position), var(--tw-mask\
-radial-from-color) var(--tw-mask-radial-from-position), var(--tw-mask-radial-to-color) var(--tw-mask-radial-to-position)"),o("--tw-mask-radial","radial-gradien\
t(var(--tw-mask-radial-stops))"),o("--tw-mask-radial-from-color",l)],position:l=>[W(),R(),o("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw\
-mask-conic)"),o("mask-composite","intersect"),o("--tw-mask-radial-stops","var(--tw-mask-radial-shape) var(--tw-mask-radial-size) at var(--tw-mask-radial-positi\
on), var(--tw-mask-radial-from-color) var(--tw-mask-radial-from-position), var(--tw-mask-radial-to-color) var(--tw-mask-radial-to-position)"),o("--tw-mask-radia\
l","radial-gradient(var(--tw-mask-radial-stops))"),o("--tw-mask-radial-from-position",l)]}),S("mask-radial-to",{color:l=>[W(),R(),o("mask-image","var(--tw-mask-\
linear), var(--tw-mask-radial), var(--tw-mask-conic)"),o("mask-composite","intersect"),o("--tw-mask-radial-stops","var(--tw-mask-radial-shape) var(--tw-mask-rad\
ial-size) at var(--tw-mask-radial-position), var(--tw-mask-radial-from-color) var(--tw-mask-radial-from-position), var(--tw-mask-radial-to-color) var(--tw-mask-\
radial-to-position)"),o("--tw-mask-radial","radial-gradient(var(--tw-mask-radial-stops))"),o("--tw-mask-radial-to-color",l)],position:l=>[W(),R(),o("mask-image",
"var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),o("mask-composite","intersect"),o("--tw-mask-radial-stops","var(--tw-mask-radial-shape) va\
r(--tw-mask-radial-size) at var(--tw-mask-radial-position), var(--tw-mask-radial-from-color) var(--tw-mask-radial-from-position), var(--tw-mask-radial-to-color)\
 var(--tw-mask-radial-to-position)"),o("--tw-mask-radial","radial-gradient(var(--tw-mask-radial-stops))"),o("--tw-mask-radial-to-position",l)]});let B=()=>P([z(
"--tw-mask-conic-position","0deg"),z("--tw-mask-conic-from-position","0%"),z("--tw-mask-conic-to-position","100%"),z("--tw-mask-conic-from-color","black"),z("--\
tw-mask-conic-to-color","transparent")]);a("mask-conic",{defaultValue:null,supportsNegative:!0,supportsFractions:!1,handleBareValue(l){return O(l.value)?`calc(1\
deg * ${l.value})`:null},handleNegativeBareValue(l){return O(l.value)?`calc(1deg * -${l.value})`:null},handle:l=>[W(),B(),o("mask-image","var(--tw-mask-linear),\
 var(--tw-mask-radial), var(--tw-mask-conic)"),o("mask-composite","intersect"),o("--tw-mask-conic","conic-gradient(var(--tw-mask-conic-stops, var(--tw-mask-coni\
c-position)))"),o("--tw-mask-conic-position",l)]}),n("mask-conic",()=>[{supportsNegative:!0,values:["0","1","2","3","6","12","45","90","180"]}]),S("mask-conic-f\
rom",{color:l=>[W(),B(),o("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),o("mask-composite","intersect"),o("--tw-mask-conic-\
stops","from var(--tw-mask-conic-position), var(--tw-mask-conic-from-color) var(--tw-mask-conic-from-position), var(--tw-mask-conic-to-color) var(--tw-mask-coni\
c-to-position)"),o("--tw-mask-conic","conic-gradient(var(--tw-mask-conic-stops))"),o("--tw-mask-conic-from-color",l)],position:l=>[W(),B(),o("mask-image","var(-\
-tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),o("mask-composite","intersect"),o("--tw-mask-conic-stops","from var(--tw-mask-conic-position), v\
ar(--tw-mask-conic-from-color) var(--tw-mask-conic-from-position), var(--tw-mask-conic-to-color) var(--tw-mask-conic-to-position)"),o("--tw-mask-conic","conic-g\
radient(var(--tw-mask-conic-stops))"),o("--tw-mask-conic-from-position",l)]}),S("mask-conic-to",{color:l=>[W(),B(),o("mask-image","var(--tw-mask-linear), var(--\
tw-mask-radial), var(--tw-mask-conic)"),o("mask-composite","intersect"),o("--tw-mask-conic-stops","from var(--tw-mask-conic-position), var(--tw-mask-conic-from-\
color) var(--tw-mask-conic-from-position), var(--tw-mask-conic-to-color) var(--tw-mask-conic-to-position)"),o("--tw-mask-conic","conic-gradient(var(--tw-mask-co\
nic-stops))"),o("--tw-mask-conic-to-color",l)],position:l=>[W(),B(),o("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),o("mask\
-composite","intersect"),o("--tw-mask-conic-stops","from var(--tw-mask-conic-position), var(--tw-mask-conic-from-color) var(--tw-mask-conic-from-position), var(\
--tw-mask-conic-to-color) var(--tw-mask-conic-to-position)"),o("--tw-mask-conic","conic-gradient(var(--tw-mask-conic-stops))"),o("--tw-mask-conic-to-position",l)]}),
t("box-decoration-slice",[["-webkit-box-decoration-break","slice"],["box-decoration-break","slice"]]),t("box-decoration-clone",[["-webkit-box-decoration-break",
"clone"],["box-decoration-break","clone"]]),t("bg-clip-text",[["background-clip","text"]]),t("bg-clip-border",[["background-clip","border-box"]]),t("bg-clip-pad\
ding",[["background-clip","padding-box"]]),t("bg-clip-content",[["background-clip","content-box"]]),t("bg-origin-border",[["background-origin","border-box"]]),t(
"bg-origin-padding",[["background-origin","padding-box"]]),t("bg-origin-content",[["background-origin","content-box"]]);for(let l of["normal","multiply","screen",
"overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"])t(`bg-blend-${l}`,
[["background-blend-mode",l]]),t(`mix-blend-${l}`,[["mix-blend-mode",l]]);t("mix-blend-plus-darker",[["mix-blend-mode","plus-darker"]]),t("mix-blend-plus-lighte\
r",[["mix-blend-mode","plus-lighter"]]),t("fill-none",[["fill","none"]]),r.functional("fill",l=>{if(!l.value)return;if(l.value.kind==="arbitrary"){let w=J(l.value.
value,l.modifier,e);return w===null?void 0:[o("fill",w)]}let h=ee(l,e,["--fill","--color"]);if(h)return[o("fill",h)]}),n("fill",()=>[{values:["current","inherit",
"transparent"],valueThemeKeys:["--fill","--color"],modifiers:Array.from({length:21},(l,h)=>`${h*5}`)}]),t("stroke-none",[["stroke","none"]]),r.functional("strok\
e",l=>{if(l.value){if(l.value.kind==="arbitrary"){let h=l.value.value;switch(l.value.dataType??G(h,["color","number","length","percentage"])){case"number":case"\
length":case"percentage":return l.modifier?void 0:[o("stroke-width",h)];default:return h=J(l.value.value,l.modifier,e),h===null?void 0:[o("stroke",h)]}}{let h=ee(
l,e,["--stroke","--color"]);if(h)return[o("stroke",h)]}{let h=e.resolve(l.value.value,["--stroke-width"]);if(h)return[o("stroke-width",h)];if(O(l.value.value))return[
o("stroke-width",l.value.value)]}}}),n("stroke",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--stroke","--color"],modifiers:Array.from({length:21},
(l,h)=>`${h*5}`)},{values:["0","1","2","3"],valueThemeKeys:["--stroke-width"]}]),t("object-contain",[["object-fit","contain"]]),t("object-cover",[["object-fit",
"cover"]]),t("object-fill",[["object-fit","fill"]]),t("object-none",[["object-fit","none"]]),t("object-scale-down",[["object-fit","scale-down"]]),a("object",{themeKeys:[
"--object-position"],handle:l=>[o("object-position",l)],staticValues:{top:[o("object-position","top")],"top-left":[o("object-position","left top")],"top-right":[
o("object-position","right top")],bottom:[o("object-position","bottom")],"bottom-left":[o("object-position","left bottom")],"bottom-right":[o("object-position",
"right bottom")],left:[o("object-position","left")],right:[o("object-position","right")],center:[o("object-position","center")]}});for(let[l,h]of[["p","padding"],
["px","padding-inline"],["py","padding-block"],["ps","padding-inline-start"],["pe","padding-inline-end"],["pbs","padding-block-start"],["pbe","padding-block-end"],
["pt","padding-top"],["pr","padding-right"],["pb","padding-bottom"],["pl","padding-left"]])i(l,["--padding","--spacing"],w=>[o(h,w)]);t("text-left",[["text-alig\
n","left"]]),t("text-center",[["text-align","center"]]),t("text-right",[["text-align","right"]]),t("text-justify",[["text-align","justify"]]),t("text-start",[["\
text-align","start"]]),t("text-end",[["text-align","end"]]),i("indent",["--text-indent","--spacing"],l=>[o("text-indent",l)],{supportsNegative:!0}),t("align-bas\
eline",[["vertical-align","baseline"]]),t("align-top",[["vertical-align","top"]]),t("align-middle",[["vertical-align","middle"]]),t("align-bottom",[["vertical-a\
lign","bottom"]]),t("align-text-top",[["vertical-align","text-top"]]),t("align-text-bottom",[["vertical-align","text-bottom"]]),t("align-sub",[["vertical-align",
"sub"]]),t("align-super",[["vertical-align","super"]]),a("align",{themeKeys:[],handle:l=>[o("vertical-align",l)]}),r.functional("font",l=>{if(!(!l.value||l.modifier)){
if(l.value.kind==="arbitrary"){let h=l.value.value;switch(l.value.dataType??G(h,["number","generic-name","family-name"])){case"generic-name":case"family-name":return[
o("font-family",h)];default:return[P([z("--tw-font-weight")]),o("--tw-font-weight",h),o("font-weight",h)]}}{let h=e.resolveWith(l.value.value,["--font"],["--fon\
t-feature-settings","--font-variation-settings"]);if(h){let[w,A={}]=h;return[o("font-family",w),o("font-feature-settings",A["--font-feature-settings"]),o("font-\
variation-settings",A["--font-variation-settings"])]}}{let h=e.resolve(l.value.value,["--font-weight"]);if(h)return[P([z("--tw-font-weight")]),o("--tw-font-weig\
ht",h),o("font-weight",h)]}}}),n("font",()=>[{values:[],valueThemeKeys:["--font"]},{values:[],valueThemeKeys:["--font-weight"]}]),a("font-features",{themeKeys:[],
handle:l=>[o("font-feature-settings",l)]}),t("uppercase",[["text-transform","uppercase"]]),t("lowercase",[["text-transform","lowercase"]]),t("capitalize",[["tex\
t-transform","capitalize"]]),t("normal-case",[["text-transform","none"]]),t("italic",[["font-style","italic"]]),t("not-italic",[["font-style","normal"]]),t("und\
erline",[["text-decoration-line","underline"]]),t("overline",[["text-decoration-line","overline"]]),t("line-through",[["text-decoration-line","line-through"]]),
t("no-underline",[["text-decoration-line","none"]]),t("font-stretch-normal",[["font-stretch","normal"]]),t("font-stretch-ultra-condensed",[["font-stretch","ultr\
a-condensed"]]),t("font-stretch-extra-condensed",[["font-stretch","extra-condensed"]]),t("font-stretch-condensed",[["font-stretch","condensed"]]),t("font-stretc\
h-semi-condensed",[["font-stretch","semi-condensed"]]),t("font-stretch-semi-expanded",[["font-stretch","semi-expanded"]]),t("font-stretch-expanded",[["font-stre\
tch","expanded"]]),t("font-stretch-extra-expanded",[["font-stretch","extra-expanded"]]),t("font-stretch-ultra-expanded",[["font-stretch","ultra-expanded"]]),a("\
font-stretch",{handleBareValue:({value:l})=>{if(!l.endsWith("%"))return null;let h=Number(l.slice(0,-1));return!O(h)||Number.isNaN(h)||h<50||h>200?null:l},handle:l=>[
o("font-stretch",l)]}),n("font-stretch",()=>[{values:["50%","75%","90%","95%","100%","105%","110%","125%","150%","200%"]}]),s("placeholder",{themeKeys:["--place\
holder-color","--color"],handle:l=>[Y("&::placeholder",[o("--tw-sort","placeholder-color"),o("color",l)])]}),t("decoration-solid",[["text-decoration-style","sol\
id"]]),t("decoration-double",[["text-decoration-style","double"]]),t("decoration-dotted",[["text-decoration-style","dotted"]]),t("decoration-dashed",[["text-dec\
oration-style","dashed"]]),t("decoration-wavy",[["text-decoration-style","wavy"]]),t("decoration-auto",[["text-decoration-thickness","auto"]]),t("decoration-fro\
m-font",[["text-decoration-thickness","from-font"]]),r.functional("decoration",l=>{if(l.value){if(l.value.kind==="arbitrary"){let h=l.value.value;switch(l.value.
dataType??G(h,["color","length","percentage"])){case"length":case"percentage":return l.modifier?void 0:[o("text-decoration-thickness",h)];default:return h=J(h,l.
modifier,e),h===null?void 0:[o("text-decoration-color",h)]}}{let h=e.resolve(l.value.value,["--text-decoration-thickness"]);if(h)return l.modifier?void 0:[o("te\
xt-decoration-thickness",h)];if(O(l.value.value))return l.modifier?void 0:[o("text-decoration-thickness",`${l.value.value}px`)]}{let h=ee(l,e,["--text-decoratio\
n-color","--color"]);if(h)return[o("text-decoration-color",h)]}}}),n("decoration",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--text-decor\
ation-color","--color"],modifiers:Array.from({length:21},(l,h)=>`${h*5}`)},{values:["0","1","2"],valueThemeKeys:["--text-decoration-thickness"]}]),a("animate",{
themeKeys:["--animate"],handle:l=>[o("animation",l)],staticValues:{none:[o("animation","none")]}});{let l=["var(--tw-blur,)","var(--tw-brightness,)","var(--tw-c\
ontrast,)","var(--tw-grayscale,)","var(--tw-hue-rotate,)","var(--tw-invert,)","var(--tw-saturate,)","var(--tw-sepia,)","var(--tw-drop-shadow,)"].join(" "),h=["v\
ar(--tw-backdrop-blur,)","var(--tw-backdrop-brightness,)","var(--tw-backdrop-contrast,)","var(--tw-backdrop-grayscale,)","var(--tw-backdrop-hue-rotate,)","var(-\
-tw-backdrop-invert,)","var(--tw-backdrop-opacity,)","var(--tw-backdrop-saturate,)","var(--tw-backdrop-sepia,)"].join(" "),w=()=>P([z("--tw-blur"),z("--tw-brigh\
tness"),z("--tw-contrast"),z("--tw-grayscale"),z("--tw-hue-rotate"),z("--tw-invert"),z("--tw-opacity"),z("--tw-saturate"),z("--tw-sepia"),z("--tw-drop-shadow"),
z("--tw-drop-shadow-color"),z("--tw-drop-shadow-alpha","100%","<percentage>"),z("--tw-drop-shadow-size")]),A=()=>P([z("--tw-backdrop-blur"),z("--tw-backdrop-bri\
ghtness"),z("--tw-backdrop-contrast"),z("--tw-backdrop-grayscale"),z("--tw-backdrop-hue-rotate"),z("--tw-backdrop-invert"),z("--tw-backdrop-opacity"),z("--tw-ba\
ckdrop-saturate"),z("--tw-backdrop-sepia")]);r.functional("filter",b=>{if(!b.modifier){if(b.value===null)return[w(),o("filter",l)];if(b.value.kind==="arbitrary")
return[o("filter",b.value.value)];if(b.value.value==="none")return[o("filter","none")]}}),r.functional("backdrop-filter",b=>{if(!b.modifier){if(b.value===null)return[
A(),o("-webkit-backdrop-filter",h),o("backdrop-filter",h)];if(b.value.kind==="arbitrary")return[o("-webkit-backdrop-filter",b.value.value),o("backdrop-filter",b.
value.value)];if(b.value.value==="none")return[o("-webkit-backdrop-filter","none"),o("backdrop-filter","none")]}}),a("blur",{themeKeys:["--blur"],handle:b=>[w(),
o("--tw-blur",`blur(${b})`),o("filter",l)],staticValues:{none:[w(),o("--tw-blur"," "),o("filter",l)]}}),a("backdrop-blur",{themeKeys:["--backdrop-blur","--blur"],
handle:b=>[A(),o("--tw-backdrop-blur",`blur(${b})`),o("-webkit-backdrop-filter",h),o("backdrop-filter",h)],staticValues:{none:[A(),o("--tw-backdrop-blur"," "),o(
"-webkit-backdrop-filter",h),o("backdrop-filter",h)]}}),a("brightness",{themeKeys:["--brightness"],handleBareValue:({value:b})=>O(b)?`${b}%`:null,handle:b=>[w(),
o("--tw-brightness",`brightness(${b})`),o("filter",l)]}),a("backdrop-brightness",{themeKeys:["--backdrop-brightness","--brightness"],handleBareValue:({value:b})=>O(
b)?`${b}%`:null,handle:b=>[A(),o("--tw-backdrop-brightness",`brightness(${b})`),o("-webkit-backdrop-filter",h),o("backdrop-filter",h)]}),n("brightness",()=>[{values:[
"0","50","75","90","95","100","105","110","125","150","200"],valueThemeKeys:["--brightness"]}]),n("backdrop-brightness",()=>[{values:["0","50","75","90","95","1\
00","105","110","125","150","200"],valueThemeKeys:["--backdrop-brightness","--brightness"]}]),a("contrast",{themeKeys:["--contrast"],handleBareValue:({value:b})=>O(
b)?`${b}%`:null,handle:b=>[w(),o("--tw-contrast",`contrast(${b})`),o("filter",l)]}),a("backdrop-contrast",{themeKeys:["--backdrop-contrast","--contrast"],handleBareValue:({
value:b})=>O(b)?`${b}%`:null,handle:b=>[A(),o("--tw-backdrop-contrast",`contrast(${b})`),o("-webkit-backdrop-filter",h),o("backdrop-filter",h)]}),n("contrast",()=>[
{values:["0","50","75","100","125","150","200"],valueThemeKeys:["--contrast"]}]),n("backdrop-contrast",()=>[{values:["0","50","75","100","125","150","200"],valueThemeKeys:[
"--backdrop-contrast","--contrast"]}]),a("grayscale",{themeKeys:["--grayscale"],handleBareValue:({value:b})=>O(b)?`${b}%`:null,defaultValue:"100%",handle:b=>[w(),
o("--tw-grayscale",`grayscale(${b})`),o("filter",l)]}),a("backdrop-grayscale",{themeKeys:["--backdrop-grayscale","--grayscale"],handleBareValue:({value:b})=>O(b)?
`${b}%`:null,defaultValue:"100%",handle:b=>[A(),o("--tw-backdrop-grayscale",`grayscale(${b})`),o("-webkit-backdrop-filter",h),o("backdrop-filter",h)]}),n("grays\
cale",()=>[{values:["0","25","50","75","100"],valueThemeKeys:["--grayscale"],hasDefaultValue:!0}]),n("backdrop-grayscale",()=>[{values:["0","25","50","75","100"],
valueThemeKeys:["--backdrop-grayscale","--grayscale"],hasDefaultValue:!0}]),a("hue-rotate",{supportsNegative:!0,themeKeys:["--hue-rotate"],handleBareValue:({value:b})=>O(
b)?`${b}deg`:null,handle:b=>[w(),o("--tw-hue-rotate",`hue-rotate(${b})`),o("filter",l)]}),a("backdrop-hue-rotate",{supportsNegative:!0,themeKeys:["--backdrop-hu\
e-rotate","--hue-rotate"],handleBareValue:({value:b})=>O(b)?`${b}deg`:null,handle:b=>[A(),o("--tw-backdrop-hue-rotate",`hue-rotate(${b})`),o("-webkit-backdrop-f\
ilter",h),o("backdrop-filter",h)]}),n("hue-rotate",()=>[{values:["0","15","30","60","90","180"],valueThemeKeys:["--hue-rotate"]}]),n("backdrop-hue-rotate",()=>[
{values:["0","15","30","60","90","180"],valueThemeKeys:["--backdrop-hue-rotate","--hue-rotate"]}]),a("invert",{themeKeys:["--invert"],handleBareValue:({value:b})=>O(
b)?`${b}%`:null,defaultValue:"100%",handle:b=>[w(),o("--tw-invert",`invert(${b})`),o("filter",l)]}),a("backdrop-invert",{themeKeys:["--backdrop-invert","--inver\
t"],handleBareValue:({value:b})=>O(b)?`${b}%`:null,defaultValue:"100%",handle:b=>[A(),o("--tw-backdrop-invert",`invert(${b})`),o("-webkit-backdrop-filter",h),o(
"backdrop-filter",h)]}),n("invert",()=>[{values:["0","25","50","75","100"],valueThemeKeys:["--invert"],hasDefaultValue:!0}]),n("backdrop-invert",()=>[{values:["\
0","25","50","75","100"],valueThemeKeys:["--backdrop-invert","--invert"],hasDefaultValue:!0}]),a("saturate",{themeKeys:["--saturate"],handleBareValue:({value:b})=>O(
b)?`${b}%`:null,handle:b=>[w(),o("--tw-saturate",`saturate(${b})`),o("filter",l)]}),a("backdrop-saturate",{themeKeys:["--backdrop-saturate","--saturate"],handleBareValue:({
value:b})=>O(b)?`${b}%`:null,handle:b=>[A(),o("--tw-backdrop-saturate",`saturate(${b})`),o("-webkit-backdrop-filter",h),o("backdrop-filter",h)]}),n("saturate",()=>[
{values:["0","50","100","150","200"],valueThemeKeys:["--saturate"]}]),n("backdrop-saturate",()=>[{values:["0","50","100","150","200"],valueThemeKeys:["--backdro\
p-saturate","--saturate"]}]),a("sepia",{themeKeys:["--sepia"],handleBareValue:({value:b})=>O(b)?`${b}%`:null,defaultValue:"100%",handle:b=>[w(),o("--tw-sepia",`\
sepia(${b})`),o("filter",l)]}),a("backdrop-sepia",{themeKeys:["--backdrop-sepia","--sepia"],handleBareValue:({value:b})=>O(b)?`${b}%`:null,defaultValue:"100%",handle:b=>[
A(),o("--tw-backdrop-sepia",`sepia(${b})`),o("-webkit-backdrop-filter",h),o("backdrop-filter",h)]}),n("sepia",()=>[{values:["0","50","100"],valueThemeKeys:["--s\
epia"],hasDefaultValue:!0}]),n("backdrop-sepia",()=>[{values:["0","50","100"],valueThemeKeys:["--backdrop-sepia","--sepia"],hasDefaultValue:!0}]),t("drop-shadow\
-none",[w,["--tw-drop-shadow"," "],["filter",l]]),r.functional("drop-shadow",b=>{let C;if(b.modifier&&(b.modifier.kind==="arbitrary"?C=b.modifier.value:O(b.modifier.
value)&&(C=`${b.modifier.value}%`)),!b.value){let F=e.get(["--drop-shadow"]),T=e.resolve(null,["--drop-shadow"]);return F===null||T===null?void 0:[w(),o("--tw-d\
rop-shadow-alpha",C),...et("--tw-drop-shadow-size",F,C,K=>`var(--tw-drop-shadow-color, ${K})`),o("--tw-drop-shadow",M(T,",").map(K=>`drop-shadow(${K})`).join(" ")),
o("filter",l)]}if(b.value.kind==="arbitrary"){let F=b.value.value;return(b.value.dataType??G(F,["color"]))==="color"?(F=J(F,b.modifier,e),F===null?void 0:[w(),o(
"--tw-drop-shadow-color",te(F,"var(--tw-drop-shadow-alpha)")),o("--tw-drop-shadow","var(--tw-drop-shadow-size)")]):b.modifier&&!C?void 0:[w(),o("--tw-drop-shado\
w-alpha",C),...et("--tw-drop-shadow-size",F,C,T=>`var(--tw-drop-shadow-color, ${T})`),o("--tw-drop-shadow","var(--tw-drop-shadow-size)"),o("filter",l)]}{let F=e.
get([`--drop-shadow-${b.value.value}`]),T=e.resolve(b.value.value,["--drop-shadow"]);if(F&&T)return b.modifier&&!C?void 0:C?[w(),o("--tw-drop-shadow-alpha",C),...et(
"--tw-drop-shadow-size",F,C,K=>`var(--tw-drop-shadow-color, ${K})`),o("--tw-drop-shadow","var(--tw-drop-shadow-size)"),o("filter",l)]:[w(),o("--tw-drop-shadow-a\
lpha",C),...et("--tw-drop-shadow-size",F,C,K=>`var(--tw-drop-shadow-color, ${K})`),o("--tw-drop-shadow",M(T,",").map(K=>`drop-shadow(${K})`).join(" ")),o("filte\
r",l)]}{let F=ee(b,e,["--drop-shadow-color","--color"]);if(F)return F==="inherit"?[w(),o("--tw-drop-shadow-color","inherit"),o("--tw-drop-shadow","var(--tw-drop\
-shadow-size)")]:[w(),o("--tw-drop-shadow-color",te(F,"var(--tw-drop-shadow-alpha)")),o("--tw-drop-shadow","var(--tw-drop-shadow-size)")]}}),n("drop-shadow",()=>[
{values:["current","inherit","transparent"],valueThemeKeys:["--drop-shadow-color","--color"],modifiers:Array.from({length:21},(b,C)=>`${C*5}`)},{valueThemeKeys:[
"--drop-shadow"]}]),a("backdrop-opacity",{themeKeys:["--backdrop-opacity","--opacity"],handleBareValue:({value:b})=>Je(b)?`${b}%`:null,handle:b=>[A(),o("--tw-ba\
ckdrop-opacity",`opacity(${b})`),o("-webkit-backdrop-filter",h),o("backdrop-filter",h)]}),n("backdrop-opacity",()=>[{values:Array.from({length:21},(b,C)=>`${C*5}`),
valueThemeKeys:["--backdrop-opacity","--opacity"]}])}{let l=`var(--tw-ease, ${e.resolve(null,["--default-transition-timing-function"])??"ease"})`,h=`var(--tw-du\
ration, ${e.resolve(null,["--default-transition-duration"])??"0s"})`;a("transition",{defaultValue:"color, background-color, border-color, outline-color, text-de\
coration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to, opacity, box-shadow, transform, translate, scale, rotate, filter, -webkit\
-backdrop-filter, backdrop-filter, display, content-visibility, overlay, pointer-events",themeKeys:["--transition-property"],handle:w=>[o("transition-property",
w),o("transition-timing-function",l),o("transition-duration",h)],staticValues:{none:[o("transition-property","none")],all:[o("transition-property","all"),o("tra\
nsition-timing-function",l),o("transition-duration",h)],colors:[o("transition-property","color, background-color, border-color, outline-color, text-decoration-c\
olor, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to"),o("transition-timing-function",l),o("transition-duration",h)],opacity:[o("transiti\
on-property","opacity"),o("transition-timing-function",l),o("transition-duration",h)],shadow:[o("transition-property","box-shadow"),o("transition-timing-functio\
n",l),o("transition-duration",h)],transform:[o("transition-property","transform, translate, scale, rotate"),o("transition-timing-function",l),o("transition-dura\
tion",h)]}}),t("transition-discrete",[["transition-behavior","allow-discrete"]]),t("transition-normal",[["transition-behavior","normal"]]),a("delay",{handleBareValue:({
value:w})=>O(w)?`${w}ms`:null,themeKeys:["--transition-delay"],handle:w=>[o("transition-delay",w)]});{let w=()=>P([z("--tw-duration")]);t("duration-initial",[w,
["--tw-duration","initial"]]),r.functional("duration",A=>{if(A.modifier||!A.value)return;let b=null;if(A.value.kind==="arbitrary"?b=A.value.value:(b=e.resolve(A.
value.fraction??A.value.value,["--transition-duration"]),b===null&&O(A.value.value)&&(b=`${A.value.value}ms`)),b!==null)return[w(),o("--tw-duration",b),o("trans\
ition-duration",b)]})}n("delay",()=>[{values:["75","100","150","200","300","500","700","1000"],valueThemeKeys:["--transition-delay"]}]),n("duration",()=>[{values:[
"75","100","150","200","300","500","700","1000"],valueThemeKeys:["--transition-duration"]}])}{let l=()=>P([z("--tw-ease")]);a("ease",{themeKeys:["--ease"],handle:h=>[
l(),o("--tw-ease",h),o("transition-timing-function",h)],staticValues:{initial:[l(),o("--tw-ease","initial")],linear:[l(),o("--tw-ease","linear"),o("transition-t\
iming-function","linear")]}})}t("will-change-auto",[["will-change","auto"]]),t("will-change-scroll",[["will-change","scroll-position"]]),t("will-change-contents",
[["will-change","contents"]]),t("will-change-transform",[["will-change","transform"]]),a("will-change",{themeKeys:[],handle:l=>[o("will-change",l)]}),t("content\
-none",[["--tw-content","none"],["content","none"]]),a("content",{themeKeys:["--content"],handle:l=>[P([z("--tw-content",'""')]),o("--tw-content",l),o("content",
"var(--tw-content)")]});{let l="var(--tw-contain-size,) var(--tw-contain-layout,) var(--tw-contain-paint,) var(--tw-contain-style,)",h=()=>P([z("--tw-contain-si\
ze"),z("--tw-contain-layout"),z("--tw-contain-paint"),z("--tw-contain-style")]);t("contain-none",[["contain","none"]]),t("contain-content",[["contain","content"]]),
t("contain-strict",[["contain","strict"]]),t("contain-size",[h,["--tw-contain-size","size"],["contain",l]]),t("contain-inline-size",[h,["--tw-contain-size","inl\
ine-size"],["contain",l]]),t("contain-layout",[h,["--tw-contain-layout","layout"],["contain",l]]),t("contain-paint",[h,["--tw-contain-paint","paint"],["contain",
l]]),t("contain-style",[h,["--tw-contain-style","style"],["contain",l]]),a("contain",{themeKeys:[],handle:w=>[o("contain",w)]})}t("forced-color-adjust-none",[["\
forced-color-adjust","none"]]),t("forced-color-adjust-auto",[["forced-color-adjust","auto"]]),i("leading",["--leading","--spacing"],l=>[P([z("--tw-leading")]),o(
"--tw-leading",l),o("line-height",l)],{staticValues:{none:[P([z("--tw-leading")]),o("--tw-leading","1"),o("line-height","1")]}}),a("tracking",{supportsNegative:!0,
themeKeys:["--tracking"],handle:l=>[P([z("--tw-tracking")]),o("--tw-tracking",l),o("letter-spacing",l)]}),t("antialiased",[["-webkit-font-smoothing","antialiase\
d"],["-moz-osx-font-smoothing","grayscale"]]),t("subpixel-antialiased",[["-webkit-font-smoothing","auto"],["-moz-osx-font-smoothing","auto"]]);{let l="var(--tw-\
ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)",h=()=>P([z("--tw-ordinal"),z("--tw-slashed-z\
ero"),z("--tw-numeric-figure"),z("--tw-numeric-spacing"),z("--tw-numeric-fraction")]);t("normal-nums",[["font-variant-numeric","normal"]]),t("ordinal",[h,["--tw\
-ordinal","ordinal"],["font-variant-numeric",l]]),t("slashed-zero",[h,["--tw-slashed-zero","slashed-zero"],["font-variant-numeric",l]]),t("lining-nums",[h,["--t\
w-numeric-figure","lining-nums"],["font-variant-numeric",l]]),t("oldstyle-nums",[h,["--tw-numeric-figure","oldstyle-nums"],["font-variant-numeric",l]]),t("propo\
rtional-nums",[h,["--tw-numeric-spacing","proportional-nums"],["font-variant-numeric",l]]),t("tabular-nums",[h,["--tw-numeric-spacing","tabular-nums"],["font-va\
riant-numeric",l]]),t("diagonal-fractions",[h,["--tw-numeric-fraction","diagonal-fractions"],["font-variant-numeric",l]]),t("stacked-fractions",[h,["--tw-numeri\
c-fraction","stacked-fractions"],["font-variant-numeric",l]])}{let l=()=>P([z("--tw-outline-style","solid")]);r.static("outline-hidden",()=>[o("--tw-outline-sty\
le","none"),o("outline-style","none"),H("@media","(forced-colors: active)",[o("outline","2px solid transparent"),o("outline-offset","2px")])]),t("outline-none",
[["--tw-outline-style","none"],["outline-style","none"]]),t("outline-solid",[["--tw-outline-style","solid"],["outline-style","solid"]]),t("outline-dashed",[["--\
tw-outline-style","dashed"],["outline-style","dashed"]]),t("outline-dotted",[["--tw-outline-style","dotted"],["outline-style","dotted"]]),t("outline-double",[["\
--tw-outline-style","double"],["outline-style","double"]]),r.functional("outline",h=>{if(h.value===null){if(h.modifier)return;let w=e.get(["--default-outline-wi\
dth"])??"1px";return[l(),o("outline-style","var(--tw-outline-style)"),o("outline-width",w)]}if(h.value.kind==="arbitrary"){let w=h.value.value;switch(h.value.dataType??
G(w,["color","length","number","percentage"])){case"length":case"number":case"percentage":return h.modifier?void 0:[l(),o("outline-style","var(--tw-outline-styl\
e)"),o("outline-width",w)];default:return w=J(w,h.modifier,e),w===null?void 0:[o("outline-color",w)]}}{let w=ee(h,e,["--outline-color","--color"]);if(w)return[o(
"outline-color",w)]}{if(h.modifier)return;let w=e.resolve(h.value.value,["--outline-width"]);if(w)return[l(),o("outline-style","var(--tw-outline-style)"),o("out\
line-width",w)];if(O(h.value.value))return[l(),o("outline-style","var(--tw-outline-style)"),o("outline-width",`${h.value.value}px`)]}}),n("outline",()=>[{values:[
"current","inherit","transparent"],valueThemeKeys:["--outline-color","--color"],modifiers:Array.from({length:21},(h,w)=>`${w*5}`),hasDefaultValue:!0},{values:["\
0","1","2","4","8"],valueThemeKeys:["--outline-width"]}]),a("outline-offset",{supportsNegative:!0,themeKeys:["--outline-offset"],handleBareValue:({value:h})=>O(
h)?`${h}px`:null,handle:h=>[o("outline-offset",h)]}),n("outline-offset",()=>[{supportsNegative:!0,values:["0","1","2","4","8"],valueThemeKeys:["--outline-offset"]}])}
a("opacity",{themeKeys:["--opacity"],handleBareValue:({value:l})=>Je(l)?`${l}%`:null,handle:l=>[o("opacity",l)]}),n("opacity",()=>[{values:Array.from({length:21},
(l,h)=>`${h*5}`),valueThemeKeys:["--opacity"]}]),a("underline-offset",{supportsNegative:!0,themeKeys:["--text-underline-offset"],handleBareValue:({value:l})=>O(
l)?`${l}px`:null,handle:l=>[o("text-underline-offset",l)],staticValues:{auto:[o("text-underline-offset","auto")]}}),n("underline-offset",()=>[{supportsNegative:!0,
values:["0","1","2","4","8"],valueThemeKeys:["--text-underline-offset"]}]),r.functional("text",l=>{if(l.value){if(l.value.kind==="arbitrary"){let h=l.value.value;
switch(l.value.dataType??G(h,["color","length","percentage","absolute-size","relative-size"])){case"size":case"length":case"percentage":case"absolute-size":case"\
relative-size":{if(l.modifier){let w=l.modifier.kind==="arbitrary"?l.modifier.value:e.resolve(l.modifier.value,["--leading"]);if(!w&&Q(l.modifier.value)){let A=e.
resolve(null,["--spacing"]);if(!A)return null;w=`calc(${A} * ${l.modifier.value})`}return!w&&l.modifier.value==="none"&&(w="1"),w?[o("font-size",h),o("line-heig\
ht",w)]:null}return[o("font-size",h)]}default:return h=J(h,l.modifier,e),h===null?void 0:[o("color",h)]}}{let h=ee(l,e,["--text-color","--color"]);if(h)return[o(
"color",h)]}{let h=e.resolveWith(l.value.value,["--text"],["--line-height","--letter-spacing","--font-weight"]);if(h){let[w,A={}]=Array.isArray(h)?h:[h];if(l.modifier){
let b=l.modifier.kind==="arbitrary"?l.modifier.value:e.resolve(l.modifier.value,["--leading"]);if(!b&&Q(l.modifier.value)){let F=e.resolve(null,["--spacing"]);if(!F)
return null;b=`calc(${F} * ${l.modifier.value})`}if(!b&&l.modifier.value==="none"&&(b="1"),!b)return null;let C=[o("font-size",w)];return b&&C.push(o("line-heig\
ht",b)),C}return typeof A=="string"?[o("font-size",w),o("line-height",A)]:[o("font-size",w),o("line-height",A["--line-height"]?`var(--tw-leading, ${A["--line-he\
ight"]})`:void 0),o("letter-spacing",A["--letter-spacing"]?`var(--tw-tracking, ${A["--letter-spacing"]})`:void 0),o("font-weight",A["--font-weight"]?`var(--tw-f\
ont-weight, ${A["--font-weight"]})`:void 0)]}}}}),n("text",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--text-color","--color"],modifiers:Array.
from({length:21},(l,h)=>`${h*5}`)},{values:[],valueThemeKeys:["--text"],modifiers:[],modifierThemeKeys:["--leading"]}]);let L=()=>P([z("--tw-text-shadow-color"),
z("--tw-text-shadow-alpha","100%","<percentage>")]);t("text-shadow-initial",[L,["--tw-text-shadow-color","initial"]]),r.functional("text-shadow",l=>{let h;if(l.
modifier&&(l.modifier.kind==="arbitrary"?h=l.modifier.value:O(l.modifier.value)&&(h=`${l.modifier.value}%`)),!l.value){let w=e.get(["--text-shadow"]);return w===
null?void 0:[L(),o("--tw-text-shadow-alpha",h),...ve("text-shadow",w,h,A=>`var(--tw-text-shadow-color, ${A})`)]}if(l.value.kind==="arbitrary"){let w=l.value.value;
return(l.value.dataType??G(w,["color"]))==="color"?(w=J(w,l.modifier,e),w===null?void 0:[L(),o("--tw-text-shadow-color",te(w,"var(--tw-text-shadow-alpha)"))]):[
L(),o("--tw-text-shadow-alpha",h),...ve("text-shadow",w,h,A=>`var(--tw-text-shadow-color, ${A})`)]}switch(l.value.value){case"none":return l.modifier?void 0:[L(),
o("text-shadow","none")];case"inherit":return l.modifier?void 0:[L(),o("--tw-text-shadow-color","inherit")]}{let w=e.get([`--text-shadow-${l.value.value}`]);if(w)
return[L(),o("--tw-text-shadow-alpha",h),...ve("text-shadow",w,h,A=>`var(--tw-text-shadow-color, ${A})`)]}{let w=ee(l,e,["--text-shadow-color","--color"]);if(w)
return[L(),o("--tw-text-shadow-color",te(w,"var(--tw-text-shadow-alpha)"))]}}),n("text-shadow",()=>[{values:["current","inherit","transparent"],valueThemeKeys:[
"--text-shadow-color","--color"],modifiers:Array.from({length:21},(l,h)=>`${h*5}`)},{values:["none"]},{valueThemeKeys:["--text-shadow"],modifiers:Array.from({length:21},
(l,h)=>`${h*5}`),hasDefaultValue:e.get(["--text-shadow"])!==null}]);{let l=function(T){return`var(--tw-ring-inset,) 0 0 0 calc(${T} + var(--tw-ring-offset-width\
)) var(--tw-ring-color, ${C})`},h=function(T){return`inset 0 0 0 ${T} var(--tw-inset-ring-color, currentcolor)`};var le=l,se=h;let w=["var(--tw-inset-shadow)","\
var(--tw-inset-ring-shadow)","var(--tw-ring-offset-shadow)","var(--tw-ring-shadow)","var(--tw-shadow)"].join(", "),A="0 0 #0000",b=()=>P([z("--tw-shadow",A),z("\
--tw-shadow-color"),z("--tw-shadow-alpha","100%","<percentage>"),z("--tw-inset-shadow",A),z("--tw-inset-shadow-color"),z("--tw-inset-shadow-alpha","100%","<perc\
entage>"),z("--tw-ring-color"),z("--tw-ring-shadow",A),z("--tw-inset-ring-color"),z("--tw-inset-ring-shadow",A),z("--tw-ring-inset"),z("--tw-ring-offset-width",
"0px","<length>"),z("--tw-ring-offset-color","#fff"),z("--tw-ring-offset-shadow",A)]);t("shadow-initial",[b,["--tw-shadow-color","initial"]]),r.functional("shad\
ow",T=>{let K;if(T.modifier&&(T.modifier.kind==="arbitrary"?K=T.modifier.value:O(T.modifier.value)&&(K=`${T.modifier.value}%`)),!T.value){let I=e.get(["--shadow"]);
return I===null?void 0:[b(),o("--tw-shadow-alpha",K),...ve("--tw-shadow",I,K,ue=>`var(--tw-shadow-color, ${ue})`),o("box-shadow",w)]}if(T.value.kind==="arbitrar\
y"){let I=T.value.value;return(T.value.dataType??G(I,["color"]))==="color"?(I=J(I,T.modifier,e),I===null?void 0:[b(),o("--tw-shadow-color",te(I,"var(--tw-shadow\
-alpha)"))]):[b(),o("--tw-shadow-alpha",K),...ve("--tw-shadow",I,K,ue=>`var(--tw-shadow-color, ${ue})`),o("box-shadow",w)]}switch(T.value.value){case"none":return T.
modifier?void 0:[b(),o("--tw-shadow",A),o("box-shadow",w)];case"inherit":return T.modifier?void 0:[b(),o("--tw-shadow-color","inherit")]}{let I=e.get([`--shadow\
-${T.value.value}`]);if(I)return[b(),o("--tw-shadow-alpha",K),...ve("--tw-shadow",I,K,ue=>`var(--tw-shadow-color, ${ue})`),o("box-shadow",w)]}{let I=ee(T,e,["--\
box-shadow-color","--color"]);if(I)return[b(),o("--tw-shadow-color",te(I,"var(--tw-shadow-alpha)"))]}}),n("shadow",()=>[{values:["current","inherit","transparen\
t"],valueThemeKeys:["--box-shadow-color","--color"],modifiers:Array.from({length:21},(T,K)=>`${K*5}`)},{values:["none"]},{valueThemeKeys:["--shadow"],modifiers:Array.
from({length:21},(T,K)=>`${K*5}`),hasDefaultValue:e.get(["--shadow"])!==null}]),t("inset-shadow-initial",[b,["--tw-inset-shadow-color","initial"]]),r.functional(
"inset-shadow",T=>{let K;if(T.modifier&&(T.modifier.kind==="arbitrary"?K=T.modifier.value:O(T.modifier.value)&&(K=`${T.modifier.value}%`)),!T.value){let I=e.get(
["--inset-shadow"]);return I===null?void 0:[b(),o("--tw-inset-shadow-alpha",K),...ve("--tw-inset-shadow",I,K,ue=>`var(--tw-inset-shadow-color, ${ue})`),o("box-s\
hadow",w)]}if(T.value.kind==="arbitrary"){let I=T.value.value;return(T.value.dataType??G(I,["color"]))==="color"?(I=J(I,T.modifier,e),I===null?void 0:[b(),o("--\
tw-inset-shadow-color",te(I,"var(--tw-inset-shadow-alpha)"))]):[b(),o("--tw-inset-shadow-alpha",K),...ve("--tw-inset-shadow",I,K,ue=>`var(--tw-inset-shadow-colo\
r, ${ue})`,"inset"),o("box-shadow",w)]}switch(T.value.value){case"none":return T.modifier?void 0:[b(),o("--tw-inset-shadow",A),o("box-shadow",w)];case"inherit":
return T.modifier?void 0:[b(),o("--tw-inset-shadow-color","inherit")]}{let I=e.get([`--inset-shadow-${T.value.value}`]);if(I)return[b(),o("--tw-inset-shadow-alp\
ha",K),...ve("--tw-inset-shadow",I,K,ue=>`var(--tw-inset-shadow-color, ${ue})`),o("box-shadow",w)]}{let I=ee(T,e,["--box-shadow-color","--color"]);if(I)return[b(),
o("--tw-inset-shadow-color",te(I,"var(--tw-inset-shadow-alpha)"))]}}),n("inset-shadow",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--box-s\
hadow-color","--color"],modifiers:Array.from({length:21},(T,K)=>`${K*5}`)},{values:["none"]},{valueThemeKeys:["--inset-shadow"],modifiers:Array.from({length:21},
(T,K)=>`${K*5}`),hasDefaultValue:e.get(["--inset-shadow"])!==null}]),t("ring-inset",[b,["--tw-ring-inset","inset"]]);let C=e.get(["--default-ring-color"])??"cur\
rentcolor";r.functional("ring",T=>{if(!T.value){if(T.modifier)return;let K=e.get(["--default-ring-width"])??"1px";return[b(),o("--tw-ring-shadow",l(K)),o("box-s\
hadow",w)]}if(T.value.kind==="arbitrary"){let K=T.value.value;return(T.value.dataType??G(K,["color","length"]))==="length"?T.modifier?void 0:[b(),o("--tw-ring-s\
hadow",l(K)),o("box-shadow",w)]:(K=J(K,T.modifier,e),K===null?void 0:[o("--tw-ring-color",K)])}{let K=ee(T,e,["--ring-color","--color"]);if(K)return[o("--tw-rin\
g-color",K)]}{if(T.modifier)return;let K=e.resolve(T.value.value,["--ring-width"]);if(K===null&&O(T.value.value)&&(K=`${T.value.value}px`),K)return[b(),o("--tw-\
ring-shadow",l(K)),o("box-shadow",w)]}}),n("ring",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--ring-color","--color"],modifiers:Array.from(
{length:21},(T,K)=>`${K*5}`)},{values:["0","1","2","4","8"],valueThemeKeys:["--ring-width"],hasDefaultValue:!0}]),r.functional("inset-ring",T=>{if(!T.value)return T.
modifier?void 0:[b(),o("--tw-inset-ring-shadow",h("1px")),o("box-shadow",w)];if(T.value.kind==="arbitrary"){let K=T.value.value;return(T.value.dataType??G(K,["c\
olor","length"]))==="length"?T.modifier?void 0:[b(),o("--tw-inset-ring-shadow",h(K)),o("box-shadow",w)]:(K=J(K,T.modifier,e),K===null?void 0:[o("--tw-inset-ring\
-color",K)])}{let K=ee(T,e,["--ring-color","--color"]);if(K)return[o("--tw-inset-ring-color",K)]}{if(T.modifier)return;let K=e.resolve(T.value.value,["--ring-wi\
dth"]);if(K===null&&O(T.value.value)&&(K=`${T.value.value}px`),K)return[b(),o("--tw-inset-ring-shadow",h(K)),o("box-shadow",w)]}}),n("inset-ring",()=>[{values:[
"current","inherit","transparent"],valueThemeKeys:["--ring-color","--color"],modifiers:Array.from({length:21},(T,K)=>`${K*5}`)},{values:["0","1","2","4","8"],valueThemeKeys:[
"--ring-width"],hasDefaultValue:!0}]);let F="var(--tw-ring-inset,) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color)";r.functional("ring-offset",T=>{
if(T.value){if(T.value.kind==="arbitrary"){let K=T.value.value;return(T.value.dataType??G(K,["color","length"]))==="length"?T.modifier?void 0:[o("--tw-ring-offs\
et-width",K),o("--tw-ring-offset-shadow",F)]:(K=J(K,T.modifier,e),K===null?void 0:[o("--tw-ring-offset-color",K)])}{let K=e.resolve(T.value.value,["--ring-offse\
t-width"]);if(K)return T.modifier?void 0:[o("--tw-ring-offset-width",K),o("--tw-ring-offset-shadow",F)];if(O(T.value.value))return T.modifier?void 0:[o("--tw-ri\
ng-offset-width",`${T.value.value}px`),o("--tw-ring-offset-shadow",F)]}{let K=ee(T,e,["--ring-offset-color","--color"]);if(K)return[o("--tw-ring-offset-color",K)]}}})}
return n("ring-offset",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--ring-offset-color","--color"],modifiers:Array.from({length:21},(l,h)=>`${h*
5}`)},{values:["0","1","2","4","8"],valueThemeKeys:["--ring-offset-width"]}]),r.functional("@container",l=>{let h=null;if(l.value===null?h="inline-size":l.value.
kind==="arbitrary"?h=l.value.value:l.value.kind==="named"&&l.value.value==="normal"?h="normal":l.value.kind==="named"&&l.value.value==="size"&&(h="size"),h!==null)
return l.modifier?[o("container-type",h),o("container-name",l.modifier.value)]:[o("container-type",h)]}),n("@container",()=>[{values:["normal"],valueThemeKeys:[],
hasDefaultValue:!0}]),r}var Ft=["number","integer","ratio","percentage"];function Ia(e){let r=Ve(e.params);return ti(r)?n=>{let t={"--value":{usedSpacingInteger:!1,
usedSpacingNumber:!1,themeKeys:new Set,literals:new Set},"--modifier":{usedSpacingInteger:!1,usedSpacingNumber:!1,themeKeys:new Set,literals:new Set}};D(e.nodes,
a=>{if(a.kind!=="declaration"||!a.value||!a.value.includes("--value(")&&!a.value.includes("--modifier("))return;let s=q(a.value);D(s,i=>{if(i.kind!=="function")
return;if(i.value==="--spacing"&&!(t["--modifier"].usedSpacingNumber&&t["--value"].usedSpacingNumber))return D(i.nodes,u=>{if(u.kind!=="function"||u.value!=="--\
value"&&u.value!=="--modifier")return;let c=u.value;for(let m of u.nodes)if(m.kind==="word"){if(m.value==="integer")t[c].usedSpacingInteger||=!0;else if(m.value===
"number"&&(t[c].usedSpacingNumber||=!0,t["--modifier"].usedSpacingNumber&&t["--value"].usedSpacingNumber))return N.Stop}}),N.Continue;if(i.value!=="--value"&&i.
value!=="--modifier")return;let d=M(Z(i.nodes),",");for(let[u,c]of d.entries())c=c.replace(/\\\*/g,"*"),c=c.replace(/--(.*?)\s--(.*?)/g,"--$1-*--$2"),c=c.replace(
/\s+/g,""),c=c.replace(/(-\*){2,}/g,"-*"),c[0]==="-"&&c[1]==="-"&&!c.includes("(")&&!c.includes("-*")&&(c+="-*"),d[u]=c;i.nodes=q(d.join(","));for(let u of i.nodes)
if(u.kind==="word"&&(u.value[0]==='"'||u.value[0]==="'")&&u.value[0]===u.value[u.value.length-1]){let c=u.value.slice(1,-1);t[i.value].literals.add(c)}else if(u.
kind==="word"&&u.value[0]==="-"&&u.value[1]==="-"){let c=u.value.replace(/-\*.*$/g,"");t[i.value].themeKeys.add(c)}else if(u.kind==="word"&&!(u.value[0]==="["&&
u.value[u.value.length-1]==="]")&&!Ft.includes(u.value)){console.warn(`Unsupported bare value data type: "${u.value}".
Only valid data types are: ${Ft.map(k=>`"${k}"`).join(", ")}.
`);let c=u.value,m=structuredClone(i),f="\xB6";D(m.nodes,k=>{if(k.kind==="word"&&k.value===c)return N.ReplaceSkip({kind:"word",value:f})});let p="^".repeat(Z([u]).
length),g=Z([m]).indexOf(f),v=["```css",Z([i])," ".repeat(g)+p,"```"].join(`
`);console.warn(v)}}),a.value=Z(s)}),n.utilities.functional(r.slice(0,-2),a=>{let s=ae(e),i=a.value,d=a.modifier,u=!1,c=!1,m=!1,f=!1,p=new Map,g=!1;if(D([s],(v,k)=>{
let x=k.parent;if(x?.kind!=="rule"&&x?.kind!=="at-rule"||v.kind!=="declaration"||!v.value)return;let j=!1,$=q(v.value);if(D($,y=>{if(y.kind==="function"){if(y.value===
"--value"){u=!0;let W=Tr(i,y,n);return W?(c=!0,W.ratio?g=!0:p.set(v,x),N.ReplaceSkip(W.nodes)):(j=!0,N.Stop)}else if(y.value==="--modifier"){m=!0;let W=Tr(d,y,n);
return W?(f=!0,N.ReplaceSkip(W.nodes)):(j=!0,N.Stop)}}}),j)return N.ReplaceSkip([]);v.value=Z($)}),!u||!c||m&&!f&&d!==null||g&&f||d&&!g&&!f)return null;if(g)for(let[
v,k]of p){let x=k.nodes.indexOf(v);x!==-1&&k.nodes.splice(x,1)}return s.nodes}),n.utilities.suggest(r.slice(0,-2),()=>{let a=[],s=[];for(let[i,{literals:d,usedSpacingNumber:u,
usedSpacingInteger:c,themeKeys:m}]of[[a,t["--value"]],[s,t["--modifier"]]]){for(let f of d)i.push(f);if(u)i.push(...dt);else if(c)for(let f of dt)O(f)&&i.push(f);
for(let f of n.theme.keysInNamespaces(m))i.push(f.replace(mn,(p,g,v)=>`${g}.${v}`))}return[{values:a,modifiers:s}]})}:ei(r)?n=>{n.utilities.static(r,()=>e.nodes.
map(ae))}:null}function Tr(e,r,n){if(e===null){for(let t of r.nodes)if(t.kind==="function"&&t.value==="--default")return{nodes:t.nodes};return}for(let t of r.nodes){
if(e.kind==="named"&&t.kind==="word"&&(t.value[0]==="'"||t.value[0]==='"')&&t.value[t.value.length-1]===t.value[0]&&t.value.slice(1,-1)===e.value)return{nodes:q(
e.value)};if(e.kind==="named"&&t.kind==="word"&&t.value[0]==="-"&&t.value[1]==="-"){let a=t.value;if(a.endsWith("-*")){a=a.slice(0,-2);let s=n.theme.resolve(e.value,
[a]);if(s)return{nodes:q(s)}}else{let s=a.split("-*");if(s.length<=1)continue;let i=[s.shift()],d=n.theme.resolveWith(e.value,i,s);if(d){let[,u={}]=d;{let c=u[s.
pop()];if(c)return{nodes:q(c)}}}}}else if(e.kind==="named"&&t.kind==="word"){if(!Ft.includes(t.value))continue;let a=t.value==="ratio"&&"fraction"in e?e.fraction:
e.value;if(!a)continue;let s=G(a,[t.value]);if(s===null)continue;if(s==="ratio"){let[i,d]=M(a,"/").map(Number);if(!O(i)||!O(d))continue}else if(s==="number"&&!Q(
a)||s==="percentage"&&!O(a.slice(0,-1)))continue;if(s==="ratio"){let[i,d]=M(a,"/");return{nodes:q(`${i.trim()} / ${d.trim()}`),ratio:!0}}return{nodes:q(a),ratio:!1}}else if(e.
kind==="arbitrary"&&t.kind==="word"&&t.value[0]==="["&&t.value[t.value.length-1]==="]"){let a=t.value.slice(1,-1);if(a==="*")return{nodes:q(e.value)};if("dataTy\
pe"in e&&e.dataType&&e.dataType!==a)continue;if("dataType"in e&&e.dataType)return{nodes:q(e.value)};if(G(e.value,[a])!==null)return{nodes:q(e.value)}}}}function ve(e,r,n,t,a=""){
let s=!1,i=ct(r,u=>n==null?t(u):u.startsWith("current")?t(te(u,n)):((u.startsWith("var(")||n.startsWith("var("))&&(s=!0),t(pn(u,n))));function d(u){return a?M(u,
",").map(c=>a.trim()+" "+c.trim()).join(", "):u}return s?[o(e,d(ct(r,t))),X("@supports (color: lab(from red l a b))",[o(e,d(i))])]:[o(e,d(i))]}function et(e,r,n,t,a=""){
let s=!1,i=M(r,",").map(d=>ct(d,u=>n==null?t(u):u.startsWith("current")?t(te(u,n)):((u.startsWith("var(")||n.startsWith("var("))&&(s=!0),t(pn(u,n))))).map(d=>`d\
rop-shadow(${d})`).join(" ");return s?[o(e,a+M(r,",").map(d=>`drop-shadow(${ct(d,t)})`).join(" ")),X("@supports (color: lab(from red l a b))",[o(e,a+i)])]:[o(e,
a+i)]}var hn=/^-?[a-z][a-zA-Z0-9_-]*/,Pa=37,qa=47,Ha=46,Za=97,Ya=122,Ga=65,Ja=90,tt=48,rt=57,Xa=95,Qa=45;function ei(e){let r=hn.exec(e);if(r===null)return!1;let n=r[0],
t=e.slice(n.length);if(t.length===0&&n.endsWith("-"))return!1;if(t.length===0)return!0;let a=!1;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);switch(i){case Pa:{
if(s!==t.length-1)return!1;let d=(t[s-1]||n[n.length-1]||"").charCodeAt(0);if(d<tt||d>rt)return!1;break}case qa:{if(s===t.length-1||a)return!1;a=!0;break}case Ha:{
let d=(t[s-1]||n[n.length-1]||"").charCodeAt(0);if(d<tt||d>rt)return!1;let u=(t[s+1]||"").charCodeAt(0);if(u<tt||u>rt)return!1;break}case Xa:case Qa:continue;default:{
if(i>=Za&&i<=Ya||i>=Ga&&i<=Ja||i>=tt&&i<=rt)continue;return!1}}}return!0}function ti(e){if(!e.endsWith("-*"))return!1;e=e.slice(0,-2);let r=hn.exec(e);if(r===null)
return!1;let n=r[0];return e.slice(n.length).length===0}var Ut={"--alpha":ri,"--spacing":ni,"--theme":ai,theme:ii};function ri(e,r,n,...t){let[a,s]=M(n,"/").map(
i=>i.trim());if(!a||!s)throw new Error(`The --alpha(\u2026) function requires a color and an alpha value, e.g.: \`--alpha(${a||"var(--my-color)"} / ${s||"50%"})\
\``);if(t.length>0)throw new Error(`The --alpha(\u2026) function only accepts one argument, e.g.: \`--alpha(${a||"var(--my-color)"} / ${s||"50%"})\``);return te(
a,s)}function ni(e,r,n,...t){if(!n)throw new Error("The --spacing(\u2026) function requires an argument, but received none.");if(t.length>0)throw new Error(`The\
 --spacing(\u2026) function only accepts a single argument, but received ${t.length+1}.`);let a=e.theme.resolve(null,["--spacing"]);if(!a)throw new Error("The -\
-spacing(\u2026) function requires that the `--spacing` theme variable exists, but it was not found.");return`calc(${a} * ${n})`}function ai(e,r,n,...t){if(!n.startsWith(
"--"))throw new Error("The --theme(\u2026) function can only be used with CSS variables from your theme.");let a=!1;n.endsWith(" inline")&&(a=!0,n=n.slice(0,-7)),
r.kind==="at-rule"&&(a=!0);let s=e.resolveThemeValue(n,a);if(!s){if(t.length>0)return t.join(", ");throw new Error(`Could not resolve value for theme function: \
\`theme(${n})\`. Consider checking if the variable name is correct or provide a fallback value to silence this error.`)}if(t.length===0)return s;let i=t.join(",\
 ");if(i==="initial")return s;if(s==="initial")return i;if(s.startsWith("var(")||s.startsWith("theme(")||s.startsWith("--theme(")){let d=q(s);return li(d,i),Z(d)}
return s}function ii(e,r,n,...t){n=oi(n);let a=e.resolveThemeValue(n);if(!a&&t.length>0)return t.join(", ");if(!a)throw new Error(`Could not resolve value for t\
heme function: \`theme(${n})\`. Consider checking if the path is correct or provide a fallback value to silence this error.`);return a}var Sr=new RegExp(Object.
keys(Ut).map(e=>`${e}\\(`).join("|"));function It(e,r){let n=0;return D(e,t=>{if(t.kind==="declaration"&&t.value&&Sr.test(t.value)){n|=8,t.value=jr(t.value,t,r);
return}t.kind==="at-rule"&&(t.name==="@media"||t.name==="@custom-media"||t.name==="@container"||t.name==="@supports")&&Sr.test(t.params)&&(n|=8,t.params=jr(t.params,
t,r))}),n}function jr(e,r,n){let t=q(e);return D(t,a=>{if(a.kind==="function"&&a.value in Ut){let s=M(Z(a.nodes).trim(),",").map(d=>d.trim()),i=Ut[a.value](n,r,
...s);return N.Replace(q(i))}}),Z(t)}function oi(e){if(e[0]!=="'"&&e[0]!=='"')return e;let r="",n=e[0];for(let t=1;t<e.length-1;t++){let a=e[t],s=e[t+1];a==="\\"&&
(s===n||s==="\\")?(r+=s,t++):r+=a}return r}function li(e,r){D(e,n=>{if(n.kind==="function"&&!(n.value!=="var"&&n.value!=="theme"&&n.value!=="--theme"))if(n.nodes.
length===1)n.nodes.push({kind:"word",value:`, ${r}`});else{let t=n.nodes[n.nodes.length-1];t.kind==="word"&&t.value==="initial"&&(t.value=r)}})}function vn(e,r){
let n=e.length,t=r.length,a=n<t?n:t;for(let s=0;s<a;s++){let i=e.charCodeAt(s),d=r.charCodeAt(s);if(i>=48&&i<=57&&d>=48&&d<=57){let u=s,c=s+1,m=s,f=s+1;for(i=e.
charCodeAt(c);i>=48&&i<=57;)i=e.charCodeAt(++c);for(d=r.charCodeAt(f);d>=48&&d<=57;)d=r.charCodeAt(++f);let p=e.slice(u,c),g=r.slice(m,f),v=Number(p)-Number(g);
if(v)return v;if(p<g)return-1;if(p>g)return 1;continue}if(i!==d)return i-d}return e.length-r.length}function si(e){if(e[0]!=="["||e[e.length-1]!=="]")return null;
let r=1,n=r,t=e.length-1;for(;Ke(e.charCodeAt(r));)r++;{for(n=r;r<t;r++){let m=e.charCodeAt(r);if(m===92){r++;continue}if(!(m>=65&&m<=90)&&!(m>=97&&m<=122)&&!(m>=
48&&m<=57)&&!(m===45||m===95))break}if(n===r)return null}let a=e.slice(n,r);for(;Ke(e.charCodeAt(r));)r++;if(r===t)return{attribute:a,operator:null,quote:null,value:null,
sensitivity:null};let s=null,i=e.charCodeAt(r);if(i===61)s="=",r++;else if((i===126||i===124||i===94||i===36||i===42)&&e.charCodeAt(r+1)===61)s=e[r]+"=",r+=2;else
return null;for(;Ke(e.charCodeAt(r));)r++;if(r===t)return null;let d="",u=null;if(i=e.charCodeAt(r),i===39||i===34){u=e[r],r++,n=r;for(let m=r;m<t;m++){let f=e.
charCodeAt(m);f===i?r=m+1:f===92&&m++}d=e.slice(n,r-1)}else{for(n=r;r<t&&!Ke(e.charCodeAt(r));)r++;d=e.slice(n,r)}for(;Ke(e.charCodeAt(r));)r++;if(r===t)return{
attribute:a,operator:s,quote:u,value:d,sensitivity:null};let c=null;switch(e.charCodeAt(r)){case 105:case 73:{c="i",r++;break}case 115:case 83:{c="s",r++;break}default:
return null}for(;Ke(e.charCodeAt(r));)r++;return r!==t?null:{attribute:a,operator:s,quote:u,value:d,sensitivity:c}}function Ke(e){switch(e){case 32:case 9:case 10:case 13:
return!0;default:return!1}}var ui=/^(?<value>[-+]?(?:\d*\.)?\d+)(?<unit>[a-z]+|%)?$/i,ke=new _(e=>{let r=ui.exec(e);if(!r)return null;let n=r.groups?.value;if(n===
void 0)return null;let t=Number(n);if(Number.isNaN(t))return null;let a=r.groups?.unit;return a===void 0?[t,null]:[t,a]});function ci(e){let r=!1;return D(e,{exit(n){
if(n.kind!=="function"||n.value!=="calc"&&n.value!==""||n.nodes.length!==5||n.nodes[2].kind!=="word"||n.nodes[2].value!=="*"&&n.nodes[2].value!=="+")return;let t=n.
nodes[0],a=n.nodes[4];if(di(t,a)){r=!0;let s={kind:"function",value:n.value,nodes:[a,n.nodes[1],n.nodes[2],n.nodes[3],t]};return N.ReplaceSkip(s)}}}),[r,e]}function di(e,r){
let n=e.kind==="word"?ke.get(e.value):null,t=r.kind==="word"?ke.get(r.value):null;if(n!==null&&t===null)return!0;if(n===null&&t!==null)return!1;if(n!==null&&t!==
null){let[a,s]=n,[i,d]=t;if(s===null&&d!==null)return!0;if(s!==null&&d===null)return!1;if(a!==i)return a-i>0;if(s!==d)return(s??"").localeCompare(d??"")>0}return Z(
[e]).localeCompare(Z([r]))>0}function Oe(e,r=null){return Array.isArray(e)&&e.length===2&&typeof e[1]=="object"&&typeof e[1]!==null?r?e[1][r]??null:e[0]:Array.isArray(
e)&&r===null?e.join(", "):typeof e=="string"&&r===null?e:null}function fi(e,{theme:r},n){for(let t of n){let a=ft([t]);a&&e.theme.clearNamespace(`--${a}`,4)}for(let[
t,a]of pi(r)){if(typeof a!="string"&&typeof a!="number")continue;if(typeof a=="string"&&(a=a.replace(/<alpha-value>/g,"1")),t[0]==="opacity"&&(typeof a=="number"||
typeof a=="string")){let i=typeof a=="string"?parseFloat(a):a;i>=0&&i<=1&&(a=i*100+"%")}let s=ft(t);s&&e.theme.add(`--${s}`,""+a,7)}if(Object.hasOwn(r,"fontFami\
ly")){let t=5;{let a=Oe(r.fontFamily.sans);a&&e.theme.hasDefault("--font-sans")&&(e.theme.add("--default-font-family",a,t),e.theme.add("--default-font-feature-s\
ettings",Oe(r.fontFamily.sans,"fontFeatureSettings")??"normal",t),e.theme.add("--default-font-variation-settings",Oe(r.fontFamily.sans,"fontVariationSettings")??
"normal",t))}{let a=Oe(r.fontFamily.mono);a&&e.theme.hasDefault("--font-mono")&&(e.theme.add("--default-mono-font-family",a,t),e.theme.add("--default-mono-font-\
feature-settings",Oe(r.fontFamily.mono,"fontFeatureSettings")??"normal",t),e.theme.add("--default-mono-font-variation-settings",Oe(r.fontFamily.mono,"fontVariat\
ionSettings")??"normal",t))}}return r}function pi(e){let r=[];return gn(e,[],(n,t)=>{if(gi(n))return r.push([t,n]),1;if(wi(n)){r.push([t,n[0]]);for(let a of Reflect.
ownKeys(n[1]))r.push([[...t,`-${a}`],n[1][a]]);return 1}if(Array.isArray(n)&&n.every(a=>typeof a=="string"))return t[0]==="fontSize"?(r.push([t,n[0]]),n.length>=
2&&r.push([[...t,"-line-height"],n[1]])):r.push([t,n.join(", ")]),1}),r}var mi={borderWidth:"border-width",outlineWidth:"outline-width",ringColor:"ring-color",ringWidth:"\
ring-width",transitionDuration:"transition-duration",transitionTimingFunction:"transition-timing-function"},hi={animation:"animate",aspectRatio:"aspect",borderRadius:"\
radius",boxShadow:"shadow",colors:"color",containers:"container",fontFamily:"font",fontSize:"text",letterSpacing:"tracking",lineHeight:"leading",maxWidth:"conta\
iner",screens:"breakpoint",transitionTimingFunction:"ease"},vi=/^[a-zA-Z0-9-_%/.]+$/;function ft(e){let r=mi[e[0]];if(r&&e[1]==="DEFAULT")return`default-${r}`;if(e[0]===
"container")return null;for(let t of e)if(!vi.test(t))return null;let n=hi[e[0]];return n&&(e=e.slice(),e[0]=n),e.map((t,a,s)=>t==="1"&&a!==s.length-1?"":t).map(
(t,a)=>(t=t.replaceAll(".","_"),(a===0||t.startsWith("-")||t==="lineHeight")&&(t=t.replace(/([a-z])([A-Z])/g,(s,i,d)=>`${i}-${d.toLowerCase()}`)),t)).filter((t,a)=>t!==
"DEFAULT"||a!==e.length-1).join("-")}function gi(e){return typeof e=="number"||typeof e=="string"}function wi(e){if(!Array.isArray(e)||e.length!==2||typeof e[0]!=
"string"&&typeof e[0]!="number"||e[1]===void 0||e[1]===null||typeof e[1]!="object")return!1;for(let r of Reflect.ownKeys(e[1]))if(typeof r!="string"||typeof e[1][r]!=
"string"&&typeof e[1][r]!="number")return!1;return!0}function gn(e,r=[],n){for(let t of Reflect.ownKeys(e)){let a=e[t];if(a==null)continue;let s=[...r,t],i=n(a,
s)??0;if(i!==1&&(i===2||!(!Array.isArray(a)&&typeof a!="object")&&gn(a,s,n)===2))return 2}}function Vr(e,r=null,n=!0){let[t,a]=pt(q(e),r,n);return t?Z(a):e}function pt(e,r=null,n=!0){
let t=!1;return D(e,{exit(a){if(a.kind==="word"&&a.value!=="0"){let s=ki(a.value,r,n);return s===null||s===a.value?void 0:(t=!0,N.ReplaceSkip(oe(s)))}else if(a.
kind==="function"&&(a.value==="calc"||a.value==="")){if(a.nodes.length!==5||a.nodes[2].kind!=="word")return;let s=a.nodes[0],i=a.nodes[2].value,d=a.nodes[4],u=s.
kind==="word"?ke.get(s.value):null,c=d.kind==="word"?ke.get(d.value):null;if(i==="*"&&(u?.[0]===0&&u?.[1]===null||c?.[0]===0&&c?.[1]===null))return t=!0,N.ReplaceSkip(
oe("0"));if(i==="*"){if(u?.[0]===1&&u?.[1]===null)return t=!0,N.ReplaceSkip(d);if(c?.[0]===1&&c?.[1]===null)return t=!0,N.ReplaceSkip(s)}if(i==="*"||i==="+"){let m=u??
c,f=u===null?s:c===null?d:null;if(m!==null&&f!==null&&f.kind==="function"&&(f.value==="calc"||f.value==="")&&f.nodes.length===5&&f.nodes[2].kind==="word"&&f.nodes[2].
value===i){let p=f.nodes[0],g=f.nodes[4],v=p.kind==="word"?ke.get(p.value):null,k=g.kind==="word"?ke.get(g.value):null,x=v??k,j=v===null?p:k===null?g:null;if(x!==
null&&j!==null){if(i==="*"&&!(m[1]===null&&x[1]===null||m[1]===null&&x[1]!==null||m[1]!==null&&x[1]===null)||i==="+"&&m[1]!==x[1])return;let $;switch(i){case"*":{
$=`${m[0]*x[0]}${m[1]??x[1]??""}`;break}case"+":{$=`${m[0]+x[0]}${m[1]??x[1]??""}`;break}default:return}if(t=!0,i==="*"&&$==="1")return N.ReplaceSkip(j);let y={
kind:"function",value:a.value,nodes:[oe($),a.nodes[1],a.nodes[2],a.nodes[3],j]};return N.ReplaceSkip(y)}}}if(u===null||c===null)return;switch(i){case"*":{if(u[1]===
c[1]||u[1]===null&&c[1]!==null||u[1]!==null&&c[1]===null)return t=!0,N.ReplaceSkip(oe(`${u[0]*c[0]}${u[1]??c[1]??""}`));break}case"+":{if(u[1]===c[1])return t=!0,
N.ReplaceSkip(oe(`${u[0]+c[0]}${u[1]??""}`));break}case"-":{if(u[1]===c[1])return t=!0,N.ReplaceSkip(oe(`${u[0]-c[0]}${u[1]??""}`));break}case"/":{if(c[0]!==0&&
(u[1]===null&&c[1]===null||u[1]!==null&&c[1]===null))return t=!0,N.ReplaceSkip(oe(`${u[0]/c[0]}${u[1]??""}`));break}}}}}),[t,e]}function ki(e,r=null,n=!0){let t=ke.
get(e);if(t===null)return null;let[a,s]=t;if(s===null)return`${a}`;if(a===0&&je(e))return"0";if(!n)return`${e}`;switch(s.toLowerCase()){case"in":return`${a*96}p\
x`;case"cm":return`${a*96/2.54}px`;case"mm":return`${a*96/2.54/10}px`;case"q":return`${a*96/2.54/10/4}px`;case"pc":return`${a*96/6}px`;case"pt":return`${a*96/72}\
px`;case"rem":return r!==null?`${a*r}px`:null;case"grad":return`${a*.9}deg`;case"rad":return`${a*180/Math.PI}deg`;case"turn":return`${a*360}deg`;case"ms":return`${a/
1e3}s`;case"khz":return`${a*1e3}hz`;default:return`${a}${s}`}}function ze(e,r="top",n="right",t="bottom",a="left"){return wn(`${e}-${r}`,`${e}-${n}`,`${e}-${t}`,
`${e}-${a}`)}function wn(e="top",r="right",n="bottom",t="left"){return{1:[[e,0],[r,0],[n,0],[t,0]],2:[[e,0],[r,1],[n,0],[t,1]],3:[[e,0],[r,1],[n,2],[t,1]],4:[[e,
0],[r,1],[n,2],[t,3]]}}function ne(e,r){return{1:[[e,0],[r,0]],2:[[e,0],[r,1]]}}var Kr={inset:wn(),margin:ze("margin"),padding:ze("padding"),"scroll-margin":ze(
"scroll-margin"),"scroll-padding":ze("scroll-padding"),"border-width":ze("border","top-width","right-width","bottom-width","left-width"),"border-style":ze("bord\
er","top-style","right-style","bottom-style","left-style"),"border-color":ze("border","top-color","right-color","bottom-color","left-color"),gap:ne("row-gap","c\
olumn-gap"),overflow:ne("overflow-x","overflow-y"),"overscroll-behavior":ne("overscroll-behavior-x","overscroll-behavior-y")},Or={"inset-block":ne("top","bottom"),
"inset-inline":ne("left","right"),"margin-block":ne("margin-top","margin-bottom"),"margin-inline":ne("margin-left","margin-right"),"padding-block":ne("padding-t\
op","padding-bottom"),"padding-inline":ne("padding-left","padding-right"),"scroll-margin-block":ne("scroll-margin-top","scroll-margin-bottom"),"scroll-margin-in\
line":ne("scroll-margin-left","scroll-margin-right"),"scroll-padding-block":ne("scroll-padding-top","scroll-padding-bottom"),"scroll-padding-inline":ne("scroll-\
padding-left","scroll-padding-right")},Er={"border-block":["border-bottom","border-top"],"border-block-color":["border-bottom-color","border-top-color"],"border\
-block-style":["border-bottom-style","border-top-style"],"border-block-width":["border-bottom-width","border-top-width"],"border-inline":["border-left","border-\
right"],"border-inline-color":["border-left-color","border-right-color"],"border-inline-style":["border-left-style","border-right-style"],"border-inline-width":[
"border-left-width","border-right-width"]};function bi(e,r){if(r&2){if(e.property in Or){let n=M(e.value," ");return Or[e.property][n.length]?.map(([t,a])=>o(t,
n[a],e.important))}if(e.property in Er)return Er[e.property]?.map(n=>o(n,e.value,e.important))}if(e.property in Kr){let n=M(e.value," ");return Kr[e.property][n.
length]?.map(([t,a])=>o(t,n[a],e.important))}return null}function yi(e){return{kind:"combinator",value:e}}function xi(e,r){return{kind:"function",value:e,nodes:r}}
function xe(e){return{kind:"selector",value:e}}function $i(e){return{kind:"separator",value:e}}function Ai(e){return{kind:"value",value:e}}function be(e){let r="";
for(let n of e)switch(n.kind){case"combinator":case"selector":case"separator":case"value":{r+=n.value;break}case"function":r+=n.value+"("+be(n.nodes)+")"}return r}
var Nr=92,zi=93,Wr=41,Ci=58,Fr=44,Ti=34,Si=46,Ur=62,Dr=10,ji=35,Rr=91,_r=40,Mr=43,Vi=39,Br=32,Lr=9,Ir=126,Ki=38,Oi=42;function Le(e){e=e.replaceAll(`\r
`,`
`);let r=[],n=[],t=null,a="",s;for(let i=0;i<e.length;i++){let d=e.charCodeAt(i);switch(d){case Fr:case Ur:case Dr:case Br:case Mr:case Lr:case Ir:{if(a.length>
0){let p=xe(a);t?t.nodes.push(p):r.push(p),a=""}let u=i,c=i+1;for(;c<e.length&&(s=e.charCodeAt(c),!(s!==Fr&&s!==Ur&&s!==Dr&&s!==Br&&s!==Mr&&s!==Lr&&s!==Ir));c++)
;i=c-1;let m=e.slice(u,c),f=m.trim()===","?$i(m):yi(m);t?t.nodes.push(f):r.push(f);break}case _r:{let u=xi(a,[]);if(a="",u.value!==":not"&&u.value!==":where"&&u.
value!==":has"&&u.value!==":is"){let c=i+1,m=0;for(let p=i+1;p<e.length;p++){if(s=e.charCodeAt(p),s===_r){m++;continue}if(s===Wr){if(m===0){i=p;break}m--}}let f=i;
u.nodes.push(Ai(e.slice(c,f))),a="",i=f,t?t.nodes.push(u):r.push(u);break}t?t.nodes.push(u):r.push(u),n.push(u),t=u;break}case Wr:{let u=n.pop();if(a.length>0){
let c=xe(a);u.nodes.push(c),a=""}n.length>0?t=n[n.length-1]:t=null;break}case Si:case Ci:case ji:{if(a.length>0){let u=xe(a);t?t.nodes.push(u):r.push(u)}a=e[i];
break}case Rr:{if(a.length>0){let m=xe(a);t?t.nodes.push(m):r.push(m)}a="";let u=i,c=0;for(let m=i+1;m<e.length;m++){if(s=e.charCodeAt(m),s===Rr){c++;continue}if(s===
zi){if(c===0){i=m;break}c--}}a+=e.slice(u,i+1);break}case Vi:case Ti:{let u=i;for(let c=i+1;c<e.length;c++)if(s=e.charCodeAt(c),s===Nr)c+=1;else if(s===d){i=c;break}
a+=e.slice(u,i+1);break}case Ki:case Oi:{if(a.length>0){let u=xe(a);t?t.nodes.push(u):r.push(u),a=""}t?t.nodes.push(xe(e[i])):r.push(xe(e[i]));break}case Nr:{a+=
e[i]+e[i+1],i+=1;break}default:a+=e[i]}}return a.length>0&&r.push(xe(a)),r}function de(e,r){for(let n in e)delete e[n];return Object.assign(e,r)}function mt(e){
let r=[];for(let n of M(e,".")){if(!n.includes("[")){r.push(n);continue}let t=0;for(;;){let a=n.indexOf("[",t),s=n.indexOf("]",a);if(a===-1||s===-1)break;a>t&&r.
push(n.slice(t,a)),r.push(n.slice(a+1,s)),t=s+1}t<=n.length-1&&r.push(n.slice(t))}return r}function Pt(e,r){let n=e;return n.storage[kn]??=Ei(),n.storage[bn]??=
Fi(n),n.storage[yn]??=_i(),n.storage[xn]??=Bi(),n.storage[$n]??=Ii(),n.storage[qt]??=Gi(n),n.storage[ht]??=Xi(n,r),n.storage[me]??=mo(n),n.storage[Ht]??=vo(),n.
storage[vt]??=go(n),n.storage[Zt]??=wo(n),n.storage[kt]??=ko(n),n.storage[Tn]??=bo(n),n.storage[qe]??=Ni(n),n}var kn=Symbol();function Ei(){return new _(e=>new _(
r=>({rem:e,features:r})))}var qe=Symbol();function Ni(e){return new _(r=>{let n=e.storage[me].get(r);return function(t,a){let s=typeof t=="string"?t:e.printCandidate(
t),i=n.get(s);if(typeof i!="string")return!1;let d=typeof a=="string"?a:e.printCandidate(a),u=n.get(d);return typeof u!="string"?!1:i===u}})}function Wi(e,r){let n=0;
return r?.collapse&&(n|=1),r?.logicalToPhysical&&(n|=2),Pt(e,r).storage[kn].get(r?.rem??null).get(n)}var bn=Symbol();function Fi(e){return new _(r=>new _(n=>({features:n,
designSystem:e,signatureOptions:r})))}function Ui(e,r,n){let t=0;return n?.collapse&&(t|=1),Pt(e).storage[bn].get(r).get(t)}function Di(e,r,n){let t=Wi(e,n),a=Ui(
e,t,n),s=Pt(e),i=new Set,d=s.storage[yn].get(a);for(let u of r)i.add(d.get(u));return i.size<=1||!(a.features&1)?Array.from(i):Ri(a,Array.from(i))}function Ri(e,r){
let n=e.designSystem,t=new _(d=>new _(u=>new Set)),a=e.designSystem.theme.prefix?`${e.designSystem.theme.prefix}:`:"";for(let d of r){let u=M(d,":"),c=u.pop(),m=c.
endsWith("!");m&&(c=c.slice(0,-1));let f=u.length>0?`${u.join(":")}:`:"",p=m?"!":"";t.get(f).get(p).add(`${a}${c}`)}let s=new Set;for(let[d,u]of t.entries())for(let[
c,m]of u.entries())for(let f of i(Array.from(m)))a&&f.startsWith(a)&&(f=f.slice(a.length)),s.add(`${d}${f}${c}`);return Array.from(s);function i(d){let u=e.signatureOptions,
c=n.storage[vt].get(u),m=n.storage[Ht].get(u),f=d.map($=>c.get($));if(f.some($=>$.has("line-height"))){let $=n.theme.keysInNamespaces(["--text"]);if($.length>0){
let y=new Set,W=new Set;for(let V of f)if(V.has("line-height"))for(let U of V.get("line-height")){if(W.has(U))continue;W.add(U);let E=n.storage[ht]?.get(U)??null;
if(E!==null)if(Q(E)){y.add(E);for(let R of $)c.get(`text-${R}/${E}`)}else{y.add(U);for(let R of $)c.get(`text-${R}/[${U}]`)}}let S=new Set;for(let V of f)if(V.has(
"font-size")){for(let U of V.get("font-size"))if(!S.has(U)){S.add(U);for(let E of y)Q(E)?c.get(`text-[${U}]/${E}`):c.get(`text-[${U}]/[${E}]`)}}}}let p=new _($=>{
let y=new _(S=>new _(V=>new Set)),W=new Set(c.get($).keys());if(W.size===0)return y;for(let S of ie(n,$))if(!(S.kind!=="functional"||S.value===null)){for(let V of n.
utilities.keys("functional")){if(V===S.root)continue;let U=An(n,{..._e(S),root:V}),E=c.get(U);for(let[R,B]of E)if(W.has(R))for(let L of B)y.get(R).get(L).add(U)}
return y}return y}),g=f.map(($,y)=>{let W=null;for(let S of $.keys()){let V=new Set;for(let U of m.get(S).values())for(let E of U)V.add(E);for(let U of $.get(S))
for(let E of p.get(d[y]).get(S).get(U))V.add(E);if(W===null?W=V:W=Hr(W,V),W.size===0)return W}return W??new Set}),v=new _($=>new Set([$]));for(let $=0;$<g.length;$++){
let y=g[$];for(let W=$+1;W<g.length;W++){let S=g[W];for(let V of y)if(S.has(V)){v.get($).add(W),v.get(W).add($);break}}}if(v.size===0)return d;let k=new _($=>$.
split(",").map(Number));for(let $ of v.values()){let y=Array.from($).sort((W,S)=>W-S);k.get(y.join(","))}let x=new Set(d),j=new Set;for(let $ of k.values())for(let y of xo(
$)){if(y.some(V=>j.has(d[V])))continue;let W=y.flatMap(V=>g[V]).reduce(Hr),S=n.storage[me].get(u).get(y.map(V=>d[V]).sort((V,U)=>V.localeCompare(U)).join(" "));
for(let V of W)if(n.storage[me].get(u).get(V)===S){x.add(V);for(let U of y)d[U]!==V&&j.add(d[U]);break}}for(let $ of j)x.delete($);return Array.from(x)}}var yn=Symbol();
function _i(){return new _(e=>{let r=e.designSystem,n=r.theme.prefix?`${r.theme.prefix}:`:"",t=r.storage[xn].get(e),a=r.storage[$n].get(e);return new _((s,i)=>{
for(let d of r.parseCandidate(s)){let u=d.variants.slice().reverse().flatMap(f=>t.get(f)),c=d.important;if(c||u.length>0){let f=i.get(r.printCandidate({...d,variants:[],
important:!1}));return r.theme.prefix!==null&&u.length>0&&(f=f.slice(n.length)),u.length>0&&(f=`${u.map(p=>r.printVariant(p)).join(":")}:${f}`),c&&(f+="!"),r.theme.
prefix!==null&&u.length>0&&(f=`${n}${f}`),f}let m=a.get(s);if(m!==s)return m}return s})})}var Mi=[Zi,uo,co,oo],xn=Symbol();function Bi(){return new _(e=>new _(r=>{
let n=[r];for(let t of Mi)for(let a of n.splice(0)){let s=t(Me(a),e);if(Array.isArray(s)){n.push(...s);continue}else n.push(s)}return n}))}var Li=[qi,Hi,Yi,fo,Qi,
to,io,lo,so,po],$n=Symbol();function Ii(){return new _(e=>{let r=e.designSystem;return new _(n=>{for(let t of r.parseCandidate(n)){let a=_e(t);for(let i of Li)a=
i(a,e);let s=r.printCandidate(a);if(n!==s)return s}return n})})}var Pi=["t","tr","r","br","b","bl","l","tl"];function qi(e){if(e.kind==="static"&&e.root.startsWith(
"bg-gradient-to-")){let r=e.root.slice(15);return Pi.includes(r)&&(e.root=`bg-linear-to-${r}`),e}return e}function Hi(e,r){let n=r.designSystem.storage[qt];if(e.
kind==="arbitrary"){let[t,a]=n(e.value,e.modifier===null?1:0);t!==e.value&&(e.value=t,a!==null&&(e.modifier=a))}else if(e.kind==="functional"&&e.value?.kind==="\
arbitrary"){let[t,a]=n(e.value.value,e.modifier===null?1:0);t!==e.value.value&&(e.value.value=t,a!==null&&(e.modifier=a))}return e}function Zi(e,r){let n=r.designSystem.
storage[qt],t=wt(e);for(let[a]of t)if(a.kind==="arbitrary"){let[s]=n(a.selector,2);s!==a.selector&&(a.selector=s)}else if(a.kind==="functional"&&a.value?.kind===
"arbitrary"){let[s]=n(a.value.value,2);s!==a.value.value&&(a.value.value=s)}return e}function Yi(e,r){return e.kind==="arbitrary"?e.value=Pr(e.value,r.designSystem):
e.kind==="functional"&&e.value?.kind==="arbitrary"&&(e.value.value=Pr(e.value.value,r.designSystem)),e}function Pr(e,r){let n=r.theme.prefix?`--${r.theme.prefix}\
-spacing`:"--spacing",t=q(e);return D(t,a=>{if(!(a.kind!=="function"||a.value!=="calc")&&a.nodes.length===5&&!(a.nodes[2].kind!=="word"||a.nodes[2].value!=="*")&&
!(a.nodes[0].kind!=="function"||a.nodes[0].value!=="var"||a.nodes[0].nodes.length!==1||a.nodes[0].nodes[0].kind!=="word"||a.nodes[0].nodes[0].value!==n))return N.
Replace(q(`--spacing(${Z([a.nodes[4]])})`))}),Z(t)}var qt=Symbol();function Gi(e){return r(e);function r(n){function t(d,u=0){let c=q(d);if(u&2)return[nt(c,i),null];
let m=0,f=0;if(D(c,g=>{g.kind==="function"&&g.value==="theme"&&(m+=1,D(g.nodes,v=>v.kind==="separator"&&v.value.includes(",")?N.Stop:v.kind==="word"&&v.value===
"/"?(f+=1,N.Stop):N.Skip))}),m===0)return[d,null];if(f===0)return[nt(c,s),null];if(f>1)return[nt(c,i),null];let p=null;return[nt(c,(g,v)=>{let k=M(g,"/").map(x=>x.
trim());if(k.length>2)return null;if(c.length===1&&k.length===2&&u&1){let[x,j]=k;if(/^\d+%$/.test(j))p={kind:"named",value:j.slice(0,-1)};else if(/^0?\.\d+$/.test(
j)){let $=Number(j)*100;p={kind:Number.isInteger($)?"named":"arbitrary",value:$.toString()}}else p={kind:"arbitrary",value:j};g=x}return s(g,v)||i(g,v)}),p]}function a(d,u=!0){
let c=`--${ft(mt(d))}`;return n.theme.get([c])?u&&n.theme.prefix?`--${n.theme.prefix}-${c.slice(2)}`:c:null}function s(d,u){let c=a(d);if(c)return u?`var(${c}, ${u}\
)`:`var(${c})`;let m=mt(d);if(m[0]==="spacing"&&n.theme.get(["--spacing"])){let f=m[1];return Q(f)?`--spacing(${f})`:null}return null}function i(d,u){let c=M(d,
"/").map(p=>p.trim());d=c.shift();let m=a(d,!1);if(!m)return null;let f=c.length>0?`/${c.join("/")}`:"";return u?`--theme(${m}${f}, ${u})`:`--theme(${m}${f})`}return t}}
function nt(e,r){return D(e,(n,t)=>{if(n.kind==="function"&&n.value==="theme"){if(n.nodes.length<1)return;n.nodes[0].kind==="separator"&&n.nodes[0].value.trim()===
""&&n.nodes.shift();let a=n.nodes[0];if(a.kind!=="word")return;let s=a.value,i=1;for(let c=i;c<n.nodes.length&&!n.nodes[c].value.includes(",");c++)s+=Z([n.nodes[c]]),
i=c+1;s=Ji(s);let d=n.nodes.slice(i+1),u=d.length>0?r(s,Z(d)):r(s);if(u===null)return;if(t.parent){let c=t.parent.nodes.indexOf(n)-1;for(;c!==-1;){let m=t.parent.
nodes[c];if(m.kind==="separator"&&m.value.trim()===""){c-=1;continue}/^[-+*/]$/.test(m.value.trim())&&(u=`(${u})`);break}}return N.Replace(q(u))}}),Z(e)}function Ji(e){
if(e[0]!=="'"&&e[0]!=='"')return e;let r="",n=e[0];for(let t=1;t<e.length-1;t++){let a=e[t],s=e[t+1];a==="\\"&&(s===n||s==="\\")?(r+=s,t++):r+=a}return r}function*wt(e){
function*r(n,t=null){yield[n,t],n.kind==="compound"&&(yield*r(n.variant,n))}yield*r(e,null)}function ie(e,r){return e.parseCandidate(e.theme.prefix&&!r.startsWith(
`${e.theme.prefix}:`)?`${e.theme.prefix}:${r}`:r)}function An(e,r){let n=e.printCandidate(r);return e.theme.prefix&&n.startsWith(`${e.theme.prefix}:`)?n.slice(e.
theme.prefix.length+1):n}var ht=Symbol();function Xi(e,r){let n=e.resolveThemeValue("--spacing");if(n===void 0)return null;n=Vr(n,r?.rem??null);let t=ke.get(n);
if(!t)return null;let[a,s]=t;return new _(i=>{if(a===0)return null;let d=ke.get(Vr(i,r?.rem??null));if(!d)return null;let[u,c]=d;return c!==s?null:u/a})}function Qi(e,r){
if(e.kind!=="arbitrary"&&!(e.kind==="functional"&&e.value?.kind==="arbitrary"))return e;let n=r.designSystem,t=n.storage[Zt].get(r.signatureOptions),a=n.storage[me].
get(r.signatureOptions),s=n.storage[qe].get(r.signatureOptions),i=n.printCandidate(e),d=a.get(i);if(typeof d!="string")return e;for(let c of u(d,e))if(s(e,c)&&eo(
n,e,c))return c;return e;function*u(c,m){let f=t.get(c);if(f.length>1){let p;for(let g of f)if(g[0]!=="-"){if(p)return;p=g}if(p)for(let g of ie(n,p))yield g;return}
if(f.length===0&&m.modifier){let p={...m,modifier:null},g=a.get(n.printCandidate(p));if(typeof g=="string")for(let v of u(g,p))yield Object.assign({},v,{modifier:m.
modifier})}if(f.length===1)for(let p of ie(n,f[0]))yield p;else if(f.length===0){let p=m.kind==="arbitrary"?m.value:m.value?.value??null;if(p===null)return;if(r.
signatureOptions.rem!==null&&m.kind==="functional"&&m.value?.kind==="arbitrary"){let k=n.storage[ht]?.get(p)??null;k!==null&&Q(k)&&(yield Object.assign({},m,{value:{
kind:"named",value:k,fraction:null}}))}let g=n.storage[ht]?.get(p)??null,v="";g!==null&&g<0&&(v="-",g=Math.abs(g));for(let k of Array.from(n.utilities.keys("fun\
ctional")).sort((x,j)=>+(x[0]==="-")-+(j[0]==="-"))){v&&(k=`${v}${k}`);for(let x of ie(n,`${k}-${p}`))yield x;if(m.modifier)for(let x of ie(n,`${k}-${p}${m.modifier}`))
yield x;if(g!==null){for(let x of ie(n,`${k}-${g}`))yield x;if(m.modifier)for(let x of ie(n,`${k}-${g}${st(m.modifier)}`))yield x}for(let x of ie(n,`${k}-[${p}]`))
yield x;if(m.modifier)for(let x of ie(n,`${k}-[${p}]${st(m.modifier)}`))yield x}}}}function eo(e,r,n){let t=null;if(r.kind==="functional"&&r.value?.kind==="arbi\
trary"&&r.value.value.includes("var(--")?t=r.value.value:r.kind==="arbitrary"&&r.value.includes("var(--")&&(t=r.value),t===null)return!0;let a=e.candidatesToCss(
[e.printCandidate(n)]).join(`
`),s=!0;return D(q(t),i=>{if(i.kind==="function"&&i.value==="var"){let d=i.nodes[0].value;if(!new RegExp(`var\\(${d}[,)]\\s*`,"g").test(a)||a.includes(`${d}:`))
return s=!1,N.Stop}}),s}function to(e,r){if(e.kind!=="functional"||e.value?.kind!=="named")return e;let n=r.designSystem,t=n.storage[Zt].get(r.signatureOptions),
a=n.storage[me].get(r.signatureOptions),s=n.storage[qe].get(r.signatureOptions),i=n.printCandidate(e),d=a.get(i);if(typeof d!="string")return e;for(let c of u(d,
e))if(s(e,c))return c;return e;function*u(c,m){let f=t.get(c);if(f.length>1){let p;for(let g of f)if(g[0]!=="-"){if(p)return;p=g}if(p)for(let g of ie(n,p))yield g;
return}if(f.length===0&&m.modifier){let p={...m,modifier:null},g=a.get(n.printCandidate(p));if(typeof g=="string")for(let v of u(g,p))yield Object.assign({},v,{
modifier:m.modifier})}if(f.length===1)for(let p of ie(n,f[0]))yield p}}var ro=new Map([["order-none","order-0"],["break-words","wrap-break-word"],["overflow-ell\
ipsis","text-ellipsis"]]),no=new Map([[/^(-)?start-(.*?)$/,"$1inset-s-$2"],[/^(-)?end-(.*?)$/,"$1inset-e-$2"]]);function*ao(e){let r=ro.get(e);r&&(yield r);for(let[
n,t]of no){let a=e.replace(n,t);a!==e&&(yield a)}}function io(e,r){let n=r.designSystem,t=n.storage[qe].get(r.signatureOptions),a=An(n,e);for(let s of ao(a)){if(!t(
e,s))continue;let[i]=ie(n,s);return i}return e}function oo(e,r){let n=r.designSystem,t=n.storage[kt],a=n.storage[Tn],s=wt(e);for(let[i]of s){if(i.kind==="compou\
nd")continue;let d=n.printVariant(i),u=t.get(d);if(typeof u!="string")continue;let c=a.get(u);if(c.length!==1)continue;let m=c[0],f=n.parseVariant(m);f!==null&&
de(i,f)}return e}function lo(e,r){let n=r.designSystem,t=n.storage[me].get(r.signatureOptions);if(e.kind==="functional"&&e.value?.kind==="arbitrary"&&e.value.dataType!==
null){let a=n.printCandidate({...e,value:{...e.value,dataType:null}});t.get(n.printCandidate(e))===t.get(a)&&(e.value.dataType=null)}return e}function so(e,r){if(e.
kind!=="functional"||e.value?.kind!=="arbitrary")return e;let n=r.designSystem,t=n.storage[me].get(r.signatureOptions),a=t.get(n.printCandidate(e));if(a===null)
return e;for(let s of zn(e))if(t.get(n.printCandidate({...e,value:s}))===a)return e.value=s,e;return e}function uo(e){let r=wt(e);for(let[n]of r)if(n.kind==="fu\
nctional"&&n.root==="data"&&n.value?.kind==="arbitrary"&&!n.value.value.includes("="))n.value={kind:"named",value:n.value.value};else if(n.kind==="functional"&&
n.root==="aria"&&n.value?.kind==="arbitrary"&&(n.value.value.endsWith("=true")||n.value.value.endsWith('="true"')||n.value.value.endsWith("='true'"))){let[t,a]=M(
n.value.value,"=");if(t[t.length-1]==="~"||t[t.length-1]==="|"||t[t.length-1]==="^"||t[t.length-1]==="$"||t[t.length-1]==="*")continue;n.value={kind:"named",value:n.
value.value.slice(0,n.value.value.indexOf("="))}}else n.kind==="functional"&&n.root==="supports"&&n.value?.kind==="arbitrary"&&/^[a-z-][a-z0-9-]*$/i.test(n.value.
value)&&(n.value={kind:"named",value:n.value.value});return e}function*zn(e,r=e.value?.value??"",n=new Set){if(n.has(r))return;if(n.add(r),yield{kind:"named",value:r,
fraction:null},r.endsWith("%")&&Q(r.slice(0,-1))&&(yield{kind:"named",value:r.slice(0,-1),fraction:null}),r.includes("/")){let[s,i]=r.split("/");O(s)&&O(i)&&(yield{
kind:"named",value:s,fraction:`${s}/${i}`})}let t=new Set;for(let s of r.matchAll(/(\d+\/\d+)|(\d+\.?\d+)/g))t.add(s[0].trim());let a=Array.from(t).sort((s,i)=>s.
length-i.length);for(let s of a)yield*zn(e,s,n)}function qr(e){return!e.some(r=>r.kind==="separator"&&r.value.trim()===",")}function at(e){let r=e.value.trim();
return e.kind==="selector"&&r[0]==="["&&r[r.length-1]==="]"}function co(e,r){let n=[e],t=r.designSystem,a=t.storage[kt],s=wt(e);for(let[i,d]of s)if(i.kind==="co\
mpound"&&(i.root==="has"||i.root==="not"||i.root==="in")&&i.modifier!==null&&"modifier"in i.variant&&(i.variant.modifier=i.modifier,i.modifier=null),i.kind==="a\
rbitrary"){if(i.relative)continue;let u=Le(i.selector.trim());if(!qr(u))continue;if(d===null&&u.length===3&&u[0].kind==="selector"&&u[0].value==="&"&&u[1].kind===
"combinator"&&u[1].value.trim()===">"&&u[2].kind==="selector"&&u[2].value==="*"){de(i,t.parseVariant("*"));continue}if(d===null&&u.length===3&&u[0].kind==="sele\
ctor"&&u[0].value==="&"&&u[1].kind==="combinator"&&u[1].value.trim()===""&&u[2].kind==="selector"&&u[2].value==="*"){de(i,t.parseVariant("**"));continue}if(d===
null&&u.length===2&&u[0].kind==="selector"&&u[0].value==="&"&&u[1].kind==="function"&&u[1].value===":has"&&u[1].nodes.length===1&&u[1].nodes[0].kind==="selector"){
de(i,t.parseVariant(`has-[${be(u[1].nodes)}]`));continue}if(d===null&&u.length===3&&u[1].kind==="combinator"&&u[1].value.trim()===""&&u[2].kind==="selector"&&u[2].
value==="&"){u.pop(),u.pop(),de(i,t.parseVariant(`in-[${be(u)}]`));continue}if(d===null&&u[0].kind==="selector"&&(u[0].value==="@media"||u[0].value==="@supports")){
let p=a.get(t.printVariant(i)),g=q(be(u)),v=!1;if(D(g,k=>{if(k.kind==="word"&&k.value==="not")return v=!0,N.Replace([])}),g=q(Z(g)),D(g,k=>{k.kind==="separator"&&
k.value!==" "&&k.value.trim()===""&&(k.value=" ")}),v){let k=t.parseVariant(`not-[${Z(g)}]`);if(k===null)continue;let x=a.get(t.printVariant(k));if(p===x){de(i,
k);continue}}}let c=null;d===null&&u.length===3&&u[0].kind==="selector"&&u[0].value.trim()==="&"&&u[1].kind==="combinator"&&u[1].value.trim()===">"&&u[2].kind===
"selector"&&(at(u[2])||u[2].value[0]===":")&&(u=[u[2]],c=t.parseVariant("*")),d===null&&u.length===3&&u[0].kind==="selector"&&u[0].value.trim()==="&"&&u[1].kind===
"combinator"&&u[1].value.trim()===""&&u[2].kind==="selector"&&(at(u[2])||u[2].value[0]===":")&&(u=[u[2]],c=t.parseVariant("**"));let m=u.filter(p=>!(p.kind==="s\
elector"&&p.value.trim()==="&"));if(m.length!==1)continue;let f=m[0];if(f.kind==="function"&&f.value===":is"){if(!qr(f.nodes)||f.nodes.length!==1||!at(f.nodes[0]))
continue;f=f.nodes[0]}if(f.kind==="function"&&f.value[0]===":"||f.kind==="selector"&&f.value[0]===":"){let p=f,g=!1;if(p.kind==="function"&&p.value===":not"){if(g=
!0,p.nodes.length!==1||p.nodes[0].kind!=="selector"&&p.nodes[0].kind!=="function"||p.nodes[0].value[0]!==":")continue;p=p.nodes[0]}let v=(x=>{if(x===":nth-child"&&
p.kind==="function"&&p.nodes.length===1&&p.nodes[0].kind==="value"&&p.nodes[0].value==="odd")return g?(g=!1,"even"):"odd";if(x===":nth-child"&&p.kind==="functio\
n"&&p.nodes.length===1&&p.nodes[0].kind==="value"&&p.nodes[0].value==="even")return g?(g=!1,"odd"):"even";for(let[j,$]of[[":nth-child","nth"],[":nth-last-child",
"nth-last"],[":nth-of-type","nth-of-type"],[":nth-last-of-type","nth-of-last-type"]])if(x===j&&p.kind==="function"&&p.nodes.length===1)return p.nodes.length===1&&
p.nodes[0].kind==="value"&&O(p.nodes[0].value)?`${$}-${p.nodes[0].value}`:`${$}-[${be(p.nodes)}]`;if(g){let j=a.get(t.printVariant(i)),$=a.get(`not-[${x}]`);if(j===
$)return`[&${x}]`}return null})(p.value);if(v===null){if(c)return de(i,{kind:"arbitrary",selector:f.value,relative:!1}),[c,i];continue}g&&(v=`not-${v}`);let k=t.
parseVariant(v);if(k===null)continue;de(i,k)}else if(at(f)){let p=si(f.value);if(p===null)continue;if(p.attribute.startsWith("data-")){let g=p.attribute.slice(5);
de(i,{kind:"functional",root:"data",modifier:null,value:p.value===null?{kind:"named",value:g}:{kind:"arbitrary",value:`${g}${p.operator}${p.quote??""}${p.value}${p.
quote??""}${p.sensitivity?` ${p.sensitivity}`:""}`}})}else if(p.attribute.startsWith("aria-")){let g=p.attribute.slice(5);de(i,{kind:"functional",root:"aria",modifier:null,
value:p.value===null?{kind:"arbitrary",value:g}:p.operator==="="&&p.value==="true"&&p.sensitivity===null?{kind:"named",value:g}:{kind:"arbitrary",value:`${p.attribute}${p.
operator}${p.quote??""}${p.value}${p.quote??""}${p.sensitivity?` ${p.sensitivity}`:""}`}})}else de(i,{kind:"arbitrary",selector:f.value,relative:!1})}if(c)return[
c,i]}return n}function fo(e,r){if(e.kind!=="functional"||e.value?.kind!=="arbitrary")return e;let n=r.designSystem.storage[qe].get(r.signatureOptions),t=q(e.value.
value);if(t.length===1&&t[0].kind==="function"&&t[0].value==="calc"){let[a,s]=pt(t,null,!1);if(a){let i=_e(e);i.value.value=Z(s),n(e,i)&&(e=i,t=s)}}if(e.root[0]===
"-"){if(t.length===1&&t[0].kind==="function"&&t[0].value==="var")return e;let a=q(`calc(${e.value.value} * -1)`),[s,i]=pt(a,null,!1);if(s){let d=_e(e);d.root=d.
root.slice(1),d.value.value=Z(i),n(e,d)&&(e=d,t=i)}}if(t.length===1&&t[0].kind==="function"&&t[0].value==="calc"){let a=t[0].nodes;if(a.length===5&&a[1].kind===
"separator"&&a[1].value===" "&&a[2].kind==="word"&&a[2].value==="*"&&a[3].kind==="separator"&&a[3].value===" "){let s=a[4].kind==="word"&&a[4].value==="-1"?a[0]:
a[0].kind==="word"&&a[0].value==="-1"?a[4]:null;if(s){let i=_e(e);i.root=`-${e.root}`,i.value.value=Z([s]),n(e,i)&&(e=i)}}}return e}function po(e,r){if(e.kind!==
"functional"&&e.kind!=="arbitrary"||e.modifier===null)return e;let n=r.designSystem,t=n.storage[me].get(r.signatureOptions),a=t.get(n.printCandidate(e)),s=e.modifier;
if(a===t.get(n.printCandidate({...e,modifier:null})))return e.modifier=null,e;{let i={kind:"named",value:s.value.endsWith("%")?s.value.includes(".")?`${Number(s.
value.slice(0,-1))}`:s.value.slice(0,-1):s.value,fraction:null};if(a===t.get(n.printCandidate({...e,modifier:i})))return e.modifier=i,e}{let i={kind:"named",value:`${parseFloat(
s.value)*100}`,fraction:null};if(a===t.get(n.printCandidate({...e,modifier:i})))return e.modifier=i,e}return e}var me=Symbol();function mo(e){return new _(r=>new _(
n=>{try{n=e.theme.prefix&&!n.startsWith(e.theme.prefix)?`${e.theme.prefix}:${n}`:n;let t=[Y(".x",[H("@apply",n)])];return yo(e,()=>{for(let a of e.parseCandidate(
n))e.compileAstNodes(a,1);Pe(t,e)}),Cn(e,t,r),pe(t)}catch{return Symbol()}}))}function Cn(e,r,n){let{rem:t}=n;return D(r,{enter(a,s){if(a.kind==="declaration"){
if(a.value===void 0||a.property==="--tw-sort")return N.Replace([]);if(a.property.startsWith("--tw-")&&(s.parent?.nodes??[]).some(f=>f.kind==="declaration"&&a.value===
f.value&&a.important===f.important&&!f.property.startsWith("--tw-")))return N.Replace([]);if(n.features&1){let f=bi(a,n.features);if(f)return N.Replace(f)}a.value.
includes("var(")&&(a.value=ho(a.value,e));let i=q(a.value),[d,u]=pt(i,t),[c,m]=ci(u);(d||c)&&(a.value=Z(m)),a.value=Se(a.value)}else{if(a.kind==="context"||a.kind===
"at-root")return N.Replace(a.nodes);if(a.kind==="comment")return N.Replace([]);if(a.kind==="at-rule"&&a.name==="@property")return N.Replace([])}},exit(a){if(a.kind===
"rule"||a.kind==="at-rule"){if(a.nodes.length>1){let s=new Set;for(let i=a.nodes.length-1;i>=0;i--){let d=a.nodes[i];d.kind==="declaration"&&d.value!==void 0&&(s.
has(d.property)&&a.nodes.splice(i,1),s.add(d.property))}}a.nodes.sort((s,i)=>s.kind!=="declaration"||i.kind!=="declaration"?0:s.property.localeCompare(i.property))}}}),
r}function ho(e,r){let n=!1,t=q(e),a=new Set;return D(t,s=>{if(s.kind!=="function"||s.value!=="var"||s.nodes.length!==1&&s.nodes.length<3)return;let i=s.nodes[0].
value;r.theme.prefix&&i.startsWith(`--${r.theme.prefix}-`)&&(i=i.slice(`--${r.theme.prefix}-`.length));let d=r.resolveThemeValue(i);if(!a.has(i)&&(a.add(i),d!==
void 0&&(s.nodes.length===1&&(n=!0,s.nodes.push(...q(`,${d}`))),s.nodes.length>=3))){let u=Z(s.nodes),c=`${s.nodes[0].value},${d}`;if(u===c)return n=!0,N.Replace(
q(d))}}),n?Z(t):e}var Ht=Symbol();function vo(){return new _(e=>new _(r=>new _(n=>new Set)))}var vt=Symbol();function go(e){return new _(r=>new _(n=>{let t=new _(
s=>new Set);e.theme.prefix&&!n.startsWith(e.theme.prefix)&&(n=`${e.theme.prefix}:${n}`);let a=e.parseCandidate(n);return a.length===0||D(Cn(e,e.compileAstNodes(
a[0]).map(s=>ae(s.node)),r),s=>{s.kind==="declaration"&&(t.get(s.property).add(s.value),e.storage[Ht].get(r).get(s.property).get(s.value).add(n))}),t}))}var Zt=Symbol();
function wo(e){return new _(r=>{let n=e.storage[me].get(r),t=new _(()=>[]);for(let[a,s]of e.getClassList()){let i=n.get(a);if(typeof i=="string"){if(a[0]==="-"&&
a.endsWith("-0")){let d=n.get(a.slice(1));if(typeof d=="string"&&i===d)continue}t.get(i).push(a),e.storage[vt].get(r).get(a);for(let d of s.modifiers){if(Q(d))continue;
let u=`${a}/${d}`,c=n.get(u);typeof c=="string"&&(t.get(c).push(u),e.storage[vt].get(r).get(u))}}}return t})}var kt=Symbol();function ko(e){return new _(r=>{try{
r=e.theme.prefix&&!r.startsWith(e.theme.prefix)?`${e.theme.prefix}:${r}`:r;let n=[Y(".x",[H("@apply",`${r}:flex`)])];return Pe(n,e),D(n,t=>{if(t.kind==="at-rule"&&
t.params.includes(" "))t.params=t.params.replaceAll(" ","");else if(t.kind==="rule"){let a=Le(t.selector),s=!1;D(a,i=>{if(i.kind==="separator"&&i.value!==" ")i.
value=i.value.trim(),s=!0;else if(i.kind==="function"&&i.value===":is"){if(i.nodes.length===1)return s=!0,N.Replace(i.nodes);if(i.nodes.length===2&&i.nodes[0].kind===
"selector"&&i.nodes[0].value==="*"&&i.nodes[1].kind==="selector"&&i.nodes[1].value[0]===":")return s=!0,N.Replace(i.nodes[1])}else i.kind==="function"&&i.value[0]===
":"&&i.nodes[0]?.kind==="selector"&&i.nodes[0]?.value[0]===":"&&(s=!0,i.nodes.unshift({kind:"selector",value:"*"}))}),s&&(t.selector=be(a))}}),pe(n)}catch{return Symbol()}})}
var Tn=Symbol();function bo(e){let r=e.storage[kt],n=new _(()=>[]);for(let[t,a]of e.variants.entries())if(a.kind==="static"){let s=r.get(t);if(typeof s!="string")
continue;n.get(s).push(t)}return n}function yo(e,r){let n=e.theme.values.get,t=new Set;e.theme.values.get=a=>{let s=n.call(e.theme.values,a);return s===void 0||
s.options&1&&(t.add(s),s.options&=-2),s};try{return r()}finally{e.theme.values.get=n;for(let a of t)a.options|=1}}function*xo(e){let r=e.length,n=1n<<BigInt(r);
for(let t=r;t>=2;t--){let a=(1n<<BigInt(t))-1n;for(;a<n;){let s=[];for(let u=0;u<r;u++)a>>BigInt(u)&1n&&s.push(e[u]);yield s;let i=a&-a,d=a+i;a=((d^a)>>2n)/i|d}}}
function Hr(e,r){if(typeof e.intersection=="function")return e.intersection(r);if(e.size===0||r.size===0)return new Set;let n=new Set(e);for(let t of r)n.has(t)||
n.delete(t);return n}var $o=/^\d+\/\d+$/;function Ao(e){let r=new _(t=>({name:t,utility:t,fraction:!1,modifiers:[]}));for(let t of e.utilities.keys("static")){if(e.
utilities.getCompletions(t).length===0)continue;let a=r.get(t);a.fraction=!1,a.modifiers=[]}for(let t of e.utilities.keys("functional")){let a=e.utilities.getCompletions(
t);for(let s of a)for(let i of s.values){let d=i!==null&&$o.test(i),u=i===null?t:`${t}-${i}`,c=r.get(u);if(c.utility=t,c.fraction||=d,c.modifiers.push(...s.modifiers),
s.supportsNegative){let m=r.get(`-${u}`);m.utility=`-${t}`,m.fraction||=d,m.modifiers.push(...s.modifiers)}c.modifiers=Array.from(new Set(c.modifiers))}}if(r.size===
0)return[];let n=Array.from(r.values());return n.sort((t,a)=>vn(t.name,a.name)),zo(n)}function zo(e){let r=[],n=null,t=new Map,a=new _(()=>[]);for(let i of e){let{
utility:d,fraction:u}=i;n||(n={utility:d,items:[]},t.set(d,n)),d!==n.utility&&(r.push(n),n={utility:d,items:[]},t.set(d,n)),u?a.get(d).push(i):n.items.push(i)}n&&
r[r.length-1]!==n&&r.push(n);for(let[i,d]of a){let u=t.get(i);u&&u.items.push(...d)}let s=[];for(let i of r)for(let d of i.items)s.push([d.name,{modifiers:d.modifiers}]);
return s}function Co(e){let r=[];for(let[t,a]of e.variants.entries()){let s=function({value:u,modifier:c}={}){let m=t;u&&(m+=i?`-${u}`:u),c&&(m+=`/${c}`);let f=e.
parseVariant(m);if(!f)return[];let p=Y(".__placeholder__",[]);if(yt(p,f,e.variants)===null)return[];let g=[];return D(p.nodes,{exit(v,k){if(v.kind!=="rule"&&v.kind!==
"at-rule"||v.nodes.length>0)return;let x=k.path();x.push(v),x.sort((y,W)=>{let S=y.kind==="at-rule",V=W.kind==="at-rule";return S&&!V?-1:!S&&V?1:0});let j=x.flatMap(
y=>y.kind==="rule"?y.selector==="&"?[]:[y.selector]:y.kind==="at-rule"?[`${y.name} ${y.params}`]:[]),$="";for(let y=j.length-1;y>=0;y--)$=$===""?j[y]:`${j[y]} {\
 ${$} }`;g.push($)}}),g};var n=s;if(a.kind==="arbitrary")continue;let i=t!=="@",d=e.variants.getCompletions(t);switch(a.kind){case"static":{r.push({name:t,values:d,
isArbitrary:!1,hasDash:i,selectors:s});break}case"functional":{r.push({name:t,values:d,isArbitrary:!0,hasDash:i,selectors:s});break}case"compound":{r.push({name:t,
values:d,isArbitrary:!0,hasDash:i,selectors:s});break}}}return r}function To(e,r){let{astNodes:n,nodeSorting:t}=bt(Array.from(r),e),a=new Map(r.map(i=>[i,null])),
s=0n;for(let i of n){let d=t.get(i)?.candidate;d&&a.set(d,a.get(d)??s++)}return r.map(i=>[i,a.get(i)??null])}var Sn=/^@?[a-z0-9][a-zA-Z0-9_-]*(?<![_-])$/,So=class{compareFns=new Map;variants=new Map;completions=new Map;groupOrder=null;lastOrder=0;static(e,r,{
compounds:n,order:t}={}){this.set(e,{kind:"static",applyFn:r,compoundsWith:0,compounds:n??2,order:t})}fromAst(e,r,n){let t=[],a=!1;D(r,s=>{s.kind==="rule"?t.push(
s.selector):s.kind==="at-rule"&&s.name==="@variant"?a=!0:s.kind==="at-rule"&&s.name!=="@slot"&&t.push(`${s.name} ${s.params}`)}),this.static(e,s=>{let i=r.map(ae);
a&&Yt(i,n),jn(i,s.nodes),s.nodes=i},{compounds:Ie(t)})}functional(e,r,{compounds:n,order:t}={}){this.set(e,{kind:"functional",applyFn:r,compoundsWith:0,compounds:n??
2,order:t})}compound(e,r,n,{compounds:t,order:a}={}){this.set(e,{kind:"compound",applyFn:n,compoundsWith:r,compounds:t??2,order:a})}group(e,r){this.groupOrder=this.
nextOrder(),r&&this.compareFns.set(this.groupOrder,r),e(),this.groupOrder=null}has(e){return this.variants.has(e)}get(e){return this.variants.get(e)}kind(e){return this.
variants.get(e)?.kind}compoundsWith(e,r){let n=this.variants.get(e),t=typeof r=="string"?this.variants.get(r):r.kind==="arbitrary"?{compounds:Ie([r.selector])}:
this.variants.get(r.root);return!(!n||!t||n.kind!=="compound"||t.compounds===0||n.compoundsWith===0||(n.compoundsWith&t.compounds)===0)}suggest(e,r){this.completions.
set(e,r)}getCompletions(e){return this.completions.get(e)?.()??[]}compare(e,r){if(e===r)return 0;if(e===null)return-1;if(r===null)return 1;if(e.kind==="arbitrar\
y"&&r.kind==="arbitrary")return e.selector<r.selector?-1:1;if(e.kind==="arbitrary")return 1;if(r.kind==="arbitrary")return-1;let n=this.variants.get(e.root).order,
t=this.variants.get(r.root).order,a=n-t;if(a!==0)return a;if(e.kind==="compound"&&r.kind==="compound"){let u=this.compare(e.variant,r.variant);return u!==0?u:e.
modifier&&r.modifier?e.modifier.value<r.modifier.value?-1:1:e.modifier?1:r.modifier?-1:0}let s=this.compareFns.get(n);if(s!==void 0)return s(e,r);if(e.root!==r.
root)return e.root<r.root?-1:1;let i=e.value,d=r.value;return i===null?-1:d===null||i.kind==="arbitrary"&&d.kind!=="arbitrary"?1:i.kind!=="arbitrary"&&d.kind===
"arbitrary"||i.value<d.value?-1:1}keys(){return this.variants.keys()}entries(){return this.variants.entries()}set(e,{kind:r,applyFn:n,compounds:t,compoundsWith:a,
order:s}){let i=this.variants.get(e);i?Object.assign(i,{kind:r,applyFn:n,compounds:t}):(s===void 0&&(this.lastOrder=this.nextOrder(),s=this.lastOrder),this.variants.
set(e,{kind:r,applyFn:n,order:s,compoundsWith:a,compounds:t}))}nextOrder(){return this.groupOrder??this.lastOrder+1}};function Ie(e){let r=0;for(let n of e){if(n[0]===
"@"){if(!n.startsWith("@media")&&!n.startsWith("@supports")&&!n.startsWith("@container"))return 0;r|=1;continue}if(n.includes("::"))return 0;r|=2}return r}function jo(e){
let r=new So;function n(c,m,{compounds:f}={}){f=f??Ie(m),r.static(c,p=>{p.nodes=m.map(g=>X(g,p.nodes))},{compounds:f})}n("*",[":is(& > *)"],{compounds:0}),n("**",
[":is(& *)"],{compounds:0});function t(c,m){return m.map(f=>{f=f.trim();let p=M(f," ");return p[0]==="not"?p.slice(1).join(" "):c==="@container"?p[0][0]==="("?`\
not ${f}`:p[1]==="not"?`${p[0]} ${p.slice(2).join(" ")}`:`${p[0]} not ${p.slice(1).join(" ")}`:`not ${f}`})}let a=["@media","@supports","@container"];function s(c){
for(let m of a){if(m!==c.name)continue;let f=M(c.params,",");return f.length>1?null:(f=t(c.name,f),H(c.name,f.join(", ")))}return null}function i(c){return c.includes(
"::")?null:`&:not(${M(c,",").map(m=>(m=m.replaceAll("&","*"),m)).join(", ")})`}r.compound("not",3,(c,m)=>{if(m.variant.kind==="arbitrary"&&m.variant.relative||m.
modifier)return null;let f=!1;if(D([c],(p,g)=>{if(p.kind!=="rule"&&p.kind!=="at-rule"||p.nodes.length>0)return N.Continue;let v=[],k=[],x=g.path();x.push(p);for(let $ of x)
$.kind==="at-rule"?v.push($):$.kind==="rule"&&k.push($);if(v.length>1||k.length>1)return N.Stop;let j=[];for(let $ of k){let y=i($.selector);if(!y)return f=!1,N.
Stop;j.push(Y(y,[]))}for(let $ of v){let y=s($);if(!y)return f=!1,N.Stop;j.push(y)}return Object.assign(c,Y("&",j)),f=!0,N.Skip}),c.kind==="rule"&&c.selector===
"&"&&c.nodes.length===1&&Object.assign(c,c.nodes[0]),!f)return null}),r.suggest("not",()=>Array.from(r.keys()).filter(c=>r.compoundsWith("not",c))),r.compound("\
group",2,(c,m)=>{if(m.variant.kind==="arbitrary"&&m.variant.relative)return null;let f=m.modifier?`:where(.${e.prefix?`${e.prefix}\\:`:""}group\\/${m.modifier.value}\
)`:`:where(.${e.prefix?`${e.prefix}\\:`:""}group)`,p=!1;if(D([c],(g,v)=>{if(g.kind!=="rule")return N.Continue;for(let x of v.path())if(x.kind==="rule")return p=
!1,N.Stop;let k=g.selector.replaceAll("&",f);M(k,",").length>1&&(k=`:is(${k})`),g.selector=`&:is(${k} *)`,p=!0}),!p)return null}),r.suggest("group",()=>Array.from(
r.keys()).filter(c=>r.compoundsWith("group",c))),r.compound("peer",2,(c,m)=>{if(m.variant.kind==="arbitrary"&&m.variant.relative)return null;let f=m.modifier?`:\
where(.${e.prefix?`${e.prefix}\\:`:""}peer\\/${m.modifier.value})`:`:where(.${e.prefix?`${e.prefix}\\:`:""}peer)`,p=!1;if(D([c],(g,v)=>{if(g.kind!=="rule")return N.
Continue;for(let x of v.path())if(x.kind==="rule")return p=!1,N.Stop;let k=g.selector.replaceAll("&",f);M(k,",").length>1&&(k=`:is(${k})`),g.selector=`&:is(${k}\
 ~ *)`,p=!0}),!p)return null}),r.suggest("peer",()=>Array.from(r.keys()).filter(c=>r.compoundsWith("peer",c))),n("first-letter",["&::first-letter"]),n("first-li\
ne",["&::first-line"]),n("marker",["& *::marker","&::marker","& *::-webkit-details-marker","&::-webkit-details-marker"]),n("selection",["& *::selection","&::sel\
ection"]),n("file",["&::file-selector-button"]),n("placeholder",["&::placeholder"]),n("backdrop",["&::backdrop"]),n("details-content",["&::details-content"]);{let c=function(){
return P([H("@property","--tw-content",[o("syntax",'"*"'),o("initial-value",'""'),o("inherits","false")])])};var d=c;r.static("before",m=>{m.nodes=[Y("&::before",
[c(),o("content","var(--tw-content)"),...m.nodes])]},{compounds:0}),r.static("after",m=>{m.nodes=[Y("&::after",[c(),o("content","var(--tw-content)"),...m.nodes])]},
{compounds:0})}n("first",["&:first-child"]),n("last",["&:last-child"]),n("only",["&:only-child"]),n("odd",["&:nth-child(odd)"]),n("even",["&:nth-child(even)"]),
n("first-of-type",["&:first-of-type"]),n("last-of-type",["&:last-of-type"]),n("only-of-type",["&:only-of-type"]),n("visited",["&:visited"]),n("target",["&:targe\
t"]),n("open",["&:is([open], :popover-open, :open)"]),n("default",["&:default"]),n("checked",["&:checked"]),n("indeterminate",["&:indeterminate"]),n("placeholde\
r-shown",["&:placeholder-shown"]),n("autofill",["&:autofill"]),n("optional",["&:optional"]),n("required",["&:required"]),n("valid",["&:valid"]),n("invalid",["&:\
invalid"]),n("user-valid",["&:user-valid"]),n("user-invalid",["&:user-invalid"]),n("in-range",["&:in-range"]),n("out-of-range",["&:out-of-range"]),n("read-only",
["&:read-only"]),n("empty",["&:empty"]),n("focus-within",["&:focus-within"]),r.static("hover",c=>{c.nodes=[Y("&:hover",[H("@media","(hover: hover)",c.nodes)])]}),
n("focus",["&:focus"]),n("focus-visible",["&:focus-visible"]),n("active",["&:active"]),n("enabled",["&:enabled"]),n("disabled",["&:disabled"]),n("inert",["&:is(\
[inert], [inert] *)"]),r.compound("in",2,(c,m)=>{if(m.modifier)return null;let f=!1;if(D([c],(p,g)=>{if(p.kind!=="rule")return N.Continue;for(let v of g.path())
if(v.kind==="rule")return f=!1,N.Stop;p.selector=`:where(${p.selector.replaceAll("&","*")}) &`,f=!0}),!f)return null}),r.suggest("in",()=>Array.from(r.keys()).filter(
c=>r.compoundsWith("in",c))),r.compound("has",2,(c,m)=>{if(m.modifier)return null;let f=!1;if(D([c],(p,g)=>{if(p.kind!=="rule")return N.Continue;for(let v of g.
path())if(v.kind==="rule")return f=!1,N.Stop;p.selector=`&:has(${p.selector.replaceAll("&","*")})`,f=!0}),!f)return null}),r.suggest("has",()=>Array.from(r.keys()).
filter(c=>r.compoundsWith("has",c))),r.functional("aria",(c,m)=>{if(!m.value||m.modifier)return null;m.value.kind==="arbitrary"?c.nodes=[Y(`&[aria-${Zr(m.value.
value)}]`,c.nodes)]:c.nodes=[Y(`&[aria-${m.value.value}="true"]`,c.nodes)]}),r.suggest("aria",()=>["busy","checked","disabled","expanded","hidden","pressed","re\
adonly","required","selected"]),r.functional("data",(c,m)=>{if(!m.value||m.modifier)return null;c.nodes=[Y(`&[data-${Zr(m.value.value)}]`,c.nodes)]}),r.functional(
"nth",(c,m)=>{if(!m.value||m.modifier||m.value.kind==="named"&&!O(m.value.value))return null;c.nodes=[Y(`&:nth-child(${m.value.value})`,c.nodes)]}),r.functional(
"nth-last",(c,m)=>{if(!m.value||m.modifier||m.value.kind==="named"&&!O(m.value.value))return null;c.nodes=[Y(`&:nth-last-child(${m.value.value})`,c.nodes)]}),r.
functional("nth-of-type",(c,m)=>{if(!m.value||m.modifier||m.value.kind==="named"&&!O(m.value.value))return null;c.nodes=[Y(`&:nth-of-type(${m.value.value})`,c.nodes)]}),
r.functional("nth-last-of-type",(c,m)=>{if(!m.value||m.modifier||m.value.kind==="named"&&!O(m.value.value))return null;c.nodes=[Y(`&:nth-last-of-type(${m.value.
value})`,c.nodes)]}),r.functional("supports",(c,m)=>{if(!m.value||m.modifier)return null;let f=m.value.value;if(f===null)return null;if(/^[\w-]*\s*\(/.test(f)){
let p=f.replace(/\b(and|or|not)\b/g," $1 ");c.nodes=[H("@supports",p,c.nodes)];return}f.includes(":")||(f=`${f}: var(--tw)`),(f[0]!=="("||f[f.length-1]!==")")&&
(f=`(${f})`),c.nodes=[H("@supports",f,c.nodes)]},{compounds:1}),n("motion-safe",["@media (prefers-reduced-motion: no-preference)"]),n("motion-reduce",["@media (\
prefers-reduced-motion: reduce)"]),n("contrast-more",["@media (prefers-contrast: more)"]),n("contrast-less",["@media (prefers-contrast: less)"]);{let c=function(m,f,p,g){
if(m===f)return 0;let v=g.get(m);if(v===null)return p==="asc"?-1:1;let k=g.get(f);return k===null?p==="asc"?1:-1:ut(v,k,p)};var u=c;{let m=e.namespace("--breakp\
oint"),f=new _(p=>{switch(p.kind){case"static":return e.resolveValue(p.root,["--breakpoint"])??null;case"functional":{if(!p.value||p.modifier)return null;let g=null;
return p.value.kind==="arbitrary"?g=p.value.value:p.value.kind==="named"&&(g=e.resolveValue(p.value.value,["--breakpoint"])),!g||g.includes("var(")?null:g}case"\
arbitrary":case"compound":return null}});r.group(()=>{r.functional("max",(p,g)=>{if(g.modifier)return null;let v=f.get(g);if(v===null)return null;p.nodes=[H("@m\
edia",`(width < ${v})`,p.nodes)]},{compounds:1})},(p,g)=>c(p,g,"desc",f)),r.suggest("max",()=>Array.from(m.keys()).filter(p=>p!==null)),r.group(()=>{for(let[p,g]of e.
namespace("--breakpoint"))p!==null&&r.static(p,v=>{v.nodes=[H("@media",`(width >= ${g})`,v.nodes)]},{compounds:1});r.functional("min",(p,g)=>{if(g.modifier)return null;
let v=f.get(g);if(v===null)return null;p.nodes=[H("@media",`(width >= ${v})`,p.nodes)]},{compounds:1})},(p,g)=>c(p,g,"asc",f)),r.suggest("min",()=>Array.from(m.
keys()).filter(p=>p!==null))}{let m=e.namespace("--container"),f=new _(p=>{switch(p.kind){case"functional":{if(p.value===null)return null;let g=null;return p.value.
kind==="arbitrary"?g=p.value.value:p.value.kind==="named"&&(g=e.resolveValue(p.value.value,["--container"])),!g||g.includes("var(")?null:g}case"static":case"arb\
itrary":case"compound":return null}});r.group(()=>{r.functional("@max",(p,g)=>{let v=f.get(g);if(v===null)return null;p.nodes=[H("@container",g.modifier?`${g.modifier.
value} (width < ${v})`:`(width < ${v})`,p.nodes)]},{compounds:1})},(p,g)=>c(p,g,"desc",f)),r.suggest("@max",()=>Array.from(m.keys()).filter(p=>p!==null)),r.group(
()=>{r.functional("@",(p,g)=>{let v=f.get(g);if(v===null)return null;p.nodes=[H("@container",g.modifier?`${g.modifier.value} (width >= ${v})`:`(width >= ${v})`,
p.nodes)]},{compounds:1}),r.functional("@min",(p,g)=>{let v=f.get(g);if(v===null)return null;p.nodes=[H("@container",g.modifier?`${g.modifier.value} (width >= ${v}\
)`:`(width >= ${v})`,p.nodes)]},{compounds:1})},(p,g)=>c(p,g,"asc",f)),r.suggest("@min",()=>Array.from(m.keys()).filter(p=>p!==null)),r.suggest("@",()=>Array.from(
m.keys()).filter(p=>p!==null))}}return n("portrait",["@media (orientation: portrait)"]),n("landscape",["@media (orientation: landscape)"]),n("ltr",['&:where(:di\
r(ltr), [dir="ltr"], [dir="ltr"] *)']),n("rtl",['&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *)']),n("dark",["@media (prefers-color-scheme: dark)"]),n("starting",
["@starting-style"]),n("print",["@media print"]),n("forced-colors",["@media (forced-colors: active)"]),n("inverted-colors",["@media (inverted-colors: inverted)"]),
n("pointer-none",["@media (pointer: none)"]),n("pointer-coarse",["@media (pointer: coarse)"]),n("pointer-fine",["@media (pointer: fine)"]),n("any-pointer-none",
["@media (any-pointer: none)"]),n("any-pointer-coarse",["@media (any-pointer: coarse)"]),n("any-pointer-fine",["@media (any-pointer: fine)"]),n("noscript",["@me\
dia (scripting: none)"]),r}function Zr(e){if(e.includes("=")){let[r,...n]=M(e,"="),t=n.join("=").trim();if(t[0]==="'"||t[0]==='"')return e;if(t.length>1){let a=t[t.
length-1];if(t[t.length-2]===" "&&(a==="i"||a==="I"||a==="s"||a==="S"))return`${r}="${t.slice(0,-2)}" ${a}`}return`${r}="${t}"`}return e}function jn(e,r){D(e,n=>{
if(n.kind==="at-rule"&&n.name==="@slot")return N.ReplaceSkip(r);if(n.kind==="at-rule"&&(n.name==="@keyframes"||n.name==="@property"))return Object.assign(n,P([H(
n.name,n.params,n.nodes)])),N.Skip})}function Yt(e,r){let n=0;return D(e,t=>{if(t.kind!=="at-rule"||t.name!=="@variant")return;let a=[],s=M(t.params,",");for(let[
i,d]of s.entries()){let u=Y("&",i===s.length-1?t.nodes:t.nodes.map(ae)),c=M(d,":");for(let m=c.length-1;m>=0;--m){let f=c[m].trim();if(!f)throw new Error("Canno\
t use `@variant` with empty variant");let p=r.parseVariant(f);if(p===null)throw new Error(`Cannot use \`@variant\` with unknown variant: ${f}`);if(yt(u,p,r.variants)===
null)throw new Error(`Cannot use \`@variant\` with variant: ${f}`)}a.push(u)}return n|=32,N.Replace(a)}),n}function Vo(e,r){let n=La(e),t=jo(e),a=new _(f=>Na(f,
m)),s=new _(f=>Array.from(Ea(f,m))),i=new _(f=>new _(p=>{let g=Ko(p,m,f);try{It(g.map(({node:v})=>v),m),Yt(g.map(({node:v})=>v),m)}catch{return[]}return g})),d=new _(
f=>{for(let p of un(f))e.markUsedVariable(p)});function u(f){let p=[];for(let g of f){let v=!0,{astNodes:k}=bt([g],m,{onInvalidCandidate(){v=!1}});r&&D(k,x=>(x.
src??=r,N.Continue)),k=Re(k,m,0),p.push(v?k:[])}return p}function c(f){return u(f).map(p=>p.length>0?pe(p):null)}let m={theme:e,utilities:n,variants:t,invalidCandidates:new Set,
important:!1,candidatesToCss:c,candidatesToAst:u,getClassOrder(f){return To(this,f)},getClassList(){return Ao(this)},getVariants(){return Co(this)},parseCandidate(f){
return s.get(f)},parseVariant(f){return a.get(f)},compileAstNodes(f,p=1){return i.get(p).get(f)},printCandidate(f){return Wa(m,f)},printVariant(f){return Bt(f)},
getVariantOrder(){let f=Array.from(a.values());f.sort((k,x)=>this.variants.compare(k,x));let p=new Map,g,v=0;for(let k of f)k!==null&&(g!==void 0&&this.variants.
compare(g,k)!==0&&v++,p.set(k,v),g=k);return p},resolveThemeValue(f,p=!0){let g=f.lastIndexOf("/"),v=null;g!==-1&&(v=f.slice(g+1).trim(),f=f.slice(0,g).trim());
let k=e.resolve(null,[f],p?1:0)??void 0;return v&&k?te(k,v):k},trackUsedVariables(f){d.get(f)},canonicalizeCandidates(f,p){return Di(this,f,p)},storage:{}};return m}
var Yr=["container-type","pointer-events","visibility","position","inset","inset-inline","inset-block","inset-inline-start","inset-inline-end","inset-block-star\
t","inset-block-end","top","right","bottom","left","isolation","z-index","order","grid-column","grid-column-start","grid-column-end","grid-row","grid-row-start",
"grid-row-end","float","clear","--tw-container-component","margin","margin-inline","margin-block","margin-inline-start","margin-inline-end","margin-block-start",
"margin-block-end","margin-top","margin-right","margin-bottom","margin-left","box-sizing","display","field-sizing","aspect-ratio","height","max-height","min-hei\
ght","width","max-width","min-width","flex","flex-shrink","flex-grow","flex-basis","table-layout","caption-side","border-collapse","border-spacing","transform-o\
rigin","translate","--tw-translate-x","--tw-translate-y","--tw-translate-z","scale","--tw-scale-x","--tw-scale-y","--tw-scale-z","rotate","--tw-rotate-x","--tw-\
rotate-y","--tw-rotate-z","--tw-skew-x","--tw-skew-y","transform","zoom","animation","cursor","touch-action","--tw-pan-x","--tw-pan-y","--tw-pinch-zoom","resize",
"scroll-snap-type","--tw-scroll-snap-strictness","scroll-snap-align","scroll-snap-stop","scroll-margin","scroll-margin-inline","scroll-margin-block","scroll-mar\
gin-inline-start","scroll-margin-inline-end","scroll-margin-block-start","scroll-margin-block-end","scroll-margin-top","scroll-margin-right","scroll-margin-bott\
om","scroll-margin-left","scroll-padding","scroll-padding-inline","scroll-padding-block","scroll-padding-inline-start","scroll-padding-inline-end","scroll-paddi\
ng-block-start","scroll-padding-block-end","scroll-padding-top","scroll-padding-right","scroll-padding-bottom","scroll-padding-left","scrollbar-width","scrollba\
r-color","scrollbar-gutter","list-style-position","list-style-type","list-style-image","appearance","columns","break-before","break-inside","break-after","grid-\
auto-columns","grid-auto-flow","grid-auto-rows","grid-template-columns","grid-template-rows","flex-direction","flex-wrap","place-content","place-items","align-c\
ontent","align-items","justify-content","justify-items","gap","column-gap","row-gap","--tw-space-x-reverse","--tw-space-y-reverse","divide-x-width","divide-y-wi\
dth","--tw-divide-y-reverse","divide-style","divide-color","place-self","align-self","justify-self","overflow","overflow-x","overflow-y","overscroll-behavior","\
overscroll-behavior-x","overscroll-behavior-y","scroll-behavior","border-radius","border-start-radius","border-end-radius","border-top-radius","border-right-rad\
ius","border-bottom-radius","border-left-radius","border-start-start-radius","border-start-end-radius","border-end-end-radius","border-end-start-radius","border\
-top-left-radius","border-top-right-radius","border-bottom-right-radius","border-bottom-left-radius","border-width","border-inline-width","border-block-width","\
border-inline-start-width","border-inline-end-width","border-block-start-width","border-block-end-width","border-top-width","border-right-width","border-bottom-\
width","border-left-width","border-style","border-inline-style","border-block-style","border-inline-start-style","border-inline-end-style","border-block-start-s\
tyle","border-block-end-style","border-top-style","border-right-style","border-bottom-style","border-left-style","border-color","border-inline-color","border-bl\
ock-color","border-inline-start-color","border-inline-end-color","border-block-start-color","border-block-end-color","border-top-color","border-right-color","bo\
rder-bottom-color","border-left-color","background-color","background-image","--tw-gradient-position","--tw-gradient-stops","--tw-gradient-via-stops","--tw-grad\
ient-from","--tw-gradient-from-position","--tw-gradient-via","--tw-gradient-via-position","--tw-gradient-to","--tw-gradient-to-position","mask-image","--tw-mask\
-top","--tw-mask-top-from-color","--tw-mask-top-from-position","--tw-mask-top-to-color","--tw-mask-top-to-position","--tw-mask-right","--tw-mask-right-from-colo\
r","--tw-mask-right-from-position","--tw-mask-right-to-color","--tw-mask-right-to-position","--tw-mask-bottom","--tw-mask-bottom-from-color","--tw-mask-bottom-f\
rom-position","--tw-mask-bottom-to-color","--tw-mask-bottom-to-position","--tw-mask-left","--tw-mask-left-from-color","--tw-mask-left-from-position","--tw-mask-\
left-to-color","--tw-mask-left-to-position","--tw-mask-linear","--tw-mask-linear-position","--tw-mask-linear-from-color","--tw-mask-linear-from-position","--tw-\
mask-linear-to-color","--tw-mask-linear-to-position","--tw-mask-radial","--tw-mask-radial-shape","--tw-mask-radial-size","--tw-mask-radial-position","--tw-mask-\
radial-from-color","--tw-mask-radial-from-position","--tw-mask-radial-to-color","--tw-mask-radial-to-position","--tw-mask-conic","--tw-mask-conic-position","--t\
w-mask-conic-from-color","--tw-mask-conic-from-position","--tw-mask-conic-to-color","--tw-mask-conic-to-position","box-decoration-break","background-size","back\
ground-attachment","background-clip","background-position","background-repeat","background-origin","mask-composite","mask-mode","mask-type","mask-size","mask-cl\
ip","mask-position","mask-repeat","mask-origin","fill","stroke","stroke-width","object-fit","object-position","padding","padding-inline","padding-block","paddin\
g-inline-start","padding-inline-end","padding-block-start","padding-block-end","padding-top","padding-right","padding-bottom","padding-left","text-align","text-\
indent","vertical-align","font-family","font-feature-settings","font-size","line-height","font-weight","letter-spacing","text-wrap","overflow-wrap","word-break",
"text-overflow","hyphens","white-space","tab-size","color","text-transform","font-style","font-stretch","font-variant-numeric","text-decoration-line","text-deco\
ration-color","text-decoration-style","text-decoration-thickness","text-underline-offset","-webkit-font-smoothing","placeholder-color","caret-color","accent-col\
or","color-scheme","opacity","background-blend-mode","mix-blend-mode","box-shadow","--tw-shadow","--tw-shadow-color","--tw-ring-shadow","--tw-ring-color","--tw-\
inset-shadow","--tw-inset-shadow-color","--tw-inset-ring-shadow","--tw-inset-ring-color","--tw-ring-offset-width","--tw-ring-offset-color","outline","outline-wi\
dth","outline-offset","outline-color","--tw-blur","--tw-brightness","--tw-contrast","--tw-drop-shadow","--tw-grayscale","--tw-hue-rotate","--tw-invert","--tw-sa\
turate","--tw-sepia","filter","--tw-backdrop-blur","--tw-backdrop-brightness","--tw-backdrop-contrast","--tw-backdrop-grayscale","--tw-backdrop-hue-rotate","--t\
w-backdrop-invert","--tw-backdrop-opacity","--tw-backdrop-saturate","--tw-backdrop-sepia","backdrop-filter","transition-property","transition-behavior","transit\
ion-delay","transition-duration","transition-timing-function","will-change","contain","content","forced-color-adjust"];function bt(e,r,{onInvalidCandidate:n,respectImportant:t}={}){
let a=new Map,s=[],i=new Map;for(let c of e){if(r.invalidCandidates.has(c)){n?.(c);continue}let m=r.parseCandidate(c);if(m.length===0){n?.(c);continue}i.set(c,m)}
let d=0;(t??!0)&&(d|=1);let u=r.getVariantOrder();for(let[c,m]of i){let f=!1;for(let p of m){let g=r.compileAstNodes(p,d);if(g.length!==0){f=!0;for(let{node:v,propertySort:k}of g){
let x=0n;for(let j of p.variants)x|=1n<<BigInt(u.get(j));a.set(v,{properties:k,variants:x,candidate:c}),s.push(v)}}}f||n?.(c)}return s.sort((c,m)=>{let f=a.get(
c),p=a.get(m);if(f.variants-p.variants!==0n)return Number(f.variants-p.variants);let g=0;for(;g<f.properties.order.length&&g<p.properties.order.length&&f.properties.
order[g]===p.properties.order[g];)g+=1;return(f.properties.order[g]??1/0)-(p.properties.order[g]??1/0)||p.properties.count-f.properties.count||vn(f.candidate,p.
candidate)}),{astNodes:s,nodeSorting:a}}function Ko(e,r,n){let t=Oo(e,r);if(t.length===0)return[];let a=r.important&&!!(n&1),s=[],i=`.${Ne(e.raw)}`;for(let d of t){
let u=Eo(d);(e.important||a)&&Vn(d);let c={kind:"rule",selector:i,nodes:d};for(let m of e.variants)if(yt(c,m,r.variants)===null)return[];s.push({node:c,propertySort:u})}
return s}function yt(e,r,n,t=0){if(r.kind==="arbitrary"){if(r.relative&&t===0)return null;e.nodes=[X(r.selector,e.nodes)];return}let{applyFn:a}=n.get(r.root);if(r.
kind==="compound"){let s=H("@slot");if(yt(s,r.variant,n,t+1)===null||r.root==="not"&&s.nodes.length>1)return null;for(let i of s.nodes)if(i.kind!=="rule"&&i.kind!==
"at-rule"||a(i,r)===null)return null;D(s.nodes,i=>{if((i.kind==="rule"||i.kind==="at-rule")&&i.nodes.length<=0)return i.nodes=e.nodes,N.Skip}),e.nodes=s.nodes;return}
if(a(e,r)===null)return null}function Gr(e){let r=e.options?.types??[];return r.length>1&&r.includes("any")}function Oo(e,r){if(e.kind==="arbitrary"){let i=e.value;
return e.modifier&&(i=J(i,e.modifier,r.theme)),i===null?[]:[[o(e.property,i)]]}let n=r.utilities.get(e.root)??[],t=[],a=n.filter(i=>!Gr(i));for(let i of a){if(i.
kind!==e.kind)continue;let d=i.compileFn(e);if(d!==void 0){if(d===null){if(i.options?.types?.length)return t;continue}t.push(d)}}if(t.length>0)return t;let s=n.
filter(i=>Gr(i));for(let i of s){if(i.kind!==e.kind)continue;let d=i.compileFn(e);if(d!==void 0){if(d===null){if(i.options?.types?.length)return t;continue}t.push(
d)}}return t}function Vn(e){for(let r of e)r.kind!=="at-root"&&(r.kind==="declaration"?r.important=!0:(r.kind==="rule"||r.kind==="at-rule")&&Vn(r.nodes))}function Eo(e){
let r=new Set,n=0,t=e.slice(),a=!1;for(;t.length>0;){let s=t.shift();if(s.kind==="declaration"){if(s.value===void 0||(n++,a))continue;if(s.property==="--tw-sort"){
let d=Yr.indexOf(s.value??"");if(d!==-1){r.add(d),a=!0;continue}}let i=Yr.indexOf(s.property);i!==-1&&r.add(i)}else if(s.kind==="rule"||s.kind==="at-rule")for(let i of s.
nodes)t.push(i)}return{order:Array.from(r).sort((s,i)=>s-i),count:n}}function Pe(e,r){let n=0,t=X("&",e),a=new Set,s=new _(()=>new Set),i=new _(()=>new Set);D([
t],(f,p)=>{if(f.kind==="at-rule"){if(f.name==="@keyframes")return D(f.nodes,g=>{if(g.kind==="at-rule"&&g.name==="@apply")throw new Error("You cannot use `@apply\
` inside `@keyframes`.")}),N.Skip;if(f.name==="@utility"){let g=f.params.replace(/-\*$/,"");i.get(g).add(f),D(f.nodes,v=>{if(!(v.kind!=="at-rule"||v.name!=="@ap\
ply")){a.add(f);for(let k of Jr(v,r))s.get(f).add(k)}});return}if(f.name==="@apply"){if(p.parent===null)return;n|=1,a.add(p.parent);for(let g of Jr(f,r))for(let v of p.
path())a.has(v)&&s.get(v).add(g)}}});let d=new Set,u=[],c=new Set;function m(f,p=[]){if(!d.has(f)){if(c.has(f)){let g=p[(p.indexOf(f)+1)%p.length];throw f.kind===
"at-rule"&&f.name==="@utility"&&g.kind==="at-rule"&&g.name==="@utility"&&D(f.nodes,v=>{if(v.kind!=="at-rule"||v.name!=="@apply")return;let k=v.params.split(/\s+/g);
for(let x of k)for(let j of r.parseCandidate(x))switch(j.kind){case"arbitrary":break;case"static":case"functional":if(g.params.replace(/-\*$/,"")===j.root)throw new Error(
`You cannot \`@apply\` the \`${x}\` utility here because it creates a circular dependency.`);break;default:}}),new Error(`Circular dependency detected:

${pe([f])}
Relies on:

${pe([g])}`)}c.add(f);for(let g of s.get(f))for(let v of i.get(g))p.push(f),m(v,p),p.pop();d.add(f),c.delete(f),u.push(f)}}for(let f of a)m(f);for(let f of u)"n\
odes"in f&&D(f.nodes,p=>{if(p.kind!=="at-rule"||p.name!=="@apply")return;let g=p.params.split(/(\s+)/g),v={},k=0;for(let[x,j]of g.entries())x%2===0&&(v[j]=k),k+=
j.length;{let x=Object.keys(v),j=bt(x,r,{respectImportant:!1,onInvalidCandidate:S=>{if(r.theme.prefix&&!S.startsWith(r.theme.prefix))throw new Error(`Cannot app\
ly unprefixed utility class \`${S}\`. Did you mean \`${r.theme.prefix}:${S}\`?`);if(r.invalidCandidates.has(S))throw new Error(`Cannot apply utility class \`${S}\
\` because it has been explicitly disabled: https://tailwindcss.com/docs/detecting-classes-in-source-files#explicitly-excluding-classes`);let V=M(S,":");if(V.length>
1){let U=V.pop();if(r.candidatesToCss([U])[0]){let E=r.candidatesToCss(V.map(B=>`${B}:[--tw-variant-check:1]`)),R=V.filter((B,L)=>E[L]===null);if(R.length>0){if(R.
length===1)throw new Error(`Cannot apply utility class \`${S}\` because the ${R.map(B=>`\`${B}\``)} variant does not exist.`);{let B=new Intl.ListFormat("en",{style:"\
long",type:"conjunction"});throw new Error(`Cannot apply utility class \`${S}\` because the ${B.format(R.map(L=>`\`${L}\``))} variants do not exist.`)}}}}throw r.
theme.size===0?new Error(`Cannot apply unknown utility class \`${S}\`. Are you using CSS modules or similar and missing \`@reference\`? https://tailwindcss.com/doc\
s/functions-and-directives#reference-directive`):new Error(`Cannot apply unknown utility class \`${S}\``)}}),$=p.src,y=j.astNodes.map(S=>{let V=j.nodeSorting.get(
S)?.candidate,U=V?v[V]:void 0;if(S=ae(S),!$||!V||U===void 0)return D([S],R=>{R.src=$}),S;let E=[$[0],$[1],$[2]];return E[1]+=7+U,E[2]=E[1]+V.length,D([S],R=>{R.
src=E}),S}),W=[];for(let S of y)if(S.kind==="rule")for(let V of S.nodes)W.push(V);else W.push(S);return N.Replace(W)}});return n}function*Jr(e,r){for(let n of e.
params.split(/\s+/g))for(let t of r.parseCandidate(n))switch(t.kind){case"arbitrary":break;case"static":case"functional":yield t.root;break;default:}}async function Kn(e,r,n,t=0,a=!1){
let s=0,i=[];return D(e,d=>{if(d.kind==="at-rule"&&(d.name==="@import"||d.name==="@reference")){let u=No(q(d.params));if(u===null)return;d.name==="@reference"&&
(u.media="reference"),s|=2;let{uri:c,layer:m,media:f,supports:p}=u;if(c.startsWith("data:")||c.startsWith("http://")||c.startsWith("https://"))return;let g=Ce({},
[]);return i.push((async()=>{if(t>100)throw new Error(`Exceeded maximum recursion depth while resolving \`${c}\` in \`${r}\`)`);let v=await n(c,r),k=gt(v.content,
{from:a?v.path:void 0});await Kn(k,v.base,n,t+1,a),g.nodes=Wo(d,[Ce({base:v.base},k)],m,f,p)})()),N.ReplaceSkip(g)}}),i.length>0&&await Promise.all(i),s}function No(e){
let r,n=null,t=null,a=null;for(let s=0;s<e.length;s++){let i=e[s];if(i.kind!=="separator"){if(i.kind==="word"&&!r){if(!i.value||i.value[0]!=='"'&&i.value[0]!=="\
'")return null;r=i.value.slice(1,-1);continue}if(i.kind==="function"&&i.value.toLowerCase()==="url"||!r)return null;if((i.kind==="word"||i.kind==="function")&&i.
value.toLowerCase()==="layer"){if(n)return null;if(a)throw new Error("`layer(\u2026)` in an `@import` should come before any other functions or conditions");"no\
des"in i?n=Z(i.nodes):n="";continue}if(i.kind==="function"&&i.value.toLowerCase()==="supports"){if(a)return null;a=Z(i.nodes);continue}t=Z(e.slice(s));break}}return r?
{uri:r,layer:n,media:t,supports:a}:null}function Wo(e,r,n,t,a){let s=r;if(n!==null){let i=H("@layer",n,s);i.src=e.src,s=[i]}if(t!==null){let i=H("@media",t,s);i.
src=e.src,s=[i]}if(a!==null){let i=H("@supports",a[0]==="("?a:`(${a})`,s);i.src=e.src,s=[i]}return s}function Be(e){if(Object.prototype.toString.call(e)!=="[obj\
ect Object]")return!1;let r=Object.getPrototypeOf(e);return r===null||Object.getPrototypeOf(r)===null}function Gt(e,r,n,t=[]){for(let a of r)if(a!=null)for(let s of Reflect.
ownKeys(a)){t.push(s);let i=n(e[s],a[s],t);i!==void 0?e[s]=i:!Be(e[s])||!Be(a[s])?e[s]=a[s]:e[s]=Gt({},[e[s],a[s]],n,t),t.pop()}return e}function On(e,r,n){return function(t,a){
let s=t.lastIndexOf("/"),i=null;s!==-1&&(i=t.slice(s+1).trim(),t=t.slice(0,s).trim());let d=(()=>{let u=mt(t),[c,m]=Fo(e.theme,u),f=n(Xr(r()??{},u)??null);if(typeof f==
"string"&&(f=f.replace("<alpha-value>","1")),typeof c!="object")return typeof m!="object"&&m&4?f??c:c;if(f!==null&&typeof f=="object"&&!Array.isArray(f)){let p=Gt(
{},[f],(g,v)=>v);if(c===null&&Object.hasOwn(f,"__CSS_VALUES__")){let g={};for(let v in f.__CSS_VALUES__)g[v]=f[v],delete p[v];c=g}for(let g in c)g!=="__CSS_VALU\
ES__"&&(f?.__CSS_VALUES__?.[g]&4&&Xr(p,g.split("-"))!==void 0||(p[Ve(g)]=c[g]));return p}if(Array.isArray(c)&&Array.isArray(m)&&Array.isArray(f)){let p=c[0],g=c[1];
m[0]&4&&(p=f[0]??p);for(let v of Object.keys(g))m[1][v]&4&&(g[v]=f[1][v]??g[v]);return[p,g]}return c??f})();return i&&typeof d=="string"&&(d=te(d,i)),d??a}}function Fo(e,r){
if(r.length===1&&r[0].startsWith("--"))return[e.get([r[0]]),e.getOptions(r[0])];let n=ft(r),t=new Map,a=new _(()=>new Map),s=e.namespace(`--${n}`);if(s.size===0)
return[null,0];let i=new Map;for(let[m,f]of s){if(!m||!m.includes("--")){t.set(m,f),i.set(m,e.getOptions(m?`--${n}-${m}`:`--${n}`));continue}let p=m.indexOf("--"),
g=m.slice(0,p),v=m.slice(p+2);v=v.replace(/-([a-z])/g,(k,x)=>x.toUpperCase()),a.get(g===""?null:g).set(v,[f,e.getOptions(`--${n}${m}`)])}let d=e.getOptions(`--${n}`);
for(let[m,f]of a){let p=t.get(m);if(typeof p!="string")continue;let g={},v={};for(let[k,[x,j]]of f)g[k]=x,v[k]=j;t.set(m,[p,g]),i.set(m,[d,v])}let u={},c={};for(let[
m,f]of t)Qr(u,[m??"DEFAULT"],f);for(let[m,f]of i)Qr(c,[m??"DEFAULT"],f);return r[r.length-1]==="DEFAULT"?[u?.DEFAULT??null,c.DEFAULT??0]:"DEFAULT"in u&&Object.keys(
u).length===1?[u.DEFAULT,c.DEFAULT??0]:(u.__CSS_VALUES__=c,[u,c])}function Xr(e,r){for(let n=0;n<r.length;++n){let t=r[n];if(e==null||typeof e!="object"||!Object.
hasOwn(e,t)){if(r[n+1]===void 0)return;r[n+1]=`${t}-${r[n+1]}`;continue}e=e[t]}return e}function Qr(e,r,n){for(let t of r.slice(0,-1))e[t]===void 0&&(e[t]={}),e=
e[t];e[r[r.length-1]]=n}var en=/^[a-z@][a-zA-Z0-9/%._-]*$/;function tn({designSystem:e,ast:r,resolvedConfig:n,featuresRef:t,referenceMode:a,src:s}){let i={addBase(d){
if(a)return;let u=we(d);t.current|=It(u,e);let c=H("@layer","base",u);D([c],m=>{m.src=s}),r.push(c)},addVariant(d,u){if(!Sn.test(d))throw new Error(`\`addVariant\
('${d}')\` defines an invalid variant name. Variants should only contain alphanumeric, dashes, or underscore characters and start with a lowercase letter or numb\
er.`);if(typeof u=="string"){if(u.includes(":merge("))return}else if(Array.isArray(u)){if(u.some(m=>m.includes(":merge(")))return}else if(typeof u=="object"){let m=function(f,p){
return Object.entries(f).some(([g,v])=>g.includes(p)||typeof v=="object"&&m(v,p))};var c=m;if(m(u,":merge("))return}typeof u=="string"||Array.isArray(u)?e.variants.
static(d,m=>{m.nodes=rn(u,m.nodes)},{compounds:Ie(typeof u=="string"?[u]:u)}):typeof u=="object"&&e.variants.fromAst(d,we(u),e)},matchVariant(d,u,c){function m(p,g,v){
let k=u(p,{modifier:g?.value??null});return rn(k,v)}try{let p=u("a",{modifier:null});if(typeof p=="string"&&p.includes(":merge(")||Array.isArray(p)&&p.some(g=>g.
includes(":merge(")))return}catch{}let f=Object.keys(c?.values??{});e.variants.group(()=>{e.variants.functional(d,(p,g)=>{if(!g.value){if(c?.values&&"DEFAULT"in
c.values){p.nodes=m(c.values.DEFAULT,g.modifier,p.nodes);return}return null}if(g.value.kind==="arbitrary")p.nodes=m(g.value.value,g.modifier,p.nodes);else if(g.
value.kind==="named"&&c?.values){if(!Object.hasOwn(c.values,g.value.value))return null;let v=c.values[g.value.value];if(typeof v!="string")return null;p.nodes=m(
v,g.modifier,p.nodes)}else return null})},(p,g)=>{if(p.kind!=="functional"||g.kind!=="functional")return 0;let v=p.value?p.value.value:"DEFAULT",k=g.value?g.value.
value:"DEFAULT",x=(c?.values&&Object.hasOwn(c.values,v)?c.values[v]:void 0)??v,j=(c?.values&&Object.hasOwn(c.values,k)?c.values[k]:void 0)??k;if(c&&typeof c.sort==
"function")return c.sort({value:x,modifier:p.modifier?.value??null},{value:j,modifier:g.modifier?.value??null});let $=f.indexOf(v),y=f.indexOf(k);return $=$===-1?
f.length:$,y=y===-1?f.length:y,$!==y?$-y:x<j?-1:1}),e.variants.suggest(d,()=>Object.keys(c?.values??{}).filter(p=>p!=="DEFAULT"))},addUtilities(d){d=Array.isArray(
d)?d:[d];let u=d.flatMap(m=>Object.entries(m));u=u.flatMap(([m,f])=>M(m,",").map(p=>[p.trim(),f]));let c=new _(()=>[]);for(let[m,f]of u){if(m.startsWith("@keyfr\
ames ")){if(!a){let v=X(m,we(f));D([v],k=>{k.src=s}),r.push(v)}continue}let p=Le(m),g=!1;if(D(p,v=>{if(v.kind==="selector"&&v.value[0]==="."&&en.test(v.value.slice(
1))){let k=v.value;v.value="&";let x=be(p),j=k.slice(1),$=x==="&"?we(f):[X(x,we(f))];c.get(j).push(...$),g=!0,v.value=k;return}if(v.kind==="function"&&v.value===
":not")return N.Skip}),!g)throw new Error(`\`addUtilities({ '${m}' : \u2026 })\` defines an invalid utility selector. Utilities must be a single class name and start \
with a lowercase letter, eg. \`.scrollbar-none\`.`)}for(let[m,f]of c)e.theme.prefix&&D(f,p=>{if(p.kind==="rule"){let g=Le(p.selector);D(g,v=>{v.kind==="selector"&&
v.value[0]==="."&&(v.value=`.${e.theme.prefix}\\:${v.value.slice(1)}`)}),p.selector=be(g)}}),e.utilities.static(m,p=>{let g=f.map(ae);return nn(g,m,p.raw),t.current|=
Pe(g,e),g})},matchUtilities(d,u){let c=u?.type?Array.isArray(u?.type)?u.type:[u.type]:["any"];for(let[f,p]of Object.entries(d)){let g=function({negative:v}){return k=>{
if(k.value?.kind==="arbitrary"&&c.length>0&&!c.includes("any")&&(k.value.dataType&&!c.includes(k.value.dataType)||!k.value.dataType&&!G(k.value.value,c)))return;
let x=c.includes("color"),j=null,$=!1;{let S=u?.values??{};x&&(S=Object.assign({inherit:"inherit",transparent:"transparent",current:"currentcolor"},S)),k.value?
k.value.kind==="arbitrary"?j=k.value.value:k.value.fraction&&Object.hasOwn(S,k.value.fraction)?(j=S[k.value.fraction],$=!0):Object.hasOwn(S,k.value.value)?j=S[k.
value.value]:S.__BARE_VALUE__&&(j=S.__BARE_VALUE__(k.value)??null,$=(k.value.fraction!==null&&j?.includes("/"))??!1):j=S.DEFAULT??null}if(j===null)return;let y;
{let S=u?.modifiers??null;k.modifier?S==="any"||k.modifier.kind==="arbitrary"?y=k.modifier.value:S&&Object.hasOwn(S,k.modifier.value)?y=S[k.modifier.value]:x&&!Number.
isNaN(Number(k.modifier.value))?y=`${k.modifier.value}%`:y=null:y=null}if(k.modifier&&y===null&&!$)return k.value?.kind==="arbitrary"?null:void 0;x&&y!==null&&(j=
te(j,y)),v&&(j=`calc(${j} * -1)`);let W=we(p(j,{modifier:y}));return nn(W,f,k.raw),t.current|=Pe(W,e),W}};var m=g;if(!en.test(f))throw new Error(`\`matchUtilitie\
s({ '${f}' : \u2026 })\` defines an invalid utility name. Utilities should be alphanumeric and start with a lowercase letter, eg. \`scrollbar\`.`);u?.supportsNegativeValues&&
e.utilities.functional(`-${f}`,g({negative:!0}),{types:c}),e.utilities.functional(f,g({negative:!1}),{types:c}),e.utilities.suggest(f,()=>{let v=u?.values??{},k=new Set(
Object.keys(v));k.delete("__BARE_VALUE__"),k.delete("__CSS_VALUES__"),k.has("DEFAULT")&&(k.delete("DEFAULT"),k.add(null));let x=u?.modifiers??{},j=x==="any"?[]:
Object.keys(x);return[{supportsNegative:u?.supportsNegativeValues??!1,values:Array.from(k),modifiers:j}]})}},addComponents(d,u){this.addUtilities(d,u)},matchComponents(d,u){
this.matchUtilities(d,u)},theme:On(e,()=>n.theme??{},d=>d),prefix(d){return d},config(d,u){let c=n;if(!d)return c;let m=mt(d);for(let f=0;f<m.length;++f){let p=m[f];
if(c[p]===void 0)return u;c=c[p]}return c??u}};return i.addComponents=i.addComponents.bind(i),i.matchComponents=i.matchComponents.bind(i),i}function we(e){let r=[];
e=Array.isArray(e)?e:[e];let n=e.flatMap(t=>Object.entries(t));for(let[t,a]of n)if(a!=null&&a!==!1)if(typeof a!="object"){if(!t.startsWith("--")){if(a==="@slot"){
r.push(X(t,[H("@slot")]));continue}t=t.replace(/([A-Z])/g,"-$1").toLowerCase()}r.push(o(t,String(a)))}else if(Array.isArray(a))for(let s of a)typeof s=="string"?
r.push(o(t,s)):r.push(X(t,we(s)));else r.push(X(t,we(a)));return r}function rn(e,r){return(typeof e=="string"?[e]:e).flatMap(n=>{if(n.trim().endsWith("}")){let t=n.
replace("}","{@slot}}"),a=gt(t);return jn(a,r),a}else return X(n,r)})}function nn(e,r,n){D(e,t=>{if(t.kind==="rule"){let a=Le(t.selector);D(a,s=>{s.kind==="sele\
ctor"&&s.value===`.${r}`&&(s.value=`.${Ne(n)}`)}),t.selector=be(a)}})}function Uo(e,r){for(let n of Do(r))e.theme.addKeyframes(n)}function Do(e){let r=[];if("ke\
yframes"in e.theme)for(let[n,t]of Object.entries(e.theme.keyframes))r.push(H("@keyframes",n,we(t)));return r}function Ro(e){return{theme:{...rr,colors:({theme:r})=>r(
"color",{}),extend:{fontSize:({theme:r})=>({...r("text",{})}),boxShadow:({theme:r})=>({...r("shadow",{})}),animation:({theme:r})=>({...r("animate",{})}),aspectRatio:({
theme:r})=>({...r("aspect",{})}),borderRadius:({theme:r})=>({...r("radius",{})}),screens:({theme:r})=>({...r("breakpoint",{})}),letterSpacing:({theme:r})=>({...r(
"tracking",{})}),lineHeight:({theme:r})=>({...r("leading",{})}),transitionDuration:{DEFAULT:e.get(["--default-transition-duration"])??null},transitionTimingFunction:{
DEFAULT:e.get(["--default-transition-timing-function"])??null},maxWidth:({theme:r})=>({...r("container",{})})}}}}var _o={blocklist:[],future:{},experimental:{},
prefix:"",important:!1,darkMode:null,theme:{},plugins:[],content:{files:[]}};function an(e,r){let n={design:e,configs:[],plugins:[],content:{files:[]},theme:{},
extend:{},result:structuredClone(_o)};for(let a of r)Dt(n,a);for(let a of n.configs)"darkMode"in a&&a.darkMode!==void 0&&(n.result.darkMode=a.darkMode??null),"p\
refix"in a&&a.prefix!==void 0&&(n.result.prefix=a.prefix??""),"blocklist"in a&&a.blocklist!==void 0&&(n.result.blocklist=a.blocklist??[]),"important"in a&&a.important!==
void 0&&(n.result.important=a.important??!1);let t=Bo(n);return{resolvedConfig:{...n.result,content:n.content,theme:n.theme,plugins:n.plugins},replacedThemeKeys:t}}
function Mo(e,r){if(Array.isArray(e)&&Be(e[0]))return e.concat(r);if(Array.isArray(r)&&Be(r[0])&&Be(e))return[e,...r];if(Array.isArray(r))return r}function Dt(e,{
config:r,base:n,path:t,reference:a,src:s}){let i=[];for(let c of r.plugins??[])"__isOptionsFunction"in c?i.push({...c(),reference:a,src:s}):"handler"in c?i.push(
{...c,reference:a,src:s}):i.push({handler:c,reference:a,src:s});if(Array.isArray(r.presets)&&r.presets.length===0)throw new Error("Error in the config file/plug\
in/preset. An empty preset (`preset: []`) is not currently supported.");for(let c of r.presets??[])Dt(e,{path:t,base:n,config:c,reference:a,src:s});for(let c of i)
e.plugins.push(c),c.config&&Dt(e,{path:t,base:n,config:c.config,reference:!!c.reference,src:c.src??s});let d=r.content??[],u=Array.isArray(d)?d:d.files;for(let c of u)
e.content.files.push(typeof c=="object"?c:{base:n,pattern:c});e.configs.push(r)}function Bo(e){let r=new Set,n=On(e.design,()=>e.theme,a),t=Object.assign(n,{theme:n,
colors:He});function a(s){return typeof s=="function"?s(t)??null:s??null}for(let s of e.configs){let i=s.theme??{},d=i.extend??{};for(let u in i)u!=="extend"&&r.
add(u);Object.assign(e.theme,i);for(let u in d)e.extend[u]??=[],e.extend[u].push(d[u])}delete e.theme.extend;for(let s in e.extend){let i=[e.theme[s],...e.extend[s]];
e.theme[s]=()=>{let d=i.map(a);return Gt({},d,Mo)}}for(let s in e.theme)e.theme[s]=a(e.theme[s]);if(e.theme.screens&&typeof e.theme.screens=="object")for(let s of Object.
keys(e.theme.screens)){let i=e.theme.screens[s];i&&typeof i=="object"&&("raw"in i||"max"in i||"min"in i&&(e.theme.screens[s]=i.min))}return r}function Lo(e,r){let n=e.
theme.container||{};if(typeof n!="object"||n===null)return;let t=Io(n,r);t.length!==0&&r.utilities.static("container",()=>t.map(ae))}function Io({center:e,padding:r,
screens:n},t){let a=[],s=null;if(e&&a.push(o("margin-inline","auto")),(typeof r=="string"||typeof r=="object"&&r!==null&&"DEFAULT"in r)&&a.push(o("padding-inlin\
e",typeof r=="string"?r:r.DEFAULT)),typeof n=="object"&&n!==null){s=new Map;let i=Array.from(t.theme.namespace("--breakpoint").entries());if(i.sort((d,u)=>ut(d[1],
u[1],"asc")),i.length>0){let[d]=i[0];a.push(H("@media",`(width >= --theme(--breakpoint-${d}))`,[o("max-width","none")]))}for(let[d,u]of Object.entries(n)){if(typeof u==
"object")if("min"in u)u=u.min;else continue;s.set(d,H("@media",`(width >= ${u})`,[o("max-width",u)]))}}if(typeof r=="object"&&r!==null){let i=Object.entries(r).
filter(([d])=>d!=="DEFAULT").map(([d,u])=>[d,t.theme.resolveValue(d,["--breakpoint"]),u]).filter(Boolean);i.sort((d,u)=>ut(d[1],u[1],"asc"));for(let[d,,u]of i)if(s&&
s.has(d))s.get(d).nodes.push(o("padding-inline",u));else{if(s)continue;a.push(H("@media",`(width >= theme(--breakpoint-${d}))`,[o("padding-inline",u)]))}}if(s)for(let[
,i]of s)a.push(i);return a}function Po({addVariant:e,config:r}){let n=r("darkMode",null),[t,a=".dark"]=Array.isArray(n)?n:[n];if(t==="variant"){let s;if(Array.isArray(
a)||typeof a=="function"?s=a:typeof a=="string"&&(s=[a]),Array.isArray(s))for(let i of s)i===".dark"?(t=!1,console.warn('When using `variant` for `darkMode`, yo\
u must provide a selector.\nExample: `darkMode: ["variant", ".your-selector &"]`')):i.includes("&")||(t=!1,console.warn('When using `variant` for `darkMode`, yo\
ur selector must contain `&`.\nExample `darkMode: ["variant", ".your-selector &"]`'));a=s}t===null||(t==="selector"?e("dark",`&:where(${a}, ${a} *)`):t==="media"?
e("dark","@media (prefers-color-scheme: dark)"):t==="variant"?e("dark",a):t==="class"&&e("dark",`&:is(${a} *)`))}function qo(e){for(let[n,t]of[["t","top"],["tr",
"top right"],["r","right"],["br","bottom right"],["b","bottom"],["bl","bottom left"],["l","left"],["tl","top left"]])e.utilities.suggest(`bg-gradient-to-${n}`,()=>[]),
e.utilities.static(`bg-gradient-to-${n}`,()=>[o("--tw-gradient-position",`to ${t} in oklab`),o("background-image","linear-gradient(var(--tw-gradient-stops))")]);
e.utilities.suggest("bg-left-top",()=>[]),e.utilities.static("bg-left-top",()=>[o("background-position","left top")]),e.utilities.suggest("bg-right-top",()=>[]),
e.utilities.static("bg-right-top",()=>[o("background-position","right top")]),e.utilities.suggest("bg-left-bottom",()=>[]),e.utilities.static("bg-left-bottom",()=>[
o("background-position","left bottom")]),e.utilities.suggest("bg-right-bottom",()=>[]),e.utilities.static("bg-right-bottom",()=>[o("background-position","right \
bottom")]),e.utilities.suggest("object-left-top",()=>[]),e.utilities.static("object-left-top",()=>[o("object-position","left top")]),e.utilities.suggest("object\
-right-top",()=>[]),e.utilities.static("object-right-top",()=>[o("object-position","right top")]),e.utilities.suggest("object-left-bottom",()=>[]),e.utilities.static(
"object-left-bottom",()=>[o("object-position","left bottom")]),e.utilities.suggest("object-right-bottom",()=>[]),e.utilities.static("object-right-bottom",()=>[o(
"object-position","right bottom")]),e.utilities.suggest("max-w-screen",()=>[]),e.utilities.functional("max-w-screen",n=>{if(!n.value||n.value.kind==="arbitrary")
return;let t=e.theme.resolve(n.value.value,["--breakpoint"]);if(t)return[o("max-width",t)]}),e.utilities.suggest("overflow-ellipsis",()=>[]),e.utilities.static(
"overflow-ellipsis",()=>[o("text-overflow","ellipsis")]),e.utilities.suggest("decoration-slice",()=>[]),e.utilities.static("decoration-slice",()=>[o("-webkit-bo\
x-decoration-break","slice"),o("box-decoration-break","slice")]),e.utilities.suggest("decoration-clone",()=>[]),e.utilities.static("decoration-clone",()=>[o("-w\
ebkit-box-decoration-break","clone"),o("box-decoration-break","clone")]),e.utilities.suggest("flex-shrink",()=>[]),e.utilities.functional("flex-shrink",n=>{if(!n.
modifier){if(!n.value)return[o("flex-shrink","1")];if(n.value.kind==="arbitrary")return[o("flex-shrink",n.value.value)];if(O(n.value.value))return[o("flex-shrin\
k",n.value.value)]}}),e.utilities.suggest("flex-grow",()=>[]),e.utilities.functional("flex-grow",n=>{if(!n.modifier){if(!n.value)return[o("flex-grow","1")];if(n.
value.kind==="arbitrary")return[o("flex-grow",n.value.value)];if(O(n.value.value))return[o("flex-grow",n.value.value)]}}),e.utilities.suggest("order-none",()=>[]),
e.utilities.static("order-none",()=>[o("order","0")]),e.utilities.suggest("break-words",()=>[]),e.utilities.static("break-words",()=>[o("overflow-wrap","break-w\
ord")]);for(let[n,t]of[["start","inset-inline-start"],["end","inset-inline-end"]]){let a=function({negative:s}){return i=>{if(i.value===null)return;if(i.value.kind===
"arbitrary"){if(i.modifier)return;let u=i.value.value;return[o(t,s?`calc(${u} * -1)`:u)]}let d=e.theme.resolve(i.value.fraction??i.value.value,["--inset","--spa\
cing"]);if(d===null&&i.value.fraction){let[u,c]=M(i.value.fraction,"/");if(!O(u)||!O(c))return;d=`calc(${i.value.fraction} * 100%)`}if(d===null&&s){let u=e.theme.
resolve(null,["--spacing"]);if(u&&Q(i.value.value)&&(d=`calc(${u} * -${i.value.value})`,d!==null))return[o(t,d)]}if(d===null){let u=e.theme.resolve(null,["--spa\
cing"]);u&&Q(i.value.value)&&(d=`calc(${u} * ${i.value.value})`)}if(d!==null)return[o(t,s?`calc(${d} * -1)`:d)]}};var r=a;e.utilities.static(`${n}-auto`,()=>[o(
t,"auto")]),e.utilities.static(`${n}-full`,()=>[o(t,"100%")]),e.utilities.static(`-${n}-full`,()=>[o(t,"-100%")]),e.utilities.static(`${n}-px`,()=>[o(t,"1px")]),
e.utilities.static(`-${n}-px`,()=>[o(t,"-1px")]),e.utilities.functional(`-${n}`,a({negative:!0})),e.utilities.functional(n,a({negative:!1}))}}function Ho(e,r){let n=e.
theme.screens||{},t=r.variants.get("min")?.order??0,a=[];for(let[i,d]of Object.entries(n)){let u=function(g){r.variants.static(i,v=>{v.nodes=[H("@media",p,v.nodes)]},
{order:g})};var s=u;let c=r.variants.get(i),m=r.theme.resolveValue(i,["--breakpoint"]);if(c&&m&&!r.theme.hasDefault(`--breakpoint-${i}`))continue;let f=!0;typeof d==
"string"&&(f=!1);let p=Zo(d);f?a.push(u):u(t)}if(a.length!==0){for(let[,i]of r.variants.variants)i.order>t&&(i.order+=a.length);r.variants.compareFns=new Map(Array.
from(r.variants.compareFns).map(([i,d])=>(i>t&&(i+=a.length),[i,d])));for(let[i,d]of a.entries())d(t+i+1)}}function Zo(e){return(Array.isArray(e)?e:[e]).map(r=>typeof r==
"string"?{min:r}:r&&typeof r=="object"?r:null).map(r=>{if(r===null)return null;if("raw"in r)return r.raw;let n="";return r.max!==void 0&&(n+=`${r.max} >= `),n+=
"width",r.min!==void 0&&(n+=` >= ${r.min}`),`(${n})`}).filter(Boolean).join(", ")}function Yo(e,r){let n=e.theme.aria||{},t=e.theme.supports||{},a=e.theme.data||
{};if(Object.keys(n).length>0){let s=r.variants.get("aria"),i=s?.applyFn,d=s?.compounds;r.variants.functional("aria",(u,c)=>{let m=c.value;return m&&m.kind==="n\
amed"&&m.value in n?i?.(u,{...c,value:{kind:"arbitrary",value:n[m.value]}}):i?.(u,c)},{compounds:d})}if(Object.keys(t).length>0){let s=r.variants.get("supports"),
i=s?.applyFn,d=s?.compounds;r.variants.functional("supports",(u,c)=>{let m=c.value;return m&&m.kind==="named"&&m.value in t?i?.(u,{...c,value:{kind:"arbitrary",
value:t[m.value]}}):i?.(u,c)},{compounds:d})}if(Object.keys(a).length>0){let s=r.variants.get("data"),i=s?.applyFn,d=s?.compounds;r.variants.functional("data",(u,c)=>{
let m=c.value;return m&&m.kind==="named"&&m.value in a?i?.(u,{...c,value:{kind:"arbitrary",value:a[m.value]}}):i?.(u,c)},{compounds:d})}}var Go=/^[a-z]+$/;async function Jo({
designSystem:e,base:r,ast:n,loadModule:t,sources:a}){let s=0,i=[],d=[];D(n,(f,p)=>{if(f.kind!=="at-rule")return;let g=_t(p);if(f.name==="@plugin"){if(g.parent!==
null)throw new Error("`@plugin` cannot be nested.");let v=f.params.slice(1,-1);if(v.length===0)throw new Error("`@plugin` must have a path.");let k={};for(let x of f.
nodes??[]){if(x.kind!=="declaration")throw new Error(`Unexpected \`@plugin\` option:

${pe([x])}

\`@plugin\` options must be a flat list of declarations.`);if(x.value===void 0)continue;let j=x.value,$=M(j,",").map(y=>{if(y=y.trim(),y==="null")return null;if(y===
"true")return!0;if(y==="false")return!1;if(Number.isNaN(Number(y))){if(y[0]==='"'&&y[y.length-1]==='"'||y[0]==="'"&&y[y.length-1]==="'")return y.slice(1,-1);if(y[0]===
"{"&&y[y.length-1]==="}")throw new Error(`Unexpected \`@plugin\` option: Value of declaration \`${pe([x]).trim()}\` is not supported.

Using an object as a plugin option is currently only supported in JavaScript configuration files.`)}else return Number(y);return y});k[x.property]=$.length===1?
$[0]:$}return i.push([{id:v,base:g.context.base,reference:!!g.context.reference,src:f.src},Object.keys(k).length>0?k:null]),s|=4,N.Replace([])}if(f.name==="@con\
fig"){if(f.nodes.length>0)throw new Error("`@config` cannot have a body.");if(g.parent!==null)throw new Error("`@config` cannot be nested.");return d.push({id:f.
params.slice(1,-1),base:g.context.base,reference:!!g.context.reference,src:f.src}),s|=4,N.Replace([])}}),qo(e);let u=e.resolveThemeValue;if(e.resolveThemeValue=
function(f,p){return f.startsWith("--")?u(f,p):(s|=on({designSystem:e,base:r,ast:n,sources:a,configs:[],pluginDetails:[]}),e.resolveThemeValue(f,p))},!i.length&&
!d.length)return 0;let[c,m]=await Promise.all([Promise.all(d.map(async({id:f,base:p,reference:g,src:v})=>{let k=await t(f,p,"config");return{path:f,base:k.base,
config:k.module,reference:g,src:v}})),Promise.all(i.map(async([{id:f,base:p,reference:g,src:v},k])=>{let x=await t(f,p,"plugin");return{path:f,base:x.base,plugin:x.
module,options:k,reference:g,src:v}}))]);return s|=on({designSystem:e,base:r,ast:n,sources:a,configs:c,pluginDetails:m}),s}function on({designSystem:e,base:r,ast:n,
sources:t,configs:a,pluginDetails:s}){let i=0,d=[...s.map(v=>{if(!v.options)return{config:{plugins:[v.plugin]},base:v.base,reference:v.reference,src:v.src};if("\
__isOptionsFunction"in v.plugin)return{config:{plugins:[v.plugin(v.options)]},base:v.base,reference:v.reference,src:v.src};throw new Error(`The plugin "${v.path}\
" does not accept options`)}),...a],{resolvedConfig:u}=an(e,[{config:Ro(e.theme),base:r,reference:!0,src:void 0},...d,{config:{plugins:[Po]},base:r,reference:!0,
src:void 0}]),{resolvedConfig:c,replacedThemeKeys:m}=an(e,d),f={designSystem:e,ast:n,resolvedConfig:u,featuresRef:{set current(v){i|=v}}},p=tn({...f,referenceMode:!1,
src:void 0}),g=e.resolveThemeValue;e.resolveThemeValue=function(v,k){if(v[0]==="-"&&v[1]==="-")return g(v,k);let x=p.theme(v,void 0);if(Array.isArray(x)&&x.length===
2)return x[0];if(Array.isArray(x))return x.join(", ");if(typeof x=="object"&&x!==null&&"DEFAULT"in x)return x.DEFAULT;if(typeof x=="string")return x};for(let{handler:v,
reference:k,src:x}of u.plugins){let j=tn({...f,referenceMode:k??!1,src:x});v(j)}if(fi(e,c,m),Uo(e,c),Yo(c,e),Ho(c,e),Lo(c,e),!e.theme.prefix&&u.prefix){if(u.prefix.
endsWith("-")&&(u.prefix=u.prefix.slice(0,-1),console.warn(`The prefix "${u.prefix}" is invalid. Prefixes must be lowercase ASCII letters (a-z) only and is writ\
ten as a variant before all utilities. We have fixed up the prefix for you. Remove the trailing \`-\` to silence this warning.`)),!Go.test(u.prefix))throw new Error(
`The prefix "${u.prefix}" is invalid. Prefixes must be lowercase ASCII letters (a-z) only.`);e.theme.prefix=u.prefix}if(!e.important&&u.important===!0&&(e.important=
!0),typeof u.important=="string"){let v=u.important;D(n,(k,x)=>{if(k.kind!=="at-rule"||k.name!=="@tailwind"||k.params!=="utilities")return;let j=_t(x);return j.
parent?.kind==="rule"&&j.parent.selector===v?N.Stop:N.ReplaceStop(Y(v,[k]))})}for(let v of u.blocklist)e.invalidCandidates.add(v);for(let v of u.content.files){
if("raw"in v)throw new Error(`Error in the config file/plugin/preset. The \`content\` key contains a \`raw\` entry:

${JSON.stringify(v,null,2)}

This feature is not currently supported.`);let k=!1;v.pattern[0]=="!"&&(k=!0,v.pattern=v.pattern.slice(1)),t.push({...v,negated:k})}return i}function Xo({ast:e}){
let r=new _(a=>ln(a.code)),n=new _(a=>({url:a.file,content:a.code,ignore:!1})),t={file:null,sources:[],mappings:[]};D(e,a=>{if(!a.src||!a.dst)return;let s=n.get(
a.src[0]);if(!s.content)return;let i=r.get(a.src[0]),d=r.get(a.dst[0]),u=s.content.slice(a.src[1],a.src[2]),c=0;for(let p of u.split(`
`)){if(p.trim()!==""){let g=i.find(a.src[1]+c),v=d.find(a.dst[1]);t.mappings.push({name:null,originalPosition:{source:s,...g},generatedPosition:v})}c+=p.length,
c+=1}let m=i.find(a.src[2]),f=d.find(a.dst[2]);t.mappings.push({name:null,originalPosition:{source:s,...m},generatedPosition:f})});for(let a of r.keys())t.sources.
push(n.get(a));return t.mappings.sort((a,s)=>a.generatedPosition.line-s.generatedPosition.line||a.generatedPosition.column-s.generatedPosition.column||(a.originalPosition?.
line??0)-(s.originalPosition?.line??0)||(a.originalPosition?.column??0)-(s.originalPosition?.column??0)),t}var En=/^(-?\d+)\.\.(-?\d+)(?:\.\.(-?\d+))?$/;function Rt(e){
let r=e.indexOf("{");if(r===-1)return[e];let n=[],t=e.slice(0,r),a=e.slice(r),s=0,i=a.lastIndexOf("}");for(let f=0;f<a.length;f++){let p=a[f];if(p==="{")s++;else if(p===
"}"&&(s--,s===0)){i=f;break}}if(i===-1)throw new Error(`The pattern \`${e}\` is not balanced.`);let d=a.slice(1,i),u=a.slice(i+1),c;Qo(d)?c=el(d):c=M(d,","),c=c.
flatMap(f=>Rt(f));let m=Rt(u);for(let f of m)for(let p of c)n.push(t+p+f);return n}function Qo(e){return En.test(e)}function el(e){let r=e.match(En);if(!r)return[
e];let[,n,t,a]=r,s=a?parseInt(a,10):void 0,i=[];if(/^-?\d+$/.test(n)&&/^-?\d+$/.test(t)){let d=parseInt(n,10),u=parseInt(t,10);if(s===void 0&&(s=d<=u?1:-1),s===
0)throw new Error("Step cannot be zero in sequence expansion.");let c=d<u;c&&s<0&&(s=-s),!c&&s>0&&(s=-s);for(let m=d;c?m<=u:m>=u;m+=s)i.push(m.toString())}return i}
function tl(e,r){let n=new Set,t=new Set,a=[];function s(i,d=[]){if(e.has(i)&&!n.has(i)){t.has(i)&&r.onCircularDependency?.(d,i),t.add(i);for(let u of e.get(i)??
[])d.push(i),s(u,d),d.pop();n.add(i),t.delete(i),a.push(i)}}for(let i of e.keys())s(i);return a}var rl=/^[a-z]+$/,Nn=(e=>(e[e.None=0]="None",e[e.AtProperty=1]="\
AtProperty",e[e.ColorMix=2]="ColorMix",e[e.All=3]="All",e))(Nn||{});function nl(){throw new Error("No `loadModule` function provided to `compile`")}function al(){
throw new Error("No `loadStylesheet` function provided to `compile`")}function il(e){let r=0,n=null;for(let t of M(e," "))t==="reference"?r|=2:t==="inline"?r|=1:
t==="default"?r|=4:t==="static"?r|=8:t.startsWith("prefix(")&&t.endsWith(")")&&(n=t.slice(7,-1));return[r,n]}var Wn=(e=>(e[e.None=0]="None",e[e.AtApply=1]="AtAp\
ply",e[e.AtImport=2]="AtImport",e[e.JsPluginCompat=4]="JsPluginCompat",e[e.ThemeFunction=8]="ThemeFunction",e[e.Utilities=16]="Utilities",e[e.Variants=32]="Vari\
ants",e[e.AtTheme=64]="AtTheme",e))(Wn||{});async function Fn(e,{base:r="",from:n,loadModule:t=nl,loadStylesheet:a=al}={}){let s=0;e=[Ce({base:r},e)],s|=await Kn(
e,r,a,0,n!==void 0);let i=null,d=new ir,u=new Map,c=new Map,m=[],f=null,p=null,g=[],v=[],k=[],x=[],j=null;D(e,(y,W)=>{if(y.kind!=="at-rule")return;let S=_t(W);if(y.
name==="@tailwind"&&(y.params==="utilities"||y.params.startsWith("utilities"))){if(p!==null)return N.Replace([]);if(S.context.reference)return N.Replace([]);let V=M(
y.params," ");for(let U of V)if(U.startsWith("source(")){let E=U.slice(7,-1);if(E==="none"){j=E;continue}if(E[0]==='"'&&E[E.length-1]!=='"'||E[0]==="'"&&E[E.length-
1]!=="'"||E[0]!=="'"&&E[0]!=='"')throw new Error("`source(\u2026)` paths must be quoted.");j={base:S.context.sourceBase??S.context.base,pattern:E.slice(1,-1)}}p=
y,s|=16}if(y.name==="@utility"){if(S.parent!==null)throw new Error("`@utility` cannot be nested.");if(y.nodes.length===0)throw new Error(`\`@utility ${y.params}\
\` is empty. Utilities should include at least one property.`);let V=Ia(y);if(V===null){if(!y.params.endsWith("-*")){if(y.params.endsWith("*"))throw new Error(`\
\`@utility ${y.params}\` defines an invalid utility name. A functional utility must end in \`-*\`.`);if(y.params.includes("*"))throw new Error(`\`@utility ${y.params}\
\` defines an invalid utility name. The dynamic portion marked by \`-*\` must appear once at the end.`)}throw new Error(`\`@utility ${y.params}\` defines an inva\
lid utility name. Utilities should be alphanumeric and start with a lowercase letter.`)}m.push(V)}if(y.name==="@source"){if(y.nodes.length>0)throw new Error("`@\
source` cannot have a body.");if(S.parent!==null)throw new Error("`@source` cannot be nested.");let V=!1,U=!1,E=y.params;if(E[0]==="n"&&E.startsWith("not ")&&(V=
!0,E=E.slice(4)),E[0]==="i"&&E.startsWith("inline(")&&(U=!0,E=E.slice(7,-1).trim()),E[0]==='"'&&E[E.length-1]!=='"'||E[0]==="'"&&E[E.length-1]!=="'"||E[0]!=="'"&&
E[0]!=='"')throw new Error("`@source` paths must be quoted.");let R=E.slice(1,-1);if(U){let B=V?x:k,L=M(R," ");for(let le of L)for(let se of Rt(le))B.push(se)}else
v.push({base:S.context.base,pattern:R,negated:V});return N.ReplaceSkip([])}if(y.name==="@variant"&&(S.parent===null?y.nodes.length===0?y.name="@custom-variant":
(D(y.nodes,V=>{if(V.kind==="at-rule"&&V.name==="@slot")return y.name="@custom-variant",N.Stop}),y.name==="@variant"&&g.push(y)):g.push(y)),y.name==="@custom-var\
iant"){if(S.parent!==null)throw new Error("`@custom-variant` cannot be nested.");let[V,U]=M(y.params," ");if(!Sn.test(V))throw new Error(`\`@custom-variant ${V}\
\` defines an invalid variant name. Variants should only contain alphanumeric, dashes, or underscore characters and start with a lowercase letter or number.`);if(y.
nodes.length>0&&U)throw new Error(`\`@custom-variant ${V}\` cannot have both a selector and a body.`);if(y.nodes.length===0){if(!U)throw new Error(`\`@custom-var\
iant ${V}\` has no selector or body.`);let E=M(U.slice(1,-1),",");if(E.length===0||E.some(L=>L.trim()===""))throw new Error(`\`@custom-variant ${V} (${E.join(",")}\
)\` selector is invalid.`);let R=[],B=[];for(let L of E)L=L.trim(),L[0]==="@"?R.push(L):B.push(L);u.set(V,L=>{L.variants.static(V,le=>{let se=[];B.length>0&&se.
push(Y(B.join(", "),le.nodes));for(let l of R)se.push(X(l,le.nodes));le.nodes=se},{compounds:Ie([...B,...R])})}),c.set(V,new Set)}else{let E=new Set;D(y.nodes,R=>{
R.kind==="at-rule"&&R.name==="@variant"&&E.add(R.params)}),u.set(V,R=>{R.variants.fromAst(V,y.nodes,R)}),c.set(V,E)}return N.ReplaceSkip([])}if(y.name==="@media"){
let V=M(y.params," "),U=[];for(let E of V)if(E.startsWith("source(")){let R=E.slice(7,-1);D(y.nodes,B=>{if(B.kind==="at-rule"&&B.name==="@tailwind"&&B.params===
"utilities")return B.params+=` source(${R})`,N.ReplaceStop([Ce({sourceBase:S.context.base},[B])])})}else if(E.startsWith("theme(")){let R=E.slice(6,-1),B=R.includes(
"reference");D(y.nodes,L=>{if(L.kind!=="context"){if(L.kind!=="at-rule"){if(B)throw new Error('Files imported with `@import "\u2026" theme(reference)` must only cont\
ain `@theme` blocks.\nUse `@reference "\u2026";` instead.');return N.Continue}if(L.name==="@theme")return L.params+=" "+R,N.Skip}})}else if(E.startsWith("prefix\
(")){let R=E.slice(7,-1);D(y.nodes,B=>{if(B.kind==="at-rule"&&B.name==="@theme")return B.params+=` prefix(${R})`,N.Skip})}else E==="important"?i=!0:E==="referen\
ce"?y.nodes=[Ce({reference:!0},y.nodes)]:U.push(E);if(U.length>0)y.params=U.join(" ");else if(V.length>0)return N.Replace(y.nodes);return N.Continue}if(y.name===
"@theme"){let[V,U]=il(y.params);if(s|=64,S.context.reference&&(V|=2),U){if(!rl.test(U))throw new Error(`The prefix "${U}" is invalid. Prefixes must be lowercase\
 ASCII letters (a-z) only.`);d.prefix=U}return D(y.nodes,E=>{if(E.kind==="at-rule"&&E.name==="@keyframes")return d.addKeyframes(E),N.Skip;if(E.kind==="comment")
return;if(E.kind==="declaration"&&E.property.startsWith("--")){d.add(Ve(E.property),E.value??"",V,E.src);return}let R=pe([H(y.name,y.params,[E])]).split(`
`).map((B,L,le)=>`${L===0||L>=le.length-2?" ":">"} ${B}`).join(`
`);throw new Error(`\`@theme\` blocks must only contain custom properties or \`@keyframes\`.

${R}`)}),f?N.ReplaceSkip([]):(f=Y(":root, :host",[]),f.src=y.src,N.ReplaceSkip(f))}});let $=Vo(d,p?.src);if(i&&($.important=i),x.length>0)for(let y of x)$.invalidCandidates.
add(y);s|=await Jo({designSystem:$,base:r,ast:e,loadModule:t,sources:v});for(let y of u.keys())$.variants.static(y,()=>{});for(let y of tl(c,{onCircularDependency(W,S){
let V=pe(W.map((U,E)=>H("@custom-variant",U,[H("@variant",W[E+1]??S,[])]))).replaceAll(";"," { \u2026 }").replace(`@custom-variant ${S} {`,`@custom-variant ${S}\
 { /* \u2190 */`);throw new Error(`Circular dependency detected in custom variants:

${V}`)}}))u.get(y)?.($);for(let y of m)y($);if(f){let y=[];for(let[S,V]of $.theme.entries()){if(V.options&2)continue;let U=o(Ne(S),V.value);U.src=V.src,y.push(U)}
let W=$.theme.getKeyframes();for(let S of W)e.push(Ce({theme:!0},[P([S])]));f.nodes=[Ce({theme:!0},y)]}if(s|=Yt(e,$),s|=It(e,$),s|=Pe(e,$),p){let y=p;y.kind="co\
ntext",y.context={}}return D(e,y=>{if(y.kind==="at-rule")return y.name==="@utility"?N.Replace([]):N.Skip}),{designSystem:$,ast:e,sources:v,root:j,utilitiesNode:p,
features:s,inlineCandidates:k}}async function Un(e,r={}){let{designSystem:n,ast:t,sources:a,root:s,utilitiesNode:i,features:d,inlineCandidates:u}=await Fn(e,r);
t.unshift(cn(`! tailwindcss v${ga} | MIT License | https://tailwindcss.com `));function c(v){n.invalidCandidates.add(v)}let m=new Set,f=null,p=0,g=!1;for(let v of u)
n.invalidCandidates.has(v)||(m.add(v),g=!0);return{sources:a,root:s,features:d,build(v){if(d===0)return e;if(!i)return f??=Re(t,n,r.polyfills),f;let k=g,x=!1;g=
!1;let j=m.size;for(let y of v)if(!n.invalidCandidates.has(y))if(y[0]==="-"&&y[1]==="-"){let W=n.theme.markUsedVariable(y);k||=W,x||=W}else m.add(y),k||=m.size!==
j;if(!k)return f??=Re(t,n,r.polyfills),f;let $=bt(m,n,{onInvalidCandidate:c}).astNodes;return r.from&&D($,y=>{y.src??=i.src}),!x&&p===$.length?(f??=Re(t,n,r.polyfills),
f):(p=$.length,i.nodes=$,f=Re(t,n,r.polyfills),f)}}}async function ol(e,r={}){let n=gt(e,{from:r.from}),t=await Un(n,r),a=n,s=e;return{...t,build(i){let d=t.build(
i);return d===a||(s=pe(d,!!r.from),a=d),s},buildSourceMap(){return Xo({ast:a})}}}async function ll(e,r={}){return(await Fn(gt(e,{from:r.from}),r)).designSystem}
function sl(){throw new Error("It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin. The PostCSS plugin has moved to a separate package\
, so to continue using Tailwind CSS with PostCSS you'll need to install `@tailwindcss/postcss` and update your PostCSS configuration.")}0&&(module.exports={Features,Polyfills,__unstable__loadDesignSystem,compile,compileAst});
