"use client";

import type { Character } from "@/lib/characters";
import Image from "next/image";
import { useState } from "react";
import { Facebook, Instagram, Twitter, Send as TelegramIcon, Edit } from "lucide-react";
import { useCharacterContext } from "@/context/character-context";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChatInterface } from "./chat-interface";
import { CharacterReflection } from "./character-reflection";
import { ToolPanel } from "./tool-panel";
import { DailyBriefingPanel } from "./daily-briefing-panel";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { CharacterForm } from "./character-form";

interface CharacterProfileProps {
  character: Character;
}

export function CharacterProfile({ character }: CharacterProfileProps) {
  const { updateCharacter } = useCharacterContext();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleSystemPromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateCharacter({ ...character, systemPrompt: e.target.value });
  };

  const socialIcons = {
    twitter: <Twitter className="h-5 w-5" />,
    instagram: <Instagram className="h-5 w-5" />,
    facebook: <Facebook className="h-5 w-5" />,
    telegram: <TelegramIcon className="h-5 w-5" />,
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      {/* Left Column: Profile Info */}
      <div className="lg:col-span-1 space-y-8">
        <Card className="border-accent/50">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <div className="relative h-32 w-32 rounded-full overflow-hidden shadow-lg border-4 border-primary">
                <Image
                  src={character.image.imageUrl}
                  alt={`Profile of ${character.name}`}
                  fill
                  className="object-cover"
                  sizes="128px"
                  data-ai-hint={character.image.imageHint}
                />
              </div>
              <div className="flex items-center gap-2 mt-4">
                <h1 className="font-headline text-3xl font-bold">{character.name}</h1>
                <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                      <DialogTitle className="font-headline text-2xl">Edit {character.name}</DialogTitle>
                      <DialogDescription>
                        Update the details for this AI character.
                      </DialogDescription>
                    </DialogHeader>
                    <CharacterForm character={character} onFinished={() => setIsEditDialogOpen(false)} />
                  </DialogContent>
                </Dialog>
              </div>
              <p className="text-muted-foreground">Age {character.age}</p>
              
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {Object.entries(character.socials).map(([platform, url]) =>
                  url ? (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {socialIcons[platform as keyof typeof socialIcons]}
                    </a>
                  ) : null
                )}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-accent/50">
            <CardHeader>
                <CardTitle className="font-headline text-xl">Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <h3 className="font-semibold mb-2">Core Interests</h3>
                    <div className="flex flex-wrap gap-2">
                        {character.coreInterests.map(interest => <Badge key={interest} variant="default">{interest}</Badge>)}
                    </div>
                </div>
                <div>
                    <h3 className="font-semibold mb-2">Likes</h3>
                    <div className="flex flex-wrap gap-2">
                        {character.likes.map(like => <Badge key={like} variant="secondary">{like}</Badge>)}
                    </div>
                </div>
                 <div>
                    <h3 className="font-semibold mb-2">Dislikes</h3>
                    <div className="flex flex-wrap gap-2">
                        {character.dislikes.map(dislike => <Badge key={dislike} variant="outline">{dislike}</Badge>)}
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card className="border-accent/50">
          <CardHeader>
            <CardTitle className="font-headline text-xl">System Prompt</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={character.systemPrompt}
              onChange={handleSystemPromptChange}
              className="min-h-[150px] text-sm"
              aria-label="System Prompt"
            />
          </CardContent>
        </Card>
      </div>

      {/* Right Column: Tabs */}
      <div className="lg:col-span-2">
        <Tabs defaultValue="interaction" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="interaction">Interaction</TabsTrigger>
            <TabsTrigger value="briefing">Daily Briefing</TabsTrigger>
            <TabsTrigger value="tools">Tools</TabsTrigger>
            <TabsTrigger value="history">Post History</TabsTrigger>
          </TabsList>
          
          <TabsContent value="interaction" className="space-y-4">
            <ChatInterface character={character} />
            <CharacterReflection character={character} />
          </TabsContent>

          <TabsContent value="briefing">
            <DailyBriefingPanel character={character} />
          </TabsContent>

          <TabsContent value="tools">
            <ToolPanel character={character} />
          </TabsContent>

          <TabsContent value="history">
            <Card className="border-accent/50">
                <CardHeader>
                    <CardTitle className="font-headline text-xl">Recent Posts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {character.postHistory.length > 0 ? (
                        character.postHistory.map(post => (
                            <div key={post.id} className="p-4 border rounded-lg bg-secondary/50">
                                <div className="flex items-center gap-2 mb-2 text-sm text-muted-foreground">
                                    {socialIcons[post.platform]}
                                    <span className="capitalize">{post.platform}</span>
                                    <span>&bull;</span>
                                    <span>{new Date(post.timestamp).toLocaleDateString()}</span>
                                </div>
                                <p className="text-sm">{post.content}</p>
                            </div>
                        ))
                    ) : (
                        <p className="text-muted-foreground text-center py-8">No post history available.</p>
                    )}
                </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
