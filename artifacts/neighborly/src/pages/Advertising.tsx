import { useState } from "react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer, YAxis, CartesianGrid } from 'recharts';
import { Target, TrendingUp, MousePointerClick, DollarSign, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import campaignsData from "@/data/campaigns.json";

const chartData = [
  { day: '01', impressions: 4000, clicks: 240 },
  { day: '05', impressions: 3000, clicks: 139 },
  { day: '10', impressions: 2000, clicks: 980 },
  { day: '15', impressions: 2780, clicks: 390 },
  { day: '20', impressions: 1890, clicks: 480 },
  { day: '25', impressions: 2390, clicks: 380 },
  { day: '30', impressions: 3490, clicks: 430 },
];

export default function Advertising() {
  const [activeTab, setActiveTab] = useState("Overview");
  
  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)]">
      {/* Sidebar */}
      <div className="w-full md:w-64 border-r border-border bg-card/50 p-6 flex flex-col gap-6">
        <div>
          <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Ad Account</div>
          <div className="font-medium p-2 bg-secondary rounded-lg border border-border flex items-center justify-between">
            <span>Maplewood Bakery</span>
            <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">Active</span>
          </div>
        </div>
        
        <nav className="space-y-1">
          {["Overview", "Campaigns", "Ad Sets", "Creatives", "Audience", "Billing"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                activeTab === tab 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">{activeTab}</h1>
          <Button className="rounded-full gap-2">
            <Plus size={16} /> Create Campaign
          </Button>
        </div>

        {activeTab === "Overview" && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <KpiCard icon={<Target />} label="Total Impressions" value="284,920" trend="+12.4%" positive />
              <KpiCard icon={<MousePointerClick />} label="Total Clicks" value="18,347" trend="+8.2%" positive />
              <KpiCard icon={<TrendingUp />} label="Click-Through Rate" value="6.44%" trend="+0.3%" positive />
              <KpiCard icon={<DollarSign />} label="Ad Spend" value="$1,240.00" trend="-$180" positive={false} />
            </div>

            {/* Chart */}
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold">Performance Overview</h3>
                <div className="flex bg-secondary p-1 rounded-lg">
                  {["7D", "30D", "90D"].map(d => (
                    <button key={d} className={`px-3 py-1 text-xs font-medium rounded-md ${d === "30D" ? "bg-background shadow-sm" : "text-muted-foreground"}`}>{d}</button>
                  ))}
                </div>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" opacity={0.5} />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--text-muted)" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--text-muted)" }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: "var(--bg-secondary)", borderRadius: "8px", border: "1px solid var(--border-color)" }}
                    />
                    <Line type="monotone" dataKey="impressions" stroke="var(--accent-primary)" strokeWidth={3} dot={false} />
                    <Line type="monotone" dataKey="clicks" stroke="var(--accent-warm)" strokeWidth={3} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Campaigns Table */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <div className="p-6 border-b border-border">
                <h3 className="font-bold">Active Campaigns</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-secondary/50 text-muted-foreground text-xs uppercase">
                    <tr>
                      <th className="px-6 py-4 font-medium">Campaign Name</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                      <th className="px-6 py-4 font-medium">Budget</th>
                      <th className="px-6 py-4 font-medium">Impressions</th>
                      <th className="px-6 py-4 font-medium">CTR</th>
                      <th className="px-6 py-4 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {campaignsData.map((c) => (
                      <tr key={c.id} className="hover:bg-secondary/20 transition-colors">
                        <td className="px-6 py-4 font-medium">{c.name}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                            c.status === 'active' ? 'bg-green-500/10 text-green-600' : 'bg-amber-500/10 text-amber-600'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${c.status === 'active' ? 'bg-green-600 animate-pulse' : 'bg-amber-600'}`}></span>
                            {c.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">{c.budget}</td>
                        <td className="px-6 py-4 font-mono">{c.impressions.toLocaleString()}</td>
                        <td className="px-6 py-4">{c.ctr}</td>
                        <td className="px-6 py-4 text-right">
                          <Button variant="ghost" size="sm" className="text-xs">Edit</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function KpiCard({ icon, label, value, trend, positive }: any) {
  return (
    <div className="bg-card border border-border p-5 rounded-2xl shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
          {icon}
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-md ${positive ? 'bg-green-500/10 text-green-600' : 'bg-red-500/10 text-red-600'}`}>
          {trend}
        </span>
      </div>
      <div className="text-muted-foreground text-sm font-medium mb-1">{label}</div>
      <div className="text-2xl font-bold font-mono">{value}</div>
    </div>
  );
}