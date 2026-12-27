import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Chat, type ChatAttachment, type ChatSendRequest } from '../../.ui/generated/angular/messaging';
import { DataTableView, TableTemplate, type TableDataState, type TableRowAction } from '../../.ui/generated/angular/advanced-table';
import { DataView, createCollectionView } from '../../.ui/generated/angular/collections';
import {
  FileExplorer, FileExplorerItemTemplate, type ExplorerNode, type ExplorerOperation,
} from '../../.ui/generated/angular/file-browser';
import { FileUpload } from '../../.ui/generated/angular/file-upload';
import { Kanban, KanbanCardTemplate, type BoardCard, type BoardColumn } from '../../.ui/generated/angular/boards';
import { MediaPlayer, type MediaCaption } from '../../.ui/generated/angular/media';
import { PDFViewer } from '../../.ui/generated/angular/pdf-viewer';
import { RichTextEditor } from '../../.ui/generated/angular/rich-text-editor';
import { TreeNodeTemplate, TreeSelect, type TreeNode } from '../../.ui/generated/angular/trees';
import { createTableState, type TableColumn } from '../../.ui/generated/angular/data-table';

interface ResultRow {id:string; name:string; review:'available'|'locked'|'archived';}

@Component({
  selector:'fixture-app',
  standalone:true,
  imports:[
    ActionControl, Chat, DataTableView, DataView, FileExplorer, FileExplorerItemTemplate,
    FileUpload, Kanban, KanbanCardTemplate, MediaPlayer, PDFViewer, RichTextEditor,
    TableTemplate, TreeNodeTemplate, TreeSelect,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `main > section + section { margin-block-start: var(--ui-space-section); }`,
  template:`
    <main class="fixture-main">
      <h1>一覧・添付・編集の構成</h1>
      <section aria-labelledby="composition-list-title">
        <h2 id="composition-list-title">サーバーの一覧</h2>
        <div class="fixture-actions">
          <button uiAction (click)="loading()">初回取得</button>
          <button uiAction (click)="updating()">一覧を更新</button>
          <button uiAction (click)="fail()">一時障害</button>
          <button uiAction (click)="noResults()">検索結果なし</button>
        </div>
        <ui-data-view data-testid="server-list" label="受領済みページ" mode="server"
          [items]="listRows()" [totalItems]="total()" keyField="id" labelField="name"
          [dataState]="listStatus()" retryAvailable (retry)="ready()" [state]="listState()" (stateChange)="listState.set($event)" />
        <p data-testid="server-query">{{listState().query}} / {{listState().page}}</p>
        <ui-data-table data-testid="server-native-table" tableId="server-native" caption="検索結果の表" mode="server"
          [rows]="listRows()" [columns]="columns" keyField="id" [state]="serverTableState()" [totalItems]="total()"
          [dataState]="listStatus()" [columnControls]="false" />
        <ui-data-table data-testid="server-virtual-table" tableId="server-virtual" caption="検索結果の仮想表" mode="server"
          [rows]="listRows()" [columns]="columns" keyField="id" [state]="serverTableState()" [totalItems]="total()"
          [dataState]="listStatus()" [columnControls]="false" virtualize />
      </section>
      <section aria-labelledby="composition-actions-title">
        <h2 id="composition-actions-title">表の行操作</h2>
        <div class="fixture-actions">
          <button uiAction type="button" (click)="showInline.set(!showInline())">行操作の表示を切り替える</button>
          <button uiAction type="button" (click)="republishReview()">行の審査状態を更新</button>
        </div>
        <ui-data-table tableId="composition-table" caption="審査中の申請" [rows]="tableRows()" [columns]="columns" keyField="id"
          [rowActions]="rowActions" (rowAction)="opened.set($event.action + ':' + $event.key)" [columnControls]="false" />
        <ui-data-table tableId="composition-virtual" caption="仮想表示の申請" [rows]="virtualRows()" [columns]="columns" keyField="id"
          [virtualize]="true" [pagination]="false" [columnControls]="false" selectionMode="single" [selectedKeys]="virtualSelection" [rowActions]="virtualRowActions"
          (rowAction)="opened.set('virtual-' + $event.action + ':' + $event.key)">
          <ng-template uiTableCell="name" [uiTableTemplateOf]="virtualRows()" let-row>
            <button uiAction type="button" (click)="opened.set('virtual:' + row.id)">{{row.name}}</button>
          </ng-template>
        </ui-data-table>
        <button uiAction type="button" (click)="visibilitySamples.set(virtualVisibilityCalls)">表示判定数を確認</button>
        <p data-testid="visibility-samples">{{visibilitySamples()}}</p>
        <p data-testid="table-action">{{opened()}}</p>
      </section>
      <section aria-labelledby="composition-items-title">
        <h2 id="composition-items-title">項目の表示</h2>
        <ui-tree-select controlId="composition-tree" label="支店の選択" [nodes]="nodes" [searchable]="false">
          <ng-template [uiTreeNodeTemplate]="nodes" let-node let-level="level"><strong>{{node.label}} · {{node.data}} · {{level}}</strong></ng-template>
        </ui-tree-select>
        <ui-kanban label="申請ボード" [columns]="boardColumns" [cards]="boardCards">
          <ng-template uiKanbanCard let-card let-column="column"><span data-testid="card-title">{{card.label}} · {{column.label}}</span></ng-template>
        </ui-kanban>
        <ui-file-explorer label="閲覧資料" [nodes]="files" [selected]="['file-a']" [operationVisible]="operationVisible">
          <ng-template uiFileExplorerItem let-node let-selected="selected"><span data-testid="file-title">{{node.label}} @if(selected){選択中}</span></ng-template>
        </ui-file-explorer>
      </section>
      <section aria-labelledby="composition-messages-title">
        <h2 id="composition-messages-title">添付と投稿</h2>
        <ui-file-upload label="書類を添付" controlId="compact-upload" presentation="trigger" accept=".txt"
          (valueChange)="picked.set($event[0]?.name ?? '')"/>
        <p data-testid="picked">{{picked()}}</p>
        <ui-chat label="連絡メモ" [allowAttachments]="false" [attachments]="attachments" (sendRequested)="sent.set($event)"/>
        <p data-testid="sent">{{sent()?.draft?.text}} / {{sent()?.draft?.attachments?.length}}</p>
      </section>
      <section aria-labelledby="composition-media-title">
        <h2 id="composition-media-title">メディアと編集</h2>
        <ui-audio-player label="ネイティブの録音" controls="native" src="/assets/media/tone.wav" [captions]="nativeCaptions"/>
        <ui-audio-player label="埋め込み用の録音" controls="custom" src="/assets/media/tone.wav"/>
        <ui-pdf-viewer #pdf label="審査資料" controls="external" [source]="pdfSource" workerUrl="/assets/pdf/pdf.worker.mjs" assetsBaseUrl="/assets/pdf/">
          <button uiAction uiPdfToolbar [disabled]="pdf.pages()<2" (click)="pdf.goToPage(2)">2ページ目を確認</button>
        </ui-pdf-viewer>
        <button uiAction (click)="showLinks.set(!showLinks())">リンク編集の切り替え</button>
        <ui-rich-text-editor label="注記" [toolbar]="showLinks()?['bold','link']:['bold']"/>
      </section>
    </main>
  `,
})
export class ContentCompositionCatalog {
  private readonly firstRow: ResultRow = {id:'a',name:'申請 A',review:'available'};
  readonly rows: readonly ResultRow[] = [this.firstRow,{id:'b',name:'申請 B',review:'archived'}];
  readonly tableRows=signal(this.rows);
  readonly columns: readonly TableColumn<ResultRow>[] = [
    {id:'name',field:'name',header:'申請',width:200},
    {id:'ui-row-actions',field:'id',header:'管理番号',width:110},
  ];
  readonly showInline=signal(true);
  readonly virtualSelection=['extra-120'];
  readonly rowActions: readonly TableRowAction<ResultRow>[] = [
    {id:'open',label:'詳細を開く',visible:()=>this.showInline()},
    {id:'reopen',label:'審査を再開',placement:'overflow',visible:row=>row.review!=='archived',disabled:row=>row.review==='locked'},
  ];
  private readonly extraRows = Array.from({length:240},(_,index):ResultRow => ({
    id:'extra-'+index,name:'申請 '+(index+3),review:'archived',
  }));
  readonly virtualRows = computed(() => [
    ...this.tableRows(), ...this.extraRows,
  ]);
  virtualVisibilityCalls=0;
  readonly visibilitySamples=signal(0);
  readonly virtualRowActions: readonly TableRowAction<ResultRow>[] = this.rowActions.map(action=>({
    ...action,
    visible: row=>{
      this.virtualVisibilityCalls++;
      return action.visible?.(row) ?? true;
    },
  }));
  readonly listRows=signal(this.rows);
  readonly listState=signal(createCollectionView({query:'送信済み',page:2}));
  readonly total=signal<number|null>(42);
  readonly listStatus=signal<TableDataState>({kind:'ready'});
  readonly serverTableState=computed(()=>({
    ...createTableState(this.listState().pageSize), search:this.listState().query, page:this.listState().page,
  }));
  readonly opened=signal('');
  readonly nodes: readonly TreeNode<string>[] = [{id:'tokyo', label:'東京支店', data:'営業'}];
  readonly boardColumns: readonly BoardColumn[] = [{id:'todo',label:'未処理'}];
  readonly boardCards: readonly BoardCard[] = [{id:'card-a',label:'添付を確認',columnId:'todo'}];
  readonly files: readonly ExplorerNode[] = [{id:'file-a',label:'手続きの案内',kind:'file'}];
  readonly operationVisible=(operation:ExplorerOperation,node:ExplorerNode|null)=>operation==='open'&&node?.kind==='file';
  readonly picked=signal('');
  readonly sent=signal<ChatSendRequest|null>(null);
  readonly attachments: readonly ChatAttachment[] = [{id:'draft-a',size:5,label:'下書き資料'}];
  readonly showLinks=signal(false);
  readonly nativeCaptions: readonly MediaCaption[] = [{id:'ja',language:'ja',label:'日本語',src:'/assets/media/sample.vtt'}];
  readonly pdfSource='/assets/media/sample.pdf';

  republishReview():void {
    this.firstRow.review=this.firstRow.review==='available'?'locked':'archived';
    this.tableRows.update(rows=>[...rows]);
  }
  loading():void {
    this.listRows.set([]);
    this.total.set(null);
    this.listStatus.set({kind:'loading',message:'最初のページを取得しています'});
  }
  updating():void {
    this.ready();
    this.listStatus.set({kind:'updating',message:'取得済みの結果を表示しながら更新しています'});
  }
  fail():void {this.listStatus.set({kind:'error',message:'一覧の取得に失敗しました'});}
  noResults():void {
    this.listRows.set([]);
    this.total.set(0);
    this.listStatus.set({kind:'ready'});
  }
  ready():void {
    this.listRows.set(this.rows);
    this.total.set(42);
    this.listStatus.set({kind:'ready'});
  }
}
