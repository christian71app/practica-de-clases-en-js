class Libro {
    titulo: string;
    autor: string;
    añoPublicacion: number;

    constructor(titulo: string, autor: string, añoPublicacion: number) {
        this.titulo = titulo;
        this.autor = autor;
        this.añoPublicacion = añoPublicacion;
    }

    getAntiguedad(): number {
        const añoActual = new Date().getFullYear();
        return añoActual - this.añoPublicacion;
    }
}

function main() {
    const libro1 = new Libro("Cien años de soledad", "Gabriel García Márquez", 1967);
    console.log(`El libro "${libro1.titulo}" de ${libro1.autor}, publicado en ${libro1.añoPublicacion}, tiene ${libro1.getAntiguedad()} años de antigüedad.`);

    const libro2 = new Libro("La Caravana de Hambrosio", "Fíguero", 2005);
    console.log(`El libro "${libro2.titulo}" de ${libro2.autor}, publicado en ${libro2.añoPublicacion}, tiene ${libro2.getAntiguedad()} años de antigüedad.`);
}

main();