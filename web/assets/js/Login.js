// ===== TRANG ĐĂNG NHẬP (dùng json-server) =====
// Các bước: lấy email + mật khẩu -> hỏi json-server user có email đó
// -> so sánh mật khẩu -> đúng thì lưu "currentUser" vào localStorage

const API_URL = "http://localhost:3000/usersname"; // địa chỉ json-server

const loginForm = document.getElementById("loginForm");
const messageBox = document.getElementById("message");

// Hàm hiện thông báo (type là "error" hoặc "success")
function showMessage(text, type) {
  messageBox.textContent = text;
  messageBox.className = "message " + type;
}

// Đã đăng nhập rồi thì vào thẳng trang chính
if (localStorage.getItem("currentUser")) {
  location.replace("main.html");
}

loginForm.addEventListener("submit", function (e) {
  e.preventDefault(); // không cho trang tải lại

  // Bước 1: lấy dữ liệu từ form
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  if (email === "" || password === "") {
    showMessage("Vui lòng nhập email và mật khẩu", "error");
    return;
  }

  // Bước 2: lấy user có email này từ json-server (?email=... là bộ lọc của json-server)
  fetch(API_URL + "?email=" + encodeURIComponent(email))
    .then(function (response) {
      return response.json(); // trả về mảng user (rỗng nếu không có)
    })
    .then(function (users) {
      const user = users[0]; // user đầu tiên tìm được (có thể là undefined)

      // Bước 3: không có user hoặc sai mật khẩu
      if (!user || user.password !== password) {
        showMessage("Email hoặc mật khẩu không đúng", "error");
        return;
      }

      // Bước 4: đúng -> lưu phiên (KHÔNG lưu mật khẩu)
      const session = {
        id: user.id,
        name: user.name || user.username, // tài khoản admin không có name
        username: user.username,
        email: user.email,
      };
      localStorage.setItem("currentUser", JSON.stringify(session));

      showMessage("Đăng nhập thành công! Đang chuyển trang...", "success");
      setTimeout(function () {
        location.replace("main.html");
      }, 800);
    })
    .catch(function () {
      showMessage("Không kết nối được json-server (cổng 3000)", "error");
    });
});
