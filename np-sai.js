/* Vì sao phương án vừa chọn không đúng, cho câu "Chọn phần đúng để điền vào câu" của giáo trình.
   NPS: những dạng có thật trong tiếng Hàn thì ghi nghĩa (dạng: nghĩa; mỗi dòng một dạng, theo cuốn; thêm @bài-mẫu nếu chỉ dùng cho một mẫu; mở đầu bằng * là dạng viết sai).
   Dạng không có trong bảng thì giaiSai() tự xét: trợ từ, patchim, bất quy tắc, rút gọn... Kiểm tra: kiem-tra/ql/vi-sao.js */
window.NPS={s1:`
사람입니까: là người … phải không? (câu hỏi)
사람이 있습니다: có người
학생입니다: là học sinh (câu kể, không phải câu hỏi)
의사입니까: là bác sĩ phải không? (câu hỏi)
저가: *저 gặp 가 thì viết là 제가
저: tôi; chưa có nghĩa “của tôi”
저는: tôi thì …; không có nghĩa “của tôi”
저의는: *제 đã là “của tôi”, không thêm 는
제: của tôi, phải có danh từ đi sau
제는: *제 là “của tôi”, không đi với 는
저의: của tôi, phải có danh từ đi sau
무엇입니까: là cái gì?
도서관입니까: là thư viện phải không?
누구입니까: là ai?
여기는: chỗ này thì …
저기는: chỗ kia thì …
거기는: chỗ đó thì …
거기에: ở chỗ đó
이것은: cái này thì … (nói về đồ vật)
그것은: cái đó thì … (nói về đồ vật)
저것은: cái kia thì … (nói về đồ vật)
어디입니까: là ở đâu?
공책입니까: là quyển vở phải không?
있습니다: có; ở
있습니까: có không?; có ở … không?
없습니다: không có; không ở
아닙니다: không phải là
안입니다: *phủ định của 입니다 là 아닙니다
무엇이: cái gì (làm chủ ngữ)
듭니다: cầm, nâng (từ 들다)
재미입니다: là sự thú vị; nói “thú vị” phải là 재미있다
공부입니다: là việc học
큽니다: to (câu kể, không phải câu hỏi)
합니다: làm (câu kể, không phải câu hỏi)
입니까: là … phải không? (đi sau danh từ)
많습니다: nhiều (câu kể, không phải câu hỏi)
옵니다: đến (câu kể, không phải câu hỏi)
셋: ba, số thuần Hàn, dùng khi đếm
세: ba, số thuần Hàn, đứng trước đơn vị (세 개)
사: số 4
오공삼십: *không đọc số như vậy; 503 là 오백삼
오십삼: số 53
다섯백삼: *trăm, nghìn ghép với số Hán Hàn: 오백
사칠십: *không đọc số như vậy; 47 là 사십칠
마흔일곱: 47 theo số thuần Hàn, dùng cho tuổi và khi đếm
십사칠: *không đọc số như vậy; 47 là 사십칠
이십이십육: *đọc năm phải đọc cả nghìn: 이천이십육
이천이백육: số 2206
둘천스물여섯: *nghìn ghép với số Hán Hàn: 이천
십월: *tháng 10 đọc và viết là 시월
열월: *tháng dùng số Hán Hàn, tháng 10 là 시월
시일: *không phải tên tháng; tháng 10 là 시월
육월: *tháng 6 đọc và viết là 유월
여섯월: *tháng dùng số Hán Hàn, tháng 6 là 유월
육일: ngày 6
몇일입니까: *viết sai chính tả, đúng là 며칠
몇 날입니까: *hỏi ngày thì nói 며칠
무슨 일입니까: có chuyện gì vậy?
몇: mấy, bao nhiêu; đi với đơn vị đếm (몇 개, 몇 명)
어느: nào (chọn một trong mấy cái)
무엇: cái gì
내일에: *내일, 오늘, 어제 không đi với 에
언제에: *언제 không đi với 에
무엇을: cái gì (làm tân ngữ)
십: mười, số Hán Hàn (tháng, ngày, phút, tiền)
열하나: mười một
시: giờ (đơn vị)
삼: ba, số Hán Hàn (tháng, ngày, phút, tiền)
서른: ba mươi
팔: tám, số Hán Hàn (tháng, ngày, phút, tiền)
여섯: sáu
일곱: bảy
스물: hai mươi; đứng trước đơn vị thì đổi thành 스무
이십: hai mươi, số Hán Hàn (ngày, phút, tiền)
두십: *20 theo số thuần Hàn là 스물, trước đơn vị là 스무
이: hai, số Hán Hàn (tháng, ngày, phút, tiền)
둘: hai; đứng trước đơn vị thì đổi thành 두
투: *đây là chữ “two” của tiếng Anh, không phải số tiếng Hàn
스물다섯: 25 theo số thuần Hàn; phút dùng số Hán Hàn
이오십: *không đọc số như vậy; 25 là 이십오
두십오: *không đọc số như vậy; 25 là 이십오
삼십에: 30, nhưng thiếu 분; “rưỡi” là 반
무슨: gì, loại gì (무슨 책)
언제: khi nào
마세요: đừng (dùng trong -지 마세요)
숙제이에요: là bài tập; đây là danh từ + 이다, không phải 숙제하다
발아요: *받다 không phải bất quy tắc ㄷ, chữ ㄷ giữ nguyên
발어요: *받다 không phải bất quy tắc ㄷ, chữ ㄷ giữ nguyên
들어습니다: *-습니다 gắn vào thân từ 듣-, không gắn vào dạng 들어
아니예요: *viết sai chính tả, đúng là 아니에요
안이에요: *phủ định của 이에요 là 아니에요
없어요: không có
아니에요: không phải là
공원에를: *không ghép hai trợ từ 에 và 를
안 가: không đi (nói trống không, chưa có 요)
안 마시요: *마시다 chia đuôi -아요/어요 là 마셔요
안 운동해요: *từ dạng danh từ + 하다 thì 안 đứng ngay trước 하다: 운동 안 해요
운동이 없어요: không có buổi tập
안 있어요: *phủ định của 있다 là 없다
봐요: xem (hiện tại, chưa phải quá khứ)
숙제해요: làm bài tập (hiện tại, chưa phải quá khứ)
가요: đi (hiện tại, chưa phải quá khứ)
들어요: nghe (hiện tại, chưa phải quá khứ)
학생이에요: là học sinh (hiện tại, chưa phải quá khứ)
보시다: dạng gốc kính ngữ của 보다, không phải lời rủ
가시다: dạng gốc kính ngữ của 가다, không phải lời rủ
두개: hai cái; chỗ này đã có đơn vị khác nên chỉ cần 두
몇 개예요: mấy cái?
얼마이에요: *얼마 không có patchim nên đi với 예요
무엇이에요: là cái gì?
서른다섯천: *tiền dùng số Hán Hàn, và 35.000 đọc là 3 vạn 5 nghìn
삼십오천: *tiếng Hàn đếm theo vạn (만): 35.000 là 3 vạn 5 nghìn
셋만 오천: *tiền dùng số Hán Hàn: 삼만
쇼핑하고 싶어 해요: (người khác) muốn mua sắm; nói về mình thì dùng 싶어요
쇼핑 싶어요: *-고 싶다 gắn vào động từ, nên phải có 하다
가고 싶어 해요: (người khác) muốn đi; nói về mình thì dùng 싶어요
사고 싶어요: (tôi) muốn mua; nói về người khác thì dùng 싶어 해요
사고 싶해요: *đúng là 사고 싶어 해요
먹고 싶어 해요: (người khác) muốn ăn; nói về mình thì dùng 싶어요
드세요: mời ăn, ăn (kính ngữ của 먹다)
먹지 아니에요: *phủ định của động từ, tính từ là -지 않다
먹지 없어요: *phủ định của động từ, tính từ là -지 않다
달지 없어요: *phủ định của động từ, tính từ là -지 않다
다지 않아요: *ㄹ không rụng trước ㅈ: 달지
하지 않아요: không làm (hiện tại, chưa phải quá khứ)
조와요: *좁다 không phải bất quy tắc ㅂ, chữ ㅂ giữ nguyên
좁워요: *좁다 không phải bất quy tắc ㅂ, chữ ㅂ giữ nguyên
조워요: *좁다 không phải bất quy tắc ㅂ, chữ ㅂ giữ nguyên
매우지: *ㅂ chỉ đổi khi gặp nguyên âm; trước 지 vẫn là 맵
조우지만: *좁다 không phải bất quy tắc ㅂ, chữ ㅂ giữ nguyên
어려우지만: *ㅂ chỉ đổi khi gặp nguyên âm; trước 지만 vẫn là 어렵
먹세요: *kính ngữ của 먹다 là 드시다, không nói 먹세요
들으세요: hãy nghe (từ 듣다)
드으세요: *드시다 + 어요 thành 드세요
위에: ở trên
아래에: ở dưới
옆에: ở bên cạnh
앞에: ở phía trước
뒤에: ở phía sau
안에: ở trong
밖에: ở ngoài
사이에: ở giữa
마실레요: *viết sai chính tả, đuôi này là -ㄹ래요
쉬래요: (ai đó) bảo hãy nghỉ
자세요: ngủ; với người trên phải dùng 주무시다
자으세요: *kính ngữ của 자다 là 주무시다
잡수세요: ăn (kính ngữ)
성함이: tên (kính ngữ)
생신이: sinh nhật (kính ngữ)
나이를: tuổi (cách nói thường, chưa kính ngữ)
말씀을: lời nói (kính ngữ)
성함을: tên (kính ngữ)
댁을: nhà (kính ngữ)
이십오: 25 theo số Hán Hàn; tuổi đi với 살 dùng số thuần Hàn
스무다섯: *스무 chỉ dùng cho đúng 20; 25 là 스물다섯
두십다섯: *25 theo số thuần Hàn là 스물다섯
사십팔이세요: là 48, theo số Hán Hàn
서른여덟이세요: là 38
쉰여덟이세요: là 58
났어요: đã xảy ra, đã mọc (từ 나다)
나왔어요: đã đi ra, đã hiện ra (từ 나오다)
지세요: thua (từ 지다)
졌습니다: đã thua (từ 지다)
지웠습니다: đã xóa (từ 지우다)
쌌고: đã rẻ và … (quá khứ)
숙제인데요: là bài tập (danh từ + 이다)
이웠어요: *입다 không phải bất quy tắc ㅂ, chữ ㅂ giữ nguyên
입웠어요: *입다 không phải bất quy tắc ㅂ, chữ ㅂ giữ nguyên
이었어요: đã là (từ 이다); đã nối (từ 잇다)
회사에게: *에게 chỉ dùng cho người, con vật; nơi chốn dùng 에
회사한테: *한테 chỉ dùng cho người, con vật; nơi chốn dùng 에
회사께: *께 chỉ dùng cho người trên; nơi chốn dùng 에
하지만: làm nhưng … (hiện tại, chưa phải quá khứ)
갈려고 해요: *hay nghe khi nói, nhưng viết đúng là 가려고
읽을려고 해요: *hay nghe khi nói, nhưng viết đúng là 읽으려고
가려 해고요: *đúng là -(으)려고 해요
전화했으려고 해요: *quá khứ chia ở 하다: -(으)려고 했어요
먹지 안아요: *viết sai chính tả, đúng là 않아요
못 간요: *못 đứng trước, động từ vẫn chia bình thường: 가요
못 먹으요: *못 đứng trước, động từ vẫn chia bình thường: 먹어요
못 수영해요: *từ dạng danh từ + 하다 thì 못 đứng ngay trước 하다: 수영 못 해요
수영이 못이에요: *못 phải đứng trước động từ
보는예요: *thiếu 것 (거): 보는 거예요
보다예요: *phải đổi động từ thành danh từ bằng -기 hoặc -는 것
걷다를: *phải đổi động từ thành danh từ bằng -기 hoặc -는 것
마시다은: *phải đổi động từ thành danh từ bằng -기 hoặc -는 것
부르다가: đang gọi (hát) thì …
칠 수 아니에요: *phủ định của -(으)ㄹ 수 있다 là -(으)ㄹ 수 없다
못해요: làm không được, kém
잘 못해요: làm không giỏi lắm
보통이에요: bình thường
항상: luôn luôn
자주: thường xuyên
가끔: thỉnh thoảng
언제나: lúc nào cũng
서: *ba trước đơn vị là 세 (서 chỉ đi với vài đơn vị cổ)
집부터에: *không ghép hai trợ từ 부터 và 에
어디: đâu
준비까요: *thiếu 하다: 준비할까요
빌러: *빌리다 giữ nguyên 리: 빌리러
공부러: *thiếu 하다: 공부하러
등산 수 있어요: *thiếu 하다: 등산할 수 있어요
계산겠습니다: *thiếu 하다: 계산하겠습니다
공부습니다: *thiếu 하다: 공부합니다
계산하겠니다: *겠 có patchim nên đi với 습니다
맑와: *와 chỉ nối danh từ; động từ, tính từ dùng -고
어렵고지만: *không ghép 고 với 지만
씨고: *씻다 giữ nguyên 씻: 씻고
옵고: *오다 giữ nguyên 오: 오고
갔요: *thiếu 어: 갔어요
어려웠요: *thiếu 어: 어려웠어요
보았요: *thiếu 어: 봤어요
마시겠요: *thiếu 어: 마시겠어요
하시었요: *하시다 + 었어요 thành 하셨어요
먹싶어요: *thiếu 고: 먹고 싶어요
골르세요: *trước 세요 giữ nguyên 고르: 고르세요
달르지만: *trước 지만 giữ nguyên 다르: 다르지만
다릅지만: *다르다 không có ㅂ: 다르지만
없데요: *có 있다, 없다 thì dùng 는데요: 없는데요
없인데요: *인데요 đi với danh từ; 없다 dùng 는데요
없은데요: *있다, 없다 đi với 는데요: 없는데요
추을 거예요: *ㅂ đổi thành 우 rồi mới thêm ㄹ: 추울 거예요
짓세요: *có patchim nên thêm 으, rồi ㅅ rụng: 지으세요
맵어지: *-지 gắn thẳng vào thân từ: 맵지
내일을: *내일 (ngày mai) nói thời gian thì đứng một mình, không thêm 을
내일에서: *내일 (ngày mai) nói thời gian thì đứng một mình, không thêm 에서
언제를: *언제 (khi nào) đứng một mình, không thêm 를
반을: *nói “lúc mấy giờ rưỡi” thì dùng 에: 반에
반이: *nói “lúc mấy giờ rưỡi” thì dùng 에: 반에
가 싶어요: *thiếu 고: 가고 싶어요
사 싶어 해요: *thiếu 고: 사고 싶어 해요
`,s2:`
저: tôi; chưa có nghĩa “của tôi”
제가: tôi (làm chủ ngữ)
저는: tôi thì …; không có nghĩa “của tôi”
나: tôi; chưa có nghĩa “của tôi”
내가: tôi (làm chủ ngữ)
나는: tôi thì …; không có nghĩa “của tôi”
것예요: *것이에요, nói gọn là 거예요
거에 있어요: *거예요 nghĩa là “là cái của …”, không dùng 에 있다
의예요: *thiếu 것 (거): của ai thì nói 거예요
먹일 때: khi cho ăn (từ 먹이다)
들어가는 때에서: *“khi …” là -(으)ㄹ 때, không thêm 에서
심심 때: *thiếu 하다: 심심할 때
켜 드세요: *드세요 là mời ăn; làm giúp người trên là 드리다
읽어 줬어요: đã đọc cho (bạn bè, người dưới); với người trên dùng 드리다
초대해 주시니까: vì đã mời …; nhưng lời cảm ơn thì dùng -아서/어서
토요일에도: thứ Bảy cũng …
토요일만에: *만 đứng sau 에: 토요일에만
토요일을만: *만 thay chỗ 을/를, không đứng sau 을/를
휴게실만에서: *만 đứng sau 에서: 휴게실에서만
휴게실을만: *만 thay chỗ 을/를, không đứng sau 을/를
휴게실도: phòng nghỉ cũng …
빵을만: *만 thay chỗ 을/를, không đứng sau 을/를
수박을만: *만 thay chỗ 을/를, không đứng sau 을/를
복잡해서: vì phức tạp nên …; nhưng -아서/어서 không đi với câu rủ, câu bảo
추워서: vì lạnh nên …; nhưng -아서/어서 không đi với câu rủ, câu bảo
멀어서: vì xa nên …; nhưng -아서/어서 không đi với câu rủ, câu bảo
있어서: vì có nên …; nhưng -아서/어서 không đi với câu rủ, câu bảo
와서: vì đến nên …; nhưng -아서/어서 không đi với câu rủ, câu bảo
떠들지 않으세요: (người trên) không làm ồn; đây không phải lời cấm
걱정 마지 세요: *đúng là 걱정하지 마세요
먹지 않습니다: không ăn; đây là câu kể, không phải lời cấm
버리지 않읍시다: *rủ đừng làm gì là -지 맙시다
싸도 돼요: gói cũng được (từ 싸다)
보다: hơn, so với
부터: từ (lúc bắt đầu)
에게: cho ai, đến ai
더: hơn, thêm
안: không
못: không … được
짤은: *viết sai chính tả, thân từ là 짧-
기는: đang bò (từ 기다)
맛인: là vị; “ngon” là 맛있다
유행인: đang là mốt (danh từ + 이다); ở đây là động từ 유행하다
발은: bàn chân thì …; ở đây là động từ 받다
아침에마다: *마다 gắn thẳng sau danh từ, không thêm 에
아침부터마다: *마다 gắn thẳng sau danh từ, không thêm 부터
매아침: *매- thường chỉ ghép với từ Hán Hàn như 매일, 매주, 매년
매주마다에: *매- đã là “mỗi”, không cần thêm 마다에
매일: mỗi ngày
매년: mỗi năm
가야 있어요: *“phải …” là -아야/어야 하다 (되다)
갔어야 있어요: *“phải …” là -아야/어야 하다 (되다)
가야 하요: *하다 chia đuôi -아요/어요 là 해요
운전 못하지요: *đúng là -지 못하다: 운전하지 못해요
비싸지 못해요: *못 (không làm được) chỉ đi với động từ; 비싸다 là tính từ nên dùng 않다
비싸 못해요: *못 (không làm được) chỉ đi với động từ; 비싸다 là tính từ nên dùng -지 않다
못 비싸요: *못 (không làm được) chỉ đi với động từ; 비싸다 là tính từ nên dùng -지 않다
조으면: *viết sai chính tả, thân từ là 좋-
걸려면: muốn treo thì … (từ 걸다)
이울: *입다 không phải bất quy tắc ㅂ, chữ ㅂ giữ nguyên
산: đã sống (quá khứ); ở đây cần “sẽ sống”
가고: đi và …; hai việc rời nhau. Đi đến rồi làm gì ở đó thì dùng 가서
내리고서는: xuống xong thì …; việc trước nối liền việc sau thì dùng -아서/어서
만들고: làm và …; hai việc rời nhau. Làm ra rồi dùng chính cái đó thì dùng 만들어서
먹어서: vì ăn nên …; hai việc rời nhau, xong việc này đến việc kia thì dùng 먹고
먹었고: đã ăn và …; quá khứ chỉ chia ở cuối câu
만나고서는: gặp xong thì …; gặp rồi cùng làm gì với người đó thì dùng 만나서
더우지요: *ㅂ chỉ đổi khi gặp nguyên âm; trước 지 vẫn là 덥
사람하지요: *danh từ đi với 이지요, không đi với 하다
사람이요: người ạ (câu đáp ngắn)
만나지었요: *quá khứ chia trước 지요: 만났지요
만났어지요: *quá khứ là 만났, gắn thẳng 지요
갈지요: chắc sẽ đi (đoán); ở đây là hỏi lại cho chắc
한: một, đứng trước đơn vị (한 개)
하나: một, dùng khi đếm
일: một, số Hán Hàn
셋: ba; đứng trước đơn vị hoặc 번째 thì đổi thành 세
삼: ba, số Hán Hàn
서른: ba mươi
스물: hai mươi; đứng trước đơn vị thì đổi thành 스무
이십: hai mươi, số Hán Hàn
두십: *20 theo số thuần Hàn là 스물, trước đơn vị là 스무
일하러: (đi, đến) để làm việc; -(으)러 chỉ dùng với 가다, 오다, 다니다
찍으러: (đi, đến) để chụp; -(으)러 chỉ dùng với 가다, 오다, 다니다
예약하러요: (đi, đến) để đặt chỗ; -(으)러 chỉ dùng với 가다, 오다, 다니다
먹으려고: định ăn, để ăn; đi với 가다, 오다 thì dùng -(으)러
식사하: *식사 là danh từ, gắn thẳng: 식사 전에
식사한: *식사 là danh từ, gắn thẳng: 식사 전에
식사를: *danh từ gắn thẳng với 전에, không thêm 를
전화할께요: *viết sai chính tả, đuôi này là -ㄹ게요
들을게요: tôi sẽ nghe (từ 듣다)
늦지 않게요: để không muộn ạ; lời hứa phải là -(으)ㄹ게요
늦지 않을 거지요: sẽ không muộn chứ? (hỏi lại, không phải lời hứa)
늦지 않은게요: *lời hứa là -(으)ㄹ게요: 않을게요
오게어요: *viết sai chính tả, đúng là 겠
맛있게어요: *viết sai chính tả, đúng là 겠
조겠어요: *viết sai chính tả, thân từ là 좋-
추우네요: *ㅂ chỉ đổi khi gặp nguyên âm; trước 네요 vẫn là 춥
맛네요: *thiếu 있다: 맛있네요
시은네요: *시 (bài thơ) + 이네요, nói gọn là 시네요
시하네요: *시 (bài thơ) + 이네요, nói gọn là 시네요
시는네요: *시 (bài thơ) + 이네요, nói gọn là 시네요
가고 보세요: đi rồi hãy xem; “thử làm” là -아/어 보다
먹고 봤어요: đã ăn rồi xem; “thử làm” là -아/어 보다
듣고 보세요: nghe rồi hãy xem; “thử làm” là -아/어 보다
이워 보세요: *입다 không phải bất quy tắc ㅂ: 입어 보세요
버스거나: *-거나 chỉ gắn vào động từ, tính từ; danh từ dùng (이)나
산거나: *-거나 chỉ gắn vào động từ, tính từ; danh từ dùng (이)나
김밥거나: *-거나 chỉ gắn vào động từ, tính từ; danh từ dùng (이)나
빵거나: *-거나 chỉ gắn vào động từ, tính từ; danh từ dùng (이)나
빵하거나: *빵 là danh từ thường, không đi với 하다
전화거나: *-거나 chỉ gắn vào động từ: 전화하거나
전화이나: *전화 không có patchim nên là 전화나; mà ở đây cần động từ 전화하다
읽이나: *(이)나 gắn vào danh từ; động từ dùng -거나
잔거나: *-거나 không gắn vào danh từ; “tận …” là (이)나
마리거나: *-거나 không gắn vào danh từ; “tận …” là (이)나
개거나: *-거나 không gắn vào danh từ; “tận …” là (이)나
사면 좋겠어요: mong là mua (từ 사다)
합격면 좋겠어요: *thiếu 하다: 합격하면
오고 좋겠어요: *“mong là …” là -(으)면 좋겠다
있고 좋겠어요: *“mong là …” là -(으)면 좋겠다
취직한 위해서: *động từ phải thêm -기: 취직하기 위해서
취직하고 위해서: *động từ phải thêm -기: 취직하기 위해서
취직하는 위해서: *động từ phải thêm -기: 취직하기 위해서
건강하기: *건강 là danh từ, đi với 을 위해서
가족기: *가족 là danh từ, đi với 을 위해서
하얘: trắng (đứng cuối câu, nói trống không)
노래: bài hát; hoặc “vàng” khi đứng cuối câu
빨개해요: *빨갛다 + 아요 thành 빨개요, không thêm 해
깨끗어졌어요: *깨끗하다 + 아/어지다 thành 깨끗해지다
따뜻어질: *따뜻하다 + 아/어지다 thành 따뜻해지다
따뜻해지을: *지 không có patchim nên không thêm 을: 따뜻해질
큰 때문에: *tính từ phải thêm -기: 크기 때문에
온 때문에: *động từ phải thêm -기: 오기 때문에
한 때문이에요: *động từ phải thêm -기: 했기 때문이에요
했 때문이에요: *thiếu -기: 했기 때문이에요
숙제이기 때문에: vì đó là bài tập; “vì (có) bài tập” chỉ cần 숙제 때문에
숙제기를 때문에: *danh từ gắn thẳng: 숙제 때문에
숙제를 때문에: *danh từ gắn thẳng, không thêm 를: 숙제 때문에
오기 때문에: vì đến nên …; nhưng -기 때문에 không đi với câu rủ, câu bảo
하기 때문에요: *đáp lý do là -기 때문이에요; việc đã qua là 했기
봐요: xem (hiện tại, chưa phải quá khứ)
보거나요: *-거나 không đứng cuối câu
들고 있어요: đang cầm (từ 들다)
들어 있어요: có ở bên trong
읽고 있어요: đang đọc; với người trên phải dùng 계시다
읽어 계세요: *“đang đọc” là -고 있다: 읽고 계세요
써 있는: có viết sẵn ở đó; “đang viết” là 쓰고 있다
쓰고 있어: đang viết (đứng cuối câu); đứng trước danh từ phải là 있는
쓰고 있은: *있다 đứng trước danh từ là 있는
든 적이 있어요: đã từng cầm (từ 들다)
많기 때문에서요: *đáp lý do là 많기 때문이에요
갔서요: *đúng là 가서요
들면서: vừa cầm vừa … (từ 들다)
운전면서: *thiếu 하다: 운전하면서
커피이요: *요 gắn thẳng vào sau: 커피요
커피을요: *không cần trợ từ, 요 gắn thẳng: 커피요
커피으요: *요 gắn thẳng vào sau: 커피요
백화점에서이요: *요 gắn thẳng vào sau: 백화점에서요
백화점를요: *hỏi ở đâu thì giữ 에서: 백화점에서요
백화점에서예: *phải là 요
동생하고이요: *요 gắn thẳng vào sau: 동생하고요
동생를요: *hỏi với ai thì giữ 하고: 동생하고요
동생가요: *hỏi với ai thì giữ 하고: 동생하고요
들면 안 돼요: không được cầm (từ 들다)
먹도 안 돼요: *“không được …” là -(으)면 안 되다
찍고 안 돼요: *“không được …” là -(으)면 안 되다
버리고 안 돼요: *“không được …” là -(으)면 안 되다
올 같아요: *thiếu 것: 올 것 같아요
맛일 것 같아요: chắc là vị; “ngon” là 맛있다
선생님을 것 같아요: *danh từ đi với 일 것 같다
선생님 것 같아요: có vẻ là của thầy cô; “chắc là thầy cô” là 선생님일 것 같다
선생님할 것 같아요: *danh từ đi với 일 것 같다
났어요: đã xảy ra, đã mọc (từ 나다)
나왔어요: đã đi ra, đã hiện ra (từ 나오다)
져서: thua nên … (từ 지다)
저서: *젓다 + 어서 thành 저어서, không rút gọn
그세요: *긋다 bỏ ㅅ nhưng vẫn giữ 으: 그으세요
질: sẽ thua (từ 지다)
오는 지: *đã được bao lâu tính từ việc đã xảy ra, nên dùng -(으)ㄴ 지
올 지: *đã được bao lâu tính từ việc đã xảy ra, nên dùng -(으)ㄴ 지
왔는 지: *đã được bao lâu là -(으)ㄴ 지: 온 지
배우는 지: *đã được bao lâu tính từ việc đã xảy ra, nên dùng -(으)ㄴ 지
배울 지: *đã được bao lâu tính từ việc đã xảy ra, nên dùng -(으)ㄴ 지
언제: khi nào
몇: mấy, bao nhiêu; đi với đơn vị đếm
어떻게: thế nào, bằng cách nào
먹기 후에: *“sau khi” là -(으)ㄴ 후에; -기 đi với 전에
졸업하기 후에: *“sau khi” là -(으)ㄴ 후에; -기 đi với 전에
수업한는: *수업 là danh từ, gắn thẳng: 수업 후에
수업하기: *수업 là danh từ, gắn thẳng: 수업 후에
수업을: *danh từ gắn thẳng với 후에, không thêm 을
가기로 했어요: đã quyết định đi; còn đang tính, chưa chắc thì dùng -(으)려고 하다
식사고로: *“quyết định” là -기로 하다: 식사하기로
가고로 했어요: *“quyết định” là -기로 하다
간기로 했어요: *-기로 gắn thẳng vào thân từ: 가기로
조운데: *좁다 không phải bất quy tắc ㅂ, chữ ㅂ giữ nguyên
잔데: *자다 là động từ, không dùng -ㄴ데; quá khứ là 잤는데
컸은데: *sau 았/었 dùng 는데; mà ở đây là hiện tại: 큰데
친구께서: 께서 là chủ ngữ kính ngữ; “từ ai” là 한테서, 에게서
동생께서: 께서 là chủ ngữ kính ngữ (người trên làm gì)
동생에서: *에서 chỉ nơi chốn; với người dùng 에게, 한테
동생에게서: từ em (nhận từ em); ở đây là “cho em”
서둘르세요: *trước 으세요 giữ nguyên 서두르: 서두르세요
서두러세요: *trước 으세요 giữ nguyên 서두르: 서두르세요
들랐어요: *들르다 + 었어요 thành 들렀어요
들럴렀어요: *들르다 + 었어요 thành 들렀어요
봐고 돼요: *“… cũng được” là -아도/어도 되다: 봐도 돼요
가고 돼요: *“… cũng được” là -아도/어도 되다: 가도 돼요
있어니까요: *vì … ạ là -(으)니까요: 있으니까요
많니까요: *có patchim nên cần 으: 많으니까요
싸는 있어요: *“đang …” là -고 있다: 싸고 있어요
싸 있어요: *“đang …” là -고 있다: 싸고 있어요
듣어 있어요: *“đang …” là -고 있다: 듣고 있어요
키어 드릴까요: *từ này là 켜다, dạng -아/어 vẫn là 켜
더을 때: *ㅂ đổi thành 우 rồi mới thêm ㄹ: 더울 때
매을 것 같아요: *ㅂ đổi thành 우 rồi mới thêm ㄹ: 매울 것 같아요
춥면: *có patchim nên thêm 으, rồi ㅂ đổi thành 우: 추우면
먹 전에: *thiếu -기: 먹기 전에
자 전에: *thiếu -기: 자기 전에
크 때문에: *thiếu -기: 크기 때문에
만들언: *trước danh từ, việc đã xong là -(으)ㄴ: 만든
받었은: *trước danh từ, việc đã xong là -(으)ㄴ: 받은
할을: *hai lần ㄹ: chỉ cần 할
긋세요: *có patchim nên thêm 으, rồi ㅅ rụng: 그으세요
짓일: *có patchim nên thêm 을, rồi ㅅ rụng: 지을
잤은데: *sau 았/었 dùng 는데: 잤는데
쌌은데: đã rẻ mà …; sau 았/었 cũng phải dùng 는데, và ở đây là hiện tại
가 못했어요: *thiếu 지: 가지 못했어요
보내 못해요: *thiếu 지: 보내지 못해요
`,t1:`
하나만: chỉ một; đi với câu khẳng định, còn 밖에 đi với câu phủ định
하나도: một cái cũng (không) …, tức là không có cái nào
하나가밖에: *밖에 gắn thẳng sau danh từ, không thêm 가
남았어요: còn lại; nhưng sau 밖에 phải là câu phủ định
있어요: có; nhưng sau 밖에 phải là câu phủ định
남아요: còn lại; nhưng sau 밖에 phải là câu phủ định
잤어요: đã ngủ; nhưng sau 밖에 phải là câu phủ định
자요: ngủ; nhưng sau 밖에 phải là câu phủ định
잘 수 있어요: ngủ được; nhưng sau 밖에 phải là câu phủ định
흐엉이고: là Hương và …; “tên là …” dùng (이)라고 하다
마이고: là Mai và …; “tên là …” dùng (이)라고 하다
한다: làm, nói (đứng cuối câu); trước danh từ phải là 하는
해요: làm, nói (đứng cuối câu); trước danh từ phải là 하는
하고: và …; trước danh từ phải là 하는
개강하다: dạng gốc trong từ điển, chưa chia
읽다: dạng gốc trong từ điển, chưa chia
살다: dạng gốc trong từ điển, chưa chia
읽ㄴ다: *có patchim thì dùng -는다: 읽는다
들며: cầm và … (từ 들다)
친절며: *thiếu 하다: 친절하며
간 길이에요: là con đường đã đi; “đang trên đường” là -는 길
갈 길이에요: là con đường sẽ đi; “đang trên đường” là -는 길
간 길에: trên con đường đã đi; “trên đường đi” là 가는 길에
갈 길에: trên con đường sẽ đi; “trên đường đi” là 가는 길에
돌아온 길에: trên con đường đã về; “trên đường về” là 돌아오는 길에
돌아올 길에: trên con đường sẽ về; “trên đường về” là 돌아오는 길에
도와준 때문에: *때문에 đi với -기; ở đây là kết quả tốt nên dùng -(으)ㄴ 덕분에
선생님이 덕분에: *danh từ gắn thẳng, không thêm 이: 선생님 덕분에
선생님인 덕분에: *danh từ gắn thẳng: 선생님 덕분에
선생님을 덕분에: *danh từ gắn thẳng, không thêm 을: 선생님 덕분에
덕분에: nhờ … (kết quả tốt)
대신에: thay cho …
위해서: vì, để … (mục đích)
때문에: vì … (nguyên nhân)
만큼에: *만큼 (bằng, đến mức) không đi với 에
오신가요: *오시다 là động từ nên dùng -나요: 오시나요
오시은가요: *오시다 là động từ nên dùng -나요: 오시나요
얼마나요: *thiếu 이다: 얼마 + 인가요
얼마하나요: *danh từ đi với 인가요, không đi với 하다
시작하지: bắt đầu chứ; “có … không” lồng trong câu là -는지
시작한지: *động từ ở hiện tại dùng -는지: 시작하는지
누가지: *누구 + 인지 thành 누구인지, 누군지
누구는지: *danh từ, đại từ đi với 인지
누구은지: *danh từ, đại từ đi với 인지
멀지요: xa nhỉ, xa chứ
자면 게: *khuyên “nên …” là -는 게 좋다
잔 게: việc đã ngủ; khuyên “nên …” luôn là -는 게 좋다
자기 게: *khuyên “nên …” là -는 게 좋다
간 게: việc đã đi; khuyên “nên …” luôn là -는 게 좋다
갈 게: việc sẽ đi; khuyên “nên …” luôn là -는 게 좋다
가기 게: *khuyên “nên …” là -는 게 좋다
좋을래요: *-(으)ㄹ래요 hỏi ý muốn làm gì, chỉ đi với động từ
피곤한 보여요: *“trông có vẻ” là -아/어 보이다: 피곤해 보여요
피곤해 봐요: *봐요 là xem, thử; “trông có vẻ” là 보여요
어려워 봐요: *봐요 là xem, thử; “trông có vẻ” là 보여요
좋아 보는데: *보다 là xem, thử; “trông có vẻ” là 보이다
아픈 같아요: *thiếu 것: 아픈 것 같아요
자는 같아요: *thiếu 것: 자는 것 같아요
온 것 같아요: hình như đã đến; ở đây là việc sắp xảy ra
올 것 같아요: chắc là sẽ đến; ở đây là việc đã xảy ra
왔을 것 같아요: chắc là đã đến; ở đây là việc sắp xảy ra
재미기는 하지만: *thiếu 있다: 재미있기는
재미있는 하지만: *phải là -기는 하다: 재미있기는
드기는 하지만: *ㄹ không rụng trước ㄱ: 들기는
들고 나서: cầm lên xong rồi … (từ 들다)
가고 나서: đi xong rồi …; đi đến rồi làm gì ở đó thì dùng 가서
볶었다가: *볶다 có ㅗ nên quá khứ là 볶았; đang xào dở thì dùng 볶다가
굽다가: đang nướng dở thì …; ở đây là nướng xong hẳn
맛있는: ngon (đứng trước danh từ); bổ nghĩa cho động từ dùng 맛있게
맛있어: ngon (đứng cuối câu); bổ nghĩa cho động từ dùng 맛있게
매운: cay (đứng trước danh từ); bổ nghĩa cho động từ dùng 맵게
매우게: *ㅂ chỉ đổi khi gặp nguyên âm; trước 게 vẫn là 맵
연한: mềm (đứng trước danh từ); bổ nghĩa cho động từ dùng 연하게
연게: *thiếu 하다: 연하게
기억기: *thiếu 하다: 기억하기
만들면려: *“muốn … thì” là -(으)려면
송금려면: *thiếu 하다: 송금하려면
가수를처럼: *처럼 gắn thẳng sau danh từ, không thêm 를
가수가처럼: *처럼 gắn thẳng sau danh từ, không thêm 가
가수 같은: giống như ca sĩ, đứng trước danh từ; trước động từ, tính từ dùng 처럼, 같이
처럼: như, đứng trước động từ, tính từ; trước danh từ dùng 같은
같이: như, đứng trước động từ, tính từ; trước danh từ dùng 같은
같아: giống như (đứng cuối câu); trước danh từ dùng 같은
어제처럼: giống như hôm qua
어제 같은: giống như hôm qua (đứng trước danh từ)
어제만: chỉ hôm qua
먹군요: *먹다 là động từ, hiện tại phải thêm 는: 먹는군요
추운구나: *tính từ gắn thẳng: 춥구나
추워구나: *tính từ gắn thẳng: 춥구나
작았은 편이에요: *quá khứ chia ở cuối: 작은 편이었어요
나서 바람에: *phải là -는 바람에
도와주는 바람에: vì giúp nên (hỏng việc) …; kết quả tốt thì không dùng 바람에
도와주러: (đi, đến) để giúp
도와주지만: giúp nhưng …
오는 바람에: vì (bất ngờ) đến nên (hỏng việc) …; không đi với câu khuyên, câu rủ
와서: vì đến nên …; nhưng -아서/어서 không đi với câu khuyên, câu rủ
오기 때문에: vì đến nên …; nhưng -기 때문에 không đi với câu khuyên, câu rủ
회의는 중이세요: *danh từ gắn thẳng: 회의 중
회의를 중이세요: *danh từ gắn thẳng: 회의 중
회의 중세요: *중 có patchim nên là 중이세요
수업을 중에: *danh từ gắn thẳng: 수업 중에
수업 중이: *“trong lúc” là 중에
수업하기 중에: *động từ đi với -는 중에: 수업하는 중에
늦기 않도록 하겠습니다: *phủ định là -지 않다: 늦지 않도록
주우도록 하셨어요: *ㅂ chỉ đổi khi gặp nguyên âm; trước 도록 vẫn là 줍
메모하기도록 하세요: *도록 gắn thẳng vào thân từ: 메모하도록
학생는 줄: *danh từ đi với 인 줄: 학생인 줄
학생 줄: *thiếu 이다: 학생인 줄
학생은 줄: *danh từ đi với 인 줄: 학생인 줄
친 줄 알아요: nghĩ là đã đánh (đàn); “biết cách” là -(으)ㄹ 줄 알다
치기 줄 알아요: *“biết cách” là -(으)ㄹ 줄 알다
불를 줄 몰라요: *trước (으)ㄹ giữ nguyên 부르: 부를
담글 수 아세요: *수 đi với 있다, 없다; “biết cách” là 줄 알다
고시원을 비해: *“so với” là 에 비해
고시원에 대해: về, nói về gosiwon
고시원을 위해: vì, dành cho gosiwon
작년을 비해: *“so với” là 에 비해
작년이 비해: *“so với” là 에 비해
작년보다 비해: *보다 và 비해 cùng nghĩa, chỉ dùng một: 작년에 비해
사는에 비해: *động từ phải thêm 것: 사는 것에 비해
행복하세요: chúc hạnh phúc, hãy hạnh phúc (cả câu); trước 바라다 phải là -기
행복하시는: *trước 바라다 phải là -기
행복하셔서: vì hạnh phúc nên …; trước 바라다 phải là -기
하 주시기 바랍니다: *하다 + 아/어 주다 thành 해 주다
해 주세요 바랍니다: *trước 바라다 phải là -기: 해 주시기
하고 주시기 바랍니다: *“làm giúp” là -아/어 주다: 해 주시기
바래요: *hay nghe khi nói, nhưng viết chuẩn là 바라요
바러요: *바라다 + 아요 thành 바라요
바르아요: *바라다 + 아요 thành 바라요
아무 때도: (không) lúc nào cả
아무 데나: chỗ nào cũng được
아무나: ai cũng được
아무 데도: (không) chỗ nào cả
아무거나: cái gì cũng được
아무 때나: lúc nào cũng được
아무것도: (không) cái gì cả
가다고: *động từ kể lại dùng -ㄴ/는다고: 간다고
읽다고: *động từ kể lại dùng -ㄴ/는다고: 읽는다고
없라고: *kể lại câu trần thuật dùng -다고: 없다고
관광지다고: *danh từ kể lại dùng (이)라고: 관광지라고
관광지이다고: *danh từ kể lại dùng (이)라고: 관광지라고
관광지는다고: *danh từ kể lại dùng (이)라고: 관광지라고
가는다고: *가다 không có patchim nên là 간다고 (nói là đi)
가자고: rủ đi (kể lại lời rủ)
필요하다냐고: *kể lại câu hỏi dùng -냐고: 필요하냐고
학생이냐고: hỏi có phải học sinh không; ở đây là kể lại câu trả lời
학생다고: *danh từ kể lại dùng (이)라고: 학생이라고
학생이다고: *danh từ kể lại dùng (이)라고: 학생이라고
갈까 해요: đang tính đi; đã quyết, đã hẹn rồi thì dùng -기로 하다
가는 것 했어요: *“đã quyết định” là -기로 하다
갈기로 했어요: *-기로 gắn thẳng vào thân từ: 가기로
할 거예: *lời nói thân mật của 거예요 là 거야
할 거해: *lời nói thân mật của 거예요 là 거야
할 거아: *lời nói thân mật của 거예요 là 거야
책야: *책 có patchim nên là 책이야
책이에: *lời nói thân mật của 이에요 là 이야
책이아: *lời nói thân mật của 이에요 là 이야
걱정하지 마세: *bỏ cả 세요: 걱정하지 마
걱정하지 않아: không lo (câu kể); đây không phải lời bảo đừng
걱정하지 못해: không lo được
잤다요: *lời nói thân mật của 잤어요 là 잤어
가라: đi đi! (ra lệnh)
가니: đi à? (hỏi)
먹었자: *-자 là lời rủ, không đi với quá khứ
먹은니: *hỏi thân mật là -니, quá khứ là 먹었니
일어난라: *-아라/어라 gắn vào 일어나: 일어나라
일어나으라: *-아라/어라 gắn vào 일어나: 일어나라
유진이가: Yujin (làm chủ ngữ); gọi tên thì dùng 아/야
유진이아: *gọi tên có patchim thì chỉ thêm 아: 유진아
지수이야: là Jisoo; gọi tên thì là 지수야
지수이아: *gọi tên không có patchim thì thêm 야: 지수야
민준이는: Minjun thì …; gọi tên thì dùng 아/야
들다 보면: cứ cầm thì rồi sẽ … (từ 들다)
쓰는 보면: *“cứ … thì” là -다(가) 보면: 쓰다 보면
듣는 보면: *“cứ … thì” là -다(가) 보면: 듣다 보면
하다 보면: cứ làm rồi sẽ …; ở đây là “đang làm thì”
하거나: làm hoặc …
하려고: để làm, định làm
왔슴: *đuôi danh từ hóa là -(으)ㅁ, viết 왔음
왔임: *đuôi danh từ hóa là -(으)ㅁ, viết 왔음
중음: *중이다 bỏ 다, thêm ㅁ: 중임
중이음: *중이다 bỏ 다, thêm ㅁ: 중임
중함: *중이다 bỏ 다, thêm ㅁ: 중임
바램: *hay nghe khi nói, nhưng viết chuẩn là 바람
바랐: *thiếu đuôi: 바라다 thêm ㅁ thành 바람
만들임: *만들다 thêm ㅁ và giữ ㄹ: 만듦
만듬: *viết sai chính tả, phải giữ ㄹ: 만듦
만들음: *thân từ có patchim ㄹ không thêm 으: 만듦
정리하라다고: *kể lại lời bảo dùng -(으)라고: 정리하라고
들라고: bảo cầm lên (từ 들다)
늦지 않으라고: *bảo đừng làm gì là -지 말라고
안 늦으라고: *bảo đừng làm gì là -지 말라고
늦지 말으라고: *말다 có patchim ㄹ nên không thêm 으: 말라고
주라고: bảo đưa cho người khác; xin cho chính người nói thì dùng 달라고
줘라고: *kể lại lời bảo dùng -(으)라고: 주라고; xin cho người nói là 달라고
드리라고: bảo đưa cho người trên
가져오자고: rủ cùng mang đến
가져온다고: nói là sẽ mang đến
가져오냐고: hỏi có mang đến không
가라고: bảo đi (kể lại lời bảo)
간다고: nói là đi (kể lại lời kể)
가냐고: hỏi có đi không (kể lại câu hỏi)
끝나고 가요: xong rồi đi; “sắp xong, đang dần xong” là 끝나 가요
끝난 가요: *“đang dần …” là -아/어 가다: 끝나 가요
끝나서 가요: vì xong nên đi; “sắp xong, đang dần xong” là 끝나 가요
익숙해지고 가요: quen rồi mới đi; “đang dần quen” là 익숙해져 가요
익숙해지어서 가요: *지 + 어 phải rút gọn thành 져: 익숙해져 가요
익숙해진 가요: *“đang dần …” là -아/어 가다: 익숙해져 가요
찾고 가면서: *“dần dần tìm” là -아/어 가다: 찾아 가면서
찾는 가면서: *“dần dần tìm” là -아/어 가다: 찾아 가면서
찾으러 가면서: vừa đi (để) tìm vừa …; “dần dần tìm” là 찾아 가면서
배우고 왔어요: học xong rồi đến; “học từ trước tới nay” là 배워 왔어요
배워 가요: học dần từ nay về sau; “từ trước tới nay” là -아/어 오다
배우러 왔어요: đến để học; “học từ trước tới nay” là 배워 왔어요
도우고 왔어요: *돕다 + 고 là 돕고; “giúp từ trước tới nay” là 도와 왔어요
도우러 왔어요: đến để giúp; “giúp từ trước tới nay” là 도와 왔어요
끝나 왔어요: *오다 là từ trước tới nay; sắp xong thì dùng 끝나 가요
끝나고 왔어요: xong rồi đến; “sắp xong” là 끝나 가요
끝나러 가요: *-(으)러 (đi để) không hợp với 끝나다; “sắp xong” là 끝나 가요
바쁘지만: bận nhưng …; “dù bận” là 바빠도
바쁘면: nếu bận
오면: nếu đến
기다리면@14-1: nếu chờ
기다리지만: chờ nhưng …; “dù chờ” là 기다려도
멋있는거든요: *-거든요 gắn thẳng vào thân từ: 멋있거든요
멋있은거든요: *-거든요 gắn thẳng vào thân từ: 멋있거든요
받은거든요: *quá khứ là 받았: 받았거든요
받았는거든요: *-거든요 gắn thẳng: 받았거든요
생일하거든요: *danh từ đi với 이거든요
재미있는던데요: *-던데요 gắn thẳng vào thân từ: 재미있던데요
큰던데요: *-던데요 gắn thẳng vào thân từ: 크던데요
컸는던데요: *-던데요 gắn thẳng vào thân từ: 크던데요
재미있은데요: *있다 đi với 는데요, và ở đây là nhớ lại: 재미있던데요
오던데요: (lúc nãy tôi thấy) đang đến; đang thấy trước mắt thì dùng -네요
왔던데요: (tôi thấy) đã đến rồi; đang thấy trước mắt thì dùng -네요
오거든요: vì … đang đến mà (nêu lý do)
순서처럼: giống như thứ tự; “theo đúng thứ tự” là 순서대로
순서는 대로: *대로 gắn thẳng sau danh từ: 순서대로
순서에 대로: *대로 gắn thẳng sau danh từ: 순서대로
사실처럼: giống như thật; “đúng như sự thật” là 사실대로
사실한 대로: *사실 là danh từ, gắn thẳng: 사실대로
사실에 대로: *대로 gắn thẳng sau danh từ: 사실대로
아버지대로: theo ý bố, đúng như bố; “giống như bố” là 아버지처럼
아버지 같은: giống bố, đứng trước danh từ; trước động từ, tính từ dùng 처럼
아버지는 대로: *“giống như” là 처럼, 같이
기다리면@15-2: nếu chờ; 기다리면 안 되다 là “không được chờ”, ngược ý
기다리지 말면: *phủ định ở đây là -지 않다: 기다리지 않으면
들지 않으면: nếu không cầm (từ 들다)
들으면: nếu nghe; 들으면 안 되다 là “không được nghe”, ngược ý
들으지 않으면: *ㄷ chỉ đổi khi gặp nguyên âm; trước 지 vẫn là 듣
출근하면 안 됐어요: đã không được đi làm, ngược ý
출근하지 않았으면 안 돼요: *quá khứ chia ở cuối: 안 됐어요
먹는: đang ăn; “đang định” là -(으)려던 참
나가던려: *“đang định” là -(으)려던 참: 나가려던
전화한던: *“đang định” là -(으)려던 참: 전화하려던
휴일했으면: *danh từ đi với 이었으면/였으면
바쁘신나요: *-나요 gắn thẳng: 바쁘시나요; -(으)ㄴ가요 thì là 바쁘신가요
많인다: *văn viết, tính từ giữ nguyên dạng gốc: 많다
많은다: *văn viết, tính từ giữ nguyên dạng gốc: 많다
많는다: *văn viết, tính từ giữ nguyên dạng gốc: 많다
듣라고: *có patchim thì thêm 으, và ㄷ đổi thành ㄹ: 들으라고
듣며: *có patchim thì thêm 으, và ㄷ đổi thành ㄹ: 들으며
듣은 나서: *“làm xong rồi” là -고 나서: 듣고 나서
바라음: *바라다 không có patchim nên chỉ thêm ㅁ: 바람
읽언다고: *động từ có patchim dùng -는다고: 읽는다고
공부해겠어요: *thiếu 야: 공부해야겠어요
해겠어요: *thiếu 야: 해야겠어요
합격했면: *sau 았/었 phải thêm 으: 합격했으면
컸면: *sau 았/었 phải thêm 으: 컸으면
볶으다가: *-다가 gắn thẳng vào thân từ: 볶다가
오았음: *오 + 았 phải rút gọn thành 왔: 왔음
자 것 같아요: *“đang …” là -는 것 같다: 자는 것 같아요
가 대신에: *động từ hiện tại dùng -는 대신에: 가는 대신에
멀 대신에: *tính từ dùng -(으)ㄴ 대신에: 먼 대신에
가 나서: *-고 나서 không bỏ 고; đi đến rồi làm gì ở đó thì dùng 가서
늦지 않아도록 하겠습니다: *도록 gắn thẳng: 늦지 않도록
늦지 않은도록 하겠습니다: *도록 gắn thẳng: 늦지 않도록
잤아: *sau 았/었 luôn là 어: 잤어
자았어: *자 + 았 phải rút gọn thành 잤: 잤어
찾는: đang tìm (đứng trước danh từ); trước 쉽다, 어렵다 phải là -기: 찾기
걸리는: bị mắc (đứng trước danh từ); trước 쉽다, 어렵다 phải là -기: 걸리기
기억하는: đang nhớ (đứng trước danh từ); trước 쉽다, 어렵다 phải là -기: 기억하기
`,t2:`
오나 봤어요: *mẫu này luôn kết thúc bằng 봐요: 오나 봐요
좋아 봐요: *-아/어 봐요 là “thử làm”; “hình như” là -(으)ㄴ가 봐요
맛있어 봐요: *-아/어 봐요 là “thử làm”; “hình như” là 맛있나 봐요
추워 봐요: *-아/어 봐요 là “thử làm”; “hình như” là -(으)ㄴ가 봐요
맛인가 봐요: hình như là vị; “ngon” là 맛있다
온가 봐요: *오다 là động từ nên dùng -나 보다: 오나 봐요
오은가 봐요: *오다 là động từ nên dùng -나 보다: 오나 봐요
맛있은가 봐요: *있다, 없다 đi với -나 보다: 맛있나 봐요
좋는가 봐요: *좋다 là tính từ, có patchim nên dùng -은가: 좋은가 봐요
춥는가 봐요: *춥다 là tính từ: 추운가 봐요
굶다고요: *động từ hiện tại dùng -ㄴ/는다고요: 굶는다고요
굶으라고요: bảo nhịn ăn á?
원다고요: *danh từ đi với (이)라고요: 원이라고요
원이다고요: *danh từ đi với (이)라고요: 원이라고요
원이자고요: *danh từ đi với (이)라고요: 원이라고요
짧는다고요: *짧다 là tính từ, không thêm 는: 짧다고요
짧은다고요: *tính từ gắn thẳng: 짧다고요
짧라고요: *nhắc lại lời kể dùng -다고요: 짧다고요
염색했는다고요: *sau 았/었 gắn thẳng 다고요: 염색했다고요
염색했라고요: *nhắc lại lời kể dùng -다고요: 염색했다고요
계절에 따르면: theo … (nguồn tin nói rằng); “tùy theo mùa” là 계절에 따라
계절을 따라: đi theo mùa; “tùy theo mùa” là 계절에 따라
계절에 대해: về, nói về mùa
계절에 따라: tùy theo mùa, đứng trước động từ, tính từ; trước danh từ dùng 따른
계절에 따르고: *trước danh từ dùng 에 따른
일기 예보에 따라: tùy theo dự báo thời tiết; nêu nguồn tin thì dùng 에 따르면
일기 예보에 따른: tùy theo dự báo (đứng trước danh từ); nêu nguồn tin thì dùng 에 따르면
일기 예보에 대해: về, nói về dự báo thời tiết
일기 예보를 따르면: *nêu nguồn tin là 에 따르면
금요일하잖아요: *danh từ đi với (이)잖아요
싼잖아요: *-잖아요 gắn thẳng vào thân từ: 싸잖아요
잤잖아요: ngủ rồi mà (bạn cũng biết đấy); người nghe chưa biết thì dùng -거든요
잤던데요: (tôi thấy) đã ngủ rồi
잤을까요: không biết đã ngủ chưa nhỉ?
들자마자: vừa cầm lên là … (từ 들다)
들으자마자: *ㄷ chỉ đổi khi gặp nguyên âm; trước 자 vẫn là 듣
들어가고자마자: *-자마자 gắn thẳng vào thân từ: 들어가자마자
먹었어요: đã ăn (tự mình ăn); “cho ăn” là 먹이다
먹혔어요: đã bị ăn; “cho ăn” là 먹이다
먹겼어요: *먹다 thêm 이: 먹이다 (cho ăn)
잤어요: đã ngủ (tự mình ngủ); “ru ngủ” là 재우다
자였어요: *자다 đổi thành 재우다 (ru ngủ)
재었어요: đã đo (từ 재다); “ru ngủ” là 재우다
돌아: tự quay; “cho chạy, cho quay” là 돌리다
돌여: *돌다 thêm 리: 돌리다 (cho chạy)
돌혀: *돌다 thêm 리: 돌리다 (cho chạy)
웃어요: (tự) cười; “làm cười” là 웃기다
웃여요: *웃다 thêm 기: 웃기다 (làm cười)
웃혀요: *웃다 thêm 기: 웃기다 (làm cười)
끓어서: (nước) sôi nên …; “đun sôi” là 끓이다
끓혀서: *끓다 thêm 이: 끓이다 (đun sôi)
끓겨서: *끓다 thêm 이: 끓이다 (đun sôi)
가던: đang đi dở, trước hay đi; đã từng đi xong rồi thì dùng 갔던
가수인: là ca sĩ (hiện tại); trước đây từng là thì dùng 가수였던
가수했던: *danh từ đi với 이었던/였던
무서워요: (tôi) sợ, đáng sợ; nói về cảm xúc người khác dùng 무서워하다
기쁘셨어요: đã vui (kính ngữ); nói về cảm xúc người khác dùng 기뻐하다
기뻐셨어요: *cảm xúc người khác là 기뻐하다: 기뻐하셨어요
기쁘하셨어요: *phải là dạng -아/어 + 하다: 기뻐하셨어요
무섭해요: *phải là dạng -아/어 + 하다: 무서워해요
슬프지: buồn (nói cảm xúc của mình); nói về người khác dùng 슬퍼하다
슬픈하지: *phải là dạng -아/어 + 하다: 슬퍼하지
슬프하지: *phải là dạng -아/어 + 하다: 슬퍼하지
싼대요: *싸다 (rẻ) là tính từ, gắn thẳng: 싸대요
싸는대요: *싸다 (rẻ) là tính từ, gắn thẳng: 싸대요
싸래요: bảo hãy gói (kể lại lời bảo)
하대요: *động từ hiện tại dùng -ㄴ/는대요: 한대요
간호사대요: *danh từ đi với (이)래요: 간호사래요
간호사이대요: *danh từ đi với (이)래요: 간호사래요
간호사는대요: *danh từ đi với (이)래요: 간호사래요
있재요: rủ ở lại (kể lại lời rủ)
있으래요: bảo ở lại (kể lại lời bảo)
있대요: nghe nói là có (kể lại lời kể)
있는냬요: *-냬요 gắn thẳng vào thân từ: 있냬요
먼냬요: *-냬요 gắn thẳng, ㄹ rụng: 머냬요
머래요: *kể lại câu hỏi dùng -냬요: 머냬요
올 거대요: *“nói là sẽ đến” là 올 거래요; kể lại câu hỏi dùng 거냬요
올 거는냬요: *-냬요 gắn thẳng: 올 거냬요
내라래요: *kể lại lời bảo chỉ cần -(으)래요: 내래요
들래요: (tôi) muốn cầm (từ 들다)
듣래요: *có patchim thì thêm 으, và ㄷ đổi thành ㄹ: 들으래요
가자요: *-자 là lời rủ thân mật, không thêm 요; kể lại lời rủ là 가재요
보래요: bảo hãy xem (kể lại lời bảo)
본대요: nói là xem (kể lại lời kể)
보냬요: hỏi có xem không (kể lại câu hỏi)
잘한야: *“phải … thì mới” là -아야/어야: 잘해야
있지: có chứ; “có … không” lồng trong câu là 있는지
언제한지: *danh từ, đại từ đi với 인지: 언제인지
언제는지: *danh từ, đại từ đi với 인지: 언제인지
언제이는지: *danh từ, đại từ đi với 인지: 언제인지
있은지: *있다 đi với -는지: 있는지
있은는지: *있다 đi với -는지: 있는지
어려워지: *“khó thế nào” lồng trong câu là -(으)ㄴ지: 어려운지
닫아요: đóng (tự tay đóng); “bị đóng, tự đóng” là 닫히다
닫여요: *닫다 thêm 히: 닫히다 (bị đóng)
닫겨요: *닫다 thêm 히: 닫히다 (bị đóng)
봐요: xem, nhìn; “được thấy, nhìn thấy” là 보이다
보혀요: *보다 thêm 이: 보이다 (được thấy)
보겨요: *보다 thêm 이: 보이다 (được thấy)
잡았어요: đã bắt; “bị bắt” là 잡히다
잡였어요: *잡다 thêm 히: 잡히다 (bị bắt)
잡겼어요: *잡다 thêm 히: 잡히다 (bị bắt)
들어요: nghe; “nghe thấy, được nghe” là 들리다
듣혀요: *듣다 đổi thành 들리다 (nghe thấy)
들겨요: *듣다 đổi thành 들리다 (nghe thấy)
켜요: bật (tự tay bật); “được bật lên” là 켜지다
켜어요: *“được bật lên” là 켜 + 지다: 켜져요
켜혀요: *“được bật lên” là 켜 + 지다: 켜져요
껐어요: đã tắt (tự tay tắt); “bị tắt” là 꺼지다
끄졌어요: *끄다 + 어지다 thành 꺼지다
끄어졌어요: *ㅡ rụng khi gặp 어: 끄다 + 어지다 thành 꺼지다
이룰: sẽ thực hiện; “được thực hiện” là 이루어지다
이루질: *이루다 + 어지다 thành 이루어지다
이뤄힐: *이루다 + 어지다 thành 이루어지다
간을 때: *“khi đã …” là -았/었을 때: 갔을 때
가을 때: *가다 không có patchim nên là 갈 때; “khi đã đến” là 갔을 때
갔는 때: *“khi đã …” là -았/었을 때: 갔을 때
떨어뜨렸는 때부터: *“từ khi đã …” là -았/었을 때부터
사용했는 때는: *“khi đã …” là -았/었을 때
사용한을 때는: *“khi đã …” là -았/었을 때: 사용했을 때
많는지: *많다 là tính từ, dùng -은지: 많은지
많아지: *trong mẫu 얼마나 … -(으)ㄴ/는지, tính từ là 많은지
크는지: *크다 là tính từ, dùng -ㄴ지: 큰지
커지: *trong mẫu 얼마나 … -(으)ㄴ/는지, tính từ là 큰지
만든신지: *만드시다 + 는지 thành 만드시는지
날리고 했어요: *“thường hay” là -곤 하다: 날리곤 했어요
떠곤 해요: *ㄹ không rụng trước ㄱ: 떨곤
여기에서: ở đây, từ đây; “vào chỗ này” là 여기에(다가)
고향에다가: 에다가 là đặt, thêm vào chỗ nào; nơi đi đến chỉ dùng 에, (으)로
고향에게: *에게 chỉ dùng cho người, con vật
공원에다가: 에다가 là đặt, thêm vào chỗ nào; nơi làm việc gì dùng 에서
재미더라고요: *thiếu 있다: 재미있더라고요
쉬우더라고요: *ㅂ chỉ đổi khi gặp nguyên âm; trước 더라 vẫn là 쉽
공부하더라고요: (tôi thấy người khác) học; việc của mình không dùng -더라고요
공부했더라고요: (tôi thấy người khác) đã học; việc của mình không dùng -더라고요
공부한대요: nghe nói (ai đó) học
비빔밥가야말로: *(이)야말로 thay chỗ 이/가: 비빔밥이야말로
비빔밥를이야말로: *(이)야말로 gắn thẳng: 비빔밥이야말로
청바지가야말로: *(이)야말로 thay chỗ 이/가: 청바지야말로
청바지은야말로: *(이)야말로 gắn thẳng: 청바지야말로
저를야말로: *(이)야말로 gắn thẳng: 저야말로
제가야말로: *(이)야말로 thay chỗ 이/가: 저야말로
값이 비싸요: giá đắt; vế sau phải cùng chiều với vế trước
값은 비싸요: giá thì đắt; vế sau phải cùng chiều với vế trước
값만 비싸요: chỉ có giá là đắt; vế sau phải cùng chiều với vế trước
가던지: đi đấy (nhớ lại việc đã qua); lựa chọn thì là -든지
보던지: xem đấy (nhớ lại việc đã qua); lựa chọn thì là -든지
김밥이던지: 던 là nhớ lại việc đã qua; lựa chọn thì là -든지
김밥을든지: *(이)든지 gắn thẳng, không thêm 을
많아서 가지고: *chỉ dùng 많아 가지고, không thêm 서
사이할수록: *danh từ đi với 일수록: 사이일수록
사이을수록: *danh từ đi với 일수록: 사이일수록
사이수록: *danh từ đi với 일수록: 사이일수록
알뜰하는: *알뜰하다 là tính từ, không dùng 는: 알뜰한
회의 중는: *중이다 đứng trước 모양이다 là 중인
회의 중은: *중이다 đứng trước 모양이다 là 중인
회의 중하는: *중이다 đứng trước 모양이다 là 중인
오는: đang đến; ở đây việc đã xong rồi
올: sẽ đến; ở đây việc đã xong rồi
살느라고: *사다 không có ㄹ: 사느라고
아프느라고: *-느라고 chỉ đi với việc mình chủ động làm; 아프다 thì dùng 아파서
있으라면: nếu bảo ở lại; “nếu có” là 있다면
사장다면: *danh từ đi với (이)라면
사장이다면: *danh từ đi với (이)라면
사장한다면: *danh từ đi với (이)라면
걷다면: *động từ hiện tại dùng -ㄴ/는다면: 걷는다면
걷은다면: *động từ có patchim dùng -는다면: 걷는다면
걸는다면: *ㄷ chỉ đổi khi gặp nguyên âm; trước 는 vẫn là 걷
사 보니까: mua thử thì thấy (từ 사다)
났을 뻔했어요: *“suýt nữa” là -(으)ㄹ 뻔했다, không thêm 았/었 phía trước
날 뻔해요: *mẫu này luôn chia quá khứ: 뻔했어요
지각할 뻔해요: *mẫu này luôn chia quá khứ: 뻔했어요
열어 있었어요: *đồ vật ở trạng thái mở là 열리다: 열려 있다
열은 있었어요: *trạng thái còn giữ nguyên là -아/어 있다: 열려 있었어요
열려고 있었어요: *열려고 là “định mở”; trạng thái mở là 열려 있다
놓아 있어요: *trạng thái “được đặt” là 놓이다: 놓여 있다
놓고 있어요: đang đặt; trạng thái “được đặt” là 놓여 있다
놓은 있어요: *trạng thái “được đặt” là 놓여 있다
들도록: để cầm (từ 들다)
들으도록: *ㄷ chỉ đổi khi gặp nguyên âm; trước 도록 vẫn là 듣
사며: mua và … (từ 사다)
수도하며: *danh từ đi với (이)며
수도는며: *danh từ đi với (이)며
수도으며: *danh từ đi với (이)며
예쁘는 데다가: *예쁘다 là tính từ, không dùng 는: 예쁜 데다가
편리하는 반면에: *편리하다 là tính từ, không dùng 는: 편리한 반면에
하는 정도예요: ở mức vẫn làm; “đến mức” là -(으)ㄹ 정도: 할 정도
보이는 정도로: ở mức nhìn thấy; “đến mức” là -(으)ㄹ 정도: 보일 정도로
없는 정도였어요: ở mức không có; “đến mức” là -(으)ㄹ 정도: 없을 정도
한 정도예요: ở mức đã làm; “đến mức” là -(으)ㄹ 정도: 할 정도
줄이세요: hãy giảm bớt; sau “theo …” phải là câu thuật lại
줄읍시다: *sau “theo …” phải là câu thuật lại: 줄었다고 해요
줄까요: đưa cho nhé?; sau “theo …” phải là câu thuật lại
시작합시다: chúng ta bắt đầu nào; sau “theo …” phải là câu thuật lại
시작하세요: hãy bắt đầu; sau “theo …” phải là câu thuật lại
시작하대요: *động từ hiện tại dùng -ㄴ/는대요: 시작한대요
여자: phụ nữ; ở đây là 열다, ㄹ không rụng trước ㅈ: 열자
돼자: *-자 gắn vào thân từ 되-, không gắn vào 돼 (되어)
공부하다 보니까: cứ học rồi mới thấy … (đã xảy ra); điều sẽ xảy ra dùng 보면
본다 보니까: *-다 보니까 gắn thẳng vào thân từ: 보다 보니까
보자 보니까: *“cứ … rồi mới thấy” là -다 보니까
운동한다 보니까: *-다 보니까 gắn thẳng vào thân từ: 운동하다 보니까
공부한다 보면: *-다 보면 gắn thẳng vào thân từ: 공부하다 보면
죽다 척했어요: *“giả vờ (đã) …” là -(으)ㄴ 척하다: 죽은 척
죽을 척했어요: *“giả vờ (đã) …” là -(으)ㄴ 척하다: 죽은 척
자고 척했어요: *“giả vờ (đang) …” là -는 척하다: 자는 척
자 척했어요: *“giả vờ (đang) …” là -는 척하다: 자는 척
알 척하지만: *“giả vờ (đang) …” là -는 척하다: 아는 척
걸리지 않았도록: *-도록 không gắn vào dạng quá khứ: 걸리지 않도록
걸리지 않으도록: *-도록 gắn thẳng, không thêm 으: 걸리지 않도록
갔은: *“đã từng …” trước danh từ là 갔던
왔은: *việc đã xong là -(으)ㄴ: 온
길었었은데: *sau 았/었 dùng 는데: 길었었는데
살았었은데: *sau 았/었 dùng 는데: 살았었는데
구했는 텐데요: *sau 았/었 là 을 텐데: 구했을 텐데요
구한 텐데요: *“đáng lẽ đã …” là -았/었을 텐데: 구했을 텐데요
구해 텐데요: *“đáng lẽ đã …” là -았/었을 텐데: 구했을 텐데요
아파느라고: *-느라고 chỉ đi với việc mình chủ động làm; 아프다 thì dùng 아파서
아팠느라고: *-느라고 chỉ đi với việc mình chủ động làm; 아프다 thì dùng 아파서
떨어뜨리었 때부터: *thiếu 을, và 리 + 었 phải viết thành 렸: 떨어뜨렸을 때부터
떨어뜨려을 때부터: *thiếu ㅆ của quá khứ: 떨어뜨렸을 때부터
사용해을 때는: *thiếu ㅆ của quá khứ: 사용했을 때는
들 만해요: *듣다 thêm 을, và ㄷ đổi thành ㄹ: 들을 만해요
들은 만해요: *“đáng …” là -(으)ㄹ 만하다: 들을 만해요
들었도록: *-도록 không gắn vào dạng quá khứ: 듣도록
싸서 놓았어요: *không thêm 서 trước 놓다: 싸 놓았어요
`};
window.giaiSai=(()=>{const T={};
const ma=c=>c.charCodeAt(0)-0xAC00,la=c=>c&&ma(c)>=0&&ma(c)<11172,pc=c=>la(c)?ma(c)%28:0,ng=c=>Math.floor(ma(c)%588/28),dau=c=>Math.floor(ma(c)/588),gh=(a,b,t)=>String.fromCharCode(0xAC00+a*588+b*28+t),them=(c,t)=>String.fromCharCode(c.charCodeAt(0)+t);
/* trợ từ: [sau patchim, sau nguyên âm, nghĩa] */
const TR=[['이','가','chỉ chủ ngữ (ai, cái gì …)'],['을','를','chỉ tân ngữ, cái bị tác động (ăn gì, gặp ai …)'],['은','는','nêu chủ đề hoặc so sánh (… thì …)'],['과','와','là “và, với”'],['이나','나','là “hoặc”'],['이랑','랑','là “và, với”'],['으로','로','là “về phía” hoặc “bằng”'],['이라고','라고','là “gọi là, tên là”'],['아','야','dùng để gọi tên'],['이야말로','야말로','là “chính … mới”'],['이든지','든지','là “… hay … cũng được”'],
 ...[['에','chỉ nơi có, nơi đến hoặc thời điểm'],['에서','chỉ nơi làm việc gì, hoặc “từ” một nơi'],['에게','là “cho ai, đến ai”'],['한테','là “cho ai, đến ai”'],['께','là “cho, đến” người trên'],['께서','chỉ chủ ngữ là người trên'],['하고','là “và, với”'],['도','là “cũng”'],['만','là “chỉ”'],['까지','là “đến, cho tới”'],['부터','là “từ” (lúc bắt đầu)'],['보다','là “hơn, so với”']].map(([a,n])=>[a,a,n])];
const AH=[0,2,8],BQ={ㅂ:['춥','덥','맵','어렵','무섭','쉽','굽','줍','돕','무겁'],ㄷ:['듣','걷'],ㅅ:['낫','짓','붓','젓','긋'],ㅎ:['빨갛','하얗','파랗','노랗','어떻'],르:['부르','모르','고르','다르','기르','서두르']},
 loai=s=>Object.keys(BQ).find(k=>BQ[k].some(x=>s===x||s.endsWith(' '+x)))||'';
/* dạng -아/어 */
function A(s){const d=s.slice(0,-1),c=s.slice(-1),k=loai(s),t=pc(c),v=ng(c);if(c==='하')return d+'해';
  if(k==='ㅂ')return d+gh(dau(c),v,0)+(c==='돕'?'와':'워');if(k==='ㄷ')return d+gh(dau(c),v,8)+(AH.includes(v)?'아':'어');if(k==='ㅅ')return d+gh(dau(c),v,0)+(AH.includes(v)?'아':'어');
  if(k==='ㅎ')return d+gh(dau(c),v===2?3:1,0);if(k==='르'){const p=d.slice(-1);return d.slice(0,-1)+gh(dau(p),ng(p),8)+(AH.includes(ng(p))?'라':'러')}
  if(t)return s+(AH.includes(v)?'아':'어');if(v===18){const p=d.slice(-1);return d+gh(dau(c),la(p)&&AH.includes(ng(p))?0:4,0)}
  return d+(v===8?gh(dau(c),9,0):v===13?gh(dau(c),14,0):v===20?gh(dau(c),6,0):v===11?gh(dau(c),10,0):v===16?c+'어':c)}
const bang=b=>T[b]??=Object.fromEntries(window.NPS[b].trim().split('\n').map(l=>{const i=l.indexOf(': ');return[l.slice(0,i),l.slice(i+2)]}));
/* trả về [lời giải, dạng này có thật không] */
return(b,id,g,w,ds)=>{const B=bang(b),h=B[w+'@'+id]||B[w],d=ds[0];if(h)return h[0]==='*'?[h.slice(1),0]:[h,1];
  const g0=g.replace(/ *[(→].*/,'').replace(/^"|"$/g,''),s=r=>[r,0];
  if(/요 (안|못)$/.test(w))return s(`${w.slice(-1)} phải đứng trước động từ: ${d}`);
  /* danh từ và trợ từ */
  if(!/다$/.test(g0)){if(!w.startsWith(g0))return s('không có cách viết này');const r=w.slice(g0.length),t=pc(g0.slice(-1)),x=TR.find(x=>x[0]===r||x[1]===r);
    if(!x)return s(/^(.|에서|에게|부터)(에|를|을|이|가|도|로|만|보다)$/.test(r)?`không ghép trợ từ như vậy, chỉ cần ${ds[0]}`:`không có cách viết này, đúng là ${ds[0]}`);
    const dg=x[0]==='으로'?t&&t!==8:t,z=x[dg?0:1];if(z!==r)return s(x[0]==='으로'&&t===8?`${g0} có patchim ㄹ nên đi với 로, không đi với 으로`:`${g0} ${t?'có':'không có'} patchim nên đi với ${z}, không đi với ${r}`+(ds.includes(g0+z)?'':`; mà ${x[0]}/${x[1]} ${x[2]}`));
    if(r==='에'&&/에게|한테|께/.test(ds[0]))return s('에 dùng cho nơi chốn, đồ vật; với người dùng 에게, 한테, 께');
    if(r==='에서'&&/부터$/.test(ds[0]))return['에서 là “từ” một nơi; “từ” một thời điểm dùng 부터',1];
    return[`${x[0]===x[1]?r:x[0]+'/'+x[1]} ${x[2]}`,1]}
  /* danh từ + 이다 */
  if(/[^이]이다$/.test(g0)&&!/^(보|놓)이다/.test(g0)){const n=g0.slice(0,-2),t=pc(n.slice(-1)),r=w.slice(n.length),x=TR.find(x=>x[0]===r||x[1]===r);if(w.startsWith(n)){if(x){const z=x[t?0:1];return z===r?[`${x[0]===x[1]?r:x[0]+'/'+x[1]} ${x[2]}; chỗ này cần đuôi câu ${ds[0]}`,1]:s(`${n} ${t?'có':'không có'} patchim nên đi với ${z}; mà chỗ này cần đuôi câu ${ds[0]}`)}if(t&&r[0]!=='이'&&la(r[0])&&!['는','은','하'].includes(r[0]))return s(`${n} có patchim nên cần thêm 이: ${ds[0]}`);if(!t&&r[0]==='이')return s(`${n} không có patchim nên không thêm 이: ${ds[0]}`)}return s(`danh từ + 이다 với mẫu này viết là ${ds[0]}`)}
  const v=g0.slice(0,-1),c=v.slice(-1),t=pc(c),k=loai(v),a=A(v),q=la(a.slice(-1))&&!pc(a.slice(-1))?a.slice(0,-1)+them(a.slice(-1),20):a,r=w.startsWith(v)?w.slice(v.length):null,n=r?r[0]:'',D=ds[0],dA=D.startsWith(a)||D.startsWith(q),dA2=dA&&a!==v,thg=D.startsWith(v),gan=x=>`${g0} ${x}: ${D}`;
  if(w.startsWith(q)&&!ds.some(x=>x.startsWith(q)))return s(`mẫu này không gắn vào dạng quá khứ ${q}-: ${D}`);
  if(r!==null){const am=['아','어'].includes(n),qk=['았','었'].includes(n),eu=/^[으은을읍습]/.test(r);
    if(k&&k!=='르'&&!thg&&(am||qk||/^[으은을읍]/.test(r)||(k==='ㅎ'&&/^[은을]/.test(r))))return s(gan({ㅂ:`là bất quy tắc ㅂ, gặp nguyên âm thì ㅂ đổi thành ${c==='돕'?'오 hoặc 우':'우'}`,ㄷ:'là bất quy tắc ㄷ, gặp nguyên âm thì ㄷ đổi thành ㄹ',ㅅ:'là bất quy tắc ㅅ, gặp nguyên âm thì ㅅ rụng',ㅎ:'là bất quy tắc ㅎ, gặp nguyên âm thì ㅎ rụng'}[k]));
    if(k==='르'&&(am||qk))return s(gan('là bất quy tắc 르, gặp 아/어 thì thành '+a));
    if(c==='하'&&(am||qk||n==='요'))return s(`하다 gặp 아/어 thì thành 해: ${D}`);
    if(t===8&&eu)return s(gan('có patchim ㄹ nên không thêm 으/은/을/습'));
    if(t===8&&/^[니네는느나냐냬세시]/.test(r))return s(gan('có patchim ㄹ, gặp ㄴ, ㅂ, ㅅ thì ㄹ rụng'));
    if(!t&&eu)return s(gan(`không có patchim nên không thêm ${n==='읍'||n==='습'?n:'으/은/을'}`));
    if((am||qk)&&!t&&ng(c)===18)return s(gan('có ㅡ cuối thân từ, ㅡ rụng khi gặp 아/어'));
    if((am||qk)&&!t&&dA)return s(`${v} + ${n==='아'||n==='았'?'아':'어'} phải rút gọn thành ${a}: ${D}`);
    if((am||qk)&&t&&dA&&n!==a.slice(-1)&&n!=='요'&&them(a.slice(-1),20)!==n)return s(`nguyên âm cuối của ${v} ${AH.includes(ng(c))?'là ㅏ, ㅗ nên đi với 아':'không phải ㅏ, ㅗ nên đi với 어'}: ${D}`);
    if(/^입니/.test(r))return s(`입니다 chỉ gắn vào danh từ; ${g0} là động từ, tính từ`);if(/^합니/.test(r))return s('합니다 chỉ đi với từ có 하다');if(/^해요/.test(r))return s('해요 chỉ đi với từ có 하다');
    if(t&&t!==8&&new RegExp('^'+v+'[으은을습읍]').test(D)&&!am&&!qk&&!/^[는기고]/.test(r)&&!(r[0]==='은'&&D[v.length]==='을'))return s(gan(`có patchim nên cần ${D[v.length]}`));
    if(/^는/.test(r)&&/^(크|좋|좁|싸|짧|춥|덥|많|큰|작|길|피곤하|아프|어렵|맵)$/.test(v))return s(gan('là tính từ nên không dùng 는'));
    if(dA2&&!am&&!qk)return s(`mẫu này cần dạng -아/어 (${a}): ${D}`)}
  if(w===a&&a!==v)return[`${a} là dạng -아/어 (đứng cuối câu, hoặc nối với mẫu khác); ở đây phải là ${D}`,1];
  const g8=t===8?v.slice(0,-1)+them(c,-8):'';
  if(!t&&r!==null&&/^[ 까수면래]|^게|^거/.test(r)){const m=[[4,'ㄴ'],[8,'ㄹ']].find(([i])=>D.startsWith(v.slice(0,-1)+them(c,i)));if(m)return s(`thiếu ${m[1]} dưới ${c}: ${D}`)}
  if(!t&&/^[습읍]/.test(w.slice(v.length))&&w.startsWith(v.slice(0,-1)+them(c,17)))return s(gan('không có patchim nên chỉ thêm ㅂ, không thêm '+w[v.length]));
  if(g8&&w.startsWith(g8)&&/^[으은습읍]/.test(w.slice(g8.length)))return s(gan(`có patchim ㄹ, bỏ ㄹ rồi thì không thêm ${w[g8.length]} nữa`));
  if(g8&&w.startsWith(g8)&&thg)return s(`ㄹ chỉ rụng khi gặp ㄴ, ㅂ, ㅅ; ở đây giữ nguyên: ${D}`);
  if(k==='ㄷ'&&thg&&w.startsWith(a.slice(0,-1))&&!w.startsWith(a))return s(`ㄷ chỉ đổi thành ㄹ khi gặp nguyên âm; ở đây giữ nguyên: ${D}`);
  if(a!==v&&w.startsWith(a)&&!ds.some(x=>x.startsWith(a)))return s(`mẫu này không gắn vào dạng -아/어 (${a}): ${D}`);
  if(k==='ㅎ')return s(gan('là bất quy tắc ㅎ, viết đúng là').replace('là: ','là '));
  const co=x=>ds.some(y=>y.startsWith(x)),bo=t&&t!==8,goc=t===8?v.slice(0,-1)+them(c,-8):v,dn=[[bo?v+'은':them(goc.slice(-1),4)&&goc.slice(0,-1)+them(goc.slice(-1),4),'-(으)ㄴ'],[(t===8?goc:v)+'는','-는'],[bo?v+'을':t===8?v:v.slice(0,-1)+them(c,8),'-(으)ㄹ'],[v+'기','-기'],[v+'고','-고'],[v+'지','-지']].find(([x])=>x!==v&&w.startsWith(x)&&!co(x));
  if(k==='ㅂ'){const u=v.slice(0,-1)+gh(dau(c),ng(c),0)+'운';if(w.startsWith(u)&&!co(u))return s(`mẫu này không gắn vào dạng -(으)ㄴ (${u}): ${D}`)}
  if(dn&&!(t&&!(/^은/.test(r||'')&&D[v.length]==='을')&&/^(은|을)/.test(r||'')&&/^(은|을)(다|수|며|면|라|지)/.test(r||'')))return s(`mẫu này không gắn vào dạng ${dn[1]} (${dn[0]}): ${D}`);
  if(r!==null&&thg&&/^[으은을아어]/.test(r))return s(`mẫu này gắn thẳng vào thân từ ${v}, không thêm ${n}: ${D}`);
  if(dA2&&r===null)return s(`${g0} gặp 아/어 thì thành ${a}: ${D}`);
  return s(`không có cách viết này; ${g0} đi với mẫu này là ${D}`)}})();
