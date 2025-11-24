import { juegos } from "../../public/data/info.js";

export function getJuegos(plataforma){

    const promesa = new Promise((resolve, reject)=>{
        setTimeout(()=>{
            const juego = juegos.filter(j => j.plataforma === plataforma);
            resolve(juego)
        },1000);
    });
    return promesa;
}  