import { computed, type Signal } from '@angular/core';
import { drawingIndex } from './drawing-selection';
import type { DrawingConnection, DrawingObject, DrawingPage, DrawingState } from './drawing-types';

/** The model selects every child of a group, while alignment and distribution
 * use the whole group as one unit. Reuse its page index for both views. */
export function selectionFor(state: Signal<DrawingState>, page: Signal<DrawingPage>) {
  const ids = computed(() => state().selection.ids);
  const targets = computed(() => {
    const index = drawingIndex(page());
    return ids().map(id => index.objects.get(id) ?? index.connections.get(id)!);
  });
  const objects = computed(() => targets().filter((target): target is DrawingObject => 'kind' in target));
  const units = computed(() => {
    const index = drawingIndex(page());
    return new Set(objects().map(o => o.groupId ? index.root(o.groupId) : o.id)).size;
  });
  const connection = computed(() => {
    const item = targets()[0];
    return targets().length === 1 && 'from' in item ? item : null;
  });
  const locked = computed(() => objects().some(o => o.locked));
  return {ids, targets, objects, units, connection, locked};
}

export function searchable(item: DrawingObject | DrawingConnection) {
  return ('kind' in item ? item.name + ' ' + item.text : item.label + ' ' + item.from + ' ' + item.to)
    .concat(' ', item.id).toLowerCase();
}
