let totalBorrows = parseInt(prompt("Hôm nay có bao nhiêu lượt mượn sách?"));

if (isNaN(totalBorrows) || totalBorrows <= 0) {
    console.log("Số lượt mượn không hợp lệ. Chương trình kết thúc.");
} else {
    for (let i = 0; i < totalBorrows; i++) {
        let borrowerName = prompt("Nhập tên người mượn:");
        let bookTitle = prompt("Nhập tên sách:");
        let borrowDays = parseInt(prompt("Nhập số ngày mượn (từ 1 đến 30 ngày):"));

        if (borrowDays > 14) {
            console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
        } else {
            console.log("Mượn thành công");
        }
    }
    console.log("Tổng số lượt mượn trong ngày: " + totalBorrows);
}