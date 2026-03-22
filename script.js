// COMENTÁRIO OBRIGATÓRIO: Lógica de validação do formulário de contato (Requisito 5)
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formContato');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const msg = document.getElementById('mensagem').value.trim();

            // Validação de campos vazios [cite: 59]
            if (!nome || !email || !msg) {
                alert("Erro: Preencha todos os campos.");
                return;
            }

            // Validação de formato de e-mail [cite: 60]
            if (!email.includes("@") || !email.includes(".")) {
                alert("Erro: Insira um e-mail válido.");
                return;
            }

            // Simulação de envio com sucesso [cite: 61]
            alert("Mensagem enviada com sucesso! (Simulação)");
            form.reset();
        });
    }
});