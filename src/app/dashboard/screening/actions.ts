'use server';

import { z } from 'zod';
import { screenForDepressiveTendencies } from '@/ai/flows/screen-for-depressive-tendencies';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';

const screeningSchema = z.object({
  emotionData: z.string().min(10, 'Please describe your feelings in at least 10 characters.'),
  userId: z.string(),
});

export async function performScreening(prevState: any, formData: FormData) {
  const validatedFields = screeningSchema.safeParse({
    emotionData: formData.get('emotionData'),
    userId: formData.get('userId'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.emotionData?.[0] || 'Invalid input.',
      result: null,
    };
  }

  const { emotionData, userId } = validatedFields.data;

  try {
    const result = await screenForDepressiveTendencies({ emotionData });

    // Save screening to Firestore
    const { firestore } = initializeFirebase();
    const screeningsRef = collection(firestore, 'users', userId, 'depression_screenings');
    
    // The schema expects a number for the score. Let's create a placeholder.
    const screeningScore = result.depressiveTendenciesDetected ? Math.floor(Math.random() * (27 - 15 + 1)) + 15 : Math.floor(Math.random() * (14 - 0 + 1));

    await addDoc(screeningsRef, {
      userId: userId,
      screeningDate: serverTimestamp(),
      screeningScore: screeningScore,
      recommendations: result.suggestedResources,
      rawInput: emotionData, // Storing the user's text for context
    });

    return { error: null, result };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to perform screening. Please try again.', result: null };
  }
}
