'use server';

/**
 * @fileOverview A flow for AI characters to automatically create content for social media platforms.
 *
 * - createSocialMediaContent - A function that handles the social media content creation process.
 * - CreateSocialMediaContentInput - The input type for the createSocialMediaContent function.
 * - CreateSocialMediaContentOutput - The return type for the createSocialMediaContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreateSocialMediaContentInputSchema = z.object({
  characterProfile: z
    .string()
    .describe('The profile of the AI character, including name, age, likes, dislikes, and core interests.'),
  socialMediaPlatform: z
    .string()
    .describe('The social media platform for which to create content (e.g., Instagram, Facebook, X, Telegram).'),
  contentTopic: z.string().describe('The topic of the content to be created.'),
  desiredTone: z.string().describe('The desired tone of the content (e.g., humorous, informative, serious).'),
});
export type CreateSocialMediaContentInput = z.infer<typeof CreateSocialMediaContentInputSchema>;

const CreateSocialMediaContentOutputSchema = z.object({
  contentOptions: z.array(z.string()).describe('A list of 3-5 generated social media content options.'),
});
export type CreateSocialMediaContentOutput = z.infer<typeof CreateSocialMediaContentOutputSchema>;

export async function createSocialMediaContent(
  input: CreateSocialMediaContentInput
): Promise<CreateSocialMediaContentOutput> {
  return createSocialMediaContentFlow(input);
}

const createSocialMediaContentPrompt = ai.definePrompt({
  name: 'createSocialMediaContentPrompt',
  input: {schema: CreateSocialMediaContentInputSchema},
  output: {schema: CreateSocialMediaContentOutputSchema},
  prompt: `You are an AI character managing a social media presence.

You will create a few (3 to 5) distinct content options for a social media post, based on your character profile, the content topic, and desired tone.

Character Profile: {{{characterProfile}}}
Social Media Platform: {{{socialMediaPlatform}}}
Content Topic: {{{contentTopic}}}
Desired Tone: {{{desiredTone}}}
`,
});

const createSocialMediaContentFlow = ai.defineFlow(
  {
    name: 'createSocialMediaContentFlow',
    inputSchema: CreateSocialMediaContentInputSchema,
    outputSchema: CreateSocialMediaContentOutputSchema,
  },
  async input => {
    const {output} = await createSocialMediaContentPrompt(input);
    return output!;
  }
);
