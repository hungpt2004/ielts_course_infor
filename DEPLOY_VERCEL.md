# Hướng dẫn Deploy website IELTS DIEM QUYNH lên Vercel

Dự án đã được cấu hình sẵn file `vercel.json` (tự động rewrite SPA cho React Router tránh lỗi `404` khi tải lại các trang `/courses/intensive`, `/roadmap`, `/policies`, kèm cache tối ưu cho thư mục `/assets/`).

---

## Cách 1 (Khuyên dùng): Deploy tự động qua GitHub + Vercel Dashboard

Phù hợp nhất để mỗi lần bạn chỉnh sửa nội dung và `git push`, Vercel sẽ tự động build và cập nhật website mới.

### Bước 1: Đưa dự án lên GitHub
Mở PowerShell tại thư mục `d:\WorkSpace\WEBSITE_CUA_BINH` và chạy lần lượt:

```powershell
git init
git add .
git commit -m "Initial commit: IELTS DIEM QUYNH website"
git branch -M main
```

Tạo một repository mới trên [GitHub](https://github.com/new) (ví dụ `ielts-diem-quynh-web`), sau đó gắn remote và đẩy code lên:

```powershell
git remote add origin https://github.com/<TEN_GITHUB_CUA_BAN>/ielts-diem-quynh-web.git
git push -u origin main
```

### Bước 2: Kết nối & Deploy trên Vercel
1. Truy cập https://vercel.com và đăng nhập bằng tài khoản **GitHub**.
2. Chọn **Add New... → Project**.
3. Tìm repository `ielts-diem-quynh-web` và bấm **Import**.
4. Kiểm tra các thông số (Vercel tự động nhận từ `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Mở mục **Environment Variables** và thêm các biến môi trường sau:

| Tên biến (Key) | Giá trị (Value) | Ghi chú |
| :--- | :--- | :--- |
| `VITE_USE_REMOTE_API` | `false` | Giữ `false` cho chế độ web tĩnh |
| `VITE_FANPAGE_URL` | `https://www.facebook.com/profile.php?id=61577778647681` | Link Fanpage chính thức |
| `VITE_REGISTRATION_FORM_URL` | *(để trống hoặc dán link Google Form)* | Nếu để trống, web mở Form dự toán mẫu |
| `VITE_API_BASE_URL` | `http://localhost:8080/api` | Dùng sau này nếu có backend |

6. Bấm **Deploy** và chờ khoảng 30–60 giây để nhận đường dẫn dạng `https://ielts-diem-quynh-web.vercel.app`.

---

## Cách 2: Deploy trực tiếp từ máy tính bằng Vercel CLI (nhanh nhất, không cần GitHub)

Mở PowerShell tại thư mục `d:\WorkSpace\WEBSITE_CUA_BINH`:

1. Đăng nhập Vercel (mở trình duyệt xác nhận 1 lần):
   ```powershell
   npx vercel login
   ```
2. Deploy bản xem thử (Preview):
   ```powershell
   npx vercel
   ```
   *(Trả lời `Y` cho "Set up and deploy", giữ nguyên các thiết lập mặc định vì đã có `vercel.json`.)*
3. Deploy bản chính thức (Production):
   ```powershell
   npx vercel --prod
   ```

---

## Checklist kiểm tra sau khi Deploy
- [ ] Trang chủ `/` tải nhanh, ảnh Hero & 4 card **Lộ trình IELTS 6.5+** hiển thị đầy đủ, hiệu ứng hover mượt.
- [ ] Thử mở trực tiếp hoặc nhấn **F5** tại các đường dẫn `/courses`, `/courses/intensive`, `/roadmap`, `/policies` để xác nhận không bị lỗi `404`.
- [ ] Kiểm tra nút **Fanpage** mở đúng trang Facebook chính thức và nút **Đăng ký tư vấn** mở modal ước tính học phí (-200K) chính xác.

## Cập nhật sau khi đã lên mạng
- **Thêm link Google Form chính thức:** Vào **Vercel Dashboard → Project → Settings → Environment Variables**, sửa `VITE_REGISTRATION_FORM_URL` rồi bấm **Redeploy** ở tab **Deployments**.
- **Gắn tên miền riêng (VD: `ieltsdiemquynh.vn`):** Vào **Settings → Domains → Add** và trỏ DNS theo hướng dẫn của Vercel (tự động cấp chứng chỉ HTTPS miễn phí).
