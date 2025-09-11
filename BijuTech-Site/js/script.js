document.addEventListener("DOMContentLoaded", function() {
    fetch("cabecalho.html")
        .then(response => response.text())
        .then(data => {
            document.getElementById("cabecalho").innerHTML = data;

    fetch("rodape.html")
        .then(response => response.text())
        .then(data => {
            document.getElementById("rodape").innerHTML = data;
            // se quiser adicionar algum evento no rodapé, faça aqui
        })
        .catch(error => console.error("Erro ao carregar o rodapé:", error));

            // Agora os elementos já existem, então podemos registrar os eventos
            let formBuscar = document.querySelector('.form-buscar');
            let carrinho = document.querySelector('.carrinho');
            let formLogin = document.querySelector('.form-login');
            let menuNav = document.querySelector('.menu-nav');

            document.querySelector('#btn-buscar').onclick = () => {
                formBuscar.classList.toggle('active');
                carrinho.classList.remove('active');
                formLogin.classList.remove('active');
                menuNav.classList.remove('active');
            };

            document.querySelector('#btn-carrinho').onclick = () => {
                carrinho.classList.toggle('active');
                formBuscar.classList.remove('active');
                formLogin.classList.remove('active');
                menuNav.classList.remove('active');
            };

            document.querySelector('#btn-login').onclick = () => {
                formLogin.classList.toggle('active');
                formBuscar.classList.remove('active');
                carrinho.classList.remove('active');
                menuNav.classList.remove('active');
            };

            document.querySelector('#btn-menu').onclick = () => {
                menuNav.classList.toggle('active');
                formBuscar.classList.remove('active');
                carrinho.classList.remove('active');
                formLogin.classList.remove('active');
            };

            window.onscroll = () => {
                formBuscar.classList.remove('active');
                carrinho.classList.remove('active');
                formLogin.classList.remove('active');
                menuNav.classList.remove('active');
            };
        })
        .catch(error => console.error("Erro ao carregar o header:", error));
});
