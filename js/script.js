// Captura o formulário
const formulario = document.getElementById("formContato");

// Evento de envio
formulario.addEventListener("submit", function (event) {

    // Impede o envio real
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // Verifica campos vazios
    if (nome === "" || email === "" || mensagem === "") {
        alert("Preencha todos os campos.");
        return;
    }

    // Validação do e-mail
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regexEmail.test(email)) {
        alert("Digite um e-mail válido.");
        return;
    }

    // Simulação de envio
    alert("Mensagem enviada com sucesso!");

    // Limpa os campos
    formulario.reset();
});

// Botão de tema claro/escuro
const temaBtn = document.getElementById("temaBtn");

temaBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        temaBtn.innerHTML = "☀️ Tema Claro";
    } else {
        temaBtn.innerHTML = "🌙 Tema Escuro";
    }
});

// Realizar a navegação entre seções
const links = document.querySelectorAll('nav a');
const secoes = document.querySelectorAll('section');

links.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const id = this.getAttribute('href').substring(1);

        secoes.forEach(secao => {
            secao.classList.remove('ativa');
        });

        document.getElementById(id).classList.add('ativa');
    });
});