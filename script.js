document.addEventListener('DOMContentLoaded', () => {

    // Função responsável por alternar a visualização das telas
    function navegarPara(idTelaDestino) {
        // Oculta todas as telas removendo a classe 'active'
        const telas = document.querySelectorAll('.screen');
        telas.forEach(tela => {
            tela.classList.remove('active');
        });

        // Torna visível apenas a tela desejada
        const telaDestino = document.getElementById(idTelaDestino);
        if (telaDestino) {
            telaDestino.classList.add('active');
        }
    }

    // 1. Tela Inicial -> Tela Delay (ao clicar no botão Iniciar)
    const btnIniciar = document.getElementById('btn-iniciar');
    if (btnIniciar) {
        btnIniciar.addEventListener('click', () => {
            navegarPara('screen-delay');

            // Aguarda 2 segundos na tela de carregamento (Delay) e vai para o Login
            setTimeout(() => {
                navegarPara('screen-login');
            }, 2000);
        });
    }

    // 2. Tela Login -> Tela Cadastro (ao clicar no botão pequeno 'Cadastrar-se')
    const btnGoCadastro = document.getElementById('btn-go-cadastro');
    if (btnGoCadastro) {
        btnGoCadastro.addEventListener('click', () => {
            navegarPara('screen-cadastro');
        });
    }

    // 3. Processar Login -> Redireciona para a Tela Home
    const formLogin = document.getElementById('form-login');
    if (formLogin) {
        formLogin.addEventListener('submit', (evento) => {
            evento.preventDefault(); // Impede o recarregamento da página
            
            // Navega para o ecrã Home
            navegarPara('screen-home');
            
            // Limpa os campos do formulário
            formLogin.reset(); 
        });
    }

    // 4. Processar Cadastro -> Retorna para a Tela de Login
    const formCadastro = document.getElementById('form-cadastro');
    if (formCadastro) {
        formCadastro.addEventListener('submit', (evento) => {
            evento.preventDefault();
            
            alert('Conta criada com sucesso! Por favor, faça login para continuar.');
            
            // Retorna ao login para autenticação
            navegarPara('screen-login');
            
            // Limpa os campos preenchidos
            formCadastro.reset();
        });
    }

    // 5. Link de Retorno: Cadastro -> Login
    const linkVoltarLogin = document.getElementById('link-voltar-login');
    if (linkVoltarLogin) {
        linkVoltarLogin.addEventListener('click', (evento) => {
            evento.preventDefault();
            navegarPara('screen-login');
        });
    }

});