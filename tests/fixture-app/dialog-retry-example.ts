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
      <button uiAction type="button" [disabled]="openerDisabled()" (click)="startRegistration()">New registration</button>
      <dialog uiDialog label="Register item" [open]="open()" (openChange)="open.set($event)" [busy]="saving()">
        <form class="registration" (submit)="$event.preventDefault(); save()">
          <fixture-retry-input [(value)]="name" />
          @if (failed()) { <p role="alert">Could not save. Try again.</p> }
          <button #submitButton uiAction type="submit" [attr.aria-disabled]="saving() || unconfirmed() !== null ? 'true' : null">Save</button>
          @if (unconfirmed() !== null) {
            <p #notice role="alert" tabindex="-1">Check whether “{{ unconfirmed() }}” was saved.</p>
            <div class="fixture-actions">
              <button uiAction type="button" (click)="checked(true)">Already saved</button>
              <button uiAction type="button" (click)="checked(false)">Not saved</button>
            </div>
          }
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
  readonly unconfirmed = signal<string | null>(null);
  private readonly notice = viewChild<ElementRef<HTMLParagraphElement>>('notice');
  protected readonly openerDisabled = signal(false);
  private readonly regression = new URLSearchParams(location.search).get('regression');

  private readonly submitButton = viewChild('submitButton', {read: ElementRef<HTMLButtonElement>});

  private readonly panel = viewChild.required(Dialog);
  private readonly nativePanel = viewChild.required(Dialog, {read: ElementRef<HTMLDialogElement>});
  private reopenRequested = false;

  protected startRegistration() {
    if (this.nativePanel().nativeElement.open) return;
    // The native close can restore focus before openChange reaches this component.
    // Retain that activation across the intervening closed render.
    if (this.panel().open()) this.reopenRequested = true;
    else this.open.set(true);
  }

  constructor() {
    afterRenderEffect(() => {
      if (!this.panel().open() && this.reopenRequested) {
        this.reopenRequested = false;
        this.open.set(true);
      }
    });
    afterRenderEffect(() => {
      const failed = this.failed();
      const notice = this.notice()?.nativeElement;
      const button = this.submitButton()?.nativeElement;
      if (!button?.matches(':focus')) return;
      if (notice) notice.focus();
      else if (failed) button.scrollIntoView({block: 'nearest', inline: 'nearest'});
    });
  }

  checked(saved: boolean) {
    this.unconfirmed.set(null);
    if (saved) this.open.set(false);
    else this.submitButton()?.nativeElement.focus();
  }

  async save() {
    if (this.saving() || this.unconfirmed() !== null) return;
    const name = this.name();
    this.saving.set(true);
    this.failed.set(false);
    try {
      const result = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });
      if (result.ok) {
        if (this.regression === 'focus') this.openerDisabled.set(true);
        this.open.set(false);
      } else {
        if (this.regression === 'draft') this.name.set('');
        this.failed.set(true);
      }
    } catch {
      this.unconfirmed.set(name);
    } finally {
      this.saving.set(false);
    }
  }
}
