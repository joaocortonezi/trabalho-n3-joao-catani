// Abre e fecha o menu no mobile
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", function () {
  menu.classList.toggle("aberto");
  menuToggle.classList.toggle("ativo");
});

// Fecha o menu ao clicar em um link
menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("aberto");
    menuToggle.classList.remove("ativo");
  });
});

// Busca o endereço quando o cliente sai do campo de CEP
document.getElementById("cep").addEventListener("blur", function () {
  const cep = this.value.replace(/\D/g, "");
  const info = document.getElementById("cepInfo");
  const cidade = document.getElementById("cidade");
  const endereco = document.getElementById("endereco");

  if (cep.length !== 8) {
    info.textContent = "";
    return;
  }

  info.textContent = "Buscando endereço...";

  fetch("https://brasilapi.com.br/api/cep/v2/" + cep)
    .then(res => {
      if (!res.ok) throw new Error("CEP não encontrado");
      return res.json();
    })
    .then(dados => {
      cidade.value = dados.city + " - " + dados.state;
      endereco.value = (dados.neighborhood || "") + ", " + (dados.street || "");
      info.textContent = "Endereço encontrado!";
    })
    .catch(() => {
      info.textContent = "CEP não encontrado.";
      cidade.value = "";
      endereco.value = "";
    });
});

// Identifica a região a partir do DDD do telefone
document.getElementById("telefone").addEventListener("blur", function () {
  const ddd = this.value.replace(/\D/g, "").substring(0, 2);
  const info = document.getElementById("dddInfo");

  if (ddd.length !== 2) {
    info.textContent = "";
    return;
  }

  fetch("https://brasilapi.com.br/api/ddd/v1/" + ddd)
    .then(res => {
      if (!res.ok) throw new Error("DDD não encontrado");
      return res.json();
    })
    .then(dados => {
      info.textContent = "Região: " + dados.state;
    })
    .catch(() => {
      info.textContent = "DDD não reconhecido.";
    });
});

// Preenche o nome da empresa a partir do CNPJ
document.getElementById("cnpj").addEventListener("blur", function () {
  const cnpj = this.value.replace(/\D/g, "");
  const info = document.getElementById("cnpjInfo");
  const empresa = document.getElementById("empresa");

  if (cnpj.length === 0) {
    info.textContent = "";
    return;
  }

  if (cnpj.length !== 14) {
    info.textContent = "CNPJ deve ter 14 números.";
    return;
  }

  info.textContent = "Buscando empresa...";

  fetch("https://brasilapi.com.br/api/cnpj/v1/" + cnpj)
    .then(res => {
      if (!res.ok) throw new Error("CNPJ não encontrado");
      return res.json();
    })
    .then(dados => {
      empresa.value = dados.nome_fantasia || dados.razao_social;
      info.textContent = "Empresa encontrada!";
    })
    .catch(() => {
      info.textContent = "CNPJ não encontrado.";
      empresa.value = "";
    });
});

// Mensagem de confirmação ao enviar o formulário
function enviarFormulario(event) {
  event.preventDefault();
  const nome = document.getElementById("nome").value;
  const feedback = document.getElementById("formFeedback");

  feedback.textContent =
    "Obrigado, " + (nome || "cliente") + "! Recebi seu pedido e entro em contato em breve.";

  event.target.reset();
}
