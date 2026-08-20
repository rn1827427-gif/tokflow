import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  BrainCircuit, 
  Sliders, 
  User, 
  Bell, 
  ShieldAlert, 
  Zap, 
  Compass, 
  Heart, 
  MessageCircle, 
  Coins, 
  Sparkles 
} from 'lucide-react';
import { Video, Comment, NotificationItem, UserProfile, RecommendationWeight } from './types';
import { 
  INITIAL_VIDEOS, 
  INITIAL_COMMENTS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_STATS 
} from './data/mockVideos';
import PhoneSimulator from './components/PhoneSimulator';
import RecommendationConsole from './components/RecommendationConsole';
import CreatorStudio from './components/CreatorStudio';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  const [activeTab, setActiveTab] = useState<'ai' | 'copilot' | 'admin'>('ai');
  
  // App States
  const [videos, setVideos] = useState<Video[]>(INITIAL_VIDEOS);
  const [rankedVideos, setRankedVideos] = useState<Video[]>(INITIAL_VIDEOS);
  const [comments, setComments] = useState<Comment[]>(INITIAL_COMMENTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  
  // Custom Weights configuration
  const [weights, setWeights] = useState<RecommendationWeight>({
    Tech: 30,
    Dance: 50,
    Food: 20,
    Travel: 40
  });

  // Creators ledger
  const [creators, setCreators] = useState<UserProfile[]>([
    {
      username: 'coder_ninja',
      displayName: 'Code Ninja',
      avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=coder_ninja',
      bio: 'Building mobile interfaces with local ML.',
      followers: 82500,
      following: 124,
      likes: 194000,
      isVerified: true
    },
    {
      username: 'dance_queen',
      displayName: 'Dance Queen',
      avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=dance_queen',
      bio: 'Movement is art 🕺 Shuffle weekly neon battles!',
      followers: 412000,
      following: 402,
      likes: 2940000,
      isVerified: false
    },
    {
      username: 'chef_gabriel',
      displayName: 'Chef Gabriel',
      avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=chef_gabriel',
      bio: 'Cooking delicious food recipes from scratch 🧑‍🍳',
      followers: 128000,
      following: 89,
      likes: 934000,
      isVerified: true
    },
    {
      username: 'wanderlust_vlog',
      displayName: 'Wanderlust Vlog',
      avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=wanderlust_vlog',
      bio: 'Finding islands & hidden lagoons globally.',
      followers: 94000,
      following: 184,
      likes: 382000,
      isVerified: true
    }
  ]);

  const [selectedCreatorProfile, setSelectedCreatorProfile] = useState<UserProfile | null>(null);

  // Tipping and Gift log state
  const [giftsLog, setGiftsLog] = useState<any[]>([
    { id: '1', recipient: 'coder_ninja', amount: 25, type: 'Sparkle Cup', time: '1h ago' },
    { id: '2', recipient: 'chef_gabriel', amount: 100, type: 'Viral Rocket', time: '3h ago' }
  ]);

  // Sync re-ranking logic with backend recommendation endpoint on weights/videos alteration
  useEffect(() => {
    const rankVideosWithBackend = async () => {
      try {
        const response = await fetch("/api/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ weights, videos })
        });
        const data = await response.json();
        if (data && data.rankedVideos) {
          setRankedVideos(data.rankedVideos);
        } else {
          throw new Error("Invalid response format");
        }
      } catch (err) {
        // Safe backend fallback rank algorithm
        const sorted = [...videos].map(v => {
          const val = weights[v.category as keyof RecommendationWeight] || 0;
          const score = Math.round(val + Math.log15(v.likes + 1));
          return {
            ...v,
            recommendationScore: score,
            aiExplanation: `Matches your high interest in ${v.category} with localized trending boost.`
          };
        }).sort((a: any, b: any) => b.recommendationScore - a.recommendationScore);
        setRankedVideos(sorted);
      }
    };

    rankVideosWithBackend();
  }, [weights, videos]);

  // Incremental Helper log for logs math
  const Math: any = window.Math;
  Math.log15 = (x: number) => {
    return Math.log(x) / Math.log(1.5);
  };

  // Like Toggle
  const handleToggleLike = (id: string) => {
    setVideos(prev => prev.map(v => {
      if (v.id === id) {
        const liked = !v.isLiked;
        return {
          ...v,
          isLiked: liked,
          likes: liked ? v.likes + 1 : v.likes - 1
        };
      }
      return v;
    }));

    // Trigger positive notification
    const vid = videos.find(v => v.id === id);
    if (vid && !vid.isLiked) {
      const newNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        type: 'like',
        username: 'anonymousUser',
        avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=anonymousUser',
        details: 'liked your short video post',
        timestamp: 'Just now',
        unread: true
      };
      setNotifications(prev => [newNotif, ...prev]);
    }
  };

  // Follow Creator Toggle
  const handleToggleFollow = (creator: string | string[]) => {
    const targetCreator = typeof creator === 'string' ? creator : creator[0];
    
    // Toggle follow state in videos
    setVideos(prev => prev.map(v => {
      if (v.creator === targetCreator) {
        return { ...v, isFollowed: !v.isFollowed };
      }
      return v;
    }));

    // Increment follow count inside creators state list
    setCreators(prev => prev.map(c => {
      if (c.username === targetCreator) {
        const isCurrentlyFollowed = videos.find(v => v.creator === targetCreator)?.isFollowed;
        return {
          ...c,
          followers: isCurrentlyFollowed ? c.followers - 1 : c.followers + 1
        };
      }
      return c;
    }));

    // Create follow notification response
    const isCurrentlyFollowed = videos.find(v => v.creator === targetCreator)?.isFollowed;
    if (!isCurrentlyFollowed) {
      setNotifications(prev => [
        {
          id: `notif-${Date.now()}`,
          type: 'follow',
          username: 'tiktokFanatic',
          avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=tiktokFanatic',
          details: `began following you!`,
          timestamp: 'Just now',
          unread: true
        },
        ...prev
      ]);
    }
  };

  // Add Interactive Comment
  const handleAddComment = (videoId: string, text: string) => {
    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      videoId,
      username: 'your_account',
      avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=your_account',
      text,
      timestamp: 'Just now'
    };

    setComments(prev => [newComment, ...prev]);

    // Update video count state
    setVideos(prev => prev.map(v => {
      if (v.id === videoId) {
        return { ...v, commentsCount: v.commentsCount + 1 };
      }
      return v;
    }));
  };

  // User weight handler
  const handleChangeWeights = (category: keyof RecommendationWeight, value: number) => {
    setWeights(prev => ({
      ...prev,
      [category]: value
    }));
  };

  const handleResetWeights = () => {
    setWeights({
      Tech: 25,
      Dance: 25,
      Food: 25,
      Travel: 25
    });
  };

  // Mock Upload Handler (indexes video directly into feed array)
  const handleAddUploadedVideo = (videoData: {
    title: string;
    category: 'Tech' | 'Dance' | 'Food' | 'Travel';
    musicName: string;
    caption: string;
  }) => {
    const newVid: Video = {
      id: `vid-${Date.now()}`,
      // Randomly cycle high-quality landscape or vertical videos based on categories
      url: videoData.category === 'Food' 
        ? 'https://assets.mixkit.co/videos/preview/mixkit-chef-preparing-a-fresh-vegetable-salad-41617-large.mp4'
        : videoData.category === 'Tech'
        ? 'https://assets.mixkit.co/videos/preview/mixkit-young-man-shopping-online-on-smartphone-39841-large.mp4'
        : videoData.category === 'Travel'
        ? 'https://assets.mixkit.co/videos/preview/mixkit-holding-a-smartphone-with-a-vertical-green-screen-39847-large.mp4'
        : 'https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-sign-smiling-39824-large.mp4',
      creator: 'your_account',
      creatorAvatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=your_account',
      creatorBio: 'Creator studio account | Uploading viral trends!',
      caption: videoData.caption,
      musicName: videoData.musicName,
      likes: 5,
      commentsCount: 0,
      shares: 0,
      category: videoData.category,
      isLiked: false,
      isFollowed: false
    };

    setVideos(prev => [newVid, ...prev]);
  };

  // Ban or Moderate a post
  const handleModerateVideo = (id: string) => {
    setVideos(prev => prev.filter(v => v.id !== id));
    alert("Post removed from feed indexing system on current thread.");
  };

  // Verification Blue Toggles
  const handleToggleVerification = (username: string) => {
    setCreators(prev => prev.map(c => {
      if (c.username === username) {
        return { ...c, isVerified: !c.isVerified };
      }
      return c;
    }));

    setVideos(prev => prev.map(v => {
      if (v.creator === username) {
        return { ...v, isVerified: !v.isVerified };
      }
      return v;
    }));
  };

  // Gifting interaction
  const handleSendGift = (creator: string, coins: number) => {
    // Record log
    const newLogItem = {
      id: `log-${Date.now()}`,
      recipient: creator,
      amount: coins,
      type: coins === 5 ? 'Emoji Heart' : coins === 25 ? 'Sparkle Cup' : 'Viral Rocket',
      time: 'Just now'
    };
    setGiftsLog(prev => [newLogItem, ...prev]);

    // Increment user creator coins
    setCreators(prev => prev.map(c => {
      if (c.username === creator) {
        return {
          ...c,
          likes: c.likes + (coins * 10) // Boost likes on dashboard based on coin values
        };
      }
      return c;
    }));
  };

  const handleSelectCreator = (creatorUsername: string) => {
    const found = creators.find(c => c.username === creatorUsername);
    if (found) {
      setSelectedCreatorProfile(found);
    } else {
      setSelectedCreatorProfile({
        username: creatorUsername,
        displayName: creatorUsername,
        avatar: `https://api.dicebear.com/7.x/pixel-art/svg?seed=${creatorUsername}`,
        bio: 'Simulated community creator profile.',
        followers: 12000,
        following: 110,
        likes: 34000,
        isVerified: false
      });
    }
  };

  const handleClearNotifications = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  return (
    <div className="min-h-screen bg-transparent text-white px-4 py-8 md:px-8 font-sans antialiased selection:bg-pink-500 selection:text-white">
      {/* Top Header Navigation bar */}
      <header className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row justify-between items-center frosted-panel p-4 rounded-2xl gap-4">
        <div className="flex items-center space-x-3 text-left">
          <div className="bg-gradient-to-tr from-[#fe2c55] to-[#25f4ee] p-2.5 rounded-xl text-black">
            <Flame size={24} className="text-white fill-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent flex items-center gap-2">
              TokFlow <span className="text-xs bg-white/10 text-white/95 px-2 py-0.5 rounded-full border border-white/20 font-semibold font-mono">BETA</span>
            </h1>
            <p className="text-xs text-white/60">Interactive Web Simulation with AI Recommendation Vector Engine</p>
          </div>
        </div>

        {/* Global Statistics Indicators */}
        <div className="flex items-center space-x-6">
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-white/40 font-mono tracking-wider">Indexed Feed</span>
            <div className="text-sm font-bold text-white/80 font-mono">{videos.length} clips</div>
          </div>
          <div className="border-l border-white/10 h-8"></div>
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-white/40 font-mono tracking-wider">Avg AI Match Rating</span>
            <div className="text-sm font-bold text-[#25f4ee] font-mono">
              {rankedVideos.length > 0 
                ? `${Math.round(rankedVideos.reduce((acc, v: any) => acc + (v.recommendationScore ?? 0), 0) / rankedVideos.length)}%`
                : '0%'
              }
            </div>
          </div>
        </div>
      </header>

      {/* Main Grid Workspace */}
      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: smartphone frame simulator + user helper details */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col space-y-6">
          
          {/* Active mobile display */}
          <PhoneSimulator 
            videos={rankedVideos}
            onToggleLike={handleToggleLike}
            onToggleFollow={handleToggleFollow}
            comments={comments}
            onAddComment={handleAddComment}
            onSelectCreator={handleSelectCreator}
            onSendGift={handleSendGift}
          />

          {/* User profile details popover helper */}
          {selectedCreatorProfile && (
            <div className="frosted-panel p-5 rounded-2xl text-left space-y-3 animate-fadeIn relative overflow-hidden">
              <button 
                onClick={() => setSelectedCreatorProfile(null)}
                className="absolute top-4 right-4 text-white/40 hover:text-white text-xs font-bold"
              >
                ✕ Close
              </button>
              
              <div className="flex items-center space-x-3.5">
                <img 
                  src={selectedCreatorProfile.avatar} 
                  alt={selectedCreatorProfile.username} 
                  className="w-12 h-12 rounded-full bg-white/5 border-2 border-white/10" 
                />
                <div>
                  <div className="flex items-center space-x-1.5">
                    <span className="font-bold text-sm text-white">@{selectedCreatorProfile.username}</span>
                    {selectedCreatorProfile.isVerified && (
                      <span className="bg-[#25f4ee] text-black text-[9px] font-extrabold px-1 rounded-full">✓</span>
                    )}
                  </div>
                  <span className="text-xs text-white/60">{selectedCreatorProfile.displayName}</span>
                </div>
              </div>

              <p className="text-xs text-white/80 leading-relaxed font-semibold italic">
                "{selectedCreatorProfile.bio}"
              </p>

              <div className="grid grid-cols-3 gap-2 text-center pt-2">
                <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
                  <span className="text-[10px] text-white/40 uppercase block font-mono font-bold">Followers</span>
                  <span className="text-xs font-bold font-mono text-white/90">{(selectedCreatorProfile.followers).toLocaleString()}</span>
                </div>
                <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
                  <span className="text-[10px] text-white/40 uppercase block font-mono font-bold">Following</span>
                  <span className="text-xs font-bold font-mono text-white/90">{(selectedCreatorProfile.following).toLocaleString()}</span>
                </div>
                <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
                  <span className="text-[10px] text-white/40 uppercase block font-mono font-bold">Creator Aura</span>
                  <span className="text-xs font-bold font-mono text-yellow-400">{(selectedCreatorProfile.likes).toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: AI controls, publisher panel, admin tools */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col space-y-6">
          
          {/* Controls tabs selection bar */}
          <div className="flex frosted-panel rounded-2xl p-2.5 space-x-2">
            <button
              onClick={() => setActiveTab('ai')}
              className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer select-none ${activeTab === 'ai' ? 'bg-[#fe2c55] text-white shadow-lg border border-white/10' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              <BrainCircuit size={16} />
              AI Recommendation
            </button>
            <button
              onClick={() => setActiveTab('copilot')}
              className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer select-none ${activeTab === 'copilot' ? 'bg-[#fe2c55] text-white shadow-lg border border-white/10' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              <Zap size={16} />
              Creator Studio
            </button>
            <button
              onClick={() => setActiveTab('admin')}
              className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer select-none ${activeTab === 'admin' ? 'bg-[#fe2c55] text-white shadow-lg border border-white/10' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              <Compass size={16} />
              Admin Moderation
            </button>
          </div>

          {/* Render Active Dashboard Tab */}
          <div className="h-full">
            {activeTab === 'ai' && (
              <RecommendationConsole 
                weights={weights}
                onChangeWeights={handleChangeWeights}
                onResetWeights={handleResetWeights}
                videos={rankedVideos}
              />
            )}
            {activeTab === 'copilot' && (
              <CreatorStudio onAddUploadedVideo={handleAddUploadedVideo} />
            )}
            {activeTab === 'admin' && (
              <AdminDashboard 
                videos={videos}
                onModerateVideo={handleModerateVideo}
                creators={creators}
                onToggleVerification={handleToggleVerification}
                giftsLog={giftsLog}
              />
            )}
          </div>

          {/* Inbox alerts widget logs */}
          <div className="frosted-panel rounded-2xl p-6 text-left relative">
            <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-4">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <Bell size={16} className="text-yellow-400" /> Dynamic Mobile Alerts Panel
              </h3>
              <button 
                onClick={handleClearNotifications}
                className="text-[10px] text-white/40 hover:text-white font-bold uppercase transition"
                id="btn-clear-notifications"
              >
                Mark Read
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {notifications.map((notif) => (
                <div 
                  key={notif.id} 
                  id={`notification-item-${notif.id}`}
                  className={`border p-3 rounded-xl flex items-start space-x-2.5 text-xs transition-all duration-200 ease-out transform hover:scale-[1.02] hover:shadow-md cursor-pointer relative ${
                    notif.unread 
                      ? 'bg-[#fe2c55]/5 border-[#fe2c55]/30 hover:bg-[#fe2c55]/10 hover:border-[#fe2c55]/50' 
                      : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  <img src={notif.avatar} alt={notif.username} className="w-8 h-8 rounded-full bg-white/5 border border-white/10 font-mono" />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                      <span className="font-bold text-white/90">@{notif.username}</span>
                      <span className="text-[9px] text-white/40 font-mono">{notif.timestamp}</span>
                    </div>
                    <p className="text-white/60 leading-normal">{notif.details}</p>
                  </div>
                  {notif.unread && (
                    <span className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-[#fe2c55]"></span>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* Aesthetic credit overlay footer */}
      <footer className="mt-16 text-center text-white/30 text-[11px] border-t border-white/5 pt-6">
        TikTok MVP Blueprint built with React 19, Express, esbuild, and Node.js.
      </footer>
    </div>
  );
}
