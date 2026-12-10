# Tổng kết

Họ tên: ...
Lớp: ...

## 1. Số liệu

| Bước | Số lượt gửi cho agent | Số lần quay lui | Bộ kiểm tra lúc agent báo xong | Bộ kiểm tra sau xử lý | Tệp bị đổi ngoài `todo.js` |
|---|---|---|---|---|---|
| 1 | 0 (nhánh dự phòng, không dùng Antigravity) | 0 | 10/10 | 10/10 | không |
| 2 | 0 (nhánh dự phòng, không dùng Antigravity) | 0 | 14/14 | 14/14 | không |
| 3 | 0 (nhánh dự phòng, không dùng Antigravity) | 0 | 20/20 | 20/20 | không |

## 2. Thử phá bản cuối

Ít nhất 2 tình huống ngoài bộ kiểm tra. Mỗi tình huống: lệnh, kết quả, và quyết định.

| Tình huống | Lệnh đã chạy | Kết quả | Quyết định (Giữ, Sửa, Loại bỏ) và vì sao |
|---|---|---|---|
| Tên việc rỗng khi chỉ có `--han` | `node todo.js add --han 2026-12-20` | stderr một dòng `Tên việc không được rỗng.`, mã thoát 1; `todos.json` không thêm việc nào | Giữ — đúng quy tắc cũ "tên việc không được rỗng", không có gì phải sửa |
| `--han` không nằm ở cuối | `node todo.js add "A" --han 2026-12-20 thừa` | stderr một dòng `--han phải nằm ở cuối lệnh và cần một ngày sau nó.`, mã thoát 1, dữ liệu giữ nguyên | Giữ — ngoài hợp đồng (hợp đồng nói `--han` luôn ở cuối); báo lỗi rõ còn an toàn hơn tự đoán |
| Ngày không có thật ngoài bộ kiểm tra | `node todo.js add "Năm nhuận" --han 2024-02-29`, `node todo.js add "Không nhuận" --han 2023-02-29`, `node todo.js add "Tháng tư" --han 2026-04-31` | Lần đầu in `Đã thêm #1: Năm nhuận (hạn 2024-02-29)`; hai lần sau lỗi một dòng `Ngày không hợp lệ: "2023-02-29".` và `Ngày không hợp lệ: "2026-04-31".`, mã 1 | Giữ — đúng lịch (2024 nhuận, 2023 không; tháng 4 chỉ có 30 ngày) |
| Tên việc có chứa chữ `--han` | `node todo.js add "Ghi --han trong tên" --han 2026-12-20` | In `Đã thêm #1: Ghi --han trong tên (hạn 2026-12-20)`; `node todo.js list` giữ nguyên tên đầy đủ | Giữ — tách đúng `--han` cuối cùng, không cắt mất tên |
| Biên "hạn đúng hôm nay" | `node todo.js due`, `node todo.js due 2026-12-11`, `node todo.js due 2026-12-09` (hôm nay là 2026-12-10) | Lần đầu chỉ in `#1 [ ] Hạn hôm nay (hạn 2026-12-10)` không có `, quá hạn`; lần hai in `#1 [ ] Hạn hôm nay (hạn 2026-12-10, quá hạn)` rồi `#2 [ ] Hạn mai (hạn 2026-12-11)`; lần ba in `Không có việc đến hạn.` | Giữ — đúng `hạn <= ngày` để đưa vào và `hạn < ngày` để đánh quá hạn |
| `due` với ngày ảo | `node todo.js due 2026-02-30` | stderr một dòng `Ngày không hợp lệ: "2026-02-30".`, mã thoát 1 | Giữ — dùng chung `laNgayHopLe`, không lệch với `add` |

## 3. Dự đoán so với thực tế

Vì không dùng được Antigravity, các rủi ro về hành vi agent không có cơ hội xảy ra; tôi vẫn chủ động kiểm từng chỗ bằng lệnh ghi ở cột cuối.

| Rủi ro đã đoán | Có xảy ra không | Bằng chứng |
|---|---|---|
| Agent in thêm dòng log/DEBUG ngoài mẫu | Không (nhánh dự phòng, không dùng agent) | `node kiem_tra.js 1` đạt 10/10 vì mọi tình huống so khớp nguyên văn stdout; không có dòng lạ |
| Agent kiểm ngày chỉ bằng regex, nhận `2026-02-30` | Không | `node todo.js add "Họp" --han 2026-02-30` in một dòng `Ngày không hợp lệ: "2026-02-30".`, mã 1; thử thêm `2023-02-29`, `2026-04-31` đều bị từ chối |
| Agent thêm `due: null` (hoặc đổi cấu trúc) cho việc không hạn | Không | `node kiem_tra.js 1` tình huống "việc không hạn không có due" đạt; `git diff --no-index ../ban_luu_b1.txt ../ban_sau_b1.txt` không in gì |
| Agent xếp sai thứ tự hoặc so sánh `<`/`>` lệch ở `due` | Không | `node kiem_tra.js 3` đạt 20/20; chạy thật `node todo.js due 2026-12-20` ra đúng thứ tự `#1`, `#4`, `#2` và đúng dấu `, quá hạn` |
| Agent quên loại việc đã xong hoặc việc không hạn ở `due` | Không | `node todo.js due 2026-12-31` không in `Việc đã xong` và `Việc không hạn`, nhưng có in `Việc xa`; tình huống tương ứng đạt |
| Agent cho `due` ghi dữ liệu (gọi `save`) | Không | So `todos.json` trước và sau `node todo.js due 2026-12-31` thấy giống nhau; tình huống "due chỉ đọc" đạt |

Rủi ro không đoán trước: khung Bước 1 của tôi có một gạch tiêu chí chỉ ghi `node kiem_tra.js 1` mà thiếu lệnh `node todo.js ...`, nên `node kiem_khung.js LOI_GIAO.md 3 6 1` báo HỎNG; tôi chỉ thấy khi chạy công cụ và phải thêm `node todo.js add "A" --han 2026-12-20` vào gạch đó trước khi commit. Ngoài ra, `laNgayHopLe` dùng `Date.UTC` nên sẽ từ chối các năm nhỏ hơn 100 (ví dụ `0099-01-01`); tôi chấp nhận vì hợp đồng chỉ dùng năm 4 chữ số hiện đại.

## 4. Một lần "đã xong" nhưng chưa đúng

Ở Bài 4, agent báo "Chạy thử, các test đều qua" nhưng khi tôi đọc `ket_qua_lenh.txt` và chạy lại thì thấy `next` in thừa `DEBUG open = ...` và sập `TypeError` khi mọi việc đã xong; nếu chỉ đọc lời agent thì không phát hiện, phải kiểm bằng kết quả lệnh và chạy thật mới thấy. Trong bài này tôi không dùng Antigravity nên không có lời "đã xong" của agent; lần gần nhất tôi tưởng khung đã xong là khung Bước 1, nhưng `node kiem_khung.js` báo HỎNG một gạch và tôi phải sửa khung trước khi commit.

## 5. Nếu làm lại

1. Dùng Antigravity thật cho cả ba bước (Planning cho Bước 1 và 3, duyệt từng thay đổi), vì nhánh dự phòng không kiểm được các rủi ro về hành vi agent — đúng mục đích của bài.
2. Đưa các ca biên tôi phải tự thử phá (tên rỗng khi chỉ có `--han`, `--han` không ở cuối, `2026-04-31`) vào khung từ đầu để agent không tự chọn hành vi, thay vì chỉ phát hiện ở Chặng 5.
3. So bản lưu ngay sau từng lần sửa nhỏ chứ không chỉ cuối bước, vì Bước 2 chỉ đổi một dòng trong `list` nên rất dễ bỏ qua lỗi làm đổi định dạng dữ liệu cũ.

## 6. Kết quả cuối

Dán vào đây: kết quả `git log --oneline` và dòng cuối của `node kiem_tra.js` (phải `20/20`).

```
072d9aa Bước 3: lệnh due
c72101a Yêu cầu bước 3
6612831 Bước 2: list hiện hạn
ef5bb80 Yêu cầu bước 2
ae2a1e1 Bước 1: add có hạn
bcf4f93 Yêu cầu bước 1
247b524 Thiết kế: hạn của việc
c47b1d7 Điểm xuất phát
```

(Commit thứ 9 — `Tổng kết` — được tạo ngay sau khi lưu tệp này.)

`node kiem_tra.js` → `20/20 tình huống đạt.`
