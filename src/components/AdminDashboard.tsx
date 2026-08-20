import React, { useState } from 'react';
import { Shield, Users, Video, DollarSign, Award, Activity, Trash, CheckSquare, Coins } from 'lucide-react';
import { Video as VideoType, UserProfile } from '../types';

interface RecordItem {
  id: string;
  type: string;
  amount: number;
  recipient: string;
  time: string;
}

interface AdminDashboardProps {
  videos: VideoType[];
  onModerateVideo: (id: string) => void;
  creators: UserProfile[];
  onToggleVerification: (username: string) => void;
  giftsLog: RecordItem[];
}

export default function AdminDashboard({
  videos,
  onModerateVideo,
  creators,
  onToggleVerification,
  giftsLog
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'moderate' | 'creators' | 'ledger'>('moderate');

  // Stats Counters
  const totalCoinsPaid = giftsLog.reduce((acc, item) => acc + item.amount, 0);

  return (
    <div className="frosted-panel rounded-2xl p-6 text-left text-zinc-100 flex flex-col justify-between h-full space-y-5">
      <div className="space-y-4 font-sans">
        <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
          <Shield className="text-[#25f4ee] w-5 h-5" />
          <h3 className="font-bold text-base text-white tracking-tight">System Admin Panel</h3>
        </div>

        {/* Dynamic Analytics Cells */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/5 border border-white/10 p-3 rounded-xl flex flex-col justify-between">
            <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider block">Total Index Feed</span>
            <div className="flex items-end justify-between mt-1">
              <span className="text-xl font-bold text-white/90 font-mono">{videos.length}</span>
              <Video size={14} className="text-[#fe2c55] mb-1" />
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-3 rounded-xl flex flex-col justify-between">
            <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider block">Verified Creators</span>
            <div className="flex items-end justify-between mt-1">
              <span className="text-xl font-bold text-white/90 font-mono">
                {creators.filter(c => c.isVerified).length}
              </span>
              <Users size={14} className="text-[#25f4ee] mb-1" />
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-3 rounded-xl flex flex-col justify-between">
            <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider block">Coins Circulated</span>
            <div className="flex items-end justify-between mt-1">
              <span className="text-xl font-bold text-yellow-400 font-mono">{totalCoinsPaid}</span>
              <Coins size={14} className="text-yellow-400 mb-1" />
            </div>
          </div>
        </div>

        {/* Small Navigation tabs */}
        <div className="flex border-b border-white/10 text-xs text-white/60">
          <button 
            onClick={() => setActiveTab('moderate')}
            className={`flex items-center gap-1 px-4 py-2 border-b-2 font-bold transition cursor-pointer ${activeTab === 'moderate' ? 'border-[#fe2c55] text-[#fe2c55] bg-white/5' : 'border-transparent hover:text-white'}`}
          >
            Manage Videos ({videos.length})
          </button>
          <button 
            onClick={() => setActiveTab('creators')}
            className={`flex items-center gap-1 px-4 py-2 border-b-2 font-bold transition cursor-pointer ${activeTab === 'creators' ? 'border-[#fe2c55] text-[#fe2c55] bg-white/5' : 'border-transparent hover:text-white'}`}
          >
            User Verification ({creators.length})
          </button>
          <button 
            onClick={() => setActiveTab('ledger')}
            className={`flex items-center gap-1 px-4 py-2 border-b-2 font-bold transition cursor-pointer ${activeTab === 'ledger' ? 'border-[#fe2c55] text-[#fe2c55] bg-white/5' : 'border-transparent hover:text-white'}`}
          >
            Transaction Ledger
          </button>
        </div>

        {/* Conditional views */}
        <div className="min-h-[220px] max-h-[300px] overflow-y-auto pr-1">
          {activeTab === 'moderate' && (
            <div className="space-y-2">
              {videos.length === 0 ? (
                <p className="text-xs text-white/40 text-center py-10">No videos inside current feed.</p>
              ) : (
                videos.map((vid) => (
                  <div key={vid.id} className="bg-white/5 border border-white/10 p-2.5 rounded-xl flex items-center justify-between text-xs hover:bg-white/10 transition">
                    <div className="flex flex-col text-left min-w-0 flex-1 pr-4">
                      <span className="font-bold text-white/90">@{vid.creator}</span>
                      <p className="text-white/60 mt-0.5 truncate text-[11px]">{vid.caption}</p>
                      <span className="text-[10px] text-white/50 font-semibold bg-white/5 px-2 py-0.5 rounded-md w-max mt-1 border border-white/5">
                        Category: {vid.category}
                      </span>
                    </div>

                    <button
                      onClick={() => onModerateVideo(vid.id)}
                      className="bg-[#fe2c55]/10 hover:bg-[#fe2c55] border border-[#fe2c55]/30 text-[#fe2c55] hover:text-white transition-all px-2.5 py-1 rounded-xl text-[10px] font-bold shrink-0 cursor-pointer"
                      title="Moderate from feed index"
                      id={`btn-moderate-${vid.id}`}
                    >
                      Ban Post
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'creators' && (
            <div className="space-y-2">
              {creators.map((user) => (
                <div key={user.username} className="bg-white/5 border border-white/10 p-2.5 rounded-xl flex items-center justify-between text-xs hover:bg-white/10 transition">
                  <div className="flex items-center space-x-2.5 min-w-0 text-left">
                    <img src={user.avatar} alt={user.username} className="w-8 h-8 rounded-full bg-white/5 border border-white/10 font-mono" />
                    <div>
                      <div className="flex items-center space-x-1">
                        <span className="font-bold text-white/90">@{user.username}</span>
                        {user.isVerified && <span className="text-[9px] bg-[#25f4ee] text-black px-1.5 rounded-full font-extrabold">✓</span>}
                      </div>
                      <span className="text-[10px] text-white/40 block font-normal">Followers: {(user.followers).toLocaleString()}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onToggleVerification(user.username)}
                    className={`transition px-2.5 py-1 rounded-xl text-[10px] font-bold cursor-pointer ${user.isVerified ? 'bg-white/10 border border-white/20 text-white/80 hover:bg-white/15' : 'bg-[#25f4ee] text-black hover:opacity-90 font-extrabold'}`}
                    id={`btn-toggle-verify-${user.username}`}
                  >
                    {user.isVerified ? 'Revoke Blue' : 'Verify Creator'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'ledger' && (
            <div className="space-y-2">
              {giftsLog.length === 0 ? (
                <div className="text-center py-10 text-white/40 text-xs text-sans">
                  No tipping recorded yet. Send creator gifts in the mobile mockup first!
                </div>
              ) : (
                giftsLog.map((log) => (
                  <div key={log.id} className="bg-white/5 border border-white/10 p-2.5 rounded-xl flex items-center justify-between text-xs font-mono">
                    <div className="text-left font-sans">
                      <span className="text-white/40">To </span>
                      <span className="text-yellow-400 font-bold">@{log.recipient}</span>
                      <p className="text-[10px] text-white/50 mt-1">{log.type}</p>
                    </div>

                    <div className="text-right font-sans">
                      <span className="text-emerald-400 font-bold shrink-0">+{log.amount} Coins</span>
                      <p className="text-[9px] text-white/40 block mt-1">{log.time}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 pt-4 text-xs text-white/50 leading-relaxed font-semibold">
        🛡️ Moderator logs are securely recorded server-side automatically. Direct API edits can override indices directly.
      </div>
    </div>
  );
}
