"use client";

import { useState } from "react";
import type { Character } from "@/lib/characters";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Wand2 } from "lucide-react";

import { generateDailyBriefing } from "@/ai/flows/daily-briefing";
import type { DailyBriefingOutput } from "@/ai/flows/daily-briefing";

interface DailyBriefingPanelProps {
  character: Character;
}

export function DailyBriefingPanel({ character }: DailyBriefingPanelProps) {
  const { toast } = useToast();

  const [isBriefingLoading, setIsBriefingLoading] = useState(false);
  const [briefingResult, setBriefingResult] = useState<DailyBriefingOutput | null>(null);

  const handleDailyBriefing = async () => {
    setIsBriefingLoading(true);
    setBriefingResult(null);
    try {
      const result = await generateDailyBriefing({
        characterName: character.name,
        characterProfile: `Name: ${character.name}, Age: ${character.age}, Core Interests: ${character.coreInterests.join(', ')}, Likes: ${character.likes.join(', ')}, Dislikes: ${character.dislikes.join(', ')}, System Prompt: ${character.systemPrompt}`,
      });
      setBriefingResult(result);
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: `Failed to generate daily briefing. ${e.message}` });
    } finally {
      setIsBriefingLoading(false);
    }
  };

  return (
    <Card className="border-accent/50">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Daily Social Media Briefing</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Poll social media to get a summary of your character's landscape, including important topics and interesting posts they might want to reply to.
        </p>
        <Button onClick={handleDailyBriefing} disabled={isBriefingLoading}>
          {isBriefingLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
          Generate Briefing
        </Button>
        {briefingResult && (
          <Card className="mt-4 bg-muted/50">
            <CardContent className="pt-6 space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Daily Summary</h4>
                <p className="text-sm whitespace-pre-wrap">{briefingResult.summary}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Suggested Replies</h4>
                <div className="space-y-4">
                  {briefingResult.interestingPosts.map((post, index) => (
                    <div key={index} className="p-4 border rounded-lg bg-background shadow-sm">
                       <blockquote className="border-l-2 pl-4 italic text-muted-foreground">
                        {post.postContent}
                       </blockquote>
                       <div className="mt-4 space-y-3">
                         {(post.suggestedReplies || []).map((reply, replyIndex) => (
                            <div key={replyIndex} className="flex items-center justify-between gap-4 p-3 rounded-md bg-secondary/50">
                                <p className="text-sm flex-1">{reply}</p>
                                <Button variant="outline" size="sm">Use Reply</Button>
                            </div>
                         ))}
                       </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
