import type { Question } from '@/types/careerTest';

export const testFlow: Question[] = [
  // =================================================================
  // Phần 1: Đánh giá Tính cách (MBTI - 40 câu)
  // =================================================================
  // Nhóm 1: E/I (10 câu)
  {
    id: 'mbti-1', section: 'mbti', type: 'single-choice', group: 'EI',
    questionText: "Tại một sự kiện xã hội, bạn thường:",
    options: [ { text: "Chủ động bắt chuyện với nhiều người, kể cả người lạ.", value: "a" }, { text: "Chỉ nói chuyện với vài người bạn đã quen.", value: "b" } ]
  },
  {
    id: 'mbti-2', section: 'mbti', type: 'single-choice', group: 'EI',
    questionText: "Khi cần nạp lại năng lượng, bạn chọn:",
    options: [ { text: "Ra ngoài gặp gỡ bạn bè, tham gia hoạt động.", value: "a" }, { text: "Ở nhà một mình, đọc sách, xem phim hoặc suy ngẫm.", value: "b" } ]
  },
  // ... (Thêm 8 câu E/I ở đây)
  { id: 'mbti-3', section: 'mbti', type: 'single-choice', group: 'EI', questionText: "Trong các cuộc thảo luận nhóm, bạn có xu hướng:", options: [ { text: "Nói nhiều hơn nghe.", value: "a" }, { text: "Nghe nhiều hơn nói.", value: "b" } ] },
  { id: 'mbti-4', section: 'mbti', type: 'single-choice', group: 'EI', questionText: "Bạn cảm thấy thoải mái hơn khi:", options: [ { text: "Là trung tâm của sự chú ý.", value: "a" }, { text: "Đứng trong đám đông và quan sát.", value: "b" } ] },
  { id: 'mbti-5', section: 'mbti', type: 'single-choice', group: 'EI', questionText: "Khi có một ý tưởng mới, bạn thường:", options: [ { text: "Chia sẻ ngay với người khác để thảo luận.", value: "a" }, { text: "Giữ lại và suy nghĩ kỹ hơn trước khi nói ra.", value: "b" } ] },
  { id: 'mbti-6', section: 'mbti', type: 'single-choice', group: 'EI', questionText: "Bạn bè mô tả bạn là người:", options: [ { text: "Năng nổ và dễ gần.", value: "a" }, { text: "Kín đáo và sâu sắc.", value: "b" } ] },
  { id: 'mbti-7', section: 'mbti', type: 'single-choice', group: 'EI', questionText: "Sau một ngày làm việc dài, bạn thích:", options: [ { text: "Đi cà phê hoặc ăn tối với đồng nghiệp.", value: "a" }, { text: "Về nhà ngay để có không gian riêng.", value: "b" } ] },
  { id: 'mbti-8', section: 'mbti', type: 'single-choice', group: 'EI', questionText: "Khi gặp vấn đề, bạn có xu hướng:", options: [ { text: "Nói ra để tìm kiếm ý kiến từ bên ngoài.", value: "a" }, { text: "Tự mình phân tích và giải quyết trong đầu.", value: "b" } ] },
  { id: 'mbti-9', section: 'mbti', type: 'single-choice', group: 'EI', questionText: "Bạn thích một công việc có nhiều:", options: [ { text: "Tương tác với con người.", value: "a" }, { text: "Thời gian làm việc độc lập.", value: "b" } ] },
  { id: 'mbti-10', section: 'mbti', type: 'single-choice', group: 'EI', questionText: "Trong một bữa tiệc, bạn là người:", options: [ { text: "Ở lại đến cuối cùng.", value: "a" }, { text: "Thường về sớm.", value: "b" } ] },

  // Nhóm 2: S/N (10 câu)
  {
    id: 'mbti-11', section: 'mbti', type: 'single-choice', group: 'SN',
    questionText: "Khi giải quyết một vấn đề, bạn tin tưởng hơn vào:",
    options: [ { text: "Kinh nghiệm thực tế và những gì đã được chứng minh.", value: "a" }, { text: "Linh cảm và các khả năng, ý tưởng mới.", value: "b" } ]
  },
  // ... (Thêm 9 câu S/N)
  { id: 'mbti-12', section: 'mbti', type: 'single-choice', group: 'SN', questionText: "Bạn quan tâm nhiều hơn đến:", options: [ { text: "Thực tại, những gì đang diễn ra ngay bây giờ.", value: "a" }, { text: "Tương lai, những gì có thể xảy ra.", value: "b" } ] },
  { id: 'mbti-13', section: 'mbti', type: 'single-choice', group: 'SN', questionText: "Khi nghe một câu chuyện, bạn chú ý đến:", options: [ { text: "Các chi tiết, sự kiện cụ thể.", value: "a" }, { text: "Ý nghĩa ẩn sau câu chuyện, thông điệp chính.", value: "b" } ] },
  { id: 'mbti-14', section: 'mbti', type: 'single-choice', group: 'SN', questionText: "Bạn thích những cuộc nói chuyện về:", options: [ { text: "Những chủ đề thực tế, hữu hình.", value: "a" }, { text: "Những khái niệm trừu tượng, lý thuyết.", value: "b" } ] },
  { id: 'mbti-15', section: 'mbti', type: 'single-choice', group: 'SN', questionText: "Khi học một kỹ năng mới, bạn thích:", options: [ { text: "Làm theo hướng dẫn từng bước một.", value: "a" }, { text: "Hiểu được nguyên lý chung và tự mày mò.", value: "b" } ] },
  { id: 'mbti-16', section: 'mbti', type: 'single-choice', group: 'SN', questionText: "Bạn mô tả mình là người:", options: [ { text: "Thực tế.", value: "a" }, { text: "Giàu trí tưởng tượng.", value: "b" } ] },
  { id: 'mbti-17', section: 'mbti', type: 'single-choice', group: 'SN', questionText: "Trong công việc, bạn giỏi hơn trong việc:", options: [ { text: "Thực thi các kế hoạch đã có.", value: "a" }, { text: "Nghĩ ra các chiến lược, ý tưởng mới.", value: "b" } ] },
  { id: 'mbti-18', section: 'mbti', type: 'single-choice', group: 'SN', questionText: "Bạn thích các hướng dẫn:", options: [ { text: "Rõ ràng và chi tiết.", value: "a" }, { text: "Mang tính gợi mở, cho phép sự linh hoạt.", value: "b" } ] },
  { id: 'mbti-19', section: 'mbti', type: 'single-choice', group: 'SN', questionText: "Bạn có xu hướng nhìn vào:", options: [ { text: "Từng cái cây.", value: "a" }, { text: "Cả khu rừng.", value: "b" } ] },
  { id: 'mbti-20', section: 'mbti', type: 'single-choice', group: 'SN', questionText: "Bạn tin vào:", options: [ { text: "Những gì bạn có thể thấy và chạm vào.", value: "a" }, { text: "Những khả năng tiềm ẩn.", value: "b" } ] },

  // Nhóm 3: T/F (10 câu)
  {
    id: 'mbti-21', section: 'mbti', type: 'single-choice', group: 'TF',
    questionText: "Khi ra quyết định quan trọng, bạn ưu tiên:",
    options: [ { text: "Phân tích logic, sự thật khách quan và các nguyên tắc.", value: "a" }, { text: "Cảm xúc cá nhân và ảnh hưởng của quyết định đến người khác.", value: "b" } ]
  },
  // ... (Thêm 9 câu T/F)
  { id: 'mbti-22', section: 'mbti', type: 'single-choice', group: 'TF', questionText: "Khi góp ý cho người khác, bạn thường:", options: [ { text: "Thẳng thắn và tập trung vào vấn đề cần cải thiện.", value: "a" }, { text: "Nhẹ nhàng, khéo léo để không làm họ tổn thương.", value: "b" } ] },
  { id: 'mbti-23', section: 'mbti', type: 'single-choice', group: 'TF', questionText: "Bạn bị thuyết phục bởi:", options: [ { text: "Một lập luận chặt chẽ.", value: "a" }, { text: "Một câu chuyện cảm động.", value: "b" } ] },
  { id: 'mbti-24', section: 'mbti', type: 'single-choice', group: 'TF', questionText: "Bạn tự thấy mình là người:", options: [ { text: "Công bằng và lý trí.", value: "a" }, { text: "Tốt bụng và đồng cảm.", value: "b" } ] },
  { id: 'mbti-25', section: 'mbti', type: 'single-choice', group: 'TF', questionText: "Khi đánh giá một bộ phim, bạn quan tâm hơn đến:", options: [ { text: "Tính hợp lý của kịch bản, kỹ xảo.", value: "a" }, { text: "Cảm xúc mà bộ phim mang lại, thông điệp nhân văn.", value: "b" } ] },
  { id: 'mbti-26', section: 'mbti', type: 'single-choice', group: 'TF', questionText: "Trong một cuộc tranh luận, mục tiêu của bạn là:", options: [ { text: "Tìm ra sự thật.", value: "a" }, { text: "Duy trì sự hòa hợp.", value: "b" } ] },
  { id: 'mbti-27', section: 'mbti', type: 'single-choice', group: 'TF', questionText: "Bạn dễ bị tổn thương bởi:", options: [ { text: "Sự chỉ trích về năng lực của bạn.", value: "a" }, { text: "Sự thờ ơ, vô tâm của người khác.", value: "b" } ] },
  { id: 'mbti-28', section: 'mbti', type: 'single-choice', group: 'TF', questionText: "Bạn thích được khen ngợi về:", options: [ { text: "Trí thông minh và sự logic của bạn.", value: "a" }, { text: "Sự ấm áp và lòng tốt của bạn.", value: "b" } ] },
  { id: 'mbti-29', section: 'mbti', type: 'single-choice', group: 'TF', questionText: "Công lý có nghĩa là:", options: [ { text: "Mọi người được đối xử như nhau theo một bộ quy tắc chung.", value: "a" }, { text: "Mỗi người được đối xử tùy theo hoàn cảnh và nhu cầu riêng.", value: "b" } ] },
  { id: 'mbti-30', section: 'mbti', type: 'single-choice', group: 'TF', questionText: "Bạn cảm thấy khó khăn hơn khi phải đối phó với:", options: [ { text: "Những người phi logic.", value: "a" }, { text: "Những người không quan tâm đến cảm xúc của người khác.", value: "b" } ] },

  // Nhóm 4: J/P (10 câu)
  {
    id: 'mbti-31', section: 'mbti', type: 'single-choice', group: 'JP',
    questionText: "Về phong cách làm việc, bạn thích:",
    options: [ { text: "Lên kế hoạch chi tiết và tuân thủ nó.", value: "a" }, { text: "Giữ các lựa chọn mở và linh hoạt ứng biến.", value: "b" } ]
  },
  // ... (Thêm 9 câu J/P)
  { id: 'mbti-32', section: 'mbti', type: 'single-choice', group: 'JP', questionText: "Bạn cảm thấy thoải mái hơn khi:", options: [ { text: "Mọi thứ đã được quyết định và sắp xếp.", value: "a" }, { text: "Mọi thứ còn bỏ ngỏ và có thể thay đổi.", value: "b" } ] },
  { id: 'mbti-33', section: 'mbti', type: 'single-choice', group: 'JP', questionText: "Bạn thường hoàn thành công việc:", options: [ { text: "Từ rất sớm trước hạn chót.", value: "a" }, { text: "Sát nút hoặc ngay trước hạn chót.", value: "b" } ] },
  { id: 'mbti-34', section: 'mbti', type: 'single-choice', group: 'JP', questionText: "Một kỳ nghỉ lý tưởng là:", options: [ { text: "Một chuyến đi được lên lịch trình rõ ràng.", value: "a" }, { text: "Một chuyến đi tự phát, không có kế hoạch cụ thể.", value: "b" } ] },
  { id: 'mbti-35', section: 'mbti', type: 'single-choice', group: 'JP', questionText: "Bạn thích môi trường làm việc:", options: [ { text: "Có cấu trúc, quy củ và ngăn nắp.", value: "a" }, { text: "Linh hoạt, thoải mái và tự do.", value: "b" } ] },
  { id: 'mbti-36', section: 'mbti', type: 'single-choice', group: 'JP', questionText: "Khi đối mặt với một nhiệm vụ lớn, bạn thường:", options: [ { text: "Chia nhỏ thành các bước và làm tuần tự.", value: "a" }, { text: "Làm việc theo cảm hứng, có thể nhảy từ việc này sang việc khác.", value: "b" } ] },
  { id: 'mbti-37', section: 'mbti', type: 'single-choice', group: 'JP', questionText: "Bạn thích:", options: [ { text: "Kết thúc một vấn đề.", value: "a" }, { text: "Để ngỏ các khả năng.", value: "b" } ] },
  { id: 'mbti-38', section: 'mbti', type: 'single-choice', group: 'JP', questionText: "Danh sách công việc (to-do list) của bạn:", options: [ { text: "Là một công cụ không thể thiếu và bạn tuân thủ nó.", value: "a" }, { text: "Chỉ là một lời nhắc nhở, có thể thay đổi liên tục.", value: "b" } ] },
  { id: 'mbti-39', section: 'mbti', type: 'single-choice', group: 'JP', questionText: "Cuộc sống của bạn có xu hướng:", options: [ { text: "Có trật tự và được lên kế hoạch.", value: "a" }, { text: "Tự phát và không đoán trước được.", value: "b" } ] },
  { id: 'mbti-40', section: 'mbti', type: 'single-choice', group: 'JP', questionText: "Bạn cảm thấy căng thẳng hơn khi:", options: [ { text: "Mọi thứ trở nên hỗn loạn và mất kiểm soát.", value: "a" }, { text: "Bị gò bó bởi các quy tắc và lịch trình cứng nhắc.", value: "b" } ] },

  // =================================================================
  // Phần 2: Đánh giá Trí tuệ Cảm xúc (EQ - 15 câu)
  // =================================================================
  // Nhóm 1: Tự nhận thức (3 câu)
  {
    id: 'eq-41', section: 'eq', type: 'single-choice', group: 'selfAwareness',
    questionText: "Khi bạn cảm thấy tức giận, bạn thường làm gì đầu tiên?",
    options: [ { text: "Dừng lại, hít thở sâu và cố gắng gọi tên cảm xúc của mình.", value: "a" }, { text: "Phớt lờ nó và tiếp tục công việc.", value: "b" }, { text: "Trút giận lên người hoặc vật gần đó.", value: "c" } ],
    scoring: { a: 2, c: 1, b: 0 }
  },
  // ... (Thêm 14 câu EQ)
  { id: 'eq-42', section: 'eq', type: 'single-choice', group: 'selfAwareness', questionText: "Khi nhận được phản hồi tiêu cực về công việc, bạn có xu hướng:", options: [ { text: "Lắng nghe, ghi nhận và hỏi thêm để hiểu rõ vấn đề.", value: "a" }, { text: "Cảm thấy bị tấn công cá nhân và phòng thủ.", value: "b" }, { text: "Đồng ý cho qua chuyện nhưng trong lòng không phục.", value: "c" } ], scoring: { a: 2, c: 1, b: 0 } },
  { id: 'eq-43', section: 'eq', type: 'single-choice', group: 'selfAwareness', questionText: "Bạn có thường xuyên dành thời gian để suy ngẫm về cảm xúc, điểm mạnh, điểm yếu của bản thân không?", options: [ { text: "Có, tôi thường xuyên làm điều này để hiểu rõ bản thân hơn.", value: "a" }, { text: "Không, tôi không có thời gian cho việc đó.", value: "b" }, { text: "Thỉnh thoảng, khi có chuyện gì đó lớn xảy ra.", value: "c" } ], scoring: { a: 2, c: 1, b: 0 } },
  // Nhóm 2: Tự điều chỉnh
  { id: 'eq-44', section: 'eq', type: 'single-choice', group: 'selfRegulation', questionText: "Khi đang rất căng thẳng vì deadline, bạn sẽ:", options: [ { text: "Tạm nghỉ 5 phút, đi lại hoặc nghe một bản nhạc nhẹ để bình tĩnh lại.", value: "a" }, { text: "Cáu gắt với bất kỳ ai làm phiền bạn.", value: "b" }, { text: "Tiếp tục làm việc trong sự bực bội và lo lắng.", value: "c" } ], scoring: { a: 2, c: 1, b: 0 } },
  { id: 'eq-45', section: 'eq', type: 'single-choice', group: 'selfRegulation', questionText: "Bạn vừa mắc một sai lầm ngớ ngẩn trong công việc. Bạn sẽ:", options: [ { text: "Thừa nhận sai lầm, tìm cách sửa chữa và rút kinh nghiệm.", value: "a" }, { text: "Cố gắng che giấu nó và hy vọng không ai phát hiện.", value: "b" }, { text: "Đổ lỗi cho người khác hoặc hoàn cảnh.", value: "c" } ], scoring: { a: 2, c: 1, b: 0 } },
  { id: 'eq-46', section: 'eq', type: 'single-choice', group: 'selfRegulation', questionText: "Khi một người có ý kiến trái ngược với bạn trong cuộc họp, bạn:", options: [ { text: "Lắng nghe quan điểm của họ một cách bình tĩnh và tìm điểm chung.", value: "a" }, { text: "Ngắt lời và phản bác lại ngay lập tức.", value: "b" }, { text: "Im lặng nhưng cảm thấy khó chịu và không đồng tình.", value: "c" } ], scoring: { a: 2, c: 1, b: 0 } },
  // Nhóm 3: Động lực
  { id: 'eq-47', section: 'eq', type: 'single-choice', group: 'motivation', questionText: "Điều gì thúc đẩy bạn làm việc chăm chỉ nhất?", options: [ { text: "Sự hứng thú với công việc và mong muốn hoàn thiện bản thân.", value: "a" }, { text: "Phần thưởng, tiền lương hoặc sự công nhận từ người khác.", value: "b" }, { text: "Sợ bị chỉ trích hoặc thất bại.", value: "c" } ], scoring: { a: 2, b: 1, c: 0 } },
  { id: 'eq-48', section: 'eq', type: 'single-choice', group: 'motivation', questionText: "Khi đối mặt với một nhiệm vụ khó khăn và nhàm chán, bạn:", options: [ { text: "Tự tìm ra cách để làm nó thú vị hơn hoặc nghĩ đến lợi ích lâu dài để có động lực.", value: "a" }, { text: "Trì hoãn cho đến phút cuối cùng.", value: "b" }, { text: "Làm qua loa cho xong việc.", value: "c" } ], scoring: { a: 2, b: 1, c: 0 } },
  { id: 'eq-49', section: 'eq', type: 'single-choice', group: 'motivation', questionText: "Sau khi gặp thất bại, bạn có xu hướng:", options: [ { text: "Xem đó là một bài học và cố gắng hơn vào lần sau.", value: "a" }, { text: "Cảm thấy chán nản và muốn từ bỏ.", value: "b" }, { text: "Nhanh chóng quên đi và không suy nghĩ nhiều.", value: "c" } ], scoring: { a: 2, c: 1, b: 0 } },
  // Nhóm 4: Thấu cảm
  { id: 'eq-50', section: 'eq', type: 'single-choice', group: 'empathy', questionText: "Khi một người bạn đang buồn và tâm sự với bạn, bạn sẽ:", options: [ { text: "Lắng nghe chăm chú, đặt mình vào vị trí của họ và thể hiện sự đồng cảm.", value: "a" }, { text: "Ngay lập tức đưa ra lời khuyên và giải pháp.", value: "b" }, { text: "Cảm thấy không thoải mái và muốn chuyển chủ đề.", value: "c" } ], scoring: { a: 2, c: 1, b: 0 } },
  { id: 'eq-51', section: 'eq', type: 'single-choice', group: 'empathy', questionText: "Bạn có dễ dàng nhận ra cảm xúc của người khác qua nét mặt và ngôn ngữ cơ thể của họ không?", options: [ { text: "Có, tôi khá nhạy bén trong việc này.", value: "a" }, { text: "Không, tôi thường không để ý đến những điều đó.", value: "b" }, { text: "Chỉ khi cảm xúc của họ rất rõ ràng.", value: "c" } ], scoring: { a: 2, c: 1, b: 0 } },
  { id: 'eq-52', section: 'eq', type: 'single-choice', group: 'empathy', questionText: "Trong một nhóm, có một thành viên ít nói và có vẻ lạc lõng. Bạn sẽ:", options: [ { text: "Chủ động đến bắt chuyện, hỏi thăm và tìm cách kéo họ vào cuộc trò chuyện chung.", value: "a" }, { text: "Mặc kệ họ, vì đó là lựa chọn của họ.", value: "b" }, { text: "Nghĩ rằng họ kiêu ngạo hoặc không thân thiện.", value: "c" } ], scoring: { a: 2, b: 1, c: 0 } },
  // Nhóm 5: Kỹ năng xã hội
  { id: 'eq-53', section: 'eq', type: 'single-choice', group: 'socialSkills', questionText: "Khi bạn cần thuyết phục người khác về một ý tưởng, bạn thường:", options: [ { text: "Trình bày một cách logic, đồng thời kết nối với cảm xúc và lợi ích của họ.", value: "a" }, { text: "Chỉ tập trung vào các dữ kiện và số liệu.", value: "b" }, { text: "Áp đặt ý kiến của mình và tranh cãi đến cùng.", value: "c" } ], scoring: { a: 2, b: 1, c: 0 } },
  { id: 'eq-54', section: 'eq', type: 'single-choice', group: 'socialSkills', questionText: "Khi xảy ra mâu thuẫn trong nhóm, bạn có xu hướng:", options: [ { text: "Đứng ra hòa giải, lắng nghe các bên và tìm kiếm giải pháp chung.", value: "a" }, { text: "Đứng về phía bạn cho là đúng.", value: "b" }, { text: "Tránh xa cuộc xung đột.", value: "c" } ], scoring: { a: 2, b: 1, c: 0 } },
  { id: 'eq-55', section: 'eq', type: 'single-choice', group: 'socialSkills', questionText: "Xây dựng và duy trì các mối quan hệ là điều:", options: [ { text: "Quan trọng và tôi chủ động đầu tư thời gian vào nó.", value: "a" }, { text: "Khá phiền phức và tốn thời gian.", value: "b" }, { text: "Chỉ cần thiết khi nó mang lại lợi ích trực tiếp.", value: "c" } ], scoring: { a: 2, b: 1, c: 0 } },

  // =================================================================
  // Phần 3: Đánh giá Năng lực Nhận thức (15 câu)
  // =================================================================
  // Nhóm 1: Tư duy Logic (5 câu)
  {
    id: 'cog-56', section: 'cognitive', type: 'single-choice', group: 'logic', difficulty: 'easy',
    questionText: "Nếu TẤT CẢ các bông hoa đều màu đỏ, và đây là một bông hoa, thì nó có màu gì?",
    options: [ { text: "Xanh", value: "a" }, { text: "Đỏ", value: "b" }, { text: "Vàng", value: "c" }, { text: "Không xác định", value: "d" } ],
    correctAnswer: "b"
  },
  // ... (Thêm 14 câu Cognitive)
  { id: 'cog-57', section: 'cognitive', type: 'single-choice', group: 'logic', difficulty: 'easy', questionText: "Số tiếp theo trong dãy số: 2, 4, 6, 8, ... là?", options: [ { text: "9", value: "a" }, { text: "12", value: "b" }, { text: "11", value: "c" }, { text: "10", value: "d" } ], correctAnswer: "d" },
  { id: 'cog-58', section: 'cognitive', type: 'single-choice', group: 'logic', difficulty: 'medium', questionText: "An cao hơn Bình, Bình cao hơn Cường. Ai là người cao nhất?", options: [ { text: "Bình", value: "a" }, { text: "Cường", value: "b" }, { text: "An", value: "c" }, { text: "Không xác định", value: "d" } ], correctAnswer: "c" },
  { id: 'cog-59', section: 'cognitive', type: 'single-choice', group: 'logic', difficulty: 'hard', questionText: "Một con sên bò lên một cái cây cao 10m. Ban ngày nó bò lên được 3m, ban đêm nó bị tụt xuống 2m. Hỏi sau bao nhiêu ngày con sên bò lên đến đỉnh cây?", options: [ { text: "10 ngày", value: "a" }, { text: "9 ngày", value: "b" }, { text: "8 ngày", value: "c" }, { text: "7 ngày", value: "d" } ], correctAnswer: "c" },
  { id: 'cog-60', section: 'cognitive', type: 'single-choice', group: 'logic', difficulty: 'hard', questionText: "Trong một cuộc đua, nếu bạn vượt qua người thứ hai, bạn sẽ ở vị trí thứ mấy?", options: [ { text: "Thứ nhất", value: "a" }, { text: "Thứ hai", value: "b" }, { text: "Thứ ba", value: "c" }, { text: "Không thay đổi", value: "d" } ], correctAnswer: "b" },
  // Nhóm 2: Tư duy Ngôn ngữ
  { id: 'cog-61', section: 'cognitive', type: 'single-choice', group: 'language', difficulty: 'easy', questionText: "Từ nào sau đây khác loại với các từ còn lại?", options: [ { text: "Chó", value: "a" }, { text: "Mèo", value: "b" }, { text: "Bàn", value: "c" }, { text: "Gà", value: "d" } ], correctAnswer: "c" },
  { id: 'cog-62', section: 'cognitive', type: 'single-choice', group: 'language', difficulty: 'medium', questionText: "Tìm từ trái nghĩa với 'Lạc quan'.", options: [ { text: "Bi quan", value: "a" }, { text: "Vui vẻ", value: "b" }, { text: "Hy vọng", value: "c" }, { text: "Tích cực", value: "d" } ], correctAnswer: "a" },
  { id: 'cog-63', section: 'cognitive', type: 'single-choice', group: 'language', difficulty: 'medium', questionText: "'Nhanh như chớp' là một ví dụ của phép tu từ nào?", options: [ { text: "So sánh", value: "a" }, { text: "Ẩn dụ", value: "b" }, { text: "Nhân hóa", value: "c" }, { text: "Hoán dụ", value: "d" } ], correctAnswer: "a" },
  { id: 'cog-64', section: 'cognitive', type: 'single-choice', group: 'language', difficulty: 'hard', questionText: "Sắp xếp các chữ cái sau để tạo thành một từ có nghĩa: 'C-H-I-N-Ê-N-G-H-P-Y-Ê'", options: [ { text: "NGHIỆP CHYÊN", value: "a" }, { text: "CHYÊN NGHIỆP", value: "b" }, { text: "CHUYÊN NGHIỆP", value: "c" }, { text: "NGHIỆP CHUYÊN", value: "d" } ], correctAnswer: "c" },
  { id: 'cog-65', section: 'cognitive', type: 'single-choice', group: 'language', difficulty: 'hard', questionText: "Từ nào điền vào chỗ trống: '... mặt gửi vàng'?", options: [ { text: "Chọn", value: "a" }, { text: "Thử", value: "b" }, { text: "Giao", value: "c" }, { text: "Tin", value: "d" } ], correctAnswer: "a" },
  // Nhóm 3: Tư duy Không gian
  { id: 'cog-66', section: 'cognitive', type: 'single-choice', group: 'spatial', difficulty: 'medium', questionText: "Nếu bạn gấp một tờ giấy hình vuông làm đôi, rồi lại làm đôi lần nữa, bạn sẽ có hình gì khi mở ra?", options: [ { text: "4 hình vuông nhỏ", value: "a" }, { text: "2 hình chữ nhật", value: "b" }, { text: "1 hình vuông lớn", value: "c" }, { text: "4 hình tam giác", value: "d" } ], correctAnswer: "a" },
  { id: 'cog-67', section: 'cognitive', type: 'single-choice', group: 'spatial', difficulty: 'medium', questionText: "Hình lập phương có bao nhiêu mặt?", options: [ { text: "4", value: "a" }, { text: "8", value: "b" }, { text: "12", value: "c" }, { text: "6", value: "d" } ], correctAnswer: "d" },
  { id: 'cog-68', section: 'cognitive', type: 'single-choice', group: 'spatial', difficulty: 'easy', questionText: "Trong một chiếc đồng hồ kim, kim phút và kim giờ tạo thành một đường thẳng vào lúc mấy giờ (gần đúng nhất)?", options: [ { text: "3 giờ", value: "a" }, { text: "9 giờ", value: "b" }, { text: "6 giờ", value: "c" }, { text: "12 giờ", value: "d" } ], correctAnswer: "c" },
  { id: 'cog-69', section: 'cognitive', type: 'single-choice', group: 'spatial', difficulty: 'easy', questionText: "Nếu bạn đang nhìn về hướng Bắc và quay sang phải 90 độ, bạn sẽ nhìn về hướng nào?", options: [ { text: "Tây", value: "a" }, { text: "Nam", value: "b" }, { text: "Đông", value: "c" }, { text: "Bắc", value: "d" } ], correctAnswer: "c" },
  { id: 'cog-70', section: 'cognitive', type: 'single-choice', group: 'spatial', difficulty: 'hard', questionText: "Hình ảnh phản chiếu của chữ 'b' qua gương là chữ gì?", options: [ { text: "p", value: "a" }, { text: "d", value: "b" }, { text: "q", value: "c" }, { text: "b", value: "d" } ], correctAnswer: "b" },

  // =================================================================
  // Phần 4: Đánh giá Sở thích Nghề nghiệp (Holland - 42 câu)
  // =================================================================
  // Nhóm R (7 câu)
  {
    id: 'holland-71', section: 'holland', type: 'likert', group: 'R',
    questionText: "Đánh giá mức độ yêu thích: Sửa chữa xe máy, ô tô hoặc các thiết bị cơ khí.",
    options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ]
  },
  // ... (Thêm 41 câu Holland)
  { id: 'holland-72', section: 'holland', type: 'likert', group: 'R', questionText: "Làm việc ngoài trời (ví dụ: xây dựng, nông nghiệp, khảo sát địa chất).", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-73', section: 'holland', type: 'likert', group: 'R', questionText: "Lắp ráp, chế tạo các đồ vật từ bản vẽ kỹ thuật.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-74', section: 'holland', type: 'likert', group: 'R', questionText: "Chơi các trò chơi điện tử đòi hỏi kỹ năng, phản xạ.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-75', section: 'holland', type: 'likert', group: 'R', questionText: "Làm việc với các công cụ, máy móc.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-76', section: 'holland', type: 'likert', group: 'R', questionText: "Chăm sóc cây cối, động vật.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-77', section: 'holland', type: 'likert', group: 'R', questionText: "Nấu ăn hoặc làm bánh theo công thức.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  // Nhóm I
  { id: 'holland-78', section: 'holland', type: 'likert', group: 'I', questionText: "Đọc sách, tài liệu về các chủ đề khoa học, lịch sử.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-79', section: 'holland', type: 'likert', group: 'I', questionText: "Thực hiện các thí nghiệm trong phòng lab.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-80', section: 'holland', type: 'likert', group: 'I', questionText: "Phân tích dữ liệu để tìm ra các quy luật, xu hướng.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-81', section: 'holland', type: 'likert', group: 'I', questionText: "Giải các bài toán logic, câu đố phức tạp.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-82', section: 'holland', type: 'likert', group: 'I', questionText: "Tìm hiểu sâu về một chủ đề mà bạn quan tâm.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-83', section: 'holland', type: 'likert', group: 'I', questionText: "Lập trình máy tính, viết code.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-84', section: 'holland', type: 'likert', group: 'I', questionText: "Nghiên cứu, điều tra một vấn đề nào đó.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  // Nhóm A
  { id: 'holland-85', section: 'holland', type: 'likert', group: 'A', questionText: "Vẽ, sơn hoặc nặn tượng.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-86', section: 'holland', type: 'likert', group: 'A', questionText: "Chơi một loại nhạc cụ, ca hát hoặc sáng tác nhạc.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-87', section: 'holland', type: 'likert', group: 'A', questionText: "Viết truyện, làm thơ hoặc viết blog.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-88', section: 'holland', type: 'likert', group: 'A', questionText: "Thiết kế đồ họa, website hoặc thời trang.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-89', section: 'holland', type: 'likert', group: 'A', questionText: "Diễn xuất, nhảy múa.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-90', section: 'holland', type: 'likert', group: 'A', questionText: "Chụp ảnh hoặc quay phim.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-91', section: 'holland', type: 'likert', group: 'A', questionText: "Trang trí nhà cửa, sắp xếp đồ đạc một cách sáng tạo.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  // Nhóm S
  { id: 'holland-92', section: 'holland', type: 'likert', group: 'S', questionText: "Dạy hoặc hướng dẫn người khác một kỹ năng nào đó.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-93', section: 'holland', type: 'likert', group: 'S', questionText: "Giúp đỡ bạn bè, người thân khi họ gặp khó khăn.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-94', section: 'holland', type: 'likert', group: 'S', questionText: "Lắng nghe và tư vấn cho người khác về vấn đề của họ.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-95', section: 'holland', type: 'likert', group: 'S', questionText: "Tổ chức các hoạt động, sự kiện cho đội nhóm.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-96', section: 'holland', type: 'likert', group: 'S', questionText: "Làm tình nguyện cho các hoạt động xã hội, cộng đồng.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-97', section: 'holland', type: 'likert', group: 'S', questionText: "Chăm sóc người bệnh hoặc trẻ em.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-98', section: 'holland', type: 'likert', group: 'S', questionText: "Làm việc trong các ngành dịch vụ khách hàng.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  // Nhóm E
  { id: 'holland-99', section: 'holland', type: 'likert', group: 'E', questionText: "Lãnh đạo một nhóm để đạt được mục tiêu chung.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-100', section: 'holland', type: 'likert', group: 'E', questionText: "Thuyết trình, phát biểu trước đám đông.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-101', section: 'holland', type: 'likert', group: 'E', questionText: "Thuyết phục, bán một sản phẩm hoặc ý tưởng cho người khác.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-102', section: 'holland', type: 'likert', group: 'E', questionText: "Khởi nghiệp, bắt đầu một dự án kinh doanh của riêng mình.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-103', section: 'holland', type: 'likert', group: 'E', questionText: "Đàm phán, thương lượng để đạt được thỏa thuận.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-104', section: 'holland', type: 'likert', group: 'E', questionText: "Quản lý tài chính, đầu tư.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-105', section: 'holland', type: 'likert', group: 'E', questionText: "Tham gia các cuộc tranh luận.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  // Nhóm C
  { id: 'holland-106', section: 'holland', type: 'likert', group: 'C', questionText: "Sắp xếp tài liệu, dữ liệu một cách ngăn nắp, có hệ thống.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-107', section: 'holland', type: 'likert', group: 'C', questionText: "Làm việc với các con số, bảng tính (Excel, Google Sheets).", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-108', section: 'holland', type: 'likert', group: 'C', questionText: "Kiểm tra lại công việc để đảm bảo không có lỗi sai.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-109', section: 'holland', type: 'likert', group: 'C', questionText: "Lập kế hoạch chi tiết cho một công việc hoặc sự kiện.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-110', section: 'holland', type: 'likert', group: 'C', questionText: "Làm các công việc đòi hỏi sự tỉ mỉ, cẩn thận.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-111', section: 'holland', type: 'likert', group: 'C', questionText: "Tuân thủ các quy tắc, quy trình đã được đặt ra.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
  { id: 'holland-112', section: 'holland', type: 'likert', group: 'C', questionText: "Nhập liệu và quản lý cơ sở dữ liệu.", options: [ { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 } ] },
];