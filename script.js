const div_carta_jogada = document.getElementById("div_carta_jogada");
const div_mao = document.getElementById("div_mao");
const div_mao_oponente = document.getElementById("div_mao_oponente");
const div_monte = document.getElementById("monte");

let ultimaCartaJogada;

let mao = []
let maoOponente = []
let vez = "jogador";

vez.addEventListener("")

let monte = [
    {valor: 1, cor: "blue"}, {valor: 1, cor: "red"}, {valor: 1, cor: "green"}, {valor: 1, cor: "purple"},
    {valor: 2, cor: "blue"}, {valor: 2, cor: "red"}, {valor: 2, cor: "green"}, {valor: 2, cor: "purple"},
    {valor: 3, cor: "blue"}, {valor: 3, cor: "red"}, {valor: 3, cor: "green"}, {valor: 3, cor: "purple"},
    {valor: 4, cor: "blue"}, {valor: 4, cor: "red"}, {valor: 4, cor: "green"}, {valor: 4, cor: "purple"},
    {valor: 5, cor: "blue"}, {valor: 5, cor: "red"}, {valor: 5, cor: "green"}, {valor: 5, cor: "purple"},
    {valor: 6, cor: "blue"}, {valor: 6, cor: "red"}, {valor: 6, cor: "green"}, {valor: 6, cor: "purple"},
    {valor: 7, cor: "blue"}, {valor: 7, cor: "red"}, {valor: 7, cor: "green"}, {valor: 7, cor: "purple"},
    {valor: 8, cor: "blue"}, {valor: 8, cor: "red"}, {valor: 8, cor: "green"}, {valor: 8, cor: "purple"},
    {valor: 9, cor: "blue"}, {valor: 9, cor: "red"}, {valor: 9, cor: "green"}, {valor: 9, cor: "purple"},
]

function renderizarUltimaCartaJogada() {
    const carta = document.createElement("div");

    carta.classList.add("carta");
    carta.innerHTML = ultimaCartaJogada.valor;
    carta.style.backgroundColor = ultimaCartaJogada.cor;

    div_carta_jogada.innerHTML = "";
    div_carta_jogada.appendChild(carta);
}

function renderizarMao() {
    div_mao.innerHTML = "";

    mao.forEach((cartaAtual, indice) => {
        const carta = document.createElement("div");

        carta.classList.add("carta");
        carta.classList.add("em_maos");
        carta.innerHTML = cartaAtual.valor;
        carta.style.backgroundColor = cartaAtual.cor;

        carta.addEventListener("click", () => {
            jogarCarta(indice);
        })

        div_mao.appendChild(carta);
    })
}

function renderizarMaoOponente() {
    div_mao_oponente.innerHTML = "";

    maoOponente.forEach((cartaAtual, indice) => {
        const carta = document.createElement("div");

        carta.classList.add("carta_virada");

        div_mao_oponente.appendChild(carta);
    })
}

function jogarCarta(indice) {
    if(ultimaCartaJogada == null) {
        ultimaCartaJogada = mao[indice];
        mao.splice(indice,1);
        renderizarUltimaCartaJogada()
        renderizarMao()
    } else if (mao[indice].cor == ultimaCartaJogada.cor || mao[indice].valor == ultimaCartaJogada.valor) {
        ultimaCartaJogada = mao[indice];
        mao.splice(indice,1);
        renderizarUltimaCartaJogada()
        renderizarMao()
    }
}

function jogarCartaOponente(indice) {
    ultimaCartaJogada = maoOponente[indice];
    maoOponente.splice(indice,1);
    renderizarUltimaCartaJogada()
    renderizarMaoOponente()
}

function pegarCarta() {
    const rng = Math.floor(Math.random() * monte.length);

    mao.push(monte[rng]);
    monte.splice(rng,1);
    renderizarMao();
    renderizarMonte();
}

function pegarCartaOponente() {
    const rng = Math.floor(Math.random() * monte.length);

    maoOponente.push(monte[rng]);
    monte.splice(rng,1);
    renderizarMaoOponente();
    renderizarMonte();
}

function preencherMaos() {
    for(let i = 0; i < 7; i++) {
        pegarCarta();
        pegarCartaOponente();
    }
}

function renderizarMonte() {
    const carta = document.createElement("div");

    carta.classList.add("carta_virada");

    carta.addEventListener("click", () => {
        pegarCarta();
    })

    const texto_monte = document.createElement("p");
    texto_monte.classList.add("texto_monte");
    texto_monte.innerHTML = "Cartas: " + monte.length;

    div_monte.innerHTML = "";
    div_monte.appendChild(carta);
    div_monte.appendChild(texto_monte);
}

preencherMaos()
renderizarMao()
renderizarMonte()
renderizarMaoOponente()

while(true) {
    if(vez == "oponente") {
        for(let i = 0; i < maoOponente.length; i++) {
            if(maoOponente[i].cor == ultimaCartaJogada.cor || maoOponente[i].valor == ultimaCartaJogada.valor) {
                jogarCartaOponente(i);
                vez = "jogador";
                break;
            }
        }
        
    }
}