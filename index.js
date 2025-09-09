// Funcionalidade do cabeçalho transparente
window.addEventListener('scroll', function() {
    const cabecalho = document.getElementById('cabecalho');
    if (window.scrollY > 100) {
        cabecalho.classList.add('rolado');
    } else {
        cabecalho.classList.remove('rolado');
    }
});

// Funcionalidade do menu mobile
const botaoMenuMobile = document.getElementById('botao-menu-mobile');
const menuPrincipal = document.querySelector('.menu-principal');

if (botaoMenuMobile) {
    botaoMenuMobile.addEventListener('click', function() {
        menuPrincipal.classList.toggle('ativo');
        botaoMenuMobile.classList.toggle('ativo');
    });
}

// Smooth scroll para links de navegação
document.querySelectorAll('.link-navegacao').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Animação de entrada para produtos
const observador = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.produto').forEach(produto => {
    produto.style.opacity = '0';
    produto.style.transform = 'translateY(20px)';
    produto.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observador.observe(produto);
});