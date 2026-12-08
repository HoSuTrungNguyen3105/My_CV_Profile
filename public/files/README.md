# public/files — File tĩnh cho web CV

Hai file trong thư mục này được web dùng trực tiếp. Muốn cập nhật bản thật,
chỉ cần **ghi đè (overwrite) đúng tên file** rồi commit/push lại:

| File | Dùng ở đâu | Cách cập nhật |
|------|-----------|----------------|
| `Ho_Su_Trung_Nguyen_CV.pdf` | Nút "Tải CV" (Download CV) trên Header — tải file này về | Xuất CV thật thành PDF và lưu đè đúng tên `Ho_Su_Trung_Nguyen_CV.pdf` |
| `bank-qr.png` | Tab "Hỗ trợ tôi" (Support me) trên Header — modal hiện mã QR ngân hàng này | Lưu ảnh QR ngân hàng thật (vuông, PNG) với đúng tên `bank-qr.png` vào thư mục này (file chưa có sẵn — xem file mẫu `bank-qr.svg`) |

Hai file hiện tại là **file mẫu (sample)**:
- PDF là bản CV rút gọn để web chạy được ngay.
- QR mẫu đang là file `bank-qr.svg` có chữ "SAMPLE - REPLACE WITH YOUR BANK QR" (bản mẫu dạng SVG vì kho code không đẩy file PNG mẫu lên được). Khi chưa có `bank-qr.png`, web tự hiện bản mẫu SVG này; chỉ cần thêm file `bank-qr.png` thật vào là web tự dùng QR thật.

Đường dẫn web sau khi build: `/files/Ho_Su_Trung_Nguyen_CV.pdf` và `/files/bank-qr.png`.
