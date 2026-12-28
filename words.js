// Từ vựng lấy từ 4 file giáo án Giáo trình tổng hợp.
// "= số | tên Hàn | tên Việt" mở bài mới, "# ..." mở nhóm từ, còn lại là "từ | Hán Việt | nghĩa".
// Tiến độ học gắn với số bài và chữ Hàn, nên đừng đổi số bài.
window.BOOKS=[
{id:"s1",name:"Sơ cấp 1",text:`
= 0 | 한글 | Bảng chữ cái tiếng Hàn
# Từ luyện đọc
아이 |  | đứa trẻ
오이 |  | dưa chuột
우유 |  | sữa
여우 |  | con cáo
이 |  | răng; số 2
오 |  | số 5
아우 |  | em
이유 |  | lý do
여유 |  | sự thong thả
유아 |  | trẻ nhỏ
아 |  | a! (cảm thán)
우아 |  | thanh lịch
나무 |  | cây
머리 |  | đầu; tóc
어머니 |  | mẹ
아버지 |  | bố
누나 |  | chị (em trai gọi)
모자 |  | mũ
바지 |  | quần
치마 |  | váy
휴지 |  | giấy vệ sinh
우표 |  | tem thư
포도 |  | nho
바나나 |  | chuối
토마토 |  | cà chua
기차 |  | tàu hỏa
버스 |  | xe buýt
커피 |  | cà phê
구두 |  | giày da
고기 |  | thịt
피자 |  | pizza
라디오 |  | radio
카드 |  | thẻ
바다 |  | biển
두부 |  | đậu phụ
비누 |  | xà phòng
가구 |  | đồ nội thất
오리 |  | con vịt
다리 |  | chân; cây cầu
코 |  | mũi
키 |  | chiều cao
소 |  | con bò
차 |  | xe ô tô; trà
지도 |  | bản đồ
요리 |  | món ăn, nấu ăn
야구 |  | bóng chày
하마 |  | hà mã
사자 |  | sư tử
여기 |  | chỗ này
거기 |  | chỗ đó
저기 |  | chỗ kia
고구마 |  | khoai lang
기타 |  | đàn guitar
소파 |  | ghế sofa
스키 |  | trượt tuyết
피아노 |  | đàn piano
하나 |  | một
나라 |  | đất nước
허리 |  | eo, lưng
주스 |  | nước ép
치즈 |  | phô mai
도로 |  | đường xá
부모 |  | bố mẹ
아니요 |  | không
사과 |  | quả táo
과자 |  | bánh kẹo
의자 |  | cái ghế
시계 |  | đồng hồ
돼지 |  | con lợn
가위 |  | cái kéo
새 |  | con chim
배 |  | thuyền; quả lê; bụng
개 |  | con chó
노래 |  | bài hát
회사 |  | công ty
귀 |  | tai
예의 |  | lễ phép
의사 |  | bác sĩ
위 |  | phía trên
왜 |  | tại sao
세계 |  | thế giới
카메라 |  | máy ảnh
메뉴 |  | thực đơn
게 |  | con cua
쥐 |  | con chuột
뭐 |  | cái gì
웨이터 |  | bồi bàn
얘기 |  | câu chuyện
회의 |  | cuộc họp
교회 |  | nhà thờ
의미 |  | ý nghĩa
스웨터 |  | áo len
토끼 |  | con thỏ
뼈 |  | xương
찌개 |  | món canh hầm
아빠 |  | bố (thân mật)
오빠 |  | anh (em gái gọi)
아저씨 |  | chú
꼬리 |  | cái đuôi
까치 |  | chim ác là
어깨 |  | vai
뿌리 |  | rễ cây
비싸다 |  | đắt
짜다 |  | mặn
쓰다 |  | viết; đắng
바쁘다 |  | bận
예쁘다 |  | đẹp
떠나다 |  | rời đi
따다 |  | hái
가짜 |  | đồ giả
책 |  | sách
꽃 |  | hoa
빵 |  | bánh mì
가방 |  | cặp, túi
안경 |  | kính
연필 |  | bút chì
수박 |  | dưa hấu
달 |  | mặt trăng; tháng
별 |  | ngôi sao
집 |  | nhà
옷 |  | quần áo
공 |  | quả bóng
산 |  | núi
강 |  | sông
밥 |  | cơm
문 |  | cửa
손 |  | tay
발 |  | bàn chân
눈 |  | mắt; tuyết
입 |  | miệng
물 |  | nước
불 |  | lửa
돈 |  | tiền
방 |  | phòng
밤 |  | đêm
말 |  | lời nói; con ngựa
술 |  | rượu
곰 |  | con gấu
김치 |  | kim chi
한국 |  | Hàn Quốc
학교 |  | trường học
학생 |  | học sinh
선생님 |  | thầy / cô giáo
사람 |  | người
친구 |  | bạn
시장 |  | chợ
은행 |  | ngân hàng
병원 |  | bệnh viện
부엌 |  | bếp
밖 |  | bên ngoài
앞 |  | phía trước
잎 |  | lá
낮 |  | ban ngày
끝 |  | cuối, kết thúc
옆 |  | bên cạnh
밭 |  | ruộng, vườn
생선 |  | cá (làm thức ăn)
지갑 |  | cái ví
떡 |  | bánh tteok
벽 |  | bức tường
편지 |  | thư
과일 |  | hoa quả
딸기 |  | dâu tây
컵 |  | cái cốc
시간 |  | thời gian
식당 |  | nhà hàng
음악 |  | âm nhạc
일 |  | việc; số 1
삼 |  | số 3
칠 |  | số 7
팔 |  | số 8; cánh tay
십 |  | số 10
닭 |  | con gà
흙 |  | đất
값 |  | giá tiền
몫 |  | phần
여덟 |  | số 8
삶 |  | cuộc sống
앉다 |  | ngồi
많다 |  | nhiều
괜찮다 |  | không sao
없다 |  | không có
읽다 |  | đọc
맑다 |  | trong, quang đãng
젊다 |  | trẻ
넓다 |  | rộng
짧다 |  | ngắn
밟다 |  | giẫm lên
싫다 |  | ghét
잃다 |  | đánh mất
핥다 |  | liếm
읊다 |  | ngâm (thơ)
# Chào hỏi cơ bản
안녕하세요? |  | Xin chào. (gặp ai cũng dùng được)
안녕하십니까? |  | Xin chào. (trang trọng: thầy cô, khách, nơi làm việc)
안녕히 가세요. |  | Tạm biệt. (nói với người ra về)
안녕히 계세요. |  | Tạm biệt. (nói với người ở lại)
처음 뵙겠습니다. |  | Rất hân hạnh được gặp. (lần đầu gặp)
반갑습니다. |  | Rất vui được gặp.
감사합니다. / 고맙습니다. |  | Cảm ơn.
죄송합니다. / 미안합니다. |  | Xin lỗi. (죄송합니다 trang trọng hơn)
괜찮습니다. |  | Không sao.
네. / 아니요. |  | Vâng. / Không.
또 만나요. |  | Hẹn gặp lại.
잘 먹겠습니다. |  | Nói trước khi ăn.
잘 먹었습니다. |  | Nói sau khi ăn.
# Câu dùng trong lớp học
잘 들으세요. |  | Hãy nghe kỹ.
따라 하세요. |  | Hãy đọc theo.
읽으세요. |  | Hãy đọc.
쓰세요. |  | Hãy viết.
고르세요. |  | Hãy chọn.
연결하세요. |  | Hãy nối.
맞는 것 |  | cái đúng
알겠습니다. |  | Tôi hiểu rồi.
모르겠습니다. |  | Tôi không hiểu / không biết.
질문 있습니까? |  | Có câu hỏi không?
다시 한번 말해 주세요. |  | Xin nói lại một lần nữa.
천천히 말해 주세요. |  | Xin nói chậm.
= 1 | 소개 | Giới thiệu
# Quốc gia
베트남 |  | Việt Nam
일본 | Nhật Bản | Nhật Bản
중국 | Trung Quốc | Trung Quốc
미국 | Mỹ Quốc | Mỹ
영국 | Anh Quốc | Anh
프랑스 |  | Pháp
독일 | Độc Dật | Đức
러시아 |  | Nga
호주 | Hào Châu | Úc
태국 | Thái Quốc | Thái Lan
몽골 |  | Mông Cổ
인도 | Ấn Độ | Ấn Độ
인도네시아 |  | Indonesia
말레이시아 |  | Malaysia
필리핀 |  | Philippines
국적 | quốc tịch | quốc tịch
한국어 | Hàn Quốc ngữ | tiếng Hàn
# Nghề nghiệp
직업 | chức nghiệp | nghề nghiệp
대학생 | đại học sinh | sinh viên đại học
회사원 | hội xã viên | nhân viên công ty
은행원 | ngân hàng viên | nhân viên ngân hàng
공무원 | công vụ viên | công chức
약사 | dược sư | dược sĩ
간호사 | khán hộ sư | y tá
요리사 | liệu lý sư | đầu bếp
주부 | chủ phụ | nội trợ
운전기사 | vận chuyển kỹ sĩ | tài xế
관광 가이드 | quan quang | hướng dẫn viên du lịch
# Lời chào
안녕하십니까? |  | Xin chào. (trang trọng)
처음 뵙겠습니다. |  | Rất hân hạnh được gặp. (lần đầu gặp)
반갑습니다. |  | Rất vui được gặp.
인사말 |  | lời chào
# Từ khác
저 |  | tôi (khiêm tốn)
제 |  | của tôi
이름 |  | tên
씨 | thị | anh, chị, bạn (gắn sau tên)
이 |  | này
대학교 | đại học hiệu | trường đại học
학과 | học khoa | khoa (ngành học)
한국어과 | Hàn Quốc ngữ khoa | khoa tiếng Hàn
영문과 | Anh văn khoa | khoa tiếng Anh
국어국문학과 | quốc ngữ quốc văn học khoa | khoa Ngữ văn Hàn
학번 | học phiên | mã số sinh viên
학생증 | học sinh chứng | thẻ sinh viên
주소 | trú sở | địa chỉ
전화 | điện thoại | điện thoại
이메일 |  | email
소개 | thiệu giới | giới thiệu
보기 |  | ví dụ, mẫu (trong đề bài)
= 2 | 학교 | Trường học
# Nơi chốn
가게 |  | cửa hàng
극장 | kịch trường | rạp hát, rạp chiếu phim
백화점 | bách hóa điếm | trung tâm thương mại
서점 | thư điếm | hiệu sách
약국 | dược cục | hiệu thuốc
우체국 | bưu đệ cục | bưu điện
호텔 |  | khách sạn
사무실 | sự vụ thất | văn phòng
경찰서 | cảnh sát thự | đồn cảnh sát
미용실 | mỹ dung thất | tiệm làm tóc
명동 | Minh Động | phố Myeongdong (Seoul)
장소 | trường sở | địa điểm
# Trong trường học
교실 | giáo thất | lớp học
강의실 | giảng nghĩa thất | giảng đường
화장실 | hóa trang thất | nhà vệ sinh
휴게실 | hưu khế thất | phòng nghỉ
랩실 / 어학실 | ngữ học thất | phòng lab, phòng học ngoại ngữ
컴퓨터실 |  | phòng máy tính
동아리방 |  | phòng câu lạc bộ
세미나실 |  | phòng hội thảo
체육관 | thể dục quán | nhà thi đấu thể thao
운동장 | vận động trường | sân vận động
강당 | giảng đường | hội trường
학생 식당 |  | nhà ăn sinh viên
도서관 | đồ thư quán | thư viện
학교 시설 | thi thiết | cơ sở vật chất của trường
# Đồ vật
책상 | sách sàng | bàn học
칠판 | tất bản | cái bảng
창문 | song môn | cửa sổ
컴퓨터 |  | máy vi tính
공책 | không sách | quyển vở
사전 | từ điển | từ điển
지우개 |  | cục tẩy
펜 |  | bút
필통 | bút đồng | hộp bút
텔레비전 |  | tivi
휴대전화 | huề đới điện thoại | điện thoại di động
물건 | vật kiện | đồ vật
# Từ chỉ định, từ để hỏi và từ khác
이것 |  | cái này
그것 |  | cái đó
저것 |  | cái kia
무엇 |  | cái gì
어디 |  | đâu, ở đâu
있다 |  | có; ở
아니다 |  | không phải là
많이 |  | nhiều
= 3 | 일상생활 | Sinh hoạt hằng ngày
# Động từ (동사)
오다 |  | đến, tới
먹다 |  | ăn
마시다 |  | uống
듣다 |  | nghe
보다 |  | xem, nhìn
만나다 |  | gặp
쉬다 |  | nghỉ ngơi
하다 |  | làm
살다 |  | sống
이야기하다 |  | nói chuyện
일하다 |  | làm việc
공부하다 | công phu | học
운동하다 | vận động | tập thể thao
좋아하다 |  | thích
식사하다 | thực sự | dùng bữa
전화하다 | điện thoại | gọi điện thoại
산책하다 | tản sách | đi dạo
쇼핑하다 |  | mua sắm
여행하다 | lữ hành | đi du lịch
가다 |  | đi
# Tính từ (형용사)
크다 |  | to, lớn
작다 |  | nhỏ
적다 |  | ít
좋다 |  | tốt
나쁘다 |  | xấu, tệ
재미있다 |  | hay, thú vị
재미없다 |  | không hay, chán
# Danh từ
녹차 | lục trà | trà xanh
아이스크림 |  | kem
영화 | ánh họa | phim
신문 | tân văn | báo
운동 | vận động | thể thao
축구 | xúc cầu | bóng đá
여행 | lữ hành | chuyến du lịch
공원 | công viên | công viên
카페 |  | quán cà phê
시내 | thị nội | trung tâm thành phố
헬스클럽 |  | phòng tập gym
빌딩 |  | tòa nhà cao tầng
# Từ để hỏi và từ khác
누구 |  | ai
언제 |  | khi nào
지금 | chỉ kim | bây giờ
오늘 |  | hôm nay
아주 |  | rất
자주 |  | thường xuyên
그리고 |  | và, rồi, ngoài ra
의문대명사 |  | đại từ nghi vấn
# Từ bổ sung
술집 |  | quán rượu
매일 | mỗi nhật | mỗi ngày
다음 |  | tiếp theo, sau
메모 |  | ghi chú
번호 | phiên hiệu | số
자다 |  | ngủ
사다 |  | mua
놀다 |  | chơi
음식 | ẩm thực | món ăn
= 4 | 날짜와 요일 | Ngày và thứ
# Thứ trong tuần
월요일 | nguyệt diệu nhật | thứ Hai
화요일 | hỏa diệu nhật | thứ Ba
수요일 | thủy diệu nhật | thứ Tư
목요일 | mộc diệu nhật | thứ Năm
금요일 | kim diệu nhật | thứ Sáu
토요일 | thổ diệu nhật | thứ Bảy
일요일 | nhật diệu nhật | Chủ nhật
요일 | diệu nhật | thứ (trong tuần)
# Thời gian
년 | niên | năm
월 | nguyệt | tháng
일 | nhật | ngày; 1
날짜 |  | ngày tháng
그저께 |  | hôm kia
어제 |  | hôm qua
내일 | lai nhật | ngày mai
모레 |  | ngày kia
작년 = 지난해 | tạc niên | năm ngoái
올해 = 금년 | kim niên | năm nay
내년 = 다음 해 | lai niên | năm sau
지난달 |  | tháng trước
이번 달 |  | tháng này
다음 달 |  | tháng sau
지난주 |  | tuần trước
이번 주 |  | tuần này
다음 주 |  | tuần sau
평일 = 주 중 | bình nhật | ngày thường
주말 | chu mạt | cuối tuần
날마다 |  | hằng ngày
# Số Hán Hàn
영 / 공 |  | số 0
이 |  | 2
삼 |  | 3
사 |  | 4
오 |  | 5
육 |  | 6
칠 |  | 7
팔 |  | 8
구 |  | 9
십 |  | 10
백 |  | 100
천 |  | 1,000
만 |  | 10,000
# Từ để hỏi, đơn vị và từ khác
몇 |  | mấy, bao nhiêu
며칠 |  | ngày mấy; mấy ngày
무슨 |  | gì, nào
번 | phiên | số (thứ tự)
전화번호 | điện thoại phiên hiệu | số điện thoại
층 | tầng | tầng
호 | hiệu | số phòng
그럼 |  | vậy thì
# Sự kiện, hoạt động
생일 | sinh nhật | sinh nhật
파티 |  | tiệc
생일 파티 |  | tiệc sinh nhật
선물 | thiện vật | quà
시험 | thí nghiệm | kỳ thi, bài thi
숙제 | túc đề | bài tập về nhà
수업 | thụ nghiệp | giờ học
휴가 | hưu hạ | kỳ nghỉ (người đi làm)
방학 | phóng học | kỳ nghỉ (học sinh)
설날 |  | Tết (âm lịch)
한글날 |  | ngày Hangeul (9/10)
명절 | danh tiết | ngày lễ tết truyền thống
크리스마스 |  | Giáng sinh
등산 | đăng sơn | leo núi
수영 | thủy vịnh | bơi
아르바이트 |  | việc làm thêm
계획 | kế hoạch | kế hoạch
계획표 | kế hoạch biểu | bảng kế hoạch
안내 | án nội | hướng dẫn, thông tin
강사 | giảng sư | giảng viên
커피숍 |  | quán cà phê
# Động từ, tính từ
시험을 보다 |  | thi
배우다 |  | học
가르치다 |  | dạy
구경하다 |  | ngắm, tham quan
도착하다 | đáo trước | đến nơi
보내다 |  | gửi; trải qua (thời gian)
파티를 하다 |  | mở tiệc
회의하다 |  | họp
등산하다 |  | leo núi
수영하다 |  | bơi
졸업하다 | tốt nghiệp | tốt nghiệp
아름답다 |  | đẹp
# Từ bổ sung
광장 | quảng trường | quảng trường
축제 | chúc tế | lễ hội
국립 | quốc lập | quốc lập
전통 | truyền thống | truyền thống
교과서 | giáo khoa thư | sách giáo khoa
건물 | kiến vật | tòa nhà
돌아오다 |  | trở về
모두 |  | tất cả
함께 |  | cùng nhau
= 5 | 하루 일과 | Một ngày của tôi
# Thời gian
오전 | ngọ tiền | buổi sáng (trước 12 giờ trưa)
오후 | ngọ hậu | buổi chiều (sau 12 giờ trưa)
새벽 |  | rạng sáng
아침 |  | buổi sáng; bữa sáng
점심 | điểm tâm | buổi trưa; bữa trưa
저녁 |  | buổi tối; bữa tối
시 | thời | giờ
분 | phân | phút
초 | miểu | giây
반 | bán | rưỡi
하루 |  | một ngày
일과 | nhật khóa | việc hằng ngày
보통 | phổ thông | thường thường
쯤 |  | khoảng
후 | hậu | sau
같이 |  | cùng nhau
# Động từ sinh hoạt
일어나다 |  | thức dậy
닦다 |  | lau, chải (이를 닦다 – đánh răng)
세수하다 | tẩy thủ | rửa mặt
목욕하다 | mộc dục | tắm
청소하다 | thanh tảo | dọn dẹp
숙제하다 | túc đề | làm bài tập
다니다 |  | đi (học, làm) đều đặn
출근하다 | xuất cần | đi làm
퇴근하다 | thoái cần | tan làm
시작하다 | thủy tác | bắt đầu
끝나다 |  | kết thúc
출발하다 | xuất phát | xuất phát
운전하다 | vận chuyển | lái xe
걷다 |  | đi bộ
인터넷을 하다 |  | lên mạng
잠을 자다 |  | ngủ (잠 – giấc ngủ)
빌리다 |  | mượn
타다 |  | đi (xe), lên (xe)
받다 |  | nhận
# Số thuần Hàn
하나 |  | 1
둘 |  | 2
셋 |  | 3
넷 |  | 4
다섯 |  | 5
여섯 |  | 6
일곱 |  | 7
여덟 |  | 8
아홉 |  | 9
열 |  | 10
스물 |  | 20
서른 |  | 30
마흔 |  | 40
쉰 |  | 50
예순 |  | 60
일흔 |  | 70
여든 |  | 80
아흔 |  | 90
# Từ khác
명 | danh | người (đơn vị đếm)
살 |  | tuổi
개 | cá | cái, chiếc
남자 | nam tử | đàn ông, con trai
여자 | nữ tử | phụ nữ, con gái
부모님 | phụ mẫu | bố mẹ
동생 | đồng sinh | em
공항 | không cảng | sân bay
고향 | cố hương | quê hương
노래방 |  | phòng karaoke
영어 | Anh ngữ | tiếng Anh
겨울 |  | mùa đông
겨울방학 |  | kỳ nghỉ đông
약 | dược | thuốc
비행기 | phi hành cơ | máy bay
어느 |  | nào
안 |  | không (đứng trước động từ, tính từ)
뭘 |  | cái gì (= 무엇을, văn nói)
PC방 |  | quán net (phòng máy tính)
# Từ bổ sung
열심히 | nhiệt tâm – | chăm chỉ
일기 | nhật ký | nhật ký
농구 | lung cầu | bóng rổ
농구장 |  | sân bóng rổ
수영장 | thủy vịnh trường | bể bơi
일상생활 | nhật thường sinh hoạt | sinh hoạt hằng ngày
등교하다 | đăng hiệu | đến trường
연습하다 | luyện tập | luyện tập
인터넷 |  | internet
꿈 |  | giấc mơ; ước mơ
같다 |  | giống
맞다 |  | đúng
= 6 | 주말 | Cuối tuần
# Hoạt động cuối tuần
외식하다 | ngoại thực | đi ăn ngoài
소풍 가다 | tiêu phong | đi dã ngoại
낚시하다 |  | câu cá
치다 |  | chơi (môn dùng tay, vợt)
테니스를 치다 |  | chơi tennis
골프를 치다 |  | chơi golf
배구 | bài cầu | bóng chuyền
요리하다 | liệu lý | nấu ăn
빨래하다 |  | giặt quần áo
춤을 추다 |  | nhảy, múa
만들다 |  | làm, làm ra
다녀오다 |  | đi rồi về
산책 | tản sách | việc đi dạo
# Danh từ
동물 | động vật | động vật
고양이 |  | con mèo
불고기 |  | thịt bò nướng bulgogi
갈비 |  | sườn nướng
김밥 |  | cơm cuộn
라면 |  | mì gói
비빔밥 |  | cơm trộn
영화관 | ánh họa quán | rạp chiếu phim
액션 영화 |  | phim hành động
공포 영화 | khủng bố | phim kinh dị
드라마 |  | phim truyền hình
가수 | ca thủ | ca sĩ
# Từ khác
피곤하다 | bì khốn | mệt
높다 |  | cao
싸다 |  | rẻ
싫어하다 |  | ghét, không thích
어떤 |  | như thế nào, loại nào
일찍 |  | sớm
아까 |  | lúc nãy
지난 주말 |  | cuối tuần trước
그래서 |  | vì vậy, nên
우리 |  | chúng ta, chúng tôi
-들 |  | các, những (số nhiều)
그래요? |  | vậy à?; 그래요. – vâng, được
# Từ bổ sung
그제 |  | hôm kia (= 그저께)
어젯밤 |  | tối qua
활동 | hoạt động | hoạt động
냄새 |  | mùi
생각 |  | suy nghĩ
구하다 | cầu | tìm, kiếm
역시 | diệc thị | quả nhiên
저도 · 저도요 |  | tôi cũng (vậy)
= 7 | 물건 사기 | Mua đồ
# Hàng hóa
채소 | thái sơ | rau
귤 | quất | quả quýt
망고 |  | quả xoài
음료수 | ẩm liệu thủy | đồ uống
신발 |  | giày dép
운동화 | vận động ngoa | giày thể thao
양말 | dương miệt | tất
티셔츠 |  | áo phông
소설책 | tiểu thuyết sách | sách tiểu thuyết
종이 |  | giấy
자동차 | tự động xa | ô tô
신다 |  | đi, mang (giày, tất)
# Đơn vị đếm
마리 |  | con (động vật)
잔 | trản | cốc, chén
병 | bình | chai, lọ
권 | quyển | quyển
장 | trương | tờ, tấm
대 | đài | chiếc (xe, máy móc)
켤레 |  | đôi (giày, tất)
벌 |  | bộ (quần áo)
# Mua bán
손님 |  | khách hàng
주인 | chủ nhân | chủ (cửa hàng)
아주머니 |  | cô, bác (gọi phụ nữ lớn tuổi)
가격 | giá cách | giá cả
원 |  | won (tiền Hàn)
동 |  | đồng (tiền Việt)
얼마 |  | bao nhiêu (tiền)
찾다 |  | tìm
팔다 |  | bán
주다 |  | cho, đưa
더 |  | thêm, hơn
하나 더 |  | thêm một cái
다른 |  | khác
세일 |  | giảm giá
디자인 |  | kiểu dáng, thiết kế
마트 |  | siêu thị
문구점 | văn cụ điếm | cửa hàng văn phòng phẩm
전자상가 | điện tử thương nhai | khu bán đồ điện tử
# Tính từ và từ khác
기쁘다 |  | vui mừng
아프다 |  | đau, ốm
배가 고프다 |  | đói bụng
슬프다 |  | buồn
길다 |  | dài
맛있다 |  | ngon
맛없다 |  | không ngon
끄다 |  | tắt
너무 |  | quá
하지만 |  | nhưng
# Từ bổ sung
울다 |  | khóc
색깔 |  | màu sắc
기분 | khí phân | tâm trạng
냉장고 | lãnh tàng khố | tủ lạnh
노트북 |  | máy tính xách tay
유명하다 | hữu danh | nổi tiếng
잠시 | tạm thời | một lát
빨리 |  | nhanh
야구공 |  | quả bóng chày
축구공 |  | quả bóng đá
아직 |  | vẫn, vẫn chưa
= 8 | 음식 | Món ăn
# Món ăn
김치찌개 |  | canh kim chi
된장찌개 |  | canh tương đậu
삼계탕 | sâm kê thang | gà hầm sâm
갈비탕 |  | canh sườn
냉면 | lãnh miến | mì lạnh
국수 |  | mì sợi
쌀국수 |  | phở, bún (mì gạo)
국 |  | canh
볶음밥 |  | cơm rang
떡볶이 |  | bánh gạo xào cay
삼겹살 |  | thịt ba chỉ nướng
반찬 | phạn soạn | món ăn kèm
닭고기 |  | thịt gà
햄버거 |  | bánh hamburger
케이크 |  | bánh ngọt, bánh kem
# Đồ uống, gia vị
인삼차 | nhân sâm trà | trà sâm
콜라 |  | cô-ca
설탕 | tuyết đường | đường
소금 |  | muối
고추 |  | ớt
레몬 |  | quả chanh
넣다 |  | cho vào
# Vị
맛 |  | vị
달다 |  | ngọt
시다 |  | chua
맵다 |  | cay
싱겁다 |  | nhạt
매운 음식 |  | món cay
# Ở nhà hàng
테이블 |  | cái bàn (nhà hàng)
숟가락 |  | cái thìa
젓가락 |  | đôi đũa
종업원 | tòng nghiệp viên | nhân viên phục vụ
영수증 | lĩnh thu chứng | hóa đơn (sau khi trả tiền)
계산서 | kế toán thư | hóa đơn tính tiền
계산대 |  | quầy thu ngân
금연석 | cấm yên tịch | chỗ cấm hút thuốc
흡연석 | hấp yên tịch | chỗ hút thuốc
주문하다 | chú văn | gọi món
시키다 |  | gọi (món)
계산하다 | kế toán | thanh toán, tính tiền
기다리다 |  | đợi, chờ
그릇 |  | bát (đơn vị đếm)
인분 | nhân phần | suất, phần ăn
여기요! |  | Ở đây ơi! (gọi nhân viên)
잠깐만 |  | một lát, chờ chút
좀 |  | một chút; xin (làm ơn)
드시다 |  | dùng (kính ngữ của 먹다, 마시다)
맛있게 |  | ngon (맛있게 드세요 – chúc ngon miệng)
# Từ khác
남편 | nam tiện | chồng
아내 |  | vợ
항상 | hằng thường | luôn luôn
조금 |  | một chút
정말 |  | thật, thật sự
특히 | đặc – | đặc biệt là
여러 가지 |  | nhiều loại
그렇지만 |  | tuy nhiên
# Từ bổ sung
분짜 |  | bún chả
퍼 |  | phở
음료 | ẩm liệu | đồ uống
비비다 |  | trộn
= 9 | 집 | Nhà ở
# Vị trí, phương hướng
아래 (= 밑) |  | dưới
뒤 |  | sau
안 |  | trong
사이 |  | giữa (hai vật)
왼쪽 |  | bên trái
오른쪽 |  | bên phải
쪽 |  | phía, bên
양쪽 | lưỡng – | hai bên
건너편 |  | phía bên kia (đường)
맞은편 |  | phía đối diện
똑바로 |  | thẳng
쭉 |  | thẳng một mạch
동 | đông | phía đông
서 | tây | phía tây
남 | nam | phía nam
북 | bắc | phía bắc
# Nhà và phòng
주택 | trú trạch | nhà ở
단독주택 |  | nhà riêng (một hộ)
아파트 |  | chung cư
오피스텔 |  | căn hộ văn phòng (officetel)
기숙사 | ký túc xá | ký túc xá
하숙집 | hạ túc – | nhà trọ (có nấu ăn)
하숙비 |  | tiền nhà trọ
자취 집 |  | nhà thuê ở riêng (tự nấu ăn)
안방 |  | phòng ngủ chính
침실 | tẩm thất | phòng ngủ
공부방 |  | phòng học
거실 | cư thất | phòng khách
현관 | huyền quan | lối vào, sảnh
베란다 |  | ban công
세탁실 | tẩy trạc thất | phòng giặt
정원 | đình viên | vườn
지하 | địa hạ | tầng hầm
엘리베이터 |  | thang máy
동 · 호 |  | tòa · số phòng (chung cư)
# Đồ đạc trong nhà
침대 | tẩm đài | giường
책장 |  | giá sách
옷장 |  | tủ quần áo
탁자 | trác tử | bàn nhỏ
식탁 | thực trác | bàn ăn
화장대 | hóa trang đài | bàn trang điểm
세탁기 | tẩy trạc cơ | máy giặt
신발장 |  | tủ giày
거울 |  | gương
상자 | tương tử | hộp
# Địa điểm
세탁소 | tẩy trạc sở | tiệm giặt là
박물관 | bác vật quán | bảo tàng
슈퍼마켓 |  | siêu thị
지하철역 |  | ga tàu điện ngầm
역 | dịch | ga
버스 정류장 |  | bến xe buýt
빵집 |  | tiệm bánh mì
꽃집 |  | cửa hàng hoa
시청 | thị sảnh | tòa thị chính
근처 | cận xứ | gần, lân cận
# Động từ, tính từ, từ khác
들어가다 |  | đi vào
나가다 |  | đi ra
나오다 |  | đi ra (về phía người nói)
올라가다 |  | đi lên
내려가다 |  | đi xuống
내리다 |  | xuống (xe)
사진을 찍다 |  | chụp ảnh
초대하다 | chiêu đãi | mời
사용하다 | sử dụng | sử dụng
지내다 |  | sống, trải qua
가깝다 |  | gần
멀다 |  | xa
좁다 |  | hẹp
깨끗하다 |  | sạch sẽ
조용하다 |  | yên tĩnh
편하다 | tiện | thoải mái
불편하다 | bất tiện | bất tiện
편리하다 | tiện lợi | tiện lợi
복잡하다 | phức tạp | phức tạp, đông đúc
친절하다 | thân thiết | tử tế, niềm nở
혼자 |  | một mình
약속 | ước thúc | cuộc hẹn
그런데 |  | nhưng, mà này (chuyển ý)
# Từ bổ sung
자취하다 |  | ở riêng, tự nấu ăn
바로 |  | ngay
가운데 |  | chính giữa
방향 | phương hướng | phương hướng
도시 | đô thị | thành phố
시골 |  | nông thôn
얼굴 |  | khuôn mặt
별로 |  | (không) … lắm
주차장 | trú xa trường | bãi đỗ xe
돌다 |  | rẽ, quay
뒤쪽 |  | phía sau
위치 | vị trí | vị trí
= 10 | 가족 | Gia đình
# Gia đình
가족 | gia tộc | gia đình
대가족 | đại gia tộc | đại gia đình
할아버지 |  | ông (nội)
할머니 |  | bà (nội)
외할아버지 | ngoại – | ông ngoại
외할머니 | ngoại – | bà ngoại
형 |  | anh (em trai gọi)
언니 |  | chị (em gái gọi)
남동생 | nam đồng sinh | em trai
여동생 | nữ đồng sinh | em gái
아들 |  | con trai
딸 |  | con gái
외아들 |  | con trai một
외동딸 |  | con gái một
큰아버지 |  | bác (anh của bố)
큰어머니 |  | bác gái (vợ của bác)
삼촌 | tam thốn | chú (em trai của bố, chưa vợ)
고모 | cô mẫu | cô (chị, em gái của bố)
고모부 | cô mẫu phu | chú (chồng của cô)
이모 | di mẫu | dì (chị, em gái của mẹ)
사촌 | tứ thốn | anh chị em họ
친척 | thân thích | họ hàng
나 |  | tôi (thân mật)
결혼하다 | kết hôn | kết hôn
결혼식 | kết hôn thức | lễ cưới
# Nghề nghiệp
교수 | giáo thụ | giáo sư
연구원 | nghiên cứu viên | nhà nghiên cứu
군인 | quân nhân | quân nhân, bộ đội
사업가 | sự nghiệp gia | doanh nhân
변호사 | biện hộ sĩ | luật sư
경찰관 | cảnh sát quan | cảnh sát
통역사 | thông dịch sĩ | thông dịch viên
농부 | nông phu | nông dân
소설가 | tiểu thuyết gia | nhà văn
사장 | xã trưởng | giám đốc
유치원 | ấu trĩ viên | trường mẫu giáo
유치원생 |  | trẻ mẫu giáo
초등학생 | sơ đẳng học sinh | học sinh tiểu học
고등학교 | cao đẳng học hiệu | trường cấp 3
고등학생 |  | học sinh cấp 3
무역 회사 | mậu dịch hội xã | công ty thương mại
법원 | pháp viện | tòa án
사업을 하다 |  | kinh doanh
장사를 하다 |  | buôn bán
출장을 가다 | xuất trương | đi công tác
농사를 짓다 | nông sự | làm nông
근무하다 | cần vụ | làm việc (tại)
전공 | chuyên công | chuyên ngành
전공하다 |  | học chuyên ngành
되다 |  | trở thành
# Kính ngữ
계시다 |  | ở (kính ngữ của 있다 "ở")
있으시다 |  | có (kính ngữ của 있다 "có")
주무시다 |  | ngủ (kính ngữ của 자다)
잡수시다 |  | ăn (kính ngữ của 먹다)
말씀하시다 |  | nói (kính ngữ của 말하다)
돌아가시다 |  | qua đời (kính ngữ của 죽다)
성함 | tính hàm | họ tên (kính ngữ của 이름)
연세 | niên tuế | tuổi (kính ngữ của 나이)
생신 | sinh thần | sinh nhật (kính ngữ của 생일)
진지 |  | bữa cơm (kính ngữ của 밥)
말씀 |  | lời nói (kính ngữ của 말)
댁 | trạch | nhà (kính ngữ của 집)
분 |  | vị, người (kính ngữ của 사람)
아버님 · 어머님 |  | bố · mẹ (kính ngữ, nói về bố mẹ người khác)
# Từ khác
나이 |  | tuổi
말하다 |  | nói
죽다 |  | chết
강아지 |  | chó con
감기 | cảm khí | cảm cúm
낫다 |  | khỏi (bệnh)
짓다 |  | xây (nhà), nấu (cơm)
벗다 |  | cởi
중국어 | Trung Quốc ngữ | tiếng Trung
나중에 |  | sau này, lát nữa
세 | tuế | tuổi (dùng với số Hán Hàn)
# Từ bổ sung
작은아버지 |  | chú (em trai của bố, đã có vợ)
작은어머니 |  | thím
외삼촌 | ngoại tam thốn | cậu
외숙모 | ngoại thúc mẫu | mợ
막내 |  | con út
호칭 | hô xưng | cách xưng hô
구성원 | cấu thành viên | thành viên
택시 기사 |  | tài xế taxi
기타 | kỳ tha | khác
= 11 | 날씨 | Thời tiết
# Mùa và nhiệt độ
날씨 |  | thời tiết
계절 | quý tiết | mùa
봄 |  | mùa xuân
여름 |  | mùa hè
가을 |  | mùa thu
따뜻하다 |  | ấm áp
시원하다 |  | mát mẻ
쌀쌀하다 |  | se lạnh
덥다 |  | nóng
춥다 |  | lạnh
# Hiện tượng thời tiết
비 |  | mưa
비가 오다 / 내리다 |  | mưa
눈이 오다 |  | tuyết rơi
그치다 |  | tạnh, ngừng
흐리다 |  | âm u, nhiều mây
바람이 불다 |  | gió thổi
하늘 |  | bầu trời
구름 |  | mây
구름이 끼다 |  | có mây
기온 | khí ôn | nhiệt độ
도 | độ | độ
영상 | linh thượng | trên 0 độ
영하 | linh hạ | dưới 0 độ
일기 예보 | nhật khí dự báo | dự báo thời tiết
# Quần áo, đồ dùng
우산 | vũ tán | ô, dù
코트 |  | áo khoác dài
장갑 | chưởng hạp | găng tay
목도리 |  | khăn quàng cổ
반팔 |  | áo cộc tay
긴팔 |  | áo dài tay
반바지 |  | quần soóc
부츠 |  | giày bốt
넥타이 |  | cà vạt
# Động từ đi kèm quần áo, đồ dùng
입다 |  | mặc (áo, quần, váy)
끼다 |  | đeo (găng tay)
하다 |  | quàng (khăn)
차다 |  | đeo (đồng hồ)
들다 |  | cầm, xách
메다 |  | đeo (trên vai, lưng)
매다 |  | thắt (cà vạt)
# Từ khác
요즘 |  | dạo này
아마 |  | có lẽ
그때 |  | lúc đó
단풍 | đan phong | lá đỏ mùa thu
필요하다 | tất yếu | cần
준비하다 | chuẩn bị | chuẩn bị
돕다 |  | giúp đỡ
고맙다 |  | cảm ơn, biết ơn
씻다 |  | rửa
제일 | đệ nhất | nhất
샤워하다 |  | tắm vòi sen
설악산 | Tuyết Nhạc sơn | núi Seorak
가장 |  | nhất
곱다 |  | đẹp, mịn
시끄럽다 |  | ồn ào
하얀 눈 |  | tuyết trắng
호수 | hồ thủy | hồ
# Từ bổ sung
스키장 |  | khu trượt tuyết
추억 | truy ức | kỷ niệm
답장 | đáp trạng | thư trả lời
태양 | thái dương | mặt trời
멋있다 |  | đẹp, ngầu
빨간색 |  | màu đỏ
노란색 |  | màu vàng
해수욕장 | hải thủy dục trường | bãi tắm biển
어울리다 |  | hợp
물고기 |  | con cá
여행지 | lữ hành địa | nơi du lịch
부탁하다 | phó thác | nhờ
오래간만 |  | lâu lắm rồi
사계절 | tứ quý tiết | bốn mùa
비슷하다 |  | giống, tương tự
스노보드 |  | trượt ván tuyết
도와주다 |  | giúp đỡ
눈싸움 |  | ném tuyết
졸리다 |  | buồn ngủ
안내원 | an nội viên | nhân viên hướng dẫn
# Động từ đi kèm quần áo, đồ dùng
신다 |  | đi, mang (đồ ở chân)
쓰다 |  | đội, đeo, che (đồ trên đầu, mặt; ô)
벗다 |  | cởi, bỏ ra
= 12 | 전화 | Điện thoại
# Điện thoại
집 전화 |  | điện thoại nhà
공중전화 | công chúng điện thoại | điện thoại công cộng
휴대폰 |  | điện thoại di động (= 휴대전화)
인터넷 전화 |  | điện thoại internet
국내 전화 | quốc nội điện thoại | điện thoại trong nước
국제전화 | quốc tế điện thoại | điện thoại quốc tế
국가 번호 | quốc gia phiên hiệu | mã quốc gia
지역 번호 | địa vực phiên hiệu | mã vùng
연락처 | liên lạc xứ | thông tin liên lạc
전화 요금 | điện thoại liệu kim | cước điện thoại
전화 카드 |  | thẻ điện thoại
전화 통화 | điện thoại thông thoại | cuộc gọi
수신자 부담 | thu tín giả phụ đảm | người nhận trả tiền
문자메시지 | văn tự – | tin nhắn
소리 |  | âm thanh, tiếng
# Cách nói về điện thoại
전화를 걸다 / 하다 |  | gọi điện
전화가 오다 |  | có điện thoại đến
전화를 받다 |  | nghe máy
전화를 바꾸다 |  | chuyển máy (cho người khác)
전화를 끊다 |  | cúp máy
통화 중이다 |  | máy bận, đang gọi
문자메시지를 보내다 / 받다 |  | gửi / nhận tin nhắn
답장을 보내다 / 받다 |  | gửi / nhận tin trả lời
잘못 걸다 |  | gọi nhầm
# Động từ, tính từ
외출하다 | ngoại xuất | ra ngoài
들어오다 |  | đi vào, trở về (nhà, văn phòng)
남기다 |  | để lại
전하다 | truyền | chuyển (lời)
연락하다 | liên lạc | liên lạc
정하다 | định | quyết định, chọn (giờ, chỗ)
깨우다 |  | đánh thức
내다 |  | nộp, trả (tiền)
드리다 |  | biếu, đưa (kính ngữ của 주다)
말씀 드리다 |  | thưa, nói (với người trên)
알다 |  | biết
이용하다 | lợi dụng | sử dụng
힘들다 |  | vất vả, mệt
즐겁다 |  | vui
늦다 |  | muộn, trễ
무겁다 |  | nặng
가볍다 |  | nhẹ
# Động từ, tính từ có 르
모르다 |  | không biết
부르다 |  | gọi; hát
빠르다 |  | nhanh
다르다 |  | khác
고르다 |  | chọn
# Nơi chốn, người, từ khác
여행사 | lữ hành xã | công ty du lịch
대사관 | đại sứ quán | đại sứ quán
미술관 | mỹ thuật quán | bảo tàng mỹ thuật
지하철 | địa hạ thiết | tàu điện ngầm
사장님 |  | giám đốc (gọi lịch sự)
그분 |  | vị ấy (kính ngữ)
직원 | chức viên | nhân viên
짐 |  | hành lý, đồ đạc
역사 | lịch sử | lịch sử
표 | phiếu | vé
용돈 |  | tiền tiêu vặt
내용 | nội dung | nội dung
잘못 |  | nhầm, sai
늦게 |  | muộn
얼마나 |  | bao lâu, bao nhiêu
주로 | chủ – | chủ yếu
언제나 |  | lúc nào cũng
앞으로 |  | từ nay về sau
여보세요 |  | a lô
실례지만 | thất lễ | xin lỗi, cho hỏi
하루 종일 |  | cả ngày
# Từ bổ sung
일주일 | nhất chu nhật | một tuần
외국 | ngoại quốc | nước ngoài
알람 |  | chuông báo thức
게임 |  | trò chơi (game)
집안일 |  | việc nhà
학교생활 |  | cuộc sống ở trường
N에 대해(서) |  | về N
눈을 뜨다 |  | mở mắt
따르릉 |  | reng reng
이사 | di tỉ | chuyển nhà
치료 | trị liệu | điều trị
영어과 |  | khoa tiếng Anh
= 13 | 생일 | Sinh nhật
# Sinh nhật, tiệc
잔치 |  | bữa tiệc, cỗ
축하하다 | chúc hạ | chúc mừng
축하 노래 |  | bài hát chúc mừng
생일 카드 |  | thiệp sinh nhật
초대 | chiêu đãi | lời mời
초대장 | chiêu đãi trạng | thiệp mời
미역국 |  | canh rong biển
촛불 |  | ngọn nến
불다 |  | thổi
태어나다 |  | được sinh ra
돌 |  | thôi nôi (sinh nhật 1 tuổi)
환갑 | hoàn giáp | sinh nhật 60 tuổi
첫 |  | đầu tiên
번째 |  | thứ … (thứ tự)
뷔페 |  | tiệc buffet
한복 | Hàn phục | áo Hanbok
# Quà tặng
화장품 | hóa trang phẩm | mỹ phẩm
향수 | hương thủy | nước hoa
손수건 |  | khăn tay
귀걸이 |  | hoa tai, khuyên tai
목걸이 |  | dây chuyền
반지 |  | nhẫn
금반지 | kim bán chỉ | nhẫn vàng
꽃다발 |  | bó hoa
장미 | tường vi | hoa hồng
송이 |  | bông, đóa (đếm hoa)
인형 | nhân hình | búp bê, thú bông
포장하다 | bao trang | gói (quà)
# Động từ, tính từ, phó từ
선물하다 |  | tặng quà
마음에 들다 |  | vừa ý, thích
웃다 |  | cười
행복하다 | hạnh phúc | hạnh phúc
귀엽다 |  | dễ thương
화장하다 | hóa trang | trang điểm
닫다 |  | đóng
열다 |  | mở
가지고 오다 |  | mang đến
길이 막히다 |  | tắc đường
꼭 |  | nhất định
먼저 |  | trước, trước tiên
# Từ khác
엄마 |  | mẹ (thân mật)
조카 |  | cháu (con của anh chị em)
생활 | sinh hoạt | cuộc sống
레스토랑 |  | nhà hàng (kiểu Âu)
한식당 | Hàn thực đường | nhà hàng Hàn Quốc
스파게티 |  | mì Ý
이탈리아 |  | nước Ý
잡채 |  | miến trộn
길 |  | đường
목 |  | cổ, họng
참 |  | à (chợt nhớ ra); thật
# Từ bổ sung
마음 |  | tấm lòng, lòng
오래오래 |  | mãi mãi, lâu dài
인사하다 |  | chào hỏi
부치다 |  | gửi (bưu điện)
특별하다 | đặc biệt | đặc biệt
벌써 |  | đã … rồi
깜짝 놀라다 |  | giật mình, ngạc nhiên
돌잔치 |  | tiệc thôi nôi
= 14 | 취미 | Sở thích
# Thể thao
탁구 | trác cầu | bóng bàn
배드민턴 |  | cầu lông
태권도 | thái quyền đạo | taekwondo
요가 |  | yoga
마라톤 |  | chạy marathon
스케이트 |  | trượt băng
볼링 |  | bowling
조깅 |  | chạy bộ
족구 | túc cầu | bóng chuyền chân
경기 | cạnh kỹ | trận đấu
경기장 |  | sân thi đấu, sân vận động
건강 | kiện khang | sức khỏe
# Sở thích
취미 | thú vị | sở thích
특기 | đặc kỹ | sở trường
독서 | độc thư | đọc sách
그림 |  | tranh
그리다 |  | vẽ
감상 | giám thưởng | thưởng thức
수집 | thu tập | sưu tầm
모으다 |  | gom, sưu tầm
만화책 | mạn họa sách | truyện tranh
가요 | ca dao | nhạc phổ thông
가곡 | ca khúc | ca khúc trữ tình
경치 | cảnh trí | phong cảnh
해외여행 | hải ngoại lữ hành | du lịch nước ngoài
채팅하다 |  | chat, trò chuyện trên mạng
디지털카메라 |  | máy ảnh kỹ thuật số
사진기 | tả chân cơ | máy ảnh
# Tần suất, khả năng
빈도 | tần độ | tần suất
가끔 |  | thỉnh thoảng
거의 안 |  | hầu như không
전혀 | toàn – | hoàn toàn (không)
아침마다 |  | mỗi sáng
정도 | trình độ | khoảng, mức
능력 | năng lực | khả năng
잘하다 |  | giỏi, làm tốt
못하다 |  | kém, làm không giỏi
조금 하다 |  | biết một chút
보통이다 | phổ thông | bình thường
# Học tập
외국어 | ngoại quốc ngữ | ngoại ngữ
일본어 | Nhật Bản ngữ | tiếng Nhật
한글 |  | chữ Hàn
단어 | đơn ngữ | từ
학기 | học kỳ | học kỳ
문화 | văn hóa | văn hóa
자막 | tự mạc | phụ đề
기초 | cơ sở | cơ bản, cơ sở
# Động từ, tính từ
어렵다 |  | khó
쉽다 |  | dễ
이해하다 | lý giải | hiểu
걱정하다 |  | lo lắng
통역하다 | thông dịch | phiên dịch
묻다 |  | hỏi
물어보다 |  | hỏi (thử)
믿다 |  | tin
얻다 |  | có được, nhận được
가져오다 |  | mang đến (= 가지고 오다)
가져가다 |  | mang đi
# Từ khác
뉴스 |  | tin tức
준비물 | chuẩn bị vật | đồ cần chuẩn bị
도시락 |  | cơm hộp
유럽 |  | châu Âu
오토바이 |  | xe máy
모범택시 | mô phạm – | taxi cao cấp
전 | tiền | trước (1년 전)
때 |  | khi, lúc
지금까지 |  | đến bây giờ
# Từ bổ sung
대여점 | thải dữ điếm | tiệm cho thuê
틀리다 |  | sai
입맛 |  | khẩu vị
자연 | tự nhiên | thiên nhiên
잘되다 |  | tốt, suôn sẻ (잘됐어요!)
소개하다 | thiệu giới | giới thiệu
정상 | đỉnh thượng | đỉnh núi
= 15 | 교통 | Giao thông
# Phương tiện giao thông
교통 | giao thông | giao thông
교통수단 | giao thông thủ đoạn | phương tiện giao thông
대중교통 | đại chúng giao thông | giao thông công cộng
자전거 | tự chuyển xa | xe đạp
시내버스 | thị nội – | xe buýt nội thành
마을버스 |  | xe buýt khu phố (tuyến ngắn)
고속버스 | cao tốc – | xe buýt cao tốc (đường dài)
리무진 버스 |  | xe buýt sân bay
개인택시 | cá nhân – | taxi cá nhân
택시 |  | taxi
세옴 |  | xe ôm
시클로 |  | xích lô
전차 | điện xa | tàu điện
KTX |  | tàu cao tốc Hàn Quốc
교통 카드 |  | thẻ giao thông
동안 |  | trong (khoảng thời gian)
# Trên đường, ở ga
버스 정거장 | đình xa trường | trạm xe buýt
버스 터미널 |  | bến xe khách
기차역 | khí xa dịch | ga tàu hỏa
서울역 |  | ga Seoul
매표소 | mại phiếu sở | quầy bán vé
지하철 노선도 | lộ tuyến đồ | sơ đồ tuyến tàu điện ngầm
호선 | hiệu tuyến | tuyến (tàu điện ngầm)
주유소 | chú du sở | trạm xăng
횡단보도 | hoành đoạn bộ đạo | vạch sang đường
육교 | lục kiều | cầu vượt
지하도 | địa hạ đạo | đường hầm đi bộ
신호등 | tín hiệu đăng | đèn giao thông
고속도로 | cao tốc đạo lộ | đường cao tốc
기름 |  | xăng, dầu
편의점 | tiện nghi điếm | cửa hàng tiện lợi
학생회관 | học sinh hội quán | nhà sinh viên
# Động từ, tính từ
갈아타다 |  | đổi (xe), chuyển tuyến
시간이 걸리다 |  | mất (thời gian)
교통사고가 나다 | giao thông sự cố | xảy ra tai nạn giao thông
건너다 |  | băng qua
뛰다 |  | chạy
세우다 |  | dừng, đỗ (xe)
지각하다 | trì khắc | đến muộn
모이다 |  | tập trung, tụ họp
다양하다 | đa dạng | đa dạng
노랗다 |  | vàng
빨갛다 |  | đỏ
파랗다 |  | xanh (da trời)
# Từ khác
어떻게 |  | như thế nào, bằng cách nào
걸어서 |  | đi bộ (bằng cách đi bộ)
간식 | gián thực | đồ ăn vặt
야경 | dạ cảnh | cảnh đêm
학원 | học viện | trung tâm, lớp học thêm
요리 학원 |  | lớp dạy nấu ăn
남산 |  | núi Namsan
쇼핑센터 |  | trung tâm mua sắm
종류 | chủng loại | loại
장점 | trường điểm | ưu điểm
단점 | đoản điểm | nhược điểm
승무원 | thừa vụ viên | tiếp viên
# Từ bổ sung
계단 | giai đoạn | cầu thang
유람선 | du lãm thuyền | du thuyền
도착지 | đáo trước địa | nơi đến
식료품 | thực liệu phẩm | thực phẩm
대문 | đại môn | cổng
밀다 |  | đẩy
놓다 |  | đặt, để
오랜만 |  | lâu rồi (= 오래간만)
타워 |  | tháp
`},
{id:"s2",name:"Sơ cấp 2",text:`
= 1 | 방문 | Thăm hỏi
# Quan hệ
선배 | tiên bối | tiền bối, người khóa trước
후배 | hậu bối | hậu bối, người khóa sau
동료 | đồng liêu | đồng nghiệp
상사 | thượng ty | cấp trên
어른 |  | người lớn tuổi, bề trên
남 |  | người khác
저희 |  | chúng tôi (khiêm tốn)
이쪽 |  | phía này; người này (khi giới thiệu)
학년 | học niên | năm học (lớp)
# Thăm hỏi, lễ nghi
방문하다 | phỏng vấn | đến thăm
초대를 받다 |  | được mời
소개를 받다 |  | được giới thiệu
명함 | danh hàm | danh thiếp
양복 | dương phục | com-lê
정장 | chính trang | trang phục công sở
예절 | lễ tiết | phép lịch sự, lễ nghi
악수하다 | ác thủ | bắt tay
두 손 |  | hai tay
그냥 |  | cứ thế, không có gì đặc biệt
편히 | tiện | thoải mái
실례하다 | thất lễ | làm phiền, thất lễ
# Từ khác
걱정 |  | sự lo lắng
조심하다 | thao tâm | cẩn thận
만지다 |  | sờ, chạm
소리를 내다 |  | phát ra tiếng
심심하다 |  | buồn chán
문제 | vấn đề | vấn đề
상담 | tương đàm | tư vấn
상담소 | tương đàm sở | phòng tư vấn
켜다 |  | bật (đèn, ti vi)
반갑다 |  | vui mừng (khi gặp)
# Đồ vật
여권 | lữ khoán | hộ chiếu
에어컨 |  | điều hòa
팝콘 |  | bỏng ngô
크림 |  | kem (sữa)
희다 |  | trắng
올림 |  | kính thư (viết cuối thư)
# Từ bổ sung
관계 | quan hệ | quan hệ
무늬 |  | hoa văn
수고하다 |  | vất vả
지우다 |  | xóa
소심하다 | tiểu tâm | rụt rè
띄어쓰기 |  | viết cách
오르다 |  | leo, lên
사귀다 |  | kết bạn
= 2 | 약속 | Hẹn
# Hẹn
약속하다 | ước thúc | hẹn, hứa
약속을 지키다 |  | giữ lời hẹn
약속을 어기다 |  | thất hẹn
약속을 취소하다 | thủ tiêu | hủy hẹn
약속을 바꾸다 |  | đổi hẹn
변경하다 | biến canh | thay đổi
바뀌다 |  | được đổi, thay đổi
헤어지다 |  | chia tay
확인하다 | xác nhận | xác nhận, kiểm tra lại
정각 | chính khắc | đúng giờ
이따가 |  | lát nữa
그대로 |  | y nguyên
갑자기 |  | đột nhiên
이제 |  | bây giờ, giờ thì
제목 | đề mục | tiêu đề
# Nơi hẹn gặp
만남의 광장 |  | nơi hẹn gặp (ở ga, bến xe)
쇼핑몰 |  | khu mua sắm
회의실 | hội nghị thất | phòng họp
과 사무실 | khoa sự vụ thất | văn phòng khoa
연구실 | nghiên cứu thất | phòng nghiên cứu
로비 |  | sảnh (khách sạn, tòa nhà)
유학 | lưu học | du học
# Quy định và từ khác
담배를 피우다 |  | hút thuốc
쓰레기 |  | rác
버리다 |  | vứt
주차하다 | trú xa | đỗ xe
손을 대다 |  | chạm tay vào
떠들다 |  | làm ồn
기대다 |  | dựa vào
늦잠을 자다 |  | ngủ dậy muộn
조용히 |  | một cách yên lặng
절대 | tuyệt đối | tuyệt đối
빠지다 |  | vắng mặt, bỏ (buổi học)
등산화 | đăng sơn ngoa | giày leo núi
논문 | luận văn | luận văn
글씨 |  | chữ viết
아기 |  | em bé
봄바람 |  | gió xuân
# Từ bổ sung
야유회 | dã du hội | buổi dã ngoại
마중 나가다 |  | ra đón
유의 사항 | lưu ý sự hạng | điều cần lưu ý
점검 | điểm kiểm | kiểm tra
개나리 |  | hoa liên kiều (hoa vàng nở đầu xuân)
볼펜 |  | bút bi
고치다 |  | sửa
재우다 |  | cho ngủ
잊다 |  | quên
회비 | hội phí | hội phí
물세탁 |  | giặt bằng nước
안내데스크 |  | quầy hướng dẫn
= 3 | 물건 사기 (2) | Mua sắm (2)
# Đơn vị đếm (2)
쌍 | song | đôi (hoa tai…)
봉지 |  | túi (đơn vị)
바구니 |  | giỏ, rổ
# Mua sắm
교환하다 | giao hoán | đổi (hàng)
환불하다 | hoàn phất | hoàn tiền
보여 주다 |  | cho xem
유행하다 | lưu hành | thịnh hành, đang mốt
유행 | lưu hành | mốt, xu hướng
현금 | hiện kim | tiền mặt
제품 | chế phẩm | sản phẩm
전자제품 | điện tử chế phẩm | đồ điện tử
기능 | cơ năng | chức năng
할인점 | cát dẫn điếm | siêu thị giảm giá
재래시장 | tại lai thị trường | chợ truyền thống
의류 매장 | y loại mại trường | cửa hàng quần áo
점원 | điếm viên | nhân viên bán hàng
누구나 |  | bất cứ ai
무게 |  | trọng lượng
수 | số | số lượng
이건 |  | cái này (= 이것은)
이걸 |  | cái này (= 이것을)
곳 |  | nơi, chỗ
# Trạng thái của đồ vật
화려하다 | hoa lệ | sặc sỡ, lộng lẫy
단순하다 | đơn thuần | đơn giản
튼튼하다 |  | chắc chắn, bền
싱싱하다 |  | tươi
위험하다 | nguy hiểm | nguy hiểm
덜 |  | kém, ít hơn
쉽게 |  | một cách dễ dàng
# Đồ vật
손목시계 |  | đồng hồ đeo tay
전자사전 | điện tử từ điển | từ điển điện tử
샤프 |  | bút chì kim
핸드백 |  | túi xách tay
오렌지 |  | quả cam
# Từ bổ sung
전자레인지 |  | lò vi sóng
펴다 |  | mở ra, giở
밝다 |  | sáng
단위 | đơn vị | đơn vị
상태 | trạng thái | trạng thái
쌓다 |  | chất, xếp chồng
두껍다 |  | dày
얇다 |  | mỏng
한라산 |  | núi Halla (đảo Jeju)
= 4 | 병원 | Bệnh viện
# Cơ thể
몸 |  | cơ thể
손가락 |  | ngón tay
무릎 |  | đầu gối
발목 |  | cổ chân
가슴 |  | ngực
이마 |  | trán
눈썹 |  | lông mày
입술 |  | môi
발가락 |  | ngón chân
엉덩이 |  | mông
종아리 |  | bắp chân
# Triệu chứng
감기에 걸리다 |  | bị cảm
독감 | độc cảm | cúm
기침하다 |  | ho
열이 나다 | nhiệt | sốt
콧물이 나오다 |  | chảy nước mũi
배탈이 나다 |  | đau bụng, rối loạn tiêu hóa
소화가 안 되다 | tiêu hóa | khó tiêu
설사하다 | tiết tả | tiêu chảy
다치다 |  | bị thương
상처가 나다 | thương xứ | bị trầy, có vết thương
피가 나다 |  | chảy máu
심하다 | thậm | nặng, nghiêm trọng
두통 | đầu thống | đau đầu
치통 | xỉ thống | đau răng
복통 | phúc thống | đau bụng
증상 | chứng trạng | triệu chứng
눈병 |  | bệnh đau mắt
환자 | hoạn giả | bệnh nhân
# Bệnh viện, thuốc
내과 | nội khoa | khoa nội
외과 | ngoại khoa | khoa ngoại
안과 | nhãn khoa | khoa mắt
치과 | xỉ khoa | nha khoa
이비인후과 | nhĩ tị yết hầu khoa | khoa tai mũi họng
소아과 | tiểu nhi khoa | khoa nhi
진통제 | trấn thống tễ | thuốc giảm đau
두통약 | đầu thống dược | thuốc đau đầu
소화제 | tiêu hóa tễ | thuốc tiêu hóa
해열제 | giải nhiệt tễ | thuốc hạ sốt
감기약 | cảm khí dược | thuốc cảm
알약 |  | thuốc viên
가루약 |  | thuốc bột
물약 |  | thuốc nước
약을 바르다 |  | bôi thuốc
주사를 맞다 |  | tiêm
예방주사 | dự phòng chú xạ | tiêm phòng
처방하다 | xử phương | kê đơn
# Từ khác
식전 | thực tiền | trước bữa ăn
식후 | thực hậu | sau bữa ăn
계속 | kế tục | liên tục
푹 쉬다 |  | nghỉ ngơi thật thoải mái
효과 | hiệu quả | hiệu quả
주의하다 | chú ý | chú ý
조금씩 |  | từng chút một
코를 풀다 |  | xì mũi
수건 |  | khăn mặt
더럽다 |  | bẩn
찬 |  | lạnh (đồ ăn, nước)
예방하다 | dự phòng | phòng ngừa
비타민 |  | vitamin
첫째 · 둘째 · 셋째 |  | thứ nhất · thứ hai · thứ ba
마지막으로 |  | cuối cùng
어린아이 |  | trẻ nhỏ
프로그램 |  | chương trình
코미디 |  | hài kịch
청바지 |  | quần bò
지난번 |  | lần trước
그러면 |  | vậy thì
매주 · 매년 |  | mỗi tuần · mỗi năm
# Từ bổ sung
복용하다 | phục dụng | uống (thuốc)
내복약 | nội phục dược | thuốc uống
셔츠 |  | áo sơ mi
어리다 |  | nhỏ tuổi
상하다 |  | hỏng, ôi (thức ăn)
가습기 | gia thấp khí | máy tạo ẩm
신체 | thân thể | cơ thể
흔들리다 |  | rung, lung lay
임신부 | nhâm thần phụ | phụ nữ có thai
방법 | phương pháp | cách, phương pháp
간단하다 | giản đơn | đơn giản
알리다 |  | thông báo
규칙 | quy tắc | quy tắc
온도 | ôn độ | nhiệt độ
알맞다 |  | phù hợp
적절하다 | thích thiết | thích hợp
잠자다 |  | ngủ
알아보다 |  | tìm hiểu
연구 | nghiên cứu | nghiên cứu
결과 | kết quả | kết quả
검사 | kiểm tra | kiểm tra, xét nghiệm
문방구 | văn phòng cụ | cửa hàng văn phòng phẩm
냄비 |  | cái nồi
민간요법 | dân gian liệu pháp | mẹo dân gian
부러지다 |  | gãy
재채기 |  | hắt hơi
넘어지다 |  | ngã
데리다 |  | dẫn theo
목감기 |  | cảm họng
예전 |  | trước đây
자동판매기 | tự động phán mại cơ | máy bán hàng tự động
예약 | dự ước | đặt trước
신청서 | thân thỉnh thư | đơn đăng ký
밑줄 |  | gạch chân
부분 | bộ phận | phần
가렵다 |  | ngứa
따갑다 |  | rát, xót
처방전 | xử phương tiên | đơn thuốc
카페인 |  | caffeine
끓이다 |  | đun sôi
보관하다 | bảo quản | bảo quản
유지하다 | duy trì | duy trì, giữ
파다 |  | đào
= 5 | 편지 | Thư tín
# Thư tín
엽서 | diệp thư | bưu thiếp
소포 | tiểu bao | bưu phẩm
봉투 | phong sáo | phong bì
우표를 붙이다 |  | dán tem
우편번호 | bưu tiện phiên hiệu | mã bưu chính
보내는 사람 |  | người gửi
받는 사람 |  | người nhận
귀하 | quý hạ | kính gửi
드림 |  | kính thư (lịch sự)
보통우편 | phổ thông bưu tiện | thư thường
빠른우편 |  | thư nhanh
등기 | đăng ký | thư bảo đảm
항공편 | hàng không tiện | đường hàng không
배편 |  | đường biển
무게를 재다 |  | cân
소식 | tiêu tức | tin tức
# Từ khác
그러나 |  | nhưng (văn viết)
그동안 |  | thời gian qua
고장 나다 | cố chướng | hỏng
빨간 불 |  | đèn đỏ
눈사람 |  | người tuyết
취직하다 | tựu chức | xin được việc
합격하다 | hợp cách | đỗ, trúng tuyển
모임 |  | buổi gặp mặt, hội
신입생 | tân nhập sinh | sinh viên mới
여러분 |  | các bạn, quý vị
환영하다 | hoan nghênh | chào mừng
대회 | đại hội | cuộc thi
등 | đẳng | hạng, giải
서류 | thư loại | giấy tờ, hồ sơ
정확하다 | chính xác | chính xác
안전하다 | an toàn | an toàn
선택하다 | tuyển trạch | lựa chọn
중요하다 | trọng yếu | quan trọng
급하다 | cấp | gấp
남쪽 · 북쪽 |  | phía nam · phía bắc
개강하다 | khai giảng | khai giảng
쪽 |  | trang (sách)
한턱내다 |  | khao, mời (ăn)
사랑하다 |  | yêu
돌아가다 |  | quay về
# Từ bổ sung
붙다 |  | được dán, dính
특급 | đặc cấp | chuyển phát nhanh
빌라 |  | nhà chung cư thấp tầng
담그다 |  | muối (kim chi)
특징 | đặc trưng | đặc điểm
자세하다 | tử tế | chi tiết
진심 | chân tâm | thật lòng
갈다 |  | thay; mài, xay
광역시 | quảng vực thị | thành phố trực thuộc TW
썰다 |  | thái
깨지다 |  | vỡ
수목원 | thụ mộc viên | vườn cây
기록하다 | ký lục | ghi chép
말 |  | cuối (tháng, năm)
눈썰매장 |  | khu trượt tuyết bằng xe trượt
= 6 | 교통 (2) | Giao thông (2)
# Phương tiện, nhà ga
시외버스 |  | xe buýt liên tỉnh
일반 택시 | nhất ban | taxi thường
콜택시 |  | taxi gọi qua điện thoại
셔틀버스 |  | xe buýt đưa đón
기본요금 | cơ bản liệu kim | giá mở cửa
환승역 | hoán thừa dịch | ga chuyển tuyến
갈아타는 곳 |  | chỗ chuyển tàu
방면 | phương diện | hướng (đi về …)
출구 | xuất khẩu | cửa ra
버스 전용 도로 |  | làn đường dành cho xe buýt
고속터미널 |  | bến xe cao tốc
자리 |  | chỗ ngồi
# Chỉ đường
사거리 |  | ngã tư
삼거리 |  | ngã ba
모퉁이 |  | góc đường
골목 |  | ngõ, hẻm
건널목 |  | chỗ sang đường
정문 | chính môn | cổng chính
목적지 | mục đích địa | nơi đến
직진하다 | trực tiến | đi thẳng
곧장 |  | thẳng một mạch
좌회전하다 | tả hồi chuyển | rẽ trái
우회전하다 | hữu hồi chuyển | rẽ phải
유턴하다 |  | quay đầu xe
돌아가다 |  | đi đường vòng
지나가다 |  | đi qua
건너가다 |  | băng sang
보이다 |  | nhìn thấy, hiện ra
# Từ khác
출퇴근 | xuất thoái cần | đi làm và tan làm
양보하다 | nhượng bộ | nhường
공연 · 공연장 | công diễn | buổi biểu diễn · nhà hát
배달원 | phối đạt viên | người giao hàng
우체부 | bưu đệ phu | người đưa thư
줍다 |  | nhặt
오랫동안 |  | trong thời gian lâu
미래 | vị lai | tương lai
분위기 | phân vi khí | bầu không khí
걸어가다 |  | đi bộ (đến)
거리 |  | con phố; khoảng cách (cự ly)
모시다 |  | đưa, đón, dẫn (kính ngữ)
# Từ bổ sung
발표회 | phát biểu hội | buổi thuyết trình
월드컵 |  | World Cup
연극 | diễn kịch | kịch
신청 | thân thỉnh | đăng ký
담요 |  | chăn mỏng
환승 | hoán thừa | chuyển tuyến
쿠키 |  | bánh quy
현재 | hiện tại | hiện tại
국제공항 | quốc tế không cảng | sân bay quốc tế
졸다 |  | ngủ gật
표지판 | tiêu chí bản | biển báo
색연필 |  | bút chì màu
마을 |  | làng
연결 | liên kết | kết nối
노선 | lộ tuyến | tuyến đường
막차 |  | chuyến cuối
운행 | vận hành | chạy (xe)
간격 | gián cách | khoảng cách (thời gian)
야간 | dạ gian | ban đêm
업무 | nghiệp vụ | công việc
-행 | hành | (chuyến) đi …
콩잎 |  | lá đậu
덕수궁 |  | cung Deoksu (Seoul)
난타 |  | Nanta (vở diễn gõ nhạc)
올림픽공원 |  | công viên Olympic
월드컵경기장 |  | sân vận động World Cup
= 7 | 전화 (2) | Điện thoại (2)
# Điện thoại
시내전화 | thị nội | điện thoại nội hạt
시외전화 | thị ngoại | điện thoại liên tỉnh
전화기 | điện thoại cơ | máy điện thoại
통화하다 | thông thoại | nói chuyện điện thoại
연결하다 | liên kết | nối máy
자리에 없다 |  | không có ở chỗ
외출 중이다 |  | đang ra ngoài
담당자 | đảm đương giả | người phụ trách
메시지를 남기다 |  | để lại lời nhắn
진동으로 하다 | chấn động | để chế độ rung
배터리가 나가다 |  | hết pin
누르다 |  | bấm, nhấn
별표 |  | phím sao (*)
우물 정자 |  | phím #
팩스 |  | fax
# Đặt chỗ, từ khác
예약하다 | dự ước | đặt trước
예매하다 | dự mãi | mua vé trước
문의하다 | vấn nghị | hỏi thông tin
관광 상품 | quan quang thương phẩm | gói du lịch
시티 투어 |  | tour thành phố
발표 | phát biểu | thuyết trình
곧 |  | sắp, ngay
잠시 후에 |  | lát sau
그러니까 |  | vì vậy, cho nên
느리다 |  | chậm
기차표 | khí xa phiếu | vé tàu hỏa
샌드위치 |  | bánh sandwich
# Từ bổ sung
익다 |  | chín
비우다 |  | làm trống
통신 | thông tín | viễn thông
끌다 |  | kéo
부탁드리다 |  | nhờ (kính ngữ)
연락드리다 |  | liên lạc (kính ngữ)
예약되다 |  | được đặt trước
한국학과 | Hàn Quốc học khoa | khoa Hàn Quốc học
= 8 | 영화 | Phim ảnh
# Phim ảnh
멜로 영화 |  | phim tình cảm
에스에프 영화 | – ánh họa | phim khoa học viễn tưởng
영화감독 | giám đốc | đạo diễn
영화배우 | bài ưu | diễn viên điện ảnh
배우 | bài ưu | diễn viên
연기하다 | diễn kỹ | diễn xuất
상영하다 | thượng ánh | chiếu (phim)
상영 시간 | thượng ánh thời gian | giờ chiếu
매진 | mại tận | bán hết vé
판매 중 | phán mại trung | đang bán
인기 | nhân khí | sự nổi tiếng, được yêu thích
팬 |  | người hâm mộ
나오다 |  | xuất hiện (trong phim)
검색하다 | kiểm sách | tìm kiếm (trên mạng)
편 | thiên | bộ (đơn vị đếm phim)
기사 | ký sự | bài báo
# Cảm xúc
지루하다 |  | chán, tẻ nhạt
우울하다 | ưu uất | u buồn
무섭다 |  | sợ, đáng sợ
웃기다 |  | buồn cười
신나다 |  | hào hứng, vui
화나다 | hỏa | tức giận
그립다 |  | nhớ (nhung)
외롭다 |  | cô đơn
감정 | cảm tình | cảm xúc
# Từ khác
한번 |  | thử một lần
잘생기다 |  | đẹp trai
날씬하다 |  | thon thả
남녀 | nam nữ | nam nữ
상상하다 | tưởng tượng | tưởng tượng
달리다 |  | chạy (xe, người)
# Từ bổ sung
무척 |  | rất
가꾸다 |  | chăm sóc (vườn)
드디어 |  | cuối cùng thì
도깨비 |  | yêu tinh
맺다 |  | kết (quan hệ)
여배우 | nữ bài ưu | nữ diễn viên
사소하다 |  | nhỏ nhặt
인턴 |  | thực tập sinh
싸우다 |  | cãi nhau, đánh nhau
진달래 |  | hoa đỗ quyên
예술 | nghệ thuật | nghệ thuật
바다낚시 |  | câu cá biển
애인 | ái nhân | người yêu
장학금 | tưởng học kim | học bổng
굉장히 |  | cực kỳ
불행하다 | bất hạnh | bất hạnh
우주 | vũ trụ | vũ trụ
이별 | ly biệt | chia ly
전쟁 | chiến tranh | chiến tranh
= 9 | 휴일 | Ngày nghỉ, ngày lễ
# Ngày lễ, phong tục
휴일 | hưu nhật | ngày nghỉ
연휴 | liên hưu | kỳ nghỉ dài (nhiều ngày liền)
기념일 | kỷ niệm nhật | ngày kỷ niệm
결혼기념일 | kết hôn kỷ niệm nhật | kỷ niệm ngày cưới
개교기념일 | khai hiệu kỷ niệm nhật | ngày thành lập trường
설 |  | Tết Nguyên đán
추석 · 한가위 | thu tịch | Tết Trung thu
성탄절 | thánh đản tiết | Giáng sinh
새해 |  | năm mới
떡국 |  | canh bánh gạo (món ngày Tết)
송편 |  | bánh songpyeon (bánh Trung thu)
세배를 하다 | tuế bái | lạy chúc Tết
세뱃돈을 받다 |  | nhận tiền mừng tuổi
복을 받다 | phúc | được phúc
차례를 지내다 | trà lễ | cúng tổ tiên
보름달이 뜨다 |  | trăng rằm lên
소원을 빌다 | sở nguyện | cầu nguyện, ước
고향에 내려가다 |  | về quê
서울로 올라가다 |  | lên (Seoul)
# Trò chơi, văn hóa
윷놀이 |  | trò chơi yut
연날리기 |  | thả diều
강강술래 |  | múa vòng tròn
씨름 |  | đấu vật
놀이 |  | trò chơi
체험 | thể nghiệm | trải nghiệm
이동하다 | di động | di chuyển
(차가) 밀리다 |  | (xe) bị dồn, tắc
# Kỳ nghỉ, từ khác
마중하다 |  | đi đón
묵다 |  | ở lại, trọ
콘도 |  | căn hộ nghỉ dưỡng
동물원 · 식물원 | động vật viên · thực vật viên | vườn thú · vườn bách thảo
계획을 세우다 |  | lập kế hoạch
학비를 벌다 | học phí | kiếm tiền học phí
배추 |  | cải thảo
입에 맞다 |  | hợp khẩu vị
직접 | trực tiếp | tự mình
잃어버리다 |  | làm mất
우선 |  | trước hết
이틀 |  | hai ngày
한국어능력시험 |  | kỳ thi năng lực tiếng Hàn (TOPIK)
# Từ bổ sung
위하다 |  | vì, cho
음력 | âm lịch | âm lịch
바라다 |  | mong
글쓰기 |  | (bài) viết
유일하다 | duy nhất | duy nhất
범인 | phạm nhân | thủ phạm
기념 | kỷ niệm | kỷ niệm
윗사람 |  | người trên
부침개 |  | bánh xèo Hàn Quốc
오곡밥 |  | cơm ngũ cốc
땅콩 |  | lạc
부럼 |  | các loại hạt (ăn rằm tháng Giêng)
어버이날 |  | Ngày Cha Mẹ
공휴일 | công hưu nhật | ngày nghỉ lễ
차리다 |  | dọn (cơm)
빼다 |  | rút ra, bỏ ra
교육원 | giáo dục viện | trung tâm giáo dục
단오 | đoan ngọ | Tết Đoan ngọ
원하다 | nguyện | muốn
여름휴가 |  | kỳ nghỉ hè
열리다 |  | được tổ chức; mở
부족하다 | bất túc | thiếu
민속 | dân tục | dân gian
민속놀이 |  | trò chơi dân gian
회식 | hội thực | liên hoan (công ty)
선거 | tuyển cử | bầu cử
광복절 | quang phục tiết | Ngày Giải phóng (15/8)
국경일 | quốc khánh nhật | ngày lễ quốc gia
널뛰기 |  | trò bập bênh nhảy
잡지 | tạp chí | tạp chí
경찰 | cảnh sát | cảnh sát
자르다 |  | cắt
나뉘다 |  | được chia
내려오다 |  | đi xuống (đây)
올라오다 |  | đi lên (đây)
수료식 | tu liễu thức | lễ kết thúc khóa học
곡식 | cốc thực | ngũ cốc
동해 · 서해 | đông hải · tây hải | biển Đông · biển Tây (Hàn Quốc)
호두 |  | hạt óc chó
약식 | dược thực | xôi ngọt yaksik
더위팔기 |  | tục "bán cái nóng" (rằm tháng Giêng)
쥐불놀이 |  | trò quay lửa trên ruộng (rằm tháng Giêng)
= 10 | 외모 | Ngoại hình
# Ngoại hình
외모 | ngoại mạo | ngoại hình
모습 |  | dáng vẻ, hình ảnh
체격 | thể cách | vóc dáng
체격이 좋다 |  | vóc dáng đẹp, khỏe
통통하다 |  | mũm mĩm
뚱뚱하다 |  | béo
살이 찌다 |  | tăng cân
살이 빠지다 |  | giảm cân
다이어트 |  | ăn kiêng
파마머리 |  | tóc uốn
생머리 |  | tóc thẳng tự nhiên
단발머리 | đoạn phát | tóc ngắn ngang cằm
앞머리 |  | tóc mái
파마를 하다 |  | uốn tóc
닮다 |  | giống (người)
# Màu sắc
파란색 |  | màu xanh da trời
하얀색 · 흰색 |  | màu trắng
까만색 · 검은색 |  | màu đen
녹색 | lục sắc | màu xanh lá
갈색 | hạt sắc | màu nâu
회색 | hôi sắc | màu xám
분홍색 | phấn hồng sắc | màu hồng
보라색 |  | màu tím
금색 | kim sắc | màu vàng kim
하얗다 |  | trắng
까맣다 |  | đen
# Từ khác
궁금하다 |  | tò mò, muốn biết
부지런하다 |  | chăm chỉ, siêng năng
게으르다 |  | lười biếng
외국인 | ngoại quốc nhân | người nước ngoài
혹시 |  | không biết …, liệu
설명 | thuyết minh | sự giải thích
정리하다 | chỉnh lý | sắp xếp, dọn
운동복 | vận động phục | quần áo thể thao
바닷가 |  | bờ biển
선풍기 | phiến phong cơ | quạt điện
가죽 |  | da (thuộc)
모양 | mô dạng | hình dáng
둥글다 |  | tròn
주머니 |  | túi (áo, cặp)
열쇠고리 |  | móc chìa khóa
# Từ bổ sung
성격 | tính cách | tính cách
달라지다 |  | trở nên khác
벤치 |  | ghế dài
활발하다 | hoạt bát | hoạt bát
웃어른 |  | người lớn tuổi
지퍼 |  | khóa kéo
묘사하다 | miêu tả | miêu tả
섞다 |  | trộn
강하다 | cường | mạnh
심다 |  | trồng
나빠지다 |  | trở nên xấu
윗옷 |  | áo (phía trên)
금방 | kim phương | ngay, vừa mới
친하다 | thân | thân
가족사진 | gia tộc tả chân | ảnh gia đình
손가방 |  | túi xách tay
소중하다 | sở trọng | quý giá
= 11 | 여행 | Du lịch
# Du lịch
국내 여행 | quốc nội | du lịch trong nước
신혼여행 | tân hôn | tuần trăng mật
가족 여행 |  | du lịch gia đình
배낭여행 | bối nang | du lịch ba lô
단체 여행 | đoàn thể | du lịch theo đoàn
관광지 | quan quang địa | điểm du lịch
관광객 | quan quang khách | khách du lịch
민박 | dân bạc | nhà nghỉ dân
1박 2일 | bạc | 2 ngày 1 đêm
입장료 | nhập trường liệu | phí vào cửa
조식 | triêu thực | bữa sáng (khách sạn)
보험 | bảo hiểm | bảo hiểm
일출 | nhật xuất | mặt trời mọc
왕궁 | vương cung | cung điện
전국 | toàn quốc | toàn quốc
# Chuẩn bị, hoạt động
짐을 싸다 |  | xếp hành lý
여권을 만들다 |  | làm hộ chiếu
비자를 받다 |  | nhận visa
비상약 | phi thường dược | thuốc dự phòng
신용카드 | tín dụng | thẻ tín dụng
슬리퍼 |  | dép lê
말을 타다 |  | cưỡi ngựa
약수 | dược thủy | nước suối khoáng
바닷물 |  | nước biển
질문 | chất vấn | câu hỏi
해산물 | hải sản vật | hải sản
# Từ bổ sung
숙소 | túc sở | chỗ ở (khi đi xa)
성별 | tính biệt | giới tính
포함 | bao hàm | bao gồm
기간 | kỳ gian | thời gian, kỳ
옛날 |  | ngày xưa
무료 | vô liệu | miễn phí
기억 | ký ức | nhớ, ký ức
챙기다 |  | chuẩn bị, mang theo
궁전 | cung điện | cung điện
마차 | mã xa | xe ngựa
선글라스 |  | kính râm
해외 | hải ngoại | nước ngoài
고생 | khổ sinh | vất vả
고궁 | cổ cung | cung điện cổ
유채꽃 |  | hoa cải
기대되다 | kỳ đãi | mong chờ
일정 | nhật trình | lịch trình
세면도구 | tẩy diện đạo cụ | đồ dùng vệ sinh cá nhân
한옥 |  | nhà truyền thống Hàn Quốc
문화재 | văn hóa tài | di sản văn hóa
독립광장 |  | Quảng trường Ba Đình
= 12 | 공공장소 | Nơi công cộng
# Nơi công cộng, trật tự
공공장소 | công cộng trường sở | nơi công cộng
음악회 | âm nhạc hội | buổi hòa nhạc
공중화장실 | công chúng hóa trang thất | nhà vệ sinh công cộng
앞문 · 뒷문 |  | cửa trước · cửa sau
질서 | trật tự | trật tự
질서를 지키다 |  | giữ trật tự
줄을 서다 |  | xếp hàng
차례 | thứ lệ | lượt, thứ tự
새치기하다 |  | chen ngang
금연하다 | cấm yên | cấm hút thuốc
방해하다 | phương hại | làm phiền, cản trở
방해가 되다 |  | gây phiền
소리를 지르다 |  | hét, la to
크게 · 작게 |  | to · nhỏ (tiếng)
노인석 | lão nhân tịch | ghế ưu tiên người già
# Từ khác
개를 데려가다 |  | dắt chó đi
데리고 가다 |  | dẫn (người, con vật) đi
눕다 |  | nằm
음식을 남기다 |  | để thừa đồ ăn
산불이 나다 |  | cháy rừng
라이터 |  | bật lửa
쓰다 |  | dùng, sử dụng
또 |  | lại, thêm nữa
# Từ bổ sung
연주회 | diễn tấu hội | buổi hòa nhạc
면회 | diện hội | thăm (bệnh nhân)
연주 | diễn tấu | biểu diễn nhạc
왜냐하면 |  | bởi vì
임원 | nhậm viên | ban lãnh đạo
잊어버리다 |  | quên mất
데려오다 |  | dẫn đến
광고지 | quảng cáo chỉ | tờ quảng cáo
시금치 |  | rau chân vịt
데치다 |  | trụng (rau)
무치다 |  | trộn gia vị
살짝 |  | nhẹ, qua (một chút)
접시 |  | đĩa
담다 |  | cho vào, đựng
공중도덕 | công chúng đạo đức | đạo đức nơi công cộng
흐르다 |  | chảy
감다 |  | gội; nhắm
관람 | quan lãm | xem (biểu diễn)
틀다 |  | bật (máy)
리포트 |  | báo cáo, bài luận
바이올리니스트 |  | nghệ sĩ violin
올리다 |  | đăng; nâng lên
마침 |  | vừa đúng lúc
금지 | cấm chỉ | cấm
공중목욕탕 | công chúng mộc dục thang | nhà tắm công cộng
병실 | bệnh thất | phòng bệnh
입원하다 | nhập viện | nhập viện
반납 | phản nạp | trả lại (sách, đồ mượn)
작품 | tác phẩm | tác phẩm
연주회장 | diễn tấu hội trường | nơi hòa nhạc
이륙하다 | ly lục | cất cánh
= 13 | 도시 | Đô thị
# Đô thị
인구 | nhân khẩu | dân số
면적 | diện tích | diện tích
물가 | vật giá | vật giá
지역 | địa vực | khu vực, vùng
중심지 | trung tâm địa | trung tâm
수도 | thủ đô | thủ đô
육지 | lục địa | đất liền
섬 |  | đảo
최고 | tối cao | cao nhất, nhất
최대 | tối đại | lớn nhất
공업 | công nghiệp | công nghiệp
농업 | nông nghiệp | nông nghiệp
상업 | thương nghiệp | thương mại
관광 | quan quang | du lịch, tham quan
역사가 깊다 |  | lịch sử lâu đời
# Từ khác
붓다 |  | sưng; đổ, rót
젓다 |  | khuấy
물수건 |  | khăn ướt
눈물이 나다 |  | chảy nước mắt
진흙 |  | bùn
피부 | bì phu | da
참여하다 | tham dự | tham gia
전시회 | triển thị hội | triển lãm
변하다 | biến | thay đổi
편안하다 | tiện an | thoải mái, bình yên
입학 | nhập học | nhập học
대학원 | đại học viện | cao học
도자기 | đào từ khí | đồ gốm sứ
쌀 |  | gạo
맥주 | mạch tửu | bia
음반 | âm bàn | đĩa nhạc
미술 | mỹ thuật | mỹ thuật
밤새 |  | suốt đêm
머드 축제 |  | lễ hội bùn
# Từ bổ sung
경제 | kinh tế | kinh tế
발달 | phát đạt | phát triển
행사 | hành sự | sự kiện
비엔날레 |  | triển lãm hai năm một lần
무형 문화유산 | vô hình văn hóa di sản | di sản văn hóa phi vật thể
매우 |  | rất
대통령 | đại thống lĩnh | tổng thống
홈페이지 |  | trang web
인류 | nhân loại | nhân loại
넘다 |  | vượt quá
승리 | thắng lợi | chiến thắng
식물 | thực vật | thực vật
통하다 |  | thông, qua
기계 | cơ giới | máy móc
둘러싸다 |  | bao quanh
학점 | học điểm | tín chỉ
서두르다 |  | vội vàng
거짓말 |  | lời nói dối
진짜 |  | thật
머리카락 |  | sợi tóc
치우다 |  | dọn dẹp
카레 |  | cà ri
항구 | cảng khẩu | bến cảng
페스티벌 |  | lễ hội
느끼다 |  | cảm thấy
전시관 | triển thị quán | nhà triển lãm
관광업 | quan quang nghiệp | ngành du lịch
국제 무역항 | quốc tế mậu dịch cảng | cảng thương mại quốc tế
경제 자유 구역 | kinh tế tự do khu vực | đặc khu kinh tế tự do
불꽃 축제 |  | lễ hội pháo hoa
굽다 |  | nướng; nung (gốm)
가마 |  | lò nung
단군신화 | Đàn Quân thần thoại | thần thoại Dangun
단군왕검 |  | Dangun Wanggeom (thủy tổ Hàn Quốc)
동쪽 · 서쪽 |  | phía đông · phía tây
해마다 |  | hằng năm
= 14 | 계획 | Kế hoạch tương lai
# Học tập, nghề nghiệp
진학 | tiến học | học lên
어학연수 | ngữ học nghiên tu | du học tiếng
취업 | tựu nghiệp | xin việc, có việc làm
목표 | mục tiêu | mục tiêu
과목 | khoa mục | môn học
방학하다 |  | nghỉ hè, nghỉ đông (trường)
아나운서 |  | phát thanh viên
미용사 | mỹ dung sư | thợ làm tóc
연구자 | nghiên cứu giả | nhà nghiên cứu
직장 | chức trường | nơi làm việc
# Nơi làm việc
항공사 | hàng không xã | hãng hàng không
신문사 | tân văn xã | tòa soạn báo
방송국 | phóng tống cục | đài truyền hình
출판사 | xuất bản xã | nhà xuất bản
건설 회사 | kiến thiết | công ty xây dựng
자문 회사 | tư vấn | công ty tư vấn
공사 | công xã | công ty nhà nước
외국 투자 회사 | ngoại quốc đầu tư hội xã | công ty có vốn nước ngoài
합작사 | hợp tác xã | công ty liên doanh
산업 단지 | sản nghiệp đoàn địa | khu công nghiệp
계획투자부 | kế hoạch đầu tư bộ | Bộ Kế hoạch và Đầu tư
# Từ khác
한 달 · 두 달 |  | một tháng · hai tháng
개월 | cá nguyệt | tháng (đếm, số Hán)
이상 | dĩ thượng | trở lên
순서 | thuận tự | thứ tự
섭섭하다 |  | tiếc, buồn (khi chia tay)
멋지다 |  | tuyệt, đẹp
필요가 없다 |  | không cần
끊다 |  | bỏ (thuốc lá, rượu)
지나다 |  | trôi qua
모든 |  | tất cả, mọi
# Từ bổ sung
말하기 |  | (kỹ năng) nói
기자 | ký giả | nhà báo
우수상 | ưu tú thưởng | giải xuất sắc
봉사 | phụng sĩ | tình nguyện
교사 | giáo sư | giáo viên
상금 | thưởng kim | tiền thưởng
등록금 | đăng lục kim | học phí
협력 | hiệp lực | hợp tác
응원 | ứng viện | cổ vũ
외교관 | ngoại giao quan | nhà ngoại giao
기술자 | kỹ thuật giả | kỹ sư, thợ kỹ thuật
방송학 | phóng tống học | ngành truyền hình
노력 | nỗ lực | nỗ lực
선호 | tuyển hảo | ưa chuộng
잡지사 | tạp chí xã | tòa soạn tạp chí
마치다 |  | kết thúc
대상 | đại thưởng | giải lớn nhất
최우수상 | tối ưu tú thưởng | giải xuất sắc nhất
인기상 | nhân khí thưởng | giải được yêu thích
일시 | nhật thời | ngày giờ
경영자 | kinh doanh giả | nhà quản lý doanh nghiệp
여행안내원 | lữ hành án nội viên | hướng dẫn viên du lịch
언제든지 |  | bất cứ lúc nào
= 15 | 한국 생활 | Cuộc sống ở Hàn Quốc
# Cảm nhận khi sống ở nơi mới
익숙하다 |  | quen
익숙해지다 |  | trở nên quen
적응하다 | thích ứng | thích nghi
낯설다 |  | lạ lẫm
친해지다 |  | trở nên thân
처음 |  | lần đầu; lúc đầu
생기다 |  | có, nảy sinh
대답 | đối đáp | câu trả lời
# Thủ tục, chi phí
외국인 등록증 | ngoại quốc nhân đăng lục chứng | thẻ người nước ngoài
출입국관리사무소 | xuất nhập quốc quản lý sự vụ sở | văn phòng quản lý xuất nhập cảnh
통장 | thông trướng | sổ tài khoản
현금카드 | hiện kim | thẻ rút tiền
환전하다 | hoán tiền | đổi tiền
비용 | phí dụng | chi phí
인터넷 요금 | liệu kim | cước Internet
(돈이) 들다 |  | tốn (tiền)
# Tìm nhà
자취방 |  | phòng trọ tự nấu ăn
하숙하다 | hạ túc | ở trọ (có người nấu ăn)
룸메이트 |  | bạn cùng phòng
보증금 | bảo chứng kim | tiền đặt cọc
월세 | nguyệt thế | tiền thuê nhà hằng tháng
기르다 |  | nuôi
# Từ bổ sung
신경 쓰다 | thần kinh | bận tâm, để ý
아끼다 |  | tiết kiệm
모집 | mộ tập | tuyển
답변 | đáp biện | trả lời
광고 | quảng cáo | quảng cáo
똑똑하다 |  | thông minh
연장 | diên trường | gia hạn
가능하다 | khả năng | có thể
포함되다 | bao hàm | được bao gồm
가스 요금 |  | tiền ga
`},
{id:"t1",name:"Trung cấp 1",text:`
= 1 | 학교생활 | Sinh hoạt ở trường
# Lớp học, môn học
휴강 | hưu giảng | nghỉ dạy, lớp được nghỉ
종강 | chung giảng | kết thúc môn học
중간고사 | trung gian khảo tra | thi giữa kỳ
기말고사 | kỳ mạt khảo tra | thi cuối kỳ
학과 사무실 | học khoa sự vụ thất | văn phòng khoa
조교 | trợ giáo | trợ giảng
수강하다 | thụ giảng | học (một môn)
수강 신청 | thụ giảng thân thỉnh | đăng ký môn học
강의 | giảng nghĩa | bài giảng, giờ giảng
청강하다 | thính giảng | dự thính
보고서 | báo cáo thư | bài báo cáo
제출하다 | đề xuất | nộp
성적 | thành tích | kết quả học tập, điểm
자료실 | tư liệu thất | phòng tư liệu
시험 기간 | thí nghiệm kỳ gian | thời gian thi
# Sinh hoạt đại học
신학기 | tân học kỳ | học kỳ mới
새내기 |  | tân sinh viên
재학생 | tại học sinh | sinh viên đang học
졸업생 | tốt nghiệp sinh | sinh viên đã tốt nghiệp
등록하다 | đăng lục | đăng ký, nộp học phí
교환학생 | giao hoán học sinh | sinh viên trao đổi
교류 | giao lưu | giao lưu
성적 우수자 | thành tích ưu tú giả | sinh viên có thành tích giỏi
자원봉사 | tự nguyện phụng sĩ | tình nguyện
회원 | hội viên | thành viên, hội viên
모집하다 | mộ tập | tuyển (thành viên)
마감 |  | hạn chót
참석하다 | tham tịch | tham dự
가입하다 | gia nhập | gia nhập
신청자 | thân thỉnh giả | người đăng ký
한국학 | Hàn Quốc học | ngành Hàn Quốc học
# Sự kiện ở trường
입학식 | nhập học thức | lễ nhập học
오리엔테이션 |  | buổi định hướng (cho tân sinh viên)
체육대회 | thể dục đại hội | hội thao
MT |  | chuyến dã ngoại tập thể (của khoa, lớp)
사은회 | tạ ân hội | lễ tri ân thầy cô
신입생 환영회 | hoan nghênh hội | lễ chào đón tân sinh viên
졸업생 환송회 | hoan tống hội | lễ tiễn sinh viên tốt nghiệp
화합 | hòa hợp | sự hòa hợp, gắn kết
# Từ khác
대기업 | đại xí nghiệp | doanh nghiệp lớn
문학 작품 | văn học tác phẩm | tác phẩm văn học
시인 | thi nhân | nhà thơ
번역하다 | phiên dịch | dịch (văn bản)
토론하다 | thảo luận | thảo luận
반입 | ban nhập | mang vào
제시하다 | đề thị | xuất trình
지급하다 | chi cấp | cấp, chi trả
최선을 다하다 | tối thiện | cố gắng hết sức
경험을 쌓다 | kinh nghiệm | tích lũy kinh nghiệm
과외 | khóa ngoại | dạy kèm, học thêm
긴장이 되다 | khẩn trương | hồi hộp, căng thẳng
안내문 | án nội văn | văn bản hướng dẫn, thông báo
공고 | công cáo | thông báo (tuyển, mời)
휴관 | hưu quán | đóng cửa nghỉ (thư viện, phòng)
인사를 나누다 |  | chào hỏi nhau
음식물 | ẩm thực vật | đồ ăn uống
정보 | tình báo | thông tin
통역 | thông dịch | thông dịch, phiên dịch (nói)
# Từ bổ sung
언어 교환 | ngôn ngữ giao hoán | trao đổi ngôn ngữ
관심 | quan tâm | sự quan tâm
자신 | tự thân | bản thân
학과장 | học khoa trưởng | trưởng khoa
자료 | tư liệu | tài liệu
연예인 | diễn nghệ nhân | nghệ sĩ (ca sĩ, diễn viên)
가요제 | ca dao tế | liên hoan ca nhạc
시사회 | thí tả hội | buổi chiếu ra mắt phim
촬영 | toát ảnh | quay phim, chụp ảnh
미팅 |  | buổi gặp gỡ làm quen
이성 친구 | dị tính | bạn khác giới
댄스 |  | nhảy, khiêu vũ
연간 | niên gian | hằng năm, trong năm
장학생 | tưởng học sinh | sinh viên nhận học bổng
게시판 | yết thị bản | bảng tin
작성자 | tác thành giả | người viết
조회수 | chiếu hội số | lượt xem
희망하다 | hi vọng | mong muốn
반드시 |  | nhất định, bắt buộc
자유 | tự do | tự do
마감일 | nhật | ngày hết hạn
서로 |  | lẫn nhau
이웃 |  | hàng xóm
심리학 | tâm lý học | tâm lý học
조언 | trợ ngôn | lời khuyên
현대 | hiện đại | hiện đại
새로 |  | mới
혜택 | huệ trạch | ưu đãi
기회 | cơ hội | cơ hội
자세히 |  | chi tiết
여기저기 |  | khắp nơi
초청하다 | chiêu thỉnh | mời
비교하다 | tỉ giảo | so sánh
제도 | chế độ | chế độ
종합 대학교 | tổng hợp | trường đại học đa ngành
전문대학 | chuyên môn đại học | trường cao đẳng
분야 | phân dã | lĩnh vực
학문 | học vấn | học thuật
규모 | quy mô | quy mô
교양 과목 | giáo dưỡng | môn đại cương
대체로 | đại thể | nhìn chung
기준 | cơ chuẩn | tiêu chuẩn
최소 | tối thiểu | tối thiểu
학사 학위 | học sĩ học vị | bằng cử nhân
취득하다 | thủ đắc | đạt được, lấy (bằng, tín chỉ)
부전공 | phó chuyên công | chuyên ngành phụ
복수 전공 | phức số | song ngành
= 2 | 대인 관계 | Quan hệ giữa người với người
# Quan hệ, tính cách
대인 관계 | đối nhân quan hệ | quan hệ với mọi người
대인 관계가 좋다 |  | giỏi giao tiếp, quan hệ tốt
마음이 넓다 |  | rộng lượng
사람을 대하다 | đối | cư xử, tiếp xúc với người khác
상대방 | tương đối phương | người đối diện, đối phương
솔직하다 | suất trực | thẳng thắn
현명하다 | hiền minh | khôn ngoan, sáng suốt
부드럽다 |  | mềm mỏng, dịu dàng
어색하다 |  | ngượng ngùng, không tự nhiên
# Nhờ và từ chối
부탁을 받다 |  | được nhờ
부탁을 들어주다 |  | nhận lời giúp
거절하다 | cự tuyệt | từ chối
거절을 당하다 | đương | bị từ chối
도움을 청하다 | thỉnh | nhờ giúp đỡ
가능하면 | khả năng | nếu có thể
사정 | sự tình | hoàn cảnh, lý do riêng
추천하다 | thôi tiến | giới thiệu, tiến cử
어떡하죠? |  | làm sao đây?
# Hỏi thăm
안부 | an phủ | lời hỏi thăm
안부를 묻다 / 여쭙다 |  | hỏi thăm
안부를 전하다 | truyền | gửi lời hỏi thăm
안부 전화 |  | cuộc gọi hỏi thăm
안부 편지 |  | thư hỏi thăm
찾아뵙다 |  | đến thăm (người trên)
뵙다 / 뵈다 |  | gặp (người trên)
염려 | niệm lự | sự lo lắng
무사히 | vô sự | bình an, suôn sẻ
스승의 날 |  | ngày Nhà giáo
# Các buổi họp mặt
송별회 | tống biệt hội | tiệc chia tay
동창회 | đồng song hội | họp lớp
송년회 | tống niên hội | tiệc tất niên
동호회 | đồng hảo hội | hội cùng sở thích
정기 모임 | định kỳ | họp mặt định kỳ
뒤풀이 |  | liên hoan sau sự kiện
개강 | khai giảng | bắt đầu học kỳ
# Từ khác
들르다 |  | ghé qua
다가오다 |  | đến gần
겁이 나다 | khiếp | sợ
농담 | lộng đàm | lời nói đùa
때때로 |  | đôi khi
면접시험 | diện tiếp thí nghiệm | thi phỏng vấn
요약 | yếu ước | tóm tắt
원래 | nguyên lai | vốn dĩ, ban đầu
충분히 | sung phân | đầy đủ, kỹ
포기하다 | phao khí | bỏ cuộc
표정을 짓다 | biểu tình | làm vẻ mặt
끝내다 |  | kết thúc, làm xong
놓치다 |  | lỡ, bỏ lỡ (xe)
생각나다 |  | nhớ đến
서툴다 |  | vụng, chưa thạo
실력 | thực lực | năng lực, trình độ
# Từ bổ sung
경우 | cảnh ngộ | trường hợp
표현 | biểu hiện | cách nói, biểu hiện
조건 | điều kiện | điều kiện
최근 | tối cận | gần đây
대표 | đại biểu | đại diện
고민 | khổ muộn | nỗi băn khoăn, lo nghĩ
월급 | nguyệt cấp | lương tháng
상황 | trạng huống | tình hình
주변 | chu biên | xung quanh
선후배 | tiên hậu bối | tiền bối và hậu bối
신입 사원 | tân nhập xã viên | nhân viên mới
행동 | hành động | hành động
해결하다 | giải quyết | giải quyết
많아지다 |  | trở nên nhiều
본사 | bản xã | trụ sở chính
물론 | vật luận | tất nhiên
커지다 |  | to ra, lớn hơn
스트레스를 받다 |  | bị căng thẳng
분명하다 | phân minh | rõ ràng
성공하다 | thành công | thành công
용기 | dũng khí | dũng khí
고려하다 | khảo lự | cân nhắc
양해를 구하다 | lượng giải | xin thông cảm
요청하다 | yêu thỉnh | yêu cầu, đề nghị
자존심 | tự tôn tâm | lòng tự trọng
오해 | ngộ giải | hiểu lầm
흥정 |  | mặc cả
하나하나 |  | từng cái một
기억하다 | ký ức | nhớ
= 3 | 건강 | Sức khỏe
# Cơ thể, sức khỏe
몸이 약하다 | nhược | cơ thể yếu
안색이 좋다 / 나쁘다 | nhan sắc | sắc mặt tốt / xấu
(가슴이) 답답하다 |  | tức ngực, bức bối
변비 | tiện bí | táo bón
암 | nham | ung thư
체중 | thể trọng | cân nặng
연령대 | niên linh đới | độ tuổi
# Mệt mỏi và nghỉ ngơi
지치다 |  | kiệt sức
과로하다 | quá lao | làm việc quá sức
피로 | bì lao | sự mệt mỏi
피로를 풀다 |  | giải tỏa mệt mỏi
피로가 쌓이다 |  | mệt mỏi tích tụ
스트레스를 풀다 |  | giải tỏa căng thẳng
휴식을 취하다 | hưu tức · thủ | nghỉ ngơi
# Từ khác
에어로빅 |  | thể dục nhịp điệu
사이클링 |  | đạp xe
규칙적 | quy tắc đích | đều đặn, có quy củ
불규칙적 | bất quy tắc đích | thất thường
실천하다 | thực tiễn | thực hiện, thực hành
만족하다 | mãn túc | hài lòng
막다 |  | ngăn chặn
무조건 | vô điều kiện | bất kể thế nào
그리 -지 않다 |  | không … lắm
리터 |  | lít
전단 | truyền đơn | tờ rơi
완성하다 | hoàn thành | hoàn thành
역할극 · 롤 플레이 | dịch cát kịch | đóng vai
마스크 |  | khẩu trang
밤늦게 |  | khuya
# Từ bổ sung
습관 | tập quán | thói quen
식습관 | thực tập quán | thói quen ăn uống
평소 | bình tố | thường ngày
풀리다 |  | được giải tỏa
잠을 설치다 |  | ngủ chập chờn
줄이다 |  | giảm
즐기다 |  | thích, tận hưởng
재료 | tài liệu | nguyên liệu
인삼 | nhân sâm | nhân sâm
변화 | biến hóa | sự thay đổi
원칙 | nguyên tắc | nguyên tắc
다투다 |  | cãi nhau
문장 | văn chương | câu
수면 | thụy miên | giấc ngủ
체크하다 |  | kiểm tra
항목 | hạng mục | mục
점수 | điểm số | điểm số
평균 | bình quân | trung bình
움직이다 |  | vận động, cử động
환경 | hoàn cảnh | môi trường
설문 | thiết vấn | bảng hỏi khảo sát
의학 | y học | y học
목록 | mục lục | danh sách
충분하다 | sung phân | đủ
그저 그렇다 |  | bình thường, tàm tạm
떨리다 |  | run
어쨌든 |  | dù sao thì
얼굴색 |  | sắc mặt
일치하다 | nhất trí | trùng khớp
웰빙 |  | sống khỏe (well-being)
땀을 흘리다 |  | đổ mồ hôi
특별히 | đặc biệt | đặc biệt
여론 조사 | dư luận điều tra | thăm dò ý kiến
꾸준히 |  | đều đặn, bền bỉ
건강 진단 | chẩn đoán | khám sức khỏe
인라인 스케이트 |  | trượt patin
해소하다 | giải tiêu | giải tỏa
동시에 | đồng thời | đồng thời
온라인 · 오프라인 |  | trực tuyến · trực tiếp
사회 | xã hội | xã hội
패스트푸드 |  | đồ ăn nhanh
건강식 | kiện khang thực | đồ ăn tốt cho sức khỏe
농약 | nông dược | thuốc trừ sâu
유기농 식품 | hữu cơ nông thực phẩm | thực phẩm hữu cơ
섞이다 |  | bị trộn lẫn
체하다 |  | đầy bụng, khó tiêu
실제 | thực tế | thực tế
피하다 | tị | tránh
그만큼 |  | chừng ấy, ngần ấy
늘다 |  | tăng lên
= 4 | 쇼핑 | Mua sắm
# Quần áo
상의 | thượng y | áo (phần trên)
하의 | hạ y | quần, váy (phần dưới)
신사복 | thân sĩ phục | âu phục nam
숙녀복 | thục nữ phục | trang phục nữ
아동복 | nhi đồng phục | quần áo trẻ em
겉옷 |  | áo khoác ngoài
속옷 |  | đồ lót
캐주얼 |  | trang phục thường ngày
교복 | hiệu phục | đồng phục học sinh
등산복 | đăng sơn phục | quần áo leo núi
원피스 |  | váy liền
스타일 |  | kiểu dáng, phong cách
# Kích cỡ và lỗi của hàng
사이즈 |  | cỡ, kích cỡ
잘 맞다 |  | vừa vặn
헐렁하다 |  | rộng, lùng thùng
(옷이) 끼다 |  | chật
치수가 크다 / 작다 | – số | số đo to / nhỏ
허리가 크다 / 작다 |  | eo rộng / chật
소매가 길다 / 짧다 |  | tay áo dài / ngắn
길이 |  | chiều dài
구멍이 나다 |  | bị thủng lỗ
얼룩이 있다 |  | có vết bẩn
단추가 떨어지다 |  | bị đứt cúc
이상이 있다 | dị thường | có vấn đề, có lỗi
수선하다 | tu thiện | sửa (quần áo)
수선비 | tu thiện phí | tiền sửa
# Chất lượng, màu sắc, mốt
상표 | thương tiêu | nhãn hiệu
질이 좋다 / 나쁘다 | chất | chất lượng tốt / kém
품질 | phẩm chất | chất lượng
색상이 진하다 / 연하다 | sắc tướng | màu đậm / nhạt
어둡다 |  | tối
무난하다 | vô nan | nhã nhặn, dễ mặc
유행에 뒤떨어지다 |  | lỗi mốt
유행이 지나다 |  | hết mốt
유행을 타다 |  | phụ thuộc vào mốt
불만 | bất mãn | sự không hài lòng
# Mua sắm, đổi trả và thanh toán
인터넷 쇼핑 |  | mua sắm qua mạng
홈쇼핑 |  | mua sắm qua tivi
상품 | thương phẩm | hàng hóa, sản phẩm
구입하다 | cấu nhập | mua
판매하다 | phán mại | bán
소비자 | tiêu phí giả | người tiêu dùng
배송하다 | phối tống | giao hàng
배송료 | phối tống liệu | phí giao hàng
반품하다 | phản phẩm | trả lại hàng
교환권 | giao hoán khoán | phiếu đổi hàng
결제하다 | quyết tế | thanh toán
일시불 | nhất thời phất | trả một lần
할부 | cát phú | trả góp
포인트 |  | điểm tích lũy
적립하다 | tích lập | tích lũy (điểm)
보장하다 | bảo chướng | bảo đảm
주방용품 | trù phòng dụng phẩm | đồ dùng nhà bếp
창립 | sáng lập | sự thành lập (công ty)
여가 시간 | dư hạ | thời gian rảnh
실수 | thất thủ | sai sót, lỗi
# Từ bổ sung
고객 | cố khách | khách hàng
물품 | vật phẩm | đồ, hàng
표시 | biểu thị | sự ghi, hiển thị
이내 | dĩ nội | trong vòng
불가능하다 | bất khả năng | không thể
필요성 | tất yếu tính | sự cần thiết
팔리다 |  | được bán
(물건이) 다 나가다 |  | bán hết
그래도 |  | dù vậy
맞이하다 |  | đón (dịp)
N일간 | gian | trong N ngày
천국 | thiên quốc | thiên đường
싼값 |  | giá rẻ
책임지다 | trách nhiệm | chịu trách nhiệm
옷가게 |  | cửa hàng quần áo
보름 |  | nửa tháng
방송 | phóng tống | chương trình (truyền hình)
현대인 | hiện đại nhân | người hiện đại
결정하다 | quyết định | quyết định
사랑을 받다 |  | được yêu thích
생활용품 | sinh hoạt dụng phẩm | đồ dùng sinh hoạt
티켓 |  | vé
차이 | sai dị | sự khác biệt
멈추다 |  | dừng lại
세트 |  | bộ
종 | chủng | loại
양 | lượng | lượng
요구하다 | yêu cầu | yêu cầu
만약 | vạn nhược | nếu
방식 | phương thức | cách thức
등장 | đăng tràng | sự xuất hiện
나타나다 |  | xuất hiện
증가 | tăng gia | sự gia tăng
조사 | điều tra | cuộc điều tra
구매 | cấu mãi | việc mua
부담감 | phụ đảm cảm | cảm giác gánh nặng
줄어들다 |  | giảm đi
과소비 | quá tiêu phí | tiêu xài quá mức
충동구매 | xung động cấu mãi | mua theo cảm hứng
원인 | nguyên nhân | nguyên nhân
영향을 주다 | ảnh hưởng | ảnh hưởng đến
비밀번호 | bí mật phiên hiệu | mật khẩu
입력하다 | nhập lực | nhập (dữ liệu)
택배 | trạch phối | chuyển phát tận nhà
보급되다 | phổ cập | được phổ biến
머지않다 |  | không còn xa
= 5 | 요리 | Nấu ăn
# Các loại món ăn
한식 | Hàn thực | món Hàn
양식 | dương thực | món Âu
중식 | Trung thực | món Trung Quốc
분식 | phấn thực | món làm từ bột (mì, bánh…)
탕 | thang | canh hầm
볶음 |  | món xào
조림 |  | món kho, rim
찜 |  | món hấp, om
구이 |  | món nướng
설렁탕 |  | canh xương bò hầm
장조림 | tương | thịt bò rim xì dầu
두부조림 | đậu phụ | đậu phụ rim
갈비찜 |  | sườn om
아귀찜 |  | cá vây chân hấp cay
멸치볶음 |  | cá cơm xào
오징어볶음 |  | mực xào
순두부찌개 | thuần đậu phụ | canh đậu phụ non
생선조림 | sinh tiên | cá kho
계란찜 | kê noãn | trứng hấp
호박전 | tiễn | bí rán bột
# Cách chế biến
다지다 |  | băm
버무리다 |  | trộn đều (với gia vị)
절이다 |  | ướp muối
볶다 |  | xào, rang
찌다 |  | hấp
삶다 |  | luộc
조리다 |  | kho, rim
두르다 |  | tráng (dầu)
튀기다 |  | chiên ngập dầu
불리다 |  | ngâm (cho nở)
깎다 |  | gọt
껍질 |  | vỏ
벗기다 |  | bóc (vỏ)
채썰다 |  | thái sợi
끼우다 |  | xiên, cài vào
달구다 |  | làm nóng (chảo)
주무르다 |  | bóp, nắn
배다 |  | ngấm
(고기를) 재다 |  | ướp (thịt)
익히다 |  | nấu chín
반죽하다 |  | nhào bột
싸 먹다 |  | cuốn ăn
밥을 짓다 |  | nấu cơm
빼놓다 |  | bỏ ra, bỏ sót
(기름이) 튀다 |  | (dầu) bắn
데다 |  | bị bỏng
# Vị và nêm nếm
맛이 나다 |  | có vị
맛을 보다 |  | nếm
입맛에 맞다 |  | hợp khẩu vị
간을 하다 |  | nêm (mặn nhạt)
간을 보다 |  | nếm độ mặn nhạt
간이 맞다 |  | vừa miệng
달콤하다 |  | ngọt ngào, ngọt dịu
담백하다 | đạm bạch | thanh, không ngấy
독특하다 | độc đặc | độc đáo, lạ
든든하다 |  | no lâu, chắc bụng
질기다 |  | dai
바삭하다 |  | giòn
향 | hương | mùi thơm
단맛 · 매운맛 |  | vị ngọt · vị cay
# Nguyên liệu, gia vị
간장 | tương | xì dầu
고춧가루 |  | bột ớt
고추장 양념 | dược niệm | gia vị tương ớt
깨소금 |  | muối vừng
참기름 |  | dầu vừng
후춧가루 |  | hạt tiêu xay
물엿 |  | mạch nha (siro)
마늘 |  | tỏi
양파 | dương | hành tây
파 · 대파 | đại | hành · hành boa-rô
당근 |  | cà rốt
무 |  | củ cải
버섯 |  | nấm
피망 |  | ớt chuông
콩 |  | đậu
당면 | đường miến | miến
어묵 |  | chả cá
해물 | hải vật | hải sản
견과 | kiên quả | các loại hạt
멥쌀 |  | gạo tẻ
찹쌀 |  | gạo nếp
쇠고기 · 소고기 |  | thịt bò
돼지고기 |  | thịt lợn
오징어 |  | mực
멸치 |  | cá cơm
새우 |  | tôm
계란 | kê noãn | trứng gà
감자 |  | khoai tây
호박 |  | bí
밀가루 |  | bột mì
쌀가루 |  | bột gạo
숙주 |  | giá đỗ
상추 |  | xà lách
깻잎 |  | lá vừng
나물 |  | rau trộn
육수 | nhục thủy | nước dùng
국물 |  | nước canh
소스 |  | nước sốt
양념장 | dược niệm tương | nước sốt gia vị
젓갈 |  | mắm
주재료 | chủ tài liệu | nguyên liệu chính
부재료 | phụ tài liệu | nguyên liệu phụ
등뼈 |  | xương sống
배즙 | lê trấp | nước ép lê
청주 | thanh tửu | rượu gạo trong (rượu nấu ăn)
# Dụng cụ, dinh dưỡng và từ khác
프라이팬 |  | chảo
칼 |  | dao
오븐 |  | lò nướng
꼬치 |  | que xiên; món xiên
큰술 · 작은술 |  | thìa canh · thìa cà phê
영양 | dinh dưỡng | dinh dưỡng
단백질 | đản bạch chất | chất đạm
지방 | chi phương | chất béo
성분 | thành phần | thành phần
칼로리 |  | calo
섭취하다 | nhiếp thủ | hấp thụ, ăn vào
발효 | phát diếu | sự lên men
특유 | đặc hữu | đặc trưng riêng
풍부하다 | phong phú | phong phú, dồi dào
매력적 | mị lực đích | hấp dẫn
도전하다 | khiêu chiến | thử sức
변신 | biến thân | sự biến đổi
현대화 | hiện đại hóa | hiện đại hóa
궁중 | cung trung | cung đình
찰떡궁합 | cung hợp | hợp nhau tuyệt vời
효심 | hiếu tâm | lòng hiếu thảo
카네이션 |  | hoa cẩm chướng
# Từ bổ sung
맛집 |  | quán ngon
메뉴판 |  | thực đơn
음식점 | ẩm thực điếm | quán ăn
만두 | man đầu | bánh bao, sủi cảo
주요 | chủ yếu | chính, chủ yếu
크기 |  | kích thước
조리법 | điều lý pháp | cách chế biến
라이스 페이퍼 |  | bánh tráng
약간 | nhược can | một chút, hơi
골고루 |  | đều, đủ các loại
적당히 | thích đáng | vừa phải
먹음직스럽다 |  | trông ngon mắt
전문가 | chuyên môn gia | chuyên gia
연구소장 | nghiên cứu sở trưởng | viện trưởng
세계인 | thế giới nhân | người trên thế giới
세계화 | thế giới hóa | toàn cầu hóa
퓨전 요리 |  | món ăn kết hợp
결합되다 | kết hợp | được kết hợp
건강식품 | kiện khang thực phẩm | thực phẩm tốt cho sức khỏe
대표적 | đại biểu đích | tiêu biểu
가슴살 |  | thịt ức
야채 | dã thái | rau
육류 | nhục loại | các loại thịt
보리 |  | lúa mạch
잡곡밥 | tạp cốc | cơm ngũ cốc
팥 |  | đậu đỏ
된장국 · 콩나물국 |  | canh tương · canh giá
깍두기 · 오이김치 · 파김치 |  | kim chi củ cải · dưa chuột · hành
컵라면 |  | mì cốc
사이다 |  | nước ngọt có ga
커피를 타다 |  | pha cà phê
대접하다 | đãi tiếp | mời, đãi (ăn)
얹다 |  | đặt lên trên
접다 |  | gấp
채우다 |  | điền vào, làm đầy
살리다 |  | làm sống lại; làm nổi bật
느낌 |  | cảm giác
실패하다 | thất bại | thất bại
아이디어 |  | ý tưởng
힘을 쏟다 |  | dồn sức
코너 |  | chuyên mục
계산기 | kế toán khí | máy tính (bỏ túi)
뜻 |  | nghĩa
기억에 남다 |  | đọng lại trong ký ức
이 밖에 |  | ngoài ra
뭐니 뭐니 해도 |  | dù gì đi nữa
= 6 | 은행 | Ngân hàng
# Tiền và chi tiêu
동전 | đồng tiền | tiền xu
지폐 | chỉ tệ | tiền giấy
수표 | thủ phiếu | séc, ngân phiếu
천 원짜리 |  | tờ (loại) 1.000 won
잔돈 |  | tiền lẻ
저금통 | trữ kim đồng | ống tiết kiệm
절반 | chiết bán | một nửa
수입 | thu nhập | thu nhập, khoản thu
지출 | chi xuất | chi tiêu, khoản chi
가계부 | gia kế bộ | sổ chi tiêu gia đình
용돈 기입장 | ký nhập trướng | sổ ghi tiền tiêu vặt
함부로 |  | bừa bãi, tùy tiện
저축 | trữ súc | sự tiết kiệm (tiền)
저금하다 | trữ kim | để dành tiền
절약하다 | tiết ước | tiết kiệm (chi tiêu)
# Ở quầy giao dịch
도장 | đồ chương | con dấu
신분증 | thân phận chứng | giấy tờ tùy thân
계좌 번호 | kế tọa phiên hiệu | số tài khoản
현금자동입출금기 | hiện kim tự động nhập xuất kim cơ | máy rút tiền tự động
번호표 | phiên hiệu phiếu | phiếu số thứ tự
뽑다 |  | rút, lấy (phiếu)
작성하다 | tác thành | viết, điền (giấy tờ)
복사하다 | phức tả | sao chụp
사인하다 |  | ký tên
지로용지 | dụng chỉ | giấy báo thu (tiền điện, nước…)
예금주 | dự kim chủ | chủ tài khoản
영업시간 | doanh nghiệp thời gian | giờ giao dịch
# Nghiệp vụ ngân hàng
입금 | nhập kim | nạp tiền (vào tài khoản)
출금 | xuất kim | rút tiền
계좌 이체 | kế tọa di thế | chuyển khoản
잔액 조회 | tàn ngạch chiếu hội | tra số dư
통장 정리 | chỉnh lý | cập nhật sổ
예금하다 | dự kim | gửi tiền
송금하다 | tống kim | chuyển tiền
대출하다 | thải xuất | vay tiền
갚다 |  | trả (nợ)
통장을 개설하다 | khai thiết | mở tài khoản
적금을 들다 | tích kim | gửi tiết kiệm định kỳ
수수료를 내다 | thủ số liệu | trả phí dịch vụ
공과금 | công khóa kim | tiền điện, nước, thuế…
공과금을 내다 |  | nộp tiền điện, nước…
자동 이체를 하다 |  | chuyển khoản tự động
자동 납부 | nạp phó | nộp tiền tự động
인터넷 뱅킹을 하다 |  | giao dịch qua mạng
텔레뱅킹을 하다 |  | giao dịch qua điện thoại
동전을 교환하다 |  | đổi tiền xu
# Mất thẻ, mất sổ
분실 | phân thất | sự đánh mất
분실 신고 | thân cáo | báo mất
도둑맞다 |  | bị trộm
정지하다 | đình chỉ | dừng, khóa (thẻ)
재발급 | tái phát cấp | cấp lại
오류 | ngộ mậu | lỗi
# Từ bổ sung
거래 | khứ lai | giao dịch
거래 명세표 | minh tế biểu | phiếu giao dịch
금액 | kim ngạch | số tiền
지점 | chi điếm | chi nhánh
현금 지급 | chi cấp | rút tiền mặt
(4)자리 |  | (4) chữ số
환율 | hoán suất | tỉ giá
환전소 | hoán tiền sở | quầy đổi tiền
여행자 수표 |  | séc du lịch
상품권 | thương phẩm khoán | phiếu quà tặng
복권 | phúc khoán | xổ số
세금 | thuế kim | tiền thuế
공공요금 | công cộng liệu kim | phí dịch vụ công
대금 | đại kim | tiền thanh toán
매월 | mỗi nguyệt | hằng tháng
교통비 | giao thông phí | tiền đi lại
등록 번호 | đăng lục | số đăng ký
사용자 | sử dụng giả | người dùng
서명 | thự danh | chữ ký
화면 | họa diện | màn hình
꺼내다 |  | lấy ra
켜지다 |  | được bật (máy)
수첩 | thủ thiếp | sổ tay
남다 |  | còn lại, thừa
똑같다 |  | giống hệt
따로 |  | riêng
각각 | các các | từng cái, mỗi
훨씬 |  | hơn hẳn
한참 |  | một lúc lâu
부지런히 |  | chăm chỉ
유용하다 | hữu dụng | hữu ích
계획적 | kế hoạch đích | có kế hoạch
소비 | tiêu phí | sự tiêu dùng
저축왕 | trữ súc vương | vua tiết kiệm
선정하다 | tuyển định | chọn ra
성인 | thành nhân | người trưởng thành
충치 | trùng xỉ | sâu răng
몸살 |  | ê ẩm mình mẩy
설거지 |  | rửa bát
유리컵 | lưu ly | cốc thủy tinh
센터 |  | trung tâm
목적 | mục đích | mục đích
설립 | thiết lập | sự thành lập
운영하다 | vận doanh | điều hành, vận hành
특수 | đặc thù | đặc biệt
기본적 | cơ bản đích | cơ bản
이외 | dĩ ngoại | ngoài
국가 | quốc gia | nhà nước, quốc gia
중앙은행 | trung ương ngân hàng | ngân hàng trung ương
화폐 | hóa tệ | tiền tệ
발권하다 | phát khoán | phát hành (tiền)
조절하다 | điều tiết | điều chỉnh
산업 | sản nghiệp | công nghiệp, ngành
발전 | phát triển | sự phát triển
기업 | xí nghiệp | doanh nghiệp
축산업 · 수산업 | súc sản nghiệp · thủy sản nghiệp | chăn nuôi · thủy sản
종사하다 | tòng sự | làm (trong ngành)
제외하다 | trừ ngoại | trừ ra
달러 |  | đô la
세다 |  | đếm
창구 | song khẩu | quầy giao dịch
평일 | bình nhật | ngày thường
= 7 | 성격 | Tính cách
# Tính cách
착하다 |  | hiền lành, tốt bụng
명랑하다 | minh lãng | vui vẻ, tươi tắn
얌전하다 |  | nhu mì, điềm đạm
차분하다 |  | điềm tĩnh, bình tĩnh
시원시원하다 |  | xởi lởi, dứt khoát
성격이 급하다 | cấp | nóng vội
고집이 세다 | cố chấp | cứng đầu, bướng bỉnh
신중하다 | thận trọng | thận trọng
적극적이다 | tích cực đích | tích cực, chủ động
소극적이다 | tiêu cực đích | thụ động, rụt rè
사교적이다 | xã giao đích | hòa đồng, giỏi giao tiếp
내성적이다 | nội tỉnh đích | hướng nội
외향적이다 | ngoại hướng đích | hướng ngoại
긍정적이다 | khẳng định đích | lạc quan, nhìn mặt tốt
성실하다 | thành thực | chăm chỉ, chân thành
자유롭다 | tự do | tự do, thoải mái
# Đặc điểm của con người
재주가 많다 |  | nhiều tài
유머 감각이 있다 | cảm giác | có khiếu hài hước
믿음직하다 |  | đáng tin cậy
이해심이 많다 | lý giải tâm | hay thông cảm, bao dung
말이 많다 |  | nói nhiều
정이 많다 | tình | giàu tình cảm
생각이 깊다 |  | suy nghĩ sâu sắc
책임감이 강하다 | trách nhiệm cảm · cường | có trách nhiệm cao
주장이 강하다 | chủ trương | chính kiến mạnh
감정이 풍부하다 | cảm tình | giàu cảm xúc
호기심 | hiếu kỳ tâm | sự tò mò
유능하다 | hữu năng | có năng lực
합리적이다 | hợp lý đích | hợp lý
분석적이다 | phân tích đích | có óc phân tích
계산적이다 | kế toán đích | tính toán, so đo
자기중심적 | tự kỷ trung tâm đích | lấy mình làm trung tâm
# Thành ngữ với bộ phận cơ thể
눈이 높다 |  | kén chọn, tiêu chuẩn cao
발이 넓다 |  | quen biết rộng
입이 무겁다 |  | kín miệng
입이 가볍다 |  | bép xép, không giữ bí mật
귀가 얇다 |  | cả tin, dễ nghe theo
콧대가 높다 |  | kiêu ngạo
# Hoạt động và con người
격려하다 | kích lệ | động viên
칭찬하다 | xưng tán | khen
긴장하다 | khẩn trương | căng thẳng, hồi hộp
(일에) 집중하다 | tập trung | tập trung
참다 |  | chịu đựng, nhịn
추진하다 | thôi tiến | xúc tiến, thúc đẩy
화해하다 | hòa giải | làm lành
결석하다 | khuyết tịch | vắng mặt, nghỉ học
지도자 | chỉ đạo giả | người lãnh đạo
학과 대표 | học khoa đại biểu | đại diện khoa
소년소녀가장 | thiếu niên thiếu nữ gia trưởng | trẻ em làm trụ cột gia đình
혈액형 | huyết dịch hình | nhóm máu
운동선수 | vận động tuyển thủ | vận động viên
대화 | đối thoại | cuộc trò chuyện
비밀 | bí mật | bí mật
바느질 |  | may vá
# Từ bổ sung
특성 | đặc tính | đặc tính
장단점 | trường đoản điểm | ưu nhược điểm
부럽다 |  | ghen tị, thèm muốn
부러워하다 |  | (ai đó) ghen tị, ngưỡng mộ
목소리 |  | giọng nói
주위 | chu vi | xung quanh
사실 | sự thực | sự thật; thật ra
타고나다 |  | bẩm sinh, trời phú
당장 | đương trường | ngay lập tức
형제 | huynh đệ | anh em
화를 내다 |  | nổi giận
용서하다 | dung thứ | tha thứ
교육 | giáo dục | sự giáo dục, đào tạo
자신감 | tự tín cảm | sự tự tin
없이 |  | mà không có
똑같이 |  | giống hệt
정치가 | chính trị gia | chính trị gia
과학자 | khoa học giả | nhà khoa học
공통적 | cộng thông đích | chung
마르다 |  | gầy
힘 |  | sức, sức mạnh
따르다 |  | theo, đi theo
일반적 | nhất ban đích | thông thường
누구든지 · 무엇이든지 |  | bất cứ ai · bất cứ cái gì
배경 | bối cảnh | bối cảnh
가족주의 | gia tộc chủ nghĩa | chủ nghĩa gia đình
농경 | nông canh | trồng trọt
정착 | định trước | định cư
합치다 |  | hợp lại
구분 | khu phân | sự phân chia
씨앗 |  | hạt giống
뿌리다 |  | gieo, rắc
수확 | thu hoạch | thu hoạch
농사 | nông sự | việc đồng áng
산업화 | sản nghiệp hóa | công nghiệp hóa
이후 | dĩ hậu | sau đó, từ sau
진행되다 | tiến hành | được tiến hành, diễn ra
즉 | tức | tức là
종종 |  | thỉnh thoảng
다행 | đa hạnh | sự may mắn
= 8 | 실수 | Sai sót, nhầm lẫn
# Sai sót, sự cố
잘못하다 |  | làm sai, có lỗi
쏟다 |  | làm đổ (nước…)
찢다 |  | xé
떨어뜨리다 |  | đánh rơi
떨어지다 |  | rơi, rớt
깨뜨리다 |  | làm vỡ
젖다 |  | bị ướt
문제가 생기다 | vấn đề | xảy ra vấn đề
착각하다 | thác giác | nhầm tưởng
헷갈리다 |  | lẫn lộn, nhầm lẫn
이상하다 | dị thường | lạ, kỳ lạ
어쩔 수 없다 |  | đành chịu, không còn cách nào
# Xin lỗi và quy tắc ứng xử
사과하다 | tạ quá | xin lỗi
변명하다 | biện minh | thanh minh, biện minh
핑계를 대다 |  | viện cớ
화가 풀리다 |  | nguôi giận
부끄럽다 |  | xấu hổ
두려워하다 |  | sợ, e ngại
돌려주다 |  | trả lại
벌금을 내다 | phạt kim | nộp tiền phạt
반말 | bán | lời nói trống không, nói thân mật
성 | tính | họ
경로석 | kính lão tịch | ghế dành cho người già
데이트 신청을 하다 | thân thỉnh | mời hẹn hò
# Trí nhớ
깜빡하다 |  | quên mất (trong chốc lát)
건망증이 있다 | kiện vong chứng | hay quên, đãng trí
생각이 나다 |  | nhớ ra
명심하다 | minh tâm | ghi nhớ, khắc ghi
곰곰이 |  | kỹ càng (suy nghĩ)
미리 |  | trước, sẵn
반복하다 | phản phục | lặp lại
살펴보다 |  | xem xét kỹ
# Từ khác
보고하다 | báo cáo | báo cáo
과제 | khóa đề | bài tập, đề tài
증명사진 | chứng minh tả chân | ảnh thẻ
강력 접착제 | cường lực tiếp trước tễ | keo siêu dính
떼다 |  | bóc ra, gỡ ra
발명품 | phát minh phẩm | sản phẩm phát minh
위대하다 | vĩ đại | vĩ đại
지름길 |  | đường tắt
# Từ bổ sung
발명 | phát minh | sự phát minh
접착력 | tiếp trước lực | độ bám dính
아랫사람 |  | người dưới
직위 | chức vị | chức vụ
계급 | giai cấp | cấp bậc
존중하다 | tôn trọng | tôn trọng
인정하다 | nhận định | thừa nhận
폐를 끼치다 | tệ | làm phiền
고개를 숙이다 |  | cúi đầu
머리를 긁적거리다 |  | gãi đầu
혼나다 |  | bị mắng
잠이 들다 |  | ngủ thiếp đi
자꾸 |  | cứ, mãi
그만 |  | thôi, (dừng) lại
오히려 |  | ngược lại, trái lại
의도하다 | ý đồ | cố ý, có ý định
달력 |  | lịch
바닥 |  | sàn nhà
울리다 |  | reo, kêu (chuông)
모니터 |  | màn hình máy tính
메모지 |  | giấy ghi chú
시험지 | thí nghiệm chỉ | giấy thi
성공적 | thành công đích | thành công
공사 중 | công sự | đang thi công
= 9 | 이사 | Chuyển nhà
# Loại nhà và tiện nghi
개인 주택 | cá nhân trú trạch | nhà riêng
연립주택 | liên lập trú trạch | nhà liên kế nhiều hộ
다세대주택 | đa thế đại trú trạch | nhà nhiều hộ
원룸 |  | phòng khép kín một gian
고시원 | khảo thí viện | phòng trọ nhỏ (cho người ôn thi)
주택가 | trú trạch nhai | khu dân cư
신축 | tân trúc | mới xây
남향집 | nam hướng | nhà hướng Nam
마당 |  | sân
보일러 |  | nồi hơi, lò sưởi
개별 난방 | cá biệt noãn phòng | sưởi riêng từng nhà
중앙 난방 | trung ương noãn phòng | sưởi trung tâm
전망 | triển vọng | tầm nhìn, quang cảnh
넓이 |  | diện tích
편의 시설 | tiện nghi thi thiết | tiện ích
주변 환경 | chu biên hoàn cảnh | môi trường xung quanh
# Tìm và thuê nhà
부동산 소개소 | bất động sản thiệu giới sở | văn phòng bất động sản
중개소 | trung giới sở | văn phòng môi giới
집을 구하다 |  | tìm nhà
집이 나가다 |  | nhà đã có người thuê, mua
전세 | truyền thế | thuê nhà bằng tiền cọc lớn (không trả tiền tháng)
전세금 | truyền thế kim | tiền thuê kiểu 전세
매매 | mại mãi | mua bán (nhà)
집주인 |  | chủ nhà
계약하다 | khế ước | ký hợp đồng
계약서 |  | bản hợp đồng
계약금 |  | tiền đặt cọc hợp đồng
잔금을 치르다 | tàn kim | trả nốt tiền còn lại
관리비 | quản lý phí | phí quản lý
난방비 | noãn phòng phí | tiền sưởi
저렴하다 | đê liêm | rẻ, phải chăng
역세권 | dịch thế quyển | khu gần ga tàu điện
도보 | đồ bộ | đi bộ
# Chuyển nhà
이삿짐 |  | đồ đạc chuyển nhà
이삿짐센터 |  | công ty dịch vụ chuyển nhà
포장 이사 | bao trang | chuyển nhà trọn gói
이사 비용 |  | chi phí chuyển nhà
짐을 싣다 |  | chất đồ lên xe
짐을 옮기다 |  | chuyển đồ
짐을 풀다 |  | dỡ đồ
짐을 정리하다 |  | sắp xếp đồ
파손되다 | phá tổn | bị hư hỏng
분실되다 | phân thất | bị thất lạc
전액 배상 | toàn ngạch bồi thường | bồi thường toàn bộ
보험 가입 | bảo hiểm gia nhập | tham gia bảo hiểm
안심하다 | an tâm | yên tâm
제공하다 | đề cung | cung cấp
부담을 줄이다 | phụ đảm | giảm gánh nặng
해결되다 | giải quyết | được giải quyết
# Tiệc tân gia
집들이 |  | tiệc tân gia
떡을 돌리다 |  | mời bánh tteok (cho hàng xóm)
관습 | quán tập | phong tục
세제 | tẩy tễ | chất tẩy rửa
가루비누 |  | xà phòng bột
거품 |  | bọt
사라지다 |  | biến mất
한가하다 | nhàn hạ | rảnh rỗi
# Từ bổ sung
수리 | tu lý | sửa chữa
이웃집 |  | nhà hàng xóm
맡기다 |  | giao, gửi
의견 | ý kiến | ý kiến
방음 | phòng âm | cách âm
동네 |  | khu phố, xóm
위층 |  | tầng trên
햇볕이 들다 |  | có nắng chiếu vào
물이 새다 |  | bị dột, rò nước
습기 | thấp khí | hơi ẩm
문제점 | vấn đề điểm | điểm có vấn đề
이미 |  | đã (rồi)
친지 | thân tri | người thân quen
부자 | phú giả | người giàu
액운 | ách vận | vận xui
복 | phúc | phúc
고사를 지내다 | cáo tự | cúng (cầu may)
농악 | nông nhạc | nhạc nông dân
장만하다 |  | sắm sửa, chuẩn bị
술술 |  | trôi chảy, suôn sẻ
담기다 |  | được chứa, được gửi gắm
재산 | tài sản | tài sản
늘어나다 |  | tăng lên
기쁨 |  | niềm vui
이것저것 |  | cái này cái kia
대부분 | đại bộ phận | phần lớn
사무용품 | sự vụ dụng phẩm | văn phòng phẩm
언제쯤 |  | khoảng khi nào
찾아가다 |  | tìm đến
관리 사무소 | quản lý sự vụ sở | ban quản lý (chung cư)
주민 | trú dân | cư dân
일반 이사 |  | chuyển nhà thông thường
이삿날 |  | ngày chuyển nhà
= 10 | 여행 | Du lịch
# Loại hình du lịch
수학여행 | tu học lữ hành | chuyến tham quan học tập (của trường)
패키지여행 |  | du lịch trọn gói (theo tour)
자유 여행 | tự do lữ hành | du lịch tự túc
크루즈 여행 |  | du lịch bằng tàu biển
골프 여행 |  | du lịch chơi gôn
테마 여행 |  | du lịch theo chủ đề
현장 학습 | hiện trường học tập | học tập thực tế
야외 | dã ngoại | ngoài trời, dã ngoại
드라이브 |  | lái xe đi dạo
캠핑 |  | cắm trại
캠프 |  | trại (hoạt động cắm trại)
등반 | đăng phàn | leo núi
# Địa điểm du lịch
초원 | thảo nguyên | thảo nguyên
국립공원 | quốc lập công viên | vườn quốc gia
유적지 | di tích địa | khu di tích
사찰 | tự sát | chùa
온천 | ôn tuyền | suối nước nóng
계곡 | khê cốc | khe suối, thung lũng
놀이공원 |  | công viên giải trí
놀이기구 |  | trò chơi (ở công viên giải trí)
사막 | sa mạc | sa mạc
델타 · 삼각주 | tam giác châu | vùng châu thổ
석회암 동굴 | thạch hôi nham động quật | hang đá vôi
세계 문화유산 | thế giới văn hóa di sản | di sản văn hóa thế giới
자연 유산 | tự nhiên di sản | di sản thiên nhiên
곡창지대 | cốc thương địa đới | vựa lúa
해수욕 | hải thủy dục | tắm biển
해변 | hải biên | bờ biển
나룻배 |  | đò
수상 시장 | thủy thượng thị trường | chợ nổi
과수원 | quả thụ viên | vườn cây ăn quả
농장 | nông trường | trang trại
명소 | danh sở | danh thắng, địa điểm nổi tiếng
고도 | cổ đô | cố đô
탑 | tháp | tháp
북부 · 중부 · 남부 | bắc bộ · trung bộ · nam bộ | miền Bắc · Trung · Nam
# Lịch trình và thủ tục
일정을 짜다 | nhật trình | lên lịch trình
일정표 | nhật trình biểu | bảng lịch trình
출국하다 | xuất quốc | xuất cảnh
입국하다 | nhập quốc | nhập cảnh
항공권 | hàng không khoán | vé máy bay
왕복 | vãng phục | khứ hồi
여행자 보험 | lữ hành giả bảo hiểm | bảo hiểm du lịch
숙박 시설 | túc bạc thi thiết | cơ sở lưu trú
숙박비 | túc bạc phí | tiền ở
성수기 | thịnh nhu kỳ | mùa cao điểm
비수기 | phi nhu kỳ | mùa thấp điểm
당일 | đương nhật | trong ngày, ngày hôm đó
동반 | đồng bạn | đi cùng, kèm theo
동행(인) | đồng hành nhân | người đi cùng
이동 수단 | di động thủ đoạn | phương tiện di chuyển
교통편 | giao thông tiện | phương tiện đi lại
운전면허 | vận chuyển miễn hứa | bằng lái xe
인원 | nhân viên | số người
1인당 | nhất nhân đương | mỗi người
대인 · 소인 | đại nhân · tiểu nhân | người lớn · trẻ em (giá vé)
어린이 |  | trẻ em
별도 | biệt đồ | (tính) riêng
규정 | quy định | quy định
반액 | bán ngạch | nửa giá
# Từ khác
일교차 | nhật giảo sai | chênh lệch nhiệt độ ngày đêm
자외선 차단제 | tử ngoại tuyến già đoạn tễ | kem chống nắng
입술 보호제 | bảo hộ tễ | son dưỡng môi
양산 | dương tản | ô che nắng
피로 회복 | bì lao hồi phục | hồi phục sức khỏe, hết mệt mỏi
인기를 끌다 |  | thu hút, được ưa chuộng
뽑히다 |  | được chọn
현지 | hiện địa | địa phương (nơi đến)
# Từ bổ sung
유적 | di tích | di tích
왕조 | vương triều | triều đại
시대 | thời đại | thời đại
당시 | đương thời | lúc đó, thời đó
궁 | cung | cung (điện)
왕 | vương | vua
조선 | Triều Tiên | (triều đại) Joseon
신라 | Tân La | (vương quốc) Silla
세종 대왕 | Thế Tông đại vương | vua Sejong
경복궁 | Cảnh Phúc cung | cung Gyeongbok
역사적 | lịch sử đích | mang tính lịch sử
본부 | bản bộ | trụ sở, sở chỉ huy
기념물 | kỷ niệm vật | công trình kỷ niệm
건축물 | kiến trúc vật | công trình kiến trúc
기암괴석 | kỳ nham quái thạch | đá núi hình thù kỳ lạ
명작 | danh tác | kiệt tác
조각품 | điêu khắc phẩm | tác phẩm điêu khắc
마치 |  | như thể, giống như
공기 | không khí | không khí
햇빛 |  | ánh nắng
추위 |  | cái lạnh
내내 |  | suốt
하류 | hạ lưu | hạ lưu
이루다 |  | tạo thành
남서부 | nam tây bộ | vùng tây nam
열대 | nhiệt đới | nhiệt đới
연인 | luyến nhân | người yêu, cặp đôi
막국수 |  | mì kiều mạch (món của Gangwon)
열차 | liệt xa | tàu hỏa
차량 | xa lượng | xe cộ
석식 | tịch thực | bữa tối
식사비 | thực sự phí | tiền ăn
여행비 | lữ hành phí | chi phí du lịch
입장권 | nhập trường khoán | vé vào cửa
숙박권 | túc bạc khoán | phiếu lưu trú
할인하다 | cát dẫn | giảm giá
인원수 | nhân viên số | số lượng người
적당하다 | thích đáng | phù hợp
기본 | cơ bản | cơ bản
돌아보다 |  | đi xem một vòng
떠오르다 |  | hiện lên (trong đầu)
컴퓨터 그래픽 |  | đồ họa máy tính
패턴 |  | kiểu, khuôn mẫu
생활 수준 | sinh hoạt thủy chuẩn | mức sống
핵가족 | hạch gia tộc | gia đình hạt nhân
효도 여행 | hiếu đạo | chuyến du lịch báo hiếu
직장인 | chức trường nhân | người đi làm
정해지다 | định | được định sẵn
끼리 |  | (cùng nhóm) với nhau
에어텔 |  | tour vé máy bay + khách sạn
= 11 | 고민 | Nỗi lo, trăn trở
# Nỗi lo, mâu thuẫn
고민이 생기다 |  | nảy sinh nỗi lo
갈등 | cát đằng | mâu thuẫn, xung đột
갈등이 생기다 |  | nảy sinh mâu thuẫn
갈등을 겪다 |  | trải qua mâu thuẫn
갈등을 극복하다 | khắc phục | vượt qua mâu thuẫn
스트레스가 쌓이다 |  | căng thẳng dồn nén
불면증 | bất miên chứng | chứng mất ngủ
우울증 | ưu uất chứng | chứng trầm cảm
심각하다 | thâm khắc | nghiêm trọng
부적응 | bất thích ứng | không thích nghi
부딪치다 |  | va chạm, đối mặt
떨치다 |  | rũ bỏ, gạt bỏ
# Cảm xúc
초조하다 | tiêu táo | sốt ruột, bồn chồn
긴장되다 | khẩn trương | thấy hồi hộp, căng thẳng
두렵다 |  | sợ, lo sợ
불안하다 | bất an | bất an
# Tư vấn
상담 센터 | tương đàm | trung tâm tư vấn
상담사 | tương đàm sư | chuyên viên tư vấn
조언을 구하다 | trợ ngôn | xin lời khuyên
털어놓다 |  | giãi bày, tâm sự
권하다 | khuyến | khuyên, mời
의논하다 | nghị luận | bàn bạc
사연 | sự duyên | câu chuyện, tâm sự
심리 | tâm lý | tâm lý
전문적 | chuyên môn đích | mang tính chuyên môn
사이버 |  | (trên) mạng
기법 | kỹ pháp | phương pháp, kỹ thuật
눈높이 |  | tầm mắt, góc nhìn (mức hiểu biết)
# Các loại vấn đề
진로 문제 | tiến lộ | vấn đề định hướng tương lai
이성 문제 | dị tính | chuyện tình cảm nam nữ
인간관계 문제 | nhân gian quan hệ | vấn đề quan hệ với mọi người
취업 문제 | tựu nghiệp | vấn đề việc làm
경제적 문제 | kinh tế đích | vấn đề tiền bạc
가정 문제 · 집안 문제 | gia đình | vấn đề gia đình
학업 문제 | học nghiệp | vấn đề học tập
# Tuyển dụng, phát triển bản thân
경쟁 | cạnh tranh | cạnh tranh
채용 | thái dụng | tuyển dụng
자격 | tư cách | tư cách, điều kiện
유리하다 | hữu lợi | có lợi
역할을 맡다 | dịch cát | đảm nhận vai trò
관리 | quản lý | quản lý
개발하다 | khai phát | phát triển (năng lực, sản phẩm)
반영하다 | phản ánh | phản ánh
반응 | phản ứng | phản ứng
관련되다 | quan liên | có liên quan
구분되다 | khu phân | được phân chia
평범하다 | bình phàm | bình thường
이미지 |  | hình ảnh, ấn tượng
폭넓다 | bức | rộng rãi
# Từ khác
때로 |  | đôi khi
저절로 |  | tự nhiên, tự động
제대로 |  | đúng cách, cho ra hồn
떠올리다 |  | nhớ lại, gợi lại
푹 빠지다 |  | say mê, mê mẩn
힘내다 |  | cố lên
# Lối nói thân mật (반말)
내 (= 나의) · 내가 |  | của tôi · tôi (làm chủ ngữ)
너 · 네 (= 너의) · 네가 |  | cậu, em · của cậu · cậu (làm chủ ngữ)
응 · 아니 |  | ừ · không
얘 · 얘들아 |  | đứa này · các em ơi, các con ơi
이리 |  | lại đây
존댓말 | tôn đãi | lời nói kính trọng
글쎄 |  | để xem, chưa biết
# Từ bổ sung
청소년 | thanh thiếu niên | thanh thiếu niên
기관 | cơ quan | cơ quan
인상 | ấn tượng | ấn tượng (vẻ mặt)
박사 | bác sĩ | tiến sĩ
속마음 |  | suy nghĩ thật trong lòng
말투 |  | cách nói, giọng điệu
태도 | thái độ | thái độ
점차 | tiệm thứ | dần dần
발음 | phát âm | phát âm
자연스럽다 | tự nhiên | tự nhiên
발견하다 | phát kiến | phát hiện
과정 | quá trình | quá trình
이해관계 | lợi hại quan hệ | quan hệ lợi ích
관심사 | quan tâm sự | mối quan tâm
서비스 |  | dịch vụ
중학교 | trung học hiệu | trường trung học cơ sở
사회 복지사 | xã hội phúc chỉ sĩ | nhân viên công tác xã hội
지원하다 | chí nguyện | ứng tuyển
이력서 | lý lịch thư | sơ yếu lý lịch
자기소개서 | tự kỷ thiệu giới thư | bản tự giới thiệu
전형 | thuyên hành | vòng tuyển chọn
서류 심사 | thư loại thẩm tra | xét hồ sơ
최종 | tối chung | cuối cùng
합격자 | hợp cách giả | người đỗ
통보 | thông báo | báo (kết quả) cho biết
지식 | tri thức | kiến thức
인생 | nhân sinh | cuộc đời
주제 | chủ đề | chủ đề
시기 | thời kỳ | thời kỳ
확실하다 | xác thực | chắc chắn, rõ ràng
당연하다 | đương nhiên | đương nhiên
직접적 | trực tiếp đích | trực tiếp
님 |  | bạn (cách gọi lịch sự trên mạng)
김 양 |  | cô Kim (양: gọi nữ trẻ, sau họ)
시립 | thị lập | do thành phố lập
친숙하다 | thân thục | quen thuộc
예상하다 | dự tưởng | dự đoán
거주하다 | cư trú | cư trú
근로자 | cần lao giả | người lao động
어려움 |  | khó khăn
구체적 | cụ thể đích | cụ thể
마련하다 |  | chuẩn bị, lo liệu
진료 | chẩn liệu | khám chữa bệnh
모국어 | mẫu quốc ngữ | tiếng mẹ đẻ
증명서 | chứng minh thư | giấy chứng nhận
발급 | phát cấp | cấp (giấy tờ)
까다롭다 |  | khó, rắc rối
국제결혼 | quốc tế kết hôn | kết hôn với người nước ngoài
= 12 | 인터넷 | Internet
# Internet
사이트 |  | trang web
블로그 |  | blog
웹 문서 | văn thư | tài liệu, bài viết trên web
동영상 | động ánh tượng | video
댓글 |  | bình luận
댓글을 달다 |  | viết bình luận
게시하다 | yết thị | đăng, niêm yết
미니 홈페이지 |  | trang cá nhân
메신저 |  | ứng dụng nhắn tin
아이디 |  | tên đăng nhập (ID)
네티즌 |  | cư dân mạng
파일 |  | tệp (file)
첨부하다 | thiêm phụ | đính kèm
내려받다 |  | tải xuống
바이러스 |  | vi-rút (máy tính)
개인 | cá nhân | cá nhân
# Thư điện tử
보내기 |  | gửi
받기 |  | nhận
답 메일 | đáp | thư trả lời
전체 메일 | toàn thể | thư gửi cho nhiều người
전달하기 | truyền đạt | chuyển tiếp
이메일 주소 | trú sở | địa chỉ email
# Soạn thảo văn bản
복사하기 | phức tả | sao chép
잘라내기 · 오려두기 |  | cắt
붙이기 |  | dán
삭제하기 | tước trừ | xóa
되돌리기 |  | hoàn tác, quay lại
저장하기 | trữ tàng | lưu
불러오기 |  | mở (tệp)
인쇄하기 | ấn loát | in
글씨 크기 |  | cỡ chữ
글씨 모양 |  | phông chữ
문단 모양 | văn đoạn | kiểu đoạn văn
바탕 화면 |  | màn hình nền
워드 |  | chương trình Word
PPT |  | bài trình chiếu (PowerPoint)
# Học tập
조별 과제 | tổ biệt khóa đề | bài tập nhóm
조원 | tổ viên | thành viên nhóm
공동 작업 | cộng đồng tác nghiệp | làm việc chung
참고 자료 | tham khảo tư liệu | tài liệu tham khảo
설문지 | thiết vấn chỉ | phiếu khảo sát
유인물 | du ấn vật | tài liệu in phát tay
나누어 주다 |  | phát cho
과 대표 | khoa đại biểu | lớp trưởng khoa
마무리하다 |  | hoàn thành, kết thúc
빠뜨리다 |  | bỏ sót; đánh rơi
각자 | các tự | mỗi người, riêng từng người
방금 | phương kim | vừa mới
# Lịch, sự kiện
연기되다 | diên kỳ | bị hoãn
취소되다 | thủ tiêu | bị hủy
참가하다 | tham gia | tham gia
참가비 | tham gia phí | phí tham gia
예정 | dự định | dự kiến, dự định
출장 | xuất trương | đi công tác
돌리다 |  | cho (máy) chạy; quay
청소기를 돌리다 |  | chạy máy hút bụi
# Địa điểm
분실물 센터 | phân thất vật | nơi giữ đồ thất lạc
궁궐 | cung khuyết | cung điện
민속박물관 | dân tục bác vật quán | bảo tàng dân gian
찻집 |  | quán trà
# Từ bổ sung
공지 사항 | công tri sự hạng | thông báo
중고 | trung cổ | đồ cũ
조정 | điều chỉnh | điều chỉnh
거의 |  | hầu như
새것 |  | đồ mới
습득물 | thập đắc vật | đồ nhặt được
열쇠 |  | chìa khóa
USB |  | USB
짜리 |  | loại (giá, cỡ …)
실습실 | thực tập thất | phòng thực hành
줄무늬 |  | sọc kẻ
바탕 |  | nền
본관 | bản quán | tòa nhà chính
보조 가방 | bổ trợ | túi phụ
읽기책 |  | sách đọc
한베사전 |  | từ điển Hàn – Việt
다행히 | đa hạnh | may mà, may thay
캠퍼스 |  | khuôn viên trường
자라다 |  | lớn lên
내려다보다 |  | nhìn xuống
토대 | thổ đài | nền tảng
통계청 | thống kê sảnh | cục thống kê
가구당 | gia khẩu đương | mỗi hộ gia đình
보급률 | phổ cập suất | tỉ lệ phổ cập
연령층 | niên linh tầng | lứa tuổi
확대되다 | khuếch đại | được mở rộng
구독 | cấu độc | đặt mua (báo), theo dõi
즐거움 |  | niềm vui
편리함 |  | sự tiện lợi
긍정적 | khẳng định đích | tích cực
평가하다 | bình giá | đánh giá
토론 | thảo luận | thảo luận
채팅 |  | chat, nói chuyện trên mạng
활발히 | hoạt bát | sôi nổi, tích cực
나아가다 |  | tiến lên, đi xa hơn
정부 | chính phủ | chính phủ
정책 | chính sách | chính sách
현상 | hiện tượng | hiện tượng
일부 | nhất bộ | một phần
= 13 | 희망 | Hy vọng, ước mơ
# Hy vọng, ước mơ
희망 | hy vọng | hy vọng
장래 희망 | tương lai hy vọng | ước mơ (nghề nghiệp) tương lai
희망이 있다 · 꿈이 있다 |  | có hy vọng · có ước mơ
희망을 가지다 · 꿈을 가지다 |  | mang hy vọng, ước mơ
희망을 키우다 · 꿈을 키우다 |  | nuôi dưỡng hy vọng, ước mơ
희망을 나누다 · 꿈을 나누다 |  | chia sẻ hy vọng, ước mơ
희망을 잃다 |  | mất hy vọng
꿈을 펼치다 |  | thực hiện (vươn tới) ước mơ
희망적이다 | hy vọng đích | đầy hy vọng
진로 | tiến lộ | hướng đi tương lai
진로를 정하다 | tiến lộ, định | chọn hướng đi tương lai
적성 | thích tính | năng khiếu, sở trường
적성에 맞다 |  | hợp năng khiếu
취업 준비 | tựu nghiệp chuẩn bị | chuẩn bị xin việc
원서 | nguyện thư | đơn ứng tuyển, đơn xin
인턴사원 | xã viên | nhân viên thực tập
# Tình nguyện, quyên góp
자원봉사자 | tự nguyện phụng sĩ giả | tình nguyện viên
기부 | ký phụ | sự quyên góp
기부를 하다 |  | quyên góp
대가 | đại giá | sự đền đáp, cái giá
양로원 | dưỡng lão viện | viện dưỡng lão
고아원 | cô nhi viện | trại trẻ mồ côi
고아 | cô nhi | trẻ mồ côi
노인 | lão nhân | người già
장애인 | chướng ngại nhân | người khuyết tật
시각 장애인 | thị giác | người khiếm thị
청각 장애인 | thính giác | người khiếm thính
신체 장애인 | thân thể | người khuyết tật vận động
장애인 복지 시설 | phúc chỉ thi thiết | cơ sở phúc lợi cho người khuyết tật
보람이 있다 |  | có ý nghĩa, đáng công
보람을 느끼다 |  | cảm thấy ý nghĩa
안마 | án ma | xoa bóp
# Thành công
성공 | thành công | sự thành công
성공을 거두다 |  | gặt hái thành công
성공 비결 | bí quyết | bí quyết thành công
좌절하다 | tỏa chiết | nản lòng, suy sụp
극복하다 | khắc phục | vượt qua
장애를 극복하다 · 가난을 극복하다 |  | vượt qua khuyết tật · nghèo khó
인내하다 | nhẫn nại | kiên nhẫn chịu đựng
스스로 |  | tự mình
끝까지 |  | đến cùng
마침내 |  | cuối cùng thì
살아가다 |  | sống (tiếp), sống qua ngày
현실적이다 | hiện thực đích | thực tế
적극적 | tích cực đích | chủ động, tích cực
도전 정신 | khiêu chiến tinh thần | tinh thần thử thách
대단하다 |  | tuyệt vời, phi thường
힘이 나다 |  | có thêm sức
# Từ khác
백만장자 | bách vạn trưởng giả | triệu phú
복권에 당첨되다 | đương thiêm | trúng xổ số
동시통역사 | đồng thời thông dịch sĩ | phiên dịch cabin
교육자 | giáo dục giả | nhà giáo dục
피아니스트 |  | nghệ sĩ piano
금메달을 따다 |  | giành huy chương vàng
의학계 | y học giới | giới y học
치료하다 | trị liệu | chữa trị
회복되다 | hồi phục | được hồi phục
평생 | bình sinh | cả đời
최초 | tối sơ | đầu tiên
충격 | xung kích | cú sốc
각종 | các chủng | các loại
적합하다 | thích hợp | thích hợp
역할 놀이 |  | trò chơi đóng vai
협동성 | hiệp đồng tính | tính hợp tác
몸무게 |  | cân nặng
비만 클리닉 | phì mãn | phòng khám béo phì
기도 | kỳ đảo | sự cầu nguyện
훈련하다 | huấn luyện | tập luyện
# Từ bổ sung
점점 | tiệm tiệm | dần dần
과거 | quá khứ | quá khứ
놀이터 |  | sân chơi
응답자 | ứng đáp giả | người trả lời
시절 | thời tiết | thời, thuở
다가가다 |  | tiến lại gần
모델로 삼다 |  | lấy làm hình mẫu
존경하다 | tôn kính | kính trọng
단체 | đoàn thể | tổ chức, đoàn thể
학위 | học vị | học vị
실명하다 | thất minh | bị mù
맹인 | manh nhân | người mù
원망하다 | oán vọng | oán trách
꼽다 |  | kể ra, chọn ra
큰아들 |  | con trai cả
어둠 |  | bóng tối
들려주다 |  | kể cho nghe
인상적 | ấn tượng đích | ấn tượng
자랑스럽다 |  | tự hào
특별 보좌관 | đặc biệt bổ tá quan | trợ lý đặc biệt
장애인 위원회 | ủy viên hội | ủy ban người khuyết tật
백악관 | bạch ác quán | Nhà Trắng
일간지 | nhật san chỉ | nhật báo
상위를 차지하다 | thượng vị | chiếm vị trí cao
매체 | môi thể | phương tiện truyền thông
공상 과학 | không tưởng khoa học | khoa học viễn tưởng
만화 | mạn họa | truyện tranh
애니메이션 |  | phim hoạt hình
상상력 | tưởng tượng lực | trí tưởng tượng
선망하다 | tiện vọng | ngưỡng mộ, khao khát
등장하다 | đăng tràng | xuất hiện
방송 작가 | phóng tống tác gia | biên kịch truyền hình
관심을 기울이다 |  | dồn sự quan tâm
프로게이머 |  | game thủ chuyên nghiệp
코디네이터 |  | stylist, điều phối viên
선호도 | tuyển hảo độ | mức độ ưa thích
인식 | nhận thức | nhận thức
안정적 | an định đích | ổn định
반면에 | phản diện | ngược lại, mặt khác
수학자 | số học giả | nhà toán học
올림픽 |  | Thế vận hội (Olympic)
사고 | sự cố | tai nạn
= 14 | 영화와 드라마 | Phim điện ảnh và phim truyền hình
# Diễn viên và yếu tố của phim
탤런트 |  | diễn viên truyền hình
감독 | giám đốc | đạo diễn
주인공 | chủ nhân công | nhân vật chính
주연 · 조연 | chủ diễn · trợ diễn | vai chính · vai phụ
등장인물 | đăng tràng nhân vật | nhân vật (trong phim)
연기 | diễn kỹ | diễn xuất
연기를 잘하다 |  | diễn xuất giỏi
출연하다 | xuất diễn | xuất hiện, đóng (phim)
촬영하다 | toát ảnh | quay phim
대사 | đài từ | lời thoại
장면 | tràng diện | cảnh
줄거리 |  | cốt truyện
배경 음악 | bối cảnh âm nhạc | nhạc nền
소재 | tố tài | chất liệu, đề tài
실감 나다 | thực cảm | như thật
인기가 없다 |  | không được yêu thích
# Thể loại phim
코미디 영화 |  | phim hài
만화 영화 | mạn họa | phim hoạt hình
전쟁 영화 | chiến tranh | phim chiến tranh
판타지 영화 |  | phim kỳ ảo
공상 과학 영화 |  | phim khoa học viễn tưởng
사극 | sử kịch | phim cổ trang
다큐멘터리 |  | phim tài liệu
장르 |  | thể loại
# Rạp chiếu phim
개봉하다 | khai phong | khởi chiếu
개봉일 | khai phong nhật | ngày khởi chiếu
매진되다 | mại tận | bán hết (vé)
관람하다 | quan lãm | xem (phim, biểu diễn)
관람객 · 관객 | quan lãm khách · quan khách | khán giả
예고편 | dự cáo thiên | đoạn giới thiệu phim
상영관 | thượng ánh quán | phòng chiếu
조조 | tảo triêu | suất chiếu sáng sớm
심야 영화 | thâm dạ | phim suất khuya
영화 표 |  | vé xem phim
회 | hồi | suất (chiếu); tập
등급 | đẳng cấp | mức phân loại, hạng
흥행 | hưng hành | sự ăn khách (phòng vé)
순위 | thuận vị | thứ hạng
평점 | bình điểm | điểm đánh giá
시청자 | thị thính giả | khán giả truyền hình
# Cảm nhận
감동적이다 | cảm động đích | cảm động
오싹하다 |  | rợn người, ớn lạnh
끔찍하다 |  | khủng khiếp
폭력적이다 | bạo lực đích | bạo lực
유치하다 | ấu trĩ | trẻ con, ấu trĩ
질리다 |  | chán ngấy
감상문 | cảm tưởng văn | bài cảm nhận
관람평 | quan lãm bình | lời bình sau khi xem
# Từ khác
즐겨 보다 |  | thích xem, hay xem
사투리 |  | tiếng địa phương
실생활 | thực sinh hoạt | đời sống thực tế
제한하다 | chế hạn | hạn chế, giới hạn
차지하다 |  | chiếm
다루다 |  | đề cập, xử lý (đề tài)
기뻐하다 |  | vui mừng
더위 |  | cái nóng
젊은이 |  | người trẻ
귀신 | quỷ thần | ma
스타 |  | ngôi sao
아무리 |  | dù … đến mấy
# Từ bổ sung
영화사 | ánh họa xã | hãng phim
관계자 | quan hệ giả | người trong ngành
제작 | chế tác | sản xuất
점유율 | chiếm hữu suất | tỉ lệ chiếm
극장가 | kịch trường nhai | giới rạp chiếu
미녀 | mỹ nữ | mỹ nữ
신부 | tân phụ | cô dâu
형편 | hình tiện | hoàn cảnh
버릇없이 |  | một cách hỗn láo
끝없다 |  | vô tận
아무것도 |  | không … gì cả
팬레터 |  | thư người hâm mộ
살을 빼다 |  | giảm cân
국가대표 | quốc gia đại biểu | tuyển quốc gia
수화 | thủ thoại | ngôn ngữ ký hiệu
우수하다 | ưu tú | xuất sắc
선정적 | phiến tình đích | khiêu gợi
보호하다 | bảo hộ | bảo vệ
영향 | ảnh hưởng | ảnh hưởng
수치 | số trị | số liệu
후반 | hậu bán | nửa sau
수출되다 | thâu xuất | được xuất khẩu
본격적으로 | bản cách đích | một cách thực sự
알려지다 |  | được biết đến
급상승하다 | cấp thượng thăng | tăng vọt
엽기적 | liệp kỳ đích | kỳ quặc
참신하다 | trảm tân | mới mẻ
구성 | cấu thành | cấu trúc, bố cục
기술 | kỹ thuật | kỹ thuật
뛰어나다 |  | xuất sắc, vượt trội
친근하다 | thân cận | gần gũi
대중문화 | đại chúng văn hóa | văn hóa đại chúng
자녀 | tử nữ | con cái
삼각관계 | tam giác quan hệ | tình tay ba
정서 | tình tự | tình cảm, cảm xúc
풍경 | phong cảnh | phong cảnh
화해 | hòa giải | sự làm lành
공감 | cộng cảm | sự đồng cảm
한류 | Hàn lưu | làn sóng Hàn Quốc
방영되다 | phóng ánh | được phát sóng
이바지하다 |  | đóng góp
널리 |  | rộng rãi
붐 |  | cơn sốt (boom)
동남아 | Đông Nam Á | Đông Nam Á
= 15 | 예절과 규칙 | Lễ nghi và quy tắc
# Phép tắc xã hội
법 | pháp | luật, pháp luật
도덕 | đạo đức | đạo đức
예절을 지키다 · 예의를 지키다 |  | giữ lễ phép
예의를 안 지키다 |  | không giữ lễ phép
예절 바르다 |  | lễ phép, đúng mực
예의가 없다 |  | vô lễ
예의에 어긋나다 |  | trái lễ nghĩa
실례가 되다 | thất lễ | thất lễ
규칙을 지키다 |  | tuân thủ quy tắc
규칙을 어기다 · 법을 어기다 |  | vi phạm quy tắc · luật
위반하다 | vi phản | vi phạm
규칙에 어긋나다 |  | trái quy tắc
질서가 있다 | trật tự | có trật tự
피해를 주다 | bị hại | gây thiệt hại, làm phiền
공경하다 | cung kính | kính trọng
높임말 |  | lời nói kính trọng, kính ngữ
# Sinh hoạt chung, nơi công cộng
공동생활 | cộng đồng sinh hoạt | sinh hoạt chung
관공서 | quan công thự | cơ quan nhà nước
흡연실 | hấp yên thất | phòng hút thuốc
외박 | ngoại bạc | ngủ qua đêm bên ngoài
결근 | khuyết cần | sự nghỉ làm
근무 | cần vụ | sự làm việc (ở cơ quan)
낙서 | lạc thư | chữ, hình vẽ bậy
이어폰 |  | tai nghe
MP3 |  | máy nghe nhạc MP3
수저 |  | thìa và đũa
허락을 받다 · 허락을 구하다 | hứa nặc | được phép · xin phép
허락하다 | hứa nặc | cho phép
상대 | tương đối | đối phương, người kia
기한 | kỳ hạn | thời hạn
소음 | tao âm | tiếng ồn
휴식 | hưu tức | sự nghỉ ngơi
# Từ khác
무리하다 | vô lý | quá sức, quá mức
불쾌감 | bất khoái cảm | cảm giác khó chịu
창피하다 |  | xấu hổ
청하다 | thỉnh | đề nghị, mời
배려하다 | phối lự | quan tâm, nghĩ cho người khác
마음대로 |  | tùy ý, tự tiện
사실대로 | sự thực | đúng sự thật
막 |  | vừa mới
안 그래도 |  | (vốn) cũng đang định
가지런히 |  | ngay ngắn
개인적 | cá nhân đích | (mang tính) cá nhân
쳐다보다 |  | nhìn (vào)
힘껏 |  | hết sức
흔들다 |  | lắc, vẫy
엄격히 | nghiêm cách | nghiêm ngặt
당황하다 | đường hoảng | bối rối, lúng túng
# Từ bổ sung
공공 | công cộng | công cộng
들리다 |  | nghe thấy, được nghe
쓰레기통 |  | thùng rác
굽히다 |  | cúi, khom
포스터 |  | áp phích
규범 | quy phạm | chuẩn mực
길가 |  | lề đường
외부 | ngoại bộ | bên ngoài
안내 데스크 |  | bàn hướng dẫn
아드님 |  | con trai (kính ngữ)
어려워하다 |  | thấy khó
고마워하다 |  | biết ơn
잡다 |  | nắm, cầm
쥐다 |  | nắm chặt
빗물 |  | nước mưa
털다 |  | giũ, phủi
정돈하다 | chỉnh đốn | sắp xếp gọn gàng
술을 따르다 |  | rót rượu
고개를 돌리다 |  | quay đầu (sang bên)
투고란 | đầu cảo lan | mục bạn đọc gửi bài
독자 | độc giả | độc giả
게재 일자 | yết tái nhật tự | ngày đăng
사이좋다 |  | hòa thuận
마찬가지 |  | giống nhau, cũng vậy
왼손 · 오른손 |  | tay trái · tay phải
아랫부분 |  | phần dưới
따로따로 |  | riêng từng cái
자리를 뜨다 |  | rời chỗ
씹다 |  | nhai
제자리 |  | chỗ cũ
명령 | mệnh lệnh | mệnh lệnh
언젠가 |  | một lúc nào đó
처리하다 | xử lý | xử lý, giải quyết
자기 |  | bản thân, mình
그러자 |  | thế là, ngay lúc đó
뵙다 |  | gặp (kính ngữ)
언어 | ngôn ngữ | ngôn ngữ
`},
{id:"t2",name:"Trung cấp 2",text:`
= 1 | 유행 | Mốt, trào lưu
# Thời trang
멋쟁이 |  | người sành điệu, người ăn mặc đẹp
브랜드 |  | thương hiệu
액세서리 |  | phụ kiện, đồ trang sức
패션 감각 | cảm giác | gu thời trang
신상품 | tân thương phẩm | sản phẩm mới
의상 · 복장 | y thường · phục trang | y phục, trang phục
패션 소품 | tiểu phẩm | phụ kiện thời trang
옷맵시 |  | dáng mặc đồ, phong cách ăn mặc
복고풍 | phục cổ phong | phong cách hoài cổ
개성 | cá tính | cá tính
패션 리더 |  | người dẫn đầu thời trang
패션쇼 |  | buổi trình diễn thời trang
디자이너 |  | nhà thiết kế
옷차림 |  | cách ăn mặc
차려입다 |  | ăn mặc chỉnh tề, diện
감각이 있다 | cảm giác | có khiếu, có gu
# Làm đẹp
머리를 하다 |  | làm tóc
염색을 하다 | nhiễm sắc | nhuộm tóc
파마 · 웨이브 |  | uốn tóc · tóc gợn sóng
피부 관리 | bì phu quản lý | chăm sóc da
마사지를 하다 |  | mát-xa
화장법 · 메이크업 | hóa trang pháp | cách trang điểm
손톱 관리 · 네일 케어 |  | chăm sóc móng tay
성형수술 | thành hình thủ thuật | phẫu thuật thẩm mỹ
여드름 |  | mụn trứng cá
안색 | nhan sắc | sắc mặt
표정 | biểu tình | nét mặt
첫인상 | ấn tượng | ấn tượng đầu tiên
# Mốt, trào lưu
유행을 이끌다 |  | dẫn đầu trào lưu, tạo mốt
유행에 민감하다 | mẫn cảm | nhạy với mốt
유행을 앞서가다 |  | đi trước mốt
유행을 따르다 |  | chạy theo mốt
유행에 뒤처지다 |  | lỗi mốt, tụt hậu với mốt
최신 유행 | tối tân | mốt mới nhất
대유행 | đại lưu hành | cơn sốt, trào lưu lớn
유행어 | lưu hành ngữ | từ đang thịnh hành
열풍 | liệt phong | cơn sốt, trào lưu mạnh
신조어 | tân tạo ngữ | từ mới tạo ra
준말 |  | từ viết tắt, từ rút gọn
# Từ khác
세련되다 | tẩy luyện | sành điệu, tinh tế
촌스럽다 | thôn | quê mùa
단정하다 | đoan chính | gọn gàng, đứng đắn
깔끔하다 |  | gọn gàng, sạch sẽ
괴이하다 | quái dị | kỳ quặc, quái dị
비정상적 | phi chính thường đích | bất bình thường
철저하다 | triệt để | kỹ lưỡng, chu đáo
효율 | hiệu suất | hiệu quả, năng suất
속도 | tốc độ | tốc độ
퍼지다 |  | lan rộng, lan ra
볼거리 |  | cái để xem
장례식 | táng lễ thức | đám tang
등장시키다 | đăng trường | cho xuất hiện
선호하다 | tuyển hảo | ưa chuộng
변신하다 | biến thân | thay đổi diện mạo, lột xác
눈에 띄다 |  | nổi bật, đập vào mắt
# Đồ thời trang
블라우스 |  | áo sơ mi nữ
민소매 |  | áo sát nách
핫팬츠 |  | quần soóc ngắn
미니스커트 |  | váy ngắn
체크무늬 |  | họa tiết kẻ ô
스카프 |  | khăn quàng cổ (mỏng)
헤어밴드 |  | băng đô cài tóc
색동 한복 | sắc đồng | hanbok sọc ngũ sắc
왕관 | vương quan | vương miện
굽 |  | gót giày
팩 |  | mặt nạ dưỡng da
귀고리 |  | bông tai (= 귀걸이)
# Từ bổ sung
강좌 | giảng tọa | khóa học, lớp học
주최 | chủ thôi | (do ai) tổ chức
진행하다 | tiến hành | tiến hành
코디 |  | phối đồ
뒤떨어지다 |  | tụt hậu, lạc hậu
찾아내다 |  | tìm ra
옆자리 |  | chỗ bên cạnh
소개팅 |  | buổi hẹn làm quen (do người quen giới thiệu)
가리키다 |  | chỉ, ám chỉ
의사소통 | ý tư sơ thông | giao tiếp
정년 | đình niên | tuổi nghỉ hưu
명예퇴직 | danh dự thoái chức | nghỉ hưu sớm tự nguyện
위기 | nguy cơ | khủng hoảng
흥미 | hứng vị | hứng thú
신기하다 | thần kỳ | lạ, kỳ thú
시대적 | thời đại đích | (mang tính) thời đại
가치관 | giá trị quan | giá trị quan
사고방식 | tư khảo phương thức | lối suy nghĩ
대표하다 | đại biểu | tiêu biểu, đại diện
즐겨 입다 |  | thích mặc, hay mặc
굶다 |  | nhịn ăn, bỏ bữa
말도 안 되다 |  | thật vô lý
단색 | đơn sắc | một màu
장식 | trang sức | đồ trang trí
색깔별 | biệt | theo từng màu
색상 | sắc tướng | màu sắc
동그랗다 |  | tròn
전체적 | toàn thể đích | (mang tính) tổng thể
인상을 주다 |  | tạo ấn tượng
아이템 |  | món đồ
후회하다 | hậu hối | hối hận
기억나다 | ký ức | nhớ ra
= 2 | 집안일 | Việc nhà
# Việc nhà, phân công việc nhà
가사 | gia sự | việc nhà
가사 노동 | gia sự lao động | lao động việc nhà
전업주부 | chuyên nghiệp chủ phụ | người nội trợ (toàn thời gian)
가사 도우미 |  | người giúp việc nhà
살림을 하다 |  | lo việc nội trợ
가사를 전담하다 | chuyên đảm | một mình đảm nhận việc nhà
가사를 분담하다 | phân đảm | chia nhau việc nhà
맞벌이 부부 |  | vợ chồng cùng đi làm
육아 | dục nhi | nuôi dạy con nhỏ
돌보다 |  | chăm sóc, trông nom
상을 차리다 · 상 차리기 |  | dọn mâm, bày bàn ăn
미혼 | vị hôn | chưa kết hôn
# Giặt giũ
빨랫비누 |  | xà phòng giặt
손빨래 |  | giặt tay
애벌빨래 |  | giặt sơ (trước khi giặt kỹ)
세탁기를 돌리다 |  | cho máy giặt chạy
헹구다 |  | xả, tráng (nước)
널다 |  | phơi (quần áo)
개다 |  | gấp (quần áo, chăn)
다리미 |  | bàn là
다리다 |  | là, ủi
얼룩 |  | vết bẩn, vết ố
얼룩을 지우다 |  | tẩy vết bẩn
드라이클리닝을 맡기다 |  | gửi giặt khô
엉키다 |  | rối, quấn vào nhau
정전기 | tĩnh điện | tĩnh điện
때 |  | vết bẩn, ghét
잠옷 |  | quần áo ngủ
# Dọn dẹp
대청소 | đại thanh tảo | tổng vệ sinh
빗자루 |  | cái chổi
먼지떨이 |  | chổi phất trần
걸레 |  | giẻ lau
걸레질을 하다 |  | lau (bằng giẻ)
물걸레질 |  | lau bằng giẻ ướt
먼지 |  | bụi
쓸다 |  | quét
분리수거 | phân ly thu khứ | phân loại rác
욕실 | dục thất | phòng tắm
소독제 | tiêu độc tễ | chất khử trùng
식초 | thực thố | giấm
수세미 |  | miếng rửa bát
문지르다 |  | chà, cọ
어지르다 |  | bày bừa
기름기 |  | vết dầu mỡ
# Từ khác
지저분하다 |  | bẩn, bừa bộn
엉망이다 |  | lộn xộn, bừa bãi
어지럽다 |  | bừa bộn; chóng mặt
미루다 |  | trì hoãn, để dồn lại
미지근하다 |  | âm ấm
다듬다 |  | nhặt, sơ chế (rau)
소질 | tố chất | năng khiếu
취향 | thú hướng | sở thích, gu
책임 | trách nhiệm | trách nhiệm
바람직하다 |  | đáng mong muốn, đúng đắn
완벽하다 | hoàn bích | hoàn hảo
여유롭다 | dư dụ | thong thả, dư dả
여전히 | như tiền | vẫn như trước
틈 |  | khe hở; lúc rảnh
적절히 | thích thiết | một cách thích hợp
효율적 | hiệu suất đích | hiệu quả
# Từ bổ sung
외식비 | ngoại thực phí | tiền ăn ngoài
찬물 |  | nước lạnh
세게 |  | mạnh
욕실용 세제 |  | chất tẩy rửa phòng tắm
페트병 |  | chai nhựa
린스 |  | dầu xả
우유팩 |  | hộp sữa giấy
굳히다 |  | làm cho đông cứng
액체 | dịch thể | chất lỏng
응용하다 | ứng dụng | ứng dụng
방지 | phòng chỉ | phòng chống
브라운관 |  | màn hình (TV đời cũ)
상상 | tưởng tượng | sự tưởng tượng
성장하다 | thành trưởng | lớn lên
전문화 | chuyên môn hóa | chuyên môn hóa
방해 | phương hại | sự cản trở
보도 | báo đạo | bản tin, đưa tin
N에 반해 | phản | trái với N
워킹맘 |  | bà mẹ đi làm
소극적 | tiêu cực đích | thụ động
제안하다 | đề án | đề xuất
증가하다 | tăng gia | tăng
감소하다 | giảm thiểu | giảm
성차별 | tính sai biệt | phân biệt giới tính
육아 휴직 | dục nhi hưu chức | nghỉ chăm con
현실 | hiện thực | thực tế
공동 | cộng đồng | chung
역할 | dịch cát | vai trò
기혼 | ký hôn | đã kết hôn
평등 | bình đẳng | bình đẳng
가장 | gia trưởng | trụ cột gia đình
장을 보다 |  | đi chợ
잔소리 |  | lời cằn nhằn
= 3 | 감정 | Cảm xúc
# Cảm xúc
흐뭇하다 |  | hài lòng, mãn nguyện
괴롭다 |  | khổ sở, đau khổ
불쾌하다 | bất khoái | khó chịu, bực mình
아쉽다 |  | tiếc, tiếc nuối
불만스럽다 | bất mãn | bất mãn, không hài lòng
만족스럽다 | mãn túc | hài lòng
짜증이 나다 |  | bực bội, cáu
내성적 | nội tỉnh đích | (tính) hướng nội
# Biểu hiện cảm xúc
감정이 드러나다 |  | cảm xúc lộ ra
감정을 드러내다 |  | bộc lộ cảm xúc
감정을 숨기다 |  | che giấu cảm xúc
감정을 억누르다 |  | kìm nén cảm xúc
감정을 표현하다 | biểu hiện | thể hiện cảm xúc
화를 풀다 |  | nguôi giận
화를 다스리다 |  | kiềm chế cơn giận
기분 전환 | chuyển hoán | thay đổi tâm trạng, giải khuây
공손하다 | cung tốn | lễ phép, nhã nhặn
무표정 | vô biểu tình | mặt không cảm xúc
겉 |  | bề ngoài
# Từ khác
모 | mỗ | (một …) nào đó
안내 창구 |  | quầy hướng dẫn
만화가 | mạn họa gia | họa sĩ truyện tranh
사은품 | tạ ân phẩm | quà tặng kèm
심장병 | tâm tạng bệnh | bệnh tim
사망률 | tử vong suất | tỉ lệ tử vong
이모티콘 |  | biểu tượng cảm xúc
입장 | lập trường | lập trường, vị trí
최대한 | tối đại hạn | tối đa, hết mức
오해하다 | ngộ giải | hiểu lầm
명확히 | minh xác | rõ ràng
덧붙이다 |  | nói thêm, thêm vào
생략하다 | tỉnh lược | lược bỏ
전달하다 | truyền đạt | truyền đạt, chuyển
겪다 |  | trải qua
우연히 | ngẫu nhiên | tình cờ
# Từ bổ sung
마저 |  | (làm) nốt
장사 |  | việc buôn bán
앞날 |  | ngày sau, tương lai
훌륭하다 |  | xuất sắc, tuyệt vời
힘을 합하다 |  | hợp sức
참가자 | tham gia giả | người tham gia
동아리 |  | câu lạc bộ (sinh viên)
농촌 | nông thôn | nông thôn
꾸미다 |  | trang trí
행사장 | hành sự trường | nơi tổ chức sự kiện
말하기 대회 |  | cuộc thi nói
눈물 |  | nước mắt
길거리 |  | đường phố
영광 | vinh quang | vinh dự
그만두다 |  | bỏ, thôi (việc)
한마디 |  | một lời
잇다 |  | nối
던지다 |  | ném, buông (lời)
유머 |  | chuyện cười, sự hài hước
판매자 | phán mại giả | người bán
샴푸 |  | dầu gội
인용되다 | dẫn dụng | được trích dẫn
거절 | cự tuyệt | sự từ chối
갖추다 |  | có đủ, giữ (예의를 갖추다)
데려다주다 |  | đưa (ai) về
섬세하다 | tiêm tế | tinh tế
유교 | nho giáo | Nho giáo
평 | bình | lời nhận xét
수단 | thủ đoạn | phương tiện
심하게 |  | nặng, dữ dội
스트레스 |  | căng thẳng (stress)
결국 | kết cục | rốt cuộc
= 4 | 생활 정보 | Thông tin sinh hoạt
# Mua sắm
생활 정보지 | sinh hoạt tình báo chí | báo thông tin sinh hoạt, báo rao vặt
의식주 | y thực trú | ăn, mặc, ở
생활필수품 | sinh hoạt tất nhu phẩm | nhu yếu phẩm
대형 마트 | đại hình | siêu thị lớn
할인 매장 | cát dẫn mại trường | cửa hàng giảm giá
장바구니 |  | giỏ đi chợ
벼룩시장 |  | chợ trời, chợ đồ cũ
중고품 | trung cổ phẩm | đồ cũ, đồ đã qua sử dụng
덤을 주다 |  | cho thêm (khi mua hàng)
흥정하다 |  | mặc cả, trả giá
퀵서비스 |  | dịch vụ giao hàng nhanh
배송 | phối tống | sự giao hàng
# Sinh hoạt ở nhà
경비실 | cảnh bị thất | phòng bảo vệ
수도 요금 | thủy đạo liệu kim | tiền nước
전기 요금 | điện khí | tiền điện
쓰레기 분리 배출 | phân ly bài xuất | vứt rác theo phân loại
일반 쓰레기 |  | rác thông thường
음식물 쓰레기 |  | rác thực phẩm
재활용 쓰레기 | tái hoạt dụng | rác tái chế
종량제 봉투 | tòng lượng chế | túi rác trả phí theo lượng
단수 | đoạn thủy | cắt nước, mất nước
정전 | đình điện | mất điện
# Cơ quan công
구청 | khu sảnh | ủy ban quận
주민 센터 | trú dân | trung tâm hành chính phường
출입국관리사무소 | xuất nhập quốc quản lý sự vụ sở | văn phòng quản lý xuất nhập cảnh
출장소 | xuất trương sở | văn phòng chi nhánh
외국인지원센터 | chi viện | trung tâm hỗ trợ người nước ngoài
생활 지원 | chi viện | hỗ trợ sinh hoạt
구비 서류 | cụ bị thư loại | hồ sơ cần có
수수료 | thủ số liệu | lệ phí
유효기간 | hữu hiệu kỳ gian | thời hạn hiệu lực
체류 | trệ lưu | sự lưu trú
주거지 | trú cư địa | nơi cư trú
# Khẩn cấp, dịch vụ
긴급 전화 | khẩn cấp | số điện thoại khẩn cấp
신고 | thân cáo | sự trình báo, khai báo
응급 환자 | ứng cấp hoạn giả | bệnh nhân cấp cứu
구조 요청 | cứu trợ yêu thỉnh | yêu cầu cứu hộ
불이 나다 |  | cháy, xảy ra hỏa hoạn
발생하다 | phát sinh | xảy ra
전화 개통 | khai thông | đăng ký (kích hoạt) điện thoại
가입비 | gia nhập phí | phí đăng ký
# Từ khác
대량 | đại lượng | số lượng lớn
원목 | nguyên mộc | gỗ nguyên khối
농수산물 | nông thủy sản vật | nông thủy sản
약재 | dược tài | dược liệu
사료 | tự liệu | thức ăn chăn nuôi
수분 | thủy phần | nước (trong vật), độ ẩm
제거 | trừ khử | sự loại bỏ
처리 | xử lý | sự xử lý
지정되다 | chỉ định | được chỉ định
인상 | dẫn thượng | sự tăng (giá)
장벽 | chướng bích | rào cản
행정 | hành chính | hành chính
형성되다 | hình thành | được hình thành
비교적 | tỉ giảo đích | tương đối
장기간 | trường kỳ gian | thời gian dài
세세하다 | tế tế | chi tiết, tỉ mỉ
# Từ bổ sung
상가 | thương nhai | khu cửa hàng
도매시장 | đô mại | chợ bán buôn, chợ đầu mối
수산물 | thủy sản vật | thủy sản
가전 | gia điện | đồ điện gia dụng
소형 | tiểu hình | cỡ nhỏ
냉동 | lãnh đông | đông lạnh
서랍 |  | ngăn kéo
장마 |  | mùa mưa dầm
기름값 |  | giá xăng dầu
지원서 | chí nguyện thư | đơn dự tuyển
접수하다 | tiếp thụ | tiếp nhận, nộp (hồ sơ)
문구류 | văn cụ loại | văn phòng phẩm
교재 | giáo tài | giáo trình
전공책 |  | sách chuyên ngành
분류하다 | phân loại | phân loại
플라스틱 |  | nhựa
생활비 |  | sinh hoạt phí
추신 | truy thân | tái bút
일종 | nhất chủng | một loại
커뮤니티 |  | cộng đồng, hội nhóm
비즈니스 |  | kinh doanh
인치 |  | inch
= 5 | 취직 | Xin việc
# Thông tin tuyển dụng
공고문 | công cáo văn | bản thông báo
채용 정보 | thái dụng | thông tin tuyển dụng
사원 모집 |  | tuyển nhân viên
직종 | chức chủng | ngành nghề, loại công việc
유망 직종 | hữu vọng | ngành nghề có triển vọng
전형 일정 | thuyên hành nhật trình | lịch tuyển chọn
정규 사원 | chính quy | nhân viên chính thức
수습사원 | tu tập | nhân viên tập sự
경력 | kinh lịch | kinh nghiệm làm việc
경력 사원 |  | nhân viên có kinh nghiệm
입사 | nhập xã | vào công ty
사무직 | sự vụ chức | công việc văn phòng
전문직 | chuyên môn chức | công việc chuyên môn
기능직 | kỹ năng chức | công việc kỹ thuật
영업직 | doanh nghiệp chức | công việc kinh doanh
문서 작성 | văn thư tác thành | soạn thảo văn bản
업무 보조 | nghiệp vụ bổ trợ | trợ lý công việc
# Hồ sơ, chuẩn bị
학력 | học lịch | trình độ học vấn
졸업 증명서 |  | giấy chứng nhận tốt nghiệp
성적 증명서 |  | bảng điểm
경력 증명서 |  | giấy xác nhận kinh nghiệm
재학 증명서 | tại học | giấy xác nhận đang học
추천서 | thôi tiến thư | thư giới thiệu
사본 | tả bản | bản sao
지원 동기 | chí nguyện động cơ | động cơ ứng tuyển
자격증 | tư cách chứng | chứng chỉ
자격증을 따다 |  | lấy chứng chỉ
공인 점수 | công nhận điểm số | điểm (chứng chỉ) được công nhận
인증 | nhận chứng | sự chứng nhận
특기 사항 | đặc kỹ sự hạng | điểm nổi bật, sở trường
# Thủ tục tuyển dụng
인터넷 접수 |  | nộp hồ sơ qua mạng
방문 접수 |  | nộp hồ sơ trực tiếp
우편 접수 |  | nộp hồ sơ qua bưu điện
제출 서류 | đề xuất | hồ sơ phải nộp
제출 일자 | nhật tự | ngày nộp
서류 마감 |  | hạn chót nộp hồ sơ
서류 전형 |  | vòng xét hồ sơ
필기시험 | bút ký | thi viết
일반 상식 | thường thức | kiến thức phổ thông
시범 강의 | thị phạm giảng nghĩa | giảng thử
합격자 발표 |  | công bố người trúng tuyển
인사 담당자 | nhân sự đảm đương giả | người phụ trách nhân sự
# Từ khác
구직자 | cầu chức giả | người tìm việc
청년층 | thanh niên tầng | tầng lớp thanh niên
취업난 | tựu nghiệp nan | nạn khó tìm việc
경기가 좋다/나쁘다 | cảnh khí | kinh tế tốt/xấu
공공 기관 | công cộng cơ quan | cơ quan công
교원 | giáo viên | giáo viên
가산점 | gia toán điểm | điểm cộng
진급하다 | tiến cấp | lên chức
공모전 | công mộ triển | cuộc thi (dự tuyển) công khai
창업 | sáng nghiệp | khởi nghiệp
홍보하다 | hoằng báo | quảng bá
현황 | hiện huống | tình hình hiện tại
시선 | thị tuyến | ánh mắt, cái nhìn
대처 | đối xử | sự ứng phó
# Từ bổ sung
지원자 | chí nguyện giả | người ứng tuyển
입사 원서 |  | đơn xin vào công ty
근무 조건 | cần vụ | điều kiện làm việc
구인 | cầu nhân | tìm người (tuyển)
취업률 | suất | tỷ lệ có việc làm
실업률 | thất nghiệp suất | tỷ lệ thất nghiệp
경쟁률 | cạnh tranh suất | tỷ lệ cạnh tranh
중소기업 | trung tiểu xí nghiệp | doanh nghiệp vừa và nhỏ
통과하다 | thông quá | vượt qua, thông qua
토익 |  | (kỳ thi) TOEIC
단계 | đoạn giai | giai đoạn, vòng
대비하다 | đối bị | chuẩn bị đối phó
상반기 | thượng bán kỳ | nửa đầu năm
공통점 | cộng thông điểm | điểm chung
독창적 | độc sáng đích | sáng tạo, độc đáo
박람회 | bác lãm hội | hội chợ triển lãm
개최하다 | khai thôi | tổ chức (sự kiện)
중장년층 | trung trưởng niên tầng | lứa tuổi trung niên
여성 | nữ tính | phụ nữ
원만하다 | viên mãn | suôn sẻ, hòa thuận
석사 | thạc sĩ | thạc sĩ
우대 | ưu đãi | ưu tiên
외환 | ngoại hoán | ngoại hối
금융 | kim dung | tài chính
고용 | cố dụng | sự thuê, tuyển dụng
계열 | hệ liệt | khối, ngành
의료 | y liệu | y tế
건축가 | kiến trúc gia | kiến trúc sư
부정적 | phủ định đích | tiêu cực
상징하다 | tượng trưng | tượng trưng
모의 | mô nghĩ | mô phỏng, thử
파악하다 | bả ác | nắm bắt
= 6 | 고장 | Hỏng hóc
# Đồ điện, linh kiện
전원 | điện nguyên | nguồn điện
버튼 |  | nút bấm
스위치 |  | công tắc
부품 | bộ phẩm | linh kiện, phụ tùng
건전지 | can điện trì | pin (khô)
충전기 | sung điện khí | bộ sạc
콘센트 |  | ổ cắm điện
플러그 |  | phích cắm
리모컨 |  | điều khiển từ xa
안테나 |  | ăng-ten
메모리 카드 |  | thẻ nhớ
모델명 |  | tên mẫu (model)
# Hỏng hóc
꺼지다 |  | (bị) tắt
불이 안 켜지다 |  | đèn không bật được
버튼이 안 눌러지다 |  | nút không bấm được
전기가 끊기다 |  | bị cắt điện
전원이 나가다 |  | mất nguồn
전원이 들어오다 |  | có nguồn (điện)
문이 안 잠기다 |  | cửa không khóa được
못이 빠지다 |  | đinh bị tuột ra
나사가 풀리다 |  | ốc vít bị lỏng
배터리가 다 되다 |  | hết pin
안테나가 부러지다 |  | ăng-ten bị gãy
화면이 흔들리다 |  | màn hình bị rung
창문이 깨지다 |  | cửa sổ bị vỡ
망가지다 |  | hỏng, hư
변기가 막히다 |  | bồn cầu bị tắc
전구가 나가다 |  | bóng đèn bị cháy
수도가 얼다 |  | ống nước bị đóng băng
물이 안 빠지다 |  | nước không thoát
# Sửa chữa, bảo hành
갈아 끼우다 |  | thay (lắp) vào
교체하다 | giao thế | thay thế
충전하다 | sung điện | sạc (pin)
작동하다 | tác động | (máy) hoạt động
설정하다 | thiết định | cài đặt
A/S 센터 (수리 센터) |  | trung tâm bảo hành (sửa chữa)
A/S를 받다 |  | được bảo hành, sửa
제품 설명서 |  | sách hướng dẫn sử dụng
품질보증서 | phẩm chất bảo chứng thư | phiếu bảo hành
보증 기간 |  | thời gian bảo hành
소비자 상담실 | tiêu phí giả tương đàm thất | phòng tư vấn khách hàng
상담원 | tương đàm viên | nhân viên tư vấn
수리 기사 | kỹ sư | thợ sửa chữa
무상 수리 | vô thường | sửa miễn phí
출장 수리 |  | sửa tại nhà
수리비 |  | phí sửa chữa
출장비 |  | phí đi lại (của thợ)
부품비 |  | tiền linh kiện
# Trong nhà
가스레인지 |  | bếp ga
싱크대 |  | bồn rửa bát
수도꼭지 |  | vòi nước
변기 | tiện khí | bồn cầu
손잡이 |  | tay nắm, quai
호스 |  | ống, vòi (mềm)
타일 |  | gạch men
벽지 | bích chỉ | giấy dán tường
장판 | tráng bản | tấm trải sàn
반지하 | bán địa hạ | tầng bán hầm
(청소기) 필터 |  | bộ lọc (máy hút bụi)
(선풍기) 회전날개 | hồi chuyển | cánh quạt
음량 | âm lượng | âm lượng
(커피를) 흘리다 |  | làm đổ, làm rớt
흡수하다 | hấp thu | hút, hấp thụ
정을 나누다 | tình | chia sẻ tình cảm
# Từ bổ sung
키보드 |  | bàn phím
대리점 | đại lý điếm | đại lý
번호 키 |  | khóa số
설치하다 | thiết trí | lắp đặt
봉사단 | phụng sĩ đoàn | đoàn tình nguyện
시민 | thị dân | người dân thành phố
이익 | lợi ích | lợi ích
잉크 |  | mực (in)
필름 |  | phim (máy ảnh)
신제품 | tân chế phẩm | sản phẩm mới
빌려주다 |  | cho mượn
업체 | nghiệp thể | doanh nghiệp, hãng
인지도 | nhận tri độ | độ nhận biết
마케팅 |  | tiếp thị (marketing)
신속하다 | tấn tốc | nhanh chóng
해당 | cai đương | tương ứng, liên quan
지연되다 | trì diên | bị chậm trễ
자발적 | tự phát đích | tự nguyện
보상 | bổ thường | sự đền bù
개념 | khái niệm | khái niệm
정기적 | định kỳ đích | định kỳ
정비하다 | chỉnh bị | bảo dưỡng
만족도 | mãn túc độ | mức độ hài lòng
= 7 | 명절 | Lễ Tết
# Tết (설)
설빔 |  | quần áo mới ngày Tết
설빔을 입다 |  | mặc quần áo Tết
떡국을 먹다 |  | ăn canh bánh gạo
절 |  | lạy, cúi lạy
절하다 |  | lạy
덕담 | đức đàm | lời chúc tốt đẹp
덕담을 하다 |  | nói lời chúc tốt đẹp
만수무강하세요 | vạn thọ vô cương | chúc (ông bà) sống lâu trăm tuổi
오래 사세요 |  | chúc sống lâu
소원 성취하세요 | sở nguyện thành tựu | chúc đạt mọi ước nguyện
올 한 해도 건강하세요 |  | chúc cả năm nay mạnh khỏe
정월 | chính nguyệt | tháng Giêng
초하루 | sơ | ngày mùng một
정월 대보름 |  | rằm tháng Giêng
섣달그믐 |  | ngày cuối năm âm lịch
묵은해 |  | năm cũ
# Trung thu (추석)
송편을 빚다 |  | nặn bánh Songpyeon
빚다 |  | nặn
반죽 |  | bột nhào
반달 |  | nửa vầng trăng
성묘 | tỉnh mộ | viếng mộ, tảo mộ
성묘를 가다 |  | đi viếng mộ
벌초를 하다 | phạt thảo | làm cỏ mộ
산소 | sơn sở | mộ phần
조상 | tổ thượng | tổ tiên
추수를 하다 | thu thu | thu hoạch
햅쌀 |  | gạo mới
햇과일 |  | hoa quả mới
햇곡식 | cốc thực | ngũ cốc mới
풍성하다 | phong thịnh | đầy đủ, sung túc
큰집 |  | nhà bác cả (nhà trưởng)
작은집 |  | nhà chú (nhà thứ)
더도 말고 덜도 말고 한가위만 같아라 |  | không hơn không kém, mong luôn được như ngày Trung thu
풍성한 한가위 보내세요 |  | chúc Trung thu sung túc
# Lễ Tết, phong tục
명절을 쇠다 |  | đón (ăn) Tết, lễ
세시 풍속 | tuế thời phong tục | phong tục theo mùa trong năm
풍습 | phong tập | phong tục
귀성객 | quy tỉnh khách | người về quê
민족대이동 | dân tộc đại di động | cuộc đại di chuyển của dân tộc
명절 증후군 | chứng hậu quần | hội chứng sau ngày lễ
황금연휴 | hoàng kim liên hưu | kỳ nghỉ dài (vàng)
한식 | hàn thực | Tết Hàn thực
단오제 | đoan ngọ tế | lễ hội Đoan ngọ
동지 | đông chí | Đông chí
팥죽 |  | cháo đậu đỏ
양력 | dương lịch | dương lịch
절기 | tiết khí | tiết khí
부정 | bất tịnh | điều xấu, xui xẻo
부정을 막다 |  | ngăn điều xấu
# Trò chơi dân gian, bài hát
팽이치기 |  | chơi con quay
제기차기 |  | đá cầu
줄다리기 |  | kéo co
그네뛰기 |  | đánh đu
윷 |  | que Yut
말 |  | quân cờ
승부를 겨루다 | thắng phụ | phân thắng bại
결승점 | quyết thắng điểm | đích
무효 | vô hiệu | vô hiệu
동요 | đồng dao | bài hát thiếu nhi, đồng dao
쟁반 | tranh bàn | cái mâm, khay
댕기 |  | dải buộc tóc
어저께 |  | hôm qua (= 어제)
비추다 |  | chiếu sáng
# Từ khác trong bài
견과류 | kiên quả loại | các loại hạt
깨물다 |  | cắn
딱딱하다 |  | cứng
수다를 떨다 |  | tán gẫu
찜질방 | phòng | phòng xông hơi
마땅하다 |  | thích hợp, xứng đáng
노총각 | lão tổng giác | trai già (chưa vợ)
앞두다 |  | sắp đến (việc gì)
위로하다 | úy lạo | an ủi
한숨도 못 자다 |  | không chợp mắt được chút nào
신혼집 | tân hôn | nhà của vợ chồng mới cưới
입이 (딱) 벌어지다 |  | há hốc miệng (ngạc nhiên)
퇴근길 | thoái cần | đường đi làm về
책꽂이 |  | giá sách
꽂다 |  | cắm, cài, xếp (vào)
중간 | trung gian | giữa chừng
사흘 |  | ba ngày
나흘 |  | bốn ngày
닷새 |  | năm ngày
주먹 |  | nắm tay
빠져나가다 |  | thoát ra khỏi
예부터 |  | từ xưa
# Từ bổ sung
기원하다 | kỳ nguyện | cầu mong
후손 | hậu tôn | con cháu
물려받다 |  | được thừa hưởng
불길하다 | bất cát | không may, gở
자정 | tý chính | nửa đêm
들여놓다 |  | mang vào trong
대나무 |  | cây tre
복조리 | phúc | rổ vo gạo cầu phúc
식혜 | thực hê | nước gạo ngọt
음복 | ẩm phúc | ăn lộc (đồ cúng)
불을 피우다 |  | nhóm lửa
무의미하다 | vô ý nghĩa | vô nghĩa
한가운데 |  | chính giữa
전통술 | truyền thống | rượu truyền thống
찾아보다 |  | tìm, tra
인사드리다 |  | đến chào hỏi (kính ngữ)
= 8 | 여가 생활 | Sinh hoạt giải trí
# Hoạt động giải trí
여가 | dư hạ | thời gian rảnh, giải trí
여가 활동 |  | hoạt động giải trí
여가 활동을 즐기다 |  | tận hưởng hoạt động giải trí
취미 활동을 하다 |  | sinh hoạt sở thích
문화생활을 하다 |  | tham gia sinh hoạt văn hóa
사회 활동 |  | hoạt động xã hội
레포츠 |  | thể thao giải trí
레저 스포츠 |  | thể thao giải trí (leisure)
자기 계발 | tự kỷ khải phát | phát triển bản thân
악기 | nhạc khí | nhạc cụ
전통악기 |  | nhạc cụ truyền thống
가야금 |  | đàn Gayageum
플루트 |  | sáo flute
뮤지컬 |  | nhạc kịch
헬스 |  | tập thể hình (gym)
재즈댄스 |  | nhảy jazz
암벽등반 | nham bích đăng phàn | leo vách đá
패러글라이딩 |  | dù lượn
달리기 |  | chạy bộ
템플 스테이 |  | trải nghiệm ở chùa
# Tận hưởng thời gian rảnh
여가를 즐기다 |  | tận hưởng thời gian rảnh
여가 시간을 보내다 |  | trải qua thời gian rảnh
여가 시설 | thi thiết | cơ sở vui chơi giải trí
여가 문화 |  | văn hóa giải trí
시간을 내다 |  | dành thời gian
투자하다 | đầu tư | đầu tư
활용하다 | hoạt dụng | tận dụng, sử dụng
알차다 |  | có ích, bổ ích
재충전하다 | tái sung điện | nạp lại năng lượng
활력 | hoạt lực | sức sống
활력을 주다 |  | đem lại sức sống
활력소가 되다 |  | trở thành nguồn sinh lực
활기차다 | hoạt khí | tràn đầy sức sống
체력 | thể lực | thể lực
체력을 키우다 |  | rèn luyện thể lực
일석이조 | nhất thạch nhị điểu | một công đôi việc
장비 | trang bị | thiết bị, dụng cụ
고소공포증 | cao sở khủng bố chứng | chứng sợ độ cao
다도 | trà đạo | trà đạo
명상 | minh tưởng | thiền định
# Từ có -적 (tính chất)
창의적 | sáng ý đích | có tính sáng tạo
창조적 | sáng tạo đích | mang tính sáng tạo
정신적 | tinh thần đích | về mặt tinh thần
신체적 | thân thể đích | về mặt thể chất
생산적 | sinh sản đích | hiệu quả, năng suất
지속적 | trì tục đích | liên tục, bền bỉ
이국적 | dị quốc đích | mang nét nước ngoài
# Từ khác trong bài
귀찮다 |  | phiền, ngại
막상 |  | đến khi thực sự (làm)
아깝다 |  | tiếc, phí
망설이다 |  | do dự
꽤 |  | khá
더욱 |  | càng, hơn nữa
전부 | toàn bộ | toàn bộ
조화 | điều hòa | sự hài hòa
물음 |  | câu hỏi
방안 | phương án | phương án
실시하다 | thực thi | thực hiện, thi hành
상류층 | thượng lưu tầng | tầng lớp thượng lưu
경쟁력 | cạnh tranh lực | sức cạnh tranh
구체화하다 | cụ thể hóa | cụ thể hóa
지원 | chi viện | sự hỗ trợ
에너지 |  | năng lượng
외우다 |  | học thuộc
두뇌 | đầu não | não, trí óc
찾아다니다 |  | đi tìm khắp nơi
얼마든지 |  | bao nhiêu cũng được, thoải mái
# Từ bổ sung
주5일 근무제 | chu ngũ nhật cần vụ chế | chế độ làm việc 5 ngày/tuần
여건 | dữ kiện | điều kiện
유형 | loại hình | loại hình
활성화되다 | hoạt tính hóa | được đẩy mạnh
창출하다 | sáng xuất | tạo ra
장려하다 | tưởng lệ | khuyến khích
모색하다 | mô sách | tìm kiếm (cách)
측면 | trắc diện | phương diện
노동 | lao động | lao động
영향을 미치다 | ảnh hưởng | gây ảnh hưởng
창의력 | sáng ý lực | khả năng sáng tạo
집중력 | tập trung lực | khả năng tập trung
몇몇 |  | một vài
사내 | xã nội | trong công ty
경영 | kinh doanh | kinh doanh, quản lý
참선 | tham thiền | tham thiền
= 9 | 직장 | Nơi làm việc
# Đời sống công sở
퇴사 | thoái xã | nghỉ việc ở công ty
승진 | thăng tiến | thăng chức
전근 | chuyển cần | chuyển nơi làm (cùng công ty)
이직 | di chức | chuyển việc
(회사를) 옮기다 |  | chuyển (công ty)
(회사를) 차리다 |  | mở (công ty)
정년퇴직 | đình niên thoái chức | nghỉ hưu đúng tuổi
사직서 | từ chức thư | đơn xin thôi việc
퇴직금 | thoái chức kim | tiền trợ cấp thôi việc
출근 |  | đi làm
퇴근 |  | tan làm
외근 | ngoại cần | làm việc bên ngoài
조퇴 | tảo thoái | về sớm
야근 | dạ cần | làm thêm buổi tối
근무 시간 | cần vụ | giờ làm việc
지각 | trì khắc | đi muộn
부하 직원 | bộ hạ | nhân viên cấp dưới
연봉 | niên bổng | lương năm
수당 | thủ đương | phụ cấp
보너스 |  | tiền thưởng
# Loại công ty, phòng ban
자동차 회사 |  | công ty ô tô
증권 회사 | chứng khoán | công ty chứng khoán
보험 회사 | bảo hiểm | công ty bảo hiểm
IT 회사 |  | công ty công nghệ thông tin
가전제품 회사 | gia điện chế phẩm | công ty đồ điện gia dụng
부서 | bộ thự | phòng ban
총무부 | tổng vụ bộ | phòng hành chính
경리부 | kinh lý bộ | phòng kế toán
인사부 | nhân sự bộ | phòng nhân sự
업무부 | nghiệp vụ bộ | phòng nghiệp vụ
영업부 | doanh nghiệp bộ | phòng kinh doanh
생산부 | sinh sản bộ | phòng sản xuất
무역부 | mậu dịch bộ | phòng thương mại
품질관리부 | phẩm chất quản lý bộ | phòng quản lý chất lượng
# Chức vụ (từ cao xuống thấp)
회장 | hội trưởng | chủ tịch
부사장 | phó xã trưởng | phó giám đốc
전무 | chuyên vụ | giám đốc điều hành cấp cao
상무 | thường vụ | giám đốc điều hành
이사 | lý sự | giám đốc (thành viên ban điều hành)
부장 | bộ trưởng | trưởng phòng
차장 | thứ trưởng | phó phòng
과장 | khóa trưởng | trưởng ban
대리 | đại lý | phó ban, trợ lý
사원 | xã viên | nhân viên
# Căng thẳng
스트레스를 주다 |  | gây căng thẳng
스트레스가 풀리다 |  | hết căng thẳng
야단맞다 |  | bị mắng
월요병 | nguyệt diệu bệnh | "bệnh thứ Hai" (mệt mỏi đầu tuần)
# Từ khác trong bài
구내식당 | cấu nội thực đường | nhà ăn trong cơ quan
알아듣다 |  | nghe hiểu
갖다 드리다 |  | mang đến (cho người trên)
습도 | thấp độ | độ ẩm
사유 | sự do | lý do
퇴임식 | thoái nhiệm thức | lễ nghỉ hưu
대강당 | đại giảng đường | hội trường lớn
뜻밖 |  | bất ngờ, ngoài dự đoán
마음껏 |  | thỏa thích
연중 | niên trung | trong năm
수강생 | thụ giảng sinh | học viên
미만 | vị mãn | dưới, chưa đến
또래 |  | cùng lứa tuổi
또박또박 |  | rành rọt, rõ ràng
경의를 표하다 | kính ý | bày tỏ lòng kính trọng
소용없다 | sở dụng | vô ích
능률 | năng suất | năng suất, hiệu suất
낮잠 |  | giấc ngủ trưa
졸음 |  | cơn buồn ngủ
껌 |  | kẹo cao su
엎드리다 |  | nằm sấp, gục xuống
비뚤어지다 |  | bị lệch, méo
구부러지다 |  | bị cong
스트레칭 |  | động tác giãn cơ
복사기 |  | máy photocopy
스테이플러 (를 찍다) |  | (bấm) dập ghim
정성을 다하다 | tinh thành | dốc hết tâm huyết
불평하다 | bất bình | phàn nàn
해내다 |  | làm được, hoàn thành
소홀히 | sơ hốt | lơ là, cẩu thả
전공을 살리다 |  | phát huy chuyên ngành
무역학 | mậu dịch học | ngành thương mại
# Từ bổ sung
평생직장 | bình sinh chức trường | nơi làm việc trọn đời
한솥밥을 먹다 |  | ăn chung một nồi cơm (gắn bó)
외환 위기 | ngoại hoán nguy cơ | khủng hoảng ngoại hối
해고하다 | giải cố | sa thải
재테크 |  | quản lý tài sản, đầu tư
노후 | lão hậu | tuổi già
연봉제 |  | chế độ lương năm
도입되다 | đạo nhập | được đưa vào
치열하다 | sí liệt | gay gắt
끊임없이 |  | không ngừng
유대 관계 | nữu đới quan hệ | quan hệ gắn bó
조직 | tổ chức | tổ chức
중요시하다 |  | coi trọng
우선시하다 |  | đặt lên hàng đầu
부서원 |  | nhân viên trong phòng
샐러리맨 |  | người làm công ăn lương
= 10 | 절약 | Tiết kiệm
# Tiết kiệm
적금 | tích kim | tiền gửi tiết kiệm định kỳ
목돈 |  | khoản tiền lớn
푼돈 |  | tiền lẻ, món tiền nhỏ
헌책방 | sách phòng | hiệu sách cũ
재활용품 센터 | tái hoạt dụng phẩm | trung tâm đồ tái sử dụng
구두쇠 |  | người keo kiệt
검소하다 | kiệm tố | giản dị, tằn tiện
알뜰하다 |  | chi tiêu khéo, biết tiết kiệm
알뜰살뜰 |  | chắt chiu, tằn tiện
에너지 절약 |  | tiết kiệm năng lượng
자원 절약 | tư nguyên | tiết kiệm tài nguyên
시간 절약 |  | tiết kiệm thời gian
소비 절약 | tiêu phí | tiết kiệm tiêu dùng
절약 정신 | tinh thần | tinh thần tiết kiệm
# Tiêu dùng
돈을 쓰다 |  | tiêu tiền
소비하다 | tiêu phí | tiêu dùng
낭비하다 | lãng phí | lãng phí
돈을 펑펑 쓰다 |  | tiêu tiền vung tay
돈을 물 쓰듯 하다 |  | tiêu tiền như nước
밑 빠진 독에 물 붓기 |  | đổ nước vào chum thủng (công cốc)
# Chi phí sinh hoạt
식비 | thực phí | tiền ăn
문화·레저비 |  | chi phí văn hóa, giải trí
육아·교육비 | dục nhi, giáo dục phí | chi phí nuôi dạy con
경조사비 | khánh điếu sự phí | tiền mừng cưới, phúng viếng
의료비 | y liệu phí | chi phí y tế
잔액 | tàn ngạch | số dư
# Thẻ tín dụng
무이자 할부 | vô lợi tử | trả góp không lãi
결제 대금 | quyết tế đại kim | tiền phải thanh toán (thẻ)
한도 초과 | hạn độ siêu quá | vượt hạn mức
카드값 |  | tiền thẻ (phải trả)
명세서 | minh tế thư | bảng kê chi tiết
# Từ khác trong bài
전기가 나가다 |  | mất điện
밤을 새우다 |  | thức trắng đêm
편찮다 |  | ốm (kính ngữ của 아프다)
자리를 비우다 |  | rời khỏi chỗ
상관 | tương quan | liên quan
체온 | thể ôn | nhiệt độ cơ thể
이면지 | lý diện chỉ | giấy đã dùng một mặt
없애다 |  | làm mất, loại bỏ
불필요하다 | bất tất yếu | không cần thiết
횟수 | hồi số | số lần
시청 | thị thính | việc xem (TV)
충전 | sung điện | sạc điện
사항 | sự hạng | điều, mục
전력 | điện lực | điện năng
원격 조정 | viễn cách điều chỉnh | điều khiển từ xa
멀티탭 |  | ổ cắm nhiều lỗ
밝기 |  | độ sáng
받아들이다 |  | tiếp nhận
세탁물 | tẩy trạc vật | đồ giặt
티끌 |  | hạt bụi
태산 | Thái Sơn | núi Thái Sơn, núi lớn
덩어리 |  | khối, cục
비유하다 | tỉ dụ | ví von
세대 | thế đại | thế hệ
세기 | thế kỷ | thế kỷ
자식 | tử tức | con cái
키우다 |  | nuôi, nuôi dạy
이루어지다 |  | được thực hiện, diễn ra
발전시키다 | phát triển | làm phát triển
형식 | hình thức | hình thức
형태 | hình thái | hình thái, kiểu
일정하다 | nhất định | nhất định, cố định
# Phong trào tiết kiệm, chuyện "Jaringobi"
운동 | vận động | phong trào
(운동이) 일어나다 |  | (phong trào) nổi lên
물자 | vật tư | vật tư, đồ dùng
약자 | lược tự | chữ viết tắt
국민 | quốc dân | nhân dân, người dân
이기다 |  | vượt qua, chiến thắng
손때가 묻다 |  | có vết tay (đã qua sử dụng)
값싸다 |  | rẻ
생겨나다 |  | ra đời, xuất hiện
자린고비 |  | người bủn xỉn
지나치게 |  | quá mức
유래되다 | do lai | bắt nguồn
제사 | tế tự | cúng giỗ
태우다 |  | đốt
절다 |  | ngấm (dầu, muối)
전해지다 | truyền | được truyền lại
굴비 |  | cá đù vàng khô
천장 | thiên chướng | trần nhà
매달다 |  | treo
부채 |  | cái quạt tay
닳다 |  | mòn
뒷짐을 지다 |  | chắp tay sau lưng
욕심 | dục tâm | lòng tham
진정하다 | chân chính | chân chính, thực sự
나눔 |  | sự sẻ chia
= 11 | 결혼 | Hôn nhân
# Hôn nhân
혼인 | hôn nhân | hôn nhân
연애결혼 | luyến ái | kết hôn do yêu nhau
중매결혼 | trọng môi | kết hôn qua mai mối
독신 | độc thân | độc thân
이혼 | ly hôn | ly hôn
재혼 | tái hôn | tái hôn
결혼관 | kết hôn quan | quan niệm về hôn nhân
혼수 | hôn nhu | đồ cưới (sắm cho nhà mới)
# Quen biết, hẹn hò
이상형 | lý tưởng hình | mẫu người lý tưởng
배우자 | phối ngẫu giả | người bạn đời
신랑감 |  | người đáng làm chồng
신붓감 |  | người đáng làm vợ
맞선을 보다 |  | đi xem mắt
데이트를 하다 |  | hẹn hò
교제 | giao tế | sự quen biết, qua lại
짝사랑 |  | yêu đơn phương
천생연분 | thiên sinh duyên phận | duyên trời định
연상 | niên thượng | (người) lớn tuổi hơn
연하 | niên hạ | (người) nhỏ tuổi hơn
자상하다 | tử tường | chu đáo, ân cần
# Lễ cưới
상견례 | tương kiến lễ | buổi gặp mặt hai gia đình
예식장 | lễ thức trường | nơi tổ chức lễ cưới
웨딩홀 |  | sảnh cưới
청첩장 | thỉnh thiếp trạng | thiệp cưới
축의금 | chúc ý kim | tiền mừng cưới
신랑 | tân lang | chú rể
주례 | chủ lễ | người chủ hôn
주례사 |  | lời chủ hôn
폐백 | tệ bạch | lễ ra mắt nhà chồng
피로연 | phi lộ yến | tiệc cưới
하객 | hạ khách | khách dự cưới
웨딩드레스 |  | váy cưới
전통 혼례 | truyền thống hôn lễ | hôn lễ truyền thống
큰절 |  | lạy (cúi lạy sát đất)
대추 |  | táo tàu
자손이 번성하다 | tử tôn phồn thịnh | con cháu đông đúc
# Gia đình sau khi cưới
장인 | trượng nhân | bố vợ
장모 | trượng mẫu | mẹ vợ
시아버지 |  | bố chồng
시어머니 |  | mẹ chồng
시댁 | thị trạch | nhà chồng
친정 | thân đình | nhà bố mẹ đẻ (của vợ)
부부 | phu phụ | vợ chồng
사모님 |  | phu nhân, vợ (của thầy)
낳다 |  | sinh, đẻ
출산하다 | xuất sản | sinh con
자녀를 양육하다 | dưỡng dục | nuôi dạy con cái
차남 | thứ nam | con trai thứ
장녀 | trưởng nữ | con gái cả
# Từ khác trong bài
반대 | phản đối | sự phản đối
종교 | tông giáo | tôn giáo
세대 차이 |  | khác biệt thế hệ
숫자 | số tự | con số
한자 | Hán tự | chữ Hán
제날짜 |  | đúng ngày
서양식 | tây dương thức | kiểu phương Tây
서구 | tây âu | phương Tây
양식 | dạng thức | kiểu, phong cách
절차 | tiết thứ | thủ tục, trình tự
축소되다 | súc tiểu | được thu gọn
간소화 | giản tố hóa | đơn giản hóa
차별화되다 | sai biệt hóa | được làm cho khác biệt
문화권 | văn hóa quyển | vùng văn hóa
전형적 | điển hình đích | điển hình
전반적 | toàn ban đích | nhìn chung, toàn bộ
곤란하다 | khốn nan | khó khăn, khó xử
급증하다 | cấp tăng | tăng vọt
추세 | xu thế | xu thế
비율 | tỷ suất | tỷ lệ
이혼율 |  | tỷ lệ ly hôn
황혼 이혼 | hoàng hôn | ly hôn khi về già
노동력 | lao động lực | sức lao động
대조 | đối chiếu | sự tương phản
밝히다 |  | nói rõ, bày tỏ
필수 | tất tu | bắt buộc
외로움 |  | nỗi cô đơn
늙다 |  | già đi
기혼자 | ký hôn giả | người đã kết hôn
축복하다 | chúc phúc | chúc phúc
분석 | phân tích | sự phân tích
프로필 |  | hồ sơ cá nhân
종합적 | tổng hợp đích | tổng hợp
개방되다 | khai phóng | được mở (cho mọi người)
수행하다 | toại hành | thực hiện
주선하다 | chu toàn | làm mối, sắp xếp (gặp gỡ)
중매인 |  | người mai mối
비정기적 | phi định kỳ đích | không định kỳ
이벤트 |  | sự kiện
의식 조사 | ý thức điều tra | khảo sát nhận thức
과학적이다 | khoa học đích | mang tính khoa học
한마디로 |  | nói tóm lại
해결사 | giải quyết sĩ | người giải quyết
곁 |  | bên cạnh
학벌 | học phiệt | học vấn (trường, bằng cấp)
적령기 | thích linh kỳ | độ tuổi thích hợp
이르다 |  | đạt đến, tới
장래성 | tương lai tính | triển vọng
애정 | ái tình | tình cảm, tình yêu thương
생활양식 | sinh hoạt dạng thức | lối sống
= 12 | 사건과 사고 | Sự cố và tai nạn
# Sự việc, thiên tai
사건 | sự kiện | vụ việc, sự cố
사건이 발생하다 |  | vụ việc xảy ra
사건을 해결하다 |  | giải quyết vụ việc
자연재해 | tự nhiên tai hại | thiên tai
집중호우 | tập trung hào vũ | mưa lớn tập trung
홍수 | hồng thủy | lũ lụt
지진 | địa chấn | động đất
인명 피해 | nhân mệnh bị hại | thiệt hại về người
피해를 입다 / 보다 |  | bị thiệt hại
큰일(이) 나다 |  | xảy ra chuyện lớn
신고하다 | thân cáo | trình báo
구조하다 | cứu trợ | cứu hộ, cứu
구조대(원) | cứu trợ đội viên | (nhân viên) đội cứu hộ
응급처치 | ứng cấp xử trí | sơ cứu
# Tai nạn
사고가 나다 |  | xảy ra tai nạn
사고를 당하다 |  | bị tai nạn
안전사고 | an toàn sự cố | tai nạn do mất an toàn
인명 사고 |  | tai nạn chết người
대형 사고 |  | tai nạn lớn
과속 운전 | quá tốc | lái xe quá tốc độ
음주 운전 | ẩm tửu | lái xe khi say rượu
화재가 나다 / 발생하다 | hỏa tai | xảy ra hỏa hoạn
미끄러지다 |  | trượt, trơn ngã
실종되다 | thất tung | mất tích
부딪히다 |  | bị va, bị đâm
쓰러지다 |  | ngã gục, ngất
도난 사고 | đạo nạn | vụ mất trộm
조난 사고 | tao nạn | tai nạn gặp nạn (lạc, mắc kẹt)
유출 사고 | lưu xuất | sự cố rò rỉ
삐다 |  | bong gân, trật
화상을 입다 | hỏa thương | bị bỏng
코피가 나다 |  | chảy máu cam
# Đưa tin
속보 | tốc báo | tin nhanh
주요 뉴스 |  | tin chính
피해자 | bị hại giả | nạn nhân
피의자 | bị nghi giả | nghi phạm
목격자 | mục kích giả | nhân chứng
목격하다 |  | chứng kiến
사망자 | tử vong giả | người chết
부상자 | phụ thương giả | người bị thương
실종자 |  | người mất tích
사건 / 사고 현장 |  | hiện trường vụ việc / tai nạn
보도하다 | báo đạo | đưa tin
# Xử lý, phòng ngừa
처벌하다 | xử phạt | xử phạt
부주의하다 | bất chú ý | bất cẩn
보상하다 | bổ thường | bồi thường
대책을 세우다 | đối sách | lập đối sách
해결책 |  | giải pháp
대비책 |  | biện pháp phòng bị
조치를 취하다 | thố trí | áp dụng biện pháp
강화하다 | cường hóa | tăng cường
구명조끼 | cứu mệnh | áo phao
구조 장비 |  | thiết bị cứu hộ
보호구역 | bảo hộ khu vực | khu vực bảo vệ
대피하다 | đãi tị | sơ tán
비치되다 | bị trí | được đặt sẵn
추가하다 | truy gia | bổ sung
점검하다 |  | kiểm tra
인터넷 보안 | bảo an | bảo mật internet
개인 정보 |  | thông tin cá nhân
통계 | thống kê | thống kê
# Sơ cứu
의식이 있다 / 없다 | ý thức | còn / mất ý thức
숨을 쉬다 |  | thở
심장 | tâm tạng | tim
임시로 | lâm thời | tạm thời
눕히다 |  | đặt nằm
평평하다 | bình bình | bằng phẳng
콧구멍 |  | lỗ mũi
솜 |  | bông
부위 | bộ vị | chỗ, vùng (cơ thể)
식히다 |  | làm nguội, làm mát
차갑다 |  | lạnh
얼음(주머니) |  | (túi) đá
천 |  | vải
붕대로 감다 | băng đới | băng bó
찜질하다 |  | chườm
소독약 | tiêu độc dược | thuốc sát trùng
연고 | nhuyễn cao | thuốc mỡ
일회용 밴드 | nhất hồi dụng | băng dán cá nhân
통증 | thống chứng | cơn đau
# Từ khác trong bài
하마터면 |  | suýt nữa thì
잠그다 |  | khóa
눈길 |  | đường tuyết
바퀴 |  | bánh xe
소방차 | tiêu phòng xa | xe cứu hỏa
소방관 |  | lính cứu hỏa
응급차 |  | xe cấp cứu
경찰차 |  | xe cảnh sát
실려 가다 |  | được chở đi
이어지다 |  | kéo dài, tiếp diễn
늦더위 |  | nóng cuối mùa
물놀이 |  | chơi dưới nước
피서객 | tị thử khách | khách đi nghỉ mát
하천 | hà xuyên | sông suối
강물 |  | nước sông
휴양지 | hưu dưỡng địa | nơi nghỉ dưỡng
소리를 치다 |  | hét lên
등산객 | đăng sơn khách | người leo núi
절벽 | tuyệt bích | vách đá
화제가 되다 | thoại đề | trở thành đề tài bàn tán
건 | kiện | vụ (đơn vị đếm)
현금인출기 | hiện kim dẫn xuất cơ | máy rút tiền
취사 행위 | xuy sự hành vi | việc nấu nướng (ngoài trời)
건조하다 | can táo | khô hanh
곳곳 |  | khắp nơi
담배꽁초 |  | đầu mẩu thuốc lá
우려되다 | ưu lự | bị lo ngại
누군가 |  | ai đó
트럭 |  | xe tải
목숨 |  | tính mạng
철로 | thiết lộ | đường ray
뛰어들다 |  | lao vào, nhảy vào
이슈 |  | vấn đề nóng
추모하다 | truy mộ | tưởng nhớ
기꺼이 |  | sẵn lòng
희생 | hy sinh | sự hy sinh
숨지다 |  | qua đời
무릅쓰다 |  | bất chấp
지역사회 | địa vực xã hội | cộng đồng địa phương
시민 단체 |  | tổ chức dân sự
소액 | tiểu ngạch | số tiền nhỏ
한순간 |  | trong khoảnh khắc
잊히다 |  | bị lãng quên
가슴속 |  | trong lòng
각박하다 | khắc bạc | khắc nghiệt, lạnh lùng
되돌아보다 |  | nhìn lại
= 13 | 교육제도 | Chế độ giáo dục
# Chế độ giáo dục, trường học
교육제도 | giáo dục chế độ | chế độ giáo dục
교육과정 | giáo dục quá trình | chương trình giáo dục
현행 | hiện hành | hiện hành
초등교육 | sơ đẳng | giáo dục tiểu học
중등교육 | trung đẳng | giáo dục trung học (THCS, THPT)
고등교육 | cao đẳng | giáo dục đại học
의무교육 | nghĩa vụ | giáo dục bắt buộc
공교육 | công giáo dục | giáo dục công
사교육 | tư | giáo dục tư (học thêm)
학교교육 |  | giáo dục ở trường
국립학교 | quốc lập | trường quốc lập
공립학교 | công lập | trường công lập (địa phương)
사립학교 | tư lập | trường tư thục
놀이방 |  | nhóm trẻ (tư nhân)
보육원 | bảo dục viện | nhà trẻ
사이버 대학교 |  | đại học trực tuyến
인문계 | nhân văn hệ | (trường) phổ thông hệ học thuật
실업계 | thực nghiệp hệ | (trường) phổ thông hệ nghề
특수 목적 고등학교 | đặc thù mục đích | trường THPT chuyên
대안 학교 | đại án | trường giáo dục thay thế
홈스쿨링 |  | học tại nhà
정규 과정 | chính quy | chương trình chính quy
비인가 | phi nhận khả | chưa được cấp phép
고3 | cao tam | học sinh lớp 12
학창 시절 | học song thời tiết | thời đi học
교육부 장관 | giáo dục bộ trưởng quan | bộ trưởng Bộ Giáo dục
# Thi đại học
입시 | nhập thí | thi tuyển sinh
진학률 | tiến học suất | tỷ lệ học lên
수험생 | thụ nghiệm sinh | thí sinh
재수하다 | tái tu | ôn thi lại (năm sau)
대학수학능력시험 (수능) |  | kỳ thi năng lực vào đại học
모의고사 | mô nghĩ khảo tra | thi thử
내신 성적 | nội thân | điểm học bạ
논술 고사 | luận thuật khảo tra | thi viết luận
심층 면접 | thâm tầng diện tiếp | phỏng vấn chuyên sâu
정시 | định thì | đợt tuyển chính (xét điểm 수능)
수시 | tùy thì | đợt tuyển sớm
학생 생활기록부 | ký lục bộ | sổ ghi chép sinh hoạt học sinh
특별 전형 | đặc biệt thuyên hành | xét tuyển đặc biệt
입학사정관 | nhập học tra định quan | cán bộ thẩm định tuyển sinh
검정고시 | kiểm định khảo thí | thi lấy bằng (cho người không học chính quy)
선발하다 | tuyển bạt | tuyển chọn
시험을 치르다 |  | dự thi
시험에 붙다 |  | thi đỗ
야간 자율 학습 | dạ gian tự luật học tập | tự học buổi tối
보충하다 | bổ sung | bổ sung
# Các loại hình giáo dục
조기교육 | tảo kỳ | giáo dục sớm
영재교육 | anh tài | giáo dục năng khiếu
특수교육 | đặc thù | giáo dục đặc biệt (người khuyết tật)
평생교육 | bình sinh | giáo dục suốt đời
평생학습 |  | học tập suốt đời
온라인 교육 |  | giáo dục trực tuyến
해외 유학 |  | du học nước ngoài
조기 유학 |  | du học sớm (từ nhỏ)
가정교육 |  | giáo dục gia đình
인격 | nhân cách | nhân cách
인성 | nhân tính | nhân cách, tính người
사상 | tư tưởng | tư tưởng
원어민 | nguyên ngữ dân | người bản ngữ
교육비 |  | chi phí giáo dục
학부모 | học phụ mẫu | phụ huynh học sinh
교육열이 높다 | giáo dục nhiệt | nhiệt huyết giáo dục cao
기러기 아빠 |  | "bố ngỗng trời" (ở lại một mình gửi tiền cho vợ con du học)
치맛바람 |  | sự can thiệp thái quá của các bà mẹ
고액 과외 | cao ngạch | học thêm giá cao
# Đánh giá, tranh luận
찬성하다 | tán thành | tán thành
근거 | căn cứ | căn cứ, lý do
중립적 | trung lập đích | trung lập
부작용 | phó tác dụng | tác dụng phụ
강제성 | cưỡng chế tính | tính bắt buộc
자율적 | tự luật đích | tự giác, tự chủ
소속감 | sở thuộc cảm | cảm giác gắn bó (thuộc về)
적응력 | thích ứng lực | khả năng thích ứng
거부감 | cự phủ cảm | cảm giác phản cảm, ác cảm
막막하다 | mạc mạc | mờ mịt
현저히 | hiển trứ | một cách rõ rệt
정서적 | tình tự đích | về mặt tình cảm
안정되다 | an định | ổn định
가정적 | gia đình | chăm lo gia đình
통념 | thông niệm | quan niệm chung
설명문 | thuyết minh văn | bài thuyết minh
주장하다 | chủ trương | khẳng định, cho rằng
글쓴이 |  | người viết
필자 | bút giả | người viết, tác giả
칼럼 |  | chuyên mục (báo)
# Kinh tế, thống kê
가계 | gia kế | kinh tế hộ gia đình
가구 | gia khẩu | hộ gia đình
지출하다 | chi xuất | chi tiêu
지출액 | chi xuất ngạch | số tiền chi
총액 | tổng ngạch | tổng số tiền
국민소득 | quốc dân sở đắc | thu nhập quốc dân
불황 | bất huống | suy thoái kinh tế
비중 | tỷ trọng | tỷ trọng
부담 | phụ đảm | gánh nặng
억 | ức | trăm triệu
조 | triệu | nghìn tỷ
이용률 | lợi dụng suất | tỷ lệ sử dụng
해석하다 | giải thích | lý giải, giải thích
깨다 |  | phá vỡ
# Từ khác
시행되다 | thi hành | được thi hành
검증하다 | kiểm chứng | kiểm chứng
비롯하다 |  | bắt đầu từ, kể cả
참고하다 | tham khảo | tham khảo
대표적으로 | đại biểu | tiêu biểu là
협의회 | hiệp nghị hội | hội đồng
연령 | niên linh | độ tuổi
아동 | nhi đồng | trẻ em
해양 | hải dương | biển, hải dương
속하다 | thuộc | thuộc về
원고 | nguyên cảo | bản thảo
긴장을 풀다 |  | thả lỏng, bớt căng thẳng
정치 | chính trị | chính trị
갖춰지다 |  | được trang bị đầy đủ
들이다 |  | bỏ ra (tiền, thời gian)
매달리다 |  | bám lấy, dồn hết sức vào
맞추다 |  | làm cho phù hợp
공헌하다 | cống hiến | cống hiến
본받다 |  | noi gương
주석 | chủ tịch | chủ tịch
가족애 | gia tộc ái | tình cảm gia đình
단지 | đãn chỉ | chỉ, đơn thuần
학습능력 |  | năng lực học tập
유도하다 | dụ đạo | hướng dẫn, dẫn dắt (ai đó làm gì)
이끌다 |  | dẫn dắt
어휘력 | ngữ vựng lực | vốn từ
웬만하면 |  | nếu có thể thì
창가 |  | bên cửa sổ
압박 | áp bách | sức ép, áp lực
굴레 |  | xiềng xích, sự ràng buộc
벗어나다 |  | thoát khỏi
오로지 |  | chỉ duy nhất
달하다 | đạt | đạt tới
최소한 | tối tiểu hạn | tối thiểu
아울러 |  | đồng thời, ngoài ra
복습 | phục tập | ôn bài
노트 |  | vở ghi
웃음 |  | tiếng cười, nụ cười
언론 | ngôn luận | báo chí, truyền thông
양적 | lượng đích | về mặt số lượng
팽창 | bành trướng | sự mở rộng
각급 학교 | các cấp | trường các cấp
취학률 | tựu học suất | tỷ lệ đi học
내세우다 |  | đưa ra, nêu lên
신분 | thân phận | thân phận, địa vị
밀접하다 | mật tiếp | mật thiết
연관성 | liên quan tính | tính liên quan
증명하다 | chứng minh | chứng minh
개화기 | khai hóa kỳ | thời kỳ khai hóa
열의 | nhiệt ý | lòng nhiệt tình
출세 | xuất thế | thành đạt, công danh
욕구 | dục cầu | nhu cầu, khát vọng
변형되다 | biến hình | bị biến đổi
근대 | cận đại | thời cận đại
경제성장 | kinh tế thành trưởng | tăng trưởng kinh tế
인재 | nhân tài | nhân tài
공급 | cung cấp | sự cung cấp
요소 | yếu tố | yếu tố
수요 | nhu yếu | nhu cầu (cầu)
확대시키다 | khuếch đại | mở rộng
물적 자원 | vật đích tư nguyên | tài nguyên vật chất
인적 자원 |  | nguồn nhân lực
빈약하다 | bần nhược | nghèo nàn
수준 | thủy chuẩn | trình độ, mức
유례없이 | loại lệ | chưa từng có
급속하다 | cấp tốc | nhanh chóng
원동력 | nguyên động lực | động lực
간주되다 | khán tác | được coi là
지적되다 | chỉ trích | bị chỉ ra
사회 문제 |  | vấn đề xã hội
= 14 | 생활과 환경 | Đời sống và môi trường
# Vấn đề môi trường
환경문제 |  | vấn đề môi trường
환경오염 | hoàn cảnh ô nhiễm | ô nhiễm môi trường
오염되다 / 오염시키다 |  | bị ô nhiễm / làm ô nhiễm
지구온난화 | địa cầu ôn noãn hóa | sự nóng lên toàn cầu
기후변화 | khí hậu biến hóa | biến đổi khí hậu
이상 기온 | dị thường khí ôn | nhiệt độ bất thường
황사 | hoàng sa | bụi vàng
산성비 | toan tính | mưa axit
스모그 현상 |  | hiện tượng khói mù
대기오염 | đại khí | ô nhiễm không khí
수질오염 | thủy chất | ô nhiễm nguồn nước
토양오염 | thổ nhưỡng | ô nhiễm đất
사막화 | sa mạc hóa | sa mạc hóa
열대우림 | nhiệt đới vũ lâm | rừng mưa nhiệt đới
파괴 | phá hoại | sự phá hủy
생태계 | sinh thái hệ | hệ sinh thái
생물 | sinh vật | sinh vật
열대야 현상 | nhiệt đới dạ | hiện tượng đêm nóng
무더위 |  | cái nóng oi bức
폭설 | bạo tuyết | tuyết rơi dày
영하권 | linh hạ quyển | (vùng) nhiệt độ dưới 0°C
평균기온 | bình quân khí ôn | nhiệt độ trung bình
상승하다 | thượng thăng | tăng lên
이산화탄소 | nhị toan hóa thán tố | khí CO₂
온실가스 | ôn thất | khí nhà kính
심각성 | thâm khắc tính | tính nghiêm trọng
공해 | công hại | ô nhiễm (công cộng)
녹다 |  | tan
# Nguồn gây ô nhiễm
오염 물질 | vật chất | chất gây ô nhiễm
오염원 | nguyên | nguồn ô nhiễm
자동차 매연 | môi yên | khói xe ô tô
공장 폐수 | phế thủy | nước thải nhà máy
산업 폐기물 | sản nghiệp phế khí vật | chất thải công nghiệp
생활하수 | sinh hoạt hạ thủy | nước thải sinh hoạt
일회용품 | nhất hồi dụng phẩm | đồ dùng một lần
프레온가스 |  | khí freon
종이컵 |  | cốc giấy
티슈 |  | khăn giấy
나무젓가락 |  | đũa gỗ (dùng một lần)
비닐봉투 |  | túi ni lông
과대 포장 | quá đại bao trang | đóng gói quá mức
썩다 |  | thối rữa, phân hủy
석유 | thạch du | dầu mỏ
석탄 | thạch thán | than đá
# Bảo vệ môi trường
환경보호 |  | bảo vệ môi trường
자원 | tư nguyên | tài nguyên
재활용하다 | tái hoạt dụng | tái chế, tái sử dụng
재활용품 |  | đồ tái chế
재활용 수거함 | thu khứ hàm | thùng thu gom đồ tái chế
수거하다 |  | thu gom
재생하다 | tái sinh | tái chế, tái sinh
폐휴지 | phế hưu chỉ | giấy vụn
그린벨트 |  | vành đai xanh
무공해 에너지 | vô công hại | năng lượng sạch
친환경 | thân hoàn cảnh | thân thiện với môi trường
환경친화적 제품 |  | sản phẩm thân thiện môi trường
환경보호 단체 |  | tổ chức bảo vệ môi trường
환경 지킴이 |  | người gìn giữ môi trường
인간환경회의 |  | Hội nghị về Môi trường con người (1972)
리우환경회의 |  | Hội nghị Môi trường Rio (1992)
녹색 성장 | lục sắc thành trưởng | tăng trưởng xanh
리필 제품 |  | sản phẩm dạng nạp lại
자제하다 | tự chế | hạn chế, kiềm chế
아나바다 운동 |  | phong trào "tiết kiệm, chia sẻ, trao đổi, tái sử dụng"
장터 |  | chợ phiên
보전하다 | bảo toàn | bảo tồn
기여하다 | ký dữ | đóng góp
실천 방안 |  | phương án thực hiện
# Thời tiết, đời sống
기상청 | khí tượng sảnh | cục khí tượng
일기 | nhật khí | thời tiết
냉방 | lãnh phòng | làm mát (điều hòa)
온수 | ôn thủy | nước nóng
실내 | thất nội | trong nhà
낮추다 |  | hạ thấp
자가용 | tự gia dụng | xe riêng
연착하다 | diên trước | (tàu, xe, máy bay) đến muộn
맑아지다 |  | trở nên trong lành
줄다 |  | giảm
별문제 | biệt vấn đề | vấn đề gì đặc biệt
소문 | sở văn | tin đồn
운동회 | vận động hội | hội thao
보수 | báo thù | thù lao, tiền công
인용 자료 | dẫn dụng | tài liệu trích dẫn
바닷속 |  | dưới đáy biển
분량 | phân lượng | lượng
톤 |  | tấn
그루 |  | cây (đơn vị đếm cây)
처리장 | xử lý trường | bãi xử lý
넘쳐나다 |  | tràn ngập
연습지 |  | giấy nháp
먹이 |  | thức ăn (của động vật)
상당히 | tương đương | khá, đáng kể
시각 | thời khắc | thời điểm, giờ
느려지다 |  | chậm lại
# Đọc: chợ chia sẻ, rừng
소위 | sở vị | cái gọi là
하나뿐이다 |  | chỉ có một
강조하다 | cường điệu | nhấn mạnh
행사명 |  | tên sự kiện
취급 품목 | thủ cập phẩm mục | mặt hàng nhận
도서 | đồ thư | sách
유아용품 | ấu nhi dụng phẩm | đồ dùng trẻ nhỏ
판매용 |  | dùng để bán
보조 도구 | bổ trợ đạo cụ | dụng cụ hỗ trợ
옷걸이 |  | mắc áo
진열대 | trần liệt đài | giá bày hàng
돗자리 |  | chiếu
숲 |  | rừng
폐 | phế | phổi
엄청나다 |  | khổng lồ, ghê gớm
갑작스럽다 |  | đột ngột
베다 |  | chặt (cây)
사용량 | sử dụng lượng | lượng sử dụng
한반도 | hàn bán đảo | bán đảo Hàn
남한 | nam hàn | Nam Hàn (Hàn Quốc)
가능성 | khả năng tính | khả năng
다시 말하면 |  | nói cách khác
죽이다 |  | làm chết
따라서 |  | do đó
# Từ khác
상징적 | tượng trưng đích | mang tính tượng trưng
위협하다 | uy hiếp | đe dọa
피부로 느끼다 |  | cảm nhận trực tiếp
대중화되다 | đại chúng hóa | được phổ biến rộng rãi
동참하다 | đồng tham | cùng tham gia
더불어 |  | cùng với
차원 | thứ nguyên | cấp, phương diện
움직임 |  | động thái, sự chuyển động
담당하다 | đảm đương | phụ trách
환경부 |  | Bộ Môi trường
국토 | quốc thổ | lãnh thổ
주력하다 | chú lực | dồn sức
확립 | xác lập | sự xác lập
주체적 | chủ thể đích | chủ động
효과적 | hiệu quả đích | hiệu quả
지나치다 |  | quá mức
수십 | số thập | vài chục
분의 |  | phần (phân số: 3분의 1)
장난감 |  | đồ chơi
뒷면 |  | mặt sau
= 15 | 옛날이야기 | Truyện cổ
# Thể loại truyện
옛날이야기 |  | truyện cổ, chuyện ngày xưa
설화 | thuyết thoại | truyện kể dân gian
신화 | thần thoại | thần thoại
전설 | truyền thuyết | truyền thuyết
민담 | dân đàm | chuyện dân gian
우화 | ngụ thoại | truyện ngụ ngôn
동화 | đồng thoại | truyện thiếu nhi, cổ tích
고전소설 | cổ điển tiểu thuyết | tiểu thuyết cổ điển
비극 | bi kịch | bi kịch
희극 | hỷ kịch | hài kịch
영웅담 | anh hùng đàm | chuyện anh hùng
지혜담 | trí tuệ đàm | chuyện về trí khôn
위인전 | vĩ nhân truyện | truyện danh nhân
인형극 | nhân hình kịch | kịch rối
문학작품 | văn học tác phẩm | tác phẩm văn học
창작 | sáng tác | sự sáng tác
# Nhân vật
효녀 | hiếu nữ | người con gái hiếu thảo
열녀 | liệt nữ | người phụ nữ tiết hạnh
영웅 | anh hùng | anh hùng
바보 |  | kẻ ngốc
장군 | tướng quân | vị tướng
양반 | lưỡng ban | quý tộc
서민 | thứ dân | thường dân
오누이 |  | anh em (trai và gái)
새어머니 |  | mẹ kế
계모 | kế mẫu | mẹ kế
왕자 | vương tử | hoàng tử
공주 | công chúa | công chúa
호랑이 |  | con hổ
제비 |  | chim én
봉황 | phượng hoàng | chim phượng hoàng
선녀 | tiên nữ | tiên nữ
나무꾼 |  | tiều phu
처녀 | xử nữ | cô gái chưa chồng
총각 | tổng giác | chàng trai chưa vợ
거지 |  | người ăn xin
기생 | kỹ sinh | kỹ nữ
관리 | quan lại | quan lại
미인 | mỹ nhân | người đẹp
부인 | phu nhân | vợ, phu nhân
여인 | nữ nhân | người phụ nữ
자매 | tỷ muội | chị em gái
욕심쟁이 |  | kẻ tham lam
선인 / 악인 | thiện nhân / ác nhân | người tốt / kẻ ác
# Nội dung, giá trị
결말 | kết mạt | đoạn kết
풍자 | phúng thích | sự châm biếm
교훈 | giáo huấn | bài học
교훈적 |  | mang tính giáo dục
권선징악 | khuyến thiện trừng ác | khuyến thiện trừng ác
지혜 | trí tuệ | trí khôn
지혜롭다 |  | khôn ngoan
진정한 | chân chính | thật sự, đích thực
운명 | vận mệnh | số phận
효 | hiếu | chữ hiếu
효성 | hiếu thành | lòng hiếu thảo
열 | liệt | tiết hạnh (của người vợ)
우애 | hữu ái | tình anh em
반복적 | phản phục đích | lặp đi lặp lại
망각 | vong khước | sự quên lãng
흥미 있어 하다 |  | thấy hứng thú
# Sự việc trong truyện
벌을 받다 | phạt | bị phạt
괴롭히다 |  | bắt nạt, hành hạ
빼앗다 / 뺏다 |  | cướp, giành lấy
뺏기다 |  | bị cướp
감추다 |  | giấu
부러뜨리다 |  | bẻ gãy
물다 |  | ngậm, cắn
날아가다 |  | bay đi
감옥에 갇히다 | giám ngục | bị giam vào ngục
고백하다 | cáo bạch | tỏ tình, thú nhận
청혼하다 | thỉnh hôn | cầu hôn
사랑에 빠지다 |  | phải lòng
부임하다 | phó nhiệm | nhậm chức
섬기다 |  | phụng dưỡng, hầu hạ
바치다 |  | hiến dâng
칭송하다 | xưng tụng | ca ngợi
처하다 | xử | rơi vào (hoàn cảnh)
목소리를 내다 |  | cất tiếng, giả giọng
말을 시키다 |  | bắt chuyện, bắt (ai) nói
억지로 |  | miễn cưỡng, cố ép
일부러 |  | cố ý
몰래 |  | lén lút
몰라보게 |  | (thay đổi) đến mức không nhận ra
성대하다 | thịnh đại | linh đình
때마침 |  | vừa đúng lúc
한편 |  | trong khi đó, mặt khác
게다가 |  | thêm vào đó
불과 | bất quá | chỉ, không quá
더하다 |  | thêm vào
중시하다 | trọng thị | coi trọng
예로부터 |  | từ xưa
지극하다 | chí cực | hết mực
# Từ khác
박수를 치다 |  | vỗ tay
자장가 |  | bài hát ru
울음(소리) |  | tiếng khóc
아가 |  | em bé (cách gọi thân mật)
쉿 |  | suỵt
서너 |  | ba bốn
N여 년 | dư | hơn N năm
배를 잡다 |  | ôm bụng
박 |  | quả bầu
열매 |  | quả
거북이 |  | con rùa
거북선 |  | thuyền rùa
휴무 | hưu vụ | nghỉ (không làm việc)
입에서 입으로 |  | truyền miệng
녹아 있다 |  | thấm đượm, hòa vào
글공부 |  | việc học chữ
한양 | hán dương | Hán Dương (tên cũ của Seoul)
과거 시험 | khoa cử | thi khoa cử
선량하다 | thiện lương | lương thiện
심술궂다 |  | xấu bụng, hay gây khó dễ
가난하다 |  | nghèo
집중시키다 |  | làm (ai) tập trung
귀를 기울이다 |  | lắng tai nghe
뒤돌아서다 |  | quay lại phía sau
`},
];
