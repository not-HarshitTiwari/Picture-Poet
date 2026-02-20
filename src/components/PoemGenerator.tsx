
"use client";

import React, { useState, useRef } from 'react';
import { generatePoemFromImage, type GeneratePoemFromImageOutput } from '@/ai/flows/generate-poem-from-image-flow';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Upload, Camera, RefreshCw, Share2, Download, Eraser, PenLine, Leaf, Quote } from 'lucide-react';
import Image from 'next/image';

export default function PoemGenerator() {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratePoemFromImageOutput | null>(null);
  const [refinedPoem, setRefinedPoem] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setRefinedPoem("");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const output = await generatePoemFromImage({
        imageDataUri: image,
      });
      setResult(output);
      setRefinedPoem(output.poem);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Nature sometimes keeps its secrets. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setResult(null);
    setRefinedPoem("");
    setIsEditing(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleShare = () => {
    toast({
      title: "Shared",
      description: "Your poetic vision has been shared with the world.",
    });
  };

  const handleSave = () => {
    toast({
      title: "Saved",
      description: "This moment and its poem are now preserved.",
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 space-y-12">
      <div className="flex flex-col items-center justify-center text-center space-y-4 mb-8">
        <div className="bg-primary/20 p-3 rounded-full mb-2">
          <Leaf className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-headline font-semibold text-accent tracking-tight">
          Picture Poet
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl italic">
          "Every image carries a hidden verse. Let nature speak through your photos."
        </p>
      </div>

      {!image ? (
        <Card className="border-dashed border-2 bg-secondary/10 hover:bg-secondary/20 transition-all cursor-pointer group" onClick={() => fileInputRef.current?.click()}>
          <CardContent className="flex flex-col items-center justify-center py-20 space-y-6">
            <div className="bg-background w-20 h-20 rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
              <Camera className="w-10 h-10 text-primary" />
            </div>
            <div className="text-center space-y-2">
              <p className="text-xl font-medium text-accent">Upload a Photo</p>
              <p className="text-muted-foreground">Drag and drop or click to find your inspiration</p>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              accept="image/*" 
              className="hidden" 
            />
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="space-y-6">
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-white/50 bg-secondary/30">
              <Image 
                src={image} 
                alt="Upload preview" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="flex gap-4">
              <Button 
                variant="outline" 
                className="flex-1 bg-background"
                onClick={handleReset}
              >
                <Eraser className="mr-2 h-4 w-4" /> Start Over
              </Button>
              {!result && (
                <Button 
                  className="flex-1 bg-accent hover:bg-accent/90 text-white" 
                  onClick={handleGenerate}
                  disabled={loading}
                >
                  {loading ? (
                    <><RefreshCw className="mr-2 h-4 w-4 animate-spin" /> Awakening Verse...</>
                  ) : (
                    <><Leaf className="mr-2 h-4 w-4" /> Generate Poem</>
                  )}
                </Button>
              )}
            </div>
          </div>

          <div className="min-h-[400px]">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center space-y-6 bg-secondary/5 rounded-2xl border-2 border-primary/20 p-12 text-center animate-pulse">
                <Quote className="w-12 h-12 text-primary/40" />
                <div className="space-y-2">
                  <div className="h-4 w-48 bg-primary/10 rounded-full mx-auto" />
                  <div className="h-4 w-32 bg-primary/10 rounded-full mx-auto" />
                  <div className="h-4 w-40 bg-primary/10 rounded-full mx-auto" />
                </div>
                <p className="text-primary italic">Gathering impressions from the landscape...</p>
              </div>
            ) : result ? (
              <Card className="h-full border-none bg-card/80 backdrop-blur shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                  <Quote className="w-24 h-24 text-accent" />
                </div>
                <CardContent className="p-8 md:p-12 space-y-8 relative z-10">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-primary mb-4">
                      <Leaf className="w-4 h-4" />
                      <span className="text-xs uppercase tracking-widest font-bold">{result.mood}</span>
                    </div>
                    
                    {isEditing ? (
                      <div className="space-y-4">
                        <Textarea 
                          value={refinedPoem} 
                          onChange={(e) => setRefinedPoem(e.target.value)}
                          className="min-h-[300px] text-lg leading-relaxed bg-background/50 font-body italic"
                        />
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" onClick={() => { setIsEditing(false); setRefinedPoem(result.poem); }}>Cancel</Button>
                          <Button className="bg-primary text-white" onClick={() => setIsEditing(false)}>Save Changes</Button>
                        </div>
                      </div>
                    ) : (
                      <div className="animate-in fade-in slide-in-from-right-4 duration-1000">
                        <p className="text-xl md:text-2xl leading-relaxed italic whitespace-pre-wrap font-body text-foreground">
                          {refinedPoem}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4">
                    {result.keywords.map((kw, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-primary/10 text-primary border-none text-xs uppercase px-3 py-1">
                        {kw}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-primary/10">
                    <Button variant="ghost" className="flex-1 text-accent hover:text-accent hover:bg-accent/5" onClick={() => setIsEditing(true)}>
                      <PenLine className="mr-2 h-4 w-4" /> Refine
                    </Button>
                    <Button variant="ghost" className="flex-1 text-accent hover:text-accent hover:bg-accent/5" onClick={handleSave}>
                      <Download className="mr-2 h-4 w-4" /> Save
                    </Button>
                    <Button variant="ghost" className="flex-1 text-accent hover:text-accent hover:bg-accent/5" onClick={handleShare}>
                      <Share2 className="mr-2 h-4 w-4" /> Share
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center text-muted-foreground border-2 border-dashed border-primary/20 rounded-2xl bg-secondary/5">
                <Leaf className="w-12 h-12 mb-4 opacity-20" />
                <p>The canvas is ready for your image.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
