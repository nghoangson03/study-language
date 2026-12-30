// Đề VSTEP số 2-4, cùng khuôn với VST trong vstep-en.js: a = vị trí đáp án đúng trong o.
const VSTS=[VST,
{
 lis:[
  {
   n:"Part 1",
   d:"8 thông báo, tin nhắn ngắn. Mỗi đoạn 1 câu hỏi.",
   s:[
    {
     t:[
      [
       "Woman",
       "Welcome to the City Museum. Please note that the dinosaur hall on the second floor is closed today while we install new lighting. All other galleries are open as usual. If you have already paid for the dinosaur tour, please go to the ticket desk and we will give your money back."
      ]
     ],
     qs:[
      {"q":"What should people who paid for the dinosaur tour do?","o":["Join a guided tour of another gallery","Wait on the second floor","Ask for a refund at the ticket desk","Come back later the same day"],"a":2,"e":"“Go to the ticket desk and we will <b>give your money back</b>” = refund. Tầng hai là nơi đang đóng cửa, chỉ được nhắc để gây nhiễu."}
     ]
    },
    {
     t:[
      [
       "Man",
       "Hi Linh, it is Peter from the gym. You left a blue water bottle and a towel in the changing room last night. I have put them behind the front desk. We only keep lost items for a week, so please pick them up before next Tuesday. See you soon."
      ]
     ],
     qs:[
      {"q":"Why is Peter calling?","o":["To change the time of her next class","To offer Linh a free towel","To remind Linh to pay a fee","To tell Linh she forgot some things"],"a":3,"e":"“You <b>left</b> a blue water bottle and a towel” = để quên đồ. Khăn có nhắc tới nhưng là đồ của Linh, không phải quà tặng."}
     ]
    },
    {
     t:[
      [
       "Woman",
       "Good afternoon, shoppers. For the next thirty minutes only, all fresh fish is half price. You will find it at the back of the store, next to the frozen food. And remember, customers with a green card also get ten percent off fruit and vegetables every Wednesday."
      ]
     ],
     qs:[
      {"q":"What is cheaper for a short time today?","o":["Vegetables","Fruit","Frozen food","Fresh fish"],"a":3,"e":"“For the next <b>thirty minutes only</b>, all fresh fish is half price”. Rau quả giảm vào thứ Tư hằng tuần và chỉ cho người có thẻ."}
     ]
    },
    {
     t:[
      [
       "Man",
       "Hello everyone. This is a message for the Monday evening Spanish class. Our usual room is being painted, so on Monday we will meet in the computer lab on the first floor. The class still starts at seven, but please bring headphones because we are going to do some listening practice."
      ]
     ],
     qs:[
      {"q":"What is different about Monday’s class?","o":["The language","The place","The starting time","The teacher"],"a":1,"e":"Phòng cũ đang sơn nên học ở <b>computer lab</b>. Giờ học “<b>still</b> starts at seven”, tức là giữ nguyên."}
     ]
    },
    {
     t:[
      [
       "Woman",
       "This is a call for passengers on flight two one seven to Da Nang. Boarding will begin in ten minutes at gate nine. We will first invite families with small children and passengers who need extra help. All other passengers, please stay in your seats until we call your row number."
      ]
     ],
     qs:[
      {"q":"Who can get on the plane first?","o":["Passengers without any luggage","Passengers sitting in row nine","People who arrived at the gate early","Parents travelling with young children"],"a":3,"e":"“We will first invite <b>families with small children</b>” = parents travelling with young children. Số chín là số cửa, không phải số hàng ghế."}
     ]
    },
    {
     t:[
      [
       "Man",
       "Good morning, Ms Hoa. This is the Lakeside Hotel. Thank you for booking a double room for the third of May. Unfortunately, our restaurant will be closed that evening for a private wedding. We can arrange a table for you at the Italian restaurant next door, so please call us if you would like that."
      ]
     ],
     qs:[
      {"q":"What problem does the caller mention?","o":["The room is no longer available","Guests cannot have dinner at the hotel","The hotel is too noisy that night","The booking was made for the wrong date"],"a":1,"e":"“Our <b>restaurant will be closed</b> that evening”: tối đó không ăn được ở khách sạn. Phòng vẫn giữ bình thường."}
     ]
    },
    {
     t:[
      [
       "Woman",
       "Here is your traffic news at eight o’clock. The accident on Bridge Street has now been cleared, and cars are moving normally again. However, heavy rain has flooded the road near the central market, and the police are asking drivers to avoid that area until noon."
      ]
     ],
     qs:[
      {"q":"Why should drivers stay away from the market area?","o":["The police are holding an event","The road is being repaired","There is water on the road","There has been an accident"],"a":2,"e":"“Heavy rain has <b>flooded the road</b>”. Vụ tai nạn ở Bridge Street và đã xử lý xong."}
     ]
    },
    {
     t:[
      [
       "Man",
       "Hi Mai, it is David. I am at the cinema now, and the film we wanted to see is sold out. There are still seats for the comedy at nine fifteen, or we could try again tomorrow. I do not mind, but I need to tell them soon, so call me back as quickly as you can."
      ]
     ],
     qs:[
      {"q":"What does David want Mai to do?","o":["Choose a different cinema","Buy the tickets online","Make a quick decision","Meet him at nine fifteen"],"a":2,"e":"David đưa hai phương án rồi nói “<b>call me back as quickly as you can</b>”: cần Mai chọn nhanh. 9 giờ 15 là giờ chiếu phim hài, chưa phải giờ hẹn."}
     ]
    }
   ]
  },
  {
   n:"Part 2",
   d:"3 đoạn hội thoại. Mỗi đoạn 4 câu hỏi.",
   s:[
    {
     n:"Hội thoại 1: thuê xe đạp",
     t:[
      ["Clerk","Good morning. Are you looking to rent a bike?"],
      ["Customer","Yes, two bikes, for my husband and me. We want to ride around the lake."],
      [
       "Clerk",
       "Lovely idea. The whole path is about thirty kilometres. Most people take four hours, with a stop for lunch."
      ],
      ["Customer","That sounds long. I have not ridden a bike for years."],
      [
       "Clerk",
       "You could take electric bikes. They cost fifteen dollars a day instead of eight, but the hills on the north side are much easier with them."
      ],
      [
       "Customer",
       "I will take an electric one for myself, then. My husband cycles to work every day, so an ordinary bike is fine for him."
      ],
      [
       "Clerk",
       "No problem. Helmets and locks are included in the price. I just need a passport or an identity card to keep here until you return."
      ],
      ["Customer","I left my passport at the hotel. Would a driving licence do?"],
      [
       "Clerk",
       "Yes, that is fine. Please be back by six. If you are late, we charge two dollars for every half hour."
      ],
      ["Customer","We should be back long before that. Is there anywhere good to eat on the way?"],
      [
       "Clerk",
       "There are a few places, but the village on the east side has a small fish restaurant right by the water. It is always my first choice. Just do not go on a Monday, because it is closed."
      ],
      ["Customer","Then we are lucky that today is Tuesday. Thank you!"]
     ],
     qs:[
      {"q":"Why does the woman choose an electric bike?","o":["Her husband recommends it","She is out of practice","It is the cheaper option","She is in a hurry"],"a":1,"e":"“I <b>have not ridden a bike for years</b>” = lâu không đạp. Xe điện đắt hơn (15 đô so với 8 đô)."},
      {"q":"How much will the couple pay for one day?","o":["Twenty-three dollars","Thirty dollars","Sixteen dollars","Fifteen dollars"],"a":0,"e":"Một xe điện 15 + một xe thường 8 = <b>23</b>. Câu này phải ghi cả hai giá rồi cộng."},
      {"q":"What will the woman leave at the shop?","o":["Her passport","Her identity card","Her driving licence","Some cash"],"a":2,"e":"Hộ chiếu để ở khách sạn, chị hỏi dùng <b>driving licence</b> được không và nhân viên đồng ý."},
      {"q":"What does the man say about the fish restaurant?","o":["He likes it more than the others","It is the only place to eat","It is busy on Tuesdays","It opens at six o’clock"],"a":0,"e":"“It is always <b>my first choice</b>” = thích hơn những chỗ khác. Có “a few places” nên không phải chỗ duy nhất."}
     ]
    },
    {
     n:"Hội thoại 2: hai người bạn chọn lớp nấu ăn",
     t:[
      ["Nam","Sarah, have you seen this? The community centre is running cooking classes from next month."],
      ["Sarah","Really? I have wanted to learn for ages. I eat instant noodles four times a week."],
      [
       "Nam",
       "There are three courses. Baking is on Mondays, Asian food is on Wednesdays, and there is one called Quick Healthy Meals on Saturday mornings."
      ],
      ["Sarah","Baking looks fun, but I do not have an oven. And I am tired of sweet things anyway."],
      [
       "Nam",
       "I would choose Asian food. I grew up with it, but my mother never let me touch anything in her kitchen."
      ],
      ["Sarah","The trouble is that I work late on Wednesdays now. My manager changed my hours last week."],
      [
       "Nam",
       "So, Saturday? It is ten weeks, and each class teaches three dishes that take less than half an hour."
      ],
      ["Sarah","That is exactly what I need. How much is it?"],
      ["Nam","Ninety dollars, or seventy if you sign up with a friend. You also have to buy your own ingredients."],
      ["Sarah","Then you had better come with me!"],
      ["Nam","On a Saturday morning? You know I play football at eleven."],
      [
       "Sarah",
       "The class finishes at half past ten, and the field is just across the road. You will have no excuse."
      ],
      ["Nam","All right, you win. But you are bringing the coffee."]
     ],
     qs:[
      {"q":"Why does Sarah reject the baking course?","o":["She has done it before","She finds baking at home too difficult","She does not have the right equipment","She has to work on Mondays"],"a":2,"e":"“I <b>do not have an oven</b>” = thiếu thiết bị. Cô làm muộn vào thứ Tư, không phải thứ Hai."},
      {"q":"What does Nam say about his mother?","o":["She taught him three dishes","She prefers Western food","She works in a restaurant","She did not allow him to cook"],"a":3,"e":"“My mother <b>never let me touch anything in her kitchen</b>”: không cho nấu."},
      {"q":"How much will Sarah probably pay for the course?","o":["Thirty dollars","Ninety dollars","A hundred dollars","Seventy dollars"],"a":3,"e":"Đăng ký cùng bạn thì còn <b>70</b>, và cuối bài Nam đồng ý học cùng."},
      {"q":"Why does Sarah mention the field across the road?","o":["To show that Nam has time to do both","To invite Nam to a match","To suggest a place to have coffee","To explain why the class is noisy"],"a":0,"e":"Lớp tan 10 giờ 30, sân ngay bên kia đường, đá bóng lúc 11 giờ: Nam <b>kịp cả hai</b>, “no excuse”."}
     ]
    },
    {
     n:"Hội thoại 3: sinh viên và cô tư vấn việc làm",
     t:[
      ["Adviser","Come in, Tuan. You wanted to talk about summer internships?"],
      [
       "Student",
       "Yes. I have applied to six companies, and I have not had a single interview. I do not understand it, because my grades are good."
      ],
      ["Adviser","May I see your CV? Hmm. It is three pages long. An employer may spend less than a minute on it."],
      ["Student","I wanted to show everything I have done."],
      [
       "Adviser",
       "I understand, but the most useful part is hidden on page three. You built a website for your uncle’s shop, and its sales went up by a fifth. That should be at the top."
      ],
      ["Student","I thought it did not count, because he is family and he did not pay me."],
      [
       "Adviser",
       "It counts. You solved a real problem, and you have a number to prove it. What about your cover letters? Do you write a new one for each company?"
      ],
      ["Student","To be honest, I change the name and send the same letter."],
      [
       "Adviser",
       "That is probably the main reason you are not hearing back. They can tell. Choose three companies you really like, read about them, and write to each one separately."
      ],
      ["Student","But is it not better to apply to as many as possible?"],
      [
       "Adviser",
       "Ten careless applications are worth less than three careful ones. Also, there is a careers fair on the twentieth. You can talk to people there face to face."
      ],
      ["Student","I will go. Could you look at my new CV before then?"],
      ["Adviser","Of course. Send it to me by Friday, one page only, and we will meet again on Monday."]
     ],
     qs:[
      {"q":"What surprises the student?","o":["The internships are not paid","No company has invited him for an interview","His grades are lower than expected","He has to apply long before the summer starts"],"a":1,"e":"“I have <b>not had a single interview</b>. I do not understand it”. Điểm của cậu tốt."},
      {"q":"What does the adviser say about the website project?","o":["It should be easier to find on the CV","It should be done for a bigger shop","It should be left out","It should be described in more detail"],"a":0,"e":"Phần hữu ích nhất “<b>hidden on page three</b> … should be <b>at the top</b>”: phải đưa lên chỗ dễ thấy."},
      {"q":"According to the adviser, what is the student’s biggest mistake?","o":["Applying to very few companies","Sending the same letter to everyone","Writing about his grades","Working in a shop for a family member"],"a":1,"e":"Cậu chỉ đổi tên công ty; cô nói “that is probably the <b>main reason</b>”."},
      {"q":"What will the student do next?","o":["Shorten his CV","Attend the fair on Friday","Visit three companies","Call an employer"],"a":0,"e":"Cô dặn gửi CV trước thứ Sáu, “<b>one page only</b>”. Hội chợ là ngày 20, không phải thứ Sáu."}
     ]
    }
   ]
  },
  {
   n:"Part 3",
   d:"3 bài nói, bài giảng. Mỗi bài 5 câu hỏi.",
   s:[
    {
     n:"Bài nói 1: nuôi ong trên mái nhà",
     t:[
      [
       "Speaker",
       "Good evening, and thank you for coming. My name is Grace, and I keep bees on the roof of an office building in the centre of the city. When I tell people this, they usually ask if I am joking. Surely bees belong in the countryside? In fact, city bees often do very well. In farming areas, there may be only one kind of crop for many kilometres, and when it stops flowering, there is nothing left to eat. In a city, parks, gardens and balconies have different flowers from early spring until late autumn. I started seven years ago with a single hive that a retired neighbour gave me. In the first winter I lost all the bees, because I had taken too much honey and left them without enough food. That was a painful lesson. Now I always leave them at least half of what they make. Today I look after twelve hives on four buildings. The companies pay me to do this, and in return their workers get honey and can join me once a month to open the hives. Many are nervous at first, but bees on a warm, calm day are not interested in people. My advice is to move slowly and never stand in front of the entrance. If you would like to help bees, please do not rush out to buy a hive. Too many hives in one place means that wild bees go hungry. What bees need most is flowers. So plant something on your balcony, choose plants that flower at different times, and do not use chemicals. A few pots of herbs will do more good than you think. Now, who would like to try some honey?"
      ]
     ],
     qs:[
      {"q":"Why do bees often do well in cities?","o":["There are many types of flowers for a long season","People give them food and water during the winter","There are fewer dangerous insects","The buildings keep them warm"],"a":0,"e":"Thành phố có “<b>different flowers from early spring until late autumn</b>”; vùng nông trại chỉ có một loại cây trồng."},
      {"q":"What happened in Grace’s first winter?","o":["Her neighbour asked for the hive back","Her bees died because of a mistake she made","She moved the hive to the roof of a new building","She sold too little honey"],"a":1,"e":"Cô “<b>lost all the bees</b>, because I had taken too much honey”: lỗi do chính cô."},
      {"q":"What do the companies receive?","o":["Free flowers for their offices","Training in how to start a business","Honey and a chance to see the hives","Part of the money from the honey"],"a":2,"e":"Nhân viên “<b>get honey and can join me once a month to open the hives</b>”. Công ty trả tiền cho cô, không ngược lại."},
      {"q":"What does Grace advise people near a hive to do?","o":["Avoid quick movements","Stand by the entrance","Wear thick clothes","Visit in cool weather"],"a":0,"e":"“<b>Move slowly</b> and never stand in front of the entrance”. Ngày nên xem là ngày ấm, lặng gió."},
      {"q":"What does Grace think is the best way to help bees?","o":["Protecting them from wild insects","Growing plants they can feed on","Buying honey from local farms","Buying a hive for the balcony"],"a":1,"e":"“What bees need most is <b>flowers</b>”. Cô khuyên thẳng là đừng vội mua tổ ong."}
     ]
    },
    {
     n:"Bài nói 2: giấc ngủ ngắn buổi trưa",
     t:[
      [
       "Speaker",
       "Hello, everyone. Today I want to talk about something many of you are probably doing under your desks already, and that is taking a nap. In some countries, sleeping during the day is seen as lazy. In others, including much of southern Europe and Asia, it is part of normal life. So who is right? Studies show that most people feel a drop in energy in the early afternoon, even if they have not eaten lunch. It is part of our body clock. A short sleep at this time can improve memory, mood and reaction time. The important word, however, is short. After about thirty minutes, the brain moves into deep sleep, and if the alarm rings at that point, you will feel worse than before. You may be slow and confused for up to an hour. For this reason, I suggest between ten and twenty minutes. Timing matters too. If you nap after three or four in the afternoon, you may find it hard to fall asleep at night. Here is a trick that surprises people. Drink a cup of coffee just before you lie down. Caffeine needs about twenty minutes to work, so it will wake you up at exactly the right moment. And what if you cannot fall asleep? Do not worry. Simply closing your eyes in a quiet place reduces stress. Finally, a warning. If you need a long nap every day just to keep going, the nap is not the answer. It is a sign that you are not sleeping enough at night, or that you should see a doctor. A nap is a useful tool, but it cannot replace a good night."
      ]
     ],
     qs:[
      {"q":"According to the speaker, what causes tiredness in the early afternoon?","o":["Too much time at a desk","A heavy lunch","A lack of coffee","The body’s natural rhythm"],"a":3,"e":"“Even if they have not eaten lunch. It is part of our <b>body clock</b>”. Bữa trưa là bẫy vì bị phủ định."},
      {"q":"What may happen if you sleep for longer than thirty minutes?","o":["You may miss an important meeting","You may need more coffee","You may wake up feeling worse","You may improve your memory"],"a":2,"e":"Não vào giấc sâu, bị gọi dậy thì “you will <b>feel worse than before</b>”."},
      {"q":"Why does the speaker recommend coffee before a nap?","o":["It starts to work as the nap ends","It makes the nap longer","It improves the quality of deep sleep","It helps people relax"],"a":0,"e":"Caffeine cần khoảng 20 phút mới có tác dụng, đúng lúc nên thức dậy: “wake you up at <b>exactly the right moment</b>”."},
      {"q":"What does the speaker say to people who cannot fall asleep?","o":["They should read a book","Resting is still good for them","They should try later in the day","They should do some exercise"],"a":1,"e":"“Simply <b>closing your eyes</b> in a quiet place <b>reduces stress</b>”: nghỉ thôi cũng có ích."},
      {"q":"What does needing a long nap every day suggest?","o":["The bedroom is too noisy during the night","The person has a busy job","The person is getting older","There may be a problem with night-time sleep"],"a":3,"e":"“A sign that you are <b>not sleeping enough at night</b>, or that you should see a doctor”."}
     ]
    },
    {
     n:"Bài nói 3: bài giảng về cây bút chì",
     t:[
      [
       "Lecturer",
       "In today’s design lecture, we are going to look at an object that costs almost nothing and that nobody thinks about, the pencil. First, let us correct a common mistake. There is no lead in a pencil, and there never has been. The dark material is graphite, a form of carbon. In the sixteenth century, a large amount of very pure graphite was found in the north of England. People thought it was a kind of lead, and the name has stayed with us. Local farmers first used it to mark their sheep. Later it was cut into thin sticks and put inside wood, so that the writer’s hands stayed clean. For a long time, England controlled the supply. Then, at the end of the eighteenth century, war cut France off from English graphite. A French officer called Conté was asked to find a solution. He mixed graphite powder with clay and baked it in an oven. This was cheaper, but there was a second advantage. By changing the amount of clay, he could make the pencil harder or softer. That is why your pencils today carry letters such as H and B. What can designers learn from this story? Some people say that it teaches us to work with experts. I would say something else. Conté did not have the best material. He had a shortage, and the shortage forced him to think in a new way. The result was better than the original. So, when a client gives you a small budget or an impossible deadline, do not complain too quickly. For next week, I would like you to choose an everyday object and find out which problem it was first made to solve. Write one page, and bring the object with you."
      ]
     ],
     qs:[
      {"q":"What mistake do many people make about pencils?","o":["They think pencils were invented in France","They think pencils are expensive to make","They believe pencils contain lead","They believe graphite is a kind of wood"],"a":2,"e":"“There is <b>no lead</b> in a pencil, and there never has been”. Đây là hiểu lầm thầy sửa ngay đầu bài."},
      {"q":"What was graphite in England first used for?","o":["Cleaning hands","Drawing maps","Heating houses","Marking animals"],"a":3,"e":"“Local farmers first used it to <b>mark their sheep</b>”."},
      {"q":"Why did France need a new kind of pencil?","o":["It had too much clay","It could not get graphite from England","Its writers and artists wanted softer pencils","Its forests were disappearing"],"a":1,"e":"“War <b>cut France off from English graphite</b>”."},
      {"q":"What was the extra benefit of Conté’s method?","o":["The wood could be thinner","The colour could be changed","The hardness could be controlled","The pencils lasted for longer"],"a":2,"e":"“By changing the amount of clay, he could make the pencil <b>harder or softer</b>”. Rẻ hơn là lợi ích thứ nhất."},
      {"q":"What does the lecturer want students to understand?","o":["Limits can lead to better ideas","Good materials are the key to design","Experts should be part of every project","Simple objects are the hardest to design"],"a":0,"e":"“The <b>shortage forced him to think in a new way</b>. The result was better”. Ý làm việc với chuyên gia là của “some people”, thầy không chọn."}
     ]
    }
   ]
  }
 ],
 rea:[
  {
   n:"Passage 1",
   t:"The last lighthouse keepers",
   p:[
    "For centuries, a lighthouse was also a home. High above the sea, a keeper and often a whole family looked after a lamp that warned ships away from dangerous rocks. Before electricity, the work never really stopped. Oil had to be carried up hundreds of steps, the glass had to be cleaned of smoke every morning, and somebody had to stay awake all night to make sure that the flame did not go out. On rocky islands far from land, supplies came by boat, and in bad weather the boat might not come for weeks.",
    "Loneliness was the best-known difficulty of the job, but it was not always the worst one. Many keepers worked in teams of three, and living in a narrow tower with two people whom you had not chosen could be harder than being alone. A story is told of two keepers who argued about how to cook potatoes and then did not speak to each other for months. For this reason, the organisations that ran lighthouses looked for calm people with practical hobbies. Some keepers built model ships, others painted, and quite a few became serious students of birds.",
    "The change began slowly. Electric lamps meant that nobody needed to carry oil. Then came automatic systems that could turn a light on at sunset and replace a broken bulb without human help. By the 1980s, most lighthouses in Europe and North America could be controlled by a computer in an office hundreds of kilometres away. One by one, the keepers packed their bags. In Britain, the last <b>one</b> left his post in 1998. Some described the day as the saddest of their lives, although their children, who had travelled to school by boat, were not always so sorry.",
    "Sailors today have satellite systems that show their position to within a few metres, so it is reasonable to ask whether lighthouses are needed at all. Most captains say that they are. Electronic equipment can fail, and a light on the horizon is a simple way of checking that the screen is telling the truth. Even so, the number of working lights is falling, and those that remain are often weaker than before, because modern lamps use far less power.",
    "What happens to the buildings is another question. They are expensive to <b>maintain</b>, since salt and wind attack the walls all year round. Many have been sold and turned into small hotels, where guests pay a high price for the isolation that keepers were once paid to accept. Others are cared for by local volunteers, who open them to school groups at weekends. Visitors usually ask to see the lamp first. The volunteers say, however, that the questions which follow are nearly always about the people: what they ate, how they slept, and whether they were happy."
   ],
   qs:[
    {"q":"What is the passage mainly about?","o":["How the work and use of lighthouses have changed","How to become a lighthouse keeper","Why sailors prefer modern equipment","The most dangerous coasts in Europe and their history"],"a":0,"e":"Bài đi từ công việc người gác đèn, tới tự động hoá, tới số phận toà nhà ngày nay: <b>sự thay đổi</b>. Các ý kia chỉ là chi tiết hoặc không có."},
    {"q":"Which of the following was NOT mentioned as part of a keeper’s work?","o":["Repairing passing ships","Watching the light at night","Carrying oil","Cleaning the glass"],"a":0,"e":"Đoạn 1 có mang dầu, lau kính, thức canh đèn. <b>Sửa tàu</b> không được nhắc tới."},
    {"q":"Why does the writer mention the argument about potatoes?","o":["To explain why supplies ran out","To show that living together could be difficult","To describe what keepers used to eat during the winter","To prove that keepers were badly paid"],"a":1,"e":"Ví dụ đứng ngay sau ý sống chung với người mình không chọn “<b>could be harder than being alone</b>”."},
    {"q":"What kind of people did the organisations prefer?","o":["People who had been sailors","People without families","People who had studied birds at university","People who could keep themselves busy"],"a":3,"e":"“Calm people with <b>practical hobbies</b>” = tự có việc để làm. Quan sát chim là sở thích họ có thêm khi làm nghề."},
    {"q":"The word “<b>one</b>” in paragraph 3 refers to","o":["keeper","computer","office","lighthouse"],"a":0,"e":"“One by one, the <b>keepers</b> packed their bags. … the last one left <b>his</b> post”: “his” cho biết đây là người."},
    {"q":"What can be inferred about the keepers’ children?","o":["They found the day very sad","They could not go to school","Some of them were glad to leave","They wanted to become keepers like their fathers"],"a":2,"e":"“Were <b>not always so sorry</b>” và phải đi học bằng thuyền: có em mừng vì được rời đi."},
    {"q":"According to paragraph 4, why do captains still value lighthouses?","o":["They are cheaper than satellite systems","They can confirm what the equipment shows","They give more exact positions than satellites do","They are brighter than in the past"],"a":1,"e":"Ánh đèn là cách “checking that <b>the screen is telling the truth</b>”. Đèn ngày nay yếu hơn trước, không sáng hơn."},
    {"q":"The word “<b>maintain</b>” in paragraph 5 is closest in meaning to","o":["sell to others","light at night","keep in good condition","build again"],"a":2,"e":"Lý do đi kèm: muối và gió phá tường quanh năm, nên tốn tiền <b>giữ gìn, bảo dưỡng</b>."},
    {"q":"What is unusual about the hotels mentioned in paragraph 5?","o":["They are run by former keepers","They are open only at weekends","Guests pay for something that was once a hardship","They are cheaper than normal hotels in the same area"],"a":2,"e":"Khách “pay a high price for the <b>isolation</b> that keepers were once <b>paid to accept</b>”: sự cô lập ngày xưa là cái khổ."},
    {"q":"What do the volunteers’ comments suggest about visitors?","o":["They want to work in a lighthouse","They are disappointed by the lamp","They already know a lot about ships and the sea","They are most curious about how keepers lived"],"a":3,"e":"Hỏi đèn trước, nhưng sau đó “nearly always about <b>the people</b>: what they ate, how they slept”."}
   ]
  },
  {
   n:"Passage 2",
   t:"Trees against the heat",
   p:[
    "On a summer afternoon, the centre of a large city can be several degrees warmer than the countryside around it. Scientists call this the urban heat island effect. Dark roofs and roads take in the sun’s energy during the day and give it back slowly after sunset, so that city nights bring little relief. Cars, factories and air conditioners add more heat of their own. For healthy adults, this is uncomfortable. For babies, old people and those who work outdoors, it can be a serious danger.",
    "One of the oldest answers to the problem is also one of the best: trees. A tree cools the air in two ways. Its leaves provide shade, which stops the ground from heating up in the first place. In addition, water moves from the roots to the leaves and then escapes into the air, a process that uses up heat in much the same way as sweat cools the skin. Standing under a large tree on a hot day, a person may feel as if the temperature were ten degrees lower than on the open street, even though the air itself is only slightly cooler.",
    "The benefits, however, are not shared equally. In many cities, wealthy districts have long, green avenues, while poorer <b>ones</b> have hardly any trees at all. Studies in the United States have found that the neighbourhoods with the fewest trees are often those where people have the lowest incomes, and that these areas are clearly hotter in summer. The people who live there are also less likely to have air conditioning. In other words, those who need shade the most have the least of it.",
    "City governments have responded with ambitious plans to plant thousands or even a million trees. Such numbers look good in the news, but experts are cautious. A young tree gives almost no shade for ten years or more, and it needs regular watering during its first summers. If nobody is responsible for this, many of the new trees will die. Choosing the wrong kind is another common error. A species that is <b>vulnerable</b> to drought may do well at first and then fail when the climate becomes drier. For these reasons, some researchers argue that protecting one old tree is worth more than planting dozens of new ones.",
    "Medellín in Colombia shows what can be achieved with careful planning. Starting in 2016, the city created a network of “green corridors” along its main roads and waterways, planted with a mixture of trees, bushes and flowers. It trained people from poor districts to work as gardeners, so the plants were looked after and residents gained jobs. The city has reported that temperatures in and around the corridors fell by about two degrees. The project was not cheap, but officials point out that it cost far less than treating the illnesses that heat and dirty air would otherwise have caused."
   ],
   qs:[
    {"q":"What is the main purpose of the passage?","o":["To compare the climate of different cities","To explain how trees can make cities cooler and what this requires","To persuade readers to move from hot cities to the countryside","To criticise the use of air conditioners"],"a":1,"e":"Đoạn 1 nêu vấn đề, đoạn 2 cách cây làm mát, đoạn 3–5 điều kiện để làm được. Đáp án phải phủ <b>cả bài</b>."},
    {"q":"Why are city nights still hot, according to paragraph 1?","o":["Roads and roofs release heat they have stored","Factories work only at night","People use their cars more often in the evening","There is less wind after sunset"],"a":0,"e":"Mái nhà, mặt đường hấp thụ nhiệt ban ngày và “<b>give it back slowly after sunset</b>”."},
    {"q":"Why does the writer mention sweat in paragraph 2?","o":["To help readers understand how trees lower heat","To describe the dangers of hot weather","To explain why people feel more tired in summer","To show that trees need a lot of water"],"a":0,"e":"“<b>In much the same way as</b> sweat cools the skin”: phép so sánh để dễ hiểu."},
    {"q":"What does paragraph 2 say about standing under a tree?","o":["It is safer than staying indoors","It is useful only in the evening","The cooling people feel is greater than the real change in air temperature","The air under the tree is at least ten degrees cooler than the air in the street"],"a":2,"e":"Cảm giác mát hơn 10 độ “<b>even though the air itself is only slightly cooler</b>”: cảm giác lớn hơn thực tế."},
    {"q":"The word “<b>ones</b>” in paragraph 3 refers to","o":["avenues","districts","trees","cities"],"a":1,"e":"“Wealthy <b>districts</b> have …, while poorer ones have …”: hai vế đối nhau, cùng một danh từ."},
    {"q":"What does the writer say about people in areas with few trees?","o":["They pay more for electricity than others","They have fewer ways to stay cool","They usually work indoors","They do not want more trees"],"a":1,"e":"Vừa ít cây, vừa “<b>less likely to have air conditioning</b>”."},
    {"q":"Why are experts careful about large planting plans?","o":["The plans get little attention in the news","Cities do not have enough space for so many trees","Old trees take water from young ones","New trees often do not survive without care"],"a":3,"e":"Không ai chịu trách nhiệm tưới thì “<b>many of the new trees will die</b>”."},
    {"q":"The word “<b>vulnerable</b>” in paragraph 4 is closest in meaning to","o":["used to","easily harmed by","similar to","protected from"],"a":1,"e":"Loài cây này “<b>fail</b> when the climate becomes drier”: dễ bị hại bởi hạn hán."},
    {"q":"What helped the project in Medellín to succeed?","o":["Local people were trained to care for the plants","Only one type of tree was used","The work was planned and done by foreign experts","The corridors were built outside the city"],"a":0,"e":"“It <b>trained people from poor districts to work as gardeners</b>, so the plants were looked after”. Cây trồng là hỗn hợp nhiều loại."},
    {"q":"What do officials say about the cost of the project?","o":["It was lower than the cost of doing nothing","It was higher than they had expected","It was paid by local companies","It should have been shared by the residents"],"a":0,"e":"“Cost <b>far less than treating the illnesses</b> that heat … would otherwise have caused”: không làm còn tốn hơn."}
   ]
  },
  {
   n:"Passage 3",
   t:"Two languages, one brain",
   p:[
    "Until the 1960s, many teachers and doctors believed that growing up with two languages was bad for children. Bilingual children, they said, would mix up their words, fall behind at school and never learn either language properly. Some immigrant parents were even told to stop using their mother tongue at home. This advice was based on studies with a serious weakness: they compared poor immigrant children with richer children who spoke one language, and then blamed the difference in test results on bilingualism rather than on money.",
    "In 1962, two researchers in Montreal, Elizabeth Peal and Wallace Lambert, decided to compare children from similar backgrounds. To their surprise, the bilingual children did better on several kinds of test, particularly those that required them to reorganise information. The study changed the direction of the field. Over the following decades, attention moved from the question of whether two languages were harmful to the question of what advantages they might bring.",
    "Much of the interest has centred on attention. A bilingual person’s two languages are both active all the time, even when only one is being used. A Vietnamese–English speaker who sees a dog must choose one word and hold back the other. Some psychologists have suggested that this constant practice trains the brain to ignore what is not important, a skill that is useful in many situations, from doing homework in a noisy room to driving in heavy traffic. Several studies have also reported that signs of memory disease appear some four or five years later in bilingual patients than in <b>those</b> who speak only one language.",
    "These claims have made cheerful headlines, but not everyone is convinced. When other teams repeated the experiments on attention with larger groups, they often found a small effect or none at all. Critics suspect that journals were more willing to print exciting results than disappointing ones, which gave the public a <b>distorted</b> picture. Bilingual people also differ from one another in many ways. Someone who learned two languages at birth and uses both every day may not be comparable with someone who studied a second one at school. Until researchers agree on what counts as “bilingual”, their findings will be hard to compare.",
    "It would be a pity, however, if the argument about the brain made us forget the more obvious benefits. A second language allows people to talk to their grandparents, to read what others think in their own words, and to apply for jobs that would otherwise be closed to them. No laboratory is needed to demonstrate any of this. Parents who wonder whether to pass on their language can be told two things with confidence: it will do their children no harm, and it will open doors. Whether it also makes them slightly better at ignoring a noisy room is, perhaps, not the most important question."
   ],
   qs:[
    {"q":"What is the best alternative title for this passage?","o":["Why immigrants lose their mother tongue","How to teach a child two languages","Bilingualism: from supposed harm to real benefits","Montreal and the history of its language schools"],"a":2,"e":"Bài đi từ quan niệm cũ “có hại”, tới nghiên cứu về lợi ích, rồi chốt ở lợi ích rõ ràng. Tiêu đề phải bao <b>cả hành trình đó</b>."},
    {"q":"What was wrong with the early studies?","o":["They were carried out by teachers instead of scientists","They looked only at adults","They tested too few children","They did not consider differences in family income"],"a":3,"e":"So trẻ nhập cư nghèo với trẻ khá giả rồi đổ cho song ngữ “<b>rather than on money</b>”."},
    {"q":"What was special about the 1962 study?","o":["It was the first to include the parents of immigrant children","It used only one kind of test","It proved what the researchers expected","It compared children with similar living conditions"],"a":3,"e":"“Compare children from <b>similar backgrounds</b>”. Kết quả làm họ ngạc nhiên, không phải đúng như dự đoán."},
    {"q":"Why does the writer mention seeing a dog?","o":["To compare animals with humans","To illustrate how two languages compete in the mind","To give an example of a test used to measure memory","To show how children learn new words"],"a":1,"e":"Ví dụ minh hoạ hai ngôn ngữ cùng hoạt động, phải “<b>choose one word and hold back the other</b>”."},
    {"q":"The word “<b>those</b>” in paragraph 3 refers to","o":["signs","studies","languages","patients"],"a":3,"e":"“In bilingual <b>patients</b> than in those who speak only one language”: so bệnh nhân với bệnh nhân."},
    {"q":"What happened when experiments on attention were repeated?","o":["The results were even stronger","The groups turned out to be too small to be useful","The advantage often became smaller or disappeared","The journals refused to print them"],"a":2,"e":"“Often found <b>a small effect or none at all</b>”. Các nhóm lặp lại có cỡ mẫu lớn hơn."},
    {"q":"The word “<b>distorted</b>” in paragraph 4 is closest in meaning to","o":["amusing","misleading","detailed","complete"],"a":1,"e":"Tạp chí thích in kết quả hay hơn kết quả gây thất vọng nên bức tranh bị <b>méo, gây hiểu sai</b>."},
    {"q":"According to paragraph 4, why are the findings difficult to compare?","o":["Researchers do not define bilingual people in the same way","Most studies are too old","The tests are written in different languages for each country","Bilingual people are hard to find"],"a":0,"e":"“Until researchers <b>agree on what counts as ‘bilingual’</b>”: chưa thống nhất định nghĩa."},
    {"q":"What does the writer mean by “No laboratory is needed”?","o":["Parents should do their own tests","The experiments were a waste of money","Scientists should study families in their own homes","The benefits are clear from everyday life"],"a":3,"e":"Nói chuyện với ông bà, đọc, xin việc là lợi ích “<b>more obvious</b>”, ai cũng thấy."},
    {"q":"What is the writer’s attitude to raising children with two languages?","o":["Neutral","Supportive","Doubtful","Worried"],"a":1,"e":"“It will do their children <b>no harm</b>, and it will <b>open doors</b>”: rõ ràng ủng hộ. Chỗ nghi ngờ là chuyện não bộ, không phải song ngữ."}
   ]
  },
  {
   n:"Passage 4",
   t:"The price of free",
   p:[
    "In 2007 the psychologist Dan Ariely and his colleagues set up a small table in a public building and offered passers-by two kinds of chocolate. One was a fine Swiss truffle for fifteen cents, well below its normal price; the other was an ordinary sweet for one cent. Nearly three quarters of the customers chose the truffle. The researchers then lowered both prices by a single cent, so that the truffle cost fourteen and the ordinary sweet cost nothing. The difference between the two had not changed, yet the result was reversed: more than two thirds now took the free sweet.",
    "Traditional economics finds this hard to explain. If people simply weigh what they gain against what they pay, an equal reduction in both prices should leave their preferences untouched. Ariely’s interpretation is that zero is not just another low number. Any purchase, however cheap, carries the possibility of regret, because we may discover that we have wasted our money. A free item appears to remove that possibility altogether. We are not merely pleased by the saving; we are relieved of the need to think, and that relief has a value of its own.",
    "Businesses understood this long before it was tested. Online shops discovered that customers will add a book they do not particularly want in order to reach the sum that qualifies for free delivery, thereby spending more than the delivery would have cost. Mobile games are offered without charge, and a small minority of players then pay for extra lives or decorations, supporting everybody else. Newspapers, by contrast, learned a <b>bitter</b> lesson. Having given their articles away on the internet in the hope that advertising would cover the bills, many found it extremely difficult to persuade readers to pay again. Once people are used to a price of nothing, any other price feels like an insult.",
    "It is often said that if you are not paying for a product, then you are the product. The phrase is too simple, but it contains a truth. The services that send our messages and store our photographs collect detailed information about our habits, and <b>this</b> is used to sell advertising space. The cost is real, though it is paid in attention and privacy rather than in cash. Because it never appears on a bill, we tend not to notice it. Surveys repeatedly show that people claim to care deeply about their personal data, and that the same people will hand it over in exchange for a slice of pizza.",
    "None of this means that free things should be refused. Public libraries, parks and vaccination programmes are free at the point of use precisely because society benefits when nobody hesitates at the door. There is even evidence that charging a very small fee for a useful health product, far from encouraging people to value it, simply causes many of them to go without. The sensible response to the word “free” is therefore neither excitement nor suspicion but a brief pause. It is worth asking who is paying, in what form, and whether we would still want the thing if it cost a single cent."
   ],
   qs:[
    {"q":"What did the chocolate experiment show?","o":["Small price changes are usually ignored by buyers","Most people prefer expensive products","People cannot tell good chocolate from bad","A price of zero has a special effect on choices"],"a":3,"e":"Chênh lệch giá không đổi nhưng kết quả đảo ngược khi một món về 0: “<b>zero is not just another low number</b>”."},
    {"q":"What stayed the same in both parts of the experiment?","o":["The price of the ordinary sweet","The number of customers","The gap between the two prices","The most popular choice"],"a":2,"e":"“<b>The difference between the two had not changed</b>”: 15−1 = 14−0 = 14 xu."},
    {"q":"According to Ariely, why do people like free items?","o":["They think free items are of better quality than cheap ones","They enjoy comparing prices","They do not have to fear making a bad choice","They can give them to other people"],"a":2,"e":"Mua gì cũng có “the possibility of <b>regret</b>”, đồ miễn phí xoá bỏ khả năng đó."},
    {"q":"What does the writer suggest about customers who want free delivery?","o":["They may end up spending more overall","They usually return the extra items","They are the readers who know the shop best","They buy only books"],"a":0,"e":"Thêm món không cần để đủ mức, “<b>spending more than the delivery would have cost</b>”."},
    {"q":"The word “<b>bitter</b>” in paragraph 3 is closest in meaning to","o":["angry","useful","painful","quick"],"a":2,"e":"Báo cho đọc miễn phí rồi không thu tiền lại được: bài học <b>cay đắng, đau</b>. Không phải tức giận."},
    {"q":"Why did newspapers have difficulty charging readers again?","o":["The quality of the articles had fallen","Advertising had become too expensive for them","Readers preferred to watch the news","Readers had become used to paying nothing"],"a":3,"e":"“Once people are <b>used to a price of nothing</b>, any other price feels like an insult”."},
    {"q":"The word “<b>this</b>” in paragraph 4 refers to","o":["a photograph","the phrase about products","information about our habits","advertising space"],"a":2,"e":"Dịch vụ “collect detailed <b>information about our habits</b>, and this is used to sell advertising space”."},
    {"q":"Why does the writer mention a slice of pizza?","o":["To compare the price of food and data","To show that people’s actions do not match their words","To suggest that data has no value","To describe an advertisement that was popular with students"],"a":1,"e":"Người ta <b>nói</b> rất coi trọng dữ liệu cá nhân nhưng <b>làm</b> thì đổi lấy miếng pizza."},
    {"q":"What does the writer say about charging a small fee for a health product?","o":["It is fairer than giving it away","It is necessary to cover the cost","It makes people take much better care of the product","It may stop people from getting something they need"],"a":3,"e":"“Simply causes many of them to <b>go without</b>” = không dùng nữa. Ý quý trọng hơn bị bác bằng “far from”."},
    {"q":"What does the writer advise readers to do when something is free?","o":["Think for a moment before accepting it","Refuse it politely","Find out if it is sold elsewhere for less","Accept it without worrying"],"a":0,"e":"“Neither excitement nor suspicion but <b>a brief pause</b>”, rồi tự hỏi ai đang trả tiền."}
   ]
  }
 ],
 wri:[
  {
   n:"Task 1",
   min:120,
   p:"You recently took an evening English course at a language centre. You received an email from Mr Harris, the manager. Read part of his email below.<blockquote>Thank you for studying with us this spring. We are planning next year’s courses and would like to hear your opinion. What did you like most about the course? Was there anything that caused you problems? What new course would you be interested in?</blockquote>Write an email responding to Mr Harris. You should write at least <b>120 words</b>. You do not need to include your name or address.",
   k:[
    "Trả lời đủ 3 câu hỏi: thích gì, vướng gì, muốn khoá mới nào",
    "Giọng lịch sự với người không quen: Dear Mr Harris, I would, không viết tắt",
    "Chê nhẹ nhàng, kèm đề xuất cách sửa",
    "Từ 120 từ trở lên"
   ],
   s:"Dear Mr Harris,\n\nThank you for your email. I am glad to have the opportunity to share my opinion about the evening course.\n\nWhat I liked most was the teaching. Ms Collins always prepared interesting activities, and she gave each of us personal advice on our pronunciation. As a result, I now feel much more confident when I speak to foreign customers at work.\n\nHowever, there was one problem. The class started at 5.30 p.m., and many of us came straight from the office. I was often late because of the traffic and missed the first activity. Perhaps you could consider starting at 6 p.m. instead. In addition, the air conditioner in Room 4 was rather noisy, which made the listening exercises difficult.\n\nAs for next year, I would be very interested in a course on business writing, since I have to write emails and short reports in English every week. A weekend class would suit me best.\n\nThank you again for a useful course. I look forward to hearing about your new programme.\n\nYours sincerely,\nMinh"
  },
  {
   n:"Task 2",
   min:250,
   p:"Read the following text from an article about tourism.<blockquote>Every year, millions of visitors travel to small towns and natural areas that were almost unknown a generation ago. Tourism brings money and jobs to these places, but it also changes them for ever.</blockquote>Write an essay to an educated reader to discuss the <b>effects of tourism on local communities</b>. Include reasons and any relevant examples to support your answer. You should write at least <b>250 words</b>.",
   k:[
    "Nói về tác động lên người dân địa phương, không lạc sang lợi ích của người đi du lịch",
    "Có cả tác động tốt và xấu, mỗi mặt 2 ý có ví dụ",
    "Có câu nối giữa các ý: Firstly, In addition, On the other hand",
    "Từ 250 từ trở lên"
   ],
   s:"Tourism has become one of the largest industries in the world, and even remote villages now welcome visitors from many countries. This development affects the people who live in these places in both positive and negative ways.\n\nThe most obvious benefit is economic. Tourists need beds, meals, transport and guides, and all of these create work for local people. In Hoi An, for example, many families who used to depend on fishing now run small hotels, cafés or tailor shops. As a result, young people no longer have to move to big cities to find a job. Furthermore, tourism can help to protect traditions. When visitors are willing to pay for handmade lanterns or folk music performances, the craftsmen and artists have a reason to continue their work and to teach it to their children.\n\nOn the other hand, the arrival of large numbers of visitors can make daily life harder. Prices often rise quickly, since shops and landlords can earn more from tourists than from their neighbours. In some old towns, residents have been forced to leave because they can no longer afford the rent. Another serious problem is the pressure on the environment. Beaches and rivers may be polluted by waste from hotels, and limited supplies of clean water have to be shared with thousands of guests.\n\nIn conclusion, tourism brings jobs and gives new life to local culture, but it may also push up prices and damage the natural surroundings. In my opinion, the benefits can outweigh the drawbacks only if local authorities limit the number of visitors and make sure that part of the profit is spent on the community itself."
  }
 ],
 spk:{
  p1:[
   [
    "Food",
    "What kind of food do you like best?",
    "How often do you eat out, and where do you usually go?",
    "Would you like to learn to cook a foreign dish? Why?"
   ],
   [
    "Your work or studies",
    "What do you do, or what do you study?",
    "What do you find most interesting about it?",
    "What would you like to be doing in five years’ time?"
   ]
  ],
  p2:{
   s:"Your class wants to thank a teacher who is going to retire. Three gifts are suggested: <b>a photo album</b>, <b>a plane ticket for a short holiday</b>, and <b>a good watch</b>. Which one do you think is the best choice?",
   k:[
    "Nêu ngay món quà mình chọn",
    "Hai lý do gắn với người thầy sắp nghỉ hưu",
    "Nói vì sao không chọn từng món còn lại",
    "Chốt lại một câu"
   ],
   a:"If I had to choose, I would go for the photo album. First of all, it is personal. Every student in the class could add a picture and write a few words, so our teacher would have something that nobody can buy in a shop. Secondly, it suits this moment in her life. When people retire, they like to look back, and an album full of faces and memories would remind her that her work mattered.<br>A plane ticket sounds exciting, but it is expensive, and we do not know when she is free or where she would like to go. As for the watch, it is useful. However, she probably has one already, and a watch seems a strange gift for someone who no longer has to worry about the time.<br>For these reasons, I believe the photo album is the best choice for our teacher."
  },
  p3:{
   s:"Learning a foreign language brings many benefits.",
   m:[
    "Gives better job opportunities",
    "Helps people understand other cultures",
    "Trains the memory",
    "your own ideas"
   ],
   f:[
    "At what age should children start to learn a foreign language?",
    "Is it possible to learn a language well without going abroad?",
    "Will translation apps make language learning unnecessary?"
   ],
   k:[
    "Mở bằng một câu nêu chủ đề và các ý sắp nói",
    "Mỗi ý: nêu, giải thích, ví dụ",
    "Thêm được ý riêng",
    "Kết một câu rồi trả lời câu hỏi phụ"
   ],
   a:"Today I would like to talk about the benefits of learning a foreign language. I will discuss three main benefits and then add one of my own.<br>To begin with, a foreign language gives us better job opportunities. Many companies in Vietnam work with foreign partners, and they often pay more to people who can communicate directly with them. My sister, for example, got her present job mainly because she speaks Japanese.<br>Next, it helps us understand other cultures. When we learn a language, we also learn how people joke, apologise and show respect. This makes us more open-minded when we meet someone different from us.<br>Another point is that it trains the memory. We have to remember new words and use them quickly, which is good exercise for the brain at any age.<br>Finally, I think learning a language makes us more patient, because we have to accept making mistakes every day.<br>To sum up, a new language is good for our career, our mind and our relationships, so the time we spend on it is never wasted."
  }
 }
},
{
 lis:[
  {
   n:"Part 1",
   d:"8 thông báo, tin nhắn ngắn. Mỗi đoạn 1 câu hỏi.",
   s:[
    {
     t:[
      [
       "Man",
       "Attention, swimmers. The large pool will close in fifteen minutes for a children’s swimming competition. The small pool will stay open until nine as normal. If you have only just arrived, please speak to reception, and you will receive a free ticket for another day."
      ]
     ],
     qs:[
      {"q":"Why is the large pool closing?","o":["There will be a sports event","It needs cleaning","There are too many swimmers","It is already nine o’clock"],"a":0,"e":"“For a children’s swimming <b>competition</b>” = sports event. Chín giờ là giờ đóng cửa của bể nhỏ."}
     ]
    },
    {
     t:[
      [
       "Woman",
       "Hello, this is a message for Mr Bao from Green Street Clinic. Your test results are back, and there is nothing to worry about. Doctor Lee would still like to see you once more in three months. There is no need to call us now. We will send you a reminder by text message."
      ]
     ],
     qs:[
      {"q":"What does Mr Bao need to do now?","o":["Nothing","Take another test","Call the clinic","Send a text message"],"a":0,"e":"“There is <b>no need to call us now</b>”, phòng khám sẽ tự nhắn nhắc lịch. Gọi và nhắn tin đều được nhắc tới nhưng không phải việc của ông Bảo."}
     ]
    },
    {
     t:[
      [
       "Man",
       "Good morning, and welcome to the old town bus tour. The full trip takes ninety minutes, but you may get off at any of the twelve stops and catch a later bus. Buses come every twenty minutes. Please keep your ticket, because the driver will ask to see it each time you get on."
      ]
     ],
     qs:[
      {"q":"Why must passengers keep their tickets?","o":["They need them to enter the museums in the city","They will get some money back","They have to show them when they board again","They can use them on the following day"],"a":2,"e":"“The driver will <b>ask to see it each time you get on</b>”."}
     ]
    },
    {
     t:[
      [
       "Woman",
       "Hi, this is Anna from the phone shop. We have looked at your screen, and it can be repaired. The new part will arrive on Thursday, so your phone should be ready on Friday afternoon. It will cost sixty dollars, not eighty as I told you before."
      ]
     ],
     qs:[
      {"q":"What has changed since Anna last spoke to the customer?","o":["The day the part arrives","The price of the repair","The address of the shop","The part that is broken"],"a":1,"e":"“Sixty dollars, <b>not eighty as I told you before</b>”: giá thay đổi. Thứ Năm và thứ Sáu là thông tin mới, không phải thay đổi."}
     ]
    },
    {
     t:[
      [
       "Man",
       "Dear residents, the lift in building B will be out of service on Saturday from eight in the morning until noon. If you are expecting a large delivery, please ask the company to come in the afternoon. We are sorry for the trouble."
      ]
     ],
     qs:[
      {"q":"What are residents advised to do?","o":["Use the lift in another building","Arrange deliveries for after midday","Report problems with the lift","Stay at home on Saturday"],"a":1,"e":"Thang máy hỏng tới trưa nên “ask the company to <b>come in the afternoon</b>” = after midday."}
     ]
    },
    {
     t:[
      [
       "Woman",
       "Before we start the conference, just one small change to the programme. Professor Adams has missed her flight, so her talk will be this afternoon at three. Doctor Khan has kindly agreed to speak first. Lunch will still be served at half past twelve in the garden room."
      ]
     ],
     qs:[
      {"q":"What do we learn about Doctor Khan?","o":["He has missed his flight","He will speak at three o’clock","He will speak earlier than planned","He is organising the lunch"],"a":2,"e":"“Has kindly agreed to <b>speak first</b>”: đổi chỗ cho giáo sư Adams, người lỡ chuyến bay."}
     ]
    },
    {
     t:[
      [
       "Man",
       "Hey Lan, it is Mike. I know I promised to help you move house on Sunday, but I have hurt my back and the doctor says I must not lift anything. My brother has a van, though, and he is happy to drive for you. Shall I give him your number?"
      ]
     ],
     qs:[
      {"q":"What does Mike offer to do?","o":["Drive the van himself","Put Lan in touch with his brother","Carry some of the lighter boxes","Change the day of the move"],"a":1,"e":"“Shall I <b>give him your number</b>?” = kết nối Lan với anh trai. Người lái xe là anh trai Mike."}
     ]
    },
    {
     t:[
      [
       "Woman",
       "Are you looking for a job this summer? Sunny Days camp needs twenty young people to work with children aged six to ten. You do not need any experience, but you must be able to swim and you must be free for the whole of July. Apply online before the end of May."
      ]
     ],
     qs:[
      {"q":"What is necessary to get this job?","o":["Being free in May","Being able to swim","Having worked with children","Being under twenty"],"a":1,"e":"“You <b>must be able to swim</b>”. Kinh nghiệm thì “do not need”; 20 là số người cần tuyển; tháng 5 là hạn nộp."}
     ]
    }
   ]
  },
  {
   n:"Part 2",
   d:"3 đoạn hội thoại. Mỗi đoạn 4 câu hỏi.",
   s:[
    {
     n:"Hội thoại 1: bạn cùng nhà chia việc",
     t:[
      ["Kate","Huy, do you have a minute? I think we need to talk about the kitchen."],
      ["Huy","Oh dear. Is it the dishes again? I was going to wash them after my shower."],
      [
       "Kate",
       "They have been there since Tuesday. It is not only you, though. Tom never takes the rubbish out, and I always forget to buy soap."
      ],
      ["Huy","So what do you suggest? A list on the fridge?"],
      [
       "Kate",
       "We tried that last year, and nobody looked at it after the first week. I was thinking that each of us could own one job, every week, for ever. Then nobody can say it was not their turn."
      ],
      ["Huy","That makes sense. I do not mind cooking, actually. I find it relaxing after work."],
      ["Kate","Really? If you cook dinner on weekdays, I will wash up and do the shopping."],
      ["Huy","Deal. And Tom could do the rubbish and the bathroom."],
      ["Kate","He will not be happy about the bathroom."],
      ["Huy","He has the biggest bedroom, and he pays the same rent as us. He cannot complain."],
      ["Kate","Good point. Shall we tell him tonight?"],
      [
       "Huy",
       "He is at his parents’ house until tomorrow. Let us have breakfast together on Saturday and discuss it then. It is easier to talk about cleaning when there are pancakes on the table."
      ],
      ["Kate","Only if you are making them."]
     ],
     qs:[
      {"q":"What does Kate say about the list on the fridge?","o":["It was too long","Tom took it down","People stopped using it","It was Huy’s idea"],"a":2,"e":"“<b>Nobody looked at it after the first week</b>”."},
      {"q":"What is Kate’s plan?","o":["Each person always does the same job","They pay someone to clean","They clean the house together every weekend","They change jobs every week"],"a":0,"e":"“Each of us could <b>own one job, every week, for ever</b>”: cố định, không xoay vòng."},
      {"q":"Why does Huy think Tom should clean the bathroom?","o":["Tom does not know how to cook","Tom is good at cleaning","Tom has a better room for the same rent","Tom uses the bathroom more than they do"],"a":2,"e":"“He has the <b>biggest bedroom</b>, and he <b>pays the same rent</b> as us”."},
      {"q":"When will they speak to Tom?","o":["On Saturday morning","That evening","The following day","On Tuesday"],"a":0,"e":"Kate đề nghị tối nay, nhưng Tom vắng tới mai, nên chốt “<b>breakfast together on Saturday</b>”."}
     ]
    },
    {
     n:"Hội thoại 2: ở công ty du lịch",
     t:[
      ["Agent","Good afternoon. How can I help you?"],
      [
       "Customer",
       "I would like to take my parents to the mountains for their wedding anniversary. They have been married for forty years."
      ],
      ["Agent","How wonderful! When are you thinking of going?"],
      ["Customer","The anniversary is on the tenth of December, but I can only take time off from the fourteenth."],
      [
       "Agent",
       "That is better, in fact. The first two weeks of December are our busiest time. From the fourteenth, prices go down by about twenty percent."
      ],
      ["Customer","Great. My father has a bad knee, so we cannot do any long walks."],
      [
       "Agent",
       "Then I would not recommend the hiking tour. We have a four-day train tour. You see the valleys from the window, and there is a cable car to the top."
      ],
      ["Customer","That sounds perfect for him. My mother gets cold easily, though."],
      ["Agent","The hotel has heated rooms and a hot spring. She may never want to leave."],
      ["Customer","And what about food? She does not eat meat."],
      ["Agent","I will make a note for the hotel. Now, do you want one room or two?"],
      ["Customer","Two, please. Their room should have a view. I do not need one."],
      [
       "Agent",
       "That comes to nine hundred dollars for the three of you. We ask for a third of it today, and the rest one week before you leave."
      ],
      ["Customer","Fine. Can you keep it secret, please? If you need anything, call me, and not the home number."]
     ],
     qs:[
      {"q":"Why does the customer choose to travel from the fourteenth?","o":["It is the exact anniversary","She cannot leave work before then","The weather is better then","The hotel has no free rooms until then"],"a":1,"e":"“I can <b>only take time off from the fourteenth</b>”. Ngày kỷ niệm là mùng 10. Giá rẻ là điều cô biết sau đó."},
      {"q":"Why is the train tour suitable for the father?","o":["He enjoys taking photographs","He cannot walk very far","He is afraid of cable cars","He does not like the cold"],"a":1,"e":"“My father has <b>a bad knee</b>, so we cannot do any long walks”. Người sợ lạnh là mẹ."},
      {"q":"How much will the customer pay today?","o":["Three hundred dollars","Four hundred dollars","Nine hundred dollars","Six hundred dollars"],"a":0,"e":"Tổng 900, trả trước “<b>a third</b>” = 300."},
      {"q":"What does the customer ask the agent to do at the end?","o":["Call her parents to confirm","Book a room with a view for her","Contact only her","Send the tickets to her home"],"a":2,"e":"“Keep it secret … <b>call me, and not the home number</b>”: chuyến đi là bất ngờ cho bố mẹ. Phòng có cảnh đẹp là cho bố mẹ."}
     ]
    },
    {
     n:"Hội thoại 3: sinh viên xin gia hạn bài",
     t:[
      ["Student","Professor Hill, may I ask you something about the survey project?"],
      ["Professor","Of course, Trang. How is it going?"],
      [
       "Student",
       "Not very well. I sent my questions to two hundred students, and only twenty-three have answered."
      ],
      ["Professor","That is a common problem. How long does it take to complete?"],
      ["Student","About fifteen minutes. There are forty questions."],
      [
       "Professor",
       "Well, there is your answer. Would you spend fifteen minutes on a stranger’s survey between two classes?"
      ],
      ["Student","Probably not. But I need all that information."],
      [
       "Professor",
       "Do you? Your research question is about how students travel to university. I see nine questions here about food."
      ],
      ["Student","I thought they might be interesting."],
      [
       "Professor",
       "Interesting is not the same as useful. Keep the ten questions you cannot do without. And do not only send emails. Stand outside the library with a tablet, smile, and ask people."
      ],
      [
       "Student",
       "I am quite shy, but I will try. The thing is, the report is due next Friday. Could I have one more week?"
      ],
      [
       "Professor",
       "I can give you until the following Wednesday. That is five extra days, but the plan for your interviews must still reach me on Friday."
      ],
      ["Student","That is really helpful. Should I throw away the twenty-three answers I already have?"],
      [
       "Professor",
       "No, keep them. The questions you need are the same, so you can add the new answers to the old ones."
      ]
     ],
     qs:[
      {"q":"What is the student’s main problem?","o":["She has lost some information","She cannot find a topic","Too few people have replied","Her questions are not clear"],"a":2,"e":"Gửi 200 người mà “<b>only twenty-three have answered</b>”."},
      {"q":"What does the professor suggest about the survey?","o":["Adding questions about food","Making it much shorter","Sending it to more students","Paying students to answer"],"a":1,"e":"“Keep the <b>ten questions</b> you cannot do without”: từ 40 câu còn 10. Câu về đồ ăn là thứ cần bỏ."},
      {"q":"When must the student hand in the report?","o":["One week after next Friday","In five weeks","On the Wednesday after next Friday","Next Friday"],"a":2,"e":"Hạn cũ là thứ Sáu tới, cô xin một tuần nhưng thầy cho “until <b>the following Wednesday</b>”. Thứ Sáu là hạn nộp kế hoạch phỏng vấn."},
      {"q":"What should the student do with the answers she already has?","o":["Use them only for the interviews","Use them together with the new ones","Throw them away","Check them with the students"],"a":1,"e":"“Keep them … <b>add the new answers to the old ones</b>”."}
     ]
    }
   ]
  },
  {
   n:"Part 3",
   d:"3 bài nói, bài giảng. Mỗi bài 5 câu hỏi.",
   s:[
    {
     n:"Bài nói 1: hướng dẫn viên ở xưởng chè",
     t:[
      [
       "Guide",
       "Good morning, everybody, and welcome to the Hill Valley tea factory. My name is Duc, and my family has grown tea here for three generations. Before we go inside, let me tell you what you are going to see. All tea, whether it is green, black or white, comes from the same plant. The difference is in what happens after the leaves are picked. For green tea, we heat the leaves within a few hours, and this keeps them green. For black tea, we leave them in the air until they turn dark. My grandfather used to say that green tea is a photograph and black tea is a story. The picking is still done by hand, and it is harder than it looks. A good worker takes only the top two leaves and the bud, and collects about twenty kilos in a day. That becomes just four or five kilos of dry tea. Machines are faster, but they cut old leaves as well, and the taste is not so fine. We use machines only on the lower fields, for the tea that goes into bags. In a moment we will walk through the drying room. It is very warm in there, so if you feel unwell, please tell me, and you can wait in the garden. Please do not touch the leaves, because even a little soap or perfume on your hands can change the taste. After that comes the best part. You will try five different teas, and I will ask you to guess which one is the most expensive. In six years, only two visitors have been right, and one of them was a child. The shop is on your left at the end. You do not have to buy anything, but the tour is free, and the shop is what keeps us going."
      ]
     ],
     qs:[
      {"q":"According to Duc, what makes teas different from each other?","o":["The kind of plant that is used","The age of the workers","Where the plants grow","How the leaves are treated"],"a":3,"e":"Cùng một loại cây; “the difference is in <b>what happens after the leaves are picked</b>”."},
      {"q":"Why is most of the picking done by hand?","o":["It protects the lower fields","It gives a better taste","It is quicker","It is cheaper than using machines"],"a":1,"e":"Máy nhanh hơn nhưng cắt cả lá già, “<b>the taste is not so fine</b>”."},
      {"q":"Why must visitors not touch the leaves?","o":["Their hands could affect the flavour","The leaves are dry and easily broken","They might take some home","The leaves are very hot"],"a":0,"e":"“Even a little <b>soap or perfume on your hands can change the taste</b>”."},
      {"q":"What does Duc say about guessing the most expensive tea?","o":["The winner receives a prize","Children always win","It is done before the tour","Very few people get it right"],"a":3,"e":"“In six years, <b>only two visitors</b> have been right”. Có một em nhỏ đoán đúng, không phải lúc nào cũng vậy."},
      {"q":"What does Duc suggest at the end?","o":["The tour will no longer be free next year","The shop is going to close","Visitors must buy something","Sales in the shop pay for the tours"],"a":3,"e":"Tour miễn phí và “<b>the shop is what keeps us going</b>”. “You do not have to buy anything” nên không bắt buộc."}
     ]
    },
    {
     n:"Bài nói 2: điện thoại và sự tập trung",
     t:[
      [
       "Speaker",
       "Thank you for inviting me to your school. I would like to begin with a question. Where is your phone right now? If it is on the table in front of you, it may already be making you less clever. Let me explain. In one well-known study, students took a test in three groups. The first group had their phones on the desk, the second in a bag, and the third in another room. All the phones were silent. The students whose phones were in another room did best. The others said that they had not thought about their phones at all, but the results suggest that part of the brain was busy trying not to look. When we do look, the cost is even higher. After an interruption, it can take many minutes to return to the same level of concentration. So a message that takes five seconds to read may cost you a quarter of an hour. Now, I am not here to tell you to throw your phone away. I use mine all the time, and it helped me find this school this morning. What I suggest is distance. When you study, put the phone in a different room for twenty-five minutes. Then take a five-minute break and check it if you want to. The second suggestion is to turn off all notifications, except calls from your family. Apps want your attention because they earn money from it, so do not give it away for free. The third suggestion is the hardest. Leave the phone out of your bedroom, and buy a cheap alarm clock instead. Many people tell me that this small change helped them most of all, because they slept better and started the day more calmly. Try it for one week. If nothing improves, you can write to your teacher and complain about me."
      ]
     ],
     qs:[
      {"q":"Which group did best in the study?","o":["Those whose phones were in a bag","Those whose phones were on the desk","Those whose phones were in a different room","Those whose phones were turned off on the desk"],"a":2,"e":"“The students whose phones were <b>in another room did best</b>”. Mọi điện thoại đều để im lặng, không có nhóm tắt máy."},
      {"q":"What does the study suggest about the other students?","o":["They looked at their phones too often","They lied about their results","They did not understand the test","They were distracted without knowing it"],"a":3,"e":"Họ nói không nghĩ tới điện thoại, nhưng “<b>part of the brain was busy</b> trying not to look”."},
      {"q":"Why does the speaker mention finding the school?","o":["To show that phones can be useful","To explain why he was late","To describe a new application","To thank the students for their help"],"a":0,"e":"Ông nói mình không bảo vứt điện thoại đi, vì “<b>it helped me</b> find this school”."},
      {"q":"What does the speaker say about apps?","o":["They make money from people’s attention","They should all be removed","They are more useful for studying than books","They are too expensive"],"a":0,"e":"“Apps want your attention because they <b>earn money from it</b>”."},
      {"q":"Which advice have many people found most helpful?","o":["Turning off notifications","Calling their family every day","Keeping the phone out of the bedroom","Studying for twenty-five minutes"],"a":2,"e":"Đề xuất thứ ba: “this small change <b>helped them most of all</b>”. Hai lời khuyên kia có trong bài nhưng không được nói là hiệu quả nhất."}
     ]
    },
    {
     n:"Bài nói 3: bài giảng về bản đồ",
     t:[
      [
       "Lecturer",
       "Good morning. Last week we talked about how early sailors found their way. Today we turn to maps, and I want to begin with a statement that may sound strange. Every flat map of the world is wrong. It has to be. The earth is round, and you cannot flatten the skin of an orange without tearing it. So every mapmaker must decide what to keep and what to lose. The most famous example was made in 1569 by Gerardus Mercator. He designed his map for sailors, and it kept directions correct. You could draw a straight line between two ports, follow it with a compass, and arrive. The price was size. Places near the poles look far too big. On his map, Greenland seems to be about as large as Africa. In reality, Africa is about fourteen times larger. For sailors, this was not a problem. It became one when the map was hung on classroom walls, where nobody was sailing anywhere. Several generations of children grew up with a mistaken idea of the world. In the twentieth century, new maps were suggested that show the correct size, but on these the shapes of the countries are stretched. Some people hate them. My own view is that there is no best map, only a map that is right for a certain job. The map on your phone, for instance, is based on Mercator’s design, because when you are looking for a street, direction and shape matter more than the size of continents. So, the next time you see a map, do not ask whether it is true. Ask who made it, and what for. In the seminar we will compare four maps of the same city. Please bring a ruler, and read chapter six before you come."
      ]
     ],
     qs:[
      {"q":"Why does the lecturer mention an orange?","o":["To show how small the earth is","To talk about the food of sailors","To describe the colour of early maps","To explain why flat maps cannot be exact"],"a":3,"e":"“You cannot <b>flatten the skin of an orange</b> without tearing it”: ví dụ cho việc làm phẳng mặt cầu."},
      {"q":"What was Mercator’s map good for?","o":["Finding new continents","Teaching geography to young children","Comparing the size of countries","Following the right direction at sea"],"a":3,"e":"Làm cho thủy thủ, “it kept <b>directions correct</b>”. Kích thước là thứ bị sai."},
      {"q":"What does the lecturer say about Greenland?","o":["It looks much bigger than it is","It was discovered in 1569","It was missing from the map","It is nearly as large as Africa"],"a":0,"e":"Trên bản đồ <b>trông như</b> lớn bằng châu Phi, thực tế châu Phi lớn gấp khoảng 14 lần."},
      {"q":"When did Mercator’s map become a problem?","o":["When new maps were made","When sailors stopped using a compass","When it was put on phones","When it was used in schools"],"a":3,"e":"“It became one when the map was hung on <b>classroom walls</b>”."},
      {"q":"What is the lecturer’s opinion about maps?","o":["All maps should show the correct size","Modern maps are the most accurate","Old maps should not be used any more","A good map is one that suits its purpose"],"a":3,"e":"“There is no best map, only a map that is <b>right for a certain job</b>”."}
     ]
    }
   ]
  }
 ],
 rea:[
  {
   n:"Passage 1",
   t:"London’s penny universities",
   p:[
    "In the middle of the seventeenth century, a new drink arrived in England. It was black, bitter and hot, and one early visitor compared its taste to old shoes. Even so, within a few decades coffee houses could be found on almost every important street in London. For one penny, a customer could buy a cup of coffee, sit at a long wooden table and stay as long as he liked. Newspapers were provided free of charge. Because so much could be learned there for so little money, people began to call these places “penny universities”.",
    "What made the coffee house different was not the coffee but the company. In most parts of English life, people were expected to know their place. In a coffee house, a lord might find himself sitting beside a shopkeeper, and the rules on the wall said that nobody had to give up his seat to a more important person. Strangers were expected to talk to each other. The usual greeting to a new arrival was “What news have you?” Women, however, were generally not welcome as customers, although some of the houses were owned and run by <b>them</b>.",
    "Before long, each house attracted its own type of customer. Scientists met at the Grecian, where they are said to have cut up a dolphin on one of the tables. Poets went to Will’s. Ship owners and sea captains preferred the coffee house of Edward Lloyd near the river, since he collected reliable news about ships. Businessmen who were willing to share the risk of a voyage sat there and signed their names under the details. From this habit grew Lloyd’s of London, which is still one of the most famous insurance markets in the world.",
    "Not everybody was pleased. Doctors argued about whether the drink was healthy. In 1674 a group claiming to speak for the wives of London published a complaint that coffee kept their husbands away from home and made them talk too much. The king had a different worry. Charles II believed that people who gathered to drink coffee also gathered to criticise him, and in December 1675 he ordered all the coffee houses to close. The public reaction was so <b>furious</b> that he changed his mind after only a few days.",
    "In the end, it was not the law that defeated the coffee house. In the eighteenth century, tea became cheaper and could easily be prepared at home. Some of the best-known houses turned into private clubs, where members paid a high fee and strangers were kept out. Others became ordinary restaurants. Today coffee shops are again on every corner, and they still offer a warm seat for the price of a drink. But most of the customers sit alone with a screen, and anyone who greeted a stranger with “What news have you?” would probably get a very odd look."
   ],
   qs:[
    {"q":"What is the passage mainly about?","o":["The way coffee was first brought to England by ship","The rise and decline of a type of meeting place","The health effects of coffee","The history of universities in London"],"a":1,"e":"Bài kể quán cà phê ra đời, đông khách, bị phản đối rồi tàn: <b>rise and decline</b>. “Universities” chỉ là biệt danh."},
    {"q":"Why were coffee houses called “penny universities”?","o":["University teachers owned most of them","Students did not have to pay","Lessons were given every day","People could learn a lot there cheaply"],"a":3,"e":"“Because <b>so much could be learned there for so little money</b>”."},
    {"q":"What did the rules on the wall show?","o":["All customers were treated equally","Talking to strangers was not allowed","Seats had to be booked","Only rich people could sit down"],"a":0,"e":"“<b>Nobody had to give up his seat</b> to a more important person”."},
    {"q":"The word “<b>them</b>” in paragraph 2 refers to","o":["houses","customers","women","strangers"],"a":2,"e":"“<b>Women</b> … were not welcome as customers, although some of the houses were owned and run by them”."},
    {"q":"Why did ship owners go to Edward Lloyd’s coffee house?","o":["They wanted to meet scientists","They could get trustworthy information there","Lloyd himself owned a large number of ships","It was the cheapest one in London"],"a":1,"e":"“He collected <b>reliable news</b> about ships”. Reliable = trustworthy."},
    {"q":"What can be inferred about Lloyd’s of London?","o":["It was started by the king","It used to sell coffee and food to sailors","It took its name from a coffee house owner","It no longer exists"],"a":2,"e":"Thói quen ở quán của <b>Edward Lloyd</b> phát triển thành Lloyd’s of London: tên lấy từ chủ quán. Nó “still” hoạt động."},
    {"q":"Why did Charles II want to close the coffee houses?","o":["He was worried about people’s health","He wanted men to go home to their wives","He preferred tea to coffee","He thought people spoke against him there"],"a":3,"e":"Vua tin rằng người ta “gathered to <b>criticise him</b>”. Sức khoẻ là chuyện bác sĩ, về nhà là chuyện các bà vợ."},
    {"q":"The word “<b>furious</b>” in paragraph 4 is closest in meaning to","o":["very happy","very quiet","very slow","very angry"],"a":3,"e":"Phản ứng mạnh tới mức vua đổi ý sau vài ngày: <b>giận dữ</b>."},
    {"q":"According to paragraph 5, what was one reason for the end of the old coffee houses?","o":["Clubs started to sell coffee","The government raised the price of coffee","People could make another drink at home","Restaurants refused to serve strangers"],"a":2,"e":"Trà rẻ hơn và “could easily be <b>prepared at home</b>”."},
    {"q":"What does the writer suggest about modern coffee shops?","o":["They will soon disappear","They have better coffee","They are less sociable than the old ones","They are more expensive than the old ones"],"a":2,"e":"Khách ngồi <b>một mình với màn hình</b>, chào người lạ thì bị nhìn lạ: kém giao lưu hơn."}
   ]
  },
  {
   n:"Passage 2",
   t:"Volunteers with suitcases",
   p:[
    "Every year, a large number of young people travel to poorer countries in order to combine a holiday with some useful work. They paint schools, teach English for a few weeks or look after baby animals. The travel companies that organise these trips describe them as a chance to “change lives”. The industry has grown quickly, and it has also attracted growing criticism. The question many people now ask is simple: whose lives are being changed?",
    "Supporters say that everybody wins. Visitors spend money in villages that ordinary tourists never see, and they go home with a better understanding of how other people live. Some of them later choose careers in medicine, teaching or aid work because of what they experienced. Local children have the opportunity to practise English and to meet someone from another part of the world. For small organisations with very little money, a group of enthusiastic helpers who pay their own costs can be extremely valuable.",
    "The critics point to a different side of the story. Most volunteers are not trained for the work they are given, and they do not stay long enough to learn it. There are reports of walls built so badly by students during the day that local workers had to rebuild <b>them</b> at night. Even when the work is good, it may take a paid job away from someone who lives there. The cost of flying one volunteer across the world could often pay a local builder’s wages for several months.",
    "The strongest criticism concerns children’s homes. Studies in several countries have shown that many of the children in such homes are not orphans at all. Their parents are alive but poor, and they have been persuaded to send their children away because homes full of children bring visitors, and visitors bring money. Moreover, the children become attached to one friendly stranger after another, only to be <b>abandoned</b> each time the holiday ends. For these reasons, a number of governments and travel companies no longer support visits of this kind.",
    "This does not mean that the wish to help is wrong. What matters is how the help is given. Experts advise volunteers to ask some direct questions before they pay. Did the local community ask for this project? Would I be allowed to do this job at home? What happens to the work after I leave? A nurse who spends six months training other nurses will probably leave something lasting behind. A teenager without any skills might do more good by travelling as an ordinary tourist, eating in family restaurants and hiring local guides. It may be a less exciting story to tell at home, but it is a more honest one."
   ],
   qs:[
    {"q":"What is the writer’s main point?","o":["Volunteering abroad helps only when it is done carefully","Volunteering abroad should be stopped","Tourists should visit more villages","Travel companies are the safest and easiest way to volunteer abroad"],"a":0,"e":"Đoạn cuối chốt: “the wish to help is not wrong. <b>What matters is how the help is given</b>”."},
    {"q":"Why does the writer ask “whose lives are being changed?”","o":["To praise the work of the companies","To suggest that volunteers may benefit more than local people","To show that the question has already been answered by researchers","To find out how many people travel"],"a":1,"e":"Câu hỏi đặt ngay sau lời quảng cáo “change lives” và chuyện bị chỉ trích: <b>nghi ngờ</b> người được lợi là ai."},
    {"q":"Which benefit is NOT mentioned in paragraph 2?","o":["Children can practise English","Visitors spend money in the villages","Some volunteers choose helpful careers","Local people learn how to run a business"],"a":3,"e":"Tiền chi ở làng, trẻ luyện tiếng Anh, chọn nghề y, dạy học đều có. <b>Học kinh doanh</b> không có."},
    {"q":"The word “<b>them</b>” in paragraph 3 refers to","o":["students","workers","walls","reports"],"a":2,"e":"“<b>Walls</b> built so badly … that local workers had to <b>rebuild</b> them”: thứ xây lại được là tường."},
    {"q":"Why does the writer mention a local builder’s wages?","o":["To show that the money could be better used","To prove that builders are badly paid","To explain why building is expensive","To advise volunteers to become builders"],"a":0,"e":"Tiền vé cho một tình nguyện viên “could often <b>pay a local builder’s wages for several months</b>”."},
    {"q":"What do the studies of children’s homes show?","o":["Many of the children have living parents","The homes receive too few visitors each year","Most of the homes are very small","The children do not like strangers"],"a":0,"e":"“Many … are <b>not orphans at all</b>. Their parents are alive but poor”."},
    {"q":"The word “<b>abandoned</b>” in paragraph 4 is closest in meaning to","o":["looked after","left behind","sent to school","given presents"],"a":1,"e":"Trẻ quý mến người lạ rồi kỳ nghỉ kết thúc, họ đi: <b>bị bỏ lại</b>."},
    {"q":"What have some governments done?","o":["Opened more homes for poor children","Paid parents to visit their children","Trained their volunteers before they travel abroad","Stopped supporting visits to children’s homes"],"a":3,"e":"“A number of governments and travel companies <b>no longer support</b> visits of this kind”."},
    {"q":"Why is the nurse in paragraph 5 a good example?","o":["She works without being paid","She has travelled to many countries","She passes on her skills to others","She stays with a local family"],"a":2,"e":"Cô “<b>training other nurses</b>” nên để lại được thứ lâu dài. Bài không nói chuyện lương."},
    {"q":"What does the writer say about a teenager without skills?","o":["He or she could help more by being a normal tourist","He or she should work in a restaurant","He or she should study nursing or teaching before going","He or she should stay at home"],"a":0,"e":"“Might do <b>more good by travelling as an ordinary tourist</b>”. Ăn ở quán gia đình, không phải làm ở quán."}
   ]
  },
  {
   n:"Passage 3",
   t:"A shorter week",
   p:[
    "When Henry Ford gave his factory workers two days off a week in 1926, many business owners thought he had lost his mind. Six days of work were normal at the time. Ford, however, had noticed that tired workers made mistakes, and he also understood that people with free time would have a reason to buy a car. Within a few decades, the five-day week had become so common that it began to look like a law of nature. Now a growing number of companies are asking whether the time has come to remove another day.",
    "The best-known model is called 100-80-100. Employees receive one hundred percent of their pay for eighty percent of their usual hours, provided that they continue to produce one hundred percent of the results. In 2022, about sixty British companies took part in a six-month trial of this arrangement. At the end of <b>it</b>, more than fifty of them decided to continue. Workers reported less stress and better sleep, and the number of people who left their jobs fell sharply. Income, on average, stayed roughly the same.",
    "How can people do the same work in fewer hours? In most offices, the answer is that a lot of time was being wasted in the first place. Companies in the trial cut long meetings, reduced the number of emails and introduced quiet periods in which nobody could be interrupted. In a sense, the free day was the reward that persuaded everyone to change bad habits. One manager remarked that he had been trying to shorten meetings for ten years, and that the promise of a free Friday had achieved it in a week.",
    "There are good reasons to be careful, though. The companies in such trials choose to take part, so they are probably already well managed and open to new ideas. Results that look impressive in a design studio may be impossible to <b>replicate</b> in a hospital or on a building site, where the work cannot simply be done faster. A nurse cannot look after patients at double speed. If hospitals shortened the week, they would have to hire more staff, and somebody would have to pay for this. Some workers also complain that four days of non-stop effort leave them exhausted, with no time for the small conversations that make a job enjoyable.",
    "Perhaps the most interesting lesson is not about the number of days at all. For a long time, being seen at one’s desk until late in the evening was regarded as proof of dedication. The trials suggest that hours are a poor measure of what people really contribute. Some firms have therefore chosen other solutions, such as shorter days or complete freedom over working times. Ford’s critics expected his company to collapse, and it did not. That does not prove that today’s reformers are right, but it should make us slow to laugh at them."
   ],
   qs:[
    {"q":"What would be the best title for this passage?","o":["Why meetings are a waste of time","The working lives of nurses","How Henry Ford built his cars","Is it time for a four-day week?"],"a":3,"e":"Đoạn 1 nêu câu hỏi bỏ thêm một ngày làm, các đoạn sau xét thử nghiệm, lý do và giới hạn: chủ đề là <b>tuần làm 4 ngày</b>."},
    {"q":"According to paragraph 1, what was one reason for Ford’s decision?","o":["The law had been changed","Workers with free time might become customers","He wanted to produce fewer cars","Other factories in the area had already done the same"],"a":1,"e":"“People with free time would have <b>a reason to buy a car</b>”."},
    {"q":"What does the phrase “like a law of nature” suggest?","o":["People thought the five-day week could never change","The government had made it a law","The five-day week was good for the environment","Scientists had studied the five-day week"],"a":0,"e":"Phổ biến tới mức ai cũng coi là <b>đương nhiên, không thể khác</b>. Đây là cách nói ví von, không phải luật thật."},
    {"q":"In the 100-80-100 model, what must employees do?","o":["Accept lower pay","Achieve as much as before","Work longer on each day","Take part in a six-month trial"],"a":1,"e":"“Provided that they <b>continue to produce one hundred percent of the results</b>”. Lương vẫn 100%."},
    {"q":"The word “<b>it</b>” in paragraph 2 refers to","o":["the year 2022","the pay","the trial","the company"],"a":2,"e":"“Took part in a six-month <b>trial</b> … At the end of it”: hết đợt thử."},
    {"q":"According to paragraph 3, why did the free day work well?","o":["It gave people a reason to change the way they worked","It allowed managers to hold longer meetings with their workers","It was always on a Monday","It made people send more emails"],"a":0,"e":"“The free day was the <b>reward that persuaded everyone to change bad habits</b>”."},
    {"q":"The word “<b>replicate</b>” in paragraph 4 is closest in meaning to","o":["repeat","refuse","imagine","measure"],"a":0,"e":"Kết quả ở studio thiết kế khó <b>lặp lại</b> ở bệnh viện, công trường."},
    {"q":"Why does the writer mention nurses?","o":["To suggest that nurses are lazy","To show that some jobs cannot be done more quickly","To prove that hospitals waste time","To explain why so many nurses decide to leave their jobs"],"a":1,"e":"“A nurse cannot look after patients <b>at double speed</b>”."},
    {"q":"What do some workers dislike about the four-day week?","o":["They have nothing to do on the free day","They have to work at weekends","They earn less money","There is little time to talk to colleagues"],"a":3,"e":"“<b>No time for the small conversations</b> that make a job enjoyable”."},
    {"q":"How does the writer feel about the four-day week?","o":["Completely convinced","Open-minded but not completely sure","Not interested","Strongly against it"],"a":1,"e":"“That does <b>not prove</b> that today’s reformers are right, but it should make us <b>slow to laugh</b> at them”: cởi mở mà vẫn dè dặt."}
   ]
  },
  {
   n:"Passage 4",
   t:"The trouble with eyewitnesses",
   p:[
    "Few moments in a court of law are as powerful as the one in which a witness points across the room and says, “That is the man.” Juries tend to trust such statements, particularly when they are made with confidence. Yet of the several hundred prisoners in the United States who have been released since 1989 because DNA tests proved their innocence, a clear majority had been identified by at least one mistaken eyewitness. In most of these cases nobody had lied. The witnesses sincerely believed what they said, and that is precisely what makes the problem so difficult to solve.",
    "The root of the difficulty lies in a popular misunderstanding of memory. We like to imagine that events are recorded in the mind as they are by a camera, and that remembering means playing the film again. Psychologists have known for decades that this picture is false. Each time we recall an event we rebuild it from fragments, filling the gaps with guesses, expectations and things we have heard since. The process is so smooth that we cannot feel the joins. A memory that is largely invented may be just as vivid as an accurate <b>one</b>.",
    "In a classic experiment of 1974, Elizabeth Loftus and John Palmer showed students films of car accidents and asked how fast the cars had been travelling when they “hit” each other. Other students were asked the same question with the verb “smashed” in place of “hit”. The second group gave noticeably higher speeds. A week later, they were also more likely to say that they had seen broken glass, although there had been none in the film. A single word in a question had been enough to alter what people believed they had seen with their own eyes.",
    "Conditions at the scene of a crime make matters worse. Fear narrows attention: a victim who is threatened with a gun may remember the weapon in detail and the face behind it hardly at all. People are also considerably less accurate when they try to recognise a stranger from an ethnic group other than their own. Later, a police officer who says “Good, you picked the right one” can turn a <b>tentative</b> guess into complete certainty. By the time the case comes to court, the witness is confident, and the jury has no way of knowing that this confidence was manufactured along the way.",
    "Fortunately, much can be done at little expense. In a growing number of places, the officer who shows photographs to a witness is not told which person is the suspect, and so cannot give any hints. Witnesses are warned that the guilty person may not be in the line at all. Their level of certainty is written down immediately, before anyone has had a chance to influence it. None of these measures will make memory perfect. What they recognise is that a memory, like a footprint or a bloodstain, is a piece of evidence that can be damaged by careless handling, and that it deserves the same degree of protection."
   ],
   qs:[
    {"q":"What is the main idea of the passage?","o":["DNA tests should replace every other kind of evidence used in court","Juries should not listen to witnesses","Eyewitness memories are easily changed and need careful treatment","Most eyewitnesses in court tell lies"],"a":2,"e":"Bài giải thích vì sao trí nhớ nhân chứng sai và cách bảo vệ nó. Đoạn 1 nói rõ “<b>nobody had lied</b>”."},
    {"q":"What does the writer say about the mistaken witnesses in paragraph 1?","o":["They refused to take tests when they were asked","They were paid by the police","They had been in prison","They thought they were telling the truth"],"a":3,"e":"“The witnesses <b>sincerely believed</b> what they said”."},
    {"q":"What is the “popular misunderstanding” of memory?","o":["It is stronger in confident people","It works like a video recording","It is made up of fragments","It becomes better with age"],"a":1,"e":"Người ta tưởng ký ức được ghi “<b>as they are by a camera</b>”. Ghép từ mảnh vụn là sự thật, không phải hiểu lầm."},
    {"q":"The word “<b>one</b>” in paragraph 2 refers to","o":["event","memory","process","film"],"a":1,"e":"“A <b>memory</b> that is largely invented may be just as vivid as an accurate one”."},
    {"q":"What did the 1974 experiment show?","o":["Students remember a short film better than an event in real life","Broken glass is easy to forget","The wording of a question can affect what people remember","People are good at judging the speed of cars"],"a":2,"e":"“<b>A single word in a question</b> had been enough to alter what people believed they had seen”."},
    {"q":"What was true about the broken glass?","o":["It made students give lower speeds","Only the first group saw it","It did not appear in the film","It was shown a week later"],"a":2,"e":"“Although there had been <b>none in the film</b>”."},
    {"q":"According to paragraph 4, what may happen when a victim sees a gun?","o":["The victim may not remember the attacker’s face","The victim may forget the weapon","The victim may remember everything clearly","The victim may become more confident in court"],"a":0,"e":"Nhớ khẩu súng rất rõ còn “<b>the face behind it hardly at all</b>”."},
    {"q":"The word “<b>tentative</b>” in paragraph 4 is closest in meaning to","o":["final","dangerous","clever","uncertain"],"a":3,"e":"Đối lập với “complete <b>certainty</b>” ngay sau: từ đoán <b>chưa chắc</b> thành chắc chắn."},
    {"q":"Why should the officer not know who the suspect is?","o":["To save money","To finish the work more quickly","To protect the officer from danger","To avoid influencing the witness"],"a":3,"e":"Không biết thì “<b>cannot give any hints</b>” = không tác động tới nhân chứng."},
    {"q":"Why does the writer compare a memory to a footprint?","o":["Both can be spoiled if they are not handled with care","Both are more reliable than photographs of the same event","Both are found at the scene of a crime","Both last for a very long time"],"a":0,"e":"“A piece of evidence that <b>can be damaged by careless handling</b>”."}
   ]
  }
 ],
 wri:[
  {
   n:"Task 1",
   min:120,
   p:"You received an email from Jack, your Australian friend. Read part of his email below.<blockquote>Guess what? My company is sending me to work in your city for a year, starting in September! I need your help. Which part of the city should I live in? How do people there usually get around? And what can I do at weekends to make friends?</blockquote>Write an email responding to Jack. You should write at least <b>120 words</b>. You do not need to include your name or address.",
   k:[
    "Trả lời đủ 3 câu hỏi: sống khu nào, đi lại thế nào, kết bạn cuối tuần ra sao",
    "Giọng thân mật, có câu chúc mừng mở đầu",
    "Mỗi lời khuyên có một lý do",
    "Từ 120 từ trở lên"
   ],
   s:"Hi Jack,\n\nWhat fantastic news! I can’t believe we’ll be living in the same city for a whole year. Congratulations on the new job!\n\nIf your office is in the centre, I’d look for a flat in Tay Ho. It’s a quiet area next to a big lake, and lots of foreigners live there, so many landlords speak English. Rents are a bit higher than in other districts, but you’ll have plenty of cafés and parks nearby.\n\nMost people here get around by motorbike. The traffic looks scary at first, though, so I’d use a ride-hailing app for the first few weeks. It’s cheap and really easy. There’s also a new metro line, which is great when it rains.\n\nAs for making friends, why don’t you join my football team? We play every Saturday morning and then have breakfast together. There are also free language exchange evenings on Sundays, where you can teach English and pick up some Vietnamese.\n\nSend me your arrival date, and I’ll come and meet you. See you in September!\n\nCheers,\nQuan"
  },
  {
   n:"Task 2",
   min:250,
   p:"Read the following text from a newspaper article.<blockquote>In many large cities, people spend one or two hours every day sitting in traffic. New roads are built every year, yet the situation does not seem to improve.</blockquote>Write an essay to an educated reader to discuss the <b>causes</b> of traffic jams in big cities and suggest some <b>solutions</b>. Include reasons and any relevant examples to support your answer. You should write at least <b>250 words</b>.",
   k:[
    "Có cả nguyên nhân và giải pháp, giải pháp ứng với nguyên nhân đã nêu",
    "4 đoạn: mở, nguyên nhân, giải pháp, kết",
    "Giọng trang trọng, không viết tắt",
    "Từ 250 từ trở lên"
   ],
   s:"Traffic jams have become a part of everyday life in most big cities. They waste time and fuel, and they also make the air unhealthy. This essay will examine the main causes of the problem and suggest some possible solutions.\n\nThere are two principal reasons why city streets are so crowded. The first is the rapid growth in the number of private vehicles. As incomes rise, more families can afford a car, and a car carrying one person takes up far more space than a seat on a bus. The second reason lies in the way cities are planned. Offices, universities and hospitals are often concentrated in the centre, while housing is built on the edge. As a result, hundreds of thousands of people have to travel in the same direction at the same time every morning.\n\nSeveral measures could improve the situation. To begin with, governments should invest in public transport rather than only in new roads. If buses and trains are frequent, clean and reliable, many people will choose to leave their cars at home. In addition, drivers could be charged a fee for entering the city centre at busy times. London and Singapore have used this method with considerable success. Finally, some universities and government offices could be moved to the suburbs, and companies could allow their staff to start work at different hours.\n\nIn conclusion, traffic jams are mainly caused by the increase in private vehicles and by poor planning. No single measure can solve the problem, but better public transport, sensible charges and more careful planning would together make our cities much more pleasant places to live."
  }
 ],
 spk:{
  p1:[
   [
    "Transport",
    "How do you usually travel to work or school?",
    "What do you like or dislike about it?",
    "Do you think more people will use public transport in the future?"
   ],
   [
    "Shopping",
    "How often do you go shopping?",
    "Do you prefer shopping online or in shops? Why?",
    "What was the last thing you bought for yourself?"
   ]
  ],
  p2:{
   s:"A foreign friend is going to spend one day in your city. Three activities are suggested: <b>visiting a history museum</b>, <b>taking a street food tour</b>, and <b>going to a shopping centre</b>. Which one do you think is the best choice?",
   k:[
    "Nêu ngay hoạt động mình chọn",
    "Hai lý do gắn với việc bạn chỉ có một ngày",
    "Nói vì sao không chọn từng hoạt động còn lại",
    "Chốt lại một câu"
   ],
   a:"I think the best choice is a street food tour. The main reason is that my friend has only one day, and food is the quickest way to get to know our culture. In three or four hours, we could try pho, spring rolls and egg coffee, and at the same time walk through the old streets and see how people live. Another reason is that it is fun and sociable. We would sit on small plastic chairs next to local people, and that is something my friend will remember for a long time.<br>A history museum is interesting, but there is a lot to read, and it could be tiring for someone who has just got off a plane. As for a shopping centre, it is comfortable and has air conditioning. However, shopping centres look almost the same everywhere, so my friend would not learn anything new.<br>That is why I would definitely choose the street food tour."
  },
  p3:{
   s:"Living in a big city has many advantages.",
   m:["More job opportunities","Better health care and education","More entertainment","your own ideas"],
   f:[
    "What are the disadvantages of living in a big city?",
    "Why do some young people move back to the countryside?",
    "How can the government make small towns more attractive?"
   ],
   k:[
    "Mở bằng một câu nêu chủ đề và các ý sắp nói",
    "Mỗi ý: nêu, giải thích, ví dụ",
    "Thêm được ý riêng",
    "Kết một câu rồi trả lời câu hỏi phụ"
   ],
   a:"My topic today is the advantages of living in a big city. In my view, there are four main advantages.<br>The first one is that there are more job opportunities. Large companies usually have their offices in big cities, so it is easier to find work or to change jobs. Most of my classmates moved to the capital after they graduated for exactly this reason.<br>The second advantage is better health care and education. The best hospitals and universities are often in the city, and when someone in the family is ill, a good hospital nearby can save a life.<br>Thirdly, there is more entertainment. After a hard week, people can go to a concert, a cinema or a football match without travelling far.<br>I would like to add that a big city brings together people from many regions. By meeting them, we become more open to new ideas.<br>In conclusion, although city life can be noisy and expensive, it offers work, good services, fun and variety, and that is why so many people choose it."
  }
 }
},
{
 lis:[
  {
   n:"Part 1",
   d:"8 thông báo, tin nhắn ngắn. Mỗi đoạn 1 câu hỏi.",
   s:[
    {
     t:[
      [
       "Woman",
       "Good evening, and welcome to the Grand Theatre. Tonight’s show will begin in five minutes. Please turn off your phones, and remember that photographs are not allowed. The part of the king, usually played by John Marsh, will be played tonight by Alan Reed. There will be one break of twenty minutes."
      ]
     ],
     qs:[
      {"q":"What is different about tonight’s show?","o":["The length of the break","The title of the play","The starting time","One of the actors"],"a":3,"e":"Vai nhà vua “<b>usually</b> played by John Marsh, will be played tonight by Alan Reed”: đổi diễn viên."}
     ]
    },
    {
     t:[
      [
       "Man",
       "Hello, this is Ben from Fresh Box. We tried to deliver your vegetables this morning, but nobody was at home. We cannot leave fresh food outside in this heat, so it is back in our fridge. You can collect it from our shop until eight tonight, or reply to this message and we will bring it again tomorrow."
      ]
     ],
     qs:[
      {"q":"Why did Ben not leave the box at the house?","o":["The address was wrong","The food might go bad","The box was too heavy","It was too late in the day"],"a":1,"e":"“We cannot leave <b>fresh food outside in this heat</b>”: sợ hỏng."}
     ]
    },
    {
     t:[
      [
       "Woman",
       "This is an announcement for visitors to the national park. The river path is closed because part of it has fallen into the water after the storm. You can still reach the waterfall by the forest path, but it is steeper and takes about an hour longer. Please wear good shoes and take plenty of water."
      ]
     ],
     qs:[
      {"q":"What are visitors told about the forest path?","o":["It is more suitable for small children","It is closed after the storm","It takes more time than the river path","It does not go to the waterfall"],"a":2,"e":"“Takes about <b>an hour longer</b>”. Đường bị đóng là đường ven sông."}
     ]
    },
    {
     t:[
      [
       "Man",
       "Hi, Mum. I have good news. I passed my driving test this morning! It was my third try, and I was so nervous that my hands were shaking. I am going out with my friends to celebrate, so do not wait for me for dinner. I will tell you everything when I get home."
      ]
     ],
     qs:[
      {"q":"Why is the man calling his mother?","o":["To ask her to pick him up","To invite her to dinner","To tell her about his success","To say that he failed a test"],"a":2,"e":"“I <b>passed</b> my driving test” = thành công. Lần thứ ba mới đậu nhưng lần này không trượt."}
     ]
    },
    {
     t:[
      [
       "Woman",
       "Attention, all staff. The fire alarm will be tested at eleven this morning. The bell will ring for about one minute. You do not need to leave the building. If the bell rings at any other time today, it is not a test, and you should go straight to the car park."
      ]
     ],
     qs:[
      {"q":"What should staff do if they hear the alarm at two o’clock?","o":["Wait for one minute","Stay at their desks","Call the security office","Leave the building"],"a":3,"e":"Kiểm tra chỉ lúc 11 giờ. Chuông lúc khác “is <b>not a test</b> … go straight to the car park”."}
     ]
    },
    {
     t:[
      [
       "Man",
       "Thank you for calling the National Library. We are open from Tuesday to Sunday, nine to six. If you want to renew a book, press one. If you would like to join the library, please visit us in person with an identity card and a photograph. For all other questions, please stay on the line."
      ]
     ],
     qs:[
      {"q":"How can a person become a member of the library?","o":["By filling in an online form","By going there","By waiting on the line","By pressing one"],"a":1,"e":"“Please <b>visit us in person</b>”. Bấm phím một là gia hạn sách."}
     ]
    },
    {
     t:[
      [
       "Woman",
       "And now the weather for the weekend. Saturday will begin with some fog, but by late morning the sun will come out, and it will be a lovely afternoon. Sunday looks very different, with strong winds and rain all day. So if you are planning a picnic, you know which day to choose."
      ]
     ],
     qs:[
      {"q":"When does the speaker think people should have a picnic?","o":["On Saturday morning","On Sunday afternoon","On Saturday afternoon","On Sunday morning"],"a":2,"e":"Sáng thứ Bảy có sương mù, “<b>a lovely afternoon</b>”; Chủ nhật mưa gió cả ngày."}
     ]
    },
    {
     t:[
      [
       "Man",
       "Hi Susan, this is Mark from work. I have just read your report, and it is excellent. The only thing missing is a short summary at the beginning, because the director never reads more than the first page. Could you add one before the meeting tomorrow? Half a page would be enough."
      ]
     ],
     qs:[
      {"q":"What does Mark ask Susan to do?","o":["Write a new report for the director","Add a short part to her report","Make her report shorter","Meet the director"],"a":1,"e":"Thiếu “a short <b>summary</b> at the beginning … Could you <b>add one</b>?”. Nửa trang là độ dài phần tóm tắt, không phải cả báo cáo."}
     ]
    }
   ]
  },
  {
   n:"Part 2",
   d:"3 đoạn hội thoại. Mỗi đoạn 4 câu hỏi.",
   s:[
    {
     n:"Hội thoại 1: phỏng vấn ở quán cà phê",
     t:[
      ["Manager","Hello, you must be Ngoc. Thanks for coming in. Have you worked in a café before?"],
      [
       "Ngoc",
       "Not in a café, but I worked in a bookshop for two years. I am used to busy weekends and to customers who cannot decide what they want."
      ],
      [
       "Manager",
       "That is useful. We can teach you to make coffee in a week, but it is hard to teach someone to be patient. Why did you leave the bookshop?"
      ],
      ["Ngoc","It closed in March. The owner retired, and nobody wanted to take over."],
      ["Manager","I am sorry to hear that. I used to buy my school books there. So, when could you work?"],
      ["Ngoc","I have lectures on weekday mornings, so afternoons, evenings and weekends."],
      ["Manager","What I really need is someone for the early shift at weekends. It starts at half past six."],
      ["Ngoc","That is fine. I get up early anyway to go running."],
      [
       "Manager",
       "Good. The pay is four dollars an hour for the first month, and four fifty after that. You also get a free meal on each shift."
      ],
      ["Ngoc","Could I ask about exams? I have two weeks of exams in June."],
      [
       "Manager",
       "Just tell me a month before, and we will find someone to replace you. We have three other students here, so we understand."
      ],
      ["Ngoc","That sounds great. When would I start?"],
      [
       "Manager",
       "Come this Saturday and try one shift. We will pay you for it. If we are both happy at the end of the day, the job is yours."
      ]
     ],
     qs:[
      {"q":"What does the manager like about Ngoc’s experience?","o":["She knows how to make coffee","She has managed a small shop on her own before","She knows a lot about books","She has learned to be patient with customers"],"a":3,"e":"“It is hard to teach someone to be <b>patient</b>”, còn pha cà phê thì dạy một tuần là xong."},
      {"q":"Why did Ngoc leave her last job?","o":["The shop stopped doing business","She wanted higher pay","She did not like the owner","She had to prepare for exams"],"a":0,"e":"“<b>It closed</b> in March. The owner retired”."},
      {"q":"When will Ngoc probably work?","o":["On Saturday and Sunday mornings","On weekday mornings","On weekday evenings","On Friday nights"],"a":0,"e":"Quản lý cần “<b>the early shift at weekends</b>” và Ngọc đồng ý. Sáng trong tuần cô phải đi học."},
      {"q":"What will happen this Saturday?","o":["Ngoc will have a second interview","Ngoc will sign a contract","Ngoc will do a paid trial shift","Ngoc will meet the other students"],"a":2,"e":"“<b>Try one shift. We will pay you for it</b>”. Có nhận hay không tính sau hôm đó."}
     ]
    },
    {
     n:"Hội thoại 2: vợ chồng bàn chuyện nuôi chó",
     t:[
      ["Lisa","Look at this picture, Paul. She is two years old, and she needs a home."],
      ["Paul","She is beautiful. But I thought we agreed on a cat, because we are out all day."],
      ["Lisa","We did. But I am going to work from home three days a week from next month, remember?"],
      ["Paul","That is true. What about the other two days? A dog cannot be alone for nine hours."],
      ["Lisa","My father has offered to come. He has been looking for a reason to walk more since his operation."],
      ["Paul","He told you that? He told me he hates dogs!"],
      [
       "Lisa",
       "He hates small dogs that make a lot of noise. This one is big and quiet. The animal centre says that she almost never barks."
      ],
      ["Paul","Big means expensive. How much does she eat?"],
      ["Lisa","About forty dollars a month. And the centre has already paid for her injections."],
      ["Paul","Hmm. And holidays? We have booked Thailand in August."],
      ["Lisa","The neighbours will take her if we look after their fish at New Year."],
      ["Paul","You have thought of everything, have you not? How long have you been planning this?"],
      ["Lisa","Only since Monday. So, can we at least go and meet her?"],
      ["Paul","We can visit on Sunday. But I am not promising anything."],
      ["Lisa","That is what you said about the piano, and now you play it every night."]
     ],
     qs:[
      {"q":"Why did the couple first decide to get a cat?","o":["Their flat is too small","A cat is cheaper to feed than a dog","Paul does not like dogs","They were not at home during the day"],"a":3,"e":"“We agreed on a cat, <b>because we are out all day</b>”."},
      {"q":"Why does Lisa’s father want to help?","o":["He loves small dogs","He used to have a dog","He lives next door","He needs more exercise"],"a":3,"e":"“He has been looking for <b>a reason to walk more</b> since his operation”."},
      {"q":"What have the neighbours agreed to do?","o":["Take the dog for walks every day","Look after the dog in August","Travel with them to Thailand","Give them some fish"],"a":1,"e":"Tháng Tám hai người đi Thái Lan, “the neighbours <b>will take her</b>”. Trông cá là việc Lisa làm lại cho họ."},
      {"q":"What does Lisa suggest about Paul at the end?","o":["He never keeps his promises","He should play the piano less","He often changes his mind and enjoys the result","He is too busy with his work to look after a pet"],"a":2,"e":"Chuyện đàn piano: lúc đầu anh cũng không hứa gì, giờ <b>tối nào cũng chơi</b>. Ý là rồi anh cũng sẽ thích chó."}
     ]
    },
    {
     n:"Hội thoại 3: sinh viên muốn đổi ngành",
     t:[
      ["Counsellor","Hello, Khoa. Your email said that you want to change your major. Tell me more."],
      [
       "Student",
       "I am in my second year of accounting, and I am not enjoying it. I would like to move to graphic design."
      ],
      ["Counsellor","I see. Are you having difficulty with the courses?"],
      [
       "Student",
       "No, my marks are fine. It is just that I spend all my free time drawing, and I count the minutes in every accounting class."
      ],
      ["Counsellor","What do your parents think?"],
      [
       "Student",
       "I have not told them yet. My father is an accountant, and he has always hoped that I would join his company."
      ],
      [
       "Counsellor",
       "You should talk to them soon. Now, there are some practical points. If you change now, only about half of your credits will count, so you would need one more year."
      ],
      ["Student","I expected that. Is there any other way?"],
      [
       "Counsellor",
       "There is. You could stay in accounting and take design as a minor. You would graduate on time, and you would find out what design is really like. Drawing for fun is not the same as drawing for a client who changes his mind five times."
      ],
      ["Student","I had not thought of that. Would I be able to change later, if I still wanted to?"],
      [
       "Counsellor",
       "Yes, until the end of this academic year. My advice is to take one design course this term and then decide. Professor Mai teaches an introduction on Thursdays."
      ],
      ["Student","That feels less frightening. How do I sign up?"],
      [
       "Counsellor",
       "You need her signature first. Go and see her this week, because the class is nearly full. Then bring the form back to me."
      ]
     ],
     qs:[
      {"q":"Why does Khoa want to change his major?","o":["He is not interested in his subject","He wants to graduate sooner","His marks are too low","His father advised him to"],"a":0,"e":"“I am <b>not enjoying it</b> … I count the minutes”. Điểm thì vẫn ổn."},
      {"q":"What would happen if Khoa changed now?","o":["He would have to study for longer","He would lose all his credits","He would need to pass a drawing test","He would have to pay more for each course"],"a":0,"e":"Chỉ khoảng nửa số tín chỉ được tính, “you would need <b>one more year</b>”. Không mất hết."},
      {"q":"What does the counsellor say about drawing for a client?","o":["It pays very well","It is different from drawing as a hobby","It is easier than accounting","It takes about five years to learn well"],"a":1,"e":"“Drawing for fun is <b>not the same as</b> drawing for a client”."},
      {"q":"What should Khoa do first?","o":["Get a signature from Professor Mai","Tell his father’s company","Bring the form to the counsellor","Finish the academic year"],"a":0,"e":"“You need <b>her signature first</b>”, rồi mới mang đơn về cho cô tư vấn."}
     ]
    }
   ]
  },
  {
   n:"Part 3",
   d:"3 bài nói, bài giảng. Mỗi bài 5 câu hỏi.",
   s:[
    {
     n:"Bài nói 1: tình nguyện cứu rùa biển",
     t:[
      [
       "Speaker",
       "Good afternoon. My name is Thao, and last summer I spent a month on a small island helping to protect sea turtles. I am here to tell you what it was really like, because the photographs show only the nice part. We worked at night. Turtles come up onto the beach in the dark to lay their eggs, so we walked along the sand from nine in the evening until four in the morning. We could not use torches, only a weak red light, because bright light frightens the mothers. When we found a nest in a dangerous place, for example too close to the water, we dug up the eggs very carefully and moved them. There are about a hundred eggs in each nest, and you must not turn them over, or the baby inside may die. During the day it was too hot to sleep well, there was no internet, and we ate rice and fish at every meal. On the fifth day I cried and wanted to go home. What changed my mind was the first group of babies. They came out of the sand just before sunrise, each one as small as a biscuit, and ran to the sea. We are told that perhaps one in a thousand will grow up. I remember thinking that if we had moved ten nests, we might have saved one adult turtle. Some people would say that is a poor result for a month of hard work. For me it was enough. If you want to join, you need to be over eighteen and in good health. You do not need to study biology. The most important thing is that you can stay calm when you are tired. Applications open in February, and last year there were nine hundred for sixty places, so do not wait until the last day."
      ]
     ],
     qs:[
      {"q":"Why did the volunteers use a red light?","o":["So that the turtles would not be afraid","So that they could take better photographs","So that other people could not see them","So that they could find the eggs"],"a":0,"e":"“Bright light <b>frightens the mothers</b>”."},
      {"q":"Why were some nests moved?","o":["They were in the sun","They had too many eggs","They were in an unsafe position","The mothers had left them on the beach"],"a":2,"e":"“A nest in <b>a dangerous place</b>, for example too close to the water”."},
      {"q":"How did Thao feel at the beginning?","o":["She was proud of her work","She was excited about the food","She was bored because there was nothing to do","She was unhappy and wanted to leave"],"a":3,"e":"“On the fifth day <b>I cried and wanted to go home</b>”."},
      {"q":"Why does Thao mention one turtle in a thousand?","o":["To show how few of them become adults","To explain how the volunteers count the eggs","To complain about the island","To say how many she saw"],"a":0,"e":"“Perhaps <b>one in a thousand will grow up</b>”."},
      {"q":"What does Thao say about the application?","o":["Only sixty people applied last year","It is a good idea to apply early","It closes in February","Biology students have an advantage"],"a":1,"e":"900 đơn cho 60 chỗ, “<b>do not wait until the last day</b>”. Tháng Hai là lúc mở đơn."}
     ]
    },
    {
     n:"Bài nói 2: cách nhớ tên người khác",
     t:[
      [
       "Speaker",
       "Hello, everyone. How many of you have met someone at a party, heard the name, and forgotten it ten seconds later? Do not be embarrassed. It happens to nearly all of us, and it does not mean that you have a bad memory. The real reason is that you never learned the name in the first place. At the moment when the other person said it, you were busy thinking about what to say next. So my first rule is very simple. Listen, and if you did not hear the name clearly, ask again at once. People are never offended by this. On the contrary, it shows that you care. The second rule is to use the name quickly. Say, nice to meet you, Daniel, and use it once more when you say goodbye. But be careful. If you say it in every sentence, you will sound like a salesman. The third rule is to make a picture. Names are difficult because they usually have no meaning. The word baker is easy to remember if it is a job, because you see bread and a white hat. If it is a family name, you see nothing. So create something. If you meet a woman called Rose, imagine a flower behind her ear. The sillier the picture, the better it will stay with you. Finally, write the names down when you get home, with one detail about each person. I have a small notebook for this, and I have kept it for eleven years. My wife laughs at me, but last month I met a man whom I had not seen since my first job. I remembered not only his name but also that he was afraid of horses. You should have seen his face. Remembering a name costs nothing, and it may be the nicest gift you give anyone that day."
      ]
     ],
     qs:[
      {"q":"According to the speaker, why do people forget names so quickly?","o":["They have a poor memory","They meet too many people at the same time","They do not like parties","They are not paying attention"],"a":3,"e":"Lúc nghe tên thì đang “<b>busy thinking about what to say next</b>”. Trí nhớ kém bị phủ định thẳng."},
      {"q":"What does the speaker say about asking for a name again?","o":["It should be done at the end","It wastes time","It makes a good impression","It is considered rude"],"a":2,"e":"“It <b>shows that you care</b>”, không ai thấy phật ý."},
      {"q":"What warning does the speaker give?","o":["Do not write names in front of people","Do not talk to salesmen","Do not laugh at unusual names","Do not use a person’s name too often"],"a":3,"e":"“If you say it <b>in every sentence</b>, you will sound like a salesman”."},
      {"q":"Why does the speaker mention a baker?","o":["To describe the food at a party","To introduce a friend with that job","To show that words with a meaning are easier to remember","To give an example of a funny picture that helps memory"],"a":2,"e":"Nghề baker thì hình dung ra bánh mì, họ Baker thì không thấy gì: <b>có nghĩa mới dễ nhớ</b>."},
      {"q":"What does the story about the old colleague show?","o":["The notebook is useful","The man had changed a lot","Old friends are easy to recognise","His wife was right to laugh"],"a":0,"e":"Nhờ ghi sổ 11 năm mà ông nhớ cả tên lẫn chuyện người đó sợ ngựa: <b>cuốn sổ có ích</b>."}
     ]
    },
    {
     n:"Bài nói 3: bài giảng về chiếc xe đạp",
     t:[
      [
       "Lecturer",
       "Welcome back. In our course on technology and society, we have looked at the railway and the telephone. Today’s subject seems much smaller, but I hope to show you that the bicycle changed people’s lives just as deeply. The first machines, in the early nineteenth century, had no pedals. You pushed yourself along with your feet. Then, around 1870, came the famous high bicycle, with a huge front wheel. It was fast, but if you hit a stone, you flew over the front. It was a toy for brave, rich young men. The real change came in 1885 with what was called the safety bicycle. It had two wheels of the same size and a chain, and it is basically the bicycle we still ride today. A few years later, tyres filled with air made it comfortable. By the end of the century, factories were producing over a million a year, and prices had fallen so far that ordinary workers could buy one. Now, what were the effects? Workers no longer had to live next to the factory. Young people in villages could visit places much further away, and some researchers believe that this is why people began to marry partners from more distant villages. For women, the effect was even greater. They could travel without asking a man for help, and the heavy, long skirts of the time were impossible to ride in, so clothes became simpler. The American campaigner Susan Anthony said that the bicycle had done more to free women than anything else in the world. Then the car arrived, and in rich countries the bicycle became something for children. In the last twenty years, however, cities have started to build cycle paths again. I do not think this is because we miss the past. It is because a machine that needs no fuel and hardly any space answers the problems of today. For Thursday, please find out how one city has changed its streets for cyclists."
      ]
     ],
     qs:[
      {"q":"What was the problem with the high bicycle?","o":["It was too heavy to move","It was dangerous","It was slow","It had no pedals"],"a":1,"e":"“If you hit a stone, you <b>flew over the front</b>”. Không có bàn đạp là loại đầu tiên."},
      {"q":"What was important about the bicycle of 1885?","o":["It was the first to be made of metal","It was the most expensive one","Its design is still used today","It was made for young men"],"a":2,"e":"“It is basically <b>the bicycle we still ride today</b>”."},
      {"q":"According to some researchers, how did the bicycle affect villages?","o":["People built better roads","People found husbands and wives further away","People left their villages to work in factories","People married at a younger age"],"a":1,"e":"“People began to <b>marry partners from more distant villages</b>”."},
      {"q":"How did the bicycle change women’s lives?","o":["It allowed them to take part in races","It gave them more independence","It gave them jobs in factories","It made their clothes more expensive"],"a":1,"e":"“They could travel <b>without asking a man for help</b>”; quần áo thì đơn giản đi."},
      {"q":"Why does the lecturer think bicycles are popular again?","o":["They suit the needs of modern cities","People feel sad about the way life used to be","Children prefer them to cars","Cars have become slower"],"a":0,"e":"“<b>Answers the problems of today</b>”: không tốn nhiên liệu, ít chỗ. Hoài niệm bị phủ định."}
     ]
    }
   ]
  }
 ],
 rea:[
  {
   n:"Passage 1",
   t:"A library of seeds",
   p:[
    "Deep inside a mountain on the Norwegian island of Spitsbergen, about 1,300 kilometres from the North Pole, there is a room that contains no gold, no secret documents and no weapons. Its shelves are filled with plain grey boxes, and in the boxes are seeds. The Svalbard Global Seed Vault opened in 2008, and it now protects more than a million different samples from almost every country in the world. Newspapers like to call it the “doomsday vault”, but the scientists who use it are not thinking about the end of the world. They are thinking about ordinary accidents.",
    "There are around 1,700 seed collections worldwide. They keep thousands of varieties of wheat, rice, beans and other crops, including many that farmers no longer grow. These old varieties matter because one of them may carry exactly the quality that will be needed in the future, such as the ability to grow in salty soil or to survive a new disease. Yet many of the collections are at risk. Some have been lost in wars, floods and fires, and others simply because a fridge broke down and there was no money to repair <b>it</b>.",
    "Svalbard works like a safety copy of a computer file. Countries and institutes send copies of their seeds and continue to own them; Norway cannot open the boxes or give them to anyone else. The place was chosen with care. The island is politically calm, and the mountain is high above the sea. The seeds are kept at minus eighteen degrees by machines, and if the electricity failed, the frozen ground would keep them cold for a long time.",
    "The first withdrawal came sooner than anyone had expected. An important research centre near Aleppo, in Syria, held seeds from some of the oldest farming regions on earth. When the war made it impossible to work there, the scientists moved to Lebanon and Morocco, and in 2015 they asked for their copies back. They planted them, collected new seeds, and later returned fresh samples to the mountain. The system had done precisely what it was <b>designed</b> to do.",
    "The vault is not a perfect answer. In 2016, unusually warm weather caused water to enter the entrance tunnel. It froze before it reached the seeds, but it was an uncomfortable reminder that even the Arctic is changing, and the tunnel has since been rebuilt. Some critics also point out that seeds in a box do not develop, while those in a field slowly adapt to new conditions. They argue that more money should go to farmers who still grow traditional varieties. Most experts reply that the world needs both. A library is no use if nobody reads, but it would be foolish to burn the books."
   ],
   qs:[
    {"q":"What is the passage mainly about?","o":["The effects of the war on farming and seed banks in Syria","The way farmers live near the North Pole","A place that keeps spare copies of the world’s crop seeds","A research centre that creates new crops"],"a":2,"e":"Svalbard “works like <b>a safety copy</b>”: giữ bản sao hạt giống. Chuyện Syria chỉ là một ví dụ."},
    {"q":"What do the scientists think about the name “doomsday vault”?","o":["It is a good way to get money","It does not describe their real concern","It was chosen by the wrong newspaper","It frightens visitors"],"a":1,"e":"Họ “are <b>not thinking about the end of the world</b>” mà nghĩ tới tai nạn bình thường."},
    {"q":"According to paragraph 2, why are old varieties important?","o":["They taste better than new ones","They are popular with farmers","They may have useful qualities for the future","They are cheaper to grow than modern varieties"],"a":2,"e":"“One of them may carry <b>exactly the quality that will be needed in the future</b>”. Nông dân không còn trồng nhiều loại trong số đó."},
    {"q":"The word “<b>it</b>” in paragraph 2 refers to","o":["a fridge","a fire","a collection","money"],"a":0,"e":"“<b>A fridge</b> broke down and there was no money to repair it”."},
    {"q":"Who owns the seeds in the vault?","o":["The United Nations","Norway","The scientists on the island","Those who sent them"],"a":3,"e":"Các nước và viện gửi hạt “<b>continue to own them</b>”, Na Uy không được mở hộp."},
    {"q":"What would happen if the machines stopped working?","o":["The seeds would be destroyed at once","The seeds would be sent back","The seeds would stay cold for some time","The seeds would begin to grow"],"a":2,"e":"“The <b>frozen ground would keep them cold</b> for a long time”."},
    {"q":"Why did the research centre ask for its seeds in 2015?","o":["It was going to close","It wanted to sell them to farmers","Its copies in Svalbard were too old","It had to start again in other countries"],"a":3,"e":"Chiến tranh khiến họ chuyển sang Lebanon và Morocco rồi xin lại hạt để <b>gây dựng lại</b>."},
    {"q":"The word “<b>designed</b>” in paragraph 4 is closest in meaning to","o":["decorated","intended","allowed","drawn"],"a":1,"e":"Hệ thống đã làm đúng điều nó được <b>định ra để làm</b>. Không phải nghĩa vẽ."},
    {"q":"What was the result of the warm weather in 2016?","o":["Many samples were lost","The vault was moved to a higher place","The seeds became wet and had to be dried again","Water got into the tunnel but did not harm the seeds"],"a":3,"e":"Nước vào đường hầm nhưng “<b>froze before it reached the seeds</b>”."},
    {"q":"What does the last sentence mean?","o":["The vault should be open to visitors","Books about farming should be protected","Reading is more useful than farming","Seeds should be both stored and grown"],"a":3,"e":"Thư viện phải có người đọc = hạt phải được <b>trồng</b>; đừng đốt sách = vẫn phải <b>cất giữ</b>. Đó là ý “needs both”."}
   ]
  },
  {
   n:"Passage 2",
   t:"The slow train back",
   p:[
    "Twenty years ago, the night train seemed to be finished in Europe. Cheap airlines could take passengers from Berlin to Rome in two hours for the price of a pizza, and one railway company after another sold its sleeping cars. In 2016 the German national railway closed its last night services. Travellers who loved falling asleep in one country and waking up in another wrote sad articles about the end of an age.",
    "They were too early. The Austrian railway company ÖBB bought many of the German carriages and began to build a network of its own. Its managers believed that there were still enough customers, and that the others had failed because they had not tried hard enough. Several things then helped them. Many people, especially in northern Europe, started to feel uncomfortable about flying because of its effect on the climate. The Swedes even invented a word, <i>flygskam</i>, or “flight shame”. By 2019, the number of passengers was growing, and other countries were planning new lines.",
    "The advantages are easy to see. A train produces only a small part of the carbon dioxide of a plane on the same route. The traveller leaves from the centre of one city in the evening, arrives in the centre of <b>another</b> in the morning, and saves the cost of a hotel. There is no need to get up at four to reach a distant airport, and nobody measures the size of your bag. For families with children, a compartment with beds can be an adventure in itself.",
    "Running such trains, however, is far from simple. A carriage that holds seventy seats in the daytime has room for perhaps thirty or forty beds, and it can be used only once every twenty-four hours. Staff have to work all night. Trains pay for every kilometre of track they use, while planes in Europe usually pay no tax on their fuel for international flights. As a result, tickets with a private cabin are often <b>considerably</b> more expensive than a flight. Old carriages are another weakness. New ones take years to build, and complaints about broken heating and late arrivals are common.",
    "Whether the night train has a great future depends mostly on politics. If governments made flying more expensive or railway lines cheaper to use, many more routes would become possible. Without such changes, it may remain a charming choice for a small number of people with enough time and patience. Even its strongest supporters admit that it will never replace the plane on long distances. But between cities that are eight to twelve hours apart, they say, a bed that moves is hard to beat."
   ],
   qs:[
    {"q":"What is the passage mainly about?","o":["How to travel cheaply with children","Why railway companies sold their trains","The return of night trains and the problems they face","The history of cheap airlines and why people choose them"],"a":2,"e":"Bài kể tàu đêm gần chết, <b>hồi sinh</b>, ưu điểm, <b>khó khăn</b>, tương lai."},
    {"q":"Why did night trains almost disappear?","o":["People were afraid to sleep on trains","Flying had become quick and cheap","The railway lines were closed","Trains were bad for the climate"],"a":1,"e":"Hàng không giá rẻ bay Berlin–Rome “in two hours for <b>the price of a pizza</b>”."},
    {"q":"What does “They were too early” mean in paragraph 2?","o":["The trains arrived before the planned time","The company bought the carriages too soon","The articles were published at night","The night train had not really come to an end"],"a":3,"e":"“They” là những người viết bài tiếc thương; họ <b>khai tử quá sớm</b>."},
    {"q":"What did the managers of ÖBB think about other companies?","o":["They had charged too much","They had bought too many carriages","They had not made enough effort","They had been unlucky"],"a":2,"e":"“The others had failed because they <b>had not tried hard enough</b>”."},
    {"q":"The word “<b>another</b>” in paragraph 3 refers to","o":["a city","a morning","a hotel","a train"],"a":0,"e":"“The centre of one <b>city</b> …, arrives in the centre of another”."},
    {"q":"Which advantage is NOT mentioned in paragraph 3?","o":["The food is better than on a plane","Trains arrive in the city centre","There are no strict rules about luggage","Travellers do not pay for a hotel"],"a":0,"e":"Khách sạn, hành lý, trung tâm thành phố đều có. <b>Đồ ăn</b> không được nhắc."},
    {"q":"Why do night trains earn less per carriage?","o":["They stop at more stations","They travel more slowly","They carry fewer passengers","They have more staff in each cabin"],"a":2,"e":"Ban ngày 70 ghế, ban đêm chỉ “<b>thirty or forty beds</b>”, mỗi ngày dùng một lần."},
    {"q":"The word “<b>considerably</b>” in paragraph 4 is closest in meaning to","o":["never","much","probably","slightly"],"a":1,"e":"“Considerably more expensive” = <b>đắt hơn nhiều</b>."},
    {"q":"According to paragraph 5, what could help night trains to grow?","o":["Building trains that are as fast as planes","Government decisions on the cost of travel","Longer holidays for workers","More beds in every cabin"],"a":1,"e":"“Depends mostly on <b>politics</b>”: chính phủ làm vé bay đắt lên hoặc đường ray rẻ đi."},
    {"q":"What do supporters of night trains believe?","o":["They are ideal for journeys of medium length","They should be used only by families","They will replace planes completely","They are the best choice for very long distances"],"a":0,"e":"“Between cities that are <b>eight to twelve hours apart</b> … hard to beat”. Đường rất dài thì họ thừa nhận không thay được máy bay."}
   ]
  },
  {
   n:"Passage 3",
   t:"The children who invented a language",
   p:[
    "Before the late 1970s, deaf people in Nicaragua lived separately from one another. There were hardly any special schools, and most deaf children stayed at home with families who could hear. To express their basic needs, they used simple gestures that only their relatives understood. There was no deaf community and no national sign language. Then, in 1977, a special school opened in the capital, Managua, followed by a school for older pupils a few years later. For the first time, hundreds of deaf young people were brought together in one place.",
    "The teachers did not plan to teach them signs. In line with the thinking of the time, they tried to make the children read lips and speak Spanish, and the results were poor. What happened outside the classroom was far more interesting. In the playground and on the school bus, the pupils began to combine the gestures they had brought from home. Within a few years they had a shared system for communicating with each other, and their teachers could no longer follow <b>it</b>. In 1986 the government invited an American linguist, Judy Kegl, to find out what was going on.",
    "Kegl and her colleagues made a remarkable discovery. The older pupils, who had arrived first, used a fairly simple system with little grammar. The younger ones, who had learned from them, signed faster and in a much more complex way. They had added rules that nobody had taught them, for example to show who did what to whom, or to separate the direction of a movement from its manner. To describe something rolling down a hill, the older pupils made one gesture for the whole event. The younger children used two signs in order, one for “rolling” and one for “down”. Breaking an event into parts and putting them together again is exactly what all human languages do.",
    "For scientists, this was a rare opportunity. New languages normally develop out of older ones, and their birth is never <b>observed</b>. Here, a language had appeared from almost nothing in front of researchers with video cameras. Some see it as strong evidence that children are born with an ability to create grammar, and need only other people to use it with. Others are more careful. They point out that several groups of pupils were needed, and they argue that the structure grew out of the need to communicate rather than from something fixed in the brain.",
    "On one point there is general agreement: age matters. Those who joined the community as teenagers never became as skilled as those who came at four or five, however many years they practised. The finding has a practical message that reaches far beyond Nicaragua. A deaf child who is kept away from sign language in the early years, perhaps in the hope that he or she will learn to speak, may lose something that cannot be fully recovered later. The pupils of Managua showed how much children can build for themselves. They also showed that they cannot do it alone."
   ],
   qs:[
    {"q":"What is the best title for this passage?","o":["Why Spanish is difficult for deaf people","How a new sign language was born","How to teach deaf children to speak","The history of schools in Nicaragua"],"a":1,"e":"Cả bài kể một ngôn ngữ ký hiệu mới <b>ra đời</b> và ý nghĩa của nó."},
    {"q":"What was life like for deaf people in Nicaragua before 1977?","o":["They used a national sign language","They were not allowed to leave home","They studied in special schools","They had little contact with each other"],"a":3,"e":"“Lived <b>separately from one another</b>”, không có cộng đồng, gần như không có trường."},
    {"q":"What did the teachers at the school try to do?","o":["Learn the pupils’ gestures","Teach the pupils to speak and read lips","Create a simple system of signs for the school","Prepare the pupils for university"],"a":1,"e":"“They tried to make the children <b>read lips and speak Spanish</b>”."},
    {"q":"The word “<b>it</b>” in paragraph 2 refers to","o":["the government","the shared system","the school bus","the classroom"],"a":1,"e":"“They had <b>a shared system</b> … and their teachers could no longer follow it”."},
    {"q":"How were the younger pupils different from the older ones?","o":["They had arrived at the school first","They used fewer signs for each event","Their signing was richer and quicker","They learned Spanish more easily"],"a":2,"e":"“Signed <b>faster and in a much more complex way</b>”. Lớn đến trước; nhỏ dùng nhiều ký hiệu hơn cho một sự việc."},
    {"q":"Why does the writer describe something rolling down a hill?","o":["To give an example of a game at the school","To explain why some signs are difficult","To show that the older pupils often made mistakes in their signs","To show how the younger children divided an event into parts"],"a":3,"e":"Lớn dùng một cử chỉ, nhỏ tách “rolling” và “down”: <b>breaking an event into parts</b>."},
    {"q":"The word “<b>observed</b>” in paragraph 4 is closest in meaning to","o":["explained","celebrated","watched","obeyed"],"a":2,"e":"Sự ra đời của ngôn ngữ chưa từng được <b>quan sát</b>; ở đây thì có người quay phim."},
    {"q":"What do the more careful scientists believe?","o":["The need to communicate shaped the language","One group of pupils created everything","The videos were not clear enough","Children are born knowing grammar"],"a":0,"e":"Họ cho rằng cấu trúc “grew out of <b>the need to communicate</b> rather than from something fixed in the brain”."},
    {"q":"What do scientists agree about?","o":["Starting early leads to better signing","Teenagers learn faster than children","Practice is more important than age","Deaf children should learn to speak first"],"a":0,"e":"“<b>Age matters</b>”: vào lúc 4–5 tuổi giỏi hơn vào lúc thiếu niên, dù luyện bao lâu."},
    {"q":"What does the writer mean by “they cannot do it alone”?","o":["Children need strict teachers","Deaf children always need medical help","Children need a community to develop language","Children need adults to help them with their homework"],"a":2,"e":"Trẻ tự xây được ngôn ngữ, nhưng chỉ khi <b>được ở cùng nhau</b>, có người dùng chung."}
   ]
  },
  {
   n:"Passage 4",
   t:"In praise of boredom",
   p:[
    "In 2014 a team led by the psychologist Timothy Wilson asked volunteers to sit in an empty room for up to fifteen minutes with nothing to do but think. Beside them was a button which, as they already knew, delivered a mild but unpleasant electric shock. All of them had earlier said that they would pay money to avoid it. Left alone, however, two thirds of the men and a quarter of the women chose to press it at least once. It appears that many of us would rather hurt ourselves than be left with our own thoughts.",
    "Boredom has never had many friends. Medieval monks regarded a similar state as a spiritual danger, and modern research links a tendency to be bored with overeating, careless driving and gambling. Yet an emotion so widespread is unlikely to be without a purpose. Some psychologists now compare it with hunger or pain. In their view, it is a signal that what we are doing has ceased to be worth our attention, and that we should look for something that is. Without <b>it</b>, we might happily stare at a wall for a week.",
    "There may be a further benefit. In a study by Sandi Mann and Rebekah Cadman, one group of participants copied numbers out of a telephone directory, while another group went straight to the next task, which was to think of as many uses as possible for two plastic cups. Those who had suffered the directory came up with more ideas. A likely explanation is that a mind with nothing to hold on to begins to wander, and that a wandering mind makes connections which a busy one would miss. Many writers and scientists have reported that their best ideas arrived in the bath or on a long walk rather than at the desk.",
    "If that is so, the smartphone has altered something important. A generation ago, a person waiting for a bus had no choice but to wait. Now the smallest gap in the day can be filled at once, and usually is. We have not abolished boredom, however. Several studies suggest that people who switch restlessly from one video to the next end up more bored than those who watch a single one to the end. It is as if we had tried to satisfy hunger with sweets: the feeling is <b>suppressed</b> for a moment and then returns stronger than before.",
    "It would be a mistake to romanticise the matter. The boredom of a prisoner or of a worker on an assembly line is not a source of inspiration, and it is generally those with interesting lives who recommend an empty afternoon to others. The difference seems to lie in whether we are free to respond. Parents who hear the complaint “I’m bored” might bear this in mind. The kindest reaction may be neither to hand over a tablet nor to organise an activity, but to do nothing at all, and to wait and see what the child invents."
   ],
   qs:[
    {"q":"What is the writer’s main argument?","o":["Boredom is a serious illness","Boredom has almost been removed by modern technology","Boredom affects men more than women","Boredom can be useful if we let it do its work"],"a":3,"e":"Các đoạn lần lượt: boredom là tín hiệu, giúp sáng tạo, điện thoại cản nó, và lời khuyên để yên cho nó: <b>có ích nếu để nó làm việc</b>."},
    {"q":"What was surprising about the experiment in paragraph 1?","o":["People paid money to leave the room","People fell asleep in the room","People pressed the button without knowing what it did","People chose something they had wanted to avoid"],"a":3,"e":"Họ từng nói sẵn sàng trả tiền để <b>tránh</b> cú giật, vậy mà vẫn <b>tự bấm</b>. Họ biết trước nút đó làm gì."},
    {"q":"The word “<b>it</b>” in paragraph 2 refers to","o":["a purpose","boredom","hunger","a wall"],"a":1,"e":"Cả đoạn nói về <b>boredom</b> như một tín hiệu; không có nó ta sẽ vui vẻ nhìn tường cả tuần."},
    {"q":"According to some psychologists, how is boredom like hunger?","o":["It tells us that we need something different","It makes us eat more than our bodies need","It disappears if we wait","It is felt only by humans"],"a":0,"e":"Cả hai là <b>tín hiệu</b>: việc đang làm hết đáng chú ý, nên tìm thứ khác. Ăn quá nhiều là chi tiết ở câu trước."},
    {"q":"What did the participants do before thinking about the cups?","o":["One group did a very dull task","Both groups went for a walk","Both groups copied numbers","One group telephoned some friends"],"a":0,"e":"“<b>One group</b> … copied numbers out of a telephone directory”, nhóm kia làm thẳng phần sau."},
    {"q":"Why does the writer mention the bath and a long walk?","o":["They are healthy ways to relax","They are common causes of boredom for busy people","They are places without telephones","They are situations in which the mind is free to wander"],"a":3,"e":"Minh hoạ cho “a <b>wandering mind</b> makes connections which a busy one would miss”."},
    {"q":"What does paragraph 4 say about switching quickly between videos?","o":["It is a good way to wait for a bus","It can increase boredom","It is less common than before","It helps people learn faster"],"a":1,"e":"Người chuyển video liên tục “end up <b>more bored</b>”."},
    {"q":"The word “<b>suppressed</b>” in paragraph 4 is closest in meaning to","o":["held back","enjoyed","shared","made clear"],"a":0,"e":"Cảm giác bị <b>nén xuống</b> một lúc rồi quay lại mạnh hơn."},
    {"q":"Why does the writer mention a prisoner?","o":["To compare prisons with factories","To suggest that prisoners are creative","To admit that boredom is not always a good thing","To criticise the experiment in paragraph 1"],"a":2,"e":"“It would be a mistake to <b>romanticise</b> the matter”: thừa nhận mặt trái, khi người ta không có quyền thay đổi."},
    {"q":"What does the writer advise parents to do when a child is bored?","o":["Leave the child to find something to do","Plan an activity together","Give the child a tablet for a short time","Ask the child to explain the problem"],"a":0,"e":"“<b>Do nothing at all</b>, and to wait and see what the child invents”."}
   ]
  }
 ],
 wri:[
  {
   n:"Task 1",
   min:120,
   p:"You bought a pair of headphones from an online shop, but there were problems with your order. You received an email from the shop. Read part of the email below.<blockquote>We are sorry to hear that you were not satisfied with your order. To help us solve the problem quickly, please tell us when you ordered the product, what exactly was wrong with it, and what you would like us to do.<br>Customer Service, SoundPlus</blockquote>Write an email responding to SoundPlus. You should write at least <b>120 words</b>. You do not need to include your name or address.",
   k:[
    "Đủ 3 ý: đặt khi nào, hỏng gì, muốn shop làm gì",
    "Giọng trang trọng, rõ ràng, không gay gắt",
    "Mở Dear Sir or Madam thì kết Yours faithfully",
    "Từ 120 từ trở lên"
   ],
   s:"Dear Sir or Madam,\n\nThank you for your quick reply. I am writing to give you more details about the problems with my recent order.\n\nI ordered a pair of black wireless headphones on 3 June, and they were delivered on 9 June, two days later than promised. When I opened the box, I noticed that it had already been opened and that the charging cable was missing. More seriously, the left side of the headphones does not work properly. The sound disappears after a few minutes, even when the battery is full. I have tried them with two different phones, so I am sure that the fault is in the headphones themselves.\n\nI would like you to send me a new pair with all the parts included. As I need them for an online course that begins on 25 June, I would be grateful if they could arrive before that date. If this is not possible, I would prefer to receive a full refund. I have attached a photograph of the box and a copy of the receipt.\n\nI look forward to hearing from you soon.\n\nYours faithfully,\nHa"
  },
  {
   n:"Task 2",
   min:250,
   p:"Read the following text from a magazine about education.<blockquote>Online courses are now offered by many of the world’s best universities, and millions of students have joined them. Some people believe that, in the near future, online learning will completely replace traditional classrooms.</blockquote>Write an essay to an educated reader to say <b>to what extent you agree or disagree</b> with this opinion. Include reasons and any relevant examples to support your answer. You should write at least <b>250 words</b>.",
   k:[
    "Nêu rõ quan điểm ngay ở mở bài và giữ nguyên tới kết",
    "Có một đoạn thừa nhận ý ngược lại rồi đáp lại",
    "Mỗi lý do có ví dụ cụ thể",
    "Từ 250 từ trở lên"
   ],
   s:"Over the past decade, online learning has developed from a small experiment into a normal part of education. Some people even predict that it will soon make classrooms unnecessary. Although I accept that online courses have important strengths, I strongly disagree with the idea that they will completely replace traditional schools.\n\nIt is true that studying online offers great flexibility. A nurse who works at night or a student in a remote village can now follow lectures from a famous university at any time and at little cost. Learners can also pause a video and watch a difficult part again, which is impossible in a crowded lecture hall. For adults who want to improve a particular skill, this is often the best solution.\n\nHowever, there are two reasons why classrooms will survive. Firstly, education is more than the transfer of information. In class, students learn to work in teams, to express opinions and to deal with people who think differently. These social skills are especially important for young children, who can hardly develop them in front of a screen. Secondly, online learning requires a high level of self-discipline. Studies of free online courses have shown that only a small proportion of the people who register actually finish. Without a teacher who notices when they are falling behind and classmates who encourage them, many learners simply give up.\n\nIn conclusion, online courses are a valuable addition to education, particularly for adults with little time. Nevertheless, they cannot provide the human contact and support that most students need. I therefore believe that the future belongs to a combination of the two, rather than to online learning alone."
  }
 ],
 spk:{
  p1:[
   [
    "Music",
    "What kind of music do you enjoy?",
    "When do you usually listen to music?",
    "Did you learn to play an instrument as a child?"
   ],
   [
    "Holidays",
    "What is your favourite holiday of the year? Why?",
    "What did you do on your last holiday?",
    "Do you prefer holidays at the beach or in the mountains?"
   ]
  ],
  p2:{
   s:"Your younger brother has some free time after school and wants to join a club. Three clubs are suggested: <b>a football club</b>, <b>an English club</b>, and <b>a robotics club</b>. Which one do you think is the best choice?",
   k:[
    "Nêu ngay câu lạc bộ mình chọn",
    "Hai lý do gắn với em trai mình",
    "Nói vì sao không chọn từng câu lạc bộ còn lại",
    "Chốt lại một câu"
   ],
   a:"Personally, I would advise my brother to join the football club. To begin with, he spends the whole day sitting at a desk, and in the evening he plays computer games. Two or three hours of football a week would keep him fit and help him sleep better. What is more, football teaches teamwork. He is rather shy, and in a team he would learn to talk to others, to win and to lose.<br>The English club is useful too, but he already has five English lessons a week at school, so I am afraid he would soon feel tired of it. The robotics club sounds exciting. However, the equipment is quite expensive, and he would be sitting indoors again, in front of another screen.<br>So, taking everything into account, I think the football club would be the best choice for him at the moment."
  },
  p3:{
   s:"Doing exercise regularly is good for everyone.",
   m:["Improves physical health","Reduces stress","Helps people make friends","your own ideas"],
   f:[
    "Why do many people stop exercising after a short time?",
    "Is it better to exercise at a gym or outdoors?",
    "What should companies do to help their staff keep fit?"
   ],
   k:[
    "Mở bằng một câu nêu chủ đề và các ý sắp nói",
    "Mỗi ý: nêu, giải thích, ví dụ",
    "Thêm được ý riêng",
    "Kết một câu rồi trả lời câu hỏi phụ"
   ],
   a:"I would like to explain why regular exercise is good for everyone. I will cover three points and then give an idea of my own.<br>First and foremost, exercise improves our physical health. It makes the heart stronger and helps us control our weight. My grandfather, for instance, walks for an hour every morning, and he is hardly ever ill at the age of seventy-eight.<br>The next point is that it reduces stress. When we run or swim, we forget about work for a while, and afterwards our mind feels fresh. I always go for a short run before an important exam.<br>Exercise also helps people make friends. In a badminton club or a yoga class, we meet people with the same interest, and it is easy to start a conversation.<br>My own idea is that exercise teaches discipline. If we can get up early to train three times a week, we can also keep other promises to ourselves.<br>In short, exercise is good for the body, the mind and our social life, and the best thing is that it can be completely free."
  }
 }
}
];
