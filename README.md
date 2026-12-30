# Study Language

Web tự học ngoại ngữ, mở là học, không cần cài gì và không cần tài khoản.

Mở trang: https://nghoangson03.github.io/study-language/

## Có gì

- **IELTS**: mục tiêu 7.0 trở lên. Bốn kỹ năng, phát âm, 282 cụm từ theo chủ đề, 22 bộ bài tập, **Ngữ pháp A–Z** 39 bài (mỗi bài có hình minh hoạ, ví dụ bấm nghe được, bài kiểm tra 6 câu; kiểm tra tổng hợp 20 câu), sổ điểm thi thử, sổ lỗi, đồng hồ thi, máy tính band
- **VSTEP**: môn riêng cạnh IELTS, lộ trình 4 tuần, cấu trúc đề, máy tính điểm và bậc, 4 bài kỹ năng, vở viết, phòng nói có ghi âm, 4 đề đủ 4 kỹ năng làm được hai kiểu (ôn từng câu, thi thử bấm giờ). Nội dung ở `data/vstep-en.js` (đề 1, bài tập) và `data/vstep-de.js` (đề 2–4), phần chạy ở `js/vstep.js`
- **Tiếng Trung**: HSK 1–2, tiếng Trung công việc, xuất nhập khẩu, tập viết chữ Hán theo thứ tự nét
- **Tiếng Nhật**: kana, kanji N5, từ vựng N5, tiếng Nhật công việc và IT, xuất nhập khẩu
- **Tiếng Hàn**: hangul, TOPIK I, tiếng Hàn công việc và IT, xuất nhập khẩu

Mỗi môn có trang chính riêng (từ hôm nay, việc học tiếp, luyện nhanh, mục lục), lộ trình theo tuần bấm là mở đúng bài,
thẻ nhớ, bài tập có giải thích từng câu, trò chơi **Chuỗi từ** và trang tài liệu chính thức.

Bấm `Ctrl K` (hoặc nút kính lúp) để tìm bài, từ vựng của cả bốn thứ tiếng. Mục **Cài đặt** có ba màu nền (tối, sáng, giấy),
cỡ chữ, giọng và tốc độ đọc.

## Trên điện thoại

- Thẻ nhớ: chạm để lật, vuốt phải là nhớ rồi, vuốt trái là chưa nhớ
- Làm bài: lời giải và nút Câu tiếp hiện ở đáy màn, lỡ tải lại trang vẫn làm tiếp đúng câu
- Học được khi mất mạng: mở trang một lần lúc có mạng, những lần sau không có mạng vẫn vào học. Có mạng thì trang tự lấy bản mới
- Không nghe thấy tiếng: vào Cài đặt, mở phần hướng dẫn bật giọng đọc cho iPhone và Android
- Thêm ra màn hình chính để mở như một ứng dụng. iPhone: trong Safari bấm Chia sẻ, chọn Thêm vào MH chính. Android: menu của Chrome, chọn Thêm vào màn hình chính

Trên iPhone, ứng dụng ở màn hình chính lưu tiến độ riêng với Safari: tải bản sao lưu ở Safari rồi nạp vào ứng dụng nếu muốn mang tiến độ sang.

## Tiến độ học

Lưu trong trình duyệt của người dùng (localStorage), không gửi lên máy chủ. Mục **Cài đặt** có nút **Tải bản sao lưu**
và **Nạp bản sao lưu** để giữ lại hoặc chuyển sang máy khác.

## Các file

| Chỗ | Nội dung |
| --- | --- |
| `index.html` | khung trang và nội dung các mục tiếng Anh |
| `css/` | màu, chữ, bố cục; `phone.css` chỉ dùng cho màn hẹp và máy cảm ứng |
| `js/` | phần chạy: điều hướng, bài tập, thẻ nhớ, trò chơi, tìm kiếm, từng thứ tiếng |
| `manifest.webmanifest`, `img/` | tên và biểu tượng khi thêm ra màn hình chính |
| `sw.js` | giữ một bản trong máy để học khi mất mạng |
| `data/` | ngữ pháp tiếng Anh, hình minh hoạ, nét chữ Hán và kana (nét chữ chỉ tải khi mở phần viết) |

Trang gồm nhiều file nên khi tải về máy thì giữ nguyên cả thư mục, rồi mở `index.html`.
Khi sửa một file trong `css/`, `js/` hoặc `data/`, đổi luôn số `?v=` của file đó trong `index.html` để trình duyệt không dùng bản cũ.

## Nguồn nét chữ

- Nét kana và kanji: [KanjiVG](https://kanjivg.tagaini.net/), giấy phép CC BY-SA 3.0
- Nét chữ Hán: [Make Me a Hanzi](https://github.com/skishore/makemeahanzi), hiển thị bằng [Hanzi Writer](https://hanziwriter.org/)
