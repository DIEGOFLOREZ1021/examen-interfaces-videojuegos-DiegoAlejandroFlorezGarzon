import { valoraciones } from "../../public/data/info.js";

export function getValoracion(id){

    const promesa = new Promise((resolve, reject)=>{
        setTimeout(()=>{
            const puntuacion = valoraciones.find(v => v.id === id);

            if(puntuacion){
                resolve(puntuacion);
            }else{
                reject('La valoracion del juego con el id '+id+' no existe');
            }
        },900);
    });
    return promesa;
}   