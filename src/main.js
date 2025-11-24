import { getJuegos } from "./services/getJuegosPorPlataformaService.js"

const btnplataforma = document.getElementById("btn-plataforma");
const salida = document.getElementById("salida");

function getIdFromButton(){
    const input = prompt("Introduce la plataforma: PC, PlayStation, Xbox o Nintendo Switch");
    const plataforma = input;
    if (!plataforma || plataforma.trim() === "") {
        alert("No has introducido una plataforma valida");
        return;
    }
    return plataforma;
}

async function findJuego(plataforma){
    try {
        const juegos = await getJuegos(plataforma);
        let cadena = "Juegos encontrados para la plataforma "+plataforma+": \n";
        if(juegos.length>0){
            for (const p of juegos) {
                cadena += "- "+p.titulo+" ("+p.plataforma+")";
            }
            salida.textContent = cadena;
        }else{
            salida.textContent='No hay juegos para esa plataforma';
        }
    }
    catch (error) {
        console.log(error, 'ERROR');
        salida.textContent = error.message;
        ;
    }
}

btnplataforma.addEventListener("click",()=>{
    try{
        const plataforma = getIdFromButton();
        findJuego(plataforma);
    }catch(error){
        salida.textContent=error.message;
    }
});