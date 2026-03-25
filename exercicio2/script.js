// Criar uma aplicação de lista de tarefas utilizando:

// DOM
// Eventos
// localStorage

// 🔹 Funcionalidades obrigatórias
// ✅ Solicitar o nome do Usuário através de um prompt.
// ✅ Validar o nome (não pode ser em branco), e após validação colocar no cabeçalho da aplicação o nome do usuário em um elemento h2
// ✅ Adicionar tarefa
// ✅ Exibir na tela
// ✅ Remover tarefa
// ✅ Salvar no localStorage
// ✅ Carregar tarefas ao abrir a página
// ✅ Marcar como concluída (riscar texto)
// ✅ Tema escuro salvo no localStorage

const inputTarefa = document.getElementById("inputTarefa");
const btnAdicionar = document.getElementById("btnAdicionar");
const lista = document.getElementById("lista");
const btnTema = document.getElementById("tema");

const filtroTodas = document.getElementById("todas");
const filtroPendentes = document.getElementById("pendentes");
const filtroConcluidas = document.getElementById("concluidas");

const body = document.body;

let nomeUsuario = localStorage.getItem("nomeUsuario");

if (!nomeUsuario) {
  nomeUsuario = prompt("Digite seu nome:");

  while (!nomeUsuario || nomeUsuario.trim() === "") {
    nomeUsuario = prompt("Nome inválido, digite novamente:");
  }

  localStorage.setItem("nomeUsuario", nomeUsuario);
}

const h2 = document.createElement("h2");
h2.textContent = `Bem-vindo, ${nomeUsuario}!`;
document.querySelector("header").appendChild(h2);

let temaSalvo = localStorage.getItem("tema") || "light";
body.classList.add(temaSalvo);

btnTema.addEventListener("click", () => {
  if (body.classList.contains("light")) {
    body.classList.remove("light");
    body.classList.add("dark");
    localStorage.setItem("tema", "dark");
  } else {
    body.classList.remove("dark");
    body.classList.add("light");
    localStorage.setItem("tema", "light");
  }
});

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
let filtroAtual = "todas";

function salvarTarefas() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function renderizarTarefas() {
  lista.innerHTML = "";

  let tarefasFiltradas = tarefas;

  if (filtroAtual === "pendentes") {
    tarefasFiltradas = tarefas.filter(t => !t.concluida);
  }

  if (filtroAtual === "concluidas") {
    tarefasFiltradas = tarefas.filter(t => t.concluida);
  }

  tarefasFiltradas.forEach((tarefa, index) => {
    const li = document.createElement("li");

    li.textContent = tarefa.texto;

    if (tarefa.concluida) {
      li.style.textDecoration = "line-through";
      li.style.opacity = "0.6";
    }

    li.addEventListener("click", () => {
      tarefa.concluida = !tarefa.concluida;
      salvarTarefas();
      renderizarTarefas();
    });

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "X";

    btnRemover.addEventListener("click", (e) => {
      e.stopPropagation();
      tarefas.splice(index, 1);
      salvarTarefas();
      renderizarTarefas();
    });

    li.appendChild(btnRemover);
    lista.appendChild(li);
  });
}

btnAdicionar.addEventListener("click", () => {
  const texto = inputTarefa.value.trim();

  if (texto === "") {
    alert("Digite uma tarefa válida!");
    return;
  }

  tarefas.push({
    texto: texto,
    concluida: false
  });

  inputTarefa.value = "";
  salvarTarefas();
  renderizarTarefas();
});

filtroTodas.addEventListener("click", () => {
  filtroAtual = "todas";
  renderizarTarefas();
});

filtroPendentes.addEventListener("click", () => {
  filtroAtual = "pendentes";
  renderizarTarefas();
});

filtroConcluidas.addEventListener("click", () => {
  filtroAtual = "concluidas";
  renderizarTarefas();
});

renderizarTarefas();