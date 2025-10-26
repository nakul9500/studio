'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import Link from 'next/link';
import { Loader2, ClipboardCheck, AlertTriangle, AlertCircle } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useUser } from '@/firebase';

import { performScreening } from '@/app/dashboard/screening/actions';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ClipboardCheck className="mr-2 h-4 w-4" />}
      {pending ? 'Analyzing...' : 'Analyze My Feelings'}
    </Button>
  );
}

const formSchema = z.object({
  emotionData: z.string().min(50, 'Please describe your feelings in at least 50 characters to get an accurate analysis.'),
});

const initialState = {
  error: null,
  result: null,
};

export function DepressionScreener() {
  const { user } = useUser();
  const [state, formAction] = useActionState(performScreening, initialState);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      emotionData: '',
    },
  });

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Well-being Screener</CardTitle>
          <CardDescription>
            Take a moment to write about how you've been feeling lately. This tool will provide a private, AI-powered analysis to help you understand your emotional state.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Alert variant="destructive" className="mb-6">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Important Disclaimer</AlertTitle>
            <AlertDescription>
              This is not a diagnostic tool. It is for informational purposes only. Please consult a healthcare professional for a medical diagnosis.
            </AlertDescription>
          </Alert>
          <Form {...form}>
            <form action={formAction} className="space-y-6">
              <input type="hidden" name="userId" value={user?.uid} />
              <FormField
                control={form.control}
                name="emotionData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Describe your feelings over the past week or two.</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., I've been feeling tired all the time and not interested in things I used to enjoy..."
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <SubmitButton />
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Analysis Results</CardTitle>
          <CardDescription>
            Your results will appear here after you submit your thoughts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {state.error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}
          {state.result ? (
            <div className="space-y-4">
              {state.result.depressiveTendenciesDetected ? (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Potential Concerns Detected</AlertTitle>
                  <AlertDescription>
                    The analysis suggests you may be experiencing some depressive tendencies. It is strongly recommended to speak with a qualified professional.
                  </AlertDescription>
                </Alert>
              ) : (
                <Alert>
                  <ClipboardCheck className="h-4 w-4" />
                  <AlertTitle>No Immediate Concerns Detected</AlertTitle>
                  <AlertDescription>
                    Based on your writing, no significant depressive tendencies were detected. Continue to monitor your well-being.
                  </AlertDescription>
                </Alert>
              )}
              <div className="prose prose-sm dark:prose-invert max-w-none rounded-md border p-4">
                <h3 className="font-semibold">Suggested Resources & Next Steps</h3>
                <p>{state.result.suggestedResources}</p>
                 <Button asChild size="sm" className="mt-4">
                  <Link href="/dashboard/resources">View All Resources</Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center text-muted-foreground py-10">
              <p>Your screening analysis will appear here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
