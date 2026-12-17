
// NAVEGAÇÃO ENTRE OS MÓDULOS

const paginas = document.querySelectorAll(".page");
const botoesNavegacao = document.querySelectorAll("[data-section-target]");
const tituloPagina = document.getElementById("page-title");

const titulos = {
    inicio: "Visão geral",
    usuarios: "Usuários",
    produtos: "Produtos",
    pedidos: "Pedidos"
};

function navegarPara(pagina) {

    paginas.forEach(section => {
        section.classList.remove("active");
    });

    botoesNavegacao.forEach(botao => {
        botao.classList.remove("active");
    });

    const destino = document.getElementById(pagina);

    if (!destino) return;

    destino.classList.add("active");

    const botaoAtivo = document.querySelector(
        `[data-section-target="${pagina}"]`
    );

    if (botaoAtivo) {
        botaoAtivo.classList.add("active");
    }

    tituloPagina.textContent = titulos[pagina] || "Commerce";
}

botoesNavegacao.forEach(botao => {

    botao.addEventListener("click", () => {
        navegarPara(botao.dataset.sectionTarget);
    });

});

document.querySelectorAll("[data-go]").forEach(botao => {

    botao.addEventListener("click", () => {
        navegarPara(botao.dataset.go);
    });

});


// COMUNICAÇÃO COM A API

async function consultarAPI(endpoint, idResultado) {

    const resultado = document.getElementById(idResultado);

    resultado.textContent = "Consultando servidor...";

    try {

        const resposta = await fetch(endpoint);

        const conteudo = await resposta.text();

        if (!resposta.ok) {
            throw new Error(
                `Erro HTTP ${resposta.status}: ${conteudo}`
            );
        }

        resultado.textContent = conteudo || "Consulta realizada com sucesso.";

    } catch (erro) {

        resultado.textContent =
            "Não foi possível realizar a consulta.\n\n" +
            erro.message +
            "\n\nVerifique se o servidor Express está em execução.";

    }

}


// BOTÕES DE CONSULTA

document.querySelectorAll("[data-request]").forEach(botao => {

    botao.addEventListener("click", async () => {

        const endpoint = botao.dataset.request;
        const destino = botao.dataset.target;

        botao.disabled = true;

        const textoOriginal = botao.textContent;

        botao.textContent = "Consultando...";

        await consultarAPI(endpoint, destino);

        botao.disabled = false;
        botao.textContent = textoOriginal;

    });

});


// FORMULÁRIO DE USUÁRIO POR ID

document.getElementById("form-usuario").addEventListener(
    "submit",
    async (evento) => {

        evento.preventDefault();

        const id = document.getElementById("usuario-id").value.trim();

        if (!id) return;

        await consultarAPI(
            `/usuarios/${encodeURIComponent(id)}`,
            "resultado-usuarios"
        );

    }
);


// FORMULÁRIO DE CATEGORIA DE PRODUTOS

document.getElementById("form-categoria").addEventListener(
    "submit",
    async (evento) => {

        evento.preventDefault();

        const categoria = document
            .getElementById("categoria-nome")
            .value
            .trim();

        if (!categoria) return;

        await consultarAPI(
            `/produtos/categoria/${encodeURIComponent(categoria)}`,
            "resultado-produtos"
        );

    }
);


// FORMULÁRIO DE STATUS DE PEDIDO

document.getElementById("form-pedido").addEventListener(
    "submit",
    async (evento) => {

        evento.preventDefault();

        const codigo = document
            .getElementById("pedido-codigo")
            .value
            .trim();

        if (!codigo) return;

        await consultarAPI(
            `/pedidos/status/${encodeURIComponent(codigo)}`,
            "resultado-pedidos"
        );

    }
);

console.log("Commerce Management System iniciado.");
console.log("Frontend preparado para comunicação com a API.");

