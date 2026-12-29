import { ActionControl } from '../../.ui/generated/angular/action-control';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CodeEditor } from '../../.ui/generated/angular/code-editor';
import { type CodeLanguage } from '../../.ui/generated/angular/feature-models';

@Component({
  selector: 'fixture-app',
  imports: [ActionControl, CodeEditor],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="fixture-main" lang="en">
      <h1>Editor languages</h1>
      <div class="catalog-actions">
        @for (option of languages; track option) {
          <button uiAction type="button" [attr.aria-pressed]="language() === option"
            [emphasis]="language() === option ? 'primary' : 'secondary'" (click)="language.set(option)">{{ option }}</button>
        }
      </div>
      <ui-code-editor label="Code" [language]="language()" [value]="draft()" (valueChange)="draft.set($event)" />
      <output>{{ draft() }}</output>
    </main>
  `,
})
export class EditorLanguageCatalog {
  protected readonly languages: CodeLanguage[] = ['text', 'javascript', 'typescript', 'json', 'markdown'];
  protected readonly language = signal<CodeLanguage>('text');
  protected readonly draft = signal('source');
}
