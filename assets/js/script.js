const oCanvasHTML = document.querySelector("canvas");
const oContexte = oCanvasHTML.getContext("2d");
const nLargeur = oCanvasHTML.width;
const nHauteur = oCanvasHTML.height;
let hauteurMot = 0;
let vitesse = 2;


let sEtatJeu = "intro";

function initialiser() {
    setInterval(boucleJeu, 1000 / 60);

    oCanvasHTML.addEventListener("click", clicCanvas)
}

function boucleJeu() {
    oContexte.clearRect(0, 0, nLargeur, nHauteur);

    oContexte.font = "12px Tokyo";
    oContexte.fillStyle = "red";
    oContexte.fillRect(0, 0, nLargeur, nHauteur);

    oContexte.fillStyle = "black";
    oContexte.font = "50px Tokyo";
    oContexte.textAlign = "left";

    if (sEtatJeu == "intro") {
        afficherIntro();
    } else if (sEtatJeu == "jeu") {
        afficherJeu();
    }
}

function clicCanvas() {
    if (sEtatJeu == "intro") {
        sEtatJeu = "jeu";
    } else if (sEtatJeu == "jeu") {}
}
function afficherIntro() {
    oContexte.textAlign = "center";
    oContexte.fillText(`Le tagger pendue. Cliquer pour commencer.`, nLargeur / 2, hauteurMot);
    hauteurMot += vitesse
    if (hauteurMot == 0) {
        hauteurMot += vitesse;
    }
    if (hauteurMot == 200) {
        hauteurMot = 200;
        vitesse = 0;
    }
}

function afficherJeu() {
    oContexte.textAlign = "center";
    oContexte.fillText(`Écran de jeu`, nLargeur / 2, nHauteur / 2 - 20);
}


window.addEventListener("load", initialiser);