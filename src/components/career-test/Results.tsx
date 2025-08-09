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

    return (
        <div className="results test-card" id="results">
            <h2 className="section-title">🎉 KẾT QUẢ ĐÁNH GIÁ HƯỚNG NGHIỆP</h2>
            
            <div className="result-section">
                <h3 className="result-title">🧠 Tính cách MBTI</h3>
                <div className="mbti-result" id="mbtiResult">
                    <div className="mbti-code" id="mbtiCode">{results.mbti.code}</div>
                    <div id="mbtiDescription">
                        <p style={{ marginBottom: '10px' }}>
                            E/I: {results.mbti.percentages.EI}% - {100 - results.mbti.percentages.EI}% |
                            S/N: {results.mbti.percentages.SN}% - {100 - results.mbti.percentages.SN}%
                        </p>
                        <p>
                            T/F: {results.mbti.percentages.TF}% - {100 - results.mbti.percentages.TF}% |
                            J/P: {results.mbti.percentages.JP}% - {100 - results.mbti.percentages.JP}%
                        </p>
                    </div>
                </div>
            </div>

            <div className="result-section">
                <h3 className="result-title">💝 Trí tuệ Cảm xúc (EQ)</h3>
                <div className="eq-bars" id="eqResults">
                    {Object.keys(results.eq).map(key => {
                        const eq = results.eq[key];
                        const percentage = (eq.score / 4) * 100; // Max score is 4 now
                        return (
                            <div className="eq-bar" key={key}>
                                <div className="eq-bar-title">{eqLabels[key]}: {eq.score}/4 ({eq.level})</div>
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
                    {Object.keys(results.holland).sort((a, b) => results.holland[b] - results.holland[a]).map(key => (
                        <div className="holland-item" key={key}>
                            <div className="holland-letter">{key}</div>
                            <div className="holland-score">{results.holland[key]}</div>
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