let equiposEscudos = document.getElementById("escudos-container");

for(let i=0; i<equips.length; i++){
    let equipoDiv = document.createElement("div");
    equipoDiv.classList.add("escudos");

    let boton = document.createElement("button");
    boton.classList.add("boton-escudo");

    let imagenDiv = document.createElement("img")
    imagenDiv.src = equips[i].escut;
    imagenDiv.alt = equips[i].equip;
    imagenDiv.width = 50;
    
    
    boton.appendChild(imagenDiv);
    boton.addEventListener("click", () =>{
        let div = document.getElementById("equip"+i);

        if (div) {
            div.scrollIntoView({ behavior: "smooth" });
        }
    });
    
    equipoDiv.appendChild(boton);

    let equiposNombre = document.createElement("h2");
    equiposNombre.textContent = equips[i].equip;
    equipoDiv.appendChild(equiposNombre);
   
    equiposEscudos.appendChild(equipoDiv);
}

