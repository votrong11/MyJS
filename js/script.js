// ==========================================
// 1. CHỨC NĂNG ẨN/HIỆN NỘI DUNG
// ==========================================
const btnToggle = document.getElementById("btnToggle");
const textContent = document.getElementById("textContent");

btnToggle.addEventListener("click", function() {
    if (textContent.style.display === "none") {
        textContent.style.display = "block"; // Hiện lại
        btnToggle.innerText = "Ẩn nội dung";
    } else {
        textContent.style.display = "none";  // Ẩn đi
        btnToggle.innerText = "Hiện nội dung";
    }
});

// ==========================================
// 2. XỬ LÝ FORM LIÊN HỆ (CHECK RỖNG + PREVENTDEFAULT)
// ==========================================
const contactForm = document.getElementById("contactForm");
const inputName = document.getElementById("inputName");
const msgFeedback = document.getElementById("msgFeedback");

contactForm.addEventListener("submit", function(event) {
    // Chặn hành vi tải lại trang mặc định của form
    event.preventDefault();

    // Kiểm tra dữ liệu rỗng (.trim() để xóa khoảng trắng thừa)
    if (inputName.value.trim() === "") {
        msgFeedback.innerText = "Vui lòng không để trống ô nhập tên! ❌";
        msgFeedback.style.color = "red";
    } else {
        msgFeedback.innerText = "Gửi thành công! Xin chào " + inputName.value + " 🎉";
        msgFeedback.style.color = "green";
        inputName.value = ""; // Xóa chữ trong ô sau khi gửi thành công
    }
});