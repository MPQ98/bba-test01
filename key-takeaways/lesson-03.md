# 1. Git - Các lệnh Hoàn tác nâng cao (Undo Things)

Giúp xử lý triệt để các sai sót khi làm việc với kho lưu trữ ở Local, dịch chuyển linh hoạt giữa 3 trạng thái.

| **Tên thao tác**                          | **Câu lệnh thực hiện**           | **Bản chất & Chi tiết hoạt động**                                                                                                                                                                                                                   |
| ------------------------------------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sửa commit message mới nhất**          | `git commit --amend -m "<message mới>"` | Ghi đè lời nhắn mới lên commit vừa tạo gần nhất mà không làm tăng số lượng commit.``*Ví dụ:* `git commit --amend -m "feat: add feature login"`                                                                                    |
| **Sửa commit message cũ hơn**            | Sử dụng tính năng**`rebase`**        | Áp dụng khi muốn sửa lời nhắn của các commit lịch sử sâu hơn. Nội dung này cực kỳ dễ gây lỗi xung đột code nên được xếp lịch học riêng ở**Bài 9**và khuyến khích học viên tạo repo phụ để tập "nghịch" trước. |
| **Hủy trạng thái chuẩn bị (Un-stage)** | `git restore --staged <tên_file>`       | Đưa một file cụ thể từ vùng**Staging Area**(đang màu xanh) ngược về vùng**Working Directory**(chuyển thành màu đỏ).                                                                                                               |
| **Hủy trạng thái chuẩn bị tất cả**   | `git restore --staged .`                 | Gom toàn bộ các file đang nằm ở vùng Staging Area trả ngược về thư mục làm việc (*lưu ý dấu chấm ở cuối lệnh* ).                                                                                                                        |
| **Rút commit về vùng Staging**           | `git reset --soft HEAD~1`                | Hủy bỏ commit gần nhất. Toàn bộ các file thay đổi trong commit đó được giữ nguyên vẹn và đưa về vùng**Staging Area**(file hiển thị màu xanh khi check `git status`).                                                           |
| **Rút commit về vùng làm việc**        | `git reset HEAD~1`                       | Hủy bỏ commit gần nhất. Toàn bộ code thay đổi sẽ bị đẩy thẳng về vùng**Working Directory**(file hiển thị màu đỏ).                                                                                                                     |

> ⚠️ **Lưu ý:** Commit đầu tiên (`First Commit`) lúc bạn vừa khởi tạo dự án sẽ **không thể bị reset** bằng các lệnh trên. Nếu bắt buộc phải làm lại từ đầu, cách duy nhất là bạn phải xóa hẳn thư mục ẩn `.git` trong máy đi rồi thực hiện lệnh `git init` lại.

# 2. Git - Quản lý nhánh (Branching)

* **Mục đích:**
  * Phát triển tính năng mới (Feature) hoặc viết test case mới độc lập mà không sợ làm hỏng phần code cũ đang chạy ổn định.
  * Giúp nhiều người trong team làm việc song song, không ai đè code lên ai.
  * Thỏa sức thử nghiệm, nếu code hỏng chỉ cần xóa nhánh đó đi là xong, không ảnh hưởng đến nhánh chính (`main`).
* **Bản chất kỹ thuật:** Nhánh không phải là một bản sao copy thư mục (không làm nặng máy). Bản chất một Branch chỉ là một **con trỏ (pointer)** trỏ đến một Commit cụ thể trong chuỗi lịch sử. Khi tạo nhánh từ `main`, nhánh mới sẽ thừa hưởng toàn bộ lịch sử của `main` tại thời điểm đó.

## Các câu lệnh thao tác với Nhánh:

* **Xem danh sách nhánh:** `git branch` (Lưu ý: Dự án phải có ít nhất 1 commit thì lệnh này mới hiển thị danh sách).
* **Chỉ tạo nhánh mới (chưa chuyển sang):** `git branch <tên_nhánh>`  *(Ví dụ: `git branch feature/login`)* .
* **Chuyển đổi sang nhánh khác:** `git checkout <tên_nhánh>`.
* **Vừa tạo mới vừa chuyển sang nhánh đó ngay lập tức:** `git checkout -b <tên_nhánh>`  *(Lệnh hay dùng nhất)* .
* **Xóa một nhánh ở local:** `git branch -D <tên_nhánh>`  *(Lưu ý: Bạn phải đứng ở một nhánh khác thì mới xóa được nhánh mục tiêu)* .
* **Đẩy một nhánh mới từ máy lên GitHub (Remote):** `git push origin <tên_nhánh>`.
* **Xóa một nhánh đang tồn tại trên GitHub (Remote):** `git push -D origin <tên_nhánh>`.

# 3. Git - Bỏ qua các file không cần thiết (.gitignore)

* **Khái niệm:** File `.gitignore` là file cấu hình đặc biệt đặt ở thư mục gốc, chứa danh sách các file/thư mục mà bạn ra lệnh cho Git **tuyệt đối không được theo dõi** (untracked).
* **Tại sao cần dùng?** Tránh đưa lên GitHub các file:
  * File tạm của hệ điều hành (Ví dụ: `.DS_Store`, `Thumbs.db`).
  * Thư mục thư viện rất nặng (Ví dụ: `node_modules/`).
  * Các file chứa thông tin bảo mật, mật khẩu, API key (Ví dụ: các file môi trường `.env`, `.env.dev`, `.env.prod`).
* **Cú pháp quy định trong file `.gitignore`:**
  * `# Comment`: Dấu thăng dùng để viết ghi chú giải thích.
  * `secret.txt`: Tên chính xác của file muốn ẩn.
  * `*.log`: Bỏ qua tất cả các file có đuôi mở rộng là `.log`.
  * `node_modules/`: Bỏ qua toàn bộ thư mục `node_modules` và các file con bên trong nó.
  * `/*.tmp`: Bỏ qua các file đuôi `.tmp` ở bất kỳ thư mục con nào.
  * `!important.log`: Thêm dấu chấm than đầu câu để đặt trường hợp ngoại lệ (KHÔNG bỏ qua file này).

# 4. JavaScript Basic - Câu điều kiện & Vòng lặp

## a. Câu điều kiện (Conditional Statements)

Dùng để kiểm tra logic rẽ nhánh chương trình. Trong JavaScript gồm các dạng: `if`, `if...else`, `if...else if...else`, và `switch...case`.

* **Cú pháp cơ bản:**
  **JavaScript**

  ```
  if (<điều kiện>) {
      // đoạn code sẽ chạy nếu điều kiện Đúng (true)
  }
  ```
* **Ví dụ thực tế bài học:** ```javascript
  let hour = 8;
  if (hour >= 6 && hour <= 11) {
  console.log("Good morning"); // Kết hợp toán tử && (VÀ)
  }
* **Nested condition (Điều kiện lồng nhau):** Bạn cũng có thể viết một câu lệnh `if` nằm lồng hoàn toàn bên trong một khối `if` khác để kiểm tra nhiều tầng logic.

## b. Vòng lặp `for (i)` (Loops)

Dùng để lặp đi lặp lại một đoạn code theo số lần biết trước (Trong JavaScript còn có `for...of`, `for...in`, `while`, `do...while` nhưng bài này tập trung vào `for` truyền thống).

* **Cú pháp:** `for (<khởi tạo biến đếm>; <kiểm tra điều kiện>; <cập nhật biến đếm>) { // code }`
* **Cơ chế chạy thực tế của ví dụ `for (let i = 0; i < 5; i++)`:**
  * **Vòng 1 (i = 0):** Khởi tạo `i = 0`. Kiểm tra `0 < 5` (Đúng) **$\rightarrow$** Chạy code `console.log` **$\rightarrow$** Cuối vòng tăng `i++` lên thành 1.
  * **Vòng 2 (i = 1):** Kiểm tra `1 < 5` (Đúng) **$\rightarrow$** Chạy code **$\rightarrow$** Tăng `i++` lên thành 2.
  * **Vòng 3 (i = 2):** Kiểm tra `2 < 5` (Đúng) **$\rightarrow$** Chạy code **$\rightarrow$** Tăng `i++` lên thành 3.
  * **Vòng 4 (i = 3):** Kiểm tra `3 < 5` (Đúng) **$\rightarrow$** Chạy code **$\rightarrow$** Tăng `i++` lên thành 4.
  * **Vòng 5 (i = 4):** Kiểm tra `4 < 5` (Đúng) **$\rightarrow$** Chạy code **$\rightarrow$** Tăng `i++` lên thành 5.
  * **Vòng 6 (i = 5):** Kiểm tra `5 < 5` ( **Sai** ) **$\rightarrow$** Ngay lập tức dừng lại và thoát khỏi vòng lặp.

# 5. Quy tắc viết code (Coding Convention)

Convention là các quy tắc thống nhất chung giúp code sạch sẽ, chuẩn định dạng và giúp các thành viên trong team dễ dàng đọc hiểu mã nguồn của nhau.

## a. Các kiểu viết chữ phổ biến trong lập trình:

1. **`snake_case`:** Tất cả viết thường, nối nhau bằng dấu gạch dưới `_`  *(Ví dụ: `do_minh_phong`)* .
2. **`kebab-case`:** Tất cả viết thường, nối nhau bằng dấu gạch ngang `-`  *(Ví dụ: `do-minh-phong`)* .
3. **`camelCase` (Lạc đà):** Từ đầu tiên viết thường, các từ tiếp theo viết hoa chữ cái đầu tiên  *(Ví dụ: `doMinhPhong`)* .
4. **`PascalCase`:** Tất cả các từ đều phải viết hoa chữ cái đầu tiên  *(Ví dụ: `DoMinhPhong`)* .

## b. Quy định áp dụng bắt buộc trong lớp học:

* **`snake_case`:** Tạm thời không sử dụng trong giai đoạn này.
* **`kebab-case`:** Dùng để đặt tên cho tất cả các **File** và **Folder** dự án.
* **`camelCase`:** Dùng để đặt tên cho **Biến (Variables)** và các  **Hàm (Functions)** .
* **`PascalCase`:** Dùng khi định nghĩa tên của các  **Lớp (Class)** .

# 6. Các kỹ thuật sử dụng `console.log` để Debug

`console.log` là công cụ cốt lõi giúp lập trình viên theo dõi đường đi của code và tìm lỗi (debug). Có 3 cách truyền dữ liệu thường dùng:

* **Dùng nháy đơn/nháy kép thông thường:** `console.log('Toi la Linh');` hoặc `console.log("Toi la Phong");`
* **Cộng chuỗi (String Concatenation):** `console.log("Toi ten la " + name + "!");`
* **Dùng Template Literals (Khuyên dùng trong Automation):** Đặt câu trong dấu backtick `...` và truyền biến qua cú pháp `${biến}` giúp viết câu dài không bị rối dấu cộng.
  * *Ví dụ:* `console.log(`Toi la ${name}`);`
