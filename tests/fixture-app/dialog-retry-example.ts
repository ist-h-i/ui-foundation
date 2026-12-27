import { afterRenderEffect, Component, ElementRef, model, signal, viewChild } from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { UiLocaleScope } from '../../.ui/generated/angular/core';
import { Dialog } from '../../.ui/generated/angular/dialog';

@Component({
  selector: 'fixture-retry-input',
  template: `<label>Item name <input class="ui-field-control" autofocus [value]="value()" (input)="value.set($any($event.target).value)"></label>`,
})
export class RegistrationInput {
  readonly value = model('');
}

@Component({
  selector: 'fixture-app',
  imports: [ActionControl, Dialog, RegistrationInput, UiLocaleScope],
  template: `
    <main class="fixture-main" [uiLocale]="{locale: 'en-US'}">
      <h1>Item registration</h1>
      <button uiAction type="button" [disabled]="openerDisabled()" (click)="open.set(true)">New registration</button>
      <dialog uiDialog label="Register item" [open]="open()" (openChange)="open.set($event)" [busy]="saving()">
        <form class="registration" (submit)="$event.preventDefault(); save()">
          <fixture-retry-input [(value)]="name" />
          @if (failed()) { <p role="alert">Could not save. Try again.</p> }
          <button #submitButton uiAction type="submit" [attr.aria-disabled]="saving() ? 'true' : null">Save</button>
        </form>
      </dialog>
    </main>
  `,
})
export class DialogRetryExample {
  readonly open = signal(false);
  readonly name = signal('');
  readonly saving = signal(false);
  readonly failed = signal(false);
  protected readonly openerDisabled = signal(false);
  private readonly regression = new URLSearchParams(location.search).get('regression');

  private readonly submitButton = viewChild('submitButton', {read: ElementRef<HTMLButtonElement>});

  constructor() {
    afterRenderEffect(() => {
      if (!this.failed()) return;
      const button = this.submitButton()?.nativeElement;
      if (button?.matches(':focus')) button.scrollIntoView({block: 'nearest', inline: 'nearest'});
    });
  }

  async save() {
    if (this.saving()) return;
    this.saving.set(true);
    this.failed.set(false);
    try {
      const result = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: this.name() }),
      });
      if (result.ok) {
        if (this.regression === 'focus') this.openerDisabled.set(true);
        this.open.set(false);
      } else {
        if (this.regression === 'draft') this.name.set('');
        this.failed.set(true);
      }
    } catch {
      this.failed.set(true);
    } finally {
      this.saving.set(false);
    }
  }
}
