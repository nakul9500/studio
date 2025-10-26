'use client';

import { useRef, useState, useEffect } from 'react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import Image from 'next/image';
import { Camera, Upload, Smile, Music, Loader2, AlertCircle } from 'lucide-react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { getEmotionFromImage, getMusicSuggestion } from '@/app/dashboard/emotion-check/actions';
import { useUser } from '@/firebase';

function SubmitButton({ children, ...props }: React.ComponentProps<typeof Button>) {
  const { pending } = useFormStatus();
  return (
    <Button {...props} disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : props.children}
      {pending ? 'Analyzing...' : children}
    </Button>
  );
}

function MusicSubmitButton({ children, ...props }: React.ComponentProps<typeof Button>) {
  const { pending } = useFormStatus();
  return (
    <Button {...props} disabled={pending} variant="secondary">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : props.children}
      {pending ? 'Getting Suggestion...' : children}
    </Button>
  );
}

const initialState = {
  error: null,
  analysis: null,
  musicSuggestion: null,
};

export function EmotionChecker() {
  const { user } = useUser();
  const [state, formAction] = useActionState(getEmotionFromImage, initialState);
  const [musicState, musicFormAction] = useActionState(getMusicSuggestion, state);
  
  const { toast } = useToast();

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('camera');
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  const takePicture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setImagePreview(dataUrl);
        stopCamera();
      }
    }
  };
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const reset = () => {
    setImagePreview(null);
    if(activeTab === 'camera') {
       const getCameraPermission = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasCameraPermission(true);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
        }
      };
      getCameraPermission();
    }
  };

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({video: true});
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this app.',
        });
      }
    };

    if (activeTab === 'camera') {
      getCameraPermission();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Analysis Error',
        description: state.error,
      });
    }
    if (musicState.error) {
      toast({
        variant: 'destructive',
        title: 'Music Suggestion Error',
        description: musicState.error,
      });
    }
  }, [state.error, musicState.error, toast]);


  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardContent className="p-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 rounded-b-none rounded-t-lg">
              <TabsTrigger value="camera"><Camera className="mr-2 h-4 w-4" />Live Camera</TabsTrigger>
              <TabsTrigger value="upload"><Upload className="mr-2 h-4 w-4" />Upload Photo</TabsTrigger>
            </TabsList>
            <div className="p-6">
            <TabsContent value="camera">
                {!imagePreview ? (
                  <div className="space-y-4">
                    <div className="w-full aspect-video bg-secondary rounded-md overflow-hidden flex items-center justify-center">
                       <video ref={videoRef} className="w-full aspect-video rounded-md" autoPlay muted playsInline />
                    </div>
                     {hasCameraPermission === false && (
                        <Alert variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>Camera Access Required</AlertTitle>
                            <AlertDescription>
                            Please allow camera access in your browser settings to use this feature.
                            </AlertDescription>
                        </Alert>
                    )}
                    <Button onClick={takePicture} className="w-full" disabled={!hasCameraPermission}>
                      <Camera className="mr-2 h-4 w-4" /> Take Picture
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Image src={imagePreview} alt="Captured preview" width={640} height={480} className="rounded-md aspect-video object-cover" />
                    <form action={formAction}>
                      <input type="hidden" name="photoDataUri" value={imagePreview} />
                      {user && <input type="hidden" name="userId" value={user.uid} />}
                      <div className="flex gap-2">
                        <Button onClick={reset} variant="outline" className="w-full">Retake</Button>
                        <SubmitButton className="w-full" disabled={!user}><Smile className="mr-2 h-4 w-4" />Analyze</SubmitButton>
                      </div>
                    </form>
                  </div>
                )}
                <canvas ref={canvasRef} className="hidden"></canvas>
            </TabsContent>
            <TabsContent value="upload">
               {!imagePreview ? (
                  <div className="flex items-center justify-center w-full">
                      <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-secondary hover:bg-muted">
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                              <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                              <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                              <p className="text-xs text-muted-foreground">PNG, JPG, or JPEG</p>
                          </div>
                          <input id="dropzone-file" type="file" className="hidden" accept="image/png, image/jpeg" onChange={handleFileChange} />
                      </label>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Image src={imagePreview} alt="Uploaded preview" width={640} height={480} className="rounded-md aspect-video object-cover" />
                    <form action={formAction}>
                      <input type="hidden" name="photoDataUri" value={imagePreview} />
                      {user && <input type="hidden" name="userId" value={user.uid} />}
                      <div className="flex gap-2">
                        <Button onClick={() => setImagePreview(null)} variant="outline" className="w-full">Choose another</Button>
                        <SubmitButton className="w-full" disabled={!user}><Smile className="mr-2 h-4 w-4" />Analyze</SubmitButton>
                      </div>
                    </form>
                  </div>
                )}
            </TabsContent>
            </div>
          </Tabs>
        </CardContent>
      </Card>
      
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Smile className="text-primary" /> Emotion Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            {state.analysis ? (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground">Detected Emotion</h3>
                  <p className="text-2xl font-bold text-primary capitalize">{state.analysis.emotion}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground">Mood Overview</h3>
                  <p className="text-foreground/80">{state.analysis.moodOverview}</p>
                </div>
                <form action={musicFormAction}>
                  <input type="hidden" name="emotion" value={state.analysis.emotion} />
                   {user && <input type="hidden" name="userId" value={user.uid} />}
                   {state.analysis.analysisId && <input type="hidden" name="analysisId" value={state.analysis.analysisId} />}
                  <MusicSubmitButton className="w-full" disabled={!user}><Music className="mr-2 h-4 w-4" />Get Music Suggestion</MusicSubmitButton>
                </form>
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-10">
                <p>Your analysis results will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
        
        {musicState.musicSuggestion && (
           <Card className="bg-gradient-to-br from-primary/20 to-accent/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Music className="text-primary" /> Music Suggestion</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80">{musicState.musicSuggestion.musicSuggestion}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
