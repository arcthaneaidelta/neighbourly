import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-card rounded-3xl border border-border shadow-2xl flex overflow-hidden min-h-[600px]">
        {/* Left Side - Branding */}
        <div className="hidden md:flex flex-1 bg-primary text-primary-foreground p-12 flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <Link href="/" className="font-serif font-bold text-3xl cursor-pointer">Neighborly</Link>
            <h2 className="text-4xl font-serif font-medium mt-12 leading-tight">Your neighborhood, connected.</h2>
            <p className="mt-6 text-primary-foreground/80 text-lg max-w-sm">Join the community platform where neighbors share, connect, and thrive together.</p>
          </div>
          
          <div className="relative z-10 space-y-6 mt-12">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center">🤝</div>
              <div>
                <div className="font-bold">Real Neighbors</div>
                <div className="text-sm text-primary-foreground/70">Verified local community members</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center">🔒</div>
              <div>
                <div className="font-bold">Private & Secure</div>
                <div className="text-sm text-primary-foreground/70">Your data stays in your neighborhood</div>
              </div>
            </div>
          </div>
          
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-foreground/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
          <div className="w-full max-w-md mx-auto">
            <h2 className="text-3xl font-bold font-serif mb-2">Welcome back</h2>
            <p className="text-muted-foreground mb-8">Sign in to see what's happening in your neighborhood.</p>
            
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); window.location.href="/feed"; }}>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="name@example.com"
                  defaultValue="demo@neighborly.app"
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium">Password</label>
                  <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
                </div>
                <input 
                  type="password" 
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="••••••••"
                  defaultValue="password123"
                />
              </div>
              
              <Button type="submit" className="w-full py-6 text-base rounded-xl mt-6">
                Sign In
              </Button>
            </form>
            
            <div className="mt-8 flex items-center gap-4 before:flex-1 before:h-px before:bg-border after:flex-1 after:h-px after:bg-border text-xs text-muted-foreground uppercase font-medium">
              Or continue with
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-6">
              <Button variant="outline" className="py-5 rounded-xl">Google</Button>
              <Button variant="outline" className="py-5 rounded-xl">Apple</Button>
            </div>
            
            <p className="text-center text-sm text-muted-foreground mt-8">
              Don't have an account? <a href="#" className="text-primary font-medium hover:underline">Sign up</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}