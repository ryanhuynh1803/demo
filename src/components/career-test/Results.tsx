import React from 'react';

interface ResultsProps {
    results: any;
    onRestart: () => void;
}

const Results: React.FC<ResultsProps> = ({ results, onRestart }) => {
    const downloadResults = () => {
        alert('Tính năng tải xuống sẽ được phát triển trong phiên bản tiếp theo!');
    };

    const eqLabels: { [key: string]: string } = {
        selfAware: 'Tự nhận thức',
        selfRegulation: 'Tự điều chỉnh',
        motivation: 'Động lực',
        empathy: 'Thấu cảm',
        socialSkills: 'Kỹ năng xã hội'
    };

    const hollandLabels: { [key: string]: string } = {
        R: 'Kỹ thuật',
        I: 'Nghiên cứu',
        A: 'Nghệ thuật',
        S: 'Xã hội',
        E: 'Quản lý',
        C: 'Nghiệp vụ'
    };

    if (!results) {
        return null;
    }

    const { mbti, eq, holland } = results;

    const renderMbtiDim = (dim1: keyof typeof mbti.scores, dim2: keyof typeof mbti.scores) => {
        const score1 = mbti.scores[dim1];
        const score2 = mbti.scores[dim2];
        if (score1 + score2 === 0) {
            return <span>{String(dim1)}/{String(dim2)}: N/A</span>;
        }
        const percent1 = Math.round((score1 / (score1 + score2)) * 100);
        return <span>{String(dim1)}/{String(dim2)}: {percent1}% - {100 - percent1}%</span>;
    };

    return (
        <div className="results test-card" id="results">
            <h2 className="section-title">🎉 KẾT QUẢ ĐÁNH GIÁ HƯỚNG NGHIỆP</h2>
            
            <div className="result-section">
                <h3 className="result-title">🧠 Tính cách MBTI</h3>
                <div className="mbti-result" id="mbtiResult">
                    <div className="mbti-code" id="mbtiCode">{mbti.code}</div>
                    <div id="mbtiDescription">
                        <p style={{ marginBottom: '10px' }}>
                            {renderMbtiDim('E', 'I')} | {renderMbtiDim('S', 'N')}
                        </p>
                        <p>
                            {renderMbtiDim('T', 'F')} | {renderMbtiDim('J', 'P')}
                        </p>
                    </div>
                </div>
            </div>

            <div className="result-section">
                <h3 className="result-title">💝 Trí tuệ Cảm xúc (EQ)</h3>
                <div className="eq-bars" id="eqResults">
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
            </div>

            <div className="result-section">
                <h3 className="result-title">🎨 Sở thích Nghề nghiệp (Holland Code)</h3>
                <div className="holland-chart" id="hollandResults">
                    {Object.keys(holland)
                        .filter(key => holland[key] > 0)
                        .sort((a, b) => holland[b] - holland[a])
                        .map(key => (
                        <div className="holland-item" key={key}>
                            <div className="holland-letter">{key}</div>
                            <div className="holland-score">{holland[key]}</div>
                            <div className="holland-name">{hollandLabels[key]}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="navigation">
                <button className="btn btn-primary" onClick={onRestart}>🔄 Làm lại</button>
                <button className="btn btn-primary" onClick={downloadResults}>📥 Tải kết quả</button>
            </div>
        </div>
    );
};

export default Results;