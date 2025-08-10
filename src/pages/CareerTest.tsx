import React, { useState, useEffect, useRef } from 'react';
import { testData } from '@/data/careerTestData.ts';
import type { MBTIOption, EQOption, HollandQuestion, Value } from '@/types/careerTest.ts';
import Results from '@/components/career-test/Results.tsx';
import Header from '@/components/career-test/Header.tsx';
import { Button } from '@/components/ui/button';
import './CareerTest.css';

type ChatMessage = {
    id: number;
    sender: 'ai' | 'user';
    type: 'text' | 'typing' | 'options';
    content?: string | React.ReactNode;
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
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const allQuestions = [
        ...testData.mbti.map(q => ({ ...q, section: 'mbti' })),
        ...testData.eq.map(q => ({ ...q, section: 'eq' })),
        ...testData.holland.map(q => ({ ...q, section: 'holland' })),
        { section: 'values', question: 'Hãy chọn 5 giá trị quan trọng nhất đối với bạn trong công việc.', options: testData.values }
    ];

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [chatHistory, isTyping]);

    useEffect(() => {
        // Start the conversation
        addAiMessage("Xin chào! Tôi là NaviU, trợ lý định hướng nghề nghiệp của bạn. Hãy cùng nhau khám phá tiềm năng của bạn nhé!");
        setTimeout(() => addNextQuestion(0), 1500);
    }, []);

    const addAiMessage = (content: string | React.ReactNode) => {
        setChatHistory(prev => [...prev, { id: Date.now(), sender: 'ai', type: 'text', content }]);
    };

    const addUserMessage = (content: string) => {
        setChatHistory(prev => [...prev, { id: Date.now(), sender: 'user', type: 'text', content }]);
    };

    const addNextQuestion = (currentStep: number) => {
        setIsTyping(false);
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

        // Save answer
        setAnswers(prev => {
            const newAnswers = { ...prev };
            if (section === 'mbti') newAnswers.mbti[currentStep] = response;
            else if (section === 'eq') newAnswers.eq[currentStep - testData.mbti.length] = response;
            else if (section === 'holland') newAnswers.holland[currentStep - testData.mbti.length - testData.eq.length] = response;
            else if (section === 'values') {
                const newValues = [...prev.values];
                const index = newValues.indexOf(response);
                if (index > -1) newValues.splice(index, 1);
                else if (newValues.length < 5) newValues.push(response);
                return { ...prev, values: newValues };
            }
            return newAnswers;
        });

        // For non-values section, move to next question
        if (section !== 'values') {
            setIsTyping(true);
            setStep(prev => prev + 1);
            setTimeout(() => addNextQuestion(currentStep + 1), 1200);
        }
    };
    
    const handleFinishValues = () => {
        if (answers.values.length !== 5) {
            alert("Vui lòng chọn đủ 5 giá trị.");
            return;
        }
        addUserMessage(`Tôi đã chọn xong 5 giá trị quan trọng nhất.`);
        setIsTyping(true);
        setStep(prev => prev + 1);
        setTimeout(() => addNextQuestion(step + 1), 1200);
    }

    const handleEndOfTest = () => {
        addAiMessage("Cảm ơn bạn đã hoàn thành bài test. Tôi đang phân tích kết quả của bạn...");
        calculateAndShowResults();
        setTimeout(() => {
            setIsTyping(false);
            setShowResults(true);
        }, 2000);
    };
    
    const calculateAndShowResults = () => {
        // Calculation logic remains the same as before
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

        if (section === 'mbti' || section === 'eq') {
            return options.map((opt: MBTIOption | EQOption, index: number) => (
                <button key={index} className="user-option-button" onClick={() => handleUserResponse('score' in opt ? opt.score : opt.value, opt.text)}>
                    {opt.text}
                </button>
            ));
        }
        if (section === 'holland') {
            return [1, 2, 3, 4, 5].map(rating => (
                <button key={rating} className="user-option-button" onClick={() => handleUserResponse(rating, `Mức độ ${rating}/5`)}>
                    {rating}
                </button>
            ));
        }
        if (section === 'values') {
            return (
                <>
                    {options.map((opt: Value) => (
                        <button key={opt.id} className={`user-option-button ${answers.values.includes(opt.id) ? 'selected' : ''}`} onClick={() => handleUserResponse(opt.id, opt.text)}>
                            {opt.text.split(':')[0]}
                        </button>
                    ))}
                    <Button onClick={handleFinishValues} disabled={answers.values.length !== 5}>Hoàn tất lựa chọn</Button>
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
                        <div key={msg.id} className={`message ${msg.sender}-message`}>
                            <div className="message-content">{msg.content}</div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="message ai-message">
                            <div className="message-content typing-indicator"><span></span><span></span><span></span></div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
                <div className="chat-footer">
                    <div>
                        <div className={`user-options-container ${isTyping ? 'fade-out' : ''}`}>
                            {renderOptions()}
                        </div>
                        <div className="chat-input-area">
                            <input type="text" className="chat-footer-input" placeholder={isTyping ? "NaviU is typing..." : "Vui lòng chọn một phương án ở trên"} disabled />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CareerTest;