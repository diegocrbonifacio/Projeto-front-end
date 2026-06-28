// ----------------------------------------
// LOGIN E CADASTRO
// ----------------------------------------

var usuarioLogado = null;

function pegarUsuarios() {
    var dados = localStorage.getItem('users');
    if(dados) {
        return JSON.parse(dados);
    }
    return [];
}

function salvarUsuarios(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function entrar(username, password) {
    var users = pegarUsuarios();
    var user = users.find(function(u) {
        return u.username === username && u.password === password;
    });
    
    if(user) {
        sessionStorage.setItem('loggedInUser', username);
        usuarioLogado = user;
        atualizarUI();
        carrinho = pegarCarrinho();
        atualizarContador();
        return true;
    }
    return false;
}

function sair() {
    sessionStorage.removeItem('loggedInUser');
    usuarioLogado = null;
    carrinho = [];
    atualizarUI();
    atualizarContador();
    navegar('inicio');
}

function criarConta(dados) {
    var users = pegarUsuarios();
    var existe = users.find(function(u) {
        return u.username === dados.username;
    });
    
    if(existe) {
        return { erro: 'Nome de usuário já existe!' };
    }
    
    users.push(dados);
    salvarUsuarios(users);
    sessionStorage.setItem('loggedInUser', dados.username);
    usuarioLogado = dados;
    atualizarUI();
    return { sucesso: true };
}

function pegarUsuarioLogado() {
    return usuarioLogado;
}

function atualizarUsuario(dados) {
    var users = pegarUsuarios();
    var index = users.findIndex(function(u) {
        return u.username === usuarioLogado.username;
    });
    
    if(index !== -1) {
        users[index] = { ...users[index], ...dados };
        salvarUsuarios(users);
        usuarioLogado = users[index];
    }
}

function atualizarUI() {
    var btn = document.getElementById('btnLogin');
    if(!btn) return;
    
    if(usuarioLogado) {
        btn.innerHTML = '<i class="fa-solid fa-user"></i> ' + usuarioLogado.nome;
        btn.classList.add('logado');
        btn.onclick = function() { navegar('conta'); };
    } else {
        btn.innerHTML = '<i class="fa-solid fa-user"></i> Entrar';
        btn.classList.remove('logado');
        btn.onclick = function() { navegar('login'); };
    }
}

function pegarDesconto() {
    if(!usuarioLogado) return 0;
    return usuarioLogado.desconto || 0;
}