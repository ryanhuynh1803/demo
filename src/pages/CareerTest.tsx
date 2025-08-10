import React, { useState, useEffect, useRef } from 'react';
import { testFlow } from '@/data/testFlow.ts';
import type { Option } from '@/types/careerTest.ts';
import Results from '@/components/career-test/Results.tsx';
import Header from '@/components/career-test/Header.tsx';
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ArrowUp, Paperclip, Mic } from 'lucide-react';
import './CareerTest.css';

type ChatMessage = {
    id: number;
    sender: 'ai' | 'user';
    content: string | React.ReactNode;
    imageUrl?: string;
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

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [chatHistory, isTyping, showSuggestions]);

    useEffect(() => {
        addAiMessage("Xin chào! Tôi là NaviU, trợ lý định hướng nghề nghiệp của bạn. Hãy cùng nhau khám phá tiềm năng của bạn nhé!");
        setTimeout(() => addNextQuestion(0), 1500);
    }, []);

    const addAiMessage = (content: string | React.ReactNode, imageUrl?: string) => {
        setIsTyping(true);
        setShowSuggestions(false);
        setTimeout(() => {
            setChatHistory(prev => [...prev, { id: Date.now(), sender: 'ai', content, imageUrl }]);
            setIsTyping(false);
            setShowSuggestions(true);
        }, 1200);
    };

    const addUserMessage = (content: string) => {
        setShowSuggestions(false);
        setChatHistory(prev => [...prev, { id: Date.now(), sender: 'user', content }]);
    };

    const addNextQuestion = (currentStep: number) => {
        if (currentStep >= testFlow.length) {
            handleEndOfTest();
            return;
        }
        const questionData = testFlow[currentStep];
        addAiMessage(questionData.questionText, questionData.imageUrl);
    };

    const handleResponse = (questionId: string, questionType: string, responseValue: any, responseText: string) => {
        if (isTyping) return;

        if (questionType === 'multi-select') {
            const currentAnswers = answers[questionId] || [];
            const newAnswers = currentAnswers.includes(responseValue)
                ? currentAnswers.filter((v: any) => v !== responseValue)
                : [...currentAnswers, responseValue];
            setAnswers(prev => ({ ...prev, [questionId]: newAnswers }));
        } else {
            addUserMessage(responseText);
            setAnswers(prev => ({ ...prev, [questionId]: responseValue }));
            setStep(prev => prev + 1);
            setTimeout(() => addNextQuestion(step + 1), 400);
        }
    };
    
    const handleFinishMultiSelect = () => {
        const questionData = testFlow[step];
        if (answers[questionData.id]?.length !== questionData.maxSelections) {
            alert(`Vui lòng chọn đủ ${questionData.maxSelections} giá trị.`);
            return;
        }
        addUserMessage(`Tôi đã chọn xong ${questionData.maxSelections} giá trị quan trọng nhất.`);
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
        const eqResults: { [key: string]: any } = {};
        const hollandResults: { [key: string]: number } = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
        let valuesResult: any[] = [];

        testFlow.forEach(q => {
            const answer = answers[q.id];
            if (answer === undefined) return;

            switch(q.section) {
                case 'mbti':
                    mbtiScores[answer as keyof typeof mbtiScores]++;
                    break;
                case 'eq':
                    if (!eqResults[q.group!]) eqResults[q.group!] = { score: 0, count: 0 };
                    eqResults[q.group!].score += answer;
                    eqResults[q.group!].count++;
                    break;
                case 'holland':
                    hollandResults[q.group! as keyof typeof hollandResults] += answer;
                    break;
                case 'values':
                    valuesResult = q.options
                        .filter(opt => answer.includes(opt.value))
                        .map(opt => ({ id: opt.value, text: opt.description }));
                    break;
            }
        });

        const mbtiCode = (mbtiScores.E > mbtiScores.I ? 'E' : 'I') + (mbtiScores.S > mbtiScores.N ? 'S' : 'N') + (mbtiScores.T > mbtiScores.F ? 'T' : 'F') + (mbtiScores.J > mbtiScores.P ? 'J' : 'P');
        Object.keys(eqResults).forEach(key => {
            const maxScore = eqResults[key].count * 2;
            eqResults[key].maxScore = maxScore;
            eqResults[key].level = eqResults[key].score >= maxScore * 0.75 ? 'Tốt' : eqResults[key].score >= maxScore * 0.5 ? 'Có tiềm năng' : 'Cần trau dồi';
        });

        setCalculatedResults({ mbti: { code: mbtiCode, scores: mbtiScores }, eq: eqResults, holland: hollandResults, values: valuesResult } as any);
    };

    const renderOptions = () => {
        if (step >= testFlow.length || isTyping) return null;
        const questionData = testFlow[step];
        const { id, type, options, maxSelections } = questionData;

        const renderButton = (opt: Option) => (
            <Tooltip>
                <TooltipTrigger asChild>
                    <button 
                        className={`suggestion-button ${type === 'multi-select' && answers[id]?.includes(opt.value) ? 'selected' : ''}`}
                        onClick={() => handleResponse(id, type, opt.value, opt.description || opt.text)}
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
            case 'multi-select':
                return (
                    <>
                        {options.map(renderButton)}
                        <button className="send-button" onClick={handleFinishMultiSelect} disabled={answers[id]?.length !== maxSelections}>
                            <ArrowUp size={20} />
                        </button>
                    </>
                );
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
                            <div className={`message-bubble ${msg.sender}`}>
                                {msg.imageUrl && <img src={msg.imageUrl} alt="question visual" className="question-image" />}
                                {msg.content}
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