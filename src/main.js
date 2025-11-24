import { getJuego } from "./services/getJuegoService.js"

const btnid = document.getElementById("btn-id");
const salida = document.getElementById("salida");

function getIdFromButton(){
    const input = prompt("Introduce el ID del juego (1-12)");
    const id = Number(input);
    if(Number.isNaN(id)){
        alert("No has introducido un numero valido");
        return;
    }
    return id;
}

function findJuego(id){
    let cadena="Juego encontrado\n";
    getJuego(id)
        .then((juegos)=>{
            cadena+="ID: "+juegos.id+"\n";
            cadena+="Titulo: "+juegos.titulo+"\n";
            cadena+="Plataforma: "+juegos.plataforma+"\n";
            salida.textContent = cadena;
        })
        .catch((error)=>{
            console.log(error,'ERROR');
            salida.textContent=error;
        })
}

btnid.addEventListener("click",()=>{
    try{
        const id = getIdFromButton();
        findJuego(id);
    }catch(error){
        salida.textContent=error.message;
    }
});