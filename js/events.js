// 1. Click (Bấm nút -> Đổi chữ)
document.getElementById("btnClick").addEventListener("click", function() {
    document.getElementById("txtClick").innerText = "Đã bấm! 🎉";
});

// 2. Change (Chọn màu -> Đổi màu chữ)
const colorSelect = document.getElementById("colorSelect");
colorSelect.addEventListener("change", function() {
    document.getElementById("txtChange").style.color = colorSelect.value;
});

// 3. Keyup (Gõ chữ -> Hiện xem trước)
const inputName = document.getElementById("inputName");
inputName.addEventListener("keyup", function() {
    document.getElementById("txtKeyup").innerText = inputName.value;
});

// 4. Submit (Gửi form -> Chặn load lại trang)
document.getElementById("myForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Chặn cứng không cho trang web bị tải lại
    document.getElementById("txtSubmit").innerText = "Gửi thành công (Không bị load lại trang)!";
});