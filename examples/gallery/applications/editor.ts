import {
  afterNextRender, ChangeDetectionStrategy, Component, computed, ElementRef, inject, Injector, input,
  output, signal, viewChild, ViewEncapsulation,
} from '@angular/core';
import { ActionControl } from '../../../.ui/generated/angular/action-control';
import { Dialog } from '../../../.ui/generated/angular/dialog';
import { RadioGroup, RadioOption } from '../../../.ui/generated/angular/form-controls';
import { FieldControl, FormField } from '../../../.ui/generated/angular/forms';
import { Menu } from '../../../.ui/generated/angular/navigation-menus';
import { Glyph } from '../glyph';
import { type Profile, t } from '../shared';

interface Fields {
  name: string;
  category: string;
  notes: string;
  reviewed: boolean;
}

interface RequestItem {
  id: string;
  saved: Fields;
  draft: Fields;
  attempted: boolean;
  notice: 'saved' | 'unchanged' | 'restored' | null;
}

const categories = [
  { id: 'general', label: t('一般', 'General'), icon: 'doc' },
  { id: 'equipment', label: t('備品', 'Equipment'), icon: 'box' },
  { id: 'travel', label: t('旅費', 'Travel'), icon: 'plane' },
] as const;

const fields = [
  { key: 'name', label: t('申請名', 'Request name') },
  { key: 'category', label: t('申請区分', 'Category') },
  { key: 'notes', label: t('補足', 'Notes') },
  { key: 'reviewed', label: t('確認', 'Review') },
] as const;

function initialRequests(): RequestItem[] {
  const supplies = {
    name: t('会議室の備品購入', 'Meeting room equipment'),
    category: 'general',
    notes: t('会議室のモニターを更新します。', 'Replace the monitor in the meeting room.'),
    reviewed: false,
  };
  const travel = {
    name: t('出張旅費の精算', 'Travel expenses'),
    category: 'travel',
    notes: t('出張で利用した新幹線の往復料金です。', 'Round-trip train fare for the business trip.'),
    reviewed: false,
  };
  // The wide example opens mid-edit. Never reinitialise a draft on resize.
  const draft = matchMedia('(min-width: 56rem)').matches ? { ...supplies, category: 'equipment' } : supplies;
  return [
    { id: 'supplies', saved: supplies, draft, attempted: false, notice: null },
    { id: 'travel', saved: travel, draft: travel, attempted: false, notice: null },
  ];
}

function categoryFor(value: string) {
  return categories.find(category => category.id === value)!;
}

function display(values: Fields, key: keyof Fields) {
  if (key === 'category') return categoryFor(values.category).label;
  if (key === 'reviewed') return values.reviewed ? t('確認済み', 'Reviewed') : t('未確認', 'Not reviewed');
  return values[key].trim() ? values[key] : t('未入力', 'Empty');
}

@Component({
  selector: 'application-editor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ActionControl, Dialog, FieldControl, FormField, Glyph, Menu, RadioGroup, RadioOption],
  templateUrl: './editor.html',
  // Scope the shared field labels and radio options to this editor in editor.css.
  encapsulation: ViewEncapsulation.None,
  styleUrl: './editor.css',
})
export class ApplicationEditor {
  readonly profile = input.required<Profile>();
  readonly settings = output<void>();
  readonly t = t;
  readonly categories = categories;
  readonly query = signal('');
  readonly listOpen = signal(false);
  readonly detailOpen = signal(false);
  private readonly menu = viewChild(Menu);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly requests = signal(initialRequests());
  private readonly activeId = signal(this.requests()[0].id);
  readonly current = computed(() => this.requests().find(item => item.id === this.activeId())!);
  readonly draft = computed(() => this.current().draft);
  readonly invalid = computed(() => this.current().attempted && !this.draft().name.trim());

  readonly results = computed(() => {
    const query = this.query().normalize('NFKC').trim().toLowerCase();
    return this.requests()
      .map(({ id, saved, draft }) => ({
        id, saved, category: categoryFor(saved.category),
        dirty: fields.some(({ key }) => saved[key] !== draft[key]),
      }))
      .filter(({ saved, category }) => [saved.name, category.label]
        .some(value => value.normalize('NFKC').toLowerCase().includes(query)));
  });
  readonly comparison = computed(() => {
    const { saved, draft } = this.current();
    return fields.map(({ key, label }) => ({
      key, label, changed: saved[key] !== draft[key], before: display(saved, key), after: display(draft, key),
    }));
  });
  readonly changes = computed(() => this.comparison().filter(field => field.changed));
  readonly menuItems = computed(() => [
    { id: 'details', label: t('申請の詳細', 'Request details') },
    { id: 'restore', label: t('入力を戻す', 'Revert edits'), disabled: !this.changes().length },
    { id: 'settings', label: t('表示設定', 'Display settings') },
  ]);

  // History can leave this screen while a native modal is in the top layer.
  // Keep the drafts mounted but release modal inertness and menu focus.
  dismissOverlays() {
    this.menu()?.dismiss(false);
    this.detailOpen.set(false);
  }

  private update(patch: Partial<RequestItem>) {
    this.requests.update(items => items.map(item => item.id === this.activeId() ? { ...item, ...patch } : item));
  }

  edit(patch: Partial<Fields>) {
    this.update({ draft: { ...this.draft(), ...patch }, notice: null });
  }

  save(name: HTMLInputElement) {
    if (!this.draft().name.trim()) {
      this.update({ attempted: true });
      afterNextRender(() => name.focus(), { injector: this.injector });
      return;
    }
    this.update({ saved: this.draft(), attempted: false, notice: this.changes().length ? 'saved' : 'unchanged' });
  }

  restore() {
    this.update({ draft: this.current().saved, attempted: false, notice: 'restored' });
  }

  select(id: string, heading: HTMLElement) {
    this.activeId.set(id);
    this.listOpen.set(false);
    afterNextRender(() => heading.focus(), { injector: this.injector });
  }

  showList(search: HTMLInputElement) {
    this.listOpen.set(true);
    afterNextRender(() => {
      const active = this.host.nativeElement.querySelector<HTMLElement>('[aria-current="true"]');
      (active ?? search).focus();
    }, { injector: this.injector });
  }

  // Reflow can hide the focused control without giving focus to its counterpart.
  // Leave explicit moves, including navigation to the list and other scenes, alone.
  keepEditorFocus(event: FocusEvent) {
    const previous = event.target;
    const form = event.currentTarget;
    if (event.relatedTarget || !(previous instanceof HTMLElement) || !(form instanceof HTMLFormElement) ||
        previous.getClientRects().length || !form.getClientRects().length) return;
    const selector = previous.matches('select, input[type="radio"]') ? 'select, input[type="radio"]:checked'
      : previous.matches('button[type="submit"]') ? 'button[type="submit"]'
      : previous.matches('.back') ? '#request-title' : '.more';
    const next = Array.from(form.querySelectorAll<HTMLElement>(selector)).find(node => node.getClientRects().length);
    next?.focus();
  }

  action(id: string, opener: HTMLElement) {
    if (id === 'restore') {
      this.restore();
      return;
    }
    // Safari may leave focus in an input after a pointer activation.
    opener.focus({ preventScroll: true });
    if (id === 'settings') this.settings.emit();
    if (id === 'details') this.detailOpen.set(true);
  }
}
