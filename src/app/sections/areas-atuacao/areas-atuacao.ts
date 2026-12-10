import { Component } from '@angular/core';
import { ADVOGADA_INFO } from '../../core/data/advogada.data';

@Component({
  selector: 'app-areas-atuacao',
  templateUrl: './areas-atuacao.html',
  styleUrl: './areas-atuacao.scss',
})
export class AreasAtuacao {
  protected readonly areas = ADVOGADA_INFO.areasAtuacao;
}