import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import postsData from "@/data/posts.json";
import usersData from "@/data/users.json";
import eventsData from "@/data/events.json";
import { Button } from "@/components/ui/button";
import { Heart, MessageSquare, Share2, Image as ImageIcon, MapPin, Calendar as CalIcon, AlertTriangle, BarChart2 } from "lucide-react";

export default function Feed() {
  const [posts, setPosts] = useState(postsData);
  const user = usersData.currentUser;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Left Sidebar */}
        <div className="hidden md:block md:col-span-3 space-y-6">
          <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
            <div className="h-16 bg-gradient-to-r from-primary/40 to-primary/80"></div>
            <div className="px-4 pb-4 -mt-8 relative">
              <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full border-4 border-card bg-card" />
              <h2 className="font-bold text-lg mt-2">{user.name}</h2>
              <p className="text-sm text-muted-foreground">{user.neighborhood}</p>
              
              <div className="mt-4 pt-4 border-t border-border grid grid-cols-2 gap-2 text-center text-sm">
                <div>
                  <div className="font-bold">{user.stats.followers}</div>
                  <div className="text-muted-foreground text-xs">Neighbors</div>
                </div>
                <div>
                  <div className="font-bold">{user.stats.posts}</div>
                  <div className="text-muted-foreground text-xs">Posts</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl border border-border p-4 shadow-sm">
            <h3 className="font-bold mb-3">Trending Nearby</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between items-center cursor-pointer group">
                <span className="text-muted-foreground group-hover:text-primary transition-colors">#BlockParty</span>
                <span className="text-xs text-muted-foreground">42 posts</span>
              </li>
              <li className="flex justify-between items-center cursor-pointer group">
                <span className="text-muted-foreground group-hover:text-primary transition-colors">#LostDog</span>
                <span className="text-xs text-muted-foreground">12 posts</span>
              </li>
              <li className="flex justify-between items-center cursor-pointer group">
                <span className="text-muted-foreground group-hover:text-primary transition-colors">#MainStConstruction</span>
                <span className="text-xs text-muted-foreground">89 posts</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Center Feed */}
        <div className="col-span-1 md:col-span-6 space-y-6">
          
          {/* Composer */}
          <div className="bg-card rounded-2xl border border-border p-4 shadow-sm">
            <div className="flex gap-3">
              <img src={user.avatar} className="w-10 h-10 rounded-full" />
              <div className="flex-1">
                <textarea 
                  className="w-full bg-secondary/50 rounded-xl p-3 resize-none outline-none border-none focus:ring-2 focus:ring-primary/20 transition-all text-sm min-h-[50px]"
                  placeholder={`What's happening in ${user.neighborhood}?`}
                ></textarea>
                
                <div className="flex justify-between items-center mt-3 border-t border-border pt-3">
                  <div className="flex gap-1 text-muted-foreground">
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full"><ImageIcon size={16} /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full"><CalIcon size={16} /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full"><BarChart2 size={16} /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-amber-500 hover:text-amber-600"><AlertTriangle size={16} /></Button>
                  </div>
                  <Button size="sm" className="rounded-full px-6">Post</Button>
                </div>
              </div>
            </div>
          </div>

          {/* Posts */}
          <div className="space-y-6">
            {posts.map((post: any) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          
          <div className="flex justify-center py-4">
            <Button variant="outline" className="rounded-full">Load More Posts</Button>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="hidden lg:block md:col-span-3 space-y-6">
          <div className="bg-card rounded-2xl border border-border p-4 shadow-sm">
            <h3 className="font-bold mb-4">Neighbors You May Know</h3>
            <div className="space-y-4">
              {usersData.neighbors.slice(0,3).map(neighbor => (
                <div key={neighbor.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img src={neighbor.avatar} className="w-8 h-8 rounded-full" />
                    <div>
                      <div className="text-sm font-medium leading-none">{neighbor.name}</div>
                      <div className="text-xs text-muted-foreground">{neighbor.mutualConnections} mutual</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="h-7 text-xs rounded-full border border-border">Follow</Button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card rounded-2xl border border-border p-4 shadow-sm">
            <h3 className="font-bold mb-4">Upcoming Events</h3>
            <div className="space-y-4">
              {eventsData.slice(0,3).map((event: any) => (
                <div key={event.id} className="group cursor-pointer">
                  <div className="text-sm font-medium group-hover:text-primary transition-colors">{event.title}</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <CalIcon size={12} /> {event.date}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}

function PostCard({ post }: { post: any }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  let typeStyles = "";
  let badge = null;

  if (post.type === "safety_alert") {
    typeStyles = "border-red-500/50 bg-red-50/10";
    badge = <div className="text-xs font-bold text-red-500 bg-red-500/10 px-2 py-1 rounded w-fit mb-2 flex items-center gap-1"><AlertTriangle size={12}/> Safety Alert</div>;
  } else if (post.type === "lost_pet") {
    typeStyles = "border-amber-500/50 bg-amber-50/10";
    badge = <div className="text-xs font-bold text-amber-500 bg-amber-500/10 px-2 py-1 rounded w-fit mb-2 flex items-center gap-1"><AlertTriangle size={12}/> Lost Pet</div>;
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className={`bg-card rounded-2xl border ${typeStyles || 'border-border'} p-5 shadow-sm`}
    >
      {badge}
      
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full" />
          <div>
            <div className="font-medium text-sm leading-none">{post.author.name}</div>
            <div className="text-xs text-muted-foreground mt-1">{post.author.neighborhood} • {post.timestamp}</div>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
          <MapPin size={16} />
        </Button>
      </div>

      <div className={`mt-4 ${post.type === 'safety_alert' ? 'font-medium' : ''}`}>
        <p className="whitespace-pre-wrap text-sm leading-relaxed">{post.content}</p>
      </div>

      {post.images && (
        <div className="mt-4 rounded-xl overflow-hidden border border-border">
          <img src={post.images[0]} alt="Post image" className="w-full h-auto object-cover max-h-[400px]" />
        </div>
      )}

      {post.type === "poll" && post.pollOptions && (
        <div className="mt-4 space-y-2">
          {post.pollOptions.map((opt: any, i: number) => {
            const total = post.pollOptions.reduce((acc: number, o: any) => acc + o.votes, 0);
            const pct = Math.round((opt.votes / total) * 100);
            return (
              <div key={i} className="relative h-10 rounded-lg border border-border overflow-hidden flex items-center px-3 cursor-pointer hover:bg-secondary/50">
                <div className="absolute top-0 left-0 h-full bg-primary/10 z-0" style={{ width: `${pct}%` }}></div>
                <div className="relative z-10 flex justify-between w-full text-sm">
                  <span>{opt.text}</span>
                  <span className="text-muted-foreground font-medium">{pct}%</span>
                </div>
              </div>
            )
          })}
          <div className="text-xs text-muted-foreground pt-1">{post.pollOptions.reduce((acc: number, o: any) => acc + o.votes, 0)} votes</div>
        </div>
      )}

      {post.type === "event" && (
        <div className="mt-4 p-3 rounded-xl border border-border bg-secondary/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-card border border-border flex flex-col items-center justify-center text-primary">
              <span className="text-xs font-bold uppercase">{post.eventDate.split(',')[0].slice(0,3)}</span>
              <span className="text-lg font-black leading-none">{post.eventDate.split(' ')[1] || '12'}</span>
            </div>
            <div>
              <div className="text-sm font-medium">{post.eventDate}</div>
              <div className="text-xs text-muted-foreground">Event nearby</div>
            </div>
          </div>
          <Button size="sm" variant="secondary" className="rounded-full">RSVP</Button>
        </div>
      )}

      <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
        <div className="flex gap-4">
          <button 
            onClick={handleLike}
            className={`flex items-center gap-1.5 text-sm transition-colors ${liked ? 'text-red-500' : 'text-muted-foreground hover:text-foreground'}`}
          >
            <Heart size={18} className={liked ? 'fill-red-500' : ''} />
            <span>{likes}</span>
          </button>
          <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <MessageSquare size={18} />
            <span>{post.comments?.length || 0}</span>
          </button>
          <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <Share2 size={18} />
            <span>{post.shares}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}