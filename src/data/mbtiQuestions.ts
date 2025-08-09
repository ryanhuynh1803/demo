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
    }
];