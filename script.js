let cardConteiner = document.querySelector(".card-conteiners");
cardConteiner.hidden = true; // Oculta inicialmente
let dados = [];

async function Explorar() {
    let resposta = await fetch("bdc.json");
    dados = await resposta.json();
    dados = dados.Carreiras;
}

function renderizarCards(cards) {
    cardConteiner.innerHTML = ""; // Limpa os cards existentes
    if (cards.length === 0) {
        cardConteiner.hidden = true;
    } else {
        cardConteiner.hidden = false;
        for (let card of cards) {
            let article = document.createElement("article");
            article.classList.add("card");
            article.innerHTML = `
                <h2>${card.nome}</h2>
                <p>${card.ano}</p>
                <p>${card.descricao}</p> 
                <a href="${card.link}" target="_blank">Saiba +</a>
            `;
            cardConteiner.appendChild(article);
        }
    }
}

function Buscar() {
    const termoBusca = document.getElementById("caixa-busca").value.toLowerCase();
    if (termoBusca.trim() === "") {
        renderizarCards([]);
        return;
    }
    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(resultados);
}

document.getElementById("botao-busca").addEventListener("click", Buscar);

// Carrega todos os dados na inicialização
Explorar();
