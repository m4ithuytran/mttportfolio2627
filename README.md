# Portfolio Mai Thuỷ

Website tĩnh, có bản tiếng Việt (`index.html`) và tiếng Anh (`en/index.html`). Không cần cài đặt hay build.

## Đưa lên GitHub Pages

1. Tạo một repository **Public** trên GitHub. Nếu đặt tên là `<tên tài khoản>.github.io` thì địa chỉ web sẽ ngắn nhất.
2. Cách dễ nhất là dùng **GitHub Desktop**: Clone repository về máy, chép toàn bộ nội dung thư mục này vào, bấm **Commit to main** rồi **Push origin**.
3. Nếu tải lên bằng trình duyệt (**Add file > Upload files**), GitHub chỉ nhận 100 file mỗi lần, mà thư mục `assets/img` có hơn 100 file. Bạn kéo thư mục làm nhiều lượt và giữ đúng cấu trúc thư mục.
4. Vào **Settings > Pages**, phần **Source** chọn **Deploy from a branch**, branch **main**, thư mục **/ (root)**, rồi **Save**. Khoảng vài phút sau web sẽ chạy.

`index.html` phải nằm ngay ngoài cùng của repository.

## Muốn sửa

- Chữ: mở `index.html` (Việt) hoặc `en/index.html` (Anh), tìm câu cần sửa. Sửa số liệu thì nhớ sửa cả hai file.
- Màu: đầu file `assets/style.css`, nhóm `:root`.
- Ảnh, video: thay file cùng tên trong `assets/img` và `assets/video`.
- Ảnh xem trước khi gửi link qua Zalo, Facebook: khi đã có địa chỉ web, sửa `og:image` ở đầu hai file HTML thành link đầy đủ, ví dụ `https://<tên tài khoản>.github.io/assets/img/og.jpg`.

## Font

Google Sans và Instrument Serif dùng giấy phép SIL Open Font License. Bản Instrument Serif ở đây đã thêm dấu tiếng Việt và đổi tên thành "MT Serif".
