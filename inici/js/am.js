mister = document.getElementById("misterAM")
mister.textContent = equips[2].entrenador.nomPersona;

players = equips[2].jugadors;

for ( i = 0; i < players.length; i++) {
    jugador = document.createElement("div");
    jugador.setAttribute("class", "row");

    plantillallista = document.getElementById("plantilla_am");
    plantillallista.append(jugador);

    jugadorNum = document.createElement("p");
    jugadorNum.textContent = equips[2].jugadors[i].dorsal;
    jugadorNum.style.fontWeight = "bold";
    jugadorNum.style.paddingRight = "10px";

     jugadorNom = document.createElement("p");
    jugadorNum.setAttribute("id", "nom");
    jugadorNom.textContent = equips[2].jugadors[i].nomPersona;

     pos = document.createElement("p");
    pos.textContent = equips[2].jugadors[i].posicio;
    pos.style.fontWeight = "bold";
    pos.style.paddingLeft = "10px";

    
    jugador.append(jugadorNum);
    jugador.append(jugadorNom);
    jugador.append(pos);
}

foto = document.getElementById("escutAM");
foto.setAttribute("src", "../"+equips[2].escut);