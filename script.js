const div_carta_jogada = document.getElementById("div_carta_jogada");
const div_mao = document.getElementById("div_mao");

let ultimaCartaJogada;

let mao = []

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

function pegarCarta() {
    const rng = Math.round(Math.random() * 9) + 1;

    mao.push(monte[rng]);
    monte.splice(rng,1);
    renderizarMao()
}

function preencherMao() {
    for(let i = 0; i < 7; i++) {
        pegarCarta();
    }
}

preencherMao()
renderizarMao()