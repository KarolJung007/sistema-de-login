
const loginForm = document.getElementById('loginForm');
const cadastroForm = document.getElementById('cadastroForm');
const linkMudarCadastro = document.getElementById('link-mudar-cadastro');
const linkMudarLogin = document.getElementById('link-mudar-login');

const msgLogin = document.getElementById('mensagem-login');
const msgCadastro = document.getElementById('mensagem-cadastro');


function toggleForms(showFormId, hideFormId) {
    document.getElementById(showFormId).classList.remove('hidden');
    document.getElementById(hideFormId).classList.add('hidden');
    msgLogin.textContent = ''; 
    msgCadastro.textContent = '';
}

linkMudarCadastro.addEventListener('click', (e) => {
    e.preventDefault();
    toggleForms('cadastroForm', 'loginForm');
});

linkMudarLogin.addEventListener('click', (e) => {
    e.preventDefault();
    toggleForms('loginForm', 'cadastroForm');
});


cadastroForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('cadastro-username').value;
    const password = document.getElementById('cadastro-password').value;

    
    if (localStorage.getItem(username)) {
        msgCadastro.textContent = 'Erro: Este usuário já está cadastrado.';
        msgCadastro.className = 'mensagem error';
        return;
    }

    
    localStorage.setItem(username, password);

    msgCadastro.textContent = 'Cadastro realizado com sucesso! Faça o login.';
    msgCadastro.className = 'mensagem success';

   
    document.getElementById('cadastro-username').value = '';
    document.getElementById('cadastro-password').value = '';
    setTimeout(() => {
        toggleForms('loginForm', 'cadastroForm');
    }, 1500);
});



loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    const storedPassword = localStorage.getItem(username);

    if (storedPassword && storedPassword === password) {
        msgLogin.textContent = `Bem-vindo(a), ${username}! Acesso concedido.`;
        msgLogin.className = 'mensagem success';

        setTimeout(() => {
            alert('Redirecionando para o sistema...'); 
            loginForm.reset(); // Limpa o formulário
            msgLogin.textContent = ''; // Limpa a mensagem
        }, 1500);

    } else {
        // Erro: usuário não encontrado ou senha incorreta
        msgLogin.textContent = 'Erro: Usuário ou senha inválidos.';
        msgLogin.className = 'mensagem error';
    }
});