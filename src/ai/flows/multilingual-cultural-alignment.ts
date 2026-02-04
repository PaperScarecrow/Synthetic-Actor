// This is a server-side code.
'use server';

/**
 * @fileOverview Implements the MultilingualCulturalAlignment flow for AI characters.
 *
 * - multilingualCulturalAlignment - Ensures AI characters are multilingual and culturally aligned.
 * - MultilingualCulturalAlignmentInput - Input type for the multilingualCulturalAlignment function.
 * - MultilingualCulturalAlignmentOutput - Output type for the multilingualCulturalAlignment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MultilingualCulturalAlignmentInputSchema = z.object({
  text: z.string().describe('The text to be translated and culturally aligned.'),
  targetLanguage: z.string().describe('The target language for translation.'),
  targetCulture: z.string().describe('The target culture for alignment.'),
});
export type MultilingualCulturalAlignmentInput = z.infer<typeof MultilingualCulturalAlignmentInputSchema>;

const MultilingualCulturalAlignmentOutputSchema = z.object({
  translatedText: z.string().describe('The translated and culturally aligned text.'),
});
export type MultilingualCulturalAlignmentOutput = z.infer<typeof MultilingualCulturalAlignmentOutputSchema>;

export async function multilingualCulturalAlignment(
  input: MultilingualCulturalAlignmentInput
): Promise<MultilingualCulturalAlignmentOutput> {
  return multilingualCulturalAlignmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'multilingualCulturalAlignmentPrompt',
  input: {schema: MultilingualCulturalAlignmentInputSchema},
  output: {schema: MultilingualCulturalAlignmentOutputSchema},
  prompt: `You are a multilingual and multicultural AI, skilled in translating and adapting text to different languages and cultures.

  Translate the following text into {{targetLanguage}} and adapt it to be appropriate for {{targetCulture}}.
  Ensure that the translation is accurate, culturally sensitive, and avoids any potential misinterpretations or insensitive content.

  Original text: {{{text}}}`,
});

const multilingualCulturalAlignmentFlow = ai.defineFlow(
  {
    name: 'multilingualCulturalAlignmentFlow',
    inputSchema: MultilingualCulturalAlignmentInputSchema,
    outputSchema: MultilingualCulturalAlignmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
