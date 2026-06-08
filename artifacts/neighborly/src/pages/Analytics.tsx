import { motion } from "framer-motion";
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import analyticsData from "@/data/analytics.json";
import { Users, Eye, TrendingUp, MessageSquare, Target, Star } from "lucide-react";

export default function Analytics() {
  const COLORS = ['var(--accent-primary)', 'var(--accent-warm)', '#3b82f6', '#ec4899', '#8b5cf6'];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold">Analytics</h1>
          <p className="text-muted-foreground mt-1">Business Dashboard for Maplewood Bakery</p>
        </div>
        <div className="flex bg-secondary p-1 rounded-xl w-fit">
          {["7 Days", "30 Days", "This Year"].map(d => (
            <button key={d} className={`px-4 py-1.5 text-sm font-medium rounded-lg ${d === "30 Days" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"}`}>{d}</button>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        <KpiCard icon={<Eye />} label="Profile Views" value="4,820" />
        <KpiCard icon={<Users />} label="Post Reach" value="28,400" />
        <KpiCard icon={<TrendingUp />} label="Followers" value="+142" />
        <KpiCard icon={<MessageSquare />} label="Inquiries" value="38" />
        <KpiCard icon={<Target />} label="Ad Impr." value="92k" />
        <KpiCard icon={<Star />} label="Review Score" value="4.7" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold mb-6">Profile Views (30 Days)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData.profileViews}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" opacity={0.5} />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--text-muted)" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--text-muted)" }} />
                <Tooltip contentStyle={{ backgroundColor: "var(--bg-secondary)", borderRadius: "8px", border: "1px solid var(--border-color)" }} />
                <Area type="monotone" dataKey="value" stroke="var(--accent-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold mb-6">Engagement by Day</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData.engagementByDay}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--text-muted)" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--text-muted)" }} />
                <Tooltip cursor={{fill: 'var(--bg-tertiary)', opacity: 0.5}} contentStyle={{ backgroundColor: "var(--bg-secondary)", borderRadius: "8px", border: "1px solid var(--border-color)" }} />
                <Bar dataKey="value" fill="var(--accent-warm)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold mb-6">Audience Age</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={analyticsData.audienceAge}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {analyticsData.audienceAge.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "var(--bg-secondary)", borderRadius: "8px", border: "1px solid var(--border-color)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-xs mt-4">
            {analyticsData.audienceAge.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[index % COLORS.length]}}></span>
                <span className="text-muted-foreground">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-card border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col">
          <div className="p-6 border-b border-border">
            <h3 className="font-bold">Top Performing Posts</h3>
          </div>
          <div className="flex-1 overflow-x-auto p-0">
            <table className="w-full text-sm text-left">
              <thead className="bg-secondary/30 text-muted-foreground text-xs uppercase">
                <tr>
                  <th className="px-6 py-4 font-medium w-1/2">Post</th>
                  <th className="px-6 py-4 font-medium text-right">Reach</th>
                  <th className="px-6 py-4 font-medium text-right">Likes</th>
                  <th className="px-6 py-4 font-medium text-right">Comments</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {analyticsData.topPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-secondary/10 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={post.image} className="w-10 h-10 rounded-lg object-cover bg-secondary" />
                        <span className="font-medium truncate max-w-[200px] md:max-w-xs">{post.text}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right font-mono text-muted-foreground">{post.reach}</td>
                    <td className="px-6 py-4 text-right font-mono text-muted-foreground">{post.likes}</td>
                    <td className="px-6 py-4 text-right font-mono text-muted-foreground">{post.comments}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ icon, label, value }: any) {
  return (
    <div className="bg-card border border-border p-4 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform">
      <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3">
        {icon}
      </div>
      <div className="text-muted-foreground text-xs font-medium mb-1 uppercase tracking-wider">{label}</div>
      <div className="text-xl font-bold font-mono">{value}</div>
    </div>
  );
}