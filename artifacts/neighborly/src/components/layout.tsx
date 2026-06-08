import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { useTheme } from "./theme-provider";
import { Moon, Sun, Menu, Bell, Home, Map as MapIcon, ShoppingBag, MessageSquare, PieChart, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme();
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isPublic = location === "/" || location === "/login";

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans transition-colors duration-300">
      <div 
        className="fixed top-0 left-0 h-1 bg-primary z-50 transition-all duration-100" 
        style={{ width: `${scrollProgress * 100}%` }} 
      />
      <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border shadow-sm py-2" : "bg-transparent py-4"}`}>
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href={isPublic ? "/" : "/feed"} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-serif font-bold text-xl">
              N
            </div>
            <span className="font-serif font-bold text-xl hidden sm:block">Neighborly</span>
          </Link>

          {!isPublic && (
            <div className="hidden md:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
              <NavLink href="/feed" icon={<Home size={18} />} label="Feed" active={location === "/feed"} />
              <NavLink href="/map" icon={<MapIcon size={18} />} label="Map" active={location === "/map"} />
              <NavLink href="/marketplace" icon={<ShoppingBag size={18} />} label="Market" active={location === "/marketplace"} />
              <NavLink href="/messages" icon={<MessageSquare size={18} />} label="Messages" active={location === "/messages"} />
              <NavLink href="/notifications" icon={<Bell size={18} />} label="Alerts" active={location === "/notifications"} badge={3} />
            </div>
          )}

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </Button>
            
            {isPublic ? (
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost" className="hidden sm:inline-flex">Sign In</Button>
                </Link>
                <Link href="/login">
                  <Button>Join Free</Button>
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/profile">
                  <div className="w-8 h-8 rounded-full bg-secondary overflow-hidden border border-border cursor-pointer relative hover:ring-2 hover:ring-primary transition-all">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Avatar" />
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-background"></div>
                  </div>
                </Link>
              </div>
            )}
            
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu size={20} />
            </Button>
          </div>
        </div>
      </nav>

      <main className="flex-grow flex flex-col pt-16">
        {children}
      </main>
    </div>
  );
}

function NavLink({ href, icon, label, active, badge }: any) {
  return (
    <Link href={href}>
      <span className={`flex items-center gap-2 cursor-pointer font-medium text-sm transition-colors relative pb-1 ${active ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>
        {icon}
        <span className="hidden lg:block">{label}</span>
        {badge && (
          <span className="absolute -top-1 -right-2 w-4 h-4 rounded-full bg-red-500 text-[10px] font-bold text-white flex items-center justify-center">
            {badge}
          </span>
        )}
        {active && (
          <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-primary rounded-t-full" />
        )}
      </span>
    </Link>
  );
}