import { Component, computed, signal } from '@angular/core';
import { ADVOGADA_INFO, getWhatsAppUrl } from '../../core/data/advogada.data';

@Component({
  selector: 'app-contato',
  templateUrl: './contato.html',
  styleUrl: './contato.scss',
})
export class Contato {
  protected readonly info = ADVOGADA_INFO;
  protected readonly areaSelecionada = signal<string | null>(null);

  protected readonly mensagemAtual = computed(() => {
    const area = this.areaSelecionada();
    if (!area) {
      return this.info.contato.whatsappMensagem;
    }
    return `Olá, Dra. Flávia! Vim pelo site e gostaria de falar sobre ${area}.`;
  });

  protected readonly whatsappUrl = computed(() => getWhatsAppUrl(this.mensagemAtual()));

  protected selecionarArea(area: string): void {
    this.areaSelecionada.update((atual) => (atual === area ? null : area));
  }
}