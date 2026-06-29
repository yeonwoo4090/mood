function addProduct() {
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const image = document.getElementById("image").files[0];
  const description = document.getElementById("description").value;

  if (!name || !price || !image) {
    alert("상품명, 가격, 이미지는 필수입니다");
    return;
  }

  const formData = new FormData();
  formData.append("name", name);
  formData.append("price", price);
  formData.append("image", image);
  formData.append("description", description);

  fetch("/api/products", {
    method: "POST",
    body: formData
  })
    .then(res => res.json())
    .then(data => {
      alert("상품 등록 완료");
      location.reload();
    });
}

function loadAdminProducts() {
  fetch("/api/products")
    .then(res => res.json())
    .then(products => {
      const list = document.getElementById("adminProductList");

      if (products.length === 0) {
        list.innerHTML = "<p>등록된 상품이 없습니다.</p>";
        return;
      }

      list.innerHTML = products.map(product => `
        <div class="product-card">
          <img src="${product.image}" class="product-img">
          <h3>${product.name}</h3>
          <p>${Number(product.price).toLocaleString()}원</p>
          <p>${product.description}</p>
          <button onclick="deleteProduct(${product.id})">삭제</button>
        </div>
      `).join("");
    });
}

function deleteProduct(id) {
  fetch(`/api/products/${id}`, {
    method: "DELETE"
  })
    .then(res => res.json())
    .then(data => {
      alert("상품 삭제 완료");
      location.reload();
    });
}

function logout() {
  localStorage.removeItem("isAdmin");
  location.href = "/index.html";
}

loadAdminProducts();

function loadOrders() {
  fetch("/api/orders")
    .then(res => res.json())
    .then(orders => {
      const orderList = document.getElementById("orderList");

      if (!orderList) return;

      if (orders.length === 0) {
        orderList.innerHTML = "<p>주문 없음</p>";
        return;
      }

      orderList.innerHTML = orders.map(order => {
        return `
          <div class="order-box">
            <h3>주문번호: ${order.id}</h3>
            <p>주문자: ${order.user.name}</p>
            <p>전화번호: ${order.user.phone}</p>
            <p>주소: ${order.user.address}</p>

            <ul>
              ${order.cart.map(item => `
                <li>
                  ${item.name} / ${item.size} / ${item.quantity}개
                </li>
              `).join("")}
            </ul>

            <hr>
          </div>
        `;
      }).join("");
    });
}

loadOrders();