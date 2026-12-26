(function(){
'use strict';
/* ===== Tiếng Nhật: từ | cách đọc kana | Hán Việt | nghĩa ===== */
const JRAW_N5 = `私|わたし|TƯ|tôi
あなた|あなた|—|bạn, anh, chị (tránh dùng với cấp trên)
彼|かれ|BỈ|anh ấy
彼女|かのじょ|BỈ NỮ|cô ấy; bạn gái
人|ひと|NHÂN|người
男|おとこ|NAM|đàn ông
女|おんな|NỮ|phụ nữ
子供|こども|TỬ CUNG|trẻ con
友達|ともだち|HỮU ĐẠT|bạn bè
先生|せんせい|TIÊN SINH|giáo viên; bác sĩ (cách gọi)
学生|がくせい|HỌC SINH|học sinh, sinh viên
会社員|かいしゃいん|HỘI XÃ VIÊN|nhân viên công ty
医者|いしゃ|Y GIẢ|bác sĩ
外国人|がいこくじん|NGOẠI QUỐC NHÂN|người nước ngoài
家族|かぞく|GIA TỘC|gia đình
兄弟|きょうだい|HUYNH ĐỆ|anh chị em
父|ちち|PHỤ|bố (của mình)
母|はは|MẪU|mẹ (của mình)
お父さん|おとうさん|PHỤ|bố (của người khác; khi gọi bố)
お母さん|おかあさん|MẪU|mẹ (của người khác; khi gọi mẹ)
兄|あに|HUYNH|anh trai (của mình)
姉|あね|TỶ|chị gái (của mình)
弟|おとうと|ĐỆ|em trai
妹|いもうと|MUỘI|em gái
一|いち|NHẤT|một
二|に|NHỊ|hai
三|さん|TAM|ba
四|よん|TỨ|bốn (よん / し)
五|ご|NGŨ|năm
六|ろく|LỤC|sáu
七|なな|THẤT|bảy (なな / しち)
八|はち|BÁT|tám
九|きゅう|CỬU|chín (きゅう / く)
十|じゅう|THẬP|mười
百|ひゃく|BÁCH|trăm
千|せん|THIÊN|nghìn
万|まん|VẠN|vạn (10.000)
円|えん|VIÊN|yên (tiền Nhật)
一つ|ひとつ|NHẤT|một cái (đếm chung)
二つ|ふたつ|NHỊ|hai cái
三つ|みっつ|TAM|ba cái
四つ|よっつ|TỨ|bốn cái
五つ|いつつ|NGŨ|năm cái
一人|ひとり|NHẤT NHÂN|một người
二人|ふたり|NHỊ NHÂN|hai người
三人|さんにん|TAM NHÂN|ba người
四人|よにん|TỨ NHÂN|bốn người
何人|なんにん|HÀ NHÂN|mấy người
一枚|いちまい|NHẤT MAI|một tờ, một tấm (vật mỏng: giấy, vé, áo)
一本|いっぽん|NHẤT BẢN|một cái (vật dài: chai, bút, ô)
三本|さんぼん|TAM BẢN|ba cái (vật dài)
六本|ろっぽん|LỤC BẢN|sáu cái (vật dài)
一個|いっこ|NHẤT CÁ|một cái (vật nhỏ, tròn)
三匹|さんびき|TAM THẤT|ba con (con vật nhỏ)
一回|いっかい|NHẤT HỒI|một lần
一階|いっかい|NHẤT GIAI|tầng một
三階|さんがい|TAM GIAI|tầng ba
一歳|いっさい|NHẤT TUẾ|một tuổi
八歳|はっさい|BÁT TUẾ|tám tuổi
二十歳|はたち|NHỊ THẬP TUẾ|hai mươi tuổi
今日|きょう|KIM NHẬT|hôm nay
明日|あした|MINH NHẬT|ngày mai
昨日|きのう|TẠC NHẬT|hôm qua
今|いま|KIM|bây giờ
朝|あさ|TRIỀU|buổi sáng
昼|ひる|TRÚ|buổi trưa
晩|ばん|VÃN|buổi tối
夜|よる|DẠ|ban đêm
今朝|けさ|KIM TRIỀU|sáng nay
今晩|こんばん|KIM VÃN|tối nay
午前|ごぜん|NGỌ TIỀN|buổi sáng (AM)
午後|ごご|NGỌ HẬU|buổi chiều (PM)
毎日|まいにち|MỖI NHẬT|mỗi ngày
毎朝|まいあさ|MỖI TRIỀU|mỗi sáng
時間|じかん|THỜI GIAN|thời gian; tiếng đồng hồ
何時|なんじ|HÀ THỜI|mấy giờ
四時|よじ|TỨ THỜI|4 giờ
七時|しちじ|THẤT THỜI|7 giờ
九時|くじ|CỬU THỜI|9 giờ
一分|いっぷん|NHẤT PHÂN|1 phút
三分|さんぷん|TAM PHÂN|3 phút
十分|じゅっぷん|THẬP PHÂN|10 phút (đọc じゅうぶん thì nghĩa là “đủ”)
半|はん|BÁN|rưỡi, một nửa
週末|しゅうまつ|CHU MẠT|cuối tuần
先週|せんしゅう|TIÊN CHU|tuần trước
来週|らいしゅう|LAI CHU|tuần sau
来月|らいげつ|LAI NGUYỆT|tháng sau
去年|きょねん|KHỨ NIÊN|năm ngoái
今年|ことし|KIM NIÊN|năm nay
来年|らいねん|LAI NIÊN|năm sau
一日|ついたち|NHẤT NHẬT|ngày mùng 1 (trong tháng)
二日|ふつか|NHỊ NHẬT|ngày mùng 2; hai ngày
三日|みっか|TAM NHẬT|ngày mùng 3; ba ngày
八日|ようか|BÁT NHẬT|ngày mùng 8; tám ngày
十日|とおか|THẬP NHẬT|ngày mùng 10; mười ngày
二十日|はつか|NHỊ THẬP NHẬT|ngày 20; hai mươi ngày
誕生日|たんじょうび|ĐẢN SINH NHẬT|sinh nhật
月曜日|げつようび|NGUYỆT DIỆU NHẬT|thứ Hai
火曜日|かようび|HỎA DIỆU NHẬT|thứ Ba
水曜日|すいようび|THỦY DIỆU NHẬT|thứ Tư
木曜日|もくようび|MỘC DIỆU NHẬT|thứ Năm
金曜日|きんようび|KIM DIỆU NHẬT|thứ Sáu
土曜日|どようび|THỔ DIỆU NHẬT|thứ Bảy
日曜日|にちようび|NHẬT DIỆU NHẬT|Chủ nhật
春|はる|XUÂN|mùa xuân
夏|なつ|HẠ|mùa hè
秋|あき|THU|mùa thu
冬|ふゆ|ĐÔNG|mùa đông
家|いえ|GIA|nhà
学校|がっこう|HỌC HIỆU|trường học
大学|だいがく|ĐẠI HỌC|đại học
会社|かいしゃ|HỘI XÃ|công ty
駅|えき|DỊCH|nhà ga
病院|びょういん|BỆNH VIỆN|bệnh viện
銀行|ぎんこう|NGÂN HÀNH|ngân hàng
図書館|としょかん|ĐỒ THƯ QUÁN|thư viện
店|みせ|ĐIẾM|cửa hàng
公園|こうえん|CÔNG VIÊN|công viên
部屋|へや|BỘ ỐC|căn phòng
トイレ|トイレ|—|nhà vệ sinh
道|みち|ĐẠO|con đường
町|まち|ĐINH|thị trấn, khu phố
国|くに|QUỐC|đất nước
日本|にほん|NHẬT BẢN|Nhật Bản
ベトナム|ベトナム|—|Việt Nam
日本語|にほんご|NHẬT BẢN NGỮ|tiếng Nhật
英語|えいご|ANH NGỮ|tiếng Anh
上|うえ|THƯỢNG|trên
下|した|HẠ|dưới
前|まえ|TIỀN|trước
後ろ|うしろ|HẬU|phía sau
右|みぎ|HỮU|bên phải
左|ひだり|TẢ|bên trái
中|なか|TRUNG|bên trong
外|そと|NGOẠI|bên ngoài
水|みず|THỦY|nước
お茶|おちゃ|TRÀ|trà (xanh)
コーヒー|コーヒー|—|cà phê
お酒|おさけ|TỬU|rượu (nói chung); rượu sake
ご飯|ごはん|PHẠN|cơm; bữa ăn
昼ご飯|ひるごはん|TRÚ PHẠN|bữa trưa
パン|パン|—|bánh mì
肉|にく|NHỤC|thịt
魚|さかな|NGƯ|cá
野菜|やさい|DÃ THÁI|rau
果物|くだもの|QUẢ VẬT|hoa quả
卵|たまご|NOÃN|trứng
料理|りょうり|LIỆU LÝ|món ăn; việc nấu ăn
本|ほん|BẢN|sách
辞書|じしょ|TỪ THƯ|từ điển
新聞|しんぶん|TÂN VĂN|báo
手紙|てがみ|THỦ CHỈ|thư tay
写真|しゃしん|TẢ CHÂN|ảnh
電話|でんわ|ĐIỆN THOẠI|điện thoại
パソコン|パソコン|—|máy tính cá nhân
車|くるま|XA|ô tô
電車|でんしゃ|ĐIỆN XA|tàu điện
自転車|じてんしゃ|TỰ CHUYỂN XA|xe đạp
バス|バス|—|xe buýt
飛行機|ひこうき|PHI HÀNH CƠ|máy bay
お金|おかね|KIM|tiền
傘|かさ|TẢN|cái ô
時計|とけい|THỜI KẾ|đồng hồ
机|つくえ|KỶ|cái bàn
椅子|いす|Ỷ TỬ|cái ghế
服|ふく|PHỤC|quần áo
靴|くつ|NGOA|giày
花|はな|HOA|hoa
天気|てんき|THIÊN KHÍ|thời tiết
雨|あめ|VŨ|mưa
雪|ゆき|TUYẾT|tuyết
風邪|かぜ|PHONG TÀ|cảm lạnh
山|やま|SƠN|núi
川|かわ|XUYÊN|sông
海|うみ|HẢI|biển
橋|はし|KIỀU|cây cầu
犬|いぬ|KHUYỂN|con chó
猫|ねこ|MIÊU|con mèo
病気|びょうき|BỆNH KHÍ|bệnh
名前|なまえ|DANH TIỀN|tên
仕事|しごと|SĨ SỰ|công việc
勉強|べんきょう|MIỄN CƯỜNG|việc học
休み|やすみ|HƯU|ngày nghỉ; giờ nghỉ
旅行|りょこう|LỮ HÀNH|du lịch
映画|えいが|ÁNH HỌA|phim
音楽|おんがく|ÂM NHẠC|âm nhạc
行く|いく|HÀNH|đi
来る|くる|LAI|đến
帰る|かえる|QUY|về (nhà, nước)
食べる|たべる|THỰC|ăn
飲む|のむ|ẨM|uống
見る|みる|KIẾN|xem, nhìn
聞く|きく|VĂN|nghe; hỏi
読む|よむ|ĐỘC|đọc
書く|かく|THƯ|viết
話す|はなす|THOẠI|nói chuyện
言う|いう|NGÔN|nói
買う|かう|MÃI|mua
会う|あう|HỘI|gặp
待つ|まつ|ĐÃI|đợi
持つ|もつ|TRÌ|cầm, mang
起きる|おきる|KHỞI|thức dậy
寝る|ねる|TẨM|ngủ, đi ngủ
働く|はたらく|ĐỘNG|làm việc
休む|やすむ|HƯU|nghỉ
始まる|はじまる|THỦY|(việc gì) bắt đầu
終わる|おわる|CHUNG|kết thúc
する|する|—|làm
分かる|わかる|PHÂN|hiểu
知る|しる|TRI|biết
ある|ある|—|có (đồ vật, sự kiện)
いる|いる|—|có, ở (người, con vật)
住む|すむ|TRÚ|sống, cư trú
使う|つかう|SỬ|sử dụng
作る|つくる|TÁC|làm ra, chế tạo; nấu
教える|おしえる|GIÁO|dạy; chỉ cho
習う|ならう|TẬP|học (từ ai đó)
覚える|おぼえる|GIÁC|nhớ, học thuộc
忘れる|わすれる|VONG|quên
入る|はいる|NHẬP|vào
出る|でる|XUẤT|ra; rời đi; dự (họp)
出す|だす|XUẤT|lấy ra; nộp; gửi đi
遊ぶ|あそぶ|DU|chơi
歩く|あるく|BỘ|đi bộ
乗る|のる|THỪA|lên (xe), đi (xe, tàu)
降りる|おりる|GIÁNG|xuống (xe, tàu)
降る|ふる|GIÁNG|rơi (mưa, tuyết)
開ける|あける|KHAI|mở
浴びる|あびる|DỤC|tắm (vòi sen): シャワーを浴びる
借りる|かりる|TÁ|mượn
撮る|とる|TOÁT|chụp (ảnh)
大きい|おおきい|ĐẠI|to
小さい|ちいさい|TIỂU|nhỏ
新しい|あたらしい|TÂN|mới
古い|ふるい|CỔ|cũ
高い|たかい|CAO|cao; đắt
安い|やすい|AN|rẻ
長い|ながい|TRƯỜNG|dài
早い|はやい|TẢO|sớm
速い|はやい|TỐC|nhanh
遅い|おそい|TRÌ|muộn; chậm
近い|ちかい|CẬN|gần
遠い|とおい|VIỄN|xa
多い|おおい|ĐA|nhiều
少ない|すくない|THIỂU|ít
暑い|あつい|THỬ|nóng (thời tiết)
寒い|さむい|HÀN|lạnh (thời tiết)
熱い|あつい|NHIỆT|nóng (khi chạm; đồ ăn, đồ uống)
冷たい|つめたい|LÃNH|lạnh (khi chạm; đồ uống)
おいしい|おいしい|—|ngon
忙しい|いそがしい|MANG|bận
楽しい|たのしい|LẠC|vui
面白い|おもしろい|DIỆN BẠCH|thú vị, hay
難しい|むずかしい|NAN|khó
易しい|やさしい|DỊ|dễ
白い|しろい|BẠCH|trắng
いい|いい|—|tốt (phủ định: よくない)
好き|すき|HẢO|thích (tính từ な)
嫌い|きらい|HIỀM|ghét (tính từ な)
上手|じょうず|THƯỢNG THỦ|giỏi (tính từ な)
下手|へた|HẠ THỦ|kém (tính từ な)
元気|げんき|NGUYÊN KHÍ|khỏe (tính từ な)
静か|しずか|TĨNH|yên tĩnh (tính từ な)
有名|ゆうめい|HỮU DANH|nổi tiếng (tính từ な)
便利|べんり|TIỆN LỢI|tiện lợi (tính từ な)
綺麗|きれい|KỶ LỆ|đẹp; sạch (tính từ な)
暇|ひま|HẠ|rảnh (tính từ な)
大丈夫|だいじょうぶ|ĐẠI TRƯỢNG PHU|không sao, ổn (tính từ な)
大変|たいへん|ĐẠI BIẾN|vất vả (tính từ な); rất
何|なに|HÀ|cái gì
誰|だれ|THÙY|ai
どこ|どこ|—|ở đâu
いつ|いつ|—|khi nào
いくら|いくら|—|bao nhiêu tiền
いくつ|いくつ|—|bao nhiêu cái; mấy tuổi
どのくらい|どのくらい|—|khoảng bao lâu, bao nhiêu
どうして|どうして|—|tại sao
どう|どう|—|thế nào
どんな|どんな|—|như thế nào (+ danh từ)
どちら|どちら|—|cái nào (trong hai); phía nào (lịch sự)
これ|これ|—|cái này
それ|それ|—|cái đó
あれ|あれ|—|cái kia
どれ|どれ|—|cái nào (trong ba trở lên)
ここ|ここ|—|chỗ này
そこ|そこ|—|chỗ đó
あそこ|あそこ|—|chỗ kia
こちら|こちら|—|phía này; vị này (lịch sự)
よく|よく|—|thường, hay; (hiểu) rõ
あまり|あまり|—|không … lắm (đi với phủ định)
全然|ぜんぜん|TOÀN NHIÊN|hoàn toàn không (đi với phủ định)
とても|とても|—|rất
もう|もう|—|đã … rồi; thêm (もう一度)
まだ|まだ|—|vẫn còn; chưa
少し|すこし|THIỂU|một chút
ちょっと|ちょっと|—|một chút (khẩu ngữ)
たくさん|たくさん|—|nhiều
いつも|いつも|—|luôn luôn
時々|ときどき|THỜI THỜI|thỉnh thoảng
すぐ|すぐ|—|ngay lập tức
ゆっくり|ゆっくり|—|thong thả, chậm rãi
一緒に|いっしょに|NHẤT TỰ|cùng nhau
一番|いちばん|NHẤT PHIÊN|nhất, số một
はい|はい|—|vâng, có
いいえ|いいえ|—|không
おはようございます|おはようございます|—|chào buổi sáng
こんにちは|こんにちは|—|xin chào (ban ngày)
こんばんは|こんばんは|—|chào buổi tối
さようなら|さようなら|—|tạm biệt
ありがとうございます|ありがとうございます|—|cảm ơn
すみません|すみません|—|xin lỗi; xin phép (khi gọi)
失礼します|しつれいします|THẤT LỄ|xin phép (khi vào/ra phòng)
お願いします|おねがいします|NGUYỆN|nhờ anh/chị, làm ơn
はじめまして|はじめまして|—|rất vui được gặp (lần đầu)
よろしくお願いします|よろしくおねがいします|NGUYỆN|mong được giúp đỡ
いただきます|いただきます|—|xin mời (nói trước khi ăn)
ごちそうさまでした|ごちそうさまでした|—|cảm ơn vì bữa ăn (nói sau khi ăn)
お疲れ様です|おつかれさまです|BÌ DẠNG|anh/chị vất vả rồi (chào đồng nghiệp)`;

const JRAW_WORK = `会議|かいぎ|HỘI NGHỊ|cuộc họp
会議室|かいぎしつ|HỘI NGHỊ THẤT|phòng họp
打ち合わせ|うちあわせ|ĐẢ HỢP|buổi trao đổi, họp ngắn
議事録|ぎじろく|NGHỊ SỰ LỤC|biên bản cuộc họp
報告|ほうこく|BÁO CÁO|báo cáo
連絡|れんらく|LIÊN LẠC|liên lạc
相談|そうだん|TƯƠNG ĐÀM|trao đổi, xin ý kiến
確認|かくにん|XÁC NHẬN|xác nhận, kiểm tra
資料|しりょう|TƯ LIỆU|tài liệu
締め切り|しめきり|ĐẾ THIẾT|hạn chót (deadline)
予定|よてい|DỰ ĐỊNH|dự định, lịch
上司|じょうし|THƯỢNG TY|cấp trên
部下|ぶか|BỘ HẠ|cấp dưới
同僚|どうりょう|ĐỒNG LIÊU|đồng nghiệp
部長|ぶちょう|BỘ TRƯỞNG|trưởng phòng (trưởng bộ phận)
社長|しゃちょう|XÃ TRƯỞNG|giám đốc (chủ tịch công ty)
お客様|おきゃくさま|KHÁCH DẠNG|quý khách
担当|たんとう|ĐẢM ĐƯƠNG|phụ trách; người phụ trách
名刺|めいし|DANH THÍCH|danh thiếp
営業|えいぎょう|DOANH NGHIỆP|kinh doanh, bán hàng (bộ phận sales)
経理|けいり|KINH LÝ|kế toán
人事|じんじ|NHÂN SỰ|nhân sự
残業|ざんぎょう|TÀN NGHIỆP|làm thêm giờ
給料|きゅうりょう|CẤP LIỆU|lương
有給休暇|ゆうきゅうきゅうか|HỮU CẤP HƯU HẠ|nghỉ phép có lương
在宅勤務|ざいたくきんむ|TẠI TRẠCH CẦN VỤ|làm việc tại nhà
出社|しゅっしゃ|XUẤT XÃ|đến công ty làm việc
遅刻|ちこく|TRÌ KHẮC|đi muộn
休憩|きゅうけい|HƯU KHẾ|nghỉ giải lao
面接|めんせつ|DIỆN TIẾP|phỏng vấn
履歴書|りれきしょ|LÝ LỊCH THƯ|sơ yếu lý lịch
出張|しゅっちょう|XUẤT TRƯƠNG|đi công tác
契約|けいやく|KHẾ ƯỚC|hợp đồng
見積もり|みつもり|KIẾN TÍCH|báo giá
納期|のうき|NẠP KỲ|thời hạn giao hàng
品質|ひんしつ|PHẨM CHẤT|chất lượng
工場|こうじょう|CÔNG TRƯỜNG|nhà máy
製品|せいひん|CHẾ PHẨM|sản phẩm
売上|うりあげ|MẠI THƯỢNG|doanh thu
利益|りえき|LỢI ÍCH|lợi nhuận
開発|かいはつ|KHAI PHÁT|phát triển (sản phẩm, phần mềm)
設計|せっけい|THIẾT KẾ|thiết kế
仕様書|しようしょ|SĨ DẠNG THƯ|tài liệu đặc tả (spec)
進捗|しんちょく|—|tiến độ
課題|かだい|KHÓA ĐỀ|vấn đề cần giải quyết; bài tập
対応|たいおう|ĐỐI ỨNG|xử lý, ứng phó
修正|しゅうせい|TU CHÍNH|sửa (lỗi, tài liệu)
不具合|ふぐあい|BẤT CỤ HỢP|lỗi, trục trặc
障害|しょうがい|CHƯỚNG HẠI|sự cố (hệ thống)
バグ|バグ|—|bug, lỗi phần mềm
テスト|テスト|—|kiểm thử
リリース|リリース|—|phát hành (release)
更新|こうしん|CANH TÂN|cập nhật; gia hạn
保存|ほぞん|BẢO TỒN|lưu (file)
削除|さくじょ|TƯỚC TRỪ|xóa
設定|せってい|THIẾT ĐỊNH|cài đặt
画面|がめん|HỌA DIỆN|màn hình
機能|きのう|CƠ NĂNG|chức năng
本番環境|ほんばんかんきょう|BẢN PHIÊN HOÀN CẢNH|môi trường thật (production)
サーバー|サーバー|—|máy chủ
パスワード|パスワード|—|mật khẩu
ログイン|ログイン|—|đăng nhập
検討|けんとう|KIỂM THẢO|xem xét, cân nhắc
承認|しょうにん|THỪA NHẬN|phê duyệt
導入|どうにゅう|ĐẠO NHẬP|đưa vào áp dụng
データ|データ|—|dữ liệu
分析|ぶんせき|PHÂN TÍCH|phân tích
ユーザー|ユーザー|—|người dùng
ゲーム|ゲーム|—|game
課金|かきん|KHÓA KIM|trả phí, nạp tiền (trong game)
広告|こうこく|QUẢNG CÁO|quảng cáo
企画|きかく|XÍ HỌA|lên kế hoạch, ý tưởng
翻訳|ほんやく|PHIÊN DỊCH|biên dịch (văn bản)
通訳|つうやく|THÔNG DỊCH|phiên dịch (nói)
メール|メール|—|email
件名|けんめい|KIỆN DANH|tiêu đề (email)
返信|へんしん|PHẢN TÍN|trả lời (email, tin nhắn)
送信|そうしん|TỐNG TÍN|gửi (email, dữ liệu)
添付|てんぷ|THIÊM PHÓ|đính kèm
スケジュール|スケジュール|—|lịch trình
お世話になっております|おせわになっております|THẾ THOẠI|cảm ơn anh/chị đã luôn giúp đỡ (câu mở đầu email, điện thoại)
承知しました|しょうちしました|THỪA TRI|tôi đã rõ (trang trọng)
かしこまりました|かしこまりました|—|vâng, tôi đã rõ (với khách, cấp trên)
申し訳ありません|もうしわけありません|THÂN DỊCH|tôi thành thật xin lỗi (trang trọng)
お先に失礼します|おさきにしつれいします|TIÊN THẤT LỄ|tôi xin phép về trước`;

/* kanji | Hán Việt | On | Kun | nghĩa | ví dụ */
const JKANJI = `一|NHẤT|イチ・イツ|ひと・ひと(つ)|một|一月 いちがつ
二|NHỊ|ニ|ふた・ふた(つ)|hai|二人 ふたり
三|TAM|サン|み・みっ(つ)|ba|三日 みっか
四|TỨ|シ|よ・よん・よっ(つ)|bốn|四月 しがつ
五|NGŨ|ゴ|いつ・いつ(つ)|năm|五日 いつか
六|LỤC|ロク|む・むっ(つ)|sáu|六本 ろっぽん
七|THẤT|シチ|なな・なな(つ)・なの|bảy|七時 しちじ
八|BÁT|ハチ|や・やっ(つ)・よう|tám|八日 ようか
九|CỬU|キュウ・ク|ここの・ここの(つ)|chín|九時 くじ
十|THẬP|ジュウ・ジッ|とお・と|mười|十日 とおか
百|BÁCH|ヒャク|—|trăm|三百 さんびゃく
千|THIÊN|セン|ち|nghìn|三千 さんぜん
万|VẠN|マン・バン|—|vạn (10.000)|一万円 いちまんえん
円|VIÊN|エン|まる(い)|yên; tròn|百円 ひゃくえん
日|NHẬT|ニチ・ジツ|ひ・か|ngày; mặt trời|毎日 まいにち
月|NGUYỆT|ゲツ・ガツ|つき|tháng; mặt trăng|月曜日 げつようび
火|HỎA|カ|ひ|lửa|火曜日 かようび
水|THỦY|スイ|みず|nước|水曜日 すいようび
木|MỘC|モク・ボク|き|cây|木曜日 もくようび
金|KIM|キン・コン|かね・かな|vàng; tiền|お金 おかね
土|THỔ|ド・ト|つち|đất|土曜日 どようび
曜|DIỆU|ヨウ|—|ngày trong tuần|日曜日 にちようび
週|CHU|シュウ|—|tuần|来週 らいしゅう
年|NIÊN|ネン|とし|năm|来年 らいねん
時|THỜI|ジ|とき|giờ; lúc|時間 じかん
間|GIAN|カン・ケン|あいだ・ま|khoảng giữa; khoảng thời gian|時間 じかん
分|PHÂN|ブン・フン・プン|わ(かる)・わ(ける)|phút; hiểu; chia|五分 ごふん
半|BÁN|ハン|なか(ば)|một nửa|三時半 さんじはん
今|KIM|コン・キン|いま|bây giờ|今月 こんげつ
午|NGỌ|ゴ|—|giờ ngọ, buổi trưa|午後 ごご
前|TIỀN|ゼン|まえ|trước|午前 ごぜん
後|HẬU|ゴ・コウ|あと・うし(ろ)・のち|sau|午後 ごご
毎|MỖI|マイ|—|mỗi|毎朝 まいあさ
何|HÀ|カ|なに・なん|cái gì|何時 なんじ
人|NHÂN|ジン・ニン|ひと|người|日本人 にほんじん
男|NAM|ダン・ナン|おとこ|nam, đàn ông|男の人 おとこのひと
女|NỮ|ジョ・ニョ|おんな|nữ, phụ nữ|女の子 おんなのこ
子|TỬ|シ・ス|こ|con, trẻ con|子供 こども
父|PHỤ|フ|ちち|bố|父母 ふぼ
母|MẪU|ボ|はは|mẹ|お母さん おかあさん
友|HỮU|ユウ|とも|bạn|友達 ともだち
先|TIÊN|セン|さき|trước; tiên|先生 せんせい
生|SINH|セイ・ショウ|い(きる)・う(まれる)・なま|sống; sinh ra; sống (chưa nấu)|学生 がくせい
学|HỌC|ガク|まな(ぶ)|học|大学 だいがく
校|HIỆU|コウ|—|trường|学校 がっこう
名|DANH|メイ・ミョウ|な|tên|名前 なまえ
語|NGỮ|ゴ|かた(る)|ngôn ngữ|日本語 にほんご
本|BẢN|ホン|もと|sách; gốc|日本 にほん
国|QUỐC|コク|くに|đất nước|外国 がいこく
大|ĐẠI|ダイ・タイ|おお・おお(きい)|to, lớn|大学 だいがく
小|TIỂU|ショウ|ちい(さい)・こ・お|nhỏ|小学校 しょうがっこう
中|TRUNG|チュウ|なか|giữa, trong|中国 ちゅうごく
上|THƯỢNG|ジョウ|うえ・うわ・かみ・あ(がる)・のぼ(る)|trên|上手 じょうず
下|HẠ|カ・ゲ|した・しも・さ(がる)・くだ(る)・お(りる)|dưới|地下鉄 ちかてつ
左|TẢ|サ|ひだり|trái|左手 ひだりて
右|HỮU|ウ・ユウ|みぎ|phải|右手 みぎて
外|NGOẠI|ガイ・ゲ|そと・ほか|ngoài|外国人 がいこくじん
東|ĐÔNG|トウ|ひがし|phía đông|東京 とうきょう
西|TÂY|セイ・サイ|にし|phía tây|西口 にしぐち
南|NAM|ナン|みなみ|phía nam|南口 みなみぐち
北|BẮC|ホク|きた|phía bắc|北口 きたぐち
山|SƠN|サン|やま|núi|富士山 ふじさん
川|XUYÊN|セン|かわ|sông|小川 おがわ
田|ĐIỀN|デン|た|ruộng|田中 たなか
町|ĐINH|チョウ|まち|thị trấn, khu phố|下町 したまち
村|THÔN|ソン|むら|làng|村長 そんちょう
道|ĐẠO|ドウ|みち|con đường|歩道 ほどう
花|HOA|カ|はな|hoa|花見 はなみ
空|KHÔNG|クウ|そら・あ(く)・から|bầu trời; trống|空港 くうこう
天|THIÊN|テン|あめ・あま|trời|天気 てんき
気|KHÍ|キ・ケ|—|khí; tinh thần|元気 げんき
雨|VŨ|ウ|あめ・あま|mưa|大雨 おおあめ
電|ĐIỆN|デン|—|điện|電話 でんわ
車|XA|シャ|くるま|xe|電車 でんしゃ
駅|DỊCH|エキ|—|nhà ga|駅前 えきまえ
行|HÀNH|コウ・ギョウ|い(く)・おこな(う)|đi; tiến hành|銀行 ぎんこう
来|LAI|ライ|く(る)・き(ます)|đến|来年 らいねん
見|KIẾN|ケン|み(る)|nhìn|見学 けんがく
聞|VĂN|ブン・モン|き(く)|nghe|新聞 しんぶん
言|NGÔN|ゲン・ゴン|い(う)・こと|nói|言葉 ことば
話|THOẠI|ワ|はな(す)・はなし|nói chuyện|電話 でんわ
読|ĐỘC|ドク|よ(む)|đọc|読書 どくしょ
書|THƯ|ショ|か(く)|viết|辞書 じしょ
食|THỰC|ショク|た(べる)|ăn|食事 しょくじ
飲|ẨM|イン|の(む)|uống|飲み物 のみもの
買|MÃI|バイ|か(う)|mua|買い物 かいもの
休|HƯU|キュウ|やす(む)|nghỉ|休日 きゅうじつ
入|NHẬP|ニュウ|はい(る)・い(れる)|vào|入口 いりぐち
出|XUẤT|シュツ|で(る)・だ(す)|ra|出口 でぐち
立|LẬP|リツ|た(つ)・た(てる)|đứng|国立 こくりつ
高|CAO|コウ|たか(い)|cao; đắt|高校 こうこう
安|AN|アン|やす(い)|rẻ; yên ổn|安心 あんしん
新|TÂN|シン|あたら(しい)|mới|新聞 しんぶん
古|CỔ|コ|ふる(い)|cũ|中古 ちゅうこ
長|TRƯỜNG|チョウ|なが(い)|dài; người đứng đầu|社長 しゃちょう
早|TẢO|ソウ|はや(い)|sớm|早朝 そうちょう
多|ĐA|タ|おお(い)|nhiều|多分 たぶん
少|THIỂU|ショウ|すく(ない)・すこ(し)|ít|少年 しょうねん
明|MINH|メイ・ミョウ|あか(るい)・あ(ける)|sáng|説明 せつめい
白|BẠCH|ハク・ビャク|しろ・しろ(い)|trắng|白い しろい
青|THANH|セイ|あお・あお(い)|xanh|青空 あおぞら
赤|XÍCH|セキ|あか・あか(い)|đỏ|赤ちゃん あかちゃん
夕|TỊCH|セキ|ゆう|chiều tối|夕方 ゆうがた
会|HỘI|カイ・エ|あ(う)|gặp; hội|会社 かいしゃ
社|XÃ|シャ|やしろ|công ty; xã hội; đền|会社 かいしゃ
店|ĐIẾM|テン|みせ|cửa hàng|店員 てんいん
家|GIA|カ・ケ|いえ・や|nhà|家族 かぞく
物|VẬT|ブツ・モツ|もの|đồ vật|荷物 にもつ
力|LỰC|リョク・リキ|ちから|sức lực|電力 でんりょく
文|VĂN|ブン・モン|ふみ|câu văn; văn|作文 さくぶん
字|TỰ|ジ|—|chữ|漢字 かんじ
音|ÂM|オン・イン|おと・ね|âm thanh|音楽 おんがく
犬|KHUYỂN|ケン|いぬ|con chó|子犬 こいぬ
口|KHẨU|コウ・ク|くち|miệng; cửa|入口 いりぐち
目|MỤC|モク|め|mắt; thứ (thứ tự)|一つ目 ひとつめ
耳|NHĨ|ジ|みみ|tai|耳鼻科 じびか
手|THỦ|シュ|て|tay|上手 じょうず
足|TÚC|ソク|あし・た(りる)|chân; đủ|一足 いっそく`;

/* ===== Ngữ pháp N5 (kèm dòng đọc kana) ===== */
const JGRAMMAR = [
 {lv:'N5',t:'Câu danh từ: N1 は N2 です',f:'N1 は N2 です / ではありません (じゃありません)',x:'は là trợ từ chủ đề, viết là “ha” nhưng đọc là “wa”. です làm câu lịch sự; phủ định là ではありません, nói chuyện thì じゃありません hoặc じゃないです.',ex:[['私はベトナム人です。','わたしはベトナムじんです。','Tôi là người Việt Nam.'],['田中さんは先生ではありません。','たなかさんはせんせいではありません。','Anh Tanaka không phải là giáo viên.']],vn:'Không dùng さん cho chính mình: nói 私はグエンです, không nói グエンさんです.'},
 {lv:'N5',t:'Câu hỏi với か',f:'Câu + か。',x:'Thêm か vào cuối câu để hỏi, không đảo trật tự từ. Trả lời: はい、そうです / いいえ、違います. Với câu hỏi có từ để hỏi (何, 誰, どこ…), từ để hỏi đứng đúng vị trí của thông tin cần hỏi.',ex:[['田中さんは会社員ですか。','たなかさんはかいしゃいんですか。','Anh Tanaka là nhân viên công ty à?'],['はい、そうです。','はい、そうです。','Vâng, đúng vậy.'],['トイレはどこですか。','トイレはどこですか。','Nhà vệ sinh ở đâu?']],vn:''},
 {lv:'N5',t:'の — sở hữu và bổ nghĩa',f:'N1 の N2 (N2 của N1)',x:'Danh từ bổ nghĩa đứng TRƯỚC, ngược với tiếng Việt. Khi đã rõ vật gì, có thể bỏ N2: この本は私のです.',ex:[['私の本','わたしのほん','sách của tôi'],['日本語の本','にほんごのほん','sách tiếng Nhật'],['会社の人','かいしゃのひと','người của công ty']],vn:'Đọc ngược: “私の本” là “sách (của) tôi”. Đây là lỗi trật tự phổ biến nhất lúc đầu.'},
 {lv:'N5',t:'も — cũng',f:'N も …',x:'も thay cho は/が/を khi muốn nói “cũng”. Với に/へ/で thì giữ trợ từ và thêm も phía sau: 日本へも行きます. Từ để hỏi + も + phủ định = “không … gì cả”: 何も食べません.',ex:[['私も会社員です。','わたしもかいしゃいんです。','Tôi cũng là nhân viên công ty.'],['昨日はどこへも行きませんでした。','きのうはどこへもいきませんでした。','Hôm qua tôi không đi đâu cả.']],vn:'Không nói をも hay がも.'},
 {lv:'N5',t:'これ・それ・あれ / この・その・あの',f:'これ (đứng một mình) · この + N',x:'これ gần người nói, それ gần người nghe, あれ xa cả hai. この/その/あの phải đi kèm danh từ. Chỉ nơi chốn: ここ・そこ・あそこ・どこ.',ex:[['これは何ですか。','これはなんですか。','Cái này là cái gì?'],['この本は私のです。','このほんはわたしのです。','Quyển sách này là của tôi.']],vn:''},
 {lv:'N5',t:'Trật tự S – O – V: động từ luôn đứng cuối',f:'Chủ ngữ は + Tân ngữ を + Động từ',x:'Động từ (hoặc です) luôn ở cuối câu. Trợ từ đứng SAU danh từ để đánh dấu vai trò, nên các cụm khác đổi chỗ được. を (đọc “o”) đánh dấu tân ngữ.',ex:[['私はパンを食べます。','わたしはパンをたべます。','Tôi ăn bánh mì.'],['毎朝コーヒーを飲みます。','まいあさコーヒーをのみます。','Sáng nào tôi cũng uống cà phê.']],vn:'Khác lớn nhất với tiếng Việt (S–V–O). Mẹo: nói xong mọi thứ rồi mới nói hành động.'},
 {lv:'N5',t:'Động từ thể ます',f:'V ます / ません / ました / ませんでした',x:'Bốn dạng lịch sự: hiện tại/tương lai, phủ định, quá khứ, quá khứ phủ định.',ex:[['毎日六時に起きます。','まいにちろくじにおきます。','Ngày nào tôi cũng dậy lúc 6 giờ.'],['昨日は働きませんでした。','きのうははたらきませんでした。','Hôm qua tôi đã không làm việc.']],vn:'Tiếng Việt không chia động từ, nên phải tập nghe đuôi ます/ません/ました ở cuối câu.'},
 {lv:'N5',t:'に (thời điểm, đích) · へ (hướng)',f:'Thời gian に V · Nơi へ/に 行きます',x:'に đứng sau mốc thời gian cụ thể: giờ, ngày tháng, thứ (6時に, 5月10日に, 月曜日に). へ (đọc “e”) chỉ hướng di chuyển; với 行く・来る・帰る dùng に cũng đúng.',ex:[['七時に起きます。','しちじにおきます。','Tôi dậy lúc 7 giờ.'],['来年日本へ行きます。','らいねんにほんへいきます。','Năm sau tôi đi Nhật.']],vn:'Thời gian tương đối như 今日, 明日, 毎日, 来年, 先週 thì KHÔNG thêm に.'},
 {lv:'N5',t:'で — nơi diễn ra hành động, phương tiện',f:'Nơi で V · Phương tiện で V',x:'で đánh dấu nơi hành động xảy ra, hoặc công cụ/phương tiện/ngôn ngữ.',ex:[['会社で働きます。','かいしゃではたらきます。','Tôi làm việc ở công ty.'],['電車で行きます。','でんしゃでいきます。','Tôi đi bằng tàu điện.']],vn:'Phân biệt: 会社にいます (tồn tại ở) và 会社で働きます (hành động ở).'},
 {lv:'N5',t:'と — với, và',f:'N と V (cùng với) · N1 と N2 (và)',x:'と nối danh từ (liệt kê đầy đủ), hoặc chỉ người cùng làm. Không dùng と để nối hai câu hay hai tính từ.',ex:[['友達と映画を見ます。','ともだちとえいがをみます。','Tôi xem phim với bạn.'],['パンと卵を買いました。','パンとたまごをかいました。','Tôi đã mua bánh mì và trứng.']],vn:''},
 {lv:'N5',t:'から … まで — từ … đến',f:'A から B まで',x:'Dùng cho thời gian và địa điểm.',ex:[['九時から五時まで働きます。','くじからごじまではたらきます。','Tôi làm việc từ 9 giờ đến 5 giờ.']],vn:''},
 {lv:'N5',t:'Tính từ い và tính từ な',f:'い-adj + です · な-adj + な + N',x:'Tính từ đứng TRƯỚC danh từ. Phủ định: 高くないです (い) / 静かじゃありません (な). Quá khứ: 高かったです / 静かでした. Riêng いい → よくないです, よかったです.',ex:[['この本はおもしろいです。','このほんはおもしろいです。','Quyển sách này hay.'],['静かな部屋','しずかなへや','căn phòng yên tĩnh'],['今日は寒くないです。','きょうはさむくないです。','Hôm nay không lạnh.']],vn:'きれい, きらい kết thúc bằng い nhưng là tính từ な. Không nói 寒いでした (phải là 寒かったです).'},
 {lv:'N5',t:'あります / います — có, ở',f:'Nơi に N が あります(vật) / います(người, con vật)',x:'Vật không sống (và sự kiện như 会議) dùng あります; người và động vật dùng います.',ex:[['机の上に本があります。','つくえのうえにほんがあります。','Trên bàn có quyển sách.'],['会議室に部長がいます。','かいぎしつにぶちょうがいます。','Trưởng phòng đang ở phòng họp.']],vn:''},
 {lv:'N5',t:'が 好き / 上手 / 分かります',f:'N が 好きです / 上手です / 分かります',x:'Với sở thích, khả năng, sự hiểu biết thì đối tượng đánh dấu bằng が, không dùng を.',ex:[['私は音楽が好きです。','わたしはおんがくがすきです。','Tôi thích âm nhạc.'],['日本語が少し分かります。','にほんごがすこしわかります。','Tôi hiểu một chút tiếng Nhật.']],vn:''},
 {lv:'N5',t:'たい — muốn làm',f:'V(bỏ ます) + たいです',x:'Nói mong muốn của bản thân (hoặc hỏi người nghe). たい chia như tính từ い: 行きたくないです, 行きたかったです. Tân ngữ dùng を hoặc が: 水が飲みたいです.',ex:[['日本へ行きたいです。','にほんへいきたいです。','Tôi muốn đi Nhật.']],vn:'Không dùng たい để hỏi thẳng mong muốn của cấp trên, vì nghe thiếu lịch sự.'},
 {lv:'N5',t:'ませんか / ましょう — mời, rủ',f:'V ませんか (mời) · V ましょう (cùng làm nhé) · V ましょうか (để tôi … nhé?)',x:'ませんか hỏi ý người nghe nên nhẹ nhàng, lịch sự khi mời. ましょう là rủ thẳng “cùng … nhé”, thường dùng để hưởng ứng lời mời. ましょうか còn dùng để đề nghị giúp: 窓を開けましょうか.',ex:[['一緒に昼ご飯を食べませんか。','いっしょにひるごはんをたべませんか。','Anh ăn trưa cùng tôi không?'],['ええ、食べましょう。','ええ、たべましょう。','Ừ, ăn thôi.']],vn:''},
 {lv:'N5',t:'Thể て + ください — hãy làm',f:'V て ください',x:'Nhờ vả, hướng dẫn lịch sự. Thể て là dạng quan trọng nhất ở N5: う・つ・る → って; む・ぶ・ぬ → んで; く → いて (ngoại lệ 行く → 行って); ぐ → いで; す → して; nhóm 2 bỏ る + て; する → して, 来る → 来て (きて).',ex:[['ちょっと待ってください。','ちょっとまってください。','Xin đợi một chút.'],['資料を確認してください。','しりょうをかくにんしてください。','Anh hãy kiểm tra tài liệu.']],vn:''},
 {lv:'N5',t:'ています — đang, trạng thái',f:'V て います',x:'Hành động đang diễn ra, hoặc trạng thái kéo dài (sống ở, làm nghề, đã kết hôn…).',ex:[['今、雨が降っています。','いま、あめがふっています。','Bây giờ trời đang mưa.'],['東京に住んでいます。','とうきょうにすんでいます。','Tôi đang sống ở Tokyo.']],vn:''},
 {lv:'N5',t:'てもいいです / てはいけません',f:'V て も いいです(か) · V て は いけません',x:'Xin phép và cấm đoán. Trả lời xin phép: はい、いいですよ / すみません、ちょっと….',ex:[['写真を撮ってもいいですか。','しゃしんをとってもいいですか。','Tôi chụp ảnh được không?'],['ここでたばこを吸ってはいけません。','ここでたばこをすってはいけません。','Không được hút thuốc ở đây.']],vn:'てはいけません nghe khá mạnh; với cấp trên, khách thì nói tránh: すみません、ちょっと….'},
 {lv:'N5',t:'ないでください — xin đừng',f:'V ない で ください',x:'Dùng thể ない của động từ: nhóm 1 đổi âm cuối sang hàng あ + ない (行く → 行かない, 会う → 会わない); nhóm 2 bỏ る + ない; する → しない, 来る → 来ない (こない).',ex:[['ここに車を止めないでください。','ここにくるまをとめないでください。','Xin đừng đỗ xe ở đây.']],vn:''},
 {lv:'N5',t:'たことがあります — đã từng',f:'V た ことが あります',x:'Kinh nghiệm trong quá khứ. Thể た chia giống thể て (て → た, で → だ). Chưa từng: …たことがありません.',ex:[['日本へ行ったことがあります。','にほんへいったことがあります。','Tôi đã từng đến Nhật.']],vn:'Không dùng cho việc vừa làm hôm qua hay việc làm hằng ngày.'},
 {lv:'N5',t:'So sánh: より / のほうが / いちばん',f:'A は B より adj · A と B と どちらが … · N の中で … が いちばん …',x:'より đặt sau đối tượng bị so sánh. Hỏi chọn một trong hai dùng どちら; trả lời bằng …のほうが….',ex:[['東京は大阪より大きいです。','とうきょうはおおさかよりおおきいです。','Tokyo lớn hơn Osaka.'],['コーヒーと紅茶とどちらが好きですか。','コーヒーとこうちゃとどちらがすきですか。','Cà phê và trà đen, bạn thích cái nào hơn?'],['紅茶のほうが好きです。','こうちゃのほうがすきです。','Tôi thích trà đen hơn.'],['果物の中でりんごがいちばん好きです。','くだもののなかでりんごがいちばんすきです。','Trong các loại hoa quả, tôi thích táo nhất.']],vn:''},
 {lv:'N5',t:'から — vì (nêu lý do)',f:'Lý do から、kết quả',x:'Lý do đứng trước, から đứng cuối vế lý do. Có thể trả lời câu hỏi どうして bằng “… から。”.',ex:[['時間がありませんから、タクシーで行きます。','じかんがありませんから、タクシーでいきます。','Vì không có thời gian nên tôi đi taxi.']],vn:'Ngược tiếng Việt: “vì” nằm cuối vế lý do chứ không ở đầu.'},
 {lv:'N5',t:'Lịch sự nơi công sở (丁寧語)',f:'Luôn dùng です・ます với cấp trên, khách hàng',x:'Ở N5 chỉ cần nói đúng thể です/ます và các câu chào cố định. Kính ngữ (尊敬語) và khiêm nhường ngữ (謙譲語) học ở N4–N3.',ex:[['お疲れ様です。','おつかれさまです。','Anh/chị vất vả rồi (chào đồng nghiệp).'],['お先に失礼します。','おさきにしつれいします。','Tôi xin phép về trước.']],vn:'Gọi người khác bằng họ + さん, gọi cấp trên bằng chức danh (部長, 社長), không gọi cấp trên là あなた.'},
 {lv:'N5',t:'Thể て nối hành động · てから',f:'V1 て、V2 · V1 てから、V2',x:'Nối nhiều hành động theo thứ tự thời gian; thì của cả câu do động từ cuối quyết định. てから nhấn mạnh “sau khi làm xong V1 mới V2”.',ex:[['朝起きて、シャワーを浴びて、会社へ行きます。','あさおきて、シャワーをあびて、かいしゃへいきます。','Sáng tôi dậy, tắm rồi đi làm.'],['メールを確認してから、会議に出ます。','メールをかくにんしてから、かいぎにでます。','Sau khi kiểm tra email, tôi dự họp.']],vn:'Không chia quá khứ ở giữa câu: 起きて、…行きました (không nói 起きました、行きました).'},
 {lv:'N5',t:'ほしい — muốn có (vật)',f:'N が ほしいです',x:'Muốn có một vật. ほしい là tính từ い: phủ định ほしくないです, quá khứ ほしかったです. Muốn LÀM gì thì dùng V たい.',ex:[['新しいパソコンがほしいです。','あたらしいパソコンがほしいです。','Tôi muốn có máy tính mới.'],['今は何もほしくないです。','いまはなにもほしくないです。','Bây giờ tôi không muốn gì cả.']],vn:'Đối tượng dùng が. Không dùng ほしい để nói mong muốn của người khác.'},
 {lv:'N5',t:'前に / 後で — trước khi, sau khi',f:'V(từ điển) 前に · V た 後で · N の 前に / N の 後で',x:'前に đi với động từ thể từ điển (kể cả khi câu ở quá khứ); 後で đi với thể た.',ex:[['寝る前に、日本語を勉強します。','ねるまえに、にほんごをべんきょうします。','Trước khi ngủ, tôi học tiếng Nhật.'],['仕事の後で、ジムへ行きます。','しごとのあとで、ジムへいきます。','Sau giờ làm, tôi đi tập gym.'],['会議が終わった後で、報告します。','かいぎがおわったあとで、ほうこくします。','Sau khi họp xong, tôi sẽ báo cáo.']],vn:'Bẫy: không nói 寝た前に hay 終わる後で.'},
 {lv:'N5',t:'Đếm số lượng: N を + số đếm + V',f:'N を 数量 V (りんごを三つ買います)',x:'Số lượng đứng ngay trước động từ, không cần trợ từ. Trợ số từ theo loại vật: つ (chung, đến 10), 人 (người), 枚 (vật mỏng), 本 (vật dài), 個 (vật nhỏ), 台 (máy, xe), 冊 (sách), 杯 (cốc, bát), 匹 (con vật nhỏ), 階 (tầng), 回 (lần), 歳 (tuổi). Chú ý biến âm: いっぽん・さんぼん・ろっぽん; いっぱい・さんばい; いっぴき・さんびき; いっさい・はっさい; ひとり・ふたり・よにん.',ex:[['りんごを三つ買いました。','りんごをみっつかいました。','Tôi đã mua ba quả táo.'],['ビールを二本ください。','ビールをにほんください。','Cho tôi hai chai bia.'],['会議室に人が五人います。','かいぎしつにひとがごにんいます。','Trong phòng họp có năm người.']],vn:'Khác tiếng Việt “ba quả táo”: tiếng Nhật đặt số SAU danh từ và ngay trước động từ.'}
];
const JGRAM_NEXT=[
 ['N4','Thể thông thường (普通形): nói chuyện thân mật, viết nhật ký'],['N4','Thể khả năng: 食べられる, 話せる'],['N4','Thể ý chí: 行こう, 〜ようと思う'],['N4','Điều kiện: 〜ば, 〜たら, 〜と, 〜なら'],['N4','Bị động: 〜られる'],['N4','Sai khiến: 〜させる'],['N4','Cho/nhận: あげる, くれる, もらう + 〜てあげる/てくれる/てもらう'],['N4','〜てしまう, 〜ておく, 〜てみる'],['N4','〜ために / 〜ように (mục đích)'],['N4','〜そうです, 〜ようです, 〜らしい'],['N4','〜なければなりません (phải làm)'],['N4','〜かもしれません, 〜はずです'],['N4','Kính ngữ 尊敬語 và khiêm nhường ngữ 謙譲語 cơ bản'],
 ['N3','〜ばかり, 〜ところ, 〜わけ, 〜はず'],['N3','〜によって, 〜について, 〜に対して'],['N3','〜うちに, 〜間に, 〜最中に'],['N3','Email công việc: お世話になっております, ご確認のほどよろしくお願いいたします']
];

/* ===== Sắp xếp câu ===== */
const JORDER=[
 {w:['私は','ベトナム人','です'],vi:'Tôi là người Việt Nam.'},
 {w:['これは','私の','本です'],vi:'Đây là sách của tôi.'},
 {w:['私は','水を','飲みます'],alt:['水を私は飲みます'],vi:'Tôi uống nước.'},
 {w:['毎朝','六時に','起きます'],vi:'Sáng nào tôi cũng dậy lúc 6 giờ.'},
 {w:['電車で','会社へ','行きます'],alt:['会社へ電車で行きます'],vi:'Tôi đi đến công ty bằng tàu điện.'},
 {w:['友達と','映画を','見ます'],alt:['映画を友達と見ます'],vi:'Tôi xem phim với bạn.'},
 {w:['机の','上に','本が','あります'],alt:['本が机の上にあります'],vi:'Trên bàn có quyển sách.'},
 {w:['日本へ','行きたい','です'],vi:'Tôi muốn đi Nhật.'},
 {w:['ちょっと','待って','ください'],vi:'Xin đợi một chút.'},
 {w:['東京に','住んで','います'],vi:'Tôi đang sống ở Tokyo.'},
 {w:['九時から','五時まで','働きます'],vi:'Tôi làm việc từ 9 giờ đến 5 giờ.'},
 {w:['この','部屋は','静か','です'],vi:'Căn phòng này yên tĩnh.'},
 {w:['一緒に','昼ご飯を','食べませんか'],alt:['昼ご飯を一緒に食べませんか'],vi:'Anh ăn trưa cùng tôi không?'},
 {w:['ここで','写真を','撮っても','いいですか'],alt:['写真をここで撮ってもいいですか'],vi:'Tôi chụp ảnh ở đây được không?'},
 {w:['日本へ','行った','ことが','あります'],vi:'Tôi đã từng đến Nhật.'},
 {w:['東京は','大阪より','大きいです'],alt:['大阪より東京は大きいです'],vi:'Tokyo lớn hơn Osaka.'},
 {w:['私は','音楽が','好きです'],vi:'Tôi thích âm nhạc.'},
 {w:['資料を','確認して','ください'],vi:'Anh hãy kiểm tra tài liệu.'},
 {w:['田中さんは','先生では','ありません'],vi:'Anh Tanaka không phải là giáo viên.'},
 {w:['あの','人は','会社員','ですか'],vi:'Người kia là nhân viên công ty à?'},
 {w:['私も','日本語の','学生です'],vi:'Tôi cũng là sinh viên học tiếng Nhật.'},
 {w:['それは','誰の','傘ですか'],vi:'Đó là ô của ai?'},
 {w:['この','パソコンは','会社の','です'],vi:'Máy tính này là của công ty.'},
 {w:['昨日','友達と','映画を','見ました'],alt:['昨日映画を友達と見ました','友達と昨日映画を見ました','友達と映画を昨日見ました','映画を昨日友達と見ました','映画を友達と昨日見ました'],vi:'Hôm qua tôi đã xem phim với bạn.'},
 {w:['毎晩','十一時に','寝ます'],vi:'Tối nào tôi cũng đi ngủ lúc 11 giờ.'},
 {w:['昨日は','会社を','休みました'],alt:['会社を昨日は休みました'],vi:'Hôm qua tôi đã nghỉ làm.'},
 {w:['来週','大阪へ','出張します'],alt:['大阪へ来週出張します'],vi:'Tuần sau tôi đi công tác Osaka.'},
 {w:['駅の','前で','友達に','会います'],alt:['友達に駅の前で会います'],vi:'Tôi gặp bạn ở trước nhà ga.'},
 {w:['スーパーで','野菜と','肉を','買いました'],alt:['野菜と肉をスーパーで買いました'],vi:'Tôi đã mua rau và thịt ở siêu thị.'},
 {w:['バスで','学校へ','行きます'],alt:['学校へバスで行きます'],vi:'Tôi đến trường bằng xe buýt.'},
 {w:['会議は','二時から','四時まで','です'],vi:'Cuộc họp từ 2 giờ đến 4 giờ.'},
 {w:['この','りんごは','とても','おいしいです'],vi:'Quả táo này rất ngon.'},
 {w:['今日は','あまり','寒くない','です'],vi:'Hôm nay không lạnh lắm.'},
 {w:['ハノイは','にぎやかな','町です'],vi:'Hà Nội là thành phố náo nhiệt.'},
 {w:['部屋に','猫が','います'],alt:['猫が部屋にいます'],vi:'Trong phòng có con mèo.'},
 {w:['会社の','近くに','銀行が','あります'],alt:['銀行が会社の近くにあります'],vi:'Gần công ty có ngân hàng.'},
 {w:['兄は','料理が','上手です'],vi:'Anh trai tôi nấu ăn giỏi.'},
 {w:['私は','日本語が','少し','分かります'],vi:'Tôi hiểu một chút tiếng Nhật.'},
 {w:['新しい','パソコンが','ほしいです'],vi:'Tôi muốn có máy tính mới.'},
 {w:['週末は','どこへ','行きたいですか'],vi:'Cuối tuần bạn muốn đi đâu?'},
 {w:['一緒に','コーヒーを','飲みませんか'],alt:['コーヒーを一緒に飲みませんか'],vi:'Cùng uống cà phê không?'},
 {w:['そろそろ','会議を','始めましょう'],vi:'Chúng ta bắt đầu họp thôi.'},
 {w:['ここに','名前を','書いて','ください'],alt:['名前をここに書いてください'],vi:'Hãy viết tên vào đây.'},
 {w:['もう一度','ゆっくり','話して','ください'],alt:['ゆっくりもう一度話してください'],vi:'Xin hãy nói lại chậm một lần nữa.'},
 {w:['今','会議室で','部長と','話しています'],alt:['今部長と会議室で話しています','会議室で今部長と話しています','会議室で部長と今話しています','部長と今会議室で話しています','部長と会議室で今話しています'],vi:'Bây giờ tôi đang nói chuyện với trưởng phòng ở phòng họp.'},
 {w:['姉は','銀行で','働いています'],vi:'Chị gái tôi làm việc ở ngân hàng.'},
 {w:['ここで','たばこを','吸っては','いけません'],alt:['たばこをここで吸ってはいけません'],vi:'Không được hút thuốc ở đây.'},
 {w:['この','ファイルを','削除しても','いいですか'],vi:'Tôi xóa file này được không?'},
 {w:['会議中に','電話を','しないで','ください'],alt:['電話を会議中にしないでください'],vi:'Xin đừng gọi điện trong lúc họp.'},
 {w:['富士山に','登った','ことが','ありますか'],vi:'Bạn đã từng leo núi Phú Sĩ chưa?'},
 {w:['バスより','電車の','ほうが','速いです'],vi:'Tàu điện nhanh hơn xe buýt.'},
 {w:['家族の','中で','母が','いちばん','早く','起きます'],vi:'Trong gia đình, mẹ tôi dậy sớm nhất.'},
 {w:['雨が','降っていますから','タクシーで','行きましょう'],vi:'Vì trời đang mưa nên chúng ta đi taxi thôi.'},
 {w:['時間が','ありませんから','急いで','ください'],vi:'Vì không có thời gian nên hãy nhanh lên.'},
 {w:['朝','起きて','シャワーを','浴びます'],vi:'Sáng dậy, tôi tắm vòi sen.'},
 {w:['メールを','確認してから','会議に','出ます'],vi:'Sau khi kiểm tra email, tôi dự họp.'},
 {w:['寝る','前に','歯を','磨きます'],vi:'Trước khi ngủ, tôi đánh răng.'},
 {w:['仕事の','後で','ジムへ','行きます'],vi:'Sau giờ làm, tôi đi tập gym.'},
 {w:['りんごを','三つ','買いました'],vi:'Tôi đã mua ba quả táo.'},
 {w:['切手を','五枚','ください'],vi:'Cho tôi năm con tem.'},
 {w:['会議室に','人が','五人','います'],vi:'Trong phòng họp có năm người.'},
 {w:['お客様に','見積もりを','送りました'],alt:['見積もりをお客様に送りました'],vi:'Tôi đã gửi báo giá cho khách hàng.'},
 {w:['明日までに','報告書を','出して','ください'],alt:['報告書を明日までに出してください'],vi:'Hãy nộp báo cáo trước ngày mai.'},
 {w:['新しい','バージョンは','来週','リリースします'],alt:['来週新しいバージョンはリリースします'],vi:'Phiên bản mới sẽ phát hành vào tuần sau.'},
 {w:['テストで','バグが','三つ','見つかりました'],vi:'Khi test đã phát hiện ba lỗi.'},
 {w:['サーバーの','障害に','すぐ','対応しました'],vi:'Tôi đã xử lý ngay sự cố máy chủ.'},
 {w:['商品は','来月','ハイフォン港から','出荷します'],alt:['商品はハイフォン港から来月出荷します'],vi:'Hàng sẽ được xuất từ cảng Hải Phòng vào tháng sau.'},
 {w:['インボイスと','パッキングリストを','メールで','送ります'],alt:['メールでインボイスとパッキングリストを送ります'],vi:'Tôi gửi hóa đơn và phiếu đóng gói qua email.'},
 {w:['税関で','貨物の','検査が','あります'],vi:'Ở hải quan có kiểm tra hàng hóa.'},
 {w:['単価を','少し','下げて','いただけますか'],alt:['少し単価を下げていただけますか'],vi:'Anh có thể giảm đơn giá một chút được không?'},
 {w:['納期は','いつ','ですか'],vi:'Thời hạn giao hàng là khi nào?'},
 {w:['荷物は','倉庫に','あります'],vi:'Hàng đang ở trong kho.'},
 {w:['関税は','輸入者が','払います'],vi:'Thuế quan do người nhập khẩu trả.'},
 {w:['私は','毎日','電車で','会社へ','行きます'],alt:['私は毎日会社へ電車で行きます','私は電車で毎日会社へ行きます','私は電車で会社へ毎日行きます','私は会社へ毎日電車で行きます','私は会社へ電車で毎日行きます'],vi:'Hằng ngày tôi đi làm bằng tàu điện.'},
 {w:['駅から','会社まで','歩いて','十分です'],vi:'Từ ga đến công ty đi bộ mất 10 phút.'}
];

/* ===== Hội thoại: [người nói, câu, cách đọc kana, nghĩa] ===== */
const JDIALOGS=[
 {t:'Tự giới thiệu',s:'Lần đầu gặp, nói nghề nghiệp',l:[
  ['A','はじめまして。グエンと申します。','はじめまして。グエンともうします。','Rất vui được gặp anh. Tôi tên là Nguyễn.'],
  ['A','ベトナムから来ました。','ベトナムからきました。','Tôi đến từ Việt Nam.'],
  ['B','はじめまして、田中です。お仕事は何ですか。','はじめまして、たなかです。おしごとはなんですか。','Rất vui được gặp anh, tôi là Tanaka. Anh làm nghề gì?'],
  ['A','ゲーム会社でデータ分析の仕事をしています。','ゲームがいしゃでデータぶんせきのしごとをしています。','Tôi làm phân tích dữ liệu ở một công ty game.'],
  ['B','そうですか。日本語はどのくらい勉強しましたか。','そうですか。にほんごはどのくらいべんきょうしましたか。','Vậy à. Anh đã học tiếng Nhật bao lâu rồi?'],
  ['A','半年ぐらいです。まだ下手ですが、よろしくお願いします。','はんとしぐらいです。まだへたですが、よろしくおねがいします。','Khoảng nửa năm. Tôi còn kém, mong anh giúp đỡ.'],
  ['B','こちらこそ、よろしくお願いします。','こちらこそ、よろしくおねがいします。','Tôi cũng mong được anh giúp đỡ.']]},
 {t:'Mua đồ ở cửa hàng tiện lợi',s:'Hỏi giá, hâm nóng, thanh toán',l:[
  ['店員','いらっしゃいませ。','いらっしゃいませ。','Xin mời quý khách.'],
  ['A','すみません、このお弁当はいくらですか。','すみません、このおべんとうはいくらですか。','Xin lỗi, hộp cơm này bao nhiêu tiền?'],
  ['店員','五百円です。温めますか。','ごひゃくえんです。あたためますか。','500 yên. Quý khách có muốn hâm nóng không?'],
  ['A','はい、お願いします。それから、お茶を一本ください。','はい、おねがいします。それから、おちゃをいっぽんください。','Vâng, nhờ chị. Cho tôi thêm một chai trà.'],
  ['店員','全部で六百五十円です。袋はご利用ですか。','ぜんぶでろっぴゃくごじゅうえんです。ふくろはごりようですか。','Tổng cộng 650 yên. Quý khách có lấy túi không?'],
  ['A','いいえ、大丈夫です。カードで払えますか。','いいえ、だいじょうぶです。カードではらえますか。','Không cần ạ. Trả bằng thẻ được không?'],
  ['店員','はい、どうぞ。ありがとうございました。','はい、どうぞ。ありがとうございました。','Vâng, mời anh. Cảm ơn quý khách.']]},
 {t:'Ở nhà hàng',s:'Số người, gọi món, thanh toán',l:[
  ['店員','何名様ですか。','なんめいさまですか。','Quý khách đi mấy người?'],
  ['A','二人です。','ふたりです。','Hai người.'],
  ['店員','こちらへどうぞ。ご注文はお決まりですか。','こちらへどうぞ。ごちゅうもんはおきまりですか。','Mời đi lối này. Quý khách chọn món chưa ạ?'],
  ['A','ラーメンを二つと、ビールを一つお願いします。','ラーメンをふたつと、ビールをひとつおねがいします。','Cho hai bát ramen và một cốc bia.'],
  ['店員','かしこまりました。少々お待ちください。','かしこまりました。しょうしょうおまちください。','Vâng ạ. Xin đợi một chút.'],
  ['A','すみません、お会計をお願いします。','すみません、おかいけいをおねがいします。','Xin lỗi, cho tôi thanh toán.'],
  ['店員','二千三百円でございます。','にせんさんびゃくえんでございます。','Của quý khách là 2.300 yên.']]},
 {t:'Hỏi đường',s:'Chỉ đường, hỏi thời gian đi bộ',l:[
  ['A','すみません、駅はどこですか。','すみません、えきはどこですか。','Xin lỗi, ga ở đâu ạ?'],
  ['B','この道をまっすぐ行って、二つ目の信号を右に曲がってください。','このみちをまっすぐいって、ふたつめのしんごうをみぎにまがってください。','Anh đi thẳng đường này, đến đèn giao thông thứ hai thì rẽ phải.'],
  ['A','歩いて何分ぐらいかかりますか。','あるいてなんぷんぐらいかかりますか。','Đi bộ mất khoảng mấy phút?'],
  ['B','十分ぐらいです。','じゅっぷんぐらいです。','Khoảng 10 phút.'],
  ['A','ありがとうございます。','ありがとうございます。','Cảm ơn anh.']]},
 {t:'Phỏng vấn xin việc',s:'Tự giới thiệu, lý do ứng tuyển, chứng chỉ',l:[
  ['面接官','では、自己紹介をお願いします。','では、じこしょうかいをおねがいします。','Vậy, mời bạn tự giới thiệu.'],
  ['A','グエン・ミンと申します。二十八歳です。ゲーム会社でデータ分析を三年担当しました。','グエン・ミンともうします。にじゅうはっさいです。ゲームがいしゃでデータぶんせきをさんねんたんとうしました。','Tôi là Nguyễn Minh, 28 tuổi. Tôi đã phụ trách phân tích dữ liệu ở công ty game 3 năm.'],
  ['面接官','どうして弊社を志望されましたか。','どうしてへいしゃをしぼうされましたか。','Tại sao bạn ứng tuyển vào công ty chúng tôi?'],
  ['A','御社のゲームが大好きで、データで貢献したいと思いました。','おんしゃのゲームがだいすきで、データでこうけんしたいとおもいました。','Tôi rất thích game của quý công ty và muốn đóng góp bằng dữ liệu.'],
  ['面接官','日本語の資格はありますか。','にほんごのしかくはありますか。','Bạn có chứng chỉ tiếng Nhật không?'],
  ['A','今はN4を持っています。来年、N2を受ける予定です。','いまはエヌよんをもっています。らいねん、エヌにをうけるよていです。','Hiện tôi có N4. Năm sau tôi dự định thi N2.'],
  ['面接官','分かりました。結果は来週ご連絡いたします。','わかりました。けっかはらいしゅうごれんらくいたします。','Tôi hiểu rồi. Tuần sau chúng tôi sẽ báo kết quả.']]},
 {t:'Báo cáo với cấp trên (報連相)',s:'Báo tiến độ test, bug, kịp release',l:[
  ['A','部長、今よろしいでしょうか。','ぶちょう、いまよろしいでしょうか。','Trưởng phòng, bây giờ anh có tiện không ạ?'],
  ['部長','はい、どうぞ。','はい、どうぞ。','Ừ, cậu nói đi.'],
  ['A','新しいバージョンのテスト結果について報告します。','あたらしいバージョンのテストけっかについてほうこくします。','Tôi xin báo cáo kết quả test phiên bản mới.'],
  ['A','バグが三つ見つかりましたが、二つはもう修正しました。','バグがみっつみつかりましたが、ふたつはもうしゅうせいしました。','Phát hiện 3 bug, 2 bug đã sửa xong.'],
  ['部長','残りの一つは？','のこりのひとつは？','Còn một bug kia?'],
  ['A','原因を確認中です。明日の午前中に対応できる予定です。','げんいんをかくにんちゅうです。あしたのごぜんちゅうにたいおうできるよていです。','Tôi đang xác nhận nguyên nhân. Dự kiến sáng mai xử lý được.'],
  ['部長','分かりました。リリースに間に合いますか。','わかりました。リリースにまにあいますか。','Được. Có kịp ngày release không?'],
  ['A','はい、間に合います。何かあったらすぐご相談します。','はい、まにあいます。なにかあったらすぐごそうだんします。','Vâng, kịp ạ. Có gì tôi sẽ trao đổi với anh ngay.'],
  ['部長','よろしく。お疲れ様。','よろしく。おつかれさま。','Nhờ cậu nhé. Vất vả rồi.']]}
];

/* ===== Phát âm ===== */
const JVOWELS=[['あ','a','Như “a”'],['い','i','Như “i”'],['う','u','Giữa “u” và “ư”: môi KHÔNG tròn, hơi dẹt'],['え','e','Như “ê”'],['お','o','Giữa “ô” và “o”, môi tròn vừa']];
const JSPECIAL=[
 ['し','shi','Giữa “xi” và “si”: mặt lưỡi nâng gần vòm miệng (gần “she” tiếng Anh nhưng nhẹ, không tròn môi)'],['ち','chi','Gần “chi” tiếng Việt nhưng bật hơi hơn, gần “chi” trong “cheese”'],['つ','tsu','“tsư”: t và s liền nhau. Không đọc “chư” hay “tư”'],
 ['ふ','fu','Thổi hơi qua hai môi khép hờ, giữa “hư” và “phư” (không chạm răng vào môi như “ph”)'],['ら・り・る・れ・ろ','ra ri ru re ro','Đầu lưỡi bật nhẹ vào lợi một lần, giữa r, l và đ; không rung lưỡi'],
 ['じ・ぢ','ji','Như “ji” trong “jeans” nhưng nhẹ; đọc “di” kiểu miền Bắc vẫn được hiểu nhưng chưa chuẩn'],['ず・づ','zu','“dzư”, môi không tròn'],['を','wo / o','Đọc giống お (“ô”), chỉ dùng làm trợ từ'],
 ['ん','n','Một nhịp riêng. Đọc “m” trước b/p/m (さんぽ), “ng” trước k/g (ぎんこう), “n” trước t/d/n (みんな)'],['が (giữa từ)','ga','Người Tokyo lớn tuổi hay đọc mũi “nga” khi が nằm giữa từ; đọc “ga” vẫn đúng'],
 ['長音 ー / おう・えい','ō / ē','Trường âm: kéo dài gấp đôi. おう thường đọc “ô-ô” (こうこう), えい thường đọc “ê-ê” (せんせい)']
];
const JCONTRAST=[
 {t:'Trường âm: kéo dài gấp đôi, sai là đổi nghĩa',ex:[['おばさん','cô, dì'],['おばあさん','bà'],['ビル','toà nhà'],['ビール','bia'],['ここ','chỗ này'],['こうこう','trường cấp 3']]},
 {t:'Âm ngắt っ: dừng một nhịp trước phụ âm sau',ex:[['きて','hãy đến'],['きって','con tem'],['いた','đã ở'],['いった','đã đi'],['さか','con dốc'],['さっか','nhà văn']]},
 {t:'Cao độ (pitch accent, giọng Tokyo): cùng âm, khác cao độ, khác nghĩa',ex:[['箸','đũa: は↘し — CAO–thấp (はしが: cao–thấp–thấp)'],['橋','cây cầu: はし↗ — thấp–CAO, trợ từ sau rơi xuống (はしが: thấp–cao–thấp)'],['雨','mưa: あ↘め — CAO–thấp (あめが: cao–thấp–thấp)'],['飴','kẹo: あめ — thấp–cao, giữ phẳng cả trợ từ (あめが: thấp–cao–cao)']]},
 {t:'Nguyên âm bị “nuốt” (vô thanh hoá): i và u giữa phụ âm vô thanh hoặc cuối câu sau phụ âm vô thanh',ex:[['です','đọc gần “dess”'],['します','đọc gần “shimass”'],['好き','đọc gần “ski”']]}
];
const JERRORS=[
 ['Gắn thanh điệu tiếng Việt vào từng âm','Tiếng Nhật không có dấu thanh. Cao độ chỉ lên xuống nhẹ theo từ, đọc đều từng nhịp.'],
 ['Bỏ trường âm và âm ngắt','Mỗi kana là một nhịp đều nhau, kể cả ー, っ, ん. にっぽん có 4 nhịp: に・っ・ぽ・ん.'],
 ['Đọc つ thành “chư” hoặc “tư”','Luyện: つくえ, いつ, つかう, chú ý có âm “s” xì nhẹ.'],
 ['Rung lưỡi hoặc đọc “l” rõ ở hàng ら','Chỉ chạm lưỡi một lần rất nhanh. Nghe gần “đ” nhẹ.'],
 ['Tròn môi khi đọc う, す, く','Môi thả lỏng, gần “ư”. すし đọc gần “xư-xi”.'],
 ['Đọc は, へ, を trợ từ theo chữ','Làm trợ từ thì đọc wa, e, o: 私は, 日本へ, 水を.'],
 ['Lên giọng cuối câu như tiếng Việt','Câu hỏi có か mới lên giọng nhẹ ở か; câu trần thuật hạ dần ở cuối.']
];

/* ===== JLPT (định dạng từ kỳ thi 12/2020) ===== */
const JLEVELS=[['N5','~800','~100','Từ vựng 20ʹ · Ngữ pháp–Đọc 40ʹ · Nghe 30ʹ','80/180'],['N4','~1.500','~300','Từ vựng 25ʹ · Ngữ pháp–Đọc 55ʹ · Nghe 35ʹ','90/180'],['N3','~3.750','~650','Từ vựng 30ʹ · Ngữ pháp–Đọc 70ʹ · Nghe 40ʹ','95/180'],['N2','~6.000','~1.000','Kiến thức–Đọc 105ʹ · Nghe 50ʹ','90/180'],['N1','~10.000','~2.000','Kiến thức–Đọc 110ʹ · Nghe 55ʹ','100/180']];

/* ===== Xuất nhập khẩu ===== */
const JRAW_XNK = `輸入|ゆにゅう|THÂU NHẬP|nhập khẩu
輸出|ゆしゅつ|THÂU XUẤT|xuất khẩu
輸出入|ゆしゅつにゅう|THÂU XUẤT NHẬP|xuất nhập khẩu
貿易|ぼうえき|MẬU DỊCH|thương mại, ngoại thương
税関|ぜいかん|THUẾ QUAN|hải quan
通関|つうかん|THÔNG QUAN|thông quan
通関業者|つうかんぎょうしゃ|THÔNG QUAN NGHIỆP GIẢ|đại lý khai báo hải quan
関税|かんぜい|QUAN THUẾ|thuế quan
関税率|かんぜいりつ|QUAN THUẾ SUẤT|thuế suất thuế quan
消費税|しょうひぜい|TIÊU PHÍ THUẾ|thuế tiêu dùng
輸入申告|ゆにゅうしんこく|THÂU NHẬP THÂN CÁO|khai báo nhập khẩu
輸入許可|ゆにゅうきょか|THÂU NHẬP HỨA KHẢ|giấy phép nhập khẩu (cho phép nhập)
見積書|みつもりしょ|KIẾN TÍCH THƯ|bảng báo giá
単価|たんか|ĐƠN GIÁ|đơn giá
値引き|ねびき|TRỊ DẪN|giảm giá
最低発注数量|さいていはっちゅうすうりょう|TỐI ĐÊ PHÁT CHÚ SỐ LƯỢNG|số lượng đặt tối thiểu (MOQ)
発注|はっちゅう|PHÁT CHÚ|đặt hàng (bên mua)
受注|じゅちゅう|THỤ CHÚ|nhận đơn hàng (bên bán)
注文書|ちゅうもんしょ|CHÚ VĂN THƯ|đơn đặt hàng (PO)
仕入れ|しいれ|SĨ NHẬP|thu mua, nhập hàng
仕入先|しいれさき|SĨ NHẬP TIÊN|nhà cung cấp
取引先|とりひきさき|THỦ DẪN TIÊN|đối tác giao dịch
商社|しょうしゃ|THƯƠNG XÃ|công ty thương mại
代理店|だいりてん|ĐẠI LÝ ĐIẾM|đại lý
フォワーダー|フォワーダー|—|công ty giao nhận (forwarder)
貨物|かもつ|HÓA VẬT|hàng hóa (vận chuyển)
物流|ぶつりゅう|VẬT LƯU|logistics
輸送|ゆそう|THÂU TỐNG|vận chuyển
海上輸送|かいじょうゆそう|HẢI THƯỢNG THÂU TỐNG|vận tải đường biển
航空輸送|こうくうゆそう|HÀNG KHÔNG THÂU TỐNG|vận tải hàng không
運賃|うんちん|VẬN NHẪM|cước vận chuyển
コンテナ|コンテナ|—|container
港|みなと|CẢNG|cảng
船積み|ふなづみ|THUYỀN TÍCH|xếp hàng lên tàu
荷物|にもつ|HÀ VẬT|hàng hóa, hành lý
出荷|しゅっか|XUẤT HÀ|xuất hàng (khỏi kho)
出荷日|しゅっかび|XUẤT HÀ NHẬT|ngày xuất hàng
入荷|にゅうか|NHẬP HÀ|hàng về (nhập kho)
到着|とうちゃく|ĐÁO TRƯỚC|đến nơi
船荷証券|ふなにしょうけん|THUYỀN HÀ CHỨNG KHOÁN|vận đơn đường biển (B/L)
インボイス|インボイス|—|hóa đơn thương mại (invoice)
パッキングリスト|パッキングリスト|—|phiếu đóng gói (packing list)
原産地証明書|げんさんちしょうめいしょ|NGUYÊN SẢN ĐỊA CHỨNG MINH THƯ|giấy chứng nhận xuất xứ (C/O)
信用状|しんようじょう|TÍN DỤNG TRẠNG|thư tín dụng (L/C)
請求書|せいきゅうしょ|THỈNH CẦU THƯ|giấy đề nghị thanh toán
納品書|のうひんしょ|NẠP PHẨM THƯ|phiếu giao hàng
領収書|りょうしゅうしょ|LÃNH THU THƯ|biên lai, hóa đơn đã thu tiền
送金|そうきん|TỐNG KIM|chuyển tiền
前払い|まえばらい|TIỀN PHẤT|trả trước
後払い|あとばらい|HẬU PHẤT|trả sau
支払い条件|しはらいじょうけん|CHI PHẤT ĐIỀU KIỆN|điều kiện thanh toán
為替レート|かわせレート|VI THẾ|tỷ giá hối đoái
ドル|ドル|—|đô la
保険|ほけん|BẢO HIỂM|bảo hiểm
検品|けんぴん|KIỂM PHẨM|kiểm hàng
不良品|ふりょうひん|BẤT LƯƠNG PHẨM|hàng lỗi
破損|はそん|PHÁ TỔN|hư hỏng, vỡ
梱包|こんぽう|KHỔN BAO|đóng gói
段ボール|だんボール|ĐOẠN|thùng carton
在庫|ざいこ|TẠI KHỐ|hàng tồn kho
倉庫|そうこ|THƯƠNG KHỐ|kho hàng
数量|すうりょう|SỐ LƯỢNG|số lượng
納品|のうひん|NẠP PHẨM|giao hàng cho khách
遅延|ちえん|TRÌ DIÊN|chậm trễ
クレーム|クレーム|—|khiếu nại
返品|へんぴん|PHẢN PHẨM|trả hàng
サンプル|サンプル|—|hàng mẫu
貿易条件|ぼうえきじょうけん|MẬU DỊCH ĐIỀU KIỆN|điều kiện thương mại (Incoterms)`;
JDIALOGS.push({t:'Đàm phán đơn hàng xuất nhập khẩu',s:'Giảm giá, thời hạn giao, chứng từ',l:[
  ['A','お世話になっております。先日のお見積もりの件でご連絡いたしました。','おせわになっております。せんじつのおみつもりのけんでごれんらくいたしました。','Cảm ơn anh đã luôn hỗ trợ. Tôi liên lạc về bản báo giá hôm trước.'],
  ['B','ありがとうございます。単価はいかがでしたか。','ありがとうございます。たんかはいかがでしたか。','Cảm ơn anh. Anh thấy đơn giá thế nào ạ?'],
  ['A','五千個注文する場合、少し値引きしていただけますか。','ごせんこちゅうもんするばあい、すこしねびきしていただけますか。','Nếu đặt 5.000 chiếc, anh có thể giảm giá một chút không?'],
  ['B','五パーセントでしたら可能です。','ごパーセントでしたらかのうです。','Nếu là 5% thì được ạ.'],
  ['A','納期はどのくらいですか。','のうきはどのくらいですか。','Thời hạn giao hàng khoảng bao lâu?'],
  ['B','前払い金の確認後、一か月で出荷します。','まえばらいきんのかくにんご、いっかげつでしゅっかします。','Sau khi xác nhận tiền trả trước, một tháng sẽ xuất hàng.'],
  ['A','分かりました。インボイスとパッキングリストを送っていただけますか。','わかりました。インボイスとパッキングリストをおくっていただけますか。','Tôi hiểu rồi. Anh gửi giúp hóa đơn và phiếu đóng gói được không?'],
  ['B','かしこまりました。本日中にメールでお送りします。','かしこまりました。ほんじつちゅうにメールでおおくりします。','Vâng ạ. Trong hôm nay tôi sẽ gửi qua email.']]});
JDIALOGS.push({t:'Nghe điện thoại ở công ty',s:'Nhận cuộc gọi, người cần gặp đi vắng',l:[
  ['A','はい、さくら商事でございます。','はい、さくらしょうじでございます。','Vâng, công ty thương mại Sakura xin nghe.'],
  ['B','お世話になっております。山田物産の佐藤と申します。','おせわになっております。やまだぶっさんのさとうともうします。','Cảm ơn anh đã luôn hỗ trợ. Tôi là Sato bên công ty Yamada Bussan.'],
  ['B','営業部の田中様はいらっしゃいますか。','えいぎょうぶのたなかさまはいらっしゃいますか。','Anh Tanaka phòng kinh doanh có ở đó không ạ?'],
  ['A','申し訳ございません。田中はただいま外出しております。','もうしわけございません。たなかはただいまがいしゅつしております。','Tôi rất xin lỗi. Anh Tanaka hiện đang ra ngoài.'],
  ['A','戻りましたら、折り返しお電話いたしましょうか。','もどりましたら、おりかえしおでんわいたしましょうか。','Khi anh ấy về, tôi bảo anh ấy gọi lại cho anh nhé?'],
  ['B','はい、お願いします。','はい、おねがいします。','Vâng, nhờ anh.'],
  ['A','かしこまりました。田中に申し伝えます。','かしこまりました。たなかにもうしつたえます。','Vâng ạ. Tôi sẽ chuyển lời cho anh Tanaka.']]});

/* ===== Điền vào chỗ trống: g = chỉ số JGRAMMAR (-1: từ vựng, trợ số từ, chia động từ, trợ từ cố định) ===== */
const JFILL = [
 {g:0,q:'私___ベトナム人です。',o:['は','を','に','で'],a:0,r:'わたしはベトナムじんです。',vi:'Tôi là người Việt Nam.',why:'は đánh dấu chủ đề (đọc “wa”). を chỉ tân ngữ của động từ; に, で không đứng trước câu danh từ です kiểu này.'},
 {g:0,q:'田中さんは先生___ありません。',o:['には','では','とは','をは'],a:1,r:'たなかさんはせんせいではありません。',vi:'Anh Tanaka không phải là giáo viên.',why:'Phủ định của です là ではありません (khẩu ngữ: じゃありません).'},
 {g:0,q:'私はグエン___。',o:['ます','います','です','あります'],a:2,r:'わたしはグエンです。',vi:'Tôi là Nguyễn.',why:'Câu danh từ kết thúc bằng です; ます chỉ gắn sau thân động từ.'},
 {g:0,q:'あの人は医者じゃ___。',o:['いません','ません','でした','ありません'],a:3,r:'あのひとはいしゃじゃありません。',vi:'Người kia không phải là bác sĩ.',why:'じゃありません = ではありません. いません là “không có/không ở” (người), không dùng để phủ định danh từ.'},
 {g:0,q:'私は会社員___ありません。学生です。',o:['では','が','を','に'],a:0,r:'わたしはかいしゃいんではありません。がくせいです。',vi:'Tôi không phải nhân viên công ty. Tôi là sinh viên.',why:'Phủ định câu danh từ: N ではありません. 会社員がありません là sai (あります dùng cho vật).'},
 {g:1,q:'田中さんは会社員です___。',o:['が','か','を','は'],a:1,r:'たなかさんはかいしゃいんですか。',vi:'Anh Tanaka là nhân viên công ty à?',why:'Thêm か vào cuối câu để hỏi, không đảo trật tự từ. が, を, は không đứng cuối câu.'},
 {g:1,q:'これはペンですか。…いいえ、___。',o:['そうです','ありません','違います','いません'],a:2,r:'これはペンですか。いいえ、ちがいます。',vi:'Đây là cái bút à? — Không, không phải.',why:'いいえ đi với 違います; そうです đi với はい.'},
 {g:1,q:'A：学生ですか。B：はい、___。',o:['違います','そうですか','ありません','そうです'],a:3,r:'がくせいですか。はい、そうです。',vi:'Bạn là sinh viên à? — Vâng, đúng vậy.',why:'Khẳng định: はい、そうです. そうですか là “vậy à?” (đáp lại thông tin), không dùng để trả lời.'},
 {g:1,q:'あの人は___ですか。…田中さんです。',o:['誰','何','いつ','いくら'],a:0,r:'あのひとはだれですか。たなかさんです。',vi:'Người kia là ai? — Là anh Tanaka.',why:'Hỏi người dùng 誰 (lịch sự hơn: どなた). 何 hỏi vật, いつ hỏi thời gian.'},
 {g:1,q:'トイレは___ですか。…あそこです。',o:['誰','どこ','いつ','何'],a:1,r:'トイレはどこですか。あそこです。',vi:'Nhà vệ sinh ở đâu? — Ở đằng kia.',why:'Câu trả lời là nơi chốn (あそこ) nên câu hỏi dùng どこ.'},
 {g:2,q:'これは私___本です。',o:['は','が','の','を'],a:2,r:'これはわたしのほんです。',vi:'Đây là sách của tôi.',why:'N1 の N2: sở hữu. Người sở hữu đứng trước, vật đứng sau.'},
 {g:2,q:'日本語___先生',o:['な','に','で','の'],a:3,r:'にほんごのせんせい',vi:'giáo viên tiếng Nhật',why:'Danh từ bổ nghĩa cho danh từ dùng の; な chỉ dùng sau tính từ な.'},
 {g:2,q:'それは誰___傘ですか。',o:['の','が','に','と'],a:0,r:'それはだれのかさですか。',vi:'Đó là cái ô của ai?',why:'Hỏi chủ sở hữu: 誰の + N.'},
 {g:2,q:'この鞄は田中さん___です。',o:['が','の','に','を'],a:1,r:'このかばんはたなかさんのです。',vi:'Cái cặp này là của anh Tanaka.',why:'の có thể đứng một mình thay cho danh từ đã rõ: 田中さんの(鞄)です.'},
 {g:2,q:'トヨタは日本___会社です。',o:['に','で','の','へ'],a:2,r:'トヨタはにほんのかいしゃです。',vi:'Toyota là công ty của Nhật.',why:'日本の会社 = công ty Nhật; に/で/へ không nối hai danh từ.'},
 {g:3,q:'A：私は学生です。B：私___学生です。',o:['を','に','で','も'],a:3,r:'わたしはがくせいです。わたしもがくせいです。',vi:'Tôi là sinh viên. — Tôi cũng là sinh viên.',why:'も = “cũng”, thay chỗ は.'},
 {g:3,q:'田中さんはコーヒーを飲みます。私___コーヒーを飲みます。',o:['も','を','に','で'],a:0,r:'たなかさんはコーヒーをのみます。わたしもコーヒーをのみます。',vi:'Anh Tanaka uống cà phê. Tôi cũng uống cà phê.',why:'Chủ ngữ “cũng” làm → 私も.'},
 {g:3,q:'パンを買いました。卵___買いました。',o:['が','も','に','で'],a:1,r:'パンをかいました。たまごもかいました。',vi:'Tôi đã mua bánh mì. Tôi cũng mua trứng.',why:'も thay cho を (không nói をも). 卵が買いました sai vì 買う cần tân ngữ.'},
 {g:3,q:'日曜日は休みです。土曜日___休みです。',o:['を','で','も','へ'],a:2,r:'にちようびはやすみです。どようびもやすみです。',vi:'Chủ nhật là ngày nghỉ. Thứ Bảy cũng nghỉ.',why:'Nói “cũng” cho chủ đề thứ hai → も.'},
 {g:3,q:'昨日はどこへ___行きませんでした。',o:['が','を','は','も'],a:3,r:'きのうはどこへもいきませんでした。',vi:'Hôm qua tôi không đi đâu cả.',why:'Từ để hỏi + (trợ từ) + も + phủ định = “không … nào cả”. Với へ thì giữ へ rồi thêm も.'},
 {g:4,q:'___本は私のです。',o:['この','これ','ここ','こちら'],a:0,r:'このほんはわたしのです。',vi:'Quyển sách này là của tôi.',why:'Trước danh từ phải dùng この; これ đứng một mình.'},
 {g:4,q:'___は何ですか。',o:['この','これ','あの','その'],a:1,r:'これはなんですか。',vi:'Cái này là cái gì?',why:'Đứng một mình làm chủ đề → これ; この/あの/その phải có danh từ theo sau.'},
 {g:4,q:'___人は誰ですか。',o:['あれ','あそこ','あの','あちら'],a:2,r:'あのひとはだれですか。',vi:'Người kia là ai?',why:'Có danh từ 人 theo sau → あの. あれ không đi trực tiếp với danh từ.'},
 {g:4,q:'すみません、___はいくらですか。',o:['その','どの','あの','それ'],a:3,r:'すみません、それはいくらですか。',vi:'Xin lỗi, cái đó bao nhiêu tiền?',why:'Không có danh từ theo sau → それ. その/どの/あの cần danh từ.'},
 {g:4,q:'___パソコンは会社のです。',o:['その','それ','そこ','どれ'],a:0,r:'そのパソコンはかいしゃのです。',vi:'Cái máy tính đó là của công ty.',why:'Trước danh từ パソコン → その.'},
 {g:5,q:'私はパン___食べます。',o:['が','を','に','で'],a:1,r:'わたしはパンをたべます。',vi:'Tôi ăn bánh mì.',why:'Tân ngữ trực tiếp của động từ đánh dấu bằng を (đọc “o”).'},
 {g:5,q:'毎朝コーヒー___飲みます。',o:['に','で','を','へ'],a:2,r:'まいあさコーヒーをのみます。',vi:'Sáng nào tôi cũng uống cà phê.',why:'飲む cần tân ngữ → を.'},
 {g:5,q:'私は毎日日本語を___。',o:['勉強','勉強を','勉強です','勉強します'],a:3,r:'わたしはまいにちにほんごをべんきょうします。',vi:'Hằng ngày tôi học tiếng Nhật.',why:'Câu kết thúc bằng động từ. 勉強 là danh từ, cần する → 勉強します.'},
 {g:5,q:'田中さんは新聞___読みます。',o:['を','に','へ','が'],a:0,r:'たなかさんはしんぶんをよみます。',vi:'Anh Tanaka đọc báo.',why:'読む cần tân ngữ → を.'},
 {g:5,q:'私は毎晩テレビ___見ます。',o:['に','を','へ','が'],a:1,r:'わたしはまいばんテレビをみます。',vi:'Tối nào tôi cũng xem tivi.',why:'見る là động từ có tân ngữ → を. が đi với 見える (N4).'},
 {g:6,q:'昨日は働き___。',o:['ません','ます','ませんでした','ましょう'],a:2,r:'きのうははたらきませんでした。',vi:'Hôm qua tôi đã không làm việc.',why:'昨日 là quá khứ → phủ định quá khứ ませんでした.'},
 {g:6,q:'明日、東京へ行き___。',o:['ました','ませんでした','でした','ます'],a:3,r:'あした、とうきょうへいきます。',vi:'Ngày mai tôi đi Tokyo.',why:'Tương lai dùng dạng ます (không có thì tương lai riêng).'},
 {g:6,q:'昨日、映画を見___。',o:['ました','ます','ません','ましょう'],a:0,r:'きのう、えいがをみました。',vi:'Hôm qua tôi đã xem phim.',why:'Quá khứ khẳng định → ました.'},
 {g:6,q:'お酒は好きじゃありませんから、飲み___。',o:['ました','ません','でした','ましょう'],a:1,r:'おさけはすきじゃありませんから、のみません。',vi:'Tôi không thích rượu nên tôi không uống.',why:'Hiện tại phủ định → ません. でした không gắn sau thân động từ.'},
 {g:6,q:'先週の日曜日は何をし___か。',o:['ます','ません','ました','です'],a:2,r:'せんしゅうのにちようびはなにをしましたか。',vi:'Chủ nhật tuần trước bạn đã làm gì?',why:'先週 là quá khứ → しましたか.'},
 {g:7,q:'七時___起きます。',o:['で','を','へ','に'],a:3,r:'しちじにおきます。',vi:'Tôi dậy lúc 7 giờ.',why:'Mốc giờ cụ thể + に.'},
 {g:7,q:'来年日本___行きます。',o:['へ','で','を','と'],a:0,r:'らいねんにほんへいきます。',vi:'Năm sau tôi đi Nhật.',why:'へ (đọc “e”) chỉ hướng đi. 来年 là thời gian tương đối nên không có に.'},
 {g:7,q:'月曜日___会議があります。',o:['を','に','へ','と'],a:1,r:'げつようびにかいぎがあります。',vi:'Thứ Hai có cuộc họp.',why:'Thứ trong tuần là mốc cụ thể → に.'},
 {g:7,q:'毎朝八時___家を出ます。',o:['で','を','に','へ'],a:2,r:'まいあさはちじにいえをでます。',vi:'Sáng nào tôi cũng ra khỏi nhà lúc 8 giờ.',why:'毎朝 không có に, nhưng giờ cụ thể 八時 thì có に.'},
 {g:7,q:'友達はベトナム___帰りました。',o:['で','を','と','へ'],a:3,r:'ともだちはベトナムへかえりました。',vi:'Bạn tôi đã về Việt Nam.',why:'Hướng/đích của 帰る → へ (hoặc に).'},
 {g:8,q:'会社___働きます。',o:['で','に','を','へ'],a:0,r:'かいしゃではたらきます。',vi:'Tôi làm việc ở công ty.',why:'Nơi diễn ra hành động → で. に dùng cho nơi tồn tại (います/あります).'},
 {g:8,q:'電車___行きます。',o:['に','で','を','が'],a:1,r:'でんしゃでいきます。',vi:'Tôi đi bằng tàu điện.',why:'Phương tiện → で.'},
 {g:8,q:'図書館___本を読みます。',o:['に','へ','で','を'],a:2,r:'としょかんでほんをよみます。',vi:'Tôi đọc sách ở thư viện.',why:'Nơi hành động 読む diễn ra → で.'},
 {g:8,q:'箸___ご飯を食べます。',o:['を','に','が','で'],a:3,r:'はしでごはんをたべます。',vi:'Tôi ăn cơm bằng đũa.',why:'Công cụ → で.'},
 {g:8,q:'レポートはメール___送ってください。',o:['で','に','へ','を'],a:0,r:'レポートはメールでおくってください。',vi:'Hãy gửi báo cáo qua email.',why:'Phương tiện gửi → メールで.'},
 {g:9,q:'友達___映画を見ます。',o:['を','と','へ','で'],a:1,r:'ともだちとえいがをみます。',vi:'Tôi xem phim với bạn.',why:'Người cùng làm → と.'},
 {g:9,q:'パン___卵を買いました。',o:['も','の','と','で'],a:2,r:'パンとたまごをかいました。',vi:'Tôi đã mua bánh mì và trứng.',why:'Nối hai danh từ “và” → と.'},
 {g:9,q:'昨日、家族___旅行しました。',o:['を','に','へ','と'],a:3,r:'きのう、かぞくとりょこうしました。',vi:'Hôm qua tôi đi du lịch với gia đình.',why:'Cùng với ai → と.'},
 {g:9,q:'田中さん___一緒に昼ご飯を食べました。',o:['と','を','へ','で'],a:0,r:'たなかさんといっしょにひるごはんをたべました。',vi:'Tôi đã ăn trưa cùng anh Tanaka.',why:'N と一緒に = cùng với N.'},
 {g:9,q:'机の上に本___ノートがあります。',o:['も','と','を','で'],a:1,r:'つくえのうえにほんとノートがあります。',vi:'Trên bàn có sách và vở.',why:'Liệt kê danh từ → と.'},
 {g:10,q:'九時___五時まで働きます。',o:['まで','に','から','で'],a:2,r:'くじからごじまではたらきます。',vi:'Tôi làm việc từ 9 giờ đến 5 giờ.',why:'Điểm bắt đầu → から.'},
 {g:10,q:'月曜日から金曜日___働きます。',o:['から','に','へ','まで'],a:3,r:'げつようびからきんようびまではたらきます。',vi:'Tôi làm việc từ thứ Hai đến thứ Sáu.',why:'Điểm kết thúc → まで.'},
 {g:10,q:'家から駅___歩いて十分です。',o:['まで','から','を','が'],a:0,r:'いえからえきまであるいてじゅっぷんです。',vi:'Từ nhà đến ga đi bộ mất 10 phút.',why:'から … まで = từ … đến. 十分 ở đây đọc じゅっぷん (10 phút).'},
 {g:10,q:'ハノイ___東京まで飛行機で六時間ぐらいです。',o:['まで','から','を','が'],a:1,r:'ハノイからとうきょうまでひこうきでろくじかんぐらいです。',vi:'Từ Hà Nội đến Tokyo đi máy bay mất khoảng 6 tiếng.',why:'Điểm xuất phát → から.'},
 {g:10,q:'昼休みは十二時から一時___です。',o:['から','に','まで','で'],a:2,r:'ひるやすみはじゅうにじからいちじまでです。',vi:'Giờ nghỉ trưa từ 12 giờ đến 1 giờ.',why:'Kết thúc khoảng thời gian → まで.'},
 {g:11,q:'静か___部屋',o:['の','い','に','な'],a:3,r:'しずかなへや',vi:'căn phòng yên tĩnh',why:'Tính từ な + な + danh từ.'},
 {g:11,q:'今日は寒く___です。',o:['ない','じゃない','くない','な'],a:0,r:'きょうはさむくないです。',vi:'Hôm nay không lạnh.',why:'Tính từ い: bỏ い + くない → 寒くない. Đã có 寒く nên chỉ thêm ない.'},
 {g:11,q:'この町は___じゃありません。',o:['新しい','にぎやか','大きい','高い'],a:1,r:'このまちはにぎやかじゃありません。',vi:'Thị trấn này không náo nhiệt.',why:'じゃありません đi với tính từ な. Tính từ い phải là 新しくないです…'},
 {g:11,q:'きれい___花ですね。',o:['い','の','な','く'],a:2,r:'きれいなはなですね。',vi:'Hoa đẹp quá nhỉ.',why:'きれい là tính từ な dù kết thúc bằng い.'},
 {g:11,q:'この料理はあまりおいし___です。',o:['いない','じゃない','くありません','くない'],a:3,r:'このりょうりはあまりおいしくないです。',vi:'Món này không ngon lắm.',why:'あまり đi với phủ định; tính từ い: おいしい → おいしくない. くありません không đi với です.'},
 {g:11,q:'この本は___です。',o:['おもしろい','おもしろいな','おもしろな','おもしろく'],a:0,r:'このほんはおもしろいです。',vi:'Quyển sách này hay.',why:'Tính từ い + です giữ nguyên い, không thêm な.'},
 {g:12,q:'机の上に本が___。',o:['います','あります','です','ます'],a:1,r:'つくえのうえにほんがあります。',vi:'Trên bàn có quyển sách.',why:'Đồ vật → あります.'},
 {g:12,q:'会議室に部長が___。',o:['あります','です','います','いきます'],a:2,r:'かいぎしつにぶちょうがいます。',vi:'Trưởng phòng đang ở phòng họp.',why:'Người → います.'},
 {g:12,q:'部長は会議室___います。',o:['で','を','へ','に'],a:3,r:'ぶちょうはかいぎしつにいます。',vi:'Trưởng phòng đang ở phòng họp.',why:'Nơi tồn tại → に; で chỉ nơi diễn ra hành động.'},
 {g:12,q:'公園に犬が___。',o:['います','あります','いります','です'],a:0,r:'こうえんにいぬがいます。',vi:'Trong công viên có con chó.',why:'Con vật → います.'},
 {g:12,q:'駅の前に銀行___あります。',o:['を','が','で','へ'],a:1,r:'えきのまえにぎんこうがあります。',vi:'Trước nhà ga có ngân hàng.',why:'Nơi に + vật が あります.'},
 {g:12,q:'明日、会議が___。',o:['います','です','あります','いきます'],a:2,r:'あした、かいぎがあります。',vi:'Ngày mai có cuộc họp.',why:'Sự kiện (họp, tiệc, kỳ thi) cũng dùng あります.'},
 {g:13,q:'私は音楽___好きです。',o:['を','に','で','が'],a:3,r:'わたしはおんがくがすきです。',vi:'Tôi thích âm nhạc.',why:'Đối tượng của 好き dùng が, không dùng を.'},
 {g:13,q:'日本語___少し分かります。',o:['が','を','に','へ'],a:0,r:'にほんごがすこしわかります。',vi:'Tôi hiểu một chút tiếng Nhật.',why:'分かる đi với が.'},
 {g:13,q:'兄は料理___上手です。',o:['を','が','に','で'],a:1,r:'あにはりょうりがじょうずです。',vi:'Anh trai tôi nấu ăn giỏi.',why:'Khả năng: N が 上手です.'},
 {g:13,q:'私は魚___嫌いです。',o:['を','に','が','へ'],a:2,r:'わたしはさかながきらいです。',vi:'Tôi ghét cá.',why:'嫌い cũng dùng が như 好き.'},
 {g:13,q:'田中さんはベトナム語___分かりますか。',o:['を','に','へ','が'],a:3,r:'たなかさんはベトナムごがわかりますか。',vi:'Anh Tanaka có hiểu tiếng Việt không?',why:'分かる + が (lỗi hay gặp: dùng を).'},
 {g:14,q:'日本へ行き___です。',o:['たい','ます','ない','た'],a:0,r:'にほんへいきたいです。',vi:'Tôi muốn đi Nhật.',why:'V bỏ ます + たい. ますです / ないです sai nghĩa hoặc sai dạng.'},
 {g:14,q:'冷たい水が飲み___です。',o:['たく','たい','ましょう','ません'],a:1,r:'つめたいみずがのみたいです。',vi:'Tôi muốn uống nước lạnh.',why:'Trước です dùng たい; たく phải đi với ない.'},
 {g:14,q:'今日は何も食べ___ないです。',o:['たい','ます','たく','て'],a:2,r:'きょうはなにもたべたくないです。',vi:'Hôm nay tôi không muốn ăn gì cả.',why:'たい chia như tính từ い: phủ định たくない.'},
 {g:14,q:'週末は何をし___ですか。',o:['ます','て','た','たい'],a:3,r:'しゅうまつはなにをしたいですか。',vi:'Cuối tuần bạn muốn làm gì?',why:'Hỏi mong muốn của người nghe (ngang hàng): V たいですか.'},
 {g:14,q:'将来、日本の会社で働き___です。',o:['たい','たく','ます','ましょう'],a:0,r:'しょうらい、にほんのかいしゃではたらきたいです。',vi:'Sau này tôi muốn làm việc ở công ty Nhật.',why:'Mong muốn → たいです.'},
 {g:15,q:'A：一緒に昼ご飯を食べ___か。B：ええ、食べましょう。',o:['ました','ません','て','ろ'],a:1,r:'いっしょにひるごはんをたべませんか。ええ、たべましょう。',vi:'Ăn trưa cùng nhau không? — Ừ, ăn thôi.',why:'Mời lịch sự: V ませんか. ましたか là hỏi việc đã qua, không hợp với câu đáp.'},
 {g:15,q:'A：少し休み___。B：ええ、そうしましょう。',o:['ました','ません','ましょう','ませんでした'],a:2,r:'すこしやすみましょう。ええ、そうしましょう。',vi:'Nghỉ một chút đi. — Ừ, nghỉ thôi.',why:'Rủ cùng làm: V ましょう.'},
 {g:15,q:'今晩、一緒に飲みに行き___か。…いいですね。',o:['ませんでした','ました','ない','ません'],a:3,r:'こんばん、いっしょにのみにいきませんか。いいですね。',vi:'Tối nay đi uống cùng nhau không? — Hay đấy.',why:'今晩 là tương lai; mời → ませんか.'},
 {g:15,q:'A：駅まで一緒に行きませんか。B：ええ、行き___。',o:['ましょう','ません','ませんか','ました'],a:0,r:'えきまでいっしょにいきませんか。ええ、いきましょう。',vi:'Cùng đi đến ga không? — Ừ, đi thôi.',why:'Đồng ý lời mời → ええ、V ましょう.'},
 {g:15,q:'A：窓を開け___か。B：ええ、お願いします。',o:['ました','ましょう','ません','ませんでした'],a:1,r:'まどをあけましょうか。ええ、おねがいします。',vi:'Để tôi mở cửa sổ nhé? — Vâng, nhờ anh.',why:'V ましょうか = đề nghị giúp; đáp お願いします.'},
 {g:16,q:'ちょっと待___ください。',o:['て','んで','って','いて'],a:2,r:'ちょっとまってください。',vi:'Xin đợi một chút.',why:'Đuôi つ → って: 待つ → 待って.'},
 {g:16,q:'資料を確認し___ください。',o:['で','た','ない','て'],a:3,r:'しりょうをかくにんしてください。',vi:'Hãy kiểm tra tài liệu.',why:'する → して.'},
 {g:16,q:'ここに名前を書___ください。',o:['いて','って','んで','して'],a:0,r:'ここになまえをかいてください。',vi:'Hãy viết tên vào đây.',why:'Đuôi く → いて: 書く → 書いて.'},
 {g:16,q:'この本を読___ください。',o:['って','んで','いて','て'],a:1,r:'このほんをよんでください。',vi:'Hãy đọc quyển sách này.',why:'Đuôi む → んで: 読む → 読んで.'},
 {g:16,q:'もう少しゆっくり話___ください。',o:['いて','って','して','んで'],a:2,r:'もうすこしゆっくりはなしてください。',vi:'Xin nói chậm hơn một chút.',why:'Đuôi す → して: 話す → 話して.'},
 {g:16,q:'明日、九時に来___ください。',o:['って','いて','んで','て'],a:3,r:'あした、くじにきてください。',vi:'Ngày mai hãy đến lúc 9 giờ.',why:'来る → 来て (đọc きて).'},
 {g:17,q:'今、雨が降っ___。',o:['ています','てあります','てください','ていきます'],a:0,r:'いま、あめがふっています。',vi:'Bây giờ trời đang mưa.',why:'Hành động đang diễn ra → ています.'},
 {g:17,q:'東京に住___います。',o:['って','んで','いて','して'],a:1,r:'とうきょうにすんでいます。',vi:'Tôi đang sống ở Tokyo.',why:'住む → 住んで; trạng thái kéo dài → 住んでいます.'},
 {g:17,q:'田中さんは今、電話をし___。',o:['てください','たことがあります','ています','ないでください'],a:2,r:'たなかさんはいま、でんわをしています。',vi:'Anh Tanaka bây giờ đang gọi điện.',why:'今 + đang làm → ています.'},
 {g:17,q:'姉は銀行で働い___。',o:['てください','てはいけません','ましょう','ています'],a:3,r:'あねはぎんこうではたらいています。',vi:'Chị gái tôi làm việc ở ngân hàng.',why:'Nghề nghiệp, công việc hiện tại → ています.'},
 {g:17,q:'A：部長はどこですか。B：会議室で会議をし___。',o:['ています','てください','ましょう','ないでください'],a:0,r:'ぶちょうはどこですか。かいぎしつでかいぎをしています。',vi:'Trưởng phòng đâu rồi? — Đang họp ở phòng họp.',why:'Mô tả việc đang diễn ra → ています.'},
 {g:18,q:'写真を撮っ___いいですか。',o:['ては','ても','でも','から'],a:1,r:'しゃしんをとってもいいですか。',vi:'Tôi chụp ảnh được không?',why:'Xin phép: V てもいいですか. ては đi với いけません.'},
 {g:18,q:'ここでたばこを吸っ___いけません。',o:['ても','て','ては','でも'],a:2,r:'ここでたばこをすってはいけません。',vi:'Không được hút thuốc ở đây.',why:'Cấm: V てはいけません (khẩu ngữ: ちゃいけません).'},
 {g:18,q:'A：窓を開けてもいいですか。B：はい、___。',o:['いけません','だめです','すみません','いいですよ'],a:3,r:'まどをあけてもいいですか。はい、いいですよ。',vi:'Tôi mở cửa sổ được không? — Vâng, được chứ.',why:'Đồng ý: はい、いいですよ / どうぞ. いけません, だめです mâu thuẫn với はい.'},
 {g:18,q:'会議中に電話をかけ___はいけません。',o:['て','で','た','ない'],a:0,r:'かいぎちゅうにでんわをかけてはいけません。',vi:'Không được gọi điện trong lúc họp.',why:'かける → かけて + はいけません.'},
 {g:18,q:'このパソコンを使っ___いいですか。…はい、どうぞ。',o:['ては','ても','でも','から'],a:1,r:'このパソコンをつかってもいいですか。はい、どうぞ。',vi:'Tôi dùng máy tính này được không? — Vâng, xin mời.',why:'Xin phép → てもいいですか.'},
 {g:19,q:'ここに車を止め___ください。',o:['なくて','ない','ないで','ません'],a:2,r:'ここにくるまをとめないでください。',vi:'Xin đừng đỗ xe ở đây.',why:'V ない + で + ください. なくてください là sai.'},
 {g:19,q:'会議室でご飯を食べ___でください。',o:['なく','ません','ます','ない'],a:3,r:'かいぎしつでごはんをたべないでください。',vi:'Xin đừng ăn cơm trong phòng họp.',why:'食べる → 食べない + でください.'},
 {g:19,q:'パスワードを忘れ___ください。',o:['ないで','ないの','なくて','ません'],a:0,r:'パスワードをわすれないでください。',vi:'Xin đừng quên mật khẩu.',why:'Nhờ đừng làm → ないでください.'},
 {g:19,q:'このファイルは削除し___ください。',o:['なくて','ないで','ない','ません'],a:1,r:'このファイルはさくじょしないでください。',vi:'Xin đừng xóa file này.',why:'する → しない → しないでください.'},
 {g:19,q:'心配し___ください。大丈夫ですよ。',o:['ないの','ません','ないで','なかった'],a:2,r:'しんぱいしないでください。だいじょうぶですよ。',vi:'Đừng lo. Không sao đâu.',why:'Khuyên đừng làm → ないでください.'},
 {g:20,q:'日本へ行っ___ことがあります。',o:['て','ない','る','た'],a:3,r:'にほんへいったことがあります。',vi:'Tôi đã từng đến Nhật.',why:'Kinh nghiệm: V た + ことがあります. 行く → 行った.'},
 {g:20,q:'富士山に登った___があります。',o:['こと','もの','の','から'],a:0,r:'ふじさんにのぼったことがあります。',vi:'Tôi đã từng leo núi Phú Sĩ.',why:'Mẫu cố định: たことがあります.'},
 {g:20,q:'すしを食べ___ことがありますか。',o:['て','た','ます','たい'],a:1,r:'すしをたべたことがありますか。',vi:'Bạn đã từng ăn sushi chưa?',why:'Nhóm 2: 食べる → 食べた.'},
 {g:20,q:'A：日本の映画を見たことがありますか。B：いいえ、一度も___。',o:['あります','いません','ありません','します'],a:2,r:'にほんのえいがをみたことがありますか。いいえ、いちどもありません。',vi:'Bạn đã từng xem phim Nhật chưa? — Chưa, chưa lần nào.',why:'Chưa từng → (たことが)ありません; 一度も đi với phủ định.'},
 {g:20,q:'私はまだ飛行機に乗った___ありません。',o:['ことを','ものが','ときに','ことが'],a:3,r:'わたしはまだひこうきにのったことがありません。',vi:'Tôi chưa từng đi máy bay.',why:'Mẫu cố định: たことがありません.'},
 {g:21,q:'東京は大阪___大きいです。',o:['より','ほう','から','まで'],a:0,r:'とうきょうはおおさかよりおおきいです。',vi:'Tokyo lớn hơn Osaka.',why:'より đứng sau vật bị so sánh (vật “kém hơn”).'},
 {g:21,q:'バスより電車の___が速いです。',o:['より','ほう','こと','もの'],a:1,r:'バスよりでんしゃのほうがはやいです。',vi:'Tàu điện nhanh hơn xe buýt.',why:'N のほうが = “N thì … hơn”.'},
 {g:21,q:'果物の中で、りんごが___好きです。',o:['より','ほう','いちばん','もっと'],a:2,r:'くだもののなかで、りんごがいちばんすきです。',vi:'Trong các loại hoa quả, tôi thích táo nhất.',why:'N の中で … いちばん = nhất trong nhóm.'},
 {g:21,q:'コーヒーと紅茶と___が好きですか。',o:['どれ','何','誰','どちら'],a:3,r:'コーヒーとこうちゃとどちらがすきですか。',vi:'Cà phê và trà đen, bạn thích cái nào hơn?',why:'Chọn một trong HAI → どちら; どれ dùng cho ba thứ trở lên.'},
 {g:21,q:'家族の___で、父がいちばん背が高いです。',o:['中','後','上','前'],a:0,r:'かぞくのなかで、ちちがいちばんせがたかいです。',vi:'Trong gia đình, bố tôi cao nhất.',why:'Phạm vi so sánh nhất: N の中で.'},
 {g:22,q:'時間がありません___、タクシーで行きます。',o:['まで','から','より','と'],a:1,r:'じかんがありませんから、タクシーでいきます。',vi:'Vì không có thời gian nên tôi đi taxi.',why:'から đứng cuối vế lý do.'},
 {g:22,q:'雨が降っています___、傘を持って行きます。',o:['まで','より','から','を'],a:2,r:'あめがふっていますから、かさをもっていきます。',vi:'Vì trời đang mưa nên tôi mang ô đi.',why:'Lý do + から, kết quả phía sau.'},
 {g:22,q:'A：どうして会社を休みましたか。B：熱がありました___。',o:['まで','より','で','から'],a:3,r:'どうしてかいしゃをやすみましたか。ねつがありましたから。',vi:'Sao anh nghỉ làm? — Vì tôi bị sốt.',why:'Trả lời どうして bằng “… から。”.'},
 {g:22,q:'この店は安い___、いつもここで買います。',o:['から','まで','より','を'],a:0,r:'このみせはやすいから、いつもここでかいます。',vi:'Cửa hàng này rẻ nên tôi luôn mua ở đây.',why:'Tính từ い + から.'},
 {g:22,q:'締め切りは明日です___、今日は残業します。',o:['まで','から','より','で'],a:1,r:'しめきりはあしたですから、きょうはざんぎょうします。',vi:'Hạn chót là ngày mai nên hôm nay tôi làm thêm giờ.',why:'です + から nêu lý do.'},
 {g:23,q:'（退社する時）お先に___。',o:['お疲れ様です','いただきます','失礼します','はじめまして'],a:2,r:'おさきにしつれいします。',vi:'Tôi xin phép về trước.',why:'Câu cố định khi về trước đồng nghiệp: お先に失礼します.'},
 {g:23,q:'（仕事が終わった同僚に）___様です。',o:['お先','お願い','お元気','お疲れ'],a:3,r:'おつかれさまです。',vi:'Anh/chị vất vả rồi.',why:'Chào đồng nghiệp: お疲れ様です.'},
 {g:23,q:'（上司に）___、この資料を確認していただけますか。',o:['部長','あなた','君','お前'],a:0,r:'ぶちょう、このしりょうをかくにんしていただけますか。',vi:'Trưởng phòng, anh xem giúp tài liệu này được không ạ?',why:'Gọi cấp trên bằng chức danh; あなた, 君, お前 là thất lễ.'},
 {g:23,q:'（初めて会った人に）はじめまして。グエン___。どうぞよろしくお願いします。',o:['さんです','です','くんです','様です'],a:1,r:'はじめまして。グエンです。どうぞよろしくおねがいします。',vi:'Rất vui được gặp. Tôi là Nguyễn. Mong được giúp đỡ.',why:'Không gắn さん/くん/様 cho tên mình.'},
 {g:23,q:'（お客様に）少々お待ち___。',o:['なさい','しろ','ください','くれ'],a:2,r:'しょうしょうおまちください。',vi:'Xin quý khách đợi một chút.',why:'Với khách: お待ちください. なさい, しろ, くれ là mệnh lệnh, thất lễ.'},
 {g:24,q:'朝起き___、シャワーを浴びます。',o:['た','ます','ない','て'],a:3,r:'あさおきて、シャワーをあびます。',vi:'Sáng dậy, tôi tắm vòi sen.',why:'Nối hành động theo thứ tự → thể て.'},
 {g:24,q:'メールを確認して___、会議に出ます。',o:['から','まで','より','ので'],a:0,r:'メールをかくにんしてから、かいぎにでます。',vi:'Sau khi kiểm tra email, tôi dự họp.',why:'V てから = sau khi làm xong V.'},
 {g:24,q:'昨日はデパートへ行っ___、服を買いました。',o:['た','て','で','に'],a:1,r:'きのうはデパートへいって、ふくをかいました。',vi:'Hôm qua tôi đi trung tâm thương mại và mua quần áo.',why:'Giữa câu dùng て; thì quá khứ nằm ở động từ cuối.'},
 {g:24,q:'手を洗っ___から、ご飯を食べます。',o:['た','で','て','ない'],a:2,r:'てをあらってから、ごはんをたべます。',vi:'Rửa tay xong rồi tôi ăn cơm.',why:'洗う → 洗って + から.'},
 {g:24,q:'駅で電車を降り___、バスに乗ります。',o:['で','た','る','て'],a:3,r:'えきででんしゃをおりて、バスにのります。',vi:'Xuống tàu ở ga rồi tôi lên xe buýt.',why:'降りる (nhóm 2) → 降りて.'},
 {g:25,q:'新しいパソコン___ほしいです。',o:['が','へ','に','で'],a:0,r:'あたらしいパソコンがほしいです。',vi:'Tôi muốn có máy tính mới.',why:'Vật mong muốn đánh dấu bằng が.'},
 {g:25,q:'今、何が___ですか。',o:['ほしく','ほしい','ましょう','ください'],a:1,r:'いま、なにがほしいですか。',vi:'Bây giờ bạn muốn có gì?',why:'ほしい + です; ほしく phải đi với ない.'},
 {g:25,q:'車はほし___です。',o:['いない','じゃない','くない','ません'],a:2,r:'くるまはほしくないです。',vi:'Tôi không muốn có ô tô.',why:'ほしい là tính từ い: ほしくないです.'},
 {g:25,q:'友達が___です。',o:['ほしく','ほしいな','たい','ほしい'],a:3,r:'ともだちがほしいです。',vi:'Tôi muốn có bạn.',why:'N が ほしいです; たい phải gắn sau động từ.'},
 {g:25,q:'日本へ___です。',o:['行きたい','ほしい','行きほしい','行くほしい'],a:0,r:'にほんへいきたいです。',vi:'Tôi muốn đi Nhật.',why:'Muốn LÀM → V たい; ほしい chỉ đi với danh từ (vật).'},
 {g:26,q:'寝る___に、歯を磨きます。',o:['後','前','中','間'],a:1,r:'ねるまえに、はをみがきます。',vi:'Trước khi ngủ, tôi đánh răng.',why:'V thể từ điển + 前に.'},
 {g:26,q:'仕事の___で、ジムへ行きます。',o:['前','中','後','間'],a:2,r:'しごとのあとで、ジムへいきます。',vi:'Sau giờ làm, tôi đi tập gym.',why:'N の後で = sau N. 前 thì phải là 前に.'},
 {g:26,q:'会議が終わった___で、報告します。',o:['前','中','とき','後'],a:3,r:'かいぎがおわったあとで、ほうこくします。',vi:'Sau khi họp xong, tôi sẽ báo cáo.',why:'V た + 後で.'},
 {g:26,q:'ご飯を食べる___に、手を洗ってください。',o:['前','後','中','から'],a:0,r:'ごはんをたべるまえに、てをあらってください。',vi:'Trước khi ăn cơm, hãy rửa tay.',why:'V từ điển + 前に; 後 phải đi với thể た và で.'},
 {g:26,q:'日本へ___前に、日本語を勉強しました。',o:['来た','来る','来て','来ない'],a:1,r:'にほんへくるまえに、にほんごをべんきょうしました。',vi:'Trước khi đến Nhật, tôi đã học tiếng Nhật.',why:'前に luôn đi với thể từ điển, kể cả khi câu ở quá khứ.'},
 {g:27,q:'りんごを___買いました。',o:['三人','三枚','三つ','三本'],a:2,r:'りんごをみっつかいました。',vi:'Tôi đã mua ba quả táo.',why:'Vật tròn, đếm chung → つ. 人 cho người, 枚 cho vật mỏng, 本 cho vật dài.'},
 {g:27,q:'ビールを二___ください。',o:['枚','人','階','本'],a:3,r:'ビールをにほんください。',vi:'Cho tôi hai chai bia.',why:'Chai (vật dài) → 本.'},
 {g:27,q:'会議室に人が五___います。',o:['人','つ','枚','本'],a:0,r:'かいぎしつにひとがごにんいます。',vi:'Trong phòng họp có năm người.',why:'Người → 人 (ごにん).'},
 {g:27,q:'切手を三___ください。',o:['本','枚','人','台'],a:1,r:'きってをさんまいください。',vi:'Cho tôi ba con tem.',why:'Vật mỏng, phẳng → 枚.'},
 {g:27,q:'会社にパソコンが十___あります。',o:['人','枚','台','杯'],a:2,r:'かいしゃにパソコンがじゅうだいあります。',vi:'Công ty có mười cái máy tính.',why:'Máy móc, xe → 台.'},
 {g:27,q:'兄弟は何___いますか。',o:['つ','本','枚','人'],a:3,r:'きょうだいはなんにんいますか。',vi:'Bạn có mấy anh chị em?',why:'Hỏi số người → 何人.'},
 {g:-1,q:'ペンが一本（___）あります。',o:['いっぽん','いちほん','いちぼん','いっほん'],a:0,r:'ペンがいっぽんあります。',vi:'Có một cái bút.',why:'1 + 本 → いっぽん (xúc âm + h→p).'},
 {g:-1,q:'傘が三本（___）あります。',o:['さんほん','さんぼん','さんぽん','みっぽん'],a:1,r:'かさがさんぼんあります。',vi:'Có ba cái ô.',why:'3 + 本 → さんぼん (h→b).'},
 {g:-1,q:'鉛筆が六本（___）あります。',o:['ろくほん','ろくぽん','ろっぽん','ろっほん'],a:2,r:'えんぴつがろっぽんあります。',vi:'Có sáu cây bút chì.',why:'6 + 本 → ろっぽん.'},
 {g:-1,q:'このパンは三百円（___）です。',o:['さんひゃくえん','さんぴゃくえん','みひゃくえん','さんびゃくえん'],a:3,r:'このパンはさんびゃくえんです。',vi:'Cái bánh mì này 300 yên.',why:'300 → さんびゃく.'},
 {g:-1,q:'全部で六百円（___）です。',o:['ろっぴゃくえん','ろくひゃくえん','ろくびゃくえん','ろっひゃくえん'],a:0,r:'ぜんぶでろっぴゃくえんです。',vi:'Tổng cộng 600 yên.',why:'600 → ろっぴゃく.'},
 {g:-1,q:'このシャツは八百円（___）です。',o:['はちひゃくえん','はっぴゃくえん','はちびゃくえん','はっひゃくえん'],a:1,r:'このシャツははっぴゃくえんです。',vi:'Cái áo sơ mi này 800 yên.',why:'800 → はっぴゃく.'},
 {g:-1,q:'入場料は三千円（___）です。',o:['さんせんえん','みせんえん','さんぜんえん','さんぜいえん'],a:2,r:'にゅうじょうりょうはさんぜんえんです。',vi:'Phí vào cửa là 3.000 yên.',why:'3.000 → さんぜん (s→z).'},
 {g:-1,q:'弟は八歳（___）です。',o:['はちさい','やさい','はっせい','はっさい'],a:3,r:'おとうとははっさいです。',vi:'Em trai tôi 8 tuổi.',why:'8 + 歳 → はっさい.'},
 {g:-1,q:'四月一日（___）に入社しました。',o:['ついたち','いちにち','ひとひ','いちび'],a:0,r:'しがつついたちににゅうしゃしました。',vi:'Tôi vào công ty ngày 1 tháng 4.',why:'Ngày mùng 1 đọc ついたち; いちにち là “một ngày” (khoảng thời gian).'},
 {g:-1,q:'給料日は二十日（___）です。',o:['にじゅうにち','はつか','にじゅうか','ふつか'],a:1,r:'きゅうりょうびははつかです。',vi:'Ngày lĩnh lương là ngày 20.',why:'Ngày 20 đọc đặc biệt: はつか. ふつか là ngày 2.'},
 {g:-1,q:'八日（___）までに返事をください。',o:['はちにち','やっか','ようか','はつか'],a:2,r:'ようかまでにへんじをください。',vi:'Hãy trả lời trước ngày 8.',why:'Ngày 8 → ようか.'},
 {g:-1,q:'会議は四時（___）からです。',o:['よんじ','しじ','よっじ','よじ'],a:3,r:'かいぎはよじからです。',vi:'Cuộc họp từ 4 giờ.',why:'4 giờ đọc よじ (không phải よんじ/しじ).'},
 {g:-1,q:'毎朝九時（___）に出社します。',o:['くじ','きゅうじ','ここのじ','きゅじ'],a:0,r:'まいあさくじにしゅっしゃします。',vi:'Sáng nào tôi cũng đến công ty lúc 9 giờ.',why:'9 giờ đọc くじ.'},
 {g:-1,q:'駅まで歩いて十分（___）かかります。',o:['じゅうふん','じゅっぷん','とおふん','じゅうぶん'],a:1,r:'えきまであるいてじゅっぷんかかります。',vi:'Đi bộ đến ga mất 10 phút.',why:'10 phút → じゅっぷん (hoặc じっぷん); じゅうぶん là “đủ”.'},
 {g:-1,q:'三分（___）待ってください。',o:['さんふん','さんぶん','さんぷん','みふん'],a:2,r:'さんぷんまってください。',vi:'Hãy đợi 3 phút.',why:'3 + 分 → さんぷん.'},
 {g:-1,q:'本を一冊（___）買いました。',o:['いちさつ','ひとさつ','いっさく','いっさつ'],a:3,r:'ほんをいっさつかいました。',vi:'Tôi đã mua một cuốn sách.',why:'1 + 冊 → いっさつ.'},
 {g:-1,q:'コーヒーを三杯（___）飲みました。',o:['さんばい','さんはい','さんぱい','みはい'],a:0,r:'コーヒーをさんばいのみました。',vi:'Tôi đã uống ba cốc cà phê.',why:'3 + 杯 → さんばい.'},
 {g:-1,q:'猫が三匹（___）います。',o:['さんひき','さんびき','さんぴき','みひき'],a:1,r:'ねこがさんびきいます。',vi:'Có ba con mèo.',why:'3 + 匹 → さんびき.'},
 {g:-1,q:'卵を一個（___）ください。',o:['いちこ','ひとこ','いっこ','いっか'],a:2,r:'たまごをいっこください。',vi:'Cho tôi một quả trứng.',why:'1 + 個 → いっこ.'},
 {g:-1,q:'家族は四人（___）です。',o:['よんにん','しにん','よっにん','よにん'],a:3,r:'かぞくはよにんです。',vi:'Gia đình tôi có bốn người.',why:'4 người → よにん.'},
 {g:-1,q:'トイレは一階（___）にあります。',o:['いっかい','いちかい','ひとかい','いちがい'],a:0,r:'トイレはいっかいにあります。',vi:'Nhà vệ sinh ở tầng một.',why:'1 + 階 → いっかい.'},
 {g:-1,q:'子供たちは公園で___います。（遊ぶ）',o:['遊って','遊んで','遊いて','遊びて'],a:1,r:'こどもたちはこうえんであそんでいます。',vi:'Bọn trẻ đang chơi ở công viên.',why:'Đuôi ぶ → んで.'},
 {g:-1,q:'駅まで___ください。（行く）',o:['行いて','行んで','行って','行きて'],a:2,r:'えきまでいってください。',vi:'Hãy đi đến ga.',why:'行く là ngoại lệ: 行って, không phải 行いて.'},
 {g:-1,q:'毎朝、プールで___います。（泳ぐ）',o:['泳いて','泳って','泳んで','泳いで'],a:3,r:'まいあさ、プールでおよいでいます。',vi:'Sáng nào tôi cũng bơi ở bể bơi.',why:'Đuôi ぐ → いで.'},
 {g:-1,q:'早く家に___ください。（帰る）',o:['帰って','帰て','帰りて','帰んで'],a:0,r:'はやくいえにかえってください。',vi:'Hãy về nhà sớm.',why:'帰る thuộc nhóm 1 dù có đuôi える → 帰って.'},
 {g:-1,q:'パンを___、家に帰りました。（買う）',o:['買いて','買って','買んで','買て'],a:1,r:'パンをかって、いえにかえりました。',vi:'Tôi mua bánh mì rồi về nhà.',why:'Đuôi う → って.'},
 {g:-1,q:'ここで___でください。（泳ぐ）',o:['泳ぎないで','泳かないで','泳がないで','泳ないで'],a:2,r:'ここでおよがないでください。',vi:'Xin đừng bơi ở đây.',why:'Thể ない nhóm 1: ぐ → が + ない.'},
 {g:-1,q:'明日は___でください。（来る）',o:['きないで','くないで','こらないで','こないで'],a:3,r:'あしたはこないでください。',vi:'Ngày mai xin đừng đến.',why:'来る → 来ない đọc こない.'},
 {g:-1,q:'私を___で、先に行ってください。（待つ）',o:['待たないで','待ちないで','待つないで','待らないで'],a:0,r:'わたしをまたないで、さきにいってください。',vi:'Đừng đợi tôi, cứ đi trước đi.',why:'つ → た + ない: 待たない.'},
 {g:-1,q:'田中さんには___でください。（言う）',o:['言あないで','言わないで','言いないで','言かないで'],a:1,r:'たなかさんにはいわないでください。',vi:'Xin đừng nói với anh Tanaka.',why:'Đuôi う → わ + ない (không phải あない).'},
 {g:-1,q:'着物を___ことがありますか。（着る）',o:['着った','着いた','着た','着りた'],a:2,r:'きものをきたことがありますか。',vi:'Bạn đã từng mặc kimono chưa?',why:'着る (nhóm 2) → 着た.'},
 {g:-1,q:'日本で新幹線に___ことがあります。（乗る）',o:['乗りた','乗んだ','乗いた','乗った'],a:3,r:'にほんでしんかんせんにのったことがあります。',vi:'Tôi đã từng đi tàu Shinkansen ở Nhật.',why:'Đuôi る nhóm 1 → った.'},
 {g:-1,q:'この本を___ことがありますか。（読む）',o:['読んだ','読った','読みた','読いた'],a:0,r:'このほんをよんだことがありますか。',vi:'Bạn đã từng đọc cuốn sách này chưa?',why:'Đuôi む → んだ.'},
 {g:-1,q:'昨日はとても___です。（寒い）',o:['寒いでした','寒かった','寒くでした','寒だった'],a:1,r:'きのうはとてもさむかったです。',vi:'Hôm qua rất lạnh.',why:'Quá khứ tính từ い: bỏ い + かったです. 寒いでした là lỗi rất hay gặp.'},
 {g:-1,q:'昨日は___でした。（暇）',o:['暇な','暇だ','暇','暇かった'],a:2,r:'きのうはひまでした。',vi:'Hôm qua tôi rảnh.',why:'Tính từ な + でした.'},
 {g:-1,q:'今日は天気が___です。（いい・phủ định）',o:['いくない','いいない','よいない','よくない'],a:3,r:'きょうはてんきがよくないです。',vi:'Hôm nay thời tiết không tốt.',why:'いい chia từ よい: よくない, よかった.'},
 {g:-1,q:'駅前でバス___乗ります。',o:['に','を','で','へ'],a:0,r:'えきまえでバスにのります。',vi:'Tôi lên xe buýt ở trước ga.',why:'乗る đi với に (lên xe). Xuống xe thì dùng を: バスを降ります.'},
 {g:-1,q:'次の駅で電車___降ります。',o:['に','を','が','と'],a:1,r:'つぎのえきででんしゃをおります。',vi:'Tôi xuống tàu ở ga tiếp theo.',why:'Rời khỏi phương tiện → を 降ります.'},
 {g:-1,q:'明日、友達___会います。',o:['を','で','に','へ'],a:2,r:'あした、ともだちにあいます。',vi:'Ngày mai tôi gặp bạn.',why:'会う đi với に (hoặc と); không dùng を như tiếng Việt “gặp ai”.'},
 {g:-1,q:'信号のところで道___渡ります。',o:['に','が','へ','を'],a:3,r:'しんごうのところでみちをわたります。',vi:'Tôi băng qua đường ở chỗ đèn tín hiệu.',why:'Đi qua/băng qua một không gian → を.'},
 {g:-1,q:'七時に家___出ます。',o:['を','に','で','へ'],a:0,r:'しちじにいえをでます。',vi:'Tôi ra khỏi nhà lúc 7 giờ.',why:'Rời khỏi nơi nào → を 出ます.'},
 {g:-1,q:'部長___メールを送りました。',o:['を','に','で','や'],a:1,r:'ぶちょうにメールをおくりました。',vi:'Tôi đã gửi email cho trưởng phòng.',why:'Người nhận → に.'},
 {g:-1,q:'将来、医者___なりたいです。',o:['を','で','に','が'],a:2,r:'しょうらい、いしゃになりたいです。',vi:'Sau này tôi muốn trở thành bác sĩ.',why:'N に なる = trở thành N.'},
 {g:-1,q:'寝る前にシャワー___浴びます。',o:['に','で','が','を'],a:3,r:'ねるまえにシャワーをあびます。',vi:'Tôi tắm vòi sen trước khi ngủ.',why:'シャワーを浴びる là cụm cố định.'},
 {g:-1,q:'会議室___入ってもいいですか。',o:['に','を','で','が'],a:0,r:'かいぎしつにはいってもいいですか。',vi:'Tôi vào phòng họp được không?',why:'入る đi với に (vào đâu).'},
 {g:-1,q:'日本語はぜんぜん___。',o:['分かります','分かりません','上手です','好きです'],a:1,r:'にほんごはぜんぜんわかりません。',vi:'Tôi hoàn toàn không hiểu tiếng Nhật.',why:'ぜんぜん đi với phủ định.'},
 {g:-1,q:'お酒は___飲みません。',o:['とても','だいぶ','あまり','ちょうど'],a:2,r:'おさけはあまりのみません。',vi:'Tôi không uống rượu mấy.',why:'あまり + phủ định = không … lắm. とても chỉ đi với khẳng định.'},
 {g:-1,q:'A：もう昼ご飯を食べましたか。B：いいえ、___です。',o:['もう','よく','すぐ','まだ'],a:3,r:'もうひるごはんをたべましたか。いいえ、まだです。',vi:'Bạn ăn trưa chưa? — Chưa, tôi chưa ăn.',why:'Trả lời phủ định câu hỏi もう…ましたか → いいえ、まだです.'},
 {g:-1,q:'A：レポートはもう出しましたか。B：はい、___出しました。',o:['もう','まだ','あまり','ぜんぜん'],a:0,r:'レポートはもうだしましたか。はい、もうだしました。',vi:'Bạn nộp báo cáo chưa? — Rồi, tôi nộp rồi.',why:'もう + ました = đã … rồi.'},
 {g:-1,q:'この映画は___おもしろいです。',o:['あまり','とても','ぜんぜん','まだ'],a:1,r:'このえいがはとてもおもしろいです。',vi:'Bộ phim này rất hay.',why:'Câu khẳng định → とても; あまり/ぜんぜん cần phủ định.'},
 {g:-1,q:'バグを___しました。もう一度テストしてください。',o:['承認','課金','修正','通訳'],a:2,r:'バグをしゅうせいしました。もういちどテストしてください。',vi:'Tôi đã sửa bug. Hãy test lại lần nữa.',why:'Sửa lỗi → 修正.'},
 {g:-1,q:'仕事が多いですから、今日は___します。',o:['給料','履歴書','上司','残業'],a:3,r:'しごとがおおいですから、きょうはざんぎょうします。',vi:'Vì nhiều việc nên hôm nay tôi làm thêm giờ.',why:'残業する = làm thêm giờ; các từ còn lại không đi với する.'},
 {g:-1,q:'来週、大阪へ___に行きます。',o:['出張','残業','締め切り','給料'],a:0,r:'らいしゅう、おおさかへしゅっちょうにいきます。',vi:'Tuần sau tôi đi công tác Osaka.',why:'Đi công tác → 出張に行きます.'},
 {g:-1,q:'レポートの___は金曜日です。',o:['履歴書','締め切り','同僚','工場'],a:1,r:'レポートのしめきりはきんようびです。',vi:'Hạn chót của báo cáo là thứ Sáu.',why:'Deadline → 締め切り.'},
 {g:-1,q:'面接の前に、___を送ってください。',o:['給料','残業','履歴書','上司'],a:2,r:'めんせつのまえに、りれきしょをおくってください。',vi:'Trước buổi phỏng vấn, hãy gửi sơ yếu lý lịch.',why:'Hồ sơ gửi trước phỏng vấn → 履歴書.'},
 {g:-1,q:'この企画は部長の___が必要です。',o:['残業','出張','給料','承認'],a:3,r:'このきかくはぶちょうのしょうにんがひつようです。',vi:'Kế hoạch này cần trưởng phòng phê duyệt.',why:'Phê duyệt → 承認.'},
 {g:-1,q:'メールにファイルを___しました。',o:['添付','承認','出張','残業'],a:0,r:'メールにファイルをてんぷしました。',vi:'Tôi đã đính kèm file vào email.',why:'Đính kèm → 添付.'},
 {g:-1,q:'パスワードを入れて、___してください。',o:['リリース','ログイン','バグ','ユーザー'],a:1,r:'パスワードをいれて、ログインしてください。',vi:'Hãy nhập mật khẩu rồi đăng nhập.',why:'Nhập mật khẩu để đăng nhập → ログインする.'},
 {g:-1,q:'外国から商品を買うことを「___」といいます。',o:['輸出','出荷','輸入','返品'],a:2,r:'がいこくからしょうひんをかうことを「ゆにゅう」といいます。',vi:'Việc mua hàng từ nước ngoài gọi là “nhập khẩu”.',why:'輸入 = nhập khẩu; 輸出 = xuất khẩu.'},
 {g:-1,q:'外国へ商品を売ることを「___」といいます。',o:['輸入','入荷','仕入れ','輸出'],a:3,r:'がいこくへしょうひんをうることを「ゆしゅつ」といいます。',vi:'Việc bán hàng ra nước ngoài gọi là “xuất khẩu”.',why:'輸出 = xuất khẩu.'},
 {g:-1,q:'輸入する時、___で申告をします。',o:['税関','倉庫','工場','食堂'],a:0,r:'ゆにゅうするとき、ぜいかんでしんこくをします。',vi:'Khi nhập khẩu, phải khai báo ở hải quan.',why:'Khai báo hàng hóa → 税関 (hải quan).'},
 {g:-1,q:'単価を知りたいです。___を送っていただけますか。',o:['履歴書','見積書','船荷証券','領収書'],a:1,r:'たんかをしりたいです。みつもりしょをおくっていただけますか。',vi:'Tôi muốn biết đơn giá. Anh gửi giúp bảng báo giá được không?',why:'Hỏi giá → 見積書 (báo giá). 領収書 là biên lai sau khi trả tiền.'},
 {g:-1,q:'倉庫にこの商品の___がありません。',o:['納期','運賃','在庫','関税'],a:2,r:'そうこにこのしょうひんのざいこがありません。',vi:'Trong kho không còn hàng tồn của sản phẩm này.',why:'Hàng tồn kho → 在庫.'},
 {g:-1,q:'___は来月十日です。それまでに商品を届けてください。',o:['在庫','関税','保険','納期'],a:3,r:'のうきはらいげつとおかです。それまでにしょうひんをとどけてください。',vi:'Hạn giao hàng là ngày 10 tháng sau. Hãy giao hàng trước ngày đó.',why:'Thời hạn giao hàng → 納期.'},
 {g:-1,q:'台風で船が遅れて、出荷が___しました。',o:['遅延','返品','値引き','検品'],a:0,r:'たいふうでふねがおくれて、しゅっかがちえんしました。',vi:'Vì bão, tàu bị trễ nên việc xuất hàng bị chậm.',why:'Chậm trễ → 遅延.'},
 {g:-1,q:'商品が壊れていましたから、___します。',o:['輸出','返品','受注','関税'],a:1,r:'しょうひんがこわれていましたから、へんぴんします。',vi:'Vì hàng bị hỏng nên tôi trả hàng.',why:'Trả lại hàng lỗi → 返品.'},
 {g:-1,q:'コンテナを船に積むことを「___」といいます。',o:['入荷','検品','船積み','梱包'],a:2,r:'コンテナをふねにつむことを「ふなづみ」といいます。',vi:'Việc xếp container lên tàu gọi là “funazumi”.',why:'Xếp hàng lên tàu → 船積み.'},
 {g:-1,q:'商品が倉庫に届くことを「___」といいます。',o:['出荷','輸出','送金','入荷'],a:3,r:'しょうひんがそうこにとどくことを「にゅうか」といいます。',vi:'Việc hàng về đến kho gọi là “nyuuka”.',why:'Hàng về kho → 入荷; hàng rời kho → 出荷.'},
 {g:-1,q:'輸入品には___がかかります。',o:['関税','利益','売上','在庫'],a:0,r:'ゆにゅうひんにはかんぜいがかかります。',vi:'Hàng nhập khẩu bị đánh thuế quan.',why:'Thuế đánh vào hàng nhập → 関税; ～がかかる = tốn, bị tính.'}
];

/* nét chữ (KVG, từ KanjiVG) nằm ở data/kana-strokes.js, chỉ tải khi mở Kana hoặc Kanji */
const P='jp_';
function load(k,d){try{const v=localStorage.getItem(P+k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function save(k,v){try{localStorage.setItem(P+k,JSON.stringify(v))}catch(e){}}
const SET=Object.assign({rate:0.85,furi:true,rom:true,voice:''},load('set',{}));
let WRONG=load('wrong',{});
const saveSet=()=>save('set',SET),saveWrong=()=>save('wrong',WRONG);
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuffle(a).slice(0,n);

/* ---------- dữ liệu ---------- */
function parse(raw,lv){return raw.trim().split('\n').map(l=>{const [w,r,hv,vi]=l.split('|');return {id:lv+':'+w,w,r,hv,vi,lv}})}
const WORDS=[...parse(JRAW_N5,'N5'),...parse(JRAW_WORK,'CV'),...parse(JRAW_XNK,'XNK')];window.__W=window.__W||{};window.__R=window.__R||{};window.__W.jp=WORDS;window.__R.jp=s=>romaji(s);
const BYID=Object.fromEntries(WORDS.map(w=>[w.id,w]));
const KANJI=JKANJI.trim().split('\n').map(l=>{const [k,hv,on,kun,vi,ex]=l.split('|');return {k,hv,on,kun,vi,ex}});
const DECKS=[{id:'N5',name:'N5'},{id:'CV',name:'Công việc & IT'},{id:'XNK',name:'Xuất nhập khẩu'},{id:'ALL',name:'Tất cả'}];
const deckWords=d=>d==='ALL'?WORDS:WORDS.filter(w=>w.lv===d);

/* ---------- kana ---------- */
const GOJUON=[['あ','い','う','え','お'],['か','き','く','け','こ'],['さ','し','す','せ','そ'],['た','ち','つ','て','と'],['な','に','ぬ','ね','の'],['は','ひ','ふ','へ','ほ'],['ま','み','む','め','も'],['や','','ゆ','','よ'],['ら','り','る','れ','ろ'],['わ','','','','を'],['ん','','','','']];
const DAKU=[['が','ぎ','ぐ','げ','ご'],['ざ','じ','ず','ぜ','ぞ'],['だ','ぢ','づ','で','ど'],['ば','び','ぶ','べ','ぼ'],['ぱ','ぴ','ぷ','ぺ','ぽ']];
const YBASE=['き','し','ち','に','ひ','み','り','ぎ','じ','び','ぴ'];
const YOON=YBASE.map(b=>['ゃ','ゅ','ょ'].map(s=>b+s));
const R={あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',や:'ya',ゆ:'yu',よ:'yo',ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',を:'wo',ん:'n',が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',だ:'da',ぢ:'ji',づ:'zu',で:'de',ど:'do',ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po',ぁ:'a',ぃ:'i',ぅ:'u',ぇ:'e',ぉ:'o',ゔ:'vu',ゃ:'ya',ゅ:'yu',ょ:'yo',ゎ:'wa'};
const toHira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const toKata=s=>s.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60));
function romaji(str){
  const s=[...toHira(str)];let out='',soku=false,lastV='';
  const STEM={shi:'sh',chi:'ch',ji:'j',tsu:'ts',fu:'f',te:'t',de:'d',u:'w'};
  for(let i=0;i<s.length;i++){
    const c=s[i],n=s[i+1];
    if(c==='っ'){soku=true;continue}
    if(c==='ー'){out+=lastV;continue}
    let r=R[c];
    if(r===undefined){out+=({'。':'. ','、':', ','？':'?','！':'!','・':' ','　':' '})[c]??c;continue}
    if(n&&'ゃゅょ'.includes(n)&&!'ゃゅょ'.includes(c)){r=(['shi','chi','ji'].includes(r)?r.slice(0,-1)+R[n].slice(1):r.slice(0,-1)+R[n]);i++}
    else if(n&&'ぁぃぅぇぉ'.includes(n)&&!'ぁぃぅぇぉ'.includes(c)){r=(STEM[r]??r.slice(0,-1))+R[n];i++}
    if(c==='ん'&&s[i+1]&&/[あいうえおやゆよ]/.test(s[i+1]))r="n'";
    if(soku){r=(r.startsWith('ch')?'t':r[0])+r;soku=false}
    out+=r;const m=r.match(/[aiueo]$/);lastV=m?m[0]:lastV;
  }
  return out.trim();
}

/* ---------- đọc tiếng ---------- */
let VOICES=[];
function loadVoices(){try{VOICES=speechSynthesis.getVoices().filter(v=>/^ja/i.test(v.lang))}catch(e){VOICES=[]}}
if('speechSynthesis' in window){loadVoices();speechSynthesis.addEventListener('voiceschanged',()=>{loadVoices();if(active()&&cur==='tongquan')render()})}
function voice(){if(!VOICES.length)return null;return VOICES.find(v=>v.name===SET.voice)||VOICES[0]}
function speak(text,rate){
  return new Promise(res=>{
    if(!('speechSynthesis' in window)){toast('Trình duyệt này không đọc được tiếng. Hãy dùng Chrome hoặc Edge.');return res()}
    const busy=speechSynthesis.speaking||speechSynthesis.pending;try{if(busy)speechSynthesis.cancel()}catch(e){}
    const u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';const v=voice();if(v)u.voice=v;u.rate=rate||SET.rate;
    let done=false;const fin=()=>{if(!done){done=true;res()}};
    u.onend=fin;u.onerror=fin;setTimeout(fin,Math.max(2500,text.length*450/(u.rate||1)));
    window.__u=u;const go=()=>{try{speechSynthesis.resume()}catch(e){}speechSynthesis.speak(u)};if(busy)setTimeout(go,90);else go();
  });
}
const PLAY=icon('volume'),BIGPLAY=PLAY;
const playBtn=(t,label)=>`<button type="button" class="play" data-say="${esc(t)}" aria-label="Nghe ${esc(label||t)}">${PLAY}</button>`;
const toast=window.toast;
const wHTML=w=>(w.w===w.r||!SET.furi)?`<span class="ja">${esc(w.w)}</span>`:`<ruby class="ja">${esc(w.w)}<rt>${esc(w.r)}</rt></ruby>`;

/* ---------- điều hướng ---------- */
const sec=document.getElementById('s-jp'),main=document.getElementById('jp-main');
const VIEWS={tongquan:vHome,lotrinh:vPlan,kana:vKana,phatam:vPron,tuvung:vWords,kanji:vKanji,the:vCards,nguphap:vGram,hoithoai:vDialog,luyentap:vPractice};
let cur=load('view','tongquan');if(!VIEWS[cur])cur='tongquan';
const active=()=>sec.classList.contains('on');
function markNav(){document.querySelectorAll('.nb[data-jv]').forEach(b=>b.classList.toggle('on',active()&&b.dataset.jv===cur))}
function go(v){const b=document.querySelector('.nb[data-jv="'+v+'"]');if(b){b.click();return}cur=v;save('view',v);render()}
let stopDialog=true;
function render(){try{speechSynthesis.cancel()}catch(e){}stopDialog=true;markNav();VIEWS[cur]()}
document.querySelectorAll('.nb[data-jv]').forEach(b=>b.addEventListener('click',()=>{cur=b.dataset.jv;save('view',cur);if(Q&&cur==='luyentap'&&(Q.i>=Q.qs.length||Nav.from==='jp/luyentap'))Q=null;render()}));
document.querySelectorAll('.nb:not([data-jv])').forEach(b=>b.addEventListener('click',()=>{stopDialog=true;try{speechSynthesis.cancel()}catch(e){}}));
sec.addEventListener('click',e=>{
  const b=e.target.closest('[data-say]');if(b){e.preventDefault();$$('.speaking').forEach(x=>x.classList.remove('speaking'));b.classList.add('speaking');speak(b.dataset.say,b.dataset.rate?+b.dataset.rate:undefined).then(()=>b.classList.remove('speaking'))}
  const g=e.target.closest('[data-go]');if(g)go(g.dataset.go);
});
const head=(t,sub)=>`<div class="top"><h1>${t.replace(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af][\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af ]*/,x=>`<span class="hx ja">${x.trim()}</span>`)}</h1></div>${sub?`<p class="sub">${sub}</p>`:''}`;

/* ---------- bảng viết nét (dữ liệu KanjiVG) ---------- */
function writerHTML(){return `<div class="writer-box"><div class="tzg kbox" id="kbox"></div><div class="hw-status" id="kst"></div>
  <div class="row center"><button type="button" class="btn sm" id="k-anim">Xem cách viết</button><button type="button" class="btn gh sm" id="k-trace">Tập tô</button><button type="button" class="btn gh sm" id="k-clear">Xoá nét tô</button><button type="button" class="btn gh sm" id="k-num">Số thứ tự nét</button></div></div>`}
function cssv(n){return getComputedStyle(sec).getPropertyValue(n).trim()||'#888'}
function mountWriter(ch){
  const box=main.querySelector('#kbox'),st=main.querySelector('#kst');if(!box)return;
  if(!window.KVG){
    box.innerHTML=`<span class="static kyo">${esc(ch)}</span>`;st.textContent='Đang tải nét chữ…';const off=v=>['#k-anim','#k-trace','#k-clear','#k-num'].forEach(s=>main.querySelector(s).disabled=v);off(true);
    loadOnce('data/kana-strokes.js').then(()=>{if(box.isConnected){off(false);mountWriter(ch)}},()=>{if(box.isConnected)st.textContent='Không tải được nét chữ. Hãy tải lại trang.'});return}
  const ds=window.KVG[ch];
  if(!ds){box.innerHTML=`<span class="static kyo">${esc(ch)}</span>`;st.textContent='Chưa có dữ liệu nét cho chữ này.';['#k-anim','#k-trace','#k-clear','#k-num'].forEach(s=>main.querySelector(s).disabled=true);return}
  const NS='http://www.w3.org/2000/svg';
  box.innerHTML=`<svg viewBox="0 0 109 109" aria-label="Chữ ${esc(ch)}"><g class="ghost" fill="none" stroke="${cssv('--line')}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${ds.map(d=>`<path d="${d}"/>`).join('')}</g><g class="ink" fill="none" stroke="${cssv('--ink')}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${ds.map(d=>`<path d="${d}"/>`).join('')}</g><g class="nums" font-size="7.5" fill="${cssv('--seal')}" font-family="Arial" style="display:none"></g></svg><canvas></canvas>`;
  const svg=box.querySelector('svg'),ink=[...svg.querySelectorAll('.ink path')],nums=svg.querySelector('.nums'),cv=box.querySelector('canvas');
  ink.forEach((p,i)=>{const pt=p.getPointAtLength(0);const t=document.createElementNS(NS,'text');t.setAttribute('x',Math.max(1,pt.x-6));t.setAttribute('y',Math.max(7,pt.y-2));t.textContent=i+1;nums.appendChild(t)});
  st.textContent=`${ds.length} nét`;
  let anims=[],tracing=false;
  const stop=()=>{anims.forEach(a=>a.cancel());anims=[]};
  const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  main.querySelector('#k-anim').onclick=()=>{
    tracing=false;cv.style.pointerEvents='none';svg.querySelector('.ink').style.opacity=1;stop();let delay=0;
    ink.forEach(p=>{const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;
      const dur=reduce?1:Math.max(260,L*14);
      anims.push(p.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:dur,delay,fill:'forwards',easing:'ease-in-out'}));delay+=dur+(reduce?0:160)});
    st.textContent='Đang viết theo thứ tự nét…';speak(ch.length===1&&/[぀-ヿ]/.test(ch)?ch:(KANJI.find(k=>k.k===ch)||{}).ex?.split(' ')[1]||ch);
  };
  const ctx=cv.getContext('2d');
  function size(){const r=box.getBoundingClientRect(),dpr=window.devicePixelRatio||1;cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr)}
  size();
  let drawing=false,last=null;
  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  cv.style.pointerEvents='none';
  cv.onpointerdown=e=>{if(!tracing)return;drawing=true;last=pos(e);cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!drawing)return;const p=pos(e);ctx.strokeStyle=cssv('--jade');ctx.lineWidth=cv.width/28;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(...last);ctx.lineTo(...p);ctx.stroke();last=p};
  cv.onpointerup=cv.onpointercancel=()=>{drawing=false};
  main.querySelector('#k-trace').onclick=()=>{stop();tracing=true;size();ctx.clearRect(0,0,cv.width,cv.height);svg.querySelector('.ink').style.opacity=0;cv.style.pointerEvents='auto';st.textContent='Tô theo nét mờ, theo đúng thứ tự (bật “Số thứ tự nét” để xem).'};
  main.querySelector('#k-clear').onclick=()=>ctx.clearRect(0,0,cv.width,cv.height);
  main.querySelector('#k-num').onclick=()=>{nums.style.display=nums.style.display==='none'?'':'none'};
}

/* =========================================================== CẦN HỌC NHỮNG GÌ */
const SKILLS=[
 {ic:'あ',t:'Hiragana & Katakana',go:'kana',p:'Học đầu tiên, mất khoảng 2–3 tuần. Đừng dựa vào romaji lâu, vì mọi giáo trình từ N5 đều viết bằng kana.',
  li:['46 hiragana cơ bản, 25 âm đục/bán đục (が, ぱ…), 33 âm ghép (きゃ, しゅ…)','Katakana: cùng âm, dùng cho từ ngoại lai (コーヒー, ゲーム). Học sau hiragana 1 tuần','Quy tắc っ (âm ngắt), ー (trường âm katakana), ん','Đạt khi: đọc một đoạn kana không vấp, luyện “Kana → romaji” đúng ≥ 90%']},
 {ic:'音',t:'Phát âm',go:'phatam',p:'Tiếng Nhật ít âm và không có thanh điệu, nên dễ hơn tiếng Trung. Cái khó là giữ đúng NHỊP.',
  li:['Mỗi kana là một nhịp (mora) đều nhau, kể cả っ, ー, ん','Trường âm và âm ngắt: sai là đổi nghĩa (おばさん/おばあさん)','Cao độ (pitch accent): 箸/橋, 雨/飴','Các âm dễ sai với người Việt: つ, ふ, hàng ら, う']},
 {ic:'語',t:'Từ vựng',go:'tuvung',p:'N5 khoảng 800 từ, N4 khoảng 1.500, N3 khoảng 3.750, N2 khoảng 6.000.',
  li:['Có sẵn 318 từ N5 cốt lõi, 85 từ công việc/IT (報連相, 仕様書, 不具合, 納期…) và 68 từ xuất nhập khẩu (通関, 船荷証券, 信用状…)','Học từ kèm cách đọc kana và một câu ví dụ','Từ Hán Nhật đọc gần âm Hán Việt: 会社 HỘI XÃ (kaisha), 注意 CHÚ Ý (chuui), nhờ đó đoán được nghĩa']},
 {ic:'字',t:'Kanji',go:'kanji',p:'Lợi thế lớn nhất của người Việt: phần lớn kanji có âm Hán Việt, học nghĩa rất nhanh.',
  li:['N5 khoảng 100 chữ, N4 khoảng 300, N3 khoảng 650, N2 khoảng 1.000, N1 khoảng 2.000','Mỗi chữ có âm On (theo Hán, gần Hán Việt) và âm Kun (thuần Nhật)','Có sẵn 118 chữ N5 kèm Hán Việt, On/Kun, ví dụ và bảng viết nét','Quy luật hay gặp: vần HV “-inh/-anh” thường thành “-ei/-ou” (生 SINH sei, 名 DANH mei)']},
 {ic:'文',t:'Ngữ pháp',go:'nguphap',p:'Trật tự Chủ – Tân – ĐỘNG TỪ, động từ luôn ở cuối. Trợ từ (は が を に で へ と) quyết định nghĩa câu.',
  li:['N5: 28 điểm có sẵn, gồm thể ます, thể て, thể ない, thể た và tính từ い/な','N4–N3: thể thông thường, thể khả năng, điều kiện, bị động, kính ngữ (danh sách ở mục Ngữ pháp)','Luyện sắp xếp câu để quen động từ ở cuối']},
 {ic:'敬',t:'Kính ngữ & văn hoá công sở',go:'hoithoai',p:'Quan trọng nếu làm cho công ty Nhật: nói đúng mức lịch sự quan trọng không kém nói đúng ngữ pháp.',
  li:['丁寧語 (です/ます) → 尊敬語 (nâng người khác) → 謙譲語 (hạ mình)','報連相: báo cáo, liên lạc, trao đổi, là văn hoá làm việc cốt lõi','Câu cửa miệng: お疲れ様です, お先に失礼します, よろしくお願いします','Email: お世話になっております…']},
 {ic:'聞',t:'Nghe & nói',go:'hoithoai',p:'Shadowing mỗi ngày: nghe một câu, nhại lại đúng nhịp và cao độ.',
  li:['8 hội thoại có sẵn: tự giới thiệu, cửa hàng tiện lợi, nhà hàng, hỏi đường, phỏng vấn, báo cáo cấp trên, đàm phán xuất nhập khẩu, gọi điện ở văn phòng','Sau N5: NHK News Web Easy (có furigana, có audio), podcast cho người học']},
 {ic:'試',t:'Thi JLPT',go:null,p:'Thi 2 lần/năm (tháng 7 và tháng 12) ở Hà Nội, Đà Nẵng, TP.HCM. Đăng ký qua đơn vị tổ chức của Japan Foundation tại Việt Nam, và xem lại lịch cụ thể mỗi đợt.',
  li:['Kỹ năng đặc định, du học: thường N4 · Kỹ sư, văn phòng: N3–N2 · BrSE, phiên dịch: N2–N1','JLPT chỉ thi đọc hiểu và nghe (trắc nghiệm), không thi nói. Muốn làm việc được vẫn phải tự luyện nói']}
];
function vPlan(){
  main.innerHTML=`<div class="view">${head('Lộ trình 12 tuần','Bấm nút dưới mỗi việc để mở đúng bài. Làm xong thì đánh dấu, tiến độ tự lưu trên máy bạn. Học nhanh chậm tuỳ bạn, xong tuần nào sang tuần đó.')}<div class="plan-host" data-plan="jp"></div></div>`;
  Plans.mount(main.querySelector('.plan-host'));
}
function vHome(){
  main.innerHTML=`<div class="view">
  ${head('Tiếng Nhật: cần học những gì','Danh sách kỹ năng theo thứ tự nên học. Mỗi mục có nút mở thẳng phần học tương ứng.')}
  ${VOICES.length?'':`<div class="notice"><b>Chưa thấy giọng đọc tiếng Nhật trên máy.</b> Mở trang bằng Chrome (có sẵn giọng “Google 日本語”), hoặc trên Windows vào Settings → Time &amp; language → Speech → Add voices → Japanese.</div>`}
  <div class="skills">${SKILLS.map((s,i)=>`<div class="skill"><span class="cell" data-l="jp">${s.ic}</span><div><h3>${i+1}. ${s.t}</h3><p>${s.p}</p><ul>${s.li.map(x=>`<li>${x}</li>`).join('')}</ul>${s.go?`<button type="button" class="btn gh sm" data-go="${s.go}">Mở ${Nav.item('jp/'+s.go)[2]}${icon('next')}</button>`:''}</div></div>`).join('')}</div>
  <h2>Các cấp JLPT</h2>
  <div class="tbl-wrap levels"><table><thead><tr><th>Cấp</th><th>Từ vựng</th><th>Kanji</th><th>Cấu trúc đề (thời gian)</th><th>Điểm đỗ</th></tr></thead><tbody>${JLEVELS.map(l=>`<tr><td><b>${l[0]}</b></td><td class="num">${l[1]}</td><td class="num">${l[2]}</td><td>${l[3]}</td><td class="num">${l[4]}</td></tr>`).join('')}</tbody></table></div>
  <p class="muted">Ngoài tổng điểm, mỗi phần thi còn có điểm liệt riêng. Số từ vựng và kanji là ước tính phổ biến, JLPT không công bố danh sách chính thức.</p>
  <h2>Tài liệu nên có</h2>
  <div class="grid2">
    <div class="zcard"><h3>Minna no Nihongo I–II</h3><p class="muted">Giáo trình phổ biến nhất ở Việt Nam cho N5–N4, có bản dịch tiếng Việt.</p></div>
    <div class="zcard"><h3>Từ điển Mazii / Takoboto</h3><p class="muted">Tra từ, tra kanji bằng cách viết tay, có nghĩa tiếng Việt (Mazii).</p></div>
    <div class="zcard"><h3>NHK News Web Easy</h3><p class="muted">Tin tức tiếng Nhật đơn giản có furigana và audio, đọc được từ N4.</p></div>
  </div>
  <p class="muted">Giọng đọc, tốc độ đọc và cách hiển thị chữ đổi trong <button type="button" class="lk" data-ui="settings">Cài đặt</button>.</p>
  </div>`;
}

/* =========================================================== KANA */
let kScript=load('kscript','hira'),kSel=load('ksel','あ');
function vKana(){
  const cv=c=>kScript==='kata'?toKata(c):c;
  const cell=c=>c?`<button class="kc" data-k="${cv(c)}" aria-pressed="${cv(c)===kSel}"><span class="kyo">${cv(c)}</span><small>${romaji(c)}</small></button>`:'<span class="kc empty"></span>';
  main.innerHTML=`<div class="view">
  ${head('Hiragana &amp; Katakana','Bấm vào chữ để nghe và xem cách viết. Hiragana dùng cho từ thuần Nhật và đuôi ngữ pháp, katakana dùng cho từ ngoại lai và tên nước ngoài.')}
  <div class="zrow"><div class="seg" id="k-script"><button aria-pressed="${kScript==='hira'}" data-s="hira">ひらがな Hiragana</button><button aria-pressed="${kScript==='kata'}" data-s="kata">カタカナ Katakana</button></div>
    <button type="button" class="btn" id="k-quiz">Luyện đọc ${kScript==='kata'?'katakana':'hiragana'}</button></div>
  <div class="kana-wrap">
    <div class="blk">
      <h2>Âm cơ bản (46)</h2><div class="ktable">${GOJUON.flat().map(cell).join('')}</div>
      <h2>Âm đục và bán đục (゛ ゜)</h2><div class="ktable">${DAKU.flat().map(cell).join('')}</div>
      <h2>Âm ghép (拗音)</h2><div class="ktable y3">${YOON.flat().map(cell).join('')}</div>
      <div class="notice"><b>っ / ッ nhỏ</b> = âm ngắt, gấp đôi phụ âm sau (きって kitte). <b>ー</b> = kéo dài nguyên âm trong katakana (コーヒー kōhī). <b>ん</b> = một nhịp mũi riêng. Katakana còn có tổ hợp cho âm nước ngoài: ファ fa, ティ ti, ウィ wi, チェ che, ジェ je.</div>
    </div>
    <div class="zcard sticky">${writerHTML()}<div class="w-cap"><span class="kyo">${esc(kSel)}</span> <span class="rom">${romaji(kSel)}</span> ${playBtn(kSel)}</div></div>
  </div></div>`;
  main.querySelector('#k-script').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;kScript=b.dataset.s;save('kscript',kScript);kSel=kScript==='kata'?toKata(toHira(kSel)):toHira(kSel);save('ksel',kSel);vKana()};
  main.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{kSel=b.dataset.k;save('ksel',kSel);speak(kSel);vKana()});
  main.querySelector('#k-quiz').onclick=()=>{go('luyentap');startQuiz(kScript)};
  mountWriter(kSel.length===1?kSel:[...kSel][0]);
}

/* =========================================================== PHÁT ÂM */
function vPron(){
  main.innerHTML=`<div class="view">
  ${head('Phát âm 発音','Tiếng Nhật chỉ có 5 nguyên âm và không có thanh điệu. Việc chính là giữ nhịp đều: mỗi kana là một nhịp, kể cả っ, ー, ん. Bấm để nghe.')}
  <h2>5 nguyên âm</h2>
  <div class="pgrid">${JVOWELS.map(v=>`<button class="pcell" data-say="${v[0]}"><span class="k kyo">${v[0]}</span><span class="e py">${v[1]}</span><small>${v[2]}</small></button>`).join('')}</div>
  <h2>Âm cần chú ý với người Việt</h2>
  <div class="pgrid">${JSPECIAL.map(v=>`<button class="pcell" data-say="${v[0].split('・')[0].split(' ')[0]}"><span class="k kyo">${v[0]}</span><span class="e py">${v[1]}</span><small>${v[2]}</small></button>`).join('')}</div>
  <h2>Những cặp đổi nghĩa vì nhịp và cao độ</h2>
  <div class="contrast">${JCONTRAST.map(c=>`<div class="zcard"><b>${c.t}</b><div class="exrow">${c.ex.map(e=>`<button class="exbtn" data-say="${e[0]}"><span class="ja">${e[0]}</span><span class="py">${e[1]}</span></button>`).join('')}</div></div>`).join('')}</div>
  <div class="notice">Giọng đọc máy phát âm cao độ không phải lúc nào cũng chuẩn. Muốn luyện pitch accent kỹ, hãy dùng từ điển có ký hiệu cao độ (vd. OJAD của ĐH Tokyo).</div>
  <h2>Lỗi người Việt hay mắc</h2>
  <div class="errs">${JERRORS.map(e=>`<div><b>${e[0]}</b><p>${e[1]}</p></div>`).join('')}</div>
  </div>`;
}

/* =========================================================== TỪ VỰNG */
let wDeck=load('wdeck','N5'),wQ='',wBlur=false;
function plain(s){return s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()}
function vWords(){
  main.innerHTML=`<div class="view">
  ${head('Từ vựng 語彙',`${WORDS.length} từ: N5 (${deckWords('N5').length}), Công việc &amp; IT (${deckWords('CV').length}), Xuất nhập khẩu (${deckWords('XNK').length}). Tìm được bằng kanji, kana, romaji, Hán Việt hoặc nghĩa.`)}
  <div class="toolbar">
    <div class="seg" id="w-deck">${DECKS.map(d=>`<button aria-pressed="${d.id===wDeck}" data-d="${d.id}">${d.name}</button>`).join('')}</div>
    <input class="search" id="jw-q" type="search" placeholder="Tìm: 会社, kaisha, hội xã, công ty" value="${esc(wQ)}">
    <label class="check" for="jw-blur"><input id="jw-blur" type="checkbox" ${wBlur?'checked':''}> Che nghĩa để tự kiểm tra</label>
  </div>
  <div class="tbl-wrap ${wBlur?'blur':''}" id="w-tbl"></div></div>`;
  main.querySelector('#w-deck').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;wDeck=b.dataset.d;save('wdeck',wDeck);vWords()};
  const q=main.querySelector('#jw-q');q.oninput=()=>{wQ=q.value;table()};
  main.querySelector('#jw-blur').onchange=e=>{wBlur=e.target.checked;main.querySelector('#w-tbl').classList.toggle('blur',wBlur)};
  table();
}
function table(){
  const raw=wQ.trim(),q=plain(raw);
  const list=deckWords(wDeck).filter(w=>!q||w.w.includes(raw)||w.r.includes(toHira(raw))||romaji(w.r).replace(/'/g,'').includes(q.replace(/\s+/g,''))||plain(w.hv).includes(q)||plain(w.vi).includes(q));
  const el=main.querySelector('#w-tbl');
  el.innerHTML=list.length?`<table class="wtbl"><thead><tr><th></th><th>Từ</th><th>Cách đọc</th><th>Hán Việt</th><th>Nghĩa</th></tr></thead><tbody>${list.map(w=>
    `<tr><td>${playBtn(w.r,w.w)}</td><td class="jw">${esc(w.w)}</td><td class="jr">${w.w===w.r?'':esc(w.r)}${SET.rom?`<small>${romaji(w.r)}</small>`:''}</td><td class="hvc">${w.hv==='—'?'<span class="muted">—</span>':w.hv}</td><td class="vic">${esc(w.vi)}</td></tr>`).join('')}</tbody></table>`
    :`<p class="muted">Không có từ nào khớp “${esc(raw)}”.</p>`;
  el.onclick=e=>{const v=e.target.closest('td.vic');if(v)v.classList.toggle('show')};
}

/* =========================================================== KANJI */
let kjSel=load('kj','日');
function vKanji(){
  const ky=CJK.keep(main,'#kjgrid');
  const k=KANJI.find(x=>x.k===kjSel)||KANJI[0];kjSel=k.k;
  const [exW,exR]=k.ex.split(' ');
  main.innerHTML=`<div class="view">
  ${head('Kanji N5 漢字',`${KANJI.length} chữ N5 thông dụng. Âm Hán Việt là “chìa khoá”: nhớ HV thì đoán được nghĩa, và âm On thường gần với âm HV.`)}
  <div class="kana-wrap">
    <div class="kjgrid" id="kjgrid">${KANJI.map(x=>`<button class="kj" data-kj="${x.k}" aria-pressed="${x.k===kjSel}"><span class="kyo">${x.k}</span><b>${x.hv}</b></button>`).join('')}</div>
    <div class="zcard sticky blk">
      ${writerHTML()}
      <dl class="kjinfo"><dt>Hán Việt</dt><dd><b>${k.hv}</b> · ${esc(k.vi)}</dd><dt>On</dt><dd class="ja">${esc(k.on)}</dd><dt>Kun</dt><dd class="ja">${esc(k.kun)}</dd><dt>Ví dụ</dt><dd><button class="exbtn" data-say="${exR}"><span class="ja">${exW}</span><span class="py">${exR} · ${romaji(exR)}</span></button></dd></dl>
      <div><span class="label">Từ vựng có chữ ${k.k}</span><div class="exrow">${WORDS.filter(w=>w.w.includes(k.k)).slice(0,5).map(w=>`<button class="exbtn" data-say="${esc(w.r)}"><span class="ja">${esc(w.w)}</span><span class="py">${esc(w.vi)}</span></button>`).join('')||'<span class="muted">—</span>'}</div></div>
    </div>
  </div></div>`;
  main.querySelector('#kjgrid').onclick=e=>{const b=e.target.closest('[data-kj]');if(!b)return;kjSel=b.dataset.kj;save('kj',kjSel);vKanji()};
  CJK.restore(main,'#kjgrid',ky);mountWriter(k.k);
}

/* =========================================================== THẺ NHỚ */
let fDeck=load('fdeck','N5'),fMode=load('fmode','jv'),fChunk=load('fchunk',1),fQueue=[],fFlip=false,fTotal=0,fKnown=0,fMiss=new Set(),fSig='',still=false;const fDone=load('fdone',{});
const CH=25;
const FDECKS=[...DECKS.filter(d=>d.id!=='ALL'),{id:'KJ',name:'Kanji N5'}];
function fItems(){return fDeck==='KJ'?KANJI.map(k=>({id:'KJ:'+k.k,kj:k})):deckWords(fDeck)}
function buildQueue(){const all=fItems();const n=Math.ceil(all.length/CH);if(fChunk>n)fChunk=1;const part=fChunk?all.slice((fChunk-1)*CH,fChunk*CH):all;fQueue=shuffle(part);fTotal=fQueue.length;fKnown=0;fMiss=new Set();fFlip=false;fSig=fDeck+':'+fChunk}
function vCards(fresh){
  if(fresh||fSig!==fDeck+':'+fChunk||(!fQueue.length&&!still))buildQueue();const n=Math.ceil(fItems().length/CH);
  main.innerHTML=`<div class="view">
  ${head('Thẻ nhớ 単語カード','Chọn bộ và nhóm 25 thẻ rồi lật thẻ. “Chưa nhớ” đưa thẻ quay lại sau vài thẻ, “Nhớ rồi” bỏ thẻ ra khỏi lượt.')}
  <div class="fc-wrap"><div id="fc"></div>
    <aside class="side zcard">
      <label>Bộ thẻ<div class="seg" id="f-deck">${FDECKS.map(d=>`<button aria-pressed="${d.id===fDeck}" data-d="${d.id}">${d.name}</button>`).join('')}</div></label>
      <label for="jf-chunk">Nhóm<select id="jf-chunk"><option value="0">Tất cả (${fItems().length})</option>${Array.from({length:n},(_,i)=>`<option value="${i+1}" ${fChunk===i+1?'selected':''}>${fDone[fDeck+':'+(i+1)]?'✓ ':''}Nhóm ${i+1}: ${i*CH+1}–${Math.min((i+1)*CH,fItems().length)}</option>`).join('')}</select></label>
      <label>Kiểu thẻ<div class="seg" id="f-mode">${[['jv','Nhật → nghĩa'],['vj','Nghĩa → Nhật'],['au','Nghe → nghĩa']].map(m=>`<button aria-pressed="${m[0]===fMode}" data-m="${m[0]}">${m[1]}</button>`).join('')}</div></label>
      ${CJK.keys}
    </aside></div></div>`;
  main.querySelector('#f-deck').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;fDeck=b.dataset.d;fChunk=1;save('fdeck',fDeck);save('fchunk',1);vCards(true)};
  main.querySelector('#jf-chunk').onchange=e=>{fChunk=+e.target.value;save('fchunk',fChunk);vCards(true)};
  main.querySelector('#f-mode').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;fMode=b.dataset.m;save('fmode',fMode);vCards(true)};
  card();
}
const sayOf=it=>it.kj?(it.kj.ex.split(' ')[1]):it.r;
function card(){
  const el=main.querySelector('#fc');if(!el)return;
  if(!fQueue.length){const mi=fMiss.size,last=Math.ceil(fItems().length/CH),nx=fChunk&&fChunk<last;
    el.innerHTML=`<h2>Xong ${fChunk?'nhóm '+fChunk:'cả bộ'}</h2>${gradeBox(fTotal-mi,fTotal,mi?'Quên '+mi+' thẻ.':'Nhớ hết cả nhóm.',mi?'Làm lại nhóm này một lượt nữa, hoặc đổi kiểu thẻ để nhớ chắc hơn.':'Đổi sang kiểu nghe, hoặc học nhóm tiếp theo.')}<div class="row">${nx?`<button type="button" class="btn" id="f-next">Học nhóm ${fChunk+1}</button>`:''}<button type="button" class="btn${nx?' gh':''}" id="f-again">Làm lại nhóm này</button><button type="button" class="btn gh" data-go="luyentap">Sang luyện tập</button></div>`;
    el.querySelector('#f-again').onclick=()=>{buildQueue();card()};if(nx)el.querySelector('#f-next').onclick=()=>{fChunk++;save('fchunk',fChunk);vCards();scrollTo({top:0})};return}
  const it=fQueue[0];let front,answer;
  if(it.kj){const k=it.kj;front=`<div class="tzg one"><span class="kyo">${k.k}</span></div>`;
    answer=`<span class="hv">${k.hv}</span><span class="vi">${esc(k.vi)}</span><span class="ja onkun">On: ${esc(k.on)} · Kun: ${esc(k.kun)}</span><button class="exbtn" data-say="${k.ex.split(' ')[1]}"><span class="ja">${k.ex.split(' ')[0]}</span><span class="py">${k.ex.split(' ')[1]}</span></button>`;}
  else{front=`<div class="big"><span class="ja">${esc(it.w)}</span></div>`;
    answer=`<div class="zrow center"><span class="rd">${esc(it.r)}</span>${SET.rom?`<span class="rom">${romaji(it.r)}</span>`:''}${playBtn(it.r,it.w)}</div>${it.hv!=='—'?`<span class="hv">${it.hv}</span>`:''}<span class="vi">${esc(it.vi)}</span>`;}
  const viText=it.kj?it.kj.vi:it.vi;
  if(fMode==='vj'&&!fFlip)front=`<div class="front-vi">${esc(viText)}</div>`;
  if(fMode==='au'&&!fFlip)front=`<button class="play big" data-say="${esc(sayOf(it))}" aria-label="Nghe lại">${BIGPLAY}</button><span class="muted">Nghe rồi nhớ lại nghĩa</span>`;
  el.innerHTML=`<div class="fc"><div class="progress"><span>Còn ${fQueue.length} thẻ · đã nhớ ${fKnown}/${fTotal}</span><span>${FDECKS.find(d=>d.id===fDeck).name}</span></div>${front}
    ${fFlip?`<div class="answer">${answer}</div><div class="fl-btns"><button type="button" class="btn gh no" data-g="1">Chưa nhớ <kbd>1</kbd></button><button type="button" class="btn yes" data-g="2">Nhớ rồi <kbd>2</kbd></button></div>`:`<button type="button" class="btn" id="f-flip">Lật thẻ <kbd>Space</kbd></button>`}</div>`;
  const fl=el.querySelector('#f-flip');if(fl)fl.onclick=flip;
  el.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>rate(+b.dataset.g));
  if(fMode==='au'&&!fFlip)speak(sayOf(it));
}
function flip(){if(fFlip||!fQueue.length)return;fFlip=true;card();if(fMode!=='au')speak(sayOf(fQueue[0]))}
function rate(g){const it=fQueue.shift();if(g===1){fMiss.add(it.id);fQueue.splice(Math.min(fQueue.length,4),0,it)}else fKnown++;fFlip=false;if(!fQueue.length&&fChunk){fDone[fDeck+':'+fChunk]=1;save('fdone',fDone)}card()}
document.addEventListener('keydown',e=>{
  if(!active()||cur!=='the'||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,dialog,#game'))return;
  if(e.code==='Space'){e.preventDefault();flip()}
  else if(fFlip&&(e.key==='1'||e.key==='2'))rate(+e.key);
  else if((e.key==='r'||e.key==='R')&&fQueue[0])speak(sayOf(fQueue[0]));
});

/* =========================================================== NGỮ PHÁP */
function vGram(){
  main.innerHTML=`<div class="view">
  ${head('Ngữ pháp 文法',`${JGRAMMAR.length} điểm N5, mỗi điểm có ví dụ đọc được và ghi chú cho người Việt. Nguyên tắc số 1: <b>động từ đứng cuối câu</b>, trợ từ đứng sau danh từ để đánh dấu vai trò.`)}
  <div class="zrow"><button type="button" class="btn" id="g-order">Luyện sắp xếp câu</button><button type="button" class="btn gh" id="g-fill">Điền chỗ trống, trộn mọi điểm</button></div>
  <div class="gram">${JGRAMMAR.map((g,i)=>`<details ${i<1?'open':''}><summary><span class="n">${i+1}</span><h3>${g.t}</h3><span class="lv">${g.lv}</span></summary><div class="body">
    <div class="formula ja">${esc(g.f)}</div><p>${esc(g.x)}</p>${gxF('jp',i,g)}
    ${gxE('jp',i,g).map(e=>`<div class="ex-line">${playBtn(e[0])}<div><div class="jl">${e[0]}</div><div class="kanal">${e[1]}</div><div class="vil">${e[2]}</div></div></div>`).join('')}
    ${g.vn?`<div class="vnnote"><b>Người Việt lưu ý:</b> ${g.vn}</div>`:''}
    ${FL.some(f=>f.g===i)?`<div class="zrow"><button type="button" class="btn sm" data-gfill="${i}">${icon('clipboard')}Làm ${FL.filter(f=>f.g===i).length} bài tập điểm này</button></div>`:''}</div></details>`).join('')}</div>
  <h2>Cần học tiếp ở N4–N3</h2><p class="muted">Chưa có bài giảng trong web. Đây là danh sách để học theo giáo trình.</p>
  <div class="zcard"><ul class="todo">${JGRAM_NEXT.map(g=>`<li><span class="lvtag">${g[0]}</span> · <span class="ja">${esc(g[1])}</span></li>`).join('')}</ul></div>
  </div>`;
  main.querySelector('#g-order').onclick=()=>{go('luyentap');startQuiz('order')};
  main.querySelector('#g-fill').onclick=()=>{go('luyentap');startQuiz('fill')};
  main.querySelectorAll('[data-gfill]').forEach(b=>b.onclick=()=>{go('luyentap');startQuiz('fill',{g:+b.dataset.gfill})});
}

/* =========================================================== HỘI THOẠI */
let dIdx=load('didx',0),dKana=load('dkana',true),dVi=load('dvi',true);
function vDialog(){
  if(!JDIALOGS[dIdx])dIdx=0;const d=JDIALOGS[dIdx];const sp=[...new Set(d.l.map(l=>l[0]))];
  main.innerHTML=`<div class="view">
  ${head('Hội thoại 会話','8 tình huống đời sống và công sở, có cả đàm phán đơn hàng xuất nhập khẩu. Cách luyện: nghe cả bài, bật “Nói nhại” (có khoảng dừng để bạn nói theo), rồi tắt dòng kana và nghĩa để tự đọc.')}
  <div class="dlg-list" id="d-list">${JDIALOGS.map((x,i)=>`<button aria-pressed="${i===dIdx}" data-i="${i}"><b>${x.t}</b><small>${x.s}</small></button>`).join('')}</div>
  <div class="toolbar"><button type="button" class="btn" id="d-all">${icon('play')}Nghe cả bài</button><button type="button" class="btn gh" id="d-shadow">${icon('mic')}Nói nhại</button><button type="button" class="btn gh" id="d-stop">Dừng</button>
    <span class="zrow d-opt"><label class="check" for="jd-kana"><input id="jd-kana" type="checkbox" ${dKana?'checked':''}> Cách đọc kana</label><label class="check" for="jd-vi"><input id="jd-vi" type="checkbox" ${dVi?'checked':''}> Nghĩa</label></span></div>
  <div class="lines ${dKana?'':'hide-kana'} ${dVi?'':'hide-vi'}" id="d-lines">${d.l.map((l,i)=>`<div class="line ${sp.indexOf(l[0])%2?'b':''}" data-li="${i}"><span class="who ja">${l[0]}</span><div><div class="jl">${l[1]}</div><div class="kanal">${l[2]}</div><div class="vil">${l[3]}</div></div>${playBtn(l[1])}</div>`).join('')}</div></div>`;
  main.querySelector('#d-list').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;dIdx=+b.dataset.i;save('didx',dIdx);stopDialog=true;try{speechSynthesis.cancel()}catch(x){}vDialog()};
  main.querySelector('#jd-kana').onchange=e=>{dKana=e.target.checked;save('dkana',dKana);main.querySelector('#d-lines').classList.toggle('hide-kana',!dKana)};
  main.querySelector('#jd-vi').onchange=e=>{dVi=e.target.checked;save('dvi',dVi);main.querySelector('#d-lines').classList.toggle('hide-vi',!dVi)};
  main.querySelector('#d-all').onclick=()=>playDialog(false);
  main.querySelector('#d-shadow').onclick=()=>playDialog(true);
  main.querySelector('#d-stop').onclick=()=>{stopDialog=true;try{speechSynthesis.cancel()}catch(e){}hl(-1)};
}
function hl(i){main.querySelectorAll('.line').forEach(l=>l.classList.toggle('active',+l.dataset.li===i))}
async function playDialog(shadow){
  stopDialog=true;try{speechSynthesis.cancel()}catch(e){}await new Promise(r=>setTimeout(r,120));stopDialog=false;
  const d=JDIALOGS[dIdx];
  for(let i=0;i<d.l.length;i++){
    if(stopDialog||cur!=='hoithoai'||!active())return;
    hl(i);const el=main.querySelector(`[data-li="${i}"]`);if(el)el.scrollIntoView({block:'nearest',behavior:'smooth'});
    const t0=Date.now();await speak(d.l[i][1]);if(stopDialog)return;
    await new Promise(r=>setTimeout(r,shadow?Math.max(1500,(Date.now()-t0)*1.2):350));
  }
  hl(-1);
}

/* =========================================================== LUYỆN TẬP */
const MODES=[
 ['hira','あ','Đọc hiragana','Nhìn chữ, chọn romaji đúng'],['kata','ア','Đọc katakana','Nhìn chữ, chọn romaji đúng'],['kanaListen','聞','Nghe, chọn kana','Nghe âm, chọn hiragana đúng'],
 ['mean','意','Chọn nghĩa','Nhìn từ tiếng Nhật, chọn nghĩa'],['word','語','Chọn từ','Nhìn nghĩa, chọn từ tiếng Nhật'],['listen','耳','Nghe, chọn từ','Nghe từ, chọn từ đúng'],
 ['reading','読','Cách đọc kanji','Nhìn từ kanji, chọn cách đọc'],['kanji','漢','Kanji → Hán Việt','Nhìn kanji, chọn âm HV và nghĩa'],['fill','埋','Điền vào chỗ trống','Chọn trợ từ / dạng đúng, theo từng điểm ngữ pháp'],['order','序','Sắp xếp câu','Xếp cụm từ, động từ ở cuối'],['wrong','誤','Ôn từ hay sai','Làm lại những từ từng chọn sai']
];
let qDeck=load('qdeck','N5'),qN=load('qn',10),Q=null;
const FL=typeof JFILL!=='undefined'?JFILL:[];
const QN=[[10,'10 câu'],[20,'20 câu'],[30,'30 câu'],[0,'Tất cả']];
const take=(a,n)=>pick(a,n||a.length);
const KANA_ALL=[...GOJUON.flat(),...DAKU.flat(),...YOON.flat()].filter(Boolean);
function vPractice(){
  if(Q){quizView();return}
  const wrongN=Object.keys(WRONG).filter(id=>BYID[id]).length;
  main.innerHTML=`<div class="view">
  ${head('Luyện tập 練習',`Chọn số câu mỗi lượt rồi chọn dạng bài. Có ${FL.length} câu điền chỗ trống, ${JORDER.length} câu sắp xếp, ${KANA_ALL.length} kana, ${KANJI.length} kanji; các dạng từ vựng được tạo ngẫu nhiên từ ${WORDS.length} từ. Từ chọn sai được gom vào mục “Ôn từ hay sai”.`)}
  <div class="zrow"><span class="label">Số câu mỗi lượt</span><div class="seg" id="q-n">${QN.map(x=>`<button aria-pressed="${x[0]===qN}" data-n="${x[0]}">${x[1]}</button>`).join('')}</div></div>
  <div class="zrow"><span class="label">Lấy từ trong bộ</span><div class="seg" id="q-deck">${DECKS.map(d=>`<button aria-pressed="${d.id===qDeck}" data-d="${d.id}">${d.name}</button>`).join('')}</div></div>
  <div class="modes">${MODES.map(m=>`<button class="mode" data-mode="${m[0]}" ${m[0]==='wrong'&&!wrongN?'disabled':''}><span class="cell" data-l="jp">${m[1]}</span><b>${m[2]}</b><small>${m[3]}${m[0]==='wrong'?` · ${wrongN} từ`:''}</small></button>`).join('')}</div>
  <p class="muted">Các dạng kana, kanji, điền chỗ trống và sắp xếp câu không phụ thuộc bộ từ đã chọn. Muốn luyện riêng một điểm ngữ pháp: vào mục Ngữ pháp, bấm “Làm bài tập” dưới điểm đó.</p></div>`;
  main.querySelector('#q-deck').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;qDeck=b.dataset.d;save('qdeck',qDeck);vPractice()};
  main.querySelector('#q-n').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;qN=+b.dataset.n;save('qn',qN);vPractice()};
  main.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{if(!b.disabled)startQuiz(b.dataset.mode)});
}
function startQuiz(mode,opt){
  opt=opt||{};const pool=deckWords(qDeck);let qs=[];
  const lp=(t,s)=>`<button class="play big" data-say="${esc(s)}" aria-label="Nghe lại">${BIGPLAY}</button><span class="muted">${t}</span>`;
  if(mode==='hira'||mode==='kata'){
    qs=take(KANA_ALL,qN).map(k=>{const shown=mode==='kata'?toKata(k):k;const others=pick(KANA_ALL.filter(x=>romaji(x)!==romaji(k)),3);
      return {m:mode,prompt:`<span class="kyo jbig">${shown}</span>`,after:{h:shown,r:romaji(k),say:k},opts:shuffle([k,...others]).map(x=>({html:`<span class="py ro">${romaji(x)}</span>`,ok:x===k}))}});
  }
  if(mode==='kanaListen'){
    const src=KANA_ALL.filter(k=>!['は','へ','を','ぢ','づ'].includes(k));
    qs=take(src,qN).map(k=>({m:mode,prompt:lp('Bấm để nghe lại',k),say:k,auto:true,after:{h:k,r:romaji(k),say:k},opts:shuffle([k,...pick(src.filter(x=>x!==k),3)]).map(x=>({html:`<span class="kyo">${x}</span>`,ok:x===k}))}));
  }
  if(['mean','word','listen','reading','wrong'].includes(mode)){
    let src=mode==='wrong'?Object.keys(WRONG).map(id=>BYID[id]).filter(Boolean):mode==='reading'?pool.filter(w=>w.w!==w.r&&/[一-鿿]/.test(w.w)):pool;
    src=take(src,qN);
    qs=src.map((w,i)=>{
      const m=mode==='wrong'?['mean','word','listen'][i%3]:mode;const base=mode==='wrong'?WORDS:pool;
      if(m==='reading'){const o=shuffle([w,...pick(base.filter(x=>x.r!==w.r&&x.w!==x.r),3)]);return {m,w,prompt:`<span class="ja jbig">${esc(w.w)}</span><span class="muted">${esc(w.vi)}</span>`,opts:o.map(x=>({html:`<span class="ja">${esc(x.r)}</span>`,ok:x.id===w.id}))}}
      const key=m==='mean'?'vi':'w';const o=shuffle([w,...pick(base.filter(x=>x.id!==w.id&&x[key]!==w[key]),3)]);
      if(m==='mean')return {m,w,prompt:`<span class="jbig">${wHTML(w)}</span>`,opts:o.map(x=>({html:esc(x.vi),ok:x.id===w.id}))};
      if(m==='word')return {m,w,prompt:`<span class="vi">${esc(w.vi)}</span>`,opts:o.map(x=>({html:`<span class="ja">${esc(x.w)}</span>`,ok:x.id===w.id}))};
      return {m,w,prompt:lp('Bấm để nghe lại',w.r),say:w.r,auto:true,opts:o.map(x=>({html:`<span class="ja">${esc(x.w)}</span>`,ok:x.id===w.id}))};
    });
  }
  if(mode==='kanji'){
    qs=take(KANJI,qN).map(k=>({m:mode,prompt:`<span class="kyo jbig">${k.k}</span>`,after:{h:k.k,r:`${k.hv} · On ${k.on} · Kun ${k.kun}`,vi:k.vi,say:k.ex.split(' ')[1]},
      opts:shuffle([k,...pick(KANJI.filter(x=>x.hv!==k.hv),3)]).map(x=>({html:`<b>${x.hv}</b>&nbsp;· ${esc(x.vi)}`,ok:x.k===k.k}))}));
  }
  if(mode==='order')qs=take(JORDER,qN).map(o=>({m:'order',o,pool:shuffle(o.w.map(t=>({t}))),ans:[]}));
  if(mode==='fill'){
    let src=opt.g!=null?FL.filter(f=>f.g===opt.g):FL;src=opt.g!=null?shuffle(src):take(src,qN);
    qs=src.map(f=>({m:'fill',f,prompt:`${opt.g!=null&&JGRAMMAR[opt.g]?`<span class="label">${esc(JGRAMMAR[opt.g].t)}</span>`:''}<span class="ja" data-sent>${esc(f.q).replace('___','<span class="blank">　　</span>')}</span><span class="muted">${esc(f.vi)}</span>`,
      opts:shuffle(f.o.map((x,i)=>({html:`<span class="ja">${esc(x)}</span>`,ok:i===f.a})))}));
  }
  if(!qs.length){toast('Chưa có bài tập cho mục này.');return}
  Q={mode,opt,qs,i:0,score:0,answered:false,wrong:[]};
  if(cur!=='luyentap'){go('luyentap');return}
  quizView();
}
function quizView(){
  quizDraw();if(!Q||!Q.answered||!Q.qs[Q.i])return;
  const b=Q.qs[Q.i].m==='order'?main.querySelector('#o-check'):main.querySelectorAll('.zopt')[Q.sel];Q.re=true;if(b)b.click();Q.re=false}
function quizDraw(){
  const q=Q.qs[Q.i];if(!q)return finish();
  const top=CJK.top(Q);
  if(q.m==='order'){
    main.innerHTML=`<div class="view"><div class="quiz">${top}
      <div class="qprompt"><span class="label">Sắp xếp thành câu</span><span class="vi">${esc(q.o.vi)}</span></div>
      <div class="order-ans" id="o-ans">${q.ans.length?q.ans.map((k,j)=>`<button class="tok ja" data-rm="${j}">${q.pool[k].t}</button>`).join(''):'<span class="muted">Bấm từng cụm bên dưới theo đúng thứ tự…</span>'}</div>
      <div class="order-pool">${q.pool.map((p,k)=>`<button class="tok ja" data-add="${k}" ${q.ans.includes(k)?'disabled':''}>${p.t}</button>`).join('')}</div>
      <div id="q-ex"></div>
      <div class="row end" id="o-btns"><button type="button" class="btn gh" id="o-clear">Xếp lại</button><button type="button" class="btn" id="o-check" ${q.ans.length===q.pool.length?'':'disabled'}>Kiểm tra</button></div></div></div>`;
    main.querySelector('#q-quit').onclick=()=>{Q=null;vPractice()};
    main.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{q.ans.push(+b.dataset.add);quizView()});
    main.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{q.ans.splice(+b.dataset.rm,1);quizView()});
    main.querySelector('#o-clear').onclick=()=>{q.ans=[];quizView()};
    main.querySelector('#o-check').onclick=()=>{
      const got=q.ans.map(k=>q.pool[k].t).join(''),right=q.o.w.join('');const ok=got===right||(q.o.alt||[]).includes(got);
      const re=Q.re;Q.answered=true;if(!re){if(ok)Q.score++;else Q.wrong.push({h:right,vi:q.o.vi})}
      main.querySelector('#o-ans').classList.add(ok?'ok':'no');
      main.querySelector('#q-ex').innerHTML=CJK.exp(ok,`<p class="exp-w">${ok?'':'Đáp án: '}<span class="ja">${right}</span>${playBtn(right)}</p>`);
      main.querySelectorAll('.tok,#o-clear,#o-check').forEach(b=>b.disabled=true);
      main.querySelector('#o-btns').hidden=true;const nx=main.querySelector('#q-next');nx.onclick=next;nx.focus({preventScroll:true});nx.scrollIntoView({block:'nearest'});if(!re)speak(right);
    };return;
  }
  main.innerHTML=`<div class="view"><div class="quiz">${top}<div class="qprompt">${q.prompt}</div>
    ${CJK.opts(q)}<div id="q-ex"></div></div></div>`;
  main.querySelector('#q-quit').onclick=()=>{Q=null;vPractice()};
  if(q.auto&&!Q.answered)setTimeout(()=>speak(q.say),150);
  main.querySelectorAll('.zopt').forEach(b=>b.onclick=()=>{
    const re=Q.re;if(Q.answered&&!re)return;Q.answered=true;Q.sel=+b.dataset.k;const o=q.opts[+b.dataset.k];
    main.querySelectorAll('.zopt').forEach((x,k)=>{x.disabled=true;if(q.opts[k].ok)x.classList.add('right')});
    if(q.m==='fill'){const f=q.f,full=f.q.replace('___',f.o[f.a]);if(!o.ok)b.classList.add('wrong');if(!re){if(o.ok)Q.score++;else Q.wrong.push({h:full,vi:f.vi})}
      main.querySelector('#q-ex').innerHTML=CJK.exp(o.ok,`<p class="exp-w"><span class="ja">${esc(full)}</span>${playBtn(full)}</p><p class="kanal">${esc(f.r||'')}</p><p>${esc(f.why||'')}</p>`);
      const nx=main.querySelector('#q-next');nx.onclick=next;nx.focus({preventScroll:true});nx.scrollIntoView({block:'nearest'});if(!re)speak(full);return}
    let info;
    if(q.w){const w=q.w;info={h:w.w,r:w.r,vi:w.vi,say:w.r,hv:w.hv};
      if(!re){if(!o.ok){WRONG[w.id]=(WRONG[w.id]||0)+1}else if(WRONG[w.id]){WRONG[w.id]--;if(WRONG[w.id]<=0)delete WRONG[w.id]}saveWrong()}}
    else info=q.after;
    if(!o.ok)b.classList.add('wrong');if(!re){if(o.ok)Q.score++;else Q.wrong.push({h:info.h,vi:info.vi||info.r})}
    main.querySelector('#q-ex').innerHTML=CJK.exp(o.ok,`<p class="exp-w"><span class="ja">${esc(info.h)}</span>${playBtn(info.say)}</p><p><span class="ja">${esc(info.r)}</span>${q.w&&SET.rom?` <span class="rom">${romaji(info.r)}</span>`:''}${info.hv&&info.hv!=='—'?` <span class="hv">${info.hv}</span>`:''}</p>${info.vi?`<p>${esc(info.vi)}</p>`:''}`);
    const nx=main.querySelector('#q-next');nx.onclick=next;nx.focus({preventScroll:true});nx.scrollIntoView({block:'nearest'});
    if(!q.auto&&!re)speak(info.say);
  });
}
function next(){Q.i++;Q.answered=false;quizView();const r=main.getBoundingClientRect();if(r.top<0)scrollTo({top:0})}
function finish(){
  const n=Q.qs.length,s=Q.score,m=Q.mode;
  const msg=s===n?'Hoàn hảo! 完璧！':s>=n*.8?'Rất tốt! よくできました！':s>=n*.5?'Khá rồi, cố thêm chút nữa. がんばって！':'Cần ôn lại. だいじょうぶ、もう一回！';
  main.innerHTML=CJK.result(Q,msg,w=>`<div>${playBtn(w.h)}<span><b class="ja">${esc(w.h)}</b><small>${esc(w.vi||'')}</small></span></div>`);
  const op=Q.opt;main.querySelector('#q-again').onclick=()=>startQuiz(m,op);
  main.querySelector('#q-back').onclick=()=>{Q=null;vPractice()};
}

window.__X.jp={
  words(deck,q){if(deck&&DECKS.some(d=>d.id===deck)){wDeck=deck;save('wdeck',deck)}wQ=q||'';go('tuvung')},
  cards(deck,n){if(deck){fDeck=deck;save('fdeck',deck);fChunk=n==null?1:n;save('fchunk',fChunk)}go('the')},
  quiz(mode,opt,deck){if(deck&&DECKS.some(d=>d.id===deck)){qDeck=deck;save('qdeck',deck)}Q=null;go('luyentap');startQuiz(mode,opt)},
  dialog(i){dIdx=i;save('didx',i);go('hoithoai')},kanji(k){kjSel=k;save('kj',k);go('kanji')},kanjis:KANJI,
  grammar:JGRAMMAR.map(g=>[g.t,g.f,g.x]),dialogs:JDIALOGS.map(d=>[d.t,d.s]),decks:DECKS,modes:MODES,
  wrong:()=>Object.keys(WRONG).filter(id=>BYID[id]).length,card:()=>({deck:fDeck,n:fChunk,done:fDone}),
  set:SET,save:saveSet,voices:()=>VOICES,voice,speak,render:()=>{if(active()){still=true;render();still=false}},hello:'こんにちは。一緒に勉強しましょう。',opts:[["furi","Hiện furigana trên kanji"],["rom","Hiện romaji cho từ vựng"]],min:0.5,max:1.2,
};
if(active())render();
document.addEventListener('themechange',()=>{if(active()&&/^(chuhan|kana|kanji|hangul)$/.test(cur))render()});
})();
