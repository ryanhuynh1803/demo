export interface MBTIOption {
  text: string;
  value: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
}

export interface MBTIQuestion {
  group: 'EI' | 'SN' | 'TF' | 'JP';
  question: string;
  options: MBTIOption[];
}

export interface EQOption {
  text: string;
  score: number;
}

export interface EQQuestion {
  group: 'selfAware' | 'selfRegulation' | 'motivation' | 'empathy' | 'socialSkills';
  question: string;
  options: EQOption[];
}

export interface HollandQuestion {
  group: 'R' | 'I' | 'A' | 'S' | 'E' | 'C';
  question: string;
}

export interface Value {
  id: string;
  text: string;
}

export interface TestData {
  mbti: MBTIQuestion[];
  eq: EQQuestion[];
  holland: HollandQuestion[];
  values: Value[];
}

export const testData: TestData = {
    mbti: [
        // Nhóm E/I
        {
            group: "EI",
            question: "Sau một tuần thi cử căng thẳng, bạn cảm thấy nạp lại năng lượng hiệu quả nhất bằng cách nào?",
            options: [
                { text: "Rủ rê hội bạn thân đi xem concert hoặc ăn uống để xả stress cùng nhau.", value: "E" },
                { text: "Dành cuối tuần ở nhà, \"cày\" một series phim yêu thích hoặc theo đuổi sở thích cá nhân một mình.", value: "I" }
            ]
        },
        {
            group: "EI",
            question: "Trong một buổi tiệc sinh nhật có cả người quen và người lạ, bạn thường:",
            options: [
                { text: "Chủ động đi vòng quanh, bắt chuyện và tham gia vào nhiều nhóm trò chuyện khác nhau.", value: "E" },
                { text: "Ngồi cùng nhóm bạn thân của mình và chỉ trò chuyện với những người đã quen.", value: "I" }
            ]
        },
        {
            group: "EI",
            question: "Khi làm việc nhóm, bạn thấy mình đóng góp hiệu quả nhất khi:",
            options: [
                { text: "Thảo luận sôi nổi, đưa ra ý tưởng và phản biện trực tiếp trong các buổi họp chung.", value: "E" },
                { text: "Suy nghĩ kỹ về vấn đề một mình trước, sau đó mới chia sẻ ý kiến đã được sắp xếp của mình với nhóm.", value: "I" }
            ]
        },
        {
            group: "EI",
            question: "Bạn thích một ngày cuối tuần được lên kế hoạch như thế nào hơn?",
            options: [
                { text: "Lịch trình kín các hoạt động gặp gỡ, đi chơi với bạn bè hoặc gia đình.", value: "E" },
                { text: "Có nhiều khoảng thời gian trống để tự do làm những gì mình muốn một cách yên tĩnh.", value: "I" }
            ]
        },
        {
            group: "EI",
            question: "Khi gặp một vấn đề khó khăn, phản ứng đầu tiên của bạn là:",
            options: [
                { text: "Tìm ngay một người bạn thân hoặc người bạn tin tưởng để kể và thảo luận.", value: "E" },
                { text: "Tự mình suy ngẫm, phân tích vấn đề trong đầu trước khi tìm kiếm sự giúp đỡ.", value: "I" }
            ]
        },
        {
            group: "EI",
            question: "Trong một lớp học, bạn cảm thấy thoải mái hơn khi:",
            options: [
                { text: "Giáo viên tổ chức nhiều hoạt động thảo luận nhóm và phát biểu.", value: "E" },
                { text: "Giáo viên giảng bài và bạn có thể tự ghi chép, suy ngẫm.", value: "I" }
            ]
        },
        {
            group: "EI",
            question: "Khi điện thoại đổ chuông với một số lạ, bạn thường:",
            options: [
                { text: "Bắt máy ngay vì tò mò và không ngại giao tiếp.", value: "E" },
                { text: "Cảm thấy hơi ngần ngại và thường để chuông reo hết.", value: "I" }
            ]
        },
        {
            group: "EI",
            question: "Bạn định nghĩa một buổi đi chơi \"vui vẻ\" là:",
            options: [
                { text: "Một không gian náo nhiệt, đông người như lễ hội âm nhạc, phố đi bộ.", value: "E" },
                { text: "Một quán cà phê yên tĩnh, một buổi triển lãm nghệ thuật, hoặc một buổi xem phim.", value: "I" }
            ]
        },
        {
            group: "EI",
            question: "Khi được giới thiệu với một người mới, bạn có xu hướng:",
            options: [
                { text: "Đặt nhiều câu hỏi để tìm hiểu về họ và kéo dài cuộc trò chuyện.", value: "E" },
                { text: "Lắng nghe nhiều hơn và chỉ trả lời khi được hỏi.", value: "I" }
            ]
        },
        {
            group: "EI",
            question: "Sau một ngày dài tương tác xã hội, bạn cảm thấy:",
            options: [
                { text: "Vẫn tràn đầy năng lượng và sẵn sàng cho các hoạt động tiếp theo.", value: "E" },
                { text: "Cảm thấy mệt mỏi và cần không gian riêng để \"sạc pin\".", value: "I" }
            ]
        },
        // Nhóm S/N
        {
            group: "SN",
            question: "Khi tìm hiểu về một ngành học mới, bạn có xu hướng bắt đầu như thế nào?",
            options: [
                { text: "Tìm kiếm ngay các thông tin cụ thể: trường nào đào tạo, điểm chuẩn, học những môn gì, ra trường làm gì.", value: "S" },
                { text: "Suy nghĩ về bức tranh lớn: ngành này sẽ thay đổi tương lai ra sao, mình có thể tạo ra những sản phẩm đột phá gì.", value: "N" }
            ]
        },
        {
            group: "SN",
            question: "Khi nghe một người bạn kể chuyện, bạn chú ý nhiều hơn đến:",
            options: [
                { text: "Các chi tiết thực tế, trình tự sự việc đã xảy ra.", value: "S" },
                { text: "Ý nghĩa ẩn sau câu chuyện và cảm xúc của người kể.", value: "N" }
            ]
        },
        {
            group: "SN",
            question: "Khi lắp ráp một món đồ nội thất theo hướng dẫn, bạn:",
            options: [
                { text: "Đọc và làm theo chính xác từng bước một cách tuần tự.", value: "S" },
                { text: "Nhìn qua bản vẽ tổng thể để hình dung kết quả cuối cùng rồi mới bắt đầu làm theo cách mình hiểu.", value: "N" }
            ]
        },
        {
            group: "SN",
            question: "Bạn tin tưởng hơn vào:",
            options: [
                { text: "Kinh nghiệm thực tế và những gì đã được chứng minh là hiệu quả.", value: "S" },
                { text: "Những ý tưởng mới mẻ, những khả năng và tiềm năng chưa được khám phá.", value: "N" }
            ]
        },
        {
            group: "SN",
            question: "Khi được giao một đề tài mở, bạn cảm thấy:",
            options: [
                { text: "Hơi bối rối và mong muốn có những hướng dẫn, yêu cầu cụ thể hơn.", value: "S" },
                { text: "Thích thú vì có không gian để tự do sáng tạo và liên tưởng.", value: "N" }
            ]
        },
        {
            group: "SN",
            question: "Bạn mô tả về một quán cà phê bạn thích bằng cách:",
            options: [
                { text: "\"Quán có đồ uống ngon, giá hợp lý, wifi mạnh và bàn ghế ngồi thoải mái.\"", value: "S" },
                { text: "\"Quán có 'vibe' rất chill, không gian truyền cảm hứng và mang lại cảm giác rất nghệ thuật.\"", value: "N" }
            ]
        },
        {
            group: "SN",
            question: "Khi học một môn học mới, bạn thích:",
            options: [
                { text: "Bắt đầu từ những khái niệm cơ bản, những sự thật và công thức nền tảng.", value: "S" },
                { text: "Hiểu được lý thuyết tổng quan và mối liên hệ của nó với các lĩnh vực khác trước.", value: "N" }
            ]
        },
        {
            group: "SN",
            question: "Trong giao tiếp hàng ngày, bạn có xu hướng:",
            options: [
                { text: "Nói chuyện thẳng vào vấn đề, sử dụng ngôn ngữ rõ ràng, trực tiếp.", value: "S" },
                { text: "Thích dùng các hình ảnh ẩn dụ, so sánh và nói về các ý tưởng.", value: "N" }
            ]
        },
        {
            group: "SN",
            question: "Khi đối mặt với một vấn đề, bạn ưu tiên:",
            options: [
                { text: "Tìm kiếm một giải pháp thực tế, có thể áp dụng được ngay.", value: "S" },
                { text: "Brainstorm nhiều giải pháp sáng tạo, dù chúng có vẻ phi thực tế lúc đầu.", value: "N" }
            ]
        },
        {
            group: "SN",
            question: "Bạn nhớ một người rõ hơn qua:",
            options: [
                { text: "Những gì họ đã làm và những chi tiết cụ thể về họ.", value: "S" },
                { text: "Ấn tượng chung và cảm giác mà họ mang lại.", value: "N" }
            ]
        },
        // Nhóm T/F
        {
            group: "TF",
            question: "Bạn thân của bạn rất buồn vì bị bố mẹ phản đối việc theo đuổi đam mê nghệ thuật. Bạn sẽ:",
            options: [
                { text: "Phân tích cho bạn thấy các lý lẽ logic: chỉ ra ưu/nhược điểm, cơ hội việc làm và đề xuất kế hoạch để thuyết phục bố mẹ.", value: "T" },
                { text: "Lắng nghe, an ủi và đồng cảm với cảm xúc của bạn trước tiên, khẳng định sẽ ở bên cạnh ủng hộ bạn.", value: "F" }
            ]
        },
        {
            group: "TF",
            question: "Khi một thành viên trong nhóm không hoàn thành công việc, ảnh hưởng đến cả đội, bạn sẽ:",
            options: [
                { text: "Nói chuyện thẳng thắn về tầm quan trọng của deadline và tác động tiêu cực của việc chậm trễ đến kết quả chung.", value: "T" },
                { text: "Tìm hiểu lý do của họ một cách nhẹ nhàng, xem họ có gặp khó khăn gì không và cố gắng duy trì sự hòa thuận trong nhóm.", value: "F" }
            ]
        },
        {
            group: "TF",
            question: "Tiêu chí quan trọng nhất khi bạn đưa ra một quyết định là:",
            options: [
                { text: "Sự thật, logic và tính công bằng khách quan.", value: "T" },
                { text: "Sự hòa hợp, cảm xúc của những người liên quan và các giá trị cá nhân.", value: "F" }
            ]
        },
        {
            group: "TF",
            question: "Khi nhận xét về bài làm của một người bạn, bạn có xu hướng:",
            options: [
                { text: "Chỉ ra những điểm chưa đúng một cách rõ ràng để giúp bạn ấy tiến bộ, dù điều đó có thể làm bạn ấy buồn.", value: "T" },
                { text: "Bắt đầu bằng việc khen ngợi những điểm tốt, sau đó góp ý những điểm cần cải thiện một cách nhẹ nhàng.", value: "F" }
            ]
        },
        {
            group: "TF",
            question: "Bạn cảm thấy bị thuyết phục hơn bởi:",
            options: [
                { text: "Một lập luận logic với các số liệu và bằng chứng rõ ràng.", value: "T" },
                { text: "Một câu chuyện truyền cảm hứng và chạm đến cảm xúc.", value: "F" }
            ]
        },
        {
            group: "TF",
            question: "Khi lựa chọn giữa hai phương án, bạn thường tự hỏi:",
            options: [
                { text: "\"Phương án nào hợp lý và hiệu quả hơn?\"", value: "T" },
                { text: "\"Phương án nào sẽ ảnh hưởng đến mọi người như thế nào và có phù hợp với giá trị của mình không?\"", value: "F" }
            ]
        },
        {
            group: "TF",
            question: "Trong một cuộc tranh luận, mục tiêu của bạn là:",
            options: [
                { text: "Tìm ra sự thật và đâu là quan điểm đúng đắn nhất.", value: "T" },
                { text: "Tìm ra một điểm chung và duy trì mối quan hệ tốt đẹp với người đối diện.", value: "F" }
            ]
        },
        {
            group: "TF",
            question: "Bạn định nghĩa \"công bằng\" là:",
            options: [
                { text: "Mọi người được đối xử như nhau theo cùng một quy tắc.", value: "T" },
                { text: "Mọi người được đối xử tùy theo hoàn cảnh và nhu cầu cá nhân của họ.", value: "F" }
            ]
        },
        {
            group: "TF",
            question: "Khi một bộ phim kết thúc không có hậu, bạn nghĩ:",
            options: [
                { text: "\"Kết thúc như vậy là hợp lý với diễn biến của câu chuyện.\"", value: "T" },
                { text: "\"Giá như các nhân vật có một kết thúc hạnh phúc hơn.\"", value: "F" }
            ]
        },
        {
            group: "TF",
            question: "Bạn cảm thấy khó khăn hơn khi phải:",
            options: [
                { text: "Đối mặt với những người quá cảm tính và phi logic.", value: "T" },
                { text: "Phải đưa ra một quyết định làm tổn thương người khác, dù đó là điều đúng đắn.", value: "F" }
            ]
        },
        // Nhóm J/P
        {
            group: "JP",
            question: "Nhóm của bạn có một dự án quan trọng cần hoàn thành trong một tháng. Phong cách làm việc của bạn là:",
            options: [
                { text: "Muốn lập kế hoạch chi tiết ngay từ đầu: phân chia công việc, đặt ra các deadline cụ thể và kiểm soát tiến độ.", value: "J" },
                { text: "Thích giữ cho các phương án được cởi mở, khám phá nhiều ý tưởng và thường có cảm hứng làm việc tốt nhất khi gần đến hạn chót.", value: "P" }
            ]
        },
        {
            group: "JP",
            question: "Khi đi du lịch, bạn thích:",
            options: [
                { text: "Có một lịch trình rõ ràng cho mỗi ngày để không bỏ lỡ địa điểm nào.", value: "J" },
                { text: "Đi một cách ngẫu hứng, thích đâu thì đến đó và khám phá những điều bất ngờ.", value: "P" }
            ]
        },
        {
            group: "JP",
            question: "Bàn học hoặc không gian làm việc của bạn thường:",
            options: [
                { text: "Được sắp xếp gọn gàng, ngăn nắp, mọi thứ đều có vị trí riêng.", value: "J" },
                { text: "Hơi lộn xộn một chút nhưng bạn vẫn biết mọi thứ ở đâu, và bạn thích sự linh hoạt đó.", value: "P" }
            ]
        },
        {
            group: "JP",
            question: "Khi một kế hoạch bất ngờ thay đổi vào phút chót, bạn cảm thấy:",
            options: [
                { text: "Hơi khó chịu và căng thẳng vì mọi thứ không đi theo dự tính.", value: "J" },
                { text: "Thích thú và dễ dàng thích nghi với sự thay đổi, xem đó là một cơ hội mới.", value: "P" }
            ]
        },
        {
            group: "JP",
            question: "Bạn cảm thấy hài lòng hơn khi:",
            options: [
                { text: "Hoàn thành một công việc và gạch nó ra khỏi danh sách việc cần làm (to-do list).", value: "J" },
                { text: "Bắt đầu một công việc mới với nhiều khả năng thú vị để khám phá.", value: "P" }
            ]
        },
        {
            group: "JP",
            question: "Khi mua sắm, bạn thường:",
            options: [
                { text: "Lên danh sách những thứ cần mua từ trước và chỉ mua những thứ đó.", value: "J" },
                { text: "Đi xem và quyết định mua những gì bạn cảm thấy thích vào lúc đó.", value: "P" }
            ]
        },
        {
            group: "JP",
            question: "Bạn thích các quy tắc và hạn chót vì:",
            options: [
                { text: "Chúng cung cấp cấu trúc rõ ràng và giúp bạn làm việc hiệu quả.", value: "J" },
                { text: "Bạn không thực sự thích chúng, chúng làm bạn cảm thấy bị gò bó.", value: "P" }
            ]
        },
        {
            group: "JP",
            question: "Khi đối mặt với một quyết định lớn, bạn có xu hướng:",
            options: [
                { text: "Cố gắng quyết định càng sớm càng tốt để có sự chắc chắn.", value: "J" },
                { text: "Trì hoãn việc ra quyết định để thu thập thêm thông tin và giữ các lựa chọn mở.", value: "P" }
            ]
        },
        {
            group: "JP",
            question: "Bạn thích các câu chuyện có:",
            options: [
                { text: "Một kết thúc rõ ràng, giải quyết hết mọi vấn đề.", value: "J" },
                { text: "Một kết thúc mở, để lại không gian cho sự suy ngẫm và tưởng tượng.", value: "P" }
            ]
        },
        {
            group: "JP",
            question: "Buổi sáng của bạn thường bắt đầu với:",
            options: [
                { text: "Một thói quen cố định mà bạn thực hiện mỗi ngày.", value: "J" },
                { text: "Các hoạt động khác nhau tùy thuộc vào tâm trạng và lịch trình của ngày hôm đó.", value: "P" }
            ]
        }
    ],
    eq: [
        {
            group: "selfAware",
            question: "Khi nhận được điểm kém ở một môn bạn đã rất nỗ lực, suy nghĩ đầu tiên trong đầu bạn thường là gì?",
            options: [
                { text: "\"Mình cảm thấy rất thất vọng và buồn. Mình cần xem lại xem mình đã sai ở đâu trong phương pháp học.\"", score: 2 },
                { text: "\"Mình thật tệ, có lẽ mình không có năng khiếu với môn này.\"", score: 0 },
                { text: "\"Chắc là do đề khó hoặc thầy cô chấm khắt khe.\"", score: 1 }
            ]
        },
        {
            group: "selfAware",
            question: "Khi bạn cảm thấy tức giận trong một cuộc tranh cãi với bạn bè, bạn thường:",
            options: [
                { text: "Nhận ra mình đang nóng giận và cố gắng hít thở sâu để bình tĩnh lại trước khi nói tiếp.", score: 2 },
                { text: "Chỉ biết là mình đang rất bực và nói ra những lời lẽ có thể làm tổn thương bạn mình.", score: 0 },
                { text: "Cố gắng kìm nén sự tức giận và giả vờ như không có chuyện gì.", score: 1 }
            ]
        },
        {
            group: "selfAware",
            question: "Khi được ai đó khen ngợi, bạn cảm thấy thế nào?",
            options: [
                { text: "Vui và tự tin, đồng thời nhận thức được đó là thành quả xứng đáng cho nỗ lực của mình.", score: 2 },
                { text: "Cảm thấy ngại ngùng, không thoải mái và cho rằng mình không xứng đáng với lời khen đó.", score: 0 },
                { text: "Cảm thấy bình thường, không có gì đặc biệt.", score: 1 }
            ]
        },
        {
            group: "selfRegulation",
            question: "Bạn đang tranh luận về một bộ phim yêu thích trên mạng xã hội và một người lạ để lại bình luận công kích cá nhân bạn. Bạn sẽ:",
            options: [
                { text: "Hít thở sâu, nhận ra việc tranh cãi không mang lại lợi ích và chọn cách lờ đi hoặc chặn người đó.", score: 2 },
                { text: "Phản hồi ngay lập tức bằng một bình luận gay gắt không kém để \"dằn mặt\" họ.", score: 0 },
                { text: "Xóa bình luận của họ và cảm thấy khó chịu cả ngày.", score: 1 }
            ]
        },
        {
            group: "selfRegulation",
            question: "Bạn đã lên kế hoạch học bài cho kỳ thi cuối kỳ, nhưng một người bạn thân đột nhiên rủ đi xem một bộ phim bom tấn chỉ có suất chiếu đặc biệt tối nay. Bạn sẽ:",
            options: [
                { text: "Cân nhắc tầm quan trọng của việc học, lịch sự từ chối và hẹn bạn dịp khác.", score: 2 },
                { text: "Đồng ý đi ngay vì sợ bỏ lỡ cơ hội vui vẻ với bạn bè (FOMO).", score: 0 },
                { text: "Cảm thấy rất khó xử và phân vân, cuối cùng có thể đi nhưng lòng không yên.", score: 1 }
            ]
        },
        {
            group: "selfRegulation",
            question: "Khi cảm thấy cực kỳ căng thẳng vì áp lực thi cử, bạn làm gì để kiểm soát cảm xúc?",
            options: [
                { text: "Tạm dừng việc học, đi dạo, nghe một bản nhạc nhẹ hoặc nói chuyện với ai đó để giải tỏa.", score: 2 },
                { text: "Cáu gắt với mọi người xung quanh hoặc đóng sầm cửa ở một mình.", score: 0 },
                { text: "Cố gắng tiếp tục học dù không thể tập trung, làm cho bản thân càng thêm stress.", score: 1 }
            ]
        },
        {
            group: "motivation",
            question: "Bạn đặt mục tiêu tự học một ngôn ngữ lập trình mới trong hè. Sau hai tuần, bạn thấy nó khó hơn mình tưởng. Điều gì giúp bạn đi tiếp?",
            options: [
                { text: "Cảm giác thỏa mãn khi tự mình giải được một lỗi code, hoặc tò mò về những ứng dụng thú vị mình có thể tạo ra.", score: 2 },
                { text: "Nghĩ đến việc sẽ nhận được phần thưởng từ bố mẹ hoặc sự ngưỡng mộ của bạn bè nếu mình làm được.", score: 1 },
                { text: "Cảm thấy nản lòng và có thể sẽ từ bỏ để làm việc khác dễ dàng hơn.", score: 0 }
            ]
        },
        {
            group: "motivation",
            question: "Khi tham gia một cuộc thi học thuật, điều gì thúc đẩy bạn nhiều nhất?",
            options: [
                { text: "Cơ hội được thử thách bản thân, học hỏi kiến thức mới và vượt qua giới hạn của chính mình.", score: 2 },
                { text: "Giành được giải thưởng cao, được vinh danh và có lợi thế khi xét tuyển đại học.", score: 1 },
                { text: "Bị bố mẹ hoặc thầy cô yêu cầu tham gia.", score: 0 }
            ]
        },
        {
            group: "motivation",
            question: "Đối mặt với một thất bại, ví dụ như trượt phỏng vấn vào câu lạc bộ bạn yêu thích, bạn nghĩ gì?",
            options: [
                { text: "\"Đây là một kinh nghiệm quý báu. Mình sẽ tìm hiểu xem mình thiếu sót ở đâu để làm tốt hơn lần sau.\"", score: 2 },
                { text: "\"Mình sẽ không bao giờ phỏng vấn cho câu lạc bộ này nữa.\"", score: 0 },
                { text: "\"Chắc là do mình không may mắn.\"", score: 1 }
            ]
        },
        {
            group: "empathy",
            question: "Một thành viên trong nhóm học tập của bạn dạo này trông có vẻ mệt mỏi và ít đóng góp hơn hẳn. Phản ứng của bạn là:",
            options: [
                { text: "Nhắn tin riêng hỏi thăm một cách nhẹ nhàng xem họ có đang gặp khó khăn gì không.", score: 2 },
                { text: "Cảm thấy khó chịu vì họ đang làm ảnh hưởng đến tiến độ chung của cả nhóm và công khai phàn nàn.", score: 0 },
                { text: "Mặc kệ, miễn là họ vẫn nộp phần việc của mình đúng hạn.", score: 1 }
            ]
        },
        {
            group: "empathy",
            question: "Bạn thấy một bạn học sinh mới đang loay hoay tìm lớp học một mình. Bạn sẽ:",
            options: [
                { text: "Chủ động đến hỏi bạn ấy cần giúp gì không và chỉ đường cho bạn.", score: 2 },
                { text: "Nhìn lướt qua rồi đi tiếp công việc của mình.", score: 0 },
                { text: "Nghĩ rằng \"chắc lát nữa sẽ có người khác giúp thôi\".", score: 1 }
            ]
        },
        {
            group: "empathy",
            question: "Khi lắng nghe một người bạn tâm sự về vấn đề của họ, bạn thường:",
            options: [
                { text: "Cố gắng đặt mình vào vị trí của họ để hiểu cảm giác của họ, gật đầu và thể hiện sự đồng cảm.", score: 2 },
                { text: "Nghe và ngay lập tức đưa ra lời khuyên hoặc giải pháp.", score: 1 },
                { text: "Cảm thấy không kiên nhẫn và chỉ muốn cuộc trò chuyện kết thúc nhanh.", score: 0 }
            ]
        },
        {
            group: "socialSkills",
            question: "Bạn muốn đề xuất một ý tưởng mới mẻ cho dự án của câu lạc bộ, nhưng trưởng nhóm lại là người khá truyền thống. Bạn chọn cách:",
            options: [
                { text: "Tìm thời điểm phù hợp để nói chuyện riêng với trưởng nhóm, kết nối ý tưởng của mình với mục tiêu chung trước khi trình bày với cả nhóm.", score: 2 },
                { text: "Trình bày ý tưởng của mình một cách thẳng thắn trong cuộc họp chung, hy vọng sự đột phá của nó sẽ thuyết phục được mọi người.", score: 1 },
                { text: "Giữ im lặng vì cho rằng ý tưởng của mình sẽ không được chấp nhận.", score: 0 }
            ]
        },
        {
            group: "socialSkills",
            question: "Trong một cuộc thảo luận nhóm có ý kiến trái chiều, bạn làm gì để giải quyết xung đột?",
            options: [
                { text: "Cố gắng tìm ra điểm chung trong các ý kiến, đề xuất một giải pháp dung hòa mà tất cả các bên đều có thể chấp nhận.", score: 2 },
                { text: "Bảo vệ quan điểm của mình đến cùng và cố gắng chứng minh người khác sai.", score: 1 },
                { text: "Rút lui khỏi cuộc tranh luận để tránh phiền phức.", score: 0 }
            ]
        },
        {
            group: "socialSkills",
            question: "Bạn cần sự giúp đỡ từ một người bạn không quá thân. Bạn sẽ bắt đầu như thế nào?",
            options: [
                { text: "Bắt đầu bằng việc hỏi thăm, tạo không khí thoải mái rồi mới nhẹ nhàng đề cập đến vấn đề của mình và lý do bạn cần họ giúp.", score: 2 },
                { text: "Đi thẳng vào vấn đề và yêu cầu sự giúp đỡ.", score: 1 },
                { text: "Ngần ngại và có thể sẽ không hỏi nữa.", score: 0 }
            ]
        }
    ],
    holland: [
        { group: "R", question: "Tự tay lắp ráp một bộ PC gaming hoặc custom bàn phím cơ." },
        { group: "R", question: "Chăm sóc một khu vườn nhỏ trên sân thượng hoặc sửa chữa các vật dụng đơn giản trong nhà." },
        { group: "R", question: "Tham gia một buổi workshop về pha chế, làm bánh hoặc nấu ăn." },
        { group: "R", question: "Chơi các môn thể thao đòi hỏi thể chất và kỹ thuật (ví dụ: bóng rổ, leo núi trong nhà)." },
        { group: "R", question: "Tháo dỡ một thiết bị điện tử cũ để xem bên trong có gì." },
        { group: "R", question: "Học cách điều khiển flycam để quay những thước phim từ trên cao." },
        { group: "R", question: "Làm các mô hình thủ công (mô hình giấy, mô hình kiến trúc, gundam)." },
        { group: "I", question: "Dành hàng giờ để \"cày\" các video giải thích về một thuyết âm mưu hoặc một bí ẩn khoa học trên YouTube." },
        { group: "I", question: "Đọc các bài phân tích sâu, các tài liệu nghiên cứu về một chủ đề bạn quan tâm." },
        { group: "I", question: "Phân tích dữ liệu về các trận đấu game e-sport để tìm ra chiến thuật tối ưu." },
        { group: "I", question: "Tìm hiểu về cách hoạt động của các thuật toán (ví dụ: thuật toán gợi ý của TikTok, YouTube)." },
        { group: "I", question: "Thực hiện các thí nghiệm khoa học vui ở nhà (ví dụ: tạo núi lửa phun trào, trồng tinh thể)." },
        { group: "I", question: "Chơi các trò chơi giải đố, suy luận logic hoặc cờ vua." },
        { group: "I", question: "Tìm hiểu và so sánh thông số kỹ thuật của các sản phẩm công nghệ trước khi mua." },
        { group: "A", question: "Thiết kế một bộ sticker độc đáo cho Zalo/Telegram hoặc vẽ tranh kỹ thuật số." },
        { group: "A", question: "Viết kịch bản và quay một video ngắn theo trend trên TikTok/Reels." },
        { group: "A", question: "Tự học một loại nhạc cụ mới (guitar, ukulele, piano) qua các video hướng dẫn." },
        { group: "A", question: "Viết truyện ngắn, thơ, hoặc fan-fiction cho các nhân vật bạn yêu thích." },
        { group: "A", question: "Phối đồ (mix & match) để tạo ra những bộ trang phục độc đáo, thể hiện cá tính riêng." },
        { group: "A", question: "Chụp ảnh và chỉnh sửa màu sắc để tạo ra những bức ảnh \"nghệ thuật\"." },
        { group: "A", question: "Tham gia vào một vở kịch hoặc một nhóm nhảy của trường." },
        { group: "S", question: "Tổ chức một buổi workshop chia sẻ kỹ năng (ví dụ: edit video, chụp ảnh) cho các bạn trong câu lạc bộ." },
        { group: "S", question: "Tham gia tình nguyện dạy học hoặc giúp đỡ các em nhỏ, người già có hoàn cảnh khó khăn." },
        { group: "S", question: "Làm admin một group fan hâm mộ hoặc một cộng đồng online, kết nối mọi người." },
        { group: "S", question: "Lắng nghe và tư vấn cho bạn bè khi họ gặp chuyện buồn hoặc khó khăn." },
        { group: "S", question: "Dẫn chương trình (MC) cho một sự kiện của lớp hoặc của trường." },
        { group: "S", question: "Làm việc trong các dự án nhóm nơi mọi người cùng nhau hợp tác và hỗ trợ lẫn nhau." },
        { group: "S", question: "Giải thích một vấn đề phức tạp cho người khác hiểu một cách đơn giản." },
        { group: "E", question: "Thuyết phục và kêu gọi tài trợ cho một sự kiện của trường." },
        { group: "E", question: "Lên kế hoạch kinh doanh một món đồ \"hot trend\" (ví dụ: quần áo, phụ kiện) trên mạng xã hội." },
        { group: "E", question: "Tranh cử vào vị trí lớp trưởng, chủ nhiệm câu lạc bộ hoặc các vị trí lãnh đạo khác." },
        { group: "E", question: "Tổ chức và điều phối một sự kiện từ đầu đến cuối (ví dụ: hội chợ, buổi biểu diễn văn nghệ)." },
        { group: "E", question: "Tham gia các cuộc thi tranh biện, hùng biện để bảo vệ quan điểm của mình." },
        { group: "E", question: "Đàm phán, thương lượng để đạt được một thỏa thuận có lợi (ví dụ: mặc cả khi mua hàng, xin thêm kinh phí cho dự án)." },
        { group: "E", question: "Dẫn dắt một nhóm và phân công công việc để đạt được mục tiêu chung." },
        { group: "C", question: "Lập một bảng tính Excel chi tiết để theo dõi chi tiêu cá nhân và tiền tiết kiệm." },
        { group: "C", question: "Sắp xếp lại toàn bộ thư viện ảnh, file tài liệu trên điện thoại/máy tính vào các thư mục gọn gàng, theo chủ đề." },
        { group: "C", question: "Lên một kế hoạch học tập chi tiết từng ngày, từng giờ cho kỳ thi sắp tới." },
        { group: "C", question: "Kiểm tra lại lỗi chính tả và ngữ pháp trong một bài viết dài của bạn bè." },
        { group: "C", question: "Nhập dữ liệu từ một bản khảo sát giấy vào máy tính một cách chính xác." },
        { group: "C", question: "Tuân thủ các quy tắc và quy trình đã được đặt ra một cách cẩn thận." },
        { group: "C", question: "Tạo một danh sách (checklist) các công việc cần làm và cảm thấy hài lòng khi hoàn thành chúng." }
    ],
    values: [
        { id: "income", text: "Thu nhập cao: Công việc mang lại tiềm năng tài chính tốt, mức lương và thưởng hấp dẫn." },
        { id: "stability", text: "Sự ổn định: Công việc đảm bảo, chắc chắn, ít rủi ro mất việc." },
        { id: "balance", text: "Cân bằng Công việc - Cuộc sống: Có thời gian cho gia đình, bạn bè và sở thích cá nhân ngoài công việc." },
        { id: "advancement", text: "Cơ hội Thăng tiến: Có lộ trình phát triển rõ ràng, cơ hội được đề bạt lên các vị trí cao hơn." },
        { id: "development", text: "Phát triển Chuyên môn: Luôn được học hỏi kiến thức, kỹ năng mới và trở thành chuyên gia trong lĩnh vực của mình." },
        { id: "environment", text: "Môi trường làm việc: Môi trường năng động, đồng nghiệp thân thiện, sếp tâm lý và hỗ trợ." },
        { id: "recognition", text: "Sự công nhận: Nỗ lực và thành quả của bản thân được ghi nhận, khen ngợi và tôn trọng." },
        { id: "autonomy", text: "Sự độc lập, Tự chủ: Được tự do ra quyết định, tự quản lý công việc của mình mà không bị giám sát quá nhiều." },
        { id: "creativity", text: "Sự sáng tạo, Đổi mới: Công việc cho phép thể hiện những ý tưởng mới, không bị gò bó trong các khuôn mẫu có sẵn." },
        { id: "challenge", text: "Thử thách & Đa dạng: Công việc luôn mới mẻ, không nhàm chán, đòi hỏi phải giải quyết những vấn đề khó." },
        { id: "social", text: "Giúp đỡ Xã hội: Công việc tạo ra tác động tích cực, mang lại lợi ích cho cộng đồng và xã hội." },
        { id: "leadership", text: "Sự ảnh hưởng, Lãnh đạo: Có cơ hội dẫn dắt, định hướng và gây ảnh hưởng lên người khác." }
    ]
};