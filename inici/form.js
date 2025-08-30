const formArr = [
    "FC Barcelona", 
    "Real Madrid CF", 
    "Atlético de Madrid", 
    "Sevilla FC",
    "Real Sociedad",
    "Real Betis",
    "Athletic Club",
    "Villarreal CF",
    "Valencia CF",
    "RC Celta de Vigo",
    "RCD Mallorca",
    "Girona FC",
    "CA Osasuna",
    "Getafe CF",
    "UD Las Palmas",
    "RCD Espanyol",
    "CD Leganés",
    "Real Valladolid CF",
    "Rayo Vallecano",
    "Deportivo Alavés",
];

let formEquips = document.getElementById("equips");
formArr.sort();

for(i = 0; i < formArr.length; i++){
    let option = document.createElement("option");
    option.setAttribute("value", formArr[i]);
    formEquips.append(option);
}