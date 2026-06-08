import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Search, Filter, AlertTriangle, Calendar, ShoppingBag, X } from "lucide-react";
import eventsData from "@/data/events.json";
import postsData from "@/data/posts.json";

// Mock coordinates for pins
const MOCK_PINS = [
  ...eventsData.map((e, i) => ({ id: `e${i}`, type: 'event', x: 20 + Math.random() * 60, y: 20 + Math.random() * 60, data: e })),
  ...postsData.filter(p => p.type === 'safety_alert').map((p, i) => ({ id: `s${i}`, type: 'safety', x: 20 + Math.random() * 60, y: 20 + Math.random() * 60, data: p })),
  ...postsData.filter(p => p.type === 'marketplace').map((p, i) => ({ id: `m${i}`, type: 'marketplace', x: 20 + Math.random() * 60, y: 20 + Math.random() * 60, data: p }))
];

export default function MapPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedPin, setSelectedPin] = useState<any>(null);

  const filters = ["All", "Events", "Safety", "Marketplace"];

  const filteredPins = MOCK_PINS.filter(pin => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Events" && pin.type === "event") return true;
    if (activeFilter === "Safety" && pin.type === "safety") return true;
    if (activeFilter === "Marketplace" && pin.type === "marketplace") return true;
    return false;
  });

  return (
    <div className="relative flex h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#e6e4df] dark:bg-[#1a1c19]">
      {/* CSS Map Background */}
      <div 
        className="absolute inset-0 opacity-20 dark:opacity-10 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, #000 1px, transparent 1px),
            linear-gradient(to bottom, #000 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px'
        }}
      />
      <div className="absolute inset-0 opacity-10 dark:opacity-5 pointer-events-none"
           style={{
             backgroundImage: `radial-gradient(circle at center, #000 2px, transparent 2px)`,
             backgroundSize: '20px 20px'
           }}
      />

      {/* Pins */}
      {filteredPins.map((pin) => (
        <MapPinMarker 
          key={pin.id} 
          pin={pin} 
          onClick={() => setSelectedPin(pin)}
          isActive={selectedPin?.id === pin.id}
        />
      ))}

      {/* Left Panel */}
      <motion.div 
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="absolute left-4 top-4 bottom-4 w-80 bg-card rounded-2xl border border-border shadow-xl flex flex-col z-10 hidden md:flex"
      >
        <div className="p-4 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input placeholder="Search map area..." className="pl-9 bg-secondary/50 border-none rounded-xl" />
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${activeFilter === f ? 'bg-primary text-primary-foreground shadow-md' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
          {filteredPins.map(pin => (
            <div 
              key={pin.id} 
              onClick={() => setSelectedPin(pin)}
              className={`p-3 rounded-xl cursor-pointer transition-all border ${selectedPin?.id === pin.id ? 'border-primary bg-primary/5' : 'border-border bg-card hover:border-primary/30'}`}
            >
              <div className="font-medium text-sm truncate">{pin.data.title || pin.data.content}</div>
              <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <MapPin size={12} /> {Math.random().toFixed(1)} miles away
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Info Card Modal */}
      <AnimatePresence>
        {selectedPin && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:left-96 md:translate-x-0 w-[300px] bg-card rounded-2xl border border-border shadow-2xl p-4 z-20"
          >
            <button 
              onClick={() => setSelectedPin(null)}
              className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <X size={16} />
            </button>
            
            <div className="flex items-center gap-2 mb-3">
              {selectedPin.type === 'event' && <div className="p-2 bg-green-500/10 text-green-500 rounded-lg"><Calendar size={18} /></div>}
              {selectedPin.type === 'safety' && <div className="p-2 bg-red-500/10 text-red-500 rounded-lg"><AlertTriangle size={18} /></div>}
              {selectedPin.type === 'marketplace' && <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg"><ShoppingBag size={18} /></div>}
              <div className="font-bold capitalize text-sm">{selectedPin.type}</div>
            </div>
            
            <h3 className="font-medium text-sm mb-2">{selectedPin.data.title || selectedPin.data.content}</h3>
            
            {selectedPin.data.author && (
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                <img src={selectedPin.data.author.avatar} className="w-6 h-6 rounded-full" />
                <span className="text-xs text-muted-foreground">Posted by {selectedPin.data.author.name}</span>
              </div>
            )}
            {selectedPin.data.organizer && (
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                <span className="text-xs text-muted-foreground">Org: {selectedPin.data.organizer}</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Map Controls */}
      <div className="absolute right-4 bottom-4 md:top-4 flex flex-col gap-2 z-10">
        <Button variant="secondary" size="icon" className="shadow-lg rounded-xl h-10 w-10 bg-card border-border"><span className="text-lg leading-none">+</span></Button>
        <Button variant="secondary" size="icon" className="shadow-lg rounded-xl h-10 w-10 bg-card border-border"><span className="text-lg leading-none">-</span></Button>
      </div>
    </div>
  );
}

function MapPinMarker({ pin, onClick, isActive }: { pin: any, onClick: () => void, isActive: boolean }) {
  let color = "bg-primary";
  let icon = <MapPin size={14} className="text-white" />;
  
  if (pin.type === 'event') color = "bg-green-500";
  if (pin.type === 'safety') color = "bg-red-500";
  if (pin.type === 'marketplace') color = "bg-blue-500";

  return (
    <motion.div 
      className="absolute cursor-pointer -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
      onClick={onClick}
      initial={{ scale: 0 }}
      animate={{ scale: isActive ? 1.2 : 1 }}
      whileHover={{ scale: 1.1 }}
    >
      <div className={`relative flex items-center justify-center w-8 h-8 rounded-full shadow-lg ${color}`}>
        {icon}
        {isActive && (
          <motion.div 
            className="absolute inset-0 rounded-full border-2 border-current opacity-50"
            animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        )}
      </div>
    </motion.div>
  );
}