import React, { useState, useEffect, useRef } from 'react';
import { testFlow } from '@/data/testFlow.ts';
import type { Option } from '@/types/careerTest.ts';
import Results from '@/components/career-test/Results.tsx';
import Header from '@/components/career-test/Header.tsx';
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ArrowUp, Paperclip, Mic } from 'lucide-react';
import { calculateResults } from '@/utils/calculateResults';
import './CareerTest.css';

type ChatMessage = {
    id: number;
    sender: 'ai' | 'user';
    content: string | React.ReactNode;
    section?: string;
};

const sectionTitles: { [key: string]: string } = {
    mbti: 'Định hình phong cách - MBTI',
    holland: 'Khám phá sở thích - Holland',
    eq: 'Phân tích Trí tuệ Cảm xúc - EQ',
    cognitive: 'Đánh giá Năng lực Tư duy'
};

const CareerTest = () => {
    const [step, setStep] = useState(0);
    const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
    const [answers, setAnswers] = useState<{ [key: string]: any }>({});
    const [isTyping, setIsTyping] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const [calculatedResults, setCalculatedResults] = useState(null);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Shuffle the test flow once on component mount
    const [shuffledTestFlow] = useState(() => {
        const array = [...testFlow];
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    });

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [chatHistory, isTyping, showSuggestions]);

    useEffect(() => {
        addAiMessage("Xin chào! Tôi là NaviU, trợ lý định hướng nghề nghiệp của bạn. Hãy cùng nhau khám phá tiềm năng của bạn nhé!");
        setTimeout(() => addNextQuestion(0), 1500);
    }, []);

    const addAiMessage = (content: string | React.ReactNode, section?: string) => {
        setIsTyping(true);
        setShowSuggestions(false);
        setTimeout(() => {
            setChatHistory(prev => [...prev, { id: Date.now(), sender: 'ai', content, section }]);
            setIsTyping(false);
            setShowSuggestions(true);
        }, 1200);
    };

    const addUserMessage = (content: string) => {
        setShowSuggestions(false);
        setChatHistory(prev => [...prev, { id: Date.now(), sender: 'user', content }]);
    };

    const addNextQuestion = (currentStep: number) => {
        if (currentStep >= shuffledTestFlow.length) {
            handleEndOfTest();
            return;
        }
        const questionData = shuffledTestFlow[currentStep];
        addAiMessage(questionData.questionText, questionData.section);
    };

    const handleResponse = (questionId: string, responseValue: any, responseText: string) => {
        if (isTyping) return;

        addUserMessage(responseText);
        setAnswers(prev => ({ ...prev, [questionId]: responseValue }));
        setStep(prev => prev + 1);
        setTimeout(() => addNextQuestion(step + 1), 400);
    };

    const handleEndOfTest = () => {
        addAiMessage("Cảm ơn bạn đã hoàn thành bài test. Tôi đang phân tích kết quả của bạn...");
        // IMPORTANT: Use the original testFlow for calculation, not the shuffled one.
        const results = calculateResults(answers, testFlow);
        setCalculatedResults(results as any);
        setTimeout(() => {
            setShowResults(true);
        }, 2000);
    };

    const renderOptions = () => {
        if (step >= shuffledTestFlow.length || isTyping) return null;
        const questionData = shuffledTestFlow[step];
        const { id, type, options } = questionData;

        const renderButton = (opt: Option) => (
            <Tooltip key={opt.value.toString()}>
                <TooltipTrigger asChild>
                    <button 
                        className="suggestion-button"
                        onClick={() => handleResponse(id, opt.value, opt.description || opt.text)}
                    >
                        {opt.text}
                    </button>
                </TooltipTrigger>
                {opt.description && opt.text !== opt.description && <TooltipContent><p>{opt.description}</p></TooltipContent>}
            </Tooltip>
        );

        switch (type) {
            case 'single-choice':
            case 'likert':
                return options.map(renderButton);
            default:
                return null;
        }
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
                            <div className="message-content-wrapper">
                                <div className={`message-bubble ${msg.sender}`}>
                                    {msg.content}
                                </div>
                                {msg.sender === 'ai' && msg.section && (
                                    <div className="question-source">
                                        {sectionTitles[msg.section as keyof typeof sectionTitles] || msg.section.toUpperCase()}
                                    </div>
                                )}
                            </div>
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