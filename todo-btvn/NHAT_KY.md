# Nhật ký Bài tổng hợp: hạn của việc

- Họ tên: ...
- Lớp: ...
- Ngày làm: ...

Mỗi bước điền một khối. Cột "Quyết định" chỉ ghi Giữ, Sửa hoặc Loại bỏ. Nếu không thấy chỗ hỏng, ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.

## Bước 1: add có hạn

- Chế độ và mức hỏi trước đã dùng: Không dùng Antigravity — nhánh dự phòng (dự kiến Fast, xin duyệt từng thay đổi tệp)

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 1` | 10/10 đạt; không còn dòng HỎNG |
| Diff | `git status --short`, `git diff --stat` | Chỉ `todo.js` bị đụng (`M todo.js`; 1 file changed, 19 insertions(+), 2 deletions(-)); không có tệp mới |
| Chạy thật | `node todo.js add "Đặt phòng họp" --han 2026-12-20`, `node todo.js add "Gửi lịch demo"`, `node todo.js add "Việc" --han 2026-02-30` | In `Đã thêm #1: Đặt phòng họp (hạn 2026-12-20)`, `Đã thêm #2: Gửi lịch demo`, lỗi một dòng `Ngày không hợp lệ: "2026-02-30".`; `todos.json` có `due` ở #1 và không có trường `due` ở #2 |
| Bản lưu | `git diff --no-index ../ban_luu_b1.txt ../ban_sau_b1.txt` | Không in gì — dữ liệu cũ in y như trước khi sửa |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Chỉ `todo.js` bị sửa, không thêm tệp nào | Giữ | Đúng ràng buộc "chỉ sửa `todo.js`"; không có tệp ngoài phạm vi |
| Hàm `laNgayHopLe` kiểm ngày bằng `Date.UTC` (không chỉ regex) | Giữ | `2026-02-30` bị từ chối; `2024-02-29` hợp lệ còn `2023-02-29` bị từ chối — đúng ngày có thật |
| Việc không hạn không có trường `due` và vẫn in như cũ | Giữ | Tình huống "việc không hạn không có due" đạt; bản lưu dữ liệu cũ giống hệt |
| `--han` chỉ nhận khi nằm ở cuối lệnh; thiếu giá trị sau `--han` là lỗi một dòng, mã 1 | Giữ | Tình huống "thiếu giá trị sau --han" đạt; dữ liệu giữ nguyên |
| Không có bằng chứng trực tiếp từ Antigravity | Giữ | Làm theo nhánh dự phòng của phiếu: ghi lý do, tự viết phần của bước, vẫn kiểm đủ ba nguồn |

Số lượt gửi cho agent: 0 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 10/10 | Sau khi xử lý: 10/10

## Bước 2: list hiện hạn

- Chế độ và mức hỏi trước đã dùng: Không dùng Antigravity — nhánh dự phòng (dự kiến Fast, xin duyệt từng thay đổi tệp)

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 2` | 14/14 đạt; không còn dòng HỎNG |
| Diff | `git status --short`, `git diff --stat` | Chỉ `todo.js` bị đụng (`M todo.js`; 1 file changed, 1 insertion(+), 1 deletion(-)); không có tệp mới |
| Chạy thật | `node todo.js add "A" --han 2026-12-20`, `node todo.js add "B"`, `node todo.js done 1`, `node todo.js list` | In `#1 [x] A (hạn 2026-12-20)` và `#2 [ ] B` — việc có hạn hiện hạn, việc không hạn in y như cũ |
| Bản lưu | `git diff --no-index ../ban_luu_b2.txt ../ban_sau_b2.txt` | Không in gì — dữ liệu cũ in y như trước khi sửa |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Chỉ `todo.js` bị sửa, đúng một dòng trong hàm `list` | Giữ | Đúng ràng buộc "chỉ sửa `todo.js`"; diff nhỏ, dễ đọc |
| Việc không có trường `due` in y như trước, không thừa khoảng trắng | Giữ | Tình huống 1 và 3 của nhóm 2 đạt; bản lưu giống hệt |
| Việc đã xong mà có hạn vẫn hiện hạn | Giữ | Tình huống 2 đạt (`#1 [x] A (hạn 2026-12-20)`) |
| Không đổi cách lưu của `todos.json` | Giữ | Diff chỉ đổi dòng `console.log`; tình huống "done không làm mất hạn" đạt |
| Không có bằng chứng trực tiếp từ Antigravity | Giữ | Làm theo nhánh dự phòng của phiếu: ghi lý do, tự viết phần của bước, vẫn kiểm đủ ba nguồn |

Số lượt gửi cho agent: 0 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 14/14 | Sau khi xử lý: 14/14

## Bước 3: lệnh due

- Chế độ và mức hỏi trước đã dùng: Không dùng Antigravity — nhánh dự phòng (dự kiến Planning, xin duyệt từng lệnh terminal và từng thay đổi tệp)

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 3` | 20/20 đạt; không còn dòng HỎNG |
| Diff | `git status --short`, `git diff --stat` | Chỉ `todo.js` bị đụng (`M todo.js`; 1 file changed, 25 insertions(+), 2 deletions(-)); không có tệp mới |
| Chạy thật | `node todo.js due 2026-12-20`, `node todo.js due 2026-12-01`, `node todo.js due 2026-13-40` sau khi tạo 6 việc mẫu | In đúng thứ tự `#1 [ ] Nộp báo cáo (hạn 2026-12-18, quá hạn)`, `#4 [ ] Đặt vé (hạn 2026-12-18, quá hạn)`, `#2 [ ] Họp nhóm (hạn 2026-12-20)`; lần hai in `Không có việc đến hạn.`; lần ba lỗi một dòng `Ngày không hợp lệ: "2026-13-40".` |
| Bản lưu | `git diff --no-index ../ban_luu_b3.txt ../ban_sau_b3.txt` | Không in gì — dữ liệu cũ in y như trước khi sửa |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Chỉ `todo.js` bị sửa, không thêm tệp nào | Giữ | Đúng ràng buộc "chỉ sửa `todo.js`"; không có tệp ngoài phạm vi |
| `due` chỉ đọc, không gọi `save` | Giữ | Tình huống "due chỉ đọc" đạt; so `todos.json` trước và sau khi chạy `due` thấy giống nhau |
| Lọc đúng `!done && due && due <= ngày`, xếp theo `due` rồi `id`, quá hạn khi `due < ngày` | Giữ | Tình huống so khớp nguyên ba dòng đạt; chạy thật cho đúng thứ tự và đúng dấu `, quá hạn` |
| Tái dùng `laNgayHopLe` của Bước 1 và `homNay` cùng cách tính ngày với bộ kiểm tra | Giữ | `due 2026-13-40` và `due abc` đều lỗi một dòng; tình huống "due không đưa ngày" đạt |
| Không đổi `add`, `list`, `done` | Giữ | Nhóm 0, 1, 2 vẫn đạt toàn bộ sau khi thêm `due` |
| Không có bằng chứng trực tiếp từ Antigravity | Giữ | Làm theo nhánh dự phòng của phiếu: ghi lý do, tự viết phần của bước, vẫn kiểm đủ ba nguồn |

Số lượt gửi cho agent: 0 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 20/20 | Sau khi xử lý: 20/20
