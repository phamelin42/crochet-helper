import {
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  Type,
  ViewContainerRef,
  afterNextRender,
  computed,
  effect,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { AnalyticsService } from '../../../core/analytics/analytics.service';
import { I18nService } from '../../../core/i18n/i18n.service';
import { DisplayPrefsService, ReaderTextSize } from '../../../core/platform/display-prefs.service';
import { Button } from '../../../shared/ui/button/button';
import { Icon } from '../../../shared/ui/icon/icon';
import { Segmented, SegmentedOption } from '../../../shared/ui/segmented/segmented';
import { TooltipService } from '../../../shared/ui/tooltip/tooltip.service';
import { READER_COPY, ReaderTranslationKey } from '../data/reader-copy';
import { dialogIsOpen } from '../data/shortcut-guard';
import { ReaderStore } from '../state/reader-store';
import { GlossaryText } from './glossary-text';
import { ImageGallery } from './image-gallery';
import { ShareActions } from './share-actions';

const TEXT_SIZES: readonly ReaderTextSize[] = ['base', 'lg', 'xl'];

/**
 * L'étape en cours, en très grand : c'est l'écran que l'on regarde crochet en
 * main, à un mètre de distance. Tout le reste de la page lui est subordonné.
 */
@Component({
  selector: 'fil-step-view',
  host: {
    '(document:keydown.escape)': 'leaveFocus($event)',
    '(window:resize)': 'measureScroll()',
  },
  imports: [Button, GlossaryText, Icon, ImageGallery, Segmented, ShareActions],
  template: `
    <!-- Réglages sur une ligne : pièces à gauche (défilent si nombreuses),
         taille du texte à droite. -->
    @if (store.step()) {
      <div class="reader-tools">
        @if (pieceOptions().length > 1) {
          <div class="pieces">
            <fil-segmented
              name="piece"
              [label]="t('ui.pieces')"
              [options]="pieceOptions()"
              [selected]="store.pieceIndex()"
              (selectedChange)="store.selectPiece($event)"
            />
          </div>
        }
        <fil-segmented
          class="text-size"
          name="text-size"
          [label]="t('ui.textSize')"
          [options]="textSizeOptions()"
          [selected]="textSizeIndex()"
          (selectedChange)="setTextSize($event)"
        />
      </div>
    }
    <!-- Le libellé du rang en grand, la position en petit : sur la ligne
         existante, rien n'est ajouté au-dessus de l'étape (garde de 450 px).
         Sans libellé de rang (finition, consigne libre), la position seule. -->
    @if (store.step(); as step) {
      <div class="stepmeta">
        <div class="stepmeta-text">
          @if (step.label) {
            <p class="steplabel">{{ step.label }}</p>
          }
          <p class="stepcount">
            {{ t('ui.stepOf') }} {{ store.stepIndex() + 1 }} {{ t('ui.stitchTotal') }}
            {{ store.stepCount() }}
            @if (store.stitchIndex() > 0 && store.stitchTotal()) {
              · {{ t('ui.stitchOf') }} {{ stitchNumber() }} {{ t('ui.stitchTotal') }}
              {{ store.stitchTotal() }}
            }
          </p>
        </div>
        <!-- Sur la ligne du libellé : l'étape ne descend pas (garde de la fiche 24). -->
        <fil-segmented
          class="view-toggle"
          name="reader-view"
          [label]="t('ui.view')"
          [options]="viewOptions()"
          [selected]="store.view() === 'chart' ? 1 : 0"
          (selectedChange)="store.setView($event === 1 ? 'chart' : 'text')"
        />
        <!-- Même emplacement dans les deux modes, toujours un libellé en
             toutes lettres (jamais une icône seule) : « Quitter la page
             pleine » rend la page complète, « Page pleine » y revient. -->
        <button
          #focusToggle
          type="button"
          filButton="secondary"
          class="focus-toggle"
          aria-keyshortcuts="Escape"
          (click)="toggleFocus()"
        >
          {{ prefs.focus() ? t('ui.focusOff') : t('ui.focusOn') }}
        </button>
      </div>
    }

    <!-- L'étape et sa barre de progression, collée dessous. Le bloc réserve
         sa hauteur (\`.step-block\`) : « Précédent » et « Suivant » ne bougent
         pas d'une étape à l'autre, et l'espace libre va sous la barre. -->
    <div class="step-block" [class.empty]="!store.step()" [class.chart]="chartMode()">
      @if (chartMode()) {
        <!-- Le dessin et sa géométrie viennent à la demande : hors du premier affichage. -->
        <ng-container #chartHost />
      } @else {
        <p
          #stepBody
          class="step-body"
          tabindex="0"
          [class.empty]="!store.step()"
          [class.more-above]="moreAbove()"
          [class.more-below]="moreBelow()"
          (scroll)="measureScroll()"
          aria-live="polite"
        >
          @if (store.step(); as step) {
            <fil-glossary-text [text]="step.body" />
          } @else {
            {{ t('ui.empty') }}
          }
        </p>

        @if (store.step()) {
          <div class="progress step-progress" aria-hidden="true">
            <i [style.width.%]="store.progress()"></i>
          </div>
        }
      }
    </div>

    <!-- Une grille de couleurs a sa propre barre (point précédent, point
         suivant, rang suivant) : « Précédent » et « Suivant » la doubleraient. -->
    @if (!gridMode()) {
      <div class="navrow">
        <button
          type="button"
          filButton="secondary"
          [step]="true"
          [disabled]="!store.hasPrevious()"
          (click)="move(-1)"
        >
          <fil-icon name="left" /><span>{{ t('ui.prev') }}</span>
        </button>
        <button
          type="button"
          filButton="primary"
          [step]="true"
          class="next"
          [disabled]="!store.step() || store.finished()"
          (click)="advance()"
        >
          <span>{{ t('ui.next') }}</span
          ><fil-icon name="right" />
        </button>
      </div>
    }

    <!-- Une seule fois : la première lectrice qui voit la page pleine apprend
         comment en sortir ; elle disparaît au premier geste. -->
    @if (prefs.focus() && store.step() && !prefs.focusHintSeen()) {
      <p class="hint focus-hint" role="status">{{ t('ui.focusHint') }}</p>
    }

    @if (store.step() && store.pieceChart() && !chartAvailable()) {
      <p class="hint" role="status">{{ t('ui.viewChartOff') }}</p>
    }
    @if (store.viewFallback()) {
      <p class="hint" role="status">{{ t('ui.viewFallback') }}</p>
    }
    @if (store.finished()) {
      <p class="hint" role="status">{{ t('ui.finished') }}</p>
    }

    <!--
      Tout ce qui varie d'une étape à l'autre (notes, astuce, photos,
      diagramme) vient après « Précédent » et « Suivant » : l'étape réserve sa hauteur (\`.step-body\`), et les deux
      boutons restent au même endroit d'une étape à l'autre.
    -->
    @if (notes(); as notes) {
      <p class="note"><span aria-hidden="true">›</span><fil-glossary-text [text]="notes" /></p>
    }
    @if (store.step()?.tip; as tip) {
      <p class="step-tip"><span aria-hidden="true">💡</span> <fil-glossary-text [text]="tip" /></p>
    }
    @if (store.step()?.images; as images) {
      <fil-image-gallery [numbers]="images" [label]="t('ui.stepPhotos')" />
    }

    @if (store.step()) {
      <!-- Visibles, jamais repliées : la boucle qui amène une deuxième
           lectrice ne doit pas être à chercher (audit UX-4). -->
      <fil-share-actions (changePattern)="changePattern.emit()" />
    }
  `,
})
export class StepView {
  protected readonly store = inject(ReaderStore);
  private readonly i18n = inject(I18nService);
  protected readonly prefs = inject(DisplayPrefsService);
  private readonly analytics = inject(AnalyticsService);
  private readonly tooltips = inject(TooltipService);
  private readonly focusToggle = viewChild<ElementRef<HTMLButtonElement>>('focusToggle');

  /** « Changer de patron », relayé depuis la liste des étapes jusqu'à la page,
   *  seule à savoir où vit le panneau d'import. */
  readonly changePattern = output<void>();

  protected t = (key: ReaderTranslationKey) => READER_COPY[this.i18n.locale()][key];

  protected readonly textSizeOptions = computed<SegmentedOption[]>(() => [
    { value: 0, label: this.t('ui.textSizeBase') },
    { value: 1, label: this.t('ui.textSizeLg') },
    { value: 2, label: this.t('ui.textSizeXl') },
  ]);
  /** Au moins une étape de la pièce se dessine. */
  protected readonly chartAvailable = computed(
    () => this.store.grid() !== null || (this.store.pieceChart()?.drawable ?? 0) > 0,
  );
  /** Le choix retenu ne vaut que si la pièce a de quoi être dessinée. */
  protected readonly chartMode = computed(
    () => this.store.view() === 'chart' && this.chartAvailable(),
  );
  /** Grille de couleurs affichée : elle porte sa propre navigation. */
  protected readonly gridMode = computed(() => this.chartMode() && this.store.grid() !== null);
  protected readonly viewOptions = computed<SegmentedOption[]>(() => [
    { value: 0, label: this.t('ui.viewText') },
    { value: 1, label: this.t('ui.viewChart'), disabled: !this.chartAvailable() },
  ]);
  protected readonly stitchNumber = computed(
    () => Math.min(this.store.stitchIndex(), this.store.stitchTotal() - 1) + 1,
  );
  private readonly chartHost = viewChild('chartHost', { read: ViewContainerRef });
  private readonly stepBody = viewChild<ElementRef<HTMLElement>>('stepBody');
  private readonly injector = inject(Injector);
  private resizeObserver: ResizeObserver | null = null;

  /** Du texte reste caché au-dessus ou au-dessous du cadre : un fondu le dit.
   *  Les anciennes ombres, peintes à la couleur du fond de page, dessinaient
   *  des bandes sur la carte, qui a son propre fond. */
  protected readonly moreAbove = signal(false);
  protected readonly moreBelow = signal(false);

  constructor() {
    inject(DestroyRef).onDestroy(() => this.resizeObserver?.disconnect());
    effect(() => {
      const host = this.chartHost();
      if (host) void this.mountChart(host);
    });
    // Ce qui change la longueur ou la taille du texte change ce qui déborde.
    effect(() => {
      this.store.step();
      this.prefs.textSize();
      this.prefs.focus();
      this.chartMode();
      afterNextRender(() => this.watchOverflow(), { injector: this.injector });
    });
  }

  /** Le texte change de hauteur après le premier rendu (police chargée,
   *  cadre redimensionné) : on remesure à chaque changement de taille du cadre
   *  ou de son contenu, pas seulement à l'affichage. */
  private watchOverflow(): void {
    this.measureScroll();
    const el = this.stepBody()?.nativeElement;
    if (typeof ResizeObserver === 'undefined') return;
    this.resizeObserver ??= new ResizeObserver(() => this.measureScroll());
    this.resizeObserver.disconnect();
    if (!el) return;
    this.resizeObserver.observe(el);
    for (const child of Array.from(el.children)) this.resizeObserver.observe(child);
  }

  protected measureScroll(): void {
    const el = this.stepBody()?.nativeElement;
    if (!el) {
      this.moreAbove.set(false);
      this.moreBelow.set(false);
      return;
    }
    // Un fondu annonce du texte à lire, donc une demi-ligne au moins : tant que
    // la police de secours est affichée, ses glyphes dépassent la ligne de
    // quelques pixels, et le chargement de la vraie police ne change la taille
    // d'aucune boîte que le ResizeObserver pourrait voir.
    const lineHeight = parseFloat(
      el.ownerDocument.defaultView?.getComputedStyle(el).lineHeight ?? '',
    );
    const seuil = Number.isFinite(lineHeight) ? lineHeight / 2 : 1;
    this.moreAbove.set(el.scrollTop > seuil);
    this.moreBelow.set(el.scrollHeight - el.clientHeight - el.scrollTop > seuil);
  }

  private async mountChart(host: ViewContainerRef): Promise<void> {
    // Une grille de couleurs est un autre rendu, dans le même cadre.
    const view: Type<unknown> = this.store.grid()
      ? (await import('./grid-view')).GridView
      : (await import('./chart-view')).ChartView;
    // Le conteneur a pu disparaître (retour au texte) pendant le chargement.
    if (this.chartHost() === host && host.length === 0) host.createComponent(view);
  }

  protected readonly textSizeIndex = computed(() => TEXT_SIZES.indexOf(this.prefs.textSize()));

  protected toggleFocus(): void {
    this.setFocus(!this.prefs.focus());
  }

  /** Échap quitte la page pleine, sauf s'il ferme déjà autre chose (boîte de
   *  dialogue, infobulle ouverte, diagramme agrandi : celui-ci garde la main). */
  protected leaveFocus(event: Event): void {
    if (
      event.defaultPrevented ||
      dialogIsOpen(event.target) ||
      this.tooltips.state() !== null ||
      !this.prefs.focus() ||
      !this.store.step()
    )
      return;
    this.setFocus(false);
  }

  protected advance(): void {
    this.prefs.markFocusHintSeen();
    this.store.advance();
  }

  protected move(direction: -1 | 1): void {
    this.prefs.markFocusHintSeen();
    this.store.move(direction);
  }

  private setFocus(value: boolean): void {
    this.prefs.markFocusHintSeen();
    this.prefs.setFocus(value);
    this.analytics.track('focus_mode_toggled', { value: value ? 'on' : 'off' });
    // Le bouton reste le même élément : le focus ne se perd pas avec le mode.
    this.focusToggle()?.nativeElement.focus();
  }

  protected setTextSize(index: number): void {
    const value = TEXT_SIZES[index] ?? 'base';
    this.prefs.setTextSize(value);
    this.analytics.track('reading_pref_changed', { pref: 'text_size', value });
  }

  protected readonly pieceOptions = computed<SegmentedOption[]>(() =>
    this.store.pieces().map((piece, index) => ({
      value: index,
      label: piece.name || `${this.t('ui.pieces')} ${index + 1}`,
    })),
  );

  protected readonly notes = computed(() => {
    const notes = this.store.step()?.notes ?? [];
    return notes.length ? notes.join(' · ') : '';
  });
}
