import {afterRenderEffect, computed, Directive, ElementRef, inject, input, output, untracked} from '@angular/core';
import {canFocus} from './focus';
import {validNavigationId} from './navigation-model';

function fragment(hash: string): string {
    try { return decodeURIComponent(hash.slice(1)); }
    catch { return ''; }
}

/** A table of contents made of native fragment links to focusable chapter headings. */
@Directive({selector: 'nav[uiChapterNavigation]', standalone: true})
export class ChapterNavigation {
    /** Heading IDs in reading order. Use tabindex="-1" on each heading. */
    readonly chapterIds = input.required<readonly string[]>();
    /** Vertical scrollport containing the headings. Defaults to the document. */
    readonly chapterRoot = input<HTMLElement | null>(null);
    /** The chapter being read, including changes caused by manual scrolling. */
    readonly currentChapterChange = output<string>();
    /** Explicit navigation only. Scrolling never activates a link or changes history. */
    readonly chapterActivated = output<string>();
    private readonly nav = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    // An equivalent array from the parent must not reset a pending destination.
    private readonly ids = computed(() => this.chapterIds(), {
        equal: (a, b) => a.length === b.length && a.every((id, index) => id === b[index]),
    });
    private current = '';
    private initialized = false;

    constructor() {
        afterRenderEffect(onCleanup => {
            const ids = this.ids(), root = this.chapterRoot();
            const document = this.nav.ownerDocument, view = document.defaultView;
            if (!view || !ids.length) return;
            if (ids.some(id => !validNavigationId(id)) || new Set(ids).size !== ids.length)
                throw new Error('Chapter navigation requires unique heading IDs.');
            if (root && root.ownerDocument !== document)
                throw new Error('Chapter navigation requires a scrollport in the same document.');
            untracked(() => onCleanup(this.observe(view, root, ids)));
        });
    }

    private observe(view: Window, root: HTMLElement | null, ids: readonly string[]): () => void {
        const document = this.nav.ownerDocument;
        const events = new AbortController();
        const {signal} = events;
        const headings = () => ids.map(id => document.getElementById(id))
            .filter((node): node is HTMLElement => !!node && (!root || root.contains(node)) && canFocus(node));
        const publish = (id: string) => {
            if (this.current === id) return;
            this.current = id;
            this.currentChapterChange.emit(id);
        };
        const top = () => root?.scrollTop ?? view.scrollY;
        const height = () => root?.clientHeight ?? view.innerHeight;
        const extent = () => (root ?? document.documentElement).scrollHeight - height();
        const edge = () => root ? root.getBoundingClientRect().top + root.clientTop : 0;
        // scrollIntoView accounts for asymmetric scroll padding and margins.
        // Keep the actual destination until we pass it or scroll back.
        let destination: {target: HTMLElement; top: number} | null = null;
        const followReading = () => {
            const targets = headings();
            if (!targets.length) return;
            // Match the alignment of an explicit jump. A small forward
            // scroll must not send the current link back one chapter.
            // The first and last chapters remain reachable even with short pages.
            const line = edge() + height() / 2;
            const position = top();
            if (destination) {
                const {target, top: start} = destination;
                const y = target.getBoundingClientRect().top;
                const reachedEnd = position > start && position >= extent() - 1;
                if (!reachedEnd && position > 1 && position >= start && targets.includes(target) && y > line && y < edge() + height()) {
                    publish(target.id);
                    return;
                }
                destination = null;
            }
            const first = targets[0];
            const active = position <= 1 ? first : position >= extent() - 1 ? targets.at(-1)
                : targets.reverse().find(target => target.getBoundingClientRect().top <= line);
            publish((active ?? first).id);
        };

        // An explicit jump owns reflow only while the user is still at that heading.
        // Keep the scroll offsets so a delayed scroll event from our own jump does
        // not look like a subsequent manual scroll.
        const remember = (target: HTMLElement) => ({target, top: top(), page: view.scrollY, extent: extent()});
        let jump: ReturnType<typeof remember> | null = null;
        const release = () => { jump = null; };
        const align = (target: HTMLElement) => {
            target.scrollIntoView({block: 'center', inline: 'nearest', behavior: 'instant'});
            jump = remember(target);
            destination = jump;
        };
        const reflow = () => {
            if (signal.aborted) return;
            if (jump && document.activeElement === jump.target && canFocus(jump.target)) {
                const rect = jump.target.getBoundingClientRect();
                if (rect.top < Math.max(0, edge()) || rect.top > edge() + height() / 2 + 1
                    || rect.bottom > Math.min(view.innerHeight, edge() + height()))
                    align(jump.target);
                else jump = remember(jump.target);
            } else {
                release();
                followReading();
            }
        };
        const scrolled = () => {
            if (jump) {
                if (jump.top === top() && jump.page === view.scrollY) return;
                if (jump.extent !== extent()) {
                    reflow();
                    return;
                }
                release();
            }
            followReading();
        };
        const visit = (target: HTMLElement) => {
            target.focus({preventScroll: true});
            align(target);
            publish(target.id);
            this.chapterActivated.emit(target.id);
        };
        const restore = (event?: HashChangeEvent) => {
            const hash = view.location.hash;
            if (!hash && (!event?.oldURL || !ids.includes(fragment(new URL(event.oldURL, view.location.href).hash)))) return;
            const id = hash ? fragment(hash) : ids[0];
            const target = headings().find(item => item.id === id);
            if (target) visit(target);
        };

        this.nav.addEventListener('click', event => {
            if (event.defaultPrevented || event.button || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
            const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
            if (!link || !this.nav.contains(link) || link.hasAttribute('download') || link.target && link.target !== '_self') return;
            const id = fragment(link.hash);
            const target = headings().find(item => item.id === id);
            if (!target) return;
            event.preventDefault();
            if (fragment(view.location.hash) !== id) {
                // A router's <base href> can point outside the current path.
                const url = new URL(view.location.href);
                url.hash = encodeURIComponent(id);
                view.history.pushState(view.history.state, '', url);
            }
            visit(target);
        }, {signal});
        view.addEventListener('hashchange', restore, {signal});
        view.addEventListener('resize', reflow, {signal});
        view.addEventListener('scroll', scrolled, {signal, passive: true});
        root?.addEventListener('scroll', scrolled, {signal, passive: true});
        view.addEventListener('wheel', event => { if (!event.ctrlKey) release(); }, {signal, passive: true});
        view.addEventListener('pointerdown', release, {signal});
        view.addEventListener('keydown', event => {
            if ([' ', 'Home', 'End', 'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown'].includes(event.key)) release();
        }, {signal});
        const resize = new ResizeObserver(reflow);
        resize.observe(document.body);
        if (root) resize.observe(root);
        for (const target of headings()) {
            resize.observe(target);
            if (target.parentElement) resize.observe(target.parentElement);
        }
        if (!this.initialized) {
            this.initialized = true;
            restore();
        }
        if (!jump) followReading();
        return () => {
            events.abort();
            resize.disconnect();
        };
    }
}
