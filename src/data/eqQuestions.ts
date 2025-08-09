import type { EQQuestion } from '@/types/careerTest.ts';

export const eqQuestions: EQQuestion[] = [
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
    }
];