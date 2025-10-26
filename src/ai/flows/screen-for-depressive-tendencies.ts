'use server';
/**
 * @fileOverview An AI agent that screens for depressive tendencies based on emotion data.
 *
 * - screenForDepressiveTendencies - A function that handles the depression screening process.
 * - ScreenForDepressiveTendenciesInput - The input type for the screenForDepressiveTendencies function.
 * - ScreenForDepressiveTendenciesOutput - The return type for the screenForDepressiveTendencies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScreenForDepressiveTendenciesInputSchema = z.object({
  emotionData: z
    .string()
    .describe(
      'A string containing the emotion data captured from the user, must be greater than 10 characters.'
    )
    .min(10),
});
export type ScreenForDepressiveTendenciesInput = z.infer<typeof ScreenForDepressiveTendenciesInputSchema>;

const ScreenForDepressiveTendenciesOutputSchema = z.object({
  depressiveTendenciesDetected: z
    .boolean()
    .describe('Whether or not depressive tendencies are detected.'),
  suggestedResources: z
    .string()
    .describe('Suggested mental health resources for the user.'),
});
export type ScreenForDepressiveTendenciesOutput = z.infer<typeof ScreenForDepressiveTendenciesOutputSchema>;

export async function screenForDepressiveTendencies(
  input: ScreenForDepressiveTendenciesInput
): Promise<ScreenForDepressiveTendenciesOutput> {
  return screenForDepressiveTendenciesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'screenForDepressiveTendenciesPrompt',
  input: {schema: ScreenForDepressiveTendenciesInputSchema},
  output: {schema: ScreenForDepressiveTendenciesOutputSchema},
  prompt: `You are a mental health expert. Analyze the emotion data provided by the user to screen for depressive tendencies and return actionable mental health insights. If there is indication that the user is facing depression based on the emotion data, set depressiveTendenciesDetected to true and suggest mental health resources.

Emotion Data: {{{emotionData}}}`,
});

const screenForDepressiveTendenciesFlow = ai.defineFlow(
  {
    name: 'screenForDepressiveTendenciesFlow',
    inputSchema: ScreenForDepressiveTendenciesInputSchema,
    outputSchema: ScreenForDepressiveTendenciesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
