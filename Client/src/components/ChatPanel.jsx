import React, { useEffect, useState, useRef } from 'react';
import { Send, Bot, User, Loader2, Plus, AlertCircle, RefreshCw, Sparkles, Trash2 } from 'lucide-react';
import { sendChatMessage } from '../services/api';
import ReactMarkdown from 'react-markdown';
import { toast } from 'react-hot-toast';

const ChatPanel = () => {
  const STORAGE_KEY = 'inventory_ai_chat_history';

  const [messages, setMessages] = useState(() => {
    const savedMessages = sessionStorage.getItem(STORAGE_KEY);
    return savedMessages ? JSON.parse(savedMessages) : [
      { 
        id: 1, 
        text: "Hello! I am your AI Inventory Assistant. I can help you analyze stock trends, predict shortages, and optimize your inventory. What's on your mind?", 
        sender: 'ai',
        timestamp: new Date().toISOString()
      }
    ];
  });
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = (behavior = "smooth") => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior
      });
    }
  };

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e, textToRetry = null) => {
    if (e) e.preventDefault();
    
    const messageText = textToRetry || input.trim();
    if (!messageText) return;

    if (!textToRetry) {
      const userMessage = { 
        id: Date.now(), 
        text: messageText, 
        sender: 'user',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, userMessage]);
      setInput('');
    } else {
      setMessages(prev => {
        const lastMsg = prev[prev.length - 1];
        if (lastMsg.sender === 'ai' && lastMsg.isError) {
          return prev.slice(0, -1);
        }
        return prev;
      });
    }
    
    setIsLoading(true);

    try {
      const response = await sendChatMessage(messageText);
      const aiMessage = { 
        id: Date.now() + 1, 
        text: response.data.data, 
        sender: 'ai',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chat error", error);
      const backendMessage = error.response?.data?.message;
      const errorMessage = { 
        id: Date.now() + 1, 
        text: backendMessage || "I'm having trouble connecting to the intelligence core. Please verify the system status.", 
        sender: 'ai',
        isError: true,
        originalText: messageText,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMessage]);
      toast.error(backendMessage || "Failed to get AI response");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    if (window.confirm("Start a new session? Current analysis will be cleared.")) {
      const initialMessage = [
        { 
          id: Date.now(), 
          text: "Hello! New session started. How can I assist you with your inventory today?", 
          sender: 'ai',
          timestamp: new Date().toISOString()
        }
      ];
      setMessages(initialMessage);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(initialMessage));
    }
  };

  return (
    <div className="flex flex-col h-[700px] xl:h-[calc(125vh-320px)] bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-xl shadow-brand-500/5">
      {/* Chat Header - Fixed */}
      <div className="px-6 py-4 border-b border-slate-100 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md flex items-center justify-between shrink-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-display font-bold text-slate-900 dark:text-zinc-100 leading-none">Invenio AI</h2>
            <div className="flex items-center gap-1.5 mt-1">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-zinc-500">System Online</span>
            </div>
          </div>
        </div>
        <button 
          onClick={handleNewChat}
          className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-all rounded-xl border border-transparent hover:border-rose-100 dark:hover:border-rose-500/20"
          title="Clear Chat"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      
      {/* Chat Messages - Scrollable */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-8 bg-slate-50/30 dark:bg-zinc-900/30 custom-scrollbar scroll-smooth"
      >
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
            <div className={`flex gap-3 max-w-[90%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm border ${
                msg.sender === 'user' 
                  ? 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 border-slate-200 dark:border-zinc-700' 
                  : msg.isError 
                    ? 'bg-rose-100 text-rose-600 border-rose-200' 
                    : 'bg-brand-600 text-white border-brand-500'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className={`rounded-2xl px-5 py-4 shadow-sm transition-all duration-300 ${
                msg.sender === 'user' 
                  ? 'bg-white dark:bg-zinc-800 text-slate-800 dark:text-zinc-100 border border-slate-200 dark:border-zinc-700 rounded-tr-none' 
                  : msg.isError 
                    ? 'bg-rose-50 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-500/20 text-rose-700 dark:text-rose-400 rounded-tl-none'
                    : 'bg-white dark:bg-zinc-800/80 border border-slate-100 dark:border-zinc-700/50 rounded-tl-none ring-1 ring-black/[0.02] dark:ring-white/[0.02]'
              }`}>
                {msg.isError && (
                  <div className="flex items-center gap-1.5 mb-3 text-rose-600 dark:text-rose-400 font-black text-[9px] uppercase tracking-widest">
                    <AlertCircle className="w-3 h-3" />
                    Neural Link Interrupted
                  </div>
                )}
                
                <div className="markdown-content">
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                </div>
                
                {msg.isError && (
                  <button
                    onClick={() => handleSend(null, msg.originalText)}
                    className="mt-4 flex items-center gap-2 px-4 py-2 bg-rose-600 text-white text-[11px] font-bold rounded-xl hover:bg-rose-700 transition-all shadow-lg shadow-rose-500/20 active:scale-95"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Retry Sync
                  </button>
                )}
              </div>
            </div>
            {msg.timestamp && (
              <span className="text-[9px] font-bold text-slate-400 dark:text-zinc-600 uppercase tracking-widest mt-2 px-11">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-brand-500/20">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white dark:bg-zinc-800/80 border border-slate-100 dark:border-zinc-700/50 rounded-2xl rounded-tl-none px-5 py-4 flex items-center gap-3 shadow-sm">
              <div className="flex gap-1.5">
                <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce"></span>
              </div>
              <span className="text-[11px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">Processing...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} className="h-1" />
      </div>

      {/* Chat Input - Fixed */}
      <div className="p-6 bg-white dark:bg-zinc-900 border-t border-slate-100 dark:border-zinc-800 shrink-0">
        <form onSubmit={handleSend} className="relative flex items-center group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Query Invenio AI..."
            className="w-full pl-5 pr-14 py-4 bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-2xl text-sm text-slate-900 dark:text-zinc-100 focus:outline-none focus:bg-white dark:focus:bg-zinc-900 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500/50 transition-all placeholder:text-slate-400 dark:placeholder:text-zinc-500"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-2 p-2.5 text-white bg-brand-600 hover:bg-brand-700 rounded-xl disabled:opacity-30 disabled:grayscale transition-all shadow-lg shadow-brand-500/20 active:scale-95"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <p className="text-[10px] text-center text-slate-400 dark:text-zinc-600 mt-3 font-bold uppercase tracking-[0.05em]">
          Powered by Invenio Intelligence Core
        </p>
      </div>
    </div>
  );
};

export default ChatPanel;

