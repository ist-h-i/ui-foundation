"use strict";var zo=Object.create;var sn=Object.defineProperty;var qo=Object.getOwnPropertyDescriptor;var $o=Object.getOwnPropertyNames;var Ho=Object.getPrototypeOf,Go=Object.prototype.hasOwnProperty;var an=(f,i)=>()=>{try{return i||f((i={exports:{}}).exports,i),i.exports}catch(r){throw i=0,r}},_o=(f,i)=>{for(var r in i)sn(f,r,{get:i[r],enumerable:!0})},Zi=(f,i,r,a)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let u of $o(i))!Go.call(f,u)&&u!==r&&sn(f,u,{get:()=>i[u],enumerable:!(a=qo(i,u))||a.enumerable});return f};var we=(f,i,r)=>(r=f!=null?zo(Ho(f)):{},Zi(i||!f||!f.__esModule?sn(r,"default",{value:f,enumerable:!0}):r,f)),Yo=f=>Zi(sn({},"__esModule",{value:!0}),f);var rn=an((ys,Ji)=>{Ji.exports=require("./runtime.cjs").compiler("typescript")});var un=an((Fs,Xi)=>{Xi.exports=require("./vendor/postcss.cjs").postcss});var Kn=an((bs,eo)=>{eo.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var no=an((Ss,to)=>{to.exports=require("./runtime.cjs").compiler("@angular/compiler")});var ls={};_o(ls,{angularDeclarations:()=>rs,checkSources:()=>us});module.exports=Yo(ls);var tt=we(require("node:fs/promises"),1),ye=we(require("node:fs"),1),R=we(require("node:path"),1),
e=we(rn(),1),nt=we(un(),1),$n=we(Kn(),1),Z=we(no(),1),ae=require("./styles.cjs");var io=require("./vendor/tailwindcss.cjs"),oo=we(un(),1),so=we(require("./vendor/postcss-selector-parser.cjs"),1),ln=we(require("./vendor/postcss-value-parser.cjs"),1),
ao=require("./styles.cjs"),Qo;function ro(){return Qo??=(async()=>{let f=await(0,io.__unstable__loadDesignSystem)(""),i=[...f.utilities.keys("static"),...f.utilities.
keys("functional"),...(0,ao.fallbackUtilityRoots)()],r=new Map;return Object.assign(a=>{if(r.has(a))return r.get(a);let u=f.candidatesToCss([a])[0];if(!u){r.set(
a,void 0);return}let l=oo.default.parse(u),h=[];l.walkDecls(W=>{let B=W.parent;for(;B;){if(B.type==="rule"){let Y=!1;if((0,so.default)(ne=>ne.walkClasses(X=>{X.
value===a&&(Y=!0)})).processSync(B.selector),Y){h.push(W);break}}B=B.parent}});let c=f.parseCandidate(a)[0],F=c?.kind==="arbitrary"?c.value:c?.kind==="functiona\
l"&&c.value?.kind==="arbitrary"?c.value.value:void 0,P=new Set,v=c?.kind==="functional"||c?.kind==="arbitrary"?c.modifier:void 0,S=[F,v?.kind==="arbitrary"?v.value:
void 0].filter(W=>W!==void 0).join(" ");(0,ln.default)(S).walk(W=>{if(W.type==="function"&&W.value==="var"){let B=W.nodes.find(Y=>Y.type==="word")?.value;B&&P.add(
B)}});let D=new Map(h.filter(W=>W.prop.startsWith("--tw-")).map(W=>[W.prop,W.value])),K=(W,B=new Set)=>{let Y=(0,ln.default)(W);return Y.walk(ne=>{if(ne.type!==
"function"||ne.value!=="var")return;let X=ne.nodes.find(Fe=>Fe.type==="word")?.value;if(!X?.startsWith("--tw-")||P.has(X))return;let oe=ne.nodes.findIndex(Fe=>Fe.
type==="div"&&Fe.value===","),le=oe<0?"":ln.default.stringify(ne.nodes.slice(oe+1)),ke=B.has(X)?"":K(D.get(X)??le,new Set([...B,X]));return Object.assign(ne,{type:"\
word",value:ke}),!1}),Y.toString()},te=[];for(let W of h){if(W.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(W.value)&&h.some(Y=>/^--tw-mask-.*-(size|position|color)$/.
test(Y.prop)))continue;if(!W.prop.startsWith("--tw-")){te.push([W.prop,K(W.value)]);continue}let B;if(/^--tw-gradient-(from|via|to)$/.test(W.prop))B="color";else if(W.
prop.endsWith("-color"))B="color";else if(/^--tw-mask-.*-position$/.test(W.prop))B="mask-position";else if(/^--tw-mask-.*-size$/.test(W.prop))B="mask-size";else if(/^--tw-gradient-.*-position$/.
test(W.prop))B="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(W.prop)&&F!==void 0){te.push(["outline-width",F]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(W.prop)?B=W.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(W.prop)?B="transform":W.prop==="--tw-font-weight"?B="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(W.prop)?B="box-shadow":W.prop==="--tw-text-shadow"?B="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(W.prop)&&(B="filter");B&&te.push([B,K(W.value)])}return r.set(a,te),te},{disjointClassPrefix:a=>{if(!/^[a-z]+-$/.test(a))return!1;let u=a.slice(0,-1);return!i.
some(l=>l===u||l.startsWith(`${u}-`))},variantThresholds:a=>{let u=f.parseVariant(a);for(;u?.kind==="compound";)u=u.variant;return u?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(u.root)&&u.value?.kind==="arbitrary"?[u.value.value]:[]}})})()}var J=we(rn(),1),Ee=f=>{for(;J.default.isParenthesizedExpression(f)||J.default.isAsExpression(f)||J.default.isTypeAssertionExpression(f)||J.default.isNonNullExpression(
f)||J.default.isSatisfiesExpression(f);)f=f.expression;return f};function zn(f){let i=Ee(f);return J.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&J.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===J.default.SyntaxKind.ThisKeyword&&!i.expression.
questionDotToken?i:void 0}function Zo(f,i){let r=zn(f),a=zn(i);return!!r&&!!a&&r.expression.name.text===a.expression.name.text}function Jo(f){return J.default.isBlock(
f)?f.statements.length===1&&J.default.isReturnStatement(f.statements[0])&&f.statements[0].expression?Ee(f.statements[0].expression):void 0:Ee(f)}function Bt(f,i){
let r=Ee(f);return J.default.isIdentifier(r)&&r.text===i}function gt(f,i){let r=Ee(f);return J.default.isBinaryExpression(r)&&r.operatorToken.kind===i?r:void 0}
function qn(f,i){let r=Ee(f);return J.default.isStringLiteralLike(r)&&r.text===i}function uo(f){return Ee(f).kind===J.default.SyntaxKind.NullKeyword}function Xo(f,i){
if(!J.default.isIfStatement(f)||f.elseStatement)return!1;let r=gt(f.expression,J.default.SyntaxKind.BarBarToken);if(!r)return!1;let a=gt(r.left,J.default.SyntaxKind.
EqualsEqualsToken),u=gt(r.right,J.default.SyntaxKind.EqualsEqualsEqualsToken),l=J.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.
statements[0]:f.thenStatement;return!!a&&Bt(a.left,i)&&uo(a.right)&&!!u&&Bt(u.left,i)&&qn(u.right,"")&&J.default.isReturnStatement(l)&&!!l.expression&&qn(l.expression,
"")}function es(f){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(f.text);if(!i)return!1;let r=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
a=i[1];for(let u=0;u<a.length;u++){let l=a[u];if(!r.has(l))return!1;if(a[u+1]==="-"&&u+2<a.length){let h=a[u+2],c=l.charCodeAt(0),F=h.charCodeAt(0);if(c>F)return!1;
for(let P=c;P<=F;P++)if(!r.has(String.fromCharCode(P)))return!1;u+=2}}return!0}function ts(f,i){if(!J.default.isIfStatement(f)||f.elseStatement)return!1;let r=gt(
f.expression,J.default.SyntaxKind.BarBarToken);if(!r)return!1;let a=gt(r.left,J.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!a||!J.default.isTypeOfExpression(
Ee(a.left))||!Bt(Ee(a.left).expression,i)||!qn(a.right,"string"))return!1;let u=Ee(r.right);if(!J.default.isPrefixUnaryExpression(u)||u.operator!==J.default.SyntaxKind.
ExclamationToken)return!1;let l=Ee(u.operand);if(!J.default.isCallExpression(l)||l.arguments.length!==1||!Bt(l.arguments[0],i)||l.questionDotToken||!J.default.isPropertyAccessExpression(
l.expression)||l.expression.name.text!=="test")return!1;let h=Ee(l.expression.expression);if(!J.default.isRegularExpressionLiteral(h)||!es(h))return!1;let c=J.default.
isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.statements[0]:f.thenStatement;return J.default.isThrowStatement(c)}function ns(f,i){
if(!J.default.isBlock(f))return!1;let r=f.statements;if(r.length!==3&&r.length!==4)return!1;let a=r[0];if(!J.default.isVariableStatement(a)||!(a.declarationList.
flags&J.default.NodeFlags.Const)||a.declarationList.declarations.length!==1)return!1;let u=a.declarationList.declarations[0];if(!J.default.isIdentifier(u.name)||
!u.initializer||!i.isTrustedInputRead(Ee(u.initializer)))return!1;let l=u.name.text,h=1;if(r.length===4&&!Xo(r[h++],l)||!ts(r[h++],l))return!1;let c=r[h];return J.default.
isReturnStatement(c)&&!!c.expression&&Bt(c.expression,l)}function lo(f,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)return!1;let r=Jo(
f);if(!r||!J.default.isConditionalExpression(r)||!uo(r.whenFalse))return!1;let a=zn(r.condition),u=gt(r.whenTrue,J.default.SyntaxKind.PlusToken);if(!a||!u||!Zo(
a,u.right)||!J.default.isStringLiteralLike(Ee(u.left)))return!1;let l=Ee(u.left).text;if(!i.utilities.disjointClassPrefix(l))return!1;let h=i.resolveComputed(a);
return!!h&&ns(h,i)}var ht=we(require("node:path"),1),co=we(un(),1),po=we(Kn(),1);function fo(f,i,r,a,u,l){let h=new Set(f.entries);if(![...h].some(B=>i.has(B)))return;let c=new Set,F=new Map,P=new Set,v=new Set,S=new Set(u),D=l&&a!=="unknown"&&
f.entries.every(B=>i.has(B));function K(B,Y,ne){try{let X=ne?po.default.parse(B):co.default.parse(B);/\$|#\{|\\/.test(B)&&(D=!1),X.walkAtRules(oe=>{if(oe.name.toLowerCase()===
"property"&&S.add(oe.params.trim()),h.has(Y)&&ne&&oe.parent===X&&oe.name==="use"){let le=/^(['"])(\.\/[\w/-]+)\1$/.exec(oe.params);if(le){let ke=ht.default.posix.
join(ht.default.posix.dirname(Y),le[2]),Fe=ht.default.posix.join(ht.default.posix.dirname(ke),"_"+ht.default.posix.basename(ke)+".scss");i.has(Fe)&&!i.has(ke+".\
scss")&&c.add(Fe)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(oe.name)&&(D=!1)}),X.walkDecls(oe=>{let le=oe.prop;if(!le.startsWith(
"--"))return;let ke=oe.parent;if(!h.has(Y)||ke?.type!=="rule"||ke.parent!==X||ke.selector!==":root"){v.add(le);return}F.has(le)&&P.add(le);let Fe=oe.source.start;
F.set(le,{value:oe.value.trim(),root:{name:le,file:Y,line:Fe.line,column:Fe.column}})})}catch{D=!1}}for(let[B,Y]of i)K(Y,B,B.endsWith(".scss"));for(let B of r)K(
B,"",!0);let te=B=>{let Y=F.get(B),ne=Y?.value;return!Y||!ne||P.has(B)||S.has(B)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(ne)||/\$|#\{|\\/.test(
ne)?{complete:!1,candidates:[]}:{complete:D&&!v.has(B)&&a!=="unknown"&&!a.has(B),candidates:[{value:ne,resolve:te,root:Y.root}]}};return{lookup:B=>v.has(B)||a!==
"unknown"&&a.has(B)?{complete:!1,candidates:[]}:te(B),partials:c}}var So=require("./report.cjs");var ee=we(rn(),1);function mo(f,i,r){if(!r||!ee.default.isForStatement(f)||i.statements.at(-2)!==f||!ee.default.isThrowStatement(i.statements.at(-1)))return;let a=X=>{
for(;ee.default.isParenthesizedExpression(X)||ee.default.isAsExpression(X)||ee.default.isTypeAssertionExpression(X)||ee.default.isNonNullExpression(X)||ee.default.
isSatisfiesExpression(X);)X=X.expression;return X},u=(X,oe)=>r.getSymbolAtLocation(X)===r.getSymbolAtLocation(oe)&&!!r.getSymbolAtLocation(X),l=f.initializer,h=f.
condition,c=f.incrementor;if(!l||!ee.default.isVariableDeclarationList(l)||!(l.flags&ee.default.NodeFlags.Let)||l.declarations.length!==1)return;let F=l.declarations[0];
if(!ee.default.isIdentifier(F.name)||!F.initializer||!ee.default.isNumericLiteral(F.initializer)||Number(F.initializer.text)!==0||!h||!ee.default.isBinaryExpression(
h)||h.operatorToken.kind!==ee.default.SyntaxKind.LessThanToken||!ee.default.isIdentifier(h.left)||!u(h.left,F.name))return;let P=a(h.right);if(!ee.default.isPropertyAccessExpression(
P)||P.name.text!=="length"||!ee.default.isIdentifier(P.expression)||!c||!(ee.default.isPostfixUnaryExpression(c)||ee.default.isPrefixUnaryExpression(c))||c.operator!==
ee.default.SyntaxKind.PlusPlusToken||!ee.default.isIdentifier(c.operand)||!u(c.operand,F.name)||!ee.default.isBlock(f.statement)||f.statement.statements.length!==
2)return;let[v,S]=f.statement.statements;if(!v||!ee.default.isVariableStatement(v)||!(v.declarationList.flags&ee.default.NodeFlags.Const)||v.declarationList.declarations.
length!==1)return;let D=v.declarationList.declarations[0];if(!ee.default.isIdentifier(D.name)||!D.initializer)return;let K=a(D.initializer);if(!ee.default.isElementAccessExpression(
K)||!ee.default.isIdentifier(K.expression)||!u(K.expression,P.expression)||!ee.default.isIdentifier(K.argumentExpression)||!u(K.argumentExpression,F.name)||!S||
!ee.default.isIfStatement(S)||S.elseStatement)return;let te=a(S.expression);if(!ee.default.isBinaryExpression(te)||te.operatorToken.kind!==ee.default.SyntaxKind.
EqualsEqualsEqualsToken||!ee.default.isIdentifier(te.left)||!ee.default.isIdentifier(te.right))return;let W=u(te.left,D.name)?te.right:u(te.right,D.name)?te.left:
void 0;if(!W||u(W,D.name)||u(W,F.name))return;let B=r.getSymbolAtLocation(W)?.valueDeclaration;if(!B||!(ee.default.isParameter(B)||ee.default.isVariableDeclaration(
B)))return;let Y=S.thenStatement;if(ee.default.isBlock(Y)){if(Y.statements.length!==1)return;Y=Y.statements[0]}if(!ee.default.isReturnStatement(Y)||!Y.expression)
return;let ne=a(Y.expression);if(!(!ee.default.isIdentifier(ne)||!u(ne,D.name)))return{collection:P.expression,input:W}}var ue=require("./application.cjs");var go={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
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
eAreNoAvailableSteps":{},"uiFoundation.yearPicker.formattedYear":{year:["number"]}};var fn=require("./i18n.cjs");function os(f){function i(a,u,l){return a instanceof Z.TmplAstElement&&a.name===u&&!a.inputs.length&&!a.outputs.length&&!a.references.
length&&a.attributes.length===Object.keys(l).length&&Object.entries(l).every(([h,c])=>a.attributes.some(F=>F.name===h&&F.value===c))}if(!i(f,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||f.children.length!==
1)return!1;let r=f.children[0];return i(r,":svg:path",{d:"m6 9 6 6 6-6"})&&!r.children.length}var yt=new Set(["node_modules",".git",".agents","dist","build","co\
verage","artifacts"]),ss=new Set([".ts",".html",".css",".scss"]),ce=Symbol("unknown"),_=(f,i)=>i===f||!R.default.relative(f,i).startsWith(".."+R.default.sep)&&R.default.
relative(f,i)!==".."&&!R.default.isAbsolute(R.default.relative(f,i)),et=(f,i)=>R.default.relative(f,i).split(R.default.sep).join("/");function Pe(f,i,r,a,u,l){let h=f.
text.slice(0,Math.max(0,f.offset)),c=h.split(`
`).length,F=h.length-h.lastIndexOf(`
`);return{file:f.file,line:c,column:F,rule:i,severity:r,message:a,suggestion:u,source:l??f.text.slice(f.offset).split(`
`)[0]??""}}var ot=new WeakSet,vo=new WeakMap,Hn=new WeakMap;function xo(f){if(!f.dynamic&&f.values.length===1)return f.values[0];let i=f.dynamic?[...f.values,ce]:
f.values;return i.length?(ot.add(i),vo.set(i,f),i):ce}function Wt(f){return f===ce?{values:[],dynamic:!0}:Array.isArray(f)&&ot.has(f)?vo.get(f)??{values:fe(f).filter(
i=>i!==ce),dynamic:f.includes(ce)}:{values:[f],dynamic:!1}}function We(f){return f===ce?!0:Array.isArray(f)&&ot.has(f)?f.some(We):!!f}var De=f=>({values:f.flatMap(
i=>i.values),dynamic:f.some(i=>i.dynamic),fragments:f.some(i=>i.fragments),completeValues:f.flatMap(Ne)});function fe(f){return f.flatMap(i=>Array.isArray(i)&&ot.
has(i)?fe(i):[i])}function Ne(f){return fe(f.fragments?f.completeValues??[]:f.values)}function cn(f,i,r){let a=fe(f.values).filter(F=>F!==ce),u=F=>r==="&&"?!!F:
r==="||"?!F:F==null,l=a.filter(F=>!u(F)),h=f.dynamic||a.some(u),c=De([{...f,values:l,completeValues:Ne(f).filter(F=>!u(F))},...h?[i()]:[]]);return{...c,dynamic:f.
dynamic||c.dynamic}}function wo(f,i,r){let a=fe(f.values).filter(l=>l!==ce);return De([...f.dynamic||a.some(l=>!!l)?[i()]:[],...f.dynamic||a.some(l=>!l)?[r()]:[]])}
function Ue(f){return f==null||["string","number","boolean"].includes(typeof f)}function Gn(f,i){let r=[],a=!1;for(let h of fe(f.values))for(let c of fe(i.values)){
if(!Ue(h)||!Ue(c)){a=!0;continue}let F=typeof h=="string"||typeof c=="string"?String(h)+String(c):Number(h)+Number(c);typeof F=="number"&&!Number.isFinite(F)?a=
!0:r.push(F)}let u=f.dynamic||i.dynamic||a||!r.length||r.length>128,l=[];for(let h of Ne(f))for(let c of Ne(i))if(Ue(h)&&Ue(c)){let F=typeof h=="string"||typeof c==
"string"?String(h)+String(c):Number(h)+Number(c);(typeof F!="number"||Number.isFinite(F))&&l.push(F)}return u&&r.push(...f.values,...i.values),{values:r.slice(0,
128),dynamic:u,fragments:u,completeValues:l.slice(0,128)}}function ho(f){return e.default.isBinaryExpression(f)&&f.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&
f.operatorToken.kind<=e.default.SyntaxKind.LastAssignment}function as(f){return(e.default.isPrefixUnaryExpression(f)||e.default.isPostfixUnaryExpression(f))&&(f.
operator===e.default.SyntaxKind.PlusPlusToken||f.operator===e.default.SyntaxKind.MinusMinusToken)}function ie(f){if(f&&(e.default.isIdentifier(f)||e.default.isStringLiteralLike(
f)||e.default.isNumericLiteral(f)))return f.text}function Ae(f,i,r=new Set){if(r.has(f))return;if(r=new Set(r).add(f),e.default.isStringLiteralLike(f)||e.default.
isNumericLiteral(f))return f.text;if(e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f)||e.default.isNonNullExpression(f)||e.default.isSatisfiesExpression(
f))return Ae(f.expression,i,r);if(e.default.isBinaryExpression(f)&&f.operatorToken.kind===e.default.SyntaxKind.PlusToken){let l=Ae(f.left,i,r),h=Ae(f.right,i,r);
return l!==void 0&&h!==void 0?l+h:void 0}let a=i?.getSymbolAtLocation(f);a&&a.flags&e.default.SymbolFlags.Alias&&(a=i?.getAliasedSymbol(a));let u=a?.valueDeclaration;
return u&&e.default.isVariableDeclaration(u)&&e.default.isVariableDeclarationList(u.parent)&&u.parent.flags&e.default.NodeFlags.Const&&u.initializer?Ae(u.initializer,
i,r):void 0}function se(f,i){if(e.default.isPropertyAccessExpression(f))return{receiver:f.expression,name:f.name.text};if(e.default.isElementAccessExpression(f))
return{receiver:f.expression,name:f.argumentExpression?Ae(f.argumentExpression,i):void 0}}function it(f){return e.default.canHaveDecorators(f)?e.default.getDecorators(
f)??[]:[]}function Eo(f,i){for(let r of i.statements){if(!e.default.isImportDeclaration(r)||!e.default.isStringLiteral(r.moduleSpecifier))continue;let a=r.importClause?.
namedBindings;if(a&&e.default.isNamedImports(a)&&e.default.isIdentifier(f)){let u=a.elements.find(l=>l.name.text===f.text);if(u)return{module:r.moduleSpecifier.
text,export:u.propertyName?.text??u.name.text}}if(a&&e.default.isNamespaceImport(a)&&e.default.isPropertyAccessExpression(f)&&e.default.isIdentifier(f.expression)&&
a.name.text===f.expression.text)return{module:r.moduleSpecifier.text,export:f.name.text}}}function Te(f,i,r){let a=Eo(f,i),u=a?.module==="@angular/core"?a.export:
void 0;if(u&&r){let l=e.default.isPropertyAccessExpression(f)?f.expression:f;r.getSymbolAtLocation(l)?.declarations?.some(c=>e.default.isImportSpecifier(c)||e.default.
isNamespaceImport(c)||e.default.isImportClause(c))||(u=void 0)}if(!u&&r){let l=r.getSymbolAtLocation(e.default.isPropertyAccessExpression(f)?f.name:f),h=new Set;
for(;l&&!h.has(l)&&h.size<32;){if(h.add(l),l.declarations?.some(c=>c.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){u=
l.name;break}for(let c of l.declarations??[]){let F=e.default.isImportSpecifier(c)?c.parent.parent.parent:e.default.isExportSpecifier(c)?c.parent.parent:void 0;
F&&(e.default.isImportDeclaration(F)||e.default.isExportDeclaration(F))&&F.moduleSpecifier&&e.default.isStringLiteral(F.moduleSpecifier)&&F.moduleSpecifier.text===
"@angular/core"&&(e.default.isImportSpecifier(c)||e.default.isExportSpecifier(c))&&(u=c.propertyName?.text??c.name.text)}if(u||!(l.flags&e.default.SymbolFlags.Alias))
break;l=r.getImmediateAliasedSymbol(l)}}return u}function To(f,i,r){let a=Te(f,i,r);if(a==="Component")return"component";if(a==="Directive")return"directive"}var yo=new WeakMap,
Fo=new Map([[Z.ASTWithSource,"ASTWithSource"],[Z.LiteralPrimitive,"LiteralPrimitive"],[Z.LiteralArray,"LiteralArray"],[Z.LiteralMap,"LiteralMap"],[Z.Conditional,
"Conditional"],[Z.Binary,"Binary"],[Z.PropertyRead,"PropertyRead"],[Z.Call,"Call"],[Z.Interpolation,"Interpolation"],[Z.PrefixNot,"PrefixNot"]]);function Ft(f){
let i=yo.get(f);if(i)return i;i=[];function r(a){e.default.isClassDeclaration(a)&&i.push(a),e.default.forEachChild(a,r)}return r(f),yo.set(f,i),i}function $e(f,i){
for(let r of it(f)){if(!e.default.isCallExpression(r.expression))continue;let a=To(r.expression.expression,f.getSourceFile(),i);if(a&&r.expression.arguments[0])
return{kind:a,expression:r.expression.arguments[0]}}}var pn=class f{constructor(i,r=[],a=new Map,u=new Map,l=[],h=new Map){this.checker=i;this.libraries=r;this.
bindings=a;this.ranges=u;this.sources=l;this.builtinIntegrity=h}checker;libraries;bindings;ranges;sources;builtinIntegrity;referenceCache=new WeakMap;referenceState={
indexed:new Set,bySymbol:new Map};computedOwnerEscapeCache=new WeakMap;ownerExposure={indexed:!1,owners:new Set};methodReplacementState={indexed:!1,writes:[],byMethod:new WeakMap};symbol(i){
return e.default.isIdentifier(i)&&e.default.isShorthandPropertyAssignment(i.parent)&&i.parent.name===i?this.checker?.getShorthandAssignmentValueSymbol(i.parent):
this.checker?.getSymbolAtLocation(e.default.isPropertyAccessExpression(i)?i.name:i)}computedValue(i,r=new Set){if(!i||!e.default.isCallExpression(i)||Te(i.expression,
i.getSourceFile(),this.checker)!=="computed")return{values:[],dynamic:!0};let a=i.arguments[0];return!a||!e.default.isArrowFunction(a)||a.parameters.length?{values:[],
dynamic:!0}:e.default.isBlock(a.body)?this.blockValue(a.body,r):this.evaluate(a.body,r)}fork(){let i=new f(this.checker,this.libraries,new Map(this.bindings),new Map(
[...this.ranges].map(([r,a])=>[r,{...a}])),this.sources,this.builtinIntegrity);return i.referenceCache=this.referenceCache,i.referenceState=this.referenceState,
i.computedOwnerEscapeCache=this.computedOwnerEscapeCache,i.ownerExposure=this.ownerExposure,i.methodReplacementState=this.methodReplacementState,i}unwrapped(i){
for(;e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(i)||e.default.isSatisfiesExpression(
i);)i=i.expression;return i}standard(i,r){let a=this.symbol(i);return a?.name===r&&!!a.declarations?.some(u=>this.libraries.some(l=>_(l,u.getSourceFile().fileName)))}ownInstanceFieldWrite(i){
if(!e.default.isPropertyAccessExpression(i)||i.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;let r=i;for(;r.parent&&!e.default.isClassDeclaration(
r.parent);)if(r=r.parent,e.default.isFunctionExpression(r)||e.default.isFunctionDeclaration(r))return!1;let a=r.parent;return!!a&&e.default.isClassDeclaration(a)&&
!a.heritageClauses?.length&&a.members.some(u=>e.default.isPropertyDeclaration(u)&&ie(u.name)===i.name.text)}unknownIntrinsicMember(i,r){if(!e.default.isElementAccessExpression(
i)||Ae(i.argumentExpression,this.checker)!==void 0)return!1;let a=this.unwrapped(i.expression),u=8;for(;e.default.isIdentifier(a)&&u-- >0;){let F=this.symbol(a)?.
valueDeclaration;if(!F||!e.default.isVariableDeclaration(F)||!F.initializer)break;a=this.unwrapped(F.initializer)}let l=this.checker?.getTypeAtLocation(a);if(r===
"Array"?e.default.isArrayLiteralExpression(a)||!!l&&!!this.checker?.isArrayType(l):e.default.isRegularExpressionLiteral(a)||l?.getSymbol()?.name==="RegExp")return!0;
let c=i;for(;(e.default.isParenthesizedExpression(c.parent)||e.default.isAsExpression(c.parent)||e.default.isNonNullExpression(c.parent))&&c.parent.expression===
c;)c=c.parent;return!!l&&!!(l.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&e.default.isCallExpression(c.parent)&&c.parent.arguments.includes(c)&&
!!se(c.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(se(c.parent.expression,this.checker).name??"")}builtinIntact(i){
let r=this.builtinIntegrity.get(i);if(r!==void 0)return r;let a=!0,u=l=>{if(!a||e.default.isTypeNode(l))return;e.default.isIdentifier(l)&&["Function","eval"].includes(
l.text)&&this.standard(l,l.text)&&(a=!1);let h=se(l,this.checker);if(h?.name&&["constructor","eval","Function"].includes(h.name)&&(a=!1),e.default.isCallExpression(
l)){let c=se(l.expression,this.checker);if(c?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(c.name)&&l.arguments[0]){let F=l.arguments[0],
P=8;for(;e.default.isIdentifier(F)&&P-- >0;){let v=this.symbol(F)?.valueDeclaration;if(!v||!e.default.isVariableDeclaration(v)||!v.initializer)break;F=this.unwrapped(
v.initializer)}this.unknownIntrinsicMember(F,i==="Array"?"Array":"RegExp")&&(a=!1)}}if(i==="Array"){let c=se(l,this.checker),F=c?.name;if(F&&["includes","map","\
filter","some","every","find"].includes(F)&&this.written(this.accessUse(l))&&!this.ownInstanceFieldWrite(l)&&(a=!1),this.unknownIntrinsicMember(l,"Array")&&(a=!1),
F&&["constructor","__proto__","prototype"].includes(F)&&!(F==="prototype"&&c&&this.standard(c.receiver,"Object"))&&(a=!1),c&&this.standard(c.receiver,"Object")&&
(F===void 0||["getPrototypeOf","setPrototypeOf"].includes(F))&&(a=!1),F&&["getPrototypeOf","setPrototypeOf"].includes(F)&&(a=!1),e.default.isIdentifier(l)&&l.text===
"Object"&&this.standard(l,"Object")&&this.accessUse(l)===l&&(a=!1),e.default.isBindingElement(l)){let P=l.propertyName?e.default.isComputedPropertyName(l.propertyName)?
Ae(l.propertyName.expression,this.checker):ie(l.propertyName):ie(l.name);(P===void 0?l.propertyName&&e.default.isComputedPropertyName(l.propertyName):["construc\
tor","prototype","__proto__"].includes(P))&&(a=!1)}if(e.default.isIdentifier(l)&&l.text==="Reflect"&&this.standard(l,"Reflect")&&(a=!1),e.default.isCallExpression(
l)){let P=se(l.expression,this.checker);if(P?.name==="defineProperty"&&this.standard(P.receiver,"Object")&&l.arguments[1]){let v=Ae(l.arguments[1],this.checker);
(v===void 0||["includes","map","filter","some","every","find"].includes(v))&&(a=!1)}}}if(e.default.isIdentifier(l)&&l.text===i&&this.standard(l,i)){let c=this.accessUse(
l),F=!!this.checker&&!!(this.checker.getTypeAtLocation(c).flags&(e.default.TypeFlags.NumberLike|e.default.TypeFlags.StringLike|e.default.TypeFlags.BooleanLike)),
P=e.default.isCallExpression(c.parent)&&c.parent.expression===c||e.default.isNewExpression(c.parent)&&c.parent.expression===c,v=e.default.isPropertyAccessExpression(
c)&&c.expression===l&&!!this.checker?.getTypeAtLocation(c).getCallSignatures().length,S=c.parent,D=i==="Number"&&c===l&&e.default.isCallExpression(S)&&S.arguments.
includes(c)&&e.default.isPropertyAccessExpression(S.expression)&&["map","filter","some","every","find"].includes(S.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(S.expression.expression))&&!!this.symbol(S.expression)?.declarations?.some(K=>this.libraries.some(te=>_(te,K.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(c)||!F&&!P&&!v&&!D)&&(a=!1)}e.default.forEachChild(l,u)};for(let l of this.sources)u(l);return this.builtinIntegrity.
set(i,a),a}nativeIntact(i){return this.builtinIntact(i)}hasOwnCall(i){return e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(i.expression)&&
i.expression.name.text==="hasOwn"&&this.standard(i.expression.expression,"Object")&&this.builtinIntact("Object")&&i.arguments.length===2}refine(i,r,a){if(i=this.
unwrapped(i),e.default.isPrefixUnaryExpression(i)&&i.operator===e.default.SyntaxKind.ExclamationToken){this.refine(i.operand,!r,a);return}if(e.default.isBinaryExpression(
i)&&(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken&&!r||i.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken&&r)){this.refine(i.left,r,
a),this.refine(i.right,r,a);return}if(e.default.isBinaryExpression(i)&&e.default.isTypeOfExpression(this.unwrapped(i.left))&&e.default.isStringLiteralLike(i.right)&&
i.right.text==="string"&&([e.default.SyntaxKind.EqualsEqualsEqualsToken,e.default.SyntaxKind.EqualsEqualsToken].includes(i.operatorToken.kind)&&r||[e.default.SyntaxKind.
ExclamationEqualsEqualsToken,e.default.SyntaxKind.ExclamationEqualsToken].includes(i.operatorToken.kind)&&!r)){let v=this.unwrapped(this.unwrapped(i.left).expression),
S=e.default.isIdentifier(v)?this.symbol(v)?.valueDeclaration:void 0;S&&(e.default.isParameter(S)||e.default.isVariableDeclaration(S))&&!this.references(S).some(
D=>this.written(this.accessUse(D)))&&this.ranges.set(S,{...this.ranges.get(S),string:!0})}let u,l,h,c=!1;if(r&&e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.name.text==="isSafeInteger"&&this.standard(i.expression.expression,"Number")&&this.builtinIntact("Number")&&i.arguments.length===1&&
(u=i.arguments[0],c=!0),e.default.isBinaryExpression(i)){let v=i.operatorToken.kind,S=this.evaluate(i.right,a);if(!S.dynamic&&S.values.length===1&&typeof S.values[0]==
"number"){let D=S.values[0];u=i.left,r||(v={[e.default.SyntaxKind.LessThanToken]:e.default.SyntaxKind.GreaterThanEqualsToken,[e.default.SyntaxKind.LessThanEqualsToken]:e.default.
SyntaxKind.GreaterThanToken,[e.default.SyntaxKind.GreaterThanToken]:e.default.SyntaxKind.LessThanEqualsToken,[e.default.SyntaxKind.GreaterThanEqualsToken]:e.default.
SyntaxKind.LessThanToken}[v]??e.default.SyntaxKind.Unknown),v===e.default.SyntaxKind.LessThanToken?h=Math.ceil(D)-1:v===e.default.SyntaxKind.LessThanEqualsToken?
h=Math.floor(D):v===e.default.SyntaxKind.GreaterThanToken?l=Math.floor(D)+1:v===e.default.SyntaxKind.GreaterThanEqualsToken?l=Math.ceil(D):u=void 0}}if(u){let v=this.
unwrapped(u),S=e.default.isIdentifier(v)?this.symbol(v)?.valueDeclaration:void 0;if(S&&(e.default.isParameter(S)||e.default.isVariableDeclaration(S))&&!this.references(
S).some(D=>this.written(this.accessUse(D)))){let D={...this.ranges.get(S)};if(c&&(D.integer=!0),l!==void 0&&(D.min=Math.max(D.min??-1/0,l)),h!==void 0&&(D.max=Math.
min(D.max??1/0,h)),this.ranges.set(S,D),D.integer&&Number.isSafeInteger(D.min)&&Number.isSafeInteger(D.max)&&D.max-D.min<128){let K=Array.from({length:Math.max(
0,D.max-D.min+1)},(W,B)=>D.min+B),te=this.bindings.get(S);this.bindings.set(S,{values:te&&!te.dynamic?te.values.filter(W=>K.includes(W)):K,dynamic:!1})}}}if(!r||
!e.default.isCallExpression(i))return;let F,P;if(e.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Ar\
ray")&&i.arguments.length===1){let v=this.evaluate(i.expression.expression,a);!v.dynamic&&v.values.every(S=>Array.isArray(S)&&!ot.has(S)&&S.every(D=>typeof D=="\
string"||typeof D=="number"))&&(F=i.arguments[0],P={values:v.values.flatMap(S=>S),dynamic:!1})}else if(this.hasOwnCall(i)){let v=this.evaluate(i.arguments[0],a),
S=this.unwrapped(i.arguments[1]),D=e.default.isIdentifier(S)?this.symbol(S)?.valueDeclaration:void 0,K=this.evaluate(S,a);(D&&this.ranges.get(D)?.string||!K.dynamic&&
K.values.length>0&&K.values.every(W=>typeof W=="string"))&&!v.dynamic&&v.values.every(W=>!!W&&typeof W=="object"&&!Array.isArray(W))&&(F=i.arguments[1],P={values:v.
values.flatMap(W=>Object.keys(W)),dynamic:!1})}if(F&&P){F=this.unwrapped(F);let v=e.default.isIdentifier(F)?this.symbol(F)?.valueDeclaration:void 0;if(v&&(e.default.
isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(v).some(S=>this.written(this.accessUse(S)))){let S=this.bindings.get(v);this.bindings.set(
v,S&&!S.dynamic?{values:S.values.filter(D=>P.values.includes(D)),dynamic:!1}:P)}}}blockValue(i,r){let a=[],u=256,l=(c,F)=>{let P=F;for(let v of c){let S=[];for(let D of P){
if(--u<0){a.push({values:[],dynamic:!0});continue}let K=D.evaluator,te=mo(v,i,this.checker);if(te){let W=K.evaluate(te.collection,r),B=W.values.filter(le=>Array.
isArray(le)&&!ot.has(le)),Y=B.flat().filter(Ue),ne=!W.dynamic&&B.length===W.values.length&&B.length>0&&B.every(le=>le.length<=32&&le.every(Ue)),X=K.evaluate(te.
input,r),oe=X.dynamic?Y:Y.filter(le=>fe(X.values).some(ke=>le===ke));a.push({values:oe,dynamic:!ne||D.uncertain}),S.push({...D,uncertain:D.uncertain||!ne});continue}
if(e.default.isReturnStatement(v)){let W=v.expression?K.evaluate(v.expression,r):{values:[void 0],dynamic:!1};a.push({...W,dynamic:W.dynamic||D.uncertain})}else if(!e.default.
isThrowStatement(v))if(e.default.isBlock(v))S.push(...l(v.statements,[D]));else if(e.default.isIfStatement(v)){let W=K.evaluate(v.expression,r),B=fe(W.values).filter(
Y=>Y!==ce);for(let Y of[!0,!1]){if(!W.dynamic&&!B.some(oe=>!!oe===Y))continue;let ne={evaluator:K.fork(),uncertain:D.uncertain};ne.evaluator.refine(v.expression,
Y,r);let X=Y?v.thenStatement:v.elseStatement;S.push(...X?l(e.default.isBlock(X)?X.statements:[X],[ne]):[ne])}}else if(e.default.isVariableStatement(v)&&v.declarationList.
flags&e.default.NodeFlags.Const&&v.declarationList.declarations.every(W=>e.default.isIdentifier(W.name))){for(let W of v.declarationList.declarations)K.bindings.
set(W,K.declarationValue(W,r));S.push(D)}else{let W=B=>{e.default.isFunctionLike(B)||e.default.isClassDeclaration(B)||e.default.isClassExpression(B)||(e.default.
isReturnStatement(B)&&B.expression&&a.push({...K.evaluate(B.expression,r),dynamic:!0}),e.default.forEachChild(B,W))};W(v);for(let[B,Y]of K.bindings)K.bindings.set(
B,{...Y,dynamic:!0});S.push({evaluator:K,uncertain:!0})}}P=S}return P},h=l(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return h.length&&a.push({values:[
void 0],dynamic:h.some(c=>c.uncertain)}),a.length?De(a):{values:[],dynamic:!1}}argumentValue(i,r){let a=r.dynamic;for(let u of this.references(i)){let l=!1,h=u;
for(;h.parent&&h.parent!==i.parent;){if(h=h.parent,e.default.isTryStatement(h)||e.default.isFunctionLike(h)){l=!1;break}e.default.isThrowStatement(h)&&(l=!0)}if(!l&&
(this.written(this.accessUse(u))&&(a=!0),r.values.some(c=>!!c&&typeof c=="object"))){let c=u.parent;!(e.default.isPropertyAccessExpression(c)&&c.expression===u&&
["includes","join"].includes(c.name.text)&&e.default.isCallExpression(c.parent)&&c.parent.expression===c&&this.builtinIntact("Array")&&r.values.every(P=>Array.isArray(
P)&&P.every(v=>v===null||["string","number","boolean","undefined"].includes(typeof v))))&&this.objectReferenceUnsafe(u,r)&&(a=!0)}}return{...r,dynamic:a}}methodReplacementConstructor(i,r,a=new Set){
if(i=this.unwrapped(i),a.has(i)||a.size>8)return!1;a=new Set(a).add(i);let u=this.symbol(i);u&&u.flags&e.default.SymbolFlags.Alias&&(u=this.checker?.getAliasedSymbol(
u));let l=u?.valueDeclaration;return l===r?!this.references(r).some(h=>this.written(this.accessUse(h))):!!l&&e.default.isVariableDeclaration(l)&&e.default.isVariableDeclarationList(
l.parent)&&!!(l.parent.flags&e.default.NodeFlags.Const)&&!this.references(l).some(h=>this.written(h))&&!!l.initializer&&this.methodReplacementConstructor(l.initializer,
r,a)}methodReplacementReceiver(i,r,a=new Set){if(i=this.unwrapped(i),!this.checker||a.has(i)||a.size>8)return!1;if(a=new Set(a).add(i),e.default.isIdentifier(i)){
let c=this.symbol(i)?.valueDeclaration;if(c&&this.references(c).some(F=>this.written(F)))return!1;if(c&&e.default.isVariableDeclaration(c)&&e.default.isVariableDeclarationList(
c.parent)&&c.parent.flags&e.default.NodeFlags.Const&&c.initializer)return this.methodReplacementReceiver(c.initializer,r,a);if(!c||!e.default.isParameter(c))return!1}else{
if(e.default.isNewExpression(i))return e.default.isClassDeclaration(r.parent)&&this.methodReplacementConstructor(i.expression,r.parent);if(i.kind===e.default.SyntaxKind.
ThisKeyword){let c=i.parent;for(;c&&!e.default.isClassDeclaration(c)&&!e.default.isClassExpression(c);){if(e.default.isFunctionDeclaration(c)||e.default.isFunctionExpression(
c)||e.default.canHaveModifiers(c)&&e.default.getModifiers(c)?.some(F=>F.kind===e.default.SyntaxKind.StaticKeyword))return!1;c=c.parent}if(!c)return!1}else return!1}
let u=ie(r.name),l=this.checker.getTypeAtLocation(i);return!u||l.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)||l.getConstructSignatures().length?
!1:this.checker.getPropertyOfType(l,u)?.valueDeclaration===r}methodReplacementCallable(i,r=new Set){if(i=this.unwrapped(i),r.has(i)||r.size>8)return;if(r=new Set(
r).add(i),e.default.isArrowFunction(i)||e.default.isFunctionExpression(i))return i;if(!e.default.isIdentifier(i))return;let a=this.symbol(i);a&&a.flags&e.default.
SymbolFlags.Alias&&(a=this.checker?.getAliasedSymbol(a));let u=a?.valueDeclaration;if(!(!u||u.getSourceFile().isDeclarationFile||this.references(u).some(l=>this.
written(l)))){if(e.default.isFunctionDeclaration(u))return u.body?u:void 0;if(e.default.isVariableDeclaration(u)&&e.default.isVariableDeclarationList(u.parent)&&
u.parent.flags&e.default.NodeFlags.Const&&u.initializer){let l=h=>{for(let c=h.parent;c;c=c.parent){if(e.default.isPropertyDeclaration(c)&&!c.modifiers?.some(F=>F.
kind===e.default.SyntaxKind.StaticKeyword))return c;if(e.default.isFunctionLike(c)){if((e.default.isArrowFunction(c)||e.default.isFunctionExpression(c))&&e.default.
isExternalModule(c.getSourceFile())&&!c.asteriskToken&&!c.modifiers?.some(F=>F.kind===e.default.SyntaxKind.AsyncKeyword)){let F=c;for(;(e.default.isParenthesizedExpression(
F.parent)||e.default.isAsExpression(F.parent)||e.default.isTypeAssertionExpression(F.parent)||e.default.isNonNullExpression(F.parent)||e.default.isSatisfiesExpression(
F.parent))&&F.parent.expression===F;)F=F.parent;let P=e.default.isCallExpression(F.parent)&&F.parent.expression===F,v=!1;if(P&&e.default.isFunctionExpression(c)&&
!c.name){let S=D=>{e.default.isIdentifier(D)&&D.text==="arguments"&&(v=!0),v||e.default.forEachChild(D,S)};S(c)}if(P&&(!e.default.isFunctionExpression(c)||!c.name&&
!v))continue}return c}if(e.default.isSourceFile(c))return c}return h.getSourceFile()};return u.getSourceFile()===i.getSourceFile()&&i.getStart()<u.getEnd()&&l(u)===
l(i)?void 0:this.methodReplacementCallable(u.initializer,r)}}}methodReplacements(i){let r=this.methodReplacementState,a=r.byMethod.get(i);if(a)return a;if(!r.indexed){
r.indexed=!0;let h=c=>{if(!e.default.isTypeNode(c)){if(e.default.isBinaryExpression(c)&&c.operatorToken.kind===e.default.SyntaxKind.EqualsToken){let F=se(this.unwrapped(
c.left),this.checker);F&&r.writes.push({...F,value:c.right})}if(e.default.isCallExpression(c)&&c.arguments.length===2){let F=se(this.unwrapped(c.expression),this.
checker),P=this.unwrapped(c.arguments[1]);if(F?.name==="assign"&&this.standard(this.unwrapped(F.receiver),"Object")&&this.builtinIntact("Object")&&e.default.isObjectLiteralExpression(
P)&&P.properties.every(v=>(e.default.isPropertyAssignment(v)||e.default.isShorthandPropertyAssignment(v))&&ie(v.name)!==void 0)){let v=new Map;for(let S of P.properties)
e.default.isPropertyAssignment(S)&&ie(S.name)!=="__proto__"?v.set(ie(S.name),S.initializer):e.default.isShorthandPropertyAssignment(S)&&v.set(S.name.text,S.name);
for(let[S,D]of v)r.writes.push({receiver:c.arguments[0],name:S,value:D})}}e.default.forEachChild(c,h)}};for(let c of this.sources.length?this.sources:[i.getSourceFile()])
h(c)}let u=[],l=ie(i.name);for(let h of r.writes){if(!l||h.name!==l||!this.methodReplacementReceiver(h.receiver,i))continue;let c=this.methodReplacementCallable(
h.value);!c?.body||c.asteriskToken||c.modifiers?.some(F=>F.kind===e.default.SyntaxKind.AsyncKeyword)||c.parameters.some(F=>!e.default.isIdentifier(F.name)||F.dotDotDotToken||
F.initializer)||u.push(c)}return r.byMethod.set(i,u),u}methodValue(i,r,a=new Set){if(!i.body||a.has(i)||a.size>40||!e.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(P=>P.kind===e.default.SyntaxKind.ProtectedKeyword||P.kind===e.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(P=>P.kind===e.default.SyntaxKind.AsyncKeyword||
P.kind===e.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(P=>!e.default.isIdentifier(P.name)||P.dotDotDotToken||P.initializer))return{values:[],
dynamic:!0};let u=this.methodReplacements(i),l=u.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(P=>this.written(this.accessUse(P))),h=this.
fork();for(let[P,v]of this.runtimeParameters(i).entries())h.bindings.set(v,this.argumentValue(v,r[P]??{values:[],dynamic:!0}));let c=new Set(a).add(i),F=De([h.blockValue(
i.body,c),...u.map(P=>{if(!P.body)return{values:[],dynamic:!0};let v=this.fork();for(let[D,K]of this.runtimeParameters(P).entries())v.bindings.set(K,this.argumentValue(
K,r[D]??{values:[],dynamic:!0}));let S=new Set(c).add(P);return e.default.isBlock(P.body)?v.blockValue(P.body,S):v.evaluate(P.body,S)})]);return l?{...F,dynamic:!0,
classDomain:void 0}:F}runtimeParameters(i){return i.parameters.filter(r=>!e.default.isIdentifier(r.name)||r.name.text!=="this")}functionValue(i,r){let a=this.symbol(
i.expression);a&&a.flags&e.default.SymbolFlags.Alias&&(a=this.checker?.getAliasedSymbol(a));let u=a?.valueDeclaration;if(u&&e.default.isMethodDeclaration(u))return this.
methodValue(u,i.arguments.map(F=>this.evaluate(F,r)),r);let l=u&&e.default.isFunctionDeclaration(u)?u:u&&e.default.isVariableDeclaration(u)&&e.default.isVariableDeclarationList(
u.parent)&&u.parent.flags&e.default.NodeFlags.Const&&u.initializer&&e.default.isArrowFunction(u.initializer)?u.initializer:void 0;if(!l?.body||l.getSourceFile().
isDeclarationFile||!u||r.has(l)||r.size>40||l.modifiers?.some(F=>F.kind===e.default.SyntaxKind.AsyncKeyword)||e.default.isFunctionDeclaration(l)&&l.asteriskToken||
l.parameters.some(F=>!e.default.isIdentifier(F.name)||F.dotDotDotToken||F.initializer)||this.references(u).some(F=>this.written(this.accessUse(F))))return;let h=this.
fork();for(let[F,P]of this.runtimeParameters(l).entries()){let v=this.evaluate(i.arguments[F],r);h.bindings.set(P,this.argumentValue(P,v))}let c=new Set(r).add(
l);return e.default.isBlock(l.body)?h.blockValue(l.body,c):h.evaluate(l.body,c)}exported(i){if(!e.default.isVariableDeclaration(i)||!e.default.isVariableDeclarationList(
i.parent)||!e.default.isVariableStatement(i.parent.parent))return!1;let r=i.parent.parent,a=r.parent;if(!e.default.isSourceFile(a))return!1;if(r.modifiers?.some(
h=>h.kind===e.default.SyntaxKind.ExportKeyword))return!0;let u=i.name,l=u&&this.checker?.getSymbolAtLocation(u);return!!l&&a.statements.some(h=>e.default.isExportDeclaration(
h)&&h.exportClause&&e.default.isNamedExports(h.exportClause)&&h.exportClause.elements.some(c=>this.checker?.getExportSpecifierLocalTargetSymbol(c)===l))}inputOwned(i){
if(it(i).some(c=>Te(e.default.isCallExpression(c.expression)?c.expression.expression:c.expression,i.getSourceFile(),this.checker)==="Input"))return!0;if(!e.default.
isClassDeclaration(i.parent))return!1;let r=$e(i.parent,this.checker),a=r&&je(r.expression,this)?.get("inputs");if(!a)return!1;let u=this.evaluate(a),l=ie(i.name),
h=u.values.flatMap(c=>Array.isArray(c)?c:[c]);return u.dynamic||h.some(c=>typeof c=="string"?c.split(":")[0].trim()===l:c&&typeof c=="object"&&!Array.isArray(c)?
c.name===l:!0)}accessUse(i){let r=i;for(;(e.default.isPropertyAccessExpression(r.parent)||e.default.isElementAccessExpression(r.parent))&&r.parent.expression===
r||(e.default.isParenthesizedExpression(r.parent)||e.default.isAsExpression(r.parent)||e.default.isTypeAssertionExpression(r.parent)||e.default.isNonNullExpression(
r.parent)||e.default.isSatisfiesExpression(r.parent))&&r.parent.expression===r;)r=r.parent;return r}written(i){let r=i;for(;;){let u=r.parent;if((e.default.isParenthesizedExpression(
u)||e.default.isAsExpression(u)||e.default.isTypeAssertionExpression(u)||e.default.isNonNullExpression(u)||e.default.isSatisfiesExpression(u))&&u.expression===r||
e.default.isPropertyAssignment(u)&&u.initializer===r||e.default.isShorthandPropertyAssignment(u)&&u.name===r||(e.default.isSpreadElement(u)||e.default.isSpreadAssignment(
u))&&u.expression===r||e.default.isArrayLiteralExpression(u)&&u.elements.some(l=>l===r)||e.default.isObjectLiteralExpression(u)&&u.properties.some(l=>l===r))r=u;else
break}let a=r.parent;return e.default.isBinaryExpression(a)&&a.left===r&&a.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&a.operatorToken.kind<=e.default.
SyntaxKind.LastAssignment||(e.default.isForOfStatement(a)||e.default.isForInStatement(a))&&a.initializer===r||(e.default.isPrefixUnaryExpression(a)||e.default.isPostfixUnaryExpression(
a))&&[e.default.SyntaxKind.PlusPlusToken,e.default.SyntaxKind.MinusMinusToken].includes(a.operator)||e.default.isDeleteExpression(a)}objectReferenceUnsafe(i,r){
let a=this.accessUse(i);if(this.written(a)||e.default.isCallExpression(a.parent)&&a.parent.expression===a)return!0;let u=r.values,l=i;for(;l!==a;){let h=l.parent;
if(e.default.isPropertyAccessExpression(h)||e.default.isElementAccessExpression(h)){let c=e.default.isPropertyAccessExpression(h)?h.name.text:h.argumentExpression&&
(e.default.isStringLiteralLike(h.argumentExpression)||e.default.isNumericLiteral(h.argumentExpression))?h.argumentExpression.text:void 0;if(c===void 0){if(u.some(
F=>!F||typeof F!="object"||Object.values(F).some(P=>P!==null&&typeof P=="object")))return!0;u=u.flatMap(F=>Object.values(F)),l=h;continue}u=u.flatMap(F=>F&&typeof F==
"object"?[F[c]??ce]:[ce])}l=h}return u.some(h=>h===ce||!!h&&typeof h=="object")}closedComputedBody(i){if(!i.modifiers?.some(u=>u.kind===e.default.SyntaxKind.ReadonlyKeyword)||
i.modifiers.some(u=>u.kind===e.default.SyntaxKind.StaticKeyword)||this.inputOwned(i)||e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(i.parent)||
this.references(i).some(u=>this.written(this.accessUse(u))))return;let r=i.initializer;if(!r||!e.default.isCallExpression(r)||Te(r.expression,r.getSourceFile(),
this.checker)!=="computed")return;let a=r.arguments[0];return a&&e.default.isArrowFunction(a)&&!a.parameters.length?a.body:void 0}computedMemberValue(i,r=new Set){
let a=this.closedComputedBody(i);return a?{...e.default.isBlock(a)?this.blockValue(a,r):this.evaluate(a,r),classDomain:a}:{values:[],dynamic:!0}}computedCallBody(i){
let r=this.symbol(i.expression)?.valueDeclaration;return r&&e.default.isPropertyDeclaration(r)?this.closedComputedBody(r):void 0}trustedInputRead(i){if(!e.default.
isCallExpression(i)||i.arguments.length||!e.default.isPropertyAccessExpression(i.expression)||i.expression.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;
let r=this.symbol(i.expression)?.valueDeclaration;if(!r||!e.default.isPropertyDeclaration(r)||!r.modifiers?.some(u=>u.kind===e.default.SyntaxKind.ReadonlyKeyword)||
r.modifiers.some(u=>u.kind===e.default.SyntaxKind.StaticKeyword)||!e.default.isClassDeclaration(r.parent)||this.computedOwnerEscaped(r.parent)||this.references(
r).some(u=>this.written(this.accessUse(u))))return!1;let a=r.initializer;return!!a&&e.default.isCallExpression(a)&&Te(a.expression,a.getSourceFile(),this.checker)===
"input"}classGuardIntact(){if(!this.builtinIntact("RegExp"))return!1;let i=!0,r=a=>{if(!i||e.default.isTypeNode(a))return;let u=se(a,this.checker);if(e.default.
isIdentifier(a)&&["Function","eval"].includes(a.text)&&this.standard(a,a.text)&&(i=!1),u?.name&&["getPrototypeOf","setPrototypeOf"].includes(u.name)&&(i=!1),this.
unknownIntrinsicMember(a,"RegExp")&&(i=!1),u?.name&&["constructor","__proto__","prototype"].includes(u.name)&&!(u.name==="prototype"&&this.standard(u.receiver,"\
Object"))&&(i=!1),u&&this.standard(u.receiver,"Object")&&(u.name===void 0||["getPrototypeOf","setPrototypeOf"].includes(u.name))&&(i=!1),e.default.isIdentifier(
a)&&a.text==="Object"&&this.standard(a,"Object")&&this.accessUse(a)===a&&(i=!1),e.default.isBindingElement(a)){let l=a.propertyName?e.default.isComputedPropertyName(
a.propertyName)?Ae(a.propertyName.expression,this.checker):ie(a.propertyName):ie(a.name);(l===void 0?a.propertyName&&e.default.isComputedPropertyName(a.propertyName):
["constructor","prototype","__proto__"].includes(l))&&(i=!1)}if(e.default.isElementAccessExpression(a)&&this.standard(a.expression,"Object")&&(i=!1),e.default.isIdentifier(
a)&&a.text==="Reflect"&&this.standard(a,"Reflect")&&(i=!1),(e.default.isPropertyAccessExpression(a)&&["test","exec"].includes(a.name.text)&&this.written(a)||e.default.
isElementAccessExpression(a)&&a.argumentExpression&&(!e.default.isStringLiteralLike(a.argumentExpression)||["test","exec"].includes(a.argumentExpression.text))&&
this.written(a)&&/RegExp|prototype/.test(a.expression.getText()))&&(i=!1),e.default.isCallExpression(a)&&se(a.expression,this.checker)){let l=se(a.expression,this.
checker).name;if((l==="getPrototypeOf"||l==="setPrototypeOf")&&(i=!1),l==="defineProperty"){let h=this.evaluate(a.arguments[1]);(h.dynamic||h.values.some(c=>c===
"test"||c==="exec"))&&(i=!1)}if(l&&["defineProperties","assign"].includes(l))for(let h of a.arguments.slice(1))e.default.isObjectLiteralExpression(h)&&h.properties.
some(c=>["test","exec"].includes(ie(c.name)??""))&&(i=!1)}e.default.forEachChild(a,r)};for(let a of this.sources)r(a);return i}computedOwnerEscaped(i){if(i.heritageClauses?.
some(l=>l.token===e.default.SyntaxKind.ExtendsKeyword))return!0;if(!this.ownerExposure.indexed){this.ownerExposure.indexed=!0;let l=v=>{v&&v.flags&e.default.SymbolFlags.
Alias&&(v=this.checker?.getAliasedSymbol(v));let S=v?.valueDeclaration;S&&e.default.isClassDeclaration(S)&&this.ownerExposure.owners.add(S)},h=new Set,c=v=>{if(!(!v||
h.has(v))){if(h.add(v),v.isUnionOrIntersection()){for(let S of v.types)c(S);return}for(let S of v.aliasTypeArguments??[])c(S);if(v.flags&e.default.TypeFlags.Object&&
v.objectFlags&e.default.ObjectFlags.Reference)for(let S of this.checker?.getTypeArguments(v)??[])c(S);if(!v.getConstructSignatures().length&&(l(v.getSymbol()),v.
isClassOrInterface()))for(let S of v.getBaseTypes()??[])c(S)}},F=v=>{e.default.isTypeReferenceNode(v)&&l(this.checker?.getSymbolAtLocation(v.typeName)),e.default.
forEachChild(v,F)},P=v=>{if(e.default.isTypeNode(v)){F(v);return}if((e.default.isIdentifier(v)&&!(e.default.isPropertyAccessExpression(v.parent)&&v.parent.name===
v)||e.default.isPropertyAccessExpression(v))&&!e.default.isImportSpecifier(v.parent)&&!e.default.isImportClause(v.parent)&&!e.default.isExportSpecifier(v.parent)&&
!e.default.isExportAssignment(v.parent)){let S=this.symbol(v);S&&S.flags&e.default.SymbolFlags.Alias&&(S=this.checker?.getAliasedSymbol(S));let D=S?.valueDeclaration;
D&&e.default.isClassDeclaration(D)&&v!==D.name&&l(S)}e.default.isNewExpression(v)&&(l(this.symbol(this.unwrapped(v.expression))),c(this.checker?.getTypeAtLocation(
v))),(e.default.isAsExpression(v)||e.default.isTypeAssertionExpression(v))&&(c(this.checker?.getTypeAtLocation(v.expression)),c(this.checker?.getTypeAtLocation(
v))),(e.default.isParameter(v)||e.default.isPropertyDeclaration(v)||e.default.isVariableDeclaration(v)||e.default.isPropertyAccessExpression(v)||e.default.isElementAccessExpression(
v)||e.default.isCallExpression(v))&&c(this.checker?.getTypeAtLocation(v)),e.default.isClassDeclaration(v)&&v.heritageClauses?.some(S=>S.token===e.default.SyntaxKind.
ExtendsKeyword)&&c(this.checker?.getTypeAtLocation(v)),e.default.forEachChild(v,P)};for(let v of this.sources)P(v)}if(this.ownerExposure.owners.has(i))return!0;
let r=this.computedOwnerEscapeCache.get(i);if(r!==void 0)return r;let a=!1,u=l=>{if(!(a||e.default.isClassDeclaration(l)||e.default.isClassExpression(l)||e.default.
isFunctionDeclaration(l)||e.default.isFunctionExpression(l)||(e.default.isMethodDeclaration(l)||e.default.isGetAccessorDeclaration(l)||e.default.isSetAccessorDeclaration(
l))&&l.parent!==i)){if(l.kind===e.default.SyntaxKind.ThisKeyword){let h=l,c=!1;for(;(e.default.isParenthesizedExpression(h.parent)||e.default.isAsExpression(h.parent)||
e.default.isTypeAssertionExpression(h.parent)||e.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)c||=e.default.isAsExpression(h.parent)||e.default.
isTypeAssertionExpression(h.parent),h=h.parent;let F=h.parent;(c||!(e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(F))||F.expression!==
h||e.default.isElementAccessExpression(F)&&this.written(this.accessUse(F)))&&(a=!0)}e.default.forEachChild(l,u)}};for(let l of i.members)!e.default.isClassStaticBlockDeclaration(
l)&&!(e.default.canHaveModifiers(l)&&e.default.getModifiers(l)?.some(h=>h.kind===e.default.SyntaxKind.StaticKeyword))&&u(l);return this.computedOwnerEscapeCache.
set(i,a),a}references(i){let r=this.referenceCache.get(i);if(r)return r;let a=i.name,u=a?this.checker?.getSymbolAtLocation(a):void 0;if(!u)return[];u.flags&e.default.
SymbolFlags.Alias&&(u=this.checker?.getAliasedSymbol(u));let l=c=>{if(!e.default.isTypeNode(c)){if(e.default.isPropertyAccessExpression(c)||e.default.isIdentifier(
c)&&!(e.default.isPropertyAccessExpression(c.parent)&&c.parent.name===c)){let F=this.symbol(c);if(F&&F.flags&e.default.SymbolFlags.Alias&&(F=this.checker?.getAliasedSymbol(
F)),F){let P=this.referenceState.bySymbol.get(F)??[];P.push(c),this.referenceState.bySymbol.set(F,P)}}e.default.forEachChild(c,l)}};for(let c of this.sources.length?
this.sources:[i.getSourceFile()])this.referenceState.indexed.has(c)||(this.referenceState.indexed.add(c),l(c));let h=(u?this.referenceState.bySymbol.get(u)??[]:
[]).filter(c=>c!==a);return this.referenceCache.set(i,h),h}declarationValue(i,r=new Set){let a=this.evaluate(i.initializer,r),u=e.default.isVariableDeclaration(
i)?!(e.default.isVariableDeclarationList(i.parent)&&i.parent.flags&e.default.NodeFlags.Const):e.default.isPropertyDeclaration(i)?!i.modifiers?.some(h=>h.kind===
e.default.SyntaxKind.ReadonlyKeyword)||this.inputOwned(i):!1;e.default.isPropertyDeclaration(i)&&e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(
i.parent)&&(u=!0);let l=[];for(let h of this.references(i)){let c=h.parent;if(this.written(this.accessUse(h))&&(u=!0),e.default.isBinaryExpression(c)&&c.left===
h&&c.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&c.operatorToken.kind<=e.default.SyntaxKind.LastAssignment?(u=!0,c.operatorToken.kind===e.default.
SyntaxKind.EqualsToken&&l.push(this.evaluate(c.right,r))):(e.default.isPostfixUnaryExpression(c)||e.default.isPrefixUnaryExpression(c)&&[e.default.SyntaxKind.PlusPlusToken,
e.default.SyntaxKind.MinusMinusToken].includes(c.operator))&&(u=!0),a.values.some(F=>!!F&&typeof F=="object")){(this.exported(i)||e.default.isPropertyDeclaration(
i)&&!i.modifiers?.some(D=>D.kind===e.default.SyntaxKind.PrivateKeyword))&&(u=!0);let F=e.default.isShorthandPropertyAssignment(c)||e.default.isPropertyAssignment(
c)?c.parent:void 0,P=F&&e.default.isObjectLiteralExpression(F)&&e.default.isCallExpression(F.parent)&&To(F.parent.expression,F.getSourceFile(),this.checker),v=e.default.
isCallExpression(c)&&this.hasOwnCall(c)&&c.arguments[0]===h,S=e.default.isSpreadAssignment(c)&&a.values.every(D=>!!D&&typeof D=="object"&&!Array.isArray(D)&&Object.
values(D).every(K=>K===null||typeof K!="object"));!P&&!S&&!v&&this.objectReferenceUnsafe(h,a)&&(u=!0)}}return{...De([a,...l]),dynamic:u||a.dynamic||l.some(h=>h.
dynamic)}}parameterValues(i,r){let a=i.parent,u=e.default.isArrowFunction(a)&&e.default.isVariableDeclaration(a.parent)&&e.default.isVariableDeclarationList(a.parent.
parent)&&a.parent.parent.flags&e.default.NodeFlags.Const?a.parent:e.default.isMethodDeclaration(a)&&a.modifiers?.some(v=>v.kind===e.default.SyntaxKind.PrivateKeyword)?
a:void 0;if(!u||this.exported(u)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let l=this.references(u),h=a.parameters.indexOf(i);if(!l.length)return{
values:[],dynamic:!0};let c=l.map(v=>e.default.isCallExpression(v.parent)&&v.parent.expression===v&&v.parent.arguments[h]?this.evaluate(v.parent.arguments[h],r):
{values:[],dynamic:!0}),F=De(c),P=this.references(i).some(v=>this.written(this.accessUse(v))||F.values.some(S=>!!S&&typeof S=="object")&&this.objectReferenceUnsafe(
v,F));return{...F,dynamic:F.dynamic||P}}mapKeys(i,r){let a=this.symbol(i)?.valueDeclaration;if(!a||!(e.default.isVariableDeclaration(a)||e.default.isPropertyDeclaration(
a))||!a.initializer||!e.default.isNewExpression(a.initializer))return{values:[],dynamic:!0};if(this.exported(a)||(e.default.isVariableDeclaration(a)?!(e.default.
isVariableDeclarationList(a.parent)&&a.parent.flags&e.default.NodeFlags.Const):!a.modifiers?.some(h=>h.kind===e.default.SyntaxKind.PrivateKeyword)))return{values:[],
dynamic:!0};let u=this.symbol(a.initializer.expression);if(u?.name!=="Map"||!u.declarations?.some(h=>this.libraries.some(c=>_(c,h.getSourceFile().fileName))))return{
values:[],dynamic:!0};if(a.initializer.arguments?.length)return{values:[],dynamic:!0};let l=[];for(let h of this.references(a)){let c=h.parent;if(!(e.default.isForOfStatement(
c)&&c.expression===h)){if(!e.default.isPropertyAccessExpression(c)||c.expression!==h||!e.default.isCallExpression(c.parent)||c.parent.expression!==c){l.push({values:[],
dynamic:!0});continue}c.name.text==="set"?(l.push(this.evaluate(c.parent.arguments[0],r)),e.default.isExpressionStatement(c.parent.parent)||l.push({values:[],dynamic:!0})):
["get","has","delete","clear","entries","keys","values"].includes(c.name.text)||l.push({values:[],dynamic:!0})}}return l.length?De(l):{values:[],dynamic:!0}}evaluate(i,r=new Set){
if(!i||r.has(i)||r.size>40)return{values:[],dynamic:!0};r=new Set(r).add(i);let a=u=>this.evaluate(u,r);if(e.default.isStringLiteralLike(i)||e.default.isNumericLiteral(
i))return{values:[e.default.isNumericLiteral(i)?Number(i.text):i.text],dynamic:!1};if(i.kind===e.default.SyntaxKind.TrueKeyword||i.kind===e.default.SyntaxKind.FalseKeyword)
return{values:[i.kind===e.default.SyntaxKind.TrueKeyword],dynamic:!1};if(i.kind===e.default.SyntaxKind.NullKeyword)return{values:[null],dynamic:!1};if(e.default.
isIdentifier(i)&&i.text==="undefined"&&this.checker&&!this.checker.getSymbolAtLocation(i)?.declarations?.length)return{values:[void 0],dynamic:!1};if(e.default.
isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(i)||e.default.isSatisfiesExpression(
i))return a(i.expression);if(e.default.isConditionalExpression(i))return wo(a(i.condition),()=>a(i.whenTrue),()=>a(i.whenFalse));if(e.default.isPrefixUnaryExpression(
i)){let u=a(i.operand);return i.operator===e.default.SyntaxKind.ExclamationToken?{values:fe(u.values).filter(l=>l!==ce).map(l=>!l),dynamic:u.dynamic}:[e.default.
SyntaxKind.PlusToken,e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.TildeToken].includes(i.operator)?{values:u.values.filter(l=>typeof l=="number").map(l=>i.
operator===e.default.SyntaxKind.MinusToken?-l:i.operator===e.default.SyntaxKind.TildeToken?~l:l),dynamic:u.dynamic||!u.values.every(l=>typeof l=="number")}:{values:[],
dynamic:!0}}if(e.default.isBinaryExpression(i)){let u=a(i.left);if(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken)return cn(u,()=>a(i.right),"||");if(i.
operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken)return cn(u,()=>a(i.right),"??");if(i.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken)
return cn(u,()=>a(i.right),"&&");let l=a(i.right);if([e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.AsteriskToken,e.default.SyntaxKind.SlashToken,e.default.
SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let h=[],c=!1;for(let F of fe(u.values))for(let P of fe(l.values)){if(!Ue(F)||!Ue(P)){c=!0;continue}let v=Number(
F),S=Number(P),D=i.operatorToken.kind===e.default.SyntaxKind.MinusToken?v-S:i.operatorToken.kind===e.default.SyntaxKind.AsteriskToken?v*S:i.operatorToken.kind===
e.default.SyntaxKind.SlashToken?v/S:v%S;Number.isFinite(D)?h.push(D):c=!0}return{values:h.slice(0,128),dynamic:u.dynamic||l.dynamic||c||!h.length||h.length>128}}
if(i.operatorToken.kind===e.default.SyntaxKind.PlusToken)return Gn(u,l)}if(e.default.isTemplateExpression(i)){let u={values:[i.head.text],dynamic:!1};for(let l of i.
templateSpans){let h=a(l.expression),c=[],F=!1;for(let v of u.values)for(let S of fe(h.values))Ue(S)?c.push(`${String(v)}${String(S)}${l.literal.text}`):F=!0;h.
dynamic&&c.push(...u.values,l.literal.text);let P=[];for(let v of Ne(u))for(let S of Ne(h))Ue(S)&&P.push(`${String(v)}${String(S)}${l.literal.text}`);u={values:c.
slice(0,128),dynamic:u.dynamic||h.dynamic||F||c.length>128,fragments:u.dynamic||h.dynamic||F,completeValues:P.slice(0,128)}}return u}if(e.default.isArrayLiteralExpression(
i)){let u=i.elements.map(h=>e.default.isSpreadElement(h)?a(h.expression):a(h)),l=u.flatMap(h=>h.values);return Hn.set(l,De(u)),{values:[l],dynamic:u.some(h=>h.dynamic),
fragments:u.some(h=>h.fragments)}}if(e.default.isObjectLiteralExpression(i)){let u={},l=!1,h=!1;for(let c of i.properties){if(e.default.isSpreadAssignment(c)){let v=a(
c.expression);l||=v.dynamic,h||=!!v.fragments;for(let S of v.values)S&&typeof S=="object"&&!Array.isArray(S)&&Object.assign(u,S);continue}let F=ie(c.name);if(!F){
l=!0;continue}let P=e.default.isPropertyAssignment(c)?a(c.initializer):e.default.isShorthandPropertyAssignment(c)?a(c.name):{values:[],dynamic:!0};u[F]=xo(P),l||=
P.dynamic,h||=!!P.fragments}return{values:[u],dynamic:l,fragments:h}}if(e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(i.expression)&&i.expression.
expression.kind===e.default.SyntaxKind.ThisKeyword&&i.arguments.length===0){let u=this.symbol(i.expression)?.valueDeclaration;if(u&&e.default.isPropertyDeclaration(
u)&&u.modifiers?.some(l=>l.kind===e.default.SyntaxKind.ReadonlyKeyword)){let l=i.parent;for(;l&&!e.default.isClassDeclaration(l);)l=l.parent;if(l===u.parent)return this.
computedMemberValue(u,r)}}if(e.default.isCallExpression(i)){let u=this.functionValue(i,r);if(u)return u}if(e.default.isElementAccessExpression(i)){let u=a(i.expression),
l=a(i.argumentExpression),h=[];for(let c of u.values)for(let F of l.values)c&&typeof c=="object"&&(typeof F=="string"||typeof F=="number")&&h.push(Object.hasOwn(
c,F)?c[String(F)]:ce);return{values:fe(h).filter(c=>c!==ce),dynamic:u.dynamic||l.dynamic||!h.length||h.includes(ce)}}if(e.default.isPropertyAccessExpression(i)){
let u=a(i.expression),l=[];for(let h of u.values)h&&typeof h=="object"&&!Array.isArray(h)&&h[i.name.text]!==void 0&&l.push(h[i.name.text]);if(l.length)return{values:l,
dynamic:u.dynamic||l.includes(ce)}}if(e.default.isIdentifier(i)||e.default.isPropertyAccessExpression(i)){let u=this.symbol(i);if(u&&u.flags&e.default.SymbolFlags.
Alias)try{u=this.checker.getAliasedSymbol(u)}catch{return{values:[],dynamic:!0}}let l=u?.valueDeclaration??u?.declarations?.[0];if(l&&this.bindings.has(l)){let h=this.
bindings.get(l),c=this.references(l).flatMap(F=>e.default.isBinaryExpression(F.parent)&&F.parent.left===F&&F.parent.operatorToken.kind===e.default.SyntaxKind.EqualsToken?
[a(F.parent.right)]:[]);return c.length?{...De([h,...c]),dynamic:!0}:h}if(l&&e.default.isParameter(l))return this.parameterValues(l,r);if(l&&e.default.isBindingElement(
l)&&e.default.isArrayBindingPattern(l.parent)&&l.parent.elements[0]===l&&e.default.isVariableDeclaration(l.parent.parent)){let h=l.parent.parent.parent;if(e.default.
isVariableDeclarationList(h)&&e.default.isForOfStatement(h.parent))return this.mapKeys(h.parent.expression,r)}if(l&&e.default.isVariableDeclaration(l)&&!l.initializer&&
e.default.isVariableDeclarationList(l.parent)&&e.default.isForOfStatement(l.parent.parent)){let h=a(l.parent.parent.expression);return{values:h.values.flatMap(c=>Array.
isArray(c)?c:[]),dynamic:!(l.parent.flags&e.default.NodeFlags.Const)||h.dynamic||h.values.some(c=>!Array.isArray(c))}}if(l&&(e.default.isVariableDeclaration(l)||
e.default.isPropertyDeclaration(l)||e.default.isPropertyAssignment(l)))return this.declarationValue(l,r);if(!this.checker&&e.default.isIdentifier(i)){for(let h of i.
getSourceFile().statements)if(e.default.isVariableStatement(h)){for(let c of h.declarationList.declarations)if(e.default.isIdentifier(c.name)&&c.name.text===i.text)
return a(c.initializer)}}}return{values:[],dynamic:!0}}};function dn(f){for(;e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f);)f=f.expression;
return f}function je(f,i,r=new Set){if(f=dn(f),r.has(f)||r.size>40)return;if(r=new Set(r).add(f),!e.default.isObjectLiteralExpression(f)){let u=i.checker?.getSymbolAtLocation(
f);u?.flags&&u.flags&e.default.SymbolFlags.Alias&&(u=i.checker?.getAliasedSymbol(u));let l=u?.valueDeclaration;return l&&e.default.isVariableDeclaration(l)&&l.initializer&&
l.initializer!==f?je(l.initializer,i,r):void 0}let a=new Map;for(let u of f.properties)if(e.default.isPropertyAssignment(u)){let l=ie(u.name);l&&a.set(l,u.initializer)}else
e.default.isShorthandPropertyAssignment(u)&&a.set(u.name.text,u.name);return a}function re(f){return f.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
re({values:i,dynamic:!1}):[])}var bo=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function rs(f){let i=[],r=new pn;for(let[a,u]of f){if(!a.endsWith(".ts"))continue;let l=e.default.createSourceFile(a,u,e.default.ScriptTarget.Latest,!0);for(let h of Ft(
l)){let c=$e(h);if(!c)continue;let F=je(c.expression,r),P=re(r.evaluate(F?.get("selector")))[0];P&&i.push({file:a,name:h.name?.text??"(anonymous)",selector:P,kind:c.
kind})}}return i.sort((a,u)=>a.file.localeCompare(u.file)||a.name.localeCompare(u.name))}async function us(f){let i=f.policy.checks;if(!i)return{status:"not_con\
figured",valid:!f.requireSourceChecks&&f.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let r=R.default.resolve(f.root),a=R.default.resolve(
r,f.config.output),u=new Map,l=[],h=[],c=0,F=new Set,P=t=>{let n=JSON.stringify([t.file,t.line,t.column,t.rule,t.source,t.message,t.severity]);F.has(n)||(F.add(
n),l.push(t))},v=new Map,S={policy:f.policy,emit:P,recordProperty(t,n){let s=v.get(t)??new Set;s.add(n),v.set(t,s)},checked:()=>{c++},utilities:await ro()},D=(t,n,s=0)=>({
file:et(r,t),text:n,offset:s}),K=(t,n,s,o="",p=0,d="error",y)=>P(Pe(D(t,o,p),n,d,s,d==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",y));async function te(t){if(!_(r,t)){K(t,"source-error","Source path escapes the project root.");return}let n=R.default.
relative(r,t).split(R.default.sep),s=r;try{for(let o of n)if(s=R.default.join(s,o),(await tt.default.lstat(s)).isSymbolicLink()){K(t,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await tt.default.stat(t)).isFile()){K(t,"source-error","Expected a source file.");return}return await tt.default.
readFile(t,"utf8")}catch(o){K(t,"source-error",`Cannot read source: ${o.message}`);return}}let W=[];for(let t of i.i18n?.dictionaries??[]){let n=R.default.resolve(
r,t.file),s=await te(n);if(s!==void 0)try{W.push((0,fn.readMessageDictionary)(s,t.complete))}catch(o){K(n,"source-error",`Cannot use message dictionary: ${o.message}`,
s)}}let B=i.i18n?(0,fn.createMessageChecks)(i.i18n,W,{messages:new Map(Object.entries(go)),complete:!0}):void 0,Y=(t,n,s,o,p)=>(d,y,m,x,T,g,w=[],b={start:T,end:g})=>{
c++;let k=s.slice(b.start,b.end).trim(),E=(0,ue.withBaselineSubject)(Pe(D(t,n,o(T)),d,y,m,x,k),"i18n",m,k);P(p?(0,ue.withBaselineContext)(E,...p,...w):E)},ne=[],
X=R.default.join(r,"angular.json"),oe,le=!1;try{await tt.default.lstat(X),le=!0}catch(t){t.code!=="ENOENT"&&K(X,"source-error",`Cannot inspect Angular workspace\
: ${t.message}`)}if(le){let t=await te(X);if(t!==void 0)try{let n=(0,ue.workspaceSourceRoots)(X,t);n.length===1&&(oe=n[0].styles);for(let{name:s,sourceRoot:o}of n){
let p=R.default.resolve(r,o),d=!_(a,p)&&!R.default.relative(r,p).split(R.default.sep).some(m=>yt.has(m));if(d&&i.source_roots.some(m=>_(R.default.resolve(r,m),p)))
continue;let y=i.excluded_projects?.find(m=>m.name===s);if(y)ne.push({name:s,source_root:o,reason:y.reason});else{let m=d&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";P(Pe(D(X,t),"uncovered-project","warning",`Angular proj\
ect ${s} is outside the inspected source roots: ${o}.`,`${m} For an intentional exclusion, record ${JSON.stringify(s)} with a reason in checks.excluded_projects\
.`,s))}}}catch(n){K(X,"parse-error",n.message,t)}}async function ke(t){if(!_(r,t))return K(t,"source-error","Source root escapes the project root."),0;if(_(a,t)||
R.default.relative(r,t).split(R.default.sep).some(n=>yt.has(n)))return 0;try{let n=await tt.default.lstat(t);if(n.isSymbolicLink())return K(t,"source-error","Sy\
mlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let p of(await tt.default.readdir(t)).sort())o+=await ke(R.default.join(t,p));return o}
if(!n.isFile()||!ss.has(R.default.extname(t)))return 0;let s=await te(t);return s===void 0?0:(u.set(t,s),1)}catch(n){return K(t,"source-error",`Cannot enumerate\
 source: ${n.message}`),0}}for(let t of i.source_roots){let n=R.default.resolve(r,t);await ke(n)||K(n,"source-error","Configured source root contains no inspect\
able source files.")}let Fe=[],Ie=[];function bt(t){let n=r;for(let s of R.default.relative(r,t).split(R.default.sep)){n=R.default.join(n,s);try{if(ye.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let _n=i.local_component_roots===void 0?[r]:[];for(let t of i.local_component_roots??[]){let n=R.default.resolve(
r,t);if(!_(r,n)||_(a,n)||bt(n)||R.default.relative(r,n).split(R.default.sep).some(s=>yt.has(s.toLowerCase()))){K(n,"source-error","Local component root must be \
a project source directory without symlinks.");continue}try{if(ye.default.statSync(n).isDirectory()){_n.push(n);continue}}catch{}K(n,"source-error","Local compo\
nent root is not an accessible source directory.")}function mn(t){return/\.d\.(?:ts|mts|cts)$/.test(t)||R.default.basename(t)==="package.json"}function St(t,n=!1){
let s=R.default.resolve(t);if(!n&&(mn(s)||/\.(?:js|mjs|cjs)$/.test(s))){let o=[...Fe,...mn(s)?Ie:[]].find(p=>_(p,s));if(o)try{return _(ye.default.realpathSync(o),
ye.default.realpathSync(s))}catch{return!0}}return!(!_(r,s)||bt(s)||!n&&_(R.default.join(r,"node_modules"),s))}function gn(t,n=!1){let s=R.default.resolve(t);if(!St(
s,n)){K(s,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=ye.default.readFileSync(
s,"utf8");return!n&&_(r,s)&&!_(R.default.join(r,"node_modules"),s)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(s)&&!mn(s)&&Qn(s,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&K(s,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function vt(t,n=!1){let s=R.default.resolve(t);if(!St(s,n))return(n||ye.default.
existsSync(s))&&K(s,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return ye.default.statSync(
s).isFile()}catch{return!1}}function xt(t,n=!1){let s=R.default.resolve(t);if(!n&&[...Fe,...Ie].some(o=>_(o,s)))try{return[...Fe,...Ie].some(o=>_(ye.default.realpathSync(
o),ye.default.realpathSync(s)))&&ye.default.statSync(s).isDirectory()}catch{return!1}if(!_(r,s)||bt(s))return!1;try{return ye.default.statSync(s).isDirectory()}catch{
return!1}}let ko={useCaseSensitiveFileNames:e.default.sys.useCaseSensitiveFileNames,readFile:t=>gn(t,!0),fileExists:t=>vt(t,!0),readDirectory:t=>(xt(t,!0)||K(R.default.
resolve(t),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},Yn=new Set;function Qn(t,n){if(Yn.has(t))return;Yn.
add(t);let s=e.default.createSourceFile(t,n,e.default.ScriptTarget.Latest,!0),o=d=>{(d.startsWith(".")||R.default.isAbsolute(d))&&!St(R.default.resolve(R.default.
dirname(t),d))&&K(t,"source-error",`Imported application source is outside the project or symlinked: ${d}`)};function p(d){(e.default.isImportDeclaration(d)||e.default.
isExportDeclaration(d))&&d.moduleSpecifier&&e.default.isStringLiteralLike(d.moduleSpecifier)&&o(d.moduleSpecifier.text),e.default.isImportTypeNode(d)&&e.default.
isLiteralTypeNode(d.argument)&&e.default.isStringLiteralLike(d.argument.literal)&&o(d.argument.literal.text),e.default.isCallExpression(d)&&d.expression.kind===
e.default.SyntaxKind.ImportKeyword&&d.arguments[0]&&e.default.isStringLiteralLike(d.arguments[0])&&o(d.arguments[0].text),e.default.forEachChild(d,p)}p(s);for(let d of s.
referencedFiles)o(d.fileName.startsWith(".")?d.fileName:"./"+d.fileName)}for(let[t,n]of u)t.endsWith(".ts")&&Qn(t,n);let de={target:e.default.ScriptTarget.Latest,
module:e.default.ModuleKind.ESNext,moduleResolution:e.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let t=R.default.
resolve(r,i.tsconfig),n=await te(t);if(n!==void 0){let s=e.default.parseConfigFileTextToJson(t,n);if(s.error)K(t,"parse-error",e.default.flattenDiagnosticMessageText(
s.error.messageText,`
`),n);else{let o=e.default.parseJsonConfigFileContent(s.config,ko,R.default.dirname(t));de=o.options;for(let p of o.errors)p.code!==18003&&K(t,"parse-error",e.default.
flattenDiagnosticMessageText(p.messageText,`
`),n)}}}let be=e.default.createCompilerHost(de),Me=t=>be.getCanonicalFileName(R.default.normalize(t)),Co=new Set([...u.keys()].map(Me)),st=t=>Co.has(Me(t)),Zn=e.default.
getDefaultLibFilePath(de),xe,Qe=R.default.join(r,"node_modules");try{ye.default.statSync(Qe).isDirectory()&&Fe.push(Qe,ye.default.realpathSync(Qe))}catch{}if(ye.default.
existsSync(Zn)&&(xe=R.default.dirname(Zn)),xe&&_(r,xe)&&!_(Qe,xe)&&bt(xe)&&(K(xe,"source-error","Packaged TypeScript library roots cannot traverse a source syml\
ink."),xe=void 0),xe){try{Ie.push(xe,ye.default.realpathSync(xe))}catch{}be.getDefaultLibFileName=t=>R.default.join(xe,R.default.basename(e.default.getDefaultLibFilePath(
t))),be.getDefaultLibLocation=()=>xe}else!de.noLib&&[...u.keys()].some(t=>t.endsWith(".ts"))&&K([...u.keys()].find(t=>t.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let Ao=t=>{let n=R.default.resolve(t);return _(r,n)&&!_(Qe,n)&&!bt(
n)?!0:[...Fe,...Ie].some(s=>_(s,n))&&(xt(n)||vt(n))},Jn=[...de.typeRoots??[],...de.rootDirs??[],...de.baseUrl?[de.baseUrl]:[]],Lo=de.baseUrl??(typeof de.pathsBasePath==
"string"?de.pathsBasePath:i.tsconfig?R.default.dirname(R.default.resolve(r,i.tsconfig)):r);for(let t of Object.values(de.paths??{}))for(let n of t)Jn.push(R.default.
resolve(Lo,n.split("*")[0]||"."));for(let t of Jn)Ao(t)||K(R.default.resolve(t),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(be.readFile=t=>gn(t),be.fileExists=t=>vt(t),be.directoryExists=t=>xt(t),be.realpath=t=>_(r,t)&&!_(Qe,t)?t:St(t)?(()=>{
try{return ye.default.realpathSync(t)}catch{return t}})():t,be.getDirectories=t=>xt(t)?ye.default.readdirSync(t,{withFileTypes:!0}).filter(n=>xt(R.default.join(
t,n.name))).map(n=>n.name):[],be.readDirectory=()=>[],be.getCurrentDirectory=()=>r,xe)for(let t of de.lib??[])vt(R.default.join(xe,t))||K(R.default.join(xe,t),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let Le=e.default.createProgram([...u.keys()].filter(
t=>t.endsWith(".ts")),de,be),O=Le.getTypeChecker(),I=new pn(O,Ie,void 0,void 0,Le.getSourceFiles().filter(t=>!t.isDeclarationFile&&!_(Qe,t.fileName))),Ut=R.default.
join(a,"angular"),Xn=(0,ue.publicAngularEntries)(f.config).map(t=>R.default.join(Ut,t)),Po=new Set(Xn.map(Me)),ei=t=>t.text.startsWith(".")&&_(Ut,R.default.resolve(
R.default.dirname(t.getSourceFile().fileName),t.text))||(O.getSymbolAtLocation(t)?.declarations?.some(n=>_(Ut,R.default.resolve(n.getSourceFile().fileName)))??!1),
ti=e.default.createModuleResolutionCache(r,be.getCanonicalFileName,de);function ni(t,n){return ii(t.text,n,t)}function ii(t,n,s){return hn(t,n,s)?.resolvedFileName}
function hn(t,n,s){return e.default.resolveModuleName(t,n.fileName,de,be,ti,void 0,e.default.getModeForUsageLocation(n,s,de)).resolvedModule}let wt;function Do(){
if(wt)return wt;wt=new Map;for(let t of Xn){if(!vt(t))continue;let n=gn(t);if(n===void 0)continue;let s=e.default.createSourceFile(t,n,{languageVersion:e.default.
ScriptTarget.Latest,impliedNodeFormat:e.default.getImpliedNodeFormatForFile(t,ti.getPackageJsonInfoCache(),be,de)},!0),o=new Map;for(let p of s.statements){if(!e.default.
isExportDeclaration(p)||!p.moduleSpecifier||!e.default.isStringLiteralLike(p.moduleSpecifier)||!p.exportClause||!e.default.isNamedExports(p.exportClause))continue;
let d=ni(p.moduleSpecifier,s);if(!d)continue;let y=Me(d),m=o.get(y);m||(m=new Set,o.set(y,m));for(let x of p.exportClause.elements)(!x.propertyName||x.propertyName.
text===x.name.text)&&m.add(x.name.text)}wt.set(t,o)}return wt}function No(t){function n(p){if(!/^(motion|motion-dom|framer-motion|animejs|ola|shifty|tweenjs)(?:\/|$)/.
test(p.text))return;let d=hn(p.text,t,p);d&&!d.isExternalLibraryImport||(c++,P(Pe(D(t.fileName,t.text,p.getStart(t)),"unresolved","warning",`Review the direct m\
otion engine reference to '${p.text}'. Angular component approvals do not cover this API.`,"Prefer the generated motion entry. Check dependency approval and red\
uced motion for specialist integrations.",p.getText(t))))}function s(p,d=[]){let y=ni(p,t);if(!y||!_(Ut,y))return;let m=Me(y);if(Po.has(m))return;let x=d.length?
[...Do()].find(([,g])=>d.every(w=>g.get(m)?.has(w))):void 0,T="Use a public API where available, or request a public export for this dependency.";if(x){let g=et(
R.default.dirname(t.fileName),x[0]).replace(/\.ts$/,""),w=g.startsWith(".")?g:"./"+g,b=p.text.endsWith(".js")?[w+".js",w]:[w,w+".js"],k=Me(x[0]),E=b.find(L=>{let C=ii(
L,t,p);return C!==void 0&&Me(C)===k});E&&(T=`Import the same names from '${E}' instead.`)}P(Pe(D(t.fileName,t.text,p.getStart(t)),"generated-internal-import","w\
arning",`Import resolves to internal generated file ${et(r,y)}.`,T,p.getText(t)))}function o(p){if(e.default.isImportDeclaration(p)&&e.default.isStringLiteralLike(
p.moduleSpecifier)){let d=p.importClause?.namedBindings;p.importClause?.isTypeOnly||!p.importClause?.name&&d&&e.default.isNamedImports(d)&&d.elements.length>0&&
d.elements.every(m=>m.isTypeOnly)||n(p.moduleSpecifier),s(p.moduleSpecifier,d&&e.default.isNamedImports(d)&&!p.importClause?.name?d.elements.map(m=>(m.propertyName??
m.name).text):[])}if(e.default.isExportDeclaration(p)&&p.moduleSpecifier&&e.default.isStringLiteralLike(p.moduleSpecifier)){let d=p.exportClause;p.isTypeOnly||d&&
e.default.isNamedExports(d)&&d.elements.length>0&&d.elements.every(m=>m.isTypeOnly)||n(p.moduleSpecifier),s(p.moduleSpecifier,d&&e.default.isNamedExports(d)?d.elements.
map(m=>(m.propertyName??m.name).text):[])}if(e.default.isImportTypeNode(p)&&e.default.isLiteralTypeNode(p.argument)&&e.default.isStringLiteralLike(p.argument.literal)){
let d=p.qualifier;for(;d&&e.default.isQualifiedName(d);)d=d.left;s(p.argument.literal,d?[d.text]:[])}e.default.isCallExpression(p)&&p.expression.kind===e.default.
SyntaxKind.ImportKeyword&&p.arguments[0]&&e.default.isStringLiteralLike(p.arguments[0])&&(n(p.arguments[0]),s(p.arguments[0])),e.default.isImportEqualsDeclaration(
p)&&e.default.isExternalModuleReference(p.moduleReference)&&p.moduleReference.expression&&e.default.isStringLiteralLike(p.moduleReference.expression)&&(p.isTypeOnly||
n(p.moduleReference.expression),s(p.moduleReference.expression)),e.default.forEachChild(p,o)}o(t)}for(let t of Le.getSourceFiles())st(t.fileName)&&No(t);function oi(t){
let n=I.evaluate(t.right);return[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.SyntaxKind.AmpersandAmpersandEqualsToken,e.default.
SyntaxKind.QuestionQuestionEqualsToken].includes(t.operatorToken.kind)?n:t.operatorToken.kind===e.default.SyntaxKind.PlusEqualsToken?Gn({values:[],dynamic:!0},n):
{values:[],dynamic:!0}}function si(t){if(ho(t)){let n;return{target:t.left,value:()=>n??=oi(t)}}if(as(t))return{target:t.operand,value:()=>({values:[],dynamic:!0})}}
function ai(t,n){let s=ie(n.name),o=t.arguments.length?I.evaluate(t.arguments[0]):{values:s===void 0?[]:[s],dynamic:s===void 0},p=fe(o.values);return{values:p.filter(
d=>typeof d=="string").map(d=>/^attr\.(style|class|id)$/.exec(d)?.[1]??d),dynamic:o.dynamic||p.some(d=>typeof d!="string")}}for(let t of Le.getSyntacticDiagnostics())
t.file&&st(t.file.fileName)&&K(t.file.fileName,"parse-error",e.default.flattenDiagnosticMessageText(t.messageText,`
`),t.file.text,t.start??0);let Et=[],Ze=t=>Fe.some(n=>_(n,t))||_(r,t)&&R.default.relative(r,t).split(R.default.sep).includes("node_modules"),ri={...de,paths:void 0,
baseUrl:void 0},Io=e.default.createModuleResolutionCache(r,be.getCanonicalFileName,ri),yn=new Map,Tt=t=>t&&t.flags&e.default.SymbolFlags.Alias?O.getAliasedSymbol(
t):t;function Vo(t,n){let s=yn.get(t);if(s!==void 0)return s;if(yn.set(t,!1),t.text.startsWith(".")||R.default.isAbsolute(t.text)||!n.declarations?.some(x=>e.default.
isSourceFile(x)&&Ze(x.fileName)))return!1;let o=t.getSourceFile(),p=hn(t.text,o,t);if(!p||!Ze(p.resolvedFileName))return!1;let d=de.paths||de.baseUrl?e.default.
resolveModuleName(t.text,o.fileName,ri,be,Io,void 0,Le.getModeForUsageLocation(o,t)).resolvedModule:p,y=d?.packageId?.name,m=!!d?.isExternalLibraryImport&&d.resolvedFileName===
p.resolvedFileName&&!!y&&(t.text===y||t.text.startsWith(y+"/"));return yn.set(t,m),m}function at(t,n,s,o){if(!e.default.isStringLiteralLike(t)||o.has(t))return[];
let p=O.getSymbolAtLocation(t);if(!p||Tt(O.getExportsOfModule(p).find(T=>T.name===n))!==s)return[];if(Vo(t,p))return[{surface:{specifier:t,module:p},export:n}];
let d=new Set(o).add(t),y=[],m=[],x=!1;for(let T of p.declarations??[])if(e.default.isSourceFile(T))for(let g of T.statements){if(n==="default"&&e.default.isExportAssignment(
g)&&!g.isExportEquals){x=!0,y.push(...li(dn(g.expression),s,d));continue}if(!(!e.default.isExportDeclaration(g)||g.isTypeOnly)&&(!g.exportClause&&g.moduleSpecifier&&
n!=="default"&&m.push(g.moduleSpecifier),!(!g.exportClause||!e.default.isNamedExports(g.exportClause))))for(let w of g.exportClause.elements)w.name.text===n&&(x=
!0,!w.isTypeOnly&&(g.moduleSpecifier?y.push(...at(g.moduleSpecifier,(w.propertyName??w.name).text,s,d)):y.push(...ui(O.getExportSpecifierLocalTargetSymbol(w),s,
d))))}return x?y:m.flatMap(T=>at(T,n,s,d))}function ui(t,n,s){let o=[];for(let p of t?.declarations??[])e.default.isImportSpecifier(p)&&!p.isTypeOnly&&!p.parent.
parent.isTypeOnly?o.push(...at(p.parent.parent.parent.moduleSpecifier,(p.propertyName??p.name).text,n,s)):e.default.isImportClause(p)&&!p.isTypeOnly&&o.push(...at(
p.parent.moduleSpecifier,"default",n,s));return o}function li(t,n,s=new Set){let o=e.default.isPropertyAccessExpression(t)?t.expression:e.default.isQualifiedName(
t)?t.left:void 0;if(!o){let m=e.default.isIdentifier(t)?I.symbol(t):O.getSymbolAtLocation(t);return ui(m,n,s)}let p=e.default.isPropertyAccessExpression(t)?t.name.
text:t.right.text,d=O.getSymbolAtLocation(o),y=new Set;for(;d&&!y.has(d);){y.add(d);for(let m of d.declarations??[]){if(e.default.isNamespaceImport(m)&&!m.parent.
isTypeOnly)return at(m.parent.parent.moduleSpecifier,p,n,s);if(e.default.isNamespaceExport(m)&&m.parent.moduleSpecifier&&!m.parent.isTypeOnly)return at(m.parent.
moduleSpecifier,p,n,s)}d=d.flags&e.default.SymbolFlags.Alias?O.getImmediateAliasedSymbol(d):void 0}return[]}let Ro=t=>i.approved_components.some(n=>n.module===t.
module&&n.export===t.export),Kt=new Z.DomElementSchemaRegistry;for(let t of Le.getSourceFiles())for(let n of Ft(t)){let s=$e(n,O),o,p=s?.kind;if(s){let w=je(s.expression,
I),b=w?.get("selector");o=re(I.evaluate(b))[0],s.kind==="component"&&w&&(!b||o==="")&&(o=Kt.getDefaultComponentElementName())}if(!o)for(let w of n.members){if(!e.default.
isPropertyDeclaration(w)||!w.type||!e.default.isTypeReferenceNode(w.type))continue;let b=ie(w.name);if(b!=="\u0275cmp"&&b!=="\u0275dir")continue;p=b==="\u0275cmp"?
"component":"directive";let k=w.type.typeArguments?.[1];k&&e.default.isLiteralTypeNode(k)&&e.default.isStringLiteral(k.literal)&&(o=k.literal.text)}if(!o||!p)continue;
let d=_(a,t.fileName)||f.policy.generated_components.some(w=>w.name===n.name?.text&&w.selector===o&&Me(t.fileName)===Me(R.default.resolve(r,w.file))),y=Ze(t.fileName)&&
/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(t.fileName.replaceAll("\\","/")),m=!!s&&!t.isDeclarationFile&&!Ze(t.fileName)&&St(t.fileName)&&!R.default.
relative(r,t.fileName).split(R.default.sep).some(w=>yt.has(w.toLowerCase()))&&_n.some(w=>_(w,t.fileName)),x=d?"generated":y?"angular":m?"application":Ze(t.fileName)?
"external":"unknown",T=st(t.fileName)?"inside":m?"outside":"not-applicable",g=x==="application"&&T==="outside"?i.unchecked_local_components??"error":x==="genera\
ted"||x==="angular"||x==="application"?"allow":"error";Et.push({file:t.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:p,node:n,ownership:x,inspection:T,
usage:g})}for(let t of f.policy.generated_components)Et.some(n=>n.ownership==="generated"&&Me(n.file)===Me(R.default.resolve(r,t.file))&&n.selector===t.selector&&
n.name===t.name)||Et.push({...t,ownership:"generated",inspection:"not-applicable",usage:"allow"});function ci(t){return it(t).some(n=>e.default.isCallExpression(
n.expression)&&Te(n.expression.expression,t.getSourceFile(),O)==="Pipe")?!0:t.members.some(n=>{if(!e.default.isPropertyDeclaration(n)||ie(n.name)!=="\u0275pipe"||
!n.type||!e.default.isTypeReferenceNode(n.type))return!1;let s=n.type.typeName;if(e.default.isIdentifier(s))return Te(s,t.getSourceFile(),O)==="\u0275\u0275PipeDeclaratio\
n";if(e.default.isQualifiedName(s)&&e.default.isIdentifier(s.left)){for(let o of t.getSourceFile().statements)if(e.default.isImportDeclaration(o)&&e.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&e.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===s.left.text&&s.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let di=new Map(Et.filter(t=>t.node).map(t=>[t.node,t]));
function Fn(t){for(let n of it(t)){let s=n.expression;if(e.default.isCallExpression(s)&&Te(s.expression,t.getSourceFile(),O)==="NgModule")return s}}function pi(t){
if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t)||e.default.isNonNullExpression(t))return t.expression;
if(!e.default.isCallExpression(t)||t.arguments.length!==1||Te(t.expression,t.getSourceFile(),O)!=="forwardRef")return;let n=dn(t.arguments[0]);if(!e.default.isArrowFunction(
n)&&!e.default.isFunctionExpression(n))return;if(!e.default.isBlock(n.body))return n.body;let[s]=n.body.statements;if(n.body.statements.length===1&&e.default.isReturnStatement(
s))return s.expression}function fi(t){if(t){if(e.default.isVariableDeclaration(t))return t.initializer;if(e.default.isExportAssignment(t)&&!t.isExportEquals)return t.
expression}}function Ke(t,n,s=new Set,o=[],p=!1){if(s.has(t)){p&&(n.incompleteModule=!0);return}let d=new Set(s).add(t);if(e.default.isArrayLiteralExpression(t)||
e.default.isTupleTypeNode(t)){for(let L of t.elements)Ke(e.default.isSpreadElement(L)?L.expression:L,n,d,o,p);return}let y=pi(t);if(y){Ke(y,n,d,o,p);return}if(p&&
e.default.isCallExpression(t)&&e.default.isPropertyAccessExpression(t.expression)){let L=t.expression.expression,C=Tt(O.getSymbolAtLocation(L)),N=O.getTypeAtLocation(
t).getProperty("ngModule"),U=N&&O.getTypeOfSymbolAtLocation(N,t).getConstructSignatures();if(C&&U?.length===1&&U[0].getReturnType().getSymbol()===C){Ke(L,n,d,o,
p);return}}if(t.kind===e.default.SyntaxKind.NeverKeyword)return;let m=e.default.isTypeQueryNode(t)?t.exprName:e.default.isTypeReferenceNode(t)?t.typeName:t,x=Tt(
e.default.isIdentifier(m)||e.default.isPropertyAccessExpression(m)?I.symbol(m):O.getSymbolAtLocation(m)),T=x?.valueDeclaration??x?.declarations?.[0],g=fi(T);if(g){
Ke(g,n,d,o,p);return}if(!x||!T||!e.default.isClassDeclaration(T)){p&&(n.incompleteModule=!0);return}let w=di.get(T),b=Ze(T.getSourceFile().fileName)?li(m,x):[];
if(w){let L=n.declarations.get(w)??[];for(let C of b)L.push({module:C.surface.specifier.text,export:C.export});for(let C of o)for(let N of O.getExportsOfModule(
C.module))Tt(N)===x&&L.push({module:C.specifier.text,export:N.name});n.declarations.set(w,L);return}let k=[...o,...b.map(L=>L.surface)];for(let L of T.members)if(e.default.
isPropertyDeclaration(L)&&ie(L.name)==="\u0275mod"&&L.type&&e.default.isTypeReferenceNode(L.type)){let C=L.type.typeArguments?.[3];C?Ke(C,n,d,k,p):p&&(n.incompleteModule=
!0);return}let E=Fn(T);if(E){let L=E.arguments[0];if(!L)return;let C=je(L,I),N=C?.get("exports");N?Ke(N,n,d,k,!0):C||(n.incompleteModule=!0);return}p&&!ci(T)&&(n.
incompleteModule=!0)}let mi=()=>({declarations:new Map,incompleteModule:!1}),gi=new Map;for(let t of Le.getSourceFiles())if(!(t.isDeclarationFile||Ze(t.fileName)))
for(let n of Ft(t)){let s=Fn(n)?.arguments[0],o=s&&je(s,I),p=o?.get("declarations");if(!p)continue;let d=mi();Ke(p,d,void 0,void 0,!0);let y=[...d.declarations.
keys()],m=o?.get("imports");m&&Ke(m,d,void 0,void 0,!0);for(let x of y)x.node&&gi.set(x.node,d)}let hi=new Map;function yi(t,n){let s=hi.get(t);if(s)return s;let o=n?.
get("imports"),p=gi.get(t),d=p??mi();o&&!p&&Ke(o,d);let y=di.get(t);!p&&y?.kind==="component"&&d.declarations.set(y,[]);let m=n?.get("standalone");return!p&&m&&
I.evaluate(m).values.includes(!1)&&(d.incompleteModule=!0),hi.set(t,d),d}let Fi=new Z.SelectorMatcher,bi=new Map;for(let t of Et)try{let n=Z.CssSelector.parse(t.
selector);Fi.addSelectables(n,t),t.node&&bi.set(t.node,n)}catch{st(t.file)&&K(t.file,"parse-error",`Invalid Angular selector ${t.selector}.`)}let bn="Check the \
template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function Si(t,n,s=!1){let o=(0,Z.createCssSelectorFromNode)(
t),p=new Set,d=!1;return Fi.match(o,(y,m)=>{m.kind==="directive"&&m.ownership==="angular"&&y.element&&y.element===o.element&&n?.declarations.get(m)?.some(x=>/^@angular\/(core|common|forms|router)$/.
test(x.module))&&(d=!0),(n?.declarations.has(m)||!m.node||s&&(m.inspection==="inside"||m.ownership!=="application"))&&p.add(m)}),{matches:p,angularElement:d}}let zt=new Set,
vi=new Set,Be=new Set,qt=new Map,Sn=new Map,vn=new Set,xn=new Set,xi=new Map;function me(t,n,s,o,p){K(t,"unresolved",o,n,s,"warning",p)}function pe(t,n,s,o,p="",d=S,y=Be){
let m=new Set,x=new Set(Ne(t)),T=!!t.fragments,g={...d,separateLiteralValues:d.separateLiteralValues||!!(t.dynamic&&t.fragments),emit:b=>{let k=b;if(T){let L=/Concrete value (.+?) in /.
exec(b.message)?.[1]??"",C=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(L);(b.rule==="parse-error"||b.rule==="literal-token"&&!C||b.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(b.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(b.source)))&&(k={...b,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+b.message})}if(t.fragments){let L=b.source.slice(
b.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(b.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(L))){let N=s.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(b.source)?.[0]||n,U=k.rule==="literal-token"?/Concrete value (.+?) in /.exec(k.message)?.[1]:void 0,
z=U?`${N}:(dynamic expression; fixed ${U})`:`${N}:(dynamic expression)`;k={...k,source:d===S?`${o.text.slice(o.offset).split(`
`)[0]} :: ${z}`:z}}}let E=`${k.file}:${k.line}:${k.column}:${k.rule}:${k.message}:${k.source}`;t.dynamic&&T&&k.rule==="unresolved"||m.has(E)||(m.add(E),d.emit(k))}};
for(let b of t.values)if(T=!!t.fragments&&!x.has(b),!(b===ce||b===null||b===void 0||typeof b=="boolean")&&!(T&&typeof b=="string"&&bo.test(b))){if(Array.isArray(
b)){T=!1,pe(Hn.get(b)??{values:b,dynamic:!1,fragments:t.fragments,completeValues:x.has(b)?b:void 0},n,s,o,p,g,y);continue}if(typeof b=="object"){T=!1;for(let[k,
E]of Object.entries(b)){if(n==="class"){We(E)&&(0,ae.checkClasses)(k,o,g,y);continue}pe(Wt(E),"style",k,o,"",g,y)}}else n==="class"?(0,ae.checkClasses)(String(b),
o,g,y):n==="css"?(0,ae.checkCSS)(String(b),o,g):(0,ae.checkStyle)(s.replace(/^--%NS%/,"--"),String(b)+p,o,g)}let w=n==="class"&&t.classDomain&&lo(t.classDomain,
{utilities:d.utilities,resolveComputed:b=>I.computedCallBody(b),isTrustedInputRead:b=>I.trustedInputRead(b),intrinsicRegExpTestIntact:I.classGuardIntact()});t.dynamic&&
!w&&d.emit(Pe(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function Oe(t){for(;e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t);)t=t.expression;return t}function Mo(t,n){c++;let s=new Map([["duration","animation-dur\
ation"],["delay","animation-delay"],["endDelay","animation-delay"],["easing","animation-timing-function"]]),o=!1;function p(b,k){let E=s.get(b);if(E){o||=k.dynamic;
for(let L of Ne(k))L==null||b==="duration"&&L==="auto"||(typeof L=="number"&&b!=="easing"?(0,ae.checkStyle)(E,L+"ms",n,S):typeof L=="string"?(0,ae.checkStyle)(E,
L,n,S):o=!0)}}function d(){return new Map([...s.keys()].map(b=>[b,{definite:!1,value:{values:[],dynamic:!0}}]))}function y(b){let k=new Map;for(let E of s.keys()){
let L=b.flatMap(C=>C.get(E)??[]);L.length&&k.set(E,{definite:L.length===b.length&&L.every(C=>C.definite),value:De(L.map(C=>C.value))})}return k}function m(b,k){
for(let[E,L]of k){let C=b.get(E);b.set(E,!C||L.definite?L:{definite:C.definite,value:De([C.value,L.value])})}}function x(b){for(;!e.default.isStatement(b);){if(e.default.
isFunctionLike(b)||e.default.isSourceFile(b))return;b=b.parent}return b}function T(b,k,E){let L=x(k),C=L&&x(b)?.parent===L.parent&&(e.default.isBlock(L.parent)||
e.default.isSourceFile(L.parent))?L.parent:void 0,N=new Map,U=new Set;function z(q,M){return U.size>=128||U.has(q)||I.exported(q)?!1:(U.add(q),I.references(q).every(
$=>{let V=I.accessUse($),H=x(V),j=!!L&&!!C&&H?.parent===C;if(j&&H.pos>=L.end)return!0;let A=Oe(V);if(I.written(V)){let ve=V.parent,qe=se(A,O);if(!M||!j||H.end>L.
pos||!e.default.isExpressionStatement(H)||!e.default.isBinaryExpression(ve)||ve.operatorToken.kind!==e.default.SyntaxKind.EqualsToken||Oe(H.expression)!==ve||!qe?.
name||Oe(qe.receiver)!==$)return!1;let Ye=N.get(qe.name);return(!Ye||Ye.pos<ve.right.pos)&&N.set(qe.name,ve.right),!0}if(e.default.isPropertyAccessExpression(A)||
e.default.isElementAccessExpression(A))return!(e.default.isCallExpression(V.parent)&&V.parent.expression===V);for(;e.default.isConditionalExpression(V.parent)&&
V.parent.condition!==V;)V=I.accessUse(V.parent);let G=V.parent;if(e.default.isSpreadAssignment(G))return!0;if(e.default.isVariableDeclaration(G)&&e.default.isIdentifier(
G.name)&&G.initializer===V&&e.default.isVariableDeclarationList(G.parent)&&G.parent.flags&e.default.NodeFlags.Const)return z(G,M&&Oe(V)===$);if(!e.default.isCallExpression(
G)||G.arguments[1]!==V)return!1;let he=se(Oe(G.expression),O);return he?.name==="animate"&&Se(he.receiver)}))}if(!z(b,!0))return d();let Q=b.initializer&&Oe(b.initializer);
if(N.size&&(!Q||!e.default.isObjectLiteralExpression(Q)||Q.properties.some(q=>e.default.isGetAccessorDeclaration(q)||e.default.isSetAccessorDeclaration(q))))return d();
for(let[q,M]of N)s.has(q)&&E.set(q,{definite:!0,value:I.evaluate(M)});return E}let g=128;function w(b,k=!1,E=b){if(--g<0)return d();if(b=Oe(b),e.default.isIdentifier(
b)){let N=I.symbol(b);N&&N.flags&e.default.SymbolFlags.Alias&&(N=O.getAliasedSymbol(N));let U=N?.valueDeclaration;if(U&&e.default.isVariableDeclaration(U)&&U.initializer&&
e.default.isVariableDeclarationList(U.parent)&&!(O.getTypeAtLocation(b).flags&e.default.TypeFlags.NumberLike)){if(!(U.parent.flags&e.default.NodeFlags.Const))return d();
let z=Oe(U.initializer);return e.default.isIdentifier(z)?w(z,k,E):T(U,E,w(z,k,E))}}if(e.default.isConditionalExpression(b)){let N=I.evaluate(b.condition),U=fe(N.
values),z=[];return(N.dynamic||U.some(Boolean))&&z.push(w(b.whenTrue,k,E)),(N.dynamic||U.some(Q=>!Q))&&z.push(w(b.whenFalse,k,E)),y(z)}if(e.default.isObjectLiteralExpression(
b)){let N=new Map;for(let U of b.properties){if(e.default.isSpreadAssignment(U)){m(N,w(U.expression,!0));continue}let z=e.default.isComputedPropertyName(U.name)?
Ae(U.name.expression,O):ie(U.name);z===void 0?m(N,d()):s.has(z)&&N.set(z,{definite:!0,value:I.evaluate(e.default.isPropertyAssignment(U)?U.initializer:e.default.
isShorthandPropertyAssignment(U)?U.name:void 0)})}return N}let L=I.evaluate(b),C=Ne(L).map(N=>{let U=new Map;if(N&&typeof N=="object"&&!Array.isArray(N))for(let z of s.
keys())Object.hasOwn(N,z)&&U.set(z,{definite:!0,value:Wt(N[z])});else k||U.set("duration",{definite:!0,value:Wt(N)});return U});return L.dynamic&&C.push(d()),y(
C)}for(let[b,k]of w(t))p(b,k.value);o&&P(Pe(n,"unresolved","warning","Cannot fully resolve Element.animate timing. Known literal branches were inspected.","Chec\
k the timing against the active motion tokens and the reduced-motion preference."))}function Ve(t,n,s=0){if(!t||s>40)return{values:[],dynamic:!0};let o=p=>Ve(p,
n,s+1);switch(Fo.get(t.constructor)){case"ASTWithSource":return o(t.ast);case"PrefixNot":{let p=o(t.expression);return{values:fe(p.values).filter(d=>d!==ce).map(
d=>!d),dynamic:p.dynamic}}case"LiteralPrimitive":return{values:[t.value],dynamic:!1};case"LiteralArray":{let p=t.expressions.map(o),d=p.flatMap(y=>y.values);return Hn.
set(d,De(p)),{values:[d],dynamic:p.some(y=>y.dynamic),fragments:p.some(y=>y.fragments)}}case"LiteralMap":{let p={},d=!1,y=!1;return t.keys.forEach((m,x)=>{let T=o(
t.values[x]);p[m.key]=xo(T),d||=T.dynamic,y||=!!T.fragments}),{values:[p],dynamic:d,fragments:y}}case"Conditional":return wo(o(t.condition),()=>o(t.trueExp),()=>o(
t.falseExp));case"Call":{let p=t.receiver;if(p instanceof Z.PropertyRead&&(p.receiver instanceof Z.ImplicitReceiver||p.receiver instanceof Z.ThisReceiver)){let d=n.
get(p.name);if(d&&e.default.isPropertyDeclaration(d.parent)&&!t.args.length)return I.computedMemberValue(d.parent);if(d&&e.default.isMethodDeclaration(d.parent))
return I.methodValue(d.parent,t.args.map(o))}return{values:[],dynamic:!0}}case"Binary":{let p=o(t.left);if(["||","??","&&"].includes(t.operation))return cn(p,()=>o(
t.right),t.operation);let d=o(t.right);return t.operation==="+"?Gn(p,d):{values:[],dynamic:!0}}case"PropertyRead":if((t.receiver instanceof Z.ImplicitReceiver||
t.receiver instanceof Z.ThisReceiver)&&n.has(t.name)){let p=n.get(t.name);return e.default.isPropertyDeclaration(p.parent)?I.declarationValue(p.parent):I.evaluate(
p)}return{values:[],dynamic:!0};case"Interpolation":{let p=t.expressions.map(o);return{values:[...t.strings.filter(d=>d.trim()),...p.flatMap(d=>d.values)],dynamic:!0,
fragments:!0}}default:return{values:[],dynamic:!0}}}function kt(t,n,s=new Set){if(s.has(t))return;if(s.add(t),e.default.isStringLiteralLike(t))return t.text===n?
t:void 0;if(e.default.isArrayLiteralExpression(t))for(let d of t.elements){let y=kt(e.default.isSpreadElement(d)?d.expression:d,n,s);if(y)return y}if(e.default.
isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return kt(t.expression,n,s);let o=I.symbol(t);o&&o.flags&e.default.
SymbolFlags.Alias&&(o=O.getAliasedSymbol(o));let p=o?.valueDeclaration;if(p&&e.default.isVariableDeclaration(p)&&p.initializer)return kt(p.initializer,n,s)}function wi(t){
let n=t.getText().slice(1,-1),s=[],o=0;for(;o<n.length;){let d=o;if(n[o]!=="\\"){s.push(d),o+=n[o]==="\r"&&n[o+1]===`
`?2:1;continue}o++;let y=n[o++];if(y===`
`||y==="\r"){y==="\r"&&n[o]===`
`&&o++;continue}if(y==="x")o+=2;else if(y==="u")if(n[o]==="{"){let m=n.indexOf("}",o),x=Number.parseInt(n.slice(o+1,m),16);o=m<0?n.length:m+1,x>65535&&s.push(d)}else
o+=4;s.push(d)}let p=t.getStart()+1;return d=>p+(s[d]??n.length)}function Je(t,n=new Set){if(n.has(t))return[];if(n=new Set(n).add(t),e.default.isArrayLiteralExpression(
t))return t.elements.flatMap(d=>Je(e.default.isSpreadElement(d)?d.expression:d,n));if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.
isSatisfiesExpression(t))return Je(t.expression,n);let s=I.symbol(t);s&&s.flags&e.default.SymbolFlags.Alias&&(s=O.getAliasedSymbol(s));let o=s?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer)return Je(o.initializer,n);if(e.default.isBinaryExpression(t)&&t.operatorToken.kind===e.default.SyntaxKind.
PlusToken){let d=[...Je(t.left,n),...Je(t.right,n)];if(d.length&&d.every(y=>{if(y.fragments)return!1;try{return nt.default.parse(y.value),!0}catch{return!1}}))return d}
let p=I.evaluate(t);return re(p).map(d=>({value:d,expression:t,fragments:p.fragments}))}let Ei=new Set,wn=new Map;async function En(t){if(st(t))return!0;if(wn.has(
t))return wn.get(t);let s=await te(t)!==void 0;return wn.set(t,s),s&&zt.add(t),s}function Oo(t,n){let s=t.node;if(!s)return t.kind==="component";let o=$e(s,O),p=o?
je(o.expression,I)?.get("inputs"):void 0;if(p&&re(I.evaluate(p)).some(d=>d.split(":").at(-1)?.trim()===n))return!0;for(let d of s.members){if(e.default.isPropertyDeclaration(
d)&&["\u0275cmp","\u0275dir"].includes(ie(d.name)??"")&&d.type&&e.default.isTypeReferenceNode(d.type)){let y=d.type.typeArguments?.[3];if(y&&e.default.isTypeLiteralNode(
y)){for(let m of y.members)if(e.default.isPropertySignature(m)&&m.type&&(e.default.isLiteralTypeNode(m.type)&&e.default.isStringLiteral(m.type.literal)&&m.type.
literal.text===n||e.default.isTypeLiteralNode(m.type)&&m.type.members.some(x=>e.default.isPropertySignature(x)&&ie(x.name)==="alias"&&x.type&&e.default.isLiteralTypeNode(
x.type)&&e.default.isStringLiteral(x.type.literal)&&x.type.literal.text===n)))return!0}}for(let y of it(d)){let m=e.default.isCallExpression(y.expression)?y.expression:
void 0;if(Te(m?.expression??y.expression,s.getSourceFile(),O)!=="Input")continue;if(((m?I.evaluate(m.arguments[0]).values:[]).flatMap(g=>typeof g=="string"?[g]:
g&&typeof g=="object"&&!Array.isArray(g)&&typeof g.alias=="string"?[g.alias]:[])[0]??ie(d.name))===n)return!0}if(e.default.isPropertyDeclaration(d)&&d.initializer&&
e.default.isCallExpression(d.initializer)){let y=d.initializer.expression;if(Te(y,s.getSourceFile(),O)==="input"||e.default.isPropertyAccessExpression(y)&&y.name.
text==="required"&&Te(y.expression,s.getSourceFile(),O)==="input"){let x=d.initializer.arguments.at(-1);if(((x?I.evaluate(x).values.flatMap(g=>g&&typeof g=="obj\
ect"&&!Array.isArray(g)&&typeof g.alias=="string"?[g.alias]:[]):[])[0]??ie(d.name))===n)return!0}}}return!1}let Ti=new Map;function $t(t,n,s,o,p=new Map,d,y,m=Be,x,T=!1){
let g=(0,Z.parseTemplate)(s,et(r,t),{preserveWhitespaces:!1});if(c++,g.errors?.length){for(let E of g.errors)K(t,"parse-error",E.msg,n,y?y(E.span.start.offset):
o+E.span.start.offset);return}B?.template(g.nodes,Y(t,n,s,y??(E=>o+E),["Angular message"]),p,(E,L)=>(0,ue.templateOpeningContext)(s.slice(E,L)),O,ei);let w=x?Ti.
get(x)??new Set:new Set;x&&Ti.set(x,w);let b=new Set;function k(E,L){if(!E||typeof E!="object"||b.has(E))return;b.add(E);let C=E.startSourceSpan,N=C?[...L,s.slice(
C.start.offset,C.end.offset)]:L,U=z=>{let Q=z.rule==="unapproved-component"?(0,ue.withBaselineSubject)(z,"Angular declaration",z.message):z;S.emit(Q.severity===
"error"?(0,ue.withBaselineContext)(Q,"Template",...N.map(ue.templateOpeningContext)):Q)};if((E.name||E.tagName)&&E.attributes&&E.inputs){let z=E.name??"ng-templ\
ate",Q=E.name||E.tagName==="ng-template"?E.attributes:[],q=E.name||E.tagName==="ng-template"?E.inputs:[],M=A=>{let G=A.sourceSpan?.start?.offset??E.sourceSpan?.
start?.offset??0;return D(t,n,y?y(G):o+G)},$=s.slice(E.startSourceSpan?.start?.offset??E.sourceSpan.start.offset,E.startSourceSpan?.end?.offset??E.sourceSpan.end.
offset),V={...S,emit:A=>U({...A,source:`${$} :: ${A.source}`})};for(let A of Q)A.name==="stroke-width"&&os(E)||(A.name==="class"&&(0,ae.checkClasses)(A.value,M(
A),V,m),A.name==="style"&&(0,ae.checkCSS)(A.value,M(A),V),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(A.name)||
["width","height"].includes(A.name)&&Kt.hasElement(z,[]))&&(0,ae.checkStyle)(A.name,A.value,M(A),V));let{matches:H,angularElement:j}=T?{matches:new Set,angularElement:!1}:
Si(E,d,!x);if(!T){for(let A of H){c++;let G=$;if(A.ownership==="application"&&A.inspection==="outside"){if(w.has(A))continue;w.add(A);let he=et(r,A.file),ve=A.usage===
"warning"?"warning":"error";U({...Pe(M(E),"unchecked-local-component",ve,`Angular ${A.kind} ${A.name} in ${he} matches ${A.selector}. Its declaration is outside\
 checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(he)} or its directory to checks.source_roots to inspect the component body.`,G),component:{
name:A.name,declaration:he,selector:A.selector,ownership:"application",inspection:"outside",usage:ve}})}else if(A.usage==="error"){let he=d?.declarations.get(A)??
[];if(A.ownership==="external"&&he.some(Ro))continue;let ve=he[0];U(Pe(M(E),"unapproved-component","error",`Unapproved Angular ${A.kind} ${A.name} (${ve?.module??
"unknown module"}:${ve?.export??A.name}) matches ${A.selector}.`,A.ownership==="external"&&ve?"Approve the exported identity and module with a reason, or use a \
generated/local component.":bn,s.slice(E.sourceSpan.start.offset,E.sourceSpan.end.offset)))}}!Kt.hasElement(z,[])&&!["ng-template","ng-content"].includes(z)&&!j&&
![...H].some(A=>A.kind==="component")&&U(Pe(M(E),"unapproved-component","error",`Unknown custom element ${z}; its Angular identity cannot be approved.`,bn,s.slice(
E.sourceSpan.start.offset,E.sourceSpan.end.offset)))}for(let A of q)if(A.type===3)pe(Ve(A.value,p),"style",A.name,M(A),A.unit??"",V,m);else if(A.type===2){let G=Ve(
A.value,p);(G.dynamic||G.values.some(We))&&pe({values:[A.name],dynamic:!1},"class","",M(A),"",V,m)}else A.name==="class"||A.name==="ngClass"?pe(Ve(A.value,p),"c\
lass","",M(A),"",V,m):A.name==="style"||A.name==="ngStyle"?pe(Ve(A.value,p),A.name==="ngStyle"?"style":"css","",M(A),"",V,m):(["width","height"].includes(A.name)&&
Kt.hasElement(z,[])&&(A.type===1||A.type===0&&![...H].some(G=>G.kind==="component"||Oo(G,A.name)))||A.type===1&&["fill","stroke","opacity","font-size","stroke-w\
idth"].includes(A.name))&&pe(Ve(A.value,p),"style",A.name,M(A),"",V,m)}for(let z of["children","branches","cases","nodes"])if(Array.isArray(E[z]))for(let Q of E[z])
k(Q,N);for(let z of["empty","placeholder","loading","error"])E[z]&&k(E[z],N)}for(let E of g.nodes)k(E,[])}async function Tn(t,n){let s=R.default.resolve(R.default.
dirname(t),n);if(_(a,s)||R.default.relative(r,s).split(R.default.sep).some(p=>yt.has(p))){K(t,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await te(s);if(o!==void 0)return zt.add(s),{file:s,text:o}}function kn(t,n=new Set){if(!t)return"scoped";if(n.has(t))return"unknown";if(n=
new Set(n).add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return kn(t.expression,n);if(e.default.
isPropertyAccessExpression(t)&&Te(t.expression,t.getSourceFile(),O)==="ViewEncapsulation"){if(t.name.text==="None")return"global";if(t.name.text==="Emulated")return"\
scoped";if(t.name.text==="ShadowDom")return"shadow"}if(e.default.isNumericLiteral(t))return t.text==="2"?"global":t.text==="3"?"shadow":t.text==="0"?"scoped":"u\
nknown";if(e.default.isIdentifier(t)){let s=O.getSymbolAtLocation(t);s&&s.flags&e.default.SymbolFlags.Alias&&(s=O.getAliasedSymbol(s));let o=s?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer&&e.default.isVariableDeclarationList(o.parent)&&o.parent.flags&e.default.NodeFlags.Const)return kn(o.initializer,
n)}return"unknown"}function Cn(t){let n=new Set;for(;!n.has(t);){if(n.add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t)){t=t.expression;continue}let s=e.default.isIdentifier(t)&&I.symbol(t)?.valueDeclaration;
if(s&&e.default.isVariableDeclaration(s)&&s.initializer){t=s.initializer;continue}break}return t}function ge(t){let n=O.getTypeAtLocation(t);if((n.isUnion()?n.types:
[n]).some(d=>["setProperty","cssText"].some(y=>O.getPropertyOfType(d,y)?.declarations?.some(m=>{let x=m.getSourceFile().fileName;return R.default.basename(x)===
"lib.dom.d.ts"&&Ie.some(T=>_(T,x))}))))return!0;let o=Cn(t);if(o!==t)return ge(o);let p=se(t,O);return p?.name==="style"&&Se(p.receiver)}function Se(t){let n=O.
getTypeAtLocation(t);if((n.isUnion()?n.types:[n]).some(p=>O.getPropertyOfType(p,"setAttribute")?.declarations?.some(d=>{let y=d.getSourceFile().fileName;return R.default.
basename(y)==="lib.dom.d.ts"&&Ie.some(m=>_(m,y))})))return!0;let o=Cn(t);return o!==t&&Se(o)}function ze(t){let n=O.getTypeAtLocation(t);if(n.getSymbol()?.declarations?.
some(p=>p.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(O.typeToString(n)))return!0;let o=O.getSymbolAtLocation(
e.default.isPropertyAccessExpression(t)?t.name:t)?.valueDeclaration;if(o&&(e.default.isParameter(o)||e.default.isPropertyDeclaration(o))&&o.type&&e.default.isTypeReferenceNode(
o.type)&&e.default.isIdentifier(o.type.typeName)){let p=Eo(o.type.typeName,o.getSourceFile());return p?.module==="@angular/core"&&p.export==="Renderer2"}return!1}
function Re(t,n){let s=O.getTypeAtLocation(t);if((s.isUnion()?s.types:[s]).some(d=>{let y=d.getSymbol();return!!y&&(!n||n.includes(y.name))&&!!y.declarations?.some(
m=>R.default.basename(m.getSourceFile().fileName)==="lib.dom.d.ts"&&Ie.some(x=>_(x,m.getSourceFile().fileName)))}))return!0;let p=Cn(t);return p!==t&&Re(p,n)}function ki(t){
if(Se(t)||Re(t,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=O.getTypeAtLocation(
t);return(n.isUnion()?n.types:[n]).some(o=>{let p=o.getSymbol()?.name;return!!p&&p.startsWith("CSS")&&Re(t)})}function An(t,n=new Set){if(n.has(t))return!1;for(n=
new Set(n).add(t);e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isNonNullExpression(t);)t=t.expression;let s=I.symbol(t)?.valueDeclaration;
if(s&&e.default.isVariableDeclaration(s)&&e.default.isVariableDeclarationList(s.parent)&&s.parent.flags&e.default.NodeFlags.Const&&s.initializer)return An(s.initializer,
n);if(!e.default.isCallExpression(t))return!1;let o=se(t.expression,O);if(!o||!Re(o.receiver)||!o.name)return!1;let p=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!t.arguments[p]&&Ae(t.arguments[p],O)==="style"}function Ht(t){let n=I.
symbol(t);return n?.name==="Object"&&!!n.declarations?.some(s=>Ie.some(o=>_(o,s.getSourceFile().fileName)))}function Ct(t){let n=se(t.expression,O);if(n?.name!==
"assign"||!Ht(n.receiver)||!I.nativeIntact("Object")||t.arguments.length<2||!ge(t.arguments[0]))return;let s=[];for(let o of t.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(o))return;for(let p of o.properties){if(!e.default.isPropertyAssignment(p))return;let d=e.default.isComputedPropertyName(p.name)?Ae(p.
name.expression,O):ie(p.name);if(d===void 0)return;s.push({name:d,value:p.initializer})}}return s}let rt=!1,Ce=!1,Ln=new Set,Xe=new Map,Gt=new Set,Ci=new Map,At=new Map,
ut=new Map,_t=new Map,Lt=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),Pt=(t,n)=>{if(!(!t||!n||t.length*
n.length>128))return[...new Map(t.flatMap(s=>n.map(o=>{let p=new Set([...s,...o]);return[[...p].sort().join(" "),p]}))).values()]},Yt=t=>{if(t!==ce){if(typeof t==
"string")return[new Set(t.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(t)){if(ot.has(t)){let n=t.map(Yt);return n.every(s=>!!s)?n.flatMap(s=>s):
void 0}return t.reduce((n,s)=>Pt(n,Yt(s)),[new Set])}return t&&typeof t=="object"?Object.entries(t).reduce((n,[s,o])=>{let p=Wt(o),d=fe(p.values),y=[];return(p.
dynamic||d.some(m=>!We(m)))&&y.push(new Set),(p.dynamic||d.some(We))&&y.push(...Yt(s)),Pt(n,y)},[new Set]):[new Set]}},Dt=(t,n)=>{for(let s of n.selectors)t.selectors.
add(s);for(let s of n.optional)t.optional.add(s);t.classesUnknown||=n.classesUnknown,t.idUnknown||=n.idUnknown,t.classAlternatives=Pt(t.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(t.keyAlternatives=[...new Set([...t.keyAlternatives??[],...n.keyAlternatives])])},Pn=(t,n,s,o=!1)=>{let p=d=>{t.selectors.add(d),t.optional.
add(d)};if(n.startsWith("class.")){(s.dynamic||s.values.some(We))&&p("."+n.slice(6));let d=[];(s.dynamic||s.values.some(y=>!We(y)))&&d.push(new Set),(s.dynamic||
s.values.some(We))&&d.push(new Set(["."+n.slice(6)])),t.classAlternatives=Pt(t.classAlternatives,d)}else if(n==="class"||n==="ngClass"){let d=m=>{if(typeof m=="\
string")for(let x of m.split(/\s+/).filter(Boolean))p("."+x);else if(Array.isArray(m))for(let x of m)d(x);else if(m&&typeof m=="object")for(let[x,T]of Object.entries(
m))We(T)&&d(x)};for(let m of Ne(s))d(m);t.classesUnknown||=!!s.fragments||s.dynamic&&!o;let y=Ne(s).map(Yt);t.classAlternatives=Pt(t.classAlternatives,!s.dynamic&&
!s.fragments&&y.every(m=>!!m)?y.flatMap(m=>m):void 0)}else if(n==="id"){for(let d of Ne(s))(typeof d=="string"||typeof d=="number")&&String(d)&&p("#"+d);t.idUnknown||=
s.dynamic||!!s.fragments}},Qt=new Map,Ai=new Map,He=t=>{let n=Ai.get(t);return n||Ai.set(t,n=Lt()),n},Li=[],lt=new Map,Dn=new Map,Zt=new Set,Pi=new Set,Nt=(t,n,s=!1)=>{
if(Ln.add(t),n||Zt.add(t),n&&s){let o=_t.get(t)??new Set;o.add(n),_t.set(t,o)}},ct=(t,n,s)=>t.set(n,t.has(n)?De([t.get(n),s]):s);S.customPropertyWrites=Ln;let It=(t,n)=>{
t.dynamic&&(S.customPropertyWrites="unknown");for(let s of re(t))s.startsWith("--")&&(Nt(s),n&&!n.fragments&&Xe.set(s,[...Xe.get(s)??[],...re(n)]))},Di=t=>{t.dynamic&&
(S.customPropertyWrites="unknown");for(let n of re(t))try{nt.default.parse(n).walkDecls(s=>{s.prop.startsWith("--")&&(Nt(s.prop),t.fragments||Xe.set(s.prop,[...Xe.
get(s.prop)??[],s.value]))})}catch{S.customPropertyWrites="unknown"}},Ge=t=>{rt=!0,Di(t)},Ni=t=>{let n=t.parent;return!e.default.isVariableDeclaration(n)||!e.default.
isIdentifier(n.name)||I.exported(n)||n.initializer!==t||!e.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&e.default.NodeFlags.Const)?!1:I.references(
n).every(s=>{let o=s.parent;return(e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o))&&o.expression===s||e.default.isCallExpression(
o)&&o.arguments[0]===s&&!!Ct(o)})},Nn=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),Ii=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[t]of u){let s=function(o){
if(e.default.isTypeNode(o))return;let p=se(o,O);if(p&&An(p.receiver)&&I.written(o)&&(Ce=!0,ho(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(p.name??"")?Ge(oi(o.parent)):S.customPropertyWrites="unknown"),p&&ki(p.receiver)){if(O.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.
Unknown)&&(Ce=!0,S.customPropertyWrites="unknown"),I.written(o)){let x=ge(p.receiver)&&p.name!==void 0,T=Se(p.receiver)&&p.name==="style";!x&&!T&&(Ce=!0),Re(p.receiver,
["Attr"])&&(Ce=!0,An(p.receiver)||(S.customPropertyWrites="unknown"))}let y=e.default.isCallExpression(o.parent)&&o.parent.expression===o,m=O.getTypeAtLocation(
o);m.getCallSignatures().length&&!Nn.has(p.name??"")&&!Ii.has(p.name??"")&&(Ce=!0,Re(p.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(S.customPropertyWrites="unknown")),!y&&m.getCallSignatures().length&&Ii.has(p.name??"")&&(S.customPropertyWrites=
"unknown")}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.isCallExpression(o)||e.default.isNewExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&ki(o)){let y=o;for(;(e.default.isParenthesizedExpression(y.parent)||e.default.isAsExpression(y.
parent)||e.default.isNonNullExpression(y.parent))&&y.parent.expression===y;)y=y.parent;let m=y.parent,x=(e.default.isPropertyAccessExpression(m)||e.default.isElementAccessExpression(
m))&&m.expression===y,T=e.default.isCallExpression(m)&&m.arguments.includes(y)&&(()=>{let w=se(m.expression,O),b=I.symbol(m.expression);return w&&Nn.has(w.name??
"")&&Re(w.receiver)||!!b&&Nn.has(b.name)&&!!b.declarations?.some(k=>R.default.basename(k.getSourceFile().fileName)==="lib.dom.d.ts")})(),g=e.default.isCallExpression(
m)&&m.arguments[0]===y&&ge(y)&&!!Ct(m);!x&&!T&&!g&&!Ni(y)&&(Ce=!0,S.customPropertyWrites="unknown")}if(p){let y=!!(O.getTypeAtLocation(p.receiver).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)),m=p.name,x=ge(p.receiver),T=ze(p.receiver),g=Se(p.receiver);if(m&&(["setProperty","removeProperty"].includes(m)&&(x||
y)||["setStyle","removeStyle"].includes(m)&&(T||y)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(m)&&(g||T||y))&&!(e.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(S.customPropertyWrites="\
unknown"),x&&m===void 0&&(S.customPropertyWrites="unknown"),x){let b=p.receiver.parent;(!(e.default.isPropertyAccessExpression(b)||e.default.isElementAccessExpression(
b))||b.expression!==p.receiver)&&(S.customPropertyWrites="unknown")}}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&ge(o)){let y=o;for(;(e.default.isParenthesizedExpression(y.parent)||e.default.isAsExpression(y.
parent)||e.default.isNonNullExpression(y.parent))&&y.parent.expression===y;)y=y.parent;let m=y.parent;!((e.default.isPropertyAccessExpression(m)||e.default.isElementAccessExpression(
m))&&m.expression===y)&&!(e.default.isCallExpression(m)&&m.arguments[0]===y&&Ct(m))&&!Ni(y)&&(S.customPropertyWrites="unknown")}if(e.default.isCallExpression(o)){
let y=se(o.expression,O);if(y){let m=y.name,x=y.receiver;Re(x)&&O.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&(Ce=!0,S.customPropertyWrites=
"unknown");let T=!!(O.getTypeAtLocation(x).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown));if(m&&["setProperty","removeProperty"].includes(m)&&(ge(
x)||T)&&It(I.evaluate(o.arguments[0]),m==="setProperty"&&ge(x)?I.evaluate(o.arguments[1]):void 0),m&&["setStyle","removeStyle"].includes(m)&&(ze(x)||T)&&It(I.evaluate(
o.arguments[1]),m==="setStyle"&&ze(x)?I.evaluate(o.arguments[2]):void 0),m&&["setAttribute","removeAttribute"].includes(m)&&(Se(x)||ze(x)||T)){let g=I.evaluate(
o.arguments[ze(x)?1:0]);g.dynamic?S.customPropertyWrites="unknown":re(g).includes("style")&&(m==="removeAttribute"?rt=!0:Se(x)||ze(x)?Ge(I.evaluate(o.arguments[ze(
x)?2:1])):S.customPropertyWrites="unknown")}if(m&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(m)&&(Se(x)||T)){let g=I.evaluate(o.arguments[m===
"toggleAttribute"?0:1]);g.dynamic?S.customPropertyWrites="unknown":re(g).includes("style")&&(m==="setAttributeNS"?Se(x)?Ge(I.evaluate(o.arguments[2])):S.customPropertyWrites=
"unknown":rt=!0)}if(m&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(m)&&(Se(x)||T)&&(m==="removeAttributeNode"?rt=!0:S.customPropertyWrites=
"unknown"),m&&["insertRule","replaceSync","replace"].includes(m)&&Re(x)&&(Ce=!0,S.customPropertyWrites="unknown",Di(I.evaluate(o.arguments[0]))),m&&Re(x,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(m)&&(Ce=!0,m.startsWith("remove")?rt=!0:S.customPropertyWrites="unk\
nown"),m==="assign"&&Ht(x)&&o.arguments[0]&&Re(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&(Ce=!0,S.customPropertyWrites="unknown"),
m==="assign"&&Ht(x)&&o.arguments[0]&&Se(o.arguments[0])){I.nativeIntact("Object")||(S.customPropertyWrites="unknown");for(let g of o.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(g)){S.customPropertyWrites="unknown";continue}for(let w of g.properties){if(!e.default.isPropertyAssignment(w)){S.customPropertyWrites=
"unknown";continue}let b=e.default.isComputedPropertyName(w.name)?Ae(w.name.expression,O):ie(w.name);b===void 0?S.customPropertyWrites="unknown":b==="style"&&Ge(
I.evaluate(w.initializer))}}}if(m==="assign"&&Ht(x)&&o.arguments[0]&&ge(o.arguments[0])){let g=Ct(o);if(!g)S.customPropertyWrites="unknown";else for(let w of g)
if(w.name==="cssText")Ge(I.evaluate(w.value));else if(w.name.startsWith("--")){Nt(w.name);let b=I.evaluate(w.value);b.fragments||Xe.set(w.name,[...Xe.get(w.name)??
[],...re(b)])}}}}e.default.isDeleteExpression(o)&&e.default.isElementAccessExpression(o.expression)&&ge(o.expression.expression)&&It(I.evaluate(o.expression.argumentExpression));
let d=si(o);if(d){let y=d.target,m=d.value,x=se(y,O);x&&ge(x.receiver)&&x.name?.startsWith("--")&&It({values:[x.name],dynamic:!1},m()),x?.name==="style"&&Se(x.receiver)&&
Ge(m()),x?.name==="cssText"&&ge(x.receiver)&&Ge(m()),e.default.isPropertyAccessExpression(y)&&y.name.text==="cssText"&&(ge(y.expression)||O.getTypeAtLocation(y.
expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&Ge(m()),e.default.isElementAccessExpression(y)&&ge(y.expression)&&It(I.evaluate(y.argumentExpression))}
e.default.forEachChild(o,s)};var Bo=s;if(!t.endsWith(".ts"))continue;let n=Le.getSourceFile(t);n&&s(n)}let Vi=new Set,Vt=!1;function Rt(t,n=new Map,s,o=!1){let p=(0,Z.parseTemplate)(
t,"custom-property-write-coverage");for(let g of p.styles)Vi.add(g);if((p.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(t))&&(Vt=!0),p.errors?.length){S.
customPropertyWrites="unknown";return}let d=new Set,y=s&&$e(s,O),m=y&&je(y.expression,I),x=s?yi(s,m):void 0;!o&&x?.incompleteModule&&(Ce=!0,S.customPropertyWrites=
"unknown");function T(g,w=[],b=!1){if(!g||typeof g!="object"||d.has(g))return;d.add(g);let k=Lt(),E=new Map,L=!1,C=!1,N=!1,U=!1,z=typeof g.name=="string"&&g.name!==
"ng-container"&&g.name!=="ng-template",Q=new Set;typeof g.name=="string"&&Q.add(g.name);let q=(j,A)=>{Nt(j,s,o),ct(E,j,A)},M=j=>{(j.dynamic||j.values.some(A=>typeof A!=
"string"))&&(L=!0,S.customPropertyWrites="unknown");for(let A of re(j))try{nt.default.parse(A).walkDecls(G=>{G.prop.startsWith("--")&&q(G.prop,{values:[G.value],
dynamic:!1})})}catch{L=!0,S.customPropertyWrites="unknown"}};for(let j of z?g.attributes??[]:[]){if(j.name==="style"&&M({values:[j.value],dynamic:!1}),j.name===
"class")for(let A of j.value.split(/\s+/).filter(Boolean))Q.add("."+A);j.name==="id"&&Q.add("#"+j.value)}for(let j of z?g.inputs??[]:[]){if(j.type===2?Pn(k,"cla\
ss."+j.name,Ve(j.value,n)):["class","ngClass","id"].includes(j.name)&&Pn(k,j.name,Ve(j.value,n),Fo.get((j.value.ast??j.value).constructor)==="LiteralMap"),j.type===
3&&j.name.startsWith("--")){let A=Ve(j.value,n);q(j.name.replace(/^--%NS%/,"--"),{...A,values:A.values.map(G=>typeof G=="number"&&j.unit?`${G}${j.unit}`:G)})}else if(j.
name==="style")L=!0,S.customPropertyWrites="unknown",M(Ve(j.value,n));else if(j.name==="ngStyle"){L=!0,S.customPropertyWrites="unknown";let A=Ve(j.value,n);(A.dynamic||
!A.values.length||A.values.some(G=>!G||typeof G!="object"||Array.isArray(G)))&&(L=!0,S.customPropertyWrites="unknown");for(let G of A.values)if(G&&typeof G=="ob\
ject"&&!Array.isArray(G))for(let[he,ve]of Object.entries(G))he.startsWith("--")&&q(he,Wt(ve))}(j.name==="class"||j.name==="ngClass"||j.type===2)&&(N=!0),j.name===
"id"&&(U=!0),C=N||U}let $={selectors:Q,values:E,uncertainStyles:L,uncertainClasses:C,unknownClassNames:N,unknownId:U,ancestors:w,bindings:k,hostDetached:b};if(s){
if(o){Dt(He(s),k);let j=ut.get(s)??new Map;for(let[A,G]of E)ct(j,A,G);ut.set(s,j)}else if(z){let j=At.get(s)??[];j.push($),At.set(s,j)}}if(!o&&s&&g.attributes&&
g.inputs){let j=[...Si(g,x).matches];j.some(G=>G.ownership==="application"&&G.inspection==="outside")&&(Ce=!0,S.customPropertyWrites="unknown",$.uncertainStyles=
$.uncertainClasses=$.unknownClassNames=$.unknownId=!0);let A=j.filter(G=>G.node&&x?.declarations.has(G)&&!(G.ownership==="application"&&G.inspection==="outside"));
z&&A.length&&Li.push({owner:s,subject:$,matches:A,values:E,selectors:Q,state:k})}let V=g.tagName==="ng-template"?[]:z?[...w,$]:w,H=b||g.tagName==="ng-template";
for(let j of["children","branches","cases","nodes"])if(Array.isArray(g[j]))for(let A of g[j])T(A,V,H);for(let j of["empty","placeholder","loading","error"])g[j]&&
T(g[j],V,H)}for(let g of p.nodes)T(g)}let In=new Map,Ri=new Set,Jt=new Set,jo=(t,n)=>{try{(n?$n.default.parse(t):nt.default.parse(t)).walkAtRules("property",s=>{
Jt.add(s.params.trim())})}catch{}},Xt=!1,Mi=(t,n=!1,s=!1)=>{if(s&&Ri.add(t),In.has(t))return;let o=[];try{let p=n?$n.default.parse(t):nt.default.parse(t);n&&p.walkAtRules(
d=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(d.name)&&(Xt=!0)}),p.walkDecls(d=>{if(!d.prop.startsWith("--"))return;/\$|#\{/.
test(d.prop)&&(Xt=!0);let y=d.parent?.type==="rule"?d.parent.selector:void 0,m=!0;for(let T=d.parent?.parent;T&&T.type!=="root";T=T.parent)(T.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(T.name))&&(m=!1);let x=m?y?.split(",").map(T=>T.trim()).filter(T=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(T)&&!!T)??[]:[];x.length||o.push({name:d.prop});
for(let T of x)o.push({name:d.prop,value:d.value,selector:T})}),p.walkAtRules("property",d=>{o.push({name:d.params.trim()}),Jt.add(d.params.trim())})}catch{Xt=!0}
In.set(t,o)},en=new Set,dt=new Set,pt=new Set,Mt=new Set;for(let[t,n]of u){if(!t.endsWith(".ts"))continue;let s=Le.getSourceFile(t);if(s)for(let o of Ft(s)){let p=$e(
o,O);if(!p)continue;Gt.add(o);let d=(w,b)=>{Nt(w,o,!0);let k=ut.get(o)??new Map;ct(k,w,b),ut.set(o,k)};for(let w of o.members)for(let b of it(w)){if(!e.default.
isCallExpression(b.expression))continue;let k=Te(b.expression.expression,s,O);if(k!=="HostBinding"){if(!k&&O.getTypeAtLocation(b.expression.expression).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)){S.customPropertyWrites="unknown";let z=He(o);z.classesUnknown=z.idUnknown=!0}continue}let E=ai(b.expression,w);if(E.
dynamic){S.customPropertyWrites="unknown";let z=He(o);z.classesUnknown=z.idUnknown=!0}let L=e.default.isPropertyDeclaration(w)?I.declarationValue(w):{values:[],
dynamic:!0},C=[...new Set(re(E))],N=He(o),U=[];for(let z of C){let Q=z,q=C.length>1?Lt():N;if(Pn(q,Q,L),U.push(q),Q.startsWith("style.--")){let[M,$]=Q.slice(6).
split(".");d(M,{...L,dynamic:L.dynamic||E.dynamic||C.length>1,values:L.values.map(V=>typeof V=="number"&&$?`${V}${$}`:V)})}else if(Q==="style"){S.customPropertyWrites=
"unknown";for(let M of re(L))try{nt.default.parse(M).walkDecls($=>{$.prop.startsWith("--")&&d($.prop,{values:[$.value],dynamic:!1})})}catch{S.customPropertyWrites=
"unknown"}}}C.length>1&&U.some(z=>z.selectors.size||z.classesUnknown||z.idUnknown)&&(N.keyAlternatives??=[]).push(U)}let y=je(p.expression,I);if(!y){S.customPropertyWrites=
"unknown";continue}let m=new Map;for(let w of o.members){let b=ie(w.name);b&&e.default.isPropertyDeclaration(w)&&w.initializer?m.set(b,w.initializer):b&&e.default.
isMethodDeclaration(w)&&e.default.isIdentifier(w.name)&&m.set(b,w.name)}let x=y.get("template");if(x){let w=I.evaluate(x);w.dynamic&&(S.customPropertyWrites="un\
known");for(let b of re(w))Rt(b,m,o)}let T=y.get("templateUrl");if(T){let w=I.evaluate(T);w.dynamic&&(S.customPropertyWrites="unknown");for(let b of re(w)){let k=await Tn(
t,b);k?(Pi.add(k.file),Rt(k.text,m,o)):S.customPropertyWrites="unknown"}}let g=y.get("host");if(g){let w=I.evaluate(g);if(w.dynamic){S.customPropertyWrites="unk\
nown";let b=He(o);b.classesUnknown=b.idUnknown=!0}for(let b of w.values)if(b&&typeof b=="object"&&!Array.isArray(b))for(let[k,E]of Object.entries(b)){if((k==="c\
lass"||k==="id")&&typeof E!="string"){let L=He(o);k==="class"?L.classesUnknown=!0:L.idUnknown=!0}if((k==="class"||k==="id")&&typeof E=="string"){let L=Qt.get(o)??
new Set;if(k==="class")for(let C of E.split(/\s+/).filter(Boolean))L.add("."+C);else E&&L.add("#"+E);Qt.set(o,L)}k==="style"&&Rt(`<div style="${String(E).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,m,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(k)&&typeof E=="string"&&Rt(`<div ${k}="${E.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,m,o,!0)}}}}for(let[t,n]of u)t.endsWith(".html")&&!Pi.has(t)&&Rt(n);for(let t of Li){let n=new Map;for(let o of t.
matches)for(let p of Qt.get(o.node)??[])t.selectors.add(p);for(let o of t.matches)if(o.kind==="directive")for(let[p,d]of ut.get(o.node)??[])ct(n,p,{...d,dynamic:!0,
classDomain:void 0});let s=Lt();Dt(s,t.state);for(let o of t.matches)Dt(s,He(o.node));Object.assign(t.state,s);for(let o of t.matches){let p=new Map;for(let[y,m]of t.
values)ct(p,y,{...m,dynamic:!0,classDomain:void 0});for(let[y,m]of n)ct(p,y,m);let d=lt.get(o.node)??[];d.push({id:{},values:p,selectors:new Set(t.selectors),state:s,
parent:t.owner,subject:t.subject}),lt.set(o.node,d)}n.size&&Dn.set(t.values,n)}if(rt)for(let t of Ln)Zt.add(t);let Oi=t=>!!t&&!t.dynamic&&t.values.length>0&&fe(
t.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),ft=t=>Ne(
t).filter(n=>typeof n=="string"||typeof n=="number").map(String),Ot=t=>t?fe(t.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!t.
fragments||ft(t).includes(n)||!bo.test(n)):[];for(let t of Gt){let n=[],s={selectors:[":host"],host:!0};for(let[d,y]of ut.get(t)??[])n.push({name:d,selector:":h\
ost",origin:s,values:Ot(y),fragments:y.fragments,wholeValues:ft(y),complete:!Ce&&Oi(y)&&!(lt.get(t)??[]).some(m=>m.values.has(d))&&!Zt.has(d)&&[..._t.get(d)??[]].
every(m=>m===t)});let o=At.get(t)??[],p=new Set(o.flatMap(d=>[...d.selectors]));for(let d of p){let y=o.filter(x=>x.selectors.has(d)||x.uncertainClasses&&(d.startsWith(
".")||d.startsWith("#"))),m=new Set(y.flatMap(x=>[...x.values.keys()]));for(let x of m){let T=!Ce&&y.length>0&&y.every(g=>!g.uncertainStyles&&!g.uncertainClasses&&
Oi(g.values.get(x)))&&!Zt.has(x)&&!_t.get(x)?.size;for(let g of y){let w=g.values.get(x);n.push({name:x,selector:d,values:Ot(w),complete:T,fragments:w?.fragments,
wholeValues:w?ft(w):[],subjectSelectors:[...g.selectors],partialSubject:!0,subjectClassesUnknown:g.unknownClassNames,subjectIdUnknown:g.unknownId,subjectId:g.values,
origin:{subjectId:g.values,selectors:[...g.selectors]}})}}}for(let d of o)for(let y of d.ancestors)for(let[m,x]of[...y.values,...Dn.get(y.values)??[]])for(let T of d.
selectors)n.push({name:m,selector:T,values:Ot(x),fragments:x.fragments,wholeValues:ft(x),complete:!1,subjectSelectors:[...d.selectors],partialSubject:!0,subjectClassesUnknown:d.
unknownClassNames,subjectIdUnknown:d.unknownId,subjectId:d.values,inherited:!0,origin:{subjectId:y.values,selectors:[...y.selectors]}});for(let d of o)for(let[y,
m]of Dn.get(d.values)??[])for(let x of d.selectors)n.push({name:y,selector:x,values:Ot(m),fragments:m.fragments,wholeValues:ft(m),complete:!1,subjectSelectors:[
...d.selectors],subjectId:d.values,origin:{subjectId:d.values,selectors:[...d.selectors]}});Ci.set(t,n)}for(let[t,n]of u){if(!t.endsWith(".ts"))continue;let s=Le.
getSourceFile(t);if(s)for(let o of Ft(s)){let p=$e(o,O);if(p?.kind!=="component")continue;let d=je(p.expression,I),y=kn(d?.get("encapsulation"));(y==="scoped"||
y==="shadow")&&en.add(o),y!=="unknown"&&dt.add(o),y==="shadow"&&pt.add(o),y==="unknown"&&Mt.add(o),y==="unknown"&&me(t,n,d.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let m=new Set;qt.set(o,m);let x=[];Sn.set(o,x);let T=(w,b=!1)=>{x.push(
{css:w,scss:b}),jo(w,b),y==="global"&&Mi(w,b,!0);for(let k of(0,ae.collectLocalClasses)(w,b))m.add(k),y==="global"&&Be.add(k)},g=d?.get("styles");if(oe&&g&&I.evaluate(
g).dynamic&&(Vt=!0),g)for(let w of Je(g))!_(a,w.expression.getSourceFile().fileName)&&await En(w.expression.getSourceFile().fileName)&&T(w.value);for(let w of["\
styleUrl","styleUrls"]){let b=d?.get(w);if(b){oe&&I.evaluate(b).dynamic&&(Vt=!0);for(let k of re(I.evaluate(b))){let E=await Tn(t,k);if(!E){Vt=!0;continue}xi.set(
E.file,E.text),(y==="global"?xn:vn).add(E.file),T(E.text,E.file.endsWith(".scss"))}}}}}for(let[t,n]of u)if(/\.(css|scss)$/.test(t)&&(!vn.has(t)||xn.has(t))){Mi(
n,t.endsWith(".scss"));for(let s of(0,ae.collectLocalClasses)(n,t.endsWith(".scss")))Be.add(s)}for(let t of xn)for(let n of(0,ae.collectLocalClasses)(xi.get(t),
t.endsWith(".scss")))Be.add(n);for(let t of qt.values())for(let n of Be)t.add(n);let tn=oe&&R.default.resolve(r,oe.sourceRoot),Vn=oe&&tn!==void 0?fo(oe,new Map(
[...u].filter(([t])=>/\.(css|scss)$/.test(t)).map(([t,n])=>[et(r,t),n])),[...Vi,...[...Sn.values()].flatMap(t=>t.map(n=>n.css))],S.customPropertyWrites,Jt,!Vt&&
i.source_roots.some(t=>_(R.default.resolve(r,t),tn))):void 0,ji=new Map,Bi=new Map,Wi=(t,n)=>{if(!t.parent)return!0;if(!(t.subject?.hostDetached||Mt.has(t.parent)))
return pt.has(t.parent)?n:(n?Bi:ji).get(t.parent)};for(let t of[!1,!0]){let n=t?Bi:ji,s=!0;for(;s;){s=!1;for(let o of Gt){if(n.has(o))continue;let p=(lt.get(o)??
[]).map(y=>Wi(y,t)),d=p.every(y=>y===!0)?!0:p.every(y=>y===!1)?!1:void 0;d!==void 0&&(n.set(o,d),s=!0)}}}let Ui=new Set,Ki=new WeakMap,nn=(t,n,s)=>{if(n.keyAlternatives?.
length){let x=Ki.get(n.selectors);if(x)return x.flatMap(g=>nn(t,g,s));let T=[{...n,keyAlternatives:void 0}];for(let g of n.keyAlternatives){let w=[],b=!1;for(let k of T)
for(let E of g){if(w.length>=128){b=!0;continue}let L=Lt();Dt(L,k),Dt(L,E),L.keyBranch={},w.push(L)}if(T=w,b&&(S.customPropertyWrites="unknown",!Ui.has(s))){let k=s.
getSourceFile();me(k.fileName,k.text,s.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
Ui.add(s)}}return Ki.set(n.selectors,T),T.flatMap(g=>nn(t,g,s))}let o=[...t],p=new Set([...o,...n.selectors]),d=o.filter(x=>x.startsWith(".")),y=n.classAlternatives?.
map(x=>({classes:new Set([...x,...d]),identity:x})),m=[...p].filter(x=>x.startsWith("#"));return(y?.length?y:[void 0]).flatMap(x=>(m.length>1?m:[void 0]).map(T=>{
let g=[...p].filter(b=>(!x||!b.startsWith(".")||x.classes.has(b))&&(!T||!b.startsWith("#")||b===T)),w=new Set([...n.optional].filter(b=>g.includes(b)));if([...w].
some(b=>b.startsWith(".")))for(let b of g)b.startsWith(".")&&w.add(b);if([...w].some(b=>b.startsWith("#")))for(let b of g)b.startsWith("#")&&w.add(b);return{selectors:g,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...w],classBranch:x?.identity,idBranch:T,keyBranch:n.keyBranch}}))},
mt=new Map;function zi(t,n=[]){let s=mt.get(t);if(s)return s;let o=new Set(Qt.get(t)),p=lt.get(t),d=(bi.get(t)??[new Z.CssSelector]).map(T=>{let g=new Set;T.element&&
g.add(T.element);for(let w of T.classNames)g.add("."+w);for(let w=0;w<T.attrs.length;w+=2)T.attrs[w]==="id"&&T.attrs[w+1]&&g.add("#"+T.attrs[w+1]);return{id:{owner:t,
selector:T},values:new Map,selectors:g,state:He(t)}}),y=128,x=(p?.length?p.every(T=>T.parent===t)?[...d,...p]:p:d).flatMap(T=>{let g=nn([...o,...T.selectors],T.
state,t),w=Math.min(32,Math.floor(y/g.length)),b=T.parent&&T.subject&&n.length<8&&![...n,t].includes(T.parent),k=b?zi(T.parent,[...n,t]):[],E=k.filter(C=>C.depth<
8).slice(0,w),L=!!T.parent&&(!b||E.length<k.length);return y=Math.max(0,y-E.length*g.length),(E.length?E:[void 0]).flatMap(C=>g.map(N=>{let U=C||g.length>1?{application:T.
id,parent:C?.id,variant:N}:T.id,z=Q=>T.subject?.hostDetached||T.parent&&Mt.has(T.parent)?void 0:T.parent&&pt.has(T.parent)?Q:C?Q?C.facts.sharedStyles:C.facts.documentStyles:
Wi(T,Q);return{id:U,owner:t,depth:C?C.depth+1:0,values:T.values,facts:{...N,applicationId:U,host:!0,selectors:[":host",...N.selectors],documentStyles:z(!1),sharedStyles:z(
!0),untrackedSupply:L||!T.subject?.hostDetached&&C?.facts.untrackedSupply},parent:C&&T.subject?{context:C,subject:T.subject}:void 0}}))});return mt.set(t,x),x}for(let t of Gt)
zi(t);let qi=(t,n)=>{let s=t.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(s.filter(o=>o.startsWith("#"))).size<=1&&s.length>0&&s.every(o=>n.selectors.includes(
o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},$i=new Map;function Rn(t){let n=$i.get(t);if(n)return n;let s=new Map;for(let o of At.
get(t.owner)??[]){let p=nn(o.selectors,o.bindings,t.owner);s.set(o.values,p.map(d=>({...d,applicationId:t.id,hostDetached:o.hostDetached,documentStyles:o.hostDetached||
Mt.has(t.owner)?void 0:pt.has(t.owner)?!1:t.facts.documentStyles,sharedStyles:o.hostDetached||Mt.has(t.owner)?void 0:pt.has(t.owner)?!0:t.facts.sharedStyles,subjectId:p.
length>1?{node:o.values,variant:d}:o.values})))}for(let o of At.get(t.owner)??[]){let p=o.ancestors.flatMap(d=>s.get(d.values)??[]);for(let d of s.get(o.values)??
[])d.nativeAncestors=p}return $i.set(t,s),s}let Hi=new Map,Gi=t=>{if(!t.parent)return[];let{context:n,subject:s}=t.parent;return(Rn(n).get(s.values)??[]).filter(
o=>o.keyBranch===t.facts.keyBranch&&(!o.classBranch||!t.facts.classBranch||o.classBranch===t.facts.classBranch)&&(!o.idBranch||!t.facts.idBranch||o.idBranch===t.
facts.idBranch))},Mn=t=>{let n=Hi.get(t);return n||(n=on("",t.owner,en.has(t.owner),[t]),Hi.set(t,n)),n},On=new Map,_i=new Map,Yi=new Map;for(let t of mt.values())
for(let n of t)if(n.parent){let{context:s}=n.parent,o;if(n.facts.supply=p=>(o||(o=Gi(n).map(y=>(0,ae.customPropertyResolver)(Mn(s),y,"incoming"))),{complete:!1,
candidates:o.map(y=>y(p)).flatMap(y=>y.candidates)}),dt.has(n.owner))for(let p of Gi(n)){if(p.sharedStyles!==!0)continue;let d=On.get(p)??[];d.push(n),On.set(p,
d),p.sameHost=y=>({complete:!1,candidates:d.flatMap(m=>{let x=_i.get(m);return x||(x=(0,ae.customPropertyResolver)(Mn(m),m.facts,"own"),_i.set(m,x)),x(y).candidates})})}}
for(let[t,n]of lt)if(dt.has(t)){for(let s of n)if(s.parent&&s.subject)for(let o of mt.get(s.parent)??[])for(let p of Rn(o).get(s.subject.values)??[])On.get(p)?.
some(d=>d.owner===t)||(p.untrackedSupply=!0)}function on(t,n,s=!1,o){let p=[...In].filter(([C])=>C!==t).flatMap(([C,N])=>N.map(U=>({...U,shared:Ri.has(C)}))),d=new Set(
p.map(C=>C.name)),y=Xt||S.customPropertyWrites==="unknown"?"unknown":new Set([...S.customPropertyWrites??[],...d]),m=[],x=[],T=[],g=new Set,w=new Map,b=!n||!s&&
dt.has(n),k=o??(n&&!b?mt.get(n)??[]:[...mt.values()].flat()),E=(C,N)=>!!n&&N.owner===n||(n?C.sharedStyles:C.documentStyles)===!0;for(let C of k){let N=C.id,U=C.
facts,z=Rn(C),Q=E(U,C);if(!Q&&![...z.values()].some(M=>M.some($=>E($,C))))continue;x.push(U),Q&&(!n||C.owner===n)&&g.add(U);let q=s?{applicationId:N,host:!0,selectors:[
":host"]}:U;for(let M of Ci.get(C.owner)??[]){let $=M.subjectId?z.get(M.subjectId)??[void 0]:[void 0];for(let V of $){if(V?!E(V,C):!Q)continue;let H=M.origin?.host?
[q]:M.origin?.subjectId===M.subjectId&&V?[V]:M.origin?.subjectId?z.get(M.origin.subjectId)??[M.origin]:[M.origin];for(let j of H)m.push({...M,applicationId:N,subjectId:V?.
subjectId??M.subjectId,subjectSelectors:V?.selectors??M.subjectSelectors,subjectClassesUnknown:V?.subjectClassesUnknown??M.subjectClassesUnknown,subjectIdUnknown:V?.
subjectIdUnknown??M.subjectIdUnknown,subjectOptionalSelectors:V?.subjectOptionalSelectors??M.subjectOptionalSelectors,complete:M.complete&&!d.has(M.name)&&(!V||
!V.subjectClassesUnknown&&!V.subjectIdUnknown&&!V.subjectOptionalSelectors?.length),origin:j?{...j,applicationId:N}:void 0})}}if(Q)for(let[M,$]of C.values)m.push(
{name:M,selector:":host",applicationId:N,origin:q,incomingHost:!0,values:Ot($),fragments:$.fragments,wholeValues:ft($),complete:!1});for(let M of z.values())for(let $ of M)
if(E($,C)){T.push($),C.owner!==n&&!$.hostDetached&&dt.has(C.owner)&&w.set($,V=>{let H=Yi.get(C);return H||(H=(0,ae.customPropertyResolver)(Mn(C),C.facts),Yi.set(
C,H)),H(V)});for(let V of p)if((V.shared?$.sharedStyles:$.documentStyles)===!0&&V.selector&&V.value!==void 0&&qi(V.selector,$))for(let H of $.selectors)m.push({
name:V.name,selector:H,values:[V.value],applicationId:N,complete:!1,subjectSelectors:$.selectors,subjectClassesUnknown:$.subjectClassesUnknown,subjectIdUnknown:$.
subjectIdUnknown,subjectOptionalSelectors:$.subjectOptionalSelectors,subjectId:$.subjectId,origin:$})}if(Q)for(let M of p)(M.shared?U.sharedStyles:U.documentStyles)===
!0&&M.selector&&M.value!==void 0&&qi(M.selector,U)&&m.push({name:M.name,selector:":host",applicationId:N,origin:q,values:[M.value],complete:!1})}if(!n)for(let C of p)
C.selector&&C.value!==void 0&&m.push({name:C.name,selector:C.selector,values:[C.value],complete:!1});let L=tn&&n&&_(tn,n.getSourceFile().fileName)&&dt.has(n)&&!pt.
has(n);return{...S,documentProperties:L?Vn?.lookup:void 0,customPropertyWrites:y,customPropertyValues:n?Xe:S.customPropertyValues,registeredCustomProperties:Jt,
scopedCustomProperties:m,componentStyles:s,hostSubjects:x,hostConsumers:g,nativeSubjects:T,hostInheritance:w,siblingStyles:n?Sn.get(n)?.filter(C=>C.css!==t):void 0}}
for(let[t,n]of[...u]){let o=function(g,w,b,k=Be){let E=I.evaluate(w),L=re(E),C=D(t,n,g.getStart());for(let N of L)N==="style"?pe(I.evaluate(b),"css","style",C,"",
S,k):N==="class"?pe(I.evaluate(b),"class","class",C,"",S,k):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes(N)&&pe(I.evaluate(b),"style",N,C);E.dynamic&&me(t,n,g.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},p=function(g){return e.default.isPropertyAccessExpression(g)&&g.name.text==="style"&&!!(O.getTypeAtLocation(g).flags&(e.default.TypeFlags.
Any|e.default.TypeFlags.Unknown))},d=function(g,w,b){let k=O.getNonNullableType(O.getTypeAtLocation(w));O.getPropertyOfType(k,"finished")?.declarations?.some(L=>{
let C=L.getSourceFile().fileName;return e.default.isInterfaceDeclaration(L.parent)&&L.parent.name.text==="Animation"&&R.default.basename(C)==="lib.dom.d.ts"&&Ie.
some(N=>_(N,C))})&&(b&&O.getTypeAtLocation(b).flags&(e.default.TypeFlags.Null|e.default.TypeFlags.Undefined)||(c++,P(Pe(D(t,n,g.getStart()),"unresolved","warnin\
g","Review how DOM animation completion is used. The callback or following code may only update presentation.","Verify save and approval outcomes independently \
of animation completion, cancellation and reduced motion."))))},y=function(g,w,b){let k=se(Oe(w),O);k?.name==="finished"&&d(g,k.receiver,b)},m=function(g){let w=Oe(
g.expression),b=se(w,O);if(!b)return;let{name:k,receiver:E}=b;if(k==="then"&&g.arguments[0]&&y(g,E,g.arguments[0]),k==="addEventListener"&&g.arguments[0]&&g.arguments[1]&&
Ae(g.arguments[0],O)==="finish"&&d(g,E,g.arguments[1]),k==="animate"&&g.arguments[1]&&Se(E)){let C=(w===g.expression?O.getResolvedSignature(g)?.declaration:O.getNonNullableType(
O.getTypeAtLocation(w)).getCallSignatures()[0]?.declaration)?.getSourceFile().fileName;(!C||R.default.basename(C)==="lib.dom.d.ts"&&Ie.some(N=>_(N,C)))&&Mo(g.arguments[1],
D(t,n,g.getStart()))}},x=function(g,w=Be){if(e.default.isClassDeclaration(g)&&(w=qt.get(g)??Be),e.default.isAwaitExpression(g)&&y(g,g.expression),e.default.isCallExpression(
g)&&m(g),e.default.isBinaryExpression(g)&&[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.QuestionQuestionEqualsToken,e.default.SyntaxKind.BarBarEqualsToken,
e.default.SyntaxKind.AmpersandAmpersandEqualsToken].includes(g.operatorToken.kind)){let k=se(Oe(g.left),O);k?.name==="onfinish"&&d(g,k.receiver,g.right)}let b=si(
g);if(b){let k=b.target,E=b.value;if(ge(k))pe(E(),"css","style",D(t,n,g.getStart()));else if(e.default.isPropertyAccessExpression(k)&&ge(k.expression))pe(E(),k.
name.text==="cssText"?"css":"style",k.name.text.replace(/[A-Z]/g,L=>"-"+L.toLowerCase()),D(t,n,g.getStart()));else if(e.default.isElementAccessExpression(k)&&ge(
k.expression)){let L=I.evaluate(k.argumentExpression),C=re(L);for(let N of new Set(C))pe(E(),N==="cssText"?"css":"style",N,D(t,n,g.getStart()));(L.dynamic||!C.length)&&
me(t,n,g.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}else(e.default.isPropertyAccessExpression(k)||e.default.
isElementAccessExpression(k))&&p(k.expression)&&me(t,n,g.getStart(),"DOM style target type is unavailable; this style assignment requires manual review.")}if(e.default.
isCallExpression(g)&&se(g.expression,O)){let k=se(g.expression,O),E=k.receiver,L=k.name,C=Ct(g);if(C)for(let N of C)pe(I.evaluate(N.value),N.name==="cssText"?"c\
ss":"style",N.name.replace(/[A-Z]/g,U=>"-"+U.toLowerCase()),D(t,n,g.getStart()));if(L&&["insertRule","replaceSync","replace"].includes(L)&&Re(E)&&pe(I.evaluate(
g.arguments[0]),"css","style",D(t,n,g.getStart())),L==="setAttributeNS"&&Se(E)&&o(g,g.arguments[1],g.arguments[2],w),L==="setAttribute"&&(Se(E)?o(g,g.arguments[0],
g.arguments[1],w):ze(E)&&o(g,g.arguments[1],g.arguments[2],w)),L==="setProperty"&&ge(E)){let N=I.evaluate(g.arguments[0]),U=re(N);for(let z of new Set(U))pe(I.evaluate(
g.arguments[1]),"style",z,D(t,n,g.getStart()));(N.dynamic||!U.length)&&me(t,n,g.getStart(),"Dynamic DOM style property cannot be fully resolved; known names wer\
e inspected.")}if(L==="setProperty"&&!ge(E)&&p(E)&&me(t,n,g.getStart(),"DOM style target type is unavailable; this setProperty call requires manual review."),L===
"setStyle"&&ze(E)){let N=I.evaluate(g.arguments[1]),U=re(N);for(let z of new Set(U))pe(I.evaluate(g.arguments[2]),"style",z,D(t,n,g.getStart()));(N.dynamic||!U.
length)&&me(t,n,g.getStart(),"Dynamic Renderer2 style property cannot be fully resolved; known names were inspected.")}L&&["setOption","setPaintProperty"].includes(
L)&&me(t,n,g.getStart(),"Styling inside an external rendering engine requires manual review.")}e.default.forEachChild(g,k=>x(k,w))};var cs=o,ds=p,ps=d,fs=y,ms=m,
Bo=x;if(!t.endsWith(".ts"))continue;let s=Le.getSourceFile(t);if(s){for(let g of Ft(s)){let w=$e(g,O);if(!w)continue;let b=qt.get(g)??Be,k=dn(w.expression),E=je(
k,I);if(!E){me(t,n,w.expression.getStart(),"Angular decorator metadata cannot be resolved statically.");continue}e.default.isObjectLiteralExpression(k)&&k.properties.
some(q=>!e.default.isShorthandPropertyAssignment(q)&&(!e.default.isPropertyAssignment(q)||!ie(q.name)))&&me(t,n,w.expression.getStart(),"Angular metadata includ\
es unsupported spread or computed fields.");let L=new Map;for(let q of g.members){let M=ie(q.name);M&&e.default.isPropertyDeclaration(q)&&q.initializer?L.set(M,
q.initializer):M&&e.default.isMethodDeclaration(q)&&e.default.isIdentifier(q.name)&&L.set(M,q.name)}let C=(q,M=new Set)=>{if(M.has(q)){me(t,n,q.getStart(),"Cycl\
ic Angular import metadata cannot be resolved.");return}if(M=new Set(M).add(q),e.default.isArrayLiteralExpression(q)){for(let A of q.elements)C(e.default.isSpreadElement(
A)?A.expression:A,M);return}let $=pi(q);if($){C($,M);return}let V=Tt(I.symbol(q)),H=V?.valueDeclaration??V?.declarations?.[0],j=fi(H);if(j){C(j,M);return}H&&e.default.
isClassDeclaration(H)&&($e(H,O)||Fn(H)||ci(H)||H.members.some(A=>["\u0275cmp","\u0275dir","\u0275mod"].includes(ie(A.name)??"")))||P(Pe(D(t,n,q.getStart()),"unr\
esolved","warning","Imported Angular declaration/module metadata is unavailable; attribute directive coverage is incomplete.",bn))},N=E.get("imports");N&&C(N);let U=yi(
g,E);w.kind==="component"&&U.incompleteModule&&P(Pe(D(t,n,(N??E.get("standalone")??w.expression).getStart()),"source-error","error","Angular NgModule scope is i\
ncomplete, so directive coverage cannot be established.","Include the declaring module in checks.source_roots and use statically resolvable NgModule imports and\
 exports."));let z=E.get("selector");z&&I.evaluate(z).dynamic&&me(t,n,z.getStart(),"Angular selector cannot be fully resolved.");for(let q of["template","styles",
"templateUrl","styleUrl","styleUrls"]){let M=E.get(q);if(!M)continue;let $=I.evaluate(M);$.dynamic&&me(t,n,M.getStart(),`Angular ${q} cannot be fully resolved.`);
for(let V of re($))if(q==="template"){let H=kt(M,V),j=H?.getSourceFile();if(j&&(_(a,j.fileName)||!await En(j.fileName)))continue;$t(j?.fileName??t,j?.text??n,V,
M.getStart(),L,U,H?wi(H):void 0,b,g)}else if(q!=="styles"){let H=await Tn(t,V);if(H)if(q==="templateUrl")$t(H.file,H.text,H.text,0,L,U,void 0,b,g);else{let j=`${H.
file}:${t}:${g.getStart()}`;vi.has(j)||(vi.add(j),(0,ae.checkCSS)(H.text,D(H.file,H.text),on(H.text,g,en.has(g)),H.file.endsWith(".scss")))}}if(q==="styles")for(let V of Je(
M)){let H=V.expression.getSourceFile();if(_(a,H.fileName)||!await En(H.fileName))continue;let j=kt(V.expression,V.value),A=j?.getStart()??V.expression.getStart(),
G=`${H.fileName}:${A}:${V.value}:${t}:${g.getStart()}`;if(Ei.has(G))continue;Ei.add(G);let he=j?wi(j):void 0,ve={...on(V.value,g,en.has(g)),emit:qe=>{let Ye=qe;
if(he){let Wo=V.value.split(`
`).slice(0,qe.line-1).reduce((Uo,Ko)=>Uo+Ko.length+1,0)+qe.column-1,Un=H.text.slice(0,he(Wo));Ye={...qe,line:Un.split(`
`).length,column:Un.length-Un.lastIndexOf(`
`)}}S.emit(V.fragments&&Ye.rule==="parse-error"?{...Ye,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+Ye.message}:Ye)}};
(0,ae.checkCSS)(V.value,j?D(H.fileName,V.value):D(H.fileName,H.text,A),ve)}}let Q=E.get("host");if(Q){let q=I.evaluate(Q);q.dynamic&&me(t,n,Q.getStart(),"Angula\
r host metadata cannot be fully resolved.");for(let M of q.values)if(M&&typeof M=="object"&&!Array.isArray(M))for(let[$,V]of Object.entries(M)){let H=D(t,n,Q.getStart());
$==="class"?pe({values:[V],dynamic:V===ce},"class","",H,"",S,b):$==="style"?pe({values:[V],dynamic:V===ce},"css","",H,"",S,b):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test($)&&(typeof V=="string"?$t(t,n,`<div ${$}="${V.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,Q.getStart(),L,U,void 0,b,g,!0):me(t,n,Q.getStart(),
`Cannot resolve host binding ${$}.`))}}for(let q of g.members)for(let M of it(q)){if(!e.default.isCallExpression(M.expression))continue;let $=Te(M.expression.expression,
s,O);if($!=="HostBinding"){!$&&O.getTypeAtLocation(M.expression.expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&me(t,n,q.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let V=ai(M.expression,q),H=D(t,n,q.getStart());(V.dynamic||!V.values.
length)&&me(t,n,q.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let j of new Set(re(V))){let A=j;if(A==="class"||
A==="style"||A.startsWith("style.")||A.startsWith("class."))if(A.startsWith("class.")){let G=e.default.isPropertyDeclaration(q)&&q.modifiers?.some(he=>he.kind===
e.default.SyntaxKind.ReadonlyKeyword)?I.evaluate(q.initializer):void 0;(!G||G.dynamic||G.values.some(We))&&(0,ae.checkClasses)(A.slice(6),H,S,b)}else if(e.default.
isPropertyDeclaration(q)){let[G,he]=A.startsWith("style.")?A.slice(6).split("."):["",""];pe(I.declarationValue(q),A==="class"?"class":A==="style"?"css":"style",
G,H,he,S,b)}else me(t,n,q.getStart(),`Computed HostBinding ${A} cannot be resolved.`)}}}x(s)}}for(let[t,n]of u)if(!zt.has(t)&&(t.endsWith(".html")&&$t(t,n,n,0),
/\.(css|scss)$/.test(t))){let s=on(n);Vn?.partials.has(et(r,t))&&!vn.has(t)&&(s.documentProperties=Vn.lookup),(0,ae.checkCSS)(n,D(t,n),s,t.endsWith(".scss"))}if(B)
for(let[t,n]of u){if(!t.endsWith(".ts"))continue;let s=Le.getSourceFile(t);s&&B.typescript(s,O,Y(t,n,n,o=>o),ei)}let jn=new Set;for(let t of i.exceptions){let n=l.
filter(s=>s.file===t.file&&s.rule===t.rule&&(s.rule.startsWith("i18n-")?s.source===t.source:s.source.includes(t.source))&&(t.line===void 0||s.line===t.line)&&(t.
column===void 0||s.column===t.column));if(!(0,ue.isExceptableRule)(t.rule)||n.length!==1||jn.has(n[0]))K(R.default.resolve(r,t.file),"exception-error",`Exceptio\
n must match exactly one unsuppressed diagnostic: ${t.rule} (${n.length} matches).`,t.source);else{let s=n[0];jn.add(s);let{baseline_context:o,baseline_subject:p,
...d}=s;h.push({...d,exception:t.reason})}}let jt;if(f.baselinePath!==void 0){let t=R.default.resolve(r,f.baselinePath);if(R.default.isAbsolute(f.baselinePath)||
f.baselinePath.split("/").some(n=>!n||n==="."||n===".."||yt.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(f.baselinePath))K(t,"baseline-error","Use a normalized proj\
ect-relative path for the diagnostic baseline.");else{let n=await te(t);if(n!==void 0)try{jt=(0,ue.readBaseline)(n)}catch(s){K(t,"baseline-error",`Cannot use so\
urce baseline: ${s.message}`)}}}let Bn=[],_e=[];for(let t of l){if(jn.has(t))continue;if(t.severity!=="error"||!(0,ue.isExceptableRule)(t.rule)){_e.push(t);continue}
let n=Le.getSourceFile(R.default.resolve(r,t.file)),s=n?(0,ue.typescriptBaselineContext)(n,t.line,t.column):[],o=t.baseline_subject?(0,ue.withBaselineContext)(t,
...s):{...t,baseline_context:null};if(!jt||!o.baseline_context){_e.push(o);continue}let p=(0,ue.fingerprint)(o),d=jt.get(p)??0;d>0?(jt.set(p,d-1),Bn.push(o)):_e.
push(o)}let Wn=(t,n)=>t.file.localeCompare(n.file)||t.line-n.line||t.column-n.column||t.rule.localeCompare(n.rule)||t.message.localeCompare(n.message);_e.sort(Wn),
h.sort(Wn),Bn.sort(Wn);let Qi=!_e.some(t=>t.severity==="error");return{status:Qi?_e.length?"warnings":"passed":"failed",valid:Qi,files:u.size+[...zt].filter(t=>!st(
t)).length,checked:c,diagnostics:_e,exceptions:h,source_roots:i.source_roots,...(0,So.propertyWarnings)(_e,v),...jt?{existing_diagnostics:Bn}:{},...ne.length?{excluded_projects:ne}:
{}}}0&&(module.exports={angularDeclarations,checkSources});
