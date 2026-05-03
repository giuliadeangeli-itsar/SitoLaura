import { CommonModule } from '@angular/common';
import { Component, Output } from '@angular/core';
import { EventEmitter } from '@angular/core';

@Component({
  selector: 'navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Home {
    @Output() paginaEvento = new EventEmitter<string>();

  paginaHome = "home";

  home(){
    this.paginaHome = "home";
    this.paginaEvento.emit(this.paginaHome);
  }

  serie(){
    this.paginaHome = "serie";
    this.paginaEvento.emit(this.paginaHome);
  }
  
  film(){
    this.paginaHome = "film";
    this.paginaEvento.emit(this.paginaHome);   
  }
}
