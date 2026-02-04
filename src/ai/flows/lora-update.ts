'use server';

/**
 * @fileOverview Flow for updating the LoRA of a character.
 *
 * - updateLoRA - A function that handles the LoRA update process.
 * - LoRAUpdateInput - The input type for the updateLoRA function.
 * - LoRAUpdateOutput - The return type for the updateLoRA function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LoRAUpdateInputSchema = z.object({
  characterName: z.string().describe('The name of the character to update.'),
  interactions: z.array(z.string()).describe('An array of interaction strings to train the LoRA on.'),
});
export type LoRAUpdateInput = z.infer<typeof LoRAUpdateInputSchema>;

const LoRAUpdateOutputSchema = z.object({
  success: z.boolean().describe('Whether the LoRA update was successful.'),
  message: z.string().describe('A message indicating the status of the LoRA update.'),
});
export type LoRAUpdateOutput = z.infer<typeof LoRAUpdateOutputSchema>;

export async function updateLoRA(input: LoRAUpdateInput): Promise<LoRAUpdateOutput> {
  return loraUpdateFlow(input);
}

const loraUpdatePrompt = ai.definePrompt({
  name: 'loraUpdatePrompt',
  input: {schema: LoRAUpdateInputSchema},
  output: {schema: LoRAUpdateOutputSchema},
  prompt: `You are an AI model responsible for updating the LoRA (Low-Rank Adaptation) of a character based on recent interactions.

  Character Name: {{{characterName}}}

  Interactions:
  {{#each interactions}}
  - {{{this}}}
  {{/each}}

  Based on these interactions, update the LoRA to improve the character's responses in future conversations. Return a success status and a message indicating the outcome of the update.
  Ensure the output is a valid JSON object matching the LoRAUpdateOutputSchema.`,
});

const loraUpdateFlow = ai.defineFlow(
  {
    name: 'loraUpdateFlow',
    inputSchema: LoRAUpdateInputSchema,
    outputSchema: LoRAUpdateOutputSchema,
  },
  async input => {
    // Simulate LoRA update process here.
    // In a real implementation, this would involve training the LoRA with the provided interactions.
    // For this example, we'll just return a success message.

    try {
      // Call the prompt to get the output based on the input and the prompt instructions.
      const {output} = await loraUpdatePrompt(input);

      // Return the output.
      return output!;

    } catch (error: any) {
      console.error('LoRA update failed:', error);
      return {
        success: false,
        message: `LoRA update failed: ${error.message || 'Unknown error'}`,
      };
    }
  }
);
