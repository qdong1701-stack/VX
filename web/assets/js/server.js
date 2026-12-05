// ===== SERVER ĐƠN GIẢN: ĐỌC / GHI NGƯỜI DÙNG TRONG db.json =====
// Cài đặt:  npm install express
// Chạy:     node server.js
// Mở trang: http://localhost:3000/<thư-mục-chứa-html>/Login.html
// Đặt server.js và db.json ở thư mục GỐC của project (ngang hàng với assets).

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());            // đọc dữ liệu JSON gửi lên
app.use(express.static(__dirname)); // mở được các file html, css, js, ảnh

const FILE = path.join(__dirname, "db.json");

// Đọc toàn bộ db.json (gồm cả "usersname" và "products")
function readDb() {
  const db = JSON.parse(fs.readFileSync(FILE, "utf8"));
  if (!db.usersname) {
    db.usersname = []; // chưa có danh sách user thì tạo mảng rỗng
  }
  return db;
}

// Ghi lại toàn bộ db.json
function saveDb(db) {
  fs.writeFileSync(FILE, JSON.stringify(db, null, 2));
}

// ----- ĐĂNG KÝ -----
app.post("/api/register", function (req, res) {
  const data = req.body;
  const email = data.email.trim().toLowerCase();
  const db = readDb();

  // Kiểm tra trùng email và username
  for (let i = 0; i < db.usersname.length; i++) {
    if (db.usersname[i].email.toLowerCase() === email) {
      return res.json({ error: "Email này đã được đăng ký" });
    }
    if (db.usersname[i].username.toLowerCase() === data.username.toLowerCase()) {
      return res.json({ error: "Username này đã tồn tại" });
    }
  }

  // Tạo user mới và lưu vào db.json
  const user = {
    id: Date.now(),
    name: data.name,
    username: data.username,
    email: email,
    password: data.password, // chỉ để học; dự án thật phải mã hoá mật khẩu
  };
  db.usersname.push(user);
  saveDb(db);

  res.json({
    user: { id: user.id, name: user.name, username: user.username, email: user.email },
  });
});

// ----- ĐĂNG NHẬP -----
app.post("/api/login", function (req, res) {
  const email = req.body.email.trim().toLowerCase();
  const password = req.body.password;
  const db = readDb();

  // Tìm user có email và mật khẩu khớp
  for (let i = 0; i < db.usersname.length; i++) {
    const u = db.usersname[i];
    if (u.email.toLowerCase() === email && u.password === password) {
      // Đúng -> trả thông tin user (không gửi mật khẩu)
      return res.json({
        user: { id: u.id, name: u.name || u.username, username: u.username, email: u.email },
      });
    }
  }

  res.json({ error: "Email hoặc mật khẩu không đúng" });
});

app.listen(3000, function () {
  console.log("Server chạy tại http://localhost:3000");
});
