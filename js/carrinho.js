// ----------------------------------------
// CARRINHO
// ----------------------------------------

var carrinho = [];

function pegarCarrinho() {
    if(!usuarioLogado) return [];
    var dados = localStorage.getItem('carrinho_' + usuarioLogado.username);
    if(dados) {
        return JSON.parse(dados);
    }
    return [];
}

function salvarCarrinho() {
    if(!usuarioLogado) return;
    localStorage.setItem('carrinho_' + usuarioLogado.username, JSON.stringify(carrinho));
}

function addCarrinho(produto) {
    if(!usuarioLogado) {
        mostrarModal('Faça login para adicionar itens ao carrinho.', 'alert');
        return;
    }
    
    var item = carrinho.find(function(i) {
        return i.id === produto.id;
    });
    
    if(item) {
        item.quantidade++;
    } else {
        carrinho.push({ ...produto, quantidade: 1 });
    }
    
    salvarCarrinho();
    atualizarContador();
    mostrarModal(produto.nome + ' adicionado!', 'alert');
}

function removerCarrinho(id) {
    var index = carrinho.findIndex(function(i) {
        return i.id === id;
    });
    
    if(index === -1) return;
    
    if(carrinho[index].quantidade > 1) {
        carrinho[index].quantidade--;
    } else {
        carrinho.splice(index, 1);
    }
    
    salvarCarrinho();
    atualizarContador();
}

function limparCarrinho() {
    carrinho = [];
    salvarCarrinho();
    atualizarContador();
}

function totalCarrinho() {
    var total = 0;
    for(var i = 0; i < carrinho.length; i++) {
        total += carrinho[i].preco * carrinho[i].quantidade;
    }
    return total;
}

function totalItens() {
    var total = 0;
    for(var i = 0; i < carrinho.length; i++) {
        total += carrinho[i].quantidade;
    }
    return total;
}

function atualizarContador() {
    var badge = document.getElementById('contadorCarrinho');
    if(badge) {
        badge.textContent = totalItens();
    }
}