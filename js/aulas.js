const modulos = [
    {
        titulo: "Introdução ao JavaScript",
        descricao: "Conheça a linguagem e escreva suas primeiras instruções.",
        aulas: [
            {
                titulo: "O que é JavaScript?",
                explicacao: "JavaScript é uma linguagem de programação usada para criar interatividade em sites e aplicações. O navegador consegue executar JavaScript e responder a comandos escritos por você.",
                exemplo: 'console.log("Olá, mundo!");',
                exercicios: [
                    { enunciado: "Mostre a mensagem Estou aprendendo JavaScript no console.", resolucao: 'console.log("Estou aprendendo JavaScript");' },
                    { enunciado: "Exiba seu nome no console usando console.log.", resolucao: 'console.log("Ana");' }
                ]
            },
            {
                titulo: "Seu primeiro comando",
                explicacao: "Uma instrução é uma ação que o programa executa. console.log() escreve um valor no console, o que é útil para acompanhar o resultado do código enquanto você aprende.",
                exemplo: 'console.log("Primeiro passo");\nconsole.log(2026);',
                exercicios: [
                    { enunciado: "Exiba a frase Olá, turma! e depois o número 10, em duas instruções.", resolucao: 'console.log("Olá, turma!");\nconsole.log(10);' },
                    { enunciado: "Use console.log para mostrar o resultado de 4 + 3.", resolucao: "console.log(4 + 3);" }
                ]
            },
            {
                titulo: "Textos e números",
                explicacao: "Textos são escritos entre aspas simples ou duplas. Números são escritos sem aspas. Essa diferença importa: o texto \"2\" e o número 2 são valores de tipos diferentes.",
                exemplo: 'console.log("JavaScript");\nconsole.log(2 + 3);',
                exercicios: [
                    { enunciado: "Mostre um texto com seu hobby e um número que represente sua idade.", resolucao: 'console.log("Gosto de música");\nconsole.log(18);' },
                    { enunciado: "Exiba o texto 5 + 2 e, em outra linha, o resultado da soma 5 + 2.", resolucao: 'console.log("5 + 2");\nconsole.log(5 + 2);' }
                ]
            }
        ]
    },
    {
        titulo: "Variáveis",
        descricao: "Guarde e atualize informações com let e const.",
        aulas: [
            {
                titulo: "Criando variáveis com let",
                explicacao: "Uma variável guarda um valor que pode ser usado depois. Use let quando precisar atualizar esse valor. O sinal de igual atribui o valor à variável.",
                exemplo: 'let pontos = 10;\npontos = 15;\nconsole.log(pontos);',
                exercicios: [
                    { enunciado: "Crie a variável cidade com o nome de uma cidade e mostre seu valor.", resolucao: 'let cidade = "Recife";\nconsole.log(cidade);' },
                    { enunciado: "Crie uma variável tentativas com o valor 1, atualize para 2 e exiba o resultado.", resolucao: "let tentativas = 1;\ntentativas = 2;\nconsole.log(tentativas);" }
                ]
            },
            {
                titulo: "Valores constantes",
                explicacao: "Use const para valores que não serão reatribuídos. É uma boa escolha padrão quando você não precisa mudar a variável. Uma constante precisa receber um valor ao ser criada.",
                exemplo: 'const idioma = "JavaScript";\nconsole.log(idioma);',
                exercicios: [
                    { enunciado: "Crie uma constante chamada curso com o texto JavaScript para iniciantes e mostre o valor.", resolucao: 'const curso = "JavaScript para iniciantes";\nconsole.log(curso);' },
                    { enunciado: "Crie as constantes largura e altura com valores numéricos e exiba a multiplicação delas.", resolucao: "const largura = 5;\nconst altura = 3;\nconsole.log(largura * altura);" }
                ]
            },
            {
                titulo: "Tipos de dados básicos",
                explicacao: "Entre os tipos básicos estão string (texto), number (número) e boolean (verdadeiro ou falso). JavaScript identifica o tipo pelo valor atribuído. var também declara variáveis, mas é uma forma antiga; em código novo, prefira let ou const.",
                exemplo: 'const nome = "Lia";\nconst idade = 20;\nconst estudando = true;',
                exercicios: [
                    { enunciado: "Crie uma variável para um texto, uma para um número e uma para um valor verdadeiro ou falso.", resolucao: 'const cor = "azul";\nconst quantidade = 4;\nconst disponivel = true;' },
                    { enunciado: "Mostre no console o tipo da variável preco usando typeof.", resolucao: "const preco = 12.5;\nconsole.log(typeof preco);" }
                ]
            }
        ]
    },
    {
        titulo: "Operadores",
        descricao: "Faça cálculos e compare valores.",
        aulas: [
            {
                titulo: "Operadores aritméticos",
                explicacao: "Os operadores aritméticos fazem cálculos: + soma, - subtrai, * multiplica, / divide e % retorna o resto de uma divisão.",
                exemplo: "const total = 10 + 5;\nconst resto = 10 % 3;\nconsole.log(total, resto);",
                exercicios: [
                    { enunciado: "Calcule o preço total de 3 itens que custam 8 cada.", resolucao: "const total = 3 * 8;\nconsole.log(total);" },
                    { enunciado: "Use o operador de resto para descobrir o resto de 17 dividido por 5.", resolucao: "console.log(17 % 5);" }
                ]
            },
            {
                titulo: "Atribuição e atualização",
                explicacao: "Além de atribuir com =, você pode atualizar um valor com operadores como += e -=. Por exemplo, pontos += 2 soma 2 ao valor atual de pontos.",
                exemplo: "let saldo = 20;\nsaldo += 5;\nsaldo -= 3;\nconsole.log(saldo);",
                exercicios: [
                    { enunciado: "Comece com 10 moedas, adicione mais 4 usando += e exiba o total.", resolucao: "let moedas = 10;\nmoedas += 4;\nconsole.log(moedas);" },
                    { enunciado: "Comece com 50 pontos, desconte 8 usando -= e exiba o total.", resolucao: "let pontos = 50;\npontos -= 8;\nconsole.log(pontos);" }
                ]
            },
            {
                titulo: "Comparações e lógica",
                explicacao: "Comparações como >, < e === produzem um resultado booleano. O operador && exige que duas condições sejam verdadeiras; || exige pelo menos uma. ! inverte um booleano.",
                exemplo: "const maiorDeIdade = 20 >= 18;\nconst temIngresso = true;\nconsole.log(maiorDeIdade && temIngresso);",
                exercicios: [
                    { enunciado: "Compare se 12 é maior que 8 e mostre o resultado.", resolucao: "console.log(12 > 8);" },
                    { enunciado: "Verifique se 5 é maior que 2 e se 5 é menor que 10 usando &&.", resolucao: "console.log(5 > 2 && 5 < 10);" }
                ]
            }
        ]
    },
    {
        titulo: "Condicionais",
        descricao: "Escolha o que o programa faz de acordo com condições.",
        aulas: [
            {
                titulo: "Tomando decisões com if",
                explicacao: "O bloco if executa seu código apenas quando a condição entre parênteses é verdadeira. As chaves delimitam as instruções que pertencem ao bloco.",
                exemplo: 'const temperatura = 28;\nif (temperatura > 25) {\n  console.log("Está calor");\n}',
                exercicios: [
                    { enunciado: "Se a variável saldo for maior que zero, mostre Saldo disponível.", resolucao: 'const saldo = 20;\nif (saldo > 0) {\n  console.log("Saldo disponível");\n}' },
                    { enunciado: "Verifique se a nota é maior ou igual a 7; nesse caso, mostre Aprovado.", resolucao: 'const nota = 8;\nif (nota >= 7) {\n  console.log("Aprovado");\n}' }
                ]
            },
            {
                titulo: "if e else",
                explicacao: "Use else para definir uma alternativa quando a condição do if for falsa. Para testar mais de duas possibilidades, você pode encadear condições com else if.",
                exemplo: 'const idade = 16;\nif (idade >= 18) {\n  console.log("Maior de idade");\n} else {\n  console.log("Menor de idade");\n}',
                exercicios: [
                    { enunciado: "Verifique se um número é positivo; caso contrário, mostre Não é positivo.", resolucao: 'const numero = -2;\nif (numero > 0) {\n  console.log("Positivo");\n} else {\n  console.log("Não é positivo");\n}' },
                    { enunciado: "Com uma nota, mostre Aprovado para nota maior ou igual a 7 e Recuperação nos outros casos.", resolucao: 'const nota = 6;\nif (nota >= 7) {\n  console.log("Aprovado");\n} else {\n  console.log("Recuperação");\n}' }
                ]
            },
            {
                titulo: "Várias opções com else if e switch",
                explicacao: "else if permite verificar condições em sequência. JavaScript executa o primeiro bloco cuja condição seja verdadeira e ignora as alternativas seguintes. Para comparar um mesmo valor com opções exatas, switch também é uma alternativa.",
                exemplo: 'const nota = 8;\nif (nota >= 9) {\n  console.log("Excelente");\n} else if (nota >= 7) {\n  console.log("Aprovado");\n} else {\n  console.log("Estude mais");\n}\n\nconst dia = 1;\nswitch (dia) {\n  case 1:\n    console.log("Segunda-feira");\n    break;\n  default:\n    console.log("Outro dia");\n}',
                exercicios: [
                    { enunciado: "Classifique a temperatura: acima de 30 é Quente; acima de 20 é Agradável; caso contrário, Frio.", resolucao: 'const temperatura = 24;\nif (temperatura > 30) {\n  console.log("Quente");\n} else if (temperatura > 20) {\n  console.log("Agradável");\n} else {\n  console.log("Frio");\n}' },
                    { enunciado: "Com uma variável dia contendo um número de 1 a 7, mostre Dia útil para valores até 5 e Fim de semana nos outros casos.", resolucao: 'const dia = 6;\nif (dia <= 5) {\n  console.log("Dia útil");\n} else {\n  console.log("Fim de semana");\n}' }
                ]
            }
        ]
    },
    {
        titulo: "Repetições",
        descricao: "Repita tarefas com for e while.",
        aulas: [
            {
                titulo: "Repetindo com for",
                explicacao: "O laço for reúne inicialização, condição e atualização. Enquanto a condição for verdadeira, o bloco é executado e a atualização acontece ao final de cada repetição.",
                exemplo: "for (let contador = 1; contador <= 3; contador++) {\n  console.log(contador);\n}",
                exercicios: [
                    { enunciado: "Use for para mostrar os números de 1 até 5.", resolucao: "for (let numero = 1; numero <= 5; numero++) {\n  console.log(numero);\n}" },
                    { enunciado: "Use for para mostrar os números pares de 2 até 10.", resolucao: "for (let numero = 2; numero <= 10; numero += 2) {\n  console.log(numero);\n}" }
                ]
            },
            {
                titulo: "Repetindo com while",
                explicacao: "O laço while repete o bloco enquanto sua condição for verdadeira. Atualize a variável usada na condição dentro do bloco para que o laço possa terminar.",
                exemplo: "let contador = 3;\nwhile (contador > 0) {\n  console.log(contador);\n  contador--;\n}",
                exercicios: [
                    { enunciado: "Use while para mostrar os números de 1 até 3.", resolucao: "let numero = 1;\nwhile (numero <= 3) {\n  console.log(numero);\n  numero++;\n}" },
                    { enunciado: "Comece em 10 e use while para contar até 6, diminuindo de 1 em 1.", resolucao: "let numero = 10;\nwhile (numero >= 6) {\n  console.log(numero);\n  numero--;\n}" }
                ]
            },
            {
                titulo: "Escolhendo o laço certo",
                explicacao: "Use for quando conhecer a quantidade de repetições ou trabalhar com um contador. while é útil quando a repetição depende de uma condição. do while é parecido, mas verifica a condição depois da primeira execução. Em todos, confira se a condição pode se tornar falsa.",
                exemplo: "let tentativa = 1;\ndo {\n  console.log(tentativa);\n  tentativa++;\n} while (tentativa <= 3);",
                exercicios: [
                    { enunciado: "Use for para somar os números de 1 a 4 e mostrar o total.", resolucao: "let soma = 0;\nfor (let numero = 1; numero <= 4; numero++) {\n  soma += numero;\n}\nconsole.log(soma);" },
                    { enunciado: "Use while para dobrar um valor inicial de 1 até que ele chegue a pelo menos 8.", resolucao: "let valor = 1;\nwhile (valor < 8) {\n  valor *= 2;\n}\nconsole.log(valor);" }
                ]
            }
        ]
    }
];

const CHAVE_PROGRESSO = "js-academy-aulas-concluidas";
const listaModulos = document.querySelector("#lista-modulos");
const listaAulas = document.querySelector("#lista-aulas");
const conteudoAula = document.querySelector("#conteudo-aula");
const avisoApp = document.querySelector("#aviso-app");
const textoProgresso = document.querySelector("#texto-progresso");
const percentualProgresso = document.querySelector("#percentual-progresso");
const barraProgresso = document.querySelector("#barra-progresso");
const tituloListaAulas = document.querySelector("#titulo-lista-aulas");
let moduloAtual = 0;
let aulaAtual = 0;
let aulasConcluidas = [];

function mostrarAviso(mensagem) {
    avisoApp.textContent = mensagem;
    avisoApp.hidden = false;
}

function idAula(indiceModulo, indiceAula) {
    return indiceModulo + "-" + indiceAula;
}

function aulaExiste(id) {
    for (let i = 0; i < modulos.length; i++) {
        for (let j = 0; j < modulos[i].aulas.length; j++) {
            if (idAula(i, j) === id) return true;
        }
    }
    return false;
}

function carregarProgresso() {
    try {
        const salvo = localStorage.getItem(CHAVE_PROGRESSO);
        if (salvo === null) return;

        const dados = JSON.parse(salvo);
        if (!Array.isArray(dados)) {
            throw new Error("Formato de progresso inválido.");
        }

        for (let i = 0; i < dados.length; i++) {
            if (typeof dados[i] !== "string") {
                throw new Error("Formato de progresso inválido.");
            }
            if (aulaExiste(dados[i]) && !aulasConcluidas.includes(dados[i])) {
                aulasConcluidas.push(dados[i]);
            }
        }
    } catch (erro) {
        aulasConcluidas = [];
        mostrarAviso("Não foi possível carregar o progresso salvo. Você ainda pode acompanhar as aulas nesta sessão.");
    }
}

function salvarProgresso() {
    try {
        localStorage.setItem(CHAVE_PROGRESSO, JSON.stringify(aulasConcluidas));
    } catch (erro) {
        mostrarAviso("Não foi possível salvar seu progresso neste navegador. Verifique as configurações de armazenamento.");
    }
}

function atualizarProgresso() {
    let total = 0;
    for (let i = 0; i < modulos.length; i++) {
        total = total + modulos[i].aulas.length;
    }
    const concluidas = aulasConcluidas.length;
    const percentual = Math.round((concluidas / total) * 100);
    textoProgresso.textContent = concluidas + " de " + total + " aulas concluídas";
    percentualProgresso.textContent = percentual + "%";
    barraProgresso.value = concluidas;
}

function renderizarModulos() {
    listaModulos.innerHTML = "";
    for (let indice = 0; indice < modulos.length; indice++) {
        const modulo = modulos[indice];
        const botao = document.createElement("button");
        let concluidas = 0;
        for (let indiceAula = 0; indiceAula < modulo.aulas.length; indiceAula++) {
            if (aulasConcluidas.includes(idAula(indice, indiceAula))) {
                concluidas++;
            }
        }
        botao.type = "button";
        botao.className = "botao-modulo";
        botao.setAttribute("aria-current", indice === moduloAtual ? "true" : "false");
        botao.innerHTML = `<span>Módulo ${indice + 1}</span><strong>${modulo.titulo}</strong><small>${concluidas}/${modulo.aulas.length} aulas</small>`;
        botao.addEventListener("click", () => {
            moduloAtual = indice;
            aulaAtual = 0;
            renderizar();
        });
        listaModulos.append(botao);
    }
}

function renderizarListaAulas() {
    const modulo = modulos[moduloAtual];
    tituloListaAulas.textContent = `Aulas · Módulo ${moduloAtual + 1}`;
    listaAulas.innerHTML = "";
    for (let indice = 0; indice < modulo.aulas.length; indice++) {
        const aula = modulo.aulas[indice];
        const botao = document.createElement("button");
        const concluida = aulasConcluidas.includes(idAula(moduloAtual, indice));
        botao.type = "button";
        botao.className = "botao-aula";
        botao.setAttribute("aria-current", indice === aulaAtual ? "true" : "false");
        botao.innerHTML = `<span class="estado-aula" aria-hidden="true">${concluida ? "✓" : `${indice + 1}`}</span><span>${aula.titulo}</span>`;
        botao.addEventListener("click", () => {
            aulaAtual = indice;
            renderizar();
        });
        listaAulas.append(botao);
    }
}

function criarBlocoExercicio(exercicio, indice) {
    const artigo = document.createElement("article");
    artigo.className = "cartao-exercicio";

    const titulo = document.createElement("h4");
    titulo.textContent = `Exercício ${indice + 1}`;
    const enunciado = document.createElement("p");
    enunciado.textContent = exercicio.enunciado;
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "botao-resolucao";
    botao.textContent = "Exibir resolução";
    botao.setAttribute("aria-expanded", "false");
    const resolucao = document.createElement("pre");
    resolucao.className = "resolucao";
    resolucao.hidden = true;
    const codigo = document.createElement("code");
    codigo.textContent = exercicio.resolucao;
    resolucao.append(codigo);
    botao.addEventListener("click", () => {
        const exibida = resolucao.hidden;
        resolucao.hidden = !exibida;
        botao.textContent = exibida ? "Ocultar resolução" : "Exibir resolução";
        botao.setAttribute("aria-expanded", String(exibida));
    });

    artigo.append(titulo, enunciado, botao, resolucao);
    return artigo;
}

function renderizarAula() {
    const modulo = modulos[moduloAtual];
    const aula = modulo.aulas[aulaAtual];
    const concluida = aulasConcluidas.includes(idAula(moduloAtual, aulaAtual));
    conteudoAula.innerHTML = "";

    const topo = document.createElement("div");
    topo.className = "topo-conteudo-aula";
    const identificacao = document.createElement("p");
    identificacao.className = "etiqueta";
    identificacao.textContent = `MÓDULO ${moduloAtual + 1} · AULA ${aulaAtual + 1}`;
    const titulo = document.createElement("h2");
    titulo.textContent = aula.titulo;
    const explicacao = document.createElement("p");
    explicacao.className = "explicacao-aula";
    explicacao.textContent = aula.explicacao;
    topo.append(identificacao, titulo, explicacao);

    const exemplo = document.createElement("section");
    exemplo.className = "secao-aula";
    const tituloExemplo = document.createElement("h3");
    tituloExemplo.textContent = "Exemplo de código";
    const pre = document.createElement("pre");
    pre.className = "codigo-aula";
    const code = document.createElement("code");
    code.textContent = aula.exemplo;
    pre.append(code);
    exemplo.append(tituloExemplo, pre);

    const exercicios = document.createElement("section");
    exercicios.className = "secao-aula";
    const tituloExercicios = document.createElement("h3");
    tituloExercicios.textContent = "Hora de praticar";
    const descricaoExercicios = document.createElement("p");
    descricaoExercicios.className = "texto-secundario";
    descricaoExercicios.textContent = "Resolva os dois desafios. Você pode conferir a resolução quando quiser.";
    const cartoes = document.createElement("div");
    cartoes.className = "lista-exercicios";
    for (let indice = 0; indice < aula.exercicios.length; indice++) {
        cartoes.append(criarBlocoExercicio(aula.exercicios[indice], indice));
    }
    exercicios.append(tituloExercicios, descricaoExercicios, cartoes);

    const acoes = document.createElement("div");
    acoes.className = "acoes-aula";
    const botaoConcluir = document.createElement("button");
    botaoConcluir.type = "button";
    botaoConcluir.className = concluida ? "botao-concluir concluida" : "botao-concluir";
    botaoConcluir.textContent = concluida ? "✓ Aula concluída (desmarcar)" : "Marcar aula como concluída";
    botaoConcluir.setAttribute("aria-pressed", String(concluida));
    botaoConcluir.addEventListener("click", () => {
        const id = idAula(moduloAtual, aulaAtual);
        const posicao = aulasConcluidas.indexOf(id);
        if (posicao === -1) aulasConcluidas.push(id);
        else aulasConcluidas.splice(posicao, 1);
        salvarProgresso();
        renderizar();
    });

    const navegacao = document.createElement("div");
    navegacao.className = "navegacao-aulas";
    const anterior = document.createElement("button");
    anterior.type = "button";
    anterior.className = "botao botao-navegacao";
    anterior.textContent = "← Aula anterior";
    anterior.disabled = moduloAtual === 0 && aulaAtual === 0;
    anterior.addEventListener("click", () => moverAula(-1));
    const proxima = document.createElement("button");
    proxima.type = "button";
    proxima.className = "botao botao-navegacao";
    proxima.textContent = "Próxima aula →";
    proxima.disabled = moduloAtual === modulos.length - 1 && aulaAtual === modulo.aulas.length - 1;
    proxima.addEventListener("click", () => moverAula(1));
    navegacao.append(anterior, proxima);
    acoes.append(botaoConcluir, navegacao);
    conteudoAula.append(topo, exemplo, exercicios, acoes);
}

function moverAula(direcao) {
    const totalAulas = modulos[moduloAtual].aulas.length;
    const proximaAula = aulaAtual + direcao;
    if (proximaAula < 0 && moduloAtual > 0) {
        moduloAtual--;
        aulaAtual = modulos[moduloAtual].aulas.length - 1;
    } else if (proximaAula >= totalAulas && moduloAtual < modulos.length - 1) {
        moduloAtual++;
        aulaAtual = 0;
    } else if (proximaAula >= 0 && proximaAula < totalAulas) {
        aulaAtual = proximaAula;
    }
    renderizar();
}

function renderizar() {
    renderizarModulos();
    renderizarListaAulas();
    renderizarAula();
    atualizarProgresso();
}

const moduloInformado = Number(new URLSearchParams(window.location.search).get("modulo"));
if (Number.isInteger(moduloInformado) && moduloInformado >= 0 && moduloInformado < modulos.length) {
    moduloAtual = moduloInformado;
}

carregarProgresso();
renderizar();
