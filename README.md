# Thiệp cưới Xuân Khôi & Thu Hiền

Chạy bằng Node.js 20+ (không cần cài thư viện):

```powershell
npm start
```

Mở http://localhost:3000. Giao diện nằm trong `public/`, sử dụng 10 ảnh do người dùng cung cấp đã chuyển WebP. Cấu trúc theo mẫu Canva: thiệp đầu, bản đồ, lịch cưới, album, RSVP, lời cảm ơn. Không phụ thuộc mã nguồn hay biểu mẫu của trang mẫu.

## Nội dung cần chốt trước khi phát hành

- Hai ngày dương lịch giữ theo yêu cầu: 23/12/2026 và 25/12/2026.
- Âm lịch tạm giữ nguyên lời cung cấp: 16/11 và 17/11 năm Bính Ngọ. Hai cặp ngày chưa được xác nhận, vì khoảng cách dương lịch 2 ngày nhưng âm lịch chỉ 1 ngày.
- Chưa có giờ và loại nghi lễ cho từng ngày, nên không tự đặt giờ hoặc gán nhà trai/nhà gái.
- Bố cô dâu: Ông Hoàng Văn Giang. Các tên phụ huynh khác chưa được cung cấp.
- Bản đồ dùng tìm kiếm địa chỉ, chưa phải ghim chính xác tư gia. Có thể thay URL trong `public/index.html` khi có ghim.

## Phản hồi tham dự

Server nhận POST `/api/rsvp` và lưu từng phản hồi vào `data/rsvp.jsonl` trên máy chạy server. Thư mục này không được phục vụ qua web và được bỏ qua bởi Git. Không gửi dữ liệu về Canva. Chạy trên hosting Node có ổ đĩa lưu bền để nhận và giữ phản hồi; đưa riêng thư mục `public/` lên hosting tĩnh sẽ không lưu được RSVP. Chưa có thông báo email hoặc trang quản trị. Form chỉ báo thành công sau khi server lưu xong.

Muốn chạy ngoài localhost, đặt HOST=0.0.0.0 và PORT theo hosting. Trước khi công khai nên cấu hình HTTPS, giới hạn tần suất gửi tại reverse proxy và sao lưu dữ liệu. Font Google Fonts cần mạng; khi không tải được sẽ dùng font hệ thống.
