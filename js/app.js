function adicionar () {
    //recuperar valores nome do produto, quantidade e valor
    let produto = document.getElementById('produto').value;
    let nomeProduto = produto.split('-')[0];
    let valorProduto = produto.split('R$')[1];
    let quantidade = document.getElementById('quantidade');
    let preco = quantidade.value * valorProduto;
    
    if(quantidade.value === '' || isNaN(quantidade.value) || quantidade === 0) {
        alert('Adiciona uma quantidade válida maior que 0.')
        return;
    }

    let valorTotal = document.getElementById('valor-total').textContent;
    let valorAdicionado = parseInt(valorTotal.split('R$')[1]);
    valorAdicionado = valorAdicionado + preco;
    document.getElementById('valor-total').textContent = `R$${valorAdicionado}`;
    

    let carrinhoDeCompras = document.getElementById('lista-produtos');
    let produtoAdicionado = document.createElement('span');
//     // ou
//     //carrinhoDeCompras.innerHTML = carrinhoDeCompras.innerHTML + `<section class="carrinho__produtos__produto">
//     //   <span class="texto-azul">${quantidade.value}x</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
//     // </section>`;

    produtoAdicionado.innerHTML = `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade.value}x</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
        </section>`;
        carrinhoDeCompras.appendChild(produtoAdicionado);
    
    quantidade.value = '';

 }

function limpar () {
    let quantidade = document.getElementById('quantidade').value = '';
    let carrinhoDeCompras = document.getElementById('lista-produtos').innerHTML = '';
    let valorTotal = document.getElementById('valor-total').textContent = 'R$0';

}


