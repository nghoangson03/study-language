/* gx_jp.js */
/* ===== Tiếng Nhật · hình minh họa + ví dụ thêm cho ngữ pháp (GXT.jp) và lộ trình 12 tuần (GXP.jp) ===== */

GXT.jp[0]={t:'Câu danh từ: N1 は N2 です',
 fig:[
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Tiếng Nhật</b><p><span class="gf-pill ac ja">私</span><span class="gf-pill warn ja">は</span><span class="gf-pill vio ja">エンジニア</span><span class="gf-pill good ja">です</span></p><p><span class="mini">chủ đề → は → danh từ → です</span></p></div>
<div class="gf-col vio"><b>Tiếng Việt</b><p><span class="gf-pill ac">Tôi</span><span class="gf-pill good">là</span><span class="gf-pill vio">kỹ sư</span></p><p><span class="mini">“là” đứng giữa câu</span></p></div>
</div>`, cap:'<b>は</b> (đọc “wa”) đánh dấu chủ đề. <b>です</b> luôn nằm cuối câu, còn “là” của tiếng Việt nằm giữa.'},
  {html:`<div class="gf-cols">
<div class="gf-col good"><b>✅ Khẳng định</b><p><span class="ja">学生です。</span></p><p><span class="mini">là sinh viên</span></p></div>
<div class="gf-col bad"><b>❌ Phủ định</b><p><span class="ja">学生ではありません。</span></p><p><span class="ja">学生じゃありません。</span> <span class="mini">(khi nói)</span></p><p><span class="mini">không phải là sinh viên</span></p></div>
</div>`, cap:'Chỉ đổi phần đuôi: <b>です</b> → <b>ではありません</b>; nói chuyện hằng ngày dùng <b>じゃありません</b>.'}
 ],
 ex:[
  ['こちらは山田部長です。','こちらはやまだぶちょうです。','Đây là trưởng phòng Yamada.'],
  ['私はITエンジニアです。','わたしはアイティーエンジニアです。','Tôi là kỹ sư IT.'],
  ['リンさんは学生じゃありません。会社員です。','リンさんはがくせいじゃありません。かいしゃいんです。','Chị Linh không phải sinh viên. Chị ấy là nhân viên công ty.']
 ]};

GXT.jp[1]={t:'Câu hỏi với か',
 fig:[
  {html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🗣️</span><b class="ja">会社員です。</b><small>câu kể</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card warn"><span class="gf-ic ja">か</span><b class="ja">会社員ですか。</b><small>thêm か, giữ nguyên trật tự</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card good"><span class="gf-ic">💬</span><b class="ja">はい、そうです。</b><small class="ja">いいえ、違います。</small></div>
</div>`, cap:'Không đảo từ như tiếng Anh: chỉ thêm <b>か</b> vào cuối câu và lên giọng nhẹ.'},
  {html:`<div class="gf-cols">
<div class="gf-col warn"><b>Hỏi</b><p><span class="gf-pill ac ja">これ</span><span class="gf-pill ac ja">は</span><span class="gf-pill warn ja">何</span><span class="gf-pill ac ja">ですか</span></p><p><span class="mini">Cái này là cái gì?</span></p></div>
<div class="gf-col good"><b>Trả lời</b><p><span class="gf-pill ac ja">これ</span><span class="gf-pill ac ja">は</span><span class="gf-pill good ja">本</span><span class="gf-pill ac ja">です</span></p><p><span class="mini">Cái này là quyển sách.</span></p></div>
</div>`, cap:'Từ để hỏi (<b>何, 誰, どこ</b>) đứng đúng chỗ của thông tin trả lời.'}
 ],
 ex:[
  ['この資料は誰のですか。','このしりょうはだれのですか。','Tài liệu này là của ai?'],
  ['会議は何時からですか。','かいぎはなんじからですか。','Cuộc họp bắt đầu từ mấy giờ?'],
  ['お国はどちらですか。','おくにはどちらですか。','Anh/chị đến từ nước nào?']
 ]};

GXT.jp[2]={t:'の — sở hữu và bổ nghĩa',
 fig:[
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Tiếng Nhật</b><p><span class="gf-pill ac ja">私</span><span class="gf-pill warn ja">の</span><span class="gf-pill vio ja">本</span></p><p><span class="gf-pill ac ja">会社</span><span class="gf-pill warn ja">の</span><span class="gf-pill vio ja">パソコン</span></p></div>
<div class="gf-col vio"><b>Tiếng Việt</b><p><span class="gf-pill vio">sách</span><span class="gf-pill warn">của</span><span class="gf-pill ac">tôi</span></p><p><span class="gf-pill vio">máy tính</span><span class="gf-pill warn">của</span><span class="gf-pill ac">công ty</span></p></div>
</div>`, cap:'Cùng màu là cùng một từ: tiếng Nhật đặt từ bổ nghĩa <b>trước の</b>, tiếng Việt đặt sau. Dịch thì đọc từ phải sang trái.'}
 ],
 ex:[
  ['これは会社のパソコンです。','これはかいしゃのパソコンです。','Đây là máy tính của công ty.'],
  ['田中さんはABC社のエンジニアです。','たなかさんはエービーシーしゃのエンジニアです。','Anh Tanaka là kỹ sư của công ty ABC.'],
  ['その傘は私のです。','そのかさはわたしのです。','Cái ô đó là của tôi.']
 ]};

GXT.jp[3]={t:'も — cũng',
 fig:[
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Thay は・が・を</b><p><span class="ja">私<b>は</b>会社員です。</span></p><p><span class="ja">リンさん<b>も</b>会社員です。</span></p><p><span class="mini">chị Linh cũng là nhân viên</span></p></div>
<div class="gf-col vio"><b>Giữ に・へ・で, thêm も</b><p><span class="ja">東京<b>へ</b>行きます。</span></p><p><span class="ja">大阪<b>へも</b>行きます。</span></p><p><span class="mini">cũng đi cả Osaka</span></p></div>
<div class="gf-col bad"><b>Từ để hỏi + も + phủ định</b><p><span class="ja">何<b>も</b>食べません。</span></p><p><span class="ja">どこへ<b>も</b>行きません。</span></p><p><span class="mini">không … gì cả / không đi đâu cả</span></p></div>
</div>`, cap:'<b>も</b> chiếm chỗ của は・が・を; với に・へ・で thì đứng sau trợ từ. Không bao giờ nói <b>をも</b>, <b>がも</b>.'}
 ],
 ex:[
  ['ミンさんもエンジニアですか。','ミンさんもエンジニアですか。','Anh Minh cũng là kỹ sư à?'],
  ['私はお茶も飲みます。','わたしはおちゃものみます。','Tôi cũng uống trà.'],
  ['今朝は何も食べませんでした。','けさはなにもたべませんでした。','Sáng nay tôi không ăn gì cả.']
 ]};

GXT.jp[4]={t:'これ・それ・あれ / この・その・あの',
 fig:[
  {html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🙋</span><b class="ja">これ・この・ここ</b><small>gần người nói</small></div>
<div class="gf-card vio"><span class="gf-ic">🫵</span><b class="ja">それ・その・そこ</b><small>gần người nghe</small></div>
<div class="gf-card warn"><span class="gf-ic">👉</span><b class="ja">あれ・あの・あそこ</b><small>xa cả hai người</small></div>
<div class="gf-card good"><span class="gf-ic">❓</span><b class="ja">どれ・どの・どこ</b><small>dùng để hỏi</small></div>
</div>`, cap:'Bộ <b>こ・そ・あ・ど</b>: đầu từ cho biết khoảng cách, đuôi cho biết cách dùng (<b>れ</b> = vật, <b>の</b> + danh từ, <b>ここ・そこ・あそこ</b> = nơi chốn).'},
  {html:`<div class="gf-cols">
<div class="gf-col good"><b>Đứng một mình: これ</b><p><span class="gf-pill ac ja">これ</span><span class="gf-pill warn ja">は</span><span class="gf-pill vio ja">本です</span></p><p><span class="mini">Cái này là sách.</span></p></div>
<div class="gf-col vio"><b>Đi kèm danh từ: この + N</b><p><span class="gf-pill ac ja">この本</span><span class="gf-pill warn ja">は</span><span class="gf-pill vio ja">私のです</span></p><p><span class="mini">❌ この は… (thiếu danh từ)</span></p></div>
</div>`, cap:'<b>この・その・あの</b> không đứng một mình, luôn cần danh từ ngay sau.'}
 ],
 ex:[
  ['あの人は誰ですか。','あのひとはだれですか。','Người kia là ai vậy?'],
  ['ここは会議室です。','ここはかいぎしつです。','Đây là phòng họp.'],
  ['その資料は田中さんのです。','そのしりょうはたなかさんのです。','Tài liệu đó là của anh Tanaka.']
 ]};

GXT.jp[5]={t:'Trật tự S – O – V: động từ luôn đứng cuối',
 fig:[
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Tiếng Nhật: S – O – V</b><p><span class="gf-pill ac ja">私は</span><span class="gf-pill warn ja">会社で</span><span class="gf-pill vio ja">メールを</span><span class="gf-pill good ja">書きます</span></p></div>
<div class="gf-col vio"><b>Tiếng Việt: S – V – O</b><p><span class="gf-pill ac">Tôi</span><span class="gf-pill good">viết</span><span class="gf-pill vio">email</span><span class="gf-pill warn">ở công ty</span></p></div>
</div>`, cap:'Cùng màu là cùng một ý. Động từ (<b>書きます</b>) nằm cuối; mỗi cụm mang trợ từ riêng (<b>は, で, を</b>) để biết vai trò.'},
  {html:`<div class="gf-cols">
<div class="gf-col good"><b>✅ Đổi chỗ cụm được</b><p><span class="ja">会社で私はメールを書きます。</span></p><p><span class="mini">trợ từ giữ vai trò, động từ vẫn ở cuối</span></p></div>
<div class="gf-col bad"><b>❌ Động từ không ở cuối</b><p><span class="ja">私は書きますメールを。</span></p><p><span class="mini">bắt chước tiếng Việt, sai</span></p></div>
</div>`, cap:'Mẹo: nói hết người, nơi, vật trước, hành động để dành nói sau cùng.'}
 ],
 ex:[
  ['私は毎日日本語を勉強します。','わたしはまいにちにほんごをべんきょうします。','Ngày nào tôi cũng học tiếng Nhật.'],
  ['山田さんは報告書を書きます。','やまださんはほうこくしょをかきます。','Anh Yamada viết báo cáo.'],
  ['会社でアプリを作ります。','かいしゃでアプリをつくります。','Tôi làm ứng dụng ở công ty.']
 ]};

GXT.jp[6]={t:'Động từ thể ます',
 fig:[
  {html:`<div class="gf-flow">
<div class="gf-step">Thể từ điển: <span class="ja"><b>食べる</b></span> <span class="mini">(ăn, dạng thường)</span></div>
<div class="gf-down">↓</div>
<div class="gf-step good"><span class="ja"><b>食べます</b></span> · ăn / sẽ ăn</div>
<div class="gf-down">↓</div>
<div class="gf-step bad"><span class="ja"><b>食べません</b></span> · không ăn</div>
<div class="gf-down">↓</div>
<div class="gf-step ac"><span class="ja"><b>食べました</b></span> · đã ăn</div>
<div class="gf-down">↓</div>
<div class="gf-step warn"><span class="ja"><b>食べませんでした</b></span> · đã không ăn</div>
</div>`, cap:'Bốn đuôi lịch sự: <b>ます</b> → <b>ません</b> → <b>ました</b> → <b>ませんでした</b>. Phần đầu động từ giữ nguyên.'},
  {html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic ja">書</span><b>Nhóm 1</b><small class="ja">書く → 書きます</small><small>âm cuối hàng う → hàng い</small></div>
<div class="gf-card vio"><span class="gf-ic ja">食</span><b>Nhóm 2</b><small class="ja">食べる → 食べます</small><small>bỏ る</small></div>
<div class="gf-card warn"><span class="gf-ic ja">来</span><b>Nhóm 3</b><small class="ja">する → します</small><small class="ja">来る → 来ます</small></div>
</div>`, cap:'Từ thể từ điển sang thể ます theo ba nhóm động từ. Nhóm 3 chỉ có <b>する</b> và <b>来る</b> (きます).'}
 ],
 ex:[
  ['明日、東京へ行きます。','あした、とうきょうへいきます。','Ngày mai tôi đi Tokyo.'],
  ['今日は残業しません。','きょうはざんぎょうしません。','Hôm nay tôi không làm thêm giờ.'],
  ['先週、契約書を送りました。','せんしゅう、けいやくしょをおくりました。','Tuần trước tôi đã gửi hợp đồng.']
 ]};

GXT.jp[7]={t:'に (thời điểm, đích) · へ (hướng)',
 fig:[
  {html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🕖</span><b class="ja">7時に・月曜日に</b><small>mốc giờ, ngày, thứ cụ thể + に</small></div>
<div class="gf-card vio"><span class="gf-ic">➡️</span><b class="ja">日本へ・日本に 行きます</b><small>hướng hoặc đích đến</small></div>
<div class="gf-card bad"><span class="gf-ic">🚫</span><b class="ja">今日・明日・毎日</b><small>thời gian tương đối: không thêm に</small></div>
</div>`, cap:'<b>に</b> gắn vào mốc thời gian có số, ngày, thứ. <b>へ</b> (đọc “e”) chỉ hướng; với 行く・来る・帰る dùng に cũng được.'},
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Tiếng Nhật</b><p><span class="gf-pill ac ja">三時に</span><span class="gf-pill vio ja">会議室へ</span><span class="gf-pill good ja">行きます</span></p></div>
<div class="gf-col vio"><b>Tiếng Việt</b><p><span class="gf-pill ac">3 giờ</span><span class="gf-pill good">tôi đến</span><span class="gf-pill vio">phòng họp</span></p></div>
</div>`, cap:'Thời gian thường đứng đầu, nơi đến + <b>へ</b> đứng ngay trước động từ.'}
 ],
 ex:[
  ['三時に会議室へ行きます。','さんじにかいぎしつへいきます。','3 giờ tôi đến phòng họp.'],
  ['金曜日に国へ帰ります。','きんようびにくにへかえります。','Thứ sáu tôi về nước.'],
  ['明日、取引先へ行きます。','あした、とりひきさきへいきます。','Ngày mai tôi đến chỗ đối tác.']
 ]};

GXT.jp[8]={t:'で — nơi diễn ra hành động, phương tiện',
 fig:[
  {html:`<div class="gf-row">
<div class="gf-card vio"><span class="gf-ic">📍</span><b class="ja">会社に います</b><small><b>に</b>: nơi tồn tại</small></div>
<div class="gf-card ac"><span class="gf-ic">🏃</span><b class="ja">会社で 働きます</b><small><b>で</b>: nơi hành động</small></div>
<div class="gf-card warn"><span class="gf-ic">➡️</span><b class="ja">会社へ 行きます</b><small><b>へ</b>: hướng đi tới</small></div>
</div>`, cap:'Cùng chữ 会社, đổi trợ từ là đổi nghĩa: <b>ở đó</b> (に), <b>làm gì ở đó</b> (で), <b>đi về phía đó</b> (へ).'},
  {html:`<div class="gf-row">
<div class="gf-card good"><span class="gf-ic">🚆</span><b class="ja">電車で</b><small>bằng tàu điện</small></div>
<div class="gf-card good"><span class="gf-ic">✉️</span><b class="ja">メールで</b><small>bằng email</small></div>
<div class="gf-card good"><span class="gf-ic">🗣️</span><b class="ja">日本語で</b><small>bằng tiếng Nhật</small></div>
</div>`, cap:'<b>で</b> còn có nghĩa “bằng”: phương tiện, công cụ, ngôn ngữ.'}
 ],
 ex:[
  ['メールで連絡します。','メールでれんらくします。','Tôi sẽ liên lạc bằng email.'],
  ['報告書は日本語で書きます。','ほうこくしょはにほんごでかきます。','Báo cáo thì tôi viết bằng tiếng Nhật.'],
  ['会議室で打ち合わせをします。','かいぎしつでうちあわせをします。','Chúng tôi họp bàn ở phòng họp.']
 ]};

GXT.jp[9]={t:'と — với, và',
 fig:[
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>🤝 と = cùng với</b><p><span class="gf-pill ac ja">同僚と</span><span class="gf-pill vio ja">昼ご飯を</span><span class="gf-pill good ja">食べます</span></p><p><span class="mini">ăn trưa với đồng nghiệp</span></p></div>
<div class="gf-col vio"><b>➕ と = và (nối danh từ)</b><p><span class="gf-pill vio ja">請求書</span><span class="gf-pill warn ja">と</span><span class="gf-pill vio ja">契約書</span></p><p><span class="mini">hóa đơn và hợp đồng</span></p></div>
<div class="gf-col warn"><b>⚠️ Tính từ, câu: không dùng と</b><p>rẻ và tiện → <span class="ja">安くて便利です</span></p><p><span class="mini">(nối bằng thể て)</span></p></div>
</div>`, cap:'<b>と</b> chỉ nối <b>danh từ</b> hoặc chỉ người cùng làm. Nối tính từ, nối câu dùng cách khác (học ở thể て).'}
 ],
 ex:[
  ['同僚と昼ご飯を食べます。','どうりょうとひるごはんをたべます。','Tôi ăn trưa với đồng nghiệp.'],
  ['請求書と契約書を送ります。','せいきゅうしょとけいやくしょをおくります。','Tôi gửi hóa đơn và hợp đồng.'],
  ['部長と大阪へ行きました。','ぶちょうとおおさかへいきました。','Tôi đã đi Osaka cùng trưởng phòng.']
 ]};

GXT.jp[10]={t:'から … まで — từ … đến',
 fig:[
  {html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🕘</span><b class="ja">9時から</b><small>từ 9 giờ</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card good"><span class="gf-ic">🕔</span><b class="ja">5時まで</b><small>đến 5 giờ</small></div>
</div>`, cap:'Thời gian: <b>から</b> đặt sau điểm bắt đầu, <b>まで</b> đặt sau điểm kết thúc.'},
  {html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🇻🇳</span><b class="ja">ハノイから</b><small>từ Hà Nội</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card good"><span class="gf-ic">🗼</span><b class="ja">東京まで</b><small>đến Tokyo</small></div>
</div>`, cap:'Địa điểm cũng vậy. Khác tiếng Việt: “từ”, “đến” đứng <b>sau</b> mốc chứ không đứng trước.'}
 ],
 ex:[
  ['会議は十時から十一時までです。','かいぎはじゅうじからじゅういちじまでです。','Cuộc họp từ 10 giờ đến 11 giờ.'],
  ['ハノイから東京まで飛行機で六時間ぐらいです。','ハノイからとうきょうまでひこうきでろくじかんぐらいです。','Từ Hà Nội đến Tokyo đi máy bay mất khoảng sáu tiếng.'],
  ['月曜日から金曜日まで働きます。','げつようびからきんようびまではたらきます。','Tôi làm việc từ thứ hai đến thứ sáu.']
 ]};

GXT.jp[11]={t:'Tính từ い và tính từ な',
 fig:[
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Tính từ い · 高い</b><p><span class="ja">高いパソコン</span> <span class="mini">(+ N)</span></p><p><span class="ja">高<b>くない</b>です</span> <span class="mini">(phủ định)</span></p><p><span class="ja">高<b>かった</b>です</span> <span class="mini">(quá khứ)</span></p></div>
<div class="gf-col vio"><b>Tính từ な · 便利</b><p><span class="ja">便利<b>な</b>ツール</span> <span class="mini">(+ N)</span></p><p><span class="ja">便利<b>じゃありません</b></span> <span class="mini">(phủ định)</span></p><p><span class="ja">便利<b>でした</b></span> <span class="mini">(quá khứ)</span></p></div>
<div class="gf-col warn"><b>Bẫy</b><p><span class="ja">いい → よくないです</span></p><p><span class="ja">きれいな・きらいな</span> <span class="mini">(đuôi い nhưng là な)</span></p><p><span class="ja">❌ 寒いでした → 寒かったです</span></p></div>
</div>`, cap:'Tính từ <b>い</b> tự chia đuôi; tính từ <b>な</b> giữ nguyên, chỉ đổi phần です phía sau.'}
 ],
 ex:[
  ['この会社のシステムはとても便利です。','このかいしゃのシステムはとてもべんりです。','Hệ thống của công ty này rất tiện.'],
  ['昨日の会議は長かったです。','きのうのかいぎはながかったです。','Cuộc họp hôm qua kéo dài lâu.'],
  ['ここは有名なレストランです。','ここはゆうめいなレストランです。','Đây là một nhà hàng nổi tiếng.']
 ]};

GXT.jp[12]={t:'あります / います — có, ở',
 fig:[
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>📦 あります · vật, sự kiện</b><p><span class="ja">パソコンがあります</span></p><p><span class="ja">荷物があります</span></p><p><span class="ja">会議があります</span></p></div>
<div class="gf-col vio"><b>🧑 います · người, con vật</b><p><span class="ja">部長がいます</span></p><p><span class="ja">お客さんがいます</span></p><p><span class="ja">猫がいます</span></p></div>
</div>`, cap:'Là người hoặc con vật → <b>います</b>; đồ vật, cây cối, sự kiện → <b>あります</b>.'},
  {html:`<div class="gf-cols">
<div class="gf-col good"><b>Ở đó có gì?</b><p><span class="gf-pill warn ja">倉庫に</span><span class="gf-pill ac ja">荷物が</span><span class="gf-pill good ja">あります</span></p><p><span class="mini">Trong kho có hàng.</span></p></div>
<div class="gf-col warn"><b>Cái đó ở đâu?</b><p><span class="gf-pill ac ja">荷物は</span><span class="gf-pill warn ja">倉庫に</span><span class="gf-pill good ja">あります</span></p><p><span class="mini">Hàng ở trong kho.</span></p></div>
</div>`, cap:'Nơi chốn luôn đi với <b>に</b>. Chưa biết có gì: <b>Nơi に N が</b>; đã nói về vật đó: <b>N は Nơi に</b>.'}
 ],
 ex:[
  ['倉庫に荷物がたくさんあります。','そうこににもつがたくさんあります。','Trong kho có nhiều hàng.'],
  ['受付に女の人がいます。','うけつけにおんなのひとがいます。','Ở quầy lễ tân có một người phụ nữ.'],
  ['明日、会議があります。','あした、かいぎがあります。','Ngày mai có cuộc họp.']
 ]};

GXT.jp[13]={t:'が 好き / 上手 / 分かります',
 fig:[
  {html:`<div class="gf-row">
<div class="gf-card bad"><span class="gf-ic">❤️</span><b class="ja">好き・嫌い</b><small>thích, ghét</small></div>
<div class="gf-card ac"><span class="gf-ic">🎯</span><b class="ja">上手・下手</b><small>giỏi, kém</small></div>
<div class="gf-card good"><span class="gf-ic">💡</span><b class="ja">分かります</b><small>hiểu, biết</small></div>
</div>`, cap:'Ba nhóm từ này đánh dấu đối tượng bằng <b>が</b>.'},
  {html:`<div class="gf-cols">
<div class="gf-col good"><b>✅ Đúng</b><p><span class="gf-pill ac ja">私は</span><span class="gf-pill vio ja">音楽</span><span class="gf-pill warn ja">が</span><span class="gf-pill good ja">好きです</span></p></div>
<div class="gf-col bad"><b>❌ Sai</b><p><span class="gf-pill ac ja">私は</span><span class="gf-pill vio ja">音楽</span><span class="gf-pill bad ja">を</span><span class="gf-pill good ja">好きです</span></p><p><span class="mini">“thích” trong tiếng Việt là động từ, nhưng 好き là tính từ な</span></p></div>
</div>`, cap:'Người Việt hay dịch “thích cái gì” thành <b>を</b>. Với 好き, 上手, 分かります hãy dùng <b>が</b>.'}
 ],
 ex:[
  ['リンさんは料理が上手です。','リンさんはりょうりがじょうずです。','Chị Linh nấu ăn giỏi.'],
  ['私はカラオケがあまり好きじゃありません。','わたしはカラオケがあまりすきじゃありません。','Tôi không thích karaoke lắm.'],
  ['Pythonが分かりますか。','パイソンがわかりますか。','Anh có biết Python không?']
 ]};

GXT.jp[14]={t:'たい — muốn làm',
 fig:[
  {html:`<div class="gf-flow">
<div class="gf-step"><span class="ja"><b>行きます</b></span> → bỏ <b>ます</b> → <span class="ja">行き</span></div>
<div class="gf-down">↓</div>
<div class="gf-step good"><span class="ja"><b>行きたいです</b></span> · muốn đi</div>
<div class="gf-down">↓</div>
<div class="gf-step bad"><span class="ja"><b>行きたくないです</b></span> · không muốn đi</div>
<div class="gf-down">↓</div>
<div class="gf-step ac"><span class="ja"><b>行きたかったです</b></span> · đã muốn đi</div>
</div>`, cap:'Gắn <b>たい</b> vào thân ます; sau đó chia y như tính từ い (<b>くない</b>, <b>かった</b>).'},
  {html:`<div class="gf-cols">
<div class="gf-col good"><b>✅ Bạn bè, đồng nghiệp</b><p><span class="ja">何が食べたいですか。</span></p><p><span class="mini">Bạn muốn ăn gì?</span></p></div>
<div class="gf-col warn"><b>⚠️ Cấp trên, khách</b><p><span class="ja">コーヒーはいかがですか。</span></p><p><span class="mini">Mời anh dùng cà phê ạ? (không hỏi 飲みたいですか)</span></p></div>
</div>`, cap:'Hỏi thẳng mong muốn của cấp trên bằng <b>たいですか</b> nghe thiếu lịch sự.'}
 ],
 ex:[
  ['日本の会社で働きたいです。','にほんのかいしゃではたらきたいです。','Tôi muốn làm việc ở công ty Nhật.'],
  ['今日は何も食べたくないです。','きょうはなにもたべたくないです。','Hôm nay tôi không muốn ăn gì cả.'],
  ['週末、何をしたいですか。','しゅうまつ、なにをしたいですか。','Cuối tuần bạn muốn làm gì?']
 ]};

GXT.jp[15]={t:'ませんか / ましょう — mời, rủ',
 fig:[
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>🙋 V ませんか · mời</b><p><span class="ja">一緒に行きませんか。</span></p><p><span class="mini">Đi cùng tôi không? (hỏi ý, nhẹ nhàng)</span></p></div>
<div class="gf-col good"><b>👍 V ましょう · cùng làm nhé</b><p><span class="ja">ええ、行きましょう。</span></p><p><span class="mini">Ừ, đi thôi. (hưởng ứng)</span></p></div>
<div class="gf-col vio"><b>🤲 V ましょうか · để tôi…</b><p><span class="ja">窓を開けましょうか。</span></p><p><span class="mini">Để tôi mở cửa sổ nhé?</span></p></div>
</div>`, cap:'Mời bằng <b>ませんか</b>, đáp lại bằng <b>ましょう</b>, đề nghị giúp bằng <b>ましょうか</b>.'}
 ],
 ex:[
  ['週末、一緒に映画を見ませんか。','しゅうまつ、いっしょにえいがをみませんか。','Cuối tuần đi xem phim cùng tôi không?'],
  ['少し休みましょう。','すこしやすみましょう。','Mình nghỉ một chút nhé.'],
  ['資料をコピーしましょうか。','しりょうをコピーしましょうか。','Để tôi photo tài liệu nhé?']
 ]};

GXT.jp[16]={t:'Thể て + ください — hãy làm',
 fig:[
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Nhóm 1 · theo âm cuối</b><p><span class="ja">う・つ・る → <b>って</b></span> <span class="mini">会う→会って</span></p><p><span class="ja">む・ぶ・ぬ → <b>んで</b></span> <span class="mini">読む→読んで</span></p><p><span class="ja">く → <b>いて</b></span> <span class="mini">書く→書いて</span></p><p><span class="ja">ぐ → <b>いで</b></span> <span class="mini">急ぐ→急いで</span></p><p><span class="ja">す → <b>して</b></span> <span class="mini">話す→話して</span></p><p><span class="mini">⚠️ 行く→行って</span></p></div>
<div class="gf-col vio"><b>Nhóm 2 · bỏ る + て</b><p><span class="ja">食べる → 食べ<b>て</b></span></p><p><span class="ja">見る → 見<b>て</b></span></p></div>
<div class="gf-col warn"><b>Nhóm 3 · học thuộc</b><p><span class="ja">する → <b>して</b></span></p><p><span class="ja">来る → <b>来て</b></span> <span class="mini">(きて)</span></p></div>
</div>`, cap:'Quy tắc thể <b>て</b> theo nhóm động từ. Thuộc bảng này là chia được cả thể <b>た</b> (て→た, で→だ).'},
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Tiếng Nhật</b><p><span class="gf-pill vio ja">資料を</span><span class="gf-pill ac ja">送って</span><span class="gf-pill good ja">ください</span></p></div>
<div class="gf-col vio"><b>Tiếng Việt</b><p><span class="gf-pill good">Xin hãy</span><span class="gf-pill ac">gửi</span><span class="gf-pill vio">tài liệu</span></p></div>
</div>`, cap:'“Xin hãy” đứng đầu câu tiếng Việt, còn <b>ください</b> đứng cuối câu tiếng Nhật.'}
 ],
 ex:[
  ['もう一度言ってください。','もういちどいってください。','Xin hãy nói lại một lần nữa.'],
  ['ここに名前を書いてください。','ここになまえをかいてください。','Xin hãy viết tên vào đây.'],
  ['見積書をメールで送ってください。','みつもりしょをメールでおくってください。','Anh vui lòng gửi bảng báo giá qua email.']
 ]};

GXT.jp[17]={t:'ています — đang, trạng thái',
 fig:[
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>🔄 Đang diễn ra</b><p><span class="ja">今、会議をしています。</span></p><p><span class="ja">雨が降っています。</span></p></div>
<div class="gf-col vio"><b>🏠 Trạng thái kéo dài</b><p><span class="ja">東京に住んでいます。</span></p><p><span class="ja">IT会社で働いています。</span></p><p><span class="ja">結婚しています。</span></p></div>
<div class="gf-col warn"><b>⚠️ Bẫy 知る</b><p><span class="ja">知っています</span> <span class="mini">(biết)</span></p><p><span class="ja">知りません</span> <span class="mini">(không biết, không nói 知っていません)</span></p></div>
</div>`, cap:'<b>V て います</b>: hành động đang xảy ra lúc nói, hoặc một tình trạng đang duy trì.'}
 ],
 ex:[
  ['田中さんは今、電話をしています。','たなかさんはいま、でんわをしています。','Anh Tanaka bây giờ đang gọi điện thoại.'],
  ['姉は銀行で働いています。','あねはぎんこうではたらいています。','Chị gái tôi làm việc ở ngân hàng.'],
  ['山田さんの電話番号を知っていますか。','やまださんのでんわばんごうをしっていますか。','Bạn có biết số điện thoại của anh Yamada không?']
 ]};

GXT.jp[18]={t:'てもいいです / てはいけません',
 fig:[
  {html:`<div class="gf-cols">
<div class="gf-col good"><b>✅ V てもいいですか · xin phép</b><p><span class="ja">📸 写真を撮ってもいいですか。</span></p><p><span class="mini">Tôi chụp ảnh được không?</span></p></div>
<div class="gf-col bad"><b>🚫 V てはいけません · cấm</b><p><span class="ja">🚭 ここで吸ってはいけません。</span></p><p><span class="mini">Không được hút thuốc ở đây.</span></p></div>
<div class="gf-col vio"><b>💬 Cách trả lời</b><p><span class="ja">はい、いいですよ。</span> <span class="mini">(được)</span></p><p><span class="ja">すみません、ちょっと…。</span> <span class="mini">(từ chối khéo)</span></p></div>
</div>`, cap:'Cả hai đều xây từ thể <b>て</b>: thêm <b>もいい</b> là cho phép, thêm <b>はいけません</b> là cấm.'}
 ],
 ex:[
  ['このパソコンを使ってもいいですか。','このパソコンをつかってもいいですか。','Tôi dùng máy tính này được không?'],
  ['今日は早く帰ってもいいですか。','きょうははやくかえってもいいですか。','Hôm nay tôi về sớm được không ạ?'],
  ['会議中に電話をしてはいけません。','かいぎちゅうにでんわをしてはいけません。','Không được gọi điện trong lúc họp.']
 ]};

GXT.jp[19]={t:'ないでください — xin đừng',
 fig:[
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Nhóm 1 · âm cuối → hàng あ + ない</b><p><span class="ja">行く → 行<b>か</b>ない</span></p><p><span class="ja">撮る → 撮<b>ら</b>ない</span></p><p><span class="ja">会う → 会<b>わ</b>ない</span> <span class="mini">(う → わ)</span></p></div>
<div class="gf-col vio"><b>Nhóm 2 · bỏ る + ない</b><p><span class="ja">忘れる → 忘れ<b>ない</b></span></p><p><span class="ja">見る → 見<b>ない</b></span></p></div>
<div class="gf-col warn"><b>Nhóm 3</b><p><span class="ja">する → <b>しない</b></span></p><p><span class="ja">来る → <b>来ない</b></span> <span class="mini">(こない)</span></p></div>
</div>`, cap:'Đổi sang thể <b>ない</b> trước, rồi thêm <b>でください</b>.'},
  {html:`<div class="gf-cols">
<div class="gf-col good"><b>✅ Hãy làm</b><p><span class="ja">写真を撮ってください。</span></p></div>
<div class="gf-col bad"><b>🚫 Xin đừng làm</b><p><span class="ja">写真を撮らないでください。</span></p></div>
</div>`, cap:'Cặp đối lập: <b>て ください</b> ↔ <b>ないで ください</b>.'}
 ],
 ex:[
  ['パスワードを忘れないでください。','パスワードをわすれないでください。','Xin đừng quên mật khẩu.'],
  ['ここで写真を撮らないでください。','ここでしゃしんをとらないでください。','Xin đừng chụp ảnh ở đây.'],
  ['心配しないでください。','しんぱいしないでください。','Xin đừng lo lắng.']
 ]};

GXT.jp[20]={t:'たことがあります — đã từng',
 fig:[
  {html:`<div class="gf-flow">
<div class="gf-step">Thể từ điển: <span class="ja"><b>行く</b></span></div>
<div class="gf-down">↓</div>
<div class="gf-step vio">Thể て: <span class="ja"><b>行って</b></span></div>
<div class="gf-down">↓</div>
<div class="gf-step ac">Thể た (て → た): <span class="ja"><b>行った</b></span></div>
<div class="gf-down">↓</div>
<div class="gf-step good"><span class="ja"><b>行ったことがあります</b></span> · đã từng đi</div>
</div>`, cap:'Biết thể て là có thể た: <b>て → た</b>, <b>で → だ</b> (読んで → 読んだ).'},
  {html:`<div class="gf-cols">
<div class="gf-col good"><b>✅ Trải nghiệm trong đời</b><p><span class="ja">日本へ行ったことがあります。</span></p><p><span class="ja">納豆を食べたことがありません。</span> <span class="mini">(chưa từng)</span></p></div>
<div class="gf-col bad"><b>❌ Việc vừa làm, việc hằng ngày</b><p><span class="ja">昨日すしを食べたことがあります。</span></p><p><span class="mini">→ 昨日すしを食べました。</span></p></div>
</div>`, cap:'Dùng cho kinh nghiệm “đã từng… (trong đời)”, không dùng cho việc có mốc gần như hôm qua.'}
 ],
 ex:[
  ['すしを食べたことがありますか。','すしをたべたことがありますか。','Bạn đã từng ăn sushi chưa?'],
  ['富士山に登ったことがありません。','ふじさんにのぼったことがありません。','Tôi chưa từng leo núi Phú Sĩ.'],
  ['日本の会社と取引したことがあります。','にほんのかいしゃととりひきしたことがあります。','Tôi đã từng giao dịch với công ty Nhật.']
 ]};

GXT.jp[21]={t:'So sánh: より / のほうが / いちばん',
 fig:[
  {html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">⚖️</span><b class="ja">A は B より …</b><small>A hơn B</small></div>
<div class="gf-card vio"><span class="gf-ic">❓</span><b class="ja">A と B と どちらが …</b><small>A hay B, cái nào hơn?</small></div>
<div class="gf-card warn"><span class="gf-ic">👉</span><b class="ja">B のほうが …</b><small>B hơn (trả lời)</small></div>
<div class="gf-card good"><span class="gf-ic">🏆</span><b class="ja">N の中で … が いちばん</b><small>nhất trong nhóm</small></div>
</div>`, cap:'Bốn mẫu so sánh ở N5: hơn, hỏi chọn một trong hai, trả lời, và nhất.'},
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Tiếng Nhật</b><p><span class="gf-pill ac ja">東京は</span><span class="gf-pill vio ja">大阪</span><span class="gf-pill warn ja">より</span><span class="gf-pill good ja">大きいです</span></p></div>
<div class="gf-col vio"><b>Tiếng Việt</b><p><span class="gf-pill ac">Tokyo</span><span class="gf-pill good">lớn</span><span class="gf-pill warn">hơn</span><span class="gf-pill vio">Osaka</span></p></div>
</div>`, cap:'<b>より</b> đứng <b>sau</b> vật bị so sánh, còn “hơn” đứng trước.'}
 ],
 ex:[
  ['電車はバスより速いです。','でんしゃはバスよりはやいです。','Tàu điện nhanh hơn xe buýt.'],
  ['メールと電話とどちらがいいですか。','メールとでんわとどちらがいいですか。','Liên lạc qua email hay điện thoại thì tốt hơn ạ?'],
  ['チームの中でミンさんがいちばん若いです。','チームのなかでミンさんがいちばんわかいです。','Trong nhóm, anh Minh trẻ nhất.']
 ]};

GXT.jp[22]={t:'から — vì (nêu lý do)',
 fig:[
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Tiếng Nhật</b><p><span class="gf-pill vio ja">時間がありません</span><span class="gf-pill warn ja">から</span>、<span class="gf-pill good ja">タクシーで行きます</span></p></div>
<div class="gf-col vio"><b>Tiếng Việt</b><p><span class="gf-pill warn">Vì</span><span class="gf-pill vio">không có thời gian</span><span class="gf-pill good">nên đi taxi</span></p></div>
</div>`, cap:'<b>から</b> đứng <b>cuối</b> vế lý do, còn “vì” đứng đầu.'},
  {html:`<div class="gf-flow">
<div class="gf-step ac">❓ <span class="ja"><b>どうして</b>遅れましたか。</span> · Sao anh đến muộn?</div>
<div class="gf-down">↓</div>
<div class="gf-step good">💬 <span class="ja">バスが来ませんでした<b>から</b>。</span> · Vì xe buýt không đến.</div>
</div>`, cap:'Trả lời câu hỏi <b>どうして</b> chỉ cần nói lý do + <b>から</b>.'}
 ],
 ex:[
  ['明日は休みですから、ゆっくり寝ます。','あしたはやすみですから、ゆっくりねます。','Vì mai được nghỉ nên tôi sẽ ngủ thoải mái.'],
  ['頭が痛いですから、早く帰ります。','あたまがいたいですから、はやくかえります。','Vì đau đầu nên tôi về sớm.'],
  ['電車が遅れていますから、少し遅くなります。','でんしゃがおくれていますから、すこしおそくなります。','Vì tàu đang bị trễ nên tôi sẽ đến muộn một chút.']
 ]};

GXT.jp[23]={t:'Lịch sự nơi công sở (丁寧語)',
 fig:[
  {html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🌅</span><b class="ja">おはようございます</b><small>đến công ty buổi sáng</small></div>
<div class="gf-card vio"><span class="gf-ic">🤝</span><b class="ja">お疲れ様です</b><small>gặp đồng nghiệp trong ngày</small></div>
<div class="gf-card good"><span class="gf-ic">🙇</span><b class="ja">よろしくお願いします</b><small>nhờ việc, chào lần đầu</small></div>
<div class="gf-card warn"><span class="gf-ic">🚪</span><b class="ja">お先に失礼します</b><small>về trước đồng nghiệp</small></div>
</div>`, cap:'Bốn câu cố định dùng mỗi ngày ở công ty Nhật.'},
  {html:`<div class="gf-cols">
<div class="gf-col good"><b>✅ Nên</b><p><span class="ja">田中さん</span> <span class="mini">(họ + さん)</span></p><p><span class="ja">部長、今よろしいですか。</span></p><p><span class="ja">行きますか。</span> <span class="mini">(thể ます)</span></p></div>
<div class="gf-col bad"><b>❌ Tránh</b><p><span class="ja">あなた</span> <span class="mini">(gọi cấp trên)</span></p><p><span class="ja">グエンさんです。</span> <span class="mini">(tự gọi mình là さん)</span></p><p><span class="ja">行く？</span> <span class="mini">(thể thường với cấp trên)</span></p></div>
</div>`, cap:'Ở N5 chỉ cần: gọi đúng tên, chức danh và luôn nói thể <b>です・ます</b> với cấp trên, khách hàng.'}
 ],
 ex:[
  ['よろしくお願いします。','よろしくおねがいします。','Rất mong được anh chị giúp đỡ.'],
  ['部長、今よろしいですか。','ぶちょう、いまよろしいですか。','Thưa trưởng phòng, bây giờ tôi làm phiền một chút được không ạ?'],
  ['遅れて、すみません。','おくれて、すみません。','Xin lỗi vì tôi đến muộn.']
 ]};

GXT.jp[24]={t:'Thể て nối hành động · てから',
 fig:[
  {html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">⏰</span><b class="ja">起きて</b><small>thức dậy</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card vio"><span class="gf-ic">🚿</span><b class="ja">シャワーを浴びて</b><small>tắm</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card good"><span class="gf-ic">🏢</span><b class="ja">会社へ行きました</b><small>đi làm (quá khứ)</small></div>
</div>`, cap:'Các động từ giữa câu để ở thể <b>て</b>; chỉ động từ <b>cuối cùng</b> quyết định thì của cả câu.'},
  {html:`<div class="gf-cols">
<div class="gf-col good"><b>✅ てから · xong việc 1 mới làm việc 2</b><p><span class="ja">メールを確認してから、会議に出ます。</span></p></div>
<div class="gf-col bad"><b>❌ Chia quá khứ giữa câu</b><p><span class="ja">起きました、行きました。</span></p><p><span class="mini">→ 起きて、行きました。</span></p></div>
</div>`, cap:'<b>てから</b> nhấn mạnh thứ tự: phải xong việc trước rồi mới làm việc sau.'}
 ],
 ex:[
  ['昼ご飯を食べて、少し休みます。','ひるごはんをたべて、すこしやすみます。','Tôi ăn trưa rồi nghỉ một chút.'],
  ['テストをしてから、リリースします。','テストをしてから、リリースします。','Test xong rồi mới release.'],
  ['昨日は渋谷へ行って、買い物をしました。','きのうはしぶやへいって、かいものをしました。','Hôm qua tôi đi Shibuya rồi mua sắm.']
 ]};

GXT.jp[25]={t:'ほしい — muốn có (vật)',
 fig:[
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>🎁 N が ほしいです · muốn CÓ</b><p><span class="gf-pill vio ja">パソコン</span><span class="gf-pill warn ja">が</span><span class="gf-pill ac ja">ほしいです</span></p><p><span class="ja">ほしくないです・ほしかったです</span></p></div>
<div class="gf-col vio"><b>🏃 V たいです · muốn LÀM</b><p><span class="gf-pill vio ja">パソコンを</span><span class="gf-pill ac ja">買いたいです</span></p><p><span class="mini">muốn mua máy tính</span></p></div>
</div>`, cap:'Muốn một <b>vật</b> → <b>ほしい</b> (tính từ い, đi với が). Muốn một <b>hành động</b> → <b>たい</b>.'}
 ],
 ex:[
  ['大きいモニターがほしいです。','おおきいモニターがほしいです。','Tôi muốn có một màn hình lớn.'],
  ['子供のとき、犬がほしかったです。','こどものとき、いぬがほしかったです。','Hồi nhỏ tôi rất muốn có một con chó.'],
  ['誕生日に何がほしいですか。','たんじょうびになにがほしいですか。','Sinh nhật bạn muốn có quà gì?']
 ]};

GXT.jp[26]={t:'前に / 後で — trước khi, sau khi',
 fig:[
  {html:`<div class="gf-row">
<div class="gf-card warn"><span class="gf-ic">⬅️</span><b class="ja">始まる前に</b><small>V thể từ điển + 前に</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card ac"><span class="gf-ic">🗓️</span><b class="ja">会議</b><small class="ja">会議の前に・会議の後で</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card good"><span class="gf-ic">➡️</span><b class="ja">終わった後で</b><small>V thể た + 後で</small></div>
</div>`, cap:'Trước một việc: <b>V từ điển + 前に</b>; sau một việc: <b>V た + 後で</b>; với danh từ thì thêm <b>の</b>.'},
  {html:`<div class="gf-cols">
<div class="gf-col good"><b>✅ Đúng</b><p><span class="ja">寝る前に</span></p><p><span class="ja">終わった後で</span></p></div>
<div class="gf-col bad"><b>❌ Sai</b><p><span class="ja">寝た前に</span></p><p><span class="ja">終わる後で</span></p></div>
</div>`, cap:'Dù câu nói về quá khứ, <b>前に</b> vẫn đi với thể từ điển.'}
 ],
 ex:[
  ['食事の前に、手を洗います。','しょくじのまえに、てをあらいます。','Trước bữa ăn, tôi rửa tay.'],
  ['会社へ来る前に、メールを見ました。','かいしゃへくるまえに、メールをみました。','Trước khi đến công ty, tôi đã xem email.'],
  ['授業の後で、図書館で勉強します。','じゅぎょうのあとで、としょかんでべんきょうします。','Sau giờ học, tôi học ở thư viện.']
 ]};

GXT.jp[27]={t:'Đếm số lượng: N を + số đếm + V',
 fig:[
  {html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🍎</span><b class="ja">〜つ</b><small class="ja">ひとつ・ふたつ・みっつ</small></div>
<div class="gf-card vio"><span class="gf-ic">🧑</span><b class="ja">〜人</b><small class="ja">ひとり・ふたり・さんにん</small></div>
<div class="gf-card warn"><span class="gf-ic">📄</span><b class="ja">〜枚</b><small class="ja">いちまい・にまい</small></div>
<div class="gf-card good"><span class="gf-ic">🍾</span><b class="ja">〜本</b><small class="ja">いっぽん・にほん・さんぼん</small></div>
<div class="gf-card ac"><span class="gf-ic">💻</span><b class="ja">〜台</b><small class="ja">いちだい・にだい</small></div>
<div class="gf-card vio"><span class="gf-ic">☕</span><b class="ja">〜杯</b><small class="ja">いっぱい・にはい・さんばい</small></div>
</div>`, cap:'Mỗi loại vật có trợ số từ riêng. Chú ý biến âm ở 1, 3, 6, 8, 10 với <b>本・杯・匹</b>.'},
  {html:`<div class="gf-cols">
<div class="gf-col ac"><b>Tiếng Nhật</b><p><span class="gf-pill vio ja">りんごを</span><span class="gf-pill warn ja">三つ</span><span class="gf-pill good ja">買いました</span></p></div>
<div class="gf-col vio"><b>Tiếng Việt</b><p><span class="gf-pill good">Tôi đã mua</span><span class="gf-pill warn">ba</span><span class="gf-pill vio">quả táo</span></p></div>
</div>`, cap:'Số lượng đứng <b>sau</b> danh từ + trợ từ, ngay trước động từ, không cần thêm trợ từ.'}
 ],
 ex:[
  ['コピーを十枚お願いします。','コピーをじゅうまいおねがいします。','Nhờ anh photo giúp mười bản.'],
  ['事務所にパソコンが三台あります。','じむしょにパソコンがさんだいあります。','Trong văn phòng có ba chiếc máy tính.'],
  ['コーヒーを二杯ください。','コーヒーをにはいください。','Cho tôi hai cốc cà phê.']
 ]};

/* ===== Lộ trình 12 tuần: sẵn sàng N5 + tiếng Nhật công sở cơ bản ===== */
GXP.jp=[
 {t:'Tuần 1 · Hiragana (1): hàng あ đến な', x:[
  ['Đọc mục “Cần học những gì” để biết cách học, bật furigana và giọng đọc tiếng Nhật', ['v:tongquan|Cần học những gì']],
  ['Nghe và đọc theo 5 nguyên âm あ い う え お; chú ý う không tròn môi', ['v:phatam>5 nguyên âm|5 nguyên âm tiếng Nhật']],
  ['Học 25 chữ hàng あ, か, さ, た, な: bấm từng chữ để nghe, chép tay mỗi chữ 5 lần', ['v:kana>Âm cơ bản (46)|Bảng hiragana cơ bản']],
  ['Mỗi ngày 10 phút luyện đọc hiragana, làm đến khi đúng 8/10 câu', ['b:kana@#k-quiz|Luyện đọc hiragana','q:hira|Bài trắc nghiệm hiragana']],
  ['Nghe âm rồi chọn chữ để nhớ mặt chữ bằng tai', ['q:kanaListen|Nghe, chọn kana']]
 ]},
 {t:'Tuần 2 · Hiragana (2): đủ bảng, âm đục, âm ghép', x:[
  ['Học nốt hàng は đến ん; tách riêng các cặp dễ nhầm: さ/ち, ぬ/め, ね/れ/わ, る/ろ', ['v:kana>Âm cơ bản (46)|Bảng hiragana cơ bản']],
  ['Thêm dấu ゛ và ゜: か → が, は → ば → ぱ', ['v:kana>Âm đục và bán đục|Âm đục và bán đục']],
  ['Âm ghép きゃ, しゅ, ちょ và âm ngắt っ (きって, がっこう)', ['v:kana>Âm ghép|Âm ghép']],
  ['Làm quiz đọc và nghe hiragana đến khi đúng 90%', ['q:hira|Luyện đọc hiragana','q:kanaListen|Nghe, chọn kana']],
  ['Đọc câu đầu tiên: 私は…です và tự nói tên, quốc tịch của mình', ['g:0|Bài は・です']]
 ]},
 {t:'Tuần 3 · Katakana và phát âm', x:[
  ['Chuyển bảng sang katakana, học 46 chữ cơ bản; phân biệt シ/ツ, ソ/ン', ['b:kana@[data-s="kata"]|Mở bảng katakana']],
  ['Mỗi ngày một lượt quiz đọc katakana; tự viết tên mình bằng katakana', ['q:kata|Luyện đọc katakana']],
  ['Luyện các âm khó với người Việt: つ, ふ, hàng ら, trường âm', ['v:phatam>Âm cần chú ý với người Việt|Âm khó với người Việt']],
  ['Nghe các cặp từ đổi nghĩa vì độ dài âm và cao độ (おばさん / おばあさん)', ['v:phatam>Những cặp đổi nghĩa vì nhịp và cao độ|Cặp từ đổi nghĩa']],
  ['Đọc danh sách lỗi người Việt hay mắc và tự kiểm tra khi nói', ['v:phatam>Lỗi người Việt hay mắc|Lỗi người Việt hay mắc']]
 ]},
 {t:'Tuần 4 · Câu danh từ và tự giới thiệu', x:[
  ['Học ba bài đầu: câu です, câu hỏi か, trợ từ の', ['g:0|Bài は・です','g:1|Bài câu hỏi か','g:2|Bài の']],
  ['Làm bài điền cho は・です và の', ['gf:0|Điền bài は・です','gf:2|Điền bài の']],
  ['Học thêm も và これ・それ・あれ', ['g:3|Bài も','g:4|Bài これ・それ・あれ']],
  ['Học 50 từ N5 đầu tiên (người, nghề, đồ vật) bằng danh sách rồi thẻ', ['w:N5|Danh sách từ N5','c:N5|Thẻ từ N5']],
  ['Nghe hội thoại tự giới thiệu, sau đó nói nhại theo từng câu', ['dl:0|Hội thoại: Tự giới thiệu','b:hoithoai@#d-shadow|Nói nhại có khoảng dừng']]
 ]},
 {t:'Tuần 5 · Động từ ます và trợ từ に・へ・で', x:[
  ['Nắm trật tự câu S–O–V và bốn đuôi ます', ['g:5|Bài trật tự S–O–V','g:6|Bài thể ます','gf:6|Điền thể ます']],
  ['Phân biệt に, へ, で qua hình minh họa rồi làm bài điền', ['g:7|Bài に・へ','g:8|Bài で','gf:8|Điền bài で']],
  ['Sắp xếp câu: tập để động từ ở cuối', ['q:order|Sắp xếp câu']],
  ['Ôn từ N5 mỗi ngày 15 phút', ['q:mean/N5|Chọn nghĩa từ N5','c:N5|Thẻ từ N5']],
  ['Nghe và nhại hội thoại ở cửa hàng tiện lợi', ['dl:1|Hội thoại: Cửa hàng tiện lợi']]
 ]},
 {t:'Tuần 6 · Tính từ, tồn tại, と và から…まで', x:[
  ['Học と và から…まで, đặt 3 câu về giờ làm việc của mình', ['g:9|Bài と','g:10|Bài から…まで']],
  ['Chia tính từ い và な: phủ định, quá khứ', ['g:11|Bài tính từ い・な','gf:11|Điền tính từ い・な']],
  ['Phân biệt あります và います', ['g:12|Bài あります・います','gf:12|Điền あります・います']],
  ['Làm 20 câu điền trợ từ tổng hợp', ['q:fill|Điền vào chỗ trống']],
  ['Nghe hội thoại ở nhà hàng, rồi luyện nghe từ N5', ['dl:2|Hội thoại: Nhà hàng','q:listen/N5|Nghe, chọn từ N5']]
 ]},
 {t:'Tuần 7 · Kanji N5 (1) và nói mong muốn', x:[
  ['Học kanji số đếm và thứ trong tuần (一〜十, 日 月 火 水 木 金 土)', ['v:kanji|Bảng kanji N5','c:KJ|Thẻ Kanji N5']],
  ['Kiểm tra nghĩa Hán Việt và cách đọc', ['q:kanji|Kanji → Hán Việt','q:reading|Cách đọc kanji']],
  ['Học が 好き, たい, ほしい: nói điều mình thích và muốn', ['g:13|Bài が 好き・上手','g:14|Bài たい','g:25|Bài ほしい']],
  ['Mời và rủ đồng nghiệp bằng ませんか・ましょう', ['g:15|Bài ませんか・ましょう','gf:15|Điền ませんか・ましょう']],
  ['Nghe hội thoại hỏi đường', ['dl:3|Hội thoại: Hỏi đường']]
 ]},
 {t:'Tuần 8 · Thể て', x:[
  ['Học thuộc bảng chia thể て theo nhóm, rồi làm bài điền', ['g:16|Bài thể て + ください','gf:16|Điền thể て']],
  ['Dùng て cho “đang làm” và nối hành động', ['g:17|Bài ています','g:24|Bài nối câu bằng て']],
  ['Xin phép, cấm và nhắc “xin đừng”', ['g:18|Bài てもいい・てはいけない','g:19|Bài ないでください']],
  ['Kanji N5 đợt 2: thời gian, con người, động từ hay gặp', ['c:KJ|Thẻ Kanji N5','q:reading|Cách đọc kanji']],
  ['Ôn lại những từ đã làm sai', ['q:wrong|Ôn từ hay sai','q:order|Sắp xếp câu']]
 ]},
 {t:'Tuần 9 · Tiếng Nhật công sở và phỏng vấn', x:[
  ['Học các câu chào cố định và cách xưng hô ở công ty', ['g:23|Bài lịch sự công sở','v:hoithoai|Kính ngữ & văn hoá công sở']],
  ['Nói kinh nghiệm và lý do: たことがあります, から', ['g:20|Bài たことがあります','g:22|Bài から (lý do)']],
  ['Học từ vựng Công việc & IT', ['w:CV|Từ vựng Công việc & IT','c:CV|Thẻ Công việc & IT','q:mean/CV|Chọn nghĩa từ công việc']],
  ['Mở hội thoại phỏng vấn, nghe hết bài rồi bấm nói nhại', ['dl:4|Hội thoại: Phỏng vấn','b:hoithoai@#d-shadow|Nói nhại có khoảng dừng']]
 ]},
 {t:'Tuần 10 · Báo cáo 報連相 và nghe điện thoại', x:[
  ['Học so sánh, trước/sau và đếm số lượng', ['g:21|Bài so sánh より','g:26|Bài 前に・後で','g:27|Bài đếm số lượng']],
  ['Làm bài điền 前に・後で và trợ số từ', ['gf:26|Điền 前に・後で','gf:27|Điền trợ số từ']],
  ['Tập báo cáo tiến độ với cấp trên theo hội thoại 報連相', ['dl:5|Hội thoại: 報連相']],
  ['Tập nhận điện thoại khi người cần gặp đi vắng', ['dl:7|Hội thoại: Nghe điện thoại']],
  ['Nghe từ vựng công việc', ['q:listen/CV|Nghe từ công việc']]
 ]},
 {t:'Tuần 11 · Xuất nhập khẩu và đàm phán', x:[
  ['Học từ vựng xuất nhập khẩu bằng danh sách và thẻ', ['w:XNK|Từ vựng xuất nhập khẩu','c:XNK|Thẻ xuất nhập khẩu']],
  ['Luyện hai chiều: nhìn từ chọn nghĩa, nhìn nghĩa chọn từ', ['q:mean/XNK|Chọn nghĩa từ XNK','q:word/XNK|Chọn từ XNK']],
  ['Nghe và nhại hội thoại đàm phán giá, thời hạn giao hàng', ['dl:6|Hội thoại: Đàm phán đơn hàng']],
  ['Ôn trợ từ dễ nhầm bằng bài điền', ['gf:7|Điền に・へ','gf:8|Điền で','gf:13|Điền が 好き・上手']],
  ['Ôn lại ba hội thoại đời sống', ['dl:1|Ôn: Cửa hàng tiện lợi','dl:2|Ôn: Nhà hàng','dl:3|Ôn: Hỏi đường']]
 ]},
 {t:'Tuần 12 · Ôn tập và thi thử N5', x:[
  ['Thi thử từ vựng: chọn 30 câu mỗi phần trong bộ N5', ['q:mean/N5|Chọn nghĩa N5','q:word/N5|Chọn từ N5']],
  ['Thi thử kanji: cách đọc và Hán Việt, ôn lại thẻ chưa thuộc', ['q:reading|Cách đọc kanji','q:kanji|Kanji → Hán Việt','c:KJ|Thẻ Kanji N5']],
  ['Thi thử ngữ pháp: điền trợ từ và sắp xếp câu', ['q:fill|Điền vào chỗ trống','q:order|Sắp xếp câu']],
  ['Thi thử nghe với toàn bộ từ vựng', ['q:listen/ALL|Nghe, chọn từ (tất cả)','q:kanaListen|Nghe, chọn kana']],
  ['Dọn sạch danh sách từ hay sai, rồi tự giới thiệu và phỏng vấn lại không nhìn chữ', ['q:wrong|Ôn từ hay sai','dl:0|Ôn: Tự giới thiệu','dl:4|Ôn: Phỏng vấn']]
 ]}
];
