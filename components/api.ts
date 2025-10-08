export type ArticuloType = {
    id : string;
    title : string;
    price : number;
    source : string;
}

import {BASE_URL} from "../config/ipConfig"

export async function getArticulos(): Promise<ArticuloType[]> {
    
    
    const response = await fetch(BASE_URL+'/producto')

    if ( ! response.ok){
        throw new Error('Error GET:'+response.status)
    }
    return response.json()
}

export async function crearProducto(newTitle:string ,newPrice: number,newSource: string) {
    const producto = {title: newTitle, price: newPrice, source : newSource}
    try{
        const responce = await fetch(BASE_URL+'/producto', {method: 'POST' ,headers:{'Content-Type': 'application/json'},body: JSON.stringify(producto),});
        if(!responce.ok){
            throw new Error('Failed to create Producto')
        }
        const nuevoProducto = await responce.json();
        console.log('Producto creado: ', nuevoProducto);
    }catch(error){
        console.error('Error creating producto: ',error)
    }
}

