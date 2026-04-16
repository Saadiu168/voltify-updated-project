import { useState, useRef, useEffect } from "react";
import { ChevronLeft, Send, Phone, MoreVertical, Image as ImageIcon } from "lucide-react";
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
    <div className="flex flex-col h-[calc(100vh-64px)] bg-slate-50">
      {/* Chat Header */}
      <header className="bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Link to={id ? `/workers/${id}` : "/jobs"} className="p-1 hover:bg-slate-50 rounded-lg transition-colors">
            <ChevronLeft size={20} />
          </Link>
          <div className="flex items-center gap-2">
            <Avatar className="w-9 h-9 border border-slate-100">
              <AvatarImage src={worker?.image} />
              <AvatarFallback>{worker?.name.substring(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-sm font-bold text-secondary">{worker?.name}</h2>
              <p className="text-[10px] text-green-500 font-medium">Online</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="text-slate-400">
            <Phone size={18} />
          </Button>
          <Button variant="ghost" size="icon" className="text-slate-400">
            <MoreVertical size={18} />
          </Button>
        </div>
      </header>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4" viewportRef={scrollRef}>
        <div className="space-y-4 pb-4">
          {messages.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-slate-400 text-xs italic">Start a conversation with {worker?.name}</p>
            </div>
          ) : (
            <div className="text-center">
              <span className="text-[10px] bg-slate-200 text-slate-500 px-2 py-1 rounded-full font-medium uppercase tracking-wider">Today</span>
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
                    "max-w-[80%] px-4 py-2 rounded-2xl text-[12px] shadow-sm leading-relaxed",
                    isUser 
                      ? "bg-primary text-white rounded-br-none" 
                      : "bg-[#E2E8F0] text-text-main rounded-bl-none"
                  )}>
                    <p>{msg.text}</p>
                    <p className={cn(
                      "text-[9px] mt-1 text-right opacity-70",
                      isUser ? "text-white" : "text-text-muted"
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
      <div className="p-4 bg-white border-t border-slate-100 safe-bottom">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-slate-400 shrink-0">
            <ImageIcon size={20} />
          </Button>
          <Input 
            placeholder="Type a message..." 
            className="flex-1 bg-slate-50 border-none rounded-xl focus-visible:ring-primary h-11"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <Button 
            size="icon" 
            className="bg-primary hover:bg-primary/90 text-white rounded-xl shrink-0 h-11 w-11 shadow-md shadow-primary/20"
            onClick={handleSend}
          >
            <Send size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
}
