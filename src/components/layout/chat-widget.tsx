'use client';

import { customerSupportChatbot } from '@/ai/flows/customer-support-chatbot';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { MessageCircle, Send, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState, useTransition } from 'react';

type Message = {
  role: 'user' | 'model';
  content: string;
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTop = viewportRef.current.scrollHeight;
    }
  }, [messages, isPending]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input) return;
    const userMessage: Message = { role: 'user', content: input };
    const newMessages: Message[] = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');

    startTransition(async () => {
      const chatHistory = newMessages.slice(0, -1).map(m => ({
        role: m.role,
        content: m.content
      }));

      const result = await customerSupportChatbot({
        message: input,
        conversationHistory: chatHistory,
      });

      if (result.response) {
        setMessages((prev) => [...prev, { role: 'model', content: result.response }]);
      }
    });
  };

  if (!open) {
    return (
      <Button
        className="fixed bottom-4 right-4 rounded-full w-16 h-16 shadow-lg z-50"
        onClick={() => setOpen(true)}
        aria-label="Open chat"
      >
        <MessageCircle className="w-8 h-8" />
      </Button>
    );
  }

  return (
    <Card className="fixed bottom-4 right-4 w-80 h-[28rem] flex flex-col shadow-lg z-50">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-headline">Customer Support</CardTitle>
        <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="flex-grow overflow-hidden">
        <ScrollArea className="h-full pr-4" viewportRef={viewportRef}>
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  'flex w-max max-w-[75%] flex-col gap-2 rounded-lg px-3 py-2 text-sm',
                  message.role === 'user'
                    ? 'ml-auto bg-primary text-primary-foreground'
                    : 'bg-muted'
                )}
              >
                {message.content}
              </div>
            ))}
             {isPending && (
              <div className="flex flex-col gap-2 rounded-lg px-3 py-2 text-sm bg-muted">
                <div className="flex items-center space-x-2">
                    <span className="h-2 w-2 rounded-full bg-foreground/50 animate-pulse"></span>
                    <span className="h-2 w-2 rounded-full bg-foreground/50 animate-pulse delay-75"></span>
                    <span className="h-2 w-2 rounded-full bg-foreground/50 animate-pulse delay-150"></span>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter>
        <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            disabled={isPending}
          />
          <Button type="submit" size="icon" disabled={isPending}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
