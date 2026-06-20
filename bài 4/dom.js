const title = document.getElementById("title");
const btnChange = document.getElementById("btnChange");

btnChange.addEventListener("click", function(){
  // 1. Đổi nội dung chữ của thẻ h2
  title.innerText = "Học DOM thật vui!";
  
  // 2. Thay đổi giao diện (Màu chữ và màu nền)
  title.style.color = "white";               // Đổi chữ thành màu trắng
  title.style.backgroundColor = "#4CAF50";   // Đổi nền thành màu xanh lá
  title.style.padding = "10px";              // Thêm chút khoảng cách cho đẹp
});