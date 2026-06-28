// ----------------------------------------
// LGPD - PRIVACIDADE
// ----------------------------------------

var lgpdAceito = localStorage.getItem('lgpd_aceito') === 'true';

function aceitarLGPD() {
    lgpdAceito = true;
    localStorage.setItem('lgpd_aceito', 'true');
    document.querySelector('.footer-lgpd').style.display = 'none';
}

function mostrarPrivacidade() {
    var container = document.getElementById('conteudoPrincipal');
    container.innerHTML = `
        <h2 class="titulo-pagina">Privacidade e Termos</h2>
        
        <div class="abas-privacidade">
            <button class="ativo" onclick="trocarAbaPrivacidade('politica')">Política de Privacidade</button>
            <button onclick="trocarAbaPrivacidade('termos')">Termos de Uso</button>
        </div>
        
        <div id="conteudoPolitica" class="conteudo-privacidade ativo">
            <div style="background:white;border-radius:16px;padding:24px;box-shadow:0 8px 30px rgba(15,76,92,0.12);line-height:1.8;">
                <h3 style="color:#0F4C5C;">1. Nossa promessa</h3>
                <p>Levamos sua privacidade a sério. Respeitamos a <strong>LGPD</strong> (Lei Geral de Proteção de Dados).</p>
                
                <h3 style="color:#0F4C5C;margin-top:20px;">2. Quais dados coletamos</h3>
                <ul style="padding-left:20px;">
                    <li><strong>Nome, usuário e senha</strong>: para acesso à conta</li>
                    <li><strong>E-mail e telefone</strong> (opcional): para novidades e promoções</li>
                    <li><strong>Histórico de pedidos e pontos</strong>: para o programa de fidelidade</li>
                </ul>
                <p><strong>Não coletamos dados bancários, documentos ou informações sensíveis.</strong></p>
                
                <h3 style="color:#0F4C5C;margin-top:20px;">3. Como armazenamos</h3>
                <p>Tudo fica no <strong>localStorage do seu navegador</strong>. Nenhum dado é enviado para servidores externos.</p>
                <p>Isso significa que seus dados estão seguros e só você tem acesso a eles.</p>
                
                <h3 style="color:#0F4C5C;margin-top:20px;">4. Seus direitos</h3>
                <ul style="padding-left:20px;">
                    <li><strong>Acessar</strong>: veja todos os seus dados na página Conta</li>
                    <li><strong>Corrigir</strong>: atualize suas informações a qualquer momento</li>
                    <li><strong>Excluir</strong>: use o botão "Limpar dados" na página Conta</li>
                </ul>
                
                <h3 style="color:#0F4C5C;margin-top:20px;">5. Cookies</h3>
                <p>Usamos apenas o localStorage para salvar suas preferências. Não usamos cookies de rastreamento.</p>
                
                <h3 style="color:#0F4C5C;margin-top:20px;">6. Contato</h3>
                <p>Dúvidas sobre privacidade? Fale conosco pelo e-mail: <strong>privacidade@raizesdonordeste.com</strong></p>
            </div>
        </div>
        
        <div id="conteudoTermos" class="conteudo-privacidade">
            <div style="background:white;border-radius:16px;padding:24px;box-shadow:0 8px 30px rgba(15,76,92,0.12);line-height:1.8;">
                <h3 style="color:#0F4C5C;">1. Sobre o site</h3>
                <p>O <strong>Raízes do Nordeste</strong> é um projeto acadêmico que simula uma rede de lanchonetes nordestinas.</p>
                <p>Não realizamos vendas reais - é apenas uma demonstração de funcionalidades.</p>
                
                <h3 style="color:#0F4C5C;margin-top:20px;">2. Cadastro e conta</h3>
                <ul style="padding-left:20px;">
                    <li>Ao criar uma conta, você concorda com esta Política de Privacidade</li>
                    <li>Você é responsável pela segurança da sua senha</li>
                    <li>Seus dados são armazenados apenas no seu navegador</li>
                </ul>
                
                <h3 style="color:#0F4C5C;margin-top:20px;">3. Pedidos</h3>
                <ul style="padding-left:20px;">
                    <li>Pedidos são feitos online com <strong>retirada presencial</strong> na unidade escolhida</li>
                    <li>O pagamento é <strong>simulado</strong> - não há transações financeiras reais</li>
                    <li>O status do pedido é atualizado manualmente</li>
                </ul>
                
                <h3 style="color:#0F4C5C;margin-top:20px;">4. Programa de Fidelidade</h3>
                <ul style="padding-left:20px;">
                    <li>A cada <strong>R$1,00 gasto</strong> você ganha <strong>10 pontos</strong></li>
                    <li>Troque seus pontos por descontos em compras futuras</li>
                    <li>Os pontos são acumulados e não expiram</li>
                </ul>
                
                <h3 style="color:#0F4C5C;margin-top:20px;">5. Responsabilidades</h3>
                <ul style="padding-left:20px;">
                    <li>O site é fornecido "como está", sem garantias</li>
                    <li>Não nos responsabilizamos por perda de dados no localStorage</li>
                    <li>Recomendamos fazer backup dos seus dados periodicamente</li>
                </ul>
                
                <h3 style="color:#0F4C5C;margin-top:20px;">6. Alterações</h3>
                <p>Estes termos podem ser atualizados a qualquer momento. Recomendamos revisá-los periodicamente.</p>
                
                <h3 style="color:#0F4C5C;margin-top:20px;">7. Contato</h3>
                <p>Dúvidas sobre os termos? Fale conosco: <strong>contato@raizesdonordeste.com</strong></p>
            </div>
        </div>
    `;
}

function trocarAbaPrivacidade(aba) {
    var botoes = document.querySelectorAll('.abas-privacidade button');
    var conteudos = document.querySelectorAll('.conteudo-privacidade');
    
    for(var i = 0; i < botoes.length; i++) {
        botoes[i].classList.remove('ativo');
    }
    for(var j = 0; j < conteudos.length; j++) {
        conteudos[j].classList.remove('ativo');
    }
    
    if(aba === 'politica') {
        botoes[0].classList.add('ativo');
        document.getElementById('conteudoPolitica').classList.add('ativo');
    } else {
        botoes[1].classList.add('ativo');
        document.getElementById('conteudoTermos').classList.add('ativo');
    }
}

function mostrarTermos() {
    mostrarPrivacidade();
    trocarAbaPrivacidade('termos');
}