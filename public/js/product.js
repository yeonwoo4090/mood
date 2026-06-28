const params = new URLSearchParams(location.search);
const id = Number(params.get("id"));

let currentProduct = null;

fetch("/api/products")
  .then(res => res.json())
  .then(products => {
    currentProduct = products.find(item => item.id === id);

    if (!currentProduct) {
      document.body.innerHTML = "<h1>상품을 찾을 수 없습니다.</h1>";
      return;
    }

    document.getElementById("productImage").src = currentProduct.image;
    document.getElementById("productName").textContent = currentProduct.name;
    document.getElementById("productPrice").textContent =
      Number(currentProduct.price).toLocaleString() + "원";
    document.getElementById("productDescription").textContent =
      currentProduct.description || "";
  });

function addToCart() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("로그인 후 장바구니를 이용할 수 있습니다");
    location.href = "/user-login.html";
    return;
  }

  if (!currentProduct) {
    alert("상품 정보를 불러오는 중입니다");
    return;
  }

  const sizeSelect = document.querySelector(".detail-info select");
  const size = sizeSelect.value;
  const quantity = Number(document.getElementById("quantity").value);

  if (size === "사이즈 선택") {
    alert("사이즈를 선택해주세요");
    return;
  }

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    id: currentProduct.id,
    name: currentProduct.name,
    price: currentProduct.price,
    image: currentProduct.image,
    size: size,
    quantity: quantity
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("장바구니에 담았습니다");
  location.href = "/cart.html";
}