// ----------------------------------------
// PAGAMENTO
// ----------------------------------------

function finalizarPedido() {
    if(!usuarioLogado) {
        mostrarModal('Faça login para finalizar o pedido.', 'alert');
        return;
    }
    
    carrinho = pegarCarrinho();
    if(carrinho.length === 0) {
        mostrarModal('Seu carrinho está vazio!', 'alert');
        return;
    }
    
    var unidade = unidadeAtual || localStorage.getItem('unidadeAtual');
    if(!unidade || !unidades.includes(unidade)) {
        mostrarModal('Selecione uma unidade para retirada no cardápio.', 'alert');
        return;
    }
    
    var totalBruto = totalCarrinho();
    var descontoDisponivel = usuarioLogado.desconto || 0;
    
    var totalFinal = totalBruto;
    var descontoUsado = 0;
    var pontosGanhos = 0;
    
    if(descontoDisponivel > 0) {
        if(descontoDisponivel >= totalBruto) {
            totalFinal = 0;
            descontoUsado = totalBruto;
            usuarioLogado.desconto = 0;
        } else {
            totalFinal = totalBruto - descontoDisponivel;
            descontoUsado = descontoDisponivel;
            usuarioLogado.desconto = 0;
        }
        pontosGanhos = Math.floor(totalFinal * 10);
    } else {
        pontosGanhos = Math.floor(totalBruto * 10);
    }
    
    mostrarResumoPedido(carrinho, totalBruto, descontoUsado, totalFinal, pontosGanhos, function(confirmado) {
        if(!confirmado) return;
        
        if(totalFinal > 0) {
            mostrarPagamento(totalFinal, function(pago) {
                if(!pago) return;
                finalizarPedidoConfirmado(totalFinal, pontosGanhos, descontoUsado, totalBruto, unidade);
            });
        } else {
            finalizarPedidoConfirmado(totalFinal, pontosGanhos, descontoUsado, totalBruto, unidade);
        }
    });
}

function mostrarResumoPedido(itens, totalBruto, descontoUsado, totalFinal, pontosGanhos, callback) {
    var overlay = document.getElementById('modalPedidoOverlay');
    var containerItens = document.getElementById('resumoPedidoItens');
    var containerTotal = document.getElementById('resumoPedidoTotal');
    var ok = document.getElementById('modalPedidoOk');
    var cancelar = document.getElementById('modalPedidoCancelar');
    
    ok.style.display = 'inline-block';
    cancelar.style.display = 'inline-block';
    ok.textContent = 'Confirmar';
    cancelar.textContent = 'Cancelar';
    
    var htmlItens = '';
    for(var i = 0; i < itens.length; i++) {
        var item = itens[i];
        htmlItens += `
            <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #F0F2F5;">
                <span>${item.nome} x${item.quantidade}</span>
                <span style="font-weight:600;color:#0F4C5C;">R$ ${(item.preco * item.quantidade).toFixed(2)}</span>
            </div>
        `;
    }
    containerItens.innerHTML = htmlItens;
    
    var htmlTotal = `
        <div style="font-size:14px;color:#4A5568;margin-bottom:4px;">
            <span>Subtotal:</span>
            <span style="float:right;">R$ ${totalBruto.toFixed(2)}</span>
        </div>
    `;
    
    if(descontoUsado > 0) {
        htmlTotal += `
            <div style="font-size:14px;color:#38A169;margin-bottom:4px;">
                <span>Desconto:</span>
                <span style="float:right;">-R$ ${descontoUsado.toFixed(2)}</span>
            </div>
        `;
    }
    
    htmlTotal += `
        <div style="font-size:20px;font-weight:800;color:#0F4C5C;margin-top:8px;">
            <span>Total:</span>
            <span style="float:right;">R$ ${totalFinal.toFixed(2)}</span>
        </div>
        <div style="font-size:14px;color:#E8A838;margin-top:4px;">
            +${pontosGanhos} pontos
        </div>
    `;
    
    containerTotal.innerHTML = htmlTotal;
    overlay.classList.add('aberto');
    
    ok.onclick = function() {
        overlay.classList.remove('aberto');
        callback(true);
    };
    
    cancelar.onclick = function() {
        overlay.classList.remove('aberto');
        callback(false);
    };
}

function mostrarPagamento(total, callback) {
    var overlay = document.getElementById('modalPagamentoOverlay');
    var totalElement = document.getElementById('pagamentoTotal');
    var btnCartao = document.getElementById('btnPagamentoCartao');
    var btnPix = document.getElementById('btnPagamentoPix');
    
    totalElement.textContent = 'R$ ' + total.toFixed(2);
    overlay.classList.add('aberto');
    
    function fechar(resultado) {
        overlay.classList.remove('aberto');
        callback(resultado);
    }
    
    var novoCartao = btnCartao.cloneNode(true);
    var novoPix = btnPix.cloneNode(true);
    btnCartao.parentNode.replaceChild(novoCartao, btnCartao);
    btnPix.parentNode.replaceChild(novoPix, btnPix);
    
    document.getElementById('btnPagamentoCartao').onclick = function() {
        fechar(true);
    };
    
    document.getElementById('btnPagamentoPix').onclick = function() {
        fechar(true);
    };
}

function finalizarPedidoConfirmado(totalFinal, pontosGanhos, descontoUsado, totalBruto, unidade) {
    var itensPedido = [];
    for(var i = 0; i < carrinho.length; i++) {
        itensPedido.push({
            nome: carrinho[i].nome,
            preco: carrinho[i].preco,
            quantidade: carrinho[i].quantidade
        });
    }
    
    var pedido = {
        id: Date.now(),
        data: new Date().toLocaleString('pt-BR'),
        timestamp: Date.now(),
        itens: itensPedido,
        total: totalFinal,
        pontos: pontosGanhos,
        status: 'Em preparo',
        unidade: unidade,
        descontoUsado: descontoUsado,
        totalBruto: totalBruto
    };
    
    salvarPedido(pedido);
    
    usuarioLogado.pontos = (usuarioLogado.pontos || 0) + pontosGanhos;
    atualizarUsuario(usuarioLogado);
    
    carrinho = [];
    salvarCarrinho();
    atualizarContador();
    
    var modalPagamento = document.getElementById('modalPagamentoOverlay');
    if(modalPagamento) {
        modalPagamento.classList.remove('aberto');
    }
    
    mostrarConfirmacaoPedido(pedido, descontoUsado);
}

function mostrarConfirmacaoPedido(pedido, descontoUsado) {
    var overlay = document.getElementById('modalPedidoOverlay');
    var containerItens = document.getElementById('resumoPedidoItens');
    var containerTotal = document.getElementById('resumoPedidoTotal');
    var ok = document.getElementById('modalPedidoOk');
    var cancelar = document.getElementById('modalPedidoCancelar');
    
    ok.style.display = 'inline-block';
    cancelar.style.display = 'none';
    ok.textContent = 'Ver Pedidos';
    
    var itensTexto = '';
    for(var i = 0; i < pedido.itens.length; i++) {
        if(i > 0) itensTexto += ', ';
        itensTexto += pedido.itens[i].nome + ' x' + pedido.itens[i].quantidade;
    }
    
    containerItens.innerHTML = `
        <div style="text-align:center;padding:10px 0;">
            <div style="font-size:48px;margin-bottom:8px;">✓</div>
            <p style="font-size:16px;font-weight:700;color:#38A169;">Pedido Confirmado!</p>
            <p style="font-size:13px;color:#4A5568;margin-top:4px;">#${pedido.id}</p>
        </div>
        <div style="font-size:14px;color:#4A5568;text-align:center;border-top:1px solid #F0F2F5;padding-top:12px;">
            <p>${itensTexto}</p>
            ${descontoUsado > 0 ? `<p style="color:#38A169;">Desconto: -R$ ${descontoUsado.toFixed(2)}</p>` : ''}
            <p style="font-weight:700;color:#0F4C5C;">Total: R$ ${pedido.total.toFixed(2)}</p>
            <p style="color:#E8A838;">+${pedido.pontos} pontos</p>
        </div>
    `;
    
    containerTotal.innerHTML = '';
    overlay.classList.add('aberto');
    
    ok.onclick = function() {
        overlay.classList.remove('aberto');
        navegar('pedidos');
    };
}

function simularPagamento(total) {
    return new Promise(function(resolve) {
        mostrarPagamento(total, resolve);
    });
}