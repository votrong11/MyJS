let score = 7.2;

// 1. Xếp loại gọn gàng
if (score >= 8) console.log("Xếp loại: Giỏi");
else if (score >= 6.5) console.log("Xếp loại: Khá");
else if (score >= 5) console.log("Xếp loại: Trung bình");
else console.log("Xếp loại: Yếu");

// 2. In từ 1 đến 5
console.log("In các số từ 1 đến 5:");
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// 3. Tính tổng từ 1 đến 5
let total = 0;
for (let i = 1; i <= 5; i++) {
  total += i;
}
console.log("Tổng =", total);
