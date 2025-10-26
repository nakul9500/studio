'use server';

import { z } from 'zod';
import { analyzeUserEmotionFromImage } from '@/ai/flows/analyze-user-emotion-from-image';
import { suggestSoothingMusic } from '@/ai/flows/suggest-soothing-music';

const imageSchema = z.object({
  photoDataUri: z.string().refine(
    (s) => s.startsWith('data:image/'),
    'Must be a valid data URI for an image.'
  ),
});

const emotionSchema = z.object({
  emotion: z.string().min(1, 'Emotion cannot be empty.'),
});

export async function getEmotionFromImage(prevState: any, formData: FormData) {
  const validatedFields = imageSchema.safeParse({
    photoDataUri: formData.get('photoDataUri'),
  });

  if (!validatedFields.success) {
    return {
      error: 'Invalid image data provided.',
      analysis: null,
      musicSuggestion: null,
    };
  }

  try {
    const analysis = await analyzeUserEmotionFromImage(validatedFields.data);
    return { error: null, analysis, musicSuggestion: null };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to analyze emotion. Please try again.', analysis: null, musicSuggestion: null };
  }
}

export async function getMusicSuggestion(prevState: any, formData: FormData) {
  const validatedFields = emotionSchema.safeParse({
    emotion: formData.get('emotion'),
  });

  if (!validatedFields.success) {
    return {
      ...prevState,
      error: 'Invalid emotion provided.',
      musicSuggestion: null,
    };
  }
  
  try {
    const musicSuggestion = await suggestSoothingMusic(validatedFields.data);
    return { ...prevState, error: null, musicSuggestion };
  } catch (error) {
    console.error(error);
    return { ...prevState, error: 'Failed to get music suggestion. Please try again.', musicSuggestion: null };
  }
}
