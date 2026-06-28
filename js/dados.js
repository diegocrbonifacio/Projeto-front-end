// ----------------------------------------
// DADOS MOCKADOS
// ----------------------------------------

var produtos = [
    { id: 1, nome: "Acarajé", preco: 12.00, imagem: "midias/acarajerecheado.jpg", descricao: "Bolinho de feijão-fradinho frito no dendê." },
    { id: 2, nome: "Coxinha", preco: 7.50, imagem: "midias/coxinha.webp", descricao: "Coxinha dourada e crocante." },
    { id: 3, nome: "Cuscuz com manteiga", preco: 8.00, imagem: "midias/cuscuzcommanteiga.jpg", descricao: "Cuscuz nordestino quentinho." },
    { id: 4, nome: "Espetinho", preco: 7.50, imagem: "midias/espetinho.jpg", descricao: "Espetinho grelhado na hora." },
    { id: 5, nome: "Tapioca com carne", preco: 8.00, imagem: "midias/tapioca.jpg", descricao: "Tapioca macia recheada." },
    { id: 6, nome: "Pão de queijo", preco: 4.00, imagem: "midias/paodequeijo.jpg", descricao: "Pão de queijo quentinho." },
    { id: 7, nome: "Suco de caju", preco: 6.50, imagem: "midias/sucodecaju.jpg", descricao: "Suco natural de caju." },
    { id: 8, nome: "Suco de laranja", preco: 6.50, imagem: "midias/sucodelaranja.jpg", descricao: "Suco natural de laranja." },
    { id: 9, nome: "Bolo de milho", preco: 8.00, imagem: "midias/bolodemilho.jpg", descricao: "Bolo de milho fofinho." },
    { id: 10, nome: "Pamonha", preco: 6.00, imagem: "midias/pamonha.jpg", descricao: "Pamonha de milho cremosa." }
];

var promocoes = [
    { id: 1, nome: "Combo Tapioca + Suco", preco: 12.00, imagem: "midias/tapioca.jpg", descricao: "Tapioca com carne + Suco de caju" },
    { id: 2, nome: "Combo Coxinha + Suco", preco: 11.00, imagem: "midias/coxinha.webp", descricao: "Coxinha + Suco de laranja" }
];

var recompensas = [
    { pontos: 50, desconto: 5 },
    { pontos: 100, desconto: 10 },
    { pontos: 200, desconto: 20 },
    { pontos: 350, desconto: 35 },
    { pontos: 500, desconto: 50 }
];

var unidades = [
    "São Luís - Centro",
    "São José de Ribamar",
    "Raposa",
    "Paço do Lumiar",
    "Fortaleza",
    "Recife",
    "Salvador",
    "Natal",
    "João Pessoa"
];

var cardapioPorUnidade = {
    "São Luís - Centro": produtos,
    "Fortaleza": produtos,
    "Recife": produtos,
    "Salvador": produtos,
    "Natal": produtos,
    "João Pessoa": produtos,
    "Paço do Lumiar": produtos.slice(0, 8),
    "São José de Ribamar": produtos.slice(0, 10),
    "Raposa": produtos.slice(0, 6)
};