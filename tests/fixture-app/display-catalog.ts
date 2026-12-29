import { ChangeDetectionStrategy, Component, computed, ElementRef, signal, viewChild } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import {
  Avatar, AvatarGroup, Badge, Descriptions, DescriptionTemplate, HelpText, Meter, MeterGroup,
  ReadingPlot, ShortcutHint, Statistic, Tag, Typography, type DisplayTone, type ReadingPoint,
} from '../../.ui/generated/angular/display';
import { Card } from '../../.ui/generated/angular/core';
import { CodeBlock, InlineCode, ReadMore, Watermark, type WatermarkPosition } from '../../.ui/generated/angular/content';
import { Stack } from '../../.ui/generated/angular/layout';
import { UI_CLIPBOARD_WRITER } from '../../.ui/generated/angular/action-tools';

const copyRejects=signal(false),copyDelay=signal(false);

@Component({selector:'fixture-app',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
 providers:[{provide:UI_CLIPBOARD_WRITER,useValue:async(text:string)=>{const rejects=copyRejects();if(copyDelay())await new Promise<void>(resolve=>setTimeout(resolve,1000));if(rejects)throw new Error('検証用のコピー拒否');await navigator.clipboard.writeText(text);}}],
 imports:[ActionControl,Avatar,AvatarGroup,Badge,Card,CodeBlock,Descriptions,DescriptionTemplate,HelpText,InlineCode,Meter,MeterGroup,ReadingPlot,ReadMore,ShortcutHint,Stack,Statistic,Tag,Typography,Watermark],
 template:`<main class="display-catalog" [attr.data-ui-profile]="profile()" [attr.dir]="rtl()?'rtl':'ltr'">
 <h1 uiTypography="page-title">文字・情報・数値表示の検証</h1><label>プロファイル<span class="ui-select-control fixture-select"><select class="ui-field-control" aria-label="プロファイル" [value]="profile()" (change)="profile.set(value($event)==='dense'?'dense':'guided')"><option value="guided">guided</option><option value="dense">dense</option></select><svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg></span></label><label><input type="checkbox" (change)="rtl.set(checked($event))">RTL</label><label><input type="checkbox" [checked]="showOtherProfile()" (change)="showOtherProfile.set(checked($event))">内側で別のプロファイルを使う</label>
 <section aria-label="文字の検証"><h2 uiTypography="section-title">意味と見出し</h2>
 <ui-stack gap="wide" data-testid="visual-hierarchy">
   <ui-stack gap="compact" data-testid="related-content">
     <h2 uiTypography="page-title" class="hierarchy-item">ページタイトルの役割</h2>
     <p uiText class="hierarchy-item">{{longText}}</p>
   </ui-stack>
   <ui-stack gap="normal" data-testid="body-spacing" [attr.data-ui-profile]="showOtherProfile()?(profile()==='dense'?'guided':'dense'):null">
     <h2 uiTypography="section-title" class="hierarchy-item">セクションタイトルの役割</h2>
     <h2 uiTypography="subheading" class="hierarchy-item">小見出しの役割</h2>
   </ui-stack>
   <h2 uiHeading class="hierarchy-item">従来の見出し</h2>
 </ui-stack>
 <label>意味色<span class="ui-select-control fixture-select"><select class="ui-field-control" aria-label="意味色" (change)="setTone($event)">@for(item of tones;track item){<option [value]="item">{{item}}</option>}</select><svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg></span></label>
 <label>文字の整列<span class="ui-select-control fixture-select"><select class="ui-field-control" aria-label="文字の整列" (change)="setAlign($event)"><option value="start">start</option><option value="center">center</option><option value="end">end</option><option value="justify">justify</option></select><svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg></span></label>
 <label>折返し<span class="ui-select-control fixture-select"><select class="ui-field-control" aria-label="折返し" (change)="setWrap($event)"><option value="wrap">wrap</option><option value="nowrap">nowrap</option><option value="balance">balance</option></select><svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg></span></label>
 <label>文字の強調<span class="ui-select-control fixture-select"><select class="ui-field-control" aria-label="文字の強調" (change)="setEmphasis($event)"><option value="normal">normal</option><option value="strong">strong</option><option value="italic">italic</option></select><svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg></span></label>
 <p uiText data-testid="typography" [tone]="tone()" [align]="align()" [wrap]="wrap()" [emphasis]="emphasis()">{{longText}}</p><p uiText tabindex="-1" data-testid="owned-tabindex" [wrap]="wrap()" [overflow]="wrap()==='nowrap'?'scroll':'visible'">アプリのtabindexを保持</p><strong uiTypography="small">nativeの強い意味</strong><em uiText>nativeの強調</em>
 <p class="display-muted-surface">申請番号 <span uiText data-testid="inline-nowrap" [tone]="tone()" wrap="nowrap" overflow="visible">A-123</span> <ui-help-text position="inline" data-testid="inline-help">履歴で内容を確認できます。</ui-help-text></p>
 </section>
 <section aria-label="件数とタグの検証"><h2 uiHeading>件数と選択</h2>
 <label>表示件数<input class="ui-field-control" type="number" min="0" [value]="count()" (input)="count.set(+value($event))"></label><label>件数の上限<input class="ui-field-control" type="number" min="1" [value]="maximum()" (input)="maximum.set(+value($event))"></label>
 <label>Badge位置<span class="ui-select-control fixture-select"><select class="ui-field-control" aria-label="Badge位置" (change)="setBadgePosition($event)">@for(item of badgePositions;track item){<option [value]="item">{{item}}</option>}</select><svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg></span></label><label><input type="checkbox" (change)="dot.set(checked($event))">ドット表示</label><label><input type="checkbox" (change)="showZero.set(checked($event))">0件も表示</label>
 <label><input type="checkbox" (change)="textBadge.set(checked($event))">文字バッジを表示</label><label><input type="checkbox" (change)="outlineBadge.set(checked($event))">バッジを枠線で表示</label>
 <ui-badge [label]="textBadge()?undefined:'未読件数'" [text]="textBadge()?'NEW':null" [appearance]="outlineBadge()?'outline':'soft'" [count]="count()" [maximum]="maximum()" [dot]="dot()" [showZero]="showZero()" [position]="badgePosition()" [tone]="tone()"><button uiAction>通知を確認</button></ui-badge>
 <label><input type="checkbox" [checked]="tagSelectable()" (change)="tagSelectable.set(checked($event))">タグを選択可能</label><label><input type="checkbox" [checked]="tagRemovable()" (change)="tagRemovable.set(checked($event))">タグを削除可能</label><label><input type="checkbox" (change)="tagDisabled.set(checked($event))">タグを無効</label><label><input type="checkbox" (change)="tagBusy.set(checked($event))">タグを処理中</label>
 @if(tagVisible()){<ui-chip label="総務" icon="folder" [tone]="tone()" [selectable]="tagSelectable()" [(selected)]="tagSelected" [removable]="tagRemovable()" [disabled]="tagDisabled()" [busy]="tagBusy()" [focusFallback]="restoreTagElement()" (removed)="removeTag()" />}
 <button #restoreTag uiAction (click)="tagVisible.set(true)">タグを戻す</button><p data-testid="tag-result">選択 {{tagSelected()}} / 削除 {{tagRemovals()}}</p>
 </section>
 <section aria-label="担当者の検証"><h2 uiHeading>画像と代替文字</h2>
 <label>担当者名<input class="ui-field-control" [value]="avatarName()" (input)="avatarName.set(value($event))"></label><label>担当者の画像<span class="ui-select-control fixture-select"><select class="ui-field-control" aria-label="担当者の画像" (change)="setAvatarSource($event)"><option value="none">画像なし</option><option value="bad">取得失敗</option><option value="good">画像あり</option></select><svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg></span></label>
 <label>Avatarサイズ<span class="ui-select-control fixture-select"><select class="ui-field-control" aria-label="Avatarサイズ" (change)="setAvatarSize($event)"><option value="medium">medium</option><option value="small">small</option><option value="large">large</option></select><svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg></span></label><label><input type="checkbox" (change)="avatarSquare.set(checked($event))">四角のAvatar</label>
 <ui-avatar data-testid="avatar" [name]="avatarName()" [alt]="'申請の担当者 '+avatarName()" [src]="avatarSource()" [size]="avatarSize()" [shape]="avatarSquare()?'square':'circle'" (imageFailed)="avatarFailures.update(increment)" /><p data-testid="avatar-result">画像失敗 {{avatarFailures()}}</p>
 <label>Avatar表示上限<input class="ui-field-control" type="number" min="1" [value]="avatarMaximum()" (input)="avatarMaximum.set(+value($event))"></label><ui-avatar-group label="確認担当者" [items]="avatars" [maximum]="avatarMaximum()" [size]="avatarSize()" [shape]="avatarSquare()?'square':'circle'" />
 </section>
 <section aria-label="項目と統計の検証"><h2 uiHeading>0・空・未取得と比較</h2>
 <label>項目列数<span class="ui-select-control fixture-select"><select class="ui-field-control" aria-label="項目列数" (change)="descriptionColumns.set(+value($event))"><option>1</option><option>2</option><option>3</option></select><svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg></span></label><label><input type="checkbox" (change)="horizontal.set(checked($event))">項目を横に配置</label><label><input type="checkbox" (change)="customDescription.set(checked($event))">項目テンプレート</label>
 <ui-descriptions label="申請の値" [items]="descriptionItems" [columns]="descriptionColumns()" [direction]="horizontal()?'horizontal':'vertical'">@if(customDescription()){<ng-template uiDescriptionValue let-item let-value="value" let-missing="missing"><strong>{{item.label}}={{missing?'未取得':value}}</strong></ng-template>}</ui-descriptions>
 <label>統計値<input class="ui-field-control" type="number" [value]="statisticValue()" (input)="statisticValue.set(+value($event))"></label><label>比較値<input class="ui-field-control" type="number" [value]="comparison()" (input)="comparison.set(+value($event))"></label>
 <label><input type="checkbox" (change)="statisticMissing.set(checked($event))">統計値が未取得</label><label><input type="checkbox" (change)="percent.set(checked($event))">増減を百分率で表示</label><label>数値表示<span class="ui-select-control fixture-select"><select class="ui-field-control" aria-label="数値表示" (change)="currency.set(value($event)==='currency')"><option value="number">数値</option><option value="currency">円</option></select><svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg></span></label><label>表示言語<span class="ui-select-control fixture-select"><select class="ui-field-control" aria-label="表示言語" (change)="locale.set(value($event))"><option value="ja-JP">ja-JP</option><option value="en-US">en-US</option><option value="de-DE">de-DE</option></select><svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg></span></label>
 <label><input type="checkbox" (change)="embeddedDisplay.set(checked($event))">情報を枠や塗りなしで表示</label>
 <ui-card cardId="display-summary" appearance="plain" padding="none" [surface]="embeddedDisplay()?'transparent':'surface'">
 <ui-metric-card label="確認した申請" [presentation]="embeddedDisplay()?'inline':'card'" [value]="statisticMissing()?null:statisticValue()" unit="件" [comparison]="comparison()" comparisonLabel="前回" [deltaMode]="percent()?'percent':'absolute'" [deltaTone]="tone()" [locale]="locale()" [format]="numberFormat()" />
 </ui-card>
 </section>
 <section aria-label="範囲の検証"><h2 uiHeading>既知の範囲と区分</h2>
 <label>計測値<input class="ui-field-control" type="number" min="0" max="100" [value]="meterValue()" (input)="meterValue.set(+value($event))"></label><label><input type="checkbox" (change)="meterMissing.set(checked($event))">計測値が未取得</label><ui-meter controlId="storage" label="保存容量" [surface]="embeddedDisplay()?'transparent':'surface'" [value]="meterMissing()?null:meterValue()" [low]="20" [high]="80" [optimum]="40" unit="MB" />
 <label><input type="checkbox" [checked]="fractionalMeters()" (change)="fractionalMeters.set(checked($event))">小数の区分を表示</label><ui-meter-group controlId="segments" label="容量の区分" [items]="meterItems()" [maximum]="fractionalMeters()?0.3:100" unit="MB" [locale]="locale()" />
 </section>
 <section aria-label="補助と長文の検証"><h2 uiHeading>補助説明と全文</h2><label>説明につながる入力<input class="ui-field-control" aria-describedby="field-help"></label><ui-help-text id="field-help">入力例を参考に記入してください。未取得の情報は、そのまま残せます。</ui-help-text><ui-shortcut-hint [keys]="['⌘','Enter']" label="CommandとEnter" /><code uiInlineCode>value === null</code>
 <label>省略する行数<input class="ui-field-control" type="number" min="1" max="100" [value]="readLines()" (input)="readLines.set(+value($event))"></label><label>長文内容<textarea class="ui-field-control" rows="4" [value]="readText()" (input)="readText.set(value($event))"></textarea></label><ui-read-more controlId="read-content" [text]="readText()" [lines]="readLines()" [(expanded)]="readExpanded" /><p data-testid="read-result">全文 {{readExpanded()}}</p>
 </section>
 <section aria-label="コードの検証"><h2 uiHeading>整形とコピー</h2><label>コード内容<textarea class="ui-field-control" rows="4" [value]="code()" (input)="code.set(value($event))"></textarea></label><label><input type="checkbox" [checked]="codeFormat()" (change)="codeFormat.set(checked($event))">JSONを整形</label><label><input type="checkbox" [checked]="codeNumbers()" (change)="codeNumbers.set(checked($event))">行番号を表示</label><label><input type="checkbox" [checked]="codeWrap()" (change)="codeWrap.set(checked($event))">コードを折り返す</label><label><input type="checkbox" [checked]="copyRejects()" (change)="copyRejects.set(checked($event))">コピーを拒否</label><label><input type="checkbox" [checked]="copyDelay()" (change)="copyDelay.set(checked($event))">コピーの応答を待つ</label><label><input type="checkbox" [checked]="codeCopyable()" (change)="codeCopyable.set(checked($event))">コピー操作を表示</label><ui-code-block [copyable]="codeCopyable()" label="申請のコード" [source]="code()" language="json" [format]="codeFormat()?'json':'preserve'" [lineNumbers]="codeNumbers()" [wrap]="codeWrap()" (copied)="copyCount.update(increment)" (copyFailed)="copyFailures.update(increment)" /><p data-testid="copy-result">成功 {{copyCount()}} / 失敗 {{copyFailures()}}</p></section>
 <section aria-label="透かしの検証"><h2 uiHeading>操作を遮らない透かし</h2><label><input type="checkbox" [checked]="watermarkRepeat()" (change)="watermarkRepeat.set(checked($event))">透かしを繰り返す</label><label>透かし位置<span class="ui-select-control fixture-select"><select class="ui-field-control" aria-label="透かし位置" (change)="setWatermarkPosition($event)">@for(item of watermarkPositions;track item){<option [value]="item" [selected]="item==='center'">{{item}}</option>}</select><svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg></span></label><label>透かし濃度<input type="range" min="0" max="1" step="0.05" [value]="watermarkOpacity()??0.12" (input)="watermarkOpacity.set(+value($event))"></label><button uiAction (click)="watermarkOpacity.set(null)">濃度をプロファイルに戻す</button>
 <ui-watermark controlId="watermark" content="確認用" [repeat]="watermarkRepeat()" [position]="watermarkPosition()" [opacity]="watermarkOpacity()"><div class="watermark-content"><label>透かし内の入力<input class="ui-field-control"></label><button uiAction (click)="watermarkActions.update(increment)">透かし内の操作</button><p data-testid="watermark-result">操作 {{watermarkActions()}}</p></div></ui-watermark>
 </section>
 <section aria-labelledby="requests-by-hour">
   <h2 uiHeading id="requests-by-hour">時間帯別の申請件数</h2>
   <p data-reading>{{missingHours() ? '未集計' : hours()[hour()].description}}</p>
   <ui-reading-plot [label]="plotName()" [unavailableLabel]="plotName().trim() ? 'この期間の件数はまだ集計していません。' : 'グラフの名前を入力してください。'"
     [points]="missingHours() ? [] : hours()" [maximum]="50" [selected]="hour()"
     (selectedChange)="chooseHour($event)" />
   <label><input type="checkbox" [checked]="allDay()" (change)="changePeriod(checked($event))">24時間を表示</label>
   <label><input type="checkbox" [checked]="missingHours()" (change)="missingHours.set(checked($event))">集計前のデータを表示</label>
   <label><input type="checkbox" [checked]="holdHour()" (change)="holdHour.set(checked($event)); proposal.set(null)">時刻の変更を保留</label>
   @if(proposal(); as candidate) {<p data-proposal>候補　{{candidate}}</p>}
   <label>グラフの名前<input class="ui-field-control" [value]="plotName()" (input)="plotName.set(value($event))"></label>
 </section></main>`,
 styles:`.hierarchy-item{margin:0;}.display-muted-surface{background:var(--ui-color-background);padding:var(--ui-space-control-y) var(--ui-space-control-x);}.display-catalog{box-sizing:border-box;max-inline-size:var(--ui-size-content);margin-inline:auto;padding:var(--ui-space-page);font-family:var(--ui-font-body);font-size:var(--ui-text-body);line-height:var(--ui-leading-body);color:var(--ui-color-text);background:var(--ui-color-surface);overflow-wrap:anywhere;}section{margin-block:var(--ui-space-section);min-inline-size:0;}label{display:flex;flex-wrap:wrap;align-items:center;gap:var(--ui-space-control-gap);min-block-size:var(--ui-size-control);margin-block:var(--ui-space-control-gap);}input,textarea,select{box-sizing:border-box;max-inline-size:100%;min-inline-size:0;font:inherit;}textarea{inline-size:100%;}select{min-block-size:var(--ui-size-control);}ui-chip,ui-badge{margin-block:var(--ui-space-control-gap);}ui-meter-group{margin-block-start:var(--ui-space-field);}.watermark-content{min-block-size:var(--ui-size-grid-item);padding:var(--ui-space-field);}`})
export class DisplayCatalog {
 readonly allDay = signal(false);
 readonly missingHours = signal(false);
 readonly hour = signal(3);
 readonly plotName = signal('申請受付時刻');
 readonly holdHour = signal(false);
 readonly proposal = signal<string|null>(null);
 private readonly counts: readonly ReadingPoint[] = [
   0,0,1,0,1,2,4,8,13,31,42,34,16,23,28,50,36,24,12,9,8,6,4,2,
 ].map((value,h) => ({
   value, tick: h + '時', label: String(h).padStart(2,'0') + ':00',
   description: h + '時台の申請 ' + value + '件',
 }));
 readonly hours = computed(() => this.allDay() ? this.counts : this.counts.slice(9,18));
 chooseHour(index:number) {
   if(this.holdHour())this.proposal.set(this.hours()[index].description);
   else this.hour.set(index);
 }
 changePeriod(full: boolean) {
   this.proposal.set(null);
   const h = this.counts.indexOf(this.hours()[this.hour()]);
   this.allDay.set(full);
   this.hour.set(full ? h : Math.max(0,Math.min(8,h-9)));
 }
 readonly copyRejects=copyRejects;readonly copyDelay=copyDelay;
 private readonly restoreTag=viewChild<unknown,ElementRef<HTMLElement>>('restoreTag',{read:ElementRef});readonly restoreTagElement=computed(()=>this.restoreTag()?.nativeElement??null);
 readonly profile=signal<'guided'|'dense'>('guided');readonly showOtherProfile=signal(true);readonly rtl=signal(false);readonly tones:readonly DisplayTone[]=['neutral','muted','info','success','warning','error'];readonly tone=signal<DisplayTone>('neutral');readonly align=signal<'start'|'center'|'end'|'justify'>('start');readonly wrap=signal<'wrap'|'nowrap'|'balance'>('wrap');readonly emphasis=signal<'normal'|'strong'|'italic'>('normal');
 readonly longText='比較情報と操作の対象を保ち、未知の値を0や成功と決めつけずに確認できます。'+ 'LongUnbrokenApplicationComparisonInformation'.repeat(4);
 readonly textBadge=signal(false);readonly outlineBadge=signal(false);readonly embeddedDisplay=signal(false);
 readonly count=signal(123);readonly maximum=signal(99);readonly dot=signal(false);readonly showZero=signal(false);readonly badgePositions=['inline','top-start','top-center','top-end','bottom-start','bottom-center','bottom-end'] as const;readonly badgePosition=signal<(typeof this.badgePositions)[number]>('inline');
 readonly tagVisible=signal(true);readonly tagSelectable=signal(true);readonly tagRemovable=signal(true);readonly tagSelected=signal(false);readonly tagDisabled=signal(false);readonly tagBusy=signal(false);readonly tagRemovals=signal(0);readonly increment=(value:number)=>value+1;
 readonly avatarName=signal('山田 太郎');readonly avatarSource=signal<string|null>(null);readonly avatarSize=signal<'small'|'medium'|'large'>('medium');readonly avatarSquare=signal(false);readonly avatarMaximum=signal(2);readonly avatarFailures=signal(0);readonly avatars=[{id:'yamada',name:'山田 太郎'},{id:'sato',name:'佐藤 花子'},{id:'mori',name:'森 あきら'},{id:'ito',name:'伊藤 直子'}];
 readonly descriptionColumns=signal(1);readonly horizontal=signal(false);readonly customDescription=signal(false);readonly descriptionItems=[{id:'zero',label:'0件',value:0},{id:'false',label:'未選択',value:false},{id:'empty',label:'空の値',value:''},{id:'unknown',label:'未取得の値',value:null}];
 readonly statisticValue=signal(1250);readonly comparison=signal(1000);readonly statisticMissing=signal(false);readonly percent=signal(false);readonly currency=signal(false);readonly locale=signal('ja-JP');readonly numberFormat=computed<Intl.NumberFormatOptions>(()=>this.currency()?{style:'currency',currency:'JPY'}:{maximumFractionDigits:2});readonly meterValue=signal(45);readonly meterMissing=signal(false);readonly fractionalMeters=signal(false);readonly meterItems=computed(()=>this.fractionalMeters()?[{id:'a',label:'小数区分A',value:0.1,tone:'info' as const},{id:'b',label:'小数区分B',value:0.2,tone:'warning' as const}]:[{id:'used',label:'使用中',value:30,tone:'info' as const},{id:'reserved',label:'予約済み',value:20,tone:'warning' as const},{id:'extra',label:'追加領域',value:this.meterMissing()?null:10,tone:'neutral' as const}]);
 readonly readLines=signal(2);readonly readText=signal(Array.from({length:8},(_,index)=>'記録 '+(index+1)+': '+this.longText).join('\n'));readonly readExpanded=signal(false);readonly code=signal('{"申請":1,"説明":"<script>unsafe</script>","value":-0,"value":1e999}');readonly codeFormat=signal(true);readonly codeNumbers=signal(true);readonly codeWrap=signal(true);readonly codeCopyable=signal(true);readonly copyCount=signal(0);readonly copyFailures=signal(0);
 readonly watermarkPositions:readonly WatermarkPosition[]=['top-start','top-center','top-end','center-start','center','center-end','bottom-start','bottom-center','bottom-end'];readonly watermarkPosition=signal<WatermarkPosition>('center');readonly watermarkRepeat=signal(true);readonly watermarkOpacity=signal<number|null>(null);readonly watermarkActions=signal(0);
 value(event:Event):string{return (event.target as HTMLInputElement).value;}checked(event:Event):boolean{return (event.target as HTMLInputElement).checked;}
 setTone(event:Event):void{const value=this.value(event);if(this.tones.includes(value as DisplayTone))this.tone.set(value as DisplayTone);}
 setAlign(event:Event):void{const value=this.value(event);if(value==='start'||value==='center'||value==='end'||value==='justify')this.align.set(value);}
 setWrap(event:Event):void{const value=this.value(event);if(value==='wrap'||value==='nowrap'||value==='balance')this.wrap.set(value);}
 setEmphasis(event:Event):void{const value=this.value(event);if(value==='normal'||value==='strong'||value==='italic')this.emphasis.set(value);}
 setBadgePosition(event:Event):void{const value=this.value(event);if(this.badgePositions.includes(value as (typeof this.badgePositions)[number]))this.badgePosition.set(value as (typeof this.badgePositions)[number]);}
 setAvatarSource(event:Event):void{const value=this.value(event);this.avatarSource.set(value==='bad'?'/missing-avatar.png':value==='good'?'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="64" height="64"%3E%3Crect width="64" height="64" fill="navy"/%3E%3C/svg%3E':null);}
 setAvatarSize(event:Event):void{const value=this.value(event);if(value==='small'||value==='medium'||value==='large')this.avatarSize.set(value);}
 setWatermarkPosition(event:Event):void{const value=this.value(event);if(this.watermarkPositions.includes(value as WatermarkPosition))this.watermarkPosition.set(value as WatermarkPosition);}
 removeTag():void{this.tagRemovals.update(this.increment);this.tagVisible.set(false);}
}
