# SAE1-lunarnavigator — Streamlit

Ứng dụng được đóng gói để chạy trên Streamlit Community Cloud. Giao diện HTML/CSS/JavaScript gốc được nhúng trong Streamlit Components; không cần Flask hoặc Gunicorn để chạy trên Streamlit.

## Deploy trên Streamlit Community Cloud

1. Giải nén ZIP và đưa **toàn bộ nội dung bên trong** lên thư mục gốc của một GitHub repository.
2. Mở https://share.streamlit.io/ và chọn **Create app**.
3. Chọn repository, branch (thường là `main`).
4. Đặt **Main file path** là `app.py`.
5. Chọn **Deploy**.

## Chạy trên máy tính

```bash
python -m pip install -r requirements.txt
streamlit run app.py
```

## Cấu trúc cần giữ nguyên

```text
app.py
requirements.txt
README.md
templates/index.html
static/css/style.css
static/js/app.js
docs/USER_GUIDE_VI.md
docs/USER_GUIDE_EN.md
```

Không xóa hoặc đổi vị trí thư mục `templates` và `static`, vì `app.py` đọc các tệp giao diện từ những đường dẫn này.

## Lưu ý khoa học

Đây là concept prototype. Các tọa độ, góc cao và terrain profile trong `static/js/app.js` là dữ liệu minh họa; ứng dụng chưa ingest NASA LOLA DEM hoặc tính hình học Mặt Trời/Trái Đất bằng SPICE. Không dùng cho quyết định hạ cánh thực tế.
