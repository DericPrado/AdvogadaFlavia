import { Component } from '@angular/core';
import { ADVOGADA_INFO } from '../../core/data/advogada.data';

@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.html',
  styleUrl: './sobre.scss',
})
export class Sobre {
  protected readonly info = ADVOGADA_INFO;

  protected readonly diferenciais = [
    {
      titulo: 'Atuação Preventiva',
      descricao:
        'Análise antecipada de contratos, rotinas internas e riscos operacionais para evitar litígios e passivos financeiros.',
    },
    {
      titulo: 'Governança e Adequação',
      descricao:
        'Implementação prática de Compliance e programas de conformidade à LGPD alinhados à realidade de cada operação.',
    },
    {
      titulo: 'Proximidade Consultiva',
      descricao:
        'Suporte jurídico contínuo e linguagem objetiva para apoiar sócios, gestores e equipes de RH nas decisões diárias.',
    },
  ];
}