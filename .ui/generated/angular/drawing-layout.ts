import {connectionLabelSize, measuredDrawingPage, type MeasureText} from './drawing-connections';
import {drawingBounds} from './drawing-geometry';
import {drawingIndex} from './drawing-selection';
import type {DrawingBox, DrawingIntent, DrawingObject, DrawingObjectChange, DrawingPage, DrawingState} from './drawing-types';

type Direction = 'LR' | 'TB';
const rankGap = 56, siblingGap = 40, bandLimit = 900_000;
interface Vertex {
  members: DrawingObject[];
  bounds: DrawingBox;
  incoming: Vertex[];
  outgoing: Vertex[];
  index: number;
  component: number;
  rank: number;
  order: number;
  gap: number;
  x: number;
  y: number;
}

/** A group is one rigid vertex. Any locked member fixes the entire group. */
function graph(page: DrawingPage, horizontal: boolean, measure?: MeasureText) {
  const {root, visible, enabled} = drawingIndex(page);
  const blocks = new Map<string, DrawingObject[]>();
  const targets = new Set<string>();
  for (const o of page.objects) {
    if (!visible(o.id)) continue;
    if (o.kind === 'node') targets.add(o.id);
    const key = o.groupId ? root(o.groupId) : o.id;
    let block = blocks.get(key);
    if (!block) blocks.set(key, block = []);
    block.push(o);
  }
  const edges = page.connections.filter(e => visible(e.id));
  for (const edge of edges) {
    targets.add(edge.from);
    targets.add(edge.to);
  }

  const vertices: Vertex[] = [], fixed: DrawingBox[] = [];
  const owners = new Map<string, Vertex>();
  for (const members of blocks.values()) {
    const bounds = drawingBounds(members);
    if (members.some(o => o.locked || !enabled(o.layerId)) ||
        (targets.size && !members.some(o => targets.has(o.id)))) {
      fixed.push(bounds);
      continue;
    }
    const vertex: Vertex = {
      members, bounds, incoming: [], outgoing: [], index: vertices.length,
      component: -1, rank: -1, order: 0, gap: rankGap, x: 0, y: 0,
    };
    vertices.push(vertex);
    for (const o of members) owners.set(o.id, vertex);
  }
  for (const edge of edges) {
    const a = owners.get(edge.from), b = owners.get(edge.to);
    if (!a || !b) continue;
    if (a !== b) {
      a.outgoing.push(b);
      b.incoming.push(a);
    }
    const label = connectionLabelSize(edge.label, measure);
    a.gap = Math.max(a.gap, 32 + (horizontal ? label.width : label.height));
  }
  return {vertices, fixed};
}

/** Iterative Kosaraju. Reverse finish order visits the condensation DAG upstream first. */
function assignRanks(vertices: Vertex[]) {
  const seen = new Set<Vertex>(), finished: Vertex[] = [];
  for (const root of vertices) {
    if (seen.has(root)) continue;
    const stack = [{v:root, next:0}];
    seen.add(root);
    while (stack.length) {
      const current = stack.at(-1)!;
      const next = current.v.outgoing[current.next++];
      if (!next) {
        finished.push(current.v);
        stack.pop();
      } else if (!seen.has(next)) {
        seen.add(next);
        stack.push({v:next, next:0});
      }
    }
  }
  const lastRanks: number[] = [];
  for (const root of finished.reverse()) {
    if (root.component !== -1) continue;
    const component = [root], id = lastRanks.length;
    root.component = id;
    for (const v of component) for (const parent of v.incoming) {
      if (parent.component === -1) {
        parent.component = id;
        component.push(parent);
      }
    }
    // Each cycle fans out from its first entry. External successors start after the entire cycle.
    let start = root, rank = 0;
    for (const v of component) for (const parent of v.incoming) {
      if (parent.component !== id && lastRanks[parent.component]! + 1 > rank) {
        rank = lastRanks[parent.component]! + 1;
        start = v;
      }
    }
    start.rank = rank;
    const queue = [start];
    for (const v of queue) for (const child of v.outgoing) {
      if (child.component === id && child.rank === -1) {
        child.rank = v.rank + 1;
        queue.push(child);
      }
    }
    lastRanks.push(queue.at(-1)!.rank);
  }
}

function connected(vertices: Vertex[]): Vertex[][] {
  const visited = new Set<Vertex>(), result: Vertex[][] = [];
  for (const root of vertices) {
    if (visited.has(root)) continue;
    const group = [root];
    visited.add(root);
    for (const v of group) for (const next of [...v.incoming, ...v.outgoing]) {
      if (visited.has(next)) continue;
      visited.add(next);
      group.push(next);
    }
    result.push(group);
  }
  return result;
}

/** Alternate barycentric sweeps. Equal weights keep the prior order and do not depend on coordinates. */
function orderedRanks(group: Vertex[]) {
  const levels: Vertex[][] = [];
  for (const v of group) (levels[v.rank] ??= []).push(v);
  const update = (level: Vertex[]) => level.forEach((v, i) => v.order = (i + 0.5) / level.length);
  for (const level of levels) {
    level.sort((a,b) => a.index - b.index);
    update(level);
  }
  for (let sweep = 0; sweep < 4; sweep++) {
    const forward = sweep % 2 === 0;
    for (let i = 1; i < levels.length; i++) {
      const level = levels[forward ? i : levels.length - i - 1]!;
      if (level.length < 2) continue;
      for (const v of level) {
        let weight = 0, count = 0;
        for (const w of forward ? v.incoming : v.outgoing) {
          if (forward ? w.rank < v.rank : w.rank > v.rank) {
            weight += w.order;
            count++;
          }
        }
        if (count) v.order = weight / count;
      }
      level.sort((a,b) => a.order - b.order);
      update(level);
    }
  }
  return levels;
}

function position(group: Vertex[], horizontal: boolean) {
  const along = (v: Vertex) => horizontal ? v.bounds.width : v.bounds.height;
  const across = (v: Vertex) => horizontal ? v.bounds.height : v.bounds.width;
  // Split a very wide rank without reordering siblings. Keep the same coordinate
  // budget on the other axis for unusually deep graphs.
  const levels = orderedRanks(group).flatMap(rank => {
    const parts: Vertex[][] = [];
    let size = 0;
    for (const v of rank) {
      if (!parts.length || size + across(v) > bandLimit) {
        parts.push([]);
        size = 0;
      }
      parts.at(-1)!.push(v);
      size += across(v) + siblingGap;
    }
    return parts;
  }).map(level => ({
    level,
    width: level.reduce((max,v) => Math.max(max, along(v)), 0),
    height: level.reduce((sum,v) => sum + across(v) + siblingGap, -siblingGap),
    gap: level.reduce((max,v) => Math.max(max, v.gap), rankGap),
  }));
  // In a tree, reserve each subtree's whole span under its parent. Merely centring
  // the ranks independently folds large fan-outs across unrelated branches.
  const tree = levels.length > 1 && levels[0]!.level.length === 1 &&
    levels.every(({level},rank) => level.every(v => v.rank === rank && v.incoming.length === (rank ? 1 : 0)));
  const spans = new Map<Vertex, number>(), centres = new Map<Vertex, number>();
  let height = levels.reduce((max,level) => Math.max(max, level.height), 0);
  if (tree) {
    const children = (v: Vertex) => v.outgoing.reduce((sum,w) => sum + spans.get(w)! + siblingGap, -siblingGap);
    for (let i = levels.length - 1; i >= 0; i--) for (const v of levels[i]!.level) {
      spans.set(v, Math.max(across(v), children(v)));
    }
    const root = levels[0]!.level[0]!;
    if (spans.get(root)! <= bandLimit) {
      height = spans.get(root)!;
      centres.set(root,height / 2);
      for (const {level} of levels) for (const v of level) {
        let start = centres.get(v)! - children(v) / 2;
        for (const child of v.outgoing.sort((a,b) => a.order - b.order)) {
          const span = spans.get(child)!;
          centres.set(child,start + span / 2);
          start += span + siblingGap;
        }
      }
    }
  }
  let x = 0, y = 0, width = 0;
  for (const level of levels) {
    // Avoid spilling a deep chain past the document coordinate limit.
    if (x && x + level.width > bandLimit) {
      x = 0;
      y += height + rankGap;
    }
    let row = y + (height - level.height) / 2;
    for (const v of level.level) {
      const column = x + (level.width - along(v)) / 2;
      const top = centres.size ? y + centres.get(v)! - across(v) / 2 : row;
      v.x = horizontal ? column : top;
      v.y = horizontal ? top : column;
      row += across(v) + siblingGap;
    }
    width = Math.max(width, x + level.width);
    x += level.width + level.gap;
  }
  return horizontal ? {width, height: y + height} : {width: y + height, height: width};
}

function pack(vertices: Vertex[], page: DrawingPage, horizontal: boolean) {
  let x = 0, y = 0, width = 0, bottom = 0, start = 0, rowEnd = 0;
  for (const group of connected(vertices)) {
    const size = position(group, horizontal);
    if (x > start && x + size.width > start + page.width - page.margin * 2) {
      x = start;
      y = rowEnd + rankGap;
    }
    // A narrow sheet with many disconnected components can exhaust the y budget.
    if (y && y + size.height > bandLimit) {
      start = x = width + rankGap;
      rowEnd = y = 0;
    }
    for (const v of group) { v.x += x; v.y += y; }
    width = Math.max(width, x + size.width);
    rowEnd = Math.max(rowEnd, y + size.height);
    bottom = Math.max(bottom, rowEnd);
    x += size.width + rankGap;
  }
  return {x:page.margin, y:page.margin, width, height:bottom};
}

// Find the nearest clear horizontal or vertical strip, without moving locked objects.
function clearOrigin(area: DrawingBox, fixed: DrawingBox[]) {
  const shift = (axis: 'x' | 'y') => {
    const cross = axis === 'x' ? 'y' : 'x';
    const size = axis === 'x' ? 'width' : 'height';
    const depth = axis === 'x' ? 'height' : 'width';
    let start = area[axis];
    for (const box of fixed.sort((a,b) => a[axis] - b[axis])) {
      if (area[cross] >= box[cross] + box[depth] || area[cross] + area[depth] <= box[cross]) continue;
      if (start + area[size] <= box[axis]) break;
      if (start < box[axis] + box[size]) start = box[axis] + box[size] + siblingGap;
    }
    return start;
  };
  const x = shift('x'), y = shift('y');
  return x - area.x < y - area.y ? {x,y:area.y} : {x:area.x,y};
}

/** One undoable update on the active page. Free artwork is retained if a graph is present. */
export function layoutDrawing(state: DrawingState, direction: Direction, measure?: MeasureText): DrawingIntent {
  if (direction !== 'LR' && direction !== 'TB') throw new RangeError('direction');
  const original = state.document.pages.find(p => p.id === state.pageId)!;
  const page = measuredDrawingPage(original, measure), horizontal = direction === 'LR';
  const {vertices, fixed} = graph(page, horizontal, measure);
  assignRanks(vertices);
  const origin = clearOrigin(pack(vertices, page, horizontal), fixed);
  const before = new Map(original.objects.map(o => [o.id, o]));
  const changes: DrawingObjectChange[] = [];
  for (const v of vertices) {
    const dx = origin.x + v.x - v.bounds.x, dy = origin.y + v.y - v.bounds.y;
    for (const o of v.members) {
      if (Math.abs(dx) > 1e-7 || Math.abs(dy) > 1e-7 || o.height !== before.get(o.id)!.height) {
        changes.push({id:o.id, changes:{x:o.x + dx, y:o.y + dy, height:o.height}});
      }
    }
  }
  return {type:'update', changes};
}
