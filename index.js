
let tempo;

function ativarContagem() {

    document.getElementById('Tempo').innerHTML = "Começou a contar!";

    // Altera a cor de fundo após 5 segundos
    tempo = setTimeout(function() {
        document.body.style.backgroundColor = "pink";
    }, 5000);
}

function pararContagem() {

    // Cancela a contagem
    clearTimeout(tempo);

    document.getElementById('Tempo').innerHTML = "Contagem parada!";

    // Volta à cor original
    document.body.style.backgroundColor = "";
}

// Eventos dos botões
document.querySelector('.start').addEventListener('click', ativarContagem);

document.querySelector('.stop').addEventListener('click', pararContagem);
