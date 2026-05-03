import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SerieTV } from '../models/cine.models';

@Component({
  selector: 'serie',
  imports: [ Serie, CommonModule ],
  templateUrl: './serie.html',
  styleUrl: './serie.css',
})
export class Serie {

  Serie: SerieTV[] = [
    {titolo: 'Breakin Bad',
    durata: '5 stagioni',
    genere: 'Drammatico, Crimine, Thriller, Western',
    anno: '2008-2013',
    visto: false,
    doveGuardarlo: 'NETFLIX',
    regista: 'Vince Gilligan',
    trama: 'Un insegnante di chimica con un cancro allo stadio terminale comincia a produrre e spacciare metanfetamina con un suo ex studente per assicurare un futuro alla famiglia',
    cast: ['Bryan Cranston', 'Anna Gunn', 'Aaron Paul', 'Dean Norris', 'Betsy Brandt', 'RJ Mitte', 'Giancarlo Esposito'],
    commenti: 4073,
    conclusa: true
  },
  ]
}

