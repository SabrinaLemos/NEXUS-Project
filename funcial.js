// Seleciona todos os botões "Adicionar ao Carrinho"
const buttons = document.querySelectorAll('.add-to-cart');
const cartItems = document.getElementById('cart-items');
const totalPriceEl = document.getElementById('total-price');

let cart = [];
let totalPrice = 0;

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const game = button.dataset.game;
    const price = Number(button.dataset.price);

    // Adiciona o jogo ao carrinho
    cart.push({ game, price });

    // Atualiza a lista do carrinho na página
    const li = document.createElement('li');
    li.textContent = `${game} - R$${price.toFixed(2)}`;
    cartItems.appendChild(li);

    // Atualiza o preço total
    totalPrice += price;
    totalPriceEl.textContent = totalPrice.toFixed(2);
  });
});
