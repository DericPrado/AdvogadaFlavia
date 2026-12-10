import { Component } from '@angular/core';
import { ADVOGADA_INFO, getWhatsAppUrl } from '../../core/data/advogada.data';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly info = ADVOGADA_INFO;
  protected readonly whatsappUrl = getWhatsAppUrl();
  protected readonly currentYear = new Date().getFullYear();
}