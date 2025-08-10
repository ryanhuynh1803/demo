import React, { useState, useEffect, useRef } from 'react';
import { testData } from '@/data/careerTestData.ts';
import type { MBTIOption, EQOption, HollandQuestion, Value } from '@/types/careerTest.ts';
import Results from '@/components/career-test/Results.tsx';
import Header from '@/components/career-test/Header.tsx';
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ArrowUp, Paperclip, Mic } from 'lucide-react';
import './CareerTest.css';

type ChatMessage = {
    id: number;
    sender: 'ai' | 'user';
    content: string | React.ReactNode;
};

type AnswerState = {
    mbti: { [key: number]: string };
    eq: { [key: number]: number };
    holland: { [key: number]: number };
    values: string[];
};

const initialAnswers: AnswerState = { mbti: {}, eq: {}, holland: {}, values: [] };

const CareerTest = () => {
    const [step, setStep] = useState(0);
    const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
    const [answers, setAnswers] = useState<AnswerState>(initialAnswers);
    const [isTyping, setIsTyping] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const [calculatedResults, setCalculatedResults] = useState(null);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const allQuestions = [
        ...testData.mbti.map(q => ({ ...q, section: 'mbti' })),
        ...testData.eq.map(q => ({ ...q, section: 'eq' })),
        ...testData.holland.map(q => ({ ...q, section: 'holland' })),
        { section: 'values', question: 'Hãy chọn 5 giá trị quan trọng nhất đối với bạn trong công việc.', options: testData.values }
    ];

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [chatHistory, isTyping, showSuggestions]);

    useEffect(() => {
        addAiMessage("Xin chào! Tôi là NaviU, trợ lý định hướng nghề nghiệp của bạn. Hãy cùng nhau khám phá tiềm năng của bạn nhé!");
        setTimeout(() => addNextQuestion(0), 1500);
    }, []);

    const addAiMessage = (content: string | React.ReactNode) => {
        setIsTyping(true);
        setShowSuggestions(false);
        setTimeout(() => {
            setChatHistory(prev => [...prev, { id: Date.now(), sender: 'ai', content }]);
            setIsTyping(false);
            setShowSuggestions(true);
        }, 1200);
    };

    const addUserMessage = (content: string) => {
        setShowSuggestions(false);
        setChatHistory(prev => [...prev, { id: Date.now(), sender: 'user', content }]);
    };

    const addNextQuestion = (currentStep: number) => {
        if (currentStep >= allQuestions.length) {
            handleEndOfTest();
            return;
        }
        const questionData = allQuestions[currentStep];
        addAiMessage(questionData.question);
    };

    const handleUserResponse = (response: any, responseText: string) => {
        if (isTyping) return;

        addUserMessage(responseText);

        const currentStep = step;
        const questionData = allQuestions[currentStep];
        const { section } = questionData;

        setAnswers(prev => {
            const newAnswers = { ...prev };
            if (section === 'mbti') newAnswers.mbti[currentStep] = response;
            else if (section === 'eq') newAnswers.eq[currentStep - testData.mbti.length] = response;
            else if (section === 'holland') {
                const hollandIndex = currentStep - testData.mbti.length - testData.eq.length;
                newAnswers.holland[hollandIndex] = response;
            } else if (section === 'values') {
                const newValues = [...prev.values];
                const index = newValues.indexOf(response);
                if (index > -1) newValues.splice(index, 1);
                else if (newValues.length < 5) newValues.push(response);
                return { ...prev, values: newValues };
            }
            return newAnswers;
        });

        if (section !== 'values') {
            setStep(prev => prev + 1);
            setTimeout(() => addNextQuestion(currentStep + 1), 400);
        }
    };
    
    const handleFinishValues = () => {
        if (answers.values.length !== 5) {
            alert("Vui lòng chọn đủ 5 giá trị.");
            return;
        }
        addUserMessage(`Tôi đã chọn xong 5 giá trị quan trọng nhất.`);
        setStep(prev => prev + 1);
        setTimeout(() => addNextQuestion(step + 1), 400);
    }

    const handleEndOfTest = () => {
        addAiMessage("Cảm ơn bạn đã hoàn thành bài test. Tôi đang phân tích kết quả của bạn...");
        calculateAndShowResults();
        setTimeout(() => {
            setShowResults(true);
        }, 2000);
    };
    
    const calculateAndShowResults = () => {
        const mbtiScores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
        Object.values(answers.mbti).forEach(val => mbtiScores[val as keyof typeof mbtiScores]++);
        const mbtiCode = (mbtiScores.E > mbtiScores.I ? 'E' : 'I') + (mbtiScores.S > mbtiScores.N ? 'S' : 'N') + (mbtiScores.T > mbtiScores.F ? 'T' : 'F') + (mbtiScores.J > mbtiScores.P ? 'J' : 'P');

        const eqResults: { [key: string]: any } = {};
        testData.eq.forEach((q, index) => {
            if (!eqResults[q.group]) eqResults[q.group] = { score: 0, count: 0 };
            const answerScore = answers.eq[index];
            if(answerScore !== undefined) {
                eqResults[q.group].score += answerScore;
                eqResults[q.group].count++;
            }
        });
        Object.keys(eqResults).forEach(key => {
            const maxScore = eqResults[key].count * 2;
            eqResults[key].maxScore = maxScore;
            eqResults[key].level = eqResults[key].score >= maxScore * 0.75 ? 'Tốt' : eqResults[key].score >= maxScore * 0.5 ? 'Có tiềm năng' : 'Cần trau dồi';
        });

        const hollandResults: { [key: string]: number } = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
        testData.holland.forEach((q, index) => {
            const answerScore = answers.holland[index];
            if (answerScore !== undefined) hollandResults[q.group] += answerScore;
        });

        setCalculatedResults({ mbti: { code: mbtiCode, scores: mbtiScores }, eq: eqResults, holland: hollandResults, values: answers.values } as any);
    };

    const renderOptions = () => {
        if (step >= allQuestions.length || isTyping) return null;
        const questionData = allQuestions[step];
        const { section, options } = questionData as any;

        const renderButton = (opt: any, handler: () => void, text: string, fullText?: string) => (
            <Tooltip>
                <TooltipTrigger asChild>
                    <button className="suggestion-button" onClick={handler}>{text}</button>
                </TooltipTrigger>
                {fullText && text !== fullText && <TooltipContent><p>{fullText}</p></TooltipContent>}
            </Tooltip>
        );

        if (section === 'mbti' || section === 'eq') {
            return options.map((opt: MBTIOption | EQOption, index: number) => renderButton(opt, () => handleUserResponse('score' in opt ? opt.score : opt.value, opt.text), opt.text));
        }
        if (section === 'holland') {
            return [1, 2, 3, 4, 5].map(rating => renderButton(rating, () => handleUserResponse(rating, `Mức độ ${rating}/5`), rating.toString(), `Mức độ quan tâm: ${rating}/5`));
        }
        if (section === 'values') {
            return (
                <>
                    {options.map((opt: Value) => (
                        <button key={opt.id} className={`suggestion-button ${answers.values.includes(opt.id) ? 'selected' : ''}`} onClick={() => handleUserResponse(opt.id, opt.text.split(':')[0])}>
                            {opt.text.split(':')[0]}
                        </button>
                    ))}
                    <button className="send-button" onClick={handleFinishValues} disabled={answers.values.length !== 5}><ArrowUp size={20} /></button>
                </>
            );
        }
        return null;
    };

    if (showResults) {
        return (
            <div className="career-test-page">
                <div className="chat-container">
                    <Header />
                    <Results results={calculatedResults} onRestart={() => window.location.reload()} />
                </div>
            </div>
        );
    }

    return (
        <div className="career-test-page">
            <div className="chat-container">
                <Header />
                <div className="chat-messages">
                    {chatHistory.map((msg) => (
                        <div key={msg.id} className={`message-container ${msg.sender}`}>
                            {msg.sender === 'ai' && <div className="avatar ai">N</div>}
                            <div className={`message-bubble ${msg.sender}`}>{msg.content}</div>
                            {msg.sender === 'user' && <div className="avatar user">U</div>}
                        </div>
                    ))}
                    {isTyping && (
                        <div className="message-container ai">
                            <div className="avatar ai">N</div>
                            <div className="message-bubble ai typing-indicator"><span></span><span></span><span></span></div>
                        </div>
                    )}
                    
                    <div className="suggestion-wrapper">
                        <div className={`suggestion-container ${!showSuggestions || isTyping ? 'fade-out' : ''}`}>
                            {renderOptions()}
                        </div>
                    </div>

                    <div ref={messagesEndRef} />
                </div>
                <div className="chat-footer">
                    <div className="footer-content">
                        <div className="input-container">
                            <input type="text" className="chat-input" placeholder="Vui lòng chọn một phương án ở trên" disabled />
                            <button className="icon-button" disabled><Paperclip size={20} /></button>
                            <button className="icon-button" disabled><Mic size={20} /></button>
                            <button className="send-button" disabled><ArrowUp size={20} /></button>
                        </div>
                        <p className="disclaimer">NaviU có thể hiển thị thông tin không chính xác. Hãy kiểm tra kỹ các câu trả lời.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CareerTest;