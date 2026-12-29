import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ActionControl, ActionLink } from '../../.ui/generated/angular/action-control';
import { Breadcrumb, Navigation, NavigationItem } from '../../.ui/generated/angular/navigation';
import { FieldControl, FormField } from '../../.ui/generated/angular/core';

@Component({
  selector: 'fixture-layout-regressions',
  imports: [ActionControl, ActionLink, Breadcrumb, FieldControl, FormField, Navigation, NavigationItem],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host { display: block; min-inline-size: 0; }
    .layout-action-examples { display: grid; gap: var(--ui-space-field); min-inline-size: 0; }
    .layout-action-examples > div { min-inline-size: 0; }
  `,
  template: `
    <section class="fixture-basic-parts" aria-labelledby="layout-regressions-title">
      <h2 id="layout-regressions-title">レイアウトの回帰検証</h2>

      <section aria-labelledby="hidden-checkbox-title">
        <h3 id="hidden-checkbox-title">確認欄の表示と入力保持</h3>
        <label class="fixture-checkbox-label" for="layout-confirmation-hidden">
          <input id="layout-confirmation-hidden" type="checkbox" [checked]="confirmationHidden()"
            (change)="confirmationHidden.set(checked($event))">追加の確認欄を非表示にする
        </label>
        <ui-form-field data-testid="layout-confirmation-field" controlId="layout-confirmation"
          label="追加書類を確認しました" [hidden]="confirmationHidden()">
          <input uiFieldControl type="checkbox" [checked]="confirmed()" (change)="confirmed.set(checked($event))">
        </ui-form-field>
        <button uiAction data-testid="layout-after-confirmation">確認後の操作</button>
      </section>

      <section aria-labelledby="long-navigation-title">
        <h3 id="long-navigation-title">長い移動先のラベル</h3>
        <label class="fixture-checkbox-label" for="layout-navigation-hidden">
          <input id="layout-navigation-hidden" type="checkbox" [checked]="navigationHidden()"
            (change)="navigationHidden.set(checked($event))">長い移動先のナビを非表示にする
        </label>
        <nav uiNavigation label="長い移動先のメニュー" data-testid="layout-navigation" [hidden]="navigationHidden()">
          <ul>
            <li><a uiNavigationItem data-testid="layout-nav-japanese" href="#layout-navigation-japanese"
              [currentPage]="navigationDestination() === 'japanese'" (click)="navigationDestination.set('japanese')">申請内容と承認履歴を確認する</a></li>
            <li><a uiNavigationItem data-testid="layout-nav-ascii" href="#layout-navigation-ascii"
              [currentPage]="navigationDestination() === 'ascii'" (click)="navigationDestination.set('ascii')">ReviewApplicationDetailsAndApprovalHistoryBeforeContinuing</a></li>
          </ul>
        </nav>
        <nav uiBreadcrumb label="長い移動先のパンくず" data-testid="layout-breadcrumb" [hidden]="navigationHidden()">
          <ol>
            <li><a uiNavigationItem data-testid="layout-breadcrumb-japanese" href="#layout-navigation-japanese"
              [currentPage]="navigationDestination() === 'japanese'" (click)="navigationDestination.set('japanese')">申請内容と承認履歴を確認する</a></li>
            <li><a uiNavigationItem data-testid="layout-breadcrumb-ascii" href="#layout-navigation-ascii"
              [currentPage]="navigationDestination() === 'ascii'" (click)="navigationDestination.set('ascii')">ReviewApplicationDetailsAndApprovalHistoryBeforeContinuing</a></li>
          </ol>
        </nav>
        <p id="layout-navigation-japanese">申請内容と承認履歴の確認位置</p>
        <p id="layout-navigation-ascii">次の手続きの履歴確認位置</p>
      </section>

      <section aria-labelledby="long-action-title">
        <h3 id="long-action-title">長い操作ラベルと処理中表示</h3>
        <label class="fixture-checkbox-label" for="layout-actions-busy">
          <input id="layout-actions-busy" type="checkbox" [checked]="actionsBusy()"
            (change)="actionsBusy.set(checked($event))">長いラベルの操作を処理中にする
        </label>
        <div class="layout-action-examples" data-testid="layout-action-examples">
          <div><button uiAction data-testid="layout-japanese-button" [busy]="actionsBusy()"
            (click)="buttonCount.update(increment)">申請内容を確認して次の手続きに進む</button></div>
          <div><a uiAction data-testid="layout-japanese-link" href="#layout-action-destination" [busy]="actionsBusy()"
            (click)="linkCount.update(increment)" (auxclick)="linkCount.update(increment)">申請内容を確認して次の手続きに進む</a></div>
          <div><button uiAction data-testid="layout-ascii-button" [busy]="actionsBusy()"
            (click)="buttonCount.update(increment)">ReviewApplicationDetailsBeforeContinuingToTheNextStep</button></div>
          <div><a uiAction data-testid="layout-ascii-link" href="#layout-action-destination" [busy]="actionsBusy()"
            (click)="linkCount.update(increment)" (auxclick)="linkCount.update(increment)">ReviewApplicationDetailsBeforeContinuingToTheNextStep</a></div>
        </div>
        <div class="fixture-counters" role="group" aria-label="長いラベルの操作回数">
          <p data-testid="layout-button-count">ボタン操作: {{ buttonCount() }}</p>
          <p data-testid="layout-link-count">リンク操作: {{ linkCount() }}</p>
        </div>
        <p id="layout-action-destination">次の手続きの確認位置</p>
      </section>
    </section>
  `,
})
export class LayoutRegressionsFixture {
  readonly navigationHidden = signal(false);
  readonly navigationDestination = signal<'japanese' | 'ascii'>('japanese');
  readonly confirmationHidden = signal(false);
  readonly confirmed = signal(false);
  readonly actionsBusy = signal(false);
  readonly buttonCount = signal(0);
  readonly linkCount = signal(0);
  readonly increment = (count: number): number => count + 1;

  checked(event: Event): boolean { return (event.target as HTMLInputElement).checked; }
}
