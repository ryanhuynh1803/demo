import React from 'react';
import { mbtiDescriptions } from '@/data/mbtiDescriptions';
import { hollandInfo } from '@/data/hollandDescriptions';
import { testData } from '@/data/careerTestData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle2 } from 'lucide-react';

interface ResultsProps {
    results: any;
    onRestart: () => void;
}

const Results: React.FC<ResultsProps> = ({ results, onRestart }) => {
    if (!results) return null;

    const { mbti, eq, holland, values } = results;

    const mbtiInfo = mbtiDescriptions[mbti.code] || mbtiDescriptions['----'];

    const sortedHolland = Object.keys(holland)
        .filter(key => holland[key] > 0)
        .sort((a, b) => holland[b] - holland[a]);
    
    const topHollandCode = sortedHolland[0];
    const careerSuggestions = topHollandCode ? hollandInfo[topHollandCode]?.careers : [];

    const eqLabels: { [key: string]: string } = {
        selfAware: 'Tự nhận thức', selfRegulation: 'Tự điều chỉnh', motivation: 'Động lực',
        empathy: 'Thấu cảm', socialSkills: 'Kỹ năng xã hội'
    };

    const selectedValues = testData.values.filter(v => values.includes(v.id));

    return (
        <div className="results test-card space-y-6" id="results">
            <div className="text-center">
                <h2 className="section-title">🎉 BÁO CÁO KẾT QUẢ HƯỚNG NGHIỆP</h2>
                <p className="text-gray-600">Đây là bản phân tích dựa trên các câu trả lời của bạn.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>🧠 Phân tích Tính cách MBTI</CardTitle>
                    <CardDescription>Loại tính cách của bạn là:</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="mbti-result mb-4">
                        <div className="mbti-code">{mbti.code}</div>
                        <div className="font-bold text-xl">{mbtiInfo.title}</div>
                    </div>
                    <p className="text-base text-gray-700">{mbtiInfo.description}</p>
                    <Accordion type="single" collapsible className="w-full mt-4">
                        <AccordionItem value="mbti-details">
                            <AccordionTrigger>Xem phân tích chi tiết các cặp đối lập</AccordionTrigger>
                            <AccordionContent>
                                {Object.keys(mbti.scores).length > 0 ? (
                                    <ul className="list-disc pl-5 space-y-2">
                                        <li><b>Hướng ngoại (E) / Hướng nội (I):</b> {mbti.scores.E} - {mbti.scores.I}</li>
                                        <li><b>Giác quan (S) / Trực giác (N):</b> {mbti.scores.S} - {mbti.scores.N}</li>
                                        <li><b>Lý trí (T) / Tình cảm (F):</b> {mbti.scores.T} - {mbti.scores.F}</li>
                                        <li><b>Nguyên tắc (J) / Linh hoạt (P):</b> {mbti.scores.J} - {mbti.scores.P}</li>
                                    </ul>
                                ) : <p>Không có dữ liệu chi tiết.</p>}
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>🎨 Phân tích Sở thích Nghề nghiệp Holland</CardTitle>
                    <CardDescription>Các nhóm sở thích nổi bật và gợi ý nghề nghiệp.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="mb-4">
                        <p className="font-semibold mb-2">Mã Holland của bạn (theo thứ tự):</p>
                        <div className="flex flex-wrap gap-2">
                            {sortedHolland.length > 0 ? sortedHolland.map(key => (
                                <Badge key={key} variant="default" className="text-lg px-3 py-1">{key}</Badge>
                            )) : <p>Chưa có dữ liệu.</p>}
                        </div>
                    </div>
                    <div className="mb-4">
                        <p className="font-semibold mb-2">Gợi ý nghề nghiệp dựa trên nhóm sở thích nổi bật nhất ({topHollandCode}):</p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {careerSuggestions.map(career => (
                                <li key={career} className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-green-500" />{career}</li>
                            ))}
                        </ul>
                    </div>
                    <Accordion type="single" collapsible className="w-full mt-4">
                        <AccordionItem value="holland-details">
                            <AccordionTrigger>Xem mô tả chi tiết 6 nhóm sở thích</AccordionTrigger>
                            <AccordionContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Nhóm</TableHead>
                                            <TableHead>Điểm</TableHead>
                                            <TableHead>Mô tả</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {Object.keys(hollandInfo).map(key => (
                                            <TableRow key={key}>
                                                <TableCell className="font-bold">{hollandInfo[key].name}</TableCell>
                                                <TableCell>{holland[key] || 0}</TableCell>
                                                <TableCell>{hollandInfo[key].description}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>⭐ Giá trị Nghề nghiệp</CardTitle>
                    <CardDescription>5 giá trị quan trọng nhất bạn đã chọn cho sự nghiệp tương lai.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2">
                        {selectedValues.map(value => (
                            <li key={value.id} className="flex items-start">
                                <CheckCircle2 className="h-5 w-5 mr-2 text-purple-600 flex-shrink-0 mt-1" />
                                <span>{value.text}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>💝 Phân tích Trí tuệ Cảm xúc (EQ)</CardTitle>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="eq-details">
                            <AccordionTrigger>Xem phân tích chi tiết 5 khía cạnh EQ</AccordionTrigger>
                            <AccordionContent>
                                <div className="eq-bars space-y-4 mt-4">
                                    {Object.keys(eq).map(key => {
                                        const eqItem = eq[key];
                                        const percentage = eqItem.maxScore > 0 ? (eqItem.score / eqItem.maxScore) * 100 : 0;
                                        return (
                                            <div className="eq-bar" key={key}>
                                                <div className="eq-bar-title">{eqLabels[key]}: {eqItem.score}/{eqItem.maxScore} ({eqItem.level})</div>
                                                <div className="eq-progress">
                                                    <div className="eq-progress-fill" style={{ width: `${percentage}%` }}></div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>

            <div className="navigation mt-6">
                <button className="btn btn-primary" onClick={onRestart}>🔄 Làm lại từ đầu</button>
                <button className="btn btn-secondary" onClick={() => alert('Tính năng đang được phát triển!')}>📥 Tải báo cáo (PDF)</button>
            </div>
        </div>
    );
};

export default Results;