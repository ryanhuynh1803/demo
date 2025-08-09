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
    // Nhóm S/N
    {
        group: "SN",
        question: "Khi tìm hiểu về một ngành học mới, bạn có xu hướng bắt đầu như thế nào?",
        options: [
            { text: "Tìm kiếm ngay các thông tin cụ thể: trường nào đào tạo, điểm chuẩn, học những môn gì, ra trường làm gì.", value: "S" },
            { text: "Suy nghĩ về bức tranh lớn: ngành này sẽ thay đổi tương lai ra sao, mình có thể tạo ra những sản phẩm đột phá gì.", value: "N" }
        ]
    }
];