let password;
let checkPassword = 0;
let choice;
let isLogin = false;

while (checkPassword < 3) {
    password = prompt("Nhập mật khẩu");
    checkPassword++;
    if (password === "admin@123") {
        alert("Đăng nhập thành công");
        isLogin = true;
        break;
    } else {
        alert("Đăng nhập không thành công!");
    }
}
if (!isLogin) {
    alert("Hệ thống bị khóa");
} else {
    do {
        choice = prompt("Chọn chức năng\n1. Nhập lô sách mới\n2. Vẽ sơ đồ kệ sách\n3. Thoát.");
        switch (choice) {
            case '1':
                let numberBook = +prompt("Bạn muốn nhập bao nhiêu cuốn sách");
                let total = 0;
                for (let i = 1; i <= numberBook; i++) {
                    let priceBook = +prompt(`Nhập giá tiền của cuốn sách thứ ${i}`);
                    if (priceBook <= 0) continue;
                    total += priceBook;
                }
                alert(`Tổng giá trị nhập kho: ${total.toLocaleString("vi-VN")} VNĐ`);
                break;
            case '2':
                for (let i = 1; i <= 3; i++) {
                    for (let j = 1; j <= 5; j++) {
                        if (i === 2 && j === 3) {
                            console.log(`Khu vực ${i} - Kệ ${j} (Đang sửa chữa)`);
                            continue;
                        }
                        console.log(`Khu vực ${i} - Kệ ${j}`);
                    }
                }
                break;
            case '3':
                alert("Thoát chương trình");
                break;
            default:
                alert("Lựa chọn không hợp lệ!");
        }
    } while (choice !== "3");
}