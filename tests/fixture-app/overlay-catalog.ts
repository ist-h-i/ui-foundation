import {DialogVariantsCatalog,showScopedNotice} from './dialog-variants-catalog';
import {Injector,Component,ChangeDetectionStrategy,inject,signal} from '@angular/core';
import { ActionControl } from '../../.ui/generated/angular/action-control';
import { Card, CardTemplate, CardHeader, CardBody, CardFooter, CardMedia, CardActions } from '../../.ui/generated/angular/core';
import { Menu, type MenuItem } from '../../.ui/generated/angular/navigation-menus';
import { Dialog, DialogTemplate, type DialogCloseRequest, type DialogResult } from '../../.ui/generated/angular/dialog';
import {
  Snackbar, NotificationHost, NotificationService, type NotificationDedup, type NotificationPosition,
} from '../../.ui/generated/angular/notification';
import { OverlayHost } from '../../.ui/generated/angular/overlay';

@Component({selector:'overlay-catalog',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
 imports:[ActionControl,Card,CardTemplate,CardHeader,CardBody,CardFooter,CardMedia,CardActions,Menu,Dialog,DialogTemplate,Snackbar,NotificationHost,OverlayHost,DialogVariantsCatalog],
 template:`<section aria-label="Card・Menu・Dialog・通知の検証"><h2>領域と浮動表示の操作確認</h2>
  <ui-overlay-host>
   <div class="options catalog-settings"><label><input type="checkbox" [checked]="header()" (change)="header.set(checked($event))">Card見出し</label><label><input type="checkbox" [checked]="body()" (change)="body.set(checked($event))">Card本文</label><label><input type="checkbox" [checked]="media()" (change)="media.set(checked($event))">Card画像</label><label><input type="checkbox" [checked]="footer()" (change)="footer.set(checked($event))">Cardフッター</label><label><input type="checkbox" [checked]="actions()" (change)="actions.set(checked($event))">Card操作</label><label><input type="checkbox" [checked]="loading()" (change)="loading.set(checked($event))">Card取得中</label><label><input type="checkbox" [checked]="horizontal()" (change)="horizontal.set(checked($event))">Card横向き</label></div>
   <ui-card cardId="verification-card" title="申請内容" subtitle="編集内容を保持" label="編集用Card" [showHeader]="header()" [showBody]="body()" [showMedia]="media()" [showFooter]="footer()" [showActions]="actions()" [loading]="loading()" [orientation]="horizontal()?'horizontal':'vertical'" appearance="raised" [collapsible]="true" [collapsed]="collapsed()" (collapsedChange)="collapsed.set($event)">
    <ng-template uiCardTemplate="header" let-context><strong>見出しテンプレート: {{context.title}}</strong></ng-template>
    <ng-template uiCardTemplate="body"><label>Card内メモ<input class="ui-field-control" value="保持する入力"></label><div class="catalog-actions"><button uiAction (click)="body.set(false)">本文を隠す</button><button uiAction (click)="collapsed.set(true)">本文から折り畳む</button></div></ng-template>
    <ng-template uiCardTemplate="media"><div role="img" aria-label="申請の図">画像テンプレート</div></ng-template>
    <ng-template uiCardTemplate="footer"><p>フッターテンプレート</p></ng-template>
    <ng-template uiCardTemplate="actions"><button uiAction (click)="cardActions.update(increment)">Cardの操作を実行</button></ng-template>
   </ui-card>
   <ui-card cardId="projected-card" title="投影領域の例"><ui-card-header>投影見出し</ui-card-header><ui-card-body>投影本文</ui-card-body><ui-card-media>投影メディア</ui-card-media><ui-card-footer>投影フッター</ui-card-footer><ui-card-actions><button uiAction>投影操作</button></ui-card-actions></ui-card>
   <p data-testid="card-actions">Card操作: {{cardActions()}}</p>
   <div class="options catalog-settings"><label><input type="checkbox" [checked]="closeMenu()" (change)="closeMenu.set(checked($event))">選択後Menuを閉じる</label><label><input type="checkbox" [checked]="menuDisabled()" (change)="menuDisabled.set(checked($event))">Menu無効</label></div>
   <ui-menu menuId="recursive-menu" label="申請の操作" [items]="menuItems()" (itemsChange)="menuItems.set($event)" [closeOnSelect]="closeMenu()" [disabled]="menuDisabled()" (selected)="menuSelection($event.path,$event.item.id)" />
   <button uiAction>Menuの次の操作</button>
   <ui-menu menuId="hover-menu" label="hoverメニュー" trigger="hover" [items]="menuItems()" />
   <ui-context-menu menuId="context-menu" label="ファイル操作" trigger="context" [items]="menuItems()"><span uiMenuContext>ファイル操作の対象（右クリック・長押し・Shift+F10）</span></ui-context-menu>
   <ui-menu menuId="coordinator-inner" label="別scopeの操作" [open]="coordinated()" (openChange)="coordinated.set($event)" [items]="coordinatorItems" />
   <p data-testid="menu-selected">Menu選択: {{menuSelected()}}</p>
   <div class="options catalog-settings"><label><input type="checkbox" [checked]="modal()" (change)="modal.set(checked($event))">Modal</label><label><input type="checkbox" [checked]="outside()" (change)="outside.set(checked($event))">外側クリック終了</label><label><input type="checkbox" [checked]="escape()" (change)="escape.set(checked($event))">Escape終了</label><label><input type="checkbox" [checked]="draggable()" (change)="draggable.set(checked($event))">Dialog移動可</label><label><input type="checkbox" [checked]="guard()" (change)="guard.set(checked($event))">未保存の終了を保留</label><div class="catalog-setting"><label for="dialog-position">Dialog位置</label><span class="ui-select-control fixture-select"><select class="ui-field-control" id="dialog-position" [value]="position()" (change)="setPosition($event)"><option value="center">中央</option><option value="top">上</option><option value="bottom">下</option><option value="start">開始側</option><option value="end">終端側</option></select><svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg></span></div></div>
   <div class="catalog-actions"><button uiAction (click)="dialogOpen.set(true)">編集Dialogを開く</button><button uiAction (click)="dialogOpen.set(true);dialogOpen.set(false);dialogOpen.set(true)">Dialogを連続で開く</button></div>
   <dialog uiDialog #dialog label="申請の編集" title="編集Dialog" [open]="dialogOpen()" (openChange)="dialogOpen.set($event)" [modal]="modal()" [showHeader]="true" [showFooter]="true" [closeOnEscape]="escape()" [closeOnOutsideClick]="outside()" [position]="position()" [draggable]="draggable()" [resizable]="true" [maximizable]="true" [busy]="dialogBusy()" (closeRequested)="requested($event)" (completed)="dialogResult.set($event)">
    <ng-template uiDialogTemplate="body"><p>Dialog本文テンプレート</p><label>Dialogの入力<input autofocus class="ui-field-control" value="未保存の内容"></label><label><input type="checkbox" [checked]="modal()" (change)="modal.set(checked($event))">Dialogをmodalにする</label><label><input type="checkbox" [checked]="dialogBusy()" (change)="dialogBusy.set(checked($event))">処理中</label><label><input type="checkbox" [checked]="guard()" (change)="guard.set(checked($event))">終了を保留する</label><ui-menu menuId="dialog-menu" label="Dialog内Menu" [items]="menuItems()" [closeOnSelect]="false" (selected)="dialogOpen.set(false)" /><button uiAction (click)="dialogOpen.set(false)">入力値で終了</button></ng-template>
    <ng-template uiDialogTemplate="footer" let-context><div class="catalog-actions"><button uiAction [disabled]="context.busy" (click)="context.finish('confirm',{saved:true},'saved')">編集を確定</button><button uiAction [disabled]="context.busy" (click)="context.finish('cancel')">編集を取消</button></div></ng-template>
   </dialog>
   <p data-testid="dialog-held">終了保留: {{held()}}</p><p data-testid="dialog-result">終了: {{dialogResult()?.reason}} / {{dialogResult()?.returnValue}}</p>
  </ui-overlay-host>
  <ui-menu menuId="coordinator-root" label="独立scopeの起動" [items]="coordinatorItems" [closeOnSelect]="false" (selected)="coordinated.set(true)" />
  <div class="options catalog-settings"><label><input type="checkbox" [checked]="auto()" (change)="auto.set(checked($event))">通知を自動消去</label><div class="catalog-setting"><label for="notice-position">通知位置</label><span class="ui-select-control fixture-select"><select class="ui-field-control" id="notice-position" (change)="setNoticePosition($event)">@for(position of noticePositions;track position){<option [value]="position" [selected]="position===noticePosition()">{{position}}</option>}</select><svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg></span></div><label for="notice-seconds">通知の秒数</label><input id="notice-seconds" type="number" min="0" [value]="seconds()" (input)="seconds.set(number($event))"><div class="catalog-actions"><button uiAction (click)="showNotice($event)">単独通知を表示</button><button uiAction (click)="showNotice($event,true)">長い通知を表示</button></div></div>
  <ui-snackbar [open]="noticeOpen()" [focusReturn]="noticeTrigger()" (openChange)="noticeOpen.set($event)" [message]="standaloneMessage()" [position]="noticePosition()" severity="success" [autoDismiss]="auto()" [durationSeconds]="seconds()" actionLabel="内容を確認" (action)="noticeActions.update(increment)" (dismissed)="lastDismiss.set($event)" />
  <p data-testid="notice-dismiss">単独通知: {{lastDismiss()}} / 操作: {{noticeActions()}}</p>
  <div class="options catalog-settings"><div class="catalog-setting"><label for="max-notices">同時表示数</label><span class="ui-select-control fixture-select"><select class="ui-field-control" id="max-notices" [value]="max()" (change)="max.set(number($event))"><option value="1">1</option><option value="2">2</option><option value="3">3</option></select><svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg></span></div><div class="catalog-setting"><label for="notice-dedup">重複処理</label><span class="ui-select-control fixture-select"><select class="ui-field-control" id="notice-dedup" [value]="dedup()" (change)="setDedup($event)"><option value="ignore">無視</option><option value="replace">置換</option><option value="allow">すべて</option></select><svg class="ui-select-control__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg></span></div></div>
  <div #queue>
    <div class="catalog-actions"><button uiAction (click)="notify($event,queue)">キューに通知を追加</button><button uiAction (click)="duplicate($event,queue)">同じ通知を追加</button></div>
    <ui-notification-host inline [maxConcurrency]="max()" [dedup]="dedup()" (action)="replaceFromAction($event.id)" (dismissed)="hostDismiss.set($event.reason)" />
    <div class="catalog-actions"><button uiAction (click)="replace($event,queue)">内容を更新して置換</button><button uiAction (click)="notifications.clear()">通知をすべて閉じる</button></div>
  </div>
  <button uiAction (click)="notifyBothEdges()">左右に通知を表示</button>
  <button uiAction (click)="notifyBothEdges('bottom-center')">開始側と中央に通知を表示</button>
  <p data-testid="notice-queue">通知総数: {{notifications.notifications().length}}</p><p data-testid="host-dismiss">ホスト終了: {{hostDismiss()}}</p>
 <dialog-variants-catalog />
 </section>`,styles:`:host{display:block;min-inline-size:0;}section{margin-block:var(--ui-space-section);}.options{display:flex;flex-wrap:wrap;gap:var(--ui-space-field);margin-block:var(--ui-space-field);}ui-card{margin-block:var(--ui-space-field);}input[type="number"],select{max-inline-size:100%;}ui-menu,ui-context-menu{margin-block:var(--ui-space-field);}`,
})
export class OverlayCatalog {
 readonly header=signal(true);readonly body=signal(true);readonly media=signal(true);readonly footer=signal(true);readonly actions=signal(true);readonly loading=signal(false);readonly horizontal=signal(false);readonly collapsed=signal(false);readonly cardActions=signal(0);readonly increment=(n:number)=>n+1;
 readonly coordinated=signal(false);readonly coordinatorItems:readonly MenuItem[]=[{id:'launch',label:'別scopeを開く'}];
 readonly closeMenu=signal(true);readonly menuDisabled=signal(false);readonly menuSelected=signal('');readonly menuItems=signal<readonly MenuItem[]>([
 {id:'file',label:'ファイル',icon:'folder',children:[{id:'new',label:'新規',children:[{id:'request',label:'申請を作成'},{id:'template',label:'テンプレートから作成'}]},{id:'save',label:'保存',disabled:true},{id:'hide-file',label:'ファイルを隠す'},{id:'separator',type:'separator'},{id:'checks',label:'表示',type:'group',children:[{id:'hint',label:'Hints 補助説明',type:'checkbox',checked:false},{id:'compact',label:'簡潔',type:'radio',checked:true},{id:'detail',label:'Details 詳細',type:'radio'}]}]},
 {id:'hidden',label:'非表示の操作',visible:false},{id:'export',label:'出力'},{id:'blocked',label:'実行不可',disabled:true}]);
 readonly draggable=signal(true);readonly modal=signal(true);readonly outside=signal(false);readonly escape=signal(true);readonly guard=signal(false);readonly position=signal<'center'|'top'|'bottom'|'start'|'end'>('center');readonly dialogOpen=signal(false);readonly dialogBusy=signal(false);readonly held=signal(0);readonly dialogResult=signal<DialogResult|null>(null);
 readonly auto=signal(true);readonly seconds=signal(5);readonly noticeOpen=signal(false);readonly lastDismiss=signal('');readonly noticePositions:readonly NotificationPosition[]=['top-start','top-center','top-end','bottom-start','bottom-center','bottom-end'];readonly noticePosition=signal<NotificationPosition>('bottom-center');readonly standaloneMessage=signal('申請を保存しました');readonly noticeActions=signal(0);readonly max=signal(1);readonly dedup=signal<NotificationDedup>('ignore');readonly hostDismiss=signal('');readonly notifications=inject(NotificationService);private sequence=0;
 setNoticePosition(event:Event):void{const position=(event.target as HTMLSelectElement).value as NotificationPosition;if(this.noticePositions.includes(position))this.noticePosition.set(position);}
 readonly noticeTrigger=signal<HTMLButtonElement|null>(null);
 showNotice(event:Event,long=false):void{
  // A pointer can activate a button without giving it keyboard focus.
  this.noticeTrigger.set(event.currentTarget as HTMLButtonElement);
  if(long)this.auto.set(false);
  this.standaloneMessage.set(long
   ? '入力した申請を保存しました。変更された申請項目と添付資料を確認し、必要であれば内容を修正してください。'
   : '申請を保存しました');
  this.noticeOpen.set(true);
 }
 menuSelection(path:readonly string[],id:string):void{this.menuSelected.set(path.join('/'));if(id==='hide-file')this.menuItems.update(items=>items.map(item=>item.id==='file'?{...item,visible:false}:item));}
 checked(event:Event):boolean{return (event.target as HTMLInputElement).checked;}number(event:Event):number{return Number((event.target as HTMLInputElement).value);}
 setPosition(event:Event):void{const value=(event.target as HTMLSelectElement).value;if(value==='center'||value==='top'||value==='bottom'||value==='start'||value==='end')this.position.set(value);}
 requested(event:DialogCloseRequest):void{if(this.guard()){event.preventDefault();this.held.update(this.increment);}}
 setDedup(event:Event):void{const value=(event.target as HTMLSelectElement).value;if(value==='allow'||value==='ignore'||value==='replace')this.dedup.set(value);}
 notifyBothEdges(secondPosition:NotificationPosition='bottom-end'):void{
  this.notifications.notify({message:'申請の通知',position:'bottom-start',actionLabel:'申請を確認',autoDismiss:false});
  this.notifications.notify({message:'添付の通知',position:secondPosition,actionLabel:'添付を確認',autoDismiss:false});
 }
 private readonly injector = inject(Injector);
 notify(event: Event, group: HTMLElement): void {
   showScopedNotice(event, group, this.injector, {
     message:'キュー通知 '+(++this.sequence), durationSeconds:5, pauseOnHover:false,
   });
 }
 duplicate(event: Event, group: HTMLElement): void {
   showScopedNotice(event, group, this.injector, {
     message:'重複通知', dedupKey:'same', actionLabel:'置換して保持', durationSeconds:5, pauseOnHover:false,
   });
 }
 replace(event: Event, group: HTMLElement): void {
   showScopedNotice(event, group, this.injector, {
     message:'置換した通知', dedupKey:'same', autoDismiss:false, durationSeconds:0,
   });
 }
 replaceFromAction(_id:string):void{if(this.dedup()==='replace')this.notifications.notify({message:'操作で置換した通知',dedupKey:'same',autoDismiss:false,durationSeconds:0});}
}
