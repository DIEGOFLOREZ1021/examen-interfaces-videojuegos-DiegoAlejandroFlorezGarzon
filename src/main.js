import { getJuego } from "./services/getJuegoService.js"
import { getValoracion } from "./services/getValoracionService.js"

const btnvaloracion = document.getElementById("btn-id-valoracion");
const salida = document.getElementById("salida");

function getIdFromButton(){
    const input = prompt("Introduce el ID del juego (1-12) para ver su valoración");
    const id = Number(input);
    if(Number.isNaN(id)){
        alert("No has introducido un numero valido");
        return;
    }
    return id;
}

function findJuego(id){
    let cadena="Juego y valoración: \n";
    Promise.all([getJuego(id), getValoracion(id)])
    .then(([juego,puntuacion])=>{
        cadena+=juego.titulo+" ("+juego.plataforma+") - \n"
        cadena+="Puntuacion: "+puntuacion.puntuacion+" / 10"
        //const p = document.createElement("p");
        //p.textContent = "El empleado buscado es: "+empleado+" y su salario es: "+salario;
        //salida.replaceChildren(p);
        salida.textContent=cadena
    })
    .catch((error)=>{
        console.log(error,'ERROR');
        salida.textContent=error;
    })
}

btnvaloracion.addEventListener("click",()=>{
    try{
        const id = getIdFromButton();
        findJuego(id);
    }catch(error){
        salida.textContent=error.message;
    }
});