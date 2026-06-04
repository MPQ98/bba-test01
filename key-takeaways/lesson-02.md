# Nội dung bài học

## 1. Phân biệt Git & GitHub

• **Git:** Là một phần mềm/công cụ dòng lệnh (Command line tool) cài đặt trên máy cá nhân để quản lý phiên bản local.

• **GitHub:** Là một dịch vụ lưu trữ dựa trên nền tảng web (Web service) có giao diện đồ họa (UI), dùng để tải các kho lưu trữ (Repository) từ máy cá nhân lên đám mây và bổ sung các tính năng nâng cao (GitHub Actions, GitHub Copilot).

## 2. Bản chất Git: 3 Trạng thái

• **Working Directory (Thư mục làm việc):** Nơi chứa các file bạn vừa tạo mới hoặc đang trực tiếp chỉnh sửa (file lúc này chưa được Git quản lý chính thức).

• **Staging Area (Vùng chuẩn bị):** Nơi đánh dấu và gom các file đã thay đổi để chuẩn bị tạo phiên bản. Dùng lệnh `git add` để đưa file từ Working Directory vào đây.

• **Repository (Kho lưu trữ):** Nơi lưu trữ chính thức các phiên bản (Commit) dưới dạng metadata. Dùng lệnh `git commit` để ghi nhận các file từ Staging Area vào kho lưu trữ.

| **Tên lệnh**         | **Cú pháp thực hiện** | **Mục đích & Bản chất hoạt động**                                                                                                                                           | **Trạng thái dịch chuyển**                        |
| ---------------------------- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| **Khởi tạo**         | `git init`                    | Biến một thư mục thường thành một Git Repository (xuất hiện thư mục ẩn `.git`).                                                                                            | Khởi tạo                                                  |
| **Kiểm tra**          | `git status`                  | Liệt kê danh sách các file đang nằm ở vùng*Working Directory*(hiển thị màu đỏ) hoặc*Staging Area*(hiển thị màu xanh).                                                | Kiểm tra                                                   |
| Gom hàng``(Thêm)    | `git add <tên_file>`         | Chỉ định chính xác một file cụ thể để đưa vào vùng chuẩn bị.                                                                                                              | Working Directory**$\rightarrow$** **Staging Area** |
| **Gom tất cả**       | `git add .`                   | Gom toàn bộ các file có sự thay đổi hoặc file mới tạo trong thư mục hiện tại vào vùng chuẩn bị.                                                                         | Working Directory**$\rightarrow$** **Staging Area** |
| Đóng gói``(Commit) | `git commit -m "tin_nhắn"`   | Chụp lại ảnh khoảnh khắc (snapshot) của mã nguồn tại thời điểm đó để tạo thành một phiên bản chính thức.``*Ví dụ:* `git commit -m "feat: add test 1"` | Staging Area**$\rightarrow$** **Repository**        |

## 3. JavaScript Basic

### a. Khai báo biến (Variables) và Hằng số

Biến là vùng vùng nhớ dùng để lưu trữ dữ liệu có thể thay đổi trong quá trình chạy chương trình.

* **`let`** : Dùng để khai báo biến có thể gán lại giá trị mới.
* **`const`** : Dùng để khai báo **hằng số** — giá trị đã gán thì không thể thay đổi hoặc định nghĩa lại được.

### b. Các kiểu dữ liệu cơ bản (Primitive Data Types)

JavaScript phân chia dữ liệu thành các dạng cốt lõi sau để xử lý logic:

| **Kiểu dữ liệu**    | **Ý nghĩa**                                                                                                  | **Ví dụ thực tế**                     |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| **String**(Chuỗi)     | Tập hợp các ký tự đặt trong dấu nháy đơn `'...'`hoặc nháy kép `"..."`.                             | `"Playwright K23"`,`'Automation'`           |
| **Number**(Số)        | Bao gồm cả số nguyên lẫn số thập phân (JavaScript không chia nhỏ thành int, float như ngôn ngữ khác). | `10`,`3.14`,`-5`                          |
| **Boolean**(Luận lý) | Chỉ nhận một trong hai giá trị, dùng trong các điều kiện kiểm tra đúng/sai.                             | `true`(Đúng) hoặc `false`(Sai)           |
| **Null**               | Trạng thái biến trống rỗng, được lập trình viên chủ động gán là không có giá trị nào cả.       | `let kếtQuả = null;`                        |
| **Undefined**          | Trạng thái biến đã được khai báo nhưng chưa hề được gán bất kỳ giá trị nào.                     | `let tênHọcViên;`(Kết quả là undefined) |

### c. Các toán tử cơ bản (Operators)

* **Toán tử số học:** `+`, `-`, `*`, `/`, `%` (chia lấy dư).
* **Toán tử gán:** `=` (gán giá trị), `+=`, `-=`.
* **Toán tử so sánh:** * `==` (so sánh bằng về giá trị, tự động ép kiểu).
  * `===` (so sánh bằng nghiêm ngặt — bằng cả về **giá trị** lẫn  **kiểu dữ liệu** , khuyên dùng trong test).
  * `>`, `<`, `>=`, `<=`, `!=`.

### d. Cách ghi chú (Comments) trong code

Dùng để giải thích mã nguồn cho người khác (hoặc chính mình) đọc mà không làm ảnh hưởng đến việc chạy chương trình.

* **Ghi chú một dòng:** Dùng dấu `//` (Ví dụ: `// Đây là dòng giải thích`).
* **Ghi chú nhiều dòng:** Đặt nội dung giữa cụm `/* ... */`.

### e. Câu lệnh điều kiện (`if-else`)

Dùng để rẽ nhánh chương trình, quyết định đoạn code nào được chạy dựa trên một điều kiện đúng (`true`) hoặc sai (`false`).

```
let diem = 8;

if (diem >= 8) {
    console.log("Học viên giỏi");
} else if (diem >= 5) {
    console.log("Học viên khá");
} else {
    console.log("Cần cố gắng hơn");
}
```

### f. Vòng lặp (`for`)

Dùng để lặp đi lặp lại một hành động nhiều lần theo số lần biết trước (Rất quan trọng trong Automation Test khi cần lặp qua danh sách phần tử, danh sách dòng dữ liệu...).

* **Cú pháp cơ bản:** `for (khởi_tạo; điều_kiện; bước_nhảy) { // Khối code }`

```
// Vòng lặp chạy từ 1 đến 5 để in ra thứ tự các test case
for (let i = 1; i <= 5; i++) {
    console.log("Chạy test case số: " + i);
}
```

---

## 4. Mô hình quy trình làm việc Git đơn giản (Simple Workflow)

Tùy thuộc vào việc bạn đã cài đặt thông tin cá nhân dạng toàn cục (`--global`) hay chưa, quy trình đẩy code lên [GitHub](https://github.com/) sẽ theo 2 luồng:

```
Luồng 1 (Chưa cấu hình global):
[git init] ➔ [git config] ➔ [git add .] ➔ [git commit] ➔ [git push]

Luồng 2 (Đã cấu hình global - Khuyên dùng):
[git init] ➔ [git add .] ➔ [git commit] ➔ [git push]
```

> Các câu lệnh như `git init` hay `git remote add` chỉ cần làm **1 lần duy nhất** khi khởi tạo dự án. Còn các lệnh `git add .`, `git commit` và `git push` sẽ phải thực hiện lặp đi lặp lại  **mỗi khi bạn có sự thay đổi hoặc cập nhật code mới** .
