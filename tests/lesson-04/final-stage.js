/*Ở vòng cuối này, Mario sẽ phải vận dụng khả năng suy luận của mình để giải được
câu đố từ tên Bowser gian ác: “Hãy đếm và in ra có bao nhiêu cặp số từ 1 tới
100 có tổng chia hết cho 17. Xem format ở hình dưới”.
Ví dụ:
(1, 16), (2, 15), (3, 14)... là cặp số hợp lệ vì có tổng chia hết cho 17*/
function findPairsDivisibleBy17() {
    let count = 0; // Để đếm số lượng cặp hợp lệ
    let capSo = []; // Lưu các cặp số chia hết 17 vào mảng
    for (let i = 1; i <= 100; i++) {
        for (let j = i + 1; j <= 100; j++) {
            if ((i + j) % 17 === 0) {
                count++; // Tăng biến đếm mỗi khi tìm được cặp hợp lệ
                capSo.push(`\n(${i}, ${j}) = ${(i + j)}`); // Lưu cặp số vào mảng
            }
        }
    }
    console.log(`${capSo}`); // In ra các cặp số hợp lệ
    console.log(`\n Tổng cộng: ${count} cặp`); // In ra tổng số cặp tìm được
}
findPairsDivisibleBy17();


