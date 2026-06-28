const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
  alert("로그인 후 장바구니를 이용할 수 있습니다");
  location.href = "/user-login.html";
}

function loadCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartList = document.getElementById("cartList");
  const totalPrice = document.getElementById("totalPrice");

  if (cart.length === 0) {
    cartList.innerHTML = "<p>장바구니가 비어 있습니다.</p>";
    totalPrice.textContent = "총 금액: 0원";
    return;
  }

  let total = 0;

  cartList.innerHTML = cart.map((item, index) => {
    total += Number(item.price) * Number(item.quantity);

    return `
      <div class="cart-item">
        <img src="${item.image}">
        <div>
          <h3>${item.name}</h3>
          <p>사이즈: ${item.size}</p>
          <p>수량: ${item.quantity}</p>
          <p>${Number(item.price).toLocaleString()}원</p>
          <button onclick="removeCartItem(${index})">삭제</button>
        </div>
      </div>
    `;
  }).join("");

  totalPrice.textContent = "총 금액: " + total.toLocaleString() + "원";
}

function removeCartItem(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

loadCart();