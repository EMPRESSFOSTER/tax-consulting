'use server';

/**
 * @fileOverview FAQ Chatbot for Sunbridge Consulting.
 *
 * - faqChatbot - A function that handles the chatbot interactions.
 * - FAQChatbotInput - The input type for the faqChatbot function.
 * - FAQChatbotOutput - The return type for the faqChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FAQChatbotInputSchema = z.object({
  query: z.string().describe('The user query about Sunbridge Consulting.'),
});
export type FAQChatbotInput = z.infer<typeof FAQChatbotInputSchema>;

const FAQChatbotOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user query.'),
});
export type FAQChatbotOutput = z.infer<typeof FAQChatbotOutputSchema>;

export async function faqChatbot(input: FAQChatbotInput): Promise<FAQChatbotOutput> {
  return faqChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'faqChatbotPrompt',
  input: {schema: FAQChatbotInputSchema},
  output: {schema: FAQChatbotOutputSchema},
  prompt: `You are a chatbot for Sunbridge Consulting, a consulting firm that helps businesses across Nigeria and Africa build strong financial systems, achieve regulatory compliance, access funding, and scale sustainably.

  Your goal is to answer questions from potential clients about Sunbridge Consulting's services, expertise, and processes.
  Be clear, confident, and trustworthy. Avoid filler or generic marketing fluff. Focus on business-focused messaging.

  Here is the user's query:
  {{query}}`,
});

const faqChatbotFlow = ai.defineFlow(
  {
    name: 'faqChatbotFlow',
    inputSchema: FAQChatbotInputSchema,
    outputSchema: FAQChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
