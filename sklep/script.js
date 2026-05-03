let cart = [];
let total = 0;

function buy(name, price) {
  cart.push({ name, price });
  total += price;
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cart-count").innerText = cart.length;
}

function showCart() {
  let container = document.getElementById("cart-items");
  container.innerHTML = "";

  cart.forEach((item, index) => {
    let div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <span>${item.name} - ${item.price} zł</span>
      <button class="remove" onclick="removeItem(${index})">X</button>
    `;

    container.appendChild(div);
  });

  document.getElementById("cart-total").innerText = total;
  document.getElementById("cart").style.display = "block";
}

function removeItem(index) {
  total -= cart[index].price;
  cart.splice(index, 1);

  updateCartCount();
  showCart();
}

function clearCart() {
  cart = [];
  total = 0;
  updateCartCount();
  showCart();
}

function closeCart() {
  document.getElementById("cart").style.display = "none";
}

function closeCart() {
  document.getElementById("cart").style.display = "none";
}