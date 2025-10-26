'use client';

import { useMemo } from 'react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useMoodHistory } from '@/hooks/use-mood-history';
import { Skeleton } from '@/components/ui/skeleton';

export function MoodHistory() {
  const { moodHistory, isLoaded } = useMoodHistory();

  const emotionFrequency = useMemo(() => {
    if (!moodHistory.length) return [];
    
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const recentHistory = moodHistory.filter(entry => new Date(entry.timestamp) > thirtyDaysAgo);

    const frequencyMap = recentHistory.reduce((acc, entry) => {
      const emotion = entry.emotion.charAt(0).toUpperCase() + entry.emotion.slice(1);
      acc[emotion] = (acc[emotion] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(frequencyMap)
      .map(([name, total]) => ({ name, total }))
      .sort((a, b) => b.total - a.total);
  }, [moodHistory]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mood Summary (Last 30 Days)</CardTitle>
        <CardDescription>
          Here is a summary of the emotions you've recorded recently.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoaded ? (
          emotionFrequency.length > 0 ? (
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={emotionFrequency}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="hsl(var(--foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="hsl(var(--foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}`}
                  allowDecimals={false}
                />
                <Tooltip
                  cursor={{ fill: 'hsl(var(--accent) / 0.2)' }}
                  contentStyle={{ 
                    background: 'hsl(var(--background))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: 'var(--radius)'
                  }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex flex-col items-center justify-center h-[350px] text-center">
              <p className="text-muted-foreground">No mood data recorded in the last 30 days.</p>
              <p className="text-sm text-muted-foreground">Use the Emotion Check tool to start tracking your mood.</p>
            </div>
          )
        ) : (
          <div className="h-[350px] w-full">
            <Skeleton className="h-full w-full" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
