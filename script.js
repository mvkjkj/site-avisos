window.onload = () => {
  mostrarAvisos();
};

function adicionarAviso() {
  const inputNome = document.getElementById("nomeUsuario");
  const inputAviso = document.getElementById("novoAviso");
  const inputDuracao = document.getElementById("duracaoAviso");

  const nome = inputNome ? inputNome.value.trim() : "";
  const texto = inputAviso ? inputAviso.value.trim() : "";
  const duracaoDias = inputDuracao ? parseInt(inputDuracao.value) : NaN;

  if (nome === "" || texto === "" || isNaN(duracaoDias) || duracaoDias <= 0) {
    alert("Digite seu nome, aviso e a duração (em dias)!");
    return;
  }

  
  const expiraEm = Date.now() + (duracaoDias * 24 * 60 * 60 * 1000);

  const novoAviso = {
    id: Date.now(), 
    nome,
    texto,
    data: new Date().toLocaleString("pt-BR"),
    expiraEm,
    duracaoDias
  };

  let avisos = JSON.parse(localStorage.getItem("avisos")) || [];
  avisos.unshift(novoAviso);
  localStorage.setItem("avisos", JSON.stringify(avisos));

  
  if (inputAviso) inputAviso.value = "";
  if (inputNome) inputNome.value = "";
  if (inputDuracao) inputDuracao.value = "";

  mostrarAvisos();
}

function mostrarAvisos() {
  const container = document.getElementById("avisos");
  if (!container) return;

  container.innerHTML = "";

  let avisos = JSON.parse(localStorage.getItem("avisos")) || [];
  const agora = Date.now();

  
  avisos = avisos.filter(aviso => aviso.expiraEm > agora);
  localStorage.setItem("avisos", JSON.stringify(avisos));

  if (avisos.length === 0) {
    container.innerHTML = "<p>Nenhum aviso publicado ainda.</p>";
    return;
  }

  avisos.forEach((aviso) => {
    const div = document.createElement("div");
    div.className = "aviso";

    
    const textoFormatado = aviso.texto.replace(/\n/g, "<br>");

    div.innerHTML = `
      <strong>${textoFormatado}</strong><br>
      <small>📅 ${aviso.data} — 👤 ${aviso.nome} — ⏳ válido por ${aviso.duracaoDias} dia(s)</small>
      <br>
      <button onclick="editarAviso(${aviso.id})">✏️ Editar</button>
      <button onclick="apagarAviso(${aviso.id})">🗑️ Apagar</button>
    `;
    container.appendChild(div);
  });
}

function apagarAviso(id) {
  let avisos = JSON.parse(localStorage.getItem("avisos")) || [];
  avisos = avisos.filter(aviso => aviso.id !== id);
  localStorage.setItem("avisos", JSON.stringify(avisos));
  mostrarAvisos();
}

function editarAviso(id) {
  let avisos = JSON.parse(localStorage.getItem("avisos")) || [];
  const aviso = avisos.find(aviso => aviso.id === id);

  if (!aviso) return;

  const novoTexto = prompt("Edite o aviso:", aviso.texto);
  if (novoTexto !== null && novoTexto.trim() !== "") {
    aviso.texto = novoTexto.trim();
    localStorage.setItem("avisos", JSON.stringify(avisos));
    mostrarAvisos();
  }
}
