import React, { useState, useEffect, useRef } from 'react';
import { testData } from '@/data/careerTestData.ts';
import type { MBTIOption, EQOption } from '@/types/careerTest.ts';
import Results from '@/components/career-test/Results.tsx';
import './CareerTest.css';

type AnswerState = {
    mbti: { [key: number]: string };
    eq: { [key: number]: number };
    holland: { [key: number]: number };
    values: string[];
};

const initialAnswers: AnswerState = {
    mbti: {},
    eq: {},
    holland: {},
    values: []
};

const CareerTest = () => {
    const [currentSection, setCurrentSection] = useState('mbti');
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState<AnswerState>(initialAnswers);
    const [showResults, setShowResults] = useState(false);
    const [calculatedResults, setCalculatedResults] = useState(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [currentSection, currentQuestion]);

    useEffect(() => {
        if ((currentSection === 'mbti' && answers.mbti[currentQuestion] !== undefined) ||
            (currentSection === 'eq' && answers.eq[currentQuestion] !== undefined)) {
            const timer = setTimeout(() => {
                nextQuestion();
            }, 400);
            return () => clearTimeout(timer);
        }
    }, [answers, currentQuestion, currentSection]);

    const selectOption = (section: 'mbti' | 'eq' | 'holland', value: string | number) => {
        if (section === 'mbti') {
            setAnswers(prev => ({ ...prev, mbti: { ...prev.mbti, [currentQuestion]: value as string } }));
        } else if (section === 'eq') {
            setAnswers(prev => ({ ...prev, eq: { ...prev.eq, [currentQuestion]: value as number } }));
        } else if (section === 'holland') {
            setAnswers(prev => ({ ...prev, holland: { ...prev.holland, [currentQuestion]: value as number } }));
        }
    };

    const toggleValue = (valueId: string) => {
        setAnswers(prev => {
            const newValues = [...prev.values];
            const index = newValues.indexOf(valueId);
            if (index > -1) {
                newValues.splice(index, 1);
            } else {
                if (newValues.length < 5) {
                    newValues.push(valueId);
                }
            }
            return { ...prev, values: newValues };
        });
    };

    const nextQuestion = () => {
        if (currentSection === 'mbti') {
            if (currentQuestion < testData.mbti.length - 1) setCurrentQuestion(q => q + 1);
            else { setCurrentSection('eq'); setCurrentQuestion(0); }
        } else if (currentSection === 'eq') {
            if (currentQuestion < testData.eq.length - 1) setCurrentQuestion(q => q + 1);
            else { setCurrentSection('holland'); setCurrentQuestion(0); }
        } else if (currentSection === 'holland') {
            if (currentQuestion < testData.holland.length - 1) setCurrentQuestion(q => q + 1);
            else { setCurrentSection('values'); setCurrentQuestion(0); }
        } else if (currentSection === 'values') {
            if (answers.values.length === 5) {
                calculateAndShowResults();
            } else {
                alert('Vui lòng chọn đúng 5 giá trị!');
            }
        }
    };

    const previousQuestion = () => {
        if (currentSection === 'mbti') {
            if (currentQuestion > 0) setCurrentQuestion(q => q - 1);
        } else if (currentSection === 'eq') {
            if (currentQuestion > 0) setCurrentQuestion(q => q - 1);
            else { setCurrentSection('mbti'); setCurrentQuestion(testData.mbti.length - 1); }
        } else if (currentSection === 'holland') {
            if (currentQuestion > 0) setCurrentQuestion(q => q - 1);
            else { setCurrentSection('eq'); setCurrentQuestion(testData.eq.length - 1); }
        } else if (currentSection === 'values') {
            setCurrentSection('holland');
            setCurrentQuestion(testData.holland.length - 1);
        }
    };

    const calculateAndShowResults = () => {
        const mbtiScores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
        testData.mbti.forEach((q, index) => {
            const answer = answers.mbti[index];
            if (answer) mbtiScores[answer as keyof typeof mbtiScores]++;
        });
        const mbtiCode = 
            (mbtiScores.E + mbtiScores.I > 0 ? (mbtiScores.E > mbtiScores.I ? 'E' : 'I') : '-') +
            (mbtiScores.S + mbtiScores.N > 0 ? (mbtiScores.S > mbtiScores.N ? 'S' : 'N') : '-') +
            (mbtiScores.T + mbtiScores.F > 0 ? (mbtiScores.T > mbtiScores.F ? 'T' : 'F') : '-') +
            (mbtiScores.J + mbtiScores.P > 0 ? (mbtiScores.J > mbtiScores.P ? 'J' : 'P') : '-');

        const eqResults: { [key: string]: any } = {};
        testData.eq.forEach((q, index) => {
            if (!eqResults[q.group]) eqResults[q.group] = { score: 0, count: 0 };
            eqResults[q.group].score += answers.eq[index] || 0;
            eqResults[q.group].count++;
        });
        Object.keys(eqResults).forEach(key => {
            const score = eqResults[key].score;
            const maxScore = eqResults[key].count * 2;
            eqResults[key].maxScore = maxScore;
            eqResults[key].level = score >= maxScore * 0.75 ? 'Tốt' : score >= maxScore * 0.5 ? 'Có tiềm năng' : 'Cần trau dồi';
        });

        const hollandResults: { [key: string]: number } = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
        testData.holland.forEach((q, index) => {
            if (answers.holland[index]) hollandResults[q.group] += answers.holland[index] || 0;
        });

        setCalculatedResults({ mbti: { code: mbtiCode, scores: mbtiScores }, eq: eqResults, holland: hollandResults, values: answers.values } as any);
        setShowResults(true);
    };

    const restartTest = () => {
        setCurrentSection('mbti');
        setCurrentQuestion(0);
        setAnswers(initialAnswers);
        setShowResults(false);
        setCalculatedResults(null);
    };

    const renderQuestion = () => {
        if (currentSection === 'mbti') {
            const q = testData.mbti[currentQuestion];
            return (
                <>
                    <div className="message ai-message"><h3>{q.question}</h3></div>
                    <div className="user-options-container">
                        {q.options.map((opt: MBTIOption, index: number) => (
                            <button key={index} className={`user-option-button ${answers.mbti[currentQuestion] === opt.value ? 'selected' : ''}`} onClick={() => selectOption('mbti', opt.value)}>
                                {opt.text}
                            </button>
                        ))}
                    </div>
                </>
            );
        }
        if (currentSection === 'eq') {
            const q = testData.eq[currentQuestion];
            return (
                <>
                    <div className="message ai-message"><h3>{q.question}</h3></div>
                    <div className="user-options-container">
                        {q.options.map((opt: EQOption, index: number) => (
                            <button key={index} className={`user-option-button ${answers.eq[currentQuestion] === opt.score ? 'selected' : ''}`} onClick={() => selectOption('eq', opt.score)}>
                                {opt.text}
                            </button>
                        ))}
                    </div>
                </>
            );
        }
        if (currentSection === 'holland') {
            const q = testData.holland[currentQuestion];
            return (
                <>
                    <div className="message ai-message">
                        <h3>Bạn cảm thấy thế nào về hoạt động này?</h3>
                        <p>{q.question}</p>
                    </div>
                    <div className="user-options-container">
                        {[1, 2, 3, 4, 5].map(rating => (
                            <button key={rating} className={`user-option-button rating-button ${answers.holland[currentQuestion] === rating ? 'selected' : ''}`} onClick={() => selectOption('holland', rating)}>
                                {rating}
                            </button>
                        ))}
                    </div>
                </>
            );
        }
        if (currentSection === 'values') {
            return (
                <>
                    <div className="message ai-message">
                        <h3>Hãy chọn 5 giá trị quan trọng nhất đối với bạn trong công việc.</h3>
                        <p>Đã chọn: {answers.values.length}/5</p>
                    </div>
                    <div className="user-options-container">
                        {testData.values.map(value => (
                            <button key={value.id} className={`user-option-button ${answers.values.includes(value.id) ? 'selected' : ''}`} onClick={() => toggleValue(value.id)}>
                                {value.text}
                            </button>
                        ))}
                    </div>
                </>
            );
        }
        return null;
    };

    return (
        <div className="career-test-page">
            <div className="chat-container">
                {showResults ? (
                    <Results results={calculatedResults} onRestart={restartTest} />
                ) : (
                    <>
                        <div className="chat-messages">
                            {renderQuestion()}
                            <div ref={messagesEndRef} />
                        </div>
                        <div className="chat-footer">
                            <button className="btn btn-secondary" onClick={previousQuestion} style={{ visibility: currentSection === 'mbti' && currentQuestion === 0 ? 'hidden' : 'visible' }}>
                                Quay lại
                            </button>
                            <input
                                type="text"
                                className="chat-footer-input"
                                placeholder="Chọn một tùy chọn ở trên"
                                disabled
                            />
                            {(currentSection === 'holland' || currentSection === 'values') && (
                                <button className="btn btn-primary" onClick={nextQuestion}>
                                    {currentSection === 'values' ? 'Xem kết quả' : 'Tiếp theo'}
                                </button>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default CareerTest;