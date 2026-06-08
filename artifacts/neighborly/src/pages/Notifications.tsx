import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import notificationsData from "@/data/notifications.json";
import { Heart, AlertTriangle, MessageSquare, Tag, Mail, Calendar, Store, TrendingUp, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Notifications() {
  const [notifications, setNotifications] = useState(notificationsData);

  const getIcon = (type: string) => {
    switch(type) {
      case 'like': return <Heart size={16} className="text-white" />;
      case 'safety_alert': return <AlertTriangle size={16} className="text-white" />;
      case 'comment': return <MessageSquare size={16} className="text-white" />;
      case 'marketplace': return <Tag size={16} className="text-white" />;
      case 'message': return <Mail size={16} className="text-white" />;
      case 'event': return <Calendar size={16} className="text-white" />;
      case 'business': return <Store size={16} className="text-white" />;
      case 'ad_campaign': return <TrendingUp size={16} className="text-white" />;
      default: return <Heart size={16} className="text-white" />;
    }
  };

  const getIconColor = (type: string) => {
    switch(type) {
      case 'like': return "bg-red-500";
      case 'safety_alert': return "bg-amber-500";
      case 'comment': return "bg-blue-500";
      case 'marketplace': return "bg-emerald-500";
      case 'message': return "bg-purple-500";
      case 'event': return "bg-green-500";
      case 'business': return "bg-indigo-500";
      case 'ad_campaign': return "bg-sky-500";
      default: return "bg-primary";
    }
  };

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-serif font-bold">Notifications</h1>
        <Button variant="outline" size="sm" onClick={markAllRead} className="rounded-full gap-2">
          <Check size={16} /> Mark all read
        </Button>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <AnimatePresence>
          {notifications.map((notif, index) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              key={notif.id}
              onClick={() => markRead(notif.id)}
              className={`p-4 md:p-5 flex gap-4 border-b border-border/50 cursor-pointer transition-colors ${notif.read ? 'hover:bg-secondary/30' : 'bg-primary/5 hover:bg-primary/10'}`}
            >
              <div className="relative">
                <img src={notif.actor.avatar} className="w-12 h-12 rounded-full border border-border bg-secondary" />
                <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center border-2 border-card ${getIconColor(notif.type)}`}>
                  {getIcon(notif.type)}
                </div>
              </div>
              <div className="flex-1">
                <p className={`text-sm ${notif.read ? 'text-muted-foreground' : 'font-medium text-foreground'}`}>
                  {notif.content}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{notif.timestamp}</p>
              </div>
              {!notif.read && (
                <div className="w-2.5 h-2.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}