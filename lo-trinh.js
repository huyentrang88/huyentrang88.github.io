/* Lộ trình từng buổi TOPIK II: từ vựng, ngữ pháp, cách làm dạng câu, câu trong đề.
 LTR.b[buổi]: c = dạng câu học cách làm ở buổi này (mã trong dang.js, mỗi dạng dạy một lần, ở buổi đầu tiên gặp);
   n (nghe), d (đọc) = chuỗi các câu cô chữa ở buổi đó trong giáo án: '36.1' là đề 36 câu 1, '35.21-22' là hai câu chung một bài; số đứng một mình ('10') là lấy thêm một câu
   số đó ở đề khác, dùng khi câu của cô nằm trong đề để dành. Câu Đọc 1–4 của buổi 1–10 phải đúng nhóm ngữ pháp của buổi, đừng thay bằng câu bất kỳ cùng số.
   Buổi ôn: [các cụm câu, số cụm mỗi lượt]; buổi kiểm tra: [mã đề, câu đầu, câu cuối]. v (viết) = các câu viết.
 LTR.de[buổi] = đề làm trọn trong buổi đó; LTR.moc[buổi] = kỳ thi dùng để thi thử; LTR.giu = các kỳ để dành, không lấy câu lẻ ở buổi 1–46 */
window.LTR={
giu:[52,60,64,83,91,96,99,102],
moc:{20:60,40:83,60:91},
de:{47:'nghe-52',48:'doc-52',49:'viet-52',50:'nghe-64',51:'doc-64',52:'viet-64',53:'nghe-96',54:'doc-96',55:'doc-99',56:'viet-96',57:'nghe-102',58:'doc-102',59:'viet-102'},
b:{
1:{c:['nghe-ta','nghe-tl','doc-np','doc-gn'],n:'36.1 41.1 41.5 41.6 35.7 37.7 36.5 41.7 41.2 41.4',d:'35.1 48.1 78.1 88.1 36.2 66.2 48.3'},
2:{n:'35.4 37.4 36.7 37.5 37.1 35.6',d:'42.1 35.2 41.2 37.3 47.3 78.4 108.4'},
3:{n:'35.1 35.2 36.2 37.2 35.5 37.6 36.4 36.6',d:'47.1 109.2 41.3 41.4'},
4:{c:['nghe-hd'],n:'35.9 36.9 41.9 37.10 36.11 37.11 36.10 35.12',d:'37.1 108.1 48.2 61.2 47.4 109.4 61.4'},
5:{n:'37.9 35.10 41.10 35.11 41.11 36.12 37.12 41.12',d:'36.1 41.1 66.1 36.4 61.3'},
6:{c:['nghe-yc'],n:'36.8 41.8 35.17 36.17 37.17 41.17 41.18 35.8 36.18',d:'36.3 78.3 88.4 66.4 202.4 206.3'},
7:{n:'35.18 37.18 35.19 36.19 37.19 41.19 35.20 37.20 41.20 36.20',d:'42.2 48.4 202.1'},
8:{c:['nghe-nd','doc-nd'],n:'35.13 36.13 37.13 41.13 35.14 36.14',d:'61.1 47.2 35.3 66.3 88.3 109.3 35.11 36.11 37.11 41.11 78.11 88.11 108.11 109.11 42.11 47.11'},
9:{n:'41.14 35.15 36.15 41.15',d:'37.2 78.2 88.2 35.12 36.12 37.12 41.12 78.12 88.12 108.12 109.12 48.11 42.12 47.12'},
10:{c:['doc-bb'],n:'35.16 36.16 37.16 41.16 37.14 37.15',d:'108.3 35.4 42.4 35.9 36.9 37.9 78.9 88.9 108.9 109.9 61.11 37.4 41.9'},
11:{c:['doc-qc','viet-51'],d:'109.1 108.2 35.5 36.5 37.5 41.5 78.5 88.5 108.5 35.6 36.6 37.6 41.6 78.6 88.6 108.6 35.7 36.7 37.7 41.7 78.7 88.7 108.7 35.8 36.8 37.8 41.8 78.8 88.8 108.8 47.5 47.6 47.7 47.8',v:['51']},
12:{n:['2 4 5 8 10 13 17 20',8],d:['2 4 5 7 8 9 11 12',8]},
13:{c:['doc-sx'],n:'35.7 35.9 35.13 35.17',d:'35.13 36.13 37.13 41.13 35.14 36.14 37.14 41.14 35.15 36.15 37.15 41.15 42.13 47.13 42.14 47.14 42.15 47.15',v:['51','51']},
14:{n:'41.5 36.9 36.13 36.17',d:'42.9 47.9 48.12 48.13 48.14 48.15 42.5 42.6 42.7 42.8 61.13 61.14 61.15'},
15:{c:['viet-53'],n:'37.11 37.13 41.17 4',d:'35.10 36.10 37.10 41.10 47.10 48.10 78.10 88.10 108.10 109.10 61.10 66.13 66.14 66.15',v:['53']},
16:{n:'35.4 41.13 11 17',d:'48.5 48.6 48.8 66.10 7 10 10 10'},
17:{n:'37.4 35.15 11 17',d:'108.13 108.14 108.15 48.9 6 7 8 9 12',v:['53']},
18:{n:'35.10 37.15 35.19 5',d:'109.13 109.14 109.15 61.12 66.11 11 12'},
19:{n:'36.12 41.15 36.19 7',d:'78.13 78.14 78.15 61.9 61.5 61.6 61.7 61.8',v:['53']},
21:{c:['nghe-bd'],n:'35.3 36.3 37.3 41.3',d:['1 2 3 4',4],v:['53']},
22:{c:['doc-ct','viet-52'],n:'36.16 41.19 5 10',d:'35.16 36.16 37.16 78.16 88.16 108.16 109.16 35.17 36.17 37.17 78.17 88.17 108.17 109.17 35.18 36.18 37.18 78.18 88.18 108.18 109.18 41.16 42.16 41.17 42.17 41.18 42.18',v:['52']},
23:{c:['doc-tn'],n:'41.8 41.16 10 19',d:'47.16 48.16 47.17 48.17 47.18 48.18 35.19 36.19 37.19 41.19 42.19 47.19 48.19 78.19 88.19 108.19 109.19',v:['52','52']},
24:{n:'8 10 13 17',d:'61.16 61.17 61.18 61.19 66.16 66.17 66.18 66.19',v:['51','52']},
25:{n:['nghe-47',1,20],d:['doc-67',1,20]},
26:{c:['doc-tt','doc-cd'],n:'5 12 15 19',d:'35.20 36.20 37.20 41.20 42.20 47.20 78.20 88.20 108.20 109.20 35.21-22 36.21-22 37.21-22 48.20 41.21-22',v:['53']},
27:{n:'35.21-22 36.21-22 37.21-22 41.21-22 47.21-22',d:'47.21-22 48.21-22 78.21-22 61.20'},
28:{c:['nghe-lg','doc-tr'],n:'35.23-24 36.23-24 37.23-24 41.23-24 47.23-24',d:'36.23-24 37.23-24 78.23-24 78.42 88.42 66.20 36.42 37.42',v:['53']},
29:{c:['doc-bao'],n:'35.25-26 36.25-26 37.25-26 41.25-26 47.25-26',d:'35.25 36.25 37.25 35.26 36.26 37.26 35.27 36.27 37.27 41.25 47.25 41.26 47.26 41.27 47.27'},
30:{c:['nghe-yd'],n:'35.27-28 36.27-28 37.27-28 41.27-28 47.27-28',d:'42.25 42.26 42.27 67.25 66.26 67.26 66.27 67.27',v:['53']},
31:{c:['nghe-ai'],n:'35.29-30 36.29-30 37.29-30 47.29-30',d:'35.28 37.28 47.28 35.29 37.29 47.29 35.30 37.30 47.30 35.31 37.31 47.31 41.28 41.29 41.30 41.31'},
32:{d:'78.25 88.25 108.25 109.25 78.26 88.26 108.26 109.26 78.27 88.27 108.27 109.27 108.28 109.28 36.29 108.29 109.29 36.30 108.30 109.30 36.31 108.31 109.31 35.32 36.32 37.32 35.33 36.33 37.33 35.34 36.34 37.34 48.25 61.25 66.25 48.26 61.26 48.27 61.27 41.32 47.32 41.33 47.33 41.34 47.34'},
33:{c:['nghe-td','nghe-vg'],n:'35.31-32 36.31-32 47.31-32 35.33-34 36.33-34 47.33-34',d:'108.42 109.42 78.32 88.32 108.32 109.32 78.34 88.34 108.34 109.34 33'},
34:{n:'35.35-36 36.35-36 35.37-38 36.37-38 47.35-36 47.37-38',d:'78.33 88.33 108.33 109.33 35.35 36.35 35.36 36.36 35.37 36.37 35.38 36.38 37.35 37.36 37.37 37.38'},
35:{c:['doc-ch'],d:'41.35 47.35 41.36 47.36 41.37 47.37 41.38 47.38 35.39 36.39 35.40 36.40 35.41 36.41 37.39 37.40 37.41'},
36:{c:['viet-54'],d:'78.28 88.28 78.29 88.29 78.30 88.30 78.31 88.31 41.39 47.39 41.40 47.40 41.41 47.41',v:['54']},
37:{n:'31-32 33-34',d:'78.35 88.35 108.35 109.35 78.36 88.36 108.36 109.36 78.37 88.37 108.37 109.37 78.38 88.38 108.38 109.38',v:['54']},
38:{c:['nghe-tr'],n:'35.39-40 35.41-42 35.43-44 35.45-46 35.47-48 35.49-50',d:'78.39 88.39 108.39 109.39'},
39:{d:'66.5 109.5 66.6 109.6 109.7 66.8 109.8 61.21-22 78.40 88.40 108.40 109.40 78.41 88.41 108.41 109.41',v:['52','52']},
41:{n:'36.39-40 36.41-42 37.41-42',d:'108.21-22 109.21-22 36.43 48.44-45 67.44-45 37.43',v:['54']},
42:{c:['nghe-ct','doc-td'],n:'35.43-44 36.43-44 47.43-44',d:'108.23-24 109.23-24 36.46-47 41.46-47'},
43:{c:['doc-md'],n:'35.45-46 36.45-46 41.45-46 37.45-46',d:'78.44 108.44 109.44 78.46 88.46 108.46 109.46 36.48-50 41.48-50',v:['54']},
44:{n:'35.47-48 36.47-48 47.47-48',d:'36.44-45 41.44-45 78.45 108.45 109.45 78.47 88.47 108.47 109.47'},
45:{n:'35.49-50 36.49-50',d:'88.21-22 88.23-24 47.46-47 66.46-47 35.46-47',v:['54']},
46:{n:'35.39-40 35.41-42',d:'47.48-50 78.48-50 88.48-50 108.48-50 109.48-50 48.48-50',v:['53']}
}};
/* Từ hay gặp trong đề mà chương trình chưa dạy: có trong nhiều kỳ thi, không trùng từ của 100 buổi và ba cuốn Sơ cấp 1, Sơ cấp 2, Trung cấp 1.
 Cách ghi như topik-words.js. Là phần học thêm của buổi đó, từ có sẵn của buổi giữ nguyên. Ví dụ nằm cuối vi-du.js */
window.TTHEM=`
= 12
# Từ hay gặp trong đề
새롭다 |  | mới, mới mẻ | Trước danh từ: 새로운. Trạng từ: 새롭게
인간 | nhân gian | con người
필자 | bút giả | người viết, tác giả | Hay gặp trong câu hỏi 필자의 태도, 필자가 글을 쓴 목적
의하다 | y | theo, dựa vào | Dùng ở dạng N에 의하면 (theo N), N에 의해 (do, bởi N)
관하다 | quan | về, liên quan đến | Dùng ở dạng N에 관해, N에 관한
흥미 | hứng vị | hứng thú
움직임 |  | sự chuyển động, động thái | Động từ: 움직이다
인정받다 | nhận định | được công nhận | Bị động của 인정하다 (công nhận)
작용하다 | tác dụng | tác động, có tác dụng | Danh từ: 작용. 부작용: tác dụng phụ
데이터 |  | dữ liệu
= 14
# Từ hay gặp trong đề
세기 | thế kỷ | thế kỷ
전기 | điện khí | điện | Khác 전기 (tiểu sử)
인물 | nhân vật | nhân vật | 중심인물: nhân vật chính
공유하다 | cộng hữu | chia sẻ, dùng chung | 공유 자전거: xe đạp dùng chung
기후 | khí hậu | khí hậu
내부 | nội bộ | bên trong | ↔ 외부 (bên ngoài)
자체 | tự thể | tự thân, chính nó | 자체적으로: tự mình (làm)
이끌다 |  | dẫn dắt | 성공으로 이끌다: đưa đến thành công
향하다 | hướng | hướng về, đi về phía | N을/를 향해: hướng về N
화가 | họa gia | họa sĩ
= 15
# Từ hay gặp trong đề
인력 | nhân lực | nhân lực
측정하다 | trắc định | đo, đo lường
유통 | lưu thông | phân phối, lưu thông | 유통 기한: hạn bán hàng. Khác 소비 기한 (hạn sử dụng)
버려지다 |  | bị vứt bỏ, bị bỏ rơi | Bị động của 버리다
찾아오다 |  | tìm đến, đến thăm
생물 | sinh vật | sinh vật
건축 | kiến trúc | kiến trúc, xây dựng | 건축가: kiến trúc sư
해양 | hải dương | biển, hải dương
플라스틱 |  | nhựa
새기다 |  | khắc, ghi (vào lòng)
= 16
# Từ hay gặp trong đề
권력 | quyền lực | quyền lực
고통 | khổ thống | đau khổ, nỗi đau
손해 | tổn hại | thiệt hại | 손해를 보다: bị thiệt. ↔ 이익
대립 | đối lập | đối lập, đối đầu
다만 |  | chỉ có điều, tuy nhiên | Nêu thêm điều kiện hoặc ngoại lệ
높아지다 |  | tăng lên, cao lên | ↔ 낮아지다
정확히 | chính xác | một cách chính xác | Tính từ: 정확하다
수많다 |  | rất nhiều, vô số | Hầu như chỉ dùng 수많은 + danh từ
기반 | cơ bàn | nền tảng, nền móng
입히다 |  | mặc cho; gây ra (thiệt hại) | 피해를 입히다: gây thiệt hại. 막을 입히다: phủ một lớp màng
= 17
# Từ hay gặp trong đề
내놓다 |  | đưa ra, bày ra | 장학금으로 내놓다: quyên tiền làm học bổng
차원 | thứ nguyên | phương diện, cấp | N 차원에서: ở cấp N, trên phương diện N
형식 | hình thức | hình thức | ↔ 내용
흔히 |  | thường, hay | Tính từ: 흔하다
질병 | tật bệnh | bệnh tật
따지다 |  | cân nhắc, tính toán; hỏi cho ra lẽ
지니다 |  | mang trong mình, có
본래 | bản lai | vốn dĩ | Gần nghĩa: 원래
계층 | giai tầng | tầng lớp
본인 | bản nhân | bản thân, chính mình
= 18
# Từ hay gặp trong đề
조각 |  | mảnh, miếng | Khác 조각 (điêu khắc)
생겨나다 |  | ra đời, xuất hiện
훌륭하다 |  | xuất sắc, tuyệt vời
바람직하다 |  | đáng mong muốn, đúng đắn
드러나다 |  | lộ ra, hiện ra
비롯되다 |  | bắt nguồn từ | Đi với N에서
향기 | hương khí | hương thơm
부품 | bộ phẩm | linh kiện, phụ tùng
외교 | ngoại giao | ngoại giao | 외교관: nhà ngoại giao
체력 | thể lực | thể lực
= 19
# Từ hay gặp trong đề
정의 | định nghĩa | định nghĩa | Khác 정의 (chính nghĩa)
마주하다 |  | đối diện, đối mặt | 마주 보다: nhìn nhau
간소화하다 | giản tố hóa | đơn giản hóa
중단 | trung đoạn | gián đoạn, ngừng | 중단하다: ngừng. 중단되다: bị ngừng
언급하다 | ngôn cập | đề cập, nhắc đến
확장 | khuếch trương | mở rộng
당분간 | đương phân gian | tạm thời, một thời gian
이뤄지다 |  | được thực hiện, thành hiện thực | Viết tắt của 이루어지다
벗겨지다 |  | bị tróc, bị tuột
빠져나가다 |  | thoát ra khỏi, lọt ra
= 20
# Từ hay gặp trong đề
악기 | nhạc khí | nhạc cụ
새끼 |  | con non (của động vật) | Chỉ dùng cho con vật, gọi người là chửi
물감 |  | màu vẽ, thuốc màu
정당 | chính đảng | đảng phái, chính đảng | Khác 정당하다 (chính đáng)
나뭇잎 |  | lá cây
부서 | bộ thự | phòng ban
예술가 | nghệ thuật gia | nghệ sĩ
우주선 | vũ trụ thuyền | tàu vũ trụ
화분 | hoa bồn | chậu hoa
찾아내다 |  | tìm ra
= 21
# Từ hay gặp trong đề
부위 | bộ vị | chỗ, vùng (cơ thể)
보수 | bảo thủ | bảo thủ | 보수적: có tính bảo thủ. ↔ 진보 (tiến bộ). Khác 보수하다 (sửa chữa)
사상 | tư tưởng | tư tưởng | Khác 사상 최대 (lớn nhất từ trước đến nay)
기상 | khí tượng | thời tiết, khí tượng | Khác 기상 (thức dậy)
들여다보다 |  | nhìn vào trong, xem kỹ
믿음 |  | niềm tin | Động từ: 믿다
동화 | đồng thoại | truyện thiếu nhi, cổ tích | Khác 운동화, 자동화
치아 | xỉ nha | răng | Trang trọng hơn 이
정비 | chỉnh bị | bảo dưỡng, sửa sang
부장 | bộ trưởng | trưởng phòng
= 24
# Từ hay gặp trong đề
제조 | chế tạo | chế tạo, sản xuất | 제조업: ngành chế tạo
등산객 | đăng sơn khách | người leo núi
아름다움 |  | vẻ đẹp, cái đẹp | Tính từ: 아름답다
불법 | bất pháp | bất hợp pháp | ↔ 합법
고정시키다 | cố định | làm cho cố định | 고정 비용: chi phí cố định
찾아다니다 |  | đi tìm khắp nơi
사망 | tử vong | tử vong | 사망자: người chết
설정 | thiết định | cài đặt, thiết lập | 설정하다: cài đặt
환하다 |  | sáng sủa, rạng rỡ | Trạng từ: 환하게
수술 | thủ thuật | phẫu thuật
= 32
# Từ hay gặp trong đề
최소한 | tối tiểu hạn | tối thiểu, ít nhất | ↔ 최대한
펼쳐지다 |  | trải ra, mở ra
바위 |  | tảng đá
신기하다 | thần kỳ | lạ, kỳ thú
지상 | địa thượng | mặt đất | ↔ 지하 (dưới lòng đất)
던지다 |  | ném, đưa ra (câu hỏi) | 질문을 던지다: đặt câu hỏi
과장되다 | khoa trương | bị phóng đại, nói quá
철저하다 | triệt để | triệt để, kỹ lưỡng | Trạng từ: 철저히
겨우 |  | chỉ, vỏn vẹn; mãi mới
지문 | chỉ văn | vân tay | Khác 지문 (đoạn văn trong đề)
= 37
# Từ hay gặp trong đề
달려가다 |  | chạy đến
지켜보다 |  | dõi theo, quan sát
열매 |  | quả, trái
적절히 | thích thiết | một cách thích hợp | Tính từ: 적절하다
외면하다 | ngoại diện | ngoảnh mặt, làm ngơ | 외면당하다: bị làm ngơ
앞서다 |  | đi trước, vượt trên | N에 앞서: trước khi N
괜히 |  | vô cớ, uổng công
거대하다 | cự đại | khổng lồ
분포 | phân bố | phân bố
연도 | niên độ | năm
= 40
# Từ hay gặp trong đề 1
보도 | báo đạo | bản tin, đưa tin | Khác 횡단보도 (vạch sang đường)
소수 | thiểu số | thiểu số, số ít | ↔ 다수 (đa số)
주되다 | chủ | chính, chủ yếu | Hầu như chỉ dùng 주된 + danh từ
처하다 | xử | rơi vào (hoàn cảnh)
갈수록 |  | càng ngày càng | 날이 갈수록: càng ngày càng
학자 | học giả | học giả
저자 | trứ giả | tác giả (sách)
내세우다 |  | đưa ra, nêu lên | 장점으로 내세우다: nêu làm điểm mạnh
값비싸다 |  | đắt tiền
전시장 | triển thị trường | nơi triển lãm
# Từ hay gặp trong đề 2
변형 | biến hình | biến đổi, biến dạng | 변형되다: bị biến đổi
도망치다 | đào vong | bỏ chạy, chạy trốn
주고받다 |  | trao đổi qua lại
해설 | giải thuyết | giải thích, thuyết minh | 해설자: người thuyết minh, bình luận viên
살아오다 |  | sống từ trước đến nay
결론 | kết luận | kết luận
이용료 | lợi dụng liệu | phí sử dụng
임무 | nhiệm vụ | nhiệm vụ
가사 | ca từ | lời bài hát | Khác 가사 (việc nhà)
애쓰다 |  | cố gắng, bỏ công sức
# Từ hay gặp trong đề 3
가까이 |  | gần, lại gần | 절반 가까이: gần một nửa
괴롭다 |  | khổ sở, đau khổ
짜증 |  | bực bội, cáu kỉnh
모색하다 | mô sách | tìm kiếm (cách)
별다르다 |  | đặc biệt, khác thường | Thường dùng 별다른 + danh từ + phủ định
정전 | đình điện | mất điện
박람회 | bác lãm hội | hội chợ triển lãm
캐릭터 |  | nhân vật (hoạt hình, trò chơi)
신념 | tín niệm | niềm tin, lòng tin vững chắc
기둥 |  | cột, trụ cột
= 41
# Từ hay gặp trong đề
끊임없이 |  | không ngừng
한쪽 |  | một bên, một phía
찬성 | tán thành | tán thành | ↔ 반대
관리자 | quản lý giả | người quản lý
당당하다 | đường đường | đường hoàng, tự tin | Trạng từ: 당당히, 당당하게
정성 | tinh thành | tấm lòng thành, sự tận tâm
기술력 | kỹ thuật lực | năng lực công nghệ
국내외 | quốc nội ngoại | trong và ngoài nước
풍성하다 | phong thịnh | phong phú, dồi dào
통증 | thống chứng | cơn đau
= 42
# Từ hay gặp trong đề
바로잡다 |  | sửa lại cho đúng
완전하다 | hoàn toàn | hoàn toàn, trọn vẹn | Trạng từ: 완전히
본질 | bản chất | bản chất | 본질적: mang tính bản chất
후보 | hậu bổ | ứng viên | 후보자: người ứng cử
인연 | nhân duyên | nhân duyên
외치다 |  | hô to, kêu lên
문구 | văn cú | câu chữ | Khác 문구점 (cửa hàng văn phòng phẩm)
조상 | tổ thượng | tổ tiên | ↔ 후손 (con cháu)
반하다 |  | phải lòng, mê | Khác 반하다 (trái với)
가만히 |  | lặng yên, để yên
= 43
# Từ hay gặp trong đề
비법 | bí pháp | bí quyết
지원자 | chí nguyện giả | người ứng tuyển
치열하다 | sí liệt | gay gắt, khốc liệt
방어 | phòng ngự | phòng thủ, bảo vệ | ↔ 공격 (tấn công)
우승 | ưu thắng | vô địch
한동안 |  | một thời gian, một dạo
묵묵히 | mặc mặc | lặng lẽ
확립 | xác lập | xác lập, thiết lập
서적 | thư tịch | sách vở | Trang trọng hơn 책
두드러지다 |  | nổi bật, rõ rệt
= 44
# Từ hay gặp trong đề
잠기다 |  | bị ngập, chìm; bị khóa
주체 | chủ thể | chủ thể
분리 | phân ly | tách rời, phân loại | 분리수거: phân loại rác
확실히 | xác thực | chắc chắn, rõ ràng | Tính từ: 확실하다
겹치다 |  | trùng nhau, chồng lên nhau
살아남다 |  | sống sót, trụ lại
간섭 | can thiệp | can thiệp, xen vào
뒤늦다 |  | muộn màng | Trạng từ: 뒤늦게
완공 | hoàn công | hoàn thành (công trình)
한때 |  | một thời, có lúc
= 45
# Từ hay gặp trong đề
근본 | căn bản | gốc rễ, căn bản | 근본적: mang tính căn bản
되돌아보다 |  | nhìn lại
심각성 | thâm khắc tính | tính nghiêm trọng
후손 | hậu tôn | con cháu | ↔ 조상 (tổ tiên)
거칠다 |  | thô ráp, thô lỗ | ↔ 부드럽다
입사 | nhập xã | vào công ty | ↔ 퇴사 (nghỉ việc)
직후 | trực hậu | ngay sau | ↔ 직전 (ngay trước)
맞서다 |  | đối đầu, đương đầu
장기간 | trường kỳ gian | thời gian dài | ↔ 단기간
놀랍다 |  | đáng ngạc nhiên
= 46
# Từ hay gặp trong đề
서양 | tây dương | phương Tây | ↔ 동양 (phương Đông)
사용량 | sử dụng lượng | lượng sử dụng
화성 | hỏa tinh | sao Hỏa | Khác 수원 화성 (thành cổ ở Suwon)
현실감 | hiện thực cảm | cảm giác chân thực
각국 | các quốc | các nước
치료법 | trị liệu pháp | phương pháp điều trị
올려놓다 |  | đặt lên
숫자 | số tự | con số
마케팅 |  | tiếp thị (marketing)
시스템 |  | hệ thống
`;
