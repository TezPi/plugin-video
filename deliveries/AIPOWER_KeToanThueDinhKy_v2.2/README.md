# AIPOWER Finance – Kế toán thuế định kỳ · v2.2

Video 74 s, 1920×1080, 30 fps, giọng HN – Minh Quân (Vbee).

| Thư mục | Nội dung |
|---|---|
| `video/` | `AIPOWER_KeToanThue_v2.2.mp4`: bản xem trước hoàn chỉnh (−14,3 LUFS, h264 + AAC) |
| `after-effects/` | Bộ dựng project After Effects: script `ae/AIPOWER_KeToanThueDinhKy_build.jsx` + `assets/` (font, hình, âm thanh, VO) |
| `code/` | Mã nguồn của dự án (bản chụp từ `projects/AIPOWER_KeToanThueDinhKy/`): timeline, renderer Remotion, bộ sinh script AE, công cụ QA, tài liệu |

## Mở trong After Effects (2023 trở lên)

1. Cài 5 font Be Vietnam Pro trong `after-effects/assets/fonts/`, rồi khởi động lại After Effects.
2. **File › New › New Project.**
3. **File › Scripts › Run Script File…**, chọn `after-effects/ae/AIPOWER_KeToanThueDinhKy_build.jsx`. Giữ nguyên cấu trúc thư mục: script tự tìm `../assets`.
4. Script dựng toàn bộ project và lưu `AIPOWER_KeToanThueDinhKy.aep` ngay trong `after-effects/`. Khi xong sẽ hiện thông báo `build: ok — … 0 warning(s)`.

File `.aep` chỉ tạo được bên trong After Effects. Script này đã được chạy thử trên mô phỏng AE (0 cảnh báo) nhưng chưa chạy trên AE thật. Lần đầu, hãy kiểm tra các mục trong bảng "Check on the first real run" ở `code/README.md`.

## Dựng lại từ code

Xem `code/README.md` (cài đặt, dựng timeline, render, kiểm tra âm lượng và QA). Ghi chú biên tập: `code/EDITOR_NOTES.md`.

Thư mục này được tạo bằng `bash projects/AIPOWER_KeToanThueDinhKy/tools/make_delivery.sh v2.2`.
