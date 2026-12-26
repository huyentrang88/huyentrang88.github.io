// Ngữ pháp và câu mẫu Sơ cấp 1, lấy từ giáo án. 
/* Cách ghi, mỗi dòng một ý, các ô cách nhau bằng " | ":
   = bài | mẫu | nghĩa                 mở một mẫu mới. Mã của mẫu là "bài-thứ tự trong bài" (3-2), tiến độ học sinh gắn với mã này
                                       nên không đổi thứ tự, không chen mẫu mới vào giữa; mẫu mới của bài thì ghi cuối bài đó
   : cách dùng
   + trường hợp | gắn gì | ví dụ       một dòng trong bảng
   ! chú ý
   câu có [đáp án] | dịch | gợi ý | sai / sai / sai | từ: nghĩa; từ: nghĩa
                                       đúng một ngoặc vuông; nhiều cách viết đều đúng thì ghi [cách 1/cách 2].
                                       Ô cuối không bắt buộc: chỉ ghi từ mà tới bài đó học sinh chưa được học (từ của bài sau), web hiện nghĩa dưới câu */
(window.NPT??={}).s1=`
= 1 | N입니다 / N입니까? | là … / là … phải không?
: Đuôi câu lịch sự, trang trọng đi với danh từ. 입니다 để kể, 입니까? để hỏi.
+ mọi danh từ | gắn liền, không viết cách | 학생입니다 · 의사입니까?
! Trả lời đúng: 네, N입니다. Trả lời không đúng: 아니요, rồi nói thông tin đúng.
저는 베트남 [사람입니다]. | Tôi là người Việt Nam. | 사람이다 | 사람입니까 / 사람이 있습니다 / 사람은
A: 마이 씨는 [학생입니까]? B: 네, 학생입니다. | A: Mai là học sinh phải không? B: Vâng, là học sinh. | 학생이다 | 학생입니다 / 학생은 / 학생이
A: 간호사입니까? B: 아니요, [의사입니다]. | A: Bạn là y tá phải không? B: Không, tôi là bác sĩ. | 의사이다 | 의사입니까 / 의사은 / 의사가
이 사람은 한국어 [선생님입니다]. | Người này là giáo viên tiếng Hàn. | 선생님이다 | 선생님입니까 / 선생님는 / 선생님이 있습니다
A: 한국 [사람입니까]? B: 아니요, 중국 사람입니다. | A: Bạn là người Hàn Quốc phải không? B: Không, tôi là người Trung Quốc. | 사람이다 | 사람입니다 / 사람은 / 사람이
제 직업은 [요리사입니다]. | Nghề của tôi là đầu bếp. | 요리사이다 | 요리사입니까 / 요리사은 / 요리사가
= 1 | N은/는 | trợ từ chủ đề: câu đang nói về ai, cái gì
: Đứng sau danh từ. Thường không dịch, hoặc dịch là "thì", "là".
+ có patchim | 은 | 이름은 · 선생님은 · 이 사람은
+ không có patchim | 는 | 저는 · 의사는 · 흐엉 씨는
! Chỉ nhìn chữ cuối cùng ngay trước 은/는: 한국 사람은 (람 có patchim), 마이 씨는 (씨 không có).
[저는] 흐엉입니다. | Tôi là Hương. | 저 | 저은 / 저가 / 저를
제 [이름은] 김민준입니다. | Tên tôi là Kim Min Jun. | 이름 | 이름는 / 이름을 / 이름에
[선생님은] 한국 사람입니다. | Cô giáo là người Hàn Quốc. | 선생님 | 선생님는 / 선생님을 / 선생님에
이 [사람은] 히엔 씨입니다. | Người này là Hiền. | 사람 | 사람는 / 사람을 / 사람에
민준 [씨는] 한국 사람입니다. | Minjun là người Hàn Quốc. | 씨 | 씨은 / 씨을 / 씨에
제 [국적은] 베트남입니다. | Quốc tịch của tôi là Việt Nam. | 국적 | 국적는 / 국적를 / 국적에
소피 [씨는] 약사입니다. | Sophie là dược sĩ. | 씨 | 씨은 / 씨을 / 씨에서
= 1 | 저 – 제 – N의 | tôi – của tôi – của N
: 저 là "tôi" (khiêm tốn, lịch sự). 제 là "của tôi", đứng trước danh từ. 의 nối hai danh từ: N1의 N2 là "N2 của N1".
+ tôi | 저 + 는 | 저는 흐엉입니다.
+ của tôi | 제 + danh từ | 제 이름은 흐엉입니다.
+ của N | N의 (đọc là [에]) | 박준영 씨의 학생증
! Không nói "저 이름은". Không dùng 씨 cho chính mình.
[제] 이름은 남입니다. | Tên của tôi là Nam. | của tôi | 저 / 저는 / 저의는
[저는] 몽골 사람입니다. | Tôi là người Mông Cổ. | tôi | 제 / 제는 / 저의
[제] 직업은 요리사입니다. | Nghề của tôi là đầu bếp. | của tôi | 저 / 저는 / 저가
이것은 마이 [씨의] 사전입니다. | Đây là từ điển của Mai. | 씨 | 씨는 / 씨가 / 씨를 | 사전: từ điển
[제] 학과는 영문과입니다. | Khoa của tôi là khoa tiếng Anh. | của tôi | 저 / 저는 / 저를
이 학생증은 박준영 [씨의] 학생증입니다. | Thẻ sinh viên này là của Park Jun Young. | 씨 | 씨는 / 씨가 / 씨에
= 2 | 여기 · 거기 · 저기 / 어디 | chỗ này · chỗ đó · chỗ kia / đâu
: 여기는 N입니다: đây là N. 여기는 어디입니까?: đây là đâu?
+ gần người nói | 여기 | chỗ này
+ gần người nghe | 거기 | chỗ đó
+ xa cả hai người | 저기 | chỗ kia
! Người nói hỏi "거기는 …?" (chỗ của người nghe) thì người nghe trả lời bằng "여기는 …".
A: 여기는 [어디입니까]? B: 여기는 도서관입니다. | A: Đây là đâu? B: Đây là thư viện. | đâu | 무엇입니까 / 도서관입니까 / 누구입니까
A: 저기는 은행입니까? B: 네, [저기는] 은행입니다. | A: Đằng kia là ngân hàng phải không? B: Vâng, đằng kia là ngân hàng. | chỗ kia | 여기는 / 저것은 / 거기에
A: 거기는 식당입니까? B: 네, [여기는] 식당입니다. | A: Chỗ bạn đang đứng là nhà ăn phải không? B: Vâng, chỗ này là nhà ăn. | chỗ này | 거기는 / 저기는 / 이것은
[여기는] 체육관입니다. | Đây là nhà thi đấu thể thao. | chỗ này | 이것은 / 거기는 / 여기에
A: 저기는 [어디입니까]? B: 저기는 우체국입니다. | A: Đằng kia là đâu? B: Đằng kia là bưu điện. | đâu | 무엇입니까 / 언제입니까 / 우체국입니까
[거기는] 약국입니까? | Chỗ đó (chỗ của bạn) là hiệu thuốc phải không? | chỗ đó | 여기는 / 저기는 / 그것은
= 2 | 이것 · 그것 · 저것 / 무엇 | cái này · cái đó · cái kia / cái gì
: 이것은 N입니다: cái này là N. 이것은 무엇입니까?: cái này là cái gì?
+ gần người nói | 이것 | cái này
+ gần người nghe | 그것 | cái đó
+ xa cả hai người | 저것 | cái kia
! Hỏi bằng 이것 thì người nghe trả lời bằng 그것, và ngược lại.
A: 이것은 [무엇입니까]? B: 그것은 공책입니다. | A: Cái này là cái gì? B: Cái đó là quyển vở. | cái gì | 어디입니까 / 공책입니까 / 누구입니까
A: 이것은 무엇입니까? B: [그것은] 사전입니다. | A: Cái này là cái gì? B: Cái đó là từ điển. | cái đó | 이것은 / 저것은 / 거기는
A: 저것은 무엇입니까? B: [저것은] 시계입니다. | A: Cái kia là cái gì? B: Cái kia là đồng hồ. | cái kia | 이것은 / 그것은 / 저기는
A: 그것은 공책입니까? B: 네, [이것은] 공책입니다. | A: Cái đó là quyển vở phải không? B: Vâng, cái này là quyển vở. | cái này | 그것은 / 저것은 / 여기는
[이것은] 제 가방입니다. | Cái này là túi của tôi. | cái này | 여기는 / 그것은 / 이것는
A: 그것은 무엇입니까? B: [이것은] 펜입니다. | A: Cái đó là cái gì? B: Cái này là cái bút. | cái này | 그것은 / 저것은 / 여기는
= 2 | N이/가 있습니다 / 없습니다 | có N / không có N
: 있습니다 là có, 없습니다 là không có. Trước hai từ này dùng trợ từ chủ ngữ 이/가.
+ có patchim | 이 | 책이 · 사전이
+ không có patchim | 가 | 시계가 · 의자가
[책이] 있습니다. | Có sách. | 책 | 책가 / 책을 / 책에
[시계가] 없습니다. | Không có đồng hồ. | 시계 | 시계이 / 시계를 / 시계에
A: 사전이 있습니까? B: 아니요, [없습니다]. | A: Có từ điển không? B: Không, không có. | 없다 | 있습니다 / 있습니까 / 아닙니다
[휴대전화가] 있습니까? | Có điện thoại di động không? | 휴대전화 | 휴대전화이 / 휴대전화를 / 휴대전화에
[지갑이] 있습니다. | Có ví. | 지갑 | 지갑가 / 지갑를 / 지갑에
저는 [사전이] 없습니다. | Tôi không có từ điển. | 사전 | 사전가 / 사전를 / 사전에
[의자가] 있습니다. | Có ghế. | 의자 | 의자이 / 의자을 / 의자에
= 2 | N에 있습니다 / 없습니다 | ở (nơi chốn) có … / không có …
: 에 gắn sau danh từ chỉ nơi chốn, đi với 있습니다, 없습니다.
+ ở đâu có gì | nơi chốn + 에 N이/가 있습니다 | 교실에 칠판이 있습니다.
+ cái gì ở đâu | N이/가 nơi chốn + 에 있습니다 | 도서관이 저기에 있습니다.
[교실에] 칠판이 있습니다. | Trong lớp học có bảng. | 교실 | 교실이 / 교실을 / 교실은에
A: 화장실이 [어디에] 있습니까? B: 저기에 있습니다. | A: Nhà vệ sinh ở đâu? B: Ở đằng kia. | 어디 | 어디가 / 어디를 / 무엇이
[학교에] 호텔이 없습니다. | Ở trường không có khách sạn. | 학교 | 학교가 / 학교를 / 학교이
A: [가방에] 무엇이 있습니까? B: 책이 있습니다. | A: Trong túi có gì? B: Có sách. | 가방 | 가방이 / 가방을 / 가방은에
백화점에 은행이 [있습니다]. | Ở trung tâm thương mại có ngân hàng. | 있다 | 아닙니다 / 입니다 / 있입니다
도서관이 [저기에] 있습니다. | Thư viện ở đằng kia. | 저기 | 저기를 / 저기가 / 저것이
병원에 서점이 [없습니다]. | Ở bệnh viện không có hiệu sách. | 없다 | 아닙니다 / 있습니다 / 안입니다
= 2 | N이/가 아닙니다 | không phải là N
: Phủ định của N입니다.
+ có patchim | 이 아닙니다 | 책이 아닙니다
+ không có patchim | 가 아닙니다 | 의자가 아닙니다
! Trả lời "không": 아니요, N이/가 아닙니다. Rồi nói thông tin đúng.
A: 이것은 사전입니까? B: 아니요, [사전이] 아닙니다. 공책입니다. | A: Cái này là từ điển phải không? B: Không, không phải từ điển. Là quyển vở. | 사전 | 사전가 / 사전을 / 사전에
저는 [의사가] 아닙니다. | Tôi không phải là bác sĩ. | 의사 | 의사이 / 의사를 / 의사에
저는 선생님이 [아닙니다]. 학생입니다. | Tôi không phải là giáo viên. Tôi là học sinh. | 아니다 | 없습니다 / 있습니다 / 안입니다
이것은 제 [가방이] 아닙니다. | Cái này không phải túi của tôi. | 가방 | 가방가 / 가방를 / 가방에
마이 씨는 [회사원이] 아닙니다. | Mai không phải là nhân viên công ty. | 회사원 | 회사원가 / 회사원를 / 회사원에
A: 여기는 병원입니까? B: 아니요, 병원이 [아닙니다]. 극장입니다. | A: Đây là bệnh viện phải không? B: Không, không phải bệnh viện. Là rạp chiếu phim. | 아니다 | 없습니다 / 입니다 / 있습니다
이 사람은 [간호사가] 아닙니다. | Người này không phải là y tá. | 간호사 | 간호사이 / 간호사를 / 간호사에
= 3 | V/A-ㅂ니다/습니다 | đuôi câu kể, lịch sự và trang trọng
: Bỏ 다 để lấy thân từ rồi gắn đuôi. Dùng cho cả động từ và tính từ.
+ nguyên âm | -ㅂ니다 | 가다 → 갑니다 · 크다 → 큽니다
+ patchim | -습니다 | 먹다 → 먹습니다 · 작다 → 작습니다
+ 하다 | 합니다 | 공부하다 → 공부합니다
친구가 [옵니다]. | Bạn đến. | 오다 | 오습니다 / 옵습니다 / 와습니다
마이 씨가 음악을 [듣습니다]. | Mai nghe nhạc. | 듣다 | 듭니다 / 들습니다 / 듣합니다
영화가 [재미있습니다]. | Phim hay. | 재미있다 | 재미있입니다 / 재미입니다 / 재미있합니다
지훈 씨가 [공부합니다]. | Jihun học bài. | 공부하다 | 공부하습니다 / 공부습니다 / 공부입니다
민준 씨가 신문을 [읽습니다]. | Minjun đọc báo. | 읽다 | 읽니다 / 읽입니다 / 읽합니다
교실이 [작습니다]. | Phòng học nhỏ. | 작다 | 작니다 / 작입니다 / 자급니다
저는 집에서 [쉽니다]. | Tôi nghỉ ở nhà. | 쉬다 | 쉬습니다 / 쉽습니다 / 쉬입니다
사람이 [많습니다]. | Có nhiều người. | 많다 | 많니다 / 많입니다 / 많합니다
= 3 | V/A-ㅂ니까/습니까? | đuôi câu hỏi trang trọng
: Dạng hỏi của -ㅂ니다/습니다: chỉ đổi 다 thành 까.
+ nguyên âm | -ㅂ니까? | 가다 → 갑니까?
+ patchim | -습니까? | 먹다 → 먹습니까?
+ 하다 | 합니까? | 공부하다 → 공부합니까?
A: 가방이 [큽니까]? B: 아니요, 작습니다. | A: Cái túi có to không? B: Không, nhỏ. | 크다 | 크습니까 / 큽니다 / 큽습니까
A: 지금 무엇을 [합니까]? B: 음악을 듣습니다. | A: Bây giờ bạn làm gì? B: Tôi nghe nhạc. | 하다 | 하습니까 / 합니다 / 입니까
A: 학생이 [많습니까]? B: 아니요, 적습니다. | A: Học sinh có đông không? B: Không, ít. | 많다 | 많니까 / 많습니다 / 많입니까
A: 친구가 [옵니까]? B: 네, 친구가 옵니다. | A: Bạn có đến không? B: Có, bạn đến. | 오다 | 오습니까 / 옵니다 / 옵습니까
A: 영화가 [재미있습니까]? B: 네, 아주 재미있습니다. | A: Phim có hay không? B: Có, rất hay. | 재미있다 | 재미있니까 / 재미있습니다 / 재미있입니까
A: 무엇을 [먹습니까]? B: 빵을 먹습니다. | A: Bạn ăn gì? B: Tôi ăn bánh mì. | 먹다 | 먹니까 / 먹습니다 / 먹입니까
A: 누구를 [만납니까]? B: 친구를 만납니다. | A: Bạn gặp ai? B: Tôi gặp bạn. | 만나다 | 만나습니까 / 만납니다 / 만납습니까
= 3 | N을/를 | trợ từ tân ngữ: ăn cái gì, gặp ai
: Gắn sau danh từ chịu tác động của hành động. Động từ luôn đứng cuối câu.
+ có patchim | 을 | 빵을 · 책을
+ không có patchim | 를 | 커피를 · 친구를
! 공부합니다 = 공부를 합니다. Nói nhanh: 무엇을 → 뭘.
지원 씨가 [빵을] 먹습니다. | Jiwon ăn bánh mì. | 빵 | 빵를 / 빵이 / 빵에
저는 [커피를] 마십니다. | Tôi uống cà phê. | 커피 | 커피을 / 커피가 / 커피에
히엔 씨가 [친구를] 만납니다. | Hiền gặp bạn. | 친구 | 친구을 / 친구가 / 친구에
흐엉 씨가 [음악을] 듣습니다. | Hương nghe nhạc. | 음악 | 음악를 / 음악이 / 음악에
란 씨가 한국 [영화를] 좋아합니다. | Lan thích phim Hàn Quốc. | 영화 | 영화을 / 영화가 / 영화에
시장에서 [옷을] 삽니다. | Tôi mua quần áo ở chợ. | 옷 | 옷를 / 옷이 / 옷에
A: [무엇을] 공부합니까? B: 한국어를 공부합니다. | A: Bạn học gì? B: Tôi học tiếng Hàn. | 무엇 | 무엇를 / 무엇이 / 어디에
= 3 | N에서 | ở (nơi diễn ra hành động)
: Gắn sau danh từ chỉ nơi chốn, không phân biệt patchim. Đi với động từ hành động.
+ có, không có ở đâu | 에 있다 / 없다 | 도서관에 책이 있습니다.
+ làm gì ở đâu | 에서 + hành động | 도서관에서 책을 읽습니다.
! Hỏi: 어디에서 …?
[도서관에서] 책을 읽습니다. | Tôi đọc sách ở thư viện. | 도서관 | 도서관에 / 도서관을 / 도서관이
민준 씨가 [회사에서] 일합니다. | Minjun làm việc ở công ty. | 회사 | 회사에 / 회사를 / 회사가
A: [어디에서] 식사합니까? B: 식당에서 식사합니다. | A: Bạn dùng bữa ở đâu? B: Tôi dùng bữa ở nhà ăn. | 어디 | 어디에 / 어디를 / 무엇을
[교실에] 학생이 있습니다. | Trong lớp có học sinh. | 교실 | 교실에서 / 교실을 / 교실이에
[카페에서] 친구를 만납니다. | Tôi gặp bạn ở quán cà phê. | 카페 | 카페에 / 카페를 / 카페가
마이 씨가 [공원에서] 산책합니다. | Mai đi dạo ở công viên. | 공원 | 공원에 / 공원이 / 공원은에
[방에] 컴퓨터가 있습니다. | Trong phòng có máy tính. | 방 | 방에서 / 방을 / 방이에
= 3 | Lược ㄹ | thân từ có patchim ㄹ gặp ㄴ, ㅂ, ㅅ thì mất ㄹ
: 살다 + ㅂ니다: bỏ ㄹ rồi gắn như thân từ không có patchim. Không có ngoại lệ.
+ gặp ㄴ, ㅂ, ㅅ | bỏ ㄹ | 살다 → 삽니다 · 사세요
+ gặp nguyên âm, phụ âm khác | giữ ㄹ | 살다 → 살아요 · 살고
! Sai: 살습니다, 사습니다. Đúng: 삽니다.
저는 하노이에서 [삽니다]. | Tôi sống ở Hà Nội. | 살다 | 살습니다 / 사습니다 / 살입니다
민준 씨는 어디에서 [삽니까]? | Minjun sống ở đâu? | 살다 | 살습니까 / 사습니까 / 살니까
김밥을 [만듭니다]. | Tôi làm kimbap. | 만들다 | 만들습니다 / 만드습니다 / 만들니다 | 김밥: cơm cuộn; 만들다: làm, làm ra
친구가 공원에서 [놉니다]. | Bạn tôi chơi ở công viên. | 놀다 | 놀습니다 / 노습니다 / 놀니다
학교가 [멉니다]. | Trường học xa. | 멀다 | 멀습니다 / 머습니다 / 멀니다 | 멀다: xa
A: 저 사람을 [압니까]? B: 네, 압니다. | A: Bạn có biết người kia không? B: Có, tôi biết. | 알다 | 알습니까 / 아습니까 / 알니까 | 알다: biết
= 4 | Số Hán Hàn (일, 이, 삼 …) | số dùng cho năm, tháng, ngày, tầng, số phòng, số điện thoại, tiền
: Đọc từ hàng lớn đến hàng nhỏ, giống tiếng Việt: 35 là 삼십오, 365 là 삼백육십오.
+ 100 · 1.000 · 10.000 | 백 · 천 · 만 | không nói 일백, 일천, 일만
+ số 0 | 공 (điện thoại) · 영 (toán, nhiệt độ) | 010 → 공일공
! Hỏi số: 몇 + đơn vị (몇 층, 몇 번). Riêng ngày: 며칠.
식당은 [삼] 층에 있습니다. (3층) | Nhà ăn ở tầng 3. | số 3 | 셋 / 세 / 사
사무실은 [오백삼] 호입니다. (503호) | Văn phòng là phòng 503. | số 503 | 오공삼십 / 오십삼 / 다섯백삼
[사십칠] 번 버스입니다. (47번) | Là xe buýt số 47. | số 47 | 사칠십 / 마흔일곱 / 십사칠
[이천이십육] 년입니다. (2026년) | Là năm 2026. | số 2026 | 이십이십육 / 이천이백육 / 둘천스물여섯
책이 [만 오천] 원입니다. (15,000원) | Quyển sách giá 15.000 won. | số 15.000 | 십오천 / 십만 오천 / 만 오백
A: 은행이 몇 층에 있습니까? B: [이] 층에 있습니다. (2층) | A: Ngân hàng ở tầng mấy? B: Ở tầng 2. | số 2 | 둘 / 두 / 일
전화번호가 [몇] 번입니까? | Số điện thoại là số mấy? | hỏi số | 무엇 / 무슨 / 어디
= 4 | Ngày, tháng, năm, thứ | nói ngày tháng theo thứ tự năm → tháng → ngày → thứ
: Đọc bằng số Hán Hàn + 년, 월, 일. Hỏi: 몇 월 며칠입니까? · 무슨 요일입니까?
+ tháng 6 | 유월 | không nói 육월
+ tháng 10 | 시월 | không nói 십월
+ ngày mấy | 며칠 | không viết 몇일
오늘은 [시월] 구 일입니다. (10월) | Hôm nay là ngày 9 tháng 10. | tháng 10 | 십월 / 열월 / 시일
제 생일은 [유월] 이십 일입니다. (6월) | Sinh nhật tôi là ngày 20 tháng 6. | tháng 6 | 육월 / 여섯월 / 육일
A: 오늘이 몇 월 [며칠입니까]? B: 시월 십이 일입니다. | A: Hôm nay là ngày mấy tháng mấy? B: Ngày 12 tháng 10. | ngày mấy | 몇일입니까 / 몇 날입니까 / 무슨 일입니까
A: 오늘이 [무슨] 요일입니까? B: 월요일입니다. | A: Hôm nay là thứ mấy? B: Thứ Hai. | thứ mấy | 몇 / 어느 / 무엇
시험은 [십이월] 십칠 일입니다. (12월) | Kỳ thi là ngày 17 tháng 12. | tháng 12 | 열두월 / 시이월 / 이십월
오늘은 오월 [십오 일입니다]. (15일) | Hôm nay là ngày 15 tháng 5. | ngày 15 | 열다섯 일입니다 / 오십 일입니다 / 십오 월입니다
A: 생일이 [언제입니까]? B: 유월 이십 일입니다. | A: Sinh nhật bạn là khi nào? B: Ngày 20 tháng 6. | khi nào | 무엇입니까 / 어디입니까 / 누구입니까
= 4 | N에 (thời gian) | vào lúc …
: Gắn sau danh từ chỉ thời gian: 토요일에, 주말에, 10월 20일에.
+ không dùng 에 | 어제 · 오늘 · 내일 · 모레 · 그저께 · 지금 · 날마다 | 내일 시험을 봅니다.
! Hỏi 언제 thì không có 에: 언제 시험을 봅니까?
[토요일에] 영화를 봅니다. | Thứ Bảy tôi xem phim. | 토요일 | 토요일에서 / 토요일을 / 토요일가
[주말에] 등산합니다. | Cuối tuần tôi leo núi. | 주말 | 주말에서 / 주말를 / 주말가
[내일] 시험을 봅니다. | Ngày mai tôi thi. | ngày mai | 내일에 / 내일을 / 내일에서
A: [언제] 등산합니까? B: 토요일에 등산합니다. | A: Khi nào bạn leo núi? B: Thứ Bảy. | khi nào | 언제에 / 무엇을 / 언제를
[지금] 공부합니다. | Bây giờ tôi đang học. | bây giờ | 지금에 / 지금을 / 지금에서
오월 십오 [일에] 시험을 봅니다. | Ngày 15 tháng 5 tôi thi. | 일 | 일에서 / 일를 / 일가
[방학에] 여행합니다. | Kỳ nghỉ tôi đi du lịch. | 방학 | 방학에서 / 방학를 / 방학가
= 4 | N와/과 N | và (nối hai danh từ)
: Chỉ nối danh từ với danh từ. Nhìn danh từ đứng trước.
+ không có patchim | 와 | 커피와 빵 · 시계와 가방
+ có patchim | 과 | 빵과 우유 · 책상과 의자
! Trợ từ gắn sau danh từ cuối: 화요일과 목요일에 수업이 있습니다.
[빵과] 우유를 먹습니다. | Tôi ăn bánh mì và uống sữa. | 빵 | 빵와 / 빵을 / 빵에
교실에 [책상과] 의자가 있습니다. | Trong lớp có bàn và ghế. | 책상 | 책상와 / 책상을 / 책상에
[커피와] 주스가 있습니다. | Có cà phê và nước ép. | 커피 | 커피과 / 커피을 / 커피에
저는 [수영과] 등산을 좋아합니다. | Tôi thích bơi lội và leo núi. | 수영 | 수영와 / 수영를 / 수영에
[토요일과] 일요일에 쉽니다. | Thứ Bảy và Chủ nhật tôi nghỉ. | 토요일 | 토요일와 / 토요일를 / 토요일가
흐엉 [씨와] 마이 씨가 옵니다. | Hương và Mai đến. | 씨 | 씨과 / 씨을 / 씨에
= 5 | Số thuần Hàn + đơn vị | đếm người, đồ vật, tuổi
: 하나, 둘, 셋, 넷 … dùng để đếm. Trước đơn vị đếm thì 5 số đổi dạng.
+ 1, 2, 3, 4 | 한 · 두 · 세 · 네 | 한 명 · 두 개 · 세 살 · 네 명
+ 20 | 스무 (21 là 스물한) | 스무 살 · 스물한 살
! Đơn vị: 명 (người), 개 (cái), 살 (tuổi). Thứ tự: danh từ + số + đơn vị.
교실에 학생이 [열] 명 있습니다. (10명) | Trong lớp có mười học sinh. | số 10 | 십 / 열하나 / 시
지우개가 [세] 개 있습니다. (3개) | Có ba cục tẩy. | số 3 | 셋 / 삼 / 서른
동생이 [여덟] 살입니다. (8살) | Em tôi tám tuổi. | số 8 | 팔 / 여섯 / 일곱
저는 [스무] 살입니다. (20살) | Tôi hai mươi tuổi. | số 20 | 스물 / 이십 / 두십
사무실에 사람이 [네] 명 있습니다. (4명) | Trong văn phòng có bốn người. | số 4 | 넷 / 사 / 녜
여자가 [열한] 명 있습니다. (11명) | Có mười một phụ nữ. | số 11 | 열하나 / 십일 / 일십
사과가 [몇] 개 있습니까? | Có mấy quả táo? | hỏi số | 무슨 / 어느 / 무엇
= 5 | Giờ và phút (시, 분) | mấy giờ mấy phút
: Giờ đọc bằng số thuần Hàn, phút đọc bằng số Hán Hàn. 반 là 30 phút. 쯤 là khoảng.
+ 2:10 | 두 시 십 분 | giờ: 두, phút: 십
+ 1:30 | 한 시 삼십 분 = 한 시 반 | 오전 (sáng) · 오후 (chiều) đứng trước giờ
! Làm gì lúc mấy giờ thì thêm 에: 여섯 시에 일어납니다.
지금 [두] 시 십 분입니다. (2:10) | Bây giờ là 2 giờ 10 phút. | số 2 | 이 / 둘 / 투
지금 세 시 [이십오] 분입니다. (3:25) | Bây giờ là 3 giờ 25 phút. | số 25 | 스물다섯 / 이오십 / 두십오
오전 여섯 시 [반에] 일어납니다. (6:30) | Tôi thức dậy lúc 6 giờ rưỡi sáng. | rưỡi | 반을 / 삼십에 / 반이
A: 지금 [몇] 시입니까? B: 한 시입니다. | A: Bây giờ là mấy giờ? B: Một giờ. | hỏi giờ | 무슨 / 어느 / 언제
오전 [여덟] 시에 수업이 시작합니다. (8:00) | Tiết học bắt đầu lúc 8 giờ sáng. | số 8 | 팔 / 여섯 / 일곱
[열두] 시에 점심을 먹습니다. (12:00) | Tôi ăn trưa lúc 12 giờ. | số 12 | 십이 / 열둘 / 이십
밤 열한 [시쯤] 잡니다. | Tôi ngủ khoảng 11 giờ đêm. | khoảng | 시반 / 시후 / 시과
= 5 | V/A-아요/어요 | đuôi câu lịch sự, thân mật, dùng hằng ngày
: Mềm và thân mật hơn -ㅂ니다/습니다. Câu hỏi thì chỉ lên giọng ở cuối câu.
+ nguyên âm cuối ㅏ, ㅗ | -아요 | 좋다 → 좋아요 · 가다 → 가요 · 오다 → 와요
+ nguyên âm khác | -어요 | 먹다 → 먹어요 · 배우다 → 배워요 · 마시다 → 마셔요
+ 하다 | 해요 | 공부하다 → 공부해요
! Thân từ không có patchim thì rút gọn: ㅗ+아 → ㅘ, ㅜ+어 → ㅝ, ㅣ+어 → ㅕ. 되다 → 돼요.
저는 커피를 [마셔요]. | Tôi uống cà phê. | 마시다 | 마세요 / 마사요 / 마시요
아침에 신문을 [읽어요]. | Buổi sáng tôi đọc báo. | 읽다 | 읽아요 / 읽해요 / 읽요
친구가 [와요]. | Bạn đến. | 오다 | 오아요 / 오요 / 와어요
학교에서 한국어를 [배워요]. | Tôi học tiếng Hàn ở trường. | 배우다 | 배어요 / 배와요 / 배우요
A: 지금 뭘 해요? B: [숙제해요]. | A: Bây giờ bạn làm gì? B: Tôi làm bài tập. | 숙제하다 | 숙제하요 / 숙제하아요 / 숙제이에요
저는 하노이대학교에 [다녀요]. | Tôi học ở Đại học Hà Nội. | 다니다 | 다네요 / 다나요 / 다니요
주말에 영화를 [봐요]. | Cuối tuần tôi xem phim. | 보다 | 보어요 / 보요 / 봐어요
날씨가 [좋아요]. | Thời tiết đẹp. | 좋다 | 좋어요 / 조아요 / 좋해요 | 날씨: thời tiết
= 5 | Bất quy tắc ㄷ | ㄷ → ㄹ khi đuôi bắt đầu bằng nguyên âm
: Chỉ một số động từ: 듣다 (nghe), 걷다 (đi bộ), 묻다 (hỏi), 싣다 (chất lên), 깨닫다 (nhận ra).
+ gặp nguyên âm | ㄷ → ㄹ | 듣다 → 들어요 · 걷다 → 걸어요
+ gặp phụ âm | giữ ㄷ | 듣습니다 · 걷고
+ không đổi | 받다 · 닫다 · 믿다 · 얻다 | 받아요 · 닫아요 · 믿어요
음악을 [들어요]. | Tôi nghe nhạc. | 듣다 | 듣어요 / 들아요 / 드러요
주말에 친구와 공원에서 [걸어요]. | Cuối tuần tôi đi bộ với bạn ở công viên. | 걷다 | 걷어요 / 걸아요 / 걷아요
친구가 이름을 [물어요]. | Bạn hỏi tên. | 묻다 | 묻어요 / 물아요 / 묻아요 | 묻다: hỏi
생일 선물을 [받아요]. | Tôi nhận quà sinh nhật. | 받다 | 발아요 / 받어요 / 발어요
창문을 [닫아요]. | Tôi đóng cửa sổ. | 닫다 | 달아요 / 닫어요 / 달어요 | 닫다: đóng
아침에 라디오를 [듣습니다]. | Buổi sáng tôi nghe radio. (trang trọng) | 듣다 | 들습니다 / 듭니다 / 들어습니다
= 5 | N이에요/예요 · 아니에요 | là … · không phải là …
: Dạng thân mật của 입니다 và 아닙니다.
+ có patchim | 이에요 | 학생이에요 · 선생님이에요
+ không có patchim | 예요 | 의사예요 · 시계예요
+ không phải là | N이/가 아니에요 | 학생이 아니에요
저는 [학생이에요]. | Tôi là học sinh. | 학생이다 | 학생예요 / 학생이예요 / 학생에요
이것은 [시계예요]. | Cái này là đồng hồ. | 시계이다 | 시계이에요 / 시계에요 / 시계이예요
저는 의사가 [아니에요]. | Tôi không phải là bác sĩ. | 아니다 | 아니예요 / 안이에요 / 없어요
여기는 [공항이에요]. | Đây là sân bay. | 공항이다 | 공항예요 / 공항이예요 / 공항에요
저 사람은 [의사예요]. | Người kia là bác sĩ. | 의사이다 | 의사이에요 / 의사에요 / 의사이예요
이것은 [책이] 아니에요. | Cái này không phải là sách. | 책 | 책가 / 책을 / 책에
A: 이것은 [뭐예요]? B: 사전이에요. | A: Cái này là cái gì? B: Là từ điển. | 뭐이다 | 뭐이에요 / 뭐에요 / 뭘이에요
= 5 | N에 가다 / 오다 / 다니다 | đi đến, đến, đi (học, làm) đều đặn
: 에 chỉ nơi đến của 가다, 오다, 다니다. 에서 chỉ nơi làm hành động.
+ đi đâu | 에 가다 / 오다 / 다니다 | 학교에 가요.
+ làm gì ở đâu | 에서 + hành động | 학교에서 공부해요.
[도서관에] 가요. | Tôi đi thư viện. | 도서관 | 도서관에서 / 도서관를 / 도서관이
친구가 [집에] 와요. | Bạn đến nhà. | 집 | 집에서 / 집를 / 집가
저는 [은행에] 다녀요. | Tôi làm việc ở ngân hàng. | 은행 | 은행에서 / 은행를 / 은행가
[공원에서] 걸어요. | Tôi đi bộ ở công viên. | 공원 | 공원에를 / 공원에 / 공원가
A: 보통 몇 시에 [학교에] 가요? B: 일곱 시에 가요. | A: Bạn thường đến trường lúc mấy giờ? B: Tôi đi lúc 7 giờ. | 학교 | 학교에서 / 학교이 / 학교을
[집에서] 숙제해요. | Tôi làm bài tập ở nhà. | 집 | 집에 / 집를 / 집가
비행기를 타요. [공항에] 가요. | Tôi đi máy bay. Tôi đến sân bay. | 공항 | 공항에서 / 공항를 / 공항가
= 5 | 안 + V/A | không …
: Đứng ngay trước động từ, tính từ: 안 가요, 안 좋아요.
+ động từ danh từ + 하다 | N 안 해요 | 공부 안 해요 · 운동 안 해요
+ 좋아하다 | 안 좋아해요 | không tách
! 있다 → 없다 (không nói 안 있어요). 이다 → 아니다.
오늘은 학교에 [안 가요]. | Hôm nay tôi không đến trường. | 가다 | 가요 안 / 안 가 / 없어요
지훈 씨는 커피를 [안 마셔요]. | Jihun không uống cà phê. | 마시다 | 마셔요 안 / 없어요 / 안 마시요
주말에 [운동 안 해요]. | Cuối tuần tôi không tập thể dục. | 운동하다 | 안 운동해요 / 운동해요 안 / 운동이 없어요
저는 공포 영화를 [안 좋아해요]. | Tôi không thích phim kinh dị. | 좋아하다 | 좋아 안 해요 / 좋아해요 안 / 좋아가 없어요 | 공포 영화: phim kinh dị
시간이 [없어요]. | Tôi không có thời gian. | phủ định của 있다 | 안 있어요 / 아니에요 / 있어요 안
저는 아침에 신문을 [안 읽어요]. | Buổi sáng tôi không đọc báo. | 읽다 | 읽어요 안 / 안 읽아요 / 읽 안 해요
오늘 [청소 안 해요]. | Hôm nay tôi không dọn dẹp. | 청소하다 | 안 청소해요 / 청소해요 안 / 청소가 아니에요
= 6 | V/A-았어요/었어요 | đã … (thì quá khứ)
: Chia giống hệt -아요/어요, chỉ thay bằng 았어요/었어요.
+ ㅏ, ㅗ | -았어요 | 좋다 → 좋았어요 · 가다 → 갔어요 · 오다 → 왔어요
+ nguyên âm khác | -었어요 | 먹다 → 먹었어요 · 마시다 → 마셨어요 · 듣다 → 들었어요
+ 하다 | 했어요 | 공부하다 → 공부했어요
+ danh từ | 이었어요 / 였어요 | 학생이었어요 · 가수였어요
어제 영화를 [봤어요]. | Hôm qua tôi đã xem phim. | 보다 | 보었어요 / 봐요 / 보았요
A: 어제 뭘 했어요? B: 도서관에서 [숙제했어요]. | A: Hôm qua bạn đã làm gì? B: Tôi làm bài tập ở thư viện. | 숙제하다 | 숙제하았어요 / 숙제해요 / 숙제하었어요
지난 주말에 바다에 [갔어요]. | Cuối tuần trước tôi đã đi biển. | 가다 | 가았어요 / 가요 / 갔요
아까 음악을 [들었어요]. | Lúc nãy tôi đã nghe nhạc. | 듣다 | 듣었어요 / 들았어요 / 들어요
작년에 저는 [학생이었어요]. | Năm ngoái tôi là học sinh. | 학생이다 | 학생였어요 / 학생이에요 / 학생었어요
그저께 선물을 [받았어요]. | Hôm kia tôi đã nhận quà. | 받다 | 받었어요 / 발았어요 / 받아요
어제 아주 [피곤했어요]. | Hôm qua tôi rất mệt. | 피곤하다 | 피곤하었어요 / 피곤해요 / 피곤았어요
지난달에 고향에 안 [갔어요]. | Tháng trước tôi không về quê. | 가다 | 가었어요 / 가요 / 갔요
= 6 | N하고 | và; cùng với
: Không đổi theo patchim, dùng nhiều khi nói. Nghĩa giống 와/과.
+ nối hai danh từ | N하고 N | 빵하고 우유
+ cùng với ai | N하고 (같이) + động từ | 친구하고 같이 영화를 봐요.
[친구하고/친구와] 도서관에서 공부했어요. | Tôi đã học ở thư viện với bạn. | 친구 | 친구를 / 친구에 / 친구과
[빵하고] 우유를 샀어요. | Tôi đã mua bánh mì và sữa. | 빵 | 빵을 / 빵와 / 빵에
저는 불고기하고 [갈비를] 좋아해요. | Tôi thích thịt bulgogi và sườn. | 갈비 | 갈비하고 / 갈비가 / 갈비을
A: [누구하고/누구와] 점심을 먹었어요? B: 선생님하고 먹었어요. | A: Bạn ăn trưa với ai? B: Tôi ăn với thầy giáo. | 누구 | 누구를 / 누구과 / 누가
[동생하고/동생과] 같이 요리했어요. | Tôi đã nấu ăn cùng em. | 동생 | 동생를 / 동생와 / 동생이
[화요일하고] 목요일에 아르바이트를 해요. | Thứ Ba và thứ Năm tôi đi làm thêm. | 화요일 | 화요일에 / 화요일와 / 화요일를
= 6 | V-(으)ㅂ시다 | chúng ta hãy … / cùng … đi
: Rủ, đề nghị cùng làm. Dùng với bạn bè, người ngang hàng; không rủ người lớn tuổi hơn bằng mẫu này.
+ nguyên âm | -ㅂ시다 | 가다 → 갑시다 · 보다 → 봅시다
+ patchim | -읍시다 | 먹다 → 먹읍시다 · 읽다 → 읽읍시다
+ patchim ㄹ | bỏ ㄹ + -ㅂ시다 | 만들다 → 만듭시다
+ bất quy tắc ㄷ | ㄷ → ㄹ + 읍시다 | 걷다 → 걸읍시다
같이 영화를 [봅시다]. | Chúng ta cùng xem phim đi. | 보다 | 보읍시다 / 봐시다 / 보시다
우리 같이 식당에서 비빔밥을 [먹읍시다]. | Chúng ta cùng ăn cơm trộn ở nhà hàng đi. | 먹다 | 먹습시다 / 먹시다 / 먹어시다
이번 토요일에 같이 산에 [갑시다]. | Thứ Bảy này cùng đi núi nhé. | 가다 | 가읍시다 / 가시다 / 갑습시다 | 이번: lần này, … này
집에서 김밥을 [만듭시다]. | Chúng ta làm kimbap ở nhà đi. | 만들다 | 만들읍시다 / 만드읍시다 / 만들시다
우리 같이 공원에서 [걸읍시다]. | Chúng ta cùng đi bộ ở công viên đi. | 걷다 | 걷읍시다 / 걸습시다 / 걷습시다
아침 일곱 시에 학교 앞에서 [만납시다]. | Bảy giờ sáng gặp nhau trước trường nhé. | 만나다 | 만나읍시다 / 만나시다 / 만났시다
바다에서 [낚시합시다]. | Chúng ta câu cá ở biển đi. | 낚시하다 | 낚시하읍시다 / 낚시해시다 / 낚시하시다
= 7 | N은/는 (đối chiếu) | … thì …, còn … thì …
: Nói hai vật trái ngược nhau thì gắn 은/는 vào cả hai để so sánh.
+ có patchim | 은 | 귤은 싸요.
+ không có patchim | 는 | 사과는 비싸요.
! Thay cho 을/를, 이/가. Đứng sau 에, 에서: 시장에서는 싸요. 백화점에서는 비싸요.
사과는 비싸요. [귤은] 싸요. | Táo thì đắt, còn quýt thì rẻ. | 귤 | 귤는 / 귤을 / 귤에
바지는 길어요. [치마는] 짧아요. | Quần thì dài, còn váy thì ngắn. | 치마 | 치마은 / 치마를 / 치마에
저는 커피를 좋아해요. [동생은] 주스를 좋아해요. | Tôi thích cà phê, còn em tôi thích nước ép. | 동생 | 동생는 / 동생를 / 동생에
양말은 샀어요. [신발은] 안 샀어요. | Tất thì tôi đã mua, còn giày thì không. | 신발 | 신발는 / 신발를 / 신발에
어제는 쉬었어요. [오늘은] 일해요. | Hôm qua tôi nghỉ, còn hôm nay tôi làm việc. | 오늘 | 오늘는 / 오늘를 / 오늘가
시장에서는 싸요. [백화점에서는] 비싸요. | Ở chợ thì rẻ, còn ở trung tâm thương mại thì đắt. | 백화점에서 | 백화점은에서 / 백화점에서은 / 백화점를
= 7 | Lược ㅡ | bỏ ㅡ khi gặp 아/어
: Thân từ kết thúc bằng ㅡ, không có patchim: 크다, 쓰다, 바쁘다, 아프다, 예쁘다, 고프다 …
+ một âm tiết | bỏ ㅡ + 어 | 크다 → 커요 · 쓰다 → 써요
+ âm trước là ㅏ, ㅗ | bỏ ㅡ + 아 | 바쁘다 → 바빠요 · 고프다 → 고파요
+ âm trước khác | bỏ ㅡ + 어 | 예쁘다 → 예뻐요 · 슬프다 → 슬퍼요
! Đuôi bắt đầu bằng phụ âm thì giữ ㅡ: 바쁩니다, 쓰고 싶어요.
이 치마가 [예뻐요]. | Cái váy này đẹp. | 예쁘다 | 예쁘어요 / 예빠요 / 예쁘요
어제 아주 [바빴어요]. | Hôm qua tôi rất bận. | 바쁘다 | 바쁘었어요 / 바뻤어요 / 바쁘았어요
배가 [고파요]. | Tôi đói bụng. | 고프다 | 고퍼요 / 고프아요 / 고프어요
친구에게 편지를 [썼어요]. | Tôi đã viết thư cho bạn. | 쓰다 | 쓰었어요 / 쌌어요 / 써어요
신발이 너무 [커요]. | Đôi giày to quá. | 크다 | 크어요 / 카요 / 크아요
동생이 [아파요]. | Em tôi bị ốm. | 아프다 | 아퍼요 / 아프어요 / 아프아요
불을 [껐어요]. | Tôi đã tắt đèn. | 끄다 | 끄었어요 / 깠어요 / 꺼었어요
= 7 | Đếm đồ vật và nói giá tiền | N + số thuần Hàn + đơn vị · số Hán Hàn + 원
: Đếm thì dùng số thuần Hàn: 사과 한 개, 커피 두 잔, 책 세 권. Giá tiền thì dùng số Hán Hàn: 삼천 원.
+ giá theo đơn vị | đơn vị + 에 | 한 개에 천 원
+ hỏi giá | 얼마예요? | 모두 얼마예요?
+ mua | N + số + đơn vị + 주세요 | 사과 세 개 주세요.
! Đơn vị: 잔 (cốc), 병 (chai), 권 (quyển), 마리 (con), 대 (chiếc), 켤레 (đôi), 장 (tờ), 벌 (bộ).
커피 [두] 잔 주세요. (2잔) | Cho tôi hai cốc cà phê. | số 2 | 둘 / 이 / 두개
A: 사과 [얼마예요]? B: 한 개에 천 원이에요. | A: Táo bao nhiêu tiền? B: Một quả 1.000 won. | hỏi giá | 몇 개예요 / 얼마이에요 / 무엇이에요
책이 한 [권에] 만 원이에요. | Sách một quyển 10.000 won. | 권 | 권을 / 권에서 / 권이
이 가방은 [삼만 오천] 원이에요. (35,000원) | Cái túi này 35.000 won. | số 35.000 | 서른다섯천 / 삼십오천 / 셋만 오천
책을 [세] 권 샀어요. (3권) | Tôi đã mua ba quyển sách. | số 3 | 셋 / 삼 / 세개
양말 다섯 [켤레] 주세요. | Cho tôi năm đôi tất. | đôi (tất, giày) | 마리 / 권 / 잔
집에 고양이가 네 [마리] 있어요. | Ở nhà có bốn con mèo. | con (vật) | 명 / 대 / 권
= 7 | V-고 싶다 / -고 싶어 하다 | muốn …
: Gắn vào thân động từ, không đổi theo patchim.
+ tôi; hỏi bạn | -고 싶어요 | 저는 가고 싶어요. · 뭘 먹고 싶어요?
+ người khác | -고 싶어 해요 | 동생은 가고 싶어 해요.
! Đã muốn: -고 싶었어요. Thân từ giữ nguyên: 듣고 싶어요, 만들고 싶어요, 쓰고 싶어요.
A: 주말에 뭘 하고 싶어요? B: 백화점에서 [쇼핑하고 싶어요]. | A: Cuối tuần bạn muốn làm gì? B: Tôi muốn mua sắm ở trung tâm thương mại. | 쇼핑하다 | 쇼핑해 싶어요 / 쇼핑하고 싶어 해요 / 쇼핑 싶어요
저는 한국에 [가고 싶어요]. | Tôi muốn đi Hàn Quốc. | 가다 | 가 싶어요 / 갔고 싶어요 / 가고 싶어 해요
동생은 카메라를 [사고 싶어 해요]. | Em tôi muốn mua máy ảnh. | 사다 | 사고 싶어요 / 사 싶어 해요 / 사고 싶해요
지금 아이스크림을 [먹고 싶어요]. | Bây giờ tôi muốn ăn kem. | 먹다 | 먹어 싶어요 / 먹싶어요 / 먹고 싶어 해요
어머니는 소설책을 [읽고 싶어 해요]. | Mẹ tôi muốn đọc tiểu thuyết. | 읽다 | 읽고 싶어요 / 읽어 싶어 해요 / 읽싶어 해요
어제 영화를 [보고 싶었어요]. 하지만 바빴어요. | Hôm qua tôi muốn xem phim. Nhưng tôi bận. | 보다 | 봤고 싶어요 / 보고 싶어 / 봤고 싶었어요
음악을 [듣고 싶어요]. | Tôi muốn nghe nhạc. | 듣다 | 들고 싶어요 / 들어 싶어요 / 듣어 싶어요
= 8 | V-겠- | (tôi) sẽ … · (bạn) sẽ …?
: Nói ý định của mình ngay lúc đó, hoặc hỏi ý định của người nghe.
+ mọi động từ | -겠어요 / -겠습니다 | 가다 → 가겠어요 · 먹다 → 먹겠습니다
! Câu quen: 잘 먹겠습니다. · 알겠습니다. · 뭘 드시겠어요?
저는 녹차를 [마시겠어요]. | Tôi sẽ uống trà xanh. | 마시다 | 마셔겠어요 / 마시겠요 / 마시으겠어요
제가 [계산하겠습니다]. | Để tôi thanh toán. | 계산하다 | 계산해겠습니다 / 계산겠습니다 / 계산하겠니다
A: 뭘 드시겠어요? B: 비빔밥을 [먹겠어요]. | A: Anh dùng gì ạ? B: Tôi sẽ ăn cơm trộn. | 먹다 | 먹어겠어요 / 먹으겠어요 / 드세요
내일 아홉 시에 [오겠습니다]. | Ngày mai tôi sẽ đến lúc 9 giờ. | 오다 | 와겠습니다 / 옵겠습니다 / 오셨습니다
식당 앞에서 [기다리겠습니다]. | Tôi sẽ đợi trước nhà hàng. | 기다리다 | 기다려겠습니다 / 기다립겠습니다 / 기다리겠니다
저는 여기에 [앉겠어요]. | Tôi sẽ ngồi ở đây. | 앉다 | 앉아겠어요 / 앉으겠어요 / 앉으세요
= 8 | V/A-지 않다 | không …
: Nghĩa giống 안 + V/A, dùng nhiều khi viết và nói trang trọng.
+ mọi thân từ | -지 않아요 / -지 않습니다 | 먹다 → 먹지 않아요 · 바쁘다 → 바쁘지 않아요
+ quá khứ | -지 않았어요 | 운동하지 않았어요
! Không dùng với 이다, 있다: 학생이 아니에요 · 시간이 없어요.
저는 고기를 [먹지 않아요]. | Tôi không ăn thịt. | 먹다 | 먹어지 않아요 / 먹지 아니에요 / 먹지 없어요
케이크가 [달지 않아요]. | Bánh kem không ngọt. | 달다 | 다지 않아요 / 달아지 않아요 / 달지 없어요
주말에 [바쁘지 않아요]. | Cuối tuần tôi không bận. | 바쁘다 | 바빠지 않아요 / 바쁘지 없어요 / 바쁘 않아요
어제 숙제를 [하지 않았어요]. | Hôm qua tôi không làm bài tập. | 하다 | 했지 않아요 / 해지 않았어요 / 하지 않아요
A: 커피가 써요? B: 아니요, [쓰지 않아요]. | A: Cà phê có đắng không? B: Không, không đắng. | 쓰다 | 써지 않아요 / 쓰지 없어요 / 쓰 않아요
민준 씨는 자주 [외식하지 않아요]. | Minjun không hay ăn ngoài. | 외식하다 | 외식해지 않아요 / 외식하지 없어요 / 외식지 않아요
= 8 | Bất quy tắc ㅂ | ㅂ → 우 khi gặp nguyên âm (우 + 어 → 워)
: Phần lớn tính từ có patchim ㅂ: 맵다, 싱겁다, 쉽다, 어렵다, 덥다, 춥다, 아름답다 …
+ gặp nguyên âm | ㅂ → 우 | 맵다 → 매워요 · 매웠어요
+ gặp phụ âm | giữ ㅂ | 맵습니다 · 맵지 않아요
+ không đổi | 입다 · 좁다 · 잡다 · 씹다 | 입어요 · 좁아요
떡볶이가 [매워요]. | Bánh gạo cay thì cay. | 맵다 | 맵어요 / 매와요 / 매우요
어제 시험이 [어려웠어요]. | Bài thi hôm qua khó. | 어렵다 | 어렵었어요 / 어려왔어요 / 어려웠요 | 어렵다: khó
이 국은 [싱거워요]. | Canh này nhạt. | 싱겁다 | 싱겁어요 / 싱거와요 / 싱거우요
하노이가 [아름다워요]. | Hà Nội đẹp. | 아름답다 | 아름답아요 / 아름다와요 / 아름답워요
교실이 [좁아요]. | Phòng học chật. | 좁다 | 조와요 / 좁워요 / 조워요 | 좁다: hẹp
이 김치는 [맵지] 않아요. | Kim chi này không cay. | 맵다 | 매우지 / 매워지 / 맵어지
어제 시험이 [쉬웠어요]. | Bài thi hôm qua dễ. | 쉽다 | 쉽었어요 / 쉬왔어요 / 쉽웠어요 | 쉽다: dễ
= 8 | V-(으)세요 | hãy …, xin mời …
: Đề nghị, yêu cầu người nghe làm gì một cách lịch sự.
+ nguyên âm | -세요 | 오다 → 오세요 · 기다리다 → 기다리세요
+ patchim | -으세요 | 앉다 → 앉으세요 · 읽다 → 읽으세요
+ patchim ㄹ | bỏ ㄹ + 세요 | 만들다 → 만드세요
+ bất quy tắc ㄷ | ㄷ → ㄹ + 으세요 | 듣다 → 들으세요
! 먹다, 마시다 → 드세요. Rủ cùng làm thì dùng -(으)ㅂ시다, tôi sẽ làm thì dùng -겠어요.
여기에 [앉으세요]. | Mời anh ngồi đây. | 앉다 | 앉세요 / 앉아세요 / 앉을세요
잠깐만 [기다리세요]. | Xin đợi một chút. | 기다리다 | 기다리으세요 / 기다려세요 / 기다릴세요
책을 [읽으세요]. | Các em hãy đọc sách. | 읽다 | 읽세요 / 읽어세요 / 읽을세요
맛있게 [드세요]. | Chúc anh ngon miệng. | kính ngữ của 먹다 | 먹세요 / 들으세요 / 드으세요
잘 [들으세요]. | Hãy nghe kỹ. | 듣다 | 듣으세요 / 들세요 / 듣세요
비빔밥을 [만드세요]. | Hãy làm cơm trộn. | 만들다 | 만들으세요 / 만들세요 / 만들어세요
다음에 또 [오세요]. | Lần sau lại đến nhé. | 오다 | 오으세요 / 와세요 / 올세요 | 또: lại, thêm nữa
= 9 | N + 위 · 아래 · 옆 … + 에 있다 | ở trên, ở dưới, ở cạnh …
: Từ chỉ vị trí đứng ngay sau danh từ: 책상 위에, 의자 아래에, 병원 옆에.
+ vị trí | 위 · 아래 · 앞 · 뒤 · 옆 · 안 · 밖 | trên · dưới · trước · sau · cạnh · trong · ngoài
+ bên | 왼쪽 · 오른쪽 · 건너편 · 맞은편 | trái · phải · bên kia đường · đối diện
+ ở giữa | N1하고 N2 사이에 | 경찰서하고 우체국 사이에
가방은 의자 [아래에] 있어요. | Cái túi ở dưới ghế. | dưới | 위에 / 옆에 / 앞에
책상 [위에] 컴퓨터가 있어요. | Trên bàn có máy tính. | trên | 아래에 / 안에 / 뒤에
은행은 경찰서하고 우체국 [사이에] 있어요. | Ngân hàng ở giữa đồn cảnh sát và bưu điện. | giữa | 옆에 / 안에 / 위에
휴대전화는 서랍 [안에] 있어요. | Điện thoại ở trong ngăn kéo. | trong | 밖에 / 위에 / 사이에 | 서랍: ngăn kéo
병원 [옆에] 슈퍼마켓이 있어요. | Cạnh bệnh viện có siêu thị. | bên cạnh | 사이에 / 안에 / 뒤에
버스 정류장은 빵집 [앞에] 있어요. | Bến xe buýt ở trước tiệm bánh. | trước | 뒤에 / 안에 / 아래에
A: 지갑은 [어디에] 있어요? B: 소파 아래에 있어요. | A: Cái ví ở đâu? B: Ở dưới ghế sofa. | đâu | 뭐가 / 어디에서 / 어디를
= 9 | N(으)로 (hướng) | về phía, hướng tới
: Đi với động từ di chuyển: 가다, 오다, 나가다, 들어가다, 올라가다, 내려가다.
+ không có patchim, hoặc patchim ㄹ | 로 | 위로 · 학교로 · 교실로
+ có patchim khác | 으로 | 왼쪽으로 · 앞으로 · 방으로
! 에 là đích đến, (으)로 là hướng: 학교에 가요 · 학교 쪽으로 가요.
[오른쪽으로] 가세요. | Hãy đi về bên phải. | 오른쪽 | 오른쪽로 / 오른쪽을 / 오른쪽에서
삼 [층으로] 올라가세요. | Mời đi lên tầng 3. | 층 | 층로 / 층를 / 층에서
[아래로] 내려가세요. | Hãy đi xuống dưới. | 아래 | 아래으로 / 아래를 / 아래에서
[거실로] 오세요. | Mời ra phòng khách. | 거실 | 거실으로 / 거실를 / 거실에서
[방으로] 들어가세요. | Mời vào phòng. | 방 | 방로 / 방를 / 방에서
똑바로 가세요. 그리고 [왼쪽으로] 가세요. | Hãy đi thẳng. Rồi rẽ sang bên trái. | 왼쪽 | 왼쪽로 / 왼쪽을 / 왼쪽에서
[현관으로] 나가세요. | Hãy đi ra phía cửa chính. | 현관 | 현관로 / 현관를 / 현관이
= 9 | V-(으)ㄹ래요 | (tôi) muốn … / (bạn) có muốn …?
: Nói ý muốn của mình hoặc hỏi ý muốn của người nghe, thân mật.
+ nguyên âm | -ㄹ래요 | 가다 → 갈래요 · 마시다 → 마실래요
+ patchim | -을래요 | 먹다 → 먹을래요
+ patchim ㄹ | giữ ㄹ + 래요 | 만들다 → 만들래요
+ bất quy tắc ㄷ | ㄷ → ㄹ + 을래요 | 듣다 → 들을래요
! Chỉ dùng cho tôi và bạn, không dùng cho người thứ ba. Không dùng với tính từ.
A: 뭐 마실래요? B: 저는 녹차 [마실래요]. | A: Bạn muốn uống gì? B: Tôi muốn uống trà xanh. | 마시다 | 마시을래요 / 마셔래요 / 마실레요
같이 사진을 [찍을래요]? | Bạn có muốn chụp ảnh cùng không? | 찍다 | 찍래요 / 찍어래요 / 찍일래요
주말에 집에서 [쉴래요]. | Cuối tuần tôi muốn nghỉ ở nhà. | 쉬다 | 쉬을래요 / 쉬래요 / 쉬어래요
같이 음악을 [들을래요]? | Bạn có muốn nghe nhạc cùng không? | 듣다 | 듣을래요 / 들래요 / 듣래요
지하철역 앞에서 [만날래요]? | Gặp nhau trước ga tàu điện ngầm nhé? | 만나다 | 만나을래요 / 만나래요 / 만났래요
저는 비빔밥 [먹을래요]. | Tôi muốn ăn cơm trộn. | 먹다 | 먹래요 / 먹어래요 / 먹일래요
= 9 | N도 | cũng
: Không đổi theo patchim.
+ thay 이/가, 을/를, 은/는 | N도 | 방도 넓어요. · 우유도 샀어요.
+ sau 에, 에서 | N에도 · N에서도 | 방에도 있어요. · 집에서도 공부해요.
! Câu ngắn: 저도요. (Tôi cũng vậy.)
거실이 넓어요. [방도] 넓어요. | Phòng khách rộng. Phòng ngủ cũng rộng. | 방 | 방이도 / 방은 / 방를
빵을 샀어요. [우유도] 샀어요. | Tôi đã mua bánh mì. Tôi cũng mua sữa. | 우유 | 우유를도 / 우유는 / 우유하고
저는 학생이에요. [친구도] 학생이에요. | Tôi là học sinh. Bạn tôi cũng là học sinh. | 친구 | 친구는도 / 친구를 / 친구하고
거실에 시계가 있어요. [부엌에도] 시계가 있어요. | Phòng khách có đồng hồ. Trong bếp cũng có. | 부엌에 | 부엌도에 / 부엌을 / 부엌하고
도서관에서 공부해요. [집에서도] 공부해요. | Tôi học ở thư viện. Tôi cũng học ở nhà. | 집에서 | 집도에서 / 집을 / 집하고
지은 [씨도] 하숙집에 살아요. | Jieun cũng ở nhà trọ. | 씨 | 씨가도 / 씨를 / 씨하고
= 10 | V/A-(으)시- | kính ngữ: tôn trọng người được nói đến
: Dùng khi chủ ngữ là ông bà, bố mẹ, thầy cô, người lớn tuổi. Không dùng cho mình.
+ nguyên âm | -세요 · -셨어요 · -십니다 | 가세요 · 가셨어요 · 가십니다
+ patchim | -으세요 · -으셨어요 | 읽으세요 · 읽으셨어요
+ patchim ㄹ | bỏ ㄹ + 세요 | 살다 → 사세요
+ danh từ | (이)세요 | 교수세요 · 선생님이세요
아버지는 신문을 [읽으세요]. | Bố tôi đọc báo. | 읽다 | 읽세요 / 읽어세요 / 읽시세요
할머니는 시골에 [사세요]. | Bà tôi sống ở quê. | 살다 | 살으세요 / 살세요 / 사으세요
어머니는 시장에서 장사를 [하셨어요]. | Mẹ tôi đã buôn bán ở chợ. (quá khứ) | 하다 | 했으세요 / 하시었요 / 하으셨어요
큰아버지는 [사업가세요/사업가이세요]. | Bác tôi là doanh nhân. | 사업가이다 | 사업가으세요 / 사업가이으세요 / 사업가하세요
선생님은 음악을 [들으세요]. | Thầy giáo nghe nhạc. | 듣다 | 듣으세요 / 들세요 / 듣세요
부모님은 결혼식에 [가셨어요]. | Bố mẹ tôi đã đi dự đám cưới. (quá khứ) | 가다 | 갔으세요 / 가으셨어요 / 가시었요
아버지는 은행에서 [일하세요]. | Bố tôi làm việc ở ngân hàng. | 일하다 | 일해세요 / 일하으세요 / 일으세요
= 10 | N께서 và từ kính ngữ | kính ngữ của 이/가; các từ riêng để nói về người trên
: 께서 thay 이/가, 께서는 thay 은/는, động từ đi kèm -(으)시-.
+ 자다 · 먹다 | 주무시다 · 드시다 (잡수시다) | 할아버지께서 주무세요.
+ 있다 (ở) · 있다 (có) | 계시다 · 있으시다 | 집에 계세요 · 시간이 있으세요?
+ 말하다 · 죽다 | 말씀하시다 · 돌아가시다 | 선생님께서 말씀하세요.
+ 이름 · 나이 · 생일 · 집 · 밥 | 성함 · 연세 · 생신 · 댁 · 진지 | 성함이 어떻게 되세요?
! Không dùng cho mình và người nhỏ tuổi hơn: 저는 학생이에요, 동생은 학교에 가요.
할아버지께서 방에서 [주무세요]. | Ông đang ngủ trong phòng. | kính ngữ của 자다 | 자세요 / 자으세요 / 잡수세요 | 주무시다: ngủ (kính ngữ)
할머니께서 집에 [계세요]. | Bà ở nhà. | kính ngữ của 있다 | 있으세요 / 있세요 / 계으세요 | 계시다: ở, có mặt (kính ngữ)
[선생님께서] 말씀하세요. | Thầy giáo đang nói. | 선생님 | 선생님께 / 선생님을 / 선생님에서
할머니 [연세가] 어떻게 되세요? | Bà bao nhiêu tuổi ạ? | kính ngữ của 나이 | 성함이 / 생신이 / 나이를 | 어떻게: như thế nào, bằng cách nào
아버지께서는 [진지를] 드세요. | Bố tôi dùng cơm. | kính ngữ của 밥 | 말씀을 / 성함을 / 댁을
외할아버지께서 작년에 [돌아가셨어요]. | Ông ngoại tôi mất năm ngoái. | kính ngữ của 죽다 | 죽으셨어요 / 주무셨어요 / 돌아가요 | 돌아가시다: qua đời (kính ngữ)
[성함이] 어떻게 되세요? | Quý danh của anh là gì ạ? | kính ngữ của 이름 | 연세가 / 생신이 / 댁이 | 어떻게: như thế nào, bằng cách nào
= 10 | Nói tuổi | 살 / 연세
: Số thuần Hàn: 열 10 · 스물 20 · 서른 30 · 마흔 40 · 쉰 50 · 예순 60 · 일흔 70 · 여든 80 · 아흔 90.
+ hỏi bạn bè, em nhỏ | 몇 살이에요? | 스물다섯 살이에요.
+ hỏi người lớn tuổi | 연세가 어떻게 되세요? | 쉰둘이세요.
! Nói tuổi người lớn thì bỏ 살: 쉰둘이세요. Giấy tờ dùng số Hán Hàn + 세: 20세.
A: 오빠가 몇 살이에요? B: [스물다섯] 살이에요. (25) | A: Anh trai bạn bao nhiêu tuổi? B: 25 tuổi. | số 25 | 이십오 / 스무다섯 / 두십다섯
어머니 연세는 [마흔여덟이세요]. (48) | Mẹ tôi 48 tuổi. | số 48 | 사십팔이세요 / 서른여덟이세요 / 쉰여덟이세요
할아버지 연세는 [일흔이세요]. (70) | Ông tôi 70 tuổi. | số 70 | 여든이세요 / 칠십살이세요 / 예순이세요
남편은 [서른다섯] 살이에요. (35) | Chồng tôi 35 tuổi. | số 35 | 삼십오 / 마흔다섯 / 서른오
남동생은 [스무] 살이에요. (20) | Em trai tôi 20 tuổi. | số 20 | 스물 / 이십 / 서른
A: 아버지 연세가 [어떻게] 되세요? B: 쉰이세요. | A: Bố bạn bao nhiêu tuổi ạ? B: 50 tuổi. | hỏi lịch sự | 몇 / 얼마 / 무엇 | 어떻게: như thế nào, bằng cách nào
= 10 | Bất quy tắc ㅅ | bỏ ㅅ khi gặp nguyên âm, không rút gọn
: Một số động từ: 짓다 (xây, nấu cơm), 낫다 (khỏi bệnh), 붓다 (rót), 잇다 (nối), 젓다 (khuấy).
+ gặp nguyên âm | bỏ ㅅ | 짓다 → 지어요 · 낫다 → 나아요
+ gặp phụ âm | giữ ㅅ | 짓습니다 · 낫고
+ không đổi | 벗다 · 씻다 · 웃다 · 빗다 | 벗어요 · 씻어요 · 웃어요
감기가 [나았어요]. | Tôi đã khỏi cảm. | 낫다 | 낫았어요 / 났어요 / 나왔어요
할아버지께서 농사를 [지으세요]. | Ông tôi làm nông. | 짓다 | 짓으세요 / 지세요 / 짓세요
할머니하고 같이 밥을 [지었어요]. | Tôi đã nấu cơm cùng bà. | 짓다 | 짓었어요 / 졌어요 / 지웠어요 | 밥을 짓다: nấu cơm
신발을 [벗으세요]. | Mời cởi giày. | 벗다 | 버으세요 / 벗세요 / 버세요
아침에 얼굴을 [씻었어요]. | Buổi sáng tôi đã rửa mặt. | 씻다 | 씨었어요 / 씼어요 / 씻았어요 | 씻다: rửa
작년에 집을 [지었습니다]. | Năm ngoái chúng tôi đã xây nhà. | 짓다 | 짓었습니다 / 졌습니다 / 지웠습니다
= 11 | V/A-고 | và; rồi
: Nối hai vế trong một câu. Gắn vào thân từ, không đổi theo patchim.
+ liệt kê "và" | -고 | 날씨가 맑고 따뜻해요.
+ trước sau "rồi" | -고 | 손을 씻고 밥을 먹어요.
+ danh từ | N(이)고 | 의사고 · 학생이고
! Thì chia ở vế sau: 어제 숙제하고 잤어요.
날씨가 [맑고] 따뜻해요. | Trời nắng và ấm. | 맑다 | 맑아고 / 맑으고 / 맑와
이 식당은 [싸고] 맛있어요. | Quán này rẻ và ngon. | 싸다 | 싸아고 / 싸으고 / 쌌고
손을 [씻고] 밥을 먹어요. | Tôi rửa tay rồi ăn cơm. | 씻다 | 씻어고 / 씻으고 / 씨고
비가 [오고] 바람이 불어요. | Trời mưa và gió thổi. | 오다 | 와고 / 오으고 / 옵고
어제 [숙제하고] 잤어요. | Hôm qua tôi làm bài tập rồi đi ngủ. | 숙제하다 | 숙제했고요 / 숙제해고 / 숙제고
수업이 [끝나고] 도서관에 가요. | Tan học tôi đến thư viện. | 끝나다 | 끝나서고 / 끝나으고 / 끝남고
아버지는 [의사고/의사이고] 어머니는 교수예요. | Bố tôi là bác sĩ và mẹ tôi là giáo sư. | 의사이다 | 의사하고 / 의사와 / 의사으고
= 11 | N부터 N까지 | từ … đến … (thời gian)
: Gắn vào danh từ chỉ thời gian, không đổi theo patchim. Có thể dùng riêng từng từ.
+ thời gian | 부터 … 까지 | 아홉 시부터 다섯 시까지
+ nơi chốn | 에서 … 까지 | 집에서 학교까지
아홉 [시부터] 다섯 시까지 일해요. | Tôi làm việc từ 9 giờ đến 5 giờ. | 시 | 시에서 / 시에 / 시까지
월요일부터 [금요일까지] 수업이 있어요. | Tôi có tiết từ thứ Hai đến thứ Sáu. | 금요일 | 금요일부터 / 금요일에 / 금요일에서
한국은 [칠월부터] 팔월까지 더워요. | Hàn Quốc nóng từ tháng 7 đến tháng 8. | 칠월 | 칠월에서 / 칠월에 / 칠월까지
[아침부터] 비가 와요. | Trời mưa từ sáng. | 아침 | 아침을부터 / 아침에서 / 아침를
[내일까지] 숙제를 하세요. | Hãy làm bài tập xong trước ngày mai. | 내일 | 내일를까지 / 내일에 / 내일에서
열두 시부터 한 [시까지] 점심을 먹어요. | Tôi ăn trưa từ 12 giờ đến 1 giờ. | 시 | 시부터 / 시에 / 시에서
= 11 | V/A-(으)ㄹ 거예요 | sẽ …; chắc là …
: Nói kế hoạch đã định, hoặc đoán điều sẽ xảy ra (thường đi với 아마).
+ nguyên âm | -ㄹ 거예요 | 가다 → 갈 거예요 · 오다 → 올 거예요
+ patchim | -을 거예요 | 먹다 → 먹을 거예요
+ patchim ㄹ | giữ ㄹ + 거예요 | 만들다 → 만들 거예요
+ ㄷ · ㅂ | ㄷ → ㄹ · ㅂ → 우 | 들을 거예요 · 추울 거예요
다음 주에 한국에 [갈 거예요]. | Tuần sau tôi sẽ đi Hàn Quốc. | 가다 | 가을 거예요 / 가 거예요 / 갔 거예요
내일은 아마 비가 [올 거예요]. | Ngày mai chắc sẽ mưa. | 오다 | 오을 거예요 / 왔 거예요 / 와 거예요
주말에 친구를 [만날 거예요]. | Cuối tuần tôi sẽ gặp bạn. | 만나다 | 만나을 거예요 / 만나 거예요 / 만났 거예요
서울은 지금 [추울 거예요]. | Bây giờ Seoul chắc là lạnh. | 춥다 | 춥을 거예요 / 추을 거예요 / 추워 거예요
저녁에 비빔밥을 [먹을 거예요]. | Buổi tối tôi sẽ ăn cơm trộn. | 먹다 | 먹 거예요 / 먹어 거예요 / 먹일 거예요
생일에 케이크를 [만들 거예요]. | Sinh nhật tôi sẽ làm bánh kem. | 만들다 | 만들을 거예요 / 만드 거예요 / 만들어 거예요
밤에 음악을 [들을 거예요]. | Buổi tối tôi sẽ nghe nhạc. | 듣다 | 듣을 거예요 / 들 거예요 / 듣 거예요
= 11 | A-(으)ㄴ데요 / V-는데요 | … ạ (trả lời mềm mỏng)
: Đáp nhẹ nhàng, chờ người kia nói tiếp. Hay dùng khi nghe điện thoại.
+ động từ, 있다, 없다 | -는데요 | 공부하는데요 · 없는데요
+ tính từ | -(으)ㄴ데요 | 좁은데요 · 바쁜데요 · 추운데요
+ danh từ | N인데요 | 학생인데요 · 친구인데요
! 네, 그런데요. (Vâng, đúng rồi ạ.) học thuộc.
A: 흐엉 씨 있어요? B: 지금 [없는데요]. | A: Có Hương ở đó không? B: Bây giờ không có ạ. | 없다 | 없은데요 / 없데요 / 없인데요
A: 날씨가 어때요? B: 오늘은 조금 [추운데요]. | A: Thời tiết thế nào? B: Hôm nay hơi lạnh ạ. | 춥다 | 춥는데요 / 춥은데요 / 추워는데요 | 어떻다: như thế nào
A: 누구세요? B: 저는 [흐엉인데요]. | A: Ai đấy ạ? B: Tôi là Hương ạ. | 흐엉이다 | 흐엉는데요 / 흐엉은데요 / 흐엉데요
A: 내일 시간 있어요? B: 내일은 조금 [바쁜데요]. | A: Mai bạn có thời gian không? B: Mai thì hơi bận ạ. | 바쁘다 | 바쁘는데요 / 바빠는데요 / 바쁘은데요
A: 지금 뭐 해요? B: [숙제하는데요]. | A: Bây giờ bạn làm gì? B: Tôi đang làm bài tập ạ. | 숙제하다 | 숙제한데요 / 숙제인데요 / 숙제하은데요
A: 이 방 어때요? B: 조금 [좁은데요]. | A: Phòng này thế nào? B: Hơi chật ạ. | 좁다 | 좁는데요 / 조운데요 / 좁인데요 | 어떻다: như thế nào
= 11 | Bất quy tắc ㅂ (돕다, 입다 …) | 돕다 → 도와요; 입다, 좁다 giữ ㅂ
: Phần lớn từ có patchim ㅂ đổi ㅂ → 우. Riêng 돕다, 곱다 gặp 아 thì thành 와.
+ thường gặp | ㅂ → 우 | 덥다 → 더워요 · 고맙다 → 고마워요
+ 돕다 · 곱다 | ㅂ → 오 | 돕다 → 도와요 · 도왔어요 (nhưng 도우세요)
+ không đổi | 입다 · 좁다 · 잡다 · 씹다 · 접다 · 뽑다 | 입었어요 · 잡았어요
친구가 저를 [도왔어요]. | Bạn đã giúp tôi. | 돕다 | 돕았어요 / 도웠어요 / 도우었어요
오늘 날씨가 [더워요]. | Hôm nay trời nóng. | 덥다 | 덥어요 / 더와요 / 덥워요
어제 코트를 [입었어요]. | Hôm qua tôi đã mặc áo khoác. | 입다 | 이웠어요 / 입웠어요 / 이었어요
선물 정말 [고마워요]. | Cảm ơn bạn về món quà. | 고맙다 | 고맙어요 / 고마와요 / 고맙워요
단풍이 정말 [아름다워요]. | Lá thu thật đẹp. | 아름답다 | 아름답어요 / 아름다와요 / 아름더워요
어제는 아주 [추웠어요]. | Hôm qua rất lạnh. | 춥다 | 춥었어요 / 추왔어요 / 춥웠어요
제가 [도와] 드릴게요. | Tôi sẽ giúp bạn. | 돕다 | 도워 / 돕아 / 돕어
= 12 | N에게 / 한테 / 께 | cho ai, đến ai
: Chỉ người hoặc con vật nhận hành động. Hay đi với 주다, 보내다, 전화하다, 가르치다.
+ viết và nói | 에게 | 친구에게 편지를 보냈어요.
+ nói | 한테 | 동생한테 전화했어요.
+ người trên | 께 + 드리다 | 할머니께 선물을 드렸어요.
+ từ ai | 에게서 / 한테서 | 언니한테서 한국어를 배웠어요.
! Nơi chốn, đồ vật dùng 에: 회사에 전화했어요. Từ người trên cũng dùng 께: 어머니께 용돈을 받았어요.
저는 [동생한테/동생에게] 책을 줬어요. | Tôi đã cho em quyển sách. | 동생 | 동생을 / 동생에 / 동생께서
저는 [할머니께] 선물을 드렸어요. | Tôi đã tặng quà cho bà. | 할머니 | 할머니께서 / 할머니를 / 할머니에
[회사에] 전화했어요. | Tôi đã gọi điện đến công ty. | 회사 | 회사에게 / 회사한테 / 회사께
[친구한테서/친구에게서/친구한테/친구에게] 답장을 받았어요. | Tôi đã nhận được thư trả lời từ bạn. | 친구 | 친구를 / 친구에 / 친구께서
아버지께 넥타이를 [드렸어요]. | Tôi đã tặng bố cà vạt. | kính ngữ của 주다 | 줬어요 / 주셨어요 / 받으셨어요
어머니께서 저한테 용돈을 [주셨어요]. | Mẹ đã cho tôi tiền tiêu vặt. | 주다 | 드렸어요 / 주으셨어요 / 받았어요
저는 [사장님께] 전화를 드렸어요. | Tôi đã gọi điện cho giám đốc. | 사장님 | 사장님께서 / 사장님을 / 사장님에
= 12 | V/A-지만 | … nhưng …
: Nối hai vế trái ngược trong một câu. Không đổi theo patchim.
+ hiện tại | -지만 | 비싸지만 맛있어요.
+ quá khứ | -았/었지만 | 힘들었지만 즐거웠어요.
+ danh từ | N(이)지만 | 학생이지만 · 의사지만
! 비싸요. 하지만 맛있어요. = 비싸지만 맛있어요.
한국어는 [어렵지만] 재미있어요. | Tiếng Hàn khó nhưng thú vị. | 어렵다 | 어려워지만 / 어려우지만 / 어렵고지만 | 어렵다: khó
방이 [좁지만] 깨끗해요. | Phòng chật nhưng sạch. | 좁다 | 좁아지만 / 조우지만 / 좁으지만
전화를 [했지만] 친구가 안 받았어요. | Tôi đã gọi điện nhưng bạn không nghe máy. (quá khứ) | 하다 | 하지만 / 해지만 / 하었지만
저는 베트남 [사람이지만] 김치를 좋아해요. | Tôi là người Việt Nam nhưng thích kim chi. | 사람이다 | 사람지만 / 사람하지만 / 사람이고지만
이 가방은 [예쁘지만] 너무 비싸요. | Cái túi này đẹp nhưng đắt quá. | 예쁘다 | 예뻐지만 / 예쁜지만 / 예쁘고지만
여행이 [힘들었지만] 즐거웠어요. | Chuyến đi vất vả nhưng vui. (quá khứ) | 힘들다 | 힘들지만었 / 힘들어지만 / 힘드렀지만
= 12 | Bất quy tắc 르 | 르 + 아/어 → ㄹ라 / ㄹ러
: Thân từ kết thúc bằng 르 gặp 아/어: bỏ ㅡ và thêm ㄹ vào âm đứng trước.
+ âm trước ㅏ, ㅗ | ㄹ라 | 모르다 → 몰라요 · 빠르다 → 빨라요 · 고르다 → 골라요
+ âm trước khác | ㄹ러 | 부르다 → 불러요
+ đuôi khác | không đổi | 모릅니다 · 부르고 · 고르세요
! Ngoại lệ, chỉ bỏ ㅡ: 따르다 → 따라요, 들르다 → 들러요, 치르다 → 치러요.
한국 노래를 [불렀어요]. | Tôi đã hát bài hát Hàn Quốc. | 부르다 | 부르었어요 / 불랐어요 / 부렀어요
저는 그 사람을 [몰라요]. | Tôi không biết người đó. | 모르다 | 모르아요 / 몰러요 / 모라요
지하철은 정말 [빨라요]. | Tàu điện ngầm nhanh thật. | 빠르다 | 빠르아요 / 빨러요 / 빠라요
선물을 [골랐어요]. | Tôi đã chọn quà. | 고르다 | 고르았어요 / 골렀어요 / 고랐어요
색깔이 [달라요]. | Màu sắc khác nhau. | 다르다 | 다르아요 / 달러요 / 다라요
한국 노래하고 베트남 노래는 [다르지만] 모두 재미있어요. | Nhạc Hàn và nhạc Việt khác nhau nhưng đều hay. | 다르다 | 달라지만 / 다릅지만 / 달르지만
하나를 [고르세요]. | Hãy chọn một cái. | 고르다 | 골라세요 / 골르세요 / 고르으세요
= 12 | V-(으)려고 하다 | định (làm) …
: Nói ý định, dự định. Đã định mà không làm được: -(으)려고 했어요. 그런데 …
+ nguyên âm, patchim ㄹ | -려고 하다 | 가다 → 가려고 해요 · 만들다 → 만들려고 해요
+ patchim | -으려고 하다 | 먹다 → 먹으려고 해요
+ ㄷ · ㅂ | ㄷ → ㄹ · ㅂ → 우 | 들으려고 해요 · 도우려고 해요
! Chỉ dùng với động từ. Không dùng để rủ.
방학에 제주도에 [가려고 해요]. | Kỳ nghỉ tôi định đi đảo Jeju. | 가다 | 가으려고 해요 / 갈려고 해요 / 가려 해고요
주말에 책을 [읽으려고 해요]. | Cuối tuần tôi định đọc sách. | 읽다 | 읽려고 해요 / 읽어려고 해요 / 읽을려고 해요
[전화하려고 했어요]. 그런데 시간이 없었어요. | Tôi đã định gọi điện. Nhưng không có thời gian. | 전화하다 | 전화했으려고 해요 / 전화해려고 했어요 / 전화하으려고 했어요
내일 케이크를 [만들려고 해요]. | Ngày mai tôi định làm bánh kem. | 만들다 | 만들으려고 해요 / 만드려고 해요 / 만들어려고 해요
영화를 [보려고 했어요]. 그런데 표가 없었어요. | Tôi đã định xem phim. Nhưng hết vé. | 보다 | 보으려고 했어요 / 봤으려고 해요 / 봐려고 했어요
한국 음악을 [들으려고 해요]. | Tôi định nghe nhạc Hàn. | 듣다 | 듣으려고 해요 / 들려고 해요 / 듣려고 해요
= 13 | V/A-아서/어서 | vì … nên …
: Vế trước là lý do. Chia như -아요/어요 rồi thay 요 bằng 서.
+ ㅏ, ㅗ | -아서 | 작다 → 작아서 · 비싸다 → 비싸서 · 오다 → 와서
+ nguyên âm khác | -어서 | 늦다 → 늦어서 · 맵다 → 매워서
+ 하다 | 해서 | 피곤하다 → 피곤해서
! Không gắn 았/었 trước -아서/어서. Vế sau không dùng -(으)세요, -(으)ㅂ시다, -(으)ㄹ까요.
[늦어서] 죄송합니다. | Xin lỗi vì tôi đến muộn. | 늦다 | 늦아서 / 늦었어서 / 늦으서
비가 [와서] 집에 있어요. | Vì trời mưa nên tôi ở nhà. | 오다 | 오아서 / 왔어서 / 오서
시간이 [없어서] 숙제를 안 했어요. | Vì không có thời gian nên tôi không làm bài tập. | 없다 | 없아서 / 없었어서 / 없서
목이 [아파서] 노래를 안 불렀어요. | Vì đau họng nên tôi không hát. | 아프다 | 아프어서 / 아퍼서 / 아팠어서
어제 [피곤해서] 일찍 잤어요. | Hôm qua vì mệt nên tôi ngủ sớm. | 피곤하다 | 피곤했어서 / 피곤하서 / 피곤하아서
가방이 너무 [무거워서] 안 샀어요. | Vì cái túi nặng quá nên tôi không mua. | 무겁다 | 무겁어서 / 무거와서 / 무거웠어서
색깔이 [달라서] 안 샀어요. | Vì màu khác nên tôi không mua. | 다르다 | 다르아서 / 달러서 / 달랐어서
길이 [막혀서] 늦었어요. | Vì tắc đường nên tôi đến muộn. | 막히다 | 막히서 / 막혔어서 / 막하서
= 13 | N(이)라서 | vì là N nên …
: Dạng -아서/어서 của N이다.
+ có patchim | 이라서 | 일요일이라서 · 학생이라서
+ không có patchim | 라서 | 휴가라서 · 의사라서
+ không phải là | N이/가 아니라서 | 생일이 아니라서
오늘은 [일요일이라서] 백화점에 사람이 많아요. | Vì hôm nay là Chủ nhật nên trung tâm thương mại đông người. | 일요일이다 | 일요일라서 / 일요일해서 / 일요일이었라서
지금은 [휴가라서] 회사에 안 가요. | Vì đang nghỉ phép nên tôi không đến công ty. | 휴가이다 | 휴가이라서 / 휴가해서 / 휴가아서
[방학이라서] 학교에 안 가요. | Vì là kỳ nghỉ nên tôi không đến trường. | 방학이다 | 방학라서 / 방학아서 / 방학해서
오늘은 주말이 [아니라서] 길이 막혀요. | Vì hôm nay không phải cuối tuần nên đường tắc. | 아니다 | 없어서 / 안이라서 / 아니여라서
[설날이라서] 한복을 입었어요. | Vì là Tết nên tôi mặc hanbok. | 설날이다 | 설날라서 / 설날해서 / 설날아서
언니는 [의사라서] 바빠요. | Chị tôi là bác sĩ nên bận. | 의사이다 | 의사이라서 / 의사해서 / 의사아서
= 13 | 못 + V | không … được, không thể …
: Muốn làm nhưng không làm được, vì khả năng hoặc hoàn cảnh.
+ động từ | 못 + V | 못 가요 · 못 먹었어요
+ N하다 | N(을/를) 못 해요 | 수영을 못 해요 · 숙제 못 했어요
! 안 là không làm (không muốn), 못 là không làm được. 못 không đi với tính từ.
배가 아파서 [못 먹어요]. | Vì đau bụng nên tôi không ăn được. | 먹다 | 먹어요 못 / 못 먹으요 / 먹지 안아요 | 못: không (thể)
약속이 있어서 생일 파티에 [못 가요]. | Vì có hẹn nên tôi không đi dự tiệc sinh nhật được. | 가다 | 가요 못 / 못 간요 / 없어요 | 못: không (thể)
저는 [수영을 못 해요/수영 못 해요]. | Tôi không biết bơi. | 수영하다 | 못 수영해요 / 수영해요 못 / 수영이 못이에요 | 못: không (thể)
저는 고기를 싫어해서 [안] 먹어요. | Tôi ghét thịt nên không ăn. | không (không muốn) | 못 / 없 / 아니
돈이 없어서 선물을 [못] 샀어요. | Vì không có tiền nên tôi không mua được quà. | không … được | 안 / 없 / 아니 | 못: không (thể)
어제 일이 많아서 일찍 [못 잤어요]. | Hôm qua nhiều việc nên tôi không ngủ sớm được. | 자다 | 잤어요 못 / 못 자았어요 / 잠이 못이에요 | 못: không (thể)
= 13 | V-(으)ㄹ까요? | … nhé? · … nhỉ? · liệu có …?
: Rủ cùng làm; hỏi ý kiến về việc mình làm (제가 …); hoặc hỏi, đoán về việc khác.
+ nguyên âm | -ㄹ까요? | 가다 → 갈까요? · 만나다 → 만날까요?
+ patchim | -을까요? | 먹다 → 먹을까요?
+ patchim ㄹ | giữ ㄹ + 까요? | 열다 → 열까요?
+ ㄷ · ㅂ · ㅅ | ㄷ → ㄹ · ㅂ → 우 · bỏ ㅅ | 들을까요 · 추울까요 · 지을까요
! Trả lời: 네, 좋아요. · 네, 준비하세요. · 아마 올 거예요.
같이 영화를 [볼까요]? | Chúng ta cùng xem phim nhé? | 보다 | 보을까요 / 봐까요 / 봤까요
A: 어디에서 [만날까요]? B: 학교 앞에서 만납시다. | A: Gặp nhau ở đâu nhỉ? B: Gặp trước trường đi. | 만나다 | 만나을까요 / 만나까요 / 만났까요
제가 케이크를 [준비할까요]? | Tôi chuẩn bị bánh kem nhé? | 준비하다 | 준비하을까요 / 준비해까요 / 준비까요
내일 비가 [올까요]? | Liệu ngày mai có mưa không? | 오다 | 오을까요 / 와까요 / 왔까요
A: 제가 창문을 [열까요]? B: 네, 여세요. | A: Tôi mở cửa sổ nhé? B: Vâng, mở đi. | 열다 | 열을까요 / 여까요 / 열어까요
무엇을 [먹을까요]? | Chúng ta ăn gì nhỉ? | 먹다 | 먹까요 / 먹어까요 / 먹일까요
내일 날씨가 [추울까요]? | Liệu ngày mai trời có lạnh không? | 춥다 | 춥을까요 / 추워까요 / 추을까요
= 14 | V-기 / V-는 것 | việc …
: Biến động từ thành danh từ: việc đọc sách, việc nấu ăn.
+ gọi tên sở thích | thân từ + 기 | 책 읽기 · 사진 찍기 · 영화 보기
+ với 좋아하다, 재미있다 … | thân từ + 는 것 | 걷는 것을 좋아해요.
+ patchim ㄹ | bỏ ㄹ + 는 것 | 만들다 → 만드는 것
! Khi nói: 것을 → 걸 · 것은 → 건 · 것이 → 게.
제 취미는 영화 [보기예요/보는 거예요/보는 것이에요]. | Sở thích của tôi là xem phim. | 보다 | 봐기예요 / 보는예요 / 보다예요
저는 혼자 [걷는 것을/걷는 걸/걷기를] 좋아해요. | Tôi thích đi bộ một mình. | 걷다 | 걸는 것을 / 걸은 것을 / 걷다를
저는 케이크를 [만드는 것을/만드는 걸/만들기를] 좋아해요. | Tôi thích làm bánh kem. | 만들다 | 만들는 것을 / 만든는 것을 / 만들다를
제 취미는 우표 [모으기예요/모으는 거예요/모으는 것이에요]. | Sở thích của tôi là sưu tầm tem. | 모으다 | 모아기예요 / 모으는예요 / 모으다예요
술을 많이 [마시는 것은/마시는 건] 건강에 좋지 않아요. | Uống nhiều rượu không tốt cho sức khỏe. | 마시다 | 마셔는 것은 / 마시은 것은 / 마시다은
노래를 [부르는 것이/부르는 게] 즐거워요. | Hát thì vui. | 부르다 | 불러는 것이 / 부르다가 / 부른는 것이
아버지 취미는 [낚시하기예요/낚시하는 거예요/낚시예요]. | Sở thích của bố tôi là câu cá. | 낚시하다 | 낚시해기예요 / 낚시하는예요 / 낚시기예요
= 14 | V-(으)ㄹ 수 있다 / 없다 | có thể … / không thể …
: Có khả năng, biết làm, hoặc hoàn cảnh cho phép.
+ nguyên âm | -ㄹ 수 있다 | 가다 → 갈 수 있어요
+ patchim | -을 수 있다 | 먹다 → 먹을 수 있어요
+ patchim ㄹ | giữ ㄹ + 수 있다 | 만들다 → 만들 수 있어요
+ ㄷ · ㅂ · ㅅ | ㄷ → ㄹ · ㅂ → 우 · bỏ ㅅ | 걸을 수 · 도울 수 · 지을 수
! 수영할 수 없어요 = 수영을 못 해요.
저는 한국 노래를 [부를 수 있어요]. | Tôi có thể hát bài hát Hàn Quốc. | 부르다 | 불러 수 있어요 / 부르을 수 있어요 / 부르는 수 있어요
숙제가 많아서 배드민턴을 [칠 수 없어요]. | Vì nhiều bài tập nên tôi không thể chơi cầu lông. | 치다 | 치을 수 없어요 / 쳐 수 없어요 / 칠 수 아니에요
토요일에 같이 [등산할 수 있어요]? | Thứ Bảy bạn đi leo núi cùng được không? | 등산하다 | 등산하을 수 있어요 / 등산해 수 있어요 / 등산 수 있어요
저는 한글을 [읽을 수 있어요]. | Tôi có thể đọc chữ Hàn. | 읽다 | 읽 수 있어요 / 읽어 수 있어요 / 읽는 수 있어요
티엡 씨는 한국 음식을 [만들 수 있어요]. | Tiệp có thể nấu món Hàn. | 만들다 | 만들을 수 있어요 / 만드 수 있어요 / 만들어 수 있어요
다리가 아파서 [걸을 수 없어요]. | Vì đau chân nên tôi không đi bộ được. | 걷다 | 걷을 수 없어요 / 걸 수 없어요 / 걷 수 없어요
= 14 | 잘하다 · 못하다; 자주 · 가끔 · 거의 · 전혀 | giỏi, kém; thường xuyên đến mức nào
: 못하다 (viết liền) là kém. 못 하다 (viết rời) là không làm được.
+ khả năng | 잘하다 → 보통이다 → 잘 못하다 → 못하다 | giỏi → bình thường → không giỏi lắm → kém
+ tần suất | 항상 → 자주 → 가끔 → 거의 안 → 전혀 안 | luôn luôn → hay → thỉnh thoảng → hầu như không → hoàn toàn không
+ số lần | 일주일에 세 번 정도 | khoảng ba lần một tuần
! 거의, 전혀 luôn đi với câu phủ định: 술을 거의 안 마셔요.
언니는 노래를 [잘해요]. | Chị tôi hát giỏi. | giỏi | 못해요 / 잘 못해요 / 보통이에요
저는 고기를 [전혀] 안 먹어요. | Tôi hoàn toàn không ăn thịt. | hoàn toàn không | 항상 / 자주 / 가끔
A: 얼마나 자주 운동해요? B: 일주일에 [세] 번 정도 해요. (3번) | A: Bạn tập thể dục bao lâu một lần? B: Khoảng ba lần một tuần. | số 3 | 셋 / 삼 / 서
민수 씨는 술을 [거의] 안 마셔요. | Minsu hầu như không uống rượu. | hầu như không | 항상 / 자주 / 언제나
아침에 [항상/언제나] 운동해요. | Buổi sáng tôi luôn tập thể dục. | luôn luôn | 거의 / 전혀 / 가끔
[하루에] 한 번 커피를 마셔요. | Tôi uống cà phê một lần một ngày. | 하루 | 하루를 / 하루에서 / 하루마다에
저는 [주말마다] 등산해요. | Cuối tuần nào tôi cũng leo núi. | 주말 | 주말을마다 / 주말에마다 / 주말에서
= 15 | N에서 N까지 | từ … đến … (nơi chốn)
: 에서 là nơi xuất phát, 까지 là nơi đến. Hỏi: 얼마나 걸려요? (mất bao lâu?)
+ nơi chốn | 에서 … 까지 | 집에서 학교까지
+ thời gian | 부터 … 까지 | 아홉 시부터 다섯 시까지
[집에서] 학교까지 이십 분 걸려요. | Từ nhà đến trường mất 20 phút. | 집 | 집부터에 / 집에 / 집까지 | 걸리다: mất (thời gian)
하노이에서 [서울까지] 다섯 시간 걸려요. | Từ Hà Nội đến Seoul mất 5 tiếng. | 서울 | 서울에서 / 서울에 / 서울부터 | 걸리다: mất (thời gian)
A: 집에서 공항까지 시간이 [얼마나] 걸려요? B: 한 시간쯤 걸려요. | A: Từ nhà đến sân bay mất bao lâu? B: Khoảng một tiếng. | bao lâu | 몇 / 어디 / 언제 | 걸리다: mất (thời gian)
[학교까지/학교에] 걸어서 가요. | Tôi đi bộ đến trường. | 학교 | 학교까지에 / 학교이 / 학교를까지
서울역에서 부산역까지 두 시간 삼십 분 [걸려요]. | Từ ga Seoul đến ga Busan mất 2 tiếng 30 phút. | 걸리다 | 걸어요 / 걸리요 / 걸라요 | 걸리다: mất (thời gian)
아홉 [시부터] 열두 시까지 수업이 있어요. | Tôi có tiết từ 9 giờ đến 12 giờ. | 시 | 시까지 / 시를 / 시도
= 15 | N(으)로 (phương tiện) | bằng …
: Chỉ phương tiện, công cụ, cách thức.
+ không có patchim, hoặc patchim ㄹ | 로 | 버스로 · 지하철로 · 한국말로
+ có patchim khác | 으로 | 손으로 · 젓가락으로 · 휴대폰으로
! 버스를 타고 가요 = 버스로 가요. Đi bộ là 걸어서 가요.
저는 [버스로] 학교에 가요. | Tôi đi học bằng xe buýt. | 버스 | 버스으로 / 버스를 / 버스에서
[지하철로] 회사에 가요. | Tôi đi làm bằng tàu điện ngầm. | 지하철 | 지하철으로 / 지하철를 / 지하철에
[젓가락으로] 밥을 먹어요. | Tôi ăn cơm bằng đũa. | 젓가락 | 젓가락로 / 젓가락를 / 젓가락에
[한국말로] 이야기해요. | Chúng tôi nói chuyện bằng tiếng Hàn. | 한국말 | 한국말으로 / 한국말에 / 한국말에서 | 한국말: tiếng Hàn (= 한국어)
호치민에서 붕따우까지 [배로] 두 시간 걸려요. | Từ TP Hồ Chí Minh đến Vũng Tàu đi tàu thủy mất hai tiếng. | 배 | 배으로 / 배를 / 배에서 | 걸리다: mất (thời gian)
학교에 [걸어서] 가요. | Tôi đi bộ đến trường. | 걷다 | 걷어서 / 발로 / 걸으로
[휴대폰으로] 사진을 찍어요. | Tôi chụp ảnh bằng điện thoại. | 휴대폰 | 휴대폰로 / 휴대폰를 / 휴대폰에
= 15 | V-(으)러 가다 / 오다 / 다니다 | đi (đến) để …
: Nói mục đích của việc đi, đến. Sau -(으)러 phải là động từ di chuyển.
+ nguyên âm, patchim ㄹ | -러 | 보다 → 보러 · 놀다 → 놀러
+ patchim | -으러 | 먹다 → 먹으러 · 찾다 → 찾으러
+ ㄷ · ㅂ · ㅅ | ㄷ → ㄹ · ㅂ → 우 · bỏ ㅅ | 들으러 · 도우러 · 지으러
! Thì chia ở động từ cuối: 밥을 먹으러 갔어요.
영화를 [보러] 영화관에 가요. | Tôi đến rạp để xem phim. | 보다 | 보으러 / 보을러 / 봐러
밥을 [먹으러] 갔어요. | Tôi đã đi ăn cơm. | 먹다 | 먹러 / 먹어러 / 먹을러
한국어를 [공부하러] 한국에 왔어요. | Tôi đến Hàn Quốc để học tiếng Hàn. | 공부하다 | 공부하으러 / 공부해러 / 공부러
책을 [빌리러] 도서관에 가요. | Tôi đến thư viện để mượn sách. | 빌리다 | 빌리으러 / 빌려러 / 빌러
주말에 공원에 [놀러] 갈까요? | Cuối tuần đi công viên chơi nhé? | 놀다 | 놀으러 / 노러 / 놀아러
돈을 [찾으러] 은행에 가요. | Tôi đến ngân hàng để rút tiền. | 찾다 | 찾러 / 찾아러 / 찾을러
한국 요리를 [배우러] 요리 학원에 다녀요. | Tôi đi học nấu món Hàn ở trung tâm dạy nấu ăn. | 배우다 | 배우으러 / 배워러 / 배울러
`;
