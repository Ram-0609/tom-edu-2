
'use client';

import { customerSupportChatbot } from '@/ai/flows/customer-support-chatbot';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { MessageCircle, Send, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState, useTransition } from 'react';
import { db } from '@/lib/firebase';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp, doc, getDoc, setDoc, Timestamp } from 'firebase/firestore';
import { v4 as uuidv4 } from 'uuid';

type Message = {
  id?: string;
  role: 'user' | 'model';
  content: string;
  createdAt?: Timestamp;
};

type Conversation = {
  id: string;
  name?: string;
  email?: string;
  createdAt: any;
};

const getOrSetConversationId = () => {
  if (typeof window === 'undefined') return null;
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
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const viewportRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isNewConversation, setIsNewConversation] = useState(false);

  useEffect(() => {
    if (open && !conversationId) {
      setConversationId(getOrSetConversationId());
    }
  }, [open, conversationId]);

  useEffect(() => {
    if (!open || !conversationId) return;

    const conversationRef = doc(db, 'conversations', conversationId);
    const unsubConv = onSnapshot(conversationRef, (docSnap) => {
      if (docSnap.exists()) {
        const convData = { id: docSnap.id, ...docSnap.data() } as Conversation;
        setConversation(convData);
        setName(convData.name || '');
        setEmail(convData.email || '');
        setIsNewConversation(false);
      } else {
        setConversation(null);
        setIsNewConversation(true);
        setMessages([]); // Clear messages for new conversation
      }
    });

    const q = query(collection(db, 'conversations', conversationId, 'messages'), orderBy('createdAt', 'asc'));
    const unsubMessages = onSnapshot(q, (querySnapshot) => {
      const msgs: Message[] = [];
      querySnapshot.forEach((doc) => {
        msgs.push({ id: doc.id, ...doc.data() } as Message);
      });
      setMessages(msgs);
    }, (error) => {
        console.error("Error fetching messages:", error);
    });

    return () => {
      unsubConv();
      unsubMessages();
    };
  }, [open, conversationId]);

  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTop = viewportRef.current.scrollHeight;
    }
  }, [messages, isPending]);

  const addMessageToFirestore = async (message: Omit<Message, 'id' | 'createdAt'>) => {
    if (!conversationId) {
      console.error("Cannot add message, conversationId is not set.");
      return;
    }
    try {
      await addDoc(collection(db, 'conversations', conversationId, 'messages'), {
        ...message,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("Failed to write message to Firebase:", error);
    }
  };

  const handleStartConversation = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !input || !conversationId) return;

    const currentInput = input;
    setInput('');

    startTransition(async () => {
      try {
        const conversationRef = doc(db, 'conversations', conversationId);
        const newConversationData = { name, email, createdAt: serverTimestamp() };
        await setDoc(conversationRef, newConversationData);
        
        setIsNewConversation(false);

        await addMessageToFirestore({ role: 'user', content: currentInput });
        
        const result = await customerSupportChatbot({
          name,
          email,
          message: currentInput,
          conversationHistory: [], 
        });

        if (result.response) {
          await addMessageToFirestore({ role: 'model', content: result.response });
        }
      } catch (error) {
          console.error("Error starting conversation:", error);
      }
    });
  };
  
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const messageContent = input.trim();
    if (!messageContent || !conversationId || isPending) return;

    const userMessage: Message = { role: 'user', content: messageContent };
    
    // Note: The listener will add the message to the state.
    // We can do an optimistic update here if needed, but the listener is usually fast enough.
    // setMessages(prev => [...prev, userMessage]); 
    
    setInput('');

    startTransition(async () => {
        try {
            await addMessageToFirestore(userMessage);

            // Let the listener update the state, but we need the current history for the AI
            const currentChatHistory = [...messages, userMessage].map(m => ({
                role: m.role,
                content: m.content
            }));
            
            const result = await customerSupportChatbot({
                name: conversation?.name || name,
                email: conversation?.email || email,
                message: messageContent,
                conversationHistory: currentChatHistory,
            });

            if (result.response) {
                await addMessageToFirestore({ role: 'model', content: result.response });
            }
        } catch(error) {
            console.error("Error in chat submission:", error);
        }
    });
  };
  
  const ChatConversation = () => (
    <>
      <CardContent className="flex-grow overflow-hidden p-4">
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
              <div className="flex items-center justify-start">
                <div className="flex space-x-1 p-2 rounded-lg bg-muted">
                    <span className="h-2 w-2 rounded-full bg-foreground/50 animate-pulse"></span>
                    <span style={{ animationDelay: '0.1s', animationDuration: '1s' }} className="h-2 w-2 rounded-full bg-foreground/50 animate-pulse"></span>
                    <span style={{ animationDelay: '0.2s', animationDuration: '1s' }} className="h-2 w-2 rounded-full bg-foreground/50 animate-pulse"></span>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            disabled={isPending}
            autoFocus
          />
          <Button type="submit" size="icon" disabled={isPending || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardFooter>
    </>
  );

  const StartConversationForm = () => (
    <form onSubmit={handleStartConversation} className="p-6 pt-0 h-full flex flex-col justify-center">
      <div className="space-y-4">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <Label htmlFor="message">Message</Label>
          <Input id="message" value={input} onChange={(e) => setInput(e.target.value)} required placeholder="How can we help?" />
        </div>
        <Button type="submit" className="w-full" disabled={isPending || !name || !email || !input}>Start Chat</Button>
      </div>
    </form>
  );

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
      <CardHeader className="flex flex-row items-center justify-between p-4 border-b">
        <CardTitle className="font-headline text-lg">Customer Support</CardTitle>
        <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      {isNewConversation ? <StartConversationForm /> : <ChatConversation />}
    </Card>
  );
}
