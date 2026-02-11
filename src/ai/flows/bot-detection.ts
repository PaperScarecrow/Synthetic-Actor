'use server';

/**
 * @fileOverview A flow for analyzing social media followers to detect bots.
 *
 * - detectFollowerBots - A function that analyzes a list of follower usernames.
 * - BotDetectionInput - The input type for the detectFollowerBots function.
 * - BotDetectionOutput - The return type for the detectFollowerBots function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BotDetectionInputSchema = z.object({
  followerUsernames: z.array(z.string()).describe('A list of social media usernames to analyze.'),
  characterProfile: z.string().describe("The profile of the character whose followers are being analyzed, for context."),
});
export type BotDetectionInput = z.infer<typeof BotDetectionInputSchema>;

const BotAnalysisSchema = z.object({
  username: z.string().describe('The username of the analyzed account.'),
  isBot: z.boolean().describe('Whether the account is likely a bot.'),
  confidence: z.number().min(0).max(1).describe('The confidence level of the bot detection (0 to 1).'),
  reasoning: z.string().describe('A brief explanation for the determination.'),
});

const BotDetectionOutputSchema = z.object({
  analysis: z.array(BotAnalysisSchema).describe('The analysis result for each follower.'),
});
export type BotDetectionOutput = z.infer<typeof BotDetectionOutputSchema>;

export async function detectFollowerBots(input: BotDetectionInput): Promise<BotDetectionOutput> {
  return botDetectionFlow(input);
}

const botDetectionPrompt = ai.definePrompt({
  name: 'botDetectionPrompt',
  input: {schema: BotDetectionInputSchema},
  output: {schema: BotDetectionOutputSchema},
  prompt: `You are a Social Network Analysis (SNA) expert specializing in detecting synthetic accounts and bots.
Your task is to analyze a list of follower usernames for an AI character and determine the likelihood of them being bots.

The character they are following is:
{{{characterProfile}}}

Analyze the following usernames:
{{#each followerUsernames}}
- {{{this}}}
{{/each}}

For each username, provide an analysis based on common bot-like characteristics. Since you don't have real-time access, simulate the analysis based on these typical indicators:
- **Username format:** Random characters or numbers (e.g., 'user12345678').
- **Profile emptiness:** Assumed lack of profile picture, bio, or posts.
- **Activity patterns:** Assumed high volume of generic retweets, spammy comments, or recent, rapid following of many accounts.
- **Follower/Following Ratio:** Assumed skewed ratios (e.g., following thousands, but has few followers).

Based on your simulated analysis of these factors, determine if each account is a bot, your confidence level, and a short reasoning. Return the results as a valid JSON object.`,
});

const botDetectionFlow = ai.defineFlow(
  {
    name: 'botDetectionFlow',
    inputSchema: BotDetectionInputSchema,
    outputSchema: BotDetectionOutputSchema,
  },
  async input => {
    const {output} = await botDetectionPrompt(input);
    return output!;
  }
);
