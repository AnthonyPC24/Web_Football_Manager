let mister = document.getElementById("misterFCB");
mister.textContent = equips[0].entrenador.nomPersona;

let players = equips[0].jugadors;

for (let i = 0; i < players.length; i++) {
    let jugador = document.createElement("div");
    jugador.setAttribute("class", "row");

    let plantillallista = document.getElementById("plantilla_fcb");
    plantillallista.append(jugador);

    let jugadorNum = document.createElement("p");
    jugadorNum.textContent = equips[0].jugadors[i].dorsal;
    jugadorNum.style.fontWeight = "bold";
    jugadorNum.style.paddingRight = "10px";

    let jugadorNom = document.createElement("p");
    jugadorNum.setAttribute("id", "nom");
    jugadorNom.textContent = equips[0].jugadors[i].nomPersona;

    let pos = document.createElement("p");
    pos.textContent = equips[0].jugadors[i].posicio;
    pos.style.fontWeight = "bold";
    pos.style.paddingLeft = "00px";

    
    jugador.append(jugadorNum);
    jugador.append(jugadorNom);
    jugador.append(pos);
}

let foto = document.getElementById("escutFCB");
foto.setAttribute("src", "../"+equips[0].escut);