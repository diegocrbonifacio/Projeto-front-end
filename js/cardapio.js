// ----------------------------------------
// CARDAPIO
// ----------------------------------------

var unidadeAtual = '';

function mostrarCardapio() {
    var container = document.getElementById('conteudoPrincipal');
    
    var html = `
        <h2 class="titulo-pagina">Cardápio</h2>
        
        <div class="seletor-unidade">
            <label>Escolha a unidade:</label>
            <select id="selectUnidade" onchange="mudarUnidade(this.value)">
                <option value="">Selecione...</option>
    `;
    
    for(var i = 0; i < unidades.length; i++) {
        html += `<option value="${unidades[i]}">${unidades[i]}</option>`;
    }
    
    html += `
            </select>
        </div>
        
        <div id="gridProdutos" class="grid-cards">
            <p style="color:#4A5568;grid-column:1/-1;text-align:center;">Selecione uma unidade para ver o cardápio.</p>
        </div>
    `;
    
    container.innerHTML = html;
    
    var salva = localStorage.getItem('unidadeAtual');
    if(salva && unidades.includes(salva)) {
        document.getElementById('selectUnidade').value = salva;
        mudarUnidade(salva);
    }
}

function mudarUnidade(unidade) {
    unidadeAtual = unidade;
    localStorage.setItem('unidadeAtual', unidade);
    
    var grid = document.getElementById('gridProdutos');
    if(!unidade || !cardapioPorUnidade[unidade]) {
        grid.innerHTML = '<p style="color:#4A5568;grid-column:1/-1;text-align:center;">Selecione uma unidade para ver o cardápio.</p>';
        return;
    }
    
    var produtosUnidade = cardapioPorUnidade[unidade];
    var html = '';
    
    for(var i = 0; i < produtosUnidade.length; i++) {
        var p = produtosUnidade[i];
        html += `
            <div class="card">
                <img src="${p.imagem}" alt="${p.nome}">
                <h3>${p.nome}</h3>
                <p class="desc">${p.descricao}</p>
                <p class="preco">R$ ${p.preco.toFixed(2)}</p>
                <button class="btn-add-card" onclick="addCarrinho({id:${p.id},nome:'${p.nome}',preco:${p.preco},imagem:'${p.imagem}'})">+</button>
            </div>
        `;
    }
    
    grid.innerHTML = html;
}

function pegarUnidadeAtual() {
    return unidadeAtual;
}