//Si se usa 'string' es para atributos sencillos y cerrados
//Si se usa 'String' es para objetos. Lo bueno es que maneja mas propiedades, como nulos de forma nativa

import axios from "axios";
import type { Model } from "../interfaces/booksInterface";

const API_URL = "https://stephen-king-api.onrender.com/api/books";

//Promise<any> es para recibir cualquier tipo de objeto
//Promise<Model[]> es para recibir una instancia especifica
export const fetchModels = async (query: string): Promise<Model[]> => {
    
    try{
        const response = await axios.get(API_URL,{
            params:{
                q: query,
                type: "models",
            }
        });
        
        const finalData = response.data.data.map((item: any) => ({
            id: item.id,
            year: item.Year,
            title: item.Title,
            publisher: item.Publisher,
            ISBN: item.ISBN,
            pages: item.Pages,
        }))
        
        return finalData;
    }catch(err: any){
        console.error("Error:",err);
        return [];
    }
    return [];
}