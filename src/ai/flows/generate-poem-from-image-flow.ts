'use server';
/**
 * @fileOverview A Genkit flow for generating unique poems from uploaded images.
 *
 * - generatePoemFromImage - A function that handles the poem generation process.
 * - GeneratePoemFromImageInput - The input type for the generatePoemFromImage function.
 * - GeneratePoemFromImageOutput - The return type for the generatePoemFromImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePoemFromImageInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  imageDescription: z
    .string()
    .optional()
    .describe(
      'An optional text description of the image to provide additional context.'
    ),
});
export type GeneratePoemFromImageInput = z.infer<
  typeof GeneratePoemFromImageInputSchema
>;

const GeneratePoemFromImageOutputSchema = z.object({
  poem: z.string().describe('The unique poem generated from the image.'),
  mood: z.string().describe('The primary mood or emotional tone identified in the image.'),
  keywords: z
    .array(z.string())
    .describe('A list of prominent entities, objects, or themes identified in the image.'),
});
export type GeneratePoemFromImageOutput = z.infer<
  typeof GeneratePoemFromImageOutputSchema
>;

export async function generatePoemFromImage(
  input: GeneratePoemFromImageInput
): Promise<GeneratePoemFromImageOutput> {
  return generatePoemFromImageFlow(input);
}

const generatePoemFromImagePrompt = ai.definePrompt({
  name: 'generatePoemFromImagePrompt',
  input: {schema: GeneratePoemFromImageInputSchema},
  output: {schema: GeneratePoemFromImageOutputSchema},
  prompt: `You are an acclaimed poet known for your ability to craft evocative and unique poems inspired by visual art.
Your task is to analyze the provided image, identify its content, mood, and key visual elements, and then compose an original poem.

In addition to the poem, you must identify the primary mood/emotional tone of the image and a list of prominent keywords (entities, objects, themes) present in the image.

Image description (if provided): {{{imageDescription}}}
Image: {{media url=imageDataUri}}

Generate the output in JSON format as described by the output schema.`,
});

const generatePoemFromImageFlow = ai.defineFlow(
  {
    name: 'generatePoemFromImageFlow',
    inputSchema: GeneratePoemFromImageInputSchema,
    outputSchema: GeneratePoemFromImageOutputSchema,
  },
  async input => {
    const {output} = await generatePoemFromImagePrompt(input);
    if (!output) {
      throw new Error('Failed to generate poem.');
    }
    return output;
  }
);
