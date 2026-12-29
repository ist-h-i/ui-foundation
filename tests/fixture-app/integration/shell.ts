import {ChangeDetectionStrategy, Component, inject, InjectionToken, type Type} from '@angular/core';
import {integrationUrl} from './url';
import {NgComponentOutlet} from '@angular/common';
import {UiLocaleScope} from '../../../.ui/generated/angular/core';
import {Navigation, NavigationItem} from '../../../.ui/generated/angular/navigation';

// The same shell can bootstrap one isolated consumer without importing the other four.
export const INTEGRATION_VIEW = new InjectionToken<Type<unknown>|null>('Integration view');
const query = new URLSearchParams(location.search);
export const english = query.get('lang')==='en';
export const t = (ja:string,en:string) => english ? en : ja;
const pages = [
  ['business','審査リスト','Reviews','申請の優先順位を変更し、審査の続きを開く。','Reorder requests and resume a review.'],
  ['agents','ジョブ監視','Jobs','並行処理の進捗を追い、承認結果を確認する。','Follow concurrent jobs and verify decisions.'],
  ['editor','時間軸スタジオ','Studio','図面に動きを付け、保存した版と比較する。','Animate a drawing and compare revisions.'],
  ['analysis','観測データ','Readings','観測点を選び、更新前後の数値を比べる。','Select a reading and compare revisions.'],
  ['site','水の循環','Water cycle','ページを読み進めながら水の動きをたどる。','Follow the journey of water as you read.'],
] as const;

@Component({
  selector:'fixture-app',standalone:true,imports:[NgComponentOutlet,Navigation,NavigationItem,UiLocaleScope],
  changeDetection:ChangeDetectionStrategy.OnPush,
  styles:[`
    :host {display:block}
    .frame {color:var(--ui-color-text);background:var(--ui-color-surface);font-family:var(--ui-font-body);min-block-size:100dvh;overflow-wrap:anywhere}
    main,header {max-inline-size:var(--ui-size-content);margin-inline:auto;padding:var(--ui-space-field)}
    header {padding-block:var(--ui-space-control-gap);display:flex;align-items:center;flex-wrap:wrap;gap:var(--ui-space-control-gap);border-block-end:var(--ui-border-control) solid var(--ui-color-border)}
    a {color:var(--ui-color-link)}
    header > a, summary {min-block-size:var(--ui-size-control);color:var(--ui-color-link);font-weight:var(--ui-weight-heading)}
    header > a {display:inline-flex;align-items:center;text-decoration:none;margin-inline-end:auto}
    details {min-inline-size:0;max-inline-size:100%}
    summary {box-sizing:border-box;padding-block:var(--ui-space-control-y);cursor:pointer}
    a:focus-visible,summary:focus-visible {outline:var(--ui-border-focus) solid var(--ui-color-focus);outline-offset:var(--ui-border-focus-offset)}
    h1 {font-size:var(--ui-text-page-title);font-weight:var(--ui-weight-heading)}
    ol {list-style:none;padding:0}
    ol li > a {padding-block:var(--ui-space-field);display:flex;align-items:baseline;gap:var(--ui-space-field);flex-wrap:wrap;border-block-end:var(--ui-border-control) solid var(--ui-color-border);text-decoration:none}
    ol li > a:hover strong {text-decoration:underline}
    span {color:var(--ui-color-muted);font-variant-numeric:tabular-nums}
    strong {flex:1 1 var(--ui-size-sidebar)}
  `],
  template:`
    <div class="frame" [attr.lang]="language" [dir]="direction" [attr.data-ui-profile]="profile"
         [uiLocale]="{locale:language,direction:direction}">
      <header>
        <a [href]="url('')">{{t('動的 UI','Dynamic UI')}}</a>
        @if (view) {
          <details>
            <summary>{{t('アプリ','Apps')}}</summary>
            <nav uiNavigation [label]="t('アプリ','Applications')"><ul>
              @for (item of pages; track item[0]) {
                <li><a uiNavigationItem [currentPage]="active===item[0]" [href]="url(item[0])">{{t(item[1],item[2])}}</a></li>
              }
            </ul></nav>
          </details>
        }
      </header>
      <main>
        @if (view) { <ng-container *ngComponentOutlet="view"/> }
        @else {
          <h1>{{t('アプリケーション一覧','Applications')}}</h1>
          <ol>
            @for (item of pages; track item[0]) {
              <li><a [href]="url(item[0])"><span>0{{$index+1}}</span>
                <strong>{{t(item[1],item[2])}}</strong><span>{{t(item[3],item[4])}}</span></a></li>
            }
          </ol>
        }
      </main>
    </div>
  `
})
export class IntegrationShell {
  readonly view=inject(INTEGRATION_VIEW);
  readonly language=english?'en-US':'ja-JP';
  readonly direction=query.get('dir')==='rtl'?'rtl':'ltr';
  readonly profile=query.get('profile')==='dense'?'dense':'guided';
  readonly pages=pages;
  readonly active=location.pathname.split('/').at(-1);
  readonly t=t;
  constructor(){
    document.documentElement.lang=this.language;
    const page=pages.find(([id])=>id===this.active);
    document.title=(page?t(page[1],page[2])+' · ':'')+t('動的 UI','Dynamic UI');
  }
  readonly url=integrationUrl;
}
