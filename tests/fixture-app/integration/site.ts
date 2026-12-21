import {ChangeDetectionStrategy, Component, computed, ElementRef, inject, input, output, signal} from '@angular/core';
import {ChapterNavigation, Navigation, NavigationItem} from '../../../.ui/generated/angular/navigation';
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
  imports:[Navigation,NavigationItem,ChapterNavigation],styleUrl:'./reading.css',
  styles:`
    h2 {scroll-margin-block:var(--ui-space-field)}
    article[tabindex] {
      block-size:var(--ui-size-collection-viewport);
      max-block-size:100dvh;
      overflow-y:auto;
      display:block;
      padding:var(--ui-space-field)
    }
    article[tabindex] section {min-block-size:100%;padding-block-end:var(--ui-space-field);box-sizing:border-box}
  `,
  template:`
    <h1>{{t('ひとしずくの旅','A drop of water')}}</h1>
    <nav uiNavigation uiChapterNavigation [chapterIds]="ids" [chapterRoot]="pane ? reader : null"
         (currentChapterChange)="current.set($event)" (chapterActivated)="activate($event)" [label]="t('章を選ぶ','Chapters')">
      <ul>@for (part of chapters; track part.id) {
        <li><a uiNavigationItem [currentPage]="!pane && current()===part.id" [currentLocation]="pane && current()===part.id"
          [attr.data-chapter]="part.id"
          [href]="'#'+part.id">{{part.heading}}</a></li>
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
      <article #reader [attr.tabindex]="pane ? 0 : null">
        @for (part of chapters; track part.id) {
          <section [class.active]="current()===part.id">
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
  readonly ids=chapters.map(part=>part.id);
  readonly pane=new URLSearchParams(location.search).has('pane');
  readonly current=signal('sea');
  readonly diagram=input<{progress:number;x:number;y:number}|null>(null);
  readonly chapter=output<number>();
  readonly step=computed(()=>{
    const drop=this.diagram();
    return drop?Math.round(drop.progress/50):chapters.findIndex(p=>p.id===this.current());
  });
  // The diagram follows explicit navigation. Reading does not seek it.
  private activated=chapters[0].id;
  activate(id:string){
    this.activated=id;
    this.chapter.emit(this.ids.indexOf(id));
  }
  focusChapter(){
    const heading=this.host.nativeElement.querySelector<HTMLElement>('#'+this.activated);
    heading?.focus({preventScroll:true});
    heading?.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
  }
}
