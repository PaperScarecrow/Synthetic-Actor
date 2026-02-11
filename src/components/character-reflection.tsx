'use client';

import { useState } from 'react';
import type { Character } from '@/lib/characters';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';

import { characterReflection } from '@/ai/flows/character-reflection';
import type { CharacterReflectionOutput } from '@/ai/flows/character-reflection';

interface CharacterReflectionProps {
  character: Character;
}

export function CharacterReflection({ character }: CharacterReflectionProps) {
  const { toast } = useToast();
  const [suggestion, setSuggestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<CharacterReflectionOutput | null>(null);

  const handleReflection = async () => {
    if (!suggestion) {
      toast({ variant: 'destructive', title: 'Missing input', description: 'Please enter a post suggestion to analyze.' });
      return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const postHistoryContent = character.postHistory.map(p => p.content);
      const characterProfile = `Name: ${character.name}, Age: ${character.age}, Core Interests: ${character.coreInterests.join(', ')}, Likes: ${character.likes.join(', ')}, Dislikes: ${character.dislikes.join(', ')}, System Prompt: ${character.systemPrompt}`;
      
      const reflectionResult = await characterReflection({
        characterProfile,
        postHistory: postHistoryContent,
        userSuggestion: suggestion,
      });
      setResult(reflectionResult);
    } catch (e: any) {
      toast({ variant: 'destructive', title: 'Error', description: `Failed to analyze suggestion. ${e.message}` });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="border-accent/50">
      <CardHeader>
        <CardTitle className="font-headline text-xl">In-Character Reflection</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Let {character.name} analyze a post suggestion to see how well it fits their voice and get an improved version.
        </p>
        <Textarea
          placeholder={`Enter a post suggestion for ${character.name}...`}
          value={suggestion}
          onChange={(e) => setSuggestion(e.target.value)}
          className="min-h-[100px]"
          disabled={isLoading}
        />
        <Button onClick={handleReflection} disabled={isLoading}>
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
          Analyze Suggestion
        </Button>
        {result && (
          <Card className="mt-4 bg-muted/50">
            <CardContent className="pt-6 space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Alignment Score: {((result.alignmentScore || 0) * 100).toFixed(0)}%</h4>
                <Progress value={(result.alignmentScore || 0) * 100} className="w-[60%]" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Reasoning</h4>
                <p className="text-sm italic text-muted-foreground p-3 bg-background rounded-md">{result.reasoning}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Alternative Suggestion</h4>
                <div className="flex items-center justify-between gap-4 p-3 rounded-md bg-background shadow-sm">
                    <p className="text-sm flex-1">{result.alternativeSuggestion}</p>
                    <Button variant="outline" size="sm" onClick={() => setSuggestion(result.alternativeSuggestion)}>Use Alternative</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
