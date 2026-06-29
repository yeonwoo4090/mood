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
    const itemTotal = Number(item.price) * Number(item.quantity);
    total += itemTotal;

    return `
      <div class="cart-item">
        <img src="${item.image}">
        <div class="cart-info">
          <h3>${item.name}</h3>
          <p>사이즈: ${item.size}</p>
          <p>가격: ${Number(item.price).toLocaleString()}원</p>

          <div class="quantity-box">
            <button onclick="changeQuantity(${index}, -1)">-</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${index}, 1)">+</button>
          </div>

          <p>소계: ${itemTotal.toLocaleString()}원</p>
          <button onclick="removeCartItem(${index})">삭제</button>
        </div>
      </div>
    `;
  }).join("");

  totalPrice.textContent = "총 금액: " + total.toLocaleString() + "원";
}

function changeQuantity(index, amount) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart[index].quantity = Number(cart[index].quantity) + amount;

  if (cart[index].quantity < 1) {
    cart[index].quantity = 1;
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function removeCartItem(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

loadCart();

function orderNow() {
  const user = JSON.parse(localStorage.getItem("user"));
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    alert("장바구니가 비어 있습니다");
    return;
  }

  fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      user,
      cart
    })
  })
    .then(res => res.json())
    .then(data => {
      alert(data.message);
      localStorage.removeItem("cart");
      location.reload();
    });
}