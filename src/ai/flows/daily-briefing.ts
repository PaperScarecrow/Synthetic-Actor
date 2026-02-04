'use server';

/**
 * @fileOverview A flow for generating a daily social media briefing for an AI character.
 *
 * - generateDailyBriefing - A function that creates a summary of social media activity and suggests replies.
 * - DailyBriefingInputSchema - The input schema for the generateDailyBriefing function.
 * - DailyBriefingInput - The input type for the generateDailyBriefing function.
 * - DailyBriefingOutputSchema - The output schema for the generateDailyBriefing function.
 * - DailyBriefingOutput - The return type for the generateDailyBriefing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const DailyBriefingInputSchema = z.object({
  characterName: z.string().describe('The name of the AI character.'),
  characterProfile: z.string().describe("A summary of the character's personality, interests, and tone."),
});
export type DailyBriefingInput = z.infer<typeof DailyBriefingInputSchema>;

const InterestingPostSchema = z.object({
    postContent: z.string().describe("The content of an interesting social media post from the character's feed."),
    suggestedReply: z.string().describe("A suggested reply for the character, written in their voice."),
});

export const DailyBriefingOutputSchema = z.object({
  summary: z.string().describe("A brief summary of the most important topics and trends on the character's social media feed for the day."),
  interestingPosts: z.array(InterestingPostSchema).describe('A list of interesting posts and suggested replies.'),
});
export type DailyBriefingOutput = z.infer<typeof DailyBriefingOutputSchema>;


export async function generateDailyBriefing(input: DailyBriefingInput): Promise<DailyBriefingOutput> {
  return dailyBriefingFlow(input);
}

const dailyBriefingPrompt = ai.definePrompt({
  name: 'dailyBriefingPrompt',
  input: {schema: DailyBriefingInputSchema},
  output: {schema: DailyBriefingOutputSchema},
  prompt: `You are a social media assistant for an AI character named {{characterName}}.
Your task is to analyze their social media feed and provide a daily briefing.

Character Profile:
{{{characterProfile}}}

Based on this profile, review the following simulated social media posts from their feed. Identify the most important trends and conversations. Then, select a few interesting posts and draft replies that align with the character's personality and interests.

Simulated Social Media Feed:
- "TechCrunch: New AI model 'Prometheus-V' announced, promises human-like reasoning. Could change everything."
- "FashionWeekly: The '90s are back! Everything you need to know about the latest retro trend."
- "GamerHub: The finals for the 'CyberStike' world championship are happening tonight! Who are you rooting for?"
- "ArtToday: Museum of Modern Art opens a new exhibit on minimalist sculptures. A must-see for design lovers."
- "CinephileCorner: Just saw the new Blade Runner prequel. A visual masterpiece, but the plot was a bit thin. What did you all think?"
- "EcoWarriors: A new study shows a significant decline in bee populations. Here's what you can do to help. #SaveTheBees"

Your output should be a JSON object containing:
1.  'summary': A short paragraph summarizing the key themes from the feed.
2.  'interestingPosts': An array of objects, each with 'postContent' and a 'suggestedReply'. Select 2-3 posts that the character would likely engage with.`,
});


const dailyBriefingFlow = ai.defineFlow(
  {
    name: 'dailyBriefingFlow',
    inputSchema: DailyBriefingInputSchema,
    outputSchema: DailyBriefingOutputSchema,
  },
  async input => {
    const {output} = await dailyBriefingPrompt(input);
    return output!;
  }
);
