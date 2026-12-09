import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TagH } from './tag-h/tag-h';
import { TagParagrafo } from './tag-paragrafo/tag-paragrafo';
import { TagLista } from './tag-lista/tag-lista';
import { TagLink } from './tag-link/tag-link';

@Component({
  imports: [RouterOutlet, TagH, TagParagrafo, TagLista, TagLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('aula_02');
}
