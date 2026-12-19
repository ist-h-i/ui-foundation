import {afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, signal} from '@angular/core';
import {Navigation, NavigationItem} from '../../../.ui/generated/angular/navigation';
import {PlaybackController,PlaybackScroll} from '../../../.ui/generated/angular/playback';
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
  imports:[Navigation,NavigationItem,PlaybackScroll],styleUrl:'./reading.css',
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
          @if (clock) {
            <circle class="drop" [attr.cx]="x()" [attr.cy]="y()" r="11"/>
          }
        </svg>
        <figcaption>
          @if(clock){<span data-progress>{{progress()}}</span>% · }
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
    @if (clock && !clock.reduced()) {
      <p>{{t('下の領域をスクロールすると図の水滴が移動します。','Scroll inside this panel to move the drop in the diagram.')}}</p>
      <div class="scrub" data-story-scroll tabindex="0" role="region"
        [attr.aria-label]="t('図解の進み具合','Diagram progress')" [uiPlaybackScroll]="clock">
        @for(part of chapters;track part.id){<div>{{part.heading}}</div>}
      </div>
    }
  `
})
export class StoryApp {
  private readonly host=inject<ElementRef<HTMLElement>>(ElementRef);
  readonly chapters=chapters;
  readonly t=t;
  readonly selected=signal('sea');
  readonly clock=new URLSearchParams(location.search).get('static')==='1'?null:
    new PlaybackController({version:1,scenes:[{id:'water',name:'Water',durationMs:4000,tracks:[
      {id:'distance',name:'Distance',target:'water',property:'progress',kind:'number',
        keys:[{timeMs:0,value:0},{timeMs:4000,value:100}]},
    ]}]});
  readonly progress=computed(()=>Math.round(Number(this.clock?.frame().samples[0].value)));
  readonly step=computed(()=>this.clock?Math.round(this.progress()/50):chapters.findIndex(p=>p.id===this.selected()));
  readonly x=computed(()=>70+this.progress()*3.23);
  readonly y=computed(()=>65+Math.pow((this.progress()-50)/50,2)*140);
  constructor(){
    const restore=()=>this.show(location.hash.slice(1),true);
    window.addEventListener('hashchange',restore);
    afterNextRender(()=>this.show(location.hash.slice(1),!!location.hash));
    inject(DestroyRef).onDestroy(()=>{
      window.removeEventListener('hashchange',restore);
      this.clock?.destroy();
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
    this.clock?.seek(index*2000);
    this.selected.set(id);
    if(focus)this.host.nativeElement.querySelector<HTMLElement>('#'+id)?.focus();
  }
}
