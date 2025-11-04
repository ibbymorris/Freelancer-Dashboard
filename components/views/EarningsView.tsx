
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, CheckCircle2, Award, TrendingUp } from 'lucide-react';
import { EARNINGS_DATA } from '../../data/mockData';

const EarningsView: React.FC = () => (
    <div className="h-full bg-slate-50 p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Performance & Earnings</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[
                  { label: 'Available for Payout', value: '$2,850.00', icon: DollarSign, change: '+12% this week' },
                  { label: 'Jobs Completed (Mo)', value: '24', icon: CheckCircle2, change: 'Top 5% of talent' },
                  { label: 'Quality Score', value: '98.5%', icon: Award, change: 'Perfect streak! 🔥' }
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-medium text-slate-500">{stat.label}</h3>
                            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><stat.icon className="w-5 h-5" /></div>
                        </div>
                        <p className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</p>
                        <p className="text-xs font-medium text-emerald-600 flex items-center gap-1"><TrendingUp className="w-3 h-3" />{stat.change}</p>
                    </div>
                ))}
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mb-8">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-900">Earnings Trend</h3>
                        <p className="text-sm text-slate-500">Last 7 days</p>
                    </div>
                    <button className="text-sm text-indigo-600 font-medium hover:text-indigo-700">View Full Report</button>
                </div>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={EARNINGS_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(v) => `$${Number(v).toLocaleString()}`} />
                            <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} formatter={(value: number) => [`$${value.toLocaleString()}`, 'Earnings']} />
                            <Area type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    </div>
);

export default EarningsView;
