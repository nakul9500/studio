'use server';

/**
 * @fileOverview A flow for suggesting soothing music based on detected emotion.
 *
 * - suggestSoothingMusic - A function that suggests music based on emotion.
 * - SuggestSoothingMusicInput - The input type for the suggestSoothingMusic function.
 * - SuggestSoothingMusicOutput - The return type for the suggestSoothingMusic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSoothingMusicInputSchema = z.object({
  emotion: z
    .string()
    .describe('The detected emotion of the user (e.g., happy, sad, angry).'),
});
export type SuggestSoothingMusicInput = z.infer<typeof SuggestSoothingMusicInputSchema>;

const SuggestSoothingMusicOutputSchema = z.object({
  musicSuggestion: z
    .string()
    .describe('A suggestion for a piece of music to soothe the user.'),
});
export type SuggestSoothingMusicOutput = z.infer<typeof SuggestSoothingMusicOutputSchema>;

export async function suggestSoothingMusic(input: SuggestSoothingMusicInput): Promise<SuggestSoothingMusicOutput> {
  return suggestSoothingMusicFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSoothingMusicPrompt',
  input: {schema: SuggestSoothingMusicInputSchema},
  output: {schema: SuggestSoothingMusicOutputSchema},
  prompt: `Based on the user's detected emotion, suggest a piece of music that could help soothe them.

Emotion: {{{emotion}}}

Suggestion:`,
});

const suggestSoothingMusicFlow = ai.defineFlow(
  {
    name: 'suggestSoothingMusicFlow',
    inputSchema: SuggestSoothingMusicInputSchema,
    outputSchema: SuggestSoothingMusicOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
