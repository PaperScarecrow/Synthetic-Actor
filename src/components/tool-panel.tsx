"use client";

import { useState } from "react";
import type { Character } from "@/lib/characters";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Wand2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

import { intelligentWebNavigation } from "@/ai/flows/intelligent-web-navigation";
import { createSocialMediaContent } from "@/ai/flows/social-media-content-creation";
import { multilingualCulturalAlignment } from "@/ai/flows/multilingual-cultural-alignment";
import { updateLoRA } from "@/ai/flows/lora-update";
import { detectFollowerBots } from "@/ai/flows/bot-detection";

import type { IntelligentWebNavigationOutput } from "@/ai/flows/intelligent-web-navigation";
import type { BotDetectionOutput } from "@/ai/flows/bot-detection";


interface ToolPanelProps {
  character: Character;
}

export function ToolPanel({ character }: ToolPanelProps) {
  const { toast } = useToast();

  // State for Web Navigation Tool
  const [webNavUrl, setWebNavUrl] = useState("");
  const [webNavPrompt, setWebNavPrompt] = useState("");
  const [webNavResult, setWebNavResult] = useState<IntelligentWebNavigationOutput | null>(null);
  const [isWebNavLoading, setIsWebNavLoading] = useState(false);

  // State for Social Media Tool
  const [socialPlatform, setSocialPlatform] = useState("Instagram");
  const [socialTopic, setSocialTopic] = useState("");
  const [socialTone, setSocialTone] = useState("");
  const [socialResult, setSocialResult] = useState<string[] | null>(null);
  const [isSocialLoading, setIsSocialLoading] = useState(false);
  
  // State for Multilingual Tool
  const [mlText, setMlText] = useState("");
  const [mlLang, setMlLang] = useState("Spanish");
  const [mlCulture, setMlCulture] = useState("Spain");
  const [mlResult, setMlResult] = useState<string | null>(null);
  const [isMlLoading, setIsMlLoading] = useState(false);
  
  // State for LoRA Update
  const [isLoraLoading, setIsLoraLoading] = useState(false);

  // State for Bot Detection Tool
  const [botUsernames, setBotUsernames] = useState("user123\nbot_account_88\ntechie22\nSarah_J\nrandom_follower_999");
  const [botDetectionResult, setBotDetectionResult] = useState<BotDetectionOutput | null>(null);
  const [isBotDetectionLoading, setIsBotDetectionLoading] = useState(false);


  const handleWebNav = async () => {
    if (!webNavUrl || !webNavPrompt) {
      toast({ variant: "destructive", title: "Missing fields", description: "Please provide both a URL and a prompt." });
      return;
    }
    setIsWebNavLoading(true);
    setWebNavResult(null);
    try {
      const result = await intelligentWebNavigation({ url: webNavUrl, prompt: webNavPrompt });
      setWebNavResult(result);
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Failed to navigate web." });
    } finally {
      setIsWebNavLoading(false);
    }
  };
  
  const handleSocialContent = async () => {
    if (!socialPlatform || !socialTopic || !socialTone) {
      toast({ variant: "destructive", title: "Missing fields", description: "Please fill all fields for social media content." });
      return;
    }
    setIsSocialLoading(true);
    setSocialResult(null);
    try {
      const result = await createSocialMediaContent({
        characterProfile: `Name: ${character.name}, Age: ${character.age}, Core Interests: ${character.coreInterests.join(', ')}, Likes: ${character.likes.join(', ')}, Dislikes: ${character.dislikes.join(', ')}`,
        socialMediaPlatform: socialPlatform,
        contentTopic: socialTopic,
        desiredTone: socialTone,
      });
      setSocialResult(result.contentOptions);
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Failed to create social content." });
    } finally {
      setIsSocialLoading(false);
    }
  };

  const handleMlAlignment = async () => {
    if (!mlText || !mlLang || !mlCulture) {
      toast({ variant: "destructive", title: "Missing fields", description: "Please fill all fields for translation." });
      return;
    }
    setIsMlLoading(true);
    setMlResult(null);
    try {
      const result = await multilingualCulturalAlignment({ text: mlText, targetLanguage: mlLang, targetCulture: mlCulture });
      setMlResult(result.translatedText);
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Failed to translate content." });
    } finally {
      setIsMlLoading(false);
    }
  };
  
  const handleLoraUpdate = async () => {
    setIsLoraLoading(true);
    try {
        // Using a placeholder for interactions for now
      const result = await updateLoRA({ characterName: character.name, interactions: ["User: Hi!", "Assistant: Hello there!"] });
      if (result.success) {
        toast({ title: "LoRA Update Successful", description: result.message });
      } else {
        toast({ variant: "destructive", title: "LoRA Update Failed", description: result.message });
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "An unexpected error occurred during LoRA update." });
    } finally {
      setIsLoraLoading(false);
    }
  }

  const handleBotDetection = async () => {
    if (!botUsernames) {
      toast({ variant: "destructive", title: "Missing fields", description: "Please provide a list of usernames." });
      return;
    }
    setIsBotDetectionLoading(true);
    setBotDetectionResult(null);
    try {
      const usernames = botUsernames.split('\n').filter(u => u.trim() !== '');
      const result = await detectFollowerBots({
        followerUsernames: usernames,
        characterProfile: `Name: ${character.name}, Core Interests: ${character.coreInterests.join(', ')}`,
      });
      setBotDetectionResult(result);
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Failed to run bot detection." });
    } finally {
      setIsBotDetectionLoading(false);
    }
  };

  return (
    <Card className="border-accent/50">
      <CardContent className="pt-6">
        <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger className="font-headline text-lg">Web Navigation</AccordionTrigger>
            <AccordionContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="web-url">URL</Label>
                <Input id="web-url" placeholder="https://example.com" value={webNavUrl} onChange={(e) => setWebNavUrl(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="web-prompt">Prompt</Label>
                <Textarea id="web-prompt" placeholder="Summarize the article for a tweet..." value={webNavPrompt} onChange={(e) => setWebNavPrompt(e.target.value)} />
              </div>
              <Button onClick={handleWebNav} disabled={isWebNavLoading}>
                {isWebNavLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Navigate & Draft
              </Button>
              {webNavResult && (
                <Card className="mt-4 bg-muted/50">
                  <CardContent className="pt-6 space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Drafted Content</h4>
                      <p className="text-sm whitespace-pre-wrap">{webNavResult.draftedContent}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Navigation History</h4>
                      <p className="text-sm text-muted-foreground">{webNavResult.navigationHistory.join(', ')}</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger className="font-headline text-lg">Social Media Content</AccordionTrigger>
            <AccordionContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="social-platform">Platform</Label>
                    <Input id="social-platform" value={socialPlatform} onChange={(e) => setSocialPlatform(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="social-topic">Topic</Label>
                    <Input id="social-topic" placeholder="Latest tech news" value={socialTopic} onChange={(e) => setSocialTopic(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="social-tone">Tone</Label>
                    <Input id="social-tone" placeholder="Witty and concise" value={socialTone} onChange={(e) => setSocialTone(e.target.value)} />
                </div>
              </div>
              <Button onClick={handleSocialContent} disabled={isSocialLoading}>
                 {isSocialLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Generate Post Options
              </Button>
               {socialResult && socialResult.length > 0 && (
                <div className="mt-4 space-y-4">
                  <h4 className="font-semibold">Generated Content Options</h4>
                  {socialResult.map((content, index) => (
                    <Card key={index} className="bg-muted/50">
                      <CardContent className="p-4 flex items-center justify-between">
                        <p className="text-sm whitespace-pre-wrap flex-1 mr-4">{content}</p>
                        <Button variant="outline" size="sm">Approve & Post</Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger className="font-headline text-lg">Multilingual Alignment</AccordionTrigger>
            <AccordionContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="ml-text">Text to Translate</Label>
                    <Textarea id="ml-text" placeholder="Enter text here..." value={mlText} onChange={(e) => setMlText(e.target.value)} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="ml-lang">Target Language</Label>
                        <Input id="ml-lang" value={mlLang} onChange={(e) => setMlLang(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="ml-culture">Target Culture</Label>
                        <Input id="ml-culture" value={mlCulture} onChange={(e) => setMlCulture(e.target.value)} />
                    </div>
                </div>
                <Button onClick={handleMlAlignment} disabled={isMlLoading}>
                    {isMlLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                    Translate & Align
                </Button>
                 {mlResult && (
                    <Card className="mt-4 bg-muted/50">
                    <CardContent className="pt-6 space-y-2">
                        <h4 className="font-semibold">Aligned Text</h4>
                        <p className="text-sm whitespace-pre-wrap">{mlResult}</p>
                    </CardContent>
                    </Card>
                )}
            </AccordionContent>
          </AccordionItem>
          
           <AccordionItem value="item-4">
            <AccordionTrigger className="font-headline text-lg">Character Model Update (LoRA)</AccordionTrigger>
            <AccordionContent className="space-y-4">
                <p className="text-sm text-muted-foreground">Update the character's underlying model by saving recent interactions. This helps the persona adapt and learn over time.</p>
                <Button onClick={handleLoraUpdate} disabled={isLoraLoading}>
                    {isLoraLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                    Check-in & Update Model
                </Button>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-5">
            <AccordionTrigger className="font-headline text-lg">Follower Bot Detection</AccordionTrigger>
            <AccordionContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Analyze a list of followers to identify potential bots or synthetic accounts. Provide one username per line.
              </p>
              <div className="space-y-2">
                <Label htmlFor="bot-usernames">Follower Usernames</Label>
                <Textarea
                  id="bot-usernames"
                  placeholder="user123\nreal_person_42\nspambot99"
                  value={botUsernames}
                  onChange={(e) => setBotUsernames(e.target.value)}
                  className="min-h-[120px]"
                />
              </div>
              <Button onClick={handleBotDetection} disabled={isBotDetectionLoading}>
                {isBotDetectionLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Analyze Followers
              </Button>
              {botDetectionResult && (
                <Card className="mt-4 bg-muted/50">
                  <CardContent className="pt-6 space-y-4">
                    <h4 className="font-semibold mb-2">Analysis Results</h4>
                    <div className="space-y-3">
                      {botDetectionResult.analysis.map((result, index) => (
                        <div key={index} className="p-3 border rounded-lg bg-background shadow-sm">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-semibold text-foreground">{result.username}</span>
                            <Badge variant={result.isBot ? "destructive" : "secondary"}>
                              {result.isBot ? "Likely Bot" : "Likely Human"} ({(result.confidence * 100).toFixed(0)}%)
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{result.reasoning}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
