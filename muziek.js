/* 
* Oefening 1.13: Muziek
* Theme: Eindoefening
*/

"use strict"

class Artiest {
    // ATTRIBUTES
    #naam
    #albums = []

    // CONSTRUCTOR
    constructor(naam) {
        this.#naam = naam
    }

    // METHODS
    voegAlbumToe(album) {
        return this.#albums.push(album)
    }

    getNaam() {
        return this.#naam
    }

    getAlbums() {
        return this.#albums
    }

}


class Album {
    // ATTRIBUTES
    #titel
    #jaar

    #tracks = []

    // CONSTRUCTOR
    constructor(titel, jaar) {
        this.#titel = titel
        this.#jaar = jaar
    }


    // METHODS
    voegTrackToe(track) {
        return this.#tracks.push(track)
    }

    getTitel() {
        return this.#titel
    }

    getJaar() {
        return this.#jaar
    }

    getTracks() {
        return this.#tracks
    }
}


class Track {
    // ATTRIBUTES
    #titel

    // CONSTRUCTOR
    constructor(titel) {
        this.#titel = titel
    }

    // METHODS
    getTitel() {
        return this.#titel
    }
}


const artiest = new Artiest("Meat Loaf");
const album1 = new Album("Stoney & Meatloaf", 1971);
album1.voegTrackToe(new Track("She Waits By The Window"));
album1.voegTrackToe(new Track("It Takes All Kinds of People"));
artiest.voegAlbumToe(album1);

const album2 = new Album("Bat out of hell", 1977);
album2.voegTrackToe(new Track("Bat out of Hell"));
album2.voegTrackToe(new Track("Heaven can wait"));
artiest.voegAlbumToe(album2);

console.log(artiest.getNaam());

for (const album of artiest.getAlbums()) {
    console.log(" ", album.getTitel(), album.getJaar());
    for (const track of album.getTracks()) {
        console.log("  -", track.getTitel());
    }
}
