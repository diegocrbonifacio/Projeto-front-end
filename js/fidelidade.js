// ----------------------------------------
// FIDELIDADE
// ----------------------------------------

function resgatarRecompensa(pontosCusto, descontoValor) {
    if(!usuarioLogado) {
        mostrarModal('Faça login para resgatar recompensas.', 'alert');
        return;
    }
    
    if(usuarioLogado.pontos < pontosCusto) {
        mostrarModal('Você tem ' + usuarioLogado.pontos + ' pontos. Precisa de ' + pontosCusto + ' pontos para este desconto.', 'alert');
        return;
    }
    
    if(usuarioLogado.desconto > 0) {
        mostrarModal('Você já tem um desconto de R$ ' + usuarioLogado.desconto.toFixed(2) + ' ativo. Use-o antes de resgatar outro.', 'alert');
        return;
    }
    
    mostrarModalConfirmacao(
        'Trocar ' + pontosCusto + ' pontos por R$ ' + descontoValor.toFixed(2) + ' de desconto?\n\n' +
        'Você ficará com ' + (usuarioLogado.pontos - pontosCusto) + ' pontos restantes.',
        function(confirmado) {
            if(!confirmado) return;
            
            usuarioLogado.pontos -= pontosCusto;
            usuarioLogado.desconto = descontoValor;
            atualizarUsuario(usuarioLogado);
            
            mostrarModal('Desconto de R$ ' + descontoValor.toFixed(2) + ' resgatado com sucesso!\n\nUse-o no seu próximo pedido.', 'alert');
            mostrarFidelidade();
        }
    );
}

function removerDesconto() {
    if(!usuarioLogado || !usuarioLogado.desconto) return;
    
    mostrarModalConfirmacao(
        'Remover desconto de R$ ' + usuarioLogado.desconto.toFixed(2) + '? Os pontos NÃO serão reembolsados.',
        function(confirmado) {
            if(confirmado) {
                usuarioLogado.desconto = 0;
                atualizarUsuario(usuarioLogado);
                mostrarFidelidade();
                mostrarModal('Desconto removido.', 'alert');
            }
        }
    );
}

function mostrarFidelidade() {
    var container = document.getElementById('conteudoPrincipal');
    
    if(!usuarioLogado) {
        container.innerHTML = `
            <h2 class="titulo-pagina">Fidelidade</h2>
            <p style="text-align:center;color:#4A5568;padding:40px 0;">Faça login para ver seus pontos.</p>
        `;
        return;
    }
    
    var pontos = usuarioLogado.pontos || 0;
    var desconto = usuarioLogado.desconto || 0;
    
    var html = `
        <h2 class="titulo-pagina">Fidelidade</h2>
        
        <div style="background:white;border-radius:16px;padding:24px;box-shadow:0 8px 30px rgba(15,76,92,0.12);text-align:center;margin-bottom:24px;">
            <div style="font-size:14px;color:#4A5568;">Seus pontos</div>
            <div style="font-size:48px;font-weight:800;color:#E8A838;">${pontos}</div>
            <div style="font-size:14px;color:#4A5568;">
                Desconto disponível: <strong style="color:${desconto > 0 ? '#38A169' : '#4A5568'};">${desconto > 0 ? 'R$ ' + desconto.toFixed(2) : 'Nenhum'}</strong>
            </div>
    `;
    
    if(desconto > 0) {
        html += `<div style="margin-top:8px;"><button class="btn-secundario" style="display:inline-block;padding:4px 16px;margin:0;" onclick="removerDesconto()">Remover desconto</button></div>`;
    }
    
    html += `
            <div style="font-size:12px;color:#4A5568;margin-top:8px;">Cada R$1,00 gasto = 10 pontos | 50 pontos = R$5,00 de desconto</div>
        </div>
        
        <h3 style="font-size:18px;color:#0F4C5C;margin-bottom:16px;">Recompensas disponíveis</h3>
        <div class="grid-recompensas">
    `;
    
    for(var i = 0; i < recompensas.length; i++) {
        var r = recompensas[i];
        html += `
            <div class="card-recompensa">
                <div class="pontos">${r.pontos}</div>
                <div style="font-size:13px;color:#4A5568;">pontos</div>
                <div class="desconto">R$ ${r.desconto.toFixed(2)}</div>
                <button class="btn-resgatar" onclick="resgatarRecompensa(${r.pontos}, ${r.desconto})" 
                    ${pontos < r.pontos ? 'disabled' : ''}>
                    ${pontos < r.pontos ? 'Faltam ' + (r.pontos - pontos) + ' pts' : 'Resgatar'}
                </button>
            </div>
        `;
    }
    
    html += `</div>`;
    container.innerHTML = html;
}