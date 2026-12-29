import {ChangeDetectionStrategy, Component, computed, ElementRef, inject, input, output, signal, viewChild} from '@angular/core';
import {ChapterNavigation, Navigation, NavigationItem} from '../../../.ui/generated/angular/navigation';
import {ProgressBar} from '../../../.ui/generated/angular/feedback';
import {t} from './shell';

const chapters=[
  {id:'sea',heading:t('海から空へ','Sea to sky'),
    icon:'M2 8q2.5-3 5 0t5 0 5 0 5 0M2 13q2.5-3 5 0t5 0 5 0 5 0M2 18q2.5-3 5 0t5 0 5 0 5 0',
    body:t('日差しで海面が温まると、水の一部が蒸発します。目に見えない水蒸気となって、空気と一緒に上空へ昇ります。','Sunlight warms the ocean. Some of the water evaporates and rises with the air as invisible water vapor.')},
  {id:'cloud',heading:t('雲ができる','Clouds form'),
    icon:'M6 18a4 4 0 0 1 0-8 6.2 6.2 0 0 1 12-1 4.5 4.5 0 0 1 0 9Z',
    body:t('上空で空気が冷えると、水蒸気は小さな水滴に変わります。無数の水滴が光を散らすと、白い雲が見えてきます。','As the air cools, water vapor condenses into tiny drops. Light scatters off millions of drops, making the cloud look white.')},
  {id:'rain',heading:t('雨から川へ','Rain and rivers'),
    icon:'M5 15a4 4 0 0 1 1-8 6.2 6.2 0 0 1 12-1 4.5 4.5 0 0 1 1 9M9 14l-1 3m5-3-2 7m6-6-1 4',
    body:t('雲の中で水滴がぶつかって大きくなると、雨になって降ります。山に降った雨は、川や地中を通って再び海へ戻ります。','Drops collide and grow until they fall as rain. From the mountains, water flows through rivers and underground, back to the ocean.')},
];

@Component({
  selector:'integration-site',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
  imports:[Navigation,NavigationItem,ChapterNavigation,ProgressBar],styleUrl:'./reading.css',
  styles:`
    header {display:flex;flex-wrap:wrap;align-items:center;gap:var(--ui-space-control-gap) var(--ui-space-section)}
    h1,h2 {text-wrap:balance}
    nav.ui-navigation {flex:0 1 calc(var(--ui-size-navigation-column) * 3)}
    nav.ui-navigation > ul {display:flex;flex-wrap:wrap;gap:var(--ui-space-control-y);align-items:stretch}
    nav.ui-navigation > ul > li {flex:1 1 calc(var(--ui-text-body) * 5);min-inline-size:0}
    nav a[data-chapter] {
      display:flex;flex-direction:column;align-items:center;justify-content:start;text-align:center;text-wrap:balance;
      inline-size:100%;block-size:100%;gap:var(--ui-space-control-y);padding:var(--ui-space-control-y) 0;
      font-size:var(--ui-text-small);line-height:var(--ui-leading-heading);font-weight:var(--ui-weight-control)
    }
    nav a[data-chapter][aria-current],nav a[data-chapter]:hover {
      background:var(--ui-color-selected-surface);color:var(--ui-color-selected-text);text-decoration:underline
    }
    nav a[data-chapter]:not([aria-current]):not(:hover) {text-decoration:none;color:var(--ui-color-muted)}
    nav a[data-chapter] svg {
      flex:none;inline-size:var(--ui-size-icon);stroke:currentColor;stroke-linecap:round;
      stroke-width:var(--ui-border-icon,var(--ui-border-control));fill:none
    }
    .illustration {align-self:start;background:var(--ui-color-surface);border-radius:var(--ui-radius-surface)}
    .illustration figure {border-radius:0;background:transparent}
    .landscape {display:block;inline-size:100%;block-size:auto;color:var(--ui-color-surface);fill:currentColor}
    .illustration .landscape {border-radius:var(--ui-radius-surface)}
    .landscape stop {stop-color:currentColor}
    .sky {color:var(--ui-color-landscape-sky,var(--ui-color-action))}
    .water {color:var(--ui-color-landscape-water,var(--ui-color-action-hover))}
    .light {color:var(--ui-color-landscape-sun,var(--ui-color-warning-surface))}
    .forest {color:var(--ui-color-landscape-forest,var(--ui-color-text))}
    .route {stroke-linecap:round;stroke-linejoin:round;fill:none;stroke:currentColor}
    .route .halo {stroke-width:calc(var(--ui-border-icon,var(--ui-border-control)) * 2)}
    .route .course {stroke-width:var(--ui-border-control)}
    .marker {color:var(--ui-color-link)}
    .illustration figcaption {
      display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:var(--ui-space-control-gap);
      padding:var(--ui-space-frame-narrow,var(--ui-space-control-gap));font-size:var(--ui-text-small);text-align:start
    }
    .illustration .progress {
      display:flex;flex:1 1 calc(var(--ui-text-small) * 6);min-inline-size:0;align-items:center;gap:var(--ui-space-control-gap)
    }
    .illustration ui-progress-bar {flex:1;min-inline-size:0}
    .illustration bdi {color:var(--ui-color-link);white-space:nowrap;text-align:end}
    article {gap:var(--ui-space-section)}
    article section:not(.active) {border-color:transparent}
    article h2 {scroll-margin-block:var(--ui-space-field)}
    article p {text-wrap:pretty}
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
    <header>
      <h1>{{t('ひとしずくの旅','A drop of water')}}</h1>
      <nav uiNavigation uiChapterNavigation [chapterIds]="ids" [chapterRoot]="pane ? reader : null"
           (currentChapterChange)="current.set($event)" (chapterActivated)="activate($event)" [label]="t('章を選ぶ','Chapters')">
        <ul>@for (part of chapters; track part.id) {
          <li><a uiNavigationItem [currentPage]="!pane && current()===part.id" [currentLocation]="pane && current()===part.id"
            [attr.data-chapter]="part.id" [href]="'#'+part.id"><svg aria-hidden="true" viewBox="0 0 24 24"><path [attr.d]="part.icon"/></svg>{{part.heading}}</a></li>
        }</ul>
      </nav>
    </header>
    <div class="columns story">
      <div class="illustration">
        <figure>
          <svg class="landscape" viewBox="0 0 480 280" role="img"
            [attr.aria-label]="t('海の水が蒸発し、雲になり、山に雨を降らせて川から海に戻る','Ocean water evaporates, forms clouds and falls as rain in the mountains. A river carries it back to the sea.')">
            <defs>
              <linearGradient id="journey-sky" x2="0" y2="1">
                <stop class="sky"/>
                <stop offset=".7" class="sky" stop-opacity=".36"/>
                <stop offset="1" class="light" stop-opacity=".55"/>
              </linearGradient>
              <radialGradient id="journey-dawn">
                <stop offset=".12"/>
                <stop offset=".24" class="light" stop-opacity=".77"/>
                <stop offset=".56" stop-opacity=".54"/>
                <stop offset=".81" stop-opacity=".15"/>
                <stop offset="1" class="light" stop-opacity="0"/>
              </radialGradient>
              <linearGradient id="journey-cloud" x1=".45" x2=".64" y2="1">
                <stop offset=".2"/>
                <stop offset=".6" stop-opacity=".94"/>
                <stop offset="1" class="sky" stop-opacity=".65"/>
              </linearGradient>
              <linearGradient id="journey-ridge" x1=".12" x2=".82" y1=".08" y2="1">
                <stop class="sky"/>
                <stop offset=".85" class="forest"/>
              </linearGradient>
              <linearGradient id="journey-sea" x2="0" y2="1">
                <stop class="water" stop-opacity=".48"/>
                <stop offset=".32" class="water" stop-opacity=".73"/>
                <stop offset="1" class="water"/>
              </linearGradient>
              <linearGradient id="journey-glitter">
                <stop class="light" stop-opacity="0"/>
                <stop offset=".43" class="light" stop-opacity=".87"/>
                <stop offset=".54"/>
                <stop offset="1" class="light" stop-opacity="0"/>
              </linearGradient>
              <path #rise id="journey-rise" d="M111 216C111 125 161 62 252 61"/>
              <path #fall id="journey-fall" d="M252 61C325 61 330 107 315 175C303 195 386 195 315 207Q272 212 246 218"/>
              <path id="journey-arrow" d="M6 0-5 5-2 0-5-5Z"/>
              <path id="journey-fir" d="M-1 0v-7l-10 1 5-5-3 1 6-7-5 2 5-6-3 1 4-6-2 1 4-10 4 10-2-1 4 6-3-1 5 6-5-2 6 7-3-1 5 5-10-1v7Z"/>
              <g id="journey-grove">
                <use href="#journey-fir" transform="translate(0 0) scale(.66)"/>
                <use href="#journey-fir" transform="translate(7 -1) scale(.45)"/>
                <use href="#journey-fir" transform="translate(13 1) scale(.88)"/>
                <use href="#journey-fir" transform="translate(21 1) scale(.58)"/>
                <use href="#journey-fir" transform="translate(30 -1) scale(1.1)"/>
                <use href="#journey-fir" transform="translate(38 -1) scale(.68)"/>
              </g>
            </defs>

            <!-- Morning light, high cloud and the sun's reflection share a vertical axis. -->
            <rect width="480" height="280"/>
            <rect width="480" height="194" fill="url(#journey-sky)"/>
            <circle cx="62" cy="102" r="150" fill="url(#journey-dawn)"/>
            <circle cx="62" cy="102" r="22"/>
            <path fill-opacity=".6" d="M0 53q14-2 21 4 16-3 25 3 19 1 23 4H0Zm85-19q22-4 29-2 9-6 21-1 8-1 17 2Zm309 8q16-6 30-4 11-10 27-7 8-12 29-9v21Z"/>
            <path fill-opacity=".64" d="M0 114q16-3 33 0l25 2H0Zm83 6q17-4 29-2l26 2ZM386 53q26-6 48-2Zm-318 6 32-2 18 2Z"/>
            <path class="forest" fill-opacity=".82" d="M37 80q5-2 10 2 1-6 7-7-6 3-6 10-5-5-11-5Zm-16 10q4-2 8 1 0-4 6-5-4 2-5 8-4-4-9-4Zm36-22q4-2 7 0 1-3 5-4-4 2-4 7-3-3-8-3Z"/>

            <!-- Sunlit faces of a cumulus bank, with cooler undersides. -->
            <path fill-opacity=".6" d="M112 90q15-7 25-6 12-15 27-11 5-13 18-13 15 0 19 14 32-8 46 15Z"/>
            <path fill="url(#journey-cloud)" d="M148 81q5-11 22-11 2-17 25-19 2-15 22-15 7-21 31-21 27 0 35 22 18-9 33 7 21-3 29 15 23-5 31 11 13-1 19 10-46 6-79 8-48 5-99-1Z"/>
            <path fill-opacity=".66" d="M169 72q6-21 28-18 11-24 35-12-12-10-19-6 9-23 39-20 16 1 26 13-14-9-31-4-13 4-15 18 17-6 27 6-18-6-29 4-19-7-30 8-19-5-31 11Z"/>
            <path fill-opacity=".54" d="M201 84q8-14 28-13 11-13 24-9 9-15 29-14 18 1 25 13 15-5 23 3 16-4 28 7 10 1 14 8-79 11-171 5Z"/>
            <path fill-opacity=".7" d="M144 93q28-8 57-2l38 2ZM327 92l35-3 18 2Z"/>

            <!-- Layered ridges and a broken snow line above the valley. -->
            <path class="sky" fill-opacity=".36" d="M0 155 18 160 28 158 50 169 65 170 96 160 116 165 143 148 154 151 184 136 196 143 229 126 256 151 277 147 302 155 348 142 362 152 480 113V196H0Z"/>
            <path class="water" fill-opacity=".38" d="M0 171 19 174 43 181 75 174 96 179 123 168 142 172 177 149 185 152 210 139 247 161 267 156 309 164 343 136 480 151V196H0Z"/>
            <path class="sky" fill-opacity=".78" d="M173 183 223 146 241 140 274 109 285 125 291 123 309 145 332 155 346 196Z"/>
            <path fill-opacity=".93" d="M241 140 274 109 285 125 291 123 305 140 286 134 278 128 280 136 266 124 258 137 260 131Z"/>
            <path class="water" fill-opacity=".45" d="M274 109 285 125 291 123 309 145 330 155 312 163 298 151 280 136 272 124 264 133Z"/>
            <path fill="url(#journey-ridge)" d="M286 172 310 151 318 137 327 140 357 106 367 109 388 82 397 78 406 63 420 87 429 90 451 119 462 111 480 127V197H285Z"/>
            <path d="M329 141 357 106 367 109 388 82 397 78 406 63 420 87 429 90 451 119 462 111 480 127 464 119 454 130 424 108 426 117 405 96 398 116 392 108 379 127 384 111 364 132 369 119 355 117Z"/>
            <path class="sky" fill-opacity=".54" d="M406 63 420 87 429 90 451 119 429 105 420 93 422 109 405 96 398 116 392 108 402 88 399 90ZM389 84l-4 16-14 12Zm-32 22 10 3-12 8Z"/>
            <path fill-opacity=".48" d="M327 140 357 106 347 128 326 152 321 151 310 162Zm42-21-10 22-33 19 25-26Zm10 8 12-19-8 26-19 22Z"/>
            <path class="water" fill-opacity=".68" d="M0 183 18 179 44 185 60 190 90 187 116 182 137 185 159 176 177 174 201 158 219 161 254 142 278 159 296 166 321 185 360 181V197H0Z"/>
            <path class="forest" fill-opacity=".58" d="M309 179q24-27 49-26l26-10 19 2 33-21 19 8 25-6v84H287Z"/>
            <path class="forest" fill-opacity=".75" d="M157 195 176 190 191 182 205 181 231 167 266 177 294 176 316 185 341 192 385 206H157Z"/>
            <g class="forest">
              <use href="#journey-grove" transform="translate(207 182) scale(.25)"/>
              <use href="#journey-grove" transform="translate(218 176) scale(.26)"/>
              <use href="#journey-grove" transform="translate(228 172) scale(.33)"/>
              <use href="#journey-grove" transform="translate(240 175) scale(.32)"/>
              <use href="#journey-grove" transform="translate(253 179) scale(.29)"/>
            </g>
            <path fill-opacity=".65" d="M9 190q30-2 71 0l87 1-101 2Zm117-5 35-1 32 1Zm55-22 85 1-60 2Zm178-26 61 1-45 2Z"/>

            <!-- The river winds out of the mountains and into the sea. -->
            <path class="water" d="M300 184q46 0 67-17l48-11 25-16 20 1 20-6v94H300Z"/>
            <path d="M0 194H172L224 198 258 209 345 220 480 239V280H0Z"/><path fill="url(#journey-sea)" d="M0 194H172L224 198 258 209 345 220 480 239V280H0Z"/>
            <path fill-opacity=".83" d="M315 175q-12 10 9 15c76 18-33 20-38 29l-75-2c17-11 156-13 112-25q-25-7-8-17Z"/>
            <path class="sky" fill-opacity=".44" d="M321 187q42 8 22 16l-74 16-41-3c9-8 134-13 95-24Z"/>
            <path fill="url(#journey-glitter)" fill-opacity=".84" d="M18 194h88l-41 2 31 3-17 1 24 3-35 2 26 3-11 3 34 4-52 3 45 2-31 4 46 4-33 3 27 3-38 4 62 4-80 3 54 6-32 2 39 5-56 4 42 3-51 3-9 4 79 5-30 3H0v-13l53-5L8 256l35-3L0 251l27-7-16-3 34-4-24-4 13-3-31-5 49-3-38-6 31-4-31-3 38-4-35-3 31-4Z"/>
            <g fill-opacity=".8">
              <path d="M19 198h75l-33 1-24 1Zm17 5 19-1 39 2H39Zm-9 5 40-1 22 1-16 1 19 1-63 1 22-2Zm7 9 27-1 20 1-45 2Zm8 6 48-2 11 2-47 2Zm-39 6 32-1 21 2H10Zm49 4 19-2 30 3-21 1Zm-18 8 43-3 10 3-30 2Zm11 9 38-3 23 2-49 2Zm-27 7 52-2-14 3Zm52 5 38-3 20 3-22 2Z"/>
              <path d="M112 201h37l-11 1Zm29 5 28-1 18 2Zm39 10h31l-11 1Zm-43 7 18-1 34 2Zm114 5h21l-15 1Zm-149 7 33-2 16 1Zm101 3 23-2 42 1Zm-96 7 45-2-16 2Zm50 10 39-2 56 4Zm-37 14 48-3 31 3Zm91 1 31-2 51 2Z"/>
            </g>
            <path class="forest" fill-opacity=".42" d="M0 208h31l-11 1Zm93-7h32l-14 1Zm86 7h57l-15 1Zm-83 21 26-2 34 2Zm58 15 39-3 28 3Zm-68 4 12-2 19 1Zm-16 22 37-3 32 4Zm97-7 60-2 30 2Zm55 12 19-3 65 3Z"/>
            <path d="M154 207v-17l-10 17Zm2-13 7 13h-7Z"/>
            <path class="forest" d="M142 208h23l-4 3h-15Z"/>
            <path fill-opacity=".72" d="M145 212h42l-31 1Z"/>

            <!-- Two foreground headlands frame the reflected light. -->
            <path class="forest" fill-opacity=".73" d="M287 224q70-5 89-25l37-14 67 35v60H376l-59-22 37-8-3-11Z"/>
            <path class="forest" d="M0 234 23 241 32 252 61 259 67 266 97 278 109 280H0ZM282 224l44-7 9-9 38-10 18-11 38-9 51-26v128h-89l-41-19 33-5-14-19-45-5Z"/>
            <g class="forest">
              <use href="#journey-grove" transform="translate(0 251) scale(.72)"/>
              <use href="#journey-fir" transform="translate(9 242) scale(1.25)"/>
              <use href="#journey-grove" transform="translate(339 210) scale(.55)"/>
              <use href="#journey-grove" transform="translate(357 207) scale(.78)"/>
              <use href="#journey-grove" transform="translate(382 199) scale(1.38)"/>
              <use href="#journey-grove" transform="translate(410 195) scale(1.72)"/>
              <use href="#journey-fir" transform="translate(464 192) scale(2.75)"/>
              <use href="#journey-fir" transform="translate(481 190) scale(2.15)"/>
            </g>
            <path class="water" fill-opacity=".8" d="M0 240l22 6 8 11 32 6-34 1 20 11-34-15Zm338-22 55-13-11 8-21 3 7 4-31 4 54 7-89-7Zm48 44 40-19 30 2-37 8-10 8 44 5Z"/>
            <path fill-opacity=".6" d="M292 228l50 4-66-3Zm-4 12 59 2-29 1Zm40 23 59 3-47-1Zm-82-13 72-1-26 2Z"/>

            <g class="water" stroke="currentColor" stroke-opacity=".66">
              <path d="M280 98l-4 20m16-15-6 28m18-37-5 24m33-23-7 32m18-27-5 25m16-33-3 17m-46 17-6 30m31-38-6 31m-35-12-3 16"/>
              <path stroke-opacity=".42" d="M271 97l-6 23m31-22-7 35m21-32-6 29m11-29-4 19m6-1-6 29m11-59-2 14m-40 15-4 22m37-2-4 23"/>
            </g>
            <g class="route">
              <g class="halo" stroke-opacity=".8">
                <use href="#journey-rise"/><use href="#journey-fall"/>
              </g>
              <g class="water course" stroke-opacity=".82">
                <use href="#journey-rise"/><use href="#journey-fall"/>
              </g>
            </g>
            <g class="water">
              <use href="#journey-arrow" transform="translate(127 136) rotate(-65)"/>
              <use href="#journey-arrow" transform="translate(296 70) rotate(29)"/>
              <use href="#journey-arrow" transform="translate(321 136) rotate(95)"/>
              <use href="#journey-arrow" transform="translate(276 212) rotate(171)"/>
            </g>
            @if (marker(); as position) {
            <g data-drop [attr.transform]="position">
              <ellipse class="forest" fill-opacity=".28" cy="4" rx="15" ry="15"/>
              <circle r="15"/>
              <circle class="marker" r="12.5"/>
              <path d="M0-9C-2-5-6-1-6 2a6 6 0 0 0 12 0C6-1 2-5 0-9Z"/>
              <path class="marker" d="M-4 1q1 4 4 4-5 2-4-4Z"/>
            </g>
            }
          </svg>
          <figcaption>
            <span>{{chapters[step()].heading}}</span>
            @if(diagram(); as drop){
              <span class="progress">
                <ui-progress-bar controlId="journey-progress" [label]="t('水滴の位置','Drop position')"
                  [showLabel]="false" [showDescription]="false" [value]="drop.progress" [valueText]="drop.progress+'%'" />
                <bdi dir="ltr" aria-hidden="true"><span data-progress>{{drop.progress}}</span>%</bdi>
              </span>
            }
          </figcaption>
        </figure>
        <ng-content/>
      </div>
      <article #reader [attr.tabindex]="pane ? 0 : null">
        @for (part of chapters; track part.id) {
          <section [class.active]="current()===part.id">
            <h2 tabindex="-1" [id]="part.id">{{part.heading}}</h2>
            <p><bdi>{{part.body}}</bdi></p>
          </section>
        }
      </article>
    </div>
  `
})
export class StoryApp {
  private readonly host=inject<ElementRef<HTMLElement>>(ElementRef);
  readonly chapters=chapters;
  readonly t=t;
  readonly ids=chapters.map(part=>part.id);
  readonly pane=new URLSearchParams(location.search).has('pane');
  readonly current=signal('sea');
  readonly diagram=input<{progress:number}|null>(null);
  readonly chapter=output<number>();
  readonly step=computed(()=>{
    const drop=this.diagram();
    return drop?Math.round(drop.progress/50):chapters.findIndex(p=>p.id===this.current());
  });
  // Each half follows its own path by arc length. The middle stop is always in the cloud.
  private readonly rise=viewChild<ElementRef<SVGPathElement>>('rise');
  private readonly fall=viewChild<ElementRef<SVGPathElement>>('fall');
  readonly marker=computed(()=>{
    const progress=this.diagram()?.progress??this.step()*50;
    const path=(progress<50?this.rise():this.fall())?.nativeElement;
    if(!path)return null;
    const fraction=progress<50?progress/50:(progress-50)/50;
    const {x,y}=path.getPointAtLength(path.getTotalLength()*fraction);
    return 'translate('+x+' '+y+')';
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
