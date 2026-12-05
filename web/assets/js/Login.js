// ===== TRANG ĐĂNG NHẬP =====
// Cách hoạt động: đọc danh sách tài khoản trong localStorage ("users"),
// tìm tài khoản khớp email + mật khẩu, nếu đúng thì lưu "currentUser" rồi chuyển trang.

const USERS_KEY = "users"; // danh sách tài khoản đã đăng ký
const SESSION_KEY = "currentUser"; // người đang đăng nhập
const HOME_PAGE = "main.html";

const loginForm = document.getElementById("loginForm");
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

// Hiện thông báo (type là "error" hoặc "success", màu nằm trong login.css)
function showMessage(text, type) {
  messageBox.textContent = text;
  messageBox.className = "message " + type;
}

// Đã đăng nhập rồi thì vào thẳng trang chính.
// Dùng replace thay vì href để nút Back không quay lại trang login (tránh bị kẹt).
if (localStorage.getItem(SESSION_KEY)) {
  location.replace(HOME_PAGE);
}

loginForm.addEventListener("submit", function (e) {
  e.preventDefault(); // chặn trình duyệt tự gửi form

  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  const user = getUsers().find(function (u) {
    return u.email === email && u.password === password;
  });

  if (!user) {
    showMessage("Email hoặc mật khẩu không đúng", "error");
    return;
  }

  // Chỉ lưu thông tin cần thiết, KHÔNG lưu mật khẩu vào phiên đăng nhập
  const session = {
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));

  showMessage("Đăng nhập thành công! Đang chuyển trang...", "success");
  loginForm.querySelector(".register-btn").disabled = true;
  setTimeout(function () {
    location.replace(HOME_PAGE);
  }, 800);
});
