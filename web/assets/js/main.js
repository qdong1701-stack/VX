// ===== TRANG CHÍNH: nút Login / Logout trên header =====
const SESSION_KEY = "currentUser";
const authBtn = document.getElementById("authBtn");

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

const user = getCurrentUser();

// Đã đăng nhập: đổi nút "Login" thành "Logout (tên)"
if (authBtn && user) {
  authBtn.textContent = "Logout (" + user.username + ")";
  authBtn.addEventListener("click", function (e) {
    e.preventDefault();
    localStorage.removeItem(SESSION_KEY); // xoá phiên, KHÔNG xoá danh sách users
    location.href = "Login.html";
  });
}
