import { Component } from '@angular/core';
import { Header } from './sections/header/header';
import { Hero } from './sections/hero/hero';
import { AreasAtuacao } from './sections/areas-atuacao/areas-atuacao';
import { Sobre } from './sections/sobre/sobre';
import { Contato } from './sections/contato/contato';
import { Footer } from './sections/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, AreasAtuacao, Sobre, Contato, Footer],
  templateUrl: './app.html',
})
export class App {}