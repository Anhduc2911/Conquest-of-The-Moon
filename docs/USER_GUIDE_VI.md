# Hướng dẫn sử dụng SAE1-lunarnavigator

## 1. Mục tiêu
Website là prototype hỗ trợ tìm hiểu bài toán lựa chọn khu vực hạ cánh ở cực Nam Mặt Trăng. Giao diện minh họa ba yếu tố chính: địa hình, chiếu sáng Mặt Trời và khả năng nhìn thấy Trái Đất.

## 2. Các bước thao tác
1. **Chọn khu vực khảo sát:** chọn một trong các vùng Site 01, 04, 07, 11, 20 hoặc 23. Đây là các tên khu vực xuất hiện trong bộ sản phẩm LOLA South Pole do NASA GSFC PGDA công bố.
2. **Chọn thời điểm UTC:** nhập ngày và giờ muốn khảo sát. Phiên bản demo chỉ hiển thị thời điểm đã chọn, chưa dùng thời gian đó để tính lại thiên thể.
3. **Chọn chế độ xem:** chọn Mặt Trời, Trái Đất hoặc Cả hai. Nút Cả hai giúp so sánh trực quan hai marker trên cùng biểu đồ.
4. **Đọc biểu đồ chân trời:** trục ngang là phương vị (azimuth), trục dọc là góc cao (elevation). Đường màu cát là đường chân trời địa hình giả lập; đường đứt là mặt phẳng ngang 0°.
5. **Đọc thẻ thông tin:** góc cao dương và cao hơn đường địa hình trong mô hình đơn giản có nghĩa thiên thể không bị địa hình che khuất theo phép kiểm tra hình học đơn giản.
6. **Mở Nguồn dữ liệu:** nhấn các liên kết NASA/JPL để đọc nguồn gốc và loại dữ liệu trước khi sử dụng trong báo cáo.

## 3. Cách hiểu các thuật ngữ
- **Azimuth / phương vị:** góc chỉ hướng quanh người quan sát, thường quy ước từ hướng Bắc và tăng theo chiều kim đồng hồ.
- **Elevation / góc cao:** góc của thiên thể so với mặt phẳng ngang tại điểm quan sát.
- **Terrain horizon / chân trời địa hình:** góc cao lớn nhất của địa hình theo một phương vị nhất định; núi hoặc miệng hố có thể che khuất thiên thể dù góc cao của nó lớn hơn 0°.
- **LOLA:** Lunar Orbiter Laser Altimeter, thiết bị đo cao laser trên tàu Lunar Reconnaissance Orbiter (LRO).
- **DEM/LDEM:** mô hình số độ cao bề mặt.
- **SPICE:** hệ thống dữ liệu phụ trợ và thư viện tính hình học quan sát do NASA/JPL NAIF phát triển.

## 4. Giới hạn của phiên bản hiện tại
- Các tọa độ, góc cao và đường địa hình trong `static/js/app.js` là dữ liệu minh họa.
- Bộ chọn ngày giờ chưa kết nối với ephemeris/SPICE.
- Chưa tải và xử lý GeoTIFF LOLA trong trình duyệt hoặc backend.
- Chưa tính tỷ lệ chiếu sáng theo thời gian, che khuất đĩa Trái Đất/Mặt Trời, hoặc ngân sách đường truyền vô tuyến.
- Vì vậy, website hiện dùng để trình diễn giao diện và giải thích workflow, không dùng để khuyến nghị điểm hạ cánh thực tế.

## 5. Chạy website trên Windows
```powershell
py -m pip install -r requirements.txt
py app.py
```
Mở `http://127.0.0.1:5000`.

## 6. Định hướng nâng cấp dữ liệu khoa học
1. Tải LDEM/GeoTIFF và slope/uncertainty từ NASA PGDA LOLA.
2. Ghi lại phiên bản dataset, hệ tọa độ, pixel size, reference frame và ngày truy cập.
3. Dùng SPICE kernels để tính vector Mặt Trời và Trái Đất ở đúng thời điểm UTC.
4. Chuyển vector sang hệ tọa độ địa phương tại điểm khảo sát để tính azimuth/elevation.
5. So sánh góc cao thiên thể với terrain horizon theo cùng azimuth; với Trái Đất cần xét kích thước đĩa và tiêu chí liên lạc.
6. Kiểm chứng kết quả với sản phẩm illumination/earth visibility của NASA và công bố sai số.

## 7. Tài liệu gốc
- NASA Space Apps Challenge 2026 — Lunar Landing Site Navigator: https://www.spaceappschallenge.org/2026/challenges/lunar-landing-site-navigator/
- NASA GSFC PGDA — High-Resolution LOLA Topography for Lunar South Pole Sites: https://pgda.gsfc.nasa.gov/products/78
- NASA GSFC PGDA — South Pole Landing Site LOLA DEMs: https://pgda.gsfc.nasa.gov/data/LOLA_5mpp/
- NASA GSFC PGDA — Lunar Polar Illumination: https://pgda.gsfc.nasa.gov/products/69
- NASA/JPL NAIF — SPICE: https://naif.jpl.nasa.gov/naif/
- NASA — The Lunar South Pole Region: https://www.nasa.gov/reference/moonbase-environment/
- NASA Science — LRO Spacecraft & Instruments: https://science.nasa.gov/mission/lro/spacecraft-and-instruments/

**Ghi công:** SAE1-lunarnavigator là prototype độc lập của nhóm. NASA/JPL là nguồn dữ liệu và tài liệu tham khảo; việc trích dẫn không hàm ý NASA bảo trợ hoặc chứng nhận ứng dụng.
