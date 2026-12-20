import {afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, input, output, signal} from '@angular/core';
import {Navigation, NavigationItem} from '../../../.ui/generated/angular/navigation';
import {t} from './shell';

const chapters=[
  {id:'sea',heading:t('海から空へ','From sea to sky'),
    body:t('海面が日差しで温まると、水の一部が水蒸気になり、大気へ移ります。','Sunlight warms the surface of the ocean. Some of the water evaporates into the air.')},
  {id:'cloud',heading:t('雲が生まれる','Clouds form'),
    body:t('空気が上昇して冷えると、水蒸気は小さな水滴に変わります。水滴が集まって見えるのが雲です。','As rising air cools, water vapor condenses into tiny drops. Together they make a visible cloud.')},
  {id:'rain',heading:t('雨が地上へ戻る','Rain returns'),
    body:t('雲の中で大きくなった水滴が雨となって降ります。川を流れ、地下にしみ込み、やがて海に戻ります。','Drops grow and fall as rain. Water travels through rivers and soil on its way back to the ocean.')},
];

@Component({
  selector:'integration-site',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
  imports:[Navigation,NavigationItem],styleUrl:'./reading.css',
  styles:'h2 {scroll-margin-block:var(--ui-space-field)}',
  template:`
    <h1>{{t('ひとしずくの旅','A drop of water')}}</h1>
    <nav uiNavigation [label]="t('章を選ぶ','Chapters')">
      <ul>@for (part of chapters; track part.id) {
        <li><a uiNavigationItem [currentPage]="selected()===part.id" [attr.data-chapter]="part.id"
          [href]="'#'+part.id" (click)="navigate($event,part.id)">{{part.heading}}</a></li>
      }</ul>
    </nav>
    <div class="columns story">
      <figure>
        <svg viewBox="0 0 480 280" role="img" [attr.aria-label]="t('水が蒸発し、雲になり、雨となって海に戻る','Water evaporates, forms clouds and falls as rain')">
          <circle class="sun" cx="75" cy="62" r="32"/>
          <path class="cloud" d="M167 95a26 26 0 1 1 5-51 43 43 0 0 1 82-4 29 29 0 0 1 37 10 23 23 0 0 1 7 45Z"/>
          <path class="hill" d="M160 241 313 128 346 149 411 95 480 147V280H0V250Z"/>
          <path class="sea" d="M0 216q65-22 143-1t126 13Q409 213 480 261V280H0Z"/>
          <path class="orbit" d="M70 212Q99 76 224 65T393 197"/>
          @if (diagram(); as drop) {
            <circle class="drop" [attr.cx]="drop.x" [attr.cy]="drop.y" r="11"/>
          }
        </svg>
        <figcaption>
          @if(diagram(); as drop){<span data-progress>{{drop.progress}}</span>% · }
          {{chapters[step()].heading}}
        </figcaption>
      </figure>
      <article>
        @for (part of chapters; track part.id) {
          <section [class.active]="selected()===part.id">
            <h2 tabindex="-1" [id]="part.id">{{part.heading}}</h2>
            <p>{{part.body}}</p>
          </section>
        }
      </article>
    </div>
    <ng-content/>
  `
})
export class StoryApp {
  private readonly host=inject<ElementRef<HTMLElement>>(ElementRef);
  readonly chapters=chapters;
  readonly t=t;
  readonly selected=signal('sea');
  readonly diagram=input<{progress:number;x:number;y:number}|null>(null);
  readonly chapter=output<number>();
  readonly step=computed(()=>{
    const drop=this.diagram();
    return drop?Math.round(drop.progress/50):chapters.findIndex(p=>p.id===this.selected());
  });
  constructor(){
    // History entries should restore their chapter, not a previously scrolled link list.
    const previous=history.scrollRestoration;
    history.scrollRestoration='manual';
    const restore=()=>this.show(location.hash.slice(1),true);
    window.addEventListener('hashchange',restore);
    afterNextRender(()=>this.show(location.hash.slice(1),!!location.hash));
    inject(DestroyRef).onDestroy(()=>{
      window.removeEventListener('hashchange',restore);
      history.scrollRestoration=previous;
    });
  }
  navigate(event:MouseEvent,id:string){
    if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey||event.button!==0)return;
    event.preventDefault();
    if(location.hash!=='#'+id)history.pushState(null,'','#'+id);
    this.show(id,true);
  }
  private show(key:string,focus:boolean){
    const index=Math.max(0,chapters.findIndex(p=>p.id===key));
    const id=chapters[index].id;
    this.chapter.emit(index);
    this.selected.set(id);
    if(focus)this.focusChapter();
  }
  focusChapter(){
    const heading=this.host.nativeElement.querySelector<HTMLElement>('#'+this.selected());
    heading?.focus({preventScroll:true});
    heading?.scrollIntoView({block:'center',inline:'nearest'});
  }
}
