'use client';

import { useState, useEffect, useCallback } from 'react';

export interface MoodEntry {
  emotion: string;
  timestamp: string;
}

const STORAGE_KEY = 'mindful-mirror-mood-history';

export function useMoodHistory() {
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedHistory = window.localStorage.getItem(STORAGE_KEY);
      if (storedHistory) {
        setMoodHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error('Failed to load mood history from localStorage:', error);
    }
    setIsLoaded(true);
  }, []);

  const addMoodEntry = useCallback((emotion: string) => {
    if (!emotion) return;
    const newEntry: MoodEntry = {
      emotion,
      timestamp: new Date().toISOString(),
    };
    setMoodHistory((prevHistory) => {
      const updatedHistory = [newEntry, ...prevHistory];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
      } catch (error) {
        console.error('Failed to save mood history to localStorage:', error);
      }
      return updatedHistory;
    });
  }, []);

  return { moodHistory, addMoodEntry, isLoaded };
}
