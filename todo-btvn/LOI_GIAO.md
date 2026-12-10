# Lời giao cho từng bước

Họ tên: ...
Lớp: ...

Mỗi bước một khung bốn phần, nhỏ hơn khung tổng ở `THIET_KE.md`. Khung bước sau phải nói rõ bước trước đã xong những gì (đó là phần Bối cảnh của nó). Tiêu chí mỗi bước 3 đến 6 gạch. Commit khung của bước **trước khi giao** (`Yêu cầu bước K`); đã commit thì không sửa khối `text` đó nữa, câu sửa gửi thêm cho agent thì ghi vào nhật ký.

## Bước 1

```text
Mục tiêu: Thêm `--han <YYYY-MM-DD>` vào lệnh `add`: kiểm ngày có thật, lưu trường `due` cho việc có hạn và in `Đã thêm #<số>: <tên việc> (hạn <ngày>)`; không có `--han` thì giữ y như bản cũ.

Bối cảnh: App Todo chạy bằng Node 22 trong terminal với `node todo.js <lệnh>`; tệp chính là `todo.js` ở thư mục gốc, đang có ba lệnh `add`, `list`, `done`, dữ liệu trong `todos.json` cùng thư mục. Hiện `add` lấy mọi tham số làm tên việc, in `Đã thêm #<số>: <tên việc>` và lưu mỗi việc dạng `{id, title, done}`. Phiếu kiểm `node kiem_tra.js 1` chạy nhóm 0 (lệnh cũ) và nhóm 1 (add có hạn).

Ràng buộc: Chỉ sửa `todo.js`, không đụng tệp khác. Không cài gói npm, chỉ dùng mô-đun có sẵn của Node. Không đổi cách lưu của việc không hạn: việc thêm không có `--han` không được có trường `due`. Không đổi logic `list`, `done` và không thêm lệnh `due` ở bước này. `--han <ngày>` luôn nằm ở cuối lệnh; phần trước nó là tên việc (có thể nhiều từ, không cần dấu nháy). Ngày đúng `YYYY-MM-DD` và phải có thật trên lịch. Mọi trường hợp lỗi in đúng một dòng lý do, thoát mã 1, dữ liệu giữ nguyên.

Tiêu chí hoàn thành:
- `node todo.js add "Đặt phòng họp" --han 2026-12-20` in đúng `Đã thêm #1: Đặt phòng họp (hạn 2026-12-20)`; `todos.json` có việc #1 với `due` bằng `"2026-12-20"`.
- `node todo.js add "Gửi lịch demo"` không có `--han` vẫn in `Đã thêm #2: Gửi lịch demo` và việc #2 không có trường `due`.
- `node todo.js add "Họp nhóm" --han 20-12-2026`, `node todo.js add "Họp nhóm" --han 2026-02-30` và `node todo.js add "Họp nhóm" --han` đều in đúng một dòng lý do, thoát mã 1, `todos.json` không đổi.
- `node todo.js add "Việc" --han 2024-02-29` in `Đã thêm #1: Việc (hạn 2024-02-29)`; `node todo.js add "Việc" --han 2023-02-29` in đúng một dòng lý do và thoát mã 1.
- `node todo.js add "A" --han 2026-12-20` rồi `node kiem_tra.js 1` in `10/10 tình huống đạt.` (nhóm 0 lệnh cũ và nhóm 1 add có hạn).
- Chép `mau_du_lieu/todos_cu.json` vào `todos.json` rồi `node todo.js list` vẫn in đúng ba dòng cũ như trước khi sửa.
```

## Bước 2

```text
Mục tiêu: Sửa lệnh `list` để việc có hạn in thêm ` (hạn <ngày>)` sau tên, còn việc không có hạn vẫn in y như bản cũ.

Bối cảnh: Bước 1 đã xong: `add ... --han <ngày>` kiểm ngày có thật, lưu trường `due` cho việc có hạn và in kèm hạn; việc thêm không có `--han` không có trường `due` và in như cũ. Hiện `list` in mỗi việc một dòng `#<số> [ ] <tên>` hoặc `#<số> [x] <tên>`, số nhỏ trước. Phiếu kiểm `node kiem_tra.js 2` chạy nhóm 0, 1, 2.

Ràng buộc: Chỉ sửa `todo.js`, không đụng tệp khác. Không cài gói npm, chỉ dùng mô-đun có sẵn của Node. Không đổi cách lưu của `todos.json`. Việc không có trường `due` phải in y như trước, không thừa khoảng trắng. Dữ liệu cũ (không có `due`) phải đọc và in đúng, không sập. Việc đã xong mà có hạn vẫn hiện hạn. Không in gì thêm, không đổi `add`/`done`, không thêm lệnh `due` ở bước này.

Tiêu chí hoàn thành:
- `node todo.js add "A" --han 2026-12-20` rồi `node todo.js add "B"`, sau đó `node todo.js list` in `#1 [ ] A (hạn 2026-12-20)` và `#2 [ ] B`.
- `node todo.js add "A" --han 2026-12-20` rồi `node todo.js done 1`, sau đó `node todo.js list` in `#1 [x] A (hạn 2026-12-20)`.
- Chép `mau_du_lieu/todos_cu.json` vào `todos.json` rồi `node todo.js list` in đúng ba dòng cũ `#1 [ ] Đặt phòng họp`, `#2 [x] Gửi lịch demo`, `#3 [ ] Soát lại báo cáo tuần`.
- `node todo.js add "A"` rồi `node todo.js list` in `#1 [ ] A` không kèm hạn và không thừa khoảng trắng.
- `node todo.js list` rồi `node kiem_tra.js 2` in `14/14 tình huống đạt.` (không còn dòng HỎNG).
```

## Bước 3

```text
Mục tiêu: Thêm lệnh `due [<ngày>]`: in các việc chưa xong, có hạn nhỏ hơn hoặc bằng `<ngày>` (không đưa ngày thì dùng hôm nay), xếp theo hạn tăng dần rồi số nhỏ trước, và đánh dấu `, quá hạn` cho việc có hạn nhỏ hơn `<ngày>`.

Bối cảnh: Bước 1 và 2 đã xong: `add ... --han <ngày>` kiểm ngày có thật, lưu trường `due` và in kèm hạn; `list` hiện thêm ` (hạn <ngày>)` cho việc có hạn, việc không hạn in y như cũ. Dữ liệu mỗi việc có `{id, title, done, due?}` trong `todos.json`; việc không hạn không có `due`. Phiếu kiểm `node kiem_tra.js 3` chạy nhóm 0, 1, 2, 3.

Ràng buộc: Chỉ sửa `todo.js`, không đụng tệp khác. Không cài gói npm, chỉ dùng mô-đun có sẵn của Node. Không đổi cách lưu của `todos.json`. `due` chỉ đọc, không được ghi `todos.json`. Không đổi `add`, `list`, `done`. Ngày đúng `YYYY-MM-DD` và phải có thật; sai định dạng hoặc không có thật thì in đúng một dòng lý do, thoát mã 1. Không có việc nào đến hạn thì in `Không có việc đến hạn.` và thoát mã 0. Mỗi dòng đúng mẫu `#<số> [ ] <tên việc> (hạn <ngày>)`, việc quá hạn thêm `, quá hạn` trước dấu đóng ngoặc.

Tiêu chí hoàn thành:
- Với #1 "Nộp báo cáo" hạn `2026-12-18`, #2 "Họp nhóm" hạn `2026-12-20`, #4 "Đặt vé" hạn `2026-12-18`, #6 đã xong hạn `2026-12-15`: `node todo.js due 2026-12-20` in đúng thứ tự `#1 [ ] Nộp báo cáo (hạn 2026-12-18, quá hạn)`, `#4 [ ] Đặt vé (hạn 2026-12-18, quá hạn)`, `#2 [ ] Họp nhóm (hạn 2026-12-20)`.
- Cùng dữ liệu đó, `node todo.js due 2026-12-31` không in việc đã xong #6 và việc không hạn, nhưng có in dòng của `Việc xa`.
- Khi không việc nào đến hạn, `node todo.js due 2026-12-01` in `Không có việc đến hạn.` và thoát mã 0.
- `node todo.js due 2026-13-40` và `node todo.js due abc` mỗi lệnh in đúng một dòng lý do và thoát mã 1.
- `node todo.js due` không đưa ngày dùng hôm nay: việc có hạn hôm nay được in không kèm `, quá hạn`, việc hạn `2999-01-01` không in.
- `node todo.js due 2026-12-31` không làm đổi `todos.json`; sau đó `node kiem_tra.js 3` in `20/20 tình huống đạt.` (không còn dòng HỎNG).
```
