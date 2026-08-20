import React, { useState } from 'react';
import { Sliders, RefreshCw, Cpu, BrainCircuit, Activity } from 'lucide-react';
import { Video, RecommendationWeight } from '../types';

interface RecommendationConsoleProps {
  weights: RecommendationWeight;
  onChangeWeights: (category: keyof RecommendationWeight, value: number) => void;
  onResetWeights: () => void;
  videos: Video[];
}

export default function RecommendationConsole({
  weights,
  onChangeWeights,
  onResetWeights,
  videos
}: RecommendationConsoleProps) {
  const [activeCodeTab, setActiveCodeTab] = useState<'recommend.py' | 'server.ts'>('recommend.py');

  return (
    <div className="frosted-panel rounded-2xl p-6 text-left text-zinc-100 flex flex-col justify-between h-full space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center space-x-2">
            <BrainCircuit className="text-pink-500 w-5 h-5" />
            <h3 className="font-bold text-base text-white font-sans tracking-tight">AI Recommendation Engine</h3>
          </div>
          <button 
            onClick={onResetWeights}
            className="text-xs flex items-center gap-1.5 px-3 py-1.5 frosted-pill text-white rounded-xl font-semibold transition cursor-pointer"
            id="btn-weights-reset"
          >
            <RefreshCw size={12} /> Reset Equal
          </button>
        </div>

        <p className="text-xs text-white/60 leading-relaxed font-sans">
          Tweak your simulated <b>User History Weights</b> below. The system automatically recalculates video similarity ranking matches instantly via dynamic vector scalar projection representing <b>recommend.py</b>!
        </p>

        {/* Categories sliders panel */}
        <div className="space-y-4 pt-1">
          {(Object.keys(weights) as Array<keyof RecommendationWeight>).map((category) => {
            const val = weights[category];
            const getColoredBar = (cat: string) => {
              switch (cat) {
                case 'Tech': return 'accent-cyan-400';
                case 'Dance': return 'accent-pink-500';
                case 'Food': return 'accent-yellow-400';
                default: return 'accent-emerald-400';
              }
            };
            
            return (
              <div key={category} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-white/80 flex items-center gap-1">
                    <span className={`w-2 h-2 rounded-full ${category === 'Tech' ? 'bg-cyan-400' : category === 'Dance' ? 'bg-pink-500' : category === 'Food' ? 'bg-yellow-400' : 'bg-emerald-400'}`}></span>
                    {category} Interest Weight
                  </span>
                  <span className="font-mono text-white/60 font-bold">{val}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={val}
                  onChange={(e) => onChangeWeights(category, Number(e.target.value))}
                  className={`w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer ${getColoredBar(category)}`}
                  id={`slider-${category.toLowerCase()}`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Dynamic ranking visualization telemetry */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-4">
        <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-white/50 mb-2.5 flex items-center justify-between">
          <span>🎯 Real-Time Vector Dot Indexing</span>
          <span className="text-[10px] text-white/30 font-semibold lowercase">formula: user_weights · video_features</span>
        </h4>
        <div className="space-y-2 max-h-[170px] overflow-y-auto">
          {videos.map((vid, idx) => {
            const score = vid['recommendationScore' as keyof Video] as number || 0;
            return (
              <div key={vid.id} className="flex items-center text-xs justify-between py-1 border-b border-white/5 last:border-0 hover:bg-white/5 px-1.5 rounded-md transition">
                <span className="truncate max-w-[130px] font-mono text-white/80">@{vid.creator} ({vid.category})</span>
                
                {/* Visual meter */}
                <span className="flex items-center space-x-2">
                  <span className="w-16 bg-white/10 h-1 rounded-full overflow-hidden inline-block shrink-0">
                    <span 
                      className="bg-gradient-to-r from-[#fe2c55] to-[#25f4ee] h-full block" 
                      style={{ width: `${score}%` }}
                    />
                  </span>
                  <span className="text-right w-11 font-bold font-mono text-[11px] text-[#25f4ee]">{score}% Match</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Code Snippet Box */}
      <div className="space-y-2">
        <div className="flex border-b border-white/10 text-[11px] font-mono">
          <button 
            onClick={() => setActiveCodeTab('recommend.py')}
            className={`px-3 py-1.5 font-bold transition ${activeCodeTab === 'recommend.py' ? 'bg-white/10 border-b border-[#fe2c55] text-[#fe2c55]' : 'text-white/40 hover:text-white/80'}`}
          >
            recommend.py (Python Engine)
          </button>
          <button 
            onClick={() => setActiveCodeTab('server.ts')}
            className={`px-3 py-1.5 font-bold transition ${activeCodeTab === 'server.ts' ? 'bg-white/10 border-b border-[#fe2c55] text-[#fe2c55]' : 'text-white/40 hover:text-white/80'}`}
          >
            server.ts (Backend API)
          </button>
        </div>

        <div className="bg-black/40 rounded-lg p-3 text-left font-mono text-[10px] text-white/80 border border-white/10 overflow-x-auto select-all max-h-[160px]">
          {activeCodeTab === 'recommend.py' ? (
            <pre>
{`import numpy as np

def recommend_videos(user_history, video_features):
    # Vector matching dot-product projection
    # Calculates cosine/dot similarity between columns 
    scores = np.dot(video_features, user_history)
    
    # Sort indices in descending order
    recommended_indices = np.argsort(scores)[::-1][:10]
    return recommended_indices`}
            </pre>
          ) : (
            <pre>
{`app.post("/api/recommend", (req, res) => {
  const { weights, videos } = req.body;
  const ranked = videos.map(video => {
    const baseScore = weights[video.category] || 0;
    const boost = Math.log10(video.likes) * 2;
    return {
      ...video,
      score: Math.min(100, Math.round(baseScore + boost))
    };
  });
  ranked.sort((a, b) => b.score - a.score);
  res.json({ rankedVideos: ranked });
});`}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
