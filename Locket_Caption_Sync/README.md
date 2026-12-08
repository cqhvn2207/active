# Locket SIUUU - kiểm thử caption gốc bằng Shadowrocket

Đây là module bổ sung thử nghiệm, không thay đổi file V4 đang dùng và không thêm cơ chế mở khóa tính năng. Chỉ dùng cho caption/bài đăng của chính bạn. Chưa xác minh khả năng hiển thị trên iPhone người nhận.

## A. Caption động

1. Upload LocketCaptionSync.js và LocketCaptionSync.sgmodule vào thư mục gốc repo cqhvn2207/active (main).
2. Import module: https://raw.githubusercontent.com/cqhvn2207/active/main/LocketCaptionSync.sgmodule
3. Bật module, mở lại Locket và chọn một caption động có sẵn (ví dụ tin nóng nếu được hỗ trợ). Nếu Locket gọi generateCaption và trả cấu trúc văn bản được hỗ trợ, chữ sẽ thành 🐐 SIUUUUUU! ⚽.
4. Đăng ảnh thử không nhạy cảm; xem từ một tài khoản nhận đồng ý kiểm thử, không dùng module; kiểm tra lại sau khi làm mới. Tắt module bổ sung sau khi thử vì mọi caption động khớp schema đều có thể bị sửa khi bật.

Không sửa trạng thái API, ID, request body, token, không lưu hay gửi dữ liệu ra ngoài bằng script. Không sửa mảng trích dẫn. Nếu API không có trường văn bản được nhận diện hoặc trả lỗi, script giữ nguyên. MITM api.locketcamera.com mở rộng phạm vi giải mã của Shadowrocket; không bật Capture toàn bộ request chứa thông tin cá nhân. Không có bảo đảm máy chủ lưu caption được sửa.

## B. Thử icon CR7 bằng HTTPS (riêng biệt)

1. Upload cr7-siu.png lên repo cqhvn2207/active/main.
2. Trong LocketSiuuu.js đang dùng, tìm overlay_id caption:selfhost_cr7_siu và thay riêng giá trị icon.data (data:image/png;base64,...) bằng https://raw.githubusercontent.com/cqhvn2207/active/main/cr7-siu.png. Giữ nguyên type: 'image', source: 'url'.
3. Đăng ảnh thử với caption SIUUU như bình thường. Nếu vẫn không hiện ở máy nhận, khả năng lỗi không chỉ do ảnh Base64. GitHub sẽ nhận metadata tải icon như IP nếu client tải ảnh; không có upload ảnh Locket qua đường dẫn này.

Hai phép thử độc lập; thử A và B trên hai bài đăng khác nhau. Không dùng lại backend hoặc script generateCaption của tác giả. Không thể bắt buộc máy chủ Locket công nhận overlay_id tự tạo bằng module này.

## Kiểm thử

node test.cjs — kiểm tra các phản hồi giả lập. Không phải kiểm thử thiết bị hay API thật.
