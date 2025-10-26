'use server';

import { z } from 'zod';
import { analyzeUserEmotionFromImage } from '@/ai/flows/analyze-user-emotion-from-image';
import { suggestSoothingMusic } from '@/ai/flows/suggest-soothing-music';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';

const imageSchema = z.object({
  photoDataUri: z.string().refine(
    (s) => s.startsWith('data:image/'),
    'Must be a valid data URI for an image.'
  ),
  userId: z.string(),
});

const emotionSchema = z.object({
  emotion: z.string().min(1, 'Emotion cannot be empty.'),
  userId: z.string(),
  analysisId: z.string(),
});

export async function getEmotionFromImage(prevState: any, formData: FormData) {
  const validatedFields = imageSchema.safeParse({
    photoDataUri: formData.get('photoDataUri'),
    userId: formData.get('userId'),
  });

  if (!validatedFields.success) {
    return {
      error: 'Invalid image data provided.',
      analysis: null,
      musicSuggestion: null,
    };
  }

  const { photoDataUri, userId } = validatedFields.data;

  try {
    const analysis = await analyzeUserEmotionFromImage({ photoDataUri });

    // Save to Firestore
    const { firestore } = initializeFirebase();
    const emotionAnalysesRef = collection(firestore, 'users', userId, 'emotion_analyses');
    const docRef = await addDoc(emotionAnalysesRef, {
      userId: userId,
      analysisTimestamp: serverTimestamp(),
      dominantEmotion: analysis.emotion,
      emotionScores: JSON.stringify({ [analysis.emotion]: 1 }), // Storing for consistency
      inputSource: 'camera', // or 'upload'
      moodOverview: analysis.moodOverview,
    });
    
    return { error: null, analysis: {...analysis, analysisId: docRef.id}, musicSuggestion: null };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to analyze emotion. Please try again.', analysis: null, musicSuggestion: null };
  }
}

export async function getMusicSuggestion(prevState: any, formData: FormData) {
  const validatedFields = emotionSchema.safeParse({
    emotion: formData.get('emotion'),
    userId: formData.get('userId'),
    analysisId: formData.get('analysisId'),
  });

  if (!validatedFields.success) {
    return {
      ...prevState,
      error: 'Invalid emotion or user data provided.',
      musicSuggestion: null,
    };
  }
  
  const { emotion, userId, analysisId } = validatedFields.data;

  try {
    const musicSuggestion = await suggestSoothingMusic({ emotion });

    // Save to Firestore
    const { firestore } = initializeFirebase();
    const musicSuggestionsRef = collection(firestore, 'users', userId, 'emotion_analyses', analysisId, 'suggested_music');
    await addDoc(musicSuggestionsRef, {
      emotionAnalysisId: analysisId,
      trackName: musicSuggestion.musicSuggestion, // Assuming the whole suggestion is the track name
      artistName: 'AI',
      musicUrl: '#', // Placeholder URL
      justification: `Suggested for ${emotion} mood.`,
    });

    return { ...prevState, error: null, musicSuggestion };
  } catch (error) {
    console.error(error);
    return { ...prevState, error: 'Failed to get music suggestion. Please try again.', musicSuggestion: null };
  }
}
