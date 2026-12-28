# Lương Thị Yến Nhi — Personal Portfolio (Next.js)

Personal Portfolio được xây dựng bằng **Next.js 15 (App Router, TypeScript, Tailwind CSS v4)** cho định hướng **HR Administration & Office Operations**.

## Tính năng chính

- Giao diện 12 trang/phần mang phong cách editorial scrapbook (nền kẻ sọc xanh cốm & kem bơ, trang giấy tái chế, tiêu đề viền xanh cobalt, khung polaroid & tem thư).
- Responsive trên Desktop, Tablet, Mobile và hỗ trợ **Lưu PDF** (`window.print()`).
- Timeline kinh nghiệm tương tác, Modal chi tiết Case Study, Bộ lọc & Lightbox 8 chứng chỉ xác thực.
- Bảo mật quyền riêng tư: ẩn hoàn toàn số định danh cá nhân (CCCD) và ẩn danh dữ liệu nội bộ doanh nghiệp.

## Chạy dự án cục bộ

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:3000`.

## Build & Kiểm tra chất lượng

```bash
npx tsc --noEmit
npm run lint
npm run build
```
