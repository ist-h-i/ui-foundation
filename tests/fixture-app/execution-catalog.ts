import {ChangeDetectionStrategy, Component, computed, DestroyRef, effect, ElementRef, inject, signal, viewChild} from '@angular/core';
import {ActionControl} from '../../.ui/generated/angular/action-control';
import {ToggleButton} from '../../.ui/generated/angular/action-tools';
import {UiLocaleScope, UiStableMessagePipe} from '../../.ui/generated/angular/core';
import {Disclosure} from '../../.ui/generated/angular/disclosure';
import {ExecutionStatus, type ExecutionPhase} from '../../.ui/generated/angular/execution';
import {FieldControl, FormField} from '../../.ui/generated/angular/forms';
import {ExecutionReview} from './execution-review';

@Component({
  selector: 'fixture-app', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, ToggleButton, UiLocaleScope, UiStableMessagePipe, Disclosure, ExecutionStatus, FormField, FieldControl],
  template: `
    <main class="fixture-main" [attr.data-ui-profile]="dense() ? 'dense' : 'guided'" [dir]="rtl() ? 'rtl' : 'ltr'"
      [uiLocale]="{locale: english() ? 'en-US' : 'ja-JP'}">
      <header>
        <p class="eyebrow">{{ t('申請管理　／　12月分', 'Applications / December') }}</p>
        <h1>{{ t('出張精算の確認', 'Review travel expenses') }}</h1>
        <p>{{ t('交通費の承認と領収書の照合は、個別に進められます。', 'Decide on the fare and verify receipts independently.') }}</p>
      </header>
      @if (review.visible()) {
        <div class="jobs">
          <ui-execution-status id="travel" [label]="travelLabel()" [state]="review.travel()" [message]="travelMessage()"
            [allowed]="review.allowed()" (intent)="review.act($event)">
            <p #evidence tabindex="-1" class="evidence"><bdi>{{ t('東京 → 新大阪　往復 28,900 円', 'Tokyo to Shin-Osaka · Round trip JPY 28,900') }}</bdi></p>
            @if (review.travel().phase === 'review' && !review.canDecide()) {
              <p>{{ review.busy() ? t('権限を確認しています。', 'Checking permissions.')
                : review.accessUnknown() ? t('現在の権限を確認できません。', 'Unable to check current permissions.')
                : t('承認と差し戻しの権限がありません。', 'You cannot approve or return this request.') }}</p>
              <button #recheck uiAction [busy]="review.busy()" [retainFocusWhileBusy]="true" (click)="review.refreshAccess()">
                {{ t('権限を再確認', 'Check permissions') }}
              </button>
            }
            <ui-form-field controlId="memo" [label]="t('引き継ぎメモ', 'Handover note')">
              <input uiFieldControl [value]="draft()" (input)="edit($event)">
            </ui-form-field>
          </ui-execution-status>
          <ui-execution-status id="receipts" [label]="receiptsLabel()" [state]="review.receipts()" [message]="receiptsMessage()"
            [allowed]="review.recovery" (intent)="review.act($event)">
            @if (review.receipts().completed > 0) {
              <ul>
                @for (name of receipts().slice(0, review.receipts().completed); track $index) {
                  <li><bdi>{{ name }}</bdi></li>
                }
              </ul>
            }
          </ui-execution-status>
        </div>
        <ui-disclosure [title]="t('実行履歴（直近20件）', 'Activity (last 20 updates)')">
          <ol>
            @for (event of review.history(); track event) {
              <li><bdi>{{ event.key === 'travel' ? travelLabel() : receiptsLabel() }}</bdi>
                <bdi>#{{ event.requestId }}</bdi> · {{ phase(event.phase) | uiStableMessage }} · <bdi>{{ event.completed }}</bdi></li>
            }
          </ol>
        </ui-disclosure>
      } @else {
        <p role="status">{{ t('表示を終了しました。処理は取り消されません。', 'View closed. Processing has not been cancelled.') }}</p>
      }
      <div class="fixture-actions">
        <button uiAction id="view" (click)="review.visible() ? review.leave() : review.resume()">
          {{ review.visible() ? t('作業画面を閉じる', 'Close view') : t('確認に戻る', 'Resume review') }}
        </button>
        <button uiAction id="language" (click)="english.set(!english())">{{ t('English', '日本語') }}</button>
        <button uiToggleButton id="dense" [label]="t('高密度表示', 'Dense layout')" [onLabel]="t('オン','On')" [offLabel]="t('オフ','Off')" [(checked)]="dense"></button>
        <button uiToggleButton id="rtl" [label]="t('右から左', 'Right to left')" [onLabel]="t('オン','On')" [offLabel]="t('オフ','Off')" [(checked)]="rtl"></button>
      </div>
    </main>
  `,
  styles: `
    main { display: grid; gap: var(--ui-space-section); overflow-wrap: anywhere; }
    main > * { min-inline-size: 0; }
    .jobs { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--ui-size-dialog-min)), 1fr));
      gap: var(--ui-space-field); }
    h1 { font-size: var(--ui-text-page-title); font-weight: var(--ui-weight-heading); line-height: var(--ui-leading-heading); }
    .eyebrow { color: var(--ui-color-link); font-size: var(--ui-text-small); margin-block-end: var(--ui-space-control-gap); }
    ui-execution-status ui-form-field { margin-block-end: 0; }
    .evidence { font-weight: var(--ui-weight-heading); }
    p { margin: 0; }
    ol, ul { padding-inline-start: var(--ui-space-section); list-style: decimal; }
    li { padding-block: var(--ui-space-control-gap); border-block-end: var(--ui-border-control) solid var(--ui-color-border); }
    .fixture-actions { border-block-start: var(--ui-border-control) solid var(--ui-color-border); padding-block-start: var(--ui-space-field); }
  `,
})
export class ExecutionCatalog {
  protected readonly review = new ExecutionReview();
  protected readonly dense = signal(false);
  protected readonly rtl = signal(false);
  protected readonly english = signal(false);
  protected readonly draft = signal('');
  protected readonly travelLabel = computed(() => this.t('交通費の申請', 'Fare request'));
  protected readonly receiptsLabel = computed(() => this.t('領収書の照合', 'Receipt verification'));
  protected readonly receipts = computed(() => this.english() ? ['Outbound', 'Return', 'Hotel'] : ['往路', '復路', '宿泊費']);
  protected readonly travelMessage = computed(() => {
    switch (this.review.travel().phase) {
      case 'review': return this.t('承認すると経理へ提出します。差し戻すと申請者に修正を依頼します。', 'Approval sends the request to accounting. Return it to ask for corrections.');
      case 'succeeded': return this.t('経理へ提出しました。', 'Sent to accounting.');
      case 'returned': return this.t('申請者に修正を依頼しました。', 'Corrections requested.');
      case 'running': return this.t('経路を確認しています。', 'Checking the itinerary.');
      default: return this.pendingMessage(this.review.travel().phase);
    }
  });
  protected readonly receiptsMessage = computed(() => {
    switch (this.review.receipts().phase) {
      case 'failed': return this.t('領収書を照合できませんでした。再試行できます。', 'Receipt verification failed. You can retry.');
      case 'partial': return this.t('宿泊費の領収書が未確認です。再試行では宿泊費だけを照合します。', 'The hotel receipt is missing. Retry checks only that receipt.');
      case 'succeeded': return this.t('すべての領収書を照合しました。', 'All receipts verified.');
      case 'running': return this.t('領収書を照合しています。', 'Verifying receipts.');
      default: return this.pendingMessage(this.review.receipts().phase);
    }
  });
  private readonly recheck = viewChild('recheck', {read: ElementRef});
  private readonly evidence = viewChild<ElementRef<HTMLElement>>('evidence');

  constructor() {
    inject(DestroyRef).onDestroy(() => this.review.leave());
    effect(() => {
      const button = this.recheck()?.nativeElement;
      if (this.review.canDecide() && button && button.ownerDocument.activeElement === button) {
        this.evidence()?.nativeElement.focus();
      }
    });
  }
  protected phase(value: ExecutionPhase) { return `uiFoundation.execution.${value}` as const; }
  protected edit(event: Event): void { this.draft.set((event.target as HTMLInputElement).value); }
  protected t(ja: string, en: string): string { return this.english() ? en : ja; }
  private pendingMessage(phase: ExecutionPhase): string {
    return phase === 'unknown' ? this.t('応答を確認できません。再送せずに結果を照会してください。', 'No confirmation received. Check the result without resending.')
      : this.t('処理結果の確認を待っています。', 'Waiting for confirmation.');
  }
}
