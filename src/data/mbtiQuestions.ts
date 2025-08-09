import type { MBTIQuestion } from '@/types/careerTest.ts';

export const mbtiQuestions: MBTIQuestion[] = [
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
];