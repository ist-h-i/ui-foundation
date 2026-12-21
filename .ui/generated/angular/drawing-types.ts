/** Document coordinates are CSS pixels at 100%. Origin top left, y increases downwards.
 * A box rotates clockwise around its centre. Path points are fractions of its unrotated box. */
export interface DrawingPoint { readonly x: number; readonly y: number }
export interface DrawingBox extends DrawingPoint { readonly width: number; readonly height: number }
export type DrawingKind = 'rect' | 'roundRect' | 'ellipse' | 'circle' | 'triangle' | 'polygon'
  | 'line' | 'polyline' | 'freehand' | 'bezier' | 'arrow' | 'text' | 'note' | 'node';
export interface DrawingObject extends DrawingBox {
  readonly id: string;
  readonly kind: DrawingKind;
  readonly layerId: string;
  readonly name: string;
  readonly rotation: number;
  readonly fill: string;
  readonly stroke: string;
  readonly strokeWidth: number;
  readonly opacity: number;
  readonly text: string;
  readonly fontSize: number;
  readonly align: 'left' | 'center' | 'right';
  readonly points?: readonly DrawingPoint[];
  readonly groupId?: string;
  readonly locked?: boolean;
}
export type DrawingPort = 'auto' | 'top' | 'bottom' | 'left' | 'right';
export type DrawingMarker = 'none' | 'arrow' | 'dot';
export interface DrawingConnection {
  readonly id: string;
  readonly layerId: string;
  readonly from: string;
  readonly to: string;
  readonly start: DrawingPort;
  readonly end: DrawingPort;
  readonly route: 'line' | 'orthogonal' | 'curve';
  readonly startMarker: DrawingMarker;
  readonly endMarker: DrawingMarker;
  readonly stroke: string;
  readonly strokeWidth: number;
  readonly label: string;
}
export interface DrawingLayer {
  readonly id: string;
  readonly name: string;
  readonly visible: boolean;
  readonly locked: boolean;
}
export interface DrawingGroup { readonly id: string; readonly parentId?: string }
export interface DrawingPage {
  readonly id: string;
  readonly name: string;
  readonly width: number;
  readonly height: number;
  readonly margin: number;
  readonly grid: number;
  readonly layers: readonly DrawingLayer[];
  readonly objects: readonly DrawingObject[];
  readonly connections: readonly DrawingConnection[];
  readonly groups: readonly DrawingGroup[];
}
export interface DrawingDocument {
  readonly version: 1;
  readonly pages: readonly DrawingPage[];
}
export interface DrawingViewport extends DrawingPoint { readonly zoom: number }
export interface DrawingSelection { readonly ids: readonly string[]; readonly primary: string | null }
export type DrawingTool = DrawingKind | 'select' | 'pan' | 'connect';
export interface DrawingObjectChange { readonly id: string; readonly changes: Partial<Omit<DrawingObject,'id'|'kind'|'groupId'>> }
export type DrawingIntent =
  | {type: 'select'; ids: readonly string[]; toggle?: boolean}
  | {type: 'tool'; tool: DrawingTool}
  | {type: 'viewport'; viewport: DrawingViewport}
  | {type: 'snap'; enabled: boolean}
  | {type: 'add'; object: DrawingObject}
  | {type: 'update'; changes: readonly DrawingObjectChange[]}
  | {type: 'move'; dx: number; dy: number; targets?: readonly string[]; pageId?: string}
  | {type: 'rotate'; degrees: number; targets?: readonly string[]; pageId?: string}
  | {type: 'scale'; factor: number}
  | {type: 'align'; mode: 'left'|'right'|'top'|'bottom'|'centerX'|'centerY'|'distributeX'|'distributeY'}
  | {type: 'order'; mode: 'front'|'back'|'forward'|'backward'}
  | {type: 'delete'|'copy'|'paste'|'duplicate'|'undo'|'redo'|'group'|'ungroup'}
  | {type: 'connect'; connection: DrawingConnection}
  | {type: 'edge'; id: string; changes: Partial<Omit<DrawingConnection,'id'>>}
  | {type: 'layer'; id: string; changes: Partial<Omit<DrawingLayer,'id'>>}
  | {type: 'addLayer'|'addPage'; name: string}
  | {type: 'orderLayer'; id: string; delta: 1|-1}
  | {type: 'selectLayer'|'selectPage'; id: string}
  | {type: 'page'; changes: Partial<Pick<DrawingPage,'name'|'width'|'height'|'margin'|'grid'>>};
export interface DrawingSlot<T> { readonly index: number; readonly value: T }
export interface DrawingPageDelta {
  readonly settings?: Pick<DrawingPage, 'id'|'name'|'width'|'height'|'margin'|'grid'>;
  readonly objects?: readonly DrawingSlot<DrawingObject>[];
  readonly layers?: readonly DrawingSlot<DrawingLayer>[];
  readonly connections?: readonly DrawingSlot<DrawingConnection>[];
  readonly groups?: readonly DrawingSlot<DrawingGroup>[];
}
export interface DrawingPatch {
  readonly pageId: string;
  readonly before: DrawingPageDelta;
  readonly after: DrawingPageDelta;
  readonly beforeSelection: DrawingSelection;
  readonly afterSelection: DrawingSelection;
  readonly beforeLayer: string;
  readonly afterLayer: string;
  readonly beforePage: string;
  readonly beforeId: number;
  readonly afterId: number;
  readonly bytes: number;
  readonly index?: number;
}
export interface DrawingHistory {
  readonly past: readonly DrawingPatch[];
  readonly future: readonly DrawingPatch[];
  readonly limit: number;
  readonly maxBytes: number;
}
export interface DrawingState {
  /** Stable for edits, undo and redo. A new load starts a distinct local session. */
  readonly session: object;
  readonly document: DrawingDocument;
  readonly pageId: string;
  readonly layerId: string;
  readonly selection: DrawingSelection;
  readonly viewport: DrawingViewport;
  readonly tool: DrawingTool;
  readonly snap: boolean;
  readonly revision: number;
  readonly contentId: number;
  readonly savedId: number;
  readonly history: DrawingHistory;
  readonly clipboard: {objects: readonly DrawingObject[]; connections: readonly DrawingConnection[]; groups: readonly DrawingGroup[]} | null;
}
