import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Home } from './navbar/navbar';
import { Serie } from './serie/serie';
import { Film } from './film/film';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, Home, Serie, Film],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('cine-catalogo');

  paginaHome = "home";
  paginaNavBar(value:any){
    this.paginaHome = value;
  }
}
