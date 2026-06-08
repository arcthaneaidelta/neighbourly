import { useState } from "react";
import { motion } from "framer-motion";
import usersData from "@/data/users.json";
import postsData from "@/data/posts.json";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, CheckCircle2, Star } from "lucide-react";

export default function Profile() {
  const user = usersData.currentUser;
  const userPosts = postsData.filter(p => p.author.name === user.name);
  const [activeTab, setActiveTab] = useState("Posts");
  
  const tabs = ["Posts", "About", "Listings", "Reviews"];

  return (
    <div className="min-h-screen pb-12">
      {/* Cover Banner */}
      <div className="h-48 md:h-64 w-full bg-gradient-to-r from-primary to-accent relative">
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      <div className="container mx-auto px-4 max-w-5xl">
        {/* Profile Header */}
        <div className="relative -mt-16 sm:-mt-24 mb-6 flex flex-col sm:flex-row gap-4 sm:gap-6 sm:items-end">
          <div className="relative">
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-background bg-card shadow-xl object-cover"
            />
            <div className="absolute bottom-2 right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-background" title="Online"></div>
          </div>
          
          <div className="flex-1 pb-2">
            <h1 className="text-3xl font-bold flex items-center gap-2">
              {user.name}
              <CheckCircle2 className="text-primary w-6 h-6" fill="currentColor" stroke="white" />
            </h1>
            <div className="flex items-center gap-4 text-muted-foreground text-sm mt-1">
              <span className="flex items-center gap-1"><MapPin size={14} /> {user.neighborhood}</span>
              <span className="flex items-center gap-1"><Calendar size={14} /> Joined {user.memberSince}</span>
            </div>
          </div>
          
          <div className="pb-2">
            <Button className="rounded-full px-6 shadow-sm">Edit Profile</Button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="bg-card border border-border rounded-2xl p-4 flex justify-around sm:justify-start sm:gap-12 mb-8 shadow-sm">
          <Stat label="Posts" value={user.stats.posts} />
          <Stat label="Followers" value={user.stats.followers} />
          <Stat label="Following" value={user.stats.following} />
          <div className="flex flex-col items-center sm:items-start">
            <span className="text-muted-foreground text-sm">Reputation</span>
            <span className="font-bold font-mono text-xl flex items-center gap-1">
              {user.stats.reputationScore} <Star size={16} className="fill-amber-500 text-amber-500" />
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border mb-6 flex gap-6 overflow-x-auto custom-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === tab ? 'text-foreground' : 'text-muted-foreground hover:text-foreground/80'}`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div layoutId="profile-tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            {activeTab === "Posts" && (
              <div className="space-y-6">
                {userPosts.length > 0 ? userPosts.map((post: any) => (
                  <div key={post.id} className="bg-card border border-border p-5 rounded-2xl shadow-sm">
                    <p className="text-sm">{post.content}</p>
                    <div className="text-xs text-muted-foreground mt-3">{post.timestamp}</div>
                  </div>
                )) : (
                  <div className="text-center py-12 text-muted-foreground border border-dashed border-border rounded-2xl">
                    No posts yet.
                  </div>
                )}
              </div>
            )}
            {activeTab === "About" && (
              <div className="bg-card border border-border p-6 rounded-2xl shadow-sm space-y-6">
                <div>
                  <h3 className="font-bold mb-2">Bio</h3>
                  <p className="text-sm text-foreground/80 leading-relaxed">{user.bio}</p>
                </div>
                <div>
                  <h3 className="font-bold mb-3">Interests</h3>
                  <div className="flex flex-wrap gap-2">
                    {user.interests.map(interest => (
                      <span key={interest} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium border border-border/50">
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Right Column - Common for all tabs */}
          <div className="space-y-6">
            <div className="bg-card border border-border p-5 rounded-2xl shadow-sm">
              <h3 className="font-bold mb-4">Mutual Connections</h3>
              <div className="flex flex-wrap gap-2">
                {usersData.neighbors.slice(0,5).map(n => (
                  <img key={n.id} src={n.avatar} className="w-10 h-10 rounded-full border-2 border-background shadow-sm hover:scale-110 transition-transform cursor-pointer" title={n.name} />
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-dashed border-border flex items-center justify-center text-xs font-bold text-muted-foreground bg-secondary">
                  +{user.stats.followers - 5}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string, value: number }) {
  return (
    <div className="flex flex-col items-center sm:items-start">
      <span className="text-muted-foreground text-sm">{label}</span>
      <span className="font-bold font-mono text-xl">{value}</span>
    </div>
  );
}