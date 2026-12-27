import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { copyFile, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { test } from 'node:test';
import { stringify } from 'yaml';
import { parseConfig } from '../../src/config.ts';
import { syncProject } from '../../src/sync.ts';

const repository=fileURLToPath(new URL('../../',import.meta.url));
const run=promisify(execFile);

// Bound the production build, browser run and strict template diagnostics together.
test('a separate generated consumer compiles and operates with strict forms and typed templates; wrong row properties fail', {timeout:480_000}, async t=>{
 const root=await mkdtemp(resolve(tmpdir(),'ui-foundation-consumer-'));
 t.after(()=>rm(root,{recursive:true,force:true}));
 const config=parseConfig(await readFile(resolve(repository,'examples/ui.config.example.yaml'),'utf8'));
 config.output='foundation';
 config.icons={lucide_interop:true};
 delete config.checks;
 await writeFile(resolve(root,'ui.config.yaml'),stringify(config));
 await symlink(resolve(repository,'node_modules'),resolve(root,'node_modules'));
 await syncProject({root});
 await writeFile(resolve(root,'tsconfig.json'),JSON.stringify({compilerOptions:{target:'ES2022',module:'ESNext',moduleResolution:'bundler',lib:['ES2022','DOM'],strict:true,experimentalDecorators:true,skipLibCheck:true,noEmitOnError:true,outDir:'compiled'},angularCompilerOptions:{strictTemplates:true,strictInjectionParameters:true,compilationMode:'full'},include:['foundation/angular/**/*.ts','consumer.ts']}));
 await copyFile(resolve(repository,'tests/fixtures/icon-interop.ts'),resolve(root,'icon-interop.ts'));
 const consumer=`import {Component} from '@angular/core';
import {IconInteropFixture} from './icon-interop';
import {provideLucideConfig} from '@lucide/angular';
import {provideUiLucideInterop} from './foundation/angular/icons/lucide';
import {bootstrapApplication} from '@angular/platform-browser';
import {FormControl,ReactiveFormsModule} from '@angular/forms';
import {DataTableView,TableTemplate,createTableState,type TableColumn,TextInput,NumberInput,Select,Combobox,MultiSelect,DatePicker,TimePicker,DateTimePicker,DateRangePicker,GridList,GridItem,Calendar,CalendarDay,Icon,provideUiIcons,Card,CardTemplate,Menu,Dialog,DialogTemplate,ConfirmDialog,AlertDialog,FormDialog,DynamicDialogHost,OverlayHost,Snackbar,NotificationHost,Container,Stack,Grid,GridCell,Panel,Accordion,AccordionItem,Splitter,Divider,Spacer,ScrollArea,StickyRegion,AspectRatio,ResponsiveVisibility,PageFrame,ActionControl,IconButton,ButtonGroup,ToggleButton,SegmentedControl,SplitButton,FloatingActionButton,Toolbar,CopyButton,ActionFeedback,AsyncRegion,Alert,EmptyState,ResultState,ProgressBar,Spinner,Skeleton,LoadingOverlay,NotificationCenter,Tour,Typography,Badge,Tag,Avatar,AvatarGroup,Descriptions,DescriptionTemplate,Statistic,Meter,MeterGroup,HelpText,ShortcutHint,ReadMore,CodeBlock,InlineCode,Watermark,MaskedInput,OTPInput,TagInput,Textarea,SearchInput,FormGroup,FormActions,FormLayout,RadioGroup,RadioOption,ComboboxOption,Drawer,BottomSheet,Popover,PopupTemplate,Tooltip,HoverCard,ConfirmPopover,Navigation,NavigationItem,Breadcrumb,SideNav,BottomNavigation,AnchorNavigation,Tabs,TabPanel,Menubar,MegaMenu,Slider,RangeSlider,Knob,Rating,ColorPicker,InlineEdit,Wizard,WizardStep,FilterBuilder,CommandPalette,List,CollectionItem,Masonry,DataView,Listbox,VirtualList,VirtualItem,SortableList,InfiniteScroll,TransferList,TransferItem,Timeline,TimelineItem,createCollectionView,type ListboxValue,type TransferValue,type CollectionLoadRequest,emptyFilter,compileFilter,type NumericRange,type FilterGroup,type FilterField} from './foundation/angular';
import type {FormField} from './foundation/angular';
export function readHeadings(select: Select, field: FormField, frame: PageFrame): string[] {
 return [select.label(), field.label(), frame.title()];
}
export const providers=[provideUiIcons(),provideLucideConfig({color:'rebeccapurple'}),provideUiLucideInterop()];
interface Row {id:number;name:string;amount:number|null}
interface ActivityRow extends Row {at:string;kind:string;}
@Component({selector:'consumer-app',standalone:true,imports:[IconInteropFixture,ReactiveFormsModule,DataTableView,TableTemplate,TextInput,NumberInput,Select,Combobox,MultiSelect,DatePicker,TimePicker,DateTimePicker,DateRangePicker,GridList,GridItem,Calendar,CalendarDay,Icon,Card,CardTemplate,Menu,Dialog,DialogTemplate,ConfirmDialog,AlertDialog,FormDialog,DynamicDialogHost,OverlayHost,Snackbar,NotificationHost,Container,Stack,Grid,GridCell,Panel,Accordion,AccordionItem,Splitter,Divider,Spacer,ScrollArea,StickyRegion,AspectRatio,ResponsiveVisibility,PageFrame,ActionControl,IconButton,ButtonGroup,ToggleButton,SegmentedControl,SplitButton,FloatingActionButton,Toolbar,CopyButton,ActionFeedback,AsyncRegion,Alert,EmptyState,ResultState,ProgressBar,Spinner,Skeleton,LoadingOverlay,NotificationCenter,Tour,Typography,Badge,Tag,Avatar,AvatarGroup,Descriptions,DescriptionTemplate,Statistic,Meter,MeterGroup,HelpText,ShortcutHint,ReadMore,CodeBlock,InlineCode,Watermark,MaskedInput,OTPInput,TagInput,Textarea,SearchInput,FormGroup,FormActions,FormLayout,RadioGroup,RadioOption,ComboboxOption,Drawer,BottomSheet,Popover,PopupTemplate,Tooltip,HoverCard,ConfirmPopover,Navigation,NavigationItem,Breadcrumb,SideNav,BottomNavigation,AnchorNavigation,Tabs,TabPanel,Menubar,MegaMenu,Slider,RangeSlider,Knob,Rating,ColorPicker,InlineEdit,Wizard,WizardStep,FilterBuilder,CommandPalette,List,CollectionItem,Masonry,DataView,Listbox,VirtualList,VirtualItem,SortableList,InfiniteScroll,TransferList,TransferItem,Timeline,TimelineItem],template:\`
 <ui-data-table tableId="records" caption="記録" [rows]="rows" [columns]="columns" keyField="id" [state]="state">
  <ng-template uiTableCell="name" [uiTableTemplateOf]="rows" let-row>{{row.name}}</ng-template>
 </ui-data-table>
 <ui-text-input controlId="title" label="件名" [formControl]="title" />
 <p data-testid="consumer-value">{{title.value}}</p><p data-testid="consumer-date">{{date.value}}</p>
 <ui-number-input controlId="amount" label="金額" [formControl]="amount" [min]="0" />
 <ui-select controlId="team" label="所属" [options]="options" [formControl]="team" />
 <ui-combobox controlId="owner" label="担当" [options]="options" [formControl]="team" />
 <ui-multi-select controlId="reviewers" label="確認者" [options]="options" [formControl]="reviewers" />
 <ui-date-picker controlId="date" label="日付" [formControl]="date" />
 <ui-time-picker controlId="time" label="時刻" [formControl]="time" />
 <ui-date-time-picker controlId="datetime" label="日時" timeZone="Asia/Tokyo" [formControl]="datetime" />
 <ui-date-range-picker controlId="range" label="期間" [formControl]="range" />
 <ui-calendar controlId="calendar" label="予定" [formControl]="date"><ng-template uiCalendarDay let-day>{{day}}</ng-template></ui-calendar>
 <ui-grid-list controlId="grid" label="候補" [items]="rows" keyField="id" labelField="name"><ng-template uiGridItem [uiGridItemOf]="rows" let-row>{{row.name}}</ng-template></ui-grid-list>
 <ui-overlay-host><ui-card cardId="record-card" title="記録" [collapsible]="true" [(collapsed)]="folded"><ng-template uiCardTemplate="body" let-context>{{context.title}}<input aria-label="Cardの下書き"></ng-template></ui-card>
 <ui-menu menuId="record-menu" label="記録の操作" [items]="[{id:'view',label:'確認',children:[{id:'detail',label:'詳細'}]}]" (selected)="menuResult=$event.item.id" /><p data-testid="consumer-menu">{{menuResult}}</p>
 <button (click)="dialogOpen=true">生成先Dialogを開く</button><dialog uiDialog label="記録の確認" [open]="dialogOpen" (openChange)="dialogOpen=$event" (completed)="closeReason=$event.reason"><ng-template uiDialogTemplate="body" let-context><input aria-label="生成先Dialog入力"><button (click)="context.finish('confirm')">完了</button></ng-template></dialog><p data-testid="consumer-close">{{closeReason}}</p></ui-overlay-host>
 <ui-confirm-dialog label="確認" message="確認しますか" /><ui-alert-dialog label="通知" message="必要な説明" />
 <ui-form-dialog label="編集"><ui-text-input controlId="dialog-title" label="編集する件名" [formControl]="title" /></ui-form-dialog><ui-dynamic-dialog-host />
 <button (click)="noticeOpen=true">生成先通知を表示</button><ui-snackbar message="生成先の通知" [open]="noticeOpen" (openChange)="noticeOpen=$event" actionLabel="内容を確認" [autoDismiss]="false" [durationSeconds]="0" /><ui-notification-host [maxConcurrency]="2" dedup="replace" />
 <ui-page-frame title="生成先の配置" [headingLevel]="2"><span uiPageFooter>生成したfooter</span><ui-container heading="配置の確認"><ui-stack><ui-grid [columns]="1" [rows]="2" [breakpoints]="[{minWidth:640,columns:2}]"><p uiGridCell [columnSpan]="2">結合したセル</p><p uiGridCell>次のセル</p></ui-grid></ui-stack></ui-container></ui-page-frame>
 <ui-panel panelId="consumer-panel" title="生成したPanel" [collapsible]="true"><input aria-label="生成したPanel入力"></ui-panel>
 <ui-accordion [initialExpanded]="['consumer-accordion']"><ui-accordion-item itemId="consumer-accordion" title="生成したAccordion"><input aria-label="生成したAccordion入力"></ui-accordion-item><ui-accordion-item itemId="consumer-second" title="次のAccordion">生成した本文</ui-accordion-item></ui-accordion>
 <ui-splitter splitterId="consumer-split" primaryLabel="生成した左領域" secondaryLabel="生成した右領域" [initialRatio]="40" [height]="240"><div uiSplitPrimary><input aria-label="生成したSplitter入力"></div><p>右領域</p></ui-splitter>
 <ui-divider label="生成した境界" /><ui-spacer size="compact" />
 <ui-scroll-area label="生成したScroll" [height]="120"><div style="height:400px"><ui-sticky-region>固定した本文</ui-sticky-region></div></ui-scroll-area>
 <ui-aspect-ratio [ratio]="2"><span>比率を保持</span></ui-aspect-ratio><ui-aspect-ratio [ratio]="2"><iframe title="生成した埋込プレビュー" srcdoc="生成した表示内容"></iframe></ui-aspect-ratio><ui-responsive-visibility [minWidth]="600"><span>広幅で表示</span></ui-responsive-visibility>
 <ui-button-group label="生成した操作群" size="large" [connected]="true"><button uiAction>概要を見る</button><button uiAction>履歴を見る</button></ui-button-group>
 <button uiIconButton icon="circle-check" label="生成した確認" [selected]="iconSelected" (click)="iconSelected=!iconSelected"></button><button uiToggleButton label="生成した固定" [(checked)]="pinned"></button>
 <ui-segmented-control controlId="consumer-segments" label="生成した選択" [options]="[{value:'summary',label:'概要'},{value:'history',label:'履歴'}]" [formControl]="segments" /><p data-testid="consumer-segment">{{segments.value}}</p>
 <ui-split-button controlId="consumer-save" label="生成した保存" menuLabel="生成した保存補助" [items]="[{id:'export',label:'生成した出力'}]" (action)="actionCount=actionCount+1" (selected)="actionResult=$event.item.id" />
 <ui-toolbar controlId="consumer-toolbar" label="生成した操作帯" style="width:180px" [items]="[{id:'refresh',label:'最新の記録を取得'},{id:'history',label:'生成した履歴を確認'}]" (selected)="actionResult=$event.id" />
 <ui-copy-button label="生成した内容をコピー" text="生成物だけのコピー" [durationSeconds]="30" (copied)="copyResult=true" /><p data-testid="consumer-copy">{{copyResult}}</p>
 <button uiAction (click)="floating=!floating">{{floating?'生成した固定操作を隠す':'生成した固定操作を表示'}}</button><ui-floating-action-button controlId="consumer-floating" label="生成した追加" [hidden]="!floating" [items]="[{id:'reuse',label:'前回を再利用'}]" menuLabel="生成した補助" (action)="actionCount=actionCount+1" (selected)="actionResult=$event.item.id" /><p data-testid="consumer-action">{{actionCount}} / {{actionResult}}</p>
 <ui-action-feedback [state]="{kind:'unknown',message:'生成した結果の確認'}" recoveryLabel="生成した結果を確認" (recover)="feedbackRequests=feedbackRequests+1" /><p data-testid="consumer-feedback">{{feedbackRequests}}</p>
 <button #consumerAsyncReturn (click)="asyncState={kind:'ready'}">生成した取得結果を返す</button><ui-async-region [state]="asyncState" [retryAvailable]="true" [focusFallback]="consumerAsyncReturn" (retry)="asyncState={kind:'loading',message:'生成した再取得'}"><input class="ui-field-control" aria-label="生成した取得領域の入力"></ui-async-region>
 <button data-testid="consumer-alert-visibility" (click)="alertClosable=!alertClosable">生成した閉じる操作を切替</button>
 <button data-testid="consumer-alert-busy" (click)="alertBusy=!alertBusy">生成した通知処理中を切替</button>
 <ui-alert title="生成した通知欄" message="必要な項目を確認" [busy]="alertBusy" [closable]="alertClosable" [open]="alertOpen" (openChange)="alertOpen=$event"><ui-inline-message uiAlertActions message="投影した別の通知" actionLabel="生成した入れ子通知の操作" (action)="nestedAlertRequests=nestedAlertRequests+1" /></ui-alert><p data-testid="consumer-nested-alert">{{nestedAlertRequests}}</p>
 <ui-empty-state title="生成した空の説明" message="記録を追加できます" actionLabel="生成した記録を追加" (action)="stateRequests=stateRequests+1" /><ui-result-state title="生成した結果" message="結果を確認できます" status="unknown" details="確認する対象の詳細" actionLabel="生成した一覧へ戻る" (action)="stateRequests=stateRequests+1" /><p data-testid="consumer-state">{{stateRequests}}</p>
 <ui-progress-bar controlId="consumer-progress" label="生成した進捗" [value]="40" [total]="200" cancelLabel="生成した進捗を取消" (cancelRequested)="cancelRequests=cancelRequests+1" /><ui-spinner label="生成した円形進捗" [value]="25" [delayMilliseconds]="0" /><ui-skeleton shape="circle" [rows]="2" [diameter]="64" />
 <button #consumerOverlayReturn (click)="loading=true">生成した領域を抑止</button><ui-loading-overlay message="生成した領域の処理中" [active]="loading" [focusFallback]="consumerOverlayReturn" cancelLabel="生成した領域の処理を取消" (cancelRequested)="loading=false"><div style="min-height:var(--ui-size-grid-item)"><input class="ui-field-control" aria-label="生成した抑止領域の入力"></div></ui-loading-overlay><p data-testid="consumer-cancel">{{cancelRequests}}</p>
 <ui-notification-center controlId="consumer-center" label="生成した通知一覧" [items]="centerItems" (readRequested)="centerItems=[{id:'notice',title:'生成した未読通知',message:'記録を確認',read:$event.read}]" (deleteRequested)="centerItems=[]" />
 <input #consumerTourFirst class="ui-field-control" aria-label="生成した案内の入力"><button #consumerTourSecond>生成した案内の対象</button><button (click)="tourOpen=true">生成した案内を再開</button><ui-tour controlId="consumer-tour" [steps]="[{id:'first',title:'生成した最初の案内',message:'入力を保持',target:consumerTourFirst},{id:'second',title:'生成した次の案内',message:'対象を確認',target:consumerTourSecond}]" [open]="tourOpen" (openChange)="tourOpen=$event" [index]="tourIndex" (indexChange)="tourIndex=$event" (closed)="tourReason=$event" /><p data-testid="consumer-tour">{{tourReason}}</p>
 <section aria-label="生成した表示部品"><h2 uiHeading>生成した表示</h2><p uiText>nativeの文字</p><ui-badge label="生成した件数" [count]="123" /><button #tagReturn>生成したタグへ戻る</button>@if(tagVisible){<ui-tag label="生成したタグ" icon="circle-check" [selectable]="true" [selected]="tagSelected" (selectedChange)="tagSelected=$event" [removable]="true" [focusFallback]="tagReturn" (removed)="tagVisible=false" />}
 <ui-avatar name="Ada Lovelace" /><ui-avatar-group label="生成した担当者" [maximum]="1" [items]="[{id:'a',name:'担当者 甲'},{id:'b',name:'担当者 乙'}]" />
 <ui-descriptions [items]="[{id:'amount',label:'生成した値',value:0}]"><ng-template uiDescriptionValue let-item let-value="value">{{item.label}}: {{value}}</ng-template></ui-descriptions>
 <ui-statistic label="生成した統計" [value]="0" [comparison]="0" comparisonLabel="前回" deltaMode="percent" /><ui-meter controlId="consumer-meter" label="生成したMeter" [value]="20" [low]="10" [high]="90" [optimum]="50" /><ui-meter-group controlId="consumer-meter-group" label="生成した区分" [items]="meterParts" />
 <label>生成した説明の入力<input aria-describedby="consumer-help"></label><ui-help-text id="consumer-help">生成した説明</ui-help-text><ui-shortcut-hint [keys]="['⌘','Enter']" label="CommandとEnter" /><code uiInlineCode>value === null</code>
 <ui-read-more controlId="consumer-read" [text]="displayLong" [lines]="1" /><ui-code-block label="生成したコード" [source]="displaySource" language="json" format="json" [lineNumbers]="true" (copied)="displayCopied=true" /><p data-testid="consumer-display-copy">{{displayCopied}}</p>
 <ui-watermark controlId="consumer-watermark" content="生成確認"><label>生成した透かし内の入力<input></label><button (click)="watermarkActions=watermarkActions+1">生成した透かし内の操作</button><p data-testid="consumer-watermark-result">{{watermarkActions}}</p></ui-watermark></section>
 <section aria-label="生成した構造化フォーム"><form (submit)="$event.preventDefault();structuredSubmits=structuredSubmits+1" (reset)="structuredMask.reset();structuredOTP.reset();structuredTags.reset()"><ui-form-group groupId="consumer-fields" label="生成した入力群" labelPosition="inline" [labelWidth]="128" [columns]="1" gap="compact">
  <ui-masked-input controlId="consumer-mask" label="生成した整理番号" mask="999-99" [formControl]="structuredMask" />
  <ui-otp-input controlId="consumer-otp" label="生成した確認コード" [digits]="6" [formControl]="structuredOTP" />
  <ui-token-input controlId="consumer-tokens" label="生成したタグの入力" [options]="['確認','申請']" [freeInput]="false" [maxTokens]="2" [formControl]="structuredTags" />
  <ui-textarea controlId="consumer-note" label="生成した補足" [formControl]="structuredNote" [autoResize]="true" />
  <ui-radio-group name="consumer-radio" label="生成した提出方法" [formControl]="structuredRadio" direction="horizontal"><label class="ui-radio-option"><input uiRadioOption value="online">生成したオンライン</label><label class="ui-radio-option"><input uiRadioOption value="office">生成した窓口</label></ui-radio-group>
  </ui-form-group><ui-form-actions submitLabel="生成した入力を送信" resetLabel="生成した入力を戻す" cancelLabel="生成した入力を取消" (cancelled)="structuredCancels=structuredCancels+1" /></form><p data-testid="consumer-structured">{{structuredMask.value}} / {{structuredOTP.value}} / {{structuredTags.value?.join(',')}} / {{structuredSubmits}} / {{structuredCancels}}</p>
  <div uiFormLayout [columns]="2" gap="compact"><ui-search-input controlId="consumer-search" label="生成した入力の検索" [value]="'確認'" [suggestions]="['確認候補']" suggestionsQuery="確認" [suggestionsRequestId]="null" /></div>
  <ui-combobox controlId="consumer-custom-combo" label="生成した候補描画" [options]="options" [formControl]="team"><ng-template uiComboboxOption let-option let-active="active"><strong>{{option.label}}</strong><span>候補コード {{option.value}} {{active?'操作中':''}}</span></ng-template></ui-combobox>
 </section>
 <section aria-label="生成した浮動表示"><button #consumerPopupAnchor>生成した補助を開く</button><ui-popover controlId="consumer-popup" label="生成した補助表示" [anchor]="consumerPopupAnchor"><ng-template uiPopupTemplate="body" let-popupContext><p>{{popupContext.busy?'処理中':'操作可能'}}</p><input aria-label="生成した浮動入力"><button (click)="popupContext.close('close-button')">生成した補助を終了</button></ng-template></ui-popover>
 <button #consumerTooltipAnchor>生成した説明の対象</button><ui-tooltip controlId="consumer-tooltip" [anchor]="consumerTooltipAnchor" message="生成した説明" [showDelayMs]="0" />
 <button #consumerHoverAnchor>生成したプレビューを開く</button><ui-hover-card controlId="consumer-hover" label="生成したプレビュー" [anchor]="consumerHoverAnchor"><p>補助内容の本文</p><button uiPopupActions (click)="previewActions=previewActions+1">生成したプレビュー操作</button></ui-hover-card><output data-testid="consumer-preview">{{previewActions}}</output>
 <button #consumerConfirmAnchor>生成した確認を開く</button><ui-confirm-popover #consumerConfirm controlId="consumer-confirm-popup" label="生成した変更確認" message="確認して続けますか" [anchor]="consumerConfirmAnchor" [busy]="confirmBusy" (confirmRequested)="confirmBusy=true;confirmActions=confirmActions+1" (closed)="confirmResult=$event.reason" /><button (click)="confirmBusy=false;consumerConfirm.complete('app-result')">生成した確認の結果を返す</button><output data-testid="consumer-confirm-result">{{confirmActions}} / {{confirmResult}}</output>
 <button (click)="drawerOpen=true">生成したDrawerを開く</button><dialog uiDrawer label="生成した端の領域" [open]="drawerOpen" (openChange)="drawerOpen=$event" edge="left"><input aria-label="生成した領域入力"><ng-template uiDialogTemplate="footer" let-context><button (click)="context.finish('cancel')">生成した領域を終了</button></ng-template></dialog>
 <button (click)="sheetOpen=true">生成したSheetを開く</button><dialog uiBottomSheet label="生成した段階領域" [open]="sheetOpen" (openChange)="sheetOpen=$event" [stages]="[.5,1]" [stage]="0"><input aria-label="生成したSheet入力"></dialog></section>

 <section aria-label="生成したナビゲーション"><h2 #navTarget id="consumer-nav-target">生成した移動先</h2>
 <nav uiNavigation label="生成した画面移動" direction="vertical"><ul><li><a uiNavigationItem href="#consumer-nav-target" [currentPage]="true">生成した画面のリンク</a></li></ul></nav>
 <ui-side-nav navId="consumer-side" label="生成した階層" [items]="navNodes" [expandedIds]="['parent']" [collapsed]="navCollapsed" (collapsedChange)="navCollapsed=$event" [current]="'child'" />
 <ui-bottom-navigation label="生成した短い移動先" [items]="[{id:'short',label:'生成した短いリンク',href:'#consumer-nav-target'}]" [current]="'short'" />
 <nav uiBreadcrumb label="生成した現在地" [items]="crumbItems" [maxItems]="3"></nav>
 <ui-anchor-navigation label="生成したページ内移動" [items]="[{id:'target',label:'生成した見出しへ',target:navTarget}]" [offset]="24" />
 <button #navFallback (click)="resetNavTabs()">生成したタブを戻す</button><ui-tabs label="生成した内容タブ" [selected]="navSelected" (selectedChange)="navSelected=$event" [reorderable]="true" [allowEmpty]="true" [focusFallback]="navFallback" (orderChange)="orderNavTabs($event)" (closeRequested)="closeNavTab($event)">@for(navTab of navTabs;track navTab.id){<ui-tab-panel [panelId]="navTab.id" [label]="navTab.label" [closable]="true"><input [attr.aria-label]="navTab.label+'の入力'"></ui-tab-panel>}</ui-tabs>
 <ui-menubar controlId="consumer-menubar" label="生成した操作バー" [items]="[{id:'file',label:'生成したFile',children:[{id:'export',label:'生成したExport',children:[{id:'csv',label:'生成したCSV'}]}]},{id:'edit',label:'生成したEdit',children:[{id:'cut',label:'生成したCut'}]}]" (selected)="navMenuResult=$event.path.join('/')" /><button>生成した操作バーの後</button><output data-testid="consumer-nav-menu">{{navMenuResult}}</output>
 <button #megaAnchor>生成した分類を開く</button><ui-mega-menu controlId="consumer-mega" label="生成した分類" [anchor]="megaAnchor" [groups]="[{id:'group',label:'生成した分類の見出し',description:'移動先を確認',items:[{id:'link',label:'生成した分類のリンク',href:'#consumer-nav-target'}]}]" />
 <button (click)="consumerPalette.show()">生成したコマンドを開く</button><ui-command-palette #consumerPalette controlId="consumer-palette" label="生成したコマンド検索" [commands]="[{id:'save',label:'生成した保存の操作',group:'保存',keywords:['records'],shortcut:'Control+Shift+s'}]" shortcut="Control+Alt+k" [busy]="navCommandBusy" [recentIds]="navHistory" (historyChange)="navHistory=$event" (commandRequested)="navCommandBusy=true;navCommands=navCommands+1"><button [disabled]="!navCommandBusy" (click)="navCommandBusy=false;consumerPalette.complete('app-result')">生成した実行結果を返す</button></ui-command-palette><output data-testid="consumer-nav-commands">{{navCommands}} / {{navHistory.join(',')}}</output></section>
 <section aria-label="生成した数値と編集"><h2>生成した数値と編集</h2>
 <ui-slider controlId="consumer-choice-slider" label="生成した予算" [formControl]="choiceAmount" [min]="10" [max]="30" [step]="2" [ticks]="[{value:10,label:'下限'},{value:30,label:'上限'}]" />
 <ui-range-slider controlId="consumer-choice-range" label="生成した範囲" [formControl]="choiceRange" [min]="10" [max]="30" [step]="2" /><ui-knob controlId="consumer-choice-knob" label="生成した割当量" [formControl]="choiceKnob" [step]="5" unit="%" />
 <ui-rating controlId="consumer-choice-rating" label="生成した評価" [formControl]="choiceRating" [halfSteps]="true" /><ui-color-picker controlId="consumer-choice-color" label="生成した色" [formControl]="choiceColor" format="hsl" [palette]="[{value:'#ff000080',label:'生成した透明な赤'}]" />
 <ui-inline-edit #choiceEditor controlId="consumer-choice-inline" label="生成した編集内容" [formControl]="choiceInline" [required]="true" (saveRequested)="choiceEditor.complete($event.requestId)" />
 <ui-wizard controlId="consumer-choice-wizard" label="生成した段階"><ui-wizard-step stepId="entry" label="生成した入力段階" next="confirm"><input aria-label="生成した段階のメモ"></ui-wizard-step><ui-wizard-step stepId="skipped" label="生成した省略段階"/><ui-wizard-step stepId="confirm" label="生成した確認段階" [next]="null"><p>メモを残して確認</p></ui-wizard-step></ui-wizard>
 <ui-filter-builder #choiceFilter controlId="consumer-choice-filter" label="生成した条件" [fields]="choiceFields" [formControl]="choiceFilters" (saveRequested)="choiceFilter.completeSave($event.requestId)" />
 <output data-testid="consumer-choice-values">{{choiceAmount.value}} / {{choiceRange.value.start}}-{{choiceRange.value.end}} / {{choiceKnob.value}} / {{choiceRating.value}} / {{choiceColor.value}} / {{choiceInline.value}}</output><output data-testid="consumer-choice-matched">{{choiceMatched()}}</output>
 </section>
 <section aria-label="生成した一覧と移動"><h2>生成した一覧と移動</h2>
 <ui-list label="生成した記録の一覧" [items]="collectionRows" keyField="id" labelField="name"><ng-template uiCollectionItem [uiCollectionItemOf]="collectionRows" let-collectionRow>{{collectionRow.name}}</ng-template></ui-list>
 <ui-masonry label="生成した高さ違いの一覧" [items]="collectionRows" keyField="id" labelField="name" [columns]="2" />
 <ui-data-view label="生成した検索記録" [items]="collectionRows" keyField="id" labelField="name" [state]="collectionState" (stateChange)="collectionState=$event" [pageSizes]="[2,3]"><ng-template uiCollectionItem [uiCollectionItemOf]="collectionRows" let-collectionRow><span>{{collectionRow.name}}</span><input [attr.aria-label]="collectionRow.name+'の編集'" [value]="collectionMemo" (input)="collectionMemo=$any($event.target).value"></ng-template></ui-data-view>
 <ui-listbox controlId="consumer-listbox" label="生成した複数候補" [formControl]="collectionSelection" [options]="[{value:'a',label:'生成した候補A',group:'生成した分類'},{value:'b',label:'生成した候補B',group:'生成した分類'}]" [multiple]="true" [virtual]="true" [searchable]="true" /><output data-testid="consumer-collection-selection">{{collectionSelection.value}}</output>
 <ui-virtual-list label="生成した1000件の一覧" [items]="collectionVirtual" keyField="id" labelField="name"><ng-template uiVirtualItem [uiVirtualItemOf]="collectionVirtual" let-virtualRow>{{virtualRow.name}}</ng-template></ui-virtual-list>
 <ui-sortable-list controlId="consumer-sortable" label="生成した順序" [items]="collectionRows" keyField="id" labelField="name" (itemsChange)="collectionRows=$event" /><output data-testid="consumer-collection-order">{{collectionOrder()}}</output>
 <ui-infinite-scroll #collectionLoader label="生成した追加取得" [autoLoad]="false" (loadRequested)="collectionRequest=$event;collectionLoads=collectionLoads+1" /><button (click)="collectionRequest && collectionLoader.completeLoad(collectionRequest.id)">生成した追加取得を完了</button><output data-testid="consumer-collection-loads">{{collectionLoads}}</output>
 <ui-transfer-list controlId="consumer-transfer" label="生成した左右選択" [formControl]="collectionTransfer" [items]="collectionRows" keyField="id" labelField="name"><ng-template uiTransferItem [uiTransferItemOf]="collectionRows" let-transferRow>{{transferRow.name}}</ng-template></ui-transfer-list><output data-testid="consumer-collection-transfer">{{collectionTransfer.value}}</output>
 <ui-timeline label="生成した操作履歴" [items]="collectionActivities" keyField="id" labelField="name" typeField="kind" dateTimeField="at" timeZone="Asia/Tokyo"><ng-template uiTimelineItem [uiTimelineItemOf]="collectionActivities" let-activityRow>{{activityRow.name}}</ng-template><ng-template uiTimelineItem uiTimelineItemSlot="details" [uiTimelineItemOf]="collectionActivities" let-activityRow><input [attr.aria-label]="activityRow.name+'の詳細入力'"></ng-template></ui-timeline>
 </section>
 <ui-icon name="circle-check" [decorative]="false" label="確認" />
 <consumer-icon-interop />
\`})
export class Consumer{ collectionRows:readonly Row[]=[{id:1,name:'生成記録1',amount:null},{id:2,name:'生成記録2',amount:2},{id:3,name:'生成記録3',amount:3}];collectionState=createCollectionView({pageSize:2});collectionSelection=new FormControl<ListboxValue>(['a']);collectionTransfer=new FormControl<TransferValue>(null);collectionVirtual:readonly Row[]=Array.from({length:1000},(_,index)=>({id:index+1,name:'生成した長い記録'+(index+1),amount:null}));collectionActivities:readonly ActivityRow[]=[{id:1,name:'生成した受付',amount:null,kind:'受付',at:'2026-10-06T01:00:00Z'}];collectionMemo='';collectionRequest:CollectionLoadRequest|null=null;collectionLoads=0;collectionOrder():string{return this.collectionRows.map(row=>row.id).join(',');} choiceAmount=new FormControl(20,{nonNullable:true});choiceRange=new FormControl<NumericRange>({start:14,end:26},{nonNullable:true});choiceKnob=new FormControl(50,{nonNullable:true});choiceRating=new FormControl(2.5,{nonNullable:true});choiceColor=new FormControl('#2244aa80',{nonNullable:true});choiceInline=new FormControl('生成した初期値',{nonNullable:true});choiceFilters=new FormControl<FilterGroup>(emptyFilter(),{nonNullable:true});choiceFields:readonly FilterField[]=[{id:'amount',label:'生成した金額',type:'number'}];choiceMatched():number|string{try{return [{amount:10},{amount:20}].filter(compileFilter(this.choiceFilters.value,this.choiceFields)).length;}catch{return '条件を確認してください。';}}
navCollapsed=false;navMenuResult='';navHistory:readonly string[]=[];navCommandBusy=false;navCommands=0;navSelected='consumer-nav-tab-1';navNodes=[{id:'parent',label:'生成した親',children:[{id:'child',label:'生成した子',href:'#consumer-nav-target'}]}];crumbItems=[{id:'first',label:'生成したホーム',href:'#consumer-nav-target'},{id:'middle1',label:'生成した途中1',href:'#consumer-nav-target'},{id:'middle2',label:'生成した途中2',href:'#consumer-nav-target'},{id:'last',label:'生成した現在地の末尾',current:true}];navTabs=[{id:'consumer-nav-tab-1',label:'生成した概要'},{id:'consumer-nav-tab-2',label:'生成した詳細'}];resetNavTabs():void{this.navTabs=[{id:'consumer-nav-tab-1',label:'生成した概要'},{id:'consumer-nav-tab-2',label:'生成した詳細'}];this.navSelected='consumer-nav-tab-1';}orderNavTabs(ids:readonly string[]):void{const tabs=this.navTabs;this.navTabs=ids.map(id=>tabs.find(tab=>tab.id===id)!);}closeNavTab(id:string):void{this.navTabs=this.navTabs.filter(tab=>tab.id!==id);if(this.navSelected===id)this.navSelected=this.navTabs[0]?.id??'';}drawerOpen=false;sheetOpen=false;previewActions=0;confirmActions=0;confirmBusy=false;confirmResult="";structuredMask=new FormControl('00123');structuredOTP=new FormControl('001234');structuredTags=new FormControl<readonly string[]>([]);structuredNote=new FormControl('');structuredRadio=new FormControl<string|null>('online');structuredSubmits=0;structuredCancels=0;tagVisible=true;tagSelected=false;displayLong='確認する長い内容。'.repeat(100);displaySource='{ "a":1, "a":1e999 }';displayCopied=false;watermarkActions=0;meterParts=[{id:'part',label:'生成した区分の値',value:20,tone:'info' as const}];feedbackRequests=0;stateRequests=0;cancelRequests=0;alertOpen=true;alertClosable=true;alertBusy=false;nestedAlertRequests=0;loading=false;centerItems=[{id:'notice',title:'生成した未読通知',message:'記録を確認',read:false}];tourOpen=false;tourIndex=0;tourReason='';asyncState:{kind:'ready'}|{kind:'error'|'loading';message:string}={kind:'error',message:'生成した取得エラー'};iconSelected=false;pinned=false;actionCount=0;actionResult='';copyResult=false;floating=false;segments=new FormControl<string|null>('summary');folded=false;dialogOpen=false;noticeOpen=false;menuResult='';closeReason='';rows:Row[]=[{id:1,name:'確認',amount:null}];columns:TableColumn<Row>[]=[{id:'name',field:'name',header:'名前'}];state=createTableState();options=[{value:'a',label:'総務'}];title=new FormControl('');amount=new FormControl<number|null>(null);team=new FormControl<string|null>(null);reviewers=new FormControl<string[]>([]);date=new FormControl<string|null>(null);time=new FormControl<string|null>(null);datetime=new FormControl<string|null>(null);range=new FormControl<{start:string|null;end:string|null}|null>(null);}
bootstrapApplication(Consumer,{providers}).catch(error=>console.error(error));
`;
 const ngc=resolve(repository,'node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js');
 await writeFile(resolve(root,'consumer.ts'),consumer);
 await run(process.execPath,[ngc,'-p','tsconfig.json'],{cwd:root,signal:t.signal});
 await readFile(resolve(root,'compiled/consumer.js'));
 const browser=JSON.parse((await run(process.execPath,[resolve(repository,'scripts/consumer-browser.mjs'),root],{cwd:root,signal:t.signal})).stdout);
 assert.equal(browser.runtime,true);assert.deepEqual(browser.profiles.map((item:{profile:string})=>item.profile),['guided','dense']);
 // Unique property names keep every template independently accountable in one AOT run.
 const invalid = consumer
  .replace("navNodes=[{id:'parent',label:", "navNodes=[{id:'parent',wrongLabel:")
  .replace("popupContext.busy?", "popupContext.missingPopup?")
  .replace('{{option.label}}', '{{option.missingOption}}')
  .replace('{{item.label}}', '{{item.missingItem}}')
  .replace('[fields]="choiceFields"', '[fields]="[{id: \'bad\', label: \'不正な型\', type: \'unknown\'}]"')
  .replace('{{row.name}}', '{{row.missingTable}}')
  .replaceAll('{{collectionRow.name}}', '{{collectionRow.missingCollection}}')
  .replace('{{virtualRow.name}}', '{{virtualRow.missingVirtual}}')
  .replace('{{transferRow.name}}', '{{transferRow.missingTransfer}}')
  .replace('{{activityRow.name}}', '{{activityRow.missingTimeline}}');
 await writeFile(resolve(root,'consumer.ts'), invalid);
 await assert.rejects(run(process.execPath,[ngc,'-p','tsconfig.json'],{cwd:root,signal:t.signal}), error => {
  const {code, stderr = ''} = error as Error & {code?:number; stderr?:string};
  assert.equal(code, 1);
  assert.match(stderr, /'label' is missing/);
  assert.match(stderr, /unknown.*FilterFieldType|FilterFieldType.*unknown/);
  for (const property of ['missingPopup','missingOption','missingItem','missingTable','missingCollection','missingVirtual','missingTransfer','missingTimeline']) {
   assert.ok(stderr.includes("Property '" + property + "' does not exist"), property);
  }
  return true;
 });
});
