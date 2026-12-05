// ===== TRANG ĐĂNG KÝ =====
// Cách hoạt động: kiểm tra dữ liệu, kiểm tra trùng email/username,
// thêm user mới vào danh sách "users" trong localStorage, rồi tự đăng nhập.

const USERS_KEY = "users"; // danh sách tài khoản đã đăng ký
const SESSION_KEY = "currentUser"; // người đang đăng nhập
const HOME_PAGE = "main.html";

const registerForm = document.getElementById("registerForm");
const messageBox = document.getElementById("message");

// Lấy danh sách user (nếu chưa có hoặc dữ liệu hỏng thì trả về mảng rỗng)
function getUsers() {
  try {
    const data = JSON.parse(localStorage.getItem(USERS_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

// Hiện thông báo (type là "error" hoặc "success", màu nằm trong register.css)
function showMessage(text, type) {
  messageBox.textContent = text;
  messageBox.className = "message " + type;
}

registerForm.addEventListener("submit", function (e) {
  e.preventDefault(); // chặn trình duyệt tự gửi form

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const username = document.getElementById("UserName").value.trim();
  const password = document.getElementById("password").value;

  // 1. Kiểm tra dữ liệu nhập
  if (!firstName || !lastName || !username) {
    showMessage("Vui lòng nhập đầy đủ thông tin", "error");
    return;
  }
  if (username.length < 3) {
    showMessage("Username tối thiểu 3 ký tự", "error");
    return;
  }
  if (password.length < 6) {
    showMessage("Mật khẩu tối thiểu 6 ký tự", "error");
    return;
  }

  // 2. Kiểm tra trùng email / username
  const users = getUsers();
  const emailExists = users.some(function (u) {
    return u.email === email;
  });
  const usernameExists = users.some(function (u) {
    return u.username.toLowerCase() === username.toLowerCase();
  });
  if (emailExists) {
    showMessage("Email này đã được đăng ký", "error");
    return;
  }
  if (usernameExists) {
    showMessage("Username này đã tồn tại", "error");
    return;
  }

  // 3. Lưu user mới.
  // Lưu ý: ở dự án thật KHÔNG được lưu mật khẩu thô như vậy (phải mã hoá ở server).
  const newUser = {
    id: Date.now(),
    name: firstName + " " + lastName,
    email: email,
    username: username,
    password: password,
  };
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  // 4. Tự đăng nhập: phiên có cùng cấu trúc với trang Login (không có mật khẩu)
  const session = {
    id: newUser.id,
    name: newUser.name,
    username: newUser.username,
    email: newUser.email,
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));

  showMessage("Đăng ký thành công! Đang chuyển trang...", "success");
  registerForm.querySelector(".register-btn").disabled = true;
  setTimeout(function () {
    location.replace(HOME_PAGE);
  }, 1000);
});
