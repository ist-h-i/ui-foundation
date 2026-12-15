"use strict";var Uo=Object.create;var on=Object.defineProperty;var Ko=Object.getOwnPropertyDescriptor;var zo=Object.getOwnPropertyNames;var qo=Object.getPrototypeOf,$o=Object.prototype.hasOwnProperty;var sn=(f,i)=>()=>{try{return i||f((i={exports:{}}).exports,i),i.exports}catch(r){throw i=0,r}},Ho=(f,i)=>{for(var r in i)on(f,r,{get:i[r],enumerable:!0})},Yi=(f,i,r,a)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let u of zo(i))!$o.call(f,u)&&u!==r&&on(f,u,{get:()=>i[u],enumerable:!(a=Ko(i,u))||a.enumerable});return f};var ve=(f,i,r)=>(r=f!=null?Uo(qo(f)):{},Yi(i||!f||!f.__esModule?on(r,"default",{value:f,enumerable:!0}):r,f)),Go=f=>Yi(on({},"__esModule",{value:!0}),f);var an=sn((ms,Qi)=>{Qi.exports=require("./runtime.cjs").compiler("typescript")});var rn=sn((gs,Zi)=>{Zi.exports=require("./vendor/postcss.cjs").postcss});var Wn=sn((hs,Ji)=>{Ji.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var eo=sn((ys,Xi)=>{Xi.exports=require("./runtime.cjs").compiler("@angular/compiler")});var rs={};Ho(rs,{angularDeclarations:()=>ss,checkSources:()=>as});module.exports=Go(rs);var Je=ve(require("node:fs/promises"),1),he=ve(require("node:fs"),1),I=ve(require("node:path"),1),
e=ve(an(),1),Xe=ve(rn(),1),zn=ve(Wn(),1),Q=ve(eo(),1),se=require("./styles.cjs");var to=require("./vendor/tailwindcss.cjs"),no=ve(rn(),1),io=ve(require("./vendor/postcss-selector-parser.cjs"),1),un=ve(require("./vendor/postcss-value-parser.cjs"),1),
oo=require("./styles.cjs"),_o;function so(){return _o??=(async()=>{let f=await(0,to.__unstable__loadDesignSystem)(""),i=[...f.utilities.keys("static"),...f.utilities.
keys("functional"),...(0,oo.fallbackUtilityRoots)()],r=new Map;return Object.assign(a=>{if(r.has(a))return r.get(a);let u=f.candidatesToCss([a])[0];if(!u){r.set(
a,void 0);return}let l=no.default.parse(u),g=[];l.walkDecls(B=>{let j=B.parent;for(;j;){if(j.type==="rule"){let _=!1;if((0,io.default)(ne=>ne.walkClasses(J=>{J.
value===a&&(_=!0)})).processSync(j.selector),_){g.push(B);break}}j=j.parent}});let c=f.parseCandidate(a)[0],F=c?.kind==="arbitrary"?c.value:c?.kind==="functiona\
l"&&c.value?.kind==="arbitrary"?c.value.value:void 0,A=new Set,v=c?.kind==="functional"||c?.kind==="arbitrary"?c.modifier:void 0,S=[F,v?.kind==="arbitrary"?v.value:
void 0].filter(B=>B!==void 0).join(" ");(0,un.default)(S).walk(B=>{if(B.type==="function"&&B.value==="var"){let j=B.nodes.find(_=>_.type==="word")?.value;j&&A.add(
j)}});let L=new Map(g.filter(B=>B.prop.startsWith("--tw-")).map(B=>[B.prop,B.value])),W=(B,j=new Set)=>{let _=(0,un.default)(B);return _.walk(ne=>{if(ne.type!==
"function"||ne.value!=="var")return;let J=ne.nodes.find(ye=>ye.type==="word")?.value;if(!J?.startsWith("--tw-")||A.has(J))return;let oe=ne.nodes.findIndex(ye=>ye.
type==="div"&&ye.value===","),le=oe<0?"":un.default.stringify(ne.nodes.slice(oe+1)),Ee=j.has(J)?"":W(L.get(J)??le,new Set([...j,J]));return Object.assign(ne,{type:"\
word",value:Ee}),!1}),_.toString()},ee=[];for(let B of g){if(B.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(B.value)&&g.some(_=>/^--tw-mask-.*-(size|position|color)$/.
test(_.prop)))continue;if(!B.prop.startsWith("--tw-")){ee.push([B.prop,W(B.value)]);continue}let j;if(/^--tw-gradient-(from|via|to)$/.test(B.prop))j="color";else if(B.
prop.endsWith("-color"))j="color";else if(/^--tw-mask-.*-position$/.test(B.prop))j="mask-position";else if(/^--tw-mask-.*-size$/.test(B.prop))j="mask-size";else if(/^--tw-gradient-.*-position$/.
test(B.prop))j="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(B.prop)&&F!==void 0){ee.push(["outline-width",F]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(B.prop)?j=B.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(B.prop)?j="transform":B.prop==="--tw-font-weight"?j="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(B.prop)?j="box-shadow":B.prop==="--tw-text-shadow"?j="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(B.prop)&&(j="filter");j&&ee.push([j,W(B.value)])}return r.set(a,ee),ee},{disjointClassPrefix:a=>{if(!/^[a-z]+-$/.test(a))return!1;let u=a.slice(0,-1);return!i.
some(l=>l===u||l.startsWith(`${u}-`))},variantThresholds:a=>{let u=f.parseVariant(a);for(;u?.kind==="compound";)u=u.variant;return u?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(u.root)&&u.value?.kind==="arbitrary"?[u.value.value]:[]}})})()}var Z=ve(an(),1),xe=f=>{for(;Z.default.isParenthesizedExpression(f)||Z.default.isAsExpression(f)||Z.default.isTypeAssertionExpression(f)||Z.default.isNonNullExpression(
f)||Z.default.isSatisfiesExpression(f);)f=f.expression;return f};function Un(f){let i=xe(f);return Z.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&Z.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===Z.default.SyntaxKind.ThisKeyword&&!i.expression.
questionDotToken?i:void 0}function Yo(f,i){let r=Un(f),a=Un(i);return!!r&&!!a&&r.expression.name.text===a.expression.name.text}function Qo(f){return Z.default.isBlock(
f)?f.statements.length===1&&Z.default.isReturnStatement(f.statements[0])&&f.statements[0].expression?xe(f.statements[0].expression):void 0:xe(f)}function Ot(f,i){
let r=xe(f);return Z.default.isIdentifier(r)&&r.text===i}function pt(f,i){let r=xe(f);return Z.default.isBinaryExpression(r)&&r.operatorToken.kind===i?r:void 0}
function Kn(f,i){let r=xe(f);return Z.default.isStringLiteralLike(r)&&r.text===i}function ao(f){return xe(f).kind===Z.default.SyntaxKind.NullKeyword}function Zo(f,i){
if(!Z.default.isIfStatement(f)||f.elseStatement)return!1;let r=pt(f.expression,Z.default.SyntaxKind.BarBarToken);if(!r)return!1;let a=pt(r.left,Z.default.SyntaxKind.
EqualsEqualsToken),u=pt(r.right,Z.default.SyntaxKind.EqualsEqualsEqualsToken),l=Z.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.
statements[0]:f.thenStatement;return!!a&&Ot(a.left,i)&&ao(a.right)&&!!u&&Ot(u.left,i)&&Kn(u.right,"")&&Z.default.isReturnStatement(l)&&!!l.expression&&Kn(l.expression,
"")}function Jo(f){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(f.text);if(!i)return!1;let r=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
a=i[1];for(let u=0;u<a.length;u++){let l=a[u];if(!r.has(l))return!1;if(a[u+1]==="-"&&u+2<a.length){let g=a[u+2],c=l.charCodeAt(0),F=g.charCodeAt(0);if(c>F)return!1;
for(let A=c;A<=F;A++)if(!r.has(String.fromCharCode(A)))return!1;u+=2}}return!0}function Xo(f,i){if(!Z.default.isIfStatement(f)||f.elseStatement)return!1;let r=pt(
f.expression,Z.default.SyntaxKind.BarBarToken);if(!r)return!1;let a=pt(r.left,Z.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!a||!Z.default.isTypeOfExpression(
xe(a.left))||!Ot(xe(a.left).expression,i)||!Kn(a.right,"string"))return!1;let u=xe(r.right);if(!Z.default.isPrefixUnaryExpression(u)||u.operator!==Z.default.SyntaxKind.
ExclamationToken)return!1;let l=xe(u.operand);if(!Z.default.isCallExpression(l)||l.arguments.length!==1||!Ot(l.arguments[0],i)||l.questionDotToken||!Z.default.isPropertyAccessExpression(
l.expression)||l.expression.name.text!=="test")return!1;let g=xe(l.expression.expression);if(!Z.default.isRegularExpressionLiteral(g)||!Jo(g))return!1;let c=Z.default.
isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.statements[0]:f.thenStatement;return Z.default.isThrowStatement(c)}function es(f,i){
if(!Z.default.isBlock(f))return!1;let r=f.statements;if(r.length!==3&&r.length!==4)return!1;let a=r[0];if(!Z.default.isVariableStatement(a)||!(a.declarationList.
flags&Z.default.NodeFlags.Const)||a.declarationList.declarations.length!==1)return!1;let u=a.declarationList.declarations[0];if(!Z.default.isIdentifier(u.name)||
!u.initializer||!i.isTrustedInputRead(xe(u.initializer)))return!1;let l=u.name.text,g=1;if(r.length===4&&!Zo(r[g++],l)||!Xo(r[g++],l))return!1;let c=r[g];return Z.default.
isReturnStatement(c)&&!!c.expression&&Ot(c.expression,l)}function ro(f,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)return!1;let r=Qo(
f);if(!r||!Z.default.isConditionalExpression(r)||!ao(r.whenFalse))return!1;let a=Un(r.condition),u=pt(r.whenTrue,Z.default.SyntaxKind.PlusToken);if(!a||!u||!Yo(
a,u.right)||!Z.default.isStringLiteralLike(xe(u.left)))return!1;let l=xe(u.left).text;if(!i.utilities.disjointClassPrefix(l))return!1;let g=i.resolveComputed(a);
return!!g&&es(g,i)}var ft=ve(require("node:path"),1),uo=ve(rn(),1),lo=ve(Wn(),1);function co(f,i,r,a,u,l){let g=new Set(f.entries);if(![...g].some(j=>i.has(j)))return;let c=new Set,F=new Map,A=new Set,v=new Set,S=new Set(u),L=l&&a!=="unknown"&&
f.entries.every(j=>i.has(j));function W(j,_,ne){try{let J=ne?lo.default.parse(j):uo.default.parse(j);/\$|#\{|\\/.test(j)&&(L=!1),J.walkAtRules(oe=>{if(oe.name.toLowerCase()===
"property"&&S.add(oe.params.trim()),g.has(_)&&ne&&oe.parent===J&&oe.name==="use"){let le=/^(['"])(\.\/[\w/-]+)\1$/.exec(oe.params);if(le){let Ee=ft.default.posix.
join(ft.default.posix.dirname(_),le[2]),ye=ft.default.posix.join(ft.default.posix.dirname(Ee),"_"+ft.default.posix.basename(Ee)+".scss");i.has(ye)&&!i.has(Ee+".\
scss")&&c.add(ye)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(oe.name)&&(L=!1)}),J.walkDecls(oe=>{let le=oe.prop;if(!le.startsWith(
"--"))return;let Ee=oe.parent;if(!g.has(_)||Ee?.type!=="rule"||Ee.parent!==J||Ee.selector!==":root"){v.add(le);return}F.has(le)&&A.add(le);let ye=oe.source.start;
F.set(le,{value:oe.value.trim(),root:{name:le,file:_,line:ye.line,column:ye.column}})})}catch{L=!1}}for(let[j,_]of i)W(_,j,j.endsWith(".scss"));for(let j of r)W(
j,"",!0);let ee=j=>{let _=F.get(j),ne=_?.value;return!_||!ne||A.has(j)||S.has(j)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(ne)||/\$|#\{|\\/.test(
ne)?{complete:!1,candidates:[]}:{complete:L&&!v.has(j)&&a!=="unknown"&&!a.has(j),candidates:[{value:ne,resolve:ee,root:_.root}]}};return{lookup:j=>v.has(j)||a!==
"unknown"&&a.has(j)?{complete:!1,candidates:[]}:ee(j),partials:c}}var Fo=require("./report.cjs");var X=ve(an(),1);function po(f,i,r){if(!r||!X.default.isForStatement(f)||i.statements.at(-2)!==f||!X.default.isThrowStatement(i.statements.at(-1)))return;let a=J=>{
for(;X.default.isParenthesizedExpression(J)||X.default.isAsExpression(J)||X.default.isTypeAssertionExpression(J)||X.default.isNonNullExpression(J)||X.default.isSatisfiesExpression(
J);)J=J.expression;return J},u=(J,oe)=>r.getSymbolAtLocation(J)===r.getSymbolAtLocation(oe)&&!!r.getSymbolAtLocation(J),l=f.initializer,g=f.condition,c=f.incrementor;
if(!l||!X.default.isVariableDeclarationList(l)||!(l.flags&X.default.NodeFlags.Let)||l.declarations.length!==1)return;let F=l.declarations[0];if(!X.default.isIdentifier(
F.name)||!F.initializer||!X.default.isNumericLiteral(F.initializer)||Number(F.initializer.text)!==0||!g||!X.default.isBinaryExpression(g)||g.operatorToken.kind!==
X.default.SyntaxKind.LessThanToken||!X.default.isIdentifier(g.left)||!u(g.left,F.name))return;let A=a(g.right);if(!X.default.isPropertyAccessExpression(A)||A.name.
text!=="length"||!X.default.isIdentifier(A.expression)||!c||!(X.default.isPostfixUnaryExpression(c)||X.default.isPrefixUnaryExpression(c))||c.operator!==X.default.
SyntaxKind.PlusPlusToken||!X.default.isIdentifier(c.operand)||!u(c.operand,F.name)||!X.default.isBlock(f.statement)||f.statement.statements.length!==2)return;let[
v,S]=f.statement.statements;if(!v||!X.default.isVariableStatement(v)||!(v.declarationList.flags&X.default.NodeFlags.Const)||v.declarationList.declarations.length!==
1)return;let L=v.declarationList.declarations[0];if(!X.default.isIdentifier(L.name)||!L.initializer)return;let W=a(L.initializer);if(!X.default.isElementAccessExpression(
W)||!X.default.isIdentifier(W.expression)||!u(W.expression,A.expression)||!X.default.isIdentifier(W.argumentExpression)||!u(W.argumentExpression,F.name)||!S||!X.default.
isIfStatement(S)||S.elseStatement)return;let ee=a(S.expression);if(!X.default.isBinaryExpression(ee)||ee.operatorToken.kind!==X.default.SyntaxKind.EqualsEqualsEqualsToken||
!X.default.isIdentifier(ee.left)||!X.default.isIdentifier(ee.right))return;let B=u(ee.left,L.name)?ee.right:u(ee.right,L.name)?ee.left:void 0;if(!B||u(B,L.name)||
u(B,F.name))return;let j=r.getSymbolAtLocation(B)?.valueDeclaration;if(!j||!(X.default.isParameter(j)||X.default.isVariableDeclaration(j)))return;let _=S.thenStatement;
if(X.default.isBlock(_)){if(_.statements.length!==1)return;_=_.statements[0]}if(!X.default.isReturnStatement(_)||!_.expression)return;let ne=a(_.expression);if(!(!X.default.
isIdentifier(ne)||!u(ne,L.name)))return{collection:A.expression,input:B}}var ue=require("./application.cjs");var fo={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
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
eAreNoAvailableSteps":{},"uiFoundation.yearPicker.formattedYear":{year:["number"]}};var dn=require("./i18n.cjs");function ns(f){function i(a,u,l){return a instanceof Q.TmplAstElement&&a.name===u&&!a.inputs.length&&!a.outputs.length&&!a.references.
length&&a.attributes.length===Object.keys(l).length&&Object.entries(l).every(([g,c])=>a.attributes.some(F=>F.name===g&&F.value===c))}if(!i(f,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||f.children.length!==
1)return!1;let r=f.children[0];return i(r,":svg:path",{d:"m6 9 6 6 6-6"})&&!r.children.length}var mt=new Set(["node_modules",".git",".agents","dist","build","co\
verage","artifacts"]),is=new Set([".ts",".html",".css",".scss"]),ce=Symbol("unknown"),H=(f,i)=>i===f||!I.default.relative(f,i).startsWith(".."+I.default.sep)&&I.default.
relative(f,i)!==".."&&!I.default.isAbsolute(I.default.relative(f,i)),Ze=(f,i)=>I.default.relative(f,i).split(I.default.sep).join("/");function Le(f,i,r,a,u,l){let g=f.
text.slice(0,Math.max(0,f.offset)),c=g.split(`
`).length,F=g.length-g.lastIndexOf(`
`);return{file:f.file,line:c,column:F,rule:i,severity:r,message:a,suggestion:u,source:l??f.text.slice(f.offset).split(`
`)[0]??""}}var tt=new WeakSet,bo=new WeakMap,qn=new WeakMap;function So(f){if(!f.dynamic&&f.values.length===1)return f.values[0];let i=f.dynamic?[...f.values,ce]:
f.values;return i.length?(tt.add(i),bo.set(i,f),i):ce}function jt(f){return f===ce?{values:[],dynamic:!0}:Array.isArray(f)&&tt.has(f)?bo.get(f)??{values:fe(f).filter(
i=>i!==ce),dynamic:f.includes(ce)}:{values:[f],dynamic:!1}}function Be(f){return f===ce?!0:Array.isArray(f)&&tt.has(f)?f.some(Be):!!f}var Pe=f=>({values:f.flatMap(
i=>i.values),dynamic:f.some(i=>i.dynamic),fragments:f.some(i=>i.fragments),completeValues:f.flatMap(De)});function fe(f){return f.flatMap(i=>Array.isArray(i)&&tt.
has(i)?fe(i):[i])}function De(f){return fe(f.fragments?f.completeValues??[]:f.values)}function ln(f,i,r){let a=fe(f.values).filter(F=>F!==ce),u=F=>r==="&&"?!!F:
r==="||"?!F:F==null,l=a.filter(F=>!u(F)),g=f.dynamic||a.some(u),c=Pe([{...f,values:l,completeValues:De(f).filter(F=>!u(F))},...g?[i()]:[]]);return{...c,dynamic:f.
dynamic||c.dynamic}}function vo(f,i,r){let a=fe(f.values).filter(l=>l!==ce);return Pe([...f.dynamic||a.some(l=>!!l)?[i()]:[],...f.dynamic||a.some(l=>!l)?[r()]:[]])}
function We(f){return f==null||["string","number","boolean"].includes(typeof f)}function $n(f,i){let r=[],a=!1;for(let g of fe(f.values))for(let c of fe(i.values)){
if(!We(g)||!We(c)){a=!0;continue}let F=typeof g=="string"||typeof c=="string"?String(g)+String(c):Number(g)+Number(c);typeof F=="number"&&!Number.isFinite(F)?a=
!0:r.push(F)}let u=f.dynamic||i.dynamic||a||!r.length||r.length>128,l=[];for(let g of De(f))for(let c of De(i))if(We(g)&&We(c)){let F=typeof g=="string"||typeof c==
"string"?String(g)+String(c):Number(g)+Number(c);(typeof F!="number"||Number.isFinite(F))&&l.push(F)}return u&&r.push(...f.values,...i.values),{values:r.slice(0,
128),dynamic:u,fragments:u,completeValues:l.slice(0,128)}}function mo(f){return e.default.isBinaryExpression(f)&&f.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&
f.operatorToken.kind<=e.default.SyntaxKind.LastAssignment}function os(f){return(e.default.isPrefixUnaryExpression(f)||e.default.isPostfixUnaryExpression(f))&&(f.
operator===e.default.SyntaxKind.PlusPlusToken||f.operator===e.default.SyntaxKind.MinusMinusToken)}function ie(f){if(f&&(e.default.isIdentifier(f)||e.default.isStringLiteralLike(
f)||e.default.isNumericLiteral(f)))return f.text}function ke(f,i,r=new Set){if(r.has(f))return;if(r=new Set(r).add(f),e.default.isStringLiteralLike(f)||e.default.
isNumericLiteral(f))return f.text;if(e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f)||e.default.isNonNullExpression(f)||e.default.isSatisfiesExpression(
f))return ke(f.expression,i,r);if(e.default.isBinaryExpression(f)&&f.operatorToken.kind===e.default.SyntaxKind.PlusToken){let l=ke(f.left,i,r),g=ke(f.right,i,r);
return l!==void 0&&g!==void 0?l+g:void 0}let a=i?.getSymbolAtLocation(f);a&&a.flags&e.default.SymbolFlags.Alias&&(a=i?.getAliasedSymbol(a));let u=a?.valueDeclaration;
return u&&e.default.isVariableDeclaration(u)&&e.default.isVariableDeclarationList(u.parent)&&u.parent.flags&e.default.NodeFlags.Const&&u.initializer?ke(u.initializer,
i,r):void 0}function re(f,i){if(e.default.isPropertyAccessExpression(f))return{receiver:f.expression,name:f.name.text};if(e.default.isElementAccessExpression(f))
return{receiver:f.expression,name:f.argumentExpression?ke(f.argumentExpression,i):void 0}}function et(f){return e.default.canHaveDecorators(f)?e.default.getDecorators(
f)??[]:[]}function xo(f,i){for(let r of i.statements){if(!e.default.isImportDeclaration(r)||!e.default.isStringLiteral(r.moduleSpecifier))continue;let a=r.importClause?.
namedBindings;if(a&&e.default.isNamedImports(a)&&e.default.isIdentifier(f)){let u=a.elements.find(l=>l.name.text===f.text);if(u)return{module:r.moduleSpecifier.
text,export:u.propertyName?.text??u.name.text}}if(a&&e.default.isNamespaceImport(a)&&e.default.isPropertyAccessExpression(f)&&e.default.isIdentifier(f.expression)&&
a.name.text===f.expression.text)return{module:r.moduleSpecifier.text,export:f.name.text}}}function we(f,i,r){let a=xo(f,i),u=a?.module==="@angular/core"?a.export:
void 0;if(u&&r){let l=e.default.isPropertyAccessExpression(f)?f.expression:f;r.getSymbolAtLocation(l)?.declarations?.some(c=>e.default.isImportSpecifier(c)||e.default.
isNamespaceImport(c)||e.default.isImportClause(c))||(u=void 0)}if(!u&&r){let l=r.getSymbolAtLocation(e.default.isPropertyAccessExpression(f)?f.name:f),g=new Set;
for(;l&&!g.has(l)&&g.size<32;){if(g.add(l),l.declarations?.some(c=>c.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){u=
l.name;break}for(let c of l.declarations??[]){let F=e.default.isImportSpecifier(c)?c.parent.parent.parent:e.default.isExportSpecifier(c)?c.parent.parent:void 0;
F&&(e.default.isImportDeclaration(F)||e.default.isExportDeclaration(F))&&F.moduleSpecifier&&e.default.isStringLiteral(F.moduleSpecifier)&&F.moduleSpecifier.text===
"@angular/core"&&(e.default.isImportSpecifier(c)||e.default.isExportSpecifier(c))&&(u=c.propertyName?.text??c.name.text)}if(u||!(l.flags&e.default.SymbolFlags.Alias))
break;l=r.getImmediateAliasedSymbol(l)}}return u}function wo(f,i,r){let a=we(f,i,r);if(a==="Component")return"component";if(a==="Directive")return"directive"}var go=new WeakMap,
ho=new Map([[Q.ASTWithSource,"ASTWithSource"],[Q.LiteralPrimitive,"LiteralPrimitive"],[Q.LiteralArray,"LiteralArray"],[Q.LiteralMap,"LiteralMap"],[Q.Conditional,
"Conditional"],[Q.Binary,"Binary"],[Q.PropertyRead,"PropertyRead"],[Q.Call,"Call"],[Q.Interpolation,"Interpolation"],[Q.PrefixNot,"PrefixNot"]]);function gt(f){
let i=go.get(f);if(i)return i;i=[];function r(a){e.default.isClassDeclaration(a)&&i.push(a),e.default.forEachChild(a,r)}return r(f),go.set(f,i),i}function ze(f,i){
for(let r of et(f)){if(!e.default.isCallExpression(r.expression))continue;let a=wo(r.expression.expression,f.getSourceFile(),i);if(a&&r.expression.arguments[0])
return{kind:a,expression:r.expression.arguments[0]}}}var cn=class f{constructor(i,r=[],a=new Map,u=new Map,l=[],g=new Map){this.checker=i;this.libraries=r;this.
bindings=a;this.ranges=u;this.sources=l;this.builtinIntegrity=g}checker;libraries;bindings;ranges;sources;builtinIntegrity;referenceCache=new WeakMap;referenceState={
indexed:new Set,bySymbol:new Map};computedOwnerEscapeCache=new WeakMap;ownerExposure={indexed:!1,owners:new Set};methodReplacementState={indexed:!1,writes:[],byMethod:new WeakMap};symbol(i){
return e.default.isIdentifier(i)&&e.default.isShorthandPropertyAssignment(i.parent)&&i.parent.name===i?this.checker?.getShorthandAssignmentValueSymbol(i.parent):
this.checker?.getSymbolAtLocation(e.default.isPropertyAccessExpression(i)?i.name:i)}computedValue(i,r=new Set){if(!i||!e.default.isCallExpression(i)||we(i.expression,
i.getSourceFile(),this.checker)!=="computed")return{values:[],dynamic:!0};let a=i.arguments[0];return!a||!e.default.isArrowFunction(a)||a.parameters.length?{values:[],
dynamic:!0}:e.default.isBlock(a.body)?this.blockValue(a.body,r):this.evaluate(a.body,r)}fork(){let i=new f(this.checker,this.libraries,new Map(this.bindings),new Map(
[...this.ranges].map(([r,a])=>[r,{...a}])),this.sources,this.builtinIntegrity);return i.referenceCache=this.referenceCache,i.referenceState=this.referenceState,
i.computedOwnerEscapeCache=this.computedOwnerEscapeCache,i.ownerExposure=this.ownerExposure,i.methodReplacementState=this.methodReplacementState,i}unwrapped(i){
for(;e.default.isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(i)||e.default.isSatisfiesExpression(
i);)i=i.expression;return i}standard(i,r){let a=this.symbol(i);return a?.name===r&&!!a.declarations?.some(u=>this.libraries.some(l=>H(l,u.getSourceFile().fileName)))}ownInstanceFieldWrite(i){
if(!e.default.isPropertyAccessExpression(i)||i.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;let r=i;for(;r.parent&&!e.default.isClassDeclaration(
r.parent);)if(r=r.parent,e.default.isFunctionExpression(r)||e.default.isFunctionDeclaration(r))return!1;let a=r.parent;return!!a&&e.default.isClassDeclaration(a)&&
!a.heritageClauses?.length&&a.members.some(u=>e.default.isPropertyDeclaration(u)&&ie(u.name)===i.name.text)}unknownIntrinsicMember(i,r){if(!e.default.isElementAccessExpression(
i)||ke(i.argumentExpression,this.checker)!==void 0)return!1;let a=this.unwrapped(i.expression),u=8;for(;e.default.isIdentifier(a)&&u-- >0;){let F=this.symbol(a)?.
valueDeclaration;if(!F||!e.default.isVariableDeclaration(F)||!F.initializer)break;a=this.unwrapped(F.initializer)}let l=this.checker?.getTypeAtLocation(a);if(r===
"Array"?e.default.isArrayLiteralExpression(a)||!!l&&!!this.checker?.isArrayType(l):e.default.isRegularExpressionLiteral(a)||l?.getSymbol()?.name==="RegExp")return!0;
let c=i;for(;(e.default.isParenthesizedExpression(c.parent)||e.default.isAsExpression(c.parent)||e.default.isNonNullExpression(c.parent))&&c.parent.expression===
c;)c=c.parent;return!!l&&!!(l.flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&e.default.isCallExpression(c.parent)&&c.parent.arguments.includes(c)&&
!!re(c.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(re(c.parent.expression,this.checker).name??"")}builtinIntact(i){
let r=this.builtinIntegrity.get(i);if(r!==void 0)return r;let a=!0,u=l=>{if(!a||e.default.isTypeNode(l))return;e.default.isIdentifier(l)&&["Function","eval"].includes(
l.text)&&this.standard(l,l.text)&&(a=!1);let g=re(l,this.checker);if(g?.name&&["constructor","eval","Function"].includes(g.name)&&(a=!1),e.default.isCallExpression(
l)){let c=re(l.expression,this.checker);if(c?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(c.name)&&l.arguments[0]){let F=l.arguments[0],
A=8;for(;e.default.isIdentifier(F)&&A-- >0;){let v=this.symbol(F)?.valueDeclaration;if(!v||!e.default.isVariableDeclaration(v)||!v.initializer)break;F=this.unwrapped(
v.initializer)}this.unknownIntrinsicMember(F,i==="Array"?"Array":"RegExp")&&(a=!1)}}if(i==="Array"){let c=re(l,this.checker),F=c?.name;if(F&&["includes","map","\
filter","some","every","find"].includes(F)&&this.written(this.accessUse(l))&&!this.ownInstanceFieldWrite(l)&&(a=!1),this.unknownIntrinsicMember(l,"Array")&&(a=!1),
F&&["constructor","__proto__","prototype"].includes(F)&&!(F==="prototype"&&c&&this.standard(c.receiver,"Object"))&&(a=!1),c&&this.standard(c.receiver,"Object")&&
(F===void 0||["getPrototypeOf","setPrototypeOf"].includes(F))&&(a=!1),F&&["getPrototypeOf","setPrototypeOf"].includes(F)&&(a=!1),e.default.isIdentifier(l)&&l.text===
"Object"&&this.standard(l,"Object")&&this.accessUse(l)===l&&(a=!1),e.default.isBindingElement(l)){let A=l.propertyName?e.default.isComputedPropertyName(l.propertyName)?
ke(l.propertyName.expression,this.checker):ie(l.propertyName):ie(l.name);(A===void 0?l.propertyName&&e.default.isComputedPropertyName(l.propertyName):["construc\
tor","prototype","__proto__"].includes(A))&&(a=!1)}if(e.default.isIdentifier(l)&&l.text==="Reflect"&&this.standard(l,"Reflect")&&(a=!1),e.default.isCallExpression(
l)){let A=re(l.expression,this.checker);if(A?.name==="defineProperty"&&this.standard(A.receiver,"Object")&&l.arguments[1]){let v=ke(l.arguments[1],this.checker);
(v===void 0||["includes","map","filter","some","every","find"].includes(v))&&(a=!1)}}}if(e.default.isIdentifier(l)&&l.text===i&&this.standard(l,i)){let c=this.accessUse(
l),F=!!this.checker&&!!(this.checker.getTypeAtLocation(c).flags&(e.default.TypeFlags.NumberLike|e.default.TypeFlags.StringLike|e.default.TypeFlags.BooleanLike)),
A=e.default.isCallExpression(c.parent)&&c.parent.expression===c||e.default.isNewExpression(c.parent)&&c.parent.expression===c,v=e.default.isPropertyAccessExpression(
c)&&c.expression===l&&!!this.checker?.getTypeAtLocation(c).getCallSignatures().length,S=c.parent,L=i==="Number"&&c===l&&e.default.isCallExpression(S)&&S.arguments.
includes(c)&&e.default.isPropertyAccessExpression(S.expression)&&["map","filter","some","every","find"].includes(S.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(S.expression.expression))&&!!this.symbol(S.expression)?.declarations?.some(W=>this.libraries.some(ee=>H(ee,W.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(c)||!F&&!A&&!v&&!L)&&(a=!1)}e.default.forEachChild(l,u)};for(let l of this.sources)u(l);return this.builtinIntegrity.
set(i,a),a}nativeIntact(i){return this.builtinIntact(i)}hasOwnCall(i){return e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(i.expression)&&
i.expression.name.text==="hasOwn"&&this.standard(i.expression.expression,"Object")&&this.builtinIntact("Object")&&i.arguments.length===2}refine(i,r,a){if(i=this.
unwrapped(i),e.default.isPrefixUnaryExpression(i)&&i.operator===e.default.SyntaxKind.ExclamationToken){this.refine(i.operand,!r,a);return}if(e.default.isBinaryExpression(
i)&&(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken&&!r||i.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken&&r)){this.refine(i.left,r,
a),this.refine(i.right,r,a);return}if(e.default.isBinaryExpression(i)&&e.default.isTypeOfExpression(this.unwrapped(i.left))&&e.default.isStringLiteralLike(i.right)&&
i.right.text==="string"&&([e.default.SyntaxKind.EqualsEqualsEqualsToken,e.default.SyntaxKind.EqualsEqualsToken].includes(i.operatorToken.kind)&&r||[e.default.SyntaxKind.
ExclamationEqualsEqualsToken,e.default.SyntaxKind.ExclamationEqualsToken].includes(i.operatorToken.kind)&&!r)){let v=this.unwrapped(this.unwrapped(i.left).expression),
S=e.default.isIdentifier(v)?this.symbol(v)?.valueDeclaration:void 0;S&&(e.default.isParameter(S)||e.default.isVariableDeclaration(S))&&!this.references(S).some(
L=>this.written(this.accessUse(L)))&&this.ranges.set(S,{...this.ranges.get(S),string:!0})}let u,l,g,c=!1;if(r&&e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(
i.expression)&&i.expression.name.text==="isSafeInteger"&&this.standard(i.expression.expression,"Number")&&this.builtinIntact("Number")&&i.arguments.length===1&&
(u=i.arguments[0],c=!0),e.default.isBinaryExpression(i)){let v=i.operatorToken.kind,S=this.evaluate(i.right,a);if(!S.dynamic&&S.values.length===1&&typeof S.values[0]==
"number"){let L=S.values[0];u=i.left,r||(v={[e.default.SyntaxKind.LessThanToken]:e.default.SyntaxKind.GreaterThanEqualsToken,[e.default.SyntaxKind.LessThanEqualsToken]:e.default.
SyntaxKind.GreaterThanToken,[e.default.SyntaxKind.GreaterThanToken]:e.default.SyntaxKind.LessThanEqualsToken,[e.default.SyntaxKind.GreaterThanEqualsToken]:e.default.
SyntaxKind.LessThanToken}[v]??e.default.SyntaxKind.Unknown),v===e.default.SyntaxKind.LessThanToken?g=Math.ceil(L)-1:v===e.default.SyntaxKind.LessThanEqualsToken?
g=Math.floor(L):v===e.default.SyntaxKind.GreaterThanToken?l=Math.floor(L)+1:v===e.default.SyntaxKind.GreaterThanEqualsToken?l=Math.ceil(L):u=void 0}}if(u){let v=this.
unwrapped(u),S=e.default.isIdentifier(v)?this.symbol(v)?.valueDeclaration:void 0;if(S&&(e.default.isParameter(S)||e.default.isVariableDeclaration(S))&&!this.references(
S).some(L=>this.written(this.accessUse(L)))){let L={...this.ranges.get(S)};if(c&&(L.integer=!0),l!==void 0&&(L.min=Math.max(L.min??-1/0,l)),g!==void 0&&(L.max=Math.
min(L.max??1/0,g)),this.ranges.set(S,L),L.integer&&Number.isSafeInteger(L.min)&&Number.isSafeInteger(L.max)&&L.max-L.min<128){let W=Array.from({length:Math.max(
0,L.max-L.min+1)},(B,j)=>L.min+j),ee=this.bindings.get(S);this.bindings.set(S,{values:ee&&!ee.dynamic?ee.values.filter(B=>W.includes(B)):W,dynamic:!1})}}}if(!r||
!e.default.isCallExpression(i))return;let F,A;if(e.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Ar\
ray")&&i.arguments.length===1){let v=this.evaluate(i.expression.expression,a);!v.dynamic&&v.values.every(S=>Array.isArray(S)&&!tt.has(S)&&S.every(L=>typeof L=="\
string"||typeof L=="number"))&&(F=i.arguments[0],A={values:v.values.flatMap(S=>S),dynamic:!1})}else if(this.hasOwnCall(i)){let v=this.evaluate(i.arguments[0],a),
S=this.unwrapped(i.arguments[1]),L=e.default.isIdentifier(S)?this.symbol(S)?.valueDeclaration:void 0,W=this.evaluate(S,a);(L&&this.ranges.get(L)?.string||!W.dynamic&&
W.values.length>0&&W.values.every(B=>typeof B=="string"))&&!v.dynamic&&v.values.every(B=>!!B&&typeof B=="object"&&!Array.isArray(B))&&(F=i.arguments[1],A={values:v.
values.flatMap(B=>Object.keys(B)),dynamic:!1})}if(F&&A){F=this.unwrapped(F);let v=e.default.isIdentifier(F)?this.symbol(F)?.valueDeclaration:void 0;if(v&&(e.default.
isParameter(v)||e.default.isVariableDeclaration(v))&&!this.references(v).some(S=>this.written(this.accessUse(S)))){let S=this.bindings.get(v);this.bindings.set(
v,S&&!S.dynamic?{values:S.values.filter(L=>A.values.includes(L)),dynamic:!1}:A)}}}blockValue(i,r){let a=[],u=256,l=(c,F)=>{let A=F;for(let v of c){let S=[];for(let L of A){
if(--u<0){a.push({values:[],dynamic:!0});continue}let W=L.evaluator,ee=po(v,i,this.checker);if(ee){let B=W.evaluate(ee.collection,r),j=B.values.filter(le=>Array.
isArray(le)&&!tt.has(le)),_=j.flat().filter(We),ne=!B.dynamic&&j.length===B.values.length&&j.length>0&&j.every(le=>le.length<=32&&le.every(We)),J=W.evaluate(ee.
input,r),oe=J.dynamic?_:_.filter(le=>fe(J.values).some(Ee=>le===Ee));a.push({values:oe,dynamic:!ne||L.uncertain}),S.push({...L,uncertain:L.uncertain||!ne});continue}
if(e.default.isReturnStatement(v)){let B=v.expression?W.evaluate(v.expression,r):{values:[void 0],dynamic:!1};a.push({...B,dynamic:B.dynamic||L.uncertain})}else if(!e.default.
isThrowStatement(v))if(e.default.isBlock(v))S.push(...l(v.statements,[L]));else if(e.default.isIfStatement(v)){let B=W.evaluate(v.expression,r),j=fe(B.values).filter(
_=>_!==ce);for(let _ of[!0,!1]){if(!B.dynamic&&!j.some(oe=>!!oe===_))continue;let ne={evaluator:W.fork(),uncertain:L.uncertain};ne.evaluator.refine(v.expression,
_,r);let J=_?v.thenStatement:v.elseStatement;S.push(...J?l(e.default.isBlock(J)?J.statements:[J],[ne]):[ne])}}else if(e.default.isVariableStatement(v)&&v.declarationList.
flags&e.default.NodeFlags.Const&&v.declarationList.declarations.every(B=>e.default.isIdentifier(B.name))){for(let B of v.declarationList.declarations)W.bindings.
set(B,W.declarationValue(B,r));S.push(L)}else{let B=j=>{e.default.isFunctionLike(j)||e.default.isClassDeclaration(j)||e.default.isClassExpression(j)||(e.default.
isReturnStatement(j)&&j.expression&&a.push({...W.evaluate(j.expression,r),dynamic:!0}),e.default.forEachChild(j,B))};B(v);for(let[j,_]of W.bindings)W.bindings.set(
j,{..._,dynamic:!0});S.push({evaluator:W,uncertain:!0})}}A=S}return A},g=l(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return g.length&&a.push({values:[
void 0],dynamic:g.some(c=>c.uncertain)}),a.length?Pe(a):{values:[],dynamic:!1}}argumentValue(i,r){let a=r.dynamic;for(let u of this.references(i)){let l=!1,g=u;
for(;g.parent&&g.parent!==i.parent;){if(g=g.parent,e.default.isTryStatement(g)||e.default.isFunctionLike(g)){l=!1;break}e.default.isThrowStatement(g)&&(l=!0)}if(!l&&
(this.written(this.accessUse(u))&&(a=!0),r.values.some(c=>!!c&&typeof c=="object"))){let c=u.parent;!(e.default.isPropertyAccessExpression(c)&&c.expression===u&&
["includes","join"].includes(c.name.text)&&e.default.isCallExpression(c.parent)&&c.parent.expression===c&&this.builtinIntact("Array")&&r.values.every(A=>Array.isArray(
A)&&A.every(v=>v===null||["string","number","boolean","undefined"].includes(typeof v))))&&this.objectReferenceUnsafe(u,r)&&(a=!0)}}return{...r,dynamic:a}}methodReplacementConstructor(i,r,a=new Set){
if(i=this.unwrapped(i),a.has(i)||a.size>8)return!1;a=new Set(a).add(i);let u=this.symbol(i);u&&u.flags&e.default.SymbolFlags.Alias&&(u=this.checker?.getAliasedSymbol(
u));let l=u?.valueDeclaration;return l===r?!this.references(r).some(g=>this.written(this.accessUse(g))):!!l&&e.default.isVariableDeclaration(l)&&e.default.isVariableDeclarationList(
l.parent)&&!!(l.parent.flags&e.default.NodeFlags.Const)&&!this.references(l).some(g=>this.written(g))&&!!l.initializer&&this.methodReplacementConstructor(l.initializer,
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
u.parent.flags&e.default.NodeFlags.Const&&u.initializer){let l=g=>{for(let c=g.parent;c;c=c.parent){if(e.default.isPropertyDeclaration(c)&&!c.modifiers?.some(F=>F.
kind===e.default.SyntaxKind.StaticKeyword))return c;if(e.default.isFunctionLike(c)){if((e.default.isArrowFunction(c)||e.default.isFunctionExpression(c))&&e.default.
isExternalModule(c.getSourceFile())&&!c.asteriskToken&&!c.modifiers?.some(F=>F.kind===e.default.SyntaxKind.AsyncKeyword)){let F=c;for(;(e.default.isParenthesizedExpression(
F.parent)||e.default.isAsExpression(F.parent)||e.default.isTypeAssertionExpression(F.parent)||e.default.isNonNullExpression(F.parent)||e.default.isSatisfiesExpression(
F.parent))&&F.parent.expression===F;)F=F.parent;let A=e.default.isCallExpression(F.parent)&&F.parent.expression===F,v=!1;if(A&&e.default.isFunctionExpression(c)&&
!c.name){let S=L=>{e.default.isIdentifier(L)&&L.text==="arguments"&&(v=!0),v||e.default.forEachChild(L,S)};S(c)}if(A&&(!e.default.isFunctionExpression(c)||!c.name&&
!v))continue}return c}if(e.default.isSourceFile(c))return c}return g.getSourceFile()};return u.getSourceFile()===i.getSourceFile()&&i.getStart()<u.getEnd()&&l(u)===
l(i)?void 0:this.methodReplacementCallable(u.initializer,r)}}}methodReplacements(i){let r=this.methodReplacementState,a=r.byMethod.get(i);if(a)return a;if(!r.indexed){
r.indexed=!0;let g=c=>{if(!e.default.isTypeNode(c)){if(e.default.isBinaryExpression(c)&&c.operatorToken.kind===e.default.SyntaxKind.EqualsToken){let F=re(this.unwrapped(
c.left),this.checker);F&&r.writes.push({...F,value:c.right})}if(e.default.isCallExpression(c)&&c.arguments.length===2){let F=re(this.unwrapped(c.expression),this.
checker),A=this.unwrapped(c.arguments[1]);if(F?.name==="assign"&&this.standard(this.unwrapped(F.receiver),"Object")&&this.builtinIntact("Object")&&e.default.isObjectLiteralExpression(
A)&&A.properties.every(v=>(e.default.isPropertyAssignment(v)||e.default.isShorthandPropertyAssignment(v))&&ie(v.name)!==void 0)){let v=new Map;for(let S of A.properties)
e.default.isPropertyAssignment(S)&&ie(S.name)!=="__proto__"?v.set(ie(S.name),S.initializer):e.default.isShorthandPropertyAssignment(S)&&v.set(S.name.text,S.name);
for(let[S,L]of v)r.writes.push({receiver:c.arguments[0],name:S,value:L})}}e.default.forEachChild(c,g)}};for(let c of this.sources.length?this.sources:[i.getSourceFile()])
g(c)}let u=[],l=ie(i.name);for(let g of r.writes){if(!l||g.name!==l||!this.methodReplacementReceiver(g.receiver,i))continue;let c=this.methodReplacementCallable(
g.value);!c?.body||c.asteriskToken||c.modifiers?.some(F=>F.kind===e.default.SyntaxKind.AsyncKeyword)||c.parameters.some(F=>!e.default.isIdentifier(F.name)||F.dotDotDotToken||
F.initializer)||u.push(c)}return r.byMethod.set(i,u),u}methodValue(i,r,a=new Set){if(!i.body||a.has(i)||a.size>40||!e.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(A=>A.kind===e.default.SyntaxKind.ProtectedKeyword||A.kind===e.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(A=>A.kind===e.default.SyntaxKind.AsyncKeyword||
A.kind===e.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(A=>!e.default.isIdentifier(A.name)||A.dotDotDotToken||A.initializer))return{values:[],
dynamic:!0};let u=this.methodReplacements(i),l=u.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(A=>this.written(this.accessUse(A))),g=this.
fork();for(let[A,v]of this.runtimeParameters(i).entries())g.bindings.set(v,this.argumentValue(v,r[A]??{values:[],dynamic:!0}));let c=new Set(a).add(i),F=Pe([g.blockValue(
i.body,c),...u.map(A=>{if(!A.body)return{values:[],dynamic:!0};let v=this.fork();for(let[L,W]of this.runtimeParameters(A).entries())v.bindings.set(W,this.argumentValue(
W,r[L]??{values:[],dynamic:!0}));let S=new Set(c).add(A);return e.default.isBlock(A.body)?v.blockValue(A.body,S):v.evaluate(A.body,S)})]);return l?{...F,dynamic:!0,
classDomain:void 0}:F}runtimeParameters(i){return i.parameters.filter(r=>!e.default.isIdentifier(r.name)||r.name.text!=="this")}functionValue(i,r){let a=this.symbol(
i.expression);a&&a.flags&e.default.SymbolFlags.Alias&&(a=this.checker?.getAliasedSymbol(a));let u=a?.valueDeclaration;if(u&&e.default.isMethodDeclaration(u))return this.
methodValue(u,i.arguments.map(F=>this.evaluate(F,r)),r);let l=u&&e.default.isFunctionDeclaration(u)?u:u&&e.default.isVariableDeclaration(u)&&e.default.isVariableDeclarationList(
u.parent)&&u.parent.flags&e.default.NodeFlags.Const&&u.initializer&&e.default.isArrowFunction(u.initializer)?u.initializer:void 0;if(!l?.body||l.getSourceFile().
isDeclarationFile||!u||r.has(l)||r.size>40||l.modifiers?.some(F=>F.kind===e.default.SyntaxKind.AsyncKeyword)||e.default.isFunctionDeclaration(l)&&l.asteriskToken||
l.parameters.some(F=>!e.default.isIdentifier(F.name)||F.dotDotDotToken||F.initializer)||this.references(u).some(F=>this.written(this.accessUse(F))))return;let g=this.
fork();for(let[F,A]of this.runtimeParameters(l).entries()){let v=this.evaluate(i.arguments[F],r);g.bindings.set(A,this.argumentValue(A,v))}let c=new Set(r).add(
l);return e.default.isBlock(l.body)?g.blockValue(l.body,c):g.evaluate(l.body,c)}exported(i){if(!e.default.isVariableDeclaration(i)||!e.default.isVariableDeclarationList(
i.parent)||!e.default.isVariableStatement(i.parent.parent))return!1;let r=i.parent.parent,a=r.parent;if(!e.default.isSourceFile(a))return!1;if(r.modifiers?.some(
g=>g.kind===e.default.SyntaxKind.ExportKeyword))return!0;let u=i.name,l=u&&this.checker?.getSymbolAtLocation(u);return!!l&&a.statements.some(g=>e.default.isExportDeclaration(
g)&&g.exportClause&&e.default.isNamedExports(g.exportClause)&&g.exportClause.elements.some(c=>this.checker?.getExportSpecifierLocalTargetSymbol(c)===l))}inputOwned(i){
if(et(i).some(c=>we(e.default.isCallExpression(c.expression)?c.expression.expression:c.expression,i.getSourceFile(),this.checker)==="Input"))return!0;if(!e.default.
isClassDeclaration(i.parent))return!1;let r=ze(i.parent,this.checker),a=r&&Oe(r.expression,this)?.get("inputs");if(!a)return!1;let u=this.evaluate(a),l=ie(i.name),
g=u.values.flatMap(c=>Array.isArray(c)?c:[c]);return u.dynamic||g.some(c=>typeof c=="string"?c.split(":")[0].trim()===l:c&&typeof c=="object"&&!Array.isArray(c)?
c.name===l:!0)}accessUse(i){let r=i;for(;(e.default.isPropertyAccessExpression(r.parent)||e.default.isElementAccessExpression(r.parent))&&r.parent.expression===
r||(e.default.isParenthesizedExpression(r.parent)||e.default.isAsExpression(r.parent)||e.default.isTypeAssertionExpression(r.parent)||e.default.isNonNullExpression(
r.parent)||e.default.isSatisfiesExpression(r.parent))&&r.parent.expression===r;)r=r.parent;return r}written(i){let r=i;for(;;){let u=r.parent;if((e.default.isParenthesizedExpression(
u)||e.default.isAsExpression(u)||e.default.isTypeAssertionExpression(u)||e.default.isNonNullExpression(u)||e.default.isSatisfiesExpression(u))&&u.expression===r||
e.default.isPropertyAssignment(u)&&u.initializer===r||e.default.isShorthandPropertyAssignment(u)&&u.name===r||(e.default.isSpreadElement(u)||e.default.isSpreadAssignment(
u))&&u.expression===r||e.default.isArrayLiteralExpression(u)&&u.elements.some(l=>l===r)||e.default.isObjectLiteralExpression(u)&&u.properties.some(l=>l===r))r=u;else
break}let a=r.parent;return e.default.isBinaryExpression(a)&&a.left===r&&a.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&a.operatorToken.kind<=e.default.
SyntaxKind.LastAssignment||(e.default.isForOfStatement(a)||e.default.isForInStatement(a))&&a.initializer===r||(e.default.isPrefixUnaryExpression(a)||e.default.isPostfixUnaryExpression(
a))&&[e.default.SyntaxKind.PlusPlusToken,e.default.SyntaxKind.MinusMinusToken].includes(a.operator)||e.default.isDeleteExpression(a)}objectReferenceUnsafe(i,r){
let a=this.accessUse(i);if(this.written(a)||e.default.isCallExpression(a.parent)&&a.parent.expression===a)return!0;let u=r.values,l=i;for(;l!==a;){let g=l.parent;
if(e.default.isPropertyAccessExpression(g)||e.default.isElementAccessExpression(g)){let c=e.default.isPropertyAccessExpression(g)?g.name.text:g.argumentExpression&&
(e.default.isStringLiteralLike(g.argumentExpression)||e.default.isNumericLiteral(g.argumentExpression))?g.argumentExpression.text:void 0;if(c===void 0){if(u.some(
F=>!F||typeof F!="object"||Object.values(F).some(A=>A!==null&&typeof A=="object")))return!0;u=u.flatMap(F=>Object.values(F)),l=g;continue}u=u.flatMap(F=>F&&typeof F==
"object"?[F[c]??ce]:[ce])}l=g}return u.some(g=>g===ce||!!g&&typeof g=="object")}closedComputedBody(i){if(!i.modifiers?.some(u=>u.kind===e.default.SyntaxKind.ReadonlyKeyword)||
i.modifiers.some(u=>u.kind===e.default.SyntaxKind.StaticKeyword)||this.inputOwned(i)||e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(i.parent)||
this.references(i).some(u=>this.written(this.accessUse(u))))return;let r=i.initializer;if(!r||!e.default.isCallExpression(r)||we(r.expression,r.getSourceFile(),
this.checker)!=="computed")return;let a=r.arguments[0];return a&&e.default.isArrowFunction(a)&&!a.parameters.length?a.body:void 0}computedMemberValue(i,r=new Set){
let a=this.closedComputedBody(i);return a?{...e.default.isBlock(a)?this.blockValue(a,r):this.evaluate(a,r),classDomain:a}:{values:[],dynamic:!0}}computedCallBody(i){
let r=this.symbol(i.expression)?.valueDeclaration;return r&&e.default.isPropertyDeclaration(r)?this.closedComputedBody(r):void 0}trustedInputRead(i){if(!e.default.
isCallExpression(i)||i.arguments.length||!e.default.isPropertyAccessExpression(i.expression)||i.expression.expression.kind!==e.default.SyntaxKind.ThisKeyword)return!1;
let r=this.symbol(i.expression)?.valueDeclaration;if(!r||!e.default.isPropertyDeclaration(r)||!r.modifiers?.some(u=>u.kind===e.default.SyntaxKind.ReadonlyKeyword)||
r.modifiers.some(u=>u.kind===e.default.SyntaxKind.StaticKeyword)||!e.default.isClassDeclaration(r.parent)||this.computedOwnerEscaped(r.parent)||this.references(
r).some(u=>this.written(this.accessUse(u))))return!1;let a=r.initializer;return!!a&&e.default.isCallExpression(a)&&we(a.expression,a.getSourceFile(),this.checker)===
"input"}classGuardIntact(){if(!this.builtinIntact("RegExp"))return!1;let i=!0,r=a=>{if(!i||e.default.isTypeNode(a))return;let u=re(a,this.checker);if(e.default.
isIdentifier(a)&&["Function","eval"].includes(a.text)&&this.standard(a,a.text)&&(i=!1),u?.name&&["getPrototypeOf","setPrototypeOf"].includes(u.name)&&(i=!1),this.
unknownIntrinsicMember(a,"RegExp")&&(i=!1),u?.name&&["constructor","__proto__","prototype"].includes(u.name)&&!(u.name==="prototype"&&this.standard(u.receiver,"\
Object"))&&(i=!1),u&&this.standard(u.receiver,"Object")&&(u.name===void 0||["getPrototypeOf","setPrototypeOf"].includes(u.name))&&(i=!1),e.default.isIdentifier(
a)&&a.text==="Object"&&this.standard(a,"Object")&&this.accessUse(a)===a&&(i=!1),e.default.isBindingElement(a)){let l=a.propertyName?e.default.isComputedPropertyName(
a.propertyName)?ke(a.propertyName.expression,this.checker):ie(a.propertyName):ie(a.name);(l===void 0?a.propertyName&&e.default.isComputedPropertyName(a.propertyName):
["constructor","prototype","__proto__"].includes(l))&&(i=!1)}if(e.default.isElementAccessExpression(a)&&this.standard(a.expression,"Object")&&(i=!1),e.default.isIdentifier(
a)&&a.text==="Reflect"&&this.standard(a,"Reflect")&&(i=!1),(e.default.isPropertyAccessExpression(a)&&["test","exec"].includes(a.name.text)&&this.written(a)||e.default.
isElementAccessExpression(a)&&a.argumentExpression&&(!e.default.isStringLiteralLike(a.argumentExpression)||["test","exec"].includes(a.argumentExpression.text))&&
this.written(a)&&/RegExp|prototype/.test(a.expression.getText()))&&(i=!1),e.default.isCallExpression(a)&&re(a.expression,this.checker)){let l=re(a.expression,this.
checker).name;if((l==="getPrototypeOf"||l==="setPrototypeOf")&&(i=!1),l==="defineProperty"){let g=this.evaluate(a.arguments[1]);(g.dynamic||g.values.some(c=>c===
"test"||c==="exec"))&&(i=!1)}if(l&&["defineProperties","assign"].includes(l))for(let g of a.arguments.slice(1))e.default.isObjectLiteralExpression(g)&&g.properties.
some(c=>["test","exec"].includes(ie(c.name)??""))&&(i=!1)}e.default.forEachChild(a,r)};for(let a of this.sources)r(a);return i}computedOwnerEscaped(i){if(i.heritageClauses?.
some(l=>l.token===e.default.SyntaxKind.ExtendsKeyword))return!0;if(!this.ownerExposure.indexed){this.ownerExposure.indexed=!0;let l=v=>{v&&v.flags&e.default.SymbolFlags.
Alias&&(v=this.checker?.getAliasedSymbol(v));let S=v?.valueDeclaration;S&&e.default.isClassDeclaration(S)&&this.ownerExposure.owners.add(S)},g=new Set,c=v=>{if(!(!v||
g.has(v))){if(g.add(v),v.isUnionOrIntersection()){for(let S of v.types)c(S);return}for(let S of v.aliasTypeArguments??[])c(S);if(v.flags&e.default.TypeFlags.Object&&
v.objectFlags&e.default.ObjectFlags.Reference)for(let S of this.checker?.getTypeArguments(v)??[])c(S);if(!v.getConstructSignatures().length&&(l(v.getSymbol()),v.
isClassOrInterface()))for(let S of v.getBaseTypes()??[])c(S)}},F=v=>{e.default.isTypeReferenceNode(v)&&l(this.checker?.getSymbolAtLocation(v.typeName)),e.default.
forEachChild(v,F)},A=v=>{if(e.default.isTypeNode(v)){F(v);return}if((e.default.isIdentifier(v)&&!(e.default.isPropertyAccessExpression(v.parent)&&v.parent.name===
v)||e.default.isPropertyAccessExpression(v))&&!e.default.isImportSpecifier(v.parent)&&!e.default.isImportClause(v.parent)&&!e.default.isExportSpecifier(v.parent)&&
!e.default.isExportAssignment(v.parent)){let S=this.symbol(v);S&&S.flags&e.default.SymbolFlags.Alias&&(S=this.checker?.getAliasedSymbol(S));let L=S?.valueDeclaration;
L&&e.default.isClassDeclaration(L)&&v!==L.name&&l(S)}e.default.isNewExpression(v)&&(l(this.symbol(this.unwrapped(v.expression))),c(this.checker?.getTypeAtLocation(
v))),(e.default.isAsExpression(v)||e.default.isTypeAssertionExpression(v))&&(c(this.checker?.getTypeAtLocation(v.expression)),c(this.checker?.getTypeAtLocation(
v))),(e.default.isParameter(v)||e.default.isPropertyDeclaration(v)||e.default.isVariableDeclaration(v)||e.default.isPropertyAccessExpression(v)||e.default.isElementAccessExpression(
v)||e.default.isCallExpression(v))&&c(this.checker?.getTypeAtLocation(v)),e.default.isClassDeclaration(v)&&v.heritageClauses?.some(S=>S.token===e.default.SyntaxKind.
ExtendsKeyword)&&c(this.checker?.getTypeAtLocation(v)),e.default.forEachChild(v,A)};for(let v of this.sources)A(v)}if(this.ownerExposure.owners.has(i))return!0;
let r=this.computedOwnerEscapeCache.get(i);if(r!==void 0)return r;let a=!1,u=l=>{if(!(a||e.default.isClassDeclaration(l)||e.default.isClassExpression(l)||e.default.
isFunctionDeclaration(l)||e.default.isFunctionExpression(l)||(e.default.isMethodDeclaration(l)||e.default.isGetAccessorDeclaration(l)||e.default.isSetAccessorDeclaration(
l))&&l.parent!==i)){if(l.kind===e.default.SyntaxKind.ThisKeyword){let g=l,c=!1;for(;(e.default.isParenthesizedExpression(g.parent)||e.default.isAsExpression(g.parent)||
e.default.isTypeAssertionExpression(g.parent)||e.default.isNonNullExpression(g.parent))&&g.parent.expression===g;)c||=e.default.isAsExpression(g.parent)||e.default.
isTypeAssertionExpression(g.parent),g=g.parent;let F=g.parent;(c||!(e.default.isPropertyAccessExpression(F)||e.default.isElementAccessExpression(F))||F.expression!==
g||e.default.isElementAccessExpression(F)&&this.written(this.accessUse(F)))&&(a=!0)}e.default.forEachChild(l,u)}};for(let l of i.members)!e.default.isClassStaticBlockDeclaration(
l)&&!(e.default.canHaveModifiers(l)&&e.default.getModifiers(l)?.some(g=>g.kind===e.default.SyntaxKind.StaticKeyword))&&u(l);return this.computedOwnerEscapeCache.
set(i,a),a}references(i){let r=this.referenceCache.get(i);if(r)return r;let a=i.name,u=a?this.checker?.getSymbolAtLocation(a):void 0;if(!u)return[];u.flags&e.default.
SymbolFlags.Alias&&(u=this.checker?.getAliasedSymbol(u));let l=c=>{if(!e.default.isTypeNode(c)){if(e.default.isPropertyAccessExpression(c)||e.default.isIdentifier(
c)&&!(e.default.isPropertyAccessExpression(c.parent)&&c.parent.name===c)){let F=this.symbol(c);if(F&&F.flags&e.default.SymbolFlags.Alias&&(F=this.checker?.getAliasedSymbol(
F)),F){let A=this.referenceState.bySymbol.get(F)??[];A.push(c),this.referenceState.bySymbol.set(F,A)}}e.default.forEachChild(c,l)}};for(let c of this.sources.length?
this.sources:[i.getSourceFile()])this.referenceState.indexed.has(c)||(this.referenceState.indexed.add(c),l(c));let g=(u?this.referenceState.bySymbol.get(u)??[]:
[]).filter(c=>c!==a);return this.referenceCache.set(i,g),g}declarationValue(i,r=new Set){let a=this.evaluate(i.initializer,r),u=e.default.isVariableDeclaration(
i)?!(e.default.isVariableDeclarationList(i.parent)&&i.parent.flags&e.default.NodeFlags.Const):e.default.isPropertyDeclaration(i)?!i.modifiers?.some(g=>g.kind===
e.default.SyntaxKind.ReadonlyKeyword)||this.inputOwned(i):!1;e.default.isPropertyDeclaration(i)&&e.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(
i.parent)&&(u=!0);let l=[];for(let g of this.references(i)){let c=g.parent;if(this.written(this.accessUse(g))&&(u=!0),e.default.isBinaryExpression(c)&&c.left===
g&&c.operatorToken.kind>=e.default.SyntaxKind.FirstAssignment&&c.operatorToken.kind<=e.default.SyntaxKind.LastAssignment?(u=!0,c.operatorToken.kind===e.default.
SyntaxKind.EqualsToken&&l.push(this.evaluate(c.right,r))):(e.default.isPostfixUnaryExpression(c)||e.default.isPrefixUnaryExpression(c)&&[e.default.SyntaxKind.PlusPlusToken,
e.default.SyntaxKind.MinusMinusToken].includes(c.operator))&&(u=!0),a.values.some(F=>!!F&&typeof F=="object")){(this.exported(i)||e.default.isPropertyDeclaration(
i)&&!i.modifiers?.some(L=>L.kind===e.default.SyntaxKind.PrivateKeyword))&&(u=!0);let F=e.default.isShorthandPropertyAssignment(c)||e.default.isPropertyAssignment(
c)?c.parent:void 0,A=F&&e.default.isObjectLiteralExpression(F)&&e.default.isCallExpression(F.parent)&&wo(F.parent.expression,F.getSourceFile(),this.checker),v=e.default.
isCallExpression(c)&&this.hasOwnCall(c)&&c.arguments[0]===g,S=e.default.isSpreadAssignment(c)&&a.values.every(L=>!!L&&typeof L=="object"&&!Array.isArray(L)&&Object.
values(L).every(W=>W===null||typeof W!="object"));!A&&!S&&!v&&this.objectReferenceUnsafe(g,a)&&(u=!0)}}return{...Pe([a,...l]),dynamic:u||a.dynamic||l.some(g=>g.
dynamic)}}parameterValues(i,r){let a=i.parent,u=e.default.isArrowFunction(a)&&e.default.isVariableDeclaration(a.parent)&&e.default.isVariableDeclarationList(a.parent.
parent)&&a.parent.parent.flags&e.default.NodeFlags.Const?a.parent:e.default.isMethodDeclaration(a)&&a.modifiers?.some(v=>v.kind===e.default.SyntaxKind.PrivateKeyword)?
a:void 0;if(!u||this.exported(u)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let l=this.references(u),g=a.parameters.indexOf(i);if(!l.length)return{
values:[],dynamic:!0};let c=l.map(v=>e.default.isCallExpression(v.parent)&&v.parent.expression===v&&v.parent.arguments[g]?this.evaluate(v.parent.arguments[g],r):
{values:[],dynamic:!0}),F=Pe(c),A=this.references(i).some(v=>this.written(this.accessUse(v))||F.values.some(S=>!!S&&typeof S=="object")&&this.objectReferenceUnsafe(
v,F));return{...F,dynamic:F.dynamic||A}}mapKeys(i,r){let a=this.symbol(i)?.valueDeclaration;if(!a||!(e.default.isVariableDeclaration(a)||e.default.isPropertyDeclaration(
a))||!a.initializer||!e.default.isNewExpression(a.initializer))return{values:[],dynamic:!0};if(this.exported(a)||(e.default.isVariableDeclaration(a)?!(e.default.
isVariableDeclarationList(a.parent)&&a.parent.flags&e.default.NodeFlags.Const):!a.modifiers?.some(g=>g.kind===e.default.SyntaxKind.PrivateKeyword)))return{values:[],
dynamic:!0};let u=this.symbol(a.initializer.expression);if(u?.name!=="Map"||!u.declarations?.some(g=>this.libraries.some(c=>H(c,g.getSourceFile().fileName))))return{
values:[],dynamic:!0};if(a.initializer.arguments?.length)return{values:[],dynamic:!0};let l=[];for(let g of this.references(a)){let c=g.parent;if(!(e.default.isForOfStatement(
c)&&c.expression===g)){if(!e.default.isPropertyAccessExpression(c)||c.expression!==g||!e.default.isCallExpression(c.parent)||c.parent.expression!==c){l.push({values:[],
dynamic:!0});continue}c.name.text==="set"?(l.push(this.evaluate(c.parent.arguments[0],r)),e.default.isExpressionStatement(c.parent.parent)||l.push({values:[],dynamic:!0})):
["get","has","delete","clear","entries","keys","values"].includes(c.name.text)||l.push({values:[],dynamic:!0})}}return l.length?Pe(l):{values:[],dynamic:!0}}evaluate(i,r=new Set){
if(!i||r.has(i)||r.size>40)return{values:[],dynamic:!0};r=new Set(r).add(i);let a=u=>this.evaluate(u,r);if(e.default.isStringLiteralLike(i)||e.default.isNumericLiteral(
i))return{values:[e.default.isNumericLiteral(i)?Number(i.text):i.text],dynamic:!1};if(i.kind===e.default.SyntaxKind.TrueKeyword||i.kind===e.default.SyntaxKind.FalseKeyword)
return{values:[i.kind===e.default.SyntaxKind.TrueKeyword],dynamic:!1};if(i.kind===e.default.SyntaxKind.NullKeyword)return{values:[null],dynamic:!1};if(e.default.
isIdentifier(i)&&i.text==="undefined"&&this.checker&&!this.checker.getSymbolAtLocation(i)?.declarations?.length)return{values:[void 0],dynamic:!1};if(e.default.
isParenthesizedExpression(i)||e.default.isAsExpression(i)||e.default.isTypeAssertionExpression(i)||e.default.isNonNullExpression(i)||e.default.isSatisfiesExpression(
i))return a(i.expression);if(e.default.isConditionalExpression(i))return vo(a(i.condition),()=>a(i.whenTrue),()=>a(i.whenFalse));if(e.default.isPrefixUnaryExpression(
i)){let u=a(i.operand);return i.operator===e.default.SyntaxKind.ExclamationToken?{values:fe(u.values).filter(l=>l!==ce).map(l=>!l),dynamic:u.dynamic}:[e.default.
SyntaxKind.PlusToken,e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.TildeToken].includes(i.operator)?{values:u.values.filter(l=>typeof l=="number").map(l=>i.
operator===e.default.SyntaxKind.MinusToken?-l:i.operator===e.default.SyntaxKind.TildeToken?~l:l),dynamic:u.dynamic||!u.values.every(l=>typeof l=="number")}:{values:[],
dynamic:!0}}if(e.default.isBinaryExpression(i)){let u=a(i.left);if(i.operatorToken.kind===e.default.SyntaxKind.BarBarToken)return ln(u,()=>a(i.right),"||");if(i.
operatorToken.kind===e.default.SyntaxKind.QuestionQuestionToken)return ln(u,()=>a(i.right),"??");if(i.operatorToken.kind===e.default.SyntaxKind.AmpersandAmpersandToken)
return ln(u,()=>a(i.right),"&&");let l=a(i.right);if([e.default.SyntaxKind.MinusToken,e.default.SyntaxKind.AsteriskToken,e.default.SyntaxKind.SlashToken,e.default.
SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let g=[],c=!1;for(let F of fe(u.values))for(let A of fe(l.values)){if(!We(F)||!We(A)){c=!0;continue}let v=Number(
F),S=Number(A),L=i.operatorToken.kind===e.default.SyntaxKind.MinusToken?v-S:i.operatorToken.kind===e.default.SyntaxKind.AsteriskToken?v*S:i.operatorToken.kind===
e.default.SyntaxKind.SlashToken?v/S:v%S;Number.isFinite(L)?g.push(L):c=!0}return{values:g.slice(0,128),dynamic:u.dynamic||l.dynamic||c||!g.length||g.length>128}}
if(i.operatorToken.kind===e.default.SyntaxKind.PlusToken)return $n(u,l)}if(e.default.isTemplateExpression(i)){let u={values:[i.head.text],dynamic:!1};for(let l of i.
templateSpans){let g=a(l.expression),c=[],F=!1;for(let v of u.values)for(let S of fe(g.values))We(S)?c.push(`${String(v)}${String(S)}${l.literal.text}`):F=!0;g.
dynamic&&c.push(...u.values,l.literal.text);let A=[];for(let v of De(u))for(let S of De(g))We(S)&&A.push(`${String(v)}${String(S)}${l.literal.text}`);u={values:c.
slice(0,128),dynamic:u.dynamic||g.dynamic||F||c.length>128,fragments:u.dynamic||g.dynamic||F,completeValues:A.slice(0,128)}}return u}if(e.default.isArrayLiteralExpression(
i)){let u=i.elements.map(g=>e.default.isSpreadElement(g)?a(g.expression):a(g)),l=u.flatMap(g=>g.values);return qn.set(l,Pe(u)),{values:[l],dynamic:u.some(g=>g.dynamic),
fragments:u.some(g=>g.fragments)}}if(e.default.isObjectLiteralExpression(i)){let u={},l=!1,g=!1;for(let c of i.properties){if(e.default.isSpreadAssignment(c)){let v=a(
c.expression);l||=v.dynamic,g||=!!v.fragments;for(let S of v.values)S&&typeof S=="object"&&!Array.isArray(S)&&Object.assign(u,S);continue}let F=ie(c.name);if(!F){
l=!0;continue}let A=e.default.isPropertyAssignment(c)?a(c.initializer):e.default.isShorthandPropertyAssignment(c)?a(c.name):{values:[],dynamic:!0};u[F]=So(A),l||=
A.dynamic,g||=!!A.fragments}return{values:[u],dynamic:l,fragments:g}}if(e.default.isCallExpression(i)&&e.default.isPropertyAccessExpression(i.expression)&&i.expression.
expression.kind===e.default.SyntaxKind.ThisKeyword&&i.arguments.length===0){let u=this.symbol(i.expression)?.valueDeclaration;if(u&&e.default.isPropertyDeclaration(
u)&&u.modifiers?.some(l=>l.kind===e.default.SyntaxKind.ReadonlyKeyword)){let l=i.parent;for(;l&&!e.default.isClassDeclaration(l);)l=l.parent;if(l===u.parent)return this.
computedMemberValue(u,r)}}if(e.default.isCallExpression(i)){let u=this.functionValue(i,r);if(u)return u}if(e.default.isElementAccessExpression(i)){let u=a(i.expression),
l=a(i.argumentExpression),g=[];for(let c of u.values)for(let F of l.values)c&&typeof c=="object"&&(typeof F=="string"||typeof F=="number")&&g.push(Object.hasOwn(
c,F)?c[String(F)]:ce);return{values:fe(g).filter(c=>c!==ce),dynamic:u.dynamic||l.dynamic||!g.length||g.includes(ce)}}if(e.default.isPropertyAccessExpression(i)){
let u=a(i.expression),l=[];for(let g of u.values)g&&typeof g=="object"&&!Array.isArray(g)&&g[i.name.text]!==void 0&&l.push(g[i.name.text]);if(l.length)return{values:l,
dynamic:u.dynamic||l.includes(ce)}}if(e.default.isIdentifier(i)||e.default.isPropertyAccessExpression(i)){let u=this.symbol(i);if(u&&u.flags&e.default.SymbolFlags.
Alias)try{u=this.checker.getAliasedSymbol(u)}catch{return{values:[],dynamic:!0}}let l=u?.valueDeclaration??u?.declarations?.[0];if(l&&this.bindings.has(l)){let g=this.
bindings.get(l),c=this.references(l).flatMap(F=>e.default.isBinaryExpression(F.parent)&&F.parent.left===F&&F.parent.operatorToken.kind===e.default.SyntaxKind.EqualsToken?
[a(F.parent.right)]:[]);return c.length?{...Pe([g,...c]),dynamic:!0}:g}if(l&&e.default.isParameter(l))return this.parameterValues(l,r);if(l&&e.default.isBindingElement(
l)&&e.default.isArrayBindingPattern(l.parent)&&l.parent.elements[0]===l&&e.default.isVariableDeclaration(l.parent.parent)){let g=l.parent.parent.parent;if(e.default.
isVariableDeclarationList(g)&&e.default.isForOfStatement(g.parent))return this.mapKeys(g.parent.expression,r)}if(l&&e.default.isVariableDeclaration(l)&&!l.initializer&&
e.default.isVariableDeclarationList(l.parent)&&e.default.isForOfStatement(l.parent.parent)){let g=a(l.parent.parent.expression);return{values:g.values.flatMap(c=>Array.
isArray(c)?c:[]),dynamic:!(l.parent.flags&e.default.NodeFlags.Const)||g.dynamic||g.values.some(c=>!Array.isArray(c))}}if(l&&(e.default.isVariableDeclaration(l)||
e.default.isPropertyDeclaration(l)||e.default.isPropertyAssignment(l)))return this.declarationValue(l,r);if(!this.checker&&e.default.isIdentifier(i)){for(let g of i.
getSourceFile().statements)if(e.default.isVariableStatement(g)){for(let c of g.declarationList.declarations)if(e.default.isIdentifier(c.name)&&c.name.text===i.text)
return a(c.initializer)}}}return{values:[],dynamic:!0}}};function Bt(f){for(;e.default.isParenthesizedExpression(f)||e.default.isAsExpression(f);)f=f.expression;
return f}function Oe(f,i,r=new Set){if(f=Bt(f),r.has(f)||r.size>40)return;if(r=new Set(r).add(f),!e.default.isObjectLiteralExpression(f)){let u=i.checker?.getSymbolAtLocation(
f);u?.flags&&u.flags&e.default.SymbolFlags.Alias&&(u=i.checker?.getAliasedSymbol(u));let l=u?.valueDeclaration;return l&&e.default.isVariableDeclaration(l)&&l.initializer&&
l.initializer!==f?Oe(l.initializer,i,r):void 0}let a=new Map;for(let u of f.properties)if(e.default.isPropertyAssignment(u)){let l=ie(u.name);l&&a.set(l,u.initializer)}else
e.default.isShorthandPropertyAssignment(u)&&a.set(u.name.text,u.name);return a}function ae(f){return f.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
ae({values:i,dynamic:!1}):[])}var yo=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function ss(f){let i=[],r=new cn;for(let[a,u]of f){if(!a.endsWith(".ts"))continue;let l=e.default.createSourceFile(a,u,e.default.ScriptTarget.Latest,!0);for(let g of gt(
l)){let c=ze(g);if(!c)continue;let F=Oe(c.expression,r),A=ae(r.evaluate(F?.get("selector")))[0];A&&i.push({file:a,name:g.name?.text??"(anonymous)",selector:A,kind:c.
kind})}}return i.sort((a,u)=>a.file.localeCompare(u.file)||a.name.localeCompare(u.name))}async function as(f){let i=f.policy.checks;if(!i)return{status:"not_con\
figured",valid:!f.requireSourceChecks&&f.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let r=I.default.resolve(f.root),a=I.default.resolve(
r,f.config.output),u=new Map,l=[],g=[],c=0,F=new Set,A=t=>{let n=JSON.stringify([t.file,t.line,t.column,t.rule,t.source,t.message,t.severity]);F.has(n)||(F.add(
n),l.push(t))},v=new Map,S={policy:f.policy,emit:A,recordProperty(t,n){let s=v.get(t)??new Set;s.add(n),v.set(t,s)},checked:()=>{c++},utilities:await so()},L=(t,n,s=0)=>({
file:Ze(r,t),text:n,offset:s}),W=(t,n,s,o="",p=0,d="error",h)=>A(Le(L(t,o,p),n,d,s,d==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",h));async function ee(t){if(!H(r,t)){W(t,"source-error","Source path escapes the project root.");return}let n=I.default.
relative(r,t).split(I.default.sep),s=r;try{for(let o of n)if(s=I.default.join(s,o),(await Je.default.lstat(s)).isSymbolicLink()){W(t,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await Je.default.stat(t)).isFile()){W(t,"source-error","Expected a source file.");return}return await Je.default.
readFile(t,"utf8")}catch(o){W(t,"source-error",`Cannot read source: ${o.message}`);return}}let B=[];for(let t of i.i18n?.dictionaries??[]){let n=I.default.resolve(
r,t.file),s=await ee(n);if(s!==void 0)try{B.push((0,dn.readMessageDictionary)(s,t.complete))}catch(o){W(n,"source-error",`Cannot use message dictionary: ${o.message}`,
s)}}let j=i.i18n?(0,dn.createMessageChecks)(i.i18n,B,{messages:new Map(Object.entries(fo)),complete:!0}):void 0,_=(t,n,s,o,p)=>(d,h,m,x,y,w,E=[],b={start:y,end:w})=>{
c++;let C=s.slice(b.start,b.end).trim(),k=(0,ue.withBaselineSubject)(Le(L(t,n,o(y)),d,h,m,x,C),"i18n",m,C);A(p?(0,ue.withBaselineContext)(k,...p,...E):k)},ne=[],
J=I.default.join(r,"angular.json"),oe,le=!1;try{await Je.default.lstat(J),le=!0}catch(t){t.code!=="ENOENT"&&W(J,"source-error",`Cannot inspect Angular workspace\
: ${t.message}`)}if(le){let t=await ee(J);if(t!==void 0)try{let n=(0,ue.workspaceSourceRoots)(J,t);n.length===1&&(oe=n[0].styles);for(let{name:s,sourceRoot:o}of n){
let p=I.default.resolve(r,o),d=!H(a,p)&&!I.default.relative(r,p).split(I.default.sep).some(m=>mt.has(m));if(d&&i.source_roots.some(m=>H(I.default.resolve(r,m),p)))
continue;let h=i.excluded_projects?.find(m=>m.name===s);if(h)ne.push({name:s,source_root:o,reason:h.reason});else{let m=d&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";A(Le(L(J,t),"uncovered-project","warning",`Angular proj\
ect ${s} is outside the inspected source roots: ${o}.`,`${m} For an intentional exclusion, record ${JSON.stringify(s)} with a reason in checks.excluded_projects\
.`,s))}}}catch(n){W(J,"parse-error",n.message,t)}}async function Ee(t){if(!H(r,t))return W(t,"source-error","Source root escapes the project root."),0;if(H(a,t)||
I.default.relative(r,t).split(I.default.sep).some(n=>mt.has(n)))return 0;try{let n=await Je.default.lstat(t);if(n.isSymbolicLink())return W(t,"source-error","Sy\
mlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let p of(await Je.default.readdir(t)).sort())o+=await Ee(I.default.join(t,p));return o}
if(!n.isFile()||!is.has(I.default.extname(t)))return 0;let s=await ee(t);return s===void 0?0:(u.set(t,s),1)}catch(n){return W(t,"source-error",`Cannot enumerate\
 source: ${n.message}`),0}}for(let t of i.source_roots){let n=I.default.resolve(r,t);await Ee(n)||W(n,"source-error","Configured source root contains no inspect\
able source files.")}let ye=[],Ne=[];function ht(t){let n=r;for(let s of I.default.relative(r,t).split(I.default.sep)){n=I.default.join(n,s);try{if(he.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let Hn=i.local_component_roots===void 0?[r]:[];for(let t of i.local_component_roots??[]){let n=I.default.resolve(
r,t);if(!H(r,n)||H(a,n)||ht(n)||I.default.relative(r,n).split(I.default.sep).some(s=>mt.has(s.toLowerCase()))){W(n,"source-error","Local component root must be \
a project source directory without symlinks.");continue}try{if(he.default.statSync(n).isDirectory()){Hn.push(n);continue}}catch{}W(n,"source-error","Local compo\
nent root is not an accessible source directory.")}function pn(t){return/\.d\.(?:ts|mts|cts)$/.test(t)||I.default.basename(t)==="package.json"}function yt(t,n=!1){
let s=I.default.resolve(t);if(!n&&(pn(s)||/\.(?:js|mjs|cjs)$/.test(s))){let o=[...ye,...pn(s)?Ne:[]].find(p=>H(p,s));if(o)try{return H(he.default.realpathSync(o),
he.default.realpathSync(s))}catch{return!0}}return!(!H(r,s)||ht(s)||!n&&H(I.default.join(r,"node_modules"),s))}function fn(t,n=!1){let s=I.default.resolve(t);if(!yt(
s,n)){W(s,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=he.default.readFileSync(
s,"utf8");return!n&&H(r,s)&&!H(I.default.join(r,"node_modules"),s)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(s)&&!pn(s)&&_n(s,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&W(s,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function Ft(t,n=!1){let s=I.default.resolve(t);if(!yt(s,n))return(n||he.default.
existsSync(s))&&W(s,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return he.default.statSync(
s).isFile()}catch{return!1}}function bt(t,n=!1){let s=I.default.resolve(t);if(!n&&[...ye,...Ne].some(o=>H(o,s)))try{return[...ye,...Ne].some(o=>H(he.default.realpathSync(
o),he.default.realpathSync(s)))&&he.default.statSync(s).isDirectory()}catch{return!1}if(!H(r,s)||ht(s))return!1;try{return he.default.statSync(s).isDirectory()}catch{
return!1}}let Eo={useCaseSensitiveFileNames:e.default.sys.useCaseSensitiveFileNames,readFile:t=>fn(t,!0),fileExists:t=>Ft(t,!0),readDirectory:t=>(bt(t,!0)||W(I.default.
resolve(t),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},Gn=new Set;function _n(t,n){if(Gn.has(t))return;Gn.
add(t);let s=e.default.createSourceFile(t,n,e.default.ScriptTarget.Latest,!0),o=d=>{(d.startsWith(".")||I.default.isAbsolute(d))&&!yt(I.default.resolve(I.default.
dirname(t),d))&&W(t,"source-error",`Imported application source is outside the project or symlinked: ${d}`)};function p(d){(e.default.isImportDeclaration(d)||e.default.
isExportDeclaration(d))&&d.moduleSpecifier&&e.default.isStringLiteralLike(d.moduleSpecifier)&&o(d.moduleSpecifier.text),e.default.isImportTypeNode(d)&&e.default.
isLiteralTypeNode(d.argument)&&e.default.isStringLiteralLike(d.argument.literal)&&o(d.argument.literal.text),e.default.isCallExpression(d)&&d.expression.kind===
e.default.SyntaxKind.ImportKeyword&&d.arguments[0]&&e.default.isStringLiteralLike(d.arguments[0])&&o(d.arguments[0].text),e.default.forEachChild(d,p)}p(s);for(let d of s.
referencedFiles)o(d.fileName.startsWith(".")?d.fileName:"./"+d.fileName)}for(let[t,n]of u)t.endsWith(".ts")&&_n(t,n);let de={target:e.default.ScriptTarget.Latest,
module:e.default.ModuleKind.ESNext,moduleResolution:e.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let t=I.default.
resolve(r,i.tsconfig),n=await ee(t);if(n!==void 0){let s=e.default.parseConfigFileTextToJson(t,n);if(s.error)W(t,"parse-error",e.default.flattenDiagnosticMessageText(
s.error.messageText,`
`),n);else{let o=e.default.parseJsonConfigFileContent(s.config,Eo,I.default.dirname(t));de=o.options;for(let p of o.errors)p.code!==18003&&W(t,"parse-error",e.default.
flattenDiagnosticMessageText(p.messageText,`
`),n)}}}let Fe=e.default.createCompilerHost(de),Re=t=>Fe.getCanonicalFileName(I.default.normalize(t)),To=new Set([...u.keys()].map(Re)),nt=t=>To.has(Re(t)),Yn=e.default.
getDefaultLibFilePath(de),Se,Ge=I.default.join(r,"node_modules");try{he.default.statSync(Ge).isDirectory()&&ye.push(Ge,he.default.realpathSync(Ge))}catch{}if(he.default.
existsSync(Yn)&&(Se=I.default.dirname(Yn)),Se&&H(r,Se)&&!H(Ge,Se)&&ht(Se)&&(W(Se,"source-error","Packaged TypeScript library roots cannot traverse a source syml\
ink."),Se=void 0),Se){try{Ne.push(Se,he.default.realpathSync(Se))}catch{}Fe.getDefaultLibFileName=t=>I.default.join(Se,I.default.basename(e.default.getDefaultLibFilePath(
t))),Fe.getDefaultLibLocation=()=>Se}else!de.noLib&&[...u.keys()].some(t=>t.endsWith(".ts"))&&W([...u.keys()].find(t=>t.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let ko=t=>{let n=I.default.resolve(t);return H(r,n)&&!H(Ge,n)&&!ht(
n)?!0:[...ye,...Ne].some(s=>H(s,n))&&(bt(n)||Ft(n))},Qn=[...de.typeRoots??[],...de.rootDirs??[],...de.baseUrl?[de.baseUrl]:[]],Co=de.baseUrl??(typeof de.pathsBasePath==
"string"?de.pathsBasePath:i.tsconfig?I.default.dirname(I.default.resolve(r,i.tsconfig)):r);for(let t of Object.values(de.paths??{}))for(let n of t)Qn.push(I.default.
resolve(Co,n.split("*")[0]||"."));for(let t of Qn)ko(t)||W(I.default.resolve(t),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(Fe.readFile=t=>fn(t),Fe.fileExists=t=>Ft(t),Fe.directoryExists=t=>bt(t),Fe.realpath=t=>H(r,t)&&!H(Ge,t)?t:yt(t)?(()=>{
try{return he.default.realpathSync(t)}catch{return t}})():t,Fe.getDirectories=t=>bt(t)?he.default.readdirSync(t,{withFileTypes:!0}).filter(n=>bt(I.default.join(
t,n.name))).map(n=>n.name):[],Fe.readDirectory=()=>[],Fe.getCurrentDirectory=()=>r,Se)for(let t of de.lib??[])Ft(I.default.join(Se,t))||W(I.default.join(Se,t),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let Ce=e.default.createProgram([...u.keys()].filter(
t=>t.endsWith(".ts")),de,Fe),R=Ce.getTypeChecker(),V=new cn(R,Ne,void 0,void 0,Ce.getSourceFiles().filter(t=>!t.isDeclarationFile&&!H(Ge,t.fileName))),Wt=I.default.
join(a,"angular"),Zn=(0,ue.publicAngularEntries)(f.config).map(t=>I.default.join(Wt,t)),Ao=new Set(Zn.map(Re)),Jn=t=>t.text.startsWith(".")&&H(Wt,I.default.resolve(
I.default.dirname(t.getSourceFile().fileName),t.text))||(R.getSymbolAtLocation(t)?.declarations?.some(n=>H(Wt,I.default.resolve(n.getSourceFile().fileName)))??!1),
Xn=e.default.createModuleResolutionCache(r,Fe.getCanonicalFileName,de);function ei(t,n){return ti(t.text,n,t)}function ti(t,n,s){return mn(t,n,s)?.resolvedFileName}
function mn(t,n,s){return e.default.resolveModuleName(t,n.fileName,de,Fe,Xn,void 0,e.default.getModeForUsageLocation(n,s,de)).resolvedModule}let St;function Lo(){
if(St)return St;St=new Map;for(let t of Zn){if(!Ft(t))continue;let n=fn(t);if(n===void 0)continue;let s=e.default.createSourceFile(t,n,{languageVersion:e.default.
ScriptTarget.Latest,impliedNodeFormat:e.default.getImpliedNodeFormatForFile(t,Xn.getPackageJsonInfoCache(),Fe,de)},!0),o=new Map;for(let p of s.statements){if(!e.default.
isExportDeclaration(p)||!p.moduleSpecifier||!e.default.isStringLiteralLike(p.moduleSpecifier)||!p.exportClause||!e.default.isNamedExports(p.exportClause))continue;
let d=ei(p.moduleSpecifier,s);if(!d)continue;let h=Re(d),m=o.get(h);m||(m=new Set,o.set(h,m));for(let x of p.exportClause.elements)(!x.propertyName||x.propertyName.
text===x.name.text)&&m.add(x.name.text)}St.set(t,o)}return St}function Po(t){function n(p){if(!/^(motion|motion-dom|framer-motion|animejs|ola|shifty|tweenjs)(?:\/|$)/.
test(p.text))return;let d=mn(p.text,t,p);d&&!d.isExternalLibraryImport||(c++,A(Le(L(t.fileName,t.text,p.getStart(t)),"unresolved","warning",`Review the direct m\
otion engine reference to '${p.text}'. Angular component approvals do not cover this API.`,"Prefer the generated motion entry. Check dependency approval and red\
uced motion for specialist integrations.",p.getText(t))))}function s(p,d=[]){let h=ei(p,t);if(!h||!H(Wt,h))return;let m=Re(h);if(Ao.has(m))return;let x=d.length?
[...Lo()].find(([,w])=>d.every(E=>w.get(m)?.has(E))):void 0,y="Use a public API where available, or request a public export for this dependency.";if(x){let w=Ze(
I.default.dirname(t.fileName),x[0]).replace(/\.ts$/,""),E=w.startsWith(".")?w:"./"+w,b=p.text.endsWith(".js")?[E+".js",E]:[E,E+".js"],C=Re(x[0]),k=b.find(D=>{let T=ti(
D,t,p);return T!==void 0&&Re(T)===C});k&&(y=`Import the same names from '${k}' instead.`)}A(Le(L(t.fileName,t.text,p.getStart(t)),"generated-internal-import","w\
arning",`Import resolves to internal generated file ${Ze(r,h)}.`,y,p.getText(t)))}function o(p){if(e.default.isImportDeclaration(p)&&e.default.isStringLiteralLike(
p.moduleSpecifier)){let d=p.importClause?.namedBindings;p.importClause?.isTypeOnly||!p.importClause?.name&&d&&e.default.isNamedImports(d)&&d.elements.length>0&&
d.elements.every(m=>m.isTypeOnly)||n(p.moduleSpecifier),s(p.moduleSpecifier,d&&e.default.isNamedImports(d)&&!p.importClause?.name?d.elements.map(m=>(m.propertyName??
m.name).text):[])}if(e.default.isExportDeclaration(p)&&p.moduleSpecifier&&e.default.isStringLiteralLike(p.moduleSpecifier)){let d=p.exportClause;p.isTypeOnly||d&&
e.default.isNamedExports(d)&&d.elements.length>0&&d.elements.every(m=>m.isTypeOnly)||n(p.moduleSpecifier),s(p.moduleSpecifier,d&&e.default.isNamedExports(d)?d.elements.
map(m=>(m.propertyName??m.name).text):[])}if(e.default.isImportTypeNode(p)&&e.default.isLiteralTypeNode(p.argument)&&e.default.isStringLiteralLike(p.argument.literal)){
let d=p.qualifier;for(;d&&e.default.isQualifiedName(d);)d=d.left;s(p.argument.literal,d?[d.text]:[])}e.default.isCallExpression(p)&&p.expression.kind===e.default.
SyntaxKind.ImportKeyword&&p.arguments[0]&&e.default.isStringLiteralLike(p.arguments[0])&&(n(p.arguments[0]),s(p.arguments[0])),e.default.isImportEqualsDeclaration(
p)&&e.default.isExternalModuleReference(p.moduleReference)&&p.moduleReference.expression&&e.default.isStringLiteralLike(p.moduleReference.expression)&&(p.isTypeOnly||
n(p.moduleReference.expression),s(p.moduleReference.expression)),e.default.forEachChild(p,o)}o(t)}for(let t of Ce.getSourceFiles())nt(t.fileName)&&Po(t);function ni(t){
let n=V.evaluate(t.right);return[e.default.SyntaxKind.EqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.SyntaxKind.AmpersandAmpersandEqualsToken,e.default.
SyntaxKind.QuestionQuestionEqualsToken].includes(t.operatorToken.kind)?n:t.operatorToken.kind===e.default.SyntaxKind.PlusEqualsToken?$n({values:[],dynamic:!0},n):
{values:[],dynamic:!0}}function ii(t){if(mo(t)){let n;return{target:t.left,value:()=>n??=ni(t)}}if(os(t))return{target:t.operand,value:()=>({values:[],dynamic:!0})}}
function oi(t,n){let s=ie(n.name),o=t.arguments.length?V.evaluate(t.arguments[0]):{values:s===void 0?[]:[s],dynamic:s===void 0},p=fe(o.values);return{values:p.filter(
d=>typeof d=="string").map(d=>/^attr\.(style|class|id)$/.exec(d)?.[1]??d),dynamic:o.dynamic||p.some(d=>typeof d!="string")}}for(let t of Ce.getSyntacticDiagnostics())
t.file&&nt(t.file.fileName)&&W(t.file.fileName,"parse-error",e.default.flattenDiagnosticMessageText(t.messageText,`
`),t.file.text,t.start??0);let vt=[],_e=t=>ye.some(n=>H(n,t))||H(r,t)&&I.default.relative(r,t).split(I.default.sep).includes("node_modules"),si={...de,paths:void 0,
baseUrl:void 0},Do=e.default.createModuleResolutionCache(r,Fe.getCanonicalFileName,si),gn=new Map,xt=t=>t&&t.flags&e.default.SymbolFlags.Alias?R.getAliasedSymbol(
t):t;function No(t,n){let s=gn.get(t);if(s!==void 0)return s;if(gn.set(t,!1),t.text.startsWith(".")||I.default.isAbsolute(t.text)||!n.declarations?.some(x=>e.default.
isSourceFile(x)&&_e(x.fileName)))return!1;let o=t.getSourceFile(),p=mn(t.text,o,t);if(!p||!_e(p.resolvedFileName))return!1;let d=de.paths||de.baseUrl?e.default.
resolveModuleName(t.text,o.fileName,si,Fe,Do,void 0,Ce.getModeForUsageLocation(o,t)).resolvedModule:p,h=d?.packageId?.name,m=!!d?.isExternalLibraryImport&&d.resolvedFileName===
p.resolvedFileName&&!!h&&(t.text===h||t.text.startsWith(h+"/"));return gn.set(t,m),m}function it(t,n,s,o){if(!e.default.isStringLiteralLike(t)||o.has(t))return[];
let p=R.getSymbolAtLocation(t);if(!p||xt(R.getExportsOfModule(p).find(y=>y.name===n))!==s)return[];if(No(t,p))return[{surface:{specifier:t,module:p},export:n}];
let d=new Set(o).add(t),h=[],m=[],x=!1;for(let y of p.declarations??[])if(e.default.isSourceFile(y))for(let w of y.statements){if(n==="default"&&e.default.isExportAssignment(
w)&&!w.isExportEquals){x=!0,h.push(...ri(Bt(w.expression),s,d));continue}if(!(!e.default.isExportDeclaration(w)||w.isTypeOnly)&&(!w.exportClause&&w.moduleSpecifier&&
n!=="default"&&m.push(w.moduleSpecifier),!(!w.exportClause||!e.default.isNamedExports(w.exportClause))))for(let E of w.exportClause.elements)E.name.text===n&&(x=
!0,!E.isTypeOnly&&(w.moduleSpecifier?h.push(...it(w.moduleSpecifier,(E.propertyName??E.name).text,s,d)):h.push(...ai(R.getExportSpecifierLocalTargetSymbol(E),s,
d))))}return x?h:m.flatMap(y=>it(y,n,s,d))}function ai(t,n,s){let o=[];for(let p of t?.declarations??[])e.default.isImportSpecifier(p)&&!p.isTypeOnly&&!p.parent.
parent.isTypeOnly?o.push(...it(p.parent.parent.parent.moduleSpecifier,(p.propertyName??p.name).text,n,s)):e.default.isImportClause(p)&&!p.isTypeOnly&&o.push(...it(
p.parent.moduleSpecifier,"default",n,s));return o}function ri(t,n,s=new Set){let o=e.default.isPropertyAccessExpression(t)?t.expression:e.default.isQualifiedName(
t)?t.left:void 0;if(!o){let m=e.default.isIdentifier(t)?V.symbol(t):R.getSymbolAtLocation(t);return ai(m,n,s)}let p=e.default.isPropertyAccessExpression(t)?t.name.
text:t.right.text,d=R.getSymbolAtLocation(o),h=new Set;for(;d&&!h.has(d);){h.add(d);for(let m of d.declarations??[]){if(e.default.isNamespaceImport(m)&&!m.parent.
isTypeOnly)return it(m.parent.parent.moduleSpecifier,p,n,s);if(e.default.isNamespaceExport(m)&&m.parent.moduleSpecifier&&!m.parent.isTypeOnly)return it(m.parent.
moduleSpecifier,p,n,s)}d=d.flags&e.default.SymbolFlags.Alias?R.getImmediateAliasedSymbol(d):void 0}return[]}let Io=t=>i.approved_components.some(n=>n.module===t.
module&&n.export===t.export),Ut=new Q.DomElementSchemaRegistry;for(let t of Ce.getSourceFiles())for(let n of gt(t)){let s=ze(n,R),o,p=s?.kind;if(s){let E=Oe(s.expression,
V),b=E?.get("selector");o=ae(V.evaluate(b))[0],s.kind==="component"&&E&&(!b||o==="")&&(o=Ut.getDefaultComponentElementName())}if(!o)for(let E of n.members){if(!e.default.
isPropertyDeclaration(E)||!E.type||!e.default.isTypeReferenceNode(E.type))continue;let b=ie(E.name);if(b!=="\u0275cmp"&&b!=="\u0275dir")continue;p=b==="\u0275cmp"?
"component":"directive";let C=E.type.typeArguments?.[1];C&&e.default.isLiteralTypeNode(C)&&e.default.isStringLiteral(C.literal)&&(o=C.literal.text)}if(!o||!p)continue;
let d=H(a,t.fileName)||f.policy.generated_components.some(E=>E.name===n.name?.text&&E.selector===o&&Re(t.fileName)===Re(I.default.resolve(r,E.file))),h=_e(t.fileName)&&
/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(t.fileName.replaceAll("\\","/")),m=!!s&&!t.isDeclarationFile&&!_e(t.fileName)&&yt(t.fileName)&&!I.default.
relative(r,t.fileName).split(I.default.sep).some(E=>mt.has(E.toLowerCase()))&&Hn.some(E=>H(E,t.fileName)),x=d?"generated":h?"angular":m?"application":_e(t.fileName)?
"external":"unknown",y=nt(t.fileName)?"inside":m?"outside":"not-applicable",w=x==="application"&&y==="outside"?i.unchecked_local_components??"error":x==="genera\
ted"||x==="angular"||x==="application"?"allow":"error";vt.push({file:t.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:p,node:n,ownership:x,inspection:y,
usage:w})}for(let t of f.policy.generated_components)vt.some(n=>n.ownership==="generated"&&Re(n.file)===Re(I.default.resolve(r,t.file))&&n.selector===t.selector&&
n.name===t.name)||vt.push({...t,ownership:"generated",inspection:"not-applicable",usage:"allow"});function ui(t){return et(t).some(n=>e.default.isCallExpression(
n.expression)&&we(n.expression.expression,t.getSourceFile(),R)==="Pipe")?!0:t.members.some(n=>{if(!e.default.isPropertyDeclaration(n)||ie(n.name)!=="\u0275pipe"||
!n.type||!e.default.isTypeReferenceNode(n.type))return!1;let s=n.type.typeName;if(e.default.isIdentifier(s))return we(s,t.getSourceFile(),R)==="\u0275\u0275PipeDeclaratio\
n";if(e.default.isQualifiedName(s)&&e.default.isIdentifier(s.left)){for(let o of t.getSourceFile().statements)if(e.default.isImportDeclaration(o)&&e.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&e.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===s.left.text&&s.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let li=new Map(vt.filter(t=>t.node).map(t=>[t.node,t]));
function hn(t){for(let n of et(t)){let s=n.expression;if(e.default.isCallExpression(s)&&we(s.expression,t.getSourceFile(),R)==="NgModule")return s}}function ci(t){
if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t)||e.default.isNonNullExpression(t))return t.expression;
if(!e.default.isCallExpression(t)||t.arguments.length!==1||we(t.expression,t.getSourceFile(),R)!=="forwardRef")return;let n=Bt(t.arguments[0]);if(!e.default.isArrowFunction(
n)&&!e.default.isFunctionExpression(n))return;if(!e.default.isBlock(n.body))return n.body;let[s]=n.body.statements;if(n.body.statements.length===1&&e.default.isReturnStatement(
s))return s.expression}function di(t){if(t){if(e.default.isVariableDeclaration(t))return t.initializer;if(e.default.isExportAssignment(t)&&!t.isExportEquals)return t.
expression}}function Ue(t,n,s=new Set,o=[],p=!1){if(s.has(t)){p&&(n.incompleteModule=!0);return}let d=new Set(s).add(t);if(e.default.isArrayLiteralExpression(t)||
e.default.isTupleTypeNode(t)){for(let D of t.elements)Ue(e.default.isSpreadElement(D)?D.expression:D,n,d,o,p);return}let h=ci(t);if(h){Ue(h,n,d,o,p);return}if(p&&
e.default.isCallExpression(t)&&e.default.isPropertyAccessExpression(t.expression)){let D=t.expression.expression,T=xt(R.getSymbolAtLocation(D)),N=R.getTypeAtLocation(
t).getProperty("ngModule"),q=N&&R.getTypeOfSymbolAtLocation(N,t).getConstructSignatures();if(T&&q?.length===1&&q[0].getReturnType().getSymbol()===T){Ue(D,n,d,o,
p);return}}if(t.kind===e.default.SyntaxKind.NeverKeyword)return;let m=e.default.isTypeQueryNode(t)?t.exprName:e.default.isTypeReferenceNode(t)?t.typeName:t,x=xt(
e.default.isIdentifier(m)||e.default.isPropertyAccessExpression(m)?V.symbol(m):R.getSymbolAtLocation(m)),y=x?.valueDeclaration??x?.declarations?.[0],w=di(y);if(w){
Ue(w,n,d,o,p);return}if(!x||!y||!e.default.isClassDeclaration(y)){p&&(n.incompleteModule=!0);return}let E=li.get(y),b=_e(y.getSourceFile().fileName)?ri(m,x):[];
if(E){let D=n.declarations.get(E)??[];for(let T of b)D.push({module:T.surface.specifier.text,export:T.export});for(let T of o)for(let N of R.getExportsOfModule(
T.module))xt(N)===x&&D.push({module:T.specifier.text,export:N.name});n.declarations.set(E,D);return}let C=[...o,...b.map(D=>D.surface)];for(let D of y.members)if(e.default.
isPropertyDeclaration(D)&&ie(D.name)==="\u0275mod"&&D.type&&e.default.isTypeReferenceNode(D.type)){let T=D.type.typeArguments?.[3];T?Ue(T,n,d,C,p):p&&(n.incompleteModule=
!0);return}let k=hn(y);if(k){let D=k.arguments[0];if(!D)return;let T=Oe(D,V),N=T?.get("exports");N?Ue(N,n,d,C,!0):T||(n.incompleteModule=!0);return}p&&!ui(y)&&(n.
incompleteModule=!0)}let pi=()=>({declarations:new Map,incompleteModule:!1}),fi=new Map;for(let t of Ce.getSourceFiles())if(!(t.isDeclarationFile||_e(t.fileName)))
for(let n of gt(t)){let s=hn(n)?.arguments[0],o=s&&Oe(s,V),p=o?.get("declarations");if(!p)continue;let d=pi();Ue(p,d,void 0,void 0,!0);let h=[...d.declarations.
keys()],m=o?.get("imports");m&&Ue(m,d,void 0,void 0,!0);for(let x of h)x.node&&fi.set(x.node,d)}let mi=new Map;function gi(t,n){let s=mi.get(t);if(s)return s;let o=n?.
get("imports"),p=fi.get(t),d=p??pi();o&&!p&&Ue(o,d);let h=li.get(t);!p&&h?.kind==="component"&&d.declarations.set(h,[]);let m=n?.get("standalone");return!p&&m&&
V.evaluate(m).values.includes(!1)&&(d.incompleteModule=!0),mi.set(t,d),d}let hi=new Q.SelectorMatcher,yi=new Map;for(let t of vt)try{let n=Q.CssSelector.parse(t.
selector);hi.addSelectables(n,t),t.node&&yi.set(t.node,n)}catch{nt(t.file)&&W(t.file,"parse-error",`Invalid Angular selector ${t.selector}.`)}let yn="Check the \
template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function Fi(t,n,s=!1){let o=(0,Q.createCssSelectorFromNode)(
t),p=new Set,d=!1;return hi.match(o,(h,m)=>{m.kind==="directive"&&m.ownership==="angular"&&h.element&&h.element===o.element&&n?.declarations.get(m)?.some(x=>/^@angular\/(core|common|forms|router)$/.
test(x.module))&&(d=!0),(n?.declarations.has(m)||!m.node||s&&(m.inspection==="inside"||m.ownership!=="application"))&&p.add(m)}),{matches:p,angularElement:d}}let Kt=new Set,
bi=new Set,je=new Set,zt=new Map,Fn=new Map,bn=new Set,Sn=new Set,Si=new Map;function me(t,n,s,o,p){W(t,"unresolved",o,n,s,"warning",p)}function pe(t,n,s,o,p="",d=S,h=je){
let m=new Set,x=new Set(De(t)),y=!!t.fragments,w={...d,separateLiteralValues:d.separateLiteralValues||!!(t.dynamic&&t.fragments),emit:b=>{let C=b;if(y){let D=/Concrete value (.+?) in /.
exec(b.message)?.[1]??"",T=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(D);(b.rule==="parse-error"||b.rule==="literal-token"&&!T||b.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(b.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(b.source)))&&(C={...b,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+b.message})}if(t.fragments){let D=b.source.slice(
b.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(b.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(D))){let N=s.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(b.source)?.[0]||n,q=C.rule==="literal-token"?/Concrete value (.+?) in /.exec(C.message)?.[1]:void 0,
$=q?`${N}:(dynamic expression; fixed ${q})`:`${N}:(dynamic expression)`;C={...C,source:d===S?`${o.text.slice(o.offset).split(`
`)[0]} :: ${$}`:$}}}let k=`${C.file}:${C.line}:${C.column}:${C.rule}:${C.message}:${C.source}`;t.dynamic&&y&&C.rule==="unresolved"||m.has(k)||(m.add(k),d.emit(C))}};
for(let b of t.values)if(y=!!t.fragments&&!x.has(b),!(b===ce||b===null||b===void 0||typeof b=="boolean")&&!(y&&typeof b=="string"&&yo.test(b))){if(Array.isArray(
b)){y=!1,pe(qn.get(b)??{values:b,dynamic:!1,fragments:t.fragments,completeValues:x.has(b)?b:void 0},n,s,o,p,w,h);continue}if(typeof b=="object"){y=!1;for(let[C,
k]of Object.entries(b)){if(n==="class"){Be(k)&&(0,se.checkClasses)(C,o,w,h);continue}pe(jt(k),"style",C,o,"",w,h)}}else n==="class"?(0,se.checkClasses)(String(b),
o,w,h):n==="css"?(0,se.checkCSS)(String(b),o,w):(0,se.checkStyle)(s.replace(/^--%NS%/,"--"),String(b)+p,o,w)}let E=n==="class"&&t.classDomain&&ro(t.classDomain,
{utilities:d.utilities,resolveComputed:b=>V.computedCallBody(b),isTrustedInputRead:b=>V.trustedInputRead(b),intrinsicRegExpTestIntact:V.classGuardIntact()});t.dynamic&&
!E&&d.emit(Le(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function Vo(t,n){c++;let s=new Map([["duration","animation-duration"],["delay","animation-delay"],["end\
Delay","animation-delay"],["easing","animation-timing-function"]]),o=!1;function p(b,C){let k=s.get(b);if(k){o||=C.dynamic;for(let D of De(C))D==null||b==="dura\
tion"&&D==="auto"||(typeof D=="number"&&b!=="easing"?(0,se.checkStyle)(k,D+"ms",n,S):typeof D=="string"?(0,se.checkStyle)(k,D,n,S):o=!0)}}function d(){return new Map(
[...s.keys()].map(b=>[b,{definite:!1,value:{values:[],dynamic:!0}}]))}function h(b){let C=new Map;for(let k of s.keys()){let D=b.flatMap(T=>T.get(k)??[]);D.length&&
C.set(k,{definite:D.length===b.length&&D.every(T=>T.definite),value:Pe(D.map(T=>T.value))})}return C}function m(b,C){for(let[k,D]of C){let T=b.get(k);b.set(k,!T||
D.definite?D:{definite:T.definite,value:Pe([T.value,D.value])})}}let x=new Map;function y(b){let C=x.get(b);if(C!==void 0)return C;if(x.size>=128)return!0;x.set(
b,!0);let k=V.exported(b)||V.references(b).some(D=>{let T=V.accessUse(D);if(V.written(T))return!0;if(e.default.isPropertyAccessExpression(T)||e.default.isElementAccessExpression(
T))return!1;for(;e.default.isConditionalExpression(T.parent)&&T.parent.condition!==T;)T=V.accessUse(T.parent);let N=T.parent;if(e.default.isSpreadAssignment(N))
return!1;if(e.default.isVariableDeclaration(N)&&e.default.isIdentifier(N.name)&&N.initializer===T&&e.default.isVariableDeclarationList(N.parent)&&N.parent.flags&
e.default.NodeFlags.Const)return y(N);if(!e.default.isCallExpression(N)||N.arguments[1]!==T)return!0;let q=re(N.expression,R);return q?.name!=="animate"||!be(q.
receiver)});return x.set(b,k),k}let w=128;function E(b,C=!1){if(--w<0)return d();for(;e.default.isParenthesizedExpression(b)||e.default.isAsExpression(b)||e.default.
isTypeAssertionExpression(b)||e.default.isNonNullExpression(b)||e.default.isSatisfiesExpression(b);)b=b.expression;if(e.default.isIdentifier(b)){let T=V.symbol(
b);T&&T.flags&e.default.SymbolFlags.Alias&&(T=R.getAliasedSymbol(T));let N=T?.valueDeclaration;if(N&&e.default.isVariableDeclaration(N)&&N.initializer&&e.default.
isVariableDeclarationList(N.parent)&&N.parent.flags&e.default.NodeFlags.Const&&!(R.getTypeAtLocation(b).flags&e.default.TypeFlags.NumberLike)){let q=E(N.initializer,
C);return y(N)?h([q,d()]):q}}if(e.default.isConditionalExpression(b)){let T=V.evaluate(b.condition),N=fe(T.values),q=[];return(T.dynamic||N.some(Boolean))&&q.push(
E(b.whenTrue,C)),(T.dynamic||N.some($=>!$))&&q.push(E(b.whenFalse,C)),h(q)}if(e.default.isObjectLiteralExpression(b)){let T=new Map;for(let N of b.properties){if(e.default.
isSpreadAssignment(N)){m(T,E(N.expression,!0));continue}let q=e.default.isComputedPropertyName(N.name)?ke(N.name.expression,R):ie(N.name);q===void 0?m(T,d()):s.
has(q)&&T.set(q,{definite:!0,value:V.evaluate(e.default.isPropertyAssignment(N)?N.initializer:e.default.isShorthandPropertyAssignment(N)?N.name:void 0)})}return T}
let k=V.evaluate(b),D=De(k).map(T=>{let N=new Map;if(T&&typeof T=="object"&&!Array.isArray(T))for(let q of s.keys())Object.hasOwn(T,q)&&N.set(q,{definite:!0,value:jt(
T[q])});else C||N.set("duration",{definite:!0,value:jt(T)});return N});return k.dynamic&&D.push(d()),h(D)}for(let[b,C]of E(t))p(b,C.value);o&&A(Le(n,"unresolved",
"warning","Cannot fully resolve Element.animate timing. Known literal branches were inspected.","Check the timing against the active motion tokens and the reduc\
ed-motion preference."))}function Ie(t,n,s=0){if(!t||s>40)return{values:[],dynamic:!0};let o=p=>Ie(p,n,s+1);switch(ho.get(t.constructor)){case"ASTWithSource":return o(
t.ast);case"PrefixNot":{let p=o(t.expression);return{values:fe(p.values).filter(d=>d!==ce).map(d=>!d),dynamic:p.dynamic}}case"LiteralPrimitive":return{values:[t.
value],dynamic:!1};case"LiteralArray":{let p=t.expressions.map(o),d=p.flatMap(h=>h.values);return qn.set(d,Pe(p)),{values:[d],dynamic:p.some(h=>h.dynamic),fragments:p.
some(h=>h.fragments)}}case"LiteralMap":{let p={},d=!1,h=!1;return t.keys.forEach((m,x)=>{let y=o(t.values[x]);p[m.key]=So(y),d||=y.dynamic,h||=!!y.fragments}),{
values:[p],dynamic:d,fragments:h}}case"Conditional":return vo(o(t.condition),()=>o(t.trueExp),()=>o(t.falseExp));case"Call":{let p=t.receiver;if(p instanceof Q.PropertyRead&&
(p.receiver instanceof Q.ImplicitReceiver||p.receiver instanceof Q.ThisReceiver)){let d=n.get(p.name);if(d&&e.default.isPropertyDeclaration(d.parent)&&!t.args.length)
return V.computedMemberValue(d.parent);if(d&&e.default.isMethodDeclaration(d.parent))return V.methodValue(d.parent,t.args.map(o))}return{values:[],dynamic:!0}}case"\
Binary":{let p=o(t.left);if(["||","??","&&"].includes(t.operation))return ln(p,()=>o(t.right),t.operation);let d=o(t.right);return t.operation==="+"?$n(p,d):{values:[],
dynamic:!0}}case"PropertyRead":if((t.receiver instanceof Q.ImplicitReceiver||t.receiver instanceof Q.ThisReceiver)&&n.has(t.name)){let p=n.get(t.name);return e.default.
isPropertyDeclaration(p.parent)?V.declarationValue(p.parent):V.evaluate(p)}return{values:[],dynamic:!0};case"Interpolation":{let p=t.expressions.map(o);return{values:[
...t.strings.filter(d=>d.trim()),...p.flatMap(d=>d.values)],dynamic:!0,fragments:!0}}default:return{values:[],dynamic:!0}}}function wt(t,n,s=new Set){if(s.has(t))
return;if(s.add(t),e.default.isStringLiteralLike(t))return t.text===n?t:void 0;if(e.default.isArrayLiteralExpression(t))for(let d of t.elements){let h=wt(e.default.
isSpreadElement(d)?d.expression:d,n,s);if(h)return h}if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))
return wt(t.expression,n,s);let o=V.symbol(t);o&&o.flags&e.default.SymbolFlags.Alias&&(o=R.getAliasedSymbol(o));let p=o?.valueDeclaration;if(p&&e.default.isVariableDeclaration(
p)&&p.initializer)return wt(p.initializer,n,s)}function vi(t){let n=t.getText().slice(1,-1),s=[],o=0;for(;o<n.length;){let d=o;if(n[o]!=="\\"){s.push(d),o+=n[o]===
"\r"&&n[o+1]===`
`?2:1;continue}o++;let h=n[o++];if(h===`
`||h==="\r"){h==="\r"&&n[o]===`
`&&o++;continue}if(h==="x")o+=2;else if(h==="u")if(n[o]==="{"){let m=n.indexOf("}",o),x=Number.parseInt(n.slice(o+1,m),16);o=m<0?n.length:m+1,x>65535&&s.push(d)}else
o+=4;s.push(d)}let p=t.getStart()+1;return d=>p+(s[d]??n.length)}function Ye(t,n=new Set){if(n.has(t))return[];if(n=new Set(n).add(t),e.default.isArrayLiteralExpression(
t))return t.elements.flatMap(d=>Ye(e.default.isSpreadElement(d)?d.expression:d,n));if(e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.
isSatisfiesExpression(t))return Ye(t.expression,n);let s=V.symbol(t);s&&s.flags&e.default.SymbolFlags.Alias&&(s=R.getAliasedSymbol(s));let o=s?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer)return Ye(o.initializer,n);if(e.default.isBinaryExpression(t)&&t.operatorToken.kind===e.default.SyntaxKind.
PlusToken){let d=[...Ye(t.left,n),...Ye(t.right,n)];if(d.length&&d.every(h=>{if(h.fragments)return!1;try{return Xe.default.parse(h.value),!0}catch{return!1}}))return d}
let p=V.evaluate(t);return ae(p).map(d=>({value:d,expression:t,fragments:p.fragments}))}let xi=new Set,vn=new Map;async function xn(t){if(nt(t))return!0;if(vn.has(
t))return vn.get(t);let s=await ee(t)!==void 0;return vn.set(t,s),s&&Kt.add(t),s}function Ro(t,n){let s=t.node;if(!s)return t.kind==="component";let o=ze(s,R),p=o?
Oe(o.expression,V)?.get("inputs"):void 0;if(p&&ae(V.evaluate(p)).some(d=>d.split(":").at(-1)?.trim()===n))return!0;for(let d of s.members){if(e.default.isPropertyDeclaration(
d)&&["\u0275cmp","\u0275dir"].includes(ie(d.name)??"")&&d.type&&e.default.isTypeReferenceNode(d.type)){let h=d.type.typeArguments?.[3];if(h&&e.default.isTypeLiteralNode(
h)){for(let m of h.members)if(e.default.isPropertySignature(m)&&m.type&&(e.default.isLiteralTypeNode(m.type)&&e.default.isStringLiteral(m.type.literal)&&m.type.
literal.text===n||e.default.isTypeLiteralNode(m.type)&&m.type.members.some(x=>e.default.isPropertySignature(x)&&ie(x.name)==="alias"&&x.type&&e.default.isLiteralTypeNode(
x.type)&&e.default.isStringLiteral(x.type.literal)&&x.type.literal.text===n)))return!0}}for(let h of et(d)){let m=e.default.isCallExpression(h.expression)?h.expression:
void 0;if(we(m?.expression??h.expression,s.getSourceFile(),R)!=="Input")continue;if(((m?V.evaluate(m.arguments[0]).values:[]).flatMap(w=>typeof w=="string"?[w]:
w&&typeof w=="object"&&!Array.isArray(w)&&typeof w.alias=="string"?[w.alias]:[])[0]??ie(d.name))===n)return!0}if(e.default.isPropertyDeclaration(d)&&d.initializer&&
e.default.isCallExpression(d.initializer)){let h=d.initializer.expression;if(we(h,s.getSourceFile(),R)==="input"||e.default.isPropertyAccessExpression(h)&&h.name.
text==="required"&&we(h.expression,s.getSourceFile(),R)==="input"){let x=d.initializer.arguments.at(-1);if(((x?V.evaluate(x).values.flatMap(w=>w&&typeof w=="obj\
ect"&&!Array.isArray(w)&&typeof w.alias=="string"?[w.alias]:[]):[])[0]??ie(d.name))===n)return!0}}}return!1}let wi=new Map;function qt(t,n,s,o,p=new Map,d,h,m=je,x,y=!1){
let w=(0,Q.parseTemplate)(s,Ze(r,t),{preserveWhitespaces:!1});if(c++,w.errors?.length){for(let k of w.errors)W(t,"parse-error",k.msg,n,h?h(k.span.start.offset):
o+k.span.start.offset);return}j?.template(w.nodes,_(t,n,s,h??(k=>o+k),["Angular message"]),p,(k,D)=>(0,ue.templateOpeningContext)(s.slice(k,D)),R,Jn);let E=x?wi.
get(x)??new Set:new Set;x&&wi.set(x,E);let b=new Set;function C(k,D){if(!k||typeof k!="object"||b.has(k))return;b.add(k);let T=k.startSourceSpan,N=T?[...D,s.slice(
T.start.offset,T.end.offset)]:D,q=$=>{let U=$.rule==="unapproved-component"?(0,ue.withBaselineSubject)($,"Angular declaration",$.message):$;S.emit(U.severity===
"error"?(0,ue.withBaselineContext)(U,"Template",...N.map(ue.templateOpeningContext)):U)};if((k.name||k.tagName)&&k.attributes&&k.inputs){let $=k.name??"ng-templ\
ate",U=k.name||k.tagName==="ng-template"?k.attributes:[],Y=k.name||k.tagName==="ng-template"?k.inputs:[],z=P=>{let G=P.sourceSpan?.start?.offset??k.sourceSpan?.
start?.offset??0;return L(t,n,h?h(G):o+G)},K=s.slice(k.startSourceSpan?.start?.offset??k.sourceSpan.start.offset,k.startSourceSpan?.end?.offset??k.sourceSpan.end.
offset),O={...S,emit:P=>q({...P,source:`${K} :: ${P.source}`})};for(let P of U)P.name==="stroke-width"&&ns(k)||(P.name==="class"&&(0,se.checkClasses)(P.value,z(
P),O,m),P.name==="style"&&(0,se.checkCSS)(P.value,z(P),O),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(P.name)||
["width","height"].includes(P.name)&&Ut.hasElement($,[]))&&(0,se.checkStyle)(P.name,P.value,z(P),O));let{matches:te,angularElement:M}=y?{matches:new Set,angularElement:!1}:
Fi(k,d,!x);if(!y){for(let P of te){c++;let G=K;if(P.ownership==="application"&&P.inspection==="outside"){if(E.has(P))continue;E.add(P);let Me=Ze(r,P.file),Ae=P.
usage==="warning"?"warning":"error";q({...Le(z(k),"unchecked-local-component",Ae,`Angular ${P.kind} ${P.name} in ${Me} matches ${P.selector}. Its declaration is\
 outside checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(Me)} or its directory to checks.source_roots to inspect the component body.`,
G),component:{name:P.name,declaration:Me,selector:P.selector,ownership:"application",inspection:"outside",usage:Ae}})}else if(P.usage==="error"){let Me=d?.declarations.
get(P)??[];if(P.ownership==="external"&&Me.some(Io))continue;let Ae=Me[0];q(Le(z(k),"unapproved-component","error",`Unapproved Angular ${P.kind} ${P.name} (${Ae?.
module??"unknown module"}:${Ae?.export??P.name}) matches ${P.selector}.`,P.ownership==="external"&&Ae?"Approve the exported identity and module with a reason, o\
r use a generated/local component.":yn,s.slice(k.sourceSpan.start.offset,k.sourceSpan.end.offset)))}}!Ut.hasElement($,[])&&!["ng-template","ng-content"].includes(
$)&&!M&&![...te].some(P=>P.kind==="component")&&q(Le(z(k),"unapproved-component","error",`Unknown custom element ${$}; its Angular identity cannot be approved.`,
yn,s.slice(k.sourceSpan.start.offset,k.sourceSpan.end.offset)))}for(let P of Y)if(P.type===3)pe(Ie(P.value,p),"style",P.name,z(P),P.unit??"",O,m);else if(P.type===
2){let G=Ie(P.value,p);(G.dynamic||G.values.some(Be))&&pe({values:[P.name],dynamic:!1},"class","",z(P),"",O,m)}else P.name==="class"||P.name==="ngClass"?pe(Ie(P.
value,p),"class","",z(P),"",O,m):P.name==="style"||P.name==="ngStyle"?pe(Ie(P.value,p),P.name==="ngStyle"?"style":"css","",z(P),"",O,m):(["width","height"].includes(
P.name)&&Ut.hasElement($,[])&&(P.type===1||P.type===0&&![...te].some(G=>G.kind==="component"||Ro(G,P.name)))||P.type===1&&["fill","stroke","opacity","font-size",
"stroke-width"].includes(P.name))&&pe(Ie(P.value,p),"style",P.name,z(P),"",O,m)}for(let $ of["children","branches","cases","nodes"])if(Array.isArray(k[$]))for(let U of k[$])
C(U,N);for(let $ of["empty","placeholder","loading","error"])k[$]&&C(k[$],N)}for(let k of w.nodes)C(k,[])}async function wn(t,n){let s=I.default.resolve(I.default.
dirname(t),n);if(H(a,s)||I.default.relative(r,s).split(I.default.sep).some(p=>mt.has(p))){W(t,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await ee(s);if(o!==void 0)return Kt.add(s),{file:s,text:o}}function En(t,n=new Set){if(!t)return"scoped";if(n.has(t))return"unknown";if(n=
new Set(n).add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isSatisfiesExpression(t))return En(t.expression,n);if(e.default.
isPropertyAccessExpression(t)&&we(t.expression,t.getSourceFile(),R)==="ViewEncapsulation"){if(t.name.text==="None")return"global";if(t.name.text==="Emulated")return"\
scoped";if(t.name.text==="ShadowDom")return"shadow"}if(e.default.isNumericLiteral(t))return t.text==="2"?"global":t.text==="3"?"shadow":t.text==="0"?"scoped":"u\
nknown";if(e.default.isIdentifier(t)){let s=R.getSymbolAtLocation(t);s&&s.flags&e.default.SymbolFlags.Alias&&(s=R.getAliasedSymbol(s));let o=s?.valueDeclaration;
if(o&&e.default.isVariableDeclaration(o)&&o.initializer&&e.default.isVariableDeclarationList(o.parent)&&o.parent.flags&e.default.NodeFlags.Const)return En(o.initializer,
n)}return"unknown"}function Tn(t){let n=new Set;for(;!n.has(t);){if(n.add(t),e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isTypeAssertionExpression(
t)||e.default.isNonNullExpression(t)||e.default.isSatisfiesExpression(t)){t=t.expression;continue}let s=e.default.isIdentifier(t)&&V.symbol(t)?.valueDeclaration;
if(s&&e.default.isVariableDeclaration(s)&&s.initializer){t=s.initializer;continue}break}return t}function ge(t){let n=R.getTypeAtLocation(t);if((n.isUnion()?n.types:
[n]).some(d=>["setProperty","cssText"].some(h=>R.getPropertyOfType(d,h)?.declarations?.some(m=>{let x=m.getSourceFile().fileName;return I.default.basename(x)===
"lib.dom.d.ts"&&Ne.some(y=>H(y,x))}))))return!0;let o=Tn(t);if(o!==t)return ge(o);let p=re(t,R);return p?.name==="style"&&be(p.receiver)}function be(t){let n=R.
getTypeAtLocation(t);if((n.isUnion()?n.types:[n]).some(p=>R.getPropertyOfType(p,"setAttribute")?.declarations?.some(d=>{let h=d.getSourceFile().fileName;return I.default.
basename(h)==="lib.dom.d.ts"&&Ne.some(m=>H(m,h))})))return!0;let o=Tn(t);return o!==t&&be(o)}function Ke(t){let n=R.getTypeAtLocation(t);if(n.getSymbol()?.declarations?.
some(p=>p.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(R.typeToString(n)))return!0;let o=R.getSymbolAtLocation(
e.default.isPropertyAccessExpression(t)?t.name:t)?.valueDeclaration;if(o&&(e.default.isParameter(o)||e.default.isPropertyDeclaration(o))&&o.type&&e.default.isTypeReferenceNode(
o.type)&&e.default.isIdentifier(o.type.typeName)){let p=xo(o.type.typeName,o.getSourceFile());return p?.module==="@angular/core"&&p.export==="Renderer2"}return!1}
function Ve(t,n){let s=R.getTypeAtLocation(t);if((s.isUnion()?s.types:[s]).some(d=>{let h=d.getSymbol();return!!h&&(!n||n.includes(h.name))&&!!h.declarations?.some(
m=>I.default.basename(m.getSourceFile().fileName)==="lib.dom.d.ts"&&Ne.some(x=>H(x,m.getSourceFile().fileName)))}))return!0;let p=Tn(t);return p!==t&&Ve(p,n)}function Ei(t){
if(be(t)||Ve(t,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=R.getTypeAtLocation(
t);return(n.isUnion()?n.types:[n]).some(o=>{let p=o.getSymbol()?.name;return!!p&&p.startsWith("CSS")&&Ve(t)})}function kn(t,n=new Set){if(n.has(t))return!1;for(n=
new Set(n).add(t);e.default.isParenthesizedExpression(t)||e.default.isAsExpression(t)||e.default.isNonNullExpression(t);)t=t.expression;let s=V.symbol(t)?.valueDeclaration;
if(s&&e.default.isVariableDeclaration(s)&&e.default.isVariableDeclarationList(s.parent)&&s.parent.flags&e.default.NodeFlags.Const&&s.initializer)return kn(s.initializer,
n);if(!e.default.isCallExpression(t))return!1;let o=re(t.expression,R);if(!o||!Ve(o.receiver)||!o.name)return!1;let p=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!t.arguments[p]&&ke(t.arguments[p],R)==="style"}function $t(t){let n=V.
symbol(t);return n?.name==="Object"&&!!n.declarations?.some(s=>Ne.some(o=>H(o,s.getSourceFile().fileName)))}function Et(t){let n=re(t.expression,R);if(n?.name!==
"assign"||!$t(n.receiver)||!V.nativeIntact("Object")||t.arguments.length<2||!ge(t.arguments[0]))return;let s=[];for(let o of t.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(o))return;for(let p of o.properties){if(!e.default.isPropertyAssignment(p))return;let d=e.default.isComputedPropertyName(p.name)?ke(p.
name.expression,R):ie(p.name);if(d===void 0)return;s.push({name:d,value:p.initializer})}}return s}let ot=!1,Te=!1,Cn=new Set,Qe=new Map,Ht=new Set,Ti=new Map,Tt=new Map,
st=new Map,Gt=new Map,kt=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),Ct=(t,n)=>{if(!(!t||!n||t.length*
n.length>128))return[...new Map(t.flatMap(s=>n.map(o=>{let p=new Set([...s,...o]);return[[...p].sort().join(" "),p]}))).values()]},_t=t=>{if(t!==ce){if(typeof t==
"string")return[new Set(t.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(t)){if(tt.has(t)){let n=t.map(_t);return n.every(s=>!!s)?n.flatMap(s=>s):
void 0}return t.reduce((n,s)=>Ct(n,_t(s)),[new Set])}return t&&typeof t=="object"?Object.entries(t).reduce((n,[s,o])=>{let p=jt(o),d=fe(p.values),h=[];return(p.
dynamic||d.some(m=>!Be(m)))&&h.push(new Set),(p.dynamic||d.some(Be))&&h.push(..._t(s)),Ct(n,h)},[new Set]):[new Set]}},At=(t,n)=>{for(let s of n.selectors)t.selectors.
add(s);for(let s of n.optional)t.optional.add(s);t.classesUnknown||=n.classesUnknown,t.idUnknown||=n.idUnknown,t.classAlternatives=Ct(t.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(t.keyAlternatives=[...new Set([...t.keyAlternatives??[],...n.keyAlternatives])])},An=(t,n,s,o=!1)=>{let p=d=>{t.selectors.add(d),t.optional.
add(d)};if(n.startsWith("class.")){(s.dynamic||s.values.some(Be))&&p("."+n.slice(6));let d=[];(s.dynamic||s.values.some(h=>!Be(h)))&&d.push(new Set),(s.dynamic||
s.values.some(Be))&&d.push(new Set(["."+n.slice(6)])),t.classAlternatives=Ct(t.classAlternatives,d)}else if(n==="class"||n==="ngClass"){let d=m=>{if(typeof m=="\
string")for(let x of m.split(/\s+/).filter(Boolean))p("."+x);else if(Array.isArray(m))for(let x of m)d(x);else if(m&&typeof m=="object")for(let[x,y]of Object.entries(
m))Be(y)&&d(x)};for(let m of De(s))d(m);t.classesUnknown||=!!s.fragments||s.dynamic&&!o;let h=De(s).map(_t);t.classAlternatives=Ct(t.classAlternatives,!s.dynamic&&
!s.fragments&&h.every(m=>!!m)?h.flatMap(m=>m):void 0)}else if(n==="id"){for(let d of De(s))(typeof d=="string"||typeof d=="number")&&String(d)&&p("#"+d);t.idUnknown||=
s.dynamic||!!s.fragments}},Yt=new Map,ki=new Map,qe=t=>{let n=ki.get(t);return n||ki.set(t,n=kt()),n},Ci=[],at=new Map,Ln=new Map,Qt=new Set,Ai=new Set,Lt=(t,n,s=!1)=>{
if(Cn.add(t),n||Qt.add(t),n&&s){let o=Gt.get(t)??new Set;o.add(n),Gt.set(t,o)}},rt=(t,n,s)=>t.set(n,t.has(n)?Pe([t.get(n),s]):s);S.customPropertyWrites=Cn;let Pt=(t,n)=>{
t.dynamic&&(S.customPropertyWrites="unknown");for(let s of ae(t))s.startsWith("--")&&(Lt(s),n&&!n.fragments&&Qe.set(s,[...Qe.get(s)??[],...ae(n)]))},Li=t=>{t.dynamic&&
(S.customPropertyWrites="unknown");for(let n of ae(t))try{Xe.default.parse(n).walkDecls(s=>{s.prop.startsWith("--")&&(Lt(s.prop),t.fragments||Qe.set(s.prop,[...Qe.
get(s.prop)??[],s.value]))})}catch{S.customPropertyWrites="unknown"}},$e=t=>{ot=!0,Li(t)},Pi=t=>{let n=t.parent;return!e.default.isVariableDeclaration(n)||!e.default.
isIdentifier(n.name)||V.exported(n)||n.initializer!==t||!e.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&e.default.NodeFlags.Const)?!1:V.references(
n).every(s=>{let o=s.parent;return(e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o))&&o.expression===s||e.default.isCallExpression(
o)&&o.arguments[0]===s&&!!Et(o)})},Pn=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),Di=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[t]of u){let s=function(o){
if(e.default.isTypeNode(o))return;let p=re(o,R);if(p&&kn(p.receiver)&&V.written(o)&&(Te=!0,mo(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(p.name??"")?$e(ni(o.parent)):S.customPropertyWrites="unknown"),p&&Ei(p.receiver)){if(R.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.
Unknown)&&(Te=!0,S.customPropertyWrites="unknown"),V.written(o)){let x=ge(p.receiver)&&p.name!==void 0,y=be(p.receiver)&&p.name==="style";!x&&!y&&(Te=!0),Ve(p.receiver,
["Attr"])&&(Te=!0,kn(p.receiver)||(S.customPropertyWrites="unknown"))}let h=e.default.isCallExpression(o.parent)&&o.parent.expression===o,m=R.getTypeAtLocation(
o);m.getCallSignatures().length&&!Pn.has(p.name??"")&&!Di.has(p.name??"")&&(Te=!0,Ve(p.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(S.customPropertyWrites="unknown")),!h&&m.getCallSignatures().length&&Di.has(p.name??"")&&(S.customPropertyWrites=
"unknown")}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.isCallExpression(o)||e.default.isNewExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Ei(o)){let h=o;for(;(e.default.isParenthesizedExpression(h.parent)||e.default.isAsExpression(h.
parent)||e.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let m=h.parent,x=(e.default.isPropertyAccessExpression(m)||e.default.isElementAccessExpression(
m))&&m.expression===h,y=e.default.isCallExpression(m)&&m.arguments.includes(h)&&(()=>{let E=re(m.expression,R),b=V.symbol(m.expression);return E&&Pn.has(E.name??
"")&&Ve(E.receiver)||!!b&&Pn.has(b.name)&&!!b.declarations?.some(C=>I.default.basename(C.getSourceFile().fileName)==="lib.dom.d.ts")})(),w=e.default.isCallExpression(
m)&&m.arguments[0]===h&&ge(h)&&!!Et(m);!x&&!y&&!w&&!Pi(h)&&(Te=!0,S.customPropertyWrites="unknown")}if(p){let h=!!(R.getTypeAtLocation(p.receiver).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)),m=p.name,x=ge(p.receiver),y=Ke(p.receiver),w=be(p.receiver);if(m&&(["setProperty","removeProperty"].includes(m)&&(x||
h)||["setStyle","removeStyle"].includes(m)&&(y||h)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(m)&&(w||y||h))&&!(e.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(S.customPropertyWrites="\
unknown"),x&&m===void 0&&(S.customPropertyWrites="unknown"),x){let b=p.receiver.parent;(!(e.default.isPropertyAccessExpression(b)||e.default.isElementAccessExpression(
b))||b.expression!==p.receiver)&&(S.customPropertyWrites="unknown")}}if((e.default.isPropertyAccessExpression(o)||e.default.isElementAccessExpression(o)||e.default.
isIdentifier(o)&&!(e.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((e.default.isVariableDeclaration(o.parent)||e.default.isParameter(o.parent)||
e.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&ge(o)){let h=o;for(;(e.default.isParenthesizedExpression(h.parent)||e.default.isAsExpression(h.
parent)||e.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)h=h.parent;let m=h.parent;!((e.default.isPropertyAccessExpression(m)||e.default.isElementAccessExpression(
m))&&m.expression===h)&&!(e.default.isCallExpression(m)&&m.arguments[0]===h&&Et(m))&&!Pi(h)&&(S.customPropertyWrites="unknown")}if(e.default.isCallExpression(o)){
let h=re(o.expression,R);if(h){let m=h.name,x=h.receiver;Ve(x)&&R.getTypeAtLocation(o).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&(Te=!0,S.customPropertyWrites=
"unknown");let y=!!(R.getTypeAtLocation(x).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown));if(m&&["setProperty","removeProperty"].includes(m)&&(ge(
x)||y)&&Pt(V.evaluate(o.arguments[0]),m==="setProperty"&&ge(x)?V.evaluate(o.arguments[1]):void 0),m&&["setStyle","removeStyle"].includes(m)&&(Ke(x)||y)&&Pt(V.evaluate(
o.arguments[1]),m==="setStyle"&&Ke(x)?V.evaluate(o.arguments[2]):void 0),m&&["setAttribute","removeAttribute"].includes(m)&&(be(x)||Ke(x)||y)){let w=V.evaluate(
o.arguments[Ke(x)?1:0]);w.dynamic?S.customPropertyWrites="unknown":ae(w).includes("style")&&(m==="removeAttribute"?ot=!0:be(x)||Ke(x)?$e(V.evaluate(o.arguments[Ke(
x)?2:1])):S.customPropertyWrites="unknown")}if(m&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(m)&&(be(x)||y)){let w=V.evaluate(o.arguments[m===
"toggleAttribute"?0:1]);w.dynamic?S.customPropertyWrites="unknown":ae(w).includes("style")&&(m==="setAttributeNS"?be(x)?$e(V.evaluate(o.arguments[2])):S.customPropertyWrites=
"unknown":ot=!0)}if(m&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(m)&&(be(x)||y)&&(m==="removeAttributeNode"?ot=!0:S.customPropertyWrites=
"unknown"),m&&["insertRule","replaceSync","replace"].includes(m)&&Ve(x)&&(Te=!0,S.customPropertyWrites="unknown",Li(V.evaluate(o.arguments[0]))),m&&Ve(x,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(m)&&(Te=!0,m.startsWith("remove")?ot=!0:S.customPropertyWrites="unk\
nown"),m==="assign"&&$t(x)&&o.arguments[0]&&Ve(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&(Te=!0,S.customPropertyWrites="unknown"),
m==="assign"&&$t(x)&&o.arguments[0]&&be(o.arguments[0])){V.nativeIntact("Object")||(S.customPropertyWrites="unknown");for(let w of o.arguments.slice(1)){if(!e.default.
isObjectLiteralExpression(w)){S.customPropertyWrites="unknown";continue}for(let E of w.properties){if(!e.default.isPropertyAssignment(E)){S.customPropertyWrites=
"unknown";continue}let b=e.default.isComputedPropertyName(E.name)?ke(E.name.expression,R):ie(E.name);b===void 0?S.customPropertyWrites="unknown":b==="style"&&$e(
V.evaluate(E.initializer))}}}if(m==="assign"&&$t(x)&&o.arguments[0]&&ge(o.arguments[0])){let w=Et(o);if(!w)S.customPropertyWrites="unknown";else for(let E of w)
if(E.name==="cssText")$e(V.evaluate(E.value));else if(E.name.startsWith("--")){Lt(E.name);let b=V.evaluate(E.value);b.fragments||Qe.set(E.name,[...Qe.get(E.name)??
[],...ae(b)])}}}}e.default.isDeleteExpression(o)&&e.default.isElementAccessExpression(o.expression)&&ge(o.expression.expression)&&Pt(V.evaluate(o.expression.argumentExpression));
let d=ii(o);if(d){let h=d.target,m=d.value,x=re(h,R);x&&ge(x.receiver)&&x.name?.startsWith("--")&&Pt({values:[x.name],dynamic:!1},m()),x?.name==="style"&&be(x.receiver)&&
$e(m()),x?.name==="cssText"&&ge(x.receiver)&&$e(m()),e.default.isPropertyAccessExpression(h)&&h.name.text==="cssText"&&(ge(h.expression)||R.getTypeAtLocation(h.
expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown))&&$e(m()),e.default.isElementAccessExpression(h)&&ge(h.expression)&&Pt(V.evaluate(h.argumentExpression))}
e.default.forEachChild(o,s)};var Oo=s;if(!t.endsWith(".ts"))continue;let n=Ce.getSourceFile(t);n&&s(n)}let Ni=new Set,Dt=!1;function Nt(t,n=new Map,s,o=!1){let p=(0,Q.parseTemplate)(
t,"custom-property-write-coverage");for(let w of p.styles)Ni.add(w);if((p.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(t))&&(Dt=!0),p.errors?.length){S.
customPropertyWrites="unknown";return}let d=new Set,h=s&&ze(s,R),m=h&&Oe(h.expression,V),x=s?gi(s,m):void 0;!o&&x?.incompleteModule&&(Te=!0,S.customPropertyWrites=
"unknown");function y(w,E=[],b=!1){if(!w||typeof w!="object"||d.has(w))return;d.add(w);let C=kt(),k=new Map,D=!1,T=!1,N=!1,q=!1,$=typeof w.name=="string"&&w.name!==
"ng-container"&&w.name!=="ng-template",U=new Set;typeof w.name=="string"&&U.add(w.name);let Y=(M,P)=>{Lt(M,s,o),rt(k,M,P)},z=M=>{(M.dynamic||M.values.some(P=>typeof P!=
"string"))&&(D=!0,S.customPropertyWrites="unknown");for(let P of ae(M))try{Xe.default.parse(P).walkDecls(G=>{G.prop.startsWith("--")&&Y(G.prop,{values:[G.value],
dynamic:!1})})}catch{D=!0,S.customPropertyWrites="unknown"}};for(let M of $?w.attributes??[]:[]){if(M.name==="style"&&z({values:[M.value],dynamic:!1}),M.name===
"class")for(let P of M.value.split(/\s+/).filter(Boolean))U.add("."+P);M.name==="id"&&U.add("#"+M.value)}for(let M of $?w.inputs??[]:[]){if(M.type===2?An(C,"cla\
ss."+M.name,Ie(M.value,n)):["class","ngClass","id"].includes(M.name)&&An(C,M.name,Ie(M.value,n),ho.get((M.value.ast??M.value).constructor)==="LiteralMap"),M.type===
3&&M.name.startsWith("--")){let P=Ie(M.value,n);Y(M.name.replace(/^--%NS%/,"--"),{...P,values:P.values.map(G=>typeof G=="number"&&M.unit?`${G}${M.unit}`:G)})}else if(M.
name==="style")D=!0,S.customPropertyWrites="unknown",z(Ie(M.value,n));else if(M.name==="ngStyle"){D=!0,S.customPropertyWrites="unknown";let P=Ie(M.value,n);(P.dynamic||
!P.values.length||P.values.some(G=>!G||typeof G!="object"||Array.isArray(G)))&&(D=!0,S.customPropertyWrites="unknown");for(let G of P.values)if(G&&typeof G=="ob\
ject"&&!Array.isArray(G))for(let[Me,Ae]of Object.entries(G))Me.startsWith("--")&&Y(Me,jt(Ae))}(M.name==="class"||M.name==="ngClass"||M.type===2)&&(N=!0),M.name===
"id"&&(q=!0),T=N||q}let K={selectors:U,values:k,uncertainStyles:D,uncertainClasses:T,unknownClassNames:N,unknownId:q,ancestors:E,bindings:C,hostDetached:b};if(s){
if(o){At(qe(s),C);let M=st.get(s)??new Map;for(let[P,G]of k)rt(M,P,G);st.set(s,M)}else if($){let M=Tt.get(s)??[];M.push(K),Tt.set(s,M)}}if(!o&&s&&w.attributes&&
w.inputs){let M=[...Fi(w,x).matches];M.some(G=>G.ownership==="application"&&G.inspection==="outside")&&(Te=!0,S.customPropertyWrites="unknown",K.uncertainStyles=
K.uncertainClasses=K.unknownClassNames=K.unknownId=!0);let P=M.filter(G=>G.node&&x?.declarations.has(G)&&!(G.ownership==="application"&&G.inspection==="outside"));
$&&P.length&&Ci.push({owner:s,subject:K,matches:P,values:k,selectors:U,state:C})}let O=w.tagName==="ng-template"?[]:$?[...E,K]:E,te=b||w.tagName==="ng-template";
for(let M of["children","branches","cases","nodes"])if(Array.isArray(w[M]))for(let P of w[M])y(P,O,te);for(let M of["empty","placeholder","loading","error"])w[M]&&
y(w[M],O,te)}for(let w of p.nodes)y(w)}let Dn=new Map,Ii=new Set,Zt=new Set,Mo=(t,n)=>{try{(n?zn.default.parse(t):Xe.default.parse(t)).walkAtRules("property",s=>{
Zt.add(s.params.trim())})}catch{}},Jt=!1,Vi=(t,n=!1,s=!1)=>{if(s&&Ii.add(t),Dn.has(t))return;let o=[];try{let p=n?zn.default.parse(t):Xe.default.parse(t);n&&p.walkAtRules(
d=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(d.name)&&(Jt=!0)}),p.walkDecls(d=>{if(!d.prop.startsWith("--"))return;/\$|#\{/.
test(d.prop)&&(Jt=!0);let h=d.parent?.type==="rule"?d.parent.selector:void 0,m=!0;for(let y=d.parent?.parent;y&&y.type!=="root";y=y.parent)(y.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(y.name))&&(m=!1);let x=m?h?.split(",").map(y=>y.trim()).filter(y=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(y)&&!!y)??[]:[];x.length||o.push({name:d.prop});
for(let y of x)o.push({name:d.prop,value:d.value,selector:y})}),p.walkAtRules("property",d=>{o.push({name:d.params.trim()}),Zt.add(d.params.trim())})}catch{Jt=!0}
Dn.set(t,o)},Xt=new Set,ut=new Set,lt=new Set,It=new Set;for(let[t,n]of u){if(!t.endsWith(".ts"))continue;let s=Ce.getSourceFile(t);if(s)for(let o of gt(s)){let p=ze(
o,R);if(!p)continue;Ht.add(o);let d=(E,b)=>{Lt(E,o,!0);let C=st.get(o)??new Map;rt(C,E,b),st.set(o,C)};for(let E of o.members)for(let b of et(E)){if(!e.default.
isCallExpression(b.expression))continue;let C=we(b.expression.expression,s,R);if(C!=="HostBinding"){if(!C&&R.getTypeAtLocation(b.expression.expression).flags&(e.default.
TypeFlags.Any|e.default.TypeFlags.Unknown)){S.customPropertyWrites="unknown";let $=qe(o);$.classesUnknown=$.idUnknown=!0}continue}let k=oi(b.expression,E);if(k.
dynamic){S.customPropertyWrites="unknown";let $=qe(o);$.classesUnknown=$.idUnknown=!0}let D=e.default.isPropertyDeclaration(E)?V.declarationValue(E):{values:[],
dynamic:!0},T=[...new Set(ae(k))],N=qe(o),q=[];for(let $ of T){let U=$,Y=T.length>1?kt():N;if(An(Y,U,D),q.push(Y),U.startsWith("style.--")){let[z,K]=U.slice(6).
split(".");d(z,{...D,dynamic:D.dynamic||k.dynamic||T.length>1,values:D.values.map(O=>typeof O=="number"&&K?`${O}${K}`:O)})}else if(U==="style"){S.customPropertyWrites=
"unknown";for(let z of ae(D))try{Xe.default.parse(z).walkDecls(K=>{K.prop.startsWith("--")&&d(K.prop,{values:[K.value],dynamic:!1})})}catch{S.customPropertyWrites=
"unknown"}}}T.length>1&&q.some($=>$.selectors.size||$.classesUnknown||$.idUnknown)&&(N.keyAlternatives??=[]).push(q)}let h=Oe(p.expression,V);if(!h){S.customPropertyWrites=
"unknown";continue}let m=new Map;for(let E of o.members){let b=ie(E.name);b&&e.default.isPropertyDeclaration(E)&&E.initializer?m.set(b,E.initializer):b&&e.default.
isMethodDeclaration(E)&&e.default.isIdentifier(E.name)&&m.set(b,E.name)}let x=h.get("template");if(x){let E=V.evaluate(x);E.dynamic&&(S.customPropertyWrites="un\
known");for(let b of ae(E))Nt(b,m,o)}let y=h.get("templateUrl");if(y){let E=V.evaluate(y);E.dynamic&&(S.customPropertyWrites="unknown");for(let b of ae(E)){let C=await wn(
t,b);C?(Ai.add(C.file),Nt(C.text,m,o)):S.customPropertyWrites="unknown"}}let w=h.get("host");if(w){let E=V.evaluate(w);if(E.dynamic){S.customPropertyWrites="unk\
nown";let b=qe(o);b.classesUnknown=b.idUnknown=!0}for(let b of E.values)if(b&&typeof b=="object"&&!Array.isArray(b))for(let[C,k]of Object.entries(b)){if((C==="c\
lass"||C==="id")&&typeof k!="string"){let D=qe(o);C==="class"?D.classesUnknown=!0:D.idUnknown=!0}if((C==="class"||C==="id")&&typeof k=="string"){let D=Yt.get(o)??
new Set;if(C==="class")for(let T of k.split(/\s+/).filter(Boolean))D.add("."+T);else k&&D.add("#"+k);Yt.set(o,D)}C==="style"&&Nt(`<div style="${String(k).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,m,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(C)&&typeof k=="string"&&Nt(`<div ${C}="${k.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,m,o,!0)}}}}for(let[t,n]of u)t.endsWith(".html")&&!Ai.has(t)&&Nt(n);for(let t of Ci){let n=new Map;for(let o of t.
matches)for(let p of Yt.get(o.node)??[])t.selectors.add(p);for(let o of t.matches)if(o.kind==="directive")for(let[p,d]of st.get(o.node)??[])rt(n,p,{...d,dynamic:!0,
classDomain:void 0});let s=kt();At(s,t.state);for(let o of t.matches)At(s,qe(o.node));Object.assign(t.state,s);for(let o of t.matches){let p=new Map;for(let[h,m]of t.
values)rt(p,h,{...m,dynamic:!0,classDomain:void 0});for(let[h,m]of n)rt(p,h,m);let d=at.get(o.node)??[];d.push({id:{},values:p,selectors:new Set(t.selectors),state:s,
parent:t.owner,subject:t.subject}),at.set(o.node,d)}n.size&&Ln.set(t.values,n)}if(ot)for(let t of Cn)Qt.add(t);let Ri=t=>!!t&&!t.dynamic&&t.values.length>0&&fe(
t.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),ct=t=>De(
t).filter(n=>typeof n=="string"||typeof n=="number").map(String),Vt=t=>t?fe(t.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!t.
fragments||ct(t).includes(n)||!yo.test(n)):[];for(let t of Ht){let n=[],s={selectors:[":host"],host:!0};for(let[d,h]of st.get(t)??[])n.push({name:d,selector:":h\
ost",origin:s,values:Vt(h),fragments:h.fragments,wholeValues:ct(h),complete:!Te&&Ri(h)&&!(at.get(t)??[]).some(m=>m.values.has(d))&&!Qt.has(d)&&[...Gt.get(d)??[]].
every(m=>m===t)});let o=Tt.get(t)??[],p=new Set(o.flatMap(d=>[...d.selectors]));for(let d of p){let h=o.filter(x=>x.selectors.has(d)||x.uncertainClasses&&(d.startsWith(
".")||d.startsWith("#"))),m=new Set(h.flatMap(x=>[...x.values.keys()]));for(let x of m){let y=!Te&&h.length>0&&h.every(w=>!w.uncertainStyles&&!w.uncertainClasses&&
Ri(w.values.get(x)))&&!Qt.has(x)&&!Gt.get(x)?.size;for(let w of h){let E=w.values.get(x);n.push({name:x,selector:d,values:Vt(E),complete:y,fragments:E?.fragments,
wholeValues:E?ct(E):[],subjectSelectors:[...w.selectors],partialSubject:!0,subjectClassesUnknown:w.unknownClassNames,subjectIdUnknown:w.unknownId,subjectId:w.values,
origin:{subjectId:w.values,selectors:[...w.selectors]}})}}}for(let d of o)for(let h of d.ancestors)for(let[m,x]of[...h.values,...Ln.get(h.values)??[]])for(let y of d.
selectors)n.push({name:m,selector:y,values:Vt(x),fragments:x.fragments,wholeValues:ct(x),complete:!1,subjectSelectors:[...d.selectors],partialSubject:!0,subjectClassesUnknown:d.
unknownClassNames,subjectIdUnknown:d.unknownId,subjectId:d.values,inherited:!0,origin:{subjectId:h.values,selectors:[...h.selectors]}});for(let d of o)for(let[h,
m]of Ln.get(d.values)??[])for(let x of d.selectors)n.push({name:h,selector:x,values:Vt(m),fragments:m.fragments,wholeValues:ct(m),complete:!1,subjectSelectors:[
...d.selectors],subjectId:d.values,origin:{subjectId:d.values,selectors:[...d.selectors]}});Ti.set(t,n)}for(let[t,n]of u){if(!t.endsWith(".ts"))continue;let s=Ce.
getSourceFile(t);if(s)for(let o of gt(s)){let p=ze(o,R);if(p?.kind!=="component")continue;let d=Oe(p.expression,V),h=En(d?.get("encapsulation"));(h==="scoped"||
h==="shadow")&&Xt.add(o),h!=="unknown"&&ut.add(o),h==="shadow"&&lt.add(o),h==="unknown"&&It.add(o),h==="unknown"&&me(t,n,d.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let m=new Set;zt.set(o,m);let x=[];Fn.set(o,x);let y=(E,b=!1)=>{x.push(
{css:E,scss:b}),Mo(E,b),h==="global"&&Vi(E,b,!0);for(let C of(0,se.collectLocalClasses)(E,b))m.add(C),h==="global"&&je.add(C)},w=d?.get("styles");if(oe&&w&&V.evaluate(
w).dynamic&&(Dt=!0),w)for(let E of Ye(w))!H(a,E.expression.getSourceFile().fileName)&&await xn(E.expression.getSourceFile().fileName)&&y(E.value);for(let E of["\
styleUrl","styleUrls"]){let b=d?.get(E);if(b){oe&&V.evaluate(b).dynamic&&(Dt=!0);for(let C of ae(V.evaluate(b))){let k=await wn(t,C);if(!k){Dt=!0;continue}Si.set(
k.file,k.text),(h==="global"?Sn:bn).add(k.file),y(k.text,k.file.endsWith(".scss"))}}}}}for(let[t,n]of u)if(/\.(css|scss)$/.test(t)&&(!bn.has(t)||Sn.has(t))){Vi(
n,t.endsWith(".scss"));for(let s of(0,se.collectLocalClasses)(n,t.endsWith(".scss")))je.add(s)}for(let t of Sn)for(let n of(0,se.collectLocalClasses)(Si.get(t),
t.endsWith(".scss")))je.add(n);for(let t of zt.values())for(let n of je)t.add(n);let en=oe&&I.default.resolve(r,oe.sourceRoot),Nn=oe&&en!==void 0?co(oe,new Map(
[...u].filter(([t])=>/\.(css|scss)$/.test(t)).map(([t,n])=>[Ze(r,t),n])),[...Ni,...[...Fn.values()].flatMap(t=>t.map(n=>n.css))],S.customPropertyWrites,Zt,!Dt&&
i.source_roots.some(t=>H(I.default.resolve(r,t),en))):void 0,Mi=new Map,Oi=new Map,ji=(t,n)=>{if(!t.parent)return!0;if(!(t.subject?.hostDetached||It.has(t.parent)))
return lt.has(t.parent)?n:(n?Oi:Mi).get(t.parent)};for(let t of[!1,!0]){let n=t?Oi:Mi,s=!0;for(;s;){s=!1;for(let o of Ht){if(n.has(o))continue;let p=(at.get(o)??
[]).map(h=>ji(h,t)),d=p.every(h=>h===!0)?!0:p.every(h=>h===!1)?!1:void 0;d!==void 0&&(n.set(o,d),s=!0)}}}let Bi=new Set,Wi=new WeakMap,tn=(t,n,s)=>{if(n.keyAlternatives?.
length){let x=Wi.get(n.selectors);if(x)return x.flatMap(w=>tn(t,w,s));let y=[{...n,keyAlternatives:void 0}];for(let w of n.keyAlternatives){let E=[],b=!1;for(let C of y)
for(let k of w){if(E.length>=128){b=!0;continue}let D=kt();At(D,C),At(D,k),D.keyBranch={},E.push(D)}if(y=E,b&&(S.customPropertyWrites="unknown",!Bi.has(s))){let C=s.
getSourceFile();me(C.fileName,C.text,s.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
Bi.add(s)}}return Wi.set(n.selectors,y),y.flatMap(w=>tn(t,w,s))}let o=[...t],p=new Set([...o,...n.selectors]),d=o.filter(x=>x.startsWith(".")),h=n.classAlternatives?.
map(x=>({classes:new Set([...x,...d]),identity:x})),m=[...p].filter(x=>x.startsWith("#"));return(h?.length?h:[void 0]).flatMap(x=>(m.length>1?m:[void 0]).map(y=>{
let w=[...p].filter(b=>(!x||!b.startsWith(".")||x.classes.has(b))&&(!y||!b.startsWith("#")||b===y)),E=new Set([...n.optional].filter(b=>w.includes(b)));if([...E].
some(b=>b.startsWith(".")))for(let b of w)b.startsWith(".")&&E.add(b);if([...E].some(b=>b.startsWith("#")))for(let b of w)b.startsWith("#")&&E.add(b);return{selectors:w,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...E],classBranch:x?.identity,idBranch:y,keyBranch:n.keyBranch}}))},
dt=new Map;function Ui(t,n=[]){let s=dt.get(t);if(s)return s;let o=new Set(Yt.get(t)),p=at.get(t),d=(yi.get(t)??[new Q.CssSelector]).map(y=>{let w=new Set;y.element&&
w.add(y.element);for(let E of y.classNames)w.add("."+E);for(let E=0;E<y.attrs.length;E+=2)y.attrs[E]==="id"&&y.attrs[E+1]&&w.add("#"+y.attrs[E+1]);return{id:{owner:t,
selector:y},values:new Map,selectors:w,state:qe(t)}}),h=128,x=(p?.length?p.every(y=>y.parent===t)?[...d,...p]:p:d).flatMap(y=>{let w=tn([...o,...y.selectors],y.
state,t),E=Math.min(32,Math.floor(h/w.length)),b=y.parent&&y.subject&&n.length<8&&![...n,t].includes(y.parent),C=b?Ui(y.parent,[...n,t]):[],k=C.filter(T=>T.depth<
8).slice(0,E),D=!!y.parent&&(!b||k.length<C.length);return h=Math.max(0,h-k.length*w.length),(k.length?k:[void 0]).flatMap(T=>w.map(N=>{let q=T||w.length>1?{application:y.
id,parent:T?.id,variant:N}:y.id,$=U=>y.subject?.hostDetached||y.parent&&It.has(y.parent)?void 0:y.parent&&lt.has(y.parent)?U:T?U?T.facts.sharedStyles:T.facts.documentStyles:
ji(y,U);return{id:q,owner:t,depth:T?T.depth+1:0,values:y.values,facts:{...N,applicationId:q,host:!0,selectors:[":host",...N.selectors],documentStyles:$(!1),sharedStyles:$(
!0),untrackedSupply:D||!y.subject?.hostDetached&&T?.facts.untrackedSupply},parent:T&&y.subject?{context:T,subject:y.subject}:void 0}}))});return dt.set(t,x),x}for(let t of Ht)
Ui(t);let Ki=(t,n)=>{let s=t.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(s.filter(o=>o.startsWith("#"))).size<=1&&s.length>0&&s.every(o=>n.selectors.includes(
o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},zi=new Map;function In(t){let n=zi.get(t);if(n)return n;let s=new Map;for(let o of Tt.
get(t.owner)??[]){let p=tn(o.selectors,o.bindings,t.owner);s.set(o.values,p.map(d=>({...d,applicationId:t.id,hostDetached:o.hostDetached,documentStyles:o.hostDetached||
It.has(t.owner)?void 0:lt.has(t.owner)?!1:t.facts.documentStyles,sharedStyles:o.hostDetached||It.has(t.owner)?void 0:lt.has(t.owner)?!0:t.facts.sharedStyles,subjectId:p.
length>1?{node:o.values,variant:d}:o.values})))}for(let o of Tt.get(t.owner)??[]){let p=o.ancestors.flatMap(d=>s.get(d.values)??[]);for(let d of s.get(o.values)??
[])d.nativeAncestors=p}return zi.set(t,s),s}let qi=new Map,$i=t=>{if(!t.parent)return[];let{context:n,subject:s}=t.parent;return(In(n).get(s.values)??[]).filter(
o=>o.keyBranch===t.facts.keyBranch&&(!o.classBranch||!t.facts.classBranch||o.classBranch===t.facts.classBranch)&&(!o.idBranch||!t.facts.idBranch||o.idBranch===t.
facts.idBranch))},Vn=t=>{let n=qi.get(t);return n||(n=nn("",t.owner,Xt.has(t.owner),[t]),qi.set(t,n)),n},Rn=new Map,Hi=new Map,Gi=new Map;for(let t of dt.values())
for(let n of t)if(n.parent){let{context:s}=n.parent,o;if(n.facts.supply=p=>(o||(o=$i(n).map(h=>(0,se.customPropertyResolver)(Vn(s),h,"incoming"))),{complete:!1,
candidates:o.map(h=>h(p)).flatMap(h=>h.candidates)}),ut.has(n.owner))for(let p of $i(n)){if(p.sharedStyles!==!0)continue;let d=Rn.get(p)??[];d.push(n),Rn.set(p,
d),p.sameHost=h=>({complete:!1,candidates:d.flatMap(m=>{let x=Hi.get(m);return x||(x=(0,se.customPropertyResolver)(Vn(m),m.facts,"own"),Hi.set(m,x)),x(h).candidates})})}}
for(let[t,n]of at)if(ut.has(t)){for(let s of n)if(s.parent&&s.subject)for(let o of dt.get(s.parent)??[])for(let p of In(o).get(s.subject.values)??[])Rn.get(p)?.
some(d=>d.owner===t)||(p.untrackedSupply=!0)}function nn(t,n,s=!1,o){let p=[...Dn].filter(([T])=>T!==t).flatMap(([T,N])=>N.map(q=>({...q,shared:Ii.has(T)}))),d=new Set(
p.map(T=>T.name)),h=Jt||S.customPropertyWrites==="unknown"?"unknown":new Set([...S.customPropertyWrites??[],...d]),m=[],x=[],y=[],w=new Set,E=new Map,b=!n||!s&&
ut.has(n),C=o??(n&&!b?dt.get(n)??[]:[...dt.values()].flat()),k=(T,N)=>!!n&&N.owner===n||(n?T.sharedStyles:T.documentStyles)===!0;for(let T of C){let N=T.id,q=T.
facts,$=In(T),U=k(q,T);if(!U&&![...$.values()].some(z=>z.some(K=>k(K,T))))continue;x.push(q),U&&(!n||T.owner===n)&&w.add(q);let Y=s?{applicationId:N,host:!0,selectors:[
":host"]}:q;for(let z of Ti.get(T.owner)??[]){let K=z.subjectId?$.get(z.subjectId)??[void 0]:[void 0];for(let O of K){if(O?!k(O,T):!U)continue;let te=z.origin?.
host?[Y]:z.origin?.subjectId===z.subjectId&&O?[O]:z.origin?.subjectId?$.get(z.origin.subjectId)??[z.origin]:[z.origin];for(let M of te)m.push({...z,applicationId:N,
subjectId:O?.subjectId??z.subjectId,subjectSelectors:O?.selectors??z.subjectSelectors,subjectClassesUnknown:O?.subjectClassesUnknown??z.subjectClassesUnknown,subjectIdUnknown:O?.
subjectIdUnknown??z.subjectIdUnknown,subjectOptionalSelectors:O?.subjectOptionalSelectors??z.subjectOptionalSelectors,complete:z.complete&&!d.has(z.name)&&(!O||
!O.subjectClassesUnknown&&!O.subjectIdUnknown&&!O.subjectOptionalSelectors?.length),origin:M?{...M,applicationId:N}:void 0})}}if(U)for(let[z,K]of T.values)m.push(
{name:z,selector:":host",applicationId:N,origin:Y,incomingHost:!0,values:Vt(K),fragments:K.fragments,wholeValues:ct(K),complete:!1});for(let z of $.values())for(let K of z)
if(k(K,T)){y.push(K),T.owner!==n&&!K.hostDetached&&ut.has(T.owner)&&E.set(K,O=>{let te=Gi.get(T);return te||(te=(0,se.customPropertyResolver)(Vn(T),T.facts),Gi.
set(T,te)),te(O)});for(let O of p)if((O.shared?K.sharedStyles:K.documentStyles)===!0&&O.selector&&O.value!==void 0&&Ki(O.selector,K))for(let te of K.selectors)m.
push({name:O.name,selector:te,values:[O.value],applicationId:N,complete:!1,subjectSelectors:K.selectors,subjectClassesUnknown:K.subjectClassesUnknown,subjectIdUnknown:K.
subjectIdUnknown,subjectOptionalSelectors:K.subjectOptionalSelectors,subjectId:K.subjectId,origin:K})}if(U)for(let z of p)(z.shared?q.sharedStyles:q.documentStyles)===
!0&&z.selector&&z.value!==void 0&&Ki(z.selector,q)&&m.push({name:z.name,selector:":host",applicationId:N,origin:Y,values:[z.value],complete:!1})}if(!n)for(let T of p)
T.selector&&T.value!==void 0&&m.push({name:T.name,selector:T.selector,values:[T.value],complete:!1});let D=en&&n&&H(en,n.getSourceFile().fileName)&&ut.has(n)&&!lt.
has(n);return{...S,documentProperties:D?Nn?.lookup:void 0,customPropertyWrites:h,customPropertyValues:n?Qe:S.customPropertyValues,registeredCustomProperties:Zt,
scopedCustomProperties:m,componentStyles:s,hostSubjects:x,hostConsumers:w,nativeSubjects:y,hostInheritance:E,siblingStyles:n?Fn.get(n)?.filter(T=>T.css!==t):void 0}}
for(let[t,n]of[...u]){let o=function(y,w,E,b=je){let C=V.evaluate(w),k=ae(C),D=L(t,n,y.getStart());for(let T of k)T==="style"?pe(V.evaluate(E),"css","style",D,"",
S,b):T==="class"?pe(V.evaluate(E),"class","class",D,"",S,b):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes(T)&&pe(V.evaluate(E),"style",T,D);C.dynamic&&me(t,n,y.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},p=function(y){return e.default.isPropertyAccessExpression(y)&&y.name.text==="style"&&!!(R.getTypeAtLocation(y).flags&(e.default.TypeFlags.
Any|e.default.TypeFlags.Unknown))},d=function(y,w,E){let b=R.getNonNullableType(R.getTypeAtLocation(w));R.getPropertyOfType(b,"finished")?.declarations?.some(k=>{
let D=k.getSourceFile().fileName;return e.default.isInterfaceDeclaration(k.parent)&&k.parent.name.text==="Animation"&&I.default.basename(D)==="lib.dom.d.ts"&&Ne.
some(T=>H(T,D))})&&(E&&R.getTypeAtLocation(E).flags&(e.default.TypeFlags.Null|e.default.TypeFlags.Undefined)||(c++,A(Le(L(t,n,y.getStart()),"unresolved","warnin\
g","Review how DOM animation completion is used. The callback or following code may only update presentation.","Verify save and approval outcomes independently \
of animation completion, cancellation and reduced motion."))))},h=function(y,w,E){let b=re(Bt(w),R);b?.name==="finished"&&d(y,b.receiver,E)},m=function(y,w=je){
if(e.default.isClassDeclaration(y)&&(w=zt.get(y)??je),e.default.isAwaitExpression(y)&&h(y,y.expression),e.default.isBinaryExpression(y)&&[e.default.SyntaxKind.EqualsToken,
e.default.SyntaxKind.QuestionQuestionEqualsToken,e.default.SyntaxKind.BarBarEqualsToken,e.default.SyntaxKind.AmpersandAmpersandEqualsToken].includes(y.operatorToken.
kind)){let b=re(y.left,R);b?.name==="onfinish"&&d(y,b.receiver,y.right)}let E=ii(y);if(E){let b=E.target,C=E.value;if(ge(b))pe(C(),"css","style",L(t,n,y.getStart()));else if(e.default.
isPropertyAccessExpression(b)&&ge(b.expression))pe(C(),b.name.text==="cssText"?"css":"style",b.name.text.replace(/[A-Z]/g,k=>"-"+k.toLowerCase()),L(t,n,y.getStart()));else if(e.default.
isElementAccessExpression(b)&&ge(b.expression)){let k=V.evaluate(b.argumentExpression),D=ae(k);for(let T of new Set(D))pe(C(),T==="cssText"?"css":"style",T,L(t,
n,y.getStart()));(k.dynamic||!D.length)&&me(t,n,y.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}else(e.default.
isPropertyAccessExpression(b)||e.default.isElementAccessExpression(b))&&p(b.expression)&&me(t,n,y.getStart(),"DOM style target type is unavailable; this style a\
ssignment requires manual review.")}if(e.default.isCallExpression(y)&&re(y.expression,R)){let b=re(y.expression,R),C=b.receiver,k=b.name;if(k==="then"&&y.arguments[0]&&
h(y,C,y.arguments[0]),k==="addEventListener"&&y.arguments[0]&&y.arguments[1]&&ke(y.arguments[0],R)==="finish"&&d(y,C,y.arguments[1]),k==="animate"&&y.arguments[1]&&
be(C)){let N=R.getResolvedSignature(y)?.declaration?.getSourceFile().fileName;(!N||I.default.basename(N)==="lib.dom.d.ts"&&Ne.some(q=>H(q,N)))&&Vo(y.arguments[1],
L(t,n,y.getStart()))}let D=Et(y);if(D)for(let T of D)pe(V.evaluate(T.value),T.name==="cssText"?"css":"style",T.name.replace(/[A-Z]/g,N=>"-"+N.toLowerCase()),L(t,
n,y.getStart()));if(k&&["insertRule","replaceSync","replace"].includes(k)&&Ve(C)&&pe(V.evaluate(y.arguments[0]),"css","style",L(t,n,y.getStart())),k==="setAttri\
buteNS"&&be(C)&&o(y,y.arguments[1],y.arguments[2],w),k==="setAttribute"&&(be(C)?o(y,y.arguments[0],y.arguments[1],w):Ke(C)&&o(y,y.arguments[1],y.arguments[2],w)),
k==="setProperty"&&ge(C)){let T=V.evaluate(y.arguments[0]),N=ae(T);for(let q of new Set(N))pe(V.evaluate(y.arguments[1]),"style",q,L(t,n,y.getStart()));(T.dynamic||
!N.length)&&me(t,n,y.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}if(k==="setProperty"&&!ge(C)&&p(C)&&me(t,n,y.
getStart(),"DOM style target type is unavailable; this setProperty call requires manual review."),k==="setStyle"&&Ke(C)){let T=V.evaluate(y.arguments[1]),N=ae(T);
for(let q of new Set(N))pe(V.evaluate(y.arguments[2]),"style",q,L(t,n,y.getStart()));(T.dynamic||!N.length)&&me(t,n,y.getStart(),"Dynamic Renderer2 style proper\
ty cannot be fully resolved; known names were inspected.")}k&&["setOption","setPaintProperty"].includes(k)&&me(t,n,y.getStart(),"Styling inside an external rend\
ering engine requires manual review.")}e.default.forEachChild(y,b=>m(b,w))};var us=o,ls=p,cs=d,ds=h,Oo=m;if(!t.endsWith(".ts"))continue;let s=Ce.getSourceFile(t);
if(s){for(let y of gt(s)){let w=ze(y,R);if(!w)continue;let E=zt.get(y)??je,b=Bt(w.expression),C=Oe(b,V);if(!C){me(t,n,w.expression.getStart(),"Angular decorator\
 metadata cannot be resolved statically.");continue}e.default.isObjectLiteralExpression(b)&&b.properties.some(U=>!e.default.isShorthandPropertyAssignment(U)&&(!e.default.
isPropertyAssignment(U)||!ie(U.name)))&&me(t,n,w.expression.getStart(),"Angular metadata includes unsupported spread or computed fields.");let k=new Map;for(let U of y.
members){let Y=ie(U.name);Y&&e.default.isPropertyDeclaration(U)&&U.initializer?k.set(Y,U.initializer):Y&&e.default.isMethodDeclaration(U)&&e.default.isIdentifier(
U.name)&&k.set(Y,U.name)}let D=(U,Y=new Set)=>{if(Y.has(U)){me(t,n,U.getStart(),"Cyclic Angular import metadata cannot be resolved.");return}if(Y=new Set(Y).add(
U),e.default.isArrayLiteralExpression(U)){for(let M of U.elements)D(e.default.isSpreadElement(M)?M.expression:M,Y);return}let z=ci(U);if(z){D(z,Y);return}let K=xt(
V.symbol(U)),O=K?.valueDeclaration??K?.declarations?.[0],te=di(O);if(te){D(te,Y);return}O&&e.default.isClassDeclaration(O)&&(ze(O,R)||hn(O)||ui(O)||O.members.some(
M=>["\u0275cmp","\u0275dir","\u0275mod"].includes(ie(M.name)??"")))||A(Le(L(t,n,U.getStart()),"unresolved","warning","Imported Angular declaration/module metada\
ta is unavailable; attribute directive coverage is incomplete.",yn))},T=C.get("imports");T&&D(T);let N=gi(y,C);w.kind==="component"&&N.incompleteModule&&A(Le(L(
t,n,(T??C.get("standalone")??w.expression).getStart()),"source-error","error","Angular NgModule scope is incomplete, so directive coverage cannot be established\
.","Include the declaring module in checks.source_roots and use statically resolvable NgModule imports and exports."));let q=C.get("selector");q&&V.evaluate(q).
dynamic&&me(t,n,q.getStart(),"Angular selector cannot be fully resolved.");for(let U of["template","styles","templateUrl","styleUrl","styleUrls"]){let Y=C.get(U);
if(!Y)continue;let z=V.evaluate(Y);z.dynamic&&me(t,n,Y.getStart(),`Angular ${U} cannot be fully resolved.`);for(let K of ae(z))if(U==="template"){let O=wt(Y,K),
te=O?.getSourceFile();if(te&&(H(a,te.fileName)||!await xn(te.fileName)))continue;qt(te?.fileName??t,te?.text??n,K,Y.getStart(),k,N,O?vi(O):void 0,E,y)}else if(U!==
"styles"){let O=await wn(t,K);if(O)if(U==="templateUrl")qt(O.file,O.text,O.text,0,k,N,void 0,E,y);else{let te=`${O.file}:${t}:${y.getStart()}`;bi.has(te)||(bi.add(
te),(0,se.checkCSS)(O.text,L(O.file,O.text),nn(O.text,y,Xt.has(y)),O.file.endsWith(".scss")))}}if(U==="styles")for(let K of Ye(Y)){let O=K.expression.getSourceFile();
if(H(a,O.fileName)||!await xn(O.fileName))continue;let te=wt(K.expression,K.value),M=te?.getStart()??K.expression.getStart(),P=`${O.fileName}:${M}:${K.value}:${t}\
:${y.getStart()}`;if(xi.has(P))continue;xi.add(P);let G=te?vi(te):void 0,Me={...nn(K.value,y,Xt.has(y)),emit:Ae=>{let Mt=Ae;if(G){let jo=K.value.split(`
`).slice(0,Ae.line-1).reduce((Bo,Wo)=>Bo+Wo.length+1,0)+Ae.column-1,Bn=O.text.slice(0,G(jo));Mt={...Ae,line:Bn.split(`
`).length,column:Bn.length-Bn.lastIndexOf(`
`)}}S.emit(K.fragments&&Mt.rule==="parse-error"?{...Mt,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+Mt.message}:Mt)}};
(0,se.checkCSS)(K.value,te?L(O.fileName,K.value):L(O.fileName,O.text,M),Me)}}let $=C.get("host");if($){let U=V.evaluate($);U.dynamic&&me(t,n,$.getStart(),"Angul\
ar host metadata cannot be fully resolved.");for(let Y of U.values)if(Y&&typeof Y=="object"&&!Array.isArray(Y))for(let[z,K]of Object.entries(Y)){let O=L(t,n,$.getStart());
z==="class"?pe({values:[K],dynamic:K===ce},"class","",O,"",S,E):z==="style"?pe({values:[K],dynamic:K===ce},"css","",O,"",S,E):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test(z)&&(typeof K=="string"?qt(t,n,`<div ${z}="${K.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,$.getStart(),k,N,void 0,E,y,!0):me(t,n,$.getStart(),
`Cannot resolve host binding ${z}.`))}}for(let U of y.members)for(let Y of et(U)){if(!e.default.isCallExpression(Y.expression))continue;let z=we(Y.expression.expression,
s,R);if(z!=="HostBinding"){!z&&R.getTypeAtLocation(Y.expression.expression).flags&(e.default.TypeFlags.Any|e.default.TypeFlags.Unknown)&&me(t,n,U.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let K=oi(Y.expression,U),O=L(t,n,U.getStart());(K.dynamic||!K.values.
length)&&me(t,n,U.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let te of new Set(ae(K))){let M=te;if(M==="clas\
s"||M==="style"||M.startsWith("style.")||M.startsWith("class."))if(M.startsWith("class.")){let P=e.default.isPropertyDeclaration(U)&&U.modifiers?.some(G=>G.kind===
e.default.SyntaxKind.ReadonlyKeyword)?V.evaluate(U.initializer):void 0;(!P||P.dynamic||P.values.some(Be))&&(0,se.checkClasses)(M.slice(6),O,S,E)}else if(e.default.
isPropertyDeclaration(U)){let[P,G]=M.startsWith("style.")?M.slice(6).split("."):["",""];pe(V.declarationValue(U),M==="class"?"class":M==="style"?"css":"style",P,
O,G,S,E)}else me(t,n,U.getStart(),`Computed HostBinding ${M} cannot be resolved.`)}}}m(s)}}for(let[t,n]of u)if(!Kt.has(t)&&(t.endsWith(".html")&&qt(t,n,n,0),/\.(css|scss)$/.
test(t))){let s=nn(n);Nn?.partials.has(Ze(r,t))&&!bn.has(t)&&(s.documentProperties=Nn.lookup),(0,se.checkCSS)(n,L(t,n),s,t.endsWith(".scss"))}if(j)for(let[t,n]of u){
if(!t.endsWith(".ts"))continue;let s=Ce.getSourceFile(t);s&&j.typescript(s,R,_(t,n,n,o=>o),Jn)}let Mn=new Set;for(let t of i.exceptions){let n=l.filter(s=>s.file===
t.file&&s.rule===t.rule&&(s.rule.startsWith("i18n-")?s.source===t.source:s.source.includes(t.source))&&(t.line===void 0||s.line===t.line)&&(t.column===void 0||s.
column===t.column));if(!(0,ue.isExceptableRule)(t.rule)||n.length!==1||Mn.has(n[0]))W(I.default.resolve(r,t.file),"exception-error",`Exception must match exactl\
y one unsuppressed diagnostic: ${t.rule} (${n.length} matches).`,t.source);else{let s=n[0];Mn.add(s);let{baseline_context:o,baseline_subject:p,...d}=s;g.push({...d,
exception:t.reason})}}let Rt;if(f.baselinePath!==void 0){let t=I.default.resolve(r,f.baselinePath);if(I.default.isAbsolute(f.baselinePath)||f.baselinePath.split(
"/").some(n=>!n||n==="."||n===".."||mt.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(f.baselinePath))W(t,"baseline-error","Use a normalized project-relative path for\
 the diagnostic baseline.");else{let n=await ee(t);if(n!==void 0)try{Rt=(0,ue.readBaseline)(n)}catch(s){W(t,"baseline-error",`Cannot use source baseline: ${s.message}`)}}}
let On=[],He=[];for(let t of l){if(Mn.has(t))continue;if(t.severity!=="error"||!(0,ue.isExceptableRule)(t.rule)){He.push(t);continue}let n=Ce.getSourceFile(I.default.
resolve(r,t.file)),s=n?(0,ue.typescriptBaselineContext)(n,t.line,t.column):[],o=t.baseline_subject?(0,ue.withBaselineContext)(t,...s):{...t,baseline_context:null};
if(!Rt||!o.baseline_context){He.push(o);continue}let p=(0,ue.fingerprint)(o),d=Rt.get(p)??0;d>0?(Rt.set(p,d-1),On.push(o)):He.push(o)}let jn=(t,n)=>t.file.localeCompare(
n.file)||t.line-n.line||t.column-n.column||t.rule.localeCompare(n.rule)||t.message.localeCompare(n.message);He.sort(jn),g.sort(jn),On.sort(jn);let _i=!He.some(t=>t.
severity==="error");return{status:_i?He.length?"warnings":"passed":"failed",valid:_i,files:u.size+[...Kt].filter(t=>!nt(t)).length,checked:c,diagnostics:He,exceptions:g,
source_roots:i.source_roots,...(0,Fo.propertyWarnings)(He,v),...Rt?{existing_diagnostics:On}:{},...ne.length?{excluded_projects:ne}:{}}}0&&(module.exports={angularDeclarations,checkSources});
