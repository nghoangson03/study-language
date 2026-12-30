# Study Language

Web tự học ngoại ngữ, mở là học, không cần cài gì và không cần tài khoản.

Mở trang: https://nghoangson03.github.io/study-language/

## Có gì

- **IELTS**: mục tiêu 7.0 trở lên. Lộ trình 24 tuần bấm là mở đúng bài, 4 đề đủ 4 kỹ năng (luyện từng câu hoặc thi bấm giờ) có bài nghe thu sẵn và giải thích từng câu, bốn kỹ năng, phát âm, từ vựng theo chủ đề, bộ bài tập, **Ngữ pháp A–Z** 39 bài, bảng tiêu chí chấm, nút soát lỗi bài viết, sổ điểm, sổ lỗi, máy tính band
- **VSTEP**: môn riêng cạnh IELTS, lộ trình 4 tuần, cấu trúc đề, máy tính điểm và bậc, 4 bài kỹ năng, vở viết, phòng nói có ghi âm, 4 đề đủ 4 kỹ năng (`data/vstep-en.js`, `data/vstep-de.js`, `js/vstep.js`)
- **Bài đọc và nghe** (dùng chung cho IELTS và VSTEP): 20 bài có giọng đọc, chạm vào từ nào hiện nghĩa từ đó, kèm câu hỏi, từ mới, chép câu, câu hỏi nói
- **Tiếng Trung**: HSK 1–2, tiếng Trung công việc, xuất nhập khẩu, tập viết chữ Hán theo thứ tự nét
- **Tiếng Nhật**: kana, kanji N5, từ vựng N5, tiếng Nhật công việc và IT, xuất nhập khẩu
- **Tiếng Hàn**: hangul, TOPIK I, tiếng Hàn công việc và IT, xuất nhập khẩu

Mỗi môn có trang chính riêng (từ hôm nay, việc học tiếp, luyện nhanh, mục lục), lộ trình theo tuần bấm là mở đúng bài,
thẻ nhớ, bài tập có giải thích từng câu và trò chơi **Chuỗi từ**.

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
| `audio/`, `fonts/` | bài nghe thu sẵn, phông chữ đi kèm trang |
| `data/` | ngữ pháp tiếng Anh, hình minh hoạ, nét chữ Hán và kana (nét chữ chỉ tải khi mở phần viết) |

Trang gồm nhiều file nên khi tải về máy thì giữ nguyên cả thư mục, rồi mở `index.html`.
Sau khi sửa file trong `css/`, `js/` hoặc `data/`, chạy `python tools/stamp.py` để đổi số `?v=`, nếu không trình duyệt còn dùng bản cũ.

| Công cụ | Dùng khi |
| --- | --- |
| `tools/stamp.py` | trước mỗi lần đẩy lên web |
| `tools/kiem-de.js` | thêm hoặc sửa đề IELTS `data/de-*.js` |
| `tools/tu-dien.py` | thêm từ vào từ điển (`tools/tu-dien/*.txt`), tạo lại `data/dict-en.js` |
| `tools/tieng.py` | thu tiếng cho đề nghe (`de`), bài đọc (`lib`), từ vựng (`tu`) |
| `tools/fonts.py` | thêm bài có chữ mới, cắt lại phông trong `fonts/` |

Giọng đọc thu bằng Kokoro-82M (Apache-2.0), phiên âm bằng espeak-ng. Phông chữ theo giấy phép OFL.

## Nguồn nét chữ

- Nét kana và kanji: [KanjiVG](https://kanjivg.tagaini.net/), giấy phép CC BY-SA 3.0
- Nét chữ Hán: [Make Me a Hanzi](https://github.com/skishore/makemeahanzi), hiển thị bằng [Hanzi Writer](https://hanziwriter.org/)
