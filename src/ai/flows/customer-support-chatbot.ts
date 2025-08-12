
'use server';

/**
 * @fileOverview An AI-powered customer support chatbot.
 *
 * - customerSupportChatbot - A function that handles the chatbot conversation.
 * - CustomerSupportChatbotInput - The input type for the customerSupportChatbot function.
 * - CustomerSupportChatbotOutput - The return type for the customerSupportChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MessageSchema = z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
});

const CustomerSupportChatbotInputSchema = z.object({
  name: z.string().optional().describe("The user's name."),
  email: z.string().optional().describe("The user's email address."),
  message: z.string().describe("The user's latest message to the chatbot."),
  conversationHistory: z.array(MessageSchema).optional().describe('The history of the conversation so far.'),
});
export type CustomerSupportChatbotInput = z.infer<typeof CustomerSupportChatbotInputSchema>;

const CustomerSupportChatbotOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user message.'),
});
export type CustomerSupportChatbotOutput = z.infer<typeof CustomerSupportChatbotOutputSchema>;

export async function customerSupportChatbot(input: CustomerSupportChatbotInput): Promise<CustomerSupportChatbotOutput> {
  return customerSupportChatbotFlow(input);
}

const customerSupportChatbotFlow = ai.defineFlow(
  {
    name: 'customerSupportChatbotFlow',
    inputSchema: CustomerSupportChatbotInputSchema,
    outputSchema: CustomerSupportChatbotOutputSchema,
  },
  async (input) => {
    const { output } = await ai.generate({
      prompt: `You are a friendly and helpful customer support agent for TOM Education Hub.
      Your goal is to answer user questions about courses, services, and general inquiries.
      Keep your responses concise and helpful.

      Here is the conversation history:
      ${input.conversationHistory?.map(m => `${m.role}: ${m.content}`).join('\n') || 'No history yet.'}

      User's new message:
      user: ${input.message}
      
      Your response:`,
      config: {
        maxOutputTokens: 250,
      }
    });

    if (!output) {
      return { response: "I'm sorry, I couldn't generate a response. Please try again." };
    }
    
    return {
      response: output,
    };
  }
);
