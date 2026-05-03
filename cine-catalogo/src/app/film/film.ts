import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FilmList } from '../models/cine.models';

@Component({
  selector: 'film',
  imports: [ Film, CommonModule],
  templateUrl: './film.html',
  styleUrl: './film.css',
})
export class Film {
  Film: FilmList[] = [
    {titolo: 'The Conjuring: Last Rites',
    durata: '2h 16m',
    genere: 'Horror, Suspense, Thriller',
    anno: '10 set 2025',
    visto: false,
    doveGuardarlo: 'TIMVISION, AMAZON PRIME VIDEO',
    regista: 'Michael Chaves',
    trama: 'Cinque anni dopo il processo ad Arne Johnson, i coniugi Warren hanno lasciato la attività investigativa per dedicarsi al lavoro universitario. Tuttavia, quando il lavoro scarseggia, i due decidono di seguire un ultimo caso, quello di Janet e Jack Smorl, la cui casa sembra ospitare unentità sovrannaturale',
    cast: ['Vera Farmiga', 'Patrock Wilson', 'Mia Tomlinson', 'Ben Hardy', 'Rebecca Calder', 'Steve Coulter', 'Elliot Cowan'],
    commenti: 972
  },
    {titolo: '6 Underground',
    durata: '2h 8m',
    genere: 'Azione, Thriller',
    anno: '13 dic 2019',
    visto: true,
    doveGuardarlo: 'NETFLIX',
    regista: 'Michael Bay',
    trama: 'Dopo aver inscenato la propria morte, un miliardiario recluta una squadra di agenti per una missione violenta e audace alla ricerca di un brutale dittatore',
    cast: ['Ryan Reynolds', 'Ben Hardy', 'Melanie Laurent' , 'Corey Hawkins', 'Dave Franco', 'Manuel Garcia', 'Adria Arjona'],
    commenti: 625
  },
    {titolo: 'I Am the End of the World',
    durata: '1h 30m',
    genere: 'Commedia',
    anno: '9 gen 2025',
    visto: true,
    doveGuardarlo: 'NETFLIX, AMAZON PRIME VIDEO, TIMVISION, NOW',
    regista: 'Gennaro Nunziante',
    trama: 'Un giorno i tuoi genitori non ci saranno più e sarai pieno di rimorsi, è la frase che convince Angeli a prendersi cura dei suoi vecchi genitori ora che non sono più autosufficienti: non vuole infatti perdere loccasione di vendicarsi dei peggiori nemici della sua adoloscenza',
    cast: ['Angelo Duro', 'Giorgio Colanngeli', 'Matilde Piana' , 'Evelyn Famà', 'Marilù Pipitone', 'Carlo Ferreri', 'Simone Montedoro'],
    commenti: 154
  },
    {titolo: 'Ted',
    durata: '1h 45m',
    genere: 'Commedia ',
    anno: '5 ott 2012',
    visto: true,
    doveGuardarlo: 'AMAZON PRIME VIDEO',
    regista: 'Seth MacFarlane',
    trama: 'John è un uomo che da bambino era talmente legato al suo orsacchiotto di peluche da desiderare che questo prendesse vita. Incredibilmente il suo desiderio si realizzò, ma crescendo lorsetto è diventato sboccato, consumatore abituale di dreoghe e sessuomane, e ciò crea molti problemi al suo padrone, sopratutto nei rapporti con la sua fidanzata Lori',
    cast: ['Mark Wahlberg', 'Mila Kunis', 'Joel McHale' , 'Sam Jones', 'Giovanni Ribisi', 'Tara Strong', 'Ryan Reynolds'],
    commenti: 154
  },

  ]
}
