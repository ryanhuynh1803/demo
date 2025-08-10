import React from 'react';
import { mbtiDescriptions } from '@/data/mbtiDescriptions';
import { hollandInfo } from '@/data/hollandDescriptions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle2, BrainCircuit, Heart, Star } from 'lucide-react';
import { Progress } from "@/components/ui/progress";

interface ResultsProps {
    results: any;
    onRestart: () => void;
}

const Results: React.FC<ResultsProps> = ({ results, onRestart }) => {
    if (!results) return null;

    const { mbti, eq, cognitive, holland } = results;
    const mbtiInfo = mbtiDescriptions[mbti.code] || mbtiDescriptions['----'];

    const sortedHolland = Object.keys(holland)
        .filter(key => holland[key] > 0)
        .sort((a, b) => holland[b] - holland[a]);
    
    const topHollandCode = sortedHolland[0];
    const careerSuggestions = topHollandCode ? hollandInfo[topHollandCode]?.careers : [];

    const eqLabels: { [key: string]: string } = {
        selfAwareness: 'Tự nhận thức', selfRegulation: 'Tự điều chỉnh', motivation: 'Động lực',
        empathy: 'Thấu cảm', socialSkills: 'Kỹ năng xã hội'
    };

    const cognitiveLabels: { [key: string]: string } = {
        logic: 'Tư duy Logic', language: 'Tư duy Ngôn ngữ', spatial: 'Tư duy Không gian'
    };

    return (
        <div className="results test-card space-y-6 p-4 md:p-6" id="results">
            <div className="text-center mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-blue-600">BÁO CÁO HƯỚNG NGHIỆP TOÀN DIỆN</h2>
                <p className="text-gray-600 mt-2">Đây là bản phân tích chi tiết dựa trên các câu trả lời của bạn.</p>
            </div>

            {/* MBTI Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Star className="text-yellow-500" />Phân tích Tính cách MBTI</CardTitle>
                    <CardDescription>Loại tính cách của bạn là: <span className="font-bold text-2xl text-blue-700">{mbti.code}</span> - {mbtiInfo.title}</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-base text-gray-700 mb-4">{mbtiInfo.description}</p>
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="mbti-details">
                            <AccordionTrigger>Xem phân tích chi tiết 4 cặp đối lập</AccordionTrigger>
                            <AccordionContent className="space-y-4 pt-4">
                                {Object.entries(mbti.details).map(([key, value]: [string, any]) => {
                                    const [letter1, letter2] = key.split('');
                                    const score1 = value[letter1];
                                    const score2 = value[letter2];
                                    const percent1 = value.percentage;
                                    return (
                                        <div key={key}>
                                            <div className="flex justify-between items-center mb-1 font-semibold">
                                                <span>{letter1} ({score1})</span>
                                                <span className="text-sm text-gray-500">{key}</span>
                                                <span>{letter2} ({score2})</span>
                                            </div>
                                            <Progress value={percent1} className="h-3" />
                                            <div className="text-center text-sm mt-1">Mức độ: <span className="font-medium">{value.clarity}</span></div>
                                        </div>
                                    );
                                })}
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>

            {/* Holland Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><CheckCircle2 className="text-green-500" />Sở thích Nghề nghiệp Holland</CardTitle>
                    <CardDescription>Các nhóm sở thích nổi bật và gợi ý nghề nghiệp phù hợp.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="font-semibold mb-2">Mã Holland của bạn (theo thứ tự):</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {sortedHolland.map(key => (
                            <Badge key={key} variant="default" className="text-lg px-3 py-1">{key}</Badge>
                        ))}
                    </div>
                    <p className="font-semibold mb-2">Gợi ý nghề nghiệp dựa trên nhóm nổi bật nhất ({topHollandCode}):</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-700">
                        {careerSuggestions.map(career => (
                            <li key={career} className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-green-500 flex-shrink-0" />{career}</li>
                        ))}
                    </ul>
                </CardContent>
            </Card>

            {/* EQ Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Heart className="text-red-500" />Trí tuệ Cảm xúc (EQ)</CardTitle>
                    <CardDescription>Đánh giá 5 năng lực cảm xúc cốt lõi của bạn.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {Object.entries(eq).map(([key, value]: [string, any]) => (
                        <div key={key}>
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-semibold">{eqLabels[key]}</span>
                                <span className="text-sm font-medium">{value.score}/6 - {value.level}</span>
                            </div>
                            <Progress value={(value.score / 6) * 100} className="h-3" />
                        </div>
                    ))}
                </CardContent>
            </Card>

            {/* Cognitive Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BrainCircuit className="text-purple-500" />Năng lực Nhận thức</CardTitle>
                    <CardDescription>Điểm số thể hiện khả năng tư duy của bạn ở các lĩnh vực khác nhau.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Lĩnh vực</TableHead>
                                <TableHead className="text-right">Điểm số</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {Object.entries(cognitive).map(([key, value]: [string, any]) => (
                                <TableRow key={key}>
                                    <TableCell className="font-medium">{cognitiveLabels[key]}</TableCell>
                                    <TableCell className="text-right font-bold text-lg">{value}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <div className="text-center mt-8">
                <button className="btn-primary px-8 py-3 rounded-full font-bold text-lg transition-transform transform hover:scale-105" onClick={onRestart}>
                    🔄 Làm lại từ đầu
                </button>
            </div>
        </div>
    );
};

export default Results;