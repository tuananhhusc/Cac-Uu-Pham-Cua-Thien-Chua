# Các Ưu Phẩm Của Thiên Chúa — Khảo Luận Thần Học Hệ Thống

Một dự án web chuyên sâu về thần học, được thiết kế để trình bày báo cáo nghiên cứu "Các Ưu Phẩm Của Thiên Chúa" với trải nghiệm đọc học thuật, sang trọng và tối ưu hóa hiệu suất.

![Open Graph Image](/public/og-image.png)

## 📌 Tổng quan dự án

Trang web được xây dựng như một nền tảng đọc bài dài (long-form editorial) với mục tiêu kết hợp giữa tính nghiêm ngặt của học thuật và thẩm mỹ nghệ thuật Công giáo. Thiết kế lấy cảm hứng từ phong cách của **Dòng Tên (Society of Jesus)** với tông màu Đỏ Maroon, Vàng Gold và các họa tiết trang trí cổ điển.

## ✨ Tính năng nổi bật

### 1. Trải nghiệm đọc học thuật (Long-form Reading)
*   **Thiết kế tối ưu**: Sử dụng font chữ **Lora (Serif)** cho nội dung bài viết và **Montserrat (Sans-serif)** cho giao diện, đảm bảo sự dễ đọc và chuyên nghiệp.
*   **Bố cục chuyên sâu**: Hệ thống Typography được tinh chỉnh với `max-w-prose`, line-height 1.85, và các hiệu ứng *Drop Cap* (chữ cái đầu dòng lớn).
*   **Nền giấy da (Parchment Texture)**: Tạo cảm giác như đang đọc trên một bản thảo cổ điển, dịu mắt và sang trọng.

### 2. Giao diện thông minh & Tương tác
*   **Mục lục động (Sticky TOC)**: Thanh Sidebar bên trái tự động theo dõi và làm nổi bật phần đang đọc bằng Intersection Observer.
*   **Thanh công cụ đọc (Reading Toolbar)**: Tích hợp ngay trên Header, cho phép:
    *   Điều chỉnh cỡ chữ (90% - 130%) trực tiếp theo ý thích.
    *   Tính năng Chia sẻ (Web Share API) và In ấn chuyên nghiệp.
*   **Lưu vị trí đọc**: Tự động ghi nhớ vị trí cuộn trang qua `localStorage`, cho phép người dùng tiếp tục đọc ở lần truy cập sau.
*   **Tooltip trích dẫn (Citation Tooltips)**: Xem chi tiết tài liệu tham khảo ngay tại chỗ mà không cần cuộn xuống cuối trang.

### 3. Tối ưu hóa kỹ thuật
*   **Performance**: Tốc độ tải trang cực nhanh với Next.js App Router và Static Generation.
*   **Responsive**: Tự động thích ứng từ máy tính để bàn đến thiết bị di động (Navigation Drawer).
*   **Print Mode**: Stylesheet riêng dành cho in ấn, tự động ẩn giao diện web để tạo ra bản in văn bản sạch sẽ.
*   **SEO & Social**: Cấu hình đầy đủ Metadata và ảnh Open Graph cho việc chia sẻ trên mạng xã hội.

## 🛠 Công nghệ sử dụng

*   **Framework**: Next.js 14+ (App Router)
*   **Styling**: Tailwind CSS v4 (với cấu hình `@theme` hiện đại)
*   **Language**: TypeScript
*   **Animation**: CSS Keyframes & Intersection Observer API API
*   **Fonts**: Google Fonts (Lora, Montserrat)

## 📁 Cấu trúc thư mục

```text
src/
├── app/                  # Routes và Layout chính
│   ├── article/          # Trang nội dung khảo luận
│   ├── globals.css       # Hệ thống Design System (Jesuit Red, Gold, etc.)
│   └── layout.tsx        # Cấu hình Metadata toàn cục
├── components/
│   ├── common/           # Các UI components tái sử dụng (Tooltips, Tables, ProgressBar)
│   ├── layout/           # Header, Footer, Sidebar, Mobile Navigation
│   └── sections/         # Các chương nội dung thần học riêng biệt
├── hooks/                # Logic xử lý cuộn, active section và lưu vị trí
├── lib/                  # Cấu hình constants và site metadata
└── content/              # Dữ liệu nội dung khảo luận, bảng biểu và trích dẫn
```

## 🚀 Hướng dẫn khởi chạy

1.  **Cài đặt dependencies**:
    ```bash
    npm install
    ```

2.  **Chạy môi trường phát triển (Dev Mode)**:
    ```bash
    npm run dev
    ```

3.  **Xây dựng bản sản xuất (Production Build)**:
    ```bash
    npm run build
    ```

---

*“Ad Maiorem Dei Gloriam — Vinh danh Thiên Chúa hơn.”*
