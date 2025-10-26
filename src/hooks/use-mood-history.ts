'use client';

import { useState, useEffect, useCallback } from 'react';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { useFirebase } from '@/firebase';

export interface MoodEntry {
  id?: string;
  emotion: string;
  timestamp: any; // Can be Date or Firestore Timestamp
}

export function useMoodHistory() {
  const { firestore, user } = useFirebase();
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!user || !firestore) {
      setIsLoaded(true);
      return;
    };

    const historyCollection = collection(firestore, 'users', user.uid, 'emotion_analyses');
    const q = query(historyCollection, orderBy('analysisTimestamp', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const history: MoodEntry[] = snapshot.docs.map(doc => ({
        id: doc.id,
        emotion: doc.data().dominantEmotion,
        timestamp: doc.data().analysisTimestamp?.toDate() || new Date(),
      }));
      setMoodHistory(history);
      setIsLoaded(true);
    }, (error) => {
      console.error("Error fetching mood history:", error);
      setIsLoaded(true);
    });

    return () => unsubscribe();
  }, [user, firestore]);

  const addMoodEntry = useCallback(async (emotion: string) => {
    if (!emotion || !user || !firestore) return;
    
    // This is now handled by the `getEmotionFromImage` action
    // which directly saves the full analysis.
    // This function can be deprecated or repurposed if needed.
    console.log("addMoodEntry is now implicitly handled by saving EmotionAnalysis documents.");

  }, [user, firestore]);

  return { moodHistory, addMoodEntry, isLoaded };
}
