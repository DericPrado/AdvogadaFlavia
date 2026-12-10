import { Component } from '@angular/core';
import { ADVOGADA_INFO, getWhatsAppUrl } from '../../core/data/advogada.data';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly info = ADVOGADA_INFO;
  protected readonly whatsappUrl = getWhatsAppUrl();
}