import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  type OnChanges,
  type SimpleChanges,
  input,
  output,
  viewChild,
} from '@angular/core';

/** Native details keeps its standard keyboard operation and projected content. */
@Component({
  selector: 'ui-disclosure',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <details #surface [open]="open()" (toggle)="onToggle($event)">
      <summary (click)="beforeToggle()"><ng-content select="[uiDisclosureSummary]">{{ title() }}</ng-content></summary>
      <div class="ui-disclosure-viewport">
        <div class="ui-disclosure-content"><ng-content /></div>
      </div>
    </details>
  `,
  styles: `
    :host {
      display: block;
      min-inline-size: 0;
      color: var(--ui-color-text);
      font-family: var(--ui-font-body);
      font-size: var(--ui-text-body);
      font-weight: var(--ui-weight-body);
      line-height: var(--ui-leading-body);
    }
    :host([hidden]) { display: none; }
    details { border: var(--ui-border-control) solid var(--ui-color-border); border-radius: var(--ui-radius-surface); }
    summary {
      box-sizing: border-box;
      min-block-size: var(--ui-size-control);
      padding: var(--ui-space-control-y) var(--ui-space-control-x);
      font-weight: var(--ui-weight-control);
      cursor: pointer;
      overflow-wrap: anywhere;
    }
    summary:focus-visible { outline: var(--ui-border-focus) solid var(--ui-color-focus); outline-offset: var(--ui-border-focus-offset); }
    /* Only the optional directive keeps the inert closing region visible.
       Native details still owns accessibility, keyboard activation and toggle. */
    details[data-ui-reveal]::details-content { content-visibility: visible; }
    details[data-ui-reveal] > .ui-disclosure-viewport { overflow: clip; }
    .ui-disclosure-content { padding: var(--ui-space-field); border-block-start: var(--ui-border-control) solid var(--ui-color-border); }
  `,
})
export class Disclosure implements OnChanges {
  private readonly surface = viewChild<ElementRef<HTMLDetailsElement>>('surface');
  readonly title = input.required<string>();
  readonly open = input(false, { transform: booleanAttribute });
  readonly openChange = output<boolean>();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['open']) this.beforeToggle(this.open());
  }

  protected beforeToggle(next?: boolean): void {
    const details = this.surface()?.nativeElement;
    const viewport = details?.lastElementChild;
    if (!details || !viewport || details.open === next) return;
    if (details.open) {
      if (viewport.contains(details.ownerDocument.activeElement)) {
        details.querySelector('summary')?.focus({preventScroll: true});
      }
    } else if (details.hasAttribute('data-ui-reveal') && viewport.hasAttribute('inert')) {
      // A caller may reopen and focus a field before the open observer runs.
      // Only release our closing guard. A prevented click keeps it in place.
      viewport.removeAttribute('aria-hidden');
      viewport.removeAttribute('inert');
      queueMicrotask(() => {
        if (!details.open && details.hasAttribute('data-ui-reveal')) {
          viewport.setAttribute('inert', '');
          viewport.setAttribute('aria-hidden', 'true');
        }
      });
    }
  }

  protected onToggle(event: Event): void {
    const details = event.currentTarget as HTMLDetailsElement;
    this.openChange.emit(details.open);
  }
}
