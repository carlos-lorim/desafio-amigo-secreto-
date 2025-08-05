let listaDeNomes = [];

function agregarAmigo(nome) {
    listaDeNomes.push(nome);
}

function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (nome === "") {
        alert("Digite um nome válido!");
        return;
    }

    agregarAmigo(nome);
    atualizarListaNaTela();
    input.value = "";
    input.focus();
}

function atualizarListaNaTela() {
    const listaUl = document.getElementById("listaAmigos");
    listaUl.innerHTML = ""; // limpa lista

    listaDeNomes.forEach(nome => {
        const li = document.createElement("li");
        li.textContent = nome;
        listaUl.appendChild(li);
    });
}

function sortearAmigo() {
    const resultadoUl = document.getElementById("resultado");
    resultadoUl.innerHTML = "";

    if (listaDeNomes.length === 0) {
        const li = document.createElement("li");
        li.textContent = "A lista está vazia. Adicione amigos primeiro.";
        resultadoUl.appendChild(li);
        return;
    }

    const indice = Math.floor(Math.random() * listaDeNomes.length);
    const nomeSorteado = listaDeNomes[indice];

    const li = document.createElement("li");
    li.textContent = `Amigo sorteado: ${nomeSorteado}`;
    resultadoUl.appendChild(li);
}
