class Album {
    title: string;
    songs: string[];
    constructor(title: string, songs: string[]) {
        this.title = title;
        this.songs = songs;
    }
}

class NombreDeBanda {
    nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }
}

class Bandas {
    name: NombreDeBanda;
    members: string[]
    albums: Album[]
    constructor(members: string[], albums: Album[]) {
        this.members = members;
        this.albums = albums;
    }
}

function main() {
    const unNombre = new NombreDeBanda("La banda")
    const unAlbum = new Album("Album de marce", ["pi", "pi"])
    const unaBanda = new Bandas(["marce"], [unAlbum, unAlbum]);
    console.log(unaBanda);
    console.log(unAlbum);
    console.log(unaBanda.albums);
    unaBanda.name = unNombre;
    console.log(unaBanda.name);
    
    
}

main();