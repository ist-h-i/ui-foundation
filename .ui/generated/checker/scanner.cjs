"use strict";var Uo=Object.create;var on=Object.defineProperty;var Ko=Object.getOwnPropertyDescriptor;var zo=Object.getOwnPropertyNames;var qo=Object.getPrototypeOf,$o=Object.prototype.hasOwnProperty;var sn=(f,i)=>()=>{try{return i||f((i={exports:{}}).exports,i),i.exports}catch(r){throw i=0,r}},Ho=(f,i)=>{for(var r in i)on(f,r,{get:i[r],enumerable:!0})},Yi=(f,i,r,a)=>{
if(i&&typeof i=="object"||typeof i=="function")for(let u of zo(i))!$o.call(f,u)&&u!==r&&on(f,u,{get:()=>i[u],enumerable:!(a=Ko(i,u))||a.enumerable});return f};var ve=(f,i,r)=>(r=f!=null?Uo(qo(f)):{},Yi(i||!f||!f.__esModule?on(r,"default",{value:f,enumerable:!0}):r,f)),Go=f=>Yi(on({},"__esModule",{value:!0}),f);var an=sn((ms,Qi)=>{Qi.exports=require("./runtime.cjs").compiler("typescript")});var rn=sn((gs,Zi)=>{Zi.exports=require("./vendor/postcss.cjs").postcss});var Wn=sn((hs,Ji)=>{Ji.exports=require("./vendor/postcss.cjs")["postcss-scss"]});var eo=sn((ys,Xi)=>{Xi.exports=require("./runtime.cjs").compiler("@angular/compiler")});var rs={};Ho(rs,{angularDeclarations:()=>ss,checkSources:()=>as});module.exports=Go(rs);var Je=ve(require("node:fs/promises"),1),he=ve(require("node:fs"),1),D=ve(require("node:path"),1),
t=ve(an(),1),Xe=ve(rn(),1),zn=ve(Wn(),1),Q=ve(eo(),1),se=require("./styles.cjs");var to=require("./vendor/tailwindcss.cjs"),no=ve(rn(),1),io=ve(require("./vendor/postcss-selector-parser.cjs"),1),un=ve(require("./vendor/postcss-value-parser.cjs"),1),
oo=require("./styles.cjs"),_o;function so(){return _o??=(async()=>{let f=await(0,to.__unstable__loadDesignSystem)(""),i=[...f.utilities.keys("static"),...f.utilities.
keys("functional"),...(0,oo.fallbackUtilityRoots)()],r=new Map;return Object.assign(a=>{if(r.has(a))return r.get(a);let u=f.candidatesToCss([a])[0];if(!u){r.set(
a,void 0);return}let l=no.default.parse(u),h=[];l.walkDecls(O=>{let M=O.parent;for(;M;){if(M.type==="rule"){let G=!1;if((0,io.default)(ne=>ne.walkClasses(J=>{J.
value===a&&(G=!0)})).processSync(M.selector),G){h.push(O);break}}M=M.parent}});let c=f.parseCandidate(a)[0],F=c?.kind==="arbitrary"?c.value:c?.kind==="functiona\
l"&&c.value?.kind==="arbitrary"?c.value.value:void 0,C=new Set,S=c?.kind==="functional"||c?.kind==="arbitrary"?c.modifier:void 0,b=[F,S?.kind==="arbitrary"?S.value:
void 0].filter(O=>O!==void 0).join(" ");(0,un.default)(b).walk(O=>{if(O.type==="function"&&O.value==="var"){let M=O.nodes.find(G=>G.type==="word")?.value;M&&C.add(
M)}});let A=new Map(h.filter(O=>O.prop.startsWith("--tw-")).map(O=>[O.prop,O.value])),B=(O,M=new Set)=>{let G=(0,un.default)(O);return G.walk(ne=>{if(ne.type!==
"function"||ne.value!=="var")return;let J=ne.nodes.find(ye=>ye.type==="word")?.value;if(!J?.startsWith("--tw-")||C.has(J))return;let oe=ne.nodes.findIndex(ye=>ye.
type==="div"&&ye.value===","),ue=oe<0?"":un.default.stringify(ne.nodes.slice(oe+1)),Ee=M.has(J)?"":B(A.get(J)??ue,new Set([...M,J]));return Object.assign(ne,{type:"\
word",value:Ee}),!1}),G.toString()},ee=[];for(let O of h){if(O.prop==="mask-image"&&/var\(--tw-mask-(linear|radial|conic)\)/.test(O.value)&&h.some(G=>/^--tw-mask-.*-(size|position|color)$/.
test(G.prop)))continue;if(!O.prop.startsWith("--tw-")){ee.push([O.prop,B(O.value)]);continue}let M;if(/^--tw-gradient-(from|via|to)$/.test(O.prop))M="color";else if(O.
prop.endsWith("-color"))M="color";else if(/^--tw-mask-.*-position$/.test(O.prop))M="mask-position";else if(/^--tw-mask-.*-size$/.test(O.prop))M="mask-size";else if(/^--tw-gradient-.*-position$/.
test(O.prop))M="background-position";else if(/^--tw-(?:inset-)?ring-shadow$/.test(O.prop)&&F!==void 0){ee.push(["outline-width",F]);continue}else/^--tw-(?:translate|scale)-[xyz]$/.
test(O.prop)?M=O.prop.includes("-scale-")?"scale":"translate":/^--tw-(?:rotate|skew)-[xyz]$/.test(O.prop)?M="transform":O.prop==="--tw-font-weight"?M="font-weig\
ht":/^--tw-(?:inset-)?shadow$/.test(O.prop)?M="box-shadow":O.prop==="--tw-text-shadow"?M="text-shadow":/^--tw-(?:backdrop-)?(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia|drop-shadow)$/.
test(O.prop)&&(M="filter");M&&ee.push([M,B(O.value)])}return r.set(a,ee),ee},{disjointClassPrefix:a=>{if(!/^[a-z]+-$/.test(a))return!1;let u=a.slice(0,-1);return!i.
some(l=>l===u||l.startsWith(`${u}-`))},variantThresholds:a=>{let u=f.parseVariant(a);for(;u?.kind==="compound";)u=u.variant;return u?.kind==="functional"&&["min",
"max","@","@min","@max"].includes(u.root)&&u.value?.kind==="arbitrary"?[u.value.value]:[]}})})()}var Z=ve(an(),1),xe=f=>{for(;Z.default.isParenthesizedExpression(f)||Z.default.isAsExpression(f)||Z.default.isTypeAssertionExpression(f)||Z.default.isNonNullExpression(
f)||Z.default.isSatisfiesExpression(f);)f=f.expression;return f};function Un(f){let i=xe(f);return Z.default.isCallExpression(i)&&!i.questionDotToken&&i.arguments.
length===0&&!i.typeArguments?.length&&Z.default.isPropertyAccessExpression(i.expression)&&i.expression.expression.kind===Z.default.SyntaxKind.ThisKeyword&&!i.expression.
questionDotToken?i:void 0}function Yo(f,i){let r=Un(f),a=Un(i);return!!r&&!!a&&r.expression.name.text===a.expression.name.text}function Qo(f){return Z.default.isBlock(
f)?f.statements.length===1&&Z.default.isReturnStatement(f.statements[0])&&f.statements[0].expression?xe(f.statements[0].expression):void 0:xe(f)}function jt(f,i){
let r=xe(f);return Z.default.isIdentifier(r)&&r.text===i}function pt(f,i){let r=xe(f);return Z.default.isBinaryExpression(r)&&r.operatorToken.kind===i?r:void 0}
function Kn(f,i){let r=xe(f);return Z.default.isStringLiteralLike(r)&&r.text===i}function ao(f){return xe(f).kind===Z.default.SyntaxKind.NullKeyword}function Zo(f,i){
if(!Z.default.isIfStatement(f)||f.elseStatement)return!1;let r=pt(f.expression,Z.default.SyntaxKind.BarBarToken);if(!r)return!1;let a=pt(r.left,Z.default.SyntaxKind.
EqualsEqualsToken),u=pt(r.right,Z.default.SyntaxKind.EqualsEqualsEqualsToken),l=Z.default.isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.
statements[0]:f.thenStatement;return!!a&&jt(a.left,i)&&ao(a.right)&&!!u&&jt(u.left,i)&&Kn(u.right,"")&&Z.default.isReturnStatement(l)&&!!l.expression&&Kn(l.expression,
"")}function Jo(f){let i=/^\/\^\[([^\]]+)\]\+\$\/$/.exec(f.text);if(!i)return!1;let r=new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_+-"),
a=i[1];for(let u=0;u<a.length;u++){let l=a[u];if(!r.has(l))return!1;if(a[u+1]==="-"&&u+2<a.length){let h=a[u+2],c=l.charCodeAt(0),F=h.charCodeAt(0);if(c>F)return!1;
for(let C=c;C<=F;C++)if(!r.has(String.fromCharCode(C)))return!1;u+=2}}return!0}function Xo(f,i){if(!Z.default.isIfStatement(f)||f.elseStatement)return!1;let r=pt(
f.expression,Z.default.SyntaxKind.BarBarToken);if(!r)return!1;let a=pt(r.left,Z.default.SyntaxKind.ExclamationEqualsEqualsToken);if(!a||!Z.default.isTypeOfExpression(
xe(a.left))||!jt(xe(a.left).expression,i)||!Kn(a.right,"string"))return!1;let u=xe(r.right);if(!Z.default.isPrefixUnaryExpression(u)||u.operator!==Z.default.SyntaxKind.
ExclamationToken)return!1;let l=xe(u.operand);if(!Z.default.isCallExpression(l)||l.arguments.length!==1||!jt(l.arguments[0],i)||l.questionDotToken||!Z.default.isPropertyAccessExpression(
l.expression)||l.expression.name.text!=="test")return!1;let h=xe(l.expression.expression);if(!Z.default.isRegularExpressionLiteral(h)||!Jo(h))return!1;let c=Z.default.
isBlock(f.thenStatement)&&f.thenStatement.statements.length===1?f.thenStatement.statements[0]:f.thenStatement;return Z.default.isThrowStatement(c)}function es(f,i){
if(!Z.default.isBlock(f))return!1;let r=f.statements;if(r.length!==3&&r.length!==4)return!1;let a=r[0];if(!Z.default.isVariableStatement(a)||!(a.declarationList.
flags&Z.default.NodeFlags.Const)||a.declarationList.declarations.length!==1)return!1;let u=a.declarationList.declarations[0];if(!Z.default.isIdentifier(u.name)||
!u.initializer||!i.isTrustedInputRead(xe(u.initializer)))return!1;let l=u.name.text,h=1;if(r.length===4&&!Zo(r[h++],l)||!Xo(r[h++],l))return!1;let c=r[h];return Z.default.
isReturnStatement(c)&&!!c.expression&&jt(c.expression,l)}function ro(f,i){if(i.intrinsicRegExpTestIntact!==!0||!i.utilities?.disjointClassPrefix)return!1;let r=Qo(
f);if(!r||!Z.default.isConditionalExpression(r)||!ao(r.whenFalse))return!1;let a=Un(r.condition),u=pt(r.whenTrue,Z.default.SyntaxKind.PlusToken);if(!a||!u||!Yo(
a,u.right)||!Z.default.isStringLiteralLike(xe(u.left)))return!1;let l=xe(u.left).text;if(!i.utilities.disjointClassPrefix(l))return!1;let h=i.resolveComputed(a);
return!!h&&es(h,i)}var ft=ve(require("node:path"),1),uo=ve(rn(),1),lo=ve(Wn(),1);function co(f,i,r,a,u,l){let h=new Set(f.entries);if(![...h].some(M=>i.has(M)))return;let c=new Set,F=new Map,C=new Set,S=new Set,b=new Set(u),A=l&&a!=="unknown"&&
f.entries.every(M=>i.has(M));function B(M,G,ne){try{let J=ne?lo.default.parse(M):uo.default.parse(M);/\$|#\{|\\/.test(M)&&(A=!1),J.walkAtRules(oe=>{if(oe.name.toLowerCase()===
"property"&&b.add(oe.params.trim()),h.has(G)&&ne&&oe.parent===J&&oe.name==="use"){let ue=/^(['"])(\.\/[\w/-]+)\1$/.exec(oe.params);if(ue){let Ee=ft.default.posix.
join(ft.default.posix.dirname(G),ue[2]),ye=ft.default.posix.join(ft.default.posix.dirname(Ee),"_"+ft.default.posix.basename(Ee)+".scss");i.has(ye)&&!i.has(Ee+".\
scss")&&c.add(ye)}}/^(import|use|forward|include|extend|if|for|each|while|at-root)$/i.test(oe.name)&&(A=!1)}),J.walkDecls(oe=>{let ue=oe.prop;if(!ue.startsWith(
"--"))return;let Ee=oe.parent;if(!h.has(G)||Ee?.type!=="rule"||Ee.parent!==J||Ee.selector!==":root"){S.add(ue);return}F.has(ue)&&C.add(ue);let ye=oe.source.start;
F.set(ue,{value:oe.value.trim(),root:{name:ue,file:G,line:ye.line,column:ye.column}})})}catch{A=!1}}for(let[M,G]of i)B(G,M,M.endsWith(".scss"));for(let M of r)B(
M,"",!0);let ee=M=>{let G=F.get(M),ne=G?.value;return!G||!ne||C.has(M)||b.has(M)||/^(?:initial|inherit|unset|revert|revert-layer)$/i.test(ne)||/\$|#\{|\\/.test(
ne)?{complete:!1,candidates:[]}:{complete:A&&!S.has(M)&&a!=="unknown"&&!a.has(M),candidates:[{value:ne,resolve:ee,root:G.root}]}};return{lookup:M=>S.has(M)||a!==
"unknown"&&a.has(M)?{complete:!1,candidates:[]}:ee(M),partials:c}}var Fo=require("./report.cjs");var X=ve(an(),1);function po(f,i,r){if(!r||!X.default.isForStatement(f)||i.statements.at(-2)!==f||!X.default.isThrowStatement(i.statements.at(-1)))return;let a=J=>{
for(;X.default.isParenthesizedExpression(J)||X.default.isAsExpression(J)||X.default.isTypeAssertionExpression(J)||X.default.isNonNullExpression(J)||X.default.isSatisfiesExpression(
J);)J=J.expression;return J},u=(J,oe)=>r.getSymbolAtLocation(J)===r.getSymbolAtLocation(oe)&&!!r.getSymbolAtLocation(J),l=f.initializer,h=f.condition,c=f.incrementor;
if(!l||!X.default.isVariableDeclarationList(l)||!(l.flags&X.default.NodeFlags.Let)||l.declarations.length!==1)return;let F=l.declarations[0];if(!X.default.isIdentifier(
F.name)||!F.initializer||!X.default.isNumericLiteral(F.initializer)||Number(F.initializer.text)!==0||!h||!X.default.isBinaryExpression(h)||h.operatorToken.kind!==
X.default.SyntaxKind.LessThanToken||!X.default.isIdentifier(h.left)||!u(h.left,F.name))return;let C=a(h.right);if(!X.default.isPropertyAccessExpression(C)||C.name.
text!=="length"||!X.default.isIdentifier(C.expression)||!c||!(X.default.isPostfixUnaryExpression(c)||X.default.isPrefixUnaryExpression(c))||c.operator!==X.default.
SyntaxKind.PlusPlusToken||!X.default.isIdentifier(c.operand)||!u(c.operand,F.name)||!X.default.isBlock(f.statement)||f.statement.statements.length!==2)return;let[
S,b]=f.statement.statements;if(!S||!X.default.isVariableStatement(S)||!(S.declarationList.flags&X.default.NodeFlags.Const)||S.declarationList.declarations.length!==
1)return;let A=S.declarationList.declarations[0];if(!X.default.isIdentifier(A.name)||!A.initializer)return;let B=a(A.initializer);if(!X.default.isElementAccessExpression(
B)||!X.default.isIdentifier(B.expression)||!u(B.expression,C.expression)||!X.default.isIdentifier(B.argumentExpression)||!u(B.argumentExpression,F.name)||!b||!X.default.
isIfStatement(b)||b.elseStatement)return;let ee=a(b.expression);if(!X.default.isBinaryExpression(ee)||ee.operatorToken.kind!==X.default.SyntaxKind.EqualsEqualsEqualsToken||
!X.default.isIdentifier(ee.left)||!X.default.isIdentifier(ee.right))return;let O=u(ee.left,A.name)?ee.right:u(ee.right,A.name)?ee.left:void 0;if(!O||u(O,A.name)||
u(O,F.name))return;let M=r.getSymbolAtLocation(O)?.valueDeclaration;if(!M||!(X.default.isParameter(M)||X.default.isVariableDeclaration(M)))return;let G=b.thenStatement;
if(X.default.isBlock(G)){if(G.statements.length!==1)return;G=G.statements[0]}if(!X.default.isReturnStatement(G)||!G.expression)return;let ne=a(G.expression);if(!(!X.default.
isIdentifier(ne)||!u(ne,A.name)))return{collection:C.expression,input:O}}var re=require("./application.cjs");var fo={"uiFoundation.actionButton.busy":{},"uiFoundation.actionControl.busy":{},"uiFoundation.actionFeedback.busy":{},"uiFoundation.actionLink.external":{},"ui\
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
length&&a.attributes.length===Object.keys(l).length&&Object.entries(l).every(([h,c])=>a.attributes.some(F=>F.name===h&&F.value===c))}if(!i(f,":svg:svg",{class:"\
ui-select-control__chevron",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",focusable:"false"})||f.children.length!==
1)return!1;let r=f.children[0];return i(r,":svg:path",{d:"m6 9 6 6 6-6"})&&!r.children.length}var mt=new Set(["node_modules",".git",".agents","dist","build","co\
verage","artifacts"]),is=new Set([".ts",".html",".css",".scss"]),ce=Symbol("unknown"),$=(f,i)=>i===f||!D.default.relative(f,i).startsWith(".."+D.default.sep)&&D.default.
relative(f,i)!==".."&&!D.default.isAbsolute(D.default.relative(f,i)),Ze=(f,i)=>D.default.relative(f,i).split(D.default.sep).join("/");function Pe(f,i,r,a,u,l){let h=f.
text.slice(0,Math.max(0,f.offset)),c=h.split(`
`).length,F=h.length-h.lastIndexOf(`
`);return{file:f.file,line:c,column:F,rule:i,severity:r,message:a,suggestion:u,source:l??f.text.slice(f.offset).split(`
`)[0]??""}}var tt=new WeakSet,bo=new WeakMap,qn=new WeakMap;function So(f){if(!f.dynamic&&f.values.length===1)return f.values[0];let i=f.dynamic?[...f.values,ce]:
f.values;return i.length?(tt.add(i),bo.set(i,f),i):ce}function gt(f){return f===ce?{values:[],dynamic:!0}:Array.isArray(f)&&tt.has(f)?bo.get(f)??{values:fe(f).filter(
i=>i!==ce),dynamic:f.includes(ce)}:{values:[f],dynamic:!1}}function Be(f){return f===ce?!0:Array.isArray(f)&&tt.has(f)?f.some(Be):!!f}var Oe=f=>({values:f.flatMap(
i=>i.values),dynamic:f.some(i=>i.dynamic),fragments:f.some(i=>i.fragments),completeValues:f.flatMap(De)});function fe(f){return f.flatMap(i=>Array.isArray(i)&&tt.
has(i)?fe(i):[i])}function De(f){return fe(f.fragments?f.completeValues??[]:f.values)}function ln(f,i,r){let a=fe(f.values).filter(F=>F!==ce),u=F=>r==="&&"?!!F:
r==="||"?!F:F==null,l=a.filter(F=>!u(F)),h=f.dynamic||a.some(u),c=Oe([{...f,values:l,completeValues:De(f).filter(F=>!u(F))},...h?[i()]:[]]);return{...c,dynamic:f.
dynamic||c.dynamic}}function vo(f,i,r){let a=fe(f.values).filter(l=>l!==ce);return Oe([...f.dynamic||a.some(l=>!!l)?[i()]:[],...f.dynamic||a.some(l=>!l)?[r()]:[]])}
function We(f){return f==null||["string","number","boolean"].includes(typeof f)}function $n(f,i){let r=[],a=!1;for(let h of fe(f.values))for(let c of fe(i.values)){
if(!We(h)||!We(c)){a=!0;continue}let F=typeof h=="string"||typeof c=="string"?String(h)+String(c):Number(h)+Number(c);typeof F=="number"&&!Number.isFinite(F)?a=
!0:r.push(F)}let u=f.dynamic||i.dynamic||a||!r.length||r.length>128,l=[];for(let h of De(f))for(let c of De(i))if(We(h)&&We(c)){let F=typeof h=="string"||typeof c==
"string"?String(h)+String(c):Number(h)+Number(c);(typeof F!="number"||Number.isFinite(F))&&l.push(F)}return u&&r.push(...f.values,...i.values),{values:r.slice(0,
128),dynamic:u,fragments:u,completeValues:l.slice(0,128)}}function mo(f){return t.default.isBinaryExpression(f)&&f.operatorToken.kind>=t.default.SyntaxKind.FirstAssignment&&
f.operatorToken.kind<=t.default.SyntaxKind.LastAssignment}function os(f){return(t.default.isPrefixUnaryExpression(f)||t.default.isPostfixUnaryExpression(f))&&(f.
operator===t.default.SyntaxKind.PlusPlusToken||f.operator===t.default.SyntaxKind.MinusMinusToken)}function ie(f){if(f&&(t.default.isIdentifier(f)||t.default.isStringLiteralLike(
f)||t.default.isNumericLiteral(f)))return f.text}function ke(f,i,r=new Set){if(r.has(f))return;if(r=new Set(r).add(f),t.default.isStringLiteralLike(f)||t.default.
isNumericLiteral(f))return f.text;if(t.default.isParenthesizedExpression(f)||t.default.isAsExpression(f)||t.default.isNonNullExpression(f)||t.default.isSatisfiesExpression(
f))return ke(f.expression,i,r);if(t.default.isBinaryExpression(f)&&f.operatorToken.kind===t.default.SyntaxKind.PlusToken){let l=ke(f.left,i,r),h=ke(f.right,i,r);
return l!==void 0&&h!==void 0?l+h:void 0}let a=i?.getSymbolAtLocation(f);a&&a.flags&t.default.SymbolFlags.Alias&&(a=i?.getAliasedSymbol(a));let u=a?.valueDeclaration;
return u&&t.default.isVariableDeclaration(u)&&t.default.isVariableDeclarationList(u.parent)&&u.parent.flags&t.default.NodeFlags.Const&&u.initializer?ke(u.initializer,
i,r):void 0}function le(f,i){if(t.default.isPropertyAccessExpression(f))return{receiver:f.expression,name:f.name.text};if(t.default.isElementAccessExpression(f))
return{receiver:f.expression,name:f.argumentExpression?ke(f.argumentExpression,i):void 0}}function et(f){return t.default.canHaveDecorators(f)?t.default.getDecorators(
f)??[]:[]}function xo(f,i){for(let r of i.statements){if(!t.default.isImportDeclaration(r)||!t.default.isStringLiteral(r.moduleSpecifier))continue;let a=r.importClause?.
namedBindings;if(a&&t.default.isNamedImports(a)&&t.default.isIdentifier(f)){let u=a.elements.find(l=>l.name.text===f.text);if(u)return{module:r.moduleSpecifier.
text,export:u.propertyName?.text??u.name.text}}if(a&&t.default.isNamespaceImport(a)&&t.default.isPropertyAccessExpression(f)&&t.default.isIdentifier(f.expression)&&
a.name.text===f.expression.text)return{module:r.moduleSpecifier.text,export:f.name.text}}}function we(f,i,r){let a=xo(f,i),u=a?.module==="@angular/core"?a.export:
void 0;if(u&&r){let l=t.default.isPropertyAccessExpression(f)?f.expression:f;r.getSymbolAtLocation(l)?.declarations?.some(c=>t.default.isImportSpecifier(c)||t.default.
isNamespaceImport(c)||t.default.isImportClause(c))||(u=void 0)}if(!u&&r){let l=r.getSymbolAtLocation(t.default.isPropertyAccessExpression(f)?f.name:f),h=new Set;
for(;l&&!h.has(l)&&h.size<32;){if(h.add(l),l.declarations?.some(c=>c.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))){u=
l.name;break}for(let c of l.declarations??[]){let F=t.default.isImportSpecifier(c)?c.parent.parent.parent:t.default.isExportSpecifier(c)?c.parent.parent:void 0;
F&&(t.default.isImportDeclaration(F)||t.default.isExportDeclaration(F))&&F.moduleSpecifier&&t.default.isStringLiteral(F.moduleSpecifier)&&F.moduleSpecifier.text===
"@angular/core"&&(t.default.isImportSpecifier(c)||t.default.isExportSpecifier(c))&&(u=c.propertyName?.text??c.name.text)}if(u||!(l.flags&t.default.SymbolFlags.Alias))
break;l=r.getImmediateAliasedSymbol(l)}}return u}function wo(f,i,r){let a=we(f,i,r);if(a==="Component")return"component";if(a==="Directive")return"directive"}var go=new WeakMap,
ho=new Map([[Q.ASTWithSource,"ASTWithSource"],[Q.LiteralPrimitive,"LiteralPrimitive"],[Q.LiteralArray,"LiteralArray"],[Q.LiteralMap,"LiteralMap"],[Q.Conditional,
"Conditional"],[Q.Binary,"Binary"],[Q.PropertyRead,"PropertyRead"],[Q.Call,"Call"],[Q.Interpolation,"Interpolation"],[Q.PrefixNot,"PrefixNot"]]);function ht(f){
let i=go.get(f);if(i)return i;i=[];function r(a){t.default.isClassDeclaration(a)&&i.push(a),t.default.forEachChild(a,r)}return r(f),go.set(f,i),i}function ze(f,i){
for(let r of et(f)){if(!t.default.isCallExpression(r.expression))continue;let a=wo(r.expression.expression,f.getSourceFile(),i);if(a&&r.expression.arguments[0])
return{kind:a,expression:r.expression.arguments[0]}}}var cn=class f{constructor(i,r=[],a=new Map,u=new Map,l=[],h=new Map){this.checker=i;this.libraries=r;this.
bindings=a;this.ranges=u;this.sources=l;this.builtinIntegrity=h}checker;libraries;bindings;ranges;sources;builtinIntegrity;referenceCache=new WeakMap;referenceState={
indexed:new Set,bySymbol:new Map};computedOwnerEscapeCache=new WeakMap;ownerExposure={indexed:!1,owners:new Set};methodReplacementState={indexed:!1,writes:[],byMethod:new WeakMap};symbol(i){
return t.default.isIdentifier(i)&&t.default.isShorthandPropertyAssignment(i.parent)&&i.parent.name===i?this.checker?.getShorthandAssignmentValueSymbol(i.parent):
this.checker?.getSymbolAtLocation(t.default.isPropertyAccessExpression(i)?i.name:i)}computedValue(i,r=new Set){if(!i||!t.default.isCallExpression(i)||we(i.expression,
i.getSourceFile(),this.checker)!=="computed")return{values:[],dynamic:!0};let a=i.arguments[0];return!a||!t.default.isArrowFunction(a)||a.parameters.length?{values:[],
dynamic:!0}:t.default.isBlock(a.body)?this.blockValue(a.body,r):this.evaluate(a.body,r)}fork(){let i=new f(this.checker,this.libraries,new Map(this.bindings),new Map(
[...this.ranges].map(([r,a])=>[r,{...a}])),this.sources,this.builtinIntegrity);return i.referenceCache=this.referenceCache,i.referenceState=this.referenceState,
i.computedOwnerEscapeCache=this.computedOwnerEscapeCache,i.ownerExposure=this.ownerExposure,i.methodReplacementState=this.methodReplacementState,i}unwrapped(i){
for(;t.default.isParenthesizedExpression(i)||t.default.isAsExpression(i)||t.default.isTypeAssertionExpression(i)||t.default.isNonNullExpression(i)||t.default.isSatisfiesExpression(
i);)i=i.expression;return i}standard(i,r){let a=this.symbol(i);return a?.name===r&&!!a.declarations?.some(u=>this.libraries.some(l=>$(l,u.getSourceFile().fileName)))}ownInstanceFieldWrite(i){
if(!t.default.isPropertyAccessExpression(i)||i.expression.kind!==t.default.SyntaxKind.ThisKeyword)return!1;let r=i;for(;r.parent&&!t.default.isClassDeclaration(
r.parent);)if(r=r.parent,t.default.isFunctionExpression(r)||t.default.isFunctionDeclaration(r))return!1;let a=r.parent;return!!a&&t.default.isClassDeclaration(a)&&
!a.heritageClauses?.length&&a.members.some(u=>t.default.isPropertyDeclaration(u)&&ie(u.name)===i.name.text)}unknownIntrinsicMember(i,r){if(!t.default.isElementAccessExpression(
i)||ke(i.argumentExpression,this.checker)!==void 0)return!1;let a=this.unwrapped(i.expression),u=8;for(;t.default.isIdentifier(a)&&u-- >0;){let F=this.symbol(a)?.
valueDeclaration;if(!F||!t.default.isVariableDeclaration(F)||!F.initializer)break;a=this.unwrapped(F.initializer)}let l=this.checker?.getTypeAtLocation(a);if(r===
"Array"?t.default.isArrayLiteralExpression(a)||!!l&&!!this.checker?.isArrayType(l):t.default.isRegularExpressionLiteral(a)||l?.getSymbol()?.name==="RegExp")return!0;
let c=i;for(;(t.default.isParenthesizedExpression(c.parent)||t.default.isAsExpression(c.parent)||t.default.isNonNullExpression(c.parent))&&c.parent.expression===
c;)c=c.parent;return!!l&&!!(l.flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown))&&t.default.isCallExpression(c.parent)&&c.parent.arguments.includes(c)&&
!!le(c.parent.expression,this.checker)&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(le(c.parent.expression,this.checker).name??"")}builtinIntact(i){
let r=this.builtinIntegrity.get(i);if(r!==void 0)return r;let a=!0,u=l=>{if(!a||t.default.isTypeNode(l))return;t.default.isIdentifier(l)&&["Function","eval"].includes(
l.text)&&this.standard(l,l.text)&&(a=!1);let h=le(l,this.checker);if(h?.name&&["constructor","eval","Function"].includes(h.name)&&(a=!1),t.default.isCallExpression(
l)){let c=le(l.expression,this.checker);if(c?.name&&["assign","defineProperty","defineProperties","setPrototypeOf"].includes(c.name)&&l.arguments[0]){let F=l.arguments[0],
C=8;for(;t.default.isIdentifier(F)&&C-- >0;){let S=this.symbol(F)?.valueDeclaration;if(!S||!t.default.isVariableDeclaration(S)||!S.initializer)break;F=this.unwrapped(
S.initializer)}this.unknownIntrinsicMember(F,i==="Array"?"Array":"RegExp")&&(a=!1)}}if(i==="Array"){let c=le(l,this.checker),F=c?.name;if(F&&["includes","map","\
filter","some","every","find"].includes(F)&&this.written(this.accessUse(l))&&!this.ownInstanceFieldWrite(l)&&(a=!1),this.unknownIntrinsicMember(l,"Array")&&(a=!1),
F&&["constructor","__proto__","prototype"].includes(F)&&!(F==="prototype"&&c&&this.standard(c.receiver,"Object"))&&(a=!1),c&&this.standard(c.receiver,"Object")&&
(F===void 0||["getPrototypeOf","setPrototypeOf"].includes(F))&&(a=!1),F&&["getPrototypeOf","setPrototypeOf"].includes(F)&&(a=!1),t.default.isIdentifier(l)&&l.text===
"Object"&&this.standard(l,"Object")&&this.accessUse(l)===l&&(a=!1),t.default.isBindingElement(l)){let C=l.propertyName?t.default.isComputedPropertyName(l.propertyName)?
ke(l.propertyName.expression,this.checker):ie(l.propertyName):ie(l.name);(C===void 0?l.propertyName&&t.default.isComputedPropertyName(l.propertyName):["construc\
tor","prototype","__proto__"].includes(C))&&(a=!1)}if(t.default.isIdentifier(l)&&l.text==="Reflect"&&this.standard(l,"Reflect")&&(a=!1),t.default.isCallExpression(
l)){let C=le(l.expression,this.checker);if(C?.name==="defineProperty"&&this.standard(C.receiver,"Object")&&l.arguments[1]){let S=ke(l.arguments[1],this.checker);
(S===void 0||["includes","map","filter","some","every","find"].includes(S))&&(a=!1)}}}if(t.default.isIdentifier(l)&&l.text===i&&this.standard(l,i)){let c=this.accessUse(
l),F=!!this.checker&&!!(this.checker.getTypeAtLocation(c).flags&(t.default.TypeFlags.NumberLike|t.default.TypeFlags.StringLike|t.default.TypeFlags.BooleanLike)),
C=t.default.isCallExpression(c.parent)&&c.parent.expression===c||t.default.isNewExpression(c.parent)&&c.parent.expression===c,S=t.default.isPropertyAccessExpression(
c)&&c.expression===l&&!!this.checker?.getTypeAtLocation(c).getCallSignatures().length,b=c.parent,A=i==="Number"&&c===l&&t.default.isCallExpression(b)&&b.arguments.
includes(c)&&t.default.isPropertyAccessExpression(b.expression)&&["map","filter","some","every","find"].includes(b.expression.name.text)&&!!this.checker&&this.checker.
isArrayType(this.checker.getTypeAtLocation(b.expression.expression))&&!!this.symbol(b.expression)?.declarations?.some(B=>this.libraries.some(ee=>$(ee,B.getSourceFile().
fileName)))&&this.builtinIntact("Array");(this.written(c)||!F&&!C&&!S&&!A)&&(a=!1)}t.default.forEachChild(l,u)};for(let l of this.sources)u(l);return this.builtinIntegrity.
set(i,a),a}nativeIntact(i){return this.builtinIntact(i)}hasOwnCall(i){return t.default.isCallExpression(i)&&t.default.isPropertyAccessExpression(i.expression)&&
i.expression.name.text==="hasOwn"&&this.standard(i.expression.expression,"Object")&&this.builtinIntact("Object")&&i.arguments.length===2}refine(i,r,a){if(i=this.
unwrapped(i),t.default.isPrefixUnaryExpression(i)&&i.operator===t.default.SyntaxKind.ExclamationToken){this.refine(i.operand,!r,a);return}if(t.default.isBinaryExpression(
i)&&(i.operatorToken.kind===t.default.SyntaxKind.BarBarToken&&!r||i.operatorToken.kind===t.default.SyntaxKind.AmpersandAmpersandToken&&r)){this.refine(i.left,r,
a),this.refine(i.right,r,a);return}if(t.default.isBinaryExpression(i)&&t.default.isTypeOfExpression(this.unwrapped(i.left))&&t.default.isStringLiteralLike(i.right)&&
i.right.text==="string"&&([t.default.SyntaxKind.EqualsEqualsEqualsToken,t.default.SyntaxKind.EqualsEqualsToken].includes(i.operatorToken.kind)&&r||[t.default.SyntaxKind.
ExclamationEqualsEqualsToken,t.default.SyntaxKind.ExclamationEqualsToken].includes(i.operatorToken.kind)&&!r)){let S=this.unwrapped(this.unwrapped(i.left).expression),
b=t.default.isIdentifier(S)?this.symbol(S)?.valueDeclaration:void 0;b&&(t.default.isParameter(b)||t.default.isVariableDeclaration(b))&&!this.references(b).some(
A=>this.written(this.accessUse(A)))&&this.ranges.set(b,{...this.ranges.get(b),string:!0})}let u,l,h,c=!1;if(r&&t.default.isCallExpression(i)&&t.default.isPropertyAccessExpression(
i.expression)&&i.expression.name.text==="isSafeInteger"&&this.standard(i.expression.expression,"Number")&&this.builtinIntact("Number")&&i.arguments.length===1&&
(u=i.arguments[0],c=!0),t.default.isBinaryExpression(i)){let S=i.operatorToken.kind,b=this.evaluate(i.right,a);if(!b.dynamic&&b.values.length===1&&typeof b.values[0]==
"number"){let A=b.values[0];u=i.left,r||(S={[t.default.SyntaxKind.LessThanToken]:t.default.SyntaxKind.GreaterThanEqualsToken,[t.default.SyntaxKind.LessThanEqualsToken]:t.default.
SyntaxKind.GreaterThanToken,[t.default.SyntaxKind.GreaterThanToken]:t.default.SyntaxKind.LessThanEqualsToken,[t.default.SyntaxKind.GreaterThanEqualsToken]:t.default.
SyntaxKind.LessThanToken}[S]??t.default.SyntaxKind.Unknown),S===t.default.SyntaxKind.LessThanToken?h=Math.ceil(A)-1:S===t.default.SyntaxKind.LessThanEqualsToken?
h=Math.floor(A):S===t.default.SyntaxKind.GreaterThanToken?l=Math.floor(A)+1:S===t.default.SyntaxKind.GreaterThanEqualsToken?l=Math.ceil(A):u=void 0}}if(u){let S=this.
unwrapped(u),b=t.default.isIdentifier(S)?this.symbol(S)?.valueDeclaration:void 0;if(b&&(t.default.isParameter(b)||t.default.isVariableDeclaration(b))&&!this.references(
b).some(A=>this.written(this.accessUse(A)))){let A={...this.ranges.get(b)};if(c&&(A.integer=!0),l!==void 0&&(A.min=Math.max(A.min??-1/0,l)),h!==void 0&&(A.max=Math.
min(A.max??1/0,h)),this.ranges.set(b,A),A.integer&&Number.isSafeInteger(A.min)&&Number.isSafeInteger(A.max)&&A.max-A.min<128){let B=Array.from({length:Math.max(
0,A.max-A.min+1)},(O,M)=>A.min+M),ee=this.bindings.get(b);this.bindings.set(b,{values:ee&&!ee.dynamic?ee.values.filter(O=>B.includes(O)):B,dynamic:!1})}}}if(!r||
!t.default.isCallExpression(i))return;let F,C;if(t.default.isPropertyAccessExpression(i.expression)&&i.expression.name.text==="includes"&&this.builtinIntact("Ar\
ray")&&i.arguments.length===1){let S=this.evaluate(i.expression.expression,a);!S.dynamic&&S.values.every(b=>Array.isArray(b)&&!tt.has(b)&&b.every(A=>typeof A=="\
string"||typeof A=="number"))&&(F=i.arguments[0],C={values:S.values.flatMap(b=>b),dynamic:!1})}else if(this.hasOwnCall(i)){let S=this.evaluate(i.arguments[0],a),
b=this.unwrapped(i.arguments[1]),A=t.default.isIdentifier(b)?this.symbol(b)?.valueDeclaration:void 0,B=this.evaluate(b,a);(A&&this.ranges.get(A)?.string||!B.dynamic&&
B.values.length>0&&B.values.every(O=>typeof O=="string"))&&!S.dynamic&&S.values.every(O=>!!O&&typeof O=="object"&&!Array.isArray(O))&&(F=i.arguments[1],C={values:S.
values.flatMap(O=>Object.keys(O)),dynamic:!1})}if(F&&C){F=this.unwrapped(F);let S=t.default.isIdentifier(F)?this.symbol(F)?.valueDeclaration:void 0;if(S&&(t.default.
isParameter(S)||t.default.isVariableDeclaration(S))&&!this.references(S).some(b=>this.written(this.accessUse(b)))){let b=this.bindings.get(S);this.bindings.set(
S,b&&!b.dynamic?{values:b.values.filter(A=>C.values.includes(A)),dynamic:!1}:C)}}}blockValue(i,r){let a=[],u=256,l=(c,F)=>{let C=F;for(let S of c){let b=[];for(let A of C){
if(--u<0){a.push({values:[],dynamic:!0});continue}let B=A.evaluator,ee=po(S,i,this.checker);if(ee){let O=B.evaluate(ee.collection,r),M=O.values.filter(ue=>Array.
isArray(ue)&&!tt.has(ue)),G=M.flat().filter(We),ne=!O.dynamic&&M.length===O.values.length&&M.length>0&&M.every(ue=>ue.length<=32&&ue.every(We)),J=B.evaluate(ee.
input,r),oe=J.dynamic?G:G.filter(ue=>fe(J.values).some(Ee=>ue===Ee));a.push({values:oe,dynamic:!ne||A.uncertain}),b.push({...A,uncertain:A.uncertain||!ne});continue}
if(t.default.isReturnStatement(S)){let O=S.expression?B.evaluate(S.expression,r):{values:[void 0],dynamic:!1};a.push({...O,dynamic:O.dynamic||A.uncertain})}else if(!t.default.
isThrowStatement(S))if(t.default.isBlock(S))b.push(...l(S.statements,[A]));else if(t.default.isIfStatement(S)){let O=B.evaluate(S.expression,r),M=fe(O.values).filter(
G=>G!==ce);for(let G of[!0,!1]){if(!O.dynamic&&!M.some(oe=>!!oe===G))continue;let ne={evaluator:B.fork(),uncertain:A.uncertain};ne.evaluator.refine(S.expression,
G,r);let J=G?S.thenStatement:S.elseStatement;b.push(...J?l(t.default.isBlock(J)?J.statements:[J],[ne]):[ne])}}else if(t.default.isVariableStatement(S)&&S.declarationList.
flags&t.default.NodeFlags.Const&&S.declarationList.declarations.every(O=>t.default.isIdentifier(O.name))){for(let O of S.declarationList.declarations)B.bindings.
set(O,B.declarationValue(O,r));b.push(A)}else{let O=M=>{t.default.isFunctionLike(M)||t.default.isClassDeclaration(M)||t.default.isClassExpression(M)||(t.default.
isReturnStatement(M)&&M.expression&&a.push({...B.evaluate(M.expression,r),dynamic:!0}),t.default.forEachChild(M,O))};O(S);for(let[M,G]of B.bindings)B.bindings.set(
M,{...G,dynamic:!0});b.push({evaluator:B,uncertain:!0})}}C=b}return C},h=l(i.statements,[{evaluator:this.fork(),uncertain:!1}]);return h.length&&a.push({values:[
void 0],dynamic:h.some(c=>c.uncertain)}),a.length?Oe(a):{values:[],dynamic:!1}}argumentValue(i,r){let a=r.dynamic;for(let u of this.references(i)){let l=!1,h=u;
for(;h.parent&&h.parent!==i.parent;){if(h=h.parent,t.default.isTryStatement(h)||t.default.isFunctionLike(h)){l=!1;break}t.default.isThrowStatement(h)&&(l=!0)}if(!l&&
(this.written(this.accessUse(u))&&(a=!0),r.values.some(c=>!!c&&typeof c=="object"))){let c=u.parent;!(t.default.isPropertyAccessExpression(c)&&c.expression===u&&
["includes","join"].includes(c.name.text)&&t.default.isCallExpression(c.parent)&&c.parent.expression===c&&this.builtinIntact("Array")&&r.values.every(C=>Array.isArray(
C)&&C.every(S=>S===null||["string","number","boolean","undefined"].includes(typeof S))))&&this.objectReferenceUnsafe(u,r)&&(a=!0)}}return{...r,dynamic:a}}methodReplacementConstructor(i,r,a=new Set){
if(i=this.unwrapped(i),a.has(i)||a.size>8)return!1;a=new Set(a).add(i);let u=this.symbol(i);u&&u.flags&t.default.SymbolFlags.Alias&&(u=this.checker?.getAliasedSymbol(
u));let l=u?.valueDeclaration;return l===r?!this.references(r).some(h=>this.written(this.accessUse(h))):!!l&&t.default.isVariableDeclaration(l)&&t.default.isVariableDeclarationList(
l.parent)&&!!(l.parent.flags&t.default.NodeFlags.Const)&&!this.references(l).some(h=>this.written(h))&&!!l.initializer&&this.methodReplacementConstructor(l.initializer,
r,a)}methodReplacementReceiver(i,r,a=new Set){if(i=this.unwrapped(i),!this.checker||a.has(i)||a.size>8)return!1;if(a=new Set(a).add(i),t.default.isIdentifier(i)){
let c=this.symbol(i)?.valueDeclaration;if(c&&this.references(c).some(F=>this.written(F)))return!1;if(c&&t.default.isVariableDeclaration(c)&&t.default.isVariableDeclarationList(
c.parent)&&c.parent.flags&t.default.NodeFlags.Const&&c.initializer)return this.methodReplacementReceiver(c.initializer,r,a);if(!c||!t.default.isParameter(c))return!1}else{
if(t.default.isNewExpression(i))return t.default.isClassDeclaration(r.parent)&&this.methodReplacementConstructor(i.expression,r.parent);if(i.kind===t.default.SyntaxKind.
ThisKeyword){let c=i.parent;for(;c&&!t.default.isClassDeclaration(c)&&!t.default.isClassExpression(c);){if(t.default.isFunctionDeclaration(c)||t.default.isFunctionExpression(
c)||t.default.canHaveModifiers(c)&&t.default.getModifiers(c)?.some(F=>F.kind===t.default.SyntaxKind.StaticKeyword))return!1;c=c.parent}if(!c)return!1}else return!1}
let u=ie(r.name),l=this.checker.getTypeAtLocation(i);return!u||l.flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown)||l.getConstructSignatures().length?
!1:this.checker.getPropertyOfType(l,u)?.valueDeclaration===r}methodReplacementCallable(i,r=new Set){if(i=this.unwrapped(i),r.has(i)||r.size>8)return;if(r=new Set(
r).add(i),t.default.isArrowFunction(i)||t.default.isFunctionExpression(i))return i;if(!t.default.isIdentifier(i))return;let a=this.symbol(i);a&&a.flags&t.default.
SymbolFlags.Alias&&(a=this.checker?.getAliasedSymbol(a));let u=a?.valueDeclaration;if(!(!u||u.getSourceFile().isDeclarationFile||this.references(u).some(l=>this.
written(l)))){if(t.default.isFunctionDeclaration(u))return u.body?u:void 0;if(t.default.isVariableDeclaration(u)&&t.default.isVariableDeclarationList(u.parent)&&
u.parent.flags&t.default.NodeFlags.Const&&u.initializer){let l=h=>{for(let c=h.parent;c;c=c.parent){if(t.default.isPropertyDeclaration(c)&&!c.modifiers?.some(F=>F.
kind===t.default.SyntaxKind.StaticKeyword))return c;if(t.default.isFunctionLike(c)){if((t.default.isArrowFunction(c)||t.default.isFunctionExpression(c))&&t.default.
isExternalModule(c.getSourceFile())&&!c.asteriskToken&&!c.modifiers?.some(F=>F.kind===t.default.SyntaxKind.AsyncKeyword)){let F=c;for(;(t.default.isParenthesizedExpression(
F.parent)||t.default.isAsExpression(F.parent)||t.default.isTypeAssertionExpression(F.parent)||t.default.isNonNullExpression(F.parent)||t.default.isSatisfiesExpression(
F.parent))&&F.parent.expression===F;)F=F.parent;let C=t.default.isCallExpression(F.parent)&&F.parent.expression===F,S=!1;if(C&&t.default.isFunctionExpression(c)&&
!c.name){let b=A=>{t.default.isIdentifier(A)&&A.text==="arguments"&&(S=!0),S||t.default.forEachChild(A,b)};b(c)}if(C&&(!t.default.isFunctionExpression(c)||!c.name&&
!S))continue}return c}if(t.default.isSourceFile(c))return c}return h.getSourceFile()};return u.getSourceFile()===i.getSourceFile()&&i.getStart()<u.getEnd()&&l(u)===
l(i)?void 0:this.methodReplacementCallable(u.initializer,r)}}}methodReplacements(i){let r=this.methodReplacementState,a=r.byMethod.get(i);if(a)return a;if(!r.indexed){
r.indexed=!0;let h=c=>{if(!t.default.isTypeNode(c)){if(t.default.isBinaryExpression(c)&&c.operatorToken.kind===t.default.SyntaxKind.EqualsToken){let F=le(this.unwrapped(
c.left),this.checker);F&&r.writes.push({...F,value:c.right})}if(t.default.isCallExpression(c)&&c.arguments.length===2){let F=le(this.unwrapped(c.expression),this.
checker),C=this.unwrapped(c.arguments[1]);if(F?.name==="assign"&&this.standard(this.unwrapped(F.receiver),"Object")&&this.builtinIntact("Object")&&t.default.isObjectLiteralExpression(
C)&&C.properties.every(S=>(t.default.isPropertyAssignment(S)||t.default.isShorthandPropertyAssignment(S))&&ie(S.name)!==void 0)){let S=new Map;for(let b of C.properties)
t.default.isPropertyAssignment(b)&&ie(b.name)!=="__proto__"?S.set(ie(b.name),b.initializer):t.default.isShorthandPropertyAssignment(b)&&S.set(b.name.text,b.name);
for(let[b,A]of S)r.writes.push({receiver:c.arguments[0],name:b,value:A})}}t.default.forEachChild(c,h)}};for(let c of this.sources.length?this.sources:[i.getSourceFile()])
h(c)}let u=[],l=ie(i.name);for(let h of r.writes){if(!l||h.name!==l||!this.methodReplacementReceiver(h.receiver,i))continue;let c=this.methodReplacementCallable(
h.value);!c?.body||c.asteriskToken||c.modifiers?.some(F=>F.kind===t.default.SyntaxKind.AsyncKeyword)||c.parameters.some(F=>!t.default.isIdentifier(F.name)||F.dotDotDotToken||
F.initializer)||u.push(c)}return r.byMethod.set(i,u),u}methodValue(i,r,a=new Set){if(!i.body||a.has(i)||a.size>40||!t.default.isClassDeclaration(i.parent)||!i.modifiers?.
some(C=>C.kind===t.default.SyntaxKind.ProtectedKeyword||C.kind===t.default.SyntaxKind.PrivateKeyword)||i.modifiers.some(C=>C.kind===t.default.SyntaxKind.AsyncKeyword||
C.kind===t.default.SyntaxKind.StaticKeyword)||i.asteriskToken||i.parameters.some(C=>!t.default.isIdentifier(C.name)||C.dotDotDotToken||C.initializer))return{values:[],
dynamic:!0};let u=this.methodReplacements(i),l=u.length>0||this.computedOwnerEscaped(i.parent)||this.references(i).some(C=>this.written(this.accessUse(C))),h=this.
fork();for(let[C,S]of this.runtimeParameters(i).entries())h.bindings.set(S,this.argumentValue(S,r[C]??{values:[],dynamic:!0}));let c=new Set(a).add(i),F=Oe([h.blockValue(
i.body,c),...u.map(C=>{if(!C.body)return{values:[],dynamic:!0};let S=this.fork();for(let[A,B]of this.runtimeParameters(C).entries())S.bindings.set(B,this.argumentValue(
B,r[A]??{values:[],dynamic:!0}));let b=new Set(c).add(C);return t.default.isBlock(C.body)?S.blockValue(C.body,b):S.evaluate(C.body,b)})]);return l?{...F,dynamic:!0,
classDomain:void 0}:F}runtimeParameters(i){return i.parameters.filter(r=>!t.default.isIdentifier(r.name)||r.name.text!=="this")}functionValue(i,r){let a=this.symbol(
i.expression);a&&a.flags&t.default.SymbolFlags.Alias&&(a=this.checker?.getAliasedSymbol(a));let u=a?.valueDeclaration;if(u&&t.default.isMethodDeclaration(u))return this.
methodValue(u,i.arguments.map(F=>this.evaluate(F,r)),r);let l=u&&t.default.isFunctionDeclaration(u)?u:u&&t.default.isVariableDeclaration(u)&&t.default.isVariableDeclarationList(
u.parent)&&u.parent.flags&t.default.NodeFlags.Const&&u.initializer&&t.default.isArrowFunction(u.initializer)?u.initializer:void 0;if(!l?.body||l.getSourceFile().
isDeclarationFile||!u||r.has(l)||r.size>40||l.modifiers?.some(F=>F.kind===t.default.SyntaxKind.AsyncKeyword)||t.default.isFunctionDeclaration(l)&&l.asteriskToken||
l.parameters.some(F=>!t.default.isIdentifier(F.name)||F.dotDotDotToken||F.initializer)||this.references(u).some(F=>this.written(this.accessUse(F))))return;let h=this.
fork();for(let[F,C]of this.runtimeParameters(l).entries()){let S=this.evaluate(i.arguments[F],r);h.bindings.set(C,this.argumentValue(C,S))}let c=new Set(r).add(
l);return t.default.isBlock(l.body)?h.blockValue(l.body,c):h.evaluate(l.body,c)}exported(i){if(!t.default.isVariableDeclaration(i)||!t.default.isVariableDeclarationList(
i.parent)||!t.default.isVariableStatement(i.parent.parent))return!1;let r=i.parent.parent,a=r.parent;if(!t.default.isSourceFile(a))return!1;if(r.modifiers?.some(
h=>h.kind===t.default.SyntaxKind.ExportKeyword))return!0;let u=i.name,l=u&&this.checker?.getSymbolAtLocation(u);return!!l&&a.statements.some(h=>t.default.isExportDeclaration(
h)&&h.exportClause&&t.default.isNamedExports(h.exportClause)&&h.exportClause.elements.some(c=>this.checker?.getExportSpecifierLocalTargetSymbol(c)===l))}inputOwned(i){
if(et(i).some(c=>we(t.default.isCallExpression(c.expression)?c.expression.expression:c.expression,i.getSourceFile(),this.checker)==="Input"))return!0;if(!t.default.
isClassDeclaration(i.parent))return!1;let r=ze(i.parent,this.checker),a=r&&Me(r.expression,this)?.get("inputs");if(!a)return!1;let u=this.evaluate(a),l=ie(i.name),
h=u.values.flatMap(c=>Array.isArray(c)?c:[c]);return u.dynamic||h.some(c=>typeof c=="string"?c.split(":")[0].trim()===l:c&&typeof c=="object"&&!Array.isArray(c)?
c.name===l:!0)}accessUse(i){let r=i;for(;(t.default.isPropertyAccessExpression(r.parent)||t.default.isElementAccessExpression(r.parent))&&r.parent.expression===
r||(t.default.isParenthesizedExpression(r.parent)||t.default.isAsExpression(r.parent)||t.default.isTypeAssertionExpression(r.parent)||t.default.isNonNullExpression(
r.parent)||t.default.isSatisfiesExpression(r.parent))&&r.parent.expression===r;)r=r.parent;return r}written(i){let r=i;for(;;){let u=r.parent;if((t.default.isParenthesizedExpression(
u)||t.default.isAsExpression(u)||t.default.isTypeAssertionExpression(u)||t.default.isNonNullExpression(u)||t.default.isSatisfiesExpression(u))&&u.expression===r||
t.default.isPropertyAssignment(u)&&u.initializer===r||t.default.isShorthandPropertyAssignment(u)&&u.name===r||(t.default.isSpreadElement(u)||t.default.isSpreadAssignment(
u))&&u.expression===r||t.default.isArrayLiteralExpression(u)&&u.elements.some(l=>l===r)||t.default.isObjectLiteralExpression(u)&&u.properties.some(l=>l===r))r=u;else
break}let a=r.parent;return t.default.isBinaryExpression(a)&&a.left===r&&a.operatorToken.kind>=t.default.SyntaxKind.FirstAssignment&&a.operatorToken.kind<=t.default.
SyntaxKind.LastAssignment||(t.default.isForOfStatement(a)||t.default.isForInStatement(a))&&a.initializer===r||(t.default.isPrefixUnaryExpression(a)||t.default.isPostfixUnaryExpression(
a))&&[t.default.SyntaxKind.PlusPlusToken,t.default.SyntaxKind.MinusMinusToken].includes(a.operator)||t.default.isDeleteExpression(a)}objectReferenceUnsafe(i,r){
let a=this.accessUse(i);if(this.written(a)||t.default.isCallExpression(a.parent)&&a.parent.expression===a)return!0;let u=r.values,l=i;for(;l!==a;){let h=l.parent;
if(t.default.isPropertyAccessExpression(h)||t.default.isElementAccessExpression(h)){let c=t.default.isPropertyAccessExpression(h)?h.name.text:h.argumentExpression&&
(t.default.isStringLiteralLike(h.argumentExpression)||t.default.isNumericLiteral(h.argumentExpression))?h.argumentExpression.text:void 0;if(c===void 0){if(u.some(
F=>!F||typeof F!="object"||Object.values(F).some(C=>C!==null&&typeof C=="object")))return!0;u=u.flatMap(F=>Object.values(F)),l=h;continue}u=u.flatMap(F=>F&&typeof F==
"object"?[F[c]??ce]:[ce])}l=h}return u.some(h=>h===ce||!!h&&typeof h=="object")}closedComputedBody(i){if(!i.modifiers?.some(u=>u.kind===t.default.SyntaxKind.ReadonlyKeyword)||
i.modifiers.some(u=>u.kind===t.default.SyntaxKind.StaticKeyword)||this.inputOwned(i)||t.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(i.parent)||
this.references(i).some(u=>this.written(this.accessUse(u))))return;let r=i.initializer;if(!r||!t.default.isCallExpression(r)||we(r.expression,r.getSourceFile(),
this.checker)!=="computed")return;let a=r.arguments[0];return a&&t.default.isArrowFunction(a)&&!a.parameters.length?a.body:void 0}computedMemberValue(i,r=new Set){
let a=this.closedComputedBody(i);return a?{...t.default.isBlock(a)?this.blockValue(a,r):this.evaluate(a,r),classDomain:a}:{values:[],dynamic:!0}}computedCallBody(i){
let r=this.symbol(i.expression)?.valueDeclaration;return r&&t.default.isPropertyDeclaration(r)?this.closedComputedBody(r):void 0}trustedInputRead(i){if(!t.default.
isCallExpression(i)||i.arguments.length||!t.default.isPropertyAccessExpression(i.expression)||i.expression.expression.kind!==t.default.SyntaxKind.ThisKeyword)return!1;
let r=this.symbol(i.expression)?.valueDeclaration;if(!r||!t.default.isPropertyDeclaration(r)||!r.modifiers?.some(u=>u.kind===t.default.SyntaxKind.ReadonlyKeyword)||
r.modifiers.some(u=>u.kind===t.default.SyntaxKind.StaticKeyword)||!t.default.isClassDeclaration(r.parent)||this.computedOwnerEscaped(r.parent)||this.references(
r).some(u=>this.written(this.accessUse(u))))return!1;let a=r.initializer;return!!a&&t.default.isCallExpression(a)&&we(a.expression,a.getSourceFile(),this.checker)===
"input"}classGuardIntact(){if(!this.builtinIntact("RegExp"))return!1;let i=!0,r=a=>{if(!i||t.default.isTypeNode(a))return;let u=le(a,this.checker);if(t.default.
isIdentifier(a)&&["Function","eval"].includes(a.text)&&this.standard(a,a.text)&&(i=!1),u?.name&&["getPrototypeOf","setPrototypeOf"].includes(u.name)&&(i=!1),this.
unknownIntrinsicMember(a,"RegExp")&&(i=!1),u?.name&&["constructor","__proto__","prototype"].includes(u.name)&&!(u.name==="prototype"&&this.standard(u.receiver,"\
Object"))&&(i=!1),u&&this.standard(u.receiver,"Object")&&(u.name===void 0||["getPrototypeOf","setPrototypeOf"].includes(u.name))&&(i=!1),t.default.isIdentifier(
a)&&a.text==="Object"&&this.standard(a,"Object")&&this.accessUse(a)===a&&(i=!1),t.default.isBindingElement(a)){let l=a.propertyName?t.default.isComputedPropertyName(
a.propertyName)?ke(a.propertyName.expression,this.checker):ie(a.propertyName):ie(a.name);(l===void 0?a.propertyName&&t.default.isComputedPropertyName(a.propertyName):
["constructor","prototype","__proto__"].includes(l))&&(i=!1)}if(t.default.isElementAccessExpression(a)&&this.standard(a.expression,"Object")&&(i=!1),t.default.isIdentifier(
a)&&a.text==="Reflect"&&this.standard(a,"Reflect")&&(i=!1),(t.default.isPropertyAccessExpression(a)&&["test","exec"].includes(a.name.text)&&this.written(a)||t.default.
isElementAccessExpression(a)&&a.argumentExpression&&(!t.default.isStringLiteralLike(a.argumentExpression)||["test","exec"].includes(a.argumentExpression.text))&&
this.written(a)&&/RegExp|prototype/.test(a.expression.getText()))&&(i=!1),t.default.isCallExpression(a)&&le(a.expression,this.checker)){let l=le(a.expression,this.
checker).name;if((l==="getPrototypeOf"||l==="setPrototypeOf")&&(i=!1),l==="defineProperty"){let h=this.evaluate(a.arguments[1]);(h.dynamic||h.values.some(c=>c===
"test"||c==="exec"))&&(i=!1)}if(l&&["defineProperties","assign"].includes(l))for(let h of a.arguments.slice(1))t.default.isObjectLiteralExpression(h)&&h.properties.
some(c=>["test","exec"].includes(ie(c.name)??""))&&(i=!1)}t.default.forEachChild(a,r)};for(let a of this.sources)r(a);return i}computedOwnerEscaped(i){if(i.heritageClauses?.
some(l=>l.token===t.default.SyntaxKind.ExtendsKeyword))return!0;if(!this.ownerExposure.indexed){this.ownerExposure.indexed=!0;let l=S=>{S&&S.flags&t.default.SymbolFlags.
Alias&&(S=this.checker?.getAliasedSymbol(S));let b=S?.valueDeclaration;b&&t.default.isClassDeclaration(b)&&this.ownerExposure.owners.add(b)},h=new Set,c=S=>{if(!(!S||
h.has(S))){if(h.add(S),S.isUnionOrIntersection()){for(let b of S.types)c(b);return}for(let b of S.aliasTypeArguments??[])c(b);if(S.flags&t.default.TypeFlags.Object&&
S.objectFlags&t.default.ObjectFlags.Reference)for(let b of this.checker?.getTypeArguments(S)??[])c(b);if(!S.getConstructSignatures().length&&(l(S.getSymbol()),S.
isClassOrInterface()))for(let b of S.getBaseTypes()??[])c(b)}},F=S=>{t.default.isTypeReferenceNode(S)&&l(this.checker?.getSymbolAtLocation(S.typeName)),t.default.
forEachChild(S,F)},C=S=>{if(t.default.isTypeNode(S)){F(S);return}if((t.default.isIdentifier(S)&&!(t.default.isPropertyAccessExpression(S.parent)&&S.parent.name===
S)||t.default.isPropertyAccessExpression(S))&&!t.default.isImportSpecifier(S.parent)&&!t.default.isImportClause(S.parent)&&!t.default.isExportSpecifier(S.parent)&&
!t.default.isExportAssignment(S.parent)){let b=this.symbol(S);b&&b.flags&t.default.SymbolFlags.Alias&&(b=this.checker?.getAliasedSymbol(b));let A=b?.valueDeclaration;
A&&t.default.isClassDeclaration(A)&&S!==A.name&&l(b)}t.default.isNewExpression(S)&&(l(this.symbol(this.unwrapped(S.expression))),c(this.checker?.getTypeAtLocation(
S))),(t.default.isAsExpression(S)||t.default.isTypeAssertionExpression(S))&&(c(this.checker?.getTypeAtLocation(S.expression)),c(this.checker?.getTypeAtLocation(
S))),(t.default.isParameter(S)||t.default.isPropertyDeclaration(S)||t.default.isVariableDeclaration(S)||t.default.isPropertyAccessExpression(S)||t.default.isElementAccessExpression(
S)||t.default.isCallExpression(S))&&c(this.checker?.getTypeAtLocation(S)),t.default.isClassDeclaration(S)&&S.heritageClauses?.some(b=>b.token===t.default.SyntaxKind.
ExtendsKeyword)&&c(this.checker?.getTypeAtLocation(S)),t.default.forEachChild(S,C)};for(let S of this.sources)C(S)}if(this.ownerExposure.owners.has(i))return!0;
let r=this.computedOwnerEscapeCache.get(i);if(r!==void 0)return r;let a=!1,u=l=>{if(!(a||t.default.isClassDeclaration(l)||t.default.isClassExpression(l)||t.default.
isFunctionDeclaration(l)||t.default.isFunctionExpression(l)||(t.default.isMethodDeclaration(l)||t.default.isGetAccessorDeclaration(l)||t.default.isSetAccessorDeclaration(
l))&&l.parent!==i)){if(l.kind===t.default.SyntaxKind.ThisKeyword){let h=l,c=!1;for(;(t.default.isParenthesizedExpression(h.parent)||t.default.isAsExpression(h.parent)||
t.default.isTypeAssertionExpression(h.parent)||t.default.isNonNullExpression(h.parent))&&h.parent.expression===h;)c||=t.default.isAsExpression(h.parent)||t.default.
isTypeAssertionExpression(h.parent),h=h.parent;let F=h.parent;(c||!(t.default.isPropertyAccessExpression(F)||t.default.isElementAccessExpression(F))||F.expression!==
h||t.default.isElementAccessExpression(F)&&this.written(this.accessUse(F)))&&(a=!0)}t.default.forEachChild(l,u)}};for(let l of i.members)!t.default.isClassStaticBlockDeclaration(
l)&&!(t.default.canHaveModifiers(l)&&t.default.getModifiers(l)?.some(h=>h.kind===t.default.SyntaxKind.StaticKeyword))&&u(l);return this.computedOwnerEscapeCache.
set(i,a),a}references(i){let r=this.referenceCache.get(i);if(r)return r;let a=i.name,u=a?this.checker?.getSymbolAtLocation(a):void 0;if(!u)return[];u.flags&t.default.
SymbolFlags.Alias&&(u=this.checker?.getAliasedSymbol(u));let l=c=>{if(!t.default.isTypeNode(c)){if(t.default.isPropertyAccessExpression(c)||t.default.isIdentifier(
c)&&!(t.default.isPropertyAccessExpression(c.parent)&&c.parent.name===c)){let F=this.symbol(c);if(F&&F.flags&t.default.SymbolFlags.Alias&&(F=this.checker?.getAliasedSymbol(
F)),F){let C=this.referenceState.bySymbol.get(F)??[];C.push(c),this.referenceState.bySymbol.set(F,C)}}t.default.forEachChild(c,l)}};for(let c of this.sources.length?
this.sources:[i.getSourceFile()])this.referenceState.indexed.has(c)||(this.referenceState.indexed.add(c),l(c));let h=(u?this.referenceState.bySymbol.get(u)??[]:
[]).filter(c=>c!==a);return this.referenceCache.set(i,h),h}declarationValue(i,r=new Set){let a=this.evaluate(i.initializer,r),u=t.default.isVariableDeclaration(
i)?!(t.default.isVariableDeclarationList(i.parent)&&i.parent.flags&t.default.NodeFlags.Const):t.default.isPropertyDeclaration(i)?!i.modifiers?.some(h=>h.kind===
t.default.SyntaxKind.ReadonlyKeyword)||this.inputOwned(i):!1;t.default.isPropertyDeclaration(i)&&t.default.isClassDeclaration(i.parent)&&this.computedOwnerEscaped(
i.parent)&&(u=!0);let l=[];for(let h of this.references(i)){let c=h.parent;if(this.written(this.accessUse(h))&&(u=!0),t.default.isBinaryExpression(c)&&c.left===
h&&c.operatorToken.kind>=t.default.SyntaxKind.FirstAssignment&&c.operatorToken.kind<=t.default.SyntaxKind.LastAssignment?(u=!0,c.operatorToken.kind===t.default.
SyntaxKind.EqualsToken&&l.push(this.evaluate(c.right,r))):(t.default.isPostfixUnaryExpression(c)||t.default.isPrefixUnaryExpression(c)&&[t.default.SyntaxKind.PlusPlusToken,
t.default.SyntaxKind.MinusMinusToken].includes(c.operator))&&(u=!0),a.values.some(F=>!!F&&typeof F=="object")){(this.exported(i)||t.default.isPropertyDeclaration(
i)&&!i.modifiers?.some(A=>A.kind===t.default.SyntaxKind.PrivateKeyword))&&(u=!0);let F=t.default.isShorthandPropertyAssignment(c)||t.default.isPropertyAssignment(
c)?c.parent:void 0,C=F&&t.default.isObjectLiteralExpression(F)&&t.default.isCallExpression(F.parent)&&wo(F.parent.expression,F.getSourceFile(),this.checker),S=t.default.
isCallExpression(c)&&this.hasOwnCall(c)&&c.arguments[0]===h,b=t.default.isSpreadAssignment(c)&&a.values.every(A=>!!A&&typeof A=="object"&&!Array.isArray(A)&&Object.
values(A).every(B=>B===null||typeof B!="object"));!C&&!b&&!S&&this.objectReferenceUnsafe(h,a)&&(u=!0)}}return{...Oe([a,...l]),dynamic:u||a.dynamic||l.some(h=>h.
dynamic)}}parameterValues(i,r){let a=i.parent,u=t.default.isArrowFunction(a)&&t.default.isVariableDeclaration(a.parent)&&t.default.isVariableDeclarationList(a.parent.
parent)&&a.parent.parent.flags&t.default.NodeFlags.Const?a.parent:t.default.isMethodDeclaration(a)&&a.modifiers?.some(S=>S.kind===t.default.SyntaxKind.PrivateKeyword)?
a:void 0;if(!u||this.exported(u)||i.dotDotDotToken||i.initializer)return{values:[],dynamic:!0};let l=this.references(u),h=a.parameters.indexOf(i);if(!l.length)return{
values:[],dynamic:!0};let c=l.map(S=>t.default.isCallExpression(S.parent)&&S.parent.expression===S&&S.parent.arguments[h]?this.evaluate(S.parent.arguments[h],r):
{values:[],dynamic:!0}),F=Oe(c),C=this.references(i).some(S=>this.written(this.accessUse(S))||F.values.some(b=>!!b&&typeof b=="object")&&this.objectReferenceUnsafe(
S,F));return{...F,dynamic:F.dynamic||C}}mapKeys(i,r){let a=this.symbol(i)?.valueDeclaration;if(!a||!(t.default.isVariableDeclaration(a)||t.default.isPropertyDeclaration(
a))||!a.initializer||!t.default.isNewExpression(a.initializer))return{values:[],dynamic:!0};if(this.exported(a)||(t.default.isVariableDeclaration(a)?!(t.default.
isVariableDeclarationList(a.parent)&&a.parent.flags&t.default.NodeFlags.Const):!a.modifiers?.some(h=>h.kind===t.default.SyntaxKind.PrivateKeyword)))return{values:[],
dynamic:!0};let u=this.symbol(a.initializer.expression);if(u?.name!=="Map"||!u.declarations?.some(h=>this.libraries.some(c=>$(c,h.getSourceFile().fileName))))return{
values:[],dynamic:!0};if(a.initializer.arguments?.length)return{values:[],dynamic:!0};let l=[];for(let h of this.references(a)){let c=h.parent;if(!(t.default.isForOfStatement(
c)&&c.expression===h)){if(!t.default.isPropertyAccessExpression(c)||c.expression!==h||!t.default.isCallExpression(c.parent)||c.parent.expression!==c){l.push({values:[],
dynamic:!0});continue}c.name.text==="set"?(l.push(this.evaluate(c.parent.arguments[0],r)),t.default.isExpressionStatement(c.parent.parent)||l.push({values:[],dynamic:!0})):
["get","has","delete","clear","entries","keys","values"].includes(c.name.text)||l.push({values:[],dynamic:!0})}}return l.length?Oe(l):{values:[],dynamic:!0}}evaluate(i,r=new Set){
if(!i||r.has(i)||r.size>40)return{values:[],dynamic:!0};r=new Set(r).add(i);let a=u=>this.evaluate(u,r);if(t.default.isStringLiteralLike(i)||t.default.isNumericLiteral(
i))return{values:[t.default.isNumericLiteral(i)?Number(i.text):i.text],dynamic:!1};if(i.kind===t.default.SyntaxKind.TrueKeyword||i.kind===t.default.SyntaxKind.FalseKeyword)
return{values:[i.kind===t.default.SyntaxKind.TrueKeyword],dynamic:!1};if(i.kind===t.default.SyntaxKind.NullKeyword)return{values:[null],dynamic:!1};if(t.default.
isIdentifier(i)&&i.text==="undefined"&&this.checker&&!this.checker.getSymbolAtLocation(i)?.declarations?.length)return{values:[void 0],dynamic:!1};if(t.default.
isParenthesizedExpression(i)||t.default.isAsExpression(i)||t.default.isTypeAssertionExpression(i)||t.default.isNonNullExpression(i)||t.default.isSatisfiesExpression(
i))return a(i.expression);if(t.default.isConditionalExpression(i))return vo(a(i.condition),()=>a(i.whenTrue),()=>a(i.whenFalse));if(t.default.isPrefixUnaryExpression(
i)){let u=a(i.operand);return i.operator===t.default.SyntaxKind.ExclamationToken?{values:fe(u.values).filter(l=>l!==ce).map(l=>!l),dynamic:u.dynamic}:[t.default.
SyntaxKind.PlusToken,t.default.SyntaxKind.MinusToken,t.default.SyntaxKind.TildeToken].includes(i.operator)?{values:u.values.filter(l=>typeof l=="number").map(l=>i.
operator===t.default.SyntaxKind.MinusToken?-l:i.operator===t.default.SyntaxKind.TildeToken?~l:l),dynamic:u.dynamic||!u.values.every(l=>typeof l=="number")}:{values:[],
dynamic:!0}}if(t.default.isBinaryExpression(i)){let u=a(i.left);if(i.operatorToken.kind===t.default.SyntaxKind.BarBarToken)return ln(u,()=>a(i.right),"||");if(i.
operatorToken.kind===t.default.SyntaxKind.QuestionQuestionToken)return ln(u,()=>a(i.right),"??");if(i.operatorToken.kind===t.default.SyntaxKind.AmpersandAmpersandToken)
return ln(u,()=>a(i.right),"&&");let l=a(i.right);if([t.default.SyntaxKind.MinusToken,t.default.SyntaxKind.AsteriskToken,t.default.SyntaxKind.SlashToken,t.default.
SyntaxKind.PercentToken].includes(i.operatorToken.kind)){let h=[],c=!1;for(let F of fe(u.values))for(let C of fe(l.values)){if(!We(F)||!We(C)){c=!0;continue}let S=Number(
F),b=Number(C),A=i.operatorToken.kind===t.default.SyntaxKind.MinusToken?S-b:i.operatorToken.kind===t.default.SyntaxKind.AsteriskToken?S*b:i.operatorToken.kind===
t.default.SyntaxKind.SlashToken?S/b:S%b;Number.isFinite(A)?h.push(A):c=!0}return{values:h.slice(0,128),dynamic:u.dynamic||l.dynamic||c||!h.length||h.length>128}}
if(i.operatorToken.kind===t.default.SyntaxKind.PlusToken)return $n(u,l)}if(t.default.isTemplateExpression(i)){let u={values:[i.head.text],dynamic:!1};for(let l of i.
templateSpans){let h=a(l.expression),c=[],F=!1;for(let S of u.values)for(let b of fe(h.values))We(b)?c.push(`${String(S)}${String(b)}${l.literal.text}`):F=!0;h.
dynamic&&c.push(...u.values,l.literal.text);let C=[];for(let S of De(u))for(let b of De(h))We(b)&&C.push(`${String(S)}${String(b)}${l.literal.text}`);u={values:c.
slice(0,128),dynamic:u.dynamic||h.dynamic||F||c.length>128,fragments:u.dynamic||h.dynamic||F,completeValues:C.slice(0,128)}}return u}if(t.default.isArrayLiteralExpression(
i)){let u=i.elements.map(h=>t.default.isSpreadElement(h)?a(h.expression):a(h)),l=u.flatMap(h=>h.values);return qn.set(l,Oe(u)),{values:[l],dynamic:u.some(h=>h.dynamic),
fragments:u.some(h=>h.fragments)}}if(t.default.isObjectLiteralExpression(i)){let u={},l=!1,h=!1;for(let c of i.properties){if(t.default.isSpreadAssignment(c)){let S=a(
c.expression);l||=S.dynamic,h||=!!S.fragments;for(let b of S.values)b&&typeof b=="object"&&!Array.isArray(b)&&Object.assign(u,b);continue}let F=ie(c.name);if(!F){
l=!0;continue}let C=t.default.isPropertyAssignment(c)?a(c.initializer):t.default.isShorthandPropertyAssignment(c)?a(c.name):{values:[],dynamic:!0};u[F]=So(C),l||=
C.dynamic,h||=!!C.fragments}return{values:[u],dynamic:l,fragments:h}}if(t.default.isCallExpression(i)&&t.default.isPropertyAccessExpression(i.expression)&&i.expression.
expression.kind===t.default.SyntaxKind.ThisKeyword&&i.arguments.length===0){let u=this.symbol(i.expression)?.valueDeclaration;if(u&&t.default.isPropertyDeclaration(
u)&&u.modifiers?.some(l=>l.kind===t.default.SyntaxKind.ReadonlyKeyword)){let l=i.parent;for(;l&&!t.default.isClassDeclaration(l);)l=l.parent;if(l===u.parent)return this.
computedMemberValue(u,r)}}if(t.default.isCallExpression(i)){let u=this.functionValue(i,r);if(u)return u}if(t.default.isElementAccessExpression(i)){let u=a(i.expression),
l=a(i.argumentExpression),h=[];for(let c of u.values)for(let F of l.values)c&&typeof c=="object"&&(typeof F=="string"||typeof F=="number")&&h.push(Object.hasOwn(
c,F)?c[String(F)]:ce);return{values:fe(h).filter(c=>c!==ce),dynamic:u.dynamic||l.dynamic||!h.length||h.includes(ce)}}if(t.default.isPropertyAccessExpression(i)){
let u=a(i.expression),l=[];for(let h of u.values)h&&typeof h=="object"&&!Array.isArray(h)&&h[i.name.text]!==void 0&&l.push(h[i.name.text]);if(l.length)return{values:l,
dynamic:u.dynamic||l.includes(ce)}}if(t.default.isIdentifier(i)||t.default.isPropertyAccessExpression(i)){let u=this.symbol(i);if(u&&u.flags&t.default.SymbolFlags.
Alias)try{u=this.checker.getAliasedSymbol(u)}catch{return{values:[],dynamic:!0}}let l=u?.valueDeclaration??u?.declarations?.[0];if(l&&this.bindings.has(l)){let h=this.
bindings.get(l),c=this.references(l).flatMap(F=>t.default.isBinaryExpression(F.parent)&&F.parent.left===F&&F.parent.operatorToken.kind===t.default.SyntaxKind.EqualsToken?
[a(F.parent.right)]:[]);return c.length?{...Oe([h,...c]),dynamic:!0}:h}if(l&&t.default.isParameter(l))return this.parameterValues(l,r);if(l&&t.default.isBindingElement(
l)&&t.default.isArrayBindingPattern(l.parent)&&l.parent.elements[0]===l&&t.default.isVariableDeclaration(l.parent.parent)){let h=l.parent.parent.parent;if(t.default.
isVariableDeclarationList(h)&&t.default.isForOfStatement(h.parent))return this.mapKeys(h.parent.expression,r)}if(l&&t.default.isVariableDeclaration(l)&&!l.initializer&&
t.default.isVariableDeclarationList(l.parent)&&t.default.isForOfStatement(l.parent.parent)){let h=a(l.parent.parent.expression);return{values:h.values.flatMap(c=>Array.
isArray(c)?c:[]),dynamic:!(l.parent.flags&t.default.NodeFlags.Const)||h.dynamic||h.values.some(c=>!Array.isArray(c))}}if(l&&(t.default.isVariableDeclaration(l)||
t.default.isPropertyDeclaration(l)||t.default.isPropertyAssignment(l)))return this.declarationValue(l,r);if(!this.checker&&t.default.isIdentifier(i)){for(let h of i.
getSourceFile().statements)if(t.default.isVariableStatement(h)){for(let c of h.declarationList.declarations)if(t.default.isIdentifier(c.name)&&c.name.text===i.text)
return a(c.initializer)}}}return{values:[],dynamic:!0}}};function Bt(f){for(;t.default.isParenthesizedExpression(f)||t.default.isAsExpression(f);)f=f.expression;
return f}function Me(f,i,r=new Set){if(f=Bt(f),r.has(f)||r.size>40)return;if(r=new Set(r).add(f),!t.default.isObjectLiteralExpression(f)){let u=i.checker?.getSymbolAtLocation(
f);u?.flags&&u.flags&t.default.SymbolFlags.Alias&&(u=i.checker?.getAliasedSymbol(u));let l=u?.valueDeclaration;return l&&t.default.isVariableDeclaration(l)&&l.initializer&&
l.initializer!==f?Me(l.initializer,i,r):void 0}let a=new Map;for(let u of f.properties)if(t.default.isPropertyAssignment(u)){let l=ie(u.name);l&&a.set(l,u.initializer)}else
t.default.isShorthandPropertyAssignment(u)&&a.set(u.name.text,u.name);return a}function ae(f){return f.values.flatMap(i=>typeof i=="string"?[i]:Array.isArray(i)?
ae({values:i,dynamic:!1}):[])}var yo=/^(?:\s*(?:px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|deg|grad|rad|turn|ms|s|hz|khz|dpi|dpcm|dppx|x|fr|%|[),;])+\s*)$/i;
function ss(f){let i=[],r=new cn;for(let[a,u]of f){if(!a.endsWith(".ts"))continue;let l=t.default.createSourceFile(a,u,t.default.ScriptTarget.Latest,!0);for(let h of ht(
l)){let c=ze(h);if(!c)continue;let F=Me(c.expression,r),C=ae(r.evaluate(F?.get("selector")))[0];C&&i.push({file:a,name:h.name?.text??"(anonymous)",selector:C,kind:c.
kind})}}return i.sort((a,u)=>a.file.localeCompare(u.file)||a.name.localeCompare(u.name))}async function as(f){let i=f.policy.checks;if(!i)return{status:"not_con\
figured",valid:!f.requireSourceChecks&&f.baselinePath===void 0,files:0,checked:0,diagnostics:[],exceptions:[]};let r=D.default.resolve(f.root),a=D.default.resolve(
r,f.config.output),u=new Map,l=[],h=[],c=0,F=new Set,C=e=>{let n=JSON.stringify([e.file,e.line,e.column,e.rule,e.source,e.message,e.severity]);F.has(n)||(F.add(
n),l.push(e))},S=new Map,b={policy:f.policy,emit:C,recordProperty(e,n){let s=S.get(e)??new Set;s.add(n),S.set(e,s)},checked:()=>{c++},utilities:await so()},A=(e,n,s=0)=>({
file:Ze(r,e),text:n,offset:s}),B=(e,n,s,o="",p=0,d="error",g)=>C(Pe(A(e,o,p),n,d,s,d==="warning"?"Use a finite literal or review this unresolved source manually\
.":"Correct the source or inspection configuration.",g));async function ee(e){if(!$(r,e)){B(e,"source-error","Source path escapes the project root.");return}let n=D.default.
relative(r,e).split(D.default.sep),s=r;try{for(let o of n)if(s=D.default.join(s,o),(await Je.default.lstat(s)).isSymbolicLink()){B(e,"source-error","Symlinked i\
nspection paths are not allowed.");return}if(!(await Je.default.stat(e)).isFile()){B(e,"source-error","Expected a source file.");return}return await Je.default.
readFile(e,"utf8")}catch(o){B(e,"source-error",`Cannot read source: ${o.message}`);return}}let O=[];for(let e of i.i18n?.dictionaries??[]){let n=D.default.resolve(
r,e.file),s=await ee(n);if(s!==void 0)try{O.push((0,dn.readMessageDictionary)(s,e.complete))}catch(o){B(n,"source-error",`Cannot use message dictionary: ${o.message}`,
s)}}let M=i.i18n?(0,dn.createMessageChecks)(i.i18n,O,{messages:new Map(Object.entries(fo)),complete:!0}):void 0,G=(e,n,s,o,p)=>(d,g,m,v,y,x,E=[],w={start:y,end:x})=>{
c++;let k=s.slice(w.start,w.end).trim(),T=(0,re.withBaselineSubject)(Pe(A(e,n,o(y)),d,g,m,v,k),"i18n",m,k);C(p?(0,re.withBaselineContext)(T,...p,...E):T)},ne=[],
J=D.default.join(r,"angular.json"),oe,ue=!1;try{await Je.default.lstat(J),ue=!0}catch(e){e.code!=="ENOENT"&&B(J,"source-error",`Cannot inspect Angular workspace\
: ${e.message}`)}if(ue){let e=await ee(J);if(e!==void 0)try{let n=(0,re.workspaceSourceRoots)(J,e);n.length===1&&(oe=n[0].styles);for(let{name:s,sourceRoot:o}of n){
let p=D.default.resolve(r,o),d=!$(a,p)&&!D.default.relative(r,p).split(D.default.sep).some(m=>mt.has(m));if(d&&i.source_roots.some(m=>$(D.default.resolve(r,m),p)))
continue;let g=i.excluded_projects?.find(m=>m.name===s);if(g)ne.push({name:s,source_root:o,reason:g.reason});else{let m=d&&o!=="."?`Add ${JSON.stringify(o)} to \
checks.source_roots.`:"Declare an inspectable application sourceRoot and add it to checks.source_roots.";C(Pe(A(J,e),"uncovered-project","warning",`Angular proj\
ect ${s} is outside the inspected source roots: ${o}.`,`${m} For an intentional exclusion, record ${JSON.stringify(s)} with a reason in checks.excluded_projects\
.`,s))}}}catch(n){B(J,"parse-error",n.message,e)}}async function Ee(e){if(!$(r,e))return B(e,"source-error","Source root escapes the project root."),0;if($(a,e)||
D.default.relative(r,e).split(D.default.sep).some(n=>mt.has(n)))return 0;try{let n=await Je.default.lstat(e);if(n.isSymbolicLink())return B(e,"source-error","Sy\
mlinked inspection paths are not allowed."),0;if(n.isDirectory()){let o=0;for(let p of(await Je.default.readdir(e)).sort())o+=await Ee(D.default.join(e,p));return o}
if(!n.isFile()||!is.has(D.default.extname(e)))return 0;let s=await ee(e);return s===void 0?0:(u.set(e,s),1)}catch(n){return B(e,"source-error",`Cannot enumerate\
 source: ${n.message}`),0}}for(let e of i.source_roots){let n=D.default.resolve(r,e);await Ee(n)||B(n,"source-error","Configured source root contains no inspect\
able source files.")}let ye=[],Ie=[];function yt(e){let n=r;for(let s of D.default.relative(r,e).split(D.default.sep)){n=D.default.join(n,s);try{if(he.default.lstatSync(
n).isSymbolicLink())return!0}catch{return!1}}return!1}let Hn=i.local_component_roots===void 0?[r]:[];for(let e of i.local_component_roots??[]){let n=D.default.resolve(
r,e);if(!$(r,n)||$(a,n)||yt(n)||D.default.relative(r,n).split(D.default.sep).some(s=>mt.has(s.toLowerCase()))){B(n,"source-error","Local component root must be \
a project source directory without symlinks.");continue}try{if(he.default.statSync(n).isDirectory()){Hn.push(n);continue}}catch{}B(n,"source-error","Local compo\
nent root is not an accessible source directory.")}function pn(e){return/\.d\.(?:ts|mts|cts)$/.test(e)||D.default.basename(e)==="package.json"}function Ft(e,n=!1){
let s=D.default.resolve(e);if(!n&&(pn(s)||/\.(?:js|mjs|cjs)$/.test(s))){let o=[...ye,...pn(s)?Ie:[]].find(p=>$(p,s));if(o)try{return $(he.default.realpathSync(o),
he.default.realpathSync(s))}catch{return!0}}return!(!$(r,s)||yt(s)||!n&&$(D.default.join(r,"node_modules"),s))}function fn(e,n=!1){let s=D.default.resolve(e);if(!Ft(
s,n)){B(s,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink.");return}try{let o=he.default.readFileSync(
s,"utf8");return!n&&$(r,s)&&!$(D.default.join(r,"node_modules"),s)&&/\.(?:ts|tsx|mts|cts|js|jsx)$/.test(s)&&!pn(s)&&_n(s,o),o}catch(o){o.code!=="ENOENT"&&o.code!==
"ENOTDIR"&&B(s,"source-error",`Cannot read TypeScript input: ${o.message}`);return}}function bt(e,n=!1){let s=D.default.resolve(e);if(!Ft(s,n))return(n||he.default.
existsSync(s))&&B(s,"source-error","TypeScript IO path is outside its permitted root or traverses a disallowed source symlink."),!1;try{return he.default.statSync(
s).isFile()}catch{return!1}}function St(e,n=!1){let s=D.default.resolve(e);if(!n&&[...ye,...Ie].some(o=>$(o,s)))try{return[...ye,...Ie].some(o=>$(he.default.realpathSync(
o),he.default.realpathSync(s)))&&he.default.statSync(s).isDirectory()}catch{return!1}if(!$(r,s)||yt(s))return!1;try{return he.default.statSync(s).isDirectory()}catch{
return!1}}let Eo={useCaseSensitiveFileNames:t.default.sys.useCaseSensitiveFileNames,readFile:e=>fn(e,!0),fileExists:e=>bt(e,!0),readDirectory:e=>(St(e,!0)||B(D.default.
resolve(e),"source-error","TypeScript config discovery path escapes the project or traverses a symlink."),[])},Gn=new Set;function _n(e,n){if(Gn.has(e))return;Gn.
add(e);let s=t.default.createSourceFile(e,n,t.default.ScriptTarget.Latest,!0),o=d=>{(d.startsWith(".")||D.default.isAbsolute(d))&&!Ft(D.default.resolve(D.default.
dirname(e),d))&&B(e,"source-error",`Imported application source is outside the project or symlinked: ${d}`)};function p(d){(t.default.isImportDeclaration(d)||t.default.
isExportDeclaration(d))&&d.moduleSpecifier&&t.default.isStringLiteralLike(d.moduleSpecifier)&&o(d.moduleSpecifier.text),t.default.isImportTypeNode(d)&&t.default.
isLiteralTypeNode(d.argument)&&t.default.isStringLiteralLike(d.argument.literal)&&o(d.argument.literal.text),t.default.isCallExpression(d)&&d.expression.kind===
t.default.SyntaxKind.ImportKeyword&&d.arguments[0]&&t.default.isStringLiteralLike(d.arguments[0])&&o(d.arguments[0].text),t.default.forEachChild(d,p)}p(s);for(let d of s.
referencedFiles)o(d.fileName.startsWith(".")?d.fileName:"./"+d.fileName)}for(let[e,n]of u)e.endsWith(".ts")&&_n(e,n);let de={target:t.default.ScriptTarget.Latest,
module:t.default.ModuleKind.ESNext,moduleResolution:t.default.ModuleResolutionKind.Bundler,experimentalDecorators:!0,skipLibCheck:!0};if(i.tsconfig){let e=D.default.
resolve(r,i.tsconfig),n=await ee(e);if(n!==void 0){let s=t.default.parseConfigFileTextToJson(e,n);if(s.error)B(e,"parse-error",t.default.flattenDiagnosticMessageText(
s.error.messageText,`
`),n);else{let o=t.default.parseJsonConfigFileContent(s.config,Eo,D.default.dirname(e));de=o.options;for(let p of o.errors)p.code!==18003&&B(e,"parse-error",t.default.
flattenDiagnosticMessageText(p.messageText,`
`),n)}}}let Fe=t.default.createCompilerHost(de),Ve=e=>Fe.getCanonicalFileName(D.default.normalize(e)),To=new Set([...u.keys()].map(Ve)),nt=e=>To.has(Ve(e)),Yn=t.default.
getDefaultLibFilePath(de),be,Ge=D.default.join(r,"node_modules");try{he.default.statSync(Ge).isDirectory()&&ye.push(Ge,he.default.realpathSync(Ge))}catch{}if(he.default.
existsSync(Yn)&&(be=D.default.dirname(Yn)),be&&$(r,be)&&!$(Ge,be)&&yt(be)&&(B(be,"source-error","Packaged TypeScript library roots cannot traverse a source syml\
ink."),be=void 0),be){try{Ie.push(be,he.default.realpathSync(be))}catch{}Fe.getDefaultLibFileName=e=>D.default.join(be,D.default.basename(t.default.getDefaultLibFilePath(
e))),Fe.getDefaultLibLocation=()=>be}else!de.noLib&&[...u.keys()].some(e=>e.endsWith(".ts"))&&B([...u.keys()].find(e=>e.endsWith(".ts")),"unresolved","TypeScrip\
t standard libraries are unavailable; typed DOM sink coverage is incomplete.","",0,"warning");let ko=e=>{let n=D.default.resolve(e);return $(r,n)&&!$(Ge,n)&&!yt(
n)?!0:[...ye,...Ie].some(s=>$(s,n))&&(St(n)||bt(n))},Qn=[...de.typeRoots??[],...de.rootDirs??[],...de.baseUrl?[de.baseUrl]:[]],Co=de.baseUrl??(typeof de.pathsBasePath==
"string"?de.pathsBasePath:i.tsconfig?D.default.dirname(D.default.resolve(r,i.tsconfig)):r);for(let e of Object.values(de.paths??{}))for(let n of e)Qn.push(D.default.
resolve(Co,n.split("*")[0]||"."));for(let e of Qn)ko(e)||B(D.default.resolve(e),"source-error","Explicit TypeScript resolution options escape the project/declar\
ation roots or traverse a source symlink.");if(Fe.readFile=e=>fn(e),Fe.fileExists=e=>bt(e),Fe.directoryExists=e=>St(e),Fe.realpath=e=>$(r,e)&&!$(Ge,e)?e:Ft(e)?(()=>{
try{return he.default.realpathSync(e)}catch{return e}})():e,Fe.getDirectories=e=>St(e)?he.default.readdirSync(e,{withFileTypes:!0}).filter(n=>St(D.default.join(
e,n.name))).map(n=>n.name):[],Fe.readDirectory=()=>[],Fe.getCurrentDirectory=()=>r,be)for(let e of de.lib??[])bt(D.default.join(be,e))||B(D.default.join(be,e),"\
source-error","Requested TypeScript standard library is unavailable; DOM type coverage cannot be established.");let Ce=t.default.createProgram([...u.keys()].filter(
e=>e.endsWith(".ts")),de,Fe),j=Ce.getTypeChecker(),N=new cn(j,Ie,void 0,void 0,Ce.getSourceFiles().filter(e=>!e.isDeclarationFile&&!$(Ge,e.fileName))),Wt=D.default.
join(a,"angular"),Zn=(0,re.publicAngularEntries)(f.config).map(e=>D.default.join(Wt,e)),Ao=new Set(Zn.map(Ve)),Jn=e=>e.text.startsWith(".")&&$(Wt,D.default.resolve(
D.default.dirname(e.getSourceFile().fileName),e.text))||(j.getSymbolAtLocation(e)?.declarations?.some(n=>$(Wt,D.default.resolve(n.getSourceFile().fileName)))??!1),
Xn=t.default.createModuleResolutionCache(r,Fe.getCanonicalFileName,de);function ei(e,n){return ti(e.text,n,e)}function ti(e,n,s){return mn(e,n,s)?.resolvedFileName}
function mn(e,n,s){return t.default.resolveModuleName(e,n.fileName,de,Fe,Xn,void 0,t.default.getModeForUsageLocation(n,s,de)).resolvedModule}let vt;function Lo(){
if(vt)return vt;vt=new Map;for(let e of Zn){if(!bt(e))continue;let n=fn(e);if(n===void 0)continue;let s=t.default.createSourceFile(e,n,{languageVersion:t.default.
ScriptTarget.Latest,impliedNodeFormat:t.default.getImpliedNodeFormatForFile(e,Xn.getPackageJsonInfoCache(),Fe,de)},!0),o=new Map;for(let p of s.statements){if(!t.default.
isExportDeclaration(p)||!p.moduleSpecifier||!t.default.isStringLiteralLike(p.moduleSpecifier)||!p.exportClause||!t.default.isNamedExports(p.exportClause))continue;
let d=ei(p.moduleSpecifier,s);if(!d)continue;let g=Ve(d),m=o.get(g);m||(m=new Set,o.set(g,m));for(let v of p.exportClause.elements)(!v.propertyName||v.propertyName.
text===v.name.text)&&m.add(v.name.text)}vt.set(e,o)}return vt}function Po(e){function n(p){if(!/^(motion|motion-dom|framer-motion|animejs|ola|shifty|tweenjs)(?:\/|$)/.
test(p.text))return;let d=mn(p.text,e,p);d&&!d.isExternalLibraryImport||(c++,C(Pe(A(e.fileName,e.text,p.getStart(e)),"unresolved","warning",`Review the direct m\
otion engine reference to '${p.text}'. Angular component approvals do not cover this API.`,"Prefer the generated motion entry. Check dependency approval and red\
uced motion for specialist integrations.",p.getText(e))))}function s(p,d=[]){let g=ei(p,e);if(!g||!$(Wt,g))return;let m=Ve(g);if(Ao.has(m))return;let v=d.length?
[...Lo()].find(([,x])=>d.every(E=>x.get(m)?.has(E))):void 0,y="Use a public API where available, or request a public export for this dependency.";if(v){let x=Ze(
D.default.dirname(e.fileName),v[0]).replace(/\.ts$/,""),E=x.startsWith(".")?x:"./"+x,w=p.text.endsWith(".js")?[E+".js",E]:[E,E+".js"],k=Ve(v[0]),T=w.find(V=>{let L=ti(
V,e,p);return L!==void 0&&Ve(L)===k});T&&(y=`Import the same names from '${T}' instead.`)}C(Pe(A(e.fileName,e.text,p.getStart(e)),"generated-internal-import","w\
arning",`Import resolves to internal generated file ${Ze(r,g)}.`,y,p.getText(e)))}function o(p){if(t.default.isImportDeclaration(p)&&t.default.isStringLiteralLike(
p.moduleSpecifier)){let d=p.importClause?.namedBindings;p.importClause?.isTypeOnly||!p.importClause?.name&&d&&t.default.isNamedImports(d)&&d.elements.length>0&&
d.elements.every(m=>m.isTypeOnly)||n(p.moduleSpecifier),s(p.moduleSpecifier,d&&t.default.isNamedImports(d)&&!p.importClause?.name?d.elements.map(m=>(m.propertyName??
m.name).text):[])}if(t.default.isExportDeclaration(p)&&p.moduleSpecifier&&t.default.isStringLiteralLike(p.moduleSpecifier)){let d=p.exportClause;p.isTypeOnly||d&&
t.default.isNamedExports(d)&&d.elements.length>0&&d.elements.every(m=>m.isTypeOnly)||n(p.moduleSpecifier),s(p.moduleSpecifier,d&&t.default.isNamedExports(d)?d.elements.
map(m=>(m.propertyName??m.name).text):[])}if(t.default.isImportTypeNode(p)&&t.default.isLiteralTypeNode(p.argument)&&t.default.isStringLiteralLike(p.argument.literal)){
let d=p.qualifier;for(;d&&t.default.isQualifiedName(d);)d=d.left;s(p.argument.literal,d?[d.text]:[])}t.default.isCallExpression(p)&&p.expression.kind===t.default.
SyntaxKind.ImportKeyword&&p.arguments[0]&&t.default.isStringLiteralLike(p.arguments[0])&&(n(p.arguments[0]),s(p.arguments[0])),t.default.isImportEqualsDeclaration(
p)&&t.default.isExternalModuleReference(p.moduleReference)&&p.moduleReference.expression&&t.default.isStringLiteralLike(p.moduleReference.expression)&&(p.isTypeOnly||
n(p.moduleReference.expression),s(p.moduleReference.expression)),t.default.forEachChild(p,o)}o(e)}for(let e of Ce.getSourceFiles())nt(e.fileName)&&Po(e);function ni(e){
let n=N.evaluate(e.right);return[t.default.SyntaxKind.EqualsToken,t.default.SyntaxKind.BarBarEqualsToken,t.default.SyntaxKind.AmpersandAmpersandEqualsToken,t.default.
SyntaxKind.QuestionQuestionEqualsToken].includes(e.operatorToken.kind)?n:e.operatorToken.kind===t.default.SyntaxKind.PlusEqualsToken?$n({values:[],dynamic:!0},n):
{values:[],dynamic:!0}}function ii(e){if(mo(e)){let n;return{target:e.left,value:()=>n??=ni(e)}}if(os(e))return{target:e.operand,value:()=>({values:[],dynamic:!0})}}
function oi(e,n){let s=ie(n.name),o=e.arguments.length?N.evaluate(e.arguments[0]):{values:s===void 0?[]:[s],dynamic:s===void 0},p=fe(o.values);return{values:p.filter(
d=>typeof d=="string").map(d=>/^attr\.(style|class|id)$/.exec(d)?.[1]??d),dynamic:o.dynamic||p.some(d=>typeof d!="string")}}for(let e of Ce.getSyntacticDiagnostics())
e.file&&nt(e.file.fileName)&&B(e.file.fileName,"parse-error",t.default.flattenDiagnosticMessageText(e.messageText,`
`),e.file.text,e.start??0);let xt=[],_e=e=>ye.some(n=>$(n,e))||$(r,e)&&D.default.relative(r,e).split(D.default.sep).includes("node_modules"),si={...de,paths:void 0,
baseUrl:void 0},Do=t.default.createModuleResolutionCache(r,Fe.getCanonicalFileName,si),gn=new Map,wt=e=>e&&e.flags&t.default.SymbolFlags.Alias?j.getAliasedSymbol(
e):e;function No(e,n){let s=gn.get(e);if(s!==void 0)return s;if(gn.set(e,!1),e.text.startsWith(".")||D.default.isAbsolute(e.text)||!n.declarations?.some(v=>t.default.
isSourceFile(v)&&_e(v.fileName)))return!1;let o=e.getSourceFile(),p=mn(e.text,o,e);if(!p||!_e(p.resolvedFileName))return!1;let d=de.paths||de.baseUrl?t.default.
resolveModuleName(e.text,o.fileName,si,Fe,Do,void 0,Ce.getModeForUsageLocation(o,e)).resolvedModule:p,g=d?.packageId?.name,m=!!d?.isExternalLibraryImport&&d.resolvedFileName===
p.resolvedFileName&&!!g&&(e.text===g||e.text.startsWith(g+"/"));return gn.set(e,m),m}function it(e,n,s,o){if(!t.default.isStringLiteralLike(e)||o.has(e))return[];
let p=j.getSymbolAtLocation(e);if(!p||wt(j.getExportsOfModule(p).find(y=>y.name===n))!==s)return[];if(No(e,p))return[{surface:{specifier:e,module:p},export:n}];
let d=new Set(o).add(e),g=[],m=[],v=!1;for(let y of p.declarations??[])if(t.default.isSourceFile(y))for(let x of y.statements){if(n==="default"&&t.default.isExportAssignment(
x)&&!x.isExportEquals){v=!0,g.push(...ri(Bt(x.expression),s,d));continue}if(!(!t.default.isExportDeclaration(x)||x.isTypeOnly)&&(!x.exportClause&&x.moduleSpecifier&&
n!=="default"&&m.push(x.moduleSpecifier),!(!x.exportClause||!t.default.isNamedExports(x.exportClause))))for(let E of x.exportClause.elements)E.name.text===n&&(v=
!0,!E.isTypeOnly&&(x.moduleSpecifier?g.push(...it(x.moduleSpecifier,(E.propertyName??E.name).text,s,d)):g.push(...ai(j.getExportSpecifierLocalTargetSymbol(E),s,
d))))}return v?g:m.flatMap(y=>it(y,n,s,d))}function ai(e,n,s){let o=[];for(let p of e?.declarations??[])t.default.isImportSpecifier(p)&&!p.isTypeOnly&&!p.parent.
parent.isTypeOnly?o.push(...it(p.parent.parent.parent.moduleSpecifier,(p.propertyName??p.name).text,n,s)):t.default.isImportClause(p)&&!p.isTypeOnly&&o.push(...it(
p.parent.moduleSpecifier,"default",n,s));return o}function ri(e,n,s=new Set){let o=t.default.isPropertyAccessExpression(e)?e.expression:t.default.isQualifiedName(
e)?e.left:void 0;if(!o){let m=t.default.isIdentifier(e)?N.symbol(e):j.getSymbolAtLocation(e);return ai(m,n,s)}let p=t.default.isPropertyAccessExpression(e)?e.name.
text:e.right.text,d=j.getSymbolAtLocation(o),g=new Set;for(;d&&!g.has(d);){g.add(d);for(let m of d.declarations??[]){if(t.default.isNamespaceImport(m)&&!m.parent.
isTypeOnly)return it(m.parent.parent.moduleSpecifier,p,n,s);if(t.default.isNamespaceExport(m)&&m.parent.moduleSpecifier&&!m.parent.isTypeOnly)return it(m.parent.
moduleSpecifier,p,n,s)}d=d.flags&t.default.SymbolFlags.Alias?j.getImmediateAliasedSymbol(d):void 0}return[]}let Io=e=>i.approved_components.some(n=>n.module===e.
module&&n.export===e.export),Ut=new Q.DomElementSchemaRegistry;for(let e of Ce.getSourceFiles())for(let n of ht(e)){let s=ze(n,j),o,p=s?.kind;if(s){let E=Me(s.expression,
N),w=E?.get("selector");o=ae(N.evaluate(w))[0],s.kind==="component"&&E&&(!w||o==="")&&(o=Ut.getDefaultComponentElementName())}if(!o)for(let E of n.members){if(!t.default.
isPropertyDeclaration(E)||!E.type||!t.default.isTypeReferenceNode(E.type))continue;let w=ie(E.name);if(w!=="\u0275cmp"&&w!=="\u0275dir")continue;p=w==="\u0275cmp"?
"component":"directive";let k=E.type.typeArguments?.[1];k&&t.default.isLiteralTypeNode(k)&&t.default.isStringLiteral(k.literal)&&(o=k.literal.text)}if(!o||!p)continue;
let d=$(a,e.fileName)||f.policy.generated_components.some(E=>E.name===n.name?.text&&E.selector===o&&Ve(e.fileName)===Ve(D.default.resolve(r,E.file))),g=_e(e.fileName)&&
/\/node_modules\/@angular\/(?:core|common|forms|router)\//.test(e.fileName.replaceAll("\\","/")),m=!!s&&!e.isDeclarationFile&&!_e(e.fileName)&&Ft(e.fileName)&&!D.default.
relative(r,e.fileName).split(D.default.sep).some(E=>mt.has(E.toLowerCase()))&&Hn.some(E=>$(E,e.fileName)),v=d?"generated":g?"angular":m?"application":_e(e.fileName)?
"external":"unknown",y=nt(e.fileName)?"inside":m?"outside":"not-applicable",x=v==="application"&&y==="outside"?i.unchecked_local_components??"error":v==="genera\
ted"||v==="angular"||v==="application"?"allow":"error";xt.push({file:e.fileName,name:n.name?.text??"(anonymous)",selector:o,kind:p,node:n,ownership:v,inspection:y,
usage:x})}for(let e of f.policy.generated_components)xt.some(n=>n.ownership==="generated"&&Ve(n.file)===Ve(D.default.resolve(r,e.file))&&n.selector===e.selector&&
n.name===e.name)||xt.push({...e,ownership:"generated",inspection:"not-applicable",usage:"allow"});function ui(e){return et(e).some(n=>t.default.isCallExpression(
n.expression)&&we(n.expression.expression,e.getSourceFile(),j)==="Pipe")?!0:e.members.some(n=>{if(!t.default.isPropertyDeclaration(n)||ie(n.name)!=="\u0275pipe"||
!n.type||!t.default.isTypeReferenceNode(n.type))return!1;let s=n.type.typeName;if(t.default.isIdentifier(s))return we(s,e.getSourceFile(),j)==="\u0275\u0275PipeDeclaratio\
n";if(t.default.isQualifiedName(s)&&t.default.isIdentifier(s.left)){for(let o of e.getSourceFile().statements)if(t.default.isImportDeclaration(o)&&t.default.isStringLiteral(
o.moduleSpecifier)&&o.moduleSpecifier.text==="@angular/core"&&o.importClause?.namedBindings&&t.default.isNamespaceImport(o.importClause.namedBindings)&&o.importClause.
namedBindings.name.text===s.left.text&&s.right.text==="\u0275\u0275PipeDeclaration")return!0}return!1})}let li=new Map(xt.filter(e=>e.node).map(e=>[e.node,e]));
function hn(e){for(let n of et(e)){let s=n.expression;if(t.default.isCallExpression(s)&&we(s.expression,e.getSourceFile(),j)==="NgModule")return s}}function ci(e){
if(t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.isSatisfiesExpression(e)||t.default.isNonNullExpression(e))return e.expression;
if(!t.default.isCallExpression(e)||e.arguments.length!==1||we(e.expression,e.getSourceFile(),j)!=="forwardRef")return;let n=Bt(e.arguments[0]);if(!t.default.isArrowFunction(
n)&&!t.default.isFunctionExpression(n))return;if(!t.default.isBlock(n.body))return n.body;let[s]=n.body.statements;if(n.body.statements.length===1&&t.default.isReturnStatement(
s))return s.expression}function di(e){if(e){if(t.default.isVariableDeclaration(e))return e.initializer;if(t.default.isExportAssignment(e)&&!e.isExportEquals)return e.
expression}}function Ue(e,n,s=new Set,o=[],p=!1){if(s.has(e)){p&&(n.incompleteModule=!0);return}let d=new Set(s).add(e);if(t.default.isArrayLiteralExpression(e)||
t.default.isTupleTypeNode(e)){for(let V of e.elements)Ue(t.default.isSpreadElement(V)?V.expression:V,n,d,o,p);return}let g=ci(e);if(g){Ue(g,n,d,o,p);return}if(p&&
t.default.isCallExpression(e)&&t.default.isPropertyAccessExpression(e.expression)){let V=e.expression.expression,L=wt(j.getSymbolAtLocation(V)),z=j.getTypeAtLocation(
e).getProperty("ngModule"),_=z&&j.getTypeOfSymbolAtLocation(z,e).getConstructSignatures();if(L&&_?.length===1&&_[0].getReturnType().getSymbol()===L){Ue(V,n,d,o,
p);return}}if(e.kind===t.default.SyntaxKind.NeverKeyword)return;let m=t.default.isTypeQueryNode(e)?e.exprName:t.default.isTypeReferenceNode(e)?e.typeName:e,v=wt(
t.default.isIdentifier(m)||t.default.isPropertyAccessExpression(m)?N.symbol(m):j.getSymbolAtLocation(m)),y=v?.valueDeclaration??v?.declarations?.[0],x=di(y);if(x){
Ue(x,n,d,o,p);return}if(!v||!y||!t.default.isClassDeclaration(y)){p&&(n.incompleteModule=!0);return}let E=li.get(y),w=_e(y.getSourceFile().fileName)?ri(m,v):[];
if(E){let V=n.declarations.get(E)??[];for(let L of w)V.push({module:L.surface.specifier.text,export:L.export});for(let L of o)for(let z of j.getExportsOfModule(
L.module))wt(z)===v&&V.push({module:L.specifier.text,export:z.name});n.declarations.set(E,V);return}let k=[...o,...w.map(V=>V.surface)];for(let V of y.members)if(t.default.
isPropertyDeclaration(V)&&ie(V.name)==="\u0275mod"&&V.type&&t.default.isTypeReferenceNode(V.type)){let L=V.type.typeArguments?.[3];L?Ue(L,n,d,k,p):p&&(n.incompleteModule=
!0);return}let T=hn(y);if(T){let V=T.arguments[0];if(!V)return;let L=Me(V,N),z=L?.get("exports");z?Ue(z,n,d,k,!0):L||(n.incompleteModule=!0);return}p&&!ui(y)&&(n.
incompleteModule=!0)}let pi=()=>({declarations:new Map,incompleteModule:!1}),fi=new Map;for(let e of Ce.getSourceFiles())if(!(e.isDeclarationFile||_e(e.fileName)))
for(let n of ht(e)){let s=hn(n)?.arguments[0],o=s&&Me(s,N),p=o?.get("declarations");if(!p)continue;let d=pi();Ue(p,d,void 0,void 0,!0);let g=[...d.declarations.
keys()],m=o?.get("imports");m&&Ue(m,d,void 0,void 0,!0);for(let v of g)v.node&&fi.set(v.node,d)}let mi=new Map;function gi(e,n){let s=mi.get(e);if(s)return s;let o=n?.
get("imports"),p=fi.get(e),d=p??pi();o&&!p&&Ue(o,d);let g=li.get(e);!p&&g?.kind==="component"&&d.declarations.set(g,[]);let m=n?.get("standalone");return!p&&m&&
N.evaluate(m).values.includes(!1)&&(d.incompleteModule=!0),mi.set(e,d),d}let hi=new Q.SelectorMatcher,yi=new Map;for(let e of xt)try{let n=Q.CssSelector.parse(e.
selector);hi.addSelectables(n,e),e.node&&yi.set(e.node,n)}catch{nt(e.file)&&B(e.file,"parse-error",`Invalid Angular selector ${e.selector}.`)}let yn="Check the \
template imports and set checks.tsconfig to the application tsconfig that resolves its paths aliases.";function Fi(e,n,s=!1){let o=(0,Q.createCssSelectorFromNode)(
e),p=new Set,d=!1;return hi.match(o,(g,m)=>{m.kind==="directive"&&m.ownership==="angular"&&g.element&&g.element===o.element&&n?.declarations.get(m)?.some(v=>/^@angular\/(core|common|forms|router)$/.
test(v.module))&&(d=!0),(n?.declarations.has(m)||!m.node||s&&(m.inspection==="inside"||m.ownership!=="application"))&&p.add(m)}),{matches:p,angularElement:d}}let Kt=new Set,
bi=new Set,je=new Set,zt=new Map,Fn=new Map,bn=new Set,Sn=new Set,Si=new Map;function me(e,n,s,o,p){B(e,"unresolved",o,n,s,"warning",p)}function pe(e,n,s,o,p="",d=b,g=je){
let m=new Set,v=new Set(De(e)),y=!!e.fragments,x={...d,separateLiteralValues:d.separateLiteralValues||!!(e.dynamic&&e.fragments),emit:w=>{let k=w;if(y){let V=/Concrete value (.+?) in /.
exec(w.message)?.[1]??"",L=/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent|(?:\d*\.)?\d+)$/i.
test(V);(w.rule==="parse-error"||w.rule==="literal-token"&&!L||w.rule==="unknown-token"&&(/(?:var\(\s*--ui-[\w-]*|[\w-]+-)\s*$/.test(w.source)||/var\(\s*--ui-(?:color|font|text|leading|weight|space|radius|size|border|motion|opacity)-\s*\)/.
test(w.source)))&&(k={...w,rule:"unresolved",severity:"warning",message:"Incomplete dynamic string fragment: "+w.message})}if(e.fragments){let V=w.source.slice(
w.source.indexOf(":")+1).trim();if(!(n==="class"&&!/[[(]|-$/.test(w.source)||/^(?:#[a-f\d]{3,8}|[+-]?(?:\d*\.)?\d+(?:px|rem|em|ch|ex|vh|vw|vmin|vmax|%|ms|s|deg)?|red|blue|green|white|black|yellow|orange|purple|pink|gray|grey|cyan|magenta|transparent)$/i.
test(V))){let z=s.replace(/^--%NS%/,"--")||/^[\w-]+(?=:)/.exec(w.source)?.[0]||n,_=k.rule==="literal-token"?/Concrete value (.+?) in /.exec(k.message)?.[1]:void 0,
q=_?`${z}:(dynamic expression; fixed ${_})`:`${z}:(dynamic expression)`;k={...k,source:d===b?`${o.text.slice(o.offset).split(`
`)[0]} :: ${q}`:q}}}let T=`${k.file}:${k.line}:${k.column}:${k.rule}:${k.message}:${k.source}`;e.dynamic&&y&&k.rule==="unresolved"||m.has(T)||(m.add(T),d.emit(k))}};
for(let w of e.values)if(y=!!e.fragments&&!v.has(w),!(w===ce||w===null||w===void 0||typeof w=="boolean")&&!(y&&typeof w=="string"&&yo.test(w))){if(Array.isArray(
w)){y=!1,pe(qn.get(w)??{values:w,dynamic:!1,fragments:e.fragments,completeValues:v.has(w)?w:void 0},n,s,o,p,x,g);continue}if(typeof w=="object"){y=!1;for(let[k,
T]of Object.entries(w)){if(n==="class"){Be(T)&&(0,se.checkClasses)(k,o,x,g);continue}pe(gt(T),"style",k,o,"",x,g)}}else n==="class"?(0,se.checkClasses)(String(w),
o,x,g):n==="css"?(0,se.checkCSS)(String(w),o,x):(0,se.checkStyle)(s.replace(/^--%NS%/,"--"),String(w)+p,o,x)}let E=n==="class"&&e.classDomain&&ro(e.classDomain,
{utilities:d.utilities,resolveComputed:w=>N.computedCallBody(w),isTrustedInputRead:w=>N.trustedInputRead(w),intrinsicRegExpTestIntact:N.classGuardIntact()});e.dynamic&&
!E&&d.emit(Pe(o,"unresolved","warning",`Cannot fully resolve ${n==="class"?"class list":"style value"} statically. Known literal branches were inspected.`,"Use \
semantic tokens and review unresolved runtime values."))}function Vo(e,n){c++;let s=new Map([["duration","animation-duration"],["delay","animation-delay"],["end\
Delay","animation-delay"],["easing","animation-timing-function"]]),o=!1;function p(d,g){let m=s.get(d);if(m){o||=g.dynamic;for(let v of De(g))v==null||d==="dura\
tion"&&v==="auto"||(typeof v=="number"&&d!=="easing"?(0,se.checkStyle)(m,v+"ms",n,b):typeof v=="string"?(0,se.checkStyle)(m,v,n,b):o=!0)}}if(t.default.isObjectLiteralExpression(
e)){let d=new Map;for(let g of e.properties){if(t.default.isSpreadAssignment(g)){let v=N.evaluate(g.expression),y=fe(v.values);o||=v.dynamic;for(let x of s.keys()){
let E=y.flatMap(k=>k&&typeof k=="object"&&!Array.isArray(k)&&Object.hasOwn(k,x)?[gt(k[x])]:[]);if(!E.length)continue;let w=!v.dynamic&&E.length===y.length?[]:d.
get(x)??[];d.set(x,[...w,...E])}continue}let m=t.default.isComputedPropertyName(g.name)?ke(g.name.expression,j):ie(g.name);m===void 0?o=!0:s.has(m)&&d.set(m,[N.
evaluate(t.default.isPropertyAssignment(g)?g.initializer:t.default.isShorthandPropertyAssignment(g)?g.name:void 0)])}for(let[g,m]of d)for(let v of m)p(g,v)}else{
let d=N.evaluate(e);o=d.dynamic;for(let g of De(d))if(g&&typeof g=="object"&&!Array.isArray(g))for(let[m,v]of Object.entries(g))p(m,gt(v));else p("duration",gt(
g))}o&&C(Pe(n,"unresolved","warning","Cannot fully resolve Element.animate timing. Known literal branches were inspected.","Check the timing against the active \
motion tokens and the reduced-motion preference."))}function Ne(e,n,s=0){if(!e||s>40)return{values:[],dynamic:!0};let o=p=>Ne(p,n,s+1);switch(ho.get(e.constructor)){case"\
ASTWithSource":return o(e.ast);case"PrefixNot":{let p=o(e.expression);return{values:fe(p.values).filter(d=>d!==ce).map(d=>!d),dynamic:p.dynamic}}case"LiteralPri\
mitive":return{values:[e.value],dynamic:!1};case"LiteralArray":{let p=e.expressions.map(o),d=p.flatMap(g=>g.values);return qn.set(d,Oe(p)),{values:[d],dynamic:p.
some(g=>g.dynamic),fragments:p.some(g=>g.fragments)}}case"LiteralMap":{let p={},d=!1,g=!1;return e.keys.forEach((m,v)=>{let y=o(e.values[v]);p[m.key]=So(y),d||=
y.dynamic,g||=!!y.fragments}),{values:[p],dynamic:d,fragments:g}}case"Conditional":return vo(o(e.condition),()=>o(e.trueExp),()=>o(e.falseExp));case"Call":{let p=e.
receiver;if(p instanceof Q.PropertyRead&&(p.receiver instanceof Q.ImplicitReceiver||p.receiver instanceof Q.ThisReceiver)){let d=n.get(p.name);if(d&&t.default.isPropertyDeclaration(
d.parent)&&!e.args.length)return N.computedMemberValue(d.parent);if(d&&t.default.isMethodDeclaration(d.parent))return N.methodValue(d.parent,e.args.map(o))}return{
values:[],dynamic:!0}}case"Binary":{let p=o(e.left);if(["||","??","&&"].includes(e.operation))return ln(p,()=>o(e.right),e.operation);let d=o(e.right);return e.
operation==="+"?$n(p,d):{values:[],dynamic:!0}}case"PropertyRead":if((e.receiver instanceof Q.ImplicitReceiver||e.receiver instanceof Q.ThisReceiver)&&n.has(e.name)){
let p=n.get(e.name);return t.default.isPropertyDeclaration(p.parent)?N.declarationValue(p.parent):N.evaluate(p)}return{values:[],dynamic:!0};case"Interpolation":{
let p=e.expressions.map(o);return{values:[...e.strings.filter(d=>d.trim()),...p.flatMap(d=>d.values)],dynamic:!0,fragments:!0}}default:return{values:[],dynamic:!0}}}
function Et(e,n,s=new Set){if(s.has(e))return;if(s.add(e),t.default.isStringLiteralLike(e))return e.text===n?e:void 0;if(t.default.isArrayLiteralExpression(e))for(let d of e.
elements){let g=Et(t.default.isSpreadElement(d)?d.expression:d,n,s);if(g)return g}if(t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.
isSatisfiesExpression(e))return Et(e.expression,n,s);let o=N.symbol(e);o&&o.flags&t.default.SymbolFlags.Alias&&(o=j.getAliasedSymbol(o));let p=o?.valueDeclaration;
if(p&&t.default.isVariableDeclaration(p)&&p.initializer)return Et(p.initializer,n,s)}function vi(e){let n=e.getText().slice(1,-1),s=[],o=0;for(;o<n.length;){let d=o;
if(n[o]!=="\\"){s.push(d),o+=n[o]==="\r"&&n[o+1]===`
`?2:1;continue}o++;let g=n[o++];if(g===`
`||g==="\r"){g==="\r"&&n[o]===`
`&&o++;continue}if(g==="x")o+=2;else if(g==="u")if(n[o]==="{"){let m=n.indexOf("}",o),v=Number.parseInt(n.slice(o+1,m),16);o=m<0?n.length:m+1,v>65535&&s.push(d)}else
o+=4;s.push(d)}let p=e.getStart()+1;return d=>p+(s[d]??n.length)}function Ye(e,n=new Set){if(n.has(e))return[];if(n=new Set(n).add(e),t.default.isArrayLiteralExpression(
e))return e.elements.flatMap(d=>Ye(t.default.isSpreadElement(d)?d.expression:d,n));if(t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.
isSatisfiesExpression(e))return Ye(e.expression,n);let s=N.symbol(e);s&&s.flags&t.default.SymbolFlags.Alias&&(s=j.getAliasedSymbol(s));let o=s?.valueDeclaration;
if(o&&t.default.isVariableDeclaration(o)&&o.initializer)return Ye(o.initializer,n);if(t.default.isBinaryExpression(e)&&e.operatorToken.kind===t.default.SyntaxKind.
PlusToken){let d=[...Ye(e.left,n),...Ye(e.right,n)];if(d.length&&d.every(g=>{if(g.fragments)return!1;try{return Xe.default.parse(g.value),!0}catch{return!1}}))return d}
let p=N.evaluate(e);return ae(p).map(d=>({value:d,expression:e,fragments:p.fragments}))}let xi=new Set,vn=new Map;async function xn(e){if(nt(e))return!0;if(vn.has(
e))return vn.get(e);let s=await ee(e)!==void 0;return vn.set(e,s),s&&Kt.add(e),s}function Ro(e,n){let s=e.node;if(!s)return e.kind==="component";let o=ze(s,j),p=o?
Me(o.expression,N)?.get("inputs"):void 0;if(p&&ae(N.evaluate(p)).some(d=>d.split(":").at(-1)?.trim()===n))return!0;for(let d of s.members){if(t.default.isPropertyDeclaration(
d)&&["\u0275cmp","\u0275dir"].includes(ie(d.name)??"")&&d.type&&t.default.isTypeReferenceNode(d.type)){let g=d.type.typeArguments?.[3];if(g&&t.default.isTypeLiteralNode(
g)){for(let m of g.members)if(t.default.isPropertySignature(m)&&m.type&&(t.default.isLiteralTypeNode(m.type)&&t.default.isStringLiteral(m.type.literal)&&m.type.
literal.text===n||t.default.isTypeLiteralNode(m.type)&&m.type.members.some(v=>t.default.isPropertySignature(v)&&ie(v.name)==="alias"&&v.type&&t.default.isLiteralTypeNode(
v.type)&&t.default.isStringLiteral(v.type.literal)&&v.type.literal.text===n)))return!0}}for(let g of et(d)){let m=t.default.isCallExpression(g.expression)?g.expression:
void 0;if(we(m?.expression??g.expression,s.getSourceFile(),j)!=="Input")continue;if(((m?N.evaluate(m.arguments[0]).values:[]).flatMap(x=>typeof x=="string"?[x]:
x&&typeof x=="object"&&!Array.isArray(x)&&typeof x.alias=="string"?[x.alias]:[])[0]??ie(d.name))===n)return!0}if(t.default.isPropertyDeclaration(d)&&d.initializer&&
t.default.isCallExpression(d.initializer)){let g=d.initializer.expression;if(we(g,s.getSourceFile(),j)==="input"||t.default.isPropertyAccessExpression(g)&&g.name.
text==="required"&&we(g.expression,s.getSourceFile(),j)==="input"){let v=d.initializer.arguments.at(-1);if(((v?N.evaluate(v).values.flatMap(x=>x&&typeof x=="obj\
ect"&&!Array.isArray(x)&&typeof x.alias=="string"?[x.alias]:[]):[])[0]??ie(d.name))===n)return!0}}}return!1}let wi=new Map;function qt(e,n,s,o,p=new Map,d,g,m=je,v,y=!1){
let x=(0,Q.parseTemplate)(s,Ze(r,e),{preserveWhitespaces:!1});if(c++,x.errors?.length){for(let T of x.errors)B(e,"parse-error",T.msg,n,g?g(T.span.start.offset):
o+T.span.start.offset);return}M?.template(x.nodes,G(e,n,s,g??(T=>o+T),["Angular message"]),p,(T,V)=>(0,re.templateOpeningContext)(s.slice(T,V)),j,Jn);let E=v?wi.
get(v)??new Set:new Set;v&&wi.set(v,E);let w=new Set;function k(T,V){if(!T||typeof T!="object"||w.has(T))return;w.add(T);let L=T.startSourceSpan,z=L?[...V,s.slice(
L.start.offset,L.end.offset)]:V,_=q=>{let W=q.rule==="unapproved-component"?(0,re.withBaselineSubject)(q,"Angular declaration",q.message):q;b.emit(W.severity===
"error"?(0,re.withBaselineContext)(W,"Template",...z.map(re.templateOpeningContext)):W)};if((T.name||T.tagName)&&T.attributes&&T.inputs){let q=T.name??"ng-templ\
ate",W=T.name||T.tagName==="ng-template"?T.attributes:[],Y=T.name||T.tagName==="ng-template"?T.inputs:[],K=P=>{let H=P.sourceSpan?.start?.offset??T.sourceSpan?.
start?.offset??0;return A(e,n,g?g(H):o+H)},U=s.slice(T.startSourceSpan?.start?.offset??T.sourceSpan.start.offset,T.startSourceSpan?.end?.offset??T.sourceSpan.end.
offset),R={...b,emit:P=>_({...P,source:`${U} :: ${P.source}`})};for(let P of W)P.name==="stroke-width"&&ns(T)||(P.name==="class"&&(0,se.checkClasses)(P.value,K(
P),R,m),P.name==="style"&&(0,se.checkCSS)(P.value,K(P),R),(["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight"].includes(P.name)||
["width","height"].includes(P.name)&&Ut.hasElement(q,[]))&&(0,se.checkStyle)(P.name,P.value,K(P),R));let{matches:te,angularElement:I}=y?{matches:new Set,angularElement:!1}:
Fi(T,d,!v);if(!y){for(let P of te){c++;let H=U;if(P.ownership==="application"&&P.inspection==="outside"){if(E.has(P))continue;E.add(P);let Re=Ze(r,P.file),Le=P.
usage==="warning"?"warning":"error";_({...Pe(K(T),"unchecked-local-component",Le,`Angular ${P.kind} ${P.name} in ${Re} matches ${P.selector}. Its declaration is\
 outside checks.source_roots, so its body was not inspected.`,`Add ${JSON.stringify(Re)} or its directory to checks.source_roots to inspect the component body.`,
H),component:{name:P.name,declaration:Re,selector:P.selector,ownership:"application",inspection:"outside",usage:Le}})}else if(P.usage==="error"){let Re=d?.declarations.
get(P)??[];if(P.ownership==="external"&&Re.some(Io))continue;let Le=Re[0];_(Pe(K(T),"unapproved-component","error",`Unapproved Angular ${P.kind} ${P.name} (${Le?.
module??"unknown module"}:${Le?.export??P.name}) matches ${P.selector}.`,P.ownership==="external"&&Le?"Approve the exported identity and module with a reason, o\
r use a generated/local component.":yn,s.slice(T.sourceSpan.start.offset,T.sourceSpan.end.offset)))}}!Ut.hasElement(q,[])&&!["ng-template","ng-content"].includes(
q)&&!I&&![...te].some(P=>P.kind==="component")&&_(Pe(K(T),"unapproved-component","error",`Unknown custom element ${q}; its Angular identity cannot be approved.`,
yn,s.slice(T.sourceSpan.start.offset,T.sourceSpan.end.offset)))}for(let P of Y)if(P.type===3)pe(Ne(P.value,p),"style",P.name,K(P),P.unit??"",R,m);else if(P.type===
2){let H=Ne(P.value,p);(H.dynamic||H.values.some(Be))&&pe({values:[P.name],dynamic:!1},"class","",K(P),"",R,m)}else P.name==="class"||P.name==="ngClass"?pe(Ne(P.
value,p),"class","",K(P),"",R,m):P.name==="style"||P.name==="ngStyle"?pe(Ne(P.value,p),P.name==="ngStyle"?"style":"css","",K(P),"",R,m):(["width","height"].includes(
P.name)&&Ut.hasElement(q,[])&&(P.type===1||P.type===0&&![...te].some(H=>H.kind==="component"||Ro(H,P.name)))||P.type===1&&["fill","stroke","opacity","font-size",
"stroke-width"].includes(P.name))&&pe(Ne(P.value,p),"style",P.name,K(P),"",R,m)}for(let q of["children","branches","cases","nodes"])if(Array.isArray(T[q]))for(let W of T[q])
k(W,z);for(let q of["empty","placeholder","loading","error"])T[q]&&k(T[q],z)}for(let T of x.nodes)k(T,[])}async function wn(e,n){let s=D.default.resolve(D.default.
dirname(e),n);if($(a,s)||D.default.relative(r,s).split(D.default.sep).some(p=>mt.has(p))){B(e,"source-error",`External template/style points into excluded outpu\
t: ${n}.`);return}let o=await ee(s);if(o!==void 0)return Kt.add(s),{file:s,text:o}}function En(e,n=new Set){if(!e)return"scoped";if(n.has(e))return"unknown";if(n=
new Set(n).add(e),t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.isSatisfiesExpression(e))return En(e.expression,n);if(t.default.
isPropertyAccessExpression(e)&&we(e.expression,e.getSourceFile(),j)==="ViewEncapsulation"){if(e.name.text==="None")return"global";if(e.name.text==="Emulated")return"\
scoped";if(e.name.text==="ShadowDom")return"shadow"}if(t.default.isNumericLiteral(e))return e.text==="2"?"global":e.text==="3"?"shadow":e.text==="0"?"scoped":"u\
nknown";if(t.default.isIdentifier(e)){let s=j.getSymbolAtLocation(e);s&&s.flags&t.default.SymbolFlags.Alias&&(s=j.getAliasedSymbol(s));let o=s?.valueDeclaration;
if(o&&t.default.isVariableDeclaration(o)&&o.initializer&&t.default.isVariableDeclarationList(o.parent)&&o.parent.flags&t.default.NodeFlags.Const)return En(o.initializer,
n)}return"unknown"}function Tn(e){let n=new Set;for(;!n.has(e);){if(n.add(e),t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.isTypeAssertionExpression(
e)||t.default.isNonNullExpression(e)||t.default.isSatisfiesExpression(e)){e=e.expression;continue}let s=t.default.isIdentifier(e)&&N.symbol(e)?.valueDeclaration;
if(s&&t.default.isVariableDeclaration(s)&&s.initializer){e=s.initializer;continue}break}return e}function ge(e){let n=j.getTypeAtLocation(e);if((n.isUnion()?n.types:
[n]).some(d=>["setProperty","cssText"].some(g=>j.getPropertyOfType(d,g)?.declarations?.some(m=>{let v=m.getSourceFile().fileName;return D.default.basename(v)===
"lib.dom.d.ts"&&Ie.some(y=>$(y,v))}))))return!0;let o=Tn(e);if(o!==e)return ge(o);let p=le(e,j);return p?.name==="style"&&Se(p.receiver)}function Se(e){let n=j.
getTypeAtLocation(e);if((n.isUnion()?n.types:[n]).some(p=>j.getPropertyOfType(p,"setAttribute")?.declarations?.some(d=>{let g=d.getSourceFile().fileName;return D.default.
basename(g)==="lib.dom.d.ts"&&Ie.some(m=>$(m,g))})))return!0;let o=Tn(e);return o!==e&&Se(o)}function Ke(e){let n=j.getTypeAtLocation(e);if(n.getSymbol()?.declarations?.
some(p=>p.getSourceFile().fileName.replaceAll("\\","/").includes("/node_modules/@angular/core/"))&&/\bRenderer2\b/.test(j.typeToString(n)))return!0;let o=j.getSymbolAtLocation(
t.default.isPropertyAccessExpression(e)?e.name:e)?.valueDeclaration;if(o&&(t.default.isParameter(o)||t.default.isPropertyDeclaration(o))&&o.type&&t.default.isTypeReferenceNode(
o.type)&&t.default.isIdentifier(o.type.typeName)){let p=xo(o.type.typeName,o.getSourceFile());return p?.module==="@angular/core"&&p.export==="Renderer2"}return!1}
function Ae(e,n){let s=j.getTypeAtLocation(e);if((s.isUnion()?s.types:[s]).some(d=>{let g=d.getSymbol();return!!g&&(!n||n.includes(g.name))&&!!g.declarations?.some(
m=>D.default.basename(m.getSourceFile().fileName)==="lib.dom.d.ts"&&Ie.some(v=>$(v,m.getSourceFile().fileName)))}))return!0;let p=Tn(e);return p!==e&&Ae(p,n)}function Ei(e){
if(Se(e)||Ae(e,["Attr","NamedNodeMap","CSSStyleDeclaration","Document","HTMLDocument","XMLDocument","DOMTokenList","DOMStringMap"]))return!0;let n=j.getTypeAtLocation(
e);return(n.isUnion()?n.types:[n]).some(o=>{let p=o.getSymbol()?.name;return!!p&&p.startsWith("CSS")&&Ae(e)})}function kn(e,n=new Set){if(n.has(e))return!1;for(n=
new Set(n).add(e);t.default.isParenthesizedExpression(e)||t.default.isAsExpression(e)||t.default.isNonNullExpression(e);)e=e.expression;let s=N.symbol(e)?.valueDeclaration;
if(s&&t.default.isVariableDeclaration(s)&&t.default.isVariableDeclarationList(s.parent)&&s.parent.flags&t.default.NodeFlags.Const&&s.initializer)return kn(s.initializer,
n);if(!t.default.isCallExpression(e))return!1;let o=le(e.expression,j);if(!o||!Ae(o.receiver)||!o.name)return!1;let p=o.name.endsWith("NS")?1:0;return["getAttri\
buteNode","getAttributeNodeNS","createAttribute","createAttributeNS"].includes(o.name)&&!!e.arguments[p]&&ke(e.arguments[p],j)==="style"}function $t(e){let n=N.
symbol(e);return n?.name==="Object"&&!!n.declarations?.some(s=>Ie.some(o=>$(o,s.getSourceFile().fileName)))}function Tt(e){let n=le(e.expression,j);if(n?.name!==
"assign"||!$t(n.receiver)||!N.nativeIntact("Object")||e.arguments.length<2||!ge(e.arguments[0]))return;let s=[];for(let o of e.arguments.slice(1)){if(!t.default.
isObjectLiteralExpression(o))return;for(let p of o.properties){if(!t.default.isPropertyAssignment(p))return;let d=t.default.isComputedPropertyName(p.name)?ke(p.
name.expression,j):ie(p.name);if(d===void 0)return;s.push({name:d,value:p.initializer})}}return s}let ot=!1,Te=!1,Cn=new Set,Qe=new Map,Ht=new Set,Ti=new Map,kt=new Map,
st=new Map,Gt=new Map,Ct=()=>({selectors:new Set,optional:new Set,classesUnknown:!1,idUnknown:!1,classAlternatives:[new Set]}),At=(e,n)=>{if(!(!e||!n||e.length*
n.length>128))return[...new Map(e.flatMap(s=>n.map(o=>{let p=new Set([...s,...o]);return[[...p].sort().join(" "),p]}))).values()]},_t=e=>{if(e!==ce){if(typeof e==
"string")return[new Set(e.split(/\s+/).filter(Boolean).map(n=>"."+n))];if(Array.isArray(e)){if(tt.has(e)){let n=e.map(_t);return n.every(s=>!!s)?n.flatMap(s=>s):
void 0}return e.reduce((n,s)=>At(n,_t(s)),[new Set])}return e&&typeof e=="object"?Object.entries(e).reduce((n,[s,o])=>{let p=gt(o),d=fe(p.values),g=[];return(p.
dynamic||d.some(m=>!Be(m)))&&g.push(new Set),(p.dynamic||d.some(Be))&&g.push(..._t(s)),At(n,g)},[new Set]):[new Set]}},Lt=(e,n)=>{for(let s of n.selectors)e.selectors.
add(s);for(let s of n.optional)e.optional.add(s);e.classesUnknown||=n.classesUnknown,e.idUnknown||=n.idUnknown,e.classAlternatives=At(e.classAlternatives,n.classAlternatives),
n.keyAlternatives?.length&&(e.keyAlternatives=[...new Set([...e.keyAlternatives??[],...n.keyAlternatives])])},An=(e,n,s,o=!1)=>{let p=d=>{e.selectors.add(d),e.optional.
add(d)};if(n.startsWith("class.")){(s.dynamic||s.values.some(Be))&&p("."+n.slice(6));let d=[];(s.dynamic||s.values.some(g=>!Be(g)))&&d.push(new Set),(s.dynamic||
s.values.some(Be))&&d.push(new Set(["."+n.slice(6)])),e.classAlternatives=At(e.classAlternatives,d)}else if(n==="class"||n==="ngClass"){let d=m=>{if(typeof m=="\
string")for(let v of m.split(/\s+/).filter(Boolean))p("."+v);else if(Array.isArray(m))for(let v of m)d(v);else if(m&&typeof m=="object")for(let[v,y]of Object.entries(
m))Be(y)&&d(v)};for(let m of De(s))d(m);e.classesUnknown||=!!s.fragments||s.dynamic&&!o;let g=De(s).map(_t);e.classAlternatives=At(e.classAlternatives,!s.dynamic&&
!s.fragments&&g.every(m=>!!m)?g.flatMap(m=>m):void 0)}else if(n==="id"){for(let d of De(s))(typeof d=="string"||typeof d=="number")&&String(d)&&p("#"+d);e.idUnknown||=
s.dynamic||!!s.fragments}},Yt=new Map,ki=new Map,qe=e=>{let n=ki.get(e);return n||ki.set(e,n=Ct()),n},Ci=[],at=new Map,Ln=new Map,Qt=new Set,Ai=new Set,Pt=(e,n,s=!1)=>{
if(Cn.add(e),n||Qt.add(e),n&&s){let o=Gt.get(e)??new Set;o.add(n),Gt.set(e,o)}},rt=(e,n,s)=>e.set(n,e.has(n)?Oe([e.get(n),s]):s);b.customPropertyWrites=Cn;let Dt=(e,n)=>{
e.dynamic&&(b.customPropertyWrites="unknown");for(let s of ae(e))s.startsWith("--")&&(Pt(s),n&&!n.fragments&&Qe.set(s,[...Qe.get(s)??[],...ae(n)]))},Li=e=>{e.dynamic&&
(b.customPropertyWrites="unknown");for(let n of ae(e))try{Xe.default.parse(n).walkDecls(s=>{s.prop.startsWith("--")&&(Pt(s.prop),e.fragments||Qe.set(s.prop,[...Qe.
get(s.prop)??[],s.value]))})}catch{b.customPropertyWrites="unknown"}},$e=e=>{ot=!0,Li(e)},Pi=e=>{let n=e.parent;return!t.default.isVariableDeclaration(n)||!t.default.
isIdentifier(n.name)||N.exported(n)||n.initializer!==e||!t.default.isVariableDeclarationList(n.parent)||!(n.parent.flags&t.default.NodeFlags.Const)?!1:N.references(
n).every(s=>{let o=s.parent;return(t.default.isPropertyAccessExpression(o)||t.default.isElementAccessExpression(o))&&o.expression===s||t.default.isCallExpression(
o)&&o.arguments[0]===s&&!!Tt(o)})},Pn=new Set(["getAttribute","getAttributeNS","getAttributeNode","getAttributeNodeNS","getAttributeNames","hasAttribute","hasAt\
tributeNS","hasAttributes","getBoundingClientRect","getClientRects","querySelector","querySelectorAll","matches","closest","contains","compareDocumentPosition",
"getRootNode","checkVisibility","isDefaultNamespace","lookupNamespaceURI","lookupPrefix","hasChildNodes","getPropertyValue","getPropertyPriority","getComputedSt\
yle","isSameNode","isEqualNode","item","getNamedItem","getNamedItemNS","toString","addEventListener","removeEventListener","createAttribute","createAttributeNS",
"createElement","createElementNS","createTextNode","createDocumentFragment"]),Di=new Set(["setProperty","removeProperty","setStyle","removeStyle","setAttribute",
"removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeNS","removeAttributeNode","toggleAttribute"]);for(let[e]of u){let s=function(o){
if(t.default.isTypeNode(o))return;let p=le(o,j);if(p&&kn(p.receiver)&&N.written(o)&&(Te=!0,mo(o.parent)&&o.parent.left===o&&["value","nodeValue","textContent"].
includes(p.name??"")?$e(ni(o.parent)):b.customPropertyWrites="unknown"),p&&Ei(p.receiver)){if(j.getTypeAtLocation(o).flags&(t.default.TypeFlags.Any|t.default.TypeFlags.
Unknown)&&(Te=!0,b.customPropertyWrites="unknown"),N.written(o)){let v=ge(p.receiver)&&p.name!==void 0,y=Se(p.receiver)&&p.name==="style";!v&&!y&&(Te=!0),Ae(p.receiver,
["Attr"])&&(Te=!0,kn(p.receiver)||(b.customPropertyWrites="unknown"))}let g=t.default.isCallExpression(o.parent)&&o.parent.expression===o,m=j.getTypeAtLocation(
o);m.getCallSignatures().length&&!Pn.has(p.name??"")&&!Di.has(p.name??"")&&(Te=!0,Ae(p.receiver,["CSSStyleSheet","CSSGroupingRule","CSSStyleRule","CSSKeyframesR\
ule","CSSKeyframeRule","NamedNodeMap","Attr"])&&(b.customPropertyWrites="unknown")),!g&&m.getCallSignatures().length&&Di.has(p.name??"")&&(b.customPropertyWrites=
"unknown")}if((t.default.isPropertyAccessExpression(o)||t.default.isElementAccessExpression(o)||t.default.isCallExpression(o)||t.default.isNewExpression(o)||t.default.
isIdentifier(o)&&!(t.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((t.default.isVariableDeclaration(o.parent)||t.default.isParameter(o.parent)||
t.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&Ei(o)){let g=o;for(;(t.default.isParenthesizedExpression(g.parent)||t.default.isAsExpression(g.
parent)||t.default.isNonNullExpression(g.parent))&&g.parent.expression===g;)g=g.parent;let m=g.parent,v=(t.default.isPropertyAccessExpression(m)||t.default.isElementAccessExpression(
m))&&m.expression===g,y=t.default.isCallExpression(m)&&m.arguments.includes(g)&&(()=>{let E=le(m.expression,j),w=N.symbol(m.expression);return E&&Pn.has(E.name??
"")&&Ae(E.receiver)||!!w&&Pn.has(w.name)&&!!w.declarations?.some(k=>D.default.basename(k.getSourceFile().fileName)==="lib.dom.d.ts")})(),x=t.default.isCallExpression(
m)&&m.arguments[0]===g&&ge(g)&&!!Tt(m);!v&&!y&&!x&&!Pi(g)&&(Te=!0,b.customPropertyWrites="unknown")}if(p){let g=!!(j.getTypeAtLocation(p.receiver).flags&(t.default.
TypeFlags.Any|t.default.TypeFlags.Unknown)),m=p.name,v=ge(p.receiver),y=Ke(p.receiver),x=Se(p.receiver);if(m&&(["setProperty","removeProperty"].includes(m)&&(v||
g)||["setStyle","removeStyle"].includes(m)&&(y||g)||["setAttribute","removeAttribute","setAttributeNS","removeAttributeNS","setAttributeNode","setAttributeNodeN\
S","removeAttributeNode","toggleAttribute"].includes(m)&&(x||y||g))&&!(t.default.isCallExpression(o.parent)&&o.parent.expression===o)&&(b.customPropertyWrites="\
unknown"),v&&m===void 0&&(b.customPropertyWrites="unknown"),v){let w=p.receiver.parent;(!(t.default.isPropertyAccessExpression(w)||t.default.isElementAccessExpression(
w))||w.expression!==p.receiver)&&(b.customPropertyWrites="unknown")}}if((t.default.isPropertyAccessExpression(o)||t.default.isElementAccessExpression(o)||t.default.
isIdentifier(o)&&!(t.default.isPropertyAccessExpression(o.parent)&&o.parent.name===o)&&!((t.default.isVariableDeclaration(o.parent)||t.default.isParameter(o.parent)||
t.default.isPropertyDeclaration(o.parent))&&o.parent.name===o))&&ge(o)){let g=o;for(;(t.default.isParenthesizedExpression(g.parent)||t.default.isAsExpression(g.
parent)||t.default.isNonNullExpression(g.parent))&&g.parent.expression===g;)g=g.parent;let m=g.parent;!((t.default.isPropertyAccessExpression(m)||t.default.isElementAccessExpression(
m))&&m.expression===g)&&!(t.default.isCallExpression(m)&&m.arguments[0]===g&&Tt(m))&&!Pi(g)&&(b.customPropertyWrites="unknown")}if(t.default.isCallExpression(o)){
let g=le(o.expression,j);if(g){let m=g.name,v=g.receiver;Ae(v)&&j.getTypeAtLocation(o).flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown)&&(Te=!0,b.customPropertyWrites=
"unknown");let y=!!(j.getTypeAtLocation(v).flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown));if(m&&["setProperty","removeProperty"].includes(m)&&(ge(
v)||y)&&Dt(N.evaluate(o.arguments[0]),m==="setProperty"&&ge(v)?N.evaluate(o.arguments[1]):void 0),m&&["setStyle","removeStyle"].includes(m)&&(Ke(v)||y)&&Dt(N.evaluate(
o.arguments[1]),m==="setStyle"&&Ke(v)?N.evaluate(o.arguments[2]):void 0),m&&["setAttribute","removeAttribute"].includes(m)&&(Se(v)||Ke(v)||y)){let x=N.evaluate(
o.arguments[Ke(v)?1:0]);x.dynamic?b.customPropertyWrites="unknown":ae(x).includes("style")&&(m==="removeAttribute"?ot=!0:Se(v)||Ke(v)?$e(N.evaluate(o.arguments[Ke(
v)?2:1])):b.customPropertyWrites="unknown")}if(m&&["setAttributeNS","removeAttributeNS","toggleAttribute"].includes(m)&&(Se(v)||y)){let x=N.evaluate(o.arguments[m===
"toggleAttribute"?0:1]);x.dynamic?b.customPropertyWrites="unknown":ae(x).includes("style")&&(m==="setAttributeNS"?Se(v)?$e(N.evaluate(o.arguments[2])):b.customPropertyWrites=
"unknown":ot=!0)}if(m&&["setAttributeNode","setAttributeNodeNS","removeAttributeNode"].includes(m)&&(Se(v)||y)&&(m==="removeAttributeNode"?ot=!0:b.customPropertyWrites=
"unknown"),m&&["insertRule","replaceSync","replace"].includes(m)&&Ae(v)&&(Te=!0,b.customPropertyWrites="unknown",Li(N.evaluate(o.arguments[0]))),m&&Ae(v,["Named\
NodeMap"])&&["removeNamedItem","removeNamedItemNS","setNamedItem","setNamedItemNS"].includes(m)&&(Te=!0,m.startsWith("remove")?ot=!0:b.customPropertyWrites="unk\
nown"),m==="assign"&&$t(v)&&o.arguments[0]&&Ae(o.arguments[0],["Attr","NamedNodeMap","CSSStyleSheet","CSSStyleRule"])&&(Te=!0,b.customPropertyWrites="unknown"),
m==="assign"&&$t(v)&&o.arguments[0]&&Se(o.arguments[0])){N.nativeIntact("Object")||(b.customPropertyWrites="unknown");for(let x of o.arguments.slice(1)){if(!t.default.
isObjectLiteralExpression(x)){b.customPropertyWrites="unknown";continue}for(let E of x.properties){if(!t.default.isPropertyAssignment(E)){b.customPropertyWrites=
"unknown";continue}let w=t.default.isComputedPropertyName(E.name)?ke(E.name.expression,j):ie(E.name);w===void 0?b.customPropertyWrites="unknown":w==="style"&&$e(
N.evaluate(E.initializer))}}}if(m==="assign"&&$t(v)&&o.arguments[0]&&ge(o.arguments[0])){let x=Tt(o);if(!x)b.customPropertyWrites="unknown";else for(let E of x)
if(E.name==="cssText")$e(N.evaluate(E.value));else if(E.name.startsWith("--")){Pt(E.name);let w=N.evaluate(E.value);w.fragments||Qe.set(E.name,[...Qe.get(E.name)??
[],...ae(w)])}}}}t.default.isDeleteExpression(o)&&t.default.isElementAccessExpression(o.expression)&&ge(o.expression.expression)&&Dt(N.evaluate(o.expression.argumentExpression));
let d=ii(o);if(d){let g=d.target,m=d.value,v=le(g,j);v&&ge(v.receiver)&&v.name?.startsWith("--")&&Dt({values:[v.name],dynamic:!1},m()),v?.name==="style"&&Se(v.receiver)&&
$e(m()),v?.name==="cssText"&&ge(v.receiver)&&$e(m()),t.default.isPropertyAccessExpression(g)&&g.name.text==="cssText"&&(ge(g.expression)||j.getTypeAtLocation(g.
expression).flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown))&&$e(m()),t.default.isElementAccessExpression(g)&&ge(g.expression)&&Dt(N.evaluate(g.argumentExpression))}
t.default.forEachChild(o,s)};var Oo=s;if(!e.endsWith(".ts"))continue;let n=Ce.getSourceFile(e);n&&s(n)}let Ni=new Set,Nt=!1;function It(e,n=new Map,s,o=!1){let p=(0,Q.parseTemplate)(
e,"custom-property-write-coverage");for(let x of p.styles)Ni.add(x);if((p.styleUrls.length||/<link\b[^>]*\bstylesheet\b/i.test(e))&&(Nt=!0),p.errors?.length){b.
customPropertyWrites="unknown";return}let d=new Set,g=s&&ze(s,j),m=g&&Me(g.expression,N),v=s?gi(s,m):void 0;!o&&v?.incompleteModule&&(Te=!0,b.customPropertyWrites=
"unknown");function y(x,E=[],w=!1){if(!x||typeof x!="object"||d.has(x))return;d.add(x);let k=Ct(),T=new Map,V=!1,L=!1,z=!1,_=!1,q=typeof x.name=="string"&&x.name!==
"ng-container"&&x.name!=="ng-template",W=new Set;typeof x.name=="string"&&W.add(x.name);let Y=(I,P)=>{Pt(I,s,o),rt(T,I,P)},K=I=>{(I.dynamic||I.values.some(P=>typeof P!=
"string"))&&(V=!0,b.customPropertyWrites="unknown");for(let P of ae(I))try{Xe.default.parse(P).walkDecls(H=>{H.prop.startsWith("--")&&Y(H.prop,{values:[H.value],
dynamic:!1})})}catch{V=!0,b.customPropertyWrites="unknown"}};for(let I of q?x.attributes??[]:[]){if(I.name==="style"&&K({values:[I.value],dynamic:!1}),I.name===
"class")for(let P of I.value.split(/\s+/).filter(Boolean))W.add("."+P);I.name==="id"&&W.add("#"+I.value)}for(let I of q?x.inputs??[]:[]){if(I.type===2?An(k,"cla\
ss."+I.name,Ne(I.value,n)):["class","ngClass","id"].includes(I.name)&&An(k,I.name,Ne(I.value,n),ho.get((I.value.ast??I.value).constructor)==="LiteralMap"),I.type===
3&&I.name.startsWith("--")){let P=Ne(I.value,n);Y(I.name.replace(/^--%NS%/,"--"),{...P,values:P.values.map(H=>typeof H=="number"&&I.unit?`${H}${I.unit}`:H)})}else if(I.
name==="style")V=!0,b.customPropertyWrites="unknown",K(Ne(I.value,n));else if(I.name==="ngStyle"){V=!0,b.customPropertyWrites="unknown";let P=Ne(I.value,n);(P.dynamic||
!P.values.length||P.values.some(H=>!H||typeof H!="object"||Array.isArray(H)))&&(V=!0,b.customPropertyWrites="unknown");for(let H of P.values)if(H&&typeof H=="ob\
ject"&&!Array.isArray(H))for(let[Re,Le]of Object.entries(H))Re.startsWith("--")&&Y(Re,gt(Le))}(I.name==="class"||I.name==="ngClass"||I.type===2)&&(z=!0),I.name===
"id"&&(_=!0),L=z||_}let U={selectors:W,values:T,uncertainStyles:V,uncertainClasses:L,unknownClassNames:z,unknownId:_,ancestors:E,bindings:k,hostDetached:w};if(s){
if(o){Lt(qe(s),k);let I=st.get(s)??new Map;for(let[P,H]of T)rt(I,P,H);st.set(s,I)}else if(q){let I=kt.get(s)??[];I.push(U),kt.set(s,I)}}if(!o&&s&&x.attributes&&
x.inputs){let I=[...Fi(x,v).matches];I.some(H=>H.ownership==="application"&&H.inspection==="outside")&&(Te=!0,b.customPropertyWrites="unknown",U.uncertainStyles=
U.uncertainClasses=U.unknownClassNames=U.unknownId=!0);let P=I.filter(H=>H.node&&v?.declarations.has(H)&&!(H.ownership==="application"&&H.inspection==="outside"));
q&&P.length&&Ci.push({owner:s,subject:U,matches:P,values:T,selectors:W,state:k})}let R=x.tagName==="ng-template"?[]:q?[...E,U]:E,te=w||x.tagName==="ng-template";
for(let I of["children","branches","cases","nodes"])if(Array.isArray(x[I]))for(let P of x[I])y(P,R,te);for(let I of["empty","placeholder","loading","error"])x[I]&&
y(x[I],R,te)}for(let x of p.nodes)y(x)}let Dn=new Map,Ii=new Set,Zt=new Set,Mo=(e,n)=>{try{(n?zn.default.parse(e):Xe.default.parse(e)).walkAtRules("property",s=>{
Zt.add(s.params.trim())})}catch{}},Jt=!1,Vi=(e,n=!1,s=!1)=>{if(s&&Ii.add(e),Dn.has(e))return;let o=[];try{let p=n?zn.default.parse(e):Xe.default.parse(e);n&&p.walkAtRules(
d=>{/^(mixin|include|extend|function|if|else|for|each|while|use|forward|import)$/.test(d.name)&&(Jt=!0)}),p.walkDecls(d=>{if(!d.prop.startsWith("--"))return;/\$|#\{/.
test(d.prop)&&(Jt=!0);let g=d.parent?.type==="rule"?d.parent.selector:void 0,m=!0;for(let y=d.parent?.parent;y&&y.type!=="root";y=y.parent)(y.type!=="atrule"||!/^(media|container|supports|layer)$/.
test(y.name))&&(m=!1);let v=m?g?.split(",").map(y=>y.trim()).filter(y=>/^(?:[a-z][\w-]*)?(?:[.#][\w-]+)*$/.test(y)&&!!y)??[]:[];v.length||o.push({name:d.prop});
for(let y of v)o.push({name:d.prop,value:d.value,selector:y})}),p.walkAtRules("property",d=>{o.push({name:d.params.trim()}),Zt.add(d.params.trim())})}catch{Jt=!0}
Dn.set(e,o)},Xt=new Set,ut=new Set,lt=new Set,Vt=new Set;for(let[e,n]of u){if(!e.endsWith(".ts"))continue;let s=Ce.getSourceFile(e);if(s)for(let o of ht(s)){let p=ze(
o,j);if(!p)continue;Ht.add(o);let d=(E,w)=>{Pt(E,o,!0);let k=st.get(o)??new Map;rt(k,E,w),st.set(o,k)};for(let E of o.members)for(let w of et(E)){if(!t.default.
isCallExpression(w.expression))continue;let k=we(w.expression.expression,s,j);if(k!=="HostBinding"){if(!k&&j.getTypeAtLocation(w.expression.expression).flags&(t.default.
TypeFlags.Any|t.default.TypeFlags.Unknown)){b.customPropertyWrites="unknown";let q=qe(o);q.classesUnknown=q.idUnknown=!0}continue}let T=oi(w.expression,E);if(T.
dynamic){b.customPropertyWrites="unknown";let q=qe(o);q.classesUnknown=q.idUnknown=!0}let V=t.default.isPropertyDeclaration(E)?N.declarationValue(E):{values:[],
dynamic:!0},L=[...new Set(ae(T))],z=qe(o),_=[];for(let q of L){let W=q,Y=L.length>1?Ct():z;if(An(Y,W,V),_.push(Y),W.startsWith("style.--")){let[K,U]=W.slice(6).
split(".");d(K,{...V,dynamic:V.dynamic||T.dynamic||L.length>1,values:V.values.map(R=>typeof R=="number"&&U?`${R}${U}`:R)})}else if(W==="style"){b.customPropertyWrites=
"unknown";for(let K of ae(V))try{Xe.default.parse(K).walkDecls(U=>{U.prop.startsWith("--")&&d(U.prop,{values:[U.value],dynamic:!1})})}catch{b.customPropertyWrites=
"unknown"}}}L.length>1&&_.some(q=>q.selectors.size||q.classesUnknown||q.idUnknown)&&(z.keyAlternatives??=[]).push(_)}let g=Me(p.expression,N);if(!g){b.customPropertyWrites=
"unknown";continue}let m=new Map;for(let E of o.members){let w=ie(E.name);w&&t.default.isPropertyDeclaration(E)&&E.initializer?m.set(w,E.initializer):w&&t.default.
isMethodDeclaration(E)&&t.default.isIdentifier(E.name)&&m.set(w,E.name)}let v=g.get("template");if(v){let E=N.evaluate(v);E.dynamic&&(b.customPropertyWrites="un\
known");for(let w of ae(E))It(w,m,o)}let y=g.get("templateUrl");if(y){let E=N.evaluate(y);E.dynamic&&(b.customPropertyWrites="unknown");for(let w of ae(E)){let k=await wn(
e,w);k?(Ai.add(k.file),It(k.text,m,o)):b.customPropertyWrites="unknown"}}let x=g.get("host");if(x){let E=N.evaluate(x);if(E.dynamic){b.customPropertyWrites="unk\
nown";let w=qe(o);w.classesUnknown=w.idUnknown=!0}for(let w of E.values)if(w&&typeof w=="object"&&!Array.isArray(w))for(let[k,T]of Object.entries(w)){if((k==="c\
lass"||k==="id")&&typeof T!="string"){let V=qe(o);k==="class"?V.classesUnknown=!0:V.idUnknown=!0}if((k==="class"||k==="id")&&typeof T=="string"){let V=Yt.get(o)??
new Set;if(k==="class")for(let L of T.split(/\s+/).filter(Boolean))V.add("."+L);else T&&V.add("#"+T);Yt.set(o,V)}k==="style"&&It(`<div style="${String(T).replaceAll(
"&","&amp;").replaceAll('"',"&quot;")}"></div>`,m,o,!0),/^\[(?:attr\.)?(?:style|ngStyle|class|ngClass|id)(?:\.|\])/.test(k)&&typeof T=="string"&&It(`<div ${k}="${T.
replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,m,o,!0)}}}}for(let[e,n]of u)e.endsWith(".html")&&!Ai.has(e)&&It(n);for(let e of Ci){let n=new Map;for(let o of e.
matches)for(let p of Yt.get(o.node)??[])e.selectors.add(p);for(let o of e.matches)if(o.kind==="directive")for(let[p,d]of st.get(o.node)??[])rt(n,p,{...d,dynamic:!0,
classDomain:void 0});let s=Ct();Lt(s,e.state);for(let o of e.matches)Lt(s,qe(o.node));Object.assign(e.state,s);for(let o of e.matches){let p=new Map;for(let[g,m]of e.
values)rt(p,g,{...m,dynamic:!0,classDomain:void 0});for(let[g,m]of n)rt(p,g,m);let d=at.get(o.node)??[];d.push({id:{},values:p,selectors:new Set(e.selectors),state:s,
parent:e.owner,subject:e.subject}),at.set(o.node,d)}n.size&&Ln.set(e.values,n)}if(ot)for(let e of Cn)Qt.add(e);let Ri=e=>!!e&&!e.dynamic&&e.values.length>0&&fe(
e.values).every(n=>(typeof n=="string"||typeof n=="number")&&!!String(n).trim()&&!/^(initial|inherit|unset|revert|revert-layer)$/i.test(String(n).trim())),ct=e=>De(
e).filter(n=>typeof n=="string"||typeof n=="number").map(String),Rt=e=>e?fe(e.values).filter(n=>typeof n=="string"||typeof n=="number").map(String).filter(n=>!e.
fragments||ct(e).includes(n)||!yo.test(n)):[];for(let e of Ht){let n=[],s={selectors:[":host"],host:!0};for(let[d,g]of st.get(e)??[])n.push({name:d,selector:":h\
ost",origin:s,values:Rt(g),fragments:g.fragments,wholeValues:ct(g),complete:!Te&&Ri(g)&&!(at.get(e)??[]).some(m=>m.values.has(d))&&!Qt.has(d)&&[...Gt.get(d)??[]].
every(m=>m===e)});let o=kt.get(e)??[],p=new Set(o.flatMap(d=>[...d.selectors]));for(let d of p){let g=o.filter(v=>v.selectors.has(d)||v.uncertainClasses&&(d.startsWith(
".")||d.startsWith("#"))),m=new Set(g.flatMap(v=>[...v.values.keys()]));for(let v of m){let y=!Te&&g.length>0&&g.every(x=>!x.uncertainStyles&&!x.uncertainClasses&&
Ri(x.values.get(v)))&&!Qt.has(v)&&!Gt.get(v)?.size;for(let x of g){let E=x.values.get(v);n.push({name:v,selector:d,values:Rt(E),complete:y,fragments:E?.fragments,
wholeValues:E?ct(E):[],subjectSelectors:[...x.selectors],partialSubject:!0,subjectClassesUnknown:x.unknownClassNames,subjectIdUnknown:x.unknownId,subjectId:x.values,
origin:{subjectId:x.values,selectors:[...x.selectors]}})}}}for(let d of o)for(let g of d.ancestors)for(let[m,v]of[...g.values,...Ln.get(g.values)??[]])for(let y of d.
selectors)n.push({name:m,selector:y,values:Rt(v),fragments:v.fragments,wholeValues:ct(v),complete:!1,subjectSelectors:[...d.selectors],partialSubject:!0,subjectClassesUnknown:d.
unknownClassNames,subjectIdUnknown:d.unknownId,subjectId:d.values,inherited:!0,origin:{subjectId:g.values,selectors:[...g.selectors]}});for(let d of o)for(let[g,
m]of Ln.get(d.values)??[])for(let v of d.selectors)n.push({name:g,selector:v,values:Rt(m),fragments:m.fragments,wholeValues:ct(m),complete:!1,subjectSelectors:[
...d.selectors],subjectId:d.values,origin:{subjectId:d.values,selectors:[...d.selectors]}});Ti.set(e,n)}for(let[e,n]of u){if(!e.endsWith(".ts"))continue;let s=Ce.
getSourceFile(e);if(s)for(let o of ht(s)){let p=ze(o,j);if(p?.kind!=="component")continue;let d=Me(p.expression,N),g=En(d?.get("encapsulation"));(g==="scoped"||
g==="shadow")&&Xt.add(o),g!=="unknown"&&ut.add(o),g==="shadow"&&lt.add(o),g==="unknown"&&Vt.add(o),g==="unknown"&&me(e,n,d.get("encapsulation").getStart(),"Angu\
lar style encapsulation cannot be resolved; its class approvals remain component-local.");let m=new Set;zt.set(o,m);let v=[];Fn.set(o,v);let y=(E,w=!1)=>{v.push(
{css:E,scss:w}),Mo(E,w),g==="global"&&Vi(E,w,!0);for(let k of(0,se.collectLocalClasses)(E,w))m.add(k),g==="global"&&je.add(k)},x=d?.get("styles");if(oe&&x&&N.evaluate(
x).dynamic&&(Nt=!0),x)for(let E of Ye(x))!$(a,E.expression.getSourceFile().fileName)&&await xn(E.expression.getSourceFile().fileName)&&y(E.value);for(let E of["\
styleUrl","styleUrls"]){let w=d?.get(E);if(w){oe&&N.evaluate(w).dynamic&&(Nt=!0);for(let k of ae(N.evaluate(w))){let T=await wn(e,k);if(!T){Nt=!0;continue}Si.set(
T.file,T.text),(g==="global"?Sn:bn).add(T.file),y(T.text,T.file.endsWith(".scss"))}}}}}for(let[e,n]of u)if(/\.(css|scss)$/.test(e)&&(!bn.has(e)||Sn.has(e))){Vi(
n,e.endsWith(".scss"));for(let s of(0,se.collectLocalClasses)(n,e.endsWith(".scss")))je.add(s)}for(let e of Sn)for(let n of(0,se.collectLocalClasses)(Si.get(e),
e.endsWith(".scss")))je.add(n);for(let e of zt.values())for(let n of je)e.add(n);let en=oe&&D.default.resolve(r,oe.sourceRoot),Nn=oe&&en!==void 0?co(oe,new Map(
[...u].filter(([e])=>/\.(css|scss)$/.test(e)).map(([e,n])=>[Ze(r,e),n])),[...Ni,...[...Fn.values()].flatMap(e=>e.map(n=>n.css))],b.customPropertyWrites,Zt,!Nt&&
i.source_roots.some(e=>$(D.default.resolve(r,e),en))):void 0,Mi=new Map,Oi=new Map,ji=(e,n)=>{if(!e.parent)return!0;if(!(e.subject?.hostDetached||Vt.has(e.parent)))
return lt.has(e.parent)?n:(n?Oi:Mi).get(e.parent)};for(let e of[!1,!0]){let n=e?Oi:Mi,s=!0;for(;s;){s=!1;for(let o of Ht){if(n.has(o))continue;let p=(at.get(o)??
[]).map(g=>ji(g,e)),d=p.every(g=>g===!0)?!0:p.every(g=>g===!1)?!1:void 0;d!==void 0&&(n.set(o,d),s=!0)}}}let Bi=new Set,Wi=new WeakMap,tn=(e,n,s)=>{if(n.keyAlternatives?.
length){let v=Wi.get(n.selectors);if(v)return v.flatMap(x=>tn(e,x,s));let y=[{...n,keyAlternatives:void 0}];for(let x of n.keyAlternatives){let E=[],w=!1;for(let k of y)
for(let T of x){if(E.length>=128){w=!0;continue}let V=Ct();Lt(V,k),Lt(V,T),V.keyBranch={},E.push(V)}if(y=E,w&&(b.customPropertyWrites="unknown",!Bi.has(s))){let k=s.
getSourceFile();me(k.fileName,k.text,s.getStart(),"HostBinding selector alternatives exceed 128; bounded candidates were inspected and coverage remains unknown."),
Bi.add(s)}}return Wi.set(n.selectors,y),y.flatMap(x=>tn(e,x,s))}let o=[...e],p=new Set([...o,...n.selectors]),d=o.filter(v=>v.startsWith(".")),g=n.classAlternatives?.
map(v=>({classes:new Set([...v,...d]),identity:v})),m=[...p].filter(v=>v.startsWith("#"));return(g?.length?g:[void 0]).flatMap(v=>(m.length>1?m:[void 0]).map(y=>{
let x=[...p].filter(w=>(!v||!w.startsWith(".")||v.classes.has(w))&&(!y||!w.startsWith("#")||w===y)),E=new Set([...n.optional].filter(w=>x.includes(w)));if([...E].
some(w=>w.startsWith(".")))for(let w of x)w.startsWith(".")&&E.add(w);if([...E].some(w=>w.startsWith("#")))for(let w of x)w.startsWith("#")&&E.add(w);return{selectors:x,
subjectClassesUnknown:n.classesUnknown,subjectIdUnknown:n.idUnknown,subjectOptionalSelectors:[...E],classBranch:v?.identity,idBranch:y,keyBranch:n.keyBranch}}))},
dt=new Map;function Ui(e,n=[]){let s=dt.get(e);if(s)return s;let o=new Set(Yt.get(e)),p=at.get(e),d=(yi.get(e)??[new Q.CssSelector]).map(y=>{let x=new Set;y.element&&
x.add(y.element);for(let E of y.classNames)x.add("."+E);for(let E=0;E<y.attrs.length;E+=2)y.attrs[E]==="id"&&y.attrs[E+1]&&x.add("#"+y.attrs[E+1]);return{id:{owner:e,
selector:y},values:new Map,selectors:x,state:qe(e)}}),g=128,v=(p?.length?p.every(y=>y.parent===e)?[...d,...p]:p:d).flatMap(y=>{let x=tn([...o,...y.selectors],y.
state,e),E=Math.min(32,Math.floor(g/x.length)),w=y.parent&&y.subject&&n.length<8&&![...n,e].includes(y.parent),k=w?Ui(y.parent,[...n,e]):[],T=k.filter(L=>L.depth<
8).slice(0,E),V=!!y.parent&&(!w||T.length<k.length);return g=Math.max(0,g-T.length*x.length),(T.length?T:[void 0]).flatMap(L=>x.map(z=>{let _=L||x.length>1?{application:y.
id,parent:L?.id,variant:z}:y.id,q=W=>y.subject?.hostDetached||y.parent&&Vt.has(y.parent)?void 0:y.parent&&lt.has(y.parent)?W:L?W?L.facts.sharedStyles:L.facts.documentStyles:
ji(y,W);return{id:_,owner:e,depth:L?L.depth+1:0,values:y.values,facts:{...z,applicationId:_,host:!0,selectors:[":host",...z.selectors],documentStyles:q(!1),sharedStyles:q(
!0),untrackedSupply:V||!y.subject?.hostDetached&&L?.facts.untrackedSupply},parent:L&&y.subject?{context:L,subject:y.subject}:void 0}}))});return dt.set(e,v),v}for(let e of Ht)
Ui(e);let Ki=(e,n)=>{let s=e.match(/^[a-z][\w-]*|[.#][\w-]+/g)??[];return new Set(s.filter(o=>o.startsWith("#"))).size<=1&&s.length>0&&s.every(o=>n.selectors.includes(
o)||o.startsWith(".")&&n.subjectClassesUnknown||o.startsWith("#")&&n.subjectIdUnknown)},zi=new Map;function In(e){let n=zi.get(e);if(n)return n;let s=new Map;for(let o of kt.
get(e.owner)??[]){let p=tn(o.selectors,o.bindings,e.owner);s.set(o.values,p.map(d=>({...d,applicationId:e.id,hostDetached:o.hostDetached,documentStyles:o.hostDetached||
Vt.has(e.owner)?void 0:lt.has(e.owner)?!1:e.facts.documentStyles,sharedStyles:o.hostDetached||Vt.has(e.owner)?void 0:lt.has(e.owner)?!0:e.facts.sharedStyles,subjectId:p.
length>1?{node:o.values,variant:d}:o.values})))}for(let o of kt.get(e.owner)??[]){let p=o.ancestors.flatMap(d=>s.get(d.values)??[]);for(let d of s.get(o.values)??
[])d.nativeAncestors=p}return zi.set(e,s),s}let qi=new Map,$i=e=>{if(!e.parent)return[];let{context:n,subject:s}=e.parent;return(In(n).get(s.values)??[]).filter(
o=>o.keyBranch===e.facts.keyBranch&&(!o.classBranch||!e.facts.classBranch||o.classBranch===e.facts.classBranch)&&(!o.idBranch||!e.facts.idBranch||o.idBranch===e.
facts.idBranch))},Vn=e=>{let n=qi.get(e);return n||(n=nn("",e.owner,Xt.has(e.owner),[e]),qi.set(e,n)),n},Rn=new Map,Hi=new Map,Gi=new Map;for(let e of dt.values())
for(let n of e)if(n.parent){let{context:s}=n.parent,o;if(n.facts.supply=p=>(o||(o=$i(n).map(g=>(0,se.customPropertyResolver)(Vn(s),g,"incoming"))),{complete:!1,
candidates:o.map(g=>g(p)).flatMap(g=>g.candidates)}),ut.has(n.owner))for(let p of $i(n)){if(p.sharedStyles!==!0)continue;let d=Rn.get(p)??[];d.push(n),Rn.set(p,
d),p.sameHost=g=>({complete:!1,candidates:d.flatMap(m=>{let v=Hi.get(m);return v||(v=(0,se.customPropertyResolver)(Vn(m),m.facts,"own"),Hi.set(m,v)),v(g).candidates})})}}
for(let[e,n]of at)if(ut.has(e)){for(let s of n)if(s.parent&&s.subject)for(let o of dt.get(s.parent)??[])for(let p of In(o).get(s.subject.values)??[])Rn.get(p)?.
some(d=>d.owner===e)||(p.untrackedSupply=!0)}function nn(e,n,s=!1,o){let p=[...Dn].filter(([L])=>L!==e).flatMap(([L,z])=>z.map(_=>({..._,shared:Ii.has(L)}))),d=new Set(
p.map(L=>L.name)),g=Jt||b.customPropertyWrites==="unknown"?"unknown":new Set([...b.customPropertyWrites??[],...d]),m=[],v=[],y=[],x=new Set,E=new Map,w=!n||!s&&
ut.has(n),k=o??(n&&!w?dt.get(n)??[]:[...dt.values()].flat()),T=(L,z)=>!!n&&z.owner===n||(n?L.sharedStyles:L.documentStyles)===!0;for(let L of k){let z=L.id,_=L.
facts,q=In(L),W=T(_,L);if(!W&&![...q.values()].some(K=>K.some(U=>T(U,L))))continue;v.push(_),W&&(!n||L.owner===n)&&x.add(_);let Y=s?{applicationId:z,host:!0,selectors:[
":host"]}:_;for(let K of Ti.get(L.owner)??[]){let U=K.subjectId?q.get(K.subjectId)??[void 0]:[void 0];for(let R of U){if(R?!T(R,L):!W)continue;let te=K.origin?.
host?[Y]:K.origin?.subjectId===K.subjectId&&R?[R]:K.origin?.subjectId?q.get(K.origin.subjectId)??[K.origin]:[K.origin];for(let I of te)m.push({...K,applicationId:z,
subjectId:R?.subjectId??K.subjectId,subjectSelectors:R?.selectors??K.subjectSelectors,subjectClassesUnknown:R?.subjectClassesUnknown??K.subjectClassesUnknown,subjectIdUnknown:R?.
subjectIdUnknown??K.subjectIdUnknown,subjectOptionalSelectors:R?.subjectOptionalSelectors??K.subjectOptionalSelectors,complete:K.complete&&!d.has(K.name)&&(!R||
!R.subjectClassesUnknown&&!R.subjectIdUnknown&&!R.subjectOptionalSelectors?.length),origin:I?{...I,applicationId:z}:void 0})}}if(W)for(let[K,U]of L.values)m.push(
{name:K,selector:":host",applicationId:z,origin:Y,incomingHost:!0,values:Rt(U),fragments:U.fragments,wholeValues:ct(U),complete:!1});for(let K of q.values())for(let U of K)
if(T(U,L)){y.push(U),L.owner!==n&&!U.hostDetached&&ut.has(L.owner)&&E.set(U,R=>{let te=Gi.get(L);return te||(te=(0,se.customPropertyResolver)(Vn(L),L.facts),Gi.
set(L,te)),te(R)});for(let R of p)if((R.shared?U.sharedStyles:U.documentStyles)===!0&&R.selector&&R.value!==void 0&&Ki(R.selector,U))for(let te of U.selectors)m.
push({name:R.name,selector:te,values:[R.value],applicationId:z,complete:!1,subjectSelectors:U.selectors,subjectClassesUnknown:U.subjectClassesUnknown,subjectIdUnknown:U.
subjectIdUnknown,subjectOptionalSelectors:U.subjectOptionalSelectors,subjectId:U.subjectId,origin:U})}if(W)for(let K of p)(K.shared?_.sharedStyles:_.documentStyles)===
!0&&K.selector&&K.value!==void 0&&Ki(K.selector,_)&&m.push({name:K.name,selector:":host",applicationId:z,origin:Y,values:[K.value],complete:!1})}if(!n)for(let L of p)
L.selector&&L.value!==void 0&&m.push({name:L.name,selector:L.selector,values:[L.value],complete:!1});let V=en&&n&&$(en,n.getSourceFile().fileName)&&ut.has(n)&&!lt.
has(n);return{...b,documentProperties:V?Nn?.lookup:void 0,customPropertyWrites:g,customPropertyValues:n?Qe:b.customPropertyValues,registeredCustomProperties:Zt,
scopedCustomProperties:m,componentStyles:s,hostSubjects:v,hostConsumers:x,nativeSubjects:y,hostInheritance:E,siblingStyles:n?Fn.get(n)?.filter(L=>L.css!==e):void 0}}
for(let[e,n]of[...u]){let o=function(y,x,E,w=je){let k=N.evaluate(x),T=ae(k),V=A(e,n,y.getStart());for(let L of T)L==="style"?pe(N.evaluate(E),"css","style",V,"",
b,w):L==="class"?pe(N.evaluate(E),"class","class",V,"",b,w):["fill","stroke","stroke-width","opacity","font-size","font-family","font-weight","color","width","h\
eight"].includes(L)&&pe(N.evaluate(E),"style",L,V);k.dynamic&&me(e,n,y.getStart(),"Dynamic DOM attribute name may write class/style/presentation values and requ\
ires manual review.")},p=function(y){return t.default.isPropertyAccessExpression(y)&&y.name.text==="style"&&!!(j.getTypeAtLocation(y).flags&(t.default.TypeFlags.
Any|t.default.TypeFlags.Unknown))},d=function(y,x,E){Ae(x,["Animation","CSSAnimation","CSSTransition"])&&(E&&j.getTypeAtLocation(E).flags&(t.default.TypeFlags.Null|
t.default.TypeFlags.Undefined)||(c++,C(Pe(A(e,n,y.getStart()),"unresolved","warning","Review how DOM animation completion is used. The callback or following cod\
e may only update presentation.","Verify save and approval outcomes independently of animation completion, cancellation and reduced motion."))))},g=function(y,x,E){
let w=le(Bt(x),j);w?.name==="finished"&&d(y,w.receiver,E)},m=function(y,x=je){if(t.default.isClassDeclaration(y)&&(x=zt.get(y)??je),t.default.isAwaitExpression(
y)&&g(y,y.expression),t.default.isBinaryExpression(y)&&y.operatorToken.kind===t.default.SyntaxKind.EqualsToken){let w=le(y.left,j);w?.name==="onfinish"&&d(y,w.receiver,
y.right)}let E=ii(y);if(E){let w=E.target,k=E.value;if(ge(w))pe(k(),"css","style",A(e,n,y.getStart()));else if(t.default.isPropertyAccessExpression(w)&&ge(w.expression))
pe(k(),w.name.text==="cssText"?"css":"style",w.name.text.replace(/[A-Z]/g,T=>"-"+T.toLowerCase()),A(e,n,y.getStart()));else if(t.default.isElementAccessExpression(
w)&&ge(w.expression)){let T=N.evaluate(w.argumentExpression),V=ae(T);for(let L of new Set(V))pe(k(),L==="cssText"?"css":"style",L,A(e,n,y.getStart()));(T.dynamic||
!V.length)&&me(e,n,y.getStart(),"Dynamic DOM style property cannot be fully resolved; known names were inspected.")}else(t.default.isPropertyAccessExpression(w)||
t.default.isElementAccessExpression(w))&&p(w.expression)&&me(e,n,y.getStart(),"DOM style target type is unavailable; this style assignment requires manual revie\
w.")}if(t.default.isCallExpression(y)&&le(y.expression,j)){let w=le(y.expression,j),k=w.receiver,T=w.name;if(T==="then"&&y.arguments[0]&&g(y,k,y.arguments[0]),T===
"addEventListener"&&y.arguments[0]&&y.arguments[1]&&ke(y.arguments[0],j)==="finish"&&d(y,k,y.arguments[1]),T==="animate"&&y.arguments[1]&&Se(k)){let z=j.getResolvedSignature(
y)?.declaration?.getSourceFile().fileName;(!z||D.default.basename(z)==="lib.dom.d.ts"&&Ie.some(_=>$(_,z)))&&Vo(y.arguments[1],A(e,n,y.getStart()))}let V=Tt(y);if(V)
for(let L of V)pe(N.evaluate(L.value),L.name==="cssText"?"css":"style",L.name.replace(/[A-Z]/g,z=>"-"+z.toLowerCase()),A(e,n,y.getStart()));if(T&&["insertRule",
"replaceSync","replace"].includes(T)&&Ae(k)&&pe(N.evaluate(y.arguments[0]),"css","style",A(e,n,y.getStart())),T==="setAttributeNS"&&Se(k)&&o(y,y.arguments[1],y.
arguments[2],x),T==="setAttribute"&&(Se(k)?o(y,y.arguments[0],y.arguments[1],x):Ke(k)&&o(y,y.arguments[1],y.arguments[2],x)),T==="setProperty"&&ge(k)){let L=N.evaluate(
y.arguments[0]),z=ae(L);for(let _ of new Set(z))pe(N.evaluate(y.arguments[1]),"style",_,A(e,n,y.getStart()));(L.dynamic||!z.length)&&me(e,n,y.getStart(),"Dynami\
c DOM style property cannot be fully resolved; known names were inspected.")}if(T==="setProperty"&&!ge(k)&&p(k)&&me(e,n,y.getStart(),"DOM style target type is u\
navailable; this setProperty call requires manual review."),T==="setStyle"&&Ke(k)){let L=N.evaluate(y.arguments[1]),z=ae(L);for(let _ of new Set(z))pe(N.evaluate(
y.arguments[2]),"style",_,A(e,n,y.getStart()));(L.dynamic||!z.length)&&me(e,n,y.getStart(),"Dynamic Renderer2 style property cannot be fully resolved; known nam\
es were inspected.")}T&&["setOption","setPaintProperty"].includes(T)&&me(e,n,y.getStart(),"Styling inside an external rendering engine requires manual review.")}
t.default.forEachChild(y,w=>m(w,x))};var us=o,ls=p,cs=d,ds=g,Oo=m;if(!e.endsWith(".ts"))continue;let s=Ce.getSourceFile(e);if(s){for(let y of ht(s)){let x=ze(y,
j);if(!x)continue;let E=zt.get(y)??je,w=Bt(x.expression),k=Me(w,N);if(!k){me(e,n,x.expression.getStart(),"Angular decorator metadata cannot be resolved statical\
ly.");continue}t.default.isObjectLiteralExpression(w)&&w.properties.some(W=>!t.default.isShorthandPropertyAssignment(W)&&(!t.default.isPropertyAssignment(W)||!ie(
W.name)))&&me(e,n,x.expression.getStart(),"Angular metadata includes unsupported spread or computed fields.");let T=new Map;for(let W of y.members){let Y=ie(W.name);
Y&&t.default.isPropertyDeclaration(W)&&W.initializer?T.set(Y,W.initializer):Y&&t.default.isMethodDeclaration(W)&&t.default.isIdentifier(W.name)&&T.set(Y,W.name)}
let V=(W,Y=new Set)=>{if(Y.has(W)){me(e,n,W.getStart(),"Cyclic Angular import metadata cannot be resolved.");return}if(Y=new Set(Y).add(W),t.default.isArrayLiteralExpression(
W)){for(let I of W.elements)V(t.default.isSpreadElement(I)?I.expression:I,Y);return}let K=ci(W);if(K){V(K,Y);return}let U=wt(N.symbol(W)),R=U?.valueDeclaration??
U?.declarations?.[0],te=di(R);if(te){V(te,Y);return}R&&t.default.isClassDeclaration(R)&&(ze(R,j)||hn(R)||ui(R)||R.members.some(I=>["\u0275cmp","\u0275dir","\u0275mod"].
includes(ie(I.name)??"")))||C(Pe(A(e,n,W.getStart()),"unresolved","warning","Imported Angular declaration/module metadata is unavailable; attribute directive co\
verage is incomplete.",yn))},L=k.get("imports");L&&V(L);let z=gi(y,k);x.kind==="component"&&z.incompleteModule&&C(Pe(A(e,n,(L??k.get("standalone")??x.expression).
getStart()),"source-error","error","Angular NgModule scope is incomplete, so directive coverage cannot be established.","Include the declaring module in checks.\
source_roots and use statically resolvable NgModule imports and exports."));let _=k.get("selector");_&&N.evaluate(_).dynamic&&me(e,n,_.getStart(),"Angular selec\
tor cannot be fully resolved.");for(let W of["template","styles","templateUrl","styleUrl","styleUrls"]){let Y=k.get(W);if(!Y)continue;let K=N.evaluate(Y);K.dynamic&&
me(e,n,Y.getStart(),`Angular ${W} cannot be fully resolved.`);for(let U of ae(K))if(W==="template"){let R=Et(Y,U),te=R?.getSourceFile();if(te&&($(a,te.fileName)||
!await xn(te.fileName)))continue;qt(te?.fileName??e,te?.text??n,U,Y.getStart(),T,z,R?vi(R):void 0,E,y)}else if(W!=="styles"){let R=await wn(e,U);if(R)if(W==="te\
mplateUrl")qt(R.file,R.text,R.text,0,T,z,void 0,E,y);else{let te=`${R.file}:${e}:${y.getStart()}`;bi.has(te)||(bi.add(te),(0,se.checkCSS)(R.text,A(R.file,R.text),
nn(R.text,y,Xt.has(y)),R.file.endsWith(".scss")))}}if(W==="styles")for(let U of Ye(Y)){let R=U.expression.getSourceFile();if($(a,R.fileName)||!await xn(R.fileName))
continue;let te=Et(U.expression,U.value),I=te?.getStart()??U.expression.getStart(),P=`${R.fileName}:${I}:${U.value}:${e}:${y.getStart()}`;if(xi.has(P))continue;
xi.add(P);let H=te?vi(te):void 0,Re={...nn(U.value,y,Xt.has(y)),emit:Le=>{let Ot=Le;if(H){let jo=U.value.split(`
`).slice(0,Le.line-1).reduce((Bo,Wo)=>Bo+Wo.length+1,0)+Le.column-1,Bn=R.text.slice(0,H(jo));Ot={...Le,line:Bn.split(`
`).length,column:Bn.length-Bn.lastIndexOf(`
`)}}b.emit(U.fragments&&Ot.rule==="parse-error"?{...Ot,rule:"unresolved",severity:"warning",message:"Incomplete dynamic stylesheet fragment: "+Ot.message}:Ot)}};
(0,se.checkCSS)(U.value,te?A(R.fileName,U.value):A(R.fileName,R.text,I),Re)}}let q=k.get("host");if(q){let W=N.evaluate(q);W.dynamic&&me(e,n,q.getStart(),"Angul\
ar host metadata cannot be fully resolved.");for(let Y of W.values)if(Y&&typeof Y=="object"&&!Array.isArray(Y))for(let[K,U]of Object.entries(Y)){let R=A(e,n,q.getStart());
K==="class"?pe({values:[U],dynamic:U===ce},"class","",R,"",b,E):K==="style"?pe({values:[U],dynamic:U===ce},"css","",R,"",b,E):/^\[(?:attr\.)?(?:style|class|ngStyle|ngClass)(?:\.|\])/.
test(K)&&(typeof U=="string"?qt(e,n,`<div ${K}="${U.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"></div>`,q.getStart(),T,z,void 0,E,y,!0):me(e,n,q.getStart(),
`Cannot resolve host binding ${K}.`))}}for(let W of y.members)for(let Y of et(W)){if(!t.default.isCallExpression(Y.expression))continue;let K=we(Y.expression.expression,
s,j);if(K!=="HostBinding"){!K&&j.getTypeAtLocation(Y.expression.expression).flags&(t.default.TypeFlags.Any|t.default.TypeFlags.Unknown)&&me(e,n,W.getStart(),"De\
corator identity is unavailable; host style/class coverage requires manual review.");continue}let U=oi(Y.expression,W),R=A(e,n,W.getStart());(U.dynamic||!U.values.
length)&&me(e,n,W.getStart(),"Dynamic HostBinding key cannot be fully resolved; known keys were inspected.");for(let te of new Set(ae(U))){let I=te;if(I==="clas\
s"||I==="style"||I.startsWith("style.")||I.startsWith("class."))if(I.startsWith("class.")){let P=t.default.isPropertyDeclaration(W)&&W.modifiers?.some(H=>H.kind===
t.default.SyntaxKind.ReadonlyKeyword)?N.evaluate(W.initializer):void 0;(!P||P.dynamic||P.values.some(Be))&&(0,se.checkClasses)(I.slice(6),R,b,E)}else if(t.default.
isPropertyDeclaration(W)){let[P,H]=I.startsWith("style.")?I.slice(6).split("."):["",""];pe(N.declarationValue(W),I==="class"?"class":I==="style"?"css":"style",P,
R,H,b,E)}else me(e,n,W.getStart(),`Computed HostBinding ${I} cannot be resolved.`)}}}m(s)}}for(let[e,n]of u)if(!Kt.has(e)&&(e.endsWith(".html")&&qt(e,n,n,0),/\.(css|scss)$/.
test(e))){let s=nn(n);Nn?.partials.has(Ze(r,e))&&!bn.has(e)&&(s.documentProperties=Nn.lookup),(0,se.checkCSS)(n,A(e,n),s,e.endsWith(".scss"))}if(M)for(let[e,n]of u){
if(!e.endsWith(".ts"))continue;let s=Ce.getSourceFile(e);s&&M.typescript(s,j,G(e,n,n,o=>o),Jn)}let Mn=new Set;for(let e of i.exceptions){let n=l.filter(s=>s.file===
e.file&&s.rule===e.rule&&(s.rule.startsWith("i18n-")?s.source===e.source:s.source.includes(e.source))&&(e.line===void 0||s.line===e.line)&&(e.column===void 0||s.
column===e.column));if(!(0,re.isExceptableRule)(e.rule)||n.length!==1||Mn.has(n[0]))B(D.default.resolve(r,e.file),"exception-error",`Exception must match exactl\
y one unsuppressed diagnostic: ${e.rule} (${n.length} matches).`,e.source);else{let s=n[0];Mn.add(s);let{baseline_context:o,baseline_subject:p,...d}=s;h.push({...d,
exception:e.reason})}}let Mt;if(f.baselinePath!==void 0){let e=D.default.resolve(r,f.baselinePath);if(D.default.isAbsolute(f.baselinePath)||f.baselinePath.split(
"/").some(n=>!n||n==="."||n===".."||mt.has(n))||/[\\\u0000-\u001f<>:"|?*]/.test(f.baselinePath))B(e,"baseline-error","Use a normalized project-relative path for\
 the diagnostic baseline.");else{let n=await ee(e);if(n!==void 0)try{Mt=(0,re.readBaseline)(n)}catch(s){B(e,"baseline-error",`Cannot use source baseline: ${s.message}`)}}}
let On=[],He=[];for(let e of l){if(Mn.has(e))continue;if(e.severity!=="error"||!(0,re.isExceptableRule)(e.rule)){He.push(e);continue}let n=Ce.getSourceFile(D.default.
resolve(r,e.file)),s=n?(0,re.typescriptBaselineContext)(n,e.line,e.column):[],o=e.baseline_subject?(0,re.withBaselineContext)(e,...s):{...e,baseline_context:null};
if(!Mt||!o.baseline_context){He.push(o);continue}let p=(0,re.fingerprint)(o),d=Mt.get(p)??0;d>0?(Mt.set(p,d-1),On.push(o)):He.push(o)}let jn=(e,n)=>e.file.localeCompare(
n.file)||e.line-n.line||e.column-n.column||e.rule.localeCompare(n.rule)||e.message.localeCompare(n.message);He.sort(jn),h.sort(jn),On.sort(jn);let _i=!He.some(e=>e.
severity==="error");return{status:_i?He.length?"warnings":"passed":"failed",valid:_i,files:u.size+[...Kt].filter(e=>!nt(e)).length,checked:c,diagnostics:He,exceptions:h,
source_roots:i.source_roots,...(0,Fo.propertyWarnings)(He,S),...Mt?{existing_diagnostics:On}:{},...ne.length?{excluded_projects:ne}:{}}}0&&(module.exports={angularDeclarations,checkSources});
