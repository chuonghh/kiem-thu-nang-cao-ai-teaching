# Kiểm Thử Nâng Cao Cùng AI (.NET) — Tài Liệu Giảng Dạy & Demo

Bộ tài liệu giảng dạy tương tác viết bằng **Vue 3 + Vite** (tông màu chủ đạo **Xanh Navy**, hiệu ứng **3D Perspective**, icon đơn sắc, ảnh chụp thực tế) kèm dự án mẫu **.NET 8 + NUnit + Selenium WebDriver**.

## 1. Chạy Slide Giảng Dạy trên VS Code
```bash
npm install
npm run dev
```
Mở trình duyệt tại địa chỉ `http://localhost:5173` để trình chiếu trên lớp.

## 2. Chạy Dự Án Demo .NET Selenium
```bash
cd demo-dotnet-selenium
dotnet test --logger "trx;LogFileName=results.trx"
```
Để chạy chế độ Headless giống CI/CD:
```bash
TestSettings__Headless=true dotnet test
```
