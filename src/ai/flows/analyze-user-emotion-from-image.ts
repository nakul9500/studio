'use server';
/**
 * @fileOverview Analyzes user emotion from an uploaded image.
 *
 * - analyzeUserEmotionFromImage - Analyzes the emotion in an image.
 * - AnalyzeUserEmotionFromImageInput - The input type for analyzeUserEmotionFromImage.
 * - AnalyzeUserEmotionFromImageOutput - The output type for analyzeUserEmotionFromImage.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUserEmotionFromImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of the user, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type AnalyzeUserEmotionFromImageInput = z.infer<
  typeof AnalyzeUserEmotionFromImageInputSchema
>;

const AnalyzeUserEmotionFromImageOutputSchema = z.object({
  emotion: z
    .string()
    .describe('The primary emotion detected in the image.'),
  moodOverview: z
    .string()
    .describe(
      'A general overview of the users mood based on the detected emotion.'
    ),
});
export type AnalyzeUserEmotionFromImageOutput = z.infer<
  typeof AnalyzeUserEmotionFromImageOutputSchema
>;

export async function analyzeUserEmotionFromImage(
  input: AnalyzeUserEmotionFromImageInput
): Promise<AnalyzeUserEmotionFromImageOutput> {
  return analyzeUserEmotionFromImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeUserEmotionFromImagePrompt',
  input: {schema: AnalyzeUserEmotionFromImageInputSchema},
  output: {schema: AnalyzeUserEmotionFromImageOutputSchema},
  prompt: `Analyze the emotion of the person in the following image.

Photo: {{media url=photoDataUri}}

Provide a general overview of their mood based on the detected emotion.`,
});

const analyzeUserEmotionFromImageFlow = ai.defineFlow(
  {
    name: 'analyzeUserEmotionFromImageFlow',
    inputSchema: AnalyzeUserEmotionFromImageInputSchema,
    outputSchema: AnalyzeUserEmotionFromImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
