import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, User, Bot, Trash2, Plus, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: 'user' | 'bot';
  text: string;
}

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: "Hello! I'm your Macro Mind AI. How can I assist you with your fitness and nutrition goals today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [usingFallback, setUsingFallback] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      // Try OpenAI first via backend proxy
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          messages: messages.concat({ role: 'user', text: userMessage }).map(m => ({
            role: m.role === 'bot' ? 'assistant' : 'user',
            content: m.text
          }))
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        const isQuotaError = response.status === 429 || errorData.error?.includes("quota");
        const isMissingKey = errorData.error?.includes("OPENAI_API_KEY");

        if (isQuotaError || isMissingKey) {
          console.warn("OpenAI failed, falling back to Gemini:", errorData.error);
          await callGemini(userMessage);
          return;
        }
        throw new Error(errorData.error || "Failed to get response");
      }

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'bot', text: data.text }]);
      setUsingFallback(false);
    } catch (error: any) {
      console.error("Chat error:", error);
      // Final fallback attempt if fetch itself failed
      try {
        await callGemini(userMessage);
      } catch (geminiError) {
        setMessages(prev => [...prev, { 
          role: 'bot', 
          text: "I'm having trouble connecting to my AI engines right now. Please check your internet connection or try again later."
        }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const callGemini = async (userMessage: string) => {
    setUsingFallback(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
      
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: "You are Macro Mind AI, a professional and highly knowledgeable nutrition and fitness coach. Your goal is to provide accurate, science-based advice on macros, meal planning, and exercise. Be concise, professional, and helpful. Format your responses with clear structure if needed.",
        },
        history: messages.map(m => ({
          role: m.role === 'bot' ? 'model' : 'user',
          parts: [{ text: m.text }]
        }))
      });

      const result = await chat.sendMessage({ message: userMessage });
      const text = result.text;
      
      setMessages(prev => [...prev, { role: 'bot', text }]);
    } catch (error) {
      console.error("Gemini fallback error:", error);
      throw error;
    }
  };

  const clearChat = () => {
    setMessages([{ role: 'bot', text: "Chat cleared. How else can I help you?" }]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-144px)] bg-background">
      {/* Chat Header */}
      <div className="px-6 py-4 flex justify-between items-center border-b border-surface-container-high bg-white">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <Sparkles size={18} fill="currentColor" />
          </div>
          <div>
            <h2 className="font-extrabold text-on-surface tracking-tight">Macro Mind AI</h2>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.15em]">
                {usingFallback ? 'Gemini Mode' : 'Online'}
              </span>
            </div>
          </div>
        </div>
        <button 
          onClick={clearChat}
          className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors"
          title="Clear Chat"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-grow overflow-y-auto px-6 py-6 space-y-6 no-scrollbar">
        {messages.map((msg, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === 'user' ? 'bg-deep-forest text-white' : 'bg-primary text-white'
            }`}>
              {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className={`max-w-[85%] p-4 rounded-2xl text-[15px] leading-relaxed tracking-tight ${
              msg.role === 'user' 
                ? 'bg-deep-forest text-white rounded-tr-none font-medium' 
                : 'bg-white shadow-sm border border-surface-container-high text-on-surface rounded-tl-none font-normal'
            }`}>
              <div className="prose prose-sm max-w-none dark:prose-invert prose-p:leading-relaxed prose-pre:bg-surface-container-high prose-pre:p-3 prose-pre:rounded-xl">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
              <Bot size={16} />
            </div>
            <div className="bg-white shadow-sm border border-surface-container-high p-4 rounded-2xl rounded-tl-none flex gap-1">
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-primary rounded-full" />
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-primary rounded-full" />
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-primary rounded-full" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="px-6 py-6 bg-white border-t border-surface-container-high">
        <div className="max-w-md mx-auto relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about calories, recipes, or workouts..."
            className="w-full bg-surface-container-low border border-surface-container-high rounded-2xl py-4 pl-5 pr-14 text-[15px] font-medium focus:outline-none focus:border-primary transition-all shadow-sm placeholder:text-on-surface-variant/50"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-2 p-2.5 bg-primary text-white rounded-xl disabled:opacity-50 shadow-md active:scale-95 transition-all"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-[10px] text-center text-on-surface-variant mt-3 font-medium">
          Macro Mind AI can make mistakes. Consider checking important info.
        </p>
      </div>
    </div>
  );
}
