class Pelicula {
    private title: string;
    rating: number;

    constructor(title: string, rating: number) {
        this.title = title;
        this.rating = rating;
    }

    getTitle() {
        return this.title;
    }
}

function main() {
    const titanic = new Pelicula("Titanic", 5);
    console.log(titanic);
    // console.log(titanic instanceof Pelicula);  
    console.log(titanic.getTitle());
    // console.log(titanic.title);  AL SER PRIVADO EL ATRIBUTO YA NO SE PUEDE ACCEDER A EL DIRECTAMENTE
    
    console.log("otro cambio");
}

main();
