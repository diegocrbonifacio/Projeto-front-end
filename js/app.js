// ----------------------------------------
// MODAL
// ----------------------------------------

function mostrarModal(mensagem, tipo) {
    return new Promise(function(resolve) {
        var overlay = document.getElementById('modalOverlay');
        var texto = document.getElementById('modalTexto');
        var ok = document.getElementById('modalOk');
        var cancelar = document.getElementById('modalCancelar');
        
        texto.textContent = mensagem;
        
        if(tipo === 'alert' || !tipo) {
            cancelar.style.display = 'none';
            ok.textContent = 'OK';
        } else if(tipo === 'confirm') {
            cancelar.style.display = 'inline-block';
            ok.textContent = 'Sim';
            cancelar.textContent = 'Cancelar';
        }
        
        overlay.classList.add('aberto');
        
        function fechar(resultado) {
            overlay.classList.remove('aberto');
            resolve(resultado);
        }
        
        ok.onclick = function() { fechar(true); };
        cancelar.onclick = function() { fechar(false); };
    });
}

// ----------------------------------------
// MODAL DE CONFIRMACAO (com callback)
// ----------------------------------------

function mostrarModalConfirmacao(mensagem, callback) {
    var overlay = document.getElementById('modalOverlay');
    var texto = document.getElementById('modalTexto');
    var ok = document.getElementById('modalOk');
    var cancelar = document.getElementById('modalCancelar');
    
    texto.textContent = mensagem;
    cancelar.style.display = 'inline-block';
    ok.textContent = 'Sim';
    cancelar.textContent = 'Cancelar';
    
    overlay.classList.add('aberto');
    
    function fechar(resultado) {
        overlay.classList.remove('aberto');
        callback(resultado);
    }
    
    ok.onclick = function() { fechar(true); };
    cancelar.onclick = function() { fechar(false); };
}

// ----------------------------------------
// NAVEGACAO
// ----------------------------------------

function navegar(pagina) {
    var links = document.querySelectorAll('.nav-principal a');
    for(var i = 0; i < links.length; i++) {
        links[i].classList.remove('ativo');
    }
    
    var mapa = {
        'inicio': 'nav-inicio',
        'cardapio': 'nav-cardapio',
        'pedidos': 'nav-pedidos',
        'fidelidade': 'nav-fidelidade',
        'privacidade': 'nav-privacidade',
        'conta': 'nav-conta'
    };
    
    if(mapa[pagina]) {
        document.getElementById(mapa[pagina]).classList.add('ativo');
    }
    
    switch(pagina) {
        case 'inicio': mostrarInicio(); break;
        case 'cardapio': mostrarCardapio(); break;
        case 'carrinho': mostrarCarrinho(); break;
        case 'pedidos': mostrarPedidos(); break;
        case 'fidelidade': mostrarFidelidade(); break;
        case 'privacidade': mostrarPrivacidade(); break;
        case 'conta': mostrarConta(); break;
        case 'login': mostrarLogin(); break;
        default: mostrarInicio();
    }
}

// ----------------------------------------
// INICIO
// ----------------------------------------

function mostrarInicio() {
    var container = document.getElementById('conteudoPrincipal');
    var pontos = usuarioLogado ? (usuarioLogado.pontos || 0) : 0;
    var desconto = usuarioLogado ? (usuarioLogado.desconto || 0) : 0;
    
    var html = `
        <div class="hero">
            <div class="banner-container">
                <img src="midias/banner.webp" alt="Raízes do Nordeste" class="banner-img">
                <div class="banner-overlay">
                    <h2>Raízes do Nordeste</h2>
                    <p>Sabor, tradição e acolhimento em cada detalhe!</p>
    `;
    
    if(usuarioLogado) {
        html += `
                    <div class="banner-pontos">
                        ${pontos} pontos | ${desconto > 0 ? 'R$ '+desconto.toFixed(2)+' de desconto' : 'Nenhum desconto'}
                    </div>
        `;
    }
    
    html += `
                    <button class="btn-hero" onclick="navegar('cardapio')">Ver Cardápio →</button>
                </div>
            </div>
        </div>
        
        <h3 class="titulo-pagina" style="font-size:20px; margin-top: 24px;">Promoções</h3>
        <div class="grid-cards">
    `;
    
    for(var i = 0; i < promocoes.length; i++) {
        var p = promocoes[i];
        html += `
            <div class="card" style="border: 2px solid #E8A838;">
                <img src="${p.imagem}" alt="${p.nome}">
                <h3>${p.nome}</h3>
                <p class="desc">${p.descricao}</p>
                <p class="preco">R$ ${p.preco.toFixed(2)}</p>
                <span class="tag-promo">OFERTA</span>
            </div>
        `;
    }
    
    html += `
        </div>
        
        <h3 class="titulo-pagina" style="font-size:20px;margin-top:24px;">Destaques</h3>
        <div class="grid-cards">
    `;
    
    for(var j = 0; j < 4; j++) {
        var prod = produtos[j];
        html += `
            <div class="card">
                <img src="${prod.imagem}" alt="${prod.nome}">
                <h3>${prod.nome}</h3>
                <p class="desc">${prod.descricao}</p>
                <p class="preco">R$ ${prod.preco.toFixed(2)}</p>
                <button class="btn-add-card" onclick="addCarrinho({id:${prod.id},nome:'${prod.nome}',preco:${prod.preco},imagem:'${prod.imagem}'})">+</button>
            </div>
        `;
    }
    
    html += `</div>`;
    container.innerHTML = html;
}

// ----------------------------------------
// CARRINHO (PAGINA)
// ----------------------------------------

function mostrarCarrinho() {
    carrinho = pegarCarrinho();
    var container = document.getElementById('conteudoPrincipal');
    var desconto = pegarDesconto();
    
    var html = `<h2 class="titulo-pagina">Carrinho</h2>`;
    
    if(carrinho.length === 0) {
        html += `<p style="text-align:center;color:#4A5568;padding:40px 0;">Seu carrinho está vazio.</p>`;
        html += `<button class="btn-primario" onclick="navegar('cardapio')">Ver cardápio</button>`;
    } else {
        for(var i = 0; i < carrinho.length; i++) {
            var item = carrinho[i];
            html += `
                <div class="item-carrinho">
                    <img src="${item.imagem}" alt="${item.nome}">
                    <div class="info">
                        <strong>${item.nome}</strong>
                        <div class="qtd">
                            <button onclick="removerCarrinho(${item.id});mostrarCarrinho();">−</button>
                            <span>${item.quantidade}</span>
                            <button onclick="addCarrinho({id:${item.id},nome:'${item.nome}',preco:${item.preco},imagem:'${item.imagem}'});mostrarCarrinho();">+</button>
                        </div>
                    </div>
                    <span style="font-weight:700;color:#0F4C5C;">R$ ${(item.preco * item.quantidade).toFixed(2)}</span>
                </div>
            `;
        }
        
        var totalBruto = totalCarrinho();
        var totalFinal = desconto > 0 && desconto < totalBruto ? totalBruto - desconto : totalBruto;
        var descontoAplicado = desconto > 0 && desconto < totalBruto ? desconto : 0;
        
        html += `
            <div class="resumo-carrinho">
                <div style="font-size:14px;color:#4A5568;">Subtotal: R$ ${totalBruto.toFixed(2)}</div>
        `;
        
        if(descontoAplicado > 0) {
            html += `<div style="font-size:14px;color:#38A169;">Desconto aplicado: -R$ ${descontoAplicado.toFixed(2)}</div>`;
        }
        
        html += `
                <div class="total">Total: R$ ${totalFinal.toFixed(2)}</div>
                <div style="color:#4A5568;font-size:14px;">Você ganhará ${Math.floor(totalFinal * 10)} pontos</div>
        `;
        
        if(desconto > 0 && desconto >= totalBruto) {
            html += `<div style="color:#38A169;font-weight:700;">Pedido GRÁTIS com seu desconto!</div>`;
        }
        
        if(desconto > 0) {
            html += `<div style="font-size:12px;color:#4A5568;">Desconto disponível: R$ ${desconto.toFixed(2)}</div>`;
        }
        
        html += `
            </div>
            <button class="btn-primario" onclick="finalizarPedido()">Finalizar Pedido</button>
            <button class="btn-secundario" onclick="limparCarrinho();mostrarCarrinho();">Limpar Carrinho</button>
        `;
    }
    
    container.innerHTML = html;
}

// ----------------------------------------
// CONTA
// ----------------------------------------

function mostrarConta() {
    var container = document.getElementById('conteudoPrincipal');
    
    if(!usuarioLogado) {
        container.innerHTML = `
            <h2 class="titulo-pagina">Minha Conta</h2>
            <div class="card-conta">
                <p style="text-align:center;padding:20px 0;">Você não está logado.</p>
                <button class="btn-primario" onclick="navegar('login')">Fazer login</button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `
        <h2 class="titulo-pagina">Minha Conta</h2>
        <div class="card-conta">
            <div class="linha"><span class="label">Nome</span><span class="valor">${usuarioLogado.nome}</span></div>
            <div class="linha"><span class="label">Usuário</span><span class="valor">@${usuarioLogado.username}</span></div>
            <div class="linha"><span class="label">E-mail</span><span class="valor">${usuarioLogado.email || 'Não informado'}</span></div>
            <div class="linha"><span class="label">Telefone</span><span class="valor">${usuarioLogado.telefone || 'Não informado'}</span></div>
            <div class="linha"><span class="label">Pontos</span><span class="valor" style="color:#E8A838;">${usuarioLogado.pontos || 0}</span></div>
            <div class="linha"><span class="label">Desconto</span><span class="valor" style="color:${usuarioLogado.desconto > 0 ? '#38A169' : '#4A5568'};">${usuarioLogado.desconto > 0 ? 'R$ ' + usuarioLogado.desconto.toFixed(2) : 'Nenhum'}</span></div>
            <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap;">
                <button class="btn-primario" style="flex:1;min-width:120px;" onclick="sair()">Sair</button>
                <button class="btn-secundario" style="flex:1;min-width:120px;margin:0;" onclick="limparDados()">Limpar dados</button>
            </div>
        </div>
    `;
}

function limparDados() {
    mostrarModalConfirmacao(
        'Atenção: Isso limpará TODOS os dados do navegador. Deseja continuar?',
        function(confirmado) {
            if(confirmado) {
                localStorage.clear();
                sessionStorage.clear();
                usuarioLogado = null;
                location.reload();
            }
        }
    );
}

// ----------------------------------------
// LOGIN
// ----------------------------------------

function mostrarLogin() {
    var container = document.getElementById('conteudoPrincipal');
    container.innerHTML = `
        <div class="caixa-login">
            <div class="abas-login">
                <button class="ativo" onclick="toggleAba('entrar')">Entrar</button>
                <button onclick="toggleAba('cadastrar')">Criar conta</button>
            </div>
            
            <form class="form-login ativo" id="formLogin" onsubmit="event.preventDefault(); fazerLogin();">
                <input type="text" id="loginUser" placeholder="Nome de usuário" required>
                <input type="password" id="loginSenha" placeholder="Senha" required>
                <p id="erroLogin" style="color:#E53E3E;font-size:13px;"></p>
                <button type="submit">Entrar</button>
            </form>
            
            <form class="form-login" id="formCadastro" onsubmit="event.preventDefault(); fazerCadastro();">
                <input type="text" id="cadNome" placeholder="Nome completo" required>
                <input type="text" id="cadUser" placeholder="Nome de usuário" required>
                <input type="email" id="cadEmail" placeholder="E-mail (opcional)">
                <input type="tel" id="cadTelefone" placeholder="Telefone (opcional)">
                <input type="password" id="cadSenha" placeholder="Senha" required>
                <input type="password" id="cadSenha2" placeholder="Confirme a senha" required>
                <div class="checkbox-lgpd">
                    <input type="checkbox" id="cadLgpd" required>
                    <label>Concordo com a <a href="#" onclick="navegar('privacidade')">Política de Privacidade</a></label>
                </div>
                <p id="erroCadastro" style="color:#E53E3E;font-size:13px;"></p>
                <button type="submit">Criar conta</button>
            </form>
        </div>
    `;
}

function toggleAba(aba) {
    var botoes = document.querySelectorAll('.abas-login button');
    var forms = document.querySelectorAll('.form-login');
    
    for(var i = 0; i < botoes.length; i++) {
        botoes[i].classList.remove('ativo');
    }
    for(var j = 0; j < forms.length; j++) {
        forms[j].classList.remove('ativo');
    }
    
    if(aba === 'entrar') {
        botoes[0].classList.add('ativo');
        document.getElementById('formLogin').classList.add('ativo');
    } else {
        botoes[1].classList.add('ativo');
        document.getElementById('formCadastro').classList.add('ativo');
    }
}

function fazerLogin() {
    var user = document.getElementById('loginUser').value.trim();
    var senha = document.getElementById('loginSenha').value;
    var erro = document.getElementById('erroLogin');
    
    if(entrar(user, senha)) {
        navegar('inicio');
    } else {
        erro.textContent = 'Usuário ou senha inválidos!';
    }
}

function fazerCadastro() {
    var nome = document.getElementById('cadNome').value.trim();
    var user = document.getElementById('cadUser').value.trim();
    var email = document.getElementById('cadEmail').value.trim();
    var telefone = document.getElementById('cadTelefone').value.trim();
    var senha = document.getElementById('cadSenha').value;
    var senha2 = document.getElementById('cadSenha2').value;
    var lgpd = document.getElementById('cadLgpd').checked;
    var erro = document.getElementById('erroCadastro');
    
    if(!nome || !user || !senha) {
        erro.textContent = 'Preencha os campos obrigatórios!';
        return;
    }
    if(senha !== senha2) {
        erro.textContent = 'As senhas não coincidem!';
        return;
    }
    if(!lgpd) {
        erro.textContent = 'Você precisa concordar com a Política de Privacidade.';
        return;
    }
    
    var resultado = criarConta({
        nome: nome,
        username: user,
        email: email,
        telefone: telefone,
        password: senha,
        pontos: 0,
        desconto: 0
    });
    
    if(resultado.erro) {
        erro.textContent = resultado.erro;
    } else {
        mostrarModal('Cadastro realizado com sucesso!', 'alert');
        navegar('inicio');
    }
}

// ----------------------------------------
// FECHA MODAIS CLICANDO FORA
// ----------------------------------------

document.addEventListener('DOMContentLoaded', function() {
    var modal = document.getElementById('modalOverlay');
    if(modal) {
        modal.addEventListener('click', function(e) {
            if(e.target === this) {
                this.classList.remove('aberto');
            }
        });
    }
    
    var modalPedido = document.getElementById('modalPedidoOverlay');
    if(modalPedido) {
        modalPedido.addEventListener('click', function(e) {
            if(e.target === this) {
                this.classList.remove('aberto');
            }
        });
    }
    
    var modalPagamento = document.getElementById('modalPagamentoOverlay');
    if(modalPagamento) {
        modalPagamento.addEventListener('click', function(e) {
            if(e.target === this) {
                this.classList.remove('aberto');
            }
        });
    }
});

// ----------------------------------------
// INICIALIZACAO
// ----------------------------------------

document.addEventListener('DOMContentLoaded', function() {
    var userSalvo = sessionStorage.getItem('loggedInUser');
    if(userSalvo) {
        var users = pegarUsuarios();
        usuarioLogado = users.find(function(u) {
            return u.username === userSalvo;
        }) || null;
    }
    
    atualizarUI();
    
    if(lgpdAceito) {
        document.querySelector('.footer-lgpd').style.display = 'none';
    }
    
    carrinho = pegarCarrinho();
    atualizarContador();
    
    mostrarInicio();
});