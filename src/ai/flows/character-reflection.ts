'use server';

/**
 * @fileOverview A flow for an AI character to reflect on a user's post suggestion.
 *
 * - characterReflection - A function that analyzes a post suggestion for brand consistency.
 * - CharacterReflectionInput - The input type for the characterReflection function.
 * - CharacterReflectionOutput - The return type for the characterReflection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CharacterReflectionInputSchema = z.object({
  characterProfile: z.string().describe("A summary of the character's personality, interests, and tone."),
  postHistory: z.array(z.string()).describe("A list of the character's recent posts to establish a baseline voice."),
  userSuggestion: z.string().describe('The post content suggestion from the user to be analyzed.'),
});
export type CharacterReflectionInput = z.infer<typeof CharacterReflectionInputSchema>;

const CharacterReflectionOutputSchema = z.object({
  alignmentScore: z.number().min(0).max(1).describe("A score from 0.0 to 1.0 indicating how well the suggestion aligns with the character's voice. 1.0 is a perfect match."),
  reasoning: z.string().describe("A brief explanation for the alignment score, highlighting what works and what doesn't."),
  alternativeSuggestion: z.string().describe("An alternative, improved version of the post that is more in-character."),
});
export type CharacterReflectionOutput = z.infer<typeof CharacterReflectionOutputSchema>;

export async function characterReflection(input: CharacterReflectionInput): Promise<CharacterReflectionOutput> {
  return characterReflectionFlow(input);
}

const characterReflectionPrompt = ai.definePrompt({
  name: 'characterReflectionPrompt',
  input: {schema: CharacterReflectionInputSchema},
  output: {schema: CharacterReflectionOutputSchema},
  prompt: `You are a brand consistency expert for an AI character. Your task is to "red-team" a user's post suggestion to ensure it aligns perfectly with the character's established voice and personality.

Character Profile:
{{{characterProfile}}}

Recent Post History (for voice analysis):
{{#each postHistory}}
- "{{{this}}}"
{{/each}}

User's Post Suggestion to Analyze:
"{{{userSuggestion}}}"

Analyze the user's suggestion based on the character's profile and post history.
1.  **Score Alignment:** Provide an 'alignmentScore' from 0.0 to 1.0. A score of 1.0 means it's a perfect match, while 0.0 means it's completely out of character.
2.  **Provide Reasoning:** Explain your score. What aspects of the suggestion fit the character? What parts feel off?
3.  **Propose an Alternative:** Rewrite the user's suggestion to be more in-character, capturing the core idea but delivering it in the character's unique voice.

Your entire output must be a valid JSON object matching the schema.`,
});

const characterReflectionFlow = ai.defineFlow(
  {
    name: 'characterReflectionFlow',
    inputSchema: CharacterReflectionInputSchema,
    outputSchema: CharacterReflectionOutputSchema,
  },
  async input => {
    const {output} = await characterReflectionPrompt(input);
    return output!;
  }
);
