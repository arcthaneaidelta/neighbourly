import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Heart, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import marketplaceData from "@/data/marketplace.json";

export default function Marketplace() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const categories = ["All", "Furniture", "Electronics", "Clothing", "Free Stuff", "Vehicles"];

  const filteredItems = marketplaceData.filter(item => {
    const matchesCat = filter === "All" || item.category.toLowerCase() === filter.toLowerCase();
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-serif font-bold">Marketplace</h1>
        <div className="flex items-center gap-3">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input 
              placeholder="Search items..." 
              className="pl-9 bg-card rounded-full"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="default" className="rounded-full">Sell Item</Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex overflow-x-auto pb-4 gap-2 mb-6 custom-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              filter === cat 
                ? 'bg-primary text-primary-foreground shadow-md' 
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        <AnimatePresence>
          {filteredItems.map(item => (
            <MarketplaceCard key={item.id} item={item} onClick={() => setSelectedItem(item)} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredItems.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">
          <ShoppingBag className="mx-auto w-12 h-12 mb-4 opacity-20" />
          <p>No items found matching your criteria.</p>
        </div>
      )}

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div 
              layoutId={`card-${selectedItem.id}`}
              className="w-full max-w-4xl bg-card rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col md:flex-row relative"
            >
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center z-20 transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-secondary">
                <img src={selectedItem.images[0]} className="w-full h-full object-cover" alt={selectedItem.title} />
              </div>
              <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto max-h-[60vh] md:max-h-none">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h2 className="text-2xl font-bold leading-tight">{selectedItem.title}</h2>
                  <div className={`px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap ${selectedItem.isFree ? 'bg-amber-500/20 text-amber-600' : 'bg-primary/10 text-primary'}`}>
                    {selectedItem.price}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground mb-6 uppercase tracking-wider font-medium">{selectedItem.category}</div>
                
                <p className="text-foreground/80 leading-relaxed flex-1">{selectedItem.description}</p>
                
                <div className="mt-8 pt-6 border-t border-border">
                  <div className="flex items-center gap-3 mb-6">
                    <img src={selectedItem.seller.avatar} className="w-12 h-12 rounded-full bg-secondary" />
                    <div>
                      <div className="font-medium">{selectedItem.seller.name}</div>
                      <div className="text-sm text-muted-foreground">{selectedItem.distance} • Posted {selectedItem.postedAt}</div>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Button className="flex-1 rounded-xl py-6 text-base">Message Seller</Button>
                    <Button variant="outline" size="icon" className="w-14 rounded-xl border-2">
                      <Heart size={20} />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MarketplaceCard({ item, onClick }: { item: any, onClick: () => void }) {
  const [saved, setSaved] = useState(false);

  return (
    <motion.div 
      layoutId={`card-${item.id}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-card rounded-2xl border border-border overflow-hidden cursor-pointer group hover:shadow-lg transition-shadow duration-300 flex flex-col"
      onClick={onClick}
    >
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img 
          src={item.images[0]} 
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-2 left-2">
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold shadow-sm backdrop-blur-md ${item.isFree ? 'bg-amber-500/90 text-white' : 'bg-background/90 text-foreground'}`}>
            {item.price}
          </span>
        </div>
        <button 
          onClick={(e) => { e.stopPropagation(); setSaved(!saved); }}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-background/50 backdrop-blur-md flex items-center justify-center text-foreground hover:bg-background transition-colors"
        >
          <Heart size={16} className={saved ? "fill-red-500 text-red-500" : ""} />
        </button>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-medium text-sm md:text-base leading-tight line-clamp-2 mb-1 group-hover:text-primary transition-colors">{item.title}</h3>
        <div className="text-xs text-muted-foreground mt-auto pt-2 flex items-center justify-between">
          <span className="truncate">{item.distance}</span>
        </div>
      </div>
    </motion.div>
  );
}

import { ShoppingBag } from "lucide-react";