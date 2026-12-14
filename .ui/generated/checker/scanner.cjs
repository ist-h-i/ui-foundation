"use strict";var Bo=Object.create;var en=Object.defineProperty;var Wo=Object.getOwnPropertyDescriptor;var Uo=Object.getOwnPropertyNames;var Ko=Object.getPrototypeOf,zo=Object.prototype.hasOwnProperty;var tn=(m,i)=>()=>{try{return i||m((i={exports:{}}).exports,i),i.exports}catch(r){throw i=0,r}},qo=(m,i)=>{for(var r in i)en(m,r,{get:i[r],enumerable:!0})},_i=(m,i,r,a)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let u of Uo(i))!zo.call(m,u)&&u!==r&&en(m,u,{get:()=>i[u],enumerable:!(a=Wo(i,u))||a.enumerable});return m};var ve=(m,i,r)=>(r=m!=null?Bo(Ko(m)):{},_i(i||!m||!m.__esModule?en(r,"default",{value:m,enumerable:!0}):r,m)),$o=m=>_i(en({},"__esModule",{value:!0}),m);var nn=tn((ls,Yi)=>{Yi.exports=require("./runtime.cjs").compiler("typescript")});var on=tn((cs,Qi)=>{Qi.exports=require("./vendor/postcss.cjs").postcss});var On=tn((ds,Zi)=>{Zi.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var Xi=tn((ps,Ji)=>{Ji.exports=require("./runtime.cjs").compiler("@angular/compiler")});var ss={};qo(ss,{angularDeclarations:()=>is,checkSources:()=>os});module.exports=$o(ss);var Je=ve(require("node:fs/promises"),1),he=ve(require("node:fs"),1),I=ve(require("node:path"),1),
t=ve(nn(),1),Xe=ve(on(),1),Un=ve(On(),1),Q=ve(Xi(),1),le=require("./styles.cjs");var eo=require("./vendor/tailwindcss.cjs"),to=ve(on(),1),no=ve(require("./vendor/postcss-selector-parser.cjs"),1),sn=ve(require("./vendor/postcss-value-parser.cjs"),1),
io=require("./styles.cjs"),Ho;function oo(){return Ho??=(async()=>{let m=await(0,eo.__unstable__loadDesignSystem)(""),i=[...m.utilities.keys("static"),...m.utilities.
keys("functional"),...(0,io.fallbackUtilityRoots)()],r=new Map;return Object.assign(a=>{if(r.has(a))return r.get(a);let u=m.candidatesToCss([a])[0];if(!u){r.set(
a,void 0);return}let l=to.default.parse(u),g=[];l.walkDecls(M=>{let N=M.parent;for(;N;){if(N.type==="rule"){let G=!1;if((0,no.default)(te=>te.walkClasses(J=>{J.
value===a&&(G=!0)})).processSync(N.selector),G){g.push(M);break}}N=N.parent}});let c=m.parseCandidate(a)[0],y=c?.kind==="arbitrary"?c.value:c?.kind==="functiona\
l"&&c.value?.kind==="arbitrary"?c.value.value:void 0,k=new Set,b=c?.kind==="functional"||c?.kind==="arbitrary"?c.modifier:void 0,F=[y,b?.kind==="arbitrary"?b.value:
void 0].filter(M=>M!==void 0).join(" ");(0,sn.default)(F).walk(M=>{if(M.type==="function"&&M.value==="var"){let N=M.nodes.find(G=>G.type==="word")?.value;N&&k.add(
N)}});let C=new Map(g.filter(M=>M.prop.startsWith("--tw-")).map(M=>[M.prop,M.value])),B=(M,N=new Set)=>{let G=(0,sn.default)(M);return G.walk(te=>{if(te.type!==
"function"||te.value!=="var")return;let J=te.nodes.find(ye=>ye.type==="word")?.value;if(!J?.startsWith("--tw-")||k.has(J))return;let ne=te.nodes.findIndex(ye=>ye.
type==="div"&&ye.value===","),re=ne<0?"":sn.default.stringify(te.nodes.slice(ne+1)),Ee=N.has(J)?"":B(C.get(J)??re,new Set([...N,J]));return Object.assign(te,{type:"\
word",value:Ee}),!1}),G.toString()},ee=[];for(let M of g){if(M.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(M.value)&&g.some(G=>/^--tw-mask-.*-(size|position|color)$/.
test(G.prop)))continue;if(!M.prop.startsWith("--tw-")){ee.push([M.prop,B(M.value)]);continue}let N;if(/^--tw-gradient-(from|via|to)$/.test(M.prop))N="color";else if(M.
prop.endsWith("-color"))N="color";else if(/^--tw-mask-.*-position$/.test(M.prop))N="mask-position";else if(/^--tw-mask-.*-size$/.test(M.prop))N="mask-size";else if(/^--tw-gradient-.*-position$/.
test(M.prop))N="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(M.prop)&&y!==void 0){ee.push(["outline-width",y]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(M.prop)?N=M.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(M.prop)?N="transform":M.prop==="--tw-font-weight"?N="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(M.prop)?N="box-shadow":M.prop==="--tw-text-shadow"?N="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(M.prop)&&(N="filter");N&&ee.push([N,B(M.value)])}return r.set(a,ee),ee},{disjointClassPrefix:a=>{if(!/^[a-z]+-$/.test(a))return!1;let u=a.slice(0,-1);return!i.
some(l=>l===u||l.startsWith(`${u}-`))},variantThresholds:a=>{let u=m.parseVariant(a);for(;u?.kind==="compound";)u=u.variant;return u?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(u.root)&&u.value?.kind==="arbitrary"?[u.value.value]:[]}})})()}var Z=ve(nn(),1),xe=m=>{for(;Z.default.isParenthesizedExpression(m)||Z.default.isAsExpression(m)||Z.default.isTypeAssertionExpression(m)||Z.default.isNonNullExpression(
m)||Z.default.isSatisfiesExpression(m);)m=m.expression;return m};function jn(m){let i=xe(m);return Z.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&Z.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===Z.default.SyntaxKind.ThisKeyword&&!i.expression.
questionDotToken?i:void 0}function Go(m,i){let r=jn(m),a=jn(i);return!!r&&!!a&&r.expression.name.text===a.expression.name.text}function _o(m){return Z.default.isBlock(
m)?m.statements.length===1&&Z.default.isReturnStatement(m.statements[0])&&m.statements[0].expression?xe(m.statements[0].expression):void 0:xe(m)}function Mt(m,i){
let r=xe(m);return Z.default.isIdentifier(r)&&r.text===i}function pt(m,i){let r=xe(m);return Z.default.isBinaryExpression(r)&&r.operatorToken.kind===i?r:void 0}
function Bn(m,i){let r=xe(m);return Z.default.isStringLiteralLike(r)&&r.text===i}function so(m){return xe(m).kind===Z.default.SyntaxKind.NullKeyword}function Yo(m,i){
if(!Z.default.isIfStatement(m)||m.elseStatement)return!1;let r=pt(m.expression,Z.default.SyntaxKind.BarBarToken);if(!r)return!1;let a=pt(r.left,Z.default.SyntaxKind.
EqualsEqualsToken),u=pt(r.right,Z.default.SyntaxKind.EqualsEqualsEqualsToken),l=Z.default.isBlock(m.thenStatement)&&m.thenStatement.statements.length===1?m.thenStatement.
statements[0]:m.thenStatement;return!!a&&Mt(a.left,i)&&so(a.right)&&!!u&&Mt(u.left,i)&&Bn(u.right,"")&&Z.default.isReturnStatement(l)&&!!l.expression&&Bn(l.expression,
"")}function Qo(m){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(m.text);if(!i)return!1;let r=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
a=i[1];for(let u=0;u<a.length;u++){let l=a[u];if(!r.has(l))return!1;if(a[u+1]==="-"&&u+2<a.length){let g=a[u+2],c=l.charCodeAt(0),y=g.charCodeAt(0);if(c>y)return!1;
for(let k=c;k<=y;k++)if(!r.has(String.fromCharCode(k)))return!1;u+=2}}return!0}function Zo(m,i){if(!Z.default.isIfStatement(m)||m.elseStatement)return!1;let r=pt(
m.expression,Z.default.SyntaxKind.BarBarToken);if(!r)return!1;let a=pt(r.left,Z.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!a||!Z.default.isTypeOfExpression(
xe(a.left))||!Mt(xe(a.left).expression,i)||!Bn(a.right,"string"))return!1;let u=xe(r.right);if(!Z.default.isPrefixUnaryExpression(u)||u.operator!==Z.default.SyntaxKind.
ExclamationToken)return!1;let l=xe(u.operand);if(!Z.default.isCallExpression(l)||l.arguments.length!==1||!Mt(l.arguments[0],i)||l.questionDotToken||!Z.default.isPropertyAccessExpression(
l.expression)||l.expression.name.text!=="test")return!1;let g=xe(l.expression.expression);if(!Z.default.isRegularExpressionLiteral(g)||!Qo(g))return!1;let c=Z.default.
isBlock(m.thenStatement)&&m.thenStatement.statements.length===1?m.thenStatement.statements[0]:m.thenStatement;return Z.default.isThrowStatement(c)}function Jo(m,i){
if(!Z.default.isBlock(m))return!1;let r=m.statements;if(r.length!==3&&r.length!==4)return!1;let a=r[0];if(!Z.default.isVariableStatement(a)||!(a.declarationList.
flags&Z.default.NodeFlags.Const)||a.declarationList.declarations.length!==1)return!1;let u=a.declarationList.declarations[0];if(!Z.default.isIdentifier(u.name)||
!u.initializer||!i.isTrustedInputRead(xe(u.initializer)))return!1;let l=u.name.text,g=1;if(r.length===4&&!Yo(r[g++],l)||!Zo(r[g++],l))return!1;let c=r[g];return Z.default.
isReturnStatement(c)&&!!c.expression&&Mt(c.expression,l)}function ao(m,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)return!1;let r=_o(
m);if(!r||!Z.default.isConditionalExpression(r)||!so(r.whenFalse))return!1;let a=jn(r.condition),u=pt(r.whenTrue,Z.default.SyntaxKind.PlusToken);if(!a||!u||!Go(
a,u.right)||!Z.default.isStringLiteralLike(xe(u.left)))return!1;let l=xe(u.left).text;if(!i.utilities.disjointClassPrefix(l))return!1;let g=i.resolveComputed(a);
return!!g&&Jo(g,i)}var ft=ve(require("node:path"),1),ro=ve(on(),1),uo=ve(On(),1);function lo(m,i,r,a,u,l){let g=new Set(m.entries);if(![...g].some(N=>i.has(N)))return;let c=new Set,y=new Map,k=new Set,b=new Set,F=new Set(u),C=l&&a!=="unknown"&&
m.entries.every(N=>i.has(N));function B(N,G,te){try{let J=te?uo.default.parse(N):ro.default.parse(N);/\$|#\{|\\/.test(N)&&(C=!1),J.walkAtRules(ne=>{if(ne.name.toLowerCase()===
"property"&&F.add(ne.params.trim()),g.has(G)&&te&&ne.parent===J&&ne.name==="use"){let re=/^(['"])(\.\/[\w/-]+)\1$/.exec(ne.params);if(re){let Ee=ft.default.posix.
join(ft.default.posix.dirname(G),re[2]),ye=ft.default.posix.join(ft.default.posix.dirname(Ee),"_"+ft.default.posix.basename(Ee)+".scss");i.has(ye)&&!i.has(Ee+".\
scss")&&c.add(ye)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(ne.name)&&(C=!1)}),J.walkDecls(ne=>{let re=ne.prop;if(!re.startsWith(
"--"))return;let Ee=ne.parent;if(!g.has(G)||Ee?.type!=="rule"||Ee.parent!==J||Ee.selector!==":root"){b.add(re);return}y.has(re)&&k.add(re);let ye=ne.source.start;
y.set(re,{value:ne.value.trim(),root:{name:re,file:G,line:ye.line,column:ye.column}})})}catch{C=!1}}for(let[N,G]of i)B(G,N,N.endsWith(".scss"));for(let N of r)B(
N,"",!0);let ee=N=>{let G=y.get(N),te=G?.value;return!G||!te||k.has(N)||F.has(N)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(te)||/\$|#\{|\\/.test(
te)?{complete:!1,candidates:[]}:{complete:C&&!b.has(N)&&a!=="unknown"&&!a.has(N),candidates:[{value:te,resolve:ee,root:G.root}]}};return{lookup:N=>b.has(N)||a!==
"unknown"&&a.has(N)?{complete:!1,candidates:[]}:ee(N),partials:c}}var yo=require("./report.cjs");var X=ve(nn(),1);function co(m,i,r){if(!r||!X.default.isForStatement(m)||i.statements.at(-2)!==m||!X.default.isThrowStatement(i.statements.at(-1)))return;let a=J=>{
for(;X.default.isParenthesizedExpression(J)||X.default.isAsExpression(J)||X.default.isTypeAssertionExpression(J)||X.default.isNonNullExpression(J)||X.default.isSatisfiesExpression(
J);)J=J.expression;return J},u=(J,ne)=>r.getSymbolAtLocation(J)===r.getSymbolAtLocation(ne)&&!!r.getSymbolAtLocation(J),l=m.initializer,g=m.condition,c=m.incrementor;
if(!l||!X.default.isVariableDeclarationList(l)||!(l.flags&X.default.NodeFlags.Let)||l.declarations.length!==1)return;let y=l.declarations[0];if(!X.default.isIdentifier(
y.name)||!y.initializer||!X.default.isNumericLiteral(y.initializer)||Number(y.initializer.text)!==0||!g||!X.default.isBinaryExpression(g)||g.operatorToken.kind!==
X.default.SyntaxKind.LessThanToken||!X.default.isIdentifier(g.left)||!u(g.left,y.name))return;let k=a(g.right);if(!X.default.isPropertyAccessExpression(k)||k.name.
text!=="length"||!X.default.isIdentifier(k.expression)||!c||!(X.default.isPostfixUnaryExpression(c)||X.default.isPrefixUnaryExpression(c))||c.operator!==X.default.
SyntaxKind.PlusPlusToken||!X.default.isIdentifier(c.operand)||!u(c.operand,y.name)||!X.default.isBlock(m.statement)||m.statement.statements.length!==2)return;let[
b,F]=m.statement.statements;if(!b||!X.default.isVariableStatement(b)||!(b.declarationList.flags&X.default.NodeFlags.Const)||b.declarationList.declarations.length!==
1)return;let C=b.declarationList.declarations[0];if(!X.default.isIdentifier(C.name)||!C.initializer)return;let B=a(C.initializer);if(!X.default.isElementAccessExpression(
B)||!X.default.isIdentifier(B.expression)||!u(B.expression,k.expression)||!X.default.isIdentifier(B.argumentExpression)||!u(B.argumentExpression,y.name)||!F||!X.default.
isIfStatement(F)||F.elseStatement)return;let ee=a(F.expression);if(!X.default.isBinaryExpression(ee)||ee.operatorToken.kind!==X.default.SyntaxKind.EqualsEqualsEqualsToken||
!X.default.isIdentifier(ee.left)||!X.default.isIdentifier(ee.right))return;let M=u(ee.left,C.name)?ee.right:u(ee.right,C.name)?ee.left:void 0;if(!M||u(M,C.name)||
u(M,y.name))return;let N=r.getSymbolAtLocation(M)?.valueDeclaration;if(!N||!(X.default.isParameter(N)||X.default.isVariableDeclaration(N)))return;let G=F.thenStatement;
if(X.default.isBlock(G)){if(G.statements.length!==1)return;G=G.statements[0]}if(!X.default.isReturnStatement(G)||!G.expression)return;let te=a(G.expression);if(!(!X.default.
isIdentifier(te)||!u(te,C.name)))return{collection:k.expression,input:M}}var ae=require("./application.cjs");var po={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
Foundation.alert.closeLabel":{},"uiFoundation.alertDialog.acknowledged":{},"uiFoundation.asyncRegion.retryAction":{},"uiFoundation.avatarGroup.showMoreCount":{count:[
"number"]},"uiFoundation.badge.count":{},"uiFoundation.barcode.unableToCreateABarcodeWithThisFormatContentAndSizeCheckTheRequiredNumberOfDigitsAndT":{},"uiFound\
ation.bottomSheet.decreaseHeight":{},"uiFoundation.bottomSheet.heightLabel":{},"uiFoundation.bottomSheet.increaseHeight":{},"uiFoundation.breadcrumb.breadcrumbs":{},
"uiFoundation.breadcrumb.omittedLevelCount":{count:["number"]},"uiFoundation.calendar.datesForLabel":{label:["string"]},"uiFoundation.calendar.monthNumber":{month:[
"number"]},"uiFoundation.calendar.nextMonthForCalendar":{},"uiFoundation.calendar.nextMonthForLabel":{label:["string"]},"uiFoundation.calendar.previousMonthForC\
alendar":{},"uiFoundation.calendar.previousMonthForLabel":{label:["string"]},"uiFoundation.calendar.selectMonthForLabel":{label:["string"]},"uiFoundation.calend\
ar.useTheArrowKeysToMoveByDayHomeAndEndToMoveWithinTheWeekAndPageUpAndPageDownToMov":{},"uiFoundation.card.collapse":{title:["string"]},"uiFoundation.card.expan\
d":{title:["string"]},"uiFoundation.card.loading":{},"uiFoundation.cascader.childItemsForLabel":{label:["string"]},"uiFoundation.cascader.chooseForLabel":{label:[
"string"]},"uiFoundation.cascader.clearForLabel":{label:["string"]},"uiFoundation.cascader.close":{},"uiFoundation.cascader.confirmThisPath":{},"uiFoundation.ca\
scader.loadingChildItemsForLabel":{label:["string"]},"uiFoundation.cascader.noSelection":{},"uiFoundation.cascader.onlyLeafItemsCanBeSelectedSelectAnItemAtTheEn\
dOfThePath":{},"uiFoundation.cascader.optionPathLabel":{path:["string"]},"uiFoundation.cascader.retryForLabel":{label:["string"]},"uiFoundation.cascader.selectA\
LeafItem":{},"uiFoundation.cascader.selectALevelForCascader":{},"uiFoundation.cascader.selectALevelForLabel":{label:["string"]},"uiFoundation.cascader.selection\
IsDisabled":{},"uiFoundation.cascader.selectionIsReadOnly":{},"uiFoundation.cascader.somePathsAreUnavailableOrHaveBeenDeletedReviewYourSelection":{},"uiFoundati\
on.cascader.thePathContainsADisabledItem":{},"uiFoundation.cascader.thisItemCannotBeSelected":{},"uiFoundation.cascader.topLevel":{},"uiFoundation.cascader.unav\
ailableItemLabel":{value:["string"]},"uiFoundation.cascader.useUpAndDownToMoveWithinALevelUseRightToMoveToAChildLevelOrLeftToReturnToTheParen":{},"uiFoundation.\
cascader.working":{},"uiFoundation.cascader.youCanAlsoSelectIntermediateItems":{},"uiFoundation.chart.chart":{},"uiFoundation.chart.checkTheAxisTypeAndRange":{},
"uiFoundation.chart.checkTheChartLocaleNumberFormatAndDate":{},"uiFoundation.chart.coordinates":{},"uiFoundation.chart.dataForLabel":{label:["string"]},"uiFound\
ation.chart.duplicateCategoryLabels":{},"uiFoundation.chart.duplicatePointIds":{},"uiFoundation.chart.invalidData":{},"uiFoundation.chart.invalidPointIds":{},"u\
iFoundation.chart.invalidSeriesIds":{},"uiFoundation.chart.invalidValue":{},"uiFoundation.chart.item":{},"uiFoundation.chart.legend":{},"uiFoundation.chart.miss\
ingCoordinates":{},"uiFoundation.chart.missingSeriesLabel":{},"uiFoundation.chart.negativeValue":{},"uiFoundation.chart.preparingTheChart":{},"uiFoundation.char\
t.selectForLabel":{label:["string"]},"uiFoundation.chart.selection":{},"uiFoundation.chart.series":{},"uiFoundation.chart.showSeriesForLabel":{label:["string"]},
"uiFoundation.chart.specifyTheTimeAxisTimeZone":{},"uiFoundation.chart.specifyTheTimeAxisTimeZoneInIts":{},"uiFoundation.chart.tooManyPoints":{},"uiFoundation.c\
hart.treeCycle":{},"uiFoundation.chart.treeTooDeep":{},"uiFoundation.chart.unableToRenderTheChartCheckTheDataTable":{},"uiFoundation.chart.unavailable":{},"uiFo\
undation.chart.unknownKind":{},"uiFoundation.chart.useCategoryAxesForBothAxesOfThe":{},"uiFoundation.chart.value":{},"uiFoundation.chart.valuesAndSelectionForLa\
bel":{label:["string"]},"uiFoundation.chart.verticalCoordinate":{},"uiFoundation.chat.conversation":{},"uiFoundation.chat.messageInputForLabel":{label:["string"]},
"uiFoundation.codeBlock.code":{},"uiFoundation.codeBlock.copyCode":{},"uiFoundation.codeBlock.formatFailed":{},"uiFoundation.codeBlock.text":{},"uiFoundation.co\
deEditor.preparingTheEditor":{},"uiFoundation.codeEditor.unableToPrepareTheEditorYourInputIsStillAvailable":{},"uiFoundation.collection.couldNotReadTheListKeyAn\
dDescription":{},"uiFoundation.collection.provideAValidUniqueKeyAndDescriptionFor":{},"uiFoundation.collection.selectionLimit":{limit:["number"]},"uiFoundation.\
collectionPresentation.provideADescriptionForTheList":{},"uiFoundation.collectionPresentation.thereAreNoItemsToDisplay":{},"uiFoundation.colorPicker.checkTheCol\
orFormatAndControlDescription":{},"uiFoundation.colorPicker.checkThePaletteSFormatOpacityAndDescriptionsAndCheckForDuplicates":{},"uiFoundation.colorPicker.choo\
seAColor":{},"uiFoundation.colorPicker.chooseAColorWithFullOpacity":{},"uiFoundation.colorPicker.chooseAnyColor":{},"uiFoundation.colorPicker.colorChoices":{},"\
uiFoundation.colorPicker.colorValue":{},"uiFoundation.colorPicker.enterAColorInHexRGBOrHSLFormat":{},"uiFoundation.colorPicker.noSelection":{},"uiFoundation.col\
orPicker.opacity":{},"uiFoundation.colorPicker.required":{},"uiFoundation.columnChooser.columnSettings":{},"uiFoundation.columnChooser.columnWidthLabel":{column:[
"string"],width:["number"]},"uiFoundation.columnChooser.leadingSide":{},"uiFoundation.columnChooser.pinColumnLabel":{column:["string"]},"uiFoundation.columnChoo\
ser.pinSelectLabel":{column:["string"]},"uiFoundation.columnChooser.resetColumnSettings":{},"uiFoundation.columnChooser.trailingSide":{},"uiFoundation.columnCho\
oser.unpinned":{},"uiFoundation.columnFilter.actionColumnConditionNumber":{column:["string","number"],number:["number"],action:["string"]},"uiFoundation.columnF\
ilter.addLabel":{column:["string"]},"uiFoundation.columnFilter.all":{},"uiFoundation.columnFilter.any":{},"uiFoundation.columnFilter.clearCriteria":{},"uiFounda\
tion.columnFilter.combineLabel":{column:["string"]},"uiFoundation.columnFilter.criterionLabel":{column:["string"]},"uiFoundation.columnFilter.criterionLabelNumb\
ered":{column:["string"],number:["number"]},"uiFoundation.columnFilter.dateEntered":{},"uiFoundation.columnFilter.matchAllHelp":{},"uiFoundation.columnFilter.ma\
tchAnyHelp":{},"uiFoundation.columnFilter.no":{},"uiFoundation.columnFilter.noCriteria":{},"uiFoundation.columnFilter.operatorLabel":{column:["string"]},"uiFoun\
dation.columnFilter.operatorLabelNumbered":{column:["string"],number:["number"]},"uiFoundation.columnFilter.regionLabel":{column:["string"]},"uiFoundation.colum\
nFilter.theIncompleteValueHasYetToBeAppliedTheLastValidFilterRemainsActive":{},"uiFoundation.columnFilter.yes":{},"uiFoundation.combobox.chooseASuggestionToConf\
irmYourEntry":{},"uiFoundation.combobox.chooseFromTheSuggestions":{},"uiFoundation.combobox.clearForLabel":{label:["string"]},"uiFoundation.combobox.clearForSel\
ectionInput":{},"uiFoundation.combobox.loadingSuggestions":{},"uiFoundation.combobox.optionsForLabel":{label:["string"]},"uiFoundation.combobox.suggestionsForLa\
bel":{label:["string"]},"uiFoundation.combobox.suggestionsForSelectionInputCount":{count:["number"]},"uiFoundation.combobox.youCanEnterYourOwnValue":{},"uiFound\
ation.commandPalette.availableCommands":{},"uiFoundation.commandPalette.close":{},"uiFoundation.commandPalette.closeDialog":{},"uiFoundation.commandPalette.comm\
andsCount":{count:["number"]},"uiFoundation.commandPalette.commandsForCommandPalette":{},"uiFoundation.commandPalette.noMatchingCommands":{},"uiFoundation.comma\
ndPalette.retry":{},"uiFoundation.commandPalette.retrySelectedCommand":{},"uiFoundation.commandPalette.runningTheCommand":{},"uiFoundation.commandPalette.search\
Commands":{},"uiFoundation.confirmDialog.cancel":{},"uiFoundation.confirmDialog.confirmation":{},"uiFoundation.confirmPopover.cancel":{},"uiFoundation.confirmPo\
pover.confirm":{},"uiFoundation.confirmPopover.working":{},"uiFoundation.copyButton.action":{},"uiFoundation.copyButton.failure":{},"uiFoundation.copyButton.suc\
cess":{},"uiFoundation.dataGrid.cannotPasteIntoADisabledRow":{},"uiFoundation.dataGrid.checkingTheClipboard":{},"uiFoundation.dataGrid.checkingTheSaveResultOfTh\
ePreviousEdit":{},"uiFoundation.dataGrid.checkingWhetherThePastedContentWasSaved":{},"uiFoundation.dataGrid.checkThatHierarchyRowsMatchTheDisplayedRows":{},"uiF\
oundation.dataGrid.checkTheRowsColumnsAndQuotationMarksInThePastedContent":{},"uiFoundation.dataGrid.collapseRowLabel":{row:["string"]},"uiFoundation.dataGrid.c\
opying":{},"uiFoundation.dataGrid.copySelectedCells":{},"uiFoundation.dataGrid.expandRowLabel":{row:["string"]},"uiFoundation.dataGrid.noData":{},"uiFoundation.\
dataGrid.pasteFailedWithRecovery":{message:["string"]},"uiFoundation.dataGrid.pasteIntoCell":{},"uiFoundation.dataGrid.provideADescriptionAndIDForTheGrid":{},"u\
iFoundation.dataGrid.retryPaste":{},"uiFoundation.dataGrid.saveOrCancelTheEditBeforePasting":{},"uiFoundation.dataGrid.selectedCellsCopied":{},"uiFoundation.dat\
aGrid.selectRowLabel":{row:["string"]},"uiFoundation.dataGrid.thePastedContentConfirmedByTheAppWasApplied":{},"uiFoundation.dataGrid.thePasteDestinationHasChang\
edReviewItAndTryAgain":{},"uiFoundation.dataGrid.thePasteDestinationHasNotBeenSavedSelectTheCellsAgain":{},"uiFoundation.dataGrid.theSelectionRowsColumnsOrEdits\
AtThePasteDestinationChangedWhileReadingReviewTheContent":{},"uiFoundation.dataGrid.unableToCopyYouCanTryAgain":{},"uiFoundation.dataGrid.unableToReadTheClipboa\
rdSelectACellAndTryPastingAgain":{},"uiFoundation.dataGrid.unavailable":{},"uiFoundation.dataGrid.useTheArrowKeysToMoveBetweenCellsHoldShiftAndPressAnArrowKeyTo\
SelectARangePressEnte":{},"uiFoundation.dataGrid.useTheLeftAndRightArrowKeysInTheFirstCellToCollapseOrExpandTheRowPressSpaceToSelect":{},"uiFoundation.dataTable\
View.actions":{},"uiFoundation.dataTableView.activeFilterCount":{count:["number"]},"uiFoundation.dataTableView.aggregateValue":{column:["string"],label:["string"],
value:["string"]},"uiFoundation.dataTableView.aggregateValueWithMissing":{column:["string"],label:["string"],value:["string"],known:["number"],missing:["number"],
missingLabel:["string"]},"uiFoundation.dataTableView.aTableIDAndCaptionAreRequired":{},"uiFoundation.dataTableView.average":{},"uiFoundation.dataTableView.check\
TheGroupingColumns":{},"uiFoundation.dataTableView.checkTheSummaryColumnsAndCalculationMethods":{},"uiFoundation.dataTableView.clearSearch":{},"uiFoundation.dat\
aTableView.close":{},"uiFoundation.dataTableView.columnBoundaryLabel":{column:["string"]},"uiFoundation.dataTableView.columnSettings":{},"uiFoundation.dataTable\
View.columnWidthLabel":{column:["string"],width:["number"]},"uiFoundation.dataTableView.configurationErrorDetails":{message:["string"]},"uiFoundation.dataTableV\
iew.couldNotLoadTheList":{},"uiFoundation.dataTableView.details":{},"uiFoundation.dataTableView.editRow":{},"uiFoundation.dataTableView.editRowLabel":{row:["str\
ing"]},"uiFoundation.dataTableView.emptyPage":{},"uiFoundation.dataTableView.expand":{},"uiFoundation.dataTableView.exportAndBulkActionsLabel":{caption:["string"]},
"uiFoundation.dataTableView.filterByColumn":{},"uiFoundation.dataTableView.knownCount":{},"uiFoundation.dataTableView.leadingSide":{},"uiFoundation.dataTableVie\
w.loadingTheList":{},"uiFoundation.dataTableView.loadMoreLabel":{caption:["string"]},"uiFoundation.dataTableView.maximum":{},"uiFoundation.dataTableView.minimum":{},
"uiFoundation.dataTableView.noData":{},"uiFoundation.dataTableView.noMatchingResults":{},"uiFoundation.dataTableView.open":{},"uiFoundation.dataTableView.pagina\
tionLabel":{caption:["string"]},"uiFoundation.dataTableView.pinColumnLabel":{column:["string"]},"uiFoundation.dataTableView.receivedRowSummary":{},"uiFoundation\
.dataTableView.reloadList":{},"uiFoundation.dataTableView.resetColumnSettings":{},"uiFoundation.dataTableView.rowActionsForLabel":{label:["string"]},"uiFoundati\
on.dataTableView.rowDetailsLabel":{row:["string"]},"uiFoundation.dataTableView.rowEditing":{},"uiFoundation.dataTableView.rowEditorLabel":{row:["string"]},"uiFo\
undation.dataTableView.rowGroupCount":{label:["string"],count:["number"]},"uiFoundation.dataTableView.searchAllColumns":{},"uiFoundation.dataTableView.searchRes\
ultSummary":{},"uiFoundation.dataTableView.selectAllOnThisPage":{},"uiFoundation.dataTableView.selectAllSearchResults":{},"uiFoundation.dataTableView.selection":{},
"uiFoundation.dataTableView.selectRowLabel":{row:["string"]},"uiFoundation.dataTableView.someRowsOrColumnsAreBeingEditedOrAreWaitingToSaveSaveOrCancelTheEditsTo\
ChangeTheSear":{},"uiFoundation.dataTableView.sortColumnLabel":{column:["string"]},"uiFoundation.dataTableView.sortColumnWithOrder":{column:["string"],marker:["\
string"]},"uiFoundation.dataTableView.summaryForThisPage":{},"uiFoundation.dataTableView.summaryOfAllReceivedRows":{},"uiFoundation.dataTableView.switchToStanda\
rdTable":{},"uiFoundation.dataTableView.tableRegionLabel":{caption:["string"]},"uiFoundation.dataTableView.theSameRowCannotBePinnedAtBothTheTopAndBottom":{},"ui\
Foundation.dataTableView.total":{},"uiFoundation.dataTableView.trailingSide":{},"uiFoundation.dataTableView.unavailable":{},"uiFoundation.dataTableView.unpinned":{},
"uiFoundation.dataTableView.useTheStandardTableForPinnedRowsOrColumnsSummariesNestedHeadersDetailsEditingOrRowAc":{},"uiFoundation.dataView.ascending":{},"uiFou\
ndation.dataView.checkTheListDisplaySettings":{},"uiFoundation.dataView.checkThePageSizeOptionsAndTheCurrentValue":{},"uiFoundation.dataView.clearSearch":{},"ui\
Foundation.dataView.descending":{},"uiFoundation.dataView.gridView":{},"uiFoundation.dataView.invalidPageSettings":{},"uiFoundation.dataView.itemsCount":{count:[
"number"]},"uiFoundation.dataView.itemsPerPage":{},"uiFoundation.dataView.listPage":{},"uiFoundation.dataView.listView":{},"uiFoundation.dataView.next":{},"uiFo\
undation.dataView.noMatchingItems":{},"uiFoundation.dataView.originalOrder":{},"uiFoundation.dataView.pageProgress":{page:["number"],total:["number"]},"uiFounda\
tion.dataView.pageUnavailable":{},"uiFoundation.dataView.previous":{},"uiFoundation.dataView.search":{},"uiFoundation.dataView.sortOrder":{},"uiFoundation.dateI\
nput.clearForDateInput":{},"uiFoundation.dateInput.clearLabel":{label:["string"]},"uiFoundation.datePicker.calendar":{},"uiFoundation.datePicker.calendarLabel":{
label:["string"]},"uiFoundation.datePicker.cancelDateSelection":{},"uiFoundation.datePicker.clearForDateInput":{},"uiFoundation.datePicker.clearLabel":{label:["\
string"]},"uiFoundation.datePicker.inputFormatHint":{format:["string"]},"uiFoundation.datePicker.openCalendarLabel":{label:["string"]},"uiFoundation.datePicker.\
selectDateLabel":{label:["string"]},"uiFoundation.dateRangePicker.calendarMonthLabel":{label:["string"],month:["number"]},"uiFoundation.dateRangePicker.chooseAn\
EndDate":{},"uiFoundation.dateRangePicker.chooseAStartDate":{},"uiFoundation.dateRangePicker.clearDateRange":{},"uiFoundation.dateRangePicker.endDateLabel":{label:[
"string"]},"uiFoundation.dateRangePicker.endpointsRequired":{},"uiFoundation.dateRangePicker.invalidEndpoint":{},"uiFoundation.dateRangePicker.invalidOrder":{},
"uiFoundation.dateRangePicker.outOfBounds":{},"uiFoundation.dateRangePicker.overDayLimit":{},"uiFoundation.dateRangePicker.requiredLabel":{label:["string"]},"ui\
Foundation.dateRangePicker.startDateLabel":{label:["string"]},"uiFoundation.dateRangePicker.unavailableDay":{},"uiFoundation.dateTimePicker.localTimeWithZone":{
zone:["string"]},"uiFoundation.dateTimePicker.timeZoneNotSet":{},"uiFoundation.dateTimePicker.valueWithZone":{zone:["string"],value:["string"]},"uiFoundation.de\
scriptions.emptyString":{},"uiFoundation.descriptions.unavailable":{},"uiFoundation.dialog.busy":{},"uiFoundation.dialog.closeAction":{},"uiFoundation.dialog.cl\
oseLabel":{},"uiFoundation.dialog.maximize":{},"uiFoundation.dialog.moveAction":{},"uiFoundation.dialog.moveInstructions":{},"uiFoundation.dialog.moveLabel":{},
"uiFoundation.dialog.resizeAction":{},"uiFoundation.dialog.resizeInstructions":{},"uiFoundation.dialog.resizeLabel":{},"uiFoundation.dialog.restoreSize":{},"uiF\
oundation.diffViewer.after":{},"uiFoundation.diffViewer.afterLabel":{label:["string"]},"uiFoundation.diffViewer.before":{},"uiFoundation.diffViewer.beforeLabel":{
label:["string"]},"uiFoundation.diffViewer.copied":{},"uiFoundation.diffViewer.copyChangedVersion":{},"uiFoundation.diffViewer.copying":{},"uiFoundation.diffVie\
wer.copyOriginalVersion":{},"uiFoundation.diffViewer.couldNotStartTheDiffEditorTheFullTextIsStillAvailable":{},"uiFoundation.diffViewer.differenceCount":{count:[
"number"]},"uiFoundation.diffViewer.differencesForDiffJson":{},"uiFoundation.diffViewer.matchesCount":{count:["number"]},"uiFoundation.diffViewer.nextDifference":{},
"uiFoundation.diffViewer.nextMatchInTheChangedVersion":{},"uiFoundation.diffViewer.nextMatchInTheOriginalVersion":{},"uiFoundation.diffViewer.reviewFullText":{},
"uiFoundation.diffViewer.searchDifferences":{},"uiFoundation.diffViewer.unableToCopyTryAgain":{},"uiFoundation.fileExplorer.actionRegionLabel":{label:["string"]},
"uiFoundation.fileExplorer.checkTheFolderStructure":{},"uiFoundation.fileExplorer.collapse":{},"uiFoundation.fileExplorer.download":{},"uiFoundation.fileExplore\
r.expand":{},"uiFoundation.fileExplorer.fileHasChildren":{},"uiFoundation.fileExplorer.files":{},"uiFoundation.fileExplorer.grid":{},"uiFoundation.fileExplorer.\
hierarchy":{},"uiFoundation.fileExplorer.hierarchyTooDeep":{},"uiFoundation.fileExplorer.invalidFileIds":{},"uiFoundation.fileExplorer.invalidHierarchy":{},"uiF\
oundation.fileExplorer.itemAndSize":{label:["string"],count:["number"]},"uiFoundation.fileExplorer.itemsForLabel":{label:["string"]},"uiFoundation.fileExplorer.\
itemWithoutSize":{label:["string"]},"uiFoundation.fileExplorer.list":{},"uiFoundation.fileExplorer.newName":{},"uiFoundation.fileExplorer.open":{},"uiFoundation\
.fileExplorer.requestDeletion":{},"uiFoundation.fileExplorer.requestNewFolder":{},"uiFoundation.fileExplorer.requestRename":{},"uiFoundation.fileExplorer.search\
Files":{},"uiFoundation.fileExplorer.theAppAppliesTheResultTheNameYouEnteredIsKeptIfAnErrorOccurs":{},"uiFoundation.fileExplorer.unknownFileKind":{},"uiFoundati\
on.fileExplorer.view":{},"uiFoundation.fileUpload.acceptedFormats":{formats:["string"]},"uiFoundation.fileUpload.anyFormat":{},"uiFoundation.fileUpload.chooseFi\
les":{},"uiFoundation.fileUpload.chooseFilesForTheForm":{},"uiFoundation.fileUpload.dropFilesHere":{},"uiFoundation.fileUpload.fileLimit":{count:["number"]},"ui\
Foundation.fileUpload.filesAcceptedAcceptedFilesRejectedRejected":{accepted:["number"],rejected:["number"]},"uiFoundation.fileUpload.multipleSelectionsAllowed":{},
"uiFoundation.fileUpload.noSizeLimit":{},"uiFoundation.fileUpload.oneAtATime":{},"uiFoundation.fileUpload.perFileLimit":{size:["string"]},"uiFoundation.fileUplo\
ad.rejectedCount":{},"uiFoundation.fileUpload.rejectedSize":{},"uiFoundation.fileUpload.rejectedType":{},"uiFoundation.fileUpload.theFileExceedsTheSizeLimit":{},
"uiFoundation.fileUpload.theFileFormatIsNotAccepted":{},"uiFoundation.fileUpload.tooManyFiles":{},"uiFoundation.fileUpload.useAnArrayOfFileObjectsAsThe":{},"uiF\
oundation.filterBuilder.addCriteriaGroup":{},"uiFoundation.filterBuilder.addCriterion":{},"uiFoundation.filterBuilder.all":{},"uiFoundation.filterBuilder.any":{},
"uiFoundation.filterBuilder.checkingWhetherTheChangesWereSaved":{},"uiFoundation.filterBuilder.checkTheCriteriaFieldIdsDescriptionsAndTypes":{},"uiFoundation.fi\
lterBuilder.checkTheCriteriaGroupAndItsAndOr":{},"uiFoundation.filterBuilder.checkTheCriteriaStructureForInvalidEntriesOr":{},"uiFoundation.filterBuilder.checkT\
heCriterionFieldAndOperator":{},"uiFoundation.filterBuilder.checkTheOptionValuesAndDescriptionsAndLook":{},"uiFoundation.filterBuilder.chooseAFieldForTheCriteri\
on":{},"uiFoundation.filterBuilder.chooseAnOperatorSupportedByThisField":{},"uiFoundation.filterBuilder.chooseYesOrNo":{},"uiFoundation.filterBuilder.clearCrite\
ria":{},"uiFoundation.filterBuilder.combineCriteria":{},"uiFoundation.filterBuilder.conditionRequired":{},"uiFoundation.filterBuilder.criteriaSaved":{},"uiFound\
ation.filterBuilder.enterAFiniteNumber":{},"uiFoundation.filterBuilder.enterAValidDateInYyyyMmDd":{},"uiFoundation.filterBuilder.item":{},"uiFoundation.filterBu\
ilder.matchAllAND":{},"uiFoundation.filterBuilder.matchAnyOR":{},"uiFoundation.filterBuilder.nestedConditions":{},"uiFoundation.filterBuilder.no":{},"uiFoundati\
on.filterBuilder.operator":{},"uiFoundation.filterBuilder.operatorAfter":{},"uiFoundation.filterBuilder.operatorBefore":{},"uiFoundation.filterBuilder.operatorC\
ontains":{},"uiFoundation.filterBuilder.operatorEq":{},"uiFoundation.filterBuilder.operatorGt":{},"uiFoundation.filterBuilder.operatorGte":{},"uiFoundation.filt\
erBuilder.operatorLt":{},"uiFoundation.filterBuilder.operatorLte":{},"uiFoundation.filterBuilder.operatorMissing":{},"uiFoundation.filterBuilder.operatorNeq":{},
"uiFoundation.filterBuilder.operatorPresent":{},"uiFoundation.filterBuilder.operatorStartsWith":{},"uiFoundation.filterBuilder.provideAValueForTheCriterion":{},
"uiFoundation.filterBuilder.provideTheOptionsAsAnArray":{},"uiFoundation.filterBuilder.remove":{},"uiFoundation.filterBuilder.removeSavedFilters":{},"uiFoundati\
on.filterBuilder.restoreSavedFilters":{},"uiFoundation.filterBuilder.saveCriteria":{},"uiFoundation.filterBuilder.selectAField":{},"uiFoundation.filterBuilder.s\
electAnOperator":{},"uiFoundation.filterBuilder.selectAValue":{},"uiFoundation.filterBuilder.theCriteriaChangedTheResultOfTheEarlierSaveWasKeptSeparateFromThisE\
dit":{},"uiFoundation.filterBuilder.unconfiguredGroupsAreExcludedFromFilters":{},"uiFoundation.filterBuilder.useACriteriaGroupAtTheRoot":{},"uiFoundation.filter\
Builder.useAUniqueNonemptyStringForEachCriterion":{},"uiFoundation.filterBuilder.value":{},"uiFoundation.filterBuilder.yes":{},"uiFoundation.filterChips.applied\
Criteria":{},"uiFoundation.filterChips.clearAllCriteria":{},"uiFoundation.filterChips.criterionWithoutValue":{column:["string"],operator:["string"]},"uiFoundati\
on.filterChips.criterionWithValue":{column:["string"],operator:["string"],value:["string"]},"uiFoundation.filterChips.no":{},"uiFoundation.filterChips.removeCri\
terion":{criterion:["string"]},"uiFoundation.filterChips.removeSearch":{search:["string"]},"uiFoundation.filterChips.thereAreNoActiveFilters":{},"uiFoundation.f\
ilterChips.yes":{},"uiFoundation.floatingActionButton.menuLabel":{},"uiFoundation.flowEditor.actions":{},"uiFoundation.flowEditor.addNode":{},"uiFoundation.flow\
Editor.autoLayout":{},"uiFoundation.flowEditor.connect":{},"uiFoundation.flowEditor.connection":{},"uiFoundation.flowEditor.connectionUnknownNode":{},"uiFoundat\
ion.flowEditor.couldNotCalculateTheLayoutTheCurrentDiagramHasBeenKept":{},"uiFoundation.flowEditor.destination":{},"uiFoundation.flowEditor.diagramForLabel":{label:[
"string"]},"uiFoundation.flowEditor.editorForLabel":{label:["string"]},"uiFoundation.flowEditor.emptyNodeLabel":{},"uiFoundation.flowEditor.flow":{},"uiFoundati\
on.flowEditor.horizontalPosition":{},"uiFoundation.flowEditor.horizontalPositionForDiagramForLabel":{label:["string"]},"uiFoundation.flowEditor.invalidConnectio\
nIds":{},"uiFoundation.flowEditor.invalidDiagram":{},"uiFoundation.flowEditor.invalidNodeCoordinates":{},"uiFoundation.flowEditor.invalidNodeIds":{},"uiFoundati\
on.flowEditor.labelForDiagram":{},"uiFoundation.flowEditor.labelForLabel":{label:["string"]},"uiFoundation.flowEditor.newNode":{},"uiFoundation.flowEditor.node":{},
"uiFoundation.flowEditor.nodeEditError":{node:["string"],field:["string"],problem:["string"]},"uiFoundation.flowEditor.nodeLabelAndPosition":{},"uiFoundation.fl\
owEditor.nodeLabelRequired":{},"uiFoundation.flowEditor.nodePositionRange":{},"uiFoundation.flowEditor.removeConnection":{},"uiFoundation.flowEditor.removeForLa\
bel":{label:["string"]},"uiFoundation.flowEditor.selection":{},"uiFoundation.flowEditor.setTheZoomLevelToAValueBetween025And4":{},"uiFoundation.flowEditor.sourc\
e":{},"uiFoundation.flowEditor.verticalPosition":{},"uiFoundation.flowEditor.verticalPositionForDiagramForLabel":{label:["string"]},"uiFoundation.flowEditor.zoo\
m":{},"uiFoundation.flowEditor.zoomIn":{},"uiFoundation.flowEditor.zoomOut":{},"uiFoundation.formActions.cancel":{},"uiFoundation.formActions.formActions":{},"u\
iFoundation.formActions.resetInput":{},"uiFoundation.formActions.send":{},"uiFoundation.formDialog.cancel":{},"uiFoundation.formDialog.closeWithoutSaving":{},"u\
iFoundation.formDialog.closeWithUnsavedChanges":{},"uiFoundation.formDialog.keepEditing":{},"uiFoundation.formDialog.save":{},"uiFoundation.formDialog.saving":{},
"uiFoundation.formErrorSummary.checkYourInput":{},"uiFoundation.formField.optional":{},"uiFoundation.formField.required":{},"uiFoundation.gallery.carousel":{},"\
uiFoundation.gallery.imageToShow":{},"uiFoundation.gallery.next":{},"uiFoundation.gallery.noImages":{},"uiFoundation.gallery.previous":{},"uiFoundation.gallery.\
slide":{},"uiFoundation.gallery.startSlideshow":{},"uiFoundation.gallery.stopSlideshow":{},"uiFoundation.gantt.checkTheDateRangeAndEnterProgressFrom0To100YourIn\
putIsStillAvailable":{},"uiFoundation.gantt.couldNotDrawTheGanttChartReviewTheTaskTable":{},"uiFoundation.gantt.dateRangeDependenciesAndProgress":{},"uiFoundati\
on.gantt.dayScale":{},"uiFoundation.gantt.dependency":{},"uiFoundation.gantt.dependencyCycle":{},"uiFoundation.gantt.diagramLabel":{label:["string"]},"uiFoundat\
ion.gantt.editTaskProgressLabel":{label:["string"]},"uiFoundation.gantt.end":{},"uiFoundation.gantt.ganttChart":{},"uiFoundation.gantt.invalidCivilDate":{},"uiF\
oundation.gantt.invalidDependencyIds":{},"uiFoundation.gantt.invalidProgress":{},"uiFoundation.gantt.invalidTaskIds":{},"uiFoundation.gantt.invalidTaskOrder":{},
"uiFoundation.gantt.month":{},"uiFoundation.gantt.none":{},"uiFoundation.gantt.progress":{},"uiFoundation.gantt.start":{},"uiFoundation.gantt.task":{},"uiFounda\
tion.gantt.taskEndLabel":{label:["string"]},"uiFoundation.gantt.taskProgressLabel":{label:["string"]},"uiFoundation.gantt.taskRegionLabel":{label:["string"]},"u\
iFoundation.gantt.taskStartLabel":{label:["string"]},"uiFoundation.gantt.timeline":{},"uiFoundation.gantt.unavailable":{},"uiFoundation.gantt.unknownDependency":{},
"uiFoundation.gantt.week":{},"uiFoundation.gridList.checkTheColumnCountAndItemWidth":{},"uiFoundation.gridList.clearListSelection":{},"uiFoundation.gridList.sel\
ectAllItemsInTheList":{},"uiFoundation.gridList.selectForLabel":{label:["string"]},"uiFoundation.gridList.thereAreNoItemsToDisplay":{},"uiFoundation.gridList.us\
eAUniqueStringOrFiniteNumberForEachItemKey":{},"uiFoundation.image.decorativeImage":{},"uiFoundation.image.loadFailed":{label:["string"]},"uiFoundation.image.re\
loadImage":{},"uiFoundation.imageCompare.afterLoadFailed":{},"uiFoundation.imageCompare.beforeLoadFailed":{},"uiFoundation.imageCompare.comparisonBoundary":{},"\
uiFoundation.imageCompare.showAfterPercent":{position:["number"]},"uiFoundation.imageCropper.applyCrop":{},"uiFoundation.imageCropper.aspectRatio":{},"uiFoundat\
ion.imageCropper.aspectRatioChanged":{},"uiFoundation.imageCropper.chooseACropAreaInsideTheImageWith":{},"uiFoundation.imageCropper.couldNotCreateTheCropCheckTh\
eCropAreaAndTryAgain":{},"uiFoundation.imageCropper.couldNotDetermineTheImageDimensions":{},"uiFoundation.imageCropper.couldNotLoadTheImageCheckItsFormatAndData\
ThenSelectItAgain":{},"uiFoundation.imageCropper.creatingTheCrop":{},"uiFoundation.imageCropper.cropCreated":{},"uiFoundation.imageCropper.customRatio":{},"uiFo\
undation.imageCropper.freeform":{},"uiFoundation.imageCropper.height":{},"uiFoundation.imageCropper.imageRotated":{},"uiFoundation.imageCropper.loadingTheImage":{},
"uiFoundation.imageCropper.resetCropArea":{},"uiFoundation.imageCropper.rotateRight90":{},"uiFoundation.imageCropper.rotationDegrees":{angle:["number"]},"uiFoun\
dation.imageCropper.selectAnImage":{},"uiFoundation.imageCropper.setTheCropAreaUsingImageCoordinatesOrDragAcrossTheImageFromStartToEnd":{},"uiFoundation.imageCr\
opper.theCropAreaDoesNotMatchTheSelected":{},"uiFoundation.imageCropper.width":{},"uiFoundation.imageCropper.youCanAdjustTheCropArea":{},"uiFoundation.imageGall\
ery.showImage":{position:["number"],description:["string"]},"uiFoundation.imageViewer.imageDisplayArea":{},"uiFoundation.imageViewer.imageViewer":{},"uiFoundati\
on.imageViewer.nextImage":{},"uiFoundation.imageViewer.noImages":{},"uiFoundation.imageViewer.previousImage":{},"uiFoundation.imageViewer.resetView":{},"uiFound\
ation.imageViewer.rotateRight90":{},"uiFoundation.imageViewer.rotationDegrees":{angle:["number"]},"uiFoundation.imageViewer.zoom":{},"uiFoundation.infiniteScrol\
l.allItemsAreDisplayed":{},"uiFoundation.infiniteScroll.checkTheAreaThatTriggersAutomaticLoadingYouCanStillLoadMoreItemsManually":{},"uiFoundation.infiniteScrol\
l.loading":{},"uiFoundation.infiniteScroll.loadMore":{},"uiFoundation.infiniteScroll.provideADescriptionForLoadingMoreItems":{},"uiFoundation.infiniteScroll.ret\
ry":{},"uiFoundation.inlineEdit.cancel":{},"uiFoundation.inlineEdit.checkingWhetherTheChangesWereSaved":{},"uiFoundation.inlineEdit.checkTheEditorDescriptionRow\
CountAndCharacterLimit":{},"uiFoundation.inlineEdit.couldNotFinishValidatingTheInput":{},"uiFoundation.inlineEdit.edit":{},"uiFoundation.inlineEdit.enterAValue":{},
"uiFoundation.inlineEdit.enterNoMoreThanUi0Characters":{ui0:["string","number"]},"uiFoundation.inlineEdit.noInput":{},"uiFoundation.inlineEdit.required":{},"uiF\
oundation.inlineEdit.save":{},"uiFoundation.jsonViewer.collapseLabel":{label:["string"]},"uiFoundation.jsonViewer.copied":{},"uiFoundation.jsonViewer.copying":{},
"uiFoundation.jsonViewer.copyOriginalText":{},"uiFoundation.jsonViewer.emptySource":{},"uiFoundation.jsonViewer.expandLabel":{label:["string"]},"uiFoundation.js\
onViewer.hierarchy":{},"uiFoundation.jsonViewer.parseErrorAtOffset":{code:["string"],offset:["number"]},"uiFoundation.jsonViewer.rootLabel":{},"uiFoundation.jso\
nViewer.searchJSON":{},"uiFoundation.jsonViewer.sourceTooLarge":{},"uiFoundation.jsonViewer.treeForLabel":{label:["string"]},"uiFoundation.jsonViewer.treeLimit":{},
"uiFoundation.jsonViewer.type":{},"uiFoundation.jsonViewer.unableToCopyTryAgain":{},"uiFoundation.jsonViewer.value":{},"uiFoundation.kanban.cardMoveUnavailable":{},
"uiFoundation.kanban.destination":{},"uiFoundation.kanban.destinationForKanbanForLabel":{label:["string"]},"uiFoundation.kanban.invalidBoard":{},"uiFoundation.k\
anban.invalidCardIds":{},"uiFoundation.kanban.invalidCardPosition":{},"uiFoundation.kanban.invalidColumnIds":{},"uiFoundation.kanban.invalidColumnLimit":{},"uiF\
oundation.kanban.moveEarlierForLabel":{label:["string"]},"uiFoundation.kanban.moveLaterForKanban":{},"uiFoundation.kanban.moveLaterForLabel":{label:["string"]},
"uiFoundation.kanban.previous":{},"uiFoundation.kanban.targetColumnFull":{},"uiFoundation.kanban.taskBoard":{},"uiFoundation.kanban.unableToMove":{},"uiFoundati\
on.kanban.unknownCardColumn":{},"uiFoundation.knob.decreaseLabel":{label:["string"]},"uiFoundation.knob.increaseLabel":{label:["string"]},"uiFoundation.listbox.\
clearVisible":{},"uiFoundation.listbox.invalidControlIdentity":{},"uiFoundation.listbox.invalidOptions":{},"uiFoundation.listbox.invalidSearchLocale":{},"uiFoun\
dation.listbox.invalidSelection":{},"uiFoundation.listbox.invalidSelectionLimit":{},"uiFoundation.listbox.invalidVirtualConfiguration":{},"uiFoundation.listbox.\
multipleValueRequired":{},"uiFoundation.listbox.noOptions":{},"uiFoundation.listbox.noSearchResults":{},"uiFoundation.listbox.searchLabel":{},"uiFoundation.list\
box.selectedCount":{count:["number"]},"uiFoundation.listbox.selectedCountWithInvalidSelection":{count:["number"]},"uiFoundation.listbox.selectionRequired":{},"u\
iFoundation.listbox.selectVisible":{},"uiFoundation.listbox.singleValueRequired":{},"uiFoundation.mapView.couldNotDrawTheMapCheckTheListOfMarkersAndRegions":{},
"uiFoundation.mapView.invalidCamera":{},"uiFoundation.mapView.invalidData":{},"uiFoundation.mapView.invalidMarker":{},"uiFoundation.mapView.invalidObjectIds":{},
"uiFoundation.mapView.invalidRegionPolygon":{},"uiFoundation.mapView.mapForLabel":{label:["string"]},"uiFoundation.mapView.mapForMap":{},"uiFoundation.mapView.m\
arkersAndRegions":{},"uiFoundation.mapView.missingRegionPolygon":{},"uiFoundation.mapView.partOfTheMapCouldNotBeDisplayedCheckTheListOfMarkersAndRegions":{},"ui\
Foundation.mapView.preparingTheMap":{},"uiFoundation.mapView.regionsForLabel":{label:["string"]},"uiFoundation.mapView.zoomIn":{},"uiFoundation.mapView.zoomOut":{},
"uiFoundation.mapView.zoomValue":{zoom:["number"]},"uiFoundation.markdownEditor.edit":{},"uiFoundation.markdownEditor.markdownDisplay":{},"uiFoundation.markdown\
Editor.markdownForLabel":{label:["string"]},"uiFoundation.markdownEditor.preview":{},"uiFoundation.markdownEditor.splitView":{},"uiFoundation.maskedInput.checkF\
orCharactersThatDoNotMatchTheInputFormat":{},"uiFoundation.maskedInput.checkTheInputFormatAndThePlaceholderCharacter":{},"uiFoundation.maskedInput.inputFormat":{},
"uiFoundation.maskedInput.theInputIsIncomplete":{},"uiFoundation.masonry.checkTheColumnCountAndItemWidth":{},"uiFoundation.mediaPlayer.captions":{},"uiFoundatio\
n.mediaPlayer.couldNotPlayTheMediaCheckItsFormatAndAvailabilityThenTryAgain":{},"uiFoundation.mediaPlayer.couldNotSwitchToFullScreen":{},"uiFoundation.mediaPlay\
er.doubleSpeed":{},"uiFoundation.mediaPlayer.fullScreen":{},"uiFoundation.mediaPlayer.halfSpeed":{},"uiFoundation.mediaPlayer.loading":{},"uiFoundation.mediaPla\
yer.noCaptions":{},"uiFoundation.mediaPlayer.normalSpeed":{},"uiFoundation.mediaPlayer.oneAndHalfSpeed":{},"uiFoundation.mediaPlayer.pause":{},"uiFoundation.med\
iaPlayer.pausedOrStopped":{},"uiFoundation.mediaPlayer.play":{},"uiFoundation.mediaPlayer.playbackPosition":{},"uiFoundation.mediaPlayer.playbackSpeed":{},"uiFo\
undation.mediaPlayer.playing":{},"uiFoundation.mediaPlayer.reloadMedia":{},"uiFoundation.mediaPlayer.stop":{},"uiFoundation.mediaPlayer.stopped":{},"uiFoundatio\
n.mediaPlayer.transcript":{},"uiFoundation.mediaPlayer.unableToLoadTheMediaCheckTheSourceAndFormatThenTryAgain":{},"uiFoundation.mediaPlayer.volume":{},"uiFound\
ation.megaMenu.close":{},"uiFoundation.megaMenu.openForLabel":{label:["string"]},"uiFoundation.menu.backToParentMenu":{},"uiFoundation.menu.targetForLabel":{label:[
"string"]},"uiFoundation.messageComposer.attachments":{},"uiFoundation.messageComposer.attachmentsToSend":{},"uiFoundation.messageComposer.couldNotConfirmWhethe\
rTheMessageWasSentYourInputHasBeenKeptCheckTheResultInTheApp":{},"uiFoundation.messageComposer.enterAMessage":{},"uiFoundation.messageComposer.remove":{},"uiFou\
ndation.messageComposer.removeAttachmentForLabel":{label:["string"]},"uiFoundation.messageComposer.send":{},"uiFoundation.messageComposer.sending":{},"uiFoundat\
ion.messageComposer.sizeUnavailable":{},"uiFoundation.messageList.attachmentsForLabel":{label:["string"]},"uiFoundation.messageList.attachmentSize":{count:["num\
ber"]},"uiFoundation.messageList.conversation":{},"uiFoundation.messageList.couldNotConfirmTheLoadResultTheCurrentConversationHasBeenKept":{},"uiFoundation.mess\
ageList.couldNotLoadEarlierMessagesTryAgain":{},"uiFoundation.messageList.invalidAttachmentIds":{},"uiFoundation.messageList.invalidAttachmentSize":{},"uiFounda\
tion.messageList.invalidData":{},"uiFoundation.messageList.invalidMessageIds":{},"uiFoundation.messageList.loadEarlierMessages":{},"uiFoundation.messageList.loa\
ding":{},"uiFoundation.messageList.resendMessageForLabel":{label:["string"]},"uiFoundation.messageList.sendDraft":{},"uiFoundation.messageList.sendFailed":{},"u\
iFoundation.messageList.sendSending":{},"uiFoundation.messageList.sendSent":{},"uiFoundation.messageList.sendUnknown":{},"uiFoundation.messageList.sizeUnavailab\
le":{},"uiFoundation.messageList.unknownSendState":{},"uiFoundation.meter.unavailable":{},"uiFoundation.meterGroup.availableForLabel":{label:["string"]},"uiFoun\
dation.meterGroup.unavailableCount":{count:["number"]},"uiFoundation.multiSelect.clearSelection":{},"uiFoundation.multiSelect.deselectForLabel":{label:["string"]},
"uiFoundation.multiSelect.noMatchingSuggestions":{},"uiFoundation.multiSelect.options":{},"uiFoundation.multiSelect.required":{},"uiFoundation.multiSelect.searc\
hSuggestionsForLabel":{label:["string"]},"uiFoundation.multiSelect.selectAllShown":{},"uiFoundation.multiSelect.selectedCount":{count:["number"]},"uiFoundation.\
multiSelect.selectedCountWithLimit":{count:["number"],limit:["number"]},"uiFoundation.notificationCenter.allCategories":{},"uiFoundation.notificationCenter.allS\
tatuses":{},"uiFoundation.notificationCenter.categoryFilter":{},"uiFoundation.notificationCenter.delete":{},"uiFoundation.notificationCenter.deleteLabel":{title:[
"string"]},"uiFoundation.notificationCenter.empty":{},"uiFoundation.notificationCenter.loading":{},"uiFoundation.notificationCenter.loadMore":{},"uiFoundation.n\
otificationCenter.markRead":{},"uiFoundation.notificationCenter.markReadLabel":{title:["string"]},"uiFoundation.notificationCenter.markUnread":{},"uiFoundation.\
notificationCenter.markUnreadLabel":{title:["string"]},"uiFoundation.notificationCenter.read":{},"uiFoundation.notificationCenter.retry":{},"uiFoundation.notifi\
cationCenter.status":{visible:["number"],unread:["number"],loading:["string","null"]},"uiFoundation.notificationCenter.statusFilter":{},"uiFoundation.notificati\
onCenter.unread":{},"uiFoundation.numberInput.checkTheNumberLocaleSettings":{},"uiFoundation.numberInput.checkTheNumberRangeSettings":{},"uiFoundation.numberInp\
ut.enterAPositiveStepSize":{},"uiFoundation.numberInput.enterAWholeNumberOfDecimalPlacesFrom0To100":{},"uiFoundation.numberInput.formattedNumber":{value:["strin\
g"]},"uiFoundation.numberInput.formattedNumberWithUnit":{value:["string"],unit:["string"]},"uiFoundation.numericField.invalidIncrement":{step:["number"]},"uiFou\
ndation.numericField.invalidRangeOrder":{},"uiFoundation.numericField.numericValueRequired":{},"uiFoundation.numericField.rangeEndpointsRequired":{},"uiFoundati\
on.numericField.valueOutsideRange":{min:["number"],max:["number"]},"uiFoundation.numericFieldControl.checkTheMinimumMaximumAndPositiveStepSize":{},"uiFoundation\
.numericFieldControl.checkTheValue":{},"uiFoundation.numericFieldControl.useUniqueValuesWithinTheRangeForTickMarks":{},"uiFoundation.organizationChart.childOrga\
nizationsHaveNotBeenLoadedPassTheLoadedHierarchyFromTheApp":{},"uiFoundation.organizationChart.collapseChildOrganizations":{},"uiFoundation.organizationChart.co\
llapseLabel":{label:["string"]},"uiFoundation.organizationChart.expandChildOrganizations":{},"uiFoundation.organizationChart.expandLabel":{label:["string"]},"ui\
Foundation.organizationChart.suborganizationsForLabel":{label:["string"]},"uiFoundation.organizationChart.thereAreNoOrganizationItems":{},"uiFoundation.otpInput\
.alphanumericLength":{count:["number"],total:["number"]},"uiFoundation.oTPInput.checkTheRequiredLengthAndCharacterType":{},"uiFoundation.oTPInput.enterALengthFr\
om1To64Characters":{},"uiFoundation.otpInput.numericLength":{count:["number"],total:["number"]},"uiFoundation.pageFrame.sidebarLabel":{},"uiFoundation.paginatio\
n.chooseAPage":{},"uiFoundation.pagination.first":{},"uiFoundation.pagination.firstPage":{},"uiFoundation.pagination.itemsCount":{count:["number"]},"uiFoundatio\
n.pagination.itemsPerPage":{},"uiFoundation.pagination.last":{},"uiFoundation.pagination.lastPage":{},"uiFoundation.pagination.next":{},"uiFoundation.pagination\
.nextPage":{},"uiFoundation.pagination.noPages":{},"uiFoundation.pagination.pageInformationIsUnavailable":{},"uiFoundation.pagination.pageProgress":{page:["numb\
er"],total:["number"]},"uiFoundation.pagination.previous":{},"uiFoundation.pagination.previousPage":{},"uiFoundation.panel.collapse":{},"uiFoundation.panel.expa\
nd":{},"uiFoundation.passwordInput.hide":{},"uiFoundation.passwordInput.hidePassword":{},"uiFoundation.passwordInput.show":{},"uiFoundation.passwordInput.showPa\
ssword":{},"uiFoundation.passwordInput.strengthMedium":{},"uiFoundation.passwordInput.strengthStrong":{},"uiFoundation.passwordInput.strengthWeak":{},"uiFoundat\
ion.passwordInput.unrated":{},"uiFoundation.pDFViewer.downloadPDF":{},"uiFoundation.pDFViewer.loadingPDF":{},"uiFoundation.pDFViewer.nextPage":{},"uiFoundation.\
pDFViewer.page":{},"uiFoundation.pDFViewer.pageDisplayed":{},"uiFoundation.pdfViewer.pageInputRange":{pages:["number"]},"uiFoundation.pdfViewer.pagePreviewLabel":{
label:["string"],page:["number"]},"uiFoundation.pDFViewer.pageText":{},"uiFoundation.pDFViewer.pageViewForLabel":{label:["string"]},"uiFoundation.pDFViewer.pDFL\
oaded":{},"uiFoundation.pDFViewer.previousPage":{},"uiFoundation.pDFViewer.reloadPDF":{},"uiFoundation.pDFViewer.renderingPage":{},"uiFoundation.pDFViewer.selec\
tAPDF":{},"uiFoundation.pDFViewer.thePDFDownloadHasStarted":{},"uiFoundation.pDFViewer.theTextOnThisPageIsUnavailableDownloadTheOriginalPDFToReviewIt":{},"uiFou\
ndation.pDFViewer.unableToDisplayThisPageTryAnotherPageOrZoomLevel":{},"uiFoundation.pDFViewer.unableToDownloadThePDFTryAgain":{},"uiFoundation.pDFViewer.unable\
ToLoadThePDFCheckTheSourceAndHowTheWorkerAndSupportingFilesAreServedThenTryAga":{},"uiFoundation.pDFViewer.zoom":{},"uiFoundation.popover.close":{},"uiFoundatio\
n.popover.working":{},"uiFoundation.progressBar.description":{value:["number"],total:["number"],percent:["number"]},"uiFoundation.progressBar.indeterminate":{},
"uiFoundation.qRCode.unableToCreateAQRCodeWithThisContentAndSizeCheckTheContentOrSize":{},"uiFoundation.radioGroup.optional":{},"uiFoundation.radioGroup.require\
d":{},"uiFoundation.rangeSlider.endValue":{},"uiFoundation.rangeSlider.required":{},"uiFoundation.rangeSlider.startValue":{},"uiFoundation.rangeSlider.tickMarks":{},
"uiFoundation.rating.checkTheRating":{},"uiFoundation.rating.chooseARating":{},"uiFoundation.rating.clearRating":{},"uiFoundation.rating.required":{},"uiFoundat\
ion.rating.setTheRatingCountToAWholeNumberBetween1And20AndProvideALabelForClearingTheRating":{},"uiFoundation.rating.unrated":{},"uiFoundation.rating.valueOutOf\
Total":{value:["number"],total:["number"]},"uiFoundation.readMore.collapse":{},"uiFoundation.readMore.showFullText":{},"uiFoundation.resultState.detailsLabel":{},
"uiFoundation.richTextEditor.checkTheDocumentFormatOrURLTheOriginalContentHasBeenKept":{},"uiFoundation.richTextEditor.couldNotDisplayTheDocumentTheOriginalCont\
entHasBeenKept":{},"uiFoundation.richTextEditor.enterAnHTTPHTTPSOrMailtoURL":{},"uiFoundation.richTextEditor.enterAnHTTPOrHTTPSImageURLAndAlternativeText":{},"u\
iFoundation.richTextEditor.formattingForLabel":{label:["string"]},"uiFoundation.richTextEditor.imageAlternativeText":{},"uiFoundation.richTextEditor.linkOrImage\
URL":{},"uiFoundation.richTextEditor.preparingTheEditor":{},"uiFoundation.richTextEditor.selectTheTextToLink":{},"uiFoundation.richTextEditor.toolbarBold":{},"u\
iFoundation.richTextEditor.toolbarCode":{},"uiFoundation.richTextEditor.toolbarHeading":{},"uiFoundation.richTextEditor.toolbarImage":{},"uiFoundation.richTextE\
ditor.toolbarItalic":{},"uiFoundation.richTextEditor.toolbarLink":{},"uiFoundation.richTextEditor.toolbarParagraph":{},"uiFoundation.richTextEditor.toolbarRedo":{},
"uiFoundation.richTextEditor.toolbarUndo":{},"uiFoundation.scheduler.busy":{},"uiFoundation.scheduler.closeDraft":{},"uiFoundation.scheduler.confirmTime":{},"ui\
Foundation.scheduler.continuingEvent":{title:["string"]},"uiFoundation.scheduler.day":{},"uiFoundation.scheduler.destination":{title:["string"]},"uiFoundation.s\
cheduler.destinationResources":{},"uiFoundation.scheduler.destinationZone":{},"uiFoundation.scheduler.disabled":{},"uiFoundation.scheduler.disabledDestination":{
label:["string"]},"uiFoundation.scheduler.displayDate":{},"uiFoundation.scheduler.displaySummary":{zone:["string"],to:["string"],start:["string"],end:["string"],
count:["number"],from:["string"]},"uiFoundation.scheduler.earlierTime":{},"uiFoundation.scheduler.editDestination":{},"uiFoundation.scheduler.editEvent":{title:[
"string"]},"uiFoundation.scheduler.empty":{},"uiFoundation.scheduler.endPreview":{},"uiFoundation.scheduler.endRepeatedTime":{},"uiFoundation.scheduler.eventCou\
nt":{count:["number"]},"uiFoundation.scheduler.eventLocked":{},"uiFoundation.scheduler.hideUnassigned":{},"uiFoundation.scheduler.incomplete":{},"uiFoundation.s\
cheduler.invalidEventOrder":{},"uiFoundation.scheduler.invalidEventResources":{},"uiFoundation.scheduler.invalidEventTimestamp":{},"uiFoundation.scheduler.inval\
idLocaleOrZone":{},"uiFoundation.scheduler.invalidMoveDisambiguation":{},"uiFoundation.scheduler.invalidMoveResources":{},"uiFoundation.scheduler.invalidMoveTim\
estamps":{},"uiFoundation.scheduler.invalidMoveZone":{},"uiFoundation.scheduler.invalidTimeBand":{},"uiFoundation.scheduler.invalidViewSettings":{},"uiFoundatio\
n.scheduler.jumpToDate":{},"uiFoundation.scheduler.laterTime":{},"uiFoundation.scheduler.list":{},"uiFoundation.scheduler.localeAndZoneRequired":{},"uiFoundatio\
n.scheduler.localEnd":{},"uiFoundation.scheduler.localStart":{},"uiFoundation.scheduler.month":{},"uiFoundation.scheduler.moveForm":{title:["string"]},"uiFounda\
tion.scheduler.moveInstructions":{},"uiFoundation.scheduler.moveValidationHelp":{},"uiFoundation.scheduler.moveZoneRequired":{},"uiFoundation.scheduler.multiDay\
Event":{start:["string"],end:["string"]},"uiFoundation.scheduler.nextPeriod":{},"uiFoundation.scheduler.noEvents":{},"uiFoundation.scheduler.offsetTransition":{},
"uiFoundation.scheduler.previousPeriod":{},"uiFoundation.scheduler.readonly":{},"uiFoundation.scheduler.repeatedTimeHelp":{},"uiFoundation.scheduler.requestMove":{},
"uiFoundation.scheduler.resetDraft":{},"uiFoundation.scheduler.showAllResources":{},"uiFoundation.scheduler.showUnassigned":{},"uiFoundation.scheduler.startPrev\
iew":{},"uiFoundation.scheduler.startRepeatedTime":{},"uiFoundation.scheduler.unassigned":{},"uiFoundation.scheduler.unknownResource":{id:["string"]},"uiFoundat\
ion.scheduler.view":{},"uiFoundation.scheduler.viewLabel":{label:["string"]},"uiFoundation.scheduler.visibleResources":{},"uiFoundation.scheduler.week":{},"uiFo\
undation.schedulerController.checkingTheMoveResult":{},"uiFoundation.schedulerController.checkTheIncompleteLocalDateAndTime":{},"uiFoundation.schedulerControlle\
r.theAppReportedThatTheMoveIsComplete":{},"uiFoundation.schedulerController.theAppReportedThatTheMoveIsCompleteCheckTheLatestSchedule":{},"uiFoundation.schedule\
rController.theEventChangedElsewhereYourInputHasBeenKeptRestoreTheCurrentEventDetailsOrReviewYourC":{},"uiFoundation.schedulerController.theMoveFormWasReset":{},
"uiFoundation.schedulerController.theMoveRequestExpiredYourInputIsStillAvailable":{},"uiFoundation.schedulerController.thisMoveIsUnavailableYourInputIsStillAvai\
lable":{},"uiFoundation.schedulerController.unableToMoveYourInputIsStillAvailable":{},"uiFoundation.schedulerController.unableToVerifyWhetherTheMoveIsAllowedYou\
rInputIsStillAvailable":{},"uiFoundation.searchInput.clear":{},"uiFoundation.searchInput.clearSearchText":{},"uiFoundation.searchInput.loadingSuggestions":{},"u\
iFoundation.searchInput.search":{},"uiFoundation.searchPanel.clearSearch":{},"uiFoundation.searchPanel.nameForSavedFilters":{},"uiFoundation.searchPanel.saveCri\
teria":{},"uiFoundation.searchPanel.savedFilters":{},"uiFoundation.searchPanel.searchAllColumns":{},"uiFoundation.searchPanel.searchCriteria":{},"uiFoundation.s\
earchPanel.selectAnOption":{},"uiFoundation.segmentedControl.requiredLegend":{label:["string"]},"uiFoundation.select.noSelection":{},"uiFoundation.sideNav.colla\
pse":{},"uiFoundation.sideNav.collapseDestination":{},"uiFoundation.sideNav.expand":{},"uiFoundation.sideNav.expandDestination":{},"uiFoundation.sideNav.openFor\
Label":{label:["string"]},"uiFoundation.slider.tickMarks":{},"uiFoundation.snackbar.dismiss":{},"uiFoundation.snackbar.dismissLabel":{message:["string"]},"uiFou\
ndation.sortableList.chooseNewPositionForLabel":{label:["string"]},"uiFoundation.sortableList.choosePositionForItem":{label:["string"]},"uiFoundation.sortableLi\
st.move":{},"uiFoundation.sortableList.moveBack":{},"uiFoundation.sortableList.moveBackwardLabel":{label:["string"]},"uiFoundation.sortableList.moveCanceled":{},
"uiFoundation.sortableList.moveCanceledAfterLeavingTheViewport":{},"uiFoundation.sortableList.moveCanceledLiftYourFingerToFinish":{},"uiFoundation.sortableList.\
moveDownForSortableList":{},"uiFoundation.sortableList.moveDownLabel":{label:["string"]},"uiFoundation.sortableList.movedToPosition":{label:["string"],position:[
"number"]},"uiFoundation.sortableList.moveEarlierLabel":{label:["string"]},"uiFoundation.sortableList.moveUpForSortableList":{},"uiFoundation.sortableList.moveU\
pLabel":{label:["string"]},"uiFoundation.sortableList.movingPressEscapeToCancelOrLiftYourFingerToFinish":{},"uiFoundation.sortableList.previous":{},"uiFoundatio\
n.sortableList.proposedItemPosition":{label:["string"],position:["number"]},"uiFoundation.sortableList.provideAnIDAndDescriptionForTheReorderableList":{},"uiFou\
ndation.sortableList.theListChangedSoTheMoveWasCanceled":{},"uiFoundation.sortableList.theListChangedSoTheMoveWasCanceledForSortableList":{},"uiFoundation.sorta\
bleList.theListChangedSoTheMoveWasCanceledLiftYourFingerToFinish":{},"uiFoundation.sortableList.thePositionStayedTheSame":{},"uiFoundation.sortableList.thereAre\
NoItemsToMove":{},"uiFoundation.sortableList.useTheArrowKeysToAdjustTheProposedPositionEnterToConfirmAndEscapeToCancel":{},"uiFoundation.sortableList.useTheMove\
ButtonsToChangePositionActivateTheHandleToChooseAPreviewPositionWithTheKeyboa":{},"uiFoundation.sparkline.compactTrendChart":{},"uiFoundation.sparkline.comparis\
onUnavailable":{},"uiFoundation.sparkline.delta":{delta:["string"]},"uiFoundation.sparkline.legend":{},"uiFoundation.sparkline.missingCount":{count:["number"]},
"uiFoundation.specialistEditorControl.edit":{},"uiFoundation.splitButton.menuLabel":{},"uiFoundation.splitter.collapse":{},"uiFoundation.splitter.collapsed":{},
"uiFoundation.splitter.expandForLabel":{label:["string"]},"uiFoundation.splitter.expandForSplitter":{},"uiFoundation.splitter.shrinkForLabel":{label:["string"]},
"uiFoundation.spreadsheet.anExternalUpdateConflictsWithYourEditsReviewTheChangesBeforeConfirming":{},"uiFoundation.spreadsheet.blank":{},"uiFoundation.spreadshe\
et.calculated":{},"uiFoundation.spreadsheet.calculatingFormulas":{},"uiFoundation.spreadsheet.calculationFailed":{},"uiFoundation.spreadsheet.calculationPrepara\
tionTimedOut":{},"uiFoundation.spreadsheet.calculationStartFailed":{},"uiFoundation.spreadsheet.calculationTimedOut":{},"uiFoundation.spreadsheet.calculationUnc\
onfirmed":{},"uiFoundation.spreadsheet.cellForLabel":{label:["string"]},"uiFoundation.spreadsheet.cellLimit":{},"uiFoundation.spreadsheet.checkTheNumberOfPinned\
RowsAndColumns":{},"uiFoundation.spreadsheet.csvSizeLimit":{},"uiFoundation.spreadsheet.cSVToImport":{},"uiFoundation.spreadsheet.csvUnclosedQuote":{},"uiFounda\
tion.spreadsheet.csvUnexpectedText":{},"uiFoundation.spreadsheet.exportCSV":{},"uiFoundation.spreadsheet.exportJSONWithFormulas":{},"uiFoundation.spreadsheet.im\
portCSV":{},"uiFoundation.spreadsheet.invalidCalculationTimeout":{},"uiFoundation.spreadsheet.invalidCell":{},"uiFoundation.spreadsheet.retryFormulaCalculation":{},
"uiFoundation.spreadsheet.reviewTheExternalChangesYourInputIsStillAvailable":{},"uiFoundation.spreadsheet.row":{},"uiFoundation.spreadsheet.rowLimit":{},"uiFoun\
dation.spreadsheet.selectionSummary":{address:["string"],value:["string"]},"uiFoundation.spreadsheet.selectionWithDraft":{address:["string"],value:["string"],draft:[
"string"]},"uiFoundation.spreadsheet.spreadsheet":{},"uiFoundation.spreadsheet.unableToImportTheCSVFile":{},"uiFoundation.spreadsheet.unevenRows":{},"uiFoundati\
on.spreadsheet.useTheArrowKeysToSelectCellsPressEnterOrF2ToEditEnterToRequestTheChangeAndEscapeTo":{},"uiFoundation.statistic.change":{},"uiFoundation.statistic\
.comparisonUnavailable":{},"uiFoundation.statistic.unavailable":{},"uiFoundation.table.booleanFalse":{},"uiFoundation.table.booleanTrue":{},"uiFoundation.table.\
columnRequired":{},"uiFoundation.table.invalidColumns":{},"uiFoundation.table.invalidColumnWidthBounds":{},"uiFoundation.table.invalidPageSettings":{},"uiFounda\
tion.table.invalidRowKeys":{},"uiFoundation.table.invalidSavedWidths":{},"uiFoundation.tableContainer.checkTheTableRegionDescriptionViewportSizeAndScrollPositio\
n":{},"uiFoundation.tableControls.moveColumnEarlierLabel":{column:["string"]},"uiFoundation.tableControls.moveColumnLaterLabel":{column:["string"]},"uiFoundatio\
n.tableControls.moveEarlier":{},"uiFoundation.tableControls.moveLater":{},"uiFoundation.tableEdit.booleanRequired":{},"uiFoundation.tableEdit.draftValidationFai\
led":{},"uiFoundation.tableEdit.invalidEditableColumns":{},"uiFoundation.tableEdit.invalidEditBounds":{},"uiFoundation.tableEdit.missingOriginalValue":{},"uiFou\
ndation.tableEdit.numberRequired":{},"uiFoundation.tableEdit.optionRequired":{},"uiFoundation.tableEdit.outOfRange":{},"uiFoundation.tableEdit.rowKeyImmutable":{},
"uiFoundation.tableEdit.unreadableDraft":{},"uiFoundation.tableEdit.validDateRequired":{},"uiFoundation.tableEdit.valueRequired":{},"uiFoundation.tableEditors.c\
ancel":{},"uiFoundation.tableEditors.checkingWhetherTheChangesWereSavedYourInputHasBeenKept":{},"uiFoundation.tableEditors.dateEntered":{},"uiFoundation.tableEd\
itors.no":{},"uiFoundation.tableEditors.noInput":{},"uiFoundation.tableEditors.required":{},"uiFoundation.tableEditors.save":{},"uiFoundation.tableEditors.yes":{},
"uiFoundation.tableEditorSession.checkTheEditorIDDescriptionAndColumnSettings":{},"uiFoundation.tableEditorSession.edit":{},"uiFoundation.tableEditorSession.the\
OriginalValueOrEditedColumnChangedReviewYourInputBeforeSaving":{},"uiFoundation.tableEditorSession.thereAreNoEditableColumns":{},"uiFoundation.tableEditorSessio\
n.unavailable":{},"uiFoundation.tableHeader.invalidGroupHierarchy":{},"uiFoundation.tableHeader.invalidGroups":{},"uiFoundation.tableHeader.unknownOrDuplicateCo\
lumn":{},"uiFoundation.tableOperator.after":{},"uiFoundation.tableOperator.atLeast":{},"uiFoundation.tableOperator.atMost":{},"uiFoundation.tableOperator.before":{},
"uiFoundation.tableOperator.contains":{},"uiFoundation.tableOperator.equal":{},"uiFoundation.tableOperator.missing":{},"uiFoundation.tableOperator.startsWith":{},
"uiFoundation.tableOutput.csvFilenameRequired":{},"uiFoundation.tableOutput.printFrameClosed":{},"uiFoundation.tableOutput.printFrameTitle":{title:["string"]},"\
uiFoundation.tableOutput.printFrameUnavailable":{},"uiFoundation.tableOutput.printTitleRequired":{},"uiFoundation.tablePaste.invalidCell":{row:["number"],column:[
"string"],message:["string"]},"uiFoundation.tablePaste.rangeOutsideTable":{},"uiFoundation.tablePaste.readonlyCell":{row:["number"],column:["string"]},"uiFounda\
tion.tableToolbar.allReceivedRows":{},"uiFoundation.tableToolbar.bulkActionCount":{label:["string"],count:["number"]},"uiFoundation.tableToolbar.clearSearch":{},
"uiFoundation.tableToolbar.copyTable":{},"uiFoundation.tableToolbar.exportCSV":{},"uiFoundation.tableToolbar.exportScope":{},"uiFoundation.tableToolbar.loadedSe\
archResults":{},"uiFoundation.tableToolbar.loadedSelectedRows":{},"uiFoundation.tableToolbar.pageShown":{},"uiFoundation.tableToolbar.printTable":{},"uiFoundati\
on.tableToolbar.searchAllColumns":{},"uiFoundation.tableToolbar.tableActions":{},"uiFoundation.tabs.closeSelectedTab":{},"uiFoundation.tabs.moveSelectedTabEarli\
er":{},"uiFoundation.tabs.moveSelectedTabLater":{},"uiFoundation.tabs.selectedTabActionsLabel":{label:["string"]},"uiFoundation.tag.removeForLabel":{label:["str\
ing"]},"uiFoundation.tag.working":{},"uiFoundation.tagInput.add":{},"uiFoundation.tagInput.addTheCurrentItemOrClearTheField":{},"uiFoundation.tagInput.chooseAnI\
temFromTheSuggestions":{},"uiFoundation.tagInput.enterAWholeNumberOfZeroOrGreaterForTheMaximumCount":{},"uiFoundation.tagInput.enteredCount":{count:["number"]},
"uiFoundation.tagInput.enteredCountWithLimit":{count:["number"],limit:["number"]},"uiFoundation.tagInput.enteredValuesForLabel":{label:["string"]},"uiFoundation\
.tagInput.removeForStructuredInput":{},"uiFoundation.tagInput.removeValue":{value:["string"],position:["number"]},"uiFoundation.tagInput.reviewTheDuplicateItems":{},
"uiFoundation.tagInput.reviewTheItemsThatAreMissingFromTheSuggestions":{},"uiFoundation.tagInput.theMaximumNumberOfItemsHasBeenReached":{},"uiFoundation.tagInpu\
t.thisItemHasAlreadyBeenAdded":{},"uiFoundation.tagInput.tooManyItemsRemoveSomeToContinue":{},"uiFoundation.textarea.characterCount":{count:["number"]},"uiFound\
ation.textarea.characterCountWithLimit":{count:["number"],limit:["number"]},"uiFoundation.textInput.characterCount":{count:["number"]},"uiFoundation.textInput.c\
haracterCountWithLimit":{count:["number"],limit:["number"]},"uiFoundation.textInput.clearForLabel":{label:["string"]},"uiFoundation.textInput.clearForTextInput":{},
"uiFoundation.timeline.allItemsAreDisplayed":{},"uiFoundation.timeline.checkTheCalendarDateTimeAndOffset":{},"uiFoundation.timeline.checkTheDateAndTimeLocaleTim\
eZone":{},"uiFoundation.timeline.checkTheDateAndTimeValue":{},"uiFoundation.timeline.checkTheTypeValue":{},"uiFoundation.timeline.couldNotDisplayTheDateAndTime":{},
"uiFoundation.timeline.detailsForLabel":{label:["string"]},"uiFoundation.timeline.loading":{},"uiFoundation.timeline.loadMoreForLabel":{label:["string"]},"uiFou\
ndation.timeline.provideADescriptiveStringForTheTypeThe":{},"uiFoundation.timeline.provideAUniqueCurrentItemKeyForEachExpandedDetail":{},"uiFoundation.timeline.\
provideAValidDateAndTimeTheOriginal":{},"uiFoundation.timeline.provideOneItemTemplateAndOneDetailTemplateForTheTimeline":{},"uiFoundation.timeline.showDetails":{},
"uiFoundation.timeline.specifyTheDateAndTimeLocaleAndTime":{},"uiFoundation.timeline.theDateAndTimeHaveNotBeenLoaded":{},"uiFoundation.timeline.theTypeHasNotBee\
nLoaded":{},"uiFoundation.timeline.useAnIsoDateTimeStringWithA":{},"uiFoundation.toolbar.moreActions":{},"uiFoundation.tour.back":{},"uiFoundation.tour.closeTou\
r":{},"uiFoundation.tour.finishTour":{},"uiFoundation.tour.next":{},"uiFoundation.transferList.addForLabel":{label:["string"]},"uiFoundation.transferList.addFor\
TransferList":{},"uiFoundation.transferList.addInBulk":{},"uiFoundation.transferList.additionLimit":{limit:["number"]},"uiFoundation.transferList.availableItems":{},
"uiFoundation.transferList.checkTheItemsToMoveAndTheirDestination":{},"uiFoundation.transferList.checkTheItemsToMoveAndTheState":{},"uiFoundation.transferList.c\
heckTheSearchLanguage":{},"uiFoundation.transferList.chooseNewPositionForLabel":{label:["string"]},"uiFoundation.transferList.choosingItemDestination":{label:["\
string"]},"uiFoundation.transferList.couldNotDisplayTheValueAsTextResetTheFormToRecover":{},"uiFoundation.transferList.couldNotReadTheOptionKeysTheValue":{},"ui\
Foundation.transferList.couldNotReadTheStateOfTheAvailable":{},"uiFoundation.transferList.couldNotVerifyWhetherReorderingIsAllowedThe":{},"uiFoundation.transfer\
List.couldNotVerifyWhetherTheMoveIsAllowed":{},"uiFoundation.transferList.currentSelectionLimit":{limit:["number"]},"uiFoundation.transferList.itemsAddedCount":{
count:["number"]},"uiFoundation.transferList.itemsRemovedCount":{count:["number"]},"uiFoundation.transferList.keptValue":{},"uiFoundation.transferList.lockedIte\
m":{label:["string"]},"uiFoundation.transferList.move":{},"uiFoundation.transferList.moveAllCheckedItemsInViewAtOnceTheMoveHandleAndTheAddRemoveUpAndDownButtons\
AlsoWo":{},"uiFoundation.transferList.moveCanceled":{},"uiFoundation.transferList.moveCanceledAfterLeavingTheViewport":{},"uiFoundation.transferList.movedLabelT\
oPositionPosition":{label:["string"],position:["number"]},"uiFoundation.transferList.moveDownForLabel":{label:["string"]},"uiFoundation.transferList.moveDownFor\
TransferList":{},"uiFoundation.transferList.moveUpForLabel":{label:["string"]},"uiFoundation.transferList.moveUpForTransferList":{},"uiFoundation.transferList.m\
ovingPressEscapeToCancelOrLiftYourFingerToFinish":{},"uiFoundation.transferList.noMatchingOptions":{},"uiFoundation.transferList.noMatchingSelectedItems":{},"ui\
Foundation.transferList.proposedDestinationLabelPositionPositionPressEnterToConfirm":{label:["string"],position:["number"]},"uiFoundation.transferList.proposedD\
estinationLabelPressEnterToConfirm":{label:["string"]},"uiFoundation.transferList.provideAnIDAndDescriptionForTheTransferList":{},"uiFoundation.transferList.rem\
oveForLabel":{label:["string"]},"uiFoundation.transferList.removeForTransferList":{},"uiFoundation.transferList.removeInBulk":{},"uiFoundation.transferList.requ\
iredLabel":{label:["string"]},"uiFoundation.transferList.searchOptions":{},"uiFoundation.transferList.searchSelectedItems":{},"uiFoundation.transferList.selectA\
llAvailableOptionsShown":{},"uiFoundation.transferList.selectAllAvailableSelectedItemsShown":{},"uiFoundation.transferList.selectAnItem":{},"uiFoundation.transf\
erList.selectedCount":{count:["number"]},"uiFoundation.transferList.selectedForTransferList":{},"uiFoundation.transferList.shownCount":{count:["number"]},"uiFou\
ndation.transferList.theAvailableItemsChangedSoTheMoveDidNotGoThrough":{},"uiFoundation.transferList.theAvailableItemsChangedSoTheMoveWasCanceled":{},"uiFoundat\
ion.transferList.theAvailableItemsChangedSoTheMoveWasCanceledForTransferList":{},"uiFoundation.transferList.theAvailableItemsChangedSoTheOrderWasKept":{},"uiFou\
ndation.transferList.theCurrentSelectionContainsInvalidDuplicateOrUnavailable":{},"uiFoundation.transferList.theDestinationChangedChooseAPositionAgain":{},"uiFo\
undation.transferList.theItemsChangedSoTheMoveWasCanceled":{},"uiFoundation.transferList.thePositionStayedTheSame":{},"uiFoundation.transferList.thereAreNoOptio\
nsToAdd":{},"uiFoundation.transferList.thereAreNoSelectedItemsToDisplay":{},"uiFoundation.transferList.thisMoveIsNotAllowed":{},"uiFoundation.transferList.thisR\
eorderIsNotAllowed":{},"uiFoundation.transferList.useAnArrayOfKeysOrNullFor":{},"uiFoundation.transferList.useAPositiveIntegerForTheSelectionLimit":{},"uiFounda\
tion.transferList.useBooleanValuesForDisabledAndHiddenOptions":{},"uiFoundation.transferList.useLeftAndRightToChooseADestinationAndUpAndDownToPositionTheItemAmo\
ngTheSelectedItems":{},"uiFoundation.tree.childrenThatHaveYetToLoadAreExcludedFromSearch":{},"uiFoundation.tree.collapseLabel":{label:["string"]},"uiFoundation.\
tree.expandLabel":{label:["string"]},"uiFoundation.tree.itemsToCheck":{},"uiFoundation.tree.itemsToSelect":{},"uiFoundation.tree.loadingChildItemsForLabel":{label:[
"string"]},"uiFoundation.tree.noItems":{},"uiFoundation.tree.noMatchingItems":{},"uiFoundation.tree.retryForLabel":{label:["string"]},"uiFoundation.tree.selectK\
eyboardHint":{label:["string"]},"uiFoundation.tree.someChildrenHaveYetToLoadSoTheirSharedCheckboxStateCannotBeConfirmedExpandTheItemToCh":{},"uiFoundation.tree.\
toggleKeyboardHint":{label:["string"]},"uiFoundation.tree.useUpAndDownToMoveUseRightToExpandOrLeftToReturnToTheParent":{},"uiFoundation.treeGrid.branchError":{label:[
"string"],message:["string"]},"uiFoundation.treeGrid.checkTheIDsParentChildRelationshipsAndLoadedChildRows":{},"uiFoundation.treeGrid.loadingBranch":{label:["st\
ring"]},"uiFoundation.treeGrid.provideDataWithColumnsAndARowKeyForEachRowInTheHierarchy":{},"uiFoundation.treeGrid.retryBranch":{label:["string"]},"uiFoundation\
.treeGrid.someChildRowsHaveYetToLoadExpandTheRowToLoadThem":{},"uiFoundation.treeGrid.someRowsAreBeingEditedOrAreWaitingToSaveSaveOrCancelTheEditsToCollapseTheH\
ierarchy":{},"uiFoundation.treeSelect.aDisabledItemIsSelected":{},"uiFoundation.treeSelect.chooseForLabel":{label:["string"]},"uiFoundation.treeSelect.clearForL\
abel":{label:["string"]},"uiFoundation.treeSelect.clearForTreeSelect":{},"uiFoundation.treeSelect.deselectForLabel":{label:["string"]},"uiFoundation.treeSelect.\
doneSelecting":{},"uiFoundation.treeSelect.searchTheTreeForLabel":{label:["string"]},"uiFoundation.treeSelect.selectAnOption":{},"uiFoundation.treeSelect.select\
edCount":{count:["number"]},"uiFoundation.treeSelect.selectedItem":{},"uiFoundation.treeSelect.selectedItemsForLabel":{label:["string"]},"uiFoundation.treeSelec\
t.selectForLabel":{label:["string"]},"uiFoundation.treeSelect.selectionIsDisabled":{},"uiFoundation.treeSelect.selectionIsReadOnly":{},"uiFoundation.treeSelect.\
selectOnlyOneItemInSingleSelectMode":{},"uiFoundation.treeSelect.someChildrenOfTheSelectedNodesHaveYetToLoad":{},"uiFoundation.treeSelect.someSelectedItemsAreDu\
plicated":{},"uiFoundation.treeSelect.someSelectedItemsAreUnavailableOrHaveBeenDeletedReviewYourSelection":{},"uiFoundation.treeSelect.suggestionsForLabel":{label:[
"string"]},"uiFoundation.treeSelect.theSelectionContainsUnavailableItems":{},"uiFoundation.treeSelect.unavailableItemLabel":{value:["string"]},"uiFoundation.tre\
eSelect.working":{},"uiFoundation.uploadList.attachments":{},"uiFoundation.uploadList.cancel":{},"uiFoundation.uploadList.cancelUploadForLabel":{label:["string"]},
"uiFoundation.uploadList.checkingProgress":{},"uiFoundation.uploadList.itemsCount":{count:["number"]},"uiFoundation.uploadList.noFiles":{},"uiFoundation.uploadL\
ist.removeForFileUpload":{},"uiFoundation.uploadList.removeForLabel":{label:["string"]},"uiFoundation.uploadList.retryForFileUpload":{},"uiFoundation.uploadList\
.retryForLabel":{label:["string"]},"uiFoundation.uploadList.unknownFormat":{},"uiFoundation.uploadList.uploadProgressForLabel":{label:["string"]},"uiFoundation.\
uploadQueue.canceled":{},"uiFoundation.uploadQueue.couldNotVerifyTheResult":{},"uiFoundation.uploadQueue.failed":{},"uiFoundation.uploadQueue.queued":{},"uiFoun\
dation.uploadQueue.sending":{},"uiFoundation.uploadQueue.sent":{},"uiFoundation.virtualDataTable.captionWithCount":{caption:["string"],count:["number"]},"uiFoun\
dation.virtualDataTable.checkTheVirtualTableDescriptionRowHeightViewportHeightAndOverscan":{},"uiFoundation.virtualDataTable.noData":{},"uiFoundation.virtualDat\
aTable.preparingTheTableViewport":{},"uiFoundation.virtualDataTable.selectAllLoadedVisibleRows":{},"uiFoundation.virtualDataTable.selection":{},"uiFoundation.vi\
rtualDataTable.selectRowLabel":{row:["string"]},"uiFoundation.virtualDataTable.sortColumnLabel":{column:["string"]},"uiFoundation.virtualDataTable.unavailable":{},
"uiFoundation.virtualDataTable.viewportLabel":{caption:["string"]},"uiFoundation.virtualList.checkTheViewportRowHeightAndOverscanCount":{},"uiFoundation.virtual\
List.preparingTheViewport":{},"uiFoundation.virtualList.provideADescriptionForTheList":{},"uiFoundation.virtualList.thereAreNoItemsToDisplay":{},"uiFoundation.v\
irtualRadio.checkTheSelectedValueInTheVirtualRadio":{},"uiFoundation.virtualRadio.checkTheVirtualRadioGroupMembers":{},"uiFoundation.virtualRadio.checkTheVirtua\
lRadioGroupMembersAndRow":{},"uiFoundation.virtualRadio.checkTheVirtualRadioGroupNameFormAnd":{},"uiFoundation.virtualRadio.useAUniqueFormAndNameCombinationFor":{},
"uiFoundation.wizard.back":{},"uiFoundation.wizard.checkingWhetherYouCanContinue":{},"uiFoundation.wizard.finish":{},"uiFoundation.wizard.formSteps":{},"uiFound\
ation.wizard.next":{},"uiFoundation.wizard.stepCompleted":{},"uiFoundation.wizard.theConditionsForThisStepHaveChangedReviewItAgain":{},"uiFoundation.wizard.ther\
eAreNoAvailableSteps":{},"uiFoundation.yearPicker.formattedYear":{year:["number"]}};var ln=require("./i18n.cjs");function es(m){function i(a,u,l){return a instanceof Q.TmplAstElement&&a.name===u&&!a.inputs.length&&!a.outputs.length&&!a.references.
length&&a.attributes.length===Object.keys(l).length&&Object.entries(l).every(([g,c])=>a.attributes.some(y=>y.name===g&&y.value===c))}if(!i(m,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||m.children.length!==
1)return!1;let r=m.children[0];return i(r,":svg:path",{d:"m6 9 6 6 6-6"})&&!r.children.length}var mt=new Set(["node_modules",".git",".agents","dist","build","co\
verage","artifacts"]),ts=new Set([".ts",".html",".css",".scss"]),ue=Symbol("unknown"),$=(m,i)=>i===m||!I.default.relative(m,i).startsWith(".."+I.default.sep)&&I.default.
relative(m,i)!==".."&&!I.default.isAbsolute(I.default.relative(m,i)),Ze=(m,i)=>I.default.relative(m,i).split(I.default.sep).join("/");function Oe(m,i,r,a,u,l){let g=m.
text.slice(0,Math.max(0,m.offset)),c=g.split(`
`).length,y=g.length-g.lastIndexOf(`
`);return{file:m.file,line:c,column:y,rule:i,severity:r,message:a,suggestion:u,source:l??m.text.slice(m.offset).split(`
`)[0]??""}}var tt=new WeakSet,Fo=new WeakMap,Kn=new WeakMap;function bo(m){if(!m.dynamic&&m.values.length===1)return m.values[0];let i=m.dynamic?[...m.values,ue]:
m.values;return i.length?(tt.add(i),Fo.set(i,m),i):ue}function Wn(m){return m===ue?{values:[],dynamic:!0}:Array.isArray(m)&&tt.has(m)?Fo.get(m)??{values:ge(m).filter(
i=>i!==ue),dynamic:m.includes(ue)}:{values:[m],dynamic:!1}}function je(m){return m===ue?!0:Array.isArray(m)&&tt.has(m)?m.some(je):!!m}var Ne=m=>({values:m.flatMap(
i=>i.values),dynamic:m.some(i=>i.dynamic),fragments:m.some(i=>i.fragments),completeValues:m.flatMap(Ve)});function ge(m){return m.flatMap(i=>Array.isArray(i)&&tt.
has(i)?ge(i):[i])}function Ve(m){return ge(m.fragments?m.completeValues??[]:m.values)}function an(m,i,r){let a=ge(m.values).filter(y=>y!==ue),u=y=>r==="&&"?!!y:
r==="||"?!y:y==null,l=a.filter(y=>!u(y)),g=m.dynamic||a.some(u),c=Ne([{...m,values:l,completeValues:Ve(m).filter(y=>!u(y))},...g?[i()]:[]]);return{...c,dynamic:m.
dynamic||c.dynamic}}function So(m,i,r){let a=ge(m.values).filter(l=>l!==ue);return Ne([...m.dynamic||a.some(l=>!!l)?[i()]:[],...m.dynamic||a.some(l=>!l)?[r()]:[]])}
function Be(m){return m==null||["string","number","boolean"].includes(typeof m)}function zn(m,i){let r=[],a=!1;for(let g of ge(m.values))for(let c of ge(i.values)){
if(!Be(g)||!Be(c)){a=!0;continue}let y=typeof g=="string"||typeof c=="string"?String(g)+String(c):Number(g)+Number(c);typeof y=="number"&&!Number.isFinite(y)?a=
!0:r.push(y)}let u=m.dynamic||i.dynamic||a||!r.length||r.length>128,l=[];for(let g of Ve(m))for(let c of Ve(i))if(Be(g)&&Be(c)){let y=typeof g=="string"||typeof c==
"string"?String(g)+String(c):Number(g)+Number(c);(typeof y!="number"||Number.isFinite(y))&&l.push(y)}return u&&r.push(...m.values,...i.values),{values:r.slice(0,
128),dynamic:u,fragments:u,completeValues:l.slice(0,128)}}function fo(m){return t.default.isBinaryExpression(m)&&m.operatorToken.kind>=t.default.SyntaxKind.FirstAssignment&&
m.operatorToken.kind<=t.default.SyntaxKind.LastAssignment}function ns(m){return(t.default.isPrefixUnaryExpression(m)||t.default.isPostfixUnaryExpression(m))&&(m.
operator===t.default.SyntaxKind.PlusPlusToken||m.operator===t.default.SyntaxKind.MinusMinusToken)}function ie(m){if(m&&(t.default.isIdentifier(m)||t.default.isStringLiteralLike(
m)||t.default.isNumericLiteral(m)))return m.text}function Pe(m,i,r=new Set){if(r.has(m))return;if(r=new Set(r).add(m),t.default.isStringLiteralLike(m)||t.default.
isNumericLiteral(m))return m.text;if(t.default.isParenthesizedExpression(m)||t.default.isAsExpression(m)||t.default.isNonNullExpression(m)||t.default.isSatisfiesExpression(
m))return Pe(m.expression,i,r);if(t.default.isBinaryExpression(m)&&m.operatorToken.kind===t.default.SyntaxKind.PlusToken){let l=Pe(m.left,i,r),g=Pe(m.right,i,r);
return l!==void 0&&g!==void 0?l+g:void 0}let a=i?.getSymbolAtLocation(m);a&&a.flags&t.default.SymbolFlags.Alias&&(a=i?.getAliasedSymbol(a));let u=a?.valueDeclaration;
return u&&t.default.isVariableDeclaration(u)&&t.default.isVariableDeclarationList(u.parent)&&u.parent.flags&t.default.NodeFlags.Const&&u.initializer?Pe(u.initializer,
i,r):void 0}function pe(m,i){if(t.default.isPropertyAccessExpression(m))return{receiver:m.expression,name:m.name.text};if(t.default.isElementAccessExpression(m))
return{receiver:m.expression,name:m.argumentExpression?Pe(m.argumentExpression,i):void 0}}function et(m){return t.default.canHaveDecorators(m)?t.default.getDecorators(
m)??[]:[]}function vo(m,i){for(let r of i.statements){if(!t.default.isImportDeclaration(r)||!t.default.isStringLiteral(r.moduleSpecifier))continue;let a=r.importClause?.
namedBindings;if(a&&t.default.isNamedImports(a)&&t.default.isIdentifier(m)){let u=a.elements.find(l=>l.name.text===m.text);if(u)return{module:r.moduleSpecifier.
text,export:u.propertyName?.text??u.name.text}}if(a&&t.default.isNamespaceImport(a)&&t.default.isPropertyAccessExpression(m)&&t.default.isIdentifier(m.expression)&&
a.name.text===m.expression.text)return{module:r.moduleSpecifier.text,export:m.name.text}}}function we(m,i,r){let a=vo(m,i),u=a?.module==="@angular/core"?a.export:
void 0;if(u&&r){let l=t.default.isPropertyAccessExpression(m)?m.expression:m;r.getSymbolAtLocation(l)?.declarations?.some(c=>t.default.isImportSpecifier(c)||t.default.
isNamespaceImport(c)||t.default.isImportClause(c))||(u=void 0)}if(!u&&r){let l=r.getSymbolAtLocation(t.default.isPropertyAccessExpression(m)?m.name:m),g=new Set;
for(;l&&!g.has(l)&&g.size<32;){if(g.add(l),l.declarations?.some(c=>c.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){u=
l.name;break}for(let c of l.declarations??[]){let y=t.default.isImportSpecifier(c)?c.parent.parent.parent:t.default.isExportSpecifier(c)?c.parent.parent:void 0;
y&&(t.default.isImportDeclaration(y)||t.default.isExportDeclaration(y))&&y.moduleSpecifier&&t.default.isStringLiteral(y.moduleSpecifier)&&y.moduleSpecifier.text===
"@angular/core"&&(t.default.isImportSpecifier(c)||t.default.isExportSpecifier(c))&&(u=c.propertyName?.text??c.name.text)}if(u||!(l.flags&t.default.SymbolFlags.Alias))
break;l=r.getImmediateAliasedSymbol(l)}}return u}function xo(m,i,r){let a=we(m,i,r);if(a==="Component")return"component";if(a==="Directive")return"directive"}var mo=new WeakMap,
go=new Map([[Q.ASTWithSource,"ASTWithSource"],[Q.LiteralPrimitive,"LiteralPrimitive"],[Q.LiteralArray,"LiteralArray"],[Q.LiteralMap,"LiteralMap"],[Q.Conditional,
"Conditional"],[Q.Binary,"Binary"],[Q.PropertyRead,"PropertyRead"],[Q.Call,"Call"],[Q.Interpolation,"Interpolation"],[Q.PrefixNot,"PrefixNot"]]);function gt(m){
let i=mo.get(m);if(i)return i;i=[];function r(a){t.default.isClassDeclaration(a)&&i.push(a),t.default.forEachChild(a,r)}return r(m),mo.set(m,i),i}function ze(m,i){
for(let r of et(m)){if(!t.default.isCallExpression(r.expression))continue;let a=xo(r.expression.expression,m.getSourceFile(),i);if(a&&r.expression.arguments[0])
return{kind:a,expression:r.expression.arguments[0]}}}var un=class m{constructor(i,r=[],a=new Map,u=new Map,l=[],g=new Map){this.checker=i;this.libraries=r;this.
bindings=a;this.ranges=u;this.sources=l;this.builtinIntegrity=g}checker;libraries;bindings;ranges;sources;builtinIntegrity;referenceCache=new WeakMap;referenceState={
indexed:new Set,bySymbol:new Map};computedOwnerEscapeCache=new WeakMap;ownerExposure={indexed:!1,owners:new Set};methodReplacementState={indexed:!1,writes:[],byMethod:new WeakMap};symbol(i){
return t.default.isIdentifier(i)&&t.default.isShorthandPropertyAssignment(i.parent)&&i.parent.name===i?this.checker?.getShorthandAssignmentValueSymbol(i.parent):
this.checker?.getSymbolAtLocation(t.default.isPropertyAccessExpression(i)?i.name:i)}computedValue(i,r=new Set){if(!i||!t.default.isCallExpression(i)||we(i.expression,
i.getSourceFile(),this.checker)!=="computed")return{values:[],dynamic:!0};let a=i.arguments[0];return!a||!t.default.isArrowFunction(a)||a.parameters.length?{values:[],
dynamic:!0}:t.default.isBlock(a.body)?this.blockValue(a.body,r):this.evaluate(a.body,r)}fork(){let i=new m(this.checker,this.libraries,new Map(this.bindings),new Map(
[...this.ranges].map(([r,a])=>[r,{...a}])),this.sources,this.builtinIntegrity);return i.referenceCache=this.referenceCache,i.referenceState=this.referenceState,
i.computedOwnerEscapeCache=this.computedOwnerEscapeCache,i.ownerExposure=this.ownerExposure,i.methodReplacementState=this.methodReplacementState,i}unwrapped(i){
for(;t.default.isParenthesizedExpression(i)||t.default.isAsExpression(i)||t.default.isTypeAssertionExpression(i)||t.default.isNonNullExpression(i)||t.default.isSatisfiesExpression(
i);)i=i.expression;return i}standard(i,r){let a=this.symbol(i);return a?.name===r&&!!a.declarations?.some(u=>this.libraries.some(l=>$(l,u.getSourceFile().fileName)))}ownInstanceFieldWrite(i){
if(!t.default.isPropertyAccessExpression(i)||i.expression.kind!==t.default.SyntaxKind.ThisKeyword)return!1;let r=i;for(;r.parent&&!t.default.isClassDeclaration(
r.parent);)if(r=r.parent,t.default.isFunctionExpression(r)||t.default.isFunctionDeclaration(r))return!1;let a=r.parent;return!!a&&t.default.isClassDeclaration(a)&&
!a.heritageClauses?.length&&a.members.some(u=>t.default.isPropertyDeclaration(u)&&ie(u.name)===i.name.text)}unknownIntrinsicMember(i,r){if(!t.default.isElementAccessExpression(
i)||Pe(i.argumentExpression,this.checker)!==void 0)return!1;let a=this.unwrapped(i.expression),u=8;for(;t.default.isIdentifier(a)&&u-- >0;){let y=this.symbol(a)?.
valueDeclaration;if(!y||!t.default.isVariableDeclaration(y)||!y.initializer)break;a=this.unwrapped(y.initializer)}let l=this.checker?.getTypeAtLocation(a);if(r===
"Array"?t.default.isArrayLiteralExpression(a)||!!l&&!!this.checker?.isArrayType(l):t.default.isRegularExpressionLiteral(a)||l?.getSymbol()?.name==="RegExp")return!0;
let c=i;for(;(t.default.isParenthesizedExpression(c.parent)||t.default.isAsExpression(c.parent)||t.default.isNonNullExpression(c.parent))&&c.parent.expression===
c;)c=c.parent;return!!l&&!!(l.flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown))&&t.default.isCallExpression(c.parent)&&c.parent.arguments.includes(c)&&
!!pe(c.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(pe(c.parent.expression,this.checker).name??"")}builtinIntact(i){
let r=this.builtinIntegrity.get(i);if(r!==void 0)return r;let a=!0,u=l=>{if(!a||t.default.isTypeNode(l))return;t.default.isIdentifier(l)&&["Function","eval"].includes(
l.text)&&this.standard(l,l.text)&&(a=!1);let g=pe(l,this.checker);if(g?.name&&["constructor","eval","Function"].includes(g.name)&&(a=!1),t.default.isCallExpression(
l)){let c=pe(l.expression,this.checker);if(c?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(c.name)&&l.arguments[0]){let y=l.arguments[0],
k=8;for(;t.default.isIdentifier(y)&&k-- >0;){let b=this.symbol(y)?.valueDeclaration;if(!b||!t.default.isVariableDeclaration(b)||!b.initializer)break;y=this.unwrapped(
b.initializer)}this.unknownIntrinsicMember(y,i==="Array"?"Array":"RegExp")&&(a=!1)}}if(i==="Array"){let c=pe(l,this.checker),y=c?.name;if(y&&["includes","map","\
filter","some","every","find"].includes(y)&&this.written(this.accessUse(l))&&!this.ownInstanceFieldWrite(l)&&(a=!1),this.unknownIntrinsicMember(l,"Array")&&(a=!1),
y&&["constructor","__proto__","prototype"].includes(y)&&!(y==="prototype"&&c&&this.standard(c.receiver,"Object"))&&(a=!1),c&&this.standard(c.receiver,"Object")&&
(y===void 0||["getPrototypeOf","setPrototypeOf"].includes(y))&&(a=!1),y&&["getPrototypeOf","setPrototypeOf"].includes(y)&&(a=!1),t.default.isIdentifier(l)&&l.text===
"Object"&&this.standard(l,"Object")&&this.accessUse(l)===l&&(a=!1),t.default.isBindingElement(l)){let k=l.propertyName?t.default.isComputedPropertyName(l.propertyName)?
Pe(l.propertyName.expression,this.checker):ie(l.propertyName):ie(l.name);(k===void 0?l.propertyName&&t.default.isComputedPropertyName(l.propertyName):["construc\
tor","prototype","__proto__"].includes(k))&&(a=!1)}if(t.default.isIdentifier(l)&&l.text==="Reflect"&&this.standard(l,"Reflect")&&(a=!1),t.default.isCallExpression(
l)){let k=pe(l.expression,this.checker);if(k?.name==="defineProperty"&&this.standard(k.receiver,"Object")&&l.arguments[1]){let b=Pe(l.arguments[1],this.checker);
(b===void 0||["includes","map","filter","some","every","find"].includes(b))&&(a=!1)}}}if(t.default.isIdentifier(l)&&l.text===i&&this.standard(l,i)){let c=this.accessUse(
l),y=!!this.checker&&!!(this.checker.getTypeAtLocation(c).flags&(t.default.TypeFlags.NumberLike|t.default.TypeFlags.StringLike|t.default.TypeFlags.BooleanLike)),
k=t.default.isCallExpression(c.parent)&&c.parent.expression===c||t.default.isNewExpression(c.parent)&&c.parent.expression===c,b=t.default.isPropertyAccessExpression(
c)&&c.expression===l&&!!this.checker?.getTypeAtLocation(c).getCallSignatures().length,F=c.parent,C=i==="Number"&&c===l&&t.default.isCallExpression(F)&&F.arguments.
includes(c)&&t.default.isPropertyAccessExpression(F.expression)&&["map","filter","some","every","find"].includes(F.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(F.expression.expression))&&!!this.symbol(F.expression)?.declarations?.some(B=>this.libraries.some(ee=>$(ee,B.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(c)||!y&&!k&&!b&&!C)&&(a=!1)}t.default.forEachChild(l,u)};for(let l of this.sources)u(l);return this.builtinIntegrity.
set(i,a),a}nativeIntact(i){return this.builtinIntact(i)}hasOwnCall(i){return t.default.isCallExpression(i)&&t.default.isPropertyAccessExpression(i.expression)&&
i.expression.name.text==="hasOwn"&&this.standard(i.expression.expression,"Object")&&this.builtinIntact("Object")&&i.arguments.length===2}refine(i,r,a){if(i=this.
unwrapped(i),t.default.isPrefixUnaryExpression(i)&&i.operator===t.default.SyntaxKind.ExclamationToken){this.refine(i.operand,!r,a);return}if(t.default.isBinaryExpression(
i)&&(i.operatorToken.kind===t.default.SyntaxKind.BarBarToken&&!r||i.operatorToken.kind===t.default.SyntaxKind.AmpersandAmpersandToken&&r)){this.refine(i.left,r,
a),this.refine(i.right,r,a);return}if(t.default.isBinaryExpression(i)&&t.default.isTypeOfExpression(this.unwrapped(i.left))&&t.default.isStringLiteralLike(i.right)&&
i.right.text==="string"&&([t.default.SyntaxKind.EqualsEqualsEqualsToken,t.default.SyntaxKind.EqualsEqualsToken].includes(i.operatorToken.kind)&&r||[t.default.SyntaxKind.
ExclamationEqualsEqualsToken,t.default.SyntaxKind.ExclamationEqualsToken].includes(i.operatorToken.kind)&&!r)){let b=this.unwrapped(this.unwrapped(i.left).expression),
F=t.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;F&&(t.default.isParameter(F)||t.default.isVariableDeclaration(F))&&!this.references(F).some(
C=>this.written(this.accessUse(C)))&&this.ranges.set(F,{...this.ranges.get(F),string:!0})}let u,l,g,c=!1;if(r&&t.default.isCallExpression(i)&&t.default.isPropertyAccessExpression(
i.expression)&&i.expression.name.text==="isSafeInteger"&&this.standard(i.expression.expression,"Number")&&this.builtinIntact("Number")&&i.arguments.length===1&&
(u=i.arguments[0],c=!0),t.default.isBinaryExpression(i)){let b=i.operatorToken.kind,F=this.evaluate(i.right,a);if(!F.dynamic&&F.values.length===1&&typeof F.values[0]==
"number"){let C=F.values[0];u=i.left,r||(b={[t.default.SyntaxKind.LessThanToken]:t.default.SyntaxKind.GreaterThanEqualsToken,[t.default.SyntaxKind.LessThanEqualsToken]:t.default.
SyntaxKind.GreaterThanToken,[t.default.SyntaxKind.GreaterThanToken]:t.default.SyntaxKind.LessThanEqualsToken,[t.default.SyntaxKind.GreaterThanEqualsToken]:t.default.
SyntaxKind.LessThanToken}[b]??t.default.SyntaxKind.Unknown),b===t.default.SyntaxKind.LessThanToken?g=Math.ceil(C)-1:b===t.default.SyntaxKind.LessThanEqualsToken?
g=Math.floor(C):b===t.default.SyntaxKind.GreaterThanToken?l=Math.floor(C)+1:b===t.default.SyntaxKind.GreaterThanEqualsToken?l=Math.ceil(C):u=void 0}}if(u){let b=this.
unwrapped(u),F=t.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0;if(F&&(t.default.isParameter(F)||t.default.isVariableDeclaration(F))&&!this.references(
F).some(C=>this.written(this.accessUse(C)))){let C={...this.ranges.get(F)};if(c&&(C.integer=!0),l!==void 0&&(C.min=Math.max(C.min??-1/0,l)),g!==void 0&&(C.max=Math.
min(C.max??1/0,g)),this.ranges.set(F,C),C.integer&&Number.isSafeInteger(C.min)&&Number.isSafeInteger(C.max)&&C.max-C.min<128){let B=Array.from({length:Math.max(
0,C.max-C.min+1)},(M,N)=>C.min+N),ee=this.bindings.get(F);this.bindings.set(F,{values:ee&&!ee.dynamic?ee.values.filter(M=>B.includes(M)):B,dynamic:!1})}}}if(!r||
!t.default.isCallExpression(i))return;let y,k;if(t.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Ar\
ray")&&i.arguments.length===1){let b=this.evaluate(i.expression.expression,a);!b.dynamic&&b.values.every(F=>Array.isArray(F)&&!tt.has(F)&&F.every(C=>typeof C=="\
string"||typeof C=="number"))&&(y=i.arguments[0],k={values:b.values.flatMap(F=>F),dynamic:!1})}else if(this.hasOwnCall(i)){let b=this.evaluate(i.arguments[0],a),
F=this.unwrapped(i.arguments[1]),C=t.default.isIdentifier(F)?this.symbol(F)?.valueDeclaration:void 0,B=this.evaluate(F,a);(C&&this.ranges.get(C)?.string||!B.dynamic&&
B.values.length>0&&B.values.every(M=>typeof M=="string"))&&!b.dynamic&&b.values.every(M=>!!M&&typeof M=="object"&&!Array.isArray(M))&&(y=i.arguments[1],k={values:b.
values.flatMap(M=>Object.keys(M)),dynamic:!1})}if(y&&k){y=this.unwrapped(y);let b=t.default.isIdentifier(y)?this.symbol(y)?.valueDeclaration:void 0;if(b&&(t.default.
isParameter(b)||t.default.isVariableDeclaration(b))&&!this.references(b).some(F=>this.written(this.accessUse(F)))){let F=this.bindings.get(b);this.bindings.set(
b,F&&!F.dynamic?{values:F.values.filter(C=>k.values.includes(C)),dynamic:!1}:k)}}}blockValue(i,r){let a=[],u=256,l=(c,y)=>{let k=y;for(let b of c){let F=[];for(let C of k){
if(--u<0){a.push({values:[],dynamic:!0});continue}let B=C.evaluator,ee=co(b,i,this.checker);if(ee){let M=B.evaluate(ee.collection,r),N=M.values.filter(re=>Array.
isArray(re)&&!tt.has(re)),G=N.flat().filter(Be),te=!M.dynamic&&N.length===M.values.length&&N.length>0&&N.every(re=>re.length<=32&&re.every(Be)),J=B.evaluate(ee.
input,r),ne=J.dynamic?G:G.filter(re=>ge(J.values).some(Ee=>re===Ee));a.push({values:ne,dynamic:!te||C.uncertain}),F.push({...C,uncertain:C.uncertain||!te});continue}
if(t.default.isReturnStatement(b)){let M=b.expression?B.evaluate(b.expression,r):{values:[void 0],dynamic:!1};a.push({...M,dynamic:M.dynamic||C.uncertain})}else if(!t.default.
isThrowStatement(b))if(t.default.isBlock(b))F.push(...l(b.statements,[C]));else if(t.default.isIfStatement(b)){let M=B.evaluate(b.expression,r),N=ge(M.values).filter(
G=>G!==ue);for(let G of[!0,!1]){if(!M.dynamic&&!N.some(ne=>!!ne===G))continue;let te={evaluator:B.fork(),uncertain:C.uncertain};te.evaluator.refine(b.expression,
G,r);let J=G?b.thenStatement:b.elseStatement;F.push(...J?l(t.default.isBlock(J)?J.statements:[J],[te]):[te])}}else if(t.default.isVariableStatement(b)&&b.declarationList.
flags&t.default.NodeFlags.Const&&b.declarationList.declarations.every(M=>t.default.isIdentifier(M.name))){for(let M of b.declarationList.declarations)B.bindings.
set(M,B.declarationValue(M,r));F.push(C)}else{let M=N=>{t.default.isFunctionLike(N)||t.default.isClassDeclaration(N)||t.default.isClassExpression(N)||(t.default.
isReturnStatement(N)&&N.expression&&a.push({...B.evaluate(N.expression,r),dynamic:!0}),t.default.forEachChild(N,M))};M(b);for(let[N,G]of B.bindings)B.bindings.set(
N,{...G,dynamic:!0});F.push({evaluator:B,uncertain:!0})}}k=F}return k},g=l(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return g.length&&a.push({values:[
void 0],dynamic:g.some(c=>c.uncertain)}),a.length?Ne(a):{values:[],dynamic:!1}}argumentValue(i,r){let a=r.dynamic;for(let u of this.references(i)){let l=!1,g=u;
for(;g.parent&&g.parent!==i.parent;){if(g=g.parent,t.default.isTryStatement(g)||t.default.isFunctionLike(g)){l=!1;break}t.default.isThrowStatement(g)&&(l=!0)}if(!l&&
(this.written(this.accessUse(u))&&(a=!0),r.values.some(c=>!!c&&typeof c=="object"))){let c=u.parent;!(t.default.isPropertyAccessExpression(c)&&c.expression===u&&
["includes","join"].includes(c.name.text)&&t.default.isCallExpression(c.parent)&&c.parent.expression===c&&this.builtinIntact("Array")&&r.values.every(k=>Array.isArray(
k)&&k.every(b=>b===null||["string","number","boolean","undefined"].includes(typeof b))))&&this.objectReferenceUnsafe(u,r)&&(a=!0)}}return{...r,dynamic:a}}methodReplacementConstructor(i,r,a=new Set){
if(i=this.unwrapped(i),a.has(i)||a.size>8)return!1;a=new Set(a).add(i);let u=this.symbol(i);u&&u.flags&t.default.SymbolFlags.Alias&&(u=this.checker?.getAliasedSymbol(
u));let l=u?.valueDeclaration;return l===r?!this.references(r).some(g=>this.written(this.accessUse(g))):!!l&&t.default.isVariableDeclaration(l)&&t.default.isVariableDeclarationList(
l.parent)&&!!(l.parent.flags&t.default.NodeFlags.Const)&&!this.references(l).some(g=>this.written(g))&&!!l.initializer&&this.methodReplacementConstructor(l.initializer,
r,a)}methodReplacementReceiver(i,r,a=new Set){if(i=this.unwrapped(i),!this.checker||a.has(i)||a.size>8)return!1;if(a=new Set(a).add(i),t.default.isIdentifier(i)){
let c=this.symbol(i)?.valueDeclaration;if(c&&this.references(c).some(y=>this.written(y)))return!1;if(c&&t.default.isVariableDeclaration(c)&&t.default.isVariableDeclarationList(
c.parent)&&c.parent.flags&t.default.NodeFlags.Const&&c.initializer)return this.methodReplacementReceiver(c.initializer,r,a);if(!c||!t.default.isParameter(c))return!1}else{
if(t.default.isNewExpression(i))return t.default.isClassDeclaration(r.parent)&&this.methodReplacementConstructor(i.expression,r.parent);if(i.kind===t.default.SyntaxKind.
ThisKeyword){let c=i.parent;for(;c&&!t.default.isClassDeclaration(c)&&!t.default.isClassExpression(c);){if(t.default.isFunctionDeclaration(c)||t.default.isFunctionExpression(
c)||t.default.canHaveModifiers(c)&&t.default.getModifiers(c)?.some(y=>y.kind===t.default.SyntaxKind.StaticKeyword))return!1;c=c.parent}if(!c)return!1}else return!1}
let u=ie(r.name),l=this.checker.getTypeAtLocation(i);return!u||l.flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown)||l.getConstructSignatures().length?
!1:this.checker.getPropertyOfType(l,u)?.valueDeclaration===r}methodReplacementCallable(i,r=new Set){if(i=this.unwrapped(i),r.has(i)||r.size>8)return;if(r=new Set(
r).add(i),t.default.isArrowFunction(i)||t.default.isFunctionExpression(i))return i;if(!t.default.isIdentifier(i))return;let a=this.symbol(i);a&&a.flags&t.default.
SymbolFlags.Alias&&(a=this.checker?.getAliasedSymbol(a));let u=a?.valueDeclaration;if(!(!u||u.getSourceFile().isDeclarationFile||this.references(u).some(l=>this.
written(l)))){if(t.default.isFunctionDeclaration(u))return u.body?u:void 0;if(t.default.isVariableDeclaration(u)&&t.default.isVariableDeclarationList(u.parent)&&
u.parent.flags&t.default.NodeFlags.Const&&u.initializer){let l=g=>{for(let c=g.parent;c;c=c.parent){if(t.default.isPropertyDeclaration(c)&&!c.modifiers?.some(y=>y.
kind===t.default.SyntaxKind.StaticKeyword))return c;if(t.default.isFunctionLike(c)){if((t.default.isArrowFunction(c)||t.default.isFunctionExpression(c))&&t.default.
isExternalModule(c.getSourceFile())&&!c.asteriskToken&&!c.modifiers?.some(y=>y.kind===t.default.SyntaxKind.AsyncKeyword)){let y=c;for(;(t.default.isParenthesizedExpression(
y.parent)||t.default.isAsExpression(y.parent)||t.default.isTypeAssertionExpression(y.parent)||t.default.isNonNullExpression(y.parent)||t.default.isSatisfiesExpression(
y.parent))&&y.parent.expression===y;)y=y.parent;let k=t.default.isCallExpression(y.parent)&&y.parent.expression===y,b=!1;if(k&&t.default.isFunctionExpression(c)&&
!c.name){let F=C=>{t.default.isIdentifier(C)&&C.text==="arguments"&&(b=!0),b||t.default.forEachChild(C,F)};F(c)}if(k&&(!t.default.isFunctionExpression(c)||!c.name&&
!b))continue}return c}if(t.default.isSourceFile(c))return c}return g.getSourceFile()};return u.getSourceFile()===i.getSourceFile()&&i.getStart()<u.getEnd()&&l(u)===
l(i)?void 0:this.methodReplacementCallable(u.initializer,r)}}}methodReplacements(i){let r=this.methodReplacementState,a=r.byMethod.get(i);if(a)return a;if(!r.indexed){
r.indexed=!0;let g=c=>{if(!t.default.isTypeNode(c)){if(t.default.isBinaryExpression(c)&&c.operatorToken.kind===t.default.SyntaxKind.EqualsToken){let y=pe(this.unwrapped(
c.left),this.checker);y&&r.writes.push({...y,value:c.right})}if(t.default.isCallExpression(c)&&c.arguments.length===2){let y=pe(this.unwrapped(c.expression),this.
checker),k=this.unwrapped(c.arguments[1]);if(y?.name==="assign"&&this.standard(this.unwrapped(y.receiver),"Object")&&this.builtinIntact("Object")&&t.default.isObjectLiteralExpression(
k)&&k.properties.every(b=>(t.default.isPropertyAssignment(b)||t.default.isShorthandPropertyAssignment(b))&&ie(b.name)!==void 0)){let b=new Map;for(let F of k.properties)
t.default.isPropertyAssignment(F)&&ie(F.name)!=="__proto__"?b.set(ie(F.name),F.initializer):t.default.isShorthandPropertyAssignment(F)&&b.set(F.name.text,F.name);
for(let[F,C]of b)r.writes.push({receiver:c.arguments[0],name:F,value:C})}}t.default.forEachChild(c,g)}};for(let c of this.sources.length?this.sources:[i.getSourceFile()])
g(c)}let u=[],l=ie(i.name);for(let g of r.writes){if(!l||g.name!==l||!this.methodReplacementReceiver(g.receiver,i))continue;let c=this.methodReplacementCallable(
g.value);!c?.body||c.asteriskToken||c.modifiers?.some(y=>y.kind===t.default.SyntaxKind.AsyncKeyword)||c.parameters.some(y=>!t.default.isIdentifier(y.name)||y.dotDotDotToken||
y.initializer)||u.push(c)}return r.byMethod.set(i,u),u}methodValue(i,r,a=new Set){if(!i.body||a.has(i)||a.size>40||!t.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(k=>k.kind===t.default.SyntaxKind.ProtectedKeyword||k.kind===t.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(k=>k.kind===t.default.SyntaxKind.AsyncKeyword||
k.kind===t.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(k=>!t.default.isIdentifier(k.name)||k.dotDotDotToken||k.initializer))return{values:[],
dynamic:!0};let u=this.methodReplacements(i),l=u.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(k=>this.written(this.accessUse(k))),g=this.
fork();for(let[k,b]of this.runtimeParameters(i).entries())g.bindings.set(b,this.argumentValue(b,r[k]??{values:[],dynamic:!0}));let c=new Set(a).add(i),y=Ne([g.blockValue(
i.body,c),...u.map(k=>{if(!k.body)return{values:[],dynamic:!0};let b=this.fork();for(let[C,B]of this.runtimeParameters(k).entries())b.bindings.set(B,this.argumentValue(
B,r[C]??{values:[],dynamic:!0}));let F=new Set(c).add(k);return t.default.isBlock(k.body)?b.blockValue(k.body,F):b.evaluate(k.body,F)})]);return l?{...y,dynamic:!0,
classDomain:void 0}:y}runtimeParameters(i){return i.parameters.filter(r=>!t.default.isIdentifier(r.name)||r.name.text!=="this")}functionValue(i,r){let a=this.symbol(
i.expression);a&&a.flags&t.default.SymbolFlags.Alias&&(a=this.checker?.getAliasedSymbol(a));let u=a?.valueDeclaration;if(u&&t.default.isMethodDeclaration(u))return this.
methodValue(u,i.arguments.map(y=>this.evaluate(y,r)),r);let l=u&&t.default.isFunctionDeclaration(u)?u:u&&t.default.isVariableDeclaration(u)&&t.default.isVariableDeclarationList(
u.parent)&&u.parent.flags&t.default.NodeFlags.Const&&u.initializer&&t.default.isArrowFunction(u.initializer)?u.initializer:void 0;if(!l?.body||l.getSourceFile().
isDeclarationFile||!u||r.has(l)||r.size>40||l.modifiers?.some(y=>y.kind===t.default.SyntaxKind.AsyncKeyword)||t.default.isFunctionDeclaration(l)&&l.asteriskToken||
l.parameters.some(y=>!t.default.isIdentifier(y.name)||y.dotDotDotToken||y.initializer)||this.references(u).some(y=>this.written(this.accessUse(y))))return;let g=this.
fork();for(let[y,k]of this.runtimeParameters(l).entries()){let b=this.evaluate(i.arguments[y],r);g.bindings.set(k,this.argumentValue(k,b))}let c=new Set(r).add(
l);return t.default.isBlock(l.body)?g.blockValue(l.body,c):g.evaluate(l.body,c)}exported(i){if(!t.default.isVariableDeclaration(i)||!t.default.isVariableDeclarationList(
i.parent)||!t.default.isVariableStatement(i.parent.parent))return!1;let r=i.parent.parent,a=r.parent;if(!t.default.isSourceFile(a))return!1;if(r.modifiers?.some(
g=>g.kind===t.default.SyntaxKind.ExportKeyword))return!0;let u=i.name,l=u&&this.checker?.getSymbolAtLocation(u);return!!l&&a.statements.some(g=>t.default.isExportDeclaration(
g)&&g.exportClause&&t.default.isNamedExports(g.exportClause)&&g.exportClause.elements.some(c=>this.checker?.getExportSpecifierLocalTargetSymbol(c)===l))}inputOwned(i){
if(et(i).some(c=>we(t.default.isCallExpression(c.expression)?c.expression.expression:c.expression,i.getSourceFile(),this.checker)==="Input"))return!0;if(!t.default.
isClassDeclaration(i.parent))return!1;let r=ze(i.parent,this.checker),a=r&&Ie(r.expression,this)?.get("inputs");if(!a)return!1;let u=this.evaluate(a),l=ie(i.name),
g=u.values.flatMap(c=>Array.isArray(c)?c:[c]);return u.dynamic||g.some(c=>typeof c=="string"?c.split(":")[0].trim()===l:c&&typeof c=="object"&&!Array.isArray(c)?
c.name===l:!0)}accessUse(i){let r=i;for(;(t.default.isPropertyAccessExpression(r.parent)||t.default.isElementAccessExpression(r.parent))&&r.parent.expression===
r||(t.default.isParenthesizedExpression(r.parent)||t.default.isAsExpression(r.parent)||t.default.isTypeAssertionExpression(r.parent)||t.default.isNonNullExpression(
r.parent)||t.default.isSatisfiesExpression(r.parent))&&r.parent.expression===r;)r=r.parent;return r}written(i){let r=i;for(;;){let u=r.parent;if((t.default.isParenthesizedExpression(
u)||t.default.isAsExpression(u)||t.default.isTypeAssertionExpression(u)||t.default.isNonNullExpression(u)||t.default.isSatisfiesExpression(u))&&u.expression===r||
t.default.isPropertyAssignment(u)&&u.initializer===r||t.default.isShorthandPropertyAssignment(u)&&u.name===r||(t.default.isSpreadElement(u)||t.default.isSpreadAssignment(
u))&&u.expression===r||t.default.isArrayLiteralExpression(u)&&u.elements.some(l=>l===r)||t.default.isObjectLiteralExpression(u)&&u.properties.some(l=>l===r))r=u;else
break}let a=r.parent;return t.default.isBinaryExpression(a)&&a.left===r&&a.operatorToken.kind>=t.default.SyntaxKind.FirstAssignment&&a.operatorToken.kind<=t.default.
SyntaxKind.LastAssignment||(t.default.isForOfStatement(a)||t.default.isForInStatement(a))&&a.initializer===r||(t.default.isPrefixUnaryExpression(a)||t.default.isPostfixUnaryExpression(
a))&&[t.default.SyntaxKind.PlusPlusToken,t.default.SyntaxKind.MinusMinusToken].includes(a.operator)||t.default.isDeleteExpression(a)}objectReferenceUnsafe(i,r){
let a=this.accessUse(i);if(this.written(a)||t.default.isCallExpression(a.parent)&&a.parent.expression===a)return!0;let u=r.values,l=i;for(;l!==a;){let g=l.parent;
if(t.default.isPropertyAccessExpression(g)||t.default.isElementAccessExpression(g)){let c=t.default.isPropertyAccessExpression(g)?g.name.text:g.argumentExpression&&
(t.default.isStringLiteralLike(g.argumentExpression)||t.default.isNumericLiteral(g.argumentExpression))?g.argumentExpression.text:void 0;if(c===void 0){if(u.some(
y=>!y||typeof y!="object"||Object.values(y).some(k=>k!==null&&typeof k=="object")))return!0;u=u.flatMap(y=>Object.values(y)),l=g;continue}u=u.flatMap(y=>y&&typeof y==
"object"?[y[c]??ue]:[ue])}l=g}return u.some(g=>g===ue||!!g&&typeof g=="object")}closedComputedBody(i){if(!i.modifiers?.some(u=>u.kind===t.default.SyntaxKind.ReadonlyKeyword)||
i.modifiers.some(u=>u.kind===t.default.SyntaxKind.StaticKeyword)||this.inputOwned(i)||t.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(i.parent)||
this.references(i).some(u=>this.written(this.accessUse(u))))return;let r=i.initializer;if(!r||!t.default.isCallExpression(r)||we(r.expression,r.getSourceFile(),
this.checker)!=="computed")return;let a=r.arguments[0];return a&&t.default.isArrowFunction(a)&&!a.parameters.length?a.body:void 0}computedMemberValue(i,r=new Set){
let a=this.closedComputedBody(i);return a?{...t.default.isBlock(a)?this.blockValue(a,r):this.evaluate(a,r),classDomain:a}:{values:[],dynamic:!0}}computedCallBody(i){
let r=this.symbol(i.expression)?.valueDeclaration;return r&&t.default.isPropertyDeclaration(r)?this.closedComputedBody(r):void 0}trustedInputRead(i){if(!t.default.
isCallExpression(i)||i.arguments.length||!t.default.isPropertyAccessExpression(i.expression)||i.expression.expression.kind!==t.default.SyntaxKind.ThisKeyword)return!1;
let r=this.symbol(i.expression)?.valueDeclaration;if(!r||!t.default.isPropertyDeclaration(r)||!r.modifiers?.some(u=>u.kind===t.default.SyntaxKind.ReadonlyKeyword)||
r.modifiers.some(u=>u.kind===t.default.SyntaxKind.StaticKeyword)||!t.default.isClassDeclaration(r.parent)||this.computedOwnerEscaped(r.parent)||this.references(
r).some(u=>this.written(this.accessUse(u))))return!1;let a=r.initializer;return!!a&&t.default.isCallExpression(a)&&we(a.expression,a.getSourceFile(),this.checker)===
"input"}classGuardIntact(){if(!this.builtinIntact("RegExp"))return!1;let i=!0,r=a=>{if(!i||t.default.isTypeNode(a))return;let u=pe(a,this.checker);if(t.default.
isIdentifier(a)&&["Function","eval"].includes(a.text)&&this.standard(a,a.text)&&(i=!1),u?.name&&["getPrototypeOf","setPrototypeOf"].includes(u.name)&&(i=!1),this.
unknownIntrinsicMember(a,"RegExp")&&(i=!1),u?.name&&["constructor","__proto__","prototype"].includes(u.name)&&!(u.name==="prototype"&&this.standard(u.receiver,"\
Object"))&&(i=!1),u&&this.standard(u.receiver,"Object")&&(u.name===void 0||["getPrototypeOf","setPrototypeOf"].includes(u.name))&&(i=!1),t.default.isIdentifier(
a)&&a.text==="Object"&&this.standard(a,"Object")&&this.accessUse(a)===a&&(i=!1),t.default.isBindingElement(a)){let l=a.propertyName?t.default.isComputedPropertyName(
a.propertyName)?Pe(a.propertyName.expression,this.checker):ie(a.propertyName):ie(a.name);(l===void 0?a.propertyName&&t.default.isComputedPropertyName(a.propertyName):
["constructor","prototype","__proto__"].includes(l))&&(i=!1)}if(t.default.isElementAccessExpression(a)&&this.standard(a.expression,"Object")&&(i=!1),t.default.isIdentifier(
a)&&a.text==="Reflect"&&this.standard(a,"Reflect")&&(i=!1),(t.default.isPropertyAccessExpression(a)&&["test","exec"].includes(a.name.text)&&this.written(a)||t.default.
isElementAccessExpression(a)&&a.argumentExpression&&(!t.default.isStringLiteralLike(a.argumentExpression)||["test","exec"].includes(a.argumentExpression.text))&&
this.written(a)&&/RegExp|prototype/.test(a.expression.getText()))&&(i=!1),t.default.isCallExpression(a)&&pe(a.expression,this.checker)){let l=pe(a.expression,this.
checker).name;if((l==="getPrototypeOf"||l==="setPrototypeOf")&&(i=!1),l==="defineProperty"){let g=this.evaluate(a.arguments[1]);(g.dynamic||g.values.some(c=>c===
"test"||c==="exec"))&&(i=!1)}if(l&&["defineProperties","assign"].includes(l))for(let g of a.arguments.slice(1))t.default.isObjectLiteralExpression(g)&&g.properties.
some(c=>["test","exec"].includes(ie(c.name)??""))&&(i=!1)}t.default.forEachChild(a,r)};for(let a of this.sources)r(a);return i}computedOwnerEscaped(i){if(i.heritageClauses?.
some(l=>l.token===t.default.SyntaxKind.ExtendsKeyword))return!0;if(!this.ownerExposure.indexed){this.ownerExposure.indexed=!0;let l=b=>{b&&b.flags&t.default.SymbolFlags.
Alias&&(b=this.checker?.getAliasedSymbol(b));let F=b?.valueDeclaration;F&&t.default.isClassDeclaration(F)&&this.ownerExposure.owners.add(F)},g=new Set,c=b=>{if(!(!b||
g.has(b))){if(g.add(b),b.isUnionOrIntersection()){for(let F of b.types)c(F);return}for(let F of b.aliasTypeArguments??[])c(F);if(b.flags&t.default.TypeFlags.Object&&
b.objectFlags&t.default.ObjectFlags.Reference)for(let F of this.checker?.getTypeArguments(b)??[])c(F);if(!b.getConstructSignatures().length&&(l(b.getSymbol()),b.
isClassOrInterface()))for(let F of b.getBaseTypes()??[])c(F)}},y=b=>{t.default.isTypeReferenceNode(b)&&l(this.checker?.getSymbolAtLocation(b.typeName)),t.default.
forEachChild(b,y)},k=b=>{if(t.default.isTypeNode(b)){y(b);return}if((t.default.isIdentifier(b)&&!(t.default.isPropertyAccessExpression(b.parent)&&b.parent.name===
b)||t.default.isPropertyAccessExpression(b))&&!t.default.isImportSpecifier(b.parent)&&!t.default.isImportClause(b.parent)&&!t.default.isExportSpecifier(b.parent)&&
!t.default.isExportAssignment(b.parent)){let F=this.symbol(b);F&&F.flags&t.default.SymbolFlags.Alias&&(F=this.checker?.getAliasedSymbol(F));let C=F?.valueDeclaration;
C&&t.default.isClassDeclaration(C)&&b!==C.name&&l(F)}t.default.isNewExpression(b)&&(l(this.symbol(this.unwrapped(b.expression))),c(this.checker?.getTypeAtLocation(
b))),(t.default.isAsExpression(b)||t.default.isTypeAssertionExpression(b))&&(c(this.checker?.getTypeAtLocation(b.expression)),c(this.checker?.getTypeAtLocation(
b))),(t.default.isParameter(b)||t.default.isPropertyDeclaration(b)||t.default.isVariableDeclaration(b)||t.default.isPropertyAccessExpression(b)||t.default.isElementAccessExpression(
b)||t.default.isCallExpression(b))&&c(this.checker?.getTypeAtLocation(b)),t.default.isClassDeclaration(b)&&b.heritageClauses?.some(F=>F.token===t.default.SyntaxKind.
ExtendsKeyword)&&c(this.checker?.getTypeAtLocation(b)),t.default.forEachChild(b,k)};for(let b of this.sources)k(b)}if(this.ownerExposure.owners.has(i))return!0;
let r=this.computedOwnerEscapeCache.get(i);if(r!==void 0)return r;let a=!1,u=l=>{if(!(a||t.default.isClassDeclaration(l)||t.default.isClassExpression(l)||t.default.
isFunctionDeclaration(l)||t.default.isFunctionExpression(l)||(t.default.isMethodDeclaration(l)||t.default.isGetAccessorDeclaration(l)||t.default.isSetAccessorDeclaration(
l))&&l.parent!==i)){if(l.kind===t.default.SyntaxKind.ThisKeyword){let g=l,c=!1;for(;(t.default.isParenthesizedExpression(g.parent)||t.default.isAsExpression(g.parent)||
t.default.isTypeAssertionExpression(g.parent)||t.default.isNonNullExpression(g.parent))&&g.parent.expression===g;)c||=t.default.isAsExpression(g.parent)||t.default.
isTypeAssertionExpression(g.parent),g=g.parent;let y=g.parent;(c||!(t.default.isPropertyAccessExpression(y)||t.default.isElementAccessExpression(y))||y.expression!==
g||t.default.isElementAccessExpression(y)&&this.written(this.accessUse(y)))&&(a=!0)}t.default.forEachChild(l,u)}};for(let l of i.members)!t.default.isClassStaticBlockDeclaration(
l)&&!(t.default.canHaveModifiers(l)&&t.default.getModifiers(l)?.some(g=>g.kind===t.default.SyntaxKind.StaticKeyword))&&u(l);return this.computedOwnerEscapeCache.
set(i,a),a}references(i){let r=this.referenceCache.get(i);if(r)return r;let a=i.name,u=a?this.checker?.getSymbolAtLocation(a):void 0;if(!u)return[];u.flags&t.default.
SymbolFlags.Alias&&(u=this.checker?.getAliasedSymbol(u));let l=c=>{if(!t.default.isTypeNode(c)){if(t.default.isPropertyAccessExpression(c)||t.default.isIdentifier(
c)&&!(t.default.isPropertyAccessExpression(c.parent)&&c.parent.name===c)){let y=this.symbol(c);if(y&&y.flags&t.default.SymbolFlags.Alias&&(y=this.checker?.getAliasedSymbol(
y)),y){let k=this.referenceState.bySymbol.get(y)??[];k.push(c),this.referenceState.bySymbol.set(y,k)}}t.default.forEachChild(c,l)}};for(let c of this.sources.length?
this.sources:[i.getSourceFile()])this.referenceState.indexed.has(c)||(this.referenceState.indexed.add(c),l(c));let g=(u?this.referenceState.bySymbol.get(u)??[]:
[]).filter(c=>c!==a);return this.referenceCache.set(i,g),g}declarationValue(i,r=new Set){let a=this.evaluate(i.initializer,r),u=t.default.isVariableDeclaration(
i)?!(t.default.isVariableDeclarationList(i.parent)&&i.parent.flags&t.default.NodeFlags.Const):t.default.isPropertyDeclaration(i)?!i.modifiers?.some(g=>g.kind===
t.default.SyntaxKind.ReadonlyKeyword)||this.inputOwned(i):!1;t.default.isPropertyDeclaration(i)&&t.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(
i.parent)&&(u=!0);let l=[];for(let g of this.references(i)){let c=g.parent;if(this.written(this.accessUse(g))&&(u=!0),t.default.isBinaryExpression(c)&&c.left===
g&&c.operatorToken.kind>=t.default.SyntaxKind.FirstAssignment&&c.operatorToken.kind<=t.default.SyntaxKind.LastAssignment?(u=!0,c.operatorToken.kind===t.default.
SyntaxKind.EqualsToken&&l.push(this.evaluate(c.right,r))):(t.default.isPostfixUnaryExpression(c)||t.default.isPrefixUnaryExpression(c)&&[t.default.SyntaxKind.PlusPlusToken,
t.default.SyntaxKind.MinusMinusToken].includes(c.operator))&&(u=!0),a.values.some(y=>!!y&&typeof y=="object")){(this.exported(i)||t.default.isPropertyDeclaration(
i)&&!i.modifiers?.some(C=>C.kind===t.default.SyntaxKind.PrivateKeyword))&&(u=!0);let y=t.default.isShorthandPropertyAssignment(c)||t.default.isPropertyAssignment(
c)?c.parent:void 0,k=y&&t.default.isObjectLiteralExpression(y)&&t.default.isCallExpression(y.parent)&&xo(y.parent.expression,y.getSourceFile(),this.checker),b=t.default.
isCallExpression(c)&&this.hasOwnCall(c)&&c.arguments[0]===g,F=t.default.isSpreadAssignment(c)&&a.values.every(C=>!!C&&typeof C=="object"&&!Array.isArray(C)&&Object.
values(C).every(B=>B===null||typeof B!="object"));!k&&!F&&!b&&this.objectReferenceUnsafe(g,a)&&(u=!0)}}return{...Ne([a,...l]),dynamic:u||a.dynamic||l.some(g=>g.
dynamic)}}parameterValues(i,r){let a=i.parent,u=t.default.isArrowFunction(a)&&t.default.isVariableDeclaration(a.parent)&&t.default.isVariableDeclarationList(a.parent.
parent)&&a.parent.parent.flags&t.default.NodeFlags.Const?a.parent:t.default.isMethodDeclaration(a)&&a.modifiers?.some(b=>b.kind===t.default.SyntaxKind.PrivateKeyword)?
a:void 0;if(!u||this.exported(u)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let l=this.references(u),g=a.parameters.indexOf(i);if(!l.length)return{
values:[],dynamic:!0};let c=l.map(b=>t.default.isCallExpression(b.parent)&&b.parent.expression===b&&b.parent.arguments[g]?this.evaluate(b.parent.arguments[g],r):
{values:[],dynamic:!0}),y=Ne(c),k=this.references(i).some(b=>this.written(this.accessUse(b))||y.values.some(F=>!!F&&typeof F=="object")&&this.objectReferenceUnsafe(
b,y));return{...y,dynamic:y.dynamic||k}}mapKeys(i,r){let a=this.symbol(i)?.valueDeclaration;if(!a||!(t.default.isVariableDeclaration(a)||t.default.isPropertyDeclaration(
a))||!a.initializer||!t.default.isNewExpression(a.initializer))return{values:[],dynamic:!0};if(this.exported(a)||(t.default.isVariableDeclaration(a)?!(t.default.
isVariableDeclarationList(a.parent)&&a.parent.flags&t.default.NodeFlags.Const):!a.modifiers?.some(g=>g.kind===t.default.SyntaxKind.PrivateKeyword)))return{values:[],
dynamic:!0};let u=this.symbol(a.initializer.expression);if(u?.name!=="Map"||!u.declarations?.some(g=>this.libraries.some(c=>$(c,g.getSourceFile().fileName))))return{
values:[],dynamic:!0};if(a.initializer.arguments?.length)return{values:[],dynamic:!0};let l=[];for(let g of this.references(a)){let c=g.parent;if(!(t.default.isForOfStatement(
c)&&c.expression===g)){if(!t.default.isPropertyAccessExpression(c)||c.expression!==g||!t.default.isCallExpression(c.parent)||c.parent.expression!==c){l.push({values:[],
dynamic:!0});continue}c.name.text==="set"?(l.push(this.evaluate(c.parent.arguments[0],r)),t.default.isExpressionStatement(c.parent.parent)||l.push({values:[],dynamic:!0})):
["get","has","delete","clear","entries","keys","values"].includes(c.name.text)||l.push({values:[],dynamic:!0})}}return l.length?Ne(l):{values:[],dynamic:!0}}evaluate(i,r=new Set){
if(!i||r.has(i)||r.size>40)return{values:[],dynamic:!0};r=new Set(r).add(i);let a=u=>this.evaluate(u,r);if(t.default.isStringLiteralLike(i)||t.default.isNumericLiteral(
i))return{values:[t.default.isNumericLiteral(i)?Number(i.text):i.text],dynamic:!1};if(i.kind===t.default.SyntaxKind.TrueKeyword||i.kind===t.default.SyntaxKind.FalseKeyword)
return{values:[i.kind===t.default.SyntaxKind.TrueKeyword],dynamic:!1};if(i.kind===t.default.SyntaxKind.NullKeyword)return{values:[null],dynamic:!1};if(t.default.
isIdentifier(i)&&i.text==="undefined"&&this.checker&&!this.checker.getSymbolAtLocation(i)?.declarations?.length)return{values:[void 0],dynamic:!1};if(t.default.
isParenthesizedExpression(i)||t.default.isAsExpression(i)||t.default.isTypeAssertionExpression(i)||t.default.isNonNullExpression(i)||t.default.isSatisfiesExpression(
i))return a(i.expression);if(t.default.isConditionalExpression(i))return So(a(i.condition),()=>a(i.whenTrue),()=>a(i.whenFalse));if(t.default.isPrefixUnaryExpression(
i)){let u=a(i.operand);return i.operator===t.default.SyntaxKind.ExclamationToken?{values:ge(u.values).filter(l=>l!==ue).map(l=>!l),dynamic:u.dynamic}:[t.default.
SyntaxKind.PlusToken,t.default.SyntaxKind.MinusToken,t.default.SyntaxKind.TildeToken].includes(i.operator)?{values:u.values.filter(l=>typeof l=="number").map(l=>i.
operator===t.default.SyntaxKind.MinusToken?-l:i.operator===t.default.SyntaxKind.TildeToken?~l:l),dynamic:u.dynamic||!u.values.every(l=>typeof l=="number")}:{values:[],
dynamic:!0}}if(t.default.isBinaryExpression(i)){let u=a(i.left);if(i.operatorToken.kind===t.default.SyntaxKind.BarBarToken)return an(u,()=>a(i.right),"||");if(i.
operatorToken.kind===t.default.SyntaxKind.QuestionQuestionToken)return an(u,()=>a(i.right),"??");if(i.operatorToken.kind===t.default.SyntaxKind.AmpersandAmpersandToken)
return an(u,()=>a(i.right),"&&");let l=a(i.right);if([t.default.SyntaxKind.MinusToken,t.default.SyntaxKind.AsteriskToken,t.default.SyntaxKind.SlashToken,t.default.
SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let g=[],c=!1;for(let y of ge(u.values))for(let k of ge(l.values)){if(!Be(y)||!Be(k)){c=!0;continue}let b=Number(
y),F=Number(k),C=i.operatorToken.kind===t.default.SyntaxKind.MinusToken?b-F:i.operatorToken.kind===t.default.SyntaxKind.AsteriskToken?b*F:i.operatorToken.kind===
t.default.SyntaxKind.SlashToken?b/F:b%F;Number.isFinite(C)?g.push(C):c=!0}return{values:g.slice(0,128),dynamic:u.dynamic||l.dynamic||c||!g.length||g.length>128}}
if(i.operatorToken.kind===t.default.SyntaxKind.PlusToken)return zn(u,l)}if(t.default.isTemplateExpression(i)){let u={values:[i.head.text],dynamic:!1};for(let l of i.
templateSpans){let g=a(l.expression),c=[],y=!1;for(let b of u.values)for(let F of ge(g.values))Be(F)?c.push(`${String(b)}${String(F)}${l.literal.text}`):y=!0;g.
dynamic&&c.push(...u.values,l.literal.text);let k=[];for(let b of Ve(u))for(let F of Ve(g))Be(F)&&k.push(`${String(b)}${String(F)}${l.literal.text}`);u={values:c.
slice(0,128),dynamic:u.dynamic||g.dynamic||y||c.length>128,fragments:u.dynamic||g.dynamic||y,completeValues:k.slice(0,128)}}return u}if(t.default.isArrayLiteralExpression(
i)){let u=i.elements.map(g=>t.default.isSpreadElement(g)?a(g.expression):a(g)),l=u.flatMap(g=>g.values);return Kn.set(l,Ne(u)),{values:[l],dynamic:u.some(g=>g.dynamic),
fragments:u.some(g=>g.fragments)}}if(t.default.isObjectLiteralExpression(i)){let u={},l=!1,g=!1;for(let c of i.properties){if(t.default.isSpreadAssignment(c)){let b=a(
c.expression);l||=b.dynamic,g||=!!b.fragments;for(let F of b.values)F&&typeof F=="object"&&!Array.isArray(F)&&Object.assign(u,F);continue}let y=ie(c.name);if(!y){
l=!0;continue}let k=t.default.isPropertyAssignment(c)?a(c.initializer):t.default.isShorthandPropertyAssignment(c)?a(c.name):{values:[],dynamic:!0};u[y]=bo(k),l||=
k.dynamic,g||=!!k.fragments}return{values:[u],dynamic:l,fragments:g}}if(t.default.isCallExpression(i)&&t.default.isPropertyAccessExpression(i.expression)&&i.expression.
expression.kind===t.default.SyntaxKind.ThisKeyword&&i.arguments.length===0){let u=this.symbol(i.expression)?.valueDeclaration;if(u&&t.default.isPropertyDeclaration(
u)&&u.modifiers?.some(l=>l.kind===t.default.SyntaxKind.ReadonlyKeyword)){let l=i.parent;for(;l&&!t.default.isClassDeclaration(l);)l=l.parent;if(l===u.parent)return this.
computedMemberValue(u,r)}}if(t.default.isCallExpression(i)){let u=this.functionValue(i,r);if(u)return u}if(t.default.isElementAccessExpression(i)){let u=a(i.expression),
l=a(i.argumentExpression),g=[];for(let c of u.values)for(let y of l.values)c&&typeof c=="object"&&(typeof y=="string"||typeof y=="number")&&g.push(Object.hasOwn(
c,y)?c[String(y)]:ue);return{values:ge(g).filter(c=>c!==ue),dynamic:u.dynamic||l.dynamic||!g.length||g.includes(ue)}}if(t.default.isPropertyAccessExpression(i)){
let u=a(i.expression),l=[];for(let g of u.values)g&&typeof g=="object"&&!Array.isArray(g)&&g[i.name.text]!==void 0&&l.push(g[i.name.text]);if(l.length)return{values:l,
dynamic:u.dynamic||l.includes(ue)}}if(t.default.isIdentifier(i)||t.default.isPropertyAccessExpression(i)){let u=this.symbol(i);if(u&&u.flags&t.default.SymbolFlags.
Alias)try{u=this.checker.getAliasedSymbol(u)}catch{return{values:[],dynamic:!0}}let l=u?.valueDeclaration??u?.declarations?.[0];if(l&&this.bindings.has(l)){let g=this.
bindings.get(l),c=this.references(l).flatMap(y=>t.default.isBinaryExpression(y.parent)&&y.parent.left===y&&y.parent.operatorToken.kind===t.default.SyntaxKind.EqualsToken?
[a(y.parent.right)]:[]);return c.length?{...Ne([g,...c]),dynamic:!0}:g}if(l&&t.default.isParameter(l))return this.parameterValues(l,r);if(l&&t.default.isBindingElement(
l)&&t.default.isArrayBindingPattern(l.parent)&&l.parent.elements[0]===l&&t.default.isVariableDeclaration(l.parent.parent)){let g=l.parent.parent.parent;if(t.default.
isVariableDeclarationList(g)&&t.default.isForOfStatement(g.parent))return this.mapKeys(g.parent.expression,r)}if(l&&t.default.isVariableDeclaration(l)&&!l.initializer&&
t.default.isVariableDeclarationList(l.parent)&&t.default.isForOfStatement(l.parent.parent)){let g=a(l.parent.parent.expression);return{values:g.values.flatMap(c=>Array.
isArray(c)?c:[]),dynamic:!(l.parent.flags&t.default.NodeFlags.Const)||g.dynamic||g.values.some(c=>!Array.isArray(c))}}if(l&&(t.default.isVariableDeclaration(l)||
t.default.isPropertyDeclaration(l)||t.default.isPropertyAssignment(l)))return this.declarationValue(l,r);if(!this.checker&&t.default.isIdentifier(i)){for(let g of i.
getSourceFile().statements)if(t.default.isVariableStatement(g)){for(let c of g.declarationList.declarations)if(t.default.isIdentifier(c.name)&&c.name.text===i.text)
return a(c.initializer)}}}return{values:[],dynamic:!0}}};function rn(m){for(;t.default.isParenthesizedExpression(m)||t.default.isAsExpression(m);)m=m.expression;
return m}function Ie(m,i,r=new Set){if(m=rn(m),r.has(m)||r.size>40)return;if(r=new Set(r).add(m),!t.default.isObjectLiteralExpression(m)){let u=i.checker?.getSymbolAtLocation(
m);u?.flags&&u.flags&t.default.SymbolFlags.Alias&&(u=i.checker?.getAliasedSymbol(u));let l=u?.valueDeclaration;return l&&t.default.isVariableDeclaration(l)&&l.initializer&&
l.initializer!==m?Ie(l.initializer,i,r):void 0}let a=new Map;for(let u of m.properties)if(t.default.isPropertyAssignment(u)){let l=ie(u.name);l&&a.set(l,u.initializer)}else
t.default.isShorthandPropertyAssignment(u)&&a.set(u.name.text,u.name);return a}function se(m){return m.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
se({values:i,dynamic:!1}):[])}var ho=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function is(m){let i=[],r=new un;for(let[a,u]of m){if(!a.endsWith(".ts"))continue;let l=t.default.createSourceFile(a,u,t.default.ScriptTarget.Latest,!0);for(let g of gt(
l)){let c=ze(g);if(!c)continue;let y=Ie(c.expression,r),k=se(r.evaluate(y?.get("selector")))[0];k&&i.push({file:a,name:g.name?.text??"(anonymous)",selector:k,kind:c.
kind})}}return i.sort((a,u)=>a.file.localeCompare(u.file)||a.name.localeCompare(u.name))}async function os(m){let i=m.policy.checks;if(!i)return{status:"not_con\
figured",valid:!m.requireSourceChecks&&m.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let r=I.default.resolve(m.root),a=I.default.resolve(
r,m.config.output),u=new Map,l=[],g=[],c=0,y=new Set,k=e=>{let n=JSON.stringify([e.file,e.line,e.column,e.rule,e.source,e.message,e.severity]);y.has(n)||(y.add(
n),l.push(e))},b=new Map,F={policy:m.policy,emit:k,recordProperty(e,n){let s=b.get(e)??new Set;s.add(n),b.set(e,s)},checked:()=>{c++},utilities:await oo()},C=(e,n,s=0)=>({
file:Ze(r,e),text:n,offset:s}),B=(e,n,s,o="",p=0,d="error",h)=>k(Oe(C(e,o,p),n,d,s,d==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",h));async function ee(e){if(!$(r,e)){B(e,"source-error","Source path escapes the project root.");return}let n=I.default.
relative(r,e).split(I.default.sep),s=r;try{for(let o of n)if(s=I.default.join(s,o),(await Je.default.lstat(s)).isSymbolicLink()){B(e,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await Je.default.stat(e)).isFile()){B(e,"source-error","Expected a source file.");return}return await Je.default.
readFile(e,"utf8")}catch(o){B(e,"source-error",`Cannot read source: ${o.message}`);return}}let M=[];for(let e of i.i18n?.dictionaries??[]){let n=I.default.resolve(
r,e.file),s=await ee(n);if(s!==void 0)try{M.push((0,ln.readMessageDictionary)(s,e.complete))}catch(o){B(n,"source-error",`Cannot use message dictionary: ${o.message}`,
s)}}let N=i.i18n?(0,ln.createMessageChecks)(i.i18n,M,{messages:new Map(Object.entries(po)),complete:!0}):void 0,G=(e,n,s,o,p)=>(d,h,f,S,w,v,E=[],x={start:w,end:v})=>{
c++;let L=s.slice(x.start,x.end).trim(),T=(0,ae.withBaselineSubject)(Oe(C(e,n,o(w)),d,h,f,S,L),"i18n",f,L);k(p?(0,ae.withBaselineContext)(T,...p,...E):T)},te=[],
J=I.default.join(r,"angular.json"),ne,re=!1;try{await Je.default.lstat(J),re=!0}catch(e){e.code!=="ENOENT"&&B(J,"source-error",`Cannot inspect Angular workspace\
: ${e.message}`)}if(re){let e=await ee(J);if(e!==void 0)try{let n=(0,ae.workspaceSourceRoots)(J,e);n.length===1&&(ne=n[0].styles);for(let{name:s,sourceRoot:o}of n){
let p=I.default.resolve(r,o),d=!$(a,p)&&!I.default.relative(r,p).split(I.default.sep).some(f=>mt.has(f));if(d&&i.source_roots.some(f=>$(I.default.resolve(r,f),p)))
continue;let h=i.excluded_projects?.find(f=>f.name===s);if(h)te.push({name:s,source_root:o,reason:h.reason});else{let f=d&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";k(Oe(C(J,e),"uncovered-project","warning",`Angular proj\
ect ${s} is outside the inspected source roots: ${o}.`,`${f} For an intentional exclusion, record ${JSON.stringify(s)} with a reason in checks.excluded_projects\
.`,s))}}}catch(n){B(J,"parse-error",n.message,e)}}async function Ee(e){if(!$(r,e))return B(e,"source-error","Source root escapes the project root."),0;if($(a,e)||
I.default.relative(r,e).split(I.default.sep).some(n=>mt.has(n)))return 0;try{let n=await Je.default.lstat(e);if(n.isSymbolicLink())return B(e,"source-error","Sy\
mlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let p of(await Je.default.readdir(e)).sort())o+=await Ee(I.default.join(e,p));return o}
if(!n.isFile()||!ts.has(I.default.extname(e)))return 0;let s=await ee(e);return s===void 0?0:(u.set(e,s),1)}catch(n){return B(e,"source-error",`Cannot enumerate\
 source: ${n.message}`),0}}for(let e of i.source_roots){let n=I.default.resolve(r,e);await Ee(n)||B(n,"source-error","Configured source root contains no inspect\
able source files.")}let ye=[],Re=[];function ht(e){let n=r;for(let s of I.default.relative(r,e).split(I.default.sep)){n=I.default.join(n,s);try{if(he.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let qn=i.local_component_roots===void 0?[r]:[];for(let e of i.local_component_roots??[]){let n=I.default.resolve(
r,e);if(!$(r,n)||$(a,n)||ht(n)||I.default.relative(r,n).split(I.default.sep).some(s=>mt.has(s.toLowerCase()))){B(n,"source-error","Local component root must be \
a project source directory without symlinks.");continue}try{if(he.default.statSync(n).isDirectory()){qn.push(n);continue}}catch{}B(n,"source-error","Local compo\
nent root is not an accessible source directory.")}function cn(e){return/\.d\.(?:ts|mts|cts)$/.test(e)||I.default.basename(e)==="package.json"}function yt(e,n=!1){
let s=I.default.resolve(e);if(!n&&(cn(s)||/\.(?:js|mjs|cjs)$/.test(s))){let o=[...ye,...cn(s)?Re:[]].find(p=>$(p,s));if(o)try{return $(he.default.realpathSync(o),
he.default.realpathSync(s))}catch{return!0}}return!(!$(r,s)||ht(s)||!n&&$(I.default.join(r,"node_modules"),s))}function dn(e,n=!1){let s=I.default.resolve(e);if(!yt(
s,n)){B(s,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=he.default.readFileSync(
s,"utf8");return!n&&$(r,s)&&!$(I.default.join(r,"node_modules"),s)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(s)&&!cn(s)&&Hn(s,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&B(s,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function Ft(e,n=!1){let s=I.default.resolve(e);if(!yt(s,n))return(n||he.default.
existsSync(s))&&B(s,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return he.default.statSync(
s).isFile()}catch{return!1}}function bt(e,n=!1){let s=I.default.resolve(e);if(!n&&[...ye,...Re].some(o=>$(o,s)))try{return[...ye,...Re].some(o=>$(he.default.realpathSync(
o),he.default.realpathSync(s)))&&he.default.statSync(s).isDirectory()}catch{return!1}if(!$(r,s)||ht(s))return!1;try{return he.default.statSync(s).isDirectory()}catch{
return!1}}let wo={useCaseSensitiveFileNames:t.default.sys.useCaseSensitiveFileNames,readFile:e=>dn(e,!0),fileExists:e=>Ft(e,!0),readDirectory:e=>(bt(e,!0)||B(I.default.
resolve(e),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},$n=new Set;function Hn(e,n){if($n.has(e))return;$n.
add(e);let s=t.default.createSourceFile(e,n,t.default.ScriptTarget.Latest,!0),o=d=>{(d.startsWith(".")||I.default.isAbsolute(d))&&!yt(I.default.resolve(I.default.
dirname(e),d))&&B(e,"source-error",`Imported application source is outside the project or symlinked: ${d}`)};function p(d){(t.default.isImportDeclaration(d)||t.default.
isExportDeclaration(d))&&d.moduleSpecifier&&t.default.isStringLiteralLike(d.moduleSpecifier)&&o(d.moduleSpecifier.text),t.default.isImportTypeNode(d)&&t.default.
isLiteralTypeNode(d.argument)&&t.default.isStringLiteralLike(d.argument.literal)&&o(d.argument.literal.text),t.default.isCallExpression(d)&&d.expression.kind===
t.default.SyntaxKind.ImportKeyword&&d.arguments[0]&&t.default.isStringLiteralLike(d.arguments[0])&&o(d.arguments[0].text),t.default.forEachChild(d,p)}p(s);for(let d of s.
referencedFiles)o(d.fileName.startsWith(".")?d.fileName:"./"+d.fileName)}for(let[e,n]of u)e.endsWith(".ts")&&Hn(e,n);let ce={target:t.default.ScriptTarget.Latest,
module:t.default.ModuleKind.ESNext,moduleResolution:t.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let e=I.default.
resolve(r,i.tsconfig),n=await ee(e);if(n!==void 0){let s=t.default.parseConfigFileTextToJson(e,n);if(s.error)B(e,"parse-error",t.default.flattenDiagnosticMessageText(
s.error.messageText,`
`),n);else{let o=t.default.parseJsonConfigFileContent(s.config,wo,I.default.dirname(e));ce=o.options;for(let p of o.errors)p.code!==18003&&B(e,"parse-error",t.default.
flattenDiagnosticMessageText(p.messageText,`
`),n)}}}let Fe=t.default.createCompilerHost(ce),De=e=>Fe.getCanonicalFileName(I.default.normalize(e)),Eo=new Set([...u.keys()].map(De)),nt=e=>Eo.has(De(e)),Gn=t.default.
getDefaultLibFilePath(ce),be,Ge=I.default.join(r,"node_modules");try{he.default.statSync(Ge).isDirectory()&&ye.push(Ge,he.default.realpathSync(Ge))}catch{}if(he.default.
existsSync(Gn)&&(be=I.default.dirname(Gn)),be&&$(r,be)&&!$(Ge,be)&&ht(be)&&(B(be,"source-error","Packaged TypeScript library roots cannot traverse a source syml\
ink."),be=void 0),be){try{Re.push(be,he.default.realpathSync(be))}catch{}Fe.getDefaultLibFileName=e=>I.default.join(be,I.default.basename(t.default.getDefaultLibFilePath(
e))),Fe.getDefaultLibLocation=()=>be}else!ce.noLib&&[...u.keys()].some(e=>e.endsWith(".ts"))&&B([...u.keys()].find(e=>e.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let To=e=>{let n=I.default.resolve(e);return $(r,n)&&!$(Ge,n)&&!ht(
n)?!0:[...ye,...Re].some(s=>$(s,n))&&(bt(n)||Ft(n))},_n=[...ce.typeRoots??[],...ce.rootDirs??[],...ce.baseUrl?[ce.baseUrl]:[]],ko=ce.baseUrl??(typeof ce.pathsBasePath==
"string"?ce.pathsBasePath:i.tsconfig?I.default.dirname(I.default.resolve(r,i.tsconfig)):r);for(let e of Object.values(ce.paths??{}))for(let n of e)_n.push(I.default.
resolve(ko,n.split("*")[0]||"."));for(let e of _n)To(e)||B(I.default.resolve(e),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(Fe.readFile=e=>dn(e),Fe.fileExists=e=>Ft(e),Fe.directoryExists=e=>bt(e),Fe.realpath=e=>$(r,e)&&!$(Ge,e)?e:yt(e)?(()=>{
try{return he.default.realpathSync(e)}catch{return e}})():e,Fe.getDirectories=e=>bt(e)?he.default.readdirSync(e,{withFileTypes:!0}).filter(n=>bt(I.default.join(
e,n.name))).map(n=>n.name):[],Fe.readDirectory=()=>[],Fe.getCurrentDirectory=()=>r,be)for(let e of ce.lib??[])Ft(I.default.join(be,e))||B(I.default.join(be,e),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let Ce=t.default.createProgram([...u.keys()].filter(
e=>e.endsWith(".ts")),ce,Fe),W=Ce.getTypeChecker(),V=new un(W,Re,void 0,void 0,Ce.getSourceFiles().filter(e=>!e.isDeclarationFile&&!$(Ge,e.fileName))),Ot=I.default.
join(a,"angular"),Yn=(0,ae.publicAngularEntries)(m.config).map(e=>I.default.join(Ot,e)),Co=new Set(Yn.map(De)),Qn=e=>e.text.startsWith(".")&&$(Ot,I.default.resolve(
I.default.dirname(e.getSourceFile().fileName),e.text))||(W.getSymbolAtLocation(e)?.declarations?.some(n=>$(Ot,I.default.resolve(n.getSourceFile().fileName)))??!1),
Zn=t.default.createModuleResolutionCache(r,Fe.getCanonicalFileName,ce);function Jn(e,n){return Xn(e.text,n,e)}function Xn(e,n,s){return ei(e,n,s)?.resolvedFileName}
function ei(e,n,s){return t.default.resolveModuleName(e,n.fileName,ce,Fe,Zn,void 0,t.default.getModeForUsageLocation(n,s,ce)).resolvedModule}let St;function Ao(){
if(St)return St;St=new Map;for(let e of Yn){if(!Ft(e))continue;let n=dn(e);if(n===void 0)continue;let s=t.default.createSourceFile(e,n,{languageVersion:t.default.
ScriptTarget.Latest,impliedNodeFormat:t.default.getImpliedNodeFormatForFile(e,Zn.getPackageJsonInfoCache(),Fe,ce)},!0),o=new Map;for(let p of s.statements){if(!t.default.
isExportDeclaration(p)||!p.moduleSpecifier||!t.default.isStringLiteralLike(p.moduleSpecifier)||!p.exportClause||!t.default.isNamedExports(p.exportClause))continue;
let d=Jn(p.moduleSpecifier,s);if(!d)continue;let h=De(d),f=o.get(h);f||(f=new Set,o.set(h,f));for(let S of p.exportClause.elements)(!S.propertyName||S.propertyName.
text===S.name.text)&&f.add(S.name.text)}St.set(e,o)}return St}function Lo(e){function n(o,p=[]){let d=Jn(o,e);if(!d||!$(Ot,d))return;let h=De(d);if(Co.has(h))return;
let f=p.length?[...Ao()].find(([,w])=>p.every(v=>w.get(h)?.has(v))):void 0,S="Use a public API where available, or request a public export for this dependency.";
if(f){let w=Ze(I.default.dirname(e.fileName),f[0]).replace(/\.ts$/,""),v=w.startsWith(".")?w:"./"+w,E=o.text.endsWith(".js")?[v+".js",v]:[v,v+".js"],x=De(f[0]),
L=E.find(T=>{let R=Xn(T,e,o);return R!==void 0&&De(R)===x});L&&(S=`Import the same names from '${L}' instead.`)}k(Oe(C(e.fileName,e.text,o.getStart(e)),"generat\
ed-internal-import","warning",`Import resolves to internal generated file ${Ze(r,d)}.`,S,o.getText(e)))}function s(o){if(t.default.isImportDeclaration(o)&&t.default.
isStringLiteralLike(o.moduleSpecifier)){let p=o.importClause?.namedBindings;n(o.moduleSpecifier,p&&t.default.isNamedImports(p)&&!o.importClause?.name?p.elements.
map(d=>(d.propertyName??d.name).text):[])}if(t.default.isExportDeclaration(o)&&o.moduleSpecifier&&t.default.isStringLiteralLike(o.moduleSpecifier)){let p=o.exportClause;
n(o.moduleSpecifier,p&&t.default.isNamedExports(p)?p.elements.map(d=>(d.propertyName??d.name).text):[])}if(t.default.isImportTypeNode(o)&&t.default.isLiteralTypeNode(
o.argument)&&t.default.isStringLiteralLike(o.argument.literal)){let p=o.qualifier;for(;p&&t.default.isQualifiedName(p);)p=p.left;n(o.argument.literal,p?[p.text]:
[])}t.default.isCallExpression(o)&&o.expression.kind===t.default.SyntaxKind.ImportKeyword&&o.arguments[0]&&t.default.isStringLiteralLike(o.arguments[0])&&n(o.arguments[0]),
t.default.isImportEqualsDeclaration(o)&&t.default.isExternalModuleReference(o.moduleReference)&&o.moduleReference.expression&&t.default.isStringLiteralLike(o.moduleReference.
expression)&&n(o.moduleReference.expression),t.default.forEachChild(o,s)}s(e)}for(let e of Ce.getSourceFiles())nt(e.fileName)&&Lo(e);function ti(e){let n=V.evaluate(
e.right);return[t.default.SyntaxKind.EqualsToken,t.default.SyntaxKind.BarBarEqualsToken,t.default.SyntaxKind.AmpersandAmpersandEqualsToken,t.default.SyntaxKind.
QuestionQuestionEqualsToken].includes(e.operatorToken.kind)?n:e.operatorToken.kind===t.default.SyntaxKind.PlusEqualsToken?zn({values:[],dynamic:!0},n):{values:[],
dynamic:!0}}function ni(e){if(fo(e)){let n;return{target:e.left,value:()=>n??=ti(e)}}if(ns(e))return{target:e.operand,value:()=>({values:[],dynamic:!0})}}function ii(e,n){
let s=ie(n.name),o=e.arguments.length?V.evaluate(e.arguments[0]):{values:s===void 0?[]:[s],dynamic:s===void 0},p=ge(o.values);return{values:p.filter(d=>typeof d==
"string").map(d=>/^attr\.(style|class|id)$/.exec(d)?.[1]??d),dynamic:o.dynamic||p.some(d=>typeof d!="string")}}for(let e of Ce.getSyntacticDiagnostics())e.file&&
nt(e.file.fileName)&&B(e.file.fileName,"parse-error",t.default.flattenDiagnosticMessageText(e.messageText,`
`),e.file.text,e.start??0);let vt=[],_e=e=>ye.some(n=>$(n,e))||$(r,e)&&I.default.relative(r,e).split(I.default.sep).includes("node_modules"),oi={...ce,paths:void 0,
baseUrl:void 0},Po=t.default.createModuleResolutionCache(r,Fe.getCanonicalFileName,oi),pn=new Map,xt=e=>e&&e.flags&t.default.SymbolFlags.Alias?W.getAliasedSymbol(
e):e;function Do(e,n){let s=pn.get(e);if(s!==void 0)return s;if(pn.set(e,!1),e.text.startsWith(".")||I.default.isAbsolute(e.text)||!n.declarations?.some(S=>t.default.
isSourceFile(S)&&_e(S.fileName)))return!1;let o=e.getSourceFile(),p=ei(e.text,o,e);if(!p||!_e(p.resolvedFileName))return!1;let d=ce.paths||ce.baseUrl?t.default.
resolveModuleName(e.text,o.fileName,oi,Fe,Po,void 0,Ce.getModeForUsageLocation(o,e)).resolvedModule:p,h=d?.packageId?.name,f=!!d?.isExternalLibraryImport&&d.resolvedFileName===
p.resolvedFileName&&!!h&&(e.text===h||e.text.startsWith(h+"/"));return pn.set(e,f),f}function it(e,n,s,o){if(!t.default.isStringLiteralLike(e)||o.has(e))return[];
let p=W.getSymbolAtLocation(e);if(!p||xt(W.getExportsOfModule(p).find(w=>w.name===n))!==s)return[];if(Do(e,p))return[{surface:{specifier:e,module:p},export:n}];
let d=new Set(o).add(e),h=[],f=[],S=!1;for(let w of p.declarations??[])if(t.default.isSourceFile(w))for(let v of w.statements){if(n==="default"&&t.default.isExportAssignment(
v)&&!v.isExportEquals){S=!0,h.push(...ai(rn(v.expression),s,d));continue}if(!(!t.default.isExportDeclaration(v)||v.isTypeOnly)&&(!v.exportClause&&v.moduleSpecifier&&
n!=="default"&&f.push(v.moduleSpecifier),!(!v.exportClause||!t.default.isNamedExports(v.exportClause))))for(let E of v.exportClause.elements)E.name.text===n&&(S=
!0,!E.isTypeOnly&&(v.moduleSpecifier?h.push(...it(v.moduleSpecifier,(E.propertyName??E.name).text,s,d)):h.push(...si(W.getExportSpecifierLocalTargetSymbol(E),s,
d))))}return S?h:f.flatMap(w=>it(w,n,s,d))}function si(e,n,s){let o=[];for(let p of e?.declarations??[])t.default.isImportSpecifier(p)&&!p.isTypeOnly&&!p.parent.
parent.isTypeOnly?o.push(...it(p.parent.parent.parent.moduleSpecifier,(p.propertyName??p.name).text,n,s)):t.default.isImportClause(p)&&!p.isTypeOnly&&o.push(...it(
p.parent.moduleSpecifier,"default",n,s));return o}function ai(e,n,s=new Set){let o=t.default.isPropertyAccessExpression(e)?e.expression:t.default.isQualifiedName(
e)?e.left:void 0;if(!o){let f=t.default.isIdentifier(e)?V.symbol(e):W.getSymbolAtLocation(e);return si(f,n,s)}let p=t.default.isPropertyAccessExpression(e)?e.name.
text:e.right.text,d=W.getSymbolAtLocation(o),h=new Set;for(;d&&!h.has(d);){h.add(d);for(let f of d.declarations??[]){if(t.default.isNamespaceImport(f)&&!f.parent.
isTypeOnly)return it(f.parent.parent.moduleSpecifier,p,n,s);if(t.default.isNamespaceExport(f)&&f.parent.moduleSpecifier&&!f.parent.isTypeOnly)return it(f.parent.
moduleSpecifier,p,n,s)}d=d.flags&t.default.SymbolFlags.Alias?W.getImmediateAliasedSymbol(d):void 0}return[]}let Io=e=>i.approved_components.some(n=>n.module===e.
module&&n.export===e.export),jt=new Q.DomElementSchemaRegistry;for(let e of Ce.getSourceFiles())for(let n of gt(e)){let s=ze(n,W),o,p=s?.kind;if(s){let E=Ie(s.expression,
V),x=E?.get("selector");o=se(V.evaluate(x))[0],s.kind==="component"&&E&&(!x||o==="")&&(o=jt.getDefaultComponentElementName())}if(!o)for(let E of n.members){if(!t.default.
isPropertyDeclaration(E)||!E.type||!t.default.isTypeReferenceNode(E.type))continue;let x=ie(E.name);if(x!=="\u0275cmp"&&x!=="\u0275dir")continue;p=x==="\u0275cmp"?
"component":"directive";let L=E.type.typeArguments?.[1];L&&t.default.isLiteralTypeNode(L)&&t.default.isStringLiteral(L.literal)&&(o=L.literal.text)}if(!o||!p)continue;
let d=$(a,e.fileName)||m.policy.generated_components.some(E=>E.name===n.name?.text&&E.selector===o&&De(e.fileName)===De(I.default.resolve(r,E.file))),h=_e(e.fileName)&&
/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(e.fileName.replaceAll("\\","/")),f=!!s&&!e.isDeclarationFile&&!_e(e.fileName)&&yt(e.fileName)&&!I.default.
relative(r,e.fileName).split(I.default.sep).some(E=>mt.has(E.toLowerCase()))&&qn.some(E=>$(E,e.fileName)),S=d?"generated":h?"angular":f?"application":_e(e.fileName)?
"external":"unknown",w=nt(e.fileName)?"inside":f?"outside":"not-applicable",v=S==="application"&&w==="outside"?i.unchecked_local_components??"error":S==="genera\
ted"||S==="angular"||S==="application"?"allow":"error";vt.push({file:e.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:p,node:n,ownership:S,inspection:w,
usage:v})}for(let e of m.policy.generated_components)vt.some(n=>n.ownership==="generated"&&De(n.file)===De(I.default.resolve(r,e.file))&&n.selector===e.selector&&
n.name===e.name)||vt.push({...e,ownership:"generated",inspection:"not-applicable",usage:"allow"});function ri(e){return et(e).some(n=>t.default.isCallExpression(
n.expression)&&we(n.expression.expression,e.getSourceFile(),W)==="Pipe")?!0:e.members.some(n=>{if(!t.default.isPropertyDeclaration(n)||ie(n.name)!=="\u0275pipe"||
!n.type||!t.default.isTypeReferenceNode(n.type))return!1;let s=n.type.typeName;if(t.default.isIdentifier(s))return we(s,e.getSourceFile(),W)==="\u0275\u0275PipeDeclaratio\
n";if(t.default.isQualifiedName(s)&&t.default.isIdentifier(s.left)){for(let o of e.getSourceFile().statements)if(t.default.isImportDeclaration(o)&&t.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&t.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===s.left.text&&s.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let ui=new Map(vt.filter(e=>e.node).map(e=>[e.node,e]));
function fn(e){for(let n of et(e)){let s=n.expression;if(t.default.isCallExpression(s)&&we(s.expression,e.getSourceFile(),W)==="NgModule")return s}}function li(e){
if(t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.isSatisfiesExpression(e)||t.default.isNonNullExpression(e))return e.expression;
if(!t.default.isCallExpression(e)||e.arguments.length!==1||we(e.expression,e.getSourceFile(),W)!=="forwardRef")return;let n=rn(e.arguments[0]);if(!t.default.isArrowFunction(
n)&&!t.default.isFunctionExpression(n))return;if(!t.default.isBlock(n.body))return n.body;let[s]=n.body.statements;if(n.body.statements.length===1&&t.default.isReturnStatement(
s))return s.expression}function ci(e){if(e){if(t.default.isVariableDeclaration(e))return e.initializer;if(t.default.isExportAssignment(e)&&!e.isExportEquals)return e.
expression}}function We(e,n,s=new Set,o=[],p=!1){if(s.has(e)){p&&(n.incompleteModule=!0);return}let d=new Set(s).add(e);if(t.default.isArrayLiteralExpression(e)||
t.default.isTupleTypeNode(e)){for(let R of e.elements)We(t.default.isSpreadElement(R)?R.expression:R,n,d,o,p);return}let h=li(e);if(h){We(h,n,d,o,p);return}if(p&&
t.default.isCallExpression(e)&&t.default.isPropertyAccessExpression(e.expression)){let R=e.expression.expression,D=xt(W.getSymbolAtLocation(R)),q=W.getTypeAtLocation(
e).getProperty("ngModule"),O=q&&W.getTypeOfSymbolAtLocation(q,e).getConstructSignatures();if(D&&O?.length===1&&O[0].getReturnType().getSymbol()===D){We(R,n,d,o,
p);return}}if(e.kind===t.default.SyntaxKind.NeverKeyword)return;let f=t.default.isTypeQueryNode(e)?e.exprName:t.default.isTypeReferenceNode(e)?e.typeName:e,S=xt(
t.default.isIdentifier(f)||t.default.isPropertyAccessExpression(f)?V.symbol(f):W.getSymbolAtLocation(f)),w=S?.valueDeclaration??S?.declarations?.[0],v=ci(w);if(v){
We(v,n,d,o,p);return}if(!S||!w||!t.default.isClassDeclaration(w)){p&&(n.incompleteModule=!0);return}let E=ui.get(w),x=_e(w.getSourceFile().fileName)?ai(f,S):[];
if(E){let R=n.declarations.get(E)??[];for(let D of x)R.push({module:D.surface.specifier.text,export:D.export});for(let D of o)for(let q of W.getExportsOfModule(
D.module))xt(q)===S&&R.push({module:D.specifier.text,export:q.name});n.declarations.set(E,R);return}let L=[...o,...x.map(R=>R.surface)];for(let R of w.members)if(t.default.
isPropertyDeclaration(R)&&ie(R.name)==="\u0275mod"&&R.type&&t.default.isTypeReferenceNode(R.type)){let D=R.type.typeArguments?.[3];D?We(D,n,d,L,p):p&&(n.incompleteModule=
!0);return}let T=fn(w);if(T){let R=T.arguments[0];if(!R)return;let D=Ie(R,V),q=D?.get("exports");q?We(q,n,d,L,!0):D||(n.incompleteModule=!0);return}p&&!ri(w)&&(n.
incompleteModule=!0)}let di=()=>({declarations:new Map,incompleteModule:!1}),pi=new Map;for(let e of Ce.getSourceFiles())if(!(e.isDeclarationFile||_e(e.fileName)))
for(let n of gt(e)){let s=fn(n)?.arguments[0],o=s&&Ie(s,V),p=o?.get("declarations");if(!p)continue;let d=di();We(p,d,void 0,void 0,!0);let h=[...d.declarations.
keys()],f=o?.get("imports");f&&We(f,d,void 0,void 0,!0);for(let S of h)S.node&&pi.set(S.node,d)}let fi=new Map;function mi(e,n){let s=fi.get(e);if(s)return s;let o=n?.
get("imports"),p=pi.get(e),d=p??di();o&&!p&&We(o,d);let h=ui.get(e);!p&&h?.kind==="component"&&d.declarations.set(h,[]);let f=n?.get("standalone");return!p&&f&&
V.evaluate(f).values.includes(!1)&&(d.incompleteModule=!0),fi.set(e,d),d}let gi=new Q.SelectorMatcher,hi=new Map;for(let e of vt)try{let n=Q.CssSelector.parse(e.
selector);gi.addSelectables(n,e),e.node&&hi.set(e.node,n)}catch{nt(e.file)&&B(e.file,"parse-error",`Invalid Angular selector ${e.selector}.`)}let mn="Check the \
template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function yi(e,n,s=!1){let o=(0,Q.createCssSelectorFromNode)(
e),p=new Set,d=!1;return gi.match(o,(h,f)=>{f.kind==="directive"&&f.ownership==="angular"&&h.element&&h.element===o.element&&n?.declarations.get(f)?.some(S=>/^@angular\/(core|common|forms|router)$/.
test(S.module))&&(d=!0),(n?.declarations.has(f)||!f.node||s&&(f.inspection==="inside"||f.ownership!=="application"))&&p.add(f)}),{matches:p,angularElement:d}}let Bt=new Set,
Fi=new Set,Me=new Set,Wt=new Map,gn=new Map,hn=new Set,yn=new Set,bi=new Map;function fe(e,n,s,o,p){B(e,"unresolved",o,n,s,"warning",p)}function de(e,n,s,o,p="",d=F,h=Me){
let f=new Set,S=new Set(Ve(e)),w=!!e.fragments,v={...d,separateLiteralValues:d.separateLiteralValues||!!(e.dynamic&&e.fragments),emit:x=>{let L=x;if(w){let R=/Concrete value (.+?) in /.
exec(x.message)?.[1]??"",D=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(R);(x.rule==="parse-error"||x.rule==="literal-token"&&!D||x.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(x.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(x.source)))&&(L={...x,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+x.message})}if(e.fragments){let R=x.source.slice(
x.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(x.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(R))){let q=s.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(x.source)?.[0]||n,O=L.rule==="literal-token"?/Concrete value (.+?) in /.exec(L.message)?.[1]:void 0,
j=O?`${q}:(dynamic expression; fixed ${O})`:`${q}:(dynamic expression)`;L={...L,source:d===F?`${o.text.slice(o.offset).split(`
`)[0]} :: ${j}`:j}}}let T=`${L.file}:${L.line}:${L.column}:${L.rule}:${L.message}:${L.source}`;e.dynamic&&w&&L.rule==="unresolved"||f.has(T)||(f.add(T),d.emit(L))}};
for(let x of e.values)if(w=!!e.fragments&&!S.has(x),!(x===ue||x===null||x===void 0||typeof x=="boolean")&&!(w&&typeof x=="string"&&ho.test(x))){if(Array.isArray(
x)){w=!1,de(Kn.get(x)??{values:x,dynamic:!1,fragments:e.fragments,completeValues:S.has(x)?x:void 0},n,s,o,p,v,h);continue}if(typeof x=="object"){w=!1;for(let[L,
T]of Object.entries(x)){if(n==="class"){je(T)&&(0,le.checkClasses)(L,o,v,h);continue}de(Wn(T),"style",L,o,"",v,h)}}else n==="class"?(0,le.checkClasses)(String(x),
o,v,h):n==="css"?(0,le.checkCSS)(String(x),o,v):(0,le.checkStyle)(s.replace(/^--%NS%/,"--"),String(x)+p,o,v)}let E=n==="class"&&e.classDomain&&ao(e.classDomain,
{utilities:d.utilities,resolveComputed:x=>V.computedCallBody(x),isTrustedInputRead:x=>V.trustedInputRead(x),intrinsicRegExpTestIntact:V.classGuardIntact()});e.dynamic&&
!E&&d.emit(Oe(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function Ae(e,n,s=0){if(!e||s>40)return{values:[],dynamic:!0};let o=p=>Ae(p,n,s+1);switch(go.get(e.constructor)){case"\
ASTWithSource":return o(e.ast);case"PrefixNot":{let p=o(e.expression);return{values:ge(p.values).filter(d=>d!==ue).map(d=>!d),dynamic:p.dynamic}}case"LiteralPri\
mitive":return{values:[e.value],dynamic:!1};case"LiteralArray":{let p=e.expressions.map(o),d=p.flatMap(h=>h.values);return Kn.set(d,Ne(p)),{values:[d],dynamic:p.
some(h=>h.dynamic),fragments:p.some(h=>h.fragments)}}case"LiteralMap":{let p={},d=!1,h=!1;return e.keys.forEach((f,S)=>{let w=o(e.values[S]);p[f.key]=bo(w),d||=
w.dynamic,h||=!!w.fragments}),{values:[p],dynamic:d,fragments:h}}case"Conditional":return So(o(e.condition),()=>o(e.trueExp),()=>o(e.falseExp));case"Call":{let p=e.
receiver;if(p instanceof Q.PropertyRead&&(p.receiver instanceof Q.ImplicitReceiver||p.receiver instanceof Q.ThisReceiver)){let d=n.get(p.name);if(d&&t.default.isPropertyDeclaration(
d.parent)&&!e.args.length)return V.computedMemberValue(d.parent);if(d&&t.default.isMethodDeclaration(d.parent))return V.methodValue(d.parent,e.args.map(o))}return{
values:[],dynamic:!0}}case"Binary":{let p=o(e.left);if(["||","??","&&"].includes(e.operation))return an(p,()=>o(e.right),e.operation);let d=o(e.right);return e.
operation==="+"?zn(p,d):{values:[],dynamic:!0}}case"PropertyRead":if((e.receiver instanceof Q.ImplicitReceiver||e.receiver instanceof Q.ThisReceiver)&&n.has(e.name)){
let p=n.get(e.name);return t.default.isPropertyDeclaration(p.parent)?V.declarationValue(p.parent):V.evaluate(p)}return{values:[],dynamic:!0};case"Interpolation":{
let p=e.expressions.map(o);return{values:[...e.strings.filter(d=>d.trim()),...p.flatMap(d=>d.values)],dynamic:!0,fragments:!0}}default:return{values:[],dynamic:!0}}}
function wt(e,n,s=new Set){if(s.has(e))return;if(s.add(e),t.default.isStringLiteralLike(e))return e.text===n?e:void 0;if(t.default.isArrayLiteralExpression(e))for(let d of e.
elements){let h=wt(t.default.isSpreadElement(d)?d.expression:d,n,s);if(h)return h}if(t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.
isSatisfiesExpression(e))return wt(e.expression,n,s);let o=V.symbol(e);o&&o.flags&t.default.SymbolFlags.Alias&&(o=W.getAliasedSymbol(o));let p=o?.valueDeclaration;
if(p&&t.default.isVariableDeclaration(p)&&p.initializer)return wt(p.initializer,n,s)}function Si(e){let n=e.getText().slice(1,-1),s=[],o=0;for(;o<n.length;){let d=o;
if(n[o]!=="\\"){s.push(d),o+=n[o]==="\r"&&n[o+1]===`
`?2:1;continue}o++;let h=n[o++];if(h===`
`||h==="\r"){h==="\r"&&n[o]===`
`&&o++;continue}if(h==="x")o+=2;else if(h==="u")if(n[o]==="{"){let f=n.indexOf("}",o),S=Number.parseInt(n.slice(o+1,f),16);o=f<0?n.length:f+1,S>65535&&s.push(d)}else
o+=4;s.push(d)}let p=e.getStart()+1;return d=>p+(s[d]??n.length)}function Ye(e,n=new Set){if(n.has(e))return[];if(n=new Set(n).add(e),t.default.isArrayLiteralExpression(
e))return e.elements.flatMap(d=>Ye(t.default.isSpreadElement(d)?d.expression:d,n));if(t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.
isSatisfiesExpression(e))return Ye(e.expression,n);let s=V.symbol(e);s&&s.flags&t.default.SymbolFlags.Alias&&(s=W.getAliasedSymbol(s));let o=s?.valueDeclaration;
if(o&&t.default.isVariableDeclaration(o)&&o.initializer)return Ye(o.initializer,n);if(t.default.isBinaryExpression(e)&&e.operatorToken.kind===t.default.SyntaxKind.
PlusToken){let d=[...Ye(e.left,n),...Ye(e.right,n)];if(d.length&&d.every(h=>{if(h.fragments)return!1;try{return Xe.default.parse(h.value),!0}catch{return!1}}))return d}
let p=V.evaluate(e);return se(p).map(d=>({value:d,expression:e,fragments:p.fragments}))}let vi=new Set,Fn=new Map;async function bn(e){if(nt(e))return!0;if(Fn.has(
e))return Fn.get(e);let s=await ee(e)!==void 0;return Fn.set(e,s),s&&Bt.add(e),s}function No(e,n){let s=e.node;if(!s)return e.kind==="component";let o=ze(s,W),p=o?
Ie(o.expression,V)?.get("inputs"):void 0;if(p&&se(V.evaluate(p)).some(d=>d.split(":").at(-1)?.trim()===n))return!0;for(let d of s.members){if(t.default.isPropertyDeclaration(
d)&&["\u0275cmp","\u0275dir"].includes(ie(d.name)??"")&&d.type&&t.default.isTypeReferenceNode(d.type)){let h=d.type.typeArguments?.[3];if(h&&t.default.isTypeLiteralNode(
h)){for(let f of h.members)if(t.default.isPropertySignature(f)&&f.type&&(t.default.isLiteralTypeNode(f.type)&&t.default.isStringLiteral(f.type.literal)&&f.type.
literal.text===n||t.default.isTypeLiteralNode(f.type)&&f.type.members.some(S=>t.default.isPropertySignature(S)&&ie(S.name)==="alias"&&S.type&&t.default.isLiteralTypeNode(
S.type)&&t.default.isStringLiteral(S.type.literal)&&S.type.literal.text===n)))return!0}}for(let h of et(d)){let f=t.default.isCallExpression(h.expression)?h.expression:
void 0;if(we(f?.expression??h.expression,s.getSourceFile(),W)!=="Input")continue;if(((f?V.evaluate(f.arguments[0]).values:[]).flatMap(v=>typeof v=="string"?[v]:
v&&typeof v=="object"&&!Array.isArray(v)&&typeof v.alias=="string"?[v.alias]:[])[0]??ie(d.name))===n)return!0}if(t.default.isPropertyDeclaration(d)&&d.initializer&&
t.default.isCallExpression(d.initializer)){let h=d.initializer.expression;if(we(h,s.getSourceFile(),W)==="input"||t.default.isPropertyAccessExpression(h)&&h.name.
text==="required"&&we(h.expression,s.getSourceFile(),W)==="input"){let S=d.initializer.arguments.at(-1);if(((S?V.evaluate(S).values.flatMap(v=>v&&typeof v=="obj\
ect"&&!Array.isArray(v)&&typeof v.alias=="string"?[v.alias]:[]):[])[0]??ie(d.name))===n)return!0}}}return!1}let xi=new Map;function Ut(e,n,s,o,p=new Map,d,h,f=Me,S,w=!1){
let v=(0,Q.parseTemplate)(s,Ze(r,e),{preserveWhitespaces:!1});if(c++,v.errors?.length){for(let T of v.errors)B(e,"parse-error",T.msg,n,h?h(T.span.start.offset):
o+T.span.start.offset);return}N?.template(v.nodes,G(e,n,s,h??(T=>o+T),["Angular message"]),p,(T,R)=>(0,ae.templateOpeningContext)(s.slice(T,R)),W,Qn);let E=S?xi.
get(S)??new Set:new Set;S&&xi.set(S,E);let x=new Set;function L(T,R){if(!T||typeof T!="object"||x.has(T))return;x.add(T);let D=T.startSourceSpan,q=D?[...R,s.slice(
D.start.offset,D.end.offset)]:R,O=j=>{let H=j.rule==="unapproved-component"?(0,ae.withBaselineSubject)(j,"Angular declaration",j.message):j;F.emit(H.severity===
"error"?(0,ae.withBaselineContext)(H,"Template",...q.map(ae.templateOpeningContext)):H)};if((T.name||T.tagName)&&T.attributes&&T.inputs){let j=T.name??"ng-templ\
ate",H=T.name||T.tagName==="ng-template"?T.attributes:[],Y=T.name||T.tagName==="ng-template"?T.inputs:[],P=A=>{let _=A.sourceSpan?.start?.offset??T.sourceSpan?.
start?.offset??0;return C(e,n,h?h(_):o+_)},z=s.slice(T.startSourceSpan?.start?.offset??T.sourceSpan.start.offset,T.startSourceSpan?.end?.offset??T.sourceSpan.end.
offset),K={...F,emit:A=>O({...A,source:`${z} :: ${A.source}`})};for(let A of H)A.name==="stroke-width"&&es(T)||(A.name==="class"&&(0,le.checkClasses)(A.value,P(
A),K,f),A.name==="style"&&(0,le.checkCSS)(A.value,P(A),K),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(A.name)||
["width","height"].includes(A.name)&&jt.hasElement(j,[]))&&(0,le.checkStyle)(A.name,A.value,P(A),K));let{matches:oe,angularElement:U}=w?{matches:new Set,angularElement:!1}:
yi(T,d,!S);if(!w){for(let A of oe){c++;let _=z;if(A.ownership==="application"&&A.inspection==="outside"){if(E.has(A))continue;E.add(A);let Se=Ze(r,A.file),Ke=A.
usage==="warning"?"warning":"error";O({...Oe(P(T),"unchecked-local-component",Ke,`Angular ${A.kind} ${A.name} in ${Se} matches ${A.selector}. Its declaration is\
 outside checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(Se)} or its directory to checks.source_roots to inspect the component body.`,
_),component:{name:A.name,declaration:Se,selector:A.selector,ownership:"application",inspection:"outside",usage:Ke}})}else if(A.usage==="error"){let Se=d?.declarations.
get(A)??[];if(A.ownership==="external"&&Se.some(Io))continue;let Ke=Se[0];O(Oe(P(T),"unapproved-component","error",`Unapproved Angular ${A.kind} ${A.name} (${Ke?.
module??"unknown module"}:${Ke?.export??A.name}) matches ${A.selector}.`,A.ownership==="external"&&Ke?"Approve the exported identity and module with a reason, o\
r use a generated/local component.":mn,s.slice(T.sourceSpan.start.offset,T.sourceSpan.end.offset)))}}!jt.hasElement(j,[])&&!["ng-template","ng-content"].includes(
j)&&!U&&![...oe].some(A=>A.kind==="component")&&O(Oe(P(T),"unapproved-component","error",`Unknown custom element ${j}; its Angular identity cannot be approved.`,
mn,s.slice(T.sourceSpan.start.offset,T.sourceSpan.end.offset)))}for(let A of Y)if(A.type===3)de(Ae(A.value,p),"style",A.name,P(A),A.unit??"",K,f);else if(A.type===
2){let _=Ae(A.value,p);(_.dynamic||_.values.some(je))&&de({values:[A.name],dynamic:!1},"class","",P(A),"",K,f)}else A.name==="class"||A.name==="ngClass"?de(Ae(A.
value,p),"class","",P(A),"",K,f):A.name==="style"||A.name==="ngStyle"?de(Ae(A.value,p),A.name==="ngStyle"?"style":"css","",P(A),"",K,f):(["width","height"].includes(
A.name)&&jt.hasElement(j,[])&&(A.type===1||A.type===0&&![...oe].some(_=>_.kind==="component"||No(_,A.name)))||A.type===1&&["fill","stroke","opacity","font-size",
"stroke-width"].includes(A.name))&&de(Ae(A.value,p),"style",A.name,P(A),"",K,f)}for(let j of["children","branches","cases","nodes"])if(Array.isArray(T[j]))for(let H of T[j])
L(H,q);for(let j of["empty","placeholder","loading","error"])T[j]&&L(T[j],q)}for(let T of v.nodes)L(T,[])}async function Sn(e,n){let s=I.default.resolve(I.default.
dirname(e),n);if($(a,s)||I.default.relative(r,s).split(I.default.sep).some(p=>mt.has(p))){B(e,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await ee(s);if(o!==void 0)return Bt.add(s),{file:s,text:o}}function vn(e,n=new Set){if(!e)return"scoped";if(n.has(e))return"unknown";if(n=
new Set(n).add(e),t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.isSatisfiesExpression(e))return vn(e.expression,n);if(t.default.
isPropertyAccessExpression(e)&&we(e.expression,e.getSourceFile(),W)==="ViewEncapsulation"){if(e.name.text==="None")return"global";if(e.name.text==="Emulated")return"\
scoped";if(e.name.text==="ShadowDom")return"shadow"}if(t.default.isNumericLiteral(e))return e.text==="2"?"global":e.text==="3"?"shadow":e.text==="0"?"scoped":"u\
nknown";if(t.default.isIdentifier(e)){let s=W.getSymbolAtLocation(e);s&&s.flags&t.default.SymbolFlags.Alias&&(s=W.getAliasedSymbol(s));let o=s?.valueDeclaration;
if(o&&t.default.isVariableDeclaration(o)&&o.initializer&&t.default.isVariableDeclarationList(o.parent)&&o.parent.flags&t.default.NodeFlags.Const)return vn(o.initializer,
n)}return"unknown"}function xn(e){let n=new Set;for(;!n.has(e);){if(n.add(e),t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.isTypeAssertionExpression(
e)||t.default.isNonNullExpression(e)||t.default.isSatisfiesExpression(e)){e=e.expression;continue}let s=t.default.isIdentifier(e)&&V.symbol(e)?.valueDeclaration;
if(s&&t.default.isVariableDeclaration(s)&&s.initializer){e=s.initializer;continue}break}return e}function me(e){let n=W.getTypeAtLocation(e);if((n.isUnion()?n.types:
[n]).some(d=>["setProperty","cssText"].some(h=>W.getPropertyOfType(d,h)?.declarations?.some(f=>{let S=f.getSourceFile().fileName;return I.default.basename(S)===
"lib.dom.d.ts"&&Re.some(w=>$(w,S))}))))return!0;let o=xn(e);if(o!==e)return me(o);let p=pe(e,W);return p?.name==="style"&&Te(p.receiver)}function Te(e){let n=W.
getTypeAtLocation(e);if((n.isUnion()?n.types:[n]).some(p=>W.getPropertyOfType(p,"setAttribute")?.declarations?.some(d=>{let h=d.getSourceFile().fileName;return I.default.
basename(h)==="lib.dom.d.ts"&&Re.some(f=>$(f,h))})))return!0;let o=xn(e);return o!==e&&Te(o)}function Ue(e){let n=W.getTypeAtLocation(e);if(n.getSymbol()?.declarations?.
some(p=>p.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(W.typeToString(n)))return!0;let o=W.getSymbolAtLocation(
t.default.isPropertyAccessExpression(e)?e.name:e)?.valueDeclaration;if(o&&(t.default.isParameter(o)||t.default.isPropertyDeclaration(o))&&o.type&&t.default.isTypeReferenceNode(
o.type)&&t.default.isIdentifier(o.type.typeName)){let p=vo(o.type.typeName,o.getSourceFile());return p?.module==="@angular/core"&&p.export==="Renderer2"}return!1}
function Le(e,n){let s=W.getTypeAtLocation(e);if((s.isUnion()?s.types:[s]).some(d=>{let h=d.getSymbol();return!!h&&(!n||n.includes(h.name))&&!!h.declarations?.some(
f=>I.default.basename(f.getSourceFile().fileName)==="lib.dom.d.ts"&&Re.some(S=>$(S,f.getSourceFile().fileName)))}))return!0;let p=xn(e);return p!==e&&Le(p,n)}function wi(e){
if(Te(e)||Le(e,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=W.getTypeAtLocation(
e);return(n.isUnion()?n.types:[n]).some(o=>{let p=o.getSymbol()?.name;return!!p&&p.startsWith("CSS")&&Le(e)})}function wn(e,n=new Set){if(n.has(e))return!1;for(n=
new Set(n).add(e);t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.isNonNullExpression(e);)e=e.expression;let s=V.symbol(e)?.valueDeclaration;
if(s&&t.default.isVariableDeclaration(s)&&t.default.isVariableDeclarationList(s.parent)&&s.parent.flags&t.default.NodeFlags.Const&&s.initializer)return wn(s.initializer,
n);if(!t.default.isCallExpression(e))return!1;let o=pe(e.expression,W);if(!o||!Le(o.receiver)||!o.name)return!1;let p=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!e.arguments[p]&&Pe(e.arguments[p],W)==="style"}function Kt(e){let n=V.
symbol(e);return n?.name==="Object"&&!!n.declarations?.some(s=>Re.some(o=>$(o,s.getSourceFile().fileName)))}function Et(e){let n=pe(e.expression,W);if(n?.name!==
"assign"||!Kt(n.receiver)||!V.nativeIntact("Object")||e.arguments.length<2||!me(e.arguments[0]))return;let s=[];for(let o of e.arguments.slice(1)){if(!t.default.
isObjectLiteralExpression(o))return;for(let p of o.properties){if(!t.default.isPropertyAssignment(p))return;let d=t.default.isComputedPropertyName(p.name)?Pe(p.
name.expression,W):ie(p.name);if(d===void 0)return;s.push({name:d,value:p.initializer})}}return s}let ot=!1,ke=!1,En=new Set,Qe=new Map,zt=new Set,Ei=new Map,Tt=new Map,
st=new Map,qt=new Map,kt=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),Ct=(e,n)=>{if(!(!e||!n||e.length*
n.length>128))return[...new Map(e.flatMap(s=>n.map(o=>{let p=new Set([...s,...o]);return[[...p].sort().join(" "),p]}))).values()]},$t=e=>{if(e!==ue){if(typeof e==
"string")return[new Set(e.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(e)){if(tt.has(e)){let n=e.map($t);return n.every(s=>!!s)?n.flatMap(s=>s):
void 0}return e.reduce((n,s)=>Ct(n,$t(s)),[new Set])}return e&&typeof e=="object"?Object.entries(e).reduce((n,[s,o])=>{let p=Wn(o),d=ge(p.values),h=[];return(p.
dynamic||d.some(f=>!je(f)))&&h.push(new Set),(p.dynamic||d.some(je))&&h.push(...$t(s)),Ct(n,h)},[new Set]):[new Set]}},At=(e,n)=>{for(let s of n.selectors)e.selectors.
add(s);for(let s of n.optional)e.optional.add(s);e.classesUnknown||=n.classesUnknown,e.idUnknown||=n.idUnknown,e.classAlternatives=Ct(e.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(e.keyAlternatives=[...new Set([...e.keyAlternatives??[],...n.keyAlternatives])])},Tn=(e,n,s,o=!1)=>{let p=d=>{e.selectors.add(d),e.optional.
add(d)};if(n.startsWith("class.")){(s.dynamic||s.values.some(je))&&p("."+n.slice(6));let d=[];(s.dynamic||s.values.some(h=>!je(h)))&&d.push(new Set),(s.dynamic||
s.values.some(je))&&d.push(new Set(["."+n.slice(6)])),e.classAlternatives=Ct(e.classAlternatives,d)}else if(n==="class"||n==="ngClass"){let d=f=>{if(typeof f=="\
string")for(let S of f.split(/\s+/).filter(Boolean))p("."+S);else if(Array.isArray(f))for(let S of f)d(S);else if(f&&typeof f=="object")for(let[S,w]of Object.entries(
f))je(w)&&d(S)};for(let f of Ve(s))d(f);e.classesUnknown||=!!s.fragments||s.dynamic&&!o;let h=Ve(s).map($t);e.classAlternatives=Ct(e.classAlternatives,!s.dynamic&&
!s.fragments&&h.every(f=>!!f)?h.flatMap(f=>f):void 0)}else if(n==="id"){for(let d of Ve(s))(typeof d=="string"||typeof d=="number")&&String(d)&&p("#"+d);e.idUnknown||=
s.dynamic||!!s.fragments}},Ht=new Map,Ti=new Map,qe=e=>{let n=Ti.get(e);return n||Ti.set(e,n=kt()),n},ki=[],at=new Map,kn=new Map,Gt=new Set,Ci=new Set,Lt=(e,n,s=!1)=>{
if(En.add(e),n||Gt.add(e),n&&s){let o=qt.get(e)??new Set;o.add(n),qt.set(e,o)}},rt=(e,n,s)=>e.set(n,e.has(n)?Ne([e.get(n),s]):s);F.customPropertyWrites=En;let Pt=(e,n)=>{
e.dynamic&&(F.customPropertyWrites="unknown");for(let s of se(e))s.startsWith("--")&&(Lt(s),n&&!n.fragments&&Qe.set(s,[...Qe.get(s)??[],...se(n)]))},Ai=e=>{e.dynamic&&
(F.customPropertyWrites="unknown");for(let n of se(e))try{Xe.default.parse(n).walkDecls(s=>{s.prop.startsWith("--")&&(Lt(s.prop),e.fragments||Qe.set(s.prop,[...Qe.
get(s.prop)??[],s.value]))})}catch{F.customPropertyWrites="unknown"}},$e=e=>{ot=!0,Ai(e)},Li=e=>{let n=e.parent;return!t.default.isVariableDeclaration(n)||!t.default.
isIdentifier(n.name)||V.exported(n)||n.initializer!==e||!t.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&t.default.NodeFlags.Const)?!1:V.references(
n).every(s=>{let o=s.parent;return(t.default.isPropertyAccessExpression(o)||t.default.isElementAccessExpression(o))&&o.expression===s||t.default.isCallExpression(
o)&&o.arguments[0]===s&&!!Et(o)})},Cn=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),Pi=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[e]of u){let s=function(o){
if(t.default.isTypeNode(o))return;let p=pe(o,W);if(p&&wn(p.receiver)&&V.written(o)&&(ke=!0,fo(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(p.name??"")?$e(ti(o.parent)):F.customPropertyWrites="unknown"),p&&wi(p.receiver)){if(W.getTypeAtLocation(o).flags&(t.default.TypeFlags.Any|t.default.TypeFlags.
Unknown)&&(ke=!0,F.customPropertyWrites="unknown"),V.written(o)){let S=me(p.receiver)&&p.name!==void 0,w=Te(p.receiver)&&p.name==="style";!S&&!w&&(ke=!0),Le(p.receiver,
["Attr"])&&(ke=!0,wn(p.receiver)||(F.customPropertyWrites="unknown"))}let h=t.default.isCallExpression(o.parent)&&o.parent.expression===o,f=W.getTypeAtLocation(
o);f.getCallSignatures().length&&!Cn.has(p.name??"")&&!Pi.has(p.name??"")&&(ke=!0,Le(p.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(F.customPropertyWrites="unknown")),!h&&f.getCallSignatures().length&&Pi.has(p.name??"")&&(F.customPropertyWrites=
"unknown")}if((t.default.isPropertyAccessExpression(o)||t.default.isElementAccessExpression(o)||t.default.isCallExpression(o)||t.default.isNewExpression(o)||t.default.
isIdentifier(o)&&!(t.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((t.default.isVariableDeclaration(o.parent)||t.default.isParameter(o.parent)||
t.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&wi(o)){let h=o;for(;(t.default.isParenthesizedExpression(h.parent)||t.default.isAsExpression(h.
parent)||t.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let f=h.parent,S=(t.default.isPropertyAccessExpression(f)||t.default.isElementAccessExpression(
f))&&f.expression===h,w=t.default.isCallExpression(f)&&f.arguments.includes(h)&&(()=>{let E=pe(f.expression,W),x=V.symbol(f.expression);return E&&Cn.has(E.name??
"")&&Le(E.receiver)||!!x&&Cn.has(x.name)&&!!x.declarations?.some(L=>I.default.basename(L.getSourceFile().fileName)==="lib.dom.d.ts")})(),v=t.default.isCallExpression(
f)&&f.arguments[0]===h&&me(h)&&!!Et(f);!S&&!w&&!v&&!Li(h)&&(ke=!0,F.customPropertyWrites="unknown")}if(p){let h=!!(W.getTypeAtLocation(p.receiver).flags&(t.default.
TypeFlags.Any|t.default.TypeFlags.Unknown)),f=p.name,S=me(p.receiver),w=Ue(p.receiver),v=Te(p.receiver);if(f&&(["setProperty","removeProperty"].includes(f)&&(S||
h)||["setStyle","removeStyle"].includes(f)&&(w||h)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(f)&&(v||w||h))&&!(t.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(F.customPropertyWrites="\
unknown"),S&&f===void 0&&(F.customPropertyWrites="unknown"),S){let x=p.receiver.parent;(!(t.default.isPropertyAccessExpression(x)||t.default.isElementAccessExpression(
x))||x.expression!==p.receiver)&&(F.customPropertyWrites="unknown")}}if((t.default.isPropertyAccessExpression(o)||t.default.isElementAccessExpression(o)||t.default.
isIdentifier(o)&&!(t.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((t.default.isVariableDeclaration(o.parent)||t.default.isParameter(o.parent)||
t.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&me(o)){let h=o;for(;(t.default.isParenthesizedExpression(h.parent)||t.default.isAsExpression(h.
parent)||t.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let f=h.parent;!((t.default.isPropertyAccessExpression(f)||t.default.isElementAccessExpression(
f))&&f.expression===h)&&!(t.default.isCallExpression(f)&&f.arguments[0]===h&&Et(f))&&!Li(h)&&(F.customPropertyWrites="unknown")}if(t.default.isCallExpression(o)){
let h=pe(o.expression,W);if(h){let f=h.name,S=h.receiver;Le(S)&&W.getTypeAtLocation(o).flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown)&&(ke=!0,F.customPropertyWrites=
"unknown");let w=!!(W.getTypeAtLocation(S).flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown));if(f&&["setProperty","removeProperty"].includes(f)&&(me(
S)||w)&&Pt(V.evaluate(o.arguments[0]),f==="setProperty"&&me(S)?V.evaluate(o.arguments[1]):void 0),f&&["setStyle","removeStyle"].includes(f)&&(Ue(S)||w)&&Pt(V.evaluate(
o.arguments[1]),f==="setStyle"&&Ue(S)?V.evaluate(o.arguments[2]):void 0),f&&["setAttribute","removeAttribute"].includes(f)&&(Te(S)||Ue(S)||w)){let v=V.evaluate(
o.arguments[Ue(S)?1:0]);v.dynamic?F.customPropertyWrites="unknown":se(v).includes("style")&&(f==="removeAttribute"?ot=!0:Te(S)||Ue(S)?$e(V.evaluate(o.arguments[Ue(
S)?2:1])):F.customPropertyWrites="unknown")}if(f&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(f)&&(Te(S)||w)){let v=V.evaluate(o.arguments[f===
"toggleAttribute"?0:1]);v.dynamic?F.customPropertyWrites="unknown":se(v).includes("style")&&(f==="setAttributeNS"?Te(S)?$e(V.evaluate(o.arguments[2])):F.customPropertyWrites=
"unknown":ot=!0)}if(f&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(f)&&(Te(S)||w)&&(f==="removeAttributeNode"?ot=!0:F.customPropertyWrites=
"unknown"),f&&["insertRule","replaceSync","replace"].includes(f)&&Le(S)&&(ke=!0,F.customPropertyWrites="unknown",Ai(V.evaluate(o.arguments[0]))),f&&Le(S,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(f)&&(ke=!0,f.startsWith("remove")?ot=!0:F.customPropertyWrites="unk\
nown"),f==="assign"&&Kt(S)&&o.arguments[0]&&Le(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&(ke=!0,F.customPropertyWrites="unknown"),
f==="assign"&&Kt(S)&&o.arguments[0]&&Te(o.arguments[0])){V.nativeIntact("Object")||(F.customPropertyWrites="unknown");for(let v of o.arguments.slice(1)){if(!t.default.
isObjectLiteralExpression(v)){F.customPropertyWrites="unknown";continue}for(let E of v.properties){if(!t.default.isPropertyAssignment(E)){F.customPropertyWrites=
"unknown";continue}let x=t.default.isComputedPropertyName(E.name)?Pe(E.name.expression,W):ie(E.name);x===void 0?F.customPropertyWrites="unknown":x==="style"&&$e(
V.evaluate(E.initializer))}}}if(f==="assign"&&Kt(S)&&o.arguments[0]&&me(o.arguments[0])){let v=Et(o);if(!v)F.customPropertyWrites="unknown";else for(let E of v)
if(E.name==="cssText")$e(V.evaluate(E.value));else if(E.name.startsWith("--")){Lt(E.name);let x=V.evaluate(E.value);x.fragments||Qe.set(E.name,[...Qe.get(E.name)??
[],...se(x)])}}}}t.default.isDeleteExpression(o)&&t.default.isElementAccessExpression(o.expression)&&me(o.expression.expression)&&Pt(V.evaluate(o.expression.argumentExpression));
let d=ni(o);if(d){let h=d.target,f=d.value,S=pe(h,W);S&&me(S.receiver)&&S.name?.startsWith("--")&&Pt({values:[S.name],dynamic:!1},f()),S?.name==="style"&&Te(S.receiver)&&
$e(f()),S?.name==="cssText"&&me(S.receiver)&&$e(f()),t.default.isPropertyAccessExpression(h)&&h.name.text==="cssText"&&(me(h.expression)||W.getTypeAtLocation(h.
expression).flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown))&&$e(f()),t.default.isElementAccessExpression(h)&&me(h.expression)&&Pt(V.evaluate(h.argumentExpression))}
t.default.forEachChild(o,s)};var Ro=s;if(!e.endsWith(".ts"))continue;let n=Ce.getSourceFile(e);n&&s(n)}let Di=new Set,Dt=!1;function It(e,n=new Map,s,o=!1){let p=(0,Q.parseTemplate)(
e,"custom-property-write-coverage");for(let v of p.styles)Di.add(v);if((p.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(e))&&(Dt=!0),p.errors?.length){F.
customPropertyWrites="unknown";return}let d=new Set,h=s&&ze(s,W),f=h&&Ie(h.expression,V),S=s?mi(s,f):void 0;!o&&S?.incompleteModule&&(ke=!0,F.customPropertyWrites=
"unknown");function w(v,E=[],x=!1){if(!v||typeof v!="object"||d.has(v))return;d.add(v);let L=kt(),T=new Map,R=!1,D=!1,q=!1,O=!1,j=typeof v.name=="string"&&v.name!==
"ng-container"&&v.name!=="ng-template",H=new Set;typeof v.name=="string"&&H.add(v.name);let Y=(U,A)=>{Lt(U,s,o),rt(T,U,A)},P=U=>{(U.dynamic||U.values.some(A=>typeof A!=
"string"))&&(R=!0,F.customPropertyWrites="unknown");for(let A of se(U))try{Xe.default.parse(A).walkDecls(_=>{_.prop.startsWith("--")&&Y(_.prop,{values:[_.value],
dynamic:!1})})}catch{R=!0,F.customPropertyWrites="unknown"}};for(let U of j?v.attributes??[]:[]){if(U.name==="style"&&P({values:[U.value],dynamic:!1}),U.name===
"class")for(let A of U.value.split(/\s+/).filter(Boolean))H.add("."+A);U.name==="id"&&H.add("#"+U.value)}for(let U of j?v.inputs??[]:[]){if(U.type===2?Tn(L,"cla\
ss."+U.name,Ae(U.value,n)):["class","ngClass","id"].includes(U.name)&&Tn(L,U.name,Ae(U.value,n),go.get((U.value.ast??U.value).constructor)==="LiteralMap"),U.type===
3&&U.name.startsWith("--")){let A=Ae(U.value,n);Y(U.name.replace(/^--%NS%/,"--"),{...A,values:A.values.map(_=>typeof _=="number"&&U.unit?`${_}${U.unit}`:_)})}else if(U.
name==="style")R=!0,F.customPropertyWrites="unknown",P(Ae(U.value,n));else if(U.name==="ngStyle"){R=!0,F.customPropertyWrites="unknown";let A=Ae(U.value,n);(A.dynamic||
!A.values.length||A.values.some(_=>!_||typeof _!="object"||Array.isArray(_)))&&(R=!0,F.customPropertyWrites="unknown");for(let _ of A.values)if(_&&typeof _=="ob\
ject"&&!Array.isArray(_))for(let[Se,Ke]of Object.entries(_))Se.startsWith("--")&&Y(Se,Wn(Ke))}(U.name==="class"||U.name==="ngClass"||U.type===2)&&(q=!0),U.name===
"id"&&(O=!0),D=q||O}let z={selectors:H,values:T,uncertainStyles:R,uncertainClasses:D,unknownClassNames:q,unknownId:O,ancestors:E,bindings:L,hostDetached:x};if(s){
if(o){At(qe(s),L);let U=st.get(s)??new Map;for(let[A,_]of T)rt(U,A,_);st.set(s,U)}else if(j){let U=Tt.get(s)??[];U.push(z),Tt.set(s,U)}}if(!o&&s&&v.attributes&&
v.inputs){let U=[...yi(v,S).matches];U.some(_=>_.ownership==="application"&&_.inspection==="outside")&&(ke=!0,F.customPropertyWrites="unknown",z.uncertainStyles=
z.uncertainClasses=z.unknownClassNames=z.unknownId=!0);let A=U.filter(_=>_.node&&S?.declarations.has(_)&&!(_.ownership==="application"&&_.inspection==="outside"));
j&&A.length&&ki.push({owner:s,subject:z,matches:A,values:T,selectors:H,state:L})}let K=v.tagName==="ng-template"?[]:j?[...E,z]:E,oe=x||v.tagName==="ng-template";
for(let U of["children","branches","cases","nodes"])if(Array.isArray(v[U]))for(let A of v[U])w(A,K,oe);for(let U of["empty","placeholder","loading","error"])v[U]&&
w(v[U],K,oe)}for(let v of p.nodes)w(v)}let An=new Map,Ii=new Set,_t=new Set,Vo=(e,n)=>{try{(n?Un.default.parse(e):Xe.default.parse(e)).walkAtRules("property",s=>{
_t.add(s.params.trim())})}catch{}},Yt=!1,Ni=(e,n=!1,s=!1)=>{if(s&&Ii.add(e),An.has(e))return;let o=[];try{let p=n?Un.default.parse(e):Xe.default.parse(e);n&&p.walkAtRules(
d=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(d.name)&&(Yt=!0)}),p.walkDecls(d=>{if(!d.prop.startsWith("--"))return;/\$|#\{/.
test(d.prop)&&(Yt=!0);let h=d.parent?.type==="rule"?d.parent.selector:void 0,f=!0;for(let w=d.parent?.parent;w&&w.type!=="root";w=w.parent)(w.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(w.name))&&(f=!1);let S=f?h?.split(",").map(w=>w.trim()).filter(w=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(w)&&!!w)??[]:[];S.length||o.push({name:d.prop});
for(let w of S)o.push({name:d.prop,value:d.value,selector:w})}),p.walkAtRules("property",d=>{o.push({name:d.params.trim()}),_t.add(d.params.trim())})}catch{Yt=!0}
An.set(e,o)},Qt=new Set,ut=new Set,lt=new Set,Nt=new Set;for(let[e,n]of u){if(!e.endsWith(".ts"))continue;let s=Ce.getSourceFile(e);if(s)for(let o of gt(s)){let p=ze(
o,W);if(!p)continue;zt.add(o);let d=(E,x)=>{Lt(E,o,!0);let L=st.get(o)??new Map;rt(L,E,x),st.set(o,L)};for(let E of o.members)for(let x of et(E)){if(!t.default.
isCallExpression(x.expression))continue;let L=we(x.expression.expression,s,W);if(L!=="HostBinding"){if(!L&&W.getTypeAtLocation(x.expression.expression).flags&(t.default.
TypeFlags.Any|t.default.TypeFlags.Unknown)){F.customPropertyWrites="unknown";let j=qe(o);j.classesUnknown=j.idUnknown=!0}continue}let T=ii(x.expression,E);if(T.
dynamic){F.customPropertyWrites="unknown";let j=qe(o);j.classesUnknown=j.idUnknown=!0}let R=t.default.isPropertyDeclaration(E)?V.declarationValue(E):{values:[],
dynamic:!0},D=[...new Set(se(T))],q=qe(o),O=[];for(let j of D){let H=j,Y=D.length>1?kt():q;if(Tn(Y,H,R),O.push(Y),H.startsWith("style.--")){let[P,z]=H.slice(6).
split(".");d(P,{...R,dynamic:R.dynamic||T.dynamic||D.length>1,values:R.values.map(K=>typeof K=="number"&&z?`${K}${z}`:K)})}else if(H==="style"){F.customPropertyWrites=
"unknown";for(let P of se(R))try{Xe.default.parse(P).walkDecls(z=>{z.prop.startsWith("--")&&d(z.prop,{values:[z.value],dynamic:!1})})}catch{F.customPropertyWrites=
"unknown"}}}D.length>1&&O.some(j=>j.selectors.size||j.classesUnknown||j.idUnknown)&&(q.keyAlternatives??=[]).push(O)}let h=Ie(p.expression,V);if(!h){F.customPropertyWrites=
"unknown";continue}let f=new Map;for(let E of o.members){let x=ie(E.name);x&&t.default.isPropertyDeclaration(E)&&E.initializer?f.set(x,E.initializer):x&&t.default.
isMethodDeclaration(E)&&t.default.isIdentifier(E.name)&&f.set(x,E.name)}let S=h.get("template");if(S){let E=V.evaluate(S);E.dynamic&&(F.customPropertyWrites="un\
known");for(let x of se(E))It(x,f,o)}let w=h.get("templateUrl");if(w){let E=V.evaluate(w);E.dynamic&&(F.customPropertyWrites="unknown");for(let x of se(E)){let L=await Sn(
e,x);L?(Ci.add(L.file),It(L.text,f,o)):F.customPropertyWrites="unknown"}}let v=h.get("host");if(v){let E=V.evaluate(v);if(E.dynamic){F.customPropertyWrites="unk\
nown";let x=qe(o);x.classesUnknown=x.idUnknown=!0}for(let x of E.values)if(x&&typeof x=="object"&&!Array.isArray(x))for(let[L,T]of Object.entries(x)){if((L==="c\
lass"||L==="id")&&typeof T!="string"){let R=qe(o);L==="class"?R.classesUnknown=!0:R.idUnknown=!0}if((L==="class"||L==="id")&&typeof T=="string"){let R=Ht.get(o)??
new Set;if(L==="class")for(let D of T.split(/\s+/).filter(Boolean))R.add("."+D);else T&&R.add("#"+T);Ht.set(o,R)}L==="style"&&It(`<div style="${String(T).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,f,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(L)&&typeof T=="string"&&It(`<div ${L}="${T.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,f,o,!0)}}}}for(let[e,n]of u)e.endsWith(".html")&&!Ci.has(e)&&It(n);for(let e of ki){let n=new Map;for(let o of e.
matches)for(let p of Ht.get(o.node)??[])e.selectors.add(p);for(let o of e.matches)if(o.kind==="directive")for(let[p,d]of st.get(o.node)??[])rt(n,p,{...d,dynamic:!0,
classDomain:void 0});let s=kt();At(s,e.state);for(let o of e.matches)At(s,qe(o.node));Object.assign(e.state,s);for(let o of e.matches){let p=new Map;for(let[h,f]of e.
values)rt(p,h,{...f,dynamic:!0,classDomain:void 0});for(let[h,f]of n)rt(p,h,f);let d=at.get(o.node)??[];d.push({id:{},values:p,selectors:new Set(e.selectors),state:s,
parent:e.owner,subject:e.subject}),at.set(o.node,d)}n.size&&kn.set(e.values,n)}if(ot)for(let e of En)Gt.add(e);let Vi=e=>!!e&&!e.dynamic&&e.values.length>0&&ge(
e.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),ct=e=>Ve(
e).filter(n=>typeof n=="string"||typeof n=="number").map(String),Vt=e=>e?ge(e.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!e.
fragments||ct(e).includes(n)||!ho.test(n)):[];for(let e of zt){let n=[],s={selectors:[":host"],host:!0};for(let[d,h]of st.get(e)??[])n.push({name:d,selector:":h\
ost",origin:s,values:Vt(h),fragments:h.fragments,wholeValues:ct(h),complete:!ke&&Vi(h)&&!(at.get(e)??[]).some(f=>f.values.has(d))&&!Gt.has(d)&&[...qt.get(d)??[]].
every(f=>f===e)});let o=Tt.get(e)??[],p=new Set(o.flatMap(d=>[...d.selectors]));for(let d of p){let h=o.filter(S=>S.selectors.has(d)||S.uncertainClasses&&(d.startsWith(
".")||d.startsWith("#"))),f=new Set(h.flatMap(S=>[...S.values.keys()]));for(let S of f){let w=!ke&&h.length>0&&h.every(v=>!v.uncertainStyles&&!v.uncertainClasses&&
Vi(v.values.get(S)))&&!Gt.has(S)&&!qt.get(S)?.size;for(let v of h){let E=v.values.get(S);n.push({name:S,selector:d,values:Vt(E),complete:w,fragments:E?.fragments,
wholeValues:E?ct(E):[],subjectSelectors:[...v.selectors],partialSubject:!0,subjectClassesUnknown:v.unknownClassNames,subjectIdUnknown:v.unknownId,subjectId:v.values,
origin:{subjectId:v.values,selectors:[...v.selectors]}})}}}for(let d of o)for(let h of d.ancestors)for(let[f,S]of[...h.values,...kn.get(h.values)??[]])for(let w of d.
selectors)n.push({name:f,selector:w,values:Vt(S),fragments:S.fragments,wholeValues:ct(S),complete:!1,subjectSelectors:[...d.selectors],partialSubject:!0,subjectClassesUnknown:d.
unknownClassNames,subjectIdUnknown:d.unknownId,subjectId:d.values,inherited:!0,origin:{subjectId:h.values,selectors:[...h.selectors]}});for(let d of o)for(let[h,
f]of kn.get(d.values)??[])for(let S of d.selectors)n.push({name:h,selector:S,values:Vt(f),fragments:f.fragments,wholeValues:ct(f),complete:!1,subjectSelectors:[
...d.selectors],subjectId:d.values,origin:{subjectId:d.values,selectors:[...d.selectors]}});Ei.set(e,n)}for(let[e,n]of u){if(!e.endsWith(".ts"))continue;let s=Ce.
getSourceFile(e);if(s)for(let o of gt(s)){let p=ze(o,W);if(p?.kind!=="component")continue;let d=Ie(p.expression,V),h=vn(d?.get("encapsulation"));(h==="scoped"||
h==="shadow")&&Qt.add(o),h!=="unknown"&&ut.add(o),h==="shadow"&&lt.add(o),h==="unknown"&&Nt.add(o),h==="unknown"&&fe(e,n,d.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let f=new Set;Wt.set(o,f);let S=[];gn.set(o,S);let w=(E,x=!1)=>{S.push(
{css:E,scss:x}),Vo(E,x),h==="global"&&Ni(E,x,!0);for(let L of(0,le.collectLocalClasses)(E,x))f.add(L),h==="global"&&Me.add(L)},v=d?.get("styles");if(ne&&v&&V.evaluate(
v).dynamic&&(Dt=!0),v)for(let E of Ye(v))!$(a,E.expression.getSourceFile().fileName)&&await bn(E.expression.getSourceFile().fileName)&&w(E.value);for(let E of["\
styleUrl","styleUrls"]){let x=d?.get(E);if(x){ne&&V.evaluate(x).dynamic&&(Dt=!0);for(let L of se(V.evaluate(x))){let T=await Sn(e,L);if(!T){Dt=!0;continue}bi.set(
T.file,T.text),(h==="global"?yn:hn).add(T.file),w(T.text,T.file.endsWith(".scss"))}}}}}for(let[e,n]of u)if(/\.(css|scss)$/.test(e)&&(!hn.has(e)||yn.has(e))){Ni(
n,e.endsWith(".scss"));for(let s of(0,le.collectLocalClasses)(n,e.endsWith(".scss")))Me.add(s)}for(let e of yn)for(let n of(0,le.collectLocalClasses)(bi.get(e),
e.endsWith(".scss")))Me.add(n);for(let e of Wt.values())for(let n of Me)e.add(n);let Zt=ne&&I.default.resolve(r,ne.sourceRoot),Ln=ne&&Zt!==void 0?lo(ne,new Map(
[...u].filter(([e])=>/\.(css|scss)$/.test(e)).map(([e,n])=>[Ze(r,e),n])),[...Di,...[...gn.values()].flatMap(e=>e.map(n=>n.css))],F.customPropertyWrites,_t,!Dt&&
i.source_roots.some(e=>$(I.default.resolve(r,e),Zt))):void 0,Ri=new Map,Mi=new Map,Oi=(e,n)=>{if(!e.parent)return!0;if(!(e.subject?.hostDetached||Nt.has(e.parent)))
return lt.has(e.parent)?n:(n?Mi:Ri).get(e.parent)};for(let e of[!1,!0]){let n=e?Mi:Ri,s=!0;for(;s;){s=!1;for(let o of zt){if(n.has(o))continue;let p=(at.get(o)??
[]).map(h=>Oi(h,e)),d=p.every(h=>h===!0)?!0:p.every(h=>h===!1)?!1:void 0;d!==void 0&&(n.set(o,d),s=!0)}}}let ji=new Set,Bi=new WeakMap,Jt=(e,n,s)=>{if(n.keyAlternatives?.
length){let S=Bi.get(n.selectors);if(S)return S.flatMap(v=>Jt(e,v,s));let w=[{...n,keyAlternatives:void 0}];for(let v of n.keyAlternatives){let E=[],x=!1;for(let L of w)
for(let T of v){if(E.length>=128){x=!0;continue}let R=kt();At(R,L),At(R,T),R.keyBranch={},E.push(R)}if(w=E,x&&(F.customPropertyWrites="unknown",!ji.has(s))){let L=s.
getSourceFile();fe(L.fileName,L.text,s.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
ji.add(s)}}return Bi.set(n.selectors,w),w.flatMap(v=>Jt(e,v,s))}let o=[...e],p=new Set([...o,...n.selectors]),d=o.filter(S=>S.startsWith(".")),h=n.classAlternatives?.
map(S=>({classes:new Set([...S,...d]),identity:S})),f=[...p].filter(S=>S.startsWith("#"));return(h?.length?h:[void 0]).flatMap(S=>(f.length>1?f:[void 0]).map(w=>{
let v=[...p].filter(x=>(!S||!x.startsWith(".")||S.classes.has(x))&&(!w||!x.startsWith("#")||x===w)),E=new Set([...n.optional].filter(x=>v.includes(x)));if([...E].
some(x=>x.startsWith(".")))for(let x of v)x.startsWith(".")&&E.add(x);if([...E].some(x=>x.startsWith("#")))for(let x of v)x.startsWith("#")&&E.add(x);return{selectors:v,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...E],classBranch:S?.identity,idBranch:w,keyBranch:n.keyBranch}}))},
dt=new Map;function Wi(e,n=[]){let s=dt.get(e);if(s)return s;let o=new Set(Ht.get(e)),p=at.get(e),d=(hi.get(e)??[new Q.CssSelector]).map(w=>{let v=new Set;w.element&&
v.add(w.element);for(let E of w.classNames)v.add("."+E);for(let E=0;E<w.attrs.length;E+=2)w.attrs[E]==="id"&&w.attrs[E+1]&&v.add("#"+w.attrs[E+1]);return{id:{owner:e,
selector:w},values:new Map,selectors:v,state:qe(e)}}),h=128,S=(p?.length?p.every(w=>w.parent===e)?[...d,...p]:p:d).flatMap(w=>{let v=Jt([...o,...w.selectors],w.
state,e),E=Math.min(32,Math.floor(h/v.length)),x=w.parent&&w.subject&&n.length<8&&![...n,e].includes(w.parent),L=x?Wi(w.parent,[...n,e]):[],T=L.filter(D=>D.depth<
8).slice(0,E),R=!!w.parent&&(!x||T.length<L.length);return h=Math.max(0,h-T.length*v.length),(T.length?T:[void 0]).flatMap(D=>v.map(q=>{let O=D||v.length>1?{application:w.
id,parent:D?.id,variant:q}:w.id,j=H=>w.subject?.hostDetached||w.parent&&Nt.has(w.parent)?void 0:w.parent&&lt.has(w.parent)?H:D?H?D.facts.sharedStyles:D.facts.documentStyles:
Oi(w,H);return{id:O,owner:e,depth:D?D.depth+1:0,values:w.values,facts:{...q,applicationId:O,host:!0,selectors:[":host",...q.selectors],documentStyles:j(!1),sharedStyles:j(
!0),untrackedSupply:R||!w.subject?.hostDetached&&D?.facts.untrackedSupply},parent:D&&w.subject?{context:D,subject:w.subject}:void 0}}))});return dt.set(e,S),S}for(let e of zt)
Wi(e);let Ui=(e,n)=>{let s=e.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(s.filter(o=>o.startsWith("#"))).size<=1&&s.length>0&&s.every(o=>n.selectors.includes(
o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},Ki=new Map;function Pn(e){let n=Ki.get(e);if(n)return n;let s=new Map;for(let o of Tt.
get(e.owner)??[]){let p=Jt(o.selectors,o.bindings,e.owner);s.set(o.values,p.map(d=>({...d,applicationId:e.id,hostDetached:o.hostDetached,documentStyles:o.hostDetached||
Nt.has(e.owner)?void 0:lt.has(e.owner)?!1:e.facts.documentStyles,sharedStyles:o.hostDetached||Nt.has(e.owner)?void 0:lt.has(e.owner)?!0:e.facts.sharedStyles,subjectId:p.
length>1?{node:o.values,variant:d}:o.values})))}for(let o of Tt.get(e.owner)??[]){let p=o.ancestors.flatMap(d=>s.get(d.values)??[]);for(let d of s.get(o.values)??
[])d.nativeAncestors=p}return Ki.set(e,s),s}let zi=new Map,qi=e=>{if(!e.parent)return[];let{context:n,subject:s}=e.parent;return(Pn(n).get(s.values)??[]).filter(
o=>o.keyBranch===e.facts.keyBranch&&(!o.classBranch||!e.facts.classBranch||o.classBranch===e.facts.classBranch)&&(!o.idBranch||!e.facts.idBranch||o.idBranch===e.
facts.idBranch))},Dn=e=>{let n=zi.get(e);return n||(n=Xt("",e.owner,Qt.has(e.owner),[e]),zi.set(e,n)),n},In=new Map,$i=new Map,Hi=new Map;for(let e of dt.values())
for(let n of e)if(n.parent){let{context:s}=n.parent,o;if(n.facts.supply=p=>(o||(o=qi(n).map(h=>(0,le.customPropertyResolver)(Dn(s),h,"incoming"))),{complete:!1,
candidates:o.map(h=>h(p)).flatMap(h=>h.candidates)}),ut.has(n.owner))for(let p of qi(n)){if(p.sharedStyles!==!0)continue;let d=In.get(p)??[];d.push(n),In.set(p,
d),p.sameHost=h=>({complete:!1,candidates:d.flatMap(f=>{let S=$i.get(f);return S||(S=(0,le.customPropertyResolver)(Dn(f),f.facts,"own"),$i.set(f,S)),S(h).candidates})})}}
for(let[e,n]of at)if(ut.has(e)){for(let s of n)if(s.parent&&s.subject)for(let o of dt.get(s.parent)??[])for(let p of Pn(o).get(s.subject.values)??[])In.get(p)?.
some(d=>d.owner===e)||(p.untrackedSupply=!0)}function Xt(e,n,s=!1,o){let p=[...An].filter(([D])=>D!==e).flatMap(([D,q])=>q.map(O=>({...O,shared:Ii.has(D)}))),d=new Set(
p.map(D=>D.name)),h=Yt||F.customPropertyWrites==="unknown"?"unknown":new Set([...F.customPropertyWrites??[],...d]),f=[],S=[],w=[],v=new Set,E=new Map,x=!n||!s&&
ut.has(n),L=o??(n&&!x?dt.get(n)??[]:[...dt.values()].flat()),T=(D,q)=>!!n&&q.owner===n||(n?D.sharedStyles:D.documentStyles)===!0;for(let D of L){let q=D.id,O=D.
facts,j=Pn(D),H=T(O,D);if(!H&&![...j.values()].some(P=>P.some(z=>T(z,D))))continue;S.push(O),H&&(!n||D.owner===n)&&v.add(O);let Y=s?{applicationId:q,host:!0,selectors:[
":host"]}:O;for(let P of Ei.get(D.owner)??[]){let z=P.subjectId?j.get(P.subjectId)??[void 0]:[void 0];for(let K of z){if(K?!T(K,D):!H)continue;let oe=P.origin?.
host?[Y]:P.origin?.subjectId===P.subjectId&&K?[K]:P.origin?.subjectId?j.get(P.origin.subjectId)??[P.origin]:[P.origin];for(let U of oe)f.push({...P,applicationId:q,
subjectId:K?.subjectId??P.subjectId,subjectSelectors:K?.selectors??P.subjectSelectors,subjectClassesUnknown:K?.subjectClassesUnknown??P.subjectClassesUnknown,subjectIdUnknown:K?.
subjectIdUnknown??P.subjectIdUnknown,subjectOptionalSelectors:K?.subjectOptionalSelectors??P.subjectOptionalSelectors,complete:P.complete&&!d.has(P.name)&&(!K||
!K.subjectClassesUnknown&&!K.subjectIdUnknown&&!K.subjectOptionalSelectors?.length),origin:U?{...U,applicationId:q}:void 0})}}if(H)for(let[P,z]of D.values)f.push(
{name:P,selector:":host",applicationId:q,origin:Y,incomingHost:!0,values:Vt(z),fragments:z.fragments,wholeValues:ct(z),complete:!1});for(let P of j.values())for(let z of P)
if(T(z,D)){w.push(z),D.owner!==n&&!z.hostDetached&&ut.has(D.owner)&&E.set(z,K=>{let oe=Hi.get(D);return oe||(oe=(0,le.customPropertyResolver)(Dn(D),D.facts),Hi.
set(D,oe)),oe(K)});for(let K of p)if((K.shared?z.sharedStyles:z.documentStyles)===!0&&K.selector&&K.value!==void 0&&Ui(K.selector,z))for(let oe of z.selectors)f.
push({name:K.name,selector:oe,values:[K.value],applicationId:q,complete:!1,subjectSelectors:z.selectors,subjectClassesUnknown:z.subjectClassesUnknown,subjectIdUnknown:z.
subjectIdUnknown,subjectOptionalSelectors:z.subjectOptionalSelectors,subjectId:z.subjectId,origin:z})}if(H)for(let P of p)(P.shared?O.sharedStyles:O.documentStyles)===
!0&&P.selector&&P.value!==void 0&&Ui(P.selector,O)&&f.push({name:P.name,selector:":host",applicationId:q,origin:Y,values:[P.value],complete:!1})}if(!n)for(let D of p)
D.selector&&D.value!==void 0&&f.push({name:D.name,selector:D.selector,values:[D.value],complete:!1});let R=Zt&&n&&$(Zt,n.getSourceFile().fileName)&&ut.has(n)&&!lt.
has(n);return{...F,documentProperties:R?Ln?.lookup:void 0,customPropertyWrites:h,customPropertyValues:n?Qe:F.customPropertyValues,registeredCustomProperties:_t,
scopedCustomProperties:f,componentStyles:s,hostSubjects:S,hostConsumers:v,nativeSubjects:w,hostInheritance:E,siblingStyles:n?gn.get(n)?.filter(D=>D.css!==e):void 0}}
for(let[e,n]of[...u]){let o=function(f,S,w,v=Me){let E=V.evaluate(S),x=se(E),L=C(e,n,f.getStart());for(let T of x)T==="style"?de(V.evaluate(w),"css","style",L,"",
F,v):T==="class"?de(V.evaluate(w),"class","class",L,"",F,v):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes(T)&&de(V.evaluate(w),"style",T,L);E.dynamic&&fe(e,n,f.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},p=function(f){return t.default.isPropertyAccessExpression(f)&&f.name.text==="style"&&!!(W.getTypeAtLocation(f).flags&(t.default.TypeFlags.
Any|t.default.TypeFlags.Unknown))},d=function(f,S=Me){t.default.isClassDeclaration(f)&&(S=Wt.get(f)??Me);let w=ni(f);if(w){let v=w.target,E=w.value;if(me(v))de(
E(),"css","style",C(e,n,f.getStart()));else if(t.default.isPropertyAccessExpression(v)&&me(v.expression))de(E(),v.name.text==="cssText"?"css":"style",v.name.text.
replace(/[A-Z]/g,x=>"-"+x.toLowerCase()),C(e,n,f.getStart()));else if(t.default.isElementAccessExpression(v)&&me(v.expression)){let x=V.evaluate(v.argumentExpression),
L=se(x);for(let T of new Set(L))de(E(),T==="cssText"?"css":"style",T,C(e,n,f.getStart()));(x.dynamic||!L.length)&&fe(e,n,f.getStart(),"Dynamic DOM style propert\
y cannot be fully resolved; known names were inspected.")}else(t.default.isPropertyAccessExpression(v)||t.default.isElementAccessExpression(v))&&p(v.expression)&&
fe(e,n,f.getStart(),"DOM style target type is unavailable; this style assignment requires manual review.")}if(t.default.isCallExpression(f)&&pe(f.expression,W)){
let v=pe(f.expression,W),E=v.receiver,x=v.name,L=Et(f);if(L)for(let T of L)de(V.evaluate(T.value),T.name==="cssText"?"css":"style",T.name.replace(/[A-Z]/g,R=>"-"+
R.toLowerCase()),C(e,n,f.getStart()));if(x&&["insertRule","replaceSync","replace"].includes(x)&&Le(E)&&de(V.evaluate(f.arguments[0]),"css","style",C(e,n,f.getStart())),
x==="setAttributeNS"&&Te(E)&&o(f,f.arguments[1],f.arguments[2],S),x==="setAttribute"&&(Te(E)?o(f,f.arguments[0],f.arguments[1],S):Ue(E)&&o(f,f.arguments[1],f.arguments[2],
S)),x==="setProperty"&&me(E)){let T=V.evaluate(f.arguments[0]),R=se(T);for(let D of new Set(R))de(V.evaluate(f.arguments[1]),"style",D,C(e,n,f.getStart()));(T.dynamic||
!R.length)&&fe(e,n,f.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}if(x==="setProperty"&&!me(E)&&p(E)&&fe(e,n,f.
getStart(),"DOM style target type is unavailable; this setProperty call requires manual review."),x==="setStyle"&&Ue(E)){let T=V.evaluate(f.arguments[1]),R=se(T);
for(let D of new Set(R))de(V.evaluate(f.arguments[2]),"style",D,C(e,n,f.getStart()));(T.dynamic||!R.length)&&fe(e,n,f.getStart(),"Dynamic Renderer2 style proper\
ty cannot be fully resolved; known names were inspected.")}x&&["setOption","setPaintProperty"].includes(x)&&fe(e,n,f.getStart(),"Styling inside an external rend\
ering engine requires manual review.")}t.default.forEachChild(f,v=>d(v,S))};var as=o,rs=p,Ro=d;if(!e.endsWith(".ts"))continue;let s=Ce.getSourceFile(e);if(s){for(let f of gt(
s)){let S=ze(f,W);if(!S)continue;let w=Wt.get(f)??Me,v=rn(S.expression),E=Ie(v,V);if(!E){fe(e,n,S.expression.getStart(),"Angular decorator metadata cannot be re\
solved statically.");continue}t.default.isObjectLiteralExpression(v)&&v.properties.some(O=>!t.default.isShorthandPropertyAssignment(O)&&(!t.default.isPropertyAssignment(
O)||!ie(O.name)))&&fe(e,n,S.expression.getStart(),"Angular metadata includes unsupported spread or computed fields.");let x=new Map;for(let O of f.members){let j=ie(
O.name);j&&t.default.isPropertyDeclaration(O)&&O.initializer?x.set(j,O.initializer):j&&t.default.isMethodDeclaration(O)&&t.default.isIdentifier(O.name)&&x.set(j,
O.name)}let L=(O,j=new Set)=>{if(j.has(O)){fe(e,n,O.getStart(),"Cyclic Angular import metadata cannot be resolved.");return}if(j=new Set(j).add(O),t.default.isArrayLiteralExpression(
O)){for(let K of O.elements)L(t.default.isSpreadElement(K)?K.expression:K,j);return}let H=li(O);if(H){L(H,j);return}let Y=xt(V.symbol(O)),P=Y?.valueDeclaration??
Y?.declarations?.[0],z=ci(P);if(z){L(z,j);return}P&&t.default.isClassDeclaration(P)&&(ze(P,W)||fn(P)||ri(P)||P.members.some(K=>["\u0275cmp","\u0275dir","\u0275mod"].
includes(ie(K.name)??"")))||k(Oe(C(e,n,O.getStart()),"unresolved","warning","Imported Angular declaration/module metadata is unavailable; attribute directive co\
verage is incomplete.",mn))},T=E.get("imports");T&&L(T);let R=mi(f,E);S.kind==="component"&&R.incompleteModule&&k(Oe(C(e,n,(T??E.get("standalone")??S.expression).
getStart()),"source-error","error","Angular NgModule scope is incomplete, so directive coverage cannot be established.","Include the declaring module in checks.\
source_roots and use statically resolvable NgModule imports and exports."));let D=E.get("selector");D&&V.evaluate(D).dynamic&&fe(e,n,D.getStart(),"Angular selec\
tor cannot be fully resolved.");for(let O of["template","styles","templateUrl","styleUrl","styleUrls"]){let j=E.get(O);if(!j)continue;let H=V.evaluate(j);H.dynamic&&
fe(e,n,j.getStart(),`Angular ${O} cannot be fully resolved.`);for(let Y of se(H))if(O==="template"){let P=wt(j,Y),z=P?.getSourceFile();if(z&&($(a,z.fileName)||!await bn(
z.fileName)))continue;Ut(z?.fileName??e,z?.text??n,Y,j.getStart(),x,R,P?Si(P):void 0,w,f)}else if(O!=="styles"){let P=await Sn(e,Y);if(P)if(O==="templateUrl")Ut(
P.file,P.text,P.text,0,x,R,void 0,w,f);else{let z=`${P.file}:${e}:${f.getStart()}`;Fi.has(z)||(Fi.add(z),(0,le.checkCSS)(P.text,C(P.file,P.text),Xt(P.text,f,Qt.
has(f)),P.file.endsWith(".scss")))}}if(O==="styles")for(let Y of Ye(j)){let P=Y.expression.getSourceFile();if($(a,P.fileName)||!await bn(P.fileName))continue;let z=wt(
Y.expression,Y.value),K=z?.getStart()??Y.expression.getStart(),oe=`${P.fileName}:${K}:${Y.value}:${e}:${f.getStart()}`;if(vi.has(oe))continue;vi.add(oe);let U=z?
Si(z):void 0,A={...Xt(Y.value,f,Qt.has(f)),emit:_=>{let Se=_;if(U){let Mo=Y.value.split(`
`).slice(0,_.line-1).reduce((Oo,jo)=>Oo+jo.length+1,0)+_.column-1,Mn=P.text.slice(0,U(Mo));Se={..._,line:Mn.split(`
`).length,column:Mn.length-Mn.lastIndexOf(`
`)}}F.emit(Y.fragments&&Se.rule==="parse-error"?{...Se,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+Se.message}:Se)}};
(0,le.checkCSS)(Y.value,z?C(P.fileName,Y.value):C(P.fileName,P.text,K),A)}}let q=E.get("host");if(q){let O=V.evaluate(q);O.dynamic&&fe(e,n,q.getStart(),"Angular\
 host metadata cannot be fully resolved.");for(let j of O.values)if(j&&typeof j=="object"&&!Array.isArray(j))for(let[H,Y]of Object.entries(j)){let P=C(e,n,q.getStart());
H==="class"?de({values:[Y],dynamic:Y===ue},"class","",P,"",F,w):H==="style"?de({values:[Y],dynamic:Y===ue},"css","",P,"",F,w):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test(H)&&(typeof Y=="string"?Ut(e,n,`<div ${H}="${Y.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,q.getStart(),x,R,void 0,w,f,!0):fe(e,n,q.getStart(),
`Cannot resolve host binding ${H}.`))}}for(let O of f.members)for(let j of et(O)){if(!t.default.isCallExpression(j.expression))continue;let H=we(j.expression.expression,
s,W);if(H!=="HostBinding"){!H&&W.getTypeAtLocation(j.expression.expression).flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown)&&fe(e,n,O.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let Y=ii(j.expression,O),P=C(e,n,O.getStart());(Y.dynamic||!Y.values.
length)&&fe(e,n,O.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let z of new Set(se(Y))){let K=z;if(K==="class"||
K==="style"||K.startsWith("style.")||K.startsWith("class."))if(K.startsWith("class.")){let oe=t.default.isPropertyDeclaration(O)&&O.modifiers?.some(U=>U.kind===
t.default.SyntaxKind.ReadonlyKeyword)?V.evaluate(O.initializer):void 0;(!oe||oe.dynamic||oe.values.some(je))&&(0,le.checkClasses)(K.slice(6),P,F,w)}else if(t.default.
isPropertyDeclaration(O)){let[oe,U]=K.startsWith("style.")?K.slice(6).split("."):["",""];de(V.declarationValue(O),K==="class"?"class":K==="style"?"css":"style",
oe,P,U,F,w)}else fe(e,n,O.getStart(),`Computed HostBinding ${K} cannot be resolved.`)}}}d(s)}}for(let[e,n]of u)if(!Bt.has(e)&&(e.endsWith(".html")&&Ut(e,n,n,0),
/\.(css|scss)$/.test(e))){let s=Xt(n);Ln?.partials.has(Ze(r,e))&&!hn.has(e)&&(s.documentProperties=Ln.lookup),(0,le.checkCSS)(n,C(e,n),s,e.endsWith(".scss"))}if(N)
for(let[e,n]of u){if(!e.endsWith(".ts"))continue;let s=Ce.getSourceFile(e);s&&N.typescript(s,W,G(e,n,n,o=>o),Qn)}let Nn=new Set;for(let e of i.exceptions){let n=l.
filter(s=>s.file===e.file&&s.rule===e.rule&&(s.rule.startsWith("i18n-")?s.source===e.source:s.source.includes(e.source))&&(e.line===void 0||s.line===e.line)&&(e.
column===void 0||s.column===e.column));if(!(0,ae.isExceptableRule)(e.rule)||n.length!==1||Nn.has(n[0]))B(I.default.resolve(r,e.file),"exception-error",`Exceptio\
n must match exactly one unsuppressed diagnostic: ${e.rule} (${n.length} matches).`,e.source);else{let s=n[0];Nn.add(s);let{baseline_context:o,baseline_subject:p,
...d}=s;g.push({...d,exception:e.reason})}}let Rt;if(m.baselinePath!==void 0){let e=I.default.resolve(r,m.baselinePath);if(I.default.isAbsolute(m.baselinePath)||
m.baselinePath.split("/").some(n=>!n||n==="."||n===".."||mt.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(m.baselinePath))B(e,"baseline-error","Use a normalized proj\
ect-relative path for the diagnostic baseline.");else{let n=await ee(e);if(n!==void 0)try{Rt=(0,ae.readBaseline)(n)}catch(s){B(e,"baseline-error",`Cannot use so\
urce baseline: ${s.message}`)}}}let Vn=[],He=[];for(let e of l){if(Nn.has(e))continue;if(e.severity!=="error"||!(0,ae.isExceptableRule)(e.rule)){He.push(e);continue}
let n=Ce.getSourceFile(I.default.resolve(r,e.file)),s=n?(0,ae.typescriptBaselineContext)(n,e.line,e.column):[],o=e.baseline_subject?(0,ae.withBaselineContext)(e,
...s):{...e,baseline_context:null};if(!Rt||!o.baseline_context){He.push(o);continue}let p=(0,ae.fingerprint)(o),d=Rt.get(p)??0;d>0?(Rt.set(p,d-1),Vn.push(o)):He.
push(o)}let Rn=(e,n)=>e.file.localeCompare(n.file)||e.line-n.line||e.column-n.column||e.rule.localeCompare(n.rule)||e.message.localeCompare(n.message);He.sort(Rn),
g.sort(Rn),Vn.sort(Rn);let Gi=!He.some(e=>e.severity==="error");return{status:Gi?He.length?"warnings":"passed":"failed",valid:Gi,files:u.size+[...Bt].filter(e=>!nt(
e)).length,checked:c,diagnostics:He,exceptions:g,source_roots:i.source_roots,...(0,yo.propertyWarnings)(He,b),...Rt?{existing_diagnostics:Vn}:{},...te.length?{excluded_projects:te}:
{}}}0&&(module.exports={angularDeclarations,checkSources});
