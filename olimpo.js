const telaBoasVindas = document.getElementById("welcome-screen");
const telaQuiz = document.getElementById("quiz-screen");
const telaResultado = document.getElementById("result-screen");

const textoPergunta = document.getElementById("question-text");
const containerOpcoes = document.getElementById("options-container");
const botaoProximo = document.getElementById("next-btn");
const barraProgresso = document.getElementById("progress-fill");

const tituloResultado = document.getElementById("result-title");
const nomePersonagem = document.getElementById("character-name");
const descricaoPersonagem = document.getElementById("character-description");
const pontuacaoPersonagem = document.getElementById("character-score");
const imagemPersonagem = document.getElementById("character-image");

const perguntas = [
    { texto: "Qual qualidade você mais valoriza?", opcoes: [ { texto: "Sabedoria", deus: "Atena" }, { texto: "Poder", deus: "Zeus" }, { texto: "Astúcia", deus: "Hermes" } ] },
    { texto: "Se estivesse em uma batalha, você seria:", opcoes: [ { texto: "O estrategista", deus: "Atena" }, { texto: "O líder que comanda", deus: "Zeus" }, { texto: "O mensageiro ágil", deus: "Hermes" } ] },
    { texto: "Qual símbolo mais combina com você?", opcoes: [ { texto: "Coruja", deus: "Atena" }, { texto: "Raio", deus: "Zeus" }, { texto: "Asas", deus: "Hermes" } ] },
    { texto: "Qual destas frases te define melhor?", opcoes: [ { texto: "Conhecimento é poder", deus: "Atena" }, { texto: "A força governa acima de tudo", deus: "Zeus" }, { texto: "A velocidade é a chave da vitória", deus: "Hermes" } ] },
    { texto: "Se fosse escolher uma arma, qual seria?", opcoes: [ { texto: "Lança ou livro de estratégias", deus: "Atena" }, { texto: "Raio poderoso", deus: "Zeus" }, { texto: "Sandálias aladas", deus: "Hermes" } ] },
    { texto: "O que você prefere ser lembrado?", opcoes: [ { texto: "Por sua inteligência", deus: "Atena" }, { texto: "Por sua autoridade", deus: "Zeus" }, { texto: "Por sua esperteza", deus: "Hermes" } ] },
    { texto: "Qual área você mais domina?", opcoes: [ { texto: "Estratégia e artes", deus: "Atena" }, { texto: "Política e liderança", deus: "Zeus" }, { texto: "Comércio e viagens", deus: "Hermes" } ] },
    { texto: "Qual qualidade falta ao mundo moderno?", opcoes: [ { texto: "Mais sabedoria", deus: "Atena" }, { texto: "Mais autoridade justa", deus: "Zeus" }, { texto: "Mais criatividade", deus: "Hermes" } ] }
];

const deuses = {
    Atena: { descricao: "Deusa da sabedoria e da estratégia.", imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt9FHBm44XlK-3P08xjx_koLjNK7fy6FJDDg&s" },
    Zeus: { descricao: "Pai dos deuses, senhor dos raios.", imagem: "https://static.vecteezy.com/system/resources/previews/025/143/641/non_2x/fairy-tale-character-free-png.png" },
    Hermes: { descricao: "Mensageiro dos deuses, veloz e astuto.", imagem: "https://png.pngtree.com/png-vector/20250902/ourmid/pngtree-winged-god-hermes-greek-mythology-running-caduceus-ancient-png-image_17351882.webp" }
};

let perguntaAtual = 0;
let respostas = { Atena: 0, Zeus: 0, Hermes: 0 };
let respostaSelecionada = null;

document.getElementById("start-btn").addEventListener("click", () => {
    telaBoasVindas.classList.add("hidden");
    telaQuiz.classList.remove("hidden");
    mostrarPergunta();
});

document.getElementById("restart-btn").addEventListener("click", () => {
    telaResultado.classList.add("hidden");
    telaBoasVindas.classList.remove("hidden");
    perguntaAtual = 0;
    respostas = { Atena: 0, Zeus: 0, Hermes: 0 };
    respostaSelecionada = null;
});

function mostrarPergunta() {
    const pergunta = perguntas[perguntaAtual];
    textoPergunta.textContent = pergunta.texto;
    containerOpcoes.innerHTML = "";
    respostaSelecionada = null;

    pergunta.opcoes.forEach(opcao => {
        const btn = document.createElement("button");
        btn.textContent = opcao.texto;
        btn.classList.add("option");

        btn.addEventListener("click", () => {
            respostaSelecionada = opcao.deus;
            document.querySelectorAll(".option").forEach(b => b.classList.remove("selected"));
            btn.classList.add("selected");
            botaoProximo.classList.remove("hidden");
        });

        containerOpcoes.appendChild(btn);
    });

    atualizarProgresso();
}

botaoProximo.addEventListener("click", () => {
    if (respostaSelecionada) {
        respostas[respostaSelecionada]++;
    }

    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {
        mostrarPergunta();
        botaoProximo.classList.add("hidden");
    } else {
        mostrarResultado();
    }
});

function mostrarResultado() {
    telaQuiz.classList.add("hidden");
    telaResultado.classList.remove("hidden");

    let deusFinal = Object.keys(respostas).reduce((a, b) => respostas[a] > respostas[b] ? a : b);

    tituloResultado.textContent = "Seu espírito pertence a " + deusFinal + "!";
    nomePersonagem.textContent = deusFinal;
    descricaoPersonagem.textContent = deuses[deusFinal].descricao;
    pontuacaoPersonagem.textContent = `Pontuação final: ${respostas[deusFinal]} pontos`;
    imagemPersonagem.src = deuses[deusFinal].imagem;
}

function atualizarProgresso() {
    const progresso = ((perguntaAtual) / perguntas.length) * 100;
    barraProgresso.style.width = progresso + "%";
}
