# 1. Cấu trúc dữ liệu nâng cao (Object & Array)

## *  **Mục đích:** Lưu trữ tập hợp dữ liệu phức tạp dưới dạng các cặp **`key: value`** (khóa và giá trị) để mô phỏng thực tế.

## * **Thao tác cơ bản:**

- *Khai báo:* Dùng cặp dấu ngoặc nhọn `{}`.
- *Truy xuất:* Dùng dấu chấm `.` (Dot notation) hoặc ngoặc vuông `[]` (Bracket notation).
- *Thêm/Sửa:* Gán giá trị mới trực tiếp cho key.
- *Xóa:* Sử dụng từ khóa `delete`.

**Object lồng nhau (Nested Object):** Một Object chứa Object khác bên trong, dùng để quản lý dữ liệu nhiều tầng (ví dụ: thông tin chi tiết của user).

# 2. Phạm vi của biến (Variable Scope)

Xác định vị trí vùng mã nguồn nào được phép nhìn thấy và sử dụng biến đó. JavaScript chia làm 3 loại phạm vi chính:

* **Block scope (Khối):** Biến chỉ tồn tại và sử dụng được bên trong cặp dấu ngoặc nhọn `{...}` của câu lệnh `if`, `for`, `while`. Khai báo bằng `let` và `const` sẽ bị ràng buộc bởi phạm vi khối này.
* **Function scope (Hàm):** Biến được khai báo bên trong một hàm thì chỉ có các câu lệnh bên trong hàm đó mới đọc được, bên ngoài gọi vào sẽ bị lỗi.
* **Global scope (Toàn cục):** Biến khai báo ở ngoài cùng của file, có thể được truy cập và chỉnh sửa ở bất kỳ đâu trong toàn bộ file code.

---

# 3. Các từ khóa điều khiển vòng lặp & Tư duy nâng cao

## a. Từ khóa `break` và `continue`

Dùng để tối ưu hóa hiệu năng và điều khiển vòng lặp chạy đúng ý đồ kịch bản test.

* **`break`:** Lập tức dừng và thoát hoàn toàn ra khỏi vòng lặp ngay tại thời điểm gọi, bỏ qua mọi lượt chạy phía sau.
  * *Ứng dụng:* Khi kiểm tra danh sách 100 sản phẩm, nếu tìm thấy sản phẩm lỗi ở vị trí số 5 thì dùng `break` để dừng luôn kịch bản, không cần quét tiếp 95 sản phẩm còn lại cho đỡ tốn thời gian chạy test.
* **`continue`:** Bỏ qua tất cả các câu lệnh phía dưới của vòng lặp *tại lượt chạy hiện tại* và nhảy ngay sang lượt chạy kế tiếp.
  * *Ứng dụng:* Khi quét danh sách user, nếu gặp user có quyền "Admin" thì `continue` để bỏ qua không test, chỉ tập trung test các user thường.

## b. Vòng lặp nâng cao & Câu điều kiện nâng cao

* **Vòng lặp nâng cao (`for...of`, `for...in`):** Giúp duyệt qua các phần tử của Array hoặc các thuộc tính của Object ngắn gọn hơn, không cần phải quản lý biến đếm `i` phức tạp như vòng `for` truyền thống.
* **Câu điều kiện nâng cao:** Cách lồng ghép nhiều tầng logic hoặc tối ưu hóa mã nguồn kịch bản rẽ nhánh giúp mã nguồn Automation của bạn trở nên sạch sẽ, dễ bảo trì hơn.
