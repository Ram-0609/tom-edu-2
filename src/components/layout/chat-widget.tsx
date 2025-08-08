'use client';

import { customerSupportChatbot } from '@/ai/flows/customer-support-chatbot';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { MessageCircle, Send, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState, useTransition } from 'react';
import { db } from '@/lib/firebase';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp, doc, getDoc, setDoc } from 'firebase/firestore';
import { v4 as uuidv4 } from 'uuid';

type Message = {
  id?: string;
  role: 'user' | 'model';
  content: string;
  createdAt?: any;
};

const getOrSetConversationId = () => {
  let conversationId = localStorage.getItem('conversationId');
  if (!conversationId) {
    conversationId = uuidv4();
    localStorage.setItem('conversationId', conversationId);
  }
  return conversationId;
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const [conversationId, setConversationId] = useState<string | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      const convId = getOrSetConversationId();
      setConversationId(convId);
      
      const conversationRef = doc(db, 'conversations', convId);
      getDoc(conversationRef).then(docSnap => {
        if (!docSnap.exists()) {
          setDoc(conversationRef, { createdAt: serverTimestamp() });
        }
      });

      const q = query(collection(db, 'conversations', convId, 'messages'), orderBy('createdAt', 'asc'));
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const msgs: Message[] = [];
        querySnapshot.forEach((doc) => {
          msgs.push({ id: doc.id, ...doc.data() } as Message);
        });
        setMessages(msgs);
      });

      return () => unsubscribe();
    }
  }, [open]);

  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTop = viewportRef.current.scrollHeight;
    }
  }, [messages, isPending]);
  
  const addMessage = async (message: Message) => {
      if (!conversationId) return;
      await addDoc(collection(db, 'conversations', conversationId, 'messages'), {
        ...message,
        createdAt: serverTimestamp(),
      });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input || !conversationId) return;

    const userMessage: Message = { role: 'user', content: input };
    await addMessage(userMessage);
    setInput('');

    startTransition(async () => {
       const chatHistory = messages.map(m => ({
        role: m.role,
        content: m.content
      }));

      const result = await customerSupportChatbot({
        message: input,
        conversationHistory: chatHistory,
      });

      if (result.response) {
        const modelMessage: Message = { role: 'model', content: result.response };
        await addMessage(modelMessage);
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
                key={message.id || index}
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
            disabled={isPending || !conversationId}
          />
          <Button type="submit" size="icon" disabled={isPending || !conversationId}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
