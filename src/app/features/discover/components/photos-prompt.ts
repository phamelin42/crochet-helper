import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { I18nService } from '../../../core/i18n/i18n.service';
import { RAVELRY_CLIENT_ID_TOKEN } from '../../../core/ravelry/ravelry-connection-config';
import { RavelrySession } from '../../../core/ravelry/ravelry-session.service';
import { RavelryConnection } from '../../../shared/ui/ravelry-connection/ravelry-connection';
import { CONNECT_COPY } from '../data/connect-copy';

/**
 * « Connectez-vous à Ravelry pour voir les photos » : la seule trace des photos pour qui n'est
 * pas connectée (Ravelry, 01/12/2026 : leurs photos sont le contenu d'autrui, réservé à ses
 * utilisateurs). Rien du tout quand la connexion est indisponible : pas de bouton ni de phrase
 * qui promette une connexion impossible. Rien non plus avant d'avoir lu la connexion sur l'appareil.
 */
@Component({
  selector: 'fil-photos-prompt',
  imports: [RavelryConnection],
  template: `
    @if (visible()) {
      <section class="photos-prompt" aria-labelledby="photos-prompt-text">
        <p id="photos-prompt-text">{{ c.photosPrompt }}</p>
        <fil-ravelry-connection
          [connectLabel]="session.expired() ? c.reconnect : c.connect"
          [busyLabel]="c.connecting"
          [connectedLabel]="c.connected"
          [disconnectLabel]="c.disconnect"
          [busy]="busy()"
          [message]="failed() ? c.unavailable : session.expired() ? c.expired : ''"
          (connect)="connect()"
        />
      </section>
    }
  `,
})
export class PhotosPrompt {
  protected readonly session = inject(RavelrySession);
  private readonly router = inject(Router);
  private readonly i18n = inject(I18nService);
  private readonly available = inject(RAVELRY_CLIENT_ID_TOKEN) !== '';

  protected readonly c = CONNECT_COPY[this.i18n.locale()];
  protected readonly busy = signal(false);
  protected readonly failed = signal(false);
  protected readonly visible = computed(
    () => this.available && this.session.loaded() && !this.session.connected(),
  );

  protected async connect(): Promise<void> {
    this.busy.set(true);
    this.failed.set(false);
    // Le retour ramène à cette fiche, langue comprise.
    if (!(await this.session.begin(this.router.url))) {
      this.busy.set(false);
      this.failed.set(true);
    }
  }
}
