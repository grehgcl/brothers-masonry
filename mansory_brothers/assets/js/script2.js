// Função para abrir/fechar o menu em mobile
function toggleMenu() {
    const navLinks = document.getElementById("nav-links");
    navLinks.classList.toggle("show");
}

// Fecha o menu automaticamente quando um link é clicado (em mobile)
document.querySelectorAll("#nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        const navLinks = document.getElementById("nav-links");
        if (navLinks.classList.contains("show")) {
            navLinks.classList.remove("show");
        }
    });
});
