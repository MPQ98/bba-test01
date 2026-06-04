# Nội dung bài học

## **1. Công cụ Coding**

• **Git:** Quản lý source code ở máy cá nhân (Local).

• [GitHub](https://go.betterbytesvn.com/BBA-student-submit-GitHub): Chia sẻ code online và làm việc nhóm.

• [VS Code](https://code.visualstudio.com/): Công cụ viết code (IDE), khuyên dùng terminal **Git Bash** thay cho Powershell.

## **2. Cấu hình Git & GitHub**

• Thiết lập mặc định qua terminal:

`git config --global user.name "<tên>"`

`git config --global user.email "<email>"`

`git config --global init.defaultBranch main`

• **Xác thực:** Tạo cặp khóa SSH (`id_rsa` và `id_rsa.pub`) tại thư mục `~/.ssh` và thêm Public key vào GitHub cá nhân để kết nối an toàn.

## **3. Khởi tạo & Đẩy code**

• **Cài đặt:** Tạo thư mục `demo-1`, mở bằng VS Code và chạy lệnh `npm init playwright@latest`.

• **Đưa code lên GitHub:**

1. `git init` (Khởi tạo repo ở local)
2. `git remote add origin <url_ssh>` (Liên kết với GitHub)
3. `git add .` -> `git commit -m "message"` -> `git push origin main`
