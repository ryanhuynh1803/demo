import type { TestData } from '@/types/careerTest.ts';
import { mbtiQuestions } from './mbtiQuestions.ts';
import { eqQuestions } from './eqQuestions.ts';
import { hollandQuestions } from './hollandQuestions.ts';
import { valuesData } from './valuesData.ts';

export const testData: TestData = {
    mbti: mbtiQuestions,
    eq: eqQuestions,
    holland: hollandQuestions,
    values: valuesData
};