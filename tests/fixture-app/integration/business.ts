import {afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, signal, viewChild} from '@angular/core';
import {ActionControl, FieldControl, FormField, injectUiLocale} from '../../../.ui/generated/angular/core';
import {Icon, selected} from '../../../.ui/generated/angular/icons';
import {shape as info} from '../../../.ui/generated/angular/icons/info';
import {shape as closeIcon} from '../../../.ui/generated/angular/icons/x';
import {SortableList, CollectionItem} from '../../../.ui/generated/angular/sortable-list';
import {Disclosure} from '../../../.ui/generated/angular/disclosure';
import {DisclosureMotion, SortableListMotion} from '../../../.ui/generated/angular/motion';
import {Splitter, type InteractionCommit} from '../../../.ui/generated/angular/interaction';
import {ExecutionStatus, type ExecutionIntent} from '../../../.ui/generated/angular/execution';
import {ExecutionChannel, matchesAttempt, type Identity} from './transport';

type Id='A'|'B'|'C';
interface Layout {order:readonly Id[]; ratio:number}
function layout(value:unknown): Layout {
  const item=value as Layout;
  if (!Array.isArray(item.order) || item.order.length!==3 || [...item.order].sort().join(',')!=='A,B,C' ||
      !Number.isFinite(item.ratio) || item.ratio<30 || item.ratio>75) throw new Error('Invalid layout');
  return item;
}

@Component({
  selector:'fixture-business', standalone:true, changeDetection:ChangeDetectionStrategy.OnPush,
  providers:[selected(info, closeIcon)],
  imports:[ActionControl, FieldControl, FormField, Icon, SortableList, CollectionItem, Disclosure,
    DisclosureMotion, SortableListMotion, Splitter, ExecutionStatus],
  template:`
    <section data-business [attr.data-order]="order().join('')" [attr.data-queued]="queue().length"
      [attr.data-version]="save.version()" [attr.data-ready]="ready()" [attr.data-open]="active()">
      <header [class.compact]="narrow()">
        <h1>{{t('申請の審査','Request review')}}</h1>
        @if (narrow() && detail(); as item) {
          <p class="selection">
            <span>{{t('選択中','Selected')}}</span>
            <strong><bdi>{{item.id}} · {{item.name}}</bdi></strong>
            <strong><bdi dir="ltr">{{item.amount}}</bdi></strong>
          </p>
        }
        <p class="priority">{{t('優先順','Priority')}} <bdi dir="ltr">{{order().join(' → ')}}</bdi></p>
      </header>
      <ui-splitter [splitterId]="'review-'+generation()" [primaryLabel]="t('審査一覧','Queue')"
        [height]="narrow()?paneHeight():'viewport'"
        [secondaryLabel]="t('申請の詳細','Request details')" [orientation]="narrow()?'vertical':'horizontal'"
        [ratio]="ratio()" [minRatio]="30" [maxRatio]="75" [disabled]="!editable()" [collapsible]="false"
        (ratioChange)="ratio.set($event)" (ratioCommitted)="resize($event)">
        <div #requests uiSplitPrimary [class.condensed]="!narrow() && ratio()<40">
          <ui-sortable-list (focusin)="revealControl($event)" controlId="requests" keyField="id" labelField="name" [label]="t('審査の優先順','Review priority')"
            uiMotion="standard" [items]="rows()" [disabled]="!editable()" (itemsChange)="reorder($event)" (moved)="commit()">
            <ng-template uiCollectionItem [uiCollectionItemOf]="rows()" let-item let-position="index">
              <button type="button" [attr.data-detail]="item.id" [attr.aria-pressed]="active()===item.id"
                [attr.aria-labelledby]="'request-'+item.id" [attr.aria-describedby]="'amount-'+item.id"
                aria-controls="review-details" (click)="open(item.id,$event,heading)">
                <span class="identity">
                  <span class="position" aria-hidden="true">{{position+1}}</span>
                  <bdi [id]="'request-'+item.id">{{item.id}} · {{item.name}}</bdi>
                </span>
                <span class="price">
                  <bdi dir="ltr" [id]="'amount-'+item.id">{{item.amount}}</bdi>
                  <ui-icon name="info" />
                </span>
              </button>
              <ui-form-field [controlId]="'note-'+item.id" labelPosition="inline" requirementDisplay="required-only" [label]="t('メモ ','Note ')+item.id">
                <input uiFieldControl [attr.data-note]="item.id" [value]="notes[item.id]" (input)="note(item.id,$event)" />
              </ui-form-field>
            </ng-template>
          </ui-sortable-list>
        </div>
        <div #details id="review-details">
          <div class="actions">
            <h2 #heading tabindex="-1" [attr.aria-describedby]="save.blockedReason()?'review-access':null">{{detail()?.name??t('申請を選択','Choose a request')}}</h2>
            @if (detail()) {
              <button uiAction emphasis="tertiary" icon="x" data-close-detail [attr.aria-label]="t('詳細を閉じる','Close details')"
                (click)="close()"></button>
            }
          </div>
          @if (detail(); as item) {
            <div>
              <p class="team"><bdi>{{item.id}} · {{item.team}}</bdi></p>
              <p class="amount" [class.large]="!narrow() && detailWidthEm()>=13" [class.small]="detailWidthEm()<6"><bdi dir="ltr">{{item.amount}}</bdi></p>
            </div>
            <p class="check" [class.missing]="item.missing"><bdi>{{item.check}}</bdi></p>
            <ui-disclosure [title]="t('審査の確認事項','Review checklist')" uiMotion="standard"
              [open]="expanded()" (openChange)="expanded.set($event)">
              <p><bdi>{{item.proof}}</bdi></p>
            </ui-disclosure>
          }
        </div>
      </ui-splitter>
      <div class="settings actions">
        <p><bdi>{{t('優先順と区切り位置は自動で保存されます。メモはこのタブに残ります。',
                'Priority and pane size save automatically. Notes stay in this tab.')}}</bdi></p>
        <button uiAction emphasis="tertiary" size="small" data-refresh (click)="refresh()">{{t('権限を確認','Check access')}}</button>
      </div>
      @if (save.blockedReason(); as reason) {
        <p id="review-access" role="alert" data-blocked>{{reason==='permission' ?
          t('表示設定は閲覧のみです。変更は送信しません。審査責任者に権限を確認してください。',
            'Queue settings are view only. Changes are on hold. Ask the review lead for edit access.') :
          t('保存先に接続できません。接続後に権限を確認してください。',
            'Storage unavailable. Reconnect and check access.')}}</p>
      }
      @if (save.job(); as job) {
        <ui-execution-status [state]="job" [allowed]="save.allowed()" (intent)="recover($event)"
          [label]="t('審査一覧の表示設定','Queue settings')" [message]="message()" />
      } @else if (!ready()) {
        <p role="status">{{t('保存した表示設定を確認しています。','Checking saved settings.')}}</p>
      }
      @if (ready() && paused() && !save.blockedReason() && save.job()?.phase!=='unknown') {
        <div class="actions">
          <p data-unsent>{{t('未送信の変更','Pending changes')}} · {{queue().length}}</p>
          @if (remote(); as copy) {
            <p>{{t('共有版','Shared')}} {{save.remoteVersion()}} · {{copy.order.join(' → ')}} · {{round(copy.ratio)}}%</p>
            <button uiAction data-use-remote (click)="discard(copy)">{{t('共有版に戻す','Use shared settings')}}</button>
          }
          <button uiAction emphasis="primary" data-resume [disabled]="save.busy() || save.conflict() && !remote()"
            (click)="continueQueue()">{{save.conflict()?t('手元の設定で上書き','Overwrite with local settings'):
            t('未送信の変更を保存','Save pending changes')}}</button>
        </div>
      }
    </section>
  `,
  styles:`
    :host, section { display:block; min-inline-size:0; overflow-wrap:anywhere; }
    section { color:var(--ui-color-text); }
    header, .actions, .selection, .priority, [data-detail], .identity, .price {
      display:flex; flex-wrap:wrap; gap:var(--ui-space-control-gap); align-items:center; min-inline-size:0;
    }
    header, .actions, [data-detail] { justify-content:space-between; }
    h1, h2, p { margin:0; }
    h1, h2 { font-weight:var(--ui-weight-heading); line-height:var(--ui-leading-heading); text-wrap:balance; }
    h1 { font-size:var(--ui-text-page-title); }
    .compact h1 { font-size:var(--ui-text-heading); }
    h2 { font-size:var(--ui-text-section-title); scroll-margin-block:var(--ui-space-control-gap); }
    h2:focus-visible, [data-detail]:focus-visible { outline:var(--ui-border-focus) solid var(--ui-color-focus); outline-offset:var(--ui-border-focus-offset); }
    .settings, .priority, .selection span, .team { color:var(--ui-color-muted); font-size:var(--ui-text-small); }
    .priority bdi, .selection strong { color:var(--ui-color-text); font-weight:var(--ui-weight-control); }
    .selection { flex-basis:100%; font-size:var(--ui-text-small); }
    .selection strong:last-child { margin-inline-start:auto; }
    section > * + * { margin-block-start:var(--ui-space-control-gap); }
    ui-sortable-list { color:var(--ui-color-muted); font-size:var(--ui-text-small); line-height:var(--ui-leading-control); }
    [data-detail] {
      inline-size:100%; min-block-size:var(--ui-size-control); padding:var(--ui-space-control-gap);
      box-sizing:border-box; border:0; border-radius:var(--ui-radius-control); background:var(--ui-color-surface);
      color:var(--ui-color-text); font:inherit; font-weight:var(--ui-weight-control); font-size:var(--ui-text-subheading);
      line-height:var(--ui-leading-heading); cursor:pointer; text-align:start; text-wrap:balance; overflow-wrap:anywhere;
      scroll-margin-block:var(--ui-space-control-gap);
    }
    [data-detail]:hover, [data-detail][aria-pressed=true] { background:var(--ui-color-selected-surface); }
    .position {
      display:grid; place-items:center; inline-size:var(--ui-size-control); min-block-size:var(--ui-size-control);
      line-height:var(--ui-leading-heading);
      font-size:var(--ui-text-small); color:var(--ui-color-muted); background:var(--ui-color-background); border-radius:var(--ui-radius-pill);
    }
    [aria-pressed=true] .position { background:var(--ui-color-action); color:var(--ui-color-on-action); }
    .price { margin-inline-start:auto; font-variant-numeric:tabular-nums; }
    .price ui-icon { color:var(--ui-color-link); }
    .condensed [data-detail] { padding-inline:calc(var(--ui-space-control-gap) / 2); }
    .condensed .price { font-size:var(--ui-text-small); }
    [aria-pressed=true] .identity bdi { font-weight:var(--ui-weight-heading); color:var(--ui-color-selected-text); }
    ui-form-field { margin-block:var(--ui-space-control-gap) 0; }
    [role=alert] { background:var(--ui-color-warning-surface); color:var(--ui-color-warning); padding:var(--ui-space-field); }
    #review-details { display:grid; grid-template-columns:minmax(0,1fr); gap:var(--ui-space-control-gap); padding:var(--ui-space-control-gap); }
    [data-close-detail] { padding:0; }
    .amount { font-size:var(--ui-text-section-title); font-weight:var(--ui-weight-heading); font-variant-numeric:tabular-nums; }
    .amount.small { font-size:var(--ui-text-caption); }
    .amount.large { font-size:var(--ui-text-display); }
    .check { padding-block:var(--ui-space-control-gap); border-block-start:var(--ui-border-control) solid var(--ui-color-divider); }
    .check.missing {
      padding-inline:var(--ui-space-control-gap); border:0; border-radius:var(--ui-radius-control);
      background:var(--ui-color-warning-surface); color:var(--ui-color-warning); font-weight:var(--ui-weight-control);
    }
  `,
})
export class BusinessApp {
  private readonly locale=injectUiLocale();
  protected t(ja:string,en:string) {return this.locale().locale.startsWith('ja')?ja:en;}
  protected readonly save=new ExecutionChannel('business');
  protected readonly ready=signal(false);
  protected readonly paused=signal(false);
  protected readonly remote=signal<Layout|null>(null);
  protected readonly queue=signal<readonly Layout[]>([]);
  protected readonly order=signal<readonly Id[]>(['A','B','C']);
  protected readonly ratio=signal(55);
  protected readonly active=signal<Id|null>('A');
  protected readonly generation=signal(0);
  protected readonly expanded=signal(true);
  protected readonly editable=computed(()=>this.ready() && !this.paused() && !this.save.blockedReason());
  protected readonly rows=computed(()=>{
    const cases={
      A:{id:'A' as const,name:this.t('出張費','Travel'),amount:'¥42,600',team:this.t('営業部','Sales'),missing:false,
        check:this.t('出張日と宿泊数を照合してください。','Compare travel dates and nights booked.'),
        proof:this.t('交通費と宿泊費の明細があります。','Rail and hotel receipts attached.')},
      B:{id:'B' as const,name:this.t('備品購入','Equipment'),amount:'¥18,200',team:this.t('開発部','Engineering'),missing:true,
        check:this.t('見積書が未提出です。','The quotation is missing.'),
        proof:this.t('購入を承認する前に、申請者へ見積書を依頼してください。','Request the quotation before approval.')},
      C:{id:'C' as const,name:this.t('研修参加','Training'),amount:'¥35,000',team:this.t('人事部','People'),missing:false,
        check:this.t('受講日と参加者を照合してください。','Check course date and attendees.'),
        proof:this.t('受講案内と参加者名簿があります。','Course invitation and roster attached.')},
    };
    return this.order().map(id=>cases[id]);
  });
  protected readonly detail=computed(()=>this.rows().find(item=>item.id===this.active()));
  protected readonly round=Math.round;
  protected readonly notes:Record<Id,string>={A:'',B:'',C:''};
  private readonly screen=matchMedia('(max-width: 48rem)');
  protected readonly narrow=signal(this.screen.matches);
  protected readonly paneHeight=signal(window.innerHeight);
  private readonly requests=viewChild.required<ElementRef<HTMLElement>>('requests');
  private readonly details=viewChild.required<ElementRef<HTMLElement>>('details');
  protected readonly detailWidthEm=signal(0);
  private confirmedRatio=55;
  private attempt?:Identity;
  private queueVersion=0;
  private origin?:HTMLButtonElement;
  private readonly lifetime=new AbortController();

  constructor() {
    window.addEventListener('resize',()=>this.paneHeight.set(window.innerHeight),{signal:this.lifetime.signal});
    this.screen.addEventListener('change',()=>{
      this.invalidate();
      this.narrow.set(this.screen.matches);
    },{signal:this.lifetime.signal});
    inject(DestroyRef).onDestroy(()=>{this.lifetime.abort();this.save.stop();});
    afterNextRender(()=>{
      const requests=this.requests().nativeElement,details=this.details().nativeElement;
      const observer=new ResizeObserver(entries=>{
        for (const {target,contentRect} of entries) {
          if(target===details) {
            this.detailWidthEm.set(contentRect.width/parseFloat(getComputedStyle(details).fontSize));
          } else {
            // A row may still be moving when its new size is reported. Respect any intervening focus change.
            const note=requests.querySelector('[data-note]:focus');
            if(note)void Promise.allSettled(requests.getAnimations({subtree:true}).map(move=>move.finished)).then(()=>{
              if(note===document.activeElement)note.scrollIntoView({block:'center',inline:'nearest'});
            });
          }
        }
      });
      observer.observe(requests);
      observer.observe(details);
      this.lifetime.signal.addEventListener('abort',()=>observer.disconnect(),{once:true});
    });
    for (const id of ['A','B','C'] as const) this.notes[id]=sessionStorage.getItem(this.save.base+'/note/'+id)??'';
    void this.restore();
  }

  private async restore() {
    if (this.save.busy() || this.lifetime.signal.aborted) return;
    // Keep a shared layout and its revision together. If reading the new
    // revision fails, refresh must read the state before either choice returns.
    this.ready.set(false);
    this.remote.set(null);
    const saved=sessionStorage.getItem(this.save.base+'/queue');
    const cache=saved?JSON.parse(saved):null;
    await this.save.restore((document,pending,confirmed)=>{
      const shared=layout(document);
      const proposals:Layout[]=cache?cache.items.map(layout):[];
      this.attempt=cache?.attempt;
      this.queueVersion=cache?.version??this.save.version();
      if (confirmed?.phase==='succeeded') {
        proposals.shift();
        this.attempt=undefined;
        this.queueVersion=confirmed.version;
      }
      this.setQueue(proposals);
      this.apply(proposals.at(-1)??shared);
      if (!pending) {
        // Only an explicit conflict resolution may rebase queued changes.
        const stale=!!proposals.length && this.queueVersion!==this.save.remoteVersion();
        this.save.conflict.set(stale);
        this.save.version.set(stale?this.queueVersion:this.save.remoteVersion());
        if (stale) this.remote.set(shared);
        if (!proposals.length && this.save.job()?.phase==='failed') this.save.job.set(null);
      }
      this.paused.set(!!pending||!!proposals.length);
      this.ready.set(true);
    },cache?.attempt);
  }
  protected note(id:Id,event:Event) {
    this.notes[id]=(event.target as HTMLInputElement).value;
    sessionStorage.setItem(this.save.base+'/note/'+id,this.notes[id]);
  }
  protected message() {
    if (this.save.conflict()) return this.t('別の版が保存されています。手元の変更を保持しました。','Shared settings changed. Local changes kept.');
    if (this.save.job()?.phase==='unknown') return this.t('送信した設定の結果を照会してください。','Check the previous change before saving again.');
    if (this.save.job()?.phase==='failed') return this.t('設定を保存できませんでした。メモは残っています。','Save failed. Notes are intact.');
    return this.t('保存版 ','Saved version ')+this.save.version()+this.t(' ・保存待ち ',' · Pending ')+this.queue().length;
  }
  private invalidate() {
    this.generation.update(n=>n+1);
    this.ratio.set(this.confirmedRatio);
    // Invalidate a list preview without replacing keyed inputs.
    this.order.update(order=>[...order]);
  }
  protected revealControl(event:FocusEvent) {
    const target=event.target;
    if(target instanceof HTMLElement && target.matches(':focus-visible')) {
      const center=this.narrow() && target.matches('[data-collection-control],[data-detail]');
      target.scrollIntoView({block:center?'center':'nearest',inline:'nearest'});
    }
  }
  protected open(id:Id,event:Event,heading:HTMLElement) {
    this.invalidate();
    this.active.set(id);
    this.origin=event.currentTarget as HTMLButtonElement;
    this.expanded.set(true);
    heading.focus({preventScroll:true});
    heading.scrollIntoView({block:'center',inline:'nearest'});
    void this.refresh();
  }
  protected close() {
    this.invalidate();
    this.active.set(null);
    (this.origin??document.querySelector<HTMLButtonElement>('[data-detail=A]'))?.focus();
  }
  protected async refresh() {
    if (!this.ready()) {await this.restore();return;}
    await this.save.refreshPermission();
    if (this.save.blockedReason()) this.invalidate();
  }
  protected resize(change:InteractionCommit<number>) {
    if (!this.editable() || change.value===this.confirmedRatio) return;
    this.confirmedRatio=change.value;
    this.commit();
  }
  protected reorder(items:readonly {id:Id}[]) {
    if (this.editable()) this.order.set(items.map(item=>item.id));
  }
  private setQueue(items:readonly Layout[]) {
    if (!items.length) this.attempt=undefined;
    sessionStorage.setItem(this.save.base+'/queue',JSON.stringify({items,version:this.queueVersion,attempt:this.attempt}));
    this.queue.set(items);
  }
  protected commit() {
    if (!this.editable()) return;
    if (!this.queue().length) this.queueVersion=this.save.version();
    this.setQueue([...this.queue(),{ratio:this.confirmedRatio,order:this.order()}]);
    void this.drain();
  }
  private apply(value:Layout) {
    this.confirmedRatio=value.ratio;
    this.ratio.set(value.ratio);
    this.order.set(value.order);
  }
  protected discard(shared:Layout) {
    this.setQueue([]);
    this.apply(shared);
    this.save.version.set(this.save.remoteVersion());
    this.save.conflict.set(false);
    this.save.job.set(null);
    this.remote.set(null);
    this.paused.set(false);
  }
  protected continueQueue() {
    if (!this.ready() || this.save.busy() || (this.save.conflict() && !this.remote())) return;
    this.paused.set(false);
    void this.drain();
  }
  protected recover(intent:ExecutionIntent) {
    if (this.save.busy()) return;
    this.paused.set(false);
    void this.drain(intent);
  }
  private async drain(intent?:ExecutionIntent) {
    if (this.save.busy()) return;
    while (this.queue().length || intent) {
      const result=await this.save.submit(this.queue()[0],intent,{
        overwrite:this.save.conflict(),
        issued:attempt=>{this.attempt=attempt;this.queueVersion=attempt.expected;this.setQueue(this.queue());},
      });
      if (this.lifetime.signal.aborted) return;
      if (result?.phase!=='succeeded') {
        this.paused.set(true);
        if (this.save.conflict()) await this.restore();
        return;
      }
      if (!matchesAttempt(this.attempt,result)) {
        // Reconcile the local queue against the other tab's revision.
        this.paused.set(true);
        await this.restore();
        return;
      }
      intent=undefined;
      this.remote.set(null);
      this.attempt=undefined;
      this.queueVersion=result.version;
      this.setQueue(this.queue().slice(1));
      if (this.save.conflict()) {
        this.paused.set(true);
        await this.restore();
        return;
      }
      if (this.save.blockedReason()) {this.paused.set(!!this.queue().length);return;}
    }
  }
}
