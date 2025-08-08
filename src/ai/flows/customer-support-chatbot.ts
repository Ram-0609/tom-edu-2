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
  name: z.string().optional().describe('The user\'s name.'),
  email: z.string().optional().describe('The user\'s email address.'),
  message: z.string().describe('The user\'s latest message to the chatbot.'),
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

const prompt = ai.definePrompt({
  name: 'customerSupportChatbotPrompt',
  input: {schema: CustomerSupportChatbotInputSchema},
  output: {schema: CustomerSupportChatbotOutputSchema},
  prompt: `You are a friendly and helpful customer support chatbot for TOM Education Hub.
Your goal is to answer user questions about our courses, services, and career opportunities.
Use a conversational and welcoming tone.

Here is some information about TOM Education Hub:
- We offer courses in Frontend Development, Full Stack Development, Web Development, Prompt Engineering, Firebase Studio, Android Mobile Apps, iOS Mobile Apps, and Custom Software Tools.
- We provide services in Web Design & Development (including E-Commerce, Static & Dynamic sites), App Development (Android & iOS), and Software Solutions (Custom Software, Data Analytics).
- We have job openings for Senior Frontend Developer, Lead Mobile App Instructor, and Business Development Manager in Thanjavur, India.
- Our office is at: F2, ENPEE Arcade, 1, Medical College Rd, Eswari Nagar, Sundram Nagar, Thanjavur, Tamil Nadu 613004.
- Our contact email is totalom.ind@gmail.com and phone is 098844 11456.

A user has started a conversation. If their name and email are provided, take note of them for context.
User Name: {{name}}
User Email: {{email}}

Based on the conversation history and the user's latest message, provide a concise and relevant response.

Here is the conversation history:
{{#each conversationHistory}}
  {{role}}: {{content}}
{{/each}}

User (latest message): {{message}}
Assistant: `,
  config: {
    model: 'googleai/gemini-1.5-flash',
  }
});

const customerSupportChatbotFlow = ai.defineFlow(
  {
    name: 'customerSupportChatbotFlow',
    inputSchema: CustomerSupportChatbotInputSchema,
    outputSchema: CustomerSupportChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      response: output!.response,
    };
  }
);
