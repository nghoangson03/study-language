(function(){
'use strict';
// ===== Dữ liệu tiếng Hàn (TOPIK I + công sở + xuất nhập khẩu) =====
// Định dạng từ vựng: hangul|hanja|HánViệt|nghĩa. '—' = từ thuần Hàn/ngoại lai hoặc không chắc.

const KRAW_T1 = `안녕하세요|安寧|AN NINH|xin chào (lịch sự)
안녕히 가세요|安寧|AN NINH|chào (tạm biệt người RA VỀ, mình ở lại)
안녕히 계세요|安寧|AN NINH|chào (tạm biệt người Ở LẠI, mình ra về)
감사합니다|感謝|CẢM TẠ|cảm ơn (trang trọng)
고맙습니다|—|—|cảm ơn
죄송합니다|罪悚|TỘI TỦNG|xin lỗi (rất lịch sự)
미안합니다|未安|VỊ AN|xin lỗi
괜찮아요|—|—|không sao, ổn
네|—|—|vâng, dạ
아니요|—|—|không (trả lời)
실례합니다|失禮|THẤT LỄ|xin lỗi (làm phiền), cho tôi hỏi
처음 뵙겠습니다|—|—|rất hân hạnh (lần đầu gặp)
반갑습니다|—|—|rất vui được gặp
잘 부탁드립니다|付託|PHÓ THÁC|mong được giúp đỡ
축하합니다|祝賀|CHÚC HẠ|chúc mừng
수고하셨습니다|受苦|THỤ KHỔ|anh/chị đã vất vả rồi (nói khi xong việc)
잘 먹겠습니다|—|—|mời mọi người, tôi xin phép ăn (trước bữa)
여보세요|—|—|alô (điện thoại)
어서 오세요|—|—|xin mời vào (chào khách)
저|—|—|tôi (khiêm nhường)
나|—|—|tôi, tớ (thân mật)
우리|—|—|chúng tôi, chúng ta; (nhà/công ty) của tôi
너|—|—|bạn, cậu, mày (thân mật, chỉ với bạn bè/người nhỏ hơn)
당신|當身|ĐƯƠNG THÂN|anh/em (vợ chồng gọi nhau); tránh dùng với người lạ
이것|—|—|cái này
그것|—|—|cái đó
여기|—|—|ở đây
거기|—|—|ở đó
저기|—|—|ở kia; (gọi) này anh/chị ơi
가족|家族|GIA TỘC|gia đình
아버지|—|—|bố, cha
어머니|—|—|mẹ
부모님|父母|PHỤ MẪU|bố mẹ (kính ngữ)
형|兄|HUYNH|anh trai (em TRAI gọi)
오빠|—|—|anh trai (em GÁI gọi); anh (bạn gái gọi bạn trai)
누나|—|—|chị gái (em TRAI gọi)
언니|—|—|chị gái (em GÁI gọi)
동생|同生|ĐỒNG SINH|em
할아버지|—|—|ông
할머니|—|—|bà
남편|男便|NAM TIỆN|chồng
아내|—|—|vợ
아들|—|—|con trai
딸|—|—|con gái
친구|親舊|THÂN CỰU|bạn
사람|—|—|người
남자|男子|NAM TỬ|đàn ông, con trai
여자|女子|NỮ TỬ|phụ nữ, con gái
결혼하다|結婚|KẾT HÔN|kết hôn, cưới
일|一|NHẤT|số 1 (Hán Hàn); cũng là “ngày” (日) và “việc” (thuần Hàn)
이|二|NHỊ|số 2 (Hán Hàn); cũng là “này” (이것) và “răng”
삼|三|TAM|số 3 (Hán Hàn)
사|四|TỨ|số 4 (Hán Hàn)
오|五|NGŨ|số 5 (Hán Hàn)
육|六|LỤC|số 6 (Hán Hàn; tháng 6 viết 유월)
칠|七|THẤT|số 7 (Hán Hàn)
팔|八|BÁT|số 8 (Hán Hàn); cũng là “cánh tay” (thuần Hàn)
구|九|CỬU|số 9 (Hán Hàn)
십|十|THẬP|số 10 (Hán Hàn; tháng 10 viết 시월)
백|百|BÁCH|trăm
천|千|THIÊN|nghìn
만|萬|VẠN|mười nghìn (một vạn); 10.000 won = 만 원
영|零|LINH|số không (0)
하나|—|—|một (thuần Hàn; trước lượng từ → 한)
둘|—|—|hai (thuần Hàn; trước lượng từ → 두)
셋|—|—|ba (thuần Hàn; trước lượng từ → 세)
넷|—|—|bốn (thuần Hàn; trước lượng từ → 네)
다섯|—|—|năm (thuần Hàn)
여섯|—|—|sáu (thuần Hàn)
일곱|—|—|bảy (thuần Hàn)
여덟|—|—|tám (thuần Hàn)
아홉|—|—|chín (thuần Hàn)
열|—|—|mười (thuần Hàn)
스물|—|—|hai mươi (thuần Hàn; trước lượng từ → 스무)
서른|—|—|ba mươi (thuần Hàn)
시간|時間|THỜI GIAN|thời gian; tiếng (đồng hồ)
오늘|—|—|hôm nay
어제|—|—|hôm qua
내일|來日|LAI NHẬT|ngày mai
아침|—|—|buổi sáng; bữa sáng
점심|點心|ĐIỂM TÂM|buổi trưa; bữa trưa
저녁|—|—|buổi tối; bữa tối
밤|—|—|đêm; (quả) hạt dẻ
오전|午前|NGỌ TIỀN|buổi sáng (trước 12 giờ trưa), a.m.
오후|午後|NGỌ HẬU|buổi chiều (sau 12 giờ trưa), p.m.
지금|只今|CHỈ KIM|bây giờ
요즘|—|—|dạo này
주말|週末|CHU MẠT|cuối tuần
년|年|NIÊN|năm (đếm năm, dùng số Hán Hàn)
월|月|NGUYỆT|tháng (tên tháng: 일월, 이월…)
날|—|—|ngày
달|—|—|tháng (đếm bằng số thuần Hàn: 한 달); mặt trăng
작년|昨年|TẠC NIÊN|năm ngoái
생일|生日|SINH NHẬT|sinh nhật
휴가|休暇|HƯU HẠ|kỳ nghỉ phép
매일|每日|MỖI NHẬT|mỗi ngày, hằng ngày
시|時|THỜI|giờ (lượng từ, dùng số thuần Hàn: 두 시)
분|分|PHÂN|phút (số Hán Hàn); “vị” – lượng từ kính ngữ cho người (dùng số thuần Hàn: 두 분)
반|半|BÁN|rưỡi, một nửa (두 시 반); cũng là “lớp” (班)
월요일|月曜日|NGUYỆT DIỆU NHẬT|thứ Hai
화요일|火曜日|HỎA DIỆU NHẬT|thứ Ba
수요일|水曜日|THỦY DIỆU NHẬT|thứ Tư
목요일|木曜日|MỘC DIỆU NHẬT|thứ Năm
금요일|金曜日|KIM DIỆU NHẬT|thứ Sáu
토요일|土曜日|THỔ DIỆU NHẬT|thứ Bảy
일요일|日曜日|NHẬT DIỆU NHẬT|Chủ nhật
학교|學校|HỌC HIỆU|trường học
집|—|—|nhà
회사|會社|HỘI XÃ|công ty
병원|病院|BỆNH VIỆN|bệnh viện
약국|藥局|DƯỢC CỤC|hiệu thuốc
은행|銀行|NGÂN HÀNG|ngân hàng
식당|食堂|THỰC ĐƯỜNG|quán ăn, nhà hàng
시장|市場|THỊ TRƯỜNG|chợ; thị trường
마트|—|—|siêu thị
편의점|便宜店|TIỆN NGHI ĐIẾM|cửa hàng tiện lợi
백화점|百貨店|BÁCH HÓA ĐIẾM|trung tâm thương mại, bách hóa
도서관|圖書館|ĐỒ THƯ QUÁN|thư viện
영화관|映畫館|ÁNH HỌA QUÁN|rạp chiếu phim
카페|—|—|quán cà phê
화장실|化粧室|HÓA TRANG THẤT|nhà vệ sinh
방|房|PHÒNG|phòng
공항|空港|KHÔNG CẢNG|sân bay
지하철|地下鐵|ĐỊA HẠ THIẾT|tàu điện ngầm
가게|—|—|cửa hàng, tiệm
나라|—|—|đất nước
한국|韓國|HÀN QUỐC|Hàn Quốc
베트남|—|—|Việt Nam
한국어|韓國語|HÀN QUỐC NGỮ|tiếng Hàn
주소|住所|TRÚ SỞ|địa chỉ
산|山|SƠN|núi
위|—|—|trên, phía trên
아래|—|—|dưới, phía dưới
앞|—|—|trước, phía trước
뒤|—|—|sau, phía sau
옆|—|—|bên cạnh
안|—|—|bên trong; (phó từ phủ định) không
밖|—|—|bên ngoài
왼쪽|—|—|bên trái
오른쪽|—|—|bên phải
음식|飮食|ẨM THỰC|món ăn, đồ ăn
밥|—|—|cơm; bữa ăn
물|—|—|nước
커피|—|—|cà phê
우유|牛乳|NGƯU NHŨ|sữa
맥주|麥酒|MẠCH TỬU|bia
빵|—|—|bánh mì
고기|—|—|thịt
닭고기|—|—|thịt gà
과일|—|—|hoa quả, trái cây
사과|沙果|SA QUẢ|quả táo (đồng âm 謝過 = lời xin lỗi)
채소|菜蔬|THÁI SƠ|rau củ
김치|—|—|kim chi
비빔밥|—|—|cơm trộn
불고기|—|—|thịt bò xào/nướng kiểu Hàn (bulgogi)
맛있다|—|—|ngon
맛없다|—|—|không ngon, dở
맵다|—|—|cay (bất quy tắc ㅂ: 매워요)
짜다|—|—|mặn
돈|—|—|tiền
원|—|—|won (đơn vị tiền Hàn Quốc)
가격|價格|GIÁ CÁCH|giá cả
싸다|—|—|rẻ; gói, bọc
비싸다|—|—|đắt
사다|—|—|mua
팔다|—|—|bán
옷|—|—|quần áo
바지|—|—|quần
신발|—|—|giày dép
가방|—|—|túi, cặp
선물|膳物|THIỆN VẬT|quà
카드|—|—|thẻ
현금|現金|HIỆN KIM|tiền mặt
물건|物件|VẬT KIỆN|đồ vật, hàng hóa
색|色|SẮC|màu (khẩu ngữ: 색깔)
빨간색|色|SẮC|màu đỏ
영수증|領收證|LĨNH THU CHỨNG|hóa đơn, biên lai
할인|割引|CÁT DẪN|giảm giá
계산하다|計算|KẾ TOÁN|tính tiền, thanh toán
버스|—|—|xe buýt
택시|—|—|taxi
기차|汽車|KHÍ XA|tàu hỏa
비행기|飛行機|PHI HÀNH CƠ|máy bay
차|車|XA|xe ô tô (đồng âm 茶 = trà)
길|—|—|đường, con đường
정류장|停留場|ĐÌNH LƯU TRƯỜNG|trạm dừng (xe buýt)
표|票|PHIẾU|vé
타다|—|—|đi (xe), lên (xe); cưỡi
내리다|—|—|xuống (xe); (mưa, tuyết) rơi
걷다|—|—|đi bộ (bất quy tắc ㄷ: 걸어요)
도착하다|到着|ĐÁO TRƯỚC|đến nơi
몸|—|—|cơ thể
머리|—|—|đầu; tóc
얼굴|—|—|mặt, khuôn mặt
눈|—|—|mắt; tuyết
입|—|—|miệng
손|—|—|tay (bàn tay)
발|—|—|chân (bàn chân)
키|—|—|chiều cao (người); chìa khóa (key)
아프다|—|—|đau, ốm
감기|感氣|CẢM KHÍ|cảm cúm
약|藥|DƯỢC|thuốc
의사|醫師|Y SƯ|bác sĩ
날씨|—|—|thời tiết
비|—|—|mưa
바람|—|—|gió
봄|—|—|mùa xuân
여름|—|—|mùa hè
가을|—|—|mùa thu
겨울|—|—|mùa đông
덥다|—|—|nóng (thời tiết; bất quy tắc ㅂ: 더워요)
춥다|—|—|lạnh (thời tiết; bất quy tắc ㅂ: 추워요)
따뜻하다|—|—|ấm áp
시원하다|—|—|mát mẻ; (đồ uống) mát lạnh, đã
취미|趣味|THÚ VỊ|sở thích
운동|運動|VẬN ĐỘNG|thể thao, tập thể dục
축구|蹴球|XÚC CẦU|bóng đá
여행|旅行|LỮ HÀNH|du lịch
영화|映畫|ÁNH HỌA|phim điện ảnh
음악|音樂|ÂM NHẠC|âm nhạc
노래|—|—|bài hát
게임|—|—|trò chơi, game
사진|寫眞|TẢ CHÂN|ảnh
책|冊|SÁCH|sách
요리|料理|LIỆU LÝ|nấu ăn; món ăn
학생|學生|HỌC SINH|học sinh, sinh viên
선생님|先生|TIÊN SINH|thầy/cô giáo
대학교|大學校|ĐẠI HỌC HIỆU|trường đại học
수업|授業|THỤ NGHIỆP|giờ học, buổi học
숙제|宿題|TÚC ĐỀ|bài tập về nhà
시험|試驗|THÍ NGHIỆM|kỳ thi, bài thi
문제|問題|VẤN ĐỀ|vấn đề; câu hỏi (bài thi)
질문|質問|CHẤT VẤN|câu hỏi
공부하다|工夫|CÔNG PHU|học
단어|單語|ĐƠN NGỮ|từ vựng
신문|新聞|TÂN VĂN|báo
이름|—|—|tên
나이|—|—|tuổi
직업|職業|CHỨC NGHIỆP|nghề nghiệp
회사원|會社員|HỘI XÃ VIÊN|nhân viên công ty
전화|電話|ĐIỆN THOẠI|điện thoại, cuộc gọi
휴대폰|携帶|HUỀ ĐỚI|điện thoại di động
번호|番號|PHIÊN HIỆU|số (điện thoại, thứ tự)
컴퓨터|—|—|máy tính
우산|雨傘|VŨ TẢN|ô, dù
책상|冊床|SÁCH SÀNG|bàn (học, làm việc)
창문|窓門|SONG MÔN|cửa sổ
문|門|MÔN|cửa
고양이|—|—|con mèo
이유|理由|LÝ DO|lý do
약속|約束|ƯỚC THÚC|cuộc hẹn; lời hứa
경험|經驗|KINH NGHIỆM|kinh nghiệm, trải nghiệm
기분|氣分|KHÍ PHÂN|tâm trạng
사랑|—|—|tình yêu
가다|—|—|đi
오다|—|—|đến, tới; (mưa, tuyết) rơi
먹다|—|—|ăn
마시다|—|—|uống
보다|—|—|xem, nhìn; (thi) thi, dự
듣다|—|—|nghe (bất quy tắc ㄷ: 들어요)
읽다|—|—|đọc
쓰다|—|—|viết; dùng; đội (mũ); (vị) đắng
말하다|—|—|nói
자다|—|—|ngủ
일어나다|—|—|thức dậy; đứng dậy
앉다|—|—|ngồi
만나다|—|—|gặp
만들다|—|—|làm, chế tạo
알다|—|—|biết
모르다|—|—|không biết (bất quy tắc 르: 몰라요)
좋아하다|—|—|thích
싫어하다|—|—|ghét, không thích
사랑하다|—|—|yêu
배우다|—|—|học (từ ai đó), học kỹ năng
가르치다|—|—|dạy
일하다|—|—|làm việc
쉬다|—|—|nghỉ ngơi
기다리다|—|—|chờ, đợi
주다|—|—|cho, đưa
받다|—|—|nhận
찾다|—|—|tìm; rút (tiền)
열다|—|—|mở
닫다|—|—|đóng (quy tắc: 닫아요)
입다|—|—|mặc (áo, quần; quy tắc: 입어요)
놀다|—|—|chơi
살다|—|—|sống
있다|—|—|có; ở
없다|—|—|không có; không ở
되다|—|—|trở thành; được
하다|—|—|làm
전화하다|電話|ĐIỆN THOẠI|gọi điện
청소하다|淸掃|THANH TẢO|dọn dẹp
준비하다|準備|CHUẨN BỊ|chuẩn bị
시작하다|始作|THỦY TÁC|bắt đầu
끝나다|—|—|kết thúc (tự động từ)
생각하다|—|—|nghĩ, suy nghĩ
이해하다|理解|LÝ GIẢI|hiểu
연습하다|練習|LUYỆN TẬP|luyện tập
부르다|—|—|gọi; hát (bất quy tắc 르: 불러요)
돕다|—|—|giúp (bất quy tắc ㅂ: 도와요)
보내다|—|—|gửi; trải qua (thời gian)
묻다|—|—|hỏi (bất quy tắc ㄷ: 물어요)
좋다|—|—|tốt, thích
나쁘다|—|—|xấu, tồi
크다|—|—|to, lớn
작다|—|—|nhỏ, bé
많다|—|—|nhiều
길다|—|—|dài
높다|—|—|cao
멀다|—|—|xa
가깝다|—|—|gần (bất quy tắc ㅂ: 가까워요)
쉽다|—|—|dễ (bất quy tắc ㅂ: 쉬워요)
어렵다|—|—|khó (bất quy tắc ㅂ: 어려워요)
재미있다|—|—|thú vị, hay
재미없다|—|—|chán, không hay
예쁘다|—|—|đẹp, xinh
바쁘다|—|—|bận
피곤하다|疲困|BÌ KHỐN|mệt
배고프다|—|—|đói
행복하다|幸福|HẠNH PHÚC|hạnh phúc
친절하다|親切|THÂN THIẾT|tử tế, niềm nở
깨끗하다|—|—|sạch sẽ
빠르다|—|—|nhanh (bất quy tắc 르: 빨라요)
무겁다|—|—|nặng
같다|—|—|giống, như nhau
다르다|—|—|khác (bất quy tắc 르: 달라요)
유명하다|有名|HỮU DANH|nổi tiếng
중요하다|重要|TRỌNG YẾU|quan trọng
필요하다|必要|TẤT YẾU|cần (N이/가 필요하다)
편하다|便|TIỆN|thoải mái, tiện
불편하다|不便|BẤT TIỆN|bất tiện, khó chịu
건강하다|健康|KIỆN KHANG|khỏe mạnh
아주|—|—|rất
너무|—|—|quá, rất
조금|—|—|một chút, hơi
좀|—|—|chút; (thêm vào lời nhờ) làm ơn
많이|—|—|nhiều
자주|—|—|thường xuyên
가끔|—|—|thỉnh thoảng
항상|恒常|HẰNG THƯỜNG|luôn luôn
보통|普通|PHỔ THÔNG|thường thì, bình thường
벌써|—|—|đã… rồi (sớm hơn nghĩ)
아직|—|—|vẫn còn; chưa (đi với phủ định)
같이|—|—|cùng nhau
함께|—|—|cùng nhau (trang trọng hơn 같이)
다시|—|—|lại, lần nữa
빨리|—|—|nhanh, mau
천천히|—|—|chậm rãi, từ từ
잘|—|—|giỏi, tốt, kỹ
못|—|—|không thể (phó từ); cái đinh
먼저|—|—|trước (tiên), trước hết
나중|—|—|sau này (나중에: lát nữa, để sau)
일찍|—|—|sớm
늦게|—|—|muộn
제일|第一|ĐỆ NHẤT|nhất
더|—|—|hơn, thêm
모두|—|—|tất cả, mọi người
다|—|—|tất cả, hết
꼭|—|—|nhất định, nhất thiết
아마|—|—|có lẽ
정말|正|CHÍNH|thật sự, thật là
진짜|眞|CHÂN|thật; đồ thật
별로|別|BIỆT|không… lắm (đi với phủ định)
전혀|全|TOÀN|hoàn toàn không (đi với phủ định)
그리고|—|—|và, rồi
그래서|—|—|vì vậy, cho nên
그런데|—|—|nhưng mà; mà này (chuyển ý)
하지만|—|—|nhưng
누구|—|—|ai
무엇|—|—|cái gì
뭐|—|—|gì (khẩu ngữ của 무엇)
어디|—|—|đâu, ở đâu
언제|—|—|khi nào
왜|—|—|tại sao
어떻게|—|—|như thế nào, bằng cách nào
몇|—|—|mấy (đi với lượng từ)
얼마|—|—|bao nhiêu (tiền)
얼마나|—|—|bao lâu, bao nhiêu, đến mức nào
어느|—|—|nào (어느 나라: nước nào)
무슨|—|—|gì, loại gì (무슨 요일: thứ mấy)
어떤|—|—|như thế nào, loại nào
개|個|CÁ|cái, chiếc (lượng từ đồ vật); (thuần Hàn) con chó
명|名|DANH|người (lượng từ)
살|—|—|tuổi (lượng từ, dùng số thuần Hàn); thịt
세|歲|TUẾ|tuổi (Hán Hàn, trang trọng: 이십오 세)
권|卷|QUYỂN|quyển, cuốn
잔|盞|TRẢN|cốc, chén, ly
병|甁|BÌNH|chai (lượng từ); đồng âm 病 = bệnh
장|張|TRƯƠNG|tờ, tấm (giấy, vé, ảnh)
대|臺|ĐÀI|chiếc (xe, máy móc)
번|番|PHIÊN|lần (số thuần Hàn); số thứ tự (số Hán Hàn: 1번 버스)
마리|—|—|con (động vật)
층|層|TẦNG|tầng`;
//__END__

const KRAW_WORK = `회의|會議|HỘI NGHỊ|cuộc họp
회의실|會議室|HỘI NGHỊ THẤT|phòng họp
회의록|會議錄|HỘI NGHỊ LỤC|biên bản cuộc họp
보고서|報告書|BÁO CÁO THƯ|bản báo cáo
보고하다|報告|BÁO CÁO|báo cáo
출장|出張|XUẤT TRƯƠNG|chuyến công tác
야근|夜勤|DẠ CẦN|làm thêm buổi tối, tăng ca đêm
출근하다|出勤|XUẤT CẦN|đi làm (đến công ty)
퇴근하다|退勤|THOÁI CẦN|tan làm
연봉|年俸|NIÊN BỔNG|lương năm
월급|月給|NGUYỆT CẤP|lương tháng
연차|年次|NIÊN THỨ|ngày phép năm
면접|面接|DIỆN TIẾP|phỏng vấn (xin việc)
이력서|履歷書|LÝ LỊCH THƯ|sơ yếu lý lịch, CV
자기소개서|自己紹介書|TỰ KỶ THIỆU GIỚI THƯ|bản tự giới thiệu (kèm hồ sơ xin việc)
지원하다|志願|CHÍ NGUYỆN|ứng tuyển, nộp đơn
채용|採用|THẢI DỤNG|tuyển dụng
입사|入社|NHẬP XÃ|vào làm ở công ty
퇴사|退社|THOÁI XÃ|nghỉ việc (rời công ty)
승진|昇進|THĂNG TIẾN|thăng chức
신입 사원|新入社員|TÂN NHẬP XÃ VIÊN|nhân viên mới
경력|經歷|KINH LỊCH|kinh nghiệm làm việc
정규직|正規職|CHÍNH QUY CHỨC|nhân viên chính thức
계약직|契約職|KHẾ ƯỚC CHỨC|nhân viên hợp đồng (có thời hạn)
직원|職員|CHỨC VIÊN|nhân viên
동료|同僚|ĐỒNG LIÊU|đồng nghiệp
사장님|社長|XÃ TRƯỞNG|giám đốc (chủ công ty)
부장님|部長|BỘ TRƯỞNG|trưởng phòng
과장님|課長|KHÓA TRƯỞNG|trưởng ban (chức 과장, dưới 부장)
대리|代理|ĐẠI LÝ|chức 대리 (trên nhân viên, dưới 과장)
팀장님|長|TRƯỞNG|trưởng nhóm
담당자|擔當者|ĐẢM ĐƯƠNG GIẢ|người phụ trách
부서|部署|BỘ THỰ|bộ phận, phòng ban
업무|業務|NGHIỆP VỤ|công việc, nghiệp vụ
일정|日程|NHẬT TRÌNH|lịch trình
마감|—|—|hạn chót, deadline
회식|會食|HỘI THỰC|liên hoan (ăn uống) của công ty
재택근무|在宅勤務|TẠI TRẠCH CẦN VỤ|làm việc tại nhà
결재|決裁|QUYẾT TÀI|phê duyệt (văn bản, đề xuất)
승인|承認|THỪA NHẬN|chấp thuận, phê duyệt
요청|要請|YÊU THỈNH|yêu cầu, đề nghị
참석하다|參席|THAM TỊCH|tham dự
연락하다|連絡|LIÊN LẠC|liên lạc
공유하다|共有|CỘNG HỮU|chia sẻ
확인하다|確認|XÁC NHẬN|xác nhận, kiểm tra
검토하다|檢討|KIỂM THẢO|xem xét, rà soát
해결하다|解決|GIẢI QUYẾT|giải quyết
발표|發表|PHÁT BIỂU|thuyết trình; công bố
자료|資料|TƯ LIỆU|tài liệu
문서|文書|VĂN THƯ|văn bản
파일|—|—|tập tin, file
이메일|—|—|email
첨부 파일|添附|THIÊM PHỤ|tệp đính kèm
책임|責任|TRÁCH NHIỆM|trách nhiệm
성과|成果|THÀNH QUẢ|thành quả
목표|目標|MỤC TIÊU|mục tiêu
결과|結果|KẾT QUẢ|kết quả
예산|豫算|DỰ TOÁN|ngân sách
비용|費用|PHÍ DỤNG|chi phí
매출|賣出|MẠI XUẤT|doanh thu
이익|利益|LỢI ÍCH|lợi nhuận, lợi ích
고객|顧客|CỐ KHÁCH|khách hàng
광고|廣告|QUẢNG CÁO|quảng cáo
마케팅|—|—|marketing
프로젝트|—|—|dự án
개발|開發|KHAI PHÁT|phát triển (sản phẩm, phần mềm)
개발자|開發者|KHAI PHÁT GIẢ|lập trình viên, nhà phát triển
기획|企劃|XÍ HOẠCH|lên kế hoạch; thiết kế (game)
기획자|企劃者|XÍ HOẠCH GIẢ|người lên kế hoạch, game designer
디자이너|—|—|nhà thiết kế (đồ họa, UI)
출시|出市|XUẤT THỊ|phát hành, ra mắt (sản phẩm)
출시일|出市日|XUẤT THỊ NHẬT|ngày phát hành
업데이트|—|—|cập nhật
버전|—|—|phiên bản
배포|配布|PHỐI BỐ|phát hành, triển khai (deploy)
버그|—|—|lỗi phần mềm, bug
오류|誤謬|NGỘ MẬU|lỗi (hệ thống, dữ liệu)
문제점|問題點|VẤN ĐỀ ĐIỂM|điểm có vấn đề
수정|修正|TU CHÍNH|sửa, chỉnh sửa
테스트|—|—|kiểm thử, test
점검|點檢|ĐIỂM KIỂM|kiểm tra; bảo trì (server)
긴급|緊急|KHẨN CẤP|khẩn cấp
우선순위|優先順位|ƯU TIÊN THUẬN VỊ|thứ tự ưu tiên
진행|進行|TIẾN HÀNH|tiến hành, tiến triển
진행 상황|進行狀況|TIẾN HÀNH TRẠNG HUỐNG|tình hình tiến độ
완료|完了|HOÀN LIỄU|hoàn thành, xong
분석|分析|PHÂN TÍCH|phân tích
데이터|—|—|dữ liệu
서버|—|—|máy chủ, server
보안|保安|BẢO AN|bảo mật, an ninh
화면|畫面|HỌA DIỆN|màn hình
기능|機能|CƠ NĂNG|chức năng, tính năng
사용자|使用者|SỬ DỤNG GIẢ|người dùng
유저|—|—|người chơi, user (khẩu ngữ ngành game)
레벨|—|—|cấp độ, màn chơi (level)
캐릭터|—|—|nhân vật
아이템|—|—|vật phẩm
결제|決濟|QUYẾT TẾ|thanh toán
평가|評價|BÌNH GIÁ|đánh giá
피드백|—|—|phản hồi, góp ý`;

const KRAW_XNK = `수입|輸入|THÂU NHẬP|nhập khẩu (đồng âm 收入 = thu nhập)
수출|輸出|THÂU XUẤT|xuất khẩu
무역|貿易|MẬU DỊCH|thương mại, mậu dịch
무역회사|貿易會社|MẬU DỊCH HỘI XÃ|công ty thương mại
수입업자|輸入業者|THÂU NHẬP NGHIỆP GIẢ|nhà nhập khẩu
수출업자|輸出業者|THÂU XUẤT NGHIỆP GIẢ|nhà xuất khẩu
바이어|—|—|người mua, buyer
거래처|去來處|KHỨ LAI XỨ|đối tác giao dịch, khách hàng
공급업체|供給業體|CUNG CẤP NGHIỆP THỂ|nhà cung cấp
세관|稅關|THUẾ QUAN|hải quan
통관|通關|THÔNG QUAN|thông quan
관세|關稅|QUAN THUẾ|thuế quan, thuế nhập khẩu
관세사|關稅士|QUAN THUẾ SĨ|người khai hải quan (đại lý hải quan được cấp phép)
부가가치세|附加價値稅|PHỤ GIA GIÁ TRỊ THUẾ|thuế giá trị gia tăng (VAT)
검역|檢疫|KIỂM DỊCH|kiểm dịch
수입 허가|輸入許可|THÂU NHẬP HỨA KHẢ|giấy phép nhập khẩu
견적서|見積書|KIẾN TÍCH THƯ|bảng báo giá
단가|單價|ĐƠN GIÁ|đơn giá
최소 주문 수량|最小注文數量|TỐI TIỂU CHÚ VĂN SỐ LƯỢNG|số lượng đặt hàng tối thiểu (MOQ)
주문|注文|CHÚ VĂN|đặt hàng; đơn hàng
주문서|注文書|CHÚ VĂN THƯ|đơn đặt hàng (PO)
발주|發注|PHÁT CHÚ|đặt hàng (phía người mua phát lệnh)
수주|受注|THỤ CHÚ|nhận đơn đặt hàng
수량|數量|SỐ LƯỢNG|số lượng
협상|協商|HIỆP THƯƠNG|đàm phán, thương lượng
조건|條件|ĐIỀU KIỆN|điều kiện
계약|契約|KHẾ ƯỚC|hợp đồng; ký hợp đồng
계약서|契約書|KHẾ ƯỚC THƯ|văn bản hợp đồng
서류|書類|THƯ LOẠI|giấy tờ, chứng từ
서명|署名|THỰ DANH|chữ ký; ký tên
도장|圖章|ĐỒ CHƯƠNG|con dấu
선적|船積|THUYỀN TÍCH|xếp hàng lên tàu, giao hàng (shipment)
분할 선적|分割船積|PHÂN CÁT THUYỀN TÍCH|giao hàng từng phần
선적항|船積港|THUYỀN TÍCH CẢNG|cảng xếp hàng (cảng đi)
도착항|到着港|ĐÁO TRƯỚC CẢNG|cảng đến
선하증권|船荷證券|THUYỀN HÀ CHỨNG KHOÁN|vận đơn đường biển (B/L)
신용장|信用狀|TÍN DỤNG TRẠNG|thư tín dụng (L/C)
송금|送金|TỐNG KIM|chuyển tiền
전신환|電信換|ĐIỆN TÍN HOÁN|chuyển tiền bằng điện (T/T)
결제 조건|決濟條件|QUYẾT TẾ ĐIỀU KIỆN|điều kiện thanh toán
선금|先金|TIÊN KIM|tiền trả trước, tiền đặt cọc
잔금|殘金|TÀN KIM|số tiền còn lại (phải trả nốt)
수수료|手數料|THỦ SỐ LIỆU|phí, hoa hồng
환율|換率|HOÁN SUẤT|tỷ giá hối đoái
달러|—|—|đô la
본선인도조건|本船引渡條件|BẢN THUYỀN DẪN ĐỘ ĐIỀU KIỆN|điều kiện FOB (giao hàng lên tàu)
운임보험료포함조건|運賃保險料包含條件|VẬN NHẪM BẢO HIỂM LIỆU BAO HÀM ĐIỀU KIỆN|điều kiện CIF (gồm tiền hàng, bảo hiểm, cước)
컨테이너|—|—|container
물류|物流|VẬT LƯU|logistics, hậu cần
포워더|—|—|công ty giao nhận vận tải (forwarder)
화주|貨主|HÓA CHỦ|chủ hàng
운송|運送|VẬN TỐNG|vận tải, vận chuyển
해상 운송|海上運送|HẢI THƯỢNG VẬN TỐNG|vận tải đường biển
항공 운송|航空運送|HÀNG KHÔNG VẬN TỐNG|vận tải đường hàng không
운임|運賃|VẬN NHẪM|cước vận chuyển
배송|配送|PHỐI TỐNG|giao hàng (đến tay người nhận)
납기|納期|NẠP KỲ|thời hạn giao hàng
납품|納品|NẠP PHẨM|giao hàng (cho khách hàng/đối tác)
지연|遲延|TRÌ DIÊN|sự chậm trễ
항구|港口|CẢNG KHẨU|cảng, bến cảng
선박|船舶|THUYỀN BẠC|tàu thủy
창고|倉庫|THƯƠNG KHỐ|kho
재고|在庫|TẠI KHỐ|hàng tồn kho
포장|包裝|BAO TRANG|đóng gói; bao bì
박스|—|—|thùng, hộp carton
팔레트|—|—|pallet
중량|重量|TRỌNG LƯỢNG|trọng lượng
부피|—|—|thể tích
화물|貨物|HÓA VẬT|hàng hóa (vận chuyển)
원산지|原産地|NGUYÊN SẢN ĐỊA|xuất xứ, nơi sản xuất
원산지 증명서|原産地證明書|NGUYÊN SẢN ĐỊA CHỨNG MINH THƯ|giấy chứng nhận xuất xứ (C/O)
인보이스|—|—|hóa đơn thương mại (invoice)
상업 송장|商業送狀|THƯƠNG NGHIỆP TỐNG TRẠNG|hóa đơn thương mại (tên gọi chính thức)
패킹리스트|—|—|phiếu đóng gói (packing list)
보험|保險|BẢO HIỂM|bảo hiểm
제품|製品|CHẾ PHẨM|sản phẩm
상품|商品|THƯƠNG PHẨM|hàng hóa, mặt hàng
샘플|—|—|hàng mẫu
견본|見本|KIẾN BẢN|mẫu hàng
품질|品質|PHẨM CHẤT|chất lượng
공장|工場|CÔNG TRƯỜNG|nhà máy
생산|生産|SINH SẢN|sản xuất
검사|檢査|KIỂM TRA|kiểm tra
검품|檢品|KIỂM PHẨM|kiểm hàng
불량|不良|BẤT LƯƠNG|lỗi, kém chất lượng (hàng lỗi: 불량품)
클레임|—|—|khiếu nại (claim)
손상|損傷|TỔN THƯƠNG|hư hỏng
배상|賠償|BỒI THƯỜNG|bồi thường
시장 조사|市場調査|THỊ TRƯỜNG ĐIỀU TRA|nghiên cứu thị trường
무역 박람회|貿易博覽會|MẬU DỊCH BÁC LÃM HỘI|hội chợ thương mại`;

const KGRAMMAR = [
{lv:'TOPIK I', t:'이에요/예요 · 아니에요 (là / không phải là)', f:'N (có batchim) + 이에요 · N (không batchim) + 예요 · N + 이/가 아니에요',
 x:'Đuôi “là” lịch sự thân mật (해요체). Chọn dạng theo phụ âm cuối (batchim) của danh từ: 학생이에요, 의사예요. Phủ định “không phải là” dùng N + 이/가 아니에요 (학생이 아니에요, 의사가 아니에요). Dạng trang trọng: 입니다 / 이/가 아닙니다.',
 ex:[['저는 학생이에요.','jeoneun haksaengieyo','Tôi là học sinh.'],['이것은 커피예요.','igeoseun keopiyeyo','Đây là cà phê.'],['저는 의사가 아니에요.','jeoneun uisaga anieyo','Tôi không phải là bác sĩ.']],
 vn:'Tiếng Việt “là” đứng TRƯỚC danh từ; tiếng Hàn gắn 이에요/예요 vào SAU danh từ, ở cuối câu. Không nói “안 학생이에요” — phủ định danh từ luôn dùng 아니에요. Sau danh từ không batchim viết chuẩn là 예요 (không phải 에요), riêng 아니에요 thì viết 에요.'},
{lv:'TOPIK I', t:'은/는 và 이/가 (chủ đề và chủ ngữ)', f:'N (batchim) + 은 / N (không batchim) + 는 · N (batchim) + 이 / N (không batchim) + 가',
 x:'은/는 đánh dấu CHỦ ĐỀ: điều đang nói tới, thông tin đã biết, hoặc để đối chiếu (“còn… thì…”). 이/가 đánh dấu CHỦ NGỮ mang thông tin mới, trả lời câu hỏi “ai/cái gì”, và thường đi với 있다/없다, 좋다, 아프다, 필요하다… Dạng đặc biệt: 저 + 가 → 제가, 나 + 가 → 내가, 누구 + 가 → 누가.',
 ex:[['저는 베트남 사람이에요.','jeoneun beteunam saramieyo','Tôi là người Việt Nam.'],['누가 왔어요? — 민수 씨가 왔어요.','nuga wasseoyo? — minsu ssiga wasseoyo','Ai đến vậy? — Anh Minsu đến.'],['사과는 좋아해요. 그런데 바나나는 싫어해요.','sagwaneun joahaeyo. geureonde banananeun sireohaeyo','Táo thì tôi thích. Nhưng chuối thì tôi ghét.']],
 vn:'Tiếng Việt không có trợ từ nên người Việt hay dùng 는 cho mọi chủ ngữ. Mẹo: câu hỏi có 누가/뭐가/어디가 → trả lời bằng 이/가; khi so sánh, đối lập → 은/는. Nhớ 제가 (không nói 저가), và 제는 là SAI (phải là 저는).'},
{lv:'TOPIK I', t:'이/가 있어요 / 없어요 (có, ở / không có)', f:'N + 이/가 있어요 / 없어요 · (nơi chốn) + 에 + N + 이/가 있어요',
 x:'있다 vừa là “có” vừa là “ở”; 없다 là “không có / không ở”. Vật sở hữu hoặc vật tồn tại đi với 이/가. Nơi chốn tồn tại đi với 에 (không phải 에서).',
 ex:[['시간이 있어요?','sigani isseoyo?','Bạn có thời gian không?'],['저는 형이 없어요.','jeoneun hyeongi eopseoyo','Tôi không có anh trai.'],['화장실이 어디에 있어요?','hwajangsiri eodie isseoyo?','Nhà vệ sinh ở đâu ạ?']],
 vn:'Không nói “안 있어요” — phủ định của 있다 là 없다. Khi nói về người bề trên “ở” đâu, dùng kính ngữ 계시다 (선생님이 교실에 계세요); còn “có” (sở hữu) thì dùng 있으시다 (시간이 있으세요?).'},
{lv:'TOPIK I', t:'Hai hệ số đếm và lượng từ', f:'Số Hán Hàn: 일, 이, 삼… · Số thuần Hàn: 하나(한), 둘(두), 셋(세), 넷(네), 스물(스무) · Danh từ + số + lượng từ',
 x:'Số THUẦN HÀN dùng với: 개 (cái), 명/사람 (người), 분 (vị), 살 (tuổi), 시 (giờ), 시간 (tiếng), 권, 잔, 병, 장, 대, 마리, 번 (lần), 달 (tháng – đếm). Số HÁN HÀN dùng với: 분 (phút), 초, 원, 년, 월, 일 (ngày), 층, 번 (số thứ tự: 1번 버스), 개월, 인분, số điện thoại. Trước lượng từ, 하나/둘/셋/넷/스물 đổi thành 한/두/세/네/스무.',
 ex:[['사과 세 개 주세요.','sagwa se gae juseyo','Cho tôi ba quả táo.'],['지금 두 시 삼십 분이에요.','jigeum du si samsip bunieyo','Bây giờ là 2 giờ 30 phút.'],['이 가방은 오만 원이에요.','i gabangeun oman wonieyo','Cái túi này 50.000 won.']],
 vn:'Giờ dùng số thuần Hàn nhưng phút dùng số Hán Hàn: 두 시 삼십 분 (không nói “이 시”). Tiền đếm theo VẠN: 10.000 = 만 원 (không nói “일만 원”), 50.000 = 오만 원. Tháng 6 = 유월, tháng 10 = 시월. Trật tự “danh từ + số + lượng từ” (커피 두 잔) ngược với tiếng Việt “hai cốc cà phê”.'},
{lv:'TOPIK I', t:'-아요/어요 (đuôi hiện tại lịch sự)', f:'Gốc có nguyên âm ㅏ/ㅗ + 아요 · gốc khác + 어요 · 하다 → 해요',
 x:'Đuôi thân mật lịch sự (해요체), dùng nhiều nhất trong hội thoại; cùng một dạng cho câu kể, câu hỏi (lên giọng) và lời đề nghị. Bỏ 다, nhìn nguyên âm cuối của gốc. Rút gọn: 가+아요 → 가요, 오+아요 → 와요, 보+아요 → 봐요, 마시+어요 → 마셔요, 배우+어요 → 배워요, 서+어요 → 서요, 되+어요 → 돼요, 내+어요 → 내요.',
 ex:[['저는 매일 커피를 마셔요.','jeoneun maeil keopireul masyeoyo','Tôi uống cà phê mỗi ngày.'],['친구를 만나요.','chingureul mannayo','Tôi gặp bạn.'],['주말에 한국어를 공부해요.','jumare hangugeoreul gongbuhaeyo','Cuối tuần tôi học tiếng Hàn.']],
 vn:'Động từ luôn đứng CUỐI câu (Chủ ngữ – Tân ngữ – Động từ): “Tôi uống cà phê” → 저는 커피를 마셔요. Động từ không đổi theo ngôi (tôi/anh/họ đều 마셔요). Với người lạ và đồng nghiệp, tối thiểu phải dùng đuôi -요.'},
{lv:'TOPIK I', t:'을/를 (tân ngữ)', f:'N (batchim) + 을 · N (không batchim) + 를',
 x:'Đánh dấu tân ngữ trực tiếp của động từ (ăn cơm, xem phim). Trong văn nói hay được lược bỏ. Một số động từ đi với 을/를 khác cảm nhận của người Việt: 버스를 타다 (đi xe buýt), 친구를 만나다 (gặp bạn), 한국어를 배우다.',
 ex:[['저는 밥을 먹어요.','jeoneun babeul meogeoyo','Tôi ăn cơm.'],['영화를 봐요.','yeonghwareul bwayo','Tôi xem phim.'],['무엇을 좋아해요?','mueoseul joahaeyo?','Bạn thích cái gì?']],
 vn:'Bẫy: “thích” có hai cách. 좋아하다 (động từ) → 사과를 좋아해요; 좋다 (tính từ) → 사과가 좋아요. Tương tự 필요하다: 돈이 필요해요 (không dùng 을). Tính từ không bao giờ có tân ngữ 을/를.'},
{lv:'TOPIK I', t:'에 (nơi tồn tại · thời điểm · điểm đến)', f:'N + 에',
 x:'(1) Nơi đi đến với 가다/오다/다니다: 학교에 가요. (2) Nơi tồn tại với 있다/없다: 집에 있어요. (3) Thời điểm: 세 시에, 월요일에, 주말에. Không dùng 에 sau 오늘, 어제, 내일, 지금, 언제, 매일.',
 ex:[['내일 학교에 가요.','naeil hakgyoe gayo','Ngày mai tôi đến trường.'],['일곱 시에 일어나요.','ilgop sie ireonayo','Tôi dậy lúc 7 giờ.'],['고양이가 방에 있어요.','goyangiga bange isseoyo','Con mèo ở trong phòng.']],
 vn:'Tiếng Việt “ở/đến/lúc” đứng TRƯỚC danh từ; tiếng Hàn 에 gắn SAU. Lỗi hay gặp: 오늘에, 어제에, 내일에 — sai; chỉ nói 오늘, 어제, 내일.'},
{lv:'TOPIK I', t:'에서 (nơi diễn ra hành động · từ đâu)', f:'N (nơi chốn) + 에서',
 x:'에서 chỉ nơi HÀNH ĐỘNG diễn ra (도서관에서 공부해요) hoặc điểm xuất phát “từ” (베트남에서 왔어요). Đối lập với 에 (chỉ tồn tại / điểm đến).',
 ex:[['도서관에서 책을 읽어요.','doseogwaneseo chaegeul ilgeoyo','Tôi đọc sách ở thư viện.'],['저는 베트남에서 왔어요.','jeoneun beteunameseo wasseoyo','Tôi đến từ Việt Nam.'],['회사에서 일해요.','hoesaeseo ilhaeyo','Tôi làm việc ở công ty.']],
 vn:'Tiếng Việt dùng chung chữ “ở” cho cả 에 và 에서. Mẹo: động từ tồn tại/di chuyển (있다, 없다, 가다, 오다) → 에; động từ hành động (ăn, học, làm việc, gặp, mua) → 에서.'},
{lv:'TOPIK I', t:'도 (cũng) · 만 (chỉ)', f:'N + 도 · N + 만',
 x:'도 = “cũng”, 만 = “chỉ”. Chúng THAY THẾ 은/는, 이/가, 을/를 (không nói 저는도, 커피를도). Với các trợ từ khác thì gắn phía sau: 주말에도 (cuối tuần cũng), 친구에게만 (chỉ cho bạn).',
 ex:[['저도 학생이에요.','jeodo haksaengieyo','Tôi cũng là học sinh.'],['저는 물만 마셔요.','jeoneun mulman masyeoyo','Tôi chỉ uống nước.'],['주말에도 일해요.','jumaredo ilhaeyo','Cuối tuần tôi cũng làm việc.']],
 vn:'Tiếng Việt “cũng/chỉ” đứng trước động từ; tiếng Hàn gắn vào SAU danh từ được nhấn mạnh: 저도 커피를 마셔요 (tôi cũng uống) khác 저는 커피도 마셔요 (tôi uống cả cà phê nữa).'},
{lv:'TOPIK I', t:'하고 · 와/과 · (이)랑 (và, với)', f:'N + 하고 · N (không batchim) + 와 / N (batchim) + 과 · N (không batchim) + 랑 / N (batchim) + 이랑',
 x:'Nối hai danh từ (“và”) hoặc chỉ người cùng làm (“với”, hay đi kèm 같이/함께). 하고: văn nói trung tính; 와/과: văn viết, trang trọng; (이)랑: văn nói thân mật.',
 ex:[['빵하고 우유를 샀어요.','ppanghago uyureul sasseoyo','Tôi đã mua bánh mì và sữa.'],['친구랑 같이 영화를 봤어요.','chingurang gachi yeonghwareul bwasseoyo','Tôi đã xem phim cùng bạn.'],['책과 연필이 있어요.','chaekgwa yeonpiri isseoyo','Có sách và bút chì.']],
 vn:'와/과 chọn “ngược” so với nhiều trợ từ khác: KHÔNG batchim → 와 (친구와), CÓ batchim → 과 (책과). Không dùng 하고/와/과 để nối hai động từ hay hai câu — phải dùng -고.'},
{lv:'TOPIK I', t:'-았/었어요 (quá khứ)', f:'Gốc ㅏ/ㅗ + 았어요 · gốc khác + 었어요 · 하다 → 했어요 · N + 이었어요/였어요',
 x:'Thì quá khứ. Rút gọn giống -아요/어요: 가다 → 갔어요, 오다 → 왔어요, 보다 → 봤어요, 마시다 → 마셨어요, 배우다 → 배웠어요, 되다 → 됐어요. Danh từ: 학생이었어요 (batchim), 의사였어요 (không batchim).',
 ex:[['어제 친구를 만났어요.','eoje chingureul mannasseoyo','Hôm qua tôi đã gặp bạn.'],['주말에 뭐 했어요?','jumare mwo haesseoyo?','Cuối tuần bạn đã làm gì?'],['작년에 한국에 갔어요.','jangnyeone hanguge gasseoyo','Năm ngoái tôi đã đi Hàn Quốc.']],
 vn:'Tiếng Việt chỉ cần thêm “đã” hoặc từ chỉ thời gian; tiếng Hàn BẮT BUỘC chia đuôi. Đã có 어제 vẫn phải nói 어제 갔어요, không nói “어제 가요”.'},
{lv:'TOPIK I', t:'안 / -지 않아요 (không) · 못 / -지 못해요 (không thể)', f:'안 + V/A = V/A + 지 않아요 · 못 + V = V + 지 못해요',
 x:'안: phủ định thông thường (không muốn, không phải vậy). 못: không làm được vì năng lực hoặc hoàn cảnh; chỉ dùng với động từ. Với động từ dạng “danh từ + 하다”: đặt 안/못 ngay trước 하다 (공부 안 해요, 운동 못 해요).',
 ex:[['저는 고기를 안 먹어요.','jeoneun gogireul an meogeoyo','Tôi không ăn thịt.'],['오늘은 바빠서 못 가요.','oneureun bappaseo mot gayo','Hôm nay bận nên tôi không đi được.'],['이 음식은 맵지 않아요.','i eumsigeun maepji anayo','Món này không cay.']],
 vn:'Không nói “안 공부해요” mà nói 공부 안 해요. Ba từ có dạng phủ định riêng, không dùng 안: 있다 → 없다, 알다 → 모르다, 이다 → 아니다. 않아요 đọc là [아나요] (ㅎ câm).'},
{lv:'TOPIK I', t:'-고 싶어요 (muốn)', f:'V + 고 싶어요 (tôi muốn / bạn muốn?) · V + 고 싶어 해요 (người khác muốn)',
 x:'Diễn tả mong muốn. Nói về mình (và hỏi người nghe) dùng -고 싶어요; nói về người thứ ba dùng -고 싶어 해요. Quá khứ: -고 싶었어요.',
 ex:[['한국에 가고 싶어요.','hanguge gago sipeoyo','Tôi muốn đi Hàn Quốc.'],['뭐 먹고 싶어요?','mwo meokgo sipeoyo?','Bạn muốn ăn gì?'],['동생은 가수가 되고 싶어 해요.','dongsaengeun gasuga doego sipeo haeyo','Em tôi muốn trở thành ca sĩ.']],
 vn:'Chỉ gắn vào ĐỘNG TỪ, không gắn thẳng vào danh từ: “muốn cà phê” → 커피를 마시고 싶어요 (không nói “커피 싶어요”). Muốn có một vật: N이/가 갖고 싶어요.'},
{lv:'TOPIK I', t:'-(으)세요 (hãy…, mời…) · -지 마세요', f:'V (batchim) + 으세요 · V (không batchim / gốc ㄹ bỏ ㄹ) + 세요 · V + 지 마세요 (đừng)',
 x:'Lời yêu cầu, mời lịch sự “hãy…, xin mời…”. Đây cũng là dạng kính ngữ hiện tại (선생님이 가세요 = thầy đi). Gốc ㄹ bỏ ㄹ: 만들다 → 만드세요, 살다 → 사세요. Động từ đặc biệt: 먹다/마시다 → 드세요, 자다 → 주무세요, 있다 (ở) → 계세요.',
 ex:[['여기 앉으세요.','yeogi anjeuseyo','Mời anh/chị ngồi đây.'],['맛있게 드세요.','masitge deuseyo','Chúc ngon miệng (mời dùng bữa).'],['여기에서 사진을 찍지 마세요.','yeogieseo sajineul jjikji maseyo','Xin đừng chụp ảnh ở đây.']],
 vn:'“Hãy/xin” tiếng Việt đứng đầu câu, tiếng Hàn chia ở cuối động từ. Với người lớn tuổi hoặc cấp trên nên dùng 드세요 thay cho 먹으세요. “Đừng” là -지 마세요, không phải 안 -(으)세요.'},
{lv:'TOPIK I', t:'-(으)ㄹ 거예요 (sẽ / chắc là)', f:'V/A (batchim) + 을 거예요 · V/A (không batchim) + ㄹ 거예요 · gốc ㄹ + 거예요',
 x:'(1) Kế hoạch, dự định trong tương lai (ngôi 1, hỏi ngôi 2). (2) Phỏng đoán (ngôi 3, thời tiết…): “chắc là…”. Gốc ㄹ giữ nguyên: 살다 → 살 거예요. Bất quy tắc: 듣다 → 들을 거예요, 덥다 → 더울 거예요.',
 ex:[['내일 부산에 갈 거예요.','naeil busane gal geoyeyo','Ngày mai tôi sẽ đi Busan.'],['주말에 집에서 쉴 거예요.','jumare jibeseo swil geoyeyo','Cuối tuần tôi sẽ nghỉ ở nhà.'],['내일은 비가 올 거예요.','naeireun biga ol geoyeyo','Ngày mai chắc trời sẽ mưa.']],
 vn:'거예요 thực tế đọc là [꺼예요] (căng âm sau ㄹ). Chọn 을/ㄹ theo batchim: 먹을 거예요, 볼 거예요. Tiếng Việt “sẽ” đứng trước động từ; tiếng Hàn chia vào cuối.'},
{lv:'TOPIK I', t:'부터 … 까지 · 에서 … 까지 (từ… đến…)', f:'Thời gian + 부터 … 까지 · Nơi chốn + 에서 … 까지',
 x:'부터~까지: từ… đến… (thời gian, thứ tự). 에서~까지: từ… đến… (địa điểm, khoảng cách). 까지 dùng riêng còn có nghĩa “trước (hạn), cho đến”: 금요일까지 보내 주세요.',
 ex:[['아홉 시부터 여섯 시까지 일해요.','ahop sibuteo yeoseot sikkaji ilhaeyo','Tôi làm việc từ 9 giờ đến 6 giờ.'],['집에서 회사까지 멀어요.','jibeseo hoesakkaji meoreoyo','Từ nhà đến công ty xa.'],['금요일까지 보고서를 보내 주세요.','geumyoilkkaji bogoseoreul bonae juseyo','Hãy gửi báo cáo trước (hạn) thứ Sáu.']],
 vn:'Người Việt hay dùng 부터 cho địa điểm vì cùng dịch là “từ”: “từ Hà Nội đến Seoul” → 하노이에서 서울까지. Nhớ 까지 vừa là “đến” vừa là “hạn chót”.'},
{lv:'TOPIK I', t:'-고 (và, rồi)', f:'V/A + 고 · N + 이고/고',
 x:'Nối hai mệnh đề: liệt kê (“và”) hoặc trình tự thời gian (“rồi”). Thì quá khứ thường chỉ chia ở động từ cuối câu (어제 밥을 먹고 잤어요). Danh từ: 학생이고, 의사고.',
 ex:[['이 식당은 싸고 맛있어요.','i sikdangeun ssago masisseoyo','Quán này rẻ và ngon.'],['저녁을 먹고 텔레비전을 봐요.','jeonyeogeul meokgo tellebijeoneul bwayo','Tôi ăn tối rồi xem tivi.'],['저는 회사원이고 동생은 학생이에요.','jeoneun hoesawonigo dongsaengeun haksaengieyo','Tôi là nhân viên công ty, còn em tôi là học sinh.']],
 vn:'“Và” giữa hai danh từ dùng 하고/와/과; giữa hai động từ, tính từ hoặc hai câu phải dùng -고. Nói “싸요. 그리고 맛있어요” không sai nhưng gộp thành 싸고 맛있어요 tự nhiên hơn.'},
{lv:'TOPIK I', t:'-지만 (nhưng)', f:'V/A + 지만 · N + 이지만/지만 · quá khứ: -았/었지만',
 x:'Nối hai vế đối lập. Có thể chia quá khứ ở vế trước (갔지만, 전화했지만). Gắn thẳng vào gốc, không biến đổi bất quy tắc (어렵지만, 듣지만).',
 ex:[['한국어는 어렵지만 재미있어요.','hangugeoneun eoryeopjiman jaemiisseoyo','Tiếng Hàn khó nhưng thú vị.'],['비싸지만 사고 싶어요.','bissajiman sago sipeoyo','Đắt nhưng tôi muốn mua.'],['어제 전화했지만 친구가 안 받았어요.','eoje jeonhwahaetjiman chinguga an badasseoyo','Hôm qua tôi đã gọi nhưng bạn không nghe máy.']],
 vn:'Nghĩa giống 하지만/그렇지만 nhưng gắn thẳng vào động từ nên gọn hơn. Khác tiếng Việt, “nhưng” nằm ở cuối vế thứ nhất chứ không ở đầu vế thứ hai.'},
{lv:'TOPIK I', t:'에게 / 한테 / 께 (cho, tới ai)', f:'N (người, động vật) + 에게 (viết, trang trọng) / 한테 (nói) / 께 (kính ngữ) · “từ ai”: 에게서 / 한테서',
 x:'Chỉ người nhận hành động với 주다, 보내다, 전화하다, 말하다, 가르치다, 물어보다… Với đồ vật, tổ chức, nơi chốn dùng 에 (회사에 전화해요). “Nhận từ ai” dùng 에게서/한테서 (hoặc 께 với người bề trên).',
 ex:[['친구에게 선물을 줬어요.','chinguege seonmureul jwosseoyo','Tôi đã tặng quà cho bạn.'],['동생한테 전화할 거예요.','dongsaenghante jeonhwahal geoyeyo','Tôi sẽ gọi điện cho em.'],['할머니께 편지를 드렸어요.','halmeonikke pyeonjireul deuryeosseoyo','Tôi đã gửi thư cho bà.']],
 vn:'Người Việt hay dùng 에 cho người: “gọi cho bạn” phải là 친구에게/한테 전화해요 (không phải 친구에). Với người bề trên dùng 께 và 드리다 thay cho 주다.'},
{lv:'TOPIK I', t:'-아/어 주세요 (làm ơn làm giúp)', f:'V + 아/어 주세요 · (tôi làm giúp người trên) V + 아/어 드릴게요',
 x:'Nhờ người khác làm gì CHO MÌNH, lịch sự và mềm hơn -(으)세요. Chia theo quy tắc 아/어: 가 주세요, 기다려 주세요, 도와주세요, 말해 주세요. Thêm 좀 cho mềm hơn: 좀 도와주세요.',
 ex:[['천천히 말해 주세요.','cheoncheonhi malhae juseyo','Xin hãy nói chậm lại.'],['사진 좀 찍어 주세요.','sajin jom jjigeo juseyo','Làm ơn chụp ảnh giúp tôi.'],['이 주소로 가 주세요.','i jusoro ga juseyo','Làm ơn đi đến địa chỉ này (nói với taxi).']],
 vn:'Phân biệt: N + 주세요 = “cho tôi (vật)” (물 주세요); V + 아/어 주세요 = “làm giúp tôi (việc)”. Lỗi hay gặp: quên chia 아/어 (“말하 주세요” là sai → 말해 주세요).'},
{lv:'TOPIK I', t:'-(으)러 가다/오다 (đi để làm gì)', f:'V (batchim) + 으러 · V (không batchim hoặc gốc ㄹ) + 러 + 가다/오다/다니다',
 x:'Đi / đến đâu đó ĐỂ làm gì. Vế sau chỉ dùng động từ di chuyển (가다, 오다, 다니다, 나가다…). Gốc ㄹ chỉ thêm 러: 놀다 → 놀러, 만들다 → 만들러.',
 ex:[['밥 먹으러 가요.','bap meogeureo gayo','Tôi đi ăn cơm.'],['한국어를 배우러 한국에 왔어요.','hangugeoreul baeureo hanguge wasseoyo','Tôi đến Hàn Quốc để học tiếng Hàn.'],['주말에 친구 집에 놀러 갈 거예요.','jumare chingu jibe nolleo gal geoyeyo','Cuối tuần tôi sẽ đến nhà bạn chơi.']],
 vn:'Trật tự ngược tiếng Việt: “đi Hàn Quốc để học” → 배우러 한국에 가요 (mục đích đứng trước). Không dùng với động từ không phải di chuyển.'},
{lv:'TOPIK I', t:'-(으)ㄹ까요? (…nhé?) · -(으)ㅂ시다 (hãy cùng…)', f:'V (batchim) + 을까요 / (không batchim, gốc ㄹ) + ㄹ까요 · V (batchim) + 읍시다 / (không batchim) + ㅂ시다',
 x:'-(으)ㄹ까요?: rủ rê, hỏi ý người nghe (같이 갈까요?), đề nghị làm giúp (제가 도와줄까요?), hoặc tự hỏi, phỏng đoán (내일 비가 올까요?). -(으)ㅂ시다: “chúng ta hãy…”, hơi cứng, dùng với người ngang hàng hoặc dưới. Gốc ㄹ: 열다 → 열까요, 만들다 → 만듭시다.',
 ex:[['같이 점심 먹을까요?','gachi jeomsim meogeulkkayo?','Mình cùng ăn trưa nhé?'],['네, 좋아요. 같이 갑시다.','ne, joayo. gachi gapsida','Vâng, được đấy. Cùng đi nào.'],['창문을 열까요?','changmuneul yeolkkayo?','Tôi mở cửa sổ nhé?']],
 vn:'-(으)ㅂ시다 nghe như hô hào tập thể — nói với sếp hoặc người lớn tuổi là thiếu lịch sự. An toàn nhất là dùng -(으)ㄹ까요? hoặc -아요/어요 (같이 가요).'},
{lv:'TOPIK I', t:'-고 있다 (đang)', f:'V + 고 있어요 · kính ngữ: V + 고 계세요 · quá khứ: V + 고 있었어요',
 x:'Hành động đang diễn ra ngay lúc nói, hoặc đang tiếp diễn trong một giai đoạn (요즘 한국어를 배우고 있어요).',
 ex:[['지금 뭐 하고 있어요?','jigeum mwo hago isseoyo?','Bây giờ bạn đang làm gì?'],['요즘 한국어를 배우고 있어요.','yojeum hangugeoreul baeugo isseoyo','Dạo này tôi đang học tiếng Hàn.'],['아버지는 신문을 읽고 계세요.','abeojineun sinmuneul ilgo gyeseyo','Bố tôi đang đọc báo.']],
 vn:'Không dùng -고 있다 với tính từ (không nói “바쁘고 있어요”). Tiếng Hàn cũng hay dùng hiện tại -아요/어요 cho việc đang làm; -고 있다 dùng khi muốn nhấn mạnh “đang”.'},
{lv:'TOPIK I', t:'보다 (더) · 제일 (so sánh hơn, nhất)', f:'N1이/가 N2보다 (더) A · N + 이/가 제일/가장 A · (phạm vi) 중에서',
 x:'So sánh hơn: 보다 gắn SAU đối tượng bị so sánh (“hơn N2”); 더 có thể lược bỏ. So sánh nhất: 제일 (văn nói), 가장 (văn viết); phạm vi dùng 중에서 (trong số).',
 ex:[['오늘이 어제보다 더 추워요.','oneuri eojeboda deo chuwoyo','Hôm nay lạnh hơn hôm qua.'],['지하철이 버스보다 빨라요.','jihacheori beoseuboda ppallayo','Tàu điện ngầm nhanh hơn xe buýt.'],['과일 중에서 딸기를 제일 좋아해요.','gwail jungeseo ttalgireul jeil joahaeyo','Trong các loại quả, tôi thích dâu tây nhất.']],
 vn:'Trật tự ngược tiếng Việt: “A nhanh hơn B” → A가 B보다 빨라요 — 보다 gắn sau B, tính từ đứng cuối. Đừng dịch “hơn” thành 더 rồi đặt sau tính từ.'},
{lv:'TOPIK I', t:'-(으)ㄹ 수 있다/없다 (có thể / không thể)', f:'V (batchim) + 을 수 있어요/없어요 · V (không batchim, gốc ㄹ) + ㄹ 수 있어요/없어요',
 x:'Khả năng, hoặc sự cho phép / tính khả thi. Gốc ㄹ: 만들다 → 만들 수 있어요. Bất quy tắc: 걷다 → 걸을 수 있어요, 듣다 → 들을 수 있어요.',
 ex:[['저는 한국어를 할 수 있어요.','jeoneun hangugeoreul hal su isseoyo','Tôi có thể nói tiếng Hàn.'],['여기에서 담배를 피울 수 없어요.','yeogieseo dambaereul piul su eopseoyo','Không được hút thuốc ở đây.'],['카드로 계산할 수 있어요?','kadeuro gyesanhal su isseoyo?','Tôi có thể thanh toán bằng thẻ không?']],
 vn:'Viết cách: 할 수 있어요 (3 từ). Khi nói về kỹ năng học được (bơi, lái xe, nấu ăn…), người Hàn cũng hay dùng -(으)ㄹ 줄 알다/모르다 (“biết cách”).'},
{lv:'TOPIK I', t:'-아서/어서 (vì… nên · rồi)', f:'V/A + 아서/어서 (하다 → 해서) · N + 이라서/라서',
 x:'(1) Lý do – kết quả: 비가 와서 늦었어요. (2) Trình tự gắn liền: làm A rồi làm B trên cơ sở A (cùng nơi, cùng đối tượng): 시장에 가서 과일을 샀어요, 친구를 만나서 영화를 봤어요. Luôn KHÔNG chia quá khứ trước -아서/어서. Với nghĩa lý do, vế sau không dùng mệnh lệnh hay rủ rê.',
 ex:[['배가 아파서 병원에 갔어요.','baega apaseo byeongwone gasseoyo','Vì đau bụng nên tôi đã đi bệnh viện.'],['늦어서 죄송합니다.','neujeoseo joesonghamnida','Xin lỗi vì đã đến muộn.'],['시장에 가서 과일을 샀어요.','sijange gaseo gwaireul sasseoyo','Tôi đi chợ rồi mua hoa quả (ở đó).']],
 vn:'Bẫy lớn: “늦었어서” là SAI → 늦어서 (thì quá khứ chỉ chia ở cuối câu). Không nói “비가 와서 우산을 가져가세요” — với câu mệnh lệnh/rủ rê phải dùng -(으)니까. Xin lỗi, cảm ơn thì dùng -아서/어서.'},
{lv:'TOPIK I', t:'-(으)니까 (vì… nên — dùng được với mệnh lệnh)', f:'V/A (batchim) + 으니까 · V/A (không batchim, gốc ㄹ bỏ ㄹ) + 니까 · N + (이)니까',
 x:'Nêu lý do (thường mang tính chủ quan, giải thích cho người nghe); vế sau DÙNG ĐƯỢC mệnh lệnh, rủ rê (-(으)세요, -(으)ㅂ시다, -(으)ㄹ까요). Có thể chia quá khứ: 비가 왔으니까. Gốc ㄹ: 멀다 → 머니까.',
 ex:[['비가 오니까 우산을 가져가세요.','biga onikka usaneul gajyeogaseyo','Trời mưa nên hãy mang ô theo.'],['시간이 없으니까 택시를 탑시다.','sigani eopseunikka taeksireul tapsida','Không có thời gian nên chúng ta đi taxi đi.'],['오늘은 바쁘니까 내일 만나요.','oneureun bappeunikka naeil mannayo','Hôm nay tôi bận nên mai gặp nhé.']],
 vn:'Không dùng -(으)니까 trong lời xin lỗi, cảm ơn (늦었으니까 죄송합니다 là sai) — dùng -아서/어서. Quy tắc nhớ: sau là mệnh lệnh/rủ rê → -(으)니까.'},
{lv:'TOPIK I', t:'-아/어야 하다 (phải)', f:'V/A + 아야/어야 해요 (하다 → 해야 해요) · = -아/어야 돼요',
 x:'Nghĩa vụ, sự cần thiết: “phải…”. Trong văn nói -아/어야 돼요 rất phổ biến. “Không cần phải” dùng -지 않아도 돼요 hoặc 안 -아/어도 돼요.',
 ex:[['내일 일찍 일어나야 해요.','naeil iljjik ireonaya haeyo','Ngày mai tôi phải dậy sớm.'],['비자를 받아야 돼요.','bijareul badaya dwaeyo','Tôi phải xin được visa.'],['오늘까지 보고서를 끝내야 해요.','oneulkkaji bogoseoreul kkeunnaeya haeyo','Tôi phải hoàn thành báo cáo trong hôm nay.']],
 vn:'Chữ “phải” tiếng Việt đứng trước động từ, tiếng Hàn đứng SAU. Lỗi hay gặp: “하야 해요” → đúng là 해야 해요.'},
{lv:'TOPIK I', t:'-(으)면 (nếu, khi)', f:'V/A (batchim) + 으면 · V/A (không batchim, gốc ㄹ) + 면 · N + (이)면',
 x:'Điều kiện, giả định: “nếu/khi… thì…”. Gốc ㄹ chỉ thêm 면: 알다 → 알면. Bất quy tắc: 듣다 → 들으면, 덥다 → 더우면, 모르다 → 모르면.',
 ex:[['시간이 있으면 같이 가요.','sigani isseumyeon gachi gayo','Nếu có thời gian thì đi cùng nhé.'],['돈이 많으면 여행하고 싶어요.','doni maneumyeon yeohaenghago sipeoyo','Nếu có nhiều tiền, tôi muốn đi du lịch.'],['모르면 물어보세요.','moreumyeon mureoboseyo','Nếu không biết thì hãy hỏi.']],
 vn:'“Nếu” tiếng Việt đứng đầu câu; tiếng Hàn gắn -(으)면 vào CUỐI vế điều kiện. Có thể thêm 만약 ở đầu câu cho rõ: 만약 비가 오면….'},
{lv:'TOPIK I', t:'-아/어 보다 (thử · đã từng)', f:'V + 아/어 보세요 (hãy thử) · V + 아/어 봤어요 (đã từng thử)',
 x:'Làm thử việc gì. Ở quá khứ (-아/어 봤어요) mang nghĩa “đã từng làm (trải nghiệm)”. Kinh nghiệm cũng có thể nói bằng -(으)ㄴ 적이 있다 (TOPIK II).',
 ex:[['이 옷을 입어 보세요.','i oseul ibeo boseyo','Hãy mặc thử cái áo này.'],['김치를 먹어 봤어요?','gimchireul meogeo bwasseoyo?','Bạn đã từng ăn kim chi chưa?'],['한국에 가 봤어요.','hanguge ga bwasseoyo','Tôi đã từng đến Hàn Quốc.']],
 vn:'Tiếng Việt “thử” đứng trước động từ; tiếng Hàn dùng động từ phụ 보다 phía sau. 가 봤어요 (đã từng đi) khác 갔어요 (đã đi — một lần cụ thể).'},
{lv:'TOPIK I', t:'-기 전에 (trước khi) · -(으)ㄴ 후에 (sau khi)', f:'V + 기 전에 · V (batchim) + 은 후에 / (không batchim, gốc ㄹ bỏ ㄹ) + ㄴ 후에 · N + 전에 / 후에',
 x:'Trình tự thời gian. Thì chỉ chia ở cuối câu. -(으)ㄴ 후에 = -(으)ㄴ 다음에 = -고 나서 (gần nghĩa). Gốc ㄹ: 만들다 → 만든 후에.',
 ex:[['자기 전에 샤워를 해요.','jagi jeone syaworeul haeyo','Tôi tắm trước khi đi ngủ.'],['밥을 먹은 후에 약을 드세요.','babeul meogeun hue yageul deuseyo','Hãy uống thuốc sau khi ăn.'],['회의 전에 자료를 확인해 주세요.','hoeui jeone jaryoreul hwaginhae juseyo','Trước cuộc họp, xin hãy kiểm tra tài liệu.']],
 vn:'Trật tự ngược: “trước khi ngủ” → 자기 전에 (động từ + 전에). Không chia quá khứ trước 기 전에 / 은 후에 (không nói “먹었은 후에”).'},
{lv:'TOPIK I', t:'Định ngữ -(으)ㄴ / -는 / -(으)ㄹ', f:'V hiện tại + 는 · V quá khứ + (으)ㄴ · V tương lai + (으)ㄹ · A + (으)ㄴ · 있다/없다 + 는 · N + 인',
 x:'Biến động từ, tính từ thành định ngữ đứng TRƯỚC danh từ. Tính từ có 있다/없다 dùng 는 (재미있는 영화, 맛있는 음식). Gốc ㄹ bỏ ㄹ trước ㄴ: 살다 → 사는 곳, 길다 → 긴 머리, 만들다 → 만든 케이크. Bất quy tắc ㅂ: 맵다 → 매운, 춥다 → 추운.',
 ex:[['저는 매운 음식을 좋아해요.','jeoneun maeun eumsigeul joahaeyo','Tôi thích đồ ăn cay.'],['어제 본 영화가 재미있었어요.','eoje bon yeonghwaga jaemiisseosseoyo','Bộ phim tôi xem hôm qua hay lắm.'],['주말에 만날 사람이 있어요.','jumare mannal sarami isseoyo','Cuối tuần tôi có hẹn gặp một người.']],
 vn:'Ngược hoàn toàn tiếng Việt: “món ăn cay” → 매운 음식; “người mà tôi gặp hôm qua” → 어제 만난 사람. Thì nằm ở đuôi định ngữ: 먹는 (đang/thường), 먹은 (đã), 먹을 (sẽ).'},
{lv:'TOPIK I', t:'Kính ngữ -(으)시- · 께서 · động từ và danh từ kính ngữ', f:'V/A + (으)시 → (으)세요 · quá khứ (으)셨어요 · trang trọng (으)십니다 · 께서(는) thay 이/가 (은/는) · 께 thay 에게',
 x:'Tôn trọng CHỦ NGỮ là người bề trên (ông bà, bố mẹ, thầy cô, sếp, khách hàng). Động từ đặc biệt: 먹다/마시다 → 드시다, 자다 → 주무시다, 있다 (ở) → 계시다, 말하다 → 말씀하시다. Khi MÌNH làm gì cho người trên: 주다 → 드리다, 묻다 → 여쭙다, 만나다 → 뵙다. Danh từ: 집 → 댁, 나이 → 연세, 이름 → 성함, 밥 → 진지, 사람 → 분, 말 → 말씀.',
 ex:[['할아버지께서 주무세요.','harabeojikkeseo jumuseyo','Ông đang ngủ.'],['사장님께서는 지금 회의실에 계십니다.','sajangnimkkeseoneun jigeum hoeuisire gyesimnida','Giám đốc hiện đang ở phòng họp.'],['어머니, 저녁 드셨어요?','eomeoni, jeonyeok deusyeosseoyo?','Mẹ ơi, mẹ đã ăn tối chưa ạ?']],
 vn:'Tiếng Việt thể hiện tôn trọng bằng đại từ (ông, bà, anh, chị) và “ạ”; tiếng Hàn chia vào động từ. KHÔNG dùng kính ngữ cho chính mình (không nói 제가 드세요, 저는 김민수이세요). Với người lạ, đồng nghiệp tối thiểu dùng -아요/어요; tránh 반말 (nói trống không).'},
{lv:'TOPIK I', t:'Bất quy tắc ㅂ · ㄷ · ㅡ · 르', f:'ㅂ → 우 (덥다 → 더워요) · ㄷ → ㄹ (듣다 → 들어요) · rơi ㅡ (바쁘다 → 바빠요) · 르 → ㄹㄹ (모르다 → 몰라요)',
 x:'Chỉ biến đổi khi gặp đuôi bắt đầu bằng NGUYÊN ÂM (-아요/어요, -(으)면, -(으)ㄴ…); gặp phụ âm thì giữ nguyên (덥지만, 듣고). ㅂ: 춥다 → 추워요, 쉽다 → 쉬워요, 맵다 → 매워요 (riêng 돕다, 곱다 → 도와요, 고와요). ㄷ: 듣다, 걷다, 묻다 (hỏi) → 들어요, 걸어요, 물어요. ㅡ: 쓰다 → 써요, 크다 → 커요, 아프다 → 아파요, 바쁘다 → 바빠요 (âm tiết trước là ㅏ/ㅗ thì dùng 아). 르: 모르다 → 몰라요, 부르다 → 불러요, 빠르다 → 빨라요, 다르다 → 달라요.',
 ex:[['오늘은 날씨가 너무 더워요.','oneureun nalssiga neomu deowoyo','Hôm nay trời nóng quá.'],['저는 음악을 자주 들어요.','jeoneun eumageul jaju deureoyo','Tôi hay nghe nhạc.'],['저는 그 사람을 몰라요.','jeoneun geu sarameul mollayo','Tôi không biết người đó.']],
 vn:'Học thuộc theo nhóm vì các từ này rất thường gặp. Bẫy: nhiều từ trông giống nhưng KHÔNG bất quy tắc: 입다 → 입어요, 좁다 → 좁아요, 받다 → 받아요, 닫다 → 닫아요, 묻다 (chôn) → 묻어요.'}
];

const KGRAM_NEXT = [
['TOPIK II','-는데 / -(으)ㄴ데: nêu bối cảnh, dẫn dắt hoặc đối lập nhẹ (비가 오는데 우산이 없어요)'],
['TOPIK II','-(으)ㄴ/는/(으)ㄹ 것 같다: phỏng đoán “hình như, có vẻ”, cũng dùng để nói giảm nói tránh'],
['TOPIK II','-게 되다: “trở nên, được/phải (do hoàn cảnh đưa đến)” (한국에서 일하게 됐어요)'],
['TOPIK II','-도록: “để, sao cho; đến tận” (늦지 않도록 일찍 출발하세요)'],
['TOPIK II','Câu gián tiếp: -다고/냐고/자고/(으)라고 하다 và dạng rút gọn -대요, -재요'],
['TOPIK II','Bị động (-이/히/리/기-, -아/어지다) và sai khiến (-이/히/리/기/우/구/추-, -게 하다)'],
['TOPIK II','-더라고요: kể lại điều chính mình đã trực tiếp thấy, cảm nhận'],
['TOPIK II','-(으)ㄹ 텐데: phỏng đoán kèm lo lắng, tiếc nuối hoặc gợi ý'],
['TOPIK II','Văn viết -ㄴ다/는다/다 (bắt buộc cho câu 53–54 phần Viết)'],
['TOPIK II','-(으)ㄴ 적이 있다/없다: đã từng / chưa từng'],
['TOPIK II','-기 때문에 / N 때문에: vì (khách quan, dùng nhiều trong văn viết)'],
['TOPIK I–II','-아/어도 되다 (được phép) · -(으)면 안 되다 (không được)'],
['TOPIK II','-(으)ㄹ수록 (càng… càng…) · -(으)ㄹ 뿐만 아니라 (không những… mà còn…)'],
['TOPIK II','-던 / -았/었던: hồi tưởng trong định ngữ'],
['TOPIK II','-(으)ㄴ/는 편이다 (thuộc loại, khá là…) · -(으)ㄹ 만하다 (đáng để…)'],
['TOPIK II','Kính ngữ công sở: -(으)시겠습니까, -아/어 드리겠습니다, 여쭙다, 뵙다, 말씀드리다']
];

const KORDER = [
{w:['저는','베트남','사람이에요'], alt:[], vi:'Tôi là người Việt Nam.'},
{w:['이것은','제','책이에요'], alt:[], vi:'Đây là sách của tôi.'},
{w:['제','이름은','마이예요'], alt:[], vi:'Tên tôi là Mai.'},
{w:['저는','의사가','아니에요'], alt:[], vi:'Tôi không phải là bác sĩ.'},
{w:['교실에','학생이','많이','있어요'], alt:['학생이 교실에 많이 있어요'], vi:'Trong lớp có nhiều học sinh.'},
{w:['저는','오늘','시간이','없어요'], alt:['오늘 저는 시간이 없어요'], vi:'Hôm nay tôi không có thời gian.'},
{w:['사과','세','개','주세요'], alt:[], vi:'Cho tôi ba quả táo.'},
{w:['커피','두','잔','주세요'], alt:[], vi:'Cho tôi hai cốc cà phê.'},
{w:['우리','회사에는','직원이','오십','명','있어요'], alt:[], vi:'Công ty chúng tôi có 50 nhân viên.'},
{w:['저는','매일','커피를','마셔요'], alt:['매일 저는 커피를 마셔요'], vi:'Tôi uống cà phê mỗi ngày.'},
{w:['친구가','도서관에서','책을','읽어요'], alt:['도서관에서 친구가 책을 읽어요'], vi:'Bạn tôi đọc sách ở thư viện.'},
{w:['내일','학교에','가요'], alt:['학교에 내일 가요'], vi:'Ngày mai tôi đến trường.'},
{w:['저는','베트남에서','왔어요'], alt:[], vi:'Tôi đến từ Việt Nam.'},
{w:['주말에','회사에서','일해요'], alt:['회사에서 주말에 일해요'], vi:'Cuối tuần tôi làm việc ở công ty.'},
{w:['저도','한국어를','공부해요'], alt:[], vi:'Tôi cũng học tiếng Hàn.'},
{w:['저는','물만','마셔요'], alt:[], vi:'Tôi chỉ uống nước.'},
{w:['빵하고','우유를','샀어요'], alt:[], vi:'Tôi đã mua bánh mì và sữa.'},
{w:['친구랑','같이','영화를','봤어요'], alt:['영화를 친구랑 같이 봤어요'], vi:'Tôi đã xem phim cùng bạn.'},
{w:['어제','친구를','만났어요'], alt:['친구를 어제 만났어요'], vi:'Hôm qua tôi đã gặp bạn.'},
{w:['주말에','뭐','했어요'], alt:[], vi:'Cuối tuần bạn đã làm gì?'},
{w:['저는','고기를','안','먹어요'], alt:[], vi:'Tôi không ăn thịt.'},
{w:['오늘은','바빠서','못','가요'], alt:[], vi:'Hôm nay bận nên tôi không đi được.'},
{w:['이','음식은','맵지','않아요'], alt:[], vi:'Món này không cay.'},
{w:['저는','한국에','가고','싶어요'], alt:[], vi:'Tôi muốn đi Hàn Quốc.'},
{w:['여기에','이름을','써','주세요'], alt:['이름을 여기에 써 주세요'], vi:'Xin hãy viết tên vào đây.'},
{w:['내일','부산에','갈','거예요'], alt:['부산에 내일 갈 거예요'], vi:'Ngày mai tôi sẽ đi Busan.'},
{w:['내일은','비가','올','거예요'], alt:[], vi:'Ngày mai chắc trời sẽ mưa.'},
{w:['아홉','시부터','여섯','시까지','일해요'], alt:[], vi:'Tôi làm việc từ 9 giờ đến 6 giờ.'},
{w:['집에서','회사까지','멀어요'], alt:[], vi:'Từ nhà đến công ty xa.'},
{w:['이','식당은','싸고','맛있어요'], alt:[], vi:'Quán này rẻ và ngon.'},
{w:['저녁을','먹고','텔레비전을','봐요'], alt:[], vi:'Tôi ăn tối rồi xem tivi.'},
{w:['한국어는','어렵지만','재미있어요'], alt:[], vi:'Tiếng Hàn khó nhưng thú vị.'},
{w:['친구에게','선물을','줬어요'], alt:['선물을 친구에게 줬어요'], vi:'Tôi đã tặng quà cho bạn.'},
{w:['할머니께','편지를','드렸어요'], alt:['편지를 할머니께 드렸어요'], vi:'Tôi đã gửi thư cho bà.'},
{w:['천천히','말해','주세요'], alt:[], vi:'Xin hãy nói chậm lại.'},
{w:['사진','좀','찍어','주세요'], alt:[], vi:'Làm ơn chụp ảnh giúp tôi.'},
{w:['밥','먹으러','식당에','가요'], alt:['식당에 밥 먹으러 가요'], vi:'Tôi đến quán ăn để ăn cơm.'},
{w:['한국어를','배우러','한국에','왔어요'], alt:['한국에 한국어를 배우러 왔어요'], vi:'Tôi đến Hàn Quốc để học tiếng Hàn.'},
{w:['같이','점심','먹을까요'], alt:[], vi:'Mình cùng ăn trưa nhé?'},
{w:['지금','뭐','하고','있어요'], alt:[], vi:'Bây giờ bạn đang làm gì?'},
{w:['요즘','한국어를','배우고','있어요'], alt:[], vi:'Dạo này tôi đang học tiếng Hàn.'},
{w:['오늘이','어제보다','더','추워요'], alt:['어제보다 오늘이 더 추워요'], vi:'Hôm nay lạnh hơn hôm qua.'},
{w:['지하철이','버스보다','빨라요'], alt:['버스보다 지하철이 빨라요'], vi:'Tàu điện ngầm nhanh hơn xe buýt.'},
{w:['과일','중에서','딸기를','제일','좋아해요'], alt:[], vi:'Trong các loại quả, tôi thích dâu tây nhất.'},
{w:['저는','한국어를','할','수','있어요'], alt:[], vi:'Tôi có thể nói tiếng Hàn.'},
{w:['카드로','계산할','수','있어요'], alt:[], vi:'Tôi có thể thanh toán bằng thẻ.'},
{w:['배가','아파서','병원에','갔어요'], alt:[], vi:'Vì đau bụng nên tôi đã đi bệnh viện.'},
{w:['회의에','늦어서','죄송합니다'], alt:[], vi:'Xin lỗi vì đã đến họp muộn.'},
{w:['비가','오니까','우산을','가져가세요'], alt:[], vi:'Trời mưa nên hãy mang ô theo.'},
{w:['내일','일찍','일어나야','해요'], alt:[], vi:'Ngày mai tôi phải dậy sớm.'},
{w:['시간이','있으면','같이','가요'], alt:[], vi:'Nếu có thời gian thì đi cùng nhé.'},
{w:['이','옷을','입어','보세요'], alt:[], vi:'Hãy mặc thử cái áo này.'},
{w:['김치를','먹어','봤어요'], alt:[], vi:'Tôi đã từng ăn kim chi.'},
{w:['자기','전에','샤워를','해요'], alt:['샤워를 자기 전에 해요'], vi:'Tôi tắm trước khi đi ngủ.'},
{w:['밥을','먹은','후에','약을','드세요'], alt:[], vi:'Hãy uống thuốc sau khi ăn.'},
{w:['저는','매운','음식을','좋아해요'], alt:[], vi:'Tôi thích đồ ăn cay.'},
{w:['어제','본','영화가','재미있었어요'], alt:[], vi:'Bộ phim tôi xem hôm qua hay lắm.'},
{w:['할아버지께서','방에서','주무세요'], alt:[], vi:'Ông đang ngủ trong phòng.'},
{w:['사장님께서는','지금','회의실에','계십니다'], alt:['지금 사장님께서는 회의실에 계십니다'], vi:'Giám đốc hiện đang ở phòng họp.'},
{w:['저는','음악을','자주','들어요'], alt:['저는 자주 음악을 들어요'], vi:'Tôi hay nghe nhạc.'},
{w:['오늘은','날씨가','너무','더워요'], alt:[], vi:'Hôm nay trời nóng quá.'},
{w:['회의는','오후','세','시에','시작해요'], alt:[], vi:'Cuộc họp bắt đầu lúc 3 giờ chiều.'},
{w:['보고서를','금요일까지','보내','주세요'], alt:['금요일까지 보고서를 보내 주세요'], vi:'Hãy gửi báo cáo trước (hạn) thứ Sáu.'},
{w:['이','버그를','오늘','수정해야','해요'], alt:['오늘 이 버그를 수정해야 해요'], vi:'Hôm nay phải sửa lỗi này.'},
{w:['다음','주에','새','버전을','출시할','거예요'], alt:['새 버전을 다음 주에 출시할 거예요'], vi:'Tuần sau chúng tôi sẽ phát hành phiên bản mới.'},
{w:['팀장님께','진행','상황을','보고했어요'], alt:['진행 상황을 팀장님께 보고했어요'], vi:'Tôi đã báo cáo tình hình tiến độ với trưởng nhóm.'},
{w:['저는','다음','주에','서울로','출장을','가요'], alt:['다음 주에 저는 서울로 출장을 가요'], vi:'Tuần sau tôi đi công tác Seoul.'},
{w:['어제','늦게까지','야근했어요'], alt:[], vi:'Hôm qua tôi tăng ca đến khuya.'},
{w:['사용자','수가','많이','늘었어요'], alt:[], vi:'Số người dùng đã tăng nhiều.'},
{w:['회의','전에','자료를','확인해','주세요'], alt:['자료를 회의 전에 확인해 주세요'], vi:'Xin hãy kiểm tra tài liệu trước cuộc họp.'},
{w:['견적서를','이메일로','보내','드리겠습니다'], alt:['이메일로 견적서를 보내 드리겠습니다'], vi:'Tôi sẽ gửi bảng báo giá qua email cho ông/bà.'},
{w:['최소','주문','수량은','천','개입니다'], alt:[], vi:'Số lượng đặt hàng tối thiểu là 1.000 chiếc.'},
{w:['단가를','조금','낮춰','주실','수','있습니까'], alt:[], vi:'Ông/bà có thể giảm đơn giá một chút được không?'},
{w:['화물은','다음','달에','선적할','예정입니다'], alt:[], vi:'Hàng dự kiến sẽ được xếp lên tàu vào tháng sau.'},
{w:['세관에서','통관','절차가','늦어지고','있어요'], alt:[], vi:'Thủ tục thông quan ở hải quan đang bị chậm.'},
{w:['대금은','신용장으로','결제하겠습니다'], alt:[], vi:'Chúng tôi sẽ thanh toán tiền hàng bằng L/C.'},
{w:['원산지','증명서도','같이','보내','주세요'], alt:[], vi:'Xin gửi kèm cả giấy chứng nhận xuất xứ.'},
{w:['납기를','꼭','지켜야','합니다'], alt:[], vi:'Nhất định phải giữ đúng thời hạn giao hàng.'}
];

const KFILL = [
// g0 이에요/예요 · 아니에요
{g:0, q:'저는 학생___.', o:['이에요','예요','있어요','아니요'], a:0, r:'jeoneun haksaengieyo', vi:'Tôi là học sinh.', why:'학생 có batchim ㅇ → 이에요. 예요 chỉ dùng sau danh từ không batchim; 아니요 là câu trả lời “không”, không phải đuôi câu.'},
{g:0, q:'이것은 커피___.', o:['예요','이에요','이다요','가요'], a:0, r:'igeoseun keopiyeyo', vi:'Đây là cà phê.', why:'커피 không có batchim → 예요. 커피이에요 là sai chính tả.'},
{g:0, q:'저는 의사가 ___.', o:['아니에요','없어요','안 해요','못해요'], a:0, r:'jeoneun uisaga anieyo', vi:'Tôi không phải là bác sĩ.', why:'“Không phải là + danh từ” = N이/가 아니에요. 없어요 là “không có”, 안 해요 là “không làm”.'},
{g:0, q:'제 이름은 민준___.', o:['이에요','예요','이야요','요'], a:0, r:'je ireumeun minjunieyo', vi:'Tên tôi là Minjun.', why:'민준 kết thúc bằng ㄴ (có batchim) → 이에요.'},
{g:0, q:'여기는 우리 회사___.', o:['예요','이에요','에요','있어요'], a:0, r:'yeogineun uri hoesayeyo', vi:'Đây là công ty chúng tôi.', why:'회사 không batchim → 예요. Viết 에요 là lỗi chính tả phổ biến (chỉ 아니에요 mới viết 에요).'},
{g:0, q:'이 사람은 제 동생이 ___.', o:['아니에요','아니요','아니다요','안이에요'], a:0, r:'i sarameun je dongsaengi anieyo', vi:'Người này không phải là em tôi.', why:'Dạng lịch sự của 아니다 là 아니에요. 아니요 chỉ dùng để trả lời “không”.'},
// g1 은/는 · 이/가
{g:1, q:'누___ 왔어요?', o:['가','는','이','를'], a:0, r:'nuga wasseoyo?', vi:'Ai đến vậy?', why:'누구 + 가 rút gọn thành 누가. Câu hỏi “ai” luôn dùng 이/가, không dùng 는.'},
{g:1, q:'저___ 베트남 사람이에요.', o:['는','은','이','를'], a:0, r:'jeoneun beteunam saramieyo', vi:'Tôi là người Việt Nam.', why:'Giới thiệu bản thân: 저 là chủ đề, không batchim → 는. 저은 sai batchim; 저이 không tồn tại (chủ ngữ phải là 제가).'},
{g:1, q:'가방___ 어디에 있어요?', o:['이','가','를','에'], a:0, r:'gabangi eodie isseoyo?', vi:'Cái túi ở đâu?', why:'가방 có batchim ㅇ → 이. 가 dùng cho danh từ không batchim; 있어요 không nhận tân ngữ 을/를.'},
{g:1, q:'사과는 좋아해요. 그런데 바나나___ 싫어해요.', o:['는','은','가','을'], a:0, r:'sagwaneun joahaeyo. geureonde banananeun sireohaeyo', vi:'Táo thì tôi thích. Nhưng chuối thì tôi ghét.', why:'Đối lập hai sự vật → 은/는; 바나나 không batchim → 는. 바나나가 싫어해요 lại thành “chuối ghét (ai đó)”.'},
{g:1, q:'A: 누가 민수 씨예요? B: 제___ 민수예요.', o:['가','는','이','를'], a:0, r:'jega minsuyeyo', vi:'A: Ai là anh Minsu? B: Tôi là Minsu.', why:'Trả lời câu hỏi “ai” → 이/가; 저 + 가 → 제가. “제는” là SAI (phải là 저는).'},
{g:1, q:'오늘 날씨___ 좋아요.', o:['가','이','을','를'], a:0, r:'oneul nalssiga joayo', vi:'Hôm nay thời tiết đẹp.', why:'좋다 là tính từ nên chủ ngữ dùng 이/가, không dùng 을/를; 날씨 không batchim → 가.'},
// g2 있어요/없어요
{g:2, q:'저는 형이 ___.', o:['없어요','아니에요','안 있어요','아니요'], a:0, r:'jeoneun hyeongi eopseoyo', vi:'Tôi không có anh trai.', why:'“Không có” = 없어요. Không nói 안 있어요; 아니에요 là “không phải là”.'},
{g:2, q:'책상 위에 책___ 있어요.', o:['이','가','을','에서'], a:0, r:'chaeksang wie chaegi isseoyo', vi:'Trên bàn có quyển sách.', why:'Vật tồn tại dùng 이/가; 책 có batchim ㄱ → 이.'},
{g:2, q:'화장실이 어디에 ___?', o:['있어요','이에요','해요','가요'], a:0, r:'hwajangsiri eodie isseoyo?', vi:'Nhà vệ sinh ở đâu ạ?', why:'Hỏi vị trí: N이/가 어디에 있어요? (있다 = ở). Nếu muốn dùng 이에요 thì phải nói 화장실이 어디예요?'},
{g:2, q:'시간___ 있어요?', o:['이','가','을','를'], a:0, r:'sigani isseoyo?', vi:'Bạn có thời gian không?', why:'있다 đi với 이/가; 시간 có batchim ㄴ → 이.'},
{g:2, q:'지갑에 돈이 ___. 그래서 아무것도 못 사요.', o:['없어요','있어요','많아요','좋아요'], a:0, r:'jigabe doni eopseoyo. geuraeseo amugeotdo mot sayo', vi:'Trong ví không có tiền. Vì vậy tôi không mua được gì.', why:'Vế sau “không mua được gì” → vế trước phải là 없어요 (không có).'},
// g3 số đếm + lượng từ
{g:3, q:'사과 ___ 개 주세요.', o:['세','삼','셋','석'], a:0, r:'sagwa se gae juseyo', vi:'Cho tôi 3 quả táo.', why:'개 dùng số thuần Hàn; 셋 đứng trước lượng từ đổi thành 세. 삼 개 là sai hệ số.'},
{g:3, q:'지금 두 시 ___ 분이에요.', o:['삼십','서른','세','셋'], a:0, r:'jigeum du si samsip bunieyo', vi:'Bây giờ là 2 giờ 30 phút.', why:'Giờ dùng số thuần Hàn (두 시) nhưng phút dùng số Hán Hàn (삼십 분).'},
{g:3, q:'커피 ___ 잔 주세요.', o:['두','둘','이','이십'], a:0, r:'keopi du jan juseyo', vi:'Cho tôi 2 cốc cà phê.', why:'잔 dùng số thuần Hàn; 둘 trước lượng từ → 두.'},
{g:3, q:'저는 스물___ 살이에요.', o:['다섯','오','다섯째','오십'], a:0, r:'jeoneun seumuldaseot sarieyo', vi:'Tôi 25 tuổi.', why:'살 dùng số thuần Hàn: 스물다섯 살. Không trộn hai hệ số (스물오 là sai).'},
{g:3, q:'이 가방은 ___ 원이에요. (50.000 won)', o:['오만','다섯 만','오십천','만 오'], a:0, r:'i gabangeun oman wonieyo', vi:'Cái túi này 50.000 won.', why:'Tiền dùng số Hán Hàn và đếm theo vạn (만 = 10.000): 50.000 = 오만.'},
{g:3, q:'우리 팀에는 직원이 여덟 ___ 있어요.', o:['명','개','장','권'], a:0, r:'uri timeneun jigwoni yeodeol myeong isseoyo', vi:'Nhóm chúng tôi có 8 nhân viên.', why:'Đếm người dùng 명 (hoặc 사람, kính ngữ 분). 개 chỉ dùng cho đồ vật.'},
// g4 -아요/어요
{g:4, q:'저는 매일 커피를 ___. (마시다)', o:['마셔요','마사요','마시요','마셨요'], a:0, r:'jeoneun maeil keopireul masyeoyo', vi:'Tôi uống cà phê mỗi ngày.', why:'마시 + 어요 → 마셔요 (ㅣ + ㅓ gộp thành ㅕ).'},
{g:4, q:'주말에 친구를 ___. (만나다)', o:['만나요','만나어요','만너요','만나아요'], a:0, r:'jumare chingureul mannayo', vi:'Cuối tuần tôi gặp bạn.', why:'Gốc 만나 kết thúc bằng ㅏ → + 아요, và ㅏ + 아 gộp lại: 만나요.'},
{g:4, q:'주말에 한국어를 ___. (공부하다)', o:['공부해요','공부하아요','공부하요','공부허요'], a:0, r:'jumare hangugeoreul gongbuhaeyo', vi:'Cuối tuần tôi học tiếng Hàn.', why:'Mọi động từ -하다 → 해요.'},
{g:4, q:'요즘 한국어를 ___. (배우다)', o:['배워요','배와요','배우요','배아요'], a:0, r:'yojeum hangugeoreul baewoyo', vi:'Dạo này tôi học tiếng Hàn.', why:'배우 kết thúc bằng ㅜ (không phải ㅏ/ㅗ) → + 어요; ㅜ + ㅓ gộp thành ㅝ: 배워요.'},
{g:4, q:'버스가 ___. (오다)', o:['와요','오요','워요','와어요'], a:0, r:'beoseuga wayo', vi:'Xe buýt đến rồi.', why:'오 + 아요 → 와요 (ㅗ + ㅏ gộp thành ㅘ).'},
// g5 을/를
{g:5, q:'저는 밥___ 먹어요.', o:['을','를','이','에'], a:0, r:'jeoneun babeul meogeoyo', vi:'Tôi ăn cơm.', why:'밥 là tân ngữ của 먹다; có batchim ㅂ → 을.'},
{g:5, q:'저녁에 영화___ 봐요.', o:['를','을','이','에게'], a:0, r:'jeonyeoge yeonghwareul bwayo', vi:'Buổi tối tôi xem phim.', why:'영화 không batchim → 를. 에게 chỉ dùng cho người.'},
{g:5, q:'무엇___ 좋아해요?', o:['을','를','이','에'], a:0, r:'mueoseul joahaeyo?', vi:'Bạn thích cái gì?', why:'좋아하다 là động từ, cần tân ngữ; 무엇 có batchim ㅅ → 을.'},
{g:5, q:'저는 사과___ 좋아요.', o:['가','를','을','에서'], a:0, r:'jeoneun sagwaga joayo', vi:'Tôi thích táo.', why:'Bẫy: 좋다 là TÍNH TỪ → đối tượng dùng 이/가 (사과가 좋아요). Nếu dùng 를 thì phải đổi thành 좋아해요.'},
{g:5, q:'회사에 갈 때 버스___ 타요.', o:['를','을','가','와'], a:0, r:'hoesae gal ttae beoseureul tayo', vi:'Khi đi làm, tôi đi xe buýt.', why:'타다 (đi, lên xe) nhận tân ngữ 을/를; 버스 không batchim → 를.'},
{g:5, q:'어제 친구___ 만났어요.', o:['를','을','에','에서'], a:0, r:'eoje chingureul mannasseoyo', vi:'Hôm qua tôi đã gặp bạn.', why:'만나다 nhận tân ngữ 을/를 (khác tiếng Việt “gặp với”); 친구 không batchim → 를.'},
// g6 에
{g:6, q:'내일 학교___ 가요.', o:['에','에게','과','으로'], a:0, r:'naeil hakgyoe gayo', vi:'Ngày mai tôi đến trường.', why:'Điểm đến của 가다 → 에. 에게 chỉ dùng cho người; 학교 không batchim nên nếu dùng thì là 로, không phải 으로.'},
{g:6, q:'저는 일곱 시___ 일어나요.', o:['에','에서','를','이'], a:0, r:'jeoneun ilgop sie ireonayo', vi:'Tôi dậy lúc 7 giờ.', why:'Thời điểm cụ thể (giờ, thứ, ngày) + 에.'},
{g:6, q:'고양이가 방___ 있어요.', o:['에','에서','을','으로'], a:0, r:'goyangiga bange isseoyo', vi:'Con mèo ở trong phòng.', why:'Nơi tồn tại với 있다 → 에. 에서 dùng cho nơi diễn ra hành động.'},
{g:6, q:'월요일___ 회의가 있어요.', o:['에','에서','을','로'], a:0, r:'woryoire hoeuiga isseoyo', vi:'Thứ Hai có cuộc họp.', why:'Thứ trong tuần là thời điểm → 에.'},
{g:6, q:'저는 오늘___ 바빠요.', o:['은','에','에서','을'], a:0, r:'jeoneun oneureun bappayo', vi:'Hôm nay thì tôi bận.', why:'Bẫy: 오늘, 어제, 내일 KHÔNG đi với 에. Dùng 은 (đối chiếu) hoặc bỏ trợ từ.'},
{g:6, q:'지금 집___ 있어요.', o:['에','를','과','으로'], a:0, r:'jigeum jibe isseoyo', vi:'Bây giờ tôi đang ở nhà.', why:'있다 (ở) + nơi chốn → 에.'},
// g7 에서
{g:7, q:'도서관___ 책을 읽어요.', o:['에서','에','을','이'], a:0, r:'doseogwaneseo chaegeul ilgeoyo', vi:'Tôi đọc sách ở thư viện.', why:'Nơi diễn ra hành động (đọc) → 에서. 에 dùng cho tồn tại/điểm đến.'},
{g:7, q:'저는 하노이___ 왔어요.', o:['에서','에게','를','으로'], a:0, r:'jeoneun hanoieseo wasseoyo', vi:'Tôi đến từ Hà Nội.', why:'Điểm xuất phát “từ” một nơi → 에서.'},
{g:7, q:'저는 회사___ 일해요.', o:['에서','에','를','가'], a:0, r:'jeoneun hoesaeseo ilhaeyo', vi:'Tôi làm việc ở công ty.', why:'일하다 là hành động → nơi chốn + 에서. “회사에 일해요” là lỗi điển hình của người Việt (vì cùng dịch là “ở”).'},
{g:7, q:'식당___ 친구를 만났어요.', o:['에서','에','를','이'], a:0, r:'sikdangeseo chingureul mannasseoyo', vi:'Tôi đã gặp bạn ở quán ăn.', why:'Gặp gỡ là hành động → 에서.'},
{g:7, q:'백화점___ 옷을 샀어요.', o:['에서','에','을','와'], a:0, r:'baekhwajeomeseo oseul sasseoyo', vi:'Tôi đã mua quần áo ở trung tâm thương mại.', why:'Mua là hành động xảy ra tại nơi đó → 에서.'},
// g8 도 · 만
{g:8, q:'A: 저는 학생이에요. B: 저___ 학생이에요.', o:['도','만','를','이'], a:0, r:'jeodo haksaengieyo', vi:'A: Tôi là học sinh. B: Tôi cũng là học sinh.', why:'“Cũng” → 도, và 도 thay thế luôn 는 (không nói 저는도).'},
{g:8, q:'저는 물___ 마셔요. 다른 음료는 안 마셔요.', o:['만','도','를','이'], a:0, r:'jeoneun mulman masyeoyo. dareun eumnyoneun an masyeoyo', vi:'Tôi chỉ uống nước. Đồ uống khác thì tôi không uống.', why:'Vế sau loại trừ đồ uống khác → “chỉ” = 만. 물를 sai batchim (phải là 물을).'},
{g:8, q:'주말___ 일해요. 너무 바빠요.', o:['에도','도에','에를','를에'], a:0, r:'jumaredo ilhaeyo. neomu bappayo', vi:'Cuối tuần tôi cũng làm việc. Bận quá.', why:'도 đứng SAU các trợ từ như 에, 에서, 에게: 주말에도. Không đảo thành 도에.'},
{g:8, q:'사과도 사고 바나나___ 샀어요.', o:['도','만','은','이'], a:0, r:'sagwado sago bananado sasseoyo', vi:'Tôi mua táo và cũng mua cả chuối.', why:'Liệt kê “cả… cả…” → 도. 만 (chỉ) mâu thuẫn với việc đã mua táo.'},
{g:8, q:'이 가게는 현금___ 받아요. 카드는 안 돼요.', o:['만','도','와','가'], a:0, r:'i gageneun hyeongeumman badayo. kadeuneun an dwaeyo', vi:'Cửa hàng này chỉ nhận tiền mặt. Thẻ thì không được.', why:'Thẻ không được → “chỉ” tiền mặt = 만.'},
// g9 하고 · 와/과 · (이)랑
{g:9, q:'책___ 연필이 있어요.', o:['과','와','랑','를'], a:0, r:'chaekgwa yeonpiri isseoyo', vi:'Có sách và bút chì.', why:'책 có batchim → 과 (와 dùng cho danh từ không batchim; có batchim phải là 이랑, không phải 랑).'},
{g:9, q:'친구___ 같이 영화를 봤어요.', o:['랑','이랑','과','을'], a:0, r:'chingurang gachi yeonghwareul bwasseoyo', vi:'Tôi đã xem phim cùng bạn.', why:'친구 không batchim → 랑 (hoặc 와). 이랑, 과 dùng sau danh từ có batchim.'},
{g:9, q:'빵___ 우유를 샀어요.', o:['하고','이고','과를','이랑을'], a:0, r:'ppanghago uyureul sasseoyo', vi:'Tôi đã mua bánh mì và sữa.', why:'Nối hai danh từ → 하고 (không phụ thuộc batchim). -이고 dùng để nối mệnh đề “là… và…”.'},
{g:9, q:'커피___ 케이크 주세요.', o:['하고','이랑','과','을'], a:0, r:'keopihago keikeu juseyo', vi:'Cho tôi cà phê và bánh ngọt.', why:'커피 không batchim nên không dùng 이랑/과; 하고 dùng được với mọi danh từ.'},
{g:9, q:'저는 동생___ 같이 살아요.', o:['과','와','랑','를'], a:0, r:'jeoneun dongsaenggwa gachi sarayo', vi:'Tôi sống cùng em.', why:'동생 có batchim ㅇ → 과 (hoặc 이랑). 와, 랑 chỉ dùng sau danh từ không batchim.'},
// g10 quá khứ
{g:10, q:'어제 친구를 ___.', o:['만났어요','만나요','만날 거예요','만나었어요'], a:0, r:'eoje chingureul mannasseoyo', vi:'Hôm qua tôi đã gặp bạn.', why:'Có 어제 → bắt buộc chia quá khứ: 만나 + 았어요 → 만났어요.'},
{g:10, q:'주말에 뭐 ___?', o:['했어요','하었어요','해었어요','핬어요'], a:0, r:'jumare mwo haesseoyo?', vi:'Cuối tuần bạn đã làm gì?', why:'하다 → 했어요 ở quá khứ.'},
{g:10, q:'작년에 한국에 ___.', o:['갔어요','가았어요','갈 거예요','가요'], a:0, r:'jangnyeone hanguge gasseoyo', vi:'Năm ngoái tôi đã đi Hàn Quốc.', why:'작년 (năm ngoái) → quá khứ. 가 + 았어요 gộp thành 갔어요.'},
{g:10, q:'어제 커피를 많이 ___.', o:['마셨어요','마시었요','마셨요','마셔었어요'], a:0, r:'eoje keopireul mani masyeosseoyo', vi:'Hôm qua tôi đã uống nhiều cà phê.', why:'마시 + 었어요 → 마셨어요. Đuôi phải đủ -었어요.'},
{g:10, q:'저는 작년에 학생___.', o:['이었어요','였어요','이에요','있었어요'], a:0, r:'jeoneun jangnyeone haksaengieosseoyo', vi:'Năm ngoái tôi là học sinh.', why:'Danh từ có batchim + 이었어요; 였어요 dùng sau danh từ không batchim (의사였어요).'},
// g11 안 · 못
{g:11, q:'이 음식은 ___ 않아요.', o:['맵지','매워','맵고','매운'], a:0, r:'i eumsigeun maepji anayo', vi:'Món này không cay.', why:'Phủ định dài: gốc + 지 않아요 → 맵지 않아요.'},
{g:11, q:'저는 그 사람을 ___.', o:['몰라요','안 알아요','못 알아요','안 몰라요'], a:0, r:'jeoneun geu sarameul mollayo', vi:'Tôi không biết người đó.', why:'Phủ định của 알다 là 모르다 (→ 몰라요), không dùng 안/못 với 알다.'},
{g:11, q:'오늘은 시간이 ___.', o:['없어요','안 있어요','못 있어요','아니에요'], a:0, r:'oneureun sigani eopseoyo', vi:'Hôm nay tôi không có thời gian.', why:'Phủ định của 있다 là 없다. 아니에요 chỉ dùng cho “không phải là”.'},
{g:11, q:'저는 요즘 운동을 ___ 않아요.', o:['하지','해','안','하고'], a:0, r:'jeoneun yojeum undongeul haji anayo', vi:'Dạo này tôi không tập thể dục.', why:'Cấu trúc V + 지 않아요: 하 + 지 않아요.'},
{g:11, q:'축구를 하고 싶어요. 그런데 다리가 아파서 ___ 해요.', o:['못','안','없어','않아'], a:0, r:'chukgureul hago sipeoyo. geureonde dariga apaseo mot haeyo', vi:'Tôi muốn đá bóng. Nhưng chân đau nên không đá được.', why:'Muốn làm nhưng hoàn cảnh không cho phép → 못. 안 (không muốn) mâu thuẫn với 하고 싶어요.'},
{g:11, q:'저는 커피를 좋아하지 않아요. 그래서 커피를 ___ 마셔요.', o:['안','못','없','아니'], a:0, r:'jeoneun keopireul joahaji anayo. geuraeseo keopireul an masyeoyo', vi:'Tôi không thích cà phê. Vì vậy tôi không uống cà phê.', why:'Không uống do mình không thích (ý muốn) → 안.'},
// g12 -고 싶어요
{g:12, q:'한국에 ___ 싶어요.', o:['가고','가서','가면','가지'], a:0, r:'hanguge gago sipeoyo', vi:'Tôi muốn đi Hàn Quốc.', why:'Mong muốn: V + 고 싶어요.'},
{g:12, q:'뭐 ___ 싶어요?', o:['먹고','먹어','먹는','먹을'], a:0, r:'mwo meokgo sipeoyo?', vi:'Bạn muốn ăn gì?', why:'Gốc 먹 + 고 싶어요.'},
{g:12, q:'동생은 가수가 되고 ___.', o:['싶어 해요','싶어요','싶해요','싶었요'], a:0, r:'dongsaengeun gasuga doego sipeo haeyo', vi:'Em tôi muốn trở thành ca sĩ.', why:'Nói về mong muốn của người thứ ba → -고 싶어 해요.'},
{g:12, q:'저는 시원한 커피를 ___.', o:['마시고 싶어요','마시고 싶어 해요','마셔 싶어요','마시 싶어요'], a:0, r:'jeoneun siwonhan keopireul masigo sipeoyo', vi:'Tôi muốn uống cà phê mát lạnh.', why:'Chủ ngữ là 저 (ngôi 1) → -고 싶어요; -고 싶어 해요 chỉ dùng cho người khác.'},
{g:12, q:'주말에 집에서 푹 ___ 싶어요.', o:['쉬고','쉬어','쉬는','쉬러'], a:0, r:'jumare jibeseo puk swigo sipeoyo', vi:'Cuối tuần tôi muốn nghỉ ngơi thật thoải mái ở nhà.', why:'싶다 luôn đi sau V + 고.'},
// g13 -(으)세요
{g:13, q:'여기 ___. (앉다)', o:['앉으세요','앉세요','앉아세요','앉으시요'], a:0, r:'yeogi anjeuseyo', vi:'Mời ngồi đây ạ.', why:'앉 có batchim → + 으세요.'},
{g:13, q:'이쪽으로 ___. (오다)', o:['오세요','오으세요','와세요','오시요'], a:0, r:'ijjogeuro oseyo', vi:'Mời đi lối này ạ.', why:'오 không batchim → + 세요.'},
{g:13, q:'할머니, 맛있게 ___.', o:['드세요','먹으세요','먹어요','마세요'], a:0, r:'halmeoni, masitge deuseyo', vi:'Bà ơi, bà ăn ngon miệng ạ.', why:'Với người lớn tuổi, “ăn/uống” dùng động từ kính ngữ 드시다 → 드세요. 먹으세요 kém lịch sự, 먹어요 không có kính ngữ.'},
{g:13, q:'(Biển báo) 여기에서 사진을 찍지 ___.', o:['마세요','않으세요','말으세요','못하세요'], a:0, r:'yeogieseo sajineul jjikji maseyo', vi:'Xin đừng chụp ảnh ở đây.', why:'Cấm đoán lịch sự: V + 지 마세요. 지 않으세요 là câu kể/hỏi, không phải lời cấm.'},
{g:13, q:'(Hỏi cô chủ quán) 김치를 어떻게 ___? (만들다)', o:['만드세요','만들으세요','만들세요','만드으세요'], a:0, r:'gimchireul eotteoke mandeuseyo?', vi:'Cô làm kim chi như thế nào ạ?', why:'Gốc có ㄹ: bỏ ㄹ rồi thêm 세요 → 만드세요.'},
{g:13, q:'(Mình ra về, chủ nhà ở lại) 안녕히 ___.', o:['계세요','가세요','있으세요','오세요'], a:0, r:'annyeonghi gyeseyo', vi:'Chào ở lại ạ.', why:'Người ra về nói với người Ở LẠI: 안녕히 계세요. 안녕히 가세요 là nói với người đang RA VỀ.'},
// g14 -(으)ㄹ 거예요
{g:14, q:'내일 부산에 ___ 거예요.', o:['갈','가을','간','가는'], a:0, r:'naeil busane gal geoyeyo', vi:'Ngày mai tôi sẽ đi Busan.', why:'가 không batchim → + ㄹ 거예요 = 갈 거예요.'},
{g:14, q:'주말에 친구를 ___ 거예요.', o:['만날','만나을','만난','만나'], a:0, r:'jumare chingureul mannal geoyeyo', vi:'Cuối tuần tôi sẽ gặp bạn.', why:'만나 không batchim → 만날 거예요. 만난 là định ngữ quá khứ.'},
{g:14, q:'저녁에 비빔밥을 ___ 거예요.', o:['먹을','먹','먹는','먹은'], a:0, r:'jeonyeoge bibimbabeul meogeul geoyeyo', vi:'Buổi tối tôi sẽ ăn cơm trộn.', why:'먹 có batchim → + 을 거예요.'},
{g:14, q:'하늘을 보세요. 내일은 비가 ___.', o:['올 거예요','와요 거예요','오을 거예요','왔을 거예요'], a:0, r:'haneureul boseyo. naeireun biga ol geoyeyo', vi:'Nhìn trời mà xem. Ngày mai chắc trời sẽ mưa.', why:'Phỏng đoán về tương lai (내일) → 올 거예요. 왔을 거예요 là đoán việc đã xảy ra.'},
{g:14, q:'다음 달부터 서울에서 ___ 거예요. (살다)', o:['살','살을','사는','사를'], a:0, r:'daeum dalbuteo seoureseo sal geoyeyo', vi:'Từ tháng sau tôi sẽ sống ở Seoul.', why:'Gốc kết thúc bằng ㄹ: giữ nguyên, chỉ thêm 거예요 → 살 거예요 (không phải 살을).'},
// g15 부터/까지 · 에서/까지
{g:15, q:'아홉 시___ 여섯 시까지 일해요.', o:['부터','에게','까지','도'], a:0, r:'ahop sibuteo yeoseot sikkaji ilhaeyo', vi:'Tôi làm việc từ 9 giờ đến 6 giờ.', why:'Mốc thời gian bắt đầu → 부터 (đi cặp với 까지).'},
{g:15, q:'집___ 회사까지 멀어요.', o:['에서','에','에게','를'], a:0, r:'jibeseo hoesakkaji meoreoyo', vi:'Từ nhà đến công ty xa.', why:'Khoảng cách giữa hai địa điểm → 에서 … 까지.'},
{g:15, q:'보고서를 늦어도 금요일___ 보내 주세요.', o:['까지','부터','에서','에게'], a:0, r:'bogoseoreul neujeodo geumyoilkkaji bonae juseyo', vi:'Muộn nhất là thứ Sáu hãy gửi báo cáo.', why:'Hạn chót → 까지 (“trước, cho đến”).'},
{g:15, q:'서울___ 부산까지 기차로 두 시간 반 걸려요.', o:['에서','에게','에','을'], a:0, r:'seoureseo busankkaji gicharo du sigan ban geollyeoyo', vi:'Từ Seoul đến Busan đi tàu mất 2 tiếng rưỡi.', why:'Điểm xuất phát (địa điểm) → 에서.'},
{g:15, q:'월요일부터 금요일___ 수업이 있어요.', o:['까지','부터','에서','에게'], a:0, r:'woryoilbuteo geumyoilkkaji sueobi isseoyo', vi:'Từ thứ Hai đến thứ Sáu có giờ học.', why:'부터 đi cặp với 까지 (đến).'},
// g16 -고
{g:16, q:'이 식당은 ___ 맛있어요. (싸다)', o:['싸고','싸러','싼','싸요'], a:0, r:'i sikdangeun ssago masisseoyo', vi:'Quán này rẻ và ngon.', why:'Liệt kê hai tính chất → -고.'},
{g:16, q:'저녁을 ___ 텔레비전을 봐요.', o:['먹고','먹지만','먹으러','먹을'], a:0, r:'jeonyeogeul meokgo tellebijeoneul bwayo', vi:'Tôi ăn tối rồi xem tivi.', why:'Trình tự hai việc → -고.'},
{g:16, q:'저는 회사원___ 동생은 학생이에요.', o:['이고','고','하고','이랑'], a:0, r:'jeoneun hoesawonigo dongsaengeun haksaengieyo', vi:'Tôi là nhân viên công ty, còn em tôi là học sinh.', why:'Danh từ có batchim + 이고 để nối mệnh đề “là… và…”. 하고/이랑 chỉ nối hai danh từ.'},
{g:16, q:'어젯밤에 샤워를 ___ 잤어요.', o:['하고','했고','하면','하러'], a:0, r:'eojetbame syaworeul hago jasseoyo', vi:'Tối qua tôi tắm rồi đi ngủ.', why:'Khi nói trình tự, thì quá khứ chỉ chia ở động từ cuối (잤어요); vế trước dùng 하고.'},
{g:16, q:'형은 키가 ___ 멋있어요. (크다)', o:['크고','커고','큰고','크지'], a:0, r:'hyeongeun kiga keugo meosisseoyo', vi:'Anh tôi cao và phong độ.', why:'-고 bắt đầu bằng phụ âm nên gốc 크 không biến đổi: 크고.'},
// g17 -지만
{g:17, q:'한국어는 ___ 재미있어요. (어렵다)', o:['어렵지만','어려우지만','어렵었지만','어려워지만'], a:0, r:'hangugeoneun eoryeopjiman jaemiisseoyo', vi:'Tiếng Hàn khó nhưng thú vị.', why:'-지만 bắt đầu bằng phụ âm → bất quy tắc ㅂ KHÔNG biến đổi: 어렵지만.'},
{g:17, q:'어제 친구에게 전화했___ 친구가 안 받았어요.', o:['지만','으면','으러','을까요'], a:0, r:'eoje chinguege jeonhwahaetjiman chinguga an badasseoyo', vi:'Hôm qua tôi đã gọi cho bạn nhưng bạn không nghe máy.', why:'Hai vế trái ngược (gọi ≠ không nghe) → -지만, có thể chia quá khứ ở vế trước.'},
{g:17, q:'저는 한국 사람이___ 김치를 안 좋아해요.', o:['지만','러','어서','면'], a:0, r:'jeoneun hanguk saramijiman gimchireul an joahaeyo', vi:'Tôi là người Hàn nhưng không thích kim chi.', why:'Trái với điều thường nghĩ → -지만. Danh từ + 이지만.'},
{g:17, q:'이 옷은 예쁘___ 좀 비싸요.', o:['지만','러','을까요','세요'], a:0, r:'i oseun yeppeujiman jom bissayo', vi:'Cái áo này đẹp nhưng hơi đắt.', why:'Đối lập ưu – nhược điểm → -지만.'},
{g:17, q:'비가 왔___ 축구를 했어요.', o:['지만','으러','을까요','으세요'], a:0, r:'biga watjiman chukgureul haesseoyo', vi:'Trời mưa nhưng chúng tôi vẫn đá bóng.', why:'-지만 gắn được sau quá khứ -았-: 왔지만.'},
// g18 에게/한테/께
{g:18, q:'친구___ 선물을 줬어요.', o:['에게','에','에서','를'], a:0, r:'chinguege seonmureul jwosseoyo', vi:'Tôi đã tặng quà cho bạn.', why:'Người nhận → 에게/한테. 에 chỉ dùng cho vật, nơi chốn.'},
{g:18, q:'이따가 동생___ 전화할 거예요.', o:['한테','에','을','에서'], a:0, r:'ittaga dongsaenghante jeonhwahal geoyeyo', vi:'Lát nữa tôi sẽ gọi điện cho em.', why:'Gọi cho NGƯỜI → 한테/에게.'},
{g:18, q:'할머니___ 편지를 드렸어요.', o:['께','에게서','에','이'], a:0, r:'halmeonikke pyeonjireul deuryeosseoyo', vi:'Tôi đã gửi thư cho bà.', why:'Người nhận là bề trên → 께, đi với 드리다. 에게서 là “từ ai”, mâu thuẫn với 드렸어요.'},
{g:18, q:'어제 거래처 회사___ 전화했어요.', o:['에','에게','한테','께'], a:0, r:'eoje georaecheo hoesae jeonhwahaesseoyo', vi:'Hôm qua tôi đã gọi điện đến công ty đối tác.', why:'Người nhận là tổ chức/nơi chốn → 에, không dùng 에게/한테.'},
{g:18, q:'저는 친구___ 이메일을 받았어요.', o:['한테서','한테로','에서','을'], a:0, r:'jeoneun chinguhanteseo imeireul badasseoyo', vi:'Tôi đã nhận email từ bạn.', why:'“Nhận từ ai” → 한테서/에게서. 에서 chỉ dùng cho nơi chốn, tổ chức.'},
// g19 -아/어 주세요
{g:19, q:'천천히 ___ 주세요. (말하다)', o:['말해','말하','말하어','말해서'], a:0, r:'cheoncheonhi malhae juseyo', vi:'Xin hãy nói chậm lại.', why:'하다 → 해 + 주세요.'},
{g:19, q:'사진 좀 ___ 주세요. (찍다)', o:['찍어','찍아','찍고','찍으'], a:0, r:'sajin jom jjigeo juseyo', vi:'Làm ơn chụp ảnh giúp tôi.', why:'찍 có nguyên âm ㅣ → 어: 찍어 주세요.'},
{g:19, q:'(Nói với tài xế) 이 주소로 ___ 주세요.', o:['가','가아','가서','가러'], a:0, r:'i jusoro ga juseyo', vi:'Làm ơn đi đến địa chỉ này.', why:'가 + 아 gộp thành 가 → 가 주세요.'},
{g:19, q:'더워요. 창문 좀 ___ 주세요. (열다)', o:['열어','열아','여러','열으'], a:0, r:'deowoyo. changmun jom yeoreo juseyo', vi:'Nóng quá. Làm ơn mở cửa sổ giúp tôi.', why:'열 có nguyên âm ㅕ → 어: 열어 주세요.'},
{g:19, q:'가방이 무거워요. 좀 ___ 주세요. (돕다)', o:['도와','돕아','도워','돕어'], a:0, r:'gabangi mugeowoyo. jom dowa juseyo', vi:'Túi nặng quá. Làm ơn giúp tôi với.', why:'돕다 bất quy tắc ㅂ và là trường hợp đặc biệt → 도와 (không phải 도워). Viết liền: 도와주세요.'},
// g20 -(으)러
{g:20, q:'배고파요. 밥 ___ 가요.', o:['먹으러','먹러','먹어러','먹으려'], a:0, r:'baegopayo. bap meogeureo gayo', vi:'Đói quá. Đi ăn cơm thôi.', why:'먹 có batchim → + 으러.'},
{g:20, q:'한국어를 ___ 한국에 왔어요. (배우다)', o:['배우러','배우으러','배워러','배울러'], a:0, r:'hangugeoreul baeureo hanguge wasseoyo', vi:'Tôi đến Hàn Quốc để học tiếng Hàn.', why:'배우 không batchim → + 러.'},
{g:20, q:'주말에 친구 집에 ___ 갈 거예요. (놀다)', o:['놀러','놀으러','노러','놀아러'], a:0, r:'jumare chingu jibe nolleo gal geoyeyo', vi:'Cuối tuần tôi sẽ đến nhà bạn chơi.', why:'Gốc ㄹ chỉ thêm 러: 놀러.'},
{g:20, q:'옷을 ___ 백화점에 가요. (사다)', o:['사러','사으러','살러','사어러'], a:0, r:'oseul sareo baekhwajeome gayo', vi:'Tôi đến trung tâm thương mại để mua quần áo.', why:'사 không batchim → 사러.'},
{g:20, q:'책을 ___ 도서관에 왔어요. (빌리다)', o:['빌리러','빌러','빌리으러','빌려러'], a:0, r:'chaegeul billireo doseogwane wasseoyo', vi:'Tôi đến thư viện để mượn sách.', why:'빌리 không batchim → 빌리러.'},
// g21 -(으)ㄹ까요 · -(으)ㅂ시다
{g:21, q:'같이 점심 ___?', o:['먹을까요','먹까요','먹을게요','먹읍시까'], a:0, r:'gachi jeomsim meogeulkkayo?', vi:'Mình cùng ăn trưa nhé?', why:'Rủ rê bằng câu hỏi: 먹 (batchim) + 을까요. 먹을게요 là “tôi sẽ ăn” (hứa hẹn), không phải câu hỏi.'},
{g:21, q:'시간이 없어요. 택시를 ___.', o:['탑시다','타읍시다','탈시다','탑니까'], a:0, r:'sigani eopseoyo. taeksireul tapsida', vi:'Không có thời gian. Chúng ta đi taxi đi.', why:'타 không batchim → + ㅂ시다 = 탑시다.'},
{g:21, q:'(Thấy phòng nóng) 창문을 ___?', o:['열까요','열을까요','여까요','열어까요'], a:0, r:'changmuneul yeolkkayo?', vi:'Tôi mở cửa sổ nhé?', why:'Gốc ㄹ chỉ thêm 까요: 열까요.'},
{g:21, q:'내일 날씨가 ___? 우산을 가져갈까요?', o:['좋을까요','좋까요','조을까요','좋아까요'], a:0, r:'naeil nalssiga joeulkkayo? usaneul gajyeogalkkayo?', vi:'Ngày mai thời tiết có đẹp không nhỉ? Có nên mang ô không?', why:'Tự hỏi/phỏng đoán: 좋 (batchim) + 을까요.'},
{g:21, q:'자, 이제 회의를 ___.', o:['시작합시다','시작할시다','시작핣시다','시작하읍시다'], a:0, r:'ja, ije hoeuireul sijakapsida', vi:'Nào, giờ chúng ta bắt đầu họp.', why:'시작하 không batchim → + ㅂ시다 = 시작합시다 (người chủ trì nói với cả nhóm).'},
// g22 -고 있다
{g:22, q:'지금 뭐 하___ 있어요?', o:['고','어','는','서'], a:0, r:'jigeum mwo hago isseoyo?', vi:'Bây giờ bạn đang làm gì?', why:'“Đang” = V + 고 있어요.'},
{g:22, q:'요즘 한국어를 배우___ 있어요.', o:['고','어','는','러'], a:0, r:'yojeum hangugeoreul baeugo isseoyo', vi:'Dạo này tôi đang học tiếng Hàn.', why:'Việc đang tiếp diễn trong một giai đoạn → -고 있어요.'},
{g:22, q:'아버지는 신문을 읽고 ___.', o:['계세요','있으세요','있세요','계시요'], a:0, r:'abeojineun sinmuneul ilgo gyeseyo', vi:'Bố tôi đang đọc báo.', why:'Kính ngữ của -고 있다 là -고 계시다 → 계세요.'},
{g:22, q:'어제 저녁 여덟 시에 저는 운동을 하고 ___.', o:['있었어요','있어요','있을 거예요','있으세요'], a:0, r:'eoje jeonyeok yeodeol sie jeoneun undongeul hago isseosseoyo', vi:'Lúc 8 giờ tối qua tôi đang tập thể dục.', why:'Đang làm tại một thời điểm trong quá khứ → -고 있었어요.'},
{g:22, q:'밖에 비가 오___ 있어요. 우산을 가져가세요.', o:['고','아','는','서'], a:0, r:'bakke biga ogo isseoyo. usaneul gajyeogaseyo', vi:'Bên ngoài trời đang mưa. Hãy mang ô theo.', why:'Hiện tượng đang diễn ra → -고 있어요.'},
// g23 보다 · 제일
{g:23, q:'오늘이 어제___ 더 추워요.', o:['보다','부터','까지','에서'], a:0, r:'oneuri eojeboda deo chuwoyo', vi:'Hôm nay lạnh hơn hôm qua.', why:'So sánh hơn: gắn 보다 sau đối tượng bị so sánh (어제).'},
{g:23, q:'지하철이 버스보다 ___. (빠르다)', o:['빨라요','빠라요','빠르어요','빨러요'], a:0, r:'jihacheori beoseuboda ppallayo', vi:'Tàu điện ngầm nhanh hơn xe buýt.', why:'빠르다 là bất quy tắc 르 → 빨라요.'},
{g:23, q:'과일 중에서 딸기를 ___ 좋아해요.', o:['제일','보다','더러','가장을'], a:0, r:'gwail jungeseo ttalgireul jeil joahaeyo', vi:'Trong các loại quả, tôi thích dâu tây nhất.', why:'Phạm vi 중에서 + 제일 (nhất).'},
{g:23, q:'형은 저___ 키가 커요.', o:['보다','보다가','부터','한테'], a:0, r:'hyeongeun jeoboda kiga keoyo', vi:'Anh tôi cao hơn tôi.', why:'“Hơn tôi” → 저보다.'},
{g:23, q:'베트남에서 어느 도시가 ___ 커요?', o:['제일','보다','더러','만'], a:0, r:'beteunameseo eoneu dosiga jeil keoyo?', vi:'Ở Việt Nam thành phố nào lớn nhất?', why:'Hỏi “nhất” trong một phạm vi → 제일.'},
// g24 -(으)ㄹ 수 있다/없다
{g:24, q:'저는 한국어를 ___ 수 있어요.', o:['할','하는','해','하을'], a:0, r:'jeoneun hangugeoreul hal su isseoyo', vi:'Tôi có thể nói tiếng Hàn.', why:'하 không batchim → 할 수 있어요.'},
{g:24, q:'(Biển cấm hút thuốc) 여기에서 담배를 피울 수 ___.', o:['없어요','있어요','아니에요','안 돼요'], a:0, r:'yeogieseo dambaereul piul su eopseoyo', vi:'Ở đây không được hút thuốc.', why:'Không được phép/không thể → -(으)ㄹ 수 없어요.'},
{g:24, q:'카드로 계산___ 있어요?', o:['할 수','하는 수','할 줄','해서'], a:0, r:'kadeuro gyesanhal su isseoyo?', vi:'Có thể thanh toán bằng thẻ không?', why:'Hỏi khả năng/khả thi → 할 수 있어요. -(으)ㄹ 줄 đi với 알다/모르다, không đi với 있다.'},
{g:24, q:'이 문제를 ___ 수 있어요? (풀다)', o:['풀','풀을','푸를','풀는'], a:0, r:'i munjereul pul su isseoyo?', vi:'Bạn có thể giải bài này không?', why:'Gốc ㄹ giữ nguyên: 풀 수 있어요 (không thêm 을).'},
{g:24, q:'저는 한 시간 동안 ___ 수 있어요. (걷다)', o:['걸을','걷을','걸','걷는'], a:0, r:'jeoneun han sigan dongan georeul su isseoyo', vi:'Tôi có thể đi bộ trong một tiếng.', why:'걷다 bất quy tắc ㄷ: trước 을, ㄷ → ㄹ: 걸을 수 있어요.'},
// g25 -아서/어서
{g:25, q:'배가 ___ 병원에 갔어요. (아프다)', o:['아파서','아프어서','아팠어서','아프서'], a:0, r:'baega apaseo byeongwone gasseoyo', vi:'Vì đau bụng nên tôi đã đi bệnh viện.', why:'아프다 rơi ㅡ + 아서 → 아파서. Không chia quá khứ trước -아서.'},
{g:25, q:'회의에 ___ 죄송합니다. (늦다)', o:['늦어서','늦었어서','늦으니까','늦고'], a:0, r:'hoeuie neujeoseo joesonghamnida', vi:'Xin lỗi vì đã đến họp muộn.', why:'Lời xin lỗi dùng -아서/어서, không dùng -(으)니까; và không nói 늦었어서.'},
{g:25, q:'시장에 ___ 과일을 샀어요. (가다)', o:['가서','가러','갔어서','가면'], a:0, r:'sijange gaseo gwaireul sasseoyo', vi:'Tôi đi chợ rồi mua hoa quả.', why:'Trình tự: đến nơi rồi làm việc ở đó → -아서/어서.'},
{g:25, q:'처음 뵙겠습니다. ___ 반갑습니다.', o:['만나서','만나고','만났어서','만나니까'], a:0, r:'cheoeum boepgetseumnida. mannaseo bangapseumnida', vi:'Rất hân hạnh. Rất vui được gặp anh/chị.', why:'Câu cố định 만나서 반갑습니다: vì được gặp nên vui (lý do → -아서).'},
{g:25, q:'어제는 비가 많이 ___ 집에 있었어요. (오다)', o:['와서','오아서','왔어서','오서'], a:0, r:'eojeneun biga mani waseo jibe isseosseoyo', vi:'Hôm qua mưa nhiều nên tôi ở nhà.', why:'오 + 아서 → 와서; thì quá khứ chỉ chia ở cuối câu (있었어요).'},
// g26 -(으)니까
{g:26, q:'비가 ___ 우산을 가져가세요.', o:['오니까','와서','오으니까','왔으니까요'], a:0, r:'biga onikka usaneul gajyeogaseyo', vi:'Trời mưa nên hãy mang ô theo.', why:'Vế sau là mệnh lệnh (-세요) → phải dùng -(으)니까, không dùng -아서.'},
{g:26, q:'시간이 ___ 택시를 탑시다.', o:['없으니까','없어서','없니까','없으까'], a:0, r:'sigani eopseunikka taeksireul tapsida', vi:'Không có thời gian nên chúng ta đi taxi đi.', why:'Vế sau là rủ rê (-ㅂ시다) → -(으)니까; 없 có batchim → 없으니까.'},
{g:26, q:'오늘은 ___ 내일 만나요. (바쁘다)', o:['바쁘니까','바빠니까','바쁘으니까','바쁜니까'], a:0, r:'oneureun bappeunikka naeil mannayo', vi:'Hôm nay tôi bận nên mai gặp nhé.', why:'바쁘 không batchim → + 니까 (-니까 bắt đầu bằng phụ âm nên ㅡ không rơi).'},
{g:26, q:'회사가 ___ 버스를 타세요. (멀다)', o:['머니까','멀으니까','멀니까','멀어니까'], a:0, r:'hoesaga meonikka beoseureul taseyo', vi:'Công ty xa nên hãy đi xe buýt.', why:'Gốc ㄹ gặp ㄴ thì ㄹ rơi: 멀 + 니까 → 머니까.'},
{g:26, q:'날씨가 ___ 같이 산책할까요?', o:['좋으니까','좋아서','좋니까','조으니까'], a:0, r:'nalssiga joeunikka gachi sanchaekalkkayo?', vi:'Trời đẹp nên mình cùng đi dạo nhé?', why:'Vế sau là rủ rê (-ㄹ까요) → -(으)니까, không dùng -아서.'},
// g27 -아/어야 하다
{g:27, q:'내일 일찍 ___ 해요. (일어나다)', o:['일어나야','일어나어야','일어나서','일어날야'], a:0, r:'naeil iljjik ireonaya haeyo', vi:'Ngày mai tôi phải dậy sớm.', why:'일어나 + 아야 → 일어나야 (ㅏ + ㅏ gộp).'},
{g:27, q:'오늘까지 보고서를 ___ 해요.', o:['끝내야','끝내어야요','끝나야','끝내서'], a:0, r:'oneulkkaji bogoseoreul kkeunnaeya haeyo', vi:'Tôi phải hoàn thành báo cáo trong hôm nay.', why:'Có tân ngữ 보고서를 → dùng ngoại động từ 끝내다 → 끝내야. 끝나다 là nội động từ (tự kết thúc).'},
{g:27, q:'한국에서 일하려면 비자를 ___ 돼요. (받다)', o:['받아야','받어야','받야','받아서'], a:0, r:'hangugeseo ilharyeomyeon bijareul badaya dwaeyo', vi:'Muốn làm việc ở Hàn Quốc thì phải có visa.', why:'받 có nguyên âm ㅏ → 받아야 돼요.'},
{g:27, q:'시험이 있어서 매일 한국어를 ___ 해요.', o:['공부해야','공부하야','공부하어야','공부했야'], a:0, r:'siheomi isseoseo maeil hangugeoreul gongbuhaeya haeyo', vi:'Vì sắp thi nên ngày nào tôi cũng phải học tiếng Hàn.', why:'하다 → 해야 해요. “하야” là lỗi hay gặp.'},
{g:27, q:'이번 회의에는 모두 꼭 ___ 해요.', o:['참석해야','참석하야','참석해서','참석하고'], a:0, r:'ibeon hoeuieneun modu kkok chamseokaeya haeyo', vi:'Cuộc họp lần này mọi người nhất định phải tham dự.', why:'Nghĩa vụ “phải” → 참석해야 해요.'},
// g28 -(으)면
{g:28, q:'시간이 ___ 같이 가요.', o:['있으면','있면','있어면','있을면'], a:0, r:'sigani isseumyeon gachi gayo', vi:'Nếu có thời gian thì đi cùng nhé.', why:'있 có batchim → + 으면.'},
{g:28, q:'돈이 ___ 여행하고 싶어요.', o:['많으면','많면','만으면','많아면'], a:0, r:'doni maneumyeon yeohaenghago sipeoyo', vi:'Nếu có nhiều tiền, tôi muốn đi du lịch.', why:'많 có batchim → + 으면 (đọc [마느면]).'},
{g:28, q:'___ 선생님께 물어보세요. (모르다)', o:['모르면','몰으면','몰라면','모르으면'], a:0, r:'moreumyeon seonsaengnimkke mureoboseyo', vi:'Nếu không biết thì hãy hỏi thầy/cô.', why:'모르 không batchim → + 면. Bất quy tắc 르 chỉ xảy ra trước 아/어.'},
{g:28, q:'날씨가 ___ 에어컨을 켜세요. (덥다)', o:['더우면','덥으면','덥면','더워면'], a:0, r:'nalssiga deoumyeon eeokeoneul kyeoseyo', vi:'Nếu trời nóng thì hãy bật điều hòa.', why:'덥다 bất quy tắc ㅂ: ㅂ + 으 → 우: 더우면.'},
{g:28, q:'서울에 ___ 연락해 주세요. (오다)', o:['오면','와면','오으면','왔면'], a:0, r:'seoure omyeon yeollakae juseyo', vi:'Nếu đến Seoul thì hãy liên lạc với tôi.', why:'오 không batchim → 오면.'},
// g29 -아/어 보다
{g:29, q:'이 옷을 ___ 보세요. (입다)', o:['입어','입아','입','입으'], a:0, r:'i oseul ibeo boseyo', vi:'Hãy mặc thử cái áo này.', why:'입 (nguyên âm ㅣ) + 어 보세요.'},
{g:29, q:'김치를 먹어 ___?', o:['봤어요','봤요','보었어요','봐었어요'], a:0, r:'gimchireul meogeo bwasseoyo?', vi:'Bạn đã từng ăn kim chi chưa?', why:'Kinh nghiệm → -아/어 봤어요 (보 + 았어요 → 봤어요).'},
{g:29, q:'한국에 ___ 봤어요?', o:['가','가아','가서','갔어'], a:0, r:'hanguge ga bwasseoyo?', vi:'Bạn đã từng đến Hàn Quốc chưa?', why:'가 + 아 gộp thành 가 → 가 봤어요.'},
{g:29, q:'이 음식 한번 ___ 보세요. 맛있어요.', o:['먹어','먹아','먹으','먹어서'], a:0, r:'i eumsik hanbeon meogeo boseyo. masisseoyo', vi:'Hãy ăn thử món này một lần xem. Ngon lắm.', why:'먹 (nguyên âm ㅓ) + 어 보세요.'},
{g:29, q:'한국 노래를 ___ 봤어요? (부르다)', o:['불러','부러','부르어','불르어'], a:0, r:'hanguk noraereul bulleo bwasseoyo?', vi:'Bạn đã từng hát bài hát tiếng Hàn chưa?', why:'부르다 bất quy tắc 르 → 불러.'},
// g30 -기 전에 · -(으)ㄴ 후에
{g:30, q:'___ 전에 샤워를 해요. (자다)', o:['자기','자는','잔','자고'], a:0, r:'jagi jeone syaworeul haeyo', vi:'Tôi tắm trước khi đi ngủ.', why:'“Trước khi” = V + 기 전에.'},
{g:30, q:'밥을 ___ 후에 약을 드세요.', o:['먹은','먹는','먹기','먹을'], a:0, r:'babeul meogeun hue yageul deuseyo', vi:'Hãy uống thuốc sau khi ăn.', why:'“Sau khi” = V + (으)ㄴ 후에; 먹 có batchim → 먹은.'},
{g:30, q:'회의 ___ 자료를 확인해 주세요.', o:['전에','기 전에','에 전에','전으로'], a:0, r:'hoeui jeone jaryoreul hwaginhae juseyo', vi:'Trước cuộc họp, xin hãy kiểm tra tài liệu.', why:'Sau DANH TỪ dùng thẳng 전에 (회의 전에); -기 전에 chỉ dùng sau động từ.'},
{g:30, q:'한국에 ___ 전에 한국어를 공부했어요. (오다)', o:['오기','왔기','온','오는'], a:0, r:'hanguge ogi jeone hangugeoreul gongbuhaesseoyo', vi:'Trước khi đến Hàn Quốc, tôi đã học tiếng Hàn.', why:'Không chia quá khứ trước -기 전에 (왔기 là sai); thì quá khứ nằm ở cuối câu.'},
{g:30, q:'일이 ___ 후에 뭐 할 거예요? (끝나다)', o:['끝난','끝나는','끝나기','끝났은'], a:0, r:'iri kkeunnan hue mwo hal geoyeyo?', vi:'Sau khi xong việc bạn sẽ làm gì?', why:'끝나 không batchim → + ㄴ 후에 = 끝난 후에.'},
// g31 định ngữ
{g:31, q:'저는 ___ 음식을 좋아해요. (맵다)', o:['매운','맵은','맵는','매워'], a:0, r:'jeoneun maeun eumsigeul joahaeyo', vi:'Tôi thích đồ ăn cay.', why:'Tính từ + (으)ㄴ; 맵다 bất quy tắc ㅂ → 매운.'},
{g:31, q:'어제 ___ 영화가 재미있었어요. (보다)', o:['본','보는','볼','봤는'], a:0, r:'eoje bon yeonghwaga jaemiisseosseoyo', vi:'Bộ phim tôi xem hôm qua hay.', why:'Hành động đã xảy ra (어제) → định ngữ quá khứ V + (으)ㄴ: 본.'},
{g:31, q:'이것은 제가 어제 ___ 케이크예요. (만들다)', o:['만든','만들은','만든은','만들는'], a:0, r:'igeoseun jega eoje mandeun keikeuyeyo', vi:'Đây là cái bánh tôi làm hôm qua.', why:'Gốc ㄹ gặp ㄴ thì ㄹ rơi: 만들 + ㄴ → 만든.'},
{g:31, q:'저는 ___ 사람을 좋아해요. (재미있다)', o:['재미있는','재미있은','재미있','재미있을'], a:0, r:'jeoneun jaemiinneun sarameul joahaeyo', vi:'Tôi thích người vui tính.', why:'Tính từ có đuôi 있다/없다 dùng -는: 재미있는 (đọc [재미인는]).'},
{g:31, q:'제 동생은 ___ 머리를 좋아해요. (길다)', o:['긴','길은','길는','기는'], a:0, r:'je dongsaengeun gin meorireul joahaeyo', vi:'Em tôi thích tóc dài.', why:'Tính từ gốc ㄹ: bỏ ㄹ + ㄴ → 긴.'},
{g:31, q:'지금 ___ 노래가 뭐예요? (듣다)', o:['듣는','들는','듣은','드는'], a:0, r:'jigeum deunneun noraega mwoyeyo?', vi:'Bài hát bạn đang nghe là bài gì?', why:'Hiện tại → V + 는. -는 bắt đầu bằng phụ âm nên 듣 giữ nguyên (đọc [든는]).'},
// g32 kính ngữ
{g:32, q:'할아버지께서 ___.', o:['주무세요','자세요','자요','주무어요'], a:0, r:'harabeojikkeseo jumuseyo', vi:'Ông đang ngủ.', why:'Kính ngữ của 자다 là 주무시다 → 주무세요.'},
{g:32, q:'사장님께서는 지금 회의실에 ___.', o:['계십니다','있으십니다','있습니다','계시습니다'], a:0, r:'sajangnimkkeseoneun jigeum hoeuisire gyesimnida', vi:'Giám đốc hiện đang ở phòng họp.', why:'“Ở” (kính ngữ) = 계시다 → trang trọng 계십니다. Chủ ngữ có 께서 mà dùng 있습니다 là không khớp.'},
{g:32, q:'어머니, 저녁 ___?', o:['드셨어요','드세었어요','먹셨어요','드시었요'], a:0, r:'eomeoni, jeonyeok deusyeosseoyo?', vi:'Mẹ ơi, mẹ đã ăn tối chưa ạ?', why:'드시 + 었어요 → 드셨어요.'},
{g:32, q:'우리 선생님___ 한국 분이세요.', o:['께서는','께는','이는','께서가'], a:0, r:'uri seonsaengnimkkeseoneun hanguk buniseyo', vi:'Thầy/cô của chúng tôi là người Hàn Quốc.', why:'Chủ ngữ là bề trên → 께서(는) thay 이/가 (은/는). 께 là trợ từ “cho” (thay 에게).'},
{g:32, q:'할아버지는 지금 방에 ___.', o:['계세요','있으세요','있세요','계셔세요'], a:0, r:'harabeojineun jigeum bange gyeseyo', vi:'Ông hiện đang ở trong phòng.', why:'“Ở” (tồn tại) của người bề trên → 계시다. 있으세요 dùng cho nghĩa “có” (시간이 있으세요?).'},
{g:32, q:'제가 부장님께 서류를 ___.', o:['드렸어요','주셨어요','드셨어요','주었으세요'], a:0, r:'jega bujangnimkke seoryureul deuryeosseoyo', vi:'Tôi đã đưa giấy tờ cho trưởng phòng.', why:'MÌNH đưa cho người trên → 드리다 (khiêm nhường). 주셨어요 nghĩa là người trên đưa.'},
{g:32, q:'(Tự giới thiệu) 저는 김민수___.', o:['예요','이세요','세요','이십니다'], a:0, r:'jeoneun gimminsuyeyo', vi:'Tôi là Kim Minsu.', why:'Không dùng kính ngữ -(으)시- cho bản thân. 민수 không batchim → 예요.'},
// g33 bất quy tắc
{g:33, q:'오늘은 날씨가 너무 ___. (덥다)', o:['더워요','덥어요','더버요','더와요'], a:0, r:'oneureun nalssiga neomu deowoyo', vi:'Hôm nay trời nóng quá.', why:'Bất quy tắc ㅂ: ㅂ → 우 rồi + 어요 → 더워요.'},
{g:33, q:'저는 매일 아침 음악을 ___. (듣다)', o:['들어요','듣어요','드러요','들러요'], a:0, r:'jeoneun maeil achim eumageul deureoyo', vi:'Sáng nào tôi cũng nghe nhạc.', why:'Bất quy tắc ㄷ: ㄷ → ㄹ trước nguyên âm → 들어요.'},
{g:33, q:'이 단어의 뜻을 ___. (모르다)', o:['몰라요','모라요','모르어요','몰러요'], a:0, r:'i daneoui tteuseul mollayo', vi:'Tôi không biết nghĩa của từ này.', why:'Bất quy tắc 르: 모르 + 아요 → 몰라요 (âm tiết trước có ㅗ nên dùng 라).'},
{g:33, q:'이 옷이 저한테 좀 ___. (크다)', o:['커요','크어요','카요','컸요'], a:0, r:'i osi jeohante jom keoyo', vi:'Cái áo này hơi rộng với tôi.', why:'Rơi ㅡ: 크 + 어요 → 커요.'},
{g:33, q:'한국어 공부가 생각보다 ___. (쉽다)', o:['쉬워요','쉽어요','쉬와요','쉽워요'], a:0, r:'hangugeo gongbuga saenggakboda swiwoyo', vi:'Học tiếng Hàn dễ hơn tôi nghĩ.', why:'Bất quy tắc ㅂ → 쉬워요.'},
{g:33, q:'어제 공원에서 많이 ___. (걷다)', o:['걸었어요','걷었어요','걸었요','거렀어요'], a:0, r:'eoje gongwoneseo mani georeosseoyo', vi:'Hôm qua tôi đã đi bộ nhiều ở công viên.', why:'Bất quy tắc ㄷ → 걸 + 었어요.'},
{g:33, q:'추워요. 문을 좀 ___. (닫다)', o:['닫아요','다다요','닫어요','달어요'], a:0, r:'chuwoyo. muneul jom dadayo', vi:'Lạnh quá. Đóng cửa lại chút đi.', why:'Bẫy: 닫다 là động từ QUY TẮC (khác 듣다) → 닫아요.'},
// g:-1 lượng từ, hệ số đếm, từ vựng theo ngữ cảnh
{g:-1, q:'서점에서 책 세 ___ 샀어요.', o:['권','장','잔','대'], a:0, r:'seojeomeseo chaek se gwon sasseoyo', vi:'Tôi đã mua 3 quyển sách ở hiệu sách.', why:'Sách đếm bằng 권.'},
{g:-1, q:'종이 두 ___ 주세요.', o:['장','권','병','마리'], a:0, r:'jongi du jang juseyo', vi:'Cho tôi 2 tờ giấy.', why:'Vật mỏng, phẳng (giấy, vé, ảnh) đếm bằng 장.'},
{g:-1, q:'맥주 한 ___ 주세요. (loại chai)', o:['병','장','권','명'], a:0, r:'maekju han byeong juseyo', vi:'Cho tôi một chai bia.', why:'Chai → 병 (cốc là 잔).'},
{g:-1, q:'집에 고양이가 두 ___ 있어요.', o:['마리','명','개','대'], a:0, r:'jibe goyangiga du mari isseoyo', vi:'Nhà tôi có 2 con mèo.', why:'Động vật đếm bằng 마리. 명 chỉ dùng cho người.'},
{g:-1, q:'우리 집에는 차가 한 ___ 있어요.', o:['대','개','장','마리'], a:0, r:'uri jibeneun chaga han dae isseoyo', vi:'Nhà tôi có một chiếc ô tô.', why:'Xe cộ, máy móc đếm bằng 대.'},
{g:-1, q:'(Nhân viên nhà hàng hỏi) 손님, 몇 ___이세요?', o:['분','개','마리','권'], a:0, r:'sonnim, myeot buniseyo?', vi:'Quý khách đi mấy người ạ?', why:'Kính ngữ đếm người là 분 (đi với 이세요).'},
{g:-1, q:'저는 이 영화를 세 ___ 봤어요.', o:['번','개','장','권'], a:0, r:'jeoneun i yeonghwareul se beon bwasseoyo', vi:'Tôi đã xem bộ phim này 3 lần.', why:'Số lần → số thuần Hàn + 번.'},
{g:-1, q:'사무실은 오 ___에 있어요.', o:['층','잔','개','명'], a:0, r:'samusireun o cheunge isseoyo', vi:'Văn phòng ở tầng 5.', why:'Tầng → số Hán Hàn + 층 (오 층).'},
{g:-1, q:'A: 지금 몇 ___예요? B: 세 시예요.', o:['시','살','명','권'], a:0, r:'jigeum myeot siyeyo? se siyeyo', vi:'A: Bây giờ là mấy giờ? B: 3 giờ.', why:'Hỏi giờ: 몇 시예요? Các lượng từ có batchim phải đi với 이에요, và nghĩa cũng không khớp.'},
{g:-1, q:'저는 스물여섯 ___이에요.', o:['살','세','시','명'], a:0, r:'jeoneun seumullyeoseot sarieyo', vi:'Tôi 26 tuổi.', why:'Số thuần Hàn + 살. 세 đi với số Hán Hàn (이십육 세) và thường dùng trong văn bản.'},
{g:-1, q:'저는 한국에서 일 ___ 동안 살았어요.', o:['년','해','살','달'], a:0, r:'jeoneun hangugeseo il lyeon dongan sarasseoyo', vi:'Tôi đã sống ở Hàn Quốc một năm.', why:'Số Hán Hàn + 년 (일 년). Nếu dùng 해/달 thì phải là số thuần Hàn: 한 해, 한 달.'},
{g:-1, q:'회의는 삼십 ___ 동안 했어요.', o:['분','시','초간','번'], a:0, r:'hoeuineun samsip bun dongan haesseoyo', vi:'Cuộc họp kéo dài 30 phút.', why:'Phút → số Hán Hàn + 분.'},
{g:-1, q:'이 사과는 한 개에 천 ___이에요.', o:['원','돈','값','개'], a:0, r:'i sagwaneun han gaee cheon wonieyo', vi:'Táo này 1.000 won một quả.', why:'Đơn vị tiền Hàn là 원, dùng số Hán Hàn.'},
{g:-1, q:'내일 오후 ___ 시에 만나요. (4 giờ)', o:['네','넷','사','너'], a:0, r:'naeil ohu ne sie mannayo', vi:'Mai gặp nhau lúc 4 giờ chiều nhé.', why:'Giờ dùng số thuần Hàn; 넷 trước lượng từ → 네. 사 시 là sai hệ số.'},
{g:-1, q:'제 생일은 ___ 십일이에요. (ngày 10 tháng 6)', o:['유월','육월','여섯 월','륙월'], a:0, r:'je saengireun yuwol sibirieyo', vi:'Sinh nhật tôi là ngày 10 tháng 6.', why:'Tháng 6 đọc và viết đặc biệt là 유월 (bỏ ㄱ).'},
{g:-1, q:'한국의 개천절은 ___ 삼일이에요. (ngày 3 tháng 10)', o:['시월','십월','열월','십 월'], a:0, r:'hangugui gaecheonjeoreun siwol samirieyo', vi:'Ngày lễ Khai thiên của Hàn Quốc là ngày 3 tháng 10.', why:'Tháng 10 đọc và viết là 시월 (bỏ ㅂ).'},
{g:-1, q:'제 방은 ___ 층에 있어요. (tầng 3)', o:['삼','세','셋','석'], a:0, r:'je bangeun sam cheunge isseoyo', vi:'Phòng tôi ở tầng 3.', why:'층 dùng số Hán Hàn → 삼 층.'},
{g:-1, q:'오늘 ___이 있어서 늦게 퇴근해요.', o:['야근','휴가','출근','퇴사'], a:0, r:'oneul yageuni isseoseo neutge toegeunhaeyo', vi:'Hôm nay phải tăng ca nên tôi về muộn.', why:'야근 = làm thêm buổi tối → tan làm muộn. (휴가 không batchim phải đi với 가.)'},
{g:-1, q:'다음 주에 부산으로 ___을 가요.', o:['출장','휴가','회의','연봉'], a:0, r:'daeum jue busaneuro chuljangeul gayo', vi:'Tuần sau tôi đi công tác Busan.', why:'출장(을) 가다 = đi công tác. 휴가, 회의 không batchim nên không đi với 을.'},
{g:-1, q:'면접을 보기 전에 ___를 보내 주세요.', o:['이력서','연봉','야근','매출'], a:0, r:'myeonjeobeul bogi jeone iryeokseoreul bonae juseyo', vi:'Trước khi phỏng vấn, hãy gửi CV.', why:'Hồ sơ gửi trước phỏng vấn là 이력서 (CV); các từ còn lại có batchim nên cũng không đi với 를.'},
{g:-1, q:'게임에 ___가 있어요. 빨리 수정해 주세요.', o:['버그','매출','연봉','회의'], a:0, r:'geime beogeuga isseoyo. ppalli sujeonghae juseyo', vi:'Game có lỗi. Hãy sửa nhanh giúp.', why:'Thứ cần “수정” (sửa) là 버그 (lỗi).'},
{g:-1, q:'새 버전은 다음 달에 ___할 예정이에요.', o:['출시','출장','출근','출발'], a:0, r:'sae beojeoneun daeum dare chulsihal yejeongieyo', vi:'Phiên bản mới dự kiến phát hành vào tháng sau.', why:'Phát hành sản phẩm = 출시하다. Các từ 출- khác: công tác, đi làm, xuất phát.'},
{g:-1, q:'게임이 잘 팔려서 ___이 많이 늘었어요.', o:['매출','휴가','이력서','퇴근'], a:0, r:'geimi jal pallyeoseo maechuri mani neureosseoyo', vi:'Game bán chạy nên doanh thu tăng nhiều.', why:'Bán chạy → 매출 (doanh thu) tăng.'},
{g:-1, q:'회의가 끝나면 ___을 이메일로 보내 주세요.', o:['회의록','회의실','의자','출근'], a:0, r:'hoeuiga kkeunnamyeon hoeuirogeul imeillo bonae juseyo', vi:'Họp xong hãy gửi biên bản họp qua email.', why:'Gửi qua email sau cuộc họp → 회의록 (biên bản họp).'},
{g:-1, q:'팀장님, 보고서 작성을 ___했어요. 확인해 주세요.', o:['완료','출시','면접','연봉'], a:0, r:'timjangnim, bogoseo jakseongeul wallyohaesseoyo. hwaginhae juseyo', vi:'Trưởng nhóm ơi, em đã viết xong báo cáo. Anh/chị xem giúp ạ.', why:'완료하다 = hoàn thành.'},
{g:-1, q:'가격을 알고 싶어요. ___를 보내 주세요.', o:['견적서','선하증권','원산지','관세'], a:0, r:'gagyeogeul algo sipeoyo. gyeonjeokseoreul bonae juseyo', vi:'Tôi muốn biết giá. Hãy gửi bảng báo giá.', why:'Muốn biết giá → 견적서 (bảng báo giá).'},
{g:-1, q:'최소 주문 ___은 오백 개입니다.', o:['수량','단가','납기','세관'], a:0, r:'choeso jumun suryangeun obaek gaeimnida', vi:'Số lượng đặt hàng tối thiểu là 500 chiếc.', why:'MOQ = 최소 주문 수량.'},
{g:-1, q:'물건이 한국에 도착하면 ___에서 통관 절차를 밟아야 해요.', o:['세관','공장','은행','백화점'], a:0, r:'mulgeoni hanguge dochakamyeon segwaneseo tonggwan jeolchareul balbaya haeyo', vi:'Hàng đến Hàn Quốc thì phải làm thủ tục thông quan ở hải quan.', why:'Thông quan làm tại 세관 (hải quan).'},
{g:-1, q:'대금은 ___으로 결제하겠습니다. (L/C)', o:['신용장','견적서','포장','납기'], a:0, r:'daegeumeun sinyongjangeuro gyeoljehagetseumnida', vi:'Chúng tôi sẽ thanh toán tiền hàng bằng L/C.', why:'L/C = 신용장 (thư tín dụng).'},
{g:-1, q:'___는 다음 달 15일입니다. 그때까지 꼭 보내 주세요.', o:['납기','단가','관세','통관'], a:0, r:'napgineun daeum dal siboirimnida. geuttaekkaji kkok bonae juseyo', vi:'Hạn giao hàng là ngày 15 tháng sau. Nhất định gửi trước ngày đó.', why:'Thời hạn giao hàng = 납기.'},
{g:-1, q:'물건이 깨지면 안 돼요. ___을 튼튼하게 해 주세요.', o:['포장','송금','수출','계약'], a:0, r:'mulgeoni kkaejimyeon an dwaeyo. pojangeul teunteunhage hae juseyo', vi:'Hàng không được vỡ. Hãy đóng gói chắc chắn.', why:'Chống vỡ → 포장 (đóng gói).'},
{g:-1, q:'어제 거래처에 잔금을 ___했어요.', o:['송금','선적','통관','포장'], a:0, r:'eoje georaechee jangeumeul songgeumhaesseoyo', vi:'Hôm qua tôi đã chuyển số tiền còn lại cho đối tác.', why:'Tiền → 송금 (chuyển tiền).'},
{g:-1, q:'이 제품은 베트남에서 만들었어요. ___ 증명서를 준비했어요.', o:['원산지','세관','보험','가격'], a:0, r:'i jepumeun beteunameseo mandeureosseoyo. wonsanji jeungmyeongseoreul junbihaesseoyo', vi:'Sản phẩm này làm tại Việt Nam. Tôi đã chuẩn bị giấy chứng nhận xuất xứ.', why:'Nơi sản xuất → 원산지 증명서 (C/O).'},
{g:-1, q:'베트남은 한국에 커피를 많이 ___해요.', o:['수출','수입','통관','발주'], a:0, r:'beteunameun hanguge keopireul mani suchulhaeyo', vi:'Việt Nam xuất khẩu nhiều cà phê sang Hàn Quốc.', why:'Bán ra nước ngoài (sang 한국에) → 수출. 수입 là mua vào.'},
{g:-1, q:'한국은 베트남에서 새우를 ___해요.', o:['수입','수출','견적','배송'], a:0, r:'hangugeun beteunameseo saeureul suipaeyo', vi:'Hàn Quốc nhập khẩu tôm từ Việt Nam.', why:'Mua vào từ nước khác (베트남에서) → 수입.'},
{g:-1, q:'화물을 부산항에서 배에 ___했어요.', o:['선적','송금','견적','환불'], a:0, r:'hwamureul busanhangeseo baee seonjeokaesseoyo', vi:'Hàng đã được xếp lên tàu ở cảng Busan.', why:'Xếp hàng lên tàu = 선적.'},
{g:-1, q:'___이 올라서 수입 원가가 비싸졌어요.', o:['환율','단가','포장','선적'], a:0, r:'hwanyuri ollaseo suip wongaga bissajyeosseoyo', vi:'Tỷ giá tăng nên giá vốn hàng nhập khẩu đắt lên.', why:'환율 = tỷ giá (đọc [화뉼]); các từ không batchim như 단가 phải đi với 가.'},
{g:-1, q:'어제 친구에게 이메일을 ___. (쓰다)', o:['썼어요','쓰었어요','쌌어요','썼요'], a:0, r:'eoje chinguege imeireul sseosseoyo', vi:'Hôm qua tôi đã viết email cho bạn.', why:'Rơi ㅡ: 쓰 + 었어요 → 썼어요. 쌌어요 là quá khứ của 싸다.'},
{g:-1, q:'가방이 너무 ___. 혼자 들 수 없어요. (무겁다)', o:['무거워요','무겁어요','무거와요','무거어요'], a:0, r:'gabangi neomu mugeowoyo. honja deul su eopseoyo', vi:'Túi nặng quá. Tôi không xách một mình được.', why:'Bất quy tắc ㅂ → 무거워요.'},
{g:-1, q:'길을 몰라서 경찰에게 ___. (묻다 – hỏi)', o:['물어봤어요','묻어봤어요','무러봤어요','묻었봤어요'], a:0, r:'gireul mollaseo gyeongchalege mureobwasseoyo', vi:'Không biết đường nên tôi đã hỏi cảnh sát.', why:'묻다 (hỏi) bất quy tắc ㄷ → 물어; 물어보다 = hỏi thử.'},
{g:-1, q:'이 가방은 저 가방과 색이 ___. (다르다)', o:['달라요','다라요','다르어요','달러요'], a:0, r:'i gabangeun jeo gabanggwa saegi dallayo', vi:'Cái túi này khác màu với cái túi kia.', why:'Bất quy tắc 르 → 달라요.'},
{g:-1, q:'어제는 너무 ___ 일찍 잤어요. (피곤하다)', o:['피곤해서','피곤하서','피곤하어서','피곤했어서'], a:0, r:'eojeneun neomu pigonhaeseo iljjik jasseoyo', vi:'Hôm qua mệt quá nên tôi ngủ sớm.', why:'하다 → 해서; không chia quá khứ trước -아서/어서.'},
{g:-1, q:'안녕하세요. ___ 뵙겠습니다.', o:['처음','먼저','많이','같이'], a:0, r:'annyeonghaseyo. cheoeum boepgetseumnida', vi:'Xin chào. Rất hân hạnh được gặp (lần đầu).', why:'Câu chào lần đầu gặp cố định: 처음 뵙겠습니다.'},
{g:-1, q:'약속 시간에 늦어서 ___.', o:['죄송합니다','감사합니다','축하합니다','반갑습니다'], a:0, r:'yaksok sigane neujeoseo joesonghamnida', vi:'Xin lỗi vì đã trễ giờ hẹn.', why:'Đến muộn → xin lỗi: 죄송합니다.'},
{g:-1, q:'생일 ___!', o:['축하해요','감사해요','죄송해요','반가워요'], a:0, r:'saengil chukahaeyo', vi:'Chúc mừng sinh nhật!', why:'Chúc mừng = 축하하다 (đọc [추카해요]).'},
{g:-1, q:'저는 매일 지하철을 ___ 회사에 가요.', o:['타고','타면','타러','탈'], a:0, r:'jeoneun maeil jihacheoreul tago hoesae gayo', vi:'Hằng ngày tôi đi tàu điện ngầm đến công ty.', why:'Phương tiện “đi bằng…” → N을/를 타고 가다.'}
];

const KDIALOGS = [
{t:'Tự giới thiệu', s:'Lần đầu gặp mặt · 해요체 lịch sự', l:[
 ['A','안녕하세요. 처음 뵙겠습니다.','annyeonghaseyo. cheoeum boepgetseumnida','Xin chào. Rất hân hạnh được gặp anh/chị.'],
 ['B','안녕하세요. 저는 김지수예요. 이름이 뭐예요?','annyeonghaseyo. jeoneun gim jisuyeyo. ireumi mwoyeyo?','Xin chào. Tôi là Kim Jisu. Bạn tên là gì?'],
 ['A','저는 응우옌 마이예요. 베트남 사람이에요.','jeoneun eunguyen maiyeyo. beteunam saramieyo','Tôi là Nguyễn Mai. Tôi là người Việt Nam.'],
 ['B','아, 그래요? 한국에는 언제 왔어요?','a, geuraeyo? hangugeneun eonje wasseoyo?','À, vậy à? Bạn đến Hàn Quốc khi nào?'],
 ['A','작년에 왔어요. 지금 한국어를 배우고 있어요.','jangnyeone wasseoyo. jigeum hangugeoreul baeugo isseoyo','Tôi đến năm ngoái. Bây giờ tôi đang học tiếng Hàn.'],
 ['B','한국어를 정말 잘하시네요.','hangugeoreul jeongmal jalhasineyo','Bạn nói tiếng Hàn giỏi thật đấy.'],
 ['A','아니에요. 아직 많이 부족해요. 잘 부탁드립니다.','anieyo. ajik mani bujokaeyo. jal butakdeurimnida','Không đâu ạ. Tôi còn kém nhiều lắm. Mong được giúp đỡ.'],
 ['B','저도 잘 부탁드려요. 만나서 반가워요.','jeodo jal butakdeuryeoyo. mannaseo bangawoyo','Tôi cũng mong được giúp đỡ. Rất vui được gặp bạn.']
]},
{t:'Gọi món ở quán cà phê', s:'Kích cỡ, uống tại chỗ hay mang đi, thanh toán', l:[
 ['직원','어서 오세요. 주문하시겠어요?','eoseo oseyo. jumunhasigesseoyo?','Xin mời vào. Quý khách gọi món ạ?'],
 ['손님','아이스 아메리카노 한 잔하고 카페라테 한 잔 주세요.','aiseu amerikano han janhago kaperate han jan juseyo','Cho tôi một ly Americano đá và một ly cà phê latte.'],
 ['직원','사이즈는 어떻게 해 드릴까요?','saijeuneun eotteoke hae deurilkkayo?','Quý khách lấy cỡ nào ạ?'],
 ['손님','둘 다 큰 사이즈로 주세요.','dul da keun saijeuro juseyo','Cả hai cho tôi cỡ lớn.'],
 ['직원','드시고 가세요? 아니면 가지고 가세요?','deusigo gaseyo? animyeon gajigo gaseyo?','Quý khách dùng tại đây hay mang đi ạ?'],
 ['손님','가지고 갈게요.','gajigo galgeyo','Tôi mang đi.'],
 ['직원','모두 구천 원입니다.','modu gucheon wonimnida','Tổng cộng 9.000 won ạ.'],
 ['손님','카드로 계산할게요.','kadeuro gyesanhalgeyo','Tôi thanh toán bằng thẻ.'],
 ['직원','네, 잠시만 기다려 주세요.','ne, jamsiman gidaryeo juseyo','Vâng, xin chờ một chút ạ.']
]},
{t:'Mua sắm quần áo', s:'Hỏi mẫu, thử đồ, đổi cỡ, mặc cả (ở chợ, cửa hàng nhỏ)', l:[
 ['직원','어서 오세요. 뭘 찾으세요?','eoseo oseyo. mwol chajeuseyo?','Xin mời vào. Anh/chị tìm gì ạ?'],
 ['손님','티셔츠를 사고 싶어요.','tisyeocheureul sago sipeoyo','Tôi muốn mua áo phông.'],
 ['직원','이 티셔츠는 어떠세요? 요즘 인기가 많아요.','i tisyeocheuneun eotteoseyo? yojeum ingiga manayo','Áo này thì sao ạ? Dạo này được ưa chuộng lắm.'],
 ['손님','예쁘네요. 입어 봐도 돼요?','yeppeuneyo. ibeo bwado dwaeyo?','Đẹp nhỉ. Tôi mặc thử được không?'],
 ['직원','네, 탈의실은 저쪽에 있어요.','ne, taruisireun jeojjoge isseoyo','Vâng, phòng thử đồ ở đằng kia ạ.'],
 ['손님','좀 커요. 더 작은 사이즈 있어요?','jom keoyo. deo jageun saijeu isseoyo?','Hơi rộng. Có cỡ nhỏ hơn không?'],
 ['직원','네, 여기 있어요. 이건 이만 오천 원이에요.','ne, yeogi isseoyo. igeon iman ocheon wonieyo','Vâng, đây ạ. Cái này 25.000 won.'],
 ['손님','조금만 깎아 주세요.','jogeumman kkakka juseyo','Bớt cho tôi một chút đi ạ.'],
 ['직원','그럼 이만 원에 드릴게요.','geureom iman wone deurilgeyo','Vậy tôi để cho chị 20.000 won.']
]},
{t:'Đi taxi', s:'Nói điểm đến, hỏi thời gian, xin dừng xe, trả tiền', l:[
 ['기사','어서 오세요. 어디로 가세요?','eoseo oseyo. eodiro gaseyo?','Xin mời lên xe. Quý khách đi đâu ạ?'],
 ['손님','서울역으로 가 주세요.','seoullyeogeuro ga juseyo','Cho tôi đến ga Seoul.'],
 ['기사','네. 지금은 길이 좀 막히네요.','ne. jigeumeun giri jom makineyo','Vâng. Giờ này đường hơi tắc nhỉ.'],
 ['손님','얼마나 걸려요?','eolmana geollyeoyo?','Mất bao lâu ạ?'],
 ['기사','이십 분쯤 걸려요.','isip bunjjeum geollyeoyo','Khoảng 20 phút.'],
 ['손님','저 앞 신호등에서 세워 주세요.','jeo ap sinhodeungeseo sewo juseyo','Cho tôi xuống ở đèn giao thông phía trước kia.'],
 ['기사','여기요? 만 이천 원입니다.','yeogiyo? man icheon wonimnida','Ở đây ạ? 12.000 won.'],
 ['손님','카드로 할게요. 감사합니다.','kadeuro halgeyo. gamsahamnida','Tôi trả bằng thẻ. Cảm ơn anh.']
]},
{t:'Ở nhà hàng', s:'Số người, hỏi món ngon, gọi món, xin thêm nước, tính tiền', l:[
 ['직원','어서 오세요. 몇 분이세요?','eoseo oseyo. myeot buniseyo?','Xin mời vào. Quý khách đi mấy người ạ?'],
 ['손님','두 명이에요.','du myeongieyo','Hai người.'],
 ['직원','이쪽으로 앉으세요. 메뉴 여기 있습니다.','ijjogeuro anjeuseyo. menyu yeogi itseumnida','Mời ngồi phía này ạ. Thực đơn đây ạ.'],
 ['손님','여기 뭐가 맛있어요?','yeogi mwoga masisseoyo?','Ở đây món gì ngon ạ?'],
 ['직원','김치찌개하고 불고기가 제일 인기가 많아요.','gimchijjigaehago bulgogiga jeil ingiga manayo','Canh kim chi và bulgogi được gọi nhiều nhất ạ.'],
 ['손님','그럼 김치찌개 하나하고 불고기 2인분 주세요. 너무 맵지 않게 해 주세요.','geureom gimchijjigae hanahago bulgogi iinbun juseyo. neomu maepji anke hae juseyo','Vậy cho tôi một canh kim chi và hai suất bulgogi. Làm giúp tôi đừng cay quá nhé.'],
 ['직원','네, 알겠습니다.','ne, algetseumnida','Vâng, tôi biết rồi ạ.'],
 ['손님','저기요, 물 좀 더 주세요. 그리고 계산해 주세요.','jeogiyo, mul jom deo juseyo. geurigo gyesanhae juseyo','Anh ơi, cho thêm chút nước. Và tính tiền giúp tôi.']
]},
{t:'Phỏng vấn xin việc (công ty game)', s:'Tự giới thiệu, kinh nghiệm, lý do ứng tuyển · 합쇼체 trang trọng', l:[
 ['면접관','자기소개를 해 주시겠어요?','jagisogaereul hae jusigesseoyo?','Bạn tự giới thiệu được không?'],
 ['지원자','안녕하십니까. 저는 베트남에서 온 응우옌 반 안입니다. 게임 개발자로 4년 동안 일했습니다.','annyeonghasimnikka. jeoneun beteunameseo on eunguyen ban animnida. geim gaebaljaro sanyeon dongan ilhaetseumnida','Xin chào. Tôi là Nguyễn Văn An đến từ Việt Nam. Tôi đã làm lập trình viên game 4 năm.'],
 ['면접관','어떤 프로젝트를 해 봤어요?','eotteon peurojekteureul hae bwasseoyo?','Bạn đã từng làm những dự án nào?'],
 ['지원자','모바일 퍼즐 게임을 기획하고 개발했습니다. 출시 후 사용자가 백만 명을 넘었습니다.','mobail peojeul geimeul gihoekago gaebalhaetseumnida. chulsi hu sayongjaga baengman myeongeul neomeotseumnida','Tôi đã lên ý tưởng và phát triển một game giải đố trên di động. Sau khi phát hành, số người dùng đã vượt một triệu.'],
 ['면접관','왜 우리 회사에 지원했어요?','wae uri hoesae jiwonhaesseoyo?','Vì sao bạn ứng tuyển vào công ty chúng tôi?'],
 ['지원자','귀사의 게임을 좋아하고, 글로벌 시장에서 함께 성장하고 싶어서 지원했습니다.','gwisaui geimeul joahago, geullobeol sijangeseo hamkke seongjanghago sipeoseo jiwonhaetseumnida','Tôi yêu thích game của quý công ty và muốn cùng phát triển trên thị trường toàn cầu nên đã ứng tuyển.'],
 ['면접관','한국어로 회의할 수 있어요?','hangugeoro hoeuihal su isseoyo?','Bạn có thể họp bằng tiếng Hàn không?'],
 ['지원자','네, 업무 회의는 한국어로 할 수 있습니다. 토픽 5급도 있습니다.','ne, eommu hoeuineun hangugeoro hal su itseumnida. topik ogeupdo itseumnida','Vâng, tôi có thể họp công việc bằng tiếng Hàn. Tôi cũng có TOPIK cấp 5.'],
 ['면접관','좋습니다. 희망 연봉은 어느 정도 생각하세요?','jotseumnida. huimang yeonbongeun eoneu jeongdo saenggakaseyo?','Tốt. Bạn mong muốn mức lương năm khoảng bao nhiêu?']
]},
{t:'Báo cáo với trưởng nhóm', s:'Bug, tiến độ, lịch phát hành · nhân viên dùng 합쇼체, trưởng nhóm dùng 해요체', l:[
 ['팀원','팀장님, 잠깐 시간 괜찮으세요?','timjangnim, jamkkan sigan gwaenchaneuseyo?','Trưởng nhóm ơi, anh/chị có chút thời gian không ạ?'],
 ['팀장','네, 말씀하세요.','ne, malsseumhaseyo','Ừ, em nói đi.'],
 ['팀원','어제 발견된 결제 버그는 오늘 오전에 수정했습니다. 지금 테스트 팀에서 확인하고 있습니다.','eoje balgyeondoen gyeolje beogeuneun oneul ojeone sujeonghaetseumnida. jigeum teseuteu timeseo hwaginhago itseumnida','Lỗi thanh toán phát hiện hôm qua em đã sửa sáng nay rồi ạ. Hiện đội test đang kiểm tra.'],
 ['팀장','수고했어요. 다른 문제는 없어요?','sugohaesseoyo. dareun munjeneun eopseoyo?','Vất vả rồi. Còn vấn đề gì khác không?'],
 ['팀원','새 레벨 디자인이 조금 늦어지고 있습니다. 이번 주 금요일까지는 끝낼 수 있을 것 같습니다.','sae rebel dijaini jogeum neujeojigo itseumnida. ibeon ju geumyoilkkajineun kkeunnael su isseul geot gatseumnida','Thiết kế level mới đang bị chậm một chút ạ. Em nghĩ đến thứ Sáu tuần này là xong.'],
 ['팀장','업데이트 출시는 다음 주 화요일이에요. 일정에 문제없죠?','eopdeiteu chulsineun daeum ju hwayoirieyo. iljeonge munjeeopjyo?','Bản cập nhật phát hành thứ Ba tuần sau đấy. Lịch có ổn không?'],
 ['팀원','네, 목요일까지 최종 빌드를 드리겠습니다.','ne, mogyoilkkaji choejong bildeureul deurigetseumnida','Vâng, trước thứ Năm em sẽ gửi bản build cuối cùng ạ.'],
 ['팀장','좋아요. 진행 상황을 매일 공유해 주세요.','joayo. jinhaeng sanghwangeul maeil gongyuhae juseyo','Tốt. Hằng ngày em chia sẻ tình hình tiến độ nhé.']
]},
{t:'Đàm phán đơn hàng xuất nhập khẩu', s:'Giá, MOQ, giao hàng, thanh toán L/C, chứng từ · 합쇼체', l:[
 ['바이어','견적서 잘 받았습니다. 그런데 단가가 조금 높은 것 같습니다.','gyeonjeokseo jal badatseumnida. geureonde dangaga jogeum nopeun geot gatseumnida','Chúng tôi đã nhận được bảng báo giá. Nhưng đơn giá có vẻ hơi cao.'],
 ['공급업체','품질을 생각하시면 합리적인 가격입니다. 다만 주문 수량에 따라 할인해 드릴 수 있습니다.','pumjireul saenggakasimyeon hamnijeogin gagyeogimnida. daman jumun suryange ttara harinhae deuril su itseumnida','Nếu xét đến chất lượng thì đây là giá hợp lý. Tuy nhiên chúng tôi có thể giảm giá tùy theo số lượng đặt hàng.'],
 ['바이어','최소 주문 수량이 얼마입니까?','choeso jumun suryangi eolmaimnikka?','Số lượng đặt hàng tối thiểu là bao nhiêu?'],
 ['공급업체','최소 주문 수량은 오천 개입니다. 만 개 이상 주문하시면 5% 할인해 드리겠습니다.','choeso jumun suryangeun ocheon gaeimnida. man gae isang jumunhasimyeon o peosenteu harinhae deurigetseumnida','MOQ là 5.000 chiếc. Nếu đặt từ 10.000 chiếc trở lên, chúng tôi sẽ giảm 5%.'],
 ['바이어','좋습니다. 납기는 언제입니까?','jotseumnida. napgineun eonjeimnikka?','Được. Thời hạn giao hàng là khi nào?'],
 ['공급업체','주문 확인 후 30일 이내에 하이퐁항에서 선적하겠습니다.','jumun hwagin hu samsibil inaee haiponghangeseo seonjeokagetseumnida','Trong vòng 30 ngày sau khi xác nhận đơn, chúng tôi sẽ xếp hàng lên tàu tại cảng Hải Phòng.'],
 ['바이어','결제는 신용장으로 하고 싶습니다.','gyeoljeneun sinyongjangeuro hago sipseumnida','Chúng tôi muốn thanh toán bằng L/C.'],
 ['공급업체','가능합니다. 선하증권, 상업 송장, 패킹리스트, 원산지 증명서를 함께 보내 드리겠습니다.','ganeunghamnida. seonhajeunggwon, sangeop songjang, paekingniseuteu, wonsanji jeungmyeongseoreul hamkke bonae deurigetseumnida','Được ạ. Chúng tôi sẽ gửi kèm vận đơn, hóa đơn thương mại, phiếu đóng gói và giấy chứng nhận xuất xứ.'],
 ['바이어','좋습니다. 그럼 계약서 초안을 보내 주십시오.','jotseumnida. geureom gyeyakseo choaneul bonae jusipsio','Tốt. Vậy xin hãy gửi cho chúng tôi bản thảo hợp đồng.']
]}
];

const KSOUNDS = [
{t:'Phụ âm thường · bật hơi · căng (1): ㄱ/ㅋ/ㄲ · ㄷ/ㅌ/ㄸ', ex:[['가다','ga-da — đi (ㄱ thường: nhẹ, hơi hơi bật)'],['카드','ka-deu — thẻ (ㅋ bật hơi mạnh)'],['까다','kka-da — bóc (vỏ) (ㄲ căng, không có hơi)'],['달','dal — mặt trăng (ㄷ thường)'],['탈','tal — mặt nạ (ㅌ bật hơi)'],['딸','ttal — con gái (ㄸ căng)']],
 note:'Tiếng Hàn phân biệt nghĩa bằng LUỒNG HƠI và ĐỘ CĂNG, không phải bằng thanh điệu. Đặt tờ giấy trước miệng: ㅋ/ㅌ làm giấy rung mạnh; ㄲ/ㄸ gần như không có hơi, cổ họng căng (gần “c”, “t” tiếng Việt); ㄱ/ㄷ ở giữa, hơi nhẹ. Giữa hai nguyên âm, ㄱ/ㄷ nghe gần như “g”/“đ”.'},
{t:'Phụ âm thường · bật hơi · căng (2): ㅂ/ㅍ/ㅃ · ㅈ/ㅊ/ㅉ', ex:[['불','bul — lửa'],['풀','pul — cỏ; hồ dán'],['뿔','ppul — sừng'],['자다','ja-da — ngủ'],['차다','cha-da — lạnh; đá (bóng)'],['짜다','jja-da — mặn']],
 note:'ㅍ, ㅊ bật hơi rõ (như “p”, “ch” có luồng gió); ㅃ, ㅉ căng và gọn, không có hơi. Người Việt hay đọc ㅂ thành “b” tiếng Việt (có rung, hút vào) — thực ra ㅂ đầu từ là “p” nhẹ, không rung.'},
{t:'ㅅ và ㅆ', ex:[['사다','sa-da — mua'],['싸다','ssa-da — rẻ'],['살','sal — thịt; tuổi'],['쌀','ssal — gạo'],['시다','si-da — chua (ㅅ trước ㅣ gần “shi”)'],['씨','ssi — hạt; anh/chị (sau tên)']],
 note:'ㅅ nhẹ, hơi có hơi (như “x” nhẹ); ㅆ căng, mạnh, sắc hơn. Trước ㅣ và các nguyên âm có “y” (ㅑ ㅕ ㅛ ㅠ), ㅅ/ㅆ nghe gần “sh”.'},
{t:'Nguyên âm dễ nhầm: ㅓ/ㅗ · ㅡ/ㅜ · ㅐ/ㅔ', ex:[['거기','geo-gi — ở đó (ㅓ: ơ mở rộng, môi không tròn)'],['고기','go-gi — thịt (ㅗ: ô, môi tròn)'],['글','geul — chữ viết (ㅡ: ư)'],['굴','gul — con hàu (ㅜ: u, môi tròn chu ra)'],['개','gae — con chó'],['게','ge — con cua']],
 note:'ㅓ và ㅗ khác nhau chủ yếu ở MÔI: ㅓ môi thả lỏng, miệng mở; ㅗ môi tròn. ㅡ là “ư” — môi dẹt, không chu. ㅐ và ㅔ trong tiếng Hàn hiện đại (Seoul) gần như đọc giống nhau; phân biệt bằng chính tả và ngữ cảnh.'},
{t:'7 âm đại diện của phụ âm cuối (batchim)', ex:[['밖','[박] bak — bên ngoài (ㄲ cuối → [ㄱ])'],['부엌','[부억] bu-eok — nhà bếp (ㅋ cuối → [ㄱ])'],['옷','[옫] ot — quần áo (ㅅ cuối → [ㄷ])'],['꽃','[꼳] kkot — hoa (ㅊ cuối → [ㄷ])'],['앞','[압] ap — phía trước (ㅍ cuối → [ㅂ])'],['강','gang — sông (ㅇ cuối = “ng”)']],
 note:'Ở cuối âm tiết chỉ có 7 âm: [ㄱ] [ㄴ] [ㄷ] [ㄹ] [ㅁ] [ㅂ] [ㅇ]. ㄱ ㄲ ㅋ → [ㄱ]; ㄷ ㅅ ㅆ ㅈ ㅊ ㅌ ㅎ → [ㄷ]; ㅂ ㅍ → [ㅂ]. Âm cuối KHÔNG bật hơi, khép miệng lại và dừng (giống “c, t, p” cuối trong tiếng Việt: 박 ≈ “bắc”, 밥 ≈ “bắp” nhưng không có thanh).'},
{t:'Nối âm (연음)', ex:[['한국어','[한구거] han-gu-geo — tiếng Hàn'],['음악','[으막] eu-mak — âm nhạc'],['옷이','[오시] o-si — quần áo (chủ ngữ)'],['있어요','[이써요] i-sseo-yo — có'],['읽어요','[일거요] il-geo-yo — đọc']],
 note:'Khi âm tiết sau bắt đầu bằng ㅇ câm, phụ âm cuối của âm tiết trước “chuyển sang” đọc làm âm đầu. Với phụ âm cuối kép (ㄺ, ㄳ…), phụ âm thứ hai chuyển sang: 읽어요 → [일거요].'},
{t:'Mũi hóa (비음화)', ex:[['합니다','[함니다] ham-ni-da — làm (trang trọng)'],['감사합니다','[감사함니다] gam-sa-ham-ni-da — cảm ơn'],['국물','[궁물] gung-mul — nước canh'],['작년','[장년] jang-nyeon — năm ngoái'],['거짓말','[거진말] geo-jin-mal — lời nói dối']],
 note:'Âm cuối [ㄱ] [ㄷ] [ㅂ] đứng trước ㄴ hoặc ㅁ biến thành âm mũi tương ứng: [ㄱ]→[ㅇ], [ㄷ]→[ㄴ], [ㅂ]→[ㅁ]. Vì thế mọi đuôi -ㅂ니다 đều đọc [-ㅁ니다].'},
{t:'Biến âm ㄹ (유음화)', ex:[['신라','[실라] sil-la — Tân La'],['연락','[열락] yeol-lak — liên lạc'],['설날','[설랄] seol-lal — Tết âm lịch'],['한류','[할류] hal-lyu — làn sóng Hàn (Hallyu)']],
 note:'ㄴ đứng cạnh ㄹ (trước hoặc sau) biến thành [ㄹ], và cụm ㄹㄹ đọc là “l” kéo dài.'},
{t:'Căng hóa (경음화)', ex:[['학교','[학꾜] hak-kkyo — trường học'],['식당','[식땅] sik-ttang — quán ăn'],['잡지','[잡찌] jap-jji — tạp chí'],['약국','[약꾹] yak-kkuk — hiệu thuốc'],['갈 거예요','[갈 꺼예요] gal kkeo-ye-yo — sẽ đi']],
 note:'Sau âm cuối [ㄱ] [ㄷ] [ㅂ], các phụ âm ㄱ ㄷ ㅂ ㅅ ㅈ đọc thành âm căng ㄲ ㄸ ㅃ ㅆ ㅉ. Sau đuôi định ngữ -(으)ㄹ cũng thường căng: 갈 거예요 → [갈 꺼예요]. Chú ý: phiên âm Latin chuẩn (Revised Romanization) KHÔNG ghi âm căng này (학교 vẫn viết hakgyo).'},
{t:'Bật hơi hóa (격음화)', ex:[['좋다','[조타] jo-ta — tốt'],['축하','[추카] chu-ka — chúc mừng'],['입학','[이팍] i-pak — nhập học'],['많다','[만타] man-ta — nhiều'],['놓고','[노코] no-ko — đặt, để (rồi)']],
 note:'ㅎ gặp ㄱ ㄷ ㅂ ㅈ (đứng trước hoặc sau) sẽ gộp thành âm bật hơi ㅋ ㅌ ㅍ ㅊ.'},
{t:'Rơi ㅎ (ㅎ 탈락)', ex:[['좋아요','[조아요] jo-a-yo — tốt, thích'],['많아요','[마나요] ma-na-yo — nhiều'],['싫어요','[시러요] si-reo-yo — ghét, không thích'],['놓아요','[노아요] no-a-yo — đặt, để']],
 note:'Âm cuối ㅎ (kể cả trong ㄶ, ㅀ) đứng trước nguyên âm thì câm hoàn toàn. Trong văn nói nhanh, ㅎ đầu âm tiết sau ㄴ ㄹ ㅁ ㅇ cũng thường bị đọc rất nhẹ (전화 nghe gần [저놔]).'},
{t:'Vòm hóa (구개음화)', ex:[['같이','[가치] ga-chi — cùng nhau'],['굳이','[구지] gu-ji — nhất thiết'],['해돋이','[해도지] hae-do-ji — bình minh, cảnh mặt trời mọc'],['붙이다','[부치다] bu-chi-da — dán']],
 note:'Âm cuối ㄷ, ㅌ đứng trước 이 đọc thành [ㅈ], [ㅊ]. Phiên âm Latin chuẩn có ghi hiện tượng này: 같이 = gachi.'}
];

const KERRORS = [
['Đọc ㅓ thành “ô” (ㅗ)','ㅓ môi KHÔNG tròn, miệng mở như “ơ” nhưng rộng hơn; ㅗ môi tròn như “ô”. 거기 (ở đó) ≠ 고기 (thịt), 서울 không đọc “xô-un”.'],
['Đọc ㅡ thành “ơ” hoặc “u”','ㅡ là “ư” (môi dẹt, kéo ngang). 그 (đó) ≠ 구 (số 9); 음식 (eum-sik) mở đầu bằng “ư”, không phải “ơ”.'],
['Không phân biệt 3 loại phụ âm','ㄱ/ㅋ/ㄲ, ㄷ/ㅌ/ㄸ, ㅂ/ㅍ/ㅃ, ㅈ/ㅊ/ㅉ, ㅅ/ㅆ phân biệt bằng hơi và độ căng: 불 (lửa) / 풀 (cỏ) / 뿔 (sừng). Luyện bằng tờ giấy đặt trước miệng.'],
['Bật hơi hoặc thêm nguyên âm sau phụ âm cuối','Batchim phải “nuốt”: khép miệng rồi dừng. 밥 kết thúc bằng [p] khép môi, không đọc “ba-pư”; 옷 đọc [ot], không đọc “ô-xư”.'],
['Đọc ㄹ lúc nào cũng là “r” hoặc lúc nào cũng là “l”','Đầu âm tiết/giữa hai nguyên âm: “r” lướt nhẹ (한국어를 → [rưl]); ở cuối âm tiết hoặc ㄹㄹ: “l” (물, 빨리).'],
['Thêm thanh điệu tiếng Việt','Tiếng Hàn không có thanh điệu phân biệt nghĩa. Đọc đều, cao độ lên xuống theo ngữ điệu câu; câu hỏi lên giọng ở cuối. Đừng đọc 학생 thành “hắc xeng” có dấu nặng/sắc rõ.'],
['Cố phân biệt ㅐ/ㅔ bằng miệng mà quên chính tả','Trong tiếng Hàn hiện đại ㅐ và ㅔ gần như đọc giống nhau; cần nhớ chính tả từng từ (개 con chó / 게 con cua) và dựa vào ngữ cảnh.'],
['Đọc từng chữ theo mặt chữ, quên biến âm','Phải áp dụng nối âm, mũi hóa, căng hóa: 감사합니다 → [감사함니다], 학교 → [학꾜], 같이 → [가치]. Luyện nghe cả câu thay vì từng âm tiết.'],
['Dùng sai 은/는 và 이/가, hoặc bỏ trợ từ theo thói quen tiếng Việt','Tiếng Việt dựa vào trật tự từ, tiếng Hàn dựa vào trợ từ. Câu hỏi “ai/cái gì” → 이/가; đối chiếu, chủ đề → 은/는; tân ngữ → 을/를. Chọn dạng theo batchim.'],
['Dùng 반말 (nói trống không) với người lạ, đồng nghiệp, cấp trên','Học 반말 qua phim rồi dùng với người mới gặp là rất thất lễ. Mặc định dùng -아요/어요; trong công việc trang trọng dùng -(으)ㅂ니다; kèm kính ngữ -(으)시- khi nói về người trên.']
];

const KJAMO_NOTES = {
'ㄱ':'Đầu từ: giữa “c” và “g”, hơi rất nhẹ; giữa hai nguyên âm nghe như “g”. Cuối âm tiết: “c” không bật hơi (학 ≈ hắc).',
'ㄲ':'“c/k” căng, gọn, không có hơi — rất gần “c” trong “cá” của tiếng Việt.',
'ㄴ':'“n”.',
'ㄷ':'Đầu từ: giữa “t” và “đ”, hơi rất nhẹ; giữa hai nguyên âm gần “đ” nhẹ. Cuối âm tiết: “t” không bật hơi.',
'ㄸ':'“t” căng, không có hơi — gần “t” trong “tai” của tiếng Việt.',
'ㄹ':'Đầu âm tiết hoặc giữa hai nguyên âm: “r” lướt nhẹ (lưỡi chạm lợi một lần); ở cuối âm tiết và khi đi đôi ㄹㄹ: “l”.',
'ㅁ':'“m”.',
'ㅂ':'Đầu từ: “p” nhẹ (không phải “b” tiếng Việt); giữa hai nguyên âm gần “b”. Cuối âm tiết: “p” khép môi, không bật hơi.',
'ㅃ':'“p” căng, gọn, không có hơi, không rung dây thanh.',
'ㅅ':'“x” nhẹ, có chút hơi; trước ㅣ và các nguyên âm có “y” nghe gần “sh” (시 ≈ “shi”). Cuối âm tiết đọc [t].',
'ㅆ':'“x” căng, mạnh và sắc hơn ㅅ; trước ㅣ gần “sh” mạnh (씨).',
'ㅇ':'Đầu âm tiết: câm (chỉ giữ chỗ, 아 = “a”). Cuối âm tiết: “ng” (강 = gang).',
'ㅈ':'Đầu từ: gần “ch” nhẹ, ít hơi; giữa hai nguyên âm gần “j” (như “gi” đọc nhẹ). Cuối âm tiết đọc [t].',
'ㅉ':'“ch” căng, gọn, không có hơi — gần “ch” tiếng Việt.',
'ㅊ':'“ch” bật hơi mạnh (có luồng gió ra). Cuối âm tiết đọc [t].',
'ㅋ':'“k” bật hơi mạnh — KHÔNG phải “kh” (xát) của tiếng Việt.',
'ㅌ':'“th” tiếng Việt (t bật hơi).',
'ㅍ':'“p” bật hơi mạnh (như “p” trong tiếng Anh “pen”).',
'ㅎ':'“h”. Là âm cuối thì thường câm hoặc làm phụ âm bên cạnh bật hơi (좋다 → [조타]).',
'ㅏ':'“a”.',
'ㅐ':'“e” (mở như “e” trong “em”); nay đọc gần như giống ㅔ.',
'ㅑ':'“ya” (gần “gia” đọc nhanh).',
'ㅒ':'“ye” (y + e); ít gặp (얘기, 걔).',
'ㅓ':'“ơ” nhưng mở miệng rộng hơn, môi không tròn — nằm giữa “ơ” và “o”.',
'ㅔ':'“ê” (nay gần như giống ㅐ).',
'ㅕ':'“yơ” (y + ㅓ).',
'ㅖ':'“yê”; sau phụ âm (trừ ㄹ) thường được đọc như ㅔ: 시계 đọc [시계] hoặc [시게].',
'ㅗ':'“ô”, môi tròn và hơi chu.',
'ㅘ':'“oa”.',
'ㅙ':'“oe” (gần “uê”); nay đọc gần giống ㅚ, ㅞ.',
'ㅚ':'“uê” (tiếng Hàn hiện đại đọc như ㅞ).',
'ㅛ':'“yô”.',
'ㅜ':'“u”, môi tròn chu ra.',
'ㅝ':'“uơ”.',
'ㅞ':'“uê”.',
'ㅟ':'“uy”.',
'ㅠ':'“yu” (gần “iu”).',
'ㅡ':'“ư”, môi dẹt kéo ngang.',
'ㅢ':'“ưi” lướt nhanh; sau phụ âm đọc [i] (희망 → [히망]); trợ từ sở hữu 의 thường đọc [ê].',
'ㅣ':'“i”.'
};

const KLEVELS = [
['TOPIK I · cấp 1','khoảng 800 từ (ước tính); chào hỏi, giới thiệu, mua sắm, gọi món','Nghe 30 câu (40 phút) · Đọc 40 câu (60 phút) · tổng 100 phút','≥ 80/200'],
['TOPIK I · cấp 2','khoảng 1.500–2.000 từ (ước tính); gọi điện, nhờ vả, dùng dịch vụ công cộng','Nghe 30 câu · Đọc 40 câu · 100 phút (chung đề với cấp 1)','≥ 140/200'],
['TOPIK II · cấp 3','khoảng 3.000 từ (ước tính); sinh hoạt hằng ngày thoải mái, đọc hiểu đoạn văn quen thuộc','Nghe 50 câu (60 phút) · Viết 4 câu (50 phút) · Đọc 50 câu (70 phút)','≥ 120/300'],
['TOPIK II · cấp 4','khoảng 4.000–5.000 từ (ước tính); đọc báo đơn giản, làm việc văn phòng cơ bản','Nghe 50 câu · Viết 4 câu · Đọc 50 câu · 180 phút (chung đề cấp 3–6)','≥ 150/300'],
['TOPIK II · cấp 5','khoảng 6.000 từ trở lên (ước tính); dùng tiếng Hàn trong công việc chuyên môn','Nghe 50 câu · Viết 4 câu · Đọc 50 câu · 180 phút','≥ 190/300'],
['TOPIK II · cấp 6','trên 6.000 từ (ước tính); gần như người bản ngữ trong công việc, học thuật','Nghe 50 câu · Viết 4 câu · Đọc 50 câu · 180 phút','≥ 230/300']
];

const KNOTES = [
'EPS-TOPIK là kỳ thi RIÊNG dành cho người lao động sang Hàn theo Chương trình cấp phép việc làm (EPS); không thay thế được chứng chỉ TOPIK và ngược lại.',
'TOPIK được tổ chức nhiều lần mỗi năm tại Việt Nam (Hà Nội, TP.HCM, Đà Nẵng, Huế…). Lịch thi, địa điểm và hình thức (giấy hoặc trên máy tính) thay đổi theo từng năm — luôn kiểm tra lịch chính thức trên topik.go.kr hoặc thông báo của đơn vị tổ chức.',
'Kết quả TOPIK có giá trị 2 năm kể từ ngày công bố điểm. Cấp độ không thi riêng mà được xét theo tổng điểm của bài thi TOPIK I hoặc TOPIK II.',
'Doanh nghiệp Hàn Quốc ở Việt Nam thường yêu cầu TOPIK 4 trở lên cho vị trí văn phòng, phiên dịch; vị trí thông dịch/biên dịch chuyên nghiệp thường cần cấp 5–6.',
'Khoảng 60% từ vựng tiếng Hàn là từ Hán Hàn — lợi thế rất lớn cho người Việt nhờ âm Hán Việt: 학생 HỌC SINH, 준비 CHUẨN BỊ, 주의 CHÚ Ý, 도서관 ĐỒ THƯ QUÁN (thư viện). Học từ mới hãy tra kèm chữ Hán và âm Hán Việt.',
'Ngoài TOPIK đọc–nghe–viết còn có bài thi nói TOPIK riêng (TOPIK 말하기), thi trên máy tính; kỳ thi này chưa tổ chức ở mọi nơi — kiểm tra thông báo chính thức nếu cần chứng chỉ nói.'
];

const P='ko_';
function load(k,d){try{const v=localStorage.getItem(P+k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function save(k,v){try{localStorage.setItem(P+k,JSON.stringify(v))}catch(e){}}
const SET=Object.assign({rate:0.85,rom:true,hanja:true,voice:''},load('set',{}));
let WRONG=load('wrong',{});
const saveSet=()=>save('set',SET),saveWrong=()=>save('wrong',WRONG);
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuffle(a).slice(0,n);
const take=(a,n)=>pick(a,n||a.length);

/* ---------- dữ liệu ---------- */
function parse(raw,lv){return raw.trim().split('\n').map(l=>{const [w,hj,hv,vi]=l.split('|');return {id:lv+':'+w,w,hj,hv,vi,lv}})}
const WORDS=[...parse(KRAW_T1,'T1'),...parse(KRAW_WORK,'CV'),...parse(KRAW_XNK,'XNK')];window.__W=window.__W||{};window.__R=window.__R||{};window.__W.ko=WORDS;window.__R.ko=s=>roman(s);
const BYID=Object.fromEntries(WORDS.map(w=>[w.id,w]));
const DECKS=[{id:'T1',name:'TOPIK I'},{id:'CV',name:'Công việc & IT'},{id:'XNK',name:'Xuất nhập khẩu'},{id:'ALL',name:'Tất cả'}];
const deckWords=d=>d==='ALL'?WORDS:WORDS.filter(w=>w.lv===d);
const SINO=WORDS.filter(w=>w.hj!=='—'&&w.hv!=='—');

/* ---------- Hangul ---------- */
const L='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'.split('');
const V='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'.split('');
const T=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const RL=['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'];
const RV=['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'];
const RT=['','k','k','k','n','n','n','t','l','k','m','l','l','l','p','l','m','p','p','t','t','ng','t','t','k','t','p','t'];
const compose=(l,v,t)=>String.fromCharCode(0xAC00+(l*21+v)*28+(t||0));
function decompose(ch){const c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return null;return {l:Math.floor(c/588),v:Math.floor((c%588)/28),t:c%28}}
/* phiên âm La-tinh gần đúng: từng âm tiết + nối âm (연음) cơ bản */
const LINK={1:0,2:1,4:2,7:3,8:5,16:6,17:7,19:9,20:10,22:12,23:14,24:15,25:16,26:17};
/* phụ âm cuối kép khi gặp ㅇ: giữ phần đầu, chuyển phần sau sang âm tiết kế (null = ㅎ câm) */
const SPLIT={3:[1,9],5:[4,12],6:[4,null],9:[8,0],10:[8,6],11:[8,7],12:[8,9],13:[8,16],14:[8,17],15:[8,null],18:[17,9]};
function roman(s){
  const a=[...s].map(c=>decompose(c)||c);let out='',carry=null;
  for(let i=0;i<a.length;i++){
    const d=a[i];if(typeof d==='string'){out+=d;carry=null;continue}
    let t=d.t,init=carry!=null?carry:RL[d.l];carry=null;
    const n=a[i+1],nx=n&&typeof n==='object'?n:null;let fin=RT[t];
    if(t&&nx&&nx.l===11){
      if(t===27){fin=''}                                          /* ㅎ câm: 좋아 → joa */
      else if(SPLIT[t]){const [a1,b1]=SPLIT[t];fin=RT[a1];if(b1!=null){nx.l=b1}}  /* 없어 → eopseo */
      else if(LINK[t]!=null){nx.l=LINK[t];fin=''}                 /* nối âm: 한국어 → hangugeo */
    }else if(t&&nx){
      if([2,6].includes(nx.l)){fin=({k:'ng',t:'n',p:'m'})[fin]||fin}   /* mũi hoá: 합니다 → hamnida */
      if(nx.l===5&&(t===8||t===4)){fin='l';carry='l'}              /* 빨리 → ppalli, 신라 → silla */
      else if(nx.l===2&&t===8){carry='l'}                          /* 설날 → seollal */
    }
    out+=init+RV[d.v]+fin;
  }
  return out.replace(/\s+/g,' ').trim();
}
const JAMO_ROM=Object.fromEntries([...L.map((j,i)=>[j,RL[i]||'(câm) / ng']),...V.map((j,i)=>[j,RV[i]])]);
JAMO_ROM['ㄱ']='g / k';JAMO_ROM['ㄷ']='d / t';JAMO_ROM['ㅂ']='b / p';JAMO_ROM['ㄹ']='r / l';JAMO_ROM['ㅇ']='câm / ng';

/* ---------- đọc tiếng ---------- */
let VOICES=[];
function loadVoices(){try{VOICES=speechSynthesis.getVoices().filter(v=>/^ko/i.test(v.lang))}catch(e){VOICES=[]}}
if('speechSynthesis' in window){loadVoices();speechSynthesis.addEventListener('voiceschanged',()=>{loadVoices();if(active()&&cur==='tongquan')render()})}
function voice(){if(!VOICES.length)return null;return VOICES.find(v=>v.name===SET.voice)||VOICES[0]}
function speak(text,rate){
  return new Promise(res=>{
    if(!('speechSynthesis' in window)){toast('Trình duyệt này không đọc được tiếng. Hãy dùng Chrome hoặc Edge.');return res()}
    const busy=speechSynthesis.speaking||speechSynthesis.pending;try{if(busy)speechSynthesis.cancel()}catch(e){}
    const u=new SpeechSynthesisUtterance(text);u.lang='ko-KR';const v=voice();if(v)u.voice=v;u.rate=rate||SET.rate;
    let done=false;const fin=()=>{if(!done){done=true;res()}};
    u.onend=fin;u.onerror=fin;setTimeout(fin,Math.max(2500,text.length*420/(u.rate||1)));
    window.__u=u;const go=()=>{try{speechSynthesis.resume()}catch(e){}speechSynthesis.speak(u)};if(busy)setTimeout(go,90);else go();
  });
}
const PLAY=icon('volume'),BIGPLAY=PLAY;
const playBtn=(t,label)=>`<button type="button" class="play" data-say="${esc(t)}" aria-label="Nghe ${esc(label||t)}">${PLAY}</button>`;
const toast=window.toast;
/* đọc một chữ cái rời: đọc kèm nguyên âm/phụ âm câm để máy phát âm được */
const jamoSay=j=>{const li=L.indexOf(j);if(li>=0)return compose(li,0,0);const vi=V.indexOf(j);if(vi>=0)return compose(11,vi,0);return j};

/* ---------- điều hướng ---------- */
const sec=document.getElementById('s-ko'),main=document.getElementById('ko-main');
const VIEWS={tongquan:vHome,lotrinh:vPlan,hangul:vHangul,phatam:vPron,tuvung:vWords,the:vCards,nguphap:vGram,hoithoai:vDialog,luyentap:vPractice};
let cur=load('view','tongquan');if(!VIEWS[cur])cur='tongquan';
const active=()=>sec.classList.contains('on');
function markNav(){document.querySelectorAll('.nb[data-kv]').forEach(b=>b.classList.toggle('on',active()&&b.dataset.kv===cur))}
function go(v){const b=document.querySelector('.nb[data-kv="'+v+'"]');if(b){b.click();return}cur=v;save('view',v);render()}
let stopDialog=true;
function render(){try{speechSynthesis.cancel()}catch(e){}stopDialog=true;markNav();VIEWS[cur]()}
document.querySelectorAll('.nb[data-kv]').forEach(b=>b.addEventListener('click',()=>{cur=b.dataset.kv;save('view',cur);if(Q&&cur==='luyentap'&&(Q.i>=Q.qs.length||Nav.from==='ko/luyentap'))Q=null;render()}));
document.querySelectorAll('.nb:not([data-kv])').forEach(b=>b.addEventListener('click',()=>{stopDialog=true;try{speechSynthesis.cancel()}catch(e){}}));
sec.addEventListener('click',e=>{
  const b=e.target.closest('[data-say]');if(b){e.preventDefault();$$('.speaking').forEach(x=>x.classList.remove('speaking'));b.classList.add('speaking');speak(b.dataset.say,b.dataset.rate?+b.dataset.rate:undefined).then(()=>b.classList.remove('speaking'))}
  const g=e.target.closest('[data-go]');if(g)go(g.dataset.go);
});
const head=(t,sub)=>`<div class="top"><h1>${t.replace(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af][\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af ]*/,x=>`<span class="hx ko">${x.trim()}</span>`)}</h1></div>${sub?`<p class="sub">${sub}</p>`:''}`;
const cssv=n=>getComputedStyle(sec).getPropertyValue(n).trim()||'#888';

/* ---------- bảng tô chữ ---------- */
function traceHTML(ch){return `<div class="writer-box"><div class="tzg kbox" id="kbox"><span class="ghost">${esc(ch)}</span><canvas></canvas></div><div class="hw-status">Tô theo chữ mờ<span class="pc">: nét ngang từ trái sang phải, nét dọc từ trên xuống, bên trái trước, bên trên trước.</span></div><div class="row center"><button type="button" class="btn gh sm" id="k-clear">Xoá nét tô</button>${playBtn(jamoSay(ch)===ch?ch:jamoSay(ch),ch)}</div></div>`}
function mountTrace(){
  const box=main.querySelector('#kbox');if(!box)return;const cv=box.querySelector('canvas'),ctx=cv.getContext('2d');
  const size=()=>{const r=box.getBoundingClientRect(),d=window.devicePixelRatio||1;cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d)};size();
  let drawing=false,last=null;const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  cv.onpointerdown=e=>{drawing=true;last=pos(e);cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!drawing)return;const p=pos(e);ctx.strokeStyle=cssv('--jade');ctx.lineWidth=cv.width/26;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(...last);ctx.lineTo(...p);ctx.stroke();last=p};
  cv.onpointerup=cv.onpointercancel=()=>{drawing=false};
  main.querySelector('#k-clear').onclick=()=>ctx.clearRect(0,0,cv.width,cv.height);
}

/* =========================================================== CẦN HỌC NHỮNG GÌ */
const SKILLS=[
 {ic:'ㄱ',t:'Bảng chữ Hangul',go:'hangul',p:'Học đầu tiên, chỉ mất khoảng 1 tuần: 19 phụ âm, 21 nguyên âm, ghép thành khối âm tiết. Hangul là chữ ghi âm nên đọc được là phát âm được.',li:['14 phụ âm cơ bản và 5 phụ âm căng (ㄲ ㄸ ㅃ ㅆ ㅉ)','10 nguyên âm cơ bản và 11 nguyên âm ghép','Cách ghép khối: phụ âm đầu + nguyên âm (+ phụ âm cuối, gọi là 받침)','Đạt khi: đọc được mọi âm tiết, luyện “Đọc âm tiết” đúng ≥ 90%']},
 {ic:'음',t:'Phát âm & biến âm',go:'phatam',p:'Tiếng Hàn không có thanh điệu. Khó nhất là phân biệt 3 loại phụ âm (thường, bật hơi, căng) và các quy tắc biến âm khi ghép chữ.',li:['Bộ ba ㄱ/ㅋ/ㄲ, ㄷ/ㅌ/ㄸ, ㅂ/ㅍ/ㅃ, ㅈ/ㅊ/ㅉ, ㅅ/ㅆ','7 âm đại diện của phụ âm cuối (받침)','Biến âm: nối âm, mũi hoá, căng hoá, bật hơi hoá… (viết 합니다 nhưng đọc 함니다)']},
 {ic:'어',t:'Từ vựng',go:'tuvung',p:'Khoảng 60% từ vựng tiếng Hàn là từ Hán (한자어), nên âm Hán Việt là lợi thế rất lớn của người Việt.',li:['Có sẵn bộ TOPIK I, bộ công việc/IT và bộ xuất nhập khẩu, mỗi từ gốc Hán có kèm Hanja và âm Hán Việt','Ví dụ: 학생 HỌC SINH, 준비 CHUẨN BỊ, 회사 HỘI XÃ, 주의 CHÚ Ý','Dạng luyện “Hán Việt → từ Hàn” giúp đoán nghĩa từ mới']},
 {ic:'법',t:'Ngữ pháp',go:'nguphap',p:'Trật tự Chủ – Tân – ĐỘNG TỪ (giống tiếng Nhật). Trợ từ đổi theo phụ âm cuối (은/는, 이/가, 을/를), đuôi câu thể hiện mức lịch sự.',li:['TOPIK I: khoảng 30 điểm có sẵn, gồm trợ từ, đuôi -아요/어요, quá khứ, tương lai, phủ định, liên kết câu, kính ngữ','TOPIK II cần học tiếp: danh sách ở mục Ngữ pháp','Luyện điền chỗ trống theo từng điểm ngữ pháp và sắp xếp câu']},
 {ic:'존',t:'Kính ngữ & giao tiếp công sở',go:'hoithoai',p:'Chọn đúng mức lịch sự quan trọng như nói đúng ngữ pháp.',li:['해요체: lịch sự thường ngày · 합쇼체 (-습니다): trang trọng, công việc, thuyết trình · 반말: chỉ với người thân thiết','Kính ngữ -(으)시-, từ kính trọng: 드시다, 주무시다, 계시다, 께서','Gọi người khác bằng chức danh + 님 (팀장님, 사장님)']},
 {ic:'듣',t:'Nghe & nói',go:'hoithoai',p:'Shadowing mỗi ngày với các hội thoại có sẵn; sau TOPIK I nghe podcast, xem phim có phụ đề Hàn.',li:['Hội thoại: tự giới thiệu, quán cà phê, mua sắm, taxi, nhà hàng, phỏng vấn, báo cáo trưởng nhóm, đàm phán xuất nhập khẩu','Bật chế độ “Nói nhại” để luyện theo nhịp câu']},
 {ic:'시',t:'Thi TOPIK',go:null,p:'TOPIK I (cấp 1–2) và TOPIK II (cấp 3–6).',li:['Xem bảng các cấp ngay bên dưới','Luôn kiểm tra lịch thi và định dạng đang áp dụng trên trang chính thức topik.go.kr hoặc đơn vị tổ chức tại Việt Nam']}
];
function vPlan(){
  main.innerHTML=`<div class="view">${head('Lộ trình 12 tuần','Bấm nút dưới mỗi việc để mở đúng bài. Làm xong thì đánh dấu, tiến độ tự lưu trên máy bạn. Học nhanh chậm tuỳ bạn, xong tuần nào sang tuần đó.')}<div class="plan-host" data-plan="ko"></div></div>`;
  Plans.mount(main.querySelector('.plan-host'));
}
function vHome(){
  main.innerHTML=`<div class="view">
  ${head('Tiếng Hàn: cần học những gì','Danh sách kỹ năng theo thứ tự nên học. Mỗi mục có nút mở thẳng phần học tương ứng.')}
  ${VOICES.length?'':`<div class="notice"><b>Chưa thấy giọng đọc tiếng Hàn trên máy.</b> Mở trang bằng Chrome (có sẵn giọng “Google 한국의”), hoặc trên Windows vào Settings → Time &amp; language → Speech → Add voices → Korean.</div>`}
  <div class="skills">${SKILLS.map((s,i)=>`<div class="skill"><span class="cell" data-l="ko">${s.ic}</span><div><h3>${i+1}. ${s.t}</h3><p>${s.p}</p><ul>${s.li.map(x=>`<li>${x}</li>`).join('')}</ul>${s.go?`<button type="button" class="btn gh sm" data-go="${s.go}">Mở ${Nav.item('ko/'+s.go)[2]}${icon('next')}</button>`:''}</div></div>`).join('')}</div>
  <h2>Các cấp TOPIK</h2>
  <div class="tbl-wrap levels"><table><thead><tr><th>Cấp</th><th>Từ vựng (ước tính)</th><th>Cấu trúc đề</th><th>Điểm đạt</th></tr></thead><tbody>${KLEVELS.map(l=>`<tr><td><b>${esc(l[0])}</b></td><td>${esc(l[1])}</td><td>${esc(l[2])}</td><td class="num">${esc(l[3])}</td></tr>`).join('')}</tbody></table></div>
  <div class="zcard"><ul>${KNOTES.map(n=>`<li>${esc(n)}</li>`).join('')}</ul></div>
  <h2>Tài liệu nên có</h2>
  <div class="grid2">
    <div class="zcard"><h3>Giáo trình Tiếng Hàn tổng hợp (Sơ cấp 1–2)</h3><p class="muted">Bộ giáo trình phổ biến nhất ở Việt Nam cho người mới, có bản tiếng Việt.</p></div>
    <div class="zcard"><h3>Từ điển Naver</h3><p class="muted">Tra từ Hàn–Việt, có phát âm và câu ví dụ, xem được cả Hanja.</p></div>
    <div class="zcard"><h3>Bàn phím Hangul</h3><p class="muted">Cài bàn phím tiếng Hàn (2벌식) trên máy tính và điện thoại để gõ và nhắn tin.</p></div>
  </div>
  <p class="muted">Giọng đọc, tốc độ đọc và cách hiển thị chữ đổi trong <button type="button" class="lk" data-ui="settings">Cài đặt</button>.</p>
</div>`;
}

/* =========================================================== HANGUL */
let hSel=load('hsel','ㄱ'),bl=load('bl',[18,0,0]);
function vHangul(){
  const cell=j=>`<button class="kc" data-j="${j}" aria-pressed="${j===hSel}"><span class="kod">${j}</span><small>${esc(JAMO_ROM[j]||'')}</small></button>`;
  const [l,v,t]=bl;const syl=compose(l,v,t);
  main.innerHTML=`<div class="view">
  ${head('Bảng chữ Hangul 한글','Bấm vào chữ để nghe, xem cách đọc cho người Việt <span class="pc">(khung bên phải) </span>và tập tô.<span class="ph"> Khi tô: nét ngang từ trái sang phải, nét dọc từ trên xuống, bên trái trước, bên trên trước.</span> Mỗi âm tiết là một khối gồm phụ âm đầu + nguyên âm (+ phụ âm cuối). Phụ âm ㅇ đứng đầu thì câm, đứng cuối đọc “ng”.')}
  <div class="zrow"><button type="button" class="btn" id="h-quiz">Luyện đọc chữ cái</button><button type="button" class="btn gh" id="h-quiz2">Luyện đọc âm tiết</button></div>
  <div class="kana-wrap"><div class="blk">
    <h2>Phụ âm cơ bản (14)</h2><div class="jgrid">${'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ'.split('').map(cell).join('')}</div>
    <h2>Phụ âm căng (5)</h2><div class="jgrid">${'ㄲㄸㅃㅆㅉ'.split('').map(cell).join('')}</div>
    <h2>Nguyên âm cơ bản (10)</h2><div class="jgrid">${'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ'.split('').map(cell).join('')}</div>
    <h2>Nguyên âm ghép (11)</h2><div class="jgrid">${'ㅐㅒㅔㅖㅘㅙㅚㅝㅞㅟㅢ'.split('').map(cell).join('')}</div>
    <h2>Phụ âm cuối 받침: chỉ có 7 âm</h2>
    <div class="bat">${[['k','ㄱ ㄲ ㅋ','국, 부엌'],['n','ㄴ','산'],['t','ㄷ ㅅ ㅆ ㅈ ㅊ ㅌ ㅎ','옷, 낮, 꽃'],['l','ㄹ','물'],['m','ㅁ','밤'],['p','ㅂ ㅍ','밥, 앞'],['ng','ㅇ','강']].map(b=>`<div><b>${b[0]}</b><span class="kod">${b[1]}</span><br><span class="muted">vd: </span><button class="exbtn" data-say="${b[2].split(', ')[0]}"><span class="ko">${b[2]}</span></button></div>`).join('')}</div>
    <div class="notice">Phụ âm cuối chỉ “ngậm” lại, không bật hơi ra, giống âm cuối “c, t, p” trong tiếng Việt (các, cát, cáp).</div>
    <h2>Tự ghép âm tiết</h2>
    <div class="zcard blk">
      <div class="builder">
        <div><span class="label">Phụ âm đầu</span><div class="pickrow" id="b-l">${L.map((j,i)=>`<button data-i="${i}" aria-pressed="${i===l}">${j}</button>`).join('')}</div></div>
        <div><span class="label">Nguyên âm</span><div class="pickrow" id="b-v">${V.map((j,i)=>`<button data-i="${i}" aria-pressed="${i===v}">${j}</button>`).join('')}</div></div>
        <div><span class="label">Phụ âm cuối</span><div class="pickrow" id="b-t">${T.map((j,i)=>`<button data-i="${i}" aria-pressed="${i===t}">${j||'—'}</button>`).join('')}</div></div>
      </div>
      <div class="bout"><span class="big">${syl}</span><span class="rom">${roman(syl)}</span>${playBtn(syl)}<span class="muted">${L[l]} + ${V[v]}${t?' + '+T[t]:''}</span></div>
    </div>
  </div>
  <div class="zcard sticky">${traceHTML(hSel)}<div class="w-cap"><span class="kod">${esc(hSel)}</span> <span class="rom">${esc(JAMO_ROM[hSel]||roman(hSel))}</span></div>${KJAMO_NOTES[hSel]?`<p class="w-note">${esc(KJAMO_NOTES[hSel])}</p>`:''}</div>
  </div></div>`;
  main.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{hSel=b.dataset.j;save('hsel',hSel);speak(jamoSay(hSel));vHangul()});
  const setB=(k,i)=>{bl[k]=i;save('bl',bl);const s=compose(...bl);hSel=s;save('hsel',hSel);speak(s);vHangul()};
  main.querySelector('#b-l').onclick=e=>{const b=e.target.closest('[data-i]');if(b)setB(0,+b.dataset.i)};
  main.querySelector('#b-v').onclick=e=>{const b=e.target.closest('[data-i]');if(b)setB(1,+b.dataset.i)};
  main.querySelector('#b-t').onclick=e=>{const b=e.target.closest('[data-i]');if(b)setB(2,+b.dataset.i)};
  main.querySelector('#h-quiz').onclick=()=>{go('luyentap');startQuiz('jamo')};
  main.querySelector('#h-quiz2').onclick=()=>{go('luyentap');startQuiz('syl')};
  mountTrace();
}

/* =========================================================== PHÁT ÂM */
function vPron(){
  main.innerHTML=`<div class="view">
  ${head('Phát âm &amp; biến âm 발음','Tiếng Hàn không có thanh điệu. Phần khó là phân biệt 3 loại phụ âm và các quy tắc biến âm khi các âm tiết đứng cạnh nhau. Bấm để nghe.')}
  <div class="contrast">${KSOUNDS.map(g=>`<div class="zcard"><b>${esc(g.t)}</b><div class="exrow">${g.ex.map(e=>`<button class="exbtn" data-say="${esc(e[0])}"><span class="ko">${esc(e[0])}</span><span class="py">${esc(e[1])}</span></button>`).join('')}</div>${g.note?`<p class="muted">${esc(g.note)}</p>`:''}</div>`).join('')}</div>
  <div class="notice">Giọng đọc của máy nhìn chung áp dụng đúng biến âm. Phiên âm La-tinh trên web chỉ ghép từng chữ và nối âm cơ bản, <b>không</b> thể hiện hết các quy tắc biến âm. Hãy tin vào tai và phần giải thích ở đây.</div>
  <h2>Lỗi người Việt hay mắc</h2>
  <div class="errs">${KERRORS.map(e=>`<div><b>${esc(e[0])}</b><p>${esc(e[1])}</p></div>`).join('')}</div>
  </div>`;
}

/* =========================================================== TỪ VỰNG */
let wDeck=load('wdeck','T1'),wQ='',wBlur=false;
function plain(s){return s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').toLowerCase()}
const hjCell=w=>w.hj==='—'?'<span class="muted">—</span>':`${SET.hanja?`<span class="hanja">${esc(w.hj)}</span> `:''}<span class="hvc">${esc(w.hv)}</span>`;
function vWords(){
  main.innerHTML=`<div class="view">
  ${head('Từ vựng 어휘',`${WORDS.length} từ: TOPIK I (${deckWords('T1').length}), Công việc &amp; IT (${deckWords('CV').length}), Xuất nhập khẩu (${deckWords('XNK').length}). ${SINO.length} từ gốc Hán có kèm Hanja và âm Hán Việt. Tìm được bằng chữ Hàn, phiên âm, Hán Việt hoặc nghĩa.`)}
  <div class="toolbar">
    <div class="seg" id="w-deck">${DECKS.map(d=>`<button aria-pressed="${d.id===wDeck}" data-d="${d.id}">${d.name}</button>`).join('')}</div>
    <input class="search" id="kw-q" type="search" placeholder="Tìm: 회사, hoesa, hội xã, công ty" value="${esc(wQ)}">
    <label class="check" for="kw-blur"><input id="kw-blur" type="checkbox" ${wBlur?'checked':''}> Che nghĩa để tự kiểm tra</label>
  </div>
  <div class="tbl-wrap ${wBlur?'blur':''}" id="w-tbl"></div></div>`;
  main.querySelector('#w-deck').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;wDeck=b.dataset.d;save('wdeck',wDeck);vWords()};
  const q=main.querySelector('#kw-q');q.oninput=()=>{wQ=q.value;table()};
  main.querySelector('#kw-blur').onchange=e=>{wBlur=e.target.checked;main.querySelector('#w-tbl').classList.toggle('blur',wBlur)};
  table();
}
function table(){
  const raw=wQ.trim(),q=plain(raw);
  const list=deckWords(wDeck).filter(w=>!q||w.w.includes(raw)||roman(w.w).replace(/\s/g,'').includes(q.replace(/\s/g,''))||plain(w.hv).includes(q)||plain(w.vi).includes(q));
  const el=main.querySelector('#w-tbl');
  el.innerHTML=list.length?`<table class="wtbl"><thead><tr><th></th><th>Từ</th>${SET.rom?'<th>Phiên âm</th>':''}<th>Hanja · Hán Việt</th><th>Nghĩa</th></tr></thead><tbody>${list.map(w=>
    `<tr><td>${playBtn(w.w)}</td><td class="kw">${esc(w.w)}</td>${SET.rom?`<td class="rom">${esc(roman(w.w))}</td>`:''}<td>${hjCell(w)}</td><td class="vic">${esc(w.vi)}</td></tr>`).join('')}</tbody></table>`
    :`<p class="muted">Không có từ nào khớp “${esc(raw)}”.</p>`;
  el.onclick=e=>{const v=e.target.closest('td.vic');if(v)v.classList.toggle('show')};
}

/* =========================================================== THẺ NHỚ */
let fDeck=load('fdeck','T1'),fMode=load('fmode','kv'),fChunk=load('fchunk',1),fQueue=[],fFlip=false,fTotal=0,fKnown=0,fMiss=new Set(),fSig='',still=false;const fDone=load('fdone',{});
const CH=25;const FDECKS=DECKS.filter(d=>d.id!=='ALL');
function buildQueue(){const all=deckWords(fDeck);const n=Math.ceil(all.length/CH);if(fChunk>n)fChunk=1;const part=fChunk?all.slice((fChunk-1)*CH,fChunk*CH):all;fQueue=shuffle(part);fTotal=fQueue.length;fKnown=0;fMiss=new Set();fFlip=false;fSig=fDeck+':'+fChunk}
function vCards(fresh){
  if(fresh||fSig!==fDeck+':'+fChunk||(!fQueue.length&&!still))buildQueue();const all=deckWords(fDeck),n=Math.ceil(all.length/CH);
  main.innerHTML=`<div class="view">
  ${head('Thẻ nhớ 단어 카드','Chọn bộ và nhóm 25 thẻ rồi lật thẻ. “Chưa nhớ” đưa thẻ quay lại sau vài thẻ, “Nhớ rồi” bỏ thẻ ra khỏi lượt.')}
  <div class="fc-wrap"><div id="fc"></div>
    <aside class="side zcard">
      <label>Bộ thẻ<div class="seg" id="f-deck">${FDECKS.map(d=>`<button aria-pressed="${d.id===fDeck}" data-d="${d.id}">${d.name}</button>`).join('')}</div></label>
      <label for="kf-chunk">Nhóm<select id="kf-chunk"><option value="0">Tất cả (${all.length})</option>${Array.from({length:n},(_,i)=>`<option value="${i+1}" ${fChunk===i+1?'selected':''}>${fDone[fDeck+':'+(i+1)]?'✓ ':''}Nhóm ${i+1}: ${i*CH+1}–${Math.min((i+1)*CH,all.length)}</option>`).join('')}</select></label>
      <label>Kiểu thẻ<div class="seg" id="f-mode">${[['kv','Hàn → nghĩa'],['vk','Nghĩa → Hàn'],['au','Nghe → nghĩa']].map(m=>`<button aria-pressed="${m[0]===fMode}" data-m="${m[0]}">${m[1]}</button>`).join('')}</div></label>
      ${CJK.keys}
    </aside></div></div>`;
  main.querySelector('#f-deck').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;fDeck=b.dataset.d;fChunk=1;save('fdeck',fDeck);save('fchunk',1);vCards(true)};
  main.querySelector('#kf-chunk').onchange=e=>{fChunk=+e.target.value;save('fchunk',fChunk);vCards(true)};
  main.querySelector('#f-mode').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;fMode=b.dataset.m;save('fmode',fMode);vCards(true)};
  card();
}
function card(){
  const el=main.querySelector('#fc');if(!el)return;
  if(!fQueue.length){const mi=fMiss.size,last=Math.ceil(deckWords(fDeck).length/CH),nx=fChunk&&fChunk<last;
    el.innerHTML=`<h2>Xong ${fChunk?'nhóm '+fChunk:'cả bộ'}</h2>${gradeBox(fTotal-mi,fTotal,mi?'Quên '+mi+' thẻ.':'Nhớ hết cả nhóm.',mi?'Làm lại nhóm này một lượt nữa, hoặc đổi kiểu thẻ để nhớ chắc hơn.':'Đổi sang kiểu nghe, hoặc học nhóm tiếp theo.')}<div class="row">${nx?`<button type="button" class="btn" id="f-next">Học nhóm ${fChunk+1}</button>`:''}<button type="button" class="btn${nx?' gh':''}" id="f-again">Làm lại nhóm này</button><button type="button" class="btn gh" data-go="luyentap">Sang luyện tập</button></div>`;
    el.querySelector('#f-again').onclick=()=>{buildQueue();card()};if(nx)el.querySelector('#f-next').onclick=()=>{fChunk++;save('fchunk',fChunk);vCards();scrollTo({top:0})};return}
  const w=fQueue[0];let front=`<div class="big">${esc(w.w)}</div>`;
  if(fMode==='vk'&&!fFlip)front=`<div class="front-vi">${esc(w.vi)}</div>`;
  if(fMode==='au'&&!fFlip)front=`<button class="play big" data-say="${esc(w.w)}" aria-label="Nghe lại">${BIGPLAY}</button><span class="muted">Nghe rồi nhớ lại nghĩa</span>`;
  el.innerHTML=`<div class="fc${fFlip?" flip":""}"><div class="progress"><span>Còn ${fQueue.length} thẻ · đã nhớ ${fKnown}/${fTotal}</span><span>${FDECKS.find(d=>d.id===fDeck).name}</span></div>${front}
    ${fFlip?`<div class="answer"><div class="zrow center">${SET.rom?`<span class="rom">${esc(roman(w.w))}</span>`:''}${playBtn(w.w)}</div>${w.hj!=='—'?`<span class="hv">${SET.hanja?esc(w.hj)+' · ':''}${esc(w.hv)}</span>`:''}<span class="vi">${esc(w.vi)}</span></div><div class="fl-btns"><button type="button" class="btn gh no" data-g="1">Chưa nhớ <kbd>1</kbd></button><button type="button" class="btn yes" data-g="2">Nhớ rồi <kbd>2</kbd></button></div>${swipeTip()}`:`<button type="button" class="btn" id="f-flip">Lật thẻ <kbd>Space</kbd></button>`}</div>`;
  const fl=el.querySelector('#f-flip');if(fl)fl.onclick=flip;
  el.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>rate(+b.dataset.g));
  if(fMode==='au'&&!fFlip)speak(w.w);
}
function flip(){if(fFlip||!fQueue.length)return;fFlip=true;card();if(fMode!=='au')speak(fQueue[0].w)}
function rate(g){const it=fQueue.shift();if(g===1){fMiss.add(it.id);fQueue.splice(Math.min(fQueue.length,4),0,it)}else fKnown++;fFlip=false;if(!fQueue.length&&fChunk){fDone[fDeck+':'+fChunk]=1;save('fdone',fDone)}card()}
document.addEventListener('keydown',e=>{
  if(!active()||cur!=='the'||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,dialog,#game'))return;
  if(e.code==='Space'){e.preventDefault();flip()}
  else if(fFlip&&(e.key==='1'||e.key==='2'))rate(+e.key);
  else if((e.key==='r'||e.key==='R')&&fQueue[0])speak(fQueue[0].w);
});

/* =========================================================== NGỮ PHÁP */
function vGram(){
  main.innerHTML=`<div class="view">
  ${head('Ngữ pháp 문법',`${KGRAMMAR.length} điểm TOPIK I, mỗi điểm có ví dụ, phiên âm và ghi chú cho người Việt. Nguyên tắc: <b>động từ đứng cuối câu</b>; trợ từ đổi theo việc từ đứng trước có phụ âm cuối (받침) hay không.`)}
  <div class="zrow"><button type="button" class="btn" id="g-order">Luyện sắp xếp câu</button><button type="button" class="btn gh" id="g-fill">Điền chỗ trống, trộn mọi điểm</button></div>
  <div class="gram">${KGRAMMAR.map((g,i)=>`<details ${i<1?'open':''}><summary><span class="n">${i+1}</span><h3>${esc(g.t)}</h3><span class="lv">${esc(g.lv)}</span></summary><div class="body">
    <div class="formula ko">${esc(g.f)}</div><p>${esc(g.x)}</p>${gxF('ko',i,g)}
    ${gxE('ko',i,g).map(e=>`<div class="ex-line">${playBtn(e[0])}<div><div class="kl">${esc(e[0])}</div><div class="roml">${esc(e[1])}</div><div class="vil">${esc(e[2])}</div></div></div>`).join('')}
    ${g.vn?`<div class="vnnote"><b>Người Việt lưu ý:</b> ${esc(g.vn)}</div>`:''}
    ${KFILL.some(f=>f.g===i)?`<div class="zrow"><button type="button" class="btn sm" data-gfill="${i}">${icon('clipboard')}Làm ${KFILL.filter(f=>f.g===i).length} bài tập điểm này</button></div>`:''}</div></details>`).join('')}</div>
  <h2>Cần học tiếp ở TOPIK II</h2><p class="muted">Chưa có bài giảng trong web. Đây là danh sách để học theo giáo trình.</p>
  <div class="zcard"><ul class="todo">${KGRAM_NEXT.map(g=>`<li><span class="lvtag">${esc(g[0])}</span> · <span class="ko">${esc(g[1])}</span></li>`).join('')}</ul></div></div>`;
  main.querySelector('#g-order').onclick=()=>{go('luyentap');startQuiz('order')};
  main.querySelector('#g-fill').onclick=()=>{go('luyentap');startQuiz('fill')};
  main.querySelectorAll('[data-gfill]').forEach(b=>b.onclick=()=>{go('luyentap');startQuiz('fill',{g:+b.dataset.gfill})});
}

/* =========================================================== HỘI THOẠI */
let dIdx=load('didx',0),dRom=load('drom',true),dVi=load('dvi',true);
function vDialog(){
  if(!KDIALOGS[dIdx])dIdx=0;const d=KDIALOGS[dIdx];const sp=[...new Set(d.l.map(l=>l[0]))];
  main.innerHTML=`<div class="view">
  ${head('Hội thoại 대화',`${KDIALOGS.length} tình huống đời sống và công sở. Cách luyện: nghe cả bài, bật “Nói nhại” (có khoảng dừng để bạn nói theo), rồi tắt phiên âm và nghĩa để tự đọc.`)}
  <div class="dlg-list" id="d-list">${KDIALOGS.map((x,i)=>`<button aria-pressed="${i===dIdx}" data-i="${i}"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></button>`).join('')}</div>
  <div class="toolbar"><div class="d-play"><button type="button" class="btn" id="d-all">${icon('play')}Nghe cả bài</button><button type="button" class="btn gh" id="d-shadow">${icon('mic')}Nói nhại</button><button type="button" class="btn gh" id="d-stop">Dừng</button></div>
    <span class="zrow d-opt"><label class="check" for="kd-rom"><input id="kd-rom" type="checkbox" ${dRom?'checked':''}> Phiên âm</label><label class="check" for="kd-vi"><input id="kd-vi" type="checkbox" ${dVi?'checked':''}> Nghĩa</label></span></div>
  <div class="lines ${dRom?'':'hide-rom'} ${dVi?'':'hide-vi'}" id="d-lines">${d.l.map((l,i)=>`<div class="line ${sp.indexOf(l[0])%2?'b':''}" data-li="${i}"><span class="who ko">${esc(l[0])}</span><div><div class="kl">${esc(l[1])}</div><div class="roml">${esc(l[2])}</div><div class="vil">${esc(l[3])}</div></div>${playBtn(l[1])}</div>`).join('')}</div></div>`;
  main.querySelector('#d-list').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;dIdx=+b.dataset.i;save('didx',dIdx);stopDialog=true;try{speechSynthesis.cancel()}catch(x){}vDialog()};
  main.querySelector('#kd-rom').onchange=e=>{dRom=e.target.checked;save('drom',dRom);main.querySelector('#d-lines').classList.toggle('hide-rom',!dRom)};
  main.querySelector('#kd-vi').onchange=e=>{dVi=e.target.checked;save('dvi',dVi);main.querySelector('#d-lines').classList.toggle('hide-vi',!dVi)};
  main.querySelector('#d-all').onclick=()=>playDialog(false);
  main.querySelector('#d-shadow').onclick=()=>playDialog(true);
  main.querySelector('#d-stop').onclick=()=>{stopDialog=true;try{speechSynthesis.cancel()}catch(e){}hl(-1)};
}
function hl(i){main.querySelectorAll('.line').forEach(l=>l.classList.toggle('active',+l.dataset.li===i))}
async function playDialog(shadow){
  stopDialog=true;try{speechSynthesis.cancel()}catch(e){}await new Promise(r=>setTimeout(r,120));stopDialog=false;
  const d=KDIALOGS[dIdx];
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
 ['jamo','ㄱ','Đọc chữ cái','Nhìn phụ âm/nguyên âm, chọn phiên âm'],['syl','가','Đọc âm tiết','Nhìn âm tiết, chọn phiên âm'],['sylListen','듣','Nghe, chọn âm tiết','Nghe một âm tiết, chọn chữ đúng'],
 ['mean','뜻','Chọn nghĩa','Nhìn từ tiếng Hàn, chọn nghĩa'],['word','말','Chọn từ','Nhìn nghĩa, chọn từ tiếng Hàn'],['listen','귀','Nghe, chọn từ','Nghe từ, chọn từ đúng'],
 ['hanviet','漢','Hán Việt → từ Hàn','Từ gốc Hán: nhìn âm Hán Việt, chọn từ Hàn'],['fill','빈','Điền vào chỗ trống','Chọn trợ từ / đuôi câu đúng, theo từng điểm ngữ pháp'],['order','순','Sắp xếp câu','Xếp cụm từ, động từ ở cuối'],['wrong','틀','Ôn từ hay sai','Làm lại những từ từng chọn sai']
];
let qDeck=load('qdeck','T1'),qN=load('qn',10),Q=null;
const QN=[[10,'10 câu'],[20,'20 câu'],[30,'30 câu'],[0,'Tất cả']];
const JAMO_ALL=[...L,...V];
const SYL_ALL=(()=>{const a=[];[0,2,3,5,6,7,9,11,12,14,15,16,17,18].forEach(l=>[0,4,8,13,18,20,1,5].forEach(v=>a.push(compose(l,v,0))));[0,2,3,5,6,7,9,11,12].forEach(l=>[0,4,8,13].forEach(v=>[1,4,8,16,17,21].forEach(t=>a.push(compose(l,v,t)))));return a})();
function vPractice(){
  if(Q){quizView();return}
  const wrongN=Object.keys(WRONG).filter(id=>BYID[id]).length;
  main.innerHTML=`<div class="view">
  ${head('Luyện tập 연습',`Chọn số câu mỗi lượt rồi chọn dạng bài. Có ${KFILL.length} câu điền chỗ trống, ${KORDER.length} câu sắp xếp, ${SYL_ALL.length} âm tiết để luyện đọc; các dạng từ vựng được tạo ngẫu nhiên từ ${WORDS.length} từ. Từ chọn sai được gom vào mục “Ôn từ hay sai”.`)}
  <div class="zrow"><span class="label">Số câu mỗi lượt</span><div class="seg" id="q-n">${QN.map(x=>`<button aria-pressed="${x[0]===qN}" data-n="${x[0]}">${x[1]}</button>`).join('')}</div></div>
  <div class="zrow"><span class="label">Lấy từ trong bộ</span><div class="seg" id="q-deck">${DECKS.map(d=>`<button aria-pressed="${d.id===qDeck}" data-d="${d.id}">${d.name}</button>`).join('')}</div></div>
  <div class="modes">${MODES.map(m=>`<button class="mode" data-mode="${m[0]}" ${m[0]==='wrong'&&!wrongN?'disabled':''}><span class="cell" data-l="ko">${m[1]}</span><b>${m[2]}</b><small>${m[3]}${m[0]==='wrong'?` · ${wrongN} từ`:''}</small></button>`).join('')}</div>
  <p class="muted">Các dạng chữ cái, âm tiết, Hán Việt, điền chỗ trống và sắp xếp câu không phụ thuộc bộ từ đã chọn. Muốn luyện riêng một điểm ngữ pháp: vào mục Ngữ pháp, bấm “Làm bài tập” dưới điểm đó.</p></div>`;
  main.querySelector('#q-deck').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;qDeck=b.dataset.d;save('qdeck',qDeck);vPractice()};
  main.querySelector('#q-n').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;qN=+b.dataset.n;save('qn',qN);vPractice()};
  main.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{if(!b.disabled)startQuiz(b.dataset.mode)});
}
function startQuiz(mode,opt){
  opt=opt||{};const pool=deckWords(qDeck);let qs=[];
  const lp=(t,s)=>`<button class="play big" data-say="${esc(s)}" aria-label="Nghe lại">${BIGPLAY}</button><span class="muted">${t}</span>`;
  if(mode==='jamo'){qs=take(JAMO_ALL,qN).map(j=>{const others=pick(JAMO_ALL.filter(x=>JAMO_ROM[x]!==JAMO_ROM[j]),3);
    return {m:mode,prompt:`<span class="kod kbig">${j}</span>`,after:{h:j,r:JAMO_ROM[j],vi:KJAMO_NOTES[j]||'',say:jamoSay(j)},opts:shuffle([j,...others]).map(x=>({html:`<span class="py ro">${esc(JAMO_ROM[x])}</span>`,ok:x===j}))}})}
  if(mode==='syl'){qs=take(SYL_ALL,qN).map(s=>{const others=pick(SYL_ALL.filter(x=>roman(x)!==roman(s)),3);
    return {m:mode,prompt:`<span class="kod kbig">${s}</span>`,after:{h:s,r:roman(s),say:s},opts:shuffle([s,...others]).map(x=>({html:`<span class="py ro">${roman(x)}</span>`,ok:x===s}))}})}
  if(mode==='sylListen'){qs=take(SYL_ALL,qN).map(s=>{const d=decompose(s);const near=SYL_ALL.filter(x=>x!==s&&(decompose(x).v===d.v||decompose(x).l===d.l));
    return {m:mode,prompt:lp('Bấm để nghe lại',s),say:s,auto:true,after:{h:s,r:roman(s),say:s},opts:shuffle([s,...pick(near.length>=3?near:SYL_ALL.filter(x=>x!==s),3)]).map(x=>({html:`<span class="kod">${x}</span>`,ok:x===s}))}})}
  if(['mean','word','listen','wrong'].includes(mode)){
    let src=mode==='wrong'?Object.keys(WRONG).map(id=>BYID[id]).filter(Boolean):pool;src=take(src,qN);
    qs=src.map((w,i)=>{const m=mode==='wrong'?['mean','word','listen'][i%3]:mode;const base=mode==='wrong'?WORDS:pool;
      const key=m==='mean'?'vi':'w';const o=shuffle([w,...pick(base.filter(x=>x.id!==w.id&&x[key]!==w[key]),3)]);
      if(m==='mean')return {m,w,prompt:`<span class="kbig">${esc(w.w)}</span>`,opts:o.map(x=>({html:esc(x.vi),ok:x.id===w.id}))};
      if(m==='word')return {m,w,prompt:`<span class="vi">${esc(w.vi)}</span>`,opts:o.map(x=>({html:`<span class="ko">${esc(x.w)}</span>`,ok:x.id===w.id}))};
      return {m,w,prompt:lp('Bấm để nghe lại',w.w),say:w.w,auto:true,opts:o.map(x=>({html:`<span class="ko">${esc(x.w)}</span>`,ok:x.id===w.id}))}});
  }
  if(mode==='hanviet'){qs=take(SINO,qN).map(w=>{const o=shuffle([w,...pick(SINO.filter(x=>x.hv!==w.hv&&x.w!==w.w),3)]);
    return {m:mode,w,prompt:`<span class="vi">${esc(w.hv)}</span>${SET.hanja?`<span class="hanja">${esc(w.hj)}</span>`:''}<span class="muted">Từ Hàn nào có âm Hán Việt này?</span>`,opts:o.map(x=>({html:`<span class="ko">${esc(x.w)}</span>`,ok:x.id===w.id}))}})}
  if(mode==='order')qs=take(KORDER,qN).map(o=>({m:'order',o,pool:shuffle(o.w.map(t=>({t}))),ans:[]}));
  if(mode==='fill'){let src=opt.g!=null?KFILL.filter(f=>f.g===opt.g):KFILL;src=opt.g!=null?shuffle(src):take(src,qN);
    qs=src.map(f=>({m:'fill',f,prompt:`${opt.g!=null&&KGRAMMAR[opt.g]?`<span class="label">${esc(KGRAMMAR[opt.g].t)}</span>`:''}<span class="ko" data-sent>${esc(f.q).replace('___','<span class="blank">　　</span>')}</span><span class="muted">${esc(f.vi)}</span>`,
      opts:shuffle(f.o.map((x,i)=>({html:`<span class="ko">${esc(x)}</span>`,ok:i===f.a})))}))}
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
      <div class="order-ans" id="o-ans">${q.ans.length?q.ans.map((k,j)=>`<button class="tok ko" data-rm="${j}">${esc(q.pool[k].t)}</button>`).join(''):'<span class="muted">Bấm từng cụm bên dưới theo đúng thứ tự…</span>'}</div>
      <div class="order-pool">${q.pool.map((p,k)=>`<button class="tok ko" data-add="${k}" ${q.ans.includes(k)?'disabled':''}>${esc(p.t)}</button>`).join('')}</div>
      <div id="q-ex"></div>
      <div class="row end" id="o-btns"><button type="button" class="btn gh" id="o-clear">Xếp lại</button><button type="button" class="btn" id="o-check" ${q.ans.length===q.pool.length?'':'disabled'}>Kiểm tra</button></div></div></div>`;
    main.querySelector('#q-quit').onclick=()=>{Q=null;vPractice()};
    main.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{q.ans.push(+b.dataset.add);quizView()});
    main.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{q.ans.splice(+b.dataset.rm,1);quizView()});
    main.querySelector('#o-clear').onclick=()=>{q.ans=[];quizView()};
    main.querySelector('#o-check').onclick=()=>{
      const got=q.ans.map(k=>q.pool[k].t).join(' '),right=q.o.w.join(' ');const ok=got===right||(q.o.alt||[]).includes(got);
      const re=Q.re;Q.answered=true;if(!re){if(ok)Q.score++;else Q.wrong.push({h:right,vi:q.o.vi})}
      main.querySelector('#o-ans').classList.add(ok?'ok':'no');
      main.querySelector('#q-ex').innerHTML=CJK.exp(ok,`<p class="exp-w">${ok?'':'Đáp án: '}<span class="ko">${esc(right)}</span>${playBtn(right)}</p>`);
      main.querySelectorAll('.tok,#o-clear,#o-check').forEach(b=>b.disabled=true);
      main.querySelector('#o-btns').hidden=true;main.querySelector('#q-next').onclick=next;CJK.show(main);if(!re)speak(right);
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
      main.querySelector('#q-ex').innerHTML=CJK.exp(o.ok,`<p class="exp-w"><span class="ko">${esc(full)}</span>${playBtn(full)}</p><p class="roml">${esc(f.r||'')}</p><p>${esc(f.why||'')}</p>`);
      const nx=main.querySelector('#q-next');nx.onclick=next;CJK.show(main);if(!re)speak(full);return}
    let info;
    if(q.w){const w=q.w;info={h:w.w,r:roman(w.w),vi:w.vi,say:w.w,hv:w.hj!=='—'?(SET.hanja?w.hj+' · ':'')+w.hv:''};
      if(!re){if(!o.ok){WRONG[w.id]=(WRONG[w.id]||0)+1}else if(WRONG[w.id]){WRONG[w.id]--;if(WRONG[w.id]<=0)delete WRONG[w.id]}saveWrong()}}
    else info=q.after;
    if(!o.ok)b.classList.add('wrong');if(!re){if(o.ok)Q.score++;else Q.wrong.push({h:info.h,vi:info.vi||info.r})}
    main.querySelector('#q-ex').innerHTML=CJK.exp(o.ok,`<p class="exp-w"><span class="ko">${esc(info.h)}</span>${playBtn(info.say)}</p><p>${SET.rom||!q.w?`<span class="rom">${esc(info.r)}</span>`:''}${info.hv?` <span class="hv">${esc(info.hv)}</span>`:''}</p>${info.vi?`<p>${esc(info.vi)}</p>`:''}`);
    const nx=main.querySelector('#q-next');nx.onclick=next;CJK.show(main);
    if(!q.auto&&!re)speak(info.say);
  });
}
function next(){Q.i++;Q.answered=false;quizView();jump(0)}
function finish(){
  const n=Q.qs.length,s=Q.score,m=Q.mode,op=Q.opt;
  const msg=s===n?'Hoàn hảo! 완벽해요!':s>=n*.8?'Rất tốt! 잘했어요!':s>=n*.5?'Khá rồi, cố thêm chút nữa. 화이팅!':'Cần ôn lại. 괜찮아요, 다시 해 봐요!';
  main.innerHTML=CJK.result(Q,msg,w=>`<div>${playBtn(w.h)}<span><b class="ko">${esc(w.h)}</b><small>${esc(w.vi||'')}</small></span></div>`);
  main.querySelector('#q-again').onclick=()=>startQuiz(m,op);
  main.querySelector('#q-back').onclick=()=>{Q=null;vPractice()};
}

swipeCard(main,'.fc.flip',good=>rate(good?2:1));
window.__X.ko={
  words(deck,q){if(deck&&DECKS.some(d=>d.id===deck)){wDeck=deck;save('wdeck',deck)}wQ=q||'';go('tuvung')},
  cards(deck,n){if(deck){fDeck=deck;save('fdeck',deck);fChunk=n==null?1:n;save('fchunk',fChunk)}go('the')},
  quiz(mode,opt,deck){if(deck&&DECKS.some(d=>d.id===deck)){qDeck=deck;save('qdeck',deck)}Q=null;go('luyentap');startQuiz(mode,opt)},
  dialog(i){dIdx=i;save('didx',i);go('hoithoai')},jamo(j){hSel=j;save('hsel',j);go('hangul')},
  grammar:KGRAMMAR.map(g=>[g.t,g.f,g.x]),dialogs:KDIALOGS.map(d=>[d.t,d.s]),decks:DECKS,modes:MODES,
  wrong:()=>Object.keys(WRONG).filter(id=>BYID[id]).length,card:()=>({deck:fDeck,n:fChunk,done:fDone}),
  set:SET,save:saveSet,voices:()=>VOICES,voice,speak,render:()=>{if(active()){still=true;render();still=false}},hello:'안녕하세요. 같이 공부해요.',opts:[["rom","Hiện phiên âm La-tinh"],["hanja","Hiện Hanja cho từ gốc Hán"]],min:0.5,max:1.2,
};
if(active())render();
document.addEventListener('themechange',()=>{if(active()&&/^(chuhan|kana|kanji|hangul)$/.test(cur))render()});
})();
