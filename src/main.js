const API = "https://backend-crud-notas.onrender.com/notas";

async function carregarNotas() {

    const resposta = await fetch(API);

    const notas = await resposta.json();

    document.body.innerHTML = `
        <h1>CRUD de Notas</h1>

        <input id="titulo" placeholder="Título">
        <input id="conteudo" placeholder="Conteúdo">

        <button onclick="criarNota()">
            Criar Nota
        </button>

        <div id="lista"></div>
    `;

    const lista = document.getElementById("lista");

    notas.forEach(nota => {

        lista.innerHTML += `
            <div style="border:1px solid black; margin:10px; padding:10px">

                <h3>${nota.titulo}</h3>

                <p>${nota.conteudo}</p>

                <button onclick="deletarNota(${nota.id})">
                    Excluir
                </button>

            </div>
        `;
    });
}

async function criarNota() {

    const titulo = document.getElementById("titulo").value;

    const conteudo = document.getElementById("conteudo").value;

    await fetch(API, {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            titulo,
            conteudo
        })
    });

    carregarNotas();
}

async function deletarNota(id) {

    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    carregarNotas();
}

carregarNotas();

window.criarNota = criarNota;
window.deletarNota = deletarNota;