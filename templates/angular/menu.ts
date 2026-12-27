import {computed as localeComputed} from '@angular/core';
import {injectUiLocale,UiStableMessagePipe} from './locale';
import { NgTemplateOutlet } from '@angular/common';
import { afterRenderEffect, booleanAttribute, ChangeDetectionStrategy, Component, computed, DestroyRef, effect, ElementRef, inject, input, linkedSignal, output, signal, untracked, viewChild } from '@angular/core';
import { ActionControl } from './action-control';
import { Icon } from './icons/renderer';
import { focusOutsideMenu, nativeTabOrigin, restoreFocus } from './focus';
import { availableOverlayAnchor, OverlayRegistry, observeOverlay, positionOverlay, type OverlayPlacement } from './overlay';
import { menuCommands, menuPath, selectMenuCheck, validateMenu, visibleMenuItems, type MenuItem, type MenuSelection } from './menu-model';
export * from './menu-model';
export interface MenuRootNavigation {direction:'next'|'previous'|'exit';backwards?:boolean}
type MenuAnchorAttribute = 'aria-haspopup' | 'aria-controls' | 'aria-expanded';
@Component({ selector: 'ui-menu,ui-dropdown-menu,ui-context-menu', standalone: true, imports: [NgTemplateOutlet, ActionControl, Icon,UiStableMessagePipe], changeDetection: ChangeDetectionStrategy.OnPush,
    host: { '[attr.data-external-anchor]': '!!anchor()' },
    template: `@if(!anchor()){<button #triggerButton uiAction [id]="menuId()+'-trigger'" [disabled]="!menubar()&&(disabled()||!commands(nodes()).length)" [attr.aria-disabled]="disabled()||!commands(nodes()).length?'true':null" [attr.role]="menubar()?'menuitem':null" [attr.tabindex]="triggerTabIndex()" aria-haspopup="menu" [attr.aria-expanded]="opened()" [attr.aria-controls]="menuId()" (click)="toggle()" (keydown)="triggerKey($event)" (pointerenter)="hoverOpen()" (pointerleave)="hoverLeave($event)">
  <ng-content select="[uiMenuTrigger]" />{{label()}}</button>}
  @if(trigger()==='context'&&!anchor()){<div #contextTarget class="ui-menu__context" role="group" tabindex="0" [attr.aria-label]="('uiFoundation.menu.targetForLabel' | uiStableMessage:{label:label()})" (contextmenu)="contextMenu($event)" (keydown)="contextKey($event)" (pointerdown)="hold($event)" (pointermove)="moveHold($event)" (pointerup)="stopHold()" (pointercancel)="stopHold()"><ng-content select="[uiMenuContext]" /></div>}
  <div #popup popover="manual" class="ui-menu__popup" [id]="menuId()" (pointerleave)="hoverLeave($event)" (pointerenter)="stopHoverClose()">
   <ul role="menu" [attr.aria-labelledby]="anchor()?null:menuId()+'-trigger'" [attr.aria-label]="anchor()?label():null"><ng-container [ngTemplateOutlet]="entries" [ngTemplateOutletContext]="{items:visible(nodes()),parent:null,depth:0}" /></ul>
  </div>
  <ng-template #entries let-items="items" let-parent="parent" let-depth="depth">
   @for(item of items;track item.id){
    @if(item.type==='separator'){<li role="separator" aria-orientation="horizontal" class="ui-menu__separator"></li>}
    @else if(item.type==='group'){<li role="none"><ul role="group" [attr.aria-label]="item.label"><li role="presentation" class="ui-menu__group">{{item.label}}</li><ng-container [ngTemplateOutlet]="entries" [ngTemplateOutletContext]="{items:visible(item.children??[]),parent:parent,depth:depth}" /></ul></li>}
    @else{<li role="none"><button type="button" [id]="itemId(item.id)" [attr.data-menu-item]="item.id" [attr.data-tone]="commands(item.children??[]).length ? null : item.tone??null" [attr.role]="role(item)" [attr.tabindex]="tabIndex(item.id,parent,depth)" (focus)="rememberFocus(item.id)" [attr.aria-disabled]="item.disabled?'true':null" [attr.aria-checked]="item.type==='checkbox'||item.type==='radio'?!!item.checked:null" [attr.aria-haspopup]="commands(item.children??[]).length?'menu':null" [attr.aria-expanded]="commands(item.children??[]).length?expanded()[depth]===item.id:null" [attr.aria-controls]="commands(item.children??[]).length?itemId(item.id)+'-children':null" (click)="select(item,depth)" (keydown)="key($event,item,parent,depth)" (pointerenter)="stopHoverClose()">
     @if(item.icon){<ui-icon [name]="item.icon" />}@if(item.type==='checkbox'||item.type==='radio'){<span aria-hidden="true">{{item.checked?'✓':'○'}}</span>}<span class="ui-menu__label">{{item.label}}</span>@if(commands(item.children??[]).length){<span aria-hidden="true">›</span>}
    </button>
    @if(expanded()[depth]===item.id&&commands(item.children??[]).length){<ul [id]="itemId(item.id)+'-children'" role="menu" [attr.aria-labelledby]="itemId(item.id)" [attr.data-menu-parent]="item.id" class="ui-menu__submenu"><ng-container [ngTemplateOutlet]="entries" [ngTemplateOutletContext]="{items:visible(item.children??[]),parent:item,depth:depth+1}" />
     <li role="none"><button type="button" role="menuitem" [attr.tabindex]="opened()&&focusedBack()===item.id?0:-1" (focus)="rememberFocus(item.id,true)" [attr.data-menu-back]="item.id" (click)="closeLevel(depth+1)" (keydown)="key($event,null,item,depth+1)">{{'uiFoundation.menu.backToParentMenu' | uiStableMessage}}</button></li>
    </ul>}</li>}
   }
  </ng-template>`,
    styles: `:host{display:block;min-inline-size:0;}:host([data-external-anchor='true']){display:contents;}:host([hidden]){display:none;}.ui-menu__popup,.ui-menu__submenu{box-sizing:border-box;position:fixed;inset:auto;margin:0;inline-size:max-content;min-inline-size:min(var(--ui-size-overlay-min),calc(100vw - 2 * var(--ui-space-control-gap)));max-inline-size:calc(100vw - 2 * var(--ui-space-control-gap));padding:var(--ui-space-control-y);border:var(--ui-border-control) solid var(--ui-color-border);border-radius:var(--ui-radius-surface);background:var(--ui-color-popup-surface,var(--ui-color-surface));color:var(--ui-color-text);font:inherit;box-shadow:0 0 var(--ui-size-elevation-blur) var(--ui-color-shadow);overflow:visible;overflow-wrap:anywhere;}.ui-menu__popup>ul,.ui-menu__submenu{max-block-size:calc(100dvh - 2 * var(--ui-space-section));overflow-y:auto;overscroll-behavior:contain;}.ui-menu__popup>ul{max-block-size:calc(100dvh - 2 * var(--ui-space-section) - 2 * var(--ui-space-control-y));}ul{list-style:none;padding:0;margin:0;min-inline-size:0;}li{padding:0;margin:0;}button[data-menu-item],button[data-menu-back]{box-sizing:border-box;display:flex;align-items:center;gap:var(--ui-space-control-gap);inline-size:100%;min-block-size:var(--ui-size-control);padding:var(--ui-space-control-y) var(--ui-space-control-x);border:0;border-radius:var(--ui-radius-control);background:var(--ui-color-popup-surface,var(--ui-color-surface));color:var(--ui-color-text);font:inherit;text-align:start;cursor:pointer;white-space:normal;overflow-wrap:anywhere;}.ui-menu__label{flex:1;min-inline-size:0;}button[data-menu-item]:focus-visible,button[data-menu-back]:focus-visible{outline:var(--ui-border-focus) solid var(--ui-color-focus);outline-offset:calc(-1 * var(--ui-border-focus));}button[data-menu-item]:hover,button[data-menu-back]:hover{background:var(--ui-color-background);}button[aria-disabled="true"]{color:var(--ui-color-muted);cursor:not-allowed;}button[data-menu-item][data-tone="danger"]:not([aria-disabled="true"]){color:var(--ui-color-danger);}button[data-menu-item][data-tone="danger"]:not([aria-disabled="true"]):hover{background:var(--ui-color-error-surface);}.ui-menu__group{font-size:var(--ui-text-small);font-weight:var(--ui-weight-control);padding:var(--ui-space-control-y);color:var(--ui-color-muted);}.ui-menu__separator{border-block-start:var(--ui-border-control) solid var(--ui-color-border);margin-block:var(--ui-space-control-gap);}.ui-menu__context{padding:var(--ui-space-field);border:var(--ui-border-control) solid var(--ui-color-border);border-radius:var(--ui-radius-surface);margin-block:var(--ui-space-control-gap);}.ui-menu__context:focus-visible{outline:var(--ui-border-focus) solid var(--ui-color-focus);outline-offset:var(--ui-border-focus-offset);}`,
})
export class Menu {
 protected readonly uiLocaleDefaults=injectUiLocale();readonly locale=input<string>();protected readonly effectiveLocale=localeComputed(()=>this.locale()??this.uiLocaleDefaults().locale);

    readonly menuId = input.required<string>();
    readonly anchor = input<HTMLElement | null>(null);
    readonly label = input.required<string>();
    readonly items = input<readonly MenuItem[]>([]);
    readonly itemsChange = output<readonly MenuItem[]>();
    readonly selected = output<MenuSelection>();
    readonly open = input(false, { transform: booleanAttribute });
    readonly openChange = output<boolean>();
    readonly trigger = input<'click' | 'hover' | 'context'>('click');
    readonly placement = input<OverlayPlacement>('bottom-start');
    readonly closeOnSelect = input(true, { transform: booleanAttribute });
    readonly disabled = input(false, { transform: booleanAttribute });
    readonly triggerTabIndex = input<0 | -1>(0);
    readonly tabExit = input<'managed' | 'native'>('managed');
    /** A Menubar owns root roving focus and handles boundary/Tab navigation. */
    readonly menubar = input(false,{transform:booleanAttribute});
    readonly rootNavigation = output<MenuRootNavigation>();
    protected readonly opened = linkedSignal(() => this.open());
    private readonly currentItems = linkedSignal(() => this.items());
    protected readonly nodes = computed(() => validateMenu(this.currentItems()));
    protected readonly expanded = signal<readonly string[]>([]);
    protected readonly focusedItem = signal<string | null>(null);
    protected readonly focusedBack = signal<string | null>(null);
    protected rememberFocus(id: string, back = false): void {
        this.focusedItem.set(back ? null : id);
        this.focusedBack.set(back ? id : null);
    }
    protected tabIndex(id: string, parent: MenuItem | null, depth: number): 0 | -1 {
        if (!this.opened() || this.focusedBack() === parent?.id) return -1;
        const commands = menuCommands(parent?.children ?? this.nodes());
        const selected = commands.some(item => item.id === this.focusedItem()) ? this.focusedItem() : this.expanded()[depth] ?? commands[0]?.id;
        return selected === id ? 0 : -1;
    }
    private readonly pendingFocus = signal<string | null>(null);
    private readonly pendingBack = signal<string | null>(null);
    protected readonly visible = visibleMenuItems;
    protected readonly commands = menuCommands;
    private readonly triggerButton = viewChild<unknown, ElementRef<HTMLButtonElement>>('triggerButton', { read: ElementRef });
    private readonly anchorElement = computed(() => this.anchor() ?? this.triggerButton()?.nativeElement ?? null);
    private renderedAnchor: HTMLElement | null = null;
    private popupAnchor: HTMLElement | null = null;
    private anchorAttributes: {set: (name: MenuAnchorAttribute, value: string) => void} | null = null;
    private readonly popup = viewChild<unknown, ElementRef<HTMLElement>>('popup', { read: ElementRef });
    private readonly contextTarget = viewChild<unknown, ElementRef<HTMLElement>>('contextTarget', { read: ElementRef });
    private readonly registry = inject(OverlayRegistry);
    private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    private cleanup: (() => void) | null = null;
    private point: {
        x: number;
        y: number;
    } | null = null;
    private returnFocus: HTMLElement | null = null;
    private holdTimer: ReturnType<typeof setTimeout> | null = null;
    private releaseHoldClick: (() => void) | null = null;
    private holdStart: {
        x: number;
        y: number;
    } | null = null;
    private hoverTimer: ReturnType<typeof setTimeout> | null = null;
    private shouldFocus = true;
    private prefix = '';
    private prefixAt = 0;
    constructor() {
        effect(() => {
            if (!this.menuId().trim() || !this.label().trim())
                throw new Error('Menu menuId and label must be nonempty.');
            const nodes = this.nodes(), disabled = this.disabled(), open = this.opened();
            untracked(() => {
                if (disabled || !menuCommands(nodes).length) {
                    this.close(true);
                    return;
                }
                if (open)
                    this.reconcile(nodes);
            });
        });
        afterRenderEffect(onCleanup => {
            const anchor = this.anchor();
            if (!anchor) return;
            onCleanup(this.bindAnchor(anchor));
        });
        afterRenderEffect(() => {
            const open = this.opened();
            this.placement();
            this.expanded();
            this.nodes();
            this.pendingFocus();
            this.pendingBack();
            const popup = this.popup()?.nativeElement, anchor = this.anchorElement();
            const external = this.anchor();
            const id = this.menuId();
            if (external) {
                this.anchorAttributes?.set('aria-haspopup', 'menu');
                this.anchorAttributes?.set('aria-controls', id);
                this.anchorAttributes?.set('aria-expanded', String(open));
            }
            if (!popup) return;
            untracked(() => {
                if (this.renderedAnchor && this.renderedAnchor !== anchor) {
                    this.expanded.set([]);
                    this.pendingFocus.set(null);
                    this.pendingBack.set(null);
                    this.point = null;
                    this.returnFocus = null;
                }
                this.renderedAnchor = anchor;
                if (!open) {
                    if (this.popupAnchor || popup.matches(':popover-open')) {
                        this.hidePopup();
                        this.pendingFocus.set(null);
                        this.pendingBack.set(null);
                        this.returnFocus = null;
                    }
                    return;
                }
                if (!anchor || this.popupAnchor && this.popupAnchor !== anchor || external && !availableOverlayAnchor(external)) {
                    this.close(false);
                    return;
                }
                if (!popup.matches(':popover-open')) this.showPopup(popup, anchor);
                this.position();
                const back = this.pendingBack();
                if (back) {
                    const button = popup.querySelector<HTMLElement>('[data-menu-back="' + CSS.escape(back) + '"]');
                    if (button) {
                        button.focus();
                        this.pendingBack.set(null);
                    }
                }
                const id = this.pendingFocus();
                if (id) {
                    const button = popup.querySelector<HTMLElement>('#' + CSS.escape(this.itemId(id)));
                    if (button) {
                        button.focus();
                        this.pendingFocus.set(null);
                    }
                }
            });
        });
        inject(DestroyRef).onDestroy(() => {
            this.stopHold();
            this.releaseHoldClick?.();
            this.stopHoverClose();
            this.cleanup?.();
            this.cleanup = null;
            const popup = this.popup()?.nativeElement;
            if (popup?.matches(':popover-open'))
                popup.hidePopover();
        });
    }
    private bindAnchor(anchor: HTMLElement): () => void {
        const attributes = new Map<MenuAnchorAttribute, { before: string | null; owned: string }>();
        const set = (name: MenuAnchorAttribute, value: string) => {
            const current = anchor.getAttribute(name), prior = attributes.get(name);
            attributes.set(name, { before: prior && current === prior.owned ? prior.before : current, owned: value });
            if (current !== value) anchor.setAttribute(name, value);
        };
        const click = (event: Event) => {
            if (event.defaultPrevented || anchor.matches(':disabled,[aria-disabled="true"]')) return;
            event.preventDefault();
            this.toggle();
        };
        const key = (event: KeyboardEvent) => {
            if (event.defaultPrevented || event.isComposing || event.keyCode === 229 ||
                anchor.matches(':disabled,[aria-disabled="true"]')) return;
            if (this.trigger() === 'context' && (event.key === 'ContextMenu' || event.shiftKey && event.key === 'F10')) {
                this.contextKey(event);
            } else {
                this.triggerKey(event);
            }
        };
        const enter = () => {
            if (!anchor.matches(':disabled,[aria-disabled="true"]')) this.hoverOpen();
        };
        const leave = (event: PointerEvent) => this.hoverLeave(event);
        const context = (event: MouseEvent) => {
            if (!event.defaultPrevented && !anchor.matches(':disabled,[aria-disabled="true"]')) this.contextMenu(event);
        };
        const down = (event: PointerEvent) => {
            if (this.trigger() === 'context' && !anchor.matches(':disabled,[aria-disabled="true"]')) this.hold(event);
        };
        const move = (event: PointerEvent) => this.moveHold(event);
        const end = () => this.stopHold();
        anchor.addEventListener('click', click);
        anchor.addEventListener('keydown', key);
        anchor.addEventListener('pointerenter', enter);
        anchor.addEventListener('pointerleave', leave);
        anchor.addEventListener('contextmenu', context);
        anchor.addEventListener('pointerdown', down);
        anchor.addEventListener('pointermove', move);
        anchor.addEventListener('pointerup', end);
        anchor.addEventListener('pointercancel', end);
        this.anchorAttributes = { set };
        return () => {
            anchor.removeEventListener('click', click);
            anchor.removeEventListener('keydown', key);
            anchor.removeEventListener('pointerenter', enter);
            anchor.removeEventListener('pointerleave', leave);
            anchor.removeEventListener('contextmenu', context);
            anchor.removeEventListener('pointerdown', down);
            anchor.removeEventListener('pointermove', move);
            anchor.removeEventListener('pointerup', end);
            anchor.removeEventListener('pointercancel', end);
            this.stopHold();
            for (const [name, lease] of attributes) {
                if (anchor.getAttribute(name) !== lease.owned) continue;
                if (lease.before === null) anchor.removeAttribute(name);
                else anchor.setAttribute(name, lease.before);
            }
            this.anchorAttributes = null;
        };
    }
    private reconcile(nodes: readonly MenuItem[]): void {
        const popup = this.popup()?.nativeElement, active = popup?.ownerDocument.activeElement as HTMLElement | null;
        const focused = !!active && !!popup?.contains(active), oldParent = active?.closest<HTMLElement>('[data-menu-parent]')?.dataset['menuParent'];
        const id = active?.closest<HTMLElement>('[data-menu-item]')?.dataset['menuItem'];
        const oldPath = this.expanded();
        const path: string[] = [];
        const levels: Array<readonly MenuItem[]> = [menuCommands(nodes)];
        let commands = levels[0]!;
        for (const parentId of oldPath) {
            const parent = commands.find(item => item.id === parentId);
            if (!parent || parent.disabled || !menuCommands(parent.children ?? []).length)
                break;
            path.push(parentId);
            commands = menuCommands(parent.children ?? []);
            levels.push(commands);
        }
        if (path.length !== oldPath.length)
            this.expanded.set(path);
        if (!focused)
            return;
        const depth = oldParent ? oldPath.indexOf(oldParent) + 1 : 0;
        const level = levels[Math.min(depth, path.length)]!;
        if (depth > path.length || id && !level.some(item => item.id === id))
            this.pendingFocus.set(level[0]?.id ?? path.at(-1) ?? null);
    }
    private showPopup(popup: HTMLElement, anchor: HTMLElement): void { this.returnFocus ??= popup.ownerDocument.activeElement as HTMLElement | null; this.popupAnchor = anchor; popup.showPopover(); this.cleanup = this.registry.register({ element: popup, anchor, kind: 'popup', outside: true, dismiss: reason => reason === 'escape' ? this.closeLevel(this.focusedDepth()) : this.close(false) }); this.cleanup = this.combine(this.cleanup, observeOverlay(popup, anchor, () => this.position())); if (this.shouldFocus && !this.pendingFocus() && !this.pendingBack())
        this.pendingFocus.set(menuCommands(this.nodes())[0]?.id ?? null); }
    private focusCommand(id: string): void { this.pendingBack.set(null); this.pendingFocus.set(id); const popup = this.popup()?.nativeElement, button = popup?.querySelector<HTMLElement>('#' + CSS.escape(this.itemId(id))); if (popup?.matches(':popover-open') && button) {
        button.focus();
        if (popup.ownerDocument.activeElement === button)
            this.pendingFocus.set(null);
    } }
    private focusBack(id: string): void { this.pendingFocus.set(null); this.pendingBack.set(id); const popup = this.popup()?.nativeElement, button = popup?.querySelector<HTMLElement>('[data-menu-back="' + CSS.escape(id) + '"]'); if (popup?.matches(':popover-open') && button) {
        button.focus();
        if (popup.ownerDocument.activeElement === button)
            this.pendingBack.set(null);
    } }
    private logicalContext(id: string | null, back: string | null): {
        item: MenuItem | null;
        parent: MenuItem | null;
        depth: number;
    } | null { let level = menuCommands(this.nodes()), parent: MenuItem | null = null; for (let depth = 0; depth <= this.expanded().length; depth++) {
        const item = id ? level.find(item => item.id === id) : null;
        if (item || back && parent?.id === back)
            return { item: item ?? null, parent, depth };
        const next = level.find(item => item.id === this.expanded()[depth]);
        if (!next)
            break;
        parent = next;
        level = menuCommands(next.children ?? []);
    } return null; }
    private combine(first: () => void, second: () => void): () => void { return () => { first(); second(); }; }
    focusTrigger(): void { this.anchorElement()?.focus(); }
    openMenu(edge:'first'|'last'='first'):void {
        if(this.disabled() || this.anchor() && !availableOverlayAnchor(this.anchor()!)) return;
        const commands=menuCommands(this.nodes()),id=(edge==='last'?commands.at(-1):commands[0])?.id;
        if(!id)return;
        this.shouldFocus=true;this.point=null;this.returnFocus=this.anchorElement()??null;
        if(!this.opened()){this.opened.set(true);this.openChange.emit(true);}
        const popup=this.popup()?.nativeElement,anchor=this.anchorElement();
        if(popup&&anchor&&!popup.matches(':popover-open'))this.showPopup(popup,anchor);
        this.position();this.focusCommand(id);
    }
    dismiss(restore=true):void {this.close(restore);}
    protected itemId(id: string): string { return this.menuId() + '-item-' + encodeURIComponent(id); }
    protected role(item: MenuItem): string { return item.type === 'checkbox' ? 'menuitemcheckbox' : item.type === 'radio' ? 'menuitemradio' : 'menuitem'; }
    protected toggle(): void {
        if(this.disabled()||!menuCommands(this.nodes()).length)return;
        this.shouldFocus = true;
        if (this.opened()) {
            this.close(true);
            return;
        }
        this.point = null;
        this.returnFocus = this.anchorElement() ?? null;
        this.opened.set(true);
        this.openChange.emit(true);
    }
    protected triggerKey(event: KeyboardEvent): void {
        if (this.disabled()||event.defaultPrevented||event.isComposing||event.keyCode===229)
            return;
        if (event.key === 'Tab' && this.opened()) {
            this.key(event, null, null, 0);
            return;
        }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            this.openMenu(event.key==='ArrowUp'?'last':'first');
        }
    }
    protected select(item: MenuItem, depth: number): void {
        if (item.disabled || this.disabled())
            return;
        if (menuCommands(item.children ?? []).length) {
            this.openChildren(item, depth, true);
            return;
        }
        let chosen = item;
        if (item.type === 'checkbox' || item.type === 'radio') {
            const next = selectMenuCheck(this.currentItems(), item);
            this.currentItems.set(next);
            this.itemsChange.emit(next);
            const find = (nodes: readonly MenuItem[]): MenuItem | undefined => {
                for (const node of nodes) {
                    if (node.id === item.id)
                        return node;
                    const child = find(node.children ?? []);
                    if (child)
                        return child;
                }
                return undefined;
            };
            chosen = find(next)!;
        }
        this.selected.emit({ item: chosen, path: menuPath(this.currentItems(), item.id) });
        if (this.closeOnSelect())
            this.close(true);
    }
    private openChildren(item: MenuItem, depth: number, focus: boolean): void {
        if (item.disabled || !menuCommands(item.children ?? []).length)
            return;
        this.expanded.update(path => [...path.slice(0, depth), item.id]);
        if (focus)
            this.focusCommand(menuCommands(item.children ?? [])[0]!.id);
    }
    protected closeLevel(depth: number): void {
        if (depth <= 0) {
            this.close(true);
            return;
        }
        const parent = this.expanded()[depth - 1];
        this.expanded.update(path => path.slice(0, depth - 1));
        if (parent)
            this.focusCommand(parent);
    }
    private close(restore: boolean): void {
        if (!this.opened())
            return;
        this.opened.set(false);
        this.expanded.set([]);
        this.pendingFocus.set(null);
        this.pendingBack.set(null);
        this.hidePopup();
        this.openChange.emit(false);
        if (restore)
            restoreFocus(this.returnFocus, this.anchorElement() ?? null);
        this.returnFocus = null;
    }
    private hidePopup(): void {
        const popup = this.popup()?.nativeElement;
        if (popup?.matches(':popover-open'))
            popup.hidePopover();
        this.cleanup?.();
        this.cleanup = null;
        this.popupAnchor = null;
    }
    protected key(event: KeyboardEvent, item: MenuItem | null, parent: MenuItem | null, depth: number): void {
        if (event.defaultPrevented||event.isComposing||event.keyCode===229)
            return;
        const pending = this.logicalContext(this.pendingFocus(), this.pendingBack());
        if (pending) {
            item = pending.item;
            parent = pending.parent;
            depth = pending.depth;
        }
        if (event.key.length !== 1 || event.key === ' ') {
            this.prefix = '';
            this.prefixAt = 0;
        }
        const commands = menuCommands(parent?.children ?? this.nodes()), index = item ? commands.findIndex(command => command.id === item!.id) : commands.length;
        const rtl = this.element.ownerDocument.defaultView?.getComputedStyle(this.element).direction === 'rtl';
        if (event.key === 'Tab') {
            const trigger = this.anchorElement();
            if (trigger && this.tabExit() === 'native' && !this.menubar()) {
                this.close(false);
                if (restoreFocus(trigger)) nativeTabOrigin.set(event, trigger);
                return;
            }
            event.preventDefault();
            if(this.menubar()){this.close(false);this.rootNavigation.emit({direction:'exit',backwards:event.shiftKey});return;}
            const anchor = this.point ? (this.returnFocus ?? this.contextTarget()?.nativeElement) : this.anchorElement();
            this.close(false);
            if (anchor)
                focusOutsideMenu(anchor, event.shiftKey);
            return;
        }
        if (event.key === 'Escape') {
            event.preventDefault();
            this.closeLevel(depth);
            return;
        }
        if (event.key === (rtl ? 'ArrowLeft' : 'ArrowRight') && item) {
            event.preventDefault();
            if(menuCommands(item.children??[]).length)this.openChildren(item, depth, true);
            else if(this.menubar()){this.close(false);this.rootNavigation.emit({direction:'next'});}
            return;
        }
        if (event.key === (rtl ? 'ArrowRight' : 'ArrowLeft') && parent) {
            event.preventDefault();
            this.closeLevel(depth);
            return;
        }
        if(this.menubar()&&!parent&&event.key===(rtl?'ArrowRight':'ArrowLeft')){event.preventDefault();this.close(false);this.rootNavigation.emit({direction:'previous'});return;}
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            if (item)
                this.select(item, depth);
            else
                this.closeLevel(depth);
            return;
        }
        const count = commands.length + (parent ? 1 : 0);
        let target: number | undefined;
        if (event.key === 'ArrowDown')
            target = (index + 1) % count;
        else if (event.key === 'ArrowUp')
            target = (index - 1 + count) % count;
        else if (event.key === 'Home')
            target = 0;
        else if (event.key === 'End')
            target = count - 1;
        else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
            const now = performance.now();
            this.prefix = now - this.prefixAt > 600 ? event.key : this.prefix + event.key;
            this.prefixAt = now;
            const repeated = new Set(this.prefix).size === 1, prefix = (repeated ? event.key : this.prefix).toLocaleLowerCase(this.effectiveLocale());
            const ordered = [...commands.slice(index + 1), ...commands.slice(0, index + 1)], match = ordered.find(command => command.label?.trim().toLocaleLowerCase(this.effectiveLocale()).startsWith(prefix));
            if (match)
                target = commands.findIndex(command => command.id === match.id);
        }
        if (target !== undefined) {
            event.preventDefault();
            const command = commands[target];
            if (command)
                this.focusCommand(command.id);
            else if (parent)
                this.focusBack(parent.id);
        }
    }
    private position(): void {
        const popup = this.popup()?.nativeElement, anchor = this.anchorElement();
        if (!popup || !anchor || !popup.matches(':popover-open'))
            return;
        positionOverlay(popup, anchor, this.placement(), this.point);
        for (const submenu of popup.querySelectorAll<HTMLElement>('[data-menu-parent]')) {
            const parent = popup.querySelector<HTMLElement>('#' + CSS.escape(this.itemId(submenu.dataset['menuParent']!)));
            if (parent)
                positionOverlay(submenu, parent, 'right-start');
        }
    }
    private focusedDepth(): number { const parent = (this.element.ownerDocument.activeElement as HTMLElement | null)?.closest<HTMLElement>('[data-menu-parent]')?.dataset['menuParent']; return parent ? this.expanded().indexOf(parent) + 1 : 0; }
    protected hoverOpen(): void {
        this.stopHoverClose();
        if (this.trigger() === 'hover' && !this.disabled() && !this.opened() && menuCommands(this.nodes()).length) {
            this.shouldFocus = false;
            this.point = null;
            this.returnFocus = this.element.ownerDocument.activeElement as HTMLElement | null;
            this.opened.set(true);
            this.openChange.emit(true);
        }
    }
    protected hoverLeave(event: PointerEvent): void {
        if (this.trigger() !== 'hover' || this.popup()?.nativeElement.contains(this.element.ownerDocument.activeElement))
            return;
        const target = event.relatedTarget as Node | null;
        if (target && (this.element.contains(target) || this.anchor()?.contains(target)))
            return;
        this.hoverTimer = setTimeout(() => this.close(false), 200);
    }
    protected stopHoverClose(): void {
        if (this.hoverTimer !== null)
            clearTimeout(this.hoverTimer);
        this.hoverTimer = null;
    }
    protected contextMenu(event: MouseEvent): void {
        if (this.trigger() !== 'context' || this.disabled())
            return;
        event.preventDefault();
        this.point = { x: event.clientX, y: event.clientY };
        this.contextOrigin();
        this.opened.set(true);
        this.openChange.emit(true);
        this.pendingFocus.set(menuCommands(this.nodes())[0]?.id ?? null);
    }
    protected contextKey(event: KeyboardEvent): void {
        if (event.key === 'Tab' && this.opened()) {
            this.key(event, null, null, 0);
            return;
        }
        if (this.disabled() || !(event.key === 'ContextMenu' || event.key === 'F10' && event.shiftKey))
            return;
        event.preventDefault();
        const target = this.anchor() ?? this.contextTarget()?.nativeElement;
        if (!target)
            return;
        const rect = target.getBoundingClientRect();
        this.point = { x: rect.left, y: rect.bottom };
        this.contextOrigin();
        this.opened.set(true);
        this.openChange.emit(true);
        this.pendingFocus.set(menuCommands(this.nodes())[0]?.id ?? null);
    }
    private contextOrigin(): void {
        this.shouldFocus = true;
        const target = this.anchor() ?? this.contextTarget()?.nativeElement, active = this.element.ownerDocument.activeElement as HTMLElement | null;
        if (target && (!active || !target.contains(active)))
            target.focus({ preventScroll: true });
        this.returnFocus = this.element.ownerDocument.activeElement as HTMLElement | null;
    }
    protected hold(event: PointerEvent): void {
        if (this.disabled() || event.pointerType !== 'touch')
            return;
        this.stopHold();
        this.holdStart = { x: event.clientX, y: event.clientY };
        this.holdTimer = setTimeout(() => {
            if (this.disabled() || !menuCommands(this.nodes()).length) return;
            this.suppressHoldClick(event);
            this.point = this.holdStart;
            this.contextOrigin();
            this.opened.set(true);
            this.openChange.emit(true);
            this.pendingFocus.set(menuCommands(this.nodes())[0]?.id ?? null);
        }, 500);
    }
    private suppressHoldClick(press: PointerEvent): void {
        this.releaseHoldClick?.();
        const document = this.element.ownerDocument;
        let releaseTimer: ReturnType<typeof setTimeout> | undefined;
        const cleanup = () => {
            clearTimeout(releaseTimer);
            document.removeEventListener('pointerdown', cleanup, true);
            document.removeEventListener('pointerup', released, true);
            document.removeEventListener('pointercancel', canceled, true);
            document.removeEventListener('click', click, true);
            this.releaseHoldClick = null;
        };
        const released = (event: PointerEvent) => {
            if (event.pointerId === press.pointerId) releaseTimer = setTimeout(cleanup, 400);
        };
        const canceled = (event: PointerEvent) => {
            if (event.pointerId === press.pointerId) cleanup();
        };
        const click = (event: MouseEvent) => {
            const pointer = event as PointerEvent;
            if (!event.isTrusted || event.detail === 0 || pointer.pointerType && pointer.pointerType !== 'touch') return;
            if (pointer.pointerId !== press.pointerId && Math.hypot(event.clientX - press.clientX, event.clientY - press.clientY) > 8) return;
            // Release can retarget the compatibility click into the popup we just opened.
            event.preventDefault();
            event.stopImmediatePropagation();
            cleanup();
        };
        this.releaseHoldClick = cleanup;
        document.addEventListener('pointerdown', cleanup, true);
        document.addEventListener('pointerup', released, true);
        document.addEventListener('pointercancel', canceled, true);
        document.addEventListener('click', click, true);
    }
    protected moveHold(event: PointerEvent): void {
        if (this.holdStart && Math.hypot(event.clientX - this.holdStart.x, event.clientY - this.holdStart.y) > 8)
            this.stopHold();
    }
    protected stopHold(): void {
        if (this.holdTimer !== null)
            clearTimeout(this.holdTimer);
        this.holdTimer = null;
        this.holdStart = null;
    }
}
