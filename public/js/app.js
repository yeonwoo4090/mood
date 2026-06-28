function showUserInfo() {
  const user = JSON.parse(localStorage.getItem("user"));
  const nav = document.querySelector("nav");

  if (!user) {
    nav.innerHTML = `
      <a href="/index.html">홈</a>
      <a href="#products">상품</a>
      <a href="/cart.html">장바구니 (<span id="cartCount">0</span>)</a>
      <a href="/signup.html">회원가입</a>
      <a href="/user-login.html">로그인</a>
    `;
  } else {
    nav.innerHTML = `
      <a href="/index.html">홈</a>
      <a href="#products">상품</a>
      <a href="/cart.html">장바구니 (<span id="cartCount">0</span>)</a>
      <a href="#" onclick="logoutUser()">로그아웃</a>
    `;
  }

  updateCartCount();
}

fetch("/api/products")
  .then(res => res.json())
  .then(products => {
    const list = document.querySelector(".product-list");

    if (products.length === 0) {
      list.innerHTML = "<p>등록된 상품이 없습니다.</p>";
      return;
    }

    list.innerHTML = products.map(product => `
      <div class="product-card" onclick="location.href='/product.html?id=${product.id}'">
        <img src="${product.image}" class="product-img">
        <h3>${product.name}</h3>
        <p>${Number(product.price).toLocaleString()}원</p>
      </div>
    `).join("");
  });

  function logoutUser() {
  localStorage.removeItem("user");
  alert("로그아웃 되었습니다");
  location.href = "/index.html";
}

showUserInfo();