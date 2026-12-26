/* gx_zh.js */
/* ===== Tiếng Trung · hình minh họa + ví dụ thêm cho 25 điểm ngữ pháp, và lộ trình 12 tuần ===== */

GXT.zh[0]={t:'Câu chữ 是 — “A là B”',
 fig:[{html:`<div class="gf-cols">
<div class="gf-col good"><b>✓ <span class="han">是</span> + danh từ</b><p><span class="gf-pill ac">我</span><span class="gf-pill good">是</span><span class="gf-pill vio">越南人</span></p><p><span class="gf-pill ac">她</span><span class="gf-pill good">是</span><span class="gf-pill vio">经理</span></p><p><span class="gf-pill ac">他</span><span class="gf-pill bad">不是</span><span class="gf-pill vio">老师</span></p></div>
<div class="gf-col bad"><b>✗ <span class="han">是</span> + tính từ</b><p><span class="han">我是很忙</span> ✗</p><p><span class="han">我很忙</span> ✓</p><p><span class="mini">Tính từ đi với <span class="han">很</span>, không cần <span class="han">是</span>.</span></p></div>
</div>`, cap:'<b>是</b> chỉ nối hai danh từ: A là B. Phủ định thêm <b>不</b> thành <b>不是</b> (bú shì).'}],
 ex:[
  ['她是我们的经理。','Tā shì wǒmen de jīnglǐ.','Cô ấy là quản lý của chúng tôi.'],
  ['这不是我的手机。','Zhè bú shì wǒ de shǒujī.','Đây không phải điện thoại của tôi.'],
  ['我们都是学生。','Wǒmen dōu shì xuésheng.','Chúng tôi đều là học sinh.']
 ]};

GXT.zh[1]={t:'Câu tính từ với 很',
 fig:[{html:`<div class="gf-cols">
<div class="gf-col good"><b>Khẳng định: <span class="han">很</span> + tính từ</b><p><span class="gf-pill ac">今天</span><span class="gf-pill good">很</span><span class="gf-pill vio">热</span></p><p><span class="mini">Hôm nay nóng. (<span class="han">很</span> gần như không mang nghĩa “rất”)</span></p></div>
<div class="gf-col warn"><b>Phủ định: <span class="han">不</span> + tính từ</b><p><span class="gf-pill ac">今天</span><span class="gf-pill warn">不</span><span class="gf-pill vio">热</span></p><p><span class="mini">Hôm nay không nóng. Bỏ <span class="han">很</span>.</span></p></div>
<div class="gf-col vio"><b>Bỏ <span class="han">很</span> = đang so sánh</b><p><span class="han">我忙，他不忙。</span></p><p><span class="mini">Tôi thì bận, còn anh ấy thì không.</span></p></div>
</div>`, cap:'Câu tính từ không có <b>是</b>. Khẳng định thường kèm <b>很</b>; phủ định chỉ cần <b>不</b>.'}],
 ex:[
  ['这个房间很大。','Zhège fángjiān hěn dà.','Phòng này rộng.'],
  ['我们公司不大。','Wǒmen gōngsī bú dà.','Công ty chúng tôi không lớn.'],
  ['她的汉语很好。','Tā de Hànyǔ hěn hǎo.','Tiếng Trung của cô ấy giỏi.']
 ]};

GXT.zh[2]={t:'Câu hỏi với 吗',
 fig:[{html:`<div class="gf-flow">
<div class="gf-step">Câu trần thuật: <span class="han">你是老师。</span> <span class="mini">Bạn là giáo viên.</span></div>
<div class="gf-down">↓</div>
<div class="gf-step vio">Thêm <b><span class="han">吗</span></b> cuối câu: <span class="han">你是老师<b>吗</b>？</span> <span class="mini">Bạn là giáo viên à?</span></div>
<div class="gf-down">↓</div>
<div class="gf-step good">Trả lời bằng chính động từ: <span class="han"><b>是</b>。/ <b>不是</b>。</span> <span class="mini">không nói “có/không” chung chung</span></div>
</div>`, cap:'Giữ nguyên trật tự câu, chỉ thêm <b>吗</b>. Trả lời bằng cách lặp lại động từ hoặc tính từ của câu hỏi.'}],
 ex:[
  ['你喜欢喝茶吗？——喜欢。','Nǐ xǐhuan hē chá ma? — Xǐhuan.','Bạn thích uống trà không? — Thích.'],
  ['明天你来公司吗？','Míngtiān nǐ lái gōngsī ma?','Mai bạn có đến công ty không?'],
  ['你有微信吗？——有。','Nǐ yǒu Wēixìn ma? — Yǒu.','Bạn có WeChat không? — Có.']
 ]};

GXT.zh[3]={t:'Phủ định 不 và 没',
 fig:[{html:`<div class="gf-cols">
<div class="gf-col warn"><b><span class="han">不</span> · không (muốn / thường / sẽ)</b><p>🙅 <span class="han">我<b>不</b>去。</span> <span class="mini">Tôi không đi (không muốn).</span></p><p>📅 <span class="han">明天<b>不</b>上班。</span> <span class="mini">Mai không đi làm.</span></p><p>💰 <span class="han"><b>不</b>贵。</span> <span class="mini">Không đắt (tính từ).</span></p></div>
<div class="gf-col vio"><b><span class="han">没</span> · không / chưa (đã xảy ra)</b><p>🕒 <span class="han">我<b>没</b>去。</span> <span class="mini">Tôi đã không đi / chưa đi.</span></p><p>📅 <span class="han">昨天<b>没</b>上班。</span> <span class="mini">Hôm qua không đi làm.</span></p><p>👛 <span class="han"><b>没有</b>钱。</span> <span class="mini"><span class="han">有</span> chỉ đi với <span class="han">没</span>, không có <span class="han">不有</span>.</span></p></div>
</div>`, cap:'Hỏi: việc đó <b>đã xảy ra</b> chưa? Đã/chưa xảy ra → <b>没</b>. Ý muốn, thói quen, tương lai, tính từ → <b>不</b>.'}],
 ex:[
  ['他今天不来公司。','Tā jīntiān bù lái gōngsī.','Hôm nay anh ấy không đến công ty.'],
  ['我还没吃饭。','Wǒ hái méi chī fàn.','Tôi vẫn chưa ăn cơm.'],
  ['工厂没有这个颜色。','Gōngchǎng méiyǒu zhège yánsè.','Nhà máy không có màu này.']
 ]};

GXT.zh[4]={t:'Định ngữ đứng TRƯỚC danh từ (的)',
 fig:[{html:`<div class="gf-cols">
<div class="gf-col ac"><b>Tiếng Trung: bổ nghĩa → danh từ</b><p><span class="gf-pill vio">很贵的</span><span class="gf-pill ac">衣服</span></p><p><span class="gf-pill vio">我朋友的</span><span class="gf-pill ac">电脑</span></p><p><span class="gf-pill vio">红色的</span><span class="gf-pill ac">杯子</span></p></div>
<div class="gf-col warn"><b>Tiếng Việt: danh từ → bổ nghĩa</b><p><span class="gf-pill ac">quần áo</span><span class="gf-pill vio">rất đắt</span></p><p><span class="gf-pill ac">máy tính</span><span class="gf-pill vio">của bạn tôi</span></p><p><span class="gf-pill ac">cái cốc</span><span class="gf-pill vio">màu đỏ</span></p></div>
</div>`, cap:'Cùng màu là cùng một phần: trật tự <b>ngược nhau</b>. Tiếng Trung luôn đặt phần bổ nghĩa + <b>的</b> lên trước danh từ.'}],
 ex:[
  ['这是我朋友的电脑。','Zhè shì wǒ péngyou de diànnǎo.','Đây là máy tính của bạn tôi.'],
  ['我喜欢红色的杯子。','Wǒ xǐhuan hóngsè de bēizi.','Tôi thích cái cốc màu đỏ.'],
  ['他是我们公司的新同事。','Tā shì wǒmen gōngsī de xīn tóngshì.','Anh ấy là đồng nghiệp mới của công ty chúng tôi.']
 ]};

GXT.zh[5]={t:'Trạng ngữ thời gian, địa điểm đứng TRƯỚC động từ',
 fig:[{html:`<div class="gf-flow">
<div class="gf-step ac"><b>Tiếng Trung</b><br><span class="gf-pill ac">我</span><span class="gf-pill warn">明天</span><span class="gf-pill vio">在公司</span><span class="gf-pill good">开会</span><br><span class="mini">Chủ ngữ → Thời gian → Nơi chốn → Động từ</span></div>
<div class="gf-down">⇅</div>
<div class="gf-step warn"><b>Tiếng Việt</b><br><span class="gf-pill ac">Tôi</span><span class="gf-pill good">họp</span><span class="gf-pill vio">ở công ty</span><span class="gf-pill warn">ngày mai</span><br><span class="mini">Nơi chốn, thời gian thường đứng sau động từ</span></div>
</div>`, cap:'Cùng màu là cùng một phần. Tiếng Trung dồn <b>thời gian</b> và <b>在 + nơi chốn</b> lên trước, động từ đứng gần cuối.'}],
 ex:[
  ['我们下午三点在会议室见面。','Wǒmen xiàwǔ sān diǎn zài huìyìshì jiànmiàn.','Ba giờ chiều chúng ta gặp nhau ở phòng họp.'],
  ['他每天在家玩游戏。','Tā měitiān zài jiā wán yóuxì.','Ngày nào anh ấy cũng chơi game ở nhà.'],
  ['下午我在办公室写报告。','Xiàwǔ wǒ zài bàngōngshì xiě bàogào.','Chiều nay tôi viết báo cáo ở văn phòng.']
 ]};

GXT.zh[6]={t:'Lượng từ',
 fig:[{html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🧑</span><b><span class="han">个</span> gè</b><small>người, đồ vật chung<br><span class="han">一个人</span></small></div>
<div class="gf-card vio"><span class="gf-ic">📚</span><b><span class="han">本</span> běn</b><small>sách, vở<br><span class="han">两本书</span></small></div>
<div class="gf-card warn"><span class="gf-ic">👕</span><b><span class="han">件</span> jiàn</b><small>áo, quần áo, việc<br><span class="han">一件衣服</span></small></div>
<div class="gf-card good"><span class="gf-ic">☕</span><b><span class="han">杯</span> bēi</b><small>cốc, ly<br><span class="han">三杯茶</span></small></div>
<div class="gf-card ac"><span class="gf-ic">📄</span><b><span class="han">张</span> zhāng</b><small>vật phẳng: giấy, vé, bàn<br><span class="han">一张票</span></small></div>
<div class="gf-card vio"><span class="gf-ic">💻</span><b><span class="han">台</span> tái</b><small>máy móc<br><span class="han">两台电脑</span></small></div>
</div>`, cap:'Học lượng từ thành cặp với danh từ, giống “cái, quyển, chiếc” trong tiếng Việt. Số 2 trước lượng từ là <b>两</b>.'}],
 ex:[
  ['我要两杯咖啡。','Wǒ yào liǎng bēi kāfēi.','Cho tôi hai cốc cà phê.'],
  ['这个月我们买了三台电脑。','Zhège yuè wǒmen mǎi le sān tái diànnǎo.','Tháng này chúng tôi đã mua ba cái máy tính.'],
  ['那张桌子多少钱？','Nà zhāng zhuōzi duōshao qián?','Cái bàn kia bao nhiêu tiền?']
 ]};

GXT.zh[7]={t:'Đại từ nghi vấn giữ nguyên vị trí',
 fig:[{html:`<div class="gf-cols">
<div class="gf-col warn"><b>Hỏi</b><p><span class="han">你去</span><span class="gf-pill warn">哪儿</span>？</p><p><span class="gf-pill warn">谁</span><span class="han">是经理</span>？</p><p><span class="han">你</span><span class="gf-pill warn">几点</span><span class="han">下班</span>？</p></div>
<div class="gf-col good"><b>Trả lời: thay đúng chỗ đó</b><p><span class="han">我去</span><span class="gf-pill good">公司</span>。</p><p><span class="gf-pill good">王先生</span><span class="han">是经理</span>。</p><p><span class="han">我</span><span class="gf-pill good">六点</span><span class="han">下班</span>。</p></div>
</div>`, cap:'Từ để hỏi nằm đúng chỗ của câu trả lời, giống tiếng Việt (“đi <b>đâu</b>” → “đi <b>công ty</b>”). Không đảo lên đầu câu, không thêm 吗.'}],
 ex:[
  ['谁是你们的老板？','Shéi shì nǐmen de lǎobǎn?','Ai là sếp của các bạn?'],
  ['你几点下班？','Nǐ jǐ diǎn xiàbān?','Mấy giờ bạn tan làm?'],
  ['你们要多少件？','Nǐmen yào duōshao jiàn?','Bên anh cần bao nhiêu cái?']
 ]};

GXT.zh[8]={t:'Câu hỏi chính phản (V不V)',
 fig:[{html:`<div class="gf-cols">
<div class="gf-col ac"><b>Cách 1: thêm <span class="han">吗</span></b><p><span class="han">你去<b>吗</b>？</span></p><p><span class="han">贵<b>吗</b>？</span></p></div>
<div class="gf-col vio"><b>Cách 2: V <span class="han">不</span> V</b><p><span class="gf-pill vio">去</span><span class="gf-pill warn">不</span><span class="gf-pill vio">去</span>？</p><p><span class="gf-pill vio">有</span><span class="gf-pill warn">没</span><span class="gf-pill vio">有</span>？ <span class="mini">(<span class="han">有</span> dùng <span class="han">没</span>)</span></p></div>
<div class="gf-col bad"><b>✗ Không ghép hai cách</b><p><span class="han">你去不去吗？</span> ✗</p><p><span class="mini">Đã V<span class="han">不</span>V thì bỏ <span class="han">吗</span>.</span></p></div>
</div>`, cap:'Hai cách hỏi có/không cùng nghĩa. <b>V不V</b> nghe tự nhiên trong khẩu ngữ; chữ 不 ở giữa đọc nhẹ (bu).'}],
 ex:[
  ['你喜欢不喜欢这个游戏？','Nǐ xǐhuan bu xǐhuan zhège yóuxì?','Bạn có thích game này không?'],
  ['明天你有没有时间？','Míngtiān nǐ yǒu méiyǒu shíjiān?','Mai bạn có rảnh không?'],
  ['这件衣服贵不贵？','Zhè jiàn yīfu guì bu guì?','Bộ quần áo này có đắt không?']
 ]};

GXT.zh[9]={t:'Trợ từ 呢 — “còn … thì sao?”',
 fig:[{html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🔁</span><b><span class="han">我很好，你呢？</span></b><small>Hỏi lại cùng câu: “còn bạn?”</small></div>
<div class="gf-card vio"><span class="gf-ic">🔍</span><b><span class="han">我的钥匙呢？</span></b><small>Hỏi chỗ: “chìa khóa của tôi đâu rồi?”</small></div>
</div>`, cap:'<b>Danh từ/đại từ + 呢？</b> là câu hỏi ngắn. Có câu trước thì hiểu là “còn … thì sao?”, đứng một mình thì là “… đâu rồi?”.'}],
 ex:[
  ['我是越南人，你呢？','Wǒ shì Yuènán rén, nǐ ne?','Tôi là người Việt Nam, còn bạn?'],
  ['王经理呢？——他在开会。','Wáng jīnglǐ ne? — Tā zài kāihuì.','Quản lý Vương đâu rồi? — Anh ấy đang họp.'],
  ['我明天去，你们呢？','Wǒ míngtiān qù, nǐmen ne?','Mai tôi đi, còn các bạn?']
 ]};

GXT.zh[10]={t:'在 — “ở” và “đang”',
 fig:[{html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">📍</span><b><span class="han">在</span> = ở</b><small>động từ<br><span class="han">我在公司。</span><br>Tôi ở công ty.</small></div>
<div class="gf-card vio"><span class="gf-ic">🏢</span><b><span class="han">在</span> + nơi + V</b><small>làm gì ở đâu<br><span class="han">我在公司吃饭。</span><br>Tôi ăn cơm ở công ty.</small></div>
<div class="gf-card good"><span class="gf-ic">⏳</span><b><span class="han">在</span> + V = đang</b><small>đang làm<br><span class="han">我在吃饭。</span><br>Tôi đang ăn cơm.</small></div>
</div>`, cap:'Một chữ <b>在</b>, ba vai: “ở” (động từ), “ở…” trước động từ (giới từ), và “đang” (phó từ).'}],
 ex:[
  ['你现在在哪儿？','Nǐ xiànzài zài nǎr?','Bây giờ bạn đang ở đâu?'],
  ['他在开会，请等一下。','Tā zài kāihuì, qǐng děng yíxià.','Anh ấy đang họp, xin đợi một chút.'],
  ['我在网上买衣服。','Wǒ zài wǎngshàng mǎi yīfu.','Tôi mua quần áo trên mạng.']
 ]};

GXT.zh[11]={t:'Động từ năng nguyện: 会 · 能 · 可以 · 想',
 fig:[{html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🎓</span><b><span class="han">会</span> huì</b><small>biết (nhờ học)<br><span class="han">我会游泳。</span></small></div>
<div class="gf-card vio"><span class="gf-ic">💪</span><b><span class="han">能</span> néng</b><small>làm được (có điều kiện)<br><span class="han">我今天能加班。</span></small></div>
<div class="gf-card good"><span class="gf-ic">✅</span><b><span class="han">可以</span> kěyǐ</b><small>được phép<br><span class="han">这儿可以拍照吗？</span></small></div>
<div class="gf-card warn"><span class="gf-ic">💭</span><b><span class="han">想</span> xiǎng</b><small>muốn<br><span class="han">我想休息。</span></small></div>
</div>`, cap:'Cả bốn đứng <b>trước động từ chính</b>. Tiếng Việt đều có thể nói “được”, nên hãy hỏi: đã học (会), có điều kiện (能), hay được phép (可以)?'}],
 ex:[
  ['你会开车吗？','Nǐ huì kāichē ma?','Bạn biết lái xe không?'],
  ['我们下个星期能发货。','Wǒmen xià ge xīngqī néng fāhuò.','Tuần sau chúng tôi giao hàng được.'],
  ['我可以用一下你的电脑吗？','Wǒ kěyǐ yòng yíxià nǐ de diànnǎo ma?','Tôi dùng máy tính của bạn một chút được không?']
 ]};

GXT.zh[12]={t:'了 — hoàn thành và thay đổi',
 fig:[{html:`<div class="gf-cols">
<div class="gf-col ac"><b>✅ V + <span class="han">了</span>: việc đã xong</b><p><span class="gf-pill ac">我</span><span class="gf-pill good">发了</span><span class="gf-pill vio">两封邮件</span></p><p><span class="mini">Tôi đã gửi hai email. Thường có số lượng sau <span class="han">了</span>.</span></p></div>
<div class="gf-col vio"><b>🔄 Câu + <span class="han">了</span>: tình huống mới</b><p><span class="han">我会说汉语<b>了</b>！</span></p><p><span class="mini">Giờ tôi biết nói tiếng Trung rồi (trước thì chưa).</span></p></div>
<div class="gf-col bad"><b>✗ Bẫy hay gặp</b><p><span class="han">我没去了。</span> ✗</p><p><span class="han">我没去。</span> ✓</p><p><span class="mini">Đã có <span class="han">没</span> thì bỏ <span class="han">了</span>.</span></p></div>
</div>`, cap:'<b>了</b> sau động từ = hành động đã hoàn thành; <b>了</b> cuối câu = có thay đổi. Nó không phải dấu “thì quá khứ”.'}],
 ex:[
  ['昨天我们开了两个会。','Zuótiān wǒmen kāi le liǎng ge huì.','Hôm qua chúng tôi đã họp hai cuộc.'],
  ['他已经下班了。','Tā yǐjīng xiàbān le.','Anh ấy đã tan làm rồi.'],
  ['我现在不喝咖啡了。','Wǒ xiànzài bù hē kāfēi le.','Bây giờ tôi không uống cà phê nữa.']
 ]};

GXT.zh[13]={t:'过 — đã từng',
 fig:[{html:`<div class="gf-cols">
<div class="gf-col vio"><b>🧳 V + <span class="han">过</span>: đã từng</b><p><span class="han">我去<b>过</b>上海。</span></p><p><span class="mini">Ít nhất một lần trong đời, không cần nói khi nào.</span></p></div>
<div class="gf-col bad"><b>🚫 <span class="han">没</span> + V + <span class="han">过</span>: chưa từng</b><p><span class="han">我<b>没</b>去<b>过</b>上海。</span></p><p><span class="mini">Giữ <span class="han">过</span>, không thêm <span class="han">了</span>.</span></p></div>
<div class="gf-col ac"><b>📅 V + <span class="han">了</span>: việc cụ thể</b><p><span class="han">我昨天去<b>了</b>上海。</span></p><p><span class="mini">Một lần đi cụ thể, có mốc thời gian.</span></p></div>
</div>`, cap:'<b>过</b> kể kinh nghiệm (“đã từng”), <b>了</b> kể một việc cụ thể đã xong. Phủ định của 过 là <b>没…过</b>.'}],
 ex:[
  ['你玩过这个游戏吗？','Nǐ wán guo zhège yóuxì ma?','Bạn từng chơi game này chưa?'],
  ['我们以前跟这家工厂合作过。','Wǒmen yǐqián gēn zhè jiā gōngchǎng hézuò guo.','Trước đây chúng tôi từng hợp tác với nhà máy này.'],
  ['我没看过这个电影。','Wǒ méi kàn guo zhège diànyǐng.','Tôi chưa xem bộ phim này bao giờ.']
 ]};

GXT.zh[14]={t:'So sánh với 比',
 fig:[{html:`<div class="gf-flow">
<div class="gf-step good"><b>A <span class="han">比</span> B + tính từ</b>: <span class="han">这个<b>比</b>那个便宜。</span> <span class="mini">Cái này rẻ hơn cái kia.</span></div>
<div class="gf-down">↓</div>
<div class="gf-step ac">Thêm mức chênh <b>phía sau</b>: <span class="han">便宜<b>五块</b> · 便宜<b>一点儿</b> · 便宜<b>多了</b></span></div>
<div class="gf-down">↓</div>
<div class="gf-step bad">✗ <span class="han">这个比那个很便宜</span> <span class="mini">không đặt <span class="han">很</span>/<span class="han">非常</span> trước tính từ</span></div>
<div class="gf-down">↓</div>
<div class="gf-step vio">Phủ định dùng <b><span class="han">没有</span></b>: <span class="han">这个<b>没有</b>那个便宜。</span> <span class="mini">Cái này không rẻ bằng cái kia.</span></div>
</div>`, cap:'Câu 比: tính từ đứng trần, mọi con số “hơn bao nhiêu” đều đặt <b>sau</b> tính từ.'}],
 ex:[
  ['这次的价格比上次高。','Zhè cì de jiàgé bǐ shàng cì gāo.','Giá lần này cao hơn lần trước.'],
  ['他比我大两岁。','Tā bǐ wǒ dà liǎng suì.','Anh ấy hơn tôi hai tuổi.'],
  ['坐地铁比坐出租车快一点儿。','Zuò dìtiě bǐ zuò chūzūchē kuài yìdiǎnr.','Đi tàu điện ngầm nhanh hơn đi taxi một chút.']
 ]};

GXT.zh[15]={t:'Bổ ngữ trình độ 得',
 fig:[{html:`<div class="gf-flow">
<div class="gf-step ac"><b>Không có tân ngữ</b><br><span class="gf-pill ac">他</span><span class="gf-pill good">说</span><span class="gf-pill warn">得</span><span class="gf-pill vio">很快</span><br><span class="mini">Anh ấy nói nhanh. (tiếng Việt không có chữ nào ở giữa)</span></div>
<div class="gf-down">↓</div>
<div class="gf-step vio"><b>Có tân ngữ: lặp lại động từ</b><br><span class="gf-pill ac">他</span><span class="gf-pill good">说</span><span class="gf-pill">汉语</span><span class="gf-pill good">说</span><span class="gf-pill warn">得</span><span class="gf-pill vio">很好</span><br><span class="mini">Hoặc bỏ động từ đầu: <span class="han">他汉语说得很好。</span></span></div>
</div>`, cap:'Muốn nhận xét một hành động làm <b>thế nào</b>: động từ + <b>得</b> + (很) + tính từ. Tân ngữ không được chen giữa 说 và 得.'}],
 ex:[
  ['她跑得很快。','Tā pǎo de hěn kuài.','Cô ấy chạy rất nhanh.'],
  ['你今天来得很早。','Nǐ jīntiān lái de hěn zǎo.','Hôm nay bạn đến sớm nhỉ.'],
  ['他写报告写得很好。','Tā xiě bàogào xiě de hěn hǎo.','Anh ấy viết báo cáo rất tốt.']
 ]};

GXT.zh[16]={t:'正在 / 着 — đang và trạng thái',
 fig:[{html:`<div class="gf-cols">
<div class="gf-col ac"><b>🎬 <span class="han">正在</span> + V: hành động đang diễn ra</b><p><span class="han">他<b>正在</b>开会。</span> <span class="mini">Anh ấy đang họp.</span></p><p><span class="han">工厂<b>正在</b>生产。</span> <span class="mini">Nhà máy đang sản xuất.</span></p></div>
<div class="gf-col vio"><b>🖼️ V + <span class="han">着</span>: trạng thái giữ nguyên</b><p><span class="han">灯开<b>着</b>。</span> <span class="mini">Đèn đang bật.</span></p><p><span class="han">她穿<b>着</b>红衣服。</span> <span class="mini">Cô ấy đang mặc áo đỏ.</span></p></div>
</div>`, cap:'<b>正在</b> giống một đoạn phim đang chạy; <b>着</b> giống một bức ảnh chụp trạng thái sau hành động.'}],
 ex:[
  ['工厂正在生产你们的订单。','Gōngchǎng zhèngzài shēngchǎn nǐmen de dìngdān.','Nhà máy đang sản xuất đơn hàng của bên anh.'],
  ['她穿着一件红色的衣服。','Tā chuān zhe yí jiàn hóngsè de yīfu.','Cô ấy mặc một chiếc áo màu đỏ.'],
  ['电脑开着，你用吧。','Diànnǎo kāi zhe, nǐ yòng ba.','Máy tính đang mở đấy, bạn dùng đi.']
 ]};

GXT.zh[17]={t:'要…了 — sắp',
 fig:[{html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">⏳</span><b><span class="han">要…了</span></b><small>sắp<br><span class="han">要下雨了。</span></small></div>
<div class="gf-card warn"><span class="gf-ic">⚡</span><b><span class="han">快要…了</span></b><small>sắp lắm rồi<br><span class="han">快要下班了。</span></small></div>
<div class="gf-card good"><span class="gf-ic">📅</span><b>mốc + <span class="han">就要…了</span></b><small>có thời gian cụ thể<br><span class="han">明天就要考试了。</span></small></div>
<div class="gf-card bad"><span class="gf-ic">🚫</span><b><span class="han">明天快要…了</span></b><small>sai: có mốc thời gian thì không dùng <span class="han">快要</span></small></div>
</div>`, cap:'Ba cách nói “sắp”, cả ba đều cần <b>了</b> cuối câu. Có mốc thời gian thì chọn <b>就要…了</b>.'}],
 ex:[
  ['快要下班了。','Kuài yào xiàbān le.','Sắp tan làm rồi.'],
  ['货下个星期就要到了。','Huò xià ge xīngqī jiù yào dào le.','Tuần sau là hàng đến rồi.'],
  ['新游戏要上线了。','Xīn yóuxì yào shàngxiàn le.','Game mới sắp ra mắt rồi.']
 ]};

GXT.zh[18]={t:'因为…所以… / 虽然…但是…',
 fig:[{html:`<div class="gf-cols">
<div class="gf-col ac"><b>Nguyên nhân → kết quả</b><p><span class="gf-pill ac">因为</span> nguyên nhân，<span class="gf-pill good">所以</span> kết quả</p><p><span class="gf-pill ac">Vì</span> … <span class="gf-pill good">nên</span> …</p></div>
<div class="gf-col vio"><b>Trái ý</b><p><span class="gf-pill vio">虽然</span> A，<span class="gf-pill warn">但是</span> B</p><p><span class="gf-pill vio">Tuy</span> … <span class="gf-pill warn">nhưng</span> …</p></div>
</div>`, cap:'Ráp từng chữ với tiếng Việt: trật tự giống hệt. Có thể dùng cả cặp hoặc chỉ một vế (所以…, 但是…).'}],
 ex:[
  ['因为价格太高，所以客户没买。','Yīnwèi jiàgé tài gāo, suǒyǐ kèhù méi mǎi.','Vì giá quá cao nên khách hàng không mua.'],
  ['虽然这个游戏很难，但是很好玩。','Suīrán zhège yóuxì hěn nán, dànshì hěn hǎowán.','Tuy game này khó nhưng rất vui.'],
  ['因为今天要加班，所以我不能去。','Yīnwèi jīntiān yào jiābān, suǒyǐ wǒ bù néng qù.','Vì hôm nay phải tăng ca nên tôi không đi được.']
 ]};

GXT.zh[19]={t:'从…到… và 离',
 fig:[{html:`<div class="gf-cols">
<div class="gf-col ac"><b>🕘 → 🕔 <span class="han">从</span> A <span class="han">到</span> B: từ A đến B</b><p><span class="han"><b>从</b>星期一<b>到</b>星期五</span></p><p><span class="han"><b>从</b>河内<b>到</b>北京</span></p><p><span class="mini">Khoảng thời gian hoặc quãng đường.</span></p></div>
<div class="gf-col vio"><b>📍 ↔ 📍 A <span class="han">离</span> B + <span class="han">远</span>/<span class="han">近</span></b><p><span class="gf-pill ac">我家</span><span class="gf-pill vio">离</span><span class="gf-pill ac">公司</span><span class="gf-pill good">很近</span></p><p><span class="mini">Nhà tôi cách công ty rất gần. <span class="han">远</span>/<span class="han">近</span> đứng cuối, sau B.</span></p></div>
</div>`, cap:'<b>从…到…</b> nói điểm đầu và điểm cuối; <b>离</b> nói hai nơi cách nhau xa hay gần.'}],
 ex:[
  ['从河内到北京要多长时间？','Cóng Hénèi dào Běijīng yào duō cháng shíjiān?','Từ Hà Nội đến Bắc Kinh mất bao lâu?'],
  ['工厂离港口不远。','Gōngchǎng lí gǎngkǒu bù yuǎn.','Nhà máy cách cảng không xa.'],
  ['我们从星期一到星期五上班。','Wǒmen cóng xīngqīyī dào xīngqīwǔ shàngbān.','Chúng tôi làm việc từ thứ Hai đến thứ Sáu.']
 ]};

GXT.zh[20]={t:'Nhấn mạnh 是…的',
 fig:[{html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🕒</span><b>Khi nào</b><small><span class="han">我是昨天来的。</span></small></div>
<div class="gf-card vio"><span class="gf-ic">📍</span><b>Ở đâu</b><small><span class="han">这是在上海买的。</span></small></div>
<div class="gf-card good"><span class="gf-ic">🚕</span><b>Bằng gì</b><small><span class="han">我是坐出租车来的。</span></small></div>
<div class="gf-card warn"><span class="gf-ic">👥</span><b>Với ai</b><small><span class="han">我是跟朋友来的。</span></small></div>
</div>`, cap:'Việc <b>đã xảy ra</b> rồi, chỉ hỏi hoặc nhấn mạnh chi tiết: kẹp chi tiết đó giữa <b>是</b> và <b>的</b>.'}],
 ex:[
  ['这件衣服是在网上买的。','Zhè jiàn yīfu shì zài wǎngshàng mǎi de.','Bộ quần áo này mua trên mạng đấy.'],
  ['你是什么时候来中国的？','Nǐ shì shénme shíhou lái Zhōngguó de?','Bạn đến Trung Quốc từ khi nào?'],
  ['我是跟同事一起来的。','Wǒ shì gēn tóngshì yìqǐ lái de.','Tôi đến cùng đồng nghiệp.']
 ]};

GXT.zh[21]={t:'Động từ lặp lại / 一下 — làm thử, làm một chút',
 fig:[{html:`<div class="gf-cols">
<div class="gf-col ac"><b>Động từ 1 âm tiết</b><p><span class="han">看</span> → <span class="gf-pill ac">看看</span> / <span class="gf-pill ac">看一下</span></p><p><span class="han">试</span> → <span class="gf-pill ac">试试</span> / <span class="gf-pill ac">试一下</span></p></div>
<div class="gf-col vio"><b>Động từ 2 âm tiết: ABAB</b><p><span class="han">休息</span> → <span class="gf-pill good">休息休息</span> ✓</p><p><span class="gf-pill bad">休休息息</span> ✗</p></div>
</div>`, cap:'Lặp động từ hoặc thêm <b>一下</b> làm câu nhẹ nhàng, lịch sự: “xem thử”, “nghỉ một chút”.'}],
 ex:[
  ['你试试这件衣服。','Nǐ shìshi zhè jiàn yīfu.','Bạn mặc thử bộ này xem.'],
  ['我们讨论讨论这个问题吧。','Wǒmen tǎolùn tǎolùn zhège wèntí ba.','Chúng ta bàn qua vấn đề này nhé.'],
  ['你帮我看一下这个报告。','Nǐ bāng wǒ kàn yíxià zhège bàogào.','Bạn xem giúp tôi báo cáo này một chút.']
 ]};

GXT.zh[22]={t:'太…了 và 非常',
 fig:[{html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🙂</span><b><span class="han">很贵</span></b><small>đắt (trung tính)</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card vio"><span class="gf-ic">😮</span><b><span class="han">非常贵</span></b><small>vô cùng đắt</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card bad"><span class="gf-ic">😱</span><b><span class="han">太贵了！</span></b><small>đắt quá! (cảm xúc mạnh)</small></div>
</div>`, cap:'Mức độ tăng dần. <b>太…了</b> là lời cảm thán, nhớ có <b>了</b>; <b>非常</b> dùng được cả trong văn viết, báo cáo.'}],
 ex:[
  ['你的汉语太好了！','Nǐ de Hànyǔ tài hǎo le!','Tiếng Trung của bạn giỏi quá!'],
  ['这个关卡太难了。','Zhège guānkǎ tài nán le.','Màn này khó quá.'],
  ['今天的会议非常重要。','Jīntiān de huìyì fēicháng zhòngyào.','Cuộc họp hôm nay vô cùng quan trọng.']
 ]};

GXT.zh[23]={t:'Câu liên động — làm A để/để rồi làm B',
 fig:[{html:`<div class="gf-cols">
<div class="gf-col ac"><b>V1 = cách đi → V2</b><p><span class="gf-pill ac">他</span><span class="gf-pill vio">坐飞机</span><span class="gf-pill good">去上海</span></p><p><span class="mini">Anh ấy đi máy bay đến Thượng Hải.</span></p></div>
<div class="gf-col vio"><b>V1 = đi đâu → V2 = để làm gì</b><p><span class="gf-pill ac">我</span><span class="gf-pill vio">去工厂</span><span class="gf-pill good">看样品</span></p><p><span class="mini">Tôi đến nhà máy xem hàng mẫu.</span></p></div>
</div>`, cap:'Các động từ xếp theo <b>đúng trình tự</b> việc xảy ra, không cần từ nối, y như tiếng Việt.'}],
 ex:[
  ['我去银行换钱。','Wǒ qù yínháng huàn qián.','Tôi đi ngân hàng đổi tiền.'],
  ['明天我们去工厂看样品。','Míngtiān wǒmen qù gōngchǎng kàn yàngpǐn.','Mai chúng tôi đến nhà máy xem hàng mẫu.'],
  ['他每天骑自行车上班。','Tā měitiān qí zìxíngchē shàngbān.','Ngày nào anh ấy cũng đạp xe đi làm.']
 ]};

GXT.zh[24]={t:'Xem trước HSK3: câu chữ 把',
 fig:[{html:`<div class="gf-flow">
<div class="gf-step"><b>Câu thường</b>: <span class="gf-pill ac">我</span><span class="gf-pill good">发了</span><span class="gf-pill vio">报告</span> <span class="mini">S + V + O</span></div>
<div class="gf-down">↓ đưa tân ngữ lên trước</div>
<div class="gf-step good"><b>Câu <span class="han">把</span></b>: <span class="gf-pill ac">我</span><span class="gf-pill warn">把</span><span class="gf-pill vio">报告</span><span class="gf-pill good">发给你了</span> <span class="mini">S + <span class="han">把</span> + O + V + phần thêm</span></div>
<div class="gf-down">↓</div>
<div class="gf-step bad">✗ <span class="han">我把报告发。</span> <span class="mini">Động từ không đứng trơ trọi, cần <span class="han">了</span> / <span class="han">给你</span> / <span class="han">完…</span></span></div>
</div>`, cap:'Hình dung “<b>đem</b> cái X đi làm gì đó”: 把 + đồ vật, rồi động từ + kết quả xử lý.'}],
 ex:[
  ['请把护照给我。','Qǐng bǎ hùzhào gěi wǒ.','Xin đưa hộ chiếu cho tôi.'],
  ['我把文件放在桌子上了。','Wǒ bǎ wénjiàn fàng zài zhuōzi shang le.','Tôi để tài liệu trên bàn rồi.'],
  ['你把价格再算一下。','Nǐ bǎ jiàgé zài suàn yíxià.','Bạn tính lại giá một lần nữa đi.']
 ]};

/* ===== Lộ trình 12 tuần: HSK1 ~ tuần 6, HSK2 + tiếng Trung công việc ~ tuần 12 ===== */
GXP.zh=[
 {t:'Tuần 1 · Pinyin và 4 thanh điệu', x:[
  ['Nghe và đọc theo 4 thanh + thanh nhẹ với mā má mǎ mà ma, 10 phút mỗi ngày', ['v:phatam>4 thanh + thanh nhẹ|Bảng 4 thanh + thanh nhẹ', 'b:phatam@#zp-drill|Luyện nghe thanh điệu']],
  ['Học 21 thanh mẫu, chú ý các cặp người Việt dễ nhầm: zh/z, ch/c, q/x, r', ['v:phatam>21 thanh mẫu|21 thanh mẫu', 'v:phatam>Lỗi người Việt hay mắc|Lỗi người Việt hay mắc']],
  ['Đọc to bảng vận mẫu, mỗi ngày một hàng, ghi âm lại để tự so', ['v:phatam>Vận mẫu|Bảng vận mẫu']],
  ['Làm bài nghe đoán thanh mỗi ngày đến khi đúng trên 80%', ['q:tone|Đoán thanh 1 âm']]
 ]},
 {t:'Tuần 2 · Biến điệu và nét chữ đầu tiên', x:[
  ['Học biến điệu của 不, 一 và hai thanh 3 liền nhau, đọc to các ví dụ', ['v:phatam>Biến điệu|Quy tắc biến điệu']],
  ['Luyện nghe cặp thanh của từ hai âm tiết, 10 câu mỗi ngày', ['q:tone2|Nghe cặp thanh']],
  ['Học 8 quy tắc thứ tự nét, xem nét động rồi tự viết 5 chữ đơn giản (八, 大, 不…)', ['v:chuhan>8 quy tắc thứ tự nét|8 quy tắc thứ tự nét', 'b:chuhan@#hw-anim|Xem cách viết từng nét']],
  ['Học 25 từ HSK1 nhóm 1 bằng thẻ nhớ (chọn “Nhóm 1”), 15 phút mỗi ngày', ['c:HSK1|Thẻ nhớ HSK 1']]
 ]},
 {t:'Tuần 3 · Bộ thủ và câu đầu tiên', x:[
  ['Học 40 bộ thủ hay gặp, mỗi ngày 8 bộ, đoán nghĩa chữ mới qua bộ', ['v:chuhan>40 bộ thủ hay gặp|40 bộ thủ hay gặp']],
  ['Câu 是 và câu tính từ 很: đọc bài, rồi làm ngay bài điền', ['g:0|Bài 是 — A là B', 'g:1|Bài 很 + tính từ', 'gf:1|Điền từ: câu tính từ 很']],
  ['Câu hỏi 吗 và 呢: đặt 5 câu hỏi về bản thân rồi tự trả lời', ['g:2|Bài câu hỏi 吗', 'g:9|Bài 呢 — còn bạn?', 'gf:2|Điền từ: câu hỏi 吗']],
  ['Nghe hội thoại Làm quen 3 lần, rồi nói nhại theo từng câu', ['dl:0|Hội thoại: Làm quen', 'b:hoithoai@#d-shadow|Nói nhại có khoảng dừng']],
  ['Thẻ nhớ HSK1 nhóm 2 (từ 26–50), ôn lại nhóm 1', ['c:HSK1|Ôn thẻ HSK 1 nhóm 2']]
 ]},
 {t:'Tuần 4 · Trật tự câu và phủ định', x:[
  ['Phân biệt 不 và 没, làm bài điền đến khi đúng hết', ['g:3|Bài 不 và 没', 'gf:3|Điền từ: 不 hay 没']],
  ['Định ngữ 的 và trật tự thời gian, nơi chốn: viết 5 câu về lịch làm việc của bạn', ['g:4|Bài 的 — định ngữ đứng trước', 'g:5|Bài trật tự thời gian, nơi chốn', 'gf:5|Điền từ: trật tự câu']],
  ['Học lượng từ 个, 本, 件, 杯…, mỗi lượng từ đặt 2 cụm', ['g:6|Bài lượng từ', 'gf:6|Điền từ: lượng từ']],
  ['Thẻ nhớ HSK1 nhóm 3–4, rồi làm 20 câu chọn nghĩa mỗi ngày', ['c:HSK1|Thẻ nhớ HSK 1 nhóm 3–4', 'q:mean/HSK1|Chọn nghĩa từ HSK 1']],
  ['Nghe hội thoại Mua sắm, tập hỏi giá bằng 多少钱', ['dl:2|Hội thoại: Mua sắm, mặc cả']]
 ]},
 {t:'Tuần 5 · Hỏi đáp, 在 và động từ năng nguyện', x:[
  ['Từ để hỏi và câu V不V: đổi 5 câu 吗 thành V不V', ['g:7|Bài từ để hỏi', 'g:8|Bài câu hỏi V不V', 'gf:8|Điền từ: V不V']],
  ['在 (ở / đang) và 会 · 能 · 可以 · 想: mỗi từ đặt 2 câu về công việc', ['g:10|Bài 在 — ở và đang', 'g:11|Bài 会 · 能 · 可以 · 想', 'gf:11|Điền từ: 会 能 可以 想']],
  ['Nghe hai hội thoại Hẹn gặp và Ở nhà hàng, đóng vai người hỏi', ['dl:1|Hội thoại: Hẹn gặp', 'dl:3|Hội thoại: Ở nhà hàng']],
  ['Thẻ nhớ HSK1 nhóm 5–6, rồi nghe từ chọn chữ 20 câu', ['c:HSK1|Thẻ nhớ HSK 1 nhóm 5–6', 'q:listen/HSK1|Nghe chọn chữ HSK 1']],
  ['Tập viết tay 10 chữ HSK1 hay gặp nhất: xem nét rồi tự viết', ['w:HSK1|Danh sách từ HSK 1', 'b:chuhan@#hw-quiz|Tự viết chữ Hán']]
 ]},
 {t:'Tuần 6 · 了 và mốc HSK 1', x:[
  ['Học 了 (hoàn thành, thay đổi), viết 5 câu về việc hôm qua', ['g:12|Bài 了 — hoàn thành', 'gf:12|Điền từ: 了']],
  ['Sắp xếp câu và điền chỗ trống HSK1, 20 câu mỗi loại', ['q:order/HSK1|Sắp xếp câu HSK 1', 'q:fill/HSK1|Điền chỗ trống HSK 1']],
  ['Kiểm tra mốc HSK1: 30 câu chọn nghĩa + 30 câu nghe, trên 80% là đạt', ['q:mean/HSK1|Thi thử: nghĩa HSK 1', 'q:listen/HSK1|Thi thử: nghe HSK 1']],
  ['Làm lại các từ hay sai cho tới khi danh sách trống', ['q:wrong|Ôn từ hay sai']],
  ['Nghe hội thoại Đi taxi, nói nhại không nhìn chữ', ['dl:4|Hội thoại: Đi taxi ra sân bay']]
 ]},
 {t:'Tuần 7 · Vào HSK 2: 过 và 比', x:[
  ['Bắt đầu từ HSK2: 25 từ mỗi ngày bằng thẻ nhớ, lướt danh sách trước', ['w:HSK2|Danh sách từ HSK 2', 'c:HSK2|Thẻ nhớ HSK 2']],
  ['Học 过 (đã từng), kể 5 nơi bạn đã/chưa từng đến', ['g:13|Bài 过 — đã từng', 'gf:13|Điền từ: 过']],
  ['So sánh với 比: so giá 3 sản phẩm bất kỳ', ['g:14|Bài so sánh 比', 'gf:14|Điền từ: câu 比']],
  ['Chọn pinyin đúng cho từ HSK2, 20 câu mỗi ngày', ['q:pinyin/HSK2|Chọn pinyin HSK 2']]
 ]},
 {t:'Tuần 8 · 得, 正在 / 着 và 要…了', x:[
  ['Bổ ngữ 得: nhận xét 5 việc đồng nghiệp làm tốt', ['g:15|Bài bổ ngữ 得', 'gf:15|Điền từ: 得']],
  ['正在 / 着 và 要…了: mô tả văn phòng của bạn lúc này', ['g:16|Bài 正在 / 着', 'g:17|Bài 要…了 — sắp', 'gf:17|Điền từ: 要…了']],
  ['Hội thoại Phỏng vấn xin việc: nghe, rồi tập trả lời bằng thông tin của bạn', ['dl:5|Hội thoại: Phỏng vấn xin việc', 'b:hoithoai@#d-shadow|Nói nhại theo bài']],
  ['Ôn thẻ HSK2 và làm 20 câu nhìn nghĩa chọn chữ', ['c:HSK2|Ôn thẻ HSK 2', 'q:han/HSK2|Chọn chữ Hán HSK 2']]
 ]},
 {t:'Tuần 9 · Nối câu: 因为, 从…到, 是…的', x:[
  ['因为…所以… / 虽然…但是…: viết 3 câu giải thích lý do đi muộn', ['g:18|Bài 因为…所以 / 虽然…但是', 'gf:18|Điền từ: từ nối']],
  ['从…到… và 离: nói giờ làm và đường từ nhà đến công ty', ['g:19|Bài 从…到… và 离', 'gf:19|Điền từ: 从 到 离']],
  ['是…的: kể bạn đến nơi làm việc khi nào, bằng gì, với ai', ['g:20|Bài nhấn mạnh 是…的', 'gf:20|Điền từ: 是…的']],
  ['Nghe từ HSK2 chọn chữ 20 câu, rồi sắp xếp câu 10 câu', ['q:listen/HSK2|Nghe chọn chữ HSK 2', 'q:order/HSK2|Sắp xếp câu HSK 2']]
 ]},
 {t:'Tuần 10 · Nói mềm và họp số liệu game', x:[
  ['Lặp động từ / 一下, 太…了 và 非常: viết 5 câu nhờ vả lịch sự', ['g:21|Bài 看看 / 看一下', 'g:22|Bài 太…了 và 非常', 'gf:21|Điền từ: làm thử, một chút']],
  ['Câu liên động: kể lịch trình một ngày đi công tác', ['g:23|Bài câu liên động', 'gf:23|Điền từ: câu liên động']],
  ['Học từ vựng Công việc & Game bằng thẻ nhớ, 20 từ mỗi ngày', ['w:CV|Từ vựng Công việc & Game', 'c:CV|Thẻ nhớ Công việc & Game']],
  ['Hội thoại Họp số liệu game: nghe cả bài, rồi nói nhại phần báo cáo số liệu', ['dl:7|Hội thoại: Họp số liệu game', 'b:hoithoai@#d-shadow|Nói nhại phần báo cáo']]
 ]},
 {t:'Tuần 11 · Nhà máy và xuất nhập khẩu', x:[
  ['Học từ vựng Xuất nhập khẩu (FOB, MOQ, giao hàng…), 20 từ mỗi ngày', ['w:XNK|Từ vựng Xuất nhập khẩu', 'c:XNK|Thẻ nhớ Xuất nhập khẩu']],
  ['Hội thoại Giục đơn hàng: tập hỏi ngày giao và báo lỗi hàng mẫu', ['dl:6|Hội thoại: Giục đơn nhà máy']],
  ['Hội thoại Đàm phán XNK: đóng vai bên mua, hỏi giá FOB và MOQ', ['dl:8|Hội thoại: Đàm phán XNK']],
  ['Xem trước câu 把, câu rất hay gặp trong email công việc', ['g:24|Bài câu chữ 把', 'gf:24|Điền từ: câu 把']],
  ['Chọn nghĩa từ Công việc & Game và Xuất nhập khẩu, 20 câu mỗi bộ', ['q:mean/CV|Chọn nghĩa: Công việc', 'q:mean/XNK|Chọn nghĩa: Xuất nhập khẩu']]
 ]},
 {t:'Tuần 12 · Ôn tập và thi thử', x:[
  ['Thi thử HSK2: điền chỗ trống và nghe chọn chữ, 30 câu mỗi phần', ['q:fill/HSK2|Thi thử: điền từ HSK 2', 'q:listen/HSK2|Thi thử: nghe HSK 2']],
  ['Làm lại 3 điểm ngữ pháp hay sai nhất: 不/没, 了, 比', ['gf:3|Làm lại: 不 / 没', 'gf:12|Làm lại: 了', 'gf:14|Làm lại: 比']],
  ['Nghe lại 3 hội thoại công việc, nói nhại không bật pinyin', ['dl:6|Nghe lại: Giục đơn hàng', 'dl:7|Nghe lại: Họp game', 'dl:8|Nghe lại: Đàm phán XNK']],
  ['Ôn toàn bộ từ: chọn pinyin rồi xóa sạch danh sách từ hay sai', ['q:pinyin/ALL|Chọn pinyin: tất cả từ', 'q:wrong|Dọn sạch từ hay sai']]
 ]}
];
