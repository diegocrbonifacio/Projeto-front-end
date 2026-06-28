// ----------------------------------------
// PEDIDOS
// ----------------------------------------

function pegarPedidos() {
    if(!usuarioLogado) return [];
    var dados = localStorage.getItem('pedidos_' + usuarioLogado.username);
    if(dados) {
        return JSON.parse(dados);
    }
    return [];
}

function salvarPedido(pedido) {
    var pedidos = pegarPedidos();
    pedidos.unshift(pedido);
    localStorage.setItem('pedidos_' + usuarioLogado.username, JSON.stringify(pedidos));
}

function mostrarPedidos() {
    var container = document.getElementById('conteudoPrincipal');
    
    if(!usuarioLogado) {
        container.innerHTML = `
            <h2 class="titulo-pagina">Meus Pedidos</h2>
            <p style="text-align:center;color:#4A5568;padding:40px 0;">Faça login para ver seus pedidos.</p>
        `;
        return;
    }
    
    var pedidos = pegarPedidos();
    var html = `<h2 class="titulo-pagina">Meus Pedidos</h2>`;
    
    if(pedidos.length === 0) {
        html += `<p style="text-align:center;color:#4A5568;padding:20px 0;">Você ainda não fez nenhum pedido.</p>`;
        html += `<button class="btn-primario" onclick="navegar('cardapio')">Fazer primeiro pedido</button>`;
    } else {
        for(var i = 0; i < pedidos.length; i++) {
            var p = pedidos[i];
            var statusClass = '';
            if(p.status === 'Em preparo') statusClass = 'status-preparo';
            else if(p.status === 'Pronto') statusClass = 'status-pronto';
            else statusClass = 'status-retirado';
            
            var itens = '';
            for(var j = 0; j < p.itens.length; j++) {
                if(j > 0) itens += ', ';
                itens += p.itens[j].nome + ' x' + p.itens[j].quantidade;
            }
            
            html += `
                <div class="pedido-card">
                    <div class="header">
                        <strong style="color:#0F4C5C;">Pedido #${p.id}</strong>
                        <span class="status ${statusClass}">${p.status}</span>
                    </div>
                    <div style="font-size:13px;color:#4A5568;">${p.data}</div>
                    <div style="font-size:13px;color:#4A5568;">${p.unidade || 'Não informada'}</div>
                    <div style="font-size:14px;margin:4px 0;">${itens}</div>
            `;
            
            if(p.descontoUsado > 0) {
                html += `<div style="font-size:13px;color:#38A169;">Desconto: -R$ ${p.descontoUsado.toFixed(2)}</div>`;
            }
            
            html += `
                    <div style="font-weight:700;color:#0F4C5C;">Total pago: R$ ${p.total.toFixed(2)}</div>
                    <div style="font-size:13px;color:#E8A838;">+${p.pontos} pontos</div>
                </div>
            `;
        }
    }
    
    container.innerHTML = html;
}