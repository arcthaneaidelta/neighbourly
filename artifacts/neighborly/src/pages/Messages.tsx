import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import messagesData from "@/data/messages.json";
import { Search, MoreVertical, Phone, Video, Image as ImageIcon, Send, Smile, MessageSquare } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Messages() {
  const [activeConvId, setActiveConvId] = useState(messagesData[0].id);
  const [messageText, setMessageText] = useState("");
  const activeConv = messagesData.find(c => c.id === activeConvId);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConvId]);

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-background">
      
      {/* Left Panel: List */}
      <div className="w-full md:w-80 lg:w-96 border-r border-border bg-card/30 flex flex-col">
        <div className="p-4 border-b border-border">
          <h2 className="text-xl font-bold mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search messages..." className="pl-9 bg-secondary/50 border-none rounded-xl" />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {messagesData.map((conv) => {
            const lastMessage = conv.messages[conv.messages.length - 1];
            const isActive = conv.id === activeConvId;
            return (
              <div 
                key={conv.id}
                onClick={() => setActiveConvId(conv.id)}
                className={`p-4 flex gap-3 cursor-pointer transition-colors border-b border-border/50 ${isActive ? 'bg-primary/5' : 'hover:bg-secondary/50'}`}
              >
                <div className="relative flex-shrink-0">
                  <img src={conv.contact.avatar} className="w-12 h-12 rounded-full border border-border bg-secondary" />
                  {conv.contact.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-bold text-sm truncate">{conv.contact.name}</h3>
                    <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">{lastMessage.timestamp}</span>
                  </div>
                  <p className={`text-sm truncate ${!lastMessage.read && lastMessage.sender !== 'me' ? 'font-bold text-foreground' : 'text-muted-foreground'}`}>
                    {lastMessage.sender === 'me' ? 'You: ' : ''}{lastMessage.content}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Panel: Chat */}
      <div className="hidden md:flex flex-1 flex-col bg-background relative">
        {activeConv ? (
          <>
            {/* Chat Header */}
            <div className="h-16 border-b border-border flex items-center justify-between px-6 bg-card/50">
              <div className="flex items-center gap-3">
                <img src={activeConv.contact.avatar} className="w-10 h-10 rounded-full bg-secondary" />
                <div>
                  <h3 className="font-bold text-sm leading-none">{activeConv.contact.name}</h3>
                  <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    {activeConv.contact.online ? (
                      <><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Online</>
                    ) : 'Offline'}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 text-muted-foreground">
                <button className="p-2 hover:bg-secondary rounded-full transition-colors"><Phone size={18} /></button>
                <button className="p-2 hover:bg-secondary rounded-full transition-colors"><Video size={18} /></button>
                <button className="p-2 hover:bg-secondary rounded-full transition-colors"><MoreVertical size={18} /></button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {activeConv.messages.map((msg: any) => {
                const isMe = msg.sender === 'me';
                return (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={msg.id} 
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                      isMe 
                        ? 'bg-primary text-primary-foreground rounded-tr-sm' 
                        : 'bg-secondary text-secondary-foreground rounded-tl-sm'
                    }`}>
                      {msg.content}
                      {msg.image && (
                        <img src={msg.image} className="mt-2 rounded-xl w-full max-w-sm border border-black/10" />
                      )}
                    </div>
                    <div className="text-[10px] text-muted-foreground mt-1 px-1">
                      {msg.timestamp}
                    </div>
                  </motion.div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input */}
            <div className="p-4 bg-card border-t border-border">
              <div className="flex items-end gap-2 bg-secondary/30 border border-border rounded-2xl p-2 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary/50 transition-all">
                <button className="p-2 text-muted-foreground hover:text-foreground transition-colors"><Smile size={20} /></button>
                <button className="p-2 text-muted-foreground hover:text-foreground transition-colors"><ImageIcon size={20} /></button>
                <textarea 
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Type a message..." 
                  className="flex-1 bg-transparent border-none outline-none resize-none max-h-32 py-2 text-sm custom-scrollbar"
                  rows={1}
                />
                <button 
                  className={`p-2 rounded-full transition-colors mb-0.5 ${messageText.trim() ? 'bg-primary text-primary-foreground shadow-sm' : 'bg-secondary text-muted-foreground cursor-not-allowed'}`}
                >
                  <Send size={18} className={messageText.trim() ? 'translate-x-0.5 -translate-y-0.5' : ''} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground opacity-50">
            <MessageSquare size={48} className="mb-4" />
            <p>Select a conversation to start messaging</p>
          </div>
        )}
      </div>
    </div>
  );
}