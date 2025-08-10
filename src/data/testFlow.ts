import type { Question } from '@/types/careerTest';

export const testFlow: Question[] = [
    // MBTI - single-choice (A/B)
    {
        id: 'mbti-1',
        section: 'mbti',
        type: 'single-choice',
        group: 'EI',
        questionText: "Sau một tuần thi cử căng thẳng, bạn cảm thấy nạp lại năng lượng hiệu quả nhất bằng cách nào?",
        options: [
            { text: "Đi chơi cùng bạn bè", value: "E", description: "Rủ rê hội bạn thân đi xem concert hoặc ăn uống để xả stress cùng nhau." },
            { text: "Ở nhà một mình", value: "I", description: "Dành cuối tuần ở nhà, \"cày\" một series phim yêu thích hoặc theo đuổi sở thích cá nhân một mình." }
        ]
    },
    {
        id: 'mbti-2',
        section: 'mbti',
        type: 'single-choice',
        group: 'SN',
        questionText: "Khi tìm hiểu về một ngành học mới, bạn có xu hướng bắt đầu như thế nào?",
        options: [
            { text: "Tìm thông tin cụ thể", value: "S", description: "Tìm kiếm ngay các thông tin cụ thể: trường nào đào tạo, điểm chuẩn, học những môn gì, ra trường làm gì." },
            { text: "Nghĩ về bức tranh lớn", value: "N", description: "Suy nghĩ về bức tranh lớn: ngành này sẽ thay đổi tương lai ra sao, mình có thể tạo ra những sản phẩm đột phá gì." }
        ]
    },
    // Image Question Example
    {
        id: 'misc-1',
        section: 'misc',
        type: 'single-choice',
        questionText: "Bức tranh nào dưới đây gợi cho bạn cảm giác thôi thúc khám phá nhất?",
        imageUrl: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?q=80&w=800&auto=format&fit=crop',
        options: [
            { text: "Một khu rừng rậm bí ẩn.", value: "forest" },
            { text: "Một thành phố tương lai hiện đại.", value: "city" }
        ]
    },
    // EQ - single-choice (A/B/C/D style)
    {
        id: 'eq-1',
        section: 'eq',
        type: 'single-choice',
        group: 'selfAware',
        questionText: "Khi nhận được điểm kém ở một môn bạn đã rất nỗ lực, suy nghĩ đầu tiên trong đầu bạn thường là gì?",
        options: [
            { text: "Thất vọng và tìm lỗi sai", value: 2, description: "\"Mình cảm thấy rất thất vọng và buồn. Mình cần xem lại xem mình đã sai ở đâu trong phương pháp học.\"" },
            { text: "Tự trách bản thân", value: 0, description: "\"Mình thật tệ, có lẽ mình không có năng khiếu với môn này.\"" },
            { text: "Đổ lỗi cho hoàn cảnh", value: 1, description: "\"Chắc là do đề khó hoặc thầy cô chấm khắt khe.\"" }
        ]
    },
    // Holland - likert
    {
        id: 'holland-1',
        section: 'holland',
        type: 'likert',
        group: 'R',
        questionText: "Đánh giá mức độ bạn yêu thích hoạt động sau (1=Rất không thích, 5=Rất thích): Tự tay lắp ráp một bộ PC gaming hoặc custom bàn phím cơ.",
        options: [
            { text: "1", value: 1 }, { text: "2", value: 2 }, { text: "3", value: 3 }, { text: "4", value: 4 }, { text: "5", value: 5 },
        ]
    },
    // Values - multi-select
    {
        id: 'values-1',
        section: 'values',
        type: 'multi-select',
        maxSelections: 5,
        questionText: "Hãy chọn 5 giá trị quan trọng nhất đối với bạn trong công việc.",
        options: [
            { text: "Thu nhập cao", value: "income", description: "Thu nhập cao: Công việc mang lại tiềm năng tài chính tốt, mức lương và thưởng hấp dẫn." },
            { text: "Sự ổn định", value: "stability", description: "Sự ổn định: Công việc đảm bảo, chắc chắn, ít rủi ro mất việc." },
            { text: "Cân bằng", value: "balance", description: "Cân bằng Công việc - Cuộc sống: Có thời gian cho gia đình, bạn bè và sở thích cá nhân ngoài công việc." },
            { text: "Thăng tiến", value: "advancement", description: "Cơ hội Thăng tiến: Có lộ trình phát triển rõ ràng, cơ hội được đề bạt lên các vị trí cao hơn." },
            { text: "Phát triển", value: "development", description: "Phát triển Chuyên môn: Luôn được học hỏi kiến thức, kỹ năng mới và trở thành chuyên gia trong lĩnh vực của mình." },
            { text: "Môi trường", value: "environment", description: "Môi trường làm việc: Môi trường năng động, đồng nghiệp thân thiện, sếp tâm lý và hỗ trợ." },
            { text: "Công nhận", value: "recognition", description: "Sự công nhận: Nỗ lực và thành quả của bản thân được ghi nhận, khen ngợi và tôn trọng." },
            { text: "Tự chủ", value: "autonomy", description: "Sự độc lập, Tự chủ: Được tự do ra quyết định, tự quản lý công việc của mình mà không bị giám sát quá nhiều." },
            { text: "Sáng tạo", value: "creativity", description: "Sự sáng tạo, Đổi mới: Công việc cho phép thể hiện những ý tưởng mới, không bị gò bó trong các khuôn mẫu có sẵn." },
            { text: "Thử thách", value: "challenge", description: "Thử thách & Đa dạng: Công việc luôn mới mẻ, không nhàm chán, đòi hỏi phải giải quyết những vấn đề khó." },
            { text: "Giúp đỡ Xã hội", value: "social", description: "Giúp đỡ Xã hội: Công việc tạo ra tác động tích cực, mang lại lợi ích cho cộng đồng và xã hội." },
            { text: "Lãnh đạo", value: "leadership", description: "Sự ảnh hưởng, Lãnh đạo: Có cơ hội dẫn dắt, định hướng và gây ảnh hưởng lên người khác." }
        ]
    }
];