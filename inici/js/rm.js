mister = document.getElementById("misterRM")
mister.textContent = equips[1].entrenador.nomPersona;

players = equips[1].jugadors;

for ( i = 0; i < players.length; i++) {
    jugador = document.createElement("div");
    jugador.setAttribute("class", "row");

    plantillallista = document.getElementById("plantilla_rm");
    plantillallista.append(jugador);

    jugadorNum = document.createElement("p");
    jugadorNum.textContent = equips[1].jugadors[i].dorsal;
    jugadorNum.style.fontWeight = "bold";
    jugadorNum.style.paddingRight = "10px";

    jugadorNom = document.createElement("p");
    jugadorNum.setAttribute("id", "nom");
    jugadorNom.textContent = equips[1].jugadors[i].nomPersona;

    pos = document.createElement("p");
    pos.textContent = equips[1].jugadors[i].posicio;
    pos.style.fontWeight = "bold";
    pos.style.paddingLeft = "10px";

    
    jugador.append(jugadorNum);
    jugador.append(jugadorNom);
    jugador.append(pos);
}
foto = document.getElementById("escutRM");
foto.setAttribute("src", "../"+equips[1].escut);