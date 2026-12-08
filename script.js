// Loot Box de Cachorros – complete os passos marcados com TODO.
// Teste no navegador com o console aberto (F12).

const URL_API = "https://dog.ceo/api/breeds/image/random";

// Elementos da tela (já prontos)
const carta = document.querySelector("#carta");
const foto = document.querySelector("#foto");
const raca = document.querySelector("#raca");
const raridade = document.querySelector("#raridade");
const mensagem = document.querySelector("#mensagem");
const botao = document.querySelector("#botao");

// TODO 1: buscar um cachorro na API e retornar a URL da imagem.
// - use fetch com await e um tempo limite: { signal: AbortSignal.timeout(8000) }
// - se resposta.ok for falso, lance um erro (throw new Error(...))
// - converta com await resposta.json()
// - se status não for "success", lance um erro
// - retorne o campo que contém a URL da imagem

async function buscarCachorro() {

    // 1. Fazendo a requisição para a API
    const resposta = await fetch(URL_API, {
        signal: AbortSignal.timeout(8000)
    });

    // 2. Verificando se a requisição foi bem-sucedida
    if (!resposta.ok) {
        throw new Error("Erro ao buscar cachorro na API.");
    }

    // 3. Convertendo a resposta para JSON
    const dados = await resposta.json();

    // 4. Verificando o status retornado pela API
    if (dados.status !== "success") {
        throw new Error("A API não conseguiu encontrar um cachorro.");
    }

    // 5. Retornando a URL da imagem
    return dados.message;
}
buscarCachorro()
    .then(url => console.log("Imagem encontrada:", url))
    .catch(erro => console.error("Erro:", erro));

// TODO 2: descobrir a raça a partir da URL da imagem.
// Exemplo: https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg
// Resultado esperado: "hound (afghan)"; sem variação, só o nome: "pug"
// Dica: use split("/") e split("-")

function extrairRaca(url) {

    // 1. Separando o endereço em partes
    const partesURL = url.split("/");

    // 2. Pegando o nome da pasta da raça
    const nomeRaca = partesURL[4];

    // 3. Separando a raça principal da variação
    const partesRaca = nomeRaca.split("-");

    // 4. Verificando se existe uma variação
    if (partesRaca.length > 1) {

        return partesRaca[0] + " (" + partesRaca.slice(1).join(" ") + ")";

    } else {

        return partesRaca[0];

    }
}
const teste1 = extrairRaca(
    "https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg"
);

const teste2 = extrairRaca(
    "https://images.dog.ceo/breeds/shiba/imagem.jpg"
);

console.log("Teste 1:", teste1);
console.log("Teste 2:", teste2);

// TODO 3: sortear a raridade com estas chances:
// comum 70% | raro 20% | épico 8% | lendário 2%
// Dica: Math.random() gera um número entre 0 e 1.
// Retorne um objeto, por exemplo: { classe: "epico", nome: "Épico" }
// As classes do CSS são: comum, raro, epico, lendario

function sortearRaridade() {

    // Gerando um número aleatório
    const numero = Math.random();

    // Verificando a raridade sorteada
    if (numero < 0.70) {

        return {
            classe: "comum",
            nome: "Comum"
        };

    } else if (numero < 0.90) {

        return {
            classe: "raro",
            nome: "Raro"
        };

    } else if (numero < 0.98) {

        return {
            classe: "epico",
            nome: "Épico"
        };

    } else {

        return {
            classe: "lendario",
            nome: "Lendário"
        };

    }
}
for (let i = 0; i < 20; i++) {

    const resultado = sortearRaridade();

    console.log(resultado.nome);

}

// Já pronta: espera a imagem carregar antes de revelar a carta
function carregarImagem(url) {
  return new Promise((resolve, reject) => {
    foto.onload = resolve;
    foto.onerror = () => reject(new Error("A imagem não carregou."));
    foto.src = url;
  });
}

// TODO 4: juntar tudo.

async function abrirPacote() {

    // 1. Desabilitando o botão
    botao.disabled = true;

    // 2. Atualizando a mensagem
    mensagem.textContent = "Abrindo seu pacote...";

    // 3. Adicionando o efeito de abertura
    carta.classList.remove("fechada");
    carta.classList.add("abrindo");

    try {

        // 4. Buscando a imagem do cachorro
        const url = await buscarCachorro();

        // 5. Descobrindo a raça
        const nomeRaca = extrairRaca(url);

        // 6. Sorteando a raridade
        const resultado = sortearRaridade();

        // 7. Aguardando a imagem carregar
        await carregarImagem(url);

        // 8. Exibindo as informações
        raca.textContent = nomeRaca;
        raridade.textContent = resultado.nome;

        // 9. Aplicando a classe da raridade
        carta.classList.remove(
            "comum", "raro", "epico", "lendario"
        );

        carta.classList.add(resultado.classe);

        // 10. Revelando a carta
        carta.classList.remove("abrindo");
        carta.classList.add("revelada");

        mensagem.textContent = "Parabéns! Você encontrou um cachorro!";

    } catch (erro) {

        mensagem.textContent = "Ops! Não foi possível abrir o pacote. Tente novamente.";

        console.error("Erro ao abrir pacote:", erro);

        carta.classList.remove("abrindo", "revelada");

    } finally {

        // 11. Reabilitando o botão
        botao.disabled = false;

    }
}


botao.addEventListener("click", abrirPacote);
