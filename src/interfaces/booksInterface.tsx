//Si se usa 'string' es para atributos sencillos y cerrados
//Si se usa 'String' es para objetos. Lo bueno es que maneja mas propiedades, como nulos de forma nativa
export interface Model {
    id: string;
    year: string;
    title: string;
    publisher: string;
    ISBN: string;
    pages: string;
}


