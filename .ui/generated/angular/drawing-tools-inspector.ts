import { ChangeDetectionStrategy, Component, computed, inject, input, linkedSignal, output, signal } from '@angular/core';
import { ActionControl } from './action-control';
import { currentPage, drawingPoints } from './drawing-model';
import { drawingIndex } from './drawing-selection';
import { pointListId, DrawingChoice, DrawingDrafts, DrawingPanel, DrawingValue, injectDrawingText, panelStyles, type DrawingOption } from './drawing-tools-controls';
import { searchable, selectionFor } from './drawing-tools-selection';
import type { DrawingConnection, DrawingIntent, DrawingObjectChange, DrawingState } from './drawing-types';

type EdgeChange = Partial<Omit<DrawingConnection, 'id'>>;
const endpointLimit = 20;
const pixelsPerMillimeter = 96 / 25.4;

@Component({
  selector: 'ui-drawing-inspector', standalone: true,
  providers: [{provide: DrawingDrafts, useFactory: () => DrawingPanel.fields(inject(DrawingInspector))}],
  imports: [ActionControl, DrawingChoice, DrawingValue], changeDetection: ChangeDetectionStrategy.OnPush,
  styles: panelStyles,
  template: `
    @if (drafts.recovered(); as saved) {
      <label>{{saved.label}}<textarea readonly class="ui-field-control" data-recovered-draft [value]="saved.text"></textarea></label>
    }
    @let sheet = page();
    @let object = single();
    @let edge = selection.connection();
    @let off = !editable();
    <h2>{{ t('inspector') }}</h2>
    <ui-drawing-choice field="unit" [label]="t('unit')" [options]="units()" [value]="unit()"
      [disabled]="blocked()" (picked)="unit.set($event === 'mm' ? 'mm' : 'px')" />

    @if (!selection.ids().length) {
      <h3 class="section">{{ t('page') }}</h3>
      <ui-drawing-value field="pageName" [label]="t('pageName')" kind="name" [value]="sheet.name"
        [scope]="sheet.id" [disabled]="off" (edited)="intent.emit({type: 'page', changes: {name: $event}})" />
      <div class="pair">
        @for (key of pageKeys; track key) {
          <ui-drawing-value [field]="key" [label]="measureLabel(key)" [value]="sheet[key] / ratio()"
            [scope]="measureScope()" [min]="pageMin(key)" [max]="pageMax(key)" [disabled]="off"
            (measured)="setPage(key, $event)" />
        }
      </div>
    } @else {
      <div class="row section">
        <h3 class="grow">{{ t('selected') }} {{ selection.ids().length }}</h3>
        @if (allObjects()) {
          <button uiAction data-action="lock-object" [disabled]="blocked() || readonly()"
            (click)="update({locked: !selection.locked()})">{{ t(selection.locked() ? 'unlock' : 'lock') }}</button>
        }
      </div>
      @if (object) {
        <ui-drawing-value field="name" [label]="t('name')" kind="name" [value]="object.name" [scope]="scope()"
          [disabled]="off" (edited)="update({name: $event})" />
      }
      @if (layerId()) {
        <ui-drawing-choice field="objectLayer" [label]="t('layer')" [options]="layers()" [value]="layerId()"
          [disabled]="off" (picked)="setLayer($event)" />
      }
      @if (allObjects()) {
        <h3 class="section">{{ t('size') }}</h3>
        @if (object) {
          <p class="muted">{{ t('positionHelp') }}</p>
          <div class="pair">
            @for (key of boxKeys; track key) {
              <ui-drawing-value [field]="key" [label]="measureLabel(key)" [value]="object[key] / ratio()"
                [scope]="measureScope()" [min]="(key === 'x' || key === 'y' ? -1000000 : 0.001) / ratio()"
                [max]="1000000 / ratio()" [disabled]="off" (measured)="box(key, $event)" />
            }
          </div>
          <div class="pair">
            <ui-drawing-value field="rotation" [label]="t('rotation')" [value]="object.rotation" [scope]="scope()"
              [disabled]="off" (measured)="update({rotation: $event})" />
            <ui-drawing-value field="opacity" [label]="t('opacity')" [value]="object.opacity * 100"
              [scope]="scope()" [min]="0" [max]="100" [disabled]="off" (measured)="update({opacity: $event / 100})" />
          </div>
        } @else {
          <div class="pair">
            <ui-drawing-value field="deltaX" [label]="measureLabel('deltaX')" [scope]="measureScope()"
              [value]="0" [disabled]="off" (measured)="intent.emit({type: 'move', dx: $event * ratio(), dy: 0})" />
            <ui-drawing-value field="deltaY" [label]="measureLabel('deltaY')" [scope]="measureScope()"
              [value]="0" [disabled]="off" (measured)="intent.emit({type: 'move', dx: 0, dy: $event * ratio()})" />
            <ui-drawing-value field="angle" [label]="t('angle')" [scope]="scope()"
              [value]="0" [disabled]="off" (measured)="intent.emit({type: 'rotate', degrees: $event})" />
            <ui-drawing-value field="scale" [label]="t('scale')" [scope]="scope()" [min]="0.001"
              [value]="100" [disabled]="off" (measured)="intent.emit({type: 'scale', factor: $event / 100})" />
          </div>
        }
      }

      @if (points().length) {
        <h3 class="section">{{ t('point') }}</h3>
        <ui-drawing-value field="pointIndex" [label]="t('pointIndex') + ' / ' + points().length"
          [value]="pointIndex() + 1" [integer]="true" [min]="1" [max]="points().length" [scope]="scope()"
          [disabled]="blocked()" (measured)="activePoint.set($event - 1)" />
        <p class="muted">{{ t('pointHelp') }}</p>
        <div class="pair">
          @for (axis of axes; track axis) {
            <ui-drawing-value [field]="axis === 'x' ? 'pointX' : 'pointY'" [label]="t(axis === 'x' ? 'pointX' : 'pointY')"
              [value]="points()[pointIndex()][axis] * 100" [scope]="scope() + ':' + pointList() + ':' + pointIndex()"
              [min]="-10000" [max]="10000" [disabled]="off" (measured)="setPoint(axis, $event)" />
          }
        </div>
        @if (canEditCount()) {
          @if (pendingPoint()) { <p class="muted">{{ t('pointPending') }}</p> }
          <div class="row">
            <button uiAction data-action="add-point" [disabled]="off || pendingPoint()" (click)="insertPoint()">{{ t('addPoint') }}</button>
            <button uiAction data-action="remove-point" [disabled]="off || pendingPoint() || points().length <= (object?.kind === 'polygon' ? 3 : 2)"
              (click)="removePoint()">{{ t('removePoint') }}</button>
          </div>
        }
      }

      @if (object) {
        <h3 class="section">{{ t('text') }}</h3>
        <ui-drawing-value field="text" [label]="t('text')" kind="text" [value]="object.text"
          [scope]="scope()" [disabled]="off" (edited)="update({text: $event})" />
        <div class="pair">
          <ui-drawing-value field="fontSize" [label]="measureLabel('fontSize')" [value]="object.fontSize / ratio()"
            [scope]="measureScope()" [min]="0.001 / ratio()" [max]="1000000 / ratio()" [disabled]="off"
            (measured)="update({fontSize: $event * ratio()})" />
          <ui-drawing-choice field="align" [label]="t('textAlign')" [options]="alignments()"
            [value]="object.align" [disabled]="off" (picked)="setAlign($event)" />
        </div>
      }

      @if (edge) {
        <ui-drawing-value field="label" [label]="t('label')" kind="text" [value]="edge.label"
          [scope]="scope()" [disabled]="off" (edited)="changeEdge({label: $event})" />
        <h3 class="section">{{ t('connection') }}</h3>
        @if (sheet.objects.length > endpointLimit) {
          <label>
            {{ t('filterEndpoints') }}
            <input #filter class="ui-field-control" type="search" data-field="endpoints" [value]="endpointQuery()"
              [disabled]="blocked()" (input)="endpointQuery.set(filter.value)" />
          </label>
          <p class="muted">{{ t('endpointLimit') }}</p>
        }
        @for (key of ends; track key) {
          <ui-drawing-choice [field]="key" [label]="t(key)" [options]="endpoints()" [value]="edge[key]"
            [disabled]="off" (picked)="setEndpoint(key, $event)" />
        }
        <ui-drawing-choice field="route" [label]="t('route')" [options]="routes()" [value]="edge.route"
          [disabled]="off" (picked)="setRoute($event)" />
        <div class="pair">
          @for (key of ports; track key) {
            <ui-drawing-choice [field]="key" [label]="t(key)" [options]="portOptions()" [value]="edge[key]"
              [disabled]="off" (picked)="setEndpoint(key, $event)" />
          }
          @for (key of marks; track key) {
            <ui-drawing-choice [field]="key" [label]="t(key)" [options]="markers()" [value]="edge[key]"
              [disabled]="off" (picked)="setEndpoint(key, $event)" />
          }
        </div>
      }
      @if (object || edge) {
        <h3 class="section">{{ t('appearance') }}</h3>
        @if (object) {
          <ui-drawing-value field="fill" [label]="t('fill')" kind="color" [value]="object.fill"
            [scope]="scope()" [disabled]="off" (edited)="update({fill: $event})" />
        }
        @let styled = object || edge!;
        <ui-drawing-value field="stroke" [label]="t('stroke')" kind="color" [value]="styled.stroke"
          [scope]="scope()" [disabled]="off" (edited)="setStroke({stroke: $event})" />
        <ui-drawing-value field="strokeWidth" [label]="measureLabel('strokeWidth')" [value]="styled.strokeWidth / ratio()"
          [scope]="measureScope()" [min]="edge ? 0.001 / ratio() : 0" [max]="1000000 / ratio()"
          [disabled]="off" (measured)="setStroke({strokeWidth: $event * ratio()})" />
      } @else {
        <p class="muted">{{ t('mixed') }}</p>
      }
    }
  `,
})
export class DrawingInspector extends DrawingPanel {
  readonly state = input.required<DrawingState>();
  readonly intent = output<DrawingIntent>();
  readonly readonly = input(false);
  readonly disabled = input(false);
  readonly busy = input(false);

  protected readonly t = injectDrawingText();
  protected readonly page = computed(() => currentPage(this.state()));
  protected readonly selection = selectionFor(this.state, this.page);
  protected readonly single = computed(() => this.selection.ids().length === 1 ? this.selection.objects()[0] ?? null : null);
  protected readonly allObjects = computed(() =>
    !!this.selection.objects().length && this.selection.objects().length === this.selection.ids().length);
  protected readonly blocked = computed(() => this.disabled() || this.busy());
  protected readonly editable = computed(() => !this.blocked() && !this.readonly() && !this.selection.locked());
  protected readonly scope = computed(() => [this.page().id, ...this.selection.ids().slice().sort()].join(' '));
  protected readonly measureScope = computed(() => this.scope() + ' ' + this.unit());
  protected readonly unit = signal<'px' | 'mm'>('px');
  protected readonly ratio = computed(() => this.unit() === 'mm' ? pixelsPerMillimeter : 1);
  protected readonly units = computed(() => ['px', 'mm'].map(value => ({value, label: this.t(value === 'px' ? 'px' : 'mm')})));
  protected readonly pageKeys = ['width', 'height', 'margin', 'grid'] as const;
  protected readonly boxKeys = ['x', 'y', 'width', 'height'] as const;
  protected readonly axes = ['x', 'y'] as const;
  protected readonly ends = ['from', 'to'] as const;
  protected readonly ports = ['start', 'end'] as const;
  protected readonly marks = ['startMarker', 'endMarker'] as const;
  protected readonly alignments = computed(() => (['left', 'center', 'right'] as const)
    .map(value => ({value, label: this.t(`align${value}`)})));
  protected readonly portOptions = computed(() => (['auto', 'left', 'top', 'right', 'bottom'] as const)
    .map(value => ({value, label: this.t(`port${value}`)})));
  protected readonly markers = computed(() => (['none', 'arrow', 'dot'] as const)
    .map(value => ({value, label: this.t(`marker${value}`)})));
  protected readonly routes = computed(() => (['line', 'orthogonal', 'curve'] as const)
    .map(value => ({value, label: this.t(`route${value}`)})));

  protected readonly layerId = computed(() => {
    const targets = this.selection.targets();
    if (!this.allObjects() && !this.selection.connection()) return '';
    return targets.every(item => item.layerId === targets[0].layerId) ? targets[0].layerId : '';
  });
  protected readonly layers = computed(() => this.page().layers.map(layer => ({
    value: layer.id, label: layer.name, disabled: !layer.visible || layer.locked,
  })).reverse());

  protected readonly endpointLimit = endpointLimit;
  protected readonly endpointQuery = linkedSignal(() => { this.scope(); return ''; });
  protected readonly endpoints = computed(() => {
    const edge = this.selection.connection();
    if (!edge) return [];
    const query = this.endpointQuery().trim().toLowerCase();
    const index = drawingIndex(this.page());
    const result: DrawingOption[] = [];
    let matches = 0;
    for (const object of this.page().objects) {
      const current = object.id === edge.from || object.id === edge.to;
      if (!current && (matches >= endpointLimit || !index.selectable(object.id) || !searchable(object).includes(query))) continue;
      if (!current) matches++;
      result.push({value: object.id, label: object.name + ' · ' + object.id, disabled: !index.selectable(object.id)});
    }
    return result;
  });

  protected readonly points = computed(() => {
    const object = this.single();
    return object && ['polygon', 'triangle', 'polyline', 'freehand', 'line', 'arrow', 'bezier'].includes(object.kind)
      ? drawingPoints(object) : [];
  });
  protected readonly activePoint = linkedSignal(() => { this.scope(); return 0; });
  protected override restoreMeasure(unit?:'px'|'mm',point?:number) {
    if (unit) this.unit.set(unit);
    if (point !== undefined) this.activePoint.set(point);
  }
  protected readonly pointIndex = computed(() => Math.min(this.activePoint(), this.points().length - 1));
  protected override matchesPoint(point:number) { return this.pointIndex() === point; }
  protected readonly pointList = computed(() => {
    const shape = this.single();
    return shape ? pointListId(shape) : null;
  });
  // Vertices are positional. Reindexing would give a different vertex an old draft.
  protected readonly pendingPoint = computed(() => {
    const id = this.single()?.id;
    return !!id && this.drafts.entries().some(({context}) =>
      context.pointList === this.pointList() && context.page === this.page().id && context.ids?.[0] === id);
  });
  protected readonly canEditCount = computed(() => ['polygon', 'polyline', 'freehand'].includes(this.single()?.kind ?? ''));

  protected measureLabel(key: 'width' | 'height' | 'x' | 'y' | 'margin' | 'grid' | 'deltaX' | 'deltaY' | 'fontSize' | 'strokeWidth') {
    return this.t(key) + ' (' + this.unit() + ')';
  }

  protected pageMin(key: typeof this.pageKeys[number]) {
    if (key === 'margin') return 0;
    if (key === 'grid') return .001 / this.ratio();
    return Math.max(1, this.page().margin * 2 + .00001) / this.ratio();
  }

  protected pageMax(key: typeof this.pageKeys[number]) {
    return (key === 'margin' ? Math.min(this.page().width, this.page().height) / 2 - .00001 : 1e6) / this.ratio();
  }

  protected setPage(key: typeof this.pageKeys[number], value: number) {
    this.intent.emit({type: 'page', changes: {[key]: value * this.ratio()}});
  }

  protected box(key: typeof this.boxKeys[number], value: number) {
    const size = value * this.ratio();
    if (this.single()?.kind === 'circle' && (key === 'width' || key === 'height')) this.update({width: size, height: size});
    else this.update({[key]: size});
  }

  protected update(changes: DrawingObjectChange['changes']) {
    this.intent.emit({type: 'update', changes: this.selection.objects().map(o => ({id: o.id, changes}))});
  }

  protected setLayer(layerId: string) {
    if (this.selection.connection()) this.changeEdge({layerId});
    else this.update({layerId});
  }

  protected setAlign(value: string) {
    if (value === 'left' || value === 'center' || value === 'right') this.update({align: value});
  }

  protected setPoint(key: 'x' | 'y', value: number) {
    this.update({points: this.points().map((p, index) => index === this.pointIndex() ? {...p, [key]: value / 100} : p)});
  }

  protected insertPoint() {
    if (this.pendingPoint()) return;
    const points = this.points().slice();
    const index = this.pointIndex();
    const current = points[index];
    const next = points[index + 1] ?? (this.single()?.kind === 'polygon' ? points[0] : points[index - 1]);
    const insertion = index + (points[index + 1] || this.single()?.kind === 'polygon' ? 1 : 0);
    points.splice(insertion, 0, {x: (current.x + next.x) / 2, y: (current.y + next.y) / 2});
    this.update({points});
    this.activePoint.set(insertion);
  }

  protected removePoint() {
    if (this.pendingPoint()) return;
    this.update({points: this.points().filter((_, index) => index !== this.pointIndex())});
  }

  protected setRoute(value: string) {
    if (value === 'line' || value === 'orthogonal' || value === 'curve') this.changeEdge({route: value});
  }

  protected setEndpoint(key: typeof this.ends[number] | typeof this.ports[number] | typeof this.marks[number], value: string) {
    this.changeEdge({[key]: value});
  }

  protected changeEdge(changes: EdgeChange) {
    const edge = this.selection.connection();
    if (edge) this.intent.emit({type: 'edge', id: edge.id, changes});
  }

  protected setStroke(changes: Pick<EdgeChange, 'stroke' | 'strokeWidth'>) {
    if (this.selection.connection()) this.changeEdge(changes);
    else this.update(changes);
  }
}
