let tamanhoFonte: 20;

function aumentarFonte(){
    tamanhoFonte += 2;
    document.getElementById("texto").style. fontSize = tamanhoFonte_+"px";
}

function diminuiFonte(){
    if (tamanhoFonte > 14){
        tamanhoFonte -= 2;
        document.getElementById("texto").style.fontSize = tamanhoFonte + "px";
    }
}

function ativarcontraste(){
    document.body.classList.toogle("contraste");
}