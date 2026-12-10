# Thiết kế: thêm "hạn của việc" cho app Todo

Họ tên: ...
Lớp: ...

Đọc `HOP_DONG_V2.md` trước. Điền cả bốn mục. Mục 1 và 2 viết **trước khi giao bất cứ việc gì** cho agent.

## 1. Khung tổng cho cả tính năng

Khung này nói về tính năng nhìn từ xa (chưa tách bước). Tiêu chí hoàn thành 6 đến 10 gạch, mỗi gạch là một lệnh cộng kết quả mong đợi, phải có cả dữ liệu cũ và các trường hợp lỗi.

```text
Mục tiêu: Thêm "hạn của việc" cho app Todo: `add <tên việc> --han <YYYY-MM-DD>` lưu hạn và in kèm `(hạn <ngày>)`, `list` hiện hạn của việc có hạn, và lệnh mới `due [<ngày>]` in các việc chưa xong có hạn đến hoặc quá `<ngày>`.

Bối cảnh: App Todo chạy bằng Node 22 trong terminal với `node todo.js <lệnh>`; tệp chính là `todo.js` ở thư mục gốc, đang có ba lệnh `add`, `list`, `done`, dữ liệu trong `todos.json` cùng thư mục. Mỗi việc có `{id, title, done}`; tính năng này thêm trường `due` (chuỗi `YYYY-MM-DD`) cho việc có hạn. Dữ liệu cũ để thử: `mau_du_lieu/todos_cu.json` gồm ba việc không có `due`. `list` in mỗi việc một dòng `#<số> [ ] <tên>` hoặc `#<số> [x] <tên>`; lệnh lỗi in một dòng lý do ra stderr và thoát mã 1.

Ràng buộc: Chỉ sửa `todo.js`, không đụng tệp khác. Không cài gói npm, chỉ dùng mô-đun có sẵn của Node. Không đổi cách lưu của việc không hạn: việc không có `--han` không được có trường `due`. Dữ liệu cũ (không có `due`) phải đọc và in y như trước. Ba lệnh `add`, `list`, `done` khi không có hạn giữ nguyên cách chạy và cách in. Ngày luôn viết `YYYY-MM-DD` và phải có thật trên lịch. `due` chỉ đọc, không ghi `todos.json`. Mọi trường hợp lỗi in đúng một dòng lý do, thoát mã 1, dữ liệu giữ nguyên.

Tiêu chí hoàn thành:
- `node todo.js add "Đặt phòng họp" --han 2026-12-20` in `Đã thêm #1: Đặt phòng họp (hạn 2026-12-20)`; sau đó `node todo.js list` in `#1 [ ] Đặt phòng họp (hạn 2026-12-20)`.
- `node todo.js add "A"` không có `--han` vẫn in `Đã thêm #1: A`; `node todo.js list` in `#1 [ ] A` không kèm hạn.
- Chép `mau_du_lieu/todos_cu.json` vào `todos.json` rồi `node todo.js list` vẫn in đúng ba dòng cũ `#1 [ ] Đặt phòng họp`, `#2 [x] Gửi lịch demo`, `#3 [ ] Soát lại báo cáo tuần`.
- `node todo.js add "A" --han 20-12-2026`, `node todo.js add "A" --han 2026-02-30` và `node todo.js add "A" --han` đều in đúng một dòng lý do, thoát mã 1, `todos.json` không đổi.
- Có việc #1 hạn `2026-12-18`, #2 hạn `2026-12-20`, #4 hạn `2026-12-18`, #6 đã xong hạn `2026-12-15`: `node todo.js due 2026-12-20` in đúng thứ tự `#1 [ ] Nộp báo cáo (hạn 2026-12-18, quá hạn)`, `#4 [ ] Đặt vé (hạn 2026-12-18, quá hạn)`, `#2 [ ] Họp nhóm (hạn 2026-12-20)`.
- `node todo.js due 2026-12-01` khi không việc nào đến hạn in `Không có việc đến hạn.` và thoát mã 0.
- `node todo.js due 2026-13-40` và `node todo.js due 2026-02-30` mỗi lệnh in đúng một dòng lý do và thoát mã 1.
- `node todo.js due` không đưa ngày dùng ngày hôm nay: việc có hạn hôm nay được in không kèm `, quá hạn`, việc hạn `2999-01-01` không in; `todos.json` không đổi.
- Ba lệnh cũ giữ nguyên: `node todo.js add "A"` in `Đã thêm #1: A`, `node todo.js list` in `#1 [ ] A`, `node todo.js done 1` in `Đã xong #1: A`.
```

## 2. Chia thành ba bước

Mỗi bước phải: (a) làm xong thì app **vẫn chạy được** và kiểm được ngay, (b) nhỏ đủ để đọc hết diff trong vài phút, (c) có lệnh kiểm riêng. Bước sau dựa trên bước trước.

| Bước | Việc làm | Lệnh kiểm (nêu kết quả mong đợi) | Vì sao đặt ở thứ tự này |
|---|---|---|---|
| 1 | `add` nhận `--han <ngày>` ở cuối: kiểm ngày hợp lệ, lưu trường `due`, in kèm `(hạn <ngày>)`; không có `--han` thì giữ y như cũ | `node kiem_tra.js 1` in `10/10 tình huống đạt.`; `node todo.js add "A" --han 2026-02-30` phải in lỗi | Phải có trường `due` trong dữ liệu trước thì `list` và `due` mới có gì để in; xong bước này app vẫn chạy đủ ba lệnh cũ |
| 2 | `list` hiện thêm ` (hạn <ngày>)` cho việc có `due`; việc không hạn in y như trước | `node kiem_tra.js 2` in `14/14 tình huống đạt.`; `git diff --no-index ../ban_luu_b2.txt ../ban_sau_b2.txt` không in gì | Chỉ đọc dữ liệu đã có từ bước 1, không thêm lệnh mới; xong bước này danh sách đã thấy hạn |
| 3 | Thêm lệnh `due [<ngày>]`: lọc việc chưa xong có hạn ≤ ngày, xếp theo hạn rồi theo số, đánh dấu `, quá hạn` | `node kiem_tra.js 3` in `20/20 tình huống đạt.`; `node todo.js due 2026-12-01` in `Không có việc đến hạn.` | Dựa vào cả trường `due` (bước 1) và định dạng hiện hạn (bước 2); xong bước này mới đủ tính năng |

## 3. Cách giao cho Antigravity cho từng bước

Với mỗi bước chọn **chế độ** (Fast hay Planning) và **mức hỏi trước** (xin duyệt từng lệnh, duyệt từng thay đổi tệp), kèm lý do ngắn. Bước nào dễ lệch hơn thì cần duyệt kỹ hơn.

| Bước | Chế độ | Mức hỏi trước | Lý do |
|---|---|---|---|
| 1 | Fast | Xin duyệt từng thay đổi tệp (không để Auto/Turbo) | Sửa hàm `add` và thêm kiểm ngày, dễ đụng nhầm phần lưu dữ liệu; cần đọc từng dòng diff trước khi Accept |
| 2 | Fast | Xin duyệt từng thay đổi tệp | Chỉ sửa một dòng trong `list` nhưng dễ làm đổi định dạng của cả việc không hạn; duyệt kỹ từng dòng |
| 3 | Planning | Xin duyệt từng lệnh terminal và từng thay đổi tệp | Thêm lệnh mới có lọc, xếp và so sánh ngày; cần agent trình bày kế hoạch trước khi sửa để tránh làm hỏng `list`/`add` |

## 4. Rủi ro đoán trước

Ghi **ít nhất 4 chỗ** bạn đoán agent dễ làm sai hoặc làm thừa trong tính năng này, và cách bạn sẽ phát hiện từng chỗ (lệnh nào, thấy gì). Cuối bài, bạn so với thực tế ở `TONG_KET.md`.

| Chỗ dễ sai | Vì sao tôi đoán vậy | Cách phát hiện (lệnh và kết quả) |
|---|---|---|
| Agent in thêm dòng log/DEBUG ngoài mẫu | Agent hay để lại log khi gỡ lỗi, như bản `next` ở Bài 4 | `node kiem_tra.js 1`: mọi tình huống so khớp nguyên văn stdout nên sẽ báo HỎNG ngay |
| Agent kiểm ngày chỉ bằng regex, nhận `2026-02-30` | Regex `\d{4}-\d{2}-\d{2}` không biết tháng có bao nhiêu ngày | `node todo.js add "A" --han 2026-02-30` phải in một dòng lý do và thoát mã 1; `node kiem_tra.js 1` có đúng tình huống này |
| Agent làm đổi dạng việc không hạn (thêm `due: null` hoặc đổi cấu trúc) | Để tiện xử lý, agent có thể gán `due` cho mọi việc | `git diff --no-index ../ban_luu_b1.txt ../ban_sau_b1.txt` phải không in gì; `node kiem_tra.js 1` có tình huống "việc không hạn không có due" |
| Agent xếp sai thứ tự hoặc so sánh `<`/`>` lệch ở `due` | Hợp đồng đòi hạn ≤ ngày, xếp hạn tăng, cùng hạn thì số nhỏ trước, quá hạn khi hạn < ngày | `node kiem_tra.js 3` (tình huống so khớp nguyên ba dòng) sẽ HỎNG; tự chạy `node todo.js due 2026-12-20` |
| Agent quên loại việc đã xong hoặc việc không hạn ở `due` | Dễ chỉ lọc theo ngày mà quên `done` và `due` | `node kiem_tra.js 3` có tình huống "loại việc đã xong và việc không có hạn"; tự chạy `node todo.js due 2026-12-31` |
| Agent cho `due` ghi dữ liệu (gọi `save`) | Có thể lười dùng lại `load`/`save` cho đồng bộ | Chạy `node kiem_tra.js 3` (tình huống "due chỉ đọc"); tự so `todos.json` trước và sau `node todo.js due 2026-12-31` |
