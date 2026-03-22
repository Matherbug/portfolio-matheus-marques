//  Lógica de validação do formulário de contato 
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formContato');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const msg = document.getElementById('mensagem').value.trim();

            // Validação de campos vazios 
            if (!nome || !email || !msg) {
                alert("Erro: Preencha todos os campos.");
                return;
            }

            // Validação de formato de e-mail 
            if (!email.includes("@") || !email.includes(".")) {
                alert("Erro: Insira um e-mail válido.");
                return;
            }

            // Simulação de envio com sucesso 
            alert("Mensagem enviada com sucesso! (Simulação)");
            form.reset();
        });
    }
});
