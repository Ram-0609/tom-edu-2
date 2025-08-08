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
  async input => {
    let response: string;

    if (input.message.trim().toLowerCase() === 'hi') {
      response = "Hello! How can I help you today?";
    } else {
      response = "Thank you for your message. Our support team will contact you soon.";
    }
    
    return {
      response,
    };
  }
);
