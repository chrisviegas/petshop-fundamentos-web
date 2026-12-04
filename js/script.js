// script.js
// Funções em JavaScript do site Patas & Amigos (Fase 2).
// Tudo roda no navegador, sem servidor: o site está hospedado no GitHub Pages.

// Espera a página carregar para só então mexer nos elementos.
document.addEventListener("DOMContentLoaded", function () {
  atualizarAnoRodape();
  iniciarSaudacao();
  prepararFormularioCadastro();
  prepararFormularioAgendamento();
});

// Coloca o ano atual no rodapé (função temporal simples).
function atualizarAnoRodape() {
  const ano = document.getElementById("ano");
  if (ano) {
    ano.textContent = new Date().getFullYear();
  }
}

// Mostra uma saudação de acordo com a hora e um relógio que atualiza sozinho.
// É a "função temporal" pedida no enunciado da fase 2.
function iniciarSaudacao() {
  const alvo = document.getElementById("saudacao");
  if (!alvo) return;

  function mostrar() {
    const agora = new Date();
    const hora = agora.getHours();
    let texto;
    if (hora < 12) {
      texto = "Bom dia! Bem-vindo à Patas & Amigos.";
    } else if (hora < 18) {
      texto = "Boa tarde! Bem-vindo à Patas & Amigos.";
    } else {
      texto = "Boa noite! Bem-vindo à Patas & Amigos.";
    }
    // Monta o relógio com dois dígitos em cada parte.
    const z = (n) => String(n).padStart(2, "0");
    const relogio = z(hora) + ":" + z(agora.getMinutes()) + ":" + z(agora.getSeconds());
    alvo.textContent = texto + " Agora são " + relogio + ".";
  }

  mostrar();
  setInterval(mostrar, 1000); // atualiza o relógio a cada segundo
}

// Valida o formulário de cadastro de cliente e pet.
// Em vez de enviar para um servidor, mostra uma mensagem de sucesso na própria página.
function prepararFormularioCadastro() {
  const form = document.getElementById("form-cadastro");
  if (!form) return;

  form.addEventListener("submit", function (evento) {
    evento.preventDefault(); // o site é estático, então tratamos o envio aqui

    // checkValidity usa os atributos required, type=email, etc. do HTML.
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const nome = document.getElementById("nome").value;
    const msg = document.getElementById("cadastro-ok");
    msg.textContent = "Cadastro realizado com sucesso, " + nome + "! Em breve entraremos em contato.";
    msg.style.display = "block";
    form.reset();
  });
}

// Valida o agendamento: serviço, método e uma data que não pode ser no passado.
function prepararFormularioAgendamento() {
  const form = document.getElementById("form-agendamento");
  if (!form) return;

  // Impede escolher um dia que já passou: define a data mínima como hoje.
  const campoData = document.getElementById("data");
  if (campoData) {
    const hoje = new Date();
    const z = (n) => String(n).padStart(2, "0");
    campoData.min = hoje.getFullYear() + "-" + z(hoje.getMonth() + 1) + "-" + z(hoje.getDate());
  }

  form.addEventListener("submit", function (evento) {
    evento.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const servico = document.querySelector('input[name="servico"]:checked').value;
    const metodo = document.querySelector('input[name="metodo"]:checked').value;
    const data = document.getElementById("data").value;
    const hora = document.getElementById("hora").value;

    const msg = document.getElementById("agendamento-ok");
    msg.textContent =
      "Agendamento confirmado: " + servico + " (" + metodo + ") no dia " + data + " às " + hora + ".";
    msg.style.display = "block";
    form.reset();
  });
}
