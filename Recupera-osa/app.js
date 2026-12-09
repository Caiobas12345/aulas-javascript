// produtos do cardapio (da pra mudar nome e preco aqui)
const produtos = [
  { id: 1, nome: "X-Burger", descricao: "Pão, hambúrguer e queijo", preco: 18 },
  { id: 2, nome: "X-Bacon", descricao: "Pão, hambúrguer, queijo e bacon", preco: 22 },
  { id: 3, nome: "X-Salada", descricao: "Pão, hambúrguer, queijo e salada", preco: 20 },
  { id: 4, nome: "Batata frita", descricao: "Porção média", preco: 14 },
  { id: 5, nome: "Refrigerante", descricao: "Lata 350 ml", preco: 6 },
  { id: 6, nome: "Suco natural", descricao: "Copo 400 ml", preco: 8 }
];

// numero do whatsapp da loja (55 + ddd + numero), trocar pelo certo
const whatsapp = "5547900000000";

// aqui ficam os itens que o cliente adicionou
let carrinho = [];


// ---------- trocar de tela ----------

function mostrarTela(nome) {
  // document = a pagina inteira (o index.html)
  // querySelectorAll pega TODOS os elementos com a classe "tela"
  let telas = document.querySelectorAll(".tela");

  // esconde todas tirando a classe "ativa" (o css so mostra a que tem ela)
  for (let i = 0; i < telas.length; i++) {
    telas[i].classList.remove("ativa");
  }

  // getElementById pega UM elemento pelo id, e aqui mostra so a tela escolhida
  document.getElementById(nome).classList.add("ativa");

  // deixa o botao da tela atual destacado no menu
  let botoes = document.querySelectorAll(".topo button");
  for (let i = 0; i < botoes.length; i++) {
    botoes[i].classList.remove("ativo");
    // dataset.tela le o data-tela que esta escrito no botao no html
    if (botoes[i].dataset.tela === nome) {
      botoes[i].classList.add("ativo");
    }
  }
}

// liga o clique de todos os botoes que tem data-tela
let botoesTela = document.querySelectorAll("[data-tela]");
for (let i = 0; i < botoesTela.length; i++) {
  botoesTela[i].addEventListener("click", function () {
    // addEventListener fica esperando o clique pra rodar a funcao
    mostrarTela(this.dataset.tela);
  });
}


// ---------- cardapio ----------

// transforma 18 em "R$ 18,00"
function dinheiro(valor) {
  // toFixed(2) deixa com 2 casas, e o replace troca o ponto pela virgula
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

function desenharCardapio() {
  let lista = document.getElementById("lista-produtos");
  let html = "";

  // monta o html de cada produto e vai juntando numa variavel so
  for (let i = 0; i < produtos.length; i++) {
    let p = produtos[i];
    html += `
      <div class="produto">
        <h3>${p.nome}</h3>
        <p>${p.descricao}</p>
        <span class="preco">${dinheiro(p.preco)}</span>
        <button class="botao" onclick="adicionar(${p.id})">Adicionar</button>
      </div>`;
  }

  // innerHTML coloca esse texto la dentro da div como html de verdade
  lista.innerHTML = html;
}


// ---------- carrinho ----------

function adicionar(id) {
  // ve se o produto ja ta no carrinho
  for (let i = 0; i < carrinho.length; i++) {
    if (carrinho[i].produto.id === id) {
      carrinho[i].quantidade++;
      desenharCarrinho();
      return; // ja achou, nao precisa continuar
    }
  }

  // se nao tava, procura o produto na lista e adiciona com quantidade 1
  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id === id) {
      carrinho.push({ produto: produtos[i], quantidade: 1 });
    }
  }
  desenharCarrinho();
}

function remover(id) {
  // filter faz uma lista nova so com os itens que passam na condicao
  // (todo mundo que tem id diferente do que foi clicado)
  carrinho = carrinho.filter(function (item) {
    return item.produto.id !== id;
  });
  desenharCarrinho();
}

function desenharCarrinho() {
  let lista = document.getElementById("lista-carrinho");
  let html = "";
  let total = 0;
  let quantidade = 0;

  if (carrinho.length === 0) {
    html = "<li>Seu carrinho está vazio.</li>";
  }

  for (let i = 0; i < carrinho.length; i++) {
    let item = carrinho[i];
    let subtotal = item.produto.preco * item.quantidade;
    total += subtotal;
    quantidade += item.quantidade;

    html += `
      <li>
        <span>${item.quantidade}x ${item.produto.nome}</span>
        <span>${dinheiro(subtotal)}
          <button onclick="remover(${item.produto.id})">✕</button>
        </span>
      </li>`;
  }

  lista.innerHTML = html;
  // textContent troca so o texto do elemento
  document.getElementById("total").textContent = dinheiro(total);
  document.getElementById("contador").textContent = quantidade;
}

document.getElementById("limpar").addEventListener("click", function () {
  carrinho = [];
  desenharCarrinho();
});

// finalizar: monta a mensagem e abre o whatsapp
document.getElementById("finalizar").addEventListener("click", function () {
  if (carrinho.length === 0) {
    alert("Adicione algum item antes de finalizar.");
    return;
  }

  let mensagem = "Olá! Quero fazer um pedido:\n"; // \n pula linha
  let total = 0;

  for (let i = 0; i < carrinho.length; i++) {
    mensagem += carrinho[i].quantidade + "x " + carrinho[i].produto.nome + "\n";
    total += carrinho[i].produto.preco * carrinho[i].quantidade;
  }
  mensagem += "Total: " + dinheiro(total);

  // encodeURIComponent arruma acento e espaco pra poder ir dentro do link
  // _blank abre numa aba nova
  window.open("https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(mensagem), "_blank");
});


// roda quando a pagina abre
desenharCardapio();
desenharCarrinho();