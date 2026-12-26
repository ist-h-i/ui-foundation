import {IntegrationShell,INTEGRATION_VIEW} from './integration/shell';
import {AnalysisApp, CHART_LOADER} from './integration/analysis';
import {StoryApp} from './integration/site';
import {AnimatedStoryApp} from './integration/site-playback';
import {BusinessApp} from './integration/business';
import {AgentsApp} from './integration/agents';
import {ErrorHandler} from '@angular/core';
import {StaticRuntimeCatalog, RuntimeErrorHandler,installRuntimeHarness} from './static-runtime-catalog';
import {MenuClosedRovingCatalog} from './menu-closed-roving-catalog';
import {PlaybackCatalog} from './playback-catalog';
import {DrawingCatalog} from './drawing-catalog';
import {EditorLanguageCatalog} from './editor-language-catalog';
import {SheetLocaleCatalog} from './sheet-locale-catalog';
import {FoundationCatalog} from './foundation-catalog';
import {TextCompositionCatalog} from './text-composition-catalog';
import {TableCatalog} from './table-catalog';
import {MediaCatalog} from './media-catalog';
import {decodeCanvas} from './media-decoder';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideUiIcons } from '../../.ui/generated/angular/icons/defaults';
import {LucideFolder} from '@lucide/angular';
import { DialogRetryExample } from './dialog-retry-example';
import { FixtureApp } from './app';
import { CatalogFixture } from './catalog';
import {FeedbackCatalog} from './feedback-catalog';
import {ActionsCatalog} from './actions-catalog';
import {LayoutCatalog} from './layout-catalog';
import {DisplayCatalog} from './display-catalog';
import {StructuredFormCatalog} from './structured-form-catalog';
import {FloatingCatalog} from './floating-catalog';
import {NavigationCatalog} from './navigation-catalog';
import {ChoiceCatalog} from './choice-catalog';
import {CollectionCatalog} from './collection-catalog';
import {TransferTimelineCatalog} from './transfer-timeline-catalog';
import {TreeCatalog} from './tree-catalog';
import {SchedulerCatalog} from './scheduler-catalog';
import {SpecialistCatalog} from './specialist-catalog';
import {InteractionCatalog} from './interaction-catalog';
import {ExecutionCatalog} from './execution-catalog';
import {MotionCatalog} from './motion-catalog';
import {CompositionCatalog} from './composition-catalog';
import {ContentCompositionCatalog} from './content-composition-catalog';

const applications = new Map<string,unknown>([
  ['business',BusinessApp],['agents',AgentsApp],['analysis',AnalysisApp],
  ['site',new URLSearchParams(location.search).get('static')==='1'?StoryApp:AnimatedStoryApp],
]);
const scenario = location.pathname.match(/^\/catalog\/integration(?:\/([a-z]+))?\/?$/);
bootstrapApplication(scenario ? (scenario[1]==='editor'?PlaybackCatalog:IntegrationShell)
  : location.pathname === '/catalog/interaction' ? InteractionCatalog
  : location.pathname === '/catalog/execution' ? ExecutionCatalog
  : location.pathname === '/catalog/motion' ? MotionCatalog : location.pathname === '/catalog/composition' ? CompositionCatalog : location.pathname === '/catalog/content-composition' ? ContentCompositionCatalog : location.pathname === '/catalog/editor-languages' ? EditorLanguageCatalog : location.pathname === '/catalog/dialog-retry' ? DialogRetryExample : location.pathname === '/catalog/static-runtime' ? StaticRuntimeCatalog : location.pathname === '/catalog/menu-closed-roving' ? MenuClosedRovingCatalog : location.pathname === '/catalog/playback' ? PlaybackCatalog : location.pathname === '/catalog/drawing' ? DrawingCatalog : location.pathname === '/catalog/sheet-locale' ? SheetLocaleCatalog : location.pathname === '/catalog/text-composition' ? TextCompositionCatalog : location.pathname === '/catalog/foundation' ? FoundationCatalog : location.pathname === '/catalog/tables' ? TableCatalog : location.pathname === '/catalog/media' ? MediaCatalog : location.pathname === '/catalog/trees' ? TreeCatalog : location.pathname === '/catalog/scheduler' ? SchedulerCatalog : location.pathname === '/catalog/specialist' ? SpecialistCatalog : location.pathname === '/catalog/transfers' ? TransferTimelineCatalog : location.pathname === '/catalog/collections' ? CollectionCatalog : location.pathname === '/catalog/choices' ? ChoiceCatalog : location.pathname === '/catalog/navigation' ? NavigationCatalog : location.pathname === '/catalog/floating' ? FloatingCatalog : location.pathname === '/catalog/forms' ? StructuredFormCatalog : location.pathname === '/catalog/display' ? DisplayCatalog : location.pathname === '/catalog/feedback' ? FeedbackCatalog : location.pathname === '/catalog/actions' ? ActionsCatalog : location.pathname === '/catalog/layout' ? LayoutCatalog : location.pathname === '/catalog' ? CatalogFixture : FixtureApp, {providers:[provideUiIcons(LucideFolder),
    ...(scenario?.[1]==='analysis'&&new URLSearchParams(location.search).get('chart')==='1'?
      [{provide:CHART_LOADER,useValue:()=>import('./integration/optional-chart').then(m=>m.OptionalChart)}]:[]),
    {provide:INTEGRATION_VIEW,useValue:applications.get(scenario?.[1]??"")??null},...(location.pathname==='/catalog/static-runtime'?[{provide:ErrorHandler,useClass:RuntimeErrorHandler}]:[])]}).then(ref => {if(location.pathname==='/catalog/static-runtime')installRuntimeHarness(ref);if(location.pathname==='/catalog/foundation')Object.defineProperty(globalThis,'__stage',{value:ref.components[0].instance,configurable:true});if(location.pathname==='/catalog/media'){Object.defineProperty(globalThis,'__mediaCatalog',{value:ref.components[0].instance,configurable:true});Object.defineProperty(globalThis,'__mediaApplication',{value:ref,configurable:true});Object.defineProperty(globalThis,'__mediaDecodeCanvas',{value:decodeCanvas,configurable:true});}
if(location.pathname==='/catalog/transfers')Object.defineProperty(globalThis,'__collectionTransfers',{value:ref.components[0].instance,configurable:true});}).catch((error: unknown) => {
  console.error(error);
  document.body.textContent = '検証アプリを開始できませんでした。ブラウザーのコンソールを確認してください。';
});
