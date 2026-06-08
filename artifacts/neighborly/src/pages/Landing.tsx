import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Map, MessageSquare, ShoppingBag, Bell, BarChart, Calendar, ChevronDown, CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";

export default function Landing() {
  const [stats, setStats] = useState({ neighborhoods: 0, members: 0, states: 0, rating: 0 });

  useEffect(() => {
    // Simple mock counter animation
    const interval = setInterval(() => {
      setStats(prev => ({
        neighborhoods: Math.min(prev.neighborhoods + 1200, 12400),
        members: Math.min(prev.members + 200, 2800), // using 2800 for 2.8M
        states: Math.min(prev.states + 4, 48),
        rating: Math.min(prev.rating + 0.5, 4.9)
      }));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex items-center pt-20 pb-16 relative overflow-hidden">
        {/* Background dots/pattern could go here */}
        <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, staggerChildren: 0.2 }}
            className="flex flex-col gap-6"
          >
            <motion.h1 
              className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
            >
              Your neighborhood has never been this <span className="text-primary italic">connected.</span>
            </motion.h1>
            <motion.p className="text-lg md:text-xl text-muted-foreground max-w-xl">
              Join thousands of neighbors sharing local news, marketplace deals, safety alerts, and community events — all in one place.
            </motion.p>
            <motion.div className="flex flex-wrap gap-4 pt-4">
              <Link href="/login">
                <Button size="lg" className="text-base px-8 py-6 rounded-full shadow-lg hover:-translate-y-1 transition-transform">
                  Join Your Neighborhood
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-base px-8 py-6 rounded-full border-2 hover:bg-secondary transition-colors">
                See How It Works
              </Button>
            </motion.div>
          </motion.div>

          {/* Right side animated phone */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative mx-auto w-full max-w-sm h-[600px] border-8 border-foreground rounded-[3rem] bg-background shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Mock phone notch */}
            <div className="absolute top-0 inset-x-0 h-6 bg-foreground rounded-b-3xl w-1/2 mx-auto z-20"></div>
            
            <div className="flex-1 overflow-hidden relative">
              <div className="absolute inset-0 bg-secondary/50 p-4 pt-10 flex flex-col gap-4">
                {/* Mock Feed Items */}
                <div className="bg-card p-4 rounded-2xl shadow-sm space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20"></div>
                    <div className="space-y-1">
                      <div className="h-3 w-24 bg-muted rounded"></div>
                      <div className="h-2 w-16 bg-muted/50 rounded"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 w-full bg-muted rounded"></div>
                    <div className="h-2 w-5/6 bg-muted rounded"></div>
                  </div>
                  <div className="h-32 bg-secondary rounded-xl"></div>
                </div>
                <div className="bg-card p-4 rounded-2xl shadow-sm space-y-3 opacity-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20"></div>
                    <div className="space-y-1">
                      <div className="h-3 w-24 bg-muted rounded"></div>
                    </div>
                  </div>
                  <div className="h-2 w-full bg-muted rounded"></div>
                </div>
              </div>
            </div>
            
            {/* Mock bottom nav */}
            <div className="h-16 bg-card border-t border-border flex items-center justify-around px-6 z-20">
              <div className="w-6 h-6 rounded-full bg-primary"></div>
              <div className="w-6 h-6 rounded-full bg-muted"></div>
              <div className="w-6 h-6 rounded-full bg-muted"></div>
              <div className="w-6 h-6 rounded-full bg-muted"></div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Social Proof */}
      <section className="bg-secondary/50 border-y border-border py-8">
        <div className="container mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16 text-center font-mono">
          <div>
            <div className="text-3xl font-bold text-foreground">{stats.neighborhoods.toLocaleString()}+</div>
            <div className="text-sm text-muted-foreground mt-1">Neighborhoods</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-foreground">{(stats.members/1000).toFixed(1)}M+</div>
            <div className="text-sm text-muted-foreground mt-1">Members</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-foreground">{stats.states}</div>
            <div className="text-sm text-muted-foreground mt-1">States</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-foreground">{stats.rating.toFixed(1)}</div>
            <div className="text-sm text-muted-foreground mt-1">App Rating</div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-16">Everything your neighborhood needs</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Map size={24} />} 
              title="Neighborhood Map" 
              desc="See what's happening near you on an interactive map with safety alerts, events, and marketplace listings."
            />
            <FeatureCard 
              icon={<MessageSquare size={24} />} 
              title="Real-time Chat" 
              desc="Message neighbors privately or in community groups to organize block parties or share tools."
            />
            <FeatureCard 
              icon={<ShoppingBag size={24} />} 
              title="Local Marketplace" 
              desc="Buy, sell, and give away items in your neighborhood. Keep it local and reduce shipping hassle."
            />
            <FeatureCard 
              icon={<Bell size={24} />} 
              title="Community Alerts" 
              desc="Get instant safety updates, find lost pets, and stay informed about important local news."
            />
            <FeatureCard 
              icon={<BarChart size={24} />} 
              title="Business Analytics" 
              desc="Local businesses get powerful insights and ad tools to connect with their exact neighborhood."
            />
            <FeatureCard 
              icon={<Calendar size={24} />} 
              title="Events & Gatherings" 
              desc="Discover and create neighborhood events. Manage RSVPs and coordinate volunteers easily."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground py-24 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Ready to connect with your neighborhood?</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/login">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6 rounded-full hover:scale-105 transition-transform text-foreground">
                Get Started Free
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="font-serif font-bold text-xl mb-4">Neighborly</div>
            <p className="text-muted-foreground text-sm">Your neighborhood, connected. Making communities stronger one block at a time.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/feed">Feed</Link></li>
              <li><Link href="/map">Map</Link></li>
              <li><Link href="/marketplace">Marketplace</Link></li>
              <li><Link href="/advertising">Advertising</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>About</li>
              <li>Blog</li>
              <li>Careers</li>
              <li>Press</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
              <li>Cookie Policy</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Neighborly Inc. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: any) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-card border border-border p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 group"
    >
      <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{desc}</p>
    </motion.div>
  );
}