import { ChangeDetectionStrategy, Component, effect, ElementRef, signal, viewChild } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { ToggleButton } from '../../.ui/generated/angular/action-tools';
import { FieldControl, FormField } from '../../.ui/generated/angular/forms';
import {
  MoveHandle, ResizeHandle, Splitter, type InteractionCommit, type PanelRect,
} from '../../.ui/generated/angular/interaction';

@Component({
  selector: 'fixture-app', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, ToggleButton, FieldControl, FormField, MoveHandle, ResizeHandle, Splitter],
  host: { '(window:resize)': 'viewportChanged()' },
  template: `
    <main class="fixture-main" [attr.data-ui-profile]="dense() ? 'dense' : 'guided'" [dir]="rtl() ? 'rtl' : 'ltr'">
      <header>
        <p class="eyebrow">申請管理　／　出張精算</p>
        <h1>申請額と領収書を照合する</h1>
        <p>往復の金額を比べて、申請者に確認したい点をメモに残してください。</p>
        <button #opener uiAction id="open" [attr.aria-expanded]="open()" (click)="toggleMemo()">
          {{open() ? '照合メモを閉じる' : '照合メモを開く'}}
        </button>
      </header>

      <ui-splitter splitterId="review" primaryLabel="申請内容" secondaryLabel="領収書"
        [orientation]="narrow() ? 'vertical' : 'horizontal'" [collapsible]="false"
        [minRatio]="25" [maxRatio]="75" [disabled]="locked()"
        [ratio]="ratio()" (ratioChange)="ratio.set($event)" (ratioCommitted)="commitRatio($event)">
        <div uiSplitPrimary>
          <h2>申請内容</h2>
          <p class="amount"><bdi>28,900 円</bdi></p>
          <dl>
            <div><dt>往路</dt><dd><bdi>東京 → 新大阪　14,450 円</bdi></dd></div>
            <div><dt>復路</dt><dd><bdi>新大阪 → 東京　14,450 円</bdi></dd></div>
          </dl>
        </div>
        <div>
          <h2>領収書</h2>
          <p class="amount"><bdi>29,100 円</bdi></p>
          <dl>
            <div><dt>往路</dt><dd><bdi>12月8日　14,450 円</bdi></dd></div>
            <div><dt>復路</dt><dd><bdi>12月9日　14,650 円</bdi></dd></div>
          </dl>
          <ui-form-field controlId="reference" label="照合先の伝票番号">
            <input uiFieldControl>
          </ui-form-field>
        </div>
      </ui-splitter>

      <section aria-labelledby="settings">
        <h2 id="settings">表示と操作</h2>
        <p id="instructions">境界線やメモの操作ボタンをドラッグできます。矢印キーでは一段階ずつ変更します。
          位置を試すにはスペースキーを押してから矢印キーで調整し、Enter で確定、Esc で取り消します。</p>
        <div class="fixture-actions">
          <button uiToggleButton id="lock" label="配置の固定" onLabel="オン" offLabel="オフ" [(checked)]="locked"></button>
          <button uiToggleButton id="dense" label="高密度表示" onLabel="オン" offLabel="オフ" [(checked)]="dense"></button>
          <button uiToggleButton id="rtl" label="右から左" onLabel="オン" offLabel="オフ" [(checked)]="rtl"></button>
          <button uiAction id="reset" [disabled]="locked()" (click)="reset()">配置を初期化</button>
        </div>
        <p role="status" class="fixture-secondary"><bdi>申請内容の表示比率 <span id="confirmed">{{confirmedRatio()}}</span>%。
          比率の確定 <span id="ratios">{{ratios()}}</span> 回、メモの配置確定 <span id="positions">{{positions()}}</span> 回。</bdi></p>
      </section>

      @if (open()) {
        <section #memo id="memo" aria-labelledby="memo-title" (keydown.escape)="toggleMemo()">
          <div class="memo-heading">
            <h2 id="memo-title">照合メモ</h2>
            <button uiAction id="close" (click)="toggleMemo()">メモを閉じる</button>
          </div>
          <div class="fixture-actions">
            <button uiAction uiMoveHandle id="move" [target]="memo" [uiHandleRevision]="revision()" aria-describedby="instructions"
              [uiHandleDisabled]="locked()" [disabled]="locked()" (rectChange)="place(memo, $event)"
              (rectCommitted)="commitRect($event)">移動</button>
            <button uiAction uiResizeHandle id="resize" [target]="memo" [uiHandleRevision]="revision()" aria-describedby="instructions"
              [uiHandleDisabled]="locked()" [disabled]="locked()" (rectChange)="place(memo, $event)"
              (rectCommitted)="commitRect($event)">サイズ変更</button>
          </div>
          <p class="preview-help">仮調整中。Enter で確定、Esc で取り消します。</p>
          <p class="fixture-secondary">この画面ではメモを閉じても入力が残ります。</p>
          <ui-form-field controlId="draft" label="申請者への確認事項">
            <textarea uiFieldControl rows="3" [value]="draft()" (input)="edit($event)"></textarea>
          </ui-form-field>
        </section>
      }
    </main>
  `,
  styles: `
    main { display: grid; gap: var(--ui-space-section); overflow-wrap: anywhere; }
    main > * { min-inline-size: 0; }
    h1, h2 { line-height: var(--ui-leading-heading); font-weight: var(--ui-weight-heading); }
    h1 { font-size: var(--ui-text-page-title); margin-block-end: var(--ui-space-field); }
    h2 { font-size: var(--ui-text-section-title); margin-block-end: var(--ui-space-control-gap); }
    .eyebrow { color: var(--ui-color-link); font-size: var(--ui-text-small); margin-block-end: var(--ui-space-control-gap); }
    .amount { font-size: var(--ui-text-heading); font-weight: var(--ui-weight-heading); font-variant-numeric: tabular-nums; }
    dl, .fixture-actions { margin-block-end: var(--ui-space-field); }
    dl > div { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--ui-space-control-gap);
      padding-block: var(--ui-space-control-y); border-block-start: var(--ui-border-control) solid var(--ui-color-border); }
    dt { color: var(--ui-color-muted); }
    #memo { position: fixed; left: var(--ui-space-control-gap); top: var(--ui-space-control-gap);
      inline-size: min(var(--ui-size-drawer-inline), calc(100vw - 2 * var(--ui-space-control-gap)));
      min-inline-size: min(var(--ui-size-dialog-min), calc(100vw - 2 * var(--ui-space-control-gap)));
      block-size: min(var(--ui-size-drawer-block), calc(100dvh - 2 * var(--ui-space-control-gap)));
      min-block-size: min(var(--ui-size-overlay-min), 100dvh); max-block-size: 100dvh;
      padding: var(--ui-space-field); border: var(--ui-border-control) solid var(--ui-color-border);
      border-radius: var(--ui-radius-surface); background: var(--ui-color-surface);
      box-shadow: 0 0 var(--ui-size-elevation-blur) var(--ui-color-shadow); overflow: auto; }
    .memo-heading { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;
      gap: var(--ui-space-control-gap); margin-block-end: var(--ui-space-control-gap); }
    .memo-heading h2 { margin: 0; }
    .preview-help, #memo:has([data-interaction="keyboard"]) .fixture-secondary { display: none; }
    #memo:has([data-interaction="keyboard"]) .preview-help { display: block; }
    #move { cursor: move; }
    #resize { cursor: nwse-resize; }
    #memo button:disabled { cursor: default; }
    #memo .fixture-secondary, .preview-help { margin-block: var(--ui-space-control-gap); }
    textarea { resize: none; }
  `,
})
export class InteractionCatalog {
  protected readonly dense = signal(false);
  protected readonly rtl = signal(false);
  protected readonly narrow = signal(matchMedia('(max-width: 760px)').matches);
  protected readonly locked = signal(false);
  protected readonly open = signal(false);
  protected readonly draft = signal('');
  protected readonly ratio = signal(50);
  protected readonly confirmedRatio = signal(50);
  protected readonly ratios = signal(0);
  protected readonly positions = signal(0);
  protected readonly revision = signal(0);
  private readonly opener = viewChild.required('opener', {read: ElementRef});
  private readonly note = viewChild<ElementRef<HTMLElement>>('memo');
  private confirmedRect: PanelRect | null = null;

  constructor() {
    effect(() => {
      const note = this.note()?.nativeElement;
      if (!note) return;
      if (this.confirmedRect) this.place(note, this.confirmedRect);
      note.querySelector('textarea')?.focus();
    });
  }

  protected edit(event: Event): void { this.draft.set((event.target as HTMLTextAreaElement).value); }
  protected toggleMemo(): void {
    this.open.update(value => !value);
    if (!this.open()) this.opener().nativeElement.focus();
  }

  // Apply only viewport geometry emitted by the handles. A preview is never a saved layout.
  protected place(note: HTMLElement, rect: PanelRect): void {
    Object.assign(note.style, {
      left: rect.left + 'px', top: rect.top + 'px', width: rect.width + 'px', height: rect.height + 'px',
    });
  }
  protected commitRect(event: InteractionCommit<PanelRect>): void {
    this.confirmedRect = event.value;
    this.positions.update(n => n + 1);
  }
  protected commitRatio(event: InteractionCommit<number>): void {
    this.confirmedRatio.set(Math.round(event.value * 10) / 10);
    this.ratios.update(n => n + 1);
  }
  protected reset(): void {
    this.ratio.set(50);
    this.confirmedRatio.set(50);
    this.resetNote();
  }
  protected viewportChanged(): void {
    this.narrow.set(matchMedia('(max-width: 760px)').matches);
    this.resetNote();
  }
  private resetNote(): void {
    this.revision.update(value => value + 1);
    this.confirmedRect = null;
    const note = this.note()?.nativeElement;
    for (const property of ['width', 'height', 'top', 'left']) note?.style.removeProperty(property);
  }
}
