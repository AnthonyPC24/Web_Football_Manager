
let equipoEscudos = document.getElementById("equiposJugadores");

for (let i=0; i<equips.length;i++){

    let equiposDiv = document.createElement("div");
    equiposDiv.setAttribute("id", "equip" + i);
    equiposDiv.classList.add("equipo", "row", "hybrid", "m0a");

    let nomEscut = document.createElement("div");
    nomEscut.classList.add("nomEscut");

    let nombreEquipo = document.createElement("h2");
    nombreEquipo.textContent = equips[i].equip;

    let imagenEquipo = document.createElement("img");
    imagenEquipo.src = equips[i].escut;
    imagenEquipo.alt = equips[i].equip;
 
    let jugadoresDiv = document.createElement("div");
    jugadoresDiv.classList.add("jugadors", "row");

    for (let j = 0; j < equips[i].jugadors.length; j++) {
        let jugador = equips[i].jugadors[j];

        let jugadorDiv = document.createElement("div");
        jugadorDiv.classList.add("jugador");
   
        let imagenJugador = document.createElement("img");
        imagenJugador.src = jugador.foto;
        imagenJugador.alt = jugador.nomPersona;

        let nombreJugador = document.createElement("p");
        nombreJugador.textContent = jugador.nomPersona;

        let dorsal = document.createElement("p");
        dorsal.textContent = "#"+jugador.dorsal;
        dorsal.style.fontWeight = "bold";

        let posicion = document.createElement("p");
        posicion.textContent = jugador.posicio.toUpperCase();
        posicion.style.fontWeight = "bold";

        let cualidad = document.createElement("p");
        cualidad.textContent = "Calidad: "+jugador.qualitat;
        cualidad.style.fontWeight = "bold";
        

        jugadorDiv.appendChild(imagenJugador);
        jugadorDiv.appendChild(nombreJugador);
        jugadorDiv.appendChild(dorsal);
        jugadorDiv.appendChild(posicion);
        jugadorDiv.appendChild(cualidad);

       
        jugadoresDiv.appendChild(jugadorDiv);
    }   

    let entrenadoresDiv = document.createElement("div");
    entrenadoresDiv.classList.add("entrenador");

    let entrenador = equips[i].entrenador; 

    let entrenadorDiv = document.createElement("div");
    entrenadorDiv.classList.add("entrenador");

    let imagenEntrenador = document.createElement("img");
    imagenEntrenador.src = entrenador.foto;
    imagenEntrenador.alt = entrenador.nomPersona;
    

    let nombreEntrenador = document.createElement("p");
    nombreEntrenador.textContent = entrenador.nomPersona;

    entrenadorDiv.appendChild(imagenEntrenador);
    entrenadorDiv.appendChild(nombreEntrenador);

    entrenadoresDiv.appendChild(entrenadorDiv);

    nomEscut.appendChild(nombreEquipo);
    nomEscut.appendChild(imagenEquipo);

    equiposDiv.appendChild(nomEscut);

    equiposDiv.appendChild(jugadoresDiv);
    equiposDiv.appendChild(entrenadorDiv);


    equipoEscudos.appendChild(equiposDiv);

}
