
const express = require("express");
const path = require("path");
const fs = require("fs");
const multer = require("multer");

const app = express();
const PORT = process.env.PORT || 3000;

const productsFile = path.join(__dirname, "database", "products.json");
const usersFile = path.join(__dirname, "database", "users.json");
const ordersFile = path.join(__dirname, "database", "orders.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "public", "images"));
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage: storage });

function readProducts() {
  const data = fs.readFileSync(productsFile, "utf-8");
  return JSON.parse(data);
}

function saveProducts(products) {
  fs.writeFileSync(productsFile, JSON.stringify(products, null, 2));
}

function readUsers() {
  const data = fs.readFileSync(usersFile, "utf-8");
  return JSON.parse(data);
}

function saveUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

function readOrders() {
  const data = fs.readFileSync(ordersFile, "utf-8");
  return JSON.parse(data);
}

function saveOrders(orders) {
  fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2));
}

app.post("/api/signup", (req, res) => {
  const { username, password, name, phone, address } = req.body;

  if (!username || !password || !name || !phone || !address) {
    return res.json({
      success: false,
      message: "모든 정보를 입력해주세요"
    });
  }

  const users = readUsers();

  const exists = users.find(user => user.username === username);

  if (exists) {
    return res.json({
      success: false,
      message: "이미 존재하는 아이디입니다"
    });
  }

  const newUser = {
    id: Date.now(),
    username,
    password,
    name,
    phone,
    address
  };

  users.push(newUser);
  saveUsers(users);

  res.json({
    success: true,
    message: "회원가입 완료"
  });
});

app.post("/api/user-login", (req, res) => {
  const { username, password } = req.body;

  const users = readUsers();

  const user = users.find(
    user => user.username === username && user.password === password
  );

  if (!user) {
    return res.json({
      success: false,
      message: "아이디 또는 비밀번호가 틀렸습니다"
    });
  }

  res.json({
    success: true,
    message: "로그인 성공",
    user: {
      id: user.id,
      username: user.username,
      name: user.name,
      phone: user.phone,
      address: user.address
    }
  });
});

app.get("/api/products", (req, res) => {
  const products = readProducts();
  res.json(products);
});

app.post("/api/products", upload.single("image"), (req, res) => {
  const { name, price, description } = req.body;

  if (!name || !price || !req.file) {
    return res.status(400).json({ message: "필수 값이 없습니다" });
  }

  const products = readProducts();

  const newProduct = {
    id: Date.now(),
    name,
    price: Number(price),
    image: "/images/" + req.file.filename,
    description: description || ""
  };

  products.push(newProduct);
  saveProducts(products);

  res.json({ message: "상품 등록 완료", product: newProduct });
});

app.delete("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);
  let products = readProducts();

  products = products.filter(product => product.id !== id);
  saveProducts(products);

  res.json({ message: "상품 삭제 완료" });
});

app.post("/api/orders", (req, res) => {
  const { user, cart } = req.body;

  const orders = readOrders();

  const newOrder = {
    id: Date.now(),
    user,
    cart,
    createdAt: new Date()
  };

  orders.push(newOrder);
  saveOrders(orders);

  res.json({
    success: true,
    message: "주문 완료"
  });
});

app.get("/api/orders", (req, res) => {
  const orders = readOrders();
  res.json(orders);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`서버 실행: http://localhost:${PORT}`);
});