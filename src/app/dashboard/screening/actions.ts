'use server';

import { z } from 'zod';
import { screenForDepressiveTendencies } from '@/ai/flows/screen-for-depressive-tendencies';

const screeningSchema = z.object({
  emotionData: z.string().min(10, 'Please describe your feelings in at least 10 characters.'),
});

export async function performScreening(prevState: any, formData: FormData) {
  const validatedFields = screeningSchema.safeParse({
    emotionData: formData.get('emotionData'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.emotionData?.[0] || 'Invalid input.',
      result: null,
    };
  }

  try {
    const result = await screenForDepressiveTendencies(validatedFields.data);
    return { error: null, result };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to perform screening. Please try again.', result: null };
  }
}
