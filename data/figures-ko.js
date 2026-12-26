/* gx_ko.js */
/* ===== Tiếng Hàn · hình minh họa + ví dụ thêm cho 34 điểm ngữ pháp + lộ trình 12 tuần ===== */

GXT.ko[0]={t:'이에요/예요 · 아니에요 (là / không phải là)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Có 받침 → 이에요 · 이 아니에요</b><p><span class="ko">학생 → 학생<b>이에요</b></span></p><p><span class="ko">회사원 → 회사원<b>이에요</b></span></p><p><span class="ko">학생<b>이 아니에요</b></span> <span class="mini">không phải học sinh</span></p></div>
<div class="gf-col vio"><b>Không 받침 → 예요 · 가 아니에요</b><p><span class="ko">의사 → 의사<b>예요</b></span></p><p><span class="ko">개발자 → 개발자<b>예요</b></span></p><p><span class="ko">의사<b>가 아니에요</b></span> <span class="mini">không phải bác sĩ</span></p></div>
</div>`, cap:'Nhìn âm tiết cuối của danh từ: có phụ âm cuối (받침) → <b>이에요 / 이 아니에요</b>; không có → <b>예요 / 가 아니에요</b>.'}
], ex:[
 ['제 이름은 하이예요.','je ireumeun haiyeyo','Tên tôi là Hải.'],
 ['여기는 우리 회사 사무실이에요.','yeogineun uri hoesa samusirieyo','Đây là văn phòng công ty chúng tôi.'],
 ['이건 버그가 아니에요. 새 기능이에요.','igeon beogeuga anieyo. sae gineungieyo','Cái này không phải lỗi đâu. Là tính năng mới đấy.']
]};

GXT.ko[1]={t:'은/는 và 이/가 (chủ đề và chủ ngữ)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>은/는 · chủ đề</b><p>Điều đã biết, hoặc “còn… thì…”</p><p><span class="ko">저<b>는</b> 개발자예요.</span></p><p><span class="ko">커피<b>는</b> 좋아해요.</span> <span class="mini">(còn trà thì không)</span></p></div>
<div class="gf-col warn"><b>이/가 · chủ ngữ mới</b><p>Trả lời “ai? cái gì?”, đi với 있다, 아프다…</p><p><span class="ko">누<b>가</b> 왔어요? — 팀장님<b>이</b> 왔어요.</span></p><p><span class="ko">시간<b>이</b> 있어요.</span></p></div>
</div>`, cap:'<b>은/는</b> giới thiệu hoặc đối chiếu chủ đề; <b>이/가</b> đưa thông tin mới, trả lời câu hỏi “ai, cái gì”.'},
 {html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic"><span class="ko">책</span></span><b><span class="ko">책은 · 책이</span></b><small>có 받침 → 은 / 이</small></div>
<div class="gf-card vio"><span class="gf-ic"><span class="ko">차</span></span><b><span class="ko">차는 · 차가</span></b><small>không 받침 → 는 / 가</small></div>
<div class="gf-card warn"><span class="gf-ic"><span class="ko">저</span></span><b><span class="ko">저는 · 제가</span></b><small>đặc biệt: 저 + 가 → 제가</small></div>
</div>`, cap:'Chọn dạng theo 받침, như mọi trợ từ khác. Nhớ <b>제가</b>, không nói 저가.'}
], ex:[
 ['오늘은 날씨가 좋아요.','oneureun nalssiga joayo','Hôm nay thời tiết đẹp.'],
 ['저는 커피를 마셔요. 동생은 차를 마셔요.','jeoneun keopireul masyeoyo. dongsaengeun chareul masyeoyo','Tôi uống cà phê. Còn em tôi uống trà.'],
 ['어디가 아파요? — 머리가 아파요.','eodiga apayo? — meoriga apayo','Bạn đau ở đâu? — Tôi đau đầu.']
]};

GXT.ko[2]={t:'이/가 있어요 / 없어요 (có, ở / không có)', fig:[
 {html:`<div class="gf-flow">
<div class="gf-step ac"><span class="ko"><span class="gf-pill ac">사무실</span><span class="gf-pill warn">에</span> <span class="gf-pill ac">프린터</span><span class="gf-pill warn">가</span> <span class="gf-pill good">있어요</span></span></div>
<div class="gf-down">↓</div>
<div class="gf-step">Văn phòng <b>(ở)</b> · máy in <b>(chủ ngữ)</b> · <b>có</b> → “Trong văn phòng có máy in.”</div>
</div>`, cap:'Nơi chốn + <b>에</b>, vật tồn tại + <b>이/가</b>, <b>있어요/없어요</b> luôn ở cuối câu.'},
 {html:`<div class="gf-cols">
<div class="gf-col good"><b>있어요 · có / ở</b><p><span class="ko">시간이 있어요.</span> <span class="mini">có thời gian</span></p><p><span class="ko">집에 있어요.</span> <span class="mini">đang ở nhà</span></p></div>
<div class="gf-col bad"><b>없어요 · không có / không ở</b><p><span class="ko">돈이 없어요.</span> <span class="mini">không có tiền</span></p><p>✗ <span class="ko">안 있어요</span> → ✓ <span class="ko">없어요</span></p></div>
</div>`, cap:'Phủ định của 있다 là một từ riêng: <b>없다</b>.'}
], ex:[
 ['죄송해요, 지금 현금이 없어요.','joesonghaeyo, jigeum hyeongeumi eopseoyo','Xin lỗi, bây giờ tôi không có tiền mặt.'],
 ['민수 씨는 지금 자리에 없어요.','minsu ssineun jigeum jarie eopseoyo','Anh Minsu hiện không có ở chỗ ngồi.'],
 ['회의실에 프로젝터가 있어요?','hoeuisire peurojekteoga isseoyo?','Phòng họp có máy chiếu không?']
]};

GXT.ko[3]={t:'Hai hệ số đếm và lượng từ', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Thuần Hàn · 하나, 둘, 셋, 넷…</b><p><span class="ko">한 개 · 두 명 · 세 잔</span></p><p><span class="ko">네 시 · 스무 살</span></p><p><span class="mini">cái, người, cốc, giờ, tuổi, quyển, chai…</span></p></div>
<div class="gf-col vio"><b>Hán Hàn · 일, 이, 삼, 사…</b><p><span class="ko">삼십 분 · 오만 원</span></p><p><span class="ko">오 층 · 이천이십육 년</span></p><p><span class="mini">phút, won, tầng, năm, ngày, số điện thoại…</span></p></div>
</div>`, cap:'Lượng từ quyết định hệ số: giờ dùng thuần Hàn (<b>두 시</b>), phút dùng Hán Hàn (<b>삼십 분</b>).'},
 {html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">☕</span><b><span class="ko">커피</span></b><small>danh từ</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card vio"><span class="gf-ic"><span class="ko">두</span></span><b>số</b><small><span class="ko">둘</span> → <span class="ko">두</span> trước lượng từ</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card warn"><span class="gf-ic"><span class="ko">잔</span></span><b>lượng từ</b><small>cốc, ly</small></div>
</div>`, cap:'Trật tự “danh từ + số + lượng từ”: <b>커피 두 잔</b> = hai cốc cà phê.'}
], ex:[
 ['회의실은 오 층에 있어요.','hoeuisireun o cheunge isseoyo','Phòng họp ở tầng 5.'],
 ['우리 팀에는 개발자가 여섯 명 있어요.','uri timeneun gaebaljaga yeoseon myeong isseoyo','Nhóm chúng tôi có sáu lập trình viên.'],
 ['어제 샘플 세 개를 보냈어요.','eoje saempeul se gaereul bonaesseoyo','Hôm qua tôi đã gửi ba mẫu hàng.']
]};

GXT.ko[4]={t:'-아요/어요 (đuôi hiện tại lịch sự)', fig:[
 {html:`<div class="gf-flow">
<div class="gf-step">Bỏ <b>다</b>, nhìn nguyên âm cuối của gốc: <span class="ko">가다 → 가-</span>, <span class="ko">먹다 → 먹-</span></div>
<div class="gf-down">↓</div>
<div class="gf-step ac">Gốc có <b>ㅏ / ㅗ</b> → <b>아요</b> <span class="mini">· <span class="ko">앉아요, 가요, 봐요</span></span></div>
<div class="gf-down">↓</div>
<div class="gf-step vio">Nguyên âm khác → <b>어요</b> <span class="mini">· <span class="ko">먹어요, 마셔요, 배워요</span></span></div>
<div class="gf-down">↓</div>
<div class="gf-step warn">Đuôi <b>하다</b> → <b>해요</b> <span class="mini">· <span class="ko">일해요, 공부해요</span></span></div>
</div>`, cap:'Ba bước chia <b>-아요/어요</b>. Nguyên âm gặp nhau thì rút gọn: 보+아요 → 봐요, 마시+어요 → 마셔요.'}
], ex:[
 ['저는 게임 회사에서 일해요.','jeoneun geim hoesaeseo ilhaeyo','Tôi làm việc ở một công ty game.'],
 ['보통 지하철을 타요.','botong jihacheoreul tayo','Tôi thường đi tàu điện ngầm.'],
 ['매일 아침 이메일을 읽어요.','maeil achim imeireul ilgeoyo','Sáng nào tôi cũng đọc email.']
]};

GXT.ko[5]={t:'을/를 (tân ngữ)', fig:[
 {html:`<div class="gf-flow">
<div class="gf-step ac"><span class="ko"><span class="gf-pill ac">저</span><span class="gf-pill warn">는</span> <span class="gf-pill vio">이메일</span><span class="gf-pill warn">을</span> <span class="gf-pill good">보내요</span></span></div>
<div class="gf-down">↓</div>
<div class="gf-step">Hàn: Tôi – email – <b>gửi</b> · Việt: Tôi – <b>gửi</b> – email</div>
</div>`, cap:'Tân ngữ mang <b>을/를</b> đứng trước động từ; động từ luôn ở cuối câu.'},
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Có 받침 + 을</b><p><span class="ko">밥<b>을</b> · 책<b>을</b> · 이메일<b>을</b></span></p></div>
<div class="gf-col vio"><b>Không 받침 + 를</b><p><span class="ko">커피<b>를</b> · 서류<b>를</b> · 계약서<b>를</b></span></p></div>
</div>`, cap:'Chọn <b>을</b> hay <b>를</b> theo phụ âm cuối của danh từ.'}
], ex:[
 ['오후에 회의 자료를 만들어요.','ohue hoeui jaryoreul mandeureoyo','Buổi chiều tôi làm tài liệu cho cuộc họp.'],
 ['저는 한국 드라마를 자주 봐요.','jeoneun hanguk deuramareul jaju bwayo','Tôi hay xem phim truyền hình Hàn Quốc.'],
 ['어제 계약서를 받았어요.','eoje gyeyakseoreul badasseoyo','Hôm qua tôi đã nhận được hợp đồng.']
]};

GXT.ko[6]={t:'에 (nơi tồn tại · thời điểm · điểm đến)', fig:[
 {html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">📍</span><b><span class="ko">집에 있어요</span></b><small>nơi tồn tại · ở nhà</small></div>
<div class="gf-card vio"><span class="gf-ic">🚶</span><b><span class="ko">회사에 가요</span></b><small>điểm đến · đi đến công ty</small></div>
<div class="gf-card warn"><span class="gf-ic">⏰</span><b><span class="ko">아홉 시에</span></b><small>thời điểm · lúc 9 giờ</small></div>
</div>`, cap:'Ba việc của <b>에</b>: ở đâu (với 있다/없다), đi đến đâu (với 가다/오다), lúc nào.'},
 {html:`<div class="gf-cols">
<div class="gf-col good"><b>Có 에</b><p><span class="ko">세 시에 · 월요일에 · 주말에</span></p></div>
<div class="gf-col bad"><b>Không thêm 에</b><p><span class="ko">오늘 · 내일 · 어제 · 지금 · 매일</span></p><p><span class="mini">✗ 오늘에, ✗ 내일에</span></p></div>
</div>`, cap:'Mốc giờ, thứ, ngày lễ thì thêm <b>에</b>; các từ “hôm nay, mai, bây giờ” thì không.'}
], ex:[
 ['월요일에 회의가 있어요.','woryoire hoeuiga isseoyo','Thứ Hai có cuộc họp.'],
 ['다음 달에 서울에 가요.','daeum dare seoure gayo','Tháng sau tôi đi Seoul.'],
 ['제 노트북은 책상 위에 있어요.','je noteubugeun chaeksang wie isseoyo','Laptop của tôi ở trên bàn.']
]};

GXT.ko[7]={t:'에서 (nơi diễn ra hành động · từ đâu)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>에 · ở / đến</b><p>📍 <span class="ko">회사<b>에</b> 있어요</span></p><p>🚶 <span class="ko">회사<b>에</b> 가요</span></p></div>
<div class="gf-col vio"><b>에서 · làm gì ở đâu</b><p>💻 <span class="ko">회사<b>에서</b> 일해요</span></p><p>☕ <span class="ko">카페<b>에서</b> 만나요</span></p></div>
<div class="gf-col warn"><b>에서 · từ đâu</b><p>✈️ <span class="ko">하노이<b>에서</b> 왔어요</span></p><p>🚢 <span class="ko">부산항<b>에서</b> 출발해요</span></p></div>
</div>`, cap:'Cùng chữ “ở” trong tiếng Việt: tồn tại hoặc đi đến dùng <b>에</b>; hành động diễn ra hoặc điểm xuất phát dùng <b>에서</b>.'}
], ex:[
 ['점심은 회사 식당에서 먹어요.','jeomsimeun hoesa sikdangeseo meogeoyo','Bữa trưa tôi ăn ở căng-tin công ty.'],
 ['화물은 부산항에서 출발해요.','hwamureun busanhangeseo chulbalhaeyo','Hàng xuất phát từ cảng Busan.'],
 ['카페에서 친구를 만나요.','kapeeseo chingureul mannayo','Tôi gặp bạn ở quán cà phê.']
]};

GXT.ko[8]={t:'도 (cũng) · 만 (chỉ)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>도 = cũng</b><p><span class="ko">저는 → 저<b>도</b></span></p><p><span class="ko">커피를 → 커피<b>도</b></span></p><p><span class="ko">주말에 → 주말에<b>도</b></span></p></div>
<div class="gf-col vio"><b>만 = chỉ</b><p><span class="ko">물을 → 물<b>만</b></span></p><p><span class="ko">저는 → 저<b>만</b></span></p><p><span class="ko">한국어로 → 한국어로<b>만</b></span></p></div>
</div>`, cap:'<b>도/만</b> thay hẳn 은/는, 이/가, 을/를; còn với 에, (으)로… thì gắn phía sau.'}
], ex:[
 ['저도 회의에 가요.','jeodo hoeuie gayo','Tôi cũng đi họp.'],
 ['여기는 현금만 받아요.','yeogineun hyeongeumman badayo','Ở đây chỉ nhận tiền mặt.'],
 ['주말에도 서버를 확인해요.','jumaredo seobeoreul hwaginhaeyo','Cuối tuần tôi cũng kiểm tra máy chủ.']
]};

GXT.ko[9]={t:'하고 · 와/과 · (이)랑 (và, với)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>하고 · nói, trung tính</b><p><span class="ko">빵<b>하고</b> 우유</span></p><p><span class="ko">팀장님<b>하고</b> 같이</span></p></div>
<div class="gf-col vio"><b>와/과 · viết, trang trọng</b><p><span class="ko">친구<b>와</b></span> <span class="mini">không 받침</span></p><p><span class="ko">책<b>과</b></span> <span class="mini">có 받침</span></p></div>
<div class="gf-col warn"><b>(이)랑 · thân mật</b><p><span class="ko">친구<b>랑</b></span> <span class="mini">không 받침</span></p><p><span class="ko">동생<b>이랑</b></span> <span class="mini">có 받침</span></p></div>
</div>`, cap:'Ba cách nói “và, với” chỉ khác sắc thái. Riêng <b>와/과</b>: không 받침 → 와, có 받침 → 과.'}
], ex:[
 ['팀장님하고 같이 회의했어요.','timjangnimhago gachi hoeuihaesseoyo','Tôi đã họp cùng trưởng nhóm.'],
 ['인보이스와 패킹 리스트를 보냈어요.','inboiseuwa paeking riseuteureul bonaesseoyo','Tôi đã gửi hóa đơn và phiếu đóng gói.'],
 ['주말에 동생이랑 쇼핑했어요.','jumare dongsaengirang syopinghaesseoyo','Cuối tuần tôi đi mua sắm với em.']
]};

GXT.ko[10]={t:'-았/었어요 (quá khứ)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>ㅏ/ㅗ → 았어요</b><p><span class="ko">가다 → 갔어요</span></p><p><span class="ko">받다 → 받았어요</span></p><p><span class="ko">보다 → 봤어요</span></p></div>
<div class="gf-col vio"><b>Khác → 었어요</b><p><span class="ko">먹다 → 먹었어요</span></p><p><span class="ko">마시다 → 마셨어요</span></p><p><span class="ko">고치다 → 고쳤어요</span></p></div>
<div class="gf-col warn"><b>하다 → 했어요</b><p><span class="ko">일하다 → 일했어요</span></p><p><span class="ko">회의하다 → 회의했어요</span></p></div>
<div class="gf-col good"><b>Danh từ</b><p><span class="ko">학생이었어요</span> <span class="mini">có 받침</span></p><p><span class="ko">의사였어요</span> <span class="mini">không 받침</span></p></div>
</div>`, cap:'Cùng quy tắc nguyên âm như -아요/어요, chỉ thêm <b>ㅆ</b>: 았/었/했어요.'}
], ex:[
 ['어제 늦게까지 일했어요.','eoje neutgekkaji ilhaesseoyo','Hôm qua tôi làm việc đến khuya.'],
 ['버그를 벌써 고쳤어요.','beogeureul beolsseo gochyeosseoyo','Tôi đã sửa xong lỗi rồi.'],
 ['지난주에 샘플을 받았어요.','jinanjue saempeureul badasseoyo','Tuần trước tôi đã nhận được hàng mẫu.']
]};

GXT.ko[11]={t:'안 / -지 않아요 (không) · 못 / -지 못해요 (không thể)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col bad"><b>안 · không (không muốn, không phải)</b><p>🙅 <span class="ko"><b>안</b> 먹어요 = 먹<b>지 않아요</b></span></p><p><span class="ko">공부 <b>안</b> 해요</span> <span class="mini">(안 đứng ngay trước 하다)</span></p></div>
<div class="gf-col warn"><b>못 · không thể (muốn mà không được)</b><p>🚫 <span class="ko"><b>못</b> 가요 = 가<b>지 못해요</b></span></p><p><span class="ko">운동 <b>못</b> 해요</span></p></div>
<div class="gf-col vio"><b>Dạng phủ định riêng</b><p><span class="ko">있다 → 없다</span></p><p><span class="ko">알다 → 모르다</span></p><p><span class="ko">이다 → 아니다</span></p></div>
</div>`, cap:'Hỏi “có muốn không?”: không muốn → <b>안</b>; muốn mà không làm được → <b>못</b>.'}
], ex:[
 ['저는 술을 안 마셔요.','jeoneun sureul an masyeoyo','Tôi không uống rượu.'],
 ['주말에는 이메일을 확인하지 않아요.','jumareneun imeireul hwaginhaji anayo','Cuối tuần tôi không kiểm tra email.'],
 ['저는 매운 음식을 잘 못 먹어요.','jeoneun maeun eumsigeul jal mon meogeoyo','Tôi không ăn cay giỏi lắm.']
]};

GXT.ko[12]={t:'-고 싶어요 (muốn)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Tôi / bạn · -고 싶어요</b><p><span class="ko">커피를 마시<b>고 싶어요</b>.</span></p><p><span class="ko">뭐 하<b>고 싶어요</b>?</span></p></div>
<div class="gf-col vio"><b>Người khác · -고 싶어 해요</b><p><span class="ko">친구는 한국에 가<b>고 싶어 해요</b>.</span></p></div>
<div class="gf-col bad"><b>Không gắn vào danh từ</b><p>✗ <span class="ko">커피 싶어요</span></p><p>✓ <span class="ko">커피를 마시고 싶어요</span></p></div>
</div>`, cap:'<b>-고 싶어요</b> cho mình và người nghe; nói về người thứ ba dùng <b>-고 싶어 해요</b>.'}
], ex:[
 ['한국 게임 회사에서 일하고 싶어요.','hanguk geim hoesaeseo ilhago sipeoyo','Tôi muốn làm việc ở một công ty game Hàn Quốc.'],
 ['오늘은 일찍 퇴근하고 싶어요.','oneureun iljjik toegeunhago sipeoyo','Hôm nay tôi muốn tan làm sớm.'],
 ['친구는 한국어를 배우고 싶어 해요.','chinguneun hangugeoreul baeugo sipeo haeyo','Bạn tôi muốn học tiếng Hàn.']
]};

GXT.ko[13]={t:'-(으)세요 (hãy…, mời…) · -지 마세요', fig:[
 {html:`<div class="gf-flow">
<div class="gf-step ac">Gốc có <b>받침</b> → <b>으세요</b> <span class="mini">· <span class="ko">앉으세요, 읽으세요</span></span></div>
<div class="gf-down">↓</div>
<div class="gf-step vio">Không 받침 → <b>세요</b> <span class="mini">· <span class="ko">가세요, 기다리세요</span></span></div>
<div class="gf-down">↓</div>
<div class="gf-step warn">Gốc <b>ㄹ</b> → bỏ ㄹ + <b>세요</b> <span class="mini">· <span class="ko">만들다 → 만드세요</span></span></div>
<div class="gf-down">↓</div>
<div class="gf-step good">Từ đặc biệt <span class="mini">· <span class="ko">먹다 → 드세요, 자다 → 주무세요, 있다 → 계세요</span></span></div>
</div>`, cap:'Cách chia <b>-(으)세요</b> theo 받침 của gốc động từ.'},
 {html:`<div class="gf-cols">
<div class="gf-col good"><b>Hãy… · -(으)세요</b><p><span class="ko">들어오<b>세요</b>.</span> <span class="mini">Mời vào.</span></p></div>
<div class="gf-col bad"><b>Đừng… · -지 마세요</b><p><span class="ko">들어오<b>지 마세요</b>.</span> <span class="mini">Đừng vào.</span></p></div>
</div>`, cap:'“Đừng” là <b>-지 마세요</b>, không phải 안 -(으)세요.'}
], ex:[
 ['여기에 이름을 쓰세요.','yeogie ireumeul sseuseyo','Hãy viết tên vào đây.'],
 ['잠시만 기다리세요.','jamsiman gidariseyo','Xin chờ một chút.'],
 ['회의 중에는 전화하지 마세요.','hoeui jungeneun jeonhwahaji maseyo','Trong lúc họp xin đừng gọi điện.']
]};

GXT.ko[14]={t:'-(으)ㄹ 거예요 (sẽ / chắc là)', fig:[
 {html:`<div class="gf-row">
<div class="gf-card vio"><span class="gf-ic">⏪</span><b><span class="ko">어제 일했어요</span></b><small>quá khứ · -았/었어요</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card ac"><span class="gf-ic">⏺️</span><b><span class="ko">오늘 일해요</span></b><small>hiện tại · -아/어요</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card warn"><span class="gf-ic">⏩</span><b><span class="ko">내일 일할 거예요</span></b><small>tương lai · -(으)ㄹ 거예요</small></div>
</div>`, cap:'Ba thì cơ bản của cùng một động từ 일하다 (làm việc).'},
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Có 받침 + 을 거예요</b><p><span class="ko">먹을 거예요 · 읽을 거예요</span></p></div>
<div class="gf-col vio"><b>Không 받침 + ㄹ 거예요</b><p><span class="ko">갈 거예요 · 볼 거예요</span></p></div>
<div class="gf-col warn"><b>Gốc ㄹ + 거예요</b><p><span class="ko">살 거예요 · 만들 거예요</span></p></div>
</div>`, cap:'Nói về mình là <b>dự định</b>; nói về thời tiết, người khác là <b>phỏng đoán</b> “chắc là”.'}
], ex:[
 ['다음 주에 새 버전을 출시할 거예요.','daeum jue sae beojeoneul chulsihal geoyeyo','Tuần sau chúng tôi sẽ phát hành phiên bản mới.'],
 ['물건은 금요일쯤 올 거예요.','mulgeoneun geumyoiljjeum ol geoyeyo','Hàng chắc khoảng thứ Sáu sẽ tới.'],
 ['이번 주말에 한국어 시험을 볼 거예요.','ibeon jumare hangugeo siheomeul bol geoyeyo','Cuối tuần này tôi sẽ thi tiếng Hàn.']
]};

GXT.ko[15]={t:'부터 … 까지 · 에서 … 까지 (từ… đến…)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>⏰ Thời gian · 부터 … 까지</b><p><span class="ko">월요일<b>부터</b> 금요일<b>까지</b></span></p><p><span class="ko">아홉 시<b>부터</b> 여섯 시<b>까지</b></span></p></div>
<div class="gf-col vio"><b>📍 Nơi chốn · 에서 … 까지</b><p><span class="ko">하노이<b>에서</b> 서울<b>까지</b></span></p><p><span class="ko">집<b>에서</b> 회사<b>까지</b></span></p></div>
<div class="gf-col warn"><b>📅 까지 · hạn chót</b><p><span class="ko">내일<b>까지</b> 보내 주세요.</span></p><p><span class="mini">gửi trước (hạn) ngày mai</span></p></div>
</div>`, cap:'Cùng dịch là “từ”: thời gian dùng <b>부터</b>, địa điểm dùng <b>에서</b>.'}
], ex:[
 ['점심시간은 열두 시부터 한 시까지예요.','jeomsimsiganeun yeoldu sibuteo han sikkajiyeyo','Giờ nghỉ trưa từ 12 giờ đến 1 giờ.'],
 ['하노이에서 서울까지 비행기로 다섯 시간쯤 걸려요.','hanoieseo seoulkkaji bihaenggiro daseot siganjjeum geollyeoyo','Từ Hà Nội đến Seoul đi máy bay mất khoảng năm tiếng.'],
 ['이번 달 말까지 대금을 보내 주세요.','ibeon dal malkkaji daegeumeul bonae juseyo','Xin chuyển tiền hàng trước cuối tháng này.']
]};

GXT.ko[16]={t:'-고 (và, rồi)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Liệt kê · “và”</b><p><span class="ko">싸<b>고</b> 맛있어요.</span></p><p><span class="ko">가볍<b>고</b> 빨라요.</span></p></div>
<div class="gf-col vio"><b>Trình tự · “rồi”</b><p><span class="ko">메일을 보내<b>고</b> 퇴근해요.</span></p><p><span class="ko">밥을 먹<b>고</b> 잤어요.</span> <span class="mini">(quá khứ chỉ ở cuối)</span></p></div>
<div class="gf-col bad"><b>Hai danh từ → không dùng -고</b><p>✗ <span class="ko">빵고 우유</span></p><p>✓ <span class="ko">빵하고 우유</span></p></div>
</div>`, cap:'<b>-고</b> nối động từ, tính từ, mệnh đề; nối danh từ thì dùng 하고, 와/과.'}
], ex:[
 ['이 노트북은 가볍고 빨라요.','i noteubugeun gabyeopgo ppallayo','Cái laptop này nhẹ và nhanh.'],
 ['보고서를 쓰고 팀장님께 보냈어요.','bogoseoreul sseugo timjangnimkke bonaesseoyo','Tôi viết báo cáo rồi gửi cho trưởng nhóm.'],
 ['저는 개발자고 제 친구는 디자이너예요.','jeoneun gaebaljago je chinguneun dijaineoyeyo','Tôi là lập trình viên, còn bạn tôi là nhà thiết kế.']
]};

GXT.ko[17]={t:'-지만 (nhưng)', fig:[
 {html:`<div class="gf-flow">
<div class="gf-step ac"><span class="ko"><span class="gf-pill ac">한국어는</span> <span class="gf-pill vio">어렵</span><span class="gf-pill warn">지만</span> <span class="gf-pill good">재미있어요</span></span></div>
<div class="gf-down">↓</div>
<div class="gf-step">Tiếng Hàn khó <b>nhưng</b> thú vị — “nhưng” nằm ở <b>cuối vế 1</b></div>
<div class="gf-down">↓</div>
<div class="gf-step vio">Gắn thẳng vào gốc <span class="mini">· <span class="ko">비싸지만, 갔지만, 학생이지만</span></span></div>
</div>`, cap:'<b>-지만</b> gắn vào cuối vế thứ nhất; vế này chia quá khứ được (<b>갔지만</b>).'}
], ex:[
 ['월급은 적지만 일이 재미있어요.','wolgeubeun jeokjiman iri jaemiisseoyo','Lương thấp nhưng công việc thú vị.'],
 ['가격은 좋지만 납기가 너무 길어요.','gagyeogeun jochiman napgiga neomu gireoyo','Giá thì tốt nhưng thời gian giao hàng quá dài.'],
 ['테스트는 했지만 버그가 또 나왔어요.','teseuteuneun haetjiman beogeuga tto nawasseoyo','Đã test rồi nhưng lỗi lại xuất hiện.']
]};

GXT.ko[18]={t:'에게 / 한테 / 께 (cho, tới ai)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>에게 · viết, trang trọng</b><p>✉️ <span class="ko">고객<b>에게</b> 메일을 보내요.</span></p></div>
<div class="gf-col vio"><b>한테 · văn nói</b><p>📱 <span class="ko">친구<b>한테</b> 전화해요.</span></p></div>
<div class="gf-col warn"><b>께 · kính ngữ</b><p>🎁 <span class="ko">사장님<b>께</b> 드려요.</span></p></div>
<div class="gf-col bad"><b>Đồ vật, nơi chốn → 에</b><p>🏢 <span class="ko">회사<b>에</b> 전화해요.</span></p></div>
</div>`, cap:'Người nhận là <b>người</b> → 에게/한테/께; là công ty, nơi chốn → <b>에</b>.'}
], ex:[
 ['고객에게 견적서를 보냈어요.','gogaege gyeonjeokseoreul bonaesseoyo','Tôi đã gửi bảng báo giá cho khách hàng.'],
 ['이 문제는 선배한테 물어보세요.','i munjeneun seonbaehante mureoboseyo','Vấn đề này hãy hỏi anh chị đi trước.'],
 ['부모님께 매주 전화를 드려요.','bumonimkke maeju jeonhwareul deuryeoyo','Tuần nào tôi cũng gọi điện cho bố mẹ.']
]};

GXT.ko[19]={t:'-아/어 주세요 (làm ơn làm giúp)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>N + 주세요 · cho tôi (vật)</b><p>💧 <span class="ko">물 주세요.</span></p><p>🧾 <span class="ko">영수증 주세요.</span></p></div>
<div class="gf-col vio"><b>V-아/어 주세요 · làm giúp (việc)</b><p>✅ <span class="ko">확인해 주세요.</span></p><p>⏳ <span class="ko">기다려 주세요.</span></p></div>
<div class="gf-col bad"><b>Nhớ chia 아/어</b><p>✗ <span class="ko">말하 주세요</span></p><p>✓ <span class="ko">말해 주세요</span></p></div>
</div>`, cap:'Xin <b>vật</b>: danh từ + 주세요. Nhờ <b>làm việc</b>: động từ chia 아/어 + 주세요.'}
], ex:[
 ['파일을 다시 보내 주세요.','paireul dasi bonae juseyo','Xin gửi lại file giúp tôi.'],
 ['코드 리뷰 좀 해 주세요.','kodeu ribyu jom hae juseyo','Làm ơn review code giúp tôi.'],
 ['여기서 세워 주세요.','yeogiseo sewo juseyo','Cho tôi xuống ở đây (dừng xe ở đây).']
]};

GXT.ko[20]={t:'-(으)러 가다/오다 (đi để làm gì)', fig:[
 {html:`<div class="gf-flow">
<div class="gf-step ac"><span class="ko"><span class="gf-pill vio">점심</span> <span class="gf-pill ac">먹</span><span class="gf-pill warn">으러</span> <span class="gf-pill good">가요</span></span></div>
<div class="gf-down">↓</div>
<div class="gf-step">Việt: <b>Đi</b> ăn trưa — Hàn: ăn trưa <b>để</b> → <b>đi</b></div>
<div class="gf-down">↓</div>
<div class="gf-step vio">Có 받침 + <b>으러</b> · không 받침, gốc ㄹ + <b>러</b> <span class="mini">· <span class="ko">찾으러, 사러, 놀러</span></span></div>
</div>`, cap:'Mục đích đứng trước, động từ di chuyển (<b>가다, 오다, 다니다</b>) đứng cuối.'}
], ex:[
 ['은행에 돈을 찾으러 가요.','eunhaenge doneul chajeureo gayo','Tôi đến ngân hàng để rút tiền.'],
 ['커피 사러 편의점에 가요.','keopi sareo pyeonuijeome gayo','Tôi ra cửa hàng tiện lợi mua cà phê.'],
 ['내일 한국 바이어가 공장을 보러 와요.','naeil hanguk baieoga gongjangeul boreo wayo','Ngày mai bên mua Hàn Quốc đến xem nhà máy.']
]};

GXT.ko[21]={t:'-(으)ㄹ까요? (…nhé?) · -(으)ㅂ시다 (hãy cùng…)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>-(으)ㄹ까요? · …nhé?</b><p><span class="ko">같이 <b>갈까요</b>?</span> <span class="mini">rủ</span></p><p><span class="ko">제가 <b>도와줄까요</b>?</span> <span class="mini">đề nghị giúp</span></p><p><span class="ko">먹을까요 · 만들까요</span></p></div>
<div class="gf-col vio"><b>-(으)ㅂ시다 · hãy cùng…</b><p><span class="ko">같이 <b>갑시다</b>.</span></p><p><span class="ko">먹읍시다 · 만듭시다</span></p><p><span class="mini">hơi cứng, như hô hào</span></p></div>
<div class="gf-col warn"><b>Với sếp, người lớn</b><p>✓ <span class="ko">같이 갈까요?</span></p><p>✗ <span class="ko">같이 갑시다</span></p></div>
</div>`, cap:'Rủ người trên thì dùng <b>-(으)ㄹ까요?</b>; <b>-(으)ㅂ시다</b> để nói với người ngang hàng hoặc cả nhóm.'}
], ex:[
 ['회의를 세 시로 바꿀까요?','hoeuireul se siro bakkulkkayo?','Mình đổi cuộc họp sang 3 giờ nhé?'],
 ['제가 자료를 보내 드릴까요?','jega jaryoreul bonae deurilkkayo?','Tôi gửi tài liệu cho anh/chị nhé?'],
 ['시간이 늦었어요. 오늘은 여기까지 합시다.','sigani neujeosseoyo. oneureun yeogikkaji hapsida','Muộn rồi. Hôm nay dừng ở đây nhé.']
]};

GXT.ko[22]={t:'-고 있다 (đang)', fig:[
 {html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">💻</span><b><span class="ko">지금 코딩하고 있어요</span></b><small>ngay lúc nói</small></div>
<div class="gf-card vio"><span class="gf-ic">📚</span><b><span class="ko">요즘 배우고 있어요</span></b><small>giai đoạn dạo này</small></div>
<div class="gf-card warn"><span class="gf-ic">👴</span><b><span class="ko">신문을 읽고 계세요</span></b><small>kính ngữ: 고 계세요</small></div>
<div class="gf-card bad"><span class="gf-ic">✗</span><b><span class="ko">바쁘고 있어요</span></b><small>không dùng với tính từ</small></div>
</div>`, cap:'<b>-고 있어요</b> = đang làm; với người bề trên đổi thành <b>-고 계세요</b>.'}
], ex:[
 ['지금 버그를 고치고 있어요.','jigeum beogeureul gochigo isseoyo','Tôi đang sửa lỗi.'],
 ['팀장님은 지금 통화하고 계세요.','timjangnimeun jigeum tonghwahago gyeseyo','Trưởng nhóm đang nghe điện thoại.'],
 ['요즘 새 프로젝트를 준비하고 있어요.','yojeum sae peurojekteureul junbihago isseoyo','Dạo này tôi đang chuẩn bị dự án mới.']
]};

GXT.ko[23]={t:'보다 (더) · 제일 (so sánh hơn, nhất)', fig:[
 {html:`<div class="gf-flow">
<div class="gf-step ac"><span class="ko"><span class="gf-pill ac">이 노트북</span><span class="gf-pill warn">이</span> <span class="gf-pill vio">저 노트북</span><span class="gf-pill warn">보다</span> <span class="gf-pill">더</span> <span class="gf-pill good">가벼워요</span></span></div>
<div class="gf-down">↓</div>
<div class="gf-step">Laptop này <b>nhẹ hơn</b> laptop kia — <b>보다</b> gắn sau vật bị so sánh</div>
</div>`, cap:'A이/가 B<b>보다</b> (더) + tính từ: tính từ luôn đứng cuối câu.'},
 {html:`<div class="gf-row">
<div class="gf-card"><span class="gf-ic">🙂</span><b><span class="ko">좋아요</span></b><small>tốt</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card vio"><span class="gf-ic">😀</span><b><span class="ko">더 좋아요</span></b><small>tốt hơn</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card good"><span class="gf-ic">🏆</span><b><span class="ko">제일 좋아요</span></b><small>tốt nhất · trong số: 중에서</small></div>
</div>`, cap:'Thang so sánh: <b>더</b> (hơn), <b>제일 / 가장</b> (nhất).'}
], ex:[
 ['베트남이 한국보다 더워요.','beteunami hangukboda deowoyo','Việt Nam nóng hơn Hàn Quốc.'],
 ['이 공급업체가 가격이 제일 싸요.','i gonggeubeopchega gagyeogi jeil ssayo','Nhà cung cấp này có giá rẻ nhất.'],
 ['우리 팀에서 민수 씨가 제일 빨리 일해요.','uri timeseo minsu ssiga jeil ppalli ilhaeyo','Trong nhóm mình, anh Minsu làm việc nhanh nhất.']
]};

GXT.ko[24]={t:'-(으)ㄹ 수 있다/없다 (có thể / không thể)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col good"><b>-(으)ㄹ 수 있어요 · có thể</b><p><span class="ko">한국어를 <b>할 수 있어요</b>.</span></p><p><span class="ko">읽을 수 있어요 · 만들 수 있어요</span></p></div>
<div class="gf-col bad"><b>-(으)ㄹ 수 없어요 · không thể, không được</b><p><span class="ko">여기서 <b>주차할 수 없어요</b>.</span></p><p><span class="mini">không được đỗ xe ở đây</span></p></div>
</div>`, cap:'Viết cách thành ba từ: <b>할 · 수 · 있어요</b>. Có 받침 → 을 수, không 받침 / gốc ㄹ → ㄹ 수.'}
], ex:[
 ['내일까지 끝낼 수 있어요?','naeilkkaji kkeunnael su isseoyo?','Bạn có thể xong trước ngày mai không?'],
 ['죄송하지만 오늘은 회의에 갈 수 없어요.','joesonghajiman oneureun hoeuie gal su eopseoyo','Xin lỗi nhưng hôm nay tôi không thể đi họp.'],
 ['최소 주문 수량을 줄일 수 있어요?','choeso jumun suryangeul juril su isseoyo?','Có thể giảm số lượng đặt hàng tối thiểu (MOQ) không?']
]};

GXT.ko[25]={t:'-아서/어서 (vì… nên · rồi)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Lý do → kết quả</b><p>🌧️ <span class="ko">비가 와<b>서</b> 늦었어요.</span></p><p>🙇 <span class="ko">늦어<b>서</b> 죄송해요.</span></p></div>
<div class="gf-col vio"><b>Làm A rồi làm B (ở đó)</b><p>🏭 <span class="ko">공장에 가<b>서</b> 확인했어요.</span></p><p>🤝 <span class="ko">친구를 만나<b>서</b> 밥을 먹었어요.</span></p></div>
<div class="gf-col bad"><b>Không chia quá khứ trước 서</b><p>✗ <span class="ko">늦었어서</span> → ✓ <span class="ko">늦어서</span></p><p>✗ … <span class="ko">-아서 + -(으)세요</span></p></div>
</div>`, cap:'<b>-아서/어서</b>: lý do, hoặc hai việc nối liền. Thì quá khứ chỉ chia ở cuối câu.'}
], ex:[
 ['비가 많이 와서 조금 늦었어요.','biga mani waseo jogeum neujeosseoyo','Mưa to quá nên tôi đến hơi muộn.'],
 ['도와주셔서 감사합니다.','dowajusyeoseo gamsahamnida','Cảm ơn anh/chị đã giúp đỡ.'],
 ['공장에 가서 제품을 확인했어요.','gongjange gaseo jepumeul hwaginhaesseoyo','Tôi đến nhà máy rồi kiểm tra sản phẩm ở đó.']
]};

GXT.ko[26]={t:'-(으)니까 (vì… nên — dùng được với mệnh lệnh)', fig:[
 {html:`<div class="gf-flow">
<div class="gf-step">Vế sau là gì?</div>
<div class="gf-down">↓</div>
<div class="gf-step good">Mệnh lệnh, rủ rê (<b>-(으)세요, -(으)ㅂ시다, -(으)ㄹ까요</b>) → <b>-(으)니까</b> <span class="mini">· <span class="ko">비가 오니까 우산을 가져가세요.</span></span></div>
<div class="gf-down">↓</div>
<div class="gf-step warn">Xin lỗi, cảm ơn → <b>-아서/어서</b> <span class="mini">· <span class="ko">늦어서 죄송해요.</span></span></div>
<div class="gf-down">↓</div>
<div class="gf-step">Câu kể bình thường → dùng được cả hai</div>
</div>`, cap:'Chọn đuôi lý do bằng cách nhìn <b>vế sau</b> của câu.'}
], ex:[
 ['회의가 곧 있으니까 자료를 준비하세요.','hoeuiga got isseunikka jaryoreul junbihaseyo','Sắp có cuộc họp nên hãy chuẩn bị tài liệu.'],
 ['오늘은 늦었으니까 내일 다시 이야기해요.','oneureun neujeosseunikka naeil dasi iyagihaeyo','Hôm nay muộn rồi nên mai mình bàn tiếp nhé.'],
 ['이 가격은 너무 비싸니까 조금 깎아 주세요.','i gagyeogeun neomu bissanikka jogeum kkakka juseyo','Giá này đắt quá, bớt cho tôi một chút nhé.']
]};

GXT.ko[27]={t:'-아/어야 하다 (phải)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col warn"><b>Phải · -아/어야 해요 (돼요)</b><p><span class="ko">가<b>야 해요</b> · 먹<b>어야 해요</b></span></p><p><span class="ko">일하다 → 일<b>해야 해요</b></span></p></div>
<div class="gf-col good"><b>Không cần · -지 않아도 돼요</b><p><span class="ko">가<b>지 않아도 돼요</b></span></p><p><span class="ko"><b>안</b> 가<b>도 돼요</b></span></p></div>
<div class="gf-col bad"><b>Lỗi hay gặp</b><p>✗ <span class="ko">하야 해요</span></p><p>✓ <span class="ko">해야 해요</span></p></div>
</div>`, cap:'“Phải” đứng <b>sau</b> động từ: gốc chia 아/어 + <b>야 해요</b>.'}
], ex:[
 ['선적 전에 검사를 받아야 해요.','seonjeok jeone geomsareul badaya haeyo','Trước khi xếp hàng lên tàu phải qua kiểm định.'],
 ['이 버그는 오늘 고쳐야 돼요.','i beogeuneun oneul gochyeoya dwaeyo','Lỗi này phải sửa trong hôm nay.'],
 ['토요일에는 출근하지 않아도 돼요.','toyoireneun chulgeunhaji anado dwaeyo','Thứ Bảy không cần phải đi làm.']
]};

GXT.ko[28]={t:'-(으)면 (nếu, khi)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Có 받침 + 으면</b><p><span class="ko">있<b>으면</b> · 먹<b>으면</b></span></p></div>
<div class="gf-col vio"><b>Không 받침 + 면</b><p><span class="ko">가<b>면</b> · 바쁘<b>면</b></span></p></div>
<div class="gf-col warn"><b>Gốc ㄹ + 면</b><p><span class="ko">알<b>면</b> · 멀<b>면</b></span></p></div>
<div class="gf-col good"><b>Danh từ + (이)면</b><p><span class="ko">학생<b>이면</b> · 내일<b>이면</b></span></p></div>
</div>`, cap:'<b>-(으)면</b> gắn vào cuối vế điều kiện, chọn dạng theo 받침.'}
], ex:[
 ['질문이 있으면 언제든지 물어보세요.','jilmuni isseumyeon eonjedeunji mureoboseyo','Nếu có câu hỏi thì cứ hỏi bất cứ lúc nào.'],
 ['주문 수량이 많으면 할인해 드릴 수 있어요.','jumun suryangi maneumyeon harinhae deuril su isseoyo','Nếu đặt số lượng lớn, chúng tôi có thể giảm giá.'],
 ['오류가 나면 이 버튼을 누르세요.','oryuga namyeon i beoteuneul nureuseyo','Nếu có lỗi thì hãy bấm nút này.']
]};

GXT.ko[29]={t:'-아/어 보다 (thử · đã từng)', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>-아/어 보세요 · hãy thử</b><p>👕 <span class="ko">입어 보세요.</span></p><p>🍲 <span class="ko">먹어 보세요.</span></p></div>
<div class="gf-col vio"><b>-아/어 봤어요 · đã từng</b><p>✈️ <span class="ko">한국에 가 봤어요.</span></p><p>🎮 <span class="ko">이 게임을 해 봤어요.</span></p></div>
<div class="gf-col warn"><b>So sánh</b><p><span class="ko">가 봤어요</span> <span class="mini">đã từng đến (trải nghiệm)</span></p><p><span class="ko">갔어요</span> <span class="mini">đã đi (một lần cụ thể)</span></p></div>
</div>`, cap:'Động từ phụ <b>보다</b> đứng sau: thử làm, hoặc ở quá khứ là đã từng làm.'}
], ex:[
 ['이 앱을 한번 써 보세요.','i aebeul hanbeon sseo boseyo','Hãy dùng thử ứng dụng này xem.'],
 ['한국 회사에서 일해 봤어요?','hanguk hoesaeseo ilhae bwasseoyo?','Bạn đã từng làm việc ở công ty Hàn Quốc chưa?'],
 ['저는 김치를 직접 만들어 봤어요.','jeoneun gimchireul jikjeop mandeureo bwasseoyo','Tôi đã từng tự làm kim chi.']
]};

GXT.ko[30]={t:'-기 전에 (trước khi) · -(으)ㄴ 후에 (sau khi)', fig:[
 {html:`<div class="gf-row">
<div class="gf-card vio"><span class="gf-ic">📄</span><b><span class="ko">회의하기 전에</span></b><small>trước khi họp: xem tài liệu</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card ac"><span class="gf-ic">👥</span><b><span class="ko">회의</span></b><small>mốc: cuộc họp</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card warn"><span class="gf-ic">📝</span><b><span class="ko">회의한 후에</span></b><small>sau khi họp: viết biên bản</small></div>
</div>`, cap:'Động từ + <b>기 전에</b> / <b>(으)ㄴ 후에</b>; danh từ thì chỉ cần <b>N 전에 / N 후에</b> (회의 전에).'}
], ex:[
 ['퇴근하기 전에 컴퓨터를 꺼 주세요.','toegeunhagi jeone keompyuteoreul kkeo juseyo','Trước khi tan làm, xin hãy tắt máy tính.'],
 ['계약서에 서명한 후에 돈을 보낼 거예요.','gyeyakseoe seomyeonghan hue doneul bonael geoyeyo','Sau khi ký hợp đồng, chúng tôi sẽ chuyển tiền.'],
 ['점심 후에 같이 커피 마실까요?','jeomsim hue gachi keopi masilkkayo?','Ăn trưa xong mình cùng uống cà phê nhé?']
]};

GXT.ko[31]={t:'Định ngữ -(으)ㄴ / -는 / -(으)ㄹ', fig:[
 {html:`<div class="gf-row">
<div class="gf-card vio"><span class="gf-ic">⏪</span><b><span class="ko">어제 먹은 음식</span></b><small>-(으)ㄴ · món đã ăn hôm qua</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card ac"><span class="gf-ic">⏺️</span><b><span class="ko">지금 먹는 음식</span></b><small>-는 · món đang ăn</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card warn"><span class="gf-ic">⏩</span><b><span class="ko">내일 먹을 음식</span></b><small>-(으)ㄹ · món sẽ ăn ngày mai</small></div>
</div>`, cap:'Thì nằm ở đuôi định ngữ: <b>먹은</b> (đã), <b>먹는</b> (đang, thường), <b>먹을</b> (sẽ).'},
 {html:`<div class="gf-flow">
<div class="gf-step ac"><span class="ko"><span class="gf-pill vio">어제</span> <span class="gf-pill ac">만난</span> <span class="gf-pill good">사람</span></span></div>
<div class="gf-down">↓</div>
<div class="gf-step"><b>người</b> (mà) tôi gặp hôm qua — tiếng Việt đặt danh từ lên <b>đầu</b></div>
</div>`, cap:'Định ngữ tiếng Hàn đứng <b>trước</b> danh từ, ngược với tiếng Việt.'}
], ex:[
 ['이건 제가 만든 프로그램이에요.','igeon jega mandeun peurogeuraemieyo','Đây là chương trình do tôi làm.'],
 ['한국어를 할 수 있는 사람을 찾고 있어요.','hangugeoreul hal su inneun sarameul chatgo isseoyo','Chúng tôi đang tìm người nói được tiếng Hàn.'],
 ['다음 주에 보낼 물건이 많아요.','daeum jue bonael mulgeoni manayo','Tuần sau có nhiều hàng phải gửi.']
]};

GXT.ko[32]={t:'Kính ngữ -(으)시- · 께서 · động từ và danh từ kính ngữ', fig:[
 {html:`<div class="gf-flow">
<div class="gf-step vio">🎩 <b>합쇼체</b> · <span class="ko">감사합니다, 가십니까?</span> <span class="mini">phỏng vấn, họp, khách hàng</span></div>
<div class="gf-down">↓</div>
<div class="gf-step ac">🙂 <b>해요체</b> · <span class="ko">감사해요, 가세요?</span> <span class="mini">đồng nghiệp, người lạ</span></div>
<div class="gf-down">↓</div>
<div class="gf-step warn">👕 <b>반말</b> · <span class="ko">고마워, 가?</span> <span class="mini">bạn thân, người nhỏ tuổi hơn</span></div>
</div>`, cap:'Ba mức lịch sự từ cao xuống thấp. Ở chỗ làm, tối thiểu dùng <b>해요체</b>.'},
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Động từ kính ngữ</b><p><span class="ko">먹다 → 드시다</span></p><p><span class="ko">자다 → 주무시다</span></p><p><span class="ko">있다 → 계시다</span></p></div>
<div class="gf-col vio"><b>Danh từ kính ngữ</b><p><span class="ko">집 → 댁 · 이름 → 성함</span></p><p><span class="ko">나이 → 연세 · 말 → 말씀</span></p></div>
<div class="gf-col warn"><b>Trợ từ</b><p><span class="ko">이/가 → 께서</span></p><p><span class="ko">에게 → 께</span></p></div>
</div>`, cap:'Tôn trọng <b>người được nói tới</b>; không bao giờ dùng kính ngữ cho chính mình.'}
], ex:[
 ['사장님, 내일 몇 시에 출발하세요?','sajangnim, naeil myeot sie chulbalhaseyo?','Thưa giám đốc, ngày mai mấy giờ anh/chị khởi hành ạ?'],
 ['성함이 어떻게 되세요?','seonghami eotteoke doeseyo?','Xin hỏi quý danh của anh/chị là gì ạ?'],
 ['팀장님께서 이 보고서를 보셨어요.','timjangnimkkeseo i bogoseoreul bosyeosseoyo','Trưởng nhóm đã xem báo cáo này rồi.']
]};

GXT.ko[33]={t:'Bất quy tắc ㅂ · ㄷ · ㅡ · 르', fig:[
 {html:`<div class="gf-cols">
<div class="gf-col ac"><b>ㅂ → 우</b><p><span class="ko">덥다 → 더워요</span></p><p><span class="ko">쉽다 → 쉬워요</span></p><p><span class="mini">riêng 돕다 → 도와요</span></p></div>
<div class="gf-col vio"><b>ㄷ → ㄹ</b><p><span class="ko">듣다 → 들어요</span></p><p><span class="ko">걷다 → 걸어요</span></p></div>
<div class="gf-col warn"><b>rơi ㅡ</b><p><span class="ko">바쁘다 → 바빠요</span></p><p><span class="ko">쓰다 → 써요</span></p></div>
<div class="gf-col good"><b>르 → ㄹㄹ</b><p><span class="ko">모르다 → 몰라요</span></p><p><span class="ko">빠르다 → 빨라요</span></p></div>
</div>`, cap:'Bốn nhóm bất quy tắc hay gặp nhất ở TOPIK I.'},
 {html:`<div class="gf-flow">
<div class="gf-step">Đuôi phía sau bắt đầu bằng gì?</div>
<div class="gf-down">↓</div>
<div class="gf-step bad">Nguyên âm (<b>-아요, -(으)면, -(으)ㄴ</b>) → <b>biến đổi</b> <span class="mini">· <span class="ko">더워요, 들으면</span></span></div>
<div class="gf-down">↓</div>
<div class="gf-step good">Phụ âm (<b>-고, -지만</b>) → <b>giữ nguyên</b> <span class="mini">· <span class="ko">덥고, 듣지만</span></span></div>
</div>`, cap:'Gốc chỉ đổi khi gặp đuôi mở đầu bằng <b>nguyên âm</b>.'}
], ex:[
 ['이 일은 생각보다 어려워요.','i ireun saenggakboda eoryeowoyo','Việc này khó hơn tôi nghĩ.'],
 ['길을 몰라서 직원에게 물어봤어요.','gireul mollaseo jigwonege mureobwasseoyo','Không biết đường nên tôi đã hỏi nhân viên.'],
 ['요즘 일이 많아서 너무 바빠요.','yojeum iri manaseo neomu bappayo','Dạo này nhiều việc nên tôi bận lắm.']
]};

/* ===== Lộ trình 12 tuần: TOPIK I + tiếng Hàn công sở ===== */
GXP.ko=[
 {t:'Tuần 1 · Bảng chữ hangul', x:[
  ['Đọc mục “Cần học những gì” để biết có những phần nào, học theo thứ tự ra sao', ['v:tongquan|Cần học những gì']],
  ['Học 10 nguyên âm cơ bản: bấm nghe từng chữ, viết tay mỗi chữ 5 lần', ['v:hangul>Nguyên âm cơ bản (10)|Nguyên âm cơ bản']],
  ['Học 14 phụ âm cơ bản và 5 phụ âm căng, chú ý ba bộ ㄱ/ㅋ/ㄲ, ㄷ/ㅌ/ㄸ, ㅂ/ㅍ/ㅃ', ['v:hangul>Phụ âm cơ bản (14)|Phụ âm cơ bản', 'v:hangul>Phụ âm căng (5)|Phụ âm căng']],
  ['Học 11 nguyên âm ghép (ㅘ, ㅝ, ㅢ…)', ['v:hangul>Nguyên âm ghép (11)|Nguyên âm ghép']],
  ['Mỗi ngày 10 phút nhận mặt chữ, làm đến khi đúng trên 90%', ['b:hangul@#h-quiz|Luyện đọc chữ cái', 'q:jamo|Trắc nghiệm chữ cái']]
 ]},
 {t:'Tuần 2 · Âm tiết và phụ âm cuối 받침', x:[
  ['Tự ghép phụ âm + nguyên âm thành âm tiết (가, 노, 뷔…)', ['v:hangul>Tự ghép âm tiết|Tự ghép âm tiết']],
  ['Học 7 âm cuối 받침 đọc thành ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ', ['v:hangul>Phụ âm cuối 받침|Phụ âm cuối 받침']],
  ['Luyện đọc âm tiết, rồi nghe và chọn đúng âm tiết', ['b:hangul@#h-quiz2|Luyện đọc âm tiết', 'q:syl|Đọc âm tiết', 'q:sylListen|Nghe, chọn âm tiết']],
  ['Ôn lại những chữ cái còn hay nhầm', ['q:jamo|Ôn chữ cái']],
  ['Bài ngữ pháp đầu tiên: “là” với 이에요/예요, chọn theo 받침', ['g:0|Bài 이에요/예요', 'gf:0|Điền 이에요/예요']]
 ]},
 {t:'Tuần 3 · Biến âm và 50 từ đầu tiên', x:[
  ['Học quy tắc nối âm, căng âm, mũi hóa; đọc to từng ví dụ', ['v:phatam|Phát âm & biến âm']],
  ['Đọc kỹ các lỗi người Việt hay mắc và tự sửa giọng mình', ['v:phatam>Lỗi người Việt hay mắc|Lỗi người Việt hay mắc']],
  ['Học 50 từ TOPIK I đầu tiên: xem danh sách rồi lật thẻ', ['w:T1|Danh sách TOPIK I', 'c:T1|Thẻ TOPIK I']],
  ['Nghe từ rồi chọn đáp án để luyện tai', ['q:listen/T1|Nghe, chọn từ TOPIK I']],
  ['Ngữ pháp: chủ đề 은/는 và chủ ngữ 이/가', ['g:1|Bài 은/는 · 이/가', 'gf:1|Điền 은/는 · 이/가']]
 ]},
 {t:'Tuần 4 · Câu cơ bản và tự giới thiệu', x:[
  ['Học 있어요/없어요 (có, ở) và làm bài điền', ['g:2|Bài 있어요 / 없어요', 'gf:2|Điền 있어요 / 없어요']],
  ['Học hai hệ số đếm và lượng từ: đọc to giờ, giá tiền, số tầng', ['g:3|Bài số đếm', 'gf:3|Điền số và lượng từ']],
  ['Chia đuôi -아요/어요 và đánh dấu tân ngữ 을/를', ['g:4|Bài -아요/어요', 'g:5|Bài 을/를', 'gf:4|Điền -아요/어요']],
  ['Xếp câu theo trật tự Chủ ngữ – Tân ngữ – Động từ', ['gf:5|Điền 을/를', 'q:order|Sắp xếp câu']],
  ['Nghe hội thoại tự giới thiệu rồi nói nhại theo, thay tên và nghề của mình', ['dl:0|Hội thoại: Tự giới thiệu', 'b:hoithoai@#d-shadow|Nói nhại theo bài']]
 ]},
 {t:'Tuần 5 · Trợ từ nơi chốn và quán cà phê', x:[
  ['Phân biệt 에 (ở, đến, lúc) và 에서 (làm gì ở đâu, từ đâu)', ['g:6|Bài 에', 'g:7|Bài 에서', 'gf:7|Điền 에 · 에서']],
  ['Học 도 (cũng), 만 (chỉ) và làm bài điền', ['g:8|Bài 도 · 만', 'gf:8|Điền 도 · 만']],
  ['Học 하고, 와/과, (이)랑 (và, với)', ['g:9|Bài 하고 · 와/과 · (이)랑', 'gf:9|Điền 하고 · 와/과']],
  ['Nghe và nói nhại hội thoại gọi món ở quán cà phê', ['dl:1|Hội thoại: Quán cà phê']],
  ['Ôn từ TOPIK I: nhìn từ chọn nghĩa, mỗi ngày một lượt', ['q:mean/T1|Chọn nghĩa TOPIK I', 'c:T1|Thẻ TOPIK I']]
 ]},
 {t:'Tuần 6 · Quá khứ, phủ định, mong muốn', x:[
  ['Chia quá khứ -았/었어요; viết 5 câu kể hôm qua làm gì', ['g:10|Bài quá khứ -았/었어요', 'gf:10|Điền quá khứ']],
  ['Phân biệt 안 (không) và 못 (không thể)', ['g:11|Bài 안 · 못', 'gf:11|Điền 안 · 못']],
  ['Nói điều mình muốn với -고 싶어요', ['g:12|Bài -고 싶어요', 'gf:12|Điền -고 싶어요']],
  ['Nghe hội thoại mua sắm quần áo: hỏi cỡ, thử đồ, mặc cả', ['dl:2|Hội thoại: Mua sắm']],
  ['Nghe từ TOPIK I rồi chọn từ đúng', ['q:listen/T1|Nghe, chọn từ TOPIK I', 'q:word/T1|Nghĩa → từ TOPIK I']]
 ]},
 {t:'Tuần 7 · Đề nghị, kế hoạch, đi taxi', x:[
  ['Học lời mời, yêu cầu -(으)세요 và “đừng” -지 마세요', ['g:13|Bài -(으)세요 · -지 마세요', 'gf:13|Điền -(으)세요']],
  ['Nói kế hoạch tuần sau với -(으)ㄹ 거예요', ['g:14|Bài -(으)ㄹ 거예요', 'gf:14|Điền -(으)ㄹ 거예요']],
  ['Học “từ… đến…”: 부터~까지 và 에서~까지', ['g:15|Bài 부터 · 까지', 'gf:15|Điền 부터 · 에서 · 까지']],
  ['Nghe và nói nhại hội thoại đi taxi: nói điểm đến, xin dừng xe', ['dl:3|Hội thoại: Đi taxi', 'b:hoithoai@#d-shadow|Nói nhại theo bài']],
  ['Làm bài điền trợ từ, đuôi câu tổng hợp', ['q:fill|Điền vào chỗ trống']]
 ]},
 {t:'Tuần 8 · Nối câu và nhờ vả, ở nhà hàng', x:[
  ['Nối câu bằng -고 (và, rồi) và -지만 (nhưng)', ['g:16|Bài -고', 'g:17|Bài -지만', 'gf:16|Điền -고']],
  ['Học 에게/한테/께 (cho ai) và làm bài điền', ['g:18|Bài 에게 · 한테 · 께', 'gf:18|Điền 에게 · 한테 · 께']],
  ['Nhờ người khác giúp với -아/어 주세요', ['g:19|Bài -아/어 주세요', 'gf:19|Điền -아/어 주세요']],
  ['Nghe hội thoại ở nhà hàng: gọi món, xin thêm nước, tính tiền', ['dl:4|Hội thoại: Nhà hàng']],
  ['Ôn những từ hay sai trong các tuần trước', ['q:wrong|Ôn từ hay sai']]
 ]},
 {t:'Tuần 9 · Rủ rê, so sánh và từ vựng công sở', x:[
  ['Học -(으)러 가다 (đi để làm gì) và -(으)ㄹ까요 / -(으)ㅂ시다 (rủ rê)', ['g:20|Bài -(으)러 가다', 'g:21|Bài -(으)ㄹ까요 · -(으)ㅂ시다', 'gf:21|Điền -(으)ㄹ까요']],
  ['Học -고 있다 (đang) và so sánh 보다, 제일', ['g:22|Bài -고 있다', 'g:23|Bài 보다 · 제일', 'gf:23|Điền 보다 · 제일']],
  ['Học từ vựng công việc và IT: xem danh sách rồi lật thẻ', ['w:CV|Từ vựng Công việc & IT', 'c:CV|Thẻ Công việc & IT']],
  ['Đoán từ Hàn qua âm Hán Việt (회의 = hội nghị, 계약 = khế ước)', ['q:hanviet|Hán Việt → từ Hàn']],
  ['Chọn nghĩa từ công sở để nhớ lâu', ['q:mean/CV|Chọn nghĩa Công việc & IT']]
 ]},
 {t:'Tuần 10 · Khả năng, lý do, nghĩa vụ và phỏng vấn', x:[
  ['Học -(으)ㄹ 수 있다/없다 (có thể / không thể)', ['g:24|Bài -(으)ㄹ 수 있다', 'gf:24|Điền -(으)ㄹ 수 있다']],
  ['Phân biệt hai cách nói lý do -아서/어서 và -(으)니까', ['g:25|Bài -아서/어서', 'g:26|Bài -(으)니까', 'gf:26|Điền -아서 · -(으)니까']],
  ['Học -아/어야 하다 (phải) và làm bài điền', ['g:27|Bài -아/어야 하다', 'gf:27|Điền -아/어야 하다']],
  ['Nghe hội thoại phỏng vấn ở công ty game, tập trả lời bằng 합쇼체', ['dl:5|Hội thoại: Phỏng vấn', 'b:hoithoai@#d-shadow|Nói nhại theo bài']],
  ['Lật thẻ từ công sở theo chiều Nghĩa → Hàn', ['c:CV|Thẻ Công việc & IT']]
 ]},
 {t:'Tuần 11 · Điều kiện, trình tự, định ngữ, kính ngữ', x:[
  ['Học -(으)면 (nếu) và -아/어 보다 (thử, đã từng)', ['g:28|Bài -(으)면', 'g:29|Bài -아/어 보다', 'gf:28|Điền -(으)면']],
  ['Học trước khi / sau khi và định ngữ -(으)ㄴ/-는/-(으)ㄹ', ['g:30|Bài -기 전에 · -(으)ㄴ 후에', 'g:31|Bài định ngữ', 'gf:31|Điền định ngữ']],
  ['Học kính ngữ và ba mức lịch sự dùng ở công ty', ['g:32|Bài kính ngữ', 'gf:32|Điền kính ngữ']],
  ['Nghe hội thoại báo cáo với trưởng nhóm: bug, tiến độ, lịch phát hành', ['dl:6|Hội thoại: Báo cáo trưởng nhóm']],
  ['Học từ vựng xuất nhập khẩu (báo giá, L/C, chứng từ)', ['w:XNK|Từ vựng Xuất nhập khẩu', 'c:XNK|Thẻ Xuất nhập khẩu']]
 ]},
 {t:'Tuần 12 · Ôn tập và thi thử TOPIK I', x:[
  ['Học bất quy tắc ㅂ, ㄷ, ㅡ, 르 và làm bài điền', ['g:33|Bài bất quy tắc', 'gf:33|Điền bất quy tắc']],
  ['Nghe và nói nhại hội thoại đàm phán đơn hàng xuất nhập khẩu', ['dl:7|Hội thoại: Đàm phán XNK', 'b:hoithoai@#d-shadow|Nói nhại theo bài']],
  ['Thi thử từ vựng: chọn nghĩa và nghe trên toàn bộ từ, đặt mục tiêu 80%', ['q:mean/ALL|Thi thử chọn nghĩa', 'q:listen/ALL|Thi thử nghe']],
  ['Thi thử ngữ pháp: điền chỗ trống và sắp xếp câu', ['q:fill|Thi thử điền chỗ trống', 'q:order|Thi thử sắp xếp câu']],
  ['Làm lại những từ còn sai cho đến khi danh sách trống', ['q:wrong|Ôn từ hay sai']]
 ]}
];
