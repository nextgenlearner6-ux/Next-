'use server';
/**
 * @fileOverview Generates personalized study recommendations based on student test performance.
 *
 * - generateStudyRecommendations - A function that generates study recommendations.
 * - StudyRecommendationsInput - The input type for the generateStudyRecommendations function.
 * - StudyRecommendationsOutput - The return type for the generateStudyRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StudyRecommendationsInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  studentClass: z.string().describe('The class of the student (e.g., 7th).'),
  performanceData: z.array(
    z.object({
      testName: z.string().describe('The name of the test.'),
      subject: z.string().describe('The subject of the test (e.g., Math, Science).'),
      class: z.string().describe('The class the test was for.'),
      score: z.number().describe('The student\'s score on the test (e.g., 8/10).'),
      percentage: z.number().describe('The student\'s score as a percentage (e.g., 80%).'),
      date: z.string().describe('The date the test was taken.'),
    })
  ).describe('An array of the student\'s past test performance data.'),
});
export type StudyRecommendationsInput = z.infer<typeof StudyRecommendationsInputSchema>;

const StudyRecommendationsOutputSchema = z.object({
  recommendations: z.string().describe('Personalized study recommendations for the student.'),
});
export type StudyRecommendationsOutput = z.infer<typeof StudyRecommendationsOutputSchema>;

export async function generateStudyRecommendations(input: StudyRecommendationsInput): Promise<StudyRecommendationsOutput> {
  return studyRecommendationsFlow(input);
}

const studyRecommendationsPrompt = ai.definePrompt({
  name: 'studyRecommendationsPrompt',
  input: {schema: StudyRecommendationsInputSchema},
  output: {schema: StudyRecommendationsOutputSchema},
  prompt: `You are an AI study assistant. Your task is to analyze a student's test performance and provide personalized study recommendations.

  Student Name: {{{studentName}}}
  Student Class: {{{studentClass}}}

  Here is the student's performance data:
  {{#each performanceData}}
    - Test Name: {{{testName}}}, Subject: {{{subject}}}, Class: {{{class}}}, Score: {{{score}}}, Percentage: {{{percentage}}}, Date: {{{date}}}
  {{/each}}

  Based on this data, provide specific and actionable study recommendations for the student. Focus on areas where the student can improve. Suggest specific topics or concepts to review. Be encouraging and supportive.
  Make sure to specify what class the student is in, and only provide recommendations relevant to that class.
  `,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

const studyRecommendationsFlow = ai.defineFlow(
  {
    name: 'studyRecommendationsFlow',
    inputSchema: StudyRecommendationsInputSchema,
    outputSchema: StudyRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await studyRecommendationsPrompt(input);
    return output!;
  }
);
