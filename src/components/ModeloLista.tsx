import React, { useEffect, useState } from "react";
import type { Model } from "../interfaces/booksInterface";
import { fetchModels } from "../services/booksService";

const ModeloLista: React.FC = () => {
    const [models, setModels] = useState<Model[]>([]);

    useEffect(()=>{
        const getModels = async() => {
            const data = await fetchModels("planet");
            setModels(data);
        };
        getModels();
    }, [])
    return(
        <div className="container">
            <div className="grid">
                {
                    models.map((model)=>(
                    <div key={model.id} className="card">
                        <h3>{model.title}</h3>
                        <ul>
                            <li>Año: {model.year}</li>
                            <li>Publicista: {model.year}</li>
                            <li>Páginas: {model.pages}</li>
                            <li>ISBN: {model.ISBN}</li>
                        </ul>
                    </div>
                    ))
                }
                
            </div>
        </div>
    );
}

export default ModeloLista;