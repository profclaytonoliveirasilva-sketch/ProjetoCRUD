import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ClienteComponente } from './cliente/cliente-componente/cliente-componente';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ClienteComponente],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly titulo = signal('Exercício 01 - Angular');
}
