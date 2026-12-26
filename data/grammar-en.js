const GA=[],GAX={};

/* ga_A.js */
/* ===== Ngữ pháp A–Z · Nhóm A: Danh từ, từ hạn định & từ loại ===== */

GA.push({
 id:'countable', g:'A', t:'Danh từ đếm được & không đếm được', lv:'A1–A2',
 sum:'Phân biệt hai loại danh từ, cách tạo số nhiều và các danh từ không đếm được hay gặp.',
 html:`<p>Tiếng Anh chia danh từ thành hai loại: <b>đếm được</b> (có số ít, số nhiều) và <b>không đếm được</b> (chỉ có một dạng). Loại danh từ quyết định bạn dùng a/an hay không, có thêm -s hay không, dùng many hay much, động từ số ít hay số nhiều.</p>

<h3>1 · Hai loại danh từ</h3>
<div class="tw"><table>
<tr><th>Loại</th><th>Đặc điểm</th><th>Ví dụ</th></tr>
<tr><td><b>Đếm được</b></td><td>Có a/an ở số ít, có dạng số nhiều, đi với <i>many, few, a number of</i></td><td>a book → two books · a student → many students</td></tr>
<tr><td><b>Không đếm được</b></td><td>Không có a/an, không thêm -s, động từ chia số ít, đi với <i>much, little, an amount of</i></td><td>water, money, time, information, advice</td></tr>
</table></div>
<div class="note g">Danh từ đếm được số ít <b>không bao giờ đứng một mình</b>: luôn cần <i>a/an, the, my, this, every…</i> phía trước.</div>

<h3>2 · Cách tạo số nhiều</h3>
<div class="tw"><table>
<tr><th>Quy tắc</th><th>Ví dụ</th></tr>
<tr><td>Thông thường: thêm <b>-s</b></td><td>book → books · car → cars</td></tr>
<tr><td>Tận cùng -s, -ss, -sh, -ch, -x, -z: thêm <b>-es</b></td><td>bus → buses · class → classes · watch → watches · box → boxes</td></tr>
<tr><td>Phụ âm + y → <b>-ies</b></td><td>city → cities · study → studies <span class="mini">(nguyên âm + y giữ nguyên: day → days, key → keys)</span></td></tr>
<tr><td>Một số từ -f/-fe → <b>-ves</b></td><td>life → lives · knife → knives · half → halves <span class="mini">(nhưng roof → roofs, belief → beliefs)</span></td></tr>
<tr><td>Phụ âm + o: nhiều từ thêm <b>-es</b></td><td>potato → potatoes · hero → heroes <span class="mini">(nhưng photo → photos, piano → pianos)</span></td></tr>
<tr><td>Bất quy tắc</td><td>man → men · woman → women · child → children · person → people · foot → feet · tooth → teeth · mouse → mice</td></tr>
<tr><td>Số ít = số nhiều</td><td>sheep · fish · deer · species · series · means</td></tr>
<tr><td>Gốc Latin/Hy Lạp</td><td>phenomenon → phenomena · criterion → criteria · analysis → analyses · crisis → crises</td></tr>
</table></div>

<h3>3 · Danh từ không đếm được hay gặp</h3>
<p>Nhiều từ này đếm được trong tiếng Việt (một lời khuyên, hai thông tin) nhưng <b>không đếm được</b> trong tiếng Anh:</p>
<div class="en">information · advice · equipment · furniture · luggage · research · knowledge · evidence · homework · news · traffic · feedback · progress · software · scenery</div>
<div class="en">Muốn đếm, dùng từ chỉ đơn vị: <b>a piece of</b> advice · two <b>pieces of</b> information · <b>an item of</b> news · <b>a bottle of</b> water</div>
<div class="en">The news <b>is</b> good. <span class="mini">(news tận cùng -s nhưng là danh từ không đếm được, động từ số ít)</span></div>

<h3>4 · Một từ, hai nghĩa</h3>
<div class="tw"><table>
<tr><th>Từ</th><th>Không đếm được</th><th>Đếm được</th></tr>
<tr><td>time</td><td>I don’t have much <b>time</b>. <span class="mini">(thời gian)</span></td><td>I’ve been there three <b>times</b>. <span class="mini">(lần)</span></td></tr>
<tr><td>experience</td><td>She has a lot of <b>experience</b>. <span class="mini">(kinh nghiệm)</span></td><td>It was <b>an amazing experience</b>. <span class="mini">(trải nghiệm)</span></td></tr>
<tr><td>paper</td><td>a sheet of <b>paper</b> <span class="mini">(giấy)</span></td><td>a <b>paper</b> on climate change <span class="mini">(bài báo, tờ báo)</span></td></tr>
<tr><td>room</td><td>There’s no <b>room</b> for a desk. <span class="mini">(chỗ trống)</span></td><td>a hotel <b>room</b> <span class="mini">(căn phòng)</span></td></tr>
</table></div>
<div class="note"><b>people</b> là số nhiều của person: People <b>are</b>… · <b>police</b> và <b>cattle</b> luôn đi với động từ số nhiều.</div>

<h3>5 · Lỗi người Việt hay mắc</h3>
<p>Tiếng Việt không đổi hình danh từ ("một sinh viên", "nhiều sinh viên"), nên rất dễ quên -s hoặc thêm -s vào từ không đếm được.</p>
<div class="en bad">Many <b>student</b> face this problem.</div>
<div class="en good">Many <b>students</b> face this problem.</div>
<div class="en bad">She gave me many useful <b>advices</b>.</div>
<div class="en good">She gave me a lot of useful <b>advice</b>.</div>
<div class="en bad">The <b>informations are</b> on the website.</div>
<div class="en good">The <b>information is</b> on the website.</div>
<div class="en bad">It is one of the best <b>university</b> in Asia.</div>
<div class="en good">It is one of the best <b>universities</b> in Asia. <span class="mini">(one of + danh từ số nhiều)</span></div>
<div class="note v"><b>IELTS:</b> khi nói chung trong Writing Task 2, dùng danh từ số nhiều không mạo từ: <i>Children who spend hours on screens…</i>, <i>Governments should…</i>. Soát lại mọi danh từ đếm được: đã có -s hoặc a/an/the chưa.</div>
<div class="note g"><b>Nhớ nhanh:</b> đếm được số ít → cần a/an/the/my · số nhiều → thêm -s · không đếm được → không a/an, không -s, động từ số ít.</div>`,
 q:[
  {q:'She gave me some useful ___ about the interview.',o:['advices','an advice','advice','advise'],a:2,e:'advice là danh từ không đếm được: không thêm -s, không dùng an. advise là động từ.'},
  {q:'Chọn câu đúng.',o:['The news is very worrying.','The news are very worrying.','The new is very worrying.'],a:0,e:'news là danh từ không đếm được dù tận cùng -s, nên động từ chia số ít (is).'},
  {q:'Tìm lỗi sai: "Many child in rural areas have to walk to school."',o:['Many','child','have to','walk'],a:1,e:'many đi với danh từ số nhiều; số nhiều của child là children.'},
  {q:'We need to buy some new ___ for the office.',o:['furnitures','a furniture','furniture'],a:2,e:'furniture không đếm được. Muốn đếm phải nói a piece of furniture.'},
  {q:'There are three main ___ for choosing a supplier.',o:['criterion','criterias','criterions','criteria'],a:3,e:'criterion (số ít) → criteria (số nhiều). criterias là lỗi thêm -s thừa.'},
  {q:'Chọn câu đúng.',o:['How much experiences do you have in sales?','How much experience do you have in sales?','How many experience do you have in sales?'],a:1,e:'experience nghĩa là kinh nghiệm thì không đếm được, nên dùng how much và không thêm -s.'}
 ]
});

GA.push({
 id:'articles', g:'A', t:'Mạo từ a / an / the / không mạo từ', lv:'A1–B2',
 sum:'Khi nào dùng a/an, khi nào dùng the, khi nào không dùng mạo từ.',
 html:`<p>Tiếng Việt không có mạo từ, nên đây là lỗi phổ biến nhất của người Việt. Hãy bắt đầu từ một luật: <b>danh từ đếm được số ít luôn cần một từ hạn định</b> (a/an, the, my, this…). Sau đó mới hỏi: người nghe đã biết đó là cái nào chưa?</p>

<h3>1 · a / an</h3>
<p>Dùng với danh từ đếm được số ít, khi nhắc lần đầu hoặc khi không chỉ rõ cái nào.</p>
<div class="en">I bought <b>a</b> laptop yesterday. <span class="mini">(nhắc lần đầu)</span></div>
<div class="en">She is <b>an</b> engineer. <span class="mini">(nghề nghiệp luôn có a/an)</span></div>
<div class="en">I go to the gym three times <b>a</b> week. <span class="mini">(a = mỗi)</span></div>
<div class="note g">Chọn a hay an theo <b>âm đầu</b>, không theo chữ cái: <b>an</b> hour, <b>an</b> honest man, <b>an</b> MBA · <b>a</b> university, <b>a</b> European country, <b>a</b> one-way ticket.</div>

<h3>2 · the</h3>
<div class="tw"><table>
<tr><th>Dùng the khi</th><th>Ví dụ</th></tr>
<tr><td>Đã nhắc trước đó</td><td>I bought a laptop. <b>The</b> laptop is very light.</td></tr>
<tr><td>Chỉ có một, hoặc ai cũng biết là cái nào</td><td><b>the</b> sun · <b>the</b> internet · <b>the</b> government · Close <b>the</b> door, please.</td></tr>
<tr><td>Có cụm xác định phía sau</td><td><b>the</b> role of technology · <b>the</b> man who called you</td></tr>
<tr><td>So sánh nhất, số thứ tự, only, same</td><td><b>the</b> best · <b>the</b> first time · <b>the</b> only option · <b>the</b> same</td></tr>
<tr><td>the + tính từ = một nhóm người</td><td><b>the</b> rich · <b>the</b> elderly · <b>the</b> unemployed</td></tr>
<tr><td>Một số tên riêng</td><td><b>the</b> Mekong · <b>the</b> Pacific · <b>the</b> Alps · <b>the</b> UK · <b>the</b> USA · <b>the</b> Philippines</td></tr>
<tr><td>Thập kỷ, nhạc cụ</td><td>in <b>the</b> 1990s · play <b>the</b> piano</td></tr>
</table></div>

<h3>3 · Không dùng mạo từ</h3>
<div class="tw"><table>
<tr><th>Trường hợp</th><th>Ví dụ</th></tr>
<tr><td>Danh từ số nhiều hoặc không đếm được, nói chung</td><td><b>Cars</b> cause pollution. · <b>Water</b> is essential. · <b>Education</b> matters.</td></tr>
<tr><td>Tên người, đa số quốc gia, thành phố, châu lục</td><td>Vietnam · Hanoi · Asia · Mr Nam</td></tr>
<tr><td>Bữa ăn, môn học, ngôn ngữ, môn thể thao</td><td>have <b>breakfast</b> · study <b>maths</b> · speak <b>English</b> · play <b>football</b></td></tr>
<tr><td>Cụm cố định chỉ mục đích chính của nơi chốn</td><td>go to <b>school</b> / <b>work</b> / <b>bed</b> · at <b>home</b> · by <b>bus</b></td></tr>
</table></div>
<div class="note">go to <b>school</b> = đi học · go to <b>the school</b> = đến ngôi trường đó vì việc khác, ví dụ họp phụ huynh.</div>

<h3>4 · Nói chung hay nói cụ thể</h3>
<div class="en">Students need more support. <span class="mini">(sinh viên nói chung → không the)</span></div>
<div class="en"><b>The</b> students in my class need more support. <span class="mini">(nhóm cụ thể → the)</span></div>
<div class="en">Technology changes fast. / <b>The</b> technology used in this factory is outdated.</div>

<h3>5 · Lỗi người Việt hay mắc</h3>
<div class="en bad">Government should invest in education system.</div>
<div class="en good"><b>Governments</b> should invest in <b>the</b> education system. <span class="mini">(danh từ đếm được số ít không đứng một mình)</span></div>
<div class="en bad">She is teacher.</div>
<div class="en good">She is <b>a</b> teacher.</div>
<div class="en bad"><b>The life</b> in big cities is stressful.</div>
<div class="en good"><b>Life</b> in big cities is stressful. <span class="mini">(nói chung → không the)</span></div>
<div class="en bad">It is most important factor.</div>
<div class="en good">It is <b>the</b> most important factor.</div>
<div class="note v"><b>IELTS:</b> Task 1 dùng the rất đều: <i>the number of, the proportion of, the highest figure, in the UK</i>. Khi soát bài, gạch chân mọi danh từ đếm được số ít và kiểm tra nó đã có a/an/the/my/this chưa.</div>
<div class="note g"><b>Nhớ nhanh:</b> số ít đếm được → phải có từ hạn định · người nghe biết cái nào → the · nói chung về số nhiều/không đếm được → không mạo từ.</div>`,
 q:[
  {q:'She wants to become ___ engineer.',o:['a','an','the','(không mạo từ)'],a:1,e:'Nghề nghiệp cần a/an; engineer bắt đầu bằng nguyên âm /e/ nên dùng an.'},
  {q:'___ honesty is the best policy.',o:['(không mạo từ)','The','A'],a:0,e:'honesty là danh từ không đếm được, nói chung, nên không dùng mạo từ.'},
  {q:'Tìm lỗi sai: "He is studying at an university in Hanoi."',o:['is studying','an','university','in'],a:1,e:'university bắt đầu bằng âm /juː/ (phụ âm), nên dùng a university.'},
  {q:'Chọn câu đúng.',o:['I usually have the breakfast at 7.','I usually have a breakfast at 7.','I usually have breakfast at 7.'],a:2,e:'Tên bữa ăn nói chung không dùng mạo từ: have breakfast, have lunch.'},
  {q:'___ Mekong flows through six countries.',o:['(không mạo từ)','A','The'],a:2,e:'Tên sông dùng the: the Mekong, the Red River.'},
  {q:'Chọn câu đúng khi nói chung.',o:['The smartphones have changed the way we communicate.','Smartphone has changed the way we communicate.','Smartphones have changed the way we communicate.'],a:2,e:'Nói chung về một loại vật thì dùng danh từ số nhiều không mạo từ. Smartphone số ít đứng một mình là sai.'}
 ]
});

GA.push({
 id:'quantifiers', g:'A', t:'Từ hạn định & lượng từ', lv:'A2–B1',
 sum:'some/any, much/many, few/little, each/every, all/both/either/neither/none dùng thế nào.',
 html:`<p>Lượng từ cho biết "bao nhiêu". Chọn từ nào phụ thuộc vào hai câu hỏi: danh từ đếm được hay không đếm được, và câu khẳng định, phủ định hay câu hỏi.</p>

<h3>1 · Bảng chọn nhanh</h3>
<div class="tw"><table>
<tr><th>Lượng từ</th><th>+ Danh từ đếm được số nhiều</th><th>+ Danh từ không đếm được</th></tr>
<tr><td>many / much</td><td><b>many</b> books</td><td><b>much</b> time</td></tr>
<tr><td>a lot of / lots of / plenty of</td><td>a lot of books</td><td>a lot of time</td></tr>
<tr><td>few / a few</td><td><b>a few</b> friends</td><td>—</td></tr>
<tr><td>little / a little</td><td>—</td><td><b>a little</b> money</td></tr>
<tr><td>a number of / the number of</td><td>a large <b>number of</b> cars</td><td>—</td></tr>
<tr><td>an amount of / a great deal of</td><td>—</td><td>a large <b>amount of</b> water</td></tr>
<tr><td>some / any / no / most / all</td><td>some books</td><td>some water</td></tr>
</table></div>
<div class="note"><b>much</b> chủ yếu dùng trong câu phủ định và câu hỏi. Câu khẳng định thường dùng <i>a lot of</i>: I have <b>a lot of</b> money (tự nhiên hơn "I have much money"). Nhưng <i>too much, so much, very much</i> vẫn dùng bình thường.</div>

<h3>2 · some / any</h3>
<div class="en">I bought <b>some</b> fruit. <span class="mini">(khẳng định)</span></div>
<div class="en">I didn’t buy <b>any</b> fruit. · Is there <b>any</b> milk? <span class="mini">(phủ định, câu hỏi)</span></div>
<div class="en">Would you like <b>some</b> coffee? <span class="mini">(lời mời, đề nghị: dùng some)</span></div>
<div class="en">You can call me <b>any</b> time. <span class="mini">(any trong câu khẳng định = bất kỳ)</span></div>

<h3>3 · few / a few · little / a little</h3>
<div class="tw"><table>
<tr><th>Từ</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>a few</b> / <b>a little</b></td><td>một ít, đủ dùng (tích cực)</td><td>I have <b>a few</b> friends here, so I’m not lonely.</td></tr>
<tr><td><b>few</b> / <b>little</b></td><td>rất ít, gần như không (tiêu cực)</td><td>He has <b>little</b> experience, so he needs training.</td></tr>
</table></div>

<h3>4 · each / every / all / both / either / neither / none</h3>
<div class="tw"><table>
<tr><th>Từ</th><th>Cách dùng</th><th>Ví dụ</th></tr>
<tr><td>each</td><td>từng cái một, + danh từ số ít</td><td><b>Each</b> student <b>has</b> a locker.</td></tr>
<tr><td>every</td><td>tất cả (nhóm từ 3 trở lên), + danh từ số ít</td><td><b>Every</b> room <b>has</b> air conditioning.</td></tr>
<tr><td>all</td><td>+ số nhiều hoặc không đếm được</td><td><b>All</b> students <b>need</b> support.</td></tr>
<tr><td>both</td><td>cả hai, + số nhiều</td><td><b>Both</b> options <b>are</b> expensive.</td></tr>
<tr><td>either</td><td>một trong hai, + số ít</td><td>You can take <b>either</b> bus.</td></tr>
<tr><td>neither</td><td>không cái nào trong hai, + số ít</td><td><b>Neither</b> answer <b>is</b> correct.</td></tr>
<tr><td>none of</td><td>không ai/cái nào (nhóm từ 3 trở lên)</td><td><b>None of</b> my friends <b>came</b>.</td></tr>
</table></div>
<div class="note b">Không nói <i>every of</i>. Dùng <b>each of the</b> students hoặc <b>every one of the</b> students. Tương tự: <b>most of the</b> + danh từ, hoặc <b>most</b> + danh từ (không có the).</div>

<h3>5 · Lỗi người Việt hay mắc</h3>
<div class="en bad">Every students have a laptop.</div>
<div class="en good">Every <b>student has</b> a laptop. <span class="mini">(every + số ít + động từ số ít)</span></div>
<div class="en bad">I have few money.</div>
<div class="en good">I have <b>little</b> money. <span class="mini">(money không đếm được)</span></div>
<div class="en bad">The amount of cars is increasing.</div>
<div class="en good">The <b>number</b> of cars is increasing.</div>
<div class="en bad">Most of people think so.</div>
<div class="en good"><b>Most people</b> think so. / <b>Most of the people</b> in my village think so.</div>
<div class="note v"><b>IELTS Task 1:</b> <i>the number of</i> + danh từ đếm được, <i>the amount of</i> + không đếm được, <i>the proportion of</i> cho phần trăm. Dùng thêm <i>a significant number of, relatively few, a small minority of</i> để mô tả chính xác.</div>
<div class="note g"><b>Nhớ nhanh:</b> many/few/number → đếm được · much/little/amount → không đếm được · each/every/either/neither → danh từ số ít.</div>`,
 q:[
  {q:'There are only ___ seats left, so book now.',o:['much','a little','few of','a few'],a:3,e:'seats đếm được số nhiều; a few = một vài, còn lại một ít.'},
  {q:'Chọn câu đúng.',o:['Every students must wear a uniform.','Every student must wear a uniform.','Every of the students must wear a uniform.'],a:1,e:'every + danh từ số ít; không có cấu trúc every of.'},
  {q:'The graph shows the ___ of tourists visiting Da Nang.',o:['amount','number','much','level'],a:1,e:'tourists đếm được, nên dùng the number of.'},
  {q:'He has ___ experience, so he needs a lot of training.',o:['few','a few','little','many'],a:2,e:'experience (kinh nghiệm) không đếm được; little = rất ít, hợp với ý cần đào tạo nhiều.'},
  {q:'Tìm lỗi sai: "Most of people in my town work in tourism."',o:['Most of','people','work','in tourism'],a:0,e:'Nói Most people, hoặc Most of the people. Không dùng most of + danh từ không có từ hạn định.'},
  {q:'I didn’t buy ___ bread because the shop was closed.',o:['some','any','many','a'],a:1,e:'Câu phủ định dùng any; bread không đếm được nên không dùng many hay a.'}
 ]
});

GA.push({
 id:'pronouns', g:'A', t:'Đại từ', lv:'A1–B1',
 sum:'Đại từ nhân xưng, sở hữu, phản thân, chủ ngữ giả it/there và one/ones.',
 html:`<p>Đại từ thay cho danh từ để khỏi lặp lại. Tiếng Anh đổi dạng đại từ theo vị trí trong câu (I hay me, they hay them), điều tiếng Việt không làm.</p>

<h3>1 · Bảng đại từ</h3>
<div class="tw"><table>
<tr><th>Chủ ngữ</th><th>Tân ngữ</th><th>Tính từ sở hữu</th><th>Đại từ sở hữu</th><th>Phản thân</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td><td>myself</td></tr>
<tr><td>you</td><td>you</td><td>your</td><td>yours</td><td>yourself / yourselves</td></tr>
<tr><td>he</td><td>him</td><td>his</td><td>his</td><td>himself</td></tr>
<tr><td>she</td><td>her</td><td>her</td><td>hers</td><td>herself</td></tr>
<tr><td>it</td><td>it</td><td>its</td><td>—</td><td>itself</td></tr>
<tr><td>we</td><td>us</td><td>our</td><td>ours</td><td>ourselves</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td><td>themselves</td></tr>
</table></div>
<div class="en">This is <b>my</b> book. <span class="mini">(tính từ sở hữu, có danh từ đi sau)</span> → This book is <b>mine</b>. <span class="mini">(đại từ sở hữu, đứng một mình)</span></div>
<div class="note b"><b>its</b> = của nó · <b>it’s</b> = it is / it has. Không có dạng <i>her’s, their’s, its’</i>.</div>

<h3>2 · Chủ ngữ hay tân ngữ</h3>
<p>Sau động từ và sau giới từ dùng dạng tân ngữ.</p>
<div class="en">He invited my wife and <b>me</b>. · between you and <b>me</b> · for <b>them</b></div>
<div class="en"><b>My friend and I</b> went to Da Lat. <span class="mini">("Me and my friend went…" chỉ gặp trong văn nói thân mật)</span></div>
<div class="note">Câu chung chung không rõ giới tính, tiếng Anh hiện đại chấp nhận <b>they/their</b> số ít: <i>Every student should bring <b>their</b> own laptop.</i></div>

<h3>3 · Đại từ phản thân</h3>
<div class="en">She taught <b>herself</b> English. <span class="mini">(chủ ngữ và tân ngữ là một người)</span></div>
<div class="en">The CEO <b>himself</b> answered the email. <span class="mini">(nhấn mạnh)</span></div>
<div class="en">I live <b>by myself</b>. <span class="mini">(một mình)</span></div>
<div class="en">They blamed <b>themselves</b>. ≠ They blamed <b>each other</b>. <span class="mini">(tự trách mình ≠ trách lẫn nhau)</span></div>
<div class="note b">Không dùng phản thân sau <i>relax, feel, meet, concentrate, worry</i>: I relaxed (không nói "relaxed myself").</div>

<h3>4 · it và there làm chủ ngữ giả</h3>
<p>Câu tiếng Anh luôn cần chủ ngữ. Tiếng Việt "có…" dịch bằng <b>there is/are</b>. Thời tiết, thời gian, khoảng cách, và cụm dài được đẩy ra sau thì dùng <b>it</b>.</p>
<div class="en"><b>There are</b> many people in the room.</div>
<div class="en"><b>It</b> is important to save money. · <b>It</b> takes 30 minutes to get there. · <b>It</b>’s raining.</div>

<h3>5 · one / ones</h3>
<div class="en">I don’t like this shirt. Can I see the blue <b>one</b>?</div>
<div class="en">These shoes are cheaper than the <b>ones</b> I bought last year.</div>
<div class="note">one/ones chỉ thay danh từ <b>đếm được</b>. Với danh từ không đếm được, lặp lại danh từ hoặc bỏ đi: I prefer hot water to cold (không nói "cold one").</div>

<h3>6 · Lỗi người Việt hay mắc</h3>
<div class="en bad">Have many people in the room.</div>
<div class="en good"><b>There are</b> many people in the room. <span class="mini">(dịch thẳng "có")</span></div>
<div class="en bad">Is important to learn English.</div>
<div class="en good"><b>It is</b> important to learn English. <span class="mini">(không bỏ chủ ngữ)</span></div>
<div class="en bad">My brother he works in Saigon.</div>
<div class="en good">My brother works in Saigon. <span class="mini">(không lặp chủ ngữ bằng đại từ)</span></div>
<div class="en bad">Each country has <b>it’s</b> own culture.</div>
<div class="en good">Each country has <b>its</b> own culture.</div>
<div class="note v"><b>IELTS Writing:</b> đại từ và cụm chỉ lại ý như <i>this trend, these measures, such policies</i> giúp liên kết câu mà không lặp từ. Chỉ dùng khi người đọc biết rõ "this" là gì.</div>
<div class="note g"><b>Nhớ nhanh:</b> sau động từ/giới từ → me, him, them · "có" → there is/are · chủ ngữ giả → it · its không có dấu nháy.</div>`,
 q:[
  {q:'The company changed ___ logo last year.',o:['it','their’s','its','it’s'],a:2,e:'its là tính từ sở hữu (của nó). it’s = it is.'},
  {q:'___ is very hot today.',o:['There','It','Weather'],a:1,e:'Nói về thời tiết dùng chủ ngữ giả it.'},
  {q:'Tìm lỗi sai: "Between you and I, the plan won’t work."',o:['Between','I','the plan','won’t'],a:1,e:'Sau giới từ between dùng tân ngữ: between you and me.'},
  {q:'Chọn câu đúng.',o:['I enjoyed myself at the party.','I enjoyed at the party.','I enjoyed me at the party.'],a:0,e:'enjoy cần tân ngữ; khi tự mình vui thì dùng phản thân: enjoy myself.'},
  {q:'___ are many reasons why people move to cities.',o:['It','They','Have','There'],a:3,e:'Diễn đạt "có nhiều lý do" dùng There are.'},
  {q:'I lost my umbrella, so I need to buy a new ___.',o:['ones','it','one'],a:2,e:'one thay cho danh từ đếm được số ít đã nhắc (umbrella). it chỉ chính cái ô đã mất.'}
 ]
});

GA.push({
 id:'possessive', g:'A', t:'Sở hữu cách ’s và of', lv:'A2–B1',
 sum:'Viết ’s đúng chỗ, chọn giữa ’s và of, và dùng danh từ ghép.',
 html:`<p>Tiếng Việt nói "xe của bố tôi", chữ "của" đứng sau vật. Tiếng Anh thường làm ngược lại: người sở hữu đứng trước, thêm <b>’s</b>: <i>my father’s car</i>.</p>

<h3>1 · Cách viết ’s</h3>
<div class="tw"><table>
<tr><th>Danh từ</th><th>Cách thêm</th><th>Ví dụ</th></tr>
<tr><td>Số ít</td><td>thêm <b>’s</b></td><td>my sister<b>’s</b> car · the boss<b>’s</b> office · James<b>’s</b> phone <span class="mini">(cũng gặp James’)</span></td></tr>
<tr><td>Số nhiều tận cùng -s</td><td>chỉ thêm <b>’</b></td><td>my parents<b>’</b> house · the students<b>’</b> results</td></tr>
<tr><td>Số nhiều bất quy tắc</td><td>thêm <b>’s</b></td><td>children<b>’s</b> books · women<b>’s</b> rights · people<b>’s</b> opinions</td></tr>
<tr><td>Hai người chung một vật</td><td>’s ở người cuối</td><td>Tom and Anna<b>’s</b> flat <span class="mini">(một căn chung)</span></td></tr>
<tr><td>Hai người, mỗi người một vật</td><td>’s ở cả hai</td><td>Tom<b>’s</b> and Anna<b>’s</b> flats</td></tr>
</table></div>

<h3>2 · Dùng ’s hay of</h3>
<div class="tw"><table>
<tr><th>Thường dùng ’s</th><th>Thường dùng of</th></tr>
<tr><td>Người, con vật: <i>my friend’s idea, the dog’s bed</i></td><td>Đồ vật, khái niệm: <i>the roof of the house, the cause of the problem</i></td></tr>
<tr><td>Tổ chức, quốc gia: <i>the company’s profit, Vietnam’s economy</i></td><td>Cụm dài: <i>the name of the man who called you</i></td></tr>
<tr><td>Thời gian: <i>today’s meeting, last year’s results</i></td><td>Phần của một tổng thể: <i>the end of the film, the top of the page</i></td></tr>
</table></div>
<div class="note">Với tổ chức và quốc gia, cả hai cách đều được: <i>the government’s decision</i> = <i>the decision of the government</i>.</div>

<h3>3 · Danh từ ghép (danh từ + danh từ)</h3>
<p>Khi danh từ đầu chỉ loại hoặc công dụng, không dùng ’s mà ghép thẳng hai danh từ.</p>
<div class="en">a <b>coffee cup</b> · a <b>tennis player</b> · the <b>city centre</b> · a <b>car door</b></div>
<div class="en">a <b>three-hour</b> exam · a <b>ten-year-old</b> boy <span class="mini">(danh từ trong cụm có gạch nối giữ số ít)</span></div>

<h3>4 · Các dạng đặc biệt</h3>
<div class="en">She is a friend <b>of mine</b>. · a colleague <b>of my father’s</b></div>
<div class="en">I’m at <b>the doctor’s</b>. · We stayed at <b>my aunt’s</b>. <span class="mini">(’s đứng một mình = phòng khám, nhà của ai)</span></div>

<h3>5 · Lỗi người Việt hay mắc</h3>
<div class="en bad">This is the car of my father.</div>
<div class="en good">This is <b>my father’s car</b>. <span class="mini">(người sở hữu → dùng ’s, đặt trước)</span></div>
<div class="en bad">The <b>students’s</b> results were good.</div>
<div class="en good">The <b>students’</b> results were good.</div>
<div class="en bad">It’s a <b>three-hours</b> exam.</div>
<div class="en good">It’s a <b>three-hour</b> exam.</div>
<div class="en bad"><b>childrens’</b> toys</div>
<div class="en good"><b>children’s</b> toys</div>
<div class="note v"><b>IELTS Task 1:</b> <i>Japan’s population, the country’s exports, the proportion of women, over a five-year period</i>. Viết ’s gọn hơn of khi chủ thể là quốc gia, công ty.</div>
<div class="note g"><b>Nhớ nhanh:</b> người/tổ chức → ’s · vật/khái niệm → of · số nhiều tận cùng -s → chỉ thêm ’ · số đếm + danh từ có gạch nối → không -s.</div>`,
 q:[
  {q:'This is my ___ house. (bố mẹ tôi)',o:['parent’s','parents’','parents’s','parents'],a:1,e:'parents là số nhiều tận cùng -s nên chỉ thêm dấu nháy: parents’.'},
  {q:'Chọn câu đúng.',o:['The children’s playground is closed.','The childrens’ playground is closed.','The childrens playground is closed.'],a:0,e:'children là số nhiều bất quy tắc, không tận cùng -s, nên thêm ’s.'},
  {q:'Chọn câu tự nhiên nhất.',o:['This is the car of my brother.','This is my brother’s car.','This is my brother car.'],a:1,e:'Người sở hữu dùng ’s và đặt trước vật.'},
  {q:'We have a ___ holiday in July.',o:['two-weeks','two week’s','two-week'],a:2,e:'Cụm số đếm + danh từ có gạch nối làm tính từ thì danh từ giữ số ít: a two-week holiday.'},
  {q:'Tìm lỗi sai: "Vietnam’s economy depends heavily on it’s exports."',o:['Vietnam’s','economy','heavily','it’s'],a:3,e:'Của nó là its; it’s = it is.'},
  {q:'I’ll meet you at ___. She lives near the station.',o:['the my aunt','my aunts’s','my aunt','my aunt’s'],a:3,e:'at my aunt’s = ở nhà dì tôi; danh từ "house" được hiểu ngầm.'}
 ]
});

GA.push({
 id:'adjectives', g:'A', t:'Tính từ: vị trí, thứ tự, -ed và -ing', lv:'A2–B1',
 sum:'Tính từ đứng đâu, xếp nhiều tính từ theo thứ tự nào, phân biệt bored và boring.',
 html:`<p>Tính từ mô tả danh từ. Khác tiếng Việt, tính từ tiếng Anh đứng <b>trước</b> danh từ ("nhà to" → <i>a big house</i>) và không có dạng số nhiều.</p>

<h3>1 · Vị trí của tính từ</h3>
<div class="en">an <b>expensive</b> phone <span class="mini">(trước danh từ)</span></div>
<div class="en">The phone <b>looks expensive</b>. · She <b>seems tired</b>. <span class="mini">(sau be, seem, look, feel, sound, taste, smell, become, get)</span></div>
<div class="en">something <b>interesting</b> · nobody <b>new</b> <span class="mini">(sau something, anything, nobody…)</span></div>
<div class="note b">Sau <i>look, feel, sound, taste, smell</i> dùng <b>tính từ</b>, không dùng trạng từ: The soup tastes <b>delicious</b> (không nói "deliciously").</div>
<div class="note">Một số tính từ chỉ đứng sau động từ: <i>afraid, alive, alone, asleep, awake</i>. Nói <i>The baby is asleep</i>, nhưng <i>a <b>sleeping</b> baby</i>.</div>

<h3>2 · Thứ tự nhiều tính từ</h3>
<div class="tw"><table>
<tr><th>Ý kiến</th><th>Kích thước</th><th>Tuổi</th><th>Hình dạng</th><th>Màu</th><th>Nguồn gốc</th><th>Chất liệu</th><th>Mục đích</th></tr>
<tr><td>beautiful</td><td>big</td><td>old</td><td>round</td><td>black</td><td>Italian</td><td>leather</td><td>running</td></tr>
</table></div>
<div class="en">a <b>beautiful old Italian</b> car · a <b>big black leather</b> bag · a <b>small wooden</b> table</div>
<div class="note g">Mẹo: <b>ý kiến trước, sự thật sau</b>. Trong thực tế hiếm khi dùng quá ba tính từ trước một danh từ.</div>

<h3>3 · Tính từ -ed và -ing</h3>
<p><b>-ed</b> nói về cảm xúc của người. <b>-ing</b> nói về tính chất của thứ gây ra cảm xúc đó.</p>
<div class="tw"><table>
<tr><th>-ed (người cảm thấy)</th><th>-ing (vật/người gây ra)</th></tr>
<tr><td>I’m <b>bored</b>.</td><td>The lesson is <b>boring</b>.</td></tr>
<tr><td>She was <b>interested</b> in the job.</td><td>The job is <b>interesting</b>.</td></tr>
<tr><td>We were <b>confused</b>.</td><td>The instructions were <b>confusing</b>.</td></tr>
<tr><td>I felt <b>exhausted</b>.</td><td>It was an <b>exhausting</b> day.</td></tr>
</table></div>

<h3>4 · Tính từ ghép</h3>
<div class="en">a <b>well-paid</b> job · a <b>time-consuming</b> task · a <b>long-term</b> plan · a <b>five-star</b> hotel</div>

<h3>5 · Lỗi người Việt hay mắc</h3>
<div class="en bad">She has hair long.</div>
<div class="en good">She has <b>long hair</b>. <span class="mini">(tiếng Việt "tóc dài" đặt tính từ sau)</span></div>
<div class="en bad">There are many <b>differents</b> opinions.</div>
<div class="en good">There are many <b>different</b> opinions. <span class="mini">(tính từ không thêm -s)</span></div>
<div class="en bad">I am very <b>boring</b> in class.</div>
<div class="en good">I am very <b>bored</b> in class. <span class="mini">("boring" nghĩa là bạn làm người khác chán)</span></div>
<div class="en bad">The result was <b>disappointed</b>.</div>
<div class="en good">The result was <b>disappointing</b>.</div>
<div class="note v"><b>IELTS:</b> thay <i>good, bad, big</i> bằng tính từ chính xác hơn: <i>rewarding, demanding, crowded, affordable, well-paid</i>. Tính từ ghép như <i>a well-educated workforce, long-term effects</i> giúp câu gọn và tăng điểm từ vựng.</div>
<div class="note g"><b>Nhớ nhanh:</b> tính từ trước danh từ, không thêm -s · sau look/feel/taste → tính từ · người cảm thấy → -ed, thứ gây cảm xúc → -ing.</div>`,
 q:[
  {q:'The lecture was so ___ that half the students fell asleep.',o:['bored','boring','bore','boredom'],a:1,e:'Bài giảng gây ra sự chán → dùng -ing: boring.'},
  {q:'Chọn cụm đúng thứ tự.',o:['a black expensive leather bag','a leather black expensive bag','an expensive black leather bag'],a:2,e:'Thứ tự: ý kiến (expensive) → màu (black) → chất liệu (leather).'},
  {q:'Tìm lỗi sai: "This cake tastes deliciously."',o:['This','cake','tastes','deliciously'],a:3,e:'Sau taste dùng tính từ: tastes delicious.'},
  {q:'I was really ___ when I heard the news.',o:['shocking','shock','shocked','shocks'],a:2,e:'Nói cảm xúc của người dùng -ed: shocked.'},
  {q:'Chọn câu đúng.',o:['Look at that sleeping baby.','Look at that asleep baby.','Look at that sleep baby.'],a:0,e:'asleep không đứng trước danh từ; trước danh từ dùng sleeping.'},
  {q:'Is there ___ on TV tonight?',o:['interesting anything','something interestingly','interesting something','anything interesting'],a:3,e:'Tính từ đứng sau anything/something; câu hỏi dùng anything.'}
 ]
});

GA.push({
 id:'comparison', g:'A', t:'So sánh hơn, nhất, bằng và so sánh kép', lv:'A2–B2',
 sum:'Tạo dạng so sánh, các cấu trúc as…as, the more…the more, twice as…as.',
 html:`<p>So sánh dùng để nói cái nào hơn, kém hay bằng. Đây là nền của IELTS Writing Task 1, nơi bạn so sánh số liệu liên tục.</p>

<h3>1 · Cách tạo dạng so sánh</h3>
<div class="tw"><table>
<tr><th>Tính từ</th><th>So sánh hơn</th><th>So sánh nhất</th></tr>
<tr><td>1 âm tiết: cheap, large</td><td>cheap<b>er</b> · larg<b>er</b></td><td>the cheap<b>est</b> · the larg<b>est</b></td></tr>
<tr><td>1 âm tiết, nguyên âm ngắn + phụ âm: big, hot</td><td>big<b>ger</b> · hot<b>ter</b></td><td>the big<b>gest</b> · the hot<b>test</b></td></tr>
<tr><td>2 âm tiết tận cùng -y: easy, busy</td><td>eas<b>ier</b> · bus<b>ier</b></td><td>the eas<b>iest</b> · the bus<b>iest</b></td></tr>
<tr><td>2 âm tiết trở lên: modern, expensive</td><td><b>more</b> modern · <b>more</b> expensive</td><td>the <b>most</b> expensive</td></tr>
<tr><td>Bất quy tắc</td><td>good/well → <b>better</b> · bad → <b>worse</b> · far → <b>further/farther</b> · little → <b>less</b> · much/many → <b>more</b></td><td><b>the best</b> · <b>the worst</b> · <b>the furthest</b> · <b>the least</b> · <b>the most</b></td></tr>
</table></div>
<div class="note">Một số tính từ hai âm tiết dùng được cả hai cách: <i>quiet, simple, narrow, clever, polite</i> (quieter / more quiet).</div>

<h3>2 · Các cấu trúc so sánh</h3>
<div class="en">Hanoi is <b>colder than</b> Saigon in winter. <span class="mini">(hơn)</span></div>
<div class="en">Landmark 81 is <b>the tallest</b> building <b>in</b> Vietnam. <span class="mini">(nhất; dùng in + nơi chốn, of + nhóm)</span></div>
<div class="en">My phone is <b>as fast as</b> yours. · It is <b>not as/so expensive as</b> I thought. <span class="mini">(bằng / không bằng)</span></div>
<div class="en">This model is <b>less expensive than</b> that one. <span class="mini">(kém; với tính từ ngắn, not as…as tự nhiên hơn)</span></div>
<div class="en">My answer is <b>the same as</b> yours. · Life in Hanoi is <b>different from</b> life in Hue.</div>

<h3>3 · So sánh kép và so sánh bội số</h3>
<div class="en"><b>The more</b> you practise, <b>the more confident</b> you become. · <b>The sooner, the better.</b></div>
<div class="en">Housing is getting <b>more and more expensive</b>. · Cities are getting <b>bigger and bigger</b>. <span class="mini">(ngày càng)</span></div>
<div class="en">Petrol is <b>twice as expensive as</b> it was in 2015. · <b>three times as many</b> visitors <b>as</b> last year · <b>half as much</b> water</div>

<h3>4 · Nhấn mức độ chênh lệch</h3>
<div class="en"><b>much / far / a lot / significantly</b> higher · <b>slightly / a little</b> cheaper · <b>by far</b> the best</div>
<div class="note b">Không dùng <i>very</i> trước so sánh hơn: <b>much</b> better (không nói "very better").</div>

<h3>5 · Lỗi người Việt hay mắc</h3>
<div class="en bad">She is <b>more taller</b> than me.</div>
<div class="en good">She is <b>taller</b> than me. <span class="mini">(không dùng cả more và -er)</span></div>
<div class="en bad">It is the <b>most cheapest</b> option.</div>
<div class="en good">It is the <b>cheapest</b> option.</div>
<div class="en bad">The more you read, you know more.</div>
<div class="en good"><b>The more</b> you read, <b>the more</b> you know. <span class="mini">(hai vế đều bắt đầu bằng the + so sánh hơn)</span></div>
<div class="en bad">The price of rice is higher than wheat.</div>
<div class="en good">The price of rice is higher than <b>that of</b> wheat. <span class="mini">(so sánh giá với giá, không phải giá với lúa mì)</span></div>
<div class="note v"><b>IELTS Task 1:</b> <i>slightly higher than, nearly twice as many … as, the figure for X was three times that for Y, by far the most popular</i>. Luôn so sánh đúng hai thứ cùng loại, dùng <i>that of / those of</i> khi cần.</div>
<div class="note g"><b>Nhớ nhanh:</b> ngắn → -er/-est · dài → more/most · không dùng cả hai · very không đi với so sánh hơn, dùng much/far.</div>`,
 q:[
  {q:'This laptop is ___ than the one I bought last year.',o:['more lighter','more light','lighter','lightest'],a:2,e:'light là tính từ một âm tiết: lighter. Không dùng more cùng -er.'},
  {q:'___ you start, the sooner you will finish.',o:['The earlier','Earlier','The earliest','More early'],a:0,e:'So sánh kép: The + so sánh hơn…, the + so sánh hơn….'},
  {q:'Tìm lỗi sai: "Ho Chi Minh City is the most biggest city in Vietnam."',o:['is','the most biggest','city','in'],a:1,e:'big là tính từ ngắn: the biggest. Không dùng most cùng -est.'},
  {q:'Chọn câu đúng.',o:['Petrol is now twice expensive as it was in 2015.','Petrol is now as twice expensive as it was in 2015.','Petrol is now twice as expensive as it was in 2015.'],a:2,e:'Cấu trúc bội số: twice/three times + as + tính từ + as.'},
  {q:'The new model is ___ better than the old one.',o:['very','more','most','much'],a:3,e:'Nhấn mạnh so sánh hơn dùng much/far/a lot, không dùng very.'},
  {q:'My English is not ___ good as my sister’s.',o:['so','more','than','such'],a:0,e:'Phủ định của so sánh bằng: not as/so + tính từ + as.'}
 ]
});

GA.push({
 id:'adverbs', g:'A', t:'Trạng từ: cách tạo, vị trí, tần suất', lv:'A2–B1',
 sum:'Tạo trạng từ đúng, phân biệt hard/hardly, late/lately, đặt trạng từ đúng chỗ.',
 html:`<p>Trạng từ bổ nghĩa cho động từ, tính từ, trạng từ khác hoặc cả câu. Nó trả lời: làm <b>thế nào</b>, <b>mức độ</b> ra sao, <b>bao lâu một lần</b>, <b>khi nào</b>.</p>

<h3>1 · Cách tạo trạng từ</h3>
<div class="tw"><table>
<tr><th>Quy tắc</th><th>Ví dụ</th></tr>
<tr><td>Tính từ + <b>-ly</b></td><td>quick → quickly · careful → carefully</td></tr>
<tr><td>-y → <b>-ily</b></td><td>easy → easily · happy → happily</td></tr>
<tr><td>-le → <b>-ly</b></td><td>simple → simply · possible → possibly</td></tr>
<tr><td>-ic → <b>-ically</b></td><td>basic → basically · dramatic → dramatically <span class="mini">(ngoại lệ: public → publicly)</span></td></tr>
<tr><td>Bất quy tắc</td><td>good → <b>well</b> · fast → <b>fast</b> · hard → <b>hard</b> · late → <b>late</b> · early → <b>early</b></td></tr>
</table></div>
<div class="note">Một số từ tận cùng -ly là <b>tính từ</b>: <i>friendly, lovely, lonely, likely</i>. Chúng không có trạng từ riêng; nói <i>in a friendly way</i>.</div>

<h3>2 · Cặp từ dễ nhầm</h3>
<div class="tw"><table>
<tr><th>Từ</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td>hard / <b>hardly</b></td><td>chăm, mạnh / hầu như không</td><td>She works <b>hard</b>. · I could <b>hardly</b> hear him.</td></tr>
<tr><td>late / <b>lately</b></td><td>muộn / gần đây</td><td>He arrived <b>late</b>. · Have you seen her <b>lately</b>?</td></tr>
<tr><td>near / <b>nearly</b></td><td>gần / gần như</td><td>She lives <b>near</b> the school. · I <b>nearly</b> missed the bus.</td></tr>
<tr><td>high / <b>highly</b></td><td>cao / rất, đánh giá cao</td><td>The plane flew <b>high</b>. · This book is <b>highly</b> recommended.</td></tr>
</table></div>

<h3>3 · Vị trí trạng từ</h3>
<div class="en">She speaks English <b>fluently</b>. <span class="mini">(cách thức: sau động từ + tân ngữ, không chen giữa)</span></div>
<div class="en">This is <b>extremely</b> important. <span class="mini">(mức độ: trước tính từ)</span></div>
<div class="en">We met <b>in Hanoi last year</b>. <span class="mini">(nơi chốn trước thời gian, thường ở cuối câu)</span></div>
<div class="en"><b>Unfortunately</b>, the flight was cancelled. <span class="mini">(bình luận cả câu: đầu câu)</span></div>

<h3>4 · Trạng từ tần suất</h3>
<div class="tw"><table>
<tr><th>always</th><th>usually</th><th>often</th><th>sometimes</th><th>rarely / seldom</th><th>hardly ever</th><th>never</th></tr>
<tr><td>100%</td><td>~90%</td><td>~70%</td><td>~50%</td><td>~10%</td><td>~5%</td><td>0%</td></tr>
</table></div>
<div class="en">I <b>usually</b> walk to work. <span class="mini">(trước động từ thường)</span></div>
<div class="en">She <b>is often</b> late. <span class="mini">(sau be)</span></div>
<div class="en">I <b>have never</b> been to Japan. <span class="mini">(sau trợ động từ đầu tiên)</span></div>

<h3>5 · Lỗi người Việt hay mắc</h3>
<div class="en bad">He drives very <b>careful</b>.</div>
<div class="en good">He drives very <b>carefully</b>. <span class="mini">(tiếng Việt "lái cẩn thận" không đổi dạng từ)</span></div>
<div class="en bad">I <b>very like</b> football.</div>
<div class="en good">I <b>really like</b> football. / I like football <b>very much</b>.</div>
<div class="en bad">She speaks <b>very well English</b>.</div>
<div class="en good">She speaks <b>English very well</b>. <span class="mini">(không chen trạng từ giữa động từ và tân ngữ)</span></div>
<div class="en bad">I go <b>always</b> to the gym.</div>
<div class="en good">I <b>always go</b> to the gym.</div>
<div class="note v"><b>IELTS:</b> Task 1 dùng cặp động từ + trạng từ và tính từ + danh từ để đổi cách viết: <i>rose dramatically</i> = <i>a dramatic rise</i>, <i>fell slightly</i> = <i>a slight fall</i>. Speaking dùng trạng từ rào đón: <i>generally, arguably, relatively</i>.</div>
<div class="note g"><b>Nhớ nhanh:</b> bổ nghĩa động từ → trạng từ (-ly) · good → well · tần suất đứng trước động từ thường, sau be · không chen giữa động từ và tân ngữ.</div>`,
 q:[
  {q:'She finished the test ___ than everyone else.',o:['quicklier','more quick','more quickly'],a:2,e:'Trạng từ tận cùng -ly so sánh bằng more: more quickly.'},
  {q:'Tìm lỗi sai: "He speaks very fluent English and he writes good too."',o:['speaks','very fluent','writes','good'],a:3,e:'Bổ nghĩa cho động từ writes cần trạng từ well. "very fluent English" đúng vì fluent bổ nghĩa cho danh từ English.'},
  {q:'I’m so tired. I ___ slept last night.',o:['hardly','hard','hardy','hardest'],a:0,e:'hardly = hầu như không. hard = chăm chỉ, mạnh.'},
  {q:'Chọn câu đúng.',o:['I go usually to work by bus.','I usually go to work by bus.','I go to work by usually bus.'],a:1,e:'Trạng từ tần suất đứng trước động từ thường.'},
  {q:'The number of users rose ___ in 2020.',o:['dramatic','dramaticly','dramatical','dramatically'],a:3,e:'Bổ nghĩa cho động từ rose cần trạng từ; tính từ -ic tạo trạng từ bằng -ically.'},
  {q:'Have you heard from Minh ___?',o:['late','latest','lately'],a:2,e:'lately = gần đây, hay đi với thì hiện tại hoàn thành. late = muộn.'}
 ]
});

GA.push({
 id:'prepositions', g:'A', t:'Giới từ thời gian, nơi chốn và giới từ đi kèm', lv:'A1–B2',
 sum:'in/on/at cho thời gian và nơi chốn, cùng các cụm tính từ/động từ + giới từ hay gặp.',
 html:`<p>Giới từ tiếng Anh thường không dịch thẳng được từ tiếng Việt: "ở" có thể là in, on hoặc at. Cách học hiệu quả là học theo <b>cụm</b>, không học từng giới từ riêng lẻ.</p>

<h3>1 · in / on / at chỉ thời gian</h3>
<div class="tw"><table>
<tr><th>Giới từ</th><th>Dùng cho</th><th>Ví dụ</th></tr>
<tr><td><b>at</b></td><td>giờ, thời điểm</td><td>at 7 o’clock · at noon · at night · at the moment · at Christmas · at the weekend <span class="mini">(Mỹ: on the weekend)</span></td></tr>
<tr><td><b>on</b></td><td>thứ, ngày cụ thể</td><td>on Monday · on 2 September · on my birthday · on Monday morning</td></tr>
<tr><td><b>in</b></td><td>tháng, năm, mùa, thế kỷ, buổi trong ngày, khoảng thời gian</td><td>in May · in 2025 · in summer · in the 21st century · in the morning · in two weeks <span class="mini">(= hai tuần nữa)</span></td></tr>
</table></div>
<div class="note b">Không dùng giới từ trước <i>this, next, last, every, today, tomorrow, yesterday</i>: <b>next</b> Monday, <b>last</b> year (không nói "on next Monday").</div>

<h3>2 · in / on / at chỉ nơi chốn</h3>
<div class="tw"><table>
<tr><th>Giới từ</th><th>Dùng cho</th><th>Ví dụ</th></tr>
<tr><td><b>at</b></td><td>một điểm, nơi diễn ra hoạt động</td><td>at the door · at the bus stop · at work · at school · at home · at 15 Le Loi Street</td></tr>
<tr><td><b>on</b></td><td>bề mặt, tầng, phương tiện lớn</td><td>on the table · on the wall · on the second floor · on the bus · on a plane</td></tr>
<tr><td><b>in</b></td><td>không gian bao quanh, thành phố, quốc gia</td><td>in the room · in Hanoi · in Vietnam · in a car · in a taxi · in the picture</td></tr>
</table></div>
<div class="note">Tên đường không số nhà: Anh dùng <i>in</i> hoặc <i>on</i> (in/on Le Loi Street), Mỹ thường dùng <i>on</i>. Có số nhà thì dùng <i>at</i>.</div>

<h3>3 · for / since · during · by / until</h3>
<div class="en">I’ve lived here <b>for</b> five years / <b>since</b> 2020. <span class="mini">(for + khoảng thời gian, since + mốc)</span></div>
<div class="en">I fell asleep <b>during</b> the film. <span class="mini">(during + sự kiện; for + bao lâu)</span></div>
<div class="en">Please submit the report <b>by</b> Friday. · I’ll wait <b>until</b> 6 p.m. <span class="mini">(by = trước hạn; until = kéo dài đến)</span></div>

<h3>4 · Cụm giới từ đi kèm hay gặp</h3>
<div class="tw"><table>
<tr><th>Loại</th><th>Cụm</th></tr>
<tr><td>Tính từ +</td><td>interested <b>in</b> · good <b>at</b> · afraid <b>of</b> · proud <b>of</b> · responsible <b>for</b> · famous <b>for</b> · similar <b>to</b> · different <b>from</b> · aware <b>of</b> · worried <b>about</b> · married <b>to</b></td></tr>
<tr><td>Động từ +</td><td>depend <b>on</b> · rely <b>on</b> · focus <b>on</b> · apply <b>for</b> · wait <b>for</b> · listen <b>to</b> · belong <b>to</b> · consist <b>of</b> · contribute <b>to</b> · deal <b>with</b> · result <b>in</b> <span class="mini">(dẫn đến)</span> · result <b>from</b> <span class="mini">(do)</span></td></tr>
<tr><td>Danh từ +</td><td>an increase <b>in</b> sales · the reason <b>for</b> · the cause <b>of</b> · a solution <b>to</b> · access <b>to</b> · an effect <b>on</b> · demand <b>for</b></td></tr>
</table></div>
<div class="note b">Các động từ sau <b>không</b> có giới từ: <i>discuss</i> sth, <i>marry</i> sb, <i>enter</i> a room, <i>reach</i> a place, <i>contact</i> sb, <i>emphasise</i> sth.</div>

<h3>5 · Lỗi người Việt hay mắc</h3>
<div class="en bad">I was born <b>on</b> 1998.</div>
<div class="en good">I was born <b>in</b> 1998. <span class="mini">(năm → in; ngày cụ thể → on 5 May 1998)</span></div>
<div class="en bad">We <b>discussed about</b> the plan.</div>
<div class="en good">We <b>discussed</b> the plan. <span class="mini">(dịch thẳng "thảo luận về")</span></div>
<div class="en bad">She is married <b>with</b> a doctor.</div>
<div class="en good">She is married <b>to</b> a doctor.</div>
<div class="en bad">The price increased 20%.</div>
<div class="en good">The price increased <b>by</b> 20%.</div>
<div class="note v"><b>IELTS Task 1:</b> <i>rose <b>by</b> 5%</i> (mức thay đổi) · <i>rose <b>to</b> 40%</i> (mức cuối) · <i><b>from</b> 10% <b>to</b> 15%</i> · <i>an increase <b>of</b> 5%</i> (lượng) · <i>an increase <b>in</b> sales</i> (cái tăng) · <i>stood <b>at</b> 30%</i>.</div>
<div class="note g"><b>Nhớ nhanh:</b> giờ → at · ngày/thứ → on · tháng/năm → in · next/last/this → không giới từ · học giới từ theo cụm, không dịch từ tiếng Việt.</div>`,
 q:[
  {q:'The meeting starts ___ 9 a.m. ___ Monday.',o:['in / on','at / on','at / in','on / at'],a:1,e:'Giờ dùng at, thứ dùng on.'},
  {q:'Tìm lỗi sai: "We will discuss about this problem in the next meeting."',o:['will discuss','about','this problem','in the next meeting'],a:1,e:'discuss là ngoại động từ, không đi với about.'},
  {q:'The price of rice rose ___ 20%, from 10,000 to 12,000 dong.',o:['by','in','at','with'],a:0,e:'Mức thay đổi dùng by: rose by 20%.'},
  {q:'Success often depends ___ hard work.',o:['of','in','from','on'],a:3,e:'Cụm cố định: depend on.'},
  {q:'Chọn câu đúng.',o:['I’ll see you on next Friday.','I’ll see you in next Friday.','I’ll see you next Friday.'],a:2,e:'Trước next, last, this, every không dùng giới từ.'},
  {q:'She has lived in Da Nang ___ 2019.',o:['for','from','since','in'],a:2,e:'Thì hiện tại hoàn thành + mốc thời gian dùng since; for đi với khoảng thời gian.'}
 ]
});

/* ga_B.js */
/* ===== Ngữ pháp A–Z · Nhóm B · Thì & động từ (phần 1) ===== */
GA.push({
 id:'present', g:'B', t:'Hiện tại đơn & hiện tại tiếp diễn', lv:'A1–A2',
 sum:'Thói quen, sự thật dùng hiện tại đơn; việc đang xảy ra, tạm thời dùng hiện tại tiếp diễn.',
 html:`<p>Hiện tại đơn nói về thói quen, sự thật và lịch cố định. Hiện tại tiếp diễn nói về việc đang diễn ra lúc nói, hoặc việc tạm thời quanh thời điểm này.</p>
<h3>1 · Cấu trúc</h3>
<div class="tw"><table>
<tr><th>Thì</th><th>Khẳng định</th><th>Phủ định</th><th>Nghi vấn</th></tr>
<tr><td><b>Hiện tại đơn</b></td><td>I/You/We/They <b>work</b>.<br>He/She/It <b>works</b>.</td><td>I <b>don’t work</b>.<br>She <b>doesn’t work</b>.</td><td><b>Do</b> you <b>work</b>?<br><b>Does</b> she <b>work</b>?</td></tr>
<tr><td><b>Hiện tại tiếp diễn</b></td><td>I <b>am working</b>.<br>She <b>is working</b>.<br>They <b>are working</b>.</td><td>She <b>isn’t working</b>.<br>They <b>aren’t working</b>.</td><td><b>Is</b> she <b>working</b>?<br><b>Are</b> they <b>working</b>?</td></tr>
</table></div>
<div class="note">Thêm <b>-s/-es</b> với he/she/it: work → works, watch → watches, go → goes, study → studies, play → plays. Riêng <b>have → has</b>.</div>
<h3>2 · Cách dùng</h3>
<div class="tw"><table>
<tr><th>Cách dùng</th><th>Ví dụ</th><th>Dấu hiệu nhận biết</th></tr>
<tr><td>HTĐ · thói quen, việc lặp lại</td><td>I usually <b>get up</b> at 6.</td><td>always, usually, often, sometimes, every day, on Mondays</td></tr>
<tr><td>HTĐ · sự thật, chân lý</td><td>Water <b>boils</b> at 100°C.</td><td>—</td></tr>
<tr><td>HTĐ · lịch trình, thời gian biểu</td><td>The train <b>leaves</b> at 7.15 tomorrow.</td><td>giờ tàu, giờ học, lịch chiếu</td></tr>
<tr><td>HTTD · đang xảy ra lúc nói</td><td>She <b>is talking</b> on the phone now.</td><td>now, right now, at the moment, Look!, Listen!</td></tr>
<tr><td>HTTD · việc tạm thời</td><td>I<b>’m living</b> with my aunt this month.</td><td>this week, this month, these days, currently</td></tr>
<tr><td>HTTD · xu hướng đang thay đổi</td><td>More people <b>are working</b> from home.</td><td>increasingly, more and more, nowadays</td></tr>
</table></div>
<div class="note"><b>always + HTTD</b> dùng để phàn nàn về thói quen gây khó chịu: He<b>’s always leaving</b> his socks on the floor.</div>
<h3>3 · Động từ trạng thái (stative verbs)</h3>
<p>Động từ chỉ trạng thái, cảm xúc, nhận thức, sở hữu thường <b>không dùng ở thì tiếp diễn</b>, kể cả khi nói về "bây giờ".</p>
<div class="tw"><table>
<tr><th>Nhóm</th><th>Động từ</th></tr>
<tr><td>Nhận thức</td><td>know, believe, understand, remember, forget, mean, think (= cho rằng)</td></tr>
<tr><td>Cảm xúc, mong muốn</td><td>like, love, hate, prefer, want, need</td></tr>
<tr><td>Sở hữu</td><td>own, have (= có), belong, possess</td></tr>
<tr><td>Giác quan, bề ngoài</td><td>seem, appear, look (= trông có vẻ), sound, smell, taste</td></tr>
</table></div>
<div class="en bad">I <b>am knowing</b> the answer.</div>
<div class="en good">I <b>know</b> the answer.</div>
<div class="note v">Một số động từ có hai nghĩa. Nghĩa trạng thái dùng thì đơn, nghĩa hành động dùng tiếp diễn được: <b>think</b> (I think it’s good · I’m thinking about it), <b>have</b> (She has a car · She’s having lunch), <b>taste</b> (The soup tastes salty · The chef is tasting the soup). "I’m loving it" là cách nói thân mật, không dùng trong bài viết học thuật.</div>
<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">She <b>go</b> to work by bus.</div>
<div class="en good">She <b>goes</b> to work by bus. <span class="mini">(tiếng Việt không chia động từ theo ngôi, nên hay quên -s)</span></div>
<div class="en bad">I <b>am study</b> English every evening.</div>
<div class="en good">I <b>study</b> English every evening. <span class="mini">(thói quen → hiện tại đơn; không ghép am với động từ nguyên mẫu)</span></div>
<div class="en bad">Look! It <b>rains</b>.</div>
<div class="en good">Look! It<b>’s raining</b>. <span class="mini">(tiếng Việt chỉ cần thêm "đang"; tiếng Anh phải đổi cả dạng động từ)</span></div>
<div class="en bad"><b>Does</b> he <b>works</b> here?</div>
<div class="en good"><b>Does</b> he <b>work</b> here? <span class="mini">(đã có does thì động từ chính về nguyên mẫu)</span></div>
<div class="note v"><b>IELTS:</b> Task 2 dùng hiện tại đơn cho nhận định chung (Technology <b>plays</b> a key role…). Hiện tại tiếp diễn rất hợp để nói xu hướng: An increasing number of young people <b>are choosing</b> to rent. Part 1: "Do you work or are you a student?" → I<b>’m studying</b> marketing at…</div>
<div class="note g"><b>Nhớ nhanh:</b> thói quen, sự thật, lịch → hiện tại đơn (nhớ -s). Đang xảy ra, tạm thời, xu hướng → am/is/are + V-ing. Know, like, want, own, seem… không thêm -ing.</div>`,
 q:[
  {q:'My uncle ___ in a bank. He has had the same job for twenty years.',o:['works','is working','work','working'],a:0,e:'Công việc ổn định, lâu dài → hiện tại đơn; chủ ngữ he nên thêm -s.'},
  {q:'Be quiet! The baby ___.',o:['sleeps','is sleeping','sleep','has slept'],a:1,e:'"Be quiet!" cho thấy việc đang diễn ra ngay lúc nói → hiện tại tiếp diễn.'},
  {q:'Chọn câu đúng.',o:['I knowing her very well.','I am knowing her very well.','I know her very well.'],a:2,e:'Know là động từ trạng thái, không dùng ở thì tiếp diễn.'},
  {q:'Tìm lỗi sai: "Does your sister likes coffee?"',o:['Does','likes','coffee','Không có lỗi'],a:1,e:'Sau does, động từ chính ở dạng nguyên mẫu: Does your sister like coffee?'},
  {q:'The film ___ at 8 p.m. tonight, so let’s have dinner first.',o:['starting','is start','starts','start'],a:2,e:'Lịch chiếu là lịch trình cố định → hiện tại đơn, chủ ngữ số ít thêm -s.'},
  {q:'Sorry, I can’t talk now. I ___ dinner with my family.',o:['have','has','having','am having'],a:3,e:'Have mang nghĩa hành động (ăn tối), không phải sở hữu, nên dùng được thì tiếp diễn.'}
 ]
});

GA.push({
 id:'past', g:'B', t:'Quá khứ đơn & quá khứ tiếp diễn', lv:'A2',
 sum:'Quá khứ đơn kể việc đã xong; quá khứ tiếp diễn tả việc đang diễn ra tại một lúc trong quá khứ.',
 html:`<p>Quá khứ đơn dùng cho việc đã xảy ra và kết thúc ở một thời điểm xác định. Quá khứ tiếp diễn dùng cho việc đang diễn ra tại một lúc trong quá khứ, thường làm "nền" cho một việc khác.</p>
<h3>1 · Cấu trúc</h3>
<div class="tw"><table>
<tr><th>Thì</th><th>Khẳng định</th><th>Phủ định</th><th>Nghi vấn</th></tr>
<tr><td><b>Quá khứ đơn</b></td><td>She <b>worked</b>.<br>They <b>went</b>. <span class="mini">(bất quy tắc)</span></td><td>She <b>didn’t work</b>.<br>They <b>didn’t go</b>.</td><td><b>Did</b> she <b>work</b>?<br><b>Did</b> they <b>go</b>?</td></tr>
<tr><td><b>Quá khứ tiếp diễn</b></td><td>I/He/She <b>was working</b>.<br>You/We/They <b>were working</b>.</td><td>He <b>wasn’t working</b>.<br>They <b>weren’t working</b>.</td><td><b>Was</b> he <b>working</b>?<br><b>Were</b> they <b>working</b>?</td></tr>
</table></div>
<div class="note">Thêm -ed: stop → stopped, study → studied, play → played, live → lived. Phát âm -ed: <b>/t/</b> (worked, watched), <b>/d/</b> (played, lived), <b>/ɪd/</b> sau t, d (wanted, needed).</div>
<h3>2 · Cách dùng</h3>
<div class="tw"><table>
<tr><th>Cách dùng</th><th>Ví dụ</th><th>Dấu hiệu nhận biết</th></tr>
<tr><td>QKĐ · việc đã xong, chuỗi hành động</td><td>I <b>got</b> up, <b>had</b> a shower and <b>left</b>.</td><td>yesterday, last week, ago, in 2019, when I was a child</td></tr>
<tr><td>QKĐ · thói quen trong quá khứ</td><td>We <b>walked</b> to school every day.</td><td>every day, often (+ mốc quá khứ)</td></tr>
<tr><td>QKTD · đang diễn ra tại một mốc</td><td>At 9 p.m. last night I <b>was watching</b> TV.</td><td>at 9 p.m. yesterday, at that time, all morning</td></tr>
<tr><td>QKTD · bối cảnh, nền câu chuyện</td><td>It <b>was raining</b> when we arrived.</td><td>when, while</td></tr>
<tr><td>QKTD · hai việc song song</td><td>While I <b>was cooking</b>, my husband <b>was cleaning</b>.</td><td>while</td></tr>
</table></div>
<h3>3 · When và while</h3>
<div class="en">I <b>was having</b> a shower when the phone <b>rang</b>. <span class="mini">(việc dài bị việc ngắn cắt ngang)</span></div>
<div class="en"><b>While</b> I <b>was having</b> a shower, the phone <b>rang</b>. <span class="mini">(while thường đi với việc dài)</span></div>
<div class="en">When the phone <b>rang</b>, I <b>answered</b> it. <span class="mini">(hai việc nối tiếp: chuông reo rồi mới nghe máy)</span></div>
<div class="note">So sánh: When she arrived, we <b>had</b> dinner (cô ấy đến rồi mới ăn). When she arrived, we <b>were having</b> dinner (đang ăn thì cô ấy đến).</div>
<div class="note b">Động từ trạng thái cũng không dùng quá khứ tiếp diễn: I <b>didn’t know</b> the answer (không viết <i>wasn’t knowing</i>).</div>
<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">Yesterday I <b>go</b> to the cinema with my friends.</div>
<div class="en good">Yesterday I <b>went</b> to the cinema with my friends. <span class="mini">(tiếng Việt dùng "hôm qua" là đủ; tiếng Anh vẫn phải đổi động từ)</span></div>
<div class="en bad">I <b>didn’t went</b> to class.</div>
<div class="en good">I <b>didn’t go</b> to class. <span class="mini">(did đã mang thì quá khứ, động từ chính về nguyên mẫu)</span></div>
<div class="en bad">When I was walking home, I <b>was seeing</b> an accident.</div>
<div class="en good">When I was walking home, I <b>saw</b> an accident. <span class="mini">(việc ngắn, bất ngờ → quá khứ đơn)</span></div>
<div class="en bad">They <b>was</b> playing football.</div>
<div class="en good">They <b>were</b> playing football.</div>
<div class="note v"><b>IELTS:</b> Speaking Part 2 kể chuyện: dùng quá khứ tiếp diễn dựng cảnh (It <b>was raining</b> and people <b>were rushing</b> home), rồi quá khứ đơn kể sự kiện chính. Writing Task 1 có mốc quá khứ: Sales <b>rose</b> to 50 million in 2010.</div>
<div class="note g"><b>Nhớ nhanh:</b> có mốc quá khứ → V2/V-ed. Đang làm dở thì bị cắt ngang → was/were + V-ing (việc dài) + V2 (việc ngắn). Sau did luôn là động từ nguyên mẫu.</div>`,
 q:[
  {q:'I ___ my old teacher in the supermarket yesterday.',o:['meet','met','was meeting','have met'],a:1,e:'Việc ngắn, đã xong, có mốc yesterday → quá khứ đơn.'},
  {q:'At 10 o’clock last night, we ___ a film, so we didn’t hear the doorbell.',o:['watched','watch','were watching','was watching'],a:2,e:'Việc đang diễn ra tại một mốc quá khứ → quá khứ tiếp diễn; chủ ngữ we đi với were.'},
  {q:'While she ___ dinner, she cut her finger.',o:['was cooking','cooked','is cooking','were cooking'],a:0,e:'While + việc dài đang diễn ra → quá khứ tiếp diễn; she đi với was.'},
  {q:'Tìm lỗi sai: "Did you saw the news last night?"',o:['Did','saw','the news','last night'],a:1,e:'Sau did, động từ chính về nguyên mẫu: Did you see…?'},
  {q:'Chọn câu đúng.',o:['They was waiting for the bus when it started to rain.','They were waiting for the bus when it started to rain.','They were waiting for the bus when it was start to rain.'],a:1,e:'They đi với were; việc ngắn cắt ngang (started) dùng quá khứ đơn.'},
  {q:'I ___ him the truth because I didn’t want to hurt him.',o:['don’t tell','didn’t told','not told','didn’t tell'],a:3,e:'Phủ định quá khứ đơn: didn’t + động từ nguyên mẫu.'}
 ]
});

GA.push({
 id:'presperf', g:'B', t:'Hiện tại hoàn thành & quá khứ đơn', lv:'A2–B1',
 sum:'Hiện tại hoàn thành nối quá khứ với hiện tại; có mốc thời gian đã kết thúc thì dùng quá khứ đơn.',
 html:`<p>Hiện tại hoàn thành nối quá khứ với hiện tại: việc đã xảy ra nhưng không nói lúc nào, việc kéo dài đến bây giờ, hoặc việc có kết quả còn liên quan lúc này. Nếu nói rõ thời điểm đã kết thúc, dùng quá khứ đơn.</p>
<h3>1 · Cấu trúc: have/has + V3</h3>
<div class="tw"><table>
<tr><th>Khẳng định</th><th>Phủ định</th><th>Nghi vấn</th></tr>
<tr><td>I/You/We/They <b>have (’ve) finished</b>.<br>He/She/It <b>has (’s) finished</b>.</td><td>I <b>haven’t finished</b>.<br>She <b>hasn’t finished</b>.</td><td><b>Have</b> you <b>finished</b>?<br><b>Has</b> she <b>finished</b>?</td></tr>
</table></div>
<h3>2 · Cách dùng</h3>
<div class="tw"><table>
<tr><th>Cách dùng</th><th>Ví dụ</th><th>Dấu hiệu nhận biết</th></tr>
<tr><td>Trải nghiệm (không nói lúc nào)</td><td>I <b>have been</b> to Japan twice.</td><td>ever, never, before, once, twice, so far</td></tr>
<tr><td>Việc kéo dài đến nay</td><td>She <b>has lived</b> here for ten years / since 2015.</td><td>for, since, How long…?</td></tr>
<tr><td>Vừa xảy ra, kết quả còn thấy</td><td>I<b>’ve just lost</b> my keys. <span class="mini">(giờ không vào nhà được)</span></td><td>just, already, yet, recently, lately</td></tr>
<tr><td>Khoảng thời gian chưa kết thúc</td><td>I<b>’ve drunk</b> three coffees today.</td><td>today, this week, this year</td></tr>
</table></div>
<h3>3 · For/since · already/yet/just · been/gone</h3>
<ul>
<li><b>for</b> + khoảng thời gian: for three years, for a long time. <b>since</b> + mốc: since 2020, since Monday, since I was a child.</li>
<li><b>already</b> (câu khẳng định, giữa have và V3 hoặc cuối câu): I’ve <b>already</b> paid. <b>yet</b> (phủ định, nghi vấn, cuối câu): Have you finished <b>yet</b>? <b>just</b> = vừa mới: She has <b>just</b> left.</li>
<li>He <b>has gone</b> to Hanoi = đã đi và đang ở đó. He <b>has been</b> to Hanoi = đã từng đến và đã về.</li>
</ul>
<div class="note">Tiếng Anh Mỹ hay dùng quá khứ đơn với just, already, yet (Did you eat yet?). Cách này đúng ở Mỹ, nhưng trong bài thi viết nên dùng hiện tại hoàn thành cho an toàn.</div>
<h3>4 · Hiện tại hoàn thành hay quá khứ đơn?</h3>
<div class="tw"><table>
<tr><th>Hiện tại hoàn thành</th><th>Quá khứ đơn</th></tr>
<tr><td>Không nói thời điểm, hoặc còn kéo dài đến nay</td><td>Có thời điểm đã kết thúc</td></tr>
<tr><td>I <b>have visited</b> Hue.</td><td>I <b>visited</b> Hue last summer.</td></tr>
<tr><td>She <b>has worked</b> here since 2018. <span class="mini">(vẫn làm)</span></td><td>She <b>worked</b> here from 2015 to 2018. <span class="mini">(đã nghỉ)</span></td></tr>
<tr><td><b>Have</b> you <b>seen</b> my phone?</td><td>Where <b>did</b> you <b>buy</b> it?</td></tr>
</table></div>
<div class="note g">Có <b>yesterday, ago, last…, in 2010, when I was…</b> → luôn dùng quá khứ đơn.</div>
<h3>5 · Lỗi người Việt hay mắc</h3>
<div class="en bad">I <b>have seen</b> him yesterday.</div>
<div class="en good">I <b>saw</b> him yesterday. <span class="mini">(có mốc đã kết thúc)</span></div>
<div class="en bad">I <b>live</b> here since 2019.</div>
<div class="en good">I <b>have lived</b> here since 2019. <span class="mini">(tiếng Việt nói "tôi sống ở đây từ 2019" bằng thì hiện tại, nên hay dịch sai)</span></div>
<div class="en bad">I <b>have finished</b> my homework two hours ago.</div>
<div class="en good">I <b>finished</b> my homework two hours ago.</div>
<div class="en bad">She <b>has went</b> home.</div>
<div class="en good">She <b>has gone</b> home. <span class="mini">(sau have/has là V3, không phải V2)</span></div>
<div class="note v"><b>IELTS:</b> Task 1 không có mốc kết thúc hoặc kéo dài đến nay: The figure <b>has risen</b> since 2000. Task 2: Technology <b>has transformed</b> the way we work. Part 1: I<b>’ve lived</b> in Da Nang all my life.</div>
<div class="note g"><b>Nhớ nhanh:</b> có mốc quá khứ đã xong → V2. Không có mốc, hoặc for/since kéo đến nay → have/has + V3.</div>`,
 q:[
  {q:'I ___ this film three times so far, and I still love it.',o:['saw','have seen','see','had seen'],a:1,e:'"So far" (tính đến nay) → hiện tại hoàn thành.'},
  {q:'We moved to Hanoi in 2018. We ___ here since then.',o:['live','lived','are living','have lived'],a:3,e:'Since then: việc bắt đầu trong quá khứ và kéo dài đến nay → hiện tại hoàn thành.'},
  {q:'She ___ the company two years ago.',o:['joined','has joined','joins','has join'],a:0,e:'"Two years ago" là mốc đã kết thúc → quá khứ đơn.'},
  {q:'Tìm lỗi sai: "I have known Lan since five years."',o:['have known','since','five years','Không có lỗi'],a:1,e:'Five years là khoảng thời gian → dùng for: for five years.'},
  {q:'Chọn câu đúng.',o:['He has gone to Paris last year.','He has went to Paris last year.','He went to Paris last year.'],a:2,e:'Last year là mốc đã kết thúc → quá khứ đơn went.'},
  {q:'My father isn’t here. He ___ to the market and will be back in an hour.',o:['has been','has gone','goes','is go'],a:1,e:'Has gone = đã đi và hiện vẫn ở đó; has been = đã đi và đã về.'}
 ]
});

GA.push({
 id:'presperfcont', g:'B', t:'Hiện tại hoàn thành tiếp diễn', lv:'B1',
 sum:'Nhấn mạnh quá trình, thời lượng của việc kéo dài đến nay hoặc vừa dừng còn dấu vết.',
 html:`<p>Hiện tại hoàn thành tiếp diễn nhấn mạnh <b>quá trình</b> và <b>độ dài</b> của một việc bắt đầu trong quá khứ, còn tiếp diễn đến nay hoặc vừa dừng và để lại dấu vết.</p>
<h3>1 · Cấu trúc: have/has been + V-ing</h3>
<div class="tw"><table>
<tr><th>Khẳng định</th><th>Phủ định</th><th>Nghi vấn</th></tr>
<tr><td>I/You/We/They <b>have been working</b>.<br>He/She/It <b>has been working</b>.</td><td>I <b>haven’t been working</b>.<br>She <b>hasn’t been working</b>.</td><td><b>Have</b> you <b>been working</b>?<br><b>Has</b> she <b>been working</b>?</td></tr>
</table></div>
<h3>2 · Cách dùng</h3>
<div class="tw"><table>
<tr><th>Cách dùng</th><th>Ví dụ</th><th>Dấu hiệu nhận biết</th></tr>
<tr><td>Việc kéo dài đến nay, nhấn mạnh thời lượng</td><td>I <b>have been studying</b> for three hours.</td><td>for, since, all day, all morning, How long…?</td></tr>
<tr><td>Việc vừa dừng, còn dấu vết</td><td>Your eyes are red. <b>Have</b> you <b>been crying</b>?</td><td>kết quả nhìn thấy được</td></tr>
<tr><td>Việc lặp lại gần đây</td><td>She <b>has been going</b> to the gym a lot lately.</td><td>lately, recently</td></tr>
</table></div>
<h3>3 · So với hiện tại hoàn thành</h3>
<div class="tw"><table>
<tr><th>Hiện tại hoàn thành (kết quả, số lượng)</th><th>HTHT tiếp diễn (quá trình, thời lượng)</th></tr>
<tr><td>I <b>have written</b> three emails.</td><td>I <b>have been writing</b> emails all morning.</td></tr>
<tr><td>She <b>has painted</b> the room. <span class="mini">(xong rồi)</span></td><td>She <b>has been painting</b> the room. <span class="mini">(có thể chưa xong, tay còn dính sơn)</span></td></tr>
<tr><td>How many pages <b>have</b> you <b>read</b>?</td><td>How long <b>have</b> you <b>been reading</b>?</td></tr>
</table></div>
<div class="note">Có <b>con số, số lượng, how many</b> → dùng hiện tại hoàn thành, không dùng tiếp diễn.</div>
<div class="note b">Động từ trạng thái không dùng dạng này: I <b>have known</b> him for years (không viết <i>have been knowing</i>). Riêng <b>live, work, study</b> dùng được cả hai dạng, nghĩa gần như nhau: I have lived / have been living here for five years.</div>
<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">I <b>am studying</b> here for two years.</div>
<div class="en good">I <b>have been studying</b> here for two years. <span class="mini">("Tôi học ở đây được hai năm rồi" là việc kéo dài đến nay, không phải hiện tại tiếp diễn)</span></div>
<div class="en bad">I <b>have been reading</b> five books this month.</div>
<div class="en good">I <b>have read</b> five books this month. <span class="mini">(có số lượng → hiện tại hoàn thành)</span></div>
<div class="en bad">She <b>has been knowing</b> him since school.</div>
<div class="en good">She <b>has known</b> him since school.</div>
<div class="en bad">I <b>am waiting</b> for you since 7 o’clock.</div>
<div class="en good">I <b>have been waiting</b> for you since 7 o’clock.</div>
<div class="note v"><b>IELTS Speaking:</b> "How long have you been learning English?" → I<b>’ve been learning</b> it for about six years. Part 3: Governments <b>have been investing</b> heavily in renewable energy.</div>
<div class="note g"><b>Nhớ nhanh:</b> hỏi "bao lâu", nhấn mạnh quá trình → have/has been + V-ing. Hỏi "bao nhiêu", nhấn mạnh kết quả → have/has + V3.</div>`,
 q:[
  {q:'I’m tired because I ___ in the garden all afternoon.',o:['have been working','work','am working','had worked'],a:0,e:'Việc kéo dài suốt buổi chiều, vừa dừng và để lại kết quả (mệt) → hiện tại hoàn thành tiếp diễn.'},
  {q:'She ___ three cups of coffee since breakfast.',o:['has been drinking','has drunk','drinks','is drinking'],a:1,e:'Có số lượng (three cups) → hiện tại hoàn thành, không dùng tiếp diễn.'},
  {q:'You look cold. How long ___ here for the bus?',o:['are you waiting','do you wait','have you been waiting','you have been waiting'],a:2,e:'Hỏi thời lượng của việc vẫn đang tiếp diễn → How long have you been + V-ing; câu hỏi phải đảo have lên trước.'},
  {q:'Tìm lỗi sai: "We have been knowing each other since primary school."',o:['have been knowing','each other','since','primary school'],a:0,e:'Know là động từ trạng thái → have known.'},
  {q:'Chọn câu đúng.',o:['I have been writing two essays today.','I am writing two essays since this morning.','I wrote two essays since this morning.','I have written two essays today.'],a:3,e:'Có số lượng (two essays) trong khoảng thời gian chưa kết thúc (today) → hiện tại hoàn thành.'},
  {q:'Your hands are covered in paint! ___ the fence?',o:['Do you paint','Have you been painting','Are you paint','Did you painted'],a:1,e:'Dấu vết còn thấy của việc vừa làm → hiện tại hoàn thành tiếp diễn.'}
 ]
});

GA.push({
 id:'pastperf', g:'B', t:'Quá khứ hoàn thành & quá khứ hoàn thành tiếp diễn', lv:'B1',
 sum:'Dùng cho việc xảy ra trước một việc hoặc một mốc khác trong quá khứ.',
 html:`<p>Quá khứ hoàn thành là "quá khứ của quá khứ": việc xảy ra <b>trước</b> một việc hoặc một mốc khác trong quá khứ. Quá khứ hoàn thành tiếp diễn nhấn mạnh việc đó đã kéo dài bao lâu trước mốc.</p>
<h3>1 · Cấu trúc</h3>
<div class="tw"><table>
<tr><th>Thì</th><th>Khẳng định</th><th>Phủ định</th><th>Nghi vấn</th></tr>
<tr><td><b>Quá khứ hoàn thành</b><br>had + V3</td><td>She <b>had left</b>.</td><td>She <b>hadn’t left</b>.</td><td><b>Had</b> she <b>left</b>?</td></tr>
<tr><td><b>QKHT tiếp diễn</b><br>had been + V-ing</td><td>They <b>had been waiting</b>.</td><td>They <b>hadn’t been waiting</b>.</td><td><b>Had</b> they <b>been waiting</b>?</td></tr>
</table></div>
<div class="note"><b>had</b> dùng cho mọi ngôi. <b>I’d</b> có thể là I had hoặc I would: nhìn động từ phía sau (I’d <b>left</b> = had; I’d <b>leave</b> = would).</div>
<h3>2 · Cách dùng</h3>
<div class="tw"><table>
<tr><th>Cách dùng</th><th>Ví dụ</th><th>Dấu hiệu nhận biết</th></tr>
<tr><td>Việc xảy ra trước một việc khác</td><td>When I got to the station, the train <b>had already left</b>.</td><td>already, when, before, after, by the time</td></tr>
<tr><td>Việc xong trước một mốc quá khứ</td><td>By 2010, she <b>had written</b> five novels.</td><td>by + mốc quá khứ</td></tr>
<tr><td>Lý do, bối cảnh khi kể chuyện</td><td>I was nervous because I <b>had never flown</b> before.</td><td>never… before</td></tr>
<tr><td>QKHTTD · thời lượng trước mốc</td><td>We <b>had been waiting</b> for an hour when the bus finally came.</td><td>for, since, all day</td></tr>
<tr><td>QKHTTD · dấu vết trong quá khứ</td><td>The ground was wet. It <b>had been raining</b>.</td><td>kết quả thấy được lúc đó</td></tr>
</table></div>
<h3>3 · Khi nào không cần quá khứ hoàn thành</h3>
<ul>
<li>Kể đúng thứ tự xảy ra: I got up, had breakfast and left. <span class="mini">(toàn quá khứ đơn)</span></li>
<li>After/before đã làm rõ thứ tự: After she <b>(had) finished</b> work, she went home. <span class="mini">(cả hai đều đúng)</span></li>
</ul>
<div class="note">So sánh: When I arrived, she <b>left</b> (tôi đến thì cô ấy mới đi). When I arrived, she <b>had left</b> (cô ấy đi trước khi tôi đến).</div>
<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">When we arrived, the film <b>already started</b>.</div>
<div class="en good">When we arrived, the film <b>had already started</b>. <span class="mini">(tiếng Việt chỉ nói "phim đã bắt đầu rồi"; tiếng Anh phải lùi thêm một thì)</span></div>
<div class="en bad">By the time the police came, the thief <b>has escaped</b>.</div>
<div class="en good">By the time the police came, the thief <b>had escaped</b>.</div>
<div class="en bad">Before last summer, I <b>have never travelled</b> by plane.</div>
<div class="en good">Before last summer, I <b>had never travelled</b> by plane.</div>
<div class="en bad">I <b>had been knowing</b> him for years.</div>
<div class="en good">I <b>had known</b> him for years. <span class="mini">(động từ trạng thái)</span></div>
<div class="note v"><b>IELTS:</b> Speaking Part 2: I <b>had never seen</b> the sea before that trip, so… (cho thấy bạn dùng được thì phức). Task 1 với "by": By 2000, the figure <b>had doubled</b>.</div>
<div class="note g"><b>Nhớ nhanh:</b> hai việc quá khứ, việc nào xảy ra trước → had + V3. Nhấn mạnh "đã … được bao lâu rồi thì…" → had been + V-ing.</div>`,
 q:[
  {q:'When I got home, I realised I ___ my keys at the office.',o:['left','had left','have left','was leaving'],a:1,e:'Để quên chìa khoá xảy ra trước lúc về nhà và nhận ra → quá khứ hoàn thành.'},
  {q:'By the time we reached the cinema, the film ___.',o:['had already started','has already started','already starts','was already start'],a:0,e:'By the time + quá khứ đơn → việc xong trước đó dùng had + V3.'},
  {q:'They were exhausted because they ___ for six hours without a break.',o:['have been walking','had been walk','had been walking','are walking'],a:2,e:'Thời lượng của việc kéo dài trước một thời điểm quá khứ → had been + V-ing.'},
  {q:'Tìm lỗi sai: "Before last summer, I have never travelled by plane."',o:['Before','have never travelled','by plane','last summer'],a:1,e:'Mốc là quá khứ (before last summer) → had never travelled.'},
  {q:'Chọn câu đúng.',o:['When I arrived at the party, Lan has gone home, so I didn’t see her.','When I arrived at the party, Lan goes home, so I didn’t see her.','When I arrived at the party, Lan had go home, so I didn’t see her.','When I arrived at the party, Lan had gone home, so I didn’t see her.'],a:3,e:'Lan về trước khi tôi đến → had + V3 (gone).'},
  {q:'By 2015, the population of the city ___ to over two million.',o:['grows','has grown','had grown','is growing'],a:2,e:'By + mốc quá khứ → quá khứ hoàn thành.'}
 ]
});

/* ===== Ngữ pháp A–Z · Nhóm B · Thì & động từ (phần 2) ===== */
GA.push({
 id:'future', g:'B', t:'Tương lai: will, be going to, hiện tại tiếp diễn, hiện tại đơn', lv:'A2–B1',
 sum:'Chọn cách nói tương lai theo lúc quyết định, kế hoạch đã sắp xếp hay lịch trình cố định.',
 html:`<p>Tiếng Anh có nhiều cách nói về tương lai. Chọn cách nào tuỳ vào việc bạn quyết định lúc nào, đã sắp xếp chưa và có bằng chứng gì.</p>
<h3>1 · Cấu trúc</h3>
<div class="tw"><table>
<tr><th>Cách</th><th>Khẳng định</th><th>Phủ định</th><th>Nghi vấn</th></tr>
<tr><td><b>will</b> + V</td><td>I <b>will (’ll) help</b>.</td><td>I <b>won’t help</b>.</td><td><b>Will</b> you <b>help</b>?</td></tr>
<tr><td><b>be going to</b> + V</td><td>She <b>is going to study</b>.</td><td>She <b>isn’t going to study</b>.</td><td><b>Is</b> she <b>going to study</b>?</td></tr>
<tr><td>Hiện tại tiếp diễn</td><td>We <b>are meeting</b> at 6.</td><td>We <b>aren’t meeting</b>.</td><td><b>Are</b> you <b>meeting</b> them?</td></tr>
<tr><td>Hiện tại đơn (lịch)</td><td>The bus <b>leaves</b> at 7.</td><td>It <b>doesn’t leave</b> at 7.</td><td>When <b>does</b> it <b>leave</b>?</td></tr>
</table></div>
<h3>2 · Cách dùng</h3>
<div class="tw"><table>
<tr><th>Cách dùng</th><th>Ví dụ</th><th>Dấu hiệu nhận biết</th></tr>
<tr><td><b>will</b> · quyết định ngay lúc nói</td><td>The phone’s ringing. I<b>’ll get</b> it.</td><td>phản ứng tức thì</td></tr>
<tr><td><b>will</b> · dự đoán theo ý kiến</td><td>I think it <b>will rain</b> tomorrow.</td><td>I think, probably, I’m sure, perhaps</td></tr>
<tr><td><b>will</b> · lời hứa, đề nghị</td><td>I<b>’ll call</b> you tonight. <b>Shall</b> I open the window?</td><td>promise, offer</td></tr>
<tr><td><b>be going to</b> · dự định có từ trước</td><td>I<b>’m going to visit</b> my grandparents this weekend.</td><td>đã quyết định trước khi nói</td></tr>
<tr><td><b>be going to</b> · dự đoán có bằng chứng</td><td>Look at those clouds! It<b>’s going to rain</b>.</td><td>Look!, bằng chứng trước mắt</td></tr>
<tr><td><b>HTTD</b> · kế hoạch đã sắp xếp</td><td>I<b>’m seeing</b> the dentist at 3 tomorrow.</td><td>có giờ, người, địa điểm cụ thể</td></tr>
<tr><td><b>HTĐ</b> · lịch trình, thời gian biểu</td><td>Our flight <b>lands</b> at 10.30.</td><td>giờ tàu, xe, lịch họp, lịch học</td></tr>
</table></div>
<h3>3 · Không dùng will sau when, if, as soon as…</h3>
<p>Trong mệnh đề thời gian và mệnh đề điều kiện nói về tương lai, dùng <b>hiện tại đơn</b> (hoặc hiện tại hoàn thành). Áp dụng cho: when, if, as soon as, before, after, until, once, unless.</p>
<div class="en bad">I’ll call you when I <b>will arrive</b>.</div>
<div class="en good">I’ll call you when I <b>arrive</b>.</div>
<div class="en good">I won’t leave until I <b>have finished</b>. <span class="mini">(nhấn mạnh làm xong rồi mới đi)</span></div>
<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">I will <b>to go</b> to the bank.</div>
<div class="en good">I will <b>go</b> to the bank. <span class="mini">(sau will là động từ nguyên mẫu không to)</span></div>
<div class="en bad">A: This bag is so heavy. B: I <b>am going to help</b> you.</div>
<div class="en good">A: This bag is so heavy. B: I<b>’ll help</b> you. <span class="mini">(quyết định ngay lúc nói → will)</span></div>
<div class="en bad">If it <b>will rain</b> tomorrow, we will stay at home.</div>
<div class="en good">If it <b>rains</b> tomorrow, we will stay at home.</div>
<div class="en bad">Next week I <b>go</b> to Da Lat with my family.</div>
<div class="en good">Next week I<b>’m going</b> to Da Lat with my family. <span class="mini">(tiếng Việt "tuần sau tôi đi Đà Lạt" không đổi động từ; tiếng Anh cần dạng tương lai)</span></div>
<div class="note v"><b>IELTS:</b> Part 1 hỏi dự định ("Do you plan to…?") → I<b>’m going to</b>… / I<b>’m hoping to</b>… Task 2 khi dự đoán, nên làm nhẹ mức chắc chắn: This trend <b>is likely to continue</b> · It <b>will probably</b> lead to…</div>
<div class="note g"><b>Nhớ nhanh:</b> quyết định ngay → will. Đã định từ trước, có bằng chứng → be going to. Đã hẹn giờ, chỗ → am/is/are + V-ing. Lịch cố định → hiện tại đơn. Sau when/if/as soon as → không dùng will.</div>`,
 q:[
  {q:'A: We’ve run out of milk. B: Oh, really? I ___ some on my way home.',o:['buy','’ll buy','am buying','bought'],a:1,e:'B quyết định ngay lúc nghe tin → will.'},
  {q:'Look at that car! It’s going much too fast. It ___!',o:['crashed','crashes','is going to crash','crash'],a:2,e:'Dự đoán dựa trên bằng chứng trước mắt → be going to.'},
  {q:'The train to Hai Phong ___ at 6.45 tomorrow morning, so don’t be late.',o:['leaves','will leaving','is leave','leave'],a:0,e:'Giờ tàu là lịch trình cố định → hiện tại đơn.'},
  {q:'Tìm lỗi sai: "Please tell me as soon as you will get the results."',o:['tell me','as soon as','will get','the results'],a:2,e:'Sau as soon as dùng hiện tại đơn: as soon as you get the results.'},
  {q:'Chọn câu đúng (cuộc hẹn đã đặt từ tuần trước).',o:['I meet my manager at 10 tomorrow.','I will meeting my manager at 10 tomorrow.','I meeting my manager at 10 tomorrow.','I am meeting my manager at 10 tomorrow.'],a:3,e:'Kế hoạch cá nhân đã sắp xếp, có giờ cụ thể → hiện tại tiếp diễn.'},
  {q:'I’ve already bought the tickets. We ___ the match on Saturday.',o:['are going to watch','will to watch','watch','watched'],a:0,e:'Dự định đã có từ trước (đã mua vé) → be going to.'}
 ]
});

GA.push({
 id:'futureadv', g:'B', t:'Tương lai tiếp diễn & tương lai hoàn thành', lv:'B1–B2',
 sum:'Việc đang diễn ra hoặc đã xong tại một mốc tương lai; ngôn ngữ dự báo cho Task 1.',
 html:`<p>Tương lai tiếp diễn nói về việc <b>đang diễn ra</b> tại một thời điểm trong tương lai. Tương lai hoàn thành nói về việc <b>sẽ xong trước</b> một mốc tương lai. Cả hai rất hữu ích khi mô tả số liệu dự báo trong IELTS Task 1.</p>
<h3>1 · Cấu trúc</h3>
<div class="tw"><table>
<tr><th>Thì</th><th>Khẳng định</th><th>Phủ định</th><th>Nghi vấn</th></tr>
<tr><td><b>Tương lai tiếp diễn</b><br>will be + V-ing</td><td>I <b>will be working</b>.</td><td>I <b>won’t be working</b>.</td><td><b>Will</b> you <b>be working</b>?</td></tr>
<tr><td><b>Tương lai hoàn thành</b><br>will have + V3</td><td>They <b>will have finished</b>.</td><td>They <b>won’t have finished</b>.</td><td><b>Will</b> they <b>have finished</b>?</td></tr>
</table></div>
<h3>2 · Cách dùng</h3>
<div class="tw"><table>
<tr><th>Cách dùng</th><th>Ví dụ</th><th>Dấu hiệu nhận biết</th></tr>
<tr><td>TLTD · đang diễn ra tại mốc tương lai</td><td>This time next week, I <b>will be lying</b> on a beach.</td><td>this time tomorrow / next week, at 8 p.m. tomorrow</td></tr>
<tr><td>TLTD · hỏi kế hoạch một cách lịch sự</td><td><b>Will</b> you <b>be using</b> the car tonight?</td><td>hỏi khéo, không ép người nghe</td></tr>
<tr><td>TLHT · xong trước một mốc</td><td>By 2030, the company <b>will have opened</b> 100 stores.</td><td>by + mốc, by the time, before</td></tr>
<tr><td>TLHT · thời lượng tính đến mốc</td><td>By June, I <b>will have worked</b> here for ten years.</td><td>by… for…</td></tr>
</table></div>
<div class="note"><b>by</b> ở đây nghĩa là "chậm nhất là, trước lúc", không phải "bằng". Sau <b>by the time</b> dùng hiện tại đơn: By the time you <b>arrive</b>, we <b>will have eaten</b>.</div>
<h3>3 · Ngôn ngữ dự báo cho Task 1</h3>
<div class="tw"><table>
<tr><th>Cấu trúc</th><th>Ví dụ</th></tr>
<tr><td>be projected / expected / predicted / forecast <b>to</b> + V</td><td>Sales <b>are projected to reach</b> 5 million by 2040.</td></tr>
<tr><td>be likely <b>to</b> + V</td><td>The figure <b>is likely to remain</b> stable.</td></tr>
<tr><td>will + V</td><td>The population <b>will rise</b> to around 9 million.</td></tr>
<tr><td>will have + V3 (by…)</td><td>By 2050, the number of cars <b>will have doubled</b>.</td></tr>
</table></div>
<div class="note v"><b>IELTS Task 1:</b> đề có năm tương lai (2030, 2050) là số liệu dự báo. Đừng viết "will" ở mọi câu; xen kẽ <b>is predicted to</b>, <b>is expected to</b> để cho thấy đây là dự báo chứ không phải sự thật.</div>
<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">By 2040, sales <b>will have reach</b> 10 million.</div>
<div class="en good">By 2040, sales <b>will have reached</b> 10 million. <span class="mini">(sau will have là V3)</span></div>
<div class="en bad">By the time you <b>will arrive</b>, we will have finished.</div>
<div class="en good">By the time you <b>arrive</b>, we will have finished.</div>
<div class="en bad">The figure <b>is expected rising</b> to 30%.</div>
<div class="en good">The figure <b>is expected to rise</b> to 30%.</div>
<div class="en bad">This time tomorrow I <b>will fly</b> to Tokyo. <span class="mini">(ý muốn nói: lúc đó đang ở trên máy bay)</span></div>
<div class="en good">This time tomorrow I <b>will be flying</b> to Tokyo. <span class="mini">(tiếng Việt chỉ cần "đang"; tiếng Anh cần will be + V-ing)</span></div>
<div class="note g"><b>Nhớ nhanh:</b> "lúc đó đang làm" → will be + V-ing. "Trước lúc đó đã xong" → will have + V3, thường đi với by. Dự báo số liệu → be expected/projected to + V.</div>`,
 q:[
  {q:'Don’t call me at 9 tonight. I ___ my favourite show then.',o:['will be watching','will have watched','watch','am watched'],a:0,e:'Việc đang diễn ra tại một thời điểm cụ thể trong tương lai → tương lai tiếp diễn.'},
  {q:'By the end of this year, I ___ 50 books.',o:['will be reading','will have read','have read','read'],a:1,e:'By + mốc tương lai, có số lượng đã xong → tương lai hoàn thành.'},
  {q:'By the time you get home, I ___ dinner, so we can eat straight away.',o:['cooks','will have cook','will have cooked','am cook'],a:2,e:'Việc xong trước mốc tương lai → will have + V3 (cooked).'},
  {q:'Tìm lỗi sai: "The number of tourists is expected reaching 20 million by 2030."',o:['The number of','is expected','reaching','by 2030'],a:2,e:'Be expected + to V: is expected to reach.'},
  {q:'Chọn câu đúng.',o:['By 2050, the population will have rose to 12 million.','By 2050, the population has risen to 12 million.','By 2050, the population will has risen to 12 million.','By 2050, the population will have risen to 12 million.'],a:3,e:'Will have + V3; V3 của rise là risen; sau will luôn là have.'},
  {q:'According to the forecast, oil production ___ fall to 30% by 2035.',o:['predicts to','is predicted to','is predicting','predicted'],a:1,e:'Số liệu được dự báo → bị động be predicted to + V.'}
 ]
});

GA.push({
 id:'habits', g:'B', t:'used to, would, be used to, get used to', lv:'B1',
 sum:'Phân biệt thói quen quá khứ (used to, would) với "đã quen", "dần quen" (be/get used to + V-ing).',
 html:`<p>Bốn cấu trúc trông giống nhau nhưng nghĩa khác hẳn. <b>used to</b> và <b>would</b> nói về thói quen trong quá khứ, nay không còn. <b>be used to</b> và <b>get used to</b> nói về việc đã quen hoặc đang dần quen với điều gì.</p>
<h3>1 · used to + V nguyên mẫu</h3>
<div class="tw"><table>
<tr><th>Khẳng định</th><th>Phủ định</th><th>Nghi vấn</th></tr>
<tr><td>I <b>used to live</b> in Hue.</td><td>I <b>didn’t use to like</b> vegetables.</td><td><b>Did</b> you <b>use to play</b> football?</td></tr>
</table></div>
<p>Dùng cho thói quen hoặc trạng thái trong quá khứ, nay không còn. Dấu hiệu: when I was a child, in the past, years ago.</p>
<div class="note b">Sau <b>did/didn’t</b> viết <b>use to</b> (không có -d). Bạn sẽ gặp "didn’t used to" trên mạng, nhưng dạng chuẩn trong bài thi là <b>didn’t use to</b>.</div>
<h3>2 · would + V cho thói quen quá khứ</h3>
<p><b>would</b> chỉ dùng cho <b>hành động lặp lại</b>, không dùng cho trạng thái. Thường dùng khi kể chuyện hoài niệm, sau khi đã mở đầu bằng used to.</p>
<div class="en">When I was small, we <b>used to</b> spend every summer in the countryside. We <b>would</b> swim in the river and <b>would</b> fly kites until dark.</div>
<div class="tw"><table>
<tr><th>Loại</th><th>used to</th><th>would</th></tr>
<tr><td>Hành động lặp lại (go, play, visit…)</td><td>✔</td><td>✔</td></tr>
<tr><td>Trạng thái (be, have, live, like, know…)</td><td>✔</td><td>✘</td></tr>
</table></div>
<h3>3 · be used to / get used to + V-ing hoặc danh từ</h3>
<p>Ở đây <b>to</b> là giới từ, nên phía sau là <b>V-ing</b> hoặc danh từ.</p>
<div class="tw"><table>
<tr><th>Cấu trúc</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td>used to + V</td><td>đã từng (giờ không còn)</td><td>I <b>used to smoke</b>.</td></tr>
<tr><td>be used to + V-ing / N</td><td>đã quen với</td><td>I <b>am used to working</b> at night.</td></tr>
<tr><td>get used to + V-ing / N</td><td>dần quen với</td><td>She <b>is getting used to driving</b> on the left.</td></tr>
</table></div>
<div class="en">It took me months to <b>get used to</b> the cold weather. <span class="mini">(danh từ)</span></div>
<div class="en">Don’t worry, you<b>’ll get used to</b> it. <span class="mini">(get used to dùng được ở mọi thì)</span></div>
<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">I used to <b>getting up</b> early when I was at school.</div>
<div class="en good">I used to <b>get up</b> early when I was at school.</div>
<div class="en bad">I am used to <b>get up</b> at 5 a.m.</div>
<div class="en good">I am used to <b>getting up</b> at 5 a.m. <span class="mini">(tiếng Việt "quen dậy sớm" không có dấu hiệu gì; tiếng Anh cần V-ing sau giới từ to)</span></div>
<div class="en bad">I <b>use to</b> play badminton when I was young.</div>
<div class="en good">I <b>used to</b> play badminton when I was young.</div>
<div class="en bad">When I was a child, I <b>would live</b> in the countryside.</div>
<div class="en good">When I was a child, I <b>used to live</b> in the countryside. <span class="mini">(live là trạng thái → không dùng would)</span></div>
<div class="note v"><b>IELTS:</b> Part 1 hay hỏi "Did you … as a child?" → Yes, I <b>used to</b>… We <b>would</b> spend hours… Part 3 so sánh xưa và nay: People <b>used to</b> write letters; nowadays they…</div>
<div class="note g"><b>Nhớ nhanh:</b> used to + V = ngày xưa thường. Would + V = ngày xưa thường (chỉ hành động). Be/get used to + V-ing = đã quen / dần quen.</div>`,
 q:[
  {q:'When I was a child, I ___ afraid of the dark.',o:['would be','used to be','am used to being','use to be'],a:1,e:'Be afraid là trạng thái trong quá khứ → used to, không dùng would.'},
  {q:'I’ve lived in London for years, so I ___ the rain.',o:['used to','would','am used to','use to'],a:2,e:'Đã quen với điều gì ở hiện tại → be used to + danh từ.'},
  {q:'It took her a long time to ___ in a big city.',o:['get used to living','used to live','get used to live','be use to living'],a:0,e:'Get used to + V-ing: dần quen với việc gì.'},
  {q:'Tìm lỗi sai: "Did you used to walk to school?"',o:['Did','used to','walk','to school'],a:1,e:'Sau did dùng use to (không -d): Did you use to walk…?'},
  {q:'Chọn câu đúng.',o:['Every Sunday my grandfather would took us to the market.','Every Sunday my grandfather was used to take us to the market.','Every Sunday my grandfather used to taking us to the market.','Every Sunday my grandfather would take us to the market.'],a:3,e:'Would + V nguyên mẫu cho hành động lặp lại trong quá khứ.'},
  {q:'We ___ have a dog, but it died last year.',o:['were used to','would','used to','use to'],a:2,e:'Have (sở hữu) là trạng thái → used to, không dùng would.'}
 ]
});

GA.push({
 id:'irregular', g:'B', t:'Động từ bất quy tắc thường gặp', lv:'A1–B1',
 sum:'Học V2, V3 theo nhóm có cùng mẫu biến đổi; tránh nhầm lie/lay, rise/raise, fall/fell.',
 html:`<p>Động từ bất quy tắc không thêm -ed ở quá khứ (V2) và phân từ hai (V3). Cách nhớ nhanh nhất là học theo <b>nhóm có cùng mẫu biến đổi</b>, mỗi ngày 10 động từ, đọc to cả ba dạng.</p>
<h3>1 · V2 và V3 dùng ở đâu</h3>
<ul>
<li><b>V2</b> → quá khứ đơn: She <b>wrote</b> a letter.</li>
<li><b>V3</b> → các thì hoàn thành (has <b>written</b>), bị động (was <b>written</b>), cụm phân từ (<b>Written</b> in 1990, the book…).</li>
</ul>
<h3>2 · Nhóm A–A–A (ba dạng giống nhau)</h3>
<div class="tw"><table>
<tr><th>V1</th><th>V2</th><th>V3</th><th>Nghĩa</th></tr>
<tr><td>cut</td><td>cut</td><td>cut</td><td>cắt</td></tr>
<tr><td>put</td><td>put</td><td>put</td><td>đặt, để</td></tr>
<tr><td>set</td><td>set</td><td>set</td><td>đặt, thiết lập</td></tr>
<tr><td>let</td><td>let</td><td>let</td><td>để cho</td></tr>
<tr><td>hit</td><td>hit</td><td>hit</td><td>đánh, va</td></tr>
<tr><td>hurt</td><td>hurt</td><td>hurt</td><td>làm đau</td></tr>
<tr><td>cost</td><td>cost</td><td>cost</td><td>có giá</td></tr>
<tr><td>shut</td><td>shut</td><td>shut</td><td>đóng</td></tr>
<tr><td>spread</td><td>spread</td><td>spread</td><td>lan ra</td></tr>
<tr><td>read</td><td>read</td><td>read</td><td>đọc <span class="mini">(V2, V3 đọc là /red/)</span></td></tr>
</table></div>
<h3>3 · Nhóm A–B–B (V2 giống V3)</h3>
<div class="tw"><table>
<tr><th>Mẫu</th><th>V1 – V2 – V3 (nghĩa)</th></tr>
<tr><td>-ought / -aught</td><td>buy – bought – bought (mua) · bring – brought – brought (mang) · think – thought – thought (nghĩ) · fight – fought – fought (đánh nhau) · seek – sought – sought (tìm kiếm) · teach – taught – taught (dạy) · catch – caught – caught (bắt)</td></tr>
<tr><td>-ee- / -ea- → -e-t</td><td>keep – kept – kept (giữ) · sleep – slept – slept (ngủ) · feel – felt – felt (cảm thấy) · leave – left – left (rời đi) · meet – met – met (gặp) · mean – meant – meant (có nghĩa)</td></tr>
<tr><td>-d → -t</td><td>send – sent – sent (gửi) · spend – spent – spent (tiêu) · build – built – built (xây) · lend – lent – lent (cho mượn) · lose – lost – lost (mất, thua)</td></tr>
<tr><td>-ay → -aid</td><td>say – said – said (nói) · pay – paid – paid (trả tiền) · lay – laid – laid (đặt)</td></tr>
<tr><td>-ell → -old</td><td>sell – sold – sold (bán) · tell – told – told (kể, bảo)</td></tr>
<tr><td>khác</td><td>make – made – made (làm) · have – had – had (có) · hear – heard – heard (nghe) · find – found – found (tìm thấy) · hold – held – held (cầm, tổ chức) · stand – stood – stood (đứng) · understand – understood – understood (hiểu) · win – won – won (thắng) · sit – sat – sat (ngồi) · lead – led – led (dẫn dắt) · get – got – got <span class="mini">(Mỹ: gotten)</span> (có được)</td></tr>
</table></div>
<h3>4 · Nhóm A–B–C (ba dạng khác nhau)</h3>
<div class="tw"><table>
<tr><th>Mẫu</th><th>V1 – V2 – V3 (nghĩa)</th></tr>
<tr><td>V3 thêm -n / -en</td><td>write – wrote – written (viết) · drive – drove – driven (lái) · ride – rode – ridden (cưỡi) · rise – rose – risen (tăng lên) · take – took – taken (lấy) · break – broke – broken (làm vỡ) · speak – spoke – spoken (nói) · choose – chose – chosen (chọn) · forget – forgot – forgotten (quên) · give – gave – given (cho) · eat – ate – eaten (ăn) · fall – fell – fallen (rơi, giảm) · see – saw – seen (thấy) · steal – stole – stolen (lấy cắp) · hide – hid – hidden (giấu) · wear – wore – worn (mặc)</td></tr>
<tr><td>-ew → -own</td><td>know – knew – known (biết) · grow – grew – grown (lớn lên, tăng) · throw – threw – thrown (ném) · fly – flew – flown (bay) · draw – drew – drawn (vẽ) · show – showed – shown (cho thấy)</td></tr>
<tr><td>i – a – u</td><td>begin – began – begun (bắt đầu) · drink – drank – drunk (uống) · sing – sang – sung (hát) · swim – swam – swum (bơi) · ring – rang – rung (reo) · sink – sank – sunk (chìm)</td></tr>
<tr><td>A–B–A</td><td>run – ran – run (chạy) · come – came – come (đến) · become – became – become (trở thành)</td></tr>
<tr><td>đặc biệt</td><td>be – was/were – been (thì, là) · do – did – done (làm) · go – went – gone (đi)</td></tr>
</table></div>
<h3>5 · Các cặp dễ nhầm</h3>
<div class="tw"><table>
<tr><th>Động từ</th><th>Ba dạng</th><th>Ghi chú</th><th>Ví dụ</th></tr>
<tr><td>lie (nằm)</td><td>lie – lay – lain</td><td>không có tân ngữ</td><td>He <b>lay</b> on the bed.</td></tr>
<tr><td>lay (đặt)</td><td>lay – laid – laid</td><td>cần tân ngữ</td><td>She <b>laid</b> the baby on the bed.</td></tr>
<tr><td>lie (nói dối)</td><td>lie – lied – lied</td><td>có quy tắc</td><td>He <b>lied</b> to me.</td></tr>
<tr><td>rise (tự tăng)</td><td>rise – rose – risen</td><td>không có tân ngữ, không có bị động</td><td>Prices <b>rose</b> sharply.</td></tr>
<tr><td>raise (nâng, làm tăng)</td><td>raise – raised – raised</td><td>cần tân ngữ</td><td>The company <b>raised</b> prices.</td></tr>
<tr><td>fall (rơi, giảm)</td><td>fall – fell – fallen</td><td>không có tân ngữ</td><td>Sales <b>fell</b> by 10%.</td></tr>
<tr><td>fell (đốn cây)</td><td>fell – felled – felled</td><td>động từ khác hẳn, có quy tắc</td><td>They <b>felled</b> the old trees.</td></tr>
<tr><td>found (thành lập)</td><td>found – founded – founded</td><td>khác với find – found – found</td><td>The company was <b>founded</b> in 1998.</td></tr>
</table></div>
<h3>6 · Lỗi người Việt hay mắc</h3>
<div class="en bad">Prices <b>have rose</b> dramatically.</div>
<div class="en good">Prices <b>have risen</b> dramatically. <span class="mini">(sau have là V3)</span></div>
<div class="en bad">Sales <b>were risen</b> by 5%.</div>
<div class="en good">Sales <b>rose</b> by 5%. <span class="mini">(rise không có dạng bị động; muốn bị động dùng raise: Prices were raised)</span></div>
<div class="en bad">The university <b>was found</b> in 1906.</div>
<div class="en good">The university <b>was founded</b> in 1906.</div>
<div class="en bad">She <b>has went</b> home.</div>
<div class="en good">She <b>has gone</b> home.</div>
<div class="note v"><b>IELTS Task 1:</b> rise – rose – risen, fall – fell – fallen, grow – grew – grown xuất hiện gần như trong mọi bài. Sai dạng các từ này bị trừ điểm ngữ pháp ngay. Từ có quy tắc cũng hay gặp: drop – dropped, peak – peaked, decline – declined.</div>
<div class="note g"><b>Nhớ nhanh:</b> học theo nhóm mẫu. Sau have/has/had và be (bị động) luôn là V3. Rise, fall, lie không có tân ngữ; raise, lay cần tân ngữ.</div>`,
 q:[
  {q:'The price of petrol ___ by 15% last year.',o:['raised','rose','risen','rised'],a:1,e:'Giá tự tăng, không có tân ngữ → rise; quá khứ đơn là rose.'},
  {q:'Unemployment has ___ steadily since 2019.',o:['fell','felt','fallen','falled'],a:2,e:'Sau has dùng V3: fall – fell – fallen.'},
  {q:'I was so tired that I ___ down on the sofa and fell asleep.',o:['lay','laid','lied','layed'],a:0,e:'Nằm xuống (không có tân ngữ) → lie – lay – lain; quá khứ là lay.'},
  {q:'Tìm lỗi sai: "She has wrote three books about Vietnamese history."',o:['has','wrote','three books','about'],a:1,e:'Sau has là V3: written.'},
  {q:'The university was ___ in 1906.',o:['found','find','finded','founded'],a:3,e:'Thành lập là found – founded – founded; found là V2/V3 của find (tìm thấy).'},
  {q:'Chọn câu đúng.',o:['The government has raised taxes twice this year.','The government has rose taxes twice this year.','The government has risen taxes twice this year.'],a:0,e:'Có tân ngữ (taxes) → raise; V3 là raised.'}
 ]
});

GA.push({
 id:'agreement', g:'B', t:'Hoà hợp chủ ngữ – động từ', lv:'A2–B2',
 sum:'Động từ chia theo chủ ngữ thật: cẩn thận với the number of, each, either…or, cụm xen giữa.',
 html:`<p>Động từ phải hợp với <b>chủ ngữ thật</b> về số ít hay số nhiều. Lỗi thường xảy ra khi chủ ngữ dài, có cụm xen giữa, hoặc là những từ như each, the number of.</p>
<h3>1 · Quy tắc cơ bản</h3>
<ul>
<li>Chủ ngữ số ít → <b>is, was, has, V-s</b>. Chủ ngữ số nhiều → <b>are, were, have, V</b>.</li>
<li>Tìm chủ ngữ thật bằng cách bỏ cụm giới từ ở giữa: The quality <span class="mini">(of the products)</span> <b>is</b> high. One <span class="mini">(of my friends)</span> <b>lives</b> in Canada.</li>
<li><b>as well as, along with, together with</b> không biến chủ ngữ thành số nhiều: The manager, as well as his staff, <b>is</b> attending the meeting.</li>
</ul>
<h3>2 · Các trường hợp đặc biệt</h3>
<div class="tw"><table>
<tr><th>Chủ ngữ</th><th>Động từ</th><th>Ví dụ</th></tr>
<tr><td><b>The number of</b> + N số nhiều</td><td>số ít</td><td>The number of students <b>has</b> increased.</td></tr>
<tr><td><b>A number of</b> + N số nhiều (= nhiều)</td><td>số nhiều</td><td>A number of students <b>have</b> complained.</td></tr>
<tr><td><b>Each / Every</b> + N số ít; everyone, somebody, nothing</td><td>số ít</td><td>Every student <b>has</b> a laptop. Everyone <b>is</b> here.</td></tr>
<tr><td><b>Each of / One of</b> + N số nhiều</td><td>số ít</td><td>Each of the rooms <b>has</b> a balcony.</td></tr>
<tr><td><b>Either… or / Neither… nor</b></td><td>theo danh từ gần động từ nhất</td><td>Neither the teacher nor the students <b>were</b> ready.</td></tr>
<tr><td><b>Both A and B</b></td><td>số nhiều</td><td>Both my brother and my sister <b>work</b> in Hanoi.</td></tr>
<tr><td>V-ing, to V, mệnh đề làm chủ ngữ</td><td>số ít</td><td>Learning languages <b>takes</b> time. What we need <b>is</b> more time.</td></tr>
<tr><td>Danh từ không đếm được (information, advice, news)</td><td>số ít</td><td>The news <b>is</b> good.</td></tr>
<tr><td>Số tiền, thời gian, khoảng cách</td><td>số ít</td><td>Two hours <b>is</b> a long time to wait.</td></tr>
<tr><td>Phần trăm, phân số + of + N</td><td>theo N</td><td>30% of the land <b>is</b> used… · 30% of people <b>are</b>…</td></tr>
<tr><td>people, police, children</td><td>số nhiều</td><td>The police <b>are</b> investigating.</td></tr>
<tr><td>Danh từ tập hợp (family, team, government)</td><td>thường số ít; Anh-Anh có thể dùng số nhiều</td><td>The government <b>has</b> announced a new plan.</td></tr>
</table></div>
<h3>3 · There is / There are</h3>
<p>Động từ hợp với danh từ đứng <b>sau</b> nó: There <b>is</b> a problem. There <b>are</b> many reasons. Khi liệt kê, động từ thường hợp với danh từ đầu tiên: There <b>is</b> a pen and two notebooks on the desk.</p>
<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">The number of cars <b>have</b> increased.</div>
<div class="en good">The number of cars <b>has</b> increased. <span class="mini">(chủ ngữ thật là "the number", bị danh từ gần nhất "cars" kéo đi)</span></div>
<div class="en bad">Everyone in my family <b>like</b> football.</div>
<div class="en good">Everyone in my family <b>likes</b> football. <span class="mini">(tiếng Việt không chia động từ, nên hay quên -s)</span></div>
<div class="en bad">One of the main reasons <b>are</b> cost.</div>
<div class="en good">One of the main reasons <b>is</b> cost.</div>
<div class="en bad">There <b>is</b> many problems in big cities.</div>
<div class="en good">There <b>are</b> many problems in big cities. <span class="mini">(tiếng Việt "có nhiều vấn đề" không đổi chữ "có")</span></div>
<div class="note v"><b>IELTS Task 1:</b> The proportion of…, The percentage of…, The number of… đều đi với động từ số ít (was, has, is). Khi soát bài, gạch chân chủ ngữ thật của mỗi câu rồi kiểm tra động từ.</div>
<div class="note g"><b>Nhớ nhanh:</b> bỏ cụm giữa, tìm chủ ngữ thật. The number of → số ít; a number of → số nhiều. Each, every, everyone, V-ing → số ít. There is/are theo danh từ phía sau.</div>`,
 q:[
  {q:'The number of international students ___ risen sharply.',o:['have','has','are','were'],a:1,e:'The number of + N số nhiều → động từ số ít; hiện tại hoàn thành dùng has.'},
  {q:'A number of students ___ asked for extra lessons.',o:['has','is','have','was'],a:2,e:'A number of = nhiều → động từ số nhiều.'},
  {q:'Neither the manager nor the employees ___ happy with the new policy.',o:['are','is','was','has'],a:0,e:'Neither… nor: động từ hợp với danh từ gần nhất (employees, số nhiều).'},
  {q:'Tìm lỗi sai: "Each of the candidates have five minutes to speak."',o:['Each of','candidates','have','to speak'],a:2,e:'Each of + N số nhiều → động từ số ít: has.'},
  {q:'Chọn câu đúng.',o:['Watching too many videos are bad for your eyes.','Watching too many videos be bad for your eyes.','Watching too many videos were bad for your eyes.','Watching too many videos is bad for your eyes.'],a:3,e:'V-ing làm chủ ngữ → động từ số ít.'},
  {q:'There ___ a lot of useful information on this website.',o:['are','is','have','were'],a:1,e:'Information không đếm được → there is.'}
 ]
});

/* ga_C.js */
/* ===== Ngữ pháp A–Z · Nhóm C: Động từ khuyết thiếu, cấu trúc động từ & các dạng câu ===== */

GA.push({
 id:'modals', g:'C', t:'Động từ khuyết thiếu cơ bản', lv:'A2–B1',
 sum:'Can, could, may, must, have to, should, had better: khả năng, cho phép, bắt buộc, lời khuyên.',
 html:`<p>Động từ khuyết thiếu (modal verbs) đứng trước một động từ nguyên mẫu không “to” để thêm sắc thái: có thể, được phép, phải, nên. Chúng không thêm -s và không mượn do/does khi hỏi hay phủ định.</p>

<h3>1 · Quy tắc chung của modal</h3>
<div class="tw"><table>
<tr><th>Đặc điểm</th><th>Ví dụ</th></tr>
<tr><td>Modal + V nguyên mẫu (không “to”)</td><td>She <b>can swim</b>. <span class="mini">(không: can to swim, can swims)</span></td></tr>
<tr><td>Không thêm -s ở ngôi thứ ba số ít</td><td>He <b>must</b> leave now.</td></tr>
<tr><td>Phủ định: thêm not ngay sau modal</td><td>You <b>shouldn’t</b> worry.</td></tr>
<tr><td>Câu hỏi: đảo modal lên trước chủ ngữ</td><td><b>Can you</b> help me?</td></tr>
<tr><td>Không có dạng V-ing, to V, V3 → dùng từ thay thế</td><td>I’d like <b>to be able to</b> drive. · I <b>will have to</b> work.</td></tr>
</table></div>
<div class="note"><b>have to</b> và <b>ought to</b> có “to”. Riêng <b>have to</b> là động từ thường nên hỏi và phủ định phải mượn do/does/did: <i>Do you have to work on Saturdays?</i></div>

<h3>2 · Khả năng: can, could, be able to</h3>
<div class="tw"><table>
<tr><th>Hình thức</th><th>Dùng khi</th><th>Ví dụ</th></tr>
<tr><td><b>can</b></td><td>khả năng ở hiện tại</td><td>I <b>can</b> speak three languages.</td></tr>
<tr><td><b>could</b></td><td>khả năng chung trong quá khứ</td><td>When I was five, I <b>could</b> read.</td></tr>
<tr><td><b>was/were able to</b>, managed to</td><td>làm được một việc cụ thể, một lần trong quá khứ</td><td>The fire spread fast, but everyone <b>was able to</b> escape.</td></tr>
<tr><td><b>will be able to</b></td><td>khả năng trong tương lai</td><td>You <b>will be able to</b> drive after the course.</td></tr>
</table></div>
<div class="note">Câu phủ định thì <b>couldn’t</b> dùng được cả hai trường hợp: <i>I tried, but I couldn’t open the door.</i> Với động từ tri giác (see, hear, smell) dùng could cho một lần cụ thể vẫn đúng: <i>I could see the sea from my room.</i></div>

<h3>3 · Xin phép và cho phép: can, could, may</h3>
<div class="en"><b>Can</b> I use your phone? <span class="mini">(thân mật)</span></div>
<div class="en"><b>Could</b> I open the window? <span class="mini">(lịch sự hơn)</span></div>
<div class="en"><b>May</b> I come in? <span class="mini">(trang trọng)</span></div>
<p>Khi cho phép, trả lời <i>Yes, you can / Yes, of course</i>, không nói <i>Yes, you could</i>. <b>You can’t park here</b> nghĩa là không được phép.</p>

<h3>4 · Bắt buộc và cấm: must, have to, mustn’t, don’t have to</h3>
<div class="tw"><table>
<tr><th>Hình thức</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>must</b></td><td>bắt buộc do người nói thấy cần, hoặc quy định viết</td><td>I <b>must</b> call my mother tonight. · Passengers <b>must</b> wear seat belts.</td></tr>
<tr><td><b>have to</b></td><td>bắt buộc từ bên ngoài (luật, công việc)</td><td>I <b>have to</b> wear a uniform at work.</td></tr>
<tr><td><b>mustn’t</b></td><td>cấm, không được làm</td><td>You <b>mustn’t</b> smoke in the hospital.</td></tr>
<tr><td><b>don’t have to</b> / needn’t</td><td>không cần, tuỳ bạn</td><td>You <b>don’t have to</b> come if you’re busy.</td></tr>
<tr><td><b>had to</b></td><td>quá khứ của cả must và have to</td><td>I <b>had to</b> work late yesterday.</td></tr>
</table></div>
<div class="note b"><b>mustn’t ≠ don’t have to.</b> <i>You mustn’t tell him</i> = cấm nói. <i>You don’t have to tell him</i> = không cần nói, nói cũng được.</div>

<h3>5 · Lời khuyên: should, ought to, had better</h3>
<div class="en">You <b>should</b> exercise more. <span class="mini">(lời khuyên chung)</span></div>
<div class="en">You <b>ought to</b> apologise. <span class="mini">(nghĩa như should, trang trọng hơn, ít dùng ở phủ định)</span></div>
<div class="en">You<b>’d better</b> leave now, or you’ll miss the train. <span class="mini">(khuyên mạnh, ngụ ý hậu quả xấu nếu không làm)</span></div>
<p><b>had better</b> + V nguyên mẫu, phủ định là <b>had better not</b>. Nó nói về một tình huống cụ thể, không dùng cho lời khuyên chung chung.</p>

<h3>6 · Lỗi người Việt hay mắc</h3>
<div class="en bad">She can <b>speaks</b> English well.</div>
<div class="en good">She can <b>speak</b> English well. <span class="mini">(sau modal luôn là V nguyên mẫu)</span></div>
<div class="en bad">You must <b>to show</b> your passport.</div>
<div class="en good">You must <b>show</b> your passport.</div>
<div class="en bad"><b>Do you can</b> swim?</div>
<div class="en good"><b>Can you</b> swim? <span class="mini">(modal tự đảo lên, không mượn do)</span></div>
<div class="en bad">Yesterday I <b>could</b> finish the report on time.</div>
<div class="en good">Yesterday I <b>was able to</b> finish the report on time. <span class="mini">(một lần cụ thể đã làm được)</span></div>
<div class="note v"><b>IELTS:</b> Task 2 dùng should, must, could để nêu đề xuất có mức độ: <i>Governments <b>should</b> invest in public transport.</i> Speaking Part 3 dùng could, might để nêu khả năng mà không khẳng định quá mạnh.</div>
<div class="note g"><b>Nhớ nhanh:</b> modal + V nguyên mẫu, không -s, không do. mustn’t = cấm; don’t have to = không cần; was able to cho một lần làm được trong quá khứ.</div>`,
 q:[
  {q:'You ___ wear a suit to the party. It’s casual, so wear whatever you like.',o:['mustn’t','don’t have to','can’t','had better'],a:1,e:'Không cần mặc vest, tuỳ bạn → don’t have to. mustn’t nghĩa là cấm.'},
  {q:'Chọn câu đúng:',o:['She cans play the piano.','She can to play the piano.','She can play the piano.','She can plays the piano.'],a:2,e:'Modal không thêm -s và đi với V nguyên mẫu không “to”.'},
  {q:'The flood came fast, but luckily we ___ reach the roof.',o:['could','were able to','can','must'],a:1,e:'Làm được một việc cụ thể trong quá khứ → were able to. Could ở câu khẳng định chỉ khả năng chung.'},
  {q:'Tìm lỗi: “Do you can help me with this box?”',o:['Do you can → Can you','help → helping','with → for','this → these'],a:0,e:'Modal tự đảo lên trước chủ ngữ khi hỏi, không mượn do.'},
  {q:'It’s going to rain. You ___ take an umbrella, or you’ll get soaked.',o:['had better','had better to','would better','better had'],a:0,e:'had better + V nguyên mẫu, dùng cho lời khuyên mạnh trong một tình huống cụ thể.'},
  {q:'Visitors ___ touch the paintings. It is strictly forbidden.',o:['don’t have to','needn’t','ought to','mustn’t'],a:3,e:'“Strictly forbidden” là cấm → mustn’t. don’t have to và needn’t chỉ là không cần.'}
 ]
});

GA.push({
 id:'deduction', g:'C', t:'Modal suy đoán hiện tại & quá khứ', lv:'B1–B2',
 sum:'Must, might, can’t (+ have V3) để đoán độ chắc chắn; should have V3 để tiếc nuối.',
 html:`<p>Ngoài nghĩa “phải, có thể”, modal còn dùng để <b>đoán</b> một điều có đúng không, dựa trên dấu hiệu mình thấy. Mức chắc chắn đi từ <b>must</b> (gần như chắc đúng) đến <b>can’t</b> (gần như chắc sai).</p>

<h3>1 · Thang độ chắc chắn ở hiện tại</h3>
<div class="tw"><table>
<tr><th>Mức độ</th><th>Modal</th><th>Ví dụ</th></tr>
<tr><td>Gần như chắc đúng</td><td><b>must</b> + V</td><td>The lights are on. They <b>must be</b> at home.</td></tr>
<tr><td>Có thể (khoảng 50%)</td><td><b>may / might / could</b> + V</td><td>She <b>might be</b> in a meeting. · He <b>could be</b> stuck in traffic.</td></tr>
<tr><td>Có thể không</td><td><b>may not / might not</b> + V</td><td>He <b>may not know</b> the address.</td></tr>
<tr><td>Gần như chắc sai</td><td><b>can’t / couldn’t</b> + V</td><td>That <b>can’t be</b> Tom. He’s in Japan.</td></tr>
</table></div>
<p>Việc đang diễn ra: modal + <b>be + V-ing</b>: <i>He isn’t answering. He <b>must be sleeping</b>.</i></p>
<div class="note b">Phủ định của <b>must</b> khi suy đoán là <b>can’t</b>, không phải mustn’t. Cũng không nói <i>couldn’t not</i>. Chú ý: <i>could not</i> (không thể) khác <i>might not</i> (có thể không).</div>

<h3>2 · Suy đoán về quá khứ: modal + have + V3</h3>
<div class="tw"><table>
<tr><th>Cấu trúc</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>must have</b> V3</td><td>chắc hẳn đã</td><td>The ground is wet. It <b>must have rained</b> last night.</td></tr>
<tr><td><b>may / might / could have</b> V3</td><td>có lẽ đã</td><td>I can’t find my keys. I <b>might have left</b> them at the office.</td></tr>
<tr><td><b>can’t / couldn’t have</b> V3</td><td>chắc chắn đã không</td><td>She <b>can’t have seen</b> me. She didn’t say hello.</td></tr>
</table></div>
<div class="note"><b>could have V3</b> còn có nghĩa “lẽ ra đã có thể (nhưng không làm)”: <i>You <b>could have told</b> me! I would have helped.</i></div>

<h3>3 · Tiếc nuối và trách: should have, needn’t have</h3>
<div class="tw"><table>
<tr><th>Cấu trúc</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>should have</b> V3</td><td>lẽ ra nên làm (nhưng đã không)</td><td>I <b>should have studied</b> harder.</td></tr>
<tr><td><b>shouldn’t have</b> V3</td><td>lẽ ra không nên làm (nhưng đã làm)</td><td>You <b>shouldn’t have shouted</b> at her.</td></tr>
<tr><td><b>needn’t have</b> V3</td><td>đã làm, nhưng hoá ra không cần</td><td>I <b>needn’t have cooked</b> so much. Nobody was hungry.</td></tr>
</table></div>
<p><b>didn’t need to</b> + V thường ngụ ý đã không làm vì không cần: <i>I didn’t need to cook, so I relaxed.</i></p>

<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">He <b>mustn’t be</b> hungry. He has just eaten.</div>
<div class="en good">He <b>can’t be</b> hungry. He has just eaten. <span class="mini">(suy đoán phủ định dùng can’t)</span></div>
<div class="en bad">She must <b>went</b> home early.</div>
<div class="en good">She <b>must have gone</b> home early. <span class="mini">(quá khứ: modal + have + V3)</span></div>
<div class="en bad">I should <b>studied</b> harder.</div>
<div class="en good">I <b>should have studied</b> harder.</div>
<div class="en bad">You might have <b>forget</b> it.</div>
<div class="en good">You might have <b>forgotten</b> it. <span class="mini">(sau have là V3)</span></div>
<div class="note v"><b>IELTS Speaking:</b> Part 2 kể chuyện cũ: <i>I <b>must have been</b> about ten at the time.</i> Part 3 giải thích nguyên nhân: <i>That <b>might have been</b> because prices went up.</i> Đây là cách tự nhiên để thể hiện độ đa dạng ngữ pháp.</div>
<div class="note g"><b>Nhớ nhanh:</b> must (chắc đúng) – might/may/could (có thể) – can’t (chắc sai). Nói về quá khứ: thêm <b>have + V3</b>. Tiếc nuối: should have V3.</div>`,
 q:[
  {q:'John isn’t answering his phone. He ___ be driving.',o:['must','mustn’t','can’t have','should have'],a:0,e:'Đoán gần như chắc về việc đang diễn ra → must be + V-ing.'},
  {q:'You ___ be tired already. We’ve only walked for five minutes!',o:['must','mustn’t','can’t','should'],a:2,e:'Gần như chắc là không đúng → can’t. Phủ định của must khi suy đoán không phải mustn’t.'},
  {q:'The window is broken and the TV is gone. Someone ___ into the house.',o:['must break','must have broken','can’t have broken','should have broken'],a:1,e:'Suy đoán chắc chắn về quá khứ → must have + V3.'},
  {q:'Chọn câu đúng:',o:['I should listened to your advice.','I should have listen to your advice.','I should had listened to your advice.','I should have listened to your advice.'],a:3,e:'Tiếc nuối về quá khứ: should + have + V3.'},
  {q:'Tìm lỗi: “She might has missed the bus.”',o:['missed → miss','the bus → bus','might has → might have','She → Her'],a:2,e:'Sau modal luôn là have (nguyên mẫu), không dùng has.'},
  {q:'We took a taxi, but the station was only two minutes away. We ___ a taxi.',o:['mustn’t have taken','needn’t have taken','can’t have taken','might take'],a:1,e:'Đã làm nhưng hoá ra không cần → needn’t have + V3.'}
 ]
});

GA.push({
 id:'gerundinf', g:'C', t:'V-ing hay to V', lv:'B1',
 sum:'Động từ nào đi với V-ing, động từ nào đi với to V, và những động từ đổi nghĩa.',
 html:`<p>Khi một động từ đứng sau một động từ khác, nó có thể ở dạng <b>V-ing</b> hoặc <b>to V</b>. Việc chọn dạng nào chủ yếu do động từ đứng trước quyết định, nên cách học tốt nhất là học theo nhóm.</p>

<h3>1 · Động từ + V-ing</h3>
<p><span class="tag">enjoy</span> <span class="tag">avoid</span> <span class="tag">consider</span> <span class="tag">mind</span> <span class="tag">finish</span> <span class="tag">suggest</span> <span class="tag">recommend</span> <span class="tag">keep</span> <span class="tag">practise</span> <span class="tag">deny</span> <span class="tag">admit</span> <span class="tag">miss</span> <span class="tag">imagine</span> <span class="tag">risk</span> <span class="tag">delay / postpone</span> <span class="tag">give up</span> <span class="tag">can’t stand</span> <span class="tag">can’t help</span></p>
<div class="en">I <b>enjoy reading</b> before bed.</div>
<div class="en">Would you <b>mind opening</b> the window?</div>
<div class="en">She <b>suggested taking</b> a taxi.</div>

<h3>2 · Động từ + to V</h3>
<p><span class="tag">want</span> <span class="tag">decide</span> <span class="tag">hope</span> <span class="tag">plan</span> <span class="tag">agree</span> <span class="tag">refuse</span> <span class="tag">promise</span> <span class="tag">manage</span> <span class="tag">afford</span> <span class="tag">offer</span> <span class="tag">expect</span> <span class="tag">learn</span> <span class="tag">seem</span> <span class="tag">tend</span> <span class="tag">fail</span> <span class="tag">would like</span></p>
<div class="en">We <b>decided to postpone</b> the trip.</div>
<div class="en">He <b>refused to answer</b>.</div>
<p>Có tân ngữ chen giữa: <b>want / ask / tell / allow / advise / expect + sb + to V</b>: <i>My parents <b>allowed me to travel</b> alone.</i></p>

<h3>3 · Đi được cả hai nhưng khác nghĩa</h3>
<div class="tw"><table>
<tr><th>Động từ</th><th>+ to V</th><th>+ V-ing</th></tr>
<tr><td><b>stop</b></td><td>dừng lại <i>để</i> làm việc khác: He <b>stopped to buy</b> a coffee.</td><td>thôi làm: He <b>stopped smoking</b>.</td></tr>
<tr><td><b>remember</b></td><td>nhớ phải làm (việc chưa làm): <b>Remember to lock</b> the door.</td><td>nhớ là đã làm: I <b>remember locking</b> the door.</td></tr>
<tr><td><b>forget</b></td><td>quên phải làm: Don’t <b>forget to call</b> her.</td><td>quên chuyện đã làm (thường trong <i>I’ll never forget…</i>): I’ll never <b>forget meeting</b> him.</td></tr>
<tr><td><b>try</b></td><td>cố gắng: I <b>tried to open</b> the window, but it was stuck.</td><td>thử xem có hiệu quả không: <b>Try restarting</b> the computer.</td></tr>
<tr><td><b>regret</b></td><td>lấy làm tiếc phải báo: We <b>regret to inform</b> you that…</td><td>hối tiếc vì đã làm: I <b>regret not studying</b> harder.</td></tr>
</table></div>
<div class="note"><b>like, love, hate, prefer, start, begin, continue</b> đi được với cả hai mà nghĩa gần như không đổi: <i>It started raining / to rain.</i> Riêng <b>would like / would love</b> luôn đi với to V.</div>

<h3>4 · Sau giới từ luôn là V-ing</h3>
<div class="en">She is interested <b>in learning</b> Korean. · He’s good <b>at cooking</b>. · Think <b>before speaking</b>. · Thank you <b>for coming</b>.</div>
<div class="note b">Trong các cụm sau, <b>to là giới từ</b>, nên theo sau là V-ing: <b>look forward to</b>, <b>be used to</b>, <b>get used to</b>, <b>object to</b>, <b>when it comes to</b>, <b>contribute to</b>, <b>be committed to</b>. <i>I look forward to <b>hearing</b> from you.</i></div>

<h3>5 · Lỗi người Việt hay mắc</h3>
<div class="en bad">I enjoy <b>to watch</b> films.</div>
<div class="en good">I enjoy <b>watching</b> films.</div>
<div class="en bad">I look forward to <b>hear</b> from you.</div>
<div class="en good">I look forward to <b>hearing</b> from you. <span class="mini">(to ở đây là giới từ)</span></div>
<div class="en bad">She suggested <b>me to apply</b>.</div>
<div class="en good">She suggested <b>applying</b>. / She suggested <b>that I (should) apply</b>. <span class="mini">(suggest không đi với sb + to V)</span></div>
<div class="en bad">He is interested in <b>learn</b> Japanese.</div>
<div class="en good">He is interested in <b>learning</b> Japanese.</div>
<div class="note v"><b>IELTS Writing:</b> lỗi rất hay gặp là <i>contribute to reduce</i>. Viết đúng: <b>contribute to reducing</b> pollution, <b>be committed to improving</b> services. V-ing cũng làm chủ ngữ rất gọn: <i><b>Learning</b> a language takes time.</i></div>
<div class="note g"><b>Nhớ nhanh:</b> enjoy/avoid/mind/suggest + V-ing; want/decide/hope/manage + to V; sau giới từ (kể cả to trong look forward to) là V-ing; stop/remember/forget/try/regret đổi nghĩa theo dạng.</div>`,
 q:[
  {q:'Would you mind ___ the door?',o:['to close','close','closing','closed'],a:2,e:'mind + V-ing.'},
  {q:'I’m looking forward to ___ you next week.',o:['see','seeing','to see','saw'],a:1,e:'Trong look forward to, “to” là giới từ nên theo sau là V-ing.'},
  {q:'On the way home, he stopped ___ some bread, then continued driving.',o:['to buy','buying','buy','bought'],a:0,e:'Dừng lại để làm một việc khác → stop + to V. stop buying là thôi không mua nữa.'},
  {q:'Chọn câu đúng:',o:['She avoided to answer my question.','She avoided answer my question.','She avoided for answering my question.','She avoided answering my question.'],a:3,e:'avoid + V-ing, không có giới từ chen vào.'},
  {q:'I’m sure I locked the door. I clearly remember ___ it.',o:['to lock','locking','lock','locked'],a:1,e:'Nhớ là đã làm việc đó rồi → remember + V-ing.'},
  {q:'Tìm lỗi: “He finally managed finding a job after months of trying.”',o:['finally → final','of trying → of try','managed finding → managed to find','after → since'],a:2,e:'manage + to V. “of trying” đúng vì sau giới từ là V-ing.'}
 ]
});

GA.push({
 id:'causative', g:'C', t:'Thể truyền khiến & make/let/help', lv:'B1–B2',
 sum:'Have/get sth done, have sb do, get sb to do, make sb do, let sb do, be made to do.',
 html:`<p>Thể truyền khiến diễn tả việc mình <b>nhờ, thuê hoặc khiến</b> người khác làm gì đó. Mỗi động từ có khuôn riêng: có “to” hay không, chủ động hay bị động. Đây là chỗ người học hay nhầm.</p>

<h3>1 · have / get + vật + V3: nhờ, thuê người làm</h3>
<div class="en">I <b>had my hair cut</b> yesterday. <span class="mini">(thợ cắt, không phải tự cắt)</span></div>
<div class="en">We’re <b>getting the roof repaired</b> next week. <span class="mini">(get thân mật hơn have)</span></div>
<div class="en">She <b>had her bag stolen</b> on the bus. <span class="mini">(cùng cấu trúc, nói về chuyện xấu xảy ra với mình)</span></div>
<div class="note">So sánh: <i>I <b>repaired</b> my bike</i> = tự sửa. <i>I <b>had my bike repaired</b></i> = mang ra tiệm sửa.</div>

<h3>2 · Các cấu trúc với người</h3>
<div class="tw"><table>
<tr><th>Cấu trúc</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>have sb + V</b></td><td>yêu cầu ai làm (thường là người làm dịch vụ, cấp dưới)</td><td>I’ll <b>have my assistant send</b> you the file.</td></tr>
<tr><td><b>get sb + to V</b></td><td>thuyết phục, nhờ được ai làm</td><td>I finally <b>got my brother to help</b> me.</td></tr>
<tr><td><b>make sb + V</b></td><td>bắt, ép; hoặc khiến</td><td>The teacher <b>made us rewrite</b> the essay. · Onions <b>make me cry</b>.</td></tr>
<tr><td><b>let sb + V</b></td><td>cho phép</td><td>My parents <b>let me stay</b> out late.</td></tr>
<tr><td><b>help sb (to) V</b></td><td>giúp; có hay không có “to” đều đúng</td><td>She <b>helped me (to) move</b> the furniture.</td></tr>
<tr><td><b>allow / permit sb to V</b></td><td>cho phép (trang trọng hơn let)</td><td>The rules don’t <b>allow students to use</b> phones.</td></tr>
</table></div>

<h3>3 · Bị động của make và let</h3>
<p>Khi chuyển <b>make</b> sang bị động, phải thêm “to”:</p>
<div class="en">They made us wait. → We <b>were made to wait</b> for two hours.</div>
<p><b>let</b> gần như không dùng ở bị động. Thay bằng <b>be allowed to</b>:</p>
<div class="en bad">I <b>wasn’t let to leave</b> early.</div>
<div class="en good">I <b>wasn’t allowed to leave</b> early.</div>

<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">The manager made us <b>to work</b> overtime.</div>
<div class="en good">The manager made us <b>work</b> overtime. <span class="mini">(make sb + V, không “to” ở thể chủ động)</span></div>
<div class="en bad">My mother didn’t let me <b>to go</b>.</div>
<div class="en good">My mother didn’t let me <b>go</b>.</div>
<div class="en bad">I got the mechanic <b>check</b> my car.</div>
<div class="en good">I got the mechanic <b>to check</b> my car. / I had the mechanic <b>check</b> my car.</div>
<div class="en bad">I’m going to the salon to <b>cut my hair</b>.</div>
<div class="en good">I’m going to the salon to <b>have/get my hair cut</b>. <span class="mini">(trong khẩu ngữ vẫn có người nói “cut my hair”, nhưng viết thì dùng truyền khiến)</span></div>
<div class="note v"><b>IELTS:</b> Speaking Part 1 hay hỏi về dịch vụ, tóc, sửa đồ: <i>I usually <b>get my hair cut</b> once a month.</i> Writing Task 2: <i>Strict laws would <b>make companies reduce</b> emissions.</i> hoặc bị động <i>Polluters <b>should be made to pay</b>.</i></div>
<div class="note g"><b>Nhớ nhanh:</b> have/get + vật + V3 = thuê làm. make/let/have + sb + V (không to). get/allow + sb + to V. Bị động: be made <b>to</b> V; let → be allowed to.</div>`,
 q:[
  {q:'My laptop was broken, so I took it to a shop and ___.',o:['had it repaired','had it repair','had repaired it','got it repairing'],a:0,e:'Thuê người sửa → have + vật + V3.'},
  {q:'The coach made the players ___ ten extra laps.',o:['to run','running','run','ran'],a:2,e:'make sb + V nguyên mẫu, không “to” ở thể chủ động.'},
  {q:'We ___ wait outside for an hour before the interview.',o:['were made','were made to','made to','were let'],a:1,e:'Bị động của make cần “to”: be made to V.'},
  {q:'I couldn’t ___ my sister to lend me her car.',o:['make','let','have','get'],a:3,e:'Có “to” phía sau và nghĩa thuyết phục → get sb to V.'},
  {q:'Chọn câu đúng:',o:['My parents don’t let me to drive at night.','My parents don’t let me drive at night.','My parents don’t let me driving at night.','My parents don’t allow me drive at night.'],a:1,e:'let sb + V nguyên mẫu; allow thì phải là allow sb to V.'},
  {q:'Tìm lỗi: “She had her purse steal on the train.”',o:['steal → stolen','had → has','on → in','her → hers'],a:0,e:'have + vật + V3: had her purse stolen.'}
 ]
});

GA.push({
 id:'phrasal', g:'C', t:'Cụm động từ (phrasal verbs)', lv:'B1–B2',
 sum:'Phrasal verb tách được và không tách được, vị trí đại từ, cụm hay gặp và từ trang trọng thay thế.',
 html:`<p>Phrasal verb là động từ + tiểu từ (up, off, out, on, after…) tạo ra nghĩa mới, nhiều khi khác hẳn động từ gốc: <i>give up</i> = từ bỏ, <i>look after</i> = chăm sóc. Người bản xứ dùng chúng rất nhiều trong giao tiếp hằng ngày.</p>

<h3>1 · Các kiểu cấu trúc</h3>
<div class="tw"><table>
<tr><th>Kiểu</th><th>Đặc điểm</th><th>Ví dụ</th></tr>
<tr><td>Không có tân ngữ</td><td>V + tiểu từ, đứng một mình</td><td>The plane <b>took off</b>. · My car <b>broke down</b>.</td></tr>
<tr><td>Tách được</td><td>tân ngữ đứng giữa hoặc sau tiểu từ</td><td><b>Turn off</b> the light. = <b>Turn</b> the light <b>off</b>.</td></tr>
<tr><td>Không tách được</td><td>tân ngữ luôn đứng sau cả cụm</td><td>She <b>looks after</b> her grandmother.</td></tr>
<tr><td>Ba từ</td><td>V + tiểu từ + giới từ, không tách</td><td>We <b>ran out of</b> milk. · I <b>get along with</b> my boss.</td></tr>
</table></div>

<h3>2 · Vị trí của đại từ</h3>
<p>Với cụm tách được, nếu tân ngữ là <b>đại từ</b> (it, them, him, her, me…) thì đại từ <b>bắt buộc đứng giữa</b>.</p>
<div class="en bad">Turn off <b>it</b>, please.</div>
<div class="en good">Turn <b>it</b> off, please.</div>
<div class="en good">Can you pick <b>me</b> up at 7?</div>
<div class="note">Từ điển Cambridge và Oxford ghi rõ vị trí: <i>turn <b>sth</b> off</i> (tách được) khác <i>look after <b>sb</b></i> (không tách). Hãy học cụm kèm ký hiệu này.</div>

<h3>3 · Các cụm hay gặp theo chủ đề</h3>
<div class="tw"><table>
<tr><th>Chủ đề</th><th>Cụm và nghĩa</th></tr>
<tr><td>Học tập, công việc</td><td><b>carry out</b> thực hiện · <b>set up</b> thành lập · <b>take on</b> nhận thêm (việc, người) · <b>hand in</b> nộp · <b>fill in/out</b> điền (đơn) · <b>find out</b> tìm ra · <b>figure out</b> hiểu ra · <b>go over</b> xem lại</td></tr>
<tr><td>Kế hoạch, quyết định</td><td><b>put off</b> hoãn · <b>call off</b> huỷ · <b>come up with</b> nghĩ ra · <b>turn down</b> từ chối · <b>look into</b> xem xét · <b>deal with</b> giải quyết</td></tr>
<tr><td>Đời sống</td><td><b>get up</b> thức dậy · <b>look after</b> chăm sóc · <b>grow up</b> lớn lên · <b>get along with</b> hợp với · <b>run out of</b> hết · <b>give up</b> từ bỏ · <b>bring up</b> nuôi dạy; nêu ra · <b>take up</b> bắt đầu một sở thích</td></tr>
<tr><td>Thay đổi</td><td><b>cut down on</b> cắt giảm · <b>go up / go down</b> tăng / giảm · <b>turn out</b> hoá ra · <b>break down</b> hỏng</td></tr>
</table></div>

<h3>4 · Khi nào thay bằng từ trang trọng</h3>
<div class="tw"><table>
<tr><th>Phrasal verb</th><th>Từ trang trọng</th></tr>
<tr><td>put off</td><td>postpone</td></tr>
<tr><td>find out</td><td>discover</td></tr>
<tr><td>cut down on</td><td>reduce</td></tr>
<tr><td>go up / go down</td><td>increase, rise / decrease, fall</td></tr>
<tr><td>look into</td><td>investigate</td></tr>
<tr><td>get rid of</td><td>eliminate, remove</td></tr>
<tr><td>come up with</td><td>devise, propose</td></tr>
</table></div>
<div class="note v"><b>IELTS:</b> Speaking dùng phrasal verb đúng chỗ giúp nghe tự nhiên và ăn điểm Lexical Resource. Writing không cấm phrasal verb (carry out, set up, deal with vẫn dùng tốt), nhưng Task 1 nên viết <i>increase, rise, fall</i> thay cho <i>go up, go down</i>.</div>

<h3>5 · Lỗi người Việt hay mắc</h3>
<div class="en bad">I picked up <b>him</b> at the airport.</div>
<div class="en good">I picked <b>him</b> up at the airport. <span class="mini">(đại từ đứng giữa)</span></div>
<div class="en bad">Please look <b>the baby</b> after.</div>
<div class="en good">Please look after <b>the baby</b>. <span class="mini">(look after không tách được)</span></div>
<div class="en bad">We have run out milk.</div>
<div class="en good">We have run out <b>of</b> milk. <span class="mini">(cụm ba từ, không bỏ giới từ)</span></div>
<div class="en bad">She gave up <b>to smoke</b>.</div>
<div class="en good">She gave up <b>smoking</b>. <span class="mini">(up là tiểu từ, theo sau là V-ing)</span></div>
<div class="note g"><b>Nhớ nhanh:</b> học phrasal verb kèm ký hiệu sth/sb để biết tách được hay không. Đại từ luôn đứng giữa cụm tách được. Writing Task 1 dùng từ một chữ trang trọng.</div>`,
 q:[
  {q:'The music is too loud. Could you turn ___?',o:['down it','it down','down','it of down'],a:1,e:'Cụm tách được, tân ngữ là đại từ → đại từ đứng giữa: turn it down.'},
  {q:'The match was ___ because of heavy rain. (= bị huỷ)',o:['called off','called up','called on','called for'],a:0,e:'call off = huỷ.'},
  {q:'We’ve ___ coffee. Can you buy some?',o:['run out','run off','run out of','run over'],a:2,e:'run out of + danh từ = hết cái gì.'},
  {q:'Chọn câu đúng:',o:['Can you look my cat after this weekend?','Can you look after of my cat this weekend?','Can you after look my cat this weekend?','Can you look after my cat this weekend?'],a:3,e:'look after không tách được và không có “of”.'},
  {q:'Cách viết trang trọng nhất cho “The government should look into the problem” là:',o:['The government should investigate the problem.','The government should look at into the problem.','The government should check out the problem.','The government should go over to the problem.'],a:0,e:'look into = investigate, phù hợp văn viết học thuật.'},
  {q:'Tìm lỗi: “I can’t figure out it.”',o:['can’t → don’t','figure out it → figure it out','it → this','figure → figuring'],a:1,e:'figure out tách được; đại từ it phải đứng giữa.'}
 ]
});

GA.push({
 id:'questions', g:'C', t:'Câu hỏi: Yes/No, Wh-, câu hỏi đuôi, câu hỏi gián tiếp', lv:'A2–B1',
 sum:'Đảo trợ động từ để hỏi, câu hỏi chủ ngữ không dùng do, câu hỏi đuôi và câu hỏi gián tiếp.',
 html:`<p>Tiếng Việt hỏi bằng cách thêm “không?”, “à?” vào cuối câu. Tiếng Anh thì <b>đảo trợ động từ lên trước chủ ngữ</b>. Có năm kiểu câu hỏi cần nắm.</p>

<h3>1 · Câu hỏi Yes/No</h3>
<p>Be, modal và have (thì hoàn thành) tự đảo lên. Động từ thường phải mượn <b>do/does/did</b>, và động từ chính trở về nguyên mẫu.</p>
<div class="tw"><table>
<tr><th>Câu khẳng định</th><th>Câu hỏi</th></tr>
<tr><td>She is a doctor.</td><td><b>Is she</b> a doctor?</td></tr>
<tr><td>They can swim.</td><td><b>Can they</b> swim?</td></tr>
<tr><td>He has finished.</td><td><b>Has he</b> finished?</td></tr>
<tr><td>You live here.</td><td><b>Do you</b> live here?</td></tr>
<tr><td>She went out.</td><td><b>Did she go</b> out?</td></tr>
</table></div>

<h3>2 · Câu hỏi Wh-</h3>
<p>Từ để hỏi + trợ động từ + chủ ngữ + V: <i><b>Where do you</b> work? <b>What did she</b> say? <b>How long have you</b> been here?</i></p>
<p>Từ để hỏi: what, which, who, whose, where, when, why, how, how much / many / long / often / far.</p>
<div class="en">Who are you talking <b>to</b>? · Where are you <b>from</b>? <span class="mini">(giới từ thường đứng cuối câu hỏi)</span></div>

<h3>3 · Câu hỏi chủ ngữ: không dùng do/did</h3>
<p>Khi <b>who, what, which</b> chính là chủ ngữ, giữ nguyên trật tự câu khẳng định.</p>
<div class="tw"><table>
<tr><th>Hỏi chủ ngữ</th><th>Hỏi tân ngữ</th></tr>
<tr><td><b>Who called</b> you? <span class="mini">(ai gọi cho bạn)</span></td><td><b>Who did you call</b>? <span class="mini">(bạn gọi cho ai)</span></td></tr>
<tr><td><b>What happened</b>?</td><td><b>What did you do</b>?</td></tr>
<tr><td><b>Which team won</b>?</td><td><b>Which team did you support</b>?</td></tr>
</table></div>

<h3>4 · Câu hỏi đuôi (tag questions)</h3>
<p>Câu khẳng định → đuôi phủ định; câu phủ định → đuôi khẳng định. Đuôi dùng lại trợ động từ của câu chính và một đại từ.</p>
<div class="en">You’re coming, <b>aren’t you</b>? · She doesn’t eat meat, <b>does she</b>? · They went home, <b>didn’t they</b>?</div>
<div class="tw"><table>
<tr><th>Trường hợp đặc biệt</th><th>Ví dụ</th></tr>
<tr><td>I am → aren’t I</td><td>I’m late, <b>aren’t I</b>?</td></tr>
<tr><td>Let’s → shall we</td><td>Let’s go, <b>shall we</b>?</td></tr>
<tr><td>Câu mệnh lệnh → will you</td><td>Close the door, <b>will you</b>?</td></tr>
<tr><td>never, hardly, nobody… mang nghĩa phủ định → đuôi khẳng định</td><td>He never complains, <b>does he</b>?</td></tr>
<tr><td>There is/are → đuôi dùng there</td><td>There’s a problem, <b>isn’t there</b>?</td></tr>
</table></div>

<h3>5 · Câu hỏi gián tiếp</h3>
<p>Sau <i>Could you tell me…, Do you know…, I wonder…</i>, phần câu hỏi giữ <b>trật tự câu khẳng định</b>: không đảo, không do/did. Câu hỏi Yes/No dùng <b>if / whether</b>.</p>
<div class="en bad">Could you tell me where <b>is the station</b>?</div>
<div class="en good">Could you tell me where <b>the station is</b>?</div>
<div class="en bad">Do you know what time <b>does the shop open</b>?</div>
<div class="en good">Do you know what time <b>the shop opens</b>?</div>
<div class="en good">I wonder <b>if she is</b> coming.</div>

<h3>6 · Lỗi người Việt hay mắc</h3>
<div class="en bad">What <b>you did</b> yesterday?</div>
<div class="en good">What <b>did you do</b> yesterday?</div>
<div class="en bad">Who <b>did call</b> you?</div>
<div class="en good">Who <b>called</b> you? <span class="mini">(who là chủ ngữ)</span></div>
<div class="en bad">Where <b>she works</b>?</div>
<div class="en good">Where <b>does she work</b>?</div>
<div class="note">Khi nói chuyện, người bản xứ đôi khi hỏi bằng ngữ điệu lên: <i>You like coffee?</i> Nhưng trong bài viết và bài kiểm tra, hãy dùng đủ trợ động từ.</div>
<div class="note v"><b>IELTS Speaking:</b> dùng câu hỏi gián tiếp để hỏi lại giám khảo một cách lịch sự: <i>Could you tell me what you mean by “public spaces”?</i></div>
<div class="note g"><b>Nhớ nhanh:</b> trợ động từ + S + V. Who/what làm chủ ngữ thì không dùng do. Đuôi ngược dấu với câu chính. Câu hỏi gián tiếp: không đảo.</div>`,
 q:[
  {q:'___ you finish the report yesterday?',o:['Do','Did','Have','Were'],a:1,e:'Quá khứ đơn với động từ thường → mượn did.'},
  {q:'Who ___ the window? — Tom did.',o:['broke','did break','did broke','breaks'],a:0,e:'Who là chủ ngữ nên không dùng did: Who broke the window?'},
  {q:'She’s from Hue, ___?',o:['doesn’t she','is she','isn’t she','hasn’t she'],a:2,e:'She’s = she is, câu khẳng định → đuôi isn’t she.'},
  {q:'Chọn câu đúng:',o:['Could you tell me where is the bank?','Could you tell me where does the bank is?','Could you tell me the bank where is?','Could you tell me where the bank is?'],a:3,e:'Câu hỏi gián tiếp giữ trật tự khẳng định: where the bank is.'},
  {q:'I’m late, ___?',o:['amn’t I','aren’t I','isn’t I','don’t I'],a:1,e:'Đuôi của I am là aren’t I.'},
  {q:'Tìm lỗi: “What time the train leaves?”',o:['the train leaves → does the train leave','What time → When time','leaves → leaving','the → a'],a:0,e:'Câu hỏi trực tiếp với động từ thường cần trợ động từ does và V nguyên mẫu.'}
 ]
});

GA.push({
 id:'negation', g:'C', t:'Phủ định, trả lời ngắn, so/neither', lv:'A2–B1',
 sum:'Trợ động từ + not, trả lời ngắn, so/neither do I, too/either, không dùng phủ định kép.',
 html:`<p>Câu phủ định tiếng Anh cần <b>trợ động từ + not</b>, và mỗi mệnh đề chỉ có <b>một</b> từ phủ định. Bài này gồm cả cách trả lời ngắn và cách nói “tôi cũng vậy / tôi cũng không”.</p>

<h3>1 · Tạo câu phủ định</h3>
<div class="tw"><table>
<tr><th>Loại động từ</th><th>Phủ định</th><th>Ví dụ</th></tr>
<tr><td>be</td><td>am/is/are/was/were + not</td><td>She <b>isn’t</b> ready.</td></tr>
<tr><td>modal</td><td>modal + not</td><td>You <b>shouldn’t</b> worry.</td></tr>
<tr><td>thì hoàn thành</td><td>have/has/had + not</td><td>I <b>haven’t seen</b> it.</td></tr>
<tr><td>động từ thường</td><td>do/does/did + not + V nguyên mẫu</td><td>He <b>doesn’t like</b> tea. · We <b>didn’t go</b>.</td></tr>
</table></div>
<div class="note b">Sau doesn’t/didn’t, động từ chính trở về nguyên mẫu. <i>She didn’t <b>went</b></i> ✗ → <i>She didn’t <b>go</b></i> ✓.</div>

<h3>2 · Trả lời ngắn</h3>
<p>Dùng lại trợ động từ của câu hỏi, không lặp động từ chính.</p>
<div class="en">“Do you like jazz?” — “Yes, I <b>do</b>. / No, I <b>don’t</b>.”</div>
<div class="en">“Can she drive?” — “Yes, she <b>can</b>.” · “Has he left?” — “No, he <b>hasn’t</b>.”</div>

<h3>3 · Tôi cũng vậy: so, neither, too, either</h3>
<div class="tw"><table>
<tr><th>Ý</th><th>Cấu trúc</th><th>Ví dụ</th></tr>
<tr><td>Đồng ý với câu khẳng định</td><td><b>So</b> + trợ ĐT + S · S + trợ ĐT, <b>too</b></td><td>“I love pho.” — “<b>So do I</b>.” / “I do, <b>too</b>.”</td></tr>
<tr><td>Đồng ý với câu phủ định</td><td><b>Neither / Nor</b> + trợ ĐT + S · S + trợ ĐT + not, <b>either</b></td><td>“I can’t swim.” — “<b>Neither can I</b>.” / “I can’t, <b>either</b>.”</td></tr>
</table></div>
<div class="note">Sau <b>neither / nor</b>, trợ động từ ở dạng khẳng định (vì neither đã mang nghĩa phủ định): <i>Neither <b>can</b> I</i>, không phải <i>Neither can’t I</i>. Trong khẩu ngữ có thể nói ngắn <i>Me too / Me neither</i>.</div>

<h3>4 · Không dùng phủ định kép</h3>
<p>Tiếng Anh chuẩn chỉ có một phủ định trong mỗi mệnh đề: <i>I don’t know <b>anything</b></i> hoặc <i>I know <b>nothing</b></i>.</p>
<p>Các từ <b>hardly, barely, scarcely, seldom, rarely, never, no one, nothing</b> đã mang nghĩa phủ định → không thêm not, và dùng any- thay cho some-.</p>
<div class="en">I can <b>hardly</b> hear you. · There’s <b>hardly anything</b> left. · She has <b>never</b> been abroad.</div>

<h3>5 · Lỗi người Việt hay mắc</h3>
<div class="en bad">I <b>not understand</b>.</div>
<div class="en good">I <b>don’t understand</b>. <span class="mini">(phải có trợ động từ)</span></div>
<div class="en bad">She doesn’t <b>likes</b> it.</div>
<div class="en good">She doesn’t <b>like</b> it.</div>
<div class="en bad">I don’t have <b>nothing</b> to do.</div>
<div class="en good">I don’t have <b>anything</b> to do.</div>
<div class="en bad">“I don’t like spicy food.” — “<b>So do I</b>.”</div>
<div class="en good">“I don’t like spicy food.” — “<b>Neither do I</b>.” <span class="mini">(đồng ý với câu phủ định)</span></div>
<div class="note v"><b>IELTS Speaking:</b> tiếng Anh thường đặt phủ định ở động từ think: <i>I <b>don’t think</b> it will rain</i> nghe tự nhiên hơn <i>I think it won’t rain</i>. Cách này rất hữu ích ở Part 3 khi phản bác nhẹ nhàng.</div>
<div class="note g"><b>Nhớ nhanh:</b> trợ ĐT + not + V nguyên mẫu. So do I (khẳng định) / Neither do I (phủ định). hardly, never, nothing đã là phủ định: không thêm not.</div>`,
 q:[
  {q:'“I’ve never been to Japan.” — “___.”',o:['So have I','Neither have I','Neither I have','So I haven’t'],a:1,e:'Câu gốc mang nghĩa phủ định (never) → Neither + trợ ĐT + S.'},
  {q:'He ___ to the meeting yesterday.',o:['didn’t came','not came','didn’t come','don’t come'],a:2,e:'Quá khứ phủ định: didn’t + V nguyên mẫu.'},
  {q:'“Do you speak French?” — “No, I ___.”',o:['don’t','not','no speak','am not'],a:0,e:'Trả lời ngắn dùng lại trợ động từ của câu hỏi: do → don’t.'},
  {q:'Chọn câu đúng:',o:['I can’t hardly hear you.','I hardly can’t hear you.','I can hardly not hear you.','I can hardly hear you.'],a:3,e:'hardly đã mang nghĩa phủ định, không thêm not.'},
  {q:'“I love this song.” — “I do, ___.”',o:['either','neither','too','so'],a:2,e:'Đồng ý với câu khẳng định, đặt cuối câu → too.'},
  {q:'Tìm lỗi: “There isn’t nobody in the office.”',o:['isn’t → aren’t','nobody → anybody','in → at','There → It'],a:1,e:'Phủ định kép. Đã có isn’t thì dùng anybody (hoặc There is nobody).'}
 ]
});

GA.push({
 id:'passive', g:'C', t:'Câu bị động', lv:'B1–B2',
 sum:'Be + V3 ở mọi thì, với modal, hai tân ngữ, It is said that…, get-passive và cách dùng trong IELTS.',
 html:`<p>Câu bị động đưa đối tượng <b>chịu tác động</b> lên làm chủ ngữ. Dùng khi người làm không quan trọng, không rõ, hoặc khi muốn tập trung vào sự việc. Công thức chung: <b>be (chia theo thì) + V3</b>.</p>

<h3>1 · Bị động ở các thì</h3>
<div class="tw"><table>
<tr><th>Thì</th><th>Chủ động</th><th>Bị động</th></tr>
<tr><td>Hiện tại đơn</td><td>They clean the room every day.</td><td>The room <b>is cleaned</b> every day.</td></tr>
<tr><td>Hiện tại tiếp diễn</td><td>They are cleaning the room.</td><td>The room <b>is being cleaned</b>.</td></tr>
<tr><td>Quá khứ đơn</td><td>They cleaned the room.</td><td>The room <b>was cleaned</b>.</td></tr>
<tr><td>Quá khứ tiếp diễn</td><td>They were cleaning the room.</td><td>The room <b>was being cleaned</b>.</td></tr>
<tr><td>Hiện tại hoàn thành</td><td>They have cleaned the room.</td><td>The room <b>has been cleaned</b>.</td></tr>
<tr><td>Quá khứ hoàn thành</td><td>They had cleaned the room.</td><td>The room <b>had been cleaned</b>.</td></tr>
<tr><td>Tương lai đơn</td><td>They will clean the room.</td><td>The room <b>will be cleaned</b>.</td></tr>
<tr><td>Modal</td><td>They must clean the room.</td><td>The room <b>must be cleaned</b>.</td></tr>
<tr><td>Modal + have V3</td><td>They should have cleaned it.</td><td>It <b>should have been cleaned</b>.</td></tr>
</table></div>
<div class="note">Chỉ thêm <b>by + người làm</b> khi thông tin đó quan trọng: <i>The novel was written <b>by a nurse</b>.</i> Phần lớn câu bị động không cần by.</div>

<h3>2 · Động từ có hai tân ngữ và nội động từ</h3>
<p>Với <b>give, send, show, offer, tell, teach</b>, có thể lấy người hoặc vật làm chủ ngữ. Lấy người làm chủ ngữ thường tự nhiên hơn.</p>
<div class="en">They gave her a prize. → <b>She was given</b> a prize. / A prize <b>was given to</b> her.</div>
<div class="note b">Chỉ động từ có tân ngữ mới có bị động. <b>happen, occur, arrive, die, exist, appear</b> không có bị động: <i>The accident <b>was happened</b></i> ✗.</div>

<h3>3 · Bị động tường thuật: It is said that… / S is said to…</h3>
<p>Dùng với <b>say, believe, think, report, expect, know, consider</b>.</p>
<div class="en">People say that he is very rich. → <b>It is said that</b> he is very rich. → He <b>is said to be</b> very rich.</div>
<div class="en">People believe the ship sank in 1700. → The ship <b>is believed to have sunk</b> in 1700. <span class="mini">(việc xảy ra trước: to have V3)</span></div>

<h3>4 · Get-passive và khi nào nên dùng bị động</h3>
<p><b>get + V3</b> thân mật hơn, thường dùng cho chuyện bất ngờ hoặc không mong muốn: <i>He <b>got injured</b> in the match. My bike <b>got stolen</b>.</i></p>
<div class="note v"><b>IELTS Task 1 (process):</b> dùng bị động hiện tại đơn và từ nối thứ tự: <i>First, the beans <b>are harvested</b>. They <b>are then dried</b> and roasted, after which they <b>are ground</b>.</i> Task 2: <i><b>It is widely believed that</b>…</i> giúp câu khách quan.</div>
<div class="note b">Đừng bị động hoá mọi câu cho có vẻ học thuật. Khi người làm quan trọng, câu chủ động rõ ràng hơn.</div>

<h3>5 · Lỗi người Việt hay mắc</h3>
<div class="en bad">The bridge was <b>build</b> in 1990.</div>
<div class="en good">The bridge was <b>built</b> in 1990. <span class="mini">(bị động luôn dùng V3)</span></div>
<div class="en bad">This problem <b>can solve</b> by better planning.</div>
<div class="en good">This problem <b>can be solved</b> by better planning. <span class="mini">(vấn đề không tự giải quyết)</span></div>
<div class="en bad">The accident <b>was happened</b> last night.</div>
<div class="en good">The accident <b>happened</b> last night.</div>
<div class="en bad">English <b>is speaking</b> all over the world.</div>
<div class="en good">English <b>is spoken</b> all over the world.</div>
<div class="note g"><b>Nhớ nhanh:</b> be (đúng thì) + V3. Tiếp diễn: being V3; hoàn thành: been V3; modal: be V3. happen, occur, arrive không có bị động.</div>`,
 q:[
  {q:'The new hospital ___ at the moment.',o:['is building','is being built','is built','has building'],a:1,e:'Đang diễn ra và bị động → is being + V3.'},
  {q:'Coffee beans ___ in many countries, including Vietnam.',o:['are grown','are growing','grow by','is grown'],a:0,e:'Sự thật chung, bị động, chủ ngữ số nhiều → are grown.'},
  {q:'The earthquake ___ at 3 a.m.',o:['was occurred','has been occurred','occurred','was occurring by'],a:2,e:'occur là nội động từ, không có bị động.'},
  {q:'The thief is believed ___ the country last week.',o:['to leave','leaving','that he left','to have left'],a:3,e:'Việc rời đi xảy ra trước lúc “believe” → to have + V3.'},
  {q:'Chọn câu đúng:',o:['The results will announced tomorrow.','The results will be announced tomorrow.','The results will be announce tomorrow.','The results will being announced tomorrow.'],a:1,e:'Bị động tương lai: will be + V3.'},
  {q:'Tìm lỗi: “The letters was sent yesterday.”',o:['was → were','sent → send','yesterday → tomorrow','The → A'],a:0,e:'Chủ ngữ số nhiều (letters) → were sent.'}
 ]
});

GA.push({
 id:'conditionals', g:'C', t:'Câu điều kiện & câu ước', lv:'B1–B2',
 sum:'Điều kiện loại 0/1/2/3 và hỗn hợp, unless, in case, đảo ngữ điều kiện, wish/if only.',
 html:`<p>Câu điều kiện có hai vế: mệnh đề <b>if</b> (điều kiện) và mệnh đề chính (kết quả). Chọn loại nào phụ thuộc vào việc điều kiện có thật hay không, và nói về hiện tại hay quá khứ.</p>

<h3>1 · Bốn loại cơ bản</h3>
<div class="tw"><table>
<tr><th>Loại</th><th>Mệnh đề if</th><th>Mệnh đề chính</th><th>Dùng khi</th><th>Ví dụ</th></tr>
<tr><td>0</td><td>hiện tại đơn</td><td>hiện tại đơn</td><td>sự thật, quy luật</td><td>If you <b>heat</b> ice, it <b>melts</b>.</td></tr>
<tr><td>1</td><td>hiện tại đơn</td><td>will / can / may + V</td><td>có thể xảy ra trong tương lai</td><td>If it <b>rains</b>, we <b>will stay</b> home.</td></tr>
<tr><td>2</td><td>quá khứ đơn (were)</td><td>would / could / might + V</td><td>không có thật ở hiện tại, giả định</td><td>If I <b>had</b> more time, I <b>would learn</b> Korean.</td></tr>
<tr><td>3</td><td>quá khứ hoàn thành</td><td>would / could / might + have V3</td><td>không có thật ở quá khứ</td><td>If she <b>had studied</b>, she <b>would have passed</b>.</td></tr>
</table></div>
<div class="note b">Loại 1: <b>không dùng will</b> trong mệnh đề if: <i>If it <b>will rain</b></i> ✗. Loại 2: <i>If I <b>were</b> you</i> là dạng chuẩn; <i>was</i> vẫn gặp trong khẩu ngữ nhưng nên tránh khi viết.</div>

<h3>2 · Câu điều kiện hỗn hợp</h3>
<div class="en">If I <b>had taken</b> that job, I <b>would be</b> rich now. <span class="mini">(điều kiện quá khứ → kết quả hiện tại)</span></div>
<div class="en">If I <b>were</b> more careful, I <b>wouldn’t have made</b> that mistake. <span class="mini">(tính cách hiện tại → kết quả quá khứ)</span></div>

<h3>3 · Thay cho if: unless, provided that, as long as, in case</h3>
<div class="tw"><table>
<tr><th>Từ</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>unless</b></td><td>= if … not</td><td>You won’t pass <b>unless</b> you practise.</td></tr>
<tr><td><b>provided (that)</b>, <b>as long as</b></td><td>miễn là</td><td>You can borrow my car <b>as long as</b> you drive carefully.</td></tr>
<tr><td><b>in case</b></td><td>phòng khi (làm trước để phòng)</td><td>Take an umbrella <b>in case</b> it rains.</td></tr>
</table></div>
<div class="note"><b>in case ≠ if.</b> <i>Take an umbrella in case it rains</i> = mang ô ngay bây giờ, mưa hay không cũng mang. <i>Take an umbrella if it rains</i> = chỉ mang khi trời mưa.</div>

<h3>4 · Đảo ngữ điều kiện (trang trọng)</h3>
<div class="tw"><table>
<tr><th>Loại</th><th>Cấu trúc</th><th>Ví dụ</th></tr>
<tr><td>1</td><td><b>Should</b> + S + V</td><td><b>Should you need</b> help, please call us.</td></tr>
<tr><td>2</td><td><b>Were</b> + S + (to V)</td><td><b>Were I</b> in your position, I would accept. · <b>Were</b> prices <b>to rise</b>, …</td></tr>
<tr><td>3</td><td><b>Had</b> + S + V3</td><td><b>Had we known</b>, we would have come earlier.</td></tr>
</table></div>
<p>Bỏ if và đảo trợ động từ lên. Phủ định: <i><b>Had we not</b> known…</i>, không viết <i>Hadn’t we known</i>.</p>

<h3>5 · wish / if only</h3>
<div class="tw"><table>
<tr><th>Ước về</th><th>Cấu trúc</th><th>Ví dụ</th></tr>
<tr><td>hiện tại</td><td>wish + quá khứ đơn</td><td>I wish I <b>lived</b> closer to work.</td></tr>
<tr><td>quá khứ</td><td>wish + quá khứ hoàn thành</td><td>I wish I <b>had listened</b> to you.</td></tr>
<tr><td>phàn nàn về hành động người khác</td><td>wish + sb + would V</td><td>I wish you <b>would stop</b> interrupting.</td></tr>
</table></div>

<h3>6 · Lỗi người Việt hay mắc</h3>
<div class="en bad">If I <b>will have</b> time, I will call you.</div>
<div class="en good">If I <b>have</b> time, I will call you.</div>
<div class="en bad">If I <b>am</b> rich, I would buy a house.</div>
<div class="en good">If I <b>were</b> rich, I would buy a house. <span class="mini">(giả định → lùi về quá khứ)</span></div>
<div class="en bad">If I had known, I <b>would come</b>.</div>
<div class="en good">If I had known, I <b>would have come</b>.</div>
<div class="en bad">Unless you <b>don’t hurry</b>, you’ll be late.</div>
<div class="en good">Unless you <b>hurry</b>, you’ll be late. <span class="mini">(unless đã chứa “not”)</span></div>
<div class="note v"><b>IELTS Task 2:</b> loại 2 và đảo ngữ giúp nêu giả định thuyết phục: <i>If public transport <b>were</b> free, fewer people <b>would drive</b>.</i> · <i><b>Were</b> governments <b>to tax</b> sugary drinks, consumption would fall.</i></div>
<div class="note g"><b>Nhớ nhanh:</b> 1 = hiện tại + will; 2 = quá khứ + would; 3 = had V3 + would have V3. Không will sau if. unless = if not. wish lùi một thì.</div>`,
 q:[
  {q:'If it ___ tomorrow, we’ll cancel the picnic.',o:['will rain','rains','rained','would rain'],a:1,e:'Loại 1: mệnh đề if dùng hiện tại đơn, không dùng will.'},
  {q:'If I ___ you, I would talk to the manager.',o:['were','am','had been','will be'],a:0,e:'Loại 2 (lời khuyên giả định): If I were you.'},
  {q:'If she had left earlier, she ___ the train.',o:['would catch','will catch','would have caught','had caught'],a:2,e:'Loại 3: had V3 → would have V3.'},
  {q:'___ you need any further information, please contact us.',o:['Would','Had','Were','Should'],a:3,e:'Đảo ngữ loại 1 (trang trọng): Should + S + V.'},
  {q:'Take some cash ___ the restaurant doesn’t accept cards.',o:['unless','in case','as long as','provided'],a:1,e:'Mang tiền mặt để phòng trường hợp nhà hàng không nhận thẻ → in case.'},
  {q:'Chọn câu đúng:',o:['I wish I have a bigger flat.','I wish I will have a bigger flat.','I wish I had a bigger flat.','I wish I am having a bigger flat.'],a:2,e:'Ước điều trái với hiện tại → wish + quá khứ đơn.'}
 ]
});

GA.push({
 id:'reported', g:'C', t:'Câu tường thuật', lv:'B1–B2',
 sum:'Lùi thì, đổi đại từ và trạng từ, tường thuật câu hỏi và mệnh lệnh, các động từ tường thuật.',
 html:`<p>Câu tường thuật kể lại lời người khác mà không trích nguyên văn. Khi động từ tường thuật ở quá khứ (said, told, asked), thường phải <b>lùi thì</b>, đổi đại từ và các từ chỉ thời gian, nơi chốn cho khớp với lúc kể lại.</p>

<h3>1 · Lùi thì</h3>
<div class="tw"><table>
<tr><th>Lời nói trực tiếp</th><th>Câu tường thuật</th></tr>
<tr><td>“I <b>am</b> tired.”</td><td>She said (that) she <b>was</b> tired.</td></tr>
<tr><td>“I <b>am working</b>.”</td><td>He said he <b>was working</b>.</td></tr>
<tr><td>“I <b>have finished</b>.”</td><td>She said she <b>had finished</b>.</td></tr>
<tr><td>“I <b>finished</b> it.”</td><td>He said he <b>had finished</b> it. <span class="mini">(giữ finished cũng được nếu rõ nghĩa)</span></td></tr>
<tr><td>“I <b>will</b> call you.”</td><td>She said she <b>would</b> call me.</td></tr>
<tr><td>“I <b>can</b> help.”</td><td>He said he <b>could</b> help.</td></tr>
<tr><td>“I <b>must</b> go.”</td><td>She said she <b>had to</b> go. <span class="mini">(hoặc giữ must)</span></td></tr>
</table></div>
<div class="note">would, could, should, might, ought to: giữ nguyên.</div>

<h3>2 · Đổi trạng từ thời gian và nơi chốn</h3>
<div class="tw"><table>
<tr><th>Trực tiếp</th><th>Tường thuật</th><th>Trực tiếp</th><th>Tường thuật</th></tr>
<tr><td>now</td><td>then, at that time</td><td>next week</td><td>the following week</td></tr>
<tr><td>today</td><td>that day</td><td>last week</td><td>the week before, the previous week</td></tr>
<tr><td>tomorrow</td><td>the next day, the following day</td><td>here</td><td>there</td></tr>
<tr><td>yesterday</td><td>the day before, the previous day</td><td>this</td><td>that</td></tr>
<tr><td>ago</td><td>before, earlier</td><td></td><td></td></tr>
</table></div>
<p>Đại từ đổi theo người kể: “<b>I</b> like <b>your</b> idea,” she told me. → She told me <b>she</b> liked <b>my</b> idea.</p>

<h3>3 · Tường thuật câu hỏi và mệnh lệnh</h3>
<p><b>Câu hỏi:</b> trật tự câu khẳng định, bỏ do/did, bỏ dấu hỏi. Câu Yes/No dùng <b>if / whether</b>.</p>
<div class="en">“Where do you live?” → She asked me <b>where I lived</b>.</div>
<div class="en">“Are you hungry?” → He asked <b>if/whether I was</b> hungry.</div>
<p><b>Mệnh lệnh, yêu cầu:</b> tell / ask + sb + (not) to V.</p>
<div class="en">“Close the door.” → He <b>told me to close</b> the door.</div>
<div class="en">“Please don’t shout.” → She <b>asked us not to shout</b>.</div>
<div class="note b"><b>say</b> không đi trực tiếp với người: <i>He said <b>me</b></i> ✗. Dùng <i>He <b>told me</b></i> hoặc <i>He <b>said to me</b></i>.</div>

<h3>4 · Các động từ tường thuật khác</h3>
<div class="tw"><table>
<tr><th>Động từ</th><th>Cấu trúc</th><th>Ví dụ</th></tr>
<tr><td>suggest</td><td>+ V-ing / + that S (should) V</td><td>He <b>suggested going</b> by train. · He suggested <b>that we (should) leave</b> early.</td></tr>
<tr><td>deny</td><td>+ V-ing</td><td>She <b>denied taking</b> the money.</td></tr>
<tr><td>admit</td><td>+ V-ing / + that</td><td>He <b>admitted breaking</b> the window.</td></tr>
<tr><td>warn</td><td>+ sb (not) to V</td><td>They <b>warned us not to swim</b> there.</td></tr>
<tr><td>promise, refuse, offer</td><td>+ to V</td><td>She <b>promised to help</b>. · He <b>refused to answer</b>.</td></tr>
<tr><td>advise</td><td>+ sb to V</td><td>The doctor <b>advised me to rest</b>.</td></tr>
<tr><td>apologise</td><td>+ for V-ing</td><td>He <b>apologised for being</b> late.</td></tr>
</table></div>

<h3>5 · Khi nào không cần lùi thì</h3>
<ul>
<li>Động từ tường thuật ở hiện tại: <i>She <b>says</b> she <b>is</b> tired.</i></li>
<li>Điều vẫn còn đúng lúc kể lại hoặc là sự thật chung: <i>He said the Earth <b>goes</b> round the Sun.</i> · <i>She told me she <b>lives</b> in Da Nang</i> (cô ấy vẫn sống ở đó). Trong trường hợp này lùi thì cũng không sai.</li>
</ul>

<h3>6 · Lỗi người Việt hay mắc</h3>
<div class="en bad">He <b>said me</b> that he was busy.</div>
<div class="en good">He <b>told me</b> that he was busy.</div>
<div class="en bad">She asked me where <b>did I live</b>.</div>
<div class="en good">She asked me where <b>I lived</b>. <span class="mini">(không đảo trong câu hỏi tường thuật)</span></div>
<div class="en bad">He suggested <b>me to take</b> a break.</div>
<div class="en good">He suggested <b>that I take</b> a break. / He suggested <b>taking</b> a break.</div>
<div class="en bad">She told me <b>don’t worry</b>.</div>
<div class="en good">She told me <b>not to worry</b>.</div>
<div class="note v"><b>IELTS:</b> Speaking Part 2 kể chuyện: <i>My friend <b>told me that</b>… · She <b>advised me to</b>…</i> Writing Task 2 dẫn ý kiến: <i>Experts <b>warn that</b>… · Research <b>suggests that</b>…</i> (ở đây suggest = cho thấy, dùng hiện tại).</div>
<div class="note g"><b>Nhớ nhanh:</b> lùi một thì, đổi I/you, today/tomorrow/here. Câu hỏi tường thuật không đảo. Mệnh lệnh: tell sb (not) to V. say + that; tell + người.</div>`,
 q:[
  {q:'“I’m busy,” she said. → She said that she ___ busy.',o:['is','was','has been','be'],a:1,e:'Động từ tường thuật ở quá khứ → lùi am thành was.'},
  {q:'He asked me where ___.',o:['I worked','did I work','do I work','I did work'],a:0,e:'Câu hỏi tường thuật giữ trật tự khẳng định, không dùng did.'},
  {q:'“Don’t touch the wire,” the electrician said. → The electrician told us ___ the wire.',o:['don’t touch','not touching','no touch','not to touch'],a:3,e:'Mệnh lệnh phủ định: tell sb not to V.'},
  {q:'“I’ll call you tomorrow,” he said. (kể lại một tuần sau) → He said he would call me ___.',o:['tomorrow','the next day','yesterday','the day before'],a:1,e:'Kể lại sau đó, tomorrow → the next day / the following day.'},
  {q:'She denied ___ the email.',o:['to send','send','sending','that sending'],a:2,e:'deny + V-ing.'},
  {q:'Tìm lỗi: “My boss said me that the meeting was cancelled.”',o:['said me → told me','was → is','cancelled → cancel','the meeting → meeting'],a:0,e:'say không đi trực tiếp với tân ngữ chỉ người; dùng told me.'}
 ]
});

/* ga_D.js */
/* ===== Ngữ pháp A–Z · Nhóm D: Mệnh đề & câu nâng cao ===== */

GA.push({
 id:'sentences', g:'D', t:'Cấu trúc câu: đơn, ghép, phức', lv:'A2–B2',
 sum:'Năm mẫu câu gốc, cách nối mệnh đề đúng dấu câu và giữ các vế song song.',
 html:`<p>Mọi câu tiếng Anh đều xây từ một số mẫu gốc. Hiểu mẫu câu giúp bạn tránh hai lỗi nặng nhất trong Writing: câu chạy (hai câu dính bằng dấu phẩy) và câu cụt (thiếu mệnh đề chính).</p>
<h3>1 · Năm mẫu câu cơ bản</h3>
<div class="tw"><table><tr><th>Mẫu</th><th>Ví dụ</th><th>Ghi chú</th></tr>
<tr><td><b>S + V</b></td><td>Prices <b>rose</b>.</td><td>Nội động từ, không cần tân ngữ</td></tr>
<tr><td><b>S + V + O</b></td><td>The government <b>raised</b> taxes.</td><td>Ngoại động từ: phải có tân ngữ</td></tr>
<tr><td><b>S + V + C</b></td><td>The results <b>seem</b> reliable.</td><td>be, seem, become, look… + tính từ/danh từ</td></tr>
<tr><td><b>S + V + O + O</b></td><td>My manager <b>gave</b> me a second chance.</td><td>= gave a second chance <b>to</b> me</td></tr>
<tr><td><b>S + V + O + C</b></td><td>The news <b>made</b> her happy.</td><td>make, find, keep, consider + O + tính từ/danh từ</td></tr></table></div>
<div class="note">Phân biệt <b>rise</b> (nội, S+V) và <b>raise</b> (ngoại, S+V+O): <i>Prices rose</i> nhưng <i>The company raised prices</i>.</div>
<h3>2 · Câu đơn, câu ghép, câu phức</h3>
<div class="tw"><table><tr><th>Loại</th><th>Cấu tạo</th><th>Ví dụ</th></tr>
<tr><td>Câu đơn</td><td>1 mệnh đề độc lập</td><td>Online learning is flexible.</td></tr>
<tr><td>Câu ghép</td><td>2 mệnh đề độc lập + <b>, and / but / or / so / yet</b> hoặc dấu <b>;</b></td><td>Online learning is flexible, <b>but</b> it requires discipline.</td></tr>
<tr><td>Câu phức</td><td>1 mệnh đề chính + mệnh đề phụ (because, although, which, that…)</td><td><b>Although</b> online learning is flexible, it requires discipline.</td></tr></table></div>
<h3>3 · Câu chạy và câu cụt</h3>
<p>Câu chạy (comma splice) là hai mệnh đề độc lập nối bằng dấu phẩy. Câu cụt (fragment) là một mệnh đề phụ hoặc cụm từ đứng một mình như một câu.</p>
<div class="en bad">Many students work part-time, they need money for rent. <span class="mini">(câu chạy)</span></div>
<div class="en good">Many students work part-time <b>because</b> they need money for rent. <span class="mini">(hoặc dùng dấu chấm / dấu chấm phẩy)</span></div>
<div class="en bad">House prices have doubled. Which is why young people rent. <span class="mini">(câu cụt)</span></div>
<div class="en good">House prices have doubled, <b>which is why</b> young people rent.</div>
<h3>4 · Tính song song (parallelism)</h3>
<p>Các vế nối bằng <b>and / or / but</b>, <b>both… and</b>, <b>not only… but also</b> phải cùng dạng ngữ pháp.</p>
<div class="en bad">The policy aims to reduce traffic, cutting emissions and to improve safety.</div>
<div class="en good">The policy aims <b>to reduce</b> traffic, <b>cut</b> emissions and <b>improve</b> safety.</div>
<h3>5 · Lỗi người Việt hay mắc</h3>
<div class="en bad">My hometown is very beautiful, it has many lakes.</div>
<div class="en good">My hometown is very beautiful<b>;</b> it has many lakes. / …beautiful<b>, and</b> it has many lakes.</div>
<p class="mini">Tiếng Việt nối hai ý bằng dấu phẩy rất tự nhiên. Tiếng Anh thì không.</p>
<div class="en bad">There are many people go to work by motorbike.</div>
<div class="en good">There are many people <b>who</b> go to work by motorbike. / Many people go to work by motorbike.</div>
<p class="mini">Một mệnh đề chỉ có một động từ chia. "are" và "go" cần một từ nối (who).</p>
<div class="en bad">Because the cost is high. Many families cannot afford it.</div>
<div class="en good">Because the cost is high<b>,</b> many families cannot afford it.</div>
<div class="note v"><b>IELTS:</b> Band 7 cần "một loạt câu phức" và "nhiều câu không lỗi". Trộn đều câu đơn ngắn để nhấn ý với câu phức để giải thích: <i>This matters. When young people cannot afford housing, they delay marriage and starting a family.</i> Đừng viết mọi câu dài 40 từ — dễ sinh câu chạy.</div>
<div class="note g"><b>Nhớ nhanh:</b> mỗi mệnh đề có một động từ chia; hai mệnh đề độc lập cần liên từ, dấu chấm phẩy hoặc dấu chấm — không chỉ dấu phẩy.</div>`,
 q:[
 {q:'Chọn câu đúng.',o:['Many students work part-time, they need money for rent.','Many students work part-time they need money for rent.','Many students work part-time because they need money for rent.','Many students work part-time. Because they need money for rent.'],a:2,e:'Hai mệnh đề độc lập không nối bằng dấu phẩy. "Because…" đứng một mình thành câu cụt.'},
 {q:'"The news made her happy." thuộc mẫu câu nào?',o:['S-V-O','S-V-O-C','S-V-O-O','S-V-C'],a:1,e:'"her" là tân ngữ, "happy" là bổ ngữ cho tân ngữ → S-V-O-C.'},
 {q:'Tìm lỗi: "The new policy aims to reduce traffic, cutting emissions and to improve safety."',o:['aims','to reduce','cutting emissions','to improve'],a:2,e:'Các vế phải song song: to reduce…, (to) cut…, and (to) improve.'},
 {q:'The plan was expensive, ___ it was approved.',o:['so','because','however','but'],a:3,e:'Hai ý tương phản trong câu ghép dùng ", but". "however" sau dấu phẩy tạo câu chạy.'},
 {q:'Câu nào là một câu hoàn chỉnh?',o:['As a result, house prices have risen sharply.','Which is why many people move to cities.','For example, the rising cost of housing.','Although the government has invested heavily.'],a:0,e:'Ba câu còn lại thiếu mệnh đề chính: là câu cụt.'},
 {q:'Chọn cách viết đúng.',o:['My manager gave a second chance me.','My manager gave to me a second chance.','My manager gave for me a second chance.','My manager gave a second chance to me.'],a:3,e:'give + người + vật, hoặc give + vật + to + người.'}
 ]
});

GA.push({
 id:'relative', g:'D', t:'Mệnh đề quan hệ', lv:'B1–B2',
 sum:'who, which, that, whose, where…: nối thông tin vào danh từ, có phẩy hoặc không phẩy.',
 html:`<p>Mệnh đề quan hệ bổ sung thông tin cho một danh từ đứng ngay trước nó. Tiếng Việt dùng "mà", "người mà"; tiếng Anh chọn đại từ theo loại danh từ và vai trò trong mệnh đề.</p>
<h3>1 · Chọn đại từ quan hệ</h3>
<div class="tw"><table><tr><th>Từ</th><th>Thay cho</th><th>Ví dụ</th></tr>
<tr><td><b>who</b></td><td>người (chủ ngữ, tân ngữ)</td><td>Students <b>who</b> study abroad become independent.</td></tr>
<tr><td><b>whom</b></td><td>người (tân ngữ, trang trọng; bắt buộc sau giới từ)</td><td>The manager <b>to whom</b> I spoke was helpful.</td></tr>
<tr><td><b>which</b></td><td>vật, sự việc</td><td>The bridge <b>which</b> collapsed was built in 1990.</td></tr>
<tr><td><b>that</b></td><td>người hoặc vật, chỉ trong mệnh đề xác định</td><td>The book <b>that</b> I borrowed is overdue.</td></tr>
<tr><td><b>whose</b></td><td>sở hữu (của người/vật)</td><td>The woman <b>whose</b> car was stolen called the police.</td></tr>
<tr><td><b>where / when / why</b></td><td>nơi chốn / thời gian / lý do</td><td>the village <b>where</b> I grew up · the year <b>when</b> I left · the reason <b>why</b> he quit</td></tr></table></div>
<h3>2 · Xác định và không xác định</h3>
<div class="tw"><table><tr><th></th><th>Xác định</th><th>Không xác định</th></tr>
<tr><td>Chức năng</td><td>Cho biết <i>người/vật nào</i>; bỏ đi câu mất nghĩa</td><td>Thêm thông tin phụ; bỏ đi câu vẫn đủ nghĩa</td></tr>
<tr><td>Dấu phẩy</td><td>Không</td><td>Có, hai đầu</td></tr>
<tr><td>Dùng <b>that</b>?</td><td>Được</td><td><b>Không</b></td></tr>
<tr><td>Bỏ đại từ?</td><td>Được nếu là tân ngữ</td><td>Không</td></tr></table></div>
<div class="en">Students <b>who live on campus</b> pay less for transport. <span class="mini">(chỉ nhóm sống trong trường)</span></div>
<div class="en">Hanoi, <b>which is the capital of Vietnam</b>, has a population of over 8 million. <span class="mini">(Hà Nội chỉ có một, thông tin phụ)</span></div>
<h3>3 · Giới từ + which/whom, bỏ đại từ</h3>
<div class="en">This is the house <b>in which</b> I grew up. = the house <b>where</b> I grew up = the house (that) I grew up <b>in</b>.</div>
<div class="en">The film (<b>that</b>) we watched was boring. <span class="mini">(that là tân ngữ → bỏ được)</span></div>
<div class="note b">Sau giới từ chỉ dùng <b>which / whom</b>, không dùng <i>that</i> hay <i>who</i>: <s>the person to who</s>, <s>the house in that</s>.</div>
<h3>4 · "which" chỉ cả mệnh đề trước</h3>
<div class="en good">Fees have risen sharply, <b>which has made university less accessible</b>.</div>
<p class="mini">Luôn có dấu phẩy, luôn dùng which (không dùng that/what). Động từ chia số ít.</p>
<h3>5 · Lỗi người Việt hay mắc</h3>
<div class="en bad">The project, which <b>it</b> was funded by the EU, finished last year.</div>
<div class="en good">The project, which was funded by the EU, finished last year.</div>
<p class="mini">Đại từ quan hệ đã là chủ ngữ. Không thêm it/he/they.</p>
<div class="en bad">My father, <b>that</b> is a teacher, works very hard.</div>
<div class="en good">My father, <b>who</b> is a teacher, works very hard.</div>
<div class="en bad">This is the city <b>where</b> I visited last year.</div>
<div class="en good">This is the city <b>(that/which)</b> I visited last year.</div>
<p class="mini">"visit" cần tân ngữ, nên dùng which/that. "where" chỉ dùng khi mệnh đề đã đủ: <i>the city where I was born</i>.</p>
<div class="note v"><b>IELTS:</b> mệnh đề "which" chỉ cả câu giúp nối nguyên nhân–hệ quả gọn hơn "Therefore": <i>Many graduates cannot find jobs in their field, which leads to a loss of motivation.</i> Dùng 1–2 lần mỗi bài là đủ.</div>
<div class="note g"><b>Nhớ nhanh:</b> có phẩy → không dùng that; sau giới từ → which/whom; đại từ quan hệ đã thay danh từ, đừng lặp it/he.</div>`,
 q:[
 {q:'The woman ___ car was stolen called the police.',o:['who','which','whose','whom'],a:2,e:'Chỉ sở hữu (xe của người phụ nữ) → whose.'},
 {q:'Chọn câu đúng.',o:['Hanoi, that is the capital of Vietnam, is very crowded.','Hanoi, which is the capital of Vietnam, is very crowded.','Hanoi which is the capital of Vietnam is very crowded.','Hanoi, where is the capital of Vietnam, is very crowded.'],a:1,e:'Mệnh đề không xác định: có phẩy hai đầu, dùng which, không dùng that.'},
 {q:'This is the house ___ I grew up.',o:['which','that','when','where'],a:3,e:'"grew up" không có tân ngữ, cần trạng từ nơi chốn → where (= in which).'},
 {q:'Tìm lỗi: "The project, which it was funded by the EU, finished last year."',o:['which','it','was funded','finished'],a:1,e:'which đã là chủ ngữ của mệnh đề, thêm "it" là thừa.'},
 {q:'Nối: "Fees have risen. This has made university less accessible."',o:['Fees have risen, which has made university less accessible.','Fees have risen, that has made university less accessible.','Fees have risen, what has made university less accessible.','Fees have risen which they have made university less accessible.'],a:0,e:'Chỉ cả mệnh đề trước dùng ", which". Không dùng that/what.'},
 {q:'The manager to ___ I spoke was very helpful.',o:['who','that','which','whom'],a:3,e:'Sau giới từ chỉ người dùng whom.'}
 ]
});

GA.push({
 id:'reducedrel', g:'D', t:'Rút gọn mệnh đề quan hệ', lv:'B2',
 sum:'Bỏ who/which + be, dùng V-ing, V3, to V hoặc cụm danh từ đồng vị.',
 html:`<p>Khi mệnh đề quan hệ làm chủ ngữ, ta thường rút gọn để câu gọn hơn. Chọn dạng rút gọn theo nghĩa chủ động, bị động hay sau từ chỉ thứ tự.</p>
<h3>1 · Bốn cách rút gọn</h3>
<div class="tw"><table><tr><th>Dạng</th><th>Khi nào</th><th>Đầy đủ → Rút gọn</th></tr>
<tr><td><b>V-ing</b></td><td>Nghĩa chủ động</td><td>people <s>who live</s> → people <b>living</b> in cities</td></tr>
<tr><td><b>V3</b></td><td>Nghĩa bị động</td><td>goods <s>which are produced</s> → goods <b>produced</b> here</td></tr>
<tr><td><b>to V</b></td><td>Sau the first / second / last / only / next, so sánh nhất</td><td>the first person <s>who walked</s> → the first person <b>to walk</b> on the moon</td></tr>
<tr><td><b>Cụm danh từ</b></td><td>Mệnh đề "which/who + be + danh từ" (đồng vị)</td><td>Da Nang, <s>which is</s> <b>a coastal city</b>, …</td></tr></table></div>
<h3>2 · V-ing hay V3?</h3>
<p>Hỏi: danh từ đứng trước <b>tự làm</b> hành động (V-ing) hay <b>bị tác động</b> (V3)?</p>
<div class="en">The number of people <b>using</b> public transport has increased. <span class="mini">(người dùng → chủ động)</span></div>
<div class="en">The report <b>published</b> last week shows a sharp rise. <span class="mini">(báo cáo được xuất bản → bị động)</span></div>
<div class="note">V-ing rút gọn được cả mệnh đề hiện tại lẫn quá khứ: <i>the man who stood / is standing at the door</i> → <i>the man standing at the door</i>. Nhưng hành động xảy ra một lần trong quá khứ thì thường giữ mệnh đề: <i>the man who <b>stole</b> my bike</i>, không nói <s>the man stealing my bike</s> nếu muốn nói việc đã xảy ra.</div>
<h3>3 · to V và cụm đồng vị</h3>
<div class="en">She was the only candidate <b>to answer</b> every question.</div>
<div class="en">The next train <b>to arrive</b> at platform 2 is the 8:15 to Hai Phong.</div>
<div class="en">Ho Chi Minh City, <b>the largest city in Vietnam</b>, is a major economic centre. <span class="mini">(cụm đồng vị có phẩy hai đầu)</span></div>
<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">The number of people <b>used</b> public transport has increased.</div>
<div class="en good">The number of people <b>using</b> public transport has increased.</div>
<p class="mini">Người dùng phương tiện → chủ động → V-ing. "used" làm câu sai nghĩa.</p>
<div class="en bad">Most of the goods <b>are produced</b> in this factory are exported.</div>
<div class="en good">Most of the goods <b>produced</b> in this factory are exported.</div>
<p class="mini">Bỏ "which" thì phải bỏ luôn "are", nếu không câu có hai động từ chia.</p>
<div class="en bad">He was the first student <b>passed</b> the exam.</div>
<div class="en good">He was the first student <b>to pass</b> the exam.</div>
<div class="note v"><b>IELTS Task 1:</b> rút gọn giúp mô tả số liệu gọn: <i>The proportion of households <b>owning</b> a car rose to 70%.</i> · <i>The amount of waste <b>sent</b> to landfill fell by half.</i> Đây là cấu trúc dùng rất tự nhiên, không bị coi là "nhồi".</div>
<div class="note g"><b>Nhớ nhanh:</b> tự làm → V-ing; bị làm → V3; sau first/last/only → to V; bỏ who/which thì bỏ luôn be.</div>`,
 q:[
 {q:'Students ___ in the dormitory must follow the rules.',o:['live','lived','living','to live'],a:2,e:'Sinh viên tự sống ở ký túc xá → chủ động → living.'},
 {q:'Most of the goods ___ in this factory are exported.',o:['produced','producing','are produced','to produce'],a:0,e:'Hàng hoá được sản xuất → bị động → produced. "are produced" tạo hai động từ chia.'},
 {q:'Neil Armstrong was the first person ___ on the moon.',o:['walking','walked','walks','to walk'],a:3,e:'Sau "the first" dùng to V.'},
 {q:'Tìm lỗi: "The number of people used public transport has increased."',o:['The number','used','public transport','has increased'],a:1,e:'Người dùng phương tiện → chủ động → using.'},
 {q:'Rút gọn đúng của "The report which was published last week shows a rise." là:',o:['The report publishing last week shows a rise.','The report was published last week shows a rise.','The report published last week shows a rise.','The report to publish last week shows a rise.'],a:2,e:'Bị động → bỏ which was, giữ V3 published.'},
 {q:'Chọn câu đúng.',o:['Ho Chi Minh City, is the largest city in Vietnam, is a major economic centre.','Ho Chi Minh City, which the largest city in Vietnam, is a major economic centre.','Ho Chi Minh City the largest city in Vietnam is a major economic centre.','Ho Chi Minh City, the largest city in Vietnam, is a major economic centre.'],a:3,e:'Cụm đồng vị: bỏ "which is", giữ cụm danh từ, có phẩy hai đầu.'}
 ]
});

GA.push({
 id:'nounclause', g:'D', t:'Mệnh đề danh từ', lv:'B1–B2',
 sum:'that, what, whether/if, wh-word: cả mệnh đề đóng vai một danh từ.',
 html:`<p>Mệnh đề danh từ là cả một mệnh đề đứng ở vị trí của danh từ: làm chủ ngữ, tân ngữ hoặc bổ ngữ. Điểm khó nhất: bên trong nó dùng <b>trật tự câu khẳng định</b>, kể cả khi bắt đầu bằng từ hỏi.</p>
<h3>1 · Bốn loại từ mở đầu</h3>
<div class="tw"><table><tr><th>Từ</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>that</b></td><td>rằng (một sự thật / ý kiến)</td><td>I believe <b>that</b> education is a right.</td></tr>
<tr><td><b>what</b></td><td>cái mà, điều mà (= the thing that)</td><td><b>What</b> he said surprised everyone.</td></tr>
<tr><td><b>whether / if</b></td><td>liệu… hay không</td><td>I’m not sure <b>whether</b> the meeting will go ahead.</td></tr>
<tr><td><b>who, where, when, why, how…</b></td><td>câu hỏi lồng vào câu</td><td>Nobody knows <b>why</b> the project failed.</td></tr></table></div>
<h3>2 · Ba vị trí</h3>
<div class="en"><b>That prices are rising</b> worries many families. <span class="mini">(chủ ngữ — trang trọng)</span></div>
<div class="en"><b>It</b> worries many families <b>that prices are rising</b>. <span class="mini">(tự nhiên hơn: dùng it giả)</span></div>
<div class="en">Scientists have found <b>that sleep affects memory</b>. <span class="mini">(tân ngữ — that có thể bỏ trong văn nói)</span></div>
<div class="en">The problem is <b>that we don’t have enough staff</b>. <span class="mini">(bổ ngữ sau be)</span></div>
<div class="en"><b>The fact that</b> he lied upset her. <span class="mini">(chủ ngữ bắt đầu bằng that thường đổi thành "The fact that")</span></div>
<h3>3 · Trật tự câu khẳng định</h3>
<div class="en bad">Can you tell me what time <b>does the train leave</b>?</div>
<div class="en good">Can you tell me what time <b>the train leaves</b>?</div>
<div class="en bad">I don’t know where <b>does he live</b>.</div>
<div class="en good">I don’t know where <b>he lives</b>.</div>
<div class="note">Chỉ dùng <b>whether</b> (không dùng if) khi: đứng đầu câu (<i>Whether it works is unclear</i>), sau giới từ (<i>depends on whether</i>), trước to V (<i>whether to go</i>), và trong <i>whether or not</i>.</div>
<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">That prices are rising, <b>it</b> worries many families.</div>
<div class="en good">That prices are rising worries many families. / It worries many families that prices are rising.</div>
<p class="mini">Mệnh đề đã làm chủ ngữ, không thêm "it" phía sau.</p>
<div class="en bad"><b>What</b> I want to say <b>is what</b> we need more parks.</div>
<div class="en good">What I want to say is <b>that</b> we need more parks.</div>
<p class="mini">"that" mở đầu một ý trọn vẹn; "what" là "cái mà" và thiếu một thành phần bên trong.</p>
<div class="en bad">I wonder <b>that</b> he will come.</div>
<div class="en good">I wonder <b>whether / if</b> he will come.</div>
<div class="note v"><b>IELTS:</b> mệnh đề danh từ giúp nêu quan điểm tự nhiên mà không lặp "I think": <i>What concerns me most is that…</i> · <i>There is little doubt that…</i> · <i>Whether this policy works depends on how it is enforced.</i></div>
<div class="note g"><b>Nhớ nhanh:</b> câu hỏi lồng vào câu thì bỏ đảo ngữ, bỏ do/does/did; that = rằng (ý trọn vẹn), what = cái mà.</div>`,
 q:[
 {q:'I don’t know where ___.',o:['does he live','lives he','he lives','did he live'],a:2,e:'Câu hỏi lồng dùng trật tự khẳng định: where he lives.'},
 {q:'___ he said surprised everyone.',o:['That','What','Which','It'],a:1,e:'"Cái mà anh ấy nói" — mệnh đề thiếu tân ngữ của said → What.'},
 {q:'I’m not sure ___ the meeting will go ahead.',o:['whether','that','what','unless'],a:0,e:'"Không chắc liệu…" → whether/if.'},
 {q:'Tìm lỗi: "Can you tell me what time does the train leave?"',o:['Can you','tell me','what time','does the train leave'],a:3,e:'Trong câu hỏi gián tiếp bỏ does: what time the train leaves.'},
 {q:'Chọn câu đúng.',o:['The fact prices are rising, it worries many families.','That prices are rising, it worries many families.','What prices are rising worries many families.','The fact that prices are rising worries many families.'],a:3,e:'Mệnh đề làm chủ ngữ, không thêm it; dùng "The fact that" cho ý trọn vẹn.'},
 {q:'The problem is ___ we don’t have enough staff.',o:['what','because','that','which'],a:2,e:'Bổ ngữ sau be là một ý trọn vẹn → that.'}
 ]
});

GA.push({
 id:'adverbial', g:'D', t:'Mệnh đề trạng ngữ & liên từ', lv:'B1–B2',
 sum:'Thời gian, lý do, nhượng bộ, mục đích, kết quả: liên từ + mệnh đề, giới từ + danh từ.',
 html:`<p>Mệnh đề trạng ngữ cho biết <i>khi nào, vì sao, dù thế nào, để làm gì, kết quả ra sao</i>. Điều quan trọng nhất: phân biệt <b>liên từ</b> (theo sau là mệnh đề) và <b>giới từ</b> (theo sau là danh từ / V-ing).</p>
<h3>1 · Bảng liên từ và giới từ tương ứng</h3>
<div class="tw"><table><tr><th>Ý nghĩa</th><th>+ mệnh đề (S + V)</th><th>+ danh từ / V-ing</th></tr>
<tr><td>Lý do</td><td>because, as, since</td><td>because of, due to, owing to</td></tr>
<tr><td>Nhượng bộ</td><td>although, even though, though</td><td>despite, in spite of</td></tr>
<tr><td>Thời gian</td><td>when, while, until, as soon as, after, before</td><td>during, after, before, until</td></tr>
<tr><td>Mục đích</td><td>so that (+ can/could/will/would)</td><td>in order to / so as to + V</td></tr>
<tr><td>Tương phản</td><td>whereas, while</td><td>unlike, in contrast to</td></tr></table></div>
<div class="en"><b>Although</b> the course was expensive, many students enrolled.</div>
<div class="en"><b>Despite</b> the high cost, many students enrolled. <span class="mini">/ Despite <b>the fact that</b> the course was expensive…</span></div>
<h3>2 · Thời gian: không dùng will sau when / as soon as</h3>
<div class="en">I’ll call you <b>as soon as I get</b> home. <span class="mini">(không nói "will get")</span></div>
<div class="en">She was cooking <b>while</b> the children were doing homework.</div>
<h3>3 · Mục đích và kết quả</h3>
<div class="en">She saved money <b>so that she could</b> study abroad. = She saved money <b>in order to</b> study abroad.</div>
<div class="en">The exam was <b>so difficult that</b> half the class failed. <span class="mini">(so + tính từ/trạng từ)</span></div>
<div class="en">It was <b>such a difficult exam that</b> half the class failed. <span class="mini">(such + (a/an) + tính từ + danh từ)</span></div>
<h3>4 · Tương phản: whereas / while</h3>
<div class="en">Some people prefer cities, <b>whereas</b> others prefer the countryside.</div>
<div class="note">Liên từ mở đầu mệnh đề phụ đứng đầu câu thì đặt dấu phẩy sau mệnh đề đó: <i>Because it rained, we stayed in.</i> Đứng sau thì thường không cần phẩy: <i>We stayed in because it rained.</i> (riêng whereas thường có phẩy).</div>
<h3>5 · Lỗi người Việt hay mắc</h3>
<div class="en bad"><b>Although</b> the course was expensive, <b>but</b> many students enrolled.</div>
<div class="en good">Although the course was expensive, many students enrolled.</div>
<p class="mini">Tiếng Việt nói "Mặc dù… nhưng…". Tiếng Anh chỉ dùng một trong hai: although HOẶC but.</p>
<div class="en bad"><b>Because</b> traffic is heavy, <b>so</b> I leave early.</div>
<div class="en good">Because traffic is heavy, I leave early. / Traffic is heavy, so I leave early.</div>
<div class="en bad"><b>Despite</b> it rained heavily, the match went ahead.</div>
<div class="en good"><b>Despite the heavy rain</b>, the match went ahead. / <b>Although it rained</b> heavily, …</div>
<div class="en bad">I study hard <b>for</b> pass the exam.</div>
<div class="en good">I study hard <b>to / in order to</b> pass the exam.</div>
<div class="note v"><b>IELTS:</b> câu nhượng bộ là cách gọn nhất để công nhận ý đối lập rồi khẳng định quan điểm: <i>Although remote work saves commuting time, it can weaken team relationships.</i> Đây là cấu trúc "ăn điểm" mà không cần cầu kỳ.</div>
<div class="note g"><b>Nhớ nhanh:</b> although/because/so that + mệnh đề; despite/because of/in order to + cụm từ. Một câu chỉ một từ nối cho một quan hệ: không "although… but", không "because… so".</div>`,
 q:[
 {q:'___ the heavy rain, the match went ahead.',o:['Although','Because','Despite','However'],a:2,e:'"the heavy rain" là cụm danh từ → giới từ Despite.'},
 {q:'Tìm lỗi: "Although the course was expensive, but many students enrolled."',o:['Although','was expensive','but','enrolled'],a:2,e:'Although và but không dùng cùng nhau. Bỏ but.'},
 {q:'She saved money ___ she could study abroad.',o:['so that','in order to','because of','such that'],a:0,e:'Theo sau là mệnh đề có could → so that.'},
 {q:'It was ___ difficult exam that half the class failed.',o:['so','so a','such','such a'],a:3,e:'such + a + tính từ + danh từ số ít đếm được.'},
 {q:'I’ll call you as soon as I ___ home.',o:['will get','get','got','am getting'],a:1,e:'Mệnh đề thời gian chỉ tương lai dùng hiện tại đơn, không dùng will.'},
 {q:'Nối hai câu chỉ sự tương phản: "Some people prefer cities. Others prefer the countryside."',o:['Some people prefer cities, despite others prefer the countryside.','Whereas some people prefer cities, but others prefer the countryside.','Some people prefer cities, because of others prefer the countryside.','Some people prefer cities, whereas others prefer the countryside.'],a:3,e:'whereas + mệnh đề, không kèm but; despite/because of không đi với mệnh đề.'}
 ]
});

GA.push({
 id:'participle', g:'D', t:'Cụm phân từ', lv:'B2',
 sum:'V-ing, Having V3, V3 mở đầu câu và cụm kết quả "…, causing…"; tránh lỗi chủ ngữ treo.',
 html:`<p>Cụm phân từ rút gọn một mệnh đề trạng ngữ khi hai mệnh đề có <b>cùng chủ ngữ</b>. Câu gọn hơn và trang trọng hơn, nhưng chỉ đúng khi chủ ngữ của mệnh đề chính đúng là người/vật làm hành động trong cụm.</p>
<h3>1 · Ba dạng mở đầu câu</h3>
<div class="tw"><table><tr><th>Dạng</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>V-ing</b></td><td>chủ động, cùng lúc hoặc lý do</td><td><b>Feeling tired</b>, she went to bed early.</td></tr>
<tr><td><b>Having + V3</b></td><td>chủ động, xảy ra <i>trước</i></td><td><b>Having finished</b> the report, she sent it to her boss.</td></tr>
<tr><td><b>V3</b></td><td>bị động</td><td><b>Founded in 1911</b>, the university is one of the oldest in the country.</td></tr></table></div>
<div class="en bad">Because he had studied abroad for years, he found it easy to adapt.</div>
<div class="en good"><b>Having studied abroad for years</b>, he found it easy to adapt.</div>
<div class="en"><b>Shocked by the news</b>, she burst into tears. <span class="mini">(cô ấy bị sốc → V3)</span></div>
<div class="en"><b>Not knowing</b> what to do, he called his teacher. <span class="mini">(phủ định: not đặt trước)</span></div>
<h3>2 · Cụm kết quả ở cuối câu</h3>
<p>Dùng <b>, V-ing</b> sau mệnh đề chính để nói hệ quả của cả sự việc vừa nêu.</p>
<div class="en">Prices rose sharply, <b>forcing</b> many families to cut spending.</div>
<div class="en">The factory closed in 2015, <b>leaving</b> 2,000 workers unemployed.</div>
<h3>3 · Lỗi chủ ngữ treo (dangling participle)</h3>
<p>Chủ ngữ ngầm của cụm phân từ chính là chủ ngữ của mệnh đề chính. Nếu không khớp, câu sai và nghĩa buồn cười.</p>
<div class="en bad"><b>Walking</b> into the room, <b>the lights</b> went out. <span class="mini">(đèn đi vào phòng?)</span></div>
<div class="en good">Walking into the room, <b>I</b> noticed that the lights were off. / <b>As I walked</b> into the room, the lights went out.</div>
<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">Not knowing what to do, <b>so</b> he called his teacher.</div>
<div class="en good">Not knowing what to do, he called his teacher.</div>
<p class="mini">Cụm phân từ đã thay cho "because he didn’t know". Thêm "so" là thừa.</p>
<div class="en bad"><b>Shocking</b> by the news, she burst into tears.</div>
<div class="en good"><b>Shocked</b> by the news, she burst into tears.</div>
<div class="en bad">Having lived in Hanoi for ten years, <b>the city</b> feels like home to me.</div>
<div class="en good">Having lived in Hanoi for ten years, <b>I</b> feel at home there.</div>
<div class="note v"><b>IELTS:</b> cụm kết quả "…, causing / leading to / resulting in…" dùng rất tự nhiên trong Task 1 (<i>…, reaching a peak of 45% in 2010</i>) và Task 2. Mỗi đoạn 1 lần là đủ; nối ba cụm V-ing liên tiếp làm câu rối.</div>
<div class="note g"><b>Nhớ nhanh:</b> chủ ngữ hai vế phải là một; chủ động → V-ing, trước đó → Having V3, bị động → V3; không thêm so/and sau cụm.</div>`,
 q:[
 {q:'___ the report, she sent it to her boss.',o:['To finish','Having finished','Finished','Being finished'],a:1,e:'Hành động hoàn thành trước, chủ động → Having + V3.'},
 {q:'___ in 1911, the university is one of the oldest in the country.',o:['Founding','Having founded','Founded','Being founding'],a:2,e:'Trường được thành lập → bị động → Founded.'},
 {q:'Chọn câu đúng.',o:['Walking into the room, the lights went out.','Walked into the room, I noticed the lights were off.','Having walked into the room, the lights were off.','Walking into the room, I noticed that the lights were off.'],a:3,e:'Người đi vào phòng phải là chủ ngữ của mệnh đề chính (I).'},
 {q:'Prices rose sharply, ___ many families to cut spending.',o:['forcing','forced','to force','force'],a:0,e:'Cụm kết quả sau dấu phẩy dùng V-ing.'},
 {q:'Tìm lỗi: "Not knowing what to do, so he called his teacher."',o:['Not knowing','what to do','so','called'],a:2,e:'Cụm phân từ đã thay mệnh đề lý do, không thêm so.'},
 {q:'___ by the news, she burst into tears.',o:['Shocking','To shock','Having shocked','Shocked'],a:3,e:'Cô ấy bị sốc → bị động → Shocked.'}
 ]
});

GA.push({
 id:'inversion', g:'D', t:'Đảo ngữ', lv:'B2–C1',
 sum:'Trạng từ phủ định/hạn chế đứng đầu câu → đảo trợ động từ lên trước chủ ngữ.',
 html:`<p>Khi một từ mang nghĩa phủ định hoặc hạn chế (never, not only, hardly, only after…) đứng đầu câu để nhấn mạnh, ta đảo <b>trợ động từ</b> lên trước chủ ngữ, giống như câu hỏi. Đây là văn phong trang trọng.</p>
<h3>1 · Cách đảo</h3>
<div class="tw"><table><tr><th>Câu thường</th><th>Đảo ngữ</th></tr>
<tr><td>I have never seen such a sunset.</td><td><b>Never have I seen</b> such a sunset.</td></tr>
<tr><td>We rarely get the chance.</td><td><b>Rarely do we get</b> the chance. <span class="mini">(không có trợ động từ → mượn do/does/did)</span></td></tr>
<tr><td>She not only passed but also…</td><td><b>Not only did she pass</b> the exam, but she <b>also</b> got the top score.</td></tr></table></div>
<h3>2 · Các mẫu thường gặp</h3>
<div class="tw"><table><tr><th>Mẫu</th><th>Ví dụ</th></tr>
<tr><td>Never / Rarely / Seldom + aux + S</td><td><b>Seldom does</b> the government admit its mistakes.</td></tr>
<tr><td>Hardly / Scarcely + had + S + V3 + <b>when</b></td><td><b>Hardly had I sat down when</b> the phone rang.</td></tr>
<tr><td>No sooner + had + S + V3 + <b>than</b></td><td><b>No sooner had</b> the film started <b>than</b> the power went off.</td></tr>
<tr><td>Only after / Only when / Only by + …, aux + S</td><td><b>Only after</b> the meeting <b>did I realise</b> my mistake.</td></tr>
<tr><td>Not until + …, aux + S</td><td><b>Not until</b> 2010 <b>did</b> the city build a metro.</td></tr>
<tr><td>Little + aux + S</td><td><b>Little did</b> they know what would happen.</td></tr>
<tr><td>So + adj + be + S + that</td><td><b>So severe was</b> the flood <b>that</b> thousands were evacuated.</td></tr>
<tr><td>Such + be + N + that</td><td><b>Such was</b> the demand <b>that</b> tickets sold out in minutes.</td></tr></table></div>
<div class="note">Với Only after / Not until, phần đảo nằm ở <b>mệnh đề chính</b>, không phải ngay sau cụm thời gian: <i>Only when I got home <b>did I notice</b>…</i> (không đảo "I got").</div>
<h3>3 · Đảo ngữ điều kiện (nhắc lại)</h3>
<div class="en"><b>Had I known</b> about the problem, I would have helped. <span class="mini">(= If I had known)</span></div>
<div class="en"><b>Were</b> public transport free, fewer people would drive. <span class="mini">(= If public transport were)</span></div>
<div class="en"><b>Should</b> you need help, call me. <span class="mini">(= If you should need)</span></div>
<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">Only after the meeting <b>I realised</b> my mistake.</div>
<div class="en good">Only after the meeting <b>did I realise</b> my mistake.</div>
<div class="en bad">Never <b>I have</b> seen such a beautiful place.</div>
<div class="en good">Never <b>have I</b> seen such a beautiful place.</div>
<div class="en bad">No sooner had I arrived <b>when</b> it started to rain.</div>
<div class="en good">No sooner had I arrived <b>than</b> it started to rain. <span class="mini">(No sooner… than; Hardly… when)</span></div>
<div class="note v"><b>IELTS:</b> một câu đảo ngữ đúng chỗ, ví dụ <i>Not only does this policy reduce congestion, but it also improves air quality</i>, cho thấy độ rộng ngữ pháp. Nhưng 3–4 câu đảo ngữ trong một bài trông gượng ép và dễ sai; giám khảo chấm độ chính xác và tự nhiên, không đếm cấu trúc "khó". Trong Speaking gần như không cần.</div>
<div class="note g"><b>Nhớ nhanh:</b> từ phủ định/hạn chế lên đầu → đảo trợ động từ như câu hỏi; không có trợ động từ thì mượn do/does/did; No sooner đi với than, Hardly đi với when.</div>`,
 q:[
 {q:'Never ___ such a beautiful sunset.',o:['I have seen','have I seen','I saw','seen I have'],a:1,e:'Never đứng đầu → đảo: have I seen.'},
 {q:'Not only ___ the exam, but she also got the highest score.',o:['she passed','she did pass','did she pass','passed she'],a:2,e:'Thì quá khứ đơn không có trợ động từ → mượn did: did she pass.'},
 {q:'Hardly had I sat down ___ the phone rang.',o:['than','then','that','when'],a:3,e:'Hardly/Scarcely… when.'},
 {q:'No sooner had the film started ___ the power went off.',o:['than','when','then','that'],a:0,e:'No sooner… than.'},
 {q:'Tìm lỗi: "Only after the meeting I realised my mistake."',o:['Only after','the meeting','I realised','my mistake'],a:2,e:'Mệnh đề chính phải đảo: did I realise.'},
 {q:'___ I known about the problem, I would have helped.',o:['If','Had','Should','Were'],a:1,e:'Đảo ngữ điều kiện loại 3: Had + S + V3 (= If I had known).'}
 ]
});

GA.push({
 id:'cleft', g:'D', t:'Câu chẻ & cách nhấn mạnh', lv:'B2–C1',
 sum:'It is… that, What… is, All… is, The reason… is that và trợ động từ nhấn mạnh.',
 html:`<p>Câu chẻ tách câu thành hai phần để làm nổi bật một thông tin. Tiếng Việt nhấn bằng "chính", "chính là", "điều… là"; tiếng Anh dùng các khung cố định dưới đây.</p>
<h3>1 · It is / was … that / who</h3>
<p>Đưa phần muốn nhấn vào giữa <b>It is/was</b> và <b>that</b> (who cho người).</p>
<div class="en">Câu gốc: Young graduates bear the brunt of rising rents.</div>
<div class="en"><b>It is</b> young graduates <b>who</b> bear the brunt of rising rents. <span class="mini">(chính người trẻ…)</span></div>
<div class="en"><b>It was</b> in 2019 <b>that</b> the company was founded. <span class="mini">(nhấn thời gian)</span></div>
<div class="en"><b>It was</b> the price <b>that</b> put me off, not the design.</div>
<h3>2 · What … is / was (pseudo-cleft)</h3>
<div class="en"><b>What</b> I need <b>is</b> a long holiday.</div>
<div class="en"><b>What</b> makes this policy effective <b>is</b> its simplicity.</div>
<div class="en"><b>What</b> the government should do <b>is</b> (to) invest in public transport.</div>
<div class="note">Động từ <b>is/was</b> chia theo mệnh đề What (số ít), kể cả khi phần sau là số nhiều: <i>What we need <b>is</b> more teachers.</i></div>
<h3>3 · All… is, The reason… is that, trợ động từ nhấn mạnh</h3>
<div class="en"><b>All</b> I want <b>is</b> a quiet place to study. <span class="mini">(tất cả những gì tôi muốn chỉ là…)</span></div>
<div class="en"><b>The reason why</b> I chose this course <b>is that</b> it is practical.</div>
<div class="en">I <b>do</b> agree that more should be done. · She <b>did</b> warn us. <span class="mini">(do/does/did + V nguyên mẫu, đọc nhấn)</span></div>
<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">What I like about this city <b>it is</b> its food.</div>
<div class="en good">What I like about this city <b>is</b> its food.</div>
<p class="mini">Mệnh đề What đã là chủ ngữ, không thêm "it".</p>
<div class="en bad">It is its food <b>what</b> I like about this city.</div>
<div class="en good">It is its food <b>that</b> I like about this city.</div>
<div class="en bad">The reason why I chose this course is <b>because</b> it is practical.</div>
<div class="en good">The reason why I chose this course is <b>that</b> it is practical.</div>
<p class="mini">"The reason… is because" rất phổ biến trong văn nói, nhưng bị coi là thừa trong văn viết trang trọng. Trong bài thi Writing nên dùng "is that".</p>
<div class="note v"><b>IELTS:</b> câu chẻ hợp nhất ở câu chủ đề hoặc câu kết luận: <i>What ultimately determines a child’s success is the quality of teaching.</i> Trong Speaking Part 3: <i>What really worries me is…</i> Một bài viết dùng 1 câu chẻ là đủ; mở đầu mọi đoạn bằng "It is… that" làm văn đơn điệu.</div>
<div class="note g"><b>Nhớ nhanh:</b> It is + phần nhấn + that/who + phần còn lại; What + mệnh đề + is + phần nhấn; không thêm "it" sau mệnh đề What.</div>`,
 q:[
 {q:'It was the price ___ put me off, not the design.',o:['what','where','that','whom'],a:2,e:'Khung câu chẻ: It was + phần nhấn + that.'},
 {q:'___ I need is a long holiday.',o:['That','What','Which','It'],a:1,e:'"Cái mà tôi cần" → What… is.'},
 {q:'Chọn câu đúng.',o:['What I like about this city is its food.','What I like about this city it is its food.','That I like about this city is its food.','It is its food what I like about this city.'],a:0,e:'What + mệnh đề làm chủ ngữ, theo sau là is; không thêm it.'},
 {q:'It is young people ___ suffer most from high rents.',o:['which','what','whom','who'],a:3,e:'Phần nhấn là người, làm chủ ngữ của suffer → who (hoặc that).'},
 {q:'Dùng trợ động từ nhấn mạnh: "I ___ agree that more should be done."',o:['am','does','do','did'],a:2,e:'Chủ ngữ I, hiện tại → do + V nguyên mẫu.'},
 {q:'Tìm lỗi (văn viết trang trọng): "The reason why I chose this course is because it is practical."',o:['The reason why','chose','is because','practical'],a:2,e:'Trong văn viết trang trọng dùng "The reason… is that".'}
 ]
});

GA.push({
 id:'subjunctive', g:'D', t:'Giả định & câu ước muốn', lv:'B2',
 sum:'suggest that + V nguyên mẫu, It’s time + quá khứ, would rather, wish, as if.',
 html:`<p>Thức giả định dùng khi nói về điều <i>nên/cần</i> xảy ra hoặc điều <i>không có thật</i>. Dấu hiệu: động từ không chia theo cách bình thường (V nguyên mẫu, hoặc lùi về quá khứ).</p>
<h3>1 · Đề nghị, yêu cầu: that + V nguyên mẫu</h3>
<div class="tw"><table><tr><th>Sau</th><th>Ví dụ</th></tr>
<tr><td>suggest, recommend, insist, demand, propose, request</td><td>The doctor recommended that he <b>stop</b> smoking.</td></tr>
<tr><td>It is essential / vital / important / necessary that…</td><td>It is essential that every student <b>follow</b> the safety rules.</td></tr></table></div>
<div class="en">The committee insisted that the report <b>be</b> rewritten. <span class="mini">(bị động: be + V3)</span></div>
<div class="en">They suggested that we <b>not</b> travel at night. <span class="mini">(phủ định: not + V, không dùng don’t)</span></div>
<div class="note">Tiếng Anh–Anh hay dùng <b>should + V</b>: <i>recommended that he <b>should stop</b></i> — cũng đúng. Trong văn nói Anh–Anh còn gặp động từ chia thường (<i>suggest that he stops</i>). Cách an toàn cho bài thi là V nguyên mẫu hoặc should + V. Lưu ý: <i>suggest</i> không đi với to V (<s>suggest him to stop</s>).</div>
<h3>2 · It’s (high) time, would rather: lùi về quá khứ</h3>
<div class="en">It’s <b>high time</b> we <b>went</b> home. <span class="mini">(đáng lẽ phải đi rồi)</span></div>
<div class="en">I’d <b>rather</b> you <b>didn’t</b> leave the window open. <span class="mini">(muốn người khác làm gì → quá khứ)</span></div>
<div class="en">I’d rather <b>stay</b> at home tonight. <span class="mini">(cùng chủ ngữ → V nguyên mẫu)</span></div>
<h3>3 · wish / if only và as if / as though</h3>
<div class="tw"><table><tr><th>Ý</th><th>Cấu trúc</th><th>Ví dụ</th></tr>
<tr><td>Ước hiện tại</td><td>wish + quá khứ đơn / could</td><td>I wish I <b>could</b> speak English fluently.</td></tr>
<tr><td>Tiếc quá khứ</td><td>wish + had + V3</td><td>I wish I <b>had studied</b> harder.</td></tr>
<tr><td>Phàn nàn, muốn ai thay đổi</td><td>wish + would</td><td>I wish he <b>would</b> stop interrupting.</td></tr>
<tr><td>Như thể (không thật)</td><td>as if / as though + quá khứ</td><td>He talks as if he <b>were</b> the boss.</td></tr></table></div>
<div class="note">Sau wish / as if / if only, văn trang trọng dùng <b>were</b> cho mọi ngôi; <b>was</b> cũng được chấp nhận trong văn thường. Nếu điều đó có thể là thật, as if dùng thì bình thường: <i>It looks as if it is going to rain.</i></div>
<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">I wish I <b>can</b> speak English fluently.</div>
<div class="en good">I wish I <b>could</b> speak English fluently.</div>
<div class="en bad">The teacher suggested <b>us to</b> practise every day.</div>
<div class="en good">The teacher suggested <b>that we practise</b> every day. / suggested <b>practising</b> every day.</div>
<div class="en bad">It’s time we <b>go</b> home.</div>
<div class="en good">It’s time we <b>went</b> home. / It’s time <b>to go</b> home.</div>
<div class="note v"><b>IELTS Task 2:</b> mẫu <i>It is vital that governments <b>invest</b>…</i> hoặc <i>I would recommend that schools <b>introduce</b>…</i> rất hợp đoạn giải pháp. Viết "invest" (không -s) dù chủ ngữ số ít mới đúng thức giả định — nếu không chắc, dùng <i>should invest</i>.</div>
<div class="note g"><b>Nhớ nhanh:</b> suggest/essential that + V nguyên mẫu (hoặc should + V); It’s time, would rather (người khác), wish, as if → lùi về quá khứ.</div>`,
 q:[
 {q:'The doctor recommended that he ___ smoking.',o:['stop','to stop','stopping','is stopping'],a:0,e:'recommend that + S + V nguyên mẫu (thức giả định).'},
 {q:'It’s high time we ___ home.',o:['go','will go','went','going'],a:2,e:'It’s (high) time + S + quá khứ đơn.'},
 {q:'I’d rather you ___ the window open.',o:['don’t leave','not leave','won’t leave','didn’t leave'],a:3,e:'would rather + người khác + quá khứ: didn’t leave.'},
 {q:'It is essential that every student ___ the safety rules.',o:['to follow','follow','following','will follow'],a:1,e:'It is essential that + S + V nguyên mẫu.'},
 {q:'Tìm lỗi: "I wish I can speak English fluently."',o:['I wish','can','speak','fluently'],a:1,e:'Ước ở hiện tại → lùi thì: could.'},
 {q:'She looked at me as though I ___ mad.',o:['am','have been','be','were'],a:3,e:'as though + quá khứ (were) cho điều không có thật.'}
 ]
});

GA.push({
 id:'linking', g:'D', t:'Từ nối & mạch lạc', lv:'B1–B2',
 sum:'Chọn từ nối đúng chức năng, đúng dấu câu, và liên kết bằng đại từ thay vì nhồi Moreover.',
 html:`<p>Từ nối cho người đọc biết quan hệ giữa hai ý. Nhưng mạch lạc tốt không đến từ số lượng từ nối; nó đến từ việc mỗi câu tiếp nối câu trước, nhiều khi chỉ bằng một đại từ.</p>
<h3>1 · Nhóm theo chức năng</h3>
<div class="tw"><table><tr><th>Chức năng</th><th>Đầu câu (trạng từ nối)</th><th>Trong câu</th></tr>
<tr><td>Thêm ý</td><td>In addition, Moreover, Furthermore, Also</td><td>and, as well as, not only… but also</td></tr>
<tr><td>Tương phản</td><td>However, Nevertheless, In contrast, On the other hand</td><td>but, although, whereas, while</td></tr>
<tr><td>Nguyên nhân – kết quả</td><td>Therefore, As a result, Consequently, Thus</td><td>because, so, which means that</td></tr>
<tr><td>Ví dụ</td><td>For example, For instance</td><td>such as, including, like</td></tr>
<tr><td>Kết luận</td><td>In conclusion, Overall, To sum up</td><td>—</td></tr></table></div>
<h3>2 · Vị trí và dấu câu</h3>
<div class="en">The plan is cheap. <b>However,</b> it is slow.</div>
<div class="en">The plan is cheap<b>; however,</b> it is slow.</div>
<div class="en">The plan, <b>however,</b> is slow. <span class="mini">(giữa câu: phẩy hai đầu)</span></div>
<div class="en bad">The plan is cheap<b>, however</b> it is slow. <span class="mini">(câu chạy)</span></div>
<div class="note">However, Therefore, Moreover là <b>trạng từ</b>, không nối được hai mệnh đề bằng dấu phẩy. <b>but, so, and</b> là liên từ: <i>…cheap, but it is slow.</i> Trong văn trang trọng, tránh mở đầu câu bằng <i>But / And / So</i>; dùng However / In addition / Therefore.</div>
<h3>3 · Liên kết bằng đại từ và cụm chỉ lại ý</h3>
<div class="en">Governments should tax sugary drinks. <b>This measure</b> would encourage healthier choices.</div>
<div class="en">Car ownership has doubled since 2000. <b>This trend</b> has put pressure on city roads.</div>
<div class="en">Some cities offer free buses. <b>Such schemes</b> are popular but costly.</div>
<p class="mini">This + danh từ tóm tắt (trend, problem, measure, approach, development) nối ý chặt hơn và tự nhiên hơn "Moreover".</p>
<h3>4 · Lỗi người Việt hay mắc</h3>
<div class="en bad">I love coffee. <b>On the other hand</b>, I drink it every morning.</div>
<div class="en good">I love coffee. <b>In fact</b>, I drink it every morning.</div>
<p class="mini">"On the other hand" chỉ dùng khi so sánh hai mặt đối lập của cùng một vấn đề, không có nghĩa "ngoài ra".</p>
<div class="en bad"><b>Firstly</b>, … <b>Moreover</b>, … <b>Furthermore</b>, … <b>In addition</b>, … <b>Besides</b>, …</div>
<div class="en good">Câu chủ đề rõ ràng + đại từ/cụm chỉ lại ý; chỉ dùng từ nối khi quan hệ giữa hai câu chưa hiển nhiên.</div>
<div class="en bad"><b>Despite</b> the data was limited, the findings are useful.</div>
<div class="en good">The data was limited. <b>Nevertheless,</b> the findings are useful.</div>
<div class="note v"><b>IELTS:</b> Band descriptors của Coherence and Cohesion phạt việc dùng từ nối "máy móc" hoặc quá nhiều (overuse). Band 7 cần dùng "một loạt" phương tiện liên kết "phù hợp", kể cả tham chiếu (this, these, such). Một đoạn thân bài 5–6 câu thường chỉ cần 2–3 từ nối.</div>
<div class="note g"><b>Nhớ nhanh:</b> trạng từ nối (However, Therefore) đi sau dấu chấm hoặc chấm phẩy; liên từ (but, so) đi sau dấu phẩy; ưu tiên "This + danh từ" để nối ý.</div>`,
 q:[
 {q:'Chọn câu đúng dấu câu.',o:['The plan is cheap, however it is slow.','The plan is cheap however, it is slow.','The plan is cheap; however, it is slow.','The plan is cheap, however, it is slow.'],a:2,e:'However nối hai mệnh đề cần dấu chấm phẩy (hoặc dấu chấm) trước và phẩy sau.'},
 {q:'Many people cannot afford cars. ___, public transport is essential.',o:['In contrast','For example','Nevertheless','Therefore'],a:3,e:'Câu sau là kết quả của câu trước → Therefore.'},
 {q:'Some cities have restricted cars in the centre. ___, Oslo has removed most central parking spaces.',o:['For instance','However','In conclusion','On the other hand'],a:0,e:'Câu sau là một ví dụ cụ thể → For instance.'},
 {q:'Câu nào dùng "On the other hand" đúng?',o:['I love coffee. On the other hand, I drink it every morning.','Living in a city is convenient. On the other hand, it can be very stressful.','The test was easy. On the other hand, most students passed.'],a:1,e:'On the other hand nối hai mặt đối lập của cùng một vấn đề (tiện lợi ↔ căng thẳng).'},
 {q:'Governments should tax sugary drinks. ___ would encourage healthier choices.',o:['Moreover','This measure','Such','In addition'],a:1,e:'Cần một chủ ngữ chỉ lại ý trước: This measure. Moreover/In addition không làm chủ ngữ.'},
 {q:'The data was limited. ___, the findings are useful.',o:['Although','Despite','Because','Nevertheless'],a:3,e:'Đầu câu mới, nối ý tương phản → trạng từ Nevertheless. Although/Despite cần mệnh đề/cụm đi kèm trong cùng câu.'}
 ]
});

/* ex_A.js */
/* ===== Ngữ pháp A–Z · Nhóm A · hình minh họa + ví dụ ===== */
GAX.countable={
 fig:[
  {sec:1, html:`<div class="gf-cols">
<div class="gf-col ac"><b>Đếm được: có số ít, số nhiều</b><p>🍎 <b>an</b> apple → three apple<b>s</b></p><p>📚 <b>a</b> book → many book<b>s</b></p><p>👶 <b>a</b> child → two <b>children</b></p><p><span class="gf-pill ac">many</span><span class="gf-pill ac">few</span><span class="gf-pill ac">a number of</span></p></div>
<div class="gf-col vio"><b>Không đếm được: chỉ một dạng</b><p>💧 water <span class="mini">(không nói a water)</span></p><p>💰 money <span class="mini">(không nói moneys)</span></p><p>ℹ️ information <span class="mini">(động từ số ít: is)</span></p><p><span class="gf-pill vio">much</span><span class="gf-pill vio">little</span><span class="gf-pill vio">an amount of</span></p></div>
</div>`, cap:'Hai loại danh từ đi với hai bộ từ khác nhau: <b>many/few</b> cho đếm được, <b>much/little</b> cho không đếm được.'},
  {sec:3, html:`<div class="gf-row">
<div class="gf-card vio"><span class="gf-ic">💡</span><b>a piece of advice</b><small>một lời khuyên</small></div>
<div class="gf-card vio"><span class="gf-ic">📰</span><b>an item of news</b><small>một mẩu tin</small></div>
<div class="gf-card vio"><span class="gf-ic">🧳</span><b>two pieces of luggage</b><small>hai kiện hành lý</small></div>
<div class="gf-card vio"><span class="gf-ic">🍞</span><b>a loaf of bread</b><small>một ổ bánh mì</small></div>
</div>`, cap:'Muốn đếm danh từ không đếm được, hãy đếm <b>đơn vị</b> của nó: số nhiều nằm ở từ đơn vị (pieces), không ở danh từ.'}
 ],
 ex:[
  {i:'📚', e:'There are <b>two books</b> and <b>a pen</b> on my desk.', v:'Trên bàn tôi có hai quyển sách và một cây bút.'},
  {i:'👶', e:'The <b>children</b> are playing in the garden.', v:'Bọn trẻ đang chơi trong vườn.', n:'child → children: số nhiều bất quy tắc, không thêm -s.'},
  {i:'💡', e:'My teacher gave me <b>a useful piece of advice</b>.', v:'Thầy giáo cho tôi một lời khuyên hữu ích.', n:'advice không đếm được → muốn đếm thì dùng a piece of.'},
  {i:'🧳', e:'How much <b>luggage</b> do you have?', v:'Bạn có bao nhiêu hành lý?'},
  {i:'📰', e:'The <b>news is</b> better than we expected.', v:'Tin tức tốt hơn chúng tôi tưởng.', n:'news tận cùng -s nhưng không đếm được → động từ số ít.'},
  {i:'⏱️', e:'I’ve been to Da Lat three <b>times</b>, but I never have enough <b>time</b> to explore it.', v:'Tôi đã đến Đà Lạt ba lần nhưng chưa lần nào đủ thời gian để khám phá.', n:'times = số lần (đếm được); time = thời gian (không đếm được).'},
  {i:'🔬', e:'There is growing <b>evidence</b> that regular exercise improves mental health.', v:'Ngày càng có nhiều bằng chứng cho thấy tập thể dục đều đặn giúp tinh thần khỏe hơn.', n:'evidence không đếm được: không nói an evidence hay evidences.'},
  {i:'📱', e:'Many <b>teenagers</b> rely on social media for <b>news</b> and <b>information</b>.', v:'Nhiều thiếu niên dựa vào mạng xã hội để nắm tin tức và thông tin.'}
 ]
};

GAX.articles={
 fig:[
  {sec:0, html:`<div class="gf-flow">
<div class="gf-step ac">❓ Người nghe đã biết <b>cái nào</b> chưa? <span class="mini">(đã nhắc trước, chỉ có một, có cụm xác định phía sau)</span></div>
<div class="gf-down">↓ Biết rồi</div>
<div class="gf-step good">✅ Dùng <b>the</b> <span class="mini">· the sun · the man who called you</span></div>
<div class="gf-down">↓ Chưa biết</div>
<div class="gf-step vio">1️⃣ Danh từ đếm được số ít → <b>a / an</b> <span class="mini">· a laptop · an hour</span></div>
<div class="gf-down">↓ Không phải số ít</div>
<div class="gf-step warn">🌐 Số nhiều hoặc không đếm được, nói chung → <b>không mạo từ</b> <span class="mini">· Cars cause pollution.</span></div>
</div>`, cap:'Ba câu hỏi chọn mạo từ. Nhớ luật nền: danh từ đếm được số ít <b>không bao giờ đứng một mình</b>.'},
  {sec:1, html:`<div class="gf-cols">
<div class="gf-col vio"><b>a + âm phụ âm</b><p>📖 <b>a</b> book</p><p>🎓 <b>a</b> university <span class="mini">(/juː/)</span></p><p>🌍 <b>a</b> European country <span class="mini">(/jʊə/)</span></p><p>🎫 <b>a</b> one-way ticket <span class="mini">(/w/)</span></p></div>
<div class="gf-col ac"><b>an + âm nguyên âm</b><p>🍎 <b>an</b> apple</p><p>⏳ <b>an</b> hour <span class="mini">(h câm, đọc /aʊ/)</span></p><p>🤝 <b>an</b> honest man <span class="mini">(h câm)</span></p><p>💼 <b>an</b> MBA <span class="mini">(đọc /em/)</span></p></div>
</div>`, cap:'Chọn a hay an theo <b>âm đọc</b> đầu tiên, không theo chữ cái viết.'}
 ],
 ex:[
  {i:'💻', e:'I bought <b>a</b> laptop yesterday. <b>The</b> laptop is very light.', v:'Hôm qua tôi mua một cái laptop. Cái laptop đó rất nhẹ.', n:'Nhắc lần đầu → a; nhắc lại → the.'},
  {i:'🩺', e:'My sister is <b>a</b> nurse.', v:'Chị tôi là y tá.', n:'Nói nghề nghiệp luôn cần a/an.'},
  {i:'🎓', e:'She has <b>an</b> MBA from <b>a</b> university in Singapore.', v:'Cô ấy có bằng MBA của một trường đại học ở Singapore.', n:'MBA đọc /em/ → an; university đọc /juː/ → a.'},
  {i:'🌅', e:'<b>The</b> sun rises in <b>the</b> east.', v:'Mặt trời mọc ở hướng đông.'},
  {i:'🍳', e:'I usually have <b>breakfast</b> at home before I go to <b>work</b>.', v:'Tôi thường ăn sáng ở nhà rồi mới đi làm.', n:'Bữa ăn và cụm cố định như go to work → không mạo từ.'},
  {i:'🏫', e:'My mum went to <b>the school</b> to talk to my teacher.', v:'Mẹ tôi đến trường để nói chuyện với cô giáo tôi.', n:'Đến trường vì việc khác, không phải để học → the school.'},
  {i:'📱', e:'<b>Smartphones</b> have changed the way people communicate.', v:'Điện thoại thông minh đã thay đổi cách con người giao tiếp.', n:'Nói chung về một loại vật → số nhiều, không mạo từ.'},
  {i:'📊', e:'The chart shows <b>the</b> proportion of <b>the</b> elderly who live alone.', v:'Biểu đồ cho thấy tỷ lệ người cao tuổi sống một mình.'}
 ]
};

GAX.quantifiers={
 fig:[
  {sec:0, html:`<div class="gf-row">
<span class="gf-pill good">all · tất cả</span><span class="gf-arrow">→</span>
<span class="gf-pill good">most · hầu hết</span><span class="gf-arrow">→</span>
<span class="gf-pill ac">many / a lot of · nhiều</span><span class="gf-arrow">→</span>
<span class="gf-pill ac">some · một số</span><span class="gf-arrow">→</span>
<span class="gf-pill warn">a few · vài</span><span class="gf-arrow">→</span>
<span class="gf-pill warn">few · rất ít</span><span class="gf-arrow">→</span>
<span class="gf-pill bad">no / none · không</span>
</div>`, cap:'Thang lượng từ từ nhiều đến không có gì. Với danh từ không đếm được, thay <b>many → much</b>, <b>a few → a little</b>, <b>few → little</b>.'},
  {sec:3, html:`<div class="gf-cols">
<div class="gf-col good"><b>🙂 a few / a little: có một ít, đủ dùng</b><p>I have <b>a few</b> friends here. <span class="mini">→ không cô đơn</span></p><p>We have <b>a little</b> time. <span class="mini">→ kịp uống cà phê</span></p></div>
<div class="gf-col bad"><b>😟 few / little: rất ít, gần như không</b><p>He has <b>few</b> friends here. <span class="mini">→ khá cô đơn</span></p><p>We have <b>little</b> time. <span class="mini">→ phải vội</span></p></div>
</div>`, cap:'Có <b>a</b> thì nhìn phía tích cực, không có <b>a</b> thì nhấn sự thiếu. few + đếm được · little + không đếm được.'},
  {sec:4, html:`<div class="gf-row">
<div class="gf-card good"><span class="gf-ic">✅✅</span><b>both</b><small>cả hai · Both options are good.</small></div>
<div class="gf-card ac"><span class="gf-ic">☝️</span><b>either</b><small>một trong hai · You can take either bus.</small></div>
<div class="gf-card bad"><span class="gf-ic">❌❌</span><b>neither</b><small>không cái nào · Neither answer is correct.</small></div>
</div>`, cap:'Ba từ cho nhóm <b>hai</b> thứ. both + số nhiều; either, neither + danh từ số ít.'}
 ],
 ex:[
  {i:'🍊', e:'Would you like <b>some</b> orange juice?', v:'Bạn uống chút nước cam nhé?', n:'Lời mời dùng some dù là câu hỏi.'},
  {i:'🥛', e:'There isn’t <b>any</b> milk left in the fridge.', v:'Trong tủ lạnh không còn chút sữa nào.'},
  {i:'🤝', e:'I’ve made <b>a few</b> friends here, so I don’t feel lonely.', v:'Tôi đã quen được vài người bạn ở đây nên không thấy cô đơn.', n:'a few = có vài, mang nghĩa tích cực.'},
  {i:'🌵', e:'There was <b>little</b> rain last summer, so the crops failed.', v:'Mùa hè năm ngoái mưa rất ít nên mùa màng thất bát.', n:'little = rất ít, gần như không (nghĩa tiêu cực).'},
  {i:'🏨', e:'<b>Every room</b> in the hotel <b>has</b> a sea view.', v:'Phòng nào trong khách sạn cũng nhìn ra biển.', n:'every + danh từ số ít + động từ số ít.'},
  {i:'📭', e:'I applied to two companies, but <b>neither</b> of them replied.', v:'Tôi nộp đơn vào hai công ty nhưng không công ty nào trả lời.'},
  {i:'💬', e:'In my view, <b>most</b> young people spend <b>too much</b> time online.', v:'Theo tôi, phần lớn giới trẻ dành quá nhiều thời gian trên mạng.', n:'most + danh từ, không có of; too much vẫn dùng trong câu khẳng định.'},
  {i:'📊', e:'The graph shows <b>the number of</b> cars and <b>the amount of</b> fuel used in the city.', v:'Biểu đồ cho thấy số lượng ô tô và lượng nhiên liệu được sử dụng trong thành phố.', n:'number + danh từ đếm được; amount + danh từ không đếm được.'}
 ]
};

GAX.pronouns={
 fig:[
  {sec:1, html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🙋</span><b>I</b><small>chủ ngữ · I like tea.</small></div>
<div class="gf-card ac"><span class="gf-ic">👉</span><b>me</b><small>tân ngữ · Call me.</small></div>
<div class="gf-card vio"><span class="gf-ic">🎒</span><b>my</b><small>+ danh từ · my bag</small></div>
<div class="gf-card vio"><span class="gf-ic">✋</span><b>mine</b><small>đứng một mình · It’s mine.</small></div>
<div class="gf-card warn"><span class="gf-ic">↩️</span><b>myself</b><small>phản thân · I did it myself.</small></div>
</div>`, cap:'Một người, năm dạng theo vị trí trong câu. Tương tự: <b>they → them → their → theirs → themselves</b>.'},
  {sec:3, html:`<div class="gf-row">
<div class="gf-card vio"><span class="gf-ic">↩️ ↩️</span><b>They blamed themselves.</b><small>Mỗi người tự trách chính mình</small></div>
<div class="gf-card warn"><span class="gf-ic">🔄</span><b>They blamed each other.</b><small>Người này trách người kia</small></div>
</div>`, cap:'<b>-selves</b>: hành động quay về chính chủ ngữ. <b>each other</b>: hành động qua lại giữa hai bên.'},
  {sec:4, html:`<div class="gf-cols">
<div class="gf-col ac"><b>There is / are = “có”</b><p>☕ <b>There’s</b> a café near my house.</p><p>👥 <b>There are</b> many people here.</p></div>
<div class="gf-col vio"><b>It = chủ ngữ giả</b><p>🌧️ <b>It’s</b> raining. <span class="mini">(thời tiết)</span></p><p>🕒 <b>It’s</b> three o’clock. <span class="mini">(thời gian)</span></p><p>🚗 <b>It</b> takes 30 minutes to get there.</p><p>💰 <b>It</b> is important to save money.</p></div>
</div>`, cap:'Tiếng Việt bỏ được chủ ngữ, tiếng Anh thì không: “có…” → <b>there</b>, còn lại dùng <b>it</b>.'}
 ],
 ex:[
  {i:'🎒', e:'This bag isn’t <b>mine</b>. I think it’s <b>hers</b>.', v:'Cái túi này không phải của tôi. Tôi nghĩ nó là của cô ấy.', n:'mine, hers đứng một mình, không có danh từ theo sau.'},
  {i:'🐶', e:'The dog wagged <b>its</b> tail when it saw us.', v:'Con chó vẫy đuôi khi thấy chúng tôi.', n:'its = của nó, không có dấu nháy.'},
  {i:'📞', e:'Can you call <b>me</b> when you get home?', v:'Về đến nhà bạn gọi cho tôi được không?'},
  {i:'✈️', e:'<b>My friend and I</b> went to Da Lat last summer.', v:'Mùa hè năm ngoái tôi và bạn tôi đi Đà Lạt.', n:'Làm chủ ngữ → I, và thường nhắc người kia trước.'},
  {i:'🎸', e:'He taught <b>himself</b> to play the guitar.', v:'Anh ấy tự học chơi guitar.', n:'Chủ ngữ và tân ngữ là một người → phản thân.'},
  {i:'👟', e:'These trainers are more comfortable than the <b>ones</b> I bought last year.', v:'Đôi giày này êm hơn đôi tôi mua năm ngoái.'},
  {i:'🚦', e:'<b>It</b> is often argued that <b>there are</b> too many cars in city centres.', v:'Nhiều người cho rằng trung tâm các thành phố có quá nhiều ô tô.', n:'it là chủ ngữ giả cho mệnh đề phía sau; “có” → there are.'},
  {i:'🎓', e:'Every student should be able to choose <b>their</b> own subjects.', v:'Học sinh nào cũng nên được tự chọn môn học của mình.', n:'their số ít dùng khi không rõ giới tính.'}
 ]
};

GAX.possessive={
 fig:[
  {sec:1, html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">👧</span><b>my sister’s room</b><small>một chị (sister) → thêm ’s</small></div>
<div class="gf-card vio"><span class="gf-ic">👧👧</span><b>my sisters’ room</b><small>nhiều chị (sisters) → chỉ thêm ’</small></div>
<div class="gf-card warn"><span class="gf-ic">👶👶</span><b>children’s books</b><small>số nhiều không có -s → thêm ’s</small></div>
</div>`, cap:'Viết đúng danh từ <b>người sở hữu</b> trước (số ít hay số nhiều), rồi mới thêm dấu nháy ngay sau nó.'},
  {sec:2, html:`<div class="gf-cols">
<div class="gf-col ac"><b>’s · người, tổ chức, thời gian</b><p>👨 my father<b>’s</b> car</p><p>🏢 the company<b>’s</b> profit</p><p>📅 today<b>’s</b> meeting</p></div>
<div class="gf-col vio"><b>of · vật, khái niệm, một phần</b><p>🏠 the roof <b>of</b> the house</p><p>❓ the cause <b>of</b> the problem</p><p>🎬 the end <b>of</b> the film</p></div>
</div>`, cap:'Người sở hữu là người hay tổ chức → ’s đặt trước. Là vật hay khái niệm → dùng of.'},
  {sec:3, html:`<div class="gf-row">
<div class="gf-card vio"><span class="gf-ic">🥤</span><b>a coffee cup</b><small>cốc dùng để uống cà phê (có thể đang rỗng)</small></div>
<div class="gf-card ac"><span class="gf-ic">☕</span><b>a cup of coffee</b><small>một cốc có cà phê bên trong</small></div>
</div>`, cap:'Danh từ ghép: danh từ đầu chỉ <b>loại, công dụng</b>, không dùng ’s và không thêm -s.'}
 ],
 ex:[
  {i:'🚲', e:'I borrowed <b>my brother’s</b> bike this morning.', v:'Sáng nay tôi mượn xe đạp của anh trai.', n:'Người sở hữu đứng trước, thêm ’s.'},
  {i:'🏡', e:'We spent the weekend at <b>my grandparents’</b> house.', v:'Chúng tôi nghỉ cuối tuần ở nhà ông bà.', n:'grandparents là số nhiều tận cùng -s → chỉ thêm ’.'},
  {i:'🧸', e:'This shop sells <b>children’s</b> clothes and toys.', v:'Cửa hàng này bán quần áo và đồ chơi trẻ em.'},
  {i:'📅', e:'Have you finished the report for <b>tomorrow’s</b> meeting?', v:'Bạn làm xong báo cáo cho cuộc họp ngày mai chưa?', n:'Mốc thời gian cũng dùng ’s.'},
  {i:'🦷', e:'I can’t talk now. I’m at <b>the dentist’s</b>.', v:'Giờ tôi không nói chuyện được. Tôi đang ở phòng khám nha khoa.', n:'’s đứng một mình = phòng khám, cửa hàng hoặc nhà của ai đó.'},
  {i:'⏳', e:'Students take <b>a three-hour</b> exam at the end of each term.', v:'Cuối mỗi học kỳ, sinh viên làm một bài thi ba tiếng.', n:'Số + danh từ có gạch nối làm tính từ → danh từ giữ số ít.'},
  {i:'🔍', e:'We need to understand <b>the causes of the problem</b> before we look for solutions.', v:'Chúng ta cần hiểu nguyên nhân của vấn đề trước khi tìm giải pháp.'},
  {i:'📈', e:'<b>The country’s</b> exports rose steadily over <b>a ten-year period</b>.', v:'Xuất khẩu của nước này tăng đều trong suốt mười năm.', n:'Quốc gia, công ty → ’s gọn hơn of, hợp IELTS Task 1.'}
 ]
};

GAX.adjectives={
 fig:[
  {sec:2, html:`<div class="gf-row">
<span class="gf-pill vio">1 Ý kiến</span><span class="gf-pill ac">2 Kích thước</span><span class="gf-pill ac">3 Tuổi</span><span class="gf-pill ac">4 Hình dạng</span><span class="gf-pill ac">5 Màu</span><span class="gf-pill ac">6 Nguồn gốc</span><span class="gf-pill ac">7 Chất liệu</span><span class="gf-pill ac">8 Mục đích</span><span class="gf-pill warn">+ DANH TỪ</span>
</div>
<div class="gf-row" style="margin-top:12px">
<div class="gf-card vio"><span class="gf-ic">😍</span><b>a lovely</b><small>ý kiến</small></div>
<div class="gf-card ac"><span class="gf-ic">🕰️</span><b>old</b><small>tuổi</small></div>
<div class="gf-card ac"><span class="gf-ic">🌳</span><b>wooden</b><small>chất liệu</small></div>
<div class="gf-card warn"><span class="gf-ic">🪑</span><b>chair</b><small>danh từ</small></div>
</div>`, cap:'<b>a lovely old wooden chair</b>: ý kiến đứng trước, các sự thật xếp theo thứ tự, danh từ đứng cuối.'},
  {sec:3, html:`<div class="gf-row">
<div class="gf-card warn"><span class="gf-ic">📺</span><b>a boring film</b><small>-ing: thứ gây ra cảm xúc</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card vio"><span class="gf-ic">😴</span><b>a bored viewer</b><small>-ed: người cảm thấy</small></div>
</div>`, cap:'Bộ phim <b>boring</b> làm người xem <b>bored</b>. Nói “I’m boring” là tự nhận mình nhạt nhẽo.'}
 ],
 ex:[
  {i:'🏠', e:'They live in <b>a big house</b> near the river.', v:'Họ sống trong một ngôi nhà lớn gần sông.', n:'Tính từ đứng trước danh từ, ngược với tiếng Việt.'},
  {i:'🍲', e:'This soup <b>smells delicious</b>.', v:'Món súp này thơm quá.', n:'Sau smell, taste, look… dùng tính từ, không dùng trạng từ.'},
  {i:'🎁', e:'I want to buy <b>something special</b> for my mum’s birthday.', v:'Tôi muốn mua một thứ gì đó đặc biệt cho sinh nhật mẹ.'},
  {i:'👜', e:'She bought <b>a beautiful black leather</b> bag.', v:'Cô ấy mua một chiếc túi da màu đen rất đẹp.', n:'Ý kiến → màu → chất liệu.'},
  {i:'👶', e:'Please be quiet. The baby is <b>asleep</b>.', v:'Làm ơn giữ yên lặng. Em bé đang ngủ.', n:'asleep chỉ đứng sau động từ; trước danh từ nói a sleeping baby.'},
  {i:'🧾', e:'The instructions were so <b>confusing</b> that everyone felt <b>confused</b>.', v:'Hướng dẫn rối đến mức ai cũng thấy bối rối.'},
  {i:'💼', e:'Nursing is a <b>demanding</b> but <b>rewarding</b> career.', v:'Điều dưỡng là một nghề vất vả nhưng nhiều ý nghĩa.', n:'Tính từ chính xác thay cho hard, good giúp tăng điểm từ vựng.'},
  {i:'🌱', e:'A <b>well-educated</b> workforce brings <b>long-term</b> benefits to the economy.', v:'Lực lượng lao động có trình độ mang lại lợi ích lâu dài cho nền kinh tế.'}
 ]
};

GAX.comparison={
 fig:[
  {sec:1, html:`<div class="gf-flow">
<div class="gf-step ac">1 âm tiết → <b>-er / the -est</b> <span class="mini">· cheap → cheaper → the cheapest · nguyên âm ngắn + phụ âm thì gấp đôi: big → bigger</span></div>
<div class="gf-down">↓</div>
<div class="gf-step vio">2 âm tiết tận cùng -y → <b>-ier / the -iest</b> <span class="mini">· easy → easier → the easiest</span></div>
<div class="gf-down">↓</div>
<div class="gf-step warn">2 âm tiết trở lên → <b>more / the most</b> <span class="mini">· modern → more modern</span></div>
<div class="gf-down">↓</div>
<div class="gf-step bad">Bất quy tắc → <b>học thuộc</b> <span class="mini">· good → better → the best · bad → worse → the worst</span></div>
</div>`, cap:'Đi từ trên xuống, dừng ở dòng đầu tiên khớp với tính từ. <b>Không bao giờ</b> dùng cả more và -er.'},
  {sec:2, svg:`<svg viewBox="0 0 340 196" xmlns="http://www.w3.org/2000/svg">
<line x1="8" y1="160" x2="332" y2="160" style="stroke:var(--tx3)" stroke-width="2"/>
<rect x="20" y="110" width="50" height="50" rx="4" style="fill:var(--vio)"/>
<rect x="90" y="80" width="50" height="80" rx="4" style="fill:var(--vio)"/>
<rect x="160" y="40" width="50" height="120" rx="4" style="fill:var(--ac)"/>
<rect x="245" y="90" width="35" height="70" rx="4" style="fill:var(--good)"/>
<rect x="292" y="90" width="35" height="70" rx="4" style="fill:var(--good)"/>
<line x1="238" y1="84" x2="334" y2="84" style="stroke:var(--tx2)" stroke-width="2" stroke-dasharray="5 4"/>
<line x1="228" y1="30" x2="228" y2="162" style="stroke:var(--tx3)" stroke-width="1" stroke-dasharray="3 4"/>
<text x="45" y="182" font-size="14" text-anchor="middle" style="fill:var(--tx)">tall</text>
<text x="115" y="182" font-size="14" text-anchor="middle" style="fill:var(--tx)">taller</text>
<text x="185" y="182" font-size="14" text-anchor="middle" style="fill:var(--tx)">the tallest</text>
<text x="286" y="182" font-size="14" text-anchor="middle" style="fill:var(--tx)">as tall as</text>
<text x="115" y="22" font-size="13" text-anchor="middle" style="fill:var(--tx2)">hơn → nhất</text>
<text x="286" y="22" font-size="13" text-anchor="middle" style="fill:var(--tx2)">bằng nhau</text>
</svg>`, cap:'<b>taller than</b> so hai thứ, <b>the tallest</b> chọn ra một trong cả nhóm, <b>as tall as</b> là bằng nhau.'}
 ],
 ex:[
  {i:'🏢', e:'My new flat is <b>bigger than</b> my old one.', v:'Căn hộ mới của tôi rộng hơn căn cũ.'},
  {i:'🏔️', e:'This is <b>the most beautiful</b> place I’ve ever visited.', v:'Đây là nơi đẹp nhất tôi từng đến.', n:'Tính từ dài → the most; hay đi với I’ve ever.'},
  {i:'📱', e:'My phone isn’t <b>as fast as</b> yours.', v:'Điện thoại của tôi không nhanh bằng của bạn.'},
  {i:'🍜', e:'The food here is <b>much better than</b> I expected.', v:'Đồ ăn ở đây ngon hơn tôi tưởng nhiều.', n:'Nhấn mạnh so sánh hơn dùng much, không dùng very.'},
  {i:'🚗', e:'<b>The earlier</b> we leave, <b>the sooner</b> we’ll get there.', v:'Đi càng sớm thì càng đến nơi sớm.', n:'So sánh kép: hai vế đều bắt đầu bằng the + so sánh hơn.'},
  {i:'🏠', e:'Housing in big cities is getting <b>more and more expensive</b>.', v:'Nhà ở tại các thành phố lớn ngày càng đắt đỏ.'},
  {i:'📊', e:'According to the chart, Shop A sold <b>twice as many</b> laptops <b>as</b> Shop B.', v:'Theo biểu đồ, cửa hàng A bán được số laptop gấp đôi cửa hàng B.', n:'Bội số: twice / three times + as many / as much + as.'},
  {i:'🌾', e:'In the chart, the price of rice was <b>slightly higher than that of</b> wheat.', v:'Trong biểu đồ, giá gạo cao hơn giá lúa mì một chút.', n:'that of = giá của: so sánh giá với giá, không phải giá với lúa mì.'}
 ]
};

GAX.adverbs={
 fig:[
  {sec:1, html:`<div class="gf-row">
<div class="gf-card vio"><span class="gf-ic">🚗</span><b>a careful driver</b><small>tính từ + danh từ</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card ac"><span class="gf-ic">🛣️</span><b>He drives carefully.</b><small>động từ + trạng từ</small></div>
</div>
<div class="gf-row" style="margin-top:10px">
<span class="gf-pill ac">quick → quickly</span><span class="gf-pill ac">easy → easily</span><span class="gf-pill ac">basic → basically</span><span class="gf-pill warn">good → well</span><span class="gf-pill warn">fast → fast</span><span class="gf-pill warn">hard → hard</span>
</div>`, cap:'Mô tả <b>người, vật</b> dùng tính từ; mô tả <b>cách làm</b> dùng trạng từ. Thẻ màu cam là dạng bất quy tắc.'},
  {sec:3, html:`<div class="gf-row">
<div class="gf-card warn"><span class="gf-ic">⬅️</span><b>Đầu câu</b><small>bình luận cả câu · <i>Unfortunately, …</i></small></div>
<div class="gf-card vio"><span class="gf-ic">↔️</span><b>Giữa câu</b><small>tần suất, mức độ · <i>I often…</i> · <i>extremely important</i></small></div>
<div class="gf-card ac"><span class="gf-ic">➡️</span><b>Cuối câu</b><small>cách thức → nơi chốn → thời gian · <i>She sang beautifully at the party last night.</i></small></div>
</div>`, cap:'Ba vị trí của trạng từ. Không chen trạng từ vào giữa <b>động từ và tân ngữ</b>.'},
  {sec:4, svg:`<svg viewBox="0 0 340 182" xmlns="http://www.w3.org/2000/svg">
<text x="112" y="23" font-size="14" text-anchor="end" style="fill:var(--tx)">always</text>
<rect x="120" y="10" width="170" height="16" rx="4" style="fill:var(--ac)"/>
<text x="296" y="23" font-size="13" style="fill:var(--tx2)">100%</text>
<text x="112" y="47" font-size="14" text-anchor="end" style="fill:var(--tx)">usually</text>
<rect x="120" y="34" width="153" height="16" rx="4" style="fill:var(--ac)"/>
<text x="279" y="47" font-size="13" style="fill:var(--tx2)">~90%</text>
<text x="112" y="71" font-size="14" text-anchor="end" style="fill:var(--tx)">often</text>
<rect x="120" y="58" width="119" height="16" rx="4" style="fill:var(--ac)"/>
<text x="245" y="71" font-size="13" style="fill:var(--tx2)">~70%</text>
<text x="112" y="95" font-size="14" text-anchor="end" style="fill:var(--tx)">sometimes</text>
<rect x="120" y="82" width="85" height="16" rx="4" style="fill:var(--vio)"/>
<text x="211" y="95" font-size="13" style="fill:var(--tx2)">~50%</text>
<text x="112" y="119" font-size="14" text-anchor="end" style="fill:var(--tx)">rarely / seldom</text>
<rect x="120" y="106" width="17" height="16" rx="4" style="fill:var(--warn)"/>
<text x="143" y="119" font-size="13" style="fill:var(--tx2)">~10%</text>
<text x="112" y="143" font-size="14" text-anchor="end" style="fill:var(--tx)">hardly ever</text>
<rect x="120" y="130" width="9" height="16" rx="3" style="fill:var(--warn)"/>
<text x="135" y="143" font-size="13" style="fill:var(--tx2)">~5%</text>
<text x="112" y="167" font-size="14" text-anchor="end" style="fill:var(--tx)">never</text>
<rect x="120" y="154" width="2" height="16" style="fill:var(--bad)"/>
<text x="128" y="167" font-size="13" style="fill:var(--tx2)">0%</text>
</svg>`, cap:'Thang tần suất (con số chỉ ước lượng). Đặt <b>trước động từ thường</b>, <b>sau be</b> và sau trợ động từ đầu tiên.'}
 ],
 ex:[
  {i:'🐢', e:'Please drive <b>slowly</b>. The road is wet.', v:'Làm ơn lái chậm thôi. Đường đang ướt.'},
  {i:'🎾', e:'She plays tennis really <b>well</b>.', v:'Cô ấy chơi quần vợt rất giỏi.', n:'good là tính từ; trạng từ của nó là well.'},
  {i:'😪', e:'I could <b>hardly</b> keep my eyes open in the meeting.', v:'Trong buổi họp tôi gần như không mở nổi mắt.', n:'hardly = hầu như không, khác hẳn hard = chăm chỉ.'},
  {i:'🗣️', e:'He speaks English <b>fluently</b>.', v:'Anh ấy nói tiếng Anh trôi chảy.', n:'Trạng từ cách thức đứng sau tân ngữ, không chen giữa.'},
  {i:'🚶', e:'I <b>usually</b> walk to work, so I’m <b>rarely</b> late.', v:'Tôi thường đi bộ đi làm nên hiếm khi bị muộn.', n:'Tần suất đứng trước động từ thường, sau be.'},
  {i:'☔', e:'<b>Unfortunately</b>, the match was cancelled because of the rain.', v:'Thật đáng tiếc, trận đấu bị hủy vì trời mưa.'},
  {i:'🏙️', e:'Living in the city centre is <b>relatively</b> expensive, but it saves a lot of time.', v:'Sống ở trung tâm thành phố khá đắt nhưng tiết kiệm được nhiều thời gian.', n:'relatively, generally: trạng từ rào đón, hợp IELTS Speaking.'},
  {i:'📈', e:'According to the graph, sales rose <b>dramatically</b> in the first quarter.', v:'Theo biểu đồ, doanh số tăng mạnh trong quý một.', n:'rose dramatically = a dramatic rise: đổi cách viết trong Task 1.'}
 ]
};

GAX.prepositions={
 fig:[
  {sec:1, html:`<div class="gf-flow">
<div class="gf-step ac" style="max-width:440px"><b>in</b> · khoảng dài: tháng, năm, mùa, thế kỷ, buổi <span class="mini">· in May · in 2025 · in the morning</span></div>
<div class="gf-down">↓</div>
<div class="gf-step vio" style="max-width:340px"><b>on</b> · một ngày: thứ, ngày tháng <span class="mini">· on Monday · on 2 September</span></div>
<div class="gf-down">↓</div>
<div class="gf-step warn" style="max-width:240px"><b>at</b> · một thời điểm <span class="mini">· at 7 o’clock · at noon</span></div>
</div>`, cap:'Phễu thời gian: khoảng càng rộng dùng <b>in</b>, một ngày dùng <b>on</b>, một điểm giờ dùng <b>at</b>.'},
  {sec:2, svg:`<svg viewBox="0 0 340 176" xmlns="http://www.w3.org/2000/svg">
<rect x="20" y="40" width="80" height="70" rx="4" fill="none" style="stroke:var(--tx2)" stroke-width="3"/>
<circle cx="60" cy="85" r="12" style="fill:var(--ac)"/>
<rect x="130" y="88" width="80" height="8" rx="2" style="fill:var(--tx3)"/>
<rect x="138" y="96" width="6" height="30" style="fill:var(--tx3)"/>
<rect x="196" y="96" width="6" height="30" style="fill:var(--tx3)"/>
<circle cx="170" cy="76" r="12" style="fill:var(--ac)"/>
<rect x="258" y="44" width="4" height="82" style="fill:var(--tx3)"/>
<circle cx="260" cy="46" r="14" style="fill:var(--warn)"/>
<line x1="240" y1="126" x2="330" y2="126" style="stroke:var(--tx3)" stroke-width="2"/>
<circle cx="292" cy="112" r="12" style="fill:var(--ac)"/>
<text x="60" y="148" font-size="14" text-anchor="middle" style="fill:var(--tx)">in the box</text>
<text x="170" y="148" font-size="14" text-anchor="middle" style="fill:var(--tx)">on the table</text>
<text x="282" y="148" font-size="14" text-anchor="middle" style="fill:var(--tx)">at the bus stop</text>
<text x="60" y="168" font-size="13" text-anchor="middle" style="fill:var(--tx2)">bên trong</text>
<text x="170" y="168" font-size="13" text-anchor="middle" style="fill:var(--tx2)">trên bề mặt</text>
<text x="282" y="168" font-size="13" text-anchor="middle" style="fill:var(--tx2)">tại một điểm</text>
</svg>`, cap:'<b>in</b> = được bao quanh · <b>on</b> = nằm trên bề mặt · <b>at</b> = ở một điểm, nơi diễn ra hoạt động.'},
  {sec:3, tl:{now:false, items:[
    {p:.72,t:'Friday',c:'bad'},
    {a:.08,b:.72,s:'d',t:'by: xong trước hạn là được',c:'warn'},
    {a:.08,b:.72,s:'s',arr:1,t:'until: kéo dài liên tục đến',c:'ac'}],
   marks:[{p:.08,t:'bây giờ'},{p:.72,t:'hạn chót'}]},
   cap:'<b>by Friday</b>: việc xong lúc nào cũng được, miễn là không muộn hơn thứ Sáu. <b>until Friday</b>: việc kéo dài liên tục đến thứ Sáu.'}
 ],
 ex:[
  {i:'🎬', e:'The film starts <b>at</b> 8 p.m. <b>on</b> Saturday.', v:'Phim bắt đầu lúc 8 giờ tối thứ Bảy.', n:'Giờ → at; thứ → on.'},
  {i:'🍂', e:'Many birds fly south <b>in</b> autumn.', v:'Nhiều loài chim bay về phương nam vào mùa thu.'},
  {i:'🚌', e:'Wait for me <b>at</b> the bus stop. I’m still <b>on</b> the bus.', v:'Chờ mình ở trạm xe buýt nhé. Mình vẫn đang trên xe.', n:'Một điểm → at; xe buýt là phương tiện lớn → on.'},
  {i:'💼', e:'I’ve worked here <b>for</b> three years, <b>since</b> I graduated.', v:'Tôi làm ở đây được ba năm, từ khi tốt nghiệp.', n:'for + khoảng thời gian; since + mốc bắt đầu.'},
  {i:'📄', e:'Please send me the report <b>by</b> Friday.', v:'Hãy gửi tôi báo cáo chậm nhất là thứ Sáu.'},
  {i:'🎤', e:'He is very good <b>at</b> maths but afraid <b>of</b> public speaking.', v:'Cậu ấy rất giỏi toán nhưng lại sợ nói trước đám đông.', n:'Học giới từ theo cụm: good at, afraid of.'},
  {i:'🌐', e:'Online learning gives students <b>access to</b> a wide range of courses.', v:'Học trực tuyến giúp sinh viên tiếp cận nhiều khóa học khác nhau.'},
  {i:'📈', e:'Sales rose <b>by</b> 200 units <b>to</b> 1,500 in March.', v:'Doanh số tăng thêm 200 sản phẩm, lên mức 1.500 vào tháng Ba.', n:'by = mức thay đổi; to = mức cuối cùng.'}
 ]
};

/* ex_B.js */
/* ===== Ngữ pháp A–Z · Nhóm B · hình minh họa + ví dụ ===== */
GAX.present={
 fig:[
  {sec:0, tl:{now:.62, items:[
    {a:.06,b:.94,n:6,t:'I get up at 6 (mỗi ngày)',c:'ac'},
    {a:.5,b:.74,s:'w',t:'I’m reading (lúc này)',c:'vio'}]},
   cap:'<b>Hiện tại đơn</b>: việc lặp lại đều đặn, quá khứ, hiện tại, tương lai đều vậy (✓). <b>Hiện tại tiếp diễn</b>: việc đang diễn ra quanh lúc nói (đường sóng).'},
  {sec:3, html:`<div class="gf-cols">
<div class="gf-col vio"><b>Nghĩa trạng thái → thì đơn</b><p>🧠 I <b>think</b> it’s a good idea. <span class="mini">(cho rằng)</span></p><p>🚗 She <b>has</b> a car. <span class="mini">(sở hữu)</span></p><p>🍲 The soup <b>tastes</b> salty. <span class="mini">(có vị)</span></p></div>
<div class="gf-col ac"><b>Nghĩa hành động → tiếp diễn được</b><p>🤔 I’<b>m thinking</b> about it. <span class="mini">(đang cân nhắc)</span></p><p>🍜 She’<b>s having</b> lunch. <span class="mini">(đang ăn)</span></p><p>🥄 The chef <b>is tasting</b> the soup. <span class="mini">(đang nếm)</span></p></div>
</div>`, cap:'Cùng một động từ, hai nghĩa: trạng thái dùng thì đơn, hành động dùng được tiếp diễn.'}
 ],
 ex:[
  {i:'⏰', e:'I usually <b>get up</b> at six on weekdays.', v:'Ngày thường tôi hay dậy lúc sáu giờ.'},
  {i:'🌍', e:'The Earth <b>goes</b> around the Sun.', v:'Trái Đất quay quanh Mặt Trời.', n:'Sự thật hiển nhiên → hiện tại đơn.'},
  {i:'🚆', e:'The last train <b>leaves</b> at 11.30 tonight.', v:'Chuyến tàu cuối rời ga lúc 11 giờ 30 tối nay.', n:'Lịch trình cố định: dù là tương lai vẫn dùng hiện tại đơn.'},
  {i:'📞', e:'Shh! Mum <b>is talking</b> on the phone.', v:'Suỵt! Mẹ đang nói chuyện điện thoại.'},
  {i:'🏠', e:'I<b>’m staying</b> with a friend until I find a flat.', v:'Tôi đang ở nhờ nhà bạn cho đến khi tìm được căn hộ.', n:'Việc tạm thời → tiếp diễn.'},
  {i:'📈', e:'More and more students <b>are taking</b> online courses.', v:'Ngày càng nhiều sinh viên học khóa trực tuyến.', n:'Xu hướng đang thay đổi, rất hợp cho IELTS Writing.'},
  {i:'😤', e:'He<b>’s always borrowing</b> my charger and never giving it back!', v:'Cậu ta lúc nào cũng mượn sạc của tôi mà chẳng bao giờ trả!', n:'always + tiếp diễn = phàn nàn.'},
  {i:'💡', e:'I <b>don’t understand</b> this question. What <b>does</b> it <b>mean</b>?', v:'Tôi không hiểu câu hỏi này. Nó có nghĩa là gì?', n:'understand, mean là động từ trạng thái → không dùng tiếp diễn.'}
 ]
};

GAX.past={
 fig:[
  {sec:0, tl:{now:.88, items:[
    {p:.2,t:'went to the cinema',c:'ac'},
    {a:.46,b:.74,s:'w',t:'was watching TV',c:'vio'}],
    marks:[{p:.2,t:'last Sunday'},{p:.6,t:'9 p.m. yesterday'}]},
   cap:'<b>Quá khứ đơn</b>: việc đã xong tại một mốc (chấm). <b>Quá khứ tiếp diễn</b>: việc đang dở dang quanh một mốc quá khứ (đường sóng).'},
  {sec:3, tl:{now:.9, items:[
    {a:.08,b:.44,s:'w',t:'was having a shower',c:'vio'},
    {p:.4,t:'the phone rang',c:'bad'},
    {p:.54,t:'I answered it',c:'ac'}]},
   cap:'Việc dài (<b>was/were + V-ing</b>) bị việc ngắn (<b>V2</b>) cắt ngang. Chuông reo rồi mới nghe máy: hai việc nối tiếp, đều dùng quá khứ đơn.'}
 ],
 ex:[
  {i:'🎬', e:'Last night we <b>had</b> dinner, <b>went</b> to the cinema and <b>got</b> home at midnight.', v:'Tối qua chúng tôi ăn tối, đi xem phim rồi nửa đêm mới về nhà.', n:'Chuỗi việc đã xong, có mốc quá khứ → quá khứ đơn.'},
  {i:'🤒', e:'I <b>didn’t go</b> to class yesterday because I <b>felt</b> ill.', v:'Hôm qua tôi không đi học vì thấy mệt.', n:'did đã mang thì quá khứ, nên go giữ nguyên mẫu.'},
  {i:'🚲', e:'When I was a child, we <b>walked</b> to school every day.', v:'Hồi nhỏ, ngày nào chúng tôi cũng đi bộ đến trường.'},
  {i:'📺', e:'At nine o’clock last night, I <b>was watching</b> a football match.', v:'Lúc chín giờ tối qua, tôi đang xem một trận bóng đá.'},
  {i:'🚑', e:'I <b>was walking</b> home when I <b>saw</b> an accident.', v:'Tôi đang đi bộ về nhà thì thấy một vụ tai nạn.', n:'Việc ngắn, bất ngờ dùng quá khứ đơn, không viết was seeing.'},
  {i:'🍳', e:'While I <b>was cooking</b>, my brother <b>was setting</b> the table.', v:'Trong lúc tôi nấu ăn thì em trai tôi dọn bàn.'},
  {i:'🌧️', e:'It <b>was raining</b> and people <b>were rushing</b> home when the lights suddenly <b>went</b> out.', v:'Trời đang mưa, mọi người đang vội về nhà thì đèn bỗng tắt phụt.', n:'IELTS Part 2: tiếp diễn dựng cảnh, quá khứ đơn kể sự kiện chính.'},
  {i:'📈', e:'According to the graph, sales <b>rose</b> steadily between 2010 and 2015, then <b>dropped</b> slightly.', v:'Theo biểu đồ, doanh số tăng đều từ 2010 đến 2015, sau đó giảm nhẹ.', n:'Task 1 có mốc quá khứ → quá khứ đơn.'}
 ]
};

GAX.presperf={
 fig:[
  {sec:2, tl:{now:.72, items:[
    {a:.2,b:.72,s:'s',arr:1,t:'has lived here since 2015',c:'ac'},
    {a:.08,b:.6,n:2,t:'have been to Japan twice',c:'vio'},
    {p:.67,t:'I’ve just lost my keys',c:'warn'}],
    marks:[{p:.2,t:'2015'}]},
   cap:'<b>Hiện tại hoàn thành</b> luôn gắn với Bây giờ: trạng thái kéo dài đến nay (mũi tên), trải nghiệm không nói lúc nào, việc vừa xảy ra còn để lại kết quả.'},
  {sec:3, html:`<div class="gf-cols">
<div class="gf-col warn"><b>He has gone to Hanoi.</b><p class="gf-big">🏠 → 🏙️</p><p>Đã đi và <b>đang ở đó</b>, chưa về.</p></div>
<div class="gf-col good"><b>He has been to Hanoi.</b><p class="gf-big">🏠 → 🏙️ → 🏠</p><p>Đã từng đến và <b>đã về</b> rồi.</p></div>
</div>`, cap:'<b>gone</b> = người đó vẫn đang ở nơi kia. <b>been</b> = đã đến rồi quay về.'},
  {sec:4, tl:{now:.82, items:[
    {a:.1,b:.4,s:'s',t:'worked there (2015–2018)',c:'vio'},
    {a:.4,b:.82,s:'s',arr:1,t:'has worked here since 2018',c:'ac'}],
    marks:[{p:.1,t:'2015'},{p:.4,t:'2018'}]},
   cap:'Việc nằm gọn trong quá khứ, có mốc kết thúc → <b>quá khứ đơn</b> (worked). Việc bắt đầu trong quá khứ và còn kéo đến Bây giờ → <b>hiện tại hoàn thành</b> (has worked).'}
 ],
 ex:[
  {i:'😋', e:'<b>Have</b> you ever <b>tried</b> durian? — No, never.', v:'Bạn đã bao giờ ăn thử sầu riêng chưa? — Chưa bao giờ.', n:'Trải nghiệm, không nói lúc nào → have + V3.'},
  {i:'📚', e:'I<b>’ve studied</b> English since I was in primary school.', v:'Tôi học tiếng Anh từ hồi tiểu học.', n:'IELTS Part 1: since + mốc, việc vẫn còn → have/has + V3.'},
  {i:'🔑', e:'I<b>’ve just lost</b> my keys, so I can’t get in.', v:'Tôi vừa làm mất chìa khóa nên không vào nhà được.'},
  {i:'☕', e:'I<b>’ve had</b> three cups of coffee today.', v:'Hôm nay tôi đã uống ba cốc cà phê.', n:'today chưa kết thúc → hiện tại hoàn thành.'},
  {i:'📧', e:'<b>Have</b> you <b>replied</b> to her email yet? — Yes, I<b>’ve</b> already <b>replied</b>.', v:'Bạn trả lời email của cô ấy chưa? — Rồi, tôi trả lời rồi.', n:'yet: câu hỏi, phủ định, cuối câu. already: câu khẳng định.'},
  {i:'✈️', e:'Tom isn’t here. He<b>’s gone</b> to Da Nang for a conference.', v:'Tom không có ở đây. Anh ấy đi Đà Nẵng dự hội nghị rồi.'},
  {i:'🏮', e:'I<b>’ve visited</b> Hoi An three times; the last trip <b>was</b> in 2022.', v:'Tôi đã đến Hội An ba lần; chuyến gần nhất là năm 2022.', n:'Có mốc 2022 → quá khứ đơn. Trải nghiệm chung → hiện tại hoàn thành.'},
  {i:'📱', e:'Social media <b>has changed</b> the way young people get their news.', v:'Mạng xã hội đã thay đổi cách giới trẻ tiếp nhận tin tức.', n:'Task 2: thay đổi kéo dài đến nay, không có mốc → hiện tại hoàn thành.'}
 ]
};

GAX.presperfcont={
 fig:[
  {sec:2, tl:{now:.74, items:[
    {a:.25,b:.74,s:'w',arr:1,t:'have been studying for 3 hrs',c:'vio'},
    {a:.45,b:.68,s:'w',t:'been crying (mắt còn đỏ)',c:'warn'},
    {a:.36,b:.72,n:4,t:'been going to the gym lately',c:'ac'}],
    marks:[{p:.25,t:'3 tiếng trước'}]},
   cap:'Ba cách dùng: việc kéo dài đến nay (mũi tên), việc vừa dừng nhưng còn dấu vết, và việc lặp lại nhiều lần gần đây.'},
  {sec:3, html:`<div class="gf-cols">
<div class="gf-col ac"><b>have + V3 · kết quả, số lượng</b><p>🍪 She<b>’s baked</b> 30 cookies. <span class="mini">(có con số)</span></p><p>🚗 I<b>’ve washed</b> the car. <span class="mini">(xe sạch rồi)</span></p><p>❓ How many <b>have</b> you <b>sold</b>?</p></div>
<div class="gf-col vio"><b>have been + V-ing · quá trình, thời lượng</b><p>⏳ She<b>’s been baking</b> all afternoon. <span class="mini">(nhấn thời gian)</span></p><p>💦 I<b>’ve been washing</b> the car. <span class="mini">(người còn ướt, chưa chắc xong)</span></p><p>⏱️ How long <b>have</b> you <b>been selling</b> them?</p></div>
</div>`, cap:'Hỏi "bao nhiêu", nói kết quả → <b>have + V3</b>. Hỏi "bao lâu", nói quá trình → <b>have been + V-ing</b>.'}
 ],
 ex:[
  {i:'🚌', e:'I<b>’ve been waiting</b> for the bus for twenty minutes.', v:'Tôi đợi xe buýt hai mươi phút rồi.', n:'Kéo dài đến nay, nhấn mạnh thời lượng.'},
  {i:'🎸', e:'I<b>’ve been playing</b> the guitar since I was twelve.', v:'Tôi chơi guitar từ năm mười hai tuổi.', n:'IELTS Part 1: trả lời câu hỏi "How long…?".'},
  {i:'😓', e:'Why are you out of breath? <b>Have</b> you <b>been running</b>?', v:'Sao bạn thở hổn hển thế? Bạn vừa chạy à?', n:'Việc vừa dừng, còn dấu vết nhìn thấy.'},
  {i:'😴', e:'I<b>’ve been sleeping</b> badly lately.', v:'Dạo này tôi ngủ không ngon.'},
  {i:'📺', e:'I<b>’ve been watching</b> this series for weeks, and I<b>’ve seen</b> twenty episodes so far.', v:'Tôi xem bộ phim này mấy tuần nay, đến giờ đã xem được hai mươi tập.', n:'Thời lượng → been + V-ing. Con số → have + V3.'},
  {i:'🤝', e:'I<b>’ve known</b> Lan since we were at school.', v:'Tôi quen Lan từ hồi còn đi học.', n:'know là động từ trạng thái, không viết have been knowing.'},
  {i:'🎓', e:'I<b>’ve been studying</b> at this university for two years.', v:'Tôi học ở trường đại học này được hai năm rồi.'},
  {i:'🚇', e:'Many cities <b>have been investing</b> in public transport to reduce traffic congestion.', v:'Nhiều thành phố đã và đang đầu tư vào giao thông công cộng để giảm ùn tắc.', n:'IELTS Part 3, Task 2: xu hướng bắt đầu từ trước và còn tiếp diễn.'}
 ]
};

GAX.pastperf={
 fig:[
  {sec:0, tl:{now:.9, items:[
    {p:.3,t:'the train had left',c:'vio'},
    {p:.58,t:'I got to the station',c:'ac'}],
    marks:[{p:.3,t:'trước'},{p:.58,t:'sau'}]},
   cap:'Hai việc đều ở quá khứ: việc xảy ra <b>trước</b> dùng <b>had + V3</b>, việc xảy ra <b>sau</b> (mốc kể chuyện) dùng quá khứ đơn.'},
  {sec:2, tl:{now:.9, items:[
    {a:.15,b:.58,s:'w',t:'had been waiting for an hour',c:'vio'},
    {p:.58,t:'the bus finally came',c:'ac'}],
    marks:[{p:.15,t:'7.00'},{p:.58,t:'8.00'}]},
   cap:'<b>had been + V-ing</b>: việc đã kéo dài bao lâu tính đến một mốc trong quá khứ.'},
  {sec:3, html:`<div class="gf-cols">
<div class="gf-col ac"><b>When I arrived, she left.</b><p><span class="gf-pill ac">1</span> 🚪 I arrived</p><p><span class="gf-pill ac">2</span> 👋 she left</p><p><span class="mini">Tôi đến thì cô ấy mới đi.</span></p></div>
<div class="gf-col vio"><b>When I arrived, she had left.</b><p><span class="gf-pill vio">1</span> 👋 she had left</p><p><span class="gf-pill vio">2</span> 🚪 I arrived</p><p><span class="mini">Cô ấy đã đi trước khi tôi đến.</span></p></div>
</div>`, cap:'Chỉ khác một chữ <b>had</b>, thứ tự hai việc đảo ngược.'}
 ],
 ex:[
  {i:'🎬', e:'By the time we reached the cinema, the film <b>had</b> already <b>started</b>.', v:'Lúc chúng tôi đến rạp thì phim đã bắt đầu rồi.', n:'Phim bắt đầu trước khi chúng tôi đến → had + V3.'},
  {i:'🔑', e:'I couldn’t get in because I <b>had left</b> my keys at the office.', v:'Tôi không vào nhà được vì đã để quên chìa khóa ở văn phòng.'},
  {i:'🎤', e:'She was nervous because she <b>had never spoken</b> in public before.', v:'Cô ấy hồi hộp vì trước đó chưa bao giờ nói trước đám đông.', n:'IELTS Part 2: never… before để kể trải nghiệm lần đầu.'},
  {i:'📚', e:'By the end of last year, he <b>had read</b> more than fifty books.', v:'Tính đến cuối năm ngoái, anh ấy đã đọc hơn năm mươi cuốn sách.', n:'by + mốc quá khứ → had + V3.'},
  {i:'🥵', e:'They were exhausted because they <b>had been walking</b> all day.', v:'Họ kiệt sức vì đã đi bộ suốt cả ngày.'},
  {i:'😢', e:'Her eyes were red; she <b>had been crying</b>.', v:'Mắt cô ấy đỏ hoe; hẳn là cô ấy đã khóc.', n:'Dấu vết thấy được ở thời điểm quá khứ → had been + V-ing.'},
  {i:'🧹', e:'After the guests <b>had gone</b>, we cleaned up the kitchen.', v:'Sau khi khách về hết, chúng tôi dọn dẹp bếp.', n:'after đã rõ thứ tự, nên viết "After the guests went" cũng đúng.'},
  {i:'📊', e:'By 2015, the number of mobile phone users <b>had overtaken</b> the number of landline users.', v:'Đến năm 2015, số người dùng điện thoại di động đã vượt số người dùng điện thoại bàn.', n:'Task 1: by + năm quá khứ → had + V3.'}
 ]
};

GAX.future={
 fig:[
  {sec:2, tl:{now:.3, nowT:'Lúc nói', items:[
    {p:.35,t:'I’ll get it (quyết ngay)',c:'ac'},
    {a:.06,b:.7,s:'d',arr:1,t:'I’m going to visit (đã định)',c:'vio'},
    {p:.6,t:'I’m seeing the dentist at 3',c:'warn'},
    {p:.86,t:'Our flight lands at 10.30',c:'good'}]},
   cap:'<b>will</b>: quyết định ngay lúc nói. <b>be going to</b>: ý định có từ trước (đường chấm nối quá khứ với tương lai). <b>Hiện tại tiếp diễn</b>: lịch hẹn đã chốt. <b>Hiện tại đơn</b>: lịch trình cố định.'},
  {sec:4, html:`<div class="gf-flow">
<div class="gf-step bad">Nằm sau <b>when, if, as soon as, until…</b>? → <b>hiện tại đơn</b>, không dùng will</div>
<div class="gf-down">↓</div>
<div class="gf-step good">Giờ tàu xe, lịch học, lịch họp cố định? → <b>hiện tại đơn</b></div>
<div class="gf-down">↓</div>
<div class="gf-step warn">Đã hẹn giờ, chỗ, người cụ thể? → <b>am/is/are + V-ing</b></div>
<div class="gf-down">↓</div>
<div class="gf-step vio">Đã định từ trước, hoặc có bằng chứng trước mắt? → <b>be going to + V</b></div>
<div class="gf-down">↓</div>
<div class="gf-step ac">Quyết định ngay, hứa, đề nghị, đoán theo ý kiến? → <b>will + V</b></div>
</div>`, cap:'Tự hỏi lần lượt từ trên xuống; gặp ô đúng đầu tiên thì dùng cách nói ở ô đó.'}
 ],
 ex:[
  {i:'🥛', e:'A: We’ve run out of milk. B: Oh, I<b>’ll buy</b> some on my way home.', v:'A: Hết sữa rồi. B: Ồ, để tôi mua trên đường về.', n:'Quyết định ngay lúc nói → will.'},
  {i:'🤐', e:'I promise I <b>won’t tell</b> anyone.', v:'Tôi hứa sẽ không nói với ai.'},
  {i:'🎓', e:'After graduation, I<b>’m going to look</b> for a job in marketing.', v:'Sau khi tốt nghiệp, tôi định tìm việc trong ngành marketing.', n:'IELTS Part 1 hỏi dự định → be going to.'},
  {i:'🍷', e:'Watch out! That glass <b>is going to fall</b>.', v:'Cẩn thận! Cái cốc sắp rơi kìa.', n:'Có bằng chứng trước mắt → be going to.'},
  {i:'📅', e:'I<b>’m meeting</b> my tutor at four o’clock tomorrow.', v:'Bốn giờ chiều mai tôi gặp gia sư.'},
  {i:'📝', e:'The exam <b>starts</b> at 8.30, so don’t be late.', v:'Bài thi bắt đầu lúc 8 giờ 30, nên đừng đến muộn.', n:'Lịch cố định → hiện tại đơn.'},
  {i:'📲', e:'I<b>’ll text</b> you as soon as I <b>get</b> home.', v:'Về đến nhà là tôi nhắn cho bạn ngay.', n:'Sau as soon as dùng hiện tại đơn, không dùng will.'},
  {i:'🌐', e:'If this trend continues, remote work <b>will probably become</b> the norm in many industries.', v:'Nếu xu hướng này tiếp diễn, làm việc từ xa có lẽ sẽ trở thành điều bình thường ở nhiều ngành.', n:'Task 2: làm nhẹ mức chắc chắn bằng probably, likely.'}
 ]
};

GAX.futureadv={
 fig:[
  {sec:2, tl:{now:.2, items:[
    {a:.42,b:.68,s:'w',t:'will be lying on a beach',c:'vio'},
    {p:.78,t:'will have finished (xong)',c:'good'},
    {a:.04,b:.88,s:'s',t:'will have worked here 10 yrs',c:'ac'}],
    marks:[{p:.55,t:'giờ này tuần sau'},{p:.88,t:'by June'}]},
   cap:'<b>will be + V-ing</b>: đang diễn ra quanh một mốc tương lai (đường sóng). <b>will have + V3</b>: xong trước mốc "by…", hoặc tính thời lượng đến đúng mốc đó.'},
  {sec:3, html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🕰️</span><b>2000–2020</b><small>số liệu đã qua: <i>rose, fell</i></small></div>
<span class="gf-arrow">→</span>
<div class="gf-card warn"><span class="gf-ic">🔮</span><b>2030</b><small>dự báo: <i>is expected to rise, is likely to remain</i></small></div>
<span class="gf-arrow">→</span>
<div class="gf-card good"><span class="gf-ic">🏁</span><b>by 2050</b><small>xong trước mốc: <i>will have doubled</i></small></div>
</div>`, cap:'Biểu đồ Task 1 có cả năm đã qua lẫn năm dự báo: đổi thì theo từng mốc, xen kẽ <b>is expected to</b>, <b>is likely to</b> với <b>will have + V3</b>.'}
 ],
 ex:[
  {i:'🚗', e:'Don’t call me at 8 p.m.; I<b>’ll be driving</b> home then.', v:'Đừng gọi tôi lúc 8 giờ tối, lúc đó tôi đang lái xe về nhà.', n:'Đang diễn ra tại một mốc tương lai.'},
  {i:'✈️', e:'This time tomorrow, we<b>’ll be flying</b> over the Pacific.', v:'Giờ này ngày mai chúng tôi đang bay qua Thái Bình Dương.'},
  {i:'🍲', e:'<b>Will</b> you <b>be staying</b> for dinner?', v:'Bạn có ở lại ăn tối không?', n:'Hỏi kế hoạch lịch sự, không ép người nghe.'},
  {i:'📝', e:'I<b>’ll have finished</b> the report by Friday.', v:'Chậm nhất là thứ Sáu tôi sẽ làm xong báo cáo.', n:'by = chậm nhất là, trước lúc.'},
  {i:'🧹', e:'By the time the guests arrive, we<b>’ll have cleaned</b> the whole flat.', v:'Trước khi khách đến, chúng tôi sẽ dọn xong cả căn hộ.', n:'Sau by the time dùng hiện tại đơn (arrive).'},
  {i:'🏥', e:'By next month, she <b>will have worked</b> at the hospital for twenty years.', v:'Đến tháng sau là cô ấy làm ở bệnh viện tròn hai mươi năm.'},
  {i:'📈', e:'According to the forecast, the figure <b>is expected to rise</b> to around 40% by 2035.', v:'Theo dự báo, con số này sẽ tăng lên khoảng 40% vào năm 2035.', n:'Task 1 có năm tương lai → is expected/projected to + V.'},
  {i:'📊', e:'By 2050, sales of the two products <b>will have reached</b> the same level.', v:'Đến năm 2050, doanh số của hai sản phẩm sẽ ngang nhau.', n:'Task 1: by + năm tương lai → will have + V3.'}
 ]
};

GAX.habits={
 fig:[
  {sec:0, tl:{now:.7, items:[
    {a:.05,b:.45,n:5,t:'used to play football',c:'vio'},
    {a:.05,b:.45,s:'s',t:'used to live in Hue',c:'warn'},
    {a:.48,b:.64,s:'d',t:'got used to the traffic',c:'ac'},
    {a:.64,b:.9,s:'s',arr:1,t:'am used to it now',c:'good'}],
    marks:[{p:.25,t:'hồi nhỏ'}]},
   cap:'<b>used to + V</b>: thói quen, trạng thái ngày xưa, nay đã hết (dừng trước Bây giờ). <b>get used to</b>: quá trình dần quen. <b>be used to</b>: đã quen, đến giờ vẫn thế.'},
  {sec:2, html:`<div class="gf-cols">
<div class="gf-col good"><b>Hành động lặp lại</b><p>🏊 We <b>used to swim</b> in the river. ✔</p><p>🏊 We <b>would swim</b> in the river. ✔</p></div>
<div class="gf-col bad"><b>Trạng thái (be, have, live, like…)</b><p>🏡 I <b>used to live</b> near the sea. ✔</p><p>🚫 I <b>would live</b> near the sea. ✘</p></div>
</div>`, cap:'<b>would</b> chỉ thay được <b>used to</b> khi nói về hành động lặp lại, không dùng cho trạng thái.'}
 ],
 ex:[
  {i:'🏡', e:'I <b>used to live</b> in a small village, but now I live in the city.', v:'Tôi từng sống ở một ngôi làng nhỏ, giờ thì sống ở thành phố.'},
  {i:'☕', e:'He <b>didn’t use to drink</b> coffee, but now he can’t live without it.', v:'Trước đây anh ấy không uống cà phê, giờ thì không thể thiếu nó.', n:'Sau didn’t viết use to, không có -d.'},
  {i:'🎮', e:'<b>Did</b> you <b>use to play</b> video games as a child?', v:'Hồi nhỏ bạn có hay chơi điện tử không?', n:'IELTS Part 1 hay hỏi kiểu này; trả lời: Yes, I used to…'},
  {i:'🎈', e:'When we were little, my grandfather <b>would take</b> us to the park every Sunday and buy us ice cream.', v:'Hồi chúng tôi còn nhỏ, chủ nhật nào ông cũng dẫn đi công viên và mua kem cho.', n:'would: hành động lặp lại, hợp khi kể chuyện hoài niệm.'},
  {i:'🌙', e:'My mother is a nurse, so she <b>is used to working</b> night shifts.', v:'Mẹ tôi là y tá nên đã quen làm ca đêm.', n:'be used to + V-ing: to là giới từ.'},
  {i:'🍜', e:'It took me a while to <b>get used to</b> the spicy food here.', v:'Tôi mất một thời gian mới quen được đồ ăn cay ở đây.'},
  {i:'🔑', e:'I<b>’m</b> slowly <b>getting used to living</b> alone.', v:'Tôi đang dần quen với việc sống một mình.', n:'get used to + V-ing: quá trình dần quen.'},
  {i:'🌳', e:'In the past, children <b>used to spend</b> more time playing outdoors than they do today.', v:'Ngày xưa trẻ em dành nhiều thời gian chơi ngoài trời hơn bây giờ.', n:'IELTS Part 3: so sánh xưa và nay.'}
 ]
};

GAX.irregular={
 fig:[
  {sec:0, html:`<div class="gf-cols">
<div class="gf-col ac"><b>A–A–A</b><p>✂️ cut – cut – cut</p><p>📦 put – put – put</p><p>💰 cost – cost – cost</p><p><span class="mini">ba dạng giống nhau</span></p></div>
<div class="gf-col vio"><b>A–B–B</b><p>🛒 buy – bought – bought</p><p>📤 send – sent – sent</p><p>💳 pay – paid – paid</p><p><span class="mini">V2 giống V3</span></p></div>
<div class="gf-col warn"><b>A–B–C</b><p>🚶 go – went – gone</p><p>✍️ write – wrote – written</p><p>📈 rise – rose – risen</p><p><span class="mini">ba dạng khác nhau</span></p></div>
</div>`, cap:'Học theo nhóm mẫu biến đổi: mỗi nhóm một kiểu, nhớ một từ là đoán được cả nhóm.'},
  {sec:5, html:`<div class="gf-cols">
<div class="gf-col good"><b>Không tân ngữ (tự xảy ra)</b><p>📈 Salaries <b>rose</b>.</p><p>🛋️ She <b>lay</b> on the sofa.</p><p>🌳 The old tree <b>fell</b>.</p></div>
<div class="gf-col vio"><b>Cần tân ngữ (tác động lên vật)</b><p>📈 The company <b>raised</b> salaries.</p><p>📖 She <b>laid</b> the book on the table.</p><p>🪓 Workers <b>felled</b> the old tree.</p></div>
</div>`, cap:'Từng cặp đối nhau theo hàng: <b>rise/raise</b>, <b>lie/lay</b>, <b>fall/fell</b>. Cột phải luôn có tân ngữ đi sau động từ.'}
 ],
 ex:[
  {i:'🛒', e:'I <b>bought</b> a new phone last week, and I<b>’ve</b> already <b>lost</b> it!', v:'Tuần trước tôi mua điện thoại mới, vậy mà đã làm mất rồi!', n:'buy, lose thuộc nhóm A–B–B: V2 giống V3.'},
  {i:'✂️', e:'She <b>cut</b> her hair short yesterday.', v:'Hôm qua cô ấy cắt tóc ngắn.', n:'cut giữ nguyên ở cả ba dạng; yesterday cho biết đây là quá khứ.'},
  {i:'📖', e:'I <b>read</b> that book last year.', v:'Tôi đã đọc cuốn sách đó năm ngoái.', n:'read ở quá khứ viết giống nguyên mẫu nhưng đọc là /red/.'},
  {i:'✍️', e:'<b>Have</b> you ever <b>written</b> a poem?', v:'Bạn đã bao giờ làm thơ chưa?', n:'Thì hoàn thành dùng V3 (written), không dùng V2 (wrote).'},
  {i:'🔔', e:'The bell <b>rang</b>, and the students <b>began</b> to leave.', v:'Chuông reo và học sinh bắt đầu ra về.'},
  {i:'⚽', e:'She <b>has become</b> one of the best players on the team.', v:'Cô ấy đã trở thành một trong những cầu thủ giỏi nhất đội.', n:'become – became – become: V3 giống V1.'},
  {i:'📈', e:'The figure <b>rose</b> sharply in 2010, then <b>fell</b> slightly, and it <b>has grown</b> steadily since 2015.', v:'Con số tăng mạnh năm 2010, sau đó giảm nhẹ, và tăng đều từ năm 2015 đến nay.', n:'Task 1: rise – rose – risen, fall – fell – fallen, grow – grew – grown.'},
  {i:'🏷️', e:'The company <b>raised</b> its prices after costs <b>rose</b> by 15%.', v:'Công ty tăng giá bán sau khi chi phí tăng 15%.', n:'raise cần tân ngữ (its prices); rise thì không.'}
 ]
};

GAX.agreement={
 fig:[
  {sec:1, html:`<div class="gf-row">
<div class="gf-card good"><span class="gf-ic">🎯</span><b>The quality</b><small>chủ ngữ thật (số ít)</small></div>
<div class="gf-card bad"><span class="gf-ic">✂️</span><b>(of the products)</b><small>cụm xen giữa, bỏ qua</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card ac"><span class="gf-ic">✅</span><b>is high</b><small>chia theo "quality"</small></div>
</div>`, cap:'Che cụm giới từ ở giữa đi, động từ chia theo danh từ còn lại ở đầu câu.'},
  {sec:2, html:`<div class="gf-flow">
<div class="gf-step">Bỏ cụm xen giữa (<b>of…, as well as…, along with…</b>) → tìm chủ ngữ thật</div>
<div class="gf-down">↓</div>
<div class="gf-step ac"><b>each, every, everyone, one of…</b> → số ít</div>
<div class="gf-down">↓</div>
<div class="gf-step vio"><b>A and B, both A and B</b> → số nhiều</div>
<div class="gf-down">↓</div>
<div class="gf-step warn"><b>either… or, neither… nor</b> → theo danh từ <b>gần động từ nhất</b></div>
<div class="gf-down">↓</div>
<div class="gf-step good"><b>the number of</b> → số ít · <b>a number of</b> → số nhiều</div>
<div class="gf-down">↓</div>
<div class="gf-step bad"><b>V-ing, to V, mệnh đề, news, information</b> → số ít</div>
</div>`, cap:'Các bước soát nhanh một câu: tìm chủ ngữ thật trước, rồi xem nó thuộc trường hợp đặc biệt nào.'}
 ],
 ex:[
  {i:'📋', e:'The list of names <b>is</b> on the desk.', v:'Danh sách tên để trên bàn.', n:'Chủ ngữ thật là "the list", không phải "names".'},
  {i:'🗣️', e:'Everyone in my class <b>speaks</b> some English.', v:'Ai trong lớp tôi cũng nói được chút tiếng Anh.', n:'everyone → số ít, nhớ thêm -s.'},
  {i:'🏅', e:'Each of the players <b>gets</b> a medal.', v:'Mỗi cầu thủ đều được nhận một huy chương.'},
  {i:'🏠', e:'Neither my sister nor my parents <b>were</b> at home.', v:'Cả chị tôi lẫn bố mẹ tôi đều không có nhà.', n:'neither… nor: chia theo danh từ gần động từ nhất (parents).'},
  {i:'⛺', e:'My brother, along with his friends, <b>is</b> going camping this weekend.', v:'Anh tôi cùng mấy người bạn sẽ đi cắm trại cuối tuần này.', n:'along with không biến chủ ngữ thành số nhiều.'},
  {i:'💤', e:'Getting enough sleep <b>is</b> essential for good health.', v:'Ngủ đủ giấc là điều thiết yếu cho sức khỏe.', n:'V-ing làm chủ ngữ → số ít. Hay dùng trong Task 2.'},
  {i:'🏙️', e:'There <b>are</b> several reasons why people move to big cities.', v:'Có một vài lý do khiến người ta chuyển lên thành phố lớn.'},
  {i:'🏢', e:'The number of people working from home <b>has risen</b>, and a number of companies <b>have reduced</b> their office space.', v:'Số người làm việc tại nhà đã tăng, và nhiều công ty đã thu hẹp diện tích văn phòng.', n:'The number of → số ít. A number of (= nhiều) → số nhiều.'}
 ]
};

/* ex_C.js */
/* ===== Ngữ pháp A–Z · Nhóm C · hình minh họa + ví dụ ===== */
GAX.modals={
 fig:[
  {sec:2, tl:{now:.62, items:[
    {a:.04,b:.36,t:'could read (khả năng chung)',c:'vio'},
    {p:.46,t:'was able to escape (1 lần)',c:'ac'},
    {p:.62,t:'can speak (bây giờ)',c:'good'},
    {p:.88,t:'will be able to drive',c:'warn'}]},
   cap:'Khả năng chung trong quá khứ dùng <b>could</b> (cả một giai đoạn). Làm được <b>một lần cụ thể</b> dùng <b>was able to</b>. Tương lai dùng <b>will be able to</b>.'},
  {sec:4, html:`<div class="gf-row">
<div class="gf-card good"><span class="gf-ic">✅</span><b>must</b><small>phải (mình thấy cần, quy định viết)</small></div>
<div class="gf-card ac"><span class="gf-ic">📋</span><b>have to</b><small>phải (luật, công việc bắt buộc)</small></div>
<div class="gf-card bad"><span class="gf-ic">⛔</span><b>mustn’t</b><small>cấm, không được làm</small></div>
<div class="gf-card warn"><span class="gf-ic">🤷</span><b>don’t have to</b><small>không cần, tuỳ bạn</small></div>
</div>`, cap:'<b>must</b> và <b>have to</b> đều là “phải”, nhưng khi phủ định thì nghĩa tách hẳn: <b>mustn’t</b> = cấm, <b>don’t have to</b> = không bắt buộc.'}
 ],
 ex:[
  {i:'🏊', e:'I <b>could swim</b> when I was six, but I <b>couldn’t ride</b> a bike until I was ten.', v:'Tôi biết bơi từ năm sáu tuổi, nhưng đến mười tuổi mới biết đi xe đạp.', n:'Khả năng chung trong quá khứ → could.'},
  {i:'🧗', e:'It was a hard climb, but we <b>were able to reach</b> the top before dark.', v:'Đường leo rất khó, nhưng chúng tôi đã lên được đỉnh trước khi trời tối.', n:'Một lần cụ thể đã làm được → was able to, không dùng could.'},
  {i:'✏️', e:'<b>Could I borrow</b> your pen for a second?', v:'Cho mình mượn cây bút một chút được không?', n:'Xin phép: could lịch sự hơn can.'},
  {i:'👔', e:'I <b>have to wear</b> a suit at work, even in summer.', v:'Tôi phải mặc com-lê đi làm, kể cả mùa hè.'},
  {i:'📵', e:'You <b>mustn’t use</b> a dictionary in the exam, but you <b>don’t have to answer</b> the questions in order.', v:'Trong giờ thi không được dùng từ điển, nhưng không cần làm các câu theo thứ tự.', n:'mustn’t = cấm; don’t have to = không bắt buộc.'},
  {i:'☔', e:'You<b>’d better take</b> an umbrella. It looks like it’s going to pour.', v:'Bạn nên mang ô đi. Trông như sắp mưa to rồi.', n:'had better: khuyên mạnh cho một tình huống cụ thể.'},
  {i:'🏠', e:'With faster internet, more people <b>will be able to work</b> from home.', v:'Khi mạng nhanh hơn, nhiều người sẽ có thể làm việc tại nhà.'},
  {i:'💰', e:'Schools <b>should teach</b> young people how to manage their money.', v:'Nhà trường nên dạy người trẻ cách quản lý tiền bạc.', n:'IELTS Task 2: should để nêu đề xuất.'}
 ]
};

GAX.deduction={
 fig:[
  {sec:1, html:`<div class="gf-row">
<div class="gf-card good"><span class="gf-ic">🎯</span><b>must</b><small>gần như chắc đúng</small></div><span class="gf-arrow">→</span>
<div class="gf-card warn"><span class="gf-ic">🤔</span><b>may / might / could</b><small>khoảng 50%, có thể</small></div><span class="gf-arrow">→</span>
<div class="gf-card vio"><span class="gf-ic">🙄</span><b>may not / might not</b><small>có thể không</small></div><span class="gf-arrow">→</span>
<div class="gf-card bad"><span class="gf-ic">❌</span><b>can’t / couldn’t</b><small>gần như chắc sai</small></div>
</div>`, cap:'Thang độ chắc chắn khi đoán: từ <b>must</b> (chắc đúng) giảm dần đến <b>can’t</b> (chắc sai). Phủ định của must khi đoán là can’t, không phải mustn’t.'},
  {sec:2, tl:{now:.72, items:[
    {p:.3,t:'must have rained',c:'ac'},
    {p:.72,t:'Đất ướt (thấy bây giờ)',c:'good'}],
    marks:[{p:.3,t:'Đêm qua'}]},
   cap:'Đứng ở <b>hiện tại</b> nhìn bằng chứng (đất ướt), đoán việc đã xảy ra trong <b>quá khứ</b> → <b>must have + V3</b>.'},
  {sec:3, html:`<div class="gf-cols">
<div class="gf-col warn"><b>should have V3</b><p>📚 lẽ ra nên học chăm hơn</p><p>→ nhưng <b>đã không</b> học</p></div>
<div class="gf-col bad"><b>shouldn’t have V3</b><p>📢 lẽ ra không nên quát</p><p>→ nhưng <b>đã</b> quát</p></div>
<div class="gf-col vio"><b>needn’t have V3</b><p>🍲 đã nấu rất nhiều</p><p>→ hoá ra <b>không cần</b></p></div>
</div>`, cap:'Cả ba đều nhìn lại việc <b>đã qua</b>: tiếc vì đã không làm, trách vì đã làm, hoặc làm rồi mới thấy thừa.'}
 ],
 ex:[
  {i:'🔒', e:'The door’s locked and the lights are off. They <b>must be</b> out.', v:'Cửa khoá, đèn tắt. Chắc họ đi vắng rồi.'},
  {i:'📱', e:'She isn’t answering her phone. She <b>might be driving</b>.', v:'Cô ấy không nghe máy. Có lẽ cô ấy đang lái xe.', n:'Việc đang diễn ra: modal + be + V-ing.'},
  {i:'🧾', e:'That <b>can’t be</b> right. We only ordered two coffees.', v:'Không thể đúng được. Bọn mình chỉ gọi hai ly cà phê thôi mà.', n:'Đoán phủ định dùng can’t, không dùng mustn’t.'},
  {i:'👛', e:'I can’t find my wallet. I <b>may have left</b> it in the taxi.', v:'Tôi không tìm thấy ví. Có lẽ tôi để quên trên taxi rồi.'},
  {i:'🙈', e:'He <b>can’t have seen</b> us, or he would have waved.', v:'Chắc anh ấy không nhìn thấy mình, không thì đã vẫy tay rồi.', n:'Chắc chắn đã không → can’t have V3.'},
  {i:'📚', e:'I <b>should have started</b> revising earlier. Now I’m panicking.', v:'Lẽ ra tôi nên ôn bài sớm hơn. Giờ thì cuống hết cả lên.'},
  {i:'🕯️', e:'Life <b>must have been</b> much harder before electricity.', v:'Cuộc sống trước khi có điện hẳn là vất vả hơn nhiều.', n:'IELTS Part 3: đoán về quá khứ một cách tự nhiên.'},
  {i:'📉', e:'The fall in sales <b>might have been caused</b> by the rise in prices.', v:'Doanh số giảm có thể là do giá tăng.', n:'Giải thích nguyên nhân dè dặt, không khẳng định quá mạnh.'}
 ]
};

GAX.gerundinf={
 fig:[
  {sec:2, html:`<div class="gf-cols">
<div class="gf-col ac"><b>Động từ + V-ing</b><p><span class="gf-pill">enjoy</span><span class="gf-pill">avoid</span><span class="gf-pill">mind</span><span class="gf-pill">finish</span><span class="gf-pill">suggest</span><span class="gf-pill">keep</span><span class="gf-pill">consider</span><span class="gf-pill">give up</span></p><p>🎬 I enjoy <b>watching</b> films.</p></div>
<div class="gf-col vio"><b>Động từ + to V</b><p><span class="gf-pill">want</span><span class="gf-pill">decide</span><span class="gf-pill">hope</span><span class="gf-pill">plan</span><span class="gf-pill">agree</span><span class="gf-pill">refuse</span><span class="gf-pill">manage</span><span class="gf-pill">afford</span></p><p>🚆 We decided <b>to travel</b> by train.</p></div>
</div>`, cap:'Học theo nhóm: động từ đứng trước quyết định dạng theo sau. Nhóm trái đi với <b>V-ing</b>, nhóm phải đi với <b>to V</b>.'},
  {sec:3, html:`<div class="gf-cols">
<div class="gf-col vio"><b>stop</b><p>🚭 <b>stop smoking</b><br><span class="mini">thôi, bỏ hẳn việc đó</span></p><p>☕ <b>stop to buy</b> a coffee<br><span class="mini">dừng lại để làm việc khác</span></p></div>
<div class="gf-col ac"><b>remember</b><p>⏪ <b>remember locking</b><br><span class="mini">nhớ là đã khoá rồi</span></p><p>⏩ <b>remember to lock</b><br><span class="mini">nhớ phải khoá (chưa làm)</span></p></div>
<div class="gf-col warn"><b>try</b><p>💪 <b>try to open</b><br><span class="mini">cố gắng làm (việc khó)</span></p><p>🔄 <b>try restarting</b><br><span class="mini">thử xem có hiệu quả không</span></p></div>
</div>`, cap:'Cùng động từ, đổi dạng là đổi nghĩa. Mẹo với remember/forget: <b>V-ing</b> nhìn lại việc đã làm, <b>to V</b> nhìn tới việc sắp làm.'}
 ],
 ex:[
  {i:'🎧', e:'I <b>enjoy listening</b> to podcasts on my way to work.', v:'Tôi thích nghe podcast trên đường đi làm.'},
  {i:'🏖️', e:'We <b>can’t afford to go</b> abroad this year, so we’re staying local.', v:'Năm nay nhà mình không đủ tiền đi nước ngoài, nên chỉ chơi gần nhà thôi.', n:'afford + to V.'},
  {i:'🙋', e:'My manager <b>asked me to lead</b> the new project.', v:'Quản lý giao cho tôi dẫn dắt dự án mới.', n:'ask + người + to V.'},
  {i:'🍳', e:'“Did you <b>remember to switch</b> off the oven?” “Yes, I <b>remember switching</b> it off.”', v:'“Anh có nhớ tắt lò chưa?” “Có, anh nhớ là đã tắt rồi.”', n:'to V = nhớ phải làm; V-ing = nhớ là đã làm.'},
  {i:'🥖', e:'On the way home, I <b>stopped to buy</b> some bread.', v:'Trên đường về, tôi ghé lại mua ít bánh mì.', n:'stop + to V = dừng lại để làm việc khác.'},
  {i:'🎉', e:'I’m really <b>looking forward to seeing</b> everyone at the reunion.', v:'Tôi rất mong được gặp mọi người ở buổi họp lớp.', n:'to ở đây là giới từ → V-ing.'},
  {i:'📖', e:'<b>Reading</b> for pleasure helps children build a wider vocabulary.', v:'Đọc sách vì thích giúp trẻ có vốn từ rộng hơn.', n:'V-ing làm chủ ngữ: gọn và hay dùng trong Writing.'},
  {i:'🌳', e:'Planting more trees could <b>contribute to reducing</b> air pollution in cities.', v:'Trồng thêm cây có thể góp phần giảm ô nhiễm không khí ở thành phố.', n:'contribute to + V-ing, không viết contribute to reduce.'}
 ]
};

GAX.causative={
 fig:[
  {sec:1, html:`<div class="gf-row">
<div class="gf-card vio"><span class="gf-ic">🙋</span><b>I cut my hair.</b><small>tự mình cắt</small></div><span class="gf-arrow">→</span>
<div class="gf-card ac"><span class="gf-ic">💇</span><b>I had my hair cut.</b><small>ra tiệm, thợ cắt cho mình</small></div>
</div>`, cap:'<b>have/get + vật + V3</b>: chủ ngữ không tự làm mà nhờ, thuê người khác làm cho mình. get thân mật hơn have.'},
  {sec:2, html:`<div class="gf-cols">
<div class="gf-col good"><b>Không “to”</b><p><span class="gf-pill">make sb V</span><span class="gf-pill">let sb V</span><span class="gf-pill">have sb V</span></p><p>😤 She made me <b>wait</b> for an hour.</p></div>
<div class="gf-col warn"><b>Có “to”</b><p><span class="gf-pill">get sb to V</span><span class="gf-pill">allow sb to V</span><span class="gf-pill">permit sb to V</span></p><p>🙏 I got him <b>to help</b> me.</p></div>
<div class="gf-col vio"><b>Tuỳ chọn</b><p><span class="gf-pill">help sb (to) V</span></p><p>📦 He helped me (to) <b>carry</b> the boxes.</p></div>
</div>`, cap:'make / let / have + người + <b>V</b>; get / allow + người + <b>to V</b>. Nhưng bị động của make lại có to: <b>be made to</b> V.'}
 ],
 ex:[
  {i:'💇', e:'I need to <b>get my hair cut</b> before the wedding.', v:'Tôi phải đi cắt tóc trước đám cưới.'},
  {i:'📱', e:'He <b>had his phone stolen</b> while he was on holiday.', v:'Anh ấy bị trộm mất điện thoại khi đang đi nghỉ.', n:'Cùng cấu trúc, nói về chuyện xấu xảy ra với mình.'},
  {i:'🚕', e:'I’ll <b>have the receptionist call</b> you a taxi.', v:'Tôi sẽ bảo lễ tân gọi taxi cho anh.', n:'have + người + V (không to): yêu cầu người làm dịch vụ.'},
  {i:'🧹', e:'I finally <b>got my kids to tidy</b> their rooms.', v:'Cuối cùng tôi cũng bảo được bọn trẻ dọn phòng.', n:'get + người + to V = thuyết phục được ai làm.'},
  {i:'😂', e:'That film always <b>makes me laugh</b>.', v:'Bộ phim đó lần nào cũng làm tôi bật cười.', n:'make + người + V = khiến.'},
  {i:'🔔', e:'Our teacher <b>let us leave</b> ten minutes early.', v:'Cô giáo cho chúng tôi về sớm mười phút.'},
  {i:'⏳', e:'Flexible hours <b>allow employees to balance</b> work and family life.', v:'Giờ làm linh hoạt cho phép nhân viên cân bằng công việc và gia đình.', n:'allow + người + to V, trang trọng hơn let.'},
  {i:'🏭', e:'Companies that pollute rivers <b>should be made to pay</b> for the clean-up.', v:'Các công ty gây ô nhiễm sông nên bị buộc phải trả chi phí làm sạch.', n:'Bị động của make phải có to.'}
 ]
};

GAX.phrasal={
 fig:[
  {sec:2, html:`<div class="gf-cols">
<div class="gf-col good"><b>Tân ngữ là danh từ</b><p>✅ Turn off <b>the light</b>.</p><p>✅ Turn <b>the light</b> off.</p></div>
<div class="gf-col bad"><b>Tân ngữ là đại từ</b><p>✅ Turn <b>it</b> off.</p><p>❌ Turn off <b>it</b>.</p></div>
</div>`, cap:'Cụm tách được (turn sth off): danh từ đứng giữa hay sau đều được, còn <b>đại từ bắt buộc đứng giữa</b>.'},
  {sec:3, html:`<div class="gf-row">
<div class="gf-card good"><span class="gf-ic">⬆️</span><b>up</b><small>lên, tăng · go up, grow up, get up</small></div>
<div class="gf-card bad"><span class="gf-ic">⬇️</span><b>down</b><small>xuống, giảm, hỏng · go down, cut down on, break down</small></div>
<div class="gf-card ac"><span class="gf-ic">🔍</span><b>out</b><small>ra ngoài, tìm ra, hết · find out, figure out, run out of</small></div>
<div class="gf-card vio"><span class="gf-ic">🔌</span><b>off</b><small>tắt, rời đi, huỷ · turn off, take off, call off</small></div>
</div>`, cap:'Tiểu từ thường gợi một hướng nghĩa, giúp đoán và nhớ cụm. Đây chỉ là gợi ý: nhiều cụm như <b>give up</b>, <b>look after</b> vẫn phải học riêng.'}
 ],
 ex:[
  {i:'🚭', e:'My dad <b>gave up smoking</b> five years ago.', v:'Bố tôi bỏ thuốc lá được năm năm rồi.', n:'give up + V-ing.'},
  {i:'🔉', e:'Could you <b>turn</b> the music <b>down</b>? I’m trying to sleep.', v:'Bạn vặn nhỏ nhạc được không? Mình đang cố ngủ.', n:'Cụm tách được: tân ngữ đứng giữa cũng đúng.'},
  {i:'🚉', e:'My sister <b>picked me up</b> from the station.', v:'Chị tôi ra ga đón tôi.', n:'Đại từ me bắt buộc đứng giữa.'},
  {i:'👵', e:'She has been <b>looking after</b> her grandmother since the summer.', v:'Từ mùa hè đến giờ cô ấy chăm sóc bà.', n:'look after không tách được.'},
  {i:'🥚', e:'We’ve <b>run out of</b> eggs, so I’ll pop to the shop.', v:'Nhà hết trứng rồi, để tôi chạy ra cửa hàng.', n:'Cụm ba từ: không bỏ of.'},
  {i:'🌧️', e:'The match was <b>called off</b> because of heavy rain.', v:'Trận đấu bị huỷ vì mưa to.'},
  {i:'🔬', e:'The university <b>carried out</b> a survey to <b>find out</b> how students use the library.', v:'Trường đại học đã thực hiện khảo sát để tìm hiểu sinh viên dùng thư viện thế nào.'},
  {i:'♻️', e:'Local authorities need to <b>come up with</b> better ways to <b>deal with</b> waste.', v:'Chính quyền địa phương cần nghĩ ra cách xử lý rác tốt hơn.', n:'Writing vẫn dùng tốt; bản trang trọng hơn: devise, handle.'}
 ]
};

GAX.questions={
 fig:[
  {sec:1, html:`<div class="gf-cols">
<div class="gf-col good"><b>be / modal / have: tự đảo lên</b><p>She <b>is</b> a doctor.</p><p>→ <b>Is she</b> a doctor?</p></div>
<div class="gf-col warn"><b>Động từ thường: mượn do/does/did</b><p>She <b>went</b> out.</p><p>→ <b>Did</b> she <b>go</b> out?</p></div>
</div>`, cap:'Tiếng Anh không thêm “không?” vào cuối câu mà <b>đảo trợ động từ</b> lên trước chủ ngữ. Mượn did thì động từ chính về nguyên mẫu.'},
  {sec:3, html:`<div class="gf-cols">
<div class="gf-col ac"><b>Hỏi chủ ngữ: ai gọi?</b><p>📞 <b>Who called</b> you?</p><p>→ <b>Sam</b> called me.</p></div>
<div class="gf-col vio"><b>Hỏi tân ngữ: gọi cho ai?</b><p>📞 <b>Who did you call</b>?</p><p>→ I called <b>Sam</b>.</p></div>
</div>`, cap:'Khi who/what đứng đúng chỗ của chủ ngữ, giữ trật tự câu thường và <b>không dùng did</b>.'},
  {sec:4, html:`<div class="gf-row">
<div class="gf-card good"><span class="gf-ic">👍</span><b>You’re coming, aren’t you?</b><small>khẳng định → đuôi phủ định</small></div>
<div class="gf-card bad"><span class="gf-ic">👎</span><b>She doesn’t eat meat, does she?</b><small>phủ định → đuôi khẳng định</small></div>
<div class="gf-card warn"><span class="gf-ic">🙋</span><b>I’m late, aren’t I?</b><small>I am → aren’t I</small></div>
<div class="gf-card vio"><span class="gf-ic">🚶</span><b>Let’s go, shall we?</b><small>Let’s → shall we</small></div>
</div>`, cap:'Đuôi luôn <b>ngược dấu</b> với câu chính và dùng lại trợ động từ của câu đó.'}
 ],
 ex:[
  {i:'🎸', e:'<b>Do you play</b> any musical instruments?', v:'Bạn có chơi nhạc cụ nào không?'},
  {i:'🍜', e:'<b>What did you have</b> for lunch?', v:'Trưa nay bạn ăn gì?'},
  {i:'🚇', e:'<b>How long does it take</b> to get to the city centre by metro?', v:'Đi tàu điện vào trung tâm mất bao lâu?'},
  {i:'🏆', e:'<b>Who won</b> the match last night?', v:'Tối qua đội nào thắng?', n:'who là chủ ngữ → không dùng did.'},
  {i:'⏳', e:'<b>Who are</b> you <b>waiting for</b>?', v:'Bạn đang đợi ai thế?', n:'Giới từ thường đứng cuối câu hỏi.'},
  {i:'🌤️', e:'It’s a lovely day, <b>isn’t it</b>?', v:'Hôm nay trời đẹp nhỉ?', n:'Câu khẳng định → đuôi phủ định.'},
  {i:'🙏', e:'Sorry, could you explain <b>what “urban sprawl” means</b>?', v:'Xin lỗi, anh có thể giải thích “urban sprawl” nghĩa là gì không?', n:'IELTS Speaking: hỏi lại lịch sự; phần câu hỏi không đảo.'},
  {i:'💻', e:'This essay will examine <b>whether online learning is</b> as effective as classroom teaching.', v:'Bài luận này sẽ xem xét học trực tuyến có hiệu quả bằng học trên lớp hay không.', n:'Câu hỏi Yes/No gián tiếp: whether + trật tự câu thường.'}
 ]
};

GAX.negation={
 fig:[
  {sec:3, html:`<div class="gf-cols">
<div class="gf-col good"><b>👍 Đồng ý với câu khẳng định</b><p>“I’m hungry.”</p><p>→ <b>So am I.</b> / I am, <b>too</b>.</p></div>
<div class="gf-col bad"><b>👎 Đồng ý với câu phủ định</b><p>“I didn’t like the film.”</p><p>→ <b>Neither did I.</b> / I didn’t, <b>either</b>.</p></div>
</div>`, cap:'Trợ động từ lấy theo câu gốc (am → <b>am</b>, didn’t → <b>did</b>). Sau neither, trợ động từ ở dạng khẳng định.'},
  {sec:4, html:`<div class="gf-row">
<div class="gf-card bad"><span class="gf-ic">❌</span><b>I don’t have nothing to do.</b><small>hai từ phủ định</small></div>
<div class="gf-card good"><span class="gf-ic">✅</span><b>I don’t have anything to do.</b><small>not + any-</small></div>
<div class="gf-card good"><span class="gf-ic">✅</span><b>I have nothing to do.</b><small>chỉ dùng nothing</small></div>
</div>`, cap:'Tiếng Anh chuẩn: mỗi mệnh đề chỉ <b>một</b> từ phủ định.'}
 ],
 ex:[
  {i:'☕', e:'My dad <b>doesn’t drink</b> coffee after lunch.', v:'Bố tôi không uống cà phê sau bữa trưa.', n:'Sau doesn’t, động từ về nguyên mẫu.'},
  {i:'🛵', e:'“Can you ride a motorbike?” “No, I <b>can’t</b>.”', v:'“Bạn biết đi xe máy không?” “Không, mình không biết.”'},
  {i:'🍕', e:'“I’m starving.” “<b>So am I</b>.”', v:'“Tớ đói lả rồi.” “Tớ cũng vậy.”', n:'Câu gốc dùng be → So am I.'},
  {i:'😴', e:'“I didn’t sleep well last night.” “<b>Neither did I</b>.”', v:'“Đêm qua tớ ngủ không ngon.” “Tớ cũng thế.”', n:'Đồng ý với câu phủ định → Neither + trợ ĐT khẳng định.'},
  {i:'🔇', e:'The line was bad, and I could <b>hardly</b> hear her.', v:'Đường dây kém quá, tôi gần như không nghe được cô ấy nói gì.', n:'hardly đã mang nghĩa phủ định → không thêm not.'},
  {i:'🚗', e:'I <b>don’t</b> know <b>anything</b> about cars.', v:'Tôi chẳng biết gì về xe hơi.', n:'= I know nothing about cars. Không nói don’t … nothing.'},
  {i:'✉️', e:'These days, people <b>rarely</b> write letters by hand.', v:'Ngày nay người ta hiếm khi viết thư tay.'},
  {i:'🏫', e:'I <b>don’t think</b> technology will ever fully replace teachers.', v:'Tôi không nghĩ công nghệ sẽ thay thế hoàn toàn giáo viên.', n:'IELTS Part 3: đặt phủ định ở think để phản bác nhẹ nhàng.'}
 ]
};

GAX.passive={
 fig:[
  {sec:0, html:`<div class="gf-flow">
<div class="gf-step vio">① Chủ động: Workers <b>built</b> the bridge in 1990.</div>
<div class="gf-down">↓</div>
<div class="gf-step ac">② Tân ngữ lên làm chủ ngữ: <b>The bridge</b> …</div>
<div class="gf-down">↓</div>
<div class="gf-step warn">③ be (đúng thì) + V3: The bridge <b>was built</b> in 1990.</div>
<div class="gf-down">↓</div>
<div class="gf-step good">④ by workers? Không quan trọng thì <b>bỏ</b>.</div>
</div>`, cap:'Từ chủ động sang bị động: tân ngữ lên đầu câu, động từ thành <b>be + V3</b>, người làm thường được bỏ đi.'},
  {sec:3, html:`<div class="gf-flow">
<div class="gf-step vio">People believe that the house is 300 years old.</div>
<div class="gf-down">↓</div>
<div class="gf-step ac"><b>It is believed that</b> the house is 300 years old.</div>
<div class="gf-down">↓</div>
<div class="gf-step good">The house <b>is believed to be</b> 300 years old.</div>
</div>`, cap:'Hai cách bị động tường thuật. Nếu việc xảy ra trước lúc “tin, nói” thì dùng <b>to have V3</b>.'},
  {sec:4, html:`<div class="gf-row">
<div class="gf-card good"><span class="gf-ic">🌱</span><b>are harvested</b><small>thu hoạch</small></div><span class="gf-arrow">→</span>
<div class="gf-card warn"><span class="gf-ic">☀️</span><b>are dried</b><small>phơi khô</small></div><span class="gf-arrow">→</span>
<div class="gf-card bad"><span class="gf-ic">🔥</span><b>are roasted</b><small>rang</small></div><span class="gf-arrow">→</span>
<div class="gf-card vio"><span class="gf-ic">⚙️</span><b>are ground</b><small>xay</small></div>
</div>`, cap:'IELTS Task 1 (quy trình làm cà phê): mỗi bước dùng <b>bị động hiện tại đơn</b>, nối bằng first, then, after which.'}
 ],
 ex:[
  {i:'📦', e:'Your parcel <b>was delivered</b> this morning.', v:'Bưu kiện của bạn đã được giao sáng nay.'},
  {i:'🏠', e:'Our house <b>is being painted</b>, so we’re staying with my aunt.', v:'Nhà tôi đang được sơn lại, nên cả nhà ở nhờ nhà dì.', n:'Tiếp diễn: be + being + V3.'},
  {i:'🧳', e:'All bags <b>must be left</b> at the entrance.', v:'Mọi túi xách phải để lại ở lối vào.', n:'Modal + be + V3.'},
  {i:'🎓', e:'She <b>was offered</b> a place at three universities.', v:'Cô ấy được ba trường đại học mời nhập học.', n:'Động từ hai tân ngữ: lấy người làm chủ ngữ tự nhiên hơn.'},
  {i:'🌧️', e:'We <b>got caught</b> in the rain on the way home.', v:'Trên đường về chúng tôi bị mắc mưa.', n:'get + V3: thân mật, thường cho chuyện không mong muốn.'},
  {i:'🏰', e:'The castle <b>is said to be</b> haunted.', v:'Người ta đồn lâu đài đó có ma.'},
  {i:'♻️', e:'Once the bottles <b>have been collected</b>, they <b>are sorted</b> and cleaned.', v:'Sau khi chai được thu gom, chúng được phân loại và làm sạch.', n:'IELTS Task 1 quy trình: bị động + từ nối thứ tự.'},
  {i:'🏃', e:'<b>It is widely believed that</b> regular exercise improves mental health.', v:'Nhiều người tin rằng tập thể dục đều đặn giúp cải thiện sức khoẻ tinh thần.', n:'Task 2: giúp câu văn khách quan.'}
 ]
};

GAX.conditionals={
 fig:[
  {sec:1, html:`<div class="gf-cols">
<div class="gf-col good"><b>Loại 0 · sự thật</b><p>🧊 If you <b>heat</b> ice, it <b>melts</b>.</p><p><span class="mini">if + hiện tại, hiện tại · luôn đúng</span></p></div>
<div class="gf-col ac"><b>Loại 1 · có thể xảy ra</b><p>☔ If it <b>rains</b>, we<b>’ll stay</b> home.</p><p><span class="mini">if + hiện tại, will + V · tương lai thật</span></p></div>
<div class="gf-col warn"><b>Loại 2 · giả định hiện tại</b><p>💭 If I <b>had</b> wings, I <b>would fly</b>.</p><p><span class="mini">if + quá khứ, would + V · không có thật</span></p></div>
<div class="gf-col bad"><b>Loại 3 · giả định quá khứ</b><p>⏪ If she <b>had studied</b>, she <b>would have passed</b>.</p><p><span class="mini">if + had V3, would have V3 · đã không xảy ra</span></p></div>
</div>`, cap:'Từ loại 0 đến loại 3: càng xa thực tế, động từ càng <b>lùi về quá khứ</b>.'},
  {sec:2, tl:{now:.7, items:[
    {p:.25,t:'If I had taken that job…',c:'bad'},
    {a:.25,b:.7,s:'d',arr:1,t:'…I would be rich now.',c:'warn'}],
    marks:[{p:.25,t:'5 năm trước'}]},
   cap:'Câu hỗn hợp: giả định <b>trái với quá khứ</b> (đã không nhận việc) dẫn tới kết quả <b>trái với hiện tại</b> (bây giờ không giàu). Đường chấm = không có thật.'},
  {sec:3, html:`<div class="gf-cols">
<div class="gf-col good"><b>☂️ in case it rains</b><p>Mang ô <b>ngay bây giờ</b>, mưa hay không cũng mang.</p></div>
<div class="gf-col warn"><b>🌧️ if it rains</b><p><b>Chỉ khi</b> trời mưa mới mang ô.</p></div>
</div>`, cap:'<b>in case</b> = làm trước để phòng; <b>if</b> = chỉ làm khi điều kiện xảy ra.'}
 ],
 ex:[
  {i:'🧈', e:'If you <b>leave</b> butter in the sun, it <b>melts</b>.', v:'Để bơ ngoài nắng thì nó chảy.', n:'Loại 0: quy luật luôn đúng.'},
  {i:'🚌', e:'If we <b>leave</b> now, we<b>’ll catch</b> the last bus.', v:'Nếu đi ngay bây giờ thì mình sẽ kịp chuyến xe buýt cuối.'},
  {i:'🏝️', e:'If I <b>had</b> a month off, I<b>’d travel</b> around the country by motorbike.', v:'Nếu được nghỉ một tháng, tôi sẽ đi xe máy vòng quanh đất nước.', n:'Loại 2: giả định không có thật ở hiện tại.'},
  {i:'⏰', e:'If I <b>had set</b> an alarm, I <b>wouldn’t have missed</b> the flight.', v:'Nếu tôi đặt báo thức thì đã không lỡ chuyến bay.', n:'Loại 3: chuyện đã qua, không thể đổi.'},
  {i:'🧥', e:'Take a jacket <b>in case</b> it gets cold in the evening.', v:'Mang theo áo khoác phòng khi tối trời trở lạnh.'},
  {i:'🍰', e:'I wish I <b>hadn’t eaten</b> so much. I feel terrible.', v:'Ước gì tôi đừng ăn nhiều như vậy. Giờ khó chịu quá.', n:'Ước về quá khứ: wish + quá khứ hoàn thành.'},
  {i:'📧', e:'<b>Should you have</b> any questions, please do not hesitate to contact me.', v:'Nếu có thắc mắc gì, xin đừng ngần ngại liên hệ với tôi.', n:'Đảo ngữ loại 1, rất hay dùng trong thư trang trọng.'},
  {i:'🚲', e:'If cities <b>invested</b> more in cycle lanes, fewer people <b>would drive</b> to work.', v:'Nếu các thành phố đầu tư thêm cho làn xe đạp, sẽ ít người lái ô tô đi làm hơn.', n:'IELTS Task 2: loại 2 để nêu giả định thuyết phục.'}
 ]
};

GAX.reported={
 fig:[
  {sec:0, tl:{now:.8, nowT:'Lúc kể lại', items:[
    {p:.3,t:'Lan: “I am tired.”',c:'vio'},
    {p:.8,t:'Lan said she was tired.',c:'ac'}],
    marks:[{p:.3,t:'Hôm qua'}]},
   cap:'Lời nói xảy ra trong quá khứ; lúc kể lại thì thời điểm đó đã qua, nên động từ <b>lùi một thì</b> (am → was) và đại từ đổi theo người kể (I → she).'},
  {sec:2, html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🔙</span><b>am / is → was</b><small>lùi một thì</small></div>
<div class="gf-card ac"><span class="gf-ic">🔮</span><b>will → would</b><small>can → could</small></div>
<div class="gf-card vio"><span class="gf-ic">📅</span><b>today → that day</b><small>tomorrow → the next day</small></div>
<div class="gf-card vio"><span class="gf-ic">📍</span><b>here → there</b><small>this → that</small></div>
</div>`, cap:'Khi kể lại, mọi thứ “lùi một bước”: thì của động từ, từ chỉ thời gian và nơi chốn.'},
  {sec:3, html:`<div class="gf-cols">
<div class="gf-col ac"><b>Câu hỏi</b><p>“Where do you work?”</p><p>→ He asked me <b>where I worked</b>.</p><p><span class="mini">không đảo, bỏ do, lùi thì</span></p></div>
<div class="gf-col warn"><b>Mệnh lệnh</b><p>“Don’t be late!”</p><p>→ She told us <b>not to be</b> late.</p><p><span class="mini">tell / ask + người + (not) to V</span></p></div>
</div>`, cap:'Câu hỏi tường thuật giữ <b>trật tự câu khẳng định</b>; mệnh lệnh chuyển thành <b>(not) to V</b>.'}
 ],
 ex:[
  {i:'😴', e:'She said she <b>was</b> too tired to go out.', v:'Cô ấy nói mình mệt quá, không đi chơi nổi.'},
  {i:'📞', e:'He said he <b>would call</b> me back <b>the next day</b>.', v:'Anh ấy nói hôm sau sẽ gọi lại cho tôi.', n:'will → would; tomorrow → the next day.'},
  {i:'🏨', e:'The receptionist asked me <b>where I lived</b>.', v:'Lễ tân hỏi tôi sống ở đâu.', n:'Câu hỏi tường thuật: không đảo, không do.'},
  {i:'🍽️', e:'The waiter asked <b>if we were</b> ready to order.', v:'Người phục vụ hỏi chúng tôi đã sẵn sàng gọi món chưa.', n:'Câu hỏi Yes/No → if/whether.'},
  {i:'🤫', e:'The librarian <b>told us not to talk</b> so loudly.', v:'Cô thủ thư nhắc chúng tôi đừng nói to như vậy.', n:'Mệnh lệnh phủ định: tell + người + not to V.'},
  {i:'📰', e:'My teacher <b>advised me to read</b> English news every day.', v:'Thầy khuyên tôi đọc tin tức tiếng Anh mỗi ngày.'},
  {i:'🎌', e:'My best friend <b>told me that</b> she <b>had</b> just <b>got</b> a job in Japan.', v:'Bạn thân kể với tôi là cô ấy vừa nhận được việc ở Nhật.', n:'IELTS Part 2 kể chuyện: “I’ve just got…” → had just got.'},
  {i:'📺', e:'Health experts <b>warn that</b> too much screen time <b>can affect</b> children’s sleep.', v:'Các chuyên gia y tế cảnh báo dùng màn hình quá nhiều có thể ảnh hưởng đến giấc ngủ của trẻ.', n:'Task 2: động từ tường thuật ở hiện tại nên không lùi thì.'}
 ]
};

/* ex_D.js */
/* ===== Ngữ pháp A–Z · Nhóm D · hình minh họa + ví dụ ===== */
GAX.sentences={
 fig:[
  {sec:2, html:`<div class="gf-cols">
<div class="gf-col ac"><b>🧱 Câu đơn</b><p><span class="gf-pill ac">mệnh đề độc lập</span></p><p>Online learning is flexible.</p></div>
<div class="gf-col vio"><b>🧱🔗🧱 Câu ghép</b><p><span class="gf-pill vio">mệnh đề 1</span><span class="gf-pill warn">, but</span><span class="gf-pill vio">mệnh đề 2</span></p><p>It is flexible<b>, but</b> it requires discipline.</p><p><span class="mini">FANBOYS: for, and, nor, but, or, yet, so</span></p></div>
<div class="gf-col good"><b>🏠 Câu phức</b><p><span class="gf-pill warn">Although</span><span class="gf-pill good">mệnh đề phụ</span>,<span class="gf-pill ac">mệnh đề chính</span></p><p><b>Although</b> it is flexible, it requires discipline.</p></div>
</div>`, cap:'Ba loại câu như ba cách xếp khối: <b>một khối</b>, <b>hai khối ngang hàng</b> nối bằng liên từ, hoặc <b>khối phụ</b> bám vào khối chính.'},
  {sec:3, html:`<div class="gf-flow">
<div class="gf-step bad">❌ Many students work part-time<b>,</b> they need money. <span class="mini">(dấu phẩy không nối được hai mệnh đề)</span></div>
<div class="gf-down">↓</div>
<div class="gf-step good">✅ …part-time<b>.</b> They need money.<br>✅ …part-time<b>;</b> they need money.<br>✅ …part-time <b>because</b> they need money.</div>
</div>`, cap:'Sửa câu chạy: thay dấu phẩy bằng <b>dấu chấm</b>, <b>dấu chấm phẩy</b> hoặc thêm <b>từ nối</b>.'}
 ],
 ex:[
  {i:'📈', e:'The number of tourists <b>rose</b> steadily over the period.', v:'Số lượng du khách tăng đều trong suốt giai đoạn.', n:'S + V: rise là nội động từ, không có tân ngữ (khác raise).'},
  {i:'🧣', e:'My grandmother <b>gave me</b> a woollen scarf.', v:'Bà tặng tôi một chiếc khăn len.', n:'S + V + O + O: người nhận đứng trước vật.'},
  {i:'😊', e:'The good news <b>made everyone happy</b>.', v:'Tin tốt khiến ai cũng vui.', n:'S + V + O + C: happy bổ nghĩa cho everyone.'},
  {i:'☕', e:'I was tired<b>, so</b> I made another coffee.', v:'Tôi mệt nên pha thêm một cốc cà phê.'},
  {i:'🏙️', e:'Hanoi is crowded<b>;</b> Da Lat is much quieter.', v:'Hà Nội đông đúc; Đà Lạt yên tĩnh hơn nhiều.', n:'Dấu chấm phẩy nối hai mệnh đề độc lập, thay cho dấu phẩy.'},
  {i:'🏠', e:'<b>Because</b> rents are high<b>,</b> many young people still live with their parents.', v:'Vì tiền thuê nhà cao, nhiều người trẻ vẫn sống cùng bố mẹ.', n:'Mệnh đề phụ đứng đầu → đặt phẩy trước mệnh đề chính.'},
  {i:'🚲', e:'Cycling to work <b>saves</b> money, <b>reduces</b> stress and <b>keeps</b> you fit.', v:'Đạp xe đi làm giúp tiết kiệm tiền, giảm căng thẳng và giữ dáng.'},
  {i:'💻', e:'Online learning is <b>not only cheaper but also more flexible</b> than classroom study.', v:'Học trực tuyến không chỉ rẻ hơn mà còn linh hoạt hơn học trên lớp.', n:'Hai vế song song: cùng là tính từ so sánh.'}
 ]
};

GAX.relative={
 fig:[
  {sec:0, html:`<div class="gf-flow">
<div class="gf-step">👨 The man is my uncle. <span class="gf-pill ac">+</span> 🏡 <b>He</b> lives next door.</div>
<div class="gf-down">↓</div>
<div class="gf-step vio"><b>He</b> → <b>who</b> <span class="mini">(người, làm chủ ngữ)</span>, đặt ngay sau <b>the man</b></div>
<div class="gf-down">↓</div>
<div class="gf-step good">✅ The man <b>who lives next door</b> is my uncle.</div>
</div>`, cap:'Mệnh đề quan hệ nối hai câu: đại từ quan hệ <b>thay</b> cho danh từ lặp lại, không thêm he/it.'},
  {sec:1, html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🙋</span><b>who</b><small>người</small></div>
<div class="gf-card vio"><span class="gf-ic">📦</span><b>which</b><small>vật, sự việc</small></div>
<div class="gf-card warn"><span class="gf-ic">🔁</span><b>that</b><small>người/vật, không phẩy</small></div>
<div class="gf-card good"><span class="gf-ic">🔑</span><b>whose</b><small>của ai / của cái gì</small></div>
<div class="gf-card ac"><span class="gf-ic">📍</span><b>where</b><small>nơi chốn = in which</small></div>
<div class="gf-card vio"><span class="gf-ic">⏰</span><b>when</b><small>thời gian</small></div>
</div>`, cap:'Chọn đại từ theo <b>loại danh từ</b> đứng trước và <b>vai trò</b> của nó trong mệnh đề.'},
  {sec:2, html:`<div class="gf-cols">
<div class="gf-col ac"><b>Xác định · không phẩy</b><p>🎓 Students <b>who live on campus</b> pay less.</p><p>✓ dùng được <b>that</b></p><p>Bỏ đi → mất nghĩa <span class="mini">(sinh viên nào?)</span></p></div>
<div class="gf-col vio"><b>Không xác định · có phẩy</b><p>👩 My sister<b>, who lives in Hue,</b> is a nurse.</p><p>✗ không dùng <b>that</b></p><p>Bỏ đi → câu vẫn đủ nghĩa</p></div>
</div>`, cap:'Dấu phẩy quyết định: <b>không phẩy</b> = chỉ rõ ai/cái nào; <b>có phẩy</b> = thêm thông tin phụ.'}
 ],
 ex:[
  {i:'📐', e:'The teacher <b>who taught me maths</b> has just retired.', v:'Thầy dạy toán của tôi vừa nghỉ hưu.'},
  {i:'📱', e:'The phone <b>(that) I bought last week</b> has already stopped working.', v:'Chiếc điện thoại tôi mua tuần trước đã hỏng rồi.', n:'that là tân ngữ của bought → bỏ được.'},
  {i:'🌊', e:'We stayed with a family <b>whose house</b> overlooked the sea.', v:'Chúng tôi ở nhờ một gia đình có ngôi nhà nhìn ra biển.', n:'whose + danh từ: chỉ sở hữu.'},
  {i:'🏡', e:'This is the village <b>where</b> my father grew up.', v:'Đây là ngôi làng nơi bố tôi lớn lên.', n:'grew up không cần tân ngữ → where (= in which).'},
  {i:'🌾', e:'People <b>who grow up in the countryside</b> often feel closer to nature.', v:'Những người lớn lên ở nông thôn thường gắn bó với thiên nhiên hơn.', n:'Xác định nhóm người nào → không phẩy. Hợp Speaking Part 3.'},
  {i:'🏊', e:'My grandfather<b>, who is 85,</b> still goes swimming every morning.', v:'Ông tôi năm nay 85 tuổi mà vẫn đi bơi mỗi sáng.'},
  {i:'🎓', e:'Scholarships should go to students <b>for whom</b> tuition fees are a real burden.', v:'Học bổng nên dành cho những sinh viên coi học phí là gánh nặng thực sự.', n:'Giới từ + whom: trang trọng, hợp Task 2.'},
  {i:'📵', e:'Many teenagers spend hours on social media<b>, which can affect their sleep</b>.', v:'Nhiều thiếu niên dành hàng giờ cho mạng xã hội, điều này có thể ảnh hưởng đến giấc ngủ.', n:', which chỉ cả mệnh đề trước; động từ chia số ít.'}
 ]
};

GAX.reducedrel={
 fig:[
  {sec:1, html:`<div class="gf-cols">
<div class="gf-col ac"><b>Chủ động → V-ing</b><p>the girl <s>who is</s> sitting by the window</p><p>→ the girl <b>sitting</b> by the window</p></div>
<div class="gf-col vio"><b>Bị động → V3</b><p>the bridge <s>which was</s> built in 1990</p><p>→ the bridge <b>built</b> in 1990</p></div>
<div class="gf-col warn"><b>first / last / only → to V</b><p>the last guest <s>who left</s></p><p>→ the last guest <b>to leave</b></p></div>
</div>`, cap:'Rút gọn = bỏ đại từ quan hệ <b>và cả be</b>; sau first/last/only thì đổi thành <b>to V</b>.'},
  {sec:2, html:`<div class="gf-flow">
<div class="gf-step">❓ Danh từ đứng trước <b>tự làm</b> hay <b>bị làm</b>?</div>
<div class="gf-down">↓</div>
<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🙋</span><b>Tự làm → V-ing</b><small>people <i>using</i> buses</small></div>
<div class="gf-card vio"><span class="gf-ic">📦</span><b>Bị làm → V3</b><small>waste <i>sent</i> to landfill</small></div>
</div>
</div>`, cap:'Một câu hỏi duy nhất để chọn <b>V-ing</b> hay <b>V3</b>.'}
 ],
 ex:[
  {i:'🪑', e:'The girl <b>sitting</b> next to me kept checking her phone.', v:'Cô gái ngồi cạnh tôi cứ liên tục xem điện thoại.', n:'= who was sitting → chủ động → V-ing.'},
  {i:'🏙️', e:'People <b>living</b> in big cities tend to have less free time.', v:'Người sống ở thành phố lớn thường ít thời gian rảnh hơn.'},
  {i:'🥬', e:'Most of the vegetables <b>sold</b> at this market are grown locally.', v:'Phần lớn rau bán ở chợ này được trồng tại địa phương.', n:'Rau được bán → bị động → V3.'},
  {i:'🍰', e:'Is there any cake <b>left</b>?', v:'Còn chút bánh nào không?', n:'= cake that is left → V3.'},
  {i:'🥇', e:'She was the first person in her family <b>to go</b> to university.', v:'Cô ấy là người đầu tiên trong nhà vào đại học.', n:'Sau the first / last / only → to V.'},
  {i:'🐕', e:'Max<b>, my neighbour’s dog,</b> barks every time the postman comes.', v:'Max, con chó nhà hàng xóm, sủa mỗi khi người đưa thư đến.', n:'Cụm đồng vị (= which is my neighbour’s dog), phẩy hai đầu.'},
  {i:'📊', e:'The graph shows the number of people <b>using</b> public libraries in three countries.', v:'Biểu đồ thể hiện số người sử dụng thư viện công cộng ở ba quốc gia.'},
  {i:'🚢', e:'Food <b>imported</b> from abroad often travels thousands of kilometres before it reaches consumers.', v:'Thực phẩm nhập khẩu thường đi hàng nghìn ki-lô-mét trước khi đến tay người tiêu dùng.', n:'= food which is imported → V3. Hợp Task 2 chủ đề môi trường.'}
 ]
};

GAX.nounclause={
 fig:[
  {sec:2, html:`<div class="gf-cols">
<div class="gf-col ac"><b>Chủ ngữ</b><p><span class="gf-pill ac">What he said</span> surprised everyone.</p></div>
<div class="gf-col vio"><b>Tân ngữ</b><p>I believe <span class="gf-pill vio">that education is a right</span>.</p></div>
<div class="gf-col warn"><b>Bổ ngữ · sau giới từ</b><p>The problem is <span class="gf-pill warn">that we lack staff</span>.</p><p>It depends on <span class="gf-pill warn">whether we have time</span>.</p></div>
</div>`, cap:'Cả mệnh đề đứng vào <b>ô của một danh từ</b>: chủ ngữ, tân ngữ hoặc bổ ngữ.'},
  {sec:3, html:`<div class="gf-flow">
<div class="gf-step vio">❓ Câu hỏi: Where <b>does he live</b>?</div>
<div class="gf-down">↓</div>
<div class="gf-step warn">✂️ Bỏ <b>does</b>, đưa chủ ngữ lên trước động từ, chia lại <b>lives</b></div>
<div class="gf-down">↓</div>
<div class="gf-step good">💬 I don’t know where <b>he lives</b>.</div>
</div>`, cap:'Câu hỏi lồng vào câu thì trở về <b>trật tự câu khẳng định</b>.'}
 ],
 ex:[
  {i:'🚉', e:'Could you tell me <b>where the station is</b>?', v:'Bạn chỉ giúp tôi nhà ga ở đâu được không?', n:'Câu hỏi lồng: is đứng sau chủ ngữ.'},
  {i:'🎂', e:'I can’t remember <b>what she wanted</b> for her birthday.', v:'Tôi không nhớ cô ấy muốn gì cho sinh nhật.'},
  {i:'🥗', e:'<b>What you eat</b> affects <b>how you feel</b>.', v:'Bạn ăn gì sẽ ảnh hưởng đến cảm giác của bạn.', n:'Một mệnh đề làm chủ ngữ, một mệnh đề làm tân ngữ.'},
  {i:'🚆', e:'We haven’t decided <b>whether to go</b> by train or by bus.', v:'Chúng tôi chưa quyết định nên đi tàu hay xe buýt.', n:'Trước to V chỉ dùng whether, không dùng if.'},
  {i:'📚', e:'I believe <b>that every child deserves a good education</b>.', v:'Tôi tin rằng đứa trẻ nào cũng xứng đáng được học hành tử tế.'},
  {i:'🚌', e:'The main problem is <b>that buses in my city rarely run on time</b>.', v:'Vấn đề chính là xe buýt ở thành phố tôi hiếm khi chạy đúng giờ.', n:'Mệnh đề that làm bổ ngữ sau be. Hợp Speaking Part 3.'},
  {i:'📱', e:'<b>It</b> worries many parents <b>that their children spend so much time online</b>.', v:'Nhiều phụ huynh lo vì con cái dành quá nhiều thời gian trên mạng.', n:'It giả làm chủ ngữ, mệnh đề that dời ra cuối cho tự nhiên.'},
  {i:'🤝', e:'The success of the scheme depends on <b>whether local people support it</b>.', v:'Dự án thành công hay không phụ thuộc vào việc người dân địa phương có ủng hộ hay không.', n:'Sau giới từ (on) dùng whether, không dùng if.'}
 ]
};

GAX.adverbial={
 fig:[
  {sec:1, html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">⏰</span><b>Thời gian</b><small>when, while + S V<br>during + N</small></div>
<div class="gf-card vio"><span class="gf-ic">💡</span><b>Lý do</b><small>because + S V<br>because of + N</small></div>
<div class="gf-card warn"><span class="gf-ic">⚖️</span><b>Nhượng bộ</b><small>although + S V<br>despite + N</small></div>
<div class="gf-card good"><span class="gf-ic">🎯</span><b>Mục đích</b><small>so that + S V<br>in order to + V</small></div>
<div class="gf-card bad"><span class="gf-ic">🔀</span><b>Tương phản</b><small>whereas + S V<br>unlike + N</small></div>
</div>`, cap:'Mỗi ý nghĩa có một cặp: <b>liên từ + mệnh đề</b> và <b>giới từ + danh từ</b>.'},
  {sec:5, html:`<div class="gf-cols">
<div class="gf-col bad"><b>✗ Hai từ nối</b><p><b>Although</b> it was expensive, <s>but</s> we bought it.</p><p><b>Because</b> traffic is heavy, <s>so</s> I leave early.</p></div>
<div class="gf-col good"><b>✓ Một từ nối</b><p><b>Although</b> it was expensive, we bought it.</p><p>Traffic is heavy, <b>so</b> I leave early.</p></div>
</div>`, cap:'"Mặc dù… nhưng", "Vì… nên" của tiếng Việt: sang tiếng Anh chỉ giữ <b>một</b> từ nối.'}
 ],
 ex:[
  {i:'📲', e:'I’ll text you <b>as soon as I arrive</b>.', v:'Tới nơi là mình nhắn cho bạn ngay.', n:'Mệnh đề thời gian: hiện tại đơn, không dùng will.'},
  {i:'🍳', e:'He was cooking dinner <b>while</b> his wife was putting the kids to bed.', v:'Anh ấy nấu bữa tối trong lúc vợ cho các con đi ngủ.'},
  {i:'☔', e:'<b>Despite the rain</b>, thousands of fans turned up.', v:'Dù trời mưa, hàng nghìn người hâm mộ vẫn đến.', n:'despite + danh từ, không đi với mệnh đề.'},
  {i:'🚌', e:'<b>Because</b> the bus was late, I missed the first lesson.', v:'Vì xe buýt đến muộn, tôi lỡ tiết học đầu.'},
  {i:'😴', e:'The film was <b>so boring that</b> I fell asleep halfway through.', v:'Bộ phim chán đến mức tôi ngủ gật giữa chừng.'},
  {i:'🏙️', e:'Many people move to cities <b>so that</b> they <b>can</b> find better jobs.', v:'Nhiều người chuyển lên thành phố để có thể tìm việc tốt hơn.', n:'so that + can/could: chỉ mục đích. Hợp Speaking Part 3.'},
  {i:'🏖️', e:'<b>Although</b> tourism creates jobs, it can also damage the local environment.', v:'Dù du lịch tạo ra việc làm, nó cũng có thể gây hại cho môi trường địa phương.', n:'Công nhận ý đối lập rồi nêu quan điểm: mẫu hay cho Task 2.'},
  {i:'📊', e:'Spending on food fell slightly<b>, whereas</b> spending on leisure rose considerably.', v:'Chi tiêu cho thực phẩm giảm nhẹ, trong khi chi tiêu cho giải trí tăng đáng kể.', n:'Task 1: whereas so sánh hai xu hướng trái chiều.'}
 ]
};

GAX.participle={
 fig:[
  {sec:0, html:`<div class="gf-flow">
<div class="gf-step"><b>When she opened</b> the door, <b>she</b> saw a huge box.</div>
<div class="gf-down">↓</div>
<div class="gf-step warn">Hai vế cùng chủ ngữ <b>she</b> → bỏ <b>When she</b>, đổi động từ thành <b>V-ing</b></div>
<div class="gf-down">↓</div>
<div class="gf-step good">✅ <b>Opening the door</b>, she saw a huge box.</div>
</div>`, cap:'Cụm phân từ chỉ rút gọn được khi <b>hai vế cùng một chủ ngữ</b>.'},
  {sec:1, tl:{now:false, items:[
    {p:.28,t:'① finished the report',c:'vio'},
    {p:.72,t:'② sent it to her boss',c:'ac'}],
   marks:[{p:.28,t:'Having finished'},{p:.72,t:'she sent'}]},
   cap:'<b>Having finished</b> the report, she sent it: <b>Having + V3</b> cho biết việc ① xong <b>trước</b> rồi mới đến việc ②.'},
  {sec:3, html:`<div class="gf-cols">
<div class="gf-col bad"><b>✗ Chủ ngữ treo</b><p>🌧️ Walking to school, <b>the rain</b> started.</p><p><span class="mini">(cơn mưa đi bộ đến trường?)</span></p></div>
<div class="gf-col good"><b>✓ Đúng</b><p>Walking to school, <b>I</b> got caught in the rain.</p><p><b>As I was walking</b> to school, it started to rain.</p></div>
</div>`, cap:'Người làm hành động trong cụm phân từ phải là <b>chủ ngữ ngay sau dấu phẩy</b>.'}
 ],
 ex:[
  {i:'🎧', e:'<b>Listening</b> to music, she cleaned the whole flat.', v:'Vừa nghe nhạc, cô ấy vừa dọn sạch cả căn hộ.', n:'V-ing: hai việc cùng lúc, cùng chủ ngữ.'},
  {i:'🤒', e:'<b>Feeling</b> unwell, he left work early.', v:'Thấy không khỏe, anh ấy về sớm.', n:'= Because he felt unwell.'},
  {i:'✈️', e:'<b>Having lived</b> abroad for two years, I find it easier to talk to strangers.', v:'Sau hai năm sống ở nước ngoài, tôi thấy bắt chuyện với người lạ dễ hơn.', n:'Having + V3: việc xảy ra trước. Hợp Speaking.'},
  {i:'📖', e:'<b>Written</b> in simple English, the book is ideal for beginners.', v:'Được viết bằng tiếng Anh đơn giản, cuốn sách rất hợp với người mới học.'},
  {i:'🤷', e:'<b>Not knowing</b> anyone at the party, she stayed close to her sister.', v:'Không quen ai ở bữa tiệc, cô ấy cứ đứng cạnh chị gái.', n:'Phủ định: Not đặt trước V-ing.'},
  {i:'🌊', e:'Heavy rain flooded the main road, <b>causing</b> long delays.', v:'Mưa lớn làm ngập đường chính, gây ùn tắc kéo dài.'},
  {i:'📈', e:'Sales rose steadily throughout the decade, <b>reaching</b> a peak in the final year.', v:'Doanh số tăng đều suốt thập kỷ, đạt đỉnh vào năm cuối.', n:'Mẫu Task 1 quen thuộc: ", reaching a peak…".'},
  {i:'🏗️', e:'More and more people are moving to cities, <b>putting</b> pressure on housing and transport.', v:'Ngày càng nhiều người đổ về thành phố, gây áp lực lên nhà ở và giao thông.'}
 ]
};

GAX.inversion={
 fig:[
  {sec:0, html:`<div class="gf-flow">
<div class="gf-step">I <b>have</b> never seen such a sunset.</div>
<div class="gf-down">↓</div>
<div class="gf-step warn">Đưa <b>Never</b> lên đầu → đảo <b>have</b> lên trước <b>I</b> (như câu hỏi)</div>
<div class="gf-down">↓</div>
<div class="gf-step good">🌅 <b>Never have I</b> seen such a sunset.</div>
</div>`, cap:'Từ phủ định/hạn chế đứng đầu câu kéo <b>trợ động từ</b> lên trước chủ ngữ.'},
  {sec:1, html:`<div class="gf-cols">
<div class="gf-col ac"><b>Có trợ động từ → đảo nó</b><p>Never <b>have I</b> seen…</p><p>Rarely <b>can we</b> afford…</p></div>
<div class="gf-col vio"><b>Không có → mượn do/does/did</b><p>Rarely <b>do we</b> get the chance.</p><p>Not only <b>did she</b> pass…</p></div>
</div>`, cap:'Thì đơn không có trợ động từ thì mượn <b>do / does / did</b>, động từ chính về nguyên mẫu.'},
  {sec:2, html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">⚡</span><b>No sooner had… than</b><small>vừa… thì</small></div>
<div class="gf-card vio"><span class="gf-ic">⏱️</span><b>Hardly had… when</b><small>vừa… thì</small></div>
<div class="gf-card warn"><span class="gf-ic">🔓</span><b>Only after… did I…</b><small>đảo ở mệnh đề chính</small></div>
</div>`, cap:'Nhớ theo cặp: <b>No sooner → than</b>, <b>Hardly → when</b>; với Only after / Not until, phần đảo nằm ở <b>mệnh đề chính</b>.'}
 ],
 ex:[
  {i:'☕', e:'<b>Never have I</b> tasted such good coffee.', v:'Chưa bao giờ tôi được uống cà phê ngon đến thế.'},
  {i:'🎬', e:'<b>Rarely do</b> we go to the cinema these days.', v:'Dạo này chúng tôi hiếm khi đi xem phim.', n:'Hiện tại đơn không có trợ động từ → mượn do.'},
  {i:'📚', e:'<b>Not only does</b> reading improve vocabulary, but it <b>also</b> helps children concentrate.', v:'Đọc sách không chỉ giúp tăng vốn từ mà còn giúp trẻ tập trung.', n:'Một câu đảo ngữ đúng chỗ trong Task 2 là đủ.'},
  {i:'🚿', e:'<b>Hardly had</b> I got into the shower <b>when</b> the doorbell rang.', v:'Tôi vừa bước vào phòng tắm thì chuông cửa reo.'},
  {i:'🔑', e:'<b>Only when</b> I got home <b>did I realise</b> I had lost my keys.', v:'Mãi đến khi về nhà tôi mới nhận ra mình đã làm mất chìa khóa.', n:'Đảo ở mệnh đề chính, không đảo "I got".'},
  {i:'🏫', e:'<b>Only by</b> investing in teachers <b>can schools</b> raise standards.', v:'Chỉ có đầu tư vào giáo viên thì trường học mới nâng được chất lượng.', n:'Only by + V-ing, rồi đảo ở mệnh đề chính.'},
  {i:'🌱', e:'<b>Little did</b> she <b>know</b> that her life was about to change.', v:'Cô ấy nào hay biết cuộc đời mình sắp sang trang.'},
  {i:'✉️', e:'<b>Should</b> you need any further information, please do not hesitate to contact me.', v:'Nếu cần thêm thông tin, xin đừng ngần ngại liên hệ với tôi.', n:'= If you should need…: câu kết thư trang trọng (IELTS General).'}
 ]
};

GAX.cleft={
 fig:[
  {sec:1, html:`<div class="gf-flow">
<div class="gf-step">📝 Câu gốc: Mai broke the vase yesterday.</div>
<div class="gf-down">↓</div>
<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🔦</span><b>It was <u>Mai</u> who broke the vase.</b><small>nhấn người: chính Mai</small></div>
<div class="gf-card vio"><span class="gf-ic">📅</span><b>It was <u>yesterday</u> that Mai broke it.</b><small>nhấn thời gian: chính hôm qua</small></div>
</div>
</div>`, cap:'Đặt phần muốn "rọi đèn" vào giữa <b>It was … that/who</b>; phần còn lại giữ nguyên.'},
  {sec:2, html:`<div class="gf-row">
<div class="gf-card ac"><span class="gf-ic">🧩</span><b>What I need</b><small>mệnh đề What (số ít)</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card warn"><span class="gf-ic">🔗</span><b>is</b><small>luôn is / was</small></div>
<span class="gf-arrow">→</span>
<div class="gf-card good"><span class="gf-ic">🌴</span><b>a long holiday</b><small>phần được nhấn</small></div>
</div>`, cap:'Câu chẻ <b>What… is</b>: giữ lại phần quan trọng nhất cho cuối câu.'}
 ],
 ex:[
  {i:'🔑', e:'<b>It was</b> my brother <b>who</b> lost the keys, not me!', v:'Chính anh tôi làm mất chìa khóa chứ không phải tôi!'},
  {i:'📅', e:'<b>It was</b> only last year <b>that</b> I started learning English seriously.', v:'Mãi đến năm ngoái tôi mới bắt đầu học tiếng Anh nghiêm túc.', n:'Nhấn thời gian: It was + thời gian + that.'},
  {i:'🍲', e:'<b>What</b> I miss most about home <b>is</b> my mum’s cooking.', v:'Điều tôi nhớ nhất về quê nhà là những món mẹ nấu.'},
  {i:'😴', e:'<b>All</b> I want right now <b>is</b> a good night’s sleep.', v:'Giờ tôi chỉ muốn được ngủ một giấc thật ngon.'},
  {i:'🏖️', e:'<b>The reason</b> I moved to Da Nang <b>is that</b> life there is less stressful.', v:'Lý do tôi chuyển đến Đà Nẵng là cuộc sống ở đó bớt áp lực hơn.', n:'Văn viết: is that, không dùng is because.'},
  {i:'🚪', e:'I <b>did</b> lock the door. I’m absolutely sure.', v:'Tôi khóa cửa rồi mà. Tôi chắc chắn đấy.', n:'did + V nguyên mẫu: nhấn mạnh, phản bác ý người khác.'},
  {i:'💼', e:'<b>What</b> young people need most <b>is</b> practical work experience.', v:'Điều người trẻ cần nhất là kinh nghiệm làm việc thực tế.', n:'Câu chủ đề Task 2: nhấn vào ý chính.'},
  {i:'👪', e:'<b>It is</b> parents, not schools, <b>who</b> should teach children good manners.', v:'Chính cha mẹ, chứ không phải nhà trường, mới là người nên dạy trẻ phép lịch sự.', n:'Speaking Part 3: nêu rõ quan điểm.'}
 ]
};

GAX.subjunctive={
 fig:[
  {sec:1, html:`<div class="gf-flow">
<div class="gf-step ac">🗣️ <b>suggest · recommend · insist · demand</b><br>It is <b>essential · vital · important</b></div>
<div class="gf-down">↓</div>
<div class="gf-step vio"><b>that</b> + chủ ngữ <span class="mini">(he, she, every student…)</span></div>
<div class="gf-down">↓</div>
<div class="gf-step good"><b>V nguyên mẫu</b>: stop · be rewritten · not travel <span class="mini">(không -s, không to)</span></div>
<div class="gf-down">↓</div>
<div class="gf-step">✅ The doctor recommended that he <b>stop</b> smoking.</div>
</div>`, cap:'Thức giả định: sau từ chỉ <b>đề nghị, yêu cầu, sự cần thiết</b>, động từ giữ <b>nguyên mẫu</b> với mọi chủ ngữ.'},
  {sec:3, html:`<div class="gf-cols">
<div class="gf-col ac"><b>⏳ Ước hiện tại</b><p>wish + <b>quá khứ / could</b></p><p>I wish I <b>had</b> more time.</p></div>
<div class="gf-col vio"><b>😔 Tiếc quá khứ</b><p>wish + <b>had + V3</b></p><p>I wish I <b>had listened</b>.</p></div>
<div class="gf-col warn"><b>😤 Phàn nàn</b><p>wish + <b>would</b></p><p>I wish it <b>would</b> stop raining.</p></div>
</div>`, cap:'Sau <b>wish</b> luôn lùi một bậc thì: hiện tại → quá khứ, quá khứ → quá khứ hoàn thành.'}
 ],
 ex:[
  {i:'🩺', e:'The doctor suggested that she <b>take</b> a few days off.', v:'Bác sĩ khuyên cô ấy nên nghỉ vài ngày.', n:'take, không phải takes: thức giả định.'},
  {i:'🕘', e:'<b>It’s time we left</b>, or we’ll miss the bus.', v:'Đến lúc mình đi rồi, không thì lỡ xe buýt.', n:'It’s time + S + quá khứ đơn.'},
  {i:'🤫', e:'I’d <b>rather</b> you <b>didn’t</b> tell anyone about this.', v:'Tôi mong bạn đừng kể chuyện này với ai.', n:'would rather + người khác + quá khứ.'},
  {i:'🌧️', e:'I <b>wish</b> it <b>would</b> stop raining.', v:'Ước gì trời tạnh mưa.'},
  {i:'📚', e:'I <b>wish</b> I <b>had started</b> learning English earlier.', v:'Giá mà tôi bắt đầu học tiếng Anh sớm hơn.', n:'Tiếc về quá khứ → wish + had + V3.'},
  {i:'😒', e:'He talks <b>as if</b> he <b>were</b> an expert on everything.', v:'Anh ta nói như thể mình là chuyên gia về mọi thứ.'},
  {i:'🥗', e:'It is essential that every school <b>provide</b> healthy meals.', v:'Điều thiết yếu là trường học nào cũng phải có bữa ăn lành mạnh.', n:'provide không thêm -s dù chủ ngữ số ít.'},
  {i:'🚲', e:'I would strongly recommend that each city <b>invest</b> more in cycle lanes.', v:'Tôi đề xuất mỗi thành phố nên đầu tư nhiều hơn vào làn đường cho xe đạp.', n:'Đoạn giải pháp Task 2. Không chắc thì viết should invest.'}
 ]
};

GAX.linking={
 fig:[
  {sec:1, html:`<div class="gf-row">
<div class="gf-card good"><span class="gf-ic">➕</span><b>Thêm ý</b><small><span class="gf-pill good">In addition</span><span class="gf-pill good">Moreover</span><span class="gf-pill good">and</span></small></div>
<div class="gf-card bad"><span class="gf-ic">⚖️</span><b>Tương phản</b><small><span class="gf-pill bad">However</span><span class="gf-pill bad">In contrast</span><span class="gf-pill bad">but</span></small></div>
<div class="gf-card ac"><span class="gf-ic">➡️</span><b>Nguyên nhân – kết quả</b><small><span class="gf-pill ac">Therefore</span><span class="gf-pill ac">As a result</span><span class="gf-pill ac">so</span></small></div>
<div class="gf-card vio"><span class="gf-ic">💡</span><b>Ví dụ</b><small><span class="gf-pill vio">For example</span><span class="gf-pill vio">For instance</span><span class="gf-pill vio">such as</span></small></div>
</div>`, cap:'Chọn từ nối theo <b>quan hệ</b> giữa hai ý, không theo thói quen.'},
  {sec:2, html:`<div class="gf-cols">
<div class="gf-col good"><b>✓ Trạng từ nối</b><p>…cheap<b>. However,</b> it is slow.</p><p>…cheap<b>; however,</b> it is slow.</p></div>
<div class="gf-col ac"><b>✓ Liên từ</b><p>…cheap<b>, but</b> it is slow.</p><p>…cheap<b>, so</b> it is popular.</p></div>
<div class="gf-col bad"><b>✗ Câu chạy</b><p>…cheap<b>, however</b> it is slow.</p></div>
</div>`, cap:'However, Therefore đứng sau <b>dấu chấm / chấm phẩy</b>; but, so đứng sau <b>dấu phẩy</b>.'}
 ],
 ex:[
  {i:'🏢', e:'The flat is small. <b>However,</b> it’s very close to my office.', v:'Căn hộ nhỏ. Tuy vậy, nó rất gần chỗ tôi làm.', n:'However đầu câu: sau dấu chấm, trước dấu phẩy.'},
  {i:'🔋', e:'The design is attractive. The battery<b>, however,</b> is disappointing.', v:'Thiết kế thì đẹp. Còn pin thì đáng thất vọng.', n:'However giữa câu: phẩy hai đầu.'},
  {i:'🎫', e:'The tickets were expensive<b>; nevertheless,</b> they sold out within an hour.', v:'Vé đắt, vậy mà vẫn bán hết trong vòng một giờ.'},
  {i:'🥭', e:'Tropical fruits<b>, such as</b> mangoes and papayas, grow well here.', v:'Các loại trái cây nhiệt đới như xoài và đu đủ phát triển tốt ở đây.', n:'such as + danh từ trong câu; For example mở đầu câu mới.'},
  {i:'📝', e:'The test wasn’t easy. <b>In fact,</b> it was the hardest one this year.', v:'Bài kiểm tra không dễ. Thật ra, đó là bài khó nhất năm nay.'},
  {i:'🏙️', e:'Big cities offer more job opportunities. <b>On the other hand,</b> the cost of living there is much higher.', v:'Thành phố lớn có nhiều cơ hội việc làm hơn. Mặt khác, chi phí sinh hoạt ở đó cao hơn nhiều.', n:'Hai mặt đối lập của cùng một vấn đề. Hợp Speaking Part 3.'},
  {i:'🏠', e:'Many young people cannot afford to buy a home. <b>As a result,</b> they live with their parents for longer.', v:'Nhiều người trẻ không đủ tiền mua nhà. Vì vậy, họ sống cùng bố mẹ lâu hơn.'},
  {i:'📵', e:'Some schools have banned mobile phones in class. <b>This policy</b> can help students focus on their lessons.', v:'Một số trường đã cấm điện thoại trong lớp. Chính sách này có thể giúp học sinh tập trung vào bài.', n:'This + danh từ tóm tắt: liên kết chặt hơn Moreover.'}
 ]
};
