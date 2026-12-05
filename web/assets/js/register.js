// ===== TRANG ĐĂNG KÝ (dùng json-server) =====
// Các bước: lấy dữ liệu -> kiểm tra -> lấy danh sách user từ json-server
// -> kiểm tra trùng -> gửi user mới lên json-server (POST) -> chuyển sang trang Login

const API_URL = "http://localhost:3000/usersname"; // địa chỉ json-server

const registerForm = document.getElementById("registerForm");
const messageBox = document.getElementById("message");

// Hàm hiện thông báo (type là "error" hoặc "success")
function showMessage(text, type) {
  messageBox.textContent = text;
  messageBox.className = "message " + type;
}

registerForm.addEventListener("submit", function (e) {
  e.preventDefault(); // không cho trang tải lại

  // Bước 1: lấy dữ liệu từ form
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const username = document.getElementById("UserName").value.trim();
  const password = document.getElementById("password").value;

  // Bước 2: kiểm tra dữ liệu nhập
  if (firstName === "" || lastName === "" || username === "") {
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

  // Bước 3: lấy danh sách user hiện có từ json-server
  fetch(API_URL)
    .then(function (response) {
      return response.json();
    })
    .then(function (users) {
      // Bước 4: kiểm tra trùng email / username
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

      // Bước 5: gửi user mới lên json-server (không cần tự tạo id, json-server tự tạo)
      const newUser = {
        name: firstName + " " + lastName,
        email: email,
        username: username,
        password: password, // chỉ để học; dự án thật phải mã hoá mật khẩu
      };

      return fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      })
        .then(function (response) {
          return response.json(); // json-server trả về user vừa lưu (đã có id)
        })
        .then(function () {
          // Bước 6: đăng ký xong -> chuyển sang trang Login để đăng nhập
          // (không lưu currentUser ở đây, người dùng phải đăng nhập)
          showMessage(
            "Đăng ký thành công! Đang chuyển sang trang đăng nhập...",
            "success",
          );
          setTimeout(function () {
            location.replace("Login.html");
          }, 1000);
        });
    })
    .catch(function () {
      showMessage("Không kết nối được json-server (cổng 3000)", "error");
    });
});
