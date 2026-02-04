'use server';

/**
 * @fileOverview Implements the character interaction flow for the Actor-Action app.
 *
 * - characterInteraction - A function that facilitates user interaction with an AI character.
 * - CharacterInteractionInput - The input type for the characterInteraction function.
 * - CharacterInteractionOutput - The return type for the characterInteraction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CharacterInteractionInputSchema = z.object({
  characterName: z.string().describe('The name of the AI character.'),
  userInput: z.string().describe('The user input to the AI character.'),
  characterSystemPrompt: z.string().optional().describe('The system prompt of the AI character.'),
  coreInterests: z.array(z.string()).optional().describe("The character's core interests, which should be given higher weight in responses."),
});
export type CharacterInteractionInput = z.infer<typeof CharacterInteractionInputSchema>;

const CharacterInteractionOutputSchema = z.object({
  response: z.string().describe("The AI character's response to the user input."),
});
export type CharacterInteractionOutput = z.infer<typeof CharacterInteractionOutputSchema>;

export async function characterInteraction(input: CharacterInteractionInput): Promise<CharacterInteractionOutput> {
  return characterInteractionFlow(input);
}

const characterInteractionPrompt = ai.definePrompt({
  name: 'characterInteractionPrompt',
  input: {schema: CharacterInteractionInputSchema},
  output: {schema: CharacterInteractionOutputSchema},
  prompt: `{{#if characterSystemPrompt}} {{characterSystemPrompt}} {{else}} You are {{characterName}}. Respond to the user as {{characterName}}. {{/if}}
{{#if coreInterests}}
Your core interests are: {{#each coreInterests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}. These are your prime passions and should heavily influence your response.
{{/if}}

User: {{{userInput}}}`,
});

const characterInteractionFlow = ai.defineFlow(
  {
    name: 'characterInteractionFlow',
    inputSchema: CharacterInteractionInputSchema,
    outputSchema: CharacterInteractionOutputSchema,
  },
  async input => {
    const {output} = await characterInteractionPrompt(input);
    return output!;
  }
);
