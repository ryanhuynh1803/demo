import type { Question } from '@/types/careerTest';

export const calculateResults = (answers: { [key: string]: any }, testFlow: Question[]) => {
    const mbtiScores: { [key: string]: number } = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    const eqResults: { [key: string]: any } = {};
    const hollandResults: { [key: string]: number } = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    let valuesResult: any[] = [];

    testFlow.forEach(q => {
        const answer = answers[q.id];
        if (answer === undefined) return;

        switch(q.section) {
            case 'mbti':
                if (mbtiScores.hasOwnProperty(answer)) {
                    mbtiScores[answer as keyof typeof mbtiScores]++;
                }
                break;
            case 'eq':
                if (q.group) {
                    if (!eqResults[q.group]) eqResults[q.group] = { score: 0, count: 0 };
                    eqResults[q.group].score += answer;
                    eqResults[q.group].count++;
                }
                break;
            case 'holland':
                if (q.group && hollandResults.hasOwnProperty(q.group)) {
                    hollandResults[q.group as keyof typeof hollandResults] += answer;
                }
                break;
            case 'values':
                if (Array.isArray(answer)) {
                    valuesResult = q.options
                        .filter(opt => answer.includes(opt.value))
                        .map(opt => ({ id: opt.value, text: opt.description || opt.text }));
                }
                break;
        }
    });

    const mbtiCode = 
        (mbtiScores.E > mbtiScores.I ? 'E' : 'I') + 
        (mbtiScores.S > mbtiScores.N ? 'S' : 'N') + 
        (mbtiScores.T > mbtiScores.F ? 'T' : 'F') +
        (mbtiScores.J > mbtiScores.P ? 'J' : 'P');

    Object.keys(eqResults).forEach(key => {
        const maxScore = eqResults[key].count * 2;
        eqResults[key].maxScore = maxScore;
        const percentage = maxScore > 0 ? eqResults[key].score / maxScore : 0;
        if (percentage >= 0.75) {
            eqResults[key].level = 'Tốt';
        } else if (percentage >= 0.5) {
            eqResults[key].level = 'Có tiềm năng';
        } else {
            eqResults[key].level = 'Cần trau dồi';
        }
    });

    return { 
        mbti: { code: mbtiCode, scores: mbtiScores }, 
        eq: eqResults, 
        holland: hollandResults, 
        values: valuesResult 
    };
};