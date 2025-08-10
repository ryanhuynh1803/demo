import type { Question } from '@/types/careerTest';

export const calculateResults = (answers: { [key: string]: any }, testFlow: Question[]) => {
    // ================== KHỞI TẠO BIẾN LƯU KẾT QUẢ ==================
    const mbtiScores = {
        EI: { a: 0, b: 0 }, // E: a, I: b
        SN: { a: 0, b: 0 }, // S: a, N: b
        TF: { a: 0, b: 0 }, // T: a, F: b
        JP: { a: 0, b: 0 }, // J: a, P: b
    };
    const eqScores = {
        selfAwareness: 0,
        selfRegulation: 0,
        motivation: 0,
        empathy: 0,
        socialSkills: 0,
    };
    const cognitiveScores = {
        logic: 0,
        language: 0,
        spatial: 0,
    };
    const hollandScores: { [key: string]: number } = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

    // ================== LẶP QUA CÁC CÂU HỎI ĐỂ TÍNH ĐIỂM THÔ ==================
    testFlow.forEach(q => {
        const answer = answers[q.id];
        if (answer === undefined) return;

        switch (q.section) {
            case 'mbti':
                if (q.group in mbtiScores && (answer === 'a' || answer === 'b')) {
                    mbtiScores[q.group as keyof typeof mbtiScores][answer]++;
                }
                break;
            case 'eq':
                if (q.group in eqScores && q.scoring && answer in q.scoring) {
                    eqScores[q.group as keyof typeof eqScores] += q.scoring[answer];
                }
                break;
            case 'cognitive':
                if (q.group in cognitiveScores && answer === q.correctAnswer) {
                    let points = 0;
                    if (q.difficulty === 'easy') points = 1;
                    else if (q.difficulty === 'medium') points = 2;
                    else if (q.difficulty === 'hard') points = 3;
                    cognitiveScores[q.group as keyof typeof cognitiveScores] += points;
                }
                break;
            case 'holland':
                if (q.group in hollandScores && typeof answer === 'number') {
                    hollandScores[q.group] += answer;
                }
                break;
        }
    });

    // ================== XỬ LÝ VÀ PHÂN TÍCH KẾT QUẢ MBTI ==================
    const getClarity = (diff: number) => {
        if (diff >= 8) return "Rất Rõ Ràng";
        if (diff >= 4) return "Rõ Ràng";
        return "Không Rõ Ràng / Linh hoạt";
    };

    const mbtiResult = {
        EI: {
            E: mbtiScores.EI.a, I: mbtiScores.EI.b,
            percentage: Math.round((mbtiScores.EI.a / 10) * 100),
            clarity: getClarity(Math.abs(mbtiScores.EI.a - mbtiScores.EI.b)),
            dominant: mbtiScores.EI.a > mbtiScores.EI.b ? 'E' : 'I'
        },
        SN: {
            S: mbtiScores.SN.a, N: mbtiScores.SN.b,
            percentage: Math.round((mbtiScores.SN.a / 10) * 100),
            clarity: getClarity(Math.abs(mbtiScores.SN.a - mbtiScores.SN.b)),
            dominant: mbtiScores.SN.a > mbtiScores.SN.b ? 'S' : 'N'
        },
        TF: {
            T: mbtiScores.TF.a, F: mbtiScores.TF.b,
            percentage: Math.round((mbtiScores.TF.a / 10) * 100),
            clarity: getClarity(Math.abs(mbtiScores.TF.a - mbtiScores.TF.b)),
            dominant: mbtiScores.TF.a > mbtiScores.TF.b ? 'T' : 'F'
        },
        JP: {
            J: mbtiScores.JP.a, P: mbtiScores.JP.b,
            percentage: Math.round((mbtiScores.JP.a / 10) * 100),
            clarity: getClarity(Math.abs(mbtiScores.JP.a - mbtiScores.JP.b)),
            dominant: mbtiScores.JP.a > mbtiScores.JP.b ? 'J' : 'P'
        },
    };
    const mbtiCode = mbtiResult.EI.dominant + mbtiResult.SN.dominant + mbtiResult.TF.dominant + mbtiResult.JP.dominant;

    // ================== XỬ LÝ VÀ PHÂN TÍCH KẾT QUẢ EQ ==================
    const getEqLevel = (score: number) => {
        if (score >= 5) return "Tốt";
        if (score >= 3) return "Có tiềm năng";
        return "Cần trau dồi";
    };
    const eqResult = {
        selfAwareness: { score: eqScores.selfAwareness, level: getEqLevel(eqScores.selfAwareness) },
        selfRegulation: { score: eqScores.selfRegulation, level: getEqLevel(eqScores.selfRegulation) },
        motivation: { score: eqScores.motivation, level: getEqLevel(eqScores.motivation) },
        empathy: { score: eqScores.empathy, level: getEqLevel(eqScores.empathy) },
        socialSkills: { score: eqScores.socialSkills, level: getEqLevel(eqScores.socialSkills) },
    };

    // ================== TRẢ VỀ KẾT QUẢ CUỐI CÙNG ==================
    return {
        mbti: { code: mbtiCode, details: mbtiResult },
        eq: eqResult,
        cognitive: cognitiveScores,
        holland: hollandScores,
    };
};