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
        group: "selfRegulation",
        question: "Bạn đang tranh luận về một bộ phim yêu thích trên mạng xã hội và một người lạ để lại bình luận công kích cá nhân bạn. Bạn sẽ:",
        options: [
            { text: "Hít thở sâu, nhận ra việc tranh cãi không mang lại lợi ích và chọn cách lờ đi hoặc chặn người đó.", score: 2 },
            { text: "Phản hồi ngay lập tức bằng một bình luận gay gắt không kém để \"dằn mặt\" họ.", score: 0 },
            { text: "Xóa bình luận của họ và cảm thấy khó chịu cả ngày.", score: 1 }
        ]
    }
];