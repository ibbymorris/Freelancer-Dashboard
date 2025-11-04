
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Award, Star } from 'lucide-react';
import { SKILL_RADAR_DATA, SCORE_HISTORY } from '../../data/mockData';

const QualityView: React.FC = () => (
    <div className="h-full overflow-y-auto bg-slate-50 p-8">
        <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Quality & Performance</h2>
            <p className="text-slate-500 mb-8">Metrics based on your last 50 completed jobs.</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
                    <h3 className="text-lg font-bold text-slate-900 mb-6">Skill Performance Radar</h3>
                    <div className="flex-1 min-h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={SKILL_RADAR_DATA}>
                                <PolarGrid gridType="polygon" className="text-slate-200" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                                <Radar name="My Skills" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.4} />
                                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="space-y-6">
                    <div className="bg-indigo-600 p-6 rounded-2xl text-white shadow-lg overflow-hidden relative">
                        <div className="relative z-10">
                            <h3 className="text-indigo-100 font-medium mb-1">Overall Rating</h3>
                            <div className="text-5xl font-bold flex items-center gap-2">4.9 <Star className="w-8 h-8 fill-current text-yellow-400" /></div>
                            <p className="text-indigo-200 text-sm mt-4">Top 2% of talent this month. Keep it up to unlock higher tier jobs.</p>
                        </div>
                        <Award className="absolute -bottom-4 -right-4 w-32 h-32 text-indigo-700 opacity-50 rotate-12" />
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-4">Areas for Improvement</h3>
                        <ul className="space-y-3">
                            <li className="flex gap-3 text-sm text-slate-600"><div className="mt-1 w-2 h-2 rounded-full bg-amber-400 shrink-0" /><span>Try to decrease average response time for revision requests (currently 1.2h).</span></li>
                            <li className="flex gap-3 text-sm text-slate-600"><div className="mt-1 w-2 h-2 rounded-full bg-blue-400 shrink-0" /><span>Review the new NeoBank accessibility guidelines to improve technical scoring.</span></li>
                        </ul>
                    </div>
                </div>
            </div>

            <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Feedback</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SCORE_HISTORY.map(score => (
                    <div key={score.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-sm font-bold text-slate-700">{score.project}</span>
                            <span className="flex items-center gap-1 text-sm font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full"><Star className="w-3 h-3 fill-current" /> {score.score.toFixed(1)}</span>
                        </div>
                        <p className="text-slate-600 text-sm italic mb-3">"{score.comment}"</p>
                        <p className="text-xs text-slate-400">{score.date}</p>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default QualityView;
