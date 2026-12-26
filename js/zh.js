(function(){
'use strict';
/* ===== Dữ liệu học: hanzi | pinyin (tách âm tiết) | Hán Việt | nghĩa ===== */
const RAW_HSK1 = `爱|ài|ÁI|yêu
八|bā|BÁT|số tám
爸爸|bà ba|BA BA|bố
杯子|bēi zi|BÔI TỬ|cái cốc
北京|Běi jīng|BẮC KINH|Bắc Kinh
本|běn|BẢN|quyển (lượng từ cho sách)
不|bù|BẤT|không
不客气|bú kè qi|BẤT KHÁCH KHÍ|không có gì, đừng khách sáo
菜|cài|THÁI|món ăn; rau
茶|chá|TRÀ|trà
吃|chī|NGẬT|ăn
出租车|chū zū chē|XUẤT TÔ XA|taxi
打电话|dǎ diàn huà|ĐẢ ĐIỆN THOẠI|gọi điện thoại
大|dà|ĐẠI|to, lớn
的|de|ĐÍCH|trợ từ sở hữu / định ngữ
点|diǎn|ĐIỂM|giờ; điểm
电脑|diàn nǎo|ĐIỆN NÃO|máy tính
电视|diàn shì|ĐIỆN THỊ|tivi
电影|diàn yǐng|ĐIỆN ẢNH|phim
东西|dōng xi|ĐÔNG TÂY|đồ vật, đồ đạc
都|dōu|ĐÔ|đều
读|dú|ĐỘC|đọc
对不起|duì bu qǐ|ĐỐI BẤT KHỞI|xin lỗi
多|duō|ĐA|nhiều
多少|duō shao|ĐA THIỂU|bao nhiêu
儿子|ér zi|NHI TỬ|con trai
二|èr|NHỊ|số hai
饭店|fàn diàn|PHẠN ĐIẾM|nhà hàng; khách sạn
飞机|fēi jī|PHI CƠ|máy bay
分钟|fēn zhōng|PHÂN CHUNG|phút
高兴|gāo xìng|CAO HỨNG|vui mừng
个|gè|CÁ|cái, chiếc (lượng từ chung)
工作|gōng zuò|CÔNG TÁC|làm việc; công việc
狗|gǒu|CẨU|con chó
汉语|Hàn yǔ|HÁN NGỮ|tiếng Hán
好|hǎo|HẢO|tốt, hay
号|hào|HIỆU|ngày (trong tháng); số
喝|hē|HÁT|uống
和|hé|HÒA|và
很|hěn|NGẬN|rất
后面|hòu miàn|HẬU DIỆN|phía sau
回|huí|HỒI|về, quay lại
会|huì|HỘI|biết (làm gì); sẽ
几|jǐ|KỶ|mấy
家|jiā|GIA|nhà, gia đình
叫|jiào|KHIẾU|gọi; tên là
今天|jīn tiān|KIM THIÊN|hôm nay
九|jiǔ|CỬU|số chín
开|kāi|KHAI|mở; lái (xe)
看|kàn|KHÁN|xem, nhìn
看见|kàn jiàn|KHÁN KIẾN|nhìn thấy
块|kuài|KHỐI|đồng, tệ (khẩu ngữ); miếng, cục
来|lái|LAI|đến
老师|lǎo shī|LÃO SƯ|giáo viên
了|le|LIỄU|trợ từ hoàn thành / thay đổi
冷|lěng|LÃNH|lạnh
里|lǐ|LÝ|bên trong
六|liù|LỤC|số sáu
妈妈|mā ma|MA MA|mẹ
吗|ma|MA|trợ từ nghi vấn (… không?)
买|mǎi|MÃI|mua
猫|māo|MIÊU|con mèo
没关系|méi guān xi|MỘT QUAN HỆ|không sao
没有|méi yǒu|MỘT HỮU|không có; chưa
米饭|mǐ fàn|MỄ PHẠN|cơm
名字|míng zi|DANH TỰ|tên
明天|míng tiān|MINH THIÊN|ngày mai
哪|nǎ|NA|nào
哪儿|nǎr|NA NHI|đâu, chỗ nào
那|nà|NA|kia, đó
呢|ne|NI|trợ từ (còn … thì sao?)
能|néng|NĂNG|có thể (khả năng)
你|nǐ|NHĨ|bạn, anh, chị
年|nián|NIÊN|năm
女儿|nǚ ér|NỮ NHI|con gái
朋友|péng you|BẰNG HỮU|bạn bè
漂亮|piào liang|PHIÊU LƯỢNG|xinh đẹp
苹果|píng guǒ|BÌNH QUẢ|quả táo
七|qī|THẤT|số bảy
前面|qián miàn|TIỀN DIỆN|phía trước
钱|qián|TIỀN|tiền
请|qǐng|THỈNH|mời; xin (lịch sự)
去|qù|KHỨ|đi
热|rè|NHIỆT|nóng
人|rén|NHÂN|người
认识|rèn shi|NHẬN THỨC|quen biết
三|sān|TAM|số ba
商店|shāng diàn|THƯƠNG ĐIẾM|cửa hàng
上|shàng|THƯỢNG|trên
上午|shàng wǔ|THƯỢNG NGỌ|buổi sáng
少|shǎo|THIỂU|ít
谁|shéi|THÙY|ai
什么|shén me|THẬP MA|cái gì
十|shí|THẬP|số mười
时候|shí hou|THỜI HẬU|lúc, khi
是|shì|THỊ|là
书|shū|THƯ|sách
水|shuǐ|THỦY|nước
水果|shuǐ guǒ|THỦY QUẢ|hoa quả
睡觉|shuì jiào|THỤY GIÁC|ngủ
说|shuō|THUYẾT|nói
四|sì|TỨ|số bốn
岁|suì|TUẾ|tuổi
他|tā|THA|anh ấy, ông ấy
她|tā|THA|cô ấy, bà ấy
太|tài|THÁI|quá
天气|tiān qì|THIÊN KHÍ|thời tiết
听|tīng|THÍNH|nghe
同学|tóng xué|ĐỒNG HỌC|bạn học
喂|wèi|UY|a-lô; này (gọi)
我|wǒ|NGÃ|tôi
我们|wǒ men|NGÃ MÔN|chúng tôi, chúng ta
五|wǔ|NGŨ|số năm
喜欢|xǐ huan|HỈ HOAN|thích
下|xià|HẠ|dưới; tiếp theo
下午|xià wǔ|HẠ NGỌ|buổi chiều
下雨|xià yǔ|HẠ VŨ|mưa
先生|xiān sheng|TIÊN SINH|ông, ngài; chồng
现在|xiàn zài|HIỆN TẠI|bây giờ
想|xiǎng|TƯỞNG|muốn; nghĩ; nhớ
小|xiǎo|TIỂU|nhỏ
小姐|xiǎo jiě|TIỂU THƯ|cô (gọi phụ nữ trẻ)
些|xiē|TA|một vài, những
写|xiě|TẢ|viết
谢谢|xiè xie|TẠ TẠ|cảm ơn
星期|xīng qī|TINH KỲ|tuần; thứ
学生|xué sheng|HỌC SINH|học sinh
学习|xué xí|HỌC TẬP|học
学校|xué xiào|HỌC HIỆU|trường học
一|yī|NHẤT|số một
一点儿|yì diǎnr|NHẤT ĐIỂM NHI|một chút
衣服|yī fu|Y PHỤC|quần áo
医生|yī shēng|Y SINH|bác sĩ
医院|yī yuàn|Y VIỆN|bệnh viện
椅子|yǐ zi|Ỷ TỬ|cái ghế
有|yǒu|HỮU|có
月|yuè|NGUYỆT|tháng; mặt trăng
在|zài|TẠI|ở, tại; đang
再见|zài jiàn|TÁI KIẾN|tạm biệt
怎么|zěn me|CHẨM MA|thế nào, sao
怎么样|zěn me yàng|CHẨM MA DẠNG|thế nào (hỏi ý kiến)
这|zhè|GIÁ|này, đây
中国|Zhōng guó|TRUNG QUỐC|Trung Quốc
中午|zhōng wǔ|TRUNG NGỌ|buổi trưa
住|zhù|TRÚ|ở, sống
桌子|zhuō zi|TRÁC TỬ|cái bàn
字|zì|TỰ|chữ
昨天|zuó tiān|TẠC THIÊN|hôm qua
坐|zuò|TỌA|ngồi; đi (xe, máy bay)
做|zuò|TỐ|làm`;

const RAW_HSK2 = `吧|ba|BA|trợ từ gợi ý (… nhé, … đi)
白|bái|BẠCH|trắng
百|bǎi|BÁCH|trăm
帮助|bāng zhù|BANG TRỢ|giúp đỡ
报纸|bào zhǐ|BÁO CHỈ|báo giấy
比|bǐ|TỈ|so với, hơn
别|bié|BIỆT|đừng
宾馆|bīn guǎn|TÂN QUÁN|khách sạn
长|cháng|TRƯỜNG|dài
唱歌|chàng gē|XƯỚNG CA|hát
出|chū|XUẤT|ra
穿|chuān|XUYÊN|mặc
次|cì|THỨ|lần
从|cóng|TÙNG|từ (điểm bắt đầu)
错|cuò|THÁC|sai
打篮球|dǎ lán qiú|ĐẢ LAM CẦU|chơi bóng rổ
大家|dà jiā|ĐẠI GIA|mọi người
到|dào|ĐÁO|đến
得|de|ĐẮC|trợ từ bổ ngữ trình độ
等|děng|ĐẲNG|đợi
弟弟|dì di|ĐỆ ĐỆ|em trai
第一|dì yī|ĐỆ NHẤT|thứ nhất
懂|dǒng|ĐỔNG|hiểu
对|duì|ĐỐI|đúng; đối với
房间|fáng jiān|PHÒNG GIAN|căn phòng
非常|fēi cháng|PHI THƯỜNG|vô cùng
服务员|fú wù yuán|PHỤC VỤ VIÊN|nhân viên phục vụ
高|gāo|CAO|cao
告诉|gào su|CÁO TỐ|nói cho biết
哥哥|gē ge|CA CA|anh trai
给|gěi|CẤP|cho, đưa
公共汽车|gōng gòng qì chē|CÔNG CỘNG KHÍ XA|xe buýt
公斤|gōng jīn|CÔNG CÂN|ki-lô-gam, cân
公司|gōng sī|CÔNG TY|công ty
贵|guì|QUÝ|đắt
过|guo|QUÁ|trợ từ: đã từng
还|hái|HOÀN|vẫn, còn
孩子|hái zi|HÀI TỬ|trẻ con
好吃|hǎo chī|HẢO NGẬT|ngon
黑|hēi|HẮC|đen
红|hóng|HỒNG|đỏ
欢迎|huān yíng|HOAN NGHÊNH|chào mừng, hoan nghênh
回答|huí dá|HỒI ĐÁP|trả lời
火车站|huǒ chē zhàn|HỎA XA TRẠM|ga tàu hỏa
机场|jī chǎng|CƠ TRƯỜNG|sân bay
鸡蛋|jī dàn|KÊ ĐẢN|trứng gà
件|jiàn|KIỆN|chiếc (áo); việc
教室|jiào shì|GIÁO THẤT|phòng học
姐姐|jiě jie|THƯ THƯ|chị gái
介绍|jiè shào|GIỚI THIỆU|giới thiệu
进|jìn|TIẾN|vào
近|jìn|CẬN|gần
就|jiù|TỰU|liền, ngay; chính là
觉得|jué de|GIÁC ĐẮC|cảm thấy
咖啡|kā fēi|GIA PHI|cà phê
开始|kāi shǐ|KHAI THỦY|bắt đầu
考试|kǎo shì|KHẢO THÍ|thi, kỳ thi
可能|kě néng|KHẢ NĂNG|có thể, có lẽ
可以|kě yǐ|KHẢ DĨ|có thể, được phép
课|kè|KHÓA|bài học, tiết học
快|kuài|KHOÁI|nhanh
快乐|kuài lè|KHOÁI LẠC|vui vẻ
累|lèi|LỤY|mệt
离|lí|LY|cách (khoảng cách)
两|liǎng|LƯỠNG|hai (dùng với lượng từ)
零|líng|LINH|số không
路|lù|LỘ|đường
旅游|lǚ yóu|LỮ DU|du lịch
卖|mài|MẠI|bán
慢|màn|MẠN|chậm
忙|máng|MANG|bận
每|měi|MỖI|mỗi
妹妹|mèi mei|MUỘI MUỘI|em gái
门|mén|MÔN|cửa
面条|miàn tiáo|MIẾN ĐIỀU|mì sợi
男|nán|NAM|nam, đàn ông
您|nín|NÂM|ngài, ông, bà (kính trọng)
牛奶|niú nǎi|NGƯU NÃI|sữa bò
女|nǚ|NỮ|nữ, phụ nữ
旁边|páng biān|BÀNG BIÊN|bên cạnh
跑步|pǎo bù|BÀO BỘ|chạy bộ
便宜|pián yi|TIỆN NGHI|rẻ
票|piào|PHIẾU|vé
妻子|qī zi|THÊ TỬ|vợ
起床|qǐ chuáng|KHỞI SÀNG|thức dậy
千|qiān|THIÊN|nghìn
铅笔|qiān bǐ|DUYÊN BÚT|bút chì
晴|qíng|TÌNH|trời nắng, quang
去年|qù nián|KHỨ NIÊN|năm ngoái
让|ràng|NHƯỢNG|để, bảo, khiến
日|rì|NHẬT|ngày; mặt trời
上班|shàng bān|THƯỢNG BAN|đi làm
身体|shēn tǐ|THÂN THỂ|sức khỏe; cơ thể
生病|shēng bìng|SINH BỆNH|bị ốm
生日|shēng rì|SINH NHẬT|sinh nhật
时间|shí jiān|THỜI GIAN|thời gian
事情|shì qing|SỰ TÌNH|sự việc, chuyện
手表|shǒu biǎo|THỦ BIỂU|đồng hồ đeo tay
手机|shǒu jī|THỦ CƠ|điện thoại di động
说话|shuō huà|THUYẾT THOẠI|nói chuyện
送|sòng|TỐNG|tặng; tiễn; giao
虽然…但是|suī rán … dàn shì|TUY NHIÊN … ĐÃN THỊ|tuy … nhưng
它|tā|THA|nó (vật, con vật)
踢足球|tī zú qiú|THÍCH TÚC CẦU|đá bóng
题|tí|ĐỀ|câu hỏi, đề bài
跳舞|tiào wǔ|KHIÊU VŨ|nhảy múa
外|wài|NGOẠI|bên ngoài
完|wán|HOÀN|xong, hết
玩|wán|NGOẠN|chơi
晚上|wǎn shang|VÃN THƯỢNG|buổi tối
往|wǎng|VÃNG|về phía
为什么|wèi shén me|VỊ THẬP MA|tại sao
问|wèn|VẤN|hỏi
问题|wèn tí|VẤN ĐỀ|vấn đề; câu hỏi
西瓜|xī guā|TÂY QUA|dưa hấu
希望|xī wàng|HY VỌNG|hy vọng
洗|xǐ|TẨY|rửa, giặt
小时|xiǎo shí|TIỂU THỜI|giờ, tiếng đồng hồ
笑|xiào|TIẾU|cười
新|xīn|TÂN|mới
姓|xìng|TÍNH|họ (tên họ)
休息|xiū xi|HƯU TỨC|nghỉ ngơi
雪|xuě|TUYẾT|tuyết
颜色|yán sè|NHAN SẮC|màu sắc
眼睛|yǎn jing|NHÃN TINH|mắt
羊肉|yáng ròu|DƯƠNG NHỤC|thịt cừu
药|yào|DƯỢC|thuốc
要|yào|YẾU|muốn; cần; sắp
也|yě|DÃ|cũng
一起|yì qǐ|NHẤT KHỞI|cùng nhau
一下|yí xià|NHẤT HẠ|một chút, thử (làm gì)
已经|yǐ jīng|DĨ KINH|đã (rồi)
意思|yì si|Ý TƯ|ý nghĩa
因为…所以|yīn wèi … suǒ yǐ|NHÂN VỊ … SỞ DĨ|vì … nên
阴|yīn|ÂM|trời âm u
游泳|yóu yǒng|DU VỊNH|bơi
右边|yòu bian|HỮU BIÊN|bên phải
鱼|yú|NGƯ|con cá
远|yuǎn|VIỄN|xa
运动|yùn dòng|VẬN ĐỘNG|thể thao, vận động
再|zài|TÁI|lại, nữa (lần sau)
早上|zǎo shang|TẢO THƯỢNG|sáng sớm
丈夫|zhàng fu|TRƯỢNG PHU|chồng
找|zhǎo|TRẢO|tìm
着|zhe|TRƯỚC|trợ từ: đang, trạng thái kéo dài
真|zhēn|CHÂN|thật
正在|zhèng zài|CHÍNH TẠI|đang
知道|zhī dao|TRI ĐẠO|biết
准备|zhǔn bèi|CHUẨN BỊ|chuẩn bị
走|zǒu|TẨU|đi (bộ); rời đi
最|zuì|TỐI|nhất
左边|zuǒ bian|TẢ BIÊN|bên trái`;

const RAW_WORK = `工厂|gōng chǎng|CÔNG XƯỞNG|nhà máy
生产|shēng chǎn|SINH SẢN|sản xuất
工人|gōng rén|CÔNG NHÂN|công nhân
仓库|cāng kù|THƯƠNG KHỐ|kho hàng
订单|dìng dān|ĐÍNH ĐƠN|đơn đặt hàng
发货|fā huò|PHÁT HÓA|giao hàng, xuất hàng
样品|yàng pǐn|DẠNG PHẨM|hàng mẫu
质量|zhì liàng|CHẤT LƯỢNG|chất lượng
价格|jià gé|GIÁ CÁCH|giá cả
付款|fù kuǎn|PHÓ KHOẢN|thanh toán
发票|fā piào|PHÁT PHIẾU|hóa đơn
合同|hé tong|HỢP ĐỒNG|hợp đồng
客户|kè hù|KHÁCH HỘ|khách hàng
经理|jīng lǐ|KINH LÝ|giám đốc, quản lý
老板|lǎo bǎn|LÃO BẢN|sếp, ông chủ
同事|tóng shì|ĐỒNG SỰ|đồng nghiệp
部门|bù mén|BỘ MÔN|phòng ban
会议|huì yì|HỘI NGHỊ|cuộc họp
开会|kāi huì|KHAI HỘI|họp
加班|jiā bān|GIA BAN|tăng ca
工资|gōng zī|CÔNG TƯ|tiền lương
请假|qǐng jià|THỈNH GIẢ|xin nghỉ phép
出差|chū chāi|XUẤT SAI|đi công tác
面试|miàn shì|DIỆN THÍ|phỏng vấn
简历|jiǎn lì|GIẢN LỊCH|CV, sơ yếu lý lịch
翻译|fān yì|PHIÊN DỊCH|phiên dịch
邮件|yóu jiàn|BƯU KIỆN|email, thư
微信|Wēi xìn|VI TÍN|WeChat
项目|xiàng mù|HẠNG MỤC|dự án
计划|jì huà|KẾ HOẠCH|kế hoạch
负责|fù zé|PHỤ TRÁCH|phụ trách
解决|jiě jué|GIẢI QUYẾT|giải quyết
报告|bào gào|BÁO CÁO|báo cáo
数据|shù jù|SỐ CỨ|dữ liệu
分析|fēn xī|PHÂN TÍCH|phân tích
测试|cè shì|TRẮC THÍ|kiểm thử, test
市场|shì chǎng|THỊ TRƯỜNG|thị trường
产品|chǎn pǐn|SẢN PHẨM|sản phẩm
销售|xiāo shòu|TIÊU THỤ|bán hàng; doanh số
收入|shōu rù|THU NHẬP|doanh thu, thu nhập
利润|lì rùn|LỢI NHUẬN|lợi nhuận
成本|chéng běn|THÀNH BẢN|chi phí, giá vốn
广告|guǎng gào|QUẢNG CÁO|quảng cáo
游戏|yóu xì|DU HÍ|trò chơi, game
手游|shǒu yóu|THỦ DU|game mobile
玩家|wán jiā|NGOẠN GIA|người chơi
用户|yòng hù|DỤNG HỘ|người dùng
关卡|guān qiǎ|QUAN TẠP|màn chơi (level)
难度|nán dù|NAN ĐỘ|độ khó
留存|liú cún|LƯU TỒN|tỉ lệ giữ chân (retention)
付费|fù fèi|PHÓ PHÍ|trả phí
充值|chōng zhí|SUNG TRỊ|nạp tiền
下载|xià zài|HẠ TẢI|tải xuống
更新|gēng xīn|CANH TÂN|cập nhật
版本|bǎn běn|BẢN BẢN|phiên bản
上线|shàng xiàn|THƯỢNG TUYẾN|ra mắt, lên sóng
活动|huó dòng|HOẠT ĐỘNG|sự kiện, hoạt động
奖励|jiǎng lì|TƯỞNG LỆ|phần thưởng
道具|dào jù|ĐẠO CỤ|vật phẩm (item)
金币|jīn bì|KIM TỆ|tiền vàng (coin)
策划|cè huà|SÁCH HOẠCH|thiết kế game; lên kế hoạch
程序员|chéng xù yuán|TRÌNH TỰ VIÊN|lập trình viên
美术|měi shù|MỸ THUẬT|mỹ thuật (art)
服务器|fú wù qì|PHỤC VỤ KHÍ|máy chủ (server)`;

/* ===== Ngữ pháp ===== */
const GRAMMAR = [
 {lv:1,t:'Câu chữ 是 — “A là B”',f:'A + 是 + B',x:'Phủ định: A + 不是 + B. 是 chỉ nối hai danh từ; KHÔNG dùng 是 trước tính từ.',ex:[['我是越南人。','Wǒ shì Yuènán rén.','Tôi là người Việt Nam.'],['他不是老师。','Tā bú shì lǎoshī.','Anh ấy không phải giáo viên.']],vn:'Người Việt hay nói “我是很忙” (tôi thì bận). Sai! Tính từ đứng thẳng sau 很: 我很忙。'},
 {lv:1,t:'Câu tính từ với 很',f:'Chủ ngữ + 很 + tính từ',x:'Câu khẳng định với tính từ gần như luôn cần 很 (không nhất thiết mang nghĩa “rất”). Phủ định dùng 不 + tính từ.',ex:[['我很忙。','Wǒ hěn máng.','Tôi bận.'],['今天不冷。','Jīntiān bù lěng.','Hôm nay không lạnh.']],vn:'Bỏ 很 thì câu nghe như đang so sánh (“tôi thì bận, còn…”).'},
 {lv:1,t:'Câu hỏi với 吗',f:'Câu trần thuật + 吗？',x:'Thêm 吗 cuối câu để thành câu hỏi có/không. Trả lời bằng cách lặp lại động từ/tính từ, không dùng “có/không” chung chung.',ex:[['你是学生吗？','Nǐ shì xuésheng ma?','Bạn là học sinh à?'],['你忙吗？——很忙。','Nǐ máng ma? — Hěn máng.','Bạn bận không? — Bận lắm.']],vn:'Không dùng 吗 khi câu đã có từ để hỏi (什么, 谁, 哪儿…).'},
 {lv:1,t:'Phủ định 不 và 没',f:'不 + động từ (hiện tại, tương lai, thói quen) · 没 + động từ (quá khứ, chưa xảy ra)',x:'不 phủ định ý muốn, thói quen, sự thật. 没/没有 phủ định việc đã xảy ra; 有 chỉ phủ định bằng 没.',ex:[['我不喝咖啡。','Wǒ bù hē kāfēi.','Tôi không uống cà phê (thói quen).'],['我昨天没去公司。','Wǒ zuótiān méi qù gōngsī.','Hôm qua tôi không đi công ty.'],['我没有钱。','Wǒ méiyǒu qián.','Tôi không có tiền.']],vn:'Không bao giờ nói “不有”. Và khi đã dùng 没 thì bỏ 了: 我没去了 là sai.'},
 {lv:1,t:'Định ngữ đứng TRƯỚC danh từ (的)',f:'Định ngữ + 的 + danh từ',x:'Ngược với tiếng Việt: phần bổ nghĩa luôn đứng trước. Quan hệ thân thiết (我妈妈, 我们公司) có thể bỏ 的.',ex:[['我的手机','wǒ de shǒujī','điện thoại của tôi'],['很贵的衣服','hěn guì de yīfu','bộ quần áo rất đắt'],['我们公司','wǒmen gōngsī','công ty chúng tôi']],vn:'Lỗi số 1 của người Việt: nói theo trật tự “quần áo đắt”. Nhớ: tiếng Trung đọc NGƯỢC tiếng Việt ở cụm danh từ.'},
 {lv:1,t:'Trạng ngữ thời gian, địa điểm đứng TRƯỚC động từ',f:'Chủ ngữ + thời gian + 在 + nơi chốn + động từ + tân ngữ',x:'Thời gian đứng đầu câu hoặc ngay sau chủ ngữ. Nơi chốn (在…) đứng trước động từ.',ex:[['我明天在公司开会。','Wǒ míngtiān zài gōngsī kāihuì.','Ngày mai tôi họp ở công ty.'],['她每天早上七点起床。','Tā měitiān zǎoshang qī diǎn qǐchuáng.','Mỗi sáng cô ấy dậy lúc 7 giờ.']],vn:'Tiếng Việt để “ở công ty” sau động từ. Tiếng Trung đưa lên trước: 在公司开会, không nói 开会在公司.'},
 {lv:1,t:'Lượng từ',f:'Số + lượng từ + danh từ',x:'Giữa số (hoặc 这/那/几) và danh từ bắt buộc có lượng từ. Số 2 đứng trước lượng từ dùng 两, không dùng 二 (两个人, không nói 二个人).',ex:[['一个人','yí ge rén','một người'],['两本书','liǎng běn shū','hai quyển sách'],['这件衣服','zhè jiàn yīfu','bộ quần áo này'],['三杯茶','sān bēi chá','ba cốc trà']],vn:'Tiếng Việt cũng có loại từ (cái, con, chiếc), nên học lượng từ đi kèm danh từ như một cặp.'},
 {lv:1,t:'Đại từ nghi vấn giữ nguyên vị trí',f:'Đặt 什么/谁/哪儿/几/多少/怎么 vào đúng chỗ của thông tin cần hỏi',x:'Không đảo từ để hỏi lên đầu câu như tiếng Anh; vị trí giống tiếng Việt.',ex:[['你叫什么名字？','Nǐ jiào shénme míngzi?','Bạn tên là gì?'],['你去哪儿？','Nǐ qù nǎr?','Bạn đi đâu?'],['这个多少钱？','Zhège duōshao qián?','Cái này bao nhiêu tiền?'],['你家有几个人？','Nǐ jiā yǒu jǐ ge rén?','Nhà bạn có mấy người?']],vn:'Điểm dễ: trật tự giống tiếng Việt. 几 dùng cho số nhỏ (dưới 10), 多少 cho số bất kỳ.'},
 {lv:1,t:'Câu hỏi chính phản (V不V)',f:'Động từ/tính từ + 不 + động từ/tính từ',x:'Một cách hỏi có/không khác, tự nhiên trong khẩu ngữ. Không thêm 吗.',ex:[['你去不去？','Nǐ qù bu qù?','Bạn có đi không?'],['这个菜好吃不好吃？','Zhège cài hǎochī bu hǎochī?','Món này có ngon không?']],vn:'Đã dùng V不V thì không thêm 吗 nữa.'},
 {lv:1,t:'Trợ từ 呢 — “còn … thì sao?”',f:'Danh từ/đại từ + 呢？',x:'Hỏi lại cùng câu hỏi với người khác. Cũng dùng để hỏi “… đâu rồi?”.',ex:[['我很好，你呢？','Wǒ hěn hǎo, nǐ ne?','Tôi khỏe, còn bạn?'],['我的手机呢？','Wǒ de shǒujī ne?','Điện thoại của tôi đâu rồi?']],vn:''},
 {lv:1,t:'在 — “ở” và “đang”',f:'在 + nơi chốn (ở) · 在 + động từ (đang)',x:'在 vừa là động từ “ở”, vừa là giới từ đứng trước động từ, vừa là phó từ chỉ tiếp diễn.',ex:[['我在家。','Wǒ zài jiā.','Tôi ở nhà.'],['我在吃饭。','Wǒ zài chī fàn.','Tôi đang ăn cơm.']],vn:''},
 {lv:1,t:'Động từ năng nguyện: 会 · 能 · 可以 · 想',f:'会 (biết do học) · 能 (có khả năng/điều kiện) · 可以 (được phép) · 想 (muốn)',x:'Đứng trước động từ chính.',ex:[['我会说汉语。','Wǒ huì shuō Hànyǔ.','Tôi biết nói tiếng Trung.'],['我今天不能去。','Wǒ jīntiān bù néng qù.','Hôm nay tôi không đi được.'],['这儿可以坐吗？','Zhèr kěyǐ zuò ma?','Chỗ này ngồi được không?'],['我想喝茶。','Wǒ xiǎng hē chá.','Tôi muốn uống trà.']],vn:'Tiếng Việt dùng “được” cho cả ba nghĩa, nên hay dùng nhầm. Hỏi mình: đã học mà biết (会), có điều kiện làm được (能), hay được phép (可以)?'},
 {lv:1,t:'了 — hoàn thành và thay đổi',f:'Động từ + 了 + (số lượng) tân ngữ · Câu + 了 (tình huống đã thay đổi)',x:'了 sau động từ: hành động đã hoàn thành. 了 cuối câu: có tình huống mới.',ex:[['我买了三本书。','Wǒ mǎi le sān běn shū.','Tôi đã mua ba quyển sách.'],['下雨了。','Xià yǔ le.','Trời mưa rồi.'],['我饿了。','Wǒ è le.','Tôi đói rồi.']],vn:'了 không phải “thì quá khứ”. Thói quen trong quá khứ không dùng 了: 我以前每天跑步 (trước đây ngày nào tôi cũng chạy).'},
 {lv:2,t:'过 — đã từng',f:'Động từ + 过 + tân ngữ · Phủ định: 没 + động từ + 过',x:'Diễn tả kinh nghiệm đã có trong quá khứ.',ex:[['我去过北京。','Wǒ qù guo Běijīng.','Tôi đã từng đến Bắc Kinh.'],['我没吃过羊肉。','Wǒ méi chī guo yángròu.','Tôi chưa từng ăn thịt cừu.']],vn:''},
 {lv:2,t:'So sánh với 比',f:'A + 比 + B + tính từ (+ mức chênh)',x:'Không dùng 很/非常 trước tính từ trong câu 比; muốn nói “hơn nhiều” thì thêm 多了 hoặc 得多 phía sau.',ex:[['今天比昨天冷。','Jīntiān bǐ zuótiān lěng.','Hôm nay lạnh hơn hôm qua.'],['他比我高十公分。','Tā bǐ wǒ gāo shí gōngfēn.','Anh ấy cao hơn tôi 10 cm.'],['这个比那个贵多了。','Zhège bǐ nàge guì duō le.','Cái này đắt hơn cái kia nhiều.']],vn:'Sai phổ biến: 今天比昨天很冷. Phủ định dùng 没有: 今天没有昨天冷.'},
 {lv:2,t:'Bổ ngữ trình độ 得',f:'Động từ + 得 + (很) + tính từ',x:'Đánh giá hành động được làm như thế nào. Có tân ngữ thì lặp động từ: 他说汉语说得很好.',ex:[['他说得很快。','Tā shuō de hěn kuài.','Anh ấy nói rất nhanh.'],['你汉语说得很好！','Nǐ Hànyǔ shuō de hěn hǎo!','Bạn nói tiếng Trung giỏi quá!']],vn:'Tiếng Việt “nói nhanh” đặt tính từ sát động từ; tiếng Trung phải có 得 ở giữa.'},
 {lv:2,t:'正在 / 着 — đang và trạng thái',f:'正在 + động từ (đang diễn ra) · Động từ + 着 (trạng thái kéo dài)',x:'正在 nhấn mạnh hành động đang tiến hành. 着 miêu tả trạng thái: cửa đang mở, đang mặc…',ex:[['他正在打电话。','Tā zhèngzài dǎ diànhuà.','Anh ấy đang gọi điện thoại.'],['门开着。','Mén kāi zhe.','Cửa đang mở.']],vn:''},
 {lv:2,t:'要…了 — sắp',f:'(快)要 + động từ + 了',x:'Việc sắp xảy ra. Có từ thời gian cụ thể thì dùng 就要…了.',ex:[['要下雨了。','Yào xià yǔ le.','Sắp mưa rồi.'],['飞机快要起飞了。','Fēijī kuài yào qǐfēi le.','Máy bay sắp cất cánh rồi.'],['明天就要考试了。','Míngtiān jiù yào kǎoshì le.','Ngày mai là thi rồi.']],vn:'Đã có mốc thời gian (明天, 下个月…) thì KHÔNG dùng 快要: nói 明天就要考试了, không nói 明天快要考试了. Đừng quên 了 ở cuối câu.'},
 {lv:2,t:'因为…所以… / 虽然…但是…',f:'因为 + nguyên nhân，所以 + kết quả · 虽然 A，但是 B',x:'Giống “vì… nên…”, “tuy… nhưng…” trong tiếng Việt, có thể dùng cả cặp.',ex:[['因为下雨，所以我没去。','Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.','Vì trời mưa nên tôi không đi.'],['虽然很累，但是我很高兴。','Suīrán hěn lèi, dànshì wǒ hěn gāoxìng.','Tuy mệt nhưng tôi rất vui.']],vn:'Trật tự giống hệt tiếng Việt, đây là điểm dễ ghi điểm.'},
 {lv:2,t:'从…到… và 离',f:'从 A 到 B · A 离 B + 远/近',x:'从…到… chỉ khoảng thời gian/không gian. 离 chỉ khoảng cách giữa hai điểm.',ex:[['我从九点到五点上班。','Wǒ cóng jiǔ diǎn dào wǔ diǎn shàngbān.','Tôi làm việc từ 9 giờ đến 5 giờ.'],['公司离我家很远。','Gōngsī lí wǒ jiā hěn yuǎn.','Công ty cách nhà tôi rất xa.']],vn:'Không nói 公司很远离我家 theo trật tự tiếng Việt.'},
 {lv:2,t:'Nhấn mạnh 是…的',f:'Chủ ngữ + 是 + (thời gian/cách thức/nơi chốn) + động từ + 的',x:'Nhấn mạnh chi tiết của một việc ĐÃ xảy ra: khi nào, ở đâu, bằng cách nào.',ex:[['我是昨天来的。','Wǒ shì zuótiān lái de.','Tôi đến (vào) hôm qua.'],['你是怎么来的？——我是坐飞机来的。','Nǐ shì zěnme lái de? — Wǒ shì zuò fēijī lái de.','Bạn đến bằng gì? — Tôi đi máy bay đến.']],vn:''},
 {lv:2,t:'Động từ lặp lại / 一下 — làm thử, làm một chút',f:'V V · V 一下 · AB AB',x:'Làm cho lời nói nhẹ nhàng, lịch sự. Động từ một âm tiết lặp thành VV (看看); động từ hai âm tiết lặp thành ABAB (休息休息), không phải AABB.',ex:[['你看看。','Nǐ kànkan.','Bạn xem thử đi.'],['请等一下。','Qǐng děng yíxià.','Xin đợi một chút.'],['我介绍一下。','Wǒ jièshào yíxià.','Tôi xin giới thiệu một chút.']],vn:''},
 {lv:2,t:'太…了 và 非常',f:'太 + tính từ + 了 · 非常 + tính từ',x:'太…了 thể hiện cảm xúc mạnh (quá!). 非常 là “vô cùng”, trung tính hơn.',ex:[['太贵了！','Tài guì le!','Đắt quá!'],['这个游戏非常好玩。','Zhège yóuxì fēicháng hǎowán.','Game này vô cùng hay.']],vn:''},
 {lv:2,t:'Câu liên động — làm A để/để rồi làm B',f:'Chủ ngữ + V1 (+ O1) + V2 (+ O2)',x:'Nhiều động từ nối tiếp theo trình tự hoặc mục đích, không cần từ nối.',ex:[['我去商店买东西。','Wǒ qù shāngdiàn mǎi dōngxi.','Tôi đi cửa hàng mua đồ.'],['他坐出租车去机场。','Tā zuò chūzūchē qù jīchǎng.','Anh ấy đi taxi ra sân bay.']],vn:'Giống tiếng Việt, cứ nói theo đúng trình tự hành động.'},
 {lv:3,t:'Xem trước HSK3: câu chữ 把',f:'Chủ ngữ + 把 + tân ngữ + động từ + thành phần khác',x:'Đưa tân ngữ lên trước động từ để nhấn mạnh việc xử lý nó. Động từ không đứng một mình, phải có 了/bổ ngữ/kết quả.',ex:[['请把门打开。','Qǐng bǎ mén dǎkāi.','Xin hãy mở cửa ra.'],['我把报告发给你了。','Wǒ bǎ bàogào fā gěi nǐ le.','Tôi đã gửi báo cáo cho bạn rồi.']],vn:'Tiếng Việt không có cấu trúc tương đương; hãy tưởng tượng “đem cái X đi làm gì đó”.'}
];

/* ===== Sắp xếp câu ===== */
const ORDER = [
 {w:['我','是','越南人'],vi:'Tôi là người Việt Nam.'},
 {w:['这','是','我的','手机'],vi:'Đây là điện thoại của tôi.'},
 {w:['他','不','喝','咖啡'],vi:'Anh ấy không uống cà phê.'},
 {w:['我','在','公司','工作'],vi:'Tôi làm việc ở công ty.'},
 {w:['我','明天','在','公司','开会'],alt:['明天我在公司开会'],vi:'Ngày mai tôi họp ở công ty.'},
 {w:['你','叫','什么','名字'],vi:'Bạn tên là gì?'},
 {w:['我','有','两个','哥哥'],vi:'Tôi có hai anh trai.'},
 {w:['我','昨天','没','去','公司'],alt:['昨天我没去公司'],vi:'Hôm qua tôi không đi công ty.'},
 {w:['今天','比','昨天','冷'],vi:'Hôm nay lạnh hơn hôm qua.'},
 {w:['他','说','得','很快'],vi:'Anh ấy nói rất nhanh.'},
 {w:['我','去过','北京'],vi:'Tôi đã từng đến Bắc Kinh.'},
 {w:['公司','离','我家','很远'],alt:['我家离公司很远'],vi:'Công ty cách nhà tôi rất xa.'},
 {w:['我','买了','三本','书'],vi:'Tôi đã mua ba quyển sách.'},
 {w:['我们','一起','去','吃饭','吧'],vi:'Chúng ta cùng đi ăn cơm nhé.'},
 {w:['我','是','坐飞机','来','的'],vi:'Tôi đi máy bay đến.'},
 {w:['我','想','喝','一杯','茶'],vi:'Tôi muốn uống một cốc trà.'},
 {w:['这件','衣服','太','贵','了'],vi:'Bộ quần áo này đắt quá.'},
 {w:['我','每天','晚上','学习','汉语'],alt:['每天晚上我学习汉语'],vi:'Mỗi tối tôi học tiếng Trung.'},
 {w:['我','从','九点','到','五点','上班'],vi:'Tôi làm việc từ 9 giờ đến 5 giờ.'},
 {w:['他','正在','打电话'],vi:'Anh ấy đang gọi điện thoại.'},
 {w:['我的','汉语','老师','是','北京人'],vi:'Giáo viên tiếng Trung của tôi là người Bắc Kinh.'},
 {w:['我','去','商店','买','东西'],vi:'Tôi đi cửa hàng mua đồ.'},
 {w:['这个','游戏','非常','好玩'],vi:'Game này vô cùng hay.'},
 {w:['我','把','报告','发给你','了'],vi:'Tôi đã gửi báo cáo cho bạn rồi.'},
 {w:['你','是','学生','吗'],vi:'Bạn là học sinh à?'},
 {w:['他','不是','老师'],vi:'Anh ấy không phải là giáo viên.'},
 {w:['我','今天','很','忙'],alt:['今天我很忙'],vi:'Hôm nay tôi rất bận.'},
 {w:['这个','菜','很','好吃'],vi:'Món này rất ngon.'},
 {w:['你','忙','吗'],vi:'Bạn có bận không?'},
 {w:['我','没有','钱'],vi:'Tôi không có tiền.'},
 {w:['我的','手机','呢'],vi:'Điện thoại của tôi đâu rồi?'},
 {w:['你','去','哪儿'],vi:'Bạn đi đâu?'},
 {w:['这个','多少','钱'],vi:'Cái này bao nhiêu tiền?'},
 {w:['你家','有','几个','人'],vi:'Nhà bạn có mấy người?'},
 {w:['你','明天','来不来'],alt:['明天你来不来'],vi:'Ngày mai bạn có đến không?'},
 {w:['这个','游戏','好玩不好玩'],vi:'Game này có hay không?'},
 {w:['我','在','吃饭'],vi:'Tôi đang ăn cơm.'},
 {w:['我','会','说','汉语'],vi:'Tôi biết nói tiếng Trung.'},
 {w:['这儿','可以','坐','吗'],vi:'Chỗ này ngồi được không?'},
 {w:['我','今天','不能','去'],alt:['今天我不能去'],vi:'Hôm nay tôi không đi được.'},
 {w:['外面','下雨','了'],vi:'Bên ngoài mưa rồi.'},
 {w:['我','没','吃过','羊肉'],vi:'Tôi chưa từng ăn thịt cừu.'},
 {w:['你','去过','中国','吗'],vi:'Bạn đã từng đến Trung Quốc chưa?'},
 {w:['这个','比','那个','贵','多了'],vi:'Cái này đắt hơn cái kia nhiều.'},
 {w:['今天','没有','昨天','冷'],vi:'Hôm nay không lạnh bằng hôm qua.'},
 {w:['她','唱歌','唱得','很好'],vi:'Cô ấy hát rất hay.'},
 {w:['你','做','得','很好'],vi:'Bạn làm rất tốt.'},
 {w:['门','开','着'],vi:'Cửa đang mở.'},
 {w:['他','正在','开会'],vi:'Anh ấy đang họp.'},
 {w:['飞机','快要','起飞','了'],vi:'Máy bay sắp cất cánh rồi.'},
 {w:['我们','明天','就要','考试','了'],alt:['明天我们就要考试了'],vi:'Ngày mai chúng tôi thi rồi.'},
 {w:['因为','下雨','所以','我没去'],vi:'Vì trời mưa nên tôi không đi.'},
 {w:['虽然','很累','但是','我很高兴'],vi:'Tuy mệt nhưng tôi rất vui.'},
 {w:['公司','离','机场','不远'],alt:['机场离公司不远'],vi:'Công ty cách sân bay không xa.'},
 {w:['我','是','昨天','来','的'],vi:'Tôi đến vào hôm qua.'},
 {w:['你','是','怎么','来','的'],vi:'Bạn đến bằng cách nào?'},
 {w:['请','等','一下'],vi:'Xin đợi một chút.'},
 {w:['你','看看','这个','报告'],alt:['这个报告你看看'],vi:'Bạn xem thử bản báo cáo này đi.'},
 {w:['太','贵','了'],vi:'Đắt quá!'},
 {w:['今天','天气','非常','好'],alt:['天气今天非常好'],vi:'Hôm nay thời tiết vô cùng đẹp.'},
 {w:['他','坐','出租车','去','机场'],vi:'Anh ấy đi taxi ra sân bay.'},
 {w:['我们','去','饭店','吃饭'],vi:'Chúng ta đến nhà hàng ăn cơm.'},
 {w:['请','把','门','打开'],vi:'Xin hãy mở cửa ra.'},
 {w:['我','把','合同','发给','客户','了'],vi:'Tôi đã gửi hợp đồng cho khách hàng rồi.'},
 {w:['请','把','装箱单','发给我'],vi:'Làm ơn gửi phiếu đóng gói cho tôi.'},
 {w:['我们','下午','三点','开会'],alt:['下午三点我们开会'],vi:'3 giờ chiều chúng ta họp.'},
 {w:['这个','订单','什么时候','发货'],vi:'Đơn hàng này khi nào giao?'},
 {w:['我','明天','去','上海','出差'],alt:['明天我去上海出差'],vi:'Ngày mai tôi đi Thượng Hải công tác.'},
 {w:['样品','的','质量','很好'],vi:'Chất lượng hàng mẫu rất tốt.'},
 {w:['新版本','下个星期','上线'],alt:['下个星期新版本上线'],vi:'Tuần sau phiên bản mới ra mắt.'},
 {w:['这个','关卡','太','难','了'],vi:'Màn chơi này khó quá.'},
 {w:['他','负责','数据','分析'],vi:'Anh ấy phụ trách phân tích dữ liệu.'},
 {w:['我们的','起订量','是','一千件'],alt:['一千件是我们的起订量'],vi:'Số lượng đặt tối thiểu của chúng tôi là 1.000 chiếc.'},
 {w:['货物','已经','到','港口','了'],vi:'Hàng đã đến cảng rồi.'},
 {w:['我们','用','海运','发货'],vi:'Chúng tôi giao hàng bằng đường biển.'},
 {w:['单价','比','去年','高了','一点儿'],vi:'Đơn giá cao hơn năm ngoái một chút.'},
 {w:['请','给','我们','报价'],vi:'Xin báo giá cho chúng tôi.'},
 {w:['我','想','请','一天','假'],vi:'Tôi muốn xin nghỉ một ngày.'},
 {w:['他','每天','都','加班'],alt:['每天他都加班'],vi:'Ngày nào anh ấy cũng tăng ca.'},
 {w:['我','想','买','两件','衣服'],vi:'Tôi muốn mua hai bộ quần áo.'},
 {w:['桌子上','有','一本','书'],vi:'Trên bàn có một quyển sách.'},
 {w:['我','已经','做完','报告','了'],alt:['报告我已经做完了'],vi:'Tôi đã làm xong báo cáo rồi.'},
 {w:['我','给','你','打电话'],vi:'Tôi gọi điện cho bạn.'},
 {w:['我们','一起','去','旅游','吧'],vi:'Chúng ta cùng đi du lịch nhé.'},
 {w:['我们公司','有','五十个','员工'],vi:'Công ty chúng tôi có 50 nhân viên.'},
 {w:['客户','对','价格','不太满意'],vi:'Khách hàng không hài lòng lắm về giá.'},
 {w:['货物','是','从','上海','发的'],vi:'Hàng được gửi đi từ Thượng Hải.'},
 {w:['我','用','微信','给你','发照片'],alt:['我给你用微信发照片'],vi:'Tôi gửi ảnh cho bạn qua WeChat.'}
];

/* ===== Hội thoại ===== */
const DIALOGS = [
 {t:'Làm quen',s:'Chào hỏi, hỏi tên, quốc tịch, nơi làm việc',l:[
  ['A','你好！我叫阮明。你叫什么名字？','Nǐ hǎo! Wǒ jiào Ruǎn Míng. Nǐ jiào shénme míngzi?','Xin chào! Tôi là Nguyễn Minh. Bạn tên là gì?'],
  ['B','你好！我叫王丽。你是哪国人？','Nǐ hǎo! Wǒ jiào Wáng Lì. Nǐ shì nǎ guó rén?','Chào bạn! Tôi là Vương Lệ. Bạn là người nước nào?'],
  ['A','我是越南人。你呢？','Wǒ shì Yuènán rén. Nǐ ne?','Tôi là người Việt Nam. Còn bạn?'],
  ['B','我是中国人，我是北京人。','Wǒ shì Zhōngguó rén, wǒ shì Běijīng rén.','Tôi là người Trung Quốc, người Bắc Kinh.'],
  ['A','认识你很高兴！','Rènshi nǐ hěn gāoxìng!','Rất vui được làm quen với bạn!'],
  ['B','我也很高兴。你在哪儿工作？','Wǒ yě hěn gāoxìng. Nǐ zài nǎr gōngzuò?','Tôi cũng rất vui. Bạn làm việc ở đâu?'],
  ['A','我在一家游戏公司工作。','Wǒ zài yì jiā yóuxì gōngsī gōngzuò.','Tôi làm ở một công ty game.'],
  ['B','真的吗？太好了！','Zhēn de ma? Tài hǎo le!','Thật à? Hay quá!']]},
 {t:'Hẹn gặp',s:'Hỏi thời gian rảnh, chọn giờ và địa điểm',l:[
  ['A','你明天下午有时间吗？','Nǐ míngtiān xiàwǔ yǒu shíjiān ma?','Chiều mai bạn có thời gian không?'],
  ['B','明天下午我要开会。上午可以吗？','Míngtiān xiàwǔ wǒ yào kāihuì. Shàngwǔ kěyǐ ma?','Chiều mai tôi phải họp. Buổi sáng được không?'],
  ['A','可以。几点？','Kěyǐ. Jǐ diǎn?','Được. Mấy giờ?'],
  ['B','十点怎么样？','Shí diǎn zěnmeyàng?','10 giờ thì sao?'],
  ['A','好的。我们在哪儿见？','Hǎo de. Wǒmen zài nǎr jiàn?','Được. Chúng ta gặp ở đâu?'],
  ['B','在公司旁边的咖啡店吧。','Zài gōngsī pángbiān de kāfēidiàn ba.','Ở quán cà phê cạnh công ty nhé.'],
  ['A','没问题，明天见！','Méi wèntí, míngtiān jiàn!','Không vấn đề gì, mai gặp!']]},
 {t:'Mua sắm, mặc cả',s:'Hỏi giá, trả giá, thanh toán bằng điện thoại',l:[
  ['A','老板，这件衣服多少钱？','Lǎobǎn, zhè jiàn yīfu duōshao qián?','Chủ quán ơi, bộ quần áo này bao nhiêu tiền?'],
  ['B','两百块。','Liǎng bǎi kuài.','200 tệ.'],
  ['A','太贵了！便宜一点儿吧。','Tài guì le! Piányi yìdiǎnr ba.','Đắt quá! Rẻ một chút đi.'],
  ['B','一百八，不能再便宜了。','Yìbǎi bā, bù néng zài piányi le.','180, không rẻ hơn được nữa.'],
  ['A','一百五，可以吗？','Yìbǎi wǔ, kěyǐ ma?','150 được không?'],
  ['B','好吧，好吧。你要什么颜色的？','Hǎo ba, hǎo ba. Nǐ yào shénme yánsè de?','Thôi được. Bạn lấy màu gì?'],
  ['A','我要白色的。可以用手机付钱吗？','Wǒ yào báisè de. Kěyǐ yòng shǒujī fù qián ma?','Tôi lấy màu trắng. Trả bằng điện thoại được không?'],
  ['B','可以，扫这个码。','Kěyǐ, sǎo zhège mǎ.','Được, quét mã này.']]},
 {t:'Ở nhà hàng',s:'Gọi món, dặn không cay, tính tiền',l:[
  ['服务员','你们好！几位？','Nǐmen hǎo! Jǐ wèi?','Chào anh chị! Mấy người ạ?'],
  ['A','两位。有菜单吗？','Liǎng wèi. Yǒu càidān ma?','Hai người. Có thực đơn không?'],
  ['服务员','有，请坐。你们想吃什么？','Yǒu, qǐng zuò. Nǐmen xiǎng chī shénme?','Có ạ, mời ngồi. Anh chị muốn ăn gì?'],
  ['A','我们要一个宫保鸡丁和两碗米饭。','Wǒmen yào yí ge gōngbǎo jīdīng hé liǎng wǎn mǐfàn.','Cho chúng tôi một đĩa gà Kung Pao và hai bát cơm.'],
  ['服务员','喝什么？','Hē shénme?','Uống gì ạ?'],
  ['A','一壶茶。菜不要太辣，谢谢。','Yì hú chá. Cài bú yào tài là, xièxie.','Một ấm trà. Món ăn đừng cay quá, cảm ơn.'],
  ['A','服务员，买单！','Fúwùyuán, mǎidān!','Em ơi, tính tiền!'],
  ['服务员','一共一百二十块。','Yígòng yìbǎi èrshí kuài.','Tổng cộng 120 tệ.']]},
 {t:'Đi taxi ra sân bay',s:'Nói điểm đến, hỏi thời gian, giục tài xế',l:[
  ['司机','您好，去哪儿？','Nín hǎo, qù nǎr?','Chào anh, đi đâu ạ?'],
  ['A','去机场。离这儿远吗？','Qù jīchǎng. Lí zhèr yuǎn ma?','Ra sân bay. Có xa đây không?'],
  ['司机','不太远，二十分钟就到。','Bú tài yuǎn, èrshí fēnzhōng jiù dào.','Không xa lắm, 20 phút là tới.'],
  ['A','我九点的飞机，来得及吗？','Wǒ jiǔ diǎn de fēijī, láidejí ma?','Máy bay của tôi 9 giờ, kịp không?'],
  ['司机','来得及，别担心。','Láidejí, bié dānxīn.','Kịp, đừng lo.'],
  ['A','请开快一点儿，谢谢！','Qǐng kāi kuài yìdiǎnr, xièxie!','Anh lái nhanh một chút nhé, cảm ơn!'],
  ['司机','到了。四十五块。','Dào le. Sìshíwǔ kuài.','Đến rồi. 45 tệ.']]},
 {t:'Phỏng vấn xin việc',s:'Tự giới thiệu, lý do ứng tuyển, trình độ tiếng Trung',l:[
  ['面试官','请你介绍一下你自己。','Qǐng nǐ jièshào yíxià nǐ zìjǐ.','Mời bạn giới thiệu về bản thân.'],
  ['A','您好，我叫阮明，今年二十八岁。我是数据分析师，在游戏公司工作了三年。','Nín hǎo, wǒ jiào Ruǎn Míng, jīnnián èrshíbā suì. Wǒ shì shùjù fēnxīshī, zài yóuxì gōngsī gōngzuò le sān nián.','Chào anh/chị, tôi là Nguyễn Minh, năm nay 28 tuổi. Tôi là chuyên viên phân tích dữ liệu, đã làm ở công ty game ba năm.'],
  ['面试官','你为什么想来我们公司？','Nǐ wèi shénme xiǎng lái wǒmen gōngsī?','Tại sao bạn muốn đến công ty chúng tôi?'],
  ['A','因为贵公司的游戏很有名，我希望能在这儿学到更多东西。','Yīnwèi guì gōngsī de yóuxì hěn yǒumíng, wǒ xīwàng néng zài zhèr xuédào gèng duō dōngxi.','Vì game của quý công ty rất nổi tiếng, tôi hy vọng học hỏi được nhiều hơn.'],
  ['面试官','你的汉语说得很好！学了多长时间？','Nǐ de Hànyǔ shuō de hěn hǎo! Xué le duō cháng shíjiān?','Bạn nói tiếng Trung tốt đấy! Học bao lâu rồi?'],
  ['A','谢谢！我学了一年多，现在还在学习。','Xièxie! Wǒ xué le yì nián duō, xiànzài hái zài xuéxí.','Cảm ơn! Tôi học hơn một năm, bây giờ vẫn đang học.'],
  ['面试官','好，我们下个星期给你打电话。','Hǎo, wǒmen xià ge xīngqī gěi nǐ dǎ diànhuà.','Được, tuần sau chúng tôi sẽ gọi điện cho bạn.']]},
 {t:'Giục đơn hàng với nhà máy',s:'Hỏi ngày giao, báo lỗi hàng mẫu',l:[
  ['A','王经理，您好！我们上个月的订单什么时候能发货？','Wáng jīnglǐ, nín hǎo! Wǒmen shàng ge yuè de dìngdān shénme shíhou néng fāhuò?','Chào giám đốc Vương! Đơn hàng tháng trước của chúng tôi khi nào giao được?'],
  ['B','工厂正在生产，下个星期五可以发货。','Gōngchǎng zhèngzài shēngchǎn, xià ge xīngqīwǔ kěyǐ fāhuò.','Nhà máy đang sản xuất, thứ Sáu tuần sau có thể giao.'],
  ['A','能早一点儿吗？我们的客户很着急。','Néng zǎo yìdiǎnr ma? Wǒmen de kèhù hěn zháojí.','Sớm hơn được không? Khách hàng của chúng tôi rất gấp.'],
  ['B','我问一下工厂，今天下午给您回复。','Wǒ wèn yíxià gōngchǎng, jīntiān xiàwǔ gěi nín huífù.','Tôi hỏi nhà máy, chiều nay sẽ trả lời anh.'],
  ['A','好的。另外，样品的质量有一点儿问题。','Hǎo de. Lìngwài, yàngpǐn de zhìliàng yǒu yìdiǎnr wèntí.','Vâng. Ngoài ra, chất lượng hàng mẫu có chút vấn đề.'],
  ['B','什么问题？请发照片给我看看。','Shénme wèntí? Qǐng fā zhàopiàn gěi wǒ kànkan.','Vấn đề gì vậy? Anh gửi ảnh cho tôi xem với.'],
  ['A','我马上用微信发给您。','Wǒ mǎshàng yòng Wēixìn fā gěi nín.','Tôi gửi qua WeChat cho anh ngay.'],
  ['B','谢谢，我们一定解决。','Xièxie, wǒmen yídìng jiějué.','Cảm ơn, chúng tôi nhất định sẽ giải quyết.']]},
 {t:'Họp số liệu game',s:'Retention, người chơi trả phí, level quá khó',l:[
  ['A','这个版本上线以后，留存怎么样？','Zhège bǎnběn shàngxiàn yǐhòu, liúcún zěnmeyàng?','Sau khi phiên bản này ra mắt, retention thế nào?'],
  ['B','次日留存比上个版本高了三个点。','Cìrì liúcún bǐ shàng ge bǎnběn gāo le sān ge diǎn.','Retention ngày 1 cao hơn bản trước 3 điểm.'],
  ['A','太好了！付费呢？','Tài hǎo le! Fùfèi ne?','Tuyệt quá! Còn trả phí?'],
  ['B','付费用户多了，但是第二十关太难了，很多玩家在这一关流失了。','Fùfèi yònghù duō le, dànshì dì-èrshí guān tài nán le, hěn duō wánjiā zài zhè yì guān liúshī le.','Người dùng trả phí tăng, nhưng màn 20 khó quá, nhiều người chơi bỏ game ở màn này.'],
  ['A','那我们给这一关多加一点儿奖励吧。','Nà wǒmen gěi zhè yì guān duō jiā yìdiǎnr jiǎnglì ba.','Vậy chúng ta thêm chút phần thưởng cho màn này nhé.'],
  ['B','好，我先做一个测试，下个星期给你数据报告。','Hǎo, wǒ xiān zuò yí ge cèshì, xià ge xīngqī gěi nǐ shùjù bàogào.','Được, tôi làm một bản test trước, tuần sau gửi bạn báo cáo số liệu.'],
  ['A','辛苦了！','Xīnkǔ le!','Vất vả rồi!']]}
];

/* ===== Phát âm ===== */
const INITIALS = [
 ['b','八','bā','Như “p” tiếng Việt nhưng KHÔNG bật hơi (giữa b và p)'],
 ['p','怕','pà','“p” BẬT HƠI mạnh; để tờ giấy trước miệng phải thấy rung'],
 ['m','妈','mā','Như “m”'],
 ['f','飞','fēi','Như “ph”'],
 ['d','大','dà','Như “t” tiếng Việt (không bật hơi)'],
 ['t','他','tā','Như “th” tiếng Việt (bật hơi)'],
 ['n','你','nǐ','Như “n”'],
 ['l','来','lái','Như “l”'],
 ['g','哥','gē','Như “c/k” tiếng Việt, không bật hơi'],
 ['k','看','kàn','“k” BẬT HƠI; không đọc thành “kh” xát'],
 ['h','好','hǎo','Giữa “h” và “kh”, xát nhẹ ở cuống lưỡi'],
 ['j','家','jiā','Như “ch” tiếng Việt (mặt lưỡi), không bật hơi'],
 ['q','七','qī','Như “ch” nhưng BẬT HƠI mạnh'],
 ['x','下','xià','Như “x” tiếng Việt, môi dẹt, lưỡi áp sau răng dưới'],
 ['zh','中','zhōng','Như “tr” uốn lưỡi, không bật hơi'],
 ['ch','吃','chī','Như “tr” uốn lưỡi và BẬT HƠI'],
 ['sh','是','shì','Như “s” uốn lưỡi (kiểu “s” phát âm chuẩn phân biệt s/x), không bật hơi'],
 ['r','热','rè','Giống “r/gi” nhẹ, lưỡi uốn, không rung'],
 ['z','在','zài','Như “ts” (đầu lưỡi thẳng chạm răng), không bật hơi'],
 ['c','菜','cài','Như “ts” BẬT HƠI'],
 ['s','四','sì','Như “x” tiếng Việt (đầu lưỡi thẳng)']
];
const FINALS = [
 ['a','啊','a','a'],['o','波','bō','ô tròn môi; sau b p m f nghe gần “bua, pua”'],['e','饿','è','gần “ơ” nhưng lưỡi lùi sau (giữa ơ và ư), KHÔNG đọc “e”'],['i','一','yī','i'],['u','五','wǔ','u'],['ü','鱼','yú','môi tròn như “u”, lưỡi đặt như “i” (uy)'],
 ['ai','爱','ài','ai'],['ei','黑','hēi','ây'],['ao','好','hǎo','ao'],['ou','狗','gǒu','âu'],
 ['an','安','ān','an'],['en','很','hěn','ân'],['ang','忙','máng','ang'],['eng','冷','lěng','âng'],['ong','中','zhōng','ung'],['er','二','èr','ơ + uốn lưỡi'],
 ['ia','家','jiā','ia'],['ie','写','xiě','iê'],['iao','小','xiǎo','iao'],['iu','九','jiǔ','iêu (iou)'],['ian','天','tiān','iên — KHÔNG đọc “ian”'],['in','您','nín','in'],['iang','想','xiǎng','iang'],['ing','明','míng','inh'],['iong','用','yòng','iung'],
 ['ua','花','huā','oa'],['uo','多','duō','uô'],['uai','快','kuài','oai'],['ui','对','duì','uây (uei)'],['uan','晚','wǎn','oan'],['un','问','wèn','uân (uen)'],['uang','黄','huáng','oang'],
 ['üe','学','xué','uê'],['üan','远','yuǎn','uyên'],['ün','云','yún','uyn'],
 ['-i (z c s)','字','zì','ư (sau z, c, s)'],['-i (zh ch sh r)','吃','chī','ư uốn lưỡi (sau zh, ch, sh, r)']
];
const TONES = [
 {n:1,name:'Thanh 1 — cao, bằng',mark:'ā',pts:[5,5],vn:'Giống thanh ngang nhưng CAO hơn và giữ thẳng, như ngân một nốt nhạc cao.',ex:'妈 mā · 飞 fēi · 书 shū'},
 {n:2,name:'Thanh 2 — đi lên',mark:'á',pts:[3,5],vn:'Gần thanh sắc: từ giữa đi lên cao, như hỏi lại “hả?”.',ex:'麻 má · 来 lái · 人 rén'},
 {n:3,name:'Thanh 3 — xuống thấp rồi lên',mark:'ǎ',pts:[2,1,4],vn:'Gần thanh hỏi. Khi nói nhanh hầu như chỉ còn phần trầm xuống (nửa thanh 3), nghe gần thanh nặng kéo nhẹ.',ex:'马 mǎ · 你 nǐ · 好 hǎo'},
 {n:4,name:'Thanh 4 — rơi mạnh',mark:'à',pts:[5,1],vn:'Rơi dứt khoát từ cao xuống thấp, như quát “Đi!”. Đừng đọc thành thanh huyền, vì huyền bắt đầu thấp và mềm.',ex:'骂 mà · 去 qù · 是 shì'},
 {n:0,name:'Thanh nhẹ',mark:'a',pts:[3],vn:'Ngắn, nhẹ, không nhấn; cao độ phụ thuộc âm đứng trước.',ex:'吗 ma · 的 de · 爸爸 bàba'}
];
const SANDHI = [
 {t:'Hai thanh 3 đứng liền: âm đầu đổi thành thanh 2',ex:[['你好','nǐ hǎo → ní hǎo'],['可以','kě yǐ → ké yǐ'],['手表','shǒu biǎo → shóu biǎo']]},
 {t:'不 bù đứng trước thanh 4 thì đọc bú',ex:[['不是','bú shì'],['不去','bú qù'],['不客气','bú kèqi']]},
 {t:'一 yī: trước thanh 4 đọc yí, trước thanh 1/2/3 đọc yì, đếm số giữ yī',ex:[['一个','yí ge'],['一起','yì qǐ'],['一天','yì tiān'],['第一','dì yī']]},
 {t:'Thanh 3 đứng trước thanh 1/2/4/nhẹ: chỉ đọc nửa đầu (trầm xuống, không lên lại)',ex:[['很忙','hěn máng'],['老师','lǎo shī'],['好吃','hǎo chī']]}
];
const VN_ERRORS = [
 ['Không bật hơi p, t, k, q, ch, c','Người Việt quen “t/th” nhưng hay đọc p→b, k→g, q→j. Luyện cặp 八/怕, 大/他, 哥/看, 家/七.'],
 ['ian đọc thành “an”','天 tiān đọc là “thiên”, không phải “thian”. Cứ thấy ian thì nghĩ “iên”; Hán Việt 天 THIÊN là gợi ý tốt.'],
 ['e đọc thành “e”','饿 è, 喝 hē, 哥 gē là âm “ưa/ơ” lùi sau, không phải “e” của “em”.'],
 ['ü đọc thành u','Sau j, q, x, y thì u thực chất là ü: 去 qù, 学 xué, 鱼 yú, tròn môi và giữ lưỡi như “i”.'],
 ['z / zh / j lẫn lộn','z = “ts” đầu lưỡi thẳng, zh = “tr” uốn lưỡi, j = “ch” mặt lưỡi. Luyện 在 zài · 这 zhè · 家 jiā.'],
 ['Thanh 4 đọc thành thanh huyền','Thanh 4 bắt đầu CAO và rơi mạnh. Thanh huyền bắt đầu thấp nên người Trung nghe sẽ thành thanh 3.'],
 ['Kéo thanh 3 quá dài','Trong câu, thanh 3 thường chỉ trầm xuống (nửa thanh 3), không lên lại.'],
 ['-n / -ng (người miền Nam)','an/ang, en/eng, in/ing phải tách rõ: 安/昂, 很/冷, 您/明.'],
 ['s / x / sh (người miền Bắc)','s = “x” tiếng Việt, x = “x” môi dẹt, sh = “s” uốn lưỡi. 四 sì · 西 xī · 是 shì.']
];

/* ===== Bộ thủ ===== */
const RADICALS = [
 ['亻','nhân','người','你 他 住 做 休'],['口','khẩu','miệng','吃 喝 叫 吗 听'],['女','nữ','phụ nữ','妈 她 好 姐 妹'],['子','tử','con','字 孩 学'],
 ['氵','thủy','nước','汉 没 洗 游 泳'],['木','mộc','cây, gỗ','桌 椅 机 本 果'],['火 / 灬','hỏa','lửa','热 点 然 灯'],['土','thổ','đất','在 块 坐 场'],
 ['钅','kim','kim loại','钱 铅 错 钟'],['日','nhật','mặt trời, ngày','明 时 昨 晚 晴'],['月','nguyệt / nhục','trăng; thịt, cơ thể','朋 服 脑 期'],['忄 / 心','tâm','tim, tình cảm','忙 快 想 您 意'],
 ['扌','thủ','tay','打 找 报 把'],['讠','ngôn','lời nói','说 语 请 谁 认'],['⻊','túc','chân','跑 跳 路 踢'],['门','môn','cửa','问 间 们'],
 ['艹','thảo','cỏ','茶 菜 苹 药'],['⺮','trúc','tre','笔 笑 第'],['纟','mịch','sợi tơ','红 纸 给 经'],['贝','bối','vỏ sò, tiền','贵 员 费'],
 ['车','xa','xe','辆 转'],['马','mã','ngựa','吗 妈 骑'],['鸟','điểu','chim','鸡 鸭'],['鱼','ngư','cá','鲜'],
 ['目','mục','mắt','睡 眼 看 睛'],['衤','y','áo','衬 裤'],['饣','thực','ăn','饭 饿 馆'],['宀','miên','mái nhà','家 字 室 客'],
 ['广','nghiễm','mái hiên','店 床 座 度'],['辶','sước','bước đi','这 进 远 近 送'],['彳','xích','bước chân trái','很 往 得'],['刂','đao','dao','到 别 前'],
 ['力','lực','sức','男 动 助'],['阝','phụ / ấp','gò đất; ấp','院 那 都 阴'],['雨','vũ','mưa','雪 零'],['米','mễ','gạo','粉 料'],
 ['王','ngọc','ngọc','玩 现 球 理'],['疒','nạch','bệnh','病 疼'],['犭','khuyển','chó, thú','狗 猫'],['攵','phộc','đánh nhẹ','教 数 收 放']
];
const STROKE_RULES = [
 ['Ngang trước, sổ sau','十 · 干'],['Phẩy trước, mác sau','人 · 八'],['Trên trước, dưới sau','三 · 字'],['Trái trước, phải sau','你 · 明'],
 ['Ngoài trước, trong sau','月 · 同'],['Vào nhà trước, đóng cửa sau','日 · 国 · 回'],['Giữa trước, hai bên sau','小 · 水'],['Nét 辶 / 廴 viết sau cùng','这 · 进']
];


/* ===== Xuất nhập khẩu ===== */
const RAW_XNK = `进口|jìn kǒu|TIẾN KHẨU|nhập khẩu
出口|chū kǒu|XUẤT KHẨU|xuất khẩu
外贸|wài mào|NGOẠI MẬU|ngoại thương
贸易|mào yì|MẬU DỊCH|thương mại, mậu dịch
海关|hǎi guān|HẢI QUAN|hải quan
报关|bào guān|BÁO QUAN|khai báo hải quan
清关|qīng guān|THANH QUAN|thông quan
关税|guān shuì|QUAN THUẾ|thuế quan
增值税|zēng zhí shuì|TĂNG TRỊ THUẾ|thuế giá trị gia tăng (VAT)
税率|shuì lǜ|THUẾ SUẤT|thuế suất
报价|bào jià|BÁO GIÁ|báo giá
询价|xún jià|TUÂN GIÁ|hỏi giá
还价|huán jià|HOÀN GIÁ|trả giá, mặc cả
单价|dān jià|ĐƠN GIÁ|đơn giá
总价|zǒng jià|TỔNG GIÁ|tổng giá trị
折扣|zhé kòu|CHIẾT KHẤU|chiết khấu, giảm giá
起订量|qǐ dìng liàng|KHỞI ĐÍNH LƯỢNG|số lượng đặt tối thiểu (MOQ)
采购|cǎi gòu|THÁI CẤU|thu mua
供应商|gōng yìng shāng|CUNG ỨNG THƯƠNG|nhà cung cấp
进口商|jìn kǒu shāng|TIẾN KHẨU THƯƠNG|nhà nhập khẩu
出口商|chū kǒu shāng|XUẤT KHẨU THƯƠNG|nhà xuất khẩu
代理|dài lǐ|ĐẠI LÝ|đại lý
货物|huò wù|HÓA VẬT|hàng hóa
货代|huò dài|HÓA ĐẠI|công ty giao nhận (forwarder)
物流|wù liú|VẬT LƯU|logistics
运输|yùn shū|VẬN THÂU|vận chuyển
海运|hǎi yùn|HẢI VẬN|vận tải đường biển
空运|kōng yùn|KHÔNG VẬN|vận tải hàng không
陆运|lù yùn|LỤC VẬN|vận tải đường bộ
运费|yùn fèi|VẬN PHÍ|cước vận chuyển
集装箱|jí zhuāng xiāng|TẬP TRANG TƯƠNG|container
整柜|zhěng guì|CHỈNH QUỸ|hàng nguyên container (FCL)
拼柜|pīn guì|—|hàng lẻ ghép container (LCL)
港口|gǎng kǒu|CẢNG KHẨU|cảng
码头|mǎ tou|MÃ ĐẦU|bến cảng
装运|zhuāng yùn|TRANG VẬN|xếp hàng gửi đi
装货|zhuāng huò|TRANG HÓA|xếp hàng lên (tàu, xe)
卸货|xiè huò|TÁ HÓA|dỡ hàng
船期|chuán qī|THUYỀN KỲ|lịch tàu
提单|tí dān|ĐỀ ĐƠN|vận đơn (B/L)
装箱单|zhuāng xiāng dān|TRANG TƯƠNG ĐƠN|phiếu đóng gói (packing list)
商业发票|shāng yè fā piào|THƯƠNG NGHIỆP PHÁT PHIẾU|hóa đơn thương mại
形式发票|xíng shì fā piào|HÌNH THỨC PHÁT PHIẾU|hóa đơn chiếu lệ (proforma)
原产地证|yuán chǎn dì zhèng|NGUYÊN SẢN ĐỊA CHỨNG|giấy chứng nhận xuất xứ (C/O)
报关单|bào guān dān|BÁO QUAN ĐƠN|tờ khai hải quan
信用证|xìn yòng zhèng|TÍN DỤNG CHỨNG|thư tín dụng (L/C)
电汇|diàn huì|ĐIỆN HỐI|chuyển tiền bằng điện (T/T)
定金|dìng jīn|ĐỊNH KIM|tiền đặt cọc
尾款|wěi kuǎn|VĨ KHOẢN|số tiền còn lại
汇率|huì lǜ|HỐI SUẤT|tỷ giá
美元|měi yuán|MỸ NGUYÊN|đô la Mỹ
人民币|rén mín bì|NHÂN DÂN TỆ|nhân dân tệ
离岸价|lí àn jià|LY NGẠN GIÁ|giá FOB (giao lên tàu)
到岸价|dào àn jià|ĐÁO NGẠN GIÁ|giá CIF (gồm bảo hiểm và cước)
保险|bǎo xiǎn|BẢO HIỂM|bảo hiểm
检验|jiǎn yàn|KIỂM NGHIỆM|kiểm định
商检|shāng jiǎn|THƯƠNG KIỂM|kiểm định hàng xuất nhập khẩu
包装|bāo zhuāng|BAO TRANG|đóng gói, bao bì
纸箱|zhǐ xiāng|CHỈ TƯƠNG|thùng carton
托盘|tuō pán|THÁC BÀN|pallet
规格|guī gé|QUY CÁCH|quy cách
型号|xíng hào|HÌNH HIỆU|mẫu mã, model
数量|shù liàng|SỐ LƯỢNG|số lượng
交货|jiāo huò|GIAO HÓA|giao hàng
交期|jiāo qī|GIAO KỲ|thời hạn giao hàng
延误|yán wù|DIÊN NGỘ|chậm trễ
索赔|suǒ péi|SÁCH BỒI|đòi bồi thường
退货|tuì huò|THOÁI HÓA|trả hàng
库存|kù cún|KHỐ TỒN|hàng tồn kho
跨境电商|kuà jìng diàn shāng|KHÓA CẢNH ĐIỆN THƯƠNG|thương mại điện tử xuyên biên giới
样品费|yàng pǐn fèi|DẠNG PHẨM PHÍ|phí hàng mẫu`;
DIALOGS.push({t:'Đàm phán đơn hàng xuất nhập khẩu',s:'Hỏi giá FOB, MOQ, chiết khấu, giao hàng, thanh toán',l:[
  ['A','您好，我想询问一下这款产品的价格。','Nín hǎo, wǒ xiǎng xúnwèn yíxià zhè kuǎn chǎnpǐn de jiàgé.','Chào anh, tôi muốn hỏi giá sản phẩm này.'],
  ['B','单价是五美元，离岸价，起订量是一千件。','Dānjià shì wǔ měiyuán, lí’àn jià, qǐdìngliàng shì yìqiān jiàn.','Đơn giá 5 USD, giá FOB, đặt tối thiểu 1.000 chiếc.'],
  ['A','如果我们订五千件，能打折吗？','Rúguǒ wǒmen dìng wǔqiān jiàn, néng dǎzhé ma?','Nếu chúng tôi đặt 5.000 chiếc thì có giảm giá không?'],
  ['B','可以给您打九五折。','Kěyǐ gěi nín dǎ jiǔwǔ zhé.','Chúng tôi có thể giảm 5% cho anh.'],
  ['A','交期要多长时间？','Jiāoqī yào duō cháng shíjiān?','Thời hạn giao hàng bao lâu?'],
  ['B','收到定金后三十天发货，海运到海防港大概七天。','Shōudào dìngjīn hòu sānshí tiān fāhuò, hǎiyùn dào Hǎifáng gǎng dàgài qī tiān.','Nhận cọc xong 30 ngày thì xuất hàng, đi biển về cảng Hải Phòng mất khoảng 7 ngày.'],
  ['A','付款方式呢？','Fùkuǎn fāngshì ne?','Còn phương thức thanh toán?'],
  ['B','百分之三十定金，见提单副本付尾款。','Bǎi fēn zhī sānshí dìngjīn, jiàn tídān fùběn fù wěikuǎn.','Cọc 30%, phần còn lại trả khi nhận bản sao vận đơn.'],
  ['A','好的，请把形式发票和装箱单发给我。','Hǎo de, qǐng bǎ xíngshì fāpiào hé zhuāngxiāngdān fā gěi wǒ.','Được, anh gửi cho tôi hóa đơn chiếu lệ và phiếu đóng gói nhé.']]});

/* ===== Điền vào chỗ trống (trắc nghiệm) — g = chỉ số GRAMMAR, -1 = từ vựng/kết hợp từ ===== */
const FILL = [
 // 0 — 是
 {g:0,q:'我___越南人。',o:['在','有','很','是'],a:3,py:'Wǒ shì Yuènán rén.',vi:'Tôi là người Việt Nam.',why:'Nối hai danh từ “tôi” và “người Việt Nam” phải dùng 是. 很 chỉ đứng trước tính từ; 在 là “ở”; 有 là “có”.'},
 {g:0,q:'他___老师，他是学生。',o:['没是','不很','不是','不有'],a:2,py:'Tā bú shì lǎoshī, tā shì xuésheng.',vi:'Anh ấy không phải giáo viên, anh ấy là học sinh.',why:'Phủ định của 是 luôn là 不是 (đọc bú shì). Không tồn tại “没是”, “不有”.'},
 {g:0,q:'这___我的手机。',o:['的','是','在','很'],a:1,py:'Zhè shì wǒ de shǒujī.',vi:'Đây là điện thoại của tôi.',why:'“Đây là …” = 这是 …. 的 phải đứng giữa 我 và 手机, không thay được 是.'},
 {g:0,q:'王老师___北京人。',o:['是','很','在','会'],a:0,py:'Wáng lǎoshī shì Běijīng rén.',vi:'Thầy Vương là người Bắc Kinh.',why:'Câu “A là B” với hai danh từ dùng 是. 很 + danh từ là sai.'},
 {g:0,q:'我妈妈___医生。',o:['很','不','在','是'],a:3,py:'Wǒ māma shì yīshēng.',vi:'Mẹ tôi là bác sĩ.',why:'Nghề nghiệp là danh từ nên cần 是. 不 không thể đứng một mình trước danh từ (phải là 不是).'},
 // 1 — 很 + tính từ
 {g:1,q:'我今天___忙。',o:['是','有','很','个'],a:2,py:'Wǒ jīntiān hěn máng.',vi:'Hôm nay tôi rất bận.',why:'Vị ngữ là tính từ thì dùng 很 + tính từ. Bẫy của người Việt: “我是忙” — không dùng 是 trước tính từ.'},
 {g:1,q:'这个苹果___大。',o:['是','很','有','个'],a:1,py:'Zhège píngguǒ hěn dà.',vi:'Quả táo này rất to.',why:'Tính từ 大 làm vị ngữ, cần 很 phía trước; không nói 这个苹果是大.'},
 {g:1,q:'今天___冷，很热。',o:['不','没','没有','是'],a:0,py:'Jīntiān bù lěng, hěn rè.',vi:'Hôm nay không lạnh, rất nóng.',why:'Phủ định tính từ chỉ trạng thái thường ngày dùng 不. 没/没有 + tính từ chỉ dùng khi nói một sự thay đổi chưa xảy ra.'},
 {g:1,q:'她的衣服很___。',o:['是','在','吃','漂亮'],a:3,py:'Tā de yīfu hěn piàoliang.',vi:'Quần áo của cô ấy rất đẹp.',why:'Sau 很 phải là tính từ; 漂亮 là tính từ. 是, 在, 吃 không phải tính từ.'},
 {g:1,q:'我的汉语老师___高。',o:['是','有','很','在'],a:2,py:'Wǒ de Hànyǔ lǎoshī hěn gāo.',vi:'Giáo viên tiếng Trung của tôi rất cao.',why:'Tính từ 高 làm vị ngữ trực tiếp, thêm 很. Người Việt hay nói “là cao” → sai.'},
 // 2 — 吗
 {g:2,q:'你是学生___？',o:['谁','吗','很','在'],a:1,py:'Nǐ shì xuésheng ma?',vi:'Bạn là học sinh à?',why:'Câu trần thuật + 吗 thành câu hỏi có/không.'},
 {g:2,q:'你忙___？——很忙。',o:['吗','谁','什么','哪儿'],a:0,py:'Nǐ máng ma? — Hěn máng.',vi:'Bạn bận không? — Bận lắm.',why:'Câu hỏi có/không dùng 吗 cuối câu; trả lời bằng cách lặp lại tính từ (很忙).'},
 {g:2,q:'你会说汉语___？',o:['什么','哪','几','吗'],a:3,py:'Nǐ huì shuō Hànyǔ ma?',vi:'Bạn biết nói tiếng Trung không?',why:'Hỏi có/không → 吗. 什么, 哪, 几 là từ để hỏi, phải đứng đúng chỗ thông tin cần hỏi.'},
 {g:2,q:'你去___？',o:['哪儿吗','吗哪儿','哪儿','什么吗'],a:2,py:'Nǐ qù nǎr?',vi:'Bạn đi đâu?',why:'Câu đã có từ để hỏi (哪儿) thì KHÔNG thêm 吗.'},
 {g:2,q:'他是你的同学___？',o:['谁','吗','什么','几'],a:1,py:'Tā shì nǐ de tóngxué ma?',vi:'Anh ấy là bạn học của bạn à?',why:'Câu hỏi xác nhận có/không → thêm 吗 cuối câu.'},
 // 3 — 不 / 没
 {g:3,q:'我___有钱。',o:['没','不','很','是'],a:0,py:'Wǒ méiyǒu qián.',vi:'Tôi không có tiền.',why:'有 chỉ phủ định bằng 没 → 没有. Không bao giờ nói 不有.'},
 {g:3,q:'我昨天___去公司。',o:['不','了','很','没'],a:3,py:'Wǒ zuótiān méi qù gōngsī.',vi:'Hôm qua tôi không đi công ty.',why:'Việc (không) xảy ra trong quá khứ dùng 没. 不 dùng cho thói quen, ý muốn, tương lai.'},
 {g:3,q:'明天我___去公司。',o:['没','没有','不','别'],a:2,py:'Míngtiān wǒ bú qù gōngsī.',vi:'Ngày mai tôi không đi công ty.',why:'Tương lai / ý định dùng 不 (đọc bú trước thanh 4). 没 chỉ cho việc đã (không) xảy ra; 别 là “đừng”.'},
 {g:3,q:'他___有哥哥。',o:['不','没','别','很'],a:1,py:'Tā méiyǒu gēge.',vi:'Anh ấy không có anh trai.',why:'Phủ định 有 luôn là 没有.'},
 {g:3,q:'他今天没___。',o:['来','来了','了来','不来'],a:0,py:'Tā jīntiān méi lái.',vi:'Hôm nay anh ấy không đến.',why:'Đã dùng 没 thì bỏ 了: nói 没来, không nói 没来了.'},
 // 4 — 的
 {g:4,q:'这是我___书。',o:['得','地','是','的'],a:3,py:'Zhè shì wǒ de shū.',vi:'Đây là sách của tôi.',why:'Sở hữu: định ngữ + 的 + danh từ. 得 dùng sau động từ (bổ ngữ), 地 dùng trước động từ.'},
 {g:4,q:'我想买一件___衣服。',o:['贵很的','的很贵','很贵的','很贵'],a:2,py:'Wǒ xiǎng mǎi yí jiàn hěn guì de yīfu.',vi:'Tôi muốn mua một bộ quần áo rất đắt.',why:'Cụm tính từ có 很 làm định ngữ phải có 的 và đứng TRƯỚC danh từ.'},
 {g:4,q:'___老师很好。',o:['汉语的我们','我们的汉语','我们汉语的','的我们汉语'],a:1,py:'Wǒmen de Hànyǔ lǎoshī hěn hǎo.',vi:'Giáo viên tiếng Trung của chúng tôi rất tốt.',why:'Trật tự NGƯỢC tiếng Việt: của ai (我们的) → loại gì (汉语) → danh từ chính (老师).'},
 {g:4,q:'他是___。',o:['我哥哥','哥哥我','我是哥哥','哥哥的我'],a:0,py:'Tā shì wǒ gēge.',vi:'Anh ấy là anh trai tôi.',why:'Quan hệ gia đình thân thiết có thể bỏ 的 (我哥哥); định ngữ 我 vẫn đứng trước.'},
 {g:4,q:'这是一个___游戏。',o:['好玩很的','的很好玩','很好玩','很好玩的'],a:3,py:'Zhè shì yí ge hěn hǎowán de yóuxì.',vi:'Đây là một game rất hay.',why:'很 + tính từ làm định ngữ cần 的, đặt trước 游戏.'},
 // 5 — trạng ngữ thời gian, nơi chốn
 {g:5,q:'我___。',o:['在公司开会明天','开会在公司明天','明天在公司开会','明天开会在公司'],a:2,py:'Wǒ míngtiān zài gōngsī kāihuì.',vi:'Ngày mai tôi họp ở công ty.',why:'Thời gian → nơi chốn (在…) → động từ. Không đặt “ở công ty” sau động từ như tiếng Việt.'},
 {g:5,q:'她每天___起床。',o:['七点早上','早上七点','七早上点','点早上七'],a:1,py:'Tā měitiān zǎoshang qī diǎn qǐchuáng.',vi:'Mỗi ngày cô ấy dậy lúc 7 giờ sáng.',why:'Thời gian đi từ lớn đến nhỏ: buổi (早上) → giờ (七点), và đứng trước động từ.'},
 {g:5,q:'我___工作。',o:['在一家游戏公司','一家游戏公司在','在游戏一家公司','游戏公司在一家'],a:0,py:'Wǒ zài yì jiā yóuxì gōngsī gōngzuò.',vi:'Tôi làm việc ở một công ty game.',why:'在 + nơi chốn đứng trước động từ 工作; số + lượng từ (一家) đứng trước cả cụm danh từ.'},
 {g:5,q:'我们___见吧。',o:['在咖啡店下午明天','下午明天咖啡店在','咖啡店在明天下午','明天下午在咖啡店'],a:3,py:'Wǒmen míngtiān xiàwǔ zài kāfēidiàn jiàn ba.',vi:'Chiều mai chúng ta gặp ở quán cà phê nhé.',why:'Thời gian (明天下午, lớn → nhỏ) rồi đến nơi chốn (在咖啡店), cuối cùng là động từ.'},
 {g:5,q:'他每天晚上___。',o:['学习汉语在家','在学习家汉语','在家学习汉语','学习在家汉语'],a:2,py:'Tā měitiān wǎnshang zài jiā xuéxí Hànyǔ.',vi:'Mỗi tối anh ấy học tiếng Trung ở nhà.',why:'在家 phải đứng trước động từ 学习. “学习汉语在家” là dịch từng chữ từ tiếng Việt → sai.'},
 // 6 — lượng từ
 {g:6,q:'我有___哥哥。',o:['二个','两个','两','二'],a:1,py:'Wǒ yǒu liǎng ge gēge.',vi:'Tôi có hai anh trai.',why:'Trước lượng từ dùng 两 chứ không dùng 二, và không được bỏ lượng từ 个.'},
 {g:6,q:'我买了三___书。',o:['本','个','件','杯'],a:0,py:'Wǒ mǎi le sān běn shū.',vi:'Tôi đã mua ba quyển sách.',why:'Sách, vở dùng 本. 件 cho quần áo/việc, 杯 cho cốc.'},
 {g:6,q:'这___衣服很漂亮。',o:['本','杯','口','件'],a:3,py:'Zhè jiàn yīfu hěn piàoliang.',vi:'Bộ quần áo này rất đẹp.',why:'Áo, quần áo dùng 件. 这/那 + lượng từ + danh từ.'},
 {g:6,q:'请给我一___茶。',o:['本','件','杯','张'],a:2,py:'Qǐng gěi wǒ yì bēi chá.',vi:'Làm ơn cho tôi một cốc trà.',why:'Đồ uống theo cốc dùng 杯. 张 cho vật phẳng (giấy, vé, bàn).'},
 {g:6,q:'我家有一___猫。',o:['本','只','件','杯'],a:1,py:'Wǒ jiā yǒu yì zhī māo.',vi:'Nhà tôi có một con mèo.',why:'Con vật nhỏ (mèo, chim, gà) dùng 只.'},
 // 7 — từ để hỏi giữ nguyên vị trí
 {g:7,q:'你叫___名字？',o:['什么','谁','哪儿','几'],a:0,py:'Nǐ jiào shénme míngzi?',vi:'Bạn tên là gì?',why:'“Gì” = 什么, đứng đúng chỗ của thông tin cần hỏi, giống tiếng Việt.'},
 {g:7,q:'你家有___个人？',o:['什么','谁','哪','几'],a:3,py:'Nǐ jiā yǒu jǐ ge rén?',vi:'Nhà bạn có mấy người?',why:'Hỏi số lượng nhỏ (dự đoán dưới 10) dùng 几 + lượng từ.'},
 {g:7,q:'这个手机___钱？',o:['几','哪儿','多少','谁'],a:2,py:'Zhège shǒujī duōshao qián?',vi:'Cái điện thoại này bao nhiêu tiền?',why:'Hỏi giá dùng 多少钱. 几 cần có lượng từ đi sau và dùng cho số nhỏ.'},
 {g:7,q:'他是___？',o:['几','谁','多少','怎么'],a:1,py:'Tā shì shéi?',vi:'Anh ấy là ai?',why:'Hỏi người dùng 谁, đặt ngay chỗ của “ai” trong câu trả lời.'},
 {g:7,q:'你___去机场？——坐出租车。',o:['怎么','什么','谁','几'],a:0,py:'Nǐ zěnme qù jīchǎng? — Zuò chūzūchē.',vi:'Bạn ra sân bay bằng gì? — Đi taxi.',why:'Hỏi cách thức dùng 怎么 + động từ.'},
 // 8 — V不V
 {g:8,q:'你明天来___来？',o:['没','吗','呢','不'],a:3,py:'Nǐ míngtiān lái bu lái?',vi:'Ngày mai bạn có đến không?',why:'Việc tương lai hỏi bằng V不V. V没V chỉ dùng hỏi việc đã xảy ra.'},
 {g:8,q:'这个菜___？',o:['好吃不好吃吗','好吃吗不好吃','好吃不好吃','不好吃好吃'],a:2,py:'Zhège cài hǎochī bu hǎochī?',vi:'Món này có ngon không?',why:'Đã dùng dạng chính phản thì KHÔNG thêm 吗.'},
 {g:8,q:'你是不是___？',o:['中国人吗','中国人','吗中国人','不中国人'],a:1,py:'Nǐ shì bu shì Zhōngguó rén?',vi:'Bạn có phải người Trung Quốc không?',why:'是不是 đã là câu hỏi, không thêm 吗.'},
 {g:8,q:'你有___有时间？',o:['没','不','吗','很'],a:0,py:'Nǐ yǒu méiyǒu shíjiān?',vi:'Bạn có thời gian không?',why:'有 phủ định bằng 没, nên dạng chính phản là 有没有, không phải 有不有.'},
 {g:8,q:'你喜___喜欢这个游戏？',o:['没','吗','很','不'],a:3,py:'Nǐ xǐ bu xǐhuan zhège yóuxì?',vi:'Bạn có thích game này không?',why:'Động từ hai âm tiết có thể rút gọn: 喜不喜欢 = 喜欢不喜欢.'},
 // 9 — 呢
 {g:9,q:'我很好，你___？',o:['吗','吧','呢','了'],a:2,py:'Wǒ hěn hǎo, nǐ ne?',vi:'Tôi khỏe, còn bạn?',why:'Hỏi lại cùng câu hỏi với người khác: đại từ + 呢. “你吗？” là sai.'},
 {g:9,q:'我的手机___？',o:['的','呢','谁','很'],a:1,py:'Wǒ de shǒujī ne?',vi:'Điện thoại của tôi đâu rồi?',why:'Danh từ + 呢 để hỏi “… đâu rồi?”.'},
 {g:9,q:'我是越南人，你___？',o:['呢','吗','的','很'],a:0,py:'Wǒ shì Yuènán rén, nǐ ne?',vi:'Tôi là người Việt Nam, còn bạn?',why:'“Còn bạn thì sao?” = 你呢. Không dùng 吗 sau một đại từ trơ trọi.'},
 {g:9,q:'我喝茶，你___？',o:['吗','了','很','呢'],a:3,py:'Wǒ hē chá, nǐ ne?',vi:'Tôi uống trà, còn bạn?',why:'Hỏi ngược lại người nghe: 你呢.'},
 {g:9,q:'付费用户多了，留存___？',o:['吗','吧','呢','很'],a:2,py:'Fùfèi yònghù duō le, liúcún ne?',vi:'Người dùng trả phí tăng rồi, còn retention thì sao?',why:'Chuyển sang hỏi chỉ số khác trong cùng chủ đề: danh từ + 呢.'},
 // 10 — 在
 {g:10,q:'我___家。',o:['是','在','很','的'],a:1,py:'Wǒ zài jiā.',vi:'Tôi ở nhà.',why:'在 làm động từ “ở” + nơi chốn. 我是家 là sai nghĩa.'},
 {g:10,q:'他___吃饭，请等一下。',o:['在','是','有','很'],a:0,py:'Tā zài chī fàn, qǐng děng yíxià.',vi:'Anh ấy đang ăn cơm, xin đợi một chút.',why:'在 + động từ = đang làm gì.'},
 {g:10,q:'你___哪儿工作？',o:['是','有','很','在'],a:3,py:'Nǐ zài nǎr gōngzuò?',vi:'Bạn làm việc ở đâu?',why:'在 + nơi chốn đứng TRƯỚC động từ 工作.'},
 {g:10,q:'我们___看电影呢。',o:['是','很','在','有'],a:2,py:'Wǒmen zài kàn diànyǐng ne.',vi:'Chúng tôi đang xem phim.',why:'在 + động từ (+ 呢 cuối câu) diễn tả hành động đang tiếp diễn.'},
 {g:10,q:'王经理不___公司。',o:['是','在','有','很'],a:1,py:'Wáng jīnglǐ bú zài gōngsī.',vi:'Giám đốc Vương không có ở công ty.',why:'“Không ở” = 不在. 不有 không tồn tại; 不是公司 sai nghĩa.'},
 // 11 — 会 / 能 / 可以 / 想
 {g:11,q:'我___说一点儿汉语。',o:['会','是','很','有'],a:0,py:'Wǒ huì shuō yìdiǎnr Hànyǔ.',vi:'Tôi biết nói một chút tiếng Trung.',why:'Kỹ năng có được nhờ học → 会 + động từ.'},
 {g:11,q:'这儿___坐吗？——可以，请坐。',o:['会','是','很','可以'],a:3,py:'Zhèr kěyǐ zuò ma? — Kěyǐ, qǐng zuò.',vi:'Chỗ này ngồi được không? — Được, mời ngồi.',why:'Xin phép → 可以. 会 là “biết (do học)”, không dùng để xin phép.'},
 {g:11,q:'我生病了，今天不___去上班。',o:['是','很','能','在'],a:2,py:'Wǒ shēngbìng le, jīntiān bù néng qù shàngbān.',vi:'Tôi bị ốm, hôm nay không đi làm được.',why:'Không có điều kiện làm (vì ốm) → 不能.'},
 {g:11,q:'我很累，___休息一下。',o:['是','想','很','在'],a:1,py:'Wǒ hěn lèi, xiǎng xiūxi yíxià.',vi:'Tôi rất mệt, muốn nghỉ một chút.',why:'Mong muốn → 想 + động từ.'},
 {g:11,q:'他不___游泳，他没学过。',o:['会','是','有','很'],a:0,py:'Tā bú huì yóuyǒng, tā méi xué guo.',vi:'Anh ấy không biết bơi, anh ấy chưa từng học.',why:'Chưa học nên không biết → 不会. Vế sau “没学过” là manh mối.'},
 // 12 — 了
 {g:12,q:'我买___三本书。',o:['着','吗','呢','了'],a:3,py:'Wǒ mǎi le sān běn shū.',vi:'Tôi đã mua ba quyển sách.',why:'Hành động đã hoàn thành, có số lượng cụ thể → động từ + 了.'},
 {g:12,q:'下雨___，我们别去了。',o:['着','过','了','的'],a:2,py:'Xià yǔ le, wǒmen bié qù le.',vi:'Mưa rồi, chúng ta đừng đi nữa.',why:'了 cuối câu: tình huống mới xuất hiện (trước không mưa, giờ mưa).'},
 {g:12,q:'我饿___，我们去吃饭吧。',o:['过','了','着','的'],a:1,py:'Wǒ è le, wǒmen qù chī fàn ba.',vi:'Tôi đói rồi, chúng ta đi ăn cơm đi.',why:'Tính từ + 了: trạng thái đã thay đổi (trước không đói, giờ đói).'},
 {g:12,q:'他昨天___了很多东西。',o:['买','买着','买过','没买'],a:0,py:'Tā zuótiān mǎi le hěn duō dōngxi.',vi:'Hôm qua anh ấy đã mua rất nhiều đồ.',why:'Động từ + 了 + số lượng + tân ngữ. 没 không đi cùng 了; 着/过 không ghép với 了 kiểu này.'},
 {g:12,q:'新版本已经上线___。',o:['着','的','很','了'],a:3,py:'Xīn bǎnběn yǐjīng shàngxiàn le.',vi:'Phiên bản mới đã ra mắt rồi.',why:'已经 … 了 là cặp quen thuộc: việc đã xảy ra, tình hình đã khác.'},
 // 13 — 过
 {g:13,q:'我去___北京。',o:['着','在','过','很'],a:2,py:'Wǒ qù guo Běijīng.',vi:'Tôi đã từng đến Bắc Kinh.',why:'Kinh nghiệm “đã từng” → động từ + 过.'},
 {g:13,q:'我没吃___羊肉。',o:['了','过','着','很'],a:1,py:'Wǒ méi chī guo yángròu.',vi:'Tôi chưa từng ăn thịt cừu.',why:'Phủ định kinh nghiệm: 没 + V + 过. 过 vẫn giữ lại, khác với 了 (có 没 thì bỏ 了).'},
 {g:13,q:'我___看过这个电影。',o:['没','不','别','很'],a:0,py:'Wǒ méi kàn guo zhège diànyǐng.',vi:'Tôi chưa từng xem bộ phim này.',why:'V + 过 chỉ phủ định bằng 没, không dùng 不.'},
 {g:13,q:'你玩___这个游戏吗？',o:['着','在','很','过'],a:3,py:'Nǐ wán guo zhège yóuxì ma?',vi:'Bạn đã từng chơi game này chưa?',why:'Hỏi về kinh nghiệm → V + 过 + tân ngữ + 吗.'},
 {g:13,q:'他以前做___翻译。',o:['着','在','过','吗'],a:2,py:'Tā yǐqián zuò guo fānyì.',vi:'Trước đây anh ấy từng làm phiên dịch.',why:'以前 + V + 过: từng có trải nghiệm trong quá khứ.'},
 // 14 — 比
 {g:14,q:'今天___昨天冷。',o:['很','比','是','和'],a:1,py:'Jīntiān bǐ zuótiān lěng.',vi:'Hôm nay lạnh hơn hôm qua.',why:'So sánh hơn: A 比 B + tính từ.'},
 {g:14,q:'哥哥比我___。',o:['高','很高','非常高','太高'],a:0,py:'Gēge bǐ wǒ gāo.',vi:'Anh trai cao hơn tôi.',why:'Trong câu 比 KHÔNG dùng 很/非常/太 trước tính từ.'},
 {g:14,q:'这个比那个贵___。',o:['很','非常','太','多了'],a:3,py:'Zhège bǐ nàge guì duō le.',vi:'Cái này đắt hơn cái kia nhiều.',why:'“Hơn nhiều” đặt SAU tính từ: 贵多了 / 贵得多. 很, 非常, 太 không dùng trong câu 比.'},
 {g:14,q:'今天___昨天冷。（không lạnh bằng）',o:['不','是','没有','很'],a:2,py:'Jīntiān méiyǒu zuótiān lěng.',vi:'Hôm nay không lạnh bằng hôm qua.',why:'Phủ định so sánh: A 没有 B + tính từ. “今天不昨天冷” là sai.'},
 {g:14,q:'这个关卡比上一个___。',o:['很难','难一点儿','非常难','一点儿难'],a:1,py:'Zhège guānqiǎ bǐ shàng yí ge nán yìdiǎnr.',vi:'Màn này khó hơn màn trước một chút.',why:'Mức chênh lệch đặt SAU tính từ: 难一点儿. 一点儿 không đứng trước tính từ trong câu 比.'},
 // 15 — 得
 {g:15,q:'他说___很快。',o:['得','的','地','了'],a:0,py:'Tā shuō de hěn kuài.',vi:'Anh ấy nói rất nhanh.',why:'Đánh giá hành động: động từ + 得 + (很) tính từ. 的 dùng trước danh từ.'},
 {g:15,q:'你汉语说得___！',o:['好很','是好','很好的','很好'],a:3,py:'Nǐ Hànyǔ shuō de hěn hǎo!',vi:'Bạn nói tiếng Trung giỏi quá!',why:'Sau 得 là 很 + tính từ. Không thêm 是 hay 的.'},
 {g:15,q:'她唱歌___很好。',o:['得','的','唱得','唱的'],a:2,py:'Tā chàng gē chàng de hěn hǎo.',vi:'Cô ấy hát rất hay.',why:'Có tân ngữ (歌) thì lặp lại động từ: 唱歌唱得很好. “唱歌得很好” là sai.'},
 {g:15,q:'他每天起___很早。',o:['的','得','了','着'],a:1,py:'Tā měitiān qǐ de hěn zǎo.',vi:'Ngày nào anh ấy cũng dậy rất sớm.',why:'Mô tả mức độ của hành động dậy → 起得很早.'},
 {g:15,q:'这个报告你写得___。',o:['非常好','好非常','是好','非常'],a:0,py:'Zhège bàogào nǐ xiě de fēicháng hǎo.',vi:'Bản báo cáo này bạn viết rất tốt.',why:'得 + phó từ mức độ + tính từ; 非常 đứng TRƯỚC tính từ và không đứng một mình.'},
 // 16 — 正在 / 着
 {g:16,q:'他___打电话。',o:['着','过','了','正在'],a:3,py:'Tā zhèngzài dǎ diànhuà.',vi:'Anh ấy đang gọi điện thoại.',why:'正在 + động từ: hành động đang diễn ra. 着 đứng SAU động từ, không đứng trước.'},
 {g:16,q:'门开___。',o:['正在','得','着','在'],a:2,py:'Mén kāi zhe.',vi:'Cửa đang mở.',why:'Trạng thái kéo dài (cửa ở trạng thái mở) → động từ + 着.'},
 {g:16,q:'她穿___一件红衣服。',o:['正在','着','在','得'],a:1,py:'Tā chuān zhe yí jiàn hóng yīfu.',vi:'Cô ấy mặc một chiếc áo đỏ.',why:'Miêu tả trạng thái đang mặc → 穿着. 正在/在 phải đứng trước động từ.'},
 {g:16,q:'我们正在___，请等一下。',o:['开会','开会着','着开会','开会过'],a:0,py:'Wǒmen zhèngzài kāihuì, qǐng děng yíxià.',vi:'Chúng tôi đang họp, xin đợi một chút.',why:'正在 + động từ là đủ; không ghép thêm 着 hay 过 kiểu này.'},
 {g:16,q:'工厂___生产，下个星期发货。',o:['着','过','得','正在'],a:3,py:'Gōngchǎng zhèngzài shēngchǎn, xià ge xīngqī fāhuò.',vi:'Nhà máy đang sản xuất, tuần sau giao hàng.',why:'Hành động đang tiến hành → 正在 + động từ.'},
 // 17 — 要…了
 {g:17,q:'___下雨了。',o:['过','着','要','得'],a:2,py:'Yào xià yǔ le.',vi:'Sắp mưa rồi.',why:'Sắp xảy ra: 要 + động từ + 了.'},
 {g:17,q:'飞机快要起飞___。',o:['着','了','过','的'],a:1,py:'Fēijī kuài yào qǐfēi le.',vi:'Máy bay sắp cất cánh rồi.',why:'Cấu trúc 快要…了 bắt buộc có 了 cuối câu.'},
 {g:17,q:'明天___考试了，我要准备。',o:['就要','快要','正在','已经'],a:0,py:'Míngtiān jiù yào kǎoshì le, wǒ yào zhǔnbèi.',vi:'Ngày mai là thi rồi, tôi phải chuẩn bị.',why:'Có mốc thời gian cụ thể (明天) thì dùng 就要…了, KHÔNG dùng 快要.'},
 {g:17,q:'新版本快要___了。',o:['上线着','上线过','上线的','上线'],a:3,py:'Xīn bǎnběn kuài yào shàngxiàn le.',vi:'Phiên bản mới sắp ra mắt rồi.',why:'快要 + động từ trơn + 了; không thêm 着/过/的 sau động từ.'},
 {g:17,q:'我们快___到了，请等一下。',o:['在','过','要','是'],a:2,py:'Wǒmen kuài yào dào le, qǐng děng yíxià.',vi:'Chúng tôi sắp đến rồi, xin đợi một chút.',why:'快要 … 了 = sắp. 快在, 快过 không có nghĩa này.'},
 // 18 — 因为…所以 / 虽然…但是
 {g:18,q:'因为下雨，___我没去。',o:['但是','所以','虽然','因为'],a:1,py:'Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.',vi:'Vì trời mưa nên tôi không đi.',why:'因为 (vì) đi cặp với 所以 (nên).'},
 {g:18,q:'虽然很累，___我很高兴。',o:['但是','所以','因为','虽然'],a:0,py:'Suīrán hěn lèi, dànshì wǒ hěn gāoxìng.',vi:'Tuy mệt nhưng tôi rất vui.',why:'虽然 (tuy) đi cặp với 但是 (nhưng).'},
 {g:18,q:'___他生病了，所以今天没来上班。',o:['虽然','但是','所以','因为'],a:3,py:'Yīnwèi tā shēngbìng le, suǒyǐ jīntiān méi lái shàngbān.',vi:'Vì anh ấy bị ốm nên hôm nay không đến làm.',why:'Vế sau có 所以 → vế trước dùng 因为.'},
 {g:18,q:'___价格有点儿贵，但是质量很好。',o:['因为','所以','虽然','但是'],a:2,py:'Suīrán jiàgé yǒudiǎnr guì, dànshì zhìliàng hěn hǎo.',vi:'Tuy giá hơi đắt nhưng chất lượng rất tốt.',why:'Hai vế trái chiều, vế sau có 但是 → vế trước dùng 虽然.'},
 {g:18,q:'因为这一关太难了，___很多玩家不玩了。',o:['但是','所以','虽然','因为'],a:1,py:'Yīnwèi zhè yì guān tài nán le, suǒyǐ hěn duō wánjiā bù wán le.',vi:'Vì màn này khó quá nên nhiều người chơi bỏ không chơi nữa.',why:'Nguyên nhân → kết quả: 因为…所以….'},
 // 19 — 从…到… / 离
 {g:19,q:'我___九点到五点上班。',o:['从','离','在','到'],a:0,py:'Wǒ cóng jiǔ diǎn dào wǔ diǎn shàngbān.',vi:'Tôi làm việc từ 9 giờ đến 5 giờ.',why:'Khoảng thời gian: 从 A 到 B, đặt trước động từ.'},
 {g:19,q:'公司___我家很远。',o:['从','到','在','离'],a:3,py:'Gōngsī lí wǒ jiā hěn yuǎn.',vi:'Công ty cách nhà tôi rất xa.',why:'Khoảng cách giữa hai điểm: A 离 B + 远/近.'},
 {g:19,q:'从河内___海防要两个小时。',o:['离','从','到','在'],a:2,py:'Cóng Hénèi dào Hǎifáng yào liǎng ge xiǎoshí.',vi:'Từ Hà Nội đến Hải Phòng mất hai tiếng.',why:'从 đi cặp với 到: 从 A 到 B.'},
 {g:19,q:'机场离这儿___？',o:['远离吗','远吗','很远离','离远吗'],a:1,py:'Jīchǎng lí zhèr yuǎn ma?',vi:'Sân bay có xa đây không?',why:'离 đứng giữa hai địa điểm, tính từ 远/近 đứng cuối. Không đặt 离 sau 远 như kiểu “xa cách” của tiếng Việt.'},
 {g:19,q:'我家___公司不远，走路十分钟。',o:['离','从','在','比'],a:0,py:'Wǒ jiā lí gōngsī bù yuǎn, zǒulù shí fēnzhōng.',vi:'Nhà tôi cách công ty không xa, đi bộ mười phút.',why:'Nói khoảng cách xa/gần dùng 离. 从 phải đi với 到.'},
 // 20 — 是…的
 {g:20,q:'我是昨天来___。',o:['了','过','着','的'],a:3,py:'Wǒ shì zuótiān lái de.',vi:'Tôi đến vào hôm qua.',why:'Nhấn mạnh thời gian của việc đã xảy ra: 是 … 的. Có 是 nhấn mạnh thì kết thúc bằng 的, không bằng 了.'},
 {g:20,q:'你是怎么来的？——我是坐飞机___。',o:['来了','的来','来的','来过'],a:2,py:'Nǐ shì zěnme lái de? — Wǒ shì zuò fēijī lái de.',vi:'Bạn đến bằng gì? — Tôi đi máy bay đến.',why:'Hỏi bằng 是…的 thì trả lời cũng bằng 是…的.'},
 {g:20,q:'你___在哪儿学的汉语？',o:['在','是','有','很'],a:1,py:'Nǐ shì zài nǎr xué de Hànyǔ?',vi:'Bạn học tiếng Trung ở đâu vậy?',why:'Hỏi nơi chốn của việc đã xảy ra: 是 + 在哪儿 + V + 的. 的 có thể đứng trước tân ngữ (学的汉语).'},
 {g:20,q:'这批货是从上海___。',o:['发的','发了','的发','发着'],a:0,py:'Zhè pī huò shì cóng Shànghǎi fā de.',vi:'Lô hàng này được gửi từ Thượng Hải.',why:'Nhấn mạnh nơi xuất phát của việc đã xảy ra: 是 + 从上海 + 发 + 的.'},
 {g:20,q:'他是___来的。',o:['一个人了','了一个人','一个人的','一个人'],a:3,py:'Tā shì yí ge rén lái de.',vi:'Anh ấy đến một mình.',why:'Nhấn mạnh cách thức (một mình) đặt giữa 是 và động từ; 的 ở cuối.'},
 // 21 — VV / 一下
 {g:21,q:'请等___。',o:['一个','一点','一下','一些'],a:2,py:'Qǐng děng yíxià.',vi:'Xin đợi một chút.',why:'Làm gì “một chút, một lát” sau động từ dùng 一下 (đọc yíxià).'},
 {g:21,q:'我介绍___，这是王经理。',o:['一个','一下','一些','一点'],a:1,py:'Wǒ jièshào yíxià, zhè shì Wáng jīnglǐ.',vi:'Để tôi giới thiệu, đây là giám đốc Vương.',why:'介绍一下 là câu mở đầu lịch sự quen thuộc.'},
 {g:21,q:'你___这个报告。',o:['看看','看看了','看了看了','看着看'],a:0,py:'Nǐ kànkan zhège bàogào.',vi:'Bạn xem thử bản báo cáo này đi.',why:'Lời đề nghị nhẹ nhàng: lặp động từ VV. Câu đề nghị không dùng 了.'},
 {g:21,q:'我问___工厂，下午给您回复。',o:['一个','一点儿','一些','一下'],a:3,py:'Wǒ wèn yíxià gōngchǎng, xiàwǔ gěi nín huífù.',vi:'Tôi hỏi nhà máy một chút, chiều nay trả lời anh.',why:'V + 一下 + tân ngữ: làm nhanh một việc. 一点儿 đi với danh từ/tính từ, không đứng sau 问 như vậy.'},
 {g:21,q:'你太累了，___吧。',o:['休休息息','休息休','休息休息','休息了休息'],a:2,py:'Nǐ tài lèi le, xiūxi xiūxi ba.',vi:'Bạn mệt quá rồi, nghỉ ngơi một chút đi.',why:'Động từ hai âm tiết lặp theo kiểu ABAB (休息休息), không phải AABB.'},
 // 22 — 太…了 / 非常
 {g:22,q:'太贵___！',o:['的','了','过','着'],a:1,py:'Tài guì le!',vi:'Đắt quá!',why:'Cảm thán mạnh: 太 + tính từ + 了.'},
 {g:22,q:'这个游戏___好玩。',o:['非常','太','是','了'],a:0,py:'Zhège yóuxì fēicháng hǎowán.',vi:'Game này vô cùng hay.',why:'Câu không có 了 ở cuối nên dùng 非常. 太 phải đi cặp với 了.'},
 {g:22,q:'这一关___难了！',o:['非常','比','是','太'],a:3,py:'Zhè yì guān tài nán le!',vi:'Màn này khó quá!',why:'Cuối câu có 了 cảm thán → 太…了. 非常 không đi với 了 kiểu này.'},
 {g:22,q:'你们的样品___好！',o:['太','是','非常','比'],a:2,py:'Nǐmen de yàngpǐn fēicháng hǎo!',vi:'Hàng mẫu của các anh vô cùng tốt!',why:'Không có 了 cuối câu → dùng 非常 + tính từ.'},
 {g:22,q:'今天___热了！',o:['非常','太','是','比'],a:1,py:'Jīntiān tài rè le!',vi:'Hôm nay nóng quá!',why:'太 + tính từ + 了 để than “quá!”.'},
 // 23 — câu liên động
 {g:23,q:'我去商店___。',o:['买东西','东西买','买了去','去买了'],a:0,py:'Wǒ qù shāngdiàn mǎi dōngxi.',vi:'Tôi đi cửa hàng mua đồ.',why:'Đi đâu (V1) rồi làm gì (V2 + tân ngữ), theo đúng trình tự như tiếng Việt.'},
 {g:23,q:'他___去机场。',o:['出租车坐','坐去出租车','去坐','坐出租车'],a:3,py:'Tā zuò chūzūchē qù jīchǎng.',vi:'Anh ấy đi taxi ra sân bay.',why:'Phương tiện (坐出租车) đứng trước hành động chính (去机场).'},
 {g:23,q:'我们___吃饭吧。',o:['饭店去','去吃饭店','去饭店','饭店'],a:2,py:'Wǒmen qù fàndiàn chī fàn ba.',vi:'Chúng ta đến nhà hàng ăn cơm nhé.',why:'V1 去 + nơi chốn, sau đó V2 吃饭 (mục đích).'},
 {g:23,q:'我明天去上海___。',o:['差出','出差','差出去','出去差'],a:1,py:'Wǒ míngtiān qù Shànghǎi chūchāi.',vi:'Ngày mai tôi đi Thượng Hải công tác.',why:'去 + nơi chốn + mục đích (出差). 出差 là một từ, không đảo.'},
 {g:23,q:'我用___给你发照片。',o:['微信','发微信','微信发','用微信'],a:0,py:'Wǒ yòng Wēixìn gěi nǐ fā zhàopiàn.',vi:'Tôi gửi ảnh cho bạn qua WeChat.',why:'用 + công cụ (V1) + làm việc gì (V2). Đã có 用 thì không lặp lại.'},
 // 24 — 把
 {g:24,q:'请___门打开。',o:['被','给','在','把'],a:3,py:'Qǐng bǎ mén dǎkāi.',vi:'Xin hãy mở cửa ra.',why:'Xử lý một đối tượng xác định: 把 + tân ngữ + động từ + kết quả (打开).'},
 {g:24,q:'我把报告发给你___。',o:['过','着','了','的'],a:2,py:'Wǒ bǎ bàogào fā gěi nǐ le.',vi:'Tôi đã gửi báo cáo cho bạn rồi.',why:'Câu 把 cần thành phần hoàn chỉnh sau động từ; ở đây là 发给你 + 了 (đã xong).'},
 {g:24,q:'请把合同___。',o:['发','发给我','我发给','给我发了吗'],a:1,py:'Qǐng bǎ hétong fā gěi wǒ.',vi:'Làm ơn gửi hợp đồng cho tôi.',why:'Động từ trong câu 把 không đứng trơ trọi (请把合同发 là sai); cần 发给我.'},
 {g:24,q:'我___手机忘在公司了。',o:['把','在','是','给'],a:0,py:'Wǒ bǎ shǒujī wàng zài gōngsī le.',vi:'Tôi để quên điện thoại ở công ty rồi.',why:'把 + tân ngữ + V + 在 + nơi chốn: đồ vật bị xử lý và kết thúc ở đâu.'},
 {g:24,q:'他把___吃完了。',o:['吃米饭','米饭吃','了米饭','米饭'],a:3,py:'Tā bǎ mǐfàn chī wán le.',vi:'Anh ấy đã ăn hết cơm rồi.',why:'Sau 把 chỉ là tân ngữ (米饭); động từ 吃完了 đứng sau.'},
 // -1 — lượng từ
 {g:-1,q:'我们公司有五十___员工。',o:['本','件','个','张'],a:2,py:'Wǒmen gōngsī yǒu wǔshí ge yuángōng.',vi:'Công ty chúng tôi có 50 nhân viên.',why:'Người dùng lượng từ chung 个 (trang trọng hơn: 名/位).'},
 {g:-1,q:'桌子上有两___纸。',o:['本','张','件','个'],a:1,py:'Zhuōzi shang yǒu liǎng zhāng zhǐ.',vi:'Trên bàn có hai tờ giấy.',why:'Vật mỏng, phẳng (giấy, vé, ảnh, bàn) dùng 张.'},
 {g:-1,q:'我想喝一___咖啡。',o:['杯','本','张','件'],a:0,py:'Wǒ xiǎng hē yì bēi kāfēi.',vi:'Tôi muốn uống một cốc cà phê.',why:'Đồ uống theo cốc/ly: 杯.'},
 {g:-1,q:'我家有三___人。',o:['本','张','件','口'],a:3,py:'Wǒ jiā yǒu sān kǒu rén.',vi:'Nhà tôi có ba người.',why:'Đếm số người trong gia đình dùng 口 (cũng có thể nói 三个人).'},
 {g:-1,q:'他买了一___车。',o:['本','张','辆','杯'],a:2,py:'Tā mǎi le yí liàng chē.',vi:'Anh ấy đã mua một chiếc xe.',why:'Xe cộ dùng 辆.'},
 {g:-1,q:'我们要两___米饭。',o:['本','碗','张','件'],a:1,py:'Wǒmen yào liǎng wǎn mǐfàn.',vi:'Chúng tôi lấy hai bát cơm.',why:'Cơm, mì, canh tính theo bát: 碗.'},
 {g:-1,q:'这___鞋多少钱？',o:['双','本','张','杯'],a:0,py:'Zhè shuāng xié duōshao qián?',vi:'Đôi giày này bao nhiêu tiền?',why:'Vật đi theo đôi (giày, đũa, tất) dùng 双.'},
 {g:-1,q:'我昨天看了一___电影。',o:['本','张','件','部'],a:3,py:'Wǒ zuótiān kàn le yí bù diànyǐng.',vi:'Hôm qua tôi đã xem một bộ phim.',why:'Phim dùng 部 (khẩu ngữ cũng nói 个). 本 chỉ cho sách.'},
 {g:-1,q:'我有一___问题。',o:['本','张','个','杯'],a:2,py:'Wǒ yǒu yí ge wèntí.',vi:'Tôi có một câu hỏi.',why:'问题 dùng lượng từ chung 个; 个 đọc thanh nhẹ nhưng 一 vẫn đổi thành yí (theo thanh gốc gè).'},
 {g:-1,q:'这___货下个星期到港口。',o:['本','批','张','杯'],a:1,py:'Zhè pī huò xià ge xīngqī dào gǎngkǒu.',vi:'Lô hàng này tuần sau đến cảng.',why:'Một lô hàng = 一批货. Lượng từ rất hay gặp trong xuất nhập khẩu.'},
 {g:-1,q:'我们订了两___集装箱。',o:['个','本','张','杯'],a:0,py:'Wǒmen dìng le liǎng ge jízhuāngxiāng.',vi:'Chúng tôi đã đặt hai container.',why:'Container dùng 个 (dân logistics còn nói 两个柜).'},
 {g:-1,q:'请给我一___名片。',o:['本','件','杯','张'],a:3,py:'Qǐng gěi wǒ yì zhāng míngpiàn.',vi:'Xin cho tôi một tấm danh thiếp.',why:'Danh thiếp là vật phẳng → 张.'},
 {g:-1,q:'他养了一___狗。',o:['本','张','只','件'],a:2,py:'Tā yǎng le yì zhī gǒu.',vi:'Anh ấy nuôi một con chó.',why:'Con vật dùng 只 (chó còn có thể dùng 条).'},
 {g:-1,q:'这___游戏很好玩。',o:['本','款','张','杯'],a:1,py:'Zhè kuǎn yóuxì hěn hǎowán.',vi:'Game này rất hay.',why:'款 là lượng từ cho mẫu sản phẩm, mẫu game (一款手游). Khẩu ngữ cũng dùng 个.'},
 {g:-1,q:'我给他打了三___电话。',o:['次','本','张','件'],a:0,py:'Wǒ gěi tā dǎ le sān cì diànhuà.',vi:'Tôi đã gọi cho anh ấy ba lần.',why:'Đếm số lần hành động dùng 次, đặt sau động từ.'},
 // -1 — kết hợp động từ + tân ngữ
 {g:-1,q:'你会___篮球吗？',o:['踢','开','做','打'],a:3,py:'Nǐ huì dǎ lánqiú ma?',vi:'Bạn biết chơi bóng rổ không?',why:'Môn bóng dùng tay: 打 (打篮球, 打网球). Bóng đá dùng chân: 踢.'},
 {g:-1,q:'周末我们去___足球吧。',o:['打','开','踢','做'],a:2,py:'Zhōumò wǒmen qù tī zúqiú ba.',vi:'Cuối tuần chúng ta đi đá bóng nhé.',why:'Bóng đá chơi bằng chân → 踢足球.'},
 {g:-1,q:'你今天___了什么衣服？',o:['戴','穿','喝','开'],a:1,py:'Nǐ jīntiān chuān le shénme yīfu?',vi:'Hôm nay bạn mặc quần áo gì?',why:'Quần áo, giày dùng 穿; 戴 dùng cho mũ, kính, đồng hồ.'},
 {g:-1,q:'我每天早上七点___床。',o:['起','开','做','打'],a:0,py:'Wǒ měitiān zǎoshang qī diǎn qǐchuáng.',vi:'Mỗi sáng tôi dậy lúc 7 giờ.',why:'Thức dậy = 起床, một cụm cố định.'},
 {g:-1,q:'他在___电话。',o:['做','开','踢','打'],a:3,py:'Tā zài dǎ diànhuà.',vi:'Anh ấy đang gọi điện thoại.',why:'Gọi điện = 打电话.'},
 {g:-1,q:'我们下午三点___会。',o:['做','打','开','看'],a:2,py:'Wǒmen xiàwǔ sān diǎn kāihuì.',vi:'3 giờ chiều chúng ta họp.',why:'Họp = 开会. Người Việt hay dịch “làm cuộc họp” → sai.'},
 {g:-1,q:'你会___车吗？',o:['打','开','做','穿'],a:1,py:'Nǐ huì kāi chē ma?',vi:'Bạn biết lái xe không?',why:'Lái xe (ô tô) = 开车; đi xe đạp/xe máy = 骑车.'},
 {g:-1,q:'我想___一张去北京的票。',o:['买','做','开','穿'],a:0,py:'Wǒ xiǎng mǎi yì zhāng qù Běijīng de piào.',vi:'Tôi muốn mua một vé đi Bắc Kinh.',why:'Mua vé = 买票; vé dùng lượng từ 张.'},
 {g:-1,q:'明天我要___一天假。',o:['开','做','打','请'],a:3,py:'Míngtiān wǒ yào qǐng yì tiān jià.',vi:'Ngày mai tôi phải xin nghỉ một ngày.',why:'Xin nghỉ phép = 请假; thời gian chen vào giữa: 请一天假.'},
 {g:-1,q:'他这个月又___班了。',o:['开','做','加','打'],a:2,py:'Tā zhège yuè yòu jiā bān le.',vi:'Tháng này anh ấy lại tăng ca rồi.',why:'Tăng ca = 加班 (đi làm = 上班, tan làm = 下班).'},
 // -1 — game / công việc
 {g:-1,q:'玩家___以后可以买道具。',o:['留存','充值','上线','测试'],a:1,py:'Wánjiā chōngzhí yǐhòu kěyǐ mǎi dàojù.',vi:'Người chơi nạp tiền xong có thể mua vật phẩm.',why:'Nạp tiền vào game = 充值.'},
 {g:-1,q:'新版本下个星期___。',o:['上线','充值','留存','玩家'],a:0,py:'Xīn bǎnběn xià ge xīngqī shàngxiàn.',vi:'Phiên bản mới tuần sau ra mắt.',why:'Ra mắt, phát hành bản mới = 上线.'},
 {g:-1,q:'第二十关的___太高了，很多玩家过不去。',o:['奖励','金币','版本','难度'],a:3,py:'Dì-èrshí guān de nándù tài gāo le, hěn duō wánjiā guò bu qù.',vi:'Độ khó của màn 20 quá cao, nhiều người chơi không qua được.',why:'“Không qua được” vì 难度 (độ khó) cao.'},
 {g:-1,q:'我们给完成任务的玩家一些___。',o:['难度','留存','奖励','服务器'],a:2,py:'Wǒmen gěi wánchéng rènwu de wánjiā yìxiē jiǎnglì.',vi:'Chúng tôi tặng một ít phần thưởng cho người chơi hoàn thành nhiệm vụ.',why:'Thứ được “cho” người chơi là 奖励 (phần thưởng).'},
 {g:-1,q:'___坏了，玩家都登录不了。',o:['策划','服务器','美术','奖励'],a:1,py:'Fúwùqì huài le, wánjiā dōu dēnglù bu liǎo.',vi:'Máy chủ bị hỏng, người chơi đều không đăng nhập được.',why:'Không đăng nhập được thường do 服务器 (server).'},
 {g:-1,q:'他是我们的___，负责写代码。',o:['程序员','美术','策划','玩家'],a:0,py:'Tā shì wǒmen de chéngxùyuán, fùzé xiě dàimǎ.',vi:'Anh ấy là lập trình viên của chúng tôi, phụ trách viết code.',why:'Viết code = 程序员. 策划 là thiết kế game, 美术 là họa sĩ.'},
 {g:-1,q:'这个月的广告___比上个月高。',o:['难度','关卡','版本','收入'],a:3,py:'Zhège yuè de guǎnggào shōurù bǐ shàng ge yuè gāo.',vi:'Doanh thu quảng cáo tháng này cao hơn tháng trước.',why:'广告收入 = doanh thu quảng cáo.'},
 {g:-1,q:'请把这周的数据___发给我。',o:['会议','工资','报告','简历'],a:2,py:'Qǐng bǎ zhè zhōu de shùjù bàogào fā gěi wǒ.',vi:'Làm ơn gửi báo cáo số liệu tuần này cho tôi.',why:'数据报告 = báo cáo số liệu.'},
 {g:-1,q:'明天我去广州___，后天回来。',o:['充值','出差','留存','发票'],a:1,py:'Míngtiān wǒ qù Guǎngzhōu chūchāi, hòutiān huílái.',vi:'Ngày mai tôi đi Quảng Châu công tác, ngày kia về.',why:'Đi công tác = 出差 (chū chāi, không đọc chā).'},
 {g:-1,q:'他在公司___市场部。',o:['负责','解决','分析','测试'],a:0,py:'Tā zài gōngsī fùzé shìchǎng bù.',vi:'Anh ấy phụ trách phòng marketing ở công ty.',why:'Phụ trách một bộ phận = 负责 + bộ phận.'},
 {g:-1,q:'这个问题我们一定会___。',o:['加班','上线','充值','解决'],a:3,py:'Zhège wèntí wǒmen yídìng huì jiějué.',vi:'Vấn đề này chúng tôi nhất định sẽ giải quyết.',why:'解决问题 = giải quyết vấn đề, cặp kết hợp cố định.'},
 // -1 — xuất nhập khẩu
 {g:-1,q:'请先给我们___，我们看看价格。',o:['报关','清关','报价','卸货'],a:2,py:'Qǐng xiān gěi wǒmen bàojià, wǒmen kànkan jiàgé.',vi:'Xin báo giá trước cho chúng tôi, chúng tôi xem giá.',why:'Báo giá = 报价. 报关 là khai hải quan — dễ nhầm vì cùng chữ 报.'},
 {g:-1,q:'我们的___是一千件，少于一千件不接单。',o:['运费','起订量','汇率','关税'],a:1,py:'Wǒmen de qǐdìngliàng shì yìqiān jiàn, shǎo yú yìqiān jiàn bù jiē dān.',vi:'MOQ của chúng tôi là 1.000 chiếc, dưới 1.000 chiếc không nhận đơn.',why:'Số lượng đặt tối thiểu (MOQ) = 起订量.'},
 {g:-1,q:'货物到了港口以后，要先___才能提货。',o:['清关','询价','还价','采购'],a:0,py:'Huòwù dào le gǎngkǒu yǐhòu, yào xiān qīngguān cái néng tí huò.',vi:'Hàng đến cảng rồi phải thông quan trước mới lấy hàng được.',why:'Thông quan = 清关, bước bắt buộc trước khi nhận hàng.'},
 {g:-1,q:'这批货走___，大概七天到海防。',o:['汇率','定金','折扣','海运'],a:3,py:'Zhè pī huò zǒu hǎiyùn, dàgài qī tiān dào Hǎifáng.',vi:'Lô hàng này đi đường biển, khoảng 7 ngày tới Hải Phòng.',why:'走海运/走空运 = đi đường biển/đường hàng không.'},
 {g:-1,q:'我们先付百分之三十___，发货前付尾款。',o:['运费','关税','定金','库存'],a:2,py:'Wǒmen xiān fù bǎi fēn zhī sānshí dìngjīn, fāhuò qián fù wěikuǎn.',vi:'Chúng tôi trả trước 30% tiền cọc, trước khi giao hàng trả phần còn lại.',why:'Trả trước một phần = 定金 (cọc), phần còn lại = 尾款.'},
 {g:-1,q:'发货以后，我们会把___寄给您，您凭它提货。',o:['报价','提单','折扣','样品'],a:1,py:'Fāhuò yǐhòu, wǒmen huì bǎ tídān jì gěi nín, nín píng tā tí huò.',vi:'Sau khi giao hàng, chúng tôi sẽ gửi vận đơn cho anh, anh dựa vào đó để nhận hàng.',why:'Chứng từ dùng để nhận hàng = 提单 (vận đơn B/L).'},
 {g:-1,q:'今天美元对人民币的___是多少？',o:['汇率','税率','运费','单价'],a:0,py:'Jīntiān měiyuán duì rénmínbì de huìlǜ shì duōshao?',vi:'Tỷ giá đô la Mỹ so với nhân dân tệ hôm nay là bao nhiêu?',why:'Tỷ giá giữa hai đồng tiền = 汇率. 税率 là thuế suất.'},
 {g:-1,q:'如果你们订五千件，我们可以打九五___。',o:['价','税','款','折'],a:3,py:'Rúguǒ nǐmen dìng wǔqiān jiàn, wǒmen kěyǐ dǎ jiǔwǔ zhé.',vi:'Nếu các anh đặt 5.000 chiếc, chúng tôi có thể giảm 5%.',why:'打折 = giảm giá; 打九五折 = trả 95% giá, tức giảm 5% (không phải giảm 95%).'},
 {g:-1,q:'因为船期___了，货要晚一个星期到。',o:['退货','报关','延误','采购'],a:2,py:'Yīnwèi chuánqī yánwù le, huò yào wǎn yí ge xīngqī dào.',vi:'Vì lịch tàu bị trễ nên hàng sẽ đến muộn một tuần.',why:'Chậm trễ = 延误; hợp với kết quả “đến muộn một tuần”.'},
 {g:-1,q:'这批货质量有问题，我们要向供应商___。',o:['询价','索赔','报价','装货'],a:1,py:'Zhè pī huò zhìliàng yǒu wèntí, wǒmen yào xiàng gōngyìngshāng suǒpéi.',vi:'Lô hàng này có vấn đề chất lượng, chúng tôi phải đòi nhà cung cấp bồi thường.',why:'Hàng lỗi → đòi bồi thường = 向…索赔.'},
 {g:-1,q:'这个价格是___，不包括运费和保险。',o:['离岸价','到岸价','总价','运费'],a:0,py:'Zhège jiàgé shì lí’àn jià, bù bāokuò yùnfèi hé bǎoxiǎn.',vi:'Giá này là giá FOB, không gồm cước vận chuyển và bảo hiểm.',why:'FOB (离岸价) không gồm cước và bảo hiểm; CIF (到岸价) thì đã gồm cả hai.'},
 {g:-1,q:'货物用___包装，每箱二十件。',o:['托盘','港口','海关','纸箱'],a:3,py:'Huòwù yòng zhǐxiāng bāozhuāng, měi xiāng èrshí jiàn.',vi:'Hàng đóng bằng thùng carton, mỗi thùng 20 chiếc.',why:'“每箱” (mỗi thùng) cho biết bao bì là 纸箱 (thùng carton); 托盘 là pallet.'},
 {g:-1,q:'货不多，我们走___，不用整柜。',o:['报关','清关','拼柜','汇率'],a:2,py:'Huò bù duō, wǒmen zǒu pīnguì, bú yòng zhěngguì.',vi:'Hàng không nhiều, chúng tôi đi hàng lẻ ghép container, không cần nguyên container.',why:'Hàng ít đi ghép container = 拼柜 (LCL), đối lập với 整柜 (FCL).'},
 {g:-1,q:'请先寄一些___给我们看看质量。',o:['定金','样品','提单','关税'],a:1,py:'Qǐng xiān jì yìxiē yàngpǐn gěi wǒmen kànkan zhìliàng.',vi:'Làm ơn gửi trước một ít hàng mẫu cho chúng tôi xem chất lượng.',why:'Để xem chất lượng trước khi đặt đơn thì gửi 样品 (hàng mẫu).'}
];

/* nét chữ (HWDATA) nằm ở data/hanzi-strokes.js, chỉ tải khi mở mục Chữ Hán */
const P='hn_';
function load(k,d){try{const v=localStorage.getItem(P+k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function save(k,v){try{localStorage.setItem(P+k,JSON.stringify(v))}catch(e){}}
const SET=Object.assign({rate:0.8,hv:true,toneColor:true,voice:''},load('set',{}));
let WRONG=load('wrong',{});
const saveSet=()=>save('set',SET),saveWrong=()=>save('wrong',WRONG);

/* ---------- data ---------- */
function parse(raw,lv){return raw.trim().split('\n').map(l=>{const [h,p,hv,vi]=l.split('|');return {id:lv+':'+h,h,p,hv,vi,lv}})}
const WORDS=[...parse(RAW_HSK1,'HSK1'),...parse(RAW_HSK2,'HSK2'),...parse(RAW_WORK,'CV'),...parse(RAW_XNK,'XNK')];window.__W=window.__W||{};window.__W.zh=WORDS;
const BYID=Object.fromEntries(WORDS.map(w=>[w.id,w]));
const DECKS=[{id:'HSK1',name:'HSK 1'},{id:'HSK2',name:'HSK 2'},{id:'CV',name:'Công việc & Game'},{id:'XNK',name:'Xuất nhập khẩu'},{id:'ALL',name:'Tất cả'}];
const deckWords=d=>d==='ALL'?WORDS:WORDS.filter(w=>w.lv===d);

/* ---------- pinyin ---------- */
const VOW={a:'āáǎà',e:'ēéěè',i:'īíǐì',o:'ōóǒò',u:'ūúǔù','ü':'ǖǘǚǜ'};const TM={};
for(const v in VOW){[...VOW[v]].forEach((c,i)=>{TM[c]=[v,i+1];TM[c.toUpperCase()]=[v.toUpperCase(),i+1]})}
function sylTone(s){for(const c of s){if(TM[c])return TM[c][1]}return 0}
function sylBase(s){return [...s].map(c=>TM[c]?TM[c][0]:c).join('')}
function applyTone(base,t){
  if(!t)return base;const b=base.toLowerCase();let idx=-1;
  if(b.includes('a'))idx=b.indexOf('a');else if(b.includes('e'))idx=b.indexOf('e');else if(b.includes('ou'))idx=b.indexOf('o');
  else{for(let i=b.length-1;i>=0;i--){if('iouü'.includes(b[i])){idx=i;break}}}
  if(idx<0)return base;const m=VOW[b[idx]][t-1];const up=base[idx]!==b[idx];
  return base.slice(0,idx)+(up?m.toUpperCase():m)+base.slice(idx+1);
}
const syls=p=>p.split(/\s+/).filter(x=>x&&x!=='…');
const hanChars=h=>[...h].filter(c=>c!=='…');
function pyHTML(p){return p.split(/\s+/).map(s=>s==='…'?'…':`<span class="t${sylTone(s)}">${s}</span>`).join(' ')}
function hzHTML(w){
  const cs=hanChars(w.h),ss=syls(w.p);
  if(!SET.toneColor||cs.length!==ss.length)return esc(w.h);
  let i=0;return [...w.h].map(c=>c==='…'?'…':`<span class="t${sylTone(ss[i++])}">${c}</span>`).join('');
}
function plain(s){return s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ü/g,'u').toLowerCase()}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuffle(a).slice(0,n);

/* ---------- speech ---------- */
let VOICES=[];
function loadVoices(){try{VOICES=speechSynthesis.getVoices().filter(v=>/^zh|cmn/i.test(v.lang))}catch(e){VOICES=[]}}
if('speechSynthesis' in window){loadVoices();speechSynthesis.addEventListener('voiceschanged',()=>{loadVoices();if(active()&&cur==='tongquan')render()})}
function voice(){if(!VOICES.length)return null;return VOICES.find(v=>v.name===SET.voice)||VOICES.find(v=>/zh[-_]CN/i.test(v.lang))||VOICES[0]}
function speak(text,rate){
  return new Promise(res=>{
    if(!('speechSynthesis' in window)){toast('Trình duyệt này không đọc được tiếng. Hãy dùng Chrome hoặc Edge.');return res()}
    const busy=speechSynthesis.speaking||speechSynthesis.pending;try{if(busy)speechSynthesis.cancel()}catch(e){}
    const u=new SpeechSynthesisUtterance(text.replace(/…/g,'，'));
    u.lang='zh-CN';const v=voice();if(v)u.voice=v;u.rate=rate||SET.rate;
    let done=false;const fin=()=>{if(!done){done=true;res()}};
    u.onend=fin;u.onerror=fin;setTimeout(fin,Math.max(2500,text.length*650/(u.rate||1)));
    window.__u=u;const go=()=>{try{speechSynthesis.resume()}catch(e){}speechSynthesis.speak(u)};if(busy)setTimeout(go,90);else go();
  });
}
const PLAY=icon('volume'),BIGPLAY=PLAY;
const playBtn=(t,label)=>`<button type="button" class="play" data-say="${esc(t)}" aria-label="Nghe ${esc(label||t)}">${PLAY}</button>`;
const toast=window.toast;

/* ---------- nav (gắn vào thanh bên của web IELTS) ---------- */
const sec=document.getElementById('s-zh'),main=document.getElementById('zh-main');
const VIEWS={tongquan:vHome,lotrinh:vPlan,phatam:vPron,tuvung:vWords,the:vCards,chuhan:vWrite,nguphap:vGram,hoithoai:vDialog,luyentap:vPractice};
let cur=load('view','tongquan');if(!VIEWS[cur])cur='tongquan';
const active=()=>sec.classList.contains('on');
function markNav(){document.querySelectorAll('.nb[data-zv]').forEach(b=>b.classList.toggle('on',active()&&b.dataset.zv===cur))}
function go(v){const b=document.querySelector('.nb[data-zv="'+v+'"]');if(b){b.click();return}cur=v;save('view',v);render()}
function render(){
  try{speechSynthesis.cancel()}catch(e){}
  stopDialog=true;markNav();VIEWS[cur]();
}
document.querySelectorAll('.nb[data-zv]').forEach(b=>b.addEventListener('click',()=>{cur=b.dataset.zv;save('view',cur);if(Q&&cur==='luyentap'&&(Q.i>=Q.qs.length||Nav.from==='zh/luyentap'))Q=null;render()}));
document.querySelectorAll('.nb:not([data-zv])').forEach(b=>b.addEventListener('click',()=>{stopDialog=true;try{speechSynthesis.cancel()}catch(e){}}));
sec.addEventListener('click',e=>{
  const b=e.target.closest('[data-say]');if(b){e.preventDefault();$$('.speaking').forEach(x=>x.classList.remove('speaking'));b.classList.add('speaking');speak(b.dataset.say,b.dataset.rate?+b.dataset.rate:undefined).then(()=>b.classList.remove('speaking'))}
  const g=e.target.closest('[data-go]');if(g){go(g.dataset.go)}
});
const head=(t,sub)=>`<div class="top"><h1>${t.replace(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af][\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af ]*/,x=>`<span class="hx han">${x.trim()}</span>`)}</h1></div>${sub?`<p class="sub">${sub}</p>`:''}`;

/* =========================================================== TỔNG QUAN */
const SKILLS=[
 {ic:'音',t:'Phát âm & pinyin',go:'phatam',p:'Học đầu tiên, không bỏ qua. Sai thanh điệu thì người nghe hiểu sang từ khác.',
  li:['21 thanh mẫu, 36 vận mẫu, cách đánh dấu thanh trên pinyin','4 thanh + thanh nhẹ, và 4 quy tắc biến điệu (3-3, 不, 一, nửa thanh 3)','Các cặp dễ nhầm với người Việt: bật hơi / không bật hơi, z·zh·j, ü, ian = “iên”','Đạt khi: nghe 1 âm đoán đúng thanh ≥ 80%, nghe cặp 2 âm ≥ 70% (ở phần Luyện tập)']},
 {ic:'字',t:'Chữ Hán',go:'chuhan',p:'Không cần viết tay giỏi, nhưng phải NHẬN MẶT chữ. Học bộ thủ trước để đoán nghĩa và nhớ chữ.',
  li:['8 quy tắc thứ tự nét, nét cơ bản (ngang, sổ, phẩy, mác, chấm, móc)','40 bộ thủ thông dụng: 亻 氵 口 讠 扌 艹 木 心…','Tự viết khoảng 300 chữ của HSK1–2 (có bảng vẽ nét trong web)','Gõ chữ bằng bộ gõ pinyin (Windows: Settings → Language → thêm Chinese (Simplified) → Microsoft Pinyin; điện thoại: bàn phím 拼音)']},
 {ic:'词',t:'Từ vựng',go:'tuvung',p:'Học theo cấp HSK. Âm Hán Việt giúp người Việt đoán được rất nhiều từ ghép (电脑 ĐIỆN NÃO, 学生 HỌC SINH).',
  li:['HSK1: 150 từ · HSK2: +150 từ (có sẵn ở đây)','Tiếng Trung công việc: nhà máy, đơn hàng, văn phòng, game (64 từ, có sẵn)','Xuất nhập khẩu: báo giá, hải quan, vận đơn, L/C, container, FOB/CIF (71 từ, có sẵn)','HSK3: +300 từ · HSK4: +600 từ (tổng khoảng 1.200). Học tiếp bằng giáo trình chuẩn HSK','Học từ kèm lượng từ và một câu ví dụ, đừng học từ đơn lẻ']},
 {ic:'法',t:'Ngữ pháp',go:'nguphap',p:'Tiếng Trung không chia động từ, không có thì. Phần khó là TRẬT TỰ TỪ và các trợ từ 了 过 着 的 得.',
  li:['HSK1–2: 25 điểm có sẵn (xem danh sách đầy đủ ở mục Ngữ pháp)','HSK3–4 cần học tiếp: 把, 被, các loại bổ ngữ (kết quả, xu hướng, khả năng), 越来越, 一…就…, 除了…以外, 连…都…','Luyện sắp xếp câu để quen trật tự từ']},
 {ic:'听',t:'Nghe',go:'hoithoai',p:'Nghe là kỹ năng tăng chậm nhất, nên cần nghe mỗi ngày dù chỉ 10 phút.',
  li:['Shadowing: nghe từng câu rồi nhại lại ngay (chế độ “Nói nhại” ở mục Hội thoại)','Nghe lại bài đã hiểu nhiều lần, hiệu quả hơn nghe bài mới mà không hiểu','Sau HSK2: podcast và video có phụ đề Trung (Mandarin Corner, Chinese Zero to Hero)']},
 {ic:'说',t:'Nói',go:'hoithoai',p:'Học thuộc cả câu mẫu theo tình huống, không ghép từng từ.',
  li:['Tự giới thiệu 1–2 phút: tên, tuổi, nghề, công ty, sở thích','9 tình huống có sẵn: làm quen, hẹn gặp, mua sắm, nhà hàng, taxi, phỏng vấn, đơn hàng, họp số liệu game, đàm phán xuất nhập khẩu','Ghi âm bằng điện thoại, so sánh với giọng mẫu']},
 {ic:'读',t:'Đọc & viết câu',go:'luyentap',p:'Đọc không có pinyin càng sớm càng tốt. Viết câu bằng cách gõ pinyin.',
  li:['Ẩn pinyin khi đọc hội thoại (mục Hội thoại → bỏ tick Pinyin)','Từ HSK3: đọc đoạn văn ngắn, truyện phân cấp (graded readers)','Viết 3–5 câu mỗi ngày về công việc bằng bộ gõ pinyin']},
 {ic:'考',t:'Thi HSK',go:null,p:'Nhà tuyển dụng ở Việt Nam thường yêu cầu HSK4 trở lên, vị trí phiên dịch cần HSK5–6.',
  li:['Đề mẫu và lịch thi: chinesetest.cn và các trung tâm khảo thí HSK ở Hà Nội, TP.HCM','Định dạng HSK 3.0 mới đang được triển khai dần. Khi đăng ký, xem lại định dạng đề đang áp dụng.']}
];
const LEVELS=[['HSK 1','150','Nghe 20 · Đọc 20','~40 phút','120/200'],['HSK 2','300','Nghe 35 · Đọc 25','~55 phút','120/200'],['HSK 3','600','Nghe 40 · Đọc 30 · Viết 10','~90 phút','180/300'],['HSK 4','1.200','Nghe 45 · Đọc 40 · Viết 15','~105 phút','180/300'],['HSK 5','2.500','Nghe 45 · Đọc 45 · Viết 10','~125 phút','180/300'],['HSK 6','5.000','Nghe 50 · Đọc 50 · Viết 1','~140 phút','180/300']];
function vPlan(){
  main.innerHTML=`<div class="view">${head('Lộ trình 12 tuần','Bấm nút dưới mỗi việc để mở đúng bài. Làm xong thì đánh dấu, tiến độ tự lưu trên máy bạn. Học nhanh chậm tuỳ bạn, xong tuần nào sang tuần đó.')}<div class="plan-host" data-plan="zh"></div></div>`;
  Plans.mount(main.querySelector('.plan-host'));
}
function vHome(){
  main.innerHTML=`<div class="view">
  ${head('Tiếng Trung: cần học những gì','Danh sách kỹ năng và kiến thức để tự học, theo thứ tự nên học. Mỗi mục có nút mở thẳng phần học tương ứng. Màu thanh điệu: <span class="t1">thanh 1</span> · <span class="t2">thanh 2</span> · <span class="t3">thanh 3</span> · <span class="t4">thanh 4</span> · <span class="t0">thanh nhẹ</span>.')}
  ${VOICES.length?'':`<div class="notice"><b>Chưa thấy giọng đọc tiếng Trung trên máy.</b> Mở trang bằng Chrome (có sẵn giọng “Google 普通话”), hoặc trên Windows vào Settings → Time &amp; language → Speech → Add voices → Chinese (Simplified).</div>`}
  <div class="skills">${SKILLS.map((s,i)=>`<div class="skill"><span class="cell" data-l="zh">${s.ic}</span><div><h3>${i+1}. ${s.t}</h3><p>${s.p}</p><ul>${s.li.map(x=>`<li>${x}</li>`).join('')}</ul>${s.go?`<button type="button" class="btn gh sm" data-go="${s.go}">Mở ${Nav.item('zh/'+s.go)[2]}${icon('next')}</button>`:''}</div></div>`).join('')}</div>
  <h2>Các cấp HSK (bản 2.0 đang thi phổ biến)</h2>
  <div class="tbl-wrap levels"><table><thead><tr><th>Cấp</th><th>Từ vựng tích luỹ</th><th>Cấu trúc đề</th><th>Thời gian</th><th>Điểm đỗ</th></tr></thead><tbody>${LEVELS.map(l=>`<tr><td><b>${l[0]}</b></td><td class="num">${l[1]}</td><td>${l[2]}</td><td class="num">${l[3]}</td><td class="num">${l[4]}</td></tr>`).join('')}</tbody></table></div>
  <h2>Tài liệu nên có</h2>
  <div class="grid2">
    <div class="zcard"><h3>Giáo trình chuẩn HSK 1–4</h3><p class="muted">Bộ sách chính thức theo từng cấp, có audio và sách bài tập. Dùng làm xương sống, web này để ôn và luyện.</p></div>
    <div class="zcard"><h3>Pleco (từ điển điện thoại)</h3><p class="muted">Tra chữ bằng cách viết tay hoặc chụp ảnh, xem thứ tự nét, câu ví dụ. Miễn phí.</p></div>
    <div class="zcard"><h3>Bộ gõ pinyin</h3><p class="muted">Gõ “nihao” ra 你好. Cài trên cả máy tính và điện thoại để nhắn WeChat, viết email.</p></div>
  </div>
  <p class="muted">Giọng đọc, tốc độ đọc và cách hiển thị chữ đổi trong <button type="button" class="lk" data-ui="settings">Cài đặt</button>.</p>
  </div>`;
}

/* =========================================================== PHÁT ÂM */
function toneSVG(pts,n){
  const W=200,H=70,pad=8;const y=v=>pad+(5-v)*(H-2*pad)/4;
  const ps=pts.length===1?[pts[0],pts[0]]:pts;
  const xs=pts.length===1?[W*0.35,W*0.65]:pts.map((_,i)=>pad+10+i*(W-2*pad-20)/(pts.length-1));
  const d=ps.map((v,i)=>(i?'L':'M')+xs[i].toFixed(1)+' '+y(v).toFixed(1)).join(' ');
  let grid='';for(let v=1;v<=5;v++)grid+=`<line x1="0" x2="${W-12}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-width="1" ${v===3?'':'stroke-dasharray="2 4"'}/><text x="${W-2}" y="${y(v)+3}" font-size="9" text-anchor="end" fill="var(--muted)">${v}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Đường cao độ thanh ${n}">${grid}<path d="${d}" fill="none" stroke="var(--t${n})" stroke-width="${n===0?6:4}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
function vPron(){
  main.innerHTML=`<div class="view">
  ${head('Phát âm &amp; pinyin 拼音','Người Việt có lợi thế vì tiếng Việt cũng có thanh điệu. Phần khó là âm bật hơi, âm uốn lưỡi và âm ü. Bấm vào ô bất kỳ để nghe.')}
  <div class="zrow"><button type="button" class="btn" id="zp-drill">Luyện nghe thanh điệu</button></div>
  <h2>4 thanh + thanh nhẹ</h2><p class="muted">Thang cao độ 5 bậc (5 = cao nhất). So sánh với thanh tiếng Việt chỉ là gần đúng, hãy tin vào tai.</p>
  <div class="tones">${TONES.map(t=>`<div class="tone"><div class="tone-h"><span class="mk t${t.n}">${t.mark}</span>${playBtn(t.ex.split(' ')[0])}</div>${toneSVG(t.pts,t.n)}<b>${t.name}</b><p>${t.vn}</p><span class="ex han">${t.ex}</span></div>`).join('')}</div>
  <div class="zrow"><span class="muted">Nghe liền 4 thanh:</span>${[['妈麻马骂','mā má mǎ mà'],['八拔把爸','bā bá bǎ bà'],['衣移椅意','yī yí yǐ yì'],['汤糖躺烫','tāng táng tǎng tàng']].map(x=>`<button class="exbtn" data-say="${[...x[0]].join('，')}" data-rate="0.6"><span class="han">${x[0]}</span><span class="py">${x[1]}</span></button>`).join('')}</div>
  <h2>21 thanh mẫu (phụ âm đầu)</h2>
  <div class="pgrid">${INITIALS.map(x=>`<button class="pcell" data-say="${x[1]}"><span class="k">${x[0]}</span><span class="e"><span class="han">${x[1]}</span> <span class="py">${x[2]}</span></span><small>${x[3]}</small></button>`).join('')}</div>
  <h2>Vận mẫu (vần)</h2><p class="muted">Dòng nhỏ là cách đọc gần nhất theo chữ Việt.</p>
  <div class="pgrid">${FINALS.map(x=>`<button class="pcell" data-say="${x[1]}"><span class="k">${x[0]}</span><span class="e"><span class="han">${x[1]}</span> <span class="py">${x[2]}</span></span><small>≈ ${x[3]}</small></button>`).join('')}</div>
  <div class="notice">Quy tắc viết: <b>j, q, x, y</b> + u thực chất là <b>ü</b> (去 qù, 学 xué). Âm tiết bắt đầu bằng i/u/ü viết thành y/w/yu: <b>i → yi, ia → ya, u → wu, uo → wo, ü → yu</b>. Dấu thanh đặt trên a/e trước, “ou” đặt trên o, còn lại đặt trên nguyên âm cuối (guì, liù).</div>
  <h2>Biến điệu: viết một kiểu, đọc một kiểu</h2>
  <div class="sandhi">${SANDHI.map(s=>`<div class="zcard"><b>${s.t}</b><div class="exrow">${s.ex.map(e=>`<button class="exbtn" data-say="${e[0]}"><span class="han">${e[0]}</span><span class="py">${e[1]}</span></button>`).join('')}</div></div>`).join('')}</div>
  <h2>Lỗi người Việt hay mắc</h2>
  <div class="errs">${VN_ERRORS.map(e=>`<div><b>${e[0]}</b><p>${e[1]}</p></div>`).join('')}</div>
  </div>`;
  main.querySelector('#zp-drill').onclick=()=>{go('luyentap');startQuiz('tone')};
}

/* =========================================================== TỪ VỰNG */
let wDeck=load('wdeck','HSK1'),wQ='',wBlur=false;
function vWords(){
  main.innerHTML=`<div class="view">
  ${head('Từ vựng 词汇',`${WORDS.length} từ: HSK1 (150), HSK2 (${deckWords('HSK2').length}), Công việc &amp; Game (${deckWords('CV').length}), Xuất nhập khẩu (${deckWords('XNK').length}). Bấm loa để nghe, bấm “Viết” để tập viết chữ.`)}
  <div class="toolbar">
    <div class="seg" id="w-deck">${DECKS.map(d=>`<button aria-pressed="${d.id===wDeck}" data-d="${d.id}">${d.name}</button>`).join('')}</div>
    <input class="search" id="w-q" type="search" placeholder="Tìm chữ Hán, pinyin không dấu, nghĩa" value="${esc(wQ)}">
    <label class="check" for="w-blur"><input id="w-blur" type="checkbox" ${wBlur?'checked':''}> Che nghĩa để tự kiểm tra</label>
  </div>
  <div class="tbl-wrap ${wBlur?'blur':''}" id="w-tbl"></div>
  </div>`;
  main.querySelector('#w-deck').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;wDeck=b.dataset.d;save('wdeck',wDeck);vWords()};
  const q=main.querySelector('#w-q');q.oninput=()=>{wQ=q.value;table()};
  main.querySelector('#w-blur').onchange=e=>{wBlur=e.target.checked;main.querySelector('#w-tbl').classList.toggle('blur',wBlur)};
  table();
}
function table(){
  const raw=wQ.trim(),q=plain(raw),qs=q.replace(/\s+/g,'');
  const list=deckWords(wDeck).filter(w=>!q||w.h.includes(raw)||plain(w.p).replace(/\s+/g,'').includes(qs)||plain(w.hv).includes(q)||plain(w.vi).includes(q));
  const el=main.querySelector('#w-tbl');
  el.innerHTML=list.length?`<table class="wtbl"><thead><tr><th></th><th>Chữ</th><th>Pinyin</th>${SET.hv?'<th>Hán Việt</th>':''}<th>Nghĩa</th><th></th></tr></thead><tbody>${list.map(w=>
    `<tr><td>${playBtn(w.h)}</td><td class="hz">${hzHTML(w)}</td><td class="pyc">${pyHTML(w.p)}</td>${SET.hv?`<td class="hvc">${w.hv}</td>`:''}<td class="vic">${esc(w.vi)}${wDeck==='ALL'?` <span class="lvtag">${w.lv==='CV'?'CV':w.lv}</span>`:''}</td><td><button class="zbtn sm" data-write="${esc(hanChars(w.h)[0])}">Viết</button></td></tr>`).join('')}</tbody></table>`
    :`<p class="muted">Không có từ nào khớp “${esc(raw)}”. Thử gõ pinyin không dấu (vd: xuexi) hoặc nghĩa tiếng Việt.</p>`;
  el.onclick=e=>{const v=e.target.closest('td.vic');if(v)v.classList.toggle('show');const w=e.target.closest('[data-write]');if(w){wChar=w.dataset.write;save('wchar',wChar);go('chuhan')}};
}

/* =========================================================== THẺ NHỚ (không lịch ôn — chỉ lướt theo nhóm) */
let fDeck=load('fdeck','HSK1'),fMode=load('fmode','hv'),fChunk=load('fchunk',1),fQueue=[],fFlip=false,fTotal=0,fKnown=0,fMiss=new Set(),fSig='',still=false;const fDone=load('fdone',{});
const CH=25;
function buildQueue(){
  const ws=deckWords(fDeck);const n=Math.ceil(ws.length/CH);if(fChunk>n)fChunk=1;
  const part=fChunk?ws.slice((fChunk-1)*CH,fChunk*CH):ws;
  fQueue=shuffle(part).map(w=>w.id);fTotal=fQueue.length;fKnown=0;fMiss=new Set();fFlip=false;fSig=fDeck+':'+fChunk;
}
function vCards(fresh){
  if(fresh||fSig!==fDeck+':'+fChunk||(!fQueue.length&&!still))buildQueue();
  const n=Math.ceil(deckWords(fDeck).length/CH);
  main.innerHTML=`<div class="view">
  ${head('Thẻ nhớ 卡片','Chọn bộ và nhóm 25 từ rồi lật thẻ. “Chưa nhớ” đưa thẻ quay lại sau vài thẻ, “Nhớ rồi” bỏ thẻ ra khỏi lượt. Hết thẻ là xong nhóm.')}
  <div class="fc-wrap"><div id="fc"></div>
    <aside class="side zcard">
      <label>Bộ thẻ<div class="seg" id="f-deck">${DECKS.map(d=>`<button aria-pressed="${d.id===fDeck}" data-d="${d.id}">${d.name}</button>`).join('')}</div></label>
      <label for="f-chunk">Nhóm<select id="f-chunk"><option value="0">Tất cả (${deckWords(fDeck).length} từ)</option>${Array.from({length:n},(_,i)=>`<option value="${i+1}" ${fChunk===i+1?'selected':''}>${fDone[fDeck+':'+(i+1)]?'✓ ':''}Nhóm ${i+1}: từ ${i*CH+1}–${Math.min((i+1)*CH,deckWords(fDeck).length)}</option>`).join('')}</select></label>
      <label>Kiểu thẻ<div class="seg" id="f-mode">${[['hv','Chữ → nghĩa'],['vh','Nghĩa → chữ'],['au','Nghe → nghĩa']].map(m=>`<button aria-pressed="${m[0]===fMode}" data-m="${m[0]}">${m[1]}</button>`).join('')}</div></label>
      ${CJK.keys}
    </aside>
  </div></div>`;
  main.querySelector('#f-deck').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;fDeck=b.dataset.d;fChunk=1;save('fdeck',fDeck);save('fchunk',1);vCards(true)};
  main.querySelector('#f-chunk').onchange=e=>{fChunk=+e.target.value;save('fchunk',fChunk);vCards(true)};
  main.querySelector('#f-mode').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;fMode=b.dataset.m;save('fmode',fMode);vCards(true)};
  card();
}
function card(){
  const el=main.querySelector('#fc');if(!el)return;
  if(!fQueue.length){
    const mi=fMiss.size,last=Math.ceil(deckWords(fDeck).length/CH),nx=fChunk&&fChunk<last;
    el.innerHTML=`<h2>Xong ${fChunk?'nhóm '+fChunk:'cả bộ'}</h2>${gradeBox(fTotal-mi,fTotal,mi?'Quên '+mi+' thẻ.':'Nhớ hết cả nhóm.',mi?'Làm lại nhóm này một lượt nữa, hoặc đổi kiểu thẻ để nhớ chắc hơn.':'Đổi sang kiểu nghe, hoặc học nhóm tiếp theo.')}<div class="row">${nx?`<button type="button" class="btn" id="f-next">Học nhóm ${fChunk+1}</button>`:''}<button type="button" class="btn${nx?' gh':''}" id="f-again">Làm lại nhóm này</button><button type="button" class="btn gh" data-go="luyentap">Sang luyện tập</button></div>`;
    el.querySelector('#f-again').onclick=()=>{buildQueue();card()};if(nx)el.querySelector('#f-next').onclick=()=>{fChunk++;save('fchunk',fChunk);vCards();scrollTo({top:0})};return
  }
  const w=BYID[fQueue[0]];const chars=hanChars(w.h),ss=syls(w.p);
  const bigHan=`<div class="face">${chars.length<=3?chars.map((c,i)=>`<div class="tzg"><span class="han ${SET.toneColor&&fFlip&&chars.length===ss.length?'t'+sylTone(ss[i]):''}">${c}</span></div>`).join(''):`<span class="han long">${esc(w.h)}</span>`}</div>`;
  let front;
  if(fMode==='hv')front=bigHan;
  else if(fMode==='vh')front=fFlip?bigHan:`<div class="front-vi">${esc(w.vi)}</div>`;
  else front=fFlip?bigHan:`<button class="play big" data-say="${esc(w.h)}" aria-label="Nghe lại">${BIGPLAY}</button><span class="muted">Nghe rồi nhớ lại nghĩa</span>`;
  el.innerHTML=`<div class="fc">
    <div class="progress"><span>Còn ${fQueue.length} thẻ · đã nhớ ${fKnown}/${fTotal}</span><span>${DECKS.find(d=>d.id===w.lv).name}</span></div>
    ${front}
    ${fFlip?`<div class="answer"><div class="zrow center"><span class="py">${pyHTML(w.p)}</span>${playBtn(w.h)}</div>${SET.hv?`<span class="hv">${w.hv}</span>`:''}<span class="vi">${esc(w.vi)}</span></div>
      <div class="fl-btns"><button type="button" class="btn gh no" data-g="1">Chưa nhớ <kbd>1</kbd></button><button type="button" class="btn yes" data-g="2">Nhớ rồi <kbd>2</kbd></button></div>`
    :`<button type="button" class="btn" id="f-flip">Lật thẻ <kbd>Space</kbd></button>`}
  </div>`;
  const fl=el.querySelector('#f-flip');if(fl)fl.onclick=flip;
  el.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>rate(+b.dataset.g));
  if(fMode==='au'&&!fFlip)speak(w.h);
}
function flip(){if(fFlip||!fQueue.length)return;fFlip=true;card();if(fMode!=='au')speak(BYID[fQueue[0]].h)}
function rate(g){const id=fQueue.shift();if(g===1){fMiss.add(id);fQueue.splice(Math.min(fQueue.length,4),0,id)}else fKnown++;fFlip=false;if(!fQueue.length&&fChunk){fDone[fDeck+':'+fChunk]=1;save('fdone',fDone)}card()}
document.addEventListener('keydown',e=>{
  if(!active()||cur!=='the'||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,dialog,#game'))return;
  if(e.code==='Space'){e.preventDefault();flip()}
  else if(fFlip&&(e.key==='1'||e.key==='2'))rate(+e.key);
  else if((e.key==='r'||e.key==='R')&&fQueue[0])speak(BYID[fQueue[0]].h);
});

/* =========================================================== CHỮ HÁN */
let wChar=load('wchar','我'),writer=null,wSet=load('wset','HSK1');
function charsOf(deck){const seen=new Set();deckWords(deck).forEach(w=>hanChars(w.h).forEach(c=>seen.add(c)));return [...seen]}
function cssVar(n){return getComputedStyle(sec).getPropertyValue(n).trim()||'#888'}
function vWrite(){
  const ky=CJK.keep(main,'#charpick');
  const list=charsOf(wSet);const words=WORDS.filter(w=>w.h.includes(wChar)).slice(0,6);
  main.innerHTML=`<div class="view">
  ${head('Chữ Hán &amp; bộ thủ 汉字','Chọn một chữ, xem thứ tự nét, rồi tự viết bằng chuột hoặc ngón tay. Nhận ra bộ thủ thì nhớ chữ nhanh hơn nhiều.')}
  <div class="write-wrap">
    <div class="writer-box">
      <div class="tzg" id="hw-target"></div>
      <div class="hw-status" id="hw-status"></div>
      <div class="row center"><button type="button" class="btn sm" id="hw-anim">Xem cách viết</button><button type="button" class="btn gh sm" id="hw-quiz">Tự viết</button><button type="button" class="btn gh sm" id="hw-out" aria-pressed="true" title="Ẩn hoặc hiện nét mờ bên dưới">Nét mờ</button>${playBtn(wChar)}</div>
    </div>
    <div class="pickside">
      <div class="seg" id="wr-set">${DECKS.map(d=>`<button aria-pressed="${d.id===wSet}" data-d="${d.id}">${d.name}</button>`).join('')}</div>
      <div class="charpick" id="charpick">${list.map(c=>`<button aria-pressed="${c===wChar}" data-c="${c}">${c}</button>`).join('')}</div>
      <div><span class="label">Từ có chữ ${wChar}</span><div class="exrow">${words.map(w=>`<button class="exbtn" data-say="${esc(w.h)}"><span class="han">${esc(w.h)}</span><span class="py">${w.p}</span><small>${esc(w.vi)}</small></button>`).join('')||'<span class="muted">—</span>'}</div></div>
    </div>
  </div>
  <h2>8 quy tắc thứ tự nét 笔顺</h2>
  <div class="rules">${STROKE_RULES.map((r,i)=>`<div><span class="n">${i+1}</span><span>${r[0]}</span><span class="han">${r[1]}</span></div>`).join('')}</div>
  <h2>40 bộ thủ hay gặp</h2><p class="muted">Bộ thủ thường gợi nghĩa: chữ có 氵 liên quan tới nước (洗 rửa, 游泳 bơi), chữ có 讠 liên quan tới lời nói (说, 请, 语).</p>
  <div class="rads">${RADICALS.map(r=>`<div class="rad"><span class="han${r[0].length>1?" two":""}">${r[0]}</span><span><b>${r[1]}</b><small>${r[2]}</small><span class="exs">${r[3]}</span></span></div>`).join('')}</div>
  </div>`;
  main.querySelector('#wr-set').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;wSet=b.dataset.d;save('wset',wSet);vWrite()};
  main.querySelector('#charpick').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;wChar=b.dataset.c;save('wchar',wChar);vWrite()};
  CJK.restore(main,'#charpick',ky);initWriter();
}
async function initWriter(){
  const box=main.querySelector('#hw-target'),st=main.querySelector('#hw-status'),me=wChar,btns=['#hw-anim','#hw-quiz','#hw-out'].map(s=>main.querySelector(s));
  if(!window.HanziWriter||!window.HWDATA){
    box.innerHTML=`<span class="han hw-static">${wChar}</span>`;st.textContent='Đang tải nét chữ…';btns.forEach(b=>b.disabled=true);
    await Promise.allSettled([loadOnce('data/hanzi-strokes.js'),loadOnce('https://cdn.jsdelivr.net/npm/hanzi-writer@3.7.2/dist/hanzi-writer.min.js')]);
    if(!box.isConnected||wChar!==me)return;
    if(window.HanziWriter){box.innerHTML='';btns.forEach(b=>b.disabled=false)}
  }
  const HWDATA=window.HWDATA||{};
  const size=Math.min(280,Math.round(box.clientWidth)||280);
  if(!window.HanziWriter){st.textContent='Không tải được bộ vẽ nét (cần mạng lần đầu). Vẫn xem được chữ mẫu.';return}
  const loader=(c,ok,fail)=>{if(HWDATA[c])ok(HWDATA[c]);else fetch('https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/'+encodeURIComponent(c)+'.json').then(r=>r.json()).then(ok).catch(()=>{fail&&fail();st.textContent='Chưa có dữ liệu nét cho chữ này.'})};
  let outline=true;
  writer=HanziWriter.create(box,wChar,{width:size,height:size,padding:14,showOutline:true,strokeAnimationSpeed:1,delayBetweenStrokes:180,
    strokeColor:cssVar('--ink'),outlineColor:cssVar('--line'),drawingColor:cssVar('--jade'),highlightColor:cssVar('--t2'),radicalColor:cssVar('--seal'),charDataLoader:loader});
  const d=HWDATA[wChar];st.textContent=d?`${d.strokes.length} nét${d.radStrokes&&d.radStrokes.length<d.strokes.length?' · phần màu đỏ là bộ thủ':''}`:'';
  main.querySelector('#hw-anim').onclick=()=>{try{writer.cancelQuiz()}catch(e){}writer.showCharacter();writer.animateCharacter();st.textContent='Đang vẽ theo thứ tự nét…'};
  main.querySelector('#hw-quiz').onclick=()=>{st.textContent='Viết từng nét theo đúng thứ tự. Sai 3 lần sẽ hiện gợi ý.';
    writer.quiz({showHintAfterMisses:3,onComplete:s=>{st.textContent=`Xong! Sai ${s.totalMistakes} lần.`}})};
  main.querySelector('#hw-out').onclick=e=>{outline=!outline;e.currentTarget.setAttribute('aria-pressed',outline);outline?writer.showOutline():writer.hideOutline()};
}

/* =========================================================== NGỮ PHÁP */
const GRAM_NEXT=[
 ['HSK3','把 — câu xử lý (把门关上)'],['HSK3','被 — câu bị động (我的手机被偷了)'],['HSK3','Bổ ngữ kết quả: 看完, 听懂, 找到, 做好'],['HSK3','Bổ ngữ xu hướng: 进来, 出去, 拿上来'],['HSK3','Bổ ngữ khả năng: 听得懂 / 听不懂, 来得及'],['HSK3','越来越 + tính từ (càng ngày càng)'],['HSK3','一…就… (vừa… là…)'],['HSK3','除了…以外，还/都…'],['HSK3','又…又… (vừa… vừa…)'],['HSK3','先…然后/再… (trước… rồi…)'],['HSK3','如果…就… (nếu… thì…)'],['HSK3','Lượng từ động lượng: 一次, 一遍, 一下'],['HSK3','So sánh: A 跟 B 一样, A 没有 B 那么…'],['HSK3','Câu tồn hiện: 桌子上放着一本书'],
 ['HSK4','连…都/也… (ngay cả… cũng…)'],['HSK4','不但…而且… (không những… mà còn…)'],['HSK4','只要…就… / 只有…才…'],['HSK4','即使…也… (cho dù… cũng…)'],['HSK4','既然…就… (đã… thì…)'],['HSK4','尽管…还是…'],['HSK4','Câu phản vấn: 难道…吗？'],['HSK4','Bổ ngữ thời lượng: 学了两年汉语'],['HSK4','对…来说 / 关于 / 由于']
];
function vGram(){
  main.innerHTML=`<div class="view">
  ${head('Ngữ pháp 语法',`${GRAMMAR.length} điểm có giải thích, ví dụ và ghi chú cho người Việt. Trật tự từ tiếng Trung khá giống tiếng Việt, trừ hai chỗ ngược: <b>định ngữ</b> và <b>trạng ngữ</b> đều đứng TRƯỚC.`)}
  <div class="zrow"><button type="button" class="btn" id="g-order">Luyện sắp xếp câu</button><button type="button" class="btn gh" id="g-fill">Điền chỗ trống, trộn mọi điểm</button></div>
  <div class="gram">${GRAMMAR.map((g,i)=>`<details ${i<1?'open':''}><summary><span class="n">${i+1}</span><h3>${g.t}</h3><span class="lv">HSK${g.lv}</span></summary><div class="body">
    <div class="formula">${esc(g.f)}</div><p>${esc(g.x)}</p>${gxF('zh',i,g)}
    ${gxE('zh',i,g).map(e=>`<div class="ex-line">${playBtn(e[0])}<div><div class="zh">${e[0]}</div><div class="pyl">${e[1]}</div><div class="vil">${e[2]}</div></div></div>`).join('')}
    ${g.vn?`<div class="vnnote"><b>Người Việt lưu ý:</b> ${g.vn}</div>`:''}
    ${FL.some(f=>f.g===i)?`<div class="zrow"><button type="button" class="btn sm" data-gfill="${i}">${icon('clipboard')}Làm ${FL.filter(f=>f.g===i).length} bài tập điểm này</button></div>`:''}
  </div></details>`).join('')}</div>
  <h2>Cần học tiếp ở HSK3–4</h2><p class="muted">Chưa có bài giảng trong web. Đây là danh sách để học theo giáo trình.</p>
  <div class="zcard"><ul class="todo">${GRAM_NEXT.map(g=>`<li><span class="lvtag">${g[0]}</span> · ${g[1].replace(/([一-鿿…]+)/g,'<span class="han">$1</span>')}</li>`).join('')}</ul></div>
  </div>`;
  main.querySelector('#g-order').onclick=()=>{go('luyentap');startQuiz('order')};
  main.querySelector('#g-fill').onclick=()=>{go('luyentap');startQuiz('fill')};
  main.querySelectorAll('[data-gfill]').forEach(b=>b.onclick=()=>{go('luyentap');startQuiz('fill',{g:+b.dataset.gfill})});
}

/* =========================================================== HỘI THOẠI */
let dIdx=load('didx',0),dPy=load('dpy',true),dVi=load('dvi',true),stopDialog=true;
function vDialog(){
  if(!DIALOGS[dIdx])dIdx=0;
  const d=DIALOGS[dIdx];const speakers=[...new Set(d.l.map(l=>l[0]))];
  main.innerHTML=`<div class="view">
  ${head('Hội thoại 对话','9 tình huống, từ chào hỏi, họp số liệu game đến đàm phán đơn hàng xuất nhập khẩu. Cách luyện: nghe cả bài, bật “Nói nhại” (có khoảng dừng để bạn đọc theo), rồi bỏ tick Pinyin và Nghĩa để tự đọc.')}
  <div class="dlg-list" id="d-list">${DIALOGS.map((x,i)=>`<button aria-pressed="${i===dIdx}" data-i="${i}"><b>${x.t}</b><small>${x.s}</small></button>`).join('')}</div>
  <div class="toolbar"><button type="button" class="btn" id="d-all">${icon('play')}Nghe cả bài</button><button type="button" class="btn gh" id="d-shadow">${icon('mic')}Nói nhại</button><button type="button" class="btn gh" id="d-stop">Dừng</button>
    <span class="zrow d-opt"><label class="check" for="d-py"><input id="d-py" type="checkbox" ${dPy?'checked':''}> Pinyin</label><label class="check" for="d-vi"><input id="d-vi" type="checkbox" ${dVi?'checked':''}> Nghĩa</label></span></div>
  <div class="lines ${dPy?'':'hide-py'} ${dVi?'':'hide-vi'}" id="d-lines">${d.l.map((l,i)=>`<div class="line ${speakers.indexOf(l[0])%2?'b':''}" data-li="${i}"><span class="who">${l[0]}</span><div><div class="zh">${l[1]}</div><div class="pyl">${l[2]}</div><div class="vil">${l[3]}</div></div>${playBtn(l[1])}</div>`).join('')}</div>
  </div>`;
  main.querySelector('#d-list').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;dIdx=+b.dataset.i;save('didx',dIdx);stopDialog=true;try{speechSynthesis.cancel()}catch(x){}vDialog()};
  main.querySelector('#d-py').onchange=e=>{dPy=e.target.checked;save('dpy',dPy);main.querySelector('#d-lines').classList.toggle('hide-py',!dPy)};
  main.querySelector('#d-vi').onchange=e=>{dVi=e.target.checked;save('dvi',dVi);main.querySelector('#d-lines').classList.toggle('hide-vi',!dVi)};
  main.querySelector('#d-all').onclick=()=>playDialog(false);
  main.querySelector('#d-shadow').onclick=()=>playDialog(true);
  main.querySelector('#d-stop').onclick=()=>{stopDialog=true;try{speechSynthesis.cancel()}catch(e){}hl(-1)};
}
function hl(i){main.querySelectorAll('.line').forEach(l=>l.classList.toggle('active',+l.dataset.li===i))}
async function playDialog(shadow){
  stopDialog=true;try{speechSynthesis.cancel()}catch(e){}
  await new Promise(r=>setTimeout(r,120));stopDialog=false;
  const d=DIALOGS[dIdx];
  for(let i=0;i<d.l.length;i++){
    if(stopDialog||cur!=='hoithoai'||!active())return;
    hl(i);const el=main.querySelector(`[data-li="${i}"]`);if(el)el.scrollIntoView({block:'nearest',behavior:'smooth'});
    const t0=Date.now();await speak(d.l[i][1]);
    if(stopDialog)return;
    await new Promise(r=>setTimeout(r,shadow?Math.max(1500,(Date.now()-t0)*1.2):350));
  }
  hl(-1);
}

/* =========================================================== LUYỆN TẬP */
const MODES=[
 ['mean','义','Chọn nghĩa','Nhìn chữ Hán, chọn nghĩa đúng'],
 ['han','字','Chọn chữ Hán','Nhìn nghĩa, chọn chữ đúng'],
 ['pinyin','拼','Chọn pinyin đúng','Nhìn chữ, chọn đúng thanh điệu'],
 ['listen','听','Nghe, chọn chữ','Nghe từ, chọn chữ Hán đúng'],
 ['tone','声','Nghe thanh điệu','Nghe 1 âm, đoán thanh 1–4'],
 ['tone2','调','Nghe cặp thanh','Nghe từ 2 âm, đoán tổ hợp thanh'],
 ['fill','填','Điền vào chỗ trống','Chọn từ đúng cho câu, theo từng điểm ngữ pháp'],
 ['order','序','Sắp xếp câu','Xếp từ thành câu đúng trật tự'],
 ['wrong','错','Ôn từ hay sai','Làm lại những từ từng chọn sai']
];
let qDeck=load('qdeck','HSK1'),qN=load('qn',10),Q=null;
const FL=typeof FILL!=='undefined'?FILL:[];
const QN=[[10,'10 câu'],[20,'20 câu'],[30,'30 câu'],[0,'Tất cả']];
const take=(a,n)=>pick(a,n||a.length);
function vPractice(){
  if(Q){quizView();return}
  const wrongN=Object.keys(WRONG).filter(id=>BYID[id]).length;
  main.innerHTML=`<div class="view">
  ${head('Luyện tập 练习',`Chọn số câu mỗi lượt rồi chọn dạng bài. Có ${FL.length} câu điền chỗ trống, ${ORDER.length} câu sắp xếp, còn các dạng từ vựng được tạo ngẫu nhiên từ ${WORDS.length} từ nên làm bao nhiêu lượt cũng không hết. Từ chọn sai được gom vào mục “Ôn từ hay sai”.`)}
  <div class="zrow"><span class="label">Số câu mỗi lượt</span><div class="seg" id="q-n">${QN.map(x=>`<button aria-pressed="${x[0]===qN}" data-n="${x[0]}">${x[1]}</button>`).join('')}</div></div>
  <div class="zrow"><span class="label">Lấy từ trong bộ</span><div class="seg" id="q-deck">${DECKS.map(d=>`<button aria-pressed="${d.id===qDeck}" data-d="${d.id}">${d.name}</button>`).join('')}</div></div>
  <div class="modes">${MODES.map(m=>`<button class="mode" data-mode="${m[0]}" ${m[0]==='wrong'&&!wrongN?'disabled':''}><span class="cell" data-l="zh">${m[1]}</span><b>${m[2]}</b><small>${m[3]}${m[0]==='wrong'?` · ${wrongN} từ`:''}</small></button>`).join('')}</div>
  <p class="muted">Các dạng nghe thanh điệu, điền chỗ trống và sắp xếp câu dùng toàn bộ kho bài, không theo bộ từ đã chọn. Muốn luyện riêng một điểm ngữ pháp: vào mục Ngữ pháp, bấm “Làm bài tập” dưới điểm đó.</p>
  </div>`;
  main.querySelector('#q-deck').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;qDeck=b.dataset.d;save('qdeck',qDeck);vPractice()};
  main.querySelector('#q-n').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;qN=+b.dataset.n;save('qn',qN);vPractice()};
  main.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{if(!b.disabled)startQuiz(b.dataset.mode)});
}
const POLY=new Set([...'还长得着了都为乐觉教便和种行重数发几那哪喂一不地的吧呢吗过么子儿个们上下']);
function pinyinDistract(p){
  const ss=syls(p);const out=new Set([p]);let guard=0;
  while(out.size<4&&guard++<80){
    const arr=ss.slice();const i=Math.random()*arr.length|0;const t=sylTone(arr[i]);
    const nt=1+(Math.random()*4|0);if(nt===t)continue;arr[i]=applyTone(sylBase(arr[i]),nt);
    out.add(arr.join(' '));
  }
  return [...out];
}
function startQuiz(mode,opt){
  opt=opt||{};const pool=deckWords(qDeck);let qs=[];
  const listenPrompt=(t,s)=>`<button class="play big" data-say="${esc(s)}" aria-label="Nghe lại">${BIGPLAY}</button><span class="muted">${t}</span>`;
  if(['mean','han','listen','pinyin','wrong'].includes(mode)){
    let src=mode==='wrong'?Object.keys(WRONG).map(id=>BYID[id]).filter(Boolean):pool;
    src=take(src,qN);
    qs=src.map((w,i)=>{
      const m=mode==='wrong'?['mean','han','listen','pinyin'][i%4]:mode;
      const base=mode==='wrong'?WORDS.filter(x=>x.lv===w.lv):pool;
      if(m==='pinyin'){return {m,w,prompt:`<span class="han">${esc(w.h)}</span><span class="muted">${esc(w.vi)}</span>`,opts:shuffle(pinyinDistract(w.p)).map(p=>({html:`<span class="py">${pyHTML(p)}</span>`,ok:p===w.p}))}}
      const key=m==='mean'?'vi':'h';
      const o=shuffle([w,...pick(base.filter(x=>x.id!==w.id&&x[key]!==w[key]),3)]);
      if(m==='mean')return {m,w,prompt:`<span class="han">${hzHTML(w)}</span>`,opts:o.map(x=>({html:esc(x.vi),ok:x.id===w.id}))};
      if(m==='han')return {m,w,prompt:`<span class="vi">${esc(w.vi)}</span>`,opts:o.map(x=>({html:`<span class="han">${esc(x.h)}</span>`,ok:x.id===w.id}))};
      return {m,w,prompt:listenPrompt('Bấm để nghe lại',w.h),say:w.h,auto:true,opts:o.map(x=>({html:`<span class="han">${esc(x.h)}</span>`,ok:x.id===w.id}))};
    });
  }
  if(mode==='tone'){
    const mono=WORDS.filter(w=>hanChars(w.h).length===1&&sylTone(w.p)&&!POLY.has(w.h));
    qs=take(mono,qN).map(w=>({m:'tone',w,prompt:listenPrompt('Âm này thanh mấy?',w.h),say:w.h,auto:true,
      opts:[1,2,3,4].map(t=>({html:`<span class="py t${t}">${applyTone(sylBase(w.p),t)}</span> <small class="muted">thanh ${t}</small>`,ok:t===sylTone(w.p)}))}));
  }
  if(mode==='tone2'){
    const two=WORDS.filter(w=>hanChars(w.h).length===2&&syls(w.p).length===2&&syls(w.p).every(s=>sylTone(s)));
    qs=take(two,qN).map(w=>{const key=syls(w.p).map(sylTone).join('-');const set=new Set([key]);
      while(set.size<4)set.add((1+(Math.random()*4|0))+'-'+(1+(Math.random()*4|0)));
      return {m:'tone2',w,prompt:listenPrompt('Hai âm này là thanh mấy + mấy?',w.h),say:w.h,auto:true,
        opts:shuffle([...set]).map(k=>({html:k.split('-').map(n=>`<span class="py t${n}">${n}</span>`).join(' + '),ok:k===key}))}});
  }
  if(mode==='order'){qs=take(ORDER,qN).map(o=>({m:'order',o,pool:shuffle(o.w.map(t=>({t}))),ans:[]}))}
  if(mode==='fill'){
    let src=opt.g!=null?FL.filter(f=>f.g===opt.g):FL;src=opt.g!=null?shuffle(src):take(src,qN);
    qs=src.map(f=>({m:'fill',f,prompt:`${opt.g!=null&&GRAMMAR[opt.g]?`<span class="label">${esc(GRAMMAR[opt.g].t)}</span>`:''}<span class="han" data-sent>${esc(f.q).replace('___','<span class="blank">　　</span>')}</span><span class="muted">${esc(f.vi)}</span>`,
      opts:shuffle(f.o.map((x,i)=>({html:`<span class="han">${esc(x)}</span>`,ok:i===f.a})))}));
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
      <div class="order-ans" id="o-ans">${q.ans.length?q.ans.map((k,j)=>`<button class="tok" data-rm="${j}">${q.pool[k].t}</button>`).join(''):'<span class="muted">Bấm từng từ bên dưới theo đúng thứ tự…</span>'}</div>
      <div class="order-pool">${q.pool.map((p,k)=>`<button class="tok" data-add="${k}" ${q.ans.includes(k)?'disabled':''}>${p.t}</button>`).join('')}</div>
      <div id="q-ex"></div>
      <div class="row end" id="o-btns"><button type="button" class="btn gh" id="o-clear">Xếp lại</button><button type="button" class="btn" id="o-check" ${q.ans.length===q.pool.length?'':'disabled'}>Kiểm tra</button></div>
    </div></div>`;
    main.querySelector('#q-quit').onclick=()=>{Q=null;vPractice()};
    main.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{q.ans.push(+b.dataset.add);quizView()});
    main.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{q.ans.splice(+b.dataset.rm,1);quizView()});
    main.querySelector('#o-clear').onclick=()=>{q.ans=[];quizView()};
    main.querySelector('#o-check').onclick=()=>{
      const got=q.ans.map(k=>q.pool[k].t).join(''),right=q.o.w.join('');const ok=got===right||(q.o.alt||[]).includes(got);
      const re=Q.re;Q.answered=true;if(!re){if(ok)Q.score++;else Q.wrong.push({h:right,vi:q.o.vi})}
      main.querySelector('#o-ans').classList.add(ok?'ok':'no');
      main.querySelector('#q-ex').innerHTML=CJK.exp(ok,`<p class="exp-w">${ok?'':'Đáp án: '}<span class="han">${right}</span>${playBtn(right)}</p>`);
      main.querySelectorAll('.tok,#o-clear,#o-check').forEach(b=>b.disabled=true);
      main.querySelector('#o-btns').hidden=true;const nx=main.querySelector('#q-next');nx.onclick=next;nx.focus({preventScroll:true});nx.scrollIntoView({block:'nearest'});if(!re)speak(right);
    };
    return;
  }
  main.innerHTML=`<div class="view"><div class="quiz">${top}
    <div class="qprompt">${q.prompt}</div>
    ${CJK.opts(q)}
    <div id="q-ex"></div></div></div>`;
  main.querySelector('#q-quit').onclick=()=>{Q=null;vPractice()};
  if(q.auto&&!Q.answered)setTimeout(()=>speak(q.say),150);
  main.querySelectorAll('.zopt').forEach(b=>b.onclick=()=>{
    const re=Q.re;if(Q.answered&&!re)return;Q.answered=true;Q.sel=+b.dataset.k;const o=q.opts[+b.dataset.k],w=q.w;
    main.querySelectorAll('.zopt').forEach((x,k)=>{x.disabled=true;if(q.opts[k].ok)x.classList.add('right')});
    if(q.m==='fill'){const f=q.f,full=f.q.replace('___',f.o[f.a]);if(!o.ok)b.classList.add('wrong');if(!re){if(o.ok)Q.score++;else Q.wrong.push({h:full,vi:f.vi})}
      main.querySelector('#q-ex').innerHTML=CJK.exp(o.ok,`<p class="exp-w"><span class="han">${esc(full)}</span>${playBtn(full)}</p><p class="py">${esc(f.py||'')}</p><p>${esc(f.why||'')}</p>`);
      const nx=main.querySelector('#q-next');nx.onclick=next;nx.focus({preventScroll:true});nx.scrollIntoView({block:'nearest'});if(!re)speak(full);return}
    if(!o.ok)b.classList.add('wrong');
    if(!re){if(!o.ok){Q.wrong.push({h:w.h,vi:w.vi});WRONG[w.id]=(WRONG[w.id]||0)+1}
      else if(WRONG[w.id]){WRONG[w.id]--;if(WRONG[w.id]<=0)delete WRONG[w.id]}
      if(o.ok)Q.score++;saveWrong()}
    main.querySelector('#q-ex').innerHTML=CJK.exp(o.ok,`<p class="exp-w"><span class="han">${hzHTML(w)}</span>${playBtn(w.h)}</p><p><span class="py">${pyHTML(w.p)}</span>${SET.hv?` <span class="hv">${w.hv}</span>`:''}</p><p>${esc(w.vi)}</p>`);
    const nx=main.querySelector('#q-next');nx.onclick=next;nx.focus({preventScroll:true});nx.scrollIntoView({block:'nearest'});
    if(!q.auto&&!re)speak(w.h);
  });
}
function next(){Q.i++;Q.answered=false;quizView();const r=main.getBoundingClientRect();if(r.top<0)scrollTo({top:0})}
function finish(){
  const n=Q.qs.length,s=Q.score,m=Q.mode;
  const msg=s===n?'Tuyệt đối! 太棒了！':s>=n*.8?'Rất tốt! 很好！':s>=n*.5?'Khá rồi, ôn thêm chút nữa. 加油！':'Cần ôn lại. 慢慢来，没关系。';
  main.innerHTML=CJK.result(Q,msg,w=>`<div>${playBtn(w.h)}<span><b class="han">${esc(w.h)}</b><small>${esc(w.vi||'')}</small></span></div>`);
  const op=Q.opt;main.querySelector('#q-again').onclick=()=>startQuiz(m,op);
  main.querySelector('#q-back').onclick=()=>{Q=null;vPractice()};
}

/* nếu lần trước đang ở tab tiếng Trung, script IELTS đã mở sẵn section → vẽ luôn */
window.__X.zh={
  words(deck,q){if(deck&&DECKS.some(d=>d.id===deck)){wDeck=deck;save('wdeck',deck)}wQ=q||'';go('tuvung')},
  cards(deck,n){if(deck){fDeck=deck;save('fdeck',deck);fChunk=n==null?1:n;save('fchunk',fChunk)}go('the')},
  quiz(mode,opt,deck){if(deck&&DECKS.some(d=>d.id===deck)){qDeck=deck;save('qdeck',deck)}Q=null;go('luyentap');startQuiz(mode,opt)},
  dialog(i){dIdx=i;save('didx',i);go('hoithoai')},write(c){wChar=c;save('wchar',c);go('chuhan')},
  grammar:GRAMMAR.map(g=>[g.t,g.f,g.x]),dialogs:DIALOGS.map(d=>[d.t,d.s]),decks:DECKS,modes:MODES,
  wrong:()=>Object.keys(WRONG).filter(id=>BYID[id]).length,card:()=>({deck:fDeck,n:fChunk,done:fDone}),
  set:SET,save:saveSet,voices:()=>VOICES,voice,speak,render:()=>{if(active()){still=true;render();still=false}},hello:'你好，我们开始学习吧。',opts:[["hv","Hiện âm Hán Việt"],["toneColor","Tô màu chữ Hán theo thanh điệu"]],min:0.5,max:1.1,
};
if(active())render();
document.addEventListener('themechange',()=>{if(active()&&/^(chuhan|kana|kanji|hangul)$/.test(cur))render()});
})();
