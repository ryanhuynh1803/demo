import React, { useState, useEffect } from 'react';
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

    useEffect(() => {
        // Auto-advance for MBTI and EQ questions
        if ((currentSection === 'mbti' && answers.mbti[currentQuestion] !== undefined) ||
            (currentSection === 'eq' && answers.eq[currentQuestion] !== undefined)) {
            const timer = setTimeout(() => {
                nextQuestion();
            }, 300);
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
                } else {
                    alert('Bạn chỉ được chọn tối đa 5 giá trị.');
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
            if (answer) {
                mbtiScores[answer as keyof typeof mbtiScores]++;
            }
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
            if (answers.holland[index]) {
                hollandResults[q.group] += answers.holland[index] || 0;
            }
        });

        const finalResults = {
            mbti: {
                code: mbtiCode,
                scores: mbtiScores,
            },
            eq: eqResults,
            holland: hollandResults,
            values: answers.values
        };
        setCalculatedResults(finalResults as any);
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
                    <h2 className="section-title">🧠 Phần 1: Đánh giá Tính cách ({currentQuestion + 1}/{testData.mbti.length})</h2>
                    <div className="question">
                        <h3>{q.question}</h3>
                        <p style={{ color: '#667eea', marginBottom: '15px', fontStyle: 'italic' }}>💡 Chọn đáp án phù hợp nhất với bạn. Hệ thống sẽ tự động chuyển câu tiếp theo.</p>
                        <div className="options">
                            {q.options.map((opt: MBTIOption, index: number) => (
                                <label key={index} className={`option ${answers.mbti[currentQuestion] === opt.value ? 'selected' : ''}`} onClick={() => selectOption('mbti', opt.value)}>
                                    <input type="radio" name={`mbti_${currentQuestion}`} value={opt.value} checked={answers.mbti[currentQuestion] === opt.value} readOnly />
                                    {String.fromCharCode(97 + index)}) {opt.text}
                                </label>
                            ))}
                        </div>
                    </div>
                </>
            );
        }
        if (currentSection === 'eq') {
            const q = testData.eq[currentQuestion];
            return (
                <>
                    <h2 className="section-title">💝 Phần 2: Đánh giá Trí tuệ Cảm xúc ({currentQuestion + 1}/{testData.eq.length})</h2>
                    <div className="question">
                        <h3>{q.question}</h3>
                        <p style={{ color: '#667eea', marginBottom: '15px', fontStyle: 'italic' }}>💡 Chọn phương án phản ánh đúng nhất cách bạn sẽ phản ứng. Hệ thống sẽ tự động chuyển câu tiếp theo.</p>
                        <div className="options">
                            {q.options.map((opt: EQOption, index: number) => (
                                <label key={index} className={`option ${answers.eq[currentQuestion] === opt.score ? 'selected' : ''}`} onClick={() => selectOption('eq', opt.score)}>
                                    <input type="radio" name={`eq_${currentQuestion}`} value={opt.score} checked={answers.eq[currentQuestion] === opt.score} readOnly />
                                    {String.fromCharCode(97 + index)}) {opt.text}
                                </label>
                            ))}
                        </div>
                    </div>
                </>
            );
        }
        if (currentSection === 'holland') {
            const q = testData.holland[currentQuestion];
            const getRatingLabel = (rating: number) => ({ 1: 'Rất không thích', 2: 'Không thích', 3: 'Bình thường', 4: 'Thích', 5: 'Rất thích' }[rating] || '');
            return (
                <>
                    <h2 className="section-title">🎨 Phần 3: Đánh giá Sở thích Nghề nghiệp ({currentQuestion + 1}/{testData.holland.length})</h2>
                    <div className="question">
                        <h3>{q.question}</h3>
                        <p style={{ color: '#667eea', marginBottom: '15px', fontStyle: 'italic' }}>💡 Đánh giá mức độ yêu thích của bạn với hoạt động này:</p>
                        <div className="rating-options">
                            {[1, 2, 3, 4, 5].map(rating => (
                                <div key={rating} className={`rating-option ${answers.holland[currentQuestion] === rating ? 'selected' : ''}`} onClick={() => selectOption('holland', rating)}>
                                    <div className="rating-number">{rating}</div>
                                    <div className="rating-label">{getRatingLabel(rating)}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            );
        }
        if (currentSection === 'values') {
            return (
                <>
                    <h2 className="section-title">⭐ Phần 4: Đánh giá Giá trị Nghề nghiệp</h2>
                    <div className="question">
                        <h3>Hãy chọn 5 giá trị quan trọng nhất đối với bạn trong công việc tương lai:</h3>
                        <div className="checkbox-group">
                            {testData.values.map(value => (
                                <label key={value.id} className={`checkbox-option ${answers.values.includes(value.id) ? 'selected' : ''}`} onClick={() => toggleValue(value.id)}>
                                    <input type="checkbox" id={value.id} value={value.id} checked={answers.values.includes(value.id)} readOnly />
                                    {value.text}
                                </label>
                            ))}
                        </div>
                        <p style={{ marginTop: '15px', color: '#667eea', fontWeight: 600 }}>Đã chọn: <span id="selectedCount">{answers.values.length}</span>/5</p>
                    </div>
                </>
            );
        }
        return null;
    };

    const totalQuestions = testData.mbti.length + testData.eq.length + testData.holland.length + 1;
    let completedQuestions = 0;
    if (currentSection === 'mbti') completedQuestions = currentQuestion;
    else if (currentSection === 'eq') completedQuestions = testData.mbti.length + currentQuestion;
    else if (currentSection === 'holland') completedQuestions = testData.mbti.length + testData.eq.length + currentQuestion;
    else if (currentSection === 'values') completedQuestions = testData.mbti.length + testData.eq.length + testData.holland.length;
    const progress = (completedQuestions / totalQuestions) * 100;

    return (
        <div className="career-test-page">
            <div className="container">
                <div className="header">
                    <h1>🎯 HÀNH TRÌNH KHÁM PHÁ TIỀM NĂNG SỰ NGHIỆP</h1>
                    <p>Khám phá bản thân - Định hướng tương lai</p>
                </div>

                {showResults ? (
                    <Results results={calculatedResults} onRestart={restartTest} />
                ) : (
                    <div className="test-card">
                        <div className="progress-bar">
                            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                        </div>
                        
                        <div id="testContent">
                            {renderQuestion()}
                        </div>

                        <div className="navigation">
                            <button className="btn btn-secondary" onClick={previousQuestion} style={{ display: currentSection === 'mbti' && currentQuestion === 0 ? 'none' : 'block' }}>
                                ⬅️ Quay lại
                            </button>
                            {(currentSection === 'holland' || currentSection === 'values') && (
                                <button className="btn btn-primary" onClick={nextQuestion}>
                                    {currentSection === 'values' ? 'Xem kết quả 🎉' : 'Tiếp theo ➡️'}
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CareerTest;