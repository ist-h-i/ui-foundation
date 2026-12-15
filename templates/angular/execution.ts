import {
  ChangeDetectionStrategy, Component, computed, effect, ElementRef, inject, input, output, untracked, viewChild,
} from '@angular/core';
import { ActionControl } from './action-control';
import { executionActions, type ExecutionAction, type ExecutionIntent, type ExecutionState } from './execution-model';
import { injectUiMessageText, UiStableMessagePipe } from './locale';

export {
  beginExecution, executionActions, receiveExecution, requestExecution, stopExecutionObservation,
  type ExecutionAction, type ExecutionIntent, type ExecutionPhase, type ExecutionState, type ExecutionUpdate,
} from './execution-model';

/** A controlled view of one job. Keep projected evidence and editable fields mounted through recovery. */
@Component({
  selector: 'ui-execution-status',
  standalone: true,
  imports: [ActionControl, UiStableMessagePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-phase]': 'state().phase' },
  template: `
    <section [attr.aria-label]="label()">
      <div class="summary">
        <strong><bdi>{{ label() }}</bdi></strong>
        <span #status class="status" tabindex="-1" role="status" aria-atomic="true">
          <span class="ui-sr-only">{{ label() }} </span>{{ phase() }}
        </span>
      </div>
      @if (state().completed > 0) {
        <p class="progress"><bdi>{{ 'uiFoundation.execution.progress' | uiStableMessage:{count: state().completed} }}</bdi></p>
      }
      <p><bdi>{{ message() }}</bdi></p>
      <ng-content />
      <div #actions class="actions">
        @for (control of controls(); track control.id) {
          <button uiAction (focus)="focused = control.id" (blur)="focused = null"
            [emphasis]="control.intent.action === 'return' ? 'secondary' : 'primary'"
            (click)="request(control.intent)">{{ control.text }}<span class="ui-sr-only"> {{ label() }}</span></button>
        }
      </div>
    </section>
  `,
  styles: `
    :host { display: block; min-inline-size: 0; }
    :host([hidden]) { display: none; }
    section {
      display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ui-space-control-gap); overflow-wrap: anywhere;
      color: var(--ui-color-text); background: var(--ui-color-surface);
      font: inherit; padding: var(--ui-space-field);
      border: var(--ui-border-control) solid var(--ui-color-border); border-radius: var(--ui-radius-surface);
    }
    section > *, .summary > * { margin: 0; min-inline-size: 0; }
    .summary, .actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-control-gap); }
    .summary { justify-content: space-between; }
    .actions:empty { display: none; }
    strong, .status { font-weight: var(--ui-weight-heading); }
    .progress { font-size: var(--ui-text-small); color: var(--ui-color-muted); }
    .status { padding-inline: var(--ui-space-control-gap); border-radius: var(--ui-radius-control); }
    :host([data-phase="failed"]) .status, :host([data-phase="partial"]) .status,
    :host([data-phase="unknown"]) .status { color: var(--ui-color-warning); background: var(--ui-color-warning-surface); }
    :host([data-phase="succeeded"]) .status { color: var(--ui-color-success); background: var(--ui-color-success-surface); }
    .status:focus-visible { outline: var(--ui-border-focus) solid var(--ui-color-focus); outline-offset: var(--ui-border-focus-offset); }
  `,
})
export class ExecutionStatus {
  readonly state = input.required<ExecutionState>();
  readonly label = input.required<string>();
  /** App-owned description of evidence, consequences, missing data or recovery. */
  readonly message = input.required<string>();
  readonly allowed = input<readonly ExecutionAction[]>([]);
  readonly intent = output<ExecutionIntent>();

  protected focused: string | null = null;
  private readonly text = injectUiMessageText();
  private readonly status = viewChild.required<ElementRef<HTMLElement>>('status');
  private readonly actions = viewChild.required<ElementRef<HTMLElement>>('actions');
  protected readonly phase = computed(() => this.text(`uiFoundation.execution.${this.state().phase}`));
  protected readonly controls = computed(() => {
    const state = this.state();
    const {key, requestId, sequence} = state;
    return executionActions(state, this.allowed()).map(action => ({
      id: JSON.stringify([key, requestId, sequence, action]),
      intent: {key, requestId, sequence, action},
      text: this.text(`uiFoundation.execution.${action}`),
    }));
  });

  constructor() {
    effect(() => {
      if (!this.label().trim() || !this.message().trim()) throw new Error('ExecutionStatus requires a label and a message.');
      const controls = this.controls();
      const group = this.actions().nativeElement;
      const status = this.status().nativeElement;
      untracked(() => {
        const active = group.ownerDocument.activeElement;
        if (active && group.contains(active) && !controls.some(item => item.id === this.focused)) {
          status.focus();
        }
      });
    });
  }

  protected request(intent: ExecutionIntent): void {
    const {key, requestId, sequence} = this.state();
    if (key === intent.key && requestId === intent.requestId && sequence === intent.sequence &&
        executionActions(this.state(), this.allowed()).includes(intent.action)) this.intent.emit(intent);
  }
}
