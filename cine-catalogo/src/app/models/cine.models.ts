export interface FilmList {
    titolo: string;
    durata: string;
    genere: string;
    anno: string;
    visto: boolean;
    doveGuardarlo: string;
    regista: string;
    trama: string;
    cast: string[];
    commenti: number;

}

export interface SerieTV {
    titolo: string;
    durata: string;
    genere: string;
    anno: string;
    visto: boolean;
    doveGuardarlo: string;
    regista: string;
    trama: string;
    cast: string[];
    commenti: number;
    conclusa: boolean;

}