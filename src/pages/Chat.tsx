import { useState, useRef, useEffect } from "react";
import { ChevronLeft, Send, Phone, MoreVertical, Image as ImageIcon, MessageSquare } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { mockChats, workers } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";

export default function Chat() {
  const { id } = useParams();
  const workerId = id || mockChats[0].workerId;
  const worker = workers.find(w => w.id === workerId);
  const existingChat = mockChats.find(c => c.workerId === workerId);
  
  const [messages, setMessages] = useState(existingChat ? existingChat.messages : []);
  const [inputText, setInputText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    
    const newMessage = {
      id: Date.now().toString(),
      senderId: "user",
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages([...messages, newMessage]);
    setInputText("");

    // Mock reply
    setTimeout(() => {
      const reply = {
        id: (Date.now() + 1).toString(),
        senderId: workerId,
        text: "Got it! I'll be there soon.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, reply]);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] bg-bg">
      {/* Chat Header */}
      <header className="bg-card border-b border-white/5 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Link to={id ? `/workers/${id}` : "/jobs"} className="p-2 bg-white/5 rounded-xl text-text-main hover:bg-white/10 transition-colors border border-white/5">
            <ChevronLeft size={20} />
          </Link>
          <div className="flex items-center gap-2">
            <Avatar className="w-10 h-10 border border-white/10">
              <AvatarImage src={worker?.image} />
              <AvatarFallback className="bg-primary/20 text-primary font-bold">
                {worker?.name.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-sm font-black text-text-main tracking-tight">{worker?.name}</h2>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                <p className="text-[10px] text-green-500 font-bold uppercase tracking-wider">Online</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="text-text-muted hover:text-text-main">
            <Phone size={18} />
          </Button>
          <Button variant="ghost" size="icon" className="text-text-muted hover:text-text-main">
            <MoreVertical size={18} />
          </Button>
        </div>
      </header>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4" viewportRef={scrollRef}>
        <div className="space-y-4 pb-4">
          {messages.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-card rounded-full flex items-center justify-center mx-auto mb-4 border border-white/5">
                <MessageSquare className="text-text-muted opacity-30" size={32} />
              </div>
              <p className="text-text-muted text-xs italic">Start a conversation with {worker?.name}</p>
            </div>
          ) : (
            <div className="text-center py-4">
              <span className="text-[10px] bg-white/5 text-text-muted px-3 py-1 rounded-full font-bold uppercase tracking-widest border border-white/5">Today</span>
            </div>
          )}
          
          <AnimatePresence initial={false}>
            {messages.map((msg) => {
              const isUser = msg.senderId === "user";
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className={cn(
                    "flex",
                    isUser ? "justify-end" : "justify-start"
                  )}
                >
                  <div className={cn(
                    "max-w-[85%] px-4 py-3 rounded-2xl text-[13px] shadow-geometric leading-relaxed border",
                    isUser 
                      ? "bg-primary text-white border-primary/20 rounded-br-none" 
                      : "bg-card text-text-main border-white/5 rounded-bl-none"
                  )}>
                    <p className="font-medium">{msg.text}</p>
                    <p className={cn(
                      "text-[9px] mt-1.5 text-right font-bold uppercase tracking-tighter",
                      isUser ? "text-white/70" : "text-text-muted opacity-60"
                    )}>
                      {msg.timestamp}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-4 bg-card border-t border-white/5 safe-bottom">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-text-muted hover:text-text-main shrink-0 bg-white/5 rounded-xl border border-white/5 h-12 w-12">
            <ImageIcon size={20} />
          </Button>
          <Input 
            placeholder="Type a message..." 
            className="flex-1 bg-white/5 border-white/10 rounded-xl focus:ring-primary h-12 text-sm text-text-main placeholder:text-text-muted/50"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <Button 
            size="icon" 
            className="bg-primary hover:bg-primary/90 text-white rounded-xl shrink-0 h-12 w-12 shadow-2xl shadow-primary/20 border border-white/10"
            onClick={handleSend}
          >
            <Send size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
}
