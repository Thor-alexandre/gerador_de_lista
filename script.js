let nomesAlunos = [];
const limite_alunos = 5; // Define que só pode ter 5 nomes na lista.

const campoNomeAluno = document.getElementById("nomeAluno");
const botaoAdicionarAluno = document.getElementById("botaoAdicionarAluno");
const botaoGerarLista = document.getElementById("botaoGerarLista");
const paragrafoMensagem = document.getElementById("mensagem");
const listaPresencaUl = document.getElementById("listaPresenca");

// A função para adicionar um aluno
function adicionarNovoAluno() {
    // Pega o nome que o usuario digitou no campo e tira espaços extras no começo/fim.
    const nome = campoNomeAluno.value.trim(); 

    // Se o usuario não tiver digitado nada, ele avisa e para.
    if (nome === "") {
        paragrafoMensagem.textContent = "Por favor, digite o nome do aluno.";
        return;
    }

    // Verifica se a lista de presença ainda não está cheia (menos de 5 nomes). 
    if (nomesAlunos.length < limite_alunos) {
        nomesAlunos.push(nome); // Se não estiver cheia, ele anota o nome na lista.
        campoNomeAluno.value = ""; // Limpa o campo de texto para você digitar o próximo nome.
        // Mostra uma mensagem dizendo que o aluno foi adicionado e quantos já tem.
        paragrafoMensagem.textContent = `Aluno '${nome}' adicionado. Total: ${nomesAlunos.length}/${limite_alunos}`;

        // Se, depois de adicionar, a lista atingir o limite de 5 nomes, ele desabilita o botão.
        if (nomesAlunos.length === limite_alunos) {
            botaoAdicionarAluno.disabled = true; // Desabilita o botão para não adicionar mais.
            paragrafoMensagem.textContent = `Limite de ${limite_alunos} alunos atingido.`; // Avisa que o limite foi atingido.
        }
    } else { // Se a lista já estava cheia antes de tentar adicionar...
        paragrafoMensagem.textContent = `Limite de ${limite_alunos} alunos já atingido.`; // Avisa que já está cheia.
        botaoAdicionarAluno.disabled = true;
    }
}

// Função para mostrar a lista de chamada
function exibirListaDeChamada() {
    listaPresencaUl.innerHTML = "";

    // Se não tem nenhum nome na lista, ele avisa e para.
    if (nomesAlunos.length === 0) {
        paragrafoMensagem.textContent = "Nenhum aluno adicionado para gerar a lista.";
        return;
    }

    paragrafoMensagem.textContent = "";

    // Ele vai pegar nome por nome.
    nomesAlunos.forEach((nome, indice) => {
        // Para cada nome, ele cria um novo item (<li>).
        const itemLista = document.createElement("li");
        // Escreve o texto do item: o número, o nome e o espaço para presença.
        itemLista.textContent = `${indice + 1}. ${nome} [___]`;
        // Ele coloca esse item na lista visível na página (<ul>).
        listaPresencaUl.appendChild(itemLista);
    });
}

// função para limpar a lista
function limparLista() {
    nomesAlunos = []; // Esvazia o array que guarda os nomes dos alunos
    listaPresencaUl.innerHTML = ""; // Limpa a lista que está sendo exibida na tela
    paragrafoMensagem.textContent = "Lista limpa. Você pode adicionar novos nomes.";
    botaoAdicionarAluno.disabled = false; // Reabilita o botão de adicionar aluno
    campoNomeAluno.value = ""; // Limpa o campo de texto de entrada
}

botaoAdicionarAluno.addEventListener("click", adicionarNovoAluno);
botaoGerarLista.addEventListener("click", exibirListaDeChamada);
botaoLimparLista.addEventListener("click", limparLista);

// Isso faz com que, se você estiver digitando no campo de nome e apertar Enter, ele adiciona o aluno.
campoNomeAluno.addEventListener("keypress", function(evento) {
    if (evento.key === "Enter" && !botaoAdicionarAluno.disabled) {
        adicionarNovoAluno();
    }
});
