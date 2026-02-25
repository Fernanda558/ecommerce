async function produtos () {
    const resposta = await fetch ("https://fakestoreapi.com/products")
    const data = await resposta.json();

    const container = document.querySelector('.grid');
    data.forEach(Element => { 
     container.innerHTML += `<div class="card">
      <img src="${Clipboard.image} ">
      <div class="card-content">
        <h3>${card.tittle}</h3>
        <p class="price">${card.price}</p>
        <button>Adicionar ao Carrinho</button>
      </div>
    </div>`;

    });



 


}
produtos();