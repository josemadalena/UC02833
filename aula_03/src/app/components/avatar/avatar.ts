import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-avatar',
  styleUrl: './avatar.css',
  templateUrl: './avatar.html',
})
export class Avatar {
localNome: string = "Tony";
localImage!: string; /**! quer dizer que não foi inicializada */

logout() {
console.log("Foi deslogado");
}
}
